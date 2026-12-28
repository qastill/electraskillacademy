// Beranda: 24 ubin Academy tanpa langkah "pilih bidang", muat satu layar
// bersama panggung; "Masuk Academy" berdenyut; suara mati sampai ditekan;
// tautan Gallery disembunyikan tetapi halamannya tersimpan. Library: setiap
// buku punya sampul sendiri.
//
// Jalankan server dari akar repo (python3 -m http.server 8080), lalu:
//   ESA_URL=http://127.0.0.1:8080 CHROMIUM=/opt/pw-browsers/chromium node tests/lobi.test.mjs
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const BASE = (process.env.ESA_URL || process.env.BASE || 'http://127.0.0.1:8080').replace(/\/$/, '');
let gagal = 0;
const cek = (syarat, pesan) => { if (!syarat) gagal++; console.log((syarat ? 'OK    ' : 'GAGAL ') + pesan); };

// ── Sampul buku ──
const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'data/books.js'), 'utf8'), ctx);
const sampul = ctx.BOOKS.map(b => b.cover);
const tanpa = ctx.BOOKS.filter(b => !b.cover || !fs.existsSync(path.join(ROOT, b.cover))).map(b => b.id);
cek(ctx.BOOKS.length >= 120 && !tanpa.length, `${ctx.BOOKS.length} buku punya berkas sampul${tanpa.length ? ' — kurang: ' + tanpa.slice(0, 5) : ''}`);
cek(new Set(sampul).size === sampul.length, 'tidak ada dua buku memakai sampul yang sama');
const isi = new Map(); const kembar = [];
for (const s of sampul) { const f = path.join(ROOT, s); if (!fs.existsSync(f)) continue; const h = fs.readFileSync(f).toString('base64'); if (isi.has(h)) kembar.push(s); isi.set(h, s); }
cek(!kembar.length, 'isi berkas sampulnya pun berbeda semua');

let chromium;
for (const c of ['playwright', `${execSync('npm root -g').toString().trim()}/playwright/index.mjs`]) {
  try { ({ chromium } = await import(c)); break; } catch { /* coba berikutnya */ }
}
const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
async function buka(viewport, opsi = {}) {
  const c = await b.newContext({ viewport, ...opsi });
  const p = await c.newPage(); p.galat = []; p.on('pageerror', e => p.galat.push(e.message));
  await p.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, r => r.abort());
  await p.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
  await p.waitForFunction(() => document.querySelectorAll('.academy-card').length && window.esaPeranJalur && typeof openJalur === 'function');
  await p.waitForTimeout(700);
  return p;
}

// ── Semua Academy muat satu layar ──
for (const [nama, w, h] of [['desktop', 1440, 860], ['layar lebar', 1920, 970], ['laptop pendek', 1366, 650], ['tablet', 820, 1180], ['ponsel', 390, 844]]) {
  const p = await buka({ width: w, height: h });
  const r = await p.evaluate(() => {
    const kartu = [...document.querySelectorAll('.academy-choices .academy-card')], kotak = kartu.map(k => k.getBoundingClientRect());
    const cta = document.getElementById('esa-sticky-mobile-cta'), bawah = cta && getComputedStyle(cta).display !== 'none' ? cta.getBoundingClientRect().top : innerHeight;
    return { n: kartu.length, nama: Object.keys(ACADEMY_NAMES).length, atas: document.querySelector('.career-stage').getBoundingClientRect().top, bawah: Math.max(...kotak.map(k => k.bottom)), batas: bawah,
      panggung: document.querySelector('.career-world').getBoundingClientRect().height, lebar: document.documentElement.scrollWidth - innerWidth,
      potong: [...document.querySelectorAll('.academy-card-name')].filter(e => e.scrollWidth > e.clientWidth + 1 || e.getBoundingClientRect().bottom > e.closest('.academy-card').getBoundingClientRect().bottom + 1).map(e => e.textContent) };
  });
  cek(r.n === r.nama && r.n === 24 && r.atas > 0 && r.bawah <= r.batas + 1, `${nama}: ${r.n} Academy dan panggung muat satu layar (${Math.round(r.bawah)}/${Math.round(r.batas)} px)`);
  const m = await p.evaluate(() => { const k = s => document.querySelector(s).getBoundingClientRect(), t = k('#academy-enter'), l = k('.career-layout'), g = k('.career-stage'), u = k('.academy-picker');
    return { teks: document.getElementById('academy-enter').textContent, nama: ACADEMY_NAMES[esaLobbyCurrent()], penuh: document.getElementById('academy-enter').offsetWidth === document.querySelector('.career-layout').offsetWidth && Math.abs(t.left + t.width / 2 - l.left - l.width / 2) <= 1, urut: t.top >= g.bottom && t.bottom <= u.top + 4, tinggi: t.height }; });
  cek(m.teks.includes('Masuk ' + m.nama) && m.penuh && m.urut && m.tinggi >= 48, `${nama}: tombol "Masuk ${m.nama}" selebar halaman, di bawah panggung (${Math.round(m.tinggi)} px)`);
  cek(r.panggung >= 125 && r.lebar <= 0 && !r.potong.length, `${nama}: panggung ${Math.round(r.panggung)} px, nama utuh, tidak melebar${r.potong.length ? ' — ' + r.potong : ''}`);
  if (p.galat.length) cek(false, nama + ': ' + p.galat[0]);
  await p.context().close();
}

