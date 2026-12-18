/*
 * manajer-energi-engine.js
 * Mesin hitung Praktikum Manajer Energi (Electra Skill Academy).
 *
 * Langkah praktikum mengikuti 9 unit SKKNI Manajer Energi (Kepmenaker
 * 33/2023, kode M.74KME00.001.03–009.03). Isi teknisnya mengikuti
 * ISO 50001:2018 (sistem manajemen energi), ISO 50006:2023 (EnPI dan
 * baseline energi), ISO 50015:2014 (pengukuran dan verifikasi), serta
 * kewajiban PP 33/2023 dan Permen ESDM 8/2025 tentang manajemen energi.
 *
 * Bagian:
 *  1. Konteks: konversi energi ke MWh dan TOE, ambang wajib, emisi.
 *  2. Kepemimpinan: unsur kebijakan energi dan tim.
 *  3. Rencana energi: register risiko-peluang, tinjauan energi (Pareto
 *     SEU), EnPI dan baseline (regresi), target, rencana aksi (NPV,
 *     anggaran), rencana pengumpulan data.
 *  4. Dukungan: kompetensi dan informasi terdokumentasi.
 *  5. Operasi: biaya siklus hidup (LCC) untuk pengadaan.
 *  6. Evaluasi kinerja energi: periode laporan terhadap baseline yang
 *     dinormalisasi, CUSUM, bulan menyimpang.
 *  7. Evaluasi SME: kepatuhan regulasi per tanggal, masukan tinjauan.
 *  8. Tindakan perbaikan: kelas ketidaksesuaian.
 *  9. Peningkatan: bukti perbaikan kinerja energi berkelanjutan.
 *
 * Tanpa dependensi. Dipakai oleh manajer-energi.html (browser) dan
 * tests/manajer-energi.test.mjs (Node).
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.ManajerEnergi = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // ---------------------------------------------------------------------
  // Pembantu
  // ---------------------------------------------------------------------
  const num = (v, d = 0) => {
    if (v === '' || v === null || v === undefined) return d;
    const n = typeof v === 'number' ? v : parseFloat(String(v).replace(/\s/g, '').replace(',', '.'));
    return Number.isFinite(n) ? n : d;
  };
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const salin = o => JSON.parse(JSON.stringify(o));
  const r1 = x => Math.round(x * 10) / 10;
  const jumlah = (arr, f) => arr.reduce((s, x, i) => s + (f ? f(x, i) : x), 0);

  // ---------------------------------------------------------------------
  // 9 unit SKKNI Manajer Energi (Kepmenaker 33/2023). Judul unit dan
  // elemen disalin dari sertifikasi-energi/skkni/manajer.json; tes
  // memastikan keduanya sama.
  // ---------------------------------------------------------------------
  const UNIT = [
    { kode: 'M.74KME00.001.03', judul: 'Menyusun Konteks Organisasi', iso: '4',
      elemen: ['Menentukan isu strategis yang berdampak pada kinerja energi',
        'Menentukan pihak yang berkepentingan yang berdampak pada sistem manajemen energi',
        'Menentukan ruang lingkup dan batasan sistem manajemen energi'] },
    { kode: 'M.74KME00.002.03', judul: 'Mendemonstrasikan Fungsi Kepemimpinan dan Komitmen', iso: '5',
      elemen: ['Menunjukkan kepemimpinan dan komitmen manajemen puncak',
        'Menetapkan kebijakan energi organisasi',
        'Menetapkan peran dan tanggung jawab tim manajemen energi'] },
    { kode: 'M.74KME00.003.03', judul: 'Menyusun Rencana Energi', iso: '6',
      elemen: ['Menyusun rencana tindakan untuk mengatasi risiko dan peluang',
        'Melakukan tinjauan energi',
        'Menentukan indikator kinerja energi dan baseline energi',
        'Menetapkan tujuan dan target energi',
        'Menetapkan rencana aksi untuk mencapai tujuan dan target energi',
        'Menetapkan rencana pengumpulan data energi'] },
    { kode: 'M.74KME00.004.03', judul: 'Mendukung Sistem Manajemen Energi', iso: '7',
      elemen: ['Menyusun kebutuhan sumber daya yang diperlukan untuk peningkatan kinerja energi dan sistem manajemen energi yang berkesinambungan',
        'Mengembangkan kompetensi personel yang memengaruhi kinerja energi dan sistem manajemen energi',
        'Meningkatkan kepedulian personel terhadap kebijakan energi, peran serta dan tanggung jawab terkait energi',
        'Mengembangkan komunikasi internal dan eksternal yang relevan dengan sistem manajemen energi',
        'Memelihara informasi terdokumentasi untuk memastikan kinerja sistem manajemen energi dan menunjukkan peningkatan kinerja energi'] },
    { kode: 'M.74KME00.005.03', judul: 'Mendukung Pelaksanaan Operasi Sistem Manajemen Energi', iso: '8',
      elemen: ['Melakukan perencanaan dan pengendalian operasi',
        'Mempertimbangkan peluang peningkatan kinerja energi dan pengendalian operasi dalam rancangan baru atau modifikasi terhadap peralatan, sistem maupun proses',
        'Mempertimbangkan kinerja energi dalam proses pengadaan'] },
    { kode: 'M.74KME00.006.03', judul: 'Melakukan Evaluasi Kinerja Energi', iso: '9.1',
      elemen: ['Melakukan pemantauan dan/atau pengukuran yang memengaruhi kinerja energi',
        'Melakukan analisis dan evaluasi kinerja energi'] },
    { kode: 'M.74KME00.007.03', judul: 'Melakukan Evaluasi Kinerja Sistem Manajemen Energi', iso: '9.1.2, 9.2, 9.3',
      elemen: ['Melakukan evaluasi persyaratan legal dan persyaratan lainnya',
        'Melakukan evaluasi sistem manajemen energi pada interval tertentu',
        'Menyiapkan input tinjauan manajemen',
        'Memastikan pelaksanaan tinjauan manajemen oleh manajemen puncak'] },
    { kode: 'M.74KME00.008.03', judul: 'Melakukan Tindakan Perbaikan Sistem Manajemen Energi', iso: '10.1',
      elemen: ['Melakukan identifikasi ketidaksesuaian dalam sistem manajemen energi',
        'Melakukan tindakan korektif yang tepat untuk mengeliminasi ketidaksesuaian'] },
    { kode: 'M.74KME00.009.03', judul: 'Melaksanakan Peningkatan Sistem Manajemen Energi', iso: '10.2',
      elemen: ['Melakukan peningkatan kesesuaian, kecukupan dan efektivitas sistem manajemen energi',
        'Membuktikan peningkatan kinerja energi yang berkesinambungan'] },
  ];

  // ---------------------------------------------------------------------
  // 1. Konteks: pembawa energi, konversi, ambang wajib
  // ---------------------------------------------------------------------
  // mwh: MWh energi final per satuan. NCV dan faktor emisi bahan bakar dari
  // IPCC 2006 Vol. 2 Bab 2 (nilai default); massa jenis solar 0,84 kg/L,
  // MFO 0,94 kg/L. ef: tCO2 per MWh energi final.
  const GJ_MWH = 1 / 3.6;
  const ENERGI = {
    listrik:  { label: 'Listrik PLN', satuan: 'kWh', mwh: 0.001, ef: 0.78, harga: 1115 },
    pv:       { label: 'PLTS atap (produksi sendiri)', satuan: 'kWh', mwh: 0.001, ef: 0, harga: 0 },
    solar:    { label: 'Solar', satuan: 'liter', mwh: 43.0 * 0.84 / 1000 * GJ_MWH, ef: 74.1 * 3.6 / 1000, harga: 13500 },
    lpg:      { label: 'LPG', satuan: 'kg', mwh: 47.3 / 1000 * GJ_MWH, ef: 63.1 * 3.6 / 1000, harga: 16000 },
    gas:      { label: 'Gas bumi', satuan: 'MMBTU', mwh: 1.05506 * GJ_MWH, ef: 56.1 * 3.6 / 1000, harga: 110000 },
    batubara: { label: 'Batubara (subbituminus)', satuan: 'ton', mwh: 18.9 * GJ_MWH, ef: 96.1 * 3.6 / 1000, harga: 1300000 },
    mfo:      { label: 'Minyak bakar (MFO)', satuan: 'liter', mwh: 40.4 * 0.94 / 1000 * GJ_MWH, ef: 77.4 * 3.6 / 1000, harga: 11000 },
  };
  const URUT_ENERGI = ['listrik', 'pv', 'solar', 'lpg', 'gas', 'batubara', 'mfo'];
  const MWH_PER_TOE = 11.63;   // 1 TOE = 41,868 GJ (konvensi IEA)

  const SEKTOR = {
    industri:     { label: 'Industri', ambang: 4000, satuanProduk: 'ton produk' },
    gedung:       { label: 'Bangunan gedung', ambang: 500, satuanProduk: 'm² luas lantai' },
    transportasi: { label: 'Transportasi', ambang: 4000, satuanProduk: 'ton-km' },
  };

  // Kewajiban pengguna energi wajib (PP 33/2023, Permen ESDM 8/2025).
  const KEWAJIBAN = [
    { id: 'manajer', teks: 'Menunjuk manajer energi bersertifikat kompetensi dan membentuk tim manajemen energi', dasar: 'PP 33/2023 Pasal 7; Permen ESDM 8/2025' },
    { id: 'rencana', teks: 'Menyusun rencana manajemen energi (risiko-peluang, tinjauan energi, EnPI, baseline, target, rencana aksi)', dasar: 'Permen ESDM 8/2025 Pasal 7' },
    { id: 'audit', teks: 'Melakukan audit energi paling sedikit 1 kali dalam 3 tahun', dasar: 'Permen ESDM 8/2025 Pasal 13' },
    { id: 'rekomendasi', teks: 'Melaksanakan rekomendasi audit energi paling lambat 3 tahun sejak audit selesai', dasar: 'Permen ESDM 8/2025 Pasal 16' },
    { id: 'laporan', teks: 'Menyampaikan laporan tahunan pelaksanaan manajemen energi paling lambat 30 Juni tahun berikutnya', dasar: 'Permen ESDM 8/2025 Pasal 17' },
    { id: 'internal', teks: 'Melaporkan pemantauan dan evaluasi kepada pimpinan tertinggi paling sedikit 1 kali per tahun', dasar: 'Permen ESDM 8/2025 Pasal 10' },
  ];

  function hitungKonteks(org, energi) {
    const sektor = SEKTOR[org && org.sektor] || SEKTOR.industri;
    const baris = URUT_ENERGI.map(k => {
      const q = num((energi || {})[k]);
      const mwh = q * ENERGI[k].mwh;
      return { id: k, label: ENERGI[k].label, satuan: ENERGI[k].satuan, jumlah: q, mwh, toe: mwh / MWH_PER_TOE, emisi: mwh * ENERGI[k].ef };
    });
    const mwh = jumlah(baris, b => b.mwh);
    baris.forEach(b => { b.porsi = mwh > 0 ? b.mwh / mwh * 100 : 0; });
    const toe = mwh / MWH_PER_TOE;
    return {
      baris, mwh, toe, emisi: jumlah(baris, b => b.emisi),
      // Toleransi kecil: 500 × 11,63 MWh harus tetap terbaca tepat 500 TOE (wajib).
      sektor: (org && org.sektor) || 'industri', ambang: sektor.ambang, wajib: toe >= sektor.ambang - 1e-6,
      selisihAmbang: toe - sektor.ambang,
    };
  }

  // Biaya per MWh energi final untuk tiap pembawa energi (Rp/MWh).
  function hargaMwh(harga, k) {
    const h = num((harga || {})[k], ENERGI[k] ? ENERGI[k].harga : 0);
    return ENERGI[k] && ENERGI[k].mwh > 0 ? h / ENERGI[k].mwh : 0;
  }

  // Isu internal dan eksternal (unit 1 elemen 1).
  const ISU = [
    { id: 'tarif', teks: 'Kenaikan tarif listrik dan harga bahan bakar', jenis: 'eksternal' },
    { id: 'regulasi', teks: 'Kewajiban manajemen energi PP 33/2023 dan pelaporan tahunan', jenis: 'eksternal' },
    { id: 'pembeli', teks: 'Pembeli ekspor meminta data jejak karbon produk', jenis: 'eksternal' },
    { id: 'cuaca', teks: 'Suhu udara luar yang makin panas', jenis: 'eksternal' },
    { id: 'ekspansi', teks: 'Rencana penambahan lini produksi atau sayap gedung', jenis: 'internal' },
    { id: 'peralatan', teks: 'Peralatan utama berumur di atas 15 tahun', jenis: 'internal' },
    { id: 'meter', teks: 'Submeter per area belum tersedia', jenis: 'internal' },
    { id: 'budaya', teks: 'Kepedulian operator terhadap pemborosan energi rendah', jenis: 'internal' },
  ];

  // ---------------------------------------------------------------------
  // 2. Kepemimpinan: unsur kebijakan energi (ISO 50001:2018 klausul 5.2)
  // ---------------------------------------------------------------------
  const KEBIJAKAN = [
    { id: 'sesuai', teks: 'Sesuai dengan tujuan organisasi', wajib: true },
    { id: 'kerangka', teks: 'Memberi kerangka untuk menetapkan dan meninjau tujuan dan target energi', wajib: true },
    { id: 'sumberdaya', teks: 'Komitmen menyediakan informasi dan sumber daya yang diperlukan', wajib: true },
    { id: 'legal', teks: 'Komitmen memenuhi persyaratan legal dan persyaratan lain terkait efisiensi, penggunaan, dan konsumsi energi', wajib: true },
    { id: 'perbaikan', teks: 'Komitmen perbaikan berkelanjutan kinerja energi dan sistem manajemen energi', wajib: true },
    { id: 'pengadaan', teks: 'Mendukung pengadaan produk dan jasa hemat energi', wajib: true },
    { id: 'desain', teks: 'Mendukung kegiatan desain yang mempertimbangkan peningkatan kinerja energi', wajib: true },
    { id: 'angka', teks: 'Mencantumkan angka target penghematan tahun ini', wajib: false },
    { id: 'sertifikasi', teks: 'Berjanji memperoleh sertifikat ISO 50001 dalam satu tahun', wajib: false },
    { id: 'plts', teks: 'Berjanji memasang PLTS atap di semua gedung', wajib: false },
  ];

  function periksaKebijakan(dipilih) {
    const s = new Set(dipilih || []);
    const kurang = KEBIJAKAN.filter(k => k.wajib && !s.has(k.id));
    const lebih = KEBIJAKAN.filter(k => !k.wajib && s.has(k.id));
    return { kurang, lebih, lengkap: kurang.length === 0 };
  }

  const PERAN = {
    puncak: 'Manajemen puncak',
    manajer: 'Manajer energi',
    anggota: 'Anggota tim energi',
    pemilikSeu: 'Penanggung jawab SEU',
  };

  function periksaTim(tim, tanggal) {
    const t = tglMs(tanggal);
    const manajer = (tim || []).filter(x => x.peran === 'manajer');
    const sah = manajer.filter(x => x.bersertifikat && (!x.berlaku || !Number.isFinite(t) || tglMs(x.berlaku) >= t));
    return {
      adaPuncak: (tim || []).some(x => x.peran === 'puncak'),
      adaManajer: manajer.length > 0,
      manajerSah: sah.length > 0,
      sertifikatHabis: manajer.some(x => x.bersertifikat && x.berlaku && Number.isFinite(t) && tglMs(x.berlaku) < t),
    };
  }

  // ---------------------------------------------------------------------
  // 3. Rencana energi
  // ---------------------------------------------------------------------
  // Risiko dan peluang: skor = kemungkinan × dampak (1–5 × 1–5).
  function nilaiRisiko(r) {
    const s = clamp(num(r.kemungkinan, 1), 1, 5) * clamp(num(r.dampak, 1), 1, 5);
    return { skor: s, tingkat: s >= 15 ? 'tinggi' : s >= 8 ? 'sedang' : 'rendah' };
  }

  // Tinjauan energi: Pareto penggunaan energi dan penetapan SEU. Kriteria:
  // penggunaan terbesar yang bersama-sama mencakup sampai ambang (bawaan 80%)
  // konsumsi; penggunaan yang membuat kumulatif melewati ambang ikut SEU.
  function pareto(penggunaan, ambang, totalKonteks) {
    const A = num(ambang, 80);
    const rows = (penggunaan || []).map((p, i) => ({ i, nama: p.nama || '(tanpa nama)', mwh: num(p.mwh), variabel: p.variabel || '' }))
      .filter(r => r.mwh > 0).sort((a, b) => b.mwh - a.mwh);
    const tot = jumlah(rows, r => r.mwh);
    let kum = 0;
    rows.forEach(r => {
      const sebelum = kum;
      r.porsi = tot > 0 ? r.mwh / tot * 100 : 0;
      kum += r.porsi;
      r.kumulatif = kum;
      r.seu = sebelum < A - 1e-9;
    });
    const tk = num(totalKonteks, 0);
    return {
      rows, total: tot, ambang: A, seu: rows.filter(r => r.seu),
      porsiSeu: jumlah(rows.filter(r => r.seu), r => r.porsi),
      selisihKonteks: tk > 0 ? (tot - tk) / tk * 100 : null,
    };
  }

  // Regresi linear kuadrat terkecil dengan 0–3 variabel bebas.
  // rows: [{y, x:[...]}]. Kembali: koefisien, galat baku, t, R², CV(RMSE), NMBE.
  function regresi(rows) {
    const n = rows.length;
    const p = n ? rows[0].x.length : 0;
    const k = p + 1;
    if (n <= k) return null;
    const X = rows.map(r => [1].concat(r.x));
    const y = rows.map(r => r.y);
    const XtX = Array.from({ length: k }, (_, a) => Array.from({ length: k }, (_, b) => jumlah(X, r => r[a] * r[b])));
    const Xty = Array.from({ length: k }, (_, a) => jumlah(X, (r, i) => r[a] * y[i]));
    const inv = invers(XtX);
    if (!inv) return null;
    const b = inv.map(row => jumlah(row, (v, j) => v * Xty[j]));
    const yhat = X.map(r => jumlah(r, (v, j) => v * b[j]));
    const ybar = jumlah(y) / n;
    const sse = jumlah(y, (v, i) => (v - yhat[i]) ** 2);
    const sst = jumlah(y, v => (v - ybar) ** 2);
    const dof = n - k;
    const s2 = sse / dof;
    const se = inv.map((row, j) => Math.sqrt(Math.max(0, row[j] * s2)));
    const t = b.map((v, j) => (se[j] > 0 ? v / se[j] : Infinity));
    const r2 = sst > 0 ? 1 - sse / sst : 1;
    const rmse = Math.sqrt(s2);
    return {
      n, p, b, se, t, r2, r2adj: sst > 0 ? 1 - (1 - r2) * (n - 1) / dof : 1,
      rmse, cvrmse: ybar !== 0 ? rmse / ybar * 100 : 0,
      nmbe: ybar !== 0 ? jumlah(y, (v, i) => v - yhat[i]) / (dof * ybar) * 100 : 0,
      ybar, yhat, residu: y.map((v, i) => v - yhat[i]),
      prediksi: x => b[0] + jumlah(x, (v, j) => v * b[j + 1]),
    };
  }

  function invers(M) {
    const n = M.length;
    const A = M.map((r, i) => r.concat(Array.from({ length: n }, (_, j) => (i === j ? 1 : 0))));
    for (let c = 0; c < n; c++) {
      let piv = c;
      for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[piv][c])) piv = r;
      if (Math.abs(A[piv][c]) < 1e-12) return null;
      [A[c], A[piv]] = [A[piv], A[c]];
      const d = A[c][c];
      for (let j = 0; j < 2 * n; j++) A[c][j] /= d;
      for (let r = 0; r < n; r++) {
        if (r === c) continue;
        const f = A[r][c];
        if (f) for (let j = 0; j < 2 * n; j++) A[r][j] -= f * A[c][j];
      }
    }
    return A.map(r => r.slice(n));
  }

  // Kriteria kelayakan model (praktik umum IPMVP dan ASHRAE Guideline 14
  // untuk data bulanan, bukan angka wajib ISO 50006).
  const KRITERIA = { r2: 0.75, cvrmse: 15, t: 2 };

  // Model baseline dari data bulanan dan daftar variabel yang dipakai.
  // data: {bulan:[{bulan, energi, v1, v2, v3}], nama:{v1, v2, v3}}
  const VAR = ['v1', 'v2', 'v3'];
  function modelBaseline(data, pakai) {
    const vars = (pakai || []).filter(v => VAR.includes(v));
    const rows = (data && data.bulan || []).filter(b => b.energi !== '' && b.energi != null)
      .map(b => ({ bulan: b.bulan, y: num(b.energi), x: vars.map(v => num(b[v])) }));
    const R = regresi(rows);
    if (!R) return null;
    const tLemah = vars.filter((v, j) => Math.abs(R.t[j + 1]) < KRITERIA.t);
    const rentang = vars.map((v, j) => ({ v, min: Math.min(...rows.map(r => r.x[j])), max: Math.max(...rows.map(r => r.x[j])) }));
    return Object.assign(R, {
      vars, rows, tLemah, rentang,
      layak: R.r2 >= KRITERIA.r2 && R.cvrmse <= KRITERIA.cvrmse && tLemah.length === 0,
      total: jumlah(rows, r => r.y),
    });
  }

  // EnPI rasio sederhana (energi ÷ variabel utama) per bulan; dipakai untuk
  // menunjukkan bahwa rasio menyesatkan bila ada beban tetap.
  function rasio(data, v) {
    return (data && data.bulan || []).map(b => ({ bulan: b.bulan, rasio: num(b[v]) > 0 ? num(b.energi) / num(b[v]) : null }));
  }

  // Rencana aksi: biaya, payback, NPV, total terpilih, dan pemenuhan target.
  function nilaiAksi(a, harga, bunga) {
    const k = ENERGI[a.energi] ? a.energi : 'listrik';
    const mwh = num(a.hematMwh);
    const rp = mwh * hargaMwh(harga, k);
    const inv = num(a.investasi);
    const n = Math.max(1, Math.round(num(a.umur, 10)));
    const i = num(bunga, 10) / 100;
    const anuitas = i > 0 ? (1 - Math.pow(1 + i, -n)) / i : n;
    return {
      mwh, rp, investasi: inv, umur: n, toe: mwh / MWH_PER_TOE, emisi: mwh * ENERGI[k].ef,
      payback: rp > 0 ? inv / rp : Infinity, npv: rp * anuitas - inv,
    };
  }

  function rencanaAksi(rencana, harga, energiDasar) {
    const r = rencana || {};
    const aksi = (r.aksi || []).map((a, idx) => Object.assign({ idx, nama: a.nama || '(tanpa nama)', seu: a.seu || '', pilih: !!a.pilih }, nilaiAksi(a, harga, r.bunga)));
    const dipilih = aksi.filter(a => a.pilih);
    const targetMwh = num(r.targetPersen) / 100 * num(energiDasar);
    const hemat = jumlah(dipilih, a => a.mwh);
    const biaya = jumlah(dipilih, a => a.investasi);
    const anggaran = num(r.anggaran, Infinity);
    return {
      aksi, dipilih, targetMwh, hemat, biaya, anggaran,
      rp: jumlah(dipilih, a => a.rp), npv: jumlah(dipilih, a => a.npv),
      capai: hemat >= targetMwh - 1e-9, dalamAnggaran: biaya <= anggaran + 1e-9,
      persen: num(energiDasar) > 0 ? hemat / num(energiDasar) * 100 : 0,
    };
  }

  // Kombinasi aksi terbaik: memenuhi target, dalam anggaran, NPV terbesar.
  // Pencarian lengkap (aman sampai ±16 aksi).
  function kombinasiTerbaik(rencana, harga, energiDasar) {
    const r = rencana || {};
    const aksi = (r.aksi || []).map(a => nilaiAksi(a, harga, r.bunga));
    const n = aksi.length;
    if (n > 16) return null;
    const target = num(r.targetPersen) / 100 * num(energiDasar);
    const ang = num(r.anggaran, Infinity);
    let best = null;
    for (let m = 1; m < (1 << n); m++) {
      let h = 0, c = 0, v = 0;
      for (let j = 0; j < n; j++) if (m & (1 << j)) { h += aksi[j].mwh; c += aksi[j].investasi; v += aksi[j].npv; }
      if (h < target - 1e-9 || c > ang + 1e-9) continue;
      if (!best || v > best.npv + 1e-6) best = { mask: m, hemat: h, biaya: c, npv: v };
    }
    if (!best) return null;
    best.idx = [];
    for (let j = 0; j < n; j++) if (best.mask & (1 << j)) best.idx.push(j);
    return best;
  }

  // Rencana pengumpulan data: SEU tanpa meter atau tanpa frekuensi.
  function periksaMeter(seu, meter) {
    const m = Object.fromEntries((meter || []).map(x => [x.seu, x]));
    return (seu || []).map(s => {
      const x = m[s.nama] || {};
      return { seu: s.nama, ada: !!x.ada, frekuensi: x.frekuensi || '', celah: !x.ada };
    });
  }

  // ---------------------------------------------------------------------
  // 4. Dukungan: informasi terdokumentasi wajib ISO 50001:2018
  // ---------------------------------------------------------------------
  const DOKUMEN = [
    { id: 'lingkup', teks: 'Ruang lingkup dan batasan SME', klausul: '4.3', wajib: true },
    { id: 'kebijakan', teks: 'Kebijakan energi', klausul: '5.2', wajib: true },
    { id: 'tujuan', teks: 'Tujuan, target energi, dan rencana aksi', klausul: '6.2', wajib: true },
    { id: 'tinjauan', teks: 'Metode, kriteria, dan hasil tinjauan energi', klausul: '6.3', wajib: true },
    { id: 'enpi', teks: 'Metode penentuan dan pembaruan EnPI', klausul: '6.4', wajib: true },
    { id: 'enb', teks: 'Data baseline energi dan perubahannya', klausul: '6.5', wajib: true },
    { id: 'pengumpulan', teks: 'Rencana pengumpulan data energi', klausul: '6.6', wajib: true },
    { id: 'kompetensi', teks: 'Bukti kompetensi personel', klausul: '7.2', wajib: true },
    { id: 'operasi', teks: 'Kriteria operasi dan pemeliharaan SEU', klausul: '8.1', wajib: true },
    { id: 'pemantauan', teks: 'Hasil pemantauan, pengukuran, dan penyelidikan penyimpangan signifikan', klausul: '9.1', wajib: true },
    { id: 'kepatuhan', teks: 'Hasil evaluasi kepatuhan persyaratan legal', klausul: '9.1.2', wajib: true },
    { id: 'auditInternal', teks: 'Program dan hasil audit internal', klausul: '9.2', wajib: true },
    { id: 'tinjauanMgmt', teks: 'Hasil tinjauan manajemen', klausul: '9.3', wajib: true },
    { id: 'ketidaksesuaian', teks: 'Ketidaksesuaian dan tindakan korektif', klausul: '10.1', wajib: true },
    { id: 'manual', teks: 'Manual sistem manajemen energi', klausul: '-', wajib: false },
    { id: 'prosedurDok', teks: 'Prosedur tertulis pengendalian dokumen', klausul: '-', wajib: false },
    { id: 'notulen', teks: 'Notulen rapat mingguan tim energi', klausul: '-', wajib: false },
  ];

  // Kebutuhan pelatihan: personel yang memengaruhi SEU tanpa bukti kompetensi.
  function periksaKompetensi(daftar) {
    return (daftar || []).filter(p => p.seu && !p.terlatih).map(p => p.personel || '(tanpa nama)');
  }

  // ---------------------------------------------------------------------
  // 5. Operasi: biaya siklus hidup (LCC) untuk pengadaan dan desain
  // ---------------------------------------------------------------------
  function hitungLcc(l) {
    const L = l || {};
    const n = Math.max(1, Math.round(num(L.umur, 15)));
    const i = num(L.bunga, 10) / 100;
    const tarif = num(L.tarif, ENERGI.listrik.harga);
    const anuitas = i > 0 ? (1 - Math.pow(1 + i, -n)) / i : n;
    const opsi = ['a', 'b'].map(id => {
      const o = (L[id]) || {};
      const kwh = num(o.kw) * num(o.jam);
      const tahunan = kwh * tarif + num(o.pemeliharaan);
      return { id, nama: o.nama || id.toUpperCase(), harga: num(o.harga), kwh, energiRp: kwh * tarif, tahunan, lcc: num(o.harga) + tahunan * anuitas, porsiEnergi: 0 };
    });
    opsi.forEach(o => { o.porsiEnergi = o.lcc > 0 ? o.energiRp * anuitas / o.lcc * 100 : 0; });
    const [a, b] = opsi;
    const murahBeli = a.harga <= b.harga ? a : b, mahalBeli = murahBeli === a ? b : a;
    const hematTahun = murahBeli.tahunan - mahalBeli.tahunan;
    return {
      opsi, umur: n, anuitas, terbaik: a.lcc <= b.lcc ? 'a' : 'b', selisih: Math.abs(a.lcc - b.lcc),
      paybackSelisih: hematTahun > 0 ? (mahalBeli.harga - murahBeli.harga) / hematTahun : Infinity,
    };
  }

  // ---------------------------------------------------------------------
  // 6. Evaluasi kinerja energi (ISO 50006/50015)
  // ---------------------------------------------------------------------
  function evaluasiKinerja(model, lapor) {
    if (!model) return null;
    const rows = (lapor && lapor.bulan || []).filter(b => b.energi !== '' && b.energi != null).map(b => {
      const x = model.vars.map(v => num(b[v]));
      const harap = model.prediksi(x);
      const aktual = num(b.energi);
      const luar = model.rentang.filter((r, j) => x[j] < r.min - 1e-9 || x[j] > r.max + 1e-9).map(r => r.v);
      return { bulan: b.bulan, x, harap, aktual, selisih: aktual - harap, luar };
    });
    let cus = 0;
    // Bulan boros: aktual melebihi harapan lebih dari 2 × RMSE model. Bulan
    // hemat juga menyimpang dari model, tetapi itu hasil aksi yang diharapkan;
    // yang wajib diselidiki (ISO 50001 9.1) adalah konsumsi yang tak terduga.
    rows.forEach(r => { cus += r.selisih; r.cusum = cus; r.menyimpang = r.selisih > 2 * model.rmse; });
    const harap = jumlah(rows, r => r.harap), aktual = jumlah(rows, r => r.aktual);
    const hemat = harap - aktual;
    return {
      rows, harap, aktual, hemat, persen: harap > 0 ? hemat / harap * 100 : 0,
      menyimpang: rows.filter(r => r.menyimpang).map(r => r.bulan),
      luarRentang: rows.filter(r => r.luar.length).map(r => r.bulan),
      terbesar: rows.reduce((a, r) => (!a || Math.abs(r.selisih) > Math.abs(a.selisih) ? r : a), null),
    };
  }

  // ---------------------------------------------------------------------
  // 7. Evaluasi SME: kepatuhan regulasi per tanggal evaluasi
  // ---------------------------------------------------------------------
  function tglMs(s) {
    if (!s) return NaN;
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s));
    return m ? Date.UTC(+m[1], +m[2] - 1, +m[3]) : NaN;
  }
  function tambahTahun(s, n) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || ''));
    return m ? `${+m[1] + n}-${m[2]}-${m[3]}` : '';
  }
  function tglId(s) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || ''));
    if (!m) return '-';
    const B = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    return `${+m[3]} ${B[+m[2] - 1]} ${m[1]}`;
  }

  const STATUS_LEGAL = { patuh: 'Patuh', proses: 'Dalam batas waktu', terlambat: 'Terlambat / tidak patuh', sukarela: 'Sukarela (di bawah ambang)' };

  function evaluasiLegal(L, konteks, tim) {
    const l = L || {};
    const T = tglMs(l.tanggal);
    const th = /^(\d{4})/.exec(l.tanggal || '') ? +l.tanggal.slice(0, 4) : NaN;
    const wajib = konteks ? konteks.wajib : true;
    const hasil = [];
    const tambah = (id, status, rinci, batas) => hasil.push({ id, teks: (KEWAJIBAN.find(k => k.id === id) || {}).teks, dasar: (KEWAJIBAN.find(k => k.id === id) || {}).dasar, status: wajib ? status : 'sukarela', rinci, batas: batas || '' });

    const pt = periksaTim(tim, l.tanggal);
    tambah('manajer', pt.manajerSah ? 'patuh' : 'terlambat',
      pt.manajerSah ? 'Manajer energi bersertifikat dengan sertifikat yang masih berlaku sudah ditunjuk.'
        : pt.sertifikatHabis ? 'Sertifikat kompetensi manajer energi sudah habis masa berlakunya pada tanggal evaluasi.'
          : 'Belum ada manajer energi bersertifikat.');

    tambah('rencana', l.rencanaAda ? 'patuh' : 'terlambat', l.rencanaAda ? 'Rencana manajemen energi tersedia.' : 'Rencana manajemen energi belum disusun.');

    const batasAudit = tambahTahun(l.auditTerakhir, 3);
    if (!l.auditTerakhir) tambah('audit', 'terlambat', 'Belum pernah ada audit energi.');
    else tambah('audit', tglMs(batasAudit) >= T ? 'proses' : 'terlambat',
      `Audit terakhir ${tglId(l.auditTerakhir)}; audit berikutnya paling lambat ${tglId(batasAudit)}.`, batasAudit);

    const rek = (l.rekomendasi || []).map(r => {
      const batas = tambahTahun(l.auditTerakhir || r.tanggalAudit, 3);
      const st = r.selesai ? 'patuh' : (tglMs(batas) >= T ? 'proses' : 'terlambat');
      return { nama: r.nama, status: st, batas };
    });
    const rekBuruk = rek.filter(r => r.status === 'terlambat');
    const rekProses = rek.filter(r => r.status === 'proses');
    tambah('rekomendasi', rekBuruk.length ? 'terlambat' : rekProses.length ? 'proses' : 'patuh',
      rek.length ? `${rek.filter(r => r.status === 'patuh').length} dari ${rek.length} rekomendasi selesai` + (rekProses.length ? `; sisanya paling lambat ${tglId(rekProses[0].batas)}.` : '.') : 'Tidak ada rekomendasi tercatat.',
      rekProses.length ? rekProses[0].batas : '');

    // Laporan tahunan: data tahun Y dilaporkan paling lambat 30 Juni Y+1.
    let wajibData = NaN;
    if (Number.isFinite(th)) wajibData = T >= Date.UTC(th, 5, 30) ? th - 1 : th - 2;
    const lap = l.laporan || [];
    const ada = lap.find(x => num(x.tahunData) === wajibData);
    let stLap, rLap;
    if (!ada || !ada.tanggalKirim) { stLap = 'terlambat'; rLap = `Laporan data tahun ${wajibData} belum dikirim (batas 30 Juni ${wajibData + 1}).`; }
    else if (tglMs(ada.tanggalKirim) > Date.UTC(wajibData + 1, 5, 30)) { stLap = 'terlambat'; rLap = `Laporan data tahun ${wajibData} dikirim ${tglId(ada.tanggalKirim)}, lewat batas 30 Juni ${wajibData + 1}.`; }
    else { stLap = 'patuh'; rLap = `Laporan data tahun ${wajibData} dikirim ${tglId(ada.tanggalKirim)}.`; }
    const berikut = Number.isFinite(wajibData) ? `${wajibData + 2}-06-30` : '';
    tambah('laporan', stLap, rLap + (berikut ? ` Laporan berikutnya (data ${wajibData + 1}) paling lambat ${tglId(berikut)}.` : ''), berikut);

    const tm = l.tinjauanTerakhir;
    const tmOk = tm && tglMs(tambahTahun(tm, 1)) >= T;
    tambah('internal', tmOk ? 'patuh' : 'terlambat', tm ? `Tinjauan manajemen terakhir ${tglId(tm)}.` : 'Belum ada tinjauan manajemen.');

    return { hasil, rekomendasi: rek, wajib, tidakPatuh: hasil.filter(h => h.status === 'terlambat').map(h => h.id), dataLaporanWajib: wajibData };
  }

  // Masukan tinjauan manajemen (ISO 50001:2018 klausul 9.3).
  const MASUKAN = [
    { id: 'tindakLanjut', teks: 'Status tindakan dari tinjauan manajemen sebelumnya', wajib: true },
    { id: 'isu', teks: 'Perubahan isu internal-eksternal serta risiko dan peluang', wajib: true },
    { id: 'kinerjaSme', teks: 'Ketidaksesuaian, hasil pemantauan, hasil audit, dan hasil evaluasi kepatuhan', wajib: true },
    { id: 'peluang', teks: 'Peluang perbaikan berkelanjutan, termasuk kompetensi', wajib: true },
    { id: 'kebijakan', teks: 'Kebijakan energi', wajib: true },
    { id: 'enpi', teks: 'Kinerja energi dan peningkatannya berdasarkan EnPI', wajib: true },
    { id: 'rencanaAksi', teks: 'Status pelaksanaan rencana aksi', wajib: true },
    { id: 'target', teks: 'Sejauh mana tujuan dan target energi tercapai', wajib: true },
    { id: 'gaji', teks: 'Rencana kenaikan gaji tim energi', wajib: false },
    { id: 'merek', teks: 'Pilihan merek peralatan untuk tahun depan', wajib: false },
  ];

  // ---------------------------------------------------------------------
  // 8. Tindakan perbaikan: kelas temuan audit internal
  // ---------------------------------------------------------------------
  const KELAS = {
    mayor: 'Ketidaksesuaian mayor',
    minor: 'Ketidaksesuaian minor',
    observasi: 'Observasi / peluang perbaikan',
  };

  // ---------------------------------------------------------------------
  // 9. Peningkatan: tren perbaikan EnPI dari tahun ke tahun
  // ---------------------------------------------------------------------
  // riwayat: [{tahun, harap, aktual}] energi yang dinormalisasi terhadap
  // baseline yang sama. Peningkatan berkelanjutan = perbaikan kumulatif tidak
  // turun dari tahun ke tahun.
  function peningkatan(riwayat) {
    const rows = (riwayat || []).filter(r => num(r.harap) > 0).map(r => ({ tahun: num(r.tahun), harap: num(r.harap), aktual: num(r.aktual) }))
      .sort((a, b) => a.tahun - b.tahun);
    rows.forEach(r => { r.persen = (r.harap - r.aktual) / r.harap * 100; r.indeks = r.aktual / r.harap; });
    let naik = rows.length > 1;
    for (let i = 1; i < rows.length; i++) if (rows[i].persen < rows[i - 1].persen - 1e-9) naik = false;
    return { rows, berkelanjutan: naik, terakhir: rows.length ? rows[rows.length - 1] : null };
  }

  // ---------------------------------------------------------------------
  // Proyek kosong dan rekap
  // ---------------------------------------------------------------------
  const BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  function dataBulanKosong(th) {
    return { bulan: BULAN.map((b, i) => ({ bulan: `${th}-${String(i + 1).padStart(2, '0')}`, energi: '', v1: '', v2: '', v3: '' })) };
  }

  function proyekKosong() {
    return {
      v: 1,
      org: { nama: '', sektor: 'industri', jenis: '', lokasi: '', tahunDasar: 2024, tahunLapor: 2025 },
      u1: { energi: { listrik: '', pv: '', solar: '', lpg: '', gas: '', batubara: '', mfo: '' }, harga: {}, isu: [], pihak: [], lingkup: '', batas: '' },
      u2: { kebijakan: [], tim: [] },
      u3: {
        risiko: [], penggunaan: [], ambangSeu: 80,
        baseline: Object.assign(dataBulanKosong(2024), { nama: { v1: 'Produksi', v2: '', v3: '' }, satuan: { v1: 'ton', v2: '', v3: '' } }),
        pakai: ['v1'],
        rencana: { targetPersen: 5, tahunTarget: 2026, anggaran: '', bunga: 10, aksi: [] },
        meter: [],
      },
      u4: { kompetensi: [], dokumen: [] },
      u5: { lcc: { umur: 15, bunga: 10, tarif: ENERGI.listrik.harga, a: { nama: 'Opsi A', harga: '', kw: '', jam: '', pemeliharaan: '' }, b: { nama: 'Opsi B', harga: '', kw: '', jam: '', pemeliharaan: '' } }, kriteria: [] },
      u6: { lapor: dataBulanKosong(2025) },
      u7: { legal: { tanggal: '2026-07-15', auditTerakhir: '', rekomendasi: [], laporan: [], tinjauanTerakhir: '', rencanaAda: true }, masukan: [] },
      u8: { temuan: [] },
      u9: { riwayat: [] },
    };
  }

  // Satu fungsi untuk semua hasil hitung proyek (dipakai UI dan kasus).
  function hitung(p) {
    const K = hitungKonteks(p.org, p.u1.energi);
    const P = pareto(p.u3.penggunaan, p.u3.ambangSeu, K.mwh);
    const M = modelBaseline(p.u3.baseline, p.u3.pakai);
    const energiDasar = M ? M.total : K.mwh;
    const RA = rencanaAksi(p.u3.rencana, p.u1.harga, energiDasar);
    const E = evaluasiKinerja(M, p.u6.lapor);
    const L = evaluasiLegal(p.u7.legal, K, p.u2.tim);
    const riwayat = (p.u9.riwayat || []).slice();
    if (E && !riwayat.some(r => num(r.tahun) === num(p.org.tahunLapor))) riwayat.push({ tahun: p.org.tahunLapor, harap: E.harap, aktual: E.aktual });
    return {
      konteks: K, kebijakan: periksaKebijakan(p.u2.kebijakan), tim: periksaTim(p.u2.tim, p.u7.legal.tanggal),
      risiko: (p.u3.risiko || []).map(r => Object.assign({}, r, nilaiRisiko(r))),
      pareto: P, model: M, rasio: rasio(p.u3.baseline, 'v1'), rencana: RA, terbaik: kombinasiTerbaik(p.u3.rencana, p.u1.harga, energiDasar),
      meter: periksaMeter(P.seu, p.u3.meter), latih: periksaKompetensi(p.u4.kompetensi), lcc: hitungLcc(p.u5.lcc),
      evaluasi: E, legal: L, peningkatan: peningkatan(riwayat), energiDasar,
    };
  }

  // ---------------------------------------------------------------------
  // Kasus latihan berpenilaian (data fiktif). Diisi oleh manajer-energi-kasus.js.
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
          const tol = Math.abs(s.kunci) * num(s.toleransi, 2) / 100;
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
    atribusi: 'Langkah praktikum mengikuti 9 unit SKKNI Manajer Energi (Keputusan Menteri Ketenagakerjaan Nomor 33 Tahun 2023). Isi teknis mengikuti ISO 50001:2018, ISO 50006:2023, ISO 50015:2014, PP 33/2023, dan Permen ESDM 8/2025. Aplikasi ini alat latihan Electra Skill Academy, bukan alat resmi Kementerian ESDM atau LSP, dan tidak menggantikan uji kompetensi.',
    rumus: [
      ['Energi final', 'MWh = jumlah × faktor per satuan (listrik 0,001 MWh/kWh; bahan bakar memakai NCV IPCC 2006)'],
      ['TOE', 'TOE = MWh ÷ 11,63 (1 TOE = 41,868 GJ, konvensi IEA)'],
      ['Wajib manajemen energi', 'industri dan transportasi ≥ 4.000 TOE/tahun; bangunan gedung ≥ 500 TOE/tahun'],
      ['SEU', 'penggunaan terbesar yang bersama-sama mencakup sampai ambang (bawaan 80%) konsumsi'],
      ['Model baseline', 'E = b₀ + b₁·x₁ + b₂·x₂ (kuadrat terkecil); layak bila R² ≥ 0,75, CV(RMSE) ≤ 15%, |t| ≥ 2'],
      ['CV(RMSE)', '√(SSE ÷ (n − p − 1)) ÷ rata-rata energi × 100%'],
      ['Penghematan', 'Σ (energi harapan dari model dengan variabel periode laporan − energi aktual)'],
      ['CUSUM', 'jumlah kumulatif (aktual − harapan); kemiringan turun berarti hemat'],
      ['NPV aksi', 'hemat Rp/tahun × (1 − (1 + i)^−n) ÷ i − investasi'],
      ['LCC', 'harga beli + (energi × tarif + pemeliharaan) × faktor anuitas'],
      ['Risiko', 'skor = kemungkinan × dampak; tinggi ≥ 15, sedang 8–14, rendah ≤ 7'],
    ],
    sumber: [
      'Keputusan Menteri Ketenagakerjaan Nomor 33 Tahun 2023 tentang SKKNI Kategori Aktivitas Profesional, Ilmiah dan Teknis Golongan Pokok Aktivitas Profesional, Ilmiah dan Teknis Lainnya Bidang Manajemen Energi (Manajer Energi).',
      'Peraturan Pemerintah Nomor 33 Tahun 2023 tentang Konservasi Energi.',
      'Peraturan Menteri ESDM Nomor 8 Tahun 2025 tentang Manajemen Energi.',
      'ISO 50001:2018 Energy management systems: Requirements with guidance for use.',
      'ISO 50006:2023 Energy management systems: Evaluating energy performance using energy performance indicators and energy baselines.',
      'ISO 50015:2014 Energy management systems: Measurement and verification of energy performance of organizations.',
      'EVO, IPMVP Core Concepts (2022); ASHRAE Guideline 14-2014 Measurement of Energy, Demand, and Water Savings.',
      'IPCC 2006 Guidelines for National Greenhouse Gas Inventories, Vol. 2 Bab 2 (NCV dan faktor emisi bahan bakar).',
    ],
  };

  const api = {
    UNIT, ENERGI, URUT_ENERGI, MWH_PER_TOE, SEKTOR, KEWAJIBAN, ISU, KEBIJAKAN, PERAN, KRITERIA, VAR, DOKUMEN,
    STATUS_LEGAL, MASUKAN, KELAS, BULAN, METODE, KASUS,
    num, r1, salin, clamp, tglMs, tambahTahun, tglId,
    hitungKonteks, hargaMwh, periksaKebijakan, periksaTim, nilaiRisiko, pareto, regresi, modelBaseline, rasio,
    nilaiAksi, rencanaAksi, kombinasiTerbaik, periksaMeter, periksaKompetensi, hitungLcc, evaluasiKinerja,
    evaluasiLegal, peningkatan, dataBulanKosong, proyekKosong, hitung, soalKasus, nilaiJawaban,
  };
  return api;
});
