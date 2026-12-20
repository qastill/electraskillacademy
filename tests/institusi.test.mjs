/* Halaman publik "Electra untuk Institusi" (/institusi/).
   Jalankan: node tests/institusi.test.mjs  (statis, tanpa server)
   Memastikan halaman B2B tidak mengarang harga institusi, tidak menjanjikan
   sertifikat kompetensi, memuat nomor WhatsApp sebagai teks, dan tertaut
   dari sitemap serta footer. */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const baca = (f) => readFileSync(path.join(ROOT, f), 'utf8');
let gagal = 0, lulus = 0;
const cek = (ok, pesan) => { if (ok) lulus++; else { gagal++; console.error('✗ ' + pesan); } };

const html = baca('institusi/index.html');
const teks = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ');

cek(/<link rel="canonical" href="https:\/\/electraacademy\.com\/institusi\/"/.test(html), 'canonical /institusi/');
cek(/<h1>Electra untuk <em>Institusi<\/em><\/h1>/.test(html), 'H1 halaman');
for (const k of ['SMK dan politeknik', 'BLK dan lembaga pelatihan', 'Perusahaan energi dan anak usaha', 'Kursi beasiswa dan program CSR', 'train-the-trainer'])
  cek(teks.includes(k), `memuat bagian "${k}"`);

// Satu-satunya harga yang boleh muncul adalah harga individu.
const harga = [...teks.matchAll(/Rp\s?[\d.]+/g)].map((m) => m[0].replace(/\s/g, ' '));
cek(harga.length > 0 && harga.every((h) => h === 'Rp 299.000'), 'tidak ada harga institusi karangan: ' + harga.join(', '));

cek(teks.includes('bukan sertifikat kompetensi BNSP atau sertifikat auditor terdaftar'), 'disclaimer sertifikat');
cek(teks.includes('bukan Lembaga Sertifikasi Profesi'), 'menyatakan bukan LSP');
cek(!/sertifikat kompetensi resmi dari Electra|dijamin lulus|bersertifikat BNSP/i.test(teks), 'tidak menjanjikan sertifikasi');
cek(teks.includes('+62 851-2153-2407'), 'nomor WhatsApp tampil sebagai teks');
cek((html.match(/https:\/\/wa\.me\/6285121532407/g) || []).length >= 2, 'tombol WhatsApp di hero dan penutup');
cek(/id="alur"/.test(html) && /href="#alur"/.test(html), 'tautan ke alur kerja sama');
cek(/"@type":\s*"FAQPage"/.test(html), 'FAQPage schema');

cek(baca('sitemap.xml').includes('https://electraacademy.com/institusi/'), 'masuk sitemap');
cek(baca('index.html').includes('href="/institusi/"'), 'tautan footer beranda');
cek(baca('bandingkan/index.html').includes('href="/institusi/"'), 'tautan footer halaman SEO');

// Halaman lain tetap memakai CTA individu bawaan.
const faq = baca('faq/index.html');
cek(faq.includes('Mulai Belajar di Electra') && faq.includes('Siap mulai?'), 'CTA bawaan halaman lain tidak berubah');

console.log(`${gagal ? 'GAGAL' : 'LULUS'} — ${lulus} cek lulus, ${gagal} gagal`);
process.exit(gagal ? 1 : 0);
