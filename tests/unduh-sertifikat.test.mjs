// Penjaga unduhan sertifikat sekali klik.
//   BASE=http://127.0.0.1:8080 node tests/unduh-sertifikat.test.mjs
//
// Latar: PDF dulu dibuat setelah tombol diklik dan butuh lebih dari 5 detik.
// Saat jadi, izin klik di Safari sudah kedaluwarsa sehingga unduhannya ditolak
// diam-diam. Pustakanya juga diambil dari CDN, dan html2canvas ikut menyalin
// video dan gambar luar di halaman lalu menunggu semuanya selesai dimuat.
//
// Yang dijaga: PDF sudah jadi sebelum diklik, tombolnya tautan unduhan biasa,
// klik langsung mengunduh, klik yang terlalu cepat tetap berbuah, semuanya
// berjalan tanpa jaringan luar, dan sumber luar yang macet tidak menahannya.
import { chromium, devices } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const ASAL = process.env.BASE || process.env.ESA_URL || 'http://127.0.0.1:8080';
let gagal = 0;
const cek = (nama, ok, info = '') => { console.log(`${ok ? 'PASS' : 'FAIL'} ${nama}${ok ? '' : ' — ' + info}`); if (!ok) gagal++; };

const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8'), js = fs.readFileSync(path.join(ROOT, 'kelulusan.js'), 'utf8');
for (const f of ['html2canvas-1.4.1.min.js', 'jspdf-2.5.1.umd.min.js', 'qrcodejs-1.0.0.min.js']) cek(`pustaka ${f} dari situs sendiri`, html.includes(`/vendor/pdf/${f}`) && fs.existsSync(path.join(ROOT, 'vendor/pdf', f)));
cek('tidak ada pustaka PDF dari CDN', !/cdnjs|jsdelivr\.net\/npm\/qrcodejs/.test(html) && !/fonts\.googleapis|cdnjs/.test(js));

const browser = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
async function buka(opsi) {
  const ctx = await browser.newContext({ acceptDownloads: true, serviceWorkers: 'block', ...opsi });
  await ctx.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (r) => r.abort());
  await ctx.route('**/macet/**', () => {});                       // tidak pernah dijawab
  await ctx.addInitScript(() => {
    try {
      localStorage.setItem('esa_logged_in_user', JSON.stringify({ name: 'Rina Kartika Sari', email: 'uji@contoh.id', loggedAt: Date.now(), provider: 'manual' }));
      const d = JSON.parse(localStorage.getItem('esa_data_v1') || '{}');
      d.profile = { name: 'Rina Kartika Sari', email: '' }; localStorage.setItem('esa_data_v1', JSON.stringify(d));
    } catch (e) {}
  });
  const p = await ctx.newPage(), galat = [];
  p.on('pageerror', (e) => galat.push(e.message));
  await p.goto(ASAL + '/', { waitUntil: 'load' });
  await p.waitForTimeout(600);
  // Terbitkan lewat jalur aslinya: semua kuis lulus, lalu buka halaman perannya.
  await p.evaluate(() => {
    const d = JSON.parse(localStorage.getItem('esa_data_v1')); d.modules = {};
    CURRICULUM.S6.filter((m) => m.level === 'L3').forEach((m) => { d.modules[m.code] = { passed: true, bestScore: 86, attempts: 1 }; });
    localStorage.setItem('esa_data_v1', JSON.stringify(d));
  });
  await p.reload({ waitUntil: 'load' });
  await p.waitForTimeout(600);
  await p.evaluate(() => { showView('courses'); openJalur('S6'); });
  await p.waitForFunction(() => document.querySelector('#view-jalur .jl-panggung'), null, { timeout: 20000 });
  await p.evaluate(() => esaJalurKe('bagian', { level: 'L3' }));
  await p.waitForFunction(() => JSON.parse(localStorage.getItem('esa_kelulusan_v1') || '{}').S6_L3, null, { timeout: 15000 });
  await p.waitForSelector('#kl-overlay', { timeout: 15000 });
  return { p, ctx, galat };
}
const SIAP = '#kl-overlay a[data-kl-unduh][href^="blob:"]';
const halamanPdf = async (d) => { const b = fs.readFileSync(await d.path()); return { pdf: b.subarray(0, 5).toString() === '%PDF-', kb: Math.round(b.length / 1024), halaman: (b.toString('latin1').match(/\/Type \/Page\b/g) || []).length }; };

