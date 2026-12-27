/* Materi lengkap satu per satu untuk modul jalur biasa (sertifikasi-energi/tambahan).
   Pertama: 6T.11 Pembiayaan hijau (GBP/GLP, POJK 18/2023, TKBI, IFRS S2) di S19.
   Jalankan: node tests/materi-tambahan.test.mjs
   Dengan ESA_URL=http://127.0.0.1:8080 ikut membuka halaman modul di browser:
   tab Materi 6T.11 terpasang, kuisnya dari bank 6T.11, dan modul S19 lain
   memakai materinya sendiri dari data/materi/<kode>.json. */
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
let gagal = 0, lulus = 0;
const cek = (ok, pesan) => { if (ok) lulus++; else { gagal++; console.error('✗ ' + pesan); } };

// 1. Sumber lolos pemeriksa format modul.
let keluaran = '';
try { keluaran = execFileSync('node', ['tools/cek-modeller.mjs'], { cwd: ROOT, env: { ...process.env, MODUL_DIR: 'sertifikasi-energi/tambahan' }, encoding: 'utf8' }); }
catch (e) { keluaran = String(e.stdout || '') + String(e.stderr || ''); }
cek(/OK: 1 modul tambahan/.test(keluaran), 'cek-modeller untuk tambahan: ' + keluaran.trim().slice(0, 200));

// 2. Hasil build sejalan dengan sumber.
const ctx = vm.createContext({}); ctx.window = ctx; ctx.globalThis = ctx;
ctx.document = { getElementById: () => null, querySelector: () => null, querySelectorAll: () => [], createElement: () => ({ style: {} }), head: { appendChild() {} } };
for (const f of ['data/app-data.js', 'data/materi-tambahan.js', 'data/quiz-bank-tambahan.js', 'data/kuis-inti/S19.js']) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
const src = JSON.parse(fs.readFileSync(path.join(ROOT, 'sertifikasi-energi/tambahan/6T.11.json'), 'utf8'));
const M = ctx.window.MATERI_S6 && ctx.window.MATERI_S6['6T.11'];
cek(M && M.pendalaman && M.pendalaman.length === src.pendalaman.length, 'MATERI_S6 6T.11 memuat semua bab pendalaman');
const Q = ctx.window.QUIZ_BANK_S6 && ctx.window.QUIZ_BANK_S6['6T.11'];
cek(Q && Q.length === 20, 'bank kuis 6T.11 berisi 20 soal');
cek(Q && Q.every((q) => q.q && q.opts.length === 4 && q.a >= 0 && q.a < 4 && q.explain), 'tiap soal punya 4 opsi, kunci, dan pembahasan');
cek(Q && Q.filter((q) => q.type === 'calc').length >= 4, 'minimal 4 soal hitung');
const teks = JSON.stringify(src);
for (const k of ['Green Loan Principles', 'POJK 18', 'TKBI', 'IFRS S2', 'angka contoh']) cek(teks.includes(k), `sumber menyebut "${k}"`);
cek(!/POJK 60\/POJK\.04\/2017 (masih|yang) berlaku/.test(teks), 'POJK 60/2017 tidak ditulis masih berlaku');

