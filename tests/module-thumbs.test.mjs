// Penjaga sampul modul. Dijalankan: node tests/module-thumbs.test.mjs
//
// data/module-thumbs.js memetakan kode modul -> sampul kartu. Cara berkas ini
// bisa membusuk tanpa ketahuan:
//   1. kode modul salah ketik — barisnya tidak akan pernah terpakai;
//   2. jalur lokal menunjuk berkas yang hilang/dipindah — kartu jadi kosong,
//      bukan kembali ke sampul gradien, karena <img> sudah terlanjur dipasang;
//   3. ID Drive rusak (salah salin) — gambar tidak termuat dan tak ada galat;
//   4. urutan di esaMediaThumb() tertukar — sampul folder thumbnail harus
//      menang atas thumbnail YouTube, dan frame video Drive tidak dipakai.
//   5. modul baru tampil di kurikulum tanpa sampul;
//   6. dua modul memakai gambar lokal yang sama persis.
// Tes ini gagal untuk semuanya.
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const ctx = vm.createContext({});
ctx.window = ctx; ctx.globalThis = ctx;
for (const f of ['data/app-data.js', 'data/module-thumbs.js']) {
  vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
}
const THUMBS = ctx.window.MODULE_THUMBS || {};
assert(Object.keys(THUMBS).length > 0, 'peta sampul termuat');

// kode modul tersebar di CURRICULUM (L1/L2 berupa larik, S* bersarang) — telusuri semuanya
const modul = new Set();
const telusuri = o => {
  if (Array.isArray(o)) o.forEach(telusuri);
  else if (o && typeof o === 'object') {
    if (typeof o.code === 'string') modul.add(o.code);
    Object.values(o).forEach(telusuri);
  }
};
telusuri(ctx.window.CURRICULUM);
assert(modul.size > 1000, 'kurikulum termuat');

const masalah = [];
const hitung = { drive: 0, lokal: 0 };
for (const [kode, src] of Object.entries(THUMBS)) {
  if (!modul.has(kode)) masalah.push(`${kode}: kode modul ini tidak ada di kurikulum`);
  if (/^https:\/\/drive\.google\.com\/uc\?id=[\w-]{25,}$/.test(src)) { hitung.drive++; continue; }
  if (/^\/img\/modul\/[\w.]+\.(webp|png|jpg|svg)$/.test(src)) {
    hitung.lokal++;
    if (!fs.existsSync(path.join(ROOT, src.replace(/^\//, '')))) masalah.push(`${kode}: berkas ${src} tidak ada`);
    continue;
  }
  masalah.push(`${kode}: sumber "${src}" tidak sesuai pola (URL Drive uc?id=<ID> atau /img/modul/<KODE>.<ext>)`);
}

// Setiap modul yang dilihat peserta (kurikulum per peran, tanpa bagian opsional)
// punya sampul, dan setiap berkas lokal berbeda satu sama lain.
const simpan = {};
const p = vm.createContext({ console });
p.window = p;
p.localStorage = { getItem: (k) => simpan[k] ?? null, setItem: (k, v) => { simpan[k] = String(v); } };
p.document = { addEventListener() {}, dispatchEvent() {} };
p.CustomEvent = function (n, o) { this.type = n; Object.assign(this, o); };
for (const f of ['data/app-data.js', 'academy-names.js', 'data/kurikulum-peran.js', 'kurikulum-peran.js']) {
  vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), p, { filename: f });
}
const tampil = new Set();
for (const [jalur, daftar] of Object.entries(vm.runInContext('CURRICULUM', p))) {
  if (/^S\d/.test(jalur)) for (const m of daftar) tampil.add(m.code);
}
assert(tampil.size > 700, `modul yang tampil termuat (${tampil.size})`);
for (const kode of tampil) if (!THUMBS[kode]) masalah.push(`${kode}: modul tampil di kurikulum tetapi belum punya sampul`);

const sidik = new Map();
for (const [kode, src] of Object.entries(THUMBS)) {
  const berkas = path.join(ROOT, src.replace(/^\//, ''));
  if (!src.startsWith('/img/') || src.endsWith('.svg') || !fs.existsSync(berkas)) continue;
  const isi = fs.readFileSync(berkas);
  const h = crypto.createHash('sha1').update(isi).digest('hex');
  if (sidik.has(h)) masalah.push(`${kode}: gambarnya sama persis dengan ${sidik.get(h)}`);
  sidik.set(h, kode);
  if (isi.length > 150 * 1024) masalah.push(`${kode}: sampul ${Math.round(isi.length / 1024)} KB, batasnya 150 KB`);
}

// Sampul yang memuat kode di gambarnya: harus terdaftar sebagai sampul, dan kartu
// menyembunyikan label kode aplikasi selama gambarnya ada.
const BERKODE = ctx.window.MODULE_THUMBS_BERKODE || [];
for (const kode of BERKODE) if (!THUMBS[kode]) masalah.push(`${kode}: ada di MODULE_THUMBS_BERKODE tetapi tidak punya sampul`);
if (new Set(BERKODE).size !== BERKODE.length) masalah.push('MODULE_THUMBS_BERKODE memuat kode ganda');
if (!/\.crs-thumb > img ~ \.crs-badge-kode-gambar\s*\{\s*display:\s*none/.test(fs.readFileSync(path.join(ROOT, 'styles.css'), 'utf8'))) {
  masalah.push('styles.css tidak lagi menyembunyikan label kode di atas sampul yang sudah berkode');
}

// Urutan di esaMediaThumb(): MODULE_THUMBS -> thumbnail YouTube -> null
// (null = pemanggil merender sampul "segera hadir" berdesain). Frame video
// Drive tidak boleh kembali dipakai: isinya satu halaman Google Slides.
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const awal = html.indexOf('function esaMediaThumb(');
const fn = html.slice(awal, html.indexOf('window.esaMediaThumb', awal));
const posSendiri = fn.indexOf('MODULE_THUMBS');
const posYt = fn.indexOf('media.youtubeId');
assert(awal > -1 && posSendiri > -1 && posYt > -1, 'cabang MODULE_THUMBS dan YouTube ada di esaMediaThumb()');
if (!(posSendiri < posYt)) masalah.push('urutan di esaMediaThumb() salah: MODULE_THUMBS harus mendahului YouTube');
if (fn.includes('media.videoUrl')) masalah.push('esaMediaThumb() kembali memakai frame video Drive sebagai sampul');
// Entri Drive wajib diubah ke versi kecil, bukan berkas asli 0,5–2,5 MB per kartu.
if (!/lh3\.googleusercontent\.com\/d\/' \+ gs\[1\] \+ '=' \+ ws/.test(fn)) {
  masalah.push('esaMediaThumb() tidak lagi mengecilkan sampul Drive lewat lh3 (=w320/w640)');
}

if (masalah.length) {
  console.error(`\nSampul modul bermasalah di ${masalah.length} titik:`);
  masalah.slice(0, 40).forEach(m => console.error('  - ' + m));
  if (masalah.length > 40) console.error(`  … dan ${masalah.length - 40} lagi`);
  process.exit(1);
}

console.log(`PASS sampul: ${Object.keys(THUMBS).length} modul punya sampul (${hitung.drive} Drive, ${hitung.lokal} lokal), semua kode valid`);
console.log(`PASS kelengkapan: ${tampil.size} modul yang tampil semuanya bersampul, ${sidik.size} berkas lokal berbeda`);
console.log('PASS urutan: MODULE_THUMBS → YouTube → sampul "segera hadir"; sampul Drive dikecilkan lewat lh3');