// ── Pilih, denyut, masuk ──
{
  const p = await buka({ width: 1440, height: 860 });
  cek(await p.evaluate(() => !document.querySelector('.academy-cat, .academy-rail') && !/pilih bidang/i.test(document.querySelector('.academy-lobby').textContent)), 'langkah "pilih bidang" sudah tidak ada');
  await p.click('[data-academy="S4"]');
  cek(await p.evaluate(() => esaLobbyCurrent() === 'S4' && document.getElementById('career-role').textContent === 'TRANSMISSION ENGINEER' && document.querySelector('.academy-card.is-selected').dataset.card === 'S4'), 'klik ubin menampilkan Academy itu di panggung');
  const gerak = await p.evaluate(() => {
    const a = s => { const e = document.querySelector(s); return e ? getComputedStyle(e).animationName : ''; };
    return { masuk: a('.academy-enter'), kilau: getComputedStyle(document.querySelector('.academy-enter'), ':before').animationName, lambai: a('.engineer-lambai'), kirim: a('.energy-kirim path'), partikel: document.querySelectorAll('.partikel').length };
  });
  cek(gerak.masuk === 'masuk-denyut' && gerak.kilau === 'masuk-kilau', 'tombol Masuk Academy berdenyut');
  cek(gerak.lambai === 'engineer-lambai' && gerak.kirim === 'energy-kirim' && gerak.partikel > 8, 'karakter melambai, energi mengalir, partikel naik');
  await p.click('#motion-toggle');
  cek(await p.evaluate(() => getComputedStyle(document.querySelector('.engineer-lambai')).animationPlayState === 'paused'), 'tombol jeda menghentikan animasi');
  await p.click('#motion-toggle');

  // Suara
  cek(await p.evaluate(() => !window.esaSuaraLobi && document.getElementById('suara-toggle').getAttribute('aria-pressed') === 'false'), 'suara mati dan berkasnya belum diunduh sebelum ditekan');
  await p.click('#suara-toggle'); await p.waitForFunction(() => window.esaSuaraLobi?.status.hidup);
  await p.click('[data-academy="S2"]'); await p.waitForTimeout(300);
  cek(await p.evaluate(() => { const s = esaSuaraLobi.status; return s.keadaan === 'running' && s.id === 'S2' && !s.senyap; }), 'suara menyala dan mengikuti Academy yang dipilih');
  await p.click('#suara-toggle'); await p.waitForTimeout(1200);
  cek(await p.evaluate(() => !esaSuaraLobi.status.hidup && esaSuaraLobi.status.keadaan === 'suspended'), 'suara mati saat tombol ditekan lagi');
  await p.click('#suara-toggle'); await p.waitForTimeout(200);

  await p.click('[data-academy="S2"]'); await p.waitForTimeout(800);
  cek(await p.evaluate(() => document.getElementById('view-jalur').classList.contains('active')), 'klik ubin yang sudah terpilih langsung masuk');
  await p.waitForTimeout(700);
  cek(await p.evaluate(() => esaSuaraLobi.status.senyap), 'suara senyap setelah meninggalkan beranda');
  await p.evaluate(() => showView('home'));

  // Gallery
  cek(await p.evaluate(() => !![...document.querySelectorAll('#view-gallery')].length && ![...document.querySelectorAll('a, button')].some(e => e.textContent.trim() === 'Gallery')), 'tautan Gallery disembunyikan, halamannya tersimpan');
  cek(!p.galat.length, 'tanpa galat halaman' + (p.galat.length ? ': ' + p.galat[0] : ''));
  await p.context().close();
}
{
  const p = await buka({ width: 1440, height: 860 }, { reducedMotion: 'reduce' });
  cek(await p.evaluate(() => ['.academy-enter', '.engineer-lambai', '.engineer'].every(s => getComputedStyle(document.querySelector(s)).animationName === 'none')), 'diam bila perangkat meminta kurangi gerakan');
  await p.context().close();
}
await b.close();
console.log(gagal ? `\n${gagal} GAGAL` : '\nSemua lulus');
process.exit(gagal ? 1 : 0);
