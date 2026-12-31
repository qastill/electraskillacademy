// PPT bergerak (data/ppt/<kode>.json + /ppt.html + ppt-adegan.js).
// Jalankan dengan server statis: BASE=http://127.0.0.1:8080 node tests/ppt-gerak.test.mjs
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import fs from 'node:fs';
import vm from 'node:vm';

const ROOT = new URL('../', import.meta.url), baca = f => fs.readFileSync(new URL(f, ROOT), 'utf8');
const BASE = process.env.BASE || process.env.ESA_URL || 'http://127.0.0.1:8080';
let gagal = 0, lulus = 0;
const cek = (ok, nama) => { if (ok) lulus++; else { gagal++; console.log('✗ ' + nama); } };

const w = {}; w.window = w; vm.createContext(w); vm.runInContext(baca('data/module-media.js'), w);
const kode = fs.readdirSync(new URL('data/ppt/', ROOT)).map(f => f.replace('.json', ''));
const pakai = Object.keys(w.MODULE_MEDIA).filter(k => /^\/ppt\.html/.test(w.MODULE_MEDIA[k].slideUrl || ''));
cek(pakai.sort().join() === kode.slice().sort().join() && pakai.every(k => w.MODULE_MEDIA[k].slideUrl === '/ppt.html?m=' + k), 'module-media.js dan data/ppt mendaftarkan modul yang sama');
const adegan = [...baca('ppt-adegan.js').match(/g\.ADEGAN = \{([^}]+)\}/)[1].matchAll(/(\w+):/g)].map(m => m[1]);
const dek = Object.fromEntries(kode.map(k => [k, JSON.parse(baca(`data/ppt/${k}.json`))]));
for (const k of kode) {
  const d = dek[k];
  cek(d.kode === k && d.sumber && d.slide.length >= 12, `${k}: lengkap (${d.slide.length} slide)`);
  cek(fs.existsSync(new URL('.' + d.gambar, ROOT)), `${k}: gambar sampul ada`);
  cek(d.slide.every(s => s.h && (!s.adegan || adegan.includes(s.adegan))), `${k}: tiap slide berjudul dan adegannya ada`);
  cek(d.slide.filter(s => s.adegan || s.t === 'susun' || s.t === 'hitung').length >= d.slide.length / 3, `${k}: sepertiga slide atau lebih berisi ilustrasi bergerak`);
}

const br = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
const uji = async (nama, viewport) => {
  const c = await br.newContext({ viewport }); await c.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, r => r.abort());
  const p = await c.newPage(), galat = []; p.on('pageerror', e => galat.push(e.message));
  for (const k of kode) {
    await p.goto(`${BASE}/ppt.html?m=${k}`); await p.waitForSelector('.slide');
    for (let i = 0; i < dek[k].slide.length; i++) {
      const s = dek[k].slide[i], n = `${nama} ${k} slide ${i + 1}`;
      cek(await p.textContent('#hal') === `${i + 1} / ${dek[k].slide.length}`, `${n}: nomor`);
      if (s.t === 'cek') { await p.click('.cek .utama'); cek((await p.textContent('.cek p')) === s.a, `${n}: jawaban muncul`); }
      for (const x of s.pilihan || []) { await p.click(`.pilih [data-v="${x.v}"]`); cek((await p.textContent('.teks .isi')) === x.k + x.t, `${n}: pilihan ${x.v} mengganti teks`); }
      if (s.adegan) { const g = () => p.evaluate(() => document.querySelector('.lukisan svg').innerHTML.length + document.querySelector('.lukisan svg').innerHTML); const a = await g(); await p.waitForTimeout(250); cek(s.t === 'lebar' || a !== await g(), `${n}: gambar bergerak`); }
      if (s.t === 'susun') { await p.evaluate(() => { const q = c => document.querySelector(c); q('.is').value = 20; q('.ip').value = 3; q('.ip').dispatchEvent(new Event('input')); }); cek(await p.textContent('.angka') === '64 VTegangan300 AhKapasitas19,2 kWhEnergi', `${n}: 3P20S = 64 V, 300 Ah, 19,2 kWh`); }
      const l = await p.evaluate(() => { const r = document.querySelector('.slide'); return { x: r.scrollWidth - r.clientWidth, y: r.scrollHeight - r.clientHeight, potong: [...r.querySelectorAll('.teks,.ubin,.baris')].filter(e => e.scrollHeight > e.clientHeight + 2 || e.scrollWidth > e.clientWidth + 2).length }; });
      cek(l.x <= 1 && !l.potong && (nama === 'HP' || l.y <= 1), `${n}: muat (${JSON.stringify(l)})`);
      if (s.catatan) { await p.click('#jelas'); cek(await p.isVisible('#catatan'), `${n}: penjelasan terbuka`); await p.keyboard.press('Escape'); cek(!await p.$('#catatan'), `${n}: penjelasan tertutup`); }
      if (i < dek[k].slide.length - 1) await p.click('#maju');
    }
  }
  await p.goto(BASE + '/ppt.html?m=<b>'); cek(/belum tersedia/.test(await p.textContent('#panggung')), `${nama}: kode tidak dikenal diberi keterangan`);
  cek(!galat.length, `${nama}: tanpa galat ${galat.join('; ')}`); await c.close();
};
// Di dalam aplikasi: slide terakhir membawa peserta ke kuis.
const aplikasi = async () => {
  const c = await br.newContext({ viewport: { width: 1366, height: 768 }, serviceWorkers: 'block' }); await c.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, r => r.abort());
  await c.addInitScript(() => { try { localStorage.setItem('esa_logged_in_user', JSON.stringify({ name: 'Uji', email: 'uji@contoh.id', loggedAt: Date.now(), provider: 'manual' })); } catch {} });
  const p = await c.newPage(); await p.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
  await p.waitForFunction(() => typeof openModul === 'function' && typeof esaTempatModul === 'function' && window.CURRICULUM && CURRICULUM.S1, null, { timeout: 30000 });
  await p.evaluate(k => { const t = esaTempatModul(k); openModul(k, t.track, t.level); }, kode[0]); await p.waitForSelector('.esa-tile', { state: 'attached' }); await p.evaluate(() => switchTab('slides'));
  const f = p.frameLocator('#slides-wrap > iframe'); await f.locator('.slide').waitFor();
  cek(await p.getAttribute('#slides-wrap', 'data-lihat') === 'slide', 'aplikasi: PPT jadi tampilan pertama');
  for (let i = 1; i < dek[kode[0]].slide.length; i++) await f.locator('#maju').click();
  if (process.env.POTRET) await p.screenshot({ path: process.env.POTRET });
  await f.locator('#maju').click(); cek(await p.isVisible('#panel-quiz'), 'aplikasi: tombol akhir membuka kuis'); await c.close();
};
await Promise.all([uji('laptop', { width: 990, height: 460 }), uji('layar penuh', { width: 1366, height: 768 }), uji('HP', { width: 364, height: 640 }), aplikasi()]);
await br.close(); console.log(`${lulus} lulus, ${gagal} gagal`); process.exit(gagal ? 1 : 0);
