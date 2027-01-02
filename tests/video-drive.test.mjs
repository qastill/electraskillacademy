// Penjaga pemutar video utama saat berkas Google Drive hilang.
//   ESA_URL=http://127.0.0.1:8080 node tests/video-drive.test.mjs
//
// Berkas Drive milik akun lain dan bisa dihapus kapan saja. Yang dijaga:
//   1. modul yang berkas Drive-nya sudah dibuang memutar video YouTube Electra;
//   2. berkas Drive yang hidup tetap diputar dari Drive;
//   3. berkas Drive yang hilang diganti video YouTube tanpa muat ulang, bilahnya
//      ikut berganti, dan modul berikutnya tidak terpengaruh;
//   4. tanpa akses penuh, video Electra tetap terkunci dan tidak diperiksa;
//   5. tulisan bilah di bawah pemutar terbaca di latar putih.
import assert from 'node:assert/strict';
const BASE = process.env.ESA_URL || process.env.BASE;
if (!BASE) { console.log('LEWATI: setel ESA_URL=http://127.0.0.1:8080'); process.exit(0); }
let chromium;
try { ({ chromium } = await import('/opt/node22/lib/node_modules/playwright/index.mjs')); } catch { ({ chromium } = await import('playwright')); }
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64');
try {
  await Promise.all([[1366, 768], [390, 844]].map(async ([width, height]) => {
    const p = await b.newPage({ viewport: { width, height }, serviceWorkers: 'block' });
    const galat = [], mati = new Set(); let diperiksa = 0;
    p.on('pageerror', (e) => galat.push(e.message));
    await p.route((u) => !u.href.startsWith(BASE), (r) => {
      const m = /lh3\.googleusercontent\.com\/d\/([\w-]+)=w64$/.exec(r.request().url());
      if (m) { diperiksa++; return mati.has(m[1]) ? r.fulfill({ status: 404, body: '' }) : r.fulfill({ status: 200, contentType: 'image/png', body: PNG }); }
      if (r.request().resourceType() === 'document') return r.fulfill({ status: 200, contentType: 'text/html', body: '<!doctype html>' });
      return r.abort();
    });
    await p.goto(BASE, { waitUntil: 'domcontentloaded' });
    await p.waitForFunction(() => typeof openModul === 'function' && typeof esaTempatModul === 'function' && typeof CURRICULUM !== 'undefined');
    await p.evaluate(() => Promise.all([new Promise((r) => esaLoadYoutubeMap(r)), new Promise((r) => esaLoadModuleMedia(r))]));
    // Dua modul tampil yang punya video Drive sekaligus video YouTube Electra.
    const calon = await p.evaluate(() => Object.keys(MODULE_MEDIA).filter((k) => /drive/.test(MODULE_MEDIA[k].videoUrl || '') && esaYtId(YOUTUBE_MAP[k]) && esaTempatModul(k)).slice(0, 2)
      .map((k) => ({ k, drive: /\/d\/([\w-]+)/.exec(MODULE_MEDIA[k].videoUrl)[1], yt: esaYtId(YOUTUBE_MAP[k]) })));
    assert.equal(calon.length, 2, 'ada modul Drive yang juga punya video YouTube');
    const buka = (k) => p.evaluate((x) => { const t = esaTempatModul(x); openModul(x, t.track, t.level); }, k);
    const lihat = () => p.evaluate(() => ({ src: document.querySelector('#video-player-wrap iframe')?.src || '', bilah: [...document.querySelectorAll('.embed-actions[data-embed="video"]')].map((x) => x.innerText).join('|'), kunci: !!document.querySelector('#video-player-wrap .lockp') }));

    const nama = `${width}x${height}`;
    await p.evaluate(() => { window.esaIsMemberActive = () => false; });
    await buka(calon[0].k); await p.waitForTimeout(300);
    let v = await lihat();
    assert(v.kunci && !v.src && diperiksa === 0, `${nama}: tanpa akses penuh tetap terkunci ${JSON.stringify(v)}`);

    // Akses penuh berarti sudah masuk akun DAN sudah bayar.
    await p.evaluate(() => { localStorage.setItem('esa_logged_in_user', JSON.stringify({ name: 'Uji', email: 'uji@contoh.id', loggedAt: 1, provider: 'manual' })); window.esaIsMemberActive = () => true; });
    const yt306 = await p.evaluate(() => esaYtId(YOUTUBE_MAP['3D.06']));
    await buka('3D.06');
    v = await lihat();
    assert(v.src.includes(yt306) && /Tonton di YouTube/i.test(v.bilah), `${nama}: 3D.06 memutar video YouTube Electra ${JSON.stringify(v)}`);

    await buka(calon[0].k); await p.waitForTimeout(400);
    v = await lihat();
    assert(v.src.includes(calon[0].drive), `${nama}: berkas Drive yang hidup tetap dari Drive ${JSON.stringify(v)}`);

    mati.add(calon[1].drive);
    await buka(calon[1].k);
    await p.waitForFunction((id) => document.querySelector('#video-player-wrap iframe')?.src.includes(id), calon[1].yt, { timeout: 5000 });
    v = await lihat();
    assert(/^[^|]*Tonton di YouTube[^|]*$/i.test(v.bilah.replace(/\n/g, ' ')), `${nama}: hanya satu bilah dan mengarah ke YouTube ${JSON.stringify(v)}`);
    await buka(calon[0].k); await p.waitForTimeout(300);
    assert((await lihat()).src.includes(calon[0].drive), `${nama}: modul lain tidak ikut berpindah`);

    const kontras = await p.evaluate(() => {
      const L = (c) => { const [r, g, b] = c.match(/[\d.]+/g).map((x) => { x /= 255; return x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
      const a = document.querySelector('.embed-actions[data-embed="video"]'), dasar = L(getComputedStyle(a).backgroundColor);
      return [a.firstElementChild, a.querySelector('.embed-btn')].map((x) => (dasar + .05) / (L(getComputedStyle(x).color) + .05));
    });
    assert(kontras.every((x) => x >= 4.5), `${nama}: kontras bilah ${kontras.map((x) => x.toFixed(1))}`);
    assert.deepEqual(galat, [], `${nama}: tanpa galat JavaScript`);
  }));
  console.log('OK video-drive: berkas Drive yang hilang diganti video YouTube, yang hidup tetap diputar');
} finally { await b.close(); }
