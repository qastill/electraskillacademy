// Penjaga modul praktik audit energi dari GIZ Energy Audit Guidebook (2017).
// Dijalankan: node --test tests/materi-giz.test.mjs
//
// Permintaan yang memicu tes ini: buku panduan audit energi GIZ dijadikan materi
// Energy Audit Academy, dengan materi per sub-bab yang mudah dipahami, kuis yang
// relevan (30 soal per modul), infografis, flow chart, dan animasi. Tes ini gagal
// bila ada bab buku yang tidak menjadi modul, modul yang kehilangan soal atau
// materi sub-babnya, atau modul yang tidak menyebut sumbernya.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import test from 'node:test';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const ctx = vm.createContext({});
ctx.window = ctx; ctx.globalThis = ctx;
ctx.document = { getElementById: () => null, querySelector: () => null, querySelectorAll: () => [] };
for (const f of ['data/app-data.js', 'data/quiz-bank.js', 'data/quiz-bank-s6.js', 'data/materi-s6.js', 'data/quiz-hints.js', 'data/youtube-map.js', 'data/video-electra.js', 'data/video-pilihan.js']) {
  vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
}
const SRC = fs.readdirSync(path.join(ROOT, 'sertifikasi-energi/giz')).filter(f => /^\d\d\.json$/.test(f)).sort()
  .map(f => JSON.parse(fs.readFileSync(path.join(ROOT, 'sertifikasi-energi/giz', f), 'utf8')));
const S6 = ctx.window.CURRICULUM.S6;
const giz = S6.filter(m => /Panduan GIZ/.test(m.category));

test('17 bab buku menjadi 17 modul di tahap Auditor Energi, sesudah unit SKKNI', () => {
  assert.equal(SRC.length, 17);
  assert.equal(giz.length, 17);
  assert.deepEqual([...giz.map(m => m.code)], SRC.map(d => `4F.${String(17 + d.no).padStart(2, '0')}`));
  assert.ok(giz.every(m => m.level === 'L4'));
  const i17 = S6.findIndex(m => m.code === '4F.17'), iAkhir = S6.findIndex(m => m.code === '4F.34'), iPv = S6.findIndex(m => m.code === '5F.01');
  assert.ok(i17 < S6.findIndex(m => m.code === '4F.18') && iAkhir < iPv, 'urutan: unit SKKNI, modul GIZ, lalu M&V');
});

for (const m of giz) {
  test(`${m.code}: bank 30 soal (kuis 10), materi per sub-bab, sumber, hint, video`, () => {
    const L = ctx.window.MATERI_S6[m.code];
    const dasar = ctx.window.QUIZ_BANK[m.code] || [], lanjut = ctx.window.QUIZ_BANK_S6[m.code] || [];
    assert.equal(dasar.length, 6, 'enam soal dasar di QUIZ_BANK');
    assert.equal(dasar.length + lanjut.length, 30, 'total 30 soal');
    // Bank tetap 30 soal; kuis yang tampil 10 soal.
    assert.equal(L.jumlahSoal, 10, 'kuis tampil 10 soal');
    assert.ok(Array.isArray(L.pendalaman) && L.pendalaman.length >= 2, 'materi per sub-bab');
    assert.match(L.sumber, /Energy Audit Guidebook.*hlm\. \d+/);
    assert.ok(ctx.window.QUIZ_HINTS[m.code], 'hint modul');
    assert.ok(ctx.window.YOUTUBE_MAP[m.code] || ctx.window.ESA_VIDEO_ELECTRA[m.code] || ctx.window.ESA_VIDEO_PILIHAN[m.code], 'video utama');
    const html = ctx.window.esaMateriS6Html(m.code);
    for (const s of ['esa-m-alur', 'esa-m-grafik', 'esa-m-bab', 'Sumber:', 'Hasil kerja yang diharapkan']) assert.ok(html.includes(s), 'renderer tanpa ' + s);
    assert.ok(!/undefined|NaN/.test(html), 'renderer menghasilkan undefined/NaN');
  });
}
