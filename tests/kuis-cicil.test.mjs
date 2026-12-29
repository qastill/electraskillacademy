/* Kuis modul: 10 soal, tanpa batas waktu, dan bisa dicicil.
   Jalankan: node tests/kuis-cicil.test.mjs
   Permintaan yang memicu tes ini: "waktunya dihapus saja jadi bisa dicicil
   kapan mau dikerjakan", lalu "soalnya buat 10 saja tapi sangat relevan".
   Tanpa browser: aturan data (tidak ada quizMinutes/menitUjian, ukuran kuis
   jalur 10) dan pemilihan soal terbobot untuk SEMUA modul.
   Dengan ESA_URL=http://127.0.0.1:8080: kuis tanpa timer, jawaban tersimpan,
   kuis dilanjutkan setelah halaman dimuat ulang dengan soal yang sama, tombol
   "Mulai dari awal" menghapus simpanan, dan simpanan hilang begitu kuis selesai. */
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const baca = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
let gagal = 0, lulus = 0;
const cek = (ok, pesan) => { if (ok) lulus++; else { gagal++; console.error('✗ ' + pesan); } };

// ---- Aturan data ----------------------------------------------------------
const appData = baca('data/app-data.js');
const html = baca('index.html');
cek(!/quizMinutes/.test(appData), 'TRACK_EXTRA tanpa quizMinutes (kuis tanpa batas waktu)');
const ukuran = [...appData.matchAll(/quizSize: (\d+)/g)].map((m) => Number(m[1]));
cek(ukuran.length >= 3 && ukuran.every((n) => n === 10), `quizSize jalur semuanya 10 (${ukuran.join(', ')})`);
for (const f of ['data/materi-s6.js', 'data/materi-iso.js', 'data/materi-s17.js']) {
  const s = baca(f);
  cek(!/"menitUjian"/.test(s), `${f}: tanpa menitUjian`);
  const js = [...s.matchAll(/"jumlahSoal":(\d+)/g)].map((m) => Number(m[1]));
  cek(js.length > 0 && js.every((n) => n === 10), `${f}: jumlahSoal 10`);
}
cek(!html.includes('id="quiz-timer"'), 'tidak ada elemen timer kuis');
cek(!/quizTabSwitch|visibilitychange', quiz/.test(html), 'tidak ada pemantauan pindah tab saat kuis');
cek(!/QUIZ_TIME_LIMIT|quizDeadline|esaQuizMinutes/.test(html), 'tidak ada sisa logika batas waktu');
cek(html.includes('id="quiz-cicil-note"') && html.includes('id="quiz-cicil-status"'), 'header kuis punya catatan & status cicilan');

// ---- Pemilihan soal terbobot untuk semua modul -----------------------------
const a = html.indexOf('const ESA_TAHAP_KUIS'), b = html.indexOf('// ---- Kuis dicicil');
cek(a > 0 && b > a, 'fungsi pemilihan soal ditemukan');
const q = vm.createContext({});
vm.runInContext(html.slice(a, b) + ';this.pilih = esaPilihSoalBerbobot; this.urut = esaUrutkanBertahap; this.tahap = esaTahapSoal; this.skor = esaSkorBobot; this.UKURAN = ESA_UKURAN_KUIS;', q);
cek(q.UKURAN === 10, 'ESA_UKURAN_KUIS = 10');

const ctx = vm.createContext({}); ctx.window = ctx; ctx.globalThis = ctx;
for (const f of ['data/app-data.js', 'data/quiz-bank.js', 'data/quiz-bank-ext.js', 'data/quiz-bank-s6.js', 'data/quiz-bank-iso.js', 'data/quiz-bank-s17.js',
  ...fs.readdirSync(path.join(ROOT, 'data/kuis')).filter((x) => /^S\d+\.js$/.test(x)).map((x) => 'data/kuis/' + x)]) {
  vm.runInContext(baca(f) + '\n;if (typeof QUIZ_BANK !== "undefined") this.QUIZ_BANK = QUIZ_BANK;', ctx, { filename: f });
}
const CUR = ctx.CURRICULUM;
const bankModul = (k) => [].concat((ctx.QUIZ_BANK_S6 || {})[k] || [], (ctx.QUIZ_BANK || {})[k] || [], (ctx.QUIZ_BANK_EXT || {})[k] || [], (ctx.QUIZ_BANK_KUIS || {})[k] || []);
const acak = (x) => { const r = x.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
let modul = 0, salahJumlah = [], salahBobot = [], salahTahap = [], salahUrut = [];
for (const t of Object.keys(CUR)) for (const m of CUR[t]) {
  if (m.bersama) continue;
  const bank = bankModul(m.code);
  if (!bank.length) continue;
  modul++;
  const kuis = q.urut(q.pilih(bank, 10, acak));
  if (kuis.length !== Math.min(10, bank.length) || new Set(kuis).size !== kuis.length) salahJumlah.push(m.code);
  // Di tahap yang sama, soal yang tertinggal tidak boleh lebih berbobot daripada soal yang terpilih.
  const pilih = new Set(kuis);
  for (let th = 0; th < 3; th++) {
    const masuk = kuis.filter((x) => q.tahap(x) === th), keluar = bank.filter((x) => q.tahap(x) === th && !pilih.has(x));
    if (masuk.length && keluar.length && Math.max(...keluar.map(q.skor)) > Math.min(...masuk.map(q.skor))) salahBobot.push(m.code + '/t' + (th + 1));
    const ada = bank.filter((x) => q.tahap(x) === th).length;
    if (masuk.length < Math.min(2, ada)) salahTahap.push(m.code + '/t' + (th + 1));
  }
  for (let i = 1; i < kuis.length; i++) if (q.tahap(kuis[i - 1]) > q.tahap(kuis[i])) { salahUrut.push(m.code); break; }
}
cek(modul > 1400, `semua modul berbank diperiksa (${modul})`);
cek(!salahJumlah.length, 'jumlah soal = min(10, bank), tanpa soal ganda: ' + salahJumlah.slice(0, 8).join(', '));
cek(!salahBobot.length, 'soal yang tertinggal tidak lebih berbobot dari yang terpilih: ' + salahBobot.slice(0, 8).join(', '));
cek(!salahTahap.length, 'tiap tahap terwakili minimal 2 soal (bila ada di bank): ' + salahTahap.slice(0, 8).join(', '));
cek(!salahUrut.length, 'urutan bertahap teori → hitungan → kasus: ' + salahUrut.slice(0, 8).join(', '));
// Benar/salah hanya masuk bila soal yang lebih berbobot sudah habis.
const contohTf = { type: 'tf', q: 'x', opts: ['BENAR', 'SALAH'], a: 0, explain: '' };
const contohPg = { type: 'pg', q: 'y', opts: ['a', 'b', 'c', 'd'], a: 0, explain: 'z'.repeat(150) };
cek(q.skor(contohPg) > q.skor(contohTf), 'pilihan ganda berpembahasan lebih berbobot dari benar/salah');
cek(q.skor({ ...contohTf }) > q.skor({ ...contohPg, __pendalaman: true }), 'soal milik modul selalu didahulukan di atas soal pendalaman');

// ---- Browser --------------------------------------------------------------
const BASE = process.env.ESA_URL || process.env.BASE;
if (BASE) {
  const { chromium } = await import(process.env.PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright/index.mjs');
  const br = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
  const c = await br.newContext({ viewport: { width: 1280, height: 860 } });
  await c.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (r) => r.abort());
  await c.addInitScript(() => { try { localStorage.setItem('esa_logged_in_user', JSON.stringify({ name: 'Uji Cicil', email: 'uji-cicil@contoh.id', loggedAt: Date.now(), provider: 'manual' })); } catch (e) {} });
  const p = await c.newPage();
  const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  const siap = async () => {
    await p.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
    await p.waitForFunction(() => typeof openModul === 'function' && window.CURRICULUM && window.CURRICULUM.S1, null, { timeout: 30000 });
  };
  const buka = async (t, i) => {
    const m = await p.evaluate(([t, i]) => { const m = window.CURRICULUM[t].filter((x) => !x.bersama)[i]; openModul(m.code, t, m.level); return { code: m.code }; }, [t, i]);
    await p.waitForFunction(() => document.querySelectorAll('#quiz-list .quiz-item').length > 3, null, { timeout: 20000 }).catch(() => {});
    await p.evaluate(() => { if (typeof esaKeTab === 'function') esaKeTab('quiz'); });
    return m.code;
  };
  const baca = () => p.evaluate(() => ({
    n: document.querySelectorAll('#quiz-list .quiz-item').length,
    soal: [...document.querySelectorAll('#quiz-list .quiz-q-text')].map((e) => e.textContent.trim()),
    opsi: [...document.querySelectorAll('#quiz-list .quiz-item')].map((e) => [...e.querySelectorAll('.quiz-option')].map((o) => o.textContent.trim()).join('|')),
    terjawab: document.getElementById('quiz-answered').textContent,
    total: document.getElementById('quiz-total').textContent,
    label: document.querySelector('#panel-quiz .quiz-header-info p').textContent,
    timer: !!document.getElementById('quiz-timer'),
    note: (() => { const e = document.getElementById('quiz-cicil-note'); return e && !e.hidden ? e.textContent : ''; })(),
    dipilih: [...document.querySelectorAll('#quiz-list .quiz-item')].map((e) => [...e.querySelectorAll('.quiz-option')].findIndex((o) => o.classList.contains('correct') || o.classList.contains('wrong')) >= 0),
  }));
  const simpanan = (k) => p.evaluate((k) => { try { return (JSON.parse(localStorage.getItem('esa_kuis_cicil_v2') || '{}'))[k] || null; } catch (e) { return 'rusak'; } }, k);

  await siap();
  const kode = await buka('S1', 0);
  let s = await baca();
  cek(s.n === 10, `${kode}: kuis tampil 10 soal (${s.n})`);
  cek(s.total === String(s.n), `${kode}: penyebut Terjawab sama dengan jumlah soal`);
  cek(!s.timer && /tanpa batas waktu/.test(s.label), `${kode}: tanpa timer, header menyebut tanpa batas waktu`);
  cek(!s.note && (await simpanan(kode)) === null, `${kode}: belum ada cicilan sebelum menjawab`);

  // Soal tampil satu per satu: pindah lewat nomornya dulu, baru menjawab.
  const jawab = async (i) => { await p.click(`#quiz-nomor button >> nth=${i}`); await p.click(`#quiz-${i} .quiz-option >> nth=0`); };
  // Jawab 3 soal, lalu tinggalkan halaman.
  for (const i of [0, 2, 4]) await jawab(i);
  const r = await simpanan(kode);
  cek(r && Array.isArray(r.soal) && r.soal.length === s.n && Object.keys(r.jawab).length === 3, `${kode}: 3 jawaban tersimpan di perangkat`);
  const sebelum = await baca();
  cek(sebelum.terjawab === '3', 'penghitung Terjawab = 3');

  await siap();
  await buka('S1', 0);
  s = await baca();
  cek(JSON.stringify(s.soal) === JSON.stringify(sebelum.soal), 'setelah dimuat ulang: soal dan urutannya sama persis');
  cek(JSON.stringify(s.opsi) === JSON.stringify(sebelum.opsi), 'setelah dimuat ulang: urutan opsi tiap soal sama persis');
  cek(s.terjawab === '3' && s.dipilih[0] && s.dipilih[2] && s.dipilih[4] && !s.dipilih[1], 'setelah dimuat ulang: 3 jawaban kembali tertandai di soalnya');
  cek(/3 dari/.test(s.note), 'catatan "Melanjutkan kuis yang kamu cicil" tampil: ' + s.note);

  // Modul lain tidak ikut melanjutkan cicilan modul ini.
  await buka('S1', 1);
  s = await baca();
  cek(s.terjawab === '0' && !s.note, 'modul lain mulai bersih');
  await buka('S1', 0);
  cek((await baca()).terjawab === '3', 'kembali ke modul pertama: cicilan masih ada');

  // Mulai dari awal.
  await p.click('#quiz-cicil-note .quiz-cicil-ulang');
  await p.waitForFunction(() => document.getElementById('quiz-answered').textContent === '0', null, { timeout: 5000 }).catch(() => {});
  s = await baca();
  cek(s.terjawab === '0' && !s.note && (await simpanan(kode)) === null, '"Mulai dari awal" menghapus cicilan dan mengosongkan jawaban');

  // Selesaikan semua soal: nilai tercatat dan cicilan dihapus.
  for (let i = 0; i < s.n; i++) await jawab(i);
  await p.waitForFunction((k) => { try { const d = JSON.parse(localStorage.getItem('esa_data_v1') || '{}'); return d.modules && d.modules[k]; } catch (e) { return false; } }, kode, { timeout: 8000 }).catch(() => {});
  const hasil = await p.evaluate((k) => { try { return JSON.parse(localStorage.getItem('esa_data_v1') || '{}').modules[k]; } catch (e) { return null; } }, kode);
  cek(hasil && hasil.total === s.n && !('lastTabSwitches' in hasil), `${kode}: hasil kuis tercatat (${hasil && hasil.correct}/${hasil && hasil.total}), tanpa data pindah tab`);
  cek((await simpanan(kode)) === null, `${kode}: cicilan dihapus setelah kuis selesai dinilai`);

  // Energy Audit: kuis inti tepat 10 soal, bertahap, dengan acuan KUK.
  await p.evaluate(() => { const m = document.getElementById('esa-completion-modal'); if (m) m.remove(); });
  const kodeS6 = await buka('S6', 0);
  await p.waitForFunction((k) => window.esaKuisAktif && window.esaKuisAktif.code === k && document.querySelector('#quiz-list .quiz-kuk'), kodeS6, { timeout: 20000 }).catch(() => {});
  s = await baca();
  const tahap = await p.evaluate(() => [...document.querySelectorAll('#quiz-list .quiz-tahap b')].map((e) => e.textContent));
  cek(s.n === 10 && s.total === '10', `${kodeS6}: Energy Audit tepat 10 soal (${s.n})`);
  const kuk = await p.evaluate(() => [...document.querySelectorAll('#quiz-list .quiz-kuk')].map((e) => e.textContent));
  cek(kuk.length === 10 && kuk.every((x) => /SKKNI.*KUK \d+\.\d+/.test(x)), `${kodeS6}: tiap soal menyebut KUK SKKNI (${kuk[0]})`);
  cek(tahap.length >= 2, `${kodeS6}: tahap bertingkat tampil (${tahap.join(' → ')})`);
  cek(!errs.length, 'tanpa galat JavaScript: ' + errs.join(' | '));
  await br.close();
} else console.log('LEWATI browser: setel ESA_URL=http://127.0.0.1:8080');

console.log(`${gagal ? 'GAGAL' : 'LULUS'} — ${lulus} cek lulus, ${gagal} gagal`);
process.exit(gagal ? 1 : 0);
