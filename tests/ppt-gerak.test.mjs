// PPT bergerak (data/ppt/<kode>.json + /ppt.html + ppt-gambar.js, ppt-adegan.js, ppt-rangkai.js).
// Jalankan dengan server statis: BASE=http://127.0.0.1:8080 node tests/ppt-gerak.test.mjs
// Isi semua dek diperiksa di Node; peramban menelusuri satu dek per Academy.
// KODE=3F.01,4F.05 menelusuri dek tertentu saja;
// SEMUA=1 menelusuri semua dek (beberapa menit), mis. setelah mengubah tampilan;
// BAGIAN=0/3 mengambil sepertiganya supaya bisa dijalankan berdampingan.
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import fs from 'node:fs';
import vm from 'node:vm';

const ROOT = new URL('../', import.meta.url), baca = f => fs.readFileSync(new URL(f, ROOT), 'utf8');
const BASE = process.env.BASE || process.env.ESA_URL || 'http://127.0.0.1:8080';
let gagal = 0, lulus = 0;
const cek = (ok, nama) => { if (ok) lulus++; else { gagal++; console.log('✗ ' + nama); } };

const w = { ESA_ANGKA: x => String(x) }; w.window = w; vm.createContext(w);
for (const f of ['data/module-media.js', 'ppt-gambar.js', 'ppt-adegan.js', 'ppt-rangkai.js']) vm.runInContext(baca(f), w);
const kode = fs.readdirSync(new URL('data/ppt/', ROOT)).map(f => f.replace('.json', '')).sort();
const pakai = Object.keys(w.MODULE_MEDIA).filter(k => /^\/ppt\.html/.test(w.MODULE_MEDIA[k].slideUrl || '')).sort();
cek(pakai.join() === kode.join() && pakai.every(k => w.MODULE_MEDIA[k].slideUrl === '/ppt.html?m=' + k), 'module-media.js dan data/ppt mendaftarkan modul yang sama');
const JENIS = [...baca('ppt.html').matchAll(/^    (\w+): function \(s\) \{/gm)].map(m => m[1]);
const ada = n => !!w.esaGambar(n);
const dek = Object.fromEntries(kode.map(k => [k, JSON.parse(baca(`data/ppt/${k}.json`))]));
// Menggambar adegan tanpa peramban: menangkap data kurang dan label yang mengecil.
const gambar = (g, ukuran) => {
  const wadah = { set innerHTML(v) { this.isi = v; }, firstChild: { addEventListener() {}, querySelectorAll: () => [] } };
  w.ESA_TEKS = []; w.ADEGAN[g.g](wadah, { ...g, ...ukuran });
  return { rusak: /undefined|NaN/.test(wadah.isi), kecil: w.ESA_TEKS.filter(t => t.u < 17 && t.u0 > 18).map(t => t.s) };
};
for (const k of kode) {
  const d = dek[k], salah = [];
  if (d.kode !== k || !d.judul || !d.academy || !d.sumber || d.slide.length < 16) salah.push(`tidak lengkap (${d.slide.length} slide)`);
  if (!/^https:\/\/lh3\.googleusercontent\.com\/d\/[\w-]+=w\d+$/.test(d.gambar) && !fs.existsSync(new URL('.' + d.gambar, ROOT))) salah.push('sampul tidak ada: ' + d.gambar);
  const jenis = d.slide.map(s => s.t);
  if (jenis[0] !== 'sampul' || jenis[1] === 'tujuan' || !jenis.includes('tujuan') || !jenis.includes('cek') || jenis.at(-1) !== 'rangkum') salah.push('kerangka: ' + jenis.join(' '));
  let hidup = 0; const adegan = new Set();
  for (const [i, s] of d.slide.entries()) {
    const n = `slide ${i + 1}`;
    if (!s.h || !JENIS.includes(s.t)) salah.push(`${n}: judul/jenis ${s.t}`);
    if (['tujuan', 'langkah', 'salah', 'rangkum'].includes(s.t)) for (const x of s.isi) if (!ada(x[0])) salah.push(`${n}: gambar ${x[0]}`);
    const g = s.t === 'gambar' ? [s.g] : s.t === 'varian' ? s.v.map(x => x[3]) : [];
    if (g.length || s.adegan || s.t === 'susun' || s.t === 'hitung') hidup++;
    if (s.adegan && !w.ADEGAN[s.adegan]) salah.push(`${n}: adegan ${s.adegan}`);
    if (s.adegan) adegan.add(s.adegan);
    for (const x of g) {
      adegan.add(x.g);
      if (!w.ADEGAN[x.g]) { salah.push(`${n}: adegan ${x.g}`); continue; }
      for (const u of [s.lebar ? { W: 1240, H: 410 } : {}, ['donat', 'ukur', 'segitiga', 'matriks', 'zona'].includes(x.g) ? {} : { W: 620, H: s.lebar ? 740 : 560 }]) {
        const h = gambar(x, u); if (h.rusak) salah.push(`${n}: data ${x.g} kurang`); if (h.kecil.length) salah.push(`${n}: label terlalu panjang: ${h.kecil}`);
      }
    }
    if (s.ket && s.t === 'gambar' && s.ket.length !== w.esaLabelSimpul(s.g).length) salah.push(`${n}: keterangan ${s.ket.length} butir`);
  }
  if (hidup < d.slide.length * .4) salah.push(`hanya ${hidup} dari ${d.slide.length} slide berilustrasi bergerak`);
  if (adegan.size < 5) salah.push(`hanya ${adegan.size} jenis adegan`);
  cek(!salah.length, `${k}: ${salah.join('; ')}`);
}

const perAcademy = Object.values(Object.groupBy(kode, k => dek[k].academy)).map(a => a[new Date().getDate() % a.length]);
const [bag, dari] = (process.env.BAGIAN || '0/1').split('/').map(Number);
const telusur = process.env.KODE ? process.env.KODE.split(',').filter((k, i) => dek[k] && i % dari === bag) : process.env.SEMUA ? kode.filter((_, i) => i % dari === bag) : [...new Set(['3P.02', '3V.02', ...perAcademy])].filter(k => dek[k]);
const br = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
const uji = async (nama, viewport, daftar) => {
  const c = await br.newContext({ viewport }); await c.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, r => r.abort());
  const p = await c.newPage(), galat = []; p.on('pageerror', e => galat.push(e.message));
  for (const k of daftar) {
    await p.goto(`${BASE}/ppt.html?m=${k}`); await p.waitForSelector('.slide');
    // Telusuri seluruh dek di dalam halaman: nomor, tombol, penjelasan, dan muat-tidaknya.
    const salah = await p.evaluate(({ slide, hp }) => {
      const q = s => document.querySelector(s), salah = [], n = slide.length;
      const muat = ket => {
        const r = q('.slide'), b = r.getBoundingClientRect(); r.classList.add('ukurpas'); // ukur pada keadaan akhir, bukan di tengah gerak masuk
        const lewat = [...r.querySelectorAll('.teks,.ubin,.baris,.soalkiri')].filter(e => e.scrollHeight > e.clientHeight + 2 || e.scrollWidth > e.clientWidth + 2);
        const lg = r.querySelector('.lukisan svg');
        if (r.scrollWidth > r.clientWidth + 1 || lewat.length || (!hp && r.scrollHeight > r.clientHeight + 1)) salah.push(`${ket}: tidak muat (${r.scrollHeight - r.clientHeight}, ${lewat.map(e => e.className)})`);
        if (lg && lg.getBoundingClientRect().height < b.height * (hp ? .14 : .22)) salah.push(`${ket}: gambarnya terlalu kecil (${Math.round(lg.getBoundingClientRect().height)})`);
        const jd = r.querySelector('h2'), tb = r.querySelector('.tabel'); if (jd && tb && tb.getBoundingClientRect().top < jd.getBoundingClientRect().bottom - 1) salah.push(`${ket}: tabel menimpa judul`);
        const u = parseFloat(r.style.getPropertyValue('--u')); if (u && u < parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--u')) * .56) salah.push(`${ket}: teksnya mengecil terlalu jauh`);
        r.classList.remove('ukurpas');
      };
      slide.forEach((s, i) => {
        const ket = `slide ${i + 1} ${s.t}`; if (q('#hal').textContent !== `${i + 1} / ${n}`) salah.push(ket + ': nomor');
        muat(ket);
        if (s.t === 'cek') { q('.cek .utama').click(); if (q('.cek p').textContent !== s.a) salah.push(ket + ': jawaban'); muat(ket + ' terbuka'); }
        (s.pilihan || []).forEach(x => { q(`.pilih [data-v="${x.v}"]`).click(); if (q('.teks .isi').textContent !== x.k + x.t) salah.push(`${ket}: pilihan ${x.v}`); });
        (s.ket || []).forEach((x, j) => { if (!Array.isArray(s.ket)) return; q(`.pilih [data-v="${j}"]`).click(); if (!q('.teks .isi').textContent.endsWith(x)) salah.push(`${ket}: keterangan ${j}`); muat(`${ket} pilihan ${j}`); });
        (s.v || []).length && s.t === 'varian' && s.v.forEach((x, j) => { q(`.pilih [data-v="${j}"]`).click(); if (q('.teks .isi').textContent !== x[1] + x[2] || !q('.lukisan svg')) salah.push(`${ket}: varian ${j}`); muat(`${ket} varian ${j}`); });
        if (s.t === 'susun') { q('.is').value = 20; q('.ip').value = 3; q('.ip').dispatchEvent(new Event('input')); if (q('.angka').textContent !== '64 VTegangan300 AhKapasitas19,2 kWhEnergi') salah.push(ket + ': 3P20S harus 64 V, 300 Ah, 19,2 kWh'); }
        if (s.t === 'gambar' && !q('.lukisan svg').querySelector('animateMotion,.muncul,.tumbuh,.lukis,.lari,.kabur,.dn,.goyang')) salah.push(ket + ': gambar diam');
        if (s.catatan) { q('#jelas').click(); if (!q('#catatan') || s.catatan.some(c => !q('#catatan').textContent.includes(c))) salah.push(ket + ': penjelasan'); document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); if (q('#catatan')) salah.push(ket + ': penjelasan tidak tertutup'); }
        if (i < n - 1) q('#maju').click();
      });
      return salah;
    }, { slide: dek[k].slide.map(s => ({ ...s, ket: Array.isArray(s.ket) ? s.ket : undefined })), hp: nama === 'HP' });
    cek(!salah.length, `${nama} ${k}: ${salah.join(' | ')}`);
  }
  if (daftar[0] === telusur[0]) { await p.goto(BASE + '/ppt.html?m=<b>'); await p.waitForTimeout(100); cek(/belum tersedia/.test(await p.textContent('#panggung')), `${nama}: kode tidak dikenal diberi keterangan`); }
  cek(!galat.length, `${nama}: tanpa galat ${galat.join('; ')}`); await c.close();
};
// Adegan sel berjalan dengan bingkai: isinya harus benar-benar berubah.
const bergerak = async () => {
  const p = await br.newPage({ viewport: { width: 990, height: 460 } }); await p.goto(`${BASE}/ppt.html?m=3P.02#4`); await p.waitForSelector('.lukisan svg');
  const g = () => p.innerHTML('.lukisan svg'), a = await g(); await p.waitForTimeout(400); cek(a !== await g(), 'adegan sel bergerak'); await p.close();
};
// Di dalam aplikasi: PPT tampil pertama dan slide terakhir membawa peserta ke kuis.
const aplikasi = async () => {
  const c = await br.newContext({ viewport: { width: 1366, height: 768 }, serviceWorkers: 'block' }); await c.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, r => r.abort());
  await c.addInitScript(() => { try { localStorage.setItem('esa_logged_in_user', JSON.stringify({ name: 'Uji', email: 'uji@contoh.id', loggedAt: Date.now(), provider: 'manual' })); } catch {} });
  const p = await c.newPage(); await p.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
  await p.waitForFunction(() => typeof openModul === 'function' && typeof esaTempatModul === 'function' && window.CURRICULUM && CURRICULUM.S1, null, { timeout: 30000 });
  for (const k of [telusur[0], telusur.at(-1)]) {
    await p.evaluate(k => { const t = esaTempatModul(k); openModul(k, t.track, t.level); }, k); await p.waitForSelector('.esa-tile', { state: 'attached' }); await p.evaluate(() => switchTab('slides'));
    const f = p.frameLocator(`#slides-wrap > iframe[src$="${k}"]`); await f.locator('.slide').waitFor();
    cek(await p.getAttribute('#slides-wrap', 'data-lihat') === 'slide', `aplikasi ${k}: PPT jadi tampilan pertama`);
    for (let i = 1; i < dek[k].slide.length; i++) await f.locator('#maju').click();
    if (process.env.POTRET) await p.screenshot({ path: process.env.POTRET });
    await f.locator('#maju').click(); cek(await p.isVisible('#panel-quiz'), `aplikasi ${k}: tombol akhir membuka kuis`);
  }
  await c.close();
};
const tugas = []; for (const [n, v] of [['laptop', { width: 990, height: 460 }], ['layar penuh', { width: 1366, height: 768 }], ['HP', { width: 364, height: 640 }]]) for (let i = 0; i < telusur.length; i += 60) tugas.push(() => uji(n, v, telusur.slice(i, i + 60)));
tugas.push(aplikasi, bergerak);
await Promise.all([0, 1, 2, 3].map(async () => { while (tugas.length) await tugas.shift()(); }));
await br.close(); console.log(`${lulus} lulus, ${gagal} gagal`); process.exit(gagal ? 1 : 0);
