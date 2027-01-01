// Unduh PPT sebagai .pptx (ppt-unduh.js) dari pemutar dan dari halaman modul.
// BASE=http://127.0.0.1:8080 node tests/ppt-unduh.test.mjs
// SEMUA=1 membuat berkas untuk semua dek (sekitar 4 menit); BAGIAN=0/3 sepertiganya.
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import fs from 'node:fs';
const BASE = process.env.BASE || process.env.ESA_URL || 'http://127.0.0.1:8080';
let gagal = 0, lulus = 0;
const cek = (ok, nama) => { if (ok) lulus++; else { gagal++; console.log('✗ ' + nama); } };
const kode = fs.readdirSync(new URL('../data/ppt/', import.meta.url)).map(f => f.slice(0, -5)).sort();
const [bag, dari] = (process.env.BAGIAN || '0/1').split('/').map(Number);
const pilih = process.env.SEMUA ? kode.filter((_, i) => i % dari === bag) : ['3P.02', '3L.03', '4F.31', '3S.09', kode[new Date().getDate() * 17 % kode.length]];
const br = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
const c = await br.newContext({ acceptDownloads: true, viewport: { width: 1366, height: 768 }, serviceWorkers: 'block' }); await c.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, r => r.abort());
await c.addInitScript(() => { try { localStorage.setItem('esa_logged_in_user', JSON.stringify({ name: 'Uji', email: 'uji@contoh.id', loggedAt: Date.now(), provider: 'manual' })); } catch {} });
const p = await c.newPage(), galat = []; p.on('pageerror', e => galat.push(e.message));
// Pemutar: tombolnya mengunduh berkas bernama jelas.
await p.goto(BASE + '/ppt.html?m=3P.02'); await p.waitForSelector('.slide');
const [d] = await Promise.all([p.waitForEvent('download'), p.click('#unduh')]), isi = fs.readFileSync(await d.path());
cek(/^Electra Academy - 3P\.02 .+\.pptx$/.test(d.suggestedFilename()), 'nama berkas: ' + d.suggestedFilename());
cek(isi.subarray(0, 2).toString() === 'PK' && isi.length > 3e5, 'berkasnya pptx berisi gambar');
await p.waitForFunction(() => document.querySelector('#unduh').textContent === 'Unduh PPT' && !document.querySelector('#unduh').disabled); cek(true, 'tombol kembali siap');
cek(await p.evaluate(() => !window.ESA_DIAM), 'adegan di layar bergerak lagi sesudah mengunduh');
const buruk = await p.evaluate(async () => { const t = await (await fetch('/ppt-gambar.js')).text(), n = [...new Set([...t.matchAll(/(?:^|[,{\s])([a-z]\w*)\s*:/g)].map(m => m[1]))].filter(k => { try { return esaGambar(k); } catch { return false; } }); return [n.length, n.filter(k => new DOMParser().parseFromString('<svg xmlns="http://www.w3.org/2000/svg">' + esaGambar(k) + '</svg>', 'image/svg+xml').querySelector('parsererror'))]; });
cek(buruk[0] > 300 && !buruk[1].length, `semua ikon XML yang sah (${buruk[0]}; rusak: ${buruk[1]})`);
for (const k of pilih) {
  const r = await p.evaluate(async k => {
    const D = await (await fetch(`/data/ppt/${k}.json`)).json(), z = await JSZip.loadAsync(await esaBuatPptx(D)), f = Object.keys(z.files), salah = [];
    const xml = async n => new DOMParser().parseFromString(await z.file(n).async('string'), 'text/xml');
    const harap = D.slide.reduce((a, s) => a + (s.t === 'cek' ? 2 : s.t === 'varian' ? s.v.length : s.t === 'adegan' ? (s.pilihan || [1]).length : 1), 0), sl = f.filter(n => /slides\/slide\d+\.xml$/.test(n));
    if (sl.length !== harap) salah.push(`${sl.length} slide, seharusnya ${harap}`);
    let teks = '', kosong = 0;
    for (const n of sl) { const x = await xml(n), t = [...x.getElementsByTagName('a:t')].map(e => e.textContent).join(' '); teks += t + ' '; if (x.querySelector('parsererror') || /undefined|NaN|\[object/.test(t)) salah.push(n + ' rusak'); if (!x.getElementsByTagName('p:pic').length && !x.getElementsByTagName('a:tbl').length) kosong++; }
    if (kosong) salah.push(kosong + ' slide tanpa gambar atau tabel');
    for (const s of D.slide) for (const t of [s.h, ...(Array.isArray(s.p) ? s.p : []).map(b => b[1]), ...(s.t === 'varian' ? s.v : []).map(v => v[2]), s.a, s.t === 'soal' ? s.hasil : 0, ...(s.rows || []).flat()]) if (t && typeof t === 'string' && !teks.includes(t)) salah.push('hilang: ' + t.slice(0, 50));
    const catat = D.slide.filter(s => (s.catatan || []).length); let nt = ''; for (const n of f.filter(n => /notesSlides\/notesSlide\d+\.xml$/.test(n))) nt += (await xml(n)).documentElement.textContent;
    for (const s of catat) if (!nt.includes(s.catatan[0].split('\n')[0])) salah.push('catatan hilang: ' + s.h);
    if (!/name="Electra"/.test(await z.file('ppt/theme/theme1.xml').async('string'))) salah.push('tema bawaan Office');
    return salah;
  }, k).catch(e => [e.message.slice(0, 200)]);
  cek(!r.length, `${k}: ${r.slice(0, 5).join('; ')}`);
}
// Halaman modul: tombol di bawah PPT mengunduh dek yang sedang dibuka.
await p.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
await p.waitForFunction(() => typeof openModul === 'function' && typeof esaTempatModul === 'function' && window.CURRICULUM && CURRICULUM.S1, null, { timeout: 30000 });
await p.evaluate(() => { const t = esaTempatModul('3L.03'); openModul('3L.03', t.track, t.level); }); await p.waitForSelector('.esa-tile', { state: 'attached' }); await p.evaluate(() => switchTab('slides'));
await p.frameLocator('#slides-wrap > iframe').locator('.slide').waitFor();
cek(!await p.frameLocator('#slides-wrap > iframe').locator('#unduh').isVisible(), 'di dalam modul tombolnya cukup satu');
const tb = p.locator('[data-unduh]:visible'); cek(await tb.count() === 1 && /Unduh PPT/.test(await tb.textContent()), 'satu tombol unduh terlihat di modul');
if (process.env.POTRET) await p.screenshot({ path: process.env.POTRET });
cek(await p.getAttribute('a.esa-lihat-tautan', 'href') === '/ppt.html?m=3L.03', 'tautan tab baru tetap ke PPT');
const [m] = await Promise.all([p.waitForEvent('download'), tb.click()]); cek(/3L\.03/.test(m.suggestedFilename()), 'modul mengunduh deknya sendiri');
const href = await p.evaluate(() => ['https://docs.google.com/presentation/d/AB-c_1/edit', 'https://drive.google.com/file/d/XY9/view', 'https://drive.google.com/drive/folders/Q', ''].map(u => (esaTombolUnduhPPT(u).match(/href="([^"]+)/) || [])[1] || ''));
cek(href.join() === 'https://docs.google.com/presentation/d/AB-c_1/export/pptx,https://drive.google.com/uc?export=download&id=XY9,,', 'tautan unduh Google: ' + href);
await p.setViewportSize({ width: 390, height: 844 }); cek(await tb.count() === 1, 'tombol unduh terlihat di ponsel: ' + await tb.count());
cek(!galat.length, 'tanpa galat ' + galat.join('; '));
await br.close(); console.log(`${lulus} lulus, ${gagal} gagal`); process.exit(gagal ? 1 : 0);
