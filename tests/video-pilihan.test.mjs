// Penjaga video pilihan (data/video-pilihan.js) dan katalog yang hanya berisi
// modul unit kerja.
//   node tests/video-pilihan.test.mjs                                # data
//   ESA_URL=http://127.0.0.1:8080 node tests/video-pilihan.test.mjs  # + browser
//
// Video pilihan adalah video publik YouTube dari kanal lain untuk modul yang
// belum punya video Electra (MODULE_MEDIA, YOUTUBE_MAP, atau video bersuara di
// data/video-electra.js). Yang dijaga:
//   1. data: hanya untuk modul yang tampil dan belum punya video Electra, ID
//      sah, judul asli, keterangan Indonesia, dan kredit kanal terisi;
//   2. tampilan: video itu terbuka tanpa akses berbayar, kanalnya disebut, dan
//      video Electra tetap terkunci seperti biasa;
//   3. modul yang disembunyikan: katalog dan pencarian tepat sebanyak modul
//      peran, tautan lama ke modul fondasi dialihkan ke perannya, dan tautan ke
//      modul tersembunyi memberi keterangan, bukan halaman kosong.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const baca = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const c = vm.createContext({ console });
c.window = c;
for (const f of ['data/app-data.js', 'academy-names.js', 'data/kurikulum-peran.js', 'kurikulum-peran.js', 'data/youtube-map.js', 'data/video-electra.js', 'data/video-pilihan.js']) vm.runInContext(baca(f), c, { filename: f });
if (fs.existsSync(path.join(ROOT, 'data/module-media.js'))) vm.runInContext(baca('data/module-media.js'), c);
const MEDIA = vm.runInContext('typeof MODULE_MEDIA !== "undefined" ? MODULE_MEDIA : {}', c);
const P = c.ESA_VIDEO_PILIHAN;
const tampil = [...new Set(vm.runInContext('Object.values(CURRICULUM).flat().map((m) => m.code)', c))];
const electra = (k) => !!((MEDIA[k] && MEDIA[k].videoUrl) || (c.YOUTUBE_MAP || {})[k] || c.ESA_VIDEO_ELECTRA[k]);

