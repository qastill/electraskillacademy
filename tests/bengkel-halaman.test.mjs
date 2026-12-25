/* Bengkel Listrik: halaman meja kerja.
   Jalankan: node tests/bengkel-halaman.test.mjs
   Tanpa browser: berkas skrip terpasang berurutan, lab terdaftar di Praktik
   (S2 lewat jalur, S1 lewat peta Academy), dan tidak ada nama merek lain.
   Dengan ESA_URL=http://127.0.0.1:8080 ikut menguji di browser:
   - beranda: panel DOL contoh berjalan sendiri dan arus salurannya tampil;
   - misi DOL dirangkai dengan klik terminal lalu Periksa → lulus;
   - simulasi: tekan START, motor jalan maju; multimeter mengukur 230 V;
   - gambar kerja terbuka dengan jalur arus;
   - misi DOL + TOR diselesaikan hanya dengan mengikuti langkah terpandu
     (termasuk langkah "lepas kabel") dan setelan Ir → lulus;
   - HP 390 px: tombol Simulasikan terlihat, tanpa geser ke samping, kartu misi
     berupa lembar bawah yang bisa dibuka. */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
let gagal = 0, lulus = 0;
const cek = (ok, pesan) => { if (ok) lulus++; else { gagal++; console.error('✗ ' + pesan); } };

