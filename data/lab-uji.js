/* Soal uji untuk lab yang belum punya panduan di data/lab-panduan.js.
 *
 * Dipakai slide "Uji tingkat" di halaman Praktik (praktik-deck.js): dua soal per
 * lab, digabung dengan soal `uji` milik lab berpanduan di tingkat yang sama.
 * Bentuk: id lab → [soal, jawaban benar, pengecoh, pengecoh]. Jawaban benar
 * selalu ditulis pertama; urutan pilihan diacak saat ditampilkan.
 * tests/praktik-deck.test.mjs menjaga setiap lab di halaman peran punya soal.
 */
window.LAB_UJI = {
  // ── VoltaSim ──
  'volta-kwh': [
    ['Di mana MCB pelanggan dipasang terhadap kWh meter?', 'Sesudah kWh meter, menuju beban', 'Sebelum kWh meter, di sisi tiang', 'Sejajar dengan kWh meter'],
    ['Kumparan mana di kWh meter yang dilalui arus beban?', 'Kumparan arus, dipasang seri', 'Kumparan tegangan, dipasang paralel', 'Kumparan tegangan, dipasang seri']],
  'volta-rumah': [
    ['Stop kontak dan lampu di rumah dipasang paralel supaya…', 'Tiap beban mendapat tegangan penuh 230 V', 'Arus di semua beban selalu sama besar', 'Jumlah MCB bisa dikurangi separuh'],
    ['Saklar lampu harus memutus penghantar yang mana?', 'Fasa, supaya fitting tidak bertegangan', 'Netral, supaya arus baliknya terputus', 'PE, supaya badan lampu tidak bertegangan']],
  'volta-soket': [
    ['Fungsi kabel PE pada stop kontak adalah…', 'Mengalirkan arus gangguan agar pengaman bekerja', 'Mengembalikan arus beban saat netral putus', 'Menaikkan tegangan alat yang terlalu rendah'],
    ['Warna isolasi yang hanya boleh dipakai untuk PE adalah…', 'Hijau-kuning', 'Biru muda', 'Cokelat tua']],
  'volta-tukar': [
    ['Dua saklar tukar di ujung tangga dihubungkan oleh…', 'Dua kabel penghubung di antara keduanya', 'Satu kabel penghubung dan satu netral', 'Dua kabel netral dari lampu'],
    ['Lampu menyala pada rangkaian saklar tukar bila…', 'Kedua saklar menunjuk kabel penghubung yang sama', 'Kedua saklar menunjuk kabel yang berbeda', 'Salah satu saklar dilepas dari rangkaian']],
  'volta-silang': [
    ['Untuk mengendalikan satu lampu dari tiga tempat dibutuhkan…', 'Dua saklar tukar dan satu saklar silang', 'Tiga saklar tukar tanpa saklar silang', 'Satu saklar tukar dan dua saklar silang'],
    ['Saat ditekan, saklar silang melakukan apa?', 'Menukar pasangan kabel penghubung', 'Memutus kabel netral dari lampu', 'Menyatukan kabel fasa dan netral']],
  'volta-mcb1': [
    ['MCB satu kutub pada rangkaian 1 fasa dipasang di penghantar…', 'Fasa, sebelum beban', 'Netral, sesudah beban', 'PE, sebelum beban'],
    ['Bagian MCB yang memutus saat terjadi hubung singkat adalah…', 'Pelepas magnetik', 'Bimetal termal', 'Tuas ON/OFF']],
  'volta-motor3': [
    ['Bagaimana membalik arah putar motor induksi 3 fasa?', 'Menukar dua dari tiga fasa ke motor', 'Menukar ketiga fasa secara berurutan', 'Menukar kabel PE dengan salah satu fasa'],
    ['MCB 3 kutub dipakai untuk motor 3 fasa supaya…', 'Ketiga fasa putus bersamaan saat gangguan', 'Setiap fasa bisa diputus sendiri-sendiri', 'Arus start motor menjadi lebih kecil']],
  'volta-dol': [
    ['Kontak bantu NO kontaktor yang diparalel dengan tombol START berfungsi untuk…', 'Menahan kumparan tetap bertegangan', 'Memutus motor saat beban lebih', 'Mengurangi arus start motor'],
    ['Tombol STOP pada rangkaian kendali memakai kontak…', 'NC, dipasang seri dengan kumparan', 'NO, dipasang paralel dengan kumparan', 'NO, dipasang seri dengan motor']],
  'volta-dist-trafo': [
    ['LBS pada gardu distribusi mampu memutus…', 'Arus beban normal', 'Arus hubung singkat penuh', 'Tidak ada arus sama sekali'],
    ['Trafo 20 kV/400 V Dyn5 mempunyai titik netral di sisi…', 'Tegangan rendah, karena hubungannya bintang', 'Tegangan menengah, karena hubungannya segitiga', 'Kedua sisi, karena keduanya bintang']],
  'volta-plts-string': [
    ['Empat modul 40 V 10 A dihubungkan seri menghasilkan…', '160 V dan 10 A', '40 V dan 40 A', '160 V dan 40 A'],
    ['Tegangan string dihitung pada suhu terendah karena…', 'Voc modul naik saat suhu turun', 'Voc modul turun saat suhu turun', 'Isc modul naik tajam saat suhu turun']],
  'volta-plts-combiner': [
    ['Menggabungkan dua string yang sama secara paralel membuat…', 'Arus dua kali, tegangan tetap', 'Tegangan dua kali, arus tetap', 'Arus dan tegangan dua kali'],
    ['Sekring di tiap string pada combiner melindungi dari…', 'Arus balik dari string lain', 'Tegangan turun di siang hari', 'Bayangan pada satu modul']],
  'volta-plts-ongrid': [
    ['Saat jaringan padam, inverter on-grid tanpa baterai harus…', 'Berhenti memasok jaringan', 'Tetap memasok jaringan sekitar', 'Menaikkan tegangan keluarannya'],
    ['Isolator DC antara string dan inverter dipakai untuk…', 'Memutus sisi DC saat perawatan inverter', 'Mengubah arus DC menjadi arus AC', 'Mencari titik daya maksimum modul']],
  'volta-bess-series': [
    ['Empat baterai 12 V 100 Ah dihubungkan seri menjadi…', '48 V 100 Ah', '12 V 400 Ah', '48 V 400 Ah'],
    ['Baterai dalam satu rangkaian seri sebaiknya…', 'Bertipe, berumur, dan berkapasitas sama', 'Berkapasitas makin besar ke ujung', 'Berumur campuran supaya merata']],
  'volta-bess-parallel': [
    ['Tiga baterai 12 V 200 Ah dihubungkan paralel menjadi…', '12 V 600 Ah', '36 V 200 Ah', '36 V 600 Ah'],
    ['Sebelum memparalel dua baterai, yang harus disamakan adalah…', 'Tegangannya', 'Warna kabelnya', 'Panjang raknya']],
  'volta-bess-bms': [
    ['BMS memutus jalur daya ketika…', 'Tegangan atau suhu sel melewati batas aman', 'Beban lebih kecil dari kapasitas baterai', 'Semua sel punya tegangan yang sama'],
    ['Fungsi penyeimbangan sel (balancing) di BMS adalah…', 'Menyamakan tingkat muatan antar sel', 'Menyamakan arus baterai dan jaringan', 'Menaikkan tegangan inverter']],
  'volta-ev-ac': [
    ['Pada pengisian AC, yang mengubah AC menjadi DC adalah…', 'Pengisi daya di dalam mobil', 'Kotak pengisi di dinding', 'RCD di papan hubung bagi'],
    ['Pengisi daya kendaraan listrik wajib dilengkapi RCD karena…', 'Arus bocor kecil ke tanah harus cepat diputus', 'Arus pengisian terlalu besar bagi MCB', 'Tegangan jaringan sering naik turun']],

  // ── ElectraSim ──
  'es-t2': [
    ['Arus start bintang-segitiga dibanding DOL kira-kira…', 'Sepertiga', 'Dua pertiga', 'Sama besar'],
    ['Metode start yang bisa mengatur kecepatan motor terus-menerus adalah…', 'VFD', 'Soft starter', 'Bintang-segitiga']],
  'es-t3': [
    ['Setelah seksi yang terganggu diisolasi, seksi sehat di hilirnya dipasok lewat…', 'Tie-switch dari penyulang lain', 'PMT penyulang yang sama', 'Trafo di seksi yang terganggu'],
    ['Sebelum menutup tie-switch, yang harus dicek adalah…', 'Cadangan kapasitas penyulang pemasok', 'Usia tiang di seksi terganggu', 'Jumlah pelanggan yang sudah menyala']],
  'es-t4': [
    ['Menaikkan TMS relai Standard Inverse membuat…', 'Waktu trip lebih lama pada arus yang sama', 'Arus pickup menjadi lebih kecil', 'Waktu trip sama di semua arus'],
    ['Pada relai Standard Inverse, arus gangguan makin besar berarti…', 'Trip makin cepat', 'Trip makin lambat', 'Waktu trip tidak berubah']],
  'es-t5': [
    ['Tanda awal susut non-teknis pada satu pelanggan adalah…', 'Pemakaian turun mendadak tanpa perubahan beban', 'Pemakaian naik setiap musim kemarau tiba', 'Pemakaian hampir sama sepanjang tahun'],
    ['Garis regresi pada peramalan beban menunjukkan…', 'Kecenderungan beban terhadap waktu', 'Beban puncak yang pasti terjadi', 'Batas kapasitas trafo']],
  'es-t6': [
    ['Investasi Rp200 juta menghemat Rp80 juta per tahun. Balik modal sederhananya…', '2,5 tahun', '4 tahun', '1,6 tahun'],
    ['Langkah audit energi yang dikerjakan lebih dulu biasanya…', 'Yang murah dan cepat balik modal', 'Yang paling mahal nilainya', 'Yang paling lama pengerjaannya']],
  'es-t7': [
    ['Pada economic dispatch, pembangkit dibebani mulai dari…', 'Biaya marjinal terendah', 'Kapasitas terbesar', 'Usia termuda'],
    ['Unit termahal yang masih dinyalakan menentukan…', 'Biaya marjinal sistem', 'Rugi-rugi transmisi', 'Faktor daya beban']],
  'es-t8': [
    ['Setelah gembok dan label LOTO terpasang, langkah berikutnya adalah…', 'Memastikan peralatan benar-benar bebas energi', 'Mulai bekerja selama label masih terbaca', 'Menyerahkan kunci ke rekan di lokasi'],
    ['Siapa yang boleh melepas gembok LOTO?', 'Orang yang memasangnya', 'Siapa saja yang selesai bekerja', 'Operator giliran berikutnya']],
  'es-t9': [
    ['Untuk daya yang sama, kabel lebih panjang membuat…', 'Susut tegangan lebih besar', 'Arus beban lebih kecil', 'Kapasitas trafo berkurang'],
    ['Beban 80 kW dengan faktor daya 0,8 butuh trafo minimal…', '100 kVA', '80 kVA', '64 kVA']],
  'es-t10': [
    ['PLTS 5 kWp dengan modul 500 Wp membutuhkan…', '10 modul', '5 modul', '25 modul'],
    ['Produksi tahunan PLTS terutama ditentukan oleh…', 'Kapasitas terpasang dan radiasi setempat', 'Jumlah penghuni dan luas rumah', 'Merek kabel dan panjang jalurnya']],
  'es-t11': [
    ['Emisi dari listrik yang dibeli termasuk…', 'Scope 2', 'Scope 1', 'Scope 3'],
    ['Emisi solar yang dibakar genset milik perusahaan termasuk…', 'Scope 1', 'Scope 2', 'Scope 3']],
  'es-t12': [
    ['Pengisian cepat DC melambat di atas sekitar 80% karena…', 'Baterai membatasi arus agar sel aman', 'Tarif listrik naik di akhir sesi', 'Kabel pengisi menjadi lebih panjang'],
    ['Mengisi 30 kWh dengan daya rata-rata 60 kW butuh sekitar…', '30 menit', '2 jam', '10 menit']],
  'es-t13': [
    ['Kadar air sampah yang tinggi membuat…', 'Nilai kalornya turun', 'Nilai kalornya naik', 'Volumenya selalu turun'],
    ['Daya listrik insinerator dihitung dari tonase dikali…', 'Nilai kalor dan efisiensi', 'Berat abu dan volume', 'Harga jual listrik']],
  'es-t14': [
    ['Nilai kalor atas 1 kg hidrogen sekitar 39,4 kWh. Artinya elektroliser nyata…', 'Memakai lebih dari 39,4 kWh per kg', 'Memakai kurang dari 39,4 kWh per kg', 'Tidak memakai listrik saat panas'],
    ['Hidrogen disebut hijau bila…', 'Listrik elektrolisisnya dari energi terbarukan', 'Dibuat dari gas alam tanpa penangkapan CO₂', 'Disimpan dalam tabung berwarna hijau']],
  'es-t15': [
    ['Peak shaving menurunkan tagihan terutama lewat…', 'Beban puncak (kW) yang lebih rendah', 'Energi total (kWh) yang lebih rendah', 'Tegangan jaringan yang lebih tinggi'],
    ['Agar puncak benar-benar terpotong, baterai harus diisi saat…', 'Beban rendah', 'Beban puncak', 'Baterai penuh']],
  'es-t16': [
    ['Pada ladder start/stop, kontak keluaran yang diparalel dengan START disebut…', 'Pengunci (seal-in)', 'Interlock', 'Pewaktu'],
    ['Setelah STOP ditekan lalu dilepas, keluaran akan…', 'Tetap mati sampai START ditekan', 'Menyala lagi dengan sendirinya', 'Berkedip sampai di-reset']],
  'es-pa1': [
    ['NPC pada optimasi microgrid adalah…', 'Seluruh biaya umur proyek dalam nilai sekarang', 'Biaya pembelian peralatan di awal saja', 'Harga jual listrik per kWh'],
    ['Menambah PV dan baterai pada sistem genset biasanya…', 'Menurunkan BBM, menaikkan investasi awal', 'Menaikkan BBM, menurunkan investasi awal', 'Menurunkan BBM dan investasi awal']],
  'es-pa2': [
    ['Arus hubung singkat terbesar pada jaringan radial terjadi di…', 'Bus terdekat dengan sumber', 'Bus terjauh dari sumber', 'Semua bus sama besar'],
    ['Impedansi trafo yang lebih besar membuat arus hubung singkat…', 'Lebih kecil', 'Lebih besar', 'Tidak berubah']],
  'es-pa3': [
    ['Rugi suhu pada PLTS muncul karena…', 'Daya modul turun saat sel makin panas', 'Radiasi matahari turun saat siang', 'Kabel DC memuai lalu terputus'],
    ['Performance ratio membandingkan produksi nyata dengan…', 'Produksi ideal pada radiasi yang sama', 'Pemakaian listrik pelanggan setahun', 'Produksi pembangkit lain sekelasnya']],
  'es-pa4': [
    ['Ruang lebih luas dengan target lux yang sama membutuhkan…', 'Lumen total lebih besar', 'Lumen total lebih kecil', 'Lumen total yang sama'],
    ['Faktor pemeliharaan dipakai karena…', 'Cahaya lampu turun oleh usia dan debu', 'Tegangan lampu naik setiap tahun', 'Jumlah armatur bertambah tiap tahun']],
  'es-pa5': [
    ['Urutan yang benar saat memilih pengaman dan kabel adalah…', 'Ib ≤ In ≤ Iz', 'In ≤ Ib ≤ Iz', 'Iz ≤ In ≤ Ib'],
    ['Arus desain 27 A. Pasangan yang memenuhi syarat adalah…', 'MCB 32 A, KHA kabel 36 A', 'MCB 25 A, KHA kabel 36 A', 'MCB 40 A, KHA kabel 36 A']],
  'es-pa6': [
    ['Pada aliran daya DC, daya di saluran sebanding dengan…', 'Selisih sudut fasa antar bus', 'Selisih frekuensi antar bus', 'Jumlah tegangan kedua bus'],
    ['Bila dua jalur paralel, daya lebih besar mengalir di jalur dengan…', 'Reaktansi lebih kecil', 'Reaktansi lebih besar', 'Panjang yang lebih jauh']],
  'es-pa7': [
    ['Baterai pada dispatch 24 jam biasanya melepas energi saat…', 'Malam, ketika surya tidak ada', 'Siang, ketika surya berlebih', 'Pagi, ketika beban terendah'],
    ['Energi terbarukan diutamakan dalam dispatch karena…', 'Biaya bahan bakarnya nol', 'Dayanya selalu tetap', 'Kapasitasnya paling besar']],
  'es-pa8': [
    ['Pada pasar merit order, harga per jam ditentukan oleh…', 'Unit termahal yang masih dibutuhkan', 'Unit termurah yang pertama masuk', 'Rata-rata seluruh unit terdaftar'],
    ['Bila angin dan surya naik, harga marjinal cenderung…', 'Turun, karena unit mahal tergeser', 'Naik, karena unit bertambah', 'Tetap, karena beban tidak berubah']],
  'es-pa9': [
    ['Satu angka yang paling menentukan produksi PLTS di suatu lokasi adalah…', 'Radiasi matahari hariannya', 'Kecepatan angin rata-ratanya', 'Jumlah penduduk di sekitarnya'],
    ['Wilayah Indonesia dengan radiasi tinggi pada peta umumnya…', 'Nusa Tenggara', 'Pesisir barat Sumatra', 'Pegunungan Papua']],
  'es-pa10': [
    ['Sistem kelistrikan terbesar di Indonesia adalah…', 'Jawa-Madura-Bali', 'Sumatra', 'Sulawesi'],
    ['Rasio elektrifikasi menunjukkan…', 'Bagian rumah tangga yang sudah berlistrik', 'Bagian energi terbarukan dalam bauran', 'Bagian beban puncak yang terpenuhi']],

  // ── Lab virtual ──
  'measure': [
    ['Amperemeter dipasang … terhadap beban, voltmeter dipasang …', 'Seri; paralel', 'Paralel; seri', 'Seri; seri'],
    ['Megger dipakai untuk mengukur…', 'Tahanan isolasi', 'Arus beban penuh', 'Faktor daya beban']],
  'machines': [
    ['Uji beban nol trafo terutama mengukur…', 'Rugi inti', 'Rugi tembaga', 'Tahanan isolasi'],
    ['Slip motor induksi saat beban naik akan…', 'Bertambah', 'Berkurang', 'Menjadi nol']],
  'power-sys': [
    ['Tegangan transmisi dibuat tinggi supaya…', 'Arus dan rugi salurannya kecil', 'Frekuensi salurannya lebih stabil', 'Isolasi salurannya lebih tipis'],
    ['Bila pembangkitan lebih kecil dari beban, frekuensi sistem…', 'Turun', 'Naik', 'Tetap']],
  'power-elec': [
    ['Alat yang mengubah DC menjadi AC adalah…', 'Inverter', 'Penyearah', 'Chopper'],
    ['Pada konverter buck, duty cycle 0,5 dari masukan 100 V memberi…', '50 V', '100 V', '200 V']],
  'control': [
    ['Bagian PID yang menghilangkan galat tunak adalah…', 'Integral', 'Proporsional', 'Derivatif'],
    ['Penguatan yang terlalu besar biasanya membuat respons…', 'Berosilasi', 'Makin lambat', 'Tanpa overshoot']],
  'digital': [
    ['Keluaran gerbang AND bernilai 1 bila…', 'Semua masukannya 1', 'Salah satu masukannya 1', 'Semua masukannya 0'],
    ['Komponen yang menyimpan satu bit adalah…', 'Flip-flop', 'Multiplexer', 'Dekoder']],
  'micro': [
    ['Membaca sensor suhu analog dengan mikrokontroler memakai…', 'ADC', 'PWM', 'UART'],
    ['Kecerahan LED diatur mikrokontroler dengan mengubah…', 'Duty cycle PWM', 'Alamat memori', 'Frekuensi kristal']],
  'dsp': [
    ['Sinyal 50 Hz harus dicuplik paling sedikit lebih dari…', '100 Hz', '50 Hz', '25 Hz'],
    ['FFT dipakai untuk melihat…', 'Kandungan frekuensi sinyal', 'Amplitudo rata-rata sinyal', 'Panjang kabel sinyal']],

  // ── Kalkulator ──
  'max-demand': [
    ['Faktor diversitas dipakai karena…', 'Tidak semua beban menyala bersamaan', 'Tegangan jaringan selalu berubah', 'Kabel punya rugi-rugi daya'],
    ['Hasil maximum demand dipakai langsung untuk memilih…', 'Kabel utama dan pengaman induk', 'Warna isolasi kabel cabang', 'Tinggi pemasangan stop kontak']],
  'cs-iec-60364': [
    ['Mengelompokkan banyak kabel dalam satu jalur membuat KHA tiap kabel…', 'Turun, karena panas saling menambah', 'Naik, karena luas totalnya bertambah', 'Tetap, karena arusnya tidak berubah'],
    ['Setelah KHA cukup, ukuran kabel masih harus dicek terhadap…', 'Susut tegangan', 'Warna isolasi', 'Berat gulungan']],
  'cable-pulling': [
    ['Tekanan dinding samping kabel paling besar terjadi di…', 'Belokan', 'Ujung awal', 'Jalur lurus'],
    ['Cara menurunkan gaya tarik kabel di konduit adalah…', 'Memakai pelumas dan mengurangi belokan', 'Mempercepat tarikan di setiap belokan', 'Mengecilkan ukuran konduit']],
  'protection-coord': [
    ['Selektivitas tercapai bila saat gangguan di hilir…', 'Hanya pengaman terdekat yang trip', 'Semua pengaman trip bersamaan', 'Pengaman hulu trip lebih dulu'],
    ['Agar selektif secara waktu, pengaman hulu diatur…', 'Lebih lambat dari pengaman hilir', 'Lebih cepat dari pengaman hilir', 'Sama cepat dengan pengaman hilir']],
  'arc-flash': [
    ['Energi insiden busur api naik bila…', 'Waktu pemutusan pengaman lebih lama', 'Jarak kerja ke busur lebih jauh', 'Arus gangguan dan waktunya turun'],
    ['Satuan energi insiden untuk memilih APD adalah…', 'cal/cm²', 'kA/s', 'V/m']]
};
/* Kode katalog dan id lama untuk lab virtual yang sama. */
['measure', 'machines', 'power-sys', 'power-elec', 'control', 'digital', 'micro', 'dsp'].forEach(function (k) { window.LAB_UJI['vlab-' + k] = window.LAB_UJI[k]; });
