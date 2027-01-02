// Penjaga Lab Aliran Daya (Power System Studies Academy). Dijalankan:
//   node tests/aliran-daya.test.mjs
//   BASE=http://127.0.0.1:8080 node tests/aliran-daya.test.mjs   (ikut uji browser)
//
// Latar: pemilik platform meminta studi aliran daya versi Indonesia di
// praktikum Power System Studies. Lab ini menyelesaikan aliran daya dengan
// Newton-Raphson polar, Gauss-Seidel, dan aliran daya DC (aliran-daya-engine.js).
//
// Yang dijaga:
//   1. halaman berbahasa Indonesia, memberi label angka contoh, tanpa skrip/fon
//      dari luar, tanpa merek lembaga atau perusahaan listrik;
//   2. WSCC 9 bus sama dengan nilai terbitan (|V| ±0,001 pu, sudut ±0,1°);
//   3. IEEE 14 bus sama dengan solusi standar (bus 14 ≈ 1,036∠−16,03°, slack ≈ 232,4 MW);
//   4. kasus 3 bus buku teks (V2 = 0,9717∠−2,696°, slack 218,4 + j140,9);
//   5. Gauss-Seidel memberi solusi yang sama dengan Newton-Raphson, dengan lebih
//      banyak iterasi; neraca daya dan rugi cabang konsisten;
//   6. batas Q: bus PV yang menembus Qmax berubah menjadi PQ dengan Qg = Qmax
//      (NR dan GS sepakat); tap trafo dan kapasitor menaikkan tegangan;
//   7. aliran daya DC dekat dengan sudut AC; validasi data menolak kasus rusak;
//   8. pendaftaran (bila sudah dipasang induk): simulator S20 ber-embed,
//      berpanduan, istilah panduan ada di halaman;
//   9. bila BASE/ESA_URL diberikan: halaman dibuka di 1366 dan 390 px, semua tab,
//      latihan pertama bisa dijawab benar, suntingan tabel menghitung ulang,
//      tanpa galat dan tanpa luapan horizontal.

import { sebagaiMember } from './bantu-akses.mjs';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const baca = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const E = require(path.join(ROOT, 'aliran-daya-engine.js'));
let jumlah = 0;
const cek = (kondisi, pesan) => { assert(kondisi, pesan); jumlah++; };
const dekat = (a, b, tol, pesan) => cek(Math.abs(a - b) <= tol, `${pesan}: ${a} ≠ ${b}`);
const salin = (o) => JSON.parse(JSON.stringify(o));

// 1. halaman
const html = baca('aliran-daya.html');
cek(/<html lang="id">/.test(html), 'halaman berbahasa Indonesia');
cek(/angka contoh/i.test(html), 'halaman menyebut angka contoh');
cek(!/<script[^>]+src="(https?:)?\/\//.test(html) && !/<link[^>]+href="https?:\/\/(?!schema)/.test(html), 'tanpa skrip, fon, atau stylesheet dari luar');
cek(!/\b(PLN|ESDM|BNSP)\b/.test(html + baca('aliran-daya-engine.js')), 'tanpa merek lembaga atau perusahaan listrik');
cek(!/adjiebrotots/i.test(html + baca('aliran-daya-engine.js')), 'tidak menyebut atau meniru situs rujukan');
cek(/aliran-daya-engine\.js/.test(html), 'halaman memuat mesin hitung');

// 2. WSCC 9 bus — nilai terbitan
const w9 = E.hitung(E.KASUS.wscc9);
cek(w9.ok && w9.konvergen, 'WSCC 9 bus konvergen');
const TERBIT9 = [[1.04, 0], [1.025, 9.28], [1.025, 4.66], [1.0258, -2.22], [0.9956, -3.99], [1.0127, -3.69], [1.0258, 3.72], [1.0159, 0.73], [1.0324, 1.97]];
TERBIT9.forEach(([v, s], i) => { dekat(w9.bus[i].V, v, 0.001, `9 bus |V| bus ${i + 1}`); dekat(w9.bus[i].sudut, s, 0.1, `9 bus sudut bus ${i + 1}`); });
dekat(w9.slack.Pg, 71.64, 0.05, '9 bus P slack'); dekat(w9.slack.Qg, 27.05, 0.1, '9 bus Q slack');
dekat(w9.bus[1].Qg, 6.65, 0.1, '9 bus Q gen 2'); dekat(w9.bus[2].Qg, -10.86, 0.1, '9 bus Q gen 3');
dekat(w9.total.rugiP, 4.641, 0.005, '9 bus rugi total');
cek(w9.iterasi <= 5, 'NR 9 bus konvergen dalam ≤ 5 iterasi: ' + w9.iterasi);

