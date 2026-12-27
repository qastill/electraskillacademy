/* Bank soal per Academy (data/kuis/<jalur>.js) benar-benar dipakai aplikasi.
   Jalankan: node tests/kuis-jalur.test.mjs
   Tanpa browser: setiap berkas termuat, hanya berisi modul asli Academy-nya,
   dan tidak ada modul kosong. (Minimal 6 soal per modul dihitung gabungan
   semua bank oleh tests/quiz-coverage.test.mjs: sebagian modul menyimpan
   soal lamanya di data/quiz-bank.js dan hanya tambahannya di sini.)
   Dengan ESA_URL=http://127.0.0.1:8080 ikut membuka modul di browser: berkas
   Academy asal modul diminta sekali, berkas Academy lain tidak ikut dimuat,
   dan soal yang tampil di kuis berasal dari bank modul itu. */
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
let gagal = 0, lulus = 0;
const cek = (ok, pesan) => { if (ok) lulus++; else { gagal++; console.error('✗ ' + pesan); } };

const ctx = vm.createContext({}); ctx.window = ctx; ctx.globalThis = ctx;
vm.runInContext(fs.readFileSync(path.join(ROOT, 'data/app-data.js'), 'utf8'), ctx);
const CUR = ctx.window.CURRICULUM;
const DIR = path.join(ROOT, 'data/kuis');
const berkas = fs.readdirSync(DIR).filter((f) => /^S\d+\.js$/.test(f));
cek(berkas.length >= 20, `data/kuis berisi bank soal Academy (${berkas.length} berkas)`);
const bankPer = {};
for (const f of berkas) {
  const t = f.replace(/\.js$/, '');
  const c = vm.createContext({}); c.window = c; c.globalThis = c;
  vm.runInContext(fs.readFileSync(path.join(DIR, f), 'utf8'), c, { filename: f });
  const bank = c.window.QUIZ_BANK_KUIS || {};
  bankPer[t] = bank;
  const asli = new Set((CUR[t] || []).filter((m) => !m.bersama).map((m) => m.code));
  const asing = Object.keys(bank).filter((k) => !asli.has(k));
  cek(asing.length === 0, `${f}: hanya modul asli ${t} (asing: ${asing.join(', ')})`);
  const kosong = Object.entries(bank).filter(([, v]) => !Array.isArray(v) || v.length === 0).map(([k]) => k);
  cek(kosong.length === 0, `${f}: tidak ada modul kosong (${kosong.join(', ')})`);
}

const BASE = process.env.ESA_URL || process.env.BASE;
if (BASE) {
  const { chromium } = await import(process.env.PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright/index.mjs');
  const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
  const ctxB = await b.newContext({ viewport: { width: 1280, height: 860 } });
  await ctxB.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (r) => r.abort());
  await ctxB.addInitScript(() => { try { localStorage.setItem('esa_logged_in_user', JSON.stringify({ name: 'Uji Kuis', email: 'uji-kuis@contoh.id', loggedAt: Date.now(), provider: 'manual' })); } catch (e) {} });
  const p = await ctxB.newPage();
  const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  const diminta = []; p.on('request', (r) => { const m = r.url().match(/\/data\/kuis\/(S\d+)\.js/); if (m) diminta.push(m[1]); });
  await p.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
  await p.waitForFunction(() => typeof openModul === 'function' && window.CURRICULUM && window.CURRICULUM.S9, null, { timeout: 30000 });

  // Modul yang tampil saja (bank modul tersembunyi tetap ada di berkas), dan
  // yang belum punya kuis inti: modul ber-kuis inti tidak memakai bank ini.
  const inti = new Set(['S9', 'S23'].flatMap((t) => { const c = vm.createContext({}); c.window = c; vm.runInContext(fs.readFileSync(path.join(ROOT, `data/kuis-inti/${t}.js`), 'utf8'), c); return Object.keys(c.KUIS_INTI); }));
  const tampilDi = await p.evaluate(() => Object.fromEntries(['S9', 'S23'].map((t) => [t, window.CURRICULUM[t].map((m) => m.code)])));
  const kodeBank = (t) => Object.keys(bankPer[t] || {}).filter((k) => tampilDi[t].includes(k) && !inti.has(k));
  // Dua Academy berbeda: modul pertama yang banknya ada di data/kuis.
  for (const t of ['S9', 'S23']) {
    const kode = kodeBank(t)[0];
    cek(!!kode, `${t} punya modul di bank soal`);
    if (!kode) continue;
    const lv = await p.evaluate(([t, k]) => (window.CURRICULUM[t].find((m) => m.code === k) || {}).level, [t, kode]);
    const sebelum = diminta.length;
    await p.evaluate(([k, t, lv]) => openModul(k, t, lv), [kode, t, lv]);
    await p.waitForFunction((k) => window.QUIZ_BANK_KUIS && window.QUIZ_BANK_KUIS[k], kode, { timeout: 15000 }).catch(() => {});
    await p.waitForFunction(() => document.querySelectorAll('#quiz-list *').length > 5, null, { timeout: 15000 }).catch(() => {});
    const baru = diminta.slice(sebelum);
    cek(baru.length === 1 && baru[0] === t, `${t}/${kode}: hanya data/kuis/${t}.js yang diminta (diminta: ${baru.join(', ') || 'tidak ada'})`);
    const tampil = await p.evaluate(() => (document.getElementById('quiz-list') || {}).textContent || '');
    const cocok = bankPer[t][kode].filter((q) => tampil.includes(String(q.q).slice(0, 40))).length;
    cek(cocok >= 3, `${t}/${kode}: kuis menampilkan soal dari bank modulnya (${cocok} cocok)`);
  }
  // Membuka modul lain di Academy yang sama tidak meminta berkas lagi.
  const kode2 = kodeBank('S9')[1];
  const lv2 = await p.evaluate((k) => (window.CURRICULUM.S9.find((m) => m.code === k) || {}).level, kode2);
  const sebelum2 = diminta.length;
  await p.evaluate(([k, lv]) => openModul(k, 'S9', lv), [kode2, lv2]);
  await p.waitForFunction(() => document.querySelectorAll('#quiz-list *').length > 5, null, { timeout: 15000 }).catch(() => {});
  cek(diminta.length === sebelum2, `modul S9 kedua (${kode2}) tidak meminta ulang berkas bank soal`);
  cek(errs.length === 0, 'tanpa galat JavaScript: ' + errs.join(' | '));
  await b.close();
} else console.log('LEWATI browser: setel ESA_URL=http://127.0.0.1:8080');

console.log(`${gagal ? 'GAGAL' : 'LULUS'} — ${lulus} cek lulus, ${gagal} gagal`);
process.exit(gagal ? 1 : 0);
