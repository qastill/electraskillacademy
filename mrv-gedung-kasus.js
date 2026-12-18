/*
 * mrv-gedung-kasus.js
 * Kasus latihan berpenilaian Praktikum MRV Karbon Gedung. Semua lembaga,
 * gedung, dan angka paket kebijakan bersifat fiktif atau ilustratif.
 * Kunci jawaban dihitung dari mesin (mrv-gedung-engine.js) agar selalu
 * konsisten dengan alat.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory;
  else factory(root.MrvGedung);
})(typeof self !== 'undefined' ? self : this, function (M) {
  'use strict';
  if (!M) return;
  const iT = y => y - M.T0;
  // Angka gaya Indonesia (koma desimal, titik ribuan) untuk teks pembahasan.
  const id = (x, d = 1) => Number(x).toLocaleString('id-ID', { maximumFractionDigits: d });
  const d1 = x => id(x, 1);

  function dt(luas, kwh, o) {
    return Object.assign({ luas, kwh, pv: '', lpg: '', solar: '', gas: '', bulan: 12, sumber: 'tagihan' }, o || {});
  }
  const kosong = () => M.dataTahunKosong();

  // ===================================================================
  // Kasus 1: paket kebijakan nasional (ilustratif)
  // ===================================================================
  const nas = M.nasionalKosong();
  nas.kebijakan = {
    grid:     { aktif: true, mode: 'sendiri', fe2030: 0.70, fe2040: 0.50, fe2050: 0.30, fe2060: 0.15 },
    baru:     { aktif: true, p2030: 25, p2040: 45, p2050: 60 },
    retrofit: { aktif: true, mulai: 2027, laju: 2 },
    material: { aktif: true, p2030: 10, p2040: 25, p2050: 40 },
  };

  const PERNYATAAN = [
    { id: 'porsiEmb', label: 'Porsi karbon embodied terhadap emisi total skenario kebijakan lebih besar di 2050 daripada di 2025.' },
    { id: 'jumlah', label: 'Jumlah penghematan keempat tuas yang dijalankan sendiri-sendiri sama dengan penghematan paket di 2050.' },
    { id: 'retrofit', label: 'Retrofit menambah emisi embodied pada tahun pekerjaannya dilakukan.' },
    { id: 'op2060', label: 'Emisi operasional skenario kebijakan sudah nol pada 2060.' },
    { id: 'acuan2030', label: 'Skenario kebijakan sudah berada di bawah jalur acuan net zero pada 2030.' },
  ];

  const SISI_GEDUNG = ['baru', 'retrofit', 'material'];

  function soalNasional(M, k) {
    const n = k.data.nasional;
    const H = M.hitungNasional(n);
    const d = n.dasar;
    const t50 = H.tonggak.find(t => t.tahun === 2050);
    const t30 = H.tonggak.find(t => t.tahun === 2030);
    const kom = H.intensitas.find(x => x.tipe === 'komersial');
    const opHunian = H.bau.per.hunian.op[0];
    const benar = {
      porsiEmb: H.porsiEmb[2050] > H.porsiEmb[2025],
      jumlah: Math.abs(H.jumlahSendiri2050 - H.hematPaket[iT(2050)]) / H.hematPaket[iT(2050)] < 0.01,
      retrofit: !!(n.kebijakan.retrofit.aktif && M.num(n.kebijakan.retrofit.laju) > 0),
      op2060: H.kebijakan.op[iT(2060)] < 0.01,
      acuan2030: t30.sesuai,
    };
    const hemat50 = Object.fromEntries(H.tuas.map(t => [t.id, t.hemat[iT(2050)]]));
    const tuas50 = H.tuas.map(t => `${t.label}: ${d1(t.hemat[iT(2050)])} Mt`).join('; ');
    return [
      { id: 'opHunian', jenis: 'angka', bobot: 12, toleransi: 3, satuan: 'MtCO₂e',
        tanya: 'Dari data dasar, berapa emisi operasional gedung hunian Indonesia pada 2025?',
        kunci: opHunian,
        cara: `Luas × IKE × FE ÷ 1.000 = ${id(d.tipe.hunian.luas, 3)} juta m² × ${id(d.tipe.hunian.ike, 3)} kWh/m² × ${id(d.fe0, 3)} ÷ 1.000.` },
      { id: 'intKomersial', jenis: 'angka', bobot: 12, toleransi: 3, satuan: 'kgCO₂e/m²/tahun',
        tanya: 'Berapa intensitas karbon seluruh siklus gedung komersial per m² per tahun pada 2025 (operasional ditambah embodied yang dibagi umur 50 tahun)?',
        kunci: kom.total,
        cara: `Operasional = IKE × FE = ${id(d.tipe.komersial.ike, 3)} × ${id(d.fe0, 3)} = ${d1(kom.op)}; embodied tahunan = ${id(d.tipe.komersial.ec, 3)} ÷ 50 = ${d1(kom.emb)}.` },
      { id: 'fe2045', jenis: 'angka', bobot: 10, toleransi: 2, satuan: 'kgCO₂e/kWh',
        tanya: 'Paket menetapkan target faktor emisi jaringan untuk 2040 dan 2050. Berapa faktor emisi yang dipakai model untuk 2045?',
        kunci: H.kebijakan.fe[iT(2045)],
        cara: 'Target antartonggak diinterpolasi linear: (FE 2040 + FE 2050) ÷ 2.' },
      { id: 'total2050', jenis: 'angka', bobot: 12, toleransi: 3, satuan: 'MtCO₂e',
        tanya: 'Berapa emisi total (operasional + embodied) skenario kebijakan pada 2050?',
        kunci: t50.kebijakan,
        cara: 'Baca tabel tonggak di langkah Jalur emisi, kolom Kebijakan baris 2050.' },
      { id: 'turun2050', jenis: 'angka', bobot: 12, toleransi: 3, tolAbs: 1, satuan: '%',
        tanya: 'Berapa persen penurunan emisi total skenario kebijakan terhadap BAU pada 2050?',
        kunci: t50.turunBau,
        cara: `(BAU − Kebijakan) ÷ BAU × 100% = (${d1(t50.bau)} − ${d1(t50.kebijakan)}) ÷ ${d1(t50.bau)}.` },
      { id: 'posisi2050', jenis: 'pilih', bobot: 10,
        tanya: 'Pada 2050, di mana posisi skenario kebijakan terhadap jalur acuan net zero 2060?',
        pilihan: [{ id: 'sesuai', label: 'Sama atau di bawah jalur acuan (sesuai jalur)' }, { id: 'atas', label: 'Di atas jalur acuan (tertinggal)' }],
        kunci: t50.sesuai ? 'sesuai' : 'atas',
        cara: `Jalur acuan 2050 = emisi 2025 × (1 − 25/35) = ${d1(t50.acuan)} Mt; kebijakan ${d1(t50.kebijakan)} Mt.` },
      { id: 'tuasTerbesar', jenis: 'pilih', bobot: 16,
        tanya: 'Di antara tiga tuas di sisi gedung, mana yang paling banyak menurunkan emisi pada 2050 bila dijalankan sendiri terhadap BAU? Matikan tuas lain satu per satu di langkah Paket kebijakan.',
        pilihan: SISI_GEDUNG.map(id => ({ id, label: M.TUAS[id].label })),
        kunci: SISI_GEDUNG.reduce((a, id) => (hemat50[id] > hemat50[a] ? id : a), SISI_GEDUNG[0]),
        cara: `Penghematan 2050 bila sendiri: ${tuas50}.` },
      { id: 'pernyataan', jenis: 'centang', bobot: 16,
        tanya: 'Centang semua pernyataan yang BENAR untuk paket ini. Centang yang salah mengurangi nilai soal ini.',
        pilihan: PERNYATAAN.map(x => ({ id: x.id, label: x.label })),
        kunci: PERNYATAAN.filter(x => benar[x.id]).map(x => x.id),
        cara: `Porsi embodied 2025 ${d1(H.porsiEmb[2025] * 100)}%, 2050 ${d1(H.porsiEmb[2050] * 100)}%. Jumlah tuas sendiri 2050 ${d1(H.jumlahSendiri2050)} Mt vs paket ${d1(H.hematPaket[iT(2050)])} Mt (tuas saling memengaruhi: listrik bersih membuat penghematan energi bernilai lebih kecil). FE 2060 paket ${id(n.kebijakan.grid.fe2060, 3)}, jadi operasional 2060 belum nol. Retrofit membawa 40 kgCO₂e/m² embodied.` },
    ];
  }

  // ===================================================================
  // Kasus 2: laporan portofolio pemda fiktif
  // ===================================================================
  const p2 = M.portofolioKosong();
  Object.assign(p2, {
    nama: 'Pemerintah Kabupaten Lembah Hijau', tahunDasar: 2023, tahunLapor: 2025, tahunTarget: 2030,
    metrik: 'ike', targetPersen: 20,
    fe: { dasar: 0.78, lapor: 0.78, acuan: 0.78 },
    gedung: [
      { id: 'kb', nama: 'Kantor Bupati', tipe: 'kantorPemerintah', status: 'tetap',
        dasar: dt(8500, 1360000), lapor: dt(8500, 1290000) },
      { id: 'dprd', nama: 'Gedung DPRD', tipe: 'kantorPemerintah', status: 'tetap',
        dasar: dt(4200, 630000), lapor: dt(4200, 662000) },
      { id: 'rsud', nama: 'RSUD Lembah Hijau', tipe: 'rs', status: 'tetap',
        dasar: dt(12000, 3000000, { solar: 20000 }), lapor: dt(12000, 2940000, { solar: 18000 }) },
      { id: 'sma', nama: 'SMA Negeri 1', tipe: 'sekolah', status: 'tetap',
        dasar: dt(6000, 300000), lapor: dt(6000, 268000, { pv: 40000 }) },
      { id: 'pkm', nama: 'Puskesmas Kota', tipe: 'rs', status: 'tetap',
        dasar: dt(1500, 165000, { lpg: 600 }), lapor: dt(1500, 158000, { lpg: 600 }) },
      { id: 'mpp', nama: 'Mal Pelayanan Publik (dibuka 2024)', tipe: 'kantorPemerintah', status: 'baru',
        dasar: kosong(), lapor: dt(9000, 540000) },
    ],
  });

  function soalPemda(M, k) {
    const p = k.data.portofolio;
    const H = M.hitungPortofolio(p);
    const lfl = H.baris.filter(b => b.lfl);
    const naik = lfl.filter(b => b.ubahIke > 0).map(b => b.id);
    return [
      { id: 'emLapor', jenis: 'angka', bobot: 12, toleransi: 3, satuan: 'tCO₂e',
        tanya: `Berapa emisi total portofolio pada tahun laporan ${p.tahunLapor}, termasuk semua gedung yang beroperasi?`,
        kunci: H.emLapor,
        cara: 'Jumlahkan emisi tiap gedung: kWh PLN × 0,78 ÷ 1.000 ditambah emisi bahan bakar. Produksi PLTS tidak menimbulkan emisi.' },
      { id: 'emDasar', jenis: 'angka', bobot: 12, toleransi: 3, satuan: 'tCO₂e',
        tanya: `Berapa emisi tahun dasar ${p.tahunDasar} yang benar untuk dibandingkan?`,
        kunci: H.emDasar,
        cara: 'Gedung baru hasil pembangunan sendiri adalah pertumbuhan organik. Tahun dasar tidak dihitung ulang, jadi emisinya cukup dijumlahkan dari gedung yang ada pada 2023.' },
      { id: 'perlakuanBaru', jenis: 'pilih', bobot: 10,
        tanya: 'Bagaimana perlakuan yang benar untuk Mal Pelayanan Publik yang dibangun dan dibuka pemda pada 2024?',
        pilihan: [
          { id: 'tambah', label: 'Tambahkan ke tahun dasar memakai data 2025 sebagai perkiraan' },
          { id: 'organik', label: 'Tidak menghitung ulang tahun dasar; gedung masuk laporan sejak beroperasi' },
          { id: 'keluar', label: 'Keluarkan dari laporan sampai ada data tiga tahun' },
        ],
        kunci: 'organik',
        cara: 'GHG Protocol: tahun dasar dihitung ulang untuk perubahan struktural (akuisisi, divestasi, perubahan metode, kesalahan signifikan), bukan untuk pertumbuhan organik seperti gedung baru yang dibangun sendiri.' },
      { id: 'ikeDasar', jenis: 'angka', bobot: 12, toleransi: 2, satuan: 'kWh/m²/tahun',
        tanya: 'Berapa IKE portofolio like-for-like (hanya gedung yang ada di kedua tahun) pada tahun dasar?',
        kunci: H.ikeLflDasar,
        cara: 'IKE portofolio = Σ energi ÷ Σ luas, bukan rata-rata IKE gedung. Energi = kWh PLN + PLTS + bahan bakar dalam kWh (solar 10,03 kWh/L, LPG 13,14 kWh/kg).' },
      { id: 'ikeLapor', jenis: 'angka', bobot: 12, toleransi: 2, satuan: 'kWh/m²/tahun',
        tanya: 'Berapa IKE portofolio like-for-like pada tahun laporan?',
        kunci: H.ikeLflLapor,
        cara: 'Gedung yang sama dengan tahun dasar. Produksi PLTS dihitung sebagai energi yang dipakai gedung.' },
      { id: 'turunIke', jenis: 'angka', bobot: 12, toleransi: 5, tolAbs: 0.4, satuan: '%',
        tanya: 'Berapa persen penurunan IKE like-for-like dari tahun dasar ke tahun laporan?',
        kunci: H.turunIke,
        cara: `(IKE dasar − IKE laporan) ÷ IKE dasar × 100% = (${d1(H.ikeLflDasar)} − ${d1(H.ikeLflLapor)}) ÷ ${d1(H.ikeLflDasar)}.` },
      { id: 'wajib', jenis: 'angka', bobot: 10, toleransi: 3, tolAbs: 0.2, satuan: '%',
        tanya: `Target pemda: IKE turun ${p.targetPersen}% pada ${p.tahunTarget} dibanding ${p.tahunDasar}, dengan lintasan linear. Berapa penurunan minimum yang seharusnya sudah tercapai pada ${p.tahunLapor}?`,
        kunci: H.wajib,
        cara: `${p.targetPersen}% × (${p.tahunLapor} − ${p.tahunDasar}) ÷ (${p.tahunTarget} − ${p.tahunDasar}).` },
      { id: 'status', jenis: 'pilih', bobot: 10,
        tanya: 'Apakah portofolio berada di jalur target?',
        pilihan: [{ id: 'sesuai', label: 'Sesuai jalur' }, { id: 'tertinggal', label: 'Tertinggal dari jalur' }],
        kunci: H.sesuai ? 'sesuai' : 'tertinggal',
        cara: `Penurunan like-for-like ${d1(H.turunIke)}% dibanding wajib ${d1(H.wajib)}%. Jika gedung baru yang efisien ikut dihitung, IKE seluruh portofolio ${d1(H.ikeSemuaLapor)} kWh/m² tampak lebih baik, padahal gedung lama tidak membaik secepat itu.` },
      { id: 'naik', jenis: 'centang', bobot: 10,
        tanya: 'Centang gedung yang IKE-nya NAIK dibanding tahun dasar. Centang yang salah mengurangi nilai soal ini.',
        pilihan: lfl.map(b => ({ id: b.id, label: b.nama })),
        kunci: naik,
        cara: 'Bandingkan IKE tiap gedung (energi total ÷ luas) di kedua tahun. Gedung yang memasang PLTS tetap memakai energinya, jadi IKE dihitung dari kWh PLN + PLTS.' },
    ];
  }

  // ===================================================================
  // Kasus 3: verifikasi klaim perusahaan fiktif
  // ===================================================================
  const p3 = M.portofolioKosong();
  Object.assign(p3, {
    nama: 'PT Arunika Properti', tahunDasar: 2022, tahunLapor: 2025, tahunTarget: 2030,
    metrik: 'emisi', targetPersen: 30,
    fe: { dasar: 0.87, lapor: 0.78, acuan: 0.78 },
    gedung: [
      { id: 'a', nama: 'Menara Arunika', tipe: 'kantor', status: 'tetap',
        dasar: dt(20000, 4000000), lapor: dt(20600, 3880000) },
      { id: 'b', nama: 'Arunika Mall', tipe: 'ritel', status: 'tetap',
        dasar: dt(30000, 7500000), lapor: dt(30000, 7350) },
      { id: 'c', nama: 'Hotel Arunika', tipe: 'hotel', status: 'tetap',
        dasar: dt(15000, 3300000, { lpg: 30000 }), lapor: dt(15000, 2900000, { lpg: 27500, bulan: 11 }) },
      { id: 'd', nama: 'Gudang Logistik Cikarang', tipe: 'lainnya', status: 'tetap',
        dasar: dt(8000, 400000), lapor: dt(8000, 380000, { sumber: 'estimasi' }) },
      { id: 'e', nama: 'Kantor Cabang Kemang', tipe: 'kantor', status: 'tetap',
        dasar: dt(5000, 900000), lapor: kosong() },
    ],
  });

  const OPSI_TEMUAN = [
    { id: 'satuan-b-lapor', label: 'Arunika Mall 2025: listrik tampaknya ditulis dalam MWh' },
    { id: 'luas-a', label: 'Menara Arunika: perubahan luas membuat data tidak sebanding' },
    { id: 'struktur-e', label: 'Kantor Cabang Kemang: tidak ada di 2025 tetapi masih dihitung di tahun dasar' },
    { id: 'fe-dasar', label: 'Faktor emisi tahun dasar tidak sesuai aturan program' },
    { id: 'estimasi-d-lapor', label: 'Gudang Logistik Cikarang: data estimasi melebihi ambang 5% energi' },
    { id: 'bulan-c-lapor', label: 'Hotel Arunika 2025: data hanya 11 bulan' },
  ];

  function soalVerifikasi(M, k) {
    const p = k.data.portofolio;
    const V = M.verifikasi(p);
    const ada = new Set(V.temuan.map(t => t.id));
    const K = V.terkoreksi, D = V.dilaporkan;
    const opsiDasar = [
      { id: 'fe-dasar', label: 'Koreksi faktor emisi tahun dasar' },
      { id: 'struktur-e', label: 'Mengeluarkan Kantor Cabang Kemang dari tahun dasar' },
      { id: 'satuan-b-lapor', label: 'Koreksi satuan listrik Arunika Mall' },
      { id: 'bulan-c-lapor', label: 'Menyetahunkan data Hotel Arunika' },
    ];
    const namaG = Object.fromEntries(p.gedung.map(g => [g.id, g.nama]));
    const dampak = V.temuan.filter(t => t.dampak).map(t => `${t.judul}${t.gedung ? ' (' + namaG[t.gedung] + ')' : ''}: dasar ${d1(t.dampak.dasar)} t, laporan ${d1(t.dampak.lapor)} t`).join('; ');
    return [
      { id: 'temuan', jenis: 'centang', bobot: 20,
        tanya: 'Centang semua temuan yang benar. Pakai ambang 5% untuk perubahan luas dan porsi data estimasi. Centang yang salah mengurangi nilai soal ini.',
        pilihan: OPSI_TEMUAN.map(x => ({ id: x.id, label: x.label })),
        kunci: OPSI_TEMUAN.filter(x => ada.has(x.id)).map(x => x.id),
        cara: 'Luas Menara Arunika berubah 3% dan data estimasi gudang di bawah 5% energi portofolio, jadi keduanya bukan temuan. Empat lainnya mengubah angka emisi.' },
      { id: 'emDasar', jenis: 'angka', bobot: 14, toleransi: 3, satuan: 'tCO₂e',
        tanya: 'Setelah semua koreksi, berapa emisi tahun dasar 2022?',
        kunci: K.emDasar,
        cara: 'Pakai faktor 0,78 dan keluarkan Kantor Cabang Kemang yang sudah dijual. Gedung lain dihitung seperti biasa (LPG 30.000 kg × 13,14 kWh/kg × 0,227 kgCO₂/kWh).' },
      { id: 'emLapor', jenis: 'angka', bobot: 14, toleransi: 3, satuan: 'tCO₂e',
        tanya: 'Setelah semua koreksi, berapa emisi tahun laporan 2025?',
        kunci: K.emLapor,
        cara: 'Listrik Arunika Mall × 1.000 (MWh ke kWh). Data Hotel Arunika × 12/11 untuk listrik dan LPG.' },
      { id: 'turun', jenis: 'angka', bobot: 12, toleransi: 5, tolAbs: 1, satuan: '%',
        tanya: 'Berapa penurunan emisi 2022–2025 yang benar setelah koreksi?',
        kunci: K.turunEmisi,
        cara: `(dasar − laporan) ÷ dasar × 100% = (${id(K.emDasar, 0)} − ${id(K.emLapor, 0)}) ÷ ${id(K.emDasar, 0)}. Klaim perusahaan ${d1(D.turunEmisi)}%.` },
      { id: 'salahSaji', jenis: 'angka', bobot: 12, toleransi: 5, tolAbs: 1, satuan: '%',
        tanya: 'Berapa besar salah saji emisi tahun laporan dalam persen dari emisi yang dilaporkan (nilai mutlak)?',
        kunci: Math.abs(V.salahSaji.lapor),
        cara: `|dilaporkan − hitung ulang| ÷ dilaporkan × 100% = |${id(D.emLapor, 0)} − ${id(K.emLapor, 0)}| ÷ ${id(D.emLapor, 0)}. Salah saji melebihi 100% berarti angka yang dilaporkan kurang dari separuh angka sebenarnya.` },
      { id: 'opini', jenis: 'pilih', bobot: 14,
        tanya: 'Opini verifikasi apa yang tepat untuk laporan seperti yang diserahkan?',
        pilihan: Object.keys(M.OPINI).map(id => ({ id, label: M.OPINI[id] })),
        kunci: V.opini,
        cara: `Salah saji tahun dasar ${d1(V.salahSaji.dasar)}% dan tahun laporan ${d1(V.salahSaji.lapor)}%, melebihi ambang materialitas 5%. Laporan harus dikoreksi lalu diverifikasi ulang.` },
      { id: 'terbesarDasar', jenis: 'pilih', bobot: 14,
        tanya: 'Di tahun dasar, koreksi mana yang paling besar mengubah emisi (tCO₂e)?',
        pilihan: opsiDasar,
        kunci: V.terbesarDasar,
        cara: `Dampak tiap koreksi bila diterapkan sendiri: ${dampak}.` },
    ];
  }

  M.KASUS.push(
    { id: 'nasional', kelompok: 'nasional', judul: 'Paket kebijakan gedung Indonesia', tingkat: 'Dasar',
      ringkas: 'Uji paket empat tuas (listrik bersih, standar gedung baru, retrofit, material) terhadap BAU dan jalur acuan net zero 2060.',
      kunci: ['n-target'],
      konteks: [
        'Sebuah tim perencana menyusun usulan paket kebijakan dekarbonisasi gedung untuk dibahas lintas kementerian. Angka target dalam paket ini ilustratif, bukan kebijakan resmi.',
        'Data dasar stok gedung memakai tabel ALCBT MRV Tool untuk Indonesia: luas, IKE, dan karbon embodied per tipe, faktor emisi jaringan 0,785 kgCO₂e/kWh, pertumbuhan luas 2% per tahun, net zero 2060.',
      ],
      tugas: [
        'Periksa data dasar dan isi paket kebijakan di langkah Data dasar dan Paket kebijakan.',
        'Baca grafik dan tabel tonggak di langkah Jalur emisi.',
        'Untuk soal tuas terbesar, matikan tuas lain satu per satu dan amati emisi 2050. Nyalakan kembali sebelum menjawab soal lain.',
        'Langkah Cek target terbuka setelah jawaban dikirim.',
      ],
      data: { v: 1, nasional: nas, portofolio: M.portofolioKosong() },
      soal: soalNasional },
    { id: 'pemda', kelompok: 'portofolio', judul: 'Laporan portofolio Kabupaten Lembah Hijau', tingkat: 'Menengah',
      ringkas: 'Enam gedung pemda, satu gedung baru dibuka 2024. Susun laporan 2025 dan cek apakah target IKE −20% pada 2030 masih di jalur.',
      kunci: ['p-hasil', 'p-verifikasi'],
      konteks: [
        'Pemerintah Kabupaten Lembah Hijau (fiktif) menetapkan target: IKE gedung milik pemda turun 20% pada 2030 dibanding 2023, dicapai secara linear. Anda diminta menyusun laporan kemajuan 2025.',
        'Faktor emisi listrik yang ditetapkan program: 0,78 kgCO₂e/kWh untuk semua tahun. SMA Negeri 1 memasang PLTS atap pada 2024. Mal Pelayanan Publik dibangun pemda dan dibuka pada 2024.',
      ],
      tugas: [
        'Periksa data tiap gedung di langkah Ukur dan Laporkan. Kolom hasil per baris membantu Anda.',
        'Hitung emisi, IKE like-for-like, dan lintasan target sendiri. Langkah Laporan emisi dan Verifikasi terbuka setelah jawaban dikirim.',
      ],
      data: { v: 1, nasional: M.nasionalKosong(), portofolio: p2 },
      soal: soalPemda },
    { id: 'verifikasi', kelompok: 'portofolio', judul: 'Verifikasi klaim PT Arunika Properti', tingkat: 'Lanjut',
      ringkas: 'Perusahaan mengklaim emisi gedungnya turun jauh sejak 2022. Temukan kesalahan, hitung ulang, dan tentukan opini verifikasi.',
      kunci: ['p-hasil', 'p-verifikasi'],
      konteks: [
        'PT Arunika Properti (fiktif) menerbitkan laporan keberlanjutan dengan klaim penurunan emisi gedung sejak tahun dasar 2022. Anda verifikator pihak ketiga dengan ambang materialitas 5%.',
        'Aturan program: faktor emisi listrik 0,78 kgCO₂e/kWh untuk semua tahun. Catatan manajemen: Kantor Cabang Kemang dijual pada Maret 2024. Lantai mezanin Menara Arunika ditambah pada 2024.',
      ],
      tugas: [
        'Telusuri data di langkah Ukur dan Laporkan seperti memeriksa lembar kerja pelapor.',
        'Tentukan temuan, hitung ulang emisi kedua tahun, salah saji, dan opini. Langkah Laporan emisi dan Verifikasi terbuka setelah jawaban dikirim.',
      ],
      data: { v: 1, nasional: M.nasionalKosong(), portofolio: p3 },
      soal: soalVerifikasi },
  );
});
