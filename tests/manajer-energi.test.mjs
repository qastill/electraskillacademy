// Penjaga Praktikum Manajer Energi. Dijalankan: node tests/manajer-energi.test.mjs
//
// Latar: pemilik platform sudah punya praktikum auditor (audit-gedung) dan MRV
// (mrv-gedung), lalu meminta praktikum manajer energi "sesuai standar". Alur
// praktikum mengikuti 9 unit SKKNI Manajer Energi (Kepmenaker 33/2023), isi
// teknisnya mengikuti ISO 50001/50006/50015, PP 33/2023, dan Permen ESDM
// 8/2025. Mesin hitung ada di manajer-energi-engine.js, kasus di
// manajer-energi-kasus.js, antarmuka di manajer-energi.html.
//
// Yang dijaga:
//   1. 9 unit di mesin sama persis (kode, judul, elemen) dengan acuan resmi
//      sertifikasi-energi/skkni/manajer.json;
//   2. TOE = MWh ÷ 11,63 dari SEMUA pembawa energi, ambang wajib industri
//      4.000 TOE dan gedung 500 TOE;
//   3. Pareto SEU (penggunaan yang membuat kumulatif melewati ambang ikut),
//      regresi baseline memulihkan model yang diketahui, kriteria kelayakan
//      R² ≥ 0,75, CV(RMSE) ≤ 15%, |t| ≥ 2;
//   4. evaluasi kinerja: penghematan = harapan − aktual, CUSUM, hanya bulan
//      boros yang ditandai menyimpang, variabel di luar rentang baseline;
//   5. ekonomi: NPV anuitas, kombinasi aksi terbaik dalam anggaran, LCC;
//   6. kepatuhan per tanggal: laporan 30 Juni, audit 3 tahunan, tinjauan
//      manajemen tahunan, sertifikat manajer kedaluwarsa;
//   7. kasus: kunci = 100, kosong = 0, mencentang semua < 100, bobot 100,
//      langkah terkunci ditentukan;
//   8. halaman: memuat mesin dan kasus, atribusi tanpa merek ESDM/LSP di
//      judul, tidak menjanjikan sertifikasi, terdaftar di S6 dan S24 dengan
//      panduan lab, menautkan Handbook;
//   9. bila BASE diberikan (server lokal), lima kasus dikerjakan di Chromium
//      1280 dan 390 px tanpa galat dan tanpa luapan horizontal.

import { sebagaiMember } from './bantu-akses.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const M = require(path.join(ROOT, 'manajer-energi-engine.js'));
require(path.join(ROOT, 'manajer-energi-kasus.js'))(M);

const dekat = (a, b, tol, pesan) => assert(Math.abs(a - b) <= tol, `${pesan}: ${a} bukan ${b} (±${tol})`);

// ---------------------------------------------------------------- 1. SKKNI
const ACUAN = JSON.parse(fs.readFileSync(path.join(ROOT, 'sertifikasi-energi', 'skkni', 'manajer.json'), 'utf8'));
assert.equal(M.UNIT.length, 9, 'harus 9 unit SKKNI');
assert.equal(ACUAN.unit.length, 9);
ACUAN.unit.forEach((u, i) => {
  assert.equal(M.UNIT[i].kode, u.kode, `unit ${i + 1}: kode`);
  assert.equal(M.UNIT[i].judul, u.judul, `unit ${i + 1}: judul`);
  assert.deepEqual(M.UNIT[i].elemen, u.elemen.map(e => (typeof e === 'string' ? e : e.nama)), `unit ${i + 1}: elemen`);
});

