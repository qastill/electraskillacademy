// Penjaga Lab Biaya Hidrogen Hijau (Hydrogen Academy). Dijalankan:
//   node tests/lcoh-hidrogen.test.mjs
//   BASE=http://127.0.0.1:8080 node tests/lcoh-hidrogen.test.mjs   (ikut uji browser)
//
// Latar: pemilik platform meminta latihan hitung nyata seperti kursus energi
// terbarukan internasional (contohnya lab LCOH hidrogen). Lab ini menghitung
// LCOH dari PLTS + elektroliser per jam selama umur proyek (lcoh-engine.js),
// memakai profil PLTS dari pv-bess-engine.js.
//
// Yang dijaga:
//   1. angka bawaan diberi label angka contoh dan teknologi PEM/alkaline lengkap;
//   2. neraca energi per jam: PLTS = dipakai + terbuang, tidak ada daya di atas
//      kapasitas, di bawah beban minimum elektroliser berhenti (mode tanpa jaringan);
//   3. LCOH = jumlah komponen per kg, dan sama dengan hitungan tangan untuk kasus
//      tanpa degradasi dengan profil datar;
//   4. arah pengaruh: CAPEX naik → LCOH naik; WACC naik → LCOH naik; jaringan
//      penuh → faktor kapasitas 1 dan emisi = kWh/kg × faktor emisi;
//   5. sapuan rasio punya titik termurah di tengah, sensitivitas terurut;
//   6. pemeriksa latihan memakai toleransi relatif;
//   7. pendaftaran: simulator S14 ber-embed, berpanduan, ada di peran Engineer
//      dan Ahli Ekonomi Hidrogen, panduan menyebut istilah yang ada di halaman;
//   8. bila BASE/ESA_URL diberikan: halaman dibuka di 1366 dan 390 px, semua tab,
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
const E = require(path.join(ROOT, 'lcoh-engine.js'));
const PV = require(path.join(ROOT, 'pv-bess-engine.js'));
let jumlah = 0;
const cek = (kondisi, pesan) => { assert(kondisi, pesan); jumlah++; };
const dekat = (a, b, tol, pesan) => cek(Math.abs(a - b) <= tol, `${pesan}: ${a} ≠ ${b}`);

// 1. angka bawaan dan teknologi
const html = baca('lcoh-hidrogen.html');
cek(/angka contoh/i.test(html), 'halaman menyebut angka contoh');
cek(/bukan data resmi/i.test(html), 'halaman menegaskan bukan data resmi');
for (const k of ['pem', 'alk']) for (const f of ['kwhKg', 'bebanMin', 'umurStack', 'degradasi', 'gantiStack', 'capex', 'om']) cek(Number.isFinite(E.TEKNOLOGI[k][f]), `teknologi ${k}.${f}`);
cek(E.TEKNOLOGI.pem.bebanMin < E.TEKNOLOGI.alk.bebanMin, 'beban minimum PEM lebih rendah dari alkaline');
cek(E.lengkapi({ kwhKg: 20 }).kwhKg >= E.HHV_KWH_KG, 'konsumsi energi tidak boleh di bawah HHV');

// 2. neraca energi per jam
const pv1 = E.profilPV(E.BAWAAN, PV);
cek(pv1.length === 8760, 'profil PLTS 8.760 jam');
dekat(pv1.reduce((a, b) => a + b, 0), E.BAWAAN.yieldPV, E.BAWAAN.yieldPV * 0.02, 'energi profil 1 kWp = hasil spesifik');
const p = E.lengkapi({});
const t = E.setahun(p, pv1, 1, 1);
dekat(t.ePV + t.buang, t.pvTotal, 1e-6 * t.pvTotal, 'PLTS = dipakai + terbuang');
cek(t.eGrid === 0, 'tanpa jaringan: listrik jaringan nol');
cek(t.cf > 0.2 && t.cf < 0.45, 'faktor kapasitas PLTS saja di kisaran 20–45%: ' + t.cf);
// beban minimum: dengan beban minimum 100% hanya jam PLTS ≥ kapasitas yang jalan
const penuhSaja = E.setahun(E.lengkapi({ bebanMin: 100 }), pv1, 1, 1);
const jamCukup = pv1.filter((v) => v * p.pvKwp >= p.mw * 1000).length;
cek(penuhSaja.jamOp === jamCukup, `beban minimum 100%: jam operasi ${penuhSaja.jamOp} = jam PLTS ≥ kapasitas ${jamCukup}`);

