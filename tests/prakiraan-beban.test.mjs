// Penjaga Lab Prakiraan Beban (Energy Modeller). Dijalankan:
//   node tests/prakiraan-beban.test.mjs
//   BASE=http://127.0.0.1:8080 node tests/prakiraan-beban.test.mjs   (ikut uji browser)
//
// Latar: pemilik platform meminta praktik prakiraan beban untuk model PLTS +
// baterai dengan beberapa skenario dan beberapa cara, kasus contoh Rote Ndao.
// Fungsinya meniru alat yang sudah dipakai orang (tren/ekonometrik seperti
// lembar kerja perencana, end-use seperti MAED/LEAP, profil per jam seperti
// RAMP/HOMER), ditulis sendiri di prakiraan-beban-engine.js.
//
// Yang dijaga:
//   1. kasus contoh sah dan diberi label angka contoh;
//   2. tren: linear tepat pada data garis lurus, eksponensial tepat pada data
//      majemuk, Holt teredam tidak lebih tinggi dari Holt biasa di ujung;
//   3. ekonometrik log-log memulihkan elastisitas yang ditanam;
//   4. skenario berurutan rendah < dasar < tinggi, beban baru menambah energi;
//   5. uji balik memakai data latih saja (tahun yang ditahan tidak ikut), bobot
//      gabungan berjumlah 1 dan berbanding terbalik dengan MAPE;
//   6. profil 8.760 jam: energinya sama dengan energi kirim (jual + susut),
//      faktor beban di dalam 0–1, kurva durasi menurun;
//   7. neraca daya: tahun defisit dan siaga N-1 dihitung tangan;
//   8. pendaftaran: simulator S17, panduan berpanduan, peran Analis Prakiraan
//      Beban, serah terima ke Lab Analisis PLTS + Baterai;
//   9. bila BASE/ESA_URL diberikan: halaman dibuka di 1366 dan 390 px, semua tab,
//      serah terima ke pv-bess.html, tanpa galat dan tanpa luapan horizontal.

import { sebagaiMember } from './bantu-akses.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const P = require(path.join(ROOT, 'prakiraan-beban-engine.js'));

let jumlah = 0;
function assert(ok, pesan) { jumlah++; if (!ok) { console.error('GAGAL: ' + pesan); process.exit(1); } }
const dekat = (a, b, tol) => Math.abs(a - b) <= (tol == null ? 1e-6 : tol);
const baca = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');

// ---------------------------------------------------------------- 1. kasus contoh
const K = P.KASUS_ROTE, S = P.SKENARIO_ROTE;
assert(P.periksaKasus(K).length === 0, 'kasus Rote Ndao tidak lolos pemeriksaan: ' + P.periksaKasus(K).join('; '));
assert(/angka contoh/i.test(K.nama), 'kasus contoh harus diberi label angka contoh');
assert(Object.keys(S).join() === 'rendah,dasar,tinggi', 'tiga skenario rendah, dasar, tinggi');
{
  const rusak = { ...K, tahun: [2020, 2021, 2023, 2024, 2025, 2026, 2027, 2028, 2029, 2030] };
  assert(P.periksaKasus(rusak).some((m) => /berurutan/.test(m)), 'tahun berlompat harus ditolak');
  assert(P.periksaKasus({ ...K, sektor: { rt: 0.5, bisnis: 0.1, publik: 0.1, industri: 0.1 } }).some((m) => /100%/.test(m)), 'porsi sektor ≠ 100% harus ditolak');
}

// ---------------------------------------------------------------- 2. tren
{
  const th = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022];
  const garis = th.map((t) => 1000 + 250 * (t - 2015));
  const lin = P.latihTren(th, garis, 'linear');
  assert(dekat(lin.ramal(2030), 1000 + 250 * 15, 1e-6), 'tren linear harus tepat pada garis lurus');
  assert(dekat(lin.r2, 1, 1e-9), 'R² garis lurus = 1');
  const majemuk = th.map((t) => 1000 * Math.pow(1.07, t - 2015));
  const eks = P.latihTren(th, majemuk, 'eksponensial');
  assert(dekat(eks.ramal(2030), 1000 * Math.pow(1.07, 15), 1e-3), 'tren eksponensial harus tepat pada data majemuk 7%');
  const h = P.latihTren(K.tahun, K.jual, 'holt'), hr = P.latihTren(K.tahun, K.jual, 'holt-redam');
  assert(hr.ramal(2035) < h.ramal(2035), 'Holt teredam harus lebih landai dari Holt biasa di ujung prakiraan');
}

