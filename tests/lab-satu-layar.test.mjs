// Penjaga: setiap praktik muat SATU LAYAR tanpa menggulir (layar laptop).
//
// Permintaan pemilik: papan memenuhi layar, langkah di panel samping, dan
// keterangan/uji paham/tanya AI muncul sebagai pop-up saat diklik.
//
// Tanpa ESA_URL: memeriksa pemasangan berkasnya. Dengan ESA_URL (server statis):
//   1. contoh dari setiap jenis lab dibuka pada 1366×768 dan 1280×650; halaman
//      induk maupun isi bingkai tidak boleh menggulir;
//   2. aplikasi hitung ditelusuri per tab dan per halaman ‹ 1/3 ›; tiap halaman
//      muat, dan tidak ada kolom isian yang hilang dari semua halaman;
//   3. pop-up terbuka dan tertutup (tombol, latar, Esc) tanpa menutup labnya;
//   4. panel langkah: satu langkah terbuka, tercentang, bisa disembunyikan;
//   5. di HP papan rangkai tetap satu layar dan langkah menjadi lembar bawah.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const baca = (f) => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8');

const html = baca('index.html');
assert(/<link[^>]+lab-rangka\.css\?v=/.test(html) && /<script src="\/lab-rangka\.js\?v=/.test(html), 'index.html tidak memuat lab-rangka');
const APLIKASI = ['aliran-daya', 'bess-jaringan', 'dispatch-unit', 'lcoh-hidrogen', 'prakiraan-beban', 'pv-bess', 'audit-gedung', 'manajer-energi', 'mrv-gedung'];
for (const f of ['wiring', 'wlab', 'capbank', 'vlab-id', 'electrasim', 'bengkel', ...APLIKASI]) {
  const s = baca(f + '.html');
  assert(/href="\/lab-tanam\.css\?v=/.test(s) && /src="\/lab-tanam\.js\?v=/.test(s), `${f}.html tidak memuat lab-tanam`);
}

const URLNYA = process.env.ESA_URL;
if (!URLNYA) { console.log('✓ lab-satu-layar: berkas terpasang (uji layar dilewati, ESA_URL kosong)'); process.exit(0); }
let chromium;
try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require('/opt/node-tools/node_modules/playwright')); }
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
const masalah = [];
async function konteks(w, h, hp) {
  const c = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block', hasTouch: !!hp, isMobile: !!hp });
  await c.addInitScript(() => { try { localStorage.setItem('esa_data_v1', JSON.stringify({ profile: { isPaid: true } })); } catch (e) {} });
  await c.route((u) => !u.href.startsWith(URLNYA), (r) => r.abort());
  return c;
}
async function bukaLab(c, id) {
  const p = await c.newPage(); p.galat = [];
  p.on('pageerror', (e) => p.galat.push(e.message));
  p.on('console', (m) => { if (m.type() === 'error' && /lab-tanam/.test(m.text())) p.galat.push(m.text()); });
  await p.goto(`${URLNYA}/index.html#praktik/${id}`, { waitUntil: 'domcontentloaded' });
  // Kunjungan pertama dibuka dengan penjelasan; pendampingnya tetap di bilah atas dan ikut diukur.
  await p.waitForSelector('.pmd-lab');
  if (await p.$('.smb')) { await p.click('.smb-lewati'); await p.waitForFunction(() => !document.querySelector('.smb')); }
  await p.waitForSelector('#sim-modal.lab-penuh #sim-lab-board', { timeout: 30000 });
  if (await p.$('iframe.sim-page-frame')) {
    await p.waitForFunction(() => { const f = document.querySelector('iframe.sim-page-frame'); try { return f.contentDocument.documentElement.classList.contains('lt-siap'); } catch (e) { return false; } }, null, { timeout: 30000 });
  }
  await p.waitForTimeout(500);
  return p;
}
const isi = (p) => p.frames().find((f) => f !== p.mainFrame());
// Semua yang masih harus digulir ke bawah.
const GULIR = () => {
  const m = [], D = document.scrollingElement;
  if (D.scrollHeight - D.clientHeight > 2 && getComputedStyle(document.body).overflowY !== 'hidden') m.push('halaman ' + (D.scrollHeight - D.clientHeight));
  for (const e of document.querySelectorAll('body *')) {
    if (e.clientHeight < 60 || e.closest('.lt-pop,.lab-pop') || /^(TEXTAREA|SELECT|svg)$/.test(e.tagName) || !e.getClientRects().length) continue;
    if (e.scrollHeight - e.clientHeight > 3 && /auto|scroll/.test(getComputedStyle(e).overflowY)) m.push((e.id ? '#' + e.id : '.' + String(e.className).slice(0, 24)) + ' ' + (e.scrollHeight - e.clientHeight));
  }
  return m;
};
async function cekGulir(p, nama) {
  // Beri waktu tata letak selesai menyesuaikan; yang dilaporkan hanya yang menetap.
  let sisa = [];
  for (let k = 0; k < 8; k++) { sisa = await ukur(p); if (!sisa.length) break; await p.waitForTimeout(250); }
  for (const x of sisa) masalah.push(`${nama}: ${x}`);
  if (p.galat.length) masalah.push(`${nama}: galat ${p.galat[0]}`);
}
async function ukur(p) {
  const luar = await p.evaluate(() => {
    const m = [], papan = document.getElementById('sim-lab-board'), st = document.querySelector('.lab-sisi .lp-steps'), n = papan.querySelector('.lab-isi');
    if (st && st.scrollHeight - st.clientHeight > 2) m.push('panel langkah');
    if (getComputedStyle(papan).overflowY !== 'hidden' && papan.scrollHeight - papan.clientHeight > 2) m.push('papan');
    if (n && n.getBoundingClientRect().bottom > papan.getBoundingClientRect().bottom + 1) m.push('isi papan terpotong');
    if (papan.offsetHeight < innerHeight * 0.85) m.push('papan tidak memenuhi layar');
    return m;
  });
  const f = isi(p), dalam = f ? await f.evaluate(GULIR) : [];
  return [...luar, ...dalam];
}
async function antre(tugas, n) { await Promise.all(Array.from({ length: n }, async () => { while (tugas.length) await tugas.shift()(); })); }

