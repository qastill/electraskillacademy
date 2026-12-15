// Membangun sampul seragam 49 modul Energy Audit Academy (S6):
// img/modul/<KODE>.webp, 800×450, satu gaya untuk semua (latar malam biru tua,
// judul tebal putih-kuning seperti keluarga sampul academy lain, ikon simbol
// sesuai judul di dalam cincin bercahaya, tiga ikon satelit pendukung).
//
// Jalankan: node tools/build-sampul-s6.mjs   (butuh Playwright + Chromium dan
// python3 dengan Pillow; keduanya sudah ada di lingkungan kerja).
// Sesudahnya jalankan node tools/build-materi-s6.mjs supaya data/module-thumbs.js
// memetakan kode S6 ke berkas ini.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const IK = require('./ikon-s6.js');
const { chromium } = require('playwright');

// Warna aksen per skema: cincin ikon dan label kecil. Judul selalu putih-kuning.
const SKEMA = {
  '3F': { label: 'MANAJER ENERGI', warna: '#f5c451' },
  '4F': { label: 'AUDITOR ENERGI', warna: '#3fd6c6' },
  'GIZ': { label: 'PRAKTIK AUDIT ENERGI', warna: '#ff9f4a' },
  '5F': { label: 'PENGUKURAN & VERIFIKASI', warna: '#8fa8ff' },
  // Jalur S24 · ISO & Sistem Manajemen Terintegrasi: satu warna emas per paket.
  '3Y': { label: 'PAKET 1 · ISO 50001', warna: '#e6c785' },
  '4Y': { label: 'PAKET 2 · ISO TERINTEGRASI', warna: '#e6c785' },
  '5Y': { label: 'PAKET 3 · OPTIMASI SISTEM', warna: '#e6c785' },
  '6Y': { label: 'PAKET 4 · KARBON & AIR', warna: '#e6c785' }
};