// Tidak ada sumber yang memastikan bahasanya, jadi tidak ditebak di halaman.
const BAHASA_BELUM_PASTI = new Set(['3G.18', '3G.20', '4F.07', '4F.10', '4F.13', '4F.18', '4F.20', '4F.21', '4F.22']);
const kode = Object.keys(P);
const asli = Object.keys(c.ESA_VIDEO_ELECTRA);
assert(kode.length + asli.length >= 460, `video pilihan dan video bersuara Electra terisi (${kode.length} + ${asli.length})`);
for (const [k, v] of Object.entries(P)) {
  assert(tampil.includes(k), `${k}: hanya modul yang tampil`);
  assert(!electra(k), `${k}: sudah punya video Electra, hapus dari video pilihan`);
  assert.match(v.id, /^[\w-]{11}$/, `${k}: ID YouTube`);
  assert(v.t && v.k && v.n, `${k}: judul, keterangan, dan nama kanal`);
  assert.match(v.u, /^https:\/\/www\.youtube\.com\//, `${k}: alamat kanal`);
  assert(['Indonesia', 'Inggris', 'Spanyol'].includes(v.b) || (!v.b && BAHASA_BELUM_PASTI.has(k)), `${k}: bahasa`);
}
// Energy Audit, ISO Management, dan Energy Modeller: videonya milik kanal lain,
// pernah tercatat sebagai video Electra sehingga terkunci dan tanpa kredit.
const kanalLain = tampil.filter((k) => /^[3-6][FY]\./.test(k));
assert(kanalLain.length === 79 && kanalLain.every((k) => P[k] || c.ESA_VIDEO_ELECTRA[k]), 'semua video Energy Audit dan ISO Management terbuka dan berkredit');
assert(!Object.keys(c.YOUTUBE_MAP).some((k) => /^[3-6][FYR]\./.test(k)), 'video kanal lain tidak tercatat sebagai video Electra');
const pakai = {};
for (const v of Object.values(P)) pakai[v.id] = (pakai[v.id] || 0) + 1;
assert(Math.max(...Object.values(pakai)) <= 3, 'satu video tidak dipakai lebih dari tiga modul');
const tanpa = tampil.filter((k) => !electra(k) && !P[k]);
assert(tanpa.length === 0, `semua modul yang tampil punya video (${tanpa.length}): ${tanpa.join(' ')}`);
console.log(`PASS data   : ${kode.length} video pilihan, ${tampil.filter(electra).length} video Electra, ${tanpa.length} modul belum punya video`);

const URL_ = process.env.ESA_URL;
if (!URL_) { console.log('LEWATI browser: setel ESA_URL=http://127.0.0.1:8080'); process.exit(0); }
let chromium;
try { ({ chromium } = await import('/opt/node22/lib/node_modules/playwright/index.mjs')); } catch { ({ chromium } = await import('playwright')); }
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
const hasil = [];
const cek = (nama, ok, info = '') => hasil.push([nama, !!ok, info]);
// Video Electra menggantikan video kanal lain satu per satu, jadi contohnya disimpan
// di tests/contoh-video-luar.json dan dipasang ke halaman. Cara menampilkannya tetap
// diuji karena modul baru mulai dengan video kanal lain.
const LUAR = JSON.parse(baca('tests/contoh-video-luar.json'));
const contoh = '3Q.04';
const { track, level } = c.esaTempatModul(contoh);
const berbayar = tampil.find((k) => electra(k) && !LUAR[k]);
const tB = c.esaTempatModul(berbayar);

await Promise.all([['laptop', { width: 1366, height: 820 }], ['ponsel', { width: 390, height: 844 }]].map(async ([nama, viewport]) => {
  const ctx = await b.newContext({ viewport });
  // Masuk tanpa akses berbayar: halaman modul memang meminta masuk dulu.
  await ctx.addInitScript(() => {
    try {
      const nama = 'Uji Video', email = 'uji-video@contoh.id';
      localStorage.setItem('esa_logged_in_user', JSON.stringify({ name: nama, email, loggedAt: Date.now(), provider: 'manual' }));
      localStorage.setItem('esa_data_v1', JSON.stringify({ profile: { name: nama, email }, modules: {}, levels: {} }));
    } catch (e) { /* bingkai YouTube menolak penyimpanan */ }
  });
  const p = await ctx.newPage();
  const galat = [];
  p.on('pageerror', (e) => galat.push(e.message));
  // Bingkai YouTube tidak perlu dimuat sungguhan; cukup alamatnya yang benar.
  await p.route(/youtube(-nocookie)?\.com|ytimg\.com|drive\.google\.com/, (r) => r.fulfill({ status: 200, contentType: 'text/html', body: '<!doctype html>' }));
  await p.goto(URL_, { waitUntil: 'domcontentloaded' });
  await p.waitForFunction(() => typeof window.openModul === 'function' || typeof openModul === 'function');
  await p.evaluate(() => new Promise((r) => { esaLoadYoutubeMap(r); }));
  await p.evaluate((l) => { for (const k in l) { delete ESA_VIDEO_ELECTRA[k]; ESA_VIDEO_PILIHAN[k] = l[k]; } }, LUAR);
  await p.evaluate(([k, t, l]) => openModul(k, t, l), [contoh, track, level]);
  await p.waitForSelector('.vp-info');
  const v = await p.evaluate(() => ({ src: document.querySelector('#view-modul iframe[src*="youtube"]')?.src || '', teks: document.querySelector('.vp-info').innerText, kanal: document.querySelector('.vp-sumber a').href, lebar: document.documentElement.scrollWidth - innerWidth }));
  cek(`${nama}: video pilihan ${contoh} terbuka tanpa akses berbayar`, v.src.includes(LUAR[contoh].id) && v.src.includes('youtube-nocookie'), v.src);
  cek(`${nama}: kanal pembuat dan statusnya disebut`, v.teks.includes(LUAR[contoh].n) && v.kanal === LUAR[contoh].u && /Bukan video Electra/.test(v.teks), v.teks);
  cek(`${nama}: halaman tidak melebar`, v.lebar <= 1, String(v.lebar));

  // Jalur bermateri: sampul modul menutup pemutar, satu klik langsung memutar.
  for (const k of ['4F.32', '4Y.04', '3R.07', '4F.20']) {
    const t = c.esaTempatModul(k);
    await p.evaluate(([x, a, l]) => openModul(x, a, l), [k, t.track, t.level]);
    await p.waitForFunction((n) => document.querySelector('.vp-sumber a')?.innerText === n, LUAR[k].n);
    if (await p.locator('#video-player-wrap .esa-vid-sampul').count()) await p.click('#video-player-wrap .esa-vid-sampul');
    const m = await p.evaluate(() => ({ src: document.querySelector('#video-player-wrap iframe')?.src || '', teks: document.querySelector('.vp-sumber').innerText }));
    cek(`${nama}: ${k} terbuka tanpa akses berbayar dan menyebut kanalnya`, m.src.includes(LUAR[k].id) && m.teks.includes(LUAR[k].n) && !/undefined/.test(m.teks) && /Bahasa/.test(m.teks) === !!LUAR[k].b, JSON.stringify(m));
  }

  const kunci = await p.evaluate(([k, l]) => esaModuleLocked(k, l), [berbayar, tB.level]);
  cek(`${nama}: video Electra (${berbayar}) tetap terkunci tanpa akses penuh`, kunci === true);

  await p.evaluate(() => openModul('1.18', 'L1', 'L1'));
  await p.waitForTimeout(300);
  const alih = await p.evaluate(() => document.getElementById('modul-breadcrumb').innerText.replace(/\s+/g, ' '));
  cek(`${nama}: tautan lama ke 1.18 dialihkan ke perannya`, /Teknisi Instalasi Bangunan/i.test(alih), alih);
  await p.evaluate(() => openModul('1.02', 'L1', 'L1'));
  await p.waitForTimeout(300);
  const sembunyi = await p.evaluate(() => ({ jejak: document.getElementById('modul-breadcrumb').innerText, teks: /Modul tidak ditampilkan/i.test(document.body.innerText) }));
  cek(`${nama}: tautan ke modul tersembunyi diberi keterangan`, sembunyi.teks && /Teknisi/i.test(sembunyi.jejak), JSON.stringify(sembunyi));

  await p.evaluate(() => openCourses());
  await p.waitForTimeout(500);
  const kat = await p.evaluate(() => { const i = esaCrsBuildIndex(); return { n: i.length, unik: new Set(i.map((x) => x.code)).size, chip: document.getElementById('view-courses')?.innerText.includes('Fondasi') || false }; });
  cek(`${nama}: katalog tepat ${tampil.length} modul tanpa kelompok Fondasi`, kat.n === tampil.length && kat.unik === tampil.length && !kat.chip, JSON.stringify(kat));
  const kolom = await p.evaluate(() => document.querySelector('.crs-search-wrap').getBoundingClientRect().height);
  cek(`${nama}: kolom cari katalog setinggi isinya`, kolom > 30 && kolom < 90, String(kolom));
  const cari = await p.evaluate(() => { esaOpenSearch(); esaRunSearch(''); const t = document.getElementById('esaSearchResults').innerText; esaCloseSearch(); return t; });
  cek(`${nama}: pencarian menghitung ${tampil.length} modul`, cari.includes(`di ${tampil.length} modul`), cari);
  const s2 = await p.evaluate(() => ({ kartu: esaTrackModuleCount('S2'), unik: new Set(CURRICULUM.S2.map((m) => m.code)).size, semua: CURRICULUM.S2.length }));
  cek(`${nama}: modul yang dipakai dua peran dihitung sekali di kartu Academy`, s2.kartu === s2.unik && s2.semua > s2.unik, JSON.stringify(s2));
  const live = await p.evaluate(() => {
    const b = document.body.cloneNode(true);
    b.querySelectorAll('script,style,#view-expert-workshop').forEach((x) => x.remove()); // Expert Workshop = acara terpisah
    return !!document.getElementById('view-liveclass-schedule') || typeof getLiveClassSchedule === 'function'
      || /live ?class/i.test(b.innerHTML.replace(/<!--[\s\S]*?-->/g, '')) || /live ?class/i.test(JSON.stringify(window.FAQ_DATA));
  });
  cek(`${nama}: halaman jadwal Live Class sudah tidak ada`, !live, String(live));
  cek(`${nama}: tanpa galat JavaScript`, !galat.length, galat.slice(0, 2).join(' | '));
}));
await b.close();
for (const [nama, ok, info] of hasil) console.log(`${ok ? '✓' : '✗'} ${nama}${ok ? '' : ` (${info})`}`);
assert(hasil.every((h) => h[1]), 'video pilihan atau katalog bermasalah');
console.log(`✓ video-pilihan: ${hasil.length} pemeriksaan lulus`);
