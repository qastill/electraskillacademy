/* Video pendukung dari YouTube di bawah video utama modul.
   Jalankan: node tests/video-terkait.test.mjs
   Tanpa browser: data/video-terkait.js sah (id 11 karakter, kode modul ada di
   kurikulum, paling banyak 3 video per modul, tanpa duplikat, tiap video punya
   judul asli, keterangan Indonesia, durasi, dan kanal yang terdaftar), video
   berbahasa Persia dan duplikat seri tidak ikut, dan video utama tetap dari
   MODULE_MEDIA / YOUTUBE_MAP (data ini tidak dipakai sebagai video utama).
   Dengan ESA_URL=http://127.0.0.1:8080 ikut membuka modul di browser (desktop
   dan HP): bagian "Video pendukung dari YouTube" muncul di bawah video utama,
   klik kartu memasang pemutar youtube-nocookie di tempat, hanya satu yang
   diputar sekaligus, modul tanpa pemetaan tidak menampilkan bagian ini,
   ganti modul tidak menumpuk bagian lama, dan tidak ada geser ke samping. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const LUAR = JSON.parse(fs.readFileSync(new URL('./contoh-video-luar.json', import.meta.url), 'utf8'));

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
let gagal = 0, lulus = 0;
const cek = (ok, pesan) => { if (ok) lulus++; else { gagal++; console.error('✗ ' + pesan); } };

const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'data/video-terkait.js'), 'utf8'), ctx);
const D = ctx.window.ESA_VIDEO_TERKAIT;
cek(D && D.kanal && D.video && D.modul, 'ESA_VIDEO_TERKAIT punya kanal, video, modul');

const cur = vm.createContext({});
cur.window = cur; cur.globalThis = cur;
vm.runInContext(fs.readFileSync(path.join(ROOT, 'data/app-data.js'), 'utf8'), cur, { filename: 'data/app-data.js' });
const kode = new Set(Object.values(cur.window.CURRICULUM || {}).flat().map((m) => m.code));
cek(kode.size > 1000, `kurikulum terbaca (${kode.size} kode)`);

const ids = Object.keys(D.video);
cek(ids.length >= 40, `cukup banyak video (${ids.length})`);
for (const id of ids) {
  const v = D.video[id];
  cek(/^[\w-]{11}$/.test(id), `id YouTube sah: ${id}`);
  cek(v.t && v.t.length > 8 && !/undefined/.test(v.t), `${id}: judul asli ada`);
  cek(v.k && v.k.length > 8 && v.k !== v.t, `${id}: keterangan Indonesia ada`);
  cek(/^(\d+:)?\d{1,2}:\d{2}$/.test(v.d), `${id}: durasi berformat m:ss (${v.d})`);
  cek(D.kanal[v.c] && /^https:\/\/www\.youtube\.com\/@/.test(D.kanal[v.c].url), `${id}: kanal terdaftar`);
  cek(!/[\u0600-\u06FF]/.test(v.t), `${id}: bukan judul berbahasa Persia`);
}
// Video berbahasa Persia dan salinan ganda seri tidak dipakai.
for (const id of ['zqs4-T99YTM', 'SwHlWPRKcDY', 's2aCA6owxXs', 'TEJK5_oOnbE', 'Fg17B1_q6Mw', 'wXo2uR3FfrY'])
  cek(!D.video[id], `${id} tidak dipakai`);

const dipakai = new Set();
for (const [c, l] of Object.entries(D.modul)) {
  cek(kode.has(c), `kode modul ${c} ada di kurikulum`);
  cek(Array.isArray(l) && l.length >= 1 && l.length <= 3, `${c}: 1–3 video (${l.length})`);
  cek(new Set(l).size === l.length, `${c}: tanpa video ganda`);
  for (const id of l) { cek(!!D.video[id], `${c}: video ${id} terdaftar`); dipakai.add(id); }
}
cek(ids.every((id) => dipakai.has(id)), 'setiap video terdaftar dipakai di minimal satu modul');
// Contoh pemetaan yang harus tepat topik.
cek(D.modul['3K.07'] && D.modul['3K.07'][0] === '02gtezUY0JE', '3K.07 (LCA dasar) dibuka dengan seri LCA bagian 1');
cek(D.modul['3J.09'] && D.modul['3J.09'].includes('M7fdt7IkwUs'), '3J.09 (PVsyst) memuat tutorial PVsyst');
cek(D.modul['5R.02'] && D.modul['5R.02'][0] === 'TXR0QqOCRhw', '5R.02 (ala LEAP) dibuka dengan tutorial LEAP bagian 1');
cek(D.modul['4W.01'] && D.modul['4W.01'].includes('2geN6u4_Q6A'), '4W.01 (neraca amine) memuat kuliah solvent loading');

const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
cek(/esaVideoTerkait\(code\);/.test(html), 'openModul memanggil esaVideoTerkait(code)');
cek(/\/data\/video-terkait\.js\?v=\d+/.test(html), 'data dimuat malas dari /data/video-terkait.js');
cek(/youtube-nocookie\.com\/embed\//.test(html), 'pemutar video pendukung memakai youtube-nocookie');
cek(!/ESA_VIDEO_TERKAIT/.test((html.match(/function esaResolveModuleMedia[\s\S]*?\n\}/) || [''])[0]), 'video utama tidak diambil dari data video pendukung');
const css = fs.readFileSync(path.join(ROOT, 'modul-desain.css'), 'utf8');
cek(/\.video-terkait\s*\{/.test(css) && /\.vt-daftar\s*\{[^}]*grid/.test(css), 'gaya bagian video pendukung ada');

const BASE = process.env.ESA_URL || process.env.BASE;
if (BASE) {
  const { chromium } = await import(process.env.PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright/index.mjs');
  const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
  for (const [nama, vp] of [['desktop', { width: 1366, height: 860 }], ['HP', { width: 390, height: 820 }]]) {
    const c = await b.newContext({ viewport: vp });
    await c.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (r) => r.abort());
    await c.addInitScript(() => { try { localStorage.setItem('esa_logged_in_user', JSON.stringify({ name: 'Uji Video', email: 'uji-video@contoh.id', loggedAt: Date.now(), provider: 'manual' })); } catch (e) {} });
    const p = await c.newPage();
    const err = []; p.on('pageerror', (e) => err.push(e.message));
    await p.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
    await p.waitForFunction(() => typeof openModul === 'function' && window.CURRICULUM && window.CURRICULUM.S11, null, { timeout: 30000 });
    const buka = async (code, track) => {
      const lv = await p.evaluate(([cd, t]) => (window.CURRICULUM[t].find((m) => m.code === cd) || {}).level, [code, track]);
      await p.evaluate(([cd, t, l]) => { showView && showView('modul'); openModul(cd, t, l); }, [code, track, lv]);
    };
    // Video utama 3K.07 dibuat dari kanal lain dulu (contohnya di contoh-video-luar.json), bukan video Electra.
    await p.evaluate(() => new Promise((ok) => { esaLoadYoutubeMap(ok); }));
    const asli = await p.evaluate((v) => { const a = ESA_VIDEO_ELECTRA['3K.07']; delete ESA_VIDEO_ELECTRA['3K.07']; ESA_VIDEO_PILIHAN['3K.07'] = v; return a; }, LUAR['3K.07']);
    await buka('3K.07', 'S11');
    await p.waitForSelector('#video-terkait .vt-item', { timeout: 15000 }).catch(() => {});
    const publik = await p.evaluate(() => document.getElementById('video-terkait')?.textContent || '');
    cek(publik.length > 20 && !/video Electra/.test(publik), `${nama}: video publik tidak disebut sebagai video Electra`);
    await p.evaluate((a) => { delete ESA_VIDEO_PILIHAN['3K.07']; ESA_VIDEO_ELECTRA['3K.07'] = a || '4:30'; }, asli);
    await buka('3K.07', 'S11');
    await p.waitForFunction(() => /tetap video Electra di atas/.test(document.getElementById('video-terkait')?.textContent || ''), null, { timeout: 15000 }).catch(() => {});
    cek(await p.evaluate(() => /tetap video Electra di atas/.test(document.getElementById('video-terkait')?.textContent || '')), `${nama}: video bersuara Electra disebut sebagai video Electra`);
    await p.waitForSelector('#video-terkait .vt-item', { timeout: 15000 }).catch(() => {});
    const r = await p.evaluate(() => {
      const sec = document.getElementById('video-terkait');
      const wrap = document.getElementById('video-player-wrap');
      return {
        ada: !!sec,
        diPanel: !!(sec && sec.closest('#panel-video')),
        diBawah: !!(sec && wrap && (wrap.compareDocumentPosition(sec) & Node.DOCUMENT_POSITION_FOLLOWING)),
        n: sec ? sec.querySelectorAll('.vt-item').length : 0,
        judul: sec ? sec.querySelector('h3').textContent : '',
        teks: sec ? sec.textContent : '',
        tautan: sec ? [...sec.querySelectorAll('.vt-meta a')].map((a) => a.href) : [],
        sw: document.documentElement.scrollWidth, vw: innerWidth
      };
    });
    cek(r.ada && r.diPanel && r.diBawah, `${nama}: bagian video pendukung ada di bawah video utama`);
    cek(r.n === 3, `${nama}: 3 kartu untuk 3K.07 (${r.n})`);
    cek(r.judul === 'Video pendukung dari YouTube', `${nama}: judul bagian benar`);
    cek(/berbahasa Inggris/.test(r.teks) && /Renewable-energy/.test(r.teks), `${nama}: catatan bahasa dan sumber tampil`);
    cek(r.tautan.length === 3 && r.tautan.every((h) => /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/.test(h)), `${nama}: tiap kartu punya tautan Tonton di YouTube`);
    cek(!/undefined|NaN|\[object/.test(r.teks), `${nama}: teks tanpa undefined/NaN`);
    cek(r.sw <= r.vw, `${nama}: tidak ada geser ke samping (${r.sw} > ${r.vw})`);

    await p.click('#video-terkait .vt-item:nth-child(1) .vt-putar');
    await p.click('#video-terkait .vt-item:nth-child(2) .vt-putar');
    const main = await p.evaluate(() => ({
      frame: [...document.querySelectorAll('#video-terkait .vt-frame iframe')].map((f) => f.getAttribute('src')),
      main: [...document.querySelectorAll('#video-terkait .vt-item.is-main')].map((li) => li.dataset.id),
      tombol1: !document.querySelector('#video-terkait .vt-item:nth-child(1) .vt-putar').hidden,
      gambarTersembunyi: getComputedStyle(document.querySelector('#video-terkait .vt-item.is-main .vt-putar')).display === 'none'
    }));
    cek(main.gambarTersembunyi, `${nama}: gambar kecil video yang diputar benar-benar tersembunyi`);
    cek(main.frame.length === 1 && /^https:\/\/www\.youtube-nocookie\.com\/embed\/[\w-]{11}\?autoplay=1/.test(main.frame[0]), `${nama}: klik kartu memasang satu pemutar youtube-nocookie (${main.frame.length})`);
    cek(main.main.length === 1 && main.main[0] === 'dvYxgaoF-FU' && main.tombol1, `${nama}: hanya video yang terakhir diklik yang diputar`);
    const sw2 = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    cek(sw2 <= 0, `${nama}: pemutar tidak membuat geser ke samping`);

    // Modul dengan video utama Electra: catatannya menyebut video Electra itu.
    await buka('3J.02', 'S10');
    await p.waitForFunction(() => /video Electra di atas/.test(document.getElementById('video-terkait')?.textContent || ''), null, { timeout: 15000 }).catch(() => {});
    cek(await p.evaluate(() => /Video utama modul ini tetap video Electra di atas/.test(document.getElementById('video-terkait')?.textContent || '')), `${nama}: catatan video utama Electra tampil untuk 3J.02`);

    // Ganti ke modul lain yang dipetakan: bagian lama diganti, tidak menumpuk.
    await buka('5K.01', 'S11');
    await p.waitForFunction(() => document.querySelector('#video-terkait .vt-item[data-id="8_-3gYUc1k8"]'), null, { timeout: 15000 }).catch(() => {});
    const g = await p.evaluate(() => ({ n: document.querySelectorAll('#video-terkait').length, ids: [...document.querySelectorAll('#video-terkait .vt-item')].map((li) => li.dataset.id), frame: document.querySelectorAll('#video-terkait iframe').length }));
    cek(g.n === 1 && g.ids[0] === '8_-3gYUc1k8' && g.frame === 0, `${nama}: ganti modul mengganti daftar (${g.ids.join(',')})`);

    // Modul tanpa pemetaan: tidak ada bagian video pendukung.
    const tanpa = await p.evaluate(() => window.CURRICULUM.S11.find((m) => !window.ESA_VIDEO_TERKAIT.modul[m.code]).code);
    await buka(tanpa, 'S11');
    await p.waitForTimeout(500);
    cek(await p.evaluate(() => !document.getElementById('video-terkait')), `${nama}: modul tanpa pemetaan (${tanpa}) tanpa bagian ini`);
    cek(err.length === 0, `${nama}: tanpa galat JavaScript: ` + err.join(' | '));
    await c.close();
  }
  await b.close();
} else console.log('LEWATI browser: setel ESA_URL=http://127.0.0.1:8080');

console.log(`${gagal ? 'GAGAL' : 'LULUS'} — ${lulus} cek lulus, ${gagal} gagal`);
process.exit(gagal ? 1 : 0);
