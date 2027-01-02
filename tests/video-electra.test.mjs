// Penjaga video bersuara Electra (data/video/, suara-video/, /video.html).
//   node tests/video-electra.test.mjs                                # data
//   ESA_URL=http://127.0.0.1:8080 node tests/video-electra.test.mjs  # + browser
// Yang dijaga: naskah lolos pemeriksa, panjang 4–5 menit, waktu tiap kalimat
// cocok dengan rekamannya, daftar modul sinkron; lalu di peramban: terkunci
// seperti video Electra lain, bisa diputar, digeser, tanpa galat, dan tetap
// tampil di perangkat tanpa WebGL.
import { sebagaiMember } from './bantu-akses.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import vm from 'node:vm';
import { cekVideo } from '../tools/video/cek.mjs';
import { ucapkan } from '../tools/video/ucap.mjs';
import { sidikNaskah } from '../tools/video/sidik.mjs';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..'), baca = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const c = vm.createContext({}); c.window = c; for (const f of ['data/app-data.js', 'data/video-electra.js', 'data/video-pilihan.js', 'data/youtube-map.js']) vm.runInContext(baca(f), c);
const E = c.ESA_VIDEO_ELECTRA, tampil = new Set(Object.values(c.CURRICULUM).flat().map((m) => m.code)), berkas = fs.readdirSync(path.join(ROOT, 'data/video')).map((f) => f.replace('.json', '')), masalah = [];
process.env.TANPA_DURASI = '1'; // panjangnya diukur dari rekaman, bukan perkiraan
for (const k of berkas) {
  const D = JSON.parse(baca(`data/video/${k}.json`)), X = (s) => masalah.push(`${k}: ${s}`); masalah.push(...cekVideo(k, D));
  if (!tampil.has(k)) X('bukan modul yang tampil'); if (!E[k]) X('belum masuk data/video-electra.js (jalankan tools/video/daftar.mjs)'); if (c.ESA_VIDEO_PILIHAN[k]) X('masih memakai video kanal lain');
  if (!(D.durasi >= 240 && D.durasi <= 300)) X(`panjang ${D.durasi} detik, harus 4–5 menit`);
  if (D.sidik !== sidikNaskah(D)) X('rekaman bukan dari narasi yang sekarang (jalankan tools/video/suara.mjs)');
  const n = D.bab.flatMap((b) => b.adegan.flatMap((a) => a.kata)).length; if (D.waktu?.length !== n) X(`waktu ${D.waktu?.length}, kalimat ${n}`); else if (D.waktu.some(([t, d], i) => d < .25 || (i && t < D.waktu[i - 1][0] + D.waktu[i - 1][1]))) X('urutan waktu kacau');
  const mp3 = path.join(ROOT, `suara-video/${k}.mp3`), z = fs.existsSync(mp3) ? fs.statSync(mp3).size : 0; if (Math.abs(z * 8 / 32000 - D.durasi) > 3) X(`rekaman ${Math.round(z / 1024)} kB tidak cocok dengan ${D.durasi} detik`);
}
for (const k in E) if (!berkas.includes(k)) masalah.push(`${k}: terdaftar tetapi naskahnya tidak ada`);
const judul = new Map(); for (const k of berkas) { const j = JSON.parse(baca(`data/video/${k}.json`)).judul; if (judul.has(j)) masalah.push(`${k}: judul sama dengan ${judul.get(j)}`); judul.set(j, k); }
assert.equal(ucapkan('Rp 1.500, 7,5 kW, 25%, pukul 18.30, SCADA PLN.'), 'Seribu lima ratus rupiah, tujuh koma lima kilowatt, dua puluh lima persen, pukul delapan belas lewat tiga puluh, skada pe el en.');
console.log(masalah.slice(0, 40).join('\n')); assert.equal(masalah.length, 0, `${masalah.length} masalah data video`); console.log(`PASS data: ${berkas.length} video bersuara`);

