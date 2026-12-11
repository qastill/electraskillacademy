// Penjaga tampilan ringkas Energy Audit Academy (S6).
// Dijalankan: node --test tests/materi-popup.test.mjs
//
// Permintaan yang memicu tes ini: semua episode S6 bersampul seragam, judul tanpa
// kode unit SKKNI, kartu dan halaman modul tanpa baris kategori/tingkat, tab
// Video polos, materi disusun sebagai SATU daftar bab per topik bahasan (rumus,
// istilah, flow chart, grafik, langkah praktik, kesalahan umum terpadu di bab
// yang relevan, bukan dipisah per jenis), tiap bab dibuka lewat pop-up, dan
// kuis disajikan bertahap dari teori ke hitungan ke studi kasus.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import test from 'node:test';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const baca = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

const ctx = vm.createContext({});
ctx.window = ctx;
ctx.globalThis = ctx;
ctx.document = { getElementById: () => null, querySelector: () => null, querySelectorAll: () => [] };
vm.runInContext(baca('data/app-data.js'), ctx, { filename: 'data/app-data.js' });
vm.runInContext(baca('data/module-thumbs.js'), ctx, { filename: 'data/module-thumbs.js' });
vm.runInContext(baca('data/materi-s6.js'), ctx, { filename: 'data/materi-s6.js' });

const S6 = [...(ctx.CURRICULUM.S6 || [])]; // salin: array dari konteks vm beda prototipe
const THUMBS = ctx.MODULE_THUMBS || {};
const M = ctx.MATERI_S6 || {};
const html = baca('index.html');

test('judul modul S6 tanpa kode unit', () => {
  assert.ok(S6.length >= 51, 'jumlah modul S6 ' + S6.length);
  const berkode = S6.filter(m => /M\.\d{2}[A-Z]{3}\d{2}\.\d{3}\.\d{2}|Panduan GIZ,/.test(m.title)).map(m => m.code);
  assert.deepEqual(berkode, [], 'judul masih memuat kode: ' + berkode.join(', '));
});

test('tiap modul S6 punya sampul seragam yang berkasnya ada', () => {
  const salah = S6.filter(m => {
    const src = THUMBS[m.code];
    return src !== `/img/modul/${m.code}.webp` || !fs.existsSync(path.join(ROOT, src.slice(1)));
  }).map(m => m.code);
  assert.deepEqual(salah, [], 'sampul hilang/tidak seragam: ' + salah.join(', '));
});

const escHtml = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

