/* Tampilan ringkas: layar hanya memuat gambar, nama, dan tombol; penjelasan
   baru tampil saat diklik, dan tidak ada yang hilang dari HTML.
   Jalankan: ESA_URL=http://127.0.0.1:8080 node tests/tampilan-ringkas.test.mjs */
const BASE = process.env.ESA_URL || process.env.BASE;
if (!BASE) { console.log('LEWATI: setel ESA_URL=http://127.0.0.1:8080'); process.exit(0); }
const { chromium } = await import(process.env.PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright/index.mjs');
let gagal = 0, lulus = 0;
const cek = (ok, pesan) => { if (ok) lulus++; else { gagal++; console.error('✗ ' + pesan); } };
const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});

for (const [nama, viewport] of [['laptop', { width: 1366, height: 768 }], ['HP', { width: 390, height: 844 }]]) {
  const ctx = await b.newContext({ viewport });
  await ctx.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (r) => r.abort());
  await ctx.addInitScript(() => { try { localStorage.setItem('esa_logged_in_user', JSON.stringify({ name: 'Uji', email: 'uji-ringkas@contoh.id', loggedAt: Date.now(), provider: 'manual' })); } catch (e) {} });
  const p = await ctx.newPage();
  const galat = []; p.on('pageerror', (e) => { if (!/localStorage/.test(e.message)) galat.push(e.message); });
  await p.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
  await p.waitForFunction(() => typeof openJalur === 'function' && window.esaInfo);

  // Beranda: lima langkah dan enam manfaat, penjelasan tertutup dulu.
  const tampil = (s) => p.evaluate((s) => [...document.querySelectorAll(s)].filter((e) => e.checkVisibility()).length, s);
  for (const [sel, n, apa] of [['.esa-flow-steps', 5, 'langkah belajar'], ['.esa-pack-benefits', 6, 'manfaat']]) {
    cek(await p.locator(`${sel} details`).count() === n && await tampil(`${sel} details > p`) === 0, `${nama}: ${n} ${apa} tanpa penjelasan di awal`);
    await p.locator(`${sel} summary`).nth(0).click();
    await p.locator(`${sel} summary`).nth(n - 1).click();
    cek(await tampil(`${sel} details > p`) === 1, `${nama}: ${apa} membuka satu penjelasan per klik`);
  }
  const home = await p.evaluate(() => document.getElementById('view-home').innerText);
  cek(!/\d+ jalur|Level 1/i.test(home) && /bukan sertifikat kompetensi BNSP/.test(home), `${nama}: beranda tanpa angka lama, penafian sertifikat tetap terbaca`);
  cek(home.split(/\s+/).length < 320, `${nama}: beranda ringkas (${home.split(/\s+/).length} kata)`);
  // Tautan halaman publik tetap <a href> asli walau dilipat.
  cek(await p.locator('.footer-semua a[href^="/"]').count() >= 10 && await tampil('.footer-semua a') === 0, `${nama}: tautan kaki halaman dilipat, bukan dihapus`);
  await p.click('.footer-semua > summary');
  cek(await tampil('.footer-semua a') >= 10, `${nama}: "Semua halaman" membuka tautannya`);

  // Halaman modul: penjelasan dilipat.
  await p.evaluate(() => openJalur('S9')); await p.waitForTimeout(500);
  await p.evaluate(() => openModul('3I.02', 'S9', 'P1'));
  await p.waitForFunction(() => document.querySelectorAll('#video-info-outcomes-list li').length > 0);
  cek(await tampil('#video-info-outcomes-list li') === 0, `${nama}: hasil belajar tertutup di awal`);
  await p.locator('.modul-lipat summary').nth(0).click();
  cek(await tampil('#video-info-outcomes-list li') > 0, `${nama}: hasil belajar tampil setelah diklik`);
  await p.locator('.modul-lipat summary').nth(1).click();
  cek(/minimal 70/.test(await p.innerText('#video-info-desc')) && await tampil('#video-info-outcomes-list li') === 0, `${nama}: cara belajar menyebut batas 70 dan menutup yang lain`);
  cek(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${nama}: tanpa geser ke samping`);
  cek(!galat.length, `${nama}: tanpa galat JavaScript: ` + galat.slice(0, 2).join(' | '));
  await ctx.close();
}
await b.close();
console.log(`${gagal ? 'GAGAL' : 'LULUS'} — ${lulus} cek lulus, ${gagal} gagal`);
process.exit(gagal ? 1 : 0);
