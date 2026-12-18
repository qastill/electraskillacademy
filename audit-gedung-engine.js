/*
 * audit-gedung-engine.js
 * Mesin hitung Praktikum Audit Energi Gedung (Electra Skill Academy).
 *
 * Alur dan sebagian data acuan diadaptasi dari BEAT (Building Emission
 * Assessment Tool), dikembangkan dalam proyek ALCBT yang dipimpin GGGI dan
 * didanai IKI, dilisensikan Apache-2.0. Berkas ini kode baru dan tidak
 * berafiliasi dengan GGGI. Perbedaan dari BEAT dicatat di METODE.beda.
 *
 * Tanpa dependensi. Dipakai oleh audit-gedung.html (browser) dan
 * tests/audit-gedung.test.mjs (Node).
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.AuditGedung = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const TR_KW = 3.516;          // 1 ton refrigerasi = 12.000 BTU/jam = 3,516 kW
  const BTU_W = 3.412;          // 1 W = 3,412 BTU/jam
  const CFM_CMH = 1.699;        // 1 CFM = 1,699 m³/jam
  const MMBTU_KWH = 293.07;     // 1 MMBTU = 293,07 kWh
  const TAHUN_INI = 2026;

  // ---------------------------------------------------------------------
  // Data acuan
  // ---------------------------------------------------------------------
  const TIPE_GEDUNG = {
    kantor:     { label: 'Kantor', sub: ['Kelas A', 'Kelas B', 'Kelas C'], plug: 25 },
    hotel:      { label: 'Hotel dan resor', sub: ['Bintang 1', 'Bintang 2', 'Bintang 3', 'Bintang 4', 'Bintang 5', 'Resor'], plug: 20 },
    ritel:      { label: 'Ritel dan pusat belanja', sub: ['Mal', 'Department store', 'Supermarket', 'Toko makanan kecil', 'Toko nonmakanan besar'], plug: 15 },
    rs:         { label: 'Rumah sakit dan layanan kesehatan', sub: ['RS pemerintah', 'RS swasta', 'RS pendidikan', 'RS khusus', 'Klinik', 'Laboratorium diagnostik', 'Panti wreda'], plug: 20 },
    pendidikan: { label: 'Pendidikan', sub: ['PAUD', 'Sekolah', 'Perguruan tinggi', 'Fasilitas olahraga', 'Lainnya'], plug: 20 },
    hunian:     { label: 'Hunian', sub: ['Rumah tapak', 'Apartemen', 'Apartemen servis'], plug: 20 },
    industri:   { label: 'Industri ringan dan gudang', sub: ['Industri ringan', 'Gudang'], plug: 20 },
    campuran:   { label: 'Gedung campuran', sub: ['Ditentukan sendiri'], plug: 20 },
  };

  // Faktor emisi listrik jaringan bawaan (kgCO2e/kWh): nilai Indonesia di
  // dataset BEAT. Pengguna dianjurkan menggantinya dengan faktor emisi sistem
  // grid setempat yang diterbitkan Kementerian ESDM.
  const EF_GRID_BAWAAN = 0.78;

  // Bahan bakar: nilai kalor bersih (NCV) dan faktor emisi CO2 bawaan IPCC
  // 2006 (pembakaran stasioner, hanya CO2). Densitas solar 0,84 kg/L
  // adalah nilai tipikal.
  const BBM = {
    lpg:   { label: 'LPG', satuan: 'kg', kwhPerSatuan: 47.3 / 3.6, efKgPerKwh: 63.1 * 3.6 / 1000, harga: 16000 },
    solar: { label: 'Solar (minyak diesel)', satuan: 'liter', kwhPerSatuan: 43.0 / 3.6 * 0.84, efKgPerKwh: 74.1 * 3.6 / 1000, harga: 13500 },
    gas:   { label: 'Gas bumi', satuan: 'MMBTU', kwhPerSatuan: MMBTU_KWH, efKgPerKwh: 56.1 * 3.6 / 1000, harga: 110000 },
  };

  // GWP 100 tahun (IPCC AR4), sama dengan tabel di dataset BEAT.
  const GWP = {
    'R-22': 1810, 'R-32': 675, 'R-134a': 1430, 'R-404A': 3922, 'R-407C': 1624,
    'R-410A': 2088, 'R-417A': 2346, 'R-422D': 2729, 'R-448A': 1386, 'R-449A': 1396,
    'R-452B': 697, 'R-454B': 465, 'R-507A': 3985, 'R-513A': 629, 'R-12': 10900,
    'R-502': 4785, 'R-290': 3, 'R-600a': 3, 'R-717': 0, 'R-744': 1,
  };

  const TIPE_PENDINGIN = {
    window:   { label: 'AC jendela', kel: 'ac', target: 0.84, tujuanRef: 'R-32' },
    split:    { label: 'AC split', kel: 'ac', target: 0.84, tujuanRef: 'R-32' },
    cassette: { label: 'AC kaset / plafon', kel: 'ac', target: 0.84, tujuanRef: 'R-32' },
    vrf:      { label: 'VRF / VRV', kel: 'ac', target: 0.92, tujuanRef: 'R-32' },
    packaged: { label: 'AC paket / ducting', kel: 'ac', target: 0.92, tujuanRef: 'R-32' },
    chillerAir:  { label: 'Chiller berpendingin air', kel: 'chiller', target: 0.61, tujuanRef: 'R-513A' },
    chillerUdara:{ label: 'Chiller berpendingin udara', kel: 'chiller', target: 1.18, tujuanRef: 'R-513A' },
  };

  const METRIK_AC = {
    cop:     { label: 'COP (W/W)' },
    eer_ww:  { label: 'EER (W/W)' },
    eer_btu: { label: 'EER (BTU/jam per W)' },
    cspf:    { label: 'CSPF (W/W, musiman)' },
    kwtr:    { label: 'kW/TR' },
  };

  const TIPE_VENTILASI = {
    ahu:   { label: 'AHU (unit pengolah udara)', kel: 'besar' },
    doas:  { label: 'DOAS (udara luar khusus)', kel: 'besar' },
    fcu:   { label: 'FCU (fan coil)', kel: 'kecil' },
    kipas: { label: 'Kipas exhaust / dinding / plafon', kel: 'kecil' },
  };

  // Lampu: rasio daya LED pengganti dengan fluks setara (perkiraan) dan
  // perkiraan harga LED pengganti per lampu (Rp).
  const LAMPU = {
    led_panel:    { label: 'LED panel', led: true },
    led_tube:     { label: 'LED tube', led: true },
    led_down:     { label: 'LED downlight', led: true },
    led_bulb:     { label: 'LED bulb', led: true },
    led_strip:    { label: 'LED strip', led: true },
    tl_t5:        { label: 'TL T5 (fluoresen)', tabung: true, hemat: 0.35, harga: 110000 },
    tl_t8:        { label: 'TL T8 (fluoresen)', tabung: true, hemat: 0.50, harga: 110000 },
    tl_t12:       { label: 'TL T12 (fluoresen)', tabung: true, hemat: 0.60, harga: 110000 },
    cfl:          { label: 'CFL / lampu hemat energi', hemat: 0.45, harga: 60000 },
    pijar:        { label: 'Pijar', hemat: 0.85, harga: 60000 },
    halogen:      { label: 'Halogen', hemat: 0.80, harga: 60000 },
    metal_halide: { label: 'Metal halide (HID)', hid: true, hemat: 0.55, harga: 1800000 },
    son:          { label: 'Sodium tekanan tinggi (HID)', hid: true, hemat: 0.45, harga: 1800000 },
  };

  // Jenis ruang: tingkat pencahayaan (lux) dan daya pencahayaan maksimum
  // (W/m²) menurut SNI 6197:2020, seperti dimuat dataset BEAT.
  const RUANG = [
    // [kode, nama, kelompok, lux, LPD]
    ['koridor', 'Koridor / lobi', 'umum', 100, 9.04],
    ['resepsionis', 'Resepsionis', 'umum', 300, 7.97],
    ['rapat', 'Ruang rapat', 'umum', 300, 7.53],
    ['toilet', 'Toilet / kamar mandi', 'umum', 200, 6.78],
    ['tangga', 'Tangga / eskalator', 'umum', 100, 5.27],
    ['dapur', 'Dapur', 'umum', 250, 7.53],
    ['kantin', 'Kafetaria / kantin', 'umum', 150, 4.31],
    ['gudang', 'Gudang penyimpanan', 'umum', 50, 3.88],
    ['parkir', 'Area parkir', 'umum', 100, 1.40],
    ['kantor_direktur', 'Ruang direktur', 'kantor', 350, 7.53],
    ['kantor_kerja', 'Ruang kerja / kantor terbuka', 'kantor', 350, 7.53],
    ['kantor_komputer', 'Ruang komputer', 'kantor', 150, 7.53],
    ['kantor_gambar', 'Ruang gambar teknik', 'kantor', 750, 15.00],
    ['kantor_arsip', 'Ruang arsip aktif', 'kantor', 350, 5.49],
    ['hotel_kamar', 'Kamar tamu', 'hotel', 150, 6.35],
    ['hotel_makan', 'Ruang makan hotel', 'hotel', 250, 7.53],
    ['hotel_serbaguna', 'Ruang serbaguna / ballroom', 'hotel', 250, 6.35],
    ['resto_cepat', 'Restoran cepat saji', 'restoran', 250, 4.63],
    ['resto_fine', 'Restoran fine dining', 'restoran', 30, 9.26],
    ['resto_kopi', 'Kedai kopi', 'restoran', 100, 4.63],
    ['resto_lounge', 'Lounge', 'restoran', 100, 9.26],
    ['rs_tunggu', 'Ruang tunggu', 'rs', 200, 7.64],
    ['rs_staf', 'Kantor staf medis', 'rs', 350, 7.64],
    ['rs_inap', 'Ruang rawat inap', 'rs', 350, 7.32],
    ['rs_radiologi', 'Ruang radiologi', 'rs', 500, 10.12],
    ['rs_rehab', 'Ruang rekreasi dan rehabilitasi', 'rs', 250, 13.45],
    ['rs_bersalin', 'Ruang bersalin', 'rs', 1000, 15.07],
    ['rs_farmasi', 'Farmasi', 'rs', 750, 17.76],
    ['rs_operasi', 'Ruang operasi', 'rs', 1000, 24.33],
    ['rs_lab', 'Laboratorium', 'rs', 500, 12.16],
    ['ritel_jual', 'Area penjualan', 'ritel', 300, 8.83],
    ['ritel_kasir', 'Area kasir', 'ritel', 300, 8.83],
    ['ritel_khusus', 'Toko khusus (busana, perhiasan, supermarket)', 'ritel', 500, 10.76],
    ['ritel_umum', 'Toko umum (roti, bunga, elektronik)', 'ritel', 250, 10.76],
    ['ritel_pamer', 'Ruang pamer barang besar', 'ritel', 500, 10.76],
    ['pend_kelas', 'Ruang kelas', 'pendidikan', 350, 11.95],
    ['pend_pustaka', 'Ruang baca perpustakaan', 'pendidikan', 350, 10.33],
    ['pend_lab', 'Laboratorium', 'pendidikan', 500, 12.16],
    ['pend_labkom', 'Laboratorium komputer', 'pendidikan', 500, 10.12],
    ['pend_bahasa', 'Laboratorium bahasa', 'pendidikan', 300, 11.84],
    ['pend_guru', 'Ruang guru / dosen', 'pendidikan', 300, 7.53],
    ['pend_olahraga', 'Aula olahraga', 'pendidikan', 300, 10.66],
    ['pend_gambar', 'Ruang gambar', 'pendidikan', 750, 13.67],
    ['pend_auditorium', 'Auditorium', 'pendidikan', 300, 6.57],
    ['hunian_tamu', 'Ruang tamu', 'hunian', 150, 4.41],
    ['hunian_keluarga', 'Ruang keluarga', 'hunian', 100, 4.41],
    ['hunian_makan', 'Ruang makan', 'hunian', 100, 4.41],
    ['hunian_tidur', 'Kamar tidur', 'hunian', 50, 6.35],
    ['hunian_kerja', 'Ruang kerja / belajar', 'hunian', 350, 7.53],
    ['hunian_cuci', 'Ruang cuci', 'hunian', 200, 5.70],
    ['hunian_teras', 'Teras', 'hunian', 40, 1.08],
    ['hunian_garasi', 'Garasi', 'hunian', 50, 1.40],
    ['ind_peralatan', 'Ruang peralatan', 'industri', null, 8.18],
    ['ind_manufaktur', 'Area manufaktur detail', 'industri', null, 8.61],
    ['ind_highbay', 'Area high bay (≥ 15,24 m)', 'industri', null, 15.28],
    ['ind_gudang', 'Gudang industri', 'industri', 100, null],
  ].map(r => ({ kode: r[0], nama: r[1], kel: r[2], lux: r[3], lpd: r[4] }));
  const RUANG_BY = Object.fromEntries(RUANG.map(r => [r.kode, r]));
  const KEL_RUANG = {
    umum: 'Umum (semua gedung)', kantor: 'Kantor', hotel: 'Hotel', restoran: 'Restoran',
    rs: 'Rumah sakit', ritel: 'Ritel', pendidikan: 'Pendidikan', hunian: 'Hunian', industri: 'Industri',
  };
  // Kelompok ruang yang didahulukan untuk tiap tipe gedung.
  const RUANG_UNTUK = {
    kantor: ['kantor'], hotel: ['hotel', 'restoran'], ritel: ['ritel', 'restoran'], rs: ['rs'],
    pendidikan: ['pendidikan'], hunian: ['hunian'], industri: ['industri'], campuran: [],
  };

  // Asumsi penghematan tindakan (ECM). Persentase mengikuti BEAT kecuali
  // yang ditandai «Electra».
  const ECM = {
    setpoint:   { nama: 'Naikkan setpoint ruang ke 25 °C', sistem: 'Pendinginan', asumsi: '3% energi pendinginan per °C kenaikan, maksimum 15% (aturan praktis, Electra)' },
    led:        { nama: 'Ganti lampu non-LED dengan LED', sistem: 'Pencahayaan', asumsi: 'Hemat per jenis lampu: T5 35%, T8 50%, T12 60%, CFL 45%, pijar 85%, halogen 80%, HID 45–55% (perkiraan Electra; BEAT memakai 40% rata)' },
    sensor:     { nama: 'Pasang sensor okupansi / cahaya alami', sistem: 'Pencahayaan', asumsi: '20% energi baris lampu tanpa sensor (BEAT)' },
    vsdAhu:     { nama: 'Pasang VSD pada kipas AHU / DOAS', sistem: 'Ventilasi', asumsi: '20% energi kipas (BEAT)' },
    dcv:        { nama: 'Ventilasi berbasis kebutuhan (sensor CO₂)', sistem: 'Ventilasi', asumsi: '30% energi kipas AHU / DOAS (BEAT)' },
    chillerBaru:{ nama: 'Ganti chiller dengan unit efisien', sistem: 'Pendinginan', asumsi: 'Hemat = 1 − target/aktual kW/TR; target air 0,61, udara 1,18 kW/TR (acuan nasional di dataset BEAT)' },
    chillerVsd: { nama: 'Pasang VSD pada kompresor chiller', sistem: 'Pendinginan', asumsi: '20% energi kompresor chiller (BEAT)' },
    acBaru:     { nama: 'Ganti AC dengan unit inverter efisien', sistem: 'Pendinginan', asumsi: 'Hemat = 1 − target/aktual kW/TR; target split 0,84, VRF/paket 0,92 kW/TR' },
    liftVvvf:   { nama: 'Modernisasi lift: VVVF dan mode tidur', sistem: 'Lift dan eskalator', asumsi: '40% energi lift (BEAT)' },
    liftRegen:  { nama: 'Pasang penggerak regeneratif pada lift', sistem: 'Lift dan eskalator', asumsi: '20% energi lift (BEAT)' },
    heatPump:   { nama: 'Ganti pemanas air dengan pompa kalor (COP 3,3)', sistem: 'Air panas', asumsi: 'Panas berguna tetap; listrik baru = panas berguna ÷ 3,3 (COP acuan LEED di dataset BEAT)' },
    bms:        { nama: 'Pasang / optimalkan BMS (kontrol terpusat)', sistem: 'Gedung', asumsi: '10% energi pendinginan, ventilasi, dan pencahayaan sisa (Electra; BEAT memakai 20%)' },
  };
  const URUT_ECM = ['setpoint', 'led', 'sensor', 'vsdAhu', 'dcv', 'chillerBaru', 'chillerVsd', 'acBaru', 'liftVvvf', 'liftRegen', 'heatPump', 'bms'];

  // Perkiraan biaya investasi (Rp), dapat diubah pengguna.
  const BIAYA_BAWAAN = {
    sensorPerM2: 30000,
    vsdPerKw: 3000000,
    dcvPerUnit: 15000000,
    chillerPerTr: 8000000,
    chillerVsdPerTr: 1500000,
    acPerTr: 6000000,
    vvvfPerLift: 250000000,
    regenPerLift: 120000000,
    heatPumpPerKw: 4000000,
    bmsPerM2: 120000,
  };

  // ---------------------------------------------------------------------
  // Pembantu
  // ---------------------------------------------------------------------
  const num = (v, d = 0) => {
    if (v === '' || v === null || v === undefined) return d;
    const n = typeof v === 'number' ? v : parseFloat(String(v).replace(',', '.'));
    return Number.isFinite(n) ? n : d;
  };
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  function jamTahun(it, jadwal) {
    const j = jadwal || {};
    const J = num(it.jam, num(j.jam, 0));
    const H = num(it.hari, num(j.hari, 0));
    const M = num(it.minggu, num(j.minggu, 0));
    return clamp(J, 0, 24) * clamp(H, 0, 7) * clamp(M, 0, 52);
  }

  function refrigeranBawaan(tipe, tahun) {
    const t = num(tahun, TAHUN_INI);
    if (tipe === 'chillerAir') return 'R-134a';
    if (tipe === 'chillerUdara') return 'R-410A';
    if (tipe === 'window' || tipe === 'split' || tipe === 'cassette') return t < 2015 ? 'R-22' : t <= 2020 ? 'R-410A' : 'R-32';
    return t <= 2020 ? 'R-410A' : 'R-32';
  }
  function muatanBawaan(tipe, tr) {
    const RT = num(tr, 0);
    switch (tipe) {
      case 'window': return RT * 0.6;
      case 'split': case 'cassette': return RT * 1.0;
      case 'vrf': return RT * 0.6 + 30;
      case 'packaged': return RT * 0.6;
      case 'chillerAir': return RT * 0.6 + 100;
      case 'chillerUdara': return RT * 0.5 + 50;
      default: return 0;
    }
  }
  function bocorBawaan(tahun) {
    const umur = TAHUN_INI - num(tahun, TAHUN_INI);
    return umur >= 7 ? 10 : 2;
  }
  function gwpDari(it) {
    if (it.refrigeran === 'lain') return num(it.gwpLain, 0);
    return GWP[it.refrigeran] != null ? GWP[it.refrigeran] : 0;
  }

  // ---------------------------------------------------------------------
  // Hitung per sistem
  // ---------------------------------------------------------------------
  function hitungPendingin(it, jadwal) {
    const tipe = TIPE_PENDINGIN[it.tipe] || TIPE_PENDINGIN.split;
    const h = jamTahun(it, jadwal);
    const LF = clamp(num(it.beban, 100), 0, 100) / 100;
    const n = Math.max(0, num(it.unit, 1));
    let kwtr = 0, trTotal = 0, kWkomp = 0, kWaux = 0;
    if (tipe.kel === 'chiller') {
      const tr = num(it.kapTr, 0);
      trTotal = tr * n;
      kwtr = it.efMetrik === 'cop' ? (num(it.efNilai) > 0 ? TR_KW / num(it.efNilai) : 0) : num(it.efNilai);
      kWkomp = trTotal * LF * kwtr;
      kWaux = num(it.auxKw, 0);
    } else {
      const c = num(it.kap, 0);
      const capKW = it.kapSat === 'btu' ? c * TR_KW / 12000 : it.kapSat === 'kw' ? c : c * TR_KW;
      trTotal = capKW / TR_KW * n;
      const pin = num(it.dayaInput, 0);
      if (pin > 0) {
        kWkomp = pin * n * LF;
        kwtr = capKW > 0 ? pin / (capKW / TR_KW) : 0;
      } else {
        const v = num(it.efNilai, 0);
        let cop = 0;
        if (it.efMetrik === 'eer_btu') cop = v / BTU_W;
        else if (it.efMetrik === 'kwtr') cop = v > 0 ? TR_KW / v : 0;
        else cop = v;
        kwtr = cop > 0 ? TR_KW / cop : 0;
        kWkomp = cop > 0 ? capKW * n / cop * LF : 0;
      }
    }
    const eKomp = kWkomp * h;
    const eAux = kWaux * h;
    const kgPerUnit = it.kg === '' || it.kg == null ? muatanBawaan(it.tipe, tipe.kel === 'chiller' ? num(it.kapTr) : trTotal / Math.max(n, 1)) : num(it.kg);
    const bocor = it.bocor === '' || it.bocor == null ? bocorBawaan(it.tahun) : num(it.bocor);
    const gwp = gwpDari(it);
    const bocorKg = kgPerUnit * n * bocor / 100;
    return {
      kel: tipe.kel, jam: h, trTotal, kwtr, kWkomp, kWaux,
      eKomp, eAux, kwh: eKomp + eAux,
      kgPerUnit, bocorPersen: bocor, gwp, bocorKg, bocorT: bocorKg * gwp / 1000,
    };
  }

  function hitungVentilasi(it, jadwal) {
    const tipe = TIPE_VENTILASI[it.tipe] || TIPE_VENTILASI.ahu;
    const h = jamTahun(it, jadwal);
    const n = Math.max(0, num(it.unit, 1));
    let kW = 0;
    if (tipe.kel === 'besar') {
      if (it.metode === 'sfp') {
        const cmh = it.aliranSat === 'cfm' ? num(it.aliran) * CFM_CMH : num(it.aliran);
        kW = cmh * num(it.sfp) / 1000 * n;
      } else {
        kW = num(it.dayaKw) * n;
      }
    } else {
      kW = num(it.dayaW) * n / 1000;
    }
    return { kel: tipe.kel, jam: h, kW, kwh: kW * h };
  }

  function hitungCahaya(it, jadwal) {
    const L = LAMPU[it.lampu] || LAMPU.led_panel;
    const tabung = L.tabung ? Math.max(1, num(it.tabung, 1)) : 1;
    const kW = num(it.fixture) * tabung * num(it.watt) / 1000;
    const luas = num(it.luas);
    const lpd = luas > 0 ? kW * 1000 / luas : 0;
    const ruang = RUANG_BY[it.ruang];
    const batas = ruang && ruang.lpd != null ? ruang.lpd : null;
    const h = jamTahun(it, jadwal);
    const sensor = it.sensor === 'ya' && !L.hid;
    const kwh = kW * h * (sensor ? 0.8 : 1);
    return { jam: h, kW, lpd, batas, lebih: batas != null && lpd > batas + 1e-9, sensor, kwh, lampu: L, jumlahLampu: num(it.fixture) * tabung };
  }

  function hitungAirPanas(it, jadwal) {
    const h = jamTahun(it, jadwal);
    const n = Math.max(0, num(it.unit, 1));
    if (it.tipe === 'boiler') {
      const B = BBM[it.bbm] || BBM.lpg;
      const fuelKwh = num(it.konsumsi) * B.kwhPerSatuan;
      return { jam: h, kwh: 0, fuelKwh, bbm: it.bbm || 'lpg', efKg: fuelKwh * B.efKgPerKwh, eff: num(it.efisiensi, 85) };
    }
    let kwh = num(it.dayaKw) * n * h;
    if (it.tipe === 'surya') kwh *= 1 - clamp(num(it.fraksiSurya, 60), 0, 100) / 100;
    return { jam: h, kwh, fuelKwh: 0, eff: num(it.efisiensi, it.tipe === 'pemanas' ? 98 : 100) };
  }

  function hitungAlat(it, jadwal) {
    const h = jamTahun(it, jadwal);
    const kW = num(it.dayaW) * Math.max(0, num(it.unit, 1)) / 1000;
    return { jam: h, kW, kwh: kW * h * clamp(num(it.faktor, 100), 0, 100) / 100 };
  }

  // ---------------------------------------------------------------------
  // Pembanding (benchmark) Layer 1
  // ---------------------------------------------------------------------
  function pembanding(g) {
    const t = g.tipe, sub = String(g.subtipe || '');
    let nas = null, best = null, label = '', sumber = '', perkiraan = false;
    const sBest = 'praktik terbaik LEED di dataset BEAT';
    if (t === 'kantor') {
      const gfa = num(g.gfa), ac = num(g.luasAC);
      let besar = true;
      if (gfa > 0 && ac > 0) besar = ac / gfa >= 0.5; else perkiraan = true;
      nas = besar ? 155 : 158;
      label = besar ? 'Kantor, lebih dari 50% luas ber-AC' : 'Kantor, kurang dari 50% luas ber-AC';
      sumber = besar ? 'BPPT 2020, kantor besar, batas Efisien/Cukup Efisien' : 'BPPT 2020, kantor menengah, batas Efisien/Cukup Efisien';
      best = 136;
    } else if (t === 'hotel') {
      const m = sub.match(/(\d)/);
      const bintang = m ? +m[1] : 3;
      if (!m) perkiraan = true;
      if (bintang > 3) { nas = 196; label = 'Hotel bintang 4–5'; sumber = 'BPPT 2020, rerata hotel bintang 4 dan 5'; }
      else { nas = 170; label = 'Hotel sampai bintang 3'; sumber = 'BPPT 2020, rerata hotel budget dan bintang 3'; }
      best = 157;
    } else if (t === 'ritel') {
      nas = 383; best = 267; label = 'Pusat belanja'; sumber = 'C40 Cities 2023, rerata mal di Jakarta';
      if (sub !== 'Mal') perkiraan = true;
    } else if (t === 'rs') {
      nas = 214; best = 447; label = 'Rumah sakit'; sumber = 'BPPT 2020, RS kelas B, batas Efisien/Cukup Efisien';
    } else if (t === 'hunian') {
      nas = 108; best = 111; label = 'Hunian'; sumber = 'C40 Cities 2023, rerata hunian di Jakarta';
    }
    if (nas == null) return null;
    const pakaiBest = best != null && best < nas;
    return { nas, best: pakaiBest ? best : null, bestAbaikan: pakaiBest ? null : best, label, sumber, sumberBest: pakaiBest ? sBest : '', perkiraan };
  }

  function tingkat(ike, b) {
    if (!b) return { kode: 'tanpa', label: 'Tidak ada pembanding nasional untuk tipe gedung ini', posisi: null };
    if (b.best != null) {
      const posisi = clamp((ike - b.best) / (b.nas - b.best) * 100, 0, 100);
      if (ike <= b.best) return { kode: 'terbaik', label: 'Lebih baik dari praktik terbaik', posisi };
      if (ike <= b.nas) return { kode: 'antara', label: 'Di antara praktik terbaik dan rata-rata nasional', posisi };
      return { kode: 'atas', label: 'Di atas rata-rata nasional (lebih boros)', posisi };
    }
    if (ike > b.nas) return { kode: 'atas', label: 'Di atas rata-rata nasional (lebih boros)', posisi: null };
    return { kode: 'bawah', label: 'Sama atau di bawah rata-rata nasional', posisi: null };
  }
  const TINGKAT_PILIHAN = [
    { kode: 'terbaik', label: 'Lebih baik dari praktik terbaik' },
    { kode: 'antara', label: 'Di antara praktik terbaik dan rata-rata nasional' },
    { kode: 'bawah', label: 'Sama atau di bawah rata-rata nasional' },
    { kode: 'atas', label: 'Di atas rata-rata nasional (lebih boros)' },
  ];

  // ---------------------------------------------------------------------
  // Hitung seluruh proyek
  // ---------------------------------------------------------------------
  function proyekKosong() {
    return {
      v: 1,
      gedung: { nama: '', alamat: '', kota: '', tipe: 'kantor', subtipe: 'Kelas A', tahun: '', gfa: '', luasAC: '', lantaiAtas: '', lantaiBawah: '', tagihan: '' },
      jadwal: { penghuni: '', jam: 10, hari: 5, minggu: 52, setpoint: 24, pvMode: 'tidak', pvPersen: '', pvKwh: '', bms: 'tidak' },
      pendingin: [], ventilasi: [], cahaya: [],
      lift: { lift: 0, vvvf: 'tidak', regen: 'tidak', kwhLift: '', eskalator: 0, dayaEskalator: 4 },
      airPanas: [],
      alat: { mode: 'persen', persen: '', items: [] },
      na: { pendingin: false, ventilasi: false, cahaya: false, lift: false, airPanas: false, alat: false },
      ekon: { tarif: 1114.74, ef: EF_GRID_BAWAAN, hargaLpg: BBM.lpg.harga, hargaSolar: BBM.solar.harga, hargaGas: BBM.gas.harga, pakaiTagihan: 'ya' },
    };
  }

  function hitung(p) {
    const g = p.gedung || {}, jd = p.jadwal || {}, na = p.na || {};
    const gfa = num(g.gfa);
    const R = { pendingin: [], ventilasi: [], cahaya: [], airPanas: [], alat: [] };
    const sum = a => a.reduce((s, x) => s + x.kwh, 0);

    if (!na.pendingin) R.pendingin = (p.pendingin || []).map(it => hitungPendingin(it, jd));
    if (!na.ventilasi) R.ventilasi = (p.ventilasi || []).map(it => hitungVentilasi(it, jd));
    if (!na.cahaya) R.cahaya = (p.cahaya || []).map(it => hitungCahaya(it, jd));
    if (!na.airPanas) R.airPanas = (p.airPanas || []).map(it => hitungAirPanas(it, jd));

    const eCool = sum(R.pendingin), eVent = sum(R.ventilasi), eLight = sum(R.cahaya), eHW = sum(R.airPanas);
    const fuelKwh = R.airPanas.reduce((s, x) => s + x.fuelKwh, 0);
    const sistem4 = eCool + eVent + eLight + eHW;

    // Lift dan eskalator
    const L = p.lift || {};
    let eLift = 0, liftEstimasi = false, eEsk = 0;
    if (!na.lift) {
      const manual = num(L.kwhLift, 0);
      if (manual > 0) eLift = manual;
      else if (num(L.lift) > 0) { eLift = 0.075 * sistem4; liftEstimasi = true; }
      eEsk = num(L.eskalator) * num(L.dayaEskalator, 4) * jamTahun({}, jd);
    }
    const eLiftTot = eLift + eEsk;

    // Peralatan / beban stop kontak
    const A = p.alat || {};
    let ePlug = 0, plugEstimasi = false, plugPersen = null;
    if (!na.alat) {
      if (A.mode === 'daftar') { R.alat = (A.items || []).map(it => hitungAlat(it, jd)); ePlug = sum(R.alat); }
      else if (A.mode === 'persen') {
        const tp = TIPE_GEDUNG[g.tipe] || TIPE_GEDUNG.campuran;
        plugPersen = A.persen === '' || A.persen == null ? tp.plug : num(A.persen);
        ePlug = plugPersen / 100 * (sistem4 + eLiftTot);
        plugEstimasi = true;
      }
    }

    const model = sistem4 + eLiftTot + ePlug;
    const tagihan = num(g.tagihan, 0);
    const ek = p.ekon || {};
    const basis = tagihan > 0 && ek.pakaiTagihan !== 'tidak' ? 'tagihan' : 'model';
    // PLTS: tagihan dianggap impor dari PLN; konsumsi = impor + produksi PLTS.
    let pv = 0, konsumsi = 0, impor = 0;
    const pvMode = jd.pvMode || 'tidak';
    const pvPersen = clamp(num(jd.pvPersen), 0, 95) / 100;
    const pvDariTagihan = pvMode === 'kwh' ? num(jd.pvKwh) : pvMode === 'persen' ? tagihan / (1 - pvPersen) - tagihan : 0;
    const konsumsiTagihan = tagihan > 0 ? tagihan + pvDariTagihan : 0;
    const deviasi = konsumsiTagihan > 0 && model > 0 ? (model - konsumsiTagihan) / konsumsiTagihan * 100 : null;
    if (basis === 'tagihan') {
      impor = tagihan;
      pv = pvDariTagihan;
      konsumsi = konsumsiTagihan;
    } else {
      konsumsi = model;
      if (pvMode === 'kwh') pv = Math.min(num(jd.pvKwh), konsumsi);
      else if (pvMode === 'persen') pv = konsumsi * pvPersen;
      impor = konsumsi - pv;
    }

    const ike = gfa > 0 ? (konsumsi + fuelKwh) / gfa : 0;
    const ikeListrik = gfa > 0 ? konsumsi / gfa : 0;
    const b = pembanding(g);
    const tk = tingkat(ike, b);

    // Emisi
    const ef = num(ek.ef, EF_GRID_BAWAAN);
    const emListrik = impor * ef / 1000;
    const emBbm = R.airPanas.reduce((s, x) => s + (x.efKg || 0), 0) / 1000;
    const emRef = R.pendingin.reduce((s, x) => s + x.bocorT, 0);
    const emTotal = emListrik + emBbm + emRef;

    const pemakai = [
      { kode: 'pendingin', label: 'Pendinginan', kwh: eCool },
      { kode: 'ventilasi', label: 'Ventilasi', kwh: eVent },
      { kode: 'cahaya', label: 'Pencahayaan', kwh: eLight },
      { kode: 'lift', label: 'Lift dan eskalator', kwh: eLiftTot, estimasi: liftEstimasi },
      { kode: 'airPanas', label: 'Air panas (listrik)', kwh: eHW },
      { kode: 'alat', label: 'Peralatan dan stop kontak', kwh: ePlug, estimasi: plugEstimasi },
    ];
    if (fuelKwh > 0) pemakai.push({ kode: 'bbm', label: 'Air panas (bahan bakar)', kwh: fuelKwh, bbm: true });
    const terbesar = pemakai.filter(x => !x.bbm).reduce((a, x) => (x.kwh > a.kwh ? x : a), { kwh: -1 });

    const hasil = {
      gfa, R, eCool, eVent, eLight, eHW, eLift, eEsk, eLiftTot, liftEstimasi, ePlug, plugEstimasi, plugPersen,
      sistem4, model, fuelKwh, tagihan, konsumsiTagihan, basis, deviasi, pv, konsumsi, impor,
      ike, ikeListrik, ikeBulan: ike / 12, pembanding: b, tingkat: tk,
      ef, emListrik, emBbm, emRef, emTotal, emIntensitas: gfa > 0 ? emTotal * 1000 / gfa : 0,
      pemakai, terbesar: terbesar.kode,
    };
    hasil.ecm = hitungEcm(p, hasil);
    return hasil;
  }

  // ---------------------------------------------------------------------
  // Peluang penghematan (ECM) dengan biaya dan payback
  // ---------------------------------------------------------------------
  function hitungEcm(p, H) {
    const jd = p.jadwal || {}, ek = p.ekon || {}, g = p.gedung || {};
    const biaya = Object.assign({}, BIAYA_BAWAAN, p.biaya || {});
    const tarif = num(ek.tarif, 0);
    const ef = H.ef;
    const hargaBbm = { lpg: num(ek.hargaLpg, BBM.lpg.harga), solar: num(ek.hargaSolar, BBM.solar.harga), gas: num(ek.hargaGas, BBM.gas.harga) };
    const out = [];

    // Sisa energi per butir (untuk penumpukan berurutan).
    const res = {
      komp: H.R.pendingin.map(x => x.eKomp),
      cahaya: H.R.cahaya.map(x => x.kwh),
      vent: H.R.ventilasi.map(x => x.kwh),
      lift: H.eLift,
    };
    const sumArr = a => a.reduce((s, x) => s + x, 0);

    function catat(id, o) {
      const d = ECM[id];
      const dKwh = o.dKwh || 0, dFuel = o.dFuel || 0;
      const dRp = (o.dRp != null ? o.dRp : dKwh * tarif);
      const dCo2 = (o.dCo2 != null ? o.dCo2 : dKwh * ef / 1000);
      const inv = o.investasi || 0;
      out.push({
        id, nama: d.nama, sistem: d.sistem, asumsi: d.asumsi,
        berlaku: !!o.berlaku, alasan: o.alasan || '',
        dKwh, dFuel, dEnergi: dKwh + dFuel, dRp, dCo2, investasi: inv,
        payback: o.berlaku ? (inv <= 0 ? 0 : dRp > 0 ? inv / dRp : null) : null,
        mandiri: o.mandiri != null ? o.mandiri : dKwh + dFuel,
      });
    }

    // 1. Setpoint
    {
      const sp = num(jd.setpoint, 25);
      const ada = H.R.pendingin.length > 0;
      const p1 = ada && sp < 25 ? clamp((25 - sp) * 0.03, 0, 0.15) : 0;
      const totalCool = sumArr(res.komp);
      const d = totalCool * p1;
      res.komp = res.komp.map(x => x * (1 - p1));
      catat('setpoint', { berlaku: p1 > 0, alasan: !ada ? 'Tidak ada sistem pendinginan.' : 'Setpoint sudah 25 °C atau lebih.', dKwh: d, investasi: 0, mandiri: d });
    }
    // 2. LED
    {
      let d = 0, inv = 0, mandiri = 0;
      (p.cahaya || []).forEach((it, i) => {
        const r = H.R.cahaya[i]; if (!r) return;
        const Lp = r.lampu; if (Lp.led) return;
        const dd = res.cahaya[i] * Lp.hemat;
        d += dd; mandiri += r.kwh * Lp.hemat; res.cahaya[i] -= dd;
        inv += r.jumlahLampu * Lp.harga;
      });
      catat('led', { berlaku: d > 0, alasan: H.R.cahaya.length ? 'Semua lampu sudah LED.' : 'Tidak ada data pencahayaan.', dKwh: d, investasi: inv, mandiri });
    }
    // 3. Sensor
    {
      let d = 0, inv = 0, mandiri = 0;
      (p.cahaya || []).forEach((it, i) => {
        const r = H.R.cahaya[i]; if (!r || r.sensor || r.lampu.hid) return;
        const dd = res.cahaya[i] * 0.2;
        d += dd; mandiri += r.kwh * 0.2; res.cahaya[i] -= dd;
        inv += num(it.luas) * biaya.sensorPerM2;
      });
      catat('sensor', { berlaku: d > 0, alasan: H.R.cahaya.length ? 'Semua ruang sudah memakai sensor (atau lampu HID).' : 'Tidak ada data pencahayaan.', dKwh: d, investasi: inv, mandiri });
    }
    // 4. VSD AHU, 5. DCV
    ['vsdAhu', 'dcv'].forEach(id => {
      let d = 0, inv = 0, mandiri = 0;
      const p1 = id === 'vsdAhu' ? 0.2 : 0.3;
      const flag = id === 'vsdAhu' ? 'vsd' : 'dcv';
      (p.ventilasi || []).forEach((it, i) => {
        const r = H.R.ventilasi[i]; if (!r || r.kel !== 'besar' || it[flag] === 'ya') return;
        if (id === 'dcv' && it.kritis === 'ya') return; // ruang operasi/isolasi: laju udara luar tidak boleh diturunkan
        const dd = res.vent[i] * p1;
        d += dd; mandiri += r.kwh * p1; res.vent[i] -= dd;
        inv += id === 'vsdAhu' ? r.kW * biaya.vsdPerKw : Math.max(1, num(it.unit, 1)) * biaya.dcvPerUnit;
      });
      catat(id, { berlaku: d > 0, alasan: H.R.ventilasi.some(x => x.kel === 'besar') ? (id === 'vsdAhu' ? 'Semua AHU/DOAS sudah ber-VSD.' : 'Semua AHU/DOAS sudah memakai DCV atau melayani ruang kritis.') : 'Tidak ada AHU atau DOAS.', dKwh: d, investasi: inv, mandiri });
    });
    // 6. Chiller baru, 7. VSD chiller, 8. AC baru
    {
      let d = 0, inv = 0, mandiri = 0;
      (p.pendingin || []).forEach((it, i) => {
        const r = H.R.pendingin[i]; if (!r || r.kel !== 'chiller') return;
        const t = TIPE_PENDINGIN[it.tipe].target;
        if (!(r.kwtr > t)) return;
        const p1 = 1 - t / r.kwtr;
        const dd = res.komp[i] * p1; d += dd; mandiri += r.eKomp * p1; res.komp[i] -= dd;
        inv += r.trTotal * biaya.chillerPerTr;
      });
      catat('chillerBaru', { berlaku: d > 0, alasan: H.R.pendingin.some(x => x.kel === 'chiller') ? 'Efisiensi chiller sudah sama atau lebih baik dari acuan.' : 'Tidak ada chiller.', dKwh: d, investasi: inv, mandiri });
    }
    {
      let d = 0, inv = 0, mandiri = 0;
      (p.pendingin || []).forEach((it, i) => {
        const r = H.R.pendingin[i]; if (!r || r.kel !== 'chiller' || it.vsd === 'ya') return;
        const dd = res.komp[i] * 0.2; d += dd; mandiri += r.eKomp * 0.2; res.komp[i] -= dd;
        inv += r.trTotal * biaya.chillerVsdPerTr;
      });
      catat('chillerVsd', { berlaku: d > 0, alasan: H.R.pendingin.some(x => x.kel === 'chiller') ? 'Semua chiller sudah ber-VSD.' : 'Tidak ada chiller.', dKwh: d, investasi: inv, mandiri });
    }
    {
      let d = 0, inv = 0, mandiri = 0;
      (p.pendingin || []).forEach((it, i) => {
        const r = H.R.pendingin[i]; if (!r || r.kel !== 'ac') return;
        const t = TIPE_PENDINGIN[it.tipe].target;
        if (!(r.kwtr > t)) return;
        const p1 = 1 - t / r.kwtr;
        const dd = res.komp[i] * p1; d += dd; mandiri += r.eKomp * p1; res.komp[i] -= dd;
        inv += r.trTotal * biaya.acPerTr;
      });
      catat('acBaru', { berlaku: d > 0, alasan: H.R.pendingin.some(x => x.kel === 'ac') ? 'Efisiensi AC sudah sama atau lebih baik dari acuan.' : 'Tidak ada AC unit.', dKwh: d, investasi: inv, mandiri });
    }
    // 9–10. Lift
    {
      const L = p.lift || {};
      const n = num(L.lift);
      [['liftVvvf', 'vvvf', 0.4, biaya.vvvfPerLift], ['liftRegen', 'regen', 0.2, biaya.regenPerLift]].forEach(([id, f, p1, c]) => {
        const ok = n > 0 && L[f] !== 'ya' && res.lift > 0 && !(p.na || {}).lift;
        const d = ok ? res.lift * p1 : 0;
        const mandiri = ok ? H.eLift * p1 : 0;
        if (ok) res.lift -= d;
        catat(id, { berlaku: ok, alasan: n > 0 ? 'Sudah terpasang.' : 'Tidak ada lift.', dKwh: d, investasi: ok ? n * c : 0, mandiri });
      });
    }
    // 11. Pompa kalor
    {
      let dK = 0, dF = 0, dRp = 0, dCo2 = 0, inv = 0;
      (p.airPanas || []).forEach((it, i) => {
        const r = H.R.airPanas[i]; if (!r) return;
        if (it.tipe === 'pemanas') {
          const p1 = 1 - clamp(r.eff, 1, 100) / 100 / 3.3;
          const dd = r.kwh * p1; dK += dd; dRp += dd * tarif; dCo2 += dd * ef / 1000;
          inv += num(it.dayaKw) * Math.max(1, num(it.unit, 1)) * biaya.heatPumpPerKw;
        } else if (it.tipe === 'boiler') {
          const B = BBM[r.bbm] || BBM.lpg;
          const panas = r.fuelKwh * clamp(r.eff, 1, 100) / 100;
          const listrikBaru = panas / 3.3;
          dF += r.fuelKwh; dK -= listrikBaru;
          dRp += r.fuelKwh / B.kwhPerSatuan * hargaBbm[r.bbm] - listrikBaru * tarif;
          dCo2 += (r.efKg - listrikBaru * ef) / 1000;
          inv += num(it.kapasitasKw) * biaya.heatPumpPerKw;
        }
      });
      const ok = dK + dF > 0;
      catat('heatPump', { berlaku: ok, alasan: H.R.airPanas.length ? 'Pemanas air sudah pompa kalor atau surya.' : 'Tidak ada sistem air panas.', dKwh: dK, dFuel: dF, dRp, dCo2, investasi: inv, mandiri: dK + dF });
    }
    // 12. BMS
    {
      const ada = (jd.bms || 'tidak') === 'ya';
      const sisa = sumArr(res.komp) + H.R.pendingin.reduce((s, x) => s + x.eAux, 0) + sumArr(res.cahaya) + sumArr(res.vent);
      const d = ada ? 0 : sisa * 0.1;
      const mandiri = ada ? 0 : (H.eCool + H.eVent + H.eLight) * 0.1;
      const luas = num(g.luasAC) > 0 ? num(g.luasAC) : num(g.gfa);
      catat('bms', { berlaku: !ada && d > 0, alasan: ada ? 'Gedung sudah memakai BMS.' : 'Tidak ada beban yang dapat dikendalikan.', dKwh: d, investasi: ada ? 0 : luas * biaya.bmsPerM2, mandiri });
    }

    // Transisi refrigeran (hanya emisi, saat penggantian unit)
    let refHemat = 0;
    const refRinci = [];
    (p.pendingin || []).forEach((it, i) => {
      const r = H.R.pendingin[i]; if (!r) return;
      const tuj = TIPE_PENDINGIN[it.tipe].tujuanRef;
      const g2 = GWP[tuj];
      if (r.gwp > 750 && g2 < r.gwp) {
        const t = r.bocorKg * (r.gwp - g2) / 1000;
        refHemat += t; refRinci.push({ i, dari: it.refrigeran, ke: tuj, t });
      }
    });

    const berlaku = out.filter(x => x.berlaku);
    const tot = berlaku.reduce((a, x) => ({
      dKwh: a.dKwh + x.dKwh, dFuel: a.dFuel + x.dFuel, dRp: a.dRp + x.dRp, dCo2: a.dCo2 + x.dCo2, investasi: a.investasi + x.investasi,
    }), { dKwh: 0, dFuel: 0, dRp: 0, dCo2: 0, investasi: 0 });
    tot.dEnergi = tot.dKwh + tot.dFuel;
    tot.payback = tot.dRp > 0 ? tot.investasi / tot.dRp : null;
    const energiTotal = H.konsumsi + H.fuelKwh;
    tot.persen = energiTotal > 0 ? tot.dEnergi / energiTotal * 100 : 0;
    tot.ikeBaru = H.gfa > 0 ? (energiTotal - tot.dEnergi) / H.gfa : 0;
    const urutMandiri = berlaku.slice().sort((a, b) => b.mandiri - a.mandiri);
    return { daftar: out, total: tot, refrigeran: { t: refHemat, rinci: refRinci }, terbesar: urutMandiri.length ? urutMandiri[0].id : null, urutMandiri: urutMandiri.map(x => x.id) };
  }

  // ---------------------------------------------------------------------
  // Kasus latihan berpenilaian (data fiktif)
  // ---------------------------------------------------------------------
  const KASUS = [];

  // Pertanyaan dan kunci dibangun dari hasil hitung data kasus sendiri,
  // sehingga kunci selalu konsisten dengan mesin hitung.
  function soalKasus(k) {
    const H = hitung(k.data);
    const ecm = Object.fromEntries(H.ecm.daftar.map(x => [x.id, x]));
    const pilihanEcm = k.pilihanEcm.map(id => ({ id, label: ECM[id].nama }));
    const pb = ecm[k.paybackEcm];
    return [
      { id: 'ike', jenis: 'angka', bobot: 20, toleransi: 5, satuan: 'kWh/m²/tahun',
        tanya: 'Berapa IKE gedung ini (seluruh energi: listrik ditambah bahan bakar, dibagi luas lantai kotor)? Pakai tagihan PLN sebagai data listrik' + (H.pv > 0 ? ', ditambah produksi PLTS.' : '.'),
        kunci: H.ike, cara: 'IKE = (konsumsi listrik + energi bahan bakar) ÷ GFA. Konsumsi listrik diambil dari tagihan PLN ditambah produksi PLTS bila ada.' },
      { id: 'terbesar', jenis: 'pilih', bobot: 10,
        tanya: 'Sistem mana yang memakai listrik paling banyak menurut model?',
        pilihan: H.pemakai.filter(x => !x.bbm).map(x => ({ id: x.kode, label: x.label })), kunci: H.terbesar,
        cara: 'Bandingkan kWh/tahun tiap sistem di langkah Ringkasan energi.' },
      { id: 'tingkat', jenis: 'pilih', bobot: 10,
        tanya: 'Di mana posisi gedung terhadap pembanding nasional?',
        pilihan: TINGKAT_PILIHAN.map(x => ({ id: x.kode, label: x.label })), kunci: H.tingkat.kode,
        cara: H.pembanding ? `Pembanding: ${H.pembanding.label}, rata-rata nasional ${H.pembanding.nas}` + (H.pembanding.best != null ? `, praktik terbaik ${H.pembanding.best}` : ', praktik terbaik tidak dipakai karena tidak lebih kecil dari rata-rata nasional') + ' kWh/m²/tahun.' : '' },
      { id: 'ecmTerbesar', jenis: 'pilih', bobot: 12,
        tanya: 'Jika diterapkan sendiri-sendiri, tindakan mana yang menghemat energi paling banyak? Pakai tabel asumsi penghematan di bawah.',
        pilihan: pilihanEcm, kunci: H.ecm.terbesar,
        cara: 'Hemat sendiri = energi sistem yang terkena × persen hemat. Tindakan yang sudah terpasang bernilai nol.' },
      { id: 'ecmBerlaku', jenis: 'centang', bobot: 12,
        tanya: 'Centang semua tindakan yang BERLAKU, yaitu belum diterapkan dan memberi penghematan. Centang yang salah mengurangi nilai soal ini.',
        pilihan: pilihanEcm, kunci: k.pilihanEcm.filter(id => ecm[id].berlaku),
        cara: 'Tindakan tidak berlaku bila alatnya sudah terpasang, semua lampu sudah LED, atau efisiensi sudah memenuhi acuan.' },
      { id: 'emListrik', jenis: 'angka', bobot: 12, toleransi: 5, satuan: 'tCO₂e/tahun',
        tanya: `Berapa emisi dari listrik PLN (cakupan 2) per tahun? Faktor emisi ${String(H.ef).replace('.', ',')} kgCO₂e/kWh.`,
        kunci: H.emListrik, cara: 'Emisi = kWh impor PLN × faktor emisi ÷ 1.000.' },
      { id: 'emRef', jenis: 'angka', bobot: 12, toleransi: 10, satuan: 'tCO₂e/tahun',
        tanya: 'Berapa emisi setara dari kebocoran refrigeran per tahun?',
        kunci: H.emRef, cara: 'Untuk tiap sistem: muatan per unit × jumlah unit × laju bocor × GWP ÷ 1.000, lalu dijumlahkan.' },
      { id: 'payback', jenis: 'angka', bobot: 12, toleransi: 10, satuan: 'tahun',
        tanya: `Tindakan «${ECM[k.paybackEcm].nama}» butuh investasi Rp${Math.round(pb.investasi).toLocaleString('id-ID')} dengan tarif listrik Rp${num(k.data.ekon.tarif).toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/kWh.${k.paybackInfo ? ' ' + k.paybackInfo : ''} Berapa payback sederhananya?`,
        kunci: pb.payback, cara: `Payback = investasi ÷ penghematan rupiah per tahun. ${ECM[k.paybackEcm].asumsi}.` },
    ];
  }

  function nilaiJawaban(soal, jawab) {
    let skor = 0;
    const rinci = soal.map(s => {
      const j = jawab ? jawab[s.id] : undefined;
      let benar = false, poin = 0;
      if (s.jenis === 'angka') {
        const v = num(j, NaN);
        if (Number.isFinite(v) && Number.isFinite(s.kunci)) {
          const tol = Math.abs(s.kunci) * s.toleransi / 100;
          benar = Math.abs(v - s.kunci) <= Math.max(tol, 0.05);
        }
        poin = benar ? s.bobot : 0;
      } else if (s.jenis === 'pilih') {
        benar = j === s.kunci; poin = benar ? s.bobot : 0;
      } else if (s.jenis === 'centang') {
        const pilih = new Set(Array.isArray(j) ? j : []);
        const kunci = new Set(s.kunci);
        // Tiap centang tepat menambah, tiap centang salah mengurangi, dibagi
        // jumlah kunci. Tidak menjawab = 0; mencentang semua tidak menguntungkan.
        let tepat = 0, salah = 0;
        pilih.forEach(id => { if (kunci.has(id)) tepat++; else salah++; });
        poin = kunci.size ? s.bobot * Math.max(0, tepat - salah) / kunci.size : (pilih.size ? 0 : s.bobot);
        benar = tepat === kunci.size && salah === 0;
      }
      skor += poin;
      return { id: s.id, benar, poin, bobot: s.bobot, jawab: j };
    });
    return { skor: Math.round(skor * 10) / 10, lulus: skor >= 70, rinci };
  }

  const METODE = {
    atribusi: 'Metodologi dan data acuan diadaptasi dari BEAT (Building Emission Assessment Tool), dikembangkan dalam proyek ALCBT yang dipimpin GGGI dan didanai IKI, dilisensikan Apache-2.0. Aplikasi ini kode baru dan tidak berafiliasi dengan GGGI.',
    beda: [
      'Jam operasi bawaan tiap alat mengikuti jadwal gedung (BEAT memakai jam bawaan per zona iklim).',
      'Ada isian faktor beban rata-rata untuk AC dan chiller. Isi 100% untuk meniru BEAT (beban penuh sepanjang jam operasi).',
      'Daya pompa dan menara pendingin chiller dapat diisi terpisah.',
      'Potongan VSD chiller tidak dipakai di energi dasar; VSD diperlakukan sebagai tindakan penghematan agar tidak dihitung dua kali.',
      'Pompa kalor dihitung sebagai daya input listrik × jam (BEAT membagi lagi dengan COP).',
      'Boiler memakai konsumsi bahan bakar tahunan, nilai kalor, dan faktor emisi CO₂ bawaan IPCC 2006.',
      'Penghematan LED dibedakan per jenis lampu; BMS memakai 10% (BEAT 20%).',
      'Ditambahkan biaya investasi, penghematan rupiah, dan payback sederhana. BEAT tidak menghitungnya.',
      'Tagihan PLN dianggap energi impor; selisih tagihan dan model ditampilkan sebagai bahan rekonsiliasi.',
    ],
  };

  return {
    TR_KW, BTU_W, CFM_CMH, TAHUN_INI, EF_GRID_BAWAAN,
    TIPE_GEDUNG, BBM, GWP, TIPE_PENDINGIN, METRIK_AC, TIPE_VENTILASI, LAMPU, RUANG, RUANG_BY, KEL_RUANG, RUANG_UNTUK,
    ECM, URUT_ECM, BIAYA_BAWAAN, TINGKAT_PILIHAN, METODE, KASUS,
    num, jamTahun, refrigeranBawaan, muatanBawaan, bocorBawaan,
    hitungPendingin, hitungVentilasi, hitungCahaya, hitungAirPanas, hitungAlat,
    pembanding, tingkat, proyekKosong, hitung, soalKasus, nilaiJawaban,
  };
});