// ---------------------------------------------------------------- 2. TOE dan ambang
dekat(M.MWH_PER_TOE, 11.63, 1e-12, 'MWh per TOE');
const K1 = M.hitungKonteks({ sektor: 'industri' }, { listrik: 30000000, batubara: 0 });
dekat(K1.toe, 30000 / 11.63, 1e-6, 'TOE listrik 30 GWh');
assert(!K1.wajib, '2.580 TOE listrik saja belum wajib untuk industri');
// Batubara dihitung dari NCV: 1 ton = 18,9 GJ = 5,25 MWh.
const K2 = M.hitungKonteks({ sektor: 'industri' }, { listrik: 30000000, batubara: 4000 });
dekat(K2.mwh, 30000 + 4000 * 18.9 / 3.6, 1e-6, 'MWh listrik + batubara');
assert(K2.wajib, 'listrik + batubara ≥ 4.000 TOE harus wajib');
const K3 = M.hitungKonteks({ sektor: 'gedung' }, { listrik: 6000000 });
assert(K3.toe > 500 && K3.wajib, 'gedung 6 GWh (516 TOE) harus wajib');
assert.equal(M.SEKTOR.industri.ambang, 4000);
assert.equal(M.SEKTOR.gedung.ambang, 500);
// Penggunaan PV tidak beremisi.
assert.equal(M.ENERGI.pv.ef, 0);
// Tepat di ambang sudah wajib (≥), sedikit di bawahnya belum.
assert(M.hitungKonteks({ sektor: 'gedung' }, { listrik: 500 * 11.63 * 1000 }).wajib, 'tepat 500 TOE gedung harus wajib');
assert(!M.hitungKonteks({ sektor: 'gedung' }, { listrik: 499 * 11.63 * 1000 }).wajib, '499 TOE gedung belum wajib');
// Daftar wajib ISO 50001:2018.
assert.equal(M.KEBIJAKAN.filter(k => k.wajib).length, 7, 'unsur wajib kebijakan energi (5.2)');
assert.equal(M.DOKUMEN.filter(k => k.wajib).length, 14, 'informasi terdokumentasi wajib');
assert.equal(M.MASUKAN.filter(k => k.wajib).length, 8, 'masukan tinjauan manajemen (9.3)');

// ---------------------------------------------------------------- 3. SEU dan baseline
const PR = M.pareto([{ nama: 'a', mwh: 50 }, { nama: 'b', mwh: 25 }, { nama: 'c', mwh: 15 }, { nama: 'd', mwh: 10 }], 80);
assert.deepEqual(PR.seu.map(r => r.nama), ['a', 'b', 'c'], 'penggunaan yang membuat kumulatif melewati 80% ikut SEU');
dekat(PR.porsiSeu, 90, 1e-9, 'porsi SEU');
// Regresi memulihkan y = 100 + 2·x1 + 5·x2 dengan sedikit derau.
const derau = [0.3, -0.2, 0.1, -0.4, 0.2, 0.0, -0.1, 0.3, -0.3, 0.2, -0.1, 0.0];
const baris = derau.map((e, i) => { const x1 = 10 + i * 3, x2 = (i * 7) % 11; return { y: 100 + 2 * x1 + 5 * x2 + e, x: [x1, x2] }; });
const R = M.regresi(baris);
dekat(R.b[0], 100, 0.6, 'intersep');
dekat(R.b[1], 2, 0.03, 'koefisien x1');
dekat(R.b[2], 5, 0.05, 'koefisien x2');
assert(R.r2 > 0.99, 'R² harus tinggi');
dekat(R.prediksi([20, 3]), 100 + 40 + 15, 0.5, 'prediksi');
// Satu variabel: bandingkan dengan rumus tertutup kemiringan dan intersep.
{
  const xs = [3, 5, 8, 10, 13, 15, 18, 20], ys = [31, 40, 52, 61, 70, 82, 90, 101];
  const n = xs.length, mx = xs.reduce((a, b) => a + b) / n, my = ys.reduce((a, b) => a + b) / n;
  const sxy = xs.reduce((s, x, i) => s + (x - mx) * (ys[i] - my), 0), sxx = xs.reduce((s, x) => s + (x - mx) ** 2, 0);
  const b1 = sxy / sxx, b0 = my - b1 * mx;
  const sse = xs.reduce((s, x, i) => s + (ys[i] - b0 - b1 * x) ** 2, 0);
  const R1 = M.regresi(xs.map((x, i) => ({ y: ys[i], x: [x] })));
  dekat(R1.b[1], b1, 1e-9, 'kemiringan');
  dekat(R1.b[0], b0, 1e-9, 'intersep');
  dekat(R1.cvrmse, Math.sqrt(sse / (n - 2)) / my * 100, 1e-9, 'CV(RMSE)');
  dekat(R1.t[1], b1 / Math.sqrt(sse / (n - 2) / sxx), 1e-6, 't kemiringan');
}
assert.deepEqual(M.KRITERIA, { r2: 0.75, cvrmse: 15, t: 2 });
// Model baseline: variabel tidak signifikan ditandai lemah dan model tidak layak.
const dataB = M.dataBulanKosong(2024);
dataB.bulan.forEach((b, i) => { b.v1 = 10 + i * 3; b.v2 = [1, 2, 3, 4, 5, 6, 6, 5, 4, 3, 2, 1][i]; b.energi = 100 + 2 * b.v1 + derau[i] * 5; });
const MB = M.modelBaseline(dataB, ['v1', 'v2']);
assert.deepEqual(MB.tLemah, ['v2'], 'v2 tidak berpengaruh harus |t| < 2');
assert(!MB.layak, 'model dengan variabel lemah tidak layak');
const MB1 = M.modelBaseline(dataB, ['v1']);
assert(MB1.layak && MB1.cvrmse < 15, 'model satu variabel harus layak');