// kode: [baris 1 (putih), baris 2 (kuning), ikon utama, [tiga ikon satelit]]
export const SAMPUL = {
  '3F.01': ['KONTEKS', 'ORGANISASI', 'kompas', ['gedung', 'tim', 'hukum']],
  '3F.02': ['KEPEMIMPINAN', '& KOMITMEN', 'bendera', ['tim', 'perisai', 'target']],
  '3F.03': ['RENCANA', 'ENERGI', 'kalender', ['grafik', 'target', 'petir']],
  '3F.04': ['DUKUNGAN', 'SISTEM ENERGI', 'tim', ['dokumen', 'sertifikat', 'gir']],
  '3F.05': ['OPERASI', 'SISTEM ENERGI', 'gir', ['motor', 'ceklis', 'petir']],
  '3F.06': ['EVALUASI', 'KINERJA ENERGI', 'gauge', ['grafik', 'kaca', 'data']],
  '3F.07': ['EVALUASI', 'KINERJA SISTEM', 'ceklis', ['kaca', 'rapat', 'perisai']],
  '3F.08': ['TINDAKAN', 'PERBAIKAN', 'kunciPas', ['risiko', 'ceklis', 'siklus']],
  '3F.09': ['PENINGKATAN', 'BERKELANJUTAN', 'naik', ['siklus', 'daun', 'grafik']],
  '4F.01': ['RENCANA', 'AUDIT ENERGI', 'kalender', ['ceklis', 'tim', 'kaca']],
  '4F.02': ['RAPAT', 'PEMBUKAAN', 'rapat', ['jam', 'dokumen', 'tim']],
  '4F.03': ['DATA', 'BANGUNAN GEDUNG', 'gedung', ['data', 'salju', 'lampu']],
  '4F.04': ['DATA TERMAL', '& MEKANIKAL', 'termo', ['api', 'gir', 'data']],
  '4F.05': ['DATA SISTEM', 'KELISTRIKAN', 'petir', ['data', 'gelombang', 'motor']],
  '4F.06': ['RENCANA UKUR', 'BANGUNAN GEDUNG', 'ukur', ['gedung', 'kalender', 'gauge']],
  '4F.07': ['RENCANA UKUR', 'TERMAL & MEKANIKAL', 'ukur', ['termo', 'api', 'kalender']],
  '4F.08': ['RENCANA UKUR', 'KELISTRIKAN', 'ukur', ['petir', 'gelombang', 'kalender']],
  '4F.09': ['SURVEI LAPANGAN', 'BANGUNAN GEDUNG', 'kaca', ['gedung', 'lampu', 'salju']],
  '4F.10': ['SURVEI LAPANGAN', 'TERMAL & MEKANIKAL', 'kaca', ['api', 'pompa', 'kipas']],
  '4F.11': ['SURVEI LAPANGAN', 'KELISTRIKAN', 'kaca', ['petir', 'motor', 'gelombang']],
  '4F.12': ['ANALISIS DATA', 'BANGUNAN GEDUNG', 'grafik', ['gedung', 'kalkulator', 'lampu']],
  '4F.13': ['ANALISIS', 'TERMAL & MEKANIKAL', 'boiler', ['grafik', 'pompa', 'kalkulator']],
  '4F.14': ['ANALISIS SISTEM', 'KELISTRIKAN', 'trafo', ['grafik', 'motor', 'kalkulator']],
  '4F.15': ['LAPORAN HASIL', 'AUDIT ENERGI', 'dokumen', ['rapat', 'grafik', 'sertifikat']],
  '4F.18': ['GAMBARAN', 'AUDIT ENERGI', 'buku', ['target', 'kaca', 'dokumen']],
  '4F.19': ['TIM & PERALATAN', 'AUDIT', 'tim', ['ukur', 'kalender', 'helm']],
  '4F.20': ['METODOLOGI', 'AUDIT', 'alur', ['grafik', 'data', 'kaca']],
  '4F.21': ['TEMPLAT', 'LAPORAN AUDIT', 'dokumen', ['ceklis', 'grafik', 'uang']],
  '4F.22': ['ALAT UKUR', 'AUDIT ENERGI', 'gauge', ['petir', 'termo', 'ukur']],
  '4F.23': ['ENPI &', 'BENCHMARK', 'grafik', ['gauge', 'target', 'data']],
  '4F.24': ['TRAFO, BEBAN', '& HARMONISA', 'trafo', ['gelombang', 'petir', 'grafik']],
  '4F.25': ['SISTEM', 'PENCAHAYAAN', 'lampu', ['gedung', 'uang', 'daun']],
  '4F.26': ['MOTOR', 'LISTRIK & VSD', 'motor', ['gelombang', 'gauge', 'petir']],
  '4F.27': ['SISTEM', 'FAN', 'kipas', ['gauge', 'motor', 'grafik']],
  '4F.28': ['SISTEM', 'POMPA', 'pompa', ['tetes', 'gauge', 'grafik']],
  '4F.29': ['UDARA', 'TEKAN', 'tabung', ['tetes', 'gauge', 'api']],
  '4F.30': ['SISTEM', 'TATA UDARA', 'salju', ['gedung', 'termo', 'kipas']],
  '4F.31': ['REFRIGERASI', 'INDUSTRI', 'salju', ['termo', 'tabung', 'gauge']],
  '4F.32': ['BOILER', '& SISTEM UAP', 'boiler', ['api', 'tetes', 'gauge']],
  '4F.33': ['TUNGKU', 'INDUSTRI', 'tungku', ['api', 'termo', 'gauge']],
  '4F.34': ['KESELAMATAN', 'AUDITOR', 'helm', ['risiko', 'ceklis', 'perisai']],
  '5F.01': ['RENCANA AWAL', 'M&V', 'kalender', ['kaca', 'dokumen', 'target']],
  '5F.02': ['VARIABEL', 'RELEVAN', 'sebar', ['termo', 'gir', 'data']],
  '5F.03': ['BASELINE', 'ENERGI', 'garis', ['data', 'kalender', 'kalkulator']],
  '5F.04': ['DOKUMEN', 'RENCANA M&V', 'dokumen', ['ceklis', 'perisai', 'ukur']],
  '5F.05': ['PENGUMPULAN', 'DATA M&V', 'data', ['gauge', 'jam', 'ukur']],
  '5F.06': ['VERIFIKASI', 'PENGHEMATAN', 'perisai', ['uang', 'grafik', 'kaca']],
  '5F.07': ['KAJI ULANG', 'KINERJA ENERGI', 'siklus', ['garis', 'gauge', 'kaca']],
  '5F.08': ['LAPORAN', 'HASIL M&V', 'dokumen', ['sertifikat', 'grafik', 'uang']],
  // ===== S24 · ISO & Sistem Manajemen Terintegrasi =====
  '3Y.01': ['PRINSIP &', 'PROGRAM AUDIT', 'kompas', ['kalender', 'tim', 'ceklis']],
  '3Y.02': ['PERSIAPAN', 'AUDIT INTERNAL', 'ceklis', ['dokumen', 'kalender', 'tim']],
  '3Y.03': ['PELAKSANAAN', 'AUDIT INTERNAL', 'kaca', ['rapat', 'dokumen', 'gauge']],
  '3Y.04': ['TEMUAN &', 'TINDAK LANJUT', 'dokumen', ['risiko', 'kunciPas', 'siklus']],
  '3Y.05': ['SMEN BERTAHAP', 'UNTUK UMKM', 'naik', ['gedung', 'target', 'petir']],
  '3Y.06': ['PENGHEMATAN', 'ENERGI', 'uang', ['grafik', 'rumus', 'petir']],
  '4Y.01': ['MANAJEMEN ASET', 'ISO 55000', 'gir', ['uang', 'grafik', 'jam']],
  '4Y.02': ['SISTEM ASET', 'KLAUSUL 4–7', 'peta', ['tim', 'risiko', 'data']],
  '4Y.03': ['SISTEM ASET', 'KLAUSUL 8–10', 'kunciPas', ['ceklis', 'gauge', 'siklus']],
  '4Y.04': ['LINGKUNGAN', 'KLAUSUL 4–6', 'daun', ['risiko', 'hukum', 'target']],
  '4Y.05': ['LINGKUNGAN', 'KLAUSUL 7–8', 'tetes', ['dokumen', 'api', 'tim']],
  '4Y.06': ['LINGKUNGAN', 'KLAUSUL 9–10', 'grafik', ['kaca', 'ceklis', 'siklus']],
  '4Y.07': ['K3 KONTEKS', '& KEPEMIMPINAN', 'helm', ['tim', 'hukum', 'bendera']],
  '4Y.08': ['BAHAYA &', 'RISIKO K3', 'risiko', ['helm', 'api', 'perisai']],
  '4Y.09': ['K3 OPERASI', '& EVALUASI', 'perisai', ['ceklis', 'helm', 'siklus']],
  '4Y.10': ['STRUKTUR', 'HARMONIS', 'alur', ['dokumen', 'siklus', 'gir']],
  '4Y.11': ['RANCANGAN', 'SISTEM TERPADU', 'gedung', ['perisai', 'daun', 'petir']],
  '4Y.12': ['ENERGI &', 'ASET TERPADU', 'motor', ['petir', 'gir', 'grafik']],
  '4Y.13': ['DOKUMEN &', 'OPERASI TERPADU', 'dokumen', ['ceklis', 'gir', 'tim']],
  '4Y.14': ['AUDIT', 'TERINTEGRASI', 'sertifikat', ['kaca', 'rapat', 'peta']],
  '5Y.01': ['BIAYA', 'SIKLUS HIDUP', 'jam', ['uang', 'grafik', 'motor']],
  '5Y.02': ['PEMODELAN', 'FINANSIAL', 'kalkulator', ['uang', 'grafik', 'rumus']],
  '5Y.03': ['ASESMEN', 'UDARA TEKAN', 'tabung', ['gauge', 'ukur', 'gelombang']],
  '5Y.04': ['ASESMEN', 'SISTEM POMPA', 'pompa', ['tetes', 'gauge', 'motor']],
  '5Y.05': ['EFISIENSI', 'MOTOR & FAN', 'kipas', ['motor', 'petir', 'ukur']],
  '5Y.06': ['SISTEM UAP', '& BOILER', 'boiler', ['api', 'termo', 'gauge']],
  '6Y.01': ['INVENTARIS', 'GAS RUMAH KACA', 'data', ['api', 'daun', 'kalkulator']],
  '6Y.02': ['NETRAL', 'KARBON', 'daun', ['target', 'surya', 'siklus']],
  '6Y.03': ['DEKARBONISASI', 'ISO 50100', 'naik', ['petir', 'surya', 'target']],
  '6Y.04': ['EFISIENSI', 'AIR', 'tetes', ['pompa', 'gauge', 'daun']]
};

