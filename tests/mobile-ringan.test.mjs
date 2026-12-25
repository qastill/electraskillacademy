// Uji ponsel nyata (butuh server statis di :8080 + Chromium Playwright).
//   npx http-server . -p 8080 -s &
//   PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers node tests/mobile-ringan.test.mjs
//
// Menjalankan alur peserta berbayar di iPhone 12 dengan CPU 4× lebih lambat:
// beranda → lobby Academy → jalur → modul → kuis → lab, lalu view Labs dan
// Talent. Yang dijaga adalah hal-hal yang dulu membuat HP terasa berat atau
// tidak bisa dipakai, dan yang tidak pernah memunculkan galat:
//   1. tidak ada overflow horizontal di view mana pun;
//   2. semua Academy (sebanyak ACADEMY_NAMES) terjangkau di lobby dan setiap
//      tombol yang tampil ≥ 44 × 44 px (dulu 38 px, 8 kolom);
//   3. membuka sebuah jalur tidak mengunduh PNG potret (dulu 9,8 MB);
//   4. beranda tidak merakit grid Labs/Talent (DOM beranda < 9.000 node);
//   5. kuis, lab generasi pertama (Ohm), lab baru, view Labs, dan view Talent
//      tetap bekerja setelah skrip labnya dipindah dan render-nya ditunda.
import assert from 'node:assert/strict';
import { chromium, devices } from '/opt/node22/lib/node_modules/playwright/index.mjs';

const ASAL = process.env.ESA_URL || 'http://127.0.0.1:8080';
const b = await chromium.launch();
const ctx = await b.newContext({ ...devices['iPhone 12'], locale: 'id-ID' });
// Peserta berbayar: gerbang login dan gerbang member terbuka.
await ctx.addInitScript(() => {
  // Skrip ini juga berjalan di iframe pihak ketiga yang menolak localStorage.
  try {
  const profil = { name: 'Uji Ponsel', email: 'uji@contoh.id', isPaid: true, authMethod: 'manual' };
  localStorage.setItem('esa_data_v1', JSON.stringify({ profile: profil, levels: {}, progress: {} }));
  localStorage.setItem('esa_logged_in_user', JSON.stringify({ name: profil.name, email: profil.email, loggedAt: Date.now(), provider: 'manual' }));
  } catch (e) {}
});
const p = await ctx.newPage();
const cdp = await ctx.newCDPSession(p);
await cdp.send('Network.enable'); await cdp.send('Performance.enable');
await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
const galat = []; p.on('pageerror', e => galat.push(e.message));
const unduhan = []; cdp.on('Network.responseReceived', e => { if (e.response.url.startsWith(ASAL)) unduhan.push(e.response.url.slice(ASAL.length)); });
const t = ms => p.waitForTimeout(ms);
const nodes = async () => (await cdp.send('Performance.getMetrics')).metrics.find(m => m.name === 'Nodes').value;
const overflow = () => p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
const hasil = [];
const cek = (nama, kondisi, info = '') => { hasil.push([nama, !!kondisi, info]); if (!kondisi) process.exitCode = 1; };

await p.goto(ASAL + '/', { waitUntil: 'load' }); await t(800);
const nodeBeranda = await nodes();
// Sebelum render ditunda: 11.921 node. Batasnya dipasang di 10.000 agar
// kembalinya perakitan grid di beranda langsung ketahuan.
cek('beranda: DOM < 10.000 node (grid Labs/Talent tidak dirakit)', nodeBeranda < 10000, `${nodeBeranda} node`);
cek('beranda: tanpa overflow horizontal', (await overflow()) <= 0);
// Lobby kini berupa rel kategori + daftar kartu (bukan lagi grid ikon 4 kolom).
// Yang dijaga tetap sama: setiap Academy terjangkau di ponsel, dan setiap
// target sentuh yang tampil minimal 44 px (pedoman Apple/WCAG 2.5.5).
const jumlahAcademy = await p.evaluate(() => Object.keys(window.ACADEMY_NAMES).length);
const lobby = await p.evaluate(async () => {
  const ukur = el => { const r = el.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height)]; };
  const tampil = el => el.offsetParent !== null;
  const terjangkau = new Set(), target = [];
  for (const tab of document.querySelectorAll('.academy-cats .academy-cat')) {
    target.push(ukur(tab));
    tab.click();
    await new Promise(r => setTimeout(r, 450));
    for (const k of document.querySelectorAll('.academy-choices .academy-card')) if (tampil(k)) terjangkau.add(k.dataset.card);
    for (const b of document.querySelectorAll('.academy-choices button')) if (tampil(b)) target.push(ukur(b));
  }
  return { kartu: document.querySelectorAll('.academy-choices .academy-card').length, terjangkau: terjangkau.size, target };
});
const kecil = lobby.target.filter(([w, h]) => w < 44 || h < 44);
cek(`lobby: ${jumlahAcademy} Academy punya kartu dan semuanya terjangkau lewat kategori`, lobby.kartu === jumlahAcademy && lobby.terjangkau === jumlahAcademy, `${lobby.kartu} kartu, ${lobby.terjangkau} terjangkau`);
cek('lobby: semua tombol yang tampil ≥ 44 × 44 px', lobby.target.length > 0 && kecil.length === 0, `${lobby.target.length} target, terkecil ${Math.min(...lobby.target.map(t => Math.min(...t)))} px`);

