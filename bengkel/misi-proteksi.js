/* Lab Proteksi & Switchgear — 25 misi terpandu dalam 5 level, plus kuis tiap level.
 *
 * Format misi sama dengan Lab Kendali Motor (bengkel/misi-motor.js): bagian,
 * awal, solusi, ubah (setelan yang benar), uji. Penilaian memakai uji perilaku
 * di simulator: arus gangguan dihitung dari impedans sumber dan kabel, lalu
 * pengaman trip menurut kurva waktu-arusnya.
 *
 * Konteks: PUIL 2011 (mengadopsi IEC 60364), sistem 230/400 V 50 Hz, warna
 * kabel coklat-hitam-abu-abu, netral biru, PE hijau-kuning. Nilai impedans,
 * resistansi elektroda, dan beban adalah contoh.
 */
(function (root) {
  'use strict';
  const j = (...a) => a.join(' ');
  const b = (...a) => a.join('; ');

  // Sumber dan sambungan yang sering dipakai
  const TN = 'S trafoTN 60 0';
  const TT = 'S trafoTT 60 0';
  const TN3 = 'S trafoTN3 60 0';
  const NPE1 = 'S.N-W1.N1 S.PE-W1.PE1';
  const ALAT1 = 'W1.L2-E1.L W1.N2-E1.N W1.PE2-E1.PE';
  const ALAT2 = 'W2.L2-E2.L W2.N2-E2.N W2.PE2-E2.PE';

  // Uji yang dipakai ulang
  const GANGGUAN_E1 = (pengaman, maks) => [
    { harap: [{ alat: 'E1', nyala: true }, { trip: false }], pesan: 'Dalam keadaan normal alat harus menyala tanpa ada pengaman yang trip.' },
    { aksi: ['E1', 'gangguan', true], tunggu: 0.6 },
    { harap: [{ putusDalam: pengaman, maks }], pesan: `Saat isolasi alat rusak, -${pengaman} harus memutus dalam ${String(maks).replace('.', ',')} detik.` },
    { harap: [{ sentuh: 'E1', maks: 50 }], pesan: 'Setelah gangguan diputus, badan alat tidak boleh bertegangan lebih dari 50 V.' }
  ];

  const MISI = [
    /* ===================== LEVEL 1: ARUS LEBIH ===================== */
    {
      id: 'p-mcb-sirkit', level: 1, judul: 'MCB untuk sirkit kotak kontak',
      tujuan: 'Lewatkan fasa sumber melalui MCB F1 dan kabel W1 ke pemanas E1. Netral dan PE sudah tersambung.',
      konteks: 'Pengaman arus lebih dipasang di awal sirkit, di penghantar fasa. Kabel W1 punya resistansi nyata (15 m, 2,5 mm²), jadi simulator menghitung arus beban, susut tegangan, dan arus gangguan dari panjang dan penampangnya.',
      petunjuk: ['S:L → F1:1 (atas MCB).', 'F1:2 → W1:L1 (ujung awal kabel).', 'W1:L2 → E1:L.', 'Tekan ▶ Simulasikan. Klik MCB untuk menurunkan tuasnya dan lihat pemanas padam.'],
      bagian: b(TN, 'F1 mcbk1 90 150 rating=16 kurva=C', 'W1 kabel 60 330 panjang=15 luas=2.5', 'E1 alat 55 520 daya=2000 label=Pemanas'),
      awal: j(NPE1, 'W1.N2-E1.N W1.PE2-E1.PE'),
      solusi: j('S.L-F1.1 F1.2-W1.L1', NPE1, ALAT1),
      uji: [
        { tunggu: 3 },
        { harap: [{ alat: 'E1', nyala: true }, { trip: false }], pesan: 'Pemanas harus menyala dan MCB tidak boleh trip. Arusnya sekitar 8,5 A, jauh di bawah 16 A.' },
        { tuas: ['F1', false] },
        { harap: [{ alat: 'E1', nyala: false }, { teg: ['E1.L', 'S.PE'], maks: 20 }], pesan: 'Saat MCB OFF, terminal L pemanas harus bebas tegangan. MCB harus memutus fasa, bukan netral.' },
        { tuas: ['F1', true], tunggu: 1 },
        { harap: [{ alat: 'E1', nyala: true }], pesan: 'MCB ON lagi, pemanas harus menyala.' }
      ],
      penjelasan: 'Arus pemanas 2.000 W sekitar 8,5 A. Tegangan di pemanas sedikit di bawah 230 V karena impedans sumber dan resistansi kabel. Itulah susut tegangan yang Anda lihat di multimeter.'
    },
    {
      id: 'p-beban-lebih', level: 1, judul: 'Beban lebih: memilih rating MCB',
      tujuan: 'Dua pemanas 2.000 W dipakai bersamaan dan MCB 10 A trip setelah setengah menit. Pilih rating F1 yang memenuhi Ib ≤ In ≤ Iz.',
      konteks: 'Ib adalah arus beban (dua pemanas ±17,5 A), In rating pengaman, Iz kemampuan hantar arus kabel (W1 2,5 mm²: 22 A, contoh). Rating terlalu kecil membuat trip terus. Rating terlalu besar membuat kabel kepanasan tanpa pernah diputus.',
      petunjuk: ['Klik F1 di meja, lalu ubah Rating di kartu ini.', 'Hitung: In harus ≥ 17,5 A dan ≤ 22 A.', 'Simulasikan dan tunggu: dengan rating salah, MCB trip termal setelah ±30 detik.'],
      bagian: b(TN, 'F1 mcbk1 90 150 rating=10 kurva=C', 'W1 kabel 60 330 panjang=12 luas=2.5', 'E1 alat 0 520 daya=2000 label=Pemanas_air', 'E2 alat 170 520 daya=2000 label=Setrika'),
      awal: j('S.L-F1.1 F1.2-W1.L1', NPE1, ALAT1, 'W1.L2-E2.L W1.N2-E2.N W1.PE2-E2.PE'),
      solusi: j('S.L-F1.1 F1.2-W1.L1', NPE1, ALAT1, 'W1.L2-E2.L W1.N2-E2.N W1.PE2-E2.PE'),
      ubah: [['F1', 'rating', 20]],
      uji: [
        { harap: [{ setelan: ['F1', 'rating'], min: 17.5, maks: 22 }], pesan: 'Rating MCB harus di antara arus beban (±17,5 A) dan KHA kabel (22 A).' },
        { tunggu: 120 },
        { harap: [{ alat: 'E1', nyala: true }, { alat: 'E2', nyala: true }, { trip: false }], pesan: 'Kedua pemanas harus tetap menyala selama dua menit tanpa trip.' }
      ],
      penjelasan: 'MCB 20 A tidak trip oleh 17,5 A, dan kabel 2,5 mm² (22 A) tetap terlindung. MCB 25 A atau 32 A juga tidak trip, tetapi kabelnya bisa kepanasan bertahun-tahun tanpa pernah diputus.'
    },
    {
      id: 'p-hubung-singkat', level: 1, judul: 'Hubung singkat: trip seketika',
      tujuan: 'Sirkit ini belum diamankan: fasa langsung dari sumber ke kabel. Pasang MCB F1 di jalur fasa, lalu uji dengan menutup titik gangguan G1.',
      konteks: 'Hubung singkat L–N di ujung kabel menghasilkan arus ratusan ampere. Tanpa pengaman, energi I²t merusak isolasi kabel dalam sepersekian detik. MCB kurva C memutus seketika bila arus melewati 10 × In.',
      petunjuk: ['Lepas kabel S:L – W1:L1.', 'Sambungkan S:L → F1:1 dan F1:2 → W1:L1.', 'Saat simulasi, klik G1 untuk menutup gangguan dan lihat F1 trip.'],
      bagian: b(TN, 'F1 mcbk1 90 150 rating=16 kurva=C', 'W1 kabel 60 330 panjang=20 luas=2.5', 'E1 alat 0 520 daya=2000 label=Pemanas', 'G1 gangguan 200 530'),
      awal: j('S.L-W1.L1', NPE1, ALAT1, 'W1.L2-G1.A W1.N2-G1.B'),
      solusi: j('S.L-F1.1 F1.2-W1.L1', NPE1, ALAT1, 'W1.L2-G1.A W1.N2-G1.B'),
      uji: [
        { harap: [{ alat: 'E1', nyala: true }], pesan: 'Sebelum gangguan, pemanas harus menyala.' },
        { tuas: ['G1', true], tunggu: 0.3 },
        { harap: [{ putusDalam: 'F1', maks: 0.1 }], pesan: 'Hubung singkat di ujung kabel harus diputus F1 seketika (di bawah 0,1 s).' },
        { tuas: ['G1', false] },
        { tuas: ['F1', true], tunggu: 1 },
        { harap: [{ alat: 'E1', nyala: true }, { trip: false }], pesan: 'Setelah gangguan dihilangkan, MCB bisa dinaikkan lagi dan pemanas menyala.' }
      ],
      penjelasan: 'Arus gangguan sekitar 350 A: 230 V dibagi impedans loop (sumber 0,3 Ω + dua inti kabel 0,36 Ω). Angka itu di atas 160 A (10 × 16 A), jadi F1 trip magnetik dalam ±10 ms.'
    },
    {
      id: 'p-sekring', level: 1, judul: 'Sekring di fasa, bukan di netral',
      tujuan: 'Sekring F1 terpasang di netral. Pindahkan ke fasa, lalu uji hubung singkat dan ganti patronnya.',
      konteks: 'Sekring yang putus di netral memang menghentikan arus, tetapi alat tetap tersambung ke fasa: badan elemen dan terminalnya bertegangan 230 V. Orang yang mengira alat sudah mati bisa tersetrum. Pengaman selalu di fasa.',
      petunjuk: ['Lepas S:N – F1:1, F1:2 – W1:N1, dan S:L – W1:L1.', 'Sambungkan S:L → F1:1, F1:2 → W1:L1, S:N → W1:N1.', 'Saat simulasi: tutup G1, lihat sekring putus, buka G1, lalu Ganti patron di kartu ini.'],
      bagian: b(TN, 'F1 sekring 90 150 rating=10', 'W1 kabel 60 330 panjang=15 luas=2.5', 'E1 alat 0 520 daya=1500 label=Rice_cooker', 'G1 gangguan 200 530'),
      awal: j('S.L-W1.L1 S.N-F1.1 F1.2-W1.N1 S.PE-W1.PE1', ALAT1, 'W1.L2-G1.A W1.N2-G1.B'),
      solusi: j('S.L-F1.1 F1.2-W1.L1', NPE1, ALAT1, 'W1.L2-G1.A W1.N2-G1.B'),
      uji: [
        { harap: [{ alat: 'E1', nyala: true }], pesan: 'Sebelum gangguan, alat harus menyala.' },
        { tuas: ['G1', true], tunggu: 0.5 },
        { harap: [{ trip: 'F1' }], pesan: 'Hubung singkat harus membuat sekring putus.' },
        { tuas: ['G1', false], tunggu: 0.2 },
        { harap: [{ teg: ['E1.L', 'S.PE'], maks: 20 }], pesan: 'Setelah sekring putus, terminal L alat masih bertegangan. Sekring harus di fasa.' },
        { aksi: ['F1', 'ganti'], tunggu: 1 },
        { harap: [{ alat: 'E1', nyala: true }, { trip: false }], pesan: 'Setelah patron diganti, alat harus menyala lagi.' }
      ],
      penjelasan: 'Sekring tidak bisa direset: elemen leburnya habis. Gantilah dengan patron yang ratingnya sama, setelah penyebab gangguannya ditemukan. Patron yang lebih besar, apalagi kawat, menghilangkan proteksinya.'
    },
    {
      id: 'p-kurva-bcd', level: 1, judul: 'Kurva B, C, D: pompa air',
      tujuan: 'MCB B10 trip setiap kali pompa mulai. Ganti kurvanya agar pompa bisa start, tanpa menaikkan rating.',
      konteks: 'Motor pompa menarik arus awal sekitar 8 kali arus kerjanya selama sepersekian detik (contoh). MCB kurva B trip seketika di 3–5 × In, kurva C di 5–10 × In, kurva D di 10–20 × In. Simulator memakai batas atas tiap rentang: nilai yang dijamin trip.',
      petunjuk: ['Klik F1, ubah Kurva di kartu ini.', 'Simulasikan, lalu klik pompa E1 untuk menyalakannya.', 'Arus awal ±56 A: B10 trip seketika di 50 A, C10 baru di 100 A.'],
      bagian: b(TN, 'F1 mcbk1 90 150 rating=10 kurva=B', 'W1 kabel 60 330 panjang=10 luas=2.5', 'E1 alat 55 520 daya=1800 lonjakan=8 tl=0.4 on=false label=Pompa_air'),
      awal: j('S.L-F1.1 F1.2-W1.L1', NPE1, ALAT1),
      solusi: j('S.L-F1.1 F1.2-W1.L1', NPE1, ALAT1),
      ubah: [['F1', 'kurva', 'C']],
      uji: [
        { tuas: ['E1', true], tunggu: 3 },
        { harap: [{ alat: 'E1', nyala: true }, { trip: false }], pesan: 'Pompa harus bisa start tanpa MCB trip. Arus awalnya melewati ambang trip seketika kurva B.' },
        { tuas: ['E1', false], tunggu: 2 },
        { tuas: ['E1', true], tunggu: 3 },
        { harap: [{ alat: 'E1', nyala: true }, { trip: false }], pesan: 'Start kedua juga harus berhasil.' }
      ],
      penjelasan: 'Kurva C cocok untuk beban dengan arus awal sedang: motor kecil, lampu dengan driver, trafo kecil. Kurva D hanya bila perlu, karena ambang seketikanya tinggi: pada kabel panjang, arus gangguannya bisa tidak cukup untuk memutus cepat.'
    },

    /* ===================== LEVEL 2: ARUS BOCOR DAN RCD ===================== */
    {
      id: 'p-pe-badan', level: 2, judul: 'PE ke badan alat',
      tujuan: 'Sambungkan penghantar PE dari sumber sampai badan mesin cuci E1, lalu uji dengan gangguan isolasi.',
      konteks: 'Tanpa PE, isolasi yang rusak membuat badan logam alat bertegangan 230 V dan tidak ada pengaman yang trip sampai seseorang menyentuhnya. Dengan PE, gangguan itu menjadi hubung singkat fasa ke PE yang memutus MCB dalam waktu yang ditentukan.',
      petunjuk: ['S:PE → W1:PE1.', 'W1:PE2 → E1:PE.', 'Saat simulasi: Buat gangguan isolasi dan Sentuh badan alat di kartu ini. Bandingkan dengan dan tanpa PE.'],
      bagian: b(TN, 'F1 mcbk1 90 150 rating=16 kurva=C', 'W1 kabel 60 330 panjang=20 luas=2.5', 'E1 alat 55 520 daya=2000 label=Mesin_cuci'),
      awal: j('S.L-F1.1 F1.2-W1.L1 S.N-W1.N1 W1.L2-E1.L W1.N2-E1.N'),
      solusi: j('S.L-F1.1 F1.2-W1.L1', NPE1, ALAT1),
      uji: GANGGUAN_E1('F1', 0.4),
      penjelasan: 'Arus gangguan fasa ke badan mengalir lewat PE kembali ke sumber: sekitar 330 A, cukup untuk trip magnetik C16. Selama 10 ms itu badan alat sempat bertegangan karena arus besar melewati resistansi PE, lalu kembali nol.'
    },
    {
      id: 'p-rcd-pasang', level: 2, judul: 'Memasang RCD 30 mA',
      tujuan: 'Kipas angin portabel E1 dipakai lewat steker dua pin, tanpa PE. Sisipkan RCD Q1 sebelum MCB agar orang yang menyentuh badan bocornya terlindung.',
      konteks: 'RCD mengukur selisih arus yang pergi lewat fasa dan yang kembali lewat netral. Arus yang lewat tubuh orang ke bumi tidak kembali lewat netral, jadi terdeteksi. RCD 30 mA dipakai sebagai proteksi tambahan untuk kotak kontak dan kamar mandi.',
      petunjuk: ['Lepas S:L – F1:1 dan S:N – W1:N1.', 'S:L → Q1:1, Q1:2 → F1:1.', 'S:N → Q1:N1, Q1:N2 → W1:N1. Fasa dan netral sirkit wajib lewat RCD.', 'Coba tombol T dan gangguan + sentuh di kartu ini.'],
      bagian: b(TN, 'Q1 rcd 70 150 idn=30', 'F1 mcbk1 190 150 rating=16 kurva=C', 'W1 kabel 60 330 panjang=15 luas=2.5', 'E1 alat 55 520 daya=60 label=Kipas_angin'),
      awal: j('S.L-F1.1 F1.2-W1.L1 S.N-W1.N1 W1.L2-E1.L W1.N2-E1.N'),
      solusi: j('S.L-Q1.1 Q1.2-F1.1 F1.2-W1.L1 S.N-Q1.N1 Q1.N2-W1.N1 W1.L2-E1.L W1.N2-E1.N'),
      uji: [
        { harap: [{ alat: 'E1', nyala: true }, { trip: false }], pesan: 'Dalam keadaan normal kipas menyala dan RCD tidak trip.' },
        { aksi: ['Q1', 'uji'], tunggu: 0.5 },
        { harap: [{ putusDalam: 'Q1', maks: 0.3 }], pesan: 'Tombol T harus membuat RCD trip. Pastikan Q1 bertegangan.' },
        { tuas: ['Q1', true], tunggu: 0.5 },
        { aksi: ['E1', 'gangguan', true] }, { aksi: ['E1', 'sentuh', true], tunggu: 0.6 },
        { harap: [{ putusDalam: 'Q1', maks: 0.3 }], pesan: 'Saat orang menyentuh badan yang bocor, RCD harus memutus dalam 0,3 s.' }
      ],
      penjelasan: 'Arus lewat tubuh sekitar 225 mA (230 V dibagi ±1.000 Ω tubuh), tujuh kali IΔn. RCD memutus dalam sekitar 30 ms, jauh sebelum arus itu berbahaya. MCB tidak akan pernah trip oleh arus sekecil itu.'
    },
    {
      id: 'p-rcd-netral', level: 2, judul: 'Gangguan: RCD trip saat alat dinyalakan',
      tujuan: 'Setiap kali pemanas dinyalakan, RCD langsung trip, padahal pemanasnya baik. Temukan kesalahan pengawatannya.',
      konteks: 'RCD membandingkan arus fasa dan arus netral yang melewatinya. Bila netral beban kembali ke sumber tanpa lewat RCD, seluruh arus beban terbaca sebagai arus bocor. Kesalahan ini sering terjadi saat netral beberapa sirkit disatukan di rel yang salah.',
      petunjuk: ['Jalankan simulasi lalu nyalakan E1. Perhatikan pesan arus sisanya.', 'Telusuri netral W1: ke mana ujung awalnya tersambung?', 'Netral harus keluar dari Q1:N2, bukan langsung dari sumber.'],
      bagian: b(TN, 'Q1 rcd 70 150 idn=30', 'F1 mcbk1 190 150 rating=16 kurva=C', 'W1 kabel 60 330 panjang=15 luas=2.5', 'E1 alat 55 520 daya=2000 on=false label=Pemanas'),
      awal: j('S.L-Q1.1 Q1.2-F1.1 F1.2-W1.L1 S.N-Q1.N1 S.N-W1.N1 S.PE-W1.PE1', ALAT1),
      solusi: j('S.L-Q1.1 Q1.2-F1.1 F1.2-W1.L1 S.N-Q1.N1 Q1.N2-W1.N1 S.PE-W1.PE1', ALAT1),
      gangguan: true,
      uji: [
        { tuas: ['E1', true], tunggu: 3 },
        { harap: [{ alat: 'E1', nyala: true }, { tidakTrip: 'Q1' }], pesan: 'Pemanas harus menyala tanpa RCD trip.' },
        { aksi: ['Q1', 'uji'], tunggu: 0.5 },
        { harap: [{ trip: 'Q1' }], pesan: 'Tombol T harus tetap membuat RCD trip.' }
      ],
      penjelasan: 'Arus 8,5 A yang pergi lewat Q1 tidak kembali lewat Q1, jadi RCD melihat 8,5 A arus sisa. Setelah netral lewat Q1:N2, kedua arus saling meniadakan di trafo arus RCD.'
    },
    {
      id: 'p-uji-rcd', level: 2, judul: 'Uji RCD dengan alat uji',
      tujuan: 'Pasang alat uji T1 di ujung kabel sirkit kotak kontak, lalu uji RCD pada 0,5 ×, 1 ×, dan 5 × IΔn.',
      konteks: 'Tombol T hanya membuktikan mekanisme RCD bergerak. Alat uji mengalirkan arus bocor terukur dari L ke PE dan mencatat waktu tripnya. Hasilnya dibandingkan dengan batas standar produk: tidak trip pada 0,5 × IΔn, trip ≤ 300 ms pada 1 × IΔn, trip ≤ 40 ms pada 5 × IΔn.',
      petunjuk: ['W1:L2 → T1:L, W1:N2 → T1:N, W1:PE2 → T1:PE.', 'Saat simulasi, klik T1 atau tombol Jalankan uji di kartu ini.', 'Ubah arus uji di setelan T1, naikkan lagi tuas Q1 setelah tiap trip.'],
      bagian: b(TN, 'Q1 rcd 70 150 idn=30', 'F1 mcbk1 190 150 rating=16 kurva=C', 'W1 kabel 60 330 panjang=15 luas=2.5', 'T1 penguji 55 520 kali=1 idn=30'),
      awal: j('S.L-Q1.1 Q1.2-F1.1 F1.2-W1.L1 S.N-Q1.N1 Q1.N2-W1.N1 S.PE-W1.PE1'),
      solusi: j('S.L-Q1.1 Q1.2-F1.1 F1.2-W1.L1 S.N-Q1.N1 Q1.N2-W1.N1 S.PE-W1.PE1 W1.L2-T1.L W1.N2-T1.N W1.PE2-T1.PE'),
      uji: [
        { setel: ['T1', 'kali', 0.5] }, { aksi: ['T1', 'uji'], tunggu: 1.2 },
        { harap: [{ ujiRcd: 'T1', kali: 0.5, tanpaTrip: true }, { tidakTrip: 'Q1' }], pesan: 'Pada 0,5 × IΔn RCD tidak boleh trip. Pastikan alat uji bertegangan dan PE-nya tersambung ke PE.' },
        { setel: ['T1', 'kali', 1] }, { aksi: ['T1', 'uji'], tunggu: 0.8 },
        { harap: [{ ujiRcd: 'T1', kali: 1, maks: 0.3 }], pesan: 'Pada 1 × IΔn RCD harus trip dalam 300 ms. Arus uji harus mengalir ke PE, bukan kembali ke N.' },
        { tuas: ['Q1', true], tunggu: 0.3 },
        { setel: ['T1', 'kali', 5] }, { aksi: ['T1', 'uji'], tunggu: 0.8 },
        { harap: [{ ujiRcd: 'T1', kali: 5, maks: 0.04 }], pesan: 'Pada 5 × IΔn RCD harus trip dalam 40 ms.' }
      ],
      penjelasan: 'Catat ketiga hasil di lembar uji instalasi. RCD yang trip pada 0,5 × IΔn terlalu peka dan akan sering trip palsu. RCD yang lebih lambat dari batas harus diganti.'
    },
    {
      id: 'p-bocor-tetap', level: 2, judul: 'Arus bocor tetap menumpuk',
      tujuan: 'Empat komputer di satu RCD 30 mA membuat RCD trip tanpa gangguan. Pindahkan E3 dan E4 ke sirkit kedua (Q2, F2, W2).',
      konteks: 'Filter EMI pada catu daya komputer mengalirkan arus bocor kecil ke PE (contoh 7 mA per unit). Satu unit tidak masalah, tetapi empat unit di satu RCD sudah 28 mA, melewati ambang trip RCD 30 mA. Membagi beban ke beberapa RCD adalah jalan keluarnya, bukan mengganti RCD 100 mA.',
      petunjuk: ['Lepas kabel L, N, PE E3 dan E4 dari ujung W1.', 'Sambungkan sirkit kedua: Q1:2 → … tidak perlu. Sirkit kedua punya RCD sendiri: S:L → Q2:1, Q2:2 → F2:1, F2:2 → W2:L1, S:N → Q2:N1, Q2:N2 → W2:N1, S:PE → W2:PE1.', 'E3 dan E4 ke ujung W2.'],
      bagian: b(TN, 'Q1 rcd 70 150 idn=30', 'F1 mcbk1 170 150 rating=16 kurva=C', 'Q2 rcd 300 150 idn=30', 'F2 mcbk1 400 150 rating=16 kurva=C', 'W1 kabel 60 330 panjang=15 luas=2.5', 'W2 kabel 330 330 panjang=15 luas=2.5',
        'E1 alat -90 520 daya=300 bocor=7 label=Komputer_1', 'E2 alat 60 520 daya=300 bocor=7 label=Komputer_2', 'E3 alat 260 520 daya=300 bocor=7 label=Komputer_3', 'E4 alat 410 520 daya=300 bocor=7 label=Komputer_4'),
      awal: j('S.L-Q1.1 Q1.2-F1.1 F1.2-W1.L1 S.N-Q1.N1 Q1.N2-W1.N1 S.PE-W1.PE1', ALAT1, 'W1.L2-E2.L W1.N2-E2.N W1.PE2-E2.PE W1.L2-E3.L W1.N2-E3.N W1.PE2-E3.PE W1.L2-E4.L W1.N2-E4.N W1.PE2-E4.PE'),
      solusi: j('S.L-Q1.1 Q1.2-F1.1 F1.2-W1.L1 S.N-Q1.N1 Q1.N2-W1.N1 S.PE-W1.PE1', ALAT1, 'W1.L2-E2.L W1.N2-E2.N W1.PE2-E2.PE',
        'S.L-Q2.1 Q2.2-F2.1 F2.2-W2.L1 S.N-Q2.N1 Q2.N2-W2.N1 S.PE-W2.PE1 W2.L2-E3.L W2.N2-E3.N W2.PE2-E3.PE W2.L2-E4.L W2.N2-E4.N W2.PE2-E4.PE'),
      uji: [
        { tunggu: 5 },
        { harap: [{ tidakTrip: 'Q1' }, { tidakTrip: 'Q2' }], pesan: 'Kedua RCD tidak boleh trip. Satu RCD hanya boleh menanggung arus bocor dua komputer.' },
        { harap: [{ alat: 'E1', nyala: true }, { alat: 'E2', nyala: true }, { alat: 'E3', nyala: true }, { alat: 'E4', nyala: true }], pesan: 'Keempat komputer harus menyala.' }
      ],
      penjelasan: 'Tiap RCD kini melihat sekitar 14 mA, di bawah ambang tripnya. Makin jauh arus bocor tetap dari IΔn makin aman dari trip palsu. Banyak perancang menargetkan tidak lebih dari sekitar sepertiga IΔn, jadi untuk lebih banyak komputer tambahkan sirkit lagi.'
    },

    /* ===================== LEVEL 3: SISTEM TN DAN TT ===================== */
    {
      id: 'p-tn-waktu', level: 3, judul: 'TN: kabel panjang, waktu putus 0,4 s',
      tujuan: 'Kabel 60 m 1,5 mm² membuat arus gangguan terlalu kecil: MCB C16 baru trip setelah hampir 1 detik. Pilih luas penampang kabel W1 agar gangguan ke badan diputus dalam 0,4 s.',
      konteks: 'Pada sistem TN, PUIL 2011 (mengikuti IEC 60364-4-41) membatasi waktu putus sirkit akhir sampai 32 A pada 230 V maksimum 0,4 s. Syaratnya Zs × Ia ≤ U0: impedans loop gangguan Zs harus cukup kecil agar arus Ia mencapai ambang trip seketika (C16: 160 A, jadi Zs ≤ 1,44 Ω).',
      petunjuk: ['Klik W1, ubah Luas penampang di kartu ini.', 'Zs = Ze 0,3 Ω + 2 × R inti. R inti = 0,0225 × panjang ÷ luas.', 'Uji: Buat gangguan isolasi, lihat waktu tripnya di pesan.'],
      bagian: b(TN, 'F1 mcbk1 90 150 rating=16 kurva=C', 'W1 kabel 60 330 panjang=60 luas=1.5', 'E1 alat 55 520 daya=2000 label=Pompa_taman'),
      awal: j('S.L-F1.1 F1.2-W1.L1', NPE1, ALAT1),
      solusi: j('S.L-F1.1 F1.2-W1.L1', NPE1, ALAT1),
      ubah: [['W1', 'luas', 4]],
      uji: GANGGUAN_E1('F1', 0.4),
      penjelasan: 'Dengan 4 mm², Zs sekitar 0,98 Ω dan arus gangguan ±230 A: F1 trip seketika. Dengan 2,5 mm² Zs sekitar 1,38 Ω, pas di bawah batas 1,44 Ω: di lapangan resistansi kabel yang panas lebih tinggi, jadi pilih penampang yang memberi cadangan. Pilihan lain yang juga memenuhi: MCB kurva B (ambang 80 A), atau RCD sebagai proteksi tambahan. Yang tidak boleh: membiarkan waktu putusnya hampir 1 detik.'
    },
    {
      id: 'p-tt-rcd', level: 3, judul: 'TT: elektroda dan RCD',
      tujuan: 'Pada sistem TT, sumber tidak memberi PE. Bumikan PE instalasi ke elektroda RA, lalu sisipkan RCD Q1 agar gangguan ke badan diputus dalam 0,2 s.',
      konteks: 'Pada sistem TT, arus gangguan ke badan kembali lewat tanah: elektroda instalasi RA lalu elektroda netral trafo RB. Resistansi tanah membatasinya hanya beberapa ampere, terlalu kecil untuk MCB. Karena itu instalasi TT praktis selalu memakai RCD, dengan waktu putus sirkit akhir 0,2 s pada 230 V.',
      petunjuk: ['RA:E → W1:PE1 (PE instalasi ke elektroda).', 'Lepas S:L – F1:1 dan S:N – W1:N1, lalu S:L → Q1:1, Q1:2 → F1:1, S:N → Q1:N1, Q1:N2 → W1:N1.', 'Coba gangguan tanpa RCD dulu: MCB tidak trip dan badan alat bertegangan ±200 V.'],
      bagian: b(TT, 'Q1 rcd 70 150 idn=30', 'F1 mcbk1 190 150 rating=16 kurva=C', 'W1 kabel 60 330 panjang=20 luas=2.5', 'E1 alat 55 520 daya=2000 label=Pemanas_air', 'RA elektroda 300 330 ra=60'),
      awal: j('S.L-F1.1 F1.2-W1.L1 S.N-W1.N1', ALAT1),
      solusi: j('S.L-Q1.1 Q1.2-F1.1 F1.2-W1.L1 S.N-Q1.N1 Q1.N2-W1.N1 RA.E-W1.PE1', ALAT1),
      uji: [
        { harap: [{ sambung: ['RA.E', 'W1.PE1'] }], pesan: 'PE instalasi harus tersambung ke elektroda RA.' },
        { harap: [{ alat: 'E1', nyala: true }, { trip: false }], pesan: 'Dalam keadaan normal alat menyala tanpa trip.' },
        { aksi: ['E1', 'gangguan', true], tunggu: 0.6 },
        { harap: [{ putusDalam: 'Q1', maks: 0.2 }], pesan: 'Gangguan ke badan pada sistem TT harus diputus RCD dalam 0,2 s.' },
        { harap: [{ sentuh: 'E1', maks: 50 }], pesan: 'Setelah gangguan diputus, badan alat tidak boleh bertegangan.' }
      ],
      penjelasan: 'Arus gangguan ±3,4 A (230 V ÷ (60 + 5) Ω). MCB 16 A tidak merasakannya, tetapi bagi RCD 30 mA itu lebih dari seratus kali IΔn: trip dalam ±25 ms. Tegangan sentuh selama itu ±200 V (3,4 A × 60 Ω), maka waktu putus yang singkat sangat penting.'
    },
    {
      id: 'p-tt-ra', level: 3, judul: 'TT: elektroda di tanah kering',
      tujuan: 'Resistansi elektroda RA terukur 1.500 Ω (tanah kering, contoh). RCD 300 mA tidak trip saat gangguan. Pilih IΔn Q1 yang memenuhi RA × IΔn ≤ 50 V.',
      konteks: 'Syarat proteksi sistem TT: tegangan sentuh RA × IΔn tidak boleh melebihi 50 V. Dengan RA besar, arus gangguan pun kecil (±150 mA) sehingga RCD yang kurang peka tidak trip, dan badan alat bertegangan hampir 230 V terus-menerus.',
      petunjuk: ['Klik Q1, ubah IΔn di kartu ini.', 'Hitung IΔn ≤ 50 V ÷ 1.500 Ω.', 'Jalan keluar lain di lapangan: tambah batang elektroda atau perbaiki tanahnya sampai RA turun.'],
      bagian: b(TT, 'Q1 rcd 70 150 idn=300', 'F1 mcbk1 190 150 rating=16 kurva=C', 'W1 kabel 60 330 panjang=20 luas=2.5', 'E1 alat 55 520 daya=2000 label=Mesin_cuci', 'RA elektroda 300 330 ra=1500'),
      awal: j('S.L-Q1.1 Q1.2-F1.1 F1.2-W1.L1 S.N-Q1.N1 Q1.N2-W1.N1 RA.E-W1.PE1', ALAT1),
      solusi: j('S.L-Q1.1 Q1.2-F1.1 F1.2-W1.L1 S.N-Q1.N1 Q1.N2-W1.N1 RA.E-W1.PE1', ALAT1),
      ubah: [['Q1', 'idn', 30]],
      uji: [
        { harap: [{ setelan: ['Q1', 'idn'], maks: 33 }], pesan: 'RA × IΔn harus ≤ 50 V: dengan RA 1.500 Ω, IΔn paling besar 33 mA.' },
        { aksi: ['E1', 'gangguan', true], tunggu: 0.6 },
        { harap: [{ putusDalam: 'Q1', maks: 0.2 }], pesan: 'Gangguan ke badan harus diputus RCD dalam 0,2 s.' }
      ],
      penjelasan: 'RCD 30 mA memberi tegangan sentuh paling tinggi 45 V pada arus trip nominalnya. Arus gangguan 150 mA adalah lima kali IΔn, jadi RCD trip dalam ±33 ms.'
    },
    {
      id: 'p-n-pe-tukar', level: 3, judul: 'Gangguan: N dan PE tertukar',
      tujuan: 'RCD trip setiap kali pemanas dinyalakan. Sirkitnya terlihat lengkap. Temukan sambungan yang tertukar di sisi alat.',
      konteks: 'Pada sistem TN-C-S, N dan PE tersambung di sumber. Bila keduanya tertukar di alat, pemanas tetap menyala tanpa RCD karena arus kembali lewat PE ke titik yang sama. Badan alat lalu ikut membawa arus beban: berbahaya, dan hanya RCD yang mengungkapnya.',
      petunjuk: ['Jalankan simulasi, nyalakan E1, perhatikan RCD.', 'Periksa dua kabel terakhir ke E1: inti biru harus ke N, hijau-kuning ke PE.', 'Lepas kabel yang tertukar dan pasang ulang dengan benar.'],
      bagian: b(TN, 'Q1 rcd 70 150 idn=30', 'F1 mcbk1 190 150 rating=16 kurva=C', 'W1 kabel 60 330 panjang=15 luas=2.5', 'E1 alat 55 520 daya=2000 on=false label=Pemanas'),
      awal: j('S.L-Q1.1 Q1.2-F1.1 F1.2-W1.L1 S.N-Q1.N1 Q1.N2-W1.N1 S.PE-W1.PE1 W1.L2-E1.L W1.N2-E1.PE W1.PE2-E1.N'),
      solusi: j('S.L-Q1.1 Q1.2-F1.1 F1.2-W1.L1 S.N-Q1.N1 Q1.N2-W1.N1 S.PE-W1.PE1', ALAT1),
      gangguan: true,
      uji: [
        { tuas: ['E1', true], tunggu: 3 },
        { harap: [{ alat: 'E1', nyala: true }, { tidakTrip: 'Q1' }], pesan: 'Pemanas harus menyala tanpa RCD trip.' },
        { aksi: ['E1', 'gangguan', true], tunggu: 0.6 },
        { harap: [{ alat: 'E1', nyala: false }, { sentuh: 'E1', maks: 50 }], pesan: 'Gangguan ke badan harus tetap diputus.' }
      ],
      penjelasan: 'Arus beban yang kembali lewat PE melewati RCD di luar trafo arusnya, jadi terbaca sebagai arus bocor 8,5 A. Tanpa RCD, kesalahan ini bisa bertahun-tahun tidak ketahuan.'
    },
    {
      id: 'p-phb-rumah', level: 3, judul: 'PHB rumah TN-C-S: rel N dan rel PE',
      tujuan: 'Rangkai PHB rumah: RCD utama Q1, dua MCB (penerangan F1, kotak kontak F2), rel netral XN setelah RCD, dan rel PE XPE dari PE sumber.',
      konteks: 'Di PHB, netral semua sirkit di belakang RCD dikumpulkan di rel N yang dicatu dari keluaran netral RCD. PE semua sirkit dikumpulkan di rel PE yang tersambung ke PE sumber (dan pada sistem TT ke elektroda). Rel N dan rel PE tidak boleh disatukan di dalam instalasi TN-C-S.',
      petunjuk: ['S:L → Q1:1, S:N → Q1:N1.', 'Q1:2 → F1:1 dan Q1:2 → F2:1.', 'Q1:N2 → XN:1, S:PE → XPE:1.', 'Tiap kabel: L dari MCB-nya, N dari XN, PE dari XPE.'],
      bagian: b(TN, 'Q1 rcd 70 150 idn=30', 'F1 mcbk1 190 150 rating=10 kurva=B', 'F2 mcbk1 260 150 rating=16 kurva=C', 'XN rel 360 160 jenis=N', 'XPE rel 360 240 jenis=PE',
        'W1 kabel 60 360 panjang=15 luas=1.5', 'W2 kabel 300 360 panjang=20 luas=2.5', 'E1 alat 55 540 daya=300 label=Penerangan', 'E2 alat 295 540 daya=2000 label=Kotak_kontak'),
      awal: j(ALAT1, ALAT2),
      solusi: j('S.L-Q1.1 S.N-Q1.N1 Q1.2-F1.1 Q1.2-F2.1 Q1.N2-XN.1 S.PE-XPE.1 F1.2-W1.L1 XN.2-W1.N1 XPE.2-W1.PE1 F2.2-W2.L1 XN.3-W2.N1 XPE.3-W2.PE1', ALAT1, ALAT2),
      uji: [
        { tunggu: 2 },
        { harap: [{ alat: 'E1', nyala: true }, { alat: 'E2', nyala: true }, { trip: false }], pesan: 'Kedua sirkit harus menyala tanpa trip.' },
        { tuas: ['F1', false], tunggu: 0.5 },
        { harap: [{ alat: 'E1', nyala: false }, { alat: 'E2', nyala: true }], pesan: 'F1 hanya memutus sirkit penerangan.' },
        { tuas: ['F1', true] }, { aksi: ['E2', 'gangguan', true], tunggu: 0.6 },
        { harap: [{ alat: 'E2', nyala: false }, { sentuh: 'E2', maks: 50 }], pesan: 'Gangguan ke badan di sirkit kotak kontak harus diputus.' }
      ],
      penjelasan: 'Pada sistem TN, gangguan ke badan di sirkit kotak kontak menghasilkan arus ±330 A yang diputus F2 dalam ±10 ms, dan penerangan tetap menyala. Di instalasi nyata, RCD utama yang tidak tertunda sering ikut trip karena arus sisanya juga sangat besar, sehingga seluruh rumah padam. Itulah alasan banyak PHB memakai RCD per kelompok sirkit atau RCBO, yang Anda pelajari di level selektivitas.'
    },

    /* ===================== LEVEL 4: SELEKTIVITAS BERTINGKAT ===================== */
    {
      id: 'p-sel-mcb', level: 4, judul: 'Selektivitas: hanya MCB cabang yang trip',
      tujuan: 'Rangkai MCB induk F1 (C32) yang mencatu dua MCB cabang F2 dan F3. Hubung singkat di ujung sirkit F3 hanya boleh memutus F3.',
      konteks: 'Selektivitas berarti hanya pengaman terdekat dengan gangguan yang memutus, sehingga sirkit lain tetap menyala. Antara dua MCB, selektivitas hanya ada selama arus gangguan masih di bawah ambang trip seketika MCB induk. Lab ini memakai batas atas ambang seketika (10 × In untuk kurva C), yaitu arus yang pasti membuat MCB trip seketika.',
      petunjuk: ['S:L → F1:1, lalu F1:2 → F2:1 dan F1:2 → F3:1.', 'F2:2 → W1:L1, F3:2 → W2:L1.', 'Netral dan PE kedua kabel langsung dari sumber.', 'Saat simulasi, tutup G1 dan perhatikan MCB mana yang trip.'],
      bagian: b('S trafoTN 60 0 ze=0.3', 'F1 mcbk1 90 150 rating=32 kurva=C', 'F2 mcbk1 200 150 rating=10 kurva=B', 'F3 mcbk1 270 150 rating=16 kurva=C',
        'W1 kabel 60 330 panjang=15 luas=1.5', 'W2 kabel 300 330 panjang=40 luas=2.5', 'E1 alat 55 520 daya=300 label=Penerangan', 'E2 alat 295 520 daya=2000 label=Kotak_kontak', 'G1 gangguan 440 530'),
      awal: j(NPE1, 'S.N-W2.N1 S.PE-W2.PE1', ALAT1, ALAT2, 'W2.L2-G1.A W2.N2-G1.B'),
      solusi: j('S.L-F1.1 F1.2-F2.1 F1.2-F3.1 F2.2-W1.L1 F3.2-W2.L1', NPE1, 'S.N-W2.N1 S.PE-W2.PE1', ALAT1, ALAT2, 'W2.L2-G1.A W2.N2-G1.B'),
      uji: [
        { harap: [{ alat: 'E1', nyala: true }, { alat: 'E2', nyala: true }], pesan: 'Kedua sirkit harus menyala.' },
        { tuas: ['G1', true], tunggu: 0.3 },
        { harap: [{ trip: 'F3' }, { tidakTrip: 'F1' }, { alat: 'E1', nyala: true }], pesan: 'Hanya F3 yang boleh trip. Penerangan di sirkit F2 harus tetap menyala.' }
      ],
      penjelasan: 'Arus gangguan sekitar 225 A: di atas ambang seketika F3 (160 A) tetapi di bawah ambang seketika F1 (320 A). F3 memutus dalam 10 ms, F1 hanya merasakannya sebagai beban lebih sesaat. Di lapangan ambang seketika kurva C tersebar antara 5 dan 10 × In: F1 C32 bisa trip mulai 160 A, jadi pada 225 A F1 mungkin ikut trip. Jaminan selektivitas antar-MCB hanya dari tabel selektivitas pabrikan atau dari selisih rating yang lebih besar.'
    },
    {
      id: 'p-sel-rating', level: 4, judul: 'Selektivitas gagal: MCB induk terlalu kecil',
      tujuan: 'Hubung singkat di sirkit kotak kontak membuat seluruh rumah padam karena MCB induk F1 ikut trip. Pilih rating F1 agar hanya F3 yang trip.',
      konteks: 'Bila arus gangguan melewati ambang trip seketika kedua MCB, keduanya memutus bersamaan dan selektivitas hilang. MCB induk harus punya ambang seketika di atas arus gangguan sirkit cabangnya, dan rating yang lebih besar dari jumlah beban yang dicatunya.',
      petunjuk: ['Klik F1, ubah Rating.', 'Arus gangguan di ujung W2 sekitar 225 A. Lab memakai ambang seketika C = 10 × In (batas atas).', 'Lihat juga grafik Kurva I–t untuk membandingkan kedua MCB.'],
      bagian: b('S trafoTN 60 0 ze=0.3', 'F1 mcbk1 90 150 rating=16 kurva=C', 'F2 mcbk1 200 150 rating=10 kurva=B', 'F3 mcbk1 270 150 rating=16 kurva=C',
        'W1 kabel 60 330 panjang=15 luas=1.5', 'W2 kabel 300 330 panjang=40 luas=2.5', 'E1 alat 55 520 daya=300 label=Penerangan', 'E2 alat 295 520 daya=2000 label=Kotak_kontak', 'G1 gangguan 440 530'),
      awal: j('S.L-F1.1 F1.2-F2.1 F1.2-F3.1 F2.2-W1.L1 F3.2-W2.L1', NPE1, 'S.N-W2.N1 S.PE-W2.PE1', ALAT1, ALAT2, 'W2.L2-G1.A W2.N2-G1.B'),
      solusi: j('S.L-F1.1 F1.2-F2.1 F1.2-F3.1 F2.2-W1.L1 F3.2-W2.L1', NPE1, 'S.N-W2.N1 S.PE-W2.PE1', ALAT1, ALAT2, 'W2.L2-G1.A W2.N2-G1.B'),
      ubah: [['F1', 'rating', 32]],
      uji: [
        { tuas: ['G1', true], tunggu: 0.3 },
        { harap: [{ trip: 'F3' }, { tidakTrip: 'F1' }, { alat: 'E1', nyala: true }], pesan: 'Hanya F3 yang boleh trip. F1 dengan ambang seketika di bawah arus gangguan ikut trip.' },
        { tuas: ['G1', false] }, { tuas: ['F3', true], tunggu: 60 },
        { harap: [{ trip: false }], pesan: 'Dalam keadaan normal tidak ada yang trip.' }
      ],
      penjelasan: 'F1 C32 (ambang 320 A) tidak terganggu arus 225 A. F1 C25 (250 A) juga lolos di lab tetapi tipis. Di lapangan ambang seketika kurva C tersebar 5–10 × In (C32: 160–320 A), jadi pada 225 A selektivitas belum terjamin. Pada PHB nyata, cek tabel selektivitas pabrikan: selektivitas antar-MCB biasanya hanya sampai arus tertentu.'
    },
    {
      id: 'p-sel-mccb', level: 4, judul: 'MCCB induk dan MCB cabang',
      tujuan: 'Hubung singkat ±1,1 kA di sirkit F1 membuat MCCB induk Q1 ikut trip, sehingga sirkit F2 padam. Setel Q1 agar hanya F1 yang trip.',
      konteks: 'MCCB dengan unit trip elektronik punya tiga daerah: tunda panjang (Ir, beban lebih), tunda singkat (Isd dan tsd), dan seketika (Ii). Seketika tidak bisa dibedakan dari MCB cabang yang juga seketika. Menaikkan Ii di atas arus gangguan cabang, atau memakai tunda singkat, membuat MCB cabang memutus lebih dulu.',
      petunjuk: ['Klik Q1. Ii sekarang 10 × 100 A = 1.000 A, di bawah arus gangguan ±1,1 kA.', 'Naikkan Ii di atas arus gangguan. Boleh juga aktifkan Isd dengan tsd 0,1 s.', 'Buka grafik Kurva I–t: kurva Q1 harus di atas kurva F1 pada arus gangguan.'],
      bagian: b('S trafoTN3 60 0 ze=0.05', 'Q1 mccb 80 140 in=100 ir=1 isd=0 tsd=0.1 ii=10', 'F1 mcbk1 260 150 rating=16 kurva=C', 'F2 mcbk1 330 150 rating=16 kurva=C',
        'W1 kabel 230 340 panjang=8 luas=2.5', 'W2 kabel 400 340 panjang=15 luas=2.5', 'E1 alat 225 520 daya=2000 label=Mesin_las', 'E2 alat 395 520 daya=2000 label=Kompresor', 'G1 gangguan 100 530'),
      awal: j('S.L1-Q1.1 S.L2-Q1.3 S.L3-Q1.5 Q1.2-F1.1 Q1.4-F2.1 F1.2-W1.L1 F2.2-W2.L1', NPE1, 'S.N-W2.N1 S.PE-W2.PE1', ALAT1, ALAT2, 'W1.L2-G1.A W1.N2-G1.B'),
      solusi: j('S.L1-Q1.1 S.L2-Q1.3 S.L3-Q1.5 Q1.2-F1.1 Q1.4-F2.1 F1.2-W1.L1 F2.2-W2.L1', NPE1, 'S.N-W2.N1 S.PE-W2.PE1', ALAT1, ALAT2, 'W1.L2-G1.A W1.N2-G1.B'),
      ubah: [['Q1', 'ii', 15]],
      uji: [
        { harap: [{ alat: 'E1', nyala: true }, { alat: 'E2', nyala: true }], pesan: 'Kedua sirkit harus menyala.' },
        { tuas: ['G1', true], tunggu: 0.4 },
        { harap: [{ trip: 'F1' }, { tidakTrip: 'Q1' }, { alat: 'E2', nyala: true }], pesan: 'Hanya F1 yang boleh trip. Kompresor di sirkit F2 harus tetap jalan.' }
      ],
      penjelasan: 'Dengan Ii 1.500 A, arus 1,1 kA masuk daerah tunda panjang Q1 (±1,4 s), sementara F1 memutus dalam 10 ms. Menambah Isd 6 × Ir dengan tsd 0,1 s tetap selektif: Q1 menunggu 100 ms, cukup bagi F1 untuk memutus lebih dulu, tetapi gangguan di rel induknya sendiri diputus Q1 jauh lebih cepat daripada tunda panjang.'
    },
    {
      id: 'p-sel-rcd', level: 4, judul: 'RCD bertingkat: tipe S di induk',
      tujuan: 'Gangguan ke badan di sirkit kotak kontak membuat RCD induk 300 mA ikut trip bersama RCD 30 mA. Setel Q1 agar hanya Q2 yang trip.',
      konteks: 'Dua RCD jenis umum yang bertingkat memutus hampir bersamaan pada arus gangguan besar, berapa pun IΔn-nya. RCD tipe S punya tunda waktu sehingga RCD cabang sempat memutus lebih dulu. Syarat lazimnya: induk tipe S dan IΔn induk paling sedikit tiga kali IΔn cabang.',
      petunjuk: ['Klik Q1, ubah Jenis menjadi S.', 'Uji: Buat gangguan isolasi di E1 (sirkit Q2).', 'Penerangan E2 di sirkit F2 harus tetap menyala.'],
      bagian: b(TT, 'Q1 rcd 70 150 idn=300 jenis=umum', 'Q2 rcd 190 150 idn=30', 'F1 mcbk1 290 150 rating=16 kurva=C', 'F2 mcbk1 360 150 rating=10 kurva=B',
        'W1 kabel 60 340 panjang=15 luas=2.5', 'W2 kabel 300 340 panjang=15 luas=1.5', 'E1 alat 55 520 daya=2000 label=Kotak_kontak', 'E2 alat 295 520 daya=300 label=Penerangan', 'RA elektroda 480 340 ra=30'),
      awal: j('S.L-Q1.1 S.N-Q1.N1 Q1.2-Q2.1 Q1.N2-Q2.N1 Q2.2-F1.1 Q2.N2-W1.N1 F1.2-W1.L1 Q1.2-F2.1 Q1.N2-W2.N1 F2.2-W2.L1 RA.E-W1.PE1 RA.E-W2.PE1', ALAT1, ALAT2),
      solusi: j('S.L-Q1.1 S.N-Q1.N1 Q1.2-Q2.1 Q1.N2-Q2.N1 Q2.2-F1.1 Q2.N2-W1.N1 F1.2-W1.L1 Q1.2-F2.1 Q1.N2-W2.N1 F2.2-W2.L1 RA.E-W1.PE1 RA.E-W2.PE1', ALAT1, ALAT2),
      ubah: [['Q1', 'jenis', 'S']],
      uji: [
        { harap: [{ alat: 'E1', nyala: true }, { alat: 'E2', nyala: true }], pesan: 'Kedua sirkit harus menyala.' },
        { aksi: ['E1', 'gangguan', true], tunggu: 0.6 },
        { harap: [{ putusDalam: 'Q2', maks: 0.2 }, { tidakTrip: 'Q1' }, { alat: 'E2', nyala: true }], pesan: 'Hanya Q2 yang boleh trip. Penerangan di belakang Q1 harus tetap menyala.' }
      ],
      penjelasan: 'Arus gangguan ±6,4 A. RCD 30 mA memutus dalam ±25 ms. RCD tipe S menunggu paling sedikit 130 ms, sehingga gangguan sudah hilang sebelum ia memutus.'
    },
    {
      id: 'p-sel-sekring', level: 4, judul: 'Sekring induk terlalu kecil',
      tujuan: 'Sekring utama F0 25 A putus bersama MCB cabang saat hubung singkat ±610 A. Pilih rating F0 agar hanya MCB cabang yang memutus.',
      konteks: 'Sekring gG pada arus besar bisa melebur dalam beberapa milidetik, lebih cepat dari MCB. Sekring induk harus cukup besar agar kurvanya berada di atas kurva MCB cabang pada arus gangguan yang mungkin terjadi.',
      petunjuk: ['Klik F0, ubah Rating.', 'Buka grafik Kurva I–t dan baca waktu lebur sekring pada ±610 A.', 'Waktu sekring harus jelas lebih lama dari 10 ms MCB.'],
      bagian: b('S trafoTN 60 0 ze=0.15', 'F0 sekring 70 150 rating=25', 'F1 mcbk1 190 150 rating=16 kurva=B', 'F2 mcbk1 260 150 rating=10 kurva=B',
        'W1 kabel 60 330 panjang=12 luas=2.5', 'W2 kabel 300 330 panjang=15 luas=1.5', 'E1 alat 55 520 daya=2000 label=Kotak_kontak', 'E2 alat 295 520 daya=300 label=Penerangan', 'G1 gangguan 200 530'),
      awal: j('S.L-F0.1 F0.2-F1.1 F0.2-F2.1 F1.2-W1.L1 F2.2-W2.L1', NPE1, 'S.N-W2.N1 S.PE-W2.PE1', ALAT1, ALAT2, 'W1.L2-G1.A W1.N2-G1.B'),
      solusi: j('S.L-F0.1 F0.2-F1.1 F0.2-F2.1 F1.2-W1.L1 F2.2-W2.L1', NPE1, 'S.N-W2.N1 S.PE-W2.PE1', ALAT1, ALAT2, 'W1.L2-G1.A W1.N2-G1.B'),
      ubah: [['F0', 'rating', 63]],
      uji: [
        { tuas: ['G1', true], tunggu: 0.4 },
        { harap: [{ trip: 'F1' }, { tidakTrip: 'F0' }, { alat: 'E2', nyala: true }], pesan: 'Hanya F1 yang boleh memutus. Sekring induk ikut putus bila kurvanya terlalu rendah.' }
      ],
      penjelasan: 'Sekring 25 A melebur dalam ±9 ms pada 610 A, sama cepat dengan MCB. Sekring 63 A baru melebur sesudah ±150 ms, jadi MCB F1 jelas lebih dulu. Untuk sekring bertingkat, pabrikan biasanya menyarankan perbandingan rating minimal sekitar 1,6 : 1.'
    },

    /* ===================== LEVEL 5: RELAI PROTEKSI DAN MENCARI GANGGUAN ===================== */
    {
      id: 'p-ocr', level: 5, judul: 'Relai OCR: setel Is dan TMS',
      tujuan: 'Relai OCR Q1 memutus feeder pemanas 39 A setelah beberapa detik, padahal bebannya normal. Setel Is agar beban normal aman, tetapi beban lebih dua pemanas (78 A) tetap diputus.',
      konteks: 'Relai arus lebih (OCR) kurva standard inverse menghitung waktu trip t = TMS × 0,14 ÷ ((I/Is)^0,02 − 1). Is (arus pickup) dipilih di atas arus beban maksimum dengan cadangan, biasanya 1,1–1,5 ×. TMS menggeser kurva naik atau turun untuk koordinasi dengan relai lain.',
      petunjuk: ['Klik Q1, ubah Is OCR.', 'Beban normal 39 A: Is harus di atas ±43 A.', 'Saat simulasi, nyalakan E2 untuk membuat beban lebih dan lihat waktu tripnya.'],
      bagian: b(TN3, 'Q1 pmt 80 140 is=30 tms=0.1 ib=0 io=0', "W1 kabel3 75 340 panjang=30 luas=10", 'E1 beban3 0 520 daya=27 label=Pemanas_1', 'E2 beban3 200 520 daya=27 on=false label=Pemanas_2'),
      awal: j("S.L1-Q1.1 S.L2-Q1.3 S.L3-Q1.5 S.N-Q1.N1 Q1.2-W1.L1 Q1.4-W1.L2 Q1.6-W1.L3 Q1.N2-W1.N S.PE-W1.PE W1.L1'-E1.L1 W1.L2'-E1.L2 W1.L3'-E1.L3 W1.N'-E1.N W1.PE'-E1.PE W1.L1'-E2.L1 W1.L2'-E2.L2 W1.L3'-E2.L3 W1.N'-E2.N W1.PE'-E2.PE"),
      solusi: j("S.L1-Q1.1 S.L2-Q1.3 S.L3-Q1.5 S.N-Q1.N1 Q1.2-W1.L1 Q1.4-W1.L2 Q1.6-W1.L3 Q1.N2-W1.N S.PE-W1.PE W1.L1'-E1.L1 W1.L2'-E1.L2 W1.L3'-E1.L3 W1.N'-E1.N W1.PE'-E1.PE W1.L1'-E2.L1 W1.L2'-E2.L2 W1.L3'-E2.L3 W1.N'-E2.N W1.PE'-E2.PE"),
      ubah: [['Q1', 'is', 50]],
      uji: [
        { harap: [{ setelan: ['Q1', 'is'], min: 43 }], pesan: 'Is harus di atas arus beban normal dengan cadangan: paling sedikit ±1,1 × 39 A.' },
        { tunggu: 20 },
        { harap: [{ tidakTrip: 'Q1' }, { teg: ['E1.L1', 'E1.N'], min: 200 }], pesan: 'Beban normal 39 A tidak boleh membuat relai trip.' },
        { tuas: ['E2', true], tunggu: 8 },
        { harap: [{ trip: 'Q1' }], pesan: 'Beban lebih 78 A harus diputus relai dalam beberapa detik. Is terlalu tinggi membuat beban lebih tidak terdeteksi.' }
      ],
      penjelasan: 'Dengan Is 50 A dan TMS 0,1, beban lebih ±75 A (1,5 × Is, sedikit di bawah 78 A karena susut tegangan) diputus dalam ±1,7 s. Is 80 A tidak akan pernah melihat beban lebih ini. TMS yang lebih besar memperlambat semua waktu trip, berguna bila ada relai lain di hilir yang harus bekerja lebih dulu.'
    },
    {
      id: 'p-gfr', level: 5, judul: 'Relai GFR: gangguan tanah kecil',
      tujuan: 'Gangguan isolasi lewat resistansi 20 Ω di pemanas hanya menambah ±11 A. OCR tidak bereaksi. Aktifkan GFR Q1 agar gangguan ini diputus dalam 0,5 s.',
      konteks: 'Gangguan tanah lewat resistansi (isolasi lembap, busur kecil) sering terlalu kecil untuk OCR karena bercampur dengan arus beban. Relai gangguan tanah (GFR) mengukur jumlah vektor arus tiga fasa dan netral: dalam keadaan sehat nol, saat ada arus ke PE terbaca langsung.',
      petunjuk: ['Klik Q1, ubah Io GFR (misalnya 5 A) dan t GFR.', 'Saat simulasi, pakai Gangguan L1 ke badan di kartu ini.', 'Io harus di bawah arus gangguan ±11 A tetapi di atas arus bocor normal.'],
      bagian: b(TN3, 'Q1 pmt 80 140 is=50 tms=0.1 ib=0 io=0 to=0.3', "W1 kabel3 75 340 panjang=30 luas=10", 'E1 beban3 70 520 daya=27 rf=20 label=Pemanas'),
      awal: j("S.L1-Q1.1 S.L2-Q1.3 S.L3-Q1.5 S.N-Q1.N1 Q1.2-W1.L1 Q1.4-W1.L2 Q1.6-W1.L3 Q1.N2-W1.N S.PE-W1.PE W1.L1'-E1.L1 W1.L2'-E1.L2 W1.L3'-E1.L3 W1.N'-E1.N W1.PE'-E1.PE"),
      solusi: j("S.L1-Q1.1 S.L2-Q1.3 S.L3-Q1.5 S.N-Q1.N1 Q1.2-W1.L1 Q1.4-W1.L2 Q1.6-W1.L3 Q1.N2-W1.N S.PE-W1.PE W1.L1'-E1.L1 W1.L2'-E1.L2 W1.L3'-E1.L3 W1.N'-E1.N W1.PE'-E1.PE"),
      ubah: [['Q1', 'io', 5]],
      uji: [
        { tunggu: 5 },
        { harap: [{ tidakTrip: 'Q1' }], pesan: 'Dalam keadaan normal relai tidak boleh trip.' },
        { aksi: ['E1', 'gangguan', true], tunggu: 0.8 },
        { harap: [{ putusDalam: 'Q1', maks: 0.5 }], pesan: 'Gangguan tanah ±11 A harus diputus dalam 0,5 s.' }
      ],
      penjelasan: 'GFR 5 A dengan tunda 0,3 s memutus gangguan ini, sementara OCR melihat arus fasa L1 hanya ±50 A, di bawah ambang kerjanya (1,1 × Is). Tunda waktu GFR dipilih cukup panjang agar arus sesaat saat menyalakan beban tidak memicunya.'
    },
    {
      id: 'p-gfr-netral', level: 5, judul: 'Gangguan: GFR trip tanpa gangguan',
      tujuan: 'GFR Q1 trip setiap kali beban 1 fasa E2 menyala, padahal tidak ada gangguan. Temukan kesalahan pengawatan netralnya.',
      konteks: 'Pada sistem empat kawat, GFR yang hanya melihat tiga fasa akan membaca arus beban tak seimbang sebagai arus bocor. Netral harus ikut lewat trafo arus relai (atau PMT empat kutub) agar jumlah vektornya benar-benar nol saat sehat.',
      petunjuk: ['Nyalakan simulasi, perhatikan pesan GFR.', 'Ke mana netral kabel W1 tersambung? Lewat Q1:N2 atau langsung dari sumber?', 'Netral beban harus lewat Q1:N1 → Q1:N2.'],
      bagian: b(TN3, 'Q1 pmt 80 140 is=50 tms=0.1 ib=0 io=5 to=0.3', "W1 kabel3 75 340 panjang=30 luas=10", 'E1 beban3 0 520 daya=15 rf=20 label=Pemanas', 'E2 alat 220 520 daya=2000 label=Pompa_1_fasa'),
      awal: j("S.L1-Q1.1 S.L2-Q1.3 S.L3-Q1.5 S.N-Q1.N1 Q1.2-W1.L1 Q1.4-W1.L2 Q1.6-W1.L3 S.N-W1.N S.PE-W1.PE W1.L1'-E1.L1 W1.L2'-E1.L2 W1.L3'-E1.L3 W1.N'-E1.N W1.PE'-E1.PE W1.L1'-E2.L W1.N'-E2.N W1.PE'-E2.PE"),
      solusi: j("S.L1-Q1.1 S.L2-Q1.3 S.L3-Q1.5 S.N-Q1.N1 Q1.2-W1.L1 Q1.4-W1.L2 Q1.6-W1.L3 Q1.N2-W1.N S.PE-W1.PE W1.L1'-E1.L1 W1.L2'-E1.L2 W1.L3'-E1.L3 W1.N'-E1.N W1.PE'-E1.PE W1.L1'-E2.L W1.N'-E2.N W1.PE'-E2.PE"),
      gangguan: true,
      uji: [
        { tunggu: 3 },
        { harap: [{ tidakTrip: 'Q1' }, { alat: 'E2', nyala: true }], pesan: 'Beban 1 fasa tidak boleh membuat GFR trip.' },
        { aksi: ['E1', 'gangguan', true], tunggu: 0.8 },
        { harap: [{ trip: 'Q1' }], pesan: 'Gangguan tanah sungguhan tetap harus diputus GFR.' }
      ],
      penjelasan: 'Arus ±8,3 A pompa kembali lewat netral yang tidak dilihat relai, jadi GFR membaca ±8,3 A arus sisa, di atas setelan 5 A. Setelah netral lewat Q1, arus sisa saat sehat kembali nol.'
    },
    {
      id: 'p-cari-bocor', level: 5, judul: 'Gangguan: RCD dapur sering trip',
      tujuan: 'RCD sirkit dapur trip sendiri. Salah satu dari tiga alat isolasinya melemah. Lepas alat yang bocor dari sirkit, sisakan dua alat yang sehat.',
      konteks: 'Isolasi elemen pemanas yang lembap atau retak mengalirkan arus kecil ke badan alat dan PE. Cara aman mencarinya: cabut alat satu per satu dan amati RCD, lalu ukur resistansi isolasi alat yang dicurigai saat padam. RCD tidak boleh dilompati atau diganti yang kurang peka.',
      petunjuk: ['Jalankan simulasi: RCD trip.', 'Lepas kabel L satu alat, simulasikan lagi. Ulangi sampai RCD bertahan.', 'Saat padam, ukur Ω antara L dan PE alat yang dicabut: isolasi yang baik terbaca OL.'],
      bagian: b(TN, 'Q1 rcd 70 150 idn=30', 'F1 mcbk1 190 150 rating=16 kurva=C', 'W1 kabel 180 330 panjang=10 luas=2.5',
        'E1 alat 0 520 daya=150 label=Kulkas', 'E2 alat 170 520 daya=500 isolasi=8000 label=Dispenser', 'E3 alat 340 520 daya=700 label=Rice_cooker'),
      awal: j('S.L-Q1.1 Q1.2-F1.1 F1.2-W1.L1 S.N-Q1.N1 Q1.N2-W1.N1 S.PE-W1.PE1', ALAT1, 'W1.L2-E2.L W1.N2-E2.N W1.PE2-E2.PE W1.L2-E3.L W1.N2-E3.N W1.PE2-E3.PE'),
      solusi: j('S.L-Q1.1 Q1.2-F1.1 F1.2-W1.L1 S.N-Q1.N1 Q1.N2-W1.N1 S.PE-W1.PE1', ALAT1, 'W1.L2-E3.L W1.N2-E3.N W1.PE2-E3.PE'),
      gangguan: true,
      uji: [
        { tunggu: 5 },
        { harap: [{ tidakTrip: 'Q1' }], pesan: 'RCD masih trip: alat yang bocor masih tersambung.' },
        { harap: [{ alat: 'E1', nyala: true }, { alat: 'E3', nyala: true }], pesan: 'Kulkas dan rice cooker harus tetap menyala. Lepas hanya alat yang bocor.' }
      ],
      penjelasan: 'Dispenser dengan isolasi 8 kΩ mengalirkan ±28 mA ke PE, melewati ambang trip RCD 30 mA. Alat itu harus diperbaiki atau diganti. Sampai saat itu, jangan dipakai di sirkit mana pun.'
    },
    {
      id: 'p-serah-terima', level: 5, judul: 'Uji sebelum serah terima (TT)',
      tujuan: 'Rangkai PHB rumah sistem TT lengkap: RCD utama, dua MCB, rel N, rel PE ke elektroda. Lalu uji RCD dengan alat uji dan uji gangguan ke badan.',
      konteks: 'Sebelum instalasi diserahkan, pemasang menguji kontinuitas PE, resistansi pembumian, dan kerja RCD, lalu mencatat hasilnya. Simulator memeriksa urutan yang sama: PE tersambung ke elektroda, RCD trip ≤ 300 ms pada 1 × IΔn dan ≤ 40 ms pada 5 × IΔn, dan gangguan ke badan diputus dalam 0,2 s.',
      petunjuk: ['S:L → Q1:1, S:N → Q1:N1, Q1:2 → F1:1 dan F2:1, Q1:N2 → XN:1.', 'RA:E → XPE:1.', 'F1 → W1 (penerangan E1), F2 → W2 (kotak kontak, alat uji T1). N dari XN, PE dari XPE.', 'Uji: alat uji 1 × dan 5 × IΔn, lalu gangguan isolasi di E1.'],
      bagian: b(TT, 'Q1 rcd 70 150 idn=30', 'F1 mcbk1 190 150 rating=10 kurva=B', 'F2 mcbk1 260 150 rating=16 kurva=C', 'XN rel 360 160 jenis=N', 'XPE rel 360 240 jenis=PE', 'RA elektroda 600 240 ra=30',
        'W1 kabel 60 360 panjang=15 luas=1.5', 'W2 kabel 300 360 panjang=20 luas=2.5', 'E1 alat 55 540 daya=300 label=Penerangan', 'T1 penguji 295 540 kali=1 idn=30'),
      awal: '',
      solusi: j('S.L-Q1.1 S.N-Q1.N1 Q1.2-F1.1 Q1.2-F2.1 Q1.N2-XN.1 RA.E-XPE.1 F1.2-W1.L1 XN.2-W1.N1 XPE.2-W1.PE1 F2.2-W2.L1 XN.3-W2.N1 XPE.3-W2.PE1', ALAT1, 'W2.L2-T1.L W2.N2-T1.N W2.PE2-T1.PE'),
      uji: [
        { harap: [{ sambung: ['RA.E', 'W1.PE1'] }, { sambung: ['RA.E', 'W2.PE1'] }], pesan: 'PE semua sirkit harus tersambung ke elektroda lewat rel PE.' },
        { harap: [{ alat: 'E1', nyala: true }, { trip: false }], pesan: 'Penerangan harus menyala tanpa trip.' },
        { setel: ['T1', 'kali', 1] }, { aksi: ['T1', 'uji'], tunggu: 0.8 },
        { harap: [{ ujiRcd: 'T1', kali: 1, maks: 0.3 }], pesan: 'Uji 1 × IΔn: RCD harus trip dalam 300 ms.' },
        { tuas: ['Q1', true], tunggu: 0.3 },
        { setel: ['T1', 'kali', 5] }, { aksi: ['T1', 'uji'], tunggu: 0.8 },
        { harap: [{ ujiRcd: 'T1', kali: 5, maks: 0.04 }], pesan: 'Uji 5 × IΔn: RCD harus trip dalam 40 ms.' },
        { tuas: ['Q1', true], tunggu: 0.5 },
        { aksi: ['E1', 'gangguan', true], tunggu: 0.6 },
        { harap: [{ putusDalam: 'Q1', maks: 0.2 }, { sentuh: 'E1', maks: 50 }], pesan: 'Gangguan ke badan harus diputus dalam 0,2 s.' }
      ],
      penjelasan: 'Instalasi ini lulus uji fungsi. Di lapangan, hasil ukur RA, waktu trip RCD, dan kontinuitas PE dicatat di lembar uji, lalu diperiksa ulang secara berkala. Tombol T sebaiknya ditekan pemilik rumah tiap beberapa bulan.'
    }
  ];

  const LEVEL = [
    { no: 1, judul: 'Arus lebih', ringkas: 'MCB di fasa, rating Ib ≤ In ≤ Iz, hubung singkat, sekring, kurva B/C/D.' },
    { no: 2, judul: 'Arus bocor dan RCD', ringkas: 'PE ke badan, memasang RCD, netral salah, uji RCD, arus bocor tetap.' },
    { no: 3, judul: 'Sistem TN dan TT', ringkas: 'Waktu putus 0,4 s dan 0,2 s, elektroda, RA × IΔn, N–PE tertukar, PHB rumah.' },
    { no: 4, judul: 'Selektivitas bertingkat', ringkas: 'MCB bertingkat, MCCB tunda singkat, RCD tipe S, sekring induk.' },
    { no: 5, judul: 'Relai dan mencari gangguan', ringkas: 'OCR standard inverse, GFR, netral lewat CT, alat bocor, uji serah terima.' }
  ];

  // Kuis per level: lulus bila minimal 4 dari 5 benar.
  const KUIS = {
    1: [
      { t: 'MCB 16 A kurva C dijamin trip seketika paling lambat pada arus…', p: ['32 A', '80 A', '160 A', '320 A'], b: 2, x: 'Kurva C trip seketika di 5–10 × In. Nilai yang dijamin adalah batas atasnya: 10 × 16 A = 160 A.' },
      { t: 'Syarat memilih pengaman beban lebih untuk sebuah kabel adalah…', p: ['In ≥ Iz', 'Ib ≤ In ≤ Iz', 'In = 2 × Ib', 'In ≤ Ib'], b: 1, x: 'Rating pengaman di antara arus beban (Ib) dan kemampuan hantar arus kabel (Iz).' },
      { t: 'Mengapa sekring tidak boleh dipasang di netral saja?', p: ['Netral tidak membawa arus', 'Setelah sekring putus, alat tetap tersambung ke fasa dan bertegangan', 'Sekring di netral lebih cepat putus', 'Agar kabel lebih hemat'], b: 1, x: 'Pengaman harus memutus fasa supaya semua bagian di hilirnya bebas tegangan.' },
      { t: 'Pompa air membuat MCB B10 trip setiap kali start, padahal arus kerjanya 7,8 A. Langkah yang tepat…', p: ['Ganti MCB 32 A', 'Ganti ke kurva C dengan rating yang sama', 'Lompati MCB-nya', 'Ganti kabel lebih kecil'], b: 1, x: 'Arus awal motor melewati ambang seketika kurva B. Kurva C tetap melindungi kabel dengan rating yang sama.' },
      { t: 'Setelah sekring putus karena hubung singkat, langkah pertama adalah…', p: ['Pasang patron lebih besar', 'Cari dan hilangkan penyebabnya, lalu ganti patron dengan rating sama', 'Sambung dengan kawat sementara', 'Tunggu dingin lalu tekan reset'], b: 1, x: 'Patron lebih besar atau kawat menghilangkan proteksi. Sekring tidak punya tombol reset.' }
    ],
    2: [
      { t: 'RCD bekerja dengan membandingkan…', p: ['Arus fasa dengan ratingnya', 'Arus yang pergi lewat fasa dan yang kembali lewat netral', 'Tegangan fasa dan netral', 'Suhu kontaknya'], b: 1, x: 'Selisih kedua arus adalah arus yang bocor ke bumi atau lewat tubuh orang.' },
      { t: 'RCD trip setiap kali pemanas yang sehat dinyalakan. Penyebab paling mungkin…', p: ['RCD terlalu besar', 'Netral beban tidak lewat RCD atau tercampur netral sirkit lain', 'Kabel terlalu besar', 'MCB rusak'], b: 1, x: 'Arus beban yang kembali di luar RCD terbaca sebagai arus bocor.' },
      { t: 'Pada arus sisa 1 × IΔn, RCD jenis umum harus trip paling lambat dalam…', p: ['40 ms', '300 ms', '1 s', '5 s'], b: 1, x: 'Batas standar produk RCD umum: 300 ms pada 1 × IΔn dan 40 ms pada 5 × IΔn.' },
      { t: 'Pada uji 0,5 × IΔn, RCD yang baik…', p: ['Harus trip dalam 40 ms', 'Tidak boleh trip', 'Harus trip dalam 300 ms', 'Berbunyi'], b: 1, x: 'Di bawah setengah IΔn RCD tidak boleh trip. Yang trip terlalu peka dan rawan trip palsu.' },
      { t: 'RCCB (RCD tanpa proteksi arus lebih) melindungi dari…', p: ['Hubung singkat L–N', 'Beban lebih', 'Arus bocor ke bumi atau lewat tubuh orang', 'Tegangan lebih'], b: 2, x: 'Hubung singkat L–N tidak menimbulkan arus sisa. RCCB selalu perlu MCB atau sekring di depannya.' }
    ],
    3: [
      { t: 'Pada sistem TN-C-S, arus gangguan fasa ke badan alat kembali ke sumber lewat…', p: ['Tanah', 'Penghantar PE', 'Netral alat', 'Udara'], b: 1, x: 'PE tersambung ke titik bintang trafo, jadi gangguan menjadi hubung singkat fasa–PE dengan arus besar.' },
      { t: 'Mengapa instalasi sistem TT praktis selalu memerlukan RCD?', p: ['Arus gangguan dibatasi resistansi tanah sehingga terlalu kecil untuk membuat MCB trip', 'RCD lebih murah dari MCB', 'Karena tidak ada netral', 'Supaya lampu lebih terang'], b: 0, x: 'Dengan RA dan RB puluhan ohm, arus gangguan hanya beberapa ampere.' },
      { t: 'Syarat sistem TT: RA × IΔn ≤ 50 V. Dengan RA 1.500 Ω, IΔn terbesar yang memenuhi adalah…', p: ['300 mA', '100 mA', '30 mA', '500 mA'], b: 2, x: '1.500 × 0,03 = 45 V. RCD 100 mA memberi 150 V.' },
      { t: 'Waktu putus maksimum sirkit akhir sampai 32 A pada sistem TN 230 V adalah…', p: ['0,2 s', '0,4 s', '1 s', '5 s'], b: 1, x: 'Tabel waktu putus PUIL 2011 / IEC 60364-4-41: TN 0,4 s, TT 0,2 s untuk 230 V.' },
      { t: 'Kabel sirkit diperpanjang dari 20 m menjadi 60 m. Akibatnya terhadap proteksi gangguan…', p: ['Arus gangguan naik', 'Impedans loop naik, arus gangguan turun, MCB bisa terlambat trip', 'Tidak berpengaruh', 'RCD berhenti bekerja'], b: 1, x: 'Zs naik sebanding panjang kabel. Periksa Zs × Ia ≤ U0 setiap kali sirkit diperpanjang.' }
    ],
    4: [
      { t: 'Selektivitas berarti…', p: ['Semua pengaman trip bersamaan', 'Hanya pengaman terdekat dengan gangguan yang trip', 'Pengaman induk selalu trip dulu', 'Pengaman tanpa kurva'], b: 1, x: 'Sirkit lain tetap menyala dan lokasi gangguan langsung terlihat.' },
      { t: 'MCB C32 mencatu MCB C16. Arus gangguan di sirkit C16 400 A. Yang terjadi…', p: ['Hanya C16 trip', 'Keduanya bisa trip karena 400 A melewati ambang seketika keduanya', 'Hanya C32 trip', 'Tidak ada yang trip'], b: 1, x: 'Ambang C32 adalah 320 A. Di atasnya keduanya trip seketika.' },
      { t: 'Agar RCD 300 mA di induk selektif terhadap RCD 30 mA di cabang, RCD induk dipilih…', p: ['Tipe S (tertunda) dengan IΔn paling sedikit tiga kali cabang', 'IΔn sama 30 mA', 'Tipe umum 10 mA', 'Tanpa RCD induk'], b: 0, x: 'Tunda waktu tipe S memberi kesempatan RCD cabang memutus lebih dulu.' },
      { t: 'MCCB induk trip bersama MCB cabang saat hubung singkat 1,1 kA. Setelan yang paling membantu…', p: ['Turunkan Ir', 'Naikkan Ii di atas arus gangguan cabang, atau pakai tunda singkat Isd/tsd', 'Matikan semua proteksi MCCB', 'Ganti MCB cabang dengan rating lebih besar'], b: 1, x: 'Daerah seketika MCCB tidak bisa dibedakan dari MCB. Tunda singkat memberi jeda.' },
      { t: 'Sekring induk gG 25 A putus bersama MCB B16 cabang. Perbaikannya…', p: ['Sekring induk dengan rating cukup besar sehingga kurvanya di atas MCB pada arus gangguan itu', 'Sekring induk 16 A', 'Lepas sekring induk', 'Ganti MCB dengan kurva D'], b: 0, x: 'Bandingkan kurva pada arus gangguan yang mungkin terjadi, atau pakai tabel selektivitas pabrikan.' }
    ],
    5: [
      { t: 'Pada kurva standard inverse, menaikkan TMS membuat relai…', p: ['Lebih cepat', 'Lebih lambat pada semua arus', 'Tidak berubah', 'Pickup-nya naik'], b: 1, x: 'Waktu trip sebanding TMS. Is menentukan pickup, TMS menggeser kurva naik-turun.' },
      { t: 'Setelan Is OCR untuk feeder dengan beban maksimum 39 A sebaiknya…', p: ['30 A', 'Sedikit di atas beban maksimum, misalnya 50 A', 'Persis 39 A', '200 A'], b: 1, x: 'Is di bawah beban membuat trip palsu, Is terlalu tinggi membuat beban lebih tidak terdeteksi.' },
      { t: 'Relai GFR mengukur…', p: ['Arus fasa terbesar', 'Jumlah vektor arus tiga fasa dan netral (arus sisa)', 'Tegangan netral', 'Daya aktif'], b: 1, x: 'Dalam keadaan sehat jumlahnya nol. Arus yang mengalir ke PE atau tanah membuatnya tidak nol.' },
      { t: 'GFR trip padahal tidak ada gangguan, hanya beban 1 fasa tak seimbang. Penyebabnya…', p: ['Netral tidak lewat CT relai', 'TMS terlalu kecil', 'Is terlalu besar', 'Kabel terlalu besar'], b: 0, x: 'Arus netral yang tidak dilihat relai terbaca sebagai arus sisa.' },
      { t: 'RCD sirkit dapur sering trip. Cara aman mencari alat penyebabnya…', p: ['Lompati RCD sementara', 'Cabut alat satu per satu sambil mengamati RCD, lalu ukur isolasi alat yang dicurigai', 'Ganti RCD 300 mA', 'Lepas PE semua alat'], b: 1, x: 'Proteksi tidak boleh dilemahkan. Alat yang isolasinya rendah diperbaiki atau diganti.' }
    ]
  };

  root.BENGKEL_LAB_PROTEKSI = {
    id: 'proteksi', judul: 'Lab Proteksi & Switchgear', ringkas: 'MCB, sekring, RCD, MCCB, dan relai OCR/GFR di sistem TN dan TT: arus gangguan, waktu putus, uji RCD, dan selektivitas bertingkat.',
    gratis: false, level: LEVEL, misi: MISI, kuis: KUIS
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.BENGKEL_LAB_PROTEKSI;
})(typeof window !== 'undefined' ? window : globalThis);
