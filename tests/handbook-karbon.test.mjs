// Penjaga Handbook Karbon Gedung. Dijalankan: node tests/handbook-karbon.test.mjs
//
// Latar: pemilik platform meminta handbook versi Electra Academy untuk dua
// praktikum (Audit Energi Gedung dan MRV Karbon Gedung), dalam bentuk halaman
// web dan PDF, berbahasa Indonesia, mudah dipakai. Halaman ada di
// handbook-karbon-gedung.html, gambar di handbook/img/, PDF dibangun oleh
// tools/build-handbook.cjs ke handbook/handbook-karbon-gedung-electra.pdf.
//
// Yang dijaga:
//   1. halaman berbahasa Indonesia (lang="id") dan memuat semua bab yang
//      ditautkan dari daftar isi;
//   2. setiap gambar menunjuk berkas yang ada;
//   3. ada tautan ke kedua praktikum dan ke PDF;
//   4. atribusi sumber tercantum, tanpa merek BEAT/GGGI di judul halaman, dan
//      tanpa janji sertifikasi;
//   5. PDF ada, berukuran wajar, dan memang PDF;
//   6. bila BASE diberikan (server lokal), halaman tampil tanpa galat dan tanpa
//      luapan horizontal di 390 px, dan daftar isi menandai bab aktif.

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const FILE = path.join(ROOT, 'handbook-karbon-gedung.html');
const PDF = path.join(ROOT, 'handbook', 'handbook-karbon-gedung-electra.pdf');

// ---------------------------------------------------------------- 1. bab
assert(fs.existsSync(FILE), 'handbook-karbon-gedung.html tidak ada');
const html = fs.readFileSync(FILE, 'utf8');
assert.match(html, /<html lang="id">/, 'halaman harus lang="id"');
const BAB = ['cara-pakai', 'bab-1', 'bab-2', 'bab-3', 'bab-4', 'bab-5', 'bab-6', 'bab-7', 'bab-8', 'glosarium', 'pustaka'];
for (const id of BAB) {
  assert(html.includes(`id="${id}"`), `bab #${id} tidak ada`);
  assert(html.includes(`href="#${id}"`), `daftar isi tidak menautkan #${id}`);
}
const tocHref = [...html.matchAll(/href="#([a-z0-9-]+)"/g)].map(m => m[1]);
for (const id of new Set(tocHref)) assert(html.includes(`id="${id}"`), `tautan #${id} tidak punya sasaran`);

// ---------------------------------------------------------------- 2. gambar
const img = [...html.matchAll(/<img[^>]+src="([^"]+)"/g)].map(m => m[1]);
assert(img.length >= 10, `gambar terlalu sedikit (${img.length})`);
for (const src of img) {
  assert(!/^https?:/.test(src), `gambar harus lokal: ${src}`);
  assert(fs.existsSync(path.join(ROOT, src)), `gambar tidak ada: ${src}`);
}
for (const m of html.matchAll(/<img([^>]+)>/g)) assert(/\salt="[^"]{8,}"/.test(m[1]), `gambar tanpa alt bermakna: ${m[0].slice(0, 80)}`);

// ---------------------------------------------------------------- 3. tautan
for (const href of ['audit-gedung.html', 'mrv-gedung.html', 'handbook/handbook-karbon-gedung-electra.pdf']) {
  assert(html.includes(`href="${href}"`), `tautan ke ${href} tidak ada`);
}
assert(fs.existsSync(path.join(ROOT, 'audit-gedung.html')), 'audit-gedung.html tidak ada');

// ---------------------------------------------------------------- 4. atribusi
const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
assert(title, 'judul halaman kosong');
assert(!/BEAT|GGGI/i.test(title), `judul tidak boleh memakai merek BEAT/GGGI: ${title}`);
assert(/BEAT Handbook Part 1 \(GGGI, Okt 2026\)/.test(html), 'atribusi BEAT Handbook Part 1 tidak ada');
assert(/ALCBT MRV Tool/.test(html) && /HEAT GmbH/.test(html), 'atribusi ALCBT MRV Tool tidak ada');
assert(/Apache-2\.0/.test(html), 'lisensi Apache-2.0 BEAT tidak disebut');
assert(/tidak berafiliasi/.test(html), 'pernyataan tidak berafiliasi tidak ada');
assert(/ilustratif/.test(html), 'angka contoh harus diberi label ilustratif');
assert(!/(dijamin|menjamin|langsung|otomatis)\s+(lulus\s+)?(sertifikasi|bersertifikat)/i.test(html), 'tidak boleh menjanjikan sertifikasi');
assert(/bukan dokumen sertifikasi|tidak sama dengan sertifikasi/.test(html), 'penafian sertifikasi tidak ada');
assert(!/<script[^>]+src=/.test(html), 'halaman harus mandiri tanpa skrip eksternal');

// ---------------------------------------------------------------- 5. PDF
assert(fs.existsSync(PDF), 'PDF belum dibangun: node tools/build-handbook.cjs');
const st = fs.statSync(PDF);
assert(st.size > 50 * 1024, `PDF terlalu kecil (${st.size} B)`);
assert(st.size < 8 * 1024 * 1024, `PDF terlalu besar (${Math.round(st.size / 1024)} KB)`);
const kepala = Buffer.alloc(5);
const fd = fs.openSync(PDF, 'r'); fs.readSync(fd, kepala, 0, 5, 0); fs.closeSync(fd);
assert.equal(kepala.toString('latin1'), '%PDF-', 'berkas PDF tidak diawali %PDF');

// ---------------------------------------------------------------- 6. peramban
const BASE = process.env.BASE || process.env.ESA_URL || '';
if (BASE) {
  let chromium;
  try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require('/opt/node-tools/node_modules/playwright')); }
  const b = await chromium.launch();
  for (const w of [1440, 390]) {
    const pg = await b.newPage({ viewport: { width: w, height: 860 } });
    const errs = [];
    pg.on('pageerror', e => errs.push(e.message));
    await pg.goto(BASE + '/handbook-karbon-gedung.html', { waitUntil: 'load' });
    const luap = await pg.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    assert(luap <= 0, `${w}px: luapan horizontal ${luap}px`);
    const rusak = await pg.evaluate(() => [...document.images].filter(i => i.complete && i.naturalWidth === 0).map(i => i.src));
    assert.deepEqual(rusak, [], `${w}px: gambar gagal dimuat`);
    const tocBuka = await pg.evaluate(() => document.getElementById('toc').open);
    assert.equal(tocBuka, w >= 1024, `${w}px: daftar isi harus ${w >= 1024 ? 'terbuka' : 'terlipat'}`);
    await pg.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; document.getElementById('bab-3').scrollIntoView(); });
    await pg.waitForTimeout(150);
    const aktif = await pg.evaluate(() => (document.querySelector('.toc a.on') || {}).hash);
    assert.equal(aktif, '#bab-3', `${w}px: bab aktif di daftar isi salah (${aktif})`);
    assert.deepEqual(errs, [], `${w}px: galat halaman`);
    await pg.close();
  }
  await b.close();
  console.log('✓ handbook-karbon: peramban 1440/390 px tanpa galat dan tanpa luapan');
}
console.log(`✓ handbook-karbon: ${BAB.length} bab, ${img.length} gambar, tautan praktikum dan PDF (${Math.round(st.size / 1024)} KB), atribusi`);
