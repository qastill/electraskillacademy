// Penjaga Lab BESS Layanan Jaringan (Baterai & BESS Academy). Dijalankan:
//   node tests/bess-jaringan.test.mjs
//   BASE=http://127.0.0.1:8080 node tests/bess-jaringan.test.mjs   (ikut uji browser)
//
// Latar: pemilik platform meminta latihan hitung nyata seperti kursus energi
// terbarukan internasional (contohnya BESS untuk layanan jaringan). Lab ini
// memodelkan respons frekuensi sistem pulau dan regulasi frekuensi harian
// (bess-jaringan-engine.js).
//
// Yang dijaga:
//   1. angka bawaan diberi label angka contoh;
//   2. RoCoF awal = f0 × daya hilang / (2 × energi putar) (hitung tangan);
//   3. tanpa baterai, frekuensi akhir mendekati deviasi kuasi-tunak hitung tangan
//      bila cadangan cukup; siang (PLTD lebih sedikit) lebih rawan dari malam;
//   4. baterai menaikkan titik terendah, makin besar makin baik, daya minimum
//      tepat di batas ambang; cadangan kurang → frekuensi tidak pulih;
//   5. regulasi: neraca energi SoC, rugi = masuk − keluar ≥ 0, sinyal berbenih
//      dapat diulang, kapasitas lebih besar → ketahanan lebih lama;
//   6. pendaftaran: simulator S15 ber-embed, berpanduan, peran Ahli BESS Skala
//      Utilitas, istilah panduan ada di halaman;
//   7. bila BASE/ESA_URL diberikan: halaman dibuka di 1366 dan 390 px, semua tab,
//      latihan pertama bisa dijawab benar, tanpa galat dan tanpa luapan horizontal.

import { sebagaiMember } from './bantu-akses.mjs';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const baca = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const E = require(path.join(ROOT, 'bess-jaringan-engine.js'));
let jumlah = 0;
const cek = (kondisi, pesan) => { assert(kondisi, pesan); jumlah++; };
const dekat = (a, b, tol, pesan) => cek(Math.abs(a - b) <= tol, `${pesan}: ${a} ≠ ${b}`);

// 1. label
const html = baca('bess-jaringan.html');
cek(/angka contoh/i.test(html), 'halaman menyebut angka contoh');
cek(/bukan data PLN/i.test(html), 'halaman menegaskan bukan data PLN');

// 2. RoCoF tangan
const malam0 = E.dinamika({ bessMW: 0 });
const a = malam0.a;
dekat(a.hilang, 5 / 6, 1e-12, 'unit lepas membawa beban per unit');
dekat(a.ekin, 2 * 5, 1e-12, 'energi putar = H × kapasitas sisa');
dekat(malam0.rocof, -50 * a.hilang / (2 * a.ekin), 0.01, 'RoCoF awal');

// 3. kuasi-tunak dan siang vs malam
{
  // Δf = −ΔP / (kapSisa/R + beban·D) × f0, bila governor tidak mentok cadangan
  const p = E.lengkapi({ bessMW: 0, unit: 8, durasi: 60 });
  const d = E.dinamika(p);
  const df = -d.a.hilang / (d.a.kapSisa / (p.droop / 100) + p.beban * p.redaman) * p.f0;
  dekat(d.akhir - p.f0, df, 0.01, 'deviasi kuasi-tunak');
}
const siang0 = E.dinamika(Object.assign({ bessMW: 0 }, E.SKENARIO.siang));
cek(siang0.a.ekin < a.ekin && Math.abs(siang0.rocof) > Math.abs(malam0.rocof) && siang0.nadir < malam0.nadir, 'siang lebih rawan dari malam');
cek(malam0.ufls, 'contoh malam tanpa baterai menyentuh ambang pelepasan beban');

// 4. baterai
const n1 = E.dinamika({ bessMW: 0.5 }).nadir, n2 = E.dinamika({ bessMW: 1 }).nadir;
cek(n1 > malam0.nadir && n2 > n1, 'baterai lebih besar → titik terendah lebih tinggi');
const min = E.bessMinimum(E.SKENARIO.siang);
cek(min > 0 && Math.abs(min * 20 - Math.round(min * 20)) < 1e-9, 'daya minimum kelipatan 0,05 MW: ' + min);
cek(E.dinamika(Object.assign({}, E.SKENARIO.siang, { bessMW: min })).nadir >= 49, 'daya minimum memenuhi ambang');
cek(E.dinamika(Object.assign({}, E.SKENARIO.siang, { bessMW: min - 0.05 })).nadir < 49, 'daya minimum dikurangi 0,05 MW tidak memenuhi');
cek(E.dinamika({ bessMW: 0, unit: 8 }).nadir >= 49 && E.bessMinimum({ unit: 8 }) === 0, 'sistem kuat tidak butuh baterai');
const awan = E.dinamika({ bessMW: 0, pv: 3, unit: 3, gangguan: 'awan', turunPV: 100 });
cek(awan.a.hilang > awan.a.cadangan && awan.akhir < 49, 'cadangan kurang → frekuensi tidak pulih');

