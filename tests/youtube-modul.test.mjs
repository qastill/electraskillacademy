/* Tab YouTube: tiap modul punya tiga video publik yang langsung diputar di halaman.
 * Bagian 1 memeriksa datanya; bagian 2 memutarnya di browser (YouTube dipalsukan). */
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { createRequire } from 'node:module';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const URL_APP = process.env.ESA_URL || 'http://127.0.0.1:8080';
let salah = 0, n = 0;
const cek = (ok, pesan) => { n++; if (!ok) { salah++; console.log('FAIL ' + pesan); } };

const g = { console }; g.window = g; vm.createContext(g);
for (const f of ['data/app-data', 'academy-names', 'data/youtube-map', 'data/kurikulum-peran', 'kurikulum-peran']) vm.runInContext(fs.readFileSync(path.join(ROOT, f + '.js'), 'utf8'), g);
const kode = [...new Set(Object.values(vm.runInContext('CURRICULUM', g)).flat().map((m) => m.code))];
const DIR = path.join(ROOT, 'data/youtube');
const pakai = {};
const peta = vm.runInContext('typeof YOUTUBE_MAP === "undefined" ? {} : YOUTUBE_MAP', g);
for (const k of kode) {
  const f = path.join(DIR, k + '.json');
  if (!fs.existsSync(f)) { cek(false, `${k}: belum punya rekomendasi YouTube`); continue; }
  const d = JSON.parse(fs.readFileSync(f, 'utf8'));
  cek(d.length >= 3 && d.length <= 4, `${k}: ${d.length} video, harus 3 (atau 4 dengan cadangan)`);
  cek(d.filter((v) => v.id !== peta[k]).length >= 3, `${k}: kurang dari 3 setelah video utama dikeluarkan`);
  cek(new Set(d.map((v) => v.id)).size === d.length, `${k}: ada video kembar`);
  cek(new Set(d.map((v) => v.t.toLowerCase().replace(/[^a-z0-9]/g, ''))).size === d.length, `${k}: ada dua video berjudul sama`);
  for (const v of d) {
    cek(/^[\w-]{11}$/.test(v.id), `${k}: ID tidak sah ${v.id}`);
    cek(!!(v.t && v.n && v.k) && v.k.length <= 120, `${k} ${v.id}: judul, kanal, dan keterangan harus terisi`);
    cek(/^https:\/\/www\.youtube\.com\//.test(v.u), `${k} ${v.id}: alamat kanal harus di YouTube`);
    cek(['Indonesia', 'Inggris', 'Spanyol'].includes(v.b), `${k} ${v.id}: bahasa "${v.b}"`);
    (pakai[v.id] = pakai[v.id] || []).push(k);
  }
}
for (const [id, k] of Object.entries(pakai)) cek(k.length <= 6, `${id} dipakai ${k.length} modul: ${k}`);
console.log(`data: ${kode.length} modul, ${Object.keys(pakai).length} video berbeda`);

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const br = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
for (const [w, h] of [[1366, 768], [390, 844]]) {
  const uk = `${w}×${h}`, minta = [];
  const p = await br.newPage({ viewport: { width: w, height: h } });
  // Halaman modul butuh login; tanpa ini hasilnya bergantung pada kapan gerbang login terpasang.
  await p.addInitScript(() => { try { localStorage.esa_logged_in_user = JSON.stringify({ name: 'Peserta Uji', email: 'uji@contoh.id', loggedAt: Date.now(), provider: 'manual' }); } catch (e) {} });
  await p.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (r) => {
    const u = r.request().url(); minta.push(u);
    if (/youtube/.test(u)) return r.fulfill({ contentType: 'text/html', body: '<body style="background:#345">video</body>' });
    return r.abort();
  });
  await p.goto(URL_APP + '/', { waitUntil: 'domcontentloaded' });
  await p.waitForFunction(() => typeof openModul === 'function' && typeof esaTempatModul === 'function' && window.CURRICULUM && window.CURRICULUM.S1, null, { timeout: 30000 });
  const buka = async (k) => {
    await p.evaluate((x) => { window.esaIsMemberActive = () => true; const t = esaTempatModul(x); openModul(x, t.track, t.level); }, k);
    await p.waitForFunction(() => document.querySelectorAll('#youtube-content .yt-item').length || document.querySelector('.yt-kosong'), null, { timeout: 15000 });
    await p.evaluate(() => switchTab('youtube'));
  };
  const k1 = kode.find((k) => k === '3P.12') || kode[0], k2 = kode[0];
  await buka(k1);
  cek(!/live class/i.test(await p.locator('.modul-tabs').innerText()), `${uk}: tab Live Class sudah diganti`);
  cek(await p.locator('#youtube-content .yt-item').count() === 3, `${uk} ${k1}: tiga video`);
  cek(!minta.some((u) => /youtube-nocookie/.test(u) && /autoplay/.test(u)), `${uk}: tidak ada video yang mulai sendiri`);
  const utama = await p.evaluate((k) => (esaResolveModuleMedia(k) || {}).youtubeId || '', k1);
  const data = JSON.parse(fs.readFileSync(path.join(DIR, k1 + '.json'), 'utf8')).filter((v) => v.id !== utama);
  await p.locator('#youtube-content .yt-besar').click();
  cek((await p.locator('#youtube-content iframe').getAttribute('src')).includes('/embed/' + data[0].id + '?autoplay=1'), `${uk}: klik gambar langsung memutar video pertama`);
  await p.locator('#youtube-content .yt-item').nth(2).click();
  cek(await p.locator('#youtube-content iframe').count() === 1 && (await p.locator('#youtube-content iframe').getAttribute('src')).includes('/embed/' + data[2].id), `${uk}: klik daftar mengganti video, hanya satu yang berputar`);
  cek((await p.locator('#youtube-content .yt-buka').getAttribute('href')) === 'https://www.youtube.com/watch?v=' + data[2].id, `${uk}: tautan ke YouTube ikut video`);
  const ukur = await p.evaluate(() => ({ lebar: document.documentElement.scrollWidth - innerWidth, layar: document.querySelector('.yt-layar').getBoundingClientRect().toJSON() }));
  cek(ukur.lebar <= 0 && ukur.layar.width >= Math.min(300, w * 0.7) && ukur.layar.height >= 180, `${uk}: pemutar cukup besar dan tidak melebar keluar (${JSON.stringify(ukur)})`);
  await p.evaluate(() => switchTab('quiz'));
  cek(await p.locator('#youtube-content iframe').count() === 0, `${uk}: video berhenti saat pindah tab`);
  await buka(k2);
  const beda = JSON.parse(fs.readFileSync(path.join(DIR, k2 + '.json'), 'utf8'));
  await p.waitForFunction((t) => { const e = document.querySelector('#youtube-content .yt-judul'); return e && t.includes(e.textContent); }, beda.map((v) => v.t), { timeout: 10000 }).catch(() => cek(false, `${uk}: ganti modul mengganti video`));
  // Data gagal dimuat: peserta tetap dapat tautan pencarian.
  await p.route('**/data/youtube/**', (r) => r.fulfill({ status: 404, body: '' }));
  await p.evaluate((x) => esaYoutubeModul({ code: x, title: 'Uji' }), k1);
  await p.waitForSelector('.yt-kosong a', { state: 'attached', timeout: 5000 }).catch(() => cek(false, `${uk}: tautan pencarian saat data gagal dimuat`));
  await p.close();
}
await br.close();
console.log(salah ? `${salah} dari ${n} GAGAL` : `OK ${n} pemeriksaan`);
process.exit(salah ? 1 : 0);
