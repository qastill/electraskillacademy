// Daftar modul Teori tampil sebagai slide per unit kerja dan muat satu layar.
// Jalankan dengan server statis: BASE=http://127.0.0.1:8080 node tests/daftar-slide.test.mjs
import { chromium, devices } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { readFileSync } from 'node:fs';

const ASAL = process.env.BASE || process.env.ESA_URL || 'http://127.0.0.1:8080';
let gagal = 0, lulus = 0;
const cek = (nama, ok, info = '') => { if (ok) { lulus++; console.log('✓ ' + nama); } else { gagal++; console.log('✗ ' + nama + (info ? ' — ' + info : '')); } };

// --- statis: skrip terpasang dan dipanggil sesudah daftar dirender ---
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
cek('index.html memuat daftar-slide.js sesudah kurikulum-peran.js', /kurikulum-peran\.js\?v=\d+"><\/script>\s*<script src="\/daftar-slide\.js\?v=\d+">/.test(html));
cek('renderLevels memanggil esaDaftarSlide sesudah list.innerHTML', /list\.innerHTML = isi;[\s\S]{0,300}esaDaftarSlide\(/.test(html));

const browser = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});

async function bukaTeori(ukuran, track) {
  const ctx = await browser.newContext(ukuran);
  await ctx.addInitScript(() => { try { localStorage.setItem('esa_logged_in_user', JSON.stringify({ name: 'Uji Slide', email: 'uji-slide@contoh.id', loggedAt: Date.now(), provider: 'manual' })); } catch (e) {} });
  const p = await ctx.newPage();
  const galat = [];
  p.on('pageerror', e => galat.push(e.message));
  await p.goto(ASAL + '/', { waitUntil: 'load' });
  await p.waitForTimeout(600);
  await p.evaluate(t => openJalur(t), track);
  await p.waitForFunction(() => document.querySelector('#level-list .jl-panggung'), null, { timeout: 30000 });
  const lv = await p.evaluate(t => esaTahapJalur(t).find(s => s.jenis === 'peran').id, track);
  await p.evaluate(lv => esaJalurKe('bagian', { level: lv }), lv);
  await p.waitForTimeout(120);
  await p.click('.jl-kartu-bagian[data-bagian="teori"]');
  // Sambutan bagian ini dijaga tests/pemandu.test.mjs; di sini dilewati seperti menekan Lewati.
  await p.click('.smb-lewati'); await p.waitForFunction(() => !document.querySelector('.smb'));
  await p.waitForTimeout(500);
  return { p, ctx, galat };
}

const keadaan = p => p.evaluate(() => {
  const dk = document.querySelector('#level-list .esa-deck');
  const aktif = document.querySelector('.esa-deck-chip.aktif');
  const track = document.querySelector('.esa-deck-track');
  return {
    ada: !!dk,
    bawah: dk ? Math.round(dk.getBoundingClientRect().bottom + scrollY) : null,
    tinggi: innerHeight,
    luap: document.documentElement.scrollWidth - innerWidth,
    slide: document.querySelectorAll('.esa-slide').length,
    aktif: aktif ? +aktif.dataset.i : -1,
    geser: track ? Math.round(track.scrollLeft / track.clientWidth) : -1,
    kartu: document.querySelectorAll('#level-list .crs-card').length,
    unit: document.querySelectorAll('#level-list .esa-unit').length
  };
});

for (const [nama, ukuran] of [['laptop 1280×720', { viewport: { width: 1280, height: 720 } }], ['desktop 1440×900', { viewport: { width: 1440, height: 900 } }], ['iPhone 12', devices['iPhone 12']]]) {
  for (const track of ['S8', 'S1', 'S6']) {
    const { p, ctx, galat } = await bukaTeori(ukuran, track);
    const modul = await p.evaluate(t => { const lv = esaTahapJalur(t).find(s => s.jenis === 'peran'); return lv; }, track);
    let k = await keadaan(p);
    cek(`${nama} ${track}: daftar modul jadi slide`, k.ada && k.slide >= 2, JSON.stringify(k));
    cek(`${nama} ${track}: slide aktif muat satu layar (bawah ${k.bawah}px, layar ${k.tinggi}px)`, k.bawah !== null && k.bawah <= k.tinggi);
    cek(`${nama} ${track}: tanpa overflow horizontal halaman`, k.luap <= 0, `${k.luap}px`);
    const awal = k.aktif;
    await p.click('.esa-deck-next'); await p.waitForTimeout(700);
    k = await keadaan(p);
    cek(`${nama} ${track}: tombol Berikutnya pindah satu slide`, k.aktif === awal + 1 && k.geser === awal + 1, JSON.stringify({ awal, aktif: k.aktif, geser: k.geser }));
    await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(700);
    k = await keadaan(p);
    cek(`${nama} ${track}: panah kiri kembali ke slide sebelumnya`, k.aktif === awal && k.geser === awal, JSON.stringify({ aktif: k.aktif, geser: k.geser }));
    await p.click('.esa-deck-chip[data-i="0"]'); await p.waitForTimeout(700);
    k = await keadaan(p);
    cek(`${nama} ${track}: nomor di atas melompat ke slide pertama`, k.aktif === 0 && k.geser === 0);
    cek(`${nama} ${track}: tanpa galat JavaScript`, !galat.length, galat.slice(0, 2).join(' | '));
    void modul;
    await ctx.close();
  }
}

// Kartu di slide tetap membuka modul, dan tombol Kembali di header kontras.
{
  const { p, ctx } = await bukaTeori({ viewport: { width: 1280, height: 720 } }, 'S8');
  const warna = await p.evaluate(() => {
    const b = document.querySelector('#view-jalur button.detail-nav-back');
    const cs = getComputedStyle(b);
    return { bg: cs.backgroundColor, fg: cs.color, radius: parseFloat(cs.borderTopLeftRadius) };
  });
  cek('tombol Kembali header berlatar gelap, teks terang, berbentuk pil', warna.bg === 'rgb(26, 29, 46)' && /^rgb\(243, 226, 184/.test(warna.fg) && warna.radius > 20, JSON.stringify(warna));
  await p.click('.esa-slide:nth-child(' + (await p.evaluate(() => +document.querySelector('.esa-deck-chip.aktif').dataset.i + 1)) + ') .crs-card');
  await p.waitForTimeout(600);
  const buka = await p.evaluate(() => document.getElementById('view-modul').classList.contains('active'));
  cek('kartu modul di slide aktif membuka halaman modul', buka);
  await p.evaluate(() => openJalur('S8', { pertahankan: true })); await p.waitForTimeout(300);
  const k = await keadaan(p);
  cek('kembali dari modul: daftar tetap berupa slide', k.ada && k.slide >= 2);
  await ctx.close();
}

await browser.close();
console.log(`daftar-slide: ${lulus} lulus, ${gagal} gagal`);
if (gagal) process.exit(1);
