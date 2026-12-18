// Penjaga Handbook Manajer Energi. Dijalankan: node tests/handbook-me.test.mjs
//
// Latar: pemilik platform meminta praktikum Manajer Energi sesuai standar
// (9 unit SKKNI Manajer Energi, Kepmenaker 33/2023) beserta handbook terpisah
// versi Electra, dalam bentuk halaman web dan PDF berbahasa Indonesia. Halaman
// ada di handbook-manajer-energi.html, gambar di handbook/img/me-*.webp, PDF
// dibangun oleh tools/build-handbook-me.cjs ke
// handbook/handbook-manajer-energi-electra.pdf.
//
// Yang dijaga:
//   1. halaman berbahasa Indonesia (lang="id") dan memuat semua bab yang
//      ditautkan dari daftar isi;
//   2. setiap gambar lokal, berkasnya ada, dan punya teks alt bermakna;
//   3. ada tautan ke praktikum manajer-energi.html dan ke PDF;
//   4. kesembilan kode unit SKKNI M.74KME00.001.03–009.03 disebut, rumus sama
//      persis dengan METODE.rumus di mesin praktikum, sumber utama dikutip,
//      angka contoh berlabel ilustratif, dan tanpa janji kelulusan atau
//      sertifikasi;
//   5. PDF ada, berukuran wajar, dan memang PDF;
//   6. bila BASE diberikan (server lokal), halaman tampil di Chromium 1440 dan
//      390 px tanpa galat, tanpa luapan horizontal, gambar termuat, daftar isi
//      terbuka di desktop dan terlipat di ponsel, dan bab aktif tersorot.

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const FILE = path.join(ROOT, 'handbook-manajer-energi.html');
const PDF = path.join(ROOT, 'handbook', 'handbook-manajer-energi-electra.pdf');

// ---------------------------------------------------------------- 1. bab
assert(fs.existsSync(FILE), 'handbook-manajer-energi.html tidak ada');
const html = fs.readFileSync(FILE, 'utf8');
assert.match(html, /<html lang="id">/, 'halaman harus lang="id"');
const BAB = ['cara-pakai', ...Array.from({ length: 12 }, (_, i) => `bab-${i + 1}`), 'glosarium', 'pustaka'];
const toc = (html.match(/<details class="toc"[\s\S]*?<\/details>/) || [''])[0];
assert(toc, 'daftar isi tidak ada');
for (const id of BAB) {
  assert(html.includes(`<section class="bab" id="${id}"`), `bab #${id} tidak ada`);
  assert(toc.includes(`href="#${id}"`), `daftar isi tidak menautkan #${id}`);
}
const tocHref = [...toc.matchAll(/href="#([a-z0-9-]+)"/g)].map(m => m[1]);
assert.equal(tocHref.length, BAB.length, `daftar isi berisi ${tocHref.length} tautan, diharapkan ${BAB.length}`);
for (const id of new Set([...html.matchAll(/href="#([a-z0-9-]+)"/g)].map(m => m[1]))) assert(html.includes(`id="${id}"`), `tautan #${id} tidak punya sasaran`);

// ---------------------------------------------------------------- 2. gambar
const img = [...html.matchAll(/<img[^>]+src="([^"]+)"/g)].map(m => m[1]);
assert(img.length >= 10, `gambar terlalu sedikit (${img.length})`);
for (const src of img) {
  assert(!/^https?:/.test(src), `gambar harus lokal: ${src}`);
  assert(/^handbook\/img\/me-[a-z-]+\.webp$/.test(src), `gambar harus di handbook/img/me-*.webp: ${src}`);
}
for (const m of html.matchAll(/<img([^>]+)>/g)) assert(/\salt="[^"]{8,}"/.test(m[1]), `gambar tanpa alt bermakna: ${m[0].slice(0, 80)}`);
const hilang = img.filter(src => !fs.existsSync(path.join(ROOT, src)));
assert.deepEqual(hilang, [], `gambar belum dibangun (node tools/build-handbook-me.cjs --shots): ${hilang.join(', ')}`);

// ---------------------------------------------------------------- 3. tautan
for (const href of ['manajer-energi.html', 'handbook/handbook-manajer-energi-electra.pdf']) {
  assert(html.includes(`href="${href}"`), `tautan ke ${href} tidak ada`);
}