// ---------------------------------------------------------------- 4. evaluasi kinerja
const lapor = M.dataBulanKosong(2025);
lapor.bulan.forEach((b, i) => { b.v1 = 12 + i * 3; b.energi = MB1.prediksi([b.v1]) * 0.95; });
lapor.bulan[11].v1 = 99;   // di luar rentang baseline (10–43)
lapor.bulan[11].energi = MB1.prediksi([99]) * 0.95;
lapor.bulan[5].energi = MB1.prediksi([lapor.bulan[5].v1]) + 10 * MB1.rmse;   // bulan boros
const E = M.evaluasiKinerja(MB1, lapor);
dekat(E.hemat, E.harap - E.aktual, 1e-9, 'hemat = harap − aktual');
dekat(E.rows[11].cusum, E.aktual - E.harap, 1e-9, 'CUSUM akhir = Σ(aktual − harap)');
assert.deepEqual(E.menyimpang, ['2025-06'], 'hanya bulan boros yang menyimpang (bulan hemat tidak)');
assert.deepEqual(E.luarRentang, ['2025-12'], 'bulan dengan variabel di luar rentang baseline');

// ---------------------------------------------------------------- 5. ekonomi
const NA = M.nilaiAksi({ energi: 'listrik', hematMwh: 100, investasi: 200e6, umur: 10 }, { listrik: 1000 }, 10);
dekat(NA.rp, 100e6, 1e-3, 'hemat Rp = MWh × harga per MWh');
dekat(NA.payback, 2, 1e-12, 'payback');
dekat(NA.npv, 100e6 * (1 - Math.pow(1.1, -10)) / 0.1 - 200e6, 1, 'NPV anuitas');
const KT = M.kombinasiTerbaik({ targetPersen: 10, anggaran: 300e6, bunga: 10, aksi: [
  { energi: 'listrik', hematMwh: 60, investasi: 200e6, umur: 10 },
  { energi: 'listrik', hematMwh: 50, investasi: 100e6, umur: 10 },
  { energi: 'listrik', hematMwh: 80, investasi: 500e6, umur: 10 },
] }, { listrik: 1000 }, 1000);
assert.deepEqual(KT.idx, [0, 1], 'kombinasi terbaik dalam anggaran');
const L = M.hitungLcc({ umur: 10, bunga: 0, tarif: 1000, a: { harga: 100, kw: 1, jam: 1, pemeliharaan: 0 }, b: { harga: 200, kw: 0.5, jam: 1, pemeliharaan: 0 } });
dekat(L.opsi[0].lcc, 100 + 1000 * 10, 1e-9, 'LCC A (bunga 0)');
dekat(L.opsi[1].lcc, 200 + 500 * 10, 1e-9, 'LCC B (bunga 0)');
assert.equal(L.terbaik, 'b');
dekat(L.paybackSelisih, 100 / 500, 1e-12, 'payback selisih harga');

