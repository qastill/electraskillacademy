// Penjaga sampul bergerak (sampul-gerak.js + data/sampul-gerak.js + vid/sampul/).
//   BASE=http://127.0.0.1:8080 node tests/sampul-gerak.test.mjs
//
// Yang dijaga: setiap sampul 3D punya video, daftar dan berkas cocok, video
// ringan, hanya kartu yang terlihat yang memuat video, gerak berhenti di luar
// layar, dan mode "kurangi gerakan" / hemat data hanya menampilkan gambar.
// Chromium milik Playwright tidak punya dekoder H.264, jadi permintaan .mp4
// dijawab dengan contoh WebM kecil; yang diuji di sini pemutarnya, bukan kodeknya.
import { chromium, devices } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const ASAL = process.env.BASE || process.env.ESA_URL || 'http://127.0.0.1:8080';
const baca = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
let gagal = 0, lulus = 0;
const cek = (nama, ok, info = '') => { if (ok) { lulus++; console.log('✓ ' + nama); } else { gagal++; console.log('✗ ' + nama + (info ? ' — ' + info : '')); } };

// --- berkas ---
const w = {}; vm.runInNewContext(baca('data/sampul-gerak.js'), { window: w });
const adegan = [1, 2, 3, 4].flatMap((i) => [...baca(`tools/lab-cover/modul${i}.py`).matchAll(/^@s\('([^']+)'/gm)].map((m) => m[1]));
const lab = fs.readdirSync(path.join(ROOT, 'img/lab')).filter((f) => f.endsWith('.webp')).map((f) => f.slice(0, -5));
let total = 0;
for (const [jenis, wajib] of [['modul', adegan], ['lab', lab]]) {
  const daftar = w.SAMPUL_GERAK[jenis].split(' '), dir = path.join(ROOT, 'vid/sampul', jenis);
  const berkas = fs.readdirSync(dir).map((f) => f.replace(/\.mp4$/, ''));
  cek(`${jenis}: daftar sama dengan berkas (${daftar.length})`, daftar.slice().sort().join() === berkas.slice().sort().join());
  const kurang = wajib.filter((k) => !daftar.includes(k));
  cek(`${jenis}: setiap sampul 3D punya video`, !kurang.length, kurang.slice(0, 8).join(', '));
  const tanpa = daftar.filter((k) => !fs.existsSync(path.join(ROOT, `img/${jenis}/${k}.webp`)));
  cek(`${jenis}: setiap video punya gambar diam`, !tanpa.length, tanpa.join(', '));
  const berat = daftar.map((k) => [k, fs.statSync(path.join(dir, k + '.mp4')).size]); total += berat.reduce((a, b) => a + b[1], 0);
  cek(`${jenis}: tiap video 5–400 KB`, berat.every(([, n]) => n > 5e3 && n < 400 * 1024), berat.filter(([, n]) => n <= 5e3 || n >= 400 * 1024).slice(0, 5).join(' '));
}
cek(`total video wajar (${(total / 1048576).toFixed(1)} MB)`, total < 60 * 1048576);
const html = baca('index.html');
cek('index.html memuat daftar, pemutar, dan gayanya', /data\/sampul-gerak\.js\?v=\d+/.test(html) && /"\/sampul-gerak\.js\?v=\d+/.test(html) && /sampul-gerak\.css\?v=\d+/.test(html));

// --- pemutar ---
const contoh = fs.readFileSync(path.join(ROOT, 'tests/contoh-sampul.webm'));
const browser = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
async function buka(opsi, bagian, siapkan) {
  const ctx = await browser.newContext({ serviceWorkers: 'block', ...opsi });
  await ctx.addInitScript(() => { try { localStorage.setItem('esa_logged_in_user', JSON.stringify({ name: 'Uji', email: 'uji@contoh.id', loggedAt: Date.now(), provider: 'manual' })); } catch (e) {} });
  if (siapkan) await ctx.addInitScript(siapkan);
  const p = await ctx.newPage(), minta = [], galat = [];
  p.on('pageerror', (e) => galat.push(e.message));
  await p.route('**/vid/sampul/**', (r) => { minta.push(new URL(r.request().url()).pathname); return r.fulfill({ body: contoh, contentType: 'video/webm' }); });
  await p.goto(ASAL + '/', { waitUntil: 'load' });
  await p.waitForTimeout(600);
  await p.evaluate(() => openJalur('S21'));
  await p.waitForFunction(() => document.querySelector('#level-list .jl-panggung'), null, { timeout: 30000 });
  const lv = await p.evaluate(() => esaTahapJalur('S21').find((s) => s.jenis === 'peran').id);
  await p.evaluate((l) => esaJalurKe('bagian', { level: l }), lv);
  await p.waitForTimeout(150);
  await p.click(`.jl-kartu-bagian[data-bagian="${bagian}"]`);
  // Sambutan bagian ini dijaga tests/pemandu.test.mjs; di sini dilewati seperti menekan Lewati.
  await p.click('.smb-lewati'); await p.waitForFunction(() => !document.querySelector('.smb'));
  await p.waitForTimeout(300);
  await p.locator('.crs-thumb:visible, .catalog-art--sampul:visible').first().scrollIntoViewIfNeeded().catch(() => {});
  await p.waitForTimeout(1800);
  return { p, ctx, minta, galat };
}
const keadaan = (p) => p.evaluate(() => [...document.querySelectorAll('.sg-video')].map((v) => {
  const a = v.getBoundingClientRect(), b = v._img.getBoundingClientRect();
  return { main: !v.paused, t: v.currentTime, tampak: a.right > 0 && a.left < innerWidth && a.bottom > 0 && a.top < innerHeight, pas: Math.abs(a.width - b.width) < 2 && Math.abs(a.height - b.height) < 2 && Math.abs(a.left - b.left) < 2, siap: v.classList.contains('siap'), bisu: v.muted };
}));

for (const [nama, opsi] of [['desktop', { viewport: { width: 1366, height: 768 } }], ['ponsel', devices['iPhone 13']]]) {
  const { p, ctx, minta, galat } = await buka(opsi, 'teori');
  const v = await keadaan(p), kartu = await p.evaluate(() => document.querySelectorAll('#level-list .crs-card').length);
  cek(`${nama} Teori: video berputar tanpa suara di atas gambar`, v.length > 0 && v.some((x) => x.main && x.siap && x.t > 0) && v.every((x) => x.pas && x.bisu), JSON.stringify(v));
  cek(`${nama} Teori: hanya kartu yang terlihat yang memuat video`, v.length < kartu && v.filter((x) => x.main).every((x) => x.tampak) && new Set(minta).size === v.length, `${v.length}/${kartu}, ${minta.length} permintaan`);
  await p.click('.esa-deck-next:visible');
  await p.waitForTimeout(1500);
  const v2 = await keadaan(p);
  cek(`${nama} Teori: slide berikutnya bergerak, yang lama berhenti`, v2.some((x) => x.main && x.tampak) && v2.filter((x) => !x.tampak).every((x) => !x.main), JSON.stringify(v2));
  cek(`${nama} Teori: tanpa galat dan tanpa geser menyamping`, !galat.length && await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), galat.join(' | '));
  await ctx.close();
}
{
  const { p, ctx, minta } = await buka({ viewport: { width: 1366, height: 768 } }, 'praktik');
  const v = await keadaan(p);
  cek('Praktik: sampul lab bergerak', v.some((x) => x.main && x.siap) && v.every((x) => x.pas) && minta.some((m) => m.includes('/lab/')), JSON.stringify(v));
  await ctx.close();
}
for (const [nama, opsi, siapkan] of [
  ['kurangi gerakan', { viewport: { width: 1366, height: 768 }, reducedMotion: 'reduce' }, null],
  ['hemat data', { viewport: { width: 1366, height: 768 } }, () => Object.defineProperty(navigator, 'connection', { value: { saveData: true } })],
]) {
  const { p, ctx, minta } = await buka(opsi, 'teori', siapkan);
  cek(`${nama}: gambar diam, tanpa unduhan video`, !minta.length && await p.evaluate(() => !document.querySelector('.sg-video, .sg-geser') && document.querySelectorAll('#level-list .crs-thumb > img').length > 0));
  await ctx.close();
}
await browser.close();
console.log(`${lulus} lulus, ${gagal} gagal`);
process.exit(gagal ? 1 : 0);