// 3. IEEE 14 bus — solusi standar
const i14 = E.hitung(E.KASUS.ieee14);
cek(i14.ok && i14.konvergen, 'IEEE 14 bus konvergen');
const STD14 = [[1.06, 0], [1.045, -4.98], [1.01, -12.72], [1.018, -10.31], [1.02, -8.77], [1.07, -14.22], [1.062, -13.36], [1.09, -13.36], [1.056, -14.94], [1.051, -15.10], [1.057, -14.79], [1.055, -15.08], [1.05, -15.16], [1.036, -16.03]];
STD14.forEach(([v, s], i) => { dekat(i14.bus[i].V, v, 0.001, `14 bus |V| bus ${i + 1}`); dekat(i14.bus[i].sudut, s, 0.1, `14 bus sudut bus ${i + 1}`); });
dekat(i14.slack.Pg, 232.4, 0.1, '14 bus P slack');
dekat(i14.total.rugiP, 13.39, 0.02, '14 bus rugi total');
cek(i14.catatan.length === 0, '14 bus: tidak ada bus PV yang menyentuh batas Q');

// 4. 3 bus buku teks
const t3 = E.hitung(E.KASUS.tiga);
dekat(t3.bus[1].V, 0.9717, 0.0001, '3 bus |V2|'); dekat(t3.bus[1].sudut, -2.696, 0.002, '3 bus sudut V2');
dekat(t3.bus[2].sudut, -0.499, 0.002, '3 bus sudut V3');
dekat(t3.slack.Pg, 218.42, 0.02, '3 bus P slack'); dekat(t3.slack.Qg, 140.85, 0.02, '3 bus Q slack'); dekat(t3.bus[2].Qg, 146.18, 0.02, '3 bus Q gen 3');
// Ybus: tanpa shunt, tanpa B, tanpa tap → jumlah tiap baris nol
const Y3 = E.ybus(E.rapikan(E.KASUS.tiga));
for (let i = 0; i < 3; i++) dekat(Y3.G[i].reduce((a, b) => a + b, 0) + Math.abs(Y3.B[i].reduce((a, b) => a + b, 0)), 0, 1e-9, 'jumlah baris Ybus 3 bus');

// 5. GS = NR, neraca daya
for (const kunci of Object.keys(E.KASUS)) {
  const nr = E.hitung(E.KASUS[kunci]), gs = E.hitung(E.KASUS[kunci], { metode: 'gs' });
  cek(nr.ok && nr.konvergen && gs.ok && gs.konvergen, `${kunci}: NR dan GS konvergen`);
  nr.bus.forEach((b, i) => { dekat(gs.bus[i].V, b.V, 1e-3, `${kunci}: |V| GS = NR bus ${b.no}`); dekat(gs.bus[i].sudut, b.sudut, 0.05, `${kunci}: sudut GS = NR bus ${b.no}`); });
  cek(gs.iterasi > nr.iterasi, `${kunci}: GS butuh iterasi lebih banyak (${gs.iterasi} > ${nr.iterasi})`);
  dekat(nr.total.Pg - nr.total.Pd - nr.total.Pshunt, nr.total.rugiP, 1e-4, `${kunci}: Pgen − Pbeban = rugi`);
  dekat(nr.total.Qg - nr.total.Qd + nr.total.Qshunt, nr.total.rugiQ, 1e-4, `${kunci}: Qgen − Qbeban + Qshunt = rugi reaktif`);
  nr.cabang.forEach((c) => dekat(c.Pdari + c.Pke, c.rugiP, 1e-9, `${kunci}: rugi cabang ${c.dari}-${c.ke}`));
  cek(nr.log.length >= 2 && nr.log[nr.log.length - 1].maks < 1e-5, `${kunci}: log iterasi berakhir di bawah toleransi`);
}
// konvergensi kuadratik NR: selisih turun sangat tajam
const lg = w9.log.map((l) => l.maks);
cek(lg[lg.length - 1] < lg[lg.length - 2] * 1e-3, 'NR turun tajam di iterasi terakhir');

