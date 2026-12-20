/* Mesin hitung Lab Biaya Hidrogen Hijau (LCOH), Electra Skill Academy.
 *
 * Ditulis sendiri dari rumus yang dipublikasikan, tanpa menyalin kode pihak lain:
 *   - LCOH = jumlah biaya terdiskonto / jumlah produksi hidrogen terdiskonto
 *     (cara hitung biaya levelized yang lazim, sama seperti LCOE);
 *   - operasi elektroliser per jam mengikuti pasokan PLTS: di bawah beban
 *     minimum elektroliser berhenti, di atas kapasitas sisa PLTS terbuang;
 *   - konsumsi energi spesifik naik pelan karena degradasi stack, lalu kembali
 *     ke awal sesudah stack diganti;
 *   - intensitas emisi hanya dari listrik jaringan (lingkup 2), dibandingkan
 *     dengan ambang yang dipilih pengguna.
 *
 * Profil PLTS per jam memakai PVBESS.buatPV (pv-bess-engine.js) bila tersedia,
 * atau profil yang diberikan pemanggil. Semua angka bawaan adalah angka contoh.
 * Satuan: daya kW, energi kWh, hidrogen kg, biaya USD (dikonversi ke Rupiah
 * dengan kurs contoh). Dipakai lcoh-hidrogen.html dan tests/lcoh-hidrogen.test.mjs.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.LCOH = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const JAM = 8760;
  const num = (v, d) => { const n = typeof v === 'number' ? v : parseFloat(String(v).replace(',', '.')); return Number.isFinite(n) ? n : (d === undefined ? 0 : d); };
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  // Teknologi elektroliser (angka contoh, kisaran yang umum dilaporkan).
  const TEKNOLOGI = {
    pem: { nama: 'PEM', kwhKg: 55, bebanMin: 10, umurStack: 60000, degradasi: 0.12, gantiStack: 35, capex: 1400, om: 3 },
    alk: { nama: 'Alkaline', kwhKg: 52, bebanMin: 20, umurStack: 80000, degradasi: 0.10, gantiStack: 35, capex: 1100, om: 3 }
  };

  // Lokasi contoh dan hasil spesifik PLTS (kWh/kWp per tahun, angka contoh).
  const LOKASI = {
    kupang: { nama: 'Kupang, NTT', lat: -10.17, lon: 123.61, yield: 1550, basah: [12, 1, 2, 3] },
    sumba: { nama: 'Sumba Timur, NTT', lat: -9.66, lon: 120.26, yield: 1600, basah: [12, 1, 2, 3] },
    jawa: { nama: 'Jawa Barat', lat: -6.9, lon: 107.6, yield: 1300, basah: [11, 12, 1, 2, 3] }
  };

  const BAWAAN = {
    lokasi: 'kupang', yieldPV: 1550, pvKwp: 20000, degradasiPV: 0.5, capexPV: 650, omPV: 1.5,
    teknologi: 'pem', mw: 10, kwhKg: 55, bebanMin: 10, umurStack: 60000, degradasi: 0.12, gantiStack: 35, capexElz: 1400, omElz: 3,
    kompresi: 2.5, airLKg: 15, hargaAir: 25000,
    jaringan: 'tanpa', tarif: 1100, faktorEmisi: 0.8, ambangEmisi: 3.38,
    lainPersen: 10, wacc: 9, umur: 20, kurs: 16000
  };

  const MODE_JARINGAN = {
    tanpa: 'Tanpa jaringan (hanya PLTS)',
    minimum: 'Jaringan menjaga beban minimum',
    penuh: 'Jaringan menutup kekurangan sampai penuh'
  };

  function lengkapi(o) {
    const p = Object.assign({}, BAWAAN, o || {});
    for (const k of Object.keys(BAWAAN)) if (typeof BAWAAN[k] === 'number') p[k] = num(p[k], BAWAAN[k]);
    p.pvKwp = Math.max(0, p.pvKwp); p.mw = Math.max(0.01, p.mw);
    p.kwhKg = clamp(p.kwhKg, 39.4, 120); p.bebanMin = clamp(p.bebanMin, 0, 100);
    p.umurStack = Math.max(1000, p.umurStack); p.umur = Math.round(clamp(p.umur, 1, 40));
    p.wacc = clamp(p.wacc, 0, 30); p.kurs = Math.max(1, p.kurs);
    if (!MODE_JARINGAN[p.jaringan]) p.jaringan = 'tanpa';
    return p;
  }

  // Profil PLTS 1 kWp per jam (8.760 nilai, kW per kWp).
  function profilPV(p, PVBESS) {
    const lok = LOKASI[p.lokasi] || LOKASI.kupang;
    if (PVBESS && typeof PVBESS.buatPV === 'function') {
      const r = PVBESS.buatPV({ kwp: 1, lat: lok.lat, lon: lok.lon, miring: Math.round(Math.abs(lok.lat)), azimut: 0,
        bulanBasah: lok.basah, turunBasah: 25, benih: 7, dt: 60, hari: 365, yieldSpesifik: p.yieldPV });
      return Array.from(r.pv);
    }
    // Cadangan tanpa pv-bess-engine: setengah sinus 06.00–18.00 diskalakan ke hasil spesifik.
    const out = new Array(JAM).fill(0);
    let s = 0;
    for (let h = 0; h < JAM; h++) { const j = h % 24 + 0.5; if (j > 6 && j < 18) { out[h] = Math.sin(Math.PI * (j - 6) / 12); s += out[h]; } }
    const k = p.yieldPV / s;
    return out.map((v) => v * k);
  }

  // Satu tahun operasi per jam. faktor = pengali konsumsi energi akibat degradasi.
  function setahun(p, pv1, skalaPV, faktor) {
    const P = p.mw * 1000, Pmin = P * p.bebanMin / 100;
    const kwhPerKg = p.kwhKg * faktor + p.kompresi;
    let ePV = 0, eGrid = 0, buang = 0, kg = 0, jamOp = 0, pvTotal = 0;
    for (let h = 0; h < JAM; h++) {
      const ada = pv1[h] * p.pvKwp * skalaPV;
      pvTotal += ada;
      let pakai = 0, grid = 0;
      if (p.jaringan === 'penuh') { pakai = Math.min(ada, P); grid = P - pakai; }
      else if (ada >= Pmin && ada > 0) { pakai = Math.min(ada, P); }
      else if (p.jaringan === 'minimum' && Pmin > 0) { pakai = ada; grid = Pmin - ada; }
      const masuk = pakai + grid;
      if (masuk > 0) { jamOp++; kg += masuk / kwhPerKg; }
      ePV += pakai; eGrid += grid; buang += ada - pakai;
    }
    return { kg, ePV, eGrid, buang, pvTotal, jamOp, kwhPerKg, cf: (ePV + eGrid) / (P * JAM) };
  }

  /* Model penuh: tahun 1..umur, biaya per komponen, LCOH, emisi.
     pv1 = profil PLTS 1 kWp per jam (opsional bila PVBESS diberikan). */
  function hitung(o, pv1, PVBESS) {
    const p = lengkapi(o);
    const profil = pv1 || profilPV(p, PVBESS);
    const r = p.wacc / 100;
    const capexElz = p.mw * 1000 * p.capexElz;
    const capexPV = p.pvKwp * p.capexPV;
    const capexLain = (capexElz + capexPV) * p.lainPersen / 100;
    const komp = { elz: capexElz, pv: capexPV, lain: capexLain, om: 0, stack: 0, listrik: 0, air: 0 };
    let kgDisk = 0, jamStack = 0, gantiKe = [];
    const tahun = [];
    let kgTotal = 0, gridTotal = 0, buangTotal = 0, pvTotal = 0;
    for (let y = 1; y <= p.umur; y++) {
      // Degradasi rata-rata tahun ini: perkiraan dari jam operasi tahun lalu.
      const perkiraJam = tahun.length ? tahun[tahun.length - 1].jamOp : 4000;
      const tengah = jamStack + perkiraJam / 2;
      const faktor = 1 + p.degradasi / 100 * tengah / 1000;
      const t = setahun(p, profil, Math.pow(1 - p.degradasiPV / 100, y - 1), faktor);
      jamStack += t.jamOp;
      let biayaStack = 0;
      if (jamStack >= p.umurStack && y < p.umur) { biayaStack = capexElz * p.gantiStack / 100; jamStack = 0; gantiKe.push(y); }
      const d = Math.pow(1 + r, y);
      const om = capexElz * p.omElz / 100 + capexPV * p.omPV / 100;
      const listrik = t.eGrid * p.tarif / p.kurs;
      const air = t.kg * p.airLKg / 1000 * p.hargaAir / p.kurs;
      komp.om += om / d; komp.stack += biayaStack / d; komp.listrik += listrik / d; komp.air += air / d;
      kgDisk += t.kg / d;
      kgTotal += t.kg; gridTotal += t.eGrid; buangTotal += t.buang; pvTotal += t.pvTotal;
      tahun.push({ tahun: y, kg: t.kg, ePV: t.ePV, eGrid: t.eGrid, buang: t.buang, jamOp: t.jamOp, cf: t.cf, kwhPerKg: t.kwhPerKg,
        om, stack: biayaStack, listrik, air });
    }
    const totalDisk = Object.values(komp).reduce((a, b) => a + b, 0);
    const lcohUsd = kgDisk > 0 ? totalDisk / kgDisk : Infinity;
    const bagian = {};
    for (const k of Object.keys(komp)) bagian[k] = kgDisk > 0 ? komp[k] / kgDisk : 0;
    const t1 = tahun[0];
    const emisi = kgTotal > 0 ? gridTotal * p.faktorEmisi / kgTotal : 0;
    return {
      p, tahun, lcohUsd, lcohRp: lcohUsd * p.kurs, bagian, capex: capexElz + capexPV + capexLain,
      capexElz, capexPV, capexLain, kgTahun1: t1.kg, tonRata: kgTotal / p.umur / 1000, cf1: t1.cf, jamOp1: t1.jamOp,
      buangPersen: pvTotal > 0 ? buangTotal / pvTotal * 100 : 0, porsiGrid: (gridTotal / (gridTotal + tahun.reduce((a, t) => a + t.ePV, 0) || 1)) * 100,
      emisi, lolosEmisi: emisi <= p.ambangEmisi, gantiStack: gantiKe, rasio: p.pvKwp / (p.mw * 1000)
    };
  }

  // Sapuan rasio PLTS : elektroliser (kWp per kW) dengan elektroliser tetap.
  function sapuRasio(o, pv1, PVBESS, daftar) {
    const p = lengkapi(o);
    const profil = pv1 || profilPV(p, PVBESS);
    const rasio = daftar || [0.8, 1, 1.2, 1.4, 1.6, 1.8, 2, 2.2, 2.5, 2.8, 3.2, 3.6];
    const titik = rasio.map((x) => { const h = hitung(Object.assign({}, p, { pvKwp: x * p.mw * 1000 }), profil); return { rasio: x, lcohUsd: h.lcohUsd, lcohRp: h.lcohRp, cf: h.cf1, buang: h.buangPersen }; });
    let terbaik = titik[0];
    for (const t of titik) if (t.lcohUsd < terbaik.lcohUsd) terbaik = t;
    return { titik, terbaik };
  }

  // Sensitivitas ±persen pada parameter utama, diurutkan dari pengaruh terbesar.
  const PARAM_SENS = [
    { k: 'capexElz', nama: 'CAPEX elektroliser' },
    { k: 'capexPV', nama: 'CAPEX PLTS' },
    { k: 'yieldPV', nama: 'Hasil spesifik PLTS', profil: true },
    { k: 'wacc', nama: 'WACC' },
    { k: 'kwhKg', nama: 'Konsumsi energi elektroliser' },
    { k: 'omElz', nama: 'O&M elektroliser' },
    { k: 'tarif', nama: 'Tarif listrik jaringan' },
    { k: 'hargaAir', nama: 'Harga air' }
  ];
  function sensitivitas(o, pv1, PVBESS, persen) {
    const p = lengkapi(o);
    const d = (persen == null ? 20 : persen) / 100;
    const profil = pv1 || profilPV(p, PVBESS);
    const dasar = hitung(p, profil).lcohUsd;
    const baris = PARAM_SENS.map((s) => {
      const nilai = (f) => {
        const q = Object.assign({}, p, { [s.k]: p[s.k] * f });
        // Hasil spesifik PLTS cukup diskalakan pada profil yang sama.
        const prof = s.profil ? profil.map((v) => v * f) : profil;
        return hitung(q, prof).lcohUsd;
      };
      const rendah = nilai(1 - d), tinggi = nilai(1 + d);
      return { k: s.k, nama: s.nama, rendah, tinggi, rentang: Math.abs(tinggi - rendah) };
    }).filter((b) => b.rentang > 1e-9).sort((a, b) => b.rentang - a.rentang);
    return { dasar, baris, persen: d * 100 };
  }

  // Pemeriksa latihan: jawaban dianggap benar bila selisih relatif ≤ toleransi.
  function periksa(jawab, benar, toleransi) {
    const j = num(jawab, NaN);
    if (!Number.isFinite(j) || !Number.isFinite(benar)) return false;
    const tol = toleransi == null ? 0.03 : toleransi;
    return Math.abs(j - benar) <= Math.abs(benar) * tol + 1e-9;
  }

  // Batas praktis: tegangan termonetral, setara nilai kalor atas (HHV) hidrogen 39,4 kWh/kg.
  // (Batas termodinamika murni 32,7 kWh/kg hanya bila panas dipasok dari luar.)
  const HHV_KWH_KG = 39.4;

  return { JAM, TEKNOLOGI, LOKASI, BAWAAN, MODE_JARINGAN, PARAM_SENS, HHV_KWH_KG,
    num, clamp, lengkapi, profilPV, setahun, hitung, sapuRasio, sensitivitas, periksa };
});