// ---------------------------------------------------------------- 6. kepatuhan
const timOk = [{ peran: 'puncak' }, { peran: 'manajer', bersertifikat: true, berlaku: '2028-01-01' }];
const leg = tgl => M.evaluasiLegal({ tanggal: tgl, auditTerakhir: '2023-08-21', laporan: [{ tahunData: 2024, tanggalKirim: '2025-06-20' }], tinjauanTerakhir: '2025-12-01', rencanaAda: true }, { wajib: true }, timOk);
const L1 = leg('2026-05-15');
assert.equal(L1.dataLaporanWajib, 2024, 'sebelum 30 Juni 2026 yang wajib adalah data 2024');
assert.deepEqual(L1.tidakPatuh, [], `15 Mei 2026 harus patuh semua: ${L1.tidakPatuh}`);
const L2 = leg('2026-07-15');
assert.equal(L2.dataLaporanWajib, 2025, 'sesudah 30 Juni 2026 yang wajib adalah data 2025');
assert(L2.tidakPatuh.includes('laporan'), 'laporan data 2025 belum dikirim harus tidak patuh');
const L3 = leg('2026-09-01');
assert(L3.tidakPatuh.includes('audit'), 'audit lebih dari 3 tahun harus terlambat');
assert.equal(L3.hasil.find(h => h.id === 'audit').batas, '2026-08-21');
const L4 = leg('2027-01-15');
assert(L4.tidakPatuh.includes('internal'), 'tinjauan manajemen lebih dari 1 tahun harus tidak patuh');
const L5 = M.evaluasiLegal({ tanggal: '2028-02-01', auditTerakhir: '2027-01-01', laporan: [], tinjauanTerakhir: '2027-12-01', rencanaAda: true }, { wajib: true }, timOk);
assert(L5.tidakPatuh.includes('manajer'), 'sertifikat manajer kedaluwarsa harus tidak patuh');
const L6 = M.evaluasiLegal({ tanggal: '2026-07-15' }, { wajib: false }, []);
assert(L6.hasil.every(h => h.status === 'sukarela'), 'di bawah ambang semua kewajiban sukarela');

