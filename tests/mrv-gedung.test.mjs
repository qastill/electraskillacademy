// Penjaga Praktikum MRV Karbon Gedung. Dijalankan: node tests/mrv-gedung.test.mjs
//
// Latar: pemilik platform meminta praktikum MRV berbahasa Indonesia dengan alur
// seperti ALCBT MRV Tool, dengan cakupan stok gedung nasional Indonesia (BAU vs
// kebijakan vs Net Zero 2060) dan siklus ukur-lapor-verifikasi portofolio
// gedung, ditambah kasus latihan berpenilaian. Mesin hitung ada di
// mrv-gedung-engine.js, kasus di mrv-gedung-kasus.js, antarmuka di
// mrv-gedung.html.
//
// Yang dijaga:
//   1. model nasional: pembanding intensitas 2025 sama dengan tabel ALCBT
//      (Hunian 34,8; Komersial 66,5; Institusional 62,9; nasional 41,8
//      kgCO2e/m²), emisi operasional 2025 = Σ luas × IKE × FE, jalur acuan
//      turun linear ke nol pada tahun net zero, dan tiap tuas dinilai sendiri
//      terhadap BAU;
//   2. portofolio: aturan struktural GHG Protocol (dijual keluar dari kedua
//      tahun, akuisisi masuk tahun dasar, gedung baru tidak menghitung ulang
//      tahun dasar), IKE like-for-like dibobot luas, target linear;
//   3. verifikasi: temuan MWh/kWh, bulan kurang, gedung dijual, faktor emisi,
//      pengecoh data estimasi kecil tidak ditandai, salah saji terhadap emisi
//      yang DILAPORKAN, dan opini mengikuti ambang 5%;
//   4. kasus: kunci = 100, kosong = 0, mencentang semua tidak dapat nilai
//      penuh, bobot tiap kasus 100, kunci tidak ambigu;
//   5. halaman memuat mesin dan kasus, mencantumkan atribusi tanpa merek
//      GGGI/ALCBT di judul, terdaftar sebagai simulator S6 dan di S24 dengan
//      panduan lab, dan menautkan Handbook;
//   6. bila BASE diberikan (server lokal), tiga kasus dikerjakan di Chromium
//      1280 dan 390 px tanpa galat dan tanpa luapan horizontal.

import { sebagaiMember } from './bantu-akses.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const M = require(path.join(ROOT, 'mrv-gedung-engine.js'));
require(path.join(ROOT, 'mrv-gedung-kasus.js'))(M);

const dekat = (a, b, tol, pesan) => assert(Math.abs(a - b) <= tol, `${pesan}: ${a} bukan ${b} (±${tol})`);

// ---------------------------------------------------------------- 1. nasional
const N0 = M.nasionalKosong();
const H0 = M.hitungNasional(N0);
const pembanding = { hunian: 34.8, komersial: 66.5, institusional: 62.9 };
for (const x of H0.intensitas) dekat(M.r1(x.total), pembanding[x.tipe], 0.05, `intensitas ${x.tipe}`);
dekat(M.r1(H0.intensitasNas), 41.8, 0.05, 'intensitas nasional');

// Emisi operasional 2025 dengan tangan: Σ luas (juta m²) × IKE × FE ÷ 1000 = Mt.
const D = M.DASAR_ALCBT;
const op2025 = M.URUT_NAS.reduce((s, k) => s + D.tipe[k].luas * D.tipe[k].ike, 0) * D.fe0 / 1000;
dekat(H0.bau.op[0], op2025, 1e-6, 'emisi operasional 2025');
dekat(M.r1(op2025), 173.4, 0.05, 'emisi operasional 2025 (Mt)');
dekat(M.r1(H0.bau.emb[0]), 47.3, 0.05, 'embodied 2025 (Mt)');

// Jalur acuan: linear ke nol pada 2060, tetap nol sesudahnya.
const i2060 = 2060 - M.T0;
dekat(H0.acuan[0], H0.bau.total[0], 1e-9, 'acuan 2025');
dekat(H0.acuan[i2060], 0, 1e-9, 'acuan 2060');
dekat(H0.acuan[2040 - M.T0], H0.bau.total[0] * (1 - 15 / 35), 1e-9, 'acuan 2040');

// FE: BAU turun 0,5%/tahun, NZ linear ke nol.
dekat(M.feTahun(D, { aktif: false }, 2035), D.fe0 * Math.pow(0.995, 10), 1e-12, 'FE BAU 2035');
dekat(M.feTahun(D, { aktif: true, mode: 'nz' }, 2060), 0, 1e-12, 'FE NZ 2060');
dekat(M.feTahun(D, { aktif: true, mode: 'sendiri', fe2030: 0.7, fe2040: 0.5, fe2050: '', fe2060: '' }, 2035), 0.6, 1e-12, 'FE target sendiri 2035');