// 6. batas Q, tap, kapasitor
{
  const k = salin(E.KASUS.ieee14); k.bus[2].Qmax = 15;
  const r = E.hitung(k), g = E.hitung(k, { metode: 'gs' });
  cek(r.konvergen && r.bus[2].diBatasQ === 'maks' && r.bus[2].tipeAkhir === 'pq', 'bus 3 menembus Qmax → PQ');
  dekat(r.bus[2].Qg, 15, 1e-4, 'Qg bus 3 ditahan di Qmax');
  cek(r.bus[2].V < 1.01 - 1e-3, 'tegangan bus 3 turun dari setelan');
  dekat(g.bus[2].V, r.bus[2].V, 1e-3, 'GS sepakat dengan NR saat batas Q aktif');
  const tanpa = E.hitung(k, { batasQ: false });
  dekat(tanpa.bus[2].V, 1.01, 1e-9, 'tanpa batas Q tegangan PV tetap di setelan');
}
const pulau = E.hitung(E.KASUS.pulau);
cek(pulau.pelanggaranV.map((b) => b.no).join() === '5,7', 'sistem pulau contoh: bus 5 dan 7 di bawah batas');
{
  const k = salin(E.KASUS.pulau); k.cabang[3].tap = 0.95;
  const r = E.hitung(k);
  cek(r.bus[3].V > pulau.bus[3].V + 0.04 && r.bus[4].V > pulau.bus[4].V + 0.04, 'tap 0,95 menaikkan tegangan sisi 20 kV');
  const c = salin(E.KASUS.pulau); c.bus[4].Bs = 3;
  const rc = E.hitung(c);
  cek(rc.bus[4].V > pulau.bus[4].V + 0.02 && rc.total.rugiP < pulau.total.rugiP, 'kapasitor 3 Mvar menaikkan tegangan dan menurunkan rugi');
  dekat(rc.bus[4].Qshunt, 3 * rc.bus[4].V ** 2, 1e-9, 'daya kapasitor = Bs × V²');
}
cek(pulau.cabang.every((c) => Number.isFinite(c.kAdari) && c.kAdari > 0), 'arus kA dihitung dari kV dasar');
dekat(pulau.cabang[4].kAdari, pulau.cabang[4].Idari * 100 / (Math.sqrt(3) * 20), 1e-12, 'I kA = I pu × S dasar ÷ (√3 kV)');

// 7. DC dan validasi
const dc = E.hitungDC(E.KASUS.wscc9);
cek(dc.ok, 'aliran daya DC 9 bus');
w9.bus.forEach((b, i) => dekat(dc.sudut[i], b.sudut, 1.0, `sudut DC dekat AC bus ${b.no}`));
dekat(dc.Pslack, 315 - 163 - 85, 1e-9, 'P slack DC = beban − pembangkit lain (tanpa rugi)');
{
  const k = salin(E.KASUS.tiga); k.bus[0].tipe = 'pq';
  cek(!E.hitung(k).ok && /slack/.test(E.hitung(k).galat[0]), 'tanpa slack ditolak');
  const k2 = salin(E.KASUS.tiga); k2.bus.push({ no: 4, tipe: 'pq', Pd: 1 });
  cek(/tidak terhubung/.test(E.hitung(k2).galat.join(' ')), 'bus terisolasi ditolak');
  const k3 = salin(E.KASUS.tiga); k3.cabang[0].R = 0; k3.cabang[0].X = 0;
  cek(/impedansi/.test(E.hitung(k3).galat.join(' ')), 'impedansi nol ditolak');
}
dekat(E.ohmKePu(4, 20, 100), 1, 1e-12, 'Z dasar 20 kV, 100 MVA = 4 Ω');
cek(E.periksa('0,9717', 0.97168, 0.0005) && !E.periksa('0,98', 0.97168, 0.0005) && !E.periksa('', 1), 'pemeriksa latihan');