// ---------------------------------------------------------------- 7. kasus
assert.equal(M.KASUS.length, 5, 'harus ada 5 kasus');
assert.deepEqual(M.KASUS.map(k => k.id).sort(), ['hotel', 'logam', 'makanan', 'rs', 'tekstil']);
assert(M.KASUS.some(k => k.sektor === 'gedung') && M.KASUS.some(k => k.sektor === 'industri'), 'kasus harus mencakup industri dan gedung');
const unitTerpakai = new Set();
for (const k of M.KASUS) {
  const S = M.soalKasus(k);
  assert(S.length >= 6, `${k.id}: soal terlalu sedikit`);
  assert.equal(S.reduce((s, x) => s + x.bobot, 0), 100, `${k.id}: bobot bukan 100`);
  for (const s of S) assert(s.cara && s.cara.length > 20, `${k.id}/${s.id}: pembahasan kosong`);
  const kunci = Object.fromEntries(S.map(s => [s.id, s.kunci]));
  assert.equal(M.nilaiJawaban(S, kunci).skor, 100, `${k.id}: kunci tidak bernilai 100`);
  assert.equal(M.nilaiJawaban(S, {}).skor, 0, `${k.id}: jawaban kosong bukan 0`);
  const semua = {};
  for (const s of S) semua[s.id] = s.jenis === 'centang' ? s.pilihan.map(o => o.id) : s.kunci;
  if (S.some(s => s.jenis === 'centang')) assert(M.nilaiJawaban(S, semua).skor < 100, `${k.id}: mencentang semua dapat nilai penuh`);
  assert(Array.isArray(k.kunci) && k.kunci.length, `${k.id}: langkah terkunci tidak ditentukan`);
  for (const u of k.unit || []) unitTerpakai.add(Number(u));
}
assert.equal(unitTerpakai.size, 9, `kelima kasus harus mencakup 9 unit, baru ${[...unitTerpakai]}`);
// Pengecoh yang menjadi inti kasus.
const kt = M.KASUS.find(k => k.id === 'tekstil');
const ht = M.hitung(kt.data);
assert(ht.konteks.wajib, 'tekstil: total energi harus wajib');
assert(ht.konteks.baris.find(b => b.id === 'listrik').toe < 4000, 'tekstil: listrik saja harus di bawah ambang (pengecoh)');
const kh = M.KASUS.find(k => k.id === 'hotel');
const hh = M.hitung(kh.data);
assert(hh.konteks.wajib && hh.model.tLemah.length === 1, 'hotel: wajib dan satu variabel lemah');
const km = M.KASUS.find(k => k.id === 'makanan');
const hm = M.hitung(km.data);
assert.equal(hm.evaluasi.menyimpang.length, 1, 'makanan: tepat satu bulan boros');
assert.equal(hm.evaluasi.luarRentang.length, 1, 'makanan: tepat satu bulan di luar rentang');
const kl = M.KASUS.find(k => k.id === 'logam');
const hl = M.hitung(kl.data);
assert(hl.terbaik && hl.terbaik.biaya <= hl.rencana.anggaran, 'logam: kombinasi terbaik harus dalam anggaran');
{
  // Kombinasi terbaik unggul jelas (> Rp 100 juta NPV) dari kombinasi layak kedua.
  const A = hl.rencana.aksi, n = A.length, npv = [];
  for (let m = 1; m < (1 << n); m++) {
    let h = 0, c = 0, v = 0;
    for (let j = 0; j < n; j++) if (m & (1 << j)) { h += A[j].mwh; c += A[j].investasi; v += A[j].npv; }
    if (h >= hl.rencana.targetMwh && c <= hl.rencana.anggaran) npv.push(v);
  }
  npv.sort((a, b) => b - a);
  assert(npv[0] - npv[1] > 100e6, 'logam: kombinasi terbaik tidak unggul jelas');
}
// Batas SEU tekstil tidak di tepi ambang: kumulatif sebelum SEU terakhir < 80%, sesudahnya > 80%.
{
  const r = ht.pareto.rows, iA = r.filter(x => x.seu).length - 1;
  assert(r[iA].kumulatif - r[iA].porsi < 78 && r[iA].kumulatif > 82, 'tekstil: batas SEU terlalu dekat ambang 80%');
}