// Tuas dinilai sendiri terhadap BAU; tuas mati tidak menyumbang.
const N1 = M.nasionalKosong();
N1.kebijakan.retrofit.aktif = false;
const H1 = M.hitungNasional(N1);
const tRet = H1.tuas.find(t => t.id === 'retrofit');
assert(!tRet.aktif && tRet.hemat.every(x => x === 0), 'tuas retrofit mati masih menyumbang');
assert(H1.tuas.find(t => t.id === 'grid').hemat[2050 - M.T0] > 0, 'listrik bersih tidak menurunkan emisi');
// Kelas ambisi mengikuti ambang ALCBT.
assert.equal(M.kelasAmbisi('operasional', 2030, 40).label, 'Moderat');
assert.equal(M.kelasAmbisi('operasional', 2030, 19).kode, 'bau');
assert.equal(M.kelasAmbisi('embodied', 2050, 90).label, 'Mendekati nol');

// ---------------------------------------------------------------- 2. portofolio
function gd(id, status, dasar, lapor, ekstra = {}) {
  const g = M.gedungKosong(id);
  g.nama = id; g.status = status;
  Object.assign(g.dasar, dasar || {}); Object.assign(g.lapor, lapor || {});
  return Object.assign(g, ekstra);
}
const P = M.portofolioKosong();
P.gedung = [
  gd('tetap', 'tetap', { luas: 1000, kwh: 200000 }, { luas: 1000, kwh: 180000 }),
  gd('jual', 'dijual', { luas: 1000, kwh: 300000 }, {}),
  gd('beli', 'akuisisi', { luas: 500, kwh: 100000 }, { luas: 500, kwh: 90000 }),
  gd('baru', 'baru', {}, { luas: 2000, kwh: 100000 }),
];
const HP = M.hitungPortofolio(P);
const fe = M.FE_PORTO;
dekat(HP.emDasar, (200000 + 100000) * fe / 1000, 1e-9, 'tahun dasar: tetap + akuisisi, tanpa gedung dijual');
dekat(HP.emLapor, (180000 + 90000 + 100000) * fe / 1000, 1e-9, 'tahun laporan: tanpa gedung dijual, gedung baru ikut');
dekat(HP.emDasarMentah, (200000 + 300000 + 100000) * fe / 1000, 1e-9, 'tahun dasar mentah');
dekat(HP.ikeLflDasar, 300000 / 1500, 1e-9, 'IKE like-for-like dasar dibobot luas');
dekat(HP.ikeLflLapor, 270000 / 1500, 1e-9, 'IKE like-for-like laporan');
dekat(HP.turunIke, 10, 1e-9, 'penurunan IKE like-for-like');
dekat(HP.wajib, 20 * 2 / 7, 1e-9, 'target linear 2023→2030 di 2025');
assert(HP.sesuai, 'turun 10% > wajib 5,7% harus sesuai jalur');
// Bahan bakar: 100 kg LPG memakai NCV dan FE IPCC dari mesin.
const T1 = M.hitungTahun({ luas: 100, kwh: 0, lpg: 100 }, fe);
dekat(T1.emBbm, 100 * M.BBM.lpg.kwhPerSatuan * M.BBM.lpg.efKgPerKwh / 1000, 1e-12, 'emisi LPG');

// ---------------------------------------------------------------- 3. verifikasi
const V0 = M.portofolioKosong();
V0.fe = { dasar: 0.87, lapor: 0.78, acuan: 0.78 };
V0.gedung = [
  gd('mwh', 'tetap', { luas: 10000, kwh: 2000000 }, { luas: 10000, kwh: 1900 }),
  gd('sebelas', 'tetap', { luas: 5000, kwh: 1000000 }, { luas: 5000, kwh: 880000, bulan: 11 }),
  gd('hilang', 'tetap', { luas: 4000, kwh: 800000 }, {}),
  gd('kira', 'tetap', { luas: 500, kwh: 100000 }, { luas: 500, kwh: 98000, sumber: 'estimasi' }),
];
const V = M.verifikasi(V0);
const idT = V.temuan.map(t => t.id).sort();
assert.deepEqual(idT, ['bulan-sebelas-lapor', 'fe-dasar', 'satuan-mwh-lapor', 'struktur-hilang'].sort(), `temuan: ${idT}`);
assert(!idT.some(x => x.startsWith('estimasi')), 'data estimasi kecil (<5% energi) tidak boleh ditandai');
const K = V.terkoreksi;
dekat(K.emDasar, (2000000 + 1000000 + 100000) * 0.78 / 1000, 1e-6, 'tahun dasar terkoreksi');
dekat(K.emLapor, (1900000 + 960000 + 98000) * 0.78 / 1000, 1e-6, 'tahun laporan terkoreksi');
const dil = V.dilaporkan;
dekat(V.salahSaji.lapor, (dil.emLapor - K.emLapor) / dil.emLapor * 100, 1e-9, 'salah saji dibagi emisi DILAPORKAN');
assert.equal(V.opini, 'tidak', 'salah saji > 5% harus tidak terverifikasi');
// Portofolio tanpa masalah: tanpa temuan.
const V2 = M.portofolioKosong();
V2.gedung = [gd('x', 'tetap', { luas: 10000, kwh: 2000000 }, { luas: 10000, kwh: 1900000 })];
const V2b = M.verifikasi(V2);
assert.equal(V2b.opini, 'ok', 'portofolio bersih harus terverifikasi');
// Koreksi yang diterapkan menghilangkan temuan yang bisa dikoreksi.
const sisa = M.periksa(V.proyekTerkoreksi).filter(t => t.koreksi);
assert.deepEqual(sisa.map(t => t.id), [], 'setelah koreksi masih ada temuan terkoreksi');
// Hanya temuan catatan → opini dengan catatan.
const V3 = M.portofolioKosong();
V3.gedung = [gd('besar', 'tetap', { luas: 1000, kwh: 200000 }, { luas: 1080, kwh: 200000 })];
const V3b = M.verifikasi(V3);
assert.deepEqual(V3b.temuan.map(t => t.jenis), ['luas']);
assert.equal(V3b.opini, 'catatan');