const JENIS = ['conduit-fill', 'boq-panel', 'karbon-aksi', 'pv-string', 'manuver-sutet', 'wiring-s1', 'wlab-star-delta', 'wlab-gen-sync', 'capbank-s1', 'volta-tukar', 'vlab-circuits', 'vlab-dsp', 'es-t2', 'es-pa8', 'bengkel-motor'];
const laptop = await konteks(1366, 768), kecil = await konteks(1280, 650);
const tugas = [];
for (const [c, w] of [[laptop, 1366], [kecil, 1280]]) for (const id of JENIS) tugas.push(async () => {
  const p = await bukaLab(c, id); await cekGulir(p, `${id} @${w}`);
  if (id === 'capbank-s1') { await isi(p).click('#tabWiring'); await p.waitForTimeout(300); await cekGulir(p, `capbank wiring @${w}`); }
  // Lab asli: isi yang bertambah (daftar belanja, aksi, kabel) tetap harus muat.
  if (!isi(p)) {
    await p.evaluate(() => { for (let k = 0; k < 3; k++) document.querySelectorAll('#sim-lab-board .lab-isi button').forEach((x) => { if (!/reset|hapus|kosong|kurangi/i.test(x.textContent)) x.click(); }); });
    await p.waitForTimeout(400); await cekGulir(p, `${id} @${w} setelah diisi`);
  }
  await p.close();
});

let halaman = 0;
for (const id of APLIKASI) tugas.push(async () => {
  const p = await bukaLab(laptop, id), f = isi(p);
  const tab = await f.evaluate(() => [...document.querySelectorAll('.nav [data-buka], #stepList [data-step]')].map((x) => x.dataset.buka ? `.nav [data-buka="${x.dataset.buka}"]` : `#stepList [data-step="${x.dataset.step}"]`));
  assert(tab.length >= 4, `${id}: tab tidak terbaca`);
  for (const t of tab) {
    await f.evaluate((s) => document.querySelector(s).click(), t);
    const terlihat = new Set(); let semua = 0;
    for (let k = 0; k < 20; k++) {
      await p.waitForTimeout(140); halaman++;
      await cekGulir(p, `${id} ${t} hal ${k + 1}`);
      const r = await f.evaluate(() => {
        const e = [...document.querySelectorAll('.lt-hal')].filter((x) => x.offsetParent).flatMap((x) => [...x.querySelectorAll('input:not([type=hidden]):not([type=file]),select,button:not(.lt-i)')]).filter((x) => { let q = x; while (q) { if (q.hidden || (q.tagName === 'DETAILS' && !q.open && !x.closest('summary'))) return false; if (q.matches('.navbar,.tools')) return false; q = q.parentElement; } return true; });
        const lihat = e.map((x, i) => [i, x.getClientRects().length > 0]).filter((x) => x[1]).map((x) => x[0]);
        let maju = false;
        document.querySelectorAll('.lt-bar').forEach((x) => { if (!x.offsetParent) return; const [i, n] = x.querySelector('.lt-no').textContent.split('/').map(Number); if (n && i < n) { x.lastElementChild.click(); maju = true; } });
        return { n: e.length, lihat, maju };
      });
      semua = Math.max(semua, r.n); r.lihat.forEach((i) => terlihat.add(i));
      if (!r.maju) break;
    }
    if (terlihat.size < semua) masalah.push(`${id} ${t}: ${semua - terlihat.size} dari ${semua} isian/tombol tidak muncul di halaman mana pun`);
  }
  await p.close();
});

// Hasil hitung yang panjang juga harus terbagi per halaman.
tugas.push(async () => {
  const p = await bukaLab(laptop, 'pv-bess'), f = isi(p);
  await f.evaluate(() => { document.getElementById('muat-contoh').click(); });
  await p.waitForTimeout(1200);
  await f.evaluate(() => { document.querySelector('[data-buka="analisis"]').click(); document.getElementById('jalankan').click(); });
  await f.waitForFunction(() => !document.querySelector('#hasil-analisis .kosong') && document.querySelector('#hasil-analisis').children.length > 1, null, { timeout: 60000 });
  await p.waitForTimeout(600); await cekGulir(p, 'pv-bess hasil analisis'); await p.close();
});

