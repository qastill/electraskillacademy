/* Lab Kendali Motor — 25 misi terpandu dalam 5 level, plus kuis tiap level.
 *
 * Tiap misi:
 *   bagian  komponen yang sudah diletakkan di meja (tag, tipe, x, y, properti)
 *   awal    kabel yang sudah terpasang saat misi dibuka (boleh berisi gangguan)
 *   solusi  satu contoh rangkaian akhir yang benar. Dipakai tes otomatis dan
 *           tombol Petunjuk. Peserta tidak harus sama persis: penilaian memakai
 *           uji perilaku (uji), jadi susunan lain yang bekerja sama tetap lulus.
 *   uji     urutan aksi dan harapan yang dijalankan di simulator
 *
 * Konteks memakai praktik instalasi di Indonesia: PUIL 2011 (warna kabel
 * coklat-hitam-abu-abu, netral biru, PE hijau-kuning), sistem 230/400 V 50 Hz,
 * tag komponen gaya IEC. Angka motor dan setelan adalah contoh.
 */
(function (root) {
  'use strict';

  // Potongan susunan yang sering dipakai
  const P1 = 'PLN pln1 40 20';
  const P3 = 'PLN pln3 40 20';
  const F1 = 'F1 mcb3 60 130 rating=16 kurva=C';
  const F2 = 'F2 mcb1 640 20 rating=6 kurva=C';
  const XN = 'XN rel 640 640 jenis=N';
  const K1 = 'K1 kontaktor 40 290';
  const OL = 'F3 ol 57 480 ir=11';
  const M1 = 'M1 motor3 70 650 in=11 kw=5.5';
  const NPE = 'PLN.N-XN.1 PLN.PE-M1.PE';
  const DAYA_K1 = 'PLN.L1-F1.1 PLN.L2-F1.3 PLN.L3-F1.5 F1.2-K1.1 F1.4-K1.3 F1.6-K1.5';
  const K1_M1 = 'K1.2-M1.U K1.4-M1.V K1.6-M1.W';
  const K1_OL_M1 = 'K1.2-F3.1 K1.4-F3.3 K1.6-F3.5 F3.2-M1.U F3.4-M1.V F3.6-M1.W';
  const DOL_KENDALI = 'PLN.L1-F2.1 F2.2-S1.11 S1.12-S2.13 S2.14-K1.A1 S2.13-K1.13 K1.14-K1.A1 K1.A2-XN.2';
  const DOL_KENDALI_OL = 'PLN.L1-F2.1 F2.2-F3.95 F3.96-S1.11 S1.12-S2.13 S2.14-K1.A1 S2.13-K1.13 K1.14-K1.A1 K1.A2-XN.2';
  const TOMBOL = 'S1 tombolNC 740 160 label=STOP; S2 tombolNO 830 160 label=START';
  const j = (...a) => a.join(' ');

  // Uji yang dipakai ulang
  const UJI_DOL = [
    { harap: [{ motor: 'M1', jalan: false }], pesan: 'Motor tidak boleh berputar sebelum START ditekan.' },
    { klik: 'S2', tunggu: 2 },
    { harap: [{ motor: 'M1', jalan: true, arah: 'maju' }, { trip: false }], pesan: 'Setelah START ditekan lalu dilepas, motor harus tetap berputar maju.' },
    { klik: 'S1', tunggu: 3 },
    { harap: [{ motor: 'M1', jalan: false }], pesan: 'Tombol STOP harus menghentikan motor.' },
    { tunggu: 1 },
    { harap: [{ motor: 'M1', jalan: false }], pesan: 'Setelah STOP dilepas motor harus tetap berhenti sampai START ditekan lagi.' },
    { klik: 'S2', tunggu: 2 },
    { harap: [{ motor: 'M1', jalan: true }, { trip: false }], pesan: 'START kedua harus menjalankan motor lagi.' }
  ];
  const MR_DAYA = j(DAYA_K1, 'F1.2-K2.1 F1.4-K2.3 F1.6-K2.5', K1_M1);
  const MR_K2_M1 = 'K2.2-M1.W K2.4-M1.V K2.6-M1.U';
  const MR_KENDALI = 'PLN.L1-F2.1 F2.2-S1.11 S1.12-S2.13 S2.14-K2.21 K2.22-K1.A1 S1.12-K1.13 K1.14-S2.14 K1.A2-XN.2 S1.12-S3.13 S3.14-K1.21 K1.22-K2.A1 S1.12-K2.13 K2.14-S3.14 K2.A2-XN.3';
  const MR_BAGIAN = [P3, F1, F2, XN, K1, 'K2 kontaktor 250 290', M1, 'S1 tombolNC 740 160 label=STOP; S2 tombolNO 830 160 label=MAJU; S3 tombolNO 920 160 label=MUNDUR'].join('; ');
  const UJI_MR = [
    { klik: 'S2', tunggu: 2 },
    { harap: [{ motor: 'M1', jalan: true, arah: 'maju' }], pesan: 'Tombol MAJU harus menjalankan motor maju dan tertahan.' },
    { klik: 'S3', tunggu: 1.5 },
    { harap: [{ motor: 'M1', arah: 'maju' }, { kontaktor: 'K2', tarik: false }, { trip: false }], pesan: 'Saat motor maju, menekan MUNDUR tidak boleh menarik K2. Kalau K1 dan K2 menutup bersamaan, dua fasa terhubung singkat.' },
    { klik: 'S1', tunggu: 3 },
    { harap: [{ motor: 'M1', jalan: false }], pesan: 'STOP harus menghentikan motor.' },
    { klik: 'S3', tunggu: 3 },
    { harap: [{ motor: 'M1', jalan: true, arah: 'mundur' }, { trip: false }], pesan: 'Tombol MUNDUR harus membalik putaran: tukar dua fasa di sisi K2.' },
    { klik: 'S2', tunggu: 1 },
    { harap: [{ kontaktor: 'K1', tarik: false }, { trip: false }], pesan: 'Saat motor mundur, menekan MAJU tidak boleh menarik K1.' }
  ];
  const SD_BAGIAN = [P3, F1, F2, XN, K1, 'K2 kontaktor 250 290 label=Bintang', 'K3 kontaktor 460 290 label=Segitiga', 'M1 motor6 160 650 in=11 kw=5.5'].join('; ');
  const SD_DAYA = 'PLN.L1-F1.1 PLN.L2-F1.3 PLN.L3-F1.5 F1.2-K1.1 F1.4-K1.3 F1.6-K1.5 K1.2-M1.U1 K1.4-M1.V1 K1.6-M1.W1 K1.2-K3.1 K1.4-K3.3 K1.6-K3.5 K3.2-M1.W2 K3.4-M1.U2 K3.6-M1.V2 M1.U2-K2.1 M1.V2-K2.3 M1.W2-K2.5 K2.2-K2.4 K2.4-K2.6 PLN.N-XN.1 PLN.PE-M1.PE';
  const SD_DAYA_OL = 'PLN.L1-F1.1 PLN.L2-F1.3 PLN.L3-F1.5 F1.2-K1.1 F1.4-K1.3 F1.6-K1.5 K1.2-F3.1 K1.4-F3.3 K1.6-F3.5 F3.2-M1.U1 F3.4-M1.V1 F3.6-M1.W1 K1.2-K3.1 K1.4-K3.3 K1.6-K3.5 K3.2-M1.W2 K3.4-M1.U2 K3.6-M1.V2 M1.U2-K2.1 M1.V2-K2.3 M1.W2-K2.5 K2.2-K2.4 K2.4-K2.6 PLN.N-XN.1 PLN.PE-M1.PE';

  const MISI = [
    /* ===================== LEVEL 1 ===================== */
    {
      id: 'satu-kabel', level: 1, judul: 'Kabel pertama',
      tujuan: 'Sambungkan fasa (L) sumber ke terminal X1 lampu agar lampu menyala.',
      konteks: 'Netral lampu sudah tersambung. Sebuah beban menyala bila mendapat fasa di satu sisi dan netral di sisi lain, sehingga arus punya jalan pergi dan pulang.',
      petunjuk: ['Klik terminal L pada sumber, lalu klik terminal X1 pada lampu. Kabel langsung tergambar.', 'Tekan ▶ Simulasikan untuk menghidupkan sumber.'],
      bagian: [P1, 'E1 lampu 330 200'].join('; '),
      awal: 'E1.X2-PLN.N',
      solusi: 'E1.X2-PLN.N PLN.L-E1.X1',
      uji: [{ harap: [{ lampu: 'E1', nyala: true }], pesan: 'Lampu belum menyala. Pastikan kabel dari L sampai ke X1.' }],
      penjelasan: 'Lampu menyala karena ada beda tegangan 230 V di antara kedua terminalnya: fasa di X1, netral di X2. Arus mengalir dari fasa, lewat filamen, kembali lewat netral ke trafo PLN.'
    },
    {
      id: 'lampu-ln', level: 1, judul: 'Menyalakan lampu: fasa dan netral',
      tujuan: 'Rangkai lampu ke sumber 1 fasa dengan dua kabel: fasa dan netral.',
      konteks: 'Di rumah, setiap titik lampu mendapat kabel fasa (PUIL 2011: coklat) dan netral (biru). Warna kabel di meja kerja mengikuti fungsinya secara otomatis.',
      petunjuk: ['Sambungkan L ke X1.', 'Sambungkan X2 ke N.'],
      bagian: [P1, 'E1 lampu 330 200'].join('; '),
      solusi: 'PLN.L-E1.X1 E1.X2-PLN.N',
      uji: [{ harap: [{ lampu: 'E1', nyala: true }], pesan: 'Lampu belum menyala. Lampu perlu fasa di satu terminal dan netral di terminal lain.' }],
      penjelasan: 'Lampu tidak punya kutub: menukar X1 dan X2 tetap menyala. Yang penting jalur arus tertutup dari fasa ke netral.'
    },
    {
      id: 'lampu-saklar', level: 1, judul: 'Lampu dengan saklar',
      tujuan: 'Pasang saklar S1 untuk menyalakan dan mematikan lampu. Saklar harus memutus kabel fasa.',
      konteks: 'PUIL mensyaratkan saklar tunggal memutus penghantar fasa. Kalau yang diputus netral, lampu memang padam, tetapi fiting lampu tetap bertegangan dan bisa menyetrum orang yang mengganti bohlam.',
      petunjuk: ['L → terminal 1 saklar.', 'Terminal 2 saklar → X1 lampu.', 'X2 lampu → N.', 'Saat simulasi, klik saklar untuk ON/OFF.'],
      bagian: [P1, 'S1 saklar 260 150', 'E1 lampu 420 260'].join('; '),
      solusi: 'PLN.L-S1.1 S1.2-E1.X1 E1.X2-PLN.N',
      uji: [
        { tuas: ['S1', false] },
        { harap: [{ lampu: 'E1', nyala: false }, { teg: ['E1.X1', 'PLN.N'], maks: 20 }, { teg: ['E1.X2', 'PLN.N'], maks: 20 }], pesan: 'Saat saklar OFF, lampu padam tetapi fiting masih bertegangan. Saklar harus memutus fasa, bukan netral.' },
        { tuas: ['S1', true] },
        { harap: [{ lampu: 'E1', nyala: true }], pesan: 'Saat saklar ON, lampu harus menyala.' }
      ],
      penjelasan: 'Dengan saklar di fasa, seluruh lampu tidak bertegangan saat saklar OFF. Coba ukur dengan multimeter: antara X1 dan N terbaca 0 V saat OFF.'
    },
    {
      id: 'mcb-saklar-lampu', level: 1, judul: 'MCB, saklar, dan lampu',
      tujuan: 'Tambahkan MCB F1 sebagai pengaman sirkit lampu: sumber → MCB → saklar → lampu → netral.',
      konteks: 'Setiap sirkit akhir di APP dan PHB rumah diamankan MCB. MCB memutus fasa saat beban lebih atau hubung singkat. MCB 6 A umum dipakai untuk sirkit penerangan.',
      petunjuk: ['L → F1 terminal 1 (atas).', 'F1 terminal 2 (bawah) → saklar.', 'Saklar → lampu → N.', 'Klik MCB untuk menaikkan atau menurunkan tuasnya.'],
      bagian: [P1, 'F1 mcb1 220 120 rating=6 kurva=B', 'S1 saklar 360 150', 'E1 lampu 500 260'].join('; '),
      solusi: 'PLN.L-F1.1 F1.2-S1.1 S1.2-E1.X1 E1.X2-PLN.N',
      uji: [
        { tuas: ['S1', true] },
        { harap: [{ lampu: 'E1', nyala: true }], pesan: 'Dengan MCB dan saklar ON, lampu harus menyala.' },
        { tuas: ['F1', false] },
        { harap: [{ lampu: 'E1', nyala: false }, { teg: ['S1.1', 'PLN.N'], maks: 20 }, { teg: ['E1.X1', 'PLN.N'], maks: 20 }], pesan: 'Saat MCB OFF, semua yang di hilirnya harus bebas tegangan. MCB harus dipasang di fasa, sebelum saklar.' },
        { tuas: ['F1', true] },
        { harap: [{ lampu: 'E1', nyala: true }], pesan: 'MCB ON lagi, lampu harus menyala.' }
      ],
      penjelasan: 'Urutan sumber → pengaman → kendali → beban adalah pola dasar semua sirkit. Mematikan MCB membuat seluruh sirkit aman dikerjakan, dan itu bisa dibuktikan dengan multimeter.'
    },
    {
      id: 'saklar-tukar', level: 1, judul: 'Lampu tangga: dua saklar tukar',
      tujuan: 'Kendalikan satu lampu dari dua tempat dengan saklar tukar S1 dan S2.',
      konteks: 'Lampu tangga dan lorong dinyalakan dari bawah dan dimatikan dari atas. Saklar tukar punya satu terminal bersama (C) dan dua terminal penghubung (1 dan 2).',
      petunjuk: ['Fasa dari MCB → C pada S1.', 'Terminal 1 S1 → terminal 1 S2, terminal 2 S1 → terminal 2 S2 (kabel penghubung).', 'C pada S2 → lampu → N.', 'Uji: tiap saklar harus bisa mengubah keadaan lampu.'],
      bagian: [P1, 'F1 mcb1 200 120 rating=6 kurva=B', 'S1 tukar 320 150', 'S2 tukar 520 150', 'E1 lampu 430 330'].join('; '),
      solusi: 'PLN.L-F1.1 F1.2-S1.C S1.1-S2.1 S1.2-S2.2 S2.C-E1.X1 E1.X2-PLN.N',
      uji: [
        { ingat: 'E1' },
        { tuas: ['S1', true] },
        { harap: [{ lampu: 'E1', berubah: true }], pesan: 'Membalik S1 harus mengubah keadaan lampu.' },
        { tuas: ['S2', true] },
        { harap: [{ lampu: 'E1', berubah: true }], pesan: 'Membalik S2 harus mengubah keadaan lampu.' },
        { tuas: ['S1', false] },
        { harap: [{ lampu: 'E1', berubah: true }], pesan: 'Membalik S1 lagi harus mengubah keadaan lampu.' },
        { harap: [{ teg: ['E1.X2', 'PLN.N'], maks: 20 }], pesan: 'Netral harus langsung ke lampu. Saklar tukar memutus fasa.' }
      ],
      penjelasan: 'Lampu menyala bila kedua saklar memilih kabel penghubung yang sama. Membalik salah satu saklar selalu mengubah keadaan, dari mana pun Anda menekannya.'
    },

    /* ===================== LEVEL 2 ===================== */
    {
      id: 'motor-mcb', level: 2, judul: 'Menjalankan motor tiga fasa',
      tujuan: 'Sambungkan motor M1 lewat MCB 3 kutub F1, dengan putaran maju (L1→U, L2→V, L3→W), dan bumikan badan motor.',
      konteks: 'Motor induksi tiga fasa berputar karena medan putar dari tiga fasa yang berselisih 120°. Urutan fasa menentukan arah putaran. Badan motor wajib dibumikan (PE) agar kegagalan isolasi tidak membuat badannya bertegangan.',
      petunjuk: ['L1, L2, L3 sumber → terminal 1, 3, 5 F1.', 'Terminal 2, 4, 6 F1 → U, V, W motor.', 'PE sumber → PE motor.'],
      bagian: [P3, F1, M1].join('; '),
      solusi: 'PLN.L1-F1.1 PLN.L2-F1.3 PLN.L3-F1.5 F1.2-M1.U F1.4-M1.V F1.6-M1.W PLN.PE-M1.PE',
      uji: [
        { tunggu: 2 },
        { harap: [{ motor: 'M1', jalan: true, arah: 'maju' }, { trip: false }], pesan: 'Motor harus berputar maju. Periksa ketiga fasa dan urutannya.' },
        { harap: [{ sambung: ['M1.PE', 'PLN.PE'] }], pesan: 'Badan motor belum dibumikan. Sambungkan PE motor ke PE sumber.' },
        { tuas: ['F1', false], tunggu: 3 },
        { harap: [{ motor: 'M1', jalan: false }], pesan: 'Mematikan F1 harus menghentikan motor.' }
      ],
      penjelasan: 'Menukar dua fasa mana saja membalik arah putaran. Motor yang dihubungkan langsung lewat MCB tidak bisa dikendalikan dari jauh dan tidak terlindung dari beban lebih. Itulah gunanya kontaktor dan relai beban lebih di misi berikutnya.'
    },
    {
      id: 'jog', level: 2, judul: 'Kontaktor: kendali jog (inching)',
      tujuan: 'Rangkai kumparan K1 lewat tombol S1 sehingga motor hanya berputar selama tombol ditekan.',
      konteks: 'Rangkaian daya sudah terpasang. Kontaktor adalah saklar besar yang digerakkan kumparan 230 V. Arus kendali kecil di kumparan menyambung arus motor yang besar. Jog dipakai untuk memosisikan konveyor atau mesin saat penyetelan.',
      petunjuk: ['L1 → F2 (MCB kendali 6 A).', 'F2 → S1 terminal 13, S1 terminal 14 → K1 A1.', 'K1 A2 → rel netral XN.', 'Saat simulasi, tahan tombol S1 dengan menekan dan menahan klik.'],
      bagian: [P3, F1, F2, XN, K1, M1, 'S1 tombolNO 740 160 label=JOG'].join('; '),
      awal: j(DAYA_K1, K1_M1, NPE),
      solusi: j(DAYA_K1, K1_M1, NPE, 'PLN.L1-F2.1 F2.2-S1.13 S1.14-K1.A1 K1.A2-XN.2'),
      uji: [
        { harap: [{ motor: 'M1', jalan: false }], pesan: 'Motor tidak boleh berputar sebelum tombol ditekan.' },
        { tekan: 'S1', tunggu: 1.5 },
        { harap: [{ kontaktor: 'K1', tarik: true }, { motor: 'M1', jalan: true }], pesan: 'Selama S1 ditahan, K1 harus menarik dan motor berputar.' },
        { lepas: 'S1', tunggu: 3 },
        { harap: [{ kontaktor: 'K1', tarik: false }, { motor: 'M1', jalan: false }], pesan: 'Saat S1 dilepas, motor harus berhenti.' }
      ],
      penjelasan: 'Kumparan K1 hanya mendapat tegangan selama kontak 13-14 tombol tertutup. Begitu dilepas, pegas membuka kontaktor dan motor berhenti.'
    },
    {
      id: 'penahan', level: 2, judul: 'Mengapa kontaktor lepas: kontak penahan',
      tujuan: 'Tambahkan kontak bantu NO 13-14 milik K1 paralel dengan tombol START agar motor tetap berputar setelah tombol dilepas.',
      konteks: 'Operator tidak mungkin menahan tombol sepanjang shift. Kontak penahan (self-holding) memberi kumparan jalur kedua yang ditutup oleh kontaktor itu sendiri.',
      petunjuk: ['Rangkaian jog sudah terpasang.', 'Sambungkan K1 terminal 13 ke sisi masuk tombol (S1 13).', 'Sambungkan K1 terminal 14 ke sisi keluar tombol (S1 14 atau K1 A1).'],
      bagian: [P3, F1, F2, XN, K1, M1, 'S1 tombolNO 740 160 label=START'].join('; '),
      awal: j(DAYA_K1, K1_M1, NPE, 'PLN.L1-F2.1 F2.2-S1.13 S1.14-K1.A1 K1.A2-XN.2'),
      solusi: j(DAYA_K1, K1_M1, NPE, 'PLN.L1-F2.1 F2.2-S1.13 S1.14-K1.A1 K1.A2-XN.2 S1.13-K1.13 K1.14-K1.A1'),
      uji: [
        { klik: 'S1', tunggu: 2 },
        { harap: [{ motor: 'M1', jalan: true }], pesan: 'Setelah START dilepas motor harus tetap berputar. Kontak 13-14 K1 harus paralel dengan tombol.' },
        { tuas: ['F2', false], tunggu: 3 },
        { harap: [{ motor: 'M1', jalan: false }], pesan: 'Mematikan MCB kendali harus melepas kontaktor.' }
      ],
      penjelasan: 'Sekarang motor hanya bisa dimatikan dengan MCB. Panel nyata tidak boleh begitu, maka misi berikutnya menambah tombol STOP NC di jalur yang dilalui kedua cabang.'
    },
    {
      id: 'dol', level: 2, judul: 'Starter DOL: START/STOP dengan penahan',
      tujuan: 'Rangkai kendali DOL lengkap: STOP NC (S1) seri, START NO (S2) dengan kontak penahan 13-14.',
      konteks: 'Starter DOL (direct on line) adalah starter motor paling banyak dipakai untuk motor kecil sampai belasan kW. Tombol STOP dipasang NC agar kabel putus pun menghentikan motor (fail-safe).',
      petunjuk: ['F2 → S1 11, S1 12 → S2 13.', 'S2 14 → K1 A1, K1 A2 → XN.', 'Penahan: S2 13 → K1 13, K1 14 → K1 A1.'],
      bagian: [P3, F1, F2, XN, K1, M1, TOMBOL].join('; '),
      awal: j(DAYA_K1, K1_M1, NPE),
      solusi: j(DAYA_K1, K1_M1, NPE, DOL_KENDALI),
      uji: UJI_DOL.concat([
        { padam: ['PLN', true], tunggu: 2 },
        { padam: ['PLN', false], tunggu: 2 },
        { harap: [{ motor: 'M1', jalan: false }], pesan: 'Setelah listrik PLN padam lalu menyala, motor tidak boleh jalan sendiri.' }
      ]),
      penjelasan: 'Saat PLN padam, kontaktor jatuh dan kontak penahannya membuka. Saat listrik kembali, START masih terbuka, jadi motor menunggu operator. Ini fitur keselamatan: mesin tidak tiba-tiba hidup.'
    },
    {
      id: 'dua-stop', level: 2, judul: 'Tombol STOP kedua',
      tujuan: 'Sisipkan tombol STOP kedua (S3) seri dengan S1 sehingga motor bisa dihentikan dari dua tombol.',
      konteks: 'Mesin panjang seperti konveyor punya tombol STOP di beberapa titik. Tombol NC dipasang seri: menekan salah satunya memutus jalur kumparan.',
      petunjuk: ['Hapus kabel S1 12 → S2 13 (klik kabelnya lalu Hapus).', 'Sambungkan S1 12 → S3 11 dan S3 12 → S2 13.'],
      bagian: [P3, F1, F2, XN, K1, M1, TOMBOL, 'S3 tombolNC 920 160 label=STOP 2'].join('; '),
      awal: j(DAYA_K1, K1_M1, NPE, DOL_KENDALI),
      solusi: j(DAYA_K1, K1_M1, NPE, 'PLN.L1-F2.1 F2.2-S1.11 S1.12-S3.11 S3.12-S2.13 S2.14-K1.A1 S2.13-K1.13 K1.14-K1.A1 K1.A2-XN.2'),
      uji: [
        { klik: 'S2', tunggu: 2 },
        { harap: [{ motor: 'M1', jalan: true }], pesan: 'START harus menjalankan motor.' },
        { klik: 'S3', tunggu: 3 },
        { harap: [{ motor: 'M1', jalan: false }], pesan: 'STOP 2 (S3) harus menghentikan motor.' },
        { klik: 'S2', tunggu: 2 },
        { klik: 'S1', tunggu: 3 },
        { harap: [{ motor: 'M1', jalan: false }], pesan: 'STOP 1 (S1) juga harus tetap menghentikan motor.' }
      ],
      penjelasan: 'Kontak NC seri berlaku seperti logika DAN: kumparan hanya mendapat tegangan bila semua tombol STOP tidak ditekan.'
    },
    {
      id: 'dua-tempat', level: 2, judul: 'START/STOP dari dua tempat',
      tujuan: 'Tambahkan stasiun kendali kedua: STOP S3 seri dengan S1, START S4 paralel dengan S2.',
      konteks: 'Pompa di rumah pompa sering dinyalakan dari panel lokal dan dari ruang kontrol. Aturannya: semua STOP seri, semua START paralel.',
      petunjuk: ['Sisipkan S3 seri setelah S1.', 'Sambungkan S4 paralel dengan S2 (13 ke 13, 14 ke 14).'],
      bagian: [P3, F1, F2, XN, K1, M1, TOMBOL, 'S3 tombolNC 920 160 label=STOP 2; S4 tombolNO 1010 160 label=START 2'].join('; '),
      awal: j(DAYA_K1, K1_M1, NPE, DOL_KENDALI),
      solusi: j(DAYA_K1, K1_M1, NPE, 'PLN.L1-F2.1 F2.2-S1.11 S1.12-S3.11 S3.12-S2.13 S2.14-K1.A1 S2.13-K1.13 K1.14-K1.A1 K1.A2-XN.2 S2.13-S4.13 S4.14-S2.14'),
      uji: [
        { klik: 'S4', tunggu: 2 },
        { harap: [{ motor: 'M1', jalan: true }], pesan: 'START 2 (S4) harus menjalankan motor.' },
        { klik: 'S1', tunggu: 3 },
        { harap: [{ motor: 'M1', jalan: false }], pesan: 'STOP 1 harus menghentikan motor.' },
        { klik: 'S2', tunggu: 2 },
        { harap: [{ motor: 'M1', jalan: true }], pesan: 'START 1 harus menjalankan motor.' },
        { klik: 'S3', tunggu: 3 },
        { harap: [{ motor: 'M1', jalan: false }], pesan: 'STOP 2 harus menghentikan motor.' }
      ],
      penjelasan: 'START paralel berlaku seperti logika ATAU: tombol mana pun bisa menutup jalur. STOP seri seperti DAN. Pola ini berlaku untuk berapa pun jumlah stasiun.'
    },
    {
      id: 'jog-jalan', level: 2, judul: 'Jog dan jalan dalam satu panel',
      tujuan: 'Tambahkan tombol JOG S3 (NO+NC): kontak NO menjalankan K1, kontak NC memutus jalur penahan selama JOG ditekan.',
      konteks: 'Operator mesin bubut atau konveyor perlu jalan terus (RUN) dan sesekali menggeser sedikit (JOG). Saat JOG, penahan tidak boleh bekerja, kalau tidak motor ikut tertahan.',
      petunjuk: ['Jalur penahan lewat NC tombol JOG: S2 13 → S3 21, S3 22 → K1 13.', 'Jalur JOG: S2 13 → S3 13, S3 14 → K1 A1.'],
      bagian: [P3, F1, F2, XN, K1, M1, 'S1 tombolNC 740 160 label=STOP; S2 tombolNO 830 160 label=RUN; S3 tombol2 920 160 label=JOG'].join('; '),
      awal: j(DAYA_K1, K1_M1, NPE, 'PLN.L1-F2.1 F2.2-S1.11 S1.12-S2.13 S2.14-K1.A1 K1.A2-XN.2 K1.14-K1.A1'),
      solusi: j(DAYA_K1, K1_M1, NPE, 'PLN.L1-F2.1 F2.2-S1.11 S1.12-S2.13 S2.14-K1.A1 K1.A2-XN.2 K1.14-K1.A1 S2.13-S3.21 S3.22-K1.13 S2.13-S3.13 S3.14-K1.A1'),
      uji: [
        { klik: 'S2', tunggu: 2 },
        { harap: [{ motor: 'M1', jalan: true }], pesan: 'RUN harus menjalankan motor dan tertahan.' },
        { klik: 'S1', tunggu: 3 },
        { harap: [{ motor: 'M1', jalan: false }], pesan: 'STOP harus menghentikan motor.' },
        { tekan: 'S3', tunggu: 1.5 },
        { harap: [{ motor: 'M1', jalan: true }], pesan: 'Selama JOG ditahan motor harus berputar.' },
        { lepas: 'S3', tunggu: 3 },
        { harap: [{ motor: 'M1', jalan: false }], pesan: 'Setelah JOG dilepas motor harus berhenti (tidak boleh tertahan).' }
      ],
      penjelasan: 'Saat JOG ditekan, kontak NC-nya membuka jalur penahan sebelum kontak NO menutup. Saat dilepas, NO membuka lebih dulu sehingga kontaktor jatuh sebelum NC menutup kembali.'
    },
    {
      id: 'berurutan', level: 2, judul: 'Start berurutan: dua konveyor',
      tujuan: 'Rangkai kendali K2 (konveyor 2) sehingga hanya bisa jalan bila K1 (konveyor 1) sudah jalan. STOP S1 menghentikan keduanya.',
      konteks: 'Pada lini konveyor, konveyor hilir harus jalan lebih dulu agar material tidak menumpuk. Kontak bantu NO 43-44 K1 dipakai sebagai syarat (interlock urutan) untuk K2.',
      petunjuk: ['Dari S1 12 → K1 43, K1 44 → S3 11 (STOP konveyor 2).', 'S3 12 → S4 13, S4 14 → K2 A1, K2 A2 → XN.', 'Penahan K2: S4 13 → K2 13, K2 14 → K2 A1.'],
      bagian: [P3, F1, F2, XN, K1, 'K2 kontaktor 250 290', M1, 'M2 motor3 330 650 in=11 kw=5.5', 'S1 tombolNC 740 160 label=STOP; S2 tombolNO 830 160 label=START 1; S3 tombolNC 920 160 label=STOP 2; S4 tombolNO 1010 160 label=START 2'].join('; '),
      awal: j(DAYA_K1, K1_M1, 'F1.2-K2.1 F1.4-K2.3 F1.6-K2.5 K2.2-M2.U K2.4-M2.V K2.6-M2.W', NPE, 'PLN.PE-M2.PE', DOL_KENDALI),
      solusi: j(DAYA_K1, K1_M1, 'F1.2-K2.1 F1.4-K2.3 F1.6-K2.5 K2.2-M2.U K2.4-M2.V K2.6-M2.W', NPE, 'PLN.PE-M2.PE', DOL_KENDALI, 'S1.12-K1.43 K1.44-S3.11 S3.12-S4.13 S4.14-K2.A1 K2.A2-XN.3 S4.13-K2.13 K2.14-K2.A1'),
      uji: [
        { klik: 'S4', tunggu: 2 },
        { harap: [{ motor: 'M2', jalan: false }], pesan: 'Konveyor 2 tidak boleh jalan sebelum konveyor 1 jalan.' },
        { klik: 'S2', tunggu: 2 },
        { harap: [{ motor: 'M1', jalan: true }, { motor: 'M2', jalan: false }], pesan: 'START 1 menjalankan konveyor 1 saja.' },
        { klik: 'S4', tunggu: 2 },
        { harap: [{ motor: 'M1', jalan: true }, { motor: 'M2', jalan: true }, { trip: false }], pesan: 'Setelah konveyor 1 jalan, START 2 harus menjalankan konveyor 2.' },
        { klik: 'S3', tunggu: 3 },
        { harap: [{ motor: 'M1', jalan: true }, { motor: 'M2', jalan: false }], pesan: 'STOP 2 hanya menghentikan konveyor 2.' },
        { klik: 'S4', tunggu: 2 },
        { klik: 'S1', tunggu: 3 },
        { harap: [{ motor: 'M1', jalan: false }, { motor: 'M2', jalan: false }], pesan: 'STOP 1 harus menghentikan kedua konveyor.' }
      ],
      penjelasan: 'Kontak 43-44 K1 hanya tertutup saat K1 menarik, jadi K2 tidak punya jalur sebelum K1 jalan. Saat K1 berhenti, kontak itu membuka dan K2 ikut jatuh.'
    },
    {
      id: 'timer-stop', level: 2, judul: 'Berhenti otomatis dengan timer',
      tujuan: 'Pasang timer tunda-hidup KT1 (5 detik): START menjalankan motor, lalu motor berhenti sendiri setelah 5 detik.',
      konteks: 'Pompa pembilas, blower pengering, atau pengaduk sering cukup jalan beberapa saat. Timer tunda-hidup mulai menghitung saat kumparannya mendapat tegangan, lalu membalik kontaknya: 15-16 membuka, 15-18 menutup.',
      petunjuk: ['Kumparan KT1 paralel dengan kumparan K1: K1 A1 → KT1 A1, KT1 A2 → XN.', 'Kontak NC 15-16 KT1 seri di jalur setelah STOP: S1 12 → KT1 15, KT1 16 → S2 13.'],
      bagian: [P3, F1, F2, XN, K1, M1, TOMBOL, 'KT1 timer 940 280 t=5'].join('; '),
      awal: j(DAYA_K1, K1_M1, NPE),
      solusi: j(DAYA_K1, K1_M1, NPE, 'PLN.L1-F2.1 F2.2-S1.11 S1.12-KT1.15 KT1.16-S2.13 S2.14-K1.A1 S2.13-K1.13 K1.14-K1.A1 K1.A2-XN.2 K1.A1-KT1.A1 KT1.A2-XN.3'),
      uji: [
        { klik: 'S2', tunggu: 2 },
        { harap: [{ motor: 'M1', jalan: true }], pesan: 'START harus menjalankan motor.' },
        { tunggu: 5 },
        { harap: [{ motor: 'M1', jalan: false }], pesan: 'Sekitar 5 detik setelah START, motor harus berhenti sendiri.' },
        { klik: 'S2', tunggu: 2 },
        { klik: 'S1', tunggu: 3 },
        { harap: [{ motor: 'M1', jalan: false }], pesan: 'STOP harus tetap bisa menghentikan motor kapan saja.' }
      ],
      penjelasan: 'Saat waktu habis, NC 15-16 membuka dan memutus penahan K1. K1 jatuh, kumparan timer ikut padam dan timer kembali ke awal, siap untuk START berikutnya.'
    },

    /* ===================== LEVEL 3 ===================== */
    {
      id: 'dol-ol', level: 3, judul: 'DOL dengan relai beban lebih',
      tujuan: 'Pasang relai beban lebih F3 di antara K1 dan motor, sisipkan kontak NC 95-96 di rangkaian kendali, lalu setel arusnya sesuai pelat nama motor (In 11 A).',
      konteks: 'MCB melindungi kabel dari hubung singkat. Relai beban lebih (TOR) melindungi motor dari arus lebih yang berlangsung lama, misalnya pompa macet atau tegangan kurang. Untuk starter DOL, setelannya sama dengan arus nominal motor.',
      petunjuk: ['K1 2, 4, 6 → F3 1, 3, 5. F3 2, 4, 6 → U, V, W.', 'Ganti kabel F2 → S1 11 dengan F2 → F3 95 dan F3 96 → S1 11.', 'Klik F3 lalu ubah setelan arus di panel Properti.'],
      bagian: [P3, F1, F2, XN, K1, 'F3 ol 57 480 ir=6', M1, TOMBOL].join('; '),
      awal: j(DAYA_K1, NPE, DOL_KENDALI),
      solusi: j(DAYA_K1, K1_OL_M1, NPE, DOL_KENDALI_OL),
      ubah: [['F3', 'ir', 11]],
      uji: [
        { harap: [{ setelan: ['F3', 'ir'], min: 10.5, maks: 12 }], pesan: 'Setelan relai beban lebih harus sama dengan arus nominal motor di pelat nama: 11 A.' }
      ].concat(UJI_DOL, [
        { tunggu: 20 },
        { harap: [{ motor: 'M1', jalan: true }, { trip: false }], pesan: 'Motor beban normal tidak boleh membuat relai trip.' },
        { paksaTrip: 'F3', tunggu: 2 },
        { harap: [{ motor: 'M1', jalan: false }], pesan: 'Saat relai beban lebih trip, kontak 95-96 harus memutus kumparan K1.' }
      ]),
      penjelasan: 'Relai beban lebih tidak memutus arus motor sendiri. Ia membuka kontak 95-96 di rangkaian kendali, lalu kontaktor yang memutus motor. Karena itu kontak 95-96 wajib seri dengan kumparan.'
    },
    {
      id: 'lampu-panel', level: 3, judul: 'Panel DOL dengan lampu JALAN, BERHENTI, TRIP',
      tujuan: 'Tambahkan lampu indikator: H1 hijau menyala saat motor jalan (K1 43-44), H2 merah saat berhenti (K1 21-22), H3 kuning saat relai beban lebih trip (F3 97-98).',
      konteks: 'Operator perlu melihat keadaan motor dari depan panel. Warna lampu mengikuti spesifikasi panel: di panel ini hijau berarti jalan. Kontak bantu NC kontaktor dipakai untuk lampu berhenti.',
      petunjuk: ['Ambil fasa kendali dari F2 2.', 'F2 2 → K1 43, K1 44 → H1 X1. F2 2 → K1 21, K1 22 → H2 X1. F2 2 → F3 97, F3 98 → H3 X1.', 'X2 semua lampu → rel netral XN.'],
      bagian: [P3, F1, F2, XN, K1, OL, M1, TOMBOL, 'H1 pilot 940 300 warna=hijau label=JALAN; H2 pilot 1010 300 warna=merah label=BERHENTI; H3 pilot 1080 300 warna=kuning label=TRIP'].join('; '),
      awal: j(DAYA_K1, K1_OL_M1, NPE, DOL_KENDALI_OL),
      solusi: j(DAYA_K1, K1_OL_M1, NPE, DOL_KENDALI_OL, 'F2.2-K1.43 K1.44-H1.X1 H1.X2-XN.3 F2.2-K1.21 K1.22-H2.X1 H2.X2-XN.4 F2.2-F3.97 F3.98-H3.X1 H3.X2-XN.5'),
      uji: [
        { harap: [{ lampu: 'H2', nyala: true }, { lampu: 'H1', nyala: false }, { lampu: 'H3', nyala: false }], pesan: 'Saat motor berhenti, hanya lampu BERHENTI (H2) yang menyala.' },
        { klik: 'S2', tunggu: 2 },
        { harap: [{ lampu: 'H1', nyala: true }, { lampu: 'H2', nyala: false }], pesan: 'Saat motor jalan, lampu JALAN (H1) menyala dan BERHENTI padam.' },
        { paksaTrip: 'F3', tunggu: 2 },
        { harap: [{ lampu: 'H3', nyala: true }, { motor: 'M1', jalan: false }, { lampu: 'H1', nyala: false }], pesan: 'Saat relai trip, lampu TRIP (H3) menyala dan motor berhenti.' }
      ],
      penjelasan: 'Satu kontaktor memberi dua informasi lewat kontak bantunya: NO untuk jalan, NC untuk berhenti. Lampu trip mengambil kontak NO 97-98 relai beban lebih, yang menutup tepat saat 95-96 membuka.'
    },
    {
      id: 'bintang-segitiga', level: 3, judul: 'Starter bintang-segitiga (rangkaian daya)',
      tujuan: 'Rangkai daya starter bintang-segitiga untuk motor 6 terminal M1. Kendali dua tombol sudah terpasang: START jalan bintang, SEGITIGA pindah ke segitiga.',
      konteks: 'Start bintang menurunkan tegangan tiap belitan dari 400 V ke 230 V, sehingga arus start tinggal sepertiganya. Ini penting bila trafo atau genset kecil, misalnya di pabrik es atau penggilingan padi. Motor harus bertanda 400 V Δ.',
      petunjuk: ['K1 (utama): F1 → K1 → U1, V1, W1.', 'K3 (segitiga): K1 2 → K3 1 → K3 2 → W2. K1 4 → K3 3 → K3 4 → U2. K1 6 → K3 5 → K3 6 → V2.', 'K2 (bintang): U2 → K2 1, V2 → K2 3, W2 → K2 5. Jembatani K2 2, 4, 6 jadi titik bintang.'],
      bagian: [SD_BAGIAN, 'S1 tombolNC 740 160 label=STOP; S2 tombolNO 830 160 label=START; S3 tombol2 920 160 label=SEGITIGA'].join('; '),
      awal: 'PLN.N-XN.1 PLN.L1-F2.1 F2.2-S1.11 S1.12-S2.13 S2.14-K1.A1 S1.12-K1.13 K1.14-K1.A1 K1.A2-XN.2 K1.A1-S3.21 S3.22-K3.21 K3.22-K2.A1 K2.A2-XN.3 K1.A1-S3.13 S3.14-K2.21 K2.22-K3.A1 K1.A1-K3.13 K3.14-S3.14 K3.A2-XN.4',
      solusi: j(SD_DAYA, 'PLN.L1-F2.1 F2.2-S1.11 S1.12-S2.13 S2.14-K1.A1 S1.12-K1.13 K1.14-K1.A1 K1.A2-XN.2 K1.A1-S3.21 S3.22-K3.21 K3.22-K2.A1 K2.A2-XN.3 K1.A1-S3.13 S3.14-K2.21 K2.22-K3.A1 K1.A1-K3.13 K3.14-S3.14 K3.A2-XN.4'),
      uji: [
        { klik: 'S2', tunggu: 3 },
        { harap: [{ motor: 'M1', jalan: true, arah: 'maju', hubung: 'bintang' }, { trip: false }], pesan: 'Setelah START, motor harus jalan maju dalam hubungan bintang (tiap belitan ±230 V).' },
        { klik: 'S3', tunggu: 2 },
        { harap: [{ motor: 'M1', jalan: true, arah: 'maju', hubung: 'segitiga' }, { trip: false }], pesan: 'Setelah SEGITIGA ditekan, motor harus pindah ke hubungan segitiga (tiap belitan ±400 V) dengan arah sama.' },
        { klik: 'S1', tunggu: 3 },
        { harap: [{ motor: 'M1', jalan: false }], pesan: 'STOP harus menghentikan motor.' }
      ],
      penjelasan: 'Dalam segitiga, ujung akhir satu belitan bertemu ujung awal belitan berikutnya (U1–W2, V1–U2, W1–V2). Bila K2 dan K3 menutup bersamaan, ketiga fasa terhubung singkat lewat titik bintang. Karena itu kendali memakai interlock NC timbal balik.'
    },
    {
      id: 'maju-mundur', level: 3, judul: 'Starter maju-mundur',
      tujuan: 'Lengkapi starter pembalik putaran: sambungkan keluaran K2 dengan dua fasa ditukar, lalu rangkai kendali MAJU/MUNDUR dengan interlock NC timbal balik.',
      konteks: 'Pintu geser, hoist, dan mesin bor butuh dua arah putaran. Menukar dua fasa membalik arah. Interlock memastikan K1 dan K2 tidak pernah menutup bersamaan, karena itu sama dengan menghubungsingkatkan dua fasa.',
      petunjuk: ['K2 2 → W, K2 4 → V, K2 6 → U (L1 dan L3 tertukar).', 'Jalur MAJU melewati NC 21-22 milik K2. Jalur MUNDUR melewati NC 21-22 milik K1.', 'Masing-masing punya penahan 13-14 sendiri.'],
      bagian: MR_BAGIAN,
      awal: j(MR_DAYA, NPE),
      solusi: j(MR_DAYA, MR_K2_M1, NPE, MR_KENDALI),
      uji: UJI_MR,
      penjelasan: 'Interlock listrik: NC K2 di jalur K1 dan NC K1 di jalur K2. Saat satu kontaktor menarik, kontak NC-nya membuka jalur kontaktor lawan. Untuk membalik, operator harus STOP dulu, yang juga memberi waktu motor melambat.'
    },
    {
      id: 'bintang-segitiga-otomatis', level: 3, judul: 'Bintang-segitiga otomatis dengan timer dan relai beban lebih',
      tujuan: 'Rangkai kendali otomatis: START menjalankan bintang, timer KT1 (5 detik) memindahkan ke segitiga. Setel relai beban lebih F3 sesuai posisinya di rangkaian belitan.',
      konteks: 'Rangkaian daya sudah terpasang, dengan F3 di antara K1 dan U1-V1-W1. Di posisi ini F3 mengukur arus belitan, bukan arus saluran. Dalam segitiga arus belitan = arus saluran ÷ √3 ≈ 0,58 × In.',
      petunjuk: ['Kumparan KT1 paralel dengan K1.', 'K1 A1 → KT1 15. KT1 16 (NC) → interlock K3 21-22 → kumparan K2 (bintang).', 'KT1 18 (NO) → interlock K2 21-22 → kumparan K3 (segitiga).', 'Setel F3 ke 0,58 × 11 A ≈ 6,4 A.'],
      bagian: [SD_BAGIAN, 'F3 ol 57 480 ir=11', 'S1 tombolNC 740 160 label=STOP; S2 tombolNO 830 160 label=START', 'KT1 timer 940 280 t=5'].join('; '),
      awal: SD_DAYA_OL,
      solusi: j(SD_DAYA_OL, 'PLN.L1-F2.1 F2.2-F3.95 F3.96-S1.11 S1.12-S2.13 S2.14-K1.A1 S1.12-K1.13 K1.14-K1.A1 K1.A2-XN.2 K1.A1-KT1.A1 KT1.A2-XN.3 K1.A1-KT1.15 KT1.16-K3.21 K3.22-K2.A1 K2.A2-XN.4 KT1.18-K2.21 K2.22-K3.A1 K3.A2-XN.5'),
      ubah: [['F3', 'ir', 6.4]],
      uji: [
        { harap: [{ setelan: ['F3', 'ir'], min: 6.0, maks: 6.9 }], pesan: 'F3 ada di rangkaian belitan, jadi setelannya 0,58 × 11 A ≈ 6,4 A, bukan 11 A.' },
        { klik: 'S2', tunggu: 2 },
        { harap: [{ motor: 'M1', hubung: 'bintang' }, { kontaktor: 'K2', tarik: true }, { kontaktor: 'K3', tarik: false }], pesan: 'Setelah START motor harus start dalam hubungan bintang.' },
        { tunggu: 5 },
        { harap: [{ motor: 'M1', jalan: true, arah: 'maju', hubung: 'segitiga' }, { kontaktor: 'K2', tarik: false }, { trip: false }], pesan: 'Setelah waktu timer habis, motor harus pindah ke segitiga.' },
        { tunggu: 30 },
        { harap: [{ motor: 'M1', jalan: true }, { trip: false }], pesan: 'Pada beban normal relai beban lebih tidak boleh trip.' },
        { klik: 'S1', tunggu: 3 },
        { harap: [{ motor: 'M1', jalan: false }], pesan: 'STOP harus menghentikan motor.' },
        { tunggu: 1 },
        { harap: [{ kontaktor: 'K3', tarik: false }, { kontaktor: 'K2', tarik: false }], pesan: 'Setelah STOP semua kontaktor harus jatuh.' }
      ],
      penjelasan: 'Timer memegang kontak bersama 15: sebelum waktu habis 15-16 memberi tegangan ke K2, sesudahnya 15-18 ke K3. Interlock NC timbal balik tetap dipasang karena kontak timer membalik dalam waktu yang sangat singkat dan kontaktor butuh waktu untuk membuka.'
    },

    /* ===================== LEVEL 4 ===================== */
    {
      id: 'pompa-pelampung', level: 4, judul: 'Pompa air tandon dengan saklar pelampung',
      tujuan: 'Rangkai kendali pompa pengisi tandon: saat saklar pilih S1 di posisi 1 (OTOMATIS), pompa jalan bila air rendah dan berhenti bila tandon penuh. H1 menyala saat pompa jalan.',
      konteks: 'Gedung dan pabrik mengisi tandon atas dari ground tank dengan pompa transfer. Saklar pelampung menutup kontak C–NC saat air turun di bawah batas bawah dan membukanya saat air mencapai batas atas, jadi pompa tidak hidup-mati terus.',
      petunjuk: ['F2 → F3 95, F3 96 → S1 13, S1 14 → B1 C, B1 NC → K1 A1, K1 A2 → XN.', 'Lampu: F2 2 → K1 43, K1 44 → H1 X1, H1 X2 → XN.', 'Saat simulasi, aktifkan "Pemakaian air" untuk melihat pompa hidup lagi.'],
      bagian: [P3, F1, F2, XN, K1, OL, 'M1 motor3 70 650 in=11 kw=5.5 pompa=true', 'S1 selektor2 740 160 label=OTOMATIS', 'B1 pelampung 900 140 level=15', 'H1 pilot 1040 300 warna=hijau label=POMPA'].join('; '),
      awal: j(DAYA_K1, K1_OL_M1, NPE),
      solusi: j(DAYA_K1, K1_OL_M1, NPE, 'PLN.L1-F2.1 F2.2-F3.95 F3.96-S1.13 S1.14-B1.C B1.NC-K1.A1 K1.A2-XN.2 F2.2-K1.43 K1.44-H1.X1 H1.X2-XN.3'),
      uji: [
        { tunggu: 1 },
        { harap: [{ motor: 'M1', jalan: false }], pesan: 'Di posisi 0 pompa tidak boleh jalan.' },
        { posisi: ['S1', 1], tunggu: 2 },
        { harap: [{ motor: 'M1', jalan: true }, { lampu: 'H1', nyala: true }], pesan: 'Di posisi OTOMATIS dan air rendah, pompa harus jalan dan H1 menyala.' },
        { tunggu: 14 },
        { harap: [{ motor: 'M1', jalan: false }, { level: 'B1', min: 85 }], pesan: 'Saat tandon penuh, pelampung harus menghentikan pompa.' },
        { pakaiAir: true, tunggu: 25 },
        { harap: [{ motor: 'M1', jalan: true }], pesan: 'Setelah air terpakai sampai batas bawah, pompa harus jalan lagi.' },
        { posisi: ['S1', 0], tunggu: 3 },
        { harap: [{ motor: 'M1', jalan: false }], pesan: 'Posisi 0 harus menghentikan pompa.' }
      ],
      penjelasan: 'Selisih batas bawah dan atas pelampung (histeresis) membuat pompa bekerja dalam siklus panjang. Pompa yang hidup-mati setiap beberapa detik cepat merusak kontaktor dan memanaskan motor.'
    },
    {
      id: 'ats-genset', level: 4, judul: 'Pindah sumber PLN–genset berinterlock',
      tujuan: 'Sambungkan beban M1 ke K1 (PLN) dan K2 (genset), lalu rangkai kendali dengan saklar pilih S1: posisi I = PLN, II = genset. K1 dan K2 harus saling mengunci.',
      konteks: 'Rumah sakit, menara BTS, dan pabrik memakai genset saat PLN padam. PLN dan genset tidak sinkron, jadi menutup K1 dan K2 bersamaan sama dengan menghubungsingkatkan dua sumber. Kendali K2 diambil dari genset (F5) agar tetap bekerja saat PLN padam.',
      petunjuk: ['K1 dan K2 keduanya ke U, V, W dengan urutan fasa sama.', 'F2 (PLN) → S1 13, S1 14 → K2 21, K2 22 → K1 A1.', 'F5 (genset) → S1 23, S1 24 → K1 21, K1 22 → K2 A1.', 'Uji juga kasus K2 lengket: interlock harus mencegah K1 menutup.'],
      bagian: [P3, 'G1 genset 330 20', F1, 'F4 mcb3 340 130 rating=16 kurva=C', 'F2 mcb1 640 20 rating=6 kurva=C', 'F5 mcb1 700 20 rating=6 kurva=C', XN, K1, 'K2 kontaktor 330 290', 'M1 motor3 180 650 in=11 kw=5.5', 'S1 selektor3 800 160 label=PLN/GENSET'].join('; '),
      awal: 'PLN.L1-F1.1 PLN.L2-F1.3 PLN.L3-F1.5 F1.2-K1.1 F1.4-K1.3 F1.6-K1.5 G1.L1-F4.1 G1.L2-F4.3 G1.L3-F4.5 F4.2-K2.1 F4.4-K2.3 F4.6-K2.5 PLN.N-XN.1 G1.N-XN.6 PLN.PE-M1.PE',
      solusi: 'PLN.L1-F1.1 PLN.L2-F1.3 PLN.L3-F1.5 F1.2-K1.1 F1.4-K1.3 F1.6-K1.5 G1.L1-F4.1 G1.L2-F4.3 G1.L3-F4.5 F4.2-K2.1 F4.4-K2.3 F4.6-K2.5 PLN.N-XN.1 G1.N-XN.6 PLN.PE-M1.PE K1.2-M1.U K1.4-M1.V K1.6-M1.W K2.2-M1.U K2.4-M1.V K2.6-M1.W PLN.L1-F2.1 F2.2-S1.13 S1.14-K2.21 K2.22-K1.A1 K1.A2-XN.2 G1.L1-F5.1 F5.2-S1.23 S1.24-K1.21 K1.22-K2.A1 K2.A2-XN.3',
      uji: [
        { posisi: ['S1', 0], tunggu: 2 },
        { harap: [{ kontaktor: 'K1', tarik: true }, { motor: 'M1', jalan: true, arah: 'maju' }], pesan: 'Posisi I: beban harus mendapat listrik dari PLN lewat K1.' },
        { padam: ['PLN', true], tunggu: 3 },
        { harap: [{ motor: 'M1', jalan: false }, { kontaktor: 'K1', tarik: false }], pesan: 'Saat PLN padam, K1 harus jatuh.' },
        { genset: ['G1', true], tunggu: 1 },
        { posisi: ['S1', 2], tunggu: 2 },
        { harap: [{ kontaktor: 'K2', tarik: true }, { motor: 'M1', jalan: true, arah: 'maju' }, { trip: false }], pesan: 'Posisi II: beban harus jalan dari genset lewat K2, dengan arah putaran yang sama.' },
        { padam: ['PLN', false], tunggu: 2 },
        { harap: [{ kontaktor: 'K1', tarik: false }, { trip: false }], pesan: 'PLN kembali saat posisi II: K1 tidak boleh ikut menutup.' },
        { posisi: ['S1', 0], tunggu: 2 },
        { harap: [{ kontaktor: 'K1', tarik: true }, { kontaktor: 'K2', tarik: false }, { trip: false }], pesan: 'Kembali ke posisi I: K2 lepas, K1 menutup, tanpa trip.' },
        { posisi: ['S1', 1], tunggu: 1 },
        { lengket: ['K2', true] },
        { posisi: ['S1', 0], tunggu: 2 },
        { harap: [{ kontaktor: 'K1', tarik: false }, { trip: false }], pesan: 'Bila kontak utama K2 lengket, interlock NC K2 harus mencegah K1 menutup. Pasang NC 21-22 K2 di jalur kumparan K1.' }
      ],
      penjelasan: 'Saklar pilih saja tidak cukup: kontak kontaktor bisa lengket (las) karena arus start besar. Kontak bantu NC yang terhubung mekanis dengan kontak utama tetap terbuka saat kontak utama lengket, sehingga interlock listrik mencegah dua sumber bertemu.'
    },
    {
      id: 'dol-rpf', level: 4, judul: 'DOL dengan relai pengaman fasa',
      tujuan: 'Pasang relai pengaman fasa A1: sambungkan L1, L2, L3-nya ke keluaran F1, lalu sisipkan kontak 11-14 di rangkaian kendali sehingga K1 jatuh begitu satu fasa hilang.',
      konteks: 'Di jaringan distribusi, satu fasa bisa hilang karena sekring FCO putus atau sambungan longgar. Motor yang tetap jalan dengan dua fasa menarik arus besar dan panas. Relai pengaman fasa memutus dalam sepersekian detik, jauh sebelum relai beban lebih bereaksi.',
      petunjuk: ['F1 2, 4, 6 → A1 L1, L2, L3.', 'Ganti kabel F3 96 → S1 11 dengan F3 96 → A1 11 dan A1 14 → S1 11.'],
      bagian: [P3, F1, F2, XN, K1, OL, M1, TOMBOL, 'A1 rpf 330 140'].join('; '),
      awal: j(DAYA_K1, K1_OL_M1, NPE, DOL_KENDALI_OL),
      solusi: j(DAYA_K1, K1_OL_M1, NPE, 'PLN.L1-F2.1 F2.2-F3.95 F3.96-A1.11 A1.14-S1.11 S1.12-S2.13 S2.14-K1.A1 S2.13-K1.13 K1.14-K1.A1 K1.A2-XN.2 F1.2-A1.L1 F1.4-A1.L2 F1.6-A1.L3'),
      uji: [
        { klik: 'S2', tunggu: 2 },
        { harap: [{ motor: 'M1', jalan: true }], pesan: 'Dengan tiga fasa normal, START harus menjalankan motor.' },
        { hilang: ['PLN', 'L3'], tunggu: 0.6 },
        { harap: [{ kontaktor: 'K1', tarik: false }], pesan: 'Saat fasa L3 hilang, relai pengaman fasa harus segera menjatuhkan K1.' },
        { hilang: ['PLN', null], tunggu: 2 },
        { harap: [{ motor: 'M1', jalan: false }], pesan: 'Saat fasa kembali, motor tidak boleh jalan sendiri.' },
        { klik: 'S2', tunggu: 2 },
        { harap: [{ motor: 'M1', jalan: true }, { trip: false }], pesan: 'Setelah fasa normal, START harus menjalankan motor lagi.' }
      ],
      penjelasan: 'Kontak 11-14 hanya tertutup bila ketiga tegangan antar-fasa normal dan urutannya benar. Relai ini juga mencegah motor berputar terbalik bila urutan fasa tertukar setelah perbaikan jaringan.'
    },

    /* ===================== LEVEL 5 ===================== */
    {
      id: 'gangguan-putus', level: 5, judul: 'Gangguan: motor tidak mau start',
      tujuan: 'Panel DOL ini tidak mau start. Cari penyebabnya dengan multimeter, perbaiki, lalu buktikan motor bisa START dan STOP.',
      konteks: 'Laporan operator: "Tombol START ditekan, tidak ada bunyi kontaktor." Semua kabel terlihat terpasang. Teknisi mengukur tegangan titik demi titik dari MCB kendali ke kumparan.',
      petunjuk: ['Jalankan simulasi, pilih Multimeter, ukur antara rel netral dan tiap titik di jalur kendali.', 'Titik yang masih 230 V lalu titik berikutnya 0 V: gangguannya di antara keduanya.', 'Klik kabel yang rusak lalu pilih Ganti kabel.'],
      bagian: [P3, F1, F2, XN, K1, OL, M1, TOMBOL].join('; '),
      awal: j(DAYA_K1, K1_OL_M1, NPE, 'PLN.L1-F2.1 F2.2-F3.95 F3.96-S1.11 !S1.12-S2.13 S2.14-K1.A1 S2.13-K1.13 K1.14-K1.A1 K1.A2-XN.2'),
      solusi: j(DAYA_K1, K1_OL_M1, NPE, DOL_KENDALI_OL),
      gangguan: true,
      uji: UJI_DOL,
      penjelasan: 'Kabel yang putus di dalam isolasinya tidak terlihat. Metode mengukur tegangan bertahap dari sumber ke beban menemukan titik putus tanpa membongkar seluruh panel. Saat panel padam, uji kontinuitas (Ω) memberi hasil yang sama.'
    },
    {
      id: 'gangguan-getar', level: 5, judul: 'Gangguan: kontaktor bergetar saat START',
      tujuan: 'Saat START ditekan, kontaktor bergetar keras dan motor tidak jalan. Temukan kesalahan pengawatan dan perbaiki.',
      konteks: 'Kontaktor yang bergetar (chattering) cepat merusak kontaknya dan bisa membakar kumparan. Penyebab umumnya: tegangan kendali drop, atau kumparan memutus dirinya sendiri lewat kontak yang salah.',
      petunjuk: ['Perhatikan kontak bantu mana yang dipakai sebagai penahan.', 'Penahan harus memakai kontak NO (13-14), bukan NC (21-22).'],
      bagian: [P3, F1, F2, XN, K1, OL, M1, TOMBOL].join('; '),
      awal: j(DAYA_K1, K1_OL_M1, NPE, 'PLN.L1-F2.1 F2.2-F3.95 F3.96-S1.11 S1.12-S2.13 S2.14-K1.A1 S2.13-K1.21 K1.22-K1.A1 K1.A2-XN.2'),
      solusi: j(DAYA_K1, K1_OL_M1, NPE, DOL_KENDALI_OL),
      gangguan: true,
      uji: UJI_DOL,
      penjelasan: 'Dengan NC 21-22 sebagai penahan, kumparan mendapat tegangan lewat kontak yang justru membuka saat kumparan menarik. Kontaktor menarik, memutus dirinya, jatuh, lalu menarik lagi, berulang-ulang.'
    },
    {
      id: 'gangguan-interlock', level: 5, judul: 'Gangguan: MCB trip saat membalik putaran',
      tujuan: 'Pada starter maju-mundur ini, F1 trip setiap kali MUNDUR ditekan saat motor masih maju. Temukan dan hilangkan penyebabnya.',
      konteks: 'Kadang seseorang memasang kabel jumper untuk "sementara" melompati kontak yang dianggap bermasalah, lalu lupa melepasnya. Akibatnya pengaman kehilangan fungsinya.',
      petunjuk: ['Uji dengan urutan: MAJU, lalu MUNDUR tanpa STOP.', 'Periksa kontak NC 21-22 di jalur kedua kumparan. Apakah ada kabel yang menyambung langsung kedua terminalnya?'],
      bagian: MR_BAGIAN,
      awal: j(MR_DAYA, MR_K2_M1, NPE, MR_KENDALI, 'K1.21-K1.22'),
      solusi: j(MR_DAYA, MR_K2_M1, NPE, MR_KENDALI),
      gangguan: true,
      uji: UJI_MR,
      penjelasan: 'Jumper di NC 21-22 K1 membuat K2 bisa menarik saat K1 masih menutup. Fasa L1 dan L3 bertemu lewat kontak utama, F1 trip karena hubung singkat. Interlock tidak boleh dilompati, juga untuk sementara.'
    }
  ];

  const LEVEL = [
    { no: 1, judul: 'Dasar instalasi', ringkas: 'Fasa dan netral, saklar, MCB, saklar tukar.' },
    { no: 2, judul: 'Kendali dengan kontaktor', ringkas: 'Jog, penahan, DOL, banyak stasiun, urutan, timer.' },
    { no: 3, judul: 'Motor tiga fasa', ringkas: 'Relai beban lebih, lampu panel, bintang-segitiga, maju-mundur.' },
    { no: 4, judul: 'Panel khas Indonesia', ringkas: 'Pompa tandon, PLN–genset, relai pengaman fasa.' },
    { no: 5, judul: 'Mencari gangguan', ringkas: 'Multimeter, kabel putus, penahan salah, interlock dilompati.' }
  ];

  // Kuis per level: lulus bila minimal 4 dari 5 benar.
  const KUIS = {
    1: [
      { t: 'Saklar tunggal lampu harus memutus penghantar apa?', p: ['Netral', 'Fasa', 'PE', 'Boleh yang mana saja'], b: 1, x: 'Saklar di fasa membuat fiting lampu bebas tegangan saat saklar OFF.' },
      { t: 'Menurut PUIL 2011, warna penghantar netral adalah…', p: ['Hitam', 'Coklat', 'Biru', 'Hijau-kuning'], b: 2, x: 'Netral biru, PE hijau-kuning, fasa L1 coklat, L2 hitam, L3 abu-abu.' },
      { t: 'Lampu tidak menyala walau saklar ON. Multimeter antara X1 dan N terbaca 230 V, antara X2 dan N 230 V. Kemungkinan penyebabnya?', p: ['Fasa tidak sampai', 'Netral putus antara lampu dan sumber', 'MCB trip', 'Saklar rusak terbuka'], b: 1, x: 'Kedua terminal lampu bertegangan fasa: arus tidak punya jalan pulang, jadi netralnya putus.' },
      { t: 'Untuk menyalakan satu lampu dari tiga tempat, selain dua saklar tukar dibutuhkan…', p: ['Saklar seri', 'Saklar silang', 'Saklar tunggal', 'Kontaktor'], b: 1, x: 'Saklar silang dipasang di antara dua saklar tukar untuk setiap titik tambahan.' },
      { t: 'MCB harus dipasang di mana pada sirkit penerangan?', p: ['Di netral setelah lampu', 'Di fasa sebelum saklar dan beban', 'Di PE', 'Setelah lampu di fasa'], b: 1, x: 'Pengaman di awal sirkit memutus seluruh penghantar fasa di hilirnya.' }
    ],
    2: [
      { t: 'Mengapa tombol STOP memakai kontak NC?', p: ['Lebih murah', 'Kabel putus pun menghentikan motor (fail-safe)', 'Agar motor start lebih cepat', 'Karena standar warna merah'], b: 1, x: 'Rangkaian kendali yang putus harus berakhir pada keadaan aman: motor berhenti.' },
      { t: 'Motor hanya jalan selama START ditekan. Apa yang kurang?', p: ['Relai beban lebih', 'Kontak penahan 13-14 paralel dengan START', 'Tombol STOP kedua', 'Timer'], b: 1, x: 'Tanpa penahan, kumparan kehilangan tegangan begitu START dilepas.' },
      { t: 'Untuk START dari dua tempat, tombol START dipasang…', p: ['Seri', 'Paralel', 'Seri dengan STOP', 'Di sisi netral'], b: 1, x: 'START paralel (ATAU), STOP seri (DAN).' },
      { t: 'Setelah PLN padam lalu menyala, motor DOL dengan penahan akan…', p: ['Jalan sendiri', 'Tetap berhenti sampai START ditekan', 'Jalan terbalik', 'Membuat MCB trip'], b: 1, x: 'Kontaktor jatuh saat padam dan penahannya membuka. Ini perlindungan dari start tak terduga.' },
      { t: 'Kontak timer tunda-hidup 15-16 setelah waktu habis menjadi…', p: ['Tertutup', 'Terbuka', 'Bergantian', 'Tidak berubah'], b: 1, x: '15-16 adalah NC tertunda: membuka saat waktu habis. 15-18 NO tertunda: menutup.' }
    ],
    3: [
      { t: 'Relai beban lebih pada starter DOL disetel ke…', p: ['Arus start motor', 'Arus nominal di pelat nama', 'Rating MCB', 'Dua kali arus nominal'], b: 1, x: 'Setelan = arus beban penuh motor. Relai kelas 10 tahan arus start normal.' },
      { t: 'Pada starter bintang-segitiga dengan relai di rangkaian belitan, setelan relai untuk motor In 20 A adalah…', p: ['20 A', '11,6 A', '34,6 A', '6,7 A'], b: 1, x: 'Arus belitan segitiga = 20 ÷ √3 ≈ 11,6 A (0,58 × In).' },
      { t: 'Start bintang menurunkan arus start menjadi sekitar…', p: ['Setengah', 'Sepertiga', 'Seperempat', 'Tidak berubah'], b: 1, x: 'Tegangan belitan turun ke 1/√3, arus saluran turun ke 1/3. Torsinya juga 1/3.' },
      { t: 'Apa akibat K1 dan K2 starter maju-mundur menutup bersamaan?', p: ['Motor berhenti pelan', 'Hubung singkat antar fasa, MCB trip', 'Motor berputar dua kali lebih cepat', 'Tidak ada'], b: 1, x: 'Kedua kontaktor menyambung fasa yang ditukar ke titik yang sama.' },
      { t: 'Motor dengan pelat nama 230 V Δ / 400 V Y di jaringan 400 V dipasang…', p: ['Bintang-segitiga', 'Langsung bintang (Y)', 'Langsung segitiga (Δ)', 'Tidak bisa dipakai'], b: 1, x: 'Belitannya 230 V, jadi pada jaringan 400 V harus bintang permanen. Bintang-segitiga butuh motor 400 V Δ.' }
    ],
    4: [
      { t: 'Mengapa saklar pelampung punya batas bawah dan batas atas yang berbeda?', p: ['Agar pompa tidak hidup-mati terlalu sering', 'Agar air lebih cepat penuh', 'Supaya hemat kabel', 'Syarat PLN'], b: 0, x: 'Histeresis membuat siklus pompa panjang dan menjaga umur kontaktor dan motor.' },
      { t: 'Pada pindah sumber PLN–genset, kumparan kontaktor genset sebaiknya dicatu dari…', p: ['PLN', 'Genset', 'Baterai mobil', 'Rel netral'], b: 1, x: 'Saat PLN padam, kendali dari PLN ikut mati. Kontaktor genset harus dicatu dari sisi genset.' },
      { t: 'Apa fungsi interlock NC bila saklar pilih sudah mencegah dua posisi sekaligus?', p: ['Tidak ada fungsi', 'Melindungi bila kontak utama kontaktor lengket', 'Agar lampu menyala', 'Mempercepat perpindahan'], b: 1, x: 'Kontak bantu NC yang terhubung mekanis tetap terbuka saat kontak utama lengket.' },
      { t: 'Relai pengaman fasa mendeteksi…', p: ['Arus bocor ke tanah', 'Kehilangan fasa dan urutan fasa salah', 'Beban lebih termal', 'Faktor daya rendah'], b: 1, x: 'Juga tegangan kurang atau lebih, tergantung tipenya.' },
      { t: 'Motor yang kehilangan satu fasa saat berjalan akan…', p: ['Langsung berhenti', 'Tetap berputar dengan arus lebih besar dan panas', 'Berputar terbalik', 'Lebih hemat energi'], b: 1, x: 'Motor yang sudah berputar tetap jalan dengan dua fasa, tetapi arusnya naik dan belitan memanas.' }
    ],
    5: [
      { t: 'Mengukur tegangan bertahap dari MCB kendali ke kumparan: 230 V di S1 12, 0 V di S2 13. Gangguan ada di…', p: ['MCB kendali', 'Kabel antara S1 12 dan S2 13', 'Kumparan K1', 'Netral'], b: 1, x: 'Tegangan hilang di antara dua titik yang bersebelahan: penghantarnya putus.' },
      { t: 'Sebelum mengukur resistansi (Ω) dengan multimeter, rangkaian harus…', p: ['Bertegangan', 'Bebas tegangan dan terisolasi', 'Dalam keadaan motor jalan', 'Dihubungkan ke PE'], b: 1, x: 'Ohmmeter memakai baterainya sendiri. Mengukur Ω di rangkaian bertegangan merusak alat dan berbahaya.' },
      { t: 'Kontaktor bergetar saat START. Penyebab yang mungkin adalah…', p: ['Penahan memakai kontak NC', 'MCB terlalu besar', 'Motor terlalu kecil', 'Kabel PE terlalu panjang'], b: 0, x: 'Penahan lewat NC membuat kumparan memutus dirinya sendiri.' },
      { t: 'Hasil uji kontinuitas kumparan kontaktor 230 V AC yang normal biasanya…', p: ['0 Ω', 'Ratusan ohm', 'OL (terbuka)', 'Beberapa megaohm'], b: 1, x: 'Kumparan normal terbaca ratusan ohm. 0 Ω berarti hubung singkat, OL berarti putus.' },
      { t: 'Jumper ditemukan di kontak interlock. Tindakan yang benar adalah…', p: ['Biarkan bila motor jalan', 'Lepas jumper, cari dan perbaiki penyebab awalnya', 'Tambah jumper di kontaktor lain', 'Naikkan rating MCB'], b: 1, x: 'Jumper menghilangkan fungsi keselamatan. Perbaiki komponennya, jangan dilompati.' }
    ]
  };

  root.BENGKEL_LAB_MOTOR = {
    id: 'motor', judul: 'Lab Kendali Motor', ringkas: 'Rangkai starter motor dari lampu pertama sampai bintang-segitiga, panel pompa, PLN–genset, dan mencari gangguan.',
    gratis: true, level: LEVEL, misi: MISI, kuis: KUIS
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.BENGKEL_LAB_MOTOR;
})(typeof window !== 'undefined' ? window : globalThis);