// ---------------------------------------------------------------- 3. ekonometrik
{
  const n = 10, tahun = [], pdrb = [], pelanggan = [], penduduk = [], jual = [];
  for (let i = 0; i < n; i++) {
    tahun.push(2015 + i); pdrb.push(100 * Math.pow(1.05, i)); penduduk.push(1e5 * Math.pow(1.015, i));
    pelanggan.push(2e4 * Math.pow(1.03, i) * (1 + 0.01 * Math.sin(i)));
    jual.push(3 * Math.pow(pdrb[i], 1.4));
  }
  const e = P.latihEkonometrik({ tahun, pdrb, pelanggan, penduduk, jual }, ['pdrb']);
  assert(!e.galat && dekat(e.elastisitas.pdrb, 1.4, 1e-6), 'elastisitas PDRB yang ditanam (1,4) harus pulih, dapat ' + (e.elastisitas && e.elastisitas.pdrb));
  const e2 = P.latihEkonometrik(K, ['pdrb', 'pelanggan']);
  assert(e2.vif && e2.vif[0] > 10, 'VIF tinggi harus terbaca bila PDRB dan pelanggan bergerak bersama (multikolinearitas)');
}

// ---------------------------------------------------------------- 4. skenario
const hasil = {};
for (const id of Object.keys(S)) hasil[id] = P.prakira(K, S[id], { tahunAkhir: 2035 });
{
  const i = hasil.dasar.tahun.indexOf(2035);
  assert(i >= 0 && hasil.dasar.tahun[0] === 2025, 'prakiraan mulai setahun setelah riwayat dan sampai tahun akhir');
  for (const m of ['ekonometrik', 'enduse', 'gabungan']) {
    assert(hasil.rendah.metode[m][i] < hasil.dasar.metode[m][i] && hasil.dasar.metode[m][i] < hasil.tinggi.metode[m][i],
      `${m}: skenario harus berurutan rendah < dasar < tinggi`);
  }
  assert(hasil.rendah.baru[i] === 0 && hasil.dasar.baru[i] > 0 && hasil.tinggi.baru[i] > hasil.dasar.baru[i], 'beban baru: rendah nol, tinggi terbesar');
  const kosong = P.prakira(K, { ...S.dasar, bebanBaru: [] }, { tahunAkhir: 2035 });
  assert(hasil.dasar.metode.gabungan[i] > kosong.metode.gabungan[i], 'beban baru harus menambah energi');
}

// ---------------------------------------------------------------- 5. uji balik
{
  const u = P.ujiBalik(K, 3, {});
  assert(u.tahun.join() === '2022,2023,2024' && u.latihSampai === 2021, 'tiga tahun terakhir ditahan');
  // Mengganti angka tahun yang ditahan tidak boleh mengubah model tren (latih saja).
  const ubah = { ...K, jual: K.jual.map((v, j) => (j >= 7 ? v * 3 : v)) };
  const u2 = P.ujiBalik(ubah, 3, {});
  assert(dekat(u.hasil.tren[0], u2.hasil.tren[0], 1e-6), 'tahun yang ditahan bocor ke data latih tren');
  assert(u2.galat.tren.mape > u.galat.tren.mape, 'MAPE harus membesar bila aktual menjauh');
  const w = P.bobotDariGalat(u.galat);
  const s = Object.values(w).reduce((a, b) => a + b, 0);
  assert(dekat(s, 1, 1e-9), 'bobot gabungan harus berjumlah 1');
  const urut = Object.keys(w).sort((a, b) => u.galat[a].mape - u.galat[b].mape);
  assert(w[urut[0]] >= w[urut[urut.length - 1]], 'metode dengan MAPE terkecil harus berbobot terbesar');
  const g = P.ukurGalat([100, 200], [110, 180]);
  assert(dekat(g.mape, 10, 1e-9), 'MAPE dihitung tangan: (10% + 10%)/2 = 10%');
}

// ---------------------------------------------------------------- 6. profil per jam
{
  const b = P.bentukTahun({ id: 'pulau-malam', tahun: 2024 });
  assert(b.length === 8760, 'bentuk setahun 8.760 jam');
  assert(dekat(b.reduce((a, v) => a + v, 0), 1, 1e-9), 'bentuk ternormalisasi (jumlah 1)');
  const jual = 32800, susut = 9;
  const p = P.profilTahun({ jual, susut, bentuk: b, tahun: 2024 });
  const st = P.statistik(p);
  const kirim = jual / (1 - susut / 100);
  assert(dekat(st.energiMWh, kirim, kirim * 0.005), `energi profil ${st.energiMWh} MWh harus sama dengan energi kirim ${kirim.toFixed(0)} MWh`);
  assert(st.fb > 0 && st.fb < 1, 'faktor beban di dalam 0–1');
  const d = P.ldc(p);
  let turun = true; for (let i = 1; i < d.length; i++) if (d[i] > d[i - 1] + 1e-9) { turun = false; break; }
  assert(turun, 'kurva durasi beban harus menurun');
  assert(P.csvProfil(p).split('\n').length === 8762, 'CSV profil: judul + 8.760 baris');
}