// ---------------------------------------------------------------- 4. kasus
assert.equal(M.KASUS.length, 3, 'harus ada 3 kasus');
assert.deepEqual(M.KASUS.map(k => k.id).sort(), ['nasional', 'pemda', 'verifikasi']);
for (const k of M.KASUS) {
  const S = M.soalKasus(k);
  assert(S.length >= 5, `${k.id}: soal terlalu sedikit`);
  assert.equal(S.reduce((s, x) => s + x.bobot, 0), 100, `${k.id}: bobot bukan 100`);
  for (const s of S) assert(s.cara && s.cara.length > 20, `${k.id}/${s.id}: pembahasan kosong`);
  const kunci = Object.fromEntries(S.map(s => [s.id, s.kunci]));
  assert.equal(M.nilaiJawaban(S, kunci).skor, 100, `${k.id}: kunci tidak bernilai 100`);
  assert.equal(M.nilaiJawaban(S, {}).skor, 0, `${k.id}: jawaban kosong bukan 0`);
  const semua = {};
  for (const s of S) semua[s.id] = s.jenis === 'centang' ? s.pilihan.map(o => o.id) : s.kunci;
  if (S.some(s => s.jenis === 'centang')) assert(M.nilaiJawaban(S, semua).skor < 100, `${k.id}: mencentang semua dapat nilai penuh`);
  assert(Array.isArray(k.kunci) && k.kunci.length, `${k.id}: langkah terkunci tidak ditentukan`);
}
// Kunci tidak ambigu.
const kn = M.KASUS.find(k => k.id === 'nasional');
const hn = M.hitungNasional(kn.data.nasional);
const sisi = hn.tuas.filter(t => ['baru', 'retrofit', 'material'].includes(t.id)).map(t => t.hemat[2050 - M.T0]).sort((a, b) => b - a);
assert(sisi[0] / sisi[1] >= 1.15, `kasus nasional: tuas terbesar sisi gedung tidak unggul jelas (${sisi})`);
const kv = M.KASUS.find(k => k.id === 'verifikasi');
const vv = M.verifikasi(kv.data.portofolio);
assert.equal(vv.opini, 'tidak');
assert(vv.temuan.length >= 4 && !vv.temuan.some(t => t.jenis === 'estimasi'), 'kasus verifikasi: pengecoh estimasi ikut ditandai');
const kp = M.KASUS.find(k => k.id === 'pemda');
const hp = M.hitungPortofolio(kp.data.portofolio);
assert(hp.turunEmisi < 0 && hp.turunIke > 0, 'kasus pemda harus menunjukkan emisi naik tetapi IKE like-for-like turun');
assert(!hp.sesuai, 'kasus pemda harus tertinggal dari jalur');