unduhan.length = 0;
await p.evaluate(() => { showView('courses'); openJalur('S1'); }); await t(2500);
cek('jalur: tanpa overflow horizontal', (await overflow()) <= 0);
cek('jalur: tidak mengunduh PNG potret', !unduhan.some(u => /img\/journey\/.*\.png/.test(u)), unduhan.filter(u => /journey/.test(u)).slice(0, 3).join(', '));
// Potret ada di kartu tahap (langkah kedua), bukan di layar pilihan pertama.
await p.evaluate(() => esaJalurKe('tahap')); await t(800);
cek('jalur: potret WebP terpasang', await p.evaluate(() => { const ps = [...document.querySelectorAll('img.journey-stage-person')]; return ps.length > 0 && ps.every(i => /\.webp$/.test(i.getAttribute('src'))); }));

await p.evaluate(() => { const m = CURRICULUM.S1[0]; openModul(m.code, 'S1', m.level); }); await t(1500);
cek('modul: terbuka (bukan modal login)', await p.evaluate(() => document.getElementById('view-modul').classList.contains('active') && !document.querySelector('#auth-modal.active, .auth-modal.active')));
await p.evaluate(() => { const b = [...document.querySelectorAll('.modul-tab')].find(x => /Quiz/.test(x.textContent)); b && b.click(); });
await p.waitForFunction(() => window.QUIZ_BANK && document.querySelectorAll('#quiz-list .quiz-item, #quiz-list [class*="quiz-q"], #quiz-list > *').length > 0, null, { timeout: 30000 }).catch(() => {});
const jumlahSoal = await p.evaluate(() => document.querySelectorAll('#quiz-list > *').length);
cek('kuis: bank soal termuat & soal tampil', !!(await p.evaluate(() => window.QUIZ_BANK)) && jumlahSoal > 0, `${jumlahSoal} soal`);
cek('kuis: tanpa overflow horizontal', (await overflow()) <= 0);

// conduit-fill dan loto-sequence memakai state/helper yang dipindah ke
// sim-builders.js; pv-string mewakili lab generasi baru.
for (const id of ['conduit-fill', 'loto-sequence', 'pv-string']) {
  await p.evaluate(id => openSimulator(id), id);
  await p.waitForFunction(() => window.SIM_BUILDERS && document.querySelector('#sim-modal-content input, #sim-modal-content button'), null, { timeout: 20000 }).catch(() => {});
  const ada = await p.evaluate(() => !!document.querySelector('#sim-modal-content .sim-workspace, #sim-modal-content .sim-modal-header'));
  cek(`lab ${id}: terbuka dan berisi`, ada);
  await p.evaluate(() => closeSimulator());
}

await p.evaluate(() => showView('labs')); await t(600);
// View Labs: katalog Praktik per materi (praktik-katalog.js) dan grid
// kalkulator dirakit lewat JS saat view dibuka. Lab virtual kini menjadi
// bagian katalog Praktik, bukan tab dan grid tersendiri.
const grid = await p.evaluate(() => ({ topik: document.querySelectorAll('#praktik-katalog .pk-topik').length, calc: document.querySelectorAll('#calc-grid-cable > *, #calc-grid-additional > *').length, vlab: window.ESA_PRAKTIK ? window.ESA_PRAKTIK.semuaItem().filter(x => x.src === 'vlab').length : 0 }));
cek('view Labs: katalog Praktik & grid kalkulator dirakit saat dibuka', grid.topik > 0 && grid.calc > 0 && grid.vlab > 0, `materi ${grid.topik}, kalkulator ${grid.calc}, virtual lab ${grid.vlab}`);
cek('view Labs: tanpa overflow horizontal', (await overflow()) <= 0);
await p.evaluate(() => showView('talent')); await t(500);
cek('view Talent: grid dirakit saat dibuka', (await p.evaluate(() => document.querySelectorAll('#talent-grid > *').length)) > 0);
for (const v of ['about', 'faq', 'jobs', 'sertifikasi', 'career-hub', 'home']) { await p.evaluate(v => showView(v), v); await t(300); cek(`view ${v}: tanpa overflow horizontal`, (await overflow()) <= 0); }
cek('tanpa galat JavaScript sepanjang alur', galat.length === 0, galat.slice(0, 2).join(' | '));
await b.close();

for (const [n, ok, info] of hasil) console.log(`${ok ? 'PASS' : 'FAIL'} ${n}${info ? '  — ' + info : ''}`);
if (process.exitCode) console.error(`\n${hasil.filter(h => !h[1]).length} pemeriksaan gagal`);
