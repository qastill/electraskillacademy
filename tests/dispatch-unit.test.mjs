// Penjaga Lab Dispatch Ekonomis: economic dispatch dan unit commitment
// (Power System Studies Academy). Dijalankan:
//   node tests/dispatch-unit.test.mjs
//   BASE=http://127.0.0.1:8080 node tests/dispatch-unit.test.mjs   (ikut uji browser)
//
// Latar: pemilik platform meminta simulator ED/UC versi Indonesia di praktikum
// Power System Studies. Mesinnya dispatch-unit-engine.js.
//
// Yang dijaga:
//   1. halaman berbahasa Indonesia, angka contoh diberi label, tanpa skrip/fon
//      dari luar, tanpa merek lembaga atau perusahaan listrik;
//   2. kasus buku teks: 800 MW → λ = 8,5; P = 400/250/150 MW; 975 MW → unit 1
//      di Pmax 450, λ = 9,4, P2 = 325, P3 = 200; beban di luar kapasitas ditolak;
//   3. rugi transmisi: ΣP = beban + rugi, L × dC/dP sama untuk unit bebas, dan
//      tidak ada titik layak lain yang lebih murah (pencarian kisi);
//   4. kurva λ terhadap beban tidak pernah turun;
//   5. unit commitment: pemrograman dinamis = pencacahan menyeluruh pada kasus
//      kecil dan pada kasus acak, dan tidak pernah lebih mahal dari daftar prioritas;
//   6. jadwal pemrograman dinamis memenuhi cadangan, waktu nyala/mati minimum,
//      biaya start panas/dingin dihitung benar, laju ramp diperiksa;
//   7. pendaftaran (bila sudah dipasang induk);
//   8. bila BASE/ESA_URL diberikan: 1366 dan 390 px, semua tab, latihan pertama
//      benar, jadwal tampil, tanpa galat dan tanpa luapan horizontal.

import { sebagaiMember } from './bantu-akses.mjs';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const baca = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const E = require(path.join(ROOT, 'dispatch-unit-engine.js'));
let jumlah = 0;
const cek = (kondisi, pesan) => { assert(kondisi, pesan); jumlah++; };
const dekat = (a, b, tol, pesan) => cek(Math.abs(a - b) <= tol, `${pesan}: ${a} ≠ ${b}`);
const salin = (o) => JSON.parse(JSON.stringify(o));

