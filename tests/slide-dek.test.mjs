// PPT yang disimpan di situs sendiri (data/slide-dek.js + /slide.html).
// Jalankan dengan server statis: BASE=http://127.0.0.1:8080 node tests/slide-dek.test.mjs
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import fs from 'node:fs';
import vm from 'node:vm';

const ROOT = new URL('../', import.meta.url);
const BASE = process.env.BASE || process.env.ESA_URL || 'http://127.0.0.1:8080';
let gagal = 0, lulus = 0;
const cek = (ok, nama) => { if (ok) lulus++; else gagal++; console.log((ok ? '✓ ' : '✗ ') + nama); };

const w = {}; w.window = w;
w.document = { getElementById: () => null, querySelector: () => null, querySelectorAll: () => [], addEventListener() {} };
vm.createContext(w);
for (const f of ['data/app-data.js', 'data/module-media.js', 'data/slide-dek.js']) vm.runInContext(fs.readFileSync(new URL(f, ROOT), 'utf8'), w);
const { dek, modul } = w.ESA_SLIDE;
const semuaKode = new Set(Object.values(w.CURRICULUM).flat().map(m => m.code));
const lewatSitus = Object.keys(w.MODULE_MEDIA).filter(k => /^\/slide\.html/.test(w.MODULE_MEDIA[k].slideUrl || ''));
cek(lewatSitus.sort().join() === Object.keys(modul).sort().join(), 'module-media.js dan slide-dek.js mendaftarkan modul yang sama');
cek(lewatSitus.every(k => w.MODULE_MEDIA[k].slideUrl === '/slide.html?m=' + k), 'alamat slide menunjuk ke modulnya sendiri');
cek(Object.keys(modul).every(k => semuaKode.has(k)), 'semua kode modul ada di kurikulum');
for (const [id, d] of Object.entries(dek)) {
  const berkas = fs.readdirSync(new URL(`img/slide/${id}/`, ROOT)).sort();
  const harap = Object.keys(d.halaman).map(n => String(n).padStart(2, '0') + '.webp').sort();
  cek(berkas.join() === harap.join(), `${id}: berkas gambar persis sama dengan daftar halaman`);
  cek(berkas.every(b => fs.statSync(new URL(`img/slide/${id}/${b}`, ROOT)).size <= 300 * 1024), `${id}: tiap gambar ≤ 300 KB`);
  cek(!!d.penyusun && !!d.judul, `${id}: penyusun disebut`);
}
// Halaman 2 dan 23 dek asli memuat data kontak pribadi penyusunnya.
cek(!dek['plts-bess'].halaman[2] && !dek['plts-bess'].halaman[23], 'halaman profil dan kartu nama tidak dimuat');
cek(Object.values(modul).every(([id, h]) => dek[id] && h.length >= 2 && new Set(h).size === h.length && h.every(n => dek[id].halaman[n])), 'tiap modul memuat minimal 2 halaman yang ada');

const browser = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
const uji = async (nama, viewport) => {
  const ctx = await browser.newContext({ viewport });
  await ctx.addInitScript(() => { try { localStorage.setItem('esa_logged_in_user', JSON.stringify({ name: 'Uji', email: 'uji@contoh.id', loggedAt: Date.now(), provider: 'manual' })); } catch {} });
  const p = await ctx.newPage();
  const galat = []; p.on('pageerror', e => galat.push(e.message));
  await p.goto(BASE + '/slide.html?m=3P.14');
  const muat = () => p.waitForFunction(() => { const g = document.getElementById('gambar'); return g.complete && g.naturalWidth === 1920; });
  await muat();
  const baca = () => p.evaluate(() => ({ no: document.getElementById('nomor').textContent, src: document.getElementById('gambar').getAttribute('src'), geser: document.documentElement.scrollWidth - innerWidth, gulir: document.documentElement.scrollHeight - innerHeight, kredit: document.getElementById('kredit').textContent }));
  let b = await baca();
  cek(b.no === '1 / 4' && /17\.webp$/.test(b.src), `${nama}: slide pertama modul tampil (${b.no})`);
  cek(b.geser <= 0 && b.gulir <= 0, `${nama}: penampil muat satu layar`);
  cek(/Penyusun: .+/.test(b.kredit), `${nama}: nama penyusun tampil`);
  cek(await p.isDisabled('#mundur'), `${nama}: tombol mundur mati di slide pertama`);
  await p.click('#maju'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight');
  b = await baca();
  cek(b.no === '4 / 4' && await p.isDisabled('#maju'), `${nama}: tombol dan panah maju sampai akhir (${b.no})`);
  await p.click('#semua'); await muat(); b = await baca();
  cek(b.no === '13 / 16' && /19\.webp$/.test(b.src), `${nama}: semua slide, posisi tetap (${b.no})`);
  await p.click('#semua');
  cek((await baca()).no === '4 / 4', `${nama}: kembali ke slide modul ini`);
  await p.goto(BASE + '/slide.html?m=<b>x');
  cek(/belum tersedia/.test(await p.textContent('#bidang')), `${nama}: kode tidak dikenal diberi keterangan`);
  cek(!galat.length, `${nama}: tanpa galat ${galat.join('; ')}`);
  await ctx.close();
};
await Promise.all([uji('laptop', { width: 1366, height: 768 }), uji('HP', { width: 390, height: 844 })]);
await browser.close();
console.log(`${lulus} lulus, ${gagal} gagal`);
process.exit(gagal ? 1 : 0);
