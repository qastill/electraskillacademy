// Pemandu praktik: tokoh yang menjelaskan lab dulu, lalu mendampingi langkahnya.
//
//   ESA_URL=http://127.0.0.1:8080 node tests/pemandu-praktik.test.mjs
//
//   1. Setiap lab di setiap peran, katalog Praktik, Virtual Lab, dan kalkulator punya
//      langkah kerja (panduan lab atau data/lab-pemandu.js).
//   2. Membuka lab memutar dua slide: labnya untuk apa, lalu apa yang dikerjakan.
//   3. Sesudahnya tokoh ada di bilah atas dan membacakan langkah sekarang. Mencentang
//      langkah memindahkannya ke langkah berikut, sampai mengajak ke Uji paham.
//   4. Di papan rangkai, langkahnya mengikuti urutan kabel di papan itu.
//   5. Kunjungan berikutnya langsung mulai; Esc hanya menutup slidenya; menutup lab
//      membersihkan pemandu dan suaranya. Di HP balonnya terlihat dan tidak meluber.
import { sebagaiMember } from './bantu-akses.mjs';
import assert from 'node:assert/strict';

const BASE = process.env.ESA_URL || process.env.BASE;
if (!BASE) { console.log('LEWATI pemandu-praktik: setel ESA_URL'); process.exit(0); }
const { chromium } = await import(process.env.PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright/index.mjs');
const br = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {}), salah = [];
async function halaman(opsi, alamat = '/') {
  const c = await sebagaiMember(await br.newContext({ serviceWorkers: 'block', ...opsi }));
  await c.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (r) => r.abort());
  const p = await c.newPage(); p.setDefaultTimeout(20000); p.on('pageerror', (e) => salah.push(e.message));
  await p.goto(BASE + alamat, { waitUntil: 'domcontentloaded' });
  await p.waitForFunction(() => window.esaPemandu && window.esaKarakter && window.esaPeranJalur && window.ESA_PRAKTIK);
  return p;
}
const balon = (p) => p.evaluate(() => (document.querySelector('.pmd-lab .pmd-balon') || { textContent: '' }).textContent.trim());
const tunggu = (p, pola) => p.waitForFunction((s) => new RegExp(s).test((document.querySelector('.pmd-lab .pmd-balon') || { textContent: '' }).textContent), pola);
const laptop = { viewport: { width: 1366, height: 768 } };