// 3. LCOH = jumlah komponen; hitung tangan dengan profil datar
const h = E.hitung({}, pv1);
dekat(Object.values(h.bagian).reduce((a, b) => a + b, 0), h.lcohUsd, 1e-9, 'jumlah komponen = LCOH');
dekat(h.lcohRp, h.lcohUsd * E.BAWAAN.kurs, 1e-6, 'LCOH rupiah = USD × kurs');
cek(h.lcohUsd > 3 && h.lcohUsd < 15, 'LCOH contoh di kisaran wajar: ' + h.lcohUsd);
{
  const datar = new Array(8760).fill(1); // 1 kW per kWp sepanjang tahun
  const q = { pvKwp: 1000, mw: 1, kwhKg: 50, kompresi: 0, degradasi: 0, degradasiPV: 0, bebanMin: 0, capexElz: 1000, capexPV: 0, omElz: 0, omPV: 0,
    airLKg: 0, lainPersen: 0, wacc: 10, umur: 10, umurStack: 1e9, kurs: 10000 };
  const r = E.hitung(q, datar);
  const kg = 1000 * 8760 / 50;
  const crf = 0.1 / (1 - Math.pow(1.1, -10));
  dekat(r.lcohUsd, 1000 * 1000 * crf / kg, 1e-9, 'LCOH tangan = CAPEX × CRF / produksi');
  dekat(r.cf1, 1, 1e-12, 'profil datar: faktor kapasitas 1');
}

// 4. arah pengaruh
cek(E.hitung({ capexElz: 1800 }, pv1).lcohUsd > h.lcohUsd, 'CAPEX elektroliser naik → LCOH naik');
cek(E.hitung({ wacc: 12 }, pv1).lcohUsd > h.lcohUsd, 'WACC naik → LCOH naik');
const g = E.hitung({ jaringan: 'penuh' }, pv1);
dekat(g.cf1, 1, 1e-9, 'jaringan penuh: faktor kapasitas 1');
cek(!g.lolosEmisi && g.emisi > E.BAWAAN.ambangEmisi, 'jaringan penuh melewati ambang emisi');
const m = E.hitung({ jaringan: 'minimum' }, pv1);
cek(m.cf1 > h.cf1 && m.emisi > 0 && m.emisi < g.emisi, 'jaringan beban minimum di antara tanpa dan penuh');
cek(h.emisi === 0 && h.lolosEmisi, 'PLTS saja: emisi nol');
cek(h.gantiStack.length >= 1 && g.gantiStack.length > h.gantiStack.length, 'operasi lebih lama → ganti stack lebih sering');

// 5. sapuan rasio dan sensitivitas
const s = E.sapuRasio({}, pv1);
const i = s.titik.indexOf(s.terbaik);
cek(i > 0 && i < s.titik.length - 1, 'rasio termurah ada di tengah sapuan: ' + s.terbaik.rasio);
cek(s.titik[0].buang < s.titik[s.titik.length - 1].buang, 'rasio besar → lebih banyak listrik terbuang');
const se = E.sensitivitas({}, pv1, null, 20);
for (let k = 1; k < se.baris.length; k++) cek(se.baris[k - 1].rentang >= se.baris[k].rentang, 'sensitivitas terurut menurun');
cek(!se.baris.some((b) => b.k === 'tarif'), 'tanpa jaringan: tarif tidak berpengaruh');

// 6. pemeriksa latihan
cek(E.periksa('137,3', 137.29) && E.periksa('134', 137.29) && !E.periksa('130', 137.29), 'toleransi 3%');
cek(!E.periksa('', 10) && !E.periksa('abc', 10), 'jawaban kosong atau bukan angka ditolak');