for (const k of Object.keys(M)) {
  test(`${k}: materi berupa satu daftar bab yang membuka pop-up`, () => {
    const L = M[k];
    const h = ctx.esaMateriS6Html(k);
    assert.match(h, /<dialog class="esa-pop"/, 'tidak ada dialog pop-up');
    const kartu = (h.match(/class="esa-tile esa-tile-bab"/g) || []).length;
    const panel = (h.match(/<article class="esa-panel"/g) || []).length;
    const bab = Array.isArray(L.pendalaman) ? L.pendalaman.length : 0;
    assert.equal(kartu, 1 + bab + (L.dit ? 1 : 0), 'bab = gambaran unit + bab topik + DIT');
    assert.equal(kartu, panel, 'setiap kartu bab harus punya panel pop-up');
    for (const [, id] of h.matchAll(/onclick="esaPop\('([\w-]+)'\)"/g)) {
      assert.ok(h.includes(`<article class="esa-panel" id="${id}"`), 'panel tidak ada: ' + id);
    }
    // Tidak ada lagi pengelompokan per jenis (peta materi / panel rumus / panel mind map terpisah).
    for (const kata of ['Peta materi', 'id="esa-m-konsep"', 'id="esa-m-kunci"', 'id="esa-m-praktik"', 'id="esa-m-tujuan"',
      'esa-pendalaman', 'esa-materi-ujian', 'Simulasi ujian', 'esa-vids', 'esa-materi-nav']) {
      assert.ok(!h.includes(kata), 'masih ada ' + kata);
    }
    if (L.unitKode) assert.ok(!h.includes(L.unitKode), 'kode unit masih tampil');
    // Lengkap dan tidak ganda: tiap butir umum unit ada di salah satu bab, dan
    // jumlah butir di daftar konsep/rumus/praktik/kesalahan sama persis dengan data.
    const tanpaDit = h.replace(/<section class="esa-dit"[\s\S]*?<\/section>/, '');
    const butirDi = re => [...tanpaDit.matchAll(re)].reduce((n, m) => n + (m[1].match(/<li>/g) || []).length, 0);
    assert.equal((tanpaDit.match(/class="esa-konsep-k/g) || []).length, (L.konsep || []).length, 'jumlah konsep');
    assert.equal(butirDi(/<ul class="esa-kunci">([\s\S]*?)<\/ul>/g), (L.kunci || []).length, 'jumlah rumus/angka kunci');
    assert.equal(butirDi(/<ol class="esa-praktik">([\s\S]*?)<\/ol>/g), (L.praktik || []).length, 'jumlah langkah praktik');
    assert.equal(butirDi(/<ul class="esa-salah">([\s\S]*?)<\/ul>/g), (L.salah || []).length, 'jumlah kesalahan umum');
    for (const x of L.konsep || []) assert.ok(h.includes('<p>' + escHtml(x) + '</p>'), 'konsep hilang: ' + x.slice(0, 60));
    for (const jenis of ['kunci', 'praktik', 'salah']) {
      for (const x of L[jenis] || []) assert.ok(h.includes('<li>' + escHtml(x) + '</li>'), `${jenis} hilang: ${x.slice(0, 60)}`);
    }
    if (L.visual && L.visual.alur) assert.equal((h.match(/<ol class="esa-flow">/g) || []).length, 1, 'flow chart');
    if (L.visual && L.visual.grafik) assert.equal((h.match(/<figure class="esa-grafik/g) || []).length, 1, 'grafik');
    assert.equal((h.match(/class="esa-mindwrap/g) || []).length, 1, 'peta konsep');
    // Ilustrasi: kartu dan kepala pop-up memakai ikon SVG.
    assert.ok((h.match(/<svg class="esa-ik/g) || []).length >= kartu * 2, 'ikon ilustrasi kurang');
  });
}

test('kartu, halaman modul, dan tab Video S6 tampil ringkas', () => {
  assert.match(html, /var ringkas = it\.trackId === 'S6';/);
  assert.match(html, /\(ringkas \? '' : '<div class="crs-card-cat">'/, 'baris kategori kartu S6 harus hilang');
  assert.match(html, /getElementById\('modul-meta'\)\.innerHTML = _ringkas \? ''/, 'meta 📚/🎓 S6 harus hilang');
  assert.match(html, /class="esa-vid-sampul"/, 'video S6 harus ditutup sampul');
  assert.ok(!/insertAdjacentHTML\([^)]*esa-materi-pintu/.test(html) && !html.includes('class="esa-materi-pintu"'), 'kartu "Bahan belajar" tidak boleh dipasang lagi');
  assert.match(html, /if \(trackId === 'S6'\) \{ const _sk0 = document\.getElementById\('video-info-skttk'\)/, 'kotak SKTTK disembunyikan untuk S6');
  assert.match(html, /if \(trackId === 'S6'\) insBlock\.style\.setProperty\('display', 'none', 'important'\)/, 'kartu instruktur disembunyikan untuk S6');
});

test('kuis S6 bertahap: teori → hitungan → studi kasus, ringkas → kompleks', () => {
  assert.match(baca('data/app-data.js'), /'S6': \{[^\n]*quizUrut: true/, 'TRACK_EXTRA.S6.quizUrut');
  const a = html.indexOf('const ESA_TAHAP_KUIS'), b = html.indexOf('function answerQuiz(');
  assert.ok(a > 0 && b > a, 'fungsi kuis bertahap tidak ditemukan');
  // Sengaja tanpa shuffleArr global: di halaman, shuffleArr hanya ada di dalam renderQuiz.
  const q = vm.createContext({});
  const balik = x => x.slice().reverse();
  vm.runInContext(html.slice(a, b) + ';this.esaKuisBertahap = esaKuisBertahap; this.esaTahapSoal = esaTahapSoal; this.esaBobotSoal = esaBobotSoal;', q);
  vm.runInContext(baca('data/quiz-bank-s6.js').replace('window.QUIZ_BANK_S6', 'this.BANK'), q);
  for (const [kode, bank] of Object.entries(q.BANK)) {
    for (const ukuran of [50, 25]) {
      const kuis = q.esaKuisBertahap(bank, ukuran, balik);
      assert.equal(kuis.length, Math.min(ukuran, bank.length), kode + ' jumlah soal');
      assert.equal(new Set(kuis).size, kuis.length, kode + ' soal ganda');
      for (let i = 1; i < kuis.length; i++) {
        const t0 = q.esaTahapSoal(kuis[i - 1]), t1 = q.esaTahapSoal(kuis[i]);
        assert.ok(t0 <= t1, `${kode}: tahap mundur di soal ${i + 1}`);
        if (t0 === t1) assert.ok(q.esaBobotSoal(kuis[i - 1]) <= q.esaBobotSoal(kuis[i]), `${kode}: soal ${i + 1} lebih ringkas dari sebelumnya`);
      }
      // Proporsional: tiap tahap yang ada di bank ikut terwakili.
      for (let t = 0; t < 3; t++) if (bank.some(x => q.esaTahapSoal(x) === t)) assert.ok(kuis.some(x => q.esaTahapSoal(x) === t), `${kode}: tahap ${t + 1} hilang`);
    }
  }
});
