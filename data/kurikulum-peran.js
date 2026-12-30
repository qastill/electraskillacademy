/* Kurikulum berbasis peran kerja: peta data.
 *
 * Dibaca kurikulum-peran.js untuk menyusun ulang CURRICULUM (data/app-data.js)
 * dari enam tingkatan (L1–L6) menjadi peran kerja. Tidak ada tahap bersama:
 * semua yang dipelajari ada di dalam peran.
 *
 *   Peran = Teori (modul per unit kerja) + Praktik (lab) + Proyek akhir.
 *   Ketiganya 100% → sertifikat Kelulusan Pelatihan Electra untuk peran itu.
 *   Di dalam Teori tiap peran ada dua bagian opsional yang tidak dihitung:
 *     - Bekal dasar   : modul dasar yang relevan dengan bidang itu saja.
 *     - Lanjut        : pendalaman bidang dan kit profesi sesuai jenjang.
 *
 * Berkas ini hanya berisi KODE modul yang sudah ada; isi modul tidak diubah.
 *   - academy[ID].dasar: bekal dasar opsional untuk bidang itu. Hanya modul
 *     yang relevan. Modul K3 listrik dasar (1.07–1.11) hanya menjadi bekal di
 *     Academy K3 Listrik, dan menjadi satu unit kerja di empat peran yang skema
 *     ujinya memuat unit M.71KKK02.015.1 tanpa modul lain yang mengajarkannya
 *     (S1 P1, S2 P1, S2 P4, S3 P3).
 *   - academy[ID].peran[].unit[]: unit kerja dan modul yang mengajarkannya.
 *     Modul jalur itu yang tidak disebut di unit mana pun otomatis menjadi
 *     pendalaman opsional, dibagi ke peran menurut jenjangnya (lihat
 *     kurikulum-peran.js). Unit boleh meminjam modul Academy lain (mis. PLC
 *     dan SCADA di Industrial); modulnya tidak disalin, kodenya tetap satu.
 *     Modul pinjaman boleh dipakai lebih dari satu peran di Academy yang sama.
 *     diLuarRubrik: unit itu tidak menambah kriteria rubrik Proyek akhir.
 *   - kit: modul kit profesi per jenjang peran (P Pelaksana, E Engineer,
 *     A Ahli). `listrik` hanya untuk rumpun teknik lapangan (L).
 *   - academy[ID].rumpun: kelompok bidang (L teknik lapangan, P energi dan
 *     proses, D data dan digital, B bisnis dan kebijakan).
 *   - academy[ID].acuan: standar kompetensi yang dirujuk Academy itu.
 *   - peran[].sertifikasi: ujian resmi yang searah dengan peran itu. Tidak
 *     ditampilkan di aplikasi; dipakai halaman publik (tools/peran-data.mjs).
 *       siap  A = ada uji resmi yang bisa didaftar setelah pembekalan;
 *             B = ada uji resmi, tetapi ada langkah wajib di luar Electra;
 *             C = belum ada uji yang terbuka untuk umum.
 *       cocok selaras / sebagian / tiada: seberapa jauh modul mengikuti skema.
 *       skema[] pintu B = BNSP lewat LSP, E = ESDM lewat LSK (SKTTK),
 *             K = Kemnaker, N = BAPETEN, I = internasional, X = belum ada.
 *       sid dan lsp merujuk data/skema-sertifikasi.js.
 *     Electra bukan lembaga sertifikasi; data ini petunjuk arah, bukan janji.
 *   - academy[ID].asli: jalur skema/paket (S6, S24) yang sudah berbasis peran;
 *     id perannya tetap L3–L6 dan modulnya tidak dipindah.
 *   - lab: id lab di bagian Praktik peran itu (lihat academy-labs.js).
 * Aturan yang dijaga tests/kurikulum-peran.test.mjs: semua kode ada, satu kode
 * milik Academy hanya dipakai sekali di Academy itu, setiap peran punya proyek
 * akhir, tidak ada unit kerja tanpa modul, dan modul K3 dasar hanya ada di empat
 * peran di atas.
 */