// ---------------------------------------------------------------- 4. isi dan atribusi
for (let n = 1; n <= 9; n++) {
  const kode = `M.74KME00.00${n}.03`;
  assert(html.includes(kode), `kode unit ${kode} tidak disebut`);
}
const M = require(path.join(ROOT, 'manajer-energi-engine.js'));
for (const u of M.UNIT) for (const el of u.elemen) assert(html.includes(el), `elemen unit ${u.kode} tidak tercantum: ${el}`);
for (const [nama, rumus] of M.METODE.rumus) assert(html.includes(rumus), `rumus ${nama} di handbook berbeda dengan mesin praktikum: ${rumus}`);
const SUMBER = [
  [/Keputusan Menteri Ketenagakerjaan Nomor 33 Tahun 2023|Kepmenaker 33\/2023/, 'Kepmenaker 33/2023'],
  [/PP 33\/2023|Peraturan Pemerintah Nomor 33 Tahun 2023/, 'PP 33/2023'],
  [/Permen ESDM 8\/2025|Peraturan Menteri Energi dan Sumber Daya Mineral Nomor 8 Tahun 2025/, 'Permen ESDM 8/2025'],
  [/ISO 50001:2018/, 'ISO 50001:2018'],
  [/ISO 50006:2023/, 'ISO 50006:2023'],
  [/ISO 50015:2014/, 'ISO 50015:2014'],
  [/IPMVP/, 'EVO IPMVP'],
  [/ASHRAE Guideline 14/, 'ASHRAE Guideline 14'],
  [/PP 40\/2025/, 'PP 40/2025'],
];
for (const [re, nama] of SUMBER) assert(re.test(html), `sumber ${nama} tidak dikutip`);
for (const s of ['6.000 TOE', '4.000 TOE', '500 TOE', '30 Juni', '11,63']) assert(html.includes(s), `angka regulasi "${s}" tidak ada`);
const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
assert.equal(title, 'Handbook Manajer Energi: Sistem Manajemen Energi sesuai SKKNI | Electra Skill Academy');
assert(!/ESDM|BNSP|LSP/.test(title), `judul tidak boleh memakai merek instansi: ${title}`);
assert(/tidak berafiliasi/.test(html), 'pernyataan tidak berafiliasi tidak ada');
assert(/ilustratif/.test(html), 'angka contoh harus diberi label ilustratif');
assert(/tidak menggantikan uji kompetensi/.test(html), 'penafian uji kompetensi tidak ada');
assert(/bukan dokumen sertifikasi/.test(html), 'penafian sertifikasi tidak ada');
const JANJI = /(menjamin|dijamin|pasti)\s+lulus|sertifikat resmi|(langsung|otomatis)\s+(lulus|bersertifikat|mendapat sertifikat)|garansi lulus/i;
assert(!JANJI.test(html), `tidak boleh menjanjikan kelulusan atau sertifikasi: ${(html.match(JANJI) || [])[0]}`);
assert(!/<script[^>]+src=/.test(html), 'halaman harus mandiri tanpa skrip eksternal');

// ---------------------------------------------------------------- 5. PDF
assert(fs.existsSync(PDF), 'PDF belum dibangun: node tools/build-handbook-me.cjs');
const st = fs.statSync(PDF);
assert(st.size > 50 * 1024, `PDF terlalu kecil (${st.size} B)`);
assert(st.size < 10 * 1024 * 1024, `PDF terlalu besar (${Math.round(st.size / 1024)} KB)`);
const kepala = Buffer.alloc(5);
const fd = fs.openSync(PDF, 'r'); fs.readSync(fd, kepala, 0, 5, 0); fs.closeSync(fd);
assert.equal(kepala.toString('latin1'), '%PDF-', 'berkas PDF tidak diawali %PDF');

// ---------------------------------------------------------------- 6. peramban
const BASE = (process.env.BASE || process.env.ESA_URL || '').replace(/\/$/, '');
if (BASE) {
  let chromium;
  try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require('/opt/node-tools/node_modules/playwright')); }
  const b = await chromium.launch();
  for (const w of [1440, 390]) {
    const pg = await b.newPage({ viewport: { width: w, height: 860 } });
    const errs = [];
    pg.on('pageerror', e => errs.push(e.message));
    await pg.goto(BASE + '/handbook-manajer-energi.html', { waitUntil: 'load' });
    const luap = await pg.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    assert(luap <= 0, `${w}px: luapan horizontal ${luap}px`);
    await pg.evaluate(async () => {
      document.querySelectorAll('img[loading="lazy"]').forEach(i => i.removeAttribute('loading'));
      await Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; })));
    });
    const rusak = await pg.evaluate(() => [...document.images].filter(i => i.naturalWidth === 0).map(i => i.getAttribute('src')));
    assert.deepEqual(rusak, [], `${w}px: gambar gagal dimuat`);
    const tocBuka = await pg.evaluate(() => document.getElementById('toc').open);
    assert.equal(tocBuka, w >= 1024, `${w}px: daftar isi harus ${w >= 1024 ? 'terbuka' : 'terlipat'}`);
    await pg.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; document.getElementById('bab-5').scrollIntoView(); });
    await pg.waitForTimeout(150);
    const aktif = await pg.evaluate(() => (document.querySelector('.toc a.on') || {}).hash);
    assert.equal(aktif, '#bab-5', `${w}px: bab aktif di daftar isi salah (${aktif})`);
    assert.deepEqual(errs, [], `${w}px: galat halaman`);
    await pg.close();
  }
  await b.close();
  console.log('✓ handbook-me: peramban 1440/390 px tanpa galat, tanpa luapan, gambar termuat');
}
console.log(`✓ handbook-me: ${BAB.length} bab, ${img.length} gambar, 9 unit SKKNI, ${M.METODE.rumus.length} rumus sama dengan mesin, PDF ${Math.round(st.size / 1024)} KB`);