const skemaDari = kode => {
  const n = +kode.slice(3);
  if (kode.startsWith('4F') && n >= 18) return SKEMA.GIZ;
  return SKEMA[kode.slice(0, 2)];
};

// Titik cahaya latar: deterministik per kode supaya build ulang identik.
const acak = seed => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const svgIkon = (k, ukuran, warna, lebar = 2.2) =>
  `<svg viewBox="0 0 48 48" width="${ukuran}" height="${ukuran}" fill="none" stroke="${warna}" stroke-width="${lebar}" stroke-linecap="round" stroke-linejoin="round">${IK[k]}</svg>`;

function halaman(kode) {
  const [b1, b2, utama, satelit] = SAMPUL[kode];
  const S = skemaDari(kode), r = acak([...kode].reduce((a, c) => a * 31 + c.charCodeAt(0), 7) % 2147483646 + 1);
  const bintik = Array.from({ length: 46 }, () => `<circle cx="${(r() * 1280).toFixed(0)}" cy="${(r() * 500).toFixed(0)}" r="${(0.6 + r() * 1.8).toFixed(1)}" fill="#fff" opacity="${(0.08 + r() * 0.3).toFixed(2)}"/>`).join('');
  // Lantai grid perspektif di bawah.
  const garis = [];
  for (let i = -12; i <= 12; i++) garis.push(`<line x1="${640 + i * 30}" y1="470" x2="${640 + i * 190}" y2="720"/>`);
  for (let j = 0; j < 7; j++) { const y = 470 + Math.pow(j / 6, 1.9) * 250; garis.push(`<line x1="0" y1="${y.toFixed(0)}" x2="1280" y2="${y.toFixed(0)}"/>`); }
  const CX = 985, CY = 360, R = 196;
  const sudut = [208, 152, 330];
  const sat = satelit.map((k, i) => {
    const a = sudut[i] * Math.PI / 180, x = CX + R * Math.cos(a), y = CY + R * Math.sin(a);
    return `<div class="sat" style="left:${(x - 50).toFixed(0)}px;top:${(y - 50).toFixed(0)}px">${svgIkon(k, 54, '#eaf2ff', 2.4)}</div>`;
  }).join('');
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  *{box-sizing:border-box}body{margin:0;width:1280px;height:720px;overflow:hidden;font-family:"Inter Display","Inter",sans-serif;
    background:radial-gradient(900px 600px at ${CX}px ${CY}px, ${S.warna}33, transparent 60%),linear-gradient(160deg,#0b1630 0%,#081022 55%,#050a17 100%)}
  .bg{position:absolute;inset:0}
  .lantai{stroke:${S.warna};stroke-width:1.2;opacity:.16}
  .kiri{position:absolute;left:70px;top:0;bottom:0;width:690px;display:flex;flex-direction:column;justify-content:center;gap:18px}
  .label{align-self:flex-start;font-weight:800;font-size:25px;letter-spacing:.14em;color:#0a1122;background:${S.warna};padding:9px 18px 8px;border-radius:999px}
  h1{margin:0;font-weight:900;line-height:.98;letter-spacing:-.01em;text-transform:uppercase;text-shadow:0 6px 26px rgba(0,0,0,.55)}
  h1 span{display:block;width:max-content;white-space:nowrap}
  h1 .a{color:#fff}h1 .b{color:#ffd84a}
  .garis{width:120px;height:7px;border-radius:4px;background:${S.warna};box-shadow:0 0 22px ${S.warna}}
  .cincin{position:absolute;left:${CX - R}px;top:${CY - R}px;width:${2 * R}px;height:${2 * R}px;border-radius:50%;border:3px solid ${S.warna}aa;box-shadow:0 0 40px ${S.warna}66, inset 0 0 60px ${S.warna}33}
  .cincin2{position:absolute;left:${CX - R + 34}px;top:${CY - R + 34}px;width:${2 * R - 68}px;height:${2 * R - 68}px;border-radius:50%;border:2px dashed ${S.warna}55}
  .inti{position:absolute;left:${CX - 125}px;top:${CY - 125}px;width:250px;height:250px;border-radius:50%;display:grid;place-items:center;
    background:radial-gradient(circle at 40% 35%, #1c2d55, #0b1428 70%);box-shadow:0 0 0 2px ${S.warna}88, 0 0 70px ${S.warna}88}
  .inti svg{filter:drop-shadow(0 0 14px ${S.warna})}
  .sat{position:absolute;width:100px;height:100px;border-radius:50%;display:grid;place-items:center;background:#0f1d3d;border:3px solid ${S.warna};box-shadow:0 0 26px ${S.warna}88}
  </style></head><body>
  <svg class="bg" viewBox="0 0 1280 720">${bintik}<g class="lantai">${garis.join('')}</g></svg>
  <div class="cincin"></div><div class="cincin2"></div>
  <div class="inti">${svgIkon(utama, 168, S.warna, 2.1)}</div>${sat}
  <div class="kiri"><span class="label">${S.label}</span><h1 id="j"><span class="a">${b1}</span><span class="b">${b2}</span></h1><span class="garis"></span></div>
</body></html>`;
}

const keluar = path.join(ROOT, 'img/modul');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sampul-s6-'));
const hanya = process.argv.slice(2);
const daftar = Object.keys(SAMPUL).filter(k => !hanya.length || hanya.includes(k));
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
for (const kode of daftar) {
  await p.setContent(halaman(kode), { waitUntil: 'load' });
  // Kecilkan huruf sampai baris terpanjang muat di kolom kiri (maks 112 px),
  // sesudah font termuat supaya ukurannya diukur dengan huruf yang benar.
  await p.evaluate(async () => {
    await document.fonts.ready;
    const h = document.getElementById('j'); let f = 112; h.style.fontSize = f + 'px';
    while (f > 40 && [...h.children].some(s => s.getBoundingClientRect().width > 640)) { f -= 2; h.style.fontSize = f + 'px'; }
  });
  await p.screenshot({ path: path.join(tmp, kode + '.png') });
}
await b.close();
// PNG 1280×720 -> WebP 800×450 (Lanczos), kualitas 80: ±30–60 KB per sampul.
execFileSync('python3', ['-I', '-c', `
import sys, os
from PIL import Image
src, dst = sys.argv[1], sys.argv[2]
for f in sorted(os.listdir(src)):
    if f.endswith('.png'):
        Image.open(os.path.join(src, f)).convert('RGB').resize((800, 450), Image.LANCZOS).save(os.path.join(dst, f[:-4] + '.webp'), 'WEBP', quality=80, method=6)
`, tmp, keluar]);
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`Sampul S6+S24: ${daftar.length} berkas di img/modul/`);