for (const [label, opsi] of [['desktop', { viewport: { width: 1366, height: 800 } }], ['iPad', devices['iPad Pro 11']]]) {
  const { p, ctx, galat } = await buka(opsi);
  // Video dan gambar luar yang tidak kunjung selesai dimuat.
  await p.evaluate(() => { const f = document.createElement('iframe'), g = new Image(); f.src = '/macet/video'; g.src = '/macet/gambar.png'; document.querySelector('#view-jalur').append(f, g); });
  await p.waitForSelector(SIAP, { timeout: 40000 }).catch(() => {});
  const a = await p.evaluate((s) => { const e = document.querySelector(s); return e && { unduh: e.download, teks: e.textContent }; }, SIAP);
  cek(`${label}: PDF sudah jadi sebelum tombol diklik, walau ada sumber luar yang macet`, !!a && /^Sertifikat_Kelulusan_.*Rina_Kartika_Sari\.pdf$/.test(a.unduh) && a.teks === 'Unduh sertifikat (PDF)', JSON.stringify(a));
  if (a) {
    const t = Date.now();
    const [d] = await Promise.all([p.waitForEvent('download', { timeout: 5000 }).catch(() => null), p.click(SIAP)]);
    cek(`${label}: klik langsung mengunduh (${Date.now() - t} ms)`, !!d && Date.now() - t < 2500);
    const isi = d && await halamanPdf(d);
    cek(`${label}: berkasnya PDF utuh: sertifikat + daftar materi`, isi && isi.pdf && isi.halaman === 2 && isi.kb > 150, JSON.stringify(isi));
    cek(`${label}: ada jalan lain bila peramban tidak mengunduh`, await p.evaluate(() => { const e = document.querySelector('.kl-buka'); return e.offsetHeight > 0 && e.querySelector('a').href.startsWith('blob:'); }));
    cek(`${label}: kartu tetap muat satu layar`, await p.evaluate(() => { const k = document.querySelector('.kl-kartu'); return k.getBoundingClientRect().bottom <= innerHeight + 1 && k.scrollHeight <= k.clientHeight + 1; }));
    // Buka ulang: PDF yang sama dipakai lagi, tidak dibuat dari awal.
    await p.evaluate(() => { document.querySelector('[data-kl-tutup]').click(); esaBukaKelulusan('S6_L3'); });
    cek(`${label}: dibuka lagi, langsung siap`, await p.waitForSelector(SIAP, { timeout: 1500 }).then(() => true, () => false));
  }
  cek(`${label}: wadah sementara dibersihkan, tanpa galat`, !galat.length && await p.evaluate(() => !document.querySelector('.esa-cert-container .ks-page')), galat.join(' | '));
  await ctx.close();
}
{
  // Diklik sebelum PDF siap, dan diminta dari daftar sertifikat di profil.
  const { p, ctx } = await buka({ viewport: { width: 1366, height: 800 } });
  await p.evaluate(() => document.querySelector('[data-kl-tutup]').click());
  const [d] = await Promise.all([p.waitForEvent('download', { timeout: 40000 }).catch(() => null), p.evaluate(() => esaUnduhKelulusan('S6_L3'))]);
  cek('dari profil / klik sebelum siap: unduhan menyusul sendiri dan tombolnya jadi tautan', !!d && await p.evaluate((s) => !!document.querySelector(s), SIAP));
  // Sertifikat level: berkas diserahkan lewat bilah dengan tautan yang bisa diketuk lagi.
  const [d2] = await Promise.all([p.waitForEvent('download', { timeout: 5000 }).catch(() => null), p.evaluate(() => esaSerahkanBerkas(new Blob(['%PDF-uji'], { type: 'application/pdf' }), 'uji.pdf'))]);
  cek('sertifikat level: terunduh dan tautannya tetap tersedia', !!d2 && d2.suggestedFilename() === 'uji.pdf' && await p.evaluate(() => { const a = document.querySelector('#kl-siap a'); return a.download === 'uji.pdf' && a.offsetHeight > 0; }));
  await ctx.close();
}
await browser.close();
console.log(gagal ? `${gagal} GAGAL` : 'Semua lolos');
process.exit(gagal ? 1 : 0);