const html = fs.readFileSync(path.join(ROOT, 'bengkel.html'), 'utf8');
const urut = ['mesin.js', 'misi-motor.js', 'gambar.js', 'ui.js'].map((f) => html.indexOf('/bengkel/' + f));
cek(urut.every((i) => i > 0) && urut.every((v, i) => !i || v > urut[i - 1]), 'skrip mesin → misi → gambar → ui dimuat berurutan');
const idx = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
cek(/\{ id: 'bengkel-motor', jalur: 'S2',[^\n]*embed: 'bengkel\.html\?lab=motor'/.test(idx), 'Bengkel terdaftar di Praktik jalur S2 dengan embed bengkel.html');
const peta = fs.readFileSync(path.join(ROOT, 'academy-labs.js'), 'utf8');
cek(/S1:\s*\{ sim: \['bengkel-motor'\]/.test(peta), 'Bengkel juga tampil di Academy S1 (instalasi bangunan)');
const semua = ['bengkel.html', 'bengkel/ui.js', 'bengkel/gambar.js', 'bengkel/misi-motor.js'].map((f) => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n');
cek(!/deltav|schneider|siemens|abb\b|chint|omron/i.test(semua), 'tanpa nama merek atau situs lain di Bengkel');

const BASE = process.env.ESA_URL || process.env.BASE;
if (BASE) {
  const { chromium } = await import(process.env.PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright/index.mjs');
  const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
  const err = [];
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  p.on('pageerror', (e) => err.push(e.message));
  // Klik terminal lewat koordinat: selama simulasi SVG digambar ulang terus.
  const kt = async (id) => {
    let bb = null;
    for (let i = 0; i < 30 && !bb; i++) bb = await p.locator(`[data-t="${id}"]`).boundingBox().catch(() => null);
    await p.mouse.click(bb.x + bb.width / 2, bb.y + bb.height / 2);
  };
  await p.goto(BASE + '/bengkel.html', { waitUntil: 'load' });
  await p.waitForTimeout(4500);
  const arus = await p.locator('#hero-arus').innerText();
  cek(/Arus saluran \d+,\d A/.test(arus), `beranda: panel contoh berjalan (${arus})`);

  await p.goto(BASE + '/bengkel.html#misi/dol'); await p.waitForTimeout(500);
  for (const k of 'PLN.L1-F2.1 F2.2-S1.11 S1.12-S2.13 S2.14-K1.A1 S2.13-K1.13 K1.14-K1.A1 K1.A2-XN.2'.split(' ')) {
    const [a, c] = k.split('-'); await kt(a); await kt(c);
  }
  cek(await p.locator('.langkah.selesai').count() === 1, 'DOL: kartu misi menyatakan rangkaian lengkap');
  await p.click('#s-periksa'); await p.waitForTimeout(200);
  cek(await p.evaluate(() => BengkelUI.keadaan().hasil.lulus), 'DOL: Periksa misi → lulus');
  await p.click('#t-sim'); await p.waitForTimeout(300);
  const s2 = await p.locator('[data-p="S2"]').boundingBox();
  await p.mouse.move(s2.x + s2.width / 2, s2.y + s2.height / 2); await p.mouse.down(); await p.waitForTimeout(500); await p.mouse.up();
  await p.waitForTimeout(2500);
  const m1 = await p.evaluate(() => { const m = BengkelUI.keadaan().sim.st.M1; return { jalan: m.jalan, arah: m.arah }; });
  cek(m1.jalan && m1.arah === 'maju', `DOL: tekan START → motor jalan maju (${JSON.stringify(m1)})`);
  await p.click('#t-meter'); await kt('K1.A1'); await kt('XN.3'); await p.waitForTimeout(200);
  const v = (await p.locator('#meter .lyr').innerText()).replace(/\s+/g, ' ');
  cek(/^23\d V$/.test(v.trim()), `multimeter K1:A1–XN mengukur tegangan kumparan (${v})`);
  await p.click('#t-sim'); await p.click('#t-meter');
  await p.click('#t-gambar'); await p.waitForTimeout(200);
  cek(await p.locator('.lembar svg').count() === 1, 'gambar kerja: diagram pengawatan tampil');
  await p.click('[data-tab="jalur"]');
  cek((await p.locator('ol.jalur li').count()) >= 2, 'gambar kerja: jalur arus kendali tersusun dari kabel peserta');
  await p.click('[data-tutup]');

  await p.goto(BASE + '/bengkel.html#misi/dol-ol'); await p.waitForTimeout(500);
  let lepas = 0;
  for (let i = 0; i < 40; i++) {
    if (await p.locator('#s-pilih-lepas').count()) { lepas++; await p.click('#s-pilih-lepas'); await p.click('#t-hapus'); continue; }
    const pas = await p.locator('.pasangan b').allInnerTexts();
    if (pas.length < 2) break;
    const ke = (s) => s.replace(/^-/, '').replace(':', '.');
    await kt(ke(pas[0])); await kt(ke(pas[1]));
  }
  cek(lepas === 1, `DOL + TOR: langkah terpandu meminta melepas kabel lama F2:2–S1:11 (${lepas}×)`);
  cek(/SETELAN/.test(await p.locator('.lk-kepala').innerText()), 'DOL + TOR: setelah kabel lengkap, langkah berikutnya menyetel TOR');
  await p.locator('[data-p="F3"]').click({ position: { x: 60, y: 50 } });
  await p.fill('#p-ir', '11'); await p.dispatchEvent('#p-ir', 'change');
  await p.click('#s-periksa'); await p.waitForTimeout(300);
  cek(await p.evaluate(() => BengkelUI.keadaan().hasil.lulus), 'DOL + TOR: mengikuti langkah terpandu sampai habis → lulus');

  const m = await b.newPage({ viewport: { width: 390, height: 844 } });
  m.on('pageerror', (e) => err.push('HP: ' + e.message));
  await m.goto(BASE + '/bengkel.html#misi/dol'); await m.waitForTimeout(500);
  const cta = await m.locator('#t-sim').boundingBox();
  cek(cta && cta.x >= 0 && cta.x + cta.width <= 390, 'HP: tombol Simulasikan terlihat penuh');
  cek(!(await m.evaluate(() => document.documentElement.scrollWidth > innerWidth)), 'HP: tanpa geser ke samping');
  cek(await m.locator('.kartu-misi.lipat').count() === 1, 'HP: kartu misi mulai terlipat sebagai lembar bawah');
  await m.click('#k-lipat'); await m.waitForTimeout(150);
  cek(await m.locator('#s-periksa').isVisible(), 'HP: kartu misi bisa dibuka dan tombol Periksa terlihat');
  cek(!err.length, 'tanpa galat JavaScript: ' + err.join(' | '));
  await b.close();
} else {
  console.log('LEWATI browser: setel ESA_URL=http://127.0.0.1:8080 untuk menguji meja kerja');
}

console.log(`${gagal ? 'GAGAL' : 'LULUS'} — ${lulus} cek lulus, ${gagal} gagal`);
process.exit(gagal ? 1 : 0);