// ---------------------------------------------------------------- 7. neraca daya
{
  const n = P.neracaDaya([2025, 2026, 2027, 2028], [5000, 5600, 6200, 6800], { dayaMampu: 7200, unitTerbesar: 1200 });
  // Cadangan = 7.200 − puncak tidak pernah negatif, jadi tidak ada tahun defisit.
  // Sesudah unit terbesar (1.200 kW) lepas tersisa 6.000 kW: siaga N-1 mulai 2027.
  assert(n.tahunDefisit == null, 'tidak ada tahun defisit, dapat ' + n.tahunDefisit);
  assert(n.tahunSiaga === 2027, 'siaga N-1 harus mulai 2027, dapat ' + n.tahunSiaga);
}

// ---------------------------------------------------------------- 8. pendaftaran
{
  const html = baca('index.html');
  assert(/\{ id: 'prakiraan-beban', jalur: 'S17',[^\n]*embed: 'prakiraan-beban\.html'/.test(html), 'simulator prakiraan-beban terdaftar di Energy Modeller (S17)');
  const labs = baca('academy-labs.js');
  assert(/S17: \{ sim: \['prakiraan-beban'/.test(labs), 'peta lab S17 dimulai dengan Lab Prakiraan Beban');
  assert(/'prakiraan-beban'\n/.test(labs) || /'prakiraan-beban'[\s,]*\]\)/.test(labs), 'prakiraan-beban masuk daftar lab berpanduan');
  assert(/'prakiraan-beban': \{/.test(baca('data/lab-panduan.js')), 'panduan lab prakiraan-beban ada');
  const kp = baca('data/kurikulum-peran.js');
  assert(/Analis Prakiraan Beban[\s\S]{0,1200}lab: \["prakiraan-beban"\]/.test(kp), 'peran Analis Prakiraan Beban memakai lab ini');
  const halaman = baca('prakiraan-beban.html');
  assert(/lang="id"/.test(halaman) && /angka contoh/i.test(halaman), 'halaman berbahasa Indonesia dan menyebut angka contoh');
  assert(/pv-bess\.html\?dari=prakiraan/.test(halaman) && /esa_profil_beban_v1/.test(halaman + baca('pv-bess.html')), 'serah terima profil ke Lab Analisis PLTS + Baterai');
  assert(/bacaSerah|pakaiSerah/.test(baca('pv-bess.html')), 'pv-bess.html membaca profil kiriman');
}

// ---------------------------------------------------------------- 9. browser
const BASE = process.env.BASE || process.env.ESA_URL;
if (!BASE) {
  console.log(`prakiraan-beban: ${jumlah} pemeriksaan lulus (LEWATI browser: setel BASE=http://127.0.0.1:8080)`);
} else {
  const { chromium } = await import(process.env.PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright/index.mjs');
  const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
  const galat = [];
  const pasang = (pg) => { pg.on('pageerror', (e) => galat.push('pageerror: ' + e.message)); pg.on('console', (m) => { if (m.type() === 'error' && !/favicon|ERR_|Failed to load resource/.test(m.text())) galat.push('console: ' + m.text()); }); };
  for (const lebar of [1366, 390]) {
    const ctx = await sebagaiMember(await b.newContext({ viewport: { width: lebar, height: 860 } }));
    const p = await ctx.newPage(); pasang(p);
    await p.goto(BASE + '/prakiraan-beban.html');
    for (const tab of await p.$$eval('.nav button[data-buka]', (x) => x.map((e) => e.dataset.buka))) {
      await p.click(`.nav button[data-buka="${tab}"]`);
      await p.waitForTimeout(150);
      const luap = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      assert(luap <= 1, `${lebar}px tab ${tab}: luapan horizontal ${luap}px`);
    }
    if (lebar === 1366) {
      await p.click('.nav button[data-buka=profil]');
      await p.click('#kirim');
      const q = await ctx.newPage(); pasang(q);
      await q.goto(BASE + '/pv-bess.html?dari=prakiraan'); await q.waitForTimeout(500);
      const status = await q.textContent('#status-data');
      assert(/prakiraan|Prakiraan/.test(status), 'pv-bess.html harus memakai profil kiriman, status: ' + status.trim().slice(0, 120));
      assert(await q.inputValue('#preset') === 'pulau', 'kiriman prakiraan memilih preset sistem pulau');
    }
    await ctx.close();
  }
  await b.close();
  assert(galat.length === 0, 'galat di halaman:\n' + galat.join('\n'));
  console.log(`prakiraan-beban: ${jumlah} pemeriksaan lulus (termasuk browser 1366 dan 390 px)`);
}
