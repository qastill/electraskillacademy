/* Praktik dibuka sebagai halaman satu layar penuh, bukan pop-up.
   Jalankan: node tests/praktik-halaman.test.mjs
   Tanpa browser: struktur halaman praktik ada (bilah Kembali + judul), klik di
   luar tidak lagi menutup, dan CSS tidak memakai bingkai/latar pop-up.
   Dengan ESA_URL=http://127.0.0.1:8080 ikut membuka lab di browser (desktop
   dan HP): halaman menutupi seluruh layar tanpa geser ke samping, alamat
   berubah ke #praktik/<id>, tombol Kembali peramban dan tombol Kembali di
   bilah sama-sama menutup praktik dan membongkar isinya, Esc menutup, dan
   tautan #praktik/<id> langsung membuka lab itu. */
import { sebagaiMember } from './bantu-akses.mjs';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
let gagal = 0, lulus = 0;
const cek = (ok, pesan) => { if (ok) lulus++; else { gagal++; console.error('✗ ' + pesan); } };

const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(ROOT, 'styles.css'), 'utf8');
const wadah = (html.match(/<div class="sim-modal" id="sim-modal"[\s\S]*?<div id="sim-modal-content">/) || [''])[0];
cek(wadah, 'wadah #sim-modal ada');
// Bilah atas dirakit saat lab pertama dibuka (beranda tidak menanggung nodenya).
const bilah = (html.match(/const _ESA_SIM_BAR = [\s\S]*?';\n/) || [''])[0];
cek(/class="sim-page-back"[^>]*onclick="closeSimulator\(\)"/.test(bilah), 'bilah atas punya tombol Kembali');
cek(/id="sim-page-title"/.test(bilah), 'bilah atas menampilkan judul lab');
cek(!/event\.target===this/.test(wadah), 'klik di luar isi tidak menutup (bukan pop-up lagi)');
for (const f of ['openSimulator', 'openVirtualLab', 'openCalculator', 'openExternalSim']) {
  const badan = (html.match(new RegExp('function ' + f + '\\([^)]*\\) \\{[\\s\\S]*?\\n\\}')) || [''])[0];
  cek(/esaSimBuka\(/.test(badan), `${f}() membuka lewat esaSimBuka()`);
}
const aturan = (css.match(/\n\.sim-modal \{[^}]*\}/) || [''])[0];
cek(/inset:\s*0/.test(aturan) && /background:\s*var\(--cream\)/.test(aturan), '.sim-modal menutupi layar dengan latar halaman');
cek(!/rgba\(15, 17, 25/.test(aturan), '.sim-modal tidak memakai latar gelap tembus pandang');
const dalam = (css.match(/\n\.sim-modal-inner \{[^}]*\}/) || [''])[0];
cek(dalam && !/max-width:\s*1100px/.test(dalam) && /overflow-y:\s*auto/.test(dalam), '.sim-modal-inner selebar layar dan menggulir sendiri');

const BASE = process.env.ESA_URL || process.env.BASE;
if (BASE) {
  const { chromium } = await import(process.env.PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright/index.mjs');
  const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
  for (const [nama, vp] of [['desktop', { width: 1366, height: 820 }], ['HP', { width: 390, height: 800 }]]) {
    const p = await sebagaiMember(await b.newPage({ viewport: vp }));
    const err = []; p.on('pageerror', (e) => err.push(e.message));
    const keadaan = () => p.evaluate(() => ({
      buka: document.getElementById('sim-modal').classList.contains('active'),
      hash: location.hash,
      isi: document.getElementById('sim-modal-content').innerHTML.length
    }));
    await p.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
    await p.waitForFunction(() => typeof SIMULATORS !== 'undefined' && typeof openSimulator === 'function', null, { timeout: 20000 });
    const id = await p.evaluate(() => SIMULATORS.find((s) => s.working && !s.embed).id);
    await p.evaluate((i) => openSimulator(i), id);
    await p.waitForFunction(() => window.SIM_BUILDERS && document.querySelector('#sim-modal-content .sim-lab-board, #sim-modal-content .sim-modal-header'), null, { timeout: 20000 });
    const ukur = await p.evaluate(() => {
      const r = document.getElementById('sim-modal').getBoundingClientRect();
      return { x: r.left, y: r.top, w: r.width, h: r.height, vw: innerWidth, vh: innerHeight, sw: document.documentElement.scrollWidth, judul: document.getElementById('sim-page-title').textContent };
    });
    cek(ukur.x === 0 && ukur.y === 0 && ukur.w === ukur.vw && ukur.h === ukur.vh, `${nama}: praktik menutupi seluruh layar (${ukur.w}×${ukur.h} dari ${ukur.vw}×${ukur.vh})`);
    cek(ukur.sw <= ukur.vw, `${nama}: tidak ada geser ke samping (${ukur.sw} > ${ukur.vw})`);
    cek(ukur.judul && ukur.judul !== 'Lab', `${nama}: bilah atas menampilkan nama lab (${ukur.judul})`);
    let k = await keadaan();
    cek(k.hash === '#praktik/' + id, `${nama}: alamat menjadi #praktik/${id} (${k.hash})`);
    await p.goBack(); await p.waitForTimeout(300);
    k = await keadaan();
    cek(!k.buka && k.isi === 0 && k.hash === '', `${nama}: Kembali di peramban menutup praktik dan membongkar isinya`);

    await p.evaluate((i) => openSimulator(i), id);
    await p.waitForFunction(() => document.getElementById('sim-modal').classList.contains('active'));
    await p.click('.sim-page-back'); await p.waitForTimeout(300);
    k = await keadaan();
    cek(!k.buka && k.isi === 0 && k.hash === '', `${nama}: tombol Kembali di bilah menutup praktik dan membersihkan alamat`);

    // Tutup lalu langsung buka lab lain: popstate dari Kembali yang datang
    // belakangan tidak boleh menutup lab yang baru dibuka.
    const id2 = await p.evaluate((i) => SIMULATORS.find((s) => s.working && !s.embed && s.id !== i).id, id);
    await p.evaluate((i) => openSimulator(i), id);
    await p.waitForFunction(() => document.getElementById('sim-modal').classList.contains('active'));
    await p.evaluate((i) => { closeSimulator(); openSimulator(i); }, id2);
    await p.waitForTimeout(600);
    k = await keadaan();
    cek(k.buka && k.isi > 0 && k.hash === '#praktik/' + id2, `${nama}: tutup lalu langsung buka lab lain tetap membuka lab baru (${JSON.stringify(k)})`);
    await p.goBack(); await p.waitForTimeout(300);
    k = await keadaan();
    cek(!k.buka && k.hash === '', `${nama}: Kembali sesudahnya menutup lab baru itu`);

    // Lab yang baru pertama dibuka dijelaskan dulu: Esc pertama menutup penjelasannya, Esc kedua menutup lab.
    await p.evaluate(() => openVirtualLab('ohm')); await p.waitForSelector('.smb');
    await p.keyboard.press('Escape'); await p.waitForFunction(() => !document.querySelector('.smb'));
    cek((await keadaan()).buka, `${nama}: Esc pertama hanya menutup penjelasan`);
    await p.keyboard.press('Escape'); await p.waitForTimeout(300);
    k = await keadaan();
    cek(!k.buka && k.isi === 0, `${nama}: Esc menutup Virtual Lab`);

    const p2 = await sebagaiMember(await b.newPage({ viewport: vp }));
    p2.on('pageerror', (e) => err.push(e.message));
    await p2.goto(BASE + '/#praktik/' + id, { waitUntil: 'domcontentloaded' });
    const terbuka = await p2.waitForFunction(() => document.getElementById('sim-modal').classList.contains('active'), null, { timeout: 20000 }).then(() => true, () => false);
    cek(terbuka, `${nama}: tautan #praktik/${id} langsung membuka lab`);
    await p2.goBack(); await p2.waitForTimeout(300);
    cek(await p2.evaluate(() => !document.getElementById('sim-modal').classList.contains('active')), `${nama}: Kembali dari tautan langsung menutup lab`);

    // Kembali selagi "Menyiapkan lab…": unduhan kode lab yang selesai belakangan
    // tidak boleh membuka lagi lab yang sudah ditutup. Unduhannya ditahan supaya
    // urutannya pasti, bukan bergantung pada kecepatan mesin.
    const p3 = await sebagaiMember(await b.newPage({ viewport: vp }));
    p3.on('pageerror', (e) => err.push(e.message));
    let lepas; const tahan = new Promise((r) => { lepas = r; });
    await p3.route('**/data/sim-builders.js*', async (r) => { await tahan; await r.continue(); });
    await p3.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
    await p3.waitForFunction(() => typeof SIMULATORS !== 'undefined' && typeof openSimulator === 'function', null, { timeout: 20000 });
    const buka3 = () => p3.evaluate(() => document.getElementById('sim-modal').classList.contains('active'));
    await p3.evaluate((i) => openSimulator(i), id);
    cek(await buka3() && await p3.locator('.sim-page-loading').count() === 1, `${nama}: lab langsung terbuka dengan tulisan menyiapkan`);
    await p3.evaluate(() => history.back());
    await p3.waitForFunction(() => !document.getElementById('sim-modal').classList.contains('active'), null, { timeout: 10000 });
    lepas();
    await p3.waitForFunction(() => window.SIM_BUILDERS && window.LAB_PANDUAN && !window.__esaSBloading, null, { timeout: 20000 });
    await p3.waitForTimeout(200);
    cek(!(await buka3()) && await p3.evaluate(() => location.hash) === '', `${nama}: lab yang ditutup saat masih disiapkan tidak terbuka lagi sendiri`);
    await p3.close();
    cek(err.length === 0, `${nama}: tanpa galat JS (${err.join(' | ')})`);
    await p2.close(); await p.close();
  }
  await b.close();
} else console.log('LEWATI browser: setel ESA_URL=http://127.0.0.1:8080');

console.log(`${gagal ? 'FAIL' : 'PASS'} praktik-halaman: ${lulus} lulus, ${gagal} gagal`);
process.exit(gagal ? 1 : 0);
