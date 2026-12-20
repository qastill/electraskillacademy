/* Mesin hitung Lab Aliran Daya (Electra Skill Academy).
 *
 * Ditulis sendiri dari persamaan buku teks sistem tenaga, tanpa menyalin kode
 * pihak lain:
 *   - sistem per unit dengan daya dasar (MVA) dan tegangan dasar per bus (kV);
 *   - matriks admitansi bus (Ybus) dari model π saluran: R, X, B total,
 *     rasio tap tak nominal dan geser fasa trafo (tap di sisi "dari");
 *   - Newton-Raphson bentuk polar (Jacobian penuh H, N, M, L);
 *   - Gauss-Seidel dengan faktor percepatan sebagai pembanding;
 *   - aliran daya DC (linear, tanpa rugi) sebagai pembanding ketiga;
 *   - batas daya reaktif bus PV: bila Qg menembus Qmin/Qmax, bus diubah menjadi
 *     PQ dengan Qg tetap di batas lalu dihitung ulang.
 *
 * Satuan masukan: MW, Mvar, kV; impedansi cabang dalam pu pada daya dasar.
 * Kasus 3 bus, WSCC 9 bus dan IEEE 14 bus memakai data standar yang banyak
 * dipublikasikan di buku teks. Kasus "Sistem pulau 150/20 kV" adalah angka
 * contoh rekaan untuk latihan, bukan data jaringan sungguhan.
 * Dipakai aliran-daya.html dan tests/aliran-daya.test.mjs.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.ALIRANDAYA = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const num = (v, d) => { const n = typeof v === 'number' ? v : parseFloat(String(v == null ? '' : v).replace(',', '.')); return Number.isFinite(n) ? n : (d === undefined ? 0 : d); };
  const RAD = Math.PI / 180;
  const salin = (o) => JSON.parse(JSON.stringify(o));

  /* ───────────── kasus bawaan ───────────── */
  // Bus: no, nama, tipe ('slack' | 'pv' | 'pq'), kV, Pd, Qd (beban), Pg, Qg (pembangkit; Qg hanya
  // dipakai di bus PQ), V (setelan pu untuk slack/PV, tebakan awal untuk PQ), Qmin, Qmax (Mvar, bus PV),
  // Gs, Bs (shunt MW/Mvar pada 1 pu; Bs positif = kapasitor), x, y (posisi diagram 0–100).
  // Cabang: dari, ke, R, X, B (pu, B = suseptansi total), tap (0 atau 1 = saluran), geser (derajat),
  // rating (MVA, 0 = tanpa batas), nama.
  const KASUS = {
    tiga: {
      nama: 'Buku teks 3 bus', baseMVA: 100, dgTinggi: 520, vMin: 0.95, vMax: 1.05,
      ket: 'Kasus klasik buku teks: bus 1 slack 1,05 pu, bus 2 beban 400 MW + 250 Mvar, bus 3 pembangkit 200 MW pada 1,04 pu.',
      bus: [
        { no: 1, nama: 'Bus 1', tipe: 'slack', kV: 150, Pd: 0, Qd: 0, Pg: 0, Qg: 0, V: 1.05, Qmin: -999, Qmax: 999, Gs: 0, Bs: 0, x: 10, y: 10, dg: { lab: 'l' } },
        { no: 2, nama: 'Bus 2', tipe: 'pq', kV: 150, Pd: 400, Qd: 250, Pg: 0, Qg: 0, V: 1, Qmin: 0, Qmax: 0, Gs: 0, Bs: 0, x: 50, y: 92 },
        { no: 3, nama: 'Bus 3', tipe: 'pv', kV: 150, Pd: 0, Qd: 0, Pg: 200, Qg: 0, V: 1.04, Qmin: -999, Qmax: 999, Gs: 0, Bs: 0, x: 90, y: 10, dg: { lab: 'r' } }
      ],
      cabang: [
        { dari: 1, ke: 2, R: 0.02, X: 0.04, B: 0, tap: 0, geser: 0, rating: 0, nama: '' },
        { dari: 1, ke: 3, R: 0.01, X: 0.03, B: 0, tap: 0, geser: 0, rating: 0, nama: '' },
        { dari: 2, ke: 3, R: 0.0125, X: 0.025, B: 0, tap: 0, geser: 0, rating: 0, nama: '' }
      ]
    },
    wscc9: {
      nama: 'WSCC 9 bus', baseMVA: 100, dgTinggi: 600, vMin: 0.95, vMax: 1.05,
      ket: 'Sistem uji 3 mesin 9 bus yang dipakai luas di buku stabilitas sistem tenaga. Tiga trafo penaik tegangan, enam saluran 230 kV, tiga beban.',
      bus: [
        { no: 1, nama: 'Gen 1', tipe: 'slack', kV: 16.5, Pd: 0, Qd: 0, Pg: 0, Qg: 0, V: 1.04, Qmin: -300, Qmax: 300, Gs: 0, Bs: 0, x: 50, y: 100, dg: { lab: 'r', gen: 'b' } },
        { no: 2, nama: 'Gen 2', tipe: 'pv', kV: 18, Pd: 0, Qd: 0, Pg: 163, Qg: 0, V: 1.025, Qmin: -300, Qmax: 300, Gs: 0, Bs: 0, x: 5, y: 18, dg: { gen: 'l' } },
        { no: 3, nama: 'Gen 3', tipe: 'pv', kV: 13.8, Pd: 0, Qd: 0, Pg: 85, Qg: 0, V: 1.025, Qmin: -300, Qmax: 300, Gs: 0, Bs: 0, x: 95, y: 18, dg: { gen: 'r' } },
        { no: 4, nama: 'Bus 4', tipe: 'pq', kV: 230, Pd: 0, Qd: 0, Pg: 0, Qg: 0, V: 1, Qmin: 0, Qmax: 0, Gs: 0, Bs: 0, x: 50, y: 74, dg: { lab: 'r' } },
        { no: 5, nama: 'Beban A', tipe: 'pq', kV: 230, Pd: 125, Qd: 50, Pg: 0, Qg: 0, V: 1, Qmin: 0, Qmax: 0, Gs: 0, Bs: 0, x: 22, y: 60, dg: { lab: 'l' } },
        { no: 6, nama: 'Beban B', tipe: 'pq', kV: 230, Pd: 90, Qd: 30, Pg: 0, Qg: 0, V: 1, Qmin: 0, Qmax: 0, Gs: 0, Bs: 0, x: 78, y: 60, dg: { lab: 'r' } },
        { no: 7, nama: 'Bus 7', tipe: 'pq', kV: 230, Pd: 0, Qd: 0, Pg: 0, Qg: 0, V: 1, Qmin: 0, Qmax: 0, Gs: 0, Bs: 0, x: 24, y: 18 },
        { no: 8, nama: 'Beban C', tipe: 'pq', kV: 230, Pd: 100, Qd: 35, Pg: 0, Qg: 0, V: 1, Qmin: 0, Qmax: 0, Gs: 0, Bs: 0, x: 50, y: 4 },
        { no: 9, nama: 'Bus 9', tipe: 'pq', kV: 230, Pd: 0, Qd: 0, Pg: 0, Qg: 0, V: 1, Qmin: 0, Qmax: 0, Gs: 0, Bs: 0, x: 76, y: 18 }
      ],
      cabang: [
        { dari: 1, ke: 4, R: 0, X: 0.0576, B: 0, tap: 1, geser: 0, rating: 250, nama: 'T1' },
        { dari: 4, ke: 5, R: 0.01, X: 0.085, B: 0.176, tap: 0, geser: 0, rating: 250, nama: '' },
        { dari: 4, ke: 6, R: 0.017, X: 0.092, B: 0.158, tap: 0, geser: 0, rating: 250, nama: '' },
        { dari: 5, ke: 7, R: 0.032, X: 0.161, B: 0.306, tap: 0, geser: 0, rating: 250, nama: '' },
        { dari: 6, ke: 9, R: 0.039, X: 0.17, B: 0.358, tap: 0, geser: 0, rating: 150, nama: '' },
        { dari: 7, ke: 8, R: 0.0085, X: 0.072, B: 0.149, tap: 0, geser: 0, rating: 250, nama: '' },
        { dari: 8, ke: 9, R: 0.0119, X: 0.1008, B: 0.209, tap: 0, geser: 0, rating: 150, nama: '' },
        { dari: 2, ke: 7, R: 0, X: 0.0625, B: 0, tap: 1, geser: 0, rating: 250, nama: 'T2' },
        { dari: 3, ke: 9, R: 0, X: 0.0586, B: 0, tap: 1, geser: 0, rating: 300, nama: 'T3' }
      ]
    },
    ieee14: {
      nama: 'IEEE 14 bus', baseMVA: 100, dgTinggi: 780, vMin: 0.95, vMax: 1.06,
      ket: 'Sistem uji 14 bus yang banyak dipakai untuk membandingkan metode aliran daya: 2 generator, 3 kondensor sinkron, 3 trafo bertap, 1 kapasitor shunt. Batas tegangan diset 0,95–1,06 pu karena slack bekerja pada 1,06 pu.',
      bus: [
        { no: 1, nama: 'Bus 1', tipe: 'slack', kV: 132, Pd: 0, Qd: 0, Pg: 0, Qg: 0, V: 1.06, Qmin: -999, Qmax: 999, Gs: 0, Bs: 0, x: 2, y: 68, dg: { lab: 'a', gen: 'a' } },
        { no: 2, nama: 'Bus 2', tipe: 'pv', kV: 132, Pd: 21.7, Qd: 12.7, Pg: 40, Qg: 0, V: 1.045, Qmin: -40, Qmax: 50, Gs: 0, Bs: 0, x: 20, y: 100, dg: { lab: 'b', gen: 'l' } },
        { no: 3, nama: 'Bus 3', tipe: 'pv', kV: 132, Pd: 94.2, Qd: 19, Pg: 0, Qg: 0, V: 1.01, Qmin: 0, Qmax: 40, Gs: 0, Bs: 0, x: 70, y: 100, dg: { lab: 'b', gen: 'r' } },
        { no: 4, nama: 'Bus 4', tipe: 'pq', kV: 132, Pd: 47.8, Qd: -3.9, Pg: 0, Qg: 0, V: 1, Qmin: 0, Qmax: 0, Gs: 0, Bs: 0, x: 64, y: 76, dg: { lab: 'r' } },
        { no: 5, nama: 'Bus 5', tipe: 'pq', kV: 132, Pd: 7.6, Qd: 1.6, Pg: 0, Qg: 0, V: 1, Qmin: 0, Qmax: 0, Gs: 0, Bs: 0, x: 30, y: 72, dg: { lab: 'b' } },
        { no: 6, nama: 'Bus 6', tipe: 'pv', kV: 33, Pd: 11.2, Qd: 7.5, Pg: 0, Qg: 0, V: 1.07, Qmin: -6, Qmax: 24, Gs: 0, Bs: 0, x: 30, y: 44, dg: { lab: 'l', gen: 'l' } },
        { no: 7, nama: 'Bus 7', tipe: 'pq', kV: 33, Pd: 0, Qd: 0, Pg: 0, Qg: 0, V: 1, Qmin: 0, Qmax: 0, Gs: 0, Bs: 0, x: 86, y: 56, dg: { lab: 'b' } },
        { no: 8, nama: 'Bus 8', tipe: 'pv', kV: 18, Pd: 0, Qd: 0, Pg: 0, Qg: 0, V: 1.09, Qmin: -6, Qmax: 24, Gs: 0, Bs: 0, x: 100, y: 40, dg: { lab: 'a', gen: 'a' } },
        { no: 9, nama: 'Bus 9', tipe: 'pq', kV: 33, Pd: 29.5, Qd: 16.6, Pg: 0, Qg: 0, V: 1, Qmin: 0, Qmax: 0, Gs: 0, Bs: 19, x: 72, y: 36, dg: { lab: 'r' } },
        { no: 10, nama: 'Bus 10', tipe: 'pq', kV: 33, Pd: 9, Qd: 5.8, Pg: 0, Qg: 0, V: 1, Qmin: 0, Qmax: 0, Gs: 0, Bs: 0, x: 56, y: 22, dg: { lab: 'a' } },
        { no: 11, nama: 'Bus 11', tipe: 'pq', kV: 33, Pd: 3.5, Qd: 1.8, Pg: 0, Qg: 0, V: 1, Qmin: 0, Qmax: 0, Gs: 0, Bs: 0, x: 38, y: 34, dg: { lab: 'r' } },
        { no: 12, nama: 'Bus 12', tipe: 'pq', kV: 33, Pd: 6.1, Qd: 1.6, Pg: 0, Qg: 0, V: 1, Qmin: 0, Qmax: 0, Gs: 0, Bs: 0, x: 0, y: 6, dg: { lab: 'a' } },
        { no: 13, nama: 'Bus 13', tipe: 'pq', kV: 33, Pd: 13.5, Qd: 5.8, Pg: 0, Qg: 0, V: 1, Qmin: 0, Qmax: 0, Gs: 0, Bs: 0, x: 30, y: 2, dg: { lab: 'a' } },
        { no: 14, nama: 'Bus 14', tipe: 'pq', kV: 33, Pd: 14.9, Qd: 5, Pg: 0, Qg: 0, V: 1, Qmin: 0, Qmax: 0, Gs: 0, Bs: 0, x: 70, y: 4, dg: { lab: 'a' } }
      ],
      cabang: [
        { dari: 1, ke: 2, R: 0.01938, X: 0.05917, B: 0.0528, tap: 0, geser: 0, rating: 0, nama: '' },
        { dari: 1, ke: 5, R: 0.05403, X: 0.22304, B: 0.0492, tap: 0, geser: 0, rating: 0, nama: '' },
        { dari: 2, ke: 3, R: 0.04699, X: 0.19797, B: 0.0438, tap: 0, geser: 0, rating: 0, nama: '' },
        { dari: 2, ke: 4, R: 0.05811, X: 0.17632, B: 0.034, tap: 0, geser: 0, rating: 0, nama: '' },
        { dari: 2, ke: 5, R: 0.05695, X: 0.17388, B: 0.0346, tap: 0, geser: 0, rating: 0, nama: '' },
        { dari: 3, ke: 4, R: 0.06701, X: 0.17103, B: 0.0128, tap: 0, geser: 0, rating: 0, nama: '' },
        { dari: 4, ke: 5, R: 0.01335, X: 0.04211, B: 0.0064, tap: 0, geser: 0, rating: 0, nama: '' },
        { dari: 4, ke: 7, R: 0, X: 0.20912, B: 0, tap: 0.978, geser: 0, rating: 0, nama: 'T 4-7' },
        { dari: 4, ke: 9, R: 0, X: 0.55618, B: 0, tap: 0.969, geser: 0, rating: 0, nama: 'T 4-9' },
        { dari: 5, ke: 6, R: 0, X: 0.25202, B: 0, tap: 0.932, geser: 0, rating: 0, nama: 'T 5-6' },
        { dari: 6, ke: 11, R: 0.09498, X: 0.1989, B: 0, tap: 0, geser: 0, rating: 0, nama: '' },
        { dari: 6, ke: 12, R: 0.12291, X: 0.25581, B: 0, tap: 0, geser: 0, rating: 0, nama: '' },
        { dari: 6, ke: 13, R: 0.06615, X: 0.13027, B: 0, tap: 0, geser: 0, rating: 0, nama: '' },
        { dari: 7, ke: 8, R: 0, X: 0.17615, B: 0, tap: 0, geser: 0, rating: 0, nama: '' },
        { dari: 7, ke: 9, R: 0, X: 0.11001, B: 0, tap: 0, geser: 0, rating: 0, nama: '' },
        { dari: 9, ke: 10, R: 0.03181, X: 0.0845, B: 0, tap: 0, geser: 0, rating: 0, nama: '' },
        { dari: 9, ke: 14, R: 0.12711, X: 0.27038, B: 0, tap: 0, geser: 0, rating: 0, nama: '' },
        { dari: 10, ke: 11, R: 0.08205, X: 0.19207, B: 0, tap: 0, geser: 0, rating: 0, nama: '' },
        { dari: 12, ke: 13, R: 0.22092, X: 0.19988, B: 0, tap: 0, geser: 0, rating: 0, nama: '' },
        { dari: 13, ke: 14, R: 0.17093, X: 0.34802, B: 0, tap: 0, geser: 0, rating: 0, nama: '' }
      ]
    },
    pulau: {
      nama: 'Sistem pulau 150/20 kV (angka contoh)', baseMVA: 100, dgTinggi: 620, vMin: 0.95, vMax: 1.05,
      ket: 'Sistem pulau rekaan: PLTU di GI Pembangkit sebagai slack, PLTMG di GI Timur, dua trafo 150/20 kV, dua penyulang 20 kV yang panjang, dan PLTS 2 MW di ujung penyulang pesisir. Semua angka adalah angka contoh.',
      bus: [
        { no: 1, nama: 'GI Pembangkit 150', tipe: 'slack', kV: 150, Pd: 0, Qd: 0, Pg: 0, Qg: 0, V: 1.02, Qmin: -40, Qmax: 60, Gs: 0, Bs: 0, x: 4, y: 30, dg: { gen: 'l', lab: 'a' } },
        { no: 2, nama: 'GI Kota 150', tipe: 'pq', kV: 150, Pd: 0, Qd: 0, Pg: 0, Qg: 0, V: 1, Qmin: 0, Qmax: 0, Gs: 0, Bs: 0, x: 44, y: 8, dg: { lab: 'a' } },
        { no: 3, nama: 'GI Timur 150', tipe: 'pv', kV: 150, Pd: 0, Qd: 0, Pg: 30, Qg: 0, V: 1.01, Qmin: -10, Qmax: 15, Gs: 0, Bs: 0, x: 44, y: 62, dg: { gen: 'b', lab: 'b' } },
        { no: 4, nama: 'Kota 20 kV', tipe: 'pq', kV: 20, Pd: 25, Qd: 10, Pg: 0, Qg: 0, V: 1, Qmin: 0, Qmax: 0, Gs: 0, Bs: 0, x: 72, y: 8, dg: { lab: 'a' } },
        { no: 5, nama: 'Ujung penyulang kota', tipe: 'pq', kV: 20, Pd: 5, Qd: 2, Pg: 0, Qg: 0, V: 1, Qmin: 0, Qmax: 0, Gs: 0, Bs: 0, x: 100, y: 38, dg: { lab: 'l' } },
        { no: 6, nama: 'Timur 20 kV', tipe: 'pq', kV: 20, Pd: 15, Qd: 6, Pg: 0, Qg: 0, V: 1, Qmin: 0, Qmax: 0, Gs: 0, Bs: 0, x: 72, y: 62, dg: { lab: 'a' } },
        { no: 7, nama: 'Ujung penyulang pesisir', tipe: 'pq', kV: 20, Pd: 4, Qd: 1.8, Pg: 2, Qg: 0, V: 1, Qmin: 0, Qmax: 0, Gs: 0, Bs: 0, x: 100, y: 96, dg: { lab: 'l', gen: 'a' } }
      ],
      cabang: [
        { dari: 1, ke: 2, R: 0.032, X: 0.107, B: 0.038, tap: 0, geser: 0, rating: 120, nama: 'SUTT 60 km' },
        { dari: 2, ke: 3, R: 0.024, X: 0.08, B: 0.029, tap: 0, geser: 0, rating: 120, nama: 'SUTT 45 km' },
        { dari: 1, ke: 3, R: 0.043, X: 0.142, B: 0.051, tap: 0, geser: 0, rating: 120, nama: 'SUTT 80 km' },
        { dari: 2, ke: 4, R: 0.004, X: 0.208, B: 0, tap: 1, geser: 0, rating: 60, nama: 'Trafo 60 MVA' },
        { dari: 4, ke: 5, R: 0.54, X: 0.83, B: 0, tap: 0, geser: 0, rating: 9, nama: 'Penyulang 10 km' },
        { dari: 3, ke: 6, R: 0.008, X: 0.4, B: 0, tap: 1, geser: 0, rating: 30, nama: 'Trafo 30 MVA' },
        { dari: 6, ke: 7, R: 0.81, X: 1.24, B: 0, tap: 0, geser: 0, rating: 9, nama: 'Penyulang 15 km' }
      ]
    }
  };

  const BAWAAN_OPSI = { metode: 'nr', tol: 1e-5, maksIter: 30, maksIterGS: 1000, percepatan: 1.6, batasQ: true };

  /* ───────────── bantuan aljabar ───────────── */
  // Selesaikan A x = b (A n×n, array of arrays) dengan eliminasi Gauss + pivot parsial. A dan b dirusak.
  function selesaikan(A, b) {
    const n = b.length;
    for (let k = 0; k < n; k++) {
      let p = k, m = Math.abs(A[k][k]);
      for (let i = k + 1; i < n; i++) { const v = Math.abs(A[i][k]); if (v > m) { m = v; p = i; } }
      if (m < 1e-14) throw new Error('Matriks singular: periksa apakah ada bus yang terisolasi atau cabang dengan impedansi nol.');
      if (p !== k) { const t = A[k]; A[k] = A[p]; A[p] = t; const tb = b[k]; b[k] = b[p]; b[p] = tb; }
      const akk = A[k][k];
      for (let i = k + 1; i < n; i++) {
        const f = A[i][k] / akk;
        if (f === 0) continue;
        const Ai = A[i], Ak = A[k];
        for (let j = k; j < n; j++) Ai[j] -= f * Ak[j];
        b[i] -= f * b[k];
      }
    }
    const x = new Array(n);
    for (let i = n - 1; i >= 0; i--) {
      let s = b[i];
      for (let j = i + 1; j < n; j++) s -= A[i][j] * x[j];
      x[i] = s / A[i][i];
    }
    return x;
  }
  const kali = (ar, ai, br, bi) => [ar * br - ai * bi, ar * bi + ai * br];
  const bagi = (ar, ai, br, bi) => { const d = br * br + bi * bi; return [(ar * br + ai * bi) / d, (ai * br - ar * bi) / d]; };

  /* ───────────── persiapan data ───────────── */
  function rapikan(kasus) {
    const k = salin(kasus || KASUS.tiga);
    k.baseMVA = Math.max(0.001, num(k.baseMVA, 100));
    k.vMin = num(k.vMin, 0.95); k.vMax = num(k.vMax, 1.05);
    k.bus = (k.bus || []).map((b, i) => ({
      no: Math.round(num(b.no, i + 1)), nama: String(b.nama == null || b.nama === '' ? 'Bus ' + (b.no || i + 1) : b.nama),
      tipe: ['slack', 'pv', 'pq'].includes(String(b.tipe).toLowerCase()) ? String(b.tipe).toLowerCase() : 'pq',
      kV: Math.max(0, num(b.kV, 0)), Pd: num(b.Pd), Qd: num(b.Qd), Pg: num(b.Pg), Qg: num(b.Qg),
      V: num(b.V, 1) > 0 ? num(b.V, 1) : 1, Qmin: num(b.Qmin, -9999), Qmax: num(b.Qmax, 9999),
      Gs: num(b.Gs), Bs: num(b.Bs), x: b.x, y: b.y
    }));
    k.cabang = (k.cabang || []).map((c) => ({
      dari: Math.round(num(c.dari)), ke: Math.round(num(c.ke)), R: num(c.R), X: num(c.X), B: num(c.B),
      tap: num(c.tap, 0), geser: num(c.geser, 0), rating: Math.max(0, num(c.rating, 0)), nama: String(c.nama || ''),
      aktif: c.aktif !== false
    }));
    return k;
  }

  function validasi(k) {
    const galat = [];
    if (!k.bus.length) galat.push('Belum ada bus.');
    const nomor = new Map();
    k.bus.forEach((b, i) => { if (nomor.has(b.no)) galat.push(`Nomor bus ${b.no} dipakai dua kali.`); nomor.set(b.no, i); });
    const slack = k.bus.filter((b) => b.tipe === 'slack').length;
    if (slack !== 1) galat.push(`Harus ada tepat satu bus slack (sekarang ${slack}).`);
    k.cabang.forEach((c, j) => {
      if (!c.aktif) return;
      if (!nomor.has(c.dari) || !nomor.has(c.ke)) galat.push(`Cabang ${j + 1}: bus ${!nomor.has(c.dari) ? c.dari : c.ke} tidak ada.`);
      else if (c.dari === c.ke) galat.push(`Cabang ${j + 1}: bus asal dan tujuan sama.`);
      if (Math.hypot(c.R, c.X) < 1e-9) galat.push(`Cabang ${j + 1}: impedansi R dan X tidak boleh keduanya nol.`);
      if (c.tap < 0) galat.push(`Cabang ${j + 1}: rasio tap tidak boleh negatif.`);
    });
    k.bus.forEach((b) => { if (b.tipe === 'pv' && b.Qmin > b.Qmax) galat.push(`Bus ${b.no}: Qmin lebih besar dari Qmax.`); });
    if (!galat.length) {
      // keterhubungan dari slack
      const idx = new Map(k.bus.map((b, i) => [b.no, i]));
      const tetangga = k.bus.map(() => []);
      k.cabang.forEach((c) => { if (c.aktif) { tetangga[idx.get(c.dari)].push(idx.get(c.ke)); tetangga[idx.get(c.ke)].push(idx.get(c.dari)); } });
      const s = k.bus.findIndex((b) => b.tipe === 'slack'), lihat = new Set([s]), antre = [s];
      while (antre.length) { const u = antre.pop(); for (const v of tetangga[u]) if (!lihat.has(v)) { lihat.add(v); antre.push(v); } }
      const lepas = k.bus.filter((_, i) => !lihat.has(i)).map((b) => b.no);
      if (lepas.length) galat.push(`Bus ${lepas.join(', ')} tidak terhubung ke bus slack.`);
    }
    return galat;
  }

  // Ybus sebagai dua matriks real G dan B, ditambah admitansi tiap cabang untuk menghitung aliran.
  function ybus(k) {
    const n = k.bus.length, idx = new Map(k.bus.map((b, i) => [b.no, i]));
    const G = Array.from({ length: n }, () => new Float64Array(n)), B = Array.from({ length: n }, () => new Float64Array(n));
    const cab = [];
    k.cabang.forEach((c, j) => {
      if (!c.aktif) return;
      const f = idx.get(c.dari), t = idx.get(c.ke);
      const [ys, yb] = bagi(1, 0, c.R, c.X); // admitansi seri
      const tm = c.tap > 0 ? c.tap : 1, sh = c.geser * RAD;
      const tr = tm * Math.cos(sh), ti = tm * Math.sin(sh); // t kompleks
      // Ytt = ys + j b/2 ; Yff = (ys + j b/2)/|t|² ; Yft = −ys/conj(t) ; Ytf = −ys/t
      const ytt = [ys, yb + c.B / 2], yff = [ytt[0] / (tm * tm), ytt[1] / (tm * tm)];
      const yft = bagi(-ys, -yb, tr, -ti), ytf = bagi(-ys, -yb, tr, ti);
      G[f][f] += yff[0]; B[f][f] += yff[1]; G[t][t] += ytt[0]; B[t][t] += ytt[1];
      G[f][t] += yft[0]; B[f][t] += yft[1]; G[t][f] += ytf[0]; B[t][f] += ytf[1];
      cab.push({ j, f, t, yff, yft, ytf, ytt, c });
    });
    k.bus.forEach((b, i) => { G[i][i] += b.Gs / k.baseMVA; B[i][i] += b.Bs / k.baseMVA; });
    return { G, B, cab, idx, n };
  }

  // Daya injeksi terhitung di setiap bus (pu).
  function injeksi(Y, V, th) {
    const n = V.length, P = new Float64Array(n), Q = new Float64Array(n);
    for (let i = 0; i < n; i++) {
      let p = 0, q = 0; const Gi = Y.G[i], Bi = Y.B[i];
      for (let k = 0; k < n; k++) {
        if (Gi[k] === 0 && Bi[k] === 0) continue;
        const d = th[i] - th[k], c = Math.cos(d), s = Math.sin(d);
        p += V[k] * (Gi[k] * c + Bi[k] * s);
        q += V[k] * (Gi[k] * s - Bi[k] * c);
      }
      P[i] = V[i] * p; Q[i] = V[i] * q;
    }
    return { P, Q };
  }

  function awalan(k) {
    const n = k.bus.length, base = k.baseMVA;
    const tipe = k.bus.map((b) => b.tipe);
    const Ps = k.bus.map((b) => (b.Pg - b.Pd) / base), Qs = k.bus.map((b) => (b.Qg - b.Qd) / base);
    const V = k.bus.map((b) => b.V), th = new Array(n).fill(0);
    return { n, tipe, Ps, Qs, V, th };
  }

  /* ───────────── Newton-Raphson polar ───────────── */
  function nrInti(k, Y, st, o, log) {
    const { n, tipe, Ps, Qs, V, th } = st;
    const pvpq = [], pq = [];
    for (let i = 0; i < n; i++) { if (tipe[i] !== 'slack') pvpq.push(i); if (tipe[i] === 'pq') pq.push(i); }
    const npv = pvpq.length, m = npv + pq.length;
    const posT = new Int32Array(n).fill(-1), posV = new Int32Array(n).fill(-1);
    pvpq.forEach((i, a) => { posT[i] = a; }); pq.forEach((i, a) => { posV[i] = npv + a; });
    let iter = 0, konvergen = false, maks = Infinity;
    for (;;) {
      const { P, Q } = injeksi(Y, V, th);
      const F = new Array(m);
      maks = 0;
      pvpq.forEach((i, a) => { F[a] = Ps[i] - P[i]; maks = Math.max(maks, Math.abs(F[a])); });
      pq.forEach((i, a) => { F[npv + a] = Qs[i] - Q[i]; maks = Math.max(maks, Math.abs(F[npv + a])); });
      log.push({ iter: log.length, maks });
      if (!Number.isFinite(maks)) break;
      if (maks < o.tol) { konvergen = true; break; }
      if (iter >= o.maksIter) break;
      iter++;
      const J = Array.from({ length: m }, () => new Array(m).fill(0));
      for (const i of pvpq) {
        const rP = posT[i], rQ = posV[i];
        const Gi = Y.G[i], Bi = Y.B[i];
        for (let kk = 0; kk < n; kk++) {
          if (Gi[kk] === 0 && Bi[kk] === 0) continue;
          const d = th[i] - th[kk], c = Math.cos(d), s = Math.sin(d);
          const cT = posT[kk], cV = posV[kk];
          if (kk === i) {
            J[rP][cT] = -Q[i] - Bi[i] * V[i] * V[i];
            if (cV >= 0) J[rP][cV] = P[i] / V[i] + Gi[i] * V[i];
            if (rQ >= 0) {
              J[rQ][cT] = P[i] - Gi[i] * V[i] * V[i];
              if (cV >= 0) J[rQ][cV] = Q[i] / V[i] - Bi[i] * V[i];
            }
          } else {
            const gs = Gi[kk] * s - Bi[kk] * c, gc = Gi[kk] * c + Bi[kk] * s;
            if (cT >= 0) J[rP][cT] = V[i] * V[kk] * gs;
            if (cV >= 0) J[rP][cV] = V[i] * gc;
            if (rQ >= 0) {
              if (cT >= 0) J[rQ][cT] = -V[i] * V[kk] * gc;
              if (cV >= 0) J[rQ][cV] = V[i] * gs;
            }
          }
        }
      }
      const dx = selesaikan(J, F);
      pvpq.forEach((i, a) => { th[i] += dx[a]; });
      pq.forEach((i, a) => { V[i] += dx[npv + a]; });
    }
    return { iter, konvergen, maks };
  }

  /* ───────────── Gauss-Seidel ───────────── */
  function gsInti(k, Y, st, o, log, batasQ) {
    const { n, tipe, Ps, Qs, V, th } = st;
    const base = k.baseMVA, alpha = Math.min(2, Math.max(1, num(o.percepatan, 1.6)));
    const vr = new Float64Array(n), vi = new Float64Array(n);
    for (let i = 0; i < n; i++) { vr[i] = V[i] * Math.cos(th[i]); vi[i] = V[i] * Math.sin(th[i]); }
    const qMin = k.bus.map((b) => (b.Qmin - b.Qd) / base), qMax = k.bus.map((b) => (b.Qmax - b.Qd) / base);
    const vset = k.bus.map((b) => b.V);
    // kunci[i] = nilai Q (pu) bila bus PV sedang ditahan di batasnya, null bila bekerja sebagai PV.
    const kunci = new Array(n).fill(null), asalPV = tipe.map((t) => t === 'pv');
    let iter = 0, konvergen = false, maks = Infinity;
    const cekSelisih = () => {
      for (let i = 0; i < n; i++) { V[i] = Math.hypot(vr[i], vi[i]); th[i] = Math.atan2(vi[i], vr[i]); }
      const { P, Q } = injeksi(Y, V, th);
      let m = 0;
      for (let i = 0; i < n; i++) {
        if (tipe[i] === 'slack') continue;
        m = Math.max(m, Math.abs(Ps[i] - P[i]));
        if (tipe[i] === 'pq') m = Math.max(m, Math.abs(Qs[i] - Q[i]));
        else if (kunci[i] !== null) m = Math.max(m, Math.abs(kunci[i] - Q[i]));
        else m = Math.max(m, Math.abs(V[i] - vset[i]));
      }
      return m;
    };
    maks = cekSelisih(); log.push({ iter: 0, maks });
    while (maks >= o.tol && iter < o.maksIterGS && Number.isFinite(maks)) {
      iter++;
      for (let i = 0; i < n; i++) {
        if (tipe[i] === 'slack') continue;
        const Gi = Y.G[i], Bi = Y.B[i];
        let sr = 0, si = 0; // Σ_{k≠i} Y_ik V_k
        for (let kk = 0; kk < n; kk++) {
          if (kk === i || (Gi[kk] === 0 && Bi[kk] === 0)) continue;
          sr += Gi[kk] * vr[kk] - Bi[kk] * vi[kk]; si += Gi[kk] * vi[kk] + Bi[kk] * vr[kk];
        }
        let q = Qs[i], pv = false;
        if (tipe[i] === 'pv') {
          const vm = Math.hypot(vr[i], vi[i]);
          if (kunci[i] !== null) {
            // lepas kunci bila tegangan sudah melewati setelan ke arah yang membebaskan batas
            const diMaks = kunci[i] === qMax[i];
            if ((diMaks && vm >= vset[i]) || (!diMaks && vm <= vset[i])) kunci[i] = null;
          }
          if (kunci[i] === null) {
            // Q = −Im(conj(V_i) · Σ_k Y_ik V_k) dengan |V| dikembalikan ke setelan
            const s0 = vset[i] / vm; vr[i] *= s0; vi[i] *= s0;
            const tr = sr + Gi[i] * vr[i] - Bi[i] * vi[i], ti = si + Gi[i] * vi[i] + Bi[i] * vr[i];
            q = -(vr[i] * ti - vi[i] * tr);
            if (batasQ && q > qMax[i]) { q = qMax[i]; kunci[i] = q; }
            else if (batasQ && q < qMin[i]) { q = qMin[i]; kunci[i] = q; }
            else pv = true;
          } else q = kunci[i];
        }
        // V_i = [(P − jQ)/conj(V_i) − Σ] / Y_ii
        const [ar, ai] = bagi(Ps[i], -q, vr[i], -vi[i]);
        let [nr, ni] = bagi(ar - sr, ai - si, Gi[i], Bi[i]);
        if (pv) { const s = vset[i] / Math.hypot(nr, ni); vr[i] = nr * s; vi[i] = ni * s; }
        else { vr[i] += alpha * (nr - vr[i]); vi[i] += alpha * (ni - vi[i]); }
      }
      maks = cekSelisih(); log.push({ iter, maks });
    }
    const jadiPQ = [];
    kunci.forEach((q, i) => { if (q !== null && asalPV[i]) { jadiPQ.push({ i, batas: q === qMax[i] ? 'maks' : 'min' }); tipe[i] = 'pq'; } });
    konvergen = maks < o.tol;
    return { iter, konvergen, maks, jadiPQ };
  }

  /* ───────────── hasil: aliran cabang, pembangkit, pelanggaran ───────────── */
  function rakitHasil(k, Y, st, info) {
    const { n, V, th } = st, base = k.baseMVA;
    const { P, Q } = injeksi(Y, V, th);
    const bus = k.bus.map((b, i) => {
      const pInj = P[i] * base, qInj = Q[i] * base;
      // shunt sudah termasuk di Ybus, jadi Pg = Pinj + Pd; daya shunt aktual = V² × Gs/Bs
      const pg = (b.tipe === 'slack') ? pInj + b.Pd : b.Pg;
      const qg = (b.tipe === 'pq' && !info.terkunci.has(i)) ? b.Qg : qInj + b.Qd;
      const v = V[i];
      return {
        no: b.no, nama: b.nama, tipe: b.tipe, tipeAkhir: st.tipe[i], kV: b.kV, V: v, sudut: th[i] / RAD,
        kVnyata: v * b.kV, Pinj: pInj, Qinj: qInj, Pg: pg, Qg: qg, Pd: b.Pd, Qd: b.Qd,
        Qshunt: v * v * b.Bs, Pshunt: v * v * b.Gs,
        status: v < k.vMin - 1e-9 ? 'rendah' : v > k.vMax + 1e-9 ? 'tinggi' : 'normal',
        diBatasQ: info.terkunci.has(i) ? info.terkunci.get(i) : ''
      };
    });
    const cabang = Y.cab.map(({ j, f, t, yff, yft, ytf, ytt, c }) => {
      const vfr = V[f] * Math.cos(th[f]), vfi = V[f] * Math.sin(th[f]);
      const vtr = V[t] * Math.cos(th[t]), vti = V[t] * Math.sin(th[t]);
      const If = [yff[0] * vfr - yff[1] * vfi + yft[0] * vtr - yft[1] * vti, yff[0] * vfi + yff[1] * vfr + yft[0] * vti + yft[1] * vtr];
      const It = [ytf[0] * vfr - ytf[1] * vfi + ytt[0] * vtr - ytt[1] * vti, ytf[0] * vfi + ytf[1] * vfr + ytt[0] * vti + ytt[1] * vtr];
      const Sf = kali(vfr, vfi, If[0], -If[1]), St = kali(vtr, vti, It[0], -It[1]);
      const iF = Math.hypot(If[0], If[1]), iT = Math.hypot(It[0], It[1]);
      const kvF = k.bus[f].kV, kvT = k.bus[t].kV;
      const sMaks = Math.max(Math.hypot(Sf[0], Sf[1]), Math.hypot(St[0], St[1])) * base;
      return {
        indeks: j, dari: k.bus[f].no, ke: k.bus[t].no, nama: c.nama, trafo: c.tap > 0 || c.geser !== 0,
        Pdari: Sf[0] * base, Qdari: Sf[1] * base, Pke: St[0] * base, Qke: St[1] * base,
        Idari: iF, Ike: iT,
        kAdari: kvF > 0 ? iF * base / (Math.sqrt(3) * kvF) : NaN, kAke: kvT > 0 ? iT * base / (Math.sqrt(3) * kvT) : NaN,
        rugiP: (Sf[0] + St[0]) * base, rugiQ: (Sf[1] + St[1]) * base,
        sMaks, rating: c.rating, beban: c.rating > 0 ? sMaks / c.rating * 100 : NaN
      };
    });
    const jml = (a, f) => a.reduce((s, x) => s + f(x), 0);
    const total = {
      Pg: jml(bus, (b) => b.Pg), Qg: jml(bus, (b) => b.Qg), Pd: jml(bus, (b) => b.Pd), Qd: jml(bus, (b) => b.Qd),
      rugiP: jml(cabang, (c) => c.rugiP), rugiQ: jml(cabang, (c) => c.rugiQ),
      Qshunt: jml(bus, (b) => b.Qshunt), Pshunt: jml(bus, (b) => b.Pshunt)
    };
    let vMinBus = bus[0], vMaksBus = bus[0];
    bus.forEach((b) => { if (b.V < vMinBus.V) vMinBus = b; if (b.V > vMaksBus.V) vMaksBus = b; });
    const slack = bus.find((b) => b.tipe === 'slack');
    return {
      bus, cabang, total, slack, vMinBus, vMaksBus,
      pelanggaranV: bus.filter((b) => b.status !== 'normal'),
      bebanLebih: cabang.filter((c) => c.beban > 100),
      persenRugi: total.Pd > 0 ? total.rugiP / total.Pd * 100 : NaN
    };
  }

  /* ───────────── penyelesai utama ───────────── */
  function hitung(kasus, opsi) {
    const o = Object.assign({}, BAWAAN_OPSI, opsi || {});
    o.tol = Math.max(1e-12, num(o.tol, BAWAAN_OPSI.tol));
    o.maksIter = Math.max(1, Math.round(num(o.maksIter, BAWAAN_OPSI.maksIter)));
    o.maksIterGS = Math.max(1, Math.round(num(o.maksIterGS, BAWAAN_OPSI.maksIterGS)));
    const k = rapikan(kasus);
    const galat = validasi(k);
    if (galat.length) return { ok: false, galat, metode: o.metode, kasus: k };
    const Y = ybus(k), st = awalan(k), log = [];
    const terkunci = new Map(); // indeks bus PV yang dikunci di batas Q → 'maks' | 'min'
    const mulai = Date.now();
    let iterTotal = 0, konvergen = false, putaran = 0, maks = NaN, catatan = [];
    try {
      if (o.metode === 'gs') {
        const r = gsInti(k, Y, st, o, log, o.batasQ);
        iterTotal = r.iter; konvergen = r.konvergen; maks = r.maks;
        r.jadiPQ.forEach(({ i, batas }) => { terkunci.set(i, batas); catatan.push(`Bus ${k.bus[i].no} mencapai Q${batas === 'maks' ? 'max' : 'min'} dan dihitung sebagai bus PQ.`); });
      } else {
        for (;;) {
          putaran++;
          const r = nrInti(k, Y, st, o, log);
          iterTotal += r.iter; konvergen = r.konvergen; maks = r.maks;
          if (!konvergen || !o.batasQ) break;
          // periksa batas Q bus PV
          const { Q } = injeksi(Y, st.V, st.th);
          const langgar = [];
          k.bus.forEach((b, i) => {
            if (st.tipe[i] !== 'pv') return;
            const qg = Q[i] * k.baseMVA + b.Qd;
            if (qg > b.Qmax + 1e-6) langgar.push([i, 'maks', b.Qmax]);
            else if (qg < b.Qmin - 1e-6) langgar.push([i, 'min', b.Qmin]);
          });
          if (!langgar.length || putaran > 10) break;
          langgar.forEach(([i, batas, q]) => {
            st.tipe[i] = 'pq'; st.Qs[i] = (q - k.bus[i].Qd) / k.baseMVA; terkunci.set(i, batas);
            catatan.push(`Bus ${k.bus[i].no} mencapai Q${batas === 'maks' ? 'max' : 'min'} (${q} Mvar): diubah menjadi bus PQ dan dihitung ulang.`);
          });
        }
      }
    } catch (e) {
      return { ok: false, galat: [e.message], metode: o.metode, kasus: k, log };
    }
    const hasil = rakitHasil(k, Y, st, { terkunci });
    return Object.assign(hasil, {
      ok: true, metode: o.metode, konvergen, iterasi: iterTotal, putaranBatasQ: putaran, log, maks,
      catatan, kasus: k, opsi: o, ms: Date.now() - mulai,
      galat: konvergen ? [] : [`Belum konvergen setelah ${iterTotal} iterasi (selisih terbesar ${(maks * k.baseMVA).toExponential(2)} MW/Mvar). Periksa data atau naikkan batas iterasi.`]
    });
  }

  /* ───────────── aliran daya DC ───────────── */
  // θ = B'⁻¹ P dengan B' dari 1/X (R, shunt, dan tegangan diabaikan; tap dibagi ke X).
  function hitungDC(kasus) {
    const k = rapikan(kasus), galat = validasi(k);
    if (galat.length) return { ok: false, galat };
    const n = k.bus.length, idx = new Map(k.bus.map((b, i) => [b.no, i]));
    const s = k.bus.findIndex((b) => b.tipe === 'slack');
    const Bp = Array.from({ length: n }, () => new Array(n).fill(0));
    const cab = [];
    k.cabang.forEach((c, j) => {
      if (!c.aktif) return;
      const f = idx.get(c.dari), t = idx.get(c.ke), x = (c.X || 1e-6) * (c.tap > 0 ? c.tap : 1), b = 1 / x;
      Bp[f][f] += b; Bp[t][t] += b; Bp[f][t] -= b; Bp[t][f] -= b;
      cab.push({ j, f, t, b, geser: c.geser * RAD });
    });
    const P = k.bus.map((b) => (b.Pg - b.Pd - b.Gs) / k.baseMVA);
    cab.forEach(({ f, t, b, geser }) => { P[f] += b * geser; P[t] -= b * geser; });
    const lain = k.bus.map((_, i) => i).filter((i) => i !== s);
    const A = lain.map((i) => lain.map((j) => Bp[i][j])), rhs = lain.map((i) => P[i]);
    let th;
    try { th = selesaikan(A, rhs); } catch (e) { return { ok: false, galat: [e.message] }; }
    const sudut = new Array(n).fill(0); lain.forEach((i, a) => { sudut[i] = th[a]; });
    const aliran = cab.map(({ j, f, t, b, geser }) => ({ indeks: j, dari: k.bus[f].no, ke: k.bus[t].no, P: b * (sudut[f] - sudut[t] - geser) * k.baseMVA }));
    const Pslack = k.bus.reduce((sum, b, i) => i === s ? sum : sum - (b.Pg - b.Pd - b.Gs), 0) + k.bus[s].Pd + k.bus[s].Gs;
    return { ok: true, sudut: sudut.map((v) => v / RAD), aliran, Pslack };
  }

  /* ───────────── bantuan untuk UI ───────────── */
  // Impedansi ohm → pu pada tegangan dasar kV dan daya dasar MVA.
  function ohmKePu(ohm, kV, baseMVA) { const zb = kV * kV / baseMVA; return zb > 0 ? ohm / zb : NaN; }
  // Suseptansi (mikrosiemens total) → pu.
  function mikroSKePu(uS, kV, baseMVA) { return uS * 1e-6 * kV * kV / baseMVA; }

  function periksa(jawab, benar, toleransi) {
    const j = num(jawab, NaN);
    if (!Number.isFinite(j) || !Number.isFinite(benar)) return false;
    const tol = toleransi == null ? 0.02 : toleransi;
    return Math.abs(j - benar) <= Math.abs(benar) * tol + 1e-9;
  }

  return { KASUS, BAWAAN_OPSI, num, salin, rapikan, validasi, ybus, injeksi, hitung, hitungDC, ohmKePu, mikroSKePu, periksa, selesaikan };
});