async function kelengkapan() {
  const p = await halaman(laptop);
  for (const f of ['lab-panduan', 'lab-pemandu']) await p.addScriptTag({ url: `/data/${f}.js` });
  const h = await p.evaluate(() => {
    const id = new Set([...Object.keys(ESA_PRAKTIK.indeks()), ...SIMULATORS.filter((s) => s.working).map((s) => s.id), ...CALCULATORS.map((c) => c.id)]);
    for (const t in CURRICULUM) for (const r of esaPeranJalur(t) || []) for (const x of esaAcademyPracticeDaftar(t, r.id)) id.add(x.id);
    const L = [...id].map((k) => [k, (esaLabPanduan(k) || {}).langkah || esaLabPetunjuk(k) || []]);
    return { n: L.length, kurang: L.filter(([, l]) => l.length < 3).map((x) => x[0]), aneh: Object.values(LAB_PEMANDU).flat().filter((t) => t.length > 190 || !/\.$/.test(t) || /[;—]/.test(t)) };
  });
  assert.ok(h.n > 140, 'lab terdaftar: ' + h.n); assert.deepEqual(h.kurang, [], 'lab tanpa langkah kerja'); assert.deepEqual(h.aneh, []);
  await p.close();
}
async function alur() {
  const p = await halaman(laptop, '/#praktik/conduit-fill');
  await p.waitForSelector('.smb');
  assert.match(await p.textContent('.smb-kalimat'), /Ini lab .+Di sini kamu belajar tentang .+ sampai menguasai /s);
  assert.ok(await p.$('.smb-tokoh svg'), 'ada tokoh yang menjelaskan');
  await p.click('.smb-lanjut');
  await p.waitForSelector('.smb-kerja li');
  const n = await p.evaluate(() => LAB_PANDUAN['conduit-fill'].langkah.length);
  assert.equal(await p.locator('.smb-kerja li').count(), n);
  assert.match(await p.textContent('.smb-lanjut'), /Mulai praktik/);
  await p.click('.smb-kerja li'); assert.ok(await p.$('.smb'), 'mengetuk daftar tidak menutup slide');
  await p.click('.smb-lanjut'); await tunggu(p, '^Langkah 1\\.');
  await p.waitForFunction(() => !document.querySelector('.smb'));
  // Mulai bekerja di papan: balon menyingkir; klik tokoh memunculkannya lagi.
  await p.click('#sim-lab-board', { position: { x: 300, y: 500 } });
  await p.waitForFunction(() => !document.querySelector('.pmd-lab.is-buka'));
  await p.click('.pmd-lab .pmd-orang'); await p.waitForSelector('.pmd-lab.is-buka');
  await p.click('.pmd-lab [data-a="lanjut"]'); await tunggu(p, '^Langkah 2\\.');
  assert.ok(await p.$('#sim-panduan li:first-child.lp-ok'), 'langkah ikut tercentang');
  for (let i = 1; i < n; i++) await p.evaluate((k) => document.querySelectorAll('#sim-panduan .lp-steps input')[k].click(), i);
  await tunggu(p, 'Uji paham');
  await p.click('.pmd-lab [data-a="lanjut"]'); await p.waitForSelector('#sim-panduan-sesudah:not([hidden])');
  await p.keyboard.press('Escape');
  await p.click('.pmd-lab .pmd-orang'); await p.click('.pmd-lab [data-a="ulang"]'); await p.waitForSelector('.smb');
  await p.keyboard.press('Escape'); await p.waitForFunction(() => !document.querySelector('.smb'));
  assert.ok(await p.$('#sim-modal.active'), 'Esc hanya menutup slide, labnya tetap terbuka');
  await p.evaluate(() => closeSimulator()); await p.waitForFunction(() => !document.querySelector('.pmd-lab'));
  // Kunjungan berikutnya: langsung bekerja. Lab lain tetap dijelaskan.
  await p.evaluate(() => openSimulator('conduit-fill')); await p.waitForSelector('.pmd-lab'); await p.waitForTimeout(400);
  assert.equal(await p.$('.smb'), null);
  await p.evaluate(() => { closeSimulator(); openCalculator('arc-flash'); }); await p.waitForSelector('.smb');
  await p.click('.smb-lewati'); await tunggu(p, '^Langkah 1\\. Pilih sistem AC atau DC');
  await p.close();
}
async function papan() {
  const p = await halaman(laptop, '/#praktik/volta-tukar');
  await p.waitForSelector('.smb'); await p.click('.smb-lewati');
  await tunggu(p, '^Langkah 1 dari 5\\. Sambungkan .+ ke .+\\.$');
  assert.equal(await p.textContent('.pmd-lab-ke'), 'Langkah 1 dari 5');
  await p.close();
}
async function hp() {
  const p = await halaman({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }, '/#praktik/es-t10');
  await p.waitForSelector('.smb'); await p.tap('.smb-lewati'); await tunggu(p, '^Langkah 1\\.');
  await p.waitForSelector('.pmd-lab.is-buka'); await p.waitForTimeout(500);
  const u = await p.evaluate(() => { const r = document.querySelector('.pmd-lab-kotak').getBoundingClientRect(), t = document.elementFromPoint(r.left + 30, r.top + 20); return { kiri: r.left, kanan: r.right, bawah: r.bottom, atas: r.top, tampak: !!t && !!t.closest('.pmd-lab-kotak'), luber: document.documentElement.scrollWidth - innerWidth }; });
  assert.ok(u.tampak && u.kiri >= 0 && u.kanan <= 390 && u.bawah < 500 && u.luber <= 0, JSON.stringify(u));
  await p.tap('.pmd-lab [data-a="lanjut"]'); await tunggu(p, '^Langkah 2\\.');
  await p.close();
}
await Promise.all([kelengkapan(), alur(), papan().then(hp)]);
await br.close();
assert.deepEqual(salah, []);
console.log('PASS pemandu-praktik: dua slide penjelasan, pendamping per langkah, papan rangkai, HP, dan semua lab punya langkah kerja');