// 8. pendaftaran (dipasang induk; lewati bila belum)
const idx = baca('index.html');
if (/id: 'aliran-daya'/.test(idx)) {
  cek(/id: 'aliran-daya', jalur: 'S20'[^\n]*embed: 'aliran-daya\.html'/.test(idx), 'simulator S20 ber-embed');
  cek(/'aliran-daya'/.test(baca('academy-labs.js')), 'lab berpanduan');
  const panduan = baca('data/lab-panduan.js');
  const a = panduan.indexOf("'aliran-daya': {");
  cek(a > 0, 'panduan lab ada');
  const blok = panduan.slice(a, panduan.indexOf('\n},', a));
  for (const [, istilah] of blok.matchAll(/"([^"]+)"/g)) cek(html.includes(istilah), 'istilah panduan ada di halaman: ' + istilah);
} else console.log('aliran-daya: pendaftaran index.html belum dipasang (LEWATI pemeriksaan pendaftaran)');

// 9. browser
const BASE = process.env.BASE || process.env.ESA_URL;
if (!BASE) {
  console.log(`aliran-daya: ${jumlah} pemeriksaan lulus (LEWATI browser: setel BASE=http://127.0.0.1:8080)`);
} else {
  const { chromium } = await import(process.env.PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright/index.mjs');
  const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
  const galat = [];
  for (const lebar of [1366, 390]) {
    const ctx = await sebagaiMember(await b.newContext({ viewport: { width: lebar, height: 860 } }));
    const pg = await ctx.newPage();
    pg.on('pageerror', (e) => galat.push(`${lebar}: ${e.message}`));
    pg.on('console', (m) => { if (m.type() === 'error') galat.push(`${lebar}: ${m.text()}`); });
    await pg.goto(BASE + '/aliran-daya.html'); await pg.waitForTimeout(400);
    for (const tab of ['studi', 'banding', 'latihan', 'metode', 'beranda']) {
      await pg.click(`.nav button[data-buka=${tab}]`); await pg.waitForTimeout(300);
      const lebarIsi = await pg.evaluate(() => document.documentElement.scrollWidth);
      cek(lebarIsi <= lebar, `${lebar} px tab ${tab}: tanpa luapan horizontal (${lebarIsi})`);
    }
    await pg.click('.nav button[data-buka=studi]');
    cek(await pg.locator('#diagram svg line').count() > 10, 'diagram satu garis tergambar');
    cek(/3 iterasi/.test(await pg.textContent('#ubin .tile.utama .v')), 'ubin status menampilkan iterasi');
    await pg.selectOption('#kasus', 'wscc9'); await pg.waitForTimeout(200);
    cek(/1,0258/.test(await pg.textContent('#hasil-bus')), 'tabel tegangan 9 bus tampil');
    // suntingan sel menghitung ulang: beban bus 5 dinaikkan
    const sebelum = await pg.textContent('#ubin');
    await pg.fill('[data-jenis=bus][data-i="4"][data-k=Pd]', '200'); await pg.dispatchEvent('[data-jenis=bus][data-i="4"][data-k=Pd]', 'change'); await pg.waitForTimeout(200);
    cek((await pg.textContent('#ubin')) !== sebelum, 'suntingan tabel menghitung ulang');
    await pg.click('.nav button[data-buka=latihan]');
    await pg.fill('#jawab-0', t3.bus[1].V.toFixed(4).replace('.', ','));
    await pg.click('[data-periksa="0"]');
    cek(/^Benar/.test(await pg.textContent('#hasil-0')), 'latihan 1 dijawab benar');
    cek((await pg.textContent('#skor')).trim() === '1/4', 'skor latihan 1/4');
    await ctx.close();
  }
  await b.close();
  assert(galat.length === 0, 'galat di halaman:\n' + galat.join('\n'));
  console.log(`aliran-daya: ${jumlah} pemeriksaan lulus (termasuk browser 1366 dan 390 px)`);
}