// 5. regulasi
const sig = E.sinyalFrekuensi({ hari: 2 });
cek(sig.length === 2 * 8640, 'sinyal 10 detik selama 2 hari');
cek(E.sinyalFrekuensi({ hari: 2 })[1234] === sig[1234], 'sinyal berbenih dapat diulang');
const r = E.regulasi({ hari: 2, pulih: false }, sig);
const kap = r.q.bessMWh, eta = Math.sqrt(r.q.rte / 100);
// SoC akhir = SoC awal + (masuk × η − keluar ÷ η) / kapasitas
dekat(r.socAkhir, r.q.socAwal + (r.masukMWh * eta - r.keluarMWh / eta) / kap * 100, 1e-6, 'neraca SoC');
cek(r.rugiMWh >= 0, 'rugi energi tidak negatif');
const r1 = E.regulasi({}), r2 = E.regulasi({ bessMWh: 2 });
cek(r2.menitTahan > r1.menitTahan && r2.siklusHari < r1.siklusHari, 'kapasitas lebih besar → tahan lebih lama, siklus lebih sedikit');
cek(E.regulasi({ bessMWh: 2, pulih: false }).socMin < r2.socMin, 'pemulihan SoC menjaga SoC terendah lebih tinggi');
cek(E.periksa('48,15', 48.147) && !E.periksa('47', 48.147, 0.002), 'pemeriksa latihan');

// 6. pendaftaran
const idx = baca('index.html');
cek(/id: 'bess-jaringan', jalur: 'S15'[^\n]*embed: 'bess-jaringan\.html'/.test(idx), 'simulator S15 ber-embed');
cek(/'bess-jaringan'/.test(baca('academy-labs.js')), 'lab berpanduan');
const panduan = baca('data/lab-panduan.js');
cek(/"Ahli BESS Skala Utilitas"[\s\S]{0,200}"bess-jaringan"/.test(baca('data/kurikulum-peran.js')), 'peran Ahli BESS Skala Utilitas memakai lab ini');
const blok = panduan.slice(panduan.indexOf("'bess-jaringan': {"), panduan.indexOf("'pv-bess': {"));
cek(blok.length > 200, 'panduan lab ada');
for (const [, istilah] of blok.matchAll(/"([^"]+)"/g)) cek(html.includes(istilah), 'istilah panduan ada di halaman: ' + istilah);
cek(/bess-jaringan\.test\.mjs/.test(baca('tests/README.md')), 'tes tercatat di tests/README.md');

// 7. browser
const BASE = process.env.BASE || process.env.ESA_URL;
if (!BASE) {
  console.log(`bess-jaringan: ${jumlah} pemeriksaan lulus (LEWATI browser: setel BASE=http://127.0.0.1:8080)`);
} else {
  const { chromium } = await import(process.env.PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright/index.mjs');
  const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
  const galat = [];
  for (const lebar of [1366, 390]) {
    const ctx = await sebagaiMember(await b.newContext({ viewport: { width: lebar, height: 860 } }));
    const pg = await ctx.newPage();
    pg.on('pageerror', (e) => galat.push(`${lebar}: ${e.message}`));
    pg.on('console', (m) => { if (m.type() === 'error' && !/fonts\.(googleapis|gstatic)/.test(m.text())) galat.push(`${lebar}: ${m.text()}`); });
    await pg.goto(BASE + '/bess-jaringan.html'); await pg.waitForTimeout(400);
    for (const tab of ['frekuensi', 'regulasi', 'latihan', 'metode', 'beranda']) {
      await pg.click(`.nav button[data-buka=${tab}]`); await pg.waitForTimeout(250);
      const lebarIsi = await pg.evaluate(() => document.documentElement.scrollWidth);
      cek(lebarIsi <= lebar, `${lebar} px tab ${tab}: tanpa luapan horizontal (${lebarIsi})`);
    }
    await pg.click('.nav button[data-buka=frekuensi]');
    await pg.click('#cari-min'); await pg.waitForTimeout(200);
    cek(/minimum/.test(await pg.textContent('#status-f')), 'tombol cari daya minimum memberi hasil');
    await pg.click('.nav button[data-buka=latihan]');
    await pg.fill('#jawab-0', malam0.nadir.toFixed(2).replace('.', ','));
    await pg.click('[data-periksa="0"]');
    cek(/^Benar/.test(await pg.textContent('#hasil-0')), 'latihan 1 dijawab benar');
    await ctx.close();
  }
  await b.close();
  assert(galat.length === 0, 'galat di halaman:\n' + galat.join('\n'));
  console.log(`bess-jaringan: ${jumlah} pemeriksaan lulus (termasuk browser 1366 dan 390 px)`);
}