// Pop-up, Esc, dan panel langkah.
tugas.push(async () => {
  const p = await bukaLab(laptop, 'conduit-fill');
  const tampak = (s) => p.evaluate((q) => { const e = document.querySelector(q); return !!e && e.getClientRects().length > 0; }, s);
  for (const id of ['lab-pop-ket', 'sim-panduan-sesudah', 'lab-pop-tanya']) {
    assert(!(await tampak('#' + id)), `${id} sudah terbuka sebelum diklik`);
    await p.click(`.sim-page-tb[data-pop="${id}"]`);
    assert(await tampak('#' + id), `${id} tidak terbuka saat tombolnya diklik`);
    await p.keyboard.press('Escape');
    assert(!(await tampak('#' + id)), `${id} tidak tertutup dengan Esc`);
    assert(await tampak('#sim-lab-board'), 'Esc menutup lab, bukan hanya pop-up');
  }
  assert.equal(await p.locator('.lp-steps > li.lp-kini').count(), 1, 'harus satu langkah yang terbuka');
  await p.click('.lp-steps > li:nth-child(3) .lp-txt');
  assert(await p.evaluate(() => { const li = document.querySelector('.lp-steps > li:nth-child(3)'); return li.classList.contains('lp-kini') && !li.classList.contains('lp-ok'); }), 'mengetuk langkah ringkas harus membukanya, bukan mencentang');
  await p.click('.lp-steps > li:nth-child(1) .lp-no');
  assert(await p.evaluate(() => document.querySelector('.lp-steps > li:nth-child(1)').classList.contains('lp-ok') && document.querySelector('.lp-steps > li:nth-child(2)').classList.contains('lp-kini')), 'mencentang langkah 1 harus membuka langkah 2');
  const lebar = await p.evaluate(() => document.getElementById('sim-lab-board').offsetWidth);
  await p.click('.lab-sisi-x');
  assert(await p.evaluate((w) => document.getElementById('sim-lab-board').offsetWidth > w + 200, lebar), 'papan tidak melebar saat panel langkah disembunyikan');
  await p.close();
});

// Papan rangkai: langkah berikutnya satu baris, penjelasan sebagai pop-up, kabel tetap bisa dipasang.
tugas.push(async () => {
  const p = await bukaLab(laptop, 'wiring-s1'), f = isi(p);
  const awal = await f.locator('.lt-lk').innerText();
  assert(/1\/4/.test(awal), 'baris langkah rangkai tidak tampil: ' + awal);
  await f.click('.lt-ganti'); await f.click('.lt-pop:not([hidden]) [data-mod]:nth-child(3)');
  assert(!(await f.locator('.lt-pop:not([hidden])').count()), 'pop-up pilihan rangkaian tidak tertutup setelah memilih');
  assert(/Paralel|Seri|Tukar/i.test(await f.locator('#exTitle').innerText()), 'rangkaian tidak berganti');
  await f.click('.lt-rk-info .lt-btn:last-child');
  assert(await f.locator('.lt-pop:not([hidden]) #learnBody').count(), 'Penjelasan tidak terbuka sebagai pop-up');
  await f.click('.lt-pop:not([hidden]) .lt-pop-h button');
  await f.click('#btnCheck');
  assert(await f.locator('#feedback').isVisible(), 'hasil Periksa tidak tampil di atas papan');
  await cekGulir(p, 'wiring-s1 setelah periksa'); await p.close();
  const q = await bukaLab(laptop, 'wlab-star-delta'), g = isi(q);
  await g.click('#btnAuto'); await q.waitForTimeout(300); await g.click('#btnCheck'); await q.waitForTimeout(500);
  assert(await g.evaluate(() => document.querySelector('.lt-lk').classList.contains('lt-beres')), 'langkah rangkai tidak ditandai selesai setelah semua kabel terpasang');
  await cekGulir(q, 'wlab setelah dijalankan'); await q.close();
});

// HP: papan rangkai satu layar, langkah sebagai lembar bawah.
const hp = await konteks(390, 844, true);
for (const id of ['wiring-s1', 'wlab-star-delta']) tugas.push(async () => {
  const p = await bukaLab(hp, id); await cekGulir(p, `${id} @HP`);
  assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${id} @HP melebar ke samping`);
  await p.click('.sim-page-tb'); assert(await p.locator('.lab-sisi').isVisible(), 'lembar langkah tidak terbuka di HP');
  await p.close();
});

await antre(tugas, 4);
await b.close();
assert.equal(masalah.length, 0, '\n' + masalah.join('\n'));
console.log(`✓ lab-satu-layar: ${JENIS.length} lab × 2 layar + ${halaman} halaman aplikasi tanpa gulir; pop-up, panel langkah, papan rangkai, dan HP berfungsi`);
