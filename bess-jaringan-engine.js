/* Mesin hitung Lab BESS Layanan Jaringan (Electra Skill Academy).
 *
 * Ditulis sendiri dari persamaan yang dipublikasikan, tanpa menyalin kode pihak lain:
 *   - persamaan ayun (swing equation) sistem satu simpul: laju perubahan frekuensi
 *     sebanding dengan selisih daya dibagi energi kinetik mesin yang berputar;
 *   - governor PLTD dengan droop dan tunda orde satu, dibatasi cadangan putar;
 *   - redaman beban (beban turun bila frekuensi turun);
 *   - baterai dengan droop frekuensi, pita mati, tunda deteksi, dan batas daya;
 *   - regulasi frekuensi harian: sinyal frekuensi acak berbenih (proses
 *     Ornstein–Uhlenbeck), daya baterai mengikuti droop, SoC dihitung dengan
 *     efisiensi satu arah, opsi pemulihan SoC di dalam pita mati.
 *
 * Kasus contoh: sistem pulau dengan beban beberapa MW yang dipasok PLTD dan
 * PLTS. Semua angka bawaan adalah angka contoh, termasuk ambang pelepasan beban.
 * Satuan: MW, MWh, Hz, detik. Dipakai bess-jaringan.html dan
 * tests/bess-jaringan.test.mjs.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.BESSJAR = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const num = (v, d) => { const n = typeof v === 'number' ? v : parseFloat(String(v).replace(',', '.')); return Number.isFinite(n) ? n : (d === undefined ? 0 : d); };
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  const BAWAAN = {
    f0: 50, beban: 5, pv: 0, unit: 6, kapUnit: 1, hUnit: 2, droop: 5, tg: 1.5, redaman: 1,
    gangguan: 'unit', turunPV: 50, rampAwan: 10,
    bessMW: 0, bessMWh: 1, bessTunda: 0.2, bessPenuhHz: 0.5, pitaMati: 0.02,
    batasUfls: 49.0, batasNormal: 49.5, durasi: 30
  };
  const SKENARIO = {
    malam: { nama: 'Malam, tanpa PLTS', beban: 5, pv: 0, unit: 6 },
    siang: { nama: 'Siang, PLTS 2 MW', beban: 5, pv: 2, unit: 4 }
  };

  function lengkapi(o) {
    const p = Object.assign({}, BAWAAN, o || {});
    for (const k of Object.keys(BAWAAN)) if (typeof BAWAAN[k] === 'number') p[k] = num(p[k], BAWAAN[k]);
    p.unit = Math.max(2, Math.round(p.unit)); p.kapUnit = Math.max(0.05, p.kapUnit);
    p.beban = Math.max(0.1, p.beban); p.pv = clamp(p.pv, 0, p.beban);
    p.hUnit = Math.max(0.2, p.hUnit); p.droop = clamp(p.droop, 1, 20); p.tg = Math.max(0.1, p.tg);
    p.bessMW = Math.max(0, p.bessMW); p.bessPenuhHz = Math.max(0.05, p.bessPenuhHz); p.bessTunda = Math.max(0, p.bessTunda);
    p.durasi = clamp(p.durasi, 5, 120); p.rampAwan = Math.max(0.1, p.rampAwan); p.turunPV = clamp(p.turunPV, 0, 100);
    if (p.gangguan !== 'awan') p.gangguan = 'unit';
    return p;
  }

  // Kondisi sebelum gangguan: pembagian beban PLTD dan besar gangguan.
  function awal(p) {
    const pltd = p.beban - p.pv;
    const perUnit = pltd / p.unit;
    const kapOnline = p.unit * p.kapUnit;
    const hilang = p.gangguan === 'unit' ? perUnit : p.pv * p.turunPV / 100;
    const unitSisa = p.gangguan === 'unit' ? p.unit - 1 : p.unit;
    const kapSisa = unitSisa * p.kapUnit;
    const cadangan = Math.max(0, kapSisa - (pltd - (p.gangguan === 'unit' ? perUnit : 0)));
    return { pltd, perUnit, kapOnline, hilang, unitSisa, kapSisa, cadangan, ekin: p.hUnit * kapSisa, beban: perUnit > p.kapUnit + 1e-9 };
  }

  // Respons frekuensi sesudah gangguan (integrasi Euler eksplisit, langkah 5 ms).
  function dinamika(o) {
    const p = lengkapi(o), a = awal(p), dt = 0.005, n = Math.round(p.durasi / dt);
    const t = [], f = [], pg = [], pb = [], simpan = 0.05;
    let df = 0, dPg = 0, dPb = 0, nadir = p.f0, tNadir = 0, rocof = 0;
    const R = p.droop / 100;
    // Gangguan awan: daya PLTS turun bertahap selama rampAwan detik; gangguan unit: seketika.
    const gangguan = (s) => (p.gangguan === 'awan' ? a.hilang * Math.min(1, s / p.rampAwan) : a.hilang);
    for (let i = 0; i <= n; i++) {
      const s = i * dt;
      // governor: target sebanding deviasi, dibatasi cadangan putar unit yang tersisa
      const target = clamp(-(a.kapSisa / R) * (df / p.f0), -a.pltd, a.cadangan);
      dPg += (target - dPg) * dt / p.tg;
      // baterai: tunda deteksi, pita mati, droop, batas daya, tunda daya 50 ms
      let tb = 0;
      if (p.bessMW > 0 && s >= p.bessTunda) {
        const lewat = Math.abs(df) > p.pitaMati ? (Math.abs(df) - p.pitaMati) * Math.sign(df) : 0;
        tb = clamp(-lewat / p.bessPenuhHz * p.bessMW, -p.bessMW, p.bessMW);
      }
      dPb += (tb - dPb) * Math.min(1, dt / 0.05);
      const redam = p.beban * p.redaman * df / p.f0;
      const selisih = dPg + dPb - gangguan(s) - redam;
      const dfdt = p.f0 * selisih / (2 * a.ekin);
      if (i === 1) rocof = dfdt;
      df += dfdt * dt;
      const fs = p.f0 + df;
      if (fs < nadir) { nadir = fs; tNadir = s; }
      if (Math.abs(s / simpan - Math.round(s / simpan)) < 1e-6) { t.push(+s.toFixed(3)); f.push(fs); pg.push(dPg); pb.push(dPb); }
    }
    const akhir = f[f.length - 1];
    return { p, a, t, f, pg, pb, nadir, tNadir, rocof, akhir, ufls: nadir < p.batasUfls, keluarNormal: nadir < p.batasNormal,
      deltaAkhir: akhir - p.f0, bessPuncak: Math.max(0, ...pb) };
  }

  // Daya baterai terkecil (MW, kelipatan 0,05) agar titik terendah frekuensi tidak menyentuh ambang.
  function bessMinimum(o, ambang) {
    const p = lengkapi(o), batas = ambang == null ? p.batasUfls : ambang;
    if (dinamika(Object.assign({}, p, { bessMW: 0 })).nadir >= batas) return 0;
    let lo = 0, hi = Math.max(1, p.beban);
    while (dinamika(Object.assign({}, p, { bessMW: hi })).nadir < batas) { hi *= 2; if (hi > 100) return Infinity; }
    for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (dinamika(Object.assign({}, p, { bessMW: m })).nadir >= batas) hi = m; else lo = m; }
    return Math.round(Math.ceil(hi / 0.05 - 1e-9) * 5) / 100;
  }

  /* ───────────── regulasi frekuensi harian ───────────── */
  const BAWAAN_REG = { bessMW: 1, bessMWh: 1, rte: 88, socAwal: 50, socMin: 10, socMax: 90, penuhHz: 0.2, pitaMati: 0.02,
    sigma: 0.05, tau: 120, hari: 7, langkah: 10, pulih: true, pulihPersen: 20, benih: 3 };

  function acak(benih) {
    let a = (Math.floor(num(benih, 1)) >>> 0) || 1;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  // Deviasi frekuensi (Hz) proses Ornstein–Uhlenbeck: rata-rata nol, simpangan baku sigma, waktu korelasi tau.
  function sinyalFrekuensi(o) {
    const q = Object.assign({}, BAWAAN_REG, o || {});
    const r = acak(q.benih), n = Math.round(q.hari * 86400 / q.langkah), out = new Float64Array(n);
    const a = Math.exp(-q.langkah / q.tau), b = q.sigma * Math.sqrt(1 - a * a);
    let x = 0;
    for (let i = 0; i < n; i++) {
      const u1 = Math.max(1e-12, r()), u2 = r();
      const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
      x = a * x + b * z; out[i] = x;
    }
    return out;
  }

  function regulasi(o, sinyal) {
    const q = Object.assign({}, BAWAAN_REG, o || {});
    for (const k of Object.keys(BAWAAN_REG)) if (typeof BAWAAN_REG[k] === 'number') q[k] = num(q[k], BAWAAN_REG[k]);
    q.pulih = !!q.pulih;
    const sig = sinyal || sinyalFrekuensi(q);
    const n = sig.length, jam = q.langkah / 3600, eta = Math.sqrt(clamp(q.rte, 50, 100) / 100);
    const kap = Math.max(0.01, q.bessMWh);
    let soc = clamp(q.socAwal, 0, 100), socMin = soc, socMax = soc, masuk = 0, keluar = 0, gagal = 0;
    const per = Math.max(1, Math.round(900 / q.langkah)); // titik grafik tiap 15 menit
    const seriSoc = [], seriF = [];
    for (let i = 0; i < n; i++) {
      const df = sig[i];
      let target = 0;
      if (Math.abs(df) > q.pitaMati) target = clamp(-(Math.abs(df) - q.pitaMati) * Math.sign(df) / q.penuhHz * q.bessMW, -q.bessMW, q.bessMW);
      else if (q.pulih) target = clamp((soc - 50) / 50, -1, 1) * q.bessMW * q.pulihPersen / 100; // + keluar (melepas) bila SoC > 50%
      // positif = baterai melepas ke jaringan
      let e = 0;
      if (target > 0) { e = target * jam / eta; const ada = (soc - q.socMin) / 100 * kap; if (e > ada) { gagal++; e = Math.max(0, ada); } soc -= e / kap * 100; keluar += e * eta; }
      else if (target < 0) { e = -target * jam * eta; const ruang = (q.socMax - soc) / 100 * kap; if (e > ruang) { gagal++; e = Math.max(0, ruang); } soc += e / kap * 100; masuk += e / eta; }
      if (soc < socMin) socMin = soc; if (soc > socMax) socMax = soc;
      if (i % per === 0) { seriSoc.push(soc); seriF.push(50 + df); }
    }
    const hari = n * q.langkah / 86400;
    const siklus = (masuk + keluar) / 2 / kap / hari;
    const rugi = masuk - keluar;
    return { q, n, hari, socAkhir: soc, socMin, socMax, masukMWh: masuk, keluarMWh: keluar, rugiMWh: rugi,
      siklusHari: siklus, persenGagal: gagal / n * 100, seriSoc, seriF, menitPerTitik: per * q.langkah / 60,
      // Ketahanan: berapa menit daya penuh bisa ditahan dari SoC terendah yang pernah terjadi.
      menitTahan: Math.max(0, (socMin - q.socMin) / 100 * kap * eta / q.bessMW * 60) };
  }

  function periksa(jawab, benar, toleransi) {
    const j = num(jawab, NaN);
    if (!Number.isFinite(j) || !Number.isFinite(benar)) return false;
    const tol = toleransi == null ? 0.03 : toleransi;
    return Math.abs(j - benar) <= Math.abs(benar) * tol + 1e-9;
  }

  return { BAWAAN, SKENARIO, BAWAAN_REG, num, clamp, lengkapi, awal, dinamika, bessMinimum, acak, sinyalFrekuensi, regulasi, periksa };
});