const URL_ = process.env.ESA_URL; if (!URL_) { console.log('LEWATI browser: setel ESA_URL'); process.exit(0); }
let chromium, devices; try { ({ chromium, devices } = await import('/opt/node22/lib/node_modules/playwright/index.mjs')); } catch { ({ chromium, devices } = await import('playwright')); }
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] }), hasil = [], cek = (n, ok, i = '') => hasil.push([n, !!ok, i]);
// Server uji sederhana tidak melayani potongan (Range), padahal Vercel melayani:
// rekaman disajikan dari sini supaya geser posisi teruji seperti di situs.
const srv = http.createServer((q, r) => { const f = path.join(ROOT, 'suara-video', path.basename(new URL(q.url, 'http://x').pathname)), z = fs.statSync(f).size, m = /bytes=(\d+)-(\d*)/.exec(q.headers.range || 'bytes=0-'), a = +m[1], e = m[2] ? +m[2] : z - 1; r.writeHead(206, { 'content-type': 'audio/mpeg', 'accept-ranges': 'bytes', 'content-range': `bytes ${a}-${e}/${z}`, 'content-length': e - a + 1, 'access-control-allow-origin': '*' }); fs.createReadStream(f, { start: a, end: e }).pipe(r); }).listen(0); await new Promise((r) => srv.on('listening', r));
const buka = async (o) => { const x = await sebagaiMember(await b.newContext({ serviceWorkers: 'block', ...o })), p = await x.newPage(), g = []; p.on('pageerror', (e) => g.push(e.message)); p.on('console', (m) => m.type() === 'error' && /adegan gagal/.test(m.text()) && g.push(m.text())); await p.route('**/suara-video/*', (r) => r.fulfill({ status: 302, headers: { location: `http://127.0.0.1:${srv.address().port}/${path.basename(new URL(r.request().url()).pathname)}` } })); await p.route(/fonts\.g(oogleapis|static)\.com|youtube(-nocookie)?\.com|drive\.google\.com/, (r) => r.fulfill({ status: 200, contentType: 'text/css', body: '' })); return { x, p, g }; };
const k = berkas.includes('4F.29') ? '4F.29' : berkas[0], D = JSON.parse(baca(`data/video/${k}.json`));
await Promise.all([
  ...[['laptop', { viewport: { width: 1280, height: 770 } }, ''], ['ponsel', { ...devices['Pixel 7'] }, ''], ['tanpa 3D', { viewport: { width: 1280, height: 770 } }, '&datar=1']].map(async ([nama, o, q]) => {
    const { p, g } = await buka(o); await p.goto(`${URL_}/video.html?kode=${k}${q}`); await p.waitForFunction(() => window.siap, null, { timeout: 30000 });
    const kotak = await p.evaluate(() => { const s = document.querySelector('#panggung').getBoundingClientRect(), b = document.querySelector('#bilah').getBoundingClientRect(); return { masuk: s.left >= -1 && s.right <= innerWidth + 1 && s.bottom <= b.top + 1, bar: b.right <= innerWidth && b.bottom <= innerHeight + 1, gulir: document.documentElement.scrollWidth > innerWidth }; }); cek(`${nama}: panggung dan bilah kendali muat di layar`, kotak.masuk && kotak.bar && !kotak.gulir, JSON.stringify(kotak));
    await p.click('#mulai'); await p.waitForFunction(() => document.body.classList.contains('jalan') && parseFloat(document.querySelector('#geser').value) > 2.9, null, { timeout: 20000 }).catch(() => {}); const t = await p.evaluate(() => ({ v: +document.querySelector('#geser').value, c: document.querySelector('#takarir').textContent })); cek(`${nama}: suara berjalan dan takarir muncul`, t.v > 2.9 && t.c.length > 5, JSON.stringify(t));
    await p.evaluate((d) => { const s = document.querySelector('#geser'); s.value = d; s.dispatchEvent(new Event('input')); }, D.durasi * .6); await p.waitForTimeout(1500); const t2 = await p.evaluate(() => +document.querySelector('#geser').value); cek(`${nama}: posisi bisa digeser`, t2 > D.durasi * .6 && t2 < D.durasi * .6 + 8, String(t2)); await p.click('#putar'); await p.waitForTimeout(150); cek(`${nama}: bisa dijeda`, await p.evaluate(() => !document.body.classList.contains('jalan')));
    await p.click('#teks'); cek(`${nama}: takarir bisa dimatikan`, await p.evaluate(() => !document.querySelector('#takarir').textContent)); cek(`${nama}: tanpa galat`, !g.length, g.join(' | ')); }),
  (async () => { const { x, p, g } = await buka({ viewport: { width: 1366, height: 768 } }); await x.addInitScript(() => { try { localStorage.setItem('esa_logged_in_user', JSON.stringify({ name: 'Uji Video', email: 'uji-video@contoh.id', loggedAt: Date.now(), provider: 'manual' })); localStorage.setItem('esa_data_v1', JSON.stringify({ profile: { name: 'Uji Video', email: 'uji-video@contoh.id' }, modules: {}, levels: {} })); } catch (e) {} });
    await p.goto(URL_, { waitUntil: 'domcontentloaded' }); await p.waitForFunction(() => typeof openModul === 'function'); await p.evaluate(() => new Promise((r) => esaLoadYoutubeMap(r))); const m = await p.evaluate((k) => { const t = esaTempatModul(k); openModul(k, t.track, t.level); return t; }, k); await p.waitForSelector('#video-player-wrap .lockp', { timeout: 8000 }).catch(() => {});
    const kunci = await p.evaluate(() => ({ k: !!document.querySelector('#video-player-wrap .lockp'), bocor: /video\.html/.test(document.querySelector('#view-modul').innerHTML) })); cek('halaman modul: terkunci seperti video Electra lain', kunci.k && !kunci.bocor, JSON.stringify(kunci));
    await p.evaluate(([k, m]) => { window.esaContentUnlocked = () => true; openModul(k, m.track, m.level); }, [k, m]); await p.waitForSelector('#video-player-wrap iframe[src^="/video.html"]', { timeout: 8000 }).catch(() => {}); cek('halaman modul: pemutar Electra tampil untuk yang punya akses', await p.evaluate((k) => document.querySelector('#video-player-wrap iframe')?.getAttribute('src') === '/video.html?kode=' + k, k)); cek('halaman modul: tanpa galat', !g.length, g.join(' | ')); })(),
]);
await b.close(); srv.close(); for (const [n, ok, i] of hasil) console.log(`${ok ? '✓' : '✗'} ${n}${ok ? '' : ` (${i})`}`); assert(hasil.every((h) => h[1]), 'pemutar video bermasalah'); console.log(`✓ video-electra: ${hasil.length} pemeriksaan lulus`);
