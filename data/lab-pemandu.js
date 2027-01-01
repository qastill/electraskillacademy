/* Petunjuk kerja yang dibacakan pemandu saat lab dibuka (pemandu.js).
 *
 * Hanya untuk lab yang belum punya langkah di data/lab-panduan.js. Setiap
 * kalimat menyebut tombol, isian, atau angka yang memang ada di layar lab itu,
 * supaya peserta tahu apa yang harus dikerjakan dulu. Lab VoltaSim memakai tiga
 * kalimat umum (kunci 'volta'), karena urutan kabelnya dibaca dari papannya.
 * tests/pemandu-praktik.test.mjs memastikan setiap lab punya petunjuk.
 */
window.LAB_PEMANDU = {
  volta: [
    'Lihat urutan sambungan di atas papan. Ketuk satu terminal, lalu ketuk terminal pasangannya untuk memasang kabel.',
    'Kalau semua kabel sudah terpasang, nyalakan MCB atau saklar yang ada di papan.',
    'Tekan Periksa Rangkaian. Kalau masih keliru, baca pesannya, perbaiki kabelnya, lalu periksa lagi.'],

  // ── ElectraSim ──
  'es-pa4': ['Pilih jenis ruangnya dulu, lalu lihat target lux yang harus dicapai.', 'Ubah panjang dan lebar ruang. Perhatikan jumlah armatur dan tata letaknya ikut berubah.', 'Naikkan lumen per armatur, lalu bandingkan jumlah armatur dan daya per meter perseginya.'],
  'es-pa5': ['Isi daya beban dan faktor dayanya, lalu baca arus desain Ib.', 'Bandingkan tiga angka ini: arus desain, rating pengaman, dan kemampuan kabel. Urutannya harus dari kecil ke besar.', 'Panjangkan kabelnya, lalu lihat kapan drop tegangan memaksa ukuran kabel naik.'],
  'es-t2': ['Mulai dari tombol DOL, lalu catat arus start dan torsi start-nya.', 'Ganti ke bintang-segitiga, soft starter, dan VFD satu per satu. Bandingkan arus start-nya dengan DOL.', 'Ubah daya motornya, lalu lihat setelan overload ikut menyesuaikan arus nominal.'],
  'es-t8': ['Baca keenam langkahnya dulu, lalu pikirkan mana yang harus paling awal.', 'Ketuk dua langkah untuk menukar posisinya sampai urutannya menurutmu benar.', 'Tekan Periksa Urutan. Kalau belum benar, perbaiki lalu periksa lagi.'],
  'es-t16': ['Tekan START dan lihat jalur mana yang bertegangan sampai motornya hidup.', 'Lepas tombol START. Perhatikan motornya tetap hidup, karena kontaknya mengunci sendiri.', 'Tekan STOP, lalu lihat jalurnya terputus dan motor mati.'],
  'es-t3': ['Cari dulu seksi yang bertanda FAULT di diagram.', 'Buka sakelar di kedua sisi seksi itu sampai gangguannya tidak lagi bertegangan.', 'Tutup tie-switch ke gardu cadangan supaya seksi lain di hilir menyala lagi.'],
  'es-t4': ['Atur arus gangguan dan pickup, lalu baca rasio arusnya terhadap pickup.', 'Naikkan TMS sedikit demi sedikit. Lihat waktu trip-nya menjadi lebih lama.', 'Ganti kurva ke Very dan Extreme, lalu bandingkan waktu trip-nya pada arus yang sama.'],
  'es-t7': ['Lihat urutan pembangkitnya. Yang biaya marjinalnya paling murah dipanggil lebih dulu.', 'Naikkan permintaan beban sampai pembangkit yang lebih mahal ikut menyala.', 'Pindah ke kondisi malam. Lihat siapa yang menggantikan PLTS, dan bagaimana biayanya berubah.'],
  'es-pa8': ['Lihat grafik 24 jam, lalu cari jam dengan harga pasar paling tinggi.', 'Naikkan beban puncak dan perhatikan unit mana yang menjadi penentu harga.', 'Kurangi kapasitas pembangkit murah, lalu lihat pengaruhnya ke harga rata-rata.'],
  'es-pa2': ['Baca dulu tegangan bus dan drop tegangan pada kondisi awal.', 'Panjangkan kabel atau naikkan beban sampai drop tegangannya melewati batas.', 'Ganti luas penampang kabelnya, lalu lihat drop tegangan dan arus hubung singkat sama-sama berubah.'],
  'es-pa6': ['Lihat arah panah dan angka MW di tiap saluran.', 'Naikkan beban di salah satu bus, lalu cari saluran mana yang paling padat.', 'Naikkan generator di bus dua. Perhatikan suplai dari bus slack berkurang.'],
  'es-t10': ['Isi kapasitas PLTS yang kamu mau, lalu baca jumlah panelnya.', 'Ubah jam puncak matahari dan performance ratio. Perhatikan produksi energi setahunnya.', 'Baca ukuran inverter dan perkiraan waktu balik modalnya di bagian bawah.'],
  'es-pa3': ['Baca rincian ruginya. Cari tahu rugi mana yang paling besar.', 'Turunkan rugi suhu atau rugi soiling, lalu lihat performance ratio-nya naik.', 'Bandingkan energi setahun sebelum dan sesudah ruginya dikurangi.'],
  'es-t15': ['Lihat garis merah. Itu ambang puncak yang ingin dijaga.', 'Turunkan ambang puncaknya pelan-pelan, lalu perhatikan apakah baterainya masih sanggup.', 'Naikkan daya dan kapasitas baterai, lalu bandingkan pemangkasan dan hemat biayanya.'],
  'es-t12': ['Atur SoC awal dan SoC target, lalu baca energi yang harus diisi.', 'Ganti jenis charger dari AC ke DC. Bandingkan waktunya.', 'Naikkan SoC target melewati 80 persen, lalu lihat waktunya naik lebih cepat. Ini efek tapering pada charger DC.'],
  'es-t14': ['Atur daya elektroliser, lalu baca produksi hidrogen per hari.', 'Ubah konsumsi energi per kilogram. Makin kecil angkanya, makin efisien alatnya.', 'Turunkan faktor kapasitas dan lihat pengaruhnya ke produksi serta kebutuhan air.'],
  'es-t13': ['Atur volume sampah per hari, lalu baca daya listrik yang dihasilkan.', 'Naikkan nilai kalornya. Ini seperti sampah yang lebih kering.', 'Ubah efisiensi konversi, lalu bandingkan jumlah rumah yang bisa dilayani.'],
  'es-pa1': ['Lihat dulu fraksi EBT dan biaya energinya, yaitu COE, pada kondisi awal.', 'Naikkan kapasitas PV dan baterai sedikit demi sedikit. Cari titik dengan COE paling rendah.', 'Ganti cadangannya dari genset ke jaringan PLN, lalu bandingkan biaya dan emisinya.'],
  'es-pa7': ['Baca grafik 24 jam. Lihat kapan surya bekerja dan kapan termal mengambil alih.', 'Naikkan kapasitas baterai, lalu perhatikan energi surya yang dipindahkan ke malam.', 'Naikkan kapasitas surya dan lihat kapan energi mulai terbuang, yaitu kurtailmen.'],
  'es-t6': ['Isi jumlah lampu dan jam nyalanya, lalu baca konsumsi energi setahun.', 'Tekan Ganti LED, lalu Pasang VFD. Lihat penghematan dari tiap langkah.', 'Bandingkan batang sebelum dan sesudah efisiensi, lalu baca balik modalnya.'],
  'es-t11': ['Isi pemakaian solar untuk Scope 1 dan listrik untuk Scope 2.', 'Bandingkan emisi kedua scope. Cari tahu mana yang paling besar.', 'Geser target pengurangan, lalu baca berapa emisi yang harus dipangkas.'],
  'es-t5': ['Geser jumlah hari ramalan, lalu lihat garis tren memanjang ke depan.', 'Turunkan konsumsi bulan kelima pelan-pelan sampai statusnya menjadi curiga.', 'Baca persentase penurunannya, lalu pikirkan kenapa pola ini perlu diperiksa di lapangan.'],
  'es-t9': ['Isi daya beban dan jarak kabel, lalu baca arus bebannya.', 'Lihat kabel dan trafo yang terpilih, lalu cek drop tegangannya.', 'Ubah margin dan lihat bagaimana total penawarannya tersusun.'],
  'es-pa9': ['Ketuk salah satu titik di peta untuk melihat detail PLTS-nya.', 'Bandingkan potensi penyinaran antarwilayah. Cari yang paling tinggi.', 'Lihat perbedaan kapasitas PLTS skala besar, atap, dan terapung.'],
  'es-pa10': ['Ketuk gelembung di peta untuk melihat profil kelistrikan satu wilayah.', 'Bandingkan kapasitas antarwilayah. Lihat mana yang paling besar.', 'Baca bauran nasional, lalu bandingkan porsi fosil dan EBT.'],

  // ── Virtual Lab ──
  'vlab-machines': ['Atur jumlah belitan primer dan sekunder, lalu baca tegangan sekundernya.', 'Buat belitan sekunder lebih banyak dari primer. Lihat tegangan naik dan arusnya turun.', 'Ubah bebannya, lalu pastikan daya di kedua sisi tetap sama.'],
  'vlab-circuits': ['Pilih rangkaian RC dulu, lalu lihat seberapa cepat tegangannya naik.', 'Ganti ke RLC dan kecilkan R sampai tegangannya berayun.', 'Baca nilai damping-nya. Di bawah satu artinya rangkaian berosilasi.'],
  'vlab-power-elec': ['Lihat garis hijau. Itu tegangan DC rata-ratanya.', 'Naikkan sudut picu, lalu perhatikan gelombang yang lolos makin sedikit.', 'Bandingkan penyearah setengah gelombang dengan gelombang penuh pada sudut yang sama.'],
  'vlab-power-sys': ['Atur arus pickup dan arus gangguan, lalu baca waktu trip-nya.', 'Naikkan arus gangguan. Relai akan trip lebih cepat.', 'Ganti kurva SI, VI, dan EI, lalu bandingkan waktunya.'],
  'vlab-control': ['Mulai dengan rasio redaman yang kecil, lalu lihat respon melewati target.', 'Naikkan pelan-pelan sampai sekitar 0,7. Perhatikan overshoot-nya mengecil.', 'Ubah frekuensi alaminya, lalu bandingkan waktu puncak dan waktu tunaknya.'],
  'vlab-measure': ['Lihat jarum galvanometer. Kalau belum tegak, jembatannya belum seimbang.', 'Putar R3 sampai jarumnya menunjuk nol dan berwarna hijau.', 'Baca nilai Rx yang muncul. Itulah hambatan yang tadinya tidak diketahui.'],
  'vlab-analog': ['Pilih konfigurasi inverting, lalu bandingkan sinyal masuk dan keluarnya.', 'Perbesar Rf sampai sinyal keluarnya terpotong rata.', 'Turunkan tegangan masuk, lalu lihat sinyalnya kembali utuh.'],
  'vlab-digital': ['Pilih gerbang AND, lalu klik lingkaran A dan B untuk mengubah masukannya.', 'Cocokkan keluaran Y dengan baris tabel yang disorot.', 'Coba OR, NAND, dan XOR. Cari masukan yang membuat hasilnya berbeda.'],
  'vlab-micro': ['Atur nilai A dan B, lalu lihat hasil ADD dalam biner dan heksadesimal.', 'Naikkan nilainya sampai jumlahnya melewati 255. Flag carry akan menyala.', 'Coba operasi lain, lalu perhatikan flag mana yang berubah.'],
  'vlab-dsp': ['Lihat gelombang di atas, lalu cari puncaknya di spektrum bawah.', 'Naikkan amplitudo komponen ketiga. Puncak baru akan muncul di spektrum.', 'Tambahkan derau, lalu lihat apakah puncak utamanya masih terbaca.'],

  // ── Kalkulator ──
  'kabel': ['Isi beban, tegangan, sistem, dan faktor dayanya.', 'Pilih bahan kabel, insulasi, cara pemasangan, suhu, dan batas drop tegangan.', 'Tekan Hitung CSA. Lalu ubah satu isian saja dan hitung lagi, supaya kelihatan mana yang paling berpengaruh.'],
  'cable-pulling': ['Isi berat kabel, panjang tarikan, dan jumlah belokannya.', 'Tekan Hitung Tension, lalu baca gaya tarik dan tekanan di tikungannya.', 'Pilih pelumas yang lebih baik, lalu hitung lagi dan bandingkan hasilnya.'],
  'arc-flash': ['Pilih sistem AC atau DC, lalu isi tegangan dan arus hubung singkatnya.', 'Isi waktu pemutusan dan jarak kerja, lalu tekan Hitung Arc Flash.', 'Perpendek waktu pemutusannya dan hitung lagi. Lihat energi dan kategori APD-nya turun.'],
  'max-demand': ['Isi beban penerangan, jumlah stop kontak, dan beban lainnya.', 'Tekan Hitung Demand, lalu bandingkan hasilnya dengan jumlah semua beban.', 'Ubah satu beban besar, misalnya AC, lalu lihat pengaruhnya ke arus total.'],
  'protection-coord': ['Isi setelan relai hulu dan relai hilir, lalu isi arus gangguannya.', 'Tekan Cek Diskriminasi. Relai hilir harus trip lebih dulu.', 'Kalau selisih waktunya kurang dari 0,3 detik, naikkan TMS relai hulu lalu cek lagi.']
};
window.esaLabPetunjuk = function (id) {
  var P = window.LAB_PEMANDU, k = String(id || '');
  return P[k] || P['vlab-' + k] || (/^volta-/.test(k) ? P.volta : /^cs-/.test(k) ? P.kabel : null);
};