// ---------------------------------------------------------------- 8. halaman
const html = fs.readFileSync(path.join(ROOT, 'manajer-energi.html'), 'utf8');
assert(/<script src="manajer-energi-engine\.js"><\/script>\s*<script src="manajer-energi-kasus\.js"><\/script>/.test(html), 'halaman tidak memuat mesin dan kasus');
assert(/SKKNI Manajer Energi/.test(M.METODE.atribusi) && /bukan alat resmi/.test(M.METODE.atribusi), 'atribusi tidak lengkap');
assert(html.includes('M.METODE.atribusi'), 'halaman tidak menampilkan atribusi');
assert(/<title>Praktikum Manajer Energi/.test(html), 'judul halaman');
assert(!/<title>[^<]*(ESDM|LSP|BNSP)/i.test(html), 'judul halaman tidak boleh memakai merek ESDM/LSP/BNSP');
assert(/<html lang="id">/.test(html));
assert(html.includes('href="handbook-manajer-energi.html"'), 'halaman tidak menautkan Handbook');
assert(!/sertifikat resmi/i.test(html), 'halaman tidak boleh menjanjikan sertifikasi');
assert(html.includes("'manajer-energi'"), 'postMessage harus memakai id manajer-energi');
const index = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
assert(/\{ id: 'manajer-energi', jalur: 'S6',[^\n]*embed: 'manajer-energi\.html' \}/.test(index), 'simulator manajer-energi belum terdaftar di S6');
assert(/S24: \{ sim: \[[^\]]*'manajer-energi'/.test(fs.readFileSync(path.join(ROOT, 'academy-labs.js'), 'utf8')), 'S24 belum merujuk manajer-energi');
assert(fs.readFileSync(path.join(ROOT, 'data', 'lab-panduan.js'), 'utf8').includes("'manajer-energi': {"), 'panduan lab manajer-energi belum ada');

// ---------------------------------------------------------------- 9. peramban (opsional)
const BASE = process.env.BASE || process.env.ESA_URL || '';
if (BASE) {
  let chromium;
  try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require('/opt/node-tools/node_modules/playwright')); }
  const b = await chromium.launch();
  const kasusUi = M.KASUS.map(k => ({ id: k.id, kunci: k.kunci }));
  for (const w of [1280, 390]) {
    const pg = await sebagaiMember(await b.newPage({ viewport: { width: w, height: 860 } }));
    const errs = [];
    pg.on('pageerror', e => errs.push(e.message));
    await pg.goto(BASE + '/manajer-energi.html');
    await pg.evaluate(() => localStorage.clear());
    await pg.reload();
    for (const s of await pg.$$eval('.st', a => a.map(x => x.dataset.step))) {
      await pg.click(`.st[data-step="${s}"]`);
      const luap = await pg.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      assert(luap <= 0, `${w}px alat ${s}: luapan horizontal ${luap}px`);
    }
    await pg.click('[data-mode="kasus"]');
    for (const k of kasusUi) {
      await pg.click(`[data-kasus="${k.id}"]`);
      const terkunci = k.kunci[k.kunci.length - 1];
      await pg.click(`.st[data-step="${terkunci}"]`);
      assert(await pg.$('.lock'), `${k.id}: ${terkunci} harus terkunci sebelum jawaban dikirim`);
      for (const s of await pg.$$eval('.st', a => a.map(x => x.dataset.step))) {
        await pg.click(`.st[data-step="${s}"]`);
        const luap = await pg.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        assert(luap <= 0, `${w}px ${k.id} ${s}: luapan horizontal ${luap}px`);
      }
      await pg.click('.st[data-step="jawaban"]');
      const soal = await pg.evaluate(id => { const M = window.ManajerEnergi; return M.soalKasus(M.KASUS.find(x => x.id === id)).map(q => ({ id: q.id, jenis: q.jenis, kunci: q.kunci })); }, k.id);
      for (const q of soal) {
        if (q.jenis === 'angka') await pg.fill(`input[data-jw="${q.id}"]`, q.kunci.toFixed(2).replace('.', ','));
        else if (q.jenis === 'pilih') await pg.check(`input[data-jw="${q.id}"][value="${q.kunci}"]`);
        else for (const v of q.kunci) await pg.check(`input[data-jwc="${q.id}"][value="${v}"]`);
      }
      await pg.click('[data-act="kirim"]');
      assert.equal((await pg.textContent('.skor .ring span')).trim(), '100', `${w}px ${k.id}: skor kunci bukan 100`);
      await pg.click(`.st[data-step="${terkunci}"]`);
      assert(!(await pg.$('.lock')), `${k.id}: ${terkunci} masih terkunci setelah jawaban dikirim`);
      await pg.click('.st[data-step="lembar"]');
      await pg.click('#panel [data-act="gantiKasus"]');
    }
    assert.deepEqual(errs, [], `${w}px: galat halaman`);
    await pg.close();
  }
  await b.close();
  console.log('✓ manajer-energi: peramban 1280/390 px, lima kasus bernilai 100, tanpa luapan');
}
console.log(`✓ manajer-energi: 9 unit SKKNI = acuan, TOE/ambang PP 33/2023, SEU + baseline regresi, evaluasi CUSUM, NPV/LCC, kepatuhan Permen ESDM 8/2025, ${M.KASUS.length} kasus, halaman, pendaftaran S6/S24`);
