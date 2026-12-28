/* ============================================================
   PANDUAN LAB — Electra Skill Academy
   Satu entri per lab runtime: untuk apa lab ini (tujuan), cara
   mengerjakannya langkah demi langkah (langkah), pemahaman yang
   didapat setelah berhasil (hasil), dan dua soal singkat sebagai
   bukti paham (uji). Dimuat bersama /data/sim-builders.js hanya
   saat sebuah lab dibuka, jadi tidak membebani halaman utama.

   Bentuk entri:
   'id-lab': {
     tujuan : 'Untuk apa lab ini dikerjakan (1–2 kalimat).',
     langkah: ['Langkah 1 …', 'Langkah 2 …'],        // 3–8 langkah
     hasil  : ['Setelah berhasil kamu paham …'],      // ≥ 3 poin
     uji    : [{ q: 'Pertanyaan', o: ['A','B','C'], j: 0 }] // 2 soal
   }
   Kunci cadangan: 'wiring-*' (16 Wiring Trainer) dan 'capbank-*'
   bila id spesifik tidak ada.
   ============================================================ */
window.LAB_PANDUAN = {

/* ───────────── 18 LAB HANDS-ON (di dalam halaman) ───────────── */

'conduit-fill': {
  tujuan: 'Belajar menentukan ukuran pipa konduit yang benar. Pipa yang terlalu penuh membuat kabel panas dan sulit ditarik; pipa yang terlalu besar memboroskan biaya.',
  langkah: [
    'Pada papan lab, pilih menu "Ukuran konduit" lalu pilih 20 mm. Awalnya sudah ada 4 kabel 2,5 mm²; lihat angka "Fill Konduit" dan tulisan di tengah lingkaran.',
    'Tekan "+ tambah" pada baris kabel 2,5 mm² dua kali. Lihat "Fill Konduit" dan "Jumlah Kabel" naik.',
    'Tekan "+ tambah" pada kabel 4 mm², lalu kabel 10 mm², satu per satu. Perhatikan kapan status berubah dari hijau (AMAN) menjadi merah (LEBIH).',
    'Saat merah (melebihi "Batas Fill"), naikkan "Ukuran konduit" satu tingkat (20 → 25 → 32 mm) sampai kembali hijau.',
    'Coba sebaliknya: kurangi kabel dengan "− kurangi" dan turunkan ukuran pipa sampai tepat di bawah batas.'
  ],
  hasil: [
    'Batas isi konduit dihitung dari luas penampang kabel dibanding luas dalam pipa, bukan dari jumlah kabelnya saja.',
    'Batas 40% untuk tiga kabel atau lebih dipakai agar kabel bisa membuang panas dan mudah ditarik saat pemasangan.',
    'Menaikkan satu ukuran konduit sering lebih murah daripada mengganti kabel yang rusak karena panas.'
  ],
  uji: [
    { q: 'Apa yang terjadi bila konduit diisi melebihi batas fill?', o: ['Kabel sulit ditarik dan mudah panas', 'Kabel lebih dingin karena rapat', 'Tegangan naik'], j: 0 },
    { q: 'Cara paling tepat ketika fill konduit sudah merah?', o: ['Kecilkan MCB', 'Naikkan ukuran konduit', 'Tambah kabel netral'], j: 1 }
  ]
},

'panel-schedule': {
  tujuan: 'Menyusun daftar beban sebuah panel dan membagi bebannya rata ke fasa R, S, dan T. Beban yang timpang membuat netral panas dan tegangan tidak seimbang.',
  langkah: [
    'Tekan "+ Lampu 0.5kW" beberapa kali. Lihat beban masuk bergantian ke fasa R, S, T (auto-balance).',
    'Tambahkan "+ AC 1.5kW" dan "+ Motor 3kW". Perhatikan angka "Imbalance" berubah.',
    'Geser "Faktor diversitas" dari 1,0 ke 0,7. Bandingkan "Total Tersambung" dengan "Demand".',
    'Baca rekomendasi "MCB Utama". Tambah beban lagi sampai rekomendasinya naik satu tingkat.',
    'Tekan "↶ Hapus terakhir" untuk menurunkan imbalance di bawah 10%, lalu catat susunan akhirnya.'
  ],
  hasil: [
    'Demand (kebutuhan nyata) lebih kecil dari total tersambung karena tidak semua beban menyala bersamaan; inilah faktor diversitas.',
    'MCB utama dipilih dari demand per fasa terbesar, bukan dari jumlah semua beban.',
    'Imbalance di bawah 10% menjaga arus netral kecil dan tegangan tiap fasa tetap stabil.'
  ],
  uji: [
    { q: 'Mengapa demand panel lebih kecil daripada total beban tersambung?', o: ['Karena kabel panjang', 'Karena MCB membatasi', 'Karena tidak semua beban menyala bersamaan'], j: 2 },
    { q: 'Akibat beban tiga fasa yang timpang?', o: ['Arus netral membesar dan tegangan tidak seimbang', 'Frekuensi turun', 'Daya reaktif hilang'], j: 0 }
  ]
},

'harmonics-thd': {
  tujuan: 'Melihat bagaimana harmonik merusak bentuk gelombang arus dan membandingkannya dengan batas IEEE 519. Pabrik dengan banyak inverter dan UPS wajib memahami ini.',
  langkah: [
    'Awalnya hanya orde 3 yang aktif (30%), sehingga THD tinggi dan status "GAGAL". Matikan orde 3 (klik tombolnya) sampai semua orde nonaktif: gelombang kembali sinus murni dan THD ≈ 0%.',
    'Aktifkan "orde 5", lalu geser "Amplitudo orde-5" ke 20%. Lihat gelombang mulai bergerigi.',
    'Aktifkan "orde 3" dan "orde 7". Baca "THD Arus" dan "Crest Factor" setiap kali menambah orde.',
    'Perhatikan status "IEEE 519" (LULUS / BATAS / GAGAL): cari kombinasi amplitudo yang tepat di bawah batas 5%.',
    'Turunkan amplitudo satu per satu sampai status kembali LULUS, lalu bandingkan orde mana yang paling berpengaruh.'
  ],
  hasil: [
    'THD adalah perbandingan seluruh harmonik terhadap gelombang dasar; makin besar, makin panas kabel, trafo, dan netral.',
    'Harmonik orde 3 (dan kelipatannya) menumpuk di penghantar netral pada sistem tiga fasa.',
    'Crest factor di atas 1,41 menandakan arus puncak yang jauh lebih tinggi dari nilai rms-nya, penyebab MCB trip tanpa beban lebih.'
  ],
  uji: [
    { q: 'Harmonik orde berapa yang paling membebani kabel netral?', o: ['Orde 5', 'Orde 3', 'Orde 11'], j: 1 },
    { q: 'THD yang tinggi menyebabkan…', o: ['Tegangan naik permanen', 'Faktor daya jadi 1', 'Pemanasan berlebih pada trafo dan kabel'], j: 2 }
  ]
},

'feeder-restore': {
  tujuan: 'Berlatih cara dispatcher memulihkan listrik pelanggan saat ada gangguan di penyulang: gangguan diisolasi, pelanggan yang sehat dipindah ke feeder cadangan.',
  langkah: [
    'Baca peta jaringan (seksi S1–S5). Klik salah satu seksi, misalnya S3, untuk memicu gangguan: seksi itu jadi merah dan angka "Padam" muncul.',
    'Buka sectionalizer di sisi hulu dan hilir seksi yang terganggu (klik saklarnya) sehingga gangguan terisolasi.',
    'Tutup kembali pemutus hulu agar seksi di depan gangguan kembali menyala.',
    'Tekan "Tutup Tie-Switch (feeder B)" untuk menyuplai seksi di belakang gangguan dari feeder cadangan.',
    'Baca "Dipulihkan" dan "Indeks SAIDI". Tekan "⟲ Reset jaringan" dan ulangi dengan urutan yang lebih cepat.'
  ],
  hasil: [
    'Gangguan harus diisolasi dari dua sisi dulu sebelum tie-switch ditutup, kalau tidak feeder cadangan ikut trip.',
    'Makin cepat langkah isolasi dan pemindahan, makin kecil SAIDI (lama padam rata-rata per pelanggan).',
    'Skema ini disebut FLISR (Fault Location, Isolation, and Service Restoration), inti dari jaringan distribusi pintar.'
  ],
  uji: [
    { q: 'Apa yang harus dilakukan sebelum menutup tie-switch?', o: ['Mengisolasi seksi gangguan dari dua sisi', 'Mematikan seluruh feeder', 'Menambah pelanggan'], j: 0 },
    { q: 'SAIDI mengukur…', o: ['Tegangan rata-rata', 'Lama padam rata-rata per pelanggan', 'Jumlah trafo'], j: 1 }
  ]
},

'regression-trend': {
  tujuan: 'Memahami garis tren (regresi linear) dengan cara paling sederhana: menaruh titik data sendiri dan melihat garis terbaik yang dihitung komputer.',
  langkah: [
    'Tekan "Contoh data tren" untuk memuat titik contoh, lalu baca "Slope (m)" dan "R²".',
    'Klik kanvas untuk menambah titik yang jauh dari garis. Perhatikan R² turun.',
    'Tekan "↶ Hapus titik" untuk membuang titik pencilan tadi; R² naik lagi.',
    'Tekan "⟲ Kosongkan" lalu buat sendiri 6 titik yang hampir segaris; usahakan R² di atas 0,95.',
    'Baca "Proyeksi x=11": itulah perkiraan nilai berikutnya dari tren yang kamu buat.'
  ],
  hasil: [
    'Slope menunjukkan seberapa cepat nilai naik atau turun per satuan x, misalnya tambahan kW per derajat suhu.',
    'R² mendekati 1 berarti garis menjelaskan data dengan baik; satu pencilan saja bisa menjatuhkannya.',
    'Proyeksi hanya dapat dipercaya bila tren memang linear dan data cukup banyak.'
  ],
  uji: [
    { q: 'R² yang mendekati 1 berarti…', o: ['Data acak', 'Slope nol', 'Garis cocok dengan data'], j: 2 },
    { q: 'Satu titik pencilan yang jauh dari garis akan membuat R²…', o: ['Turun', 'Naik', 'Tetap'], j: 0 }
  ]
},

'anomaly-zscore': {
  tujuan: 'Belajar mendeteksi data janggal pada profil beban 24 jam dengan z-score, dasar dari sistem pemantau meter dan deteksi pencurian listrik.',
  langkah: [
    'Pilih "Skenario data" → "Normal + 2 spike". Lihat dua titik menonjol pada grafik.',
    'Baca "Rata-rata" dan "Std Dev". Geser "Ambang z-score" ke 2,0; titik yang ditandai "Anomali" muncul.',
    'Naikkan ambang ke 3,0. Amati anomali yang hilang, lalu turunkan ke 1,5 dan lihat titik normal ikut tertangkap.',
    'Ganti skenario ke "Pencurian (drop malam)". Cari ambang yang menangkap penurunan malam tanpa alarm palsu.',
    'Tekan "Acak ulang" beberapa kali dan uji apakah ambang pilihanmu tetap bekerja.'
  ],
  hasil: [
    'Z-score menyatakan seberapa jauh sebuah nilai dari rata-rata, dalam satuan simpangan baku.',
    'Ambang rendah menangkap lebih banyak anomali tetapi menghasilkan alarm palsu; ambang tinggi bisa melewatkan kejadian nyata.',
    'Pola pencurian sering tampak sebagai penurunan konsumsi yang konsisten pada jam tertentu, bukan lonjakan.'
  ],
  uji: [
    { q: 'Z-score = 3 artinya nilai itu…', o: ['Tiga kali rata-rata', 'Tiga simpangan baku dari rata-rata', 'Tiga persen anomali'], j: 1 },
    { q: 'Menurunkan ambang z-score akan…', o: ['Mengubah rata-rata', 'Mengurangi deteksi', 'Menambah alarm palsu'], j: 2 }
  ]
},

'lighting-retrofit': {
  tujuan: 'Menghitung untung-rugi mengganti lampu lama dengan LED, seperti yang dilakukan auditor energi saat menyusun proposal penghematan.',
  langkah: [
    'Tekan "+ 10× Pijar 60W" dua kali dan "+ 10× TL 40W" sekali; lihat "Hemat Daya" bertambah.',
    'Atur "Jam nyala / hari" menjadi 10 jam dan "Tarif (Rp/kWh)" sesuai tarif bisnis (≈ Rp1.700).',
    'Baca "Hemat Biaya" per tahun, "Payback", dan "CO₂ Turun".',
    'Tambahkan "+ 5× HPL-N 250W" (lampu industri). Bandingkan payback-nya dengan lampu pijar.',
    'Ubah jam nyala ke 4 jam. Perhatikan payback memanjang: proyek retrofit bergantung pada lama pemakaian.'
  ],
  hasil: [
    'Penghematan energi = selisih watt × jumlah lampu × jam nyala; lampu yang menyala lama paling untung diganti.',
    'Payback dihitung dari biaya penggantian dibagi hemat biaya per tahun; di bawah 2 tahun umumnya layak.',
    'Pengurangan CO₂ diperoleh dari kWh yang dihemat dikali faktor emisi jaringan Indonesia.'
  ],
  uji: [
    { q: 'Faktor yang paling memperpendek payback retrofit LED?', o: ['Jam nyala yang panjang', 'Warna cahaya', 'Merek lampu'], j: 0 },
    { q: 'Payback 1,5 tahun artinya…', o: ['Lampu rusak setelah 1,5 tahun', 'Biaya ganti kembali dari penghematan dalam 1,5 tahun', 'Tarif naik 1,5 kali'], j: 1 }
  ]
},

'loto-sequence': {
  tujuan: 'Menghafal dan memahami urutan Lock-Out Tag-Out sampai jadi refleks. Urutan yang salah di lapangan bisa berarti kesetrum atau mesin menyala tiba-tiba.',
  langkah: [
    'Baca daftar langkah yang tersedia di "Pilih langkah berikutnya (urut benar)".',
    'Mulai dari pemberitahuan ke semua pekerja yang terdampak, lalu identifikasi semua sumber energi.',
    'Lanjutkan: matikan peralatan secara normal, isolasi sumber energi, pasang gembok dan label.',
    'Lepaskan energi tersimpan (kapasitor, pegas, tekanan), lalu verifikasi nol energi dengan mencoba start dan mengukur tegangan.',
    'Bila salah urutan, lab akan reset. Ulangi sampai "Langkah Benar" penuh tanpa reset, minimal dua kali berturut-turut.'
  ],
  hasil: [
    'Verifikasi nol energi adalah langkah yang tidak boleh dilewati; gembok saja tidak membuktikan alat aman.',
    'Energi tersimpan (kapasitor bank, pegas, tekanan hidraulik) bisa mencederai walau listrik sudah diputus.',
    'Gembok dipasang oleh setiap orang yang bekerja, dan hanya pemasangnya yang boleh melepas.'
  ],
  uji: [
    { q: 'Langkah yang membuktikan peralatan benar-benar aman dikerjakan?', o: ['Memasang label', 'Memberi tahu supervisor', 'Verifikasi nol energi (uji tegangan, coba start)'], j: 2 },
    { q: 'Siapa yang boleh melepas gembok LOTO?', o: ['Orang yang memasangnya', 'Siapa saja yang punya kunci', 'Operator shift berikutnya'], j: 0 }
  ]
},

'pid-tuning': {
  tujuan: 'Merasakan langsung pengaruh Kp, Ki, dan Kd terhadap respons sistem, sehingga tidak lagi menala PID dengan menebak.',
  langkah: [
    'Mulai dengan Ki = 0 dan Kd = 0. Naikkan "Kp" perlahan; lihat respons makin cepat tetapi mulai berosilasi.',
    'Perhatikan "Steady Error": dengan Kp saja, keluaran tidak pernah tepat di target.',
    'Tambahkan "Ki" sedikit demi sedikit sampai steady error ≈ 0. Amati "Overshoot" ikut naik.',
    'Tambahkan "Kd" untuk meredam overshoot dan memperpendek "Settling Time".',
    'Ganti "Plant (sistem)" ke yang lebih lambat, lalu ulangi penalaan. Catat perbedaan angka Kp/Ki/Kd yang dibutuhkan.'
  ],
  hasil: [
    'P membuat respons cepat, I menghilangkan sisa kesalahan, D meredam osilasi; tiap bagian punya tugas sendiri.',
    'Kp terlalu besar membuat sistem berosilasi; Ki terlalu besar memperbesar overshoot.',
    'Nilai PID tidak universal: sistem yang lambat (misal suhu tangki) butuh penalaan berbeda dari yang cepat (aliran).'
  ],
  uji: [
    { q: 'Bagian PID yang menghilangkan steady-state error?', o: ['Proporsional', 'Integral', 'Derivatif'], j: 1 },
    { q: 'Kp dinaikkan terlalu tinggi, akibatnya…', o: ['Error tetap besar', 'Sistem berhenti', 'Sistem berosilasi'], j: 2 }
  ]
},

'gen-sinkron': {
  tujuan: 'Berlatih memparalelkan generator ke jaringan dengan aman. Menutup pemutus saat belum sinkron dapat mematahkan poros generator.',
  langkah: [
    'Generator sudah berputar. Bandingkan tegangan generator (392 V) dengan tegangan jaringan (400 V) pada panel.',
    'Tekan tombol AVR (+2 V / +10 V) sampai beda tegangan di bawah 5%.',
    'Tekan tombol governor (+0,20 Hz / +0,05 Hz) sampai frekuensi generator sedikit di atas jaringan (≈ 50,05–50,1 Hz) supaya jarum synchroscope berputar pelan searah jarum jam.',
    'Tunggu jarum masuk zona hijau (sudut fasa mendekati 0°), lalu tekan tombol tutup PMT tepat di zona itu.',
    'Coba juga menutup di luar zona hijau untuk melihat akibatnya, kemudian ulangi sampai berhasil tanpa peringatan.'
  ],
  hasil: [
    'Tiga syarat paralel: tegangan sama, frekuensi sama, dan sudut fasa sama (urutan fasa sudah dijamin oleh wiring).',
    'Synchroscope yang berputar pelan searah jarum jam berarti generator sedikit lebih cepat, sehingga begitu terhubung ia langsung memikul beban, bukan menjadi motor.',
    'Relai check-sync (ANSI 25) melakukan pengecekan yang sama secara otomatis di pembangkit modern.'
  ],
  uji: [
    { q: 'Kapan PMT paralel boleh ditutup?', o: ['Saat tegangan, frekuensi, dan sudut fasa sudah cocok', 'Saat tegangan sama walau frekuensi beda', 'Kapan saja bila generator sudah berputar'], j: 0 },
    { q: 'Jarum synchroscope berputar searah jarum jam pelan berarti…', o: ['Generator lebih lambat', 'Generator sedikit lebih cepat dari jaringan', 'Tegangan terlalu tinggi'], j: 1 }
  ]
},

'pv-string': {
  tujuan: 'Menyusun string panel surya yang aman untuk inverter. Kesalahan jumlah modul per string adalah penyebab kerusakan inverter paling umum di lapangan.',
  langkah: [
    'Pilih jenis modul dan inverter, lalu atur "modul per string" ke nilai awal (misal 21) dan "string paralel" 2.',
    'Baca Voc pada suhu dingin. Bila melebihi tegangan maksimum inverter, kurangi modul per string.',
    'Baca Vmp pada suhu panas. Bila jatuh di bawah jendela MPPT, tambah modul per string.',
    'Cari jumlah modul yang memenuhi keduanya; itulah rentang aman string.',
    'Tambahkan string paralel sampai arus masukan atau rasio DC/AC melewati batas, lalu mundur satu langkah.'
  ],
  hasil: [
    'Tegangan string naik saat dingin dan turun saat panas, jadi batas atas dihitung pada suhu terdingin dan batas bawah pada suhu terpanas.',
    'Jendela MPPT adalah rentang tegangan tempat inverter bisa mencari daya maksimum; di luar itu inverter kehilangan daya atau mati.',
    'Rasio DC/AC sekitar 1,1–1,3 wajar untuk memaksimalkan produksi; di atas itu energi terbuang karena clipping.'
  ],
  uji: [
    { q: 'Suhu dingin membuat tegangan string PV…', o: ['Turun', 'Tetap', 'Naik'], j: 2 },
    { q: 'Voc string melebihi tegangan maksimum inverter, tindakan yang benar?', o: ['Kurangi modul per string', 'Tambah string paralel', 'Ganti kabel lebih besar'], j: 0 }
  ]
},

'karbon-aksi': {
  tujuan: 'Menyusun rencana penurunan emisi gedung secara nyata: menghitung emisi awal, memilih aksi, dan melihat biaya serta paybacknya sampai target tercapai.',
  langkah: [
    'Baca emisi awal Scope 1 (bahan bakar) dan Scope 2 (listrik) gedung, serta target penurunan 30%.',
    'Pasang aksi termurah dulu, misalnya "+ Retrofit 100 titik LED" dan "+ VSD pompa/fan". Lihat persentase penurunan.',
    'Tambahkan "+ PLTS atap 50 kWp". Perhatikan lonjakan penurunan Scope 2 dan angka investasi.',
    'Bandingkan dengan "+ Beli REC" (sertifikat energi terbarukan): emisi turun di laporan, tetapi konsumsi listrik tidak berubah.',
    'Susun kombinasi aksi hingga target 30% tercapai dengan payback gabungan paling pendek.'
  ],
  hasil: [
    'Scope 1 adalah emisi langsung dari pembakaran di lokasi, Scope 2 dari listrik yang dibeli.',
    'Efisiensi energi dan PLTS mengurangi emisi secara fisik; REC dan offset hanya mengklaim pengurangan di atas kertas.',
    'Aksi dengan payback pendek sebaiknya didahulukan agar penghematannya membiayai aksi berikutnya.'
  ],
  uji: [
    { q: 'Emisi dari listrik PLN yang dibeli gedung termasuk…', o: ['Scope 1', 'Scope 2', 'Scope 3'], j: 1 },
    { q: 'Aksi yang mengurangi emisi secara fisik, bukan hanya di laporan?', o: ['Membeli REC', 'Membeli offset karbon', 'Memasang PLTS atap'], j: 2 }
  ]
},

'ev-sesi': {
  tujuan: 'Memahami mengapa pengisian mobil listrik melambat di atas 80% dan apa yang sebenarnya membatasi daya pengisian: mobil, charger, atau baterainya.',
  langkah: [
    'Pilih kendaraan dan charger, atur SoC awal 20% dan SoC target 80%, lalu jalankan sesi.',
    'Amati kurva daya: catat daya puncak dan durasi sampai 80%.',
    'Ubah SoC target ke 100% dan jalankan lagi. Bandingkan tambahan waktu untuk 20% terakhir.',
    'Ganti charger ke daya lebih besar dari kemampuan mobil. Perhatikan daya tetap dibatasi oleh mobil.',
    'Bandingkan biaya per sesi antara charger AC rumah dan DC cepat untuk kebutuhan kWh yang sama.'
  ],
  hasil: [
    'Di atas ±80% BMS menurunkan arus (taper) untuk melindungi sel, sehingga 80→100% bisa selama 20→80%.',
    'Daya pengisian ditentukan oleh yang terkecil di antara batas charger dan batas onboard/BMS mobil.',
    'Untuk perjalanan jauh, mengisi 20→80% dua kali lebih cepat daripada menunggu 100%.'
  ],
  uji: [
    { q: 'Mengapa pengisian melambat di atas 80%?', o: ['BMS menurunkan arus untuk melindungi sel', 'Charger kehabisan daya', 'Kabel memanas'], j: 0 },
    { q: 'Charger 150 kW dipasang ke mobil yang maksimal 50 kW, daya pengisian jadi…', o: ['150 kW', '50 kW', '100 kW'], j: 1 }
  ]
},

'wte-komposisi': {
  tujuan: 'Melihat bahwa listrik dari sampah bergantung pada kadar air dan komposisi sampah, bukan pada banyaknya sampah.',
  langkah: [
    'Pada "Komposisi acuan", klik preset "Kota Indonesia". Baca nilai kalor sampah basah dan daya listrik netto.',
    'Perhatikan fraksi organik yang tinggi dan kadar airnya. Itulah penyebab nilai kalor rendah.',
    'Klik preset "Setelah pemilahan organik": organik dikurangi. Bandingkan kWh per ton yang dihasilkan.',
    'Atur sendiri fraksi plastik dan kertas naik, organik turun. Cari komposisi dengan nilai kalor di atas 7 MJ/kg.',
    'Bandingkan dengan preset "Kota Eropa" untuk melihat efek pemilahan di sumber yang konsisten.'
  ],
  hasil: [
    'Air dalam sampah harus diuapkan lebih dulu, sehingga sampah basah menyerap energi sebelum menghasilkan panas.',
    'Insinerator butuh nilai kalor minimum (sekitar 7 MJ/kg) agar terbakar stabil tanpa bahan bakar tambahan.',
    'Pemilahan sampah di sumber adalah cara termurah menaikkan kelayakan PLTSa.'
  ],
  uji: [
    { q: 'Faktor utama yang menurunkan nilai kalor sampah kota Indonesia?', o: ['Terlalu banyak plastik', 'Terlalu sedikit logam', 'Kadar air tinggi dari sampah organik'], j: 2 },
    { q: 'Cara termurah menaikkan kelayakan PLTSa?', o: ['Memilah sampah di sumber', 'Membeli sampah lebih banyak', 'Menambah cerobong'], j: 0 }
  ]
},

'h2-pabrik': {
  tujuan: 'Menyeimbangkan ukuran PLTS dan elektroliser pada pabrik hidrogen hijau agar tidak ada stack menganggur maupun energi surya terbuang.',
  langkah: [
    'Awalnya PLTS 1,5 MWp dan elektroliser 1,0 MW. Baca "Produksi H₂", "Biaya H₂ (LCOH)", dan teks energi PLTS terpakai vs terbuang.',
    'Tekan "− 0,5 MW" pada elektroliser sekali. Lihat energi terbuang membesar dan LCOH berubah.',
    'Tekan "+ 0,5 MW" pada elektroliser sampai jauh lebih besar dari PLTS (mis. 3 MW). Perhatikan stack sering menganggur sehingga LCOH naik lagi.',
    'Cari rasio PLTS : elektroliser yang memberi LCOH terendah.',
    'Baca kebutuhan air per kg H₂ dan efisiensi sistem; catat berapa kWh listrik per kg hidrogen.'
  ],
  hasil: [
    'Elektroliser bekerja paling ekonomis bila jam operasinya tinggi; PLTS sengaja diperbesar (oversize) agar stack sering penuh.',
    'LCOH turun bila biaya stack tersebar ke lebih banyak kg hidrogen, tetapi naik bila energi surya banyak terbuang.',
    'Sekitar 50–55 kWh listrik dan 9 liter air dibutuhkan untuk tiap kg hidrogen.'
  ],
  uji: [
    { q: 'Elektroliser jauh lebih besar dari PLTS, akibatnya…', o: ['Energi terbuang membesar', 'Stack sering menganggur, LCOH naik', 'Air lebih banyak dipakai'], j: 1 },
    { q: 'Kira-kira energi listrik per kg hidrogen hijau?', o: ['5 kWh', '500 kWh', '50 kWh'], j: 2 }
  ]
},

'manuver-sutet': {
  tujuan: 'Menguasai urutan manuver membebaskan tegangan saluran 150 kV untuk pemeliharaan. Salah urutan di gardu induk adalah penyebab kecelakaan fatal.',
  langkah: [
    'Baca kondisi awal: saluran 150 kV bertegangan, PMT dan PMS masuk. Langkah pertama yang benar adalah "Koordinasi dispatcher & alihkan beban saluran".',
    'Pilih "buka PMT" lebih dulu di kedua ujung saluran (PMT mampu memutus arus beban).',
    'Baru kemudian "buka PMS" (pemisah) di kedua ujung; PMS hanya boleh dibuka tanpa arus.',
    'Uji ketiadaan tegangan dengan detektor, lalu pasang pembumian (PMS tanah) di kedua ujung.',
    'Terbitkan izin kerja terakhir. Bila memilih langkah yang keliru, baca akibat yang muncul, lalu ulangi sampai tanpa "Kesalahan Fatal".'
  ],
  hasil: [
    'PMT dibuka dulu karena hanya PMT yang punya pemadam busur api; membuka PMS berbeban menimbulkan busur api mematikan.',
    'Pembumian dipasang setelah tegangan dipastikan nol, untuk melindungi dari tegangan induksi dan pemasukan tak sengaja.',
    'Izin kerja diberikan paling akhir, setelah seluruh isolasi dan pembumian selesai dan diverifikasi.'
  ],
  uji: [
    { q: 'Urutan yang benar membebaskan tegangan saluran?', o: ['PMT dulu, lalu PMS', 'PMS dulu, lalu PMT', 'Pembumian dulu, lalu PMT'], j: 0 },
    { q: 'Mengapa PMS tidak boleh dibuka saat berbeban?', o: ['Karena PMS terlalu berat', 'Karena PMS tidak bisa memadamkan busur api', 'Karena tegangan naik'], j: 1 }
  ]
},

'boq-panel': {
  tujuan: 'Menyusun daftar material (BoQ) panel sesuai permintaan pelanggan dan menghitung harga penawaran, seperti pekerjaan estimator dan technical sales.',
  langkah: [
    'Baca spesifikasi pelanggan dan "Anggaran pelanggan (juta Rp)".',
    'Klik item katalog untuk menambah komponen wajib: MCCB utama, busbar, MCB grup, kontaktor, meter. Lihat "Pemenuhan Spesifikasi".',
    'Atur "Margin (%)" dan baca "Biaya Pokok", "Harga Penawaran", dan "Laba Kotor".',
    'Coba tekan harga dengan menghapus komponen ("↶ Hapus terakhir"). Perhatikan pemenuhan spesifikasi turun; penawaran seperti ini gugur.',
    'Cari kombinasi lengkap 100% dengan harga tetap di bawah anggaran; itulah penawaran yang menang.'
  ],
  hasil: [
    'Penawaran yang tidak memenuhi spesifikasi gugur di evaluasi teknis sebelum harganya dilihat.',
    'Harga penawaran = biaya pokok ÷ (1 − margin); margin dipasang pada harga jual, bukan ditambahkan ke biaya.',
    'Menurunkan harga dengan mengurangi margin masih sah; menurunkannya dengan menghilangkan proteksi tidak.'
  ],
  uji: [
    { q: 'Penawaran termurah tetapi kurang MCB grup akan…', o: ['Menang karena murah', 'Dinegosiasi ulang', 'Gugur di evaluasi teknis'], j: 2 },
    { q: 'Cara yang benar menurunkan harga penawaran?', o: ['Mengurangi margin', 'Menghapus proteksi', 'Mengganti spesifikasi diam-diam'], j: 0 }
  ]
},

'bess-puncak': {
  tujuan: 'Menjadwalkan pengisian dan pelepasan BESS pada profil beban 24 jam untuk memangkas puncak, dan merasakan batas fisik kapasitas serta SoC.',
  langkah: [
    'Baca profil beban 24 jam dan cari jam puncaknya. Atur "Kapasitas BESS (kWh)", "Daya BESS (kW)", dan "SoC awal (%)".',
    'Klik batang jam dini hari (mis. 01:00–05:00) dua kali sampai berwarna "mengisi" (tarif murah, beban rendah). Satu klik = lepas, dua klik = isi, tiga klik = netral.',
    'Klik batang jam puncak (18:00–22:00) sekali sampai berwarna "lepas daya". Lihat "Puncak Baru" dan garis SoC baterai.',
    'Bila SoC habis sebelum puncak berakhir, tambah jam pengisian atau kurangi jam pelepasan; energi yang dilepas tidak boleh melebihi yang diisi.',
    'Tekan "◈ Jadwal otomatis" lalu bandingkan penghematan biayanya dengan jadwal buatanmu.'
  ],
  hasil: [
    'Daya (kW) menentukan seberapa besar puncak yang bisa dipangkas per jam; kapasitas (kWh) menentukan berapa lama.',
    'SoC adalah "isi tangki": pelepasan berhenti ketika SoC mencapai batas bawah, apa pun jadwalnya.',
    'Penghematan datang dari dua hal: biaya beban puncak (kVA) yang turun dan selisih tarif jam murah vs jam mahal.'
  ],
  uji: [
    { q: 'BESS 100 kW / 200 kWh bisa memangkas puncak 100 kW selama…', o: ['1 jam', '2 jam', '20 jam'], j: 1 },
    { q: 'SoC habis di tengah jam puncak, penyebab paling mungkin?', o: ['Daya terlalu kecil', 'Tarif terlalu murah', 'Energi yang diisi kurang dari yang dijadwalkan lepas'], j: 2 }
  ]
},

/* ───────────── 26 WIRING LAB (wlab.html) ───────────── */

'wlab-star-delta': {
  tujuan: 'Merangkai starter bintang-segitiga motor 3 fasa dengan tiga kontaktor, cara paling umum menekan arus start motor besar.',
  langkah: [
    'Sambungkan sumber R/S/T ke MCB Q1, lalu Q1 ke kontaktor utama KM dan KM ke overload OL.',
    'Sambungkan keluaran OL ke awal belitan U1/V1/W1 motor (R→U1, S→V1, T→W1).',
    'Sambungkan ujung belitan U2/V2/W2 ke kontaktor Y; saat START, KM-Y menyatukannya menjadi titik bintang.',
    'Tap fasa R/S/T ke kontaktor Δ dan sambungkan keluarannya ke W2, U2, V2 (R→W2, S→U2, T→V2).',
    'Tekan "Periksa", lalu jalankan simulasi. Perhatikan kontaktor Y menyala dulu, lalu berpindah ke Δ.'
  ],
  hasil: [
    'Saat bintang, tiap belitan hanya menerima 230 V sehingga arus start turun menjadi sekitar sepertiga arus DOL.',
    'Kontaktor Y dan Δ tidak boleh menutup bersamaan; keduanya saling mengunci (interlock) agar tidak hubung singkat.',
    'Ujung belitan U2/V2/W2 memang mendapat dua kabel: satu dari kontaktor Y, satu dari kontaktor Δ.'
  ],
  uji: [
    { q: 'Mengapa motor distart dalam hubungan bintang?', o: ['Agar arus start kecil', 'Agar torsi lebih besar', 'Agar putaran terbalik'], j: 0 },
    { q: 'Kontaktor Y dan Δ menutup bersamaan akan menyebabkan…', o: ['Motor lebih cepat', 'Hubung singkat antar fasa', 'Overload reset'], j: 1 }
  ]
},

'wlab-fwd-rev': {
  tujuan: 'Merangkai kontrol motor maju-mundur dengan dua kontaktor dan memahami interlock yang mencegah keduanya menutup bersamaan.',
  langkah: [
    'Sambungkan sumber R/S/T ke MCB Q1, lalu dari Q1 ke kontaktor KMF dan KMR secara paralel.',
    'Fasa R dari KMF dan KMR disambung lurus ke overload OL.',
    'Silangkan dua fasa lain pada KMR: S dan T ditukar dibanding KMF.',
    'Sambungkan keluaran OL ke U1/V1/W1 motor dan satukan U2/V2/W2 sebagai titik bintang.',
    'Tekan "Periksa" dan jalankan. Amati motor berputar maju saat KMF menutup dan mundur saat KMR menutup.'
  ],
  hasil: [
    'Menukar dua fasa saja sudah membalik medan putar dan arah motor tiga fasa.',
    'Interlock mekanis dan elektris wajib ada; tanpa itu, dua kontaktor menutup bersamaan berarti hubung singkat fasa ke fasa.',
    'Rangkaian ini dipakai pada crane, konveyor bolak-balik, pintu gerbang, dan lift barang.'
  ],
  uji: [
    { q: 'Untuk membalik arah motor 3 fasa cukup…', o: ['Menambah kapasitor', 'Menukar tiga fasa', 'Menukar dua fasa'], j: 2 },
    { q: 'Fungsi interlock pada forward-reverse?', o: ['Mencegah KMF dan KMR menutup bersamaan', 'Mempercepat motor', 'Mengatur kecepatan'], j: 0 }
  ]
},

'wlab-dol-control': {
  tujuan: 'Merangkai starter DOL lengkap dengan rangkaian daya dan rangkaian kontrol start/stop yang mengunci sendiri (seal-in).',
  langkah: [
    'DAYA: sambungkan sumber R/S/T → MCB Q1 → kontak utama KM → overload OL → motor U1/V1/W1, lalu satukan U2/V2/W2.',
    'KONTROL: sambungkan fasa kontrol → E-Stop → kontak OL 95-96 → tombol STOP, semuanya seri.',
    'Dari STOP, sambungkan ke tombol START (NO) dan ke kontak bantu KM 13 secara paralel.',
    'Sambungkan START dan kontak bantu KM 14 ke coil A1, lalu coil A2 ke netral kontrol.',
    'Tekan "Periksa" dan jalankan. Tekan START lalu lepas: motor tetap jalan. Tekan STOP atau E-Stop: motor berhenti.'
  ],
  hasil: [
    'Kontak bantu 13-14 yang paralel dengan START menahan coil tetap bertegangan setelah tombol dilepas; inilah seal-in.',
    'Semua pengaman (E-Stop, OL, STOP) dirangkai seri agar salah satunya saja sudah cukup memutus coil.',
    'Rangkaian daya membawa arus besar ke motor; rangkaian kontrol hanya membawa arus kecil untuk coil.'
  ],
  uji: [
    { q: 'Mengapa motor tetap jalan setelah tombol START dilepas?', o: ['Karena overload', 'Karena kontak bantu KM mengunci coil', 'Karena MCB'], j: 1 },
    { q: 'Kontak overload 95-96 dipasang di…', o: ['Rangkaian daya', 'Paralel dengan START', 'Rangkaian kontrol, seri dengan STOP'], j: 2 }
  ]
},

'wlab-plc-io': {
  tujuan: 'Mengawatkan tombol ke input PLC dan beban ke output PLC, lalu memahami bahwa logika start/stop kini ada di program ladder, bukan di kabel.',
  langkah: [
    'Sambungkan +24V PSU ke PLC L+ dan ke tombol START serta STOP.',
    'Sambungkan 0V PSU ke PLC M, common input 1M, dan jalur balik beban.',
    'Sambungkan tombol START (NO) ke input I0.0 dan tombol STOP (NC) ke input I0.1.',
    'Sambungkan output Q0.0 ke beban, sisi lain beban sudah ke 0V.',
    'Tekan "Periksa" dan jalankan. Tekan START: Q0.0 menyala dan mengunci lewat ladder; tekan STOP: padam.'
  ],
  hasil: [
    'Wiring PLC memisahkan dua hal: kabel hanya membawa sinyal, logika ada di program.',
    'Tombol STOP dipasang NC supaya kabel putus dianggap STOP (fail-safe), sama seperti rangkaian kontaktor.',
    'Seal-in yang dulu dibuat dengan kontak bantu kini ditulis sebagai kontak Q0.0 paralel dengan I0.0 di ladder.'
  ],
  uji: [
    { q: 'Tombol STOP ke input PLC sebaiknya tipe…', o: ['NC', 'NO', 'Toggle'], j: 0 },
    { q: 'Di mana logika seal-in pada sistem PLC?', o: ['Di kabel kontak bantu', 'Di program ladder', 'Di MCB'], j: 1 }
  ]
},

'wlab-ocr-gfr': {
  tujuan: 'Merangkai rantai proteksi arus lebih di gardu 20 kV: trafo arus, relai OCR/GFR, suplai DC, dan koil trip pemutus.',
  langkah: [
    'Sambungkan sumber 20 kV R/S/T ke PMT, lalu PMT ke sisi primer CT, dan CT ke feeder/beban.',
    'Sambungkan sekunder CT S1 dan S2 ke masukan arus relai; loop ini tidak boleh terbuka saat berbeban.',
    'Sambungkan +110 V DC ke relai dan −110 V DC ke relai, koil trip PMT, dan jalur balik kontak trip.',
    'Sambungkan keluaran TRIP relai ke koil trip PMT (TC+).',
    'Tekan "Periksa" dan jalankan. Buat gangguan: relai pickup, kontak trip menutup, PMT membuka.'
  ],
  hasil: [
    'CT menurunkan arus ribuan ampere menjadi 1 A atau 5 A agar bisa diukur relai; sekunder CT terbuka menghasilkan tegangan mematikan.',
    'Relai memakai suplai baterai DC 110 V supaya tetap bisa trip saat tegangan AC hilang karena gangguan.',
    'OCR (ANSI 50/51) menangani gangguan fasa, GFR (50N/51N) menangani gangguan ke tanah dari arus sisa.'
  ],
  uji: [
    { q: 'Mengapa sekunder CT tidak boleh terbuka saat berbeban?', o: ['Relai jadi lambat', 'CT jadi dingin', 'Timbul tegangan sangat tinggi yang berbahaya'], j: 2 },
    { q: 'Mengapa relai proteksi disuplai baterai DC?', o: ['Tetap bekerja saat AC hilang', 'Lebih murah', 'Arus lebih besar'], j: 0 }
  ]
},

'wlab-ats': {
  tujuan: 'Merangkai Automatic Transfer Switch PLN-genset dengan dua kontaktor yang saling mengunci sehingga beban selalu punya sumber tanpa pernah menyatukan keduanya.',
  langkah: [
    'Sambungkan PLN R/S/T ke kontaktor KMP dan genset R/S/T ke kontaktor KMG.',
    'Sambungkan keluaran KMP dan KMG ke busbar yang sama.',
    'Teruskan busbar R/S/T ke beban U1/V1/W1 dan satukan U2/V2/W2.',
    'Tekan "Periksa" lalu jalankan. Kondisi normal: KMP menutup, beban dari PLN.',
    'Simulasikan PLN padam: KMP lepas dulu, baru KMG menutup. Amati keduanya tidak pernah menutup bersamaan.'
  ],
  hasil: [
    'Beban tidak peduli sumbernya; yang penting hanya satu sumber yang aktif pada satu waktu.',
    'Interlock mencegah PLN dan genset paralel; tanpa sinkronisasi, paralel berarti hubung singkat antar sumber.',
    'Urutan ATS saat PLN padam: deteksi → start genset → lepas KMP → tutup KMG; saat PLN pulih: tunda → pindah balik → cooldown genset.'
  ],
  uji: [
    { q: 'KMP dan KMG menutup bersamaan tanpa sinkronisasi menyebabkan…', o: ['Daya dobel', 'Hubung singkat antar sumber', 'Genset lebih awet'], j: 1 },
    { q: 'Saat PLN padam, urutan yang benar?', o: ['Tutup KMG lalu lepas KMP', 'Tutup keduanya', 'Lepas KMP lalu tutup KMG'], j: 2 }
  ]
},

'wlab-gen-sync': {
  tujuan: 'Mengawatkan sinkronisasi generator ke grid: sensing tegangan dua sisi, relai check-sync 25, dan koil close PMK.',
  langkah: [
    'Sambungkan generator R/S/T ke PMK, dan tap tegangan generator (VG) ke relai 25.',
    'Sambungkan keluaran PMK ke busbar grid, dan tap tegangan busbar (VBUS) ke relai 25.',
    'Sambungkan +110 V DC dan −110 V DC ke relai 25, serta −110 V ke sisi bawah koil close PMK.',
    'Sambungkan keluaran CLOSE relai 25 ke koil close PMK.',
    'Tekan "Periksa" dan jalankan. Synchroscope berputar, lalu saat syarat terpenuhi relai memberi izin dan PMK menutup.'
  ],
  hasil: [
    'Relai 25 membandingkan dua tegangan (generator dan bus) dan hanya mengizinkan close saat beda tegangan, frekuensi, dan sudut fasa kecil.',
    'Sensing tegangan diambil paralel dari kedua sisi PMK; tanpa itu relai buta terhadap kondisi grid.',
    'Koil close disuplai DC baterai gardu agar penutupan tetap andal saat kondisi AC belum stabil.'
  ],
  uji: [
    { q: 'Relai ANSI 25 berfungsi untuk…', o: ['Mengizinkan close hanya saat sinkron', 'Proteksi arus lebih', 'Mengukur energi'], j: 0 },
    { q: 'Relai 25 membutuhkan sensing tegangan dari…', o: ['Sisi generator saja', 'Kedua sisi PMK', 'Sisi grid saja'], j: 1 }
  ]
},

'wlab-spklu-dc': {
  tujuan: 'Merangkai stasiun pengisian cepat DC: suplai AC 3 fasa, RCBO tipe B, modul charger, pembumian, dan jalur komunikasi Control Pilot ke mobil.',
  langkah: [
    'Sambungkan AC 3 fasa R/S/T dan netral ke RCBO tipe B, lalu RCBO ke masukan AC charger.',
    'Satukan PE sumber, PE charger, dan arde.',
    'Sambungkan DC+ dan DC− charger ke baterai mobil.',
    'Sambungkan Control Pilot (CP) charger ke mobil dan PE konektor ke bodi mobil.',
    'Tekan "Periksa" dan jalankan: tahap handshake lewat CP dulu, baru DC mengalir.'
  ],
  hasil: [
    'RCBO tipe B wajib karena charger DC bisa membocorkan arus DC yang tidak terdeteksi RCD tipe AC biasa.',
    'Tanpa Control Pilot charger tidak akan mengeluarkan DC; mobil dan charger berunding dulu soal arus dan tegangan aman.',
    'PE ke bodi mobil dan charger melindungi pengguna dari tegangan sentuh saat isolasi rusak.'
  ],
  uji: [
    { q: 'Mengapa charger DC memakai RCBO tipe B?', o: ['Lebih murah', 'Arusnya lebih besar', 'Bisa mendeteksi arus bocor DC'], j: 2 },
    { q: 'Apa yang terjadi jika Control Pilot tidak tersambung?', o: ['Charger tidak mengeluarkan DC', 'DC tetap mengalir', 'RCBO trip'], j: 0 }
  ]
},

'wlab-bess': {
  tujuan: 'Merangkai sistem penyimpanan baterai skala grid dari pack sampai busbar 20 kV: isolator DC, BMS, PCS, trafo step-up, dan pembumian.',
  langkah: [
    'Sambungkan pack (+) ke DC isolator, lalu isolator ke BMS B+; pack (−) ke BMS B−.',
    'Sambungkan BMS P+ dan P− ke DC+ dan DC− PCS.',
    'Sambungkan keluaran AC PCS R/S/T ke primer trafo step-up, dan sekunder trafo ke busbar 20 kV.',
    'Sambungkan pembumian chassis PCS ke arde.',
    'Tekan "Periksa" dan jalankan. Amati arah daya saat discharge (baterai → grid) dan charge (grid → baterai).'
  ],
  hasil: [
    'BMS memantau tegangan, suhu, dan arus tiap sel, lalu memutus bila ada yang keluar batas; ia berada di antara pack dan PCS.',
    'PCS bekerja dua arah: inverter saat melepas dan rectifier saat mengisi.',
    'DC isolator dan fuse memungkinkan pemutusan aman saat perawatan; baterai tidak bisa "dimatikan" seperti sumber lain.'
  ],
  uji: [
    { q: 'Komponen yang memantau tiap sel dan memutus saat berbahaya?', o: ['PCS', 'BMS', 'Trafo'], j: 1 },
    { q: 'Mengapa PCS harus bidirectional?', o: ['Agar tidak perlu trafo', 'Agar tegangan naik', 'Agar bisa mengisi dan melepas'], j: 2 }
  ]
},

'wlab-earthing': {
  tujuan: 'Merangkai pembumian TN-S dengan RCD 30 mA dan membuktikan bagaimana bodi peralatan menjadi aman saat fasa bocor ke bodi.',
  langkah: [
    'Sambungkan fasa L dan netral N sumber ke RCD.',
    'Sambungkan keluaran L dan N RCD ke peralatan.',
    'Satukan PE sumber, bodi peralatan, dan elektroda arde (bonding).',
    'Tekan "Periksa" dan jalankan. Kondisi normal: selisih arus L-N ≈ 0, RCD diam.',
    'Simulasikan fasa menyentuh bodi: arus bocor lewat PE, RCD mendeteksi selisih ≥ 30 mA dan trip.'
  ],
  hasil: [
    'RCD tidak mengukur arus besar, melainkan selisih arus L dan N; selisih berarti ada arus yang "kabur" ke tanah atau ke tubuh orang.',
    'Tanpa PE, bodi peralatan yang bocor tetap bertegangan dan RCD baru trip setelah ada orang tersengat.',
    'Ambang 30 mA dan waktu di bawah 0,3 detik dipilih agar arus lewat tubuh belum sempat mematikan.'
  ],
  uji: [
    { q: 'RCD trip ketika…', o: ['Arus L dan N berbeda', 'Arus terlalu besar', 'Tegangan turun'], j: 0 },
    { q: 'Peralatan tanpa PE dan fasa bocor ke bodi, akibatnya…', o: ['RCD langsung trip', 'Bodi bertegangan sampai ada yang menyentuh', 'MCB trip'], j: 1 }
  ]
},

'wlab-pv-gridtie': {
  tujuan: 'Merangkai PLTS on-grid lengkap dari panel sampai meter ekspor-impor, termasuk isolator DC/AC dan pembumian.',
  langkah: [
    'Sambungkan PV array (+/−) ke combiner, lalu combiner ke DC isolator dua kutub.',
    'Sambungkan DC isolator ke masukan DC+ dan DC− inverter.',
    'Sambungkan keluaran AC inverter L ke AC isolator (MCB), lalu ke kWh meter; N inverter ke N meter.',
    'Sambungkan meter ke grid PLN (L dan N), dan pembumian rangka panel/inverter ke arde.',
    'Tekan "Periksa" dan jalankan. Saat matahari ada, inverter ekspor; saat grid padam, inverter berhenti (anti-islanding).'
  ],
  hasil: [
    'DC isolator harus memutus + dan − sekaligus karena panel tetap bertegangan selama ada cahaya.',
    'Inverter on-grid hanya bekerja bila grid hidup; anti-islanding melindungi petugas PLN yang memperbaiki jaringan.',
    'Meter ekspor-impor mencatat dua arah: energi yang dijual ke PLN dan yang dibeli saat malam.'
  ],
  uji: [
    { q: 'Saat grid padam siang hari, inverter on-grid akan…', o: ['Tetap menyuplai rumah', 'Mengisi baterai', 'Berhenti (anti-islanding)'], j: 2 },
    { q: 'DC isolator PLTS harus memutus…', o: ['Kedua kutub', 'Kutub − saja', 'Kutub + saja'], j: 0 }
  ]
},

'wlab-diff-87t': {
  tujuan: 'Merangkai proteksi diferensial trafo daya: CT di dua sisi, relai 87T, dan trip serempak ke dua pemutus.',
  langkah: [
    'Sambungkan sumber 150 kV ke PMT1, PMT1 ke CT1, dan CT1 ke primer trafo.',
    'Sambungkan sekunder trafo ke CT2, lalu CT2 ke PMT2 dan busbar.',
    'Sambungkan sekunder CT1 dan CT2 ke masukan HV dan LV relai 87T.',
    'Sambungkan +110 V DC ke relai, dan −110 V DC ke relai serta kedua koil trip.',
    'Sambungkan keluaran TRIP 87T ke koil trip PMT1 dan PMT2. "Periksa", jalankan, lalu buat gangguan internal.'
  ],
  hasil: [
    'Relai 87T membandingkan arus masuk dan keluar trafo (setelah koreksi rasio); selisih berarti gangguan di dalam zona.',
    'Kedua PMT harus trip serempak agar trafo terisolasi dari dua sisi; satu sisi saja masih menyuplai gangguan.',
    'Arus inrush saat energize bisa tampak seperti selisih; relai modern memakai penahan harmonik ke-2 untuk membedakannya.'
  ],
  uji: [
    { q: 'Relai 87T trip ketika…', o: ['Arus terlalu besar', 'Arus masuk ≠ arus keluar trafo', 'Tegangan turun'], j: 1 },
    { q: 'Mengapa 87T men-trip kedua PMT?', o: ['Agar cepat', 'Agar CT aman', 'Agar trafo terisolasi dari dua sisi'], j: 2 }
  ]
},

'wlab-h2-electrolyzer': {
  tujuan: 'Merangkai suplai listrik elektroliser hidrogen hijau: AC 3 fasa, MCB, rectifier, sel elektroliser, dan pembumian area produksi.',
  langkah: [
    'Sambungkan sumber 3 fasa R/S/T ke MCB Q1.',
    'Sambungkan MCB ke masukan AC rectifier.',
    'Sambungkan DC+ dan DC− rectifier ke elektroliser (+) dan (−).',
    'Satukan PE sumber, rectifier, dan arde.',
    'Tekan "Periksa" dan jalankan. Amati hidrogen terbentuk di katoda dan oksigen di anoda.'
  ],
  hasil: [
    'Elektroliser membutuhkan arus DC besar dengan tegangan rendah, sehingga rectifier adalah komponen wajib.',
    'Hidrogen mudah terbakar; bonding dan pembumian mencegah percikan statis di area produksi.',
    'Sumber listriknya menentukan "warna" hidrogen: dari PLTS/PLTB disebut hijau, dari grid berbahan bakar fosil tidak.'
  ],
  uji: [
    { q: 'Mengapa elektroliser butuh rectifier?', o: ['Karena butuh DC', 'Karena butuh frekuensi tinggi', 'Karena butuh tegangan 20 kV'], j: 0 },
    { q: 'Gas yang keluar di katoda elektroliser?', o: ['Oksigen', 'Hidrogen', 'Nitrogen'], j: 1 }
  ]
},

'wlab-wte-genset': {
  tujuan: 'Merangkai evakuasi daya genset biogas PLTSa ke jaringan 20 kV melalui MCB, trafo step-up, dan pemutus.',
  langkah: [
    'Sambungkan genset biogas R/S/T (400 V) ke MCB Q1.',
    'Sambungkan MCB ke primer trafo step-up.',
    'Sambungkan sekunder trafo (20 kV) ke PMT.',
    'Sambungkan PMT ke busbar 20 kV grid.',
    'Tekan "Periksa" dan jalankan. Ikuti aliran daya dari gas sampah sampai jaringan.'
  ],
  hasil: [
    'Daya dinaikkan tegangannya agar arus kecil dan rugi kabel rendah saat dikirim ke jaringan menengah.',
    'PMT sisi 20 kV adalah titik pemisah resmi dengan jaringan PLN; di sinilah proteksi interkoneksi dipasang.',
    'Landfill gas atau biogas dari sampah organik mengandung metana yang bisa dibakar di genset gas.'
  ],
  uji: [
    { q: 'Mengapa keluaran genset di-step-up sebelum ke grid?', o: ['Agar genset lebih dingin', 'Agar frekuensi naik', 'Agar arus kecil dan rugi rendah'], j: 2 },
    { q: 'Bahan bakar genset PLTSa jenis ini?', o: ['Biogas/metana dari sampah', 'Solar', 'Batu bara'], j: 0 }
  ]
},

'wlab-power-monitor': {
  tujuan: 'Mengawatkan power analyzer 3 fasa dengan sensing tegangan dan CT sehingga bisa membaca kW, kVAR, cos φ, dan kWh, dasar audit energi.',
  langkah: [
    'Sambungkan sumber R/S/T ke CT, dan tap tegangan R/S/T ke masukan VR/VS/VT analyzer.',
    'Sambungkan keluaran CT ke beban 3 fasa.',
    'Sambungkan sekunder CT S1 ke analyzer I-S1 dan S2 ke I-S2.',
    'Tekan "Periksa" dan jalankan. Analyzer menampilkan kW, kVAR, kVA, cos φ, dan kWh.',
    'Perhatikan: sensing tegangan dipasang paralel, sensing arus (CT) dipasang seri.'
  ],
  hasil: [
    'Daya hanya bisa dihitung bila alat tahu tegangan dan arus sekaligus; salah satu saja tidak cukup.',
    'Arah CT (P1→P2) dan pasangan fasa V-I harus cocok; bila tertukar, cos φ dan kW terbaca salah.',
    'Data analyzer adalah dasar semua audit energi: kamu tidak bisa mengelola yang tidak terukur.'
  ],
  uji: [
    { q: 'Sensing tegangan analyzer dipasang…', o: ['Seri dengan beban', 'Paralel dengan beban', 'Lewat CT'], j: 1 },
    { q: 'CT terpasang terbalik akan membuat…', o: ['Tegangan salah', 'Analyzer mati', 'kW dan cos φ terbaca salah'], j: 2 }
  ]
},

'wlab-smart-metering': {
  tujuan: 'Merangkai smart meter ke data logger lewat RS485 Modbus, memisahkan jalur daya dari jalur data, agar konsumsi bisa dianalisis di cloud.',
  langkah: [
    'Sambungkan sumber L/N ke masukan smart meter dan keluaran meter ke beban.',
    'Sambungkan terminal A+ meter ke A+ data logger dan B− ke B− (twisted pair RS485).',
    'Sambungkan PSU 24 V ke catu data logger.',
    'Tekan "Periksa" dan jalankan. Meter mengukur, lalu mengirim data lewat Modbus ke logger dan cloud.',
    'Coba tukar A/B untuk melihat komunikasi gagal walau daya tetap mengalir.'
  ],
  hasil: [
    'Ada dua jenis sambungan yang tidak boleh tertukar: jalur daya (L/N) dan jalur data (A/B).',
    'RS485 memakai sepasang kabel terpilin dengan polaritas; A/B tertukar berarti tidak ada data.',
    'Logger butuh catu sendiri karena ia komputer kecil yang mengolah dan mengirim data, bukan beban meter.'
  ],
  uji: [
    { q: 'Kabel A+/B− pada smart meter membawa…', o: ['Data Modbus RS485', 'Daya ke beban', 'Pembumian'], j: 0 },
    { q: 'A dan B RS485 tertukar, akibatnya…', o: ['Meter rusak', 'Data tidak terbaca', 'Beban padam'], j: 1 }
  ]
},

'wlab-hybrid-green': {
  tujuan: 'Merangkai PLTS dan grid PLN menyuplai beban bersama, dasar menghitung porsi energi hijau dan penurunan emisi.',
  langkah: [
    'Sambungkan PV array (+/−) ke masukan DC inverter.',
    'Satukan keluaran L inverter, L grid, dan L beban pada satu bus.',
    'Satukan netral inverter, grid, dan beban.',
    'Satukan PE inverter, bodi beban, dan arde.',
    'Tekan "Periksa" dan jalankan. Amati porsi grid mengecil saat produksi PV naik, dan kelebihan PV diekspor.'
  ],
  hasil: [
    'Beban selalu mengambil dari PV dulu; grid hanya menutup kekurangan, sehingga kWh grid turun sebesar produksi PV yang terpakai.',
    'Porsi energi hijau = kWh PV terpakai ÷ total kWh beban; ini angka yang masuk laporan keberlanjutan.',
    'Penurunan emisi dihitung dari kWh grid yang tergantikan dikali faktor emisi jaringan.'
  ],
  uji: [
    { q: 'Saat PV menghasilkan lebih dari beban, kelebihannya…', o: ['Hilang', 'Memanaskan inverter', 'Diekspor ke grid'], j: 2 },
    { q: 'Porsi energi hijau dihitung dari…', o: ['kWh PV terpakai dibagi total kWh beban', 'kWp PLTS', 'Jumlah panel'], j: 0 }
  ]
},

'wlab-panel-mdp': {
  tujuan: 'Merangkai panel distribusi utama: MCCB utama, busbar pembagi, MCB per grup, dan beban. Struktur dasar semua panel listrik.',
  langkah: [
    'Sambungkan sumber R/S/T ke MCCB utama.',
    'Sambungkan keluaran MCCB utama ke busbar.',
    'Sambungkan busbar ke MCB grup Q1, lalu Q1 ke beban 1.',
    'Sambungkan busbar ke MCB grup Q2, lalu Q2 ke beban 2.',
    'Tekan "Periksa" dan jalankan. Matikan Q1: hanya beban 1 padam, beban 2 tetap menyala.'
  ],
  hasil: [
    'Satu pemutus utama, satu busbar pembagi, dan proteksi terpisah tiap grup: pola ini berulang di semua panel MDP/SDP.',
    'MCB grup dipilih lebih kecil dari MCCB utama agar gangguan di satu grup tidak memadamkan seluruh panel.',
    'Membaca struktur ini membuat kamu bisa menjelaskan single line diagram kepada pelanggan.'
  ],
  uji: [
    { q: 'Fungsi busbar dalam panel?', o: ['Menaikkan tegangan', 'Membagi satu sumber ke banyak grup', 'Mengukur energi'], j: 1 },
    { q: 'MCB grup dibuat lebih kecil dari MCCB utama supaya…', o: ['Hemat biaya', 'Arus lebih besar', 'Gangguan satu grup tidak memadamkan panel'], j: 2 }
  ]
},

'wlab-mcc-plc': {
  tujuan: 'Menjembatani dunia logika (PLC 24 V) dengan dunia daya (motor 3 fasa) lewat coil kontaktor, inti dari Motor Control Center.',
  langkah: [
    'DAYA: sambungkan sumber R/S/T → MCB Q1 → kontak utama KM → motor U1/V1/W1, lalu satukan U2/V2/W2.',
    'KONTROL: sambungkan +24V ke PLC L+ dan tombol START; 0V ke PLC M, common 1M, dan coil A2.',
    'Sambungkan tombol START (NO) ke input I0.0.',
    'Sambungkan output Q0.0 ke coil kontaktor A1.',
    'Tekan "Periksa" dan jalankan. Tekan START: ladder menyalakan Q0.0 → coil energize → motor jalan.'
  ],
  hasil: [
    'PLC tidak pernah menyentuh arus motor; ia hanya menyalakan coil 24 V, dan kontaktorlah yang menyambung daya.',
    'Program bisa diubah tanpa mengubah kabel; itulah alasan pabrik memakai PLC, bukan kontrol kawat.',
    'Satu MCC bisa berisi puluhan kontaktor yang semuanya dikendalikan output PLC dengan pola yang sama.'
  ],
  uji: [
    { q: 'Output PLC pada MCC menyalakan…', o: ['Coil kontaktor', 'Motor langsung', 'MCB'], j: 0 },
    { q: 'Keunggulan PLC dibanding kontrol kawat?', o: ['Arus lebih besar', 'Logika bisa diubah tanpa mengubah kabel', 'Tidak butuh catu daya'], j: 1 }
  ]
},

'wlab-gardu-distribusi': {
  tujuan: 'Merangkai gardu distribusi dari jaringan 20 kV sampai tegangan pakai 400 V: LBS, trafo distribusi, dan LVMDP.',
  langkah: [
    'Sambungkan jaringan 20 kV R/S/T ke LBS.',
    'Sambungkan keluaran LBS ke primer trafo distribusi.',
    'Sambungkan sekunder trafo (400 V) ke main breaker LVMDP.',
    'Sambungkan LVMDP ke beban 3 fasa.',
    'Tekan "Periksa" dan jalankan. Ikuti tegangan turun dari 20 kV ke 400 V.'
  ],
  hasil: [
    'LBS memutus sisi 20 kV untuk perawatan; ia mampu memutus arus beban tetapi bukan arus gangguan besar.',
    'Trafo distribusi adalah titik terakhir penurunan tegangan sebelum pelanggan.',
    'LVMDP membagi daya 400 V ke jurusan-jurusan pelanggan dengan proteksi masing-masing.'
  ],
  uji: [
    { q: 'Tegangan sisi sekunder trafo distribusi di Indonesia?', o: ['20 kV', '150 kV', '400 V'], j: 2 },
    { q: 'Fungsi LBS di gardu distribusi?', o: ['Memutus sisi 20 kV untuk perawatan', 'Menaikkan tegangan', 'Mengukur kWh'], j: 0 }
  ]
},

'wlab-inst-1f-pe': {
  tujuan: 'Merangkai instalasi satu fasa rumah dengan benar: saklar memutus fasa, stop kontak berarde, dan netral langsung ke beban.',
  langkah: [
    'Sambungkan fasa L sumber ke MCB.',
    'Sambungkan keluaran MCB ke saklar lampu dan ke stop kontak.',
    'Sambungkan keluaran saklar ke lampu; pastikan saklar memutus fasa, bukan netral.',
    'Sambungkan netral N ke lampu dan stop kontak, lalu PE ke bodi logam lampu dan stop kontak.',
    'Tekan "Periksa" dan jalankan. Matikan saklar: lampu benar-benar bebas tegangan.'
  ],
  hasil: [
    'Saklar di netral membuat lampu tetap bertegangan saat OFF; itu sebabnya saklar wajib di fasa.',
    'PE ke bodi logam memastikan kebocoran fasa mengalir ke tanah dan memicu MCB/ELCB, bukan lewat tubuh orang.',
    'Tiga konduktor instalasi rumah: L (fasa), N (netral), PE (pembumian) masing-masing punya warna dan tugas sendiri.'
  ],
  uji: [
    { q: 'Saklar lampu wajib memutus kabel…', o: ['Netral', 'Fasa', 'PE'], j: 1 },
    { q: 'Fungsi PE pada stop kontak?', o: ['Menambah daya', 'Menstabilkan tegangan', 'Mengalirkan arus bocor ke tanah agar aman'], j: 2 }
  ]
},

'wlab-gardu-induk': {
  tujuan: 'Merangkai bay gardu induk 150/20 kV: PMT, trafo daya, busbar 20 kV, dan penyulang; simpul antara transmisi dan distribusi.',
  langkah: [
    'Sambungkan saluran 150 kV R/S/T ke PMT.',
    'Sambungkan PMT ke primer trafo daya 150 kV.',
    'Sambungkan sekunder trafo ke busbar 20 kV.',
    'Sambungkan busbar ke penyulang 20 kV.',
    'Tekan "Periksa" dan jalankan. Ikuti daya dari transmisi sampai penyulang distribusi.'
  ],
  hasil: [
    'Transmisi memakai 150 kV agar arus kecil dan rugi jaringan rendah pada jarak jauh.',
    'Gardu induk menurunkan ke 20 kV, tegangan yang praktis untuk jaringan distribusi kota.',
    'Satu trafo daya melayani banyak penyulang melalui busbar 20 kV, masing-masing dengan pemutus sendiri.'
  ],
  uji: [
    { q: 'Mengapa transmisi memakai tegangan sangat tinggi?', o: ['Agar arus kecil dan rugi rendah', 'Agar trafo lebih kecil', 'Agar frekuensi stabil'], j: 0 },
    { q: 'Keluaran gardu induk 150/20 kV menuju…', o: ['Pelanggan rumah langsung', 'Penyulang 20 kV', 'Pembangkit'], j: 1 }
  ]
},

'wlab-bess-dccoupled': {
  tujuan: 'Merangkai BESS DC-coupled: PV dan baterai berbagi satu bus DC dan satu PCS, sehingga energi PV ke baterai hanya lewat satu konversi.',
  langkah: [
    'Sambungkan string PV (+/−) ke DC isolator.',
    'Sambungkan baterai (+/−) ke BMS.',
    'Gabungkan sisi + PV dan baterai pada bus DC+ menuju PCS, dan sisi − pada bus DC−.',
    'Sambungkan pembumian PCS ke elektroda dan keluaran AC PCS ke busbar 3 fasa.',
    'Tekan "Periksa" dan jalankan. Amati PV mengisi baterai langsung di bus DC tanpa lewat AC.'
  ],
  hasil: [
    'AC-coupled butuh dua konversi (DC→AC→DC) untuk mengisi baterai dari PV; DC-coupled hanya satu, jadi lebih efisien.',
    'DC-coupled juga bisa menyimpan energi PV yang melebihi batas AC inverter (clipping recapture).',
    'Kekurangannya: PV dan baterai harus dirancang bersama pada tegangan bus yang sama.'
  ],
  uji: [
    { q: 'Keunggulan utama DC-coupled?', o: ['Lebih murah kabelnya', 'Tidak butuh BMS', 'Energi PV ke baterai hanya lewat satu konversi'], j: 2 },
    { q: 'Pada DC-coupled, PV dan baterai bertemu di…', o: ['Bus DC bersama', 'Busbar AC', 'Trafo'], j: 0 }
  ]
},

'wlab-tns-3f': {
  tujuan: 'Merangkai pembumian TN-S tiga fasa: netral dan PE terpisah, semua bodi peralatan di-bonding ke terminal pembumian utama.',
  langkah: [
    'Sambungkan fasa R/S/T sumber ke MCB 3 fasa.',
    'Bagi keluaran MCB ke tiga beban, satu fasa tiap beban.',
    'Sambungkan netral N ke semua beban.',
    'Sambungkan PE ke semua bodi peralatan, lalu ke MET dan elektroda bumi.',
    'Tekan "Periksa" dan jalankan. Simulasikan fasa ke bodi: arus gangguan mengalir lewat PE dan proteksi trip.'
  ],
  hasil: [
    'Pada TN-S, N membawa arus balik sedangkan PE hanya membawa arus saat gangguan; keduanya tidak boleh disatukan di instalasi.',
    'Bonding ekipotensial membuat semua bodi logam bertegangan sama sehingga tidak ada beda potensial yang bisa menyengat.',
    'Impedansi loop gangguan yang rendah memastikan arus gangguan cukup besar untuk men-trip MCB dengan cepat.'
  ],
  uji: [
    { q: 'Ciri sistem TN-S?', o: ['N dan PE disatukan sepanjang instalasi', 'N dan PE terpisah sepanjang instalasi', 'Tanpa PE'], j: 1 },
    { q: 'Tujuan bonding ekipotensial?', o: ['Menaikkan tegangan', 'Mengurangi arus beban', 'Menyamakan potensial semua bodi logam'], j: 2 }
  ]
},

'wlab-vfd-motor': {
  tujuan: 'Merangkai VFD ke motor 3 fasa dengan sinyal RUN lewat input digital, cara modern mengatur kecepatan motor.',
  langkah: [
    'Sambungkan sumber R/S/T ke MCB Q1, lalu MCB ke masukan L1/L2/L3 VFD.',
    'Sambungkan keluaran U/V/W VFD ke motor U1/V1/W1 dan satukan U2/V2/W2.',
    'Sambungkan 24 V VFD ke tombol RUN.',
    'Sambungkan keluaran tombol RUN ke input digital DI1.',
    'Tekan "Periksa" dan jalankan. Aktifkan RUN: motor start mulus mengikuti ramp; ubah frekuensi untuk mengubah kecepatan.'
  ],
  hasil: [
    'VFD menyearahkan AC ke DC lalu membentuk AC baru dengan frekuensi dan tegangan yang bisa diatur (V/f).',
    'Motor distart dan distop lewat sinyal DI, bukan dengan memutus daya utama; memutus daya berulang merusak kapasitor DC bus.',
    'Dibanding star-delta, VFD memberi start tanpa lonjakan arus dan kecepatan yang bisa diatur, dengan penghematan energi pada pompa dan kipas.'
  ],
  uji: [
    { q: 'Cara benar menghentikan motor yang dikendalikan VFD?', o: ['Lepas sinyal RUN di input digital', 'Matikan MCB utama', 'Cabut kabel motor'], j: 0 },
    { q: 'VFD mengatur kecepatan motor dengan mengubah…', o: ['Jumlah kutub', 'Frekuensi dan tegangan keluaran', 'Arah fasa'], j: 1 }
  ]
},

'wlab-mdp-sdp': {
  tujuan: 'Merangkai distribusi bertingkat MDP → SDP → beban dan memahami selektivitas: gangguan kecil cukup memutus breaker terdekat.',
  langkah: [
    'Sambungkan incoming R/S/T ke MCCB utama MDP, lalu ke busbar MDP.',
    'Sambungkan busbar MDP ke MCCB feeder menuju SDP.',
    'Sambungkan feeder ke busbar SDP.',
    'Sambungkan busbar SDP ke MCB grup, lalu MCB grup ke beban.',
    'Tekan "Periksa" dan jalankan. Buat gangguan di beban: hanya MCB grup yang trip, feeder dan MCCB utama tetap menyala.'
  ],
  hasil: [
    'Tiga breaker berderet harus dikoordinasi: rating dan kurva makin kecil ke arah beban.',
    'Selektivitas menjaga gangguan di satu ruangan tidak memadamkan satu gedung.',
    'MCCB feeder melindungi kabel antar-panel, bukan beban akhir; tiap tingkat punya tugas proteksi sendiri.'
  ],
  uji: [
    { q: 'Gangguan di beban akhir pada sistem yang selektif memutus…', o: ['MCCB utama', 'Semua breaker', 'MCB grup terdekat'], j: 2 },
    { q: 'MCCB feeder pada MDP melindungi…', o: ['Kabel menuju SDP', 'Lampu ruangan', 'Trafo'], j: 0 }
  ]
},

/* ───────────── 16 WIRING TRAINER (wiring.html?spec=Sn) ───────────── */

'wiring-s1': {
  tujuan: 'Latihan merangkai instalasi bangunan dari yang paling dasar sampai instalasi rumah lengkap: lampu-saklar, seri-paralel, saklar tukar, MCB, stop kontak berarde, bel, dan kWh meter.',
  langkah: [
    'Mulai dari skenario "Lampu Tunggal + Saklar": sambungkan L → IN saklar, OUT saklar → lampu, lampu → N. ON-kan saklar lalu tekan "Periksa".',
    'Lanjut "Dua Lampu Seri" lalu "Dua Lampu Paralel". Bandingkan terang lampu dan apa yang terjadi bila satu lampu dilepas.',
    'Kerjakan "Saklar Tukar": COM S1 ke sumber, dua traveler P1-P1 dan P2-P2, COM S2 ke lampu. Coba nyalakan dari dua saklar.',
    'Kerjakan "Proteksi 1 Fasa" dan "Stop Kontak + Pembumian (Arde)": L lewat MCB, N langsung, PE ke arde.',
    'Tutup dengan "Instalasi Rumah Sederhana": PLN → kWh (1 L masuk, 2 N masuk, 3 L keluar, 4 N keluar) → MCB → grup lampu dan grup stop kontak.',
    'Setiap skenario: tekan "Periksa" sampai hijau, lalu buka "Penjelasan" di bawah papan.'
  ],
  hasil: [
    'Saklar selalu memutus fasa, netral langsung ke beban, dan PE ke bodi logam; tiga aturan dasar instalasi rumah.',
    'Seri membagi tegangan (lampu redup, satu putus semua padam); paralel memberi tegangan penuh ke tiap beban.',
    'Urutan terminal kWh meter SPLN: 1 L masuk, 2 N masuk, 3 L keluar, 4 N keluar.'
  ],
  uji: [
    { q: 'Dua lampu paralel, satu lampu putus, lampu lainnya…', o: ['Ikut padam', 'Tetap menyala', 'Meredup'], j: 1 },
    { q: 'Pada saklar tukar, kabel yang menghubungkan P1-P1 dan P2-P2 disebut…', o: ['Netral', 'Arde', 'Traveler'], j: 2 }
  ]
},

'wiring-s2': {
  tujuan: 'Latihan wiring motor industri: motor 3 fasa lewat MCB, kontrol dengan kontaktor, serta hubungan bintang dan segitiga di terminal box.',
  langkah: [
    'Skenario "Motor 3 Fasa via MCB": R/S/T ke MCB 3 kutub, keluarannya ke U/V/W motor. ON-kan MCB lalu "Periksa".',
    'Skenario "Kontaktor — Kontrol Motor": kontrol L → saklar kontrol → A1, A2 → N; daya lewat kontak utama T1/T2 ke motor.',
    'Skenario "Hubungan Bintang": satukan U2-V2-W2, lalu U1→R, V1→S, W1→T.',
    'Skenario "Hubungan Segitiga": U1+W2 → R, V1+U2 → S, W1+V2 → T.',
    'Bandingkan tegangan per belitan bintang (220 V) dan segitiga (380 V) pada panel hasil.'
  ],
  hasil: [
    'MCB 3 kutub memutus ketiga fasa sekaligus supaya motor tidak pernah berjalan satu fasa (single phasing).',
    'Coil kontaktor bekerja di rangkaian kontrol arus kecil, kontak utamanya menyambung rangkaian daya arus besar.',
    'Bintang: tegangan belitan = tegangan fasa-netral; segitiga: tegangan belitan = tegangan fasa-fasa. Salah pilih bisa membakar motor.'
  ],
  uji: [
    { q: 'Motor 380 V Δ / 660 V Y disambung ke jaringan 380 V harus dalam hubungan…', o: ['Segitiga', 'Bintang', 'Bebas'], j: 0 },
    { q: 'Terminal A1-A2 pada kontaktor adalah…', o: ['Kontak utama', 'Coil', 'Kontak bantu'], j: 1 }
  ]
},

'wiring-s3': {
  tujuan: 'Latihan wiring distribusi: gardu 20 kV ke trafo ke beban 400 V, sambungan kWh meter, dan proteksi MCB satu fasa.',
  langkah: [
    'Skenario "Gardu Distribusi": sumber 20 kV R/S/T → LBS → trafo primer; sekunder r/s/t → beban U/V/W. ON-kan LBS, "Periksa".',
    'Skenario "kWh Meter 1 Fasa": L → terminal 1, N → terminal 2, terminal 3 → beban, terminal 4 → beban.',
    'Skenario "Proteksi 1 Fasa": L → MCB → beban, N langsung.',
    'Pada tiap skenario buka "Penjelasan" di bawah papan untuk membaca fungsi komponennya.'
  ],
  hasil: [
    'Rantai distribusi: jaringan menengah 20 kV → trafo → 400/230 V pelanggan.',
    'kWh meter dipasang di antara sumber dan beban dengan urutan terminal baku agar pengukurannya benar dan tidak bisa dibalik.',
    'MCB hanya di jalur fasa; netral tidak diputus supaya tidak ada tegangan mengambang di beban.'
  ],
  uji: [
    { q: 'Terminal 3 pada kWh meter 1 fasa adalah…', o: ['L masuk', 'N masuk', 'L keluar'], j: 2 },
    { q: 'LBS pada gardu distribusi berada di sisi…', o: ['20 kV', '400 V', 'Beban'], j: 0 }
  ]
},

'wiring-s4': {
  tujuan: 'Latihan wiring sisi transmisi-distribusi: gardu 20 kV ke trafo ke beban, serta suplai motor 3 fasa lewat MCB tiga kutub.',
  langkah: [
    'Skenario "Gardu Distribusi": sumber 20 kV R/S/T → LBS → trafo → beban 400 V. ON-kan LBS lalu "Periksa".',
    'Skenario "Motor 3 Fasa via MCB": R/S/T ke MCB 3 kutub lalu ke U/V/W motor.',
    'Perhatikan bagaimana ketiga fasa selalu diperlakukan bersama, baik di LBS maupun MCB 3 kutub.'
  ],
  hasil: [
    'Peralatan 3 fasa memutus tiga fasa serempak agar tidak ada kondisi satu fasa hilang.',
    'Trafo adalah penghubung antar tingkat tegangan; sisi primer dan sekunder tidak pernah terhubung langsung.',
    'Urutan fasa R-S-T dijaga dari gardu sampai motor supaya arah putaran benar.'
  ],
  uji: [
    { q: 'Sisi primer dan sekunder trafo terhubung secara…', o: ['Langsung dengan kabel', 'Magnetik, tanpa sambungan listrik', 'Lewat netral'], j: 1 },
    { q: 'Urutan fasa tertukar pada motor 3 fasa menyebabkan…', o: ['Motor terbakar', 'Motor tidak berputar', 'Arah putaran terbalik'], j: 2 }
  ]
},

'wiring-s5': {
  tujuan: 'Bagi analis energi: memahami dari mana data konsumsi berasal dengan merangkai proteksi MCB dan sambungan kWh meter.',
  langkah: [
    'Skenario "Proteksi 1 Fasa": L → MCB → beban, N langsung. ON-kan MCB lalu "Periksa".',
    'Skenario "kWh Meter 1 Fasa": L → terminal 1, N → terminal 2, terminal 3 dan 4 ke beban.',
    'Baca tutorial: apa yang dihitung meter dan apa yang tidak.'
  ],
  hasil: [
    'Meter hanya mencatat energi yang melewati terminal keluarnya; beban sebelum meter tidak tercatat.',
    'Data kWh yang dianalisis adalah hasil pengukuran fisik ini, sehingga kesalahan wiring berarti data salah.',
    'MCB melindungi kabel dan beban; ia tidak mengukur energi.'
  ],
  uji: [
    { q: 'Beban yang disambung sebelum kWh meter akan…', o: ['Tidak tercatat', 'Tercatat dua kali', 'Tercatat normal'], j: 0 },
    { q: 'Yang mencatat energi pada instalasi?', o: ['MCB', 'kWh meter', 'Saklar'], j: 1 }
  ]
},

'wiring-s6': {
  tujuan: 'Bagi auditor energi: merangkai MCB, kWh meter, dan kontrol motor dengan kontaktor untuk memahami titik-titik pengukuran di lapangan.',
  langkah: [
    'Skenario "Proteksi 1 Fasa": L → MCB → beban, N langsung.',
    'Skenario "kWh Meter 1 Fasa": pasang meter di antara sumber dan beban sesuai urutan terminal 1-2-3-4.',
    'Skenario "Kontaktor — Kontrol Motor": rangkaian kontrol ke coil A1-A2, rangkaian daya lewat kontak utama ke motor.',
    'Tekan "Periksa" pada tiap skenario, lalu baca tutorialnya.'
  ],
  hasil: [
    'Auditor perlu tahu di mana meter dipasang untuk menentukan apa saja yang termasuk dalam angka konsumsi.',
    'Motor yang dikendalikan kontaktor bisa dipasangi meter atau CT di sisi daya untuk sub-metering.',
    'Kontrol dan daya terpisah; pengukuran energi dilakukan di sisi daya.'
  ],
  uji: [
    { q: 'Untuk sub-metering satu motor, pengukuran dipasang di…', o: ['Rangkaian kontrol', 'Coil kontaktor', 'Sisi daya menuju motor'], j: 2 },
    { q: 'Urutan terminal kWh meter 1 fasa?', o: ['1 L masuk, 2 N masuk, 3 L keluar, 4 N keluar', '1 N masuk, 2 L masuk, 3 N keluar, 4 L keluar', 'Bebas'], j: 0 }
  ]
},

'wiring-s7': {
  tujuan: 'Latihan wiring pembangkitan terbarukan: string PV seri, combiner paralel, PLTS on-grid, modul baterai seri, BMS, dan hubungan bintang generator/motor.',
  langkah: [
    'Skenario "String Panel Surya": PV1(−) → PV2(+), PV2(−) → PV3(+); PV1(+) → DC+ inverter, PV3(−) → DC− inverter.',
    'Skenario "2 String Paralel": buat dua string, lalu satukan semua (+) dan semua (−) ke inverter.',
    'Skenario "PLTS On-Grid": string → DC isolator → inverter → MCB AC → grid. ON-kan isolator dan MCB.',
    'Skenario "Baterai Seri": B1(−) → B2(+), B2(−) → B3(+); ujung + dan − ke inverter.',
    'Skenario "Baterai → BMS → Inverter": B+/B− ke baterai, P+/P− ke inverter.',
    'Skenario "Hubungan Bintang": satukan U2-V2-W2, U1/V1/W1 ke R/S/T.'
  ],
  hasil: [
    'Seri menjumlahkan tegangan (arus tetap); paralel menjumlahkan arus atau kapasitas (tegangan tetap). Berlaku untuk panel maupun baterai.',
    'Pada PLTS on-grid ada dua pemutus: DC isolator di sisi panel dan MCB di sisi AC.',
    'BMS selalu berada di antara baterai dan inverter; tidak ada daya baterai yang boleh melewatinya.'
  ],
  uji: [
    { q: 'Tiga modul 48 V disambung seri menghasilkan…', o: ['48 V', '144 V', '96 V'], j: 1 },
    { q: 'Dua string PV diparalel akan menambah…', o: ['Tegangan', 'Frekuensi', 'Arus'], j: 2 }
  ]
},

'wiring-s8': {
  tujuan: 'Bagi K3 listrik: merangkai stop kontak berarde, charger EV AC dengan RCBO dan PE, serta kontrol motor lewat kontaktor, dengan fokus pada keselamatan pengguna.',
  langkah: [
    'Skenario "Stop Kontak + Pembumian (Arde)": L lewat MCB, N langsung, pin PE ke arde. Indikator menyala = bertegangan.',
    'Skenario "EV Charging (SPKLU) AC + Pembumian": L → MCB/RCBO → L charger, N charger → N sumber, PE charger → pembumian.',
    'Skenario "Kontaktor — Kontrol Motor": kontrol lewat coil A1-A2, daya lewat kontak utama.',
    'Pada tiap skenario, coba lepaskan PE dan lihat peringatan yang muncul saat "Periksa".'
  ],
  hasil: [
    'PE adalah jalur bagi arus bocor agar proteksi trip sebelum arus mengalir lewat tubuh manusia.',
    'RCBO menggabungkan proteksi arus lebih (MCB) dan arus bocor (RCD) dalam satu alat, wajib untuk charger EV.',
    'Memisahkan rangkaian kontrol tegangan rendah dari rangkaian daya mengurangi risiko sentuh saat pengoperasian.'
  ],
  uji: [
    { q: 'Charger EV AC wajib dilindungi oleh…', o: ['RCBO (arus lebih + arus bocor)', 'MCB saja', 'Saklar biasa'], j: 0 },
    { q: 'Pin PE stop kontak terhubung ke…', o: ['Netral', 'Pembumian/arde', 'Fasa'], j: 1 }
  ]
},

'wiring-s9': {
  tujuan: 'Bagi sales & technical marketing: memahami dua rangkaian yang paling sering ditanyakan pelanggan, lampu paralel dan sambungan kWh meter.',
  langkah: [
    'Skenario "Dua Lampu Paralel": OUT saklar → kiri L1 dan kiri L2; kanan keduanya → N.',
    'Skenario "kWh Meter 1 Fasa": L → 1, N → 2, terminal 3 dan 4 ke beban.',
    'Tekan "Periksa" dan baca tutorial supaya bisa menjelaskan ke pelanggan mengapa demikian.'
  ],
  hasil: [
    'Semua beban rumah dipasang paralel supaya tiap alat mendapat 230 V penuh dan bisa dinyalakan sendiri-sendiri.',
    'kWh meter adalah alat transaksi PLN; posisinya sebelum MCB utama dan tersegel.',
    'Menjelaskan rangkaian dasar dengan benar membangun kepercayaan pelanggan.'
  ],
  uji: [
    { q: 'Beban rumah tangga dirangkai…', o: ['Seri', 'Campuran acak', 'Paralel'], j: 2 },
    { q: 'Posisi kWh meter PLN?', o: ['Sebelum MCB utama, tersegel', 'Setelah MCB utama', 'Di tiap ruangan'], j: 0 }
  ]
},

'wiring-s10': {
  tujuan: 'Bagi PV engineer: merangkai string seri, combiner paralel, dan PLTS on-grid lengkap dengan DC isolator dan MCB AC.',
  langkah: [
    'Skenario "String Panel Surya": seri PV1 → PV2 → PV3; ujung + ke DC+ inverter, ujung − ke DC−.',
    'Skenario "2 String Paralel": dua string masing-masing dua modul, semua + jadi satu, semua − jadi satu.',
    'Skenario "PLTS On-Grid": PV1(+) → DC isolator → DC+ inverter; PV2(−) → DC−; AC inverter L → MCB → GRID L; N → GRID N.',
    'ON-kan DC isolator dan MCB, tekan "Periksa", lalu baca tutorial tentang anti-islanding.'
  ],
  hasil: [
    'Tegangan string = jumlah tegangan modul; arus array = jumlah arus string. Ini dasar mencocokkan array dengan inverter.',
    'DC isolator harus ON saat operasi dan OFF saat perawatan; panel selalu bertegangan selama ada cahaya.',
    'Inverter on-grid mengunci ke tegangan dan frekuensi grid dan berhenti saat grid padam.'
  ],
  uji: [
    { q: 'Tegangan string PV adalah…', o: ['Tegangan satu modul', 'Jumlah tegangan modul seri', 'Rata-rata tegangan modul'], j: 1 },
    { q: 'Sebelum menyentuh terminal DC inverter, yang harus dilakukan?', o: ['Matikan MCB AC saja', 'Tunggu malam', 'OFF-kan DC isolator dan pastikan bebas tegangan'], j: 2 }
  ]
},

'wiring-s11': {
  tujuan: 'Bagi sustainability & carbon: memahami fisik pembangkitan hijau dengan merangkai string PV dan proteksi MCB.',
  langkah: [
    'Skenario "String Panel Surya": seri tiga modul, ujung + dan − ke inverter. Tekan "Periksa".',
    'Skenario "Proteksi 1 Fasa": L → MCB → beban, N langsung.',
    'Baca tutorial tentang bagaimana kWh PV yang dihasilkan diterjemahkan menjadi penurunan emisi.'
  ],
  hasil: [
    'Energi PV yang terpakai menggantikan kWh grid; itulah dasar angka pengurangan emisi Scope 2.',
    'Rangkaian DC panel berbeda dari AC; keduanya butuh proteksi masing-masing.',
    'Memahami wiring dasar membantu memverifikasi klaim energi hijau sebuah fasilitas.'
  ],
  uji: [
    { q: 'Penurunan emisi dari PLTS dihitung dari…', o: ['kWh grid yang tergantikan × faktor emisi', 'Jumlah panel', 'Luas atap'], j: 0 },
    { q: 'Keluaran panel surya berupa arus…', o: ['AC', 'DC', 'Tiga fasa'], j: 1 }
  ]
},

'wiring-s12': {
  tujuan: 'Bagi EV & charging: merangkai charger AC berarde dengan RCBO, modul baterai paralel, dan pack lewat BMS ke inverter.',
  langkah: [
    'Skenario "EV Charging (SPKLU) AC + Pembumian": L → MCB/RCBO → L charger; N charger → N; PE charger → pembumian. ON-kan lalu "Periksa".',
    'Skenario "Baterai Paralel": B1(+) dan B2(+) → DC+ inverter, B1(−) dan B2(−) → DC−.',
    'Skenario "Baterai → BMS → Inverter": B+/B− ke baterai, P+/P− ke inverter.',
    'Bandingkan paralel (kapasitas naik) dengan seri (tegangan naik) di tutorial.'
  ],
  hasil: [
    'Charger EV membutuhkan tiga hal: proteksi arus lebih, proteksi arus bocor, dan pembumian.',
    'Modul baterai paralel menambah Ah dengan tegangan tetap; modul paralel harus sama tegangannya saat disambung.',
    'BMS di antara pack dan inverter melindungi sel dari arus, tegangan, dan suhu berlebih.'
  ],
  uji: [
    { q: 'Dua modul 48 V 100 Ah diparalel menghasilkan…', o: ['96 V 100 Ah', '48 V 100 Ah', '48 V 200 Ah'], j: 2 },
    { q: 'Terminal P+/P− pada BMS menuju…', o: ['Inverter/beban', 'Baterai', 'Pembumian'], j: 0 }
  ]
},

'wiring-s13': {
  tujuan: 'Bagi waste-to-energy: merangkai generator/motor bintang, kontrol kontaktor, dan gardu 20 kV, komponen kelistrikan sebuah PLTSa.',
  langkah: [
    'Skenario "Hubungan Bintang": satukan U2-V2-W2, sambungkan U1/V1/W1 ke R/S/T.',
    'Skenario "Kontaktor — Kontrol Motor": kontrol ke A1-A2, daya lewat kontak utama ke motor (misalnya motor konveyor sampah).',
    'Skenario "Gardu Distribusi": 20 kV → LBS → trafo → beban 400 V.',
    'Tekan "Periksa" pada tiap skenario dan baca tutorial.'
  ],
  hasil: [
    'PLTSa punya banyak motor bantu (konveyor, blower, pompa) yang semua dikendalikan lewat kontaktor.',
    'Daya generator dievakuasi lewat trafo ke jaringan menengah, kebalikan dari gardu distribusi pelanggan.',
    'Hubungan bintang memberi titik netral dan tegangan belitan lebih rendah.'
  ],
  uji: [
    { q: 'Motor konveyor di PLTSa dikendalikan lewat…', o: ['Saklar lampu', 'Kontaktor', 'kWh meter'], j: 1 },
    { q: 'Titik bintang terbentuk dengan menyatukan…', o: ['U1-V1-W1', 'R-S-T', 'U2-V2-W2'], j: 2 }
  ]
},

'wiring-s14': {
  tujuan: 'Bagi hidrogen: merangkai pack baterai lewat BMS ke inverter dan proteksi MCB, dasar sistem daya DC yang juga dipakai elektroliser dan fuel cell.',
  langkah: [
    'Skenario "Baterai → BMS → Inverter": baterai (+) → B+, (−) → B−; P+ → DC+ inverter, P− → DC−.',
    'Skenario "Proteksi 1 Fasa": L → MCB → beban, N langsung.',
    'Tekan "Periksa" dan baca tutorial tentang keselamatan sistem DC.'
  ],
  hasil: [
    'Sistem hidrogen (elektroliser, fuel cell, penyimpanan) bekerja di sisi DC dan membutuhkan pengawasan seperti BMS.',
    'Proteksi DC berbeda dari AC karena busur api DC tidak padam sendiri di titik nol.',
    'Pola sumber → pengawas/proteksi → konverter berulang di semua sistem energi baru.'
  ],
  uji: [
    { q: 'Fuel cell dan elektroliser bekerja pada sisi…', o: ['DC', 'AC 3 fasa', '20 kV'], j: 0 },
    { q: 'Mengapa memutus arus DC lebih sulit daripada AC?', o: ['Arus DC lebih kecil', 'Busur api DC tidak melewati titik nol', 'DC tidak berbahaya'], j: 1 }
  ]
},

'wiring-s15': {
  tujuan: 'Bagi baterai & BESS: merangkai modul seri (naikkan tegangan), paralel (naikkan kapasitas), dan pack lewat BMS ke inverter.',
  langkah: [
    'Skenario "Baterai Seri": B1(−) → B2(+), B2(−) → B3(+); B1(+) → DC+, B3(−) → DC−. Baca tegangan total.',
    'Skenario "Baterai Paralel": semua (+) jadi satu ke DC+, semua (−) ke DC−. Baca kapasitas total.',
    'Skenario "Baterai → BMS → Inverter": B+/B− ke pack, P+/P− ke inverter.',
    'Tekan "Periksa" dan bandingkan angka tegangan dan Ah antar skenario.'
  ],
  hasil: [
    'Seri: tegangan dijumlah, Ah tetap. Paralel: Ah dijumlah, tegangan tetap. Pack nyata memakai kombinasi keduanya (xSyP).',
    'Modul yang diparalel harus setara tegangannya, kalau tidak arus penyeimbang besar mengalir saat disambung.',
    'BMS melindungi pack; inverter/PCS tidak boleh disambung langsung ke sel.'
  ],
  uji: [
    { q: 'Susunan 4S2P dari sel 3,2 V 100 Ah menghasilkan…', o: ['6,4 V 400 Ah', '25,6 V 100 Ah', '12,8 V 200 Ah'], j: 2 },
    { q: 'Menyambung paralel dua modul dengan tegangan berbeda jauh menyebabkan…', o: ['Arus penyeimbang besar yang berbahaya', 'Tidak ada masalah', 'Tegangan naik'], j: 0 }
  ]
},

'wiring-s16': {
  tujuan: 'Bagi kontrol & otomasi: merangkai kontrol motor dengan kontaktor serta hubungan bintang dan segitiga, dasar sebelum masuk ke PLC dan VFD.',
  langkah: [
    'Skenario "Kontaktor — Kontrol Motor": kontrol L → saklar → A1, A2 → N; daya lewat T1/T2 ke motor. ON-kan kontrol.',
    'Skenario "Hubungan Bintang": satukan U2-V2-W2; U1/V1/W1 ke R/S/T.',
    'Skenario "Hubungan Segitiga": U1+W2 → R, V1+U2 → S, W1+V2 → T.',
    'Tekan "Periksa" dan baca tutorial; lanjutkan ke lab PLC I/O dan VFD di halaman Labs.'
  ],
  hasil: [
    'Kontaktor adalah aktuator dasar otomasi: sinyal kecil di coil mengendalikan daya besar di kontak utama.',
    'Bintang dan segitiga mengubah tegangan belitan; starter Y-Δ memanfaatkan ini untuk mengurangi arus start.',
    'Semua kontrol lanjutan (PLC, VFD) tetap berujung pada rangkaian daya motor yang sama.'
  ],
  uji: [
    { q: 'Bagian kontaktor yang menerima sinyal kontrol?', o: ['Kontak utama', 'Coil A1-A2', 'Overload'], j: 1 },
    { q: 'Pada starter Y-Δ, motor berjalan penuh dalam hubungan…', o: ['Bintang', 'Seri', 'Segitiga'], j: 2 }
  ]
},

/* ───────────── WORLD ELECTRICITY (peta-dunia.html) ───────────── */

'world-electricity-s7': {
  tujuan: 'Membaca peta pembangkit listrik dunia untuk melihat di mana listrik sebuah negara benar-benar dihasilkan, dari bahan bakar apa, dan seberapa besar kapasitasnya.',
  langkah: [
    'Perhatikan legenda: warna titik menunjukkan bahan bakar, ukurannya menunjukkan kapasitas dalam MW.',
    'Ketik "Indonesia" di kotak cari negara. Baca ringkasan jumlah pembangkit dan total kapasitasnya.',
    'Nyalakan saklar "Hanya EBT" dan bandingkan: berapa banyak titik yang tersisa dibanding tampilan penuh.',
    'Ganti negara ke Norwegia, lalu ke Australia. Amati bagaimana pola warnanya berbeda sama sekali.',
    'Nyalakan "Interkoneksi grid" untuk melihat jaringan penghubung antarnegara, lalu coba mode 3D agar tinggi kolom mewakili kapasitas.'
  ],
  hasil: [
    'Bauran pembangkitan sebuah negara ditentukan sumber daya yang dimilikinya: air di pegunungan, batu bara di cekungan tambang, angin di pesisir.',
    'Kapasitas terpasang (MW) berbeda dari energi yang dihasilkan (MWh): banyak titik kecil EBT bisa kalah produksi dari satu pembangkit termal besar yang beroperasi terus-menerus.',
    'Interkoneksi antarnegara memungkinkan kelebihan energi terbarukan di satu wilayah dipakai wilayah lain, sehingga bauran bersih lebih mudah dinaikkan.'
  ],
  uji: [
    { q: 'Ukuran titik pada peta ini mewakili…', o: ['Kapasitas pembangkit dalam MW', 'Umur pembangkit', 'Harga listrik'], j: 0 },
    { q: 'Dua negara punya kapasitas EBT sama, tetapi energi tahunannya berbeda. Penyebab paling mungkin?', o: ['Jumlah pembangkitnya berbeda', 'Faktor kapasitas sumber dayanya berbeda', 'Tegangannya berbeda'], j: 1 }
  ]
},

'world-electricity-s4': {
  tujuan: 'Melihat letak pembangkit besar dunia dan jaringan interkoneksi yang menghubungkannya, dasar memahami mengapa saluran transmisi dibangun di jalur tertentu.',
  langkah: [
    'Nyalakan saklar "Interkoneksi grid" untuk memunculkan jaringan penghubung antarwilayah.',
    'Cari Eropa: amati kerapatan interkoneksi antarnegara yang saling berdekatan.',
    'Bandingkan dengan Indonesia: perhatikan pembangkit tersebar di pulau-pulau tanpa satu jaringan tunggal.',
    'Nyalakan "Termasuk rencana" untuk melihat rencana interkoneksi yang belum terbangun.',
    'Cari satu pembangkit berkapasitas besar dan perkirakan ke arah mana dayanya harus dievakuasi.'
  ],
  hasil: [
    'Transmisi dibangun mengikuti jarak antara pusat pembangkit dan pusat beban; makin jauh, makin tinggi tegangan yang dipilih.',
    'Jaringan yang saling terhubung membuat cadangan daya bisa dibagi, sehingga tiap negara tidak perlu menyiapkan cadangan sendiri sebesar beban puncaknya.',
    'Sistem kepulauan seperti Indonesia menghadapi tantangan berbeda: interkoneksi laut mahal, sehingga tiap sistem pulau harus punya cadangan sendiri.'
  ],
  uji: [
    { q: 'Manfaat utama interkoneksi antarwilayah?', o: ['Cadangan daya bisa dibagi bersama', 'Tegangan otomatis naik', 'Pembangkit jadi lebih murah dibangun'], j: 0 },
    { q: 'Pembangkit besar jauh dari pusat beban membutuhkan…', o: ['Transformator distribusi', 'Saluran transmisi tegangan tinggi', 'Kapasitor bank'], j: 1 }
  ]
},

'world-electricity-s5': {
  tujuan: 'Berlatih membaca kumpulan data besar lewat peta: 34.900+ pembangkit di 167 negara, dan menarik kesimpulan yang tidak terlihat dari tabel.',
  langkah: [
    'Pilih beberapa negara berurutan dan catat jumlah pembangkit serta total kapasitasnya.',
    'Hitung rata-rata kapasitas per pembangkit tiap negara; bandingkan negara bertumpu pembangkit besar dengan yang bertumpu banyak unit kecil.',
    'Nyalakan "Hanya EBT" dan lihat bagaimana pola sebarannya berubah — EBT cenderung banyak titik berkapasitas kecil.',
    'Cari pencilan: satu titik sangat besar di tengah negara yang kapasitasnya kecil.',
    'Rumuskan satu pertanyaan analisis yang bisa dijawab dengan data ini, misalnya hubungan kapasitas per kapita dengan tingkat pendapatan.'
  ],
  hasil: [
    'Rata-rata kapasitas per pembangkit menunjukkan struktur sistem: terpusat pada sedikit unit besar, atau tersebar pada banyak unit kecil.',
    'Sebaran geografis adalah dimensi data yang hilang kalau hanya melihat angka total per negara.',
    'Pencilan pada data energi biasanya punya cerita: satu bendungan raksasa, satu PLTU mulut tambang, atau satu proyek ekspor.'
  ],
  uji: [
    { q: 'Negara dengan banyak pembangkit kecil dibanding sedikit pembangkit besar menandakan…', o: ['Struktur sistem yang lebih tersebar', 'Konsumsi listrik lebih rendah', 'Tarif listrik lebih mahal'], j: 0 },
    { q: 'Hal yang tidak bisa dibaca dari total kapasitas per negara saja?', o: ['Jumlah penduduk', 'Sebaran geografis pembangkit', 'Nama negara'], j: 1 }
  ]
},

'world-electricity-s10': {
  tujuan: 'Melihat di mana PLTS dunia terpasang dan seberapa besar kapasitasnya, sebagai pembanding saat merancang PLTS di Indonesia.',
  langkah: [
    'Nyalakan saklar "Hanya EBT" lalu perhatikan titik berwarna surya pada peta.',
    'Cari Tiongkok dan India: amati kelompok PLTS skala utilitas berkapasitas ratusan MW.',
    'Bandingkan dengan Jerman yang kapasitas suryanya besar tetapi tersebar dalam banyak titik kecil.',
    'Cari Indonesia dan lihat berapa banyak titik surya yang muncul dibanding pembangkit termalnya.',
    'Catat satu PLTS besar beserta kapasitasnya sebagai acuan skala saat menyusun proposal proyek.'
  ],
  hasil: [
    'PLTS utilitas terpusat dan PLTS atap tersebar menghasilkan pola peta yang sangat berbeda meski kapasitas totalnya bisa sama.',
    'Indonesia berada di garis khatulistiwa dengan penyinaran stabil sepanjang tahun, namun kapasitas terpasangnya masih jauh di bawah negara dengan penyinaran lebih rendah — hambatannya bukan matahari.',
    'Skala proyek surya dibaca dalam MWp; membandingkannya dengan proyek nyata di peta membuat angka proposal lebih masuk akal.'
  ],
  uji: [
    { q: 'Jerman punya kapasitas surya besar meski penyinarannya lebih rendah dari Indonesia. Ini menunjukkan…', o: ['Penyinaran tidak berpengaruh', 'Kebijakan dan pembiayaan sama menentukannya', 'Datanya keliru'], j: 1 },
    { q: 'PLTS atap yang tersebar dibanding PLTS utilitas akan tampak di peta sebagai…', o: ['Banyak titik kecil', 'Satu titik besar', 'Tidak tampak sama sekali'], j: 0 }
  ]
},

'world-electricity-s11': {
  tujuan: 'Menghubungkan bauran pembangkitan sebuah negara dengan emisi listriknya, dasar perhitungan jejak karbon Scope 2 sebuah perusahaan.',
  langkah: [
    'Cari Indonesia dan perhatikan dominasi pembangkit berbahan bakar batu bara pada petanya.',
    'Bandingkan dengan Prancis (nuklir) dan Norwegia (air): amati warna yang mendominasi.',
    'Nyalakan "Hanya EBT" pada tiap negara tadi dan bandingkan berapa banyak yang tersisa.',
    'Simpulkan urutan negara dari yang listriknya paling bersih ke paling berat emisi.',
    'Kaitkan dengan pekerjaanmu: kWh yang dibeli perusahaan di Indonesia membawa emisi jauh lebih besar daripada kWh yang sama di Norwegia.'
  ],
  hasil: [
    'Emisi Scope 2 sebuah perusahaan ditentukan bauran listrik jaringan tempatnya beroperasi, bukan oleh peralatannya saja.',
    'Menurunkan emisi Scope 2 hanya bisa lewat dua jalan: memakai lebih sedikit kWh, atau mengubah sumber kWh itu.',
    'Negara dengan bauran air atau nuklir besar memiliki faktor emisi listrik rendah tanpa perusahaan di sana melakukan apa pun.'
  ],
  uji: [
    { q: 'Pabrik yang sama dipindah dari Indonesia ke Norwegia. Emisi Scope 2-nya…', o: ['Turun karena bauran listriknya lebih bersih', 'Tetap sama', 'Naik karena jaraknya jauh'], j: 0 },
    { q: 'Faktor emisi listrik sebuah negara paling ditentukan oleh…', o: ['Jumlah pelanggan', 'Bauran sumber pembangkitnya', 'Tegangan jaringan'], j: 1 }
  ]
},

/* ───────────── AUDIT ENERGI GEDUNG (audit-gedung.html) ───────────── */

'audit-gedung': {
  tujuan: 'Mengaudit energi operasional gedung seperti auditor di lapangan: dari data gedung dan tiap sistem sampai IKE, posisi terhadap pembanding nasional, emisi, dan daftar tindakan hemat lengkap dengan payback.',
  langkah: [
    'Pilih mode: "Alat bebas" untuk gedung Anda sendiri, atau "Kasus latihan" untuk kantor, hotel, rumah sakit, atau mal yang dinilai otomatis.',
    'Di kasus latihan, baca "Lembar data" lalu pilih mengisi sendiri dari lembar itu atau memuat data ke formulir.',
    'Isi "Data gedung" dan "Jadwal dan suhu": GFA, tagihan PLN 12 bulan, jam operasi, setpoint, PLTS, dan BMS.',
    'Isi tiap sistem: pendinginan, ventilasi, pencahayaan per ruang (LPD langsung dibandingkan dengan SNI 6197:2020), lift, air panas, dan peralatan.',
    'Buka "Ringkasan energi": bandingkan total model dengan tagihan. Selisih lebih dari 10% berarti ada data yang perlu diperiksa.',
    'Di kasus latihan, kerjakan "Lembar jawaban" lalu kirim. Hasil lengkap dan pembahasan terbuka setelah jawaban dikirim.',
    'Baca "Hasil dan rekomendasi": IKE, posisi terhadap pembanding, emisi cakupan 1 dan 2, serta tindakan hemat dengan investasi dan payback. Cetak sebagai laporan bila perlu.'
  ],
  hasil: [
    'IKE = (konsumsi listrik + energi bahan bakar) ÷ luas lantai kotor; konsumsi listrik = impor PLN ditambah produksi PLTS.',
    'Model per sistem harus direkonsiliasi dengan tagihan sebelum dipakai untuk menentukan sistem terbesar dan peluang hemat.',
    'Penghematan beberapa tindakan pada sistem yang sama ditumpuk berurutan, tidak dijumlahkan, agar tidak dihitung dua kali.',
    'Emisi listrik PLN termasuk cakupan 2; pembakaran bahan bakar dan kebocoran refrigeran termasuk cakupan 1.'
  ],
  uji: [
    { q: 'Tagihan PLN 2.000.000 kWh, PLTS atap 100.000 kWh, GFA 10.000 m², tanpa bahan bakar. Berapa IKE?', o: ['200 kWh/m²/tahun', '210 kWh/m²/tahun', '190 kWh/m²/tahun'], j: 1 },
    { q: 'LED menghemat 30% energi lampu dan sensor 20%. Bila dipasang bersama, hemat gabungan pada energi lampu adalah…', o: ['50%', '44%', '20%'], j: 1 }
  ]
},

/* ───────────── MRV KARBON GEDUNG (mrv-gedung.html) ───────────── */

'mrv-gedung': {
  tujuan: 'Menjalankan siklus MRV karbon gedung: memproyeksikan emisi stok gedung nasional terhadap target Net Zero, lalu mengukur, melaporkan, dan memverifikasi emisi portofolio gedung seperti verifikator pihak ketiga.',
  langkah: [
    'Pilih mode: "Alat bebas" untuk data Anda sendiri, atau "Kasus latihan" (stok nasional, portofolio pemda, verifikasi klaim perusahaan) yang dinilai otomatis.',
    'Di kelompok Nasional, isi data dasar 2025 per tipe gedung, lalu nyalakan tuas kebijakan: dekarbonisasi listrik, standar gedung baru, retrofit, dan material rendah karbon.',
    'Baca "Jalur emisi" dan "Target": bandingkan BAU, kebijakan, dan jalur acuan Net Zero; lihat tuas mana yang paling besar sumbangannya.',
    'Di kelompok Portofolio, isi gedung tahun dasar dan tahun laporan (luas, kWh, bahan bakar, status gedung). Data hasil Audit Gedung dapat diimpor.',
    'Buka "Laporan emisi": emisi cakupan 1 dan 2, IKE like-for-like, dan posisi terhadap lintasan target.',
    'Buka "Verifikasi": periksa temuan (salah satuan, bulan kurang, faktor emisi berbeda, gedung dijual), hitung salah saji terhadap ambang materialitas 5%, lalu baca opininya.',
    'Di kasus latihan, kerjakan "Lembar jawaban" lalu kirim. Laporan dan verifikasi terbuka setelah jawaban dikirim.'
  ],
  hasil: [
    'Emisi operasional = energi × faktor emisi listrik; emisi embodied muncul dari gedung baru dan retrofit, dan porsinya naik saat listrik makin bersih.',
    'Kemajuan target memakai IKE like-for-like (gedung yang ada di kedua tahun), bukan total emisi yang ikut naik karena gedung baru.',
    'Tahun dasar disesuaikan bila ada perubahan struktur: gedung yang dijual dikeluarkan dari kedua tahun, gedung akuisisi ditambahkan ke tahun dasar.',
    'Salah saji = (dilaporkan − hitung ulang) ÷ dilaporkan; di atas 5% laporan tidak dapat diverifikasi sampai dikoreksi.'
  ],
  uji: [
    { q: 'Tahun dasar 10.000 tCO2e, laporan 8.000 tCO2e, tetapi faktor emisi listrik tahun dasar 0,87 dan tahun laporan 0,78. Kesimpulan yang tepat…', o: ['Hitung ulang tahun dasar dengan faktor yang sama sebelum menilai penurunan', 'Penurunan 20% sah karena sesuai data', 'Pakai faktor tahun dasar untuk kedua tahun tanpa catatan'], j: 0 },
    { q: 'Emisi dilaporkan 2.400 t, hasil hitung ulang verifikator 2.550 t. Salah saji dan opininya…', o: ['5,9%, wajar dengan catatan', '−6,25%, wajar tanpa catatan', '−6,25%, tidak terverifikasi karena melebihi 5%'], j: 2 }
  ]
},

/* ───────────── MANAJER ENERGI (manajer-energi.html) ───────────── */

'manajer-energi': {
  tujuan: 'Menjalankan sistem manajemen energi seperti manajer energi bersertifikat: dari cek kewajiban TOE sampai bukti peningkatan kinerja, mengikuti 9 unit SKKNI Manajer Energi dan ISO 50001.',
  langkah: [
    'Pilih "Alat bebas" untuk organisasi Anda, atau "Kasus latihan" (tekstil, makanan, hotel, rumah sakit, baja) yang dinilai otomatis.',
    'Unit 1–2: hitung TOE dan status wajib (industri 4.000, gedung 500 TOE), lalu periksa kebijakan energi dan tim.',
    'Unit 3: tetapkan SEU lewat Pareto, buat baseline regresi (R², CV(RMSE), uji t), lalu pilih aksi dalam anggaran.',
    'Unit 4–5: tutup celah kompetensi dan dokumen wajib, lalu bandingkan LCC dua peralatan.',
    'Unit 6: bandingkan energi aktual dengan harapan baseline, baca CUSUM, selidiki bulan boros.',
    'Unit 7–9: cek kepatuhan per tanggal, klasifikasikan temuan audit, dan tunjukkan tren peningkatan.',
    'Cetak draf di langkah "Dokumen". Di kasus latihan, kirim lembar jawaban untuk membuka hasil.'
  ],
  hasil: [
    'Kewajiban manajemen energi dihitung dari total semua energi dalam TOE (MWh ÷ 11,63), bukan dari listrik saja.',
    'EnPI rasio (energi ÷ produksi) menyesatkan bila ada beban tetap besar; baseline model regresi menormalisasi pengaruh produksi dan cuaca.',
    'Penghematan = energi harapan dari baseline dengan variabel periode laporan − energi aktual, bukan selisih mentah dengan tahun lalu.',
    'Kombinasi aksi dipilih dari NPV terbesar yang memenuhi target dan muat anggaran, sedangkan pembelian peralatan dinilai dari LCC, bukan harga beli.'
  ],
  uji: [
    { q: 'Pabrik memakai 30.000 MWh listrik dan 25.000 MWh batubara per tahun. Status manajemen energinya…', o: ['Wajib, karena total ±4.729 TOE ≥ 4.000 TOE', 'Tidak wajib, karena listriknya hanya ±2.580 TOE', 'Wajib, karena ≥ 500 TOE'], j: 0 },
    { q: 'Energi aktual tahun ini naik 2% dibanding tahun lalu, tetapi produksi naik 10%. Cara menilai kinerja energinya…', o: ['Kinerja memburuk karena energi naik', 'Bandingkan rasio energi per ton saja', 'Bandingkan aktual dengan energi harapan dari baseline yang dinormalisasi'], j: 2 }
  ]
},

/* ───────────── BENGKEL LISTRIK (bengkel.html) ───────────── */

'bengkel-motor': {
  tujuan: 'Merangkai panel kendali motor di meja kerja virtual, terminal demi terminal dengan warna kabel PUIL 2011, lalu membuktikan rangkaiannya bekerja lewat simulasi: dari lampu dan saklar sampai DOL, bintang-segitiga, maju-mundur, dan panel khas Indonesia.',
  langkah: [
    'Buka misi "Kabel pertama". Klik satu terminal lalu terminal tujuannya untuk memasang kabel; terminal yang diminta berkedip oranye di meja.',
    'Ikuti kartu misi di kanan (di HP: lembar bawah). Setiap langkah menyebut dua terminal, misalnya -F2:1 ke -S1:11; bila ada kabel salah, kartu meminta Anda melepasnya dulu.',
    'Tekan Simulasikan, lalu tekan tombol START/STOP di kotak tombol. Lihat kontaktor menarik, lampu panel menyala, dan motor berputar.',
    'Saat simulasi berjalan, pakai Multimeter: klik dua terminal untuk membaca tegangan. Saat padam, multimeter mengukur resistansi.',
    'Tekan Periksa misi. Pemeriksa menjalankan urutan uji lengkap, termasuk listrik padam lalu kembali dan relai beban lebih trip.',
    'Selesaikan semua misi satu level, lalu tekan "Kerjakan kuis level" (lulus 4 dari 5 soal).'
  ],
  hasil: [
    'Kontak penahan 13-14 dipasang paralel dengan tombol START, sedangkan tombol STOP (NC) seri di depannya: setelah START dilepas kumparan tetap mendapat arus lewat kontak penahan.',
    'Relai beban lebih tidak memutus arus motor sendiri. Kontak NC 95-96 memutus kumparan kontaktor, lalu kontaktor yang memutus motor, karena itu 95-96 wajib seri dengan kumparan.',
    'Starter bintang-segitiga dan maju-mundur memerlukan interlock: kontak NC kontaktor satu di jalur kumparan kontaktor lain, agar dua kontaktor tidak pernah menutup bersamaan dan menghubung-singkat fasa.',
    'Warna kabel menurut PUIL 2011: L1 coklat, L2 hitam, L3 abu-abu, N biru, PE hijau-kuning.'
  ],
  uji: [
    { q: 'Motor jalan saat START ditekan, tetapi berhenti begitu START dilepas. Penyebab paling mungkin…', o: ['Kontak penahan 13-14 belum dipasang paralel dengan START', 'Setelan relai beban lebih terlalu tinggi', 'Kabel PE motor belum terpasang'], j: 0 },
    { q: 'Mengapa kontak NC 95-96 relai beban lebih dipasang seri dengan kumparan kontaktor?', o: ['Agar motor berputar lebih cepat', 'Agar saat relai trip, kumparan kehilangan arus dan kontaktor memutus motor', 'Agar lampu panel menyala saat motor jalan'], j: 1 }
  ]
},

'bengkel-proteksi': {
  tujuan: 'Memilih, memasang, dan menguji pengaman instalasi tegangan rendah di meja kerja virtual: MCB, sekring, RCD/RCBO, MCCB, dan relai OCR/GFR, lalu membuktikan lewat simulasi gangguan bahwa pengaman yang tepat memutus dalam waktu yang aman, pada sistem TN maupun TT.',
  langkah: [
    'Masuk ke akun Electra, lalu buka misi pertama, MCB untuk sirkit kotak kontak. Klik satu terminal lalu terminal tujuannya untuk memasang kabel; terminal yang diminta berkedip oranye.',
    'Ikuti kartu misi. Bila misi meminta setelan (rating MCB, IΔn RCD, Is relai), klik komponennya di meja lalu pilih nilainya di kartu.',
    'Tekan Simulasikan. Klik titik gangguan atau tombol Buat gangguan isolasi di kartu untuk membuat hubung singkat atau arus bocor, lalu tombol Sentuh badan alat untuk melihat tegangan sentuh dan arus yang lewat tubuh.',
    'Buka Kurva I–t. Garis tiap pengaman menunjukkan waktu trip terhadap arus; titik bulat menandai trip terakhir di simulasi. Arahkan kursor untuk membaca waktu trip semua pengaman pada arus itu.',
    'Untuk RCD, pakai alat uji RCD: uji pada 1×IΔn harus trip dalam batas waktu, uji ½×IΔn tidak boleh trip.',
    'Tekan Periksa misi, lalu selesaikan kuis tiap level (lulus 4 dari 5 soal).'
  ],
  hasil: [
    'MCB melindungi kabel, bukan alat: rating MCB tidak boleh melebihi kemampuan hantar arus kabel. Kurva B, C, dan D berbeda pada arus trip magnetiknya (±3–5, 5–10, dan 10–20 kali In), sehingga beban dengan arus awal besar memerlukan kurva C atau D.',
    'Pada sistem TN, gangguan ke badan alat menjadi hubung singkat lewat PE sehingga MCB sendiri sudah trip cepat bila impedans lingkar Zs cukup kecil. Pada sistem TT, arus gangguan dibatasi tahanan elektroda RA, terlalu kecil untuk MCB, sehingga RCD wajib.',
    'RCD 30 mA melindungi orang dari sengatan; RCD tipe S di hulu sengaja ditunda agar RCD cabang memutus lebih dulu.',
    'Selektivitas tercapai bila kurva pengaman induk berada di atas kurva pengaman cabang pada seluruh rentang arus gangguan: hanya pengaman terdekat dengan gangguan yang trip.',
    'Kurva di lab disederhanakan dari bentuk khas lembar data. Untuk instalasi nyata pakai kurva dari pabrikan perangkat yang dipasang dan ketentuan PUIL 2011.'
  ],
  uji: [
    { q: 'Instalasi rumah memakai sistem TT dengan RA 30 Ω. Mengapa MCB saja tidak cukup untuk gangguan ke badan alat?', o: ['Arus gangguan hanya sekitar 230/(RA+RB) ≈ beberapa ampere, terlalu kecil untuk membuat MCB trip magnetik', 'MCB tidak bekerja pada tegangan 230 V', 'Gangguan ke badan alat tidak menimbulkan arus'], j: 0 },
    { q: 'MCB induk C32 (ambang seketika 160–320 A) dan MCB cabang B10 (30–50 A). Hubung singkat ±120 A di ujung cabang. Yang terjadi…', o: ['Keduanya trip bersamaan', 'Hanya B10 yang trip: 120 A di atas ambang seketika B10 tetapi di bawah batas bawah ambang C32', 'Hanya C32 yang trip'], j: 1 }
  ]
},

/* ───────────── 3 CAPACITOR BANK (capbank.html) ───────────── */

'prakiraan-beban': {
  tujuan: 'Memprakirakan energi terjual dan beban puncak sistem pulau sampai sepuluh tahun ke depan dengan beberapa metode dan skenario, lalu menyerahkan profil per jam ke model PLTS dan baterai.',
  langkah: [
    'Buka tab "Data", tekan "Muat contoh Rote Ndao", lalu periksa riwayat penjualan, pelanggan, PDRB, dan beban puncak.',
    'Buka tab "Prakiraan". Pilih "Metode tren" dan penggerak regresi, lalu bandingkan tren, ekonometrik, end-use, dan gabungannya.',
    'Baca "Uji balik": metode dengan MAPE terkecil pada tahun yang ditahan paling layak dipercaya.',
    'Ganti skenario rendah, dasar, dan tinggi, tambah beban baru, lalu periksa "Neraca daya": tahun berapa cadangan habis?',
    'Buka tab "Profil per jam", pilih "Tahun target", lalu baca puncak, faktor beban, dan kurva durasi beban.',
    'Tekan "Kirim ke Lab Analisis PLTS + Baterai" untuk memakai profil itu dalam simulasi PLTS dan baterai.'
  ],
  hasil: [
    'Tidak ada satu metode yang selalu benar: tren hanya membaca riwayat, ekonometrik bergantung pada penggerak, end-use bergantung pada asumsi per sektor.',
    'Uji balik dengan tahun yang ditahan memberi ukuran jujur (MAPE dan bias) untuk memilih atau membobot metode.',
    'Skenario rendah, dasar, dan tinggi menunjukkan rentang ketidakpastian; perencanaan kapasitas memakai rentang itu, bukan satu angka.',
    'Profil 8.760 jam menghubungkan prakiraan tahunan dengan model operasi PLTS dan baterai.'
  ],
  uji: [
    { q: 'Metode A punya MAPE uji balik 3,5%, metode B 10,5% pada tahun yang ditahan. Kesimpulan yang tepat…', o: ['Metode A lebih layak dipakai atau diberi bobot lebih besar', 'Metode B lebih aman karena angkanya lebih besar', 'Uji balik tidak berguna untuk memilih metode'], j: 0 },
    { q: 'Neraca daya menunjukkan cadangan sesudah unit terbesar lepas (N-1) negatif pada 2027 skenario tinggi. Artinya…', o: ['Sistem masih aman karena daya mampu lebih besar dari puncak', 'Tambahan kapasitas harus siap sebelum 2027 bila skenario tinggi terjadi', 'Prakiraan harus diturunkan supaya neraca seimbang'], j: 1 }
  ]
},

'lcoh-hidrogen': {
  tujuan: 'Menghitung biaya hidrogen hijau terlevelisasi (LCOH) dari PLTS dan elektroliser, lalu mencari ukuran dan parameter yang paling menentukan harganya.',
  langkah: [
    'Buka tab "Hitung LCOH" dan baca LCOH, produksi tahun pertama, dan faktor kapasitas elektroliser pada angka contoh.',
    'Baca "Dari mana biaya per kilogram berasal": komponen mana yang paling besar?',
    'Pilih "Alkaline", lalu bandingkan LCOH dan faktor kapasitasnya dengan PEM.',
    'Ganti "Listrik jaringan" ke "Jaringan menutup kekurangan sampai penuh" dan amati LCOH serta intensitas emisi terhadap ambang.',
    'Tekan "Kembalikan angka contoh", buka tab "Rasio & sensitivitas", lalu catat rasio terbaik dan parameter dengan batang terpanjang.',
    'Buka tab "Latihan" dan kerjakan empat soal sampai benar.'
  ],
  hasil: [
    'Elektroliser yang hanya mengikuti PLTS bekerja sekitar sepertiga waktu, sehingga CAPEX dan konsumsi energi per kg paling menentukan LCOH.',
    'Rasio PLTS : elektroliser punya titik termurah: terlalu kecil membuat elektroliser menganggur, terlalu besar membuang listrik.',
    'Listrik jaringan menaikkan jam operasi dan bisa menurunkan LCOH, tetapi dengan faktor emisi jaringan saat ini hidrogennya tidak lagi rendah karbon.',
    'Uji sensitivitas menunjukkan parameter mana yang perlu dinegosiasikan atau diukur paling teliti.'
  ],
  uji: [
    { q: 'Elektroliser 10 MW yang hanya memakai PLTS mempunyai faktor kapasitas 32%. Mengapa CAPEX elektroliser sangat berpengaruh pada LCOH?', o: ['Karena biaya alat dibagi ke produksi yang hanya sekitar sepertiga kapasitas penuh', 'Karena CAPEX dibayar ulang setiap tahun', 'Karena faktor kapasitas tidak memengaruhi LCOH'], j: 0 },
    { q: 'Memakai listrik jaringan untuk operasi penuh menurunkan LCOH, tetapi intensitas emisinya 30 kgCO₂e/kg H₂, jauh di atas ambang 3,38. Kesimpulan yang tepat…', o: ['Hidrogen itu tetap boleh disebut hijau karena ada PLTS', 'Hidrogen itu tidak lagi rendah karbon; perlu listrik terbarukan tambahan atau penyimpanan', 'Ambang emisi tidak berlaku bila LCOH lebih murah'], j: 1 }
  ]
},

'bess-jaringan': {
  tujuan: 'Menilai seberapa dalam frekuensi sistem pulau jatuh saat terjadi gangguan, menentukan daya baterai minimum agar tidak terjadi pelepasan beban, dan memeriksa apakah kapasitas baterai cukup untuk regulasi frekuensi harian.',
  langkah: [
    'Buka tab "Respons frekuensi" dengan skenario "Malam, tanpa PLTS". Bandingkan titik terendah frekuensi dengan baterai dan "Tanpa baterai".',
    'Pilih "Siang, PLTS 2 MW". Amati laju jatuh awal (RoCoF) dan energi putar yang lebih kecil.',
    'Tekan "Cari daya baterai minimum" dan catat daya baterai yang membuat frekuensi tetap di atas ambang.',
    'Ganti "Jenis gangguan" ke "PLTS turun karena awan" dan bandingkan daya hilang dengan cadangan putar.',
    'Buka tab "Regulasi harian". Baca ketahanan daya penuh, rentang SoC, dan siklus setara per hari, lalu matikan "Pemulihan SoC di dalam pita mati" dan bandingkan.',
    'Buka tab "Latihan" dan kerjakan empat soal sampai benar.'
  ],
  hasil: [
    'Inverter PLTS dan baterai tidak menyumbang inersia, jadi saat PLTS menggeser PLTD frekuensi jatuh lebih cepat dan lebih dalam.',
    'Baterai yang bereaksi dalam ratusan milidetik menahan titik terendah frekuensi jauh lebih baik daripada governor PLTD.',
    'Daya baterai (MW) menentukan respons gangguan, sedangkan kapasitas (MWh) dan pemulihan SoC menentukan kesiapan selama regulasi harian.',
    'Bila daya hilang lebih besar dari cadangan putar, frekuensi tidak kembali dekat 50 Hz tanpa baterai atau pelepasan beban.'
  ],
  uji: [
    { q: 'Mengapa titik terendah frekuensi lebih dalam pada siang hari ketika PLTS menanggung 2 MW beban?', o: ['Karena PLTD yang menyala lebih sedikit sehingga energi putar sistem lebih kecil', 'Karena PLTS menambah inersia sistem', 'Karena beban siang selalu lebih besar'], j: 0 },
    { q: 'Regulasi seminggu menunjukkan SoC pernah menyentuh batas dan sebagian langkah gagal diikuti. Tindakan yang paling tepat…', o: ['Menambah daya MW baterai saja', 'Menambah kapasitas MWh atau mengaktifkan pemulihan SoC', 'Memperlebar ambang pelepasan beban'], j: 1 }
  ]
},

'pv-bess': {
  tujuan: 'Menilai kelayakan PLTS atap dan baterai untuk satu bangunan: tagihan, umur baterai, dan lima ukuran investasi, lalu mencari ukuran sistem dengan nilai kini bersih (NPV) tertinggi.',
  langkah: [
    'Di "Skenario awal" pilih rumah atau pabrik, buka tab "Analisis", lalu tekan "Muat contoh" atau unggah data beban Anda sendiri.',
    'Periksa bagian "Sistem" dan "Tarif": ukuran PLTS, kapasitas dan harga baterai, tarif, dan harga ekspor (nol sesuai Permen ESDM 2/2024).',
    'Tekan "Jalankan analisis". Bandingkan tagihan tanpa sistem, dengan PV, dan dengan PV + baterai.',
    'Baca NPV, AROI, balik modal, dan subsidi yang diperlukan, untuk PV saja dan untuk baterai.',
    'Ubah harga baterai atau suhu sel, jalankan lagi, dan amati perubahan umur baterai dan NPV.',
    'Buka tab "Sizing", tekan "Jalankan optimasi ukuran", lalu baca ukuran PV dan baterai terbaik beserta jadwal penggantiannya.'
  ],
  hasil: [
    'Tanpa ekspor berbayar, nilai PLTS atap datang dari swakonsumsi; PV yang jauh lebih besar dari beban siang membuang energi dan menurunkan NPV.',
    'Baterai layak hanya bila penghematan terdiskonto selama umurnya melebihi harganya; selisih tarif WBP/LWBP dan harga baterai adalah penentunya.',
    'Umur baterai ditentukan degradasi siklus dan kalender (kedalaman siklus, rata-rata SoC, suhu sel), bukan hanya angka garansi.',
    'NPV, AROI, balik modal, dan subsidi yang diperlukan menjawab pertanyaan berbeda; keputusan investasi memakai NPV sebagai ukuran utama.'
  ],
  uji: [
    { q: 'Rumah bertarif tunggal memasang PLTS atap tanpa baterai dan harga ekspor nol. Menambah PV jauh di atas beban siang akan…', o: ['Menaikkan penghematan sebanding dengan kWp', 'Menambah energi yang mengalir ke jaringan tanpa mengurangi tagihan', 'Membuat biaya pemasangan balik modal lebih cepat'], j: 1 },
    { q: 'Tagihan turun setelah baterai dipasang, tetapi NPV baterai negatif. Artinya…', o: ['Baterai menghemat, tetapi penghematan terdiskonto selama umurnya belum menutup harganya', 'Simulasinya salah karena tagihan turun', 'Baterai pasti balik modal sebelum garansi habis'], j: 0 }
  ]
},

'capbank-s1': {
  tujuan: 'Merancang panel kapasitor bank untuk gedung agar faktor daya naik dan denda kVAR PLN hilang, dari perhitungan sampai wiring controller.',
  langkah: [
    'Isi "Parameter Beban": daya kW, cos φ awal (misal 0,75), target cos φ 0,95, dan tegangan.',
    'Baca "Sizing per Step": kVAR total dibagi 6 step, dengan ukuran MCB/kontaktor dan CT yang direkomendasikan.',
    'Baca "Penghematan Denda kVAR PLN": bandingkan tagihan sebelum dan sesudah koreksi.',
    'Pelajari "Single Line Diagram" otomatis: MCCB utama → busbar → tiap step (MCB, kontaktor, reactor bila perlu, kapasitor).',
    'Buka tab "② Wiring Panel", lalu kerjakan "Panduan Wiring": sambungkan CT ke controller, controller ke coil kontaktor tiap step, kontaktor ke kapasitor.',
    'Di tab "② Wiring Panel", jalankan "Respons Controller (AUTO)": lihat step masuk satu per satu sampai cos φ mencapai target.'
  ],
  hasil: [
    'kVAR yang dibutuhkan = P × (tan φ awal − tan φ target); target 0,95 menghindari denda tanpa risiko over-kompensasi.',
    'CT controller harus memantau arus total beban, dipasang di hulu dari titik sambung kapasitor.',
    'Bank dibagi step supaya kompensasi mengikuti beban; satu kapasitor besar bisa menyebabkan cos φ leading saat beban ringan.'
  ],
  uji: [
    { q: 'CT untuk controller kapasitor bank dipasang di…', o: ['Sisi hulu, memantau arus total beban', 'Sisi hilir setelah kapasitor', 'Pada kapasitor step 1'], j: 0 },
    { q: 'Mengapa kapasitor bank dibagi menjadi beberapa step?', o: ['Agar murah', 'Agar kompensasi mengikuti perubahan beban', 'Agar tegangan naik'], j: 1 }
  ]
},

'capbank-s2': {
  tujuan: 'Merancang kapasitor bank pabrik dengan banyak motor dan VFD: sizing step, pemilihan detuned reactor untuk harmonik, dan wiring controller.',
  langkah: [
    'Isi "Parameter Beban" dengan profil pabrik: kW besar, cos φ awal rendah (≈ 0,7), target 0,95.',
    'Baca "Sizing per Step" dan perhatikan rekomendasi detuned reactor bila beban banyak VFD/rectifier.',
    'Baca "Penghematan Denda kVAR PLN" per bulan dan per tahun.',
    'Pelajari "Single Line Diagram": posisi reactor seri sebelum kapasitor tiap step.',
    'Buka tab "② Wiring Panel", kerjakan "Panduan Wiring", lalu jalankan "Respons Controller (AUTO)" dan amati urutan switching step.'
  ],
  hasil: [
    'Kapasitor tanpa reactor pada jaringan berharmonik bisa beresonansi dan memperbesar harmonik sampai kapasitor meledak.',
    'Detuned reactor (misal 7%) menggeser frekuensi resonansi di bawah harmonik ke-5 sehingga aman.',
    'Motor besar sering diberi kapasitor tetap di terminalnya; bank sentral menangani sisanya.'
  ],
  uji: [
    { q: 'Fungsi detuned reactor pada kapasitor bank?', o: ['Menaikkan kVAR', 'Mengukur cos φ', 'Mencegah resonansi harmonik'], j: 2 },
    { q: 'Pabrik dengan banyak VFD tanpa reactor berisiko…', o: ['Kapasitor rusak karena resonansi harmonik', 'Cos φ terlalu tinggi', 'Denda kWh'], j: 0 }
  ]
},

'capbank-s3': {
  tujuan: 'Merancang kompensasi daya reaktif di sisi distribusi: mengurangi arus jaringan, rugi kabel, dan jatuh tegangan, serta wiring controller-nya.',
  langkah: [
    'Isi "Parameter Beban" dengan beban penyulang/pelanggan besar dan target cos φ.',
    'Baca "Sizing per Step" dan pilih ukuran step yang cocok untuk beban yang berubah sepanjang hari.',
    'Baca "Penghematan Denda kVAR PLN" dan hubungkan dengan penurunan arus jaringan.',
    'Pelajari "Single Line Diagram", buka tab "② Wiring Panel", lalu kerjakan "Panduan Wiring" (CT, controller, kontaktor, kapasitor).',
    'Jalankan "Respons Controller (AUTO)" dan amati bagaimana arus total turun saat step masuk.'
  ],
  hasil: [
    'Daya reaktif yang dipasok kapasitor di dekat beban tidak perlu lagi dikirim dari gardu, sehingga arus jaringan turun.',
    'Arus lebih kecil berarti rugi I²R dan jatuh tegangan berkurang; tegangan ujung jaringan membaik.',
    'Kompensasi berlebih (leading) juga merugikan: tegangan naik dan denda tetap bisa muncul.'
  ],
  uji: [
    { q: 'Memasang kapasitor dekat beban menurunkan…', o: ['Daya aktif beban', 'Arus jaringan dan rugi kabel', 'Frekuensi'], j: 1 },
    { q: 'Kompensasi berlebih membuat cos φ menjadi…', o: ['Lagging lebih besar', 'Tepat 1 selalu', 'Leading, tegangan naik'], j: 2 }
  ]
},

/* ───────── POWER SYSTEM STUDIES (S20): lab sendiri berbahasa Indonesia ───────── */

'aliran-daya': {
  tujuan: 'Menghitung tegangan setiap bus, aliran daya cabang, dan rugi jaringan dengan Newton-Raphson, membandingkannya dengan Gauss-Seidel dan aliran daya DC, serta menemukan bus yang keluar dari batas tegangan.',
  langkah: [
    'Buka tab "Studi aliran daya", pilih kasus WSCC 9 bus, lalu tekan "Jalankan aliran daya". Catat jumlah iterasi, daya slack, dan rugi total.',
    'Pilih kasus "Sistem pulau 150/20 kV" (angka contoh). Cari bus berwarna merah pada diagram dan baca tegangannya di tabel tegangan bus.',
    'Ubah tap trafo 150/20 kV atau tambah kompensasi Bs pada bus ujung penyulang, jalankan lagi, dan bandingkan tegangan serta rugi.',
    'Buka tab "Bandingkan metode". Bandingkan iterasi Newton-Raphson dengan "Gauss-Seidel" dan selisih sudut aliran daya DC.',
    'Buka tab "Latihan" dan kerjakan empat soal sampai benar. Gunakan "Tambah bus" bila ingin mencoba jaringan sendiri.'
  ],
  hasil: [
    'Newton-Raphson biasanya konvergen dalam 3–5 iterasi, sedangkan Gauss-Seidel memerlukan puluhan iterasi untuk toleransi yang sama.',
    'Bus PV yang mencapai batas daya reaktif berubah menjadi bus PQ sehingga tegangannya tidak lagi bisa dipertahankan.',
    'Penyulang 20 kV yang panjang menurunkan tegangan di ujungnya; tap trafo dan kapasitor shunt menaikkannya dan juga mengurangi rugi.',
    'Aliran daya DC cukup untuk memperkirakan sudut dan aliran daya aktif, tetapi tidak menghasilkan besar tegangan maupun rugi.'
  ],
  uji: [
    { q: 'Sebuah bus generator (PV) mencapai Qmax saat aliran daya dijalankan. Apa yang terjadi pada bus itu?', o: ['Bus diperlakukan sebagai PQ dengan Q = Qmax dan tegangannya dibiarkan berubah', 'Bus menjadi slack', 'Daya aktif generator diturunkan otomatis'], j: 0 },
    { q: 'Tegangan di ujung penyulang 20 kV 0,93 pu. Tindakan mana yang menaikkan tegangan dan sekaligus mengurangi rugi?', o: ['Menambah beban di ujung penyulang', 'Memasang kapasitor shunt di dekat ujung penyulang', 'Menaikkan resistansi penyulang'], j: 1 }
  ]
},

'dispatch-unit': {
  tujuan: 'Membagi beban antarpembangkit dengan biaya termurah (economic dispatch), memperhitungkan rugi transmisi, dan menyusun jadwal nyala-mati 24 jam (unit commitment) yang memenuhi cadangan putar.',
  langkah: [
    'Buka tab "Economic dispatch", pilih "Buku teks 3 unit", lalu tekan "Hitung dispatch". Catat lambda dan daya setiap unit, kemudian naikkan beban sampai satu unit mencapai Pmax.',
    'Aktifkan "Hitung rugi transmisi (koefisien B)". Bandingkan lambda, faktor penalti, dan daya unit dengan hasil tanpa rugi.',
    'Buka tab "Unit commitment", pilih "Sistem pulau 5 unit (angka contoh)", lalu tekan "Hitung jadwal".',
    'Bandingkan biaya harian "Daftar prioritas" dengan "Pemrograman dinamis", lalu baca jam start unit dan biaya start-nya.',
    'Buka tab "Latihan" dan kerjakan empat soal sampai benar.'
  ],
  hasil: [
    'Pada dispatch optimum tanpa rugi, semua unit yang tidak di batas memiliki biaya inkremental sama dengan lambda.',
    'Unit yang menambah rugi transmisi mendapat faktor penalti lebih besar, sehingga dayanya dikurangi walaupun biaya bahan bakarnya murah.',
    'Pemrograman dinamis menemukan jadwal termurah; daftar prioritas cepat, tetapi bisa lebih mahal karena keputusan diambil jam per jam.',
    'Waktu nyala/mati minimum dan biaya start dingin bisa membuat unit tetap menyala walaupun beban sedang rendah.'
  ],
  uji: [
    { q: 'Pada economic dispatch tanpa rugi, satu unit mencapai Pmax. Apa yang berlaku untuk unit itu?', o: ['Biaya inkrementalnya sama dengan lambda', 'Biaya inkrementalnya di bawah lambda', 'Unit itu harus dimatikan'], j: 1 },
    { q: 'Mengapa jadwal pemrograman dinamis bisa lebih murah daripada daftar prioritas?', o: ['Karena menilai seluruh 24 jam sekaligus, termasuk biaya start dan waktu nyala/mati minimum', 'Karena mengabaikan cadangan putar', 'Karena selalu menyalakan semua unit'], j: 0 }
  ]
},

/* ───────── SIMULATOR PIHAK KETIGA (tool.adjiebrotots.com, iframe) ─────────
   Isi lab berada di domain lain sehingga tidak bisa dibaca dari sini; langkah
   ditulis tanpa menyebut nama tombol/menu dalam tanda kutip. Satu entri per
   alat; salinannya untuk jalur lain dipasang di bawah literal ini. */

'ed-uc-s5': {
  tujuan: 'Memahami cara operator sistem memilih unit pembangkit yang dinyalakan (unit commitment) dan membagi beban di antaranya (economic dispatch) supaya biaya bahan bakar total paling murah.',
  langkah: [
    'Masukkan data tiap unit pembangkit: daya minimum dan maksimum (Pmin, Pmax) serta koefisien fungsi biaya bahan bakarnya.',
    'Masukkan beban sistem yang harus dipenuhi; untuk unit commitment masukkan profil beban per jam.',
    'Jalankan perhitungan economic dispatch dan catat output tiap unit serta biaya total untuk satu titik beban.',
    'Naikkan beban secara bertahap dan amati unit mana yang bertambah outputnya lebih dulu; bandingkan dengan biaya inkremental (λ) tiap unit.',
    'Jalankan unit commitment pada profil beban harian dan periksa jam berapa unit mahal dinyalakan atau dimatikan, serta bagaimana biaya start-up mempengaruhinya.'
  ],
  hasil: [
    'Pada economic dispatch, beban dibagi sehingga biaya inkremental (λ) semua unit yang beroperasi sama; unit murah dimuat lebih dulu sampai batas Pmax-nya.',
    'Unit commitment memutuskan unit mana yang hidup tiap jam dengan memperhitungkan biaya start-up, waktu minimum hidup/mati, dan cadangan putar.',
    'Biaya operasi sistem dan biaya pokok penyediaan (BPP) ditentukan oleh urutan merit ini; pembangkit EBT berbiaya marjinal nol selalu masuk lebih dulu.'
  ],
  uji: [
    { q: 'Pada economic dispatch optimal tanpa batasan, syarat yang terpenuhi antar unit adalah…', o: ['Output semua unit sama', 'Biaya total tiap unit sama', 'Biaya inkremental (λ) semua unit sama'], j: 2 },
    { q: 'Faktor yang dipertimbangkan unit commitment tetapi tidak oleh economic dispatch?', o: ['Biaya start-up dan waktu minimum hidup', 'Koefisien biaya bahan bakar', 'Besar beban sistem'], j: 0 }
  ]
},

'loadflow-s3': {
  tujuan: 'Menjalankan studi aliran daya pada jaringan sederhana dan membaca tegangan tiap bus, aliran daya di saluran, serta rugi-rugi jaringan, seperti yang dilakukan sebelum menyambung beban atau pembangkit baru.',
  langkah: [
    'Susun jaringan sederhana: satu bus slack (swing) dengan generator, satu bus beban, dan saluran yang menghubungkannya; masukkan impedansi saluran (R dan X).',
    'Masukkan daya beban (P dan Q) pada bus beban, lalu jalankan perhitungan aliran daya.',
    'Baca tegangan dan sudut fasa tiap bus; perhatikan tegangan bus beban yang lebih rendah daripada bus slack.',
    'Naikkan beban reaktif (Q) dan jalankan ulang; amati tegangan bus beban turun lebih tajam dibanding saat menaikkan P.',
    'Tambahkan bus dan saluran baru atau ubah impedansi saluran, lalu bandingkan rugi-rugi jaringan dan aliran daya tiap saluran sebelum dan sesudah.'
  ],
  hasil: [
    'Bus slack menyerap selisih daya termasuk rugi-rugi jaringan, sehingga outputnya baru diketahui setelah perhitungan selesai.',
    'Jatuh tegangan sepanjang saluran dipengaruhi kuat oleh aliran daya reaktif melalui reaktansi X; itu sebabnya kompensasi kapasitor menaikkan tegangan.',
    'Metode iteratif seperti Gauss-Seidel atau Newton-Raphson mengulang perhitungan sampai selisih daya di tiap bus lebih kecil dari toleransi (konvergen).'
  ],
  uji: [
    { q: 'Bus yang tegangannya ditetapkan 1,0 pu dan sudutnya 0° sebagai acuan adalah…', o: ['Bus beban (PQ)', 'Bus slack (swing)', 'Bus generator (PV)'], j: 1 },
    { q: 'Menaikkan beban reaktif pada bus ujung saluran terutama membuat…', o: ['Frekuensi sistem turun', 'Sudut fasa bus naik', 'Tegangan bus itu turun'], j: 2 }
  ]
}

};