// 3. Terpasang di jalur S19 tanpa mengubah jalur jadi mode ringkas.
const ad = fs.readFileSync(path.join(ROOT, 'data/app-data.js'), 'utf8');
const s19 = ad.split('\n').find((l) => l.includes("'S19':"));
cek(s19 && s19.includes("materiModul: '/data/materi-tambahan.js'") && s19.includes("quizBank: '/data/quiz-bank-tambahan.js'") && !/\bmateri:/.test(s19), 'TRACK_EXTRA S19 memakai materiModul, bukan materi');
const kp = fs.readFileSync(path.join(ROOT, 'data/kurikulum-peran.js'), 'utf8');
cek(/Menilai pembiayaan hijau dan risiko iklim", modul: \["6T\.11"\]/.test(kp), 'unit kerja 6T.11 ada di peran Ahli Kebijakan dan Regulasi');
const paket = JSON.parse(fs.readFileSync(path.join(ROOT, 'sertifikasi-energi/tambahan/paket.json'), 'utf8'));
cek(paket.modul.every((m) => kp.includes(`nama: "${m.peran}"`)), 'peran di paket.json ada di kurikulum peran');

// 4. Browser.
const BASE = process.env.ESA_URL || process.env.BASE;
if (BASE) {
  const { chromium } = await import(process.env.PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright/index.mjs');
  const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
  const ctxB = await b.newContext({ viewport: { width: 1280, height: 860 } });
  await ctxB.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (r) => r.abort());
  await ctxB.addInitScript(() => { try { localStorage.setItem('esa_logged_in_user', JSON.stringify({ name: 'Uji Materi', email: 'uji-materi@contoh.id', loggedAt: Date.now(), provider: 'manual' })); } catch (e) {} });
  const p = await ctxB.newPage();
  const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  await p.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
  await p.waitForFunction(() => typeof openModul === 'function' && window.CURRICULUM && window.CURRICULUM.S19, null, { timeout: 30000 });
  const lv = await p.evaluate(() => (window.CURRICULUM.S19.find((m) => m.code === '6T.11') || {}).level);
  cek(!!lv, '6T.11 ada di kurikulum S19');
  await p.evaluate((lv) => openModul('6T.11', 'S19', lv), lv);
  await p.waitForSelector('#esa-materi-block', { state: 'attached', timeout: 15000 }).catch(() => {});
  const r = await p.evaluate(() => {
    const blk = document.getElementById('esa-materi-block');
    return { ada: !!blk, teks: blk ? blk.textContent : '', soal: [...document.querySelectorAll('#quiz-list *')].map((e) => e.textContent).join(' ') };
  });
  cek(r.ada && r.teks.includes('Green Bond Principles') && r.teks.includes('IFRS S2'), 'tab Materi 6T.11 terpasang');
  cek(!/undefined|NaN|\[object Object\]/.test(r.teks), 'materi tanpa undefined/NaN');
  await p.waitForFunction(() => document.querySelectorAll('#quiz-list *').length > 5, null, { timeout: 15000 }).catch(() => {});
  const soalTampil = await p.evaluate(() => document.getElementById('quiz-list').textContent);
  // Kuis inti menggantikan bank lama 6T.11: kesepuluh soalnya harus tampil.
  const inti = (ctx.window.KUIS_INTI || {})['6T.11'] || [];
  const rapat = (t) => t.replace(/\s+/g, ' ');
  cek(inti.length === 10 && inti.every((q) => rapat(soalTampil).includes(rapat(q.q).slice(0, 40))), 'kuis 6T.11 memakai 10 soal inti 6T.11');
  // Modul S19 lain memakai materinya sendiri (data/materi/<kode>.json), jalur tidak berubah jadi ringkas.
  const lain = await p.evaluate(() => window.CURRICULUM.S19.find((m) => m.code !== '6T.11' && !m.bersama));
  await p.evaluate((m) => openModul(m.code, 'S19', m.level), lain);
  await p.waitForSelector(`#esa-materi-block[data-kode="${lain.code}"]`, { state: 'attached', timeout: 15000 }).catch(() => {});
  cek(await p.evaluate((k) => document.getElementById('esa-materi-block')?.dataset.kode === k, lain.code), `modul S19 lain (${lain.code}) memakai materinya sendiri`);
  cek(errs.length === 0, 'tanpa galat JavaScript: ' + errs.join(' | '));
  await b.close();
} else console.log('LEWATI browser: setel ESA_URL=http://127.0.0.1:8080');

console.log(`${gagal ? 'GAGAL' : 'LULUS'} — ${lulus} cek lulus, ${gagal} gagal`);
process.exit(gagal ? 1 : 0);