// 1. halaman
const html = baca('dispatch-unit.html');
cek(/<html lang="id">/.test(html), 'halaman berbahasa Indonesia');
cek(/angka contoh/i.test(html), 'halaman menyebut angka contoh');
cek(!/<script[^>]+src="(https?:)?\/\//.test(html) && !/<link[^>]+href="https?:\/\//.test(html), 'tanpa skrip, fon, atau stylesheet dari luar');
cek(!/\b(PLN|ESDM|BNSP)\b/.test(html + baca('dispatch-unit-engine.js')), 'tanpa merek lembaga atau perusahaan listrik');
cek(!/adjiebrotots/i.test(html + baca('dispatch-unit-engine.js')), 'tidak menyebut atau meniru situs rujukan');

// 2. kasus buku teks
const r800 = E.ed(E.ED_KASUS.buku);
cek(r800.ok && r800.konvergen, 'ED 800 MW konvergen');
dekat(r800.lambda, 8.5, 1e-6, 'λ 800 MW');
[400, 250, 150].forEach((p, i) => dekat(r800.P[i], p, 1e-4, `P unit ${i + 1} pada 800 MW`));
dekat(r800.total, 500 + 5.3 * 400 + 0.004 * 400 ** 2 + 400 + 5.5 * 250 + 0.006 * 250 ** 2 + 200 + 5.8 * 150 + 0.009 * 150 ** 2, 1e-6, 'biaya total 800 MW');
cek(r800.unit.every((u) => !u.batas), 'tidak ada unit di batas pada 800 MW');
const r975 = E.ed(Object.assign(salin(E.ED_KASUS.buku), { beban: 975 }));
dekat(r975.lambda, 9.4, 1e-6, 'λ 975 MW');
[450, 325, 200].forEach((p, i) => dekat(r975.P[i], p, 1e-4, `P unit ${i + 1} pada 975 MW`));
cek(r975.unit[0].batas === 'Pmax' && r975.unit[0].IC < r975.lambda, 'unit 1 di Pmax dengan biaya inkremental di bawah λ');
cek(!E.ed(Object.assign(salin(E.ED_KASUS.buku), { beban: 1100 })).ok, 'beban di atas jumlah Pmax ditolak');
cek(!E.ed(Object.assign(salin(E.ED_KASUS.buku), { beban: 400 })).ok, 'beban di bawah jumlah Pmin ditolak');
dekat(E.edCepat(E.ED_KASUS.buku.unit.map(E.rapikanUnit), 800).lambda, 8.5, 1e-6, 'dispatch cepat (bisection) sama');

// 3. rugi transmisi
const rr = E.ed(E.ED_KASUS.rugi);
cek(rr.ok && rr.konvergen && rr.pakaiRugi, 'ED dengan rugi konvergen');
dekat(rr.P.reduce((a, b) => a + b, 0), 150 + rr.rugi, 1e-5, 'ΣP = beban + rugi');
const R = { baseMVA: 100, B: E.ED_KASUS.rugi.B, B0: E.ED_KASUS.rugi.B0, B00: E.ED_KASUS.rugi.B00 };
dekat(E.rugiKron(rr.P, R), rr.rugi, 1e-9, 'rugi dihitung ulang dengan rumus Kron');
rr.unit.forEach((u) => { if (!u.batas) dekat(u.ICxL, rr.lambda, 1e-4, `L × dC/dP = λ untuk ${u.nama}`); });
cek(rr.unit.every((u) => u.penalti > 1), 'faktor penalti > 1 (rugi bertambah bila unit menambah daya)');
{
  // pencarian kisi: P1, P2 bebas, P3 dari neraca (iterasi titik tetap); tak ada yang lebih murah
  const u = E.ED_KASUS.rugi.unit.map(E.rapikanUnit);
  let terbaik = Infinity;
  for (let p1 = 10; p1 <= 85; p1 += 0.5) for (let p2 = 10; p2 <= 80; p2 += 0.5) {
    let p3 = 50;
    for (let k = 0; k < 50; k++) p3 = 150 + E.rugiKron([p1, p2, p3], R) - p1 - p2;
    if (p3 < 10 || p3 > 70) continue;
    terbaik = Math.min(terbaik, E.biaya(u[0], p1) + E.biaya(u[1], p2) + E.biaya(u[2], p3));
  }
  cek(rr.total <= terbaik + 1e-6 && terbaik - rr.total < 0.05, `optimum rugi tidak dikalahkan pencarian kisi (${rr.total} ≤ ${terbaik})`);
}
const rTanpa = E.ed(Object.assign(salin(E.ED_KASUS.rugi), { rugi: false }));
cek(rr.total > rTanpa.total && rr.lambda > rTanpa.lambda, 'rugi transmisi menaikkan biaya dan λ');

// 4. kurva λ
const kurva = E.kurvaLambda(E.ED_KASUS.buku.unit, 50);
cek(kurva.length === 51 && kurva.every((d, i) => i === 0 || d.lambda >= kurva[i - 1].lambda - 1e-9), 'λ tidak turun ketika beban naik');

// 5. unit commitment: DP = pencacahan menyeluruh, DP ≤ daftar prioritas
const Sk = E.siapkanUC(E.UC_KASUS.kecil);
const dpk = E.ucDP(Sk), bfk = E.ucBruteForce(Sk), plk = E.ucPrioritas(Sk);
cek(dpk.ok && bfk.ok && dpk.eksak, 'kasus kecil: DP dan pencacahan selesai');
dekat(dpk.total, bfk.total, 1e-3, 'kasus kecil: DP = pencacahan menyeluruh');
cek(dpk.total <= plk.total + 1e-6, 'kasus kecil: DP ≤ daftar prioritas');
{
  let a = 11; const acak = () => { a = (a * 16807) % 2147483647; return a / 2147483647; };
  let dicoba = 0, plKalah = 0;
  for (let n = 0; n < 120; n++) {
    const m = 2 + Math.floor(acak() * 3), T = Math.min(7, Math.floor(22 / m));
    const unit = Array.from({ length: m }, (_, i) => { const Pmin = 10 + Math.round(acak() * 40); return { nama: 'U' + i, a: Math.round(acak() * 5e6), b: 3e5 + Math.round(acak() * 1e6), c: Math.round(acak() * 3000), Pmin, Pmax: Pmin + 20 + Math.round(acak() * 100), minNyala: Math.floor(acak() * 4), minMati: Math.floor(acak() * 4), startPanas: Math.round(acak() * 3e7), startDingin: Math.round(acak() * 6e7), jamDingin: Math.floor(acak() * 4), awal: Math.round(acak() * 8 - 4) || 1 }; });
    const cap = unit.reduce((s, u) => s + u.Pmax, 0);
    const S = E.siapkanUC({ unit, beban: Array.from({ length: T }, () => Math.round(cap * (0.2 + acak() * 0.6))), cadangan: Math.round(acak() * 15) });
    if (S.galat.length) continue;
    const dp = E.ucDP(S), bf = E.ucBruteForce(S), pl = E.ucPrioritas(S);
    if (!bf.ok) { cek(!dp.ok, 'kasus acak tanpa jadwal layak: DP juga gagal'); continue; }
    dicoba++;
    dekat(dp.total, bf.total, 1e-3, `kasus acak ${n}: DP = pencacahan`);
    if (pl.layak) { cek(dp.total <= pl.total + 1e-6, `kasus acak ${n}: DP ≤ daftar prioritas`); if (pl.total > dp.total + 1) plKalah++; }
  }
  cek(dicoba >= 80 && plKalah > 0, `kasus acak: ${dicoba} dicek, daftar prioritas lebih mahal di ${plKalah}`);
}

// 6. kasus sistem pulau
const S = E.siapkanUC(E.UC_KASUS.pulau);
const dp = E.ucDP(S), pl = E.ucPrioritas(S);
cek(dp.ok && dp.eksak && dp.layak && pl.layak, 'sistem pulau: kedua jadwal layak, DP eksak');
cek(dp.total < pl.total, `sistem pulau: DP lebih murah dari daftar prioritas (${dp.total} < ${pl.total})`);
dekat(dp.total, dp.nilaiDP, 1e-3, 'biaya evaluasi jadwal = nilai DP');
dekat(dp.total, dp.biayaBahan + dp.biayaStart, 1e-6, 'total = bahan bakar + start');
dekat(dp.biayaStart, dp.kejadianStart.reduce((s, e) => s + e.biaya, 0), 1e-6, 'biaya start = jumlah kejadian start');
dp.perJam.forEach((j) => {
  cek(j.cap >= j.D * (1 + S.cad) - 1e-6, `jam ${j.t}: kapasitas menyala memenuhi cadangan`);
  dekat(j.P.reduce((a, b) => a + b, 0), j.D, 1e-6, `jam ${j.t}: daya = beban`);
  S.unit.forEach((u, i) => { if ((j.mask >> i) & 1) cek(j.P[i] >= u.Pmin - 1e-9 && j.P[i] <= u.Pmax + 1e-9, `jam ${j.t}: ${u.nama} dalam batas`); });
});
// waktu nyala/mati minimum dilanggar → evaluasi menolak
{
  const jad = dp.jadwal.slice(); jad[5] &= ~1; // PLTU-1 dimatikan satu jam lalu menyala lagi
  const ev = E.evaluasi(S, jad);
  cek(!ev.layak && ev.pelanggaran.some((p) => /mati/.test(p)), 'mematikan PLTU-1 sebentar melanggar waktu mati minimum');
}
// start panas vs dingin
{
  const u = { nama: 'X', a: 0, b: 1, c: 0.01, Pmin: 0, Pmax: 100, minNyala: 1, minMati: 1, startPanas: 10, startDingin: 50, jamDingin: 2, awal: -2 };
  const panas = E.evaluasi(E.siapkanUC({ unit: [u], beban: [10], cadangan: 0 }), [1]);
  const dingin = E.evaluasi(E.siapkanUC({ unit: [Object.assign({}, u, { awal: -3 })], beban: [10], cadangan: 0 }), [1]);
  cek(panas.biayaStart === 10 && dingin.biayaStart === 50, 'start panas bila mati ≤ jam dingin, dingin bila lebih lama');
}
const ramp = E.cekRamp(S, dp.jadwal);
cek(ramp.adaRamp && ramp.masalah.length === 0, 'sistem pulau: laju ramp terpenuhi');
cek(E.cekRamp(E.siapkanUC(Object.assign(salin(E.UC_KASUS.pulau), { unit: E.UC_KASUS.pulau.unit.map((u) => Object.assign({}, u, { naik: 1, turun: 1 })) })), dp.jadwal).masalah.length > 0, 'laju ramp sangat kecil terdeteksi');
cek(E.siapkanUC(Object.assign(salin(E.UC_KASUS.pulau), { puncak: 200 })).galat.length > 0, 'beban + cadangan di atas kapasitas ditolak');
cek(E.profilBeban('kerja', 100).length === 24 && Math.max(...E.profilBeban('kerja', 100)) === 100, 'profil 24 jam diskalakan ke beban puncak');
cek(E.periksa('8,5', 8.5, 0.002) && !E.periksa('8,6', 8.5, 0.002) && !E.periksa('', 1), 'pemeriksa latihan');

// 7. pendaftaran (dipasang induk; lewati bila belum)
const idx = baca('index.html');
if (/id: 'dispatch-unit'/.test(idx)) {
  cek(/id: 'dispatch-unit', jalur: 'S20'[^\n]*embed: 'dispatch-unit\.html'/.test(idx), 'simulator S20 ber-embed');
  cek(/'dispatch-unit'/.test(baca('academy-labs.js')), 'lab berpanduan');
  const panduan = baca('data/lab-panduan.js');
  const a = panduan.indexOf("'dispatch-unit': {");
  cek(a > 0, 'panduan lab ada');
  const blok = panduan.slice(a, panduan.indexOf('\n},', a));
  for (const [, istilah] of blok.matchAll(/"([^"]+)"/g)) cek(html.includes(istilah), 'istilah panduan ada di halaman: ' + istilah);
} else console.log('dispatch-unit: pendaftaran index.html belum dipasang (LEWATI pemeriksaan pendaftaran)');

// 8. browser
const BASE = process.env.BASE || process.env.ESA_URL;
if (!BASE) {
  console.log(`dispatch-unit: ${jumlah} pemeriksaan lulus (LEWATI browser: setel BASE=http://127.0.0.1:8080)`);
} else {
  const { chromium } = await import(process.env.PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright/index.mjs');
  const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
  const galat = [];
  for (const lebar of [1366, 390]) {
    const ctx = await sebagaiMember(await b.newContext({ viewport: { width: lebar, height: 860 } }));
    const pg = await ctx.newPage();
    pg.on('pageerror', (e) => galat.push(`${lebar}: ${e.message}`));
    pg.on('console', (m) => { if (m.type() === 'error') galat.push(`${lebar}: ${m.text()}`); });
    await pg.goto(BASE + '/dispatch-unit.html'); await pg.waitForTimeout(400);
    for (const tab of ['ed', 'uc', 'latihan', 'metode', 'beranda']) {
      await pg.click(`.nav button[data-buka=${tab}]`); await pg.waitForTimeout(300);
      const lebarIsi = await pg.evaluate(() => document.documentElement.scrollWidth);
      cek(lebarIsi <= lebar, `${lebar} px tab ${tab}: tanpa luapan horizontal (${lebarIsi})`);
    }
    await pg.click('.nav button[data-buka=ed]');
    cek(/8,5000/.test(await pg.textContent('#ed-ubin .tile.utama .v')), 'ubin λ 8,5 tampil');
    await pg.fill('#ed-beban', '975'); await pg.dispatchEvent('#ed-beban', 'change'); await pg.waitForTimeout(150);
    cek(/9,4000/.test(await pg.textContent('#ed-ubin .tile.utama .v')) && /Pmax/.test(await pg.textContent('#ed-hasil')), 'beban 975 MW: λ 9,4 dan unit di Pmax');
    await pg.click('.nav button[data-buka=uc]'); await pg.waitForTimeout(300);
    cek(await pg.locator('#uc-gantt td.on').count() > 24, 'jadwal nyala-mati tampil');
    cek(/miliar/.test(await pg.textContent('#uc-ubin')), 'biaya harian tampil dalam rupiah');
    await pg.click('.nav button[data-buka=latihan]');
    await pg.fill('#jawab-0', '8,5');
    await pg.click('[data-periksa="0"]');
    cek(/^Benar/.test(await pg.textContent('#hasil-0')), 'latihan 1 dijawab benar');
    cek((await pg.textContent('#skor')).trim() === '1/4', 'skor latihan 1/4');
    await ctx.close();
  }
  await b.close();
  assert(galat.length === 0, 'galat di halaman:\n' + galat.join('\n'));
  console.log(`dispatch-unit: ${jumlah} pemeriksaan lulus (termasuk browser 1366 dan 390 px)`);
}
