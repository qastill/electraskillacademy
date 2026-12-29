/* Setiap modul punya materi lengkap dan mind map.
   Permintaan pemicunya: "materi dan mind map masih kosong, isikan semua,
   pastikan semua modul ada materinya lengkap".
   Jalankan: node tests/materi-modul.test.mjs
   Dengan ESA_URL=http://127.0.0.1:8080 ikut membuka satu modul per Academy di
   browser, termasuk modul bersama yang dibuka dari Academy lain. */
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const baca = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
let gagal = 0, lulus = 0;
const cek = (ok, pesan) => { if (ok) lulus++; else { gagal++; console.error('✗ ' + pesan); } };

// 1. Pemeriksa isi: bentuk, mind map, dan cakupan terhadap kuis modulnya.
let k = '';
try { k = execFileSync('node', ['tools/cek-materi.mjs'], { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 26 }); } catch (e) { k = String(e.stdout || '') + String(e.stderr || ''); }
cek(/^\d+ modul lolos, 0 bermasalah\.$/m.test(k), 'tools/cek-materi.mjs:\n' + k.slice(-3000));

// 2. Tidak ada modul tanpa materi di seluruh kurikulum, dari sumber mana pun.
const c = vm.createContext({ document: { getElementById: () => null, querySelector: () => null, querySelectorAll: () => [], addEventListener() {} }, addEventListener() {} });
c.window = c;
for (const f of ['data/app-data.js', 'data/materi-perender.js', 'data/materi-s6.js', 'data/materi-iso.js', 'data/materi-s17.js', 'data/materi-tambahan.js']) vm.runInContext(baca(f), c, { filename: f });
const kosong = [], rusak = [];
let n = 0;
for (const t in c.CURRICULUM) for (const m of c.CURRICULUM[t]) {
  if (m.bersama) continue;
  n++;
  const f = path.join(ROOT, 'data/materi', m.code + '.json');
  if (!c.MATERI_S6[m.code]) {
    if (!fs.existsSync(f)) { kosong.push(m.code); continue; }
    c.MATERI_S6[m.code] = c.esaRapikanMateri(JSON.parse(fs.readFileSync(f, 'utf8')), m);
  }
  const h = c.esaMateriS6Html(m.code);
  if (!h.includes('class="esa-mind"') || /undefined|NaN|\[object Object\]/.test(h)) rusak.push(m.code);
}
cek(n >= 1535, `jumlah modul ${n}`);
cek(!kosong.length, `${kosong.length} modul tanpa materi: ${kosong.slice(0, 20).join(', ')}`);
cek(!rusak.length, `materi gagal dirender atau tanpa mind map: ${rusak.slice(0, 20).join(', ')}`);

// 3. Perender hasil rakitan sama dengan sumbernya.
for (const f of ['data/materi-perender.js', 'data/materi-s6.js', 'data/materi-iso.js', 'data/materi-s17.js', 'data/materi-tambahan.js']) cek(baca(f).includes(baca('tools/materi-s6-renderer.js')), `${f} memakai perender terbaru`);
cek(baca('data/materi-perender.js').includes(baca('tools/materi-modul.js')), 'materi-perender.js memuat tools/materi-modul.js terbaru');
const html = baca('index.html');
cek(!html.includes('Materi belum di-upload') && !html.includes('SLIDE_TEMPLATES'), 'teks "Materi belum di-upload" dan slide generik sudah dibuang');

// 4. Browser.
const BASE = process.env.ESA_URL || process.env.BASE;
if (BASE) {
  const { chromium } = await import(process.env.PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright/index.mjs');
  const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
  for (const layar of [{ viewport: { width: 1280, height: 860 } }, { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }]) {
    const x = await b.newContext(layar);
    await x.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (r) => r.abort());
    await x.addInitScript(() => { try { localStorage.setItem('esa_logged_in_user', JSON.stringify({ name: 'Uji Materi', email: 'uji-materi@contoh.id', loggedAt: Date.now(), provider: 'manual' })); } catch (e) { /* bingkai luar */ } });
    const p = await x.newPage();
    const errs = []; p.on('pageerror', (e) => { if (!/localStorage/.test(e.message)) errs.push(e.message); });
    await p.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
    await p.waitForFunction(() => typeof openModul === 'function' && window.CURRICULUM, null, { timeout: 30000 });
    const uji = await p.evaluate(() => {
      const out = [];
      for (const t of Object.keys(CURRICULUM)) {
        const sendiri = CURRICULUM[t].find((m) => !m.bersama), bersama = CURRICULUM[t].find((m) => m.bersama);
        if (sendiri) out.push([sendiri.code, /^L[12]$/.test(t) ? 'S1' : t, sendiri.level]);
        if (bersama) out.push([bersama.code, t, bersama.level]);
      }
      return out;
    });
    const lebar = layar.viewport.width;
    for (const [kode, jalur, level] of (layar.isMobile ? uji.filter((_, i) => i % 5 === 0) : uji)) {
      await p.evaluate(([a, t, l]) => openModul(a, t, l), [kode, jalur, level]);
      const ada = await p.waitForSelector(`#esa-materi-block[data-kode="${kode}"]`, { state: 'attached', timeout: 20000 }).then(() => true, () => false);
      cek(ada, `${lebar}px: ${kode} di ${jalur} punya materi`);
      if (!ada) continue;
      // Seperti peserta: buka tab Materi dulu. Di layar lebar panelnya tersembunyi sebelum itu.
      await p.evaluate(() => document.getElementById('tab-slides-label').closest('button').click());
      const r = await p.evaluate(async () => {
        const id = document.querySelector('#esa-materi-block .esa-panel svg.esa-mind').closest('.esa-panel').id;
        esaPop(id);
        await new Promise((s) => setTimeout(s, 250));
        const d = document.querySelector('dialog.esa-pop[open]');
        // Isi bab dibagi per halaman di layar lebar: balik halamannya sampai mind map tampak.
        const tampak = () => !!d && [...d.querySelectorAll('.esa-mindwrap svg, .esa-mindtree')].some((e) => e.getBoundingClientRect().height > 80);
        for (let i = 0; i < 20 && d && !tampak() && d.querySelector('.esa-pop-nav.sesudah span').textContent.startsWith('Lanjut'); i++) esaPopGeser(1);
        const peta = tampak();
        const geser = d ? d.scrollWidth - d.clientWidth : 99;
        esaPopTutup();
        await new Promise((s) => setTimeout(s, 60));
        return { peta, geser, label: document.getElementById('tab-slides-label').textContent };
      });
      cek(r.peta, `${lebar}px: mind map ${kode} tampil`);
      cek(r.geser <= 1, `${lebar}px: jendela materi ${kode} tidak bergeser ke samping (${r.geser}px)`);
      cek(/Mind Map/.test(r.label), 'tab bernama Materi & Mind Map');
    }
    cek(!errs.length, `${lebar}px tanpa galat JavaScript: ${errs.slice(0, 3).join(' | ')}`);
    await x.close();
  }
  await b.close();
} else console.log('LEWATI browser: setel ESA_URL=http://127.0.0.1:8080');

console.log(`${gagal ? 'GAGAL' : 'LULUS'} — ${lulus} cek lulus, ${gagal} gagal`);
process.exit(gagal ? 1 : 0);