// 7. pendaftaran
const idx = baca('index.html');
cek(/id: 'lcoh-hidrogen', jalur: 'S14'[^\n]*embed: 'lcoh-hidrogen\.html'/.test(idx), 'simulator S14 ber-embed');
cek(/'lcoh-hidrogen'/.test(baca('academy-labs.js')), 'lab berpanduan');
const panduan = baca('data/lab-panduan.js');
cek(/'lcoh-hidrogen': \{/.test(panduan), 'panduan lab ada');
const kp = baca('data/kurikulum-peran.js');
cek(/"Engineer Hidrogen"[\s\S]{0,200}"lcoh-hidrogen"/.test(kp), 'peran Engineer Hidrogen memakai lab ini');
cek(/"Ahli Ekonomi Hidrogen"[\s\S]{0,200}"lcoh-hidrogen"/.test(kp), 'peran Ahli Ekonomi Hidrogen memakai lab ini');
// Panduan berikutnya di berkas adalah 'bess-jaringan'; potong di sana agar
// istilah lab lain tidak ikut diperiksa di halaman ini.
const blok = panduan.slice(panduan.indexOf("'lcoh-hidrogen': {"), panduan.indexOf("'bess-jaringan': {"));
const teksHalaman = html + baca('lcoh-engine.js');
for (const [, istilah] of blok.matchAll(/"([^"]+)"/g)) cek(teksHalaman.includes(istilah), 'istilah panduan ada di halaman: ' + istilah);
cek(/lcoh-hidrogen\.test\.mjs/.test(baca('tests/README.md')), 'tes tercatat di tests/README.md');

// 8. browser
const BASE = process.env.BASE || process.env.ESA_URL;
if (!BASE) {
  console.log(`lcoh-hidrogen: ${jumlah} pemeriksaan lulus (LEWATI browser: setel BASE=http://127.0.0.1:8080)`);
} else {
  const { chromium } = await import(process.env.PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright/index.mjs');
  const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
  const galat = [];
  for (const lebar of [1366, 390]) {
    const ctx = await sebagaiMember(await b.newContext({ viewport: { width: lebar, height: 860 } }));
    const pg = await ctx.newPage();
    pg.on('pageerror', (e) => galat.push(`${lebar}: ${e.message}`));
    pg.on('console', (m) => { if (m.type() === 'error' && !/fonts\.(googleapis|gstatic)/.test(m.text())) galat.push(`${lebar}: ${m.text()}`); });
    await pg.goto(BASE + '/lcoh-hidrogen.html'); await pg.waitForTimeout(400);
    for (const tab of ['hitung', 'rasio', 'latihan', 'metode', 'beranda']) {
      await pg.click(`.nav button[data-buka=${tab}]`); await pg.waitForTimeout(250);
      const lebarIsi = await pg.evaluate(() => document.documentElement.scrollWidth);
      cek(lebarIsi <= lebar, `${lebar} px tab ${tab}: tanpa luapan horizontal (${lebarIsi})`);
    }
    await pg.click('.nav button[data-buka=hitung]');
    const lcoh = await pg.textContent('#ubin .tile.utama .v');
    cek(/Rp [\d.]+\/kg/.test(lcoh), 'ubin LCOH tampil: ' + lcoh);
    await pg.click('.nav button[data-buka=rasio]'); await pg.waitForTimeout(300);
    cek(await pg.locator('#tornado .t-nama').count() >= 5, 'tornado sensitivitas tampil');
    await pg.click('.nav button[data-buka=latihan]');
    await pg.fill('#jawab-0', String(Math.round(h.lcohRp / 1000)));
    await pg.click('[data-periksa="0"]');
    cek(/^Benar/.test(await pg.textContent('#hasil-0')), 'latihan 1 dijawab benar');
    cek((await pg.textContent('#skor')).trim() === '1/4', 'skor latihan 1/4');
    await ctx.close();
  }
  await b.close();
  assert(galat.length === 0, 'galat di halaman:\n' + galat.join('\n'));
  console.log(`lcoh-hidrogen: ${jumlah} pemeriksaan lulus (termasuk browser 1366 dan 390 px)`);
}
