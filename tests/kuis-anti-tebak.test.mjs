// Kuis tidak boleh bisa ditebak. Dijalankan: node tests/kuis-anti-tebak.test.mjs
//
// Keluhan yang memicu tes ini: "kunci jawaban cukup mudah ditebak karena pilihan
// jawaban yang cukup panjang dan lengkap itu pasti jawabannya". Sejak sertifikat
// pelatihan cukup dari kuis, trik seperti itu berarti sertifikat tanpa belajar.
// Yang dijaga:
//   1. setiap modul di setiap Academy punya kuis 10 soal milik modulnya sendiri;
//   2. peserta tanpa ilmu (memilih opsi terpanjang, terpendek, atau membuang opsi
//      berkata mutlak seperti "hanya/selalu") tidak mencapai 70 di modul mana pun;
//   3. kuis inti (data/kuis-inti) memenuhi aturan yang lebih ketat: tepat 10 soal,
//      opsi setara, tanpa benar/salah, minimal 3 kasus, tiap trik maksimal 40%;
//   4. semua modul skema BNSP yang KUK-nya tersimpan di repo (Manajer Energi,
//      Auditor Energi unit 1–15) memakai kuis inti beracuan KUK yang nyata;
//   5. daftar ESA_KUIS_INTI di index.html sama dengan isi folder, dan modul
//      berkuis inti tidak mencampurkan bank lama.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { tebakKuis } from '../tools/tebak-kuis.mjs';
import { cekInti } from '../tools/cek-kuis-inti.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const baca = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const html = baca('index.html');
const muat = (berkas) => {
  const c = vm.createContext({}); c.window = c; c.globalThis = c;
  for (const f of berkas) vm.runInContext(baca(f) + '\n;if (typeof QUIZ_BANK !== "undefined") this.QUIZ_BANK = QUIZ_BANK;', c, { filename: f });
  return c;
};
const isi = (dir) => fs.readdirSync(path.join(ROOT, dir)).filter((f) => /^[A-Z]\d+\.js$/.test(f)).map((f) => `${dir}/${f}`);
const c = muat(['data/app-data.js', 'data/quiz-bank.js', 'data/quiz-bank-ext.js', 'data/quiz-bank-s6.js', 'data/quiz-bank-iso.js',
  'data/quiz-bank-s17.js', 'data/quiz-bank-tambahan.js', ...isi('data/kuis'), ...isi('data/kuis-inti')]);
const INTI = c.KUIS_INTI, CUR = c.CURRICULUM;

// ---------- 3. Mutu kuis inti ----------
const masalah = Object.entries(INTI).flatMap(([k, d]) => cekInti(k, d));
assert.deepEqual(masalah, [], 'kuis inti melanggar aturan');
const soal = Object.values(INTI).flat();
const rata = ['panjang', 'pendek', 'mutlak'].map((k) => tebakKuis(soal)[k]);
assert.ok(rata.every((x) => x < 0.35), `nilai rata-rata tiap trik mendekati tebakan acak: ${rata}`);
console.log(`PASS inti    : ${Object.keys(INTI).length} modul, ${soal.length} soal; nilai trik terpanjang/terpendek/kata mutlak = ${rata.map((x) => Math.round(x * 100) + '%').join(' / ')}`);