window.ESA_KURIKULUM = {
  // Modul opsional (Bekal dasar, Pendalaman, Kit profesi, dan fondasi lama
  // L1/L2 yang tidak dipakai unit kerja) disembunyikan dari situs: peserta
  // hanya melihat modul unit kerja, yaitu modul yang menentukan sertifikat.
  // Modulnya tidak dihapus. Ubah ke true untuk menampilkannya lagi.
  tampilOpsional: false,
  // Nama rumpun masih dibaca verify.html untuk sertifikat tahap lama.
  rumpun: {
    L: { nama: 'Teknik Lapangan' },
    P: { nama: 'Energi & Proses' },
    D: { nama: 'Data & Digital' },
    B: { nama: 'Bisnis & Kebijakan' }
  },
  dasar: {
    nama: 'Bekal dasar',
    untuk: 'Opsional. Modul dasar yang relevan dengan bidang ini. Lewati bila sudah kamu kuasai; tidak dihitung untuk sertifikat.'
  },
  pendalaman: {
    nama: 'Pendalaman',
    untuk: 'Opsional sesudah unit kerja tuntas. Modul lanjutan bidang ini: per sistem, perangkat lunak, dan standar internasional.'
  },
  kit: {
    nama: 'Kit profesi',
    untuk: 'Opsional. Keterampilan pendukung sesuai jenjang peran: mengurus sertifikasi, mengelola proyek dan kontrak, menulis, dan membangun usaha.',
    P: ['1.24'],
    E: ['1.24', '2.21', '6A.14'],
    A: ['1.24', '5A.06', '6A.10', '6A.13', '6A.15', '6A.14', '6A.06'],
    listrik: { E: ['2.20'], A: ['6A.12'] }
  },
  academy: {
    // Electrical Installation Academy
    S1: { rumpun: 'L',
      dasar: ['1.02', '1.03', '1.04', '1.12', '1.16', '1.17', '1.21', '2.01', '2.07', '1.23'],
      acuan: "SKKNI 304/2019 Instalasi Pemanfaatan Tenaga Listrik (292 unit)",
      peran: [
      { id: 'P1', nama: "Teknisi Instalasi Bangunan", jenjang: 'P', proyek: "Instalasi rumah 2 lantai: rancang, pasang, uji + lembar uji",
        lab: ["wlab-inst-1f-pe","wiring-s1","conduit-fill","measure"],
        unit: [
          { nama: "Membaca gambar instalasi dan SLD", modul: ["1.20","1.22"] },
          { nama: "Menghitung beban dan memilih penghantar", modul: ["1.18","3A.09"] },
          { nama: "Memasang instalasi 1 fasa dan 3 fasa", modul: ["3A.04","3A.08","3A.18"] },
          { nama: "Merakit dan memasang PHB", modul: ["2.04","2.05"] },
          { nama: "Memasang pembumian dan SPD", modul: ["3A.05","3A.06"] },
          { nama: "Menguji instalasi (isolasi, kontinuitas, RCD, impedansi loop)", modul: ["1.13","1.14","3A.13"] },
          { nama: "Menyusun as-built dan menyiapkan uji SLO", modul: ["2.22","3A.15"] },
          { nama: "Menerapkan K3 pada pekerjaan instalasi listrik", modul: ["1.07","1.08","1.09","1.10","1.11"], diLuarRubrik: true }
        ],
        sertifikasi: { siap: 'A', cocok: 'selaras', skema: [
          { pintu: 'B', nama: "Pelaksanaan Instalasi Listrik Domestik", sid: '33937', unit: 5, lsp: "teknik-listrik" },
          { pintu: 'B', nama: "Pemeriksaan Instalasi Listrik Domestik", sid: '34091', unit: 4, lsp: "teknik-listrik" },
          { pintu: 'B', nama: "Klaster Pemasangan Instalasi Listrik Bangunan Sederhana", unit: 7, ket: "Tercatat di LSP BBPVP Bekasi (pihak kedua). Belum kami periksa langsung di laman BNSP." },
          { pintu: 'E', nama: "SKTTK instalasi pemanfaatan tegangan rendah: pembangunan dan pemasangan, tenaga teknik level 2", ket: "Diuji Lembaga Sertifikasi Kompetensi (LSK) terakreditasi ESDM. Permen ESDM 12/2021; berlaku 3 tahun." }
        ] } },
      { id: 'P2', nama: "Perancang Instalasi Listrik", jenjang: 'E', proyek: "Paket desain listrik gedung kantor 5 lantai",
        lab: ["max-demand","cs-iec-60364","panel-schedule","loadflow-s1"],
        unit: [
          { nama: "Menyusun perhitungan beban dan faktor kebutuhan", modul: ["3A.01"] },
          { nama: "Merancang SLD dan PHB (LVMDP, SDP)", modul: ["3A.02"] },
          { nama: "Memilih pengaman dan menjamin selektivitas", modul: ["4A.02"] },
          { nama: "Menghitung arus hubung singkat dan susut tegangan", modul: ["4A.01","4A.03"] },
          { nama: "Merancang pencahayaan berdasarkan lux", modul: ["3A.03"] },
          { nama: "Merancang daya cadangan (genset, ATS, UPS)", modul: ["3A.17","4A.04","4A.05"] },
          { nama: "Mengoptimalkan desain dan biaya (value engineering)", modul: ["5A.03"] },
          { nama: "Memeriksa kesesuaian PUIL dan IEC 60364", modul: ["5A.04"] }
        ],
        sertifikasi: { siap: 'A', cocok: 'sebagian', skema: [
          { pintu: 'E', nama: "SKTTK instalasi pemanfaatan: konsultansi perencanaan (tenaga teknik level 4, penanggung jawab teknik level 6)", ket: "Diuji Lembaga Sertifikasi Kompetensi (LSK) terakreditasi ESDM. Permen ESDM 12/2021; berlaku 3 tahun." },
          { pintu: 'B', nama: "Ahli Muda Elektrikal Konstruksi Bangunan Gedung", ket: "Jalur jasa konstruksi (LSP Mekatronik Konstruksi Nusantara). Daftar unitnya belum kami periksa." }
        ] } },
      { id: 'P3', nama: "Pengawas dan Komisioning MEP", jenjang: 'A', proyek: "Dossier komisioning: ITP, checklist, punch list, berita acara",
        lab: ["wlab-ats","measure"],
        unit: [
          { nama: "Meninjau dan menyetujui desain", modul: ["6A.01"] },
          { nama: "Mengawasi pemasangan dan QA/QC", modul: ["5A.08"] },
          { nama: "Memimpin komisioning panel dan sistem darurat", modul: ["3A.14","4A.06","4A.16"] },
          { nama: "Mengelola RFI dan perubahan desain", modul: ["5A.01","5A.07"] },
          { nama: "Menganalisis kegagalan dan tindak perbaikan sebelum serah terima", modul: ["6A.03"] }
        ],
        sertifikasi: { siap: 'A', cocok: 'selaras', skema: [
          { pintu: 'B', nama: "Supervisor Pembangunan dan Pemasangan Instalasi Pemanfaatan Tegangan Rendah", sid: '72115', unit: 9, lsp: "balai-besar-pengembangan-penjaminan-mutu-pendidikan-vokasi-bidang-bangunan-dan-listrik-bbppmpv-bbl" },
          { pintu: 'B', nama: "Supervisor Pemeriksaan dan Pengujian Instalasi Pemanfaatan Tegangan Rendah", sid: '72117', unit: 9, lsp: "balai-besar-pengembangan-penjaminan-mutu-pendidikan-vokasi-bidang-bangunan-dan-listrik-bbppmpv-bbl" },
          { pintu: 'E', nama: "SKTTK instalasi pemanfaatan tegangan rendah: pemeriksaan dan pengujian (penanggung jawab teknik level 4)", ket: "Diuji Lembaga Sertifikasi Kompetensi (LSK) terakreditasi ESDM. Permen ESDM 12/2021; berlaku 3 tahun." }
        ] } }
    ] },
    // Industrial Academy
    S2: { rumpun: 'L',
      dasar: ['1.02', '1.03', '1.04', '1.12', '1.16', '1.21', '2.10', '2.14', '2.16', '2.17'],
      acuan: "SKKNI 304/2019 (motor dan kontrol motor); SKKNI 259/2025 Teknik Listrik Migas untuk switchboard dan trafo",
      peran: [
      { id: 'P1', nama: "Teknisi Listrik Industri", jenjang: 'P', proyek: "Diagnosis dan dokumentasi 5 gangguan MCC",
        lab: ["wiring-s2","wlab-dol-control","wlab-vfd-motor","machines"],
        unit: [
          { nama: "Membaca diagram kontrol dan wiring panel", modul: ["3B.13"] },
          { nama: "Memasang dan menguji motor beserta starter", modul: ["2.11","3B.05","3B.08"] },
          { nama: "Mengatur dan mengoperasikan VSD", modul: ["3B.07"] },
          { nama: "Memelihara panel dan MCC secara preventif", modul: ["3B.16"] },
          { nama: "Mencari gangguan rangkaian kontrol motor", modul: ["2.12","3B.20"] },
          { nama: "Memeriksa panel dengan termografi", modul: ["3B.17"] },
          { nama: "Menerapkan K3 pada pekerjaan instalasi listrik", modul: ["1.07","1.08","1.09","1.10","1.11"], diLuarRubrik: true }
        ],
        sertifikasi: { siap: 'A', cocok: 'selaras', skema: [
          { pintu: 'B', nama: "Pelaksanaan Instalasi Listrik Industri-Non PLC", sid: '33939', unit: 5, lsp: "teknik-listrik" },
          { pintu: 'B', nama: "Pemeliharaan switchboard dan Transformator", sid: '68203', unit: 5, lsp: "teknik-listrik" },
          { pintu: 'B', nama: "Pengoperasian switchboard dan Transformator", sid: '68202', unit: 5, lsp: "teknik-listrik" },
          { pintu: 'E', nama: "SKTTK instalasi pemanfaatan: pengoperasian dan pemeliharaan, tenaga teknik level 2", ket: "Diuji Lembaga Sertifikasi Kompetensi (LSK) terakreditasi ESDM. Permen ESDM 12/2021; berlaku 3 tahun." }
        ] } },
      { id: 'P2', nama: "Engineer Kelistrikan Pabrik", jenjang: 'E', proyek: "Kajian power quality dan proteksi satu lini produksi",
        lab: ["capbank-s2","harmonics-thd","loadflow-s2","protection-coord"],
        unit: [
          { nama: "Menyusun neraca daya pabrik", modul: ["3B.02","5B.05"] },
          { nama: "Memperbaiki faktor daya dan harmonisa", modul: ["3B.09","3B.10","3B.11"] },
          { nama: "Mengoordinasikan proteksi motor dan feeder", modul: ["4B.01","4B.02"] },
          { nama: "Menjalankan sistem pemeliharaan (RCM, CMMS)", modul: ["5B.01"] },
          { nama: "Menganalisis keandalan dan akar masalah", modul: ["5B.02"] },
          { nama: "Meningkatkan efisiensi motor dan penggerak", modul: ["4B.06"] },
          { nama: "Merancang penambahan beban saat ekspansi", modul: ["3B.03","4B.09","4B.10"] }
        ],
        sertifikasi: { siap: 'A', cocok: 'sebagian', skema: [
          { pintu: 'E', nama: "SKTTK instalasi pemanfaatan tegangan menengah dan tinggi (jenjang analis)", ket: "Diuji Lembaga Sertifikasi Kompetensi (LSK) terakreditasi ESDM. Permen ESDM 12/2021; berlaku 3 tahun." },
          { pintu: 'B', nama: "Teknisi / Supervisor Sistem Listrik Migas", ket: "Hanya di LSP pihak kedua milik industri (Pertamina, PPSDM Migas); tidak terbuka untuk umum." }
        ] } },
      { id: 'P3', nama: "Lead Keandalan Listrik", jenjang: 'A', proyek: "Rencana keandalan listrik tahunan",
        lab: [],
        unit: [
          { nama: "Menyusun strategi pemeliharaan prediktif", modul: ["3B.19","5B.04","5B.11"] },
          { nama: "Mengelola aset sesuai ISO 55001", modul: ["5B.03"] },
          { nama: "Memimpin komisioning dan start-up pabrik", modul: ["5B.10","5B.09"] },
          { nama: "Mengaudit kelistrikan pabrik dan menilai risiko", modul: ["6B.01","6B.02"] }
        ],
        sertifikasi: { siap: 'C', cocok: 'tiada', skema: [
          { pintu: 'X', nama: "Keandalan dan manajemen aset listrik: belum ada skema nasional" },
          { pintu: 'I', nama: "ISO 55001 manajemen aset (auditor): lewat badan sertifikasi personel internasional", ket: "Lihat ISO Management Academy." }
        ] } },
      { id: 'P4', nama: "Teknisi Listrik Industri Otomasi (PLC dan SCADA)", jenjang: 'P', proyek: "Panel kontrol motor berbasis PLC dengan tampilan SCADA sederhana",
        lab: ["wlab-plc-io","wlab-mcc-plc"],
        unit: [
          { nama: "Mewiring panel PLC", modul: ["3Q.04","3Q.07"] },
          { nama: "Memprogram PLC dasar (ladder)", modul: ["3Q.06","3Q.08"] },
          { nama: "Membuat tampilan HMI dasar", modul: ["3Q.13"] },
          { nama: "Membangun SCADA dan historian", modul: ["4Q.05","4Q.06"] },
          { nama: "Menerapkan K3 pada pekerjaan instalasi listrik", modul: ["1.07","1.08","1.09","1.10","1.11"], diLuarRubrik: true }
        ],
        sertifikasi: { siap: 'A', cocok: 'selaras', skema: [
          { pintu: 'B', nama: "Pelaksanaan Instalasi Listrik Industri Otomasi-PLC", sid: '33940', unit: 5, lsp: "teknik-listrik" },
          { pintu: 'B', nama: "Pelaksanaan Instalasi Listrik SCADA", sid: '34080', unit: 5, lsp: "teknik-listrik" },
          { pintu: 'B', nama: "Pengoperasian PLC dan Sistem SCADA", sid: '79663', unit: 4, lsp: "otomasi-industri-indonesia" }
        ] } }
    ] },
    // Distribution Academy
    S3: { rumpun: 'L',
      dasar: ['1.02', '1.03', '1.04', '1.21', '2.13', '2.14', '2.07', '2.15', '1.23'],
      acuan: "SKKNI 306/2019 Distribusi Tenaga Listrik (260 unit); SKKNI 178/2019 pekerjaan dalam keadaan bertegangan tegangan menengah",
      peran: [
      { id: 'P1', nama: "Teknisi Jaringan Distribusi", jenjang: 'P', proyek: "Rencana pemeliharaan satu penyulang + laporan gangguan",
        lab: ["wlab-gardu-distribusi","wiring-s3","feeder-restore","power-sys"],
        unit: [
          { nama: "Membaca peta dan SLD jaringan TM/TR", modul: ["3C.03","4C.10"] },
          { nama: "Memasang dan memelihara JTM dan JTR", modul: ["3C.01","3C.02","3C.08"] },
          { nama: "Memelihara gardu distribusi", modul: ["3C.05","3C.07"] },
          { nama: "Memasang APP dan sambungan pelanggan", modul: ["3C.17","3C.18","3C.24"] },
          { nama: "Menangani gangguan dan manuver jaringan", modul: ["3C.22","3C.23","3C.28"] },
          { nama: "Memasang kabel tanah dan pekerjaan sipil jaringan", modul: ["3C.09","3C.10","3C.11"] }
        ],
        sertifikasi: { siap: 'A', cocok: 'sebagian', skema: [
          { pintu: 'E', nama: "SKTTK distribusi: pembangunan dan pemasangan, pengoperasian, pemeliharaan (tenaga teknik level 3)", ket: "Diuji Lembaga Sertifikasi Kompetensi (LSK) terakreditasi ESDM. Permen ESDM 12/2021; berlaku 3 tahun." }
        ] } },
      { id: 'P2', nama: "Engineer Perencanaan Distribusi", jenjang: 'E', proyek: "Studi penurunan susut dan peningkatan keandalan penyulang 20 kV",
        lab: ["loadflow-s3","protection-coord","wlab-ocr-gfr","power-sys"],
        unit: [
          { nama: "Memprakirakan beban dan merencanakan penyulang", modul: ["5C.01"] },
          { nama: "Menganalisis aliran daya dan susut", modul: ["4C.13","4C.16","5C.04"] },
          { nama: "Mengoordinasikan proteksi (recloser, sectionalizer, FCO)", modul: ["4C.01","4C.02","4C.03"] },
          { nama: "Menghitung keandalan (SAIDI, SAIFI)", modul: ["4C.11"] },
          { nama: "Mengintegrasikan PLTS atap dan DER", modul: ["5C.03","5C.07"] },
          { nama: "Merencanakan gardu dan uprating trafo", modul: ["3C.06"] },
          { nama: "Menekan susut non-teknis (P2TL)", modul: ["3C.12","4C.14","4C.15"] }
        ],
        sertifikasi: { siap: 'A', cocok: 'sebagian', skema: [
          { pintu: 'E', nama: "SKTTK distribusi: konsultansi perencanaan (tenaga teknik level 4, penanggung jawab teknik level 6)", ket: "Diuji Lembaga Sertifikasi Kompetensi (LSK) terakreditasi ESDM. Permen ESDM 12/2021; berlaku 3 tahun." },
          { pintu: 'B', nama: "Asisten Manajer Pembangunan dan Pemasangan Distribusi Tenaga Listrik Tegangan Menengah", unit: 3, ket: "LSP Politeknik Negeri Jakarta (pihak kesatu, untuk mahasiswanya)" }
        ] } },
      { id: 'P3', nama: "Ahli Operasi Distribusi", jenjang: 'A', proyek: "Rencana investasi jaringan 5 tahun",
        lab: ["feeder-restore","loadflow-s3"],
        unit: [
          { nama: "Mengoperasikan SCADA/DMS dan FDIR", modul: ["4C.05","4C.07","4C.08"] },
          { nama: "Merencanakan smart grid dan AMI", modul: ["4C.17","5C.05","5C.06"] },
          { nama: "Menyusun rencana investasi jaringan", modul: ["5C.02","5C.14"] },
          { nama: "Mengelola kinerja unit layanan", modul: ["3C.26","4C.12"] },
          { nama: "Menerapkan K3 pada pekerjaan instalasi listrik", modul: ["1.07","1.08","1.09","1.10","1.11"], diLuarRubrik: true }
        ],
        sertifikasi: { siap: 'A', cocok: 'sebagian', skema: [
          { pintu: 'E', nama: "SKTTK distribusi: pengoperasian SCADA dan telekomunikasi", ket: "Diuji Lembaga Sertifikasi Kompetensi (LSK) terakreditasi ESDM. Permen ESDM 12/2021; berlaku 3 tahun." },
          { pintu: 'B', nama: "Pelaksanaan Instalasi Listrik SCADA", sid: '34080', unit: 5, lsp: "teknik-listrik" }
        ] } }
    ] },
    // Transmission Academy
    S4: { rumpun: 'L',
      dasar: ['1.02', '1.03', '1.04', '1.21', '2.13', '2.14', '2.07', '2.09'],
      acuan: "SKKNI 305/2019 Transmisi Tenaga Listrik (411 unit); SKKNI 226/2019 pekerjaan bertegangan tegangan tinggi dan ekstra tinggi",
      peran: [
      { id: 'P1', nama: "Teknisi Gardu Induk dan Transmisi", jenjang: 'P', proyek: "Laporan pemeliharaan satu bay GI",
        lab: ["manuver-sutet","wlab-gardu-induk","power-sys","measure"],
        unit: [
          { nama: "Mengenali peralatan GI (PMT, PMS, CT, PT, LA)", modul: ["3D.06","3D.07","3D.08"] },
          { nama: "Mengoperasikan dan memanuver GI", modul: ["3D.04","3D.13"] },
          { nama: "Memelihara dan menguji peralatan GI", modul: ["3D.14","3D.15","3D.16"] },
          { nama: "Menginspeksi SUTT dan SUTET", modul: ["3D.02"] },
          { nama: "Mengenali sistem transmisi dan trafo tenaga", modul: ["3D.01","3D.05"] },
          { nama: "Memelihara kabel tanah tegangan tinggi dan GIS", modul: ["3D.03","4D.09"] }
        ],
        sertifikasi: { siap: 'A', cocok: 'sebagian', skema: [
          { pintu: 'E', nama: "SKTTK transmisi dan gardu induk: pengoperasian dan pemeliharaan (tenaga teknik level 3)", ket: "Diuji Lembaga Sertifikasi Kompetensi (LSK) terakreditasi ESDM. Permen ESDM 12/2021; berlaku 3 tahun." }
        ] } },
      { id: 'P2', nama: "Engineer Proteksi dan Transmisi", jenjang: 'E', proyek: "Analisis gangguan dari rekaman DFR + usulan setting",
        lab: ["wlab-diff-87t","protection-coord","power-sys"],
        unit: [
          { nama: "Menerapkan skema proteksi (distance, differential, busbar)", modul: ["3D.09","3D.10","3D.12"] },
          { nama: "Menghitung setting dan koordinasi relai", modul: ["3D.11","4D.01"] },
          { nama: "Memahami proteksi area luas (WAMPAC, SPS, PMU)", modul: ["4D.02","4D.03","4D.07"] },
          { nama: "Menilai stabilitas sistem, HVDC dan FACTS", modul: ["4D.12","4D.10","4D.11"] },
          { nama: "Menilai medan listrik, EMC dan korona saluran", modul: ["4D.14"] },
          { nama: "Memahami IEC 61850 di gardu digital", modul: ["4D.04","4D.05"] }
        ],
        sertifikasi: { siap: 'A', cocok: 'sebagian', skema: [
          { pintu: 'E', nama: "SKTTK transmisi: perencanaan proteksi, pemeriksaan dan pengujian gardu induk (jenjang analis)", ket: "Diuji Lembaga Sertifikasi Kompetensi (LSK) terakreditasi ESDM. Permen ESDM 12/2021; berlaku 3 tahun." }
        ] } },
      { id: 'P3', nama: "Ahli Aset Transmisi", jenjang: 'A', proyek: "Rencana penggantian aset GI",
        lab: ["loadflow-s4"],
        unit: [
          { nama: "Menilai kondisi trafo (DGA) dan memperpanjang umur", modul: ["4D.08","5D.08","5D.05"] },
          { nama: "Merencanakan GI dan saluran baru", modul: ["4D.13","5D.01","5D.04"] },
          { nama: "Menilai kesehatan aset dan biaya siklus hidup", modul: ["5D.06","5D.07"] },
          { nama: "Memenuhi grid code dan standar kinerja", modul: ["5D.13","5D.14"] }
        ],
        sertifikasi: { siap: 'A', cocok: 'sebagian', skema: [
          { pintu: 'E', nama: "SKTTK transmisi: jenjang ahli (perencanaan dan evaluasi)", ket: "Diuji Lembaga Sertifikasi Kompetensi (LSK) terakreditasi ESDM. Permen ESDM 12/2021; berlaku 3 tahun." }
        ] } }
    ] },
    // Power System Studies Academy
    S20: { rumpun: 'L',
      dasar: ['1.02', '1.03', '1.04', '1.21', '2.13', '2.14', '2.09', '2.16'],
      acuan: "Tidak ada unit tersendiri. Aliran daya dan hubung singkat hanya muncul sebagai pengetahuan pendukung di SKKNI 220/2019, 305/2019 dan 307/2019; kata arc flash tidak muncul sama sekali",
      peran: [
      { id: 'P1', nama: "Teknisi Pemodelan Jaringan", jenjang: 'P', proyek: "Model jaringan pabrik yang tervalidasi",
        lab: ["aliran-daya","power-sys","measure"],
        unit: [
          { nama: "Mengumpulkan data nameplate dan SLD", modul: ["3U.01","3U.03"] },
          { nama: "Membangun basis data jaringan", modul: ["3U.05","3U.06"] },
          { nama: "Memvalidasi model dengan hasil ukur", modul: ["5U.11"] }
        ],
        sertifikasi: { siap: 'C', cocok: 'tiada', skema: [
          { pintu: 'X', nama: "Pemodelan jaringan: belum ada skema nasional" }
        ] } },
      { id: 'P2', nama: "Analis Studi Sistem Tenaga", jenjang: 'E', proyek: "Laporan studi lengkap fasilitas industri",
        lab: ["aliran-daya","dispatch-unit","power-sys","protection-coord","arc-flash"],
        unit: [
          { nama: "Memodelkan jaringan di perangkat lunak studi", modul: ["3U.02","3U.04"] },
          { nama: "Menghitung aliran daya dan profil tegangan", modul: ["3U.08","3U.09","4U.02"] },
          { nama: "Menghitung hubung singkat (IEC 60909)", modul: ["3U.10","3U.11"] },
          { nama: "Mengoordinasikan proteksi", modul: ["3U.13","4U.08"] },
          { nama: "Menghitung arc flash (IEEE 1584)", modul: ["3U.12","4U.06"] },
          { nama: "Menganalisis harmonisa (IEEE 519)", modul: ["3U.16","4U.11"] },
          { nama: "Menganalisis start motor", modul: ["4U.10"] },
          { nama: "Menganalisis stabilitas transien dasar", modul: ["5U.01"] }
        ],
        sertifikasi: { siap: 'C', cocok: 'tiada', skema: [
          { pintu: 'X', nama: "Studi aliran daya, hubung singkat, koordinasi proteksi, arc flash: belum ada skema nasional" },
          { pintu: 'E', nama: "Terdekat: SKTTK konsultansi perencanaan (tenaga teknik level 4, penanggung jawab teknik level 6)", ket: "Hanya beririsan; bukan skema studi sistem tenaga." }
        ] } },
      { id: 'P3', nama: "Ahli Interkoneksi dan Grid Code", jenjang: 'A', proyek: "Studi interkoneksi PLTS 50 MW",
        lab: ["aliran-daya","dispatch-unit","power-sys"],
        unit: [
          { nama: "Menyusun studi interkoneksi pembangkit", modul: ["4U.14","5U.04"] },
          { nama: "Menganalisis dinamika pembangkit berbasis inverter", modul: ["5U.05"] },
          { nama: "Menilai kepatuhan grid code", modul: ["4U.15"] },
          { nama: "Memakai simulasi EMT dasar", modul: ["5U.06"] }
        ],
        sertifikasi: { siap: 'C', cocok: 'tiada', skema: [
          { pintu: 'X', nama: "Studi interkoneksi dan grid code: belum ada skema nasional" },
          { pintu: 'E', nama: "Terdekat: SKTTK operasi sistem tenaga listrik", ket: "SKKNI 220/2019, 90 unit" }
        ] } },
      { id: 'P4', nama: "Ahli Integrasi EBT dan BESS", jenjang: 'A', proyek: "Paket studi integrasi pembangkit hibrida PLTS, PLTB, dan BESS",
        lab: ["aliran-daya","dispatch-unit","power-sys"],
        unit: [
          { nama: "Merancang kelistrikan PLTS dan PLTB", modul: ["4U.17","4U.18"] },
          { nama: "Merancang BESS untuk jaringan", modul: ["4P.04","4P.08","4U.19"] },
          { nama: "Menilai jaringan lemah dan ride-through", modul: ["5U.16","5U.17"] },
          { nama: "Menyusun studi hibrida dan memenuhi grid code", modul: ["6U.06","5U.18","6U.05"] },
          { nama: "Membangun dan memvalidasi model dinamik", modul: ["5U.19","6U.16"] },
          { nama: "Menilai risiko integrasi dan energisasi", modul: ["6U.17","5U.20","5U.07"] },
          { nama: "Menjaga stabilitas sistem rendah inersia", modul: ["5U.03","6U.18"] },
          { nama: "Merancang pabrik hidrogen dan microgrid industri", modul: ["5U.21","6U.08","4P.13"] }
        ],
        sertifikasi: { siap: 'C', cocok: 'tiada', skema: [
          { pintu: 'X', nama: "Integrasi EBT dan BESS ke jaringan: belum ada skema nasional" },
          { pintu: 'E', nama: "Terdekat: SKTTK operasi sistem tenaga listrik", ket: "SKKNI 220/2019, 90 unit" }
        ] } }
    ] },
    // Electrical Safety Academy
    S8: { rumpun: 'L',
      dasar: ['1.07', '1.08', '1.09', '1.10', '1.11', '1.02', '1.03', '1.12', '1.15', '1.16', '1.17', '2.07', '1.23'],
      acuan: "SKKNI 131/2018 K3 Ketenagalistrikan (24 unit); SKKNI 38/2019 Personil K3; Permenaker 12/2015 K3 Listrik di Tempat Kerja",
      peran: [
      { id: 'P1', nama: "Pekerja Kompeten K3 Listrik", jenjang: 'P', proyek: "Paket izin kerja + JSA untuk pemeliharaan panel",
        lab: ["loto-sequence","measure","arc-flash"],
        unit: [
          { nama: "Mengenali bahaya sengatan dan arc flash", modul: ["3H.06","3H.07"] },
          { nama: "Memilih dan memeriksa APD sesuai risiko", modul: ["3H.11","3H.12","3H.13"] },
          { nama: "Menerapkan LOTO dan izin kerja", modul: ["3H.16","3H.18"] },
          { nama: "Memastikan keadaan bebas tegangan", modul: ["3H.17","3H.15"] },
          { nama: "Menjaga jarak aman dekat bagian bertegangan", modul: ["3H.19","3H.20"] },
          { nama: "Menangani darurat dan P3K korban sengatan", modul: ["3H.21","3H.22","3H.24"] }
        ],
        sertifikasi: { siap: 'A', cocok: 'selaras', skema: [
          { pintu: 'B', nama: "Operator K3 Listrik", sid: '76847', unit: 7, lsp: "k3-mandiri" },
          { pintu: 'B', nama: "Teknisi Keselamatan dan Kesehatan Kerja Listrik", sid: '73412', unit: 15, lsp: "keselamatan-dan-kesehatan-kerja-nasional-k3-nasional" },
          { pintu: 'B', nama: "Menerapkan Keselamatan dan Kesehatan Kerja (K3) Listrik", sid: '75190', unit: 8, lsp: "teknik-listrik" },
          { pintu: 'K', nama: "Teknisi K3 Listrik berlisensi Menteri Ketenagakerjaan", ket: "Permenaker 12/2015; pembinaan resmi wajib diikuti di luar Electra" }
        ] } },
      { id: 'P2', nama: "Ahli K3 Listrik", jenjang: 'E', proyek: "Laporan inspeksi K3 listrik pabrik + rekomendasi",
        lab: ["arc-flash","wlab-earthing","wlab-tns-3f","measure"],
        unit: [
          { nama: "Menyusun HIRARC dan JSA pekerjaan listrik", modul: ["4H.01","4H.02"] },
          { nama: "Menghitung energi insiden dan membuat label arc flash", modul: ["4H.03","4H.04"] },
          { nama: "Memeriksa instalasi secara berkala", modul: ["4H.07","4H.08","4H.11"] },
          { nama: "Menyusun program dan SOP K3 listrik", modul: ["4H.24","4H.23"] },
          { nama: "Menyelidiki insiden (5-Why, fault tree)", modul: ["4H.06","5H.06","5H.07"] },
          { nama: "Mengaudit kepatuhan K3 listrik di tempat kerja", modul: ["3H.02","5H.10"] }
        ],
        sertifikasi: { siap: 'A', cocok: 'selaras', skema: [
          { pintu: 'B', nama: "Ahli Keselamatan dan Kesehatan Kerja Listrik", sid: '73417', unit: 24, lsp: "keselamatan-dan-kesehatan-kerja-nasional-k3-nasional" },
          { pintu: 'B', nama: "Ahli Keselamatan dan Kesehatan Kerja Bidang Ketenagalistrikan", sid: '76845', unit: 24, lsp: "k3-mandiri" },
          { pintu: 'K', nama: "Ahli K3 bidang Listrik yang ditunjuk Menteri Ketenagakerjaan", ket: "Permenaker 12/2015; penunjukan lewat pembinaan resmi, tidak bisa langsung uji dari Electra" }
        ] } },
      { id: 'P3', nama: "Manajer Keselamatan Listrik", jenjang: 'A', proyek: "Rencana program keselamatan listrik setahun",
        lab: ["arc-flash","loto-sequence"],
        unit: [
          { nama: "Memadukan K3 listrik ke SMK3 dan ISO 45001", modul: ["5H.01","5H.02","5H.03"] },
          { nama: "Mengelola perubahan (MoC) instalasi", modul: ["5H.05"] },
          { nama: "Menjalankan CSMS kontraktor", modul: ["5H.13","5H.24"] },
          { nama: "Membangun budaya keselamatan dan leading indicator", modul: ["5H.18","5H.19","6H.14"] },
          { nama: "Memimpin kajian arc flash fasilitas", modul: ["5H.14"] }
        ],
        sertifikasi: { siap: 'A', cocok: 'selaras', skema: [
          { pintu: 'B', nama: "Ahli SMK3", sid: '76899', unit: 3, lsp: "k3-mandiri" },
          { pintu: 'B', nama: "Auditor SMK3", sid: '76900', unit: 4, lsp: "k3-mandiri" },
          { pintu: 'B', nama: "Ahli Keselamatan dan Kesehatan Kerja Umum", sid: '58391', unit: 13, lsp: "keselamatan-dan-kesehatan-kerja-nasional-k3-nasional" },
          { pintu: 'I', nama: "Lead auditor ISO 45001", ket: "Lewat penyedia kursus terdaftar; lihat ISO Management Academy." }
        ] } }
    ] },
    // EV Academy
    S12: { rumpun: 'L',
      dasar: ['1.02', '1.03', '1.04', '1.12', '1.17', '1.21', '2.07', '2.18'],
      acuan: "SKKNI 8/2024 Electrified Vehicles (21 unit); SKKNI 163/2021. Untuk SPKLU: SKKNI dan skema BNSP tidak ditemukan",
      peran: [
      { id: 'P1', nama: "Teknisi Infrastruktur Pengisian", jenjang: 'P', proyek: "Pemasangan dan uji satu SPKLU (berkas komisioning)",
        lab: ["wiring-s12","wlab-spklu-dc","ev-sesi","power-elec"],
        unit: [
          { nama: "Menerapkan K3 tegangan tinggi kendaraan listrik", modul: ["3L.14"] },
          { nama: "Mengenali komponen charger AC dan DC", modul: ["3L.06"] },
          { nama: "Memasang wallbox dan SPKLU", modul: ["3L.10","3L.11","4L.01"] },
          { nama: "Menguji dan mengomisioning charger", modul: ["3L.18"] },
          { nama: "Memelihara dan mencari gangguan charger", modul: ["4L.13"] },
          { nama: "Menghubungkan charger ke backend (OCPP)", modul: ["3L.17","4L.05"] }
        ],
        sertifikasi: { siap: 'C', cocok: 'sebagian', skema: [
          { pintu: 'X', nama: "Pemasangan dan pemeliharaan SPKLU: belum ada skema nasional yang ditemukan" },
          { pintu: 'E', nama: "Terdekat: SKTTK instalasi pemanfaatan tegangan rendah", ket: "Penempatan SPKLU di bidang ini simpulan kami, belum terverifikasi ke lembaganya." }
        ] } },
      { id: 'P2', nama: "Engineer Elektrifikasi Kendaraan", jenjang: 'E', proyek: "Rencana 10 titik SPKLU: lokasi, daya, model bisnis",
        lab: ["ev-sesi","max-demand","power-elec"],
        unit: [
          { nama: "Memahami arsitektur powertrain EV", modul: ["3L.01","3L.02"] },
          { nama: "Memahami baterai dan BMS untuk EV", modul: ["3L.03"] },
          { nama: "Merencanakan kapasitas daya SPKLU", modul: ["3L.09","3L.12","4L.06"] },
          { nama: "Menganalisis dampak ke jaringan dan smart charging", modul: ["4L.02","4L.03"] },
          { nama: "Menerapkan standar konektor dan komunikasi", modul: ["3L.07","3L.08","4L.15"] },
          { nama: "Menghitung TCO elektrifikasi armada", modul: ["4L.08"] }
        ],
        sertifikasi: { siap: 'A', cocok: 'sebagian', skema: [
          { pintu: 'B', nama: "Periodical Maintenance Electrified Vehicles", sid: '81991', unit: 16, lsp: "praktisi-otomotif-indonesia", ket: "Skema ini menguji sisi kendaraan; modul di sini lebih kuat di sisi pengisian." },
          { pintu: 'B', nama: "Servis Sepeda Motor Listrik", sid: '81995', unit: 10, lsp: "praktisi-otomotif-indonesia" }
        ] } },
      { id: 'P3', nama: "Ahli Ekosistem EV", jenjang: 'A', proyek: "Kajian kebijakan armada listrik perusahaan",
        lab: ["ev-sesi"],
        unit: [
          { nama: "Memetakan regulasi dan insentif", modul: ["3L.04","3L.05","5L.10"] },
          { nama: "Merancang V2G dan layanan grid", modul: ["4L.04","5L.13","6L.05"] },
          { nama: "Menyusun kelayakan dan pembiayaan jaringan SPKLU", modul: ["5L.05","5L.06","4L.11"] }
        ],
        sertifikasi: { siap: 'C', cocok: 'tiada', skema: [
          { pintu: 'X', nama: "Ekosistem dan kebijakan EV: belum ada skema nasional" }
        ] } }
    ] },
    // Data Center Power Academy
    S23: { rumpun: 'L',
      dasar: ['1.02', '1.03', '1.04', '1.21', '2.04', '2.07', '2.09', '2.16'],
      acuan: "SKKNI 45/2015 Pengelolaan Pusat Data (17 unit, berorientasi manajemen, tanpa unit UPS atau genset)",
      peran: [
      { id: 'P1', nama: "Teknisi Fasilitas Data Center", jenjang: 'P', proyek: "Uji beban genset + laporan MOP",
        lab: ["power-elec","power-sys"],
        unit: [
          { nama: "Menelusuri rantai daya (utilitas, UPS, PDU, rak)", modul: ["3X.01","3X.06"] },
          { nama: "Mengoperasikan dan memelihara UPS dan baterai", modul: ["3X.09","3X.10"] },
          { nama: "Menguji genset dan ATS dengan beban", modul: ["3X.11","3X.07","4X.07"] },
          { nama: "Mengelola STS, PDU dan daya rak", modul: ["3X.14"] },
          { nama: "Menjalankan prosedur MOP, SOP dan EOP", modul: ["3X.17","5X.12"] },
          { nama: "Memantau DCIM dan alarm", modul: ["3X.15","4X.15"] }
        ],
        sertifikasi: { siap: 'C', cocok: 'tiada', skema: [
          { pintu: 'X', nama: "Teknisi fasilitas data center: belum ada LSP aktif untuk umum" },
          { pintu: 'E', nama: "Terdekat untuk sisi listrik: SKTTK instalasi pemanfaatan", ket: "Diuji Lembaga Sertifikasi Kompetensi (LSK) terakreditasi ESDM. Permen ESDM 12/2021; berlaku 3 tahun." }
        ] } },
      { id: 'P2', nama: "Engineer Daya Data Center", jenjang: 'E', proyek: "Desain daya data center 1 MW",
        lab: ["max-demand","cs-iec-60364","power-sys"],
        unit: [
          { nama: "Merancang redundansi (N, N+1, 2N)", modul: ["3X.08","4X.02","4X.03"] },
          { nama: "Menghitung kapasitas UPS, baterai dan genset", modul: ["4X.01","4X.04","4X.06"] },
          { nama: "Menjamin selektivitas dan menghitung hubung singkat", modul: ["4X.08","4X.09"] },
          { nama: "Menerapkan klasifikasi tier dan rating", modul: ["3X.04","3X.05"] },
          { nama: "Menghitung PUE dan efisiensi", modul: ["3X.13","5X.10"] },
          { nama: "Memadukan beban listrik dengan pendinginan", modul: ["3X.12","4X.13"] }
        ],
        sertifikasi: { siap: 'C', cocok: 'tiada', skema: [
          { pintu: 'X', nama: "Perancang daya data center: belum ada skema nasional" },
          { pintu: 'I', nama: "Sertifikat internasional data center (CDCP dan sejenisnya)", ket: "Belum kami verifikasi; biasanya wajib ikut kursus dari penyedianya." }
        ] } },
      { id: 'P3', nama: "Ahli Komisioning Data Center", jenjang: 'A', proyek: "Rencana IST lengkap",
        lab: [],
        unit: [
          { nama: "Memimpin integrated systems test level 1–5", modul: ["4X.16","5X.11"] },
          { nama: "Mengelola kapasitas", modul: ["6X.03"] },
          { nama: "Menilai risiko dan keandalan", modul: ["5X.01","6X.08","6X.12"] }
        ],
        sertifikasi: { siap: 'C', cocok: 'tiada', skema: [
          { pintu: 'X', nama: "Komisioning data center: belum ada skema nasional" }
        ] } }
    ] },
    // Solar Academy
    S10: { rumpun: 'L',
      dasar: ['1.02', '1.03', '1.04', '1.12', '1.21', '2.03', '2.07', '2.08', '2.18'],
      acuan: "SKKNI aneka EBT: 231/2022 perencanaan, 166/2019 pemasangan, 138/2019 operasi, 161/2019 pemeliharaan, 160/2019 pemeriksaan dan pengujian",
      peran: [
      { id: 'P1', nama: "Teknisi Pemasangan PLTS", jenjang: 'P', proyek: "Komisioning PLTS atap + laporan uji",
        lab: ["wiring-s10","wlab-pv-gridtie","power-elec","cs-iec-60364"],
        unit: [
          { nama: "Menerapkan K3 kerja di atap dan sisi DC", modul: ["3J.16"] },
          { nama: "Mengenali modul, inverter dan BOS", modul: ["3J.02","3J.05","3J.06"] },
          { nama: "Memasang mounting dan modul", modul: ["3J.07","3J.14"] },
          { nama: "Memasang wiring DC/AC dan proteksinya", modul: ["3J.10"] },
          { nama: "Mengomisioning dan menguji (IEC 62446-1)", modul: ["3J.18","4J.09"] },
          { nama: "Memelihara dan membersihkan", modul: ["4J.10"] },
          { nama: "Mencari gangguan (kurva I-V, termal)", modul: ["3J.01","4J.11"] }
        ],
        sertifikasi: { siap: 'A', cocok: 'selaras', skema: [
          { pintu: 'B', nama: "Pelaksana Pemasangan dan Pembangunan PLTS Atap (Rooftop)", sid: '73321', unit: 7, lsp: "energi-terbarukan" },
          { pintu: 'B', nama: "Pelaksana Kelistrikan Pemasangan dan Pembangunan PLTS", sid: '73322', unit: 9, lsp: "energi-terbarukan" },
          { pintu: 'B', nama: "Operator Junior Pengoperasian PLTS On-grid", sid: '73369', unit: 3, lsp: "energi-terbarukan" },
          { pintu: 'B', nama: "Pelaksanaan Instalasi Listrik Sel Surya", sid: '65526', unit: 5, lsp: "teknik-listrik" },
          { pintu: 'E', nama: "SKTTK pembangkitan subbidang PLTS: pembangunan dan pemasangan", ket: "Diuji Lembaga Sertifikasi Kompetensi (LSK) terakreditasi ESDM. Permen ESDM 12/2021; berlaku 3 tahun." }
        ] } },
      { id: 'P2', nama: "Perancang PLTS", jenjang: 'E', proyek: "Proposal PLTS atap 500 kWp pabrik",
        lab: ["pv-string","pv-bess","cs-iec-60364","world-electricity-s10"],
        unit: [
          { nama: "Menyurvei lokasi dan bayangan", modul: ["3J.04"] },
          { nama: "Merancang sistem on-grid, off-grid dan hibrid", modul: ["4J.01","4J.03","4J.04"] },
          { nama: "Menghitung string dan inverter", modul: ["3J.08","3J.17"] },
          { nama: "Menyimulasikan produksi energi", modul: ["3J.03","3J.09"] },
          { nama: "Merancang proteksi dan pembumian", modul: ["3J.11"] },
          { nama: "Menerapkan aturan PLTS atap", modul: ["3J.12"] },
          { nama: "Menghitung LCOE dan payback", modul: ["3J.13"] }
        ],
        sertifikasi: { siap: 'A', cocok: 'selaras', skema: [
          { pintu: 'B', nama: "Engineer Perencanaan PLTS On-grid", sid: '73306', unit: 7, lsp: "energi-terbarukan" },
          { pintu: 'B', nama: "Engineer Perencanaan PLTS Off-grid", sid: '73305', unit: 7, lsp: "energi-terbarukan" },
          { pintu: 'B', nama: "Senior Engineer Perencanaan PLTS", sid: '73317', unit: 8, lsp: "energi-terbarukan" }
        ] } },
      { id: 'P3', nama: "Manajer Proyek dan Aset PLTS", jenjang: 'A', proyek: "Rencana O&M dan KPI portofolio PLTS",
        lab: ["world-electricity-s10"],
        unit: [
          { nama: "Mengelola EPC dan pengadaan", modul: ["4J.07","4J.14","4J.15"] },
          { nama: "Mengelola O&M dan KPI (PR, availability)", modul: ["3J.15","4J.13","4J.16"] },
          { nama: "Menyiapkan studi jaringan skala utilitas", modul: ["4J.05","4J.06","5J.05"] },
          { nama: "Menyusun pembiayaan dan PPA", modul: ["5J.06","5J.07","5J.12"] }
        ],
        sertifikasi: { siap: 'A', cocok: 'selaras', skema: [
          { pintu: 'B', nama: "Pelaksana Senior Pemasangan dan Pembangunan PLTS", sid: '73328', unit: 9, lsp: "energi-terbarukan" },
          { pintu: 'B', nama: "Inspektur Muda Pemeriksaan dan Pengujian PLTS", sid: '73363', unit: 8, lsp: "energi-terbarukan" },
          { pintu: 'B', nama: "Inspektur Madya Pemeriksaan dan Pengujian PLTS", sid: '73333', unit: 5, lsp: "energi-terbarukan" },
          { pintu: 'B', nama: "Operator Senior Pengoperasian PLTS On-Grid", sid: '73373', unit: 2, lsp: "energi-terbarukan" },
          { pintu: 'B', nama: "Ahli Muda Manajemen Proyek", sid: '83038', unit: 11, lsp: "manajemen-proyek-iampi" }
        ] } }
    ] },
    // Battery & BESS Academy
    S15: { rumpun: 'L',
      dasar: ['1.02', '1.03', '1.04', '1.21', '2.07', '2.09', '2.13', '2.18'],
      acuan: "SKKNI 242/2022 Pak Baterai (8 unit, sisi produksi). Untuk BESS skala jaringan: tidak ditemukan",
      peran: [
      { id: 'P1', nama: "Teknisi BESS", jenjang: 'P', proyek: "Checklist komisioning BESS kontainer",
        lab: ["wlab-bess","wiring-s15","power-elec"],
        unit: [
          { nama: "Mengenali kimia baterai dan bahaya thermal runaway", modul: ["3P.02","3P.04","3P.16"] },
          { nama: "Mengenali rak, BMS, PCS dan EMS", modul: ["3P.07","3P.08","3P.09"] },
          { nama: "Memasang dan mengomisioning BESS", modul: ["3P.17","4P.16"] },
          { nama: "Memantau SoC dan SoH", modul: ["3P.03","3P.12","4P.02"] },
          { nama: "Menangani darurat kebakaran baterai", modul: ["3P.10","3P.15"] }
        ],
        sertifikasi: { siap: 'C', cocok: 'sebagian', skema: [
          { pintu: 'E', nama: "SKTTK pembangkitan subbidang BESS", ket: "subbidangnya tercantum di Lampiran Permen ESDM 12/2021; daftar okupasinya belum kami peroleh" },
          { pintu: 'B', nama: "Skema berbasis SKKNI Pak Baterai", ket: "Tercatat di LSP Global Otomotif (belum kami periksa langsung); hanya beririsan kecil dengan modul di sini." }
        ] } },
      { id: 'P2', nama: "Engineer Sistem Penyimpanan", jenjang: 'E', proyek: "Studi kelayakan BESS peak shaving pabrik",
        lab: ["bess-puncak","wlab-bess-dccoupled","power-elec"],
        unit: [
          { nama: "Menghitung kapasitas energi, daya dan C-rate", modul: ["3P.06","4P.04","4P.07"] },
          { nama: "Memilih use case (peak shaving, regulasi frekuensi, hibrid PLTS)", modul: ["3P.13","3P.14","4P.09"] },
          { nama: "Menghitung degradasi dan umur", modul: ["5P.01","5P.02"] },
          { nama: "Memadukan PCS dengan grid code", modul: ["4P.08","4P.10"] },
          { nama: "Merancang keselamatan (UL 9540A, NFPA 855)", modul: ["3P.18","5P.04","5P.05"] },
          { nama: "Menghitung ekonomi BESS", modul: ["4P.14"] }
        ],
        sertifikasi: { siap: 'C', cocok: 'tiada', skema: [
          { pintu: 'X', nama: "Perancang sistem penyimpanan energi: belum ada skema nasional" }
        ] } },
      { id: 'P3', nama: "Ahli BESS Skala Utilitas", jenjang: 'A', proyek: "Spesifikasi teknis tender BESS",
        lab: ["bess-puncak","bess-jaringan"],
        unit: [
          { nama: "Merancang layanan ancillary", modul: ["4P.13","5P.09","6P.02"] },
          { nama: "Menyusun kontrak dan garansi kinerja", modul: ["4P.15","5P.10","6P.05"] },
          { nama: "Merencanakan penggantian dan daur ulang", modul: ["5P.12","6P.10","6P.11"] }
        ],
        sertifikasi: { siap: 'C', cocok: 'tiada', skema: [
          { pintu: 'X', nama: "BESS skala utilitas: belum ada skema nasional" }
        ] } }
    ] },
    // Power & Renewable Academy
    S7: { rumpun: 'P',
      dasar: ['1.02', '1.03', '1.04', '1.21', '2.10', '2.13', '2.14', '3G.02'],
      acuan: "SKKNI 307/2019 Pembangkit Tenaga Listrik (658 unit, berjenjang Pelaksana, Analis, Ahli)",
      peran: [
      { id: 'P1', nama: "Operator Pembangkit", jenjang: 'P', proyek: "Prosedur start-up unit + analisis satu kejadian trip",
        lab: ["gen-sinkron","wlab-gen-sync","machines","power-sys"],
        unit: [
          { nama: "Memahami konversi energi PLTU, PLTG, PLTA dan PLTD", modul: ["3G.03","3G.04","3G.05"] },
          { nama: "Menjalankan start-up dan shutdown beserta sistem bantu", modul: ["3G.08"] },
          { nama: "Mengoperasikan generator dan eksitasi", modul: ["3G.07","3G.11"] },
          { nama: "Menyinkronkan unit ke jaringan", modul: ["4G.15"] },
          { nama: "Memantau dan mengisi log sheet", modul: ["3G.09","3G.10"] },
          { nama: "Menangani gangguan dan trip", modul: ["3G.20"] },
          { nama: "Menerapkan K3 dan LOTO khusus pembangkit", modul: ["3G.18","3G.19"] }
        ],
        sertifikasi: { siap: 'A', cocok: 'sebagian', skema: [
          { pintu: 'E', nama: "SKTTK pembangkitan: pengoperasian, jenjang pelaksana (tenaga teknik level 3)", ket: "Diuji Lembaga Sertifikasi Kompetensi (LSK) terakreditasi ESDM. Permen ESDM 12/2021; berlaku 3 tahun." },
          { pintu: 'B', nama: "Operator Senior Pengoperasian PLTB", sid: '73370', unit: 3, lsp: "energi-terbarukan" },
          { pintu: 'B', nama: "Operator Senior Pengoperasian PLTMH", sid: '73371', unit: 2, lsp: "energi-terbarukan" }
        ] } },
      { id: 'P2', nama: "Engineer Kinerja Pembangkit", jenjang: 'E', proyek: "Analisis heat rate unit 100 MW + rekomendasi",
        lab: ["ed-uc-s7","power-sys"],
        unit: [
          { nama: "Menghitung heat rate dan efisiensi", modul: ["3G.02","4G.02","4G.03"] },
          { nama: "Menjalankan uji kinerja", modul: ["4G.01"] },
          { nama: "Merencanakan pemeliharaan dan outage", modul: ["4G.04","4G.05","5G.03"] },
          { nama: "Memenuhi grid code dan kualitas daya", modul: ["4G.14","4G.16"] },
          { nama: "Menyiapkan fleksibilitas untuk integrasi EBT", modul: ["4G.17","5G.09"] },
          { nama: "Menyiapkan co-firing dan konversi bahan bakar", modul: ["5G.16","5G.13"] }
        ],
        sertifikasi: { siap: 'A', cocok: 'sebagian', skema: [
          { pintu: 'E', nama: "SKTTK pembangkitan: pengoperasian dan pemeliharaan, jenjang analis", ket: "Diuji Lembaga Sertifikasi Kompetensi (LSK) terakreditasi ESDM. Permen ESDM 12/2021; berlaku 3 tahun." }
        ] } },
      { id: 'P3', nama: "Ahli Pengembangan Pembangkit", jenjang: 'A', proyek: "Pra-studi kelayakan pembangkit",
        lab: ["world-electricity-s7"],
        unit: [
          { nama: "Menyusun studi kelayakan dan LCOE", modul: ["5G.05","6G.02","6G.07"] },
          { nama: "Memahami PPA dan skema IPP", modul: ["6G.01","6G.05","6G.06"] },
          { nama: "Menjalankan due diligence teknis proyek pembangkit", modul: ["6G.08"] }
        ],
        sertifikasi: { siap: 'A', cocok: 'sebagian', skema: [
          { pintu: 'E', nama: "SKTTK pembangkitan: jenjang ahli", ket: "Diuji Lembaga Sertifikasi Kompetensi (LSK) terakreditasi ESDM. Permen ESDM 12/2021; berlaku 3 tahun." },
          { pintu: 'B', nama: "Engineer Perencanaan Studi Kelayakan PLTB", sid: '73315', unit: 8, lsp: "energi-terbarukan" },
          { pintu: 'B', nama: "Ahli Muda Manajemen Proyek", sid: '83038', unit: 11, lsp: "manajemen-proyek-iampi" }
        ] } }
    ] },
    // Geothermal Academy
    S21: { rumpun: 'P',
      dasar: ['1.04', '2.10', '2.13', '2.14', '3G.02'],
      acuan: "SKKNI 206/2023 steam field; 74/2017 geologi, 126/2017 geokimia, 93/2018 geofisika panas bumi; unit PLTP ada di SKKNI 307/2019",
      peran: [
      { id: 'P1', nama: "Operator PLTP", jenjang: 'P', proyek: "Prosedur operasi harian unit PLTP",
        lab: ["machines"],
        unit: [
          { nama: "Memahami sistem panas bumi dan sumur", modul: ["3V.02","3V.07","3V.08"] },
          { nama: "Mengoperasikan separator dan scrubber", modul: ["3V.10","4V.08"] },
          { nama: "Mengoperasikan turbin, generator dan kondensor", modul: ["3V.12","3V.13"] },
          { nama: "Mengelola dampak lingkungan dan brine", modul: ["3V.15"] },
          { nama: "Menerapkan K3 gas H2S", modul: ["3V.14","4V.14"] }
        ],
        sertifikasi: { siap: 'A', cocok: 'selaras', skema: [
          { pintu: 'B', nama: "Operator Steam Field Facilities Panas Bumi Tingkat I", sid: '67465', unit: 4, lsp: "geologi-pertambangan-panas-bumi-gppb", ket: "Tersedia juga Tingkat II dan III, masing-masing 4 unit." },
          { pintu: 'B', nama: "Pengawas Operasional Pertama (POP) Panas Bumi", sid: '12782', unit: 9, lsp: "geologi-pertambangan-panas-bumi-gppb" },
          { pintu: 'E', nama: "SKTTK pembangkitan subbidang PLTP: pengoperasian", ket: "Diuji Lembaga Sertifikasi Kompetensi (LSK) terakreditasi ESDM. Permen ESDM 12/2021; berlaku 3 tahun." }
        ] } },
      { id: 'P2', nama: "Engineer Pembangkit Panas Bumi", jenjang: 'E', proyek: "Analisis kinerja unit + rekomendasi",
        lab: ["machines","power-sys"],
        unit: [
          { nama: "Membandingkan siklus flash dan binary", modul: ["3V.11","5V.07"] },
          { nama: "Menyusun neraca massa dan energi PLTP", modul: ["4V.09"] },
          { nama: "Menilai kinerja turbin dan kondensor", modul: ["4V.10","5V.08"] },
          { nama: "Menangani scaling dan korosi", modul: ["4V.12","4V.13","5V.10"] },
          { nama: "Memahami manajemen reservoir dasar", modul: ["3V.09","4V.07"] },
          { nama: "Merancang proteksi dan evakuasi daya", modul: ["4V.11","5V.09"] }
        ],
        sertifikasi: { siap: 'A', cocok: 'sebagian', skema: [
          { pintu: 'B', nama: "Pengawas Operasional Madya (POM) Panas Bumi", sid: '12783', unit: 5, lsp: "geologi-pertambangan-panas-bumi-gppb" },
          { pintu: 'E', nama: "SKTTK pembangkitan subbidang PLTP: jenjang analis", ket: "Diuji Lembaga Sertifikasi Kompetensi (LSK) terakreditasi ESDM. Permen ESDM 12/2021; berlaku 3 tahun." }
        ] } },
      { id: 'P3', nama: "Ahli Pengembangan Panas Bumi", jenjang: 'A', proyek: "Pra-studi kelayakan PLTP 20 MW",
        lab: [],
        unit: [
          { nama: "Menilai risiko eksplorasi", modul: ["3V.04","5V.01","5V.02"] },
          { nama: "Memahami WKP dan perizinan", modul: ["3V.16","4V.15","5V.11"] },
          { nama: "Menyusun kelayakan dan tarif", modul: ["3V.17","4V.16","5V.12"] }
        ],
        sertifikasi: { siap: 'A', cocok: 'sebagian', skema: [
          { pintu: 'B', nama: "Pengawas Operasional Utama (POU) Panas Bumi", sid: '12784', unit: 5, lsp: "geologi-pertambangan-panas-bumi-gppb" },
          { pintu: 'B', nama: "Ahli Geologi, Geofisika, Geokimia Panas Bumi (Muda, Madya, Utama)", ket: "Dibuka di LSP GPPB dan LSP ESDM. Modul di sini baru dasar, belum cukup untuk skema ini." }
        ] } }
    ] },
    // Waste to Energy Academy
    S13: { rumpun: 'P',
      dasar: ['1.04', '2.10', '2.13', '3G.02', '4N.02'],
      acuan: "Tidak ada SKKNI khusus PLTSa. Unit terkait ada di SKKNI 61/2018 penanganan sampah dan 307/2019 (PLT Sampah)",
      peran: [
      { id: 'P1', nama: "Operator Pembangkit WtE", jenjang: 'P', proyek: "Log operasi + laporan emisi satu bulan",
        lab: ["wte-komposisi","wiring-s13","wlab-wte-genset"],
        unit: [
          { nama: "Mengenali karakteristik sampah dan biomassa", modul: ["3N.02","3N.05","3N.06"] },
          { nama: "Mengolah dan mengumpankan bahan bakar", modul: ["3N.10","3N.12"] },
          { nama: "Mengoperasikan insinerator, gasifier atau digester", modul: ["3N.11","4N.13","5N.12"] },
          { nama: "Mengendalikan emisi", modul: ["3N.17","5N.04","5N.06"] },
          { nama: "Menangani abu dan limbah dengan aman", modul: ["3N.15","3N.16","3N.18"] }
        ],
        sertifikasi: { siap: 'A', cocok: 'sebagian', skema: [
          { pintu: 'B', nama: "Operasi Sistem Biodigester pada PLTBg", sid: '15168', unit: 6, lsp: "energi-terbarukan" },
          { pintu: 'B', nama: "Pengolahan Biogas pada PLTBg", sid: '15167', unit: 7, lsp: "energi-terbarukan" },
          { pintu: 'B', nama: "Pengoperasian Instalasi Pengolahan Sampah/Limbah Padat Non B3", ket: "Dibuka di LSP LALINSA dan LSP Lingkungan Hidup INKALINDO." },
          { pintu: 'B', nama: "Penanggung Jawab Operasional Instalasi Pengendalian Pencemaran Udara", sid: '79746', unit: 5, lsp: "lingkungan-hidup-indonesia" }
        ] } },
      { id: 'P2', nama: "Engineer Proses WtE", jenjang: 'E', proyek: "Pra-studi biogas POME 1 MW",
        lab: ["wte-komposisi","wlab-wte-genset"],
        unit: [
          { nama: "Menyusun neraca massa dan energi", modul: ["4N.02","4N.03"] },
          { nama: "Menghitung nilai kalor", modul: ["3N.04"] },
          { nama: "Memilih teknologi (insinerasi, gasifikasi, AD, RDF)", modul: ["3N.07","3N.08","6N.14"] },
          { nama: "Merancang sistem biogas ke listrik", modul: ["4N.08","4N.11","4N.15"] },
          { nama: "Memenuhi baku mutu emisi", modul: ["4N.04","5N.05"] },
          { nama: "Menghitung kelayakan dan tipping fee", modul: ["6N.03","6N.07","6N.08"] }
        ],
        sertifikasi: { siap: 'A', cocok: 'sebagian', skema: [
          { pintu: 'B', nama: "Penanggung Jawab Pengendalian Pencemaran Udara", sid: '79747', unit: 10, lsp: "lingkungan-hidup-indonesia" },
          { pintu: 'E', nama: "SKTTK pembangkitan subbidang PLTSa, biogas, biomassa", ket: "Diuji Lembaga Sertifikasi Kompetensi (LSK) terakreditasi ESDM. Permen ESDM 12/2021; berlaku 3 tahun." }
        ] } },
      { id: 'P3', nama: "Ahli Pengembang WtE", jenjang: 'A', proyek: "Rencana bisnis PLTSa",
        lab: ["wte-komposisi"],
        unit: [
          { nama: "Menyusun skema kerja sama dengan pemda", modul: ["5N.15","6N.01","6N.05"] },
          { nama: "Mengelola perizinan lingkungan", modul: ["6N.02"] },
          { nama: "Mengelola risiko pasokan sampah", modul: ["6N.06","6N.09"] }
        ],
        sertifikasi: { siap: 'C', cocok: 'tiada', skema: [
          { pintu: 'X', nama: "Pengembang proyek WtE: belum ada skema nasional" }
        ] } }
    ] },
    // Hydrogen Academy
    S14: { rumpun: 'P',
      dasar: ['1.02', '1.04', '2.13', '2.18', '4E.10'],
      acuan: "Tidak ada SKKNI atau skema nasional hidrogen. Unit \"Mengoperasikan Hidrogen Plant\" di SKKNI 307/2019 adalah alat bantu pembangkit, bukan hidrogen sebagai energi",
      peran: [
      { id: 'P1', nama: "Teknisi Sistem Hidrogen", jenjang: 'P', proyek: "Prosedur operasi aman stasiun hidrogen kecil",
        lab: ["wlab-h2-electrolyzer","wiring-s14"],
        unit: [
          { nama: "Mengenali sifat dan bahaya hidrogen", modul: ["3O.02","3O.14"] },
          { nama: "Menangani, menyimpan dan mengisi hidrogen", modul: ["3O.08","3O.10","3O.17"] },
          { nama: "Mendeteksi kebocoran dan menetapkan zona bahaya", modul: ["3O.15","3O.16"] },
          { nama: "Mengoperasikan elektroliser dan fuel cell dasar", modul: ["3O.11","4O.16","5O.11"] }
        ],
        sertifikasi: { siap: 'C', cocok: 'tiada', skema: [
          { pintu: 'X', nama: "Teknisi sistem hidrogen: belum ada skema nasional" }
        ] } },
      { id: 'P2', nama: "Engineer Hidrogen", jenjang: 'E', proyek: "Studi konsep hidrogen hijau dari PLTS 10 MW",
        lab: ["h2-pabrik","lcoh-hidrogen","wlab-h2-electrolyzer"],
        unit: [
          { nama: "Membandingkan elektrolisis PEM, alkaline dan SMR+CCS", modul: ["3O.04","3O.05","4O.01"] },
          { nama: "Menghitung kapasitas elektroliser dari EBT", modul: ["4O.02","4O.04","4O.15"] },
          { nama: "Merancang penyimpanan dan transportasi", modul: ["3O.09","4O.09","4O.10"] },
          { nama: "Menerapkan fuel cell", modul: ["4O.05","4O.07"] },
          { nama: "Menghitung LCOH", modul: ["6O.07"] },
          { nama: "Memahami sertifikasi hidrogen rendah karbon", modul: ["6O.03","6O.14"] }
        ],
        sertifikasi: { siap: 'C', cocok: 'tiada', skema: [
          { pintu: 'X', nama: "Engineer hidrogen: belum ada skema nasional" }
        ] } },
      { id: 'P3', nama: "Ahli Ekonomi Hidrogen", jenjang: 'A', proyek: "Peta jalan hidrogen untuk kawasan industri",
        lab: ["h2-pabrik","lcoh-hidrogen"],
        unit: [
          { nama: "Memetakan offtaker dan pasar", modul: ["3O.13","6O.10","6O.11"] },
          { nama: "Menyusun peta jalan hidrogen industri", modul: ["6O.01","6O.12","6O.13"] }
        ],
        sertifikasi: { siap: 'C', cocok: 'tiada', skema: [
          { pintu: 'X', nama: "Ekonomi hidrogen: belum ada skema nasional" }
        ] } }
    ] },
    // Nuclear Academy
    S18: { rumpun: 'P',
      dasar: ['1.03', '1.04', '2.13', '2.14', '3G.02'],
      acuan: "PP 45/2023 Pasal 116: petugas tertentu wajib punya izin bekerja dari BAPETEN. Satu-satunya SKKNI ketenaganukliran adalah 149/2025 (radioisotop)",
      peran: [
      { id: 'P1', nama: "Teknisi Kelistrikan Fasilitas Nuklir", jenjang: 'P', proyek: "Rencana uji catu daya darurat",
        lab: ["measure","power-sys"],
        unit: [
          { nama: "Memahami fisika reaktor dan radiasi dasar", modul: ["3S.02","3S.03"] },
          { nama: "Menerapkan proteksi radiasi dan dosimetri", modul: ["3S.12","3S.13","3S.14"] },
          { nama: "Mengenali sistem listrik kelas keselamatan", modul: ["3S.10"] },
          { nama: "Memelihara catu daya darurat dan baterai", modul: ["4S.14"] },
          { nama: "Menjalankan prosedur dan budaya keselamatan", modul: ["3S.15","4S.12"] }
        ],
        sertifikasi: { siap: 'B', cocok: 'sebagian', skema: [
          { pintu: 'N', nama: "Izin bekerja Petugas Proteksi Radiasi (PPR) dari BAPETEN", ket: "Bukan sertifikat BNSP; pelatihan dan ujiannya diatur BAPETEN, di luar Electra." },
          { pintu: 'E', nama: "Sisi listrik: SKTTK pembangkitan subbidang PLTN", ket: "Subbidangnya tercantum di Permen ESDM 12/2021." }
        ] } },
      { id: 'P2', nama: "Engineer Sistem Daya dan Keselamatan PLTN", jenjang: 'E', proyek: "Kajian catu daya keselamatan SMR",
        lab: ["power-sys","protection-coord"],
        unit: [
          { nama: "Membandingkan teknologi reaktor (PWR, SMR)", modul: ["3S.06","3S.07","5S.05"] },
          { nama: "Menerapkan pertahanan berlapis", modul: ["4S.07","4S.08","4S.09"] },
          { nama: "Menganalisis kehilangan daya luar dan station blackout", modul: ["3S.18","5S.01"] },
          { nama: "Memahami kualifikasi peralatan", modul: ["4S.10"] },
          { nama: "Memahami perizinan BAPETEN", modul: ["3S.16","6S.09"] },
          { nama: "Memadukan PLTN ke jaringan", modul: ["3S.09","5S.06"] }
        ],
        sertifikasi: { siap: 'B', cocok: 'tiada', skema: [
          { pintu: 'N', nama: "Izin bekerja operator dan supervisor reaktor dari BAPETEN", ket: "Ada syarat magang; modul di sini tidak menyiapkan izin ini." }
        ] } },
      { id: 'P3', nama: "Analis Kelayakan PLTN", jenjang: 'A', proyek: "Kajian kelayakan pendahuluan SMR",
        lab: [],
        unit: [
          { nama: "Mengkaji tapak dan penerimaan publik", modul: ["5S.04","5S.13","6S.10"] },
          { nama: "Menghitung keekonomian PLTN dan SMR", modul: ["6S.04","6S.05","6S.06"] },
          { nama: "Menyusun kebijakan dan peta jalan nuklir", modul: ["6S.01","6S.02","6S.03"] }
        ],
        sertifikasi: { siap: 'C', cocok: 'tiada', skema: [
          { pintu: 'X', nama: "Analis kelayakan PLTN: belum ada skema nasional" }
        ] } }
    ] },
    // CCUS Academy
    S22: { rumpun: 'P',
      dasar: ['1.04', '2.13', '3G.02', '3K.01', '4E.10'],
      acuan: "Tidak ada SKKNI operasi CCS. Terdekat: SKKNI 293/2025 validasi dan verifikasi aksi mitigasi sektor energi (26 unit, ada unit penyimpanan karbon)",
      peran: [
      { id: 'P1', nama: "Teknisi Proses Penangkapan Karbon", jenjang: 'P', proyek: "Log operasi + neraca CO2 harian",
        lab: ["measure"],
        unit: [
          { nama: "Mengenali sifat dan bahaya CO2", modul: ["3W.09","3W.18"] },
          { nama: "Mengoperasikan unit penangkapan (amina)", modul: ["3W.07","4W.01","4W.02"] },
          { nama: "Mengoperasikan kompresi dan pipa CO2", modul: ["3W.10","3W.11","3W.12"] },
          { nama: "Menghitung konsentrasi CO2 dan dasar MRV", modul: ["3W.05","3W.16"] }
        ],
        sertifikasi: { siap: 'C', cocok: 'tiada', skema: [
          { pintu: 'X', nama: "Operator penangkapan karbon: belum ada skema nasional" }
        ] } },
      { id: 'P2', nama: "Engineer CCUS", jenjang: 'E', proyek: "Konsep CCS untuk satu sumber emisi industri",
        lab: ["measure"],
        unit: [
          { nama: "Membandingkan teknologi penangkapan", modul: ["3W.06","5W.02"] },
          { nama: "Merancang kompresi dan pipa", modul: ["4W.03","4W.04","4W.08"] },
          { nama: "Memahami injeksi dan penyimpanan geologi", modul: ["3W.13","4W.10","4W.11"] },
          { nama: "Menyusun MMV (monitoring, pengukuran, verifikasi)", modul: ["4W.12","5W.09"] },
          { nama: "Menilai pemanfaatan CO2", modul: ["3W.15","4W.13"] },
          { nama: "Menghitung biaya per ton CO2", modul: ["4W.15","5W.11"] }
        ],
        sertifikasi: { siap: 'C', cocok: 'sebagian', skema: [
          { pintu: 'B', nama: "Validator dan verifikator aksi mitigasi sektor energi", ket: "SKKNI-nya sudah ada (293/2025); LSP yang membuka skemanya belum kami temukan." }
        ] } },
      { id: 'P3', nama: "Ahli Regulasi dan Bisnis CCUS", jenjang: 'A', proyek: "Kajian bisnis hub CCS",
        lab: [],
        unit: [
          { nama: "Memahami regulasi CCS/CCUS nasional", modul: ["3W.17","4W.14"] },
          { nama: "Menyusun model bisnis hub CCS", modul: ["5W.05","5W.13","6W.06"] },
          { nama: "Mengaitkan CCS dengan pasar karbon", modul: ["5W.12"] }
        ],
        sertifikasi: { siap: 'C', cocok: 'tiada', skema: [
          { pintu: 'X', nama: "Regulasi dan bisnis CCUS: belum ada skema nasional" }
        ] } }
    ] },
    // Energy Audit Academy
    S6: { rumpun: 'P', asli: true,
      acuan: "SKKNI 33/2023 Manajer Energi; SKKNI 53/2018 Auditor Energi; SKKNI 223/2020 Pengukuran dan Verifikasi Kinerja Energi",
      peran: [
      { id: 'L3', jenjang: 'E',
        sertifikasi: { siap: 'A', cocok: 'selaras', skema: [
          { pintu: 'B', nama: "Manajer Energi", sid: '73055', unit: 9, lsp: "hake-himpunan-ahli-konservasi-energi", ket: "Dibuka juga di LSP ESDM, Energi Nasional, Energi Nusantara, Energi Mandiri" }
        ] } },
      { id: 'L4', jenjang: 'E',
        sertifikasi: { siap: 'A', cocok: 'selaras', skema: [
          { pintu: 'B', nama: "Auditor Energi Bangunan Gedung", sid: '58692', unit: 7, lsp: "hake-himpunan-ahli-konservasi-energi" },
          { pintu: 'B', nama: "Auditor Energi Industri Sistem Kelistrikan", sid: '13520', unit: 7, lsp: "hake-himpunan-ahli-konservasi-energi" },
          { pintu: 'B', nama: "Auditor Energi Industri Termal Mekanikal", sid: '13523', unit: 7, lsp: "hake-himpunan-ahli-konservasi-energi" }
        ] } },
      { id: 'L5', jenjang: 'A',
        sertifikasi: { siap: 'A', cocok: 'selaras', skema: [
          { pintu: 'B', nama: "Verifikator / Analis Pengukuran dan Verifikasi Kinerja Energi", sid: '77018', unit: 8, lsp: "energi-dan-sumber-daya-mineral-esdm", ket: "Dibuka juga di LSP Energi Nasional dan Energi Nusantara" }
        ] } }
    ] },
    // Automation Academy
    S16: { rumpun: 'D',
      dasar: ['1.02', '1.03', '1.06', '2.17', '2.18', '2.19', '3Q.01', '3Q.03'],
      acuan: "SKKNI 631/2016 Otomasi Industri (45 unit); SKKNI 142/2018 Teknik Mekatronika (PLC, HMI, DCS)",
      peran: [
      { id: 'P1', nama: "Teknisi Otomasi", jenjang: 'P', proyek: "Program PLC + HMI konveyor sederhana",
        lab: ["wiring-s16","wlab-plc-io","wlab-mcc-plc","digital"],
        unit: [
          { nama: "Memasang sensor dan aktuator", modul: ["3Q.09","3Q.10","3Q.11"] },
          { nama: "Mewiring panel PLC", modul: ["3Q.04","3Q.07","3Q.17"] },
          { nama: "Memprogram PLC dasar (ladder)", modul: ["3Q.06","3Q.08"] },
          { nama: "Membuat tampilan HMI dasar", modul: ["3Q.13"] },
          { nama: "Mencari gangguan I/O", modul: ["4Q.04"] },
          { nama: "Mengkalibrasi instrumen", modul: ["3Q.15"] }
        ],
        sertifikasi: { siap: 'A', cocok: 'selaras', skema: [
          { pintu: 'B', nama: "Instalasi PLC (Programmable Logic Controller)", sid: '44179', unit: 9, lsp: "lsp-elektroteknika" },
          { pintu: 'B', nama: "Pengoperasian PLC dan Sistem SCADA", sid: '79663', unit: 4, lsp: "otomasi-industri-indonesia" },
          { pintu: 'B', nama: "Teknisi Pemrograman PLC", sid: '73767', unit: 3, lsp: "otomasi-mekatronika-indonesia" },
          { pintu: 'B', nama: "KKNI Level 2 Bidang Otomasi Industri", sid: '79668', unit: 13, lsp: "otomasi-industri-indonesia" },
          { pintu: 'B', nama: "KKNI Level 3 Bidang Otomasi Industri", sid: '79669', unit: 14, lsp: "otomasi-industri-indonesia" }
        ] } },
      { id: 'P2', nama: "Engineer Kontrol dan Otomasi", jenjang: 'E', proyek: "Sistem kontrol stasiun pompa: PLC, HMI, SAT",
        lab: ["pid-tuning","control"],
        unit: [
          { nama: "Menyusun program PLC terstruktur (FBD, ST)", modul: ["3Q.05","4Q.01","4Q.03"] },
          { nama: "Menala kontrol PID", modul: ["4Q.02","4Q.13"] },
          { nama: "Membangun SCADA dan historian", modul: ["4Q.05","4Q.06"] },
          { nama: "Memasang jaringan industri (Modbus, Profinet, OPC UA)", modul: ["4Q.08","4Q.09"] },
          { nama: "Menyusun dokumen kontrol (P&ID, cause and effect)", modul: ["3Q.16"] },
          { nama: "Mengamankan sistem OT (IEC 62443)", modul: ["5Q.10","5Q.11"] },
          { nama: "Menjalankan FAT dan SAT", modul: ["4Q.14","5Q.13"] }
        ],
        sertifikasi: { siap: 'A', cocok: 'selaras', skema: [
          { pintu: 'B', nama: "Pemrograman PLC SCADA", sid: '44180', unit: 8, lsp: "lsp-elektroteknika" },
          { pintu: 'B', nama: "Teknisi Senior Pemograman PLC dan HMI", sid: '73769', unit: 4, lsp: "otomasi-mekatronika-indonesia" },
          { pintu: 'B', nama: "Perancangan Sistem SCADA", sid: '79649', unit: 5, lsp: "otomasi-industri-indonesia" },
          { pintu: 'B', nama: "Komisioning Sistem Otomasi", sid: '79660', unit: 4, lsp: "otomasi-industri-indonesia" },
          { pintu: 'B', nama: "Teknisi Otomasi Industri (Jenjang Kualifikasi 4)", sid: '72916', unit: 11, lsp: "lsp-elektroteknika" }
        ] } },
      { id: 'P3', nama: "Ahli Sistem Kontrol", jenjang: 'A', proyek: "Kajian SIL satu fungsi keselamatan",
        lab: ["control"],
        unit: [
          { nama: "Merancang arsitektur DCS", modul: ["5Q.01","5Q.02","5Q.03"] },
          { nama: "Menerapkan SIS (IEC 61511)", modul: ["6Q.07","6Q.08","6Q.09"] },
          { nama: "Membangun IIoT dan digital twin", modul: ["5Q.07","5Q.08","5Q.09"] }
        ],
        sertifikasi: { siap: 'A', cocok: 'selaras', skema: [
          { pintu: 'B', nama: "Enjinering Otomasi", sid: '44181', unit: 9, lsp: "lsp-elektroteknika" },
          { pintu: 'B', nama: "Engineer Otomasi Industri (Jenjang Kualifikasi 6)", sid: '72918', unit: 16, lsp: "lsp-elektroteknika" },
          { pintu: 'B', nama: "Teknisi Senior DCS (Distributed Control System)", sid: '73771', unit: 4, lsp: "otomasi-mekatronika-indonesia" },
          { pintu: 'B', nama: "Engineer Perancangan Sistem SCADA", sid: '73765', unit: 12, lsp: "otomasi-mekatronika-indonesia" }
        ] } }
    ] },
    // Energy Data Science Academy
    S5: { rumpun: 'D',
      dasar: ['1.04', '2.13', '2.15', '2.16', '3T.03', '3E.02', '3E.03', '3E.04'],
      acuan: "SKKNI 299/2020 Kecerdasan Artifisial subbidang Data Science (21 unit); SKKNI 200/2021 Data Analitik (14 unit)",
      peran: [
      { id: 'P1', nama: "Analis Data Energi", jenjang: 'E', proyek: "Model prakiraan beban harian + dashboard",
        lab: ["regression-trend","anomaly-zscore","wlab-smart-metering","dsp"],
        unit: [
          { nama: "Mengolah data energi dengan Python dan pandas", modul: ["3E.02","4E.01"] },
          { nama: "Membersihkan data meter dan SCADA", modul: ["3E.06","3E.07"] },
          { nama: "Membuat visualisasi dan dashboard", modul: ["3E.05","3E.15"] },
          { nama: "Membuat baseline dengan statistik dan regresi", modul: ["3E.04","4E.04"] },
          { nama: "Memprakirakan beban (deret waktu)", modul: ["4E.02","4E.03"] },
          { nama: "Mendeteksi anomali konsumsi", modul: ["5E.04"] }
        ],
        sertifikasi: { siap: 'C', cocok: 'sebagian', skema: [
          { pintu: 'B', nama: "Skema analis data berbasis SKKNI Data Analitik", ket: "SKKNI-nya ada (200/2021); LSP terbuka yang menguji skema ini belum kami temukan." }
        ] } },
      { id: 'P2', nama: "Data Scientist Energi", jenjang: 'E', proyek: "Model prakiraan PLTS + evaluasi akurasi",
        lab: ["ed-uc-s5","regression-trend"],
        unit: [
          { nama: "Memprakirakan beban dan produksi PLTS dengan ML", modul: ["4E.09","5E.02","5E.03"] },
          { nama: "Mengoptimasi dispatch (LP, MILP)", modul: ["5E.09","5E.10"] },
          { nama: "Memodelkan degradasi aset", modul: ["5E.06","5E.07","5E.08"] },
          { nama: "Membangun pipeline data IoT", modul: ["4E.15","4E.16"] },
          { nama: "Menjalankan MLOps sederhana", modul: ["5E.12","5E.13"] }
        ],
        sertifikasi: { siap: 'C', cocok: 'sebagian', skema: [
          { pintu: 'B', nama: "Ilmuwan Data Madya (Associate Data Scientist)", ket: "Tercatat di LSP kampus (untuk mahasiswanya). LSP Sains Data dan Kecerdasan Buatan Indonesia berlisensi aktif, tetapi daftar skemanya kosong di laman BNSP saat kami cek." }
        ] } },
      { id: 'P3', nama: "Lead Analitik Energi", jenjang: 'A', proyek: "Rencana program analitik",
        lab: ["world-electricity-s5"],
        unit: [
          { nama: "Menyusun strategi data utilitas", modul: ["6E.05","6E.07"] },
          { nama: "Menjaga tata kelola dan privasi data", modul: ["5E.16","6E.08"] },
          { nama: "Mengelola produk analitik", modul: ["5E.15","6E.06"] }
        ],
        sertifikasi: { siap: 'C', cocok: 'tiada', skema: [
          { pintu: 'X', nama: "Pemimpin analitik energi: belum ada skema nasional" }
        ] } }
    ] },
    // Sustainability & Carbon Academy
    S11: { rumpun: 'B',
      dasar: ['1.04', '3T.03', '3T.02', '4E.10', '3K.01'],
      acuan: "SKKNI 178/2024 Penilaian Daur Hidup (12 unit); 166/2016 Auditor Lingkungan Hidup; 293/2025 validasi dan verifikasi mitigasi sektor energi. Tidak ditemukan SKKNI inventarisasi GRK umum, perdagangan karbon, atau laporan keberlanjutan",
      peran: [
      { id: 'P1', nama: "Analis Emisi GRK", jenjang: 'E', proyek: "Inventarisasi GRK satu pabrik",
        lab: ["karbon-aksi","world-electricity-s11"],
        unit: [
          { nama: "Menerapkan prinsip GHG Protocol", modul: ["3K.02","3K.03"] },
          { nama: "Menginventarisasi Scope 1 dan 2", modul: ["3K.04","3K.18"] },
          { nama: "Menghitung Scope 3", modul: ["5K.06"] },
          { nama: "Membangun kalkulator emisi", modul: ["3K.15"] },
          { nama: "Menyusun laporan dan menyiapkan verifikasi (ISO 14064)", modul: ["4K.05"] }
        ],
        sertifikasi: { siap: 'C', cocok: 'tiada', skema: [
          { pintu: 'X', nama: "Inventarisasi GRK organisasi: belum ada skema perorangan nasional" },
          { pintu: 'I', nama: "ISO 14064: verifikasi dilakukan lembaga validasi dan verifikasi terakreditasi KAN, bukan sertifikat perorangan BNSP", ket: "Dari sumber sekunder, belum kami verifikasi." }
        ] } },
      { id: 'P2', nama: "Spesialis Karbon dan ESG", jenjang: 'E', proyek: "Rencana dekarbonisasi + estimasi kredit",
        lab: ["karbon-aksi"],
        unit: [
          { nama: "Menetapkan target dan jalur dekarbonisasi", modul: ["3K.11","4K.06","4K.12"] },
          { nama: "Menyusun proyek dan kredit karbon", modul: ["4K.03","4K.04","5K.13"] },
          { nama: "Memahami Nilai Ekonomi Karbon nasional", modul: ["4K.02"] },
          { nama: "Menyusun laporan keberlanjutan", modul: ["3K.10","3K.17","4K.11"] },
          { nama: "Menjalankan LCA dasar (ISO 14040/44)", modul: ["3K.07","5K.01"] }
        ],
        sertifikasi: { siap: 'A', cocok: 'sebagian', skema: [
          { pintu: 'B', nama: "Klaster Penilaian Daur Hidup (LCA)", sid: '53473', unit: 9, lsp: "lingkungan-hidup-inkalindo", ket: "Modul LCA di sini baru dua; pembekalannya belum penuh." },
          { pintu: 'B', nama: "Validator dan verifikator aksi mitigasi sektor energi", ket: "SKKNI-nya sudah ada (293/2025); LSP yang membuka skemanya belum kami temukan." }
        ] } },
      { id: 'P3', nama: "Manajer Keberlanjutan", jenjang: 'A', proyek: "Strategi net zero 2030–2050",
        lab: ["karbon-aksi"],
        unit: [
          { nama: "Menyusun strategi net zero perusahaan", modul: ["4K.16","5K.04","6K.02"] },
          { nama: "Mengelola risiko transisi dan CBAM", modul: ["4K.07","6K.04"] },
          { nama: "Memimpin pelaporan sesuai IFRS S1/S2", modul: ["5K.11","6K.03"] }
        ],
        sertifikasi: { siap: 'C', cocok: 'tiada', skema: [
          { pintu: 'X', nama: "Laporan keberlanjutan dan strategi net zero: belum ada skema nasional" },
          { pintu: 'I', nama: "Sertifikat non-BNSP (misalnya CSRS dari NCCR)", ket: "Dari sumber sekunder, belum kami verifikasi." }
        ] } },
      { id: 'P4', nama: "Auditor dan Pengendali Lingkungan", jenjang: 'E', proyek: "Laporan audit lingkungan satu fasilitas dengan rencana pemantauan emisi",
        lab: [],
        unit: [
          { nama: "Memetakan regulasi lingkungan dan PROPER", modul: ["3K.05"] },
          { nama: "Merencanakan dan melaksanakan audit lingkungan", modul: ["3K.08"] },
          { nama: "Menerapkan sistem manajemen lingkungan ISO 14001", modul: ["3K.09"] },
          { nama: "Mengelola limbah B3 dan non-B3", modul: ["3K.13"] },
          { nama: "Memantau emisi cerobong dan baku mutu udara", modul: ["3K.14"] }
        ],
        sertifikasi: { siap: 'A', cocok: 'sebagian', skema: [
          { pintu: 'B', nama: "Auditor Lingkungan Hidup", sid: '65012', unit: 6, lsp: "lingkungan-hidup-nasional" },
          { pintu: 'B', nama: "Penanggung Jawab Pengendalian Pencemaran Udara", sid: '79747', unit: 10, lsp: "lingkungan-hidup-indonesia" }
        ] } }
    ] },
    // Energy Modeller Academy: prakiraan beban, model hibrida pulau, skenario energi
    S17: { rumpun: 'D',
      dasar: ['1.04', '2.13', '3E.04', '4E.02', '4E.03', '4E.10', '3T.09', '3T.10', '3T.07'],
      acuan: "Tidak ada SKKNI pemodelan sistem energi yang kami temukan. Metode mengacu pada praktik umum perencanaan (tren, ekonometrik, end-use, model akuntansi dan optimasi)",
      peran: [
      { id: 'P1', nama: "Analis Prakiraan Beban", jenjang: 'P', proyek: "Prakiraan beban 10 tahun tiga skenario untuk satu sistem pulau, lengkap dengan uji balik, neraca daya, dan profil per jam",
        lab: ["prakiraan-beban"],
        unit: [
          { nama: "Membaca besaran beban dan menyiapkan data", modul: ["3R.01","3R.02"] },
          { nama: "Memprakirakan dengan tren, ekonometrik, dan end-use", modul: ["3R.03","3R.04","3R.05"] },
          { nama: "Menyusun profil beban per jam", modul: ["3R.06"] },
          { nama: "Menyusun skenario, menguji balik, dan menyerahkan hasil", modul: ["3R.07","3R.08"] }
        ],
        sertifikasi: { siap: 'C', cocok: 'tiada', skema: [
          { pintu: 'X', nama: "Analis prakiraan beban: belum ada skema nasional" }
        ] } },
      { id: 'P2', nama: "Pemodel Sistem Hibrida Pulau", jenjang: 'E', proyek: "Studi dedieselisasi pulau: ukuran PLTS dan baterai dengan LCOE, porsi energi terbarukan, dan uji sensitivitas",
        lab: ["pv-bess"],
        unit: [
          { nama: "Memetakan sistem hibrida dan sumber daya surya", modul: ["4R.01","4R.02"] },
          { nama: "Memodelkan PLTD dan baterai", modul: ["4R.03"] },
          { nama: "Mensimulasikan operasi per jam", modul: ["4R.04"] },
          { nama: "Menghitung keekonomian dan ukuran optimum", modul: ["4R.05"] }
        ],
        sertifikasi: { siap: 'C', cocok: 'tiada', skema: [
          { pintu: 'X', nama: "Pemodel sistem hibrida: belum ada skema nasional" }
        ] } },
      { id: 'P3', nama: "Perencana Sistem Energi", jenjang: 'A', proyek: "Studi skenario energi jangka panjang satu wilayah: neraca energi, skenario permintaan-pasokan, dan laporan asumsi yang transparan",
        lab: ["ed-uc-s5"],
        unit: [
          { nama: "Menyusun neraca energi dan model akuntansi skenario", modul: ["5R.01","5R.02"] },
          { nama: "Mengoptimasi perluasan kapasitas dan menyimulasikan operasi", modul: ["5R.03","5R.04"] },
          { nama: "Menyusun dan mengomunikasikan studi skenario", modul: ["5R.05"] }
        ],
        sertifikasi: { siap: 'C', cocok: 'tiada', skema: [
          { pintu: 'X', nama: "Perencana sistem energi: belum ada skema nasional" }
        ] } }
    ] },
    // Energy Policy Academy
    S19: { rumpun: 'B',
      dasar: ['1.04', '2.13', '1.23', '3I.01', '3T.03', '3T.02', '4E.10'],
      acuan: "SKKNI 106/2018 Analis Kebijakan Publik (9 unit, pembina LAN). Skema BNSP untuk non-ASN tidak ditemukan",
      peran: [
      { id: 'P1', nama: "Analis Kebijakan Energi", jenjang: 'E', proyek: "Policy brief + model dampak tarif",
        lab: ["power-sys"],
        unit: [
          { nama: "Memetakan kerangka hukum dan kelembagaan energi", modul: ["3T.05","3T.08"] },
          { nama: "Menganalisis tarif dan subsidi listrik", modul: ["3T.11","3T.12"] },
          { nama: "Membaca RUKN dan RUPTL", modul: ["3T.07","4T.02"] },
          { nama: "Menjalankan analisis dampak regulasi", modul: ["3T.17","4T.13","5T.02"] },
          { nama: "Menghitung ekonomi energi (LCOE, elastisitas)", modul: ["3T.09","3T.10"] },
          { nama: "Memetakan transisi energi (JETP, NZE 2060)", modul: ["3T.13","3T.15","4T.12"] }
        ],
        sertifikasi: { siap: 'C', cocok: 'tiada', skema: [
          { pintu: 'X', nama: "Analis kebijakan energi: belum ada jalur sertifikasi terbuka" }
        ] } },
      { id: 'P2', nama: "Ahli Kebijakan dan Regulasi", jenjang: 'A', proyek: "Evaluasi satu program energi daerah",
        lab: [],
        unit: [
          { nama: "Merancang desain pasar dan skema pengadaan", modul: ["4T.05","4T.07","5T.05"] },
          { nama: "Menyusun kebijakan harga EBT", modul: ["3T.14","4T.06","5T.01"] },
          { nama: "Menulis policy brief dan advokasi", modul: ["3T.18","5T.13","6T.09"] },
          { nama: "Mengevaluasi program", modul: ["5T.11","5T.12"] },
          { nama: "Menilai pembiayaan hijau dan risiko iklim", modul: ["6T.11"] }
        ],
        sertifikasi: { siap: 'C', cocok: 'tiada', skema: [
          { pintu: 'X', nama: "Ahli kebijakan dan regulasi: belum ada jalur sertifikasi terbuka" }
        ] } }
    ] },
    // Technical Sales Academy
    S9: { rumpun: 'B',
      dasar: ['1.02', '1.04', '1.16', '1.18', '2.04', '2.10', '2.14', '3I.01'],
      acuan: "SKKNI 124/2022 Bidang Pemasaran (50 unit; penjualan unit 031 sampai 050); SKKNI 70/2016 Pengadaan Barang/Jasa",
      peran: [
      { id: 'P1', nama: "Sales Engineer", jenjang: 'P', proyek: "Paket penawaran untuk satu proyek panel atau PLTS",
        lab: ["boq-panel","wlab-panel-mdp","cs-iec-60364","cable-pulling"],
        unit: [
          { nama: "Memahami produk dan aplikasinya", modul: ["3I.02","3I.09"] },
          { nama: "Menggali kebutuhan dan spesifikasi klien", modul: ["3I.03","3I.06","4I.01"] },
          { nama: "Menghitung solusi dan kapasitas sederhana", modul: ["4I.02"] },
          { nama: "Menyusun penawaran teknis dan komersial", modul: ["3I.05","3I.12"] },
          { nama: "Melakukan presentasi dan demo", modul: ["3I.07"] },
          { nama: "Bernegosiasi dan menutup penjualan", modul: ["3I.08","3I.18"] },
          { nama: "Mengelola CRM dan pipeline", modul: ["3I.11"] }
        ],
        sertifikasi: { siap: 'A', cocok: 'selaras', skema: [
          { pintu: 'B', nama: "Penata Penjualan (Sales Executive)", sid: '75115', unit: 7, lsp: "pemasaran" },
          { pintu: 'B', nama: "Tenaga Pemasar Operasional Penjualan", sid: '58125', unit: 6, lsp: "manajemen-bisnis-pemasaran" }
        ] } },
      { id: 'P2', nama: "Key Account dan Bid Manager", jenjang: 'E', proyek: "Dokumen tender lengkap (teknis, komersial, TKDN)",
        lab: ["boq-panel"],
        unit: [
          { nama: "Mengikuti tender dan e-procurement", modul: ["3I.04","4I.04","4I.16"] },
          { nama: "Memenuhi syarat TKDN", modul: ["3I.10"] },
          { nama: "Menjual berbasis nilai dan TCO", modul: ["4I.03","5I.07"] },
          { nama: "Mengelola kontrak dan termin", modul: ["4I.06","5I.08"] },
          { nama: "Mengelola key account", modul: ["4I.05","5I.01"] }
        ],
        sertifikasi: { siap: 'A', cocok: 'sebagian', skema: [
          { pintu: 'B', nama: "Manajer Relasi Penjualan (Relationship Manager)", sid: '75137', unit: 8, lsp: "pemasaran" },
          { pintu: 'B', nama: "Pelaksanaan Dasar Pengadaan Barang/Jasa (Certified Procurement Officer)", sid: '28702', unit: 6, lsp: "pengadaan-indonesia", ket: "Skema ini dari sisi pembeli; modul tender di sini dari sisi penyedia, jadi hanya beririsan." },
          { pintu: 'B', nama: "Pelaksanaan Manajemen Kontrak (Certified Contract Management Specialist)", sid: '28695', unit: 15, lsp: "pengadaan-indonesia" }
        ] } },
      { id: 'P3', nama: "Kepala Penjualan Teknis", jenjang: 'A', proyek: "Rencana penjualan tahunan",
        lab: [],
        unit: [
          { nama: "Menyusun strategi channel", modul: ["3I.13","4I.08","5I.03"] },
          { nama: "Memprakirakan penjualan", modul: ["4I.11"] },
          { nama: "Membina tim sales", modul: ["4I.12","5I.14","6I.10"] }
        ],
        sertifikasi: { siap: 'A', cocok: 'selaras', skema: [
          { pintu: 'B', nama: "Manajer Penjualan (Sales Manager)", sid: '75132', unit: 10, lsp: "pemasaran" },
          { pintu: 'B', nama: "Tenaga Pemasar Stratejik Penjualan", sid: '58128', unit: 5, lsp: "manajemen-bisnis-pemasaran" }
        ] } }
    ] },
    // ISO Management Academy
    S24: { rumpun: 'B', asli: true,
      acuan: "Tidak ada SKKNI auditor atau lead auditor ISO 9001, 14001, 45001, 50001. Lead auditor ISO lewat skema internasional (CQI/IRCA, Exemplar Global) dengan kursus dari penyedia terdaftar",
      peran: [
      { id: 'L3', jenjang: 'E',
        sertifikasi: { siap: 'A', cocok: 'selaras', skema: [
          { pintu: 'B', nama: "Manajer Energi", sid: '73055', unit: 9, lsp: "hake-himpunan-ahli-konservasi-energi", ket: "Sembilan unit skema ini mengikuti struktur klausul ISO 50001." },
          { pintu: 'I', nama: "Lead auditor ISO 50001", ket: "Wajib kursus dari penyedia terdaftar; tidak bisa langsung uji dari Electra." }
        ] } },
      { id: 'L4', jenjang: 'E',
        sertifikasi: { siap: 'B', cocok: 'sebagian', skema: [
          { pintu: 'I', nama: "Lead auditor ISO 14001 / 45001 / 55001", ket: "Wajib kursus dari penyedia terdaftar." },
          { pintu: 'B', nama: "Auditor SMK3", sid: '76900', unit: 4, lsp: "k3-mandiri" },
          { pintu: 'B', nama: "Auditor Lingkungan Hidup", sid: '65012', unit: 6, lsp: "lingkungan-hidup-nasional" },
          { pintu: 'K', nama: "Auditor SMK3 yang ditunjuk Kemnaker", ket: "Permenaker 26/2014; ada syarat pendidikan dan pengalaman K3" }
        ] } },
      { id: 'L5', jenjang: 'A',
        sertifikasi: { siap: 'A', cocok: 'sebagian', skema: [
          { pintu: 'B', nama: "Auditor Energi Industri Termal Mekanikal", sid: '13523', unit: 7, lsp: "hake-himpunan-ahli-konservasi-energi", ket: "Modul asesmen udara tekan, pompa, motor, dan uap di paket ini memperkuat skema tersebut." }
        ] } },
      { id: 'L6', jenjang: 'A',
        sertifikasi: { siap: 'C', cocok: 'tiada', skema: [
          { pintu: 'X', nama: "Inventarisasi GRK dan netralitas karbon: belum ada skema perorangan nasional" },
          { pintu: 'I', nama: "ISO 14064, 14068, 46001", ket: "Verifikasi dilakukan lembaga terakreditasi, bukan sertifikat perorangan BNSP." }
        ] } }
    ] }
  }
};
