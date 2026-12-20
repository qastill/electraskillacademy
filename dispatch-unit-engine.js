/* Mesin hitung Lab Economic Dispatch & Unit Commitment (Electra Skill Academy).
 *
 * Ditulis sendiri dari metode buku teks operasi sistem tenaga, tanpa menyalin
 * kode pihak lain:
 *   - biaya bahan bakar kuadratik C(P) = a + bP + cP² per unit;
 *   - economic dispatch dengan iterasi lambda (langkah Newton yang dijaga
 *     bisection), batas Pmin/Pmax, dan opsi rugi transmisi dengan koefisien B
 *     (rumus Kron) beserta faktor penalti;
 *   - unit commitment 24 jam dengan dua cara: daftar prioritas (biaya rata-rata
 *     beban penuh) dan pemrograman dinamis maju yang eksak; keduanya menghormati
 *     waktu nyala/mati minimum, biaya start panas/dingin, status awal, dan
 *     cadangan putar;
 *   - pencacahan menyeluruh (brute force) untuk kasus kecil sebagai pembanding;
 *   - pemeriksaan laju ramp pada jadwal terpilih (dispatch berurutan per jam).
 *
 * Kasus "buku teks" memakai koefisien yang banyak dipakai di buku teks (satuan
 * biaya generik). Kasus "sistem pulau" memakai rupiah dan semuanya angka contoh
 * rekaan untuk latihan, bukan data pembangkit atau tarif sungguhan.
 * Satuan: MW, MWh, jam. Dipakai dispatch-unit.html dan tests/dispatch-unit.test.mjs.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.DISPATCHUNIT = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const num = (v, d) => { const n = typeof v === 'number' ? v : parseFloat(String(v == null ? '' : v).replace(',', '.')); return Number.isFinite(n) ? n : (d === undefined ? 0 : d); };
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const salin = (o) => JSON.parse(JSON.stringify(o));
  const C_MIN = 1e-6; // c = 0 (biaya linear) didekati dengan kemiringan sangat kecil

  /* ───────────── kasus bawaan ───────────── */
  const ED_KASUS = {
    buku: {
      nama: 'Buku teks 3 unit', satuan: 's.b.', beban: 800, rugi: false,
      ket: 'Tiga unit termal dengan koefisien biaya klasik buku teks (satuan biaya generik per jam). Pada beban 800 MW tidak ada unit yang menyentuh batas.',
      unit: [
        { nama: 'Unit 1', a: 500, b: 5.3, c: 0.004, Pmin: 200, Pmax: 450 },
        { nama: 'Unit 2', a: 400, b: 5.5, c: 0.006, Pmin: 150, Pmax: 350 },
        { nama: 'Unit 3', a: 200, b: 5.8, c: 0.009, Pmin: 100, Pmax: 225 }
      ]
    },
    rugi: {
      nama: 'Tiga unit dengan rugi transmisi (koefisien B)', satuan: 's.b.', beban: 150, rugi: true, baseMVA: 100,
      ket: 'Tiga unit dengan rugi transmisi dihitung dari koefisien B (pu pada 100 MVA). Unit yang jauh dari beban dibebani faktor penalti.',
      unit: [
        { nama: 'Unit 1', a: 200, b: 7, c: 0.008, Pmin: 10, Pmax: 85 },
        { nama: 'Unit 2', a: 180, b: 6.3, c: 0.009, Pmin: 10, Pmax: 80 },
        { nama: 'Unit 3', a: 140, b: 6.8, c: 0.007, Pmin: 10, Pmax: 70 }
      ],
      B: [[0.0218, 0.0093, 0.0028], [0.0093, 0.0228, 0.0017], [0.0028, 0.0017, 0.0179]],
      B0: [0.0003, 0.0031, 0.0015], B00: 0.00030523
    },
    pulau: {
      nama: 'Sistem pulau, rupiah (angka contoh)', satuan: 'Rp', beban: 100, rugi: false,
      ket: 'Dua PLTU batubara, satu PLTMG gas, dan dua PLTD di sebuah sistem pulau rekaan. Koefisien biaya dalam rupiah adalah angka contoh.',
      unit: [
        { nama: 'PLTU-1', a: 9e6, b: 420000, c: 900, Pmin: 15, Pmax: 50 },
        { nama: 'PLTU-2', a: 8e6, b: 440000, c: 1100, Pmin: 12, Pmax: 40 },
        { nama: 'PLTMG', a: 4e6, b: 950000, c: 2500, Pmin: 5, Pmax: 30 },
        { nama: 'PLTD-1', a: 1.5e6, b: 2300000, c: 8000, Pmin: 2, Pmax: 10 },
        { nama: 'PLTD-2', a: 1.5e6, b: 2400000, c: 9000, Pmin: 2, Pmax: 10 }
      ]
    }
  };

  // Bentuk profil beban harian (fraksi beban puncak, jam 00–23).
  const PROFIL = {
    kerja: { nama: 'Hari kerja, puncak malam', f: [0.56, 0.53, 0.51, 0.5, 0.51, 0.56, 0.64, 0.7, 0.74, 0.76, 0.78, 0.79, 0.78, 0.78, 0.77, 0.76, 0.76, 0.8, 0.94, 1, 0.97, 0.88, 0.75, 0.64] },
    libur: { nama: 'Akhir pekan', f: [0.55, 0.52, 0.5, 0.49, 0.49, 0.52, 0.56, 0.6, 0.63, 0.66, 0.68, 0.69, 0.69, 0.68, 0.67, 0.67, 0.68, 0.74, 0.88, 0.93, 0.9, 0.82, 0.71, 0.61] },
    siang: { nama: 'Kawasan industri, puncak siang', f: [0.6, 0.58, 0.57, 0.57, 0.58, 0.62, 0.72, 0.85, 0.95, 0.98, 1, 0.99, 0.92, 0.97, 0.99, 0.97, 0.92, 0.85, 0.83, 0.82, 0.78, 0.72, 0.66, 0.62] },
    datar: { nama: 'Datar', f: new Array(24).fill(1) }
  };

  const UC_KASUS = {
    pulau: {
      nama: 'Sistem pulau 5 unit (angka contoh)', satuan: 'Rp', cadangan: 10, puncak: 105, profil: 'kerja',
      ket: 'PLTU murah tetapi lambat dan mahal untuk dinyalakan; PLTMG dan PLTD cepat tetapi mahal per MWh. Semua angka contoh.',
      unit: [
        { nama: 'PLTU-1', a: 9e6, b: 420000, c: 900, Pmin: 15, Pmax: 50, minNyala: 8, minMati: 8, startPanas: 60e6, startDingin: 150e6, jamDingin: 8, awal: 12, naik: 15, turun: 15 },
        { nama: 'PLTU-2', a: 8e6, b: 440000, c: 1100, Pmin: 12, Pmax: 40, minNyala: 8, minMati: 8, startPanas: 50e6, startDingin: 120e6, jamDingin: 8, awal: 12, naik: 12, turun: 12 },
        { nama: 'PLTMG', a: 4e6, b: 950000, c: 2500, Pmin: 5, Pmax: 30, minNyala: 3, minMati: 2, startPanas: 8e6, startDingin: 15e6, jamDingin: 4, awal: -4, naik: 30, turun: 30 },
        { nama: 'PLTD-1', a: 1.5e6, b: 2300000, c: 8000, Pmin: 2, Pmax: 10, minNyala: 1, minMati: 1, startPanas: 1.5e6, startDingin: 2e6, jamDingin: 2, awal: -6, naik: 0, turun: 0 },
        { nama: 'PLTD-2', a: 1.5e6, b: 2400000, c: 9000, Pmin: 2, Pmax: 10, minNyala: 1, minMati: 1, startPanas: 1.5e6, startDingin: 2e6, jamDingin: 2, awal: -6, naik: 0, turun: 0 }
      ]
    },
    empat: {
      nama: 'Empat unit, biaya start besar (angka contoh)', satuan: 'Rp', cadangan: 10, puncak: 260, profil: 'kerja',
      ket: 'Empat unit dengan biaya start dan waktu minimum yang berbeda. Daftar prioritas mudah tertipu: menyalakan unit murah sebentar saja bisa lebih mahal karena biaya start-nya.',
      unit: [
        { nama: 'Unit A', a: 18e6, b: 520000, c: 600, Pmin: 50, Pmax: 120, minNyala: 4, minMati: 4, startPanas: 90e6, startDingin: 180e6, jamDingin: 5, awal: 8, naik: 0, turun: 0 },
        { nama: 'Unit B', a: 12e6, b: 600000, c: 900, Pmin: 30, Pmax: 80, minNyala: 4, minMati: 3, startPanas: 70e6, startDingin: 140e6, jamDingin: 5, awal: -3, naik: 0, turun: 0 },
        { nama: 'Unit C', a: 6e6, b: 880000, c: 2000, Pmin: 15, Pmax: 60, minNyala: 2, minMati: 2, startPanas: 25e6, startDingin: 40e6, jamDingin: 3, awal: 4, naik: 0, turun: 0 },
        { nama: 'Unit D', a: 2e6, b: 1500000, c: 6000, Pmin: 5, Pmax: 30, minNyala: 1, minMati: 1, startPanas: 3e6, startDingin: 4e6, jamDingin: 2, awal: -2, naik: 0, turun: 0 }
      ]
    },
    kecil: {
      nama: 'Tiga unit, 6 jam (untuk dicek tangan)', satuan: 'Rp', cadangan: 0, puncak: 0, profil: '',
      ket: 'Kasus kecil yang semua kemungkinannya (2¹⁸ jadwal) masih bisa dicacah satu per satu. Dipakai untuk membuktikan pemrograman dinamis memberi hasil terbaik.',
      beban: [150, 220, 300, 260, 180, 140],
      unit: [
        { nama: 'Unit 1', a: 15e6, b: 500000, c: 700, Pmin: 60, Pmax: 200, minNyala: 2, minMati: 2, startPanas: 60e6, startDingin: 90e6, jamDingin: 3, awal: 3, naik: 0, turun: 0 },
        { nama: 'Unit 2', a: 8e6, b: 700000, c: 1500, Pmin: 30, Pmax: 100, minNyala: 2, minMati: 1, startPanas: 20e6, startDingin: 30e6, jamDingin: 2, awal: -1, naik: 0, turun: 0 },
        { nama: 'Unit 3', a: 2e6, b: 1300000, c: 5000, Pmin: 10, Pmax: 50, minNyala: 1, minMati: 1, startPanas: 4e6, startDingin: 5e6, jamDingin: 1, awal: -2, naik: 0, turun: 0 }
      ]
    }
  };

  function profilBeban(kunci, puncak) {
    const p = PROFIL[kunci] || PROFIL.kerja;
    return p.f.map((f) => Math.round(f * num(puncak, 100) * 10) / 10);
  }

  function rapikanUnit(u, i) {
    const o = {
      nama: String(u.nama == null || u.nama === '' ? 'Unit ' + (i + 1) : u.nama),
      a: num(u.a), b: num(u.b), c: Math.max(0, num(u.c)),
      Pmin: Math.max(0, num(u.Pmin)), Pmax: Math.max(0, num(u.Pmax)),
      minNyala: Math.max(0, Math.round(num(u.minNyala))), minMati: Math.max(0, Math.round(num(u.minMati))),
      startPanas: Math.max(0, num(u.startPanas)), startDingin: Math.max(0, num(u.startDingin)),
      jamDingin: Math.max(0, Math.round(num(u.jamDingin))), awal: Math.round(num(u.awal, -1)),
      naik: Math.max(0, num(u.naik)), turun: Math.max(0, num(u.turun))
    };
    if (o.Pmax < o.Pmin) { const t = o.Pmax; o.Pmax = o.Pmin; o.Pmin = t; }
    return o;
  }

  const biaya = (u, P) => u.a + u.b * P + u.c * P * P;
  const inkremental = (u, P) => u.b + 2 * u.c * P;
  const rataBebanPenuh = (u) => u.Pmax > 0 ? biaya(u, u.Pmax) / u.Pmax : Infinity;

  /* ───────────── economic dispatch ───────────── */
  // P_i(λ) tanpa rugi: (λ − b)/(2c), dipotong ke [lo, hi].
  function pDariLambda(u, lam, lo, hi) { return clamp((lam - u.b) / (2 * Math.max(u.c, C_MIN)), lo, hi); }

  // Dispatch cepat untuk sekumpulan unit (tanpa rugi) dengan bisection lambda. lo/hi opsional per unit.
  function edCepat(unit, D, lo, hi) {
    const n = unit.length;
    const L = lo || unit.map((u) => u.Pmin), H = hi || unit.map((u) => u.Pmax);
    let sLo = 0, sHi = 0;
    for (let i = 0; i < n; i++) { sLo += L[i]; sHi += H[i]; }
    if (D < sLo - 1e-7 || D > sHi + 1e-7) return { layak: false, sLo, sHi };
    let a = Infinity, b = -Infinity;
    for (let i = 0; i < n; i++) { a = Math.min(a, inkremental(unit[i], L[i])); b = Math.max(b, inkremental(unit[i], H[i])); }
    a -= 1; b += 1;
    let lam = a;
    for (let k = 0; k < 200; k++) {
      lam = (a + b) / 2;
      let s = 0; for (let i = 0; i < n; i++) s += pDariLambda(unit[i], lam, L[i], H[i]);
      if (Math.abs(s - D) < 1e-9) break;
      if (s < D) a = lam; else b = lam;
      if (b - a < 1e-12 * Math.max(1, Math.abs(lam))) break;
    }
    const P = unit.map((u, i) => pDariLambda(u, lam, L[i], H[i]));
    // tutup sisa kecil pada unit yang tidak di batas
    let sisa = D - P.reduce((s, x) => s + x, 0);
    for (let i = 0; i < n && Math.abs(sisa) > 1e-9; i++) {
      const ruang = sisa > 0 ? H[i] - P[i] : P[i] - L[i];
      const d = sisa > 0 ? Math.min(sisa, ruang) : -Math.min(-sisa, ruang);
      P[i] += d; sisa -= d;
    }
    let total = 0; for (let i = 0; i < n; i++) total += biaya(unit[i], P[i]);
    return { layak: true, P, lambda: lam, biaya: total };
  }

  // Rugi transmisi (MW) dengan rumus Kron. B, B0, B00 dalam pu pada baseMVA; P dalam MW.
  function rugiKron(P, R) {
    const base = R.baseMVA || 100, n = P.length, p = P.map((x) => x / base);
    let s = 0;
    for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) s += p[i] * R.B[i][j] * p[j]; s += (R.B0[i] || 0) * p[i]; }
    return (s + (R.B00 || 0)) * base;
  }
  // ∂PL/∂Pi (tanpa satuan)
  function rugiTurunan(P, R) {
    const base = R.baseMVA || 100, n = P.length;
    return P.map((_, i) => { let s = 0; for (let j = 0; j < n; j++) s += 2 * R.B[i][j] * P[j] / base; return s + (R.B0[i] || 0); });
  }

  // P_i untuk λ tertentu bila ada rugi: persamaan koordinasi diselesaikan berulang (Gauss-Seidel).
  function pRugi(unit, lam, R, awal) {
    const base = R.baseMVA || 100, n = unit.length, P = awal ? awal.slice() : unit.map((u) => (u.Pmin + u.Pmax) / 2);
    for (let it = 0; it < 500; it++) {
      let ubah = 0;
      for (let i = 0; i < n; i++) {
        const u = unit[i];
        let s = 0; for (let j = 0; j < n; j++) if (j !== i) s += R.B[i][j] / base * P[j];
        const pb = clamp((lam * (1 - (R.B0[i] || 0) - 2 * s) - u.b) / (2 * (Math.max(u.c, C_MIN) + lam * R.B[i][i] / base)), u.Pmin, u.Pmax);
        ubah = Math.max(ubah, Math.abs(pb - P[i])); P[i] = pb;
      }
      if (ubah < 1e-10) break;
    }
    return P;
  }

  function ed(kasus, opsi) {
    const k = salin(kasus || ED_KASUS.buku), o = Object.assign({ tol: 1e-6, maksIter: 100 }, opsi || {});
    const unit = (k.unit || []).map(rapikanUnit), n = unit.length, D = num(k.beban);
    const galat = [];
    if (!n) galat.push('Belum ada unit.');
    if (!(D > 0)) galat.push('Beban harus lebih dari nol.');
    const sMin = unit.reduce((s, u) => s + u.Pmin, 0), sMaks = unit.reduce((s, u) => s + u.Pmax, 0);
    let R = null;
    if (k.rugi) {
      R = { baseMVA: num(k.baseMVA, 100), B: [], B0: [], B00: num(k.B00) };
      for (let i = 0; i < n; i++) {
        R.B.push(unit.map((_, j) => num(k.B && k.B[i] && k.B[i][j])));
        R.B0.push(num(k.B0 && k.B0[i]));
      }
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (Math.abs(R.B[i][j] - R.B[j][i]) > 1e-12) { galat.push('Matriks B harus simetris (Bij = Bji).'); i = n; break; }
    }
    if (n && D > 0) {
      if (D < sMin - 1e-9) galat.push(`Beban ${D} MW lebih kecil dari jumlah Pmin ${sMin} MW.`);
      if (!R && D > sMaks + 1e-9) galat.push(`Beban ${D} MW lebih besar dari jumlah Pmax ${sMaks} MW.`);
    }
    if (galat.length) return { ok: false, galat };

    const langkah = [];
    const hitungP = (lam, awal) => R ? pRugi(unit, lam, R, awal) : unit.map((u) => pDariLambda(u, lam, u.Pmin, u.Pmax));
    const selisih = (P) => D + (R ? rugiKron(P, R) : 0) - P.reduce((s, x) => s + x, 0);
    // braket awal
    let lo = Math.min(...unit.map((u) => inkremental(u, u.Pmin))) * 0.5 - 1, hi = Math.max(...unit.map((u) => inkremental(u, u.Pmax))) * (R ? 3 : 1) + 1;
    if (selisih(hitungP(hi)) > 0) {
      return { ok: false, galat: ['Kapasitas unit tidak cukup untuk beban ditambah rugi transmisi.'] };
    }
    // tebakan awal: rata-rata biaya inkremental di titik tengah
    let lam = unit.reduce((s, u) => s + inkremental(u, (u.Pmin + u.Pmax) / 2), 0) / n;
    let P = hitungP(lam), konvergen = false;
    for (let it = 0; it <= o.maksIter; it++) {
      const dP = selisih(P);
      langkah.push({ iter: it, lambda: lam, jumlahP: P.reduce((s, x) => s + x, 0), rugi: R ? rugiKron(P, R) : 0, dP });
      if (Math.abs(dP) < o.tol) { konvergen = true; break; }
      if (dP > 0) lo = lam; else hi = lam;
      // langkah buku teks: Δλ = ΔP / Σ 1/(2c) untuk unit yang tidak di batas
      let sumInv = 0;
      unit.forEach((u, i) => { if (P[i] > u.Pmin + 1e-9 && P[i] < u.Pmax - 1e-9) sumInv += 1 / (2 * Math.max(u.c, C_MIN)); });
      let baru = sumInv > 0 ? lam + dP / sumInv : NaN;
      if (!(baru > lo && baru < hi)) baru = (lo + hi) / 2; // jaga dengan bisection
      lam = baru;
      P = hitungP(lam, P);
    }
    const rugi = R ? rugiKron(P, R) : 0;
    const dPL = R ? rugiTurunan(P, R) : unit.map(() => 0);
    const hasilUnit = unit.map((u, i) => {
      const ic = inkremental(u, P[i]), L = 1 / (1 - dPL[i]);
      return {
        nama: u.nama, P: P[i], biaya: biaya(u, P[i]), IC: ic, penalti: L, ICxL: ic * L,
        batas: P[i] <= u.Pmin + 1e-6 ? 'Pmin' : P[i] >= u.Pmax - 1e-6 ? 'Pmax' : ''
      };
    });
    const total = hasilUnit.reduce((s, h) => s + h.biaya, 0);
    return {
      ok: true, konvergen, lambda: lam, P, unit: hasilUnit, total, rugi, beban: D, langkah, satuan: k.satuan || 'Rp',
      biayaRata: total / D, sMin, sMaks, pakaiRugi: !!R, unitData: unit
    };
  }

  // λ sistem untuk beban dari ΣPmin sampai ΣPmax (tanpa rugi) — kurva biaya inkremental sistem.
  function kurvaLambda(unitMentah, titik) {
    const unit = unitMentah.map(rapikanUnit), m = Math.max(2, titik || 40);
    const sMin = unit.reduce((s, u) => s + u.Pmin, 0), sMaks = unit.reduce((s, u) => s + u.Pmax, 0);
    const out = [];
    for (let i = 0; i <= m; i++) {
      const D = sMin + (sMaks - sMin) * i / m, r = edCepat(unit, D);
      if (r.layak) out.push({ D, lambda: r.lambda, biaya: r.biaya });
    }
    return out;
  }

  /* ───────────── unit commitment ───────────── */
  function siapkanUC(kasus) {
    const k = salin(kasus || UC_KASUS.pulau);
    const unit = (k.unit || []).map(rapikanUnit);
    const beban = (k.beban && k.beban.length ? k.beban : profilBeban(k.profil, k.puncak)).map((x) => Math.max(0, num(x)));
    const cad = Math.max(0, num(k.cadangan)) / 100;
    const n = unit.length, T = beban.length;
    const galat = [];
    if (!n) galat.push('Belum ada unit.');
    if (n > 10) galat.push('Paling banyak 10 unit.');
    if (!T) galat.push('Profil beban kosong.');
    if (T > 48) galat.push('Paling banyak 48 jam.');
    const sMaks = unit.reduce((s, u) => s + u.Pmax, 0);
    beban.forEach((D, t) => { if (D * (1 + cad) > sMaks + 1e-9) galat.push(`Jam ${t}: beban ${D} MW + cadangan ${Math.round(cad * 100)}% melebihi kapasitas semua unit (${sMaks} MW).`); });
    const capOn = unit.map((u) => Math.max(1, u.minNyala));
    const capOff = unit.map((u) => Math.max(1, u.minMati, u.jamDingin + 1));
    const awal = unit.map((u, i) => u.awal > 0 ? Math.min(u.awal, capOn[i]) : -Math.min(u.awal < 0 ? -u.awal : capOff[i], capOff[i]));
    // biaya start bila sudah mati h jam
    const biayaStart = (i, h) => { const u = unit[i]; return (u.jamDingin > 0 && u.startDingin > 0 && h > u.jamDingin) ? u.startDingin : u.startPanas; };
    // cache dispatch per (jam, kombinasi)
    const cache = new Map();
    const jam = (t, mask) => {
      const kunci = t * 2048 + mask;
      let r = cache.get(kunci);
      if (r) return r;
      const idx = []; for (let i = 0; i < n; i++) if (mask & (1 << i)) idx.push(i);
      const D = beban[t];
      const cap = idx.reduce((s, i) => s + unit[i].Pmax, 0), pmin = idx.reduce((s, i) => s + unit[i].Pmin, 0);
      if (!idx.length || cap < D * (1 + cad) - 1e-9 || pmin > D + 1e-9 || cap < D - 1e-9) r = { layak: false, cap, pmin };
      else {
        const e = edCepat(idx.map((i) => unit[i]), D);
        const P = new Array(n).fill(0); idx.forEach((i, a) => { P[i] = e.P[a]; });
        r = { layak: true, P, lambda: e.lambda, biaya: e.biaya, cap, pmin };
      }
      cache.set(kunci, r);
      return r;
    };
    return { k, unit, beban, cad, n, T, galat, capOn, capOff, awal, biayaStart, jam, satuan: k.satuan || 'Rp' };
  }

  // Evaluasi sebuah jadwal (array mask per jam): cek kendala dan hitung biaya.
  function evaluasi(S, jadwal) {
    const { unit, n, T, capOn, awal, biayaStart } = S;
    let s = awal.slice(), bahan = 0, start = 0, jumlahStart = 0;
    const pelanggaran = [], perJam = [], kejadianStart = [];
    for (let t = 0; t < T; t++) {
      const mask = jadwal[t];
      let startJam = 0;
      for (let i = 0; i < n; i++) {
        const on = !!(mask & (1 << i)), u = unit[i];
        if (s[i] > 0) {
          if (on) s[i] = Math.min(s[i] + 1, capOn[i]);
          else { if (s[i] < u.minNyala) pelanggaran.push(`Jam ${t}: ${u.nama} dimatikan sebelum ${u.minNyala} jam menyala.`); s[i] = -1; }
        } else {
          const h = -s[i];
          if (on) {
            if (h < u.minMati) pelanggaran.push(`Jam ${t}: ${u.nama} dinyalakan sebelum ${u.minMati} jam mati.`);
            const c = biayaStart(i, h); startJam += c; jumlahStart++; kejadianStart.push({ t, i, biaya: c, dingin: u.jamDingin > 0 && u.startDingin > 0 && h > u.jamDingin });
            s[i] = 1;
          } else s[i] = -Math.min(h + 1, S.capOff[i]);
        }
      }
      const r = S.jam(t, mask);
      if (!r.layak) pelanggaran.push(`Jam ${t}: kombinasi unit tidak memenuhi beban ${S.beban[t]} MW dan cadangan (kapasitas ${r.cap} MW, jumlah Pmin ${r.pmin} MW).`);
      bahan += r.layak ? r.biaya : 0; start += startJam;
      perJam.push({ t, mask, D: S.beban[t], P: r.layak ? r.P : new Array(n).fill(0), lambda: r.layak ? r.lambda : NaN, biaya: r.layak ? r.biaya : NaN, start: startJam, cap: r.cap, layak: r.layak });
    }
    return { layak: pelanggaran.length === 0, pelanggaran, biayaBahan: bahan, biayaStart: start, total: bahan + start, jumlahStart, perJam, kejadianStart, jadwal: jadwal.slice() };
  }

  // Pemrograman dinamis maju. Status = penghitung jam nyala (+) / mati (−) tiap unit, dipotong di nilai
  // yang tidak lagi memengaruhi kendala atau biaya start; dengan begitu hasilnya optimum eksak.
  function ucDP(kasus, opsi) {
    const S = kasus && kasus.jam ? kasus : siapkanUC(kasus);
    if (S.galat.length) return { ok: false, galat: S.galat };
    const o = Object.assign({ batasStatus: 60000 }, opsi || {});
    const { unit, n, T, capOn, capOff, biayaStart } = S;
    let lapis = new Map([[S.awal.join(','), { biaya: 0, s: S.awal.slice(), asal: null, mask: -1 }]]);
    const riwayat = [];
    let eksak = true, statusMaks = 1;
    for (let t = 0; t < T; t++) {
      const baru = new Map();
      for (const [kunci, st] of lapis) {
        // pilihan tiap unit: [nyala?, penghitung baru, biaya start]
        const pil = [];
        for (let i = 0; i < n; i++) {
          const s = st.s[i], u = unit[i], p = [];
          if (s > 0) { p.push([1, Math.min(s + 1, capOn[i]), 0]); if (s >= u.minNyala) p.push([0, -1, 0]); }
          else { const h = -s; p.push([0, -Math.min(h + 1, capOff[i]), 0]); if (h >= u.minMati) p.push([1, 1, biayaStart(i, h)]); }
          pil.push(p);
        }
        const ind = new Array(n).fill(0);
        for (;;) {
          let mask = 0, start = 0;
          const s2 = new Array(n);
          for (let i = 0; i < n; i++) { const c = pil[i][ind[i]]; if (c[0]) mask |= 1 << i; s2[i] = c[1]; start += c[2]; }
          const r = S.jam(t, mask);
          if (r.layak) {
            const b = st.biaya + r.biaya + start, kb = s2.join(',');
            const ada = baru.get(kb);
            if (!ada || b < ada.biaya - 1e-9) baru.set(kb, { biaya: b, s: s2, asal: kunci, mask });
          }
          let i = 0;
          while (i < n && ++ind[i] >= pil[i].length) { ind[i] = 0; i++; }
          if (i === n) break;
        }
      }
      if (!baru.size) return { ok: false, galat: [`Tidak ada jadwal yang layak pada jam ${t}. Periksa kapasitas, cadangan, Pmin, atau waktu minimum unit.`] };
      statusMaks = Math.max(statusMaks, baru.size);
      if (baru.size > o.batasStatus) {
        eksak = false;
        const urut = [...baru.entries()].sort((a, b) => a[1].biaya - b[1].biaya).slice(0, o.batasStatus);
        lapis = new Map(urut);
      } else lapis = baru;
      riwayat.push(lapis);
    }
    // telusur balik
    let terbaik = null, kTerbaik = null;
    for (const [kb, st] of lapis) if (!terbaik || st.biaya < terbaik.biaya) { terbaik = st; kTerbaik = kb; }
    const jadwal = new Array(T);
    let kb = kTerbaik;
    for (let t = T - 1; t >= 0; t--) { const st = riwayat[t].get(kb); jadwal[t] = st.mask; kb = st.asal; }
    const ev = evaluasi(S, jadwal);
    return Object.assign(ev, { ok: true, metode: 'dp', eksak, statusMaks, nilaiDP: terbaik.biaya, S });
  }

  // Daftar prioritas: urut biaya rata-rata beban penuh; tiap jam nyalakan unit termurah sampai beban +
  // cadangan tertutup, dengan aturan waktu nyala/mati minimum dan pandangan ke depan sederhana.
  function ucPrioritas(kasus) {
    const S = kasus && kasus.jam ? kasus : siapkanUC(kasus);
    if (S.galat.length) return { ok: false, galat: S.galat };
    const { unit, n, T, beban, cad, capOn, capOff } = S;
    const urutan = unit.map((u, i) => i).sort((a, b) => rataBebanPenuh(unit[a]) - rataBebanPenuh(unit[b]));
    // kebutuhan murni daftar (tanpa kendala waktu)
    const perlu = beban.map((D) => {
      let cap = 0; const set = new Set();
      for (const i of urutan) { if (cap >= D * (1 + cad) - 1e-9 && cap >= D) break; set.add(i); cap += unit[i].Pmax; }
      return set;
    });
    const s = S.awal.slice(), jadwal = [];
    for (let t = 0; t < T; t++) {
      const D = beban[t], on = new Set();
      // wajib nyala (belum memenuhi waktu nyala minimum)
      for (let i = 0; i < n; i++) if (s[i] > 0 && s[i] < unit[i].minNyala) on.add(i);
      const bolehNyala = (i) => s[i] > 0 || -s[i] >= unit[i].minMati;
      let cap = [...on].reduce((x, i) => x + unit[i].Pmax, 0);
      for (const i of urutan) {
        if (cap >= D * (1 + cad) - 1e-9 && cap >= D) break;
        if (on.has(i) || !bolehNyala(i)) continue;
        on.add(i); cap += unit[i].Pmax;
      }
      // pandangan ke depan: unit yang sedang nyala dan akan diperlukan lagi dalam masa mati minimumnya tetap dinyalakan
      for (let i = 0; i < n; i++) {
        if (on.has(i) || s[i] <= 0) continue;
        const jangka = Math.max(1, unit[i].minMati);
        for (let d = 1; d <= jangka && t + d < T; d++) if (perlu[t + d].has(i)) { on.add(i); break; }
      }
      // jumlah Pmin terlalu besar: matikan unit termahal yang boleh dimatikan selama cadangan tetap cukup
      let pmin = [...on].reduce((x, i) => x + unit[i].Pmin, 0);
      cap = [...on].reduce((x, i) => x + unit[i].Pmax, 0);
      for (const i of [...urutan].reverse()) {
        if (pmin <= D + 1e-9) break;
        if (!on.has(i) || (s[i] > 0 && s[i] < unit[i].minNyala)) continue;
        if (cap - unit[i].Pmax < D * (1 + cad) - 1e-9) continue;
        on.delete(i); pmin -= unit[i].Pmin; cap -= unit[i].Pmax;
      }
      let mask = 0; on.forEach((i) => { mask |= 1 << i; });
      jadwal.push(mask);
      for (let i = 0; i < n; i++) {
        if (on.has(i)) s[i] = s[i] > 0 ? Math.min(s[i] + 1, capOn[i]) : 1;
        else s[i] = s[i] > 0 ? -1 : -Math.min(-s[i] + 1, capOff[i]);
      }
    }
    const ev = evaluasi(S, jadwal);
    return Object.assign(ev, { ok: true, metode: 'prioritas', urutan, S });
  }

  // Pencacahan menyeluruh: semua 2^(n·T) jadwal. Hanya untuk kasus kecil (n·T ≤ 22).
  function ucBruteForce(kasus) {
    const S = kasus && kasus.jam ? kasus : siapkanUC(kasus);
    if (S.galat.length) return { ok: false, galat: S.galat };
    const { n, T } = S;
    if (n * T > 22) return { ok: false, galat: ['Terlalu besar untuk dicacah (n × jam > 22).'] };
    const M = 1 << n, jadwal = new Array(T).fill(0);
    let terbaik = null, dicek = 0;
    const rek = (t) => {
      if (t === T) { dicek++; const ev = evaluasi(S, jadwal); if (ev.layak && (!terbaik || ev.total < terbaik.total - 1e-9)) terbaik = ev; return; }
      for (let m = 0; m < M; m++) { if (!S.jam(t, m).layak) continue; jadwal[t] = m; rek(t + 1); }
    };
    rek(0);
    if (!terbaik) return { ok: false, galat: ['Tidak ada jadwal yang layak.'], dicek };
    return Object.assign(terbaik, { ok: true, metode: 'brute', dicek });
  }

  // Dispatch berurutan dengan batas ramp untuk jadwal yang sudah dipilih.
  function cekRamp(S, jadwal) {
    const { unit, n, T, beban } = S;
    const adaRamp = unit.some((u) => u.naik > 0 || u.turun > 0);
    let prev = null, biayaTotal = 0;
    const masalah = [], P = [];
    for (let t = 0; t < T; t++) {
      const idx = []; for (let i = 0; i < n; i++) if (jadwal[t] & (1 << i)) idx.push(i);
      const lo = idx.map((i) => { const u = unit[i]; return prev && prev[i] > 0 && u.turun > 0 ? Math.max(u.Pmin, prev[i] - u.turun) : u.Pmin; });
      const hi = idx.map((i) => { const u = unit[i]; return prev && prev[i] > 0 && u.naik > 0 ? Math.min(u.Pmax, prev[i] + u.naik) : u.Pmax; });
      // unit yang baru menyala boleh mulai dari Pmin sampai Pmin + laju naik
      // (pada jam 0, unit yang status awalnya menyala dianggap sudah berjalan dan bebas dari batas ini)
      idx.forEach((i, a) => {
        const u = unit[i], baruNyala = prev ? !(prev[i] > 0) : u.awal <= 0;
        if (baruNyala && u.naik > 0) hi[a] = Math.min(u.Pmax, Math.max(u.Pmin, u.Pmin + u.naik));
      });
      for (let a = 0; a < idx.length; a++) if (lo[a] > hi[a]) { const m = (lo[a] + hi[a]) / 2; lo[a] = m; hi[a] = m; }
      let r = edCepat(idx.map((i) => unit[i]), beban[t], lo, hi);
      const Pt = new Array(n).fill(0);
      if (!r.layak) {
        masalah.push(`Jam ${t}: batas ramp membuat beban ${beban[t]} MW tidak bisa dipenuhi (rentang ${r.sLo.toFixed(1)}–${r.sHi.toFixed(1)} MW).`);
        r = edCepat(idx.map((i) => unit[i]), clamp(beban[t], r.sLo, r.sHi), lo, hi);
      }
      idx.forEach((i, a) => { Pt[i] = r.P[a]; });
      biayaTotal += r.biaya; P.push(Pt); prev = Pt;
    }
    return { adaRamp, masalah, P, biayaBahan: biayaTotal };
  }

  function periksa(jawab, benar, toleransi) {
    const j = num(jawab, NaN);
    if (!Number.isFinite(j) || !Number.isFinite(benar)) return false;
    const tol = toleransi == null ? 0.02 : toleransi;
    return Math.abs(j - benar) <= Math.abs(benar) * tol + 1e-9;
  }

  return {
    ED_KASUS, UC_KASUS, PROFIL, num, clamp, salin, rapikanUnit, biaya, inkremental, rataBebanPenuh, profilBeban,
    edCepat, ed, rugiKron, rugiTurunan, kurvaLambda, siapkanUC, evaluasi, ucDP, ucPrioritas, ucBruteForce, cekRamp, periksa
  };
});