// ---------- 5. Pemuatan ----------
const daftar = JSON.parse(html.match(/var ESA_KUIS_INTI = (\[[^\]]*\]);/)[1].replace(/'/g, '"'));
assert.deepEqual(daftar.slice().sort(), isi('data/kuis-inti').map((f) => path.basename(f, '.js')).sort(), 'ESA_KUIS_INTI = isi data/kuis-inti');
for (const f of isi('data/kuis-inti')) {
  const t = path.basename(f, '.js'), punya = new Set(CUR[t].filter((m) => !m.bersama).map((m) => m.code));
  for (const k of Object.keys(muat([f]).KUIS_INTI)) assert.ok(punya.has(k), `${f}: ${k} bukan modul asli ${t}`);
}
assert.match(html, /const gabungan = inti\.length \? inti\.slice\(\) : \[\]\.concat\(/, 'modul berkuis inti tidak mencampurkan bank lama');
assert.match(html, /if \(kuisInti\) esaMuatSekali\(kuisInti, selesai/, 'kuis inti dimuat sebelum kuis dirender');

// ---------- 1 & 2. Semua modul ----------
const a = html.indexOf('const ESA_TAHAP_KUIS'), b = html.indexOf('// ---- Kuis dicicil');
const q = vm.createContext({});
vm.runInContext(html.slice(a, b) + ';this.pilih = esaPilihSoalBerbobot; this.UKURAN = ESA_UKURAN_KUIS;', q);
assert.equal(q.UKURAN, 10);
// Pengacak berbenih supaya hasil tes selalu sama.
let benih = 20261227;
const acakan = () => { benih = (benih * 1664525 + 1013904223) >>> 0; return benih / 4294967296; };
const acak = (x) => { const r = x.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(acakan() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
const bank = (k) => INTI[k] || [].concat((c.QUIZ_BANK_S6 || {})[k] || [], c.QUIZ_BANK[k] || [], (c.QUIZ_BANK_EXT || {})[k] || [], (c.QUIZ_BANK_KUIS || {})[k] || []);
let modul = 0; const kurang = [], tembus = [];
for (const t in CUR) for (const m of CUR[t]) {
  if (m.bersama) continue;
  modul++;
  const pool = bank(m.code);
  let maks = 0;
  for (let i = 0; i < (pool.length > 10 ? 40 : 1); i++) {
    const kuis = q.pilih(pool, 10, acak);
    if (kuis.length !== 10) { kurang.push(`${m.code} (${kuis.length})`); break; }
    maks = Math.max(maks, ...Object.values(tebakKuis(kuis)));
  }
  if (maks >= 0.7 - 1e-9) tembus.push(`${m.code} ${Math.round(maks * 100)}%`);
}
assert.ok(modul > 1500, `semua modul diperiksa (${modul})`);
assert.deepEqual(kurang, [], 'setiap modul punya kuis 10 soal miliknya sendiri');
assert.deepEqual(tembus, [], 'kuis yang bisa lulus tanpa ilmu');
console.log(`PASS modul   : ${modul} modul, semuanya punya kuis 10 soal, tidak ada yang bisa lulus hanya dengan trik menebak`);

// ---------- 4. Acuan KUK ----------
const kukSah = (f) => JSON.parse(baca(`sertifikasi-energi/skkni/${f}.json`)).unit.map((u) => new Set([...JSON.stringify(u).matchAll(/"(\d{1,2}\.\d{1,2})"/g)].map((x) => x[1])));
let berKuk = 0;
for (const [f, awal, n] of [['manajer', '3F.', 9], ['auditor', '4F.', 15]]) kukSah(f).slice(0, n).forEach((sah, i) => {
  const k = awal + String(i + 1).padStart(2, '0');
  assert.ok(INTI[k], `${k}: punya kuis inti`);
  // Unit terkecil (M.74KME00.006.03 dan .008.03) memang hanya memuat 4 KUK.
  assert.ok(sah.size >= 4, `${k}: KUK resmi terbaca (${sah.size})`);
  INTI[k].forEach((s, j) => { assert.ok(sah.has(s.kuk), `${k}#${j}: KUK ${s.kuk} ada di unit resminya`); berKuk++; });
  assert.ok(new Set(INTI[k].map((s) => s.kuk)).size >= 4, `${k}: soal menyebar ke minimal 4 KUK`);
});
console.log(`PASS acuan   : ${berKuk} soal Manajer dan Auditor Energi merujuk KUK SKKNI yang benar-benar ada di unitnya`);