/* Simulator pihak ketiga dipasang di beberapa Academy dengan id berakhiran
   jalur (ed-uc-s5, ed-uc-s7, loadflow-s1 … s4); panduannya sama, progresnya
   tetap tersimpan per id. */
['s7'].forEach(function (j) { window.LAB_PANDUAN['ed-uc-' + j] = window.LAB_PANDUAN['ed-uc-s5']; });
['s1', 's2', 's4'].forEach(function (j) { window.LAB_PANDUAN['loadflow-' + j] = window.LAB_PANDUAN['loadflow-s3']; });

/* ============================================================
   RENDER & STATE PANDUAN — dipakai openSimulator() di index.html
   Progres disimpan di localStorage 'esa_labs_panduan':
   { 'id-lab': { langkah: [true,false,…], benar: [true,true], selesai: 'ISO' } }
   ============================================================ */
(function () {
  var KEY = 'esa_labs_panduan';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function baca() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function tulis(all) { try { localStorage.setItem(KEY, JSON.stringify(all)); } catch (e) {} }
  function stateLab(id) { var all = baca(); var s = all[id] || {}; s.langkah = s.langkah || []; s.benar = s.benar || []; return s; }
  function simpanLab(id, s) { var all = baca(); all[id] = s; tulis(all); }

  function cari(id) {
    var P = window.LAB_PANDUAN || {};
    if (P[id]) return P[id];
    if (/^wiring-/.test(id)) return P['wiring-s1'];
    if (/^capbank-/.test(id)) return P['capbank-s1'];
    if (/^world-electricity-/.test(id)) return P['world-electricity-s7'];
    return null;
  }
  window.esaLabPanduan = cari;

  /* Sudah selesai? Dipakai kartu praktik di Academy (academy-labs.js). */
  window.esaLabSelesai = function (id) { var s = baca()[id]; return !!(s && s.selesai); };

  /* Panduan dipecah dua, mengikuti rangka satu layar (/lab-rangka.js):
       atas   → panel samping berisi langkah yang dicentang
       bawah  → pop-up "Uji paham": poin pemahaman, dua soal, tanda selesai
     Papan lab berada di antaranya dan mengisi layar. */
  window.esaLabPanduanParts = function (id) {
    var p = cari(id); if (!p) return null;
    var s = stateLab(id);
    var n = p.langkah.length, nOk = p.langkah.filter(function (_, i) { return s.langkah[i]; }).length;
    var selesai = !!s.selesai;
    var kini = p.langkah.findIndex(function (_, i) { return !s.langkah[i]; }); // langkah yang terbuka penuh
    var langkah = p.langkah.map(function (t, i) {
      return '<li class="' + (s.langkah[i] ? 'lp-ok' : '') + (i === kini ? ' lp-kini' : '') + '"><label><input type="checkbox" ' + (s.langkah[i] ? 'checked ' : '') +
        'onchange="_lpLangkah(\'' + esc(id) + '\',' + i + ',this.checked)"><span class="lp-no">' + (i + 1) + '</span><span class="lp-txt">' + esc(t) + '</span></label></li>';
    }).join('');
    var hasil = p.hasil.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('');
    var uji = p.uji.map(function (u, qi) {
      var sudah = s.benar[qi] === true;
      return '<div class="lp-q' + (sudah ? ' lp-q-ok' : '') + '" id="lp-q-' + qi + '"><p><span class="lp-no">' + (qi + 1) + '</span>' + esc(u.q) + '</p><div class="lp-opts">' +
        u.o.map(function (o, oi) {
          return '<button type="button"' + (sudah ? (oi === u.j ? ' class="lp-benar" disabled' : ' disabled') : '') +
            ' onclick="_lpJawab(\'' + esc(id) + '\',' + qi + ',' + oi + ',this)">' + esc(o) + '</button>';
        }).join('') + '</div><div class="lp-fb">' + (sudah ? '✓ Benar.' : '') + '</div></div>';
    }).join('');
    var progTxt = selesai ? '✓ Selesai' : nOk + '/' + n + ' langkah';
    var atas = '<aside class="sim-panduan lab-sisi" id="sim-panduan" aria-label="Langkah praktik">' +
      '<div class="lab-sisi-h"><b>Langkah</b><span class="lp-prog">' + progTxt + '</span>' +
      '<button type="button" class="lab-sisi-x" onclick="esaLabSisi(false)" aria-label="Sembunyikan langkah"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9"/></svg></button></div>' +
      '<ol class="lp-steps">' + langkah + '</ol>' +
      '<div class="lab-sisi-f"><button type="button" onclick="esaLabPop(\'sim-panduan-sesudah\')">Uji paham</button></div>' +
      '</aside>';
    var isiUji = '<details class="lp-hasil"><summary>Poin yang perlu dipahami</summary><ul>' + hasil + '</ul></details>' +
      '<div class="lp-sec lp-uji"><b>Buktikan pemahamanmu (2 soal singkat):</b>' + uji + '</div>' +
      '<div class="lp-foot"><button type="button" class="lp-done' + (selesai ? ' lp-done-ok' : '') + '" id="lp-done" onclick="_lpSelesai(\'' + esc(id) + '\')">' +
      (selesai ? '✓ Lab selesai · pemahaman terbukti' : '✓ Tandai lab ini selesai') + '</button><span class="lp-msg" id="lp-msg"></span></div>';
    var bawah = window.esaLabPopHTML ? window.esaLabPopHTML('sim-panduan-sesudah', 'Uji paham', isiUji)
      : '<section id="sim-panduan-sesudah">' + isiUji + '</section>';
    return { atas: atas, bawah: bawah, prog: progTxt, langkah: n, tujuan: p.tujuan };
  };

  /* Pembungkus papan lab. Judulnya hanya untuk pembaca layar: nama lab sudah
     ada di bilah atas, dan papan memakai seluruh tinggi layar. */
  window.esaLabBoardHTML = function (id, body) {
    return '<section class="sim-lab-board" id="sim-lab-board" aria-label="Papan lab"><h2 class="sim-lab-board-h">Papan lab</h2>' + body + '</section>';
  };

  /* Kompatibilitas: bentuk lama = satu blok utuh. */
  window.esaLabPanduanHTML = function (id) {
    var P = window.esaLabPanduanParts && window.esaLabPanduanParts(id);
    return P ? P.atas + P.bawah : '';
  };

  function prog(id) {
    var p = cari(id), s = stateLab(id); if (!p) return;
    var t = s.selesai ? '✓ Selesai' : p.langkah.filter(function (_, i) { return s.langkah[i]; }).length + '/' + p.langkah.length + ' langkah';
    document.querySelectorAll('.lp-prog').forEach(function (el) { el.textContent = t; });
    window._lpAngka();
  }
  /* Angka kecil di tombol "Langkah" pada bilah atas. */
  window._lpAngka = function () {
    var a = document.querySelector('.lp-prog-angka'), p = document.querySelector('#sim-panduan .lp-prog');
    if (a && p) a.textContent = p.textContent.replace(/ langkah$/, '').replace(/^✓ Selesai$/, '✓');
  };

  /* Panel samping hanya membuka satu langkah; yang lain diringkas satu baris.
     Mengetuk langkah yang diringkas membukanya, mengetuk nomornya mencentang. */
  function bukaLangkah(i) {
    document.querySelectorAll('#sim-panduan .lp-steps > li').forEach(function (li, k) { li.classList.toggle('lp-kini', k === i); });
  }
  function urutan(el) { var li = el.closest('.lp-steps > li'); return li ? [].indexOf.call(li.parentNode.children, li) : -1; }
  document.addEventListener('click', function (e) {
    var l = e.target.closest && e.target.closest('#sim-panduan .lp-steps > li:not(.lp-kini) label');
    if (!l || e.target.tagName === 'INPUT' || e.target.closest('.lp-no')) return;
    e.preventDefault(); bukaLangkah(urutan(l));
  });
  document.addEventListener('focusin', function (e) {
    if (e.target.matches && e.target.matches('#sim-panduan .lp-steps input:focus-visible')) bukaLangkah(urutan(e.target));
  });

  window._lpLangkah = function (id, i, on) {
    var s = stateLab(id); s.langkah[i] = !!on; simpanLab(id, s);
    var li = document.querySelectorAll('#sim-panduan .lp-steps > li')[i]; if (li) li.classList.toggle('lp-ok', !!on);
    prog(id);
    var p = cari(id);
    bukaLangkah(on && p ? p.langkah.findIndex(function (_, k) { return !s.langkah[k]; }) : i);
    // Semua langkah tercentang: tunjukkan bahwa giliran berikutnya Uji paham.
    var b = document.querySelector('.sim-page-tb[data-pop="sim-panduan-sesudah"]');
    if (on && b && p && !s.selesai && p.langkah.every(function (_, k) { return s.langkah[k]; })) {
      b.classList.remove('lab-ajak'); void b.offsetWidth; b.classList.add('lab-ajak');
    }
  };

  window._lpJawab = function (id, qi, oi, btn) {
    var p = cari(id); if (!p) return;
    var u = p.uji[qi], box = document.getElementById('lp-q-' + qi); if (!box) return;
    var fb = box.querySelector('.lp-fb'), btns = box.querySelectorAll('button');
    if (oi === u.j) {
      var s = stateLab(id); s.benar[qi] = true; simpanLab(id, s);
      box.classList.add('lp-q-ok'); btn.classList.add('lp-benar');
      btns.forEach(function (b) { b.disabled = true; });
      if (fb) fb.textContent = '✓ Benar.';
    } else {
      btn.classList.add('lp-salah'); btn.disabled = true;
      if (fb) fb.textContent = 'Belum tepat. Baca lagi "Poin yang perlu dipahami" di atas, lalu coba pilihan lain.';
    }
  };

  window._lpSelesai = function (id) {
    var p = cari(id); if (!p) return;
    var s = stateLab(id), msg = document.getElementById('lp-msg'), btn = document.getElementById('lp-done');
    var kurangLangkah = p.langkah.filter(function (_, i) { return !s.langkah[i]; }).length;
    var kurangUji = p.uji.filter(function (_, i) { return s.benar[i] !== true; }).length;
    if (kurangLangkah || kurangUji) {
      if (msg) msg.textContent = (kurangLangkah ? kurangLangkah + ' langkah belum dicentang' : '') +
        (kurangLangkah && kurangUji ? ' dan ' : '') + (kurangUji ? kurangUji + ' soal belum dijawab benar' : '') + '.';
      return;
    }
    s.selesai = new Date().toISOString(); simpanLab(id, s);
    // Didengar kelulusan.js: lab yang selesai ikut dicatat di transkrip.
    try { document.dispatchEvent(new CustomEvent('esa:lab-selesai', { detail: { id: id } })); } catch (e) {}
    if (btn) { btn.textContent = '✓ Lab selesai · pemahaman terbukti'; btn.classList.add('lp-done-ok'); }
    if (msg) msg.textContent = 'Tersimpan di perangkat ini. Kartu lab di Academy kini bertanda selesai.';
    prog(id);
    document.querySelectorAll('.prak-card[data-lab="' + id + '"]').forEach(function (c) {
      if (!c.querySelector('.prak-done')) { var b = document.createElement('span'); b.className = 'prak-done'; b.textContent = '✓ Selesai'; c.appendChild(b); }
    });
  };
})();
