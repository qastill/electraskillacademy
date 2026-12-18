/*
 * manajer-energi-kasus.js
 * Lima kasus latihan berpenilaian Praktikum Manajer Energi. Semua
 * perusahaan, gedung, orang, dan angka bersifat fiktif. Kunci jawaban
 * dihitung dari mesin (manajer-energi-engine.js) agar selalu konsisten
 * dengan alat.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory;
  else factory(root.ManajerEnergi);
})(typeof self !== 'undefined' ? self : this, function (M) {
  'use strict';
  if (!M) return;
  // Angka gaya Indonesia (koma desimal, titik ribuan) untuk teks pembahasan.
  const id = (x, d = 1) => Number(x).toLocaleString('id-ID', { maximumFractionDigits: d, minimumFractionDigits: 0 });
  const rp = x => 'Rp ' + id(x / 1e6, 1) + ' juta';
  const B = M.BULAN;

  // Data bulanan: energi = f(variabel) + derau, dibulatkan 1 desimal.
  function bulanan(th, cols, f) {
    return B.map((_, i) => {
      const row = { bulan: `${th}-${String(i + 1).padStart(2, '0')}`, energi: '', v1: '', v2: '', v3: '' };
      Object.keys(cols).forEach(k => { row[k] = cols[k][i]; });
      row.energi = Math.round(f(row, i) * 10) / 10;
      return row;
    });
  }
  const opsiBulan = th => B.map((b, i) => ({ id: `${th}-${String(i + 1).padStart(2, '0')}`, label: `${b} ${th}` }));
  const namaBulan = s => { const [t, m] = String(s).split('-'); return `${B[+m - 1]} ${t}`; };

  function proyek(o) {
    const p = M.proyekKosong();
    Object.keys(o).forEach(k => {
      if (o[k] && typeof o[k] === 'object' && !Array.isArray(o[k])) p[k] = Object.assign(p[k] || {}, o[k]);
      else p[k] = o[k];
    });
    return p;
  }
  const YA_TIDAK = [{ id: 'ya', label: 'Ya' }, { id: 'tidak', label: 'Tidak' }];

  // ===================================================================
  // Kasus 1: pabrik tekstil, kewajiban, tinjauan energi, EnPI
  // ===================================================================
  const prod1 = [610, 560, 650, 670, 600, 470, 640, 690, 720, 680, 650, 590];
  const derau1 = [75, -112.5, 56.25, -37.5, 93.75, -68.75, -87.5, 50, -56.25, 100, -62.5, 50];
  const b1 = 2.9, a1 = (50939 - b1 * prod1.reduce((s, x) => s + x, 0)) / 12;
  const p1 = proyek({
    org: { nama: 'PT Benang Nusantara', sektor: 'industri', jenis: 'Pemintalan dan tenun', lokasi: 'Kabupaten Bandung', tahunDasar: 2024, tahunLapor: 2025 },
    u1: {
      energi: { listrik: 28700000, pv: '', solar: 45000, lpg: '', gas: '', batubara: 4150, mfo: '' },
      harga: { listrik: 1115, solar: 13500, batubara: 1300000 },
      isu: ['tarif', 'regulasi', 'pembeli', 'peralatan', 'meter'],
      pihak: [
        { pihak: 'Kementerian ESDM', persyaratan: 'Laporan tahunan manajemen energi paling lambat 30 Juni' },
        { pihak: 'Pembeli merek ekspor', persyaratan: 'Data energi dan emisi per kg benang' },
        { pihak: 'Serikat pekerja', persyaratan: 'Kenyamanan ruang produksi (suhu dan kelembapan)' },
      ],
      lingkup: 'Seluruh proses pemintalan, tenun, utilitas (boiler, kompresor, HVAC), dan kantor di satu lokasi.',
      batas: 'Pagar pabrik Jl. Raya Banjaran km 12; gudang sewaan di luar lokasi tidak termasuk.',
    },
    u2: {
      kebijakan: ['sesuai', 'kerangka', 'sumberdaya', 'legal', 'perbaikan', 'pengadaan', 'desain'],
      tim: [
        { nama: 'Ir. Hendra Wiratama', peran: 'puncak', bersertifikat: false, berlaku: '' },
        { nama: 'Ratna Dewi, S.T.', peran: 'manajer', bersertifikat: true, berlaku: '2028-02-14' },
        { nama: 'Agus Salim', peran: 'pemilikSeu', bersertifikat: false, berlaku: '' },
      ],
    },
    u3: {
      risiko: [
        { teks: 'Pasokan batubara terlambat saat musim hujan', jenis: 'risiko', kemungkinan: 3, dampak: 4, tindakan: 'Stok penyangga 14 hari' },
        { teks: 'Kebocoran udara tekan di jalur tenun', jenis: 'peluang', kemungkinan: 4, dampak: 3, tindakan: 'Survei kebocoran tiap kuartal' },
      ],
      penggunaan: [
        { nama: 'Boiler batubara (uap proses)', mwh: 21787.5, variabel: 'produksi' },
        { nama: 'Mesin pintal (spinning)', mwh: 13500, variabel: 'produksi' },
        { nama: 'Kompresor udara', mwh: 7500, variabel: 'produksi' },
        { nama: 'Mesin tenun', mwh: 3600, variabel: 'produksi' },
        { nama: 'HVAC dan humidifikasi', mwh: 2500, variabel: 'cuaca' },
        { nama: 'Penerangan', mwh: 900, variabel: 'jam kerja' },
        { nama: 'Kantor dan lain-lain', mwh: 700, variabel: '' },
        { nama: 'Genset solar', mwh: 451.5, variabel: 'gangguan PLN' },
      ],
      ambangSeu: 80,
      baseline: Object.assign({ bulan: bulanan(2024, { v1: prod1 }, (r, i) => a1 + b1 * r.v1 + derau1[i]) },
        { nama: { v1: 'Produksi benang', v2: '', v3: '' }, satuan: { v1: 'ton', v2: '', v3: '' } }),
      pakai: ['v1'],
      rencana: { targetPersen: 4, tahunTarget: 2026, anggaran: '', bunga: 10, aksi: [] },
      meter: [],
    },
  });
  p1.u7.legal = { tanggal: '2025-03-01', auditTerakhir: '2024-10-15', rekomendasi: [], laporan: [], tinjauanTerakhir: '2025-01-20', rencanaAda: true };

  const PENGGUNAAN1 = p1.u3.penggunaan.map((x, i) => ({ id: 'g' + i, label: x.nama }));

  function soalTekstil(M, k) {
    const H = M.hitung(k.data);
    const K = H.konteks, P = H.pareto, Md = H.model;
    const listrikToe = K.baris.find(b => b.id === 'listrik').toe;
    const seu = P.seu.map(r => 'g' + r.i);
    const sec = M.rasio(k.data.u3.baseline, 'v1');
    const jun = sec[5].rasio, rata = sec.reduce((s, x) => s + x.rasio, 0) / 12;
    const harap700 = Md.prediksi([700]);
    return [
      { id: 'toe', jenis: 'angka', bobot: 14, toleransi: 2, satuan: 'TOE',
        tanya: 'Berapa total konsumsi energi PT Benang Nusantara tahun 2024 dalam TOE?',
        kunci: K.toe,
        cara: `Ubah tiap pembawa energi ke MWh lalu bagi 11,63. Listrik ${id(K.baris[0].mwh, 0)} MWh = ${id(listrikToe, 1)} TOE; batubara 4.150 t × 18,9 GJ/t ÷ 3,6 = ${id(K.baris[5].mwh, 0)} MWh = ${id(K.baris[5].toe, 1)} TOE; solar 45.000 L × 43,0 MJ/kg × 0,84 kg/L = ${id(K.baris[2].mwh, 0)} MWh = ${id(K.baris[2].toe, 1)} TOE. Total ${id(K.toe, 0)} TOE.` },
      { id: 'wajib', jenis: 'pilih', bobot: 10,
        tanya: 'Apakah PT Benang Nusantara wajib melaksanakan manajemen energi menurut PP 33/2023?',
        pilihan: [{ id: 'wajib', label: 'Wajib, karena total energi ≥ 4.000 TOE/tahun' }, { id: 'tidak', label: 'Tidak wajib, karena konsumsi listrik di bawah 4.000 TOE/tahun' }, { id: 'gedung', label: 'Wajib, karena ≥ 500 TOE/tahun' }],
        kunci: K.wajib ? 'wajib' : 'tidak',
        cara: `Ambang industri 4.000 TOE berlaku untuk total energi, bukan listrik saja. Listrik saja ${id(listrikToe, 0)} TOE, tetapi totalnya ${id(K.toe, 0)} TOE. Ambang 500 TOE hanya untuk bangunan gedung.` },
      { id: 'seu', jenis: 'centang', bobot: 16,
        tanya: 'Dengan kriteria 80% kumulatif, centang semua penggunaan energi signifikan (SEU).',
        pilihan: PENGGUNAAN1, kunci: seu,
        cara: `Urutkan dari terbesar: ${P.rows.slice(0, 4).map(r => `${r.nama} ${id(r.porsi, 1)}% (kumulatif ${id(r.kumulatif, 1)}%)`).join('; ')}. Kumulatif sudah ${id(P.rows[2].kumulatif, 1)}% setelah tiga penggunaan teratas, jadi mesin tenun bukan SEU.` },
      { id: 'slope', jenis: 'angka', bobot: 14, toleransi: 3, satuan: 'MWh/ton',
        tanya: 'Buat model baseline energi bulanan terhadap produksi. Berapa kemiringannya (MWh per ton benang)?',
        kunci: Md.b[1],
        cara: `Regresi kuadrat terkecil 12 bulan 2024: E = ${id(Md.b[0], 1)} + ${id(Md.b[1], 3)} × produksi, R² = ${id(Md.r2, 3)}.` },
      { id: 'tetap', jenis: 'angka', bobot: 12, toleransi: 3, satuan: 'MWh/bulan',
        tanya: 'Berapa beban tetap (intersep) model, yaitu energi per bulan yang tidak bergantung pada produksi?',
        kunci: Md.b[0],
        cara: `Intersep ${id(Md.b[0], 0)} MWh/bulan, sekitar ${id(Md.b[0] / Md.ybar * 100, 0)}% energi bulanan rata-rata. Bagian ini muncul dari boiler yang tetap menyala, HVAC, penerangan, dan kebocoran udara tekan.` },
      { id: 'sec', jenis: 'pilih', bobot: 12,
        tanya: `EnPI rasio (MWh/ton) bulan Juni ${id(jun, 2)}, lebih tinggi dari rata-rata ${id(rata, 2)}. Penjelasan yang paling tepat?`,
        pilihan: [{ id: 'tetap', label: 'Produksi Juni rendah sehingga beban tetap terbagi ke tonase lebih sedikit' }, { id: 'boros', label: 'Operator memboroskan energi selama Juni' }, { id: 'meter', label: 'Meter listrik rusak di bulan Juni' }],
        kunci: 'tetap',
        cara: `Model menunjukkan Juni hanya ${id(Md.residu[5], 1)} MWh dari harapan, artinya wajar. Rasio naik karena ${id(Md.b[0], 0)} MWh beban tetap dibagi produksi ${k.data.u3.baseline.bulan[5].v1} ton. Karena itu ISO 50006 menyarankan EnPI model statistik bila ada beban tetap besar.` },
      { id: 'layak', jenis: 'pilih', bobot: 8,
        tanya: 'Apakah model satu variabel ini layak dipakai sebagai baseline (R² ≥ 0,75, CV(RMSE) ≤ 15%, |t| ≥ 2)?',
        pilihan: [{ id: 'layak', label: 'Layak' }, { id: 'tidak', label: 'Tidak layak' }],
        kunci: Md.layak ? 'layak' : 'tidak',
        cara: `R² ${id(Md.r2, 3)}, CV(RMSE) ${id(Md.cvrmse, 2)}%, t produksi ${id(Md.t[1], 1)}. Ketiga kriteria terpenuhi.` },
      { id: 'harap', jenis: 'angka', bobot: 14, toleransi: 2, satuan: 'MWh',
        tanya: 'Berapa energi harapan menurut baseline untuk bulan dengan produksi 700 ton?',
        kunci: harap700,
        cara: `${id(Md.b[0], 1)} + ${id(Md.b[1], 3)} × 700 = ${id(harap700, 0)} MWh. Angka inilah pembanding energi aktual di periode laporan, bukan energi tahun lalu.` },
    ];
  }

  // ===================================================================
  // Kasus 2: pabrik makanan, evaluasi kinerja energi periode laporan
  // ===================================================================
  const prod2a = [880, 850, 920, 960, 990, 900, 1010, 1040, 1080, 1030, 970, 940];
  const cdd2a = [175, 165, 185, 200, 215, 205, 195, 210, 230, 240, 220, 190];
  const derau2a = [42, -60, 27, -33, 54, -21, -45, 36, -18, 48, -39, 9];
  const prod2b = [920, 900, 960, 1000, 1030, 940, 1050, 1070, 1060, 1075, 1040, 1150];
  const cdd2b = [180, 170, 190, 205, 220, 210, 200, 215, 235, 238, 225, 195];
  const derau2b = [-27, 36, -42, 18, 30, -24, 33, -36, 21, -15, 27, -18];
  const f2 = (P, C) => 1450 + 1.6 * P + 2.4 * C;
  // Aksi (VSD chiller dan pemulihan panas) berdampak mulai Juli 2025: hemat
  // 6%. Oktober: kebocoran refrigeran membuat chiller bekerja lebih berat.
  const efek2 = [0, 0, 0, 0, 0, 0, -0.06, -0.06, -0.06, 0.05, -0.06, -0.06];
  const p2 = proyek({
    org: { nama: 'PT Rasa Sejati Pangan', sektor: 'industri', jenis: 'Makanan beku dan minuman', lokasi: 'Kabupaten Pasuruan', tahunDasar: 2024, tahunLapor: 2025 },
    u1: {
      energi: { listrik: 29800000, gas: 31500, solar: 12000 },
      harga: { listrik: 1115, gas: 110000, solar: 13500 },
      isu: ['tarif', 'regulasi', 'cuaca', 'ekspansi'],
      pihak: [{ pihak: 'Kementerian ESDM', persyaratan: 'Laporan tahunan manajemen energi' }],
      lingkup: 'Pabrik pengolahan, gudang beku, utilitas, dan kantor.', batas: 'Satu lokasi pabrik di Pasuruan.',
    },
    u2: {
      kebijakan: ['sesuai', 'kerangka', 'sumberdaya', 'legal', 'perbaikan', 'pengadaan', 'desain'],
      tim: [{ nama: 'Bambang Sutejo', peran: 'puncak' }, { nama: 'Maya Lestari, S.T.', peran: 'manajer', bersertifikat: true, berlaku: '2027-08-30' }],
    },
    u3: {
      penggunaan: [
        { nama: 'Chiller dan gudang beku', mwh: 15200 }, { nama: 'Boiler gas (uap)', mwh: 9230 },
        { nama: 'Lini proses', mwh: 8100 }, { nama: 'Kompresor', mwh: 3900 }, { nama: 'Penerangan dan kantor', mwh: 1800 },
      ],
      baseline: Object.assign({ bulan: bulanan(2024, { v1: prod2a, v2: cdd2a }, (r, i) => f2(r.v1, r.v2) + derau2a[i]) },
        { nama: { v1: 'Produksi', v2: 'CDD (derajat-hari pendinginan)', v3: '' }, satuan: { v1: 'ton', v2: '°C·hari', v3: '' } }),
      pakai: ['v1', 'v2'],
      rencana: { targetPersen: 3, tahunTarget: 2025, anggaran: '', bunga: 10, aksi: [
        { nama: 'VSD pada chiller gudang beku', seu: 'Chiller dan gudang beku', energi: 'listrik', hematMwh: 1400, investasi: 1800000000, umur: 12, pilih: true },
        { nama: 'Pemulihan panas kondensor untuk air umpan boiler', seu: 'Boiler gas (uap)', energi: 'gas', hematMwh: 1300, investasi: 950000000, umur: 15, pilih: true },
      ] },
    },
    u6: { lapor: { bulan: bulanan(2025, { v1: prod2b, v2: cdd2b }, (r, i) => f2(r.v1, r.v2) * (1 + efek2[i]) + derau2b[i]) } },
  });
  p2.u7.legal = { tanggal: '2026-02-10', auditTerakhir: '2024-06-03', rekomendasi: [], laporan: [{ tahunData: 2024, tanggalKirim: '2025-06-18' }], tinjauanTerakhir: '2026-01-25', rencanaAda: true };

  function soalMakanan(M, k) {
    const H = M.hitung(k.data);
    const E = H.evaluasi, Md = H.model;
    const akt24 = Md.total;
    const mentah = (E.aktual - akt24) / akt24 * 100;
    const target = k.data.u3.rencana.targetPersen;
    const mulai = E.rows.findIndex(r => r.selisih < -2 * Md.rmse);
    const rb = E.rows.find(r => r.bulan === E.menyimpang[0]) || E.rows[0];
    const rl = E.rows.find(r => r.bulan === E.luarRentang[0]) || E.rows[0];
    return [
      { id: 'hemat', jenis: 'angka', bobot: 16, toleransi: 3, satuan: 'MWh',
        tanya: 'Berapa penghematan energi 2025 terhadap baseline yang dinormalisasi (Σ harapan − Σ aktual)?',
        kunci: E.hemat,
        cara: `Model 2024: E = ${id(Md.b[0], 1)} + ${id(Md.b[1], 3)} × produksi + ${id(Md.b[2], 3)} × CDD. Masukkan produksi dan CDD tiap bulan 2025: Σ harapan ${id(E.harap, 0)} MWh, Σ aktual ${id(E.aktual, 0)} MWh, hemat ${id(E.hemat, 0)} MWh.` },
      { id: 'persen', jenis: 'angka', bobot: 14, toleransi: 5, tolAbs: 0.2, satuan: '%',
        tanya: 'Berapa persen peningkatan kinerja energi 2025 (hemat ÷ Σ harapan)?',
        kunci: E.persen,
        cara: `${id(E.hemat, 0)} ÷ ${id(E.harap, 0)} × 100% = ${id(E.persen, 2)}%.` },
      { id: 'mentah', jenis: 'angka', bobot: 12, toleransi: 5, tolAbs: 0.2, satuan: '%',
        tanya: 'Bila energi aktual 2025 dibandingkan mentah dengan energi aktual 2024, berapa persen perubahannya (positif = naik)?',
        kunci: mentah,
        cara: `(${id(E.aktual, 0)} − ${id(akt24, 0)}) ÷ ${id(akt24, 0)} × 100% = ${id(mentah, 2)}%. Energi naik karena produksi dan CDD 2025 lebih tinggi. Perbandingan mentah menyesatkan; kinerja dinilai dari baseline yang dinormalisasi.` },
      { id: 'target', jenis: 'pilih', bobot: 12,
        tanya: `Target perbaikan 2025 adalah ${target}%. Apakah tercapai?`,
        pilihan: YA_TIDAK, kunci: E.persen >= target ? 'ya' : 'tidak',
        cara: `Peningkatan ${id(E.persen, 2)}% ${E.persen >= target ? 'memenuhi' : 'belum memenuhi'} target ${target}%. Aksi baru berdampak mulai Juli dan Oktober boros, sehingga hemat setahun penuh belum tercapai.` },
      { id: 'boros', jenis: 'pilih', bobot: 14,
        tanya: 'Bulan mana yang konsumsinya melebihi harapan lebih dari 2 × RMSE sehingga wajib diselidiki?',
        pilihan: opsiBulan(2025), kunci: E.menyimpang[0],
        cara: `RMSE model ${id(Md.rmse, 1)} MWh. ${namaBulan(rb.bulan)}: aktual ${id(rb.aktual, 0)}, harapan ${id(rb.harap, 0)}, selisih +${id(rb.selisih, 0)} MWh (lebih dari 2 × RMSE = ${id(2 * Md.rmse, 0)}). Di grafik CUSUM kemiringan berbalik naik di bulan ini. Bulan hemat juga menyimpang dari model, tetapi itu hasil aksi yang direncanakan.` },
      { id: 'luar', jenis: 'pilih', bobot: 12,
        tanya: 'Bulan mana yang variabelnya berada di luar rentang data baseline sehingga harapannya ekstrapolasi?',
        pilihan: opsiBulan(2025), kunci: E.luarRentang[0],
        cara: `Produksi baseline 2024 berkisar ${M.r1(Md.rentang[0].min)}–${M.r1(Md.rentang[0].max)} ton dan CDD ${M.r1(Md.rentang[1].min)}–${M.r1(Md.rentang[1].max)}. ${namaBulan(rl.bulan)} memproduksi ${rl.x[0]} ton dengan CDD ${rl.x[1]}. Hasil bulan itu dilaporkan dengan catatan (ISO 50015).` },
      { id: 'mulai', jenis: 'pilih', bobot: 10,
        tanya: 'Mulai bulan apa aksi penghematan terlihat jelas (kemiringan CUSUM turun tajam)?',
        pilihan: opsiBulan(2025), kunci: E.rows[mulai].bulan,
        cara: `Januari–Juni selisih bulanan kecil (di dalam ±2 × RMSE). Sejak ${namaBulan(E.rows[mulai].bulan)} selisih sekitar ${id(E.rows[mulai].selisih, 0)} MWh per bulan sehingga CUSUM turun tajam.` },
      { id: 'cdd', jenis: 'angka', bobot: 10, toleransi: 5, satuan: 'MWh per °C·hari',
        tanya: 'Berapa koefisien CDD pada model baseline?',
        kunci: Md.b[2],
        cara: `Koefisien CDD ${id(Md.b[2], 3)} MWh per °C·hari (t = ${id(Md.t[2], 1)}).` },
    ];
  }

  // ===================================================================
  // Kasus 3: hotel, kewajiban gedung dan model dua variabel
  // ===================================================================
  const cdd3 = [205, 190, 215, 220, 230, 215, 200, 205, 220, 240, 245, 225];
  const okup3 = [68, 62, 66, 72, 70, 78, 92, 95, 84, 76, 70, 88];
  const hujan3 = [22, 20, 18, 12, 8, 6, 5, 4, 6, 9, 15, 21];
  const derau3 = [14, -18, 8, -12, 20, -6, -16, 12, -10, 18, -14, 4];
  const f3 = (c, o) => 245 + 0.95 * c + 2.3 * o;
  const tot3 = B.reduce((s, _, i) => s + f3(cdd3[i], okup3[i]), 0);
  const geser3 = (7850 - tot3) / 12;
  const p3 = proyek({
    org: { nama: 'Hotel Samudra Biru', sektor: 'gedung', jenis: 'Hotel bintang 5, 420 kamar', lokasi: 'Badung, Bali', tahunDasar: 2024, tahunLapor: 2025 },
    u1: {
      energi: { listrik: 7850000, lpg: 62000, solar: 18000 },
      harga: { listrik: 1445, lpg: 16000, solar: 13500 },
      isu: ['tarif', 'regulasi', 'cuaca', 'peralatan'],
      pihak: [{ pihak: 'Pemilik hotel', persyaratan: 'Biaya energi per kamar terjual turun' }, { pihak: 'Tamu', persyaratan: 'Kenyamanan termal kamar' }],
      lingkup: 'Seluruh bangunan hotel, kolam, dapur, dan binatu.', batas: 'Satu tapak hotel.',
    },
    u2: { kebijakan: ['sesuai', 'kerangka', 'sumberdaya', 'legal', 'perbaikan', 'pengadaan', 'desain'], tim: [{ nama: 'Made Adnyana', peran: 'puncak' }, { nama: 'Ni Luh Sari, S.T.', peran: 'manajer', bersertifikat: true, berlaku: '2027-11-01' }] },
    u3: {
      penggunaan: [
        { nama: 'Chiller dan AHU', mwh: 3900 }, { nama: 'Pompa dan menara pendingin', mwh: 980 }, { nama: 'Air panas (LPG + pompa kalor)', mwh: 1210 },
        { nama: 'Dapur', mwh: 760 }, { nama: 'Penerangan', mwh: 690 }, { nama: 'Lift dan eskalator', mwh: 420 }, { nama: 'Binatu', mwh: 520 }, { nama: 'Kolam dan taman', mwh: 335 },
      ],
      baseline: Object.assign({ bulan: bulanan(2024, { v1: cdd3, v2: okup3, v3: hujan3 }, (r, i) => f3(r.v1, r.v2) + geser3 + derau3[i]) },
        { nama: { v1: 'CDD (derajat-hari pendinginan)', v2: 'Okupansi kamar', v3: 'Hari hujan' }, satuan: { v1: '°C·hari', v2: '%', v3: 'hari' } }),
      pakai: ['v1', 'v2', 'v3'],
      rencana: { targetPersen: 6, tahunTarget: 2026, anggaran: '', bunga: 10, aksi: [] },
    },
  });
  p3.u7.legal = { tanggal: '2025-04-01', auditTerakhir: '', rekomendasi: [], laporan: [], tinjauanTerakhir: '', rencanaAda: false };

  function soalHotel(M, k) {
    const d = M.salin(k.data);
    const H = M.hitung(d);
    const K = H.konteks;
    const M3 = H.model;
    const M2 = M.modelBaseline(d.u3.baseline, ['v1', 'v2']);
    const harap = M2.prediksi([250, 85]);
    const targetMwh = d.u3.rencana.targetPersen / 100 * M2.total;
    return [
      { id: 'toe', jenis: 'angka', bobot: 10, toleransi: 2, satuan: 'TOE',
        tanya: 'Berapa total konsumsi energi hotel tahun 2024 dalam TOE?',
        kunci: K.toe,
        cara: `Listrik ${id(K.baris[0].mwh, 0)} MWh, LPG 62.000 kg × 47,3 MJ/kg = ${id(K.baris[3].mwh, 1)} MWh, solar ${id(K.baris[2].mwh, 1)} MWh. Total ${id(K.mwh, 0)} MWh ÷ 11,63 = ${id(K.toe, 1)} TOE.` },
      { id: 'wajib', jenis: 'pilih', bobot: 10,
        tanya: 'Apakah hotel ini wajib melaksanakan manajemen energi?',
        pilihan: [{ id: 'wajib', label: 'Wajib, karena bangunan gedung ≥ 500 TOE/tahun' }, { id: 'tidak', label: 'Tidak wajib, karena di bawah 4.000 TOE/tahun' }],
        kunci: K.wajib ? 'wajib' : 'tidak',
        cara: `Hotel termasuk sektor bangunan gedung dengan ambang 500 TOE. Total ${id(K.toe, 0)} TOE ${K.wajib ? 'melewati' : 'di bawah'} ambang itu.` },
      { id: 'lemah', jenis: 'pilih', bobot: 12,
        tanya: 'Model awal memakai tiga variabel (CDD, okupansi, hari hujan). Variabel mana yang tidak signifikan (|t| < 2) dan harus dikeluarkan?',
        pilihan: [{ id: 'v1', label: 'CDD' }, { id: 'v2', label: 'Okupansi kamar' }, { id: 'v3', label: 'Hari hujan' }],
        kunci: M3.tLemah[0],
        cara: `Nilai t: CDD ${id(M3.t[1], 1)}, okupansi ${id(M3.t[2], 1)}, hari hujan ${id(M3.t[3], 2)}. Hari hujan tidak menjelaskan konsumsi setelah CDD diperhitungkan, jadi dikeluarkan.` },
      { id: 'kCdd', jenis: 'angka', bobot: 12, toleransi: 4, satuan: 'MWh per °C·hari',
        tanya: 'Setelah hari hujan dikeluarkan, berapa koefisien CDD pada model dua variabel?',
        kunci: M2.b[1],
        cara: `E = ${id(M2.b[0], 1)} + ${id(M2.b[1], 3)} × CDD + ${id(M2.b[2], 3)} × okupansi.` },
      { id: 'kOkup', jenis: 'angka', bobot: 12, toleransi: 4, satuan: 'MWh per % okupansi',
        tanya: 'Berapa koefisien okupansi pada model dua variabel?',
        kunci: M2.b[2],
        cara: `Setiap kenaikan okupansi 1 poin persen menambah ${id(M2.b[2], 2)} MWh per bulan (t = ${id(M2.t[2], 1)}).` },
      { id: 'r2', jenis: 'angka', bobot: 10, toleransi: 1, tolAbs: 0.01, satuan: '',
        tanya: 'Berapa R² model dua variabel (0–1)?',
        kunci: M2.r2,
        cara: `R² = 1 − SSE/SST = ${id(M2.r2, 3)}; CV(RMSE) ${id(M2.cvrmse, 2)}%. Model layak.` },
      { id: 'cv', jenis: 'angka', bobot: 10, toleransi: 5, tolAbs: 0.1, satuan: '%',
        tanya: 'Berapa CV(RMSE) model dua variabel?',
        kunci: M2.cvrmse,
        cara: `RMSE = √(SSE ÷ (12 − 3)) = ${id(M2.rmse, 2)} MWh; dibagi rata-rata ${id(M2.ybar, 1)} MWh = ${id(M2.cvrmse, 2)}%.` },
      { id: 'harap', jenis: 'angka', bobot: 12, toleransi: 2, satuan: 'MWh',
        tanya: 'Berapa listrik harapan untuk bulan dengan CDD 250 dan okupansi 85%?',
        kunci: harap,
        cara: `${id(M2.b[0], 1)} + ${id(M2.b[1], 3)} × 250 + ${id(M2.b[2], 3)} × 85 = ${id(harap, 1)} MWh. CDD 250 sedikit di atas rentang baseline (maks 245), jadi hasilnya ekstrapolasi kecil.` },
      { id: 'target', jenis: 'angka', bobot: 12, toleransi: 2, satuan: 'MWh',
        tanya: 'Target 2026: perbaikan kinerja 6% terhadap baseline listrik 2024. Berapa MWh penghematan per tahun yang harus dicapai pada kondisi baseline?',
        kunci: targetMwh,
        cara: `6% × ${id(M2.total, 0)} MWh = ${id(targetMwh, 0)} MWh per tahun.` },
    ];
  }

  // ===================================================================
  // Kasus 4: rumah sakit, kebijakan, kepatuhan, audit internal
  // ===================================================================
  const TEMUAN4 = [
    { id: 't1', teks: 'Tinjauan energi terakhir 2023. Gedung rawat inap baru (8.000 m²) beroperasi sejak 2025 belum dimasukkan dan SEU tidak ditetapkan ulang.', kunci: 'mayor',
      alasan: 'Persyaratan 6.3 (tinjauan energi diperbarui saat ada perubahan besar) tidak dijalankan sama sekali; dampaknya sistemik pada EnPI dan target.' },
    { id: 't2', teks: 'Satu dari 14 meter energi chiller terlambat kalibrasi dua bulan.', kunci: 'minor',
      alasan: 'Kekeliruan tunggal; sistem kalibrasi berjalan untuk 13 meter lain.' },
    { id: 't3', teks: 'Dua operator boiler shift malam belum mengikuti pelatihan kriteria operasi; operator shift lain sudah.', kunci: 'minor',
      alasan: 'Program kompetensi ada dan berjalan, tetapi belum lengkap untuk sebagian kecil personel.' },
    { id: 't4', teks: 'Poster kebijakan energi di lobi sudah pudar, meski kebijakan tersedia di intranet dan dijelaskan saat orientasi.', kunci: 'observasi',
      alasan: 'Persyaratan komunikasi tetap terpenuhi; ini peluang perbaikan, bukan ketidaksesuaian.' },
    { id: 't5', teks: 'Tidak ada bukti tinjauan manajemen selama 16 bulan terakhir.', kunci: 'mayor',
      alasan: 'Persyaratan 9.3 tidak dilaksanakan sama sekali dalam periode yang direncanakan.' },
  ];
  const KELAS_OPSI = Object.keys(M.KELAS).map(k => ({ id: k, label: M.KELAS[k] }));
  const DOK4 = ['lingkup', 'manual', 'tinjauan', 'prosedurDok', 'enb', 'notulen', 'auditInternal', 'tinjauanMgmt'];
  const MASUK4 = ['tindakLanjut', 'gaji', 'enpi', 'merek', 'kinerjaSme', 'target'];
  const p4 = proyek({
    org: { nama: 'RSUD Kota Harapan', sektor: 'gedung', jenis: 'Rumah sakit tipe B, 350 tempat tidur', lokasi: 'Kota Harapan (fiktif)', tahunDasar: 2023, tahunLapor: 2025 },
    u1: {
      energi: { listrik: 5600000, solar: 22000, lpg: 15000 },
      harga: { listrik: 1445, solar: 13500, lpg: 16000 },
      isu: ['tarif', 'regulasi', 'ekspansi', 'peralatan'],
      pihak: [{ pihak: 'Kementerian ESDM', persyaratan: 'Laporan tahunan manajemen energi' }, { pihak: 'Kementerian Kesehatan', persyaratan: 'Suhu dan tekanan ruang operasi sesuai standar' }, { pihak: 'Pemerintah kota', persyaratan: 'Anggaran energi turun' }],
      lingkup: 'Semua gedung RSUD di satu kompleks.', batas: 'Kompleks RSUD Jl. Merdeka 10.',
    },
    u2: {
      kebijakan: ['sesuai', 'kerangka', 'sumberdaya', 'legal', 'perbaikan', 'angka'],
      tim: [
        { nama: 'dr. Sri Handayani, MARS', peran: 'puncak' },
        { nama: 'Yusuf Hamdani, S.T.', peran: 'manajer', bersertifikat: true, berlaku: '2026-03-31' },
        { nama: 'Teguh Prasetyo', peran: 'pemilikSeu' },
      ],
    },
    u3: {
      penggunaan: [{ nama: 'Chiller dan AHU', mwh: 2950 }, { nama: 'Peralatan medis', mwh: 980 }, { nama: 'Penerangan', mwh: 620 }, { nama: 'Boiler LPG (sterilisasi dan binatu)', mwh: 197 }, { nama: 'Lain-lain', mwh: 1271 }],
    },
    u4: {
      kompetensi: [{ personel: 'Operator chiller (4 orang)', seu: true, terlatih: true }, { personel: 'Operator boiler shift malam (2 orang)', seu: true, terlatih: false }, { personel: 'Staf administrasi', seu: false, terlatih: false }],
      dokumen: ['lingkup', 'kebijakan', 'tinjauan', 'manual'],
    },
    u7: {
      legal: {
        tanggal: '2026-07-15', auditTerakhir: '2023-08-21', rencanaAda: true,
        rekomendasi: [
          { nama: 'Ganti lampu TL ke LED di rawat jalan', selesai: true }, { nama: 'Setpoint chiller 7 → 9 °C di luar ruang operasi', selesai: true },
          { nama: 'VSD pada AHU', selesai: true }, { nama: 'Isolasi pipa uap boiler', selesai: false }, { nama: 'BMS untuk jadwal AHU', selesai: false },
        ],
        laporan: [{ tahunData: 2024, tanggalKirim: '2025-06-25' }, { tahunData: 2025, tanggalKirim: '2026-07-03' }],
        tinjauanTerakhir: '2025-03-10',
      },
      masukan: [],
    },
    u8: { temuan: TEMUAN4.map(t => ({ teks: t.teks, kelas: '', akar: '', koreksi: '', korektif: '' })) },
  });

  function soalRs(M, k) {
    const d = k.data;
    const H = M.hitung(d);
    const K = H.konteks, L = H.legal, KB = H.kebijakan;
    const audit = L.hasil.find(h => h.id === 'audit');
    const kw = L.hasil.map(h => ({ id: h.id, label: h.teks }));
    const dokWajib = DOK4.filter(x => M.DOKUMEN.find(dd => dd.id === x).wajib);
    const masukWajib = MASUK4.filter(x => M.MASUKAN.find(dd => dd.id === x).wajib);
    const soal = [
      { id: 'toe', jenis: 'angka', bobot: 8, toleransi: 2, satuan: 'TOE',
        tanya: 'Berapa total konsumsi energi RSUD per tahun dalam TOE?',
        kunci: K.toe,
        cara: `Listrik ${id(K.baris[0].toe, 1)} + solar ${id(K.baris[2].toe, 1)} + LPG ${id(K.baris[3].toe, 1)} = ${id(K.toe, 1)} TOE, di atas ambang gedung 500 TOE, jadi semua kewajiban berlaku.` },
      { id: 'kebijakan', jenis: 'centang', bobot: 12,
        tanya: 'Draf kebijakan energi RSUD sudah disusun. Centang unsur wajib ISO 50001 (klausul 5.2) yang belum ada di draf.',
        pilihan: M.KEBIJAKAN.map(x => ({ id: x.id, label: x.teks })),
        kunci: KB.kurang.map(x => x.id),
        cara: `Draf belum memuat: ${KB.kurang.map(x => x.teks.toLowerCase()).join('; ')}. Angka target boleh ada, tetapi bukan syarat; target ditetapkan di rencana energi (6.2).` },
      { id: 'patuh', jenis: 'centang', bobot: 14,
        tanya: 'Evaluasi kepatuhan per 15 Juli 2026. Centang kewajiban yang TIDAK dipenuhi.',
        pilihan: kw, kunci: L.tidakPatuh,
        cara: L.hasil.map(h => `${h.teks}: ${M.STATUS_LEGAL[h.status]}. ${h.rinci}`).join(' ') },
      { id: 'audit', jenis: 'pilih', bobot: 8,
        tanya: 'Paling lambat kapan audit energi berikutnya harus selesai?',
        pilihan: [{ id: '2026-08-21', label: '21 Agustus 2026' }, { id: '2026-06-30', label: '30 Juni 2026' }, { id: '2028-08-21', label: '21 Agustus 2028' }, { id: '2027-08-21', label: '21 Agustus 2027' }],
        kunci: audit.batas,
        cara: `Audit paling sedikit 1 kali dalam 3 tahun: audit terakhir 21 Agustus 2023, jadi paling lambat ${M.tglId(audit.batas)}. Dua rekomendasi yang belum selesai juga harus tuntas sebelum tanggal yang sama (3 tahun sejak audit).` },
    ];
    TEMUAN4.forEach((t, i) => soal.push({ id: 'kelas-' + t.id, jenis: 'pilih', bobot: 8,
      tanya: `Klasifikasikan temuan audit internal ${i + 1}: "${t.teks}"`, pilihan: KELAS_OPSI, kunci: t.kunci, cara: t.alasan }));
    soal.push(
      { id: 'dokumen', jenis: 'centang', bobot: 10,
        tanya: 'Centang informasi terdokumentasi yang WAJIB menurut ISO 50001:2018.',
        pilihan: DOK4.map(x => ({ id: x, label: M.DOKUMEN.find(dd => dd.id === x).teks })), kunci: dokWajib,
        cara: 'Sejak edisi 2018 tidak ada kewajiban manual SME atau prosedur tertulis pengendalian dokumen. Notulen rapat mingguan boleh dibuat, tetapi bukan syarat.' },
      { id: 'masukan', jenis: 'centang', bobot: 8,
        tanya: 'Centang masukan wajib untuk tinjauan manajemen (klausul 9.3).',
        pilihan: MASUK4.map(x => ({ id: x, label: M.MASUKAN.find(dd => dd.id === x).teks })), kunci: masukWajib,
        cara: 'Masukan wajib menyangkut kinerja energi dan SME. Gaji tim dan merek peralatan bukan masukan tinjauan manajemen.' });
    return soal;
  }

  // ===================================================================
  // Kasus 5: pabrik logam, rencana aksi, data, kompetensi, LCC, peningkatan
  // ===================================================================
  const prod5 = [3150, 3020, 3300, 3380, 3420, 2900, 3350, 3460, 3520, 3410, 3330, 3260];
  const derau5 = [40, -55, 25, -30, 50, -20, -45, 35, -25, 45, -40, 20];
  const AKSI5 = [
    { nama: 'VSD pada kompresor udara', seu: 'Kompresor udara', energi: 'listrik', hematMwh: 950, investasi: 1400000000, umur: 10 },
    { nama: 'Perbaikan kebocoran udara tekan', seu: 'Kompresor udara', energi: 'listrik', hematMwh: 620, investasi: 150000000, umur: 3 },
    { nama: 'Recuperator gas buang tungku', seu: 'Tungku pemanas billet', energi: 'gas', hematMwh: 1400, investasi: 3800000000, umur: 15 },
    { nama: 'Motor IE4 pompa air pendingin', seu: 'Pompa air pendingin', energi: 'listrik', hematMwh: 380, investasi: 900000000, umur: 15 },
    { nama: 'Lampu LED high bay', seu: 'Penerangan', energi: 'listrik', hematMwh: 260, investasi: 700000000, umur: 10 },
    { nama: 'Penyetelan pembakaran (O₂ trim) tungku', seu: 'Tungku pemanas billet', energi: 'gas', hematMwh: 700, investasi: 250000000, umur: 5 },
    { nama: 'Isolasi dinding dan pintu tungku', seu: 'Tungku pemanas billet', energi: 'gas', hematMwh: 450, investasi: 600000000, umur: 10 },
    { nama: 'Ganti chiller kantor', seu: 'HVAC kantor', energi: 'listrik', hematMwh: 120, investasi: 1200000000, umur: 15 },
  ];
  const p5 = proyek({
    org: { nama: 'PT Logam Prima Mandiri', sektor: 'industri', jenis: 'Rolling mill baja tulangan', lokasi: 'Kota Cilegon', tahunDasar: 2022, tahunLapor: 2025 },
    u1: {
      energi: { listrik: 38500000, gas: 72000, solar: 30000 },
      harga: { listrik: 1115, gas: 110000, solar: 13500 },
      isu: ['tarif', 'regulasi', 'pembeli', 'peralatan', 'budaya'],
      pihak: [{ pihak: 'Kementerian ESDM', persyaratan: 'Laporan tahunan manajemen energi' }, { pihak: 'Bank pemberi kredit', persyaratan: 'Kinerja proyek efisiensi terukur' }],
      lingkup: 'Rolling mill, tungku pemanas billet, utilitas, dan kantor.', batas: 'Satu lokasi di Cilegon.',
    },
    u2: { kebijakan: ['sesuai', 'kerangka', 'sumberdaya', 'legal', 'perbaikan', 'pengadaan', 'desain'], tim: [{ nama: 'Rudi Hartono', peran: 'puncak' }, { nama: 'Dian Puspita, M.T.', peran: 'manajer', bersertifikat: true, berlaku: '2028-05-20' }] },
    u3: {
      penggunaan: [
        { nama: 'Tungku pemanas billet', mwh: 21100 }, { nama: 'Motor rolling mill', mwh: 24300 }, { nama: 'Kompresor udara', mwh: 6900 },
        { nama: 'Pompa air pendingin', mwh: 4100 }, { nama: 'Penerangan', mwh: 1500 }, { nama: 'HVAC kantor', mwh: 900 }, { nama: 'Genset solar', mwh: 300 },
      ],
      baseline: Object.assign({ bulan: bulanan(2022, { v1: prod5 }, (r, i) => 1850 + 0.92 * r.v1 + derau5[i]) },
        { nama: { v1: 'Produksi baja tulangan', v2: '', v3: '' }, satuan: { v1: 'ton', v2: '', v3: '' } }),
      pakai: ['v1'],
      rencana: { targetPersen: 5, tahunTarget: 2027, anggaran: 6000000000, bunga: 10, aksi: AKSI5.map(a => Object.assign({ pilih: false }, a)) },
      meter: [
        { seu: 'Motor rolling mill', ada: true, frekuensi: '15 menit (power meter)' },
        { seu: 'Tungku pemanas billet', ada: false, frekuensi: '' },
        { seu: 'Kompresor udara', ada: true, frekuensi: 'harian (kWh meter)' },
      ],
    },
    u4: {
      kompetensi: [
        { personel: 'Operator tungku (6 orang)', seu: true, terlatih: false },
        { personel: 'Operator kompresor (3 orang)', seu: true, terlatih: true },
        { personel: 'Teknisi listrik rolling mill (4 orang)', seu: true, terlatih: true },
        { personel: 'Staf pengadaan (2 orang)', seu: true, terlatih: false },
        { personel: 'Staf keuangan', seu: false, terlatih: false },
      ],
      dokumen: [],
    },
    u5: { lcc: { umur: 15, bunga: 10, tarif: 1115,
      a: { nama: 'Motor IE3 110 kW', harga: 95000000, kw: 117.0, jam: 7000, pemeliharaan: 2000000 },
      b: { nama: 'Motor IE4 110 kW', harga: 128000000, kw: 114.6, jam: 7000, pemeliharaan: 2000000 } } },
    u9: { riwayat: [
      { tahun: 2023, harap: 57950, aktual: 56760 },
      { tahun: 2024, harap: 59480, aktual: 57310 },
      { tahun: 2025, harap: 61230, aktual: 58420 },
    ] },
  });
  p5.u7.legal = { tanggal: '2026-03-01', auditTerakhir: '2024-11-12', rekomendasi: [], laporan: [{ tahunData: 2024, tanggalKirim: '2025-06-10' }], tinjauanTerakhir: '2026-01-15', rencanaAda: true };

  function soalLogam(M, k) {
    const d = k.data;
    const H = M.hitung(d);
    const RA = H.rencana, T = H.terbaik, L = H.lcc, PG = H.peningkatan;
    const aksi = RA.aksi;
    const cepat = aksi.reduce((a, x) => (x.payback < a.payback ? x : a));
    const luar = aksi.filter((a, i) => !T.idx.includes(i));
    const seuMeter = H.meter;
    const seuNama = H.pareto.seu.map(s => s.nama);
    const meterOpsi = seuNama.map(n => ({ id: n, label: n }));
    const latih = H.latih;
    const kompOpsi = d.u4.kompetensi.map(x => ({ id: x.personel, label: x.personel }));
    const ib = L.opsi.find(o => o.id === 'b'), ia = L.opsi.find(o => o.id === 'a');
    return [
      { id: 'target', jenis: 'angka', bobot: 10, toleransi: 2, satuan: 'MWh/tahun',
        tanya: 'Target perbaikan 5% terhadap energi baseline 2022 (total model). Berapa MWh penghematan per tahun yang dibutuhkan?',
        kunci: RA.targetMwh,
        cara: `Energi baseline 2022 = ${id(H.energiDasar, 0)} MWh. 5% × ${id(H.energiDasar, 0)} = ${id(RA.targetMwh, 0)} MWh.` },
      { id: 'kombinasi', jenis: 'centang', bobot: 18,
        tanya: 'Anggaran Rp 6 miliar, bunga 10%. Centang kombinasi aksi yang memenuhi target dengan NPV total terbesar.',
        pilihan: aksi.map((a, i) => ({ id: 'a' + i, label: a.nama })), kunci: T.idx.map(i => 'a' + i),
        cara: `NPV tiap aksi: ${aksi.map(a => `${a.nama} ${rp(a.npv)}`).join('; ')}. Kombinasi terbaik hemat ${id(T.hemat, 0)} MWh (target ${id(RA.targetMwh, 0)}), biaya ${rp(T.biaya)}, NPV ${rp(T.npv)}. ${luar.map(a => a.npv < 0 ? `${a.nama} tidak dipilih karena NPV negatif.` : `${a.nama} hematnya besar, tetapi harga gas per MWh jauh lebih murah dari listrik sehingga NPV-nya kecil dan investasinya (${rp(a.investasi)}) membuat anggaran terlampaui.`).join(' ')}` },
      { id: 'npv', jenis: 'angka', bobot: 12, toleransi: 3, satuan: 'juta rupiah',
        tanya: 'Berapa NPV total kombinasi terbaik itu (juta rupiah)?',
        kunci: T.npv / 1e6,
        cara: `Σ NPV aksi terpilih = ${rp(T.npv)}.` },
      { id: 'cepat', jenis: 'pilih', bobot: 8,
        tanya: 'Aksi mana yang payback-nya paling cepat?',
        pilihan: aksi.map((a, i) => ({ id: 'a' + i, label: a.nama })), kunci: 'a' + aksi.indexOf(cepat),
        cara: `${cepat.nama}: investasi ${rp(cepat.investasi)}, hemat ${rp(cepat.rp)}/tahun, payback ${id(cepat.payback, 2)} tahun.` },
      { id: 'meter', jenis: 'centang', bobot: 10,
        tanya: 'Rencana pengumpulan data: centang SEU yang belum punya meter.',
        pilihan: meterOpsi, kunci: seuMeter.filter(m => m.celah).map(m => m.seu),
        cara: `SEU (80% kumulatif): ${seuNama.join(', ')}. ${seuMeter.filter(m => m.celah).map(m => m.seu).join(', ')} belum punya meter, padahal SEU wajib dipantau (ISO 50001 6.6).` },
      { id: 'latih', jenis: 'centang', bobot: 10,
        tanya: 'Centang personel yang memengaruhi SEU tetapi belum punya bukti kompetensi (perlu pelatihan).',
        pilihan: kompOpsi, kunci: latih,
        cara: 'Staf pengadaan ikut memengaruhi kinerja energi karena memilih peralatan (8.3). Staf keuangan tidak memengaruhi SEU secara langsung.' },
      { id: 'lcc', jenis: 'pilih', bobot: 8,
        tanya: 'Pengadaan motor pompa 110 kW (15 tahun, bunga 10%). Opsi mana yang dipilih berdasarkan LCC?',
        pilihan: [{ id: 'a', label: d.u5.lcc.a.nama }, { id: 'b', label: d.u5.lcc.b.nama }], kunci: L.terbaik,
        cara: `LCC IE3 ${rp(ia.lcc)}, IE4 ${rp(ib.lcc)}. Selisih harga Rp 33 juta kembali dalam ${id(L.paybackSelisih, 2)} tahun dari hemat listrik.` },
      { id: 'lccNilai', jenis: 'angka', bobot: 8, toleransi: 2, satuan: 'juta rupiah',
        tanya: 'Berapa LCC 15 tahun motor IE4 (juta rupiah)?',
        kunci: ib.lcc / 1e6,
        cara: `Energi ${id(ib.kwh, 0)} kWh × Rp 1.115 = ${rp(ib.energiRp)}/tahun; + pemeliharaan Rp 2 juta; × faktor anuitas ${id(L.anuitas, 3)}; + harga Rp 128 juta = ${rp(ib.lcc)}. Energi ${id(ib.porsiEnergi, 0)}% dari LCC.` },
      { id: 'tren', jenis: 'pilih', bobot: 8,
        tanya: 'Energi aktual naik dari 56.760 (2023) ke 58.420 MWh (2025). Apakah ada bukti peningkatan kinerja energi berkelanjutan?',
        pilihan: [{ id: 'ya', label: 'Ya, perbaikan terhadap baseline naik tiap tahun' }, { id: 'tidak', label: 'Tidak, konsumsi energi naik' }],
        kunci: PG.berkelanjutan ? 'ya' : 'tidak',
        cara: `Perbaikan terhadap energi harapan: ${PG.rows.map(r => `${r.tahun} ${id(r.persen, 2)}%`).join(', ')}. Konsumsi naik karena produksi naik, tetapi kinerja energi membaik tiap tahun.` },
      { id: 'persen25', jenis: 'angka', bobot: 8, toleransi: 3, tolAbs: 0.1, satuan: '%',
        tanya: 'Berapa persen perbaikan kinerja energi 2025?',
        kunci: PG.terakhir.persen,
        cara: `(61.230 − 58.420) ÷ 61.230 × 100% = ${id(PG.terakhir.persen, 2)}%.` },
    ];
  }

  M.KASUS.push(
    { id: 'tekstil', judul: 'Pabrik tekstil: kewajiban dan tinjauan energi', tingkat: 'Dasar', sektor: 'industri',
      unit: [1, 3], kunci: ['u1', 'u3'],
      ringkas: 'Pabrik pemintalan dan tenun memakai listrik, batubara, dan solar. Tentukan apakah wajib manajemen energi, tetapkan SEU, dan buat baseline EnPI.',
      konteks: [
        'PT Benang Nusantara (fiktif) baru menunjuk manajer energi. Direksi bertanya apakah perusahaan termasuk wajib manajemen energi, karena tagihan listriknya "hanya" 28,7 GWh.',
        'Data 2024 sudah dikumpulkan: konsumsi tiap pembawa energi, perkiraan penggunaan energi per peralatan, dan energi bulanan beserta produksi benang.',
      ],
      tugas: [
        'Hitung TOE dan status kewajiban di langkah Konteks.',
        'Di langkah Rencana Energi, buat Pareto penggunaan energi, tetapkan SEU, lalu buat model baseline terhadap produksi.',
        'Hasil hitung di langkah Konteks dan Rencana Energi terkunci sampai jawaban dikirim.',
      ],
      data: p1, soal: soalTekstil },
    { id: 'makanan', judul: 'Pabrik makanan: evaluasi kinerja energi', tingkat: 'Menengah', sektor: 'industri',
      unit: [6, 9], kunci: ['u6', 'u9'],
      ringkas: 'Dua aksi hemat berjalan mulai pertengahan 2025, tetapi energi total justru naik. Nilai kinerja energi dengan baseline dua variabel dan CUSUM.',
      konteks: [
        'PT Rasa Sejati Pangan (fiktif) memasang VSD chiller dan pemulihan panas kondensor pada Juni 2025. Direktur keuangan heran tagihan energi 2025 naik dibanding 2024.',
        'Baseline 2024 memakai produksi dan CDD. Target perbaikan kinerja 2025 adalah 3%.',
      ],
      tugas: [
        'Pelajari model baseline di langkah Rencana Energi.',
        'Di langkah Evaluasi Kinerja Energi, bandingkan aktual 2025 dengan harapan, baca CUSUM, dan temukan bulan yang perlu diselidiki.',
        'Hasil di langkah Evaluasi Kinerja Energi dan Peningkatan terkunci sampai jawaban dikirim.',
      ],
      data: p2, soal: soalMakanan },
    { id: 'hotel', judul: 'Hotel: kewajiban gedung dan model dua variabel', tingkat: 'Menengah', sektor: 'gedung',
      unit: [1, 3], kunci: ['u1', 'u3'],
      ringkas: 'Hotel resor memakai listrik, LPG, dan solar. Tentukan kewajibannya, pilih variabel relevan untuk baseline, dan tetapkan target.',
      konteks: [
        'Hotel Samudra Biru (fiktif) menyiapkan sistem manajemen energi. Konsultan sebelumnya memasukkan tiga variabel ke model: CDD, okupansi, dan jumlah hari hujan.',
        'Baseline listrik bulanan 2024 tersedia. Manajemen ingin target perbaikan 6% pada 2026.',
      ],
      tugas: [
        'Hitung TOE di langkah Konteks; perhatikan ambang untuk bangunan gedung.',
        'Di langkah Rencana Energi, uji signifikansi tiap variabel, keluarkan yang tidak signifikan, lalu baca koefisien dan kelayakan model.',
        'Hasil di langkah Konteks dan Rencana Energi terkunci sampai jawaban dikirim.',
      ],
      data: p3, soal: soalHotel },
    { id: 'rs', judul: 'Rumah sakit: kebijakan, kepatuhan, dan audit internal', tingkat: 'Menengah', sektor: 'gedung',
      unit: [2, 4, 7, 8], kunci: ['u1', 'u2', 'u4', 'u7'],
      ringkas: 'Evaluasi kebijakan energi, dokumen wajib, kepatuhan regulasi per tanggal, dan kelas temuan audit internal sebuah RSUD.',
      konteks: [
        'RSUD Kota Harapan (fiktif) menjalankan SME sejak 2023. Pada 15 Juli 2026 Anda diminta memimpin evaluasi kepatuhan dan menindaklanjuti audit internal.',
        'Sertifikat kompetensi manajer energi berlaku sampai 31 Maret 2026. Laporan tahunan data 2025 dikirim 3 Juli 2026.',
      ],
      tugas: [
        'Periksa draf kebijakan (langkah Kepemimpinan), dokumen (Dukungan), dan kepatuhan (Evaluasi SME).',
        'Klasifikasikan temuan audit internal di langkah Tindakan Perbaikan.',
        'Hasil pemeriksaan di langkah Konteks, Kepemimpinan, Dukungan, dan Evaluasi SME terkunci sampai jawaban dikirim.',
      ],
      data: p4, soal: soalRs },
    { id: 'logam', judul: 'Pabrik baja: rencana aksi, pengadaan, dan peningkatan', tingkat: 'Lanjut', sektor: 'industri',
      unit: [3, 4, 5, 9], kunci: ['u3', 'u4', 'u5', 'u9'],
      ringkas: 'Pilih kombinasi aksi dalam anggaran untuk mencapai target, tutup celah meter dan kompetensi, bandingkan LCC motor, dan buktikan peningkatan berkelanjutan.',
      konteks: [
        'PT Logam Prima Mandiri (fiktif) menetapkan target perbaikan kinerja energi 5% terhadap baseline 2022 pada 2027, dengan anggaran investasi Rp 6 miliar.',
        'Tim mengusulkan delapan aksi. Bagian pengadaan juga akan membeli motor pompa 110 kW baru.',
      ],
      tugas: [
        'Di langkah Rencana Energi, nilai tiap aksi (payback, NPV), pilih kombinasi terbaik, dan periksa rencana pengumpulan data.',
        'Di langkah Dukungan dan Operasi, tentukan kebutuhan pelatihan dan pilihan motor berdasarkan LCC. Lalu periksa tren di langkah Peningkatan.',
        'Hasil di langkah Rencana Energi, Dukungan, Operasi, dan Peningkatan terkunci sampai jawaban dikirim.',
      ],
      data: p5, soal: soalLogam },
  );
});
