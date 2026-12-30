/* Detail program per Academy untuk halaman "Detail program" di layar peran.
   situasi: situasi kerja yang dihadapi peserta. jawaban: jawaban singkat.
   acuanDetail: regulasi/standar yang dipakai modul (nama dan nomor diambil
   dari judul modul dan teks acuan kurikulum). contoh: contoh hitung kecil
   dengan angka contoh, bukan data proyek; cek = rumus pemeriksa untuk tes.
   hasil: hasil kerja per peran. terkait: Academy lain yang berkaitan.
   Dimuat saat halaman detail dibuka (academy-journey.js esaMuatProgram). */
window.ESA_PROGRAM = {
 "S1": {
  "situasi": [
   "Instalasi baru gagal uji SLO karena tahanan isolasi rendah dan kamu harus menemukan sirkuit penyebabnya.",
   "MCB di panel rumah sering trip saat AC dan pemanas air menyala bersamaan, dan pemilik minta penjelasan.",
   "Kamu diminta menyusun SLD dan jadwal panel gedung kantor dari gambar arsitek yang belum memuat data beban."
  ],
  "jawaban": "Pekerjaan instalasi bangunan mencakup membaca gambar, menghitung beban, memilih penghantar dan pengaman, memasang, lalu menguji sebelum instalasi diberi tegangan. Pelatihan ini melatih urutan itu dari rumah tinggal sampai gedung bertingkat, dengan lembar hitung dan lembar uji yang bisa kamu pakai ulang.",
  "acuanDetail": [
   "SKKNI 304/2019 Instalasi Pemanfaatan Tenaga Listrik: unit kompetensi pemasangan dan pengujian instalasi",
   "PUIL: pemeriksaan kesesuaian instalasi bangunan sebelum uji SLO",
   "IEC 60364: instalasi listrik tegangan rendah, proteksi dan pemilihan peralatan",
   "NEC/NFPA 70 dan IEEE Color Book Series: pembanding untuk desain sistem tenaga bangunan",
   "BS 7671: pembanding aturan pengawatan dalam perbandingan standar global"
  ],
  "contoh": {
   "judul": "Susut tegangan sirkuit cabang 1 fasa",
   "soal": "Sirkuit cabang 230 V memakai kabel tembaga 2,5 mm² sepanjang 25 m dari panel ke beban 16 A. Berapa persen susut tegangannya? Anggap beban resistif dan reaktansi kabel diabaikan.",
   "langkah": [
    "Rumus 1 fasa: ΔV = 2 × L × I × ρ / A. Faktor 2 untuk kawat fasa dan netral, ρ tembaga = 0,0175 Ω·mm²/m.",
    "ΔV = 2 × 25 × 16 × 0,0175 / 2,5 = 5,6 V.",
    "Persentase = 5,6 / 230 × 100% = 2,43%."
   ],
   "hasil": "Susut tegangan ≈ 2,43%. Bandingkan dengan batas susut tegangan yang dipakai di desainmu sebelum menetapkan ukuran kabel.",
   "cek": {
    "rumus": "2*25*16*0.0175/2.5/230*100",
    "nilai": 2.43
   }
  },
  "faq": [
   {
    "q": "Apakah perlu pengalaman memasang instalasi sebelum mulai?",
    "a": "Tidak wajib. Peran Teknisi dimulai dari membaca gambar dan SLD serta hitungan beban dasar. Kalau kamu sudah biasa di lapangan, bagian itu bisa dibaca cepat lalu lanjut ke pengujian dan penyusunan as-built."
   },
   {
    "q": "Apa beda peran Teknisi Instalasi dan Perancang Instalasi?",
    "a": "Teknisi memasang dan menguji instalasi sesuai gambar. Perancang menyusun gambar itu: perhitungan beban dan faktor kebutuhan, SLD, pemilihan pengaman yang selektif, hubung singkat, dan susut tegangan untuk gedung bertingkat."
   }
  ],
  "terkait": [
   "S8",
   "S10",
   "S20"
  ],
  "hasil": {
   "P1": [
    "Lembar perhitungan beban dan pemilihan penghantar untuk satu rumah 2 lantai",
    "Gambar SLD dan rencana tata letak PHB rumah tinggal",
    "Lembar uji isolasi, kontinuitas, RCD dan impedansi loop",
    "Berkas as-built dan daftar periksa persiapan uji SLO"
   ],
   "P2": [
    "Perhitungan beban dengan faktor kebutuhan untuk gedung kantor 5 lantai",
    "SLD dan jadwal panel LVMDP serta SDP",
    "Lembar hitung hubung singkat, susut tegangan dan pemilihan pengaman yang selektif",
    "Perhitungan pencahayaan berdasarkan lux dan kapasitas genset, ATS serta UPS"
   ],
   "P3": [
    "Lembar tinjauan desain dengan catatan persetujuan atau revisi",
    "Inspection and test plan (ITP) dan checklist QA/QC pemasangan",
    "Punch list dan berita acara komisioning panel serta sistem darurat",
    "Log RFI, perubahan desain dan analisis kegagalan sebelum serah terima"
   ]
  }
 },
 "S2": {
  "situasi": [
   "Motor pompa 75 kW trip berulang saat start DOL dan lini produksi berhenti setiap pagi.",
   "Tagihan listrik pabrik memuat biaya kelebihan kVARh karena faktor daya turun setelah mesin baru dipasang.",
   "Termografi menunjukkan titik panas di terminal MCC dan kamu harus memutuskan perlu padam sekarang atau tidak."
  ],
  "jawaban": "Kelistrikan industri menjaga motor, panel, dan distribusi daya pabrik tetap berjalan dengan gangguan seminimal mungkin. Pelatihan ini membangun kemampuan membaca diagram kontrol, mencari gangguan, memperbaiki faktor daya dan harmonisa, memprogram PLC dasar, sampai menyusun rencana pemeliharaan berbasis keandalan.",
  "acuanDetail": [
   "SKKNI 304/2019: unit kompetensi motor dan kontrol motor",
   "SKKNI 259/2025 Teknik Listrik Migas: unit switchboard dan trafo",
   "IEEE 519: pengukuran THD dan batas harmonisa",
   "IEEE 1584 dan NFPA 70E: perhitungan arc flash dan pemilihan APD",
   "ATEX/IECEx: klasifikasi area berbahaya dan peralatan Ex",
   "ISO 55001: manajemen aset dan analisis biaya siklus hidup"
  ],
  "contoh": {
   "judul": "Kebutuhan kapasitor bank untuk perbaikan faktor daya",
   "soal": "Beban pabrik 400 kW dengan faktor daya 0,75. Faktor daya ingin dinaikkan menjadi 0,95. Berapa kVAR kapasitor yang dibutuhkan?",
   "langkah": [
    "tan φ1 = tan(arccos 0,75) = 0,882 dan tan φ2 = tan(arccos 0,95) = 0,329.",
    "Qc = P × (tan φ1 − tan φ2) = 400 × (0,882 − 0,329) = 400 × 0,553.",
    "Qc ≈ 221 kVAR."
   ],
   "hasil": "Kebutuhan kapasitor ≈ 221 kVAR. Periksa THD lebih dulu sebelum memilih kapasitor biasa atau filter harmonisa.",
   "cek": {
    "rumus": "400*(Math.sqrt(1-0.75*0.75)/0.75-Math.sqrt(1-0.95*0.95)/0.95)",
    "nilai": 221
   }
  },
  "faq": [
   {
    "q": "Apakah materi PLC cocok untuk yang belum pernah memprogram?",
    "a": "Ya. Peran Teknisi Otomasi dimulai dari wiring I/O dan logika ladder dasar seperti start-stop motor dan interlock, lalu naik ke HMI dan SCADA sederhana. Pahami rangkaian kontrol motor konvensional lebih dulu agar logikanya mudah diikuti."
   },
   {
    "q": "Apa hubungan harmonisa dengan kapasitor bank?",
    "a": "VSD dan penyearah menghasilkan harmonisa. Kapasitor bank yang dipasang tanpa memeriksa harmonisa bisa beresonansi lalu cepat rusak. Di pelatihan ini kamu mengukur THD dulu, lalu memilih kapasitor biasa atau filter harmonisa."
   }
  ],
  "terkait": [
   "S16",
   "S6",
   "S8"
  ],
  "hasil": {
   "P1": [
    "Diagnosis tertulis 5 gangguan MCC dengan penyebab dan tindakan perbaikan",
    "Checklist pemeliharaan preventif panel dan MCC",
    "Catatan parameter VSD untuk satu motor beserta hasil uji jalan",
    "Laporan termografi panel dengan klasifikasi temuan"
   ],
   "P2": [
    "Neraca daya pabrik per panel dan per lini produksi",
    "Perhitungan kapasitor bank atau filter harmonisa berdasarkan data THD",
    "Kurva koordinasi proteksi motor dan feeder untuk satu lini produksi",
    "Analisis akar masalah gangguan berulang dan usulan efisiensi motor"
   ],
   "P3": [
    "Rencana keandalan listrik tahunan dengan prioritas aset",
    "Strategi pemeliharaan prediktif per kelas peralatan",
    "Register aset dan analisis biaya siklus hidup mengacu ISO 55001",
    "Lembar penilaian risiko dari audit kelistrikan pabrik"
   ],
   "P4": [
    "Panel kontrol motor berbasis PLC dengan daftar I/O dan gambar wiring",
    "Program ladder start-stop, interlock dan alarm yang sudah diuji",
    "Tampilan HMI dan SCADA sederhana untuk status dan alarm motor",
    "Konfigurasi historian untuk mencatat data operasi motor"
   ]
  }
 },
 "S3": {
  "situasi": [
   "Penyulang 20 kV trip berkali-kali saat hujan dan kamu harus menemukan seksi yang gangguannya berulang.",
   "Trafo gardu distribusi berbeban di atas 90% pada jam puncak, sementara permohonan pasang baru terus masuk.",
   "Susut di satu penyulang naik dan kamu perlu memisahkan susut teknis dari pencurian listrik."
  ],
  "jawaban": "Pekerjaan distribusi menyalurkan listrik dari gardu induk ke pelanggan lewat jaringan 20 kV dan tegangan rendah, sambil menjaga gangguan dan susut tetap rendah. Pelatihan ini melatih pemeliharaan jaringan dan gardu, analisis aliran daya dan susut, koordinasi proteksi penyulang, serta perhitungan SAIDI dan SAIFI.",
  "acuanDetail": [
   "SKKNI 306/2019 Distribusi Tenaga Listrik: unit kompetensi jaringan distribusi",
   "SKKNI 178/2019: pekerjaan dalam keadaan bertegangan tegangan menengah",
   "SPLN: konfigurasi, komponen dan konstruksi jaringan SUTM/SKTM 20 kV",
   "Permen ESDM terkait P2TL: dasar hukum dan prosedur pemeriksaan",
   "DNP3, IEC 61850 dan IEC 60870-5-104: protokol komunikasi SCADA distribusi",
   "DLMS/COSEM: komunikasi data smart meter dan AMI"
  ],
  "contoh": {
   "judul": "Menghitung SAIDI dan SAIFI satu penyulang",
   "soal": "Penyulang melayani 4.000 pelanggan. Dalam setahun ada 3 gangguan: 2.000 pelanggan padam 2 jam, 1.200 pelanggan padam 1,5 jam, dan 800 pelanggan padam 3 jam. Hitung SAIDI dan SAIFI.",
   "langkah": [
    "Total pelanggan padam = 2.000 + 1.200 + 800 = 4.000, jadi SAIFI = 4.000 / 4.000 = 1,0 kali/pelanggan/tahun.",
    "Pelanggan-jam padam = 2.000 × 2 + 1.200 × 1,5 + 800 × 3 = 4.000 + 1.800 + 2.400 = 8.200.",
    "SAIDI = 8.200 / 4.000 = 2,05 jam/pelanggan/tahun."
   ],
   "hasil": "SAIDI = 2,05 jam/pelanggan/tahun, dengan SAIFI 1,0 kali/pelanggan/tahun.",
   "cek": {
    "rumus": "(2000*2+1200*1.5+800*3)/4000",
    "nilai": 2.05
   }
  },
  "faq": [
   {
    "q": "Apakah materi ini hanya untuk pegawai utilitas?",
    "a": "Tidak. Kontraktor jaringan, konsultan perencanaan, dan pengelola kawasan industri yang punya jaringan 20 kV sendiri memakai keterampilan yang sama: membaca SLD jaringan, memelihara gardu, mengatur proteksi, dan menghitung keandalan."
   },
   {
    "q": "Apakah pelatihan ini mengajarkan pekerjaan dalam keadaan bertegangan?",
    "a": "Kamu mempelajari prinsip dan prosedurnya sebagai pengetahuan. Pekerjaan bertegangan di lapangan tetap memerlukan latihan praktik langsung, peralatan khusus, dan otorisasi dari perusahaan sesuai aturan yang berlaku."
   }
  ],
  "terkait": [
   "S4",
   "S10",
   "S20"
  ],
  "hasil": {
   "P1": [
    "Rencana pemeliharaan satu penyulang dengan jadwal dan daftar periksa",
    "Laporan gangguan berisi lokasi, penyebab, langkah manuver dan waktu pemulihan",
    "Checklist inspeksi gardu distribusi dan hasil pengukuran beban trafo",
    "Daftar periksa pemasangan APP dan sambungan pelanggan"
   ],
   "P2": [
    "Studi penurunan susut dan peningkatan keandalan satu penyulang 20 kV",
    "Prakiraan beban dan rencana uprating trafo gardu",
    "Setting koordinasi recloser, sectionalizer dan FCO",
    "Perhitungan SAIDI, SAIFI dan analisis dampak PLTS atap ke penyulang"
   ],
   "P3": [
    "Rencana investasi jaringan 5 tahun dengan urutan prioritas",
    "Skenario FDIR untuk pemulihan gangguan di SCADA/DMS",
    "Rencana penerapan smart grid dan AMI secara bertahap",
    "Kerangka KPI untuk memantau kinerja unit layanan"
   ]
  }
 },
 "S4": {
  "situasi": [
   "Relai distance trip zona 2 untuk gangguan di luar saluran dan kamu harus memeriksa setting dari rekaman DFR.",
   "Hasil DGA trafo tenaga menunjukkan kenaikan gas asetilen dan manajemen minta rekomendasi dalam seminggu.",
   "Manuver bay GI untuk pemeliharaan PMT harus disusun urutannya agar tidak ada PMS yang dibuka berbeban."
  ],
  "jawaban": "Transmisi menyalurkan daya dari pembangkit ke gardu induk lewat saluran tegangan tinggi dan ekstra tinggi, sehingga satu gangguan bisa berdampak ke wilayah luas. Pelatihan ini melatih operasi dan pemeliharaan peralatan GI, setting dan koordinasi relai, sampai penilaian kondisi aset dan perencanaan GI serta saluran baru.",
  "acuanDetail": [
   "SKKNI 305/2019 Transmisi Tenaga Listrik: unit kompetensi transmisi dan gardu induk",
   "SKKNI 226/2019: pekerjaan bertegangan tegangan tinggi dan ekstra tinggi",
   "IEC 61850: GOOSE, sampled values dan otomasi gardu induk",
   "Metode Duval, Rogers dan IEC: penafsiran hasil DGA trafo",
   "IEC 62351: keamanan siber komunikasi gardu induk",
   "Grid code: persyaratan penyambungan dan standar kinerja jaringan"
  ],
  "contoh": {
   "judul": "Jangkauan zona 1 relai distance dalam ohm sekunder",
   "soal": "Saluran 150 kV sepanjang 40 km punya impedansi urutan positif 0,40 Ω/km. CT 800/1 A dan PT 150.000/100 V. Zona 1 diatur 80% panjang saluran. Berapa setting zona 1 dalam ohm sekunder?",
   "langkah": [
    "Impedansi saluran = 40 km × 0,40 Ω/km = 16 Ω primer.",
    "Zona 1 = 80% × 16 Ω = 12,8 Ω primer.",
    "Rasio CT = 800, rasio PT = 150.000 / 100 = 1.500. Z sekunder = 12,8 × 800 / 1.500 = 6,83 Ω."
   ],
   "hasil": "Setting zona 1 ≈ 6,83 Ω sekunder (setara 12,8 Ω primer).",
   "cek": {
    "rumus": "0.8*40*0.4*800/1500",
    "nilai": 6.83
   }
  },
  "faq": [
   {
    "q": "Apakah perlu memahami komponen simetris sebelum masuk proteksi?",
    "a": "Sangat membantu. Setting relai distance dan relai gangguan tanah memakai impedansi urutan positif dan nol. Materi peran Engineer mengulang dasar ini lewat contoh hitung sebelum masuk ke setting zona."
   },
   {
    "q": "Apa yang dipelajari tentang gardu induk digital?",
    "a": "Kamu mempelajari arsitektur IEC 61850, pesan GOOSE dan sampled values, serta beda wiring konvensional dengan komunikasi digital di gardu. Fokusnya cara kerja dan pengujian, bukan konfigurasi satu merek relai tertentu."
   }
  ],
  "terkait": [
   "S3",
   "S20",
   "S7"
  ],
  "hasil": {
   "P1": [
    "Laporan pemeliharaan satu bay GI dengan hasil uji dan temuan",
    "Urutan manuver bay untuk pembebasan dan penormalan PMT",
    "Lembar hasil uji tahanan isolasi, tahanan kontak dan rasio CT",
    "Laporan inspeksi SUTT/SUTET dengan foto temuan dan prioritas tindak lanjut"
   ],
   "P2": [
    "Analisis gangguan dari rekaman DFR dengan kesimpulan kerja relai",
    "Usulan setting zona relai distance dan relai diferensial",
    "Lembar koordinasi relai antarbay dan antar-GI",
    "Catatan peninjauan skema IEC 61850 untuk satu bay"
   ],
   "P3": [
    "Rencana penggantian aset GI berdasarkan health index",
    "Penilaian kondisi trafo dari data DGA dan uji diagnostik",
    "Analisis biaya siklus hidup untuk opsi perbaikan atau penggantian",
    "Daftar periksa kepatuhan grid code untuk rencana GI dan saluran baru"
   ]
  }
 },
 "S5": {
  "situasi": [
   "Data meter per 15 menit dari ribuan pelanggan penuh nilai kosong dan lonjakan aneh, dan kamu harus membersihkannya dulu.",
   "Bagian operasi butuh prakiraan beban besok per jam, tetapi selama ini hanya memakai rata-rata minggu lalu.",
   "Konsumsi beberapa pelanggan tiba-tiba turun tajam, dan kamu diminta memilah mana yang wajar dan mana yang perlu diperiksa."
  ],
  "jawaban": "Data science energi mengolah data meter, SCADA, dan cuaca menjadi angka yang bisa dipakai untuk keputusan operasi dan perencanaan. Pelatihan ini melatih Python dan pandas, pembersihan data, visualisasi, regresi, prakiraan deret waktu, deteksi anomali, sampai machine learning dan optimasi dispatch.",
  "acuanDetail": [
   "SKKNI 299/2020 Kecerdasan Artifisial subbidang Data Science: 21 unit pengolahan data dan pemodelan",
   "SKKNI 200/2021 Data Analitik: 14 unit pengumpulan, analisis, dan penyajian data",
   "UU Pelindungan Data Pribadi (UU PDP): pelindungan data pribadi pelanggan dalam tata kelola data"
  ],
  "contoh": {
   "judul": "Mengukur akurasi prakiraan beban dengan MAPE",
   "soal": "Beban aktual empat jam berturut-turut 100, 120, 150, dan 125 MW. Prakiraan model 96, 126, 147, dan 120 MW. Berapa MAPE prakiraan ini? (angka contoh)",
   "langkah": [
    "Selisih absolut tiap jam: 4, 6, 3, dan 5 MW.",
    "Persentase galat: 4/100 = 4%, 6/120 = 5%, 3/150 = 2%, 5/125 = 4%.",
    "MAPE = rata-rata persentase galat = (4 + 5 + 2 + 4) / 4 = 3,75%."
   ],
   "hasil": "MAPE prakiraan 3,75%.",
   "cek": {
    "rumus": "(4/100+6/120+3/150+5/125)/4*100",
    "nilai": 3.75
   }
  },
  "faq": [
   {
    "q": "Apakah harus sudah bisa coding sebelum mulai?",
    "a": "Tidak harus mahir. Jalur ini dimulai dari Python, pandas, dan SQL dasar dengan data energi. Nyaman memakai spreadsheet dan terbiasa berpikir runtut akan membantu saat kamu mulai menulis kode."
   },
   {
    "q": "Kapan memakai statistik biasa dan kapan machine learning?",
    "a": "Mulailah dari model sederhana seperti regresi atau tren musiman karena mudah dijelaskan. Machine learning dipakai bila polanya rumit dan datanya cukup banyak, dan hasilnya harus mengalahkan model sederhana pada metrik yang sama, misalnya MAPE atau RMSE."
   }
  ],
  "terkait": [
   "S17",
   "S3",
   "S10"
  ],
  "hasil": {
   "P1": [
    "Notebook Python yang membersihkan data meter dan SCADA dari nilai kosong dan pencilan",
    "Dashboard konsumsi dan profil beban harian",
    "Model baseline regresi dan prakiraan beban harian dengan evaluasi galat",
    "Daftar anomali konsumsi berbasis z-score untuk ditindaklanjuti"
   ],
   "P2": [
    "Model prakiraan produksi PLTS dengan evaluasi akurasi (MAPE, RMSE)",
    "Model optimasi dispatch sederhana berbasis LP atau MILP",
    "Model degradasi aset untuk memperkirakan sisa umur",
    "Rancangan pipeline data IoT dan alur deployment model"
   ],
   "P3": [
    "Dokumen strategi data utilitas dengan prioritas use case",
    "Aturan tata kelola dan privasi data pelanggan",
    "Rencana program analitik: produk, tim, dan ukuran keberhasilan"
   ]
  }
 },
 "S6": {
  "situasi": [
   "Tagihan listrik pabrik naik tiap bulan padahal produksi tetap, dan kamu diminta menemukan sistem mana yang paling boros.",
   "Kompresor dan pompa menyala penuh sepanjang hari, tetapi belum ada data ukur yang bisa dipakai untuk menghitung peluang hemat.",
   "Manajemen meminta bukti berapa kWh yang benar-benar hemat setelah motor diganti dan VSD dipasang."
  ],
  "jawaban": "Audit energi berarti mengukur pemakaian energi, membandingkannya dengan acuan, lalu menghitung langkah hemat yang layak dikerjakan. Pelatihan ini melatih urutan kerjanya: merencanakan audit, mengukur sistem listrik dan termal, menganalisis tiap sistem, menyusun laporan, sampai membuktikan penghematan lewat pengukuran dan verifikasi.",
  "acuanDetail": [
   "SKKNI 33/2023 Manajer Energi: menyusun dan menjalankan sistem manajemen energi organisasi",
   "SKKNI 53/2018 Auditor Energi: rencana audit, pengumpulan data, survei lapangan, analisis, dan laporan",
   "SKKNI 223/2020 Pengukuran dan Verifikasi Kinerja Energi: baseline, rencana M&V, dan laporan hemat"
  ],
  "contoh": {
   "judul": "Perkiraan hemat energi fan dengan VSD (hukum fan)",
   "soal": "Sebuah fan 30 kW bekerja 6.000 jam per tahun pada kecepatan penuh. Setelah dipasang VSD, kecepatan 80% sudah cukup. Berapa perkiraan penghematan energi per tahun? (angka contoh)",
   "langkah": [
    "Hukum fan: daya sebanding dengan pangkat tiga kecepatan, P2 = P1 × (n2/n1)³.",
    "P2 = 30 kW × 0,8³ = 30 × 0,512 = 15,36 kW.",
    "Selisih daya = 30 − 15,36 = 14,64 kW.",
    "Hemat energi = 14,64 kW × 6.000 jam = 87.840 kWh per tahun."
   ],
   "hasil": "Sekitar 87.840 kWh per tahun, angka awal sebelum dikoreksi rugi VSD dan tekanan statis sistem.",
   "cek": {
    "rumus": "(30-30*Math.pow(0.8,3))*6000",
    "nilai": 87840
   }
  },
  "faq": [
   {
    "q": "Apakah perlu punya alat ukur sendiri untuk belajar audit energi?",
    "a": "Tidak harus. Materi menjelaskan fungsi power analyzer, alat ukur suhu, tekanan, kecepatan, dan aliran, lalu cara membaca datanya. Di lapangan, kamu tetap perlu alat yang terkalibrasi dan sesuai rencana pengukuran."
   },
   {
    "q": "Apa beda audit energi dengan pengukuran dan verifikasi (M&V)?",
    "a": "Audit energi mencari dan menghitung peluang hemat sebelum proyek dikerjakan. M&V dilakukan setelah proyek berjalan: menetapkan baseline, menyesuaikannya dengan variabel seperti produksi atau cuaca, lalu membuktikan berapa penghematan yang benar-benar terjadi."
   }
  ],
  "terkait": [
   "S24",
   "S2",
   "S11"
  ],
  "hasil": {
   "L3": [
    "Profil konteks organisasi dan batasan sistem manajemen energi",
    "Rencana energi: penggunaan energi signifikan, EnPI, baseline, dan sasaran",
    "Laporan evaluasi kinerja energi dengan daftar tindakan perbaikan",
    "Rencana peningkatan sistem manajemen energi untuk satu gedung atau pabrik"
   ],
   "L4": [
    "Rencana audit energi: lingkup, tim, jadwal, dan daftar alat ukur",
    "Rencana pengukuran dan lembar data untuk sistem listrik, termal, dan gedung",
    "Analisis per sistem (motor, pompa, fan, udara tekan, tata udara, boiler) dengan estimasi hemat",
    "Laporan audit energi mengikuti templat standar, dari ringkasan sampai lampiran"
   ],
   "L5": [
    "Rencana pendahuluan dan dokumen rencana M&V untuk satu proyek efisiensi",
    "Model baseline energi dengan variabel relevan seperti produksi atau suhu",
    "Lembar verifikasi tindakan peningkatan kinerja energi (EPIA)",
    "Laporan hasil M&V berisi penghematan terukur beserta asumsinya"
   ]
  }
 },
 "S7": {
  "situasi": [
   "Unit pembangkit trip saat beban tinggi dan kamu harus membaca log sheet serta alarm DCS untuk menelusuri urutan kejadiannya.",
   "Konsumsi batu bara naik padahal beban tetap, dan kamu diminta menghitung heat rate untuk melihat di mana efisiensi turun.",
   "Manajemen meminta perbandingan LCOE beberapa opsi pembangkit baru dan kamu perlu menyusun asumsi yang bisa dipertanggungjawabkan."
  ],
  "jawaban": "Pekerjaan di pembangkit meliputi operasi unit, pemantauan kinerja, pemeliharaan dan pengembangan proyek baru, baik termal maupun terbarukan. Pelatihan ini melatih kamu memahami konversi energi tiap jenis pembangkit, menjalankan start-up dan sinkronisasi, menghitung heat rate dan efisiensi, serta membandingkan opsi pembangkit dengan LCOE.",
  "acuanDetail": [
   "SKKNI 307/2019 Pembangkit Tenaga Listrik: 658 unit berjenjang Pelaksana, Analis dan Ahli",
   "Grid code Indonesia: aturan jaringan untuk pembangkit, termasuk sinkronisasi dan respons frekuensi",
   "RUPTL PLN: rencana penambahan pembangkit, dipakai dalam studi pengembangan dan skema IPP",
   "GRI, TCFD dan SASB: kerangka pelaporan keberlanjutan untuk perusahaan pembangkit"
  ],
  "contoh": {
   "judul": "Heat rate dan efisiensi unit PLTU 100 MW",
   "soal": "Unit PLTU berbeban 100 MW membakar 55 ton batu bara per jam dengan nilai kalor 5.000 kcal/kg. Berapa heat rate gross dan efisiensi unit? (angka ilustrasi)",
   "langkah": [
    "Panas masuk = 55.000 kg/jam × 5.000 kcal/kg = 275.000.000 kcal/jam",
    "Energi listrik per jam = 100 MW × 1 jam = 100.000 kWh",
    "Heat rate = 275.000.000 kcal ÷ 100.000 kWh = 2.750 kcal/kWh",
    "Efisiensi = 860 ÷ 2.750 ≈ 31,3% (1 kWh setara 860 kcal)"
   ],
   "hasil": "Heat rate gross 2.750 kcal/kWh, setara efisiensi sekitar 31,3%",
   "cek": {
    "rumus": "55000*5000/(100*1000)",
    "nilai": 2750
   }
  },
  "faq": [
   {
    "q": "Apakah pelatihan ini hanya membahas PLTU?",
    "a": "Tidak. Materi mencakup PLTU, PLTG/PLTGU, PLTA, PLTP dan PLTD, juga PLTS, PLTB dan BESS. Pembangkit termal dipakai untuk memahami siklus dan heat rate, sedangkan pembangkit terbarukan dibahas dari sisi desain, integrasi dan fleksibilitas jaringan."
   },
   {
    "q": "Apa beda heat rate dan efisiensi?",
    "a": "Heat rate adalah jumlah panas bahan bakar yang dibutuhkan untuk menghasilkan 1 kWh, misalnya dalam kcal/kWh. Efisiensi menyatakan hal yang sama dalam persen. Semakin rendah heat rate, semakin tinggi efisiensi dan semakin sedikit bahan bakar per kWh."
   }
  ],
  "terkait": [
   "S20",
   "S21",
   "S4"
  ],
  "hasil": {
   "P1": [
    "Prosedur start-up dan shutdown unit beserta urutan sistem bantu",
    "Log sheet operasi harian dengan batas parameter tekanan, suhu, aliran dan getaran",
    "Langkah sinkronisasi generator ke jaringan dan daftar syarat yang dicek",
    "Analisis kronologi satu kejadian trip berdasarkan log dan alarm"
   ],
   "P2": [
    "Perhitungan heat rate dan efisiensi unit 100 MW beserta sumber kerugiannya",
    "Rencana uji kinerja dan format laporan hasilnya",
    "Rencana pemeliharaan dan jadwal outage berbasis kondisi peralatan",
    "Rekomendasi perbaikan heat rate dan kesiapan fleksibilitas untuk integrasi EBT"
   ],
   "P3": [
    "Pra-studi kelayakan pembangkit dengan perhitungan LCOE",
    "Ringkasan skema IPP dan poin pokok PPA seperti take-or-pay dan capacity payment",
    "Daftar periksa due diligence teknis proyek pembangkit"
   ]
  }
 },
 "S8": {
  "situasi": [
   "Tim pemeliharaan diminta membuka panel 400 V yang masih bertegangan karena produksi tidak boleh berhenti.",
   "Gembok LOTO sudah terpasang, tetapi belum ada yang memastikan keadaan bebas tegangan sebelum pekerjaan dimulai.",
   "Setelah insiden kesetrum ringan, kamu harus menyusun laporan investigasi dan tindakan perbaikan dalam tiga hari."
  ],
  "jawaban": "K3 listrik mengendalikan bahaya sengatan, arc flash, dan kebakaran sebelum pekerjaan dimulai. Pelatihan ini melatih identifikasi bahaya, pemilihan APD, LOTO dan izin kerja, perhitungan energi insiden, inspeksi berkala, sampai menjalankan program keselamatan listrik di tingkat perusahaan.",
  "acuanDetail": [
   "Permenaker 12/2015: K3 listrik di tempat kerja",
   "UU No. 1/1970: dasar hukum keselamatan kerja",
   "PUIL 2011 (SNI 0225): pasal-pasal K3 pada instalasi listrik",
   "SKKNI 131/2018 K3 Ketenagalistrikan dan SKKNI 38/2019 Personil K3",
   "IEEE 1584: metodologi analisis bahaya arc flash",
   "PP 50/2012 SMK3 dan ISO 45001:2018: sistem manajemen K3"
  ],
  "contoh": {
   "judul": "Tegangan sentuh saat gangguan ke badan peralatan",
   "soal": "Rumah 230 V dengan pembumian lokal 40 Ω, sedangkan pembumian sumber 5 Ω. Kabel fasa menyentuh badan mesin cuci. Berapa arus gangguan dan tegangan sentuh pada badan mesin cuci?",
   "langkah": [
    "Arus gangguan = 230 / (40 + 5) = 5,11 A.",
    "Tegangan sentuh = arus gangguan × pembumian lokal = 5,11 × 40 = 204 V.",
    "MCB 16 A tidak trip pada 5,11 A, jadi tegangan ini tetap ada sampai RCD memutus sirkuit."
   ],
   "hasil": "Tegangan sentuh ≈ 204 V pada badan peralatan, sehingga sirkuit ini perlu RCD untuk memutus gangguan.",
   "cek": {
    "rumus": "230/(40+5)*40",
    "nilai": 204
   }
  },
  "faq": [
   {
    "q": "Apa beda bahaya sengatan dan arc flash?",
    "a": "Sengatan terjadi saat arus mengalir lewat tubuh karena menyentuh bagian bertegangan. Arc flash adalah ledakan busur api yang melepaskan panas dan tekanan, dan bisa melukai orang yang tidak menyentuh apa pun. Pengendalian dan APD untuk keduanya berbeda."
   },
   {
    "q": "Apakah materi ini relevan untuk pekerja non-listrik di pabrik?",
    "a": "Ya, untuk bagian pengenalan bahaya, jarak aman, LOTO, dan penanganan korban sengatan. Pekerjaan pada instalasi listrik tetap harus dilakukan orang yang kompeten dan ditunjuk perusahaan."
   }
  ],
  "terkait": [
   "S1",
   "S2",
   "S24"
  ],
  "hasil": {
   "P1": [
    "Paket izin kerja dan JSA untuk pemeliharaan panel",
    "Langkah LOTO tertulis dan catatan verifikasi bebas tegangan",
    "Daftar periksa pemilihan dan inspeksi APD sesuai tingkat risiko",
    "Prosedur tanggap darurat dan P3K korban sengatan untuk area kerja"
   ],
   "P2": [
    "Laporan inspeksi K3 listrik pabrik dengan temuan dan rekomendasi",
    "HIRARC dan JSA untuk pekerjaan listrik rutin dan nonrutin",
    "Perhitungan energi insiden dan rancangan label arc flash",
    "Laporan investigasi insiden dengan 5-Why atau fault tree"
   ],
   "P3": [
    "Rencana program keselamatan listrik setahun dengan KPI",
    "Prosedur MoC untuk perubahan instalasi listrik",
    "Alur CSMS kontraktor dari prakualifikasi sampai evaluasi akhir",
    "Daftar leading indicator dan rencana kajian arc flash fasilitas"
   ]
  }
 },
 "S9": {
  "situasi": [
   "Klien industri meminta penawaran panel distribusi, tetapi yang dikirim hanya SLD dan daftar beban.",
   "Tender BUMN mensyaratkan nilai TKDN minimum, dan kamu harus memastikan dokumen penawaran memenuhinya sebelum tenggat.",
   "Pelanggan hanya membandingkan harga awal, padahal produkmu lebih hemat biaya operasi selama umur pakainya."
  ],
  "jawaban": "Technical sales menghubungkan kebutuhan teknis pelanggan dengan produk dan solusi yang tepat, lalu menyusunnya menjadi penawaran yang bisa dipertanggungjawabkan. Pelatihan ini melatih membaca SLD dan spesifikasi, menghitung kapasitas sederhana, menyusun penawaran dan dokumen tender, menghitung nilai bagi pelanggan, sampai merencanakan penjualan tahunan.",
  "acuanDetail": [
   "SKKNI 124/2022 Bidang Pemasaran: 50 unit, dengan unit penjualan 031 sampai 050",
   "SKKNI 70/2016 Pengadaan Barang/Jasa: alur pengadaan dari sisi pembeli",
   "TKDN: perhitungan Tingkat Komponen Dalam Negeri dan strategi pemenuhannya",
   "SNI, IEC, dan ISO: standar dan sertifikasi produk elektrikal",
   "FIDIC dan SPK: bentuk kontrak dan penyelesaian sengketa"
  ],
  "contoh": {
   "judul": "Menentukan kapasitas trafo untuk penawaran",
   "soal": "Klien pabrik punya beban 400 kW dengan faktor daya 0,85 dan meminta cadangan pengembangan 20%. Berapa kapasitas trafo minimal dan ukuran yang ditawarkan? (angka contoh)",
   "langkah": [
    "Daya semu = P / faktor daya = 400 / 0,85 = 470,6 kVA.",
    "Dengan cadangan 20%: 470,6 × 1,2 = 564,7 kVA.",
    "Ukuran standar terdekat di atasnya dari deret umum 400, 500, 630, 800 kVA adalah 630 kVA."
   ],
   "hasil": "Tawarkan trafo 630 kVA karena kapasitas minimal yang dibutuhkan 564,7 kVA.",
   "cek": {
    "rumus": "400/0.85*1.2",
    "nilai": 564.7
   }
  },
  "faq": [
   {
    "q": "Apakah perlu latar belakang teknik listrik?",
    "a": "Membantu, tetapi tidak wajib. Materi dimulai dari pengenalan produk, membaca SLD, dan spesifikasi teknis untuk sales. Yang penting kamu mau memahami cara kerja produk agar bisa menjelaskan alasannya kepada pelanggan, bukan hanya harganya."
   },
   {
    "q": "Apa beda technical sales dengan sales biasa?",
    "a": "Technical sales ikut menghitung dan merancang solusi: membaca kebutuhan beban, memilih kapasitas, memeriksa kesesuaian standar, dan menyusun justifikasi teknis. Hasilnya penawaran yang bisa diuji oleh engineer pelanggan, bukan sekadar daftar harga."
   }
  ],
  "terkait": [
   "S1",
   "S10",
   "S3"
  ],
  "hasil": {
   "P1": [
    "Profil kebutuhan klien dan ringkasan spesifikasi dari SLD",
    "Perhitungan kapasitas sederhana untuk panel, trafo, atau PLTS",
    "Paket penawaran teknis dan komersial untuk satu proyek panel atau PLTS",
    "Pipeline CRM berisi tahapan dari prospek sampai PO"
   ],
   "P2": [
    "Dokumen tender lengkap: teknis, komersial, dan TKDN",
    "Perhitungan TCO dan nilai bagi pelanggan untuk satu solusi",
    "Lembar kendali kontrak dan jadwal termin pembayaran",
    "Rencana pengelolaan satu key account"
   ],
   "P3": [
    "Strategi channel: pembagian distributor, agen, dan penjualan langsung",
    "Prakiraan penjualan dari data pipeline",
    "Rencana penjualan tahunan dengan target dan KPI tim"
   ]
  }
 },
 "S10": {
  "situasi": [
   "Produksi PLTS atap pelanggan jauh di bawah perkiraan dan kamu harus memeriksa apakah penyebabnya bayangan, kotoran atau string yang bermasalah.",
   "Klien pabrik meminta proposal PLTS atap dan kamu perlu menentukan jumlah modul, konfigurasi string dan ukuran inverter yang sesuai atapnya.",
   "Saat komisioning, satu string menunjukkan tegangan terbuka lebih rendah dari string lain dan kamu harus memastikan penyebabnya sebelum serah terima."
  ],
  "jawaban": "Pekerjaan PLTS mencakup survei lokasi, perancangan sistem, pemasangan, pengujian dan pemantauan kinerja. Pelatihan ini melatih kamu menghitung string dan produksi energi, memasang dan menguji sisi DC dan AC dengan aman, lalu membaca indikator seperti performance ratio untuk menilai apakah sistem bekerja sesuai rancangan.",
  "acuanDetail": [
   "SKKNI 231/2022 (aneka EBT): unit perencanaan pembangkit, dipakai untuk tahap desain PLTS",
   "SKKNI 166/2019 dan 138/2019 (aneka EBT): unit pemasangan dan operasi pembangkit",
   "SKKNI 161/2019 dan 160/2019 (aneka EBT): unit pemeliharaan serta pemeriksaan dan pengujian",
   "IEC 62446-1: dokumentasi, uji komisioning dan inspeksi sistem PV yang terhubung jaringan",
   "PUIL: aturan instalasi listrik untuk wiring DC dan AC pada PLTS",
   "Permen ESDM 2/2024 (pengganti 26/2021): ketentuan PLTS atap yang terhubung jaringan PLN"
  ],
  "contoh": {
   "judul": "Perkiraan produksi energi tahunan PLTS atap 10 kWp",
   "soal": "Sebuah rumah di Jawa memasang PLTS atap 10 kWp. Radiasi harian rata-rata setara 4,2 jam matahari puncak (peak sun hours) dan performance ratio sistem 0,80. Berapa perkiraan produksi energi per tahun? (angka ilustrasi)",
   "langkah": [
    "Produksi harian = kapasitas × jam matahari puncak × PR = 10 kWp × 4,2 jam × 0,80 = 33,6 kWh/hari",
    "Produksi tahunan = 33,6 kWh/hari × 365 hari = 12.264 kWh/tahun",
    "Specific yield = 12.264 kWh ÷ 10 kWp ≈ 1.226 kWh/kWp per tahun, untuk dibandingkan dengan sistem lain"
   ],
   "hasil": "Perkiraan produksi sekitar 12.264 kWh per tahun (± 12,3 MWh)",
   "cek": {
    "rumus": "10*4.2*0.8*365",
    "nilai": 12264
   }
  },
  "faq": [
   {
    "q": "Apakah perlu bisa memakai PVsyst sebelum mulai?",
    "a": "Tidak. Perhitungan dasar seperti jumlah modul per string dan perkiraan produksi dilatih secara manual dulu. PVsyst dipakai setelah kamu paham inputnya dan cara membaca laporan simulasi, sehingga hasil software bisa kamu periksa ulang."
   },
   {
    "q": "Apa beda sistem on-grid, off-grid dan hibrid?",
    "a": "On-grid terhubung ke jaringan PLN dan umumnya tanpa baterai. Off-grid berdiri sendiri sehingga perlu baterai untuk malam hari. Hibrid menggabungkan PLTS dengan baterai, genset atau jaringan. Pilihannya bergantung pada ketersediaan jaringan, pola beban dan biaya."
   }
  ],
  "terkait": [
   "S15",
   "S1",
   "S20"
  ],
  "hasil": {
   "P1": [
    "Checklist K3 kerja di atap dan isolasi sisi DC sebelum pemasangan",
    "Laporan uji komisioning PLTS atap: polaritas, Voc, Isc dan tahanan isolasi per string",
    "Jadwal pembersihan dan pemeliharaan rutin untuk satu sistem PLTS atap",
    "Catatan pencarian gangguan berdasarkan kurva I-V dan citra termal"
   ],
   "P2": [
    "Laporan survei lokasi dengan analisis bayangan, orientasi dan kemiringan atap",
    "Perhitungan konfigurasi string dan pemilihan inverter untuk PLTS atap 500 kWp",
    "Simulasi produksi energi tahunan beserta asumsi losses",
    "Perhitungan LCOE dan payback sebagai bagian proposal PLTS atap pabrik"
   ],
   "P3": [
    "Rencana O&M portofolio PLTS dengan target KPI performance ratio dan availability",
    "Daftar periksa lingkup EPC dan pengadaan untuk proyek PLTS",
    "Ringkasan kebutuhan studi jaringan untuk PLTS skala utilitas",
    "Kerangka pembiayaan dan poin pokok PPA untuk satu proyek PLTS"
   ]
  }
 },
 "S11": {
  "situasi": [
   "Pembeli dari luar negeri meminta data jejak karbon produk, sementara pabrikmu belum pernah menghitung emisi sama sekali.",
   "Tagihan listrik, solar genset, dan BBM kendaraan tersebar di banyak bagian, dan kamu harus menyatukannya menjadi inventarisasi Scope 1 dan 2.",
   "Fasilitas akan dinilai PROPER dan kamu perlu memeriksa apakah pengelolaan limbah B3 dan emisi cerobong sudah memenuhi baku mutu."
  ],
  "jawaban": "Pekerjaan karbon dan keberlanjutan dimulai dari menghitung emisi dengan metode yang bisa diperiksa, lalu memilih langkah pengurangan yang paling berdampak. Pelatihan ini melatih inventarisasi Scope 1, 2, dan 3, persiapan verifikasi, target dan jalur dekarbonisasi, LCA dasar, pelaporan keberlanjutan, serta audit lingkungan.",
  "acuanDetail": [
   "SKKNI 178/2024 Penilaian Daur Hidup: 12 unit kerja LCA",
   "SKKNI 166/2016 Auditor Lingkungan Hidup: perencanaan dan pelaksanaan audit lingkungan",
   "SKKNI 293/2025: validasi dan verifikasi aksi mitigasi sektor energi",
   "GHG Protocol dan ISO 14064: batas Scope 1, 2, 3 serta verifikasi inventarisasi GRK",
   "UU 32/2009, PROPER, dan ISO 14001: penaatan dan sistem manajemen lingkungan",
   "Perpres 110/2025 (pengganti 98/2021): mekanisme karbon Indonesia dan nilai ekonomi karbon"
  ],
  "contoh": {
   "judul": "Menghitung emisi Scope 1 dan 2 satu pabrik",
   "soal": "Pabrik memakai listrik jaringan 3.000.000 kWh dan solar genset 20.000 liter setahun. Pakai faktor emisi contoh 0,8 kg CO₂e/kWh untuk listrik dan 2,68 kg CO₂e/liter untuk solar. Berapa total emisinya?",
   "langkah": [
    "Scope 2 (listrik) = 3.000.000 kWh × 0,8 kg CO₂e/kWh = 2.400.000 kg CO₂e.",
    "Scope 1 (solar genset) = 20.000 liter × 2,68 kg CO₂e/liter = 53.600 kg CO₂e.",
    "Total = 2.400.000 + 53.600 = 2.453.600 kg CO₂e, dibagi 1.000 untuk mendapat ton."
   ],
   "hasil": "Sekitar 2.453,6 ton CO₂e per tahun. Faktor emisi di sini hanya contoh, bukan faktor resmi terbaru.",
   "cek": {
    "rumus": "(3000000*0.8+20000*2.68)/1000",
    "nilai": 2453.6
   }
  },
  "faq": [
   {
    "q": "Apa beda Scope 1, Scope 2, dan Scope 3?",
    "a": "Scope 1 adalah emisi langsung dari sumber milik perusahaan, misalnya genset dan kendaraan. Scope 2 berasal dari listrik atau uap yang dibeli. Scope 3 mencakup emisi lain di rantai nilai, seperti bahan baku, transportasi pihak ketiga, dan pemakaian produk."
   },
   {
    "q": "Faktor emisi listrik mana yang harus dipakai?",
    "a": "Pakai faktor emisi resmi terbaru untuk sistem kelistrikan tempat fasilitas tersambung, lalu catat sumber dan tahunnya di laporan. Angka di contoh halaman ini hanya ilustrasi untuk latihan hitung."
   }
  ],
  "terkait": [
   "S24",
   "S6",
   "S22"
  ],
  "hasil": {
   "P1": [
    "Daftar sumber emisi dan batas organisasi sesuai prinsip GHG Protocol",
    "Inventarisasi GRK Scope 1 dan 2 satu pabrik dengan data aktivitas dan faktor emisi",
    "Estimasi Scope 3 untuk kategori utama rantai pasok",
    "Kalkulator emisi spreadsheet dan draf laporan yang siap diverifikasi"
   ],
   "P2": [
    "Target pengurangan emisi dan jalur dekarbonisasi per tahun",
    "Rencana dekarbonisasi dengan estimasi kredit karbon dari satu proyek",
    "Draf laporan keberlanjutan dengan indikator lingkungan utama",
    "LCA dasar satu produk: batas sistem, inventori, dan hasil dampak"
   ],
   "P3": [
    "Strategi net zero perusahaan 2030–2050 dengan portofolio langkah pengurangan",
    "Penilaian risiko transisi dan dampak CBAM untuk produk ekspor",
    "Kerangka pelaporan iklim selaras IFRS S1/S2 untuk direksi"
   ],
   "P4": [
    "Peta regulasi lingkungan dan kewajiban PROPER satu fasilitas",
    "Rencana dan daftar periksa audit lingkungan",
    "Laporan audit lingkungan satu fasilitas dengan temuan dan tindak lanjut",
    "Rencana pemantauan emisi cerobong serta pengelolaan limbah B3 dan non-B3"
   ]
  }
 },
 "S12": {
  "situasi": [
   "Pengelola mal ingin memasang empat charger AC 22 kW, tetapi sisa daya tersambung gedung tinggal sedikit.",
   "Charger DC sering gagal memulai sesi dan kamu harus menentukan apakah masalahnya di kabel, kendaraan, atau backend.",
   "Perusahaan logistik meminta perbandingan biaya armada listrik dan armada BBM untuk lima tahun."
  ],
  "jawaban": "Infrastruktur EV mencakup charger AC dan DC, sambungan ke jaringan, komunikasi ke backend, dan model bisnis SPKLU. Pelatihan ini melatih pemasangan dan pengujian charger, perencanaan daya dan lokasi SPKLU, analisis dampak ke jaringan, sampai kelayakan dan perhitungan TCO armada.",
  "acuanDetail": [
   "SKKNI 8/2024 Electrified Vehicles: unit kompetensi kendaraan listrik",
   "Permen ESDM 13/2020: regulasi SPKLU di Indonesia",
   "IEC 61851 dan IEC 62196: sistem pengisian EV serta konektor",
   "ISO 15118: komunikasi kendaraan dengan charger",
   "OCPP 1.6 dan 2.0.1: komunikasi charger dengan backend SPKLU"
  ],
  "contoh": {
   "judul": "Waktu pengisian DC dari 20% ke 80%",
   "soal": "Mobil listrik dengan baterai 60 kWh diisi di charger DC 50 kW dari 20% ke 80%. Efisiensi pengisian 90% dan daya dianggap konstan di rentang ini. Berapa lama pengisiannya?",
   "langkah": [
    "Energi yang perlu masuk = (80% − 20%) × 60 kWh = 36 kWh.",
    "Daya efektif ke baterai = 50 kW × 0,90 = 45 kW.",
    "Waktu = 36 / 45 = 0,8 jam = 48 menit."
   ],
   "hasil": "Waktu pengisian ≈ 48 menit untuk rentang 20–80%.",
   "cek": {
    "rumus": "0.6*60/(50*0.9)*60",
    "nilai": 48
   }
  },
  "faq": [
   {
    "q": "Apakah materi ini membahas perbaikan mobil listrik?",
    "a": "Fokusnya infrastruktur pengisian dan sistem kelistrikan kendaraan pada tingkat arsitektur: baterai, BMS, inverter, dan motor. Perbaikan mekanis dan bodi kendaraan tidak dibahas."
   },
   {
    "q": "Mengapa pengisian DC melambat saat baterai hampir penuh?",
    "a": "BMS menurunkan arus pengisian saat sel mendekati tegangan maksimum untuk melindungi baterai. Karena itu perencanaan SPKLU biasanya memakai rentang 20–80% saat menghitung waktu antre dan jumlah charger."
   }
  ],
  "terkait": [
   "S15",
   "S10",
   "S3"
  ],
  "hasil": {
   "P1": [
    "Berkas komisioning satu SPKLU: hasil uji, foto pemasangan dan daftar periksa",
    "Gambar wiring panel dan proteksi untuk wallbox atau charger AC",
    "Prosedur kerja aman untuk pemeliharaan charger DC",
    "Catatan konfigurasi OCPP dan log uji sesi pengisian"
   ],
   "P2": [
    "Rencana 10 titik SPKLU: lokasi, daya terpasang dan model bisnis",
    "Perhitungan kebutuhan daya dan profil beban SPKLU",
    "Analisis dampak SPKLU ke trafo dan opsi smart charging",
    "Perhitungan TCO elektrifikasi armada dibanding kendaraan BBM"
   ],
   "P3": [
    "Kajian kebijakan armada listrik perusahaan",
    "Peta regulasi dan insentif EV yang relevan untuk perusahaan",
    "Konsep layanan V2G beserta kebutuhan teknisnya",
    "Ringkasan kelayakan dan skema pembiayaan jaringan SPKLU"
   ]
  }
 },
 "S13": {
  "situasi": [
   "Nilai kalor sampah yang masuk turun di musim hujan dan kamu harus menyesuaikan pengumpanan agar suhu ruang bakar tetap stabil.",
   "Pemda menanyakan berapa listrik yang bisa dihasilkan dari 500 ton sampah per hari dan kamu perlu menghitungnya dari nilai kalor.",
   "Pemantauan emisi menunjukkan CO melewati baku mutu dan kamu perlu menelusuri apakah masalahnya pada udara pembakaran atau umpan."
  ],
  "jawaban": "Waste to energy mengubah sampah kota, limbah industri atau biomassa menjadi listrik dan panas lewat insinerasi, gasifikasi, digester anaerobik atau bahan bakar RDF. Pelatihan ini melatih kamu mengenali karakter sampah, menyusun neraca massa dan energi, mengendalikan emisi dan abu, serta menilai kelayakan proyek termasuk tipping fee.",
  "acuanDetail": [
   "SKKNI 61/2018: unit penanganan sampah (belum ada SKKNI khusus PLTSa)",
   "SKKNI 307/2019: memuat unit untuk PLT Sampah di bidang pembangkit",
   "Perpres 109/2025 (pengganti 35/2018): regulasi PSEL/PLTSa di tingkat nasional",
   "Baku mutu emisi WtE: batas gas buang yang dipantau, termasuk lewat CEMS",
   "AMDAL: kajian dan perizinan lingkungan untuk proyek WtE",
   "Klasifikasi B3: dasar penanganan bottom ash dan fly ash"
  ],
  "contoh": {
   "judul": "Perkiraan daya listrik dari 500 ton sampah per hari",
   "soal": "PLTSa mengolah 500 ton sampah per hari dengan nilai kalor bawah (LHV) 7 MJ/kg. Efisiensi listrik bersih pembangkit 22%. Berapa perkiraan daya listrik bersihnya? (angka ilustrasi)",
   "langkah": [
    "Energi masuk per hari = 500.000 kg × 7 MJ/kg = 3.500.000 MJ",
    "Daya termal = 3.500.000 MJ ÷ 86.400 detik ≈ 40,5 MW",
    "Daya listrik bersih = 40,5 MW × 0,22 ≈ 8,9 MW"
   ],
   "hasil": "Perkiraan daya listrik bersih sekitar 8,9 MW",
   "cek": {
    "rumus": "500000*7/86400*0.22",
    "nilai": 8.9
   }
  },
  "faq": [
   {
    "q": "Mengapa nilai kalor sampah kota sering rendah?",
    "a": "Sampah kota sering didominasi sisa organik basah dengan kadar air tinggi, sehingga sebagian panas terpakai untuk menguapkan air. Karena itu karakterisasi sampah, pemilahan dan pengeringan awal menjadi langkah penting sebelum memilih teknologi."
   },
   {
    "q": "Kapan biogas lebih cocok daripada insinerasi?",
    "a": "Biogas dari digester anaerobik cocok untuk limbah organik basah yang mudah terurai, seperti POME atau sisa makanan. Insinerasi lebih cocok untuk sampah campuran dengan nilai kalor cukup. Pilihan akhirnya ditentukan karakter limbah, kapasitas, baku mutu emisi dan keekonomian."
   }
  ],
  "terkait": [
   "S11",
   "S7",
   "S19"
  ],
  "hasil": {
   "P1": [
    "Log operasi harian insinerator, gasifier atau digester beserta parameter kunci",
    "Laporan emisi bulanan dengan pembanding baku mutu",
    "Prosedur pengumpanan sampah dan penyesuaian saat nilai kalor berubah",
    "Prosedur penanganan abu dan limbah secara aman sesuai klasifikasinya"
   ],
   "P2": [
    "Neraca massa dan energi untuk satu fasilitas WtE",
    "Perhitungan nilai kalor dan kebutuhan udara pembakaran",
    "Pra-studi biogas POME 1 MW: produksi gas, genset dan kelayakan",
    "Perbandingan insinerasi, gasifikasi, AD dan RDF untuk satu jenis limbah"
   ],
   "P3": [
    "Rencana bisnis PLTSa dengan skema tipping fee dan penjualan listrik",
    "Kerangka skema kerja sama dengan pemerintah daerah",
    "Peta perizinan lingkungan dan risiko pasokan sampah beserta mitigasinya"
   ]
  }
 },
 "S14": {
  "situasi": [
   "Pabrik ingin mengganti sebagian hidrogen abu-abu dengan hidrogen hijau dan kamu diminta menghitung kebutuhan listrik elektroliser.",
   "Sensor mendeteksi kebocoran hidrogen di area kompresor dan kamu harus menetapkan zona bahaya serta langkah isolasi yang aman.",
   "Rencana proyek membandingkan elektroliser PEM dan alkaline, dan kamu perlu menjelaskan beda efisiensi, respons beban dan biayanya."
  ],
  "jawaban": "Hidrogen bisa dibuat dari gas alam atau dari elektrolisis air memakai listrik EBT, lalu disimpan, diangkut dan dipakai di industri, transportasi atau pembangkit. Pelatihan ini melatih kamu menangani hidrogen dengan aman, menghitung kapasitas dan produksi elektroliser, membandingkan teknologi, serta menghitung biaya produksi (LCOH).",
  "acuanDetail": [
   "Belum ada SKKNI atau skema nasional untuk hidrogen sebagai energi",
   "SKKNI 307/2019: unit Mengoperasikan Hidrogen Plant, terbatas pada alat bantu pembangkit",
   "Standar dan kode hidrogen ISO, NFPA dan SNI: keselamatan, penyimpanan dan pengisian",
   "Strategi Hidrogen Nasional: arah kebijakan dan peta jalan hidrogen Indonesia",
   "Guarantee of Origin: sertifikasi asal dan intensitas karbon hidrogen"
  ],
  "contoh": {
   "judul": "Produksi hidrogen hijau dari listrik PLTS 10 MW",
   "soal": "Elektroliser menerima 14.000 MWh listrik per tahun dari PLTS 10 MW. Konsumsi energi sistem elektrolisis 55 kWh per kg H2. Berapa hidrogen yang dihasilkan per tahun? (angka ilustrasi)",
   "langkah": [
    "Ubah satuan: 14.000 MWh = 14.000.000 kWh",
    "Produksi = 14.000.000 kWh ÷ 55 kWh/kg ≈ 254.545 kg",
    "Cek kewajaran: faktor kapasitas PLTS = 14.000 MWh ÷ (10 MW × 8.760 jam) ≈ 16%"
   ],
   "hasil": "Sekitar 254,5 ton hidrogen per tahun",
   "cek": {
    "rumus": "14000000/55/1000",
    "nilai": 254.5
   }
  },
  "faq": [
   {
    "q": "Apa beda hidrogen abu-abu, biru dan hijau?",
    "a": "Hidrogen abu-abu dibuat dari gas alam lewat SMR tanpa menangkap CO2. Hidrogen biru memakai proses yang sama tetapi CO2-nya ditangkap dengan CCS. Hidrogen hijau dibuat dari elektrolisis air memakai listrik energi terbarukan."
   },
   {
    "q": "Mengapa hidrogen memerlukan penanganan keselamatan khusus?",
    "a": "Hidrogen mudah terbakar dalam rentang konsentrasi yang lebar, nyalanya sulit terlihat dan molekulnya kecil sehingga mudah bocor. Hidrogen juga bisa membuat logam tertentu getas. Karena itu ventilasi, deteksi kebocoran, pemilihan material dan zona bahaya dirancang sejak awal."
   }
  ],
  "terkait": [
   "S10",
   "S22",
   "S11"
  ],
  "hasil": {
   "P1": [
    "Prosedur operasi aman stasiun hidrogen kecil: penanganan, penyimpanan dan pengisian",
    "Peta zona bahaya dan titik deteksi kebocoran untuk satu fasilitas",
    "Checklist operasi dasar elektroliser dan fuel cell",
    "Lembar sifat dan bahaya hidrogen untuk briefing kerja"
   ],
   "P2": [
    "Studi konsep hidrogen hijau dari PLTS 10 MW: kapasitas elektroliser dan produksi",
    "Perbandingan elektrolisis PEM, alkaline dan SMR+CCS dari sisi teknis dan biaya",
    "Perhitungan LCOH dengan analisis sensitivitas harga listrik",
    "Konsep penyimpanan, transportasi dan pemakaian fuel cell untuk satu kasus"
   ],
   "P3": [
    "Peta jalan hidrogen untuk satu kawasan industri",
    "Pemetaan offtaker, kebutuhan dan pasar hidrogen di kawasan tersebut",
    "Ringkasan tahapan dan prasyarat pengembangan klaster hidrogen industri"
   ]
  }
 },
 "S15": {
  "situasi": [
   "Tagihan listrik pabrik membengkak karena beban puncak dan kamu diminta menilai apakah BESS bisa memangkas puncak itu secara ekonomis.",
   "Suhu satu rak baterai di kontainer BESS naik tidak wajar dan kamu harus tahu tindakan pertama yang aman sebelum kondisinya memburuk.",
   "Kapasitas BESS yang baru dua tahun beroperasi sudah turun dan kamu perlu menjelaskan pengaruh pola siklus terhadap degradasi."
  ],
  "jawaban": "BESS menyimpan energi listrik dalam baterai lalu melepasnya saat dibutuhkan, misalnya untuk memangkas beban puncak atau membantu frekuensi jaringan. Pelatihan ini melatih kamu mengenali rak, BMS, PCS dan EMS, menghitung kapasitas dan C-rate, memperkirakan degradasi, serta menilai keselamatan dan keekonomian sistem.",
  "acuanDetail": [
   "SKKNI 242/2022 Pak Baterai: 8 unit kompetensi di sisi produksi pak baterai",
   "SKKNI untuk BESS skala jaringan: belum ditemukan, sehingga sisi ini memakai standar di bawah",
   "IEC 62619: persyaratan keselamatan baterai litium untuk aplikasi industri",
   "NFPA 855: instalasi sistem penyimpanan energi stasioner",
   "UL 9540A: metode uji perambatan thermal runaway pada sistem baterai",
   "Grid code dan ride-through (LVRT/HVRT): syarat PCS saat terhubung ke jaringan"
  ],
  "contoh": {
   "judul": "Kapasitas BESS untuk memangkas beban puncak pabrik",
   "soal": "Beban puncak pabrik perlu dipangkas 200 kW selama 2 jam setiap hari. Baterai LFP dipakai dengan DoD 90% dan efisiensi pengosongan sistem 95%. Berapa kapasitas energi nominal BESS yang dibutuhkan? (angka ilustrasi)",
   "langkah": [
    "Energi yang harus dikirim ke beban = 200 kW × 2 jam = 400 kWh",
    "Koreksi DoD: 400 kWh ÷ 0,90 = 444,4 kWh",
    "Koreksi efisiensi pengosongan: 444,4 kWh ÷ 0,95 = 467,8 kWh",
    "C-rate pengosongan = 200 kW ÷ 467,8 kWh ≈ 0,43C, lalu dicek terhadap batas di datasheet baterai"
   ],
   "hasil": "Kapasitas nominal sekitar 468 kWh dengan daya PCS minimal 200 kW, sebelum ditambah cadangan degradasi",
   "cek": {
    "rumus": "200*2/0.9/0.95",
    "nilai": 468
   }
  },
  "faq": [
   {
    "q": "Mengapa kapasitas energi (kWh) dan daya (kW) BESS dihitung terpisah?",
    "a": "kWh menentukan berapa lama sistem bisa memasok beban, sedangkan kW menentukan seberapa besar daya yang bisa dikirim sekaligus. Perbandingan keduanya menghasilkan C-rate dan durasi, misalnya sistem 1 MW/2 MWh memiliki durasi 2 jam."
   },
   {
    "q": "Apa itu thermal runaway dan bagaimana mencegahnya?",
    "a": "Thermal runaway adalah kenaikan suhu sel yang memicu reaksi berantai hingga sel terbakar dan bisa merambat ke sel lain. Pencegahannya meliputi pemantauan BMS, batas arus dan suhu, pendinginan, jarak antar-rak, deteksi gas, sistem pemadam dan prosedur darurat yang dilatih."
   }
  ],
  "terkait": [
   "S10",
   "S12",
   "S20"
  ],
  "hasil": {
   "P1": [
    "Checklist komisioning BESS kontainer: rak, BMS, PCS, EMS, HVAC dan sistem pemadam",
    "Lembar pemantauan harian SoC, SoH, suhu sel dan alarm BMS",
    "Prosedur tanggap darurat kebakaran baterai untuk satu lokasi BESS",
    "Catatan identifikasi bahaya kimia baterai dan risiko thermal runaway"
   ],
   "P2": [
    "Perhitungan kapasitas energi, daya dan C-rate untuk BESS peak shaving pabrik",
    "Proyeksi degradasi dan umur baterai berdasarkan pola siklus harian",
    "Ringkasan persyaratan keselamatan instalasi mengacu UL 9540A dan NFPA 855",
    "Studi kelayakan ekonomi BESS dengan perhitungan penghematan dan payback"
   ],
   "P3": [
    "Spesifikasi teknis tender BESS: kapasitas, efisiensi, ketersediaan dan layanan ancillary",
    "Daftar klausul kontrak dan garansi kinerja untuk pemasok BESS",
    "Rencana penggantian modul, augmentasi dan daur ulang baterai di akhir umur"
   ]
  }
 },
 "S16": {
  "situasi": [
   "Konveyor berhenti mendadak dan lampu input PLC padam, padahal sensor terlihat normal; kamu harus mencari titik gangguannya.",
   "Tekanan pompa naik turun terus karena loop PID belum ditala, dan operator mengeluh alarm berbunyi berulang.",
   "Sistem kontrol pabrik mulai tersambung ke jaringan kantor, dan kamu diminta menilai risiko keamanan sibernya."
  ],
  "jawaban": "Otomasi industri membuat mesin dan proses berjalan sesuai urutan dan batas aman lewat sensor, PLC, HMI, dan jaringan kontrol. Pelatihan ini membangun kemampuan dari wiring I/O dan ladder dasar, ke kontrol PID, SCADA, dan jaringan industri, sampai arsitektur DCS dan fungsi keselamatan.",
  "acuanDetail": [
   "SKKNI 631/2016 Otomasi Industri: 45 unit kerja pemasangan, pemrograman, dan pemeliharaan otomasi",
   "SKKNI 142/2018 Teknik Mekatronika: kompetensi PLC, HMI, dan DCS",
   "IEC 61131-3: bahasa pemrograman PLC (Ladder, FBD, ST)",
   "IEC 62443: keamanan siber sistem OT dan ICS",
   "IEC 61508/61511: keselamatan fungsional, SIS, dan verifikasi SIL",
   "ISA-88 dan ISA-95: kontrol batch dan integrasi MES-ERP"
  ],
  "contoh": {
   "judul": "Mengubah sinyal 4–20 mA menjadi nilai tekanan",
   "soal": "Transmitter tekanan dengan rentang 0–10 bar mengirim sinyal 12,8 mA ke modul analog PLC. Berapa tekanan yang terbaca? (angka contoh)",
   "langkah": [
    "Rentang sinyal = 20 − 4 = 16 mA untuk rentang ukur 0–10 bar.",
    "Sinyal di atas titik nol = 12,8 − 4 = 8,8 mA, atau 8,8 / 16 = 0,55 dari rentang.",
    "Tekanan = 0 + 0,55 × 10 bar = 5,5 bar."
   ],
   "hasil": "Tekanan terbaca 5,5 bar.",
   "cek": {
    "rumus": "(12.8-4)/16*10",
    "nilai": 5.5
   }
  },
  "faq": [
   {
    "q": "Apakah pelatihan ini terikat pada satu merek PLC?",
    "a": "Tidak. Materi memakai bahasa pemrograman standar IEC 61131-3, sehingga konsep ladder, function block, dan structured text bisa dipakai di berbagai merek. Perbedaan software tiap merek tetap perlu kamu pelajari dari manual pabrikannya."
   },
   {
    "q": "Apa beda PLC, SCADA, dan DCS?",
    "a": "PLC mengendalikan mesin atau proses lokal dengan cepat. SCADA memantau dan mengendalikan banyak titik dari jauh, lengkap dengan alarm dan historian. DCS dirancang untuk proses kontinu skala plant dengan banyak loop kontrol yang terpadu dalam satu sistem."
   }
  ],
  "terkait": [
   "S2",
   "S7",
   "S5"
  ],
  "hasil": {
   "P1": [
    "Gambar wiring panel PLC dengan daftar I/O sensor dan aktuator",
    "Program ladder start-stop, interlock, timer, dan counter untuk konveyor sederhana",
    "Layar HMI dasar dengan tag mapping untuk konveyor",
    "Catatan pencarian gangguan I/O dan lembar kalibrasi instrumen"
   ],
   "P2": [
    "Program PLC terstruktur (FBD dan ST) untuk stasiun pompa",
    "Catatan penalaan PID dengan parameter akhir dan respons loop",
    "Konfigurasi SCADA: tag, alarm, trending, dan historian",
    "Dokumen P&ID, matriks cause and effect, serta prosedur FAT dan SAT"
   ],
   "P3": [
    "Rancangan arsitektur DCS dengan pembagian level kontrol dan redundansi",
    "Kajian SIL untuk satu fungsi instrumentasi keselamatan",
    "Konsep IIoT dan digital twin untuk satu unit proses"
   ]
  }
 },
 "S17": {
  "situasi": [
   "Pemda meminta prakiraan beban 10 tahun untuk satu pulau, padahal data penjualan listrik yang tersedia hanya lima tahun dan tidak lengkap.",
   "PLTD di pulau kecil menghabiskan banyak solar, dan kamu harus menentukan ukuran PLTS dan baterai yang masuk akal.",
   "Hasil model skenario diragukan pembaca karena asumsinya tidak tertulis jelas dan tidak pernah diuji balik."
  ],
  "jawaban": "Pemodelan energi menerjemahkan data beban, sumber daya, dan biaya menjadi angka perencanaan yang bisa diuji ulang. Pelatihan ini melatih prakiraan beban dengan beberapa metode, profil beban per jam, simulasi sistem hibrida PLTD, PLTS, dan baterai, sampai studi skenario jangka panjang dengan asumsi yang transparan.",
  "acuanDetail": [
   "Belum ada SKKNI pemodelan sistem energi; metode mengikuti praktik umum perencanaan",
   "Prakiraan tren, ekonometrik, dan end-use: tiga metode yang saling dibandingkan",
   "Model akuntansi skenario ala LEAP: permintaan, transformasi, sumber daya, dan emisi",
   "Optimasi biaya terendah ala OSeMOSYS dan TIMES untuk perluasan kapasitas",
   "Simulasi operasi ala PyPSA dan PLEXOS: urutan merit dan unit commitment"
  ],
  "contoh": {
   "judul": "Porsi energi terbarukan sistem hibrida pulau",
   "soal": "Pulau membutuhkan 9.000.000 kWh per tahun dari PLTD. Direncanakan PLTS 2.000 kWp dengan yield spesifik 1.350 kWh/kWp per tahun, dan 10% produksinya terbuang karena beban siang terbatas. Berapa porsi energi terbarukannya? (angka contoh)",
   "langkah": [
    "Produksi PLTS = 2.000 kWp × 1.350 kWh/kWp = 2.700.000 kWh per tahun.",
    "Energi PLTS terpakai = 2.700.000 × (1 − 0,10) = 2.430.000 kWh.",
    "Porsi energi terbarukan = 2.430.000 / 9.000.000 = 0,27."
   ],
   "hasil": "Sisa kebutuhan tetap dipasok PLTD; porsi energi terbarukan sekitar 27%.",
   "cek": {
    "rumus": "2000*1350*(1-0.10)/9000000*100",
    "nilai": 27
   }
  },
  "faq": [
   {
    "q": "Mengapa prakiraan beban dibuat dalam tiga skenario?",
    "a": "Beban masa depan tidak pasti: pertumbuhan ekonomi, jumlah pelanggan, dan beban baru bisa meleset. Skenario rendah, dasar, dan tinggi menunjukkan rentang kemungkinan, sehingga ukuran pembangkit dan baterai bisa diuji pada beberapa kondisi, bukan satu angka saja."
   },
   {
    "q": "Apakah harus memakai software pemodelan tertentu?",
    "a": "Tidak harus. Yang utama adalah logika model: data masuk, asumsi, dan cara mengujinya. Pendekatan ala LEAP, OSeMOSYS, TIMES, PyPSA, dan PLEXOS dibahas agar kamu memahami asumsi di balik alat tersebut dan bisa membaca hasilnya dengan kritis."
   }
  ],
  "terkait": [
   "S10",
   "S15",
   "S19"
  ],
  "hasil": {
   "P1": [
    "Data beban yang sudah dibersihkan: energi, beban puncak, faktor beban, dan pelanggan",
    "Prakiraan beban 10 tahun dengan metode tren, ekonometrik, dan end-use",
    "Profil beban per jam untuk tahun dasar dan tahun prakiraan",
    "Tiga skenario prakiraan dengan uji balik dan neraca daya"
   ],
   "P2": [
    "Peta sistem hibrida pulau dan estimasi produksi PLTS dari data iradiasi",
    "Model konsumsi bahan bakar PLTD dan operasi baterai",
    "Simulasi operasi per jam: dispatch, cadangan putar, dan energi terbuang",
    "Studi ukuran PLTS dan baterai dengan LCOE, porsi energi terbarukan, dan uji sensitivitas"
   ],
   "P3": [
    "Neraca energi wilayah dari sumber primer sampai energi akhir",
    "Model skenario permintaan-pasokan dengan perhitungan emisi",
    "Hasil optimasi perluasan kapasitas biaya terendah untuk beberapa skenario",
    "Laporan studi skenario dengan daftar asumsi dan ketidakpastian"
   ]
  }
 },
 "S18": {
  "situasi": [
   "Kamu harus bekerja dua jam di dekat sumber radiasi dan perlu menghitung dosis yang diterima serta jarak kerja yang aman.",
   "Uji berkala diesel darurat gagal mencapai tegangan dalam waktu yang disyaratkan dan kamu perlu menelusuri penyebabnya.",
   "Pemerintah daerah meminta penjelasan kelayakan SMR di wilayahnya dan kamu perlu menyiapkan kajian tapak, biaya dan penerimaan publik."
  ],
  "jawaban": "PLTN menghasilkan panas dari reaksi fisi di teras reaktor, lalu panas itu membangkitkan uap untuk turbin dan generator. Pelatihan ini melatih kamu memahami fisika reaktor dan proteksi radiasi, sistem listrik kelas keselamatan dan catu daya darurat, pertahanan berlapis, perizinan BAPETEN, serta kelayakan program PLTN dan SMR.",
  "acuanDetail": [
   "PP 45/2023 Pasal 116: petugas tertentu wajib memiliki izin bekerja dari BAPETEN",
   "SKKNI 149/2025: satu-satunya SKKNI ketenaganukliran, bidang radioisotop",
   "UU 10/1997: dasar hukum ketenaganukliran, peran BAPETEN dan perizinan",
   "Standar keselamatan IAEA: acuan internasional keselamatan reaktor dan proteksi radiasi",
   "IAEA Milestones: 19 isu infrastruktur untuk program PLTN nasional",
   "Prinsip ALARA: dosis radiasi ditekan serendah yang dapat dicapai secara wajar"
  ],
  "contoh": {
   "judul": "Dosis radiasi saat bekerja pada jarak tertentu",
   "soal": "Laju dosis pada jarak 1 m dari sumber titik adalah 400 µSv/jam. Pekerjaan dilakukan pada jarak 4 m selama 2 jam. Berapa dosis yang diterima pekerja? (angka ilustrasi)",
   "langkah": [
    "Hukum kuadrat terbalik untuk sumber titik: laju dosis sebanding dengan 1/jarak²",
    "Laju dosis di 4 m = 400 ÷ (4/1)² = 400 ÷ 16 = 25 µSv/jam",
    "Dosis = 25 µSv/jam × 2 jam = 50 µSv"
   ],
   "hasil": "Dosis yang diterima sekitar 50 µSv (0,05 mSv)",
   "cek": {
    "rumus": "400/Math.pow(4/1,2)*2",
    "nilai": 50
   }
  },
  "faq": [
   {
    "q": "Apa beda PWR dan SMR?",
    "a": "PWR adalah reaktor air bertekanan yang paling banyak dipakai di PLTN besar. SMR adalah reaktor modular kecil; banyak desainnya juga berbasis air bertekanan, tetapi dengan daya per modul lebih kecil, fitur keselamatan pasif dan fabrikasi di pabrik."
   },
   {
    "q": "Mengapa catu daya darurat penting di PLTN?",
    "a": "Setelah reaktor dimatikan, teras tetap menghasilkan panas peluruhan yang harus terus didinginkan. Jika daya dari jaringan hilang, diesel darurat dan baterai kelas 1E menjaga pompa dan instrumentasi keselamatan tetap bekerja. Analisis station blackout menguji kecukupan cadangan ini."
   }
  ],
  "terkait": [
   "S7",
   "S20",
   "S19"
  ],
  "hasil": {
   "P1": [
    "Rencana uji catu daya darurat: diesel, baterai dan bus kelas 1E",
    "Perhitungan dosis kerja dengan prinsip waktu, jarak dan perisai",
    "Checklist pemeliharaan baterai dan catu daya darurat",
    "Ringkasan prosedur kerja di area terkendali sesuai budaya keselamatan"
   ],
   "P2": [
    "Kajian catu daya keselamatan SMR untuk skenario kehilangan daya luar dan station blackout",
    "Perbandingan teknologi PWR dan SMR dari sisi keselamatan dan integrasi jaringan",
    "Peta lapisan pertahanan berlapis untuk satu sistem keselamatan",
    "Ringkasan tahapan perizinan BAPETEN dan kebutuhan kualifikasi peralatan"
   ],
   "P3": [
    "Kajian kelayakan pendahuluan SMR: tapak, keekonomian dan penerimaan publik",
    "Perhitungan LCOE PLTN dan SMR dibandingkan pembangkit lain",
    "Kerangka peta jalan nuklir berbasis isu infrastruktur IAEA Milestones"
   ]
  }
 },
 "S19": {
  "situasi": [
   "Pemerintah berencana menyesuaikan tarif listrik, dan kamu diminta memperkirakan dampaknya ke konsumsi dan subsidi.",
   "Atasan butuh ringkasan dua halaman tentang isi RUPTL untuk rapat besok, padahal dokumennya ratusan halaman.",
   "Program energi daerah sudah berjalan tiga tahun, tetapi belum ada yang menilai apakah tujuannya tercapai."
  ],
  "jawaban": "Analisis kebijakan energi menimbang masalah, pilihan kebijakan, dan dampaknya ke pasokan, harga, dan emisi dengan data yang bisa diperiksa. Pelatihan ini melatih cara membaca kerangka hukum dan dokumen perencanaan, menghitung dampak tarif dan biaya, menilai regulasi, menulis policy brief, dan mengevaluasi program.",
  "acuanDetail": [
   "SKKNI 106/2018 Analis Kebijakan Publik: 9 unit kerja analisis kebijakan, dibina LAN",
   "UU Energi dan UU Ketenagalistrikan: struktur, kewenangan, dan perizinan",
   "KEN dan RUEN: arah kebijakan dan rencana umum energi nasional",
   "RUPTL dan RUKN: perencanaan ketenagalistrikan dan cara membacanya",
   "NDC Indonesia dan target net-zero 2060: komitmen iklim sektor energi",
   "Regulatory impact assessment (RIA): menilai dampak rancangan regulasi energi"
  ],
  "contoh": {
   "judul": "Dampak kenaikan tarif terhadap konsumsi listrik",
   "soal": "Konsumsi listrik satu golongan pelanggan 1.200 GWh per tahun. Tarif naik 10% dan elastisitas harga jangka pendek diasumsikan −0,3. Berapa perkiraan konsumsi setelah kenaikan? (angka contoh)",
   "langkah": [
    "Perubahan konsumsi = elastisitas × perubahan harga = −0,3 × 10% = −3%.",
    "Penurunan = 1.200 GWh × 3% = 36 GWh.",
    "Konsumsi baru = 1.200 GWh × (1 − 0,03) = 1.164 GWh."
   ],
   "hasil": "Turun 36 GWh, menjadi sekitar 1.164 GWh per tahun.",
   "cek": {
    "rumus": "1200*(1-0.3*0.10)",
    "nilai": 1164
   }
  },
  "faq": [
   {
    "q": "Apakah pelatihan ini hanya untuk ASN?",
    "a": "Tidak. Cara menganalisis kebijakan energi berguna bagi analis di pemerintahan, utilitas, lembaga riset, asosiasi, dan konsultan yang perlu membaca regulasi dan menilai dampaknya dengan data."
   },
   {
    "q": "Seberapa banyak hitungan ekonomi yang dipakai?",
    "a": "Secukupnya untuk menopang argumen kebijakan: struktur biaya listrik, LCOE, elastisitas, analisis biaya-manfaat, dan dampak fiskal. Fokusnya pada hitungan yang bisa dijelaskan kepada pengambil keputusan, bukan model ekonomi yang rumit."
   }
  ],
  "terkait": [
   "S17",
   "S11",
   "S10"
  ],
  "hasil": {
   "P1": [
    "Peta kerangka hukum dan kelembagaan sektor energi",
    "Ringkasan isi RUKN dan RUPTL untuk satu sistem atau wilayah",
    "Model dampak perubahan tarif terhadap konsumsi dan subsidi",
    "Policy brief berbasis data dengan opsi dan rekomendasi"
   ],
   "P2": [
    "Usulan desain pasar dan skema pengadaan pembangkit",
    "Analisis kebijakan harga EBT dengan perbandingan opsinya",
    "Laporan evaluasi satu program energi daerah dengan indikator dan temuan",
    "Penilaian pembiayaan hijau dan risiko iklim untuk satu rencana investasi"
   ]
  }
 },
 "S20": {
  "situasi": [
   "Klien EPC meminta bukti bahwa rating breaker panel utama masih cukup setelah penambahan trafo kedua.",
   "Motor 1 MW yang akan dipasang dikhawatirkan menurunkan tegangan bus saat start dan mengganggu beban lain.",
   "Label arc flash di switchgear lama tidak berlaku lagi karena setting relai sudah diubah tanpa dokumen."
  ],
  "jawaban": "Studi sistem tenaga menghitung kondisi jaringan sebelum dibangun atau diubah: aliran daya, hubung singkat, koordinasi proteksi, arc flash, harmonisa, dan start motor. Pelatihan ini melatih cara membangun model dari data nameplate dan SLD, menjalankan perhitungan, dan menulis laporan dengan asumsi yang bisa diperiksa klien.",
  "acuanDetail": [
   "IEC 60909: arus hubung singkat dengan faktor tegangan c dan arus awal simetris",
   "ANSI/IEEE C37: duty momentary dan interrupting pemutus tenaga",
   "IEEE 1584-2018: energi insiden arc flash, konfigurasi elektroda dan enclosure",
   "IEEE 519: batas distorsi harmonisa",
   "IEEE 80: grounding gardu, GPR, tegangan sentuh dan tegangan langkah",
   "SKKNI 220/2019, 305/2019 dan 307/2019: aliran daya dan hubung singkat hanya sebagai pengetahuan pendukung"
  ],
  "contoh": {
   "judul": "Perkiraan cepat arus hubung singkat di sisi 0,4 kV trafo",
   "soal": "Trafo 2.000 kVA, 20/0,4 kV, impedansi uk = 6%. Abaikan impedansi sumber sebagai asumsi konservatif. Berapa arus hubung singkat tiga fasa di terminal 0,4 kV?",
   "langkah": [
    "Arus nominal sisi 0,4 kV = 2.000 / (√3 × 0,4) = 2.887 A, dengan √3 ≈ 1,732.",
    "Isc = In / uk = 2.887 / 0,06 = 48.113 A.",
    "Perhitungan IEC 60909 lengkap menambahkan impedansi sumber dan faktor tegangan c, jadi angka ini dipakai sebagai cek awal."
   ],
   "hasil": "Arus hubung singkat ≈ 48,1 kA di terminal 0,4 kV trafo.",
   "cek": {
    "rumus": "2000/(Math.sqrt(3)*0.4*0.06)/1000",
    "nilai": 48.1
   }
  },
  "faq": [
   {
    "q": "Apakah saya perlu lisensi ETAP atau DIgSILENT untuk mengikuti materi?",
    "a": "Tidak untuk memahami konsepnya. Contoh hitung dan latihan bisa diikuti tanpa lisensi. Untuk proyek nyata kamu tetap memakai perangkat lunak yang dipakai perusahaan atau klien, dan materi menjelaskan alur kerja umum di perangkat lunak studi."
   },
   {
    "q": "Mengapa hasil hitung tangan berbeda dari hasil perangkat lunak?",
    "a": "Hitung tangan biasanya mengabaikan impedansi sumber, kontribusi motor, atau faktor tegangan c, sedangkan perangkat lunak memasukkan semuanya. Hitung tangan tetap berguna untuk memeriksa apakah hasil simulasi masuk akal sebelum laporan dikirim."
   }
  ],
  "terkait": [
   "S4",
   "S8",
   "S10"
  ],
  "hasil": {
   "P1": [
    "Daftar data nameplate trafo, kabel, motor dan pengaman dari survei lapangan",
    "Basis data jaringan pabrik yang siap dimasukkan ke perangkat lunak studi",
    "Laporan validasi model berisi perbandingan hasil hitung dengan hasil ukur"
   ],
   "P2": [
    "Laporan studi lengkap fasilitas industri dengan asumsi dan rekomendasi",
    "Tabel tegangan bus, pembebanan dan arus hubung singkat per bus",
    "Kurva TCC koordinasi proteksi dan tabel setting relai",
    "Perhitungan energi insiden arc flash dan data untuk label peringatan"
   ],
   "P3": [
    "Studi interkoneksi PLTS 50 MW: aliran daya, hubung singkat dan daya reaktif",
    "Matriks kepatuhan grid code per persyaratan teknis",
    "Ringkasan analisis dinamika pembangkit berbasis inverter",
    "Rencana kasus simulasi EMT dasar untuk fenomena switching"
   ],
   "P4": [
    "Rancangan kolektor PLTS dan PLTB beserta diagram P-Q di titik sambung",
    "Perhitungan BESS untuk ramp-rate, peak shaving dan koordinasi pumped storage",
    "Matriks kasus LVRT, HVRT dan osilasi subsinkron pada SCR minimum",
    "Laporan benchmarking model RMS dan EMT serta program energisasi pertama"
   ]
  }
 },
 "S21": {
  "situasi": [
   "Tekanan kepala sumur produksi turun dari bulan ke bulan dan kamu perlu menilai apakah penyebabnya decline reservoir atau scaling di pipa.",
   "Detektor H2S di area kondensor berbunyi dan kamu harus tahu batas paparan, APD dan jalur evakuasi yang benar.",
   "Investor menanyakan berapa MW yang bisa dihasilkan satu sumur dan kamu perlu menghitungnya dari laju alir dan entalpi fluida."
  ],
  "jawaban": "Panas bumi memanfaatkan fluida panas dari reservoir bawah tanah yang dialirkan lewat sumur ke separator, lalu uapnya memutar turbin PLTP. Pelatihan ini melatih kamu memahami sistem hidrotermal dan sumur, mengoperasikan fasilitas permukaan dengan aman, menyusun neraca massa dan energi, serta menilai risiko dan keekonomian proyek.",
  "acuanDetail": [
   "SKKNI 206/2023: unit kompetensi steam field (lapangan uap) panas bumi",
   "SKKNI 74/2017: kompetensi bidang geologi panas bumi",
   "SKKNI 126/2017: kompetensi bidang geokimia panas bumi",
   "SKKNI 93/2018: kompetensi bidang geofisika panas bumi",
   "SKKNI 307/2019: memuat unit kompetensi untuk PLTP di bidang pembangkit",
   "UU 21/2014 tentang Panas Bumi: dasar WKP, perizinan dan pengusahaan panas bumi"
  ],
  "contoh": {
   "judul": "Perkiraan daya PLTP single flash dari satu sumur",
   "soal": "Sumur produksi mengalirkan fluida dua fasa 50 kg/s dengan entalpi 1.100 kJ/kg ke separator 7 bar abs. Konsumsi uap spesifik turbin 2 kg/s per MW. Berapa perkiraan daya listriknya? (angka ilustrasi)",
   "langkah": [
    "Dari tabel uap pada 7 bar abs: hf = 697 kJ/kg dan hfg = 2.066 kJ/kg",
    "Fraksi uap = (1.100 − 697) ÷ 2.066 ≈ 0,195",
    "Laju uap = 50 kg/s × 0,195 ≈ 9,75 kg/s; sisanya brine untuk reinjeksi",
    "Daya = 9,75 kg/s ÷ 2 kg/s per MW ≈ 4,88 MW"
   ],
   "hasil": "Perkiraan daya sekitar 4,88 MW dari satu sumur",
   "cek": {
    "rumus": "50*(1100-697)/2066/2",
    "nilai": 4.88
   }
  },
  "faq": [
   {
    "q": "Apa beda siklus flash dan binary?",
    "a": "Siklus flash memisahkan uap dari fluida panas bumi lalu memakainya langsung untuk memutar turbin, cocok untuk reservoir bertemperatur tinggi. Siklus binary memakai panas fluida untuk menguapkan fluida kerja lain bertitik didih rendah, sehingga bisa memanfaatkan reservoir bertemperatur lebih rendah."
   },
   {
    "q": "Mengapa scaling silika menjadi masalah di PLTP?",
    "a": "Saat brine didinginkan atau tekanannya diturunkan, silika terlarut bisa mengendap di pipa, separator dan sumur reinjeksi. Endapan ini mengurangi aliran dan kapasitas reinjeksi, sehingga suhu dan tekanan operasi dipilih dengan memperhatikan indeks saturasi silika."
   }
  ],
  "terkait": [
   "S7",
   "S20",
   "S19"
  ],
  "hasil": {
   "P1": [
    "Prosedur operasi harian unit PLTP: separator, scrubber, turbin, generator dan kondensor",
    "Lembar pemantauan parameter sumur dan fasilitas permukaan",
    "Prosedur K3 gas H2S: pemantauan, APD dan evakuasi",
    "Catatan pengelolaan brine dan dampak lingkungan di area unit"
   ],
   "P2": [
    "Neraca massa dan energi PLTP dari kepala sumur sampai kondensor",
    "Perbandingan siklus flash dan binary untuk satu kondisi fluida",
    "Analisis kinerja turbin dan kondensor beserta rekomendasi perbaikan",
    "Rencana penanganan scaling dan korosi pada fasilitas permukaan"
   ],
   "P3": [
    "Pra-studi kelayakan PLTP 20 MW dengan perkiraan tarif dan arus kas",
    "Penilaian risiko eksplorasi untuk keputusan lanjut atau berhenti",
    "Ringkasan tahapan WKP dan perizinan panas bumi"
   ]
  }
 },
 "S22": {
  "situasi": [
   "Unit penangkapan amina menangkap CO2 di bawah target dan kamu harus memeriksa laju sirkulasi pelarut, suhu dan kebutuhan steam.",
   "Sebuah pabrik pupuk ingin tahu berapa ton CO2 per tahun yang bisa ditangkap dan berapa biaya per tonnya.",
   "Operator pipa CO2 menemukan kadar air di atas spesifikasi dan kamu perlu menjelaskan risiko korosinya serta langkah dehidrasi."
  ],
  "jawaban": "CCUS menangkap CO2 dari sumber emisi seperti PLTU, semen atau kilang, lalu mengompresi, mengangkut dan menyimpannya di formasi geologi atau memanfaatkannya menjadi produk. Pelatihan ini melatih kamu menghitung dan mengoperasikan unit penangkapan, merancang kompresi dan pipa, menyusun pemantauan penyimpanan, serta menilai biaya per ton dan regulasinya.",
  "acuanDetail": [
   "SKKNI 293/2025: validasi dan verifikasi aksi mitigasi sektor energi, termasuk unit penyimpanan karbon",
   "Perpres 14/2024: kerangka penyelenggaraan CCS di Indonesia",
   "Permen ESDM 2/2023: CCS/CCUS pada kegiatan usaha hulu migas",
   "ISO 27914: penyimpanan geologi CO2",
   "London Protocol: aturan internasional untuk ekspor CO2 dan penyimpanan di bawah dasar laut",
   "Insentif 45Q: kredit pajak penangkapan karbon di Amerika Serikat, sebagai pembanding kebijakan"
  ],
  "contoh": {
   "judul": "CO2 tertangkap per tahun dari unit penangkapan amina",
   "soal": "Gas buang sebuah unit PLTU membawa 250 ton CO2 per jam. Unit amina menangkap 90% CO2 dan beroperasi 7.000 jam per tahun. Berapa CO2 yang tertangkap per tahun? (angka ilustrasi)",
   "langkah": [
    "CO2 tertangkap per jam = 250 t/jam × 0,90 = 225 t/jam",
    "Per tahun = 225 t/jam × 7.000 jam = 1.575.000 ton",
    "Jika panas regenerasi pelarut 3,5 GJ per ton CO2, unit perlu 225 × 3,5 = 787,5 GJ panas per jam"
   ],
   "hasil": "Sekitar 1,575 juta ton CO2 tertangkap per tahun",
   "cek": {
    "rumus": "250*0.9*7000/1000000",
    "nilai": 1.575
   }
  },
  "faq": [
   {
    "q": "Apa beda CCS dan CCUS?",
    "a": "CCS menangkap CO2 lalu menyimpannya secara permanen di formasi geologi seperti akuifer salin atau reservoir migas terkuras. CCUS menambahkan opsi pemanfaatan, misalnya untuk EOR, urea, metanol atau beton. Tidak semua pemanfaatan menyimpan CO2 secara permanen."
   },
   {
    "q": "Mengapa CO2 diangkut dalam kondisi cair atau superkritis?",
    "a": "Di atas titik kritisnya, CO2 memiliki densitas tinggi seperti cairan tetapi mengalir seperti gas, sehingga volume yang diangkut per pipa jauh lebih besar. Karena itu CO2 dikeringkan dan dikompresi dulu sebelum masuk pipa, agar tidak korosif dan tetap satu fasa."
   }
  ],
  "terkait": [
   "S11",
   "S14",
   "S19"
  ],
  "hasil": {
   "P1": [
    "Log operasi harian unit penangkapan amina dengan neraca CO2",
    "Lembar pemantauan kompresi dan pipa CO2: tekanan, suhu dan kadar air",
    "Perhitungan konsentrasi CO2 dalam gas buang dan laju CO2 tertangkap",
    "Checklist keselamatan CO2: risiko asfiksia, deteksi dan tanggap darurat"
   ],
   "P2": [
    "Konsep CCS untuk satu sumber emisi industri, dari penangkapan sampai penyimpanan",
    "Perbandingan teknologi penangkapan post-combustion, pre-combustion dan oxy-fuel",
    "Desain awal train kompresi dan diameter pipa CO2",
    "Rencana MMV penyimpanan dan perhitungan biaya per ton CO2"
   ],
   "P3": [
    "Kajian bisnis hub CCS dengan alokasi peran dan risiko antar mata rantai",
    "Ringkasan regulasi CCS/CCUS nasional yang berlaku bagi proyek",
    "Analisis keterkaitan proyek CCS dengan harga dan pasar karbon"
   ]
  }
 },
 "S23": {
  "situasi": [
   "Pelanggan colocation ingin menaikkan rak dari 8 kW ke 30 kW untuk server GPU, dan kamu harus menilai daya serta pendinginnya.",
   "Uji bulanan genset gagal karena ATS tidak transfer, padahal baterai UPS hanya bertahan beberapa menit.",
   "Manajemen meminta PUE turun, tetapi data meter beban IT dan beban fasilitas belum dipisah."
  ],
  "jawaban": "Daya data center dirancang agar beban IT tetap menyala saat sumber utama padam atau satu peralatan gagal. Pelatihan ini melatih penelusuran rantai daya dari utilitas sampai rak, operasi UPS dan genset, perancangan redundansi N+1 dan 2N, perhitungan PUE, sampai integrated systems test.",
  "acuanDetail": [
   "SKKNI 45/2015 Pengelolaan Pusat Data: unit manajemen, tanpa unit UPS atau genset",
   "Tier I sampai IV Uptime Institute: klasifikasi redundansi dan availability",
   "TIA-942: standar infrastruktur data center",
   "ISO/IEC 22237 dan EN 50600: fasilitas dan infrastruktur data center",
   "PUE, WUE dan CUE: indikator efisiensi dari data meter fasilitas",
   "SNI, PUIL dan SLO: persyaratan instalasi listrik data center di Indonesia"
  ],
  "contoh": {
   "judul": "Menghitung PUE dari data meter bulanan",
   "soal": "Dalam sebulan, meter utama data center mencatat 864.000 kWh. Meter beban IT di sisi keluaran UPS mencatat 600.000 kWh. Berapa PUE fasilitas ini?",
   "langkah": [
    "Energi non-IT (pendingin, rugi UPS, penerangan) = 864.000 − 600.000 = 264.000 kWh.",
    "PUE = energi total fasilitas / energi IT = 864.000 / 600.000 = 1,44."
   ],
   "hasil": "PUE = 1,44, artinya setiap 1 kWh beban IT membutuhkan 0,44 kWh tambahan untuk fasilitas.",
   "cek": {
    "rumus": "864000/600000",
    "nilai": 1.44
   }
  },
  "faq": [
   {
    "q": "Apa beda redundansi N+1 dan 2N?",
    "a": "N+1 menambah satu unit cadangan di atas kebutuhan, misalnya 4 modul UPS untuk beban yang cukup dilayani 3 modul. 2N menyediakan dua jalur lengkap A dan B yang masing-masing sanggup memikul seluruh beban, sehingga satu jalur bisa dipadamkan untuk pemeliharaan."
   },
   {
    "q": "Seberapa dalam materi pendinginan dibahas?",
    "a": "Pendinginan dibahas sejauh hubungannya dengan daya: beban listrik pendingin, PUE, containment, dan kebutuhan rak berdensitas tinggi seperti pendinginan cair. Perancangan mekanikal rinci seperti pemilihan chiller di luar fokus pelatihan ini."
   }
  ],
  "terkait": [
   "S20",
   "S15",
   "S1"
  ],
  "hasil": {
   "P1": [
    "Laporan uji beban genset dan ATS dengan data pengukuran",
    "MOP tertulis untuk satu pekerjaan pemeliharaan UPS atau genset",
    "Peta rantai daya dari utilitas sampai PDU rak",
    "Daftar alarm DCIM kritis beserta respons awalnya"
   ],
   "P2": [
    "Desain daya data center 1 MW dengan SLD jalur A dan B",
    "Perhitungan kapasitas UPS, runtime baterai dan genset",
    "Analisis redundansi dan titik kegagalan tunggal terhadap tier yang dituju",
    "Perhitungan PUE serta neraca beban listrik dan pendinginan"
   ],
   "P3": [
    "Rencana IST lengkap level 1–5 dengan skenario kegagalan",
    "Matriks kapasitas daya dan pendinginan per ruang data",
    "Penilaian risiko dan keandalan dengan reliability block diagram"
   ]
  }
 },
 "S24": {
  "situasi": [
   "Pabrik sudah menjalankan ISO 14001 dan 45001 terpisah, lalu diminta menambah ISO 50001 tanpa menggandakan dokumen dan audit.",
   "Audit internal SMEn dijadwalkan bulan depan, dan kamu harus menyiapkan rencana audit, daftar periksa, dan sampling.",
   "Kompresor bekerja hampir terus-menerus walau produksi berhenti, dan kamu diminta menghitung kerugian akibat kebocoran udara tekan."
  ],
  "jawaban": "Sistem manajemen ISO memberi kerangka rencana, kerja, periksa, dan perbaikan untuk energi, aset, lingkungan, dan K3. Pelatihan ini melatih audit internal SMEn, penerapan ISO 55001, 14001, dan 45001, integrasi keempatnya dalam satu sistem, asesmen sistem utilitas dengan life cycle costing, serta inventarisasi dan pengurangan emisi.",
  "acuanDetail": [
   "ISO 50001 dan ISO 50003: sistem manajemen energi dan dasar sertifikasinya",
   "ISO 55001: persyaratan sistem manajemen aset dan keputusan siklus hidup",
   "ISO 14001: aspek lingkungan, kewajiban penaatan, dan pengendalian operasional",
   "ISO 45001: identifikasi bahaya, risiko K3, dan partisipasi pekerja",
   "Struktur harmonis: peta silang klausul ISO 50001, 55001, 14001, dan 45001",
   "Belum ada SKKNI auditor ISO; lead auditor lewat skema internasional, bukan pelatihan ini"
  ],
  "contoh": {
   "judul": "Memperkirakan kebocoran udara tekan dengan uji beban",
   "soal": "Saat produksi berhenti, kompresor 75 kW tetap bekerja: 40 detik berbeban dan 60 detik tanpa beban per siklus. Sistem beroperasi 8.000 jam per tahun. Berapa perkiraan energi yang terbuang karena bocor? (angka contoh)",
   "langkah": [
    "Porsi kebocoran = waktu berbeban / waktu siklus = 40 / (40 + 60) = 0,4.",
    "Daya untuk kebocoran ≈ 0,4 × 75 kW = 30 kW.",
    "Energi terbuang = 30 kW × 8.000 jam = 240.000 kWh per tahun."
   ],
   "hasil": "Sekitar 240.000 kWh per tahun terbuang karena kebocoran, perkiraan awal sebelum pengukuran rinci.",
   "cek": {
    "rumus": "40/(40+60)*75*8000",
    "nilai": 240000
   }
  },
  "faq": [
   {
    "q": "Apakah harus menguasai keempat standar ISO sekaligus?",
    "a": "Tidak. Kamu bisa mulai dari bagian yang paling dekat dengan pekerjaanmu, misalnya audit internal SMEn atau asesmen sistem utilitas. Integrasi sistem lebih berguna bila organisasimu sudah menjalankan lebih dari satu sistem manajemen."
   },
   {
    "q": "Apa manfaat memadukan beberapa sistem manajemen?",
    "a": "Keempat standar memakai struktur harmonis yang sama, sehingga konteks, kebijakan, risiko, audit internal, dan tinjauan manajemen bisa dikerjakan sekali untuk semua. Dokumen lebih sedikit, audit lebih ringkas, dan keputusan energi, aset, lingkungan, serta K3 tidak saling bertabrakan."
   }
  ],
  "terkait": [
   "S6",
   "S11",
   "S8"
  ],
  "hasil": {
   "L3": [
    "Program dan rencana audit internal SMEn dengan daftar periksa dan sampling",
    "Catatan temuan audit, laporan, dan rencana tindak lanjut",
    "Rencana penerapan sistem manajemen energi bertahap untuk UMKM",
    "Perhitungan penghematan energi di tingkat organisasi"
   ],
   "L4": [
    "Peta silang klausul ISO 50001, 55001, 14001, dan 45001",
    "Daftar aspek lingkungan, bahaya K3, dan kewajiban penaatan beserta pengendaliannya",
    "Rancangan kebijakan, risiko, dan peluang untuk sistem manajemen terintegrasi",
    "Rencana audit terintegrasi, agenda tinjauan manajemen, dan peta jalan penerapan"
   ],
   "L5": [
    "Analisis life cycle cost untuk pilihan aset atau sistem energi",
    "Model finansial proyek efisiensi energi: arus kas, NPV, dan payback",
    "Asesmen energi sistem udara tekan, pompa, motor, fan, atau uap dengan estimasi hemat",
    "Rekomendasi optimasi operasi boiler dan sistem uap"
   ],
   "L6": [
    "Inventarisasi gas rumah kaca organisasi",
    "Penilaian klaim netral karbon beserta bukti pendukungnya",
    "Peta jalan dekarbonisasi organisasi dengan target pengurangan emisi",
    "Rencana sistem manajemen efisiensi air"
   ]
  }
 }
};
