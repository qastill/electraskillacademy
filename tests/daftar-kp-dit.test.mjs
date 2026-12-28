// Penjaga daftar modul berkelompok DIT dan halaman modul tanpa daftar "Selanjutnya".
// Dijalankan: node --test tests/daftar-kp-dit.test.mjs
//
// Permintaan yang memicu tes ini: daftar modul Manajer Energi dikelompokkan jadi
// tiga sesuai materi paparan DIT (FR.IA.04A): Pendahuluan (KP1 perencanaan),
// Dukungan (KP2 dukungan dan operasi), Evaluasi (KP3 evaluasi dan peningkatan).
// Di halaman modul, daftar "Selanjutnya" dihapus dan Asisten Modul dibesarkan
// sampai atas kolom samping.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import test from 'node:test';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const baca = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const html = baca('index.html');

const ctx = vm.createContext({});
ctx.window = ctx;
vm.runInContext(baca('data/app-data.js'), ctx, { filename: 'data/app-data.js' });
const awal = html.indexOf('const ESA_KELOMPOK_DIT = {');
const akhir = html.indexOf('\n};', awal) + 3;
assert.ok(awal > 0 && akhir > awal, 'ESA_KELOMPOK_DIT tidak ditemukan di index.html');
vm.runInContext(html.slice(awal, akhir) + '\nwindow.KEL = ESA_KELOMPOK_DIT;', ctx);

test('Manajer Energi: tiga kelompok DIT berurutan Pendahuluan, Dukungan, Evaluasi', () => {
  const kel = ctx.KEL.S6_L3;
  assert.deepEqual(Array.from(kel, k => k.kp + ' ' + k.judul), ['KP1 Pendahuluan', 'KP2 Dukungan', 'KP3 Evaluasi']);
});

test('setiap unit Manajer Energi masuk tepat satu kelompok, urutan unit tetap', () => {
  const unit = [...ctx.CURRICULUM.S6].filter(m => m.level === 'L3' && !m.giz).map(m => m.code);
  assert.equal(unit.length, 9, 'jumlah unit Manajer Energi');
  const semua = Array.from(ctx.KEL.S6_L3).flatMap(k => [...k.kode]); // salin: array konteks vm beda prototipe
  assert.deepEqual(semua, unit, 'kelompok harus memuat semua unit sekali, berurutan');
  // Pembagian sesuai DIT di sertifikasi-energi/ujikom-data.js: KP1 unit 1–3, KP2 unit 4–5, KP3 unit 6–9.
  assert.deepEqual(Array.from(ctx.KEL.S6_L3, k => k.kode.length), [3, 2, 4]);
  assert.match(baca('sertifikasi-energi/ujikom-data.js'), /KP1 perencanaan, KP2 dukungan dan operasi, KP3 evaluasi dan peningkatan/);
});

test('daftar modul memakai pengelompokan DIT', () => {
  assert.match(html, /esaGridUnitDit\(a\.modules, trackId, a\.lvl\.id, kartuModul\)/);
  assert.match(html, /class="esa-kp-head"/);
});

test('halaman modul: tanpa daftar "Selanjutnya", Asisten Modul penuh dengan kolom tulis besar', () => {
  assert.ok(!/id="upnext"/.test(html), 'daftar Selanjutnya masih ada');
  assert.ok(!/renderUpNext/.test(html), 'fungsi daftar Selanjutnya masih dipanggil');
  const side = html.slice(html.indexOf('<aside class="modul-side">'), html.indexOf('</aside>', html.indexOf('<aside class="modul-side">')));
  assert.match(side, /^<aside class="modul-side">\s*(<!--[\s\S]*?-->\s*)?<div class="ai-tutor-sidebar">/, 'asisten harus jadi isi pertama kolom samping');
  assert.match(side, /<textarea class="ai-tutor-input" id="ai-input"/, 'kolom tulis berupa textarea');
  assert.ok((side.match(/class="ai-suggestion-chip"/g) || []).length >= 6, 'saran pertanyaan cepat');
  assert.match(html, /#view-modul \.modul-side \{ position: sticky; top: 90px; height: calc\(100vh - 110px\)/, 'asisten setinggi layar');
});
