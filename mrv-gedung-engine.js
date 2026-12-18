/*
 * mrv-gedung-engine.js
 * Mesin hitung Praktikum MRV Karbon Gedung (Electra Skill Academy).
 *
 * Dua bagian:
 *  1. Model nasional: proyeksi emisi stok gedung Indonesia 2025–2070
 *     (operasional B6 + embodied A1–A3) untuk skenario BAU dan paket
 *     kebijakan, dibandingkan dengan jalur acuan net zero.
 *  2. Portofolio (siklus Measure–Report–Verify): emisi dan IKE sekumpulan
 *     gedung milik pemda atau perusahaan, penyesuaian tahun dasar,
 *     lintasan target, pemeriksaan verifikasi, dan opini.
 *
 * Alur dan data dasar diadaptasi dari ALCBT MRV Tool (dikembangkan HEAT
 * GmbH untuk proyek ALCBT yang dipimpin GGGI, didanai IKI). Berkas ini kode
 * baru dan tidak berafiliasi dengan GGGI maupun HEAT. Perbedaan dari alat
 * sumber dicatat di METODE.beda.
 *
 * Tanpa dependensi. Dipakai oleh mrv-gedung.html (browser) dan
 * tests/mrv-gedung.test.mjs (Node).
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.MrvGedung = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const T0 = 2025;          // tahun dasar model nasional
  const T_AKHIR = 2070;
  const TONGGAK = [2025, 2030, 2040, 2050, 2060, 2070];
  const UMUR = 50;          // tahun, untuk karbon embodied tahunan (anualisasi)
  const MMBTU_KWH = 293.07;

  // ---------------------------------------------------------------------
  // Data dasar nasional Indonesia (tabel Country Parameter Sources ALCBT
  // MRV Tool, diakses 18 Desember 2026).
  // luas: juta m²; ike: kWh/m²/tahun; ec: kgCO2e/m² (A1–A3); tumbuh: %/tahun
  // ---------------------------------------------------------------------
  const TIPE_NAS = {
    hunian:        { label: 'Hunian' },
    komersial:     { label: 'Komersial' },
    institusional: { label: 'Institusional' },
  };
  const URUT_NAS = ['hunian', 'komersial', 'institusional'];
  const DASAR_ALCBT = {
    tipe: {
      hunian:        { luas: 4103.98, ike: 32.66, ec: 459.04, tumbuh: 2 },
      komersial:     { luas: 861.01,  ike: 73.43, ec: 442.61, tumbuh: 2 },
      institusional: { luas: 340.99,  ike: 69.23, ec: 430,    tumbuh: 2 },
    },
    fe0: 0.785,     // kgCO2e/kWh, faktor emisi jaringan listrik 2025
    tNz: 2060,      // tahun net zero Indonesia (LT-LEDS)
  };

  // Tingkat ambisi ALCBT MRV Tool: persen penurunan intensitas terhadap BAU
  // untuk gedung baru di tiap tonggak.
  const TINGKAT = ['Minimum', 'Moderat', 'Ambisius', 'Mendekati nol'];
  const AMBISI = {
    operasional: { 2030: [20, 40, 60, 80], 2040: [22, 44, 66, 88], 2050: [23, 47, 70, 93] },
    embodied:    { 2030: [18, 35, 53, 70], 2040: [20, 40, 60, 80], 2050: [23, 45, 68, 90] },
  };

  const RETROFIT_HEMAT = 40;     // % penghematan energi gedung yang diretrofit
  const RETROFIT_EC = 40;        // kgCO2e/m² karbon embodied pekerjaan retrofit

  // ---------------------------------------------------------------------
  // Pembantu
  // ---------------------------------------------------------------------
  const num = (v, d = 0) => {
    if (v === '' || v === null || v === undefined) return d;
    const n = typeof v === 'number' ? v : parseFloat(String(v).replace(',', '.'));
    return Number.isFinite(n) ? n : d;
  };
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const salin = o => JSON.parse(JSON.stringify(o));
  const r1 = x => Math.round(x * 10) / 10;

  // Interpolasi linear antartitik [[tahun, nilai], ...]; tetap di luar rentang.
  function interp(titik, y) {
    if (y <= titik[0][0]) return titik[0][1];
    for (let i = 1; i < titik.length; i++) {
      const [x1, v1] = titik[i];
      if (y <= x1) {
        const [x0, v0] = titik[i - 1];
        return v0 + (v1 - v0) * (y - x0) / (x1 - x0);
      }
    }
    return titik[titik.length - 1][1];
  }

  // Kelas ambisi sebuah persen penurunan di tonggak tertentu.
  function kelasAmbisi(jenis, tahun, persen) {
    const ambang = AMBISI[jenis][tahun];
    if (!ambang) return null;
    let k = -1;
    ambang.forEach((a, i) => { if (persen >= a - 1e-9) k = i; });
    return k < 0 ? { kode: 'bau', label: 'Di bawah Minimum' } : { kode: 'k' + k, label: TINGKAT[k], idx: k };
  }

  // ---------------------------------------------------------------------
  // 1. Model nasional
  // ---------------------------------------------------------------------
  function nasionalKosong() {
    return {
      dasar: salin(DASAR_ALCBT),
      kebijakan: {
        grid:     { aktif: true, mode: 'nz', fe2030: '', fe2040: '', fe2050: '', fe2060: '' },
        baru:     { aktif: true, p2030: 20, p2040: 22, p2050: 23 },
        retrofit: { aktif: true, mulai: 2027, laju: 1.5 },
        material: { aktif: true, p2030: 18, p2040: 20, p2050: 23 },
      },
    };
  }

  const TUAS = {
    grid:     { label: 'Listrik bersih (jaringan PLN)' },
    baru:     { label: 'Standar energi gedung baru' },
    retrofit: { label: 'Retrofit gedung lama' },
    material: { label: 'Material rendah karbon' },
  };
  const URUT_TUAS = ['grid', 'baru', 'retrofit', 'material'];

  // Lintasan faktor emisi jaringan menurut mode.
  function feTahun(dasar, grid, y) {
    const fe0 = num(dasar.fe0, DASAR_ALCBT.fe0);
    const t = y - T0;
    const bau = fe0 * Math.pow(0.995, t);
    if (!grid || !grid.aktif || grid.mode === 'bau') return bau;
    if (grid.mode === 'nz') {
      const span = Math.max(1, num(dasar.tNz, 2060) - T0);
      return fe0 * Math.max(0, 1 - t / span);
    }
    // Target sendiri: interpolasi linear, kolom kosong mengikuti BAU.
    const pt = [[T0, fe0]];
    [2030, 2040, 2050, 2060].forEach(th => {
      const v = grid['fe' + th];
      pt.push([th, v === '' || v == null ? fe0 * Math.pow(0.995, th - T0) : Math.max(0, num(v))]);
    });
    return interp(pt, y);
  }

  function persenTuas(tuas, y) {
    if (!tuas || !tuas.aktif) return 0;
    return clamp(interp([[T0, 0], [2030, num(tuas.p2030)], [2040, num(tuas.p2040)], [2050, num(tuas.p2050)]], y), 0, 100) / 100;
  }

  // Jalankan satu skenario. kb = objek kebijakan (tuas nonaktif = BAU).
  function jalankan(dasar, kb) {
    const span = T_AKHIR - T0;
    const tahun = [];
    for (let y = T0; y <= T_AKHIR; y++) tahun.push(y);
    const per = {};
    const totOp = new Array(span + 1).fill(0), totEmb = new Array(span + 1).fill(0), totGwh = new Array(span + 1).fill(0);
    const totLuas = new Array(span + 1).fill(0);
    const fe = tahun.map(y => feTahun(dasar, kb.grid, y));
    const ret = kb.retrofit || {};
    const retAktif = !!ret.aktif && num(ret.laju) > 0;
    const mulai = num(ret.mulai, 2027), laju = clamp(num(ret.laju), 0, 100) / 100;

    URUT_NAS.forEach(k => {
      const d = dasar.tipe[k];
      const A0 = num(d.luas), ike = num(d.ike), ec = num(d.ec), r = num(d.tumbuh) / 100;
      const op = [], emb = [], gwh = [], luas = [];
      // Kohort gedung baru: luas dan IKE per tahun dibangun.
      let gwhBaru = 0;
      let Rprev = 0;
      for (let i = 0; i <= span; i++) {
        const y = T0 + i;
        const A = A0 * Math.pow(1 + r, i);
        const Aprev = A0 * Math.pow(1 + r, i - 1);
        const dibangun = A - Aprev;
        if (i > 0) gwhBaru += dibangun * ike * (1 - persenTuas(kb.baru, y));
        const R = retAktif && y >= mulai ? Math.min(A0, A0 * laju * (y - mulai + 1)) : 0;
        const gwhLama = (A0 - R) * ike + R * ike * (1 - RETROFIT_HEMAT / 100);
        const g = gwhLama + gwhBaru;
        const pMat = persenTuas(kb.material, y);
        const e = (dibangun * ec * (1 - pMat) + (R - Rprev) * RETROFIT_EC) / 1000;
        Rprev = R;
        const o = g * fe[i] / 1000;
        op.push(o); emb.push(e); gwh.push(g); luas.push(A);
        totOp[i] += o; totEmb[i] += e; totGwh[i] += g; totLuas[i] += A;
      }
      per[k] = { op, emb, gwh, luas, total: op.map((x, i) => x + emb[i]) };
    });
    const total = totOp.map((x, i) => x + totEmb[i]);
    return { tahun, fe, op: totOp, emb: totEmb, gwh: totGwh, luas: totLuas, total, per };
  }

  const KB_BAU = { grid: { aktif: false }, baru: { aktif: false }, retrofit: { aktif: false }, material: { aktif: false } };

  function hitungNasional(n) {
    const dasar = n.dasar, kb = n.kebijakan;
    const bau = jalankan(dasar, KB_BAU);
    const pol = jalankan(dasar, kb);
    const iT = y => y - T0;
    const span = Math.max(1, num(dasar.tNz, 2060) - T0);
    const total0 = bau.total[0];
    const acuan = bau.tahun.map(y => total0 * Math.max(0, 1 - (y - T0) / span));

    // Kontribusi tiap tuas: dijalankan sendiri terhadap BAU.
    const tuas = URUT_TUAS.map(id => {
      const aktif = !!(kb[id] && kb[id].aktif) && !(id === 'grid' && kb.grid.mode === 'bau');
      const kbSendiri = salin(KB_BAU);
      if (aktif) kbSendiri[id] = salin(kb[id]);
      const s = aktif ? jalankan(dasar, kbSendiri) : bau;
      const hemat = s.total.map((x, i) => bau.total[i] - x);
      return { id, label: TUAS[id].label, aktif, hemat, kum2060: kumulatif(hemat, bau.tahun, 2060) };
    });
    const hematPaket = bau.total.map((x, i) => x - pol.total[i]);

    const tonggak = TONGGAK.map(y => {
      const i = iT(y);
      return {
        tahun: y, bau: bau.total[i], kebijakan: pol.total[i], acuan: acuan[i],
        op: pol.op[i], emb: pol.emb[i], twh: pol.gwh[i] / 1000, fe: pol.fe[i], feBau: bau.fe[i],
        turunBau: bau.total[i] > 0 ? (bau.total[i] - pol.total[i]) / bau.total[i] * 100 : 0,
        selisihAcuan: pol.total[i] - acuan[i],
        sesuai: pol.total[i] <= acuan[i] + 1e-9,
      };
    });

    // Intensitas per m² 2025 (pembanding ALCBT): operasional dan embodied tahunan.
    const intensitas = URUT_NAS.map(k => {
      const d = dasar.tipe[k];
      const op = num(d.ike) * num(dasar.fe0);
      const emb = num(d.ec) / UMUR;
      return { tipe: k, label: TIPE_NAS[k].label, op, emb, total: op + emb };
    });
    const luas0 = URUT_NAS.reduce((s, k) => s + num(dasar.tipe[k].luas), 0);
    const intensitasNas = luas0 > 0 ? intensitas.reduce((s, x, j) => s + x.total * num(dasar.tipe[URUT_NAS[j]].luas), 0) / luas0 : 0;

    // Kelas ambisi tuas standar gedung baru dan material.
    const ambisi = { baru: {}, material: {} };
    [2030, 2040, 2050].forEach(y => {
      ambisi.baru[y] = kb.baru && kb.baru.aktif ? kelasAmbisi('operasional', y, num(kb.baru['p' + y])) : null;
      ambisi.material[y] = kb.material && kb.material.aktif ? kelasAmbisi('embodied', y, num(kb.material['p' + y])) : null;
    });

    const terbesar2050 = tuas.reduce((a, x) => (x.hemat[iT(2050)] > (a ? a.hemat[iT(2050)] : -Infinity) ? x : a), null);
    const jumlahSendiri2050 = tuas.reduce((s, x) => s + x.hemat[iT(2050)], 0);

    return {
      bau, kebijakan: pol, acuan, tuas, hematPaket, tonggak, intensitas, intensitasNas, ambisi,
      terbesar2050: terbesar2050 ? terbesar2050.id : null, jumlahSendiri2050,
      kumPaket2060: kumulatif(hematPaket, bau.tahun, 2060),
      porsiEmb: {
        2025: pol.emb[0] / pol.total[0],
        2050: pol.total[iT(2050)] > 0 ? pol.emb[iT(2050)] / pol.total[iT(2050)] : 0,
      },
    };
  }

  function kumulatif(seri, tahun, sampai) {
    let s = 0;
    tahun.forEach((y, i) => { if (y <= sampai) s += seri[i]; });
    return s;
  }

  // ---------------------------------------------------------------------
  // 2. Portofolio (Measure–Report–Verify)
  // ---------------------------------------------------------------------
  // Bahan bakar: nilai kalor bersih dan faktor emisi CO2 bawaan IPCC 2006,
  // sama dengan Praktikum Audit Energi Gedung.
  const BBM = {
    lpg:   { label: 'LPG', satuan: 'kg', kwhPerSatuan: 47.3 / 3.6, efKgPerKwh: 63.1 * 3.6 / 1000 },
    solar: { label: 'Solar', satuan: 'liter', kwhPerSatuan: 43.0 / 3.6 * 0.84, efKgPerKwh: 74.1 * 3.6 / 1000 },
    gas:   { label: 'Gas bumi', satuan: 'MMBTU', kwhPerSatuan: MMBTU_KWH, efKgPerKwh: 56.1 * 3.6 / 1000 },
  };
  const URUT_BBM = ['lpg', 'solar', 'gas'];

  const TIPE_PORTO = {
    kantorPemerintah: { label: 'Kantor pemerintah', nas: 'institusional' },
    kantor:           { label: 'Kantor swasta', nas: 'komersial' },
    sekolah:          { label: 'Sekolah / kampus', nas: 'institusional' },
    rs:               { label: 'Rumah sakit / puskesmas', nas: 'institusional' },
    hotel:            { label: 'Hotel', nas: 'komersial' },
    ritel:            { label: 'Ritel / pusat belanja', nas: 'komersial' },
    hunian:           { label: 'Hunian / rusun', nas: 'hunian' },
    lainnya:          { label: 'Lainnya', nas: 'komersial' },
  };

  const STATUS = {
    tetap:    { label: 'Tetap (ada di kedua tahun)' },
    baru:     { label: 'Baru dibangun (pertumbuhan organik)' },
    akuisisi: { label: 'Akuisisi (dibeli / diambil alih)' },
    dijual:   { label: 'Dijual / ditutup' },
  };
  const SUMBER = { tagihan: 'Tagihan PLN', meter: 'Meter / submeter', estimasi: 'Estimasi' };

  const MATERIALITAS = 5;   // % salah saji yang dianggap material
  const FE_PORTO = 0.78;    // kgCO2e/kWh, sama dengan Praktikum Audit Gedung

  function dataTahunKosong() { return { luas: '', kwh: '', pv: '', lpg: '', solar: '', gas: '', bulan: 12, sumber: 'tagihan' }; }
  function gedungKosong(id) { return { id: id || 'g' + Math.random().toString(36).slice(2, 8), nama: '', tipe: 'kantorPemerintah', status: 'tetap', dasar: dataTahunKosong(), lapor: dataTahunKosong() }; }
  function portofolioKosong() {
    return {
      nama: '', tahunDasar: 2023, tahunLapor: 2025, tahunTarget: 2030,
      metrik: 'ike', targetPersen: 20,
      fe: { dasar: FE_PORTO, lapor: FE_PORTO, acuan: FE_PORTO },
      gedung: [],
    };
  }

  function proyekKosong() {
    return { v: 1, nasional: nasionalKosong(), portofolio: portofolioKosong() };
  }

  const ada = d => !!d && (num(d.luas) > 0 || num(d.kwh) > 0);

  // Hitung satu gedung di satu tahun.
  function hitungTahun(d, fe) {
    if (!ada(d)) return { ada: false, luas: 0, kwh: 0, pv: 0, kwhBbm: 0, energi: 0, emListrik: 0, emBbm: 0, emisi: 0, ike: 0, ikeListrik: 0 };
    const luas = num(d.luas), kwh = num(d.kwh), pv = num(d.pv);
    let kwhBbm = 0, emBbm = 0;
    URUT_BBM.forEach(b => {
      const q = num(d[b]);
      const e = q * BBM[b].kwhPerSatuan;
      kwhBbm += e; emBbm += e * BBM[b].efKgPerKwh / 1000;
    });
    const energi = kwh + pv + kwhBbm;
    const emListrik = kwh * fe / 1000;
    return {
      ada: true, luas, kwh, pv, kwhBbm, energi, emListrik, emBbm, emisi: emListrik + emBbm,
      ike: luas > 0 ? energi / luas : 0, ikeListrik: luas > 0 ? kwh / luas : 0,
      bulan: num(d.bulan, 12), sumber: d.sumber || 'tagihan',
    };
  }

  // Aturan perubahan struktural (GHG Protocol Corporate Standard):
  //  tetap    -> dihitung di tahun dasar dan tahun laporan
  //  akuisisi -> tahun dasar dihitung ulang: ditambahkan ke tahun dasar
  //  baru     -> pertumbuhan organik: tahun dasar TIDAK dihitung ulang
  //  dijual   -> tahun dasar dihitung ulang: dikeluarkan dari kedua tahun
  function ikutDasar(st) { return st === 'tetap' || st === 'akuisisi'; }
  function ikutLapor(st) { return st !== 'dijual'; }

  function hitungPortofolio(p) {
    const fe = p.fe || {};
    const feD = num(fe.dasar, FE_PORTO), feL = num(fe.lapor, FE_PORTO);
    const baris = (p.gedung || []).map(g => {
      const D = hitungTahun(g.dasar, feD), L = hitungTahun(g.lapor, feL);
      const st = g.status || 'tetap';
      const lfl = ikutDasar(st) && D.ada && L.ada;
      return {
        id: g.id, nama: g.nama || '(tanpa nama)', tipe: g.tipe, status: st, D, L,
        ikutDasar: ikutDasar(st), ikutLapor: ikutLapor(st), lfl,
        ubahIke: lfl && D.ike > 0 ? (L.ike - D.ike) / D.ike * 100 : null,
      };
    });
    const jum = (f) => baris.reduce((s, b) => s + f(b), 0);
    const emDasar = jum(b => (b.ikutDasar ? b.D.emisi : 0));
    const emLapor = jum(b => (b.ikutLapor ? b.L.emisi : 0));
    const emDasarMentah = jum(b => b.D.emisi);   // tanpa penyesuaian struktural
    const energiDasar = jum(b => (b.ikutDasar ? b.D.energi : 0));
    const energiLapor = jum(b => (b.ikutLapor ? b.L.energi : 0));
    const luasDasar = jum(b => (b.ikutDasar ? b.D.luas : 0));
    const luasLapor = jum(b => (b.ikutLapor ? b.L.luas : 0));
    const lflE_D = jum(b => (b.lfl ? b.D.energi : 0)), lflA_D = jum(b => (b.lfl ? b.D.luas : 0));
    const lflE_L = jum(b => (b.lfl ? b.L.energi : 0)), lflA_L = jum(b => (b.lfl ? b.L.luas : 0));
    const ikeLflDasar = lflA_D > 0 ? lflE_D / lflA_D : 0;
    const ikeLflLapor = lflA_L > 0 ? lflE_L / lflA_L : 0;
    const ikeSemuaLapor = luasLapor > 0 ? energiLapor / luasLapor : 0;
    const turunEmisi = emDasar > 0 ? (emDasar - emLapor) / emDasar * 100 : 0;
    const turunIke = ikeLflDasar > 0 ? (ikeLflDasar - ikeLflLapor) / ikeLflDasar * 100 : 0;
    const tD = num(p.tahunDasar), tL = num(p.tahunLapor), tT = num(p.tahunTarget);
    const target = num(p.targetPersen);
    const wajib = tT > tD ? target * clamp((tL - tD) / (tT - tD), 0, 1) : target;
    const capai = p.metrik === 'emisi' ? turunEmisi : turunIke;
    const lintasan = [];
    if (tT > tD) for (let y = tD; y <= tT; y++) lintasan.push({ tahun: y, persen: target * (y - tD) / (tT - tD) });
    return {
      baris, feD, feL, emDasar, emLapor, emDasarMentah, energiDasar, energiLapor, luasDasar, luasLapor,
      ikeLflDasar, ikeLflLapor, ikeSemuaLapor, turunEmisi, turunIke,
      intensitasDasar: luasDasar > 0 ? emDasar * 1000 / luasDasar : 0,
      intensitasLapor: luasLapor > 0 ? emLapor * 1000 / luasLapor : 0,
      wajib, capai, sesuai: capai >= wajib - 1e-9, lintasan,
      emListrikLapor: jum(b => (b.ikutLapor ? b.L.emListrik : 0)), emBbmLapor: jum(b => (b.ikutLapor ? b.L.emBbm : 0)),
    };
  }

  // --------------------------- verifikasi ------------------------------
  const JENIS_TEMUAN = {
    satuan:      { label: 'Kemungkinan salah satuan (MWh ditulis sebagai kWh)', tingkat: 'kritis' },
    bulan:       { label: 'Data kurang dari 12 bulan', tingkat: 'kritis' },
    struktur:    { label: 'Gedung tidak beroperasi di tahun laporan tetapi masih di tahun dasar', tingkat: 'kritis' },
    tanpaDasar:  { label: 'Gedung "tetap" tanpa data tahun dasar', tingkat: 'kritis' },
    akuisisi:    { label: 'Gedung akuisisi belum ditambahkan ke tahun dasar', tingkat: 'kritis' },
    fe:          { label: 'Faktor emisi berbeda dari aturan program', tingkat: 'kritis' },
    lonjakan:    { label: 'Perubahan IKE besar tanpa penjelasan', tingkat: 'catatan' },
    luas:        { label: 'Luas lantai berubah lebih dari 5%', tingkat: 'catatan' },
    estimasi:    { label: 'Porsi data estimasi lebih dari 5%', tingkat: 'catatan' },
  };

  const NAMA_TAHUN = { dasar: 'tahun dasar', lapor: 'tahun laporan' };
  const f2 = x => String(Math.round(x * 100) / 100).replace('.', ',');

  // Daftar temuan dari data apa adanya. Tiap temuan yang dapat dikoreksi
  // membawa resep koreksi yang dapat diterapkan dengan terapkanKoreksi().
  function periksa(p) {
    const H = hitungPortofolio(p);
    const T = [];
    const feA = num((p.fe || {}).acuan, FE_PORTO);
    ['dasar', 'lapor'].forEach(th => {
      const v = num((p.fe || {})[th], FE_PORTO);
      if (Math.abs(v - feA) > 0.0005) {
        T.push({ id: 'fe-' + th, jenis: 'fe', tahun: th,
          rinci: `Faktor emisi listrik ${NAMA_TAHUN[th]} ${f2(v)} kgCO₂e/kWh, sedangkan aturan program ${f2(feA)}. Pakai faktor yang sama untuk semua tahun agar perubahan emisi mencerminkan kinerja gedung, bukan perubahan faktor.`,
          koreksi: { tipe: 'fe', tahun: th, nilai: feA } });
      }
    });
    (p.gedung || []).forEach((g, gi) => {
      const b = H.baris[gi];
      const nama = b.nama;
      const satuanTahun = {};
      ['dasar', 'lapor'].forEach(th => {
        const R = th === 'dasar' ? b.D : b.L;
        if (!R.ada) return;
        if (R.kwh > 0 && R.luas > 0 && R.ikeListrik < 2) {
          satuanTahun[th] = true;
          T.push({ id: `satuan-${g.id}-${th}`, jenis: 'satuan', gedung: g.id, tahun: th,
            rinci: `${nama}, ${NAMA_TAHUN[th]}: listrik ${R.kwh.toLocaleString('id-ID')} untuk ${R.luas.toLocaleString('id-ID')} m² berarti ${f2(R.ikeListrik)} kWh/m²/tahun. Angka ini tidak masuk akal untuk gedung yang dipakai; kemungkinan isian dalam MWh.`,
            koreksi: { tipe: 'kali', gedung: g.id, tahun: th, kolom: ['kwh'], faktor: 1000 } });
        }
        const bl = num((g[th] || {}).bulan, 12);
        if (bl > 0 && bl < 12) {
          T.push({ id: `bulan-${g.id}-${th}`, jenis: 'bulan', gedung: g.id, tahun: th,
            rinci: `${nama}, ${NAMA_TAHUN[th]}: data hanya ${bl} bulan. Setahunkan (× 12/${bl}) atau lengkapi tagihan yang hilang.`,
            koreksi: { tipe: 'kali', gedung: g.id, tahun: th, kolom: ['kwh', 'pv', 'lpg', 'solar', 'gas'], faktor: 12 / bl } });
        }
      });
      const st = g.status || 'tetap';
      if ((st === 'tetap' || st === 'akuisisi') && b.D.ada && !b.L.ada) {
        T.push({ id: `struktur-${g.id}`, jenis: 'struktur', gedung: g.id,
          rinci: `${nama} punya data tahun dasar tetapi tidak ada data tahun laporan. Bila gedung dijual atau ditutup, tahun dasar harus dihitung ulang tanpa gedung ini. Membiarkannya membuat penurunan emisi tampak lebih besar.`,
          koreksi: { tipe: 'status', gedung: g.id, nilai: 'dijual' } });
      }
      if (st === 'tetap' && !b.D.ada && b.L.ada) {
        T.push({ id: `tanpaDasar-${g.id}`, jenis: 'tanpaDasar', gedung: g.id,
          rinci: `${nama} berstatus tetap tetapi tidak punya data tahun dasar. Bila gedung baru dibangun, tandai sebagai pertumbuhan organik. Bila dibeli, tambahkan data tahun dasarnya.`,
          koreksi: { tipe: 'status', gedung: g.id, nilai: 'baru' } });
      }
      if (st === 'akuisisi' && !b.D.ada && b.L.ada) {
        T.push({ id: `akuisisi-${g.id}`, jenis: 'akuisisi', gedung: g.id,
          rinci: `${nama} diakuisisi, jadi emisinya harus ditambahkan ke tahun dasar. Data tahun dasarnya kosong; pakai data pemilik lama atau, bila tidak ada, data tahun laporan sebagai perkiraan.`,
          koreksi: { tipe: 'salinDasar', gedung: g.id } });
      }
      if (b.D.ada && b.L.ada && !satuanTahun.dasar && !satuanTahun.lapor) {
        const lD = b.D.luas, lL = b.L.luas;
        if (lD > 0 && Math.abs(lL - lD) / lD > 0.05) {
          T.push({ id: `luas-${g.id}`, jenis: 'luas', gedung: g.id,
            rinci: `${nama}: luas berubah dari ${lD.toLocaleString('id-ID')} m² menjadi ${lL.toLocaleString('id-ID')} m². Minta dokumen perluasan atau renovasi; emisi total kedua tahun tidak sebanding langsung.`,
            koreksi: null });
        }
        const bD = num(g.dasar.bulan, 12), bL = num(g.lapor.bulan, 12);
        const ikeD = b.D.ike * (bD > 0 && bD < 12 ? 12 / bD : 1), ikeL = b.L.ike * (bL > 0 && bL < 12 ? 12 / bL : 1);
        const rasio = ikeD > 0 ? ikeL / ikeD : 1;
        if (rasio < 0.6 || rasio > 1 / 0.6) {
          T.push({ id: `lonjakan-${g.id}`, jenis: 'lonjakan', gedung: g.id,
            rinci: `${nama}: IKE berubah ${f2((rasio - 1) * 100)}% (setelah data disetahunkan). Minta penjelasan, misalnya perubahan jam operasi atau penggantian peralatan.`,
            koreksi: null });
        }
      }
    });
    // Porsi data estimasi dinilai terhadap energi portofolio setelah koreksi,
    // agar kesalahan satuan di gedung lain tidak membesarkan porsinya.
    const HK = hitungPortofolio(terapkanKoreksi(p, T));
    const totK = { dasar: 0, lapor: 0 };
    HK.baris.forEach(b => { totK.dasar += b.D.energi; totK.lapor += b.L.energi; });
    (p.gedung || []).forEach((g, gi) => {
      const b = HK.baris[gi];
      ['dasar', 'lapor'].forEach(th => {
        const R = th === 'dasar' ? b.D : b.L;
        if (!R.ada || (g[th] || {}).sumber !== 'estimasi' || !(totK[th] > 0)) return;
        const porsi = R.energi / totK[th] * 100;
        if (porsi > MATERIALITAS) {
          T.push({ id: `estimasi-${g.id}-${th}`, jenis: 'estimasi', gedung: g.id, tahun: th,
            rinci: `${b.nama}, ${NAMA_TAHUN[th]}: data estimasi mencakup ${f2(porsi)}% energi portofolio. Minta bukti tagihan atau meter.`,
            koreksi: null });
        }
      });
    });
    T.forEach(t => { const j = JENIS_TEMUAN[t.jenis]; t.judul = j.label; t.tingkat = j.tingkat; });

    // Dampak tiap koreksi bila diterapkan sendiri.
    T.forEach(t => {
      if (!t.koreksi) { t.dampak = null; return; }
      const H1 = hitungPortofolio(terapkanKoreksi(p, [t]));
      t.dampak = { dasar: H1.emDasar - H.emDasar, lapor: H1.emLapor - H.emLapor };
    });
    return T;
  }

  function terapkanKoreksi(p, temuan) {
    const q = salin(p);
    const byId = Object.fromEntries((q.gedung || []).map(g => [g.id, g]));
    (temuan || []).forEach(t => {
      const k = t && t.koreksi;
      if (!k) return;
      if (k.tipe === 'fe') { q.fe = q.fe || {}; q.fe[k.tahun] = k.nilai; return; }
      const g = byId[k.gedung];
      if (!g) return;
      if (k.tipe === 'kali') {
        const d = g[k.tahun];
        k.kolom.forEach(c => { if (d[c] !== '' && d[c] != null) d[c] = num(d[c]) * k.faktor; });
        if (k.kolom.length > 1) d.bulan = 12;
      } else if (k.tipe === 'status') {
        g.status = k.nilai;
      } else if (k.tipe === 'salinDasar') {
        g.dasar = salin(g.lapor);
      }
    });
    return q;
  }

  function verifikasi(p) {
    const temuan = periksa(p);
    const H = hitungPortofolio(p);
    const pk = terapkanKoreksi(p, temuan);
    const K = hitungPortofolio(pk);
    // Salah saji dinyatakan terhadap emisi yang dilaporkan (praktik umum
    // verifikasi: materialitas = 5% dari emisi total yang dilaporkan).
    const ss = (lapor, benar) => (lapor > 0 ? (lapor - benar) / lapor * 100 : (benar > 0 ? -100 : 0));
    const salahSaji = { dasar: ss(H.emDasar, K.emDasar), lapor: ss(H.emLapor, K.emLapor) };
    const maks = Math.max(Math.abs(salahSaji.dasar), Math.abs(salahSaji.lapor));
    const kritis = temuan.filter(t => t.tingkat === 'kritis').length;
    let opini;
    if (maks > MATERIALITAS) opini = 'tidak';
    else if (temuan.length) opini = 'catatan';
    else opini = 'ok';
    // Temuan dengan dampak tahun dasar terbesar dan tahun laporan terbesar.
    const terbesar = th => temuan.filter(t => t.dampak).reduce((a, t) => (Math.abs(t.dampak[th]) > (a ? Math.abs(a.dampak[th]) : 0) ? t : a), null);
    return {
      temuan, kritis, dilaporkan: H, terkoreksi: K, proyekTerkoreksi: pk, salahSaji, salahSajiMaks: maks,
      material: maks > MATERIALITAS, opini, label: OPINI[opini],
      terbesarDasar: (terbesar('dasar') || {}).id || null, terbesarLapor: (terbesar('lapor') || {}).id || null,
    };
  }

  const OPINI = {
    ok: 'Terverifikasi',
    catatan: 'Terverifikasi dengan catatan',
    tidak: 'Tidak terverifikasi (salah saji material)',
  };

  // ---------------------------------------------------------------------
  // Kasus latihan berpenilaian (data fiktif). Diisi oleh mrv-gedung-kasus.js.
  // Kunci dibangun dari hasil hitung data kasus sendiri sehingga selalu
  // konsisten dengan mesin hitung.
  // ---------------------------------------------------------------------
  const KASUS = [];

  function soalKasus(k) {
    if (typeof k.soal === 'function') return k.soal(api, k);
    return [];
  }

  function nilaiJawaban(soal, jawab) {
    let skor = 0;
    const rinci = soal.map(s => {
      const j = jawab ? jawab[s.id] : undefined;
      let benar = false, poin = 0;
      if (s.jenis === 'angka') {
        const v = num(j, NaN);
        if (Number.isFinite(v) && Number.isFinite(s.kunci)) {
          const tol = Math.abs(s.kunci) * s.toleransi / 100;
          benar = Math.abs(v - s.kunci) <= Math.max(tol, s.tolAbs != null ? s.tolAbs : 0.05);
        }
        poin = benar ? s.bobot : 0;
      } else if (s.jenis === 'pilih') {
        benar = j === s.kunci; poin = benar ? s.bobot : 0;
      } else if (s.jenis === 'centang') {
        const pilih = new Set(Array.isArray(j) ? j : []);
        const kunci = new Set(s.kunci);
        // Tiap centang tepat menambah, tiap centang salah mengurangi, dibagi
        // jumlah kunci. Tidak menjawab = 0; mencentang semua tidak menguntungkan.
        let tepat = 0, salah = 0;
        pilih.forEach(id => { if (kunci.has(id)) tepat++; else salah++; });
        poin = kunci.size ? s.bobot * Math.max(0, tepat - salah) / kunci.size : (pilih.size ? 0 : s.bobot);
        benar = tepat === kunci.size && salah === 0;
      }
      skor += poin;
      return { id: s.id, benar, poin, bobot: s.bobot, jawab: j };
    });
    return { skor: Math.round(skor * 10) / 10, lulus: skor >= 70, rinci };
  }

  const METODE = {
    atribusi: 'Alur dan data dasar diadaptasi dari ALCBT MRV Tool (dikembangkan HEAT GmbH untuk proyek ALCBT yang dipimpin GGGI, didanai IKI). Aplikasi ini kode baru dan tidak berafiliasi dengan GGGI maupun HEAT. Data dasar Indonesia diambil dari tabel Country Parameter Sources di ALCBT MRV Tool, diakses 18 Desember 2026.',
    beda: [
      'Model stok dibuat per kohort: gedung yang dibangun tahun tertentu membawa IKE standar tahun itu sampai 2070. Gedung lama tidak dibongkar.',
      'Embodied tahunan = luas yang dibangun tahun itu × karbon A1–A3 (bukan luas × laju tumbuh). Hasil 2025 hampir sama.',
      'Tuas standar gedung baru dan material dinyatakan sebagai persen penurunan terhadap IKE dan karbon dasar, lalu dipetakan ke tingkat ambisi Minimum sampai Mendekati nol milik ALCBT.',
      'Kontribusi tiap tuas dihitung dengan menjalankan tuas itu sendiri terhadap BAU. Jumlahnya tidak sama dengan penghematan paket karena tuas saling memengaruhi.',
      'Jalur acuan net zero ditarik lurus dari emisi total 2025 ke nol di tahun net zero. Ini garis bantu, bukan jalur resmi pemerintah.',
      'Hanya listrik jaringan untuk operasional nasional; refrigeran dan bahan bakar di gedung tidak dimodelkan. Portofolio memakai listrik PLN, PLTS, dan bahan bakar (IPCC 2006).',
      'Bagian portofolio dan verifikasi adalah tambahan Electra mengikuti aturan tahun dasar GHG Protocol Corporate Standard dan prinsip verifikasi ISO 14064-3; ALCBT MRV Tool tidak memilikinya.',
    ],
    rumus: [
      ['Luas stok', 'A(t) = A₀ × (1 + r)^(t − 2025); luas dibangun = A(t) − A(t − 1)'],
      ['Energi operasional', 'GWh = Σ luas (juta m²) × IKE (kWh/m²/tahun)'],
      ['Emisi operasional', 'MtCO₂e = GWh × FE (kgCO₂e/kWh) ÷ 1.000'],
      ['Embodied tahunan', 'MtCO₂e = luas dibangun × EC × (1 − p material) ÷ 1.000 + luas retrofit baru × 40 ÷ 1.000'],
      ['FE BAU', 'FE(t) = FE₀ × 0,995^(t − 2025)'],
      ['FE net zero', 'FE(t) = FE₀ × maks(0, 1 − (t − 2025) ÷ (tahun NZ − 2025))'],
      ['Jalur acuan', 'E(t) = E₂₀₂₅ × maks(0, 1 − (t − 2025) ÷ (tahun NZ − 2025))'],
      ['Intensitas per m²', 'operasional = IKE × FE; embodied tahunan = EC ÷ 50'],
      ['Emisi gedung', 'tCO₂e = kWh PLN × FE ÷ 1.000 + Σ bahan bakar × NCV × FE IPCC ÷ 1.000'],
      ['IKE portofolio', 'Σ energi ÷ Σ luas (dibobot luas, bukan rata-rata IKE)'],
      ['Target linear', 'penurunan wajib = target × (tahun laporan − tahun dasar) ÷ (tahun target − tahun dasar)'],
      ['Salah saji', '(dilaporkan − hitung ulang) ÷ dilaporkan × 100%; material bila lebih dari 5%'],
    ],
    sumber: [
      'ALCBT MRV Tool, Methodology dan Country Parameter Sources (mrvtool-alcbt.gggi.org), diakses 18 Desember 2026.',
      'WRI/WBCSD, GHG Protocol Corporate Accounting and Reporting Standard (Revised Edition), bab 5 tentang penghitungan ulang tahun dasar.',
      'ISO 14064-3:2019, Spesifikasi dengan panduan untuk verifikasi dan validasi pernyataan gas rumah kaca.',
      'IPCC 2006 Guidelines for National Greenhouse Gas Inventories, Vol. 2 Bab 2 (faktor emisi pembakaran stasioner).',
      'Indonesia, Long-Term Strategy for Low Carbon and Climate Resilience 2050 (target net zero 2060).',
    ],
  };

  const api = {
    T0, T_AKHIR, TONGGAK, UMUR, TIPE_NAS, URUT_NAS, DASAR_ALCBT, AMBISI, TINGKAT, TUAS, URUT_TUAS,
    RETROFIT_HEMAT, RETROFIT_EC, BBM, URUT_BBM, TIPE_PORTO, STATUS, SUMBER, MATERIALITAS, FE_PORTO,
    JENIS_TEMUAN, OPINI, METODE, KASUS,
    num, interp, kelasAmbisi, feTahun, persenTuas, jalankan, hitungNasional, nasionalKosong,
    dataTahunKosong, gedungKosong, portofolioKosong, proyekKosong, hitungTahun, hitungPortofolio,
    periksa, terapkanKoreksi, verifikasi, soalKasus, nilaiJawaban, r1, salin,
  };
  return api;
});
