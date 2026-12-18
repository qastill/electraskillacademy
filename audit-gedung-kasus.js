/*
 * audit-gedung-kasus.js
 * Empat kasus latihan berpenilaian untuk Praktikum Audit Energi Gedung.
 * Semua gedung, nama, dan angka fiktif, disusun agar wajar untuk Indonesia.
 * Kunci jawaban dihitung oleh audit-gedung-engine.js dari data ini.
 */
(function (root) {
  const E = (typeof module === 'object' && module.exports) ? require('./audit-gedung-engine.js') : root.AuditGedung;
  const J24 = { jam: 24, hari: 7, minggu: 52 };

  const kasus = [
    {
      id: 'kantor',
      judul: 'Kantor sewa kelas B',
      ringkas: 'Gedung 10 lantai di Jakarta Selatan. Chiller tua berpendingin udara, kantor terbuka masih memakai TL T8, setpoint 22 °C.',
      tingkatSulit: 'Dasar',
      pilihanEcm: ['setpoint', 'led', 'sensor', 'vsdAhu', 'chillerBaru', 'chillerVsd', 'acBaru', 'bms', 'heatPump'],
      paybackEcm: 'led',
      catatanLapangan: [
        'Pengelola menyetel AC 22 °C karena ada keluhan penyewa di lantai atas pada siang hari.',
        'Dua chiller berpendingin udara dipasang 2009, sudah memakai VSD kompresor sejak 2019.',
        'BMS terpasang, tetapi jadwal dan setpoint diatur manual oleh teknisi.',
        'Ruang server dan pos jaga memakai AC split yang menyala 24 jam.',
      ],
      data: {
        v: 1,
        gedung: { nama: 'Wisma Arunika (fiktif)', alamat: 'Jl. Kenanga Raya 18', kota: 'Jakarta Selatan', tipe: 'kantor', subtipe: 'Kelas B', tahun: 2009, gfa: 12000, luasAC: 9000, lantaiAtas: 10, lantaiBawah: 2, tagihan: 2093000 },
        jadwal: { penghuni: 900, jam: 11, hari: 5, minggu: 52, setpoint: 22, pvMode: 'tidak', pvPersen: '', pvKwh: '', bms: 'ya' },
        pendingin: [
          { tipe: 'chillerUdara', nama: 'Chiller 1–2 (atap)', tahun: 2009, refrigeran: 'R-22', kg: 150, kapTr: 180, unit: 2, efMetrik: 'kwtr', efNilai: 1.35, beban: 65, auxKw: 30, vsd: 'ya', bocor: 10, jam: 11, hari: 5, minggu: 52 },
          { tipe: 'split', nama: 'Ruang server dan pos jaga', tahun: 2012, refrigeran: 'R-22', kg: 1, kap: 12000, kapSat: 'btu', unit: 8, efMetrik: 'eer_btu', efNilai: 9.0, beban: 80, bocor: 10, ...J24 },
        ],
        ventilasi: [
          { tipe: 'ahu', nama: 'AHU per lantai', unit: 10, metode: 'daya', dayaKw: 5.5, vsd: 'tidak', dcv: 'tidak', kritis: 'tidak', jam: 11, hari: 5, minggu: 52 },
          { tipe: 'kipas', nama: 'Exhaust toilet', unit: 20, dayaW: 250, jam: 11, hari: 5, minggu: 52 },
        ],
        cahaya: [
          { ruang: 'kantor_kerja', nama: 'Kantor terbuka lt. 1–10', luas: 6500, lampu: 'tl_t8', fixture: 848, tabung: 2, watt: 46, sensor: 'tidak', jam: 11, hari: 5, minggu: 52 },
          { ruang: 'koridor', nama: 'Koridor dan lobi', luas: 1800, lampu: 'cfl', fixture: 450, tabung: 1, watt: 20, sensor: 'tidak', jam: 12, hari: 7, minggu: 52 },
          { ruang: 'rapat', nama: 'Ruang rapat', luas: 600, lampu: 'led_panel', fixture: 90, tabung: 1, watt: 36, sensor: 'tidak', jam: 11, hari: 5, minggu: 52 },
          { ruang: 'toilet', nama: 'Toilet', luas: 400, lampu: 'led_down', fixture: 120, tabung: 1, watt: 12, sensor: 'ya', jam: 11, hari: 5, minggu: 52 },
          { ruang: 'parkir', nama: 'Parkir basement', luas: 3000, lampu: 'tl_t8', fixture: 150, tabung: 1, watt: 46, sensor: 'tidak', ...J24 },
        ],
        lift: { lift: 6, vvvf: 'tidak', regen: 'tidak', kwhLift: '', eskalator: 0, dayaEskalator: 4 },
        airPanas: [],
        alat: { mode: 'daftar', persen: '', items: [
          { nama: 'Komputer dan monitor', unit: 850, dayaW: 110, faktor: 100, jam: 9, hari: 5, minggu: 52 },
          { nama: 'Ruang server', unit: 1, dayaW: 15000, faktor: 100, ...J24 },
          { nama: 'Dispenser dan pantry', unit: 20, dayaW: 500, faktor: 100, jam: 11, hari: 5, minggu: 52 },
          { nama: 'Printer dan fotokopi', unit: 25, dayaW: 300, faktor: 100, jam: 9, hari: 5, minggu: 52 },
        ] },
        na: { pendingin: false, ventilasi: false, cahaya: false, lift: false, airPanas: true, alat: false },
        ekon: { tarif: 1114.74, ef: 0.78, hargaLpg: 16000, hargaSolar: 13500, hargaGas: 110000, pakaiTagihan: 'ya' },
      },
    },
    {
      id: 'hotel',
      judul: 'Hotel bintang 4',
      ringkas: 'Hotel 220 kamar di Surabaya yang beroperasi 24 jam. Air panas dari boiler LPG, lampu lobi masih halogen.',
      tingkatSulit: 'Menengah',
      pilihanEcm: ['setpoint', 'led', 'vsdAhu', 'dcv', 'chillerBaru', 'chillerVsd', 'liftVvvf', 'heatPump', 'bms'],
      paybackEcm: 'heatPump',
      paybackInfo: 'Harga LPG Rp16.000/kg, efisiensi boiler 80%, COP pompa kalor 3,3.',
      catatanLapangan: [
        'Pompa air dingin dan menara pendingin berjalan kecepatan penuh 24 jam.',
        'AHU sudah memakai VSD; ballroom memakai jadwal manual.',
        'Lift sudah dimodernisasi (VVVF) pada 2021.',
        'Boiler LPG melayani kamar, dapur, dan binatu. Konsumsi LPG diambil dari faktur pemasok setahun.',
      ],
      data: {
        v: 1,
        gedung: { nama: 'Hotel Laras Samudra (fiktif)', alamat: 'Jl. Pantai Timur 7', kota: 'Surabaya', tipe: 'hotel', subtipe: 'Bintang 4', tahun: 2012, gfa: 18000, luasAC: 13000, lantaiAtas: 12, lantaiBawah: 1, tagihan: 4700000 },
        jadwal: { penghuni: 400, ...J24, setpoint: 23, pvMode: 'tidak', pvPersen: '', pvKwh: '', bms: 'tidak' },
        pendingin: [
          { tipe: 'chillerAir', nama: 'Chiller sentrifugal 1–2', tahun: 2012, refrigeran: 'R-134a', kg: 280, kapTr: 300, unit: 2, efMetrik: 'kwtr', efNilai: 0.72, beban: 50, auxKw: 70, vsd: 'tidak', bocor: 10, ...J24 },
          { tipe: 'split', nama: 'Kantor dan ruang staf', tahun: 2019, refrigeran: 'R-410A', kg: 1.5, kap: 1.5, kapSat: 'ton', unit: 20, efMetrik: 'eer_ww', efNilai: 3.0, beban: 70, bocor: 2, jam: 12, hari: 7, minggu: 52 },
        ],
        ventilasi: [
          { tipe: 'ahu', nama: 'AHU lobi, restoran, ballroom', unit: 8, metode: 'daya', dayaKw: 11, vsd: 'ya', dcv: 'tidak', kritis: 'tidak', jam: 18, hari: 7, minggu: 52 },
          { tipe: 'fcu', nama: 'FCU kamar tamu', unit: 260, dayaW: 60, ...J24 },
          { tipe: 'kipas', nama: 'Exhaust dapur dan toilet', unit: 30, dayaW: 200, ...J24 },
        ],
        cahaya: [
          { ruang: 'hotel_kamar', nama: 'Kamar tamu', luas: 7000, lampu: 'led_bulb', fixture: 1760, tabung: 1, watt: 9, sensor: 'tidak', jam: 8, hari: 7, minggu: 52 },
          { ruang: 'koridor', nama: 'Lobi dan koridor', luas: 2500, lampu: 'halogen', fixture: 380, tabung: 1, watt: 50, sensor: 'tidak', ...J24 },
          { ruang: 'hotel_serbaguna', nama: 'Ballroom', luas: 1200, lampu: 'halogen', fixture: 180, tabung: 1, watt: 50, sensor: 'tidak', jam: 6, hari: 7, minggu: 52 },
          { ruang: 'hotel_makan', nama: 'Restoran', luas: 800, lampu: 'led_down', fixture: 200, tabung: 1, watt: 12, sensor: 'tidak', jam: 16, hari: 7, minggu: 52 },
          { ruang: 'parkir', nama: 'Parkir', luas: 2500, lampu: 'tl_t8', fixture: 110, tabung: 1, watt: 46, sensor: 'tidak', ...J24 },
          { ruang: 'gudang', nama: 'Area servis dan gudang', luas: 1500, lampu: 'tl_t8', fixture: 120, tabung: 2, watt: 46, sensor: 'tidak', jam: 12, hari: 7, minggu: 52 },
        ],
        lift: { lift: 6, vvvf: 'ya', regen: 'tidak', kwhLift: '', eskalator: 0, dayaEskalator: 4 },
        airPanas: [
          { tipe: 'boiler', nama: 'Boiler LPG', unit: 1, bbm: 'lpg', konsumsi: 60000, efisiensi: 80, kapasitasKw: 350, ...J24 },
        ],
        alat: { mode: 'persen', persen: 20, items: [] },
        na: { pendingin: false, ventilasi: false, cahaya: false, lift: false, airPanas: false, alat: false },
        ekon: { tarif: 1114.74, ef: 0.78, hargaLpg: 16000, hargaSolar: 13500, hargaGas: 110000, pakaiTagihan: 'ya' },
      },
    },
    {
      id: 'rs',
      judul: 'Rumah sakit swasta',
      ringkas: 'RS 250 tempat tidur di Semarang. Chiller berpendingin udara tanpa VSD, boiler solar, dan PLTS atap.',
      tingkatSulit: 'Menengah',
      pilihanEcm: ['setpoint', 'led', 'sensor', 'vsdAhu', 'dcv', 'chillerVsd', 'acBaru', 'liftRegen', 'heatPump', 'bms'],
      paybackEcm: 'vsdAhu',
      catatanLapangan: [
        'AHU kamar operasi dan ruang isolasi termasuk ruang kritis: laju udara luarnya tidak boleh diturunkan, jadi DCV tidak boleh dipasang di sana.',
        'PLTS atap menghasilkan 150.000 kWh setahun menurut catatan inverter. Tagihan PLN hanya mencatat impor.',
        'BMS terpasang sejak 2020. Lift sudah memakai penggerak regeneratif.',
        'Setpoint AC 22 °C di semua ruang, termasuk kantor dan ruang tunggu.',
      ],
      data: {
        v: 1,
        gedung: { nama: 'RS Bina Husada Prima (fiktif)', alamat: 'Jl. Merpati 21', kota: 'Semarang', tipe: 'rs', subtipe: 'RS swasta', tahun: 2014, gfa: 20000, luasAC: 15000, lantaiAtas: 8, lantaiBawah: 1, tagihan: 4800000 },
        jadwal: { penghuni: 650, ...J24, setpoint: 22, pvMode: 'kwh', pvPersen: '', pvKwh: 150000, bms: 'ya' },
        pendingin: [
          { tipe: 'chillerUdara', nama: 'Chiller 1–3', tahun: 2014, refrigeran: 'R-410A', kg: 125, kapTr: 150, unit: 3, efMetrik: 'kwtr', efNilai: 1.25, beban: 50, auxKw: 30, vsd: 'tidak', bocor: 10, ...J24 },
          { tipe: 'split', nama: 'Ruang dokter dan administrasi', tahun: 2014, refrigeran: 'R-22', kg: 1, kap: 1, kapSat: 'ton', unit: 40, efMetrik: 'eer_btu', efNilai: 8.5, beban: 70, bocor: 10, jam: 12, hari: 7, minggu: 52 },
        ],
        ventilasi: [
          { tipe: 'ahu', nama: 'AHU umum (rawat inap, poliklinik)', unit: 6, metode: 'daya', dayaKw: 7.5, vsd: 'tidak', dcv: 'tidak', kritis: 'tidak', ...J24 },
          { tipe: 'ahu', nama: 'AHU kamar operasi dan isolasi', unit: 4, metode: 'sfp', aliran: 6000, aliranSat: 'cmh', sfp: 1.1, vsd: 'tidak', dcv: 'tidak', kritis: 'ya', ...J24 },
        ],
        cahaya: [
          { ruang: 'rs_inap', nama: 'Ruang rawat inap', luas: 5000, lampu: 'tl_t8', fixture: 420, tabung: 2, watt: 46, sensor: 'tidak', jam: 16, hari: 7, minggu: 52 },
          { ruang: 'koridor', nama: 'Koridor dan ruang tunggu', luas: 3000, lampu: 'tl_t8', fixture: 300, tabung: 2, watt: 46, sensor: 'tidak', ...J24 },
          { ruang: 'rs_operasi', nama: 'Kamar operasi', luas: 400, lampu: 'led_panel', fixture: 160, tabung: 1, watt: 50, sensor: 'tidak', jam: 10, hari: 7, minggu: 52 },
          { ruang: 'rs_staf', nama: 'Kantor staf', luas: 1200, lampu: 'led_panel', fixture: 220, tabung: 1, watt: 36, sensor: 'ya', jam: 10, hari: 6, minggu: 52 },
          { ruang: 'parkir', nama: 'Parkir', luas: 2000, lampu: 'tl_t8', fixture: 90, tabung: 1, watt: 46, sensor: 'tidak', ...J24 },
        ],
        lift: { lift: 8, vvvf: 'tidak', regen: 'ya', kwhLift: '', eskalator: 0, dayaEskalator: 4 },
        airPanas: [
          { tipe: 'boiler', nama: 'Boiler solar', unit: 1, bbm: 'solar', konsumsi: 45000, efisiensi: 78, kapasitasKw: 200, ...J24 },
        ],
        alat: { mode: 'daftar', persen: '', items: [
          { nama: 'Peralatan medis (radiologi, lab, ICU)', unit: 1, dayaW: 60000, faktor: 40, ...J24 },
          { nama: 'Komputer', unit: 250, dayaW: 120, faktor: 100, jam: 12, hari: 7, minggu: 52 },
          { nama: 'Dapur listrik', unit: 1, dayaW: 40000, faktor: 50, jam: 8, hari: 7, minggu: 52 },
          { nama: 'Binatu', unit: 1, dayaW: 50000, faktor: 60, jam: 10, hari: 7, minggu: 52 },
          { nama: 'Pompa air bersih', unit: 1, dayaW: 15000, faktor: 70, jam: 12, hari: 7, minggu: 52 },
        ] },
        na: { pendingin: false, ventilasi: false, cahaya: false, lift: false, airPanas: false, alat: false },
        ekon: { tarif: 1114.74, ef: 0.78, hargaLpg: 16000, hargaSolar: 13500, hargaGas: 110000, pakaiTagihan: 'ya' },
      },
    },
    {
      id: 'mal',
      judul: 'Pusat belanja',
      ringkas: 'Mal tiga lantai di Bekasi dengan 24 eskalator. Chiller sudah efisien, tetapi lampu koridor metal halide dan area penjualan TL T5. Tagihan mencakup penyewa.',
      tingkatSulit: 'Lanjut',
      pilihanEcm: ['setpoint', 'led', 'sensor', 'vsdAhu', 'dcv', 'chillerBaru', 'chillerVsd', 'liftVvvf', 'heatPump', 'bms'],
      paybackEcm: 'liftVvvf',
      catatanLapangan: [
        'Empat chiller diganti 2020 dengan unit efisien ber-VSD (0,58 kW/TR).',
        'BMS terpasang dan dipakai untuk jadwal AHU, tetapi AHU belum memakai VSD.',
        'Lift penumpang masih memakai kontrol lama tanpa VVVF. Energi lift tidak diukur terpisah.',
        'Tidak ada sistem air panas di area bersama.',
      ],
      data: {
        v: 1,
        gedung: { nama: 'Mal Graha Niaga (fiktif)', alamat: 'Jl. Ahmad Yani 90', kota: 'Bekasi', tipe: 'ritel', subtipe: 'Mal', tahun: 2011, gfa: 40000, luasAC: 30000, lantaiAtas: 3, lantaiBawah: 1, tagihan: 11000000 },
        jadwal: { penghuni: 3000, jam: 12, hari: 7, minggu: 52, setpoint: 24, pvMode: 'tidak', pvPersen: '', pvKwh: '', bms: 'ya' },
        pendingin: [
          { tipe: 'chillerAir', nama: 'Chiller 1–3', tahun: 2020, refrigeran: 'R-134a', kg: 400, kapTr: 500, unit: 4, efMetrik: 'kwtr', efNilai: 0.58, beban: 70, auxKw: 240, vsd: 'ya', bocor: 2, jam: 14, hari: 7, minggu: 52 },
        ],
        ventilasi: [
          { tipe: 'ahu', nama: 'AHU area bersama', unit: 30, metode: 'daya', dayaKw: 7.5, vsd: 'tidak', dcv: 'tidak', kritis: 'tidak', jam: 14, hari: 7, minggu: 52 },
          { tipe: 'kipas', nama: 'Kipas exhaust parkir', unit: 20, dayaW: 5500, jam: 12, hari: 7, minggu: 52 },
        ],
        cahaya: [
          { ruang: 'koridor', nama: 'Koridor mal dan atrium', luas: 8000, lampu: 'metal_halide', fixture: 423, tabung: 1, watt: 170, sensor: 'tidak', jam: 12, hari: 7, minggu: 52 },
          { ruang: 'ritel_jual', nama: 'Area penjualan', luas: 18000, lampu: 'tl_t5', fixture: 1935, tabung: 3, watt: 31, sensor: 'tidak', jam: 12, hari: 7, minggu: 52 },
          { ruang: 'parkir', nama: 'Parkir', luas: 10000, lampu: 'tl_t8', fixture: 330, tabung: 1, watt: 46, sensor: 'tidak', ...J24 },
          { ruang: 'resto_cepat', nama: 'Food court', luas: 3000, lampu: 'led_down', fixture: 600, tabung: 1, watt: 15, sensor: 'tidak', jam: 12, hari: 7, minggu: 52 },
        ],
        lift: { lift: 8, vvvf: 'tidak', regen: 'tidak', kwhLift: '', eskalator: 24, dayaEskalator: 4 },
        airPanas: [],
        alat: { mode: 'daftar', persen: '', items: [
          { nama: 'Beban penyewa (stop kontak, etalase, display)', unit: 1, dayaW: 500000, faktor: 60, jam: 12, hari: 7, minggu: 52 },
          { nama: 'Dapur food court', unit: 1, dayaW: 150000, faktor: 50, jam: 12, hari: 7, minggu: 52 },
          { nama: 'Pompa air bersih dan air limbah', unit: 1, dayaW: 30000, faktor: 70, jam: 14, hari: 7, minggu: 52 },
        ] },
        na: { pendingin: false, ventilasi: false, cahaya: false, lift: false, airPanas: true, alat: false },
        ekon: { tarif: 1114.74, ef: 0.78, hargaLpg: 16000, hargaSolar: 13500, hargaGas: 110000, pakaiTagihan: 'ya' },
      },
    },
  ];

  kasus.forEach(k => E.KASUS.push(k));
})(typeof self !== 'undefined' ? self : this);