// ---------------------------------------------------------------- 5. halaman
const html = fs.readFileSync(path.join(ROOT, 'mrv-gedung.html'), 'utf8');
assert(/<script src="mrv-gedung-engine\.js"><\/script>\s*<script src="mrv-gedung-kasus\.js"><\/script>/.test(html), 'halaman tidak memuat mesin dan kasus');
assert(/tidak berafiliasi dengan GGGI/.test(M.METODE.atribusi) && /ALCBT MRV Tool/.test(M.METODE.atribusi), 'atribusi ALCBT tidak lengkap');
assert(html.includes('M.METODE.atribusi'), 'halaman tidak menampilkan atribusi');
assert(!/<title>[^<]*(ALCBT|GGGI|HEAT)/i.test(html), 'judul halaman tidak boleh memakai merek ALCBT/GGGI');
assert(/<html lang="id">/.test(html));
assert(html.includes('href="handbook-karbon-gedung.html"'), 'halaman tidak menautkan Handbook');
assert(!/sertifikat resmi|bersertifikat/i.test(html), 'halaman tidak boleh menjanjikan sertifikasi');
const index = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
assert(/\{ id: 'mrv-gedung', jalur: 'S6',[^\n]*embed: 'mrv-gedung\.html' \}/.test(index), 'simulator mrv-gedung belum terdaftar di S6');
assert(/S24: \{ sim: \[[^\]]*'mrv-gedung'/.test(fs.readFileSync(path.join(ROOT, 'academy-labs.js'), 'utf8')), 'S24 belum merujuk mrv-gedung');
assert(fs.readFileSync(path.join(ROOT, 'data', 'lab-panduan.js'), 'utf8').includes("'mrv-gedung': {"), 'panduan lab mrv-gedung belum ada');

// ---------------------------------------------------------------- 6. peramban (opsional)
const BASE = process.env.BASE || process.env.ESA_URL || '';
if (BASE) {
  let chromium;
  try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require('/opt/node-tools/node_modules/playwright')); }
  const b = await chromium.launch();
  for (const w of [1280, 390]) {
    const pg = await sebagaiMember(await b.newPage({ viewport: { width: w, height: 860 } }));
    const errs = [];
    pg.on('pageerror', e => errs.push(e.message));
    await pg.goto(BASE + '/mrv-gedung.html');
    await pg.evaluate(() => localStorage.clear());
    await pg.reload();
    // Mode alat: semua langkah terbuka tanpa luapan.
    for (const s of await pg.$$eval('.st', a => a.map(x => x.dataset.step))) {
      await pg.click(`.st[data-step="${s}"]`);
      const luap = await pg.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      assert(luap <= 0, `${w}px alat ${s}: luapan horizontal ${luap}px`);
    }
    await pg.click('[data-mode="kasus"]');
    for (const id of ['nasional', 'pemda', 'verifikasi']) {
      await pg.click(`[data-kasus="${id}"]`);
      const terkunci = id === 'nasional' ? 'n-target' : 'p-hasil';
      await pg.click(`.st[data-step="${terkunci}"]`);
      assert(await pg.$('.lock'), `${id}: ${terkunci} harus terkunci sebelum jawaban dikirim`);
      for (const s of await pg.$$eval('.st', a => a.map(x => x.dataset.step))) {
        await pg.click(`.st[data-step="${s}"]`);
        const luap = await pg.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        assert(luap <= 0, `${w}px ${id} ${s}: luapan horizontal ${luap}px`);
      }
      await pg.click('.st[data-step="jawaban"]');
      const kunci = await pg.evaluate(k => { const M = window.MrvGedung; return M.soalKasus(M.KASUS.find(x => x.id === k)).map(q => ({ id: q.id, jenis: q.jenis, kunci: q.kunci })); }, id);
      for (const q of kunci) {
        if (q.jenis === 'angka') await pg.fill(`input[data-jw="${q.id}"]`, q.kunci.toFixed(2).replace('.', ','));
        else if (q.jenis === 'pilih') await pg.check(`input[data-jw="${q.id}"][value="${q.kunci}"]`);
        else for (const v of q.kunci) await pg.check(`input[data-jwc="${q.id}"][value="${v}"]`);
      }
      await pg.click('[data-act="kirim"]');
      assert.equal((await pg.textContent('.skor .ring span')).trim(), '100', `${w}px ${id}: skor kunci bukan 100`);
      await pg.click(`.st[data-step="${terkunci}"]`);
      assert(!(await pg.$('.lock')), `${id}: ${terkunci} masih terkunci setelah jawaban dikirim`);
      if (id === 'verifikasi') {
        await pg.click('.st[data-step="p-verifikasi"]');
        assert(/Tidak terverifikasi/.test(await pg.textContent('#panel')), 'opini kasus verifikasi tidak tampil');
      }
      await pg.click('.st[data-step="lembar"]');
      await pg.click('#panel [data-act="gantiKasus"]');
    }
    assert.deepEqual(errs, [], `${w}px: galat halaman`);
    await pg.close();
  }
  await b.close();
  console.log('✓ mrv-gedung: peramban 1280/390 px, tiga kasus bernilai 100, tanpa luapan');
}
console.log(`✓ mrv-gedung: model nasional (pembanding ALCBT, operasional 2025 ${M.r1(op2025)} Mt), portofolio GHG Protocol, verifikasi + materialitas, ${M.KASUS.length} kasus, halaman, pendaftaran S6/S24`);
