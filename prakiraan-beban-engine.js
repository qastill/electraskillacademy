/* Mesin hitung Lab Prakiraan Beban (Electra Skill Academy).
 *
 * Ditulis sendiri dari metode yang dipublikasikan, tanpa menyalin kode pihak lain:
 *   - tren deret waktu: kuadrat terkecil linear, pertumbuhan majemuk (regresi
 *     log), dan pemulusan eksponensial Holt (dengan redaman opsional);
 *   - ekonometrik: regresi log-log terhadap penggerak (PDRB, pelanggan,
 *     penduduk), cara kerja yang juga dipakai alat regresi seperti Simple-E;
 *   - end-use dari bawah: aktivitas × intensitas per sektor ditambah beban baru,
 *     cara kerja model permintaan seperti MAED (IAEA) dan LEAP (SEI);
 *   - profil per jam: profil harian + faktor bulan + variabilitas acak harian
 *     dan per jam (cara HOMER menyusun beban sintetis), serta rakitan peralatan
 *     stokastik per kelompok pengguna (gagasan RAMP, Lombardi dkk. 2019);
 *   - uji balik (MAPE, bias, RMSE), neraca daya, dan uji sensitivitas.
 *
 * Satuan: energi MWh per tahun, daya kW, pertumbuhan dalam persen per tahun.
 * Dipakai prakiraan-beban.html (window.PRAKIRAAN) dan tests/prakiraan-beban.test.mjs.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.PRAKIRAAN = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const HARI_BULAN = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  const NAMA_BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const JAM_TAHUN = 8760;
  const num = (v, d) => { const n = typeof v === 'number' ? v : parseFloat(String(v).replace(',', '.')); return Number.isFinite(n) ? n : (d === undefined ? 0 : d); };
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const jumlah = (a) => { let s = 0; for (let i = 0; i < a.length; i++) s += a[i]; return s; };
  const rata = (a) => (a.length ? jumlah(a) / a.length : 0);

  // Pembangkit bilangan acak berbenih (mulberry32) supaya hasil bisa diulang.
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
  // Sebaran normal baku (Box–Muller).
  function normal(r) {
    let u = 0; while (u < 1e-12) u = r();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r());
  }
  function bulanDari(hari) { let h = ((hari % 365) + 365) % 365; for (let b = 0; b < 12; b++) { if (h < HARI_BULAN[b]) return b; h -= HARI_BULAN[b]; } return 11; }
  // Hari dalam pekan untuk 1 Januari (0 = Minggu).
  const hariPertama = (tahun) => new Date(Date.UTC(Math.round(num(tahun, 2030)), 0, 1)).getUTCDay();
  const cagr = (awal, akhir, n) => (awal > 0 && akhir > 0 && n > 0 ? Math.pow(akhir / awal, 1 / n) - 1 : 0);

  /* ───────────── regresi kuadrat terkecil ───────────── */
  // X: larik baris, tiap baris larik penggerak (tanpa kolom konstanta). Konstanta ditambahkan di sini.
  function selesaikan(A, b) {
    const n = b.length, M = A.map((r, i) => r.concat([b[i]]));
    for (let k = 0; k < n; k++) {
      let p = k; for (let i = k + 1; i < n; i++) if (Math.abs(M[i][k]) > Math.abs(M[p][k])) p = i;
      if (Math.abs(M[p][k]) < 1e-12) return null;
      [M[k], M[p]] = [M[p], M[k]];
      for (let i = k + 1; i < n; i++) { const f = M[i][k] / M[k][k]; for (let j = k; j <= n; j++) M[i][j] -= f * M[k][j]; }
    }
    const x = new Array(n).fill(0);
    for (let i = n - 1; i >= 0; i--) { let s = M[i][n]; for (let j = i + 1; j < n; j++) s -= M[i][j] * x[j]; x[i] = s / M[i][i]; }
    return x;
  }
  function balik(A) {
    const n = A.length, kol = [];
    for (let j = 0; j < n; j++) { const e = new Array(n).fill(0); e[j] = 1; const x = selesaikan(A, e); if (!x) return null; kol.push(x); }
    return A.map((_, i) => kol.map((c) => c[i]));
  }
  function kuadratTerkecil(X, y) {
    const n = y.length, k = X[0] ? X[0].length : 0, p = k + 1;
    if (n < p + 1) return { galat: `Butuh minimal ${p + 1} tahun data untuk ${k} penggerak.` };
    const Z = X.map((r) => [1].concat(r));
    const ZtZ = Array.from({ length: p }, (_, i) => Array.from({ length: p }, (_, j) => { let s = 0; for (let t = 0; t < n; t++) s += Z[t][i] * Z[t][j]; return s; }));
    const Zty = Array.from({ length: p }, (_, i) => { let s = 0; for (let t = 0; t < n; t++) s += Z[t][i] * y[t]; return s; });
    const koef = selesaikan(ZtZ, Zty);
    if (!koef) return { galat: 'Penggerak saling bergantung sempurna; kurangi jumlah penggerak.' };
    const pas = Z.map((r) => r.reduce((s, v, i) => s + v * koef[i], 0));
    const ybar = rata(y); let ssr = 0, sst = 0;
    for (let t = 0; t < n; t++) { ssr += (y[t] - pas[t]) ** 2; sst += (y[t] - ybar) ** 2; }
    const db = n - p, s2 = db > 0 ? ssr / db : NaN, inv = balik(ZtZ);
    const se = koef.map((_, i) => (inv && db > 0 ? Math.sqrt(Math.max(0, s2 * inv[i][i])) : NaN));
    const r2 = sst > 0 ? 1 - ssr / sst : 1;
    return { koef, se, t: koef.map((c, i) => c / se[i]), r2, r2adj: db > 0 ? 1 - (1 - r2) * (n - 1) / db : NaN, galatBaku: Math.sqrt(s2), n, k, db, pas };
  }
  // Faktor inflasi varians tiap penggerak: 1 / (1 − R² penggerak itu terhadap penggerak lain).
  function vif(X) {
    const k = X[0] ? X[0].length : 0;
    if (k < 2) return new Array(k).fill(1);
    return Array.from({ length: k }, (_, j) => {
      const r = kuadratTerkecil(X.map((b) => b.filter((_, i) => i !== j)), X.map((b) => b[j]));
      return r.galat ? NaN : (r.r2 >= 1 ? Infinity : 1 / (1 - r.r2));
    });
  }

  /* ───────────── metode 1: tren deret waktu ───────────── */
  const TREN = { linear: 'Tren linear', eksponensial: 'Pertumbuhan majemuk', holt: 'Pemulusan Holt', 'holt-redam': 'Holt teredam' };
  function holt(y, opsi) {
    const o = opsi || {}, phi = clamp(num(o.phi, 1), 0.5, 1), n = y.length;
    const jalan = (a, b) => {
      let L = y[0], T = n > 1 ? y[1] - y[0] : 0, sse = 0; const pas = [y[0]];
      for (let i = 1; i < n; i++) {
        const f = L + phi * T; pas.push(f); sse += (y[i] - f) ** 2;
        const Lb = a * y[i] + (1 - a) * (L + phi * T);
        T = b * (Lb - L) + (1 - b) * phi * T; L = Lb;
      }
      return { L, T, sse, pas };
    };
    let terbaik = null;
    if (o.alpha != null && o.beta != null) terbaik = Object.assign({ alpha: num(o.alpha), beta: num(o.beta) }, jalan(num(o.alpha), num(o.beta)));
    else for (let a = 0.1; a <= 0.951; a += 0.05) for (let b = 0.05; b <= 0.951; b += 0.05) { const h = jalan(a, b); if (!terbaik || h.sse < terbaik.sse) terbaik = Object.assign({ alpha: +a.toFixed(2), beta: +b.toFixed(2) }, h); }
    const ramal = (h) => { let s = 0, f = 1; for (let i = 0; i < h; i++) { f *= phi; s += f; } return terbaik.L + s * terbaik.T; };
    return { alpha: terbaik.alpha, beta: terbaik.beta, phi, level: terbaik.L, tren: terbaik.T, pas: terbaik.pas, ramal };
  }
  // Mengembalikan { jenis, nama, pas[], ramal(tahun), ket } untuk deret tahunan.
  function latihTren(tahun, y, jenis) {
    const t0 = tahun[0], n = y.length, akhir = tahun[n - 1], j = TREN[jenis] ? jenis : 'linear';
    if (j === 'linear' || j === 'eksponensial') {
      const log = j === 'eksponensial', r = kuadratTerkecil(tahun.map((t) => [t - t0]), log ? y.map((v) => Math.log(v)) : y);
      const f = (t) => { const v = r.koef[0] + r.koef[1] * (t - t0); return log ? Math.exp(v) : v; };
      const pas = tahun.map(f), yb = rata(y); let ssr = 0, sst = 0;
      for (let i = 0; i < n; i++) { ssr += (y[i] - pas[i]) ** 2; sst += (y[i] - yb) ** 2; }
      return { jenis: j, nama: TREN[j], pas, ramal: f, r2: sst > 0 ? 1 - ssr / sst : 1,
        kenaikan: log ? null : r.koef[1], pertumbuhan: log ? Math.exp(r.koef[1]) - 1 : null,
        ket: log ? `tumbuh ${(100 * (Math.exp(r.koef[1]) - 1)).toFixed(2)}% per tahun` : `naik ${Math.round(r.koef[1]).toLocaleString('id-ID')} per tahun` };
    }
    const h = holt(y, { phi: j === 'holt-redam' ? 0.9 : 1 }), yb = rata(y); let ssr = 0, sst = 0;
    for (let i = 0; i < n; i++) { ssr += (y[i] - h.pas[i]) ** 2; sst += (y[i] - yb) ** 2; }
    return { jenis: j, nama: TREN[j], pas: h.pas, ramal: (t) => (t <= akhir ? h.pas[Math.max(0, Math.round(t - t0))] : h.ramal(Math.round(t - akhir))), r2: sst > 0 ? 1 - ssr / sst : 1,
      alpha: h.alpha, beta: h.beta, phi: h.phi, level: h.level, tren: h.tren, ket: `α ${h.alpha}, β ${h.beta}${h.phi < 1 ? ', redaman ' + h.phi : ''}` };
  }

  /* ───────────── metode 2: ekonometrik (log-log) ───────────── */
  const PENGGERAK = { pdrb: 'PDRB riil', pelanggan: 'Jumlah pelanggan', penduduk: 'Penduduk' };
  function latihEkonometrik(d, penggerak) {
    const p = (penggerak || []).filter((k) => PENGGERAK[k] && Array.isArray(d[k]));
    if (!p.length) return { galat: 'Pilih minimal satu penggerak.' };
    const X = d.jual.map((_, i) => p.map((k) => Math.log(d[k][i])));
    const r = kuadratTerkecil(X, d.jual.map((v) => Math.log(v)));
    if (r.galat) return r;
    const elastisitas = {}; p.forEach((k, i) => { elastisitas[k] = r.koef[i + 1]; });
    return { penggerak: p, konstanta: r.koef[0], elastisitas, se: r.se, t: r.t, r2: r.r2, r2adj: r.r2adj, galatBaku: r.galatBaku, n: r.n, db: r.db, vif: vif(X),
      pas: r.pas.map(Math.exp), ramal: (nilai) => Math.exp(p.reduce((s, k, i) => s + r.koef[i + 1] * Math.log(nilai[k]), r.koef[0])) };
  }

  /* ───────────── jalur penggerak per skenario ───────────── */
  // Titik awal = tahun riwayat terakhir (atau `sampai` untuk uji balik).
  function titikAwal(k, sampai) {
    const i = sampai == null ? k.tahun.length - 1 : sampai, porsi = clamp(num(k.porsiPelangganRT, 0.92), 0.3, 1);
    const rt = k.penduduk[i] / num(k.orangPerRT, 4), pelRT = k.pelanggan[i] * porsi, s = k.sektor;
    return { i, tahun: k.tahun[i], jual: k.jual[i], penduduk: k.penduduk[i], pdrb: k.pdrb[i], pelanggan: k.pelanggan[i], porsi, rumahTangga: rt, pelRT, re: pelRT / rt,
      kwhRT: k.jual[i] * s.rt * 1000 / pelRT, sektor: { rt: k.jual[i] * s.rt, bisnis: k.jual[i] * s.bisnis, publik: k.jual[i] * s.publik, industri: k.jual[i] * s.industri } };
  }
  function jalurPenggerak(k, sk, tahunAkhir) {
    const a = titikAwal(k), H = Math.max(1, Math.round(tahunAkhir - a.tahun)), o = { tahun: [], penduduk: [], pdrb: [], rumahTangga: [], re: [], pelRT: [], pelanggan: [] };
    const reTarget = clamp(num(sk.re, a.re * 100) / 100, 0.05, 1.2);
    for (let h = 1; h <= H; h++) {
      const pend = a.penduduk * Math.pow(1 + num(sk.penduduk) / 100, h), rt = pend / num(k.orangPerRT, 4), re = a.re + (reTarget - a.re) * h / H;
      o.tahun.push(a.tahun + h); o.penduduk.push(pend); o.pdrb.push(a.pdrb * Math.pow(1 + num(sk.pdrb) / 100, h));
      o.rumahTangga.push(rt); o.re.push(re); o.pelRT.push(rt * re); o.pelanggan.push(rt * re / a.porsi);
    }
    return o;
  }

  /* ───────────── beban baru (step load) ───────────── */
  const BENTUK_BARU = { rata: 'Rata 24 jam', siang: 'Siang (07–17)', malam: 'Malam (17–23)', kerja: 'Jam kerja hari kerja' };
  // Energi tahunan satu beban baru (MWh) pada tahun tertentu; nol sebelum tahun masuk.
  const energiSatuBaru = (b, tahun) => (tahun >= Math.round(num(b.tahun)) ? num(b.kw) * clamp(num(b.fb, 0.5), 0, 1) * JAM_TAHUN / 1000 : 0);
  const bebanBaruAktif = (sk) => (sk.bebanBaru || []).filter((b) => b && b.aktif !== false && num(b.kw) > 0);
  const energiBebanBaru = (sk, tahun) => bebanBaruAktif(sk).reduce((s, b) => s + energiSatuBaru(b, tahun), 0);

  /* ───────────── metode 3: end-use dari bawah ───────────── */
  function prakiraEndUse(k, sk, tahunAkhir) {
    const a = titikAwal(k), J = jalurPenggerak(k, sk, tahunAkhir), el = sk.elastisitas || {}, gy = num(sk.pdrb) / 100;
    const o = { tahun: J.tahun, rt: [], bisnis: [], publik: [], industri: [], baru: [], total: [], kwhRT: [] };
    let b = a.sektor.bisnis, p = a.sektor.publik, ind = a.sektor.industri;
    J.tahun.forEach((t, i) => {
      const h = i + 1, hemat = Math.pow(1 - num(sk.efisiensi) / 100, h), kwh = a.kwhRT * Math.pow(1 + num(sk.intensitasRT) / 100, h);
      b *= 1 + num(el.bisnis, 1) * gy; p *= 1 + num(el.publik, 1) * gy; ind *= 1 + num(el.industri, 1) * gy;
      const rt = J.pelRT[i] * kwh / 1000, baru = energiBebanBaru(sk, t);
      o.rt.push(rt * hemat); o.bisnis.push(b * hemat); o.publik.push(p * hemat); o.industri.push(ind * hemat); o.baru.push(baru); o.kwhRT.push(kwh * hemat);
      o.total.push((rt + b + p + ind) * hemat + baru);
    });
    return o;
  }
  // Parameter end-use yang diturunkan dari riwayat (dipakai uji balik dan sebagai saran).
  function parameterRiwayat(k, sampai) {
    const i = sampai == null ? k.tahun.length - 1 : sampai, n = i;
    const gInt = cagr(k.jual[0] / k.pelanggan[0], k.jual[i] / k.pelanggan[i], n), gE = cagr(k.jual[0], k.jual[i], n), gY = cagr(k.pdrb[0], k.pdrb[i], n);
    return { intensitasRT: 100 * gInt, pertumbuhanJual: 100 * gE, pertumbuhanPDRB: 100 * gY, pertumbuhanPenduduk: 100 * cagr(k.penduduk[0], k.penduduk[i], n),
      pertumbuhanPelanggan: 100 * cagr(k.pelanggan[0], k.pelanggan[i], n), elastisitas: gY > 0 ? clamp(gE / gY, 0.3, 2.5) : 1 };
  }

  /* ───────────── menjalankan semua metode untuk satu skenario ───────────── */
  const METODE = { tren: 'Tren', ekonometrik: 'Ekonometrik', enduse: 'End-use' };
  function prakira(k, sk, opsi) {
    const o = opsi || {}, akhir = Math.round(num(o.tahunAkhir, k.tahun[k.tahun.length - 1] + 10)), J = jalurPenggerak(k, sk, akhir);
    const baru = J.tahun.map((t) => energiBebanBaru(sk, t));
    const tren = latihTren(k.tahun, k.jual, o.tren || 'eksponensial');
    const eko = latihEkonometrik(k, o.penggerak || ['pdrb']);
    const eu = prakiraEndUse(k, sk, akhir);
    const m = {
      tren: J.tahun.map((t, i) => Math.max(0, tren.ramal(t)) + baru[i]),
      ekonometrik: eko.galat ? null : J.tahun.map((_, i) => eko.ramal({ pdrb: J.pdrb[i], pelanggan: J.pelanggan[i], penduduk: J.penduduk[i] }) + baru[i]),
      enduse: eu.total
    };
    const pakai = (o.gabung || ['tren', 'ekonometrik', 'enduse']).filter((x) => m[x]), bobot = o.bobot || {};
    const wTot = pakai.reduce((s, x) => s + num(bobot[x], 1), 0) || 1;
    m.gabungan = J.tahun.map((_, i) => pakai.reduce((s, x) => s + m[x][i] * num(bobot[x], 1), 0) / wTot);
    return { tahun: J.tahun, metode: m, baru, penggerak: J, model: { tren, ekonometrik: eko, enduse: eu }, gabung: pakai };
  }

  /* ───────────── uji balik ───────────── */
  function ukurGalat(aktual, ramal) {
    const n = aktual.length; let ape = 0, pe = 0, se = 0;
    for (let i = 0; i < n; i++) { const e = ramal[i] - aktual[i]; ape += Math.abs(e) / aktual[i]; pe += e / aktual[i]; se += e * e; }
    return { mape: 100 * ape / n, bias: 100 * pe / n, rmse: Math.sqrt(se / n) };
  }
  // Menahan `tahan` tahun terakhir, melatih dengan sisanya, lalu membandingkan.
  function ujiBalik(k, tahan, opsi) {
    const o = opsi || {}, n = k.tahun.length, h = clamp(Math.round(num(tahan, 3)), 1, n - 4), nl = n - h;
    if (nl < 4) return { galat: 'Riwayat terlalu pendek untuk uji balik (butuh minimal 5 tahun).' };
    const L = { tahun: k.tahun.slice(0, nl), jual: k.jual.slice(0, nl), pdrb: k.pdrb.slice(0, nl), pelanggan: k.pelanggan.slice(0, nl), penduduk: k.penduduk.slice(0, nl) };
    const uji = k.tahun.slice(nl), aktual = k.jual.slice(nl), hasil = {};
    const tren = latihTren(L.tahun, L.jual, o.tren || 'eksponensial');
    hasil.tren = uji.map((t) => tren.ramal(t));
    const eko = latihEkonometrik(L, o.penggerak || ['pdrb']);
    hasil.ekonometrik = eko.galat ? null : uji.map((_, i) => eko.ramal({ pdrb: k.pdrb[nl + i], pelanggan: k.pelanggan[nl + i], penduduk: k.penduduk[nl + i] }));
    // End-use: titik awal di akhir masa latih, parameter dari riwayat latih, penggerak memakai nilai aktual.
    const a = titikAwal(k, nl - 1), par = parameterRiwayat(k, nl - 1);
    let lain = a.sektor.bisnis + a.sektor.publik + a.sektor.industri;
    hasil.enduse = uji.map((_, i) => {
      const gy = k.pdrb[nl + i] / k.pdrb[nl + i - 1] - 1; lain *= 1 + par.elastisitas * gy;
      return k.pelanggan[nl + i] * a.porsi * a.kwhRT * Math.pow(1 + par.intensitasRT / 100, i + 1) / 1000 + lain;
    });
    const ada = Object.keys(METODE).filter((m) => hasil[m]);
    hasil.gabungan = uji.map((_, i) => rata(ada.map((m) => hasil[m][i])));
    const galat = {}; Object.keys(hasil).forEach((m) => { if (hasil[m]) galat[m] = ukurGalat(aktual, hasil[m]); });
    return { tahun: uji, aktual, hasil, galat, tahan: h, latihSampai: k.tahun[nl - 1], parameter: par };
  }
  // Bobot gabungan berbanding terbalik dengan MAPE uji balik.
  function bobotDariGalat(galat, pakai) {
    const o = {}; let s = 0;
    (pakai || Object.keys(METODE)).forEach((m) => { if (galat[m]) { o[m] = 1 / Math.max(0.1, galat[m].mape); s += o[m]; } });
    Object.keys(o).forEach((m) => { o[m] /= s; });
    return o;
  }

  /* ───────────── bentuk profil ───────────── */
  // 24 nilai relatif per jam (indeks 0 = pukul 00.00–01.00). Semua angka contoh.
  const BENTUK = {
    'pulau-malam': { nama: 'Sistem pulau, puncak malam', jam: [0.58, 0.55, 0.53, 0.52, 0.54, 0.60, 0.62, 0.59, 0.60, 0.62, 0.64, 0.65, 0.65, 0.64, 0.63, 0.63, 0.65, 0.74, 0.94, 1.00, 0.97, 0.89, 0.76, 0.65], akhirPekan: 0.97 },
    'desa-malam': { nama: 'Desa, beban malam dominan', jam: [0.30, 0.28, 0.27, 0.27, 0.32, 0.42, 0.40, 0.33, 0.32, 0.33, 0.35, 0.37, 0.38, 0.36, 0.35, 0.36, 0.42, 0.62, 0.93, 1.00, 0.95, 0.80, 0.55, 0.38], akhirPekan: 1.00 },
    'kota-siang': { nama: 'Kota, beban siang dan malam', jam: [0.60, 0.57, 0.55, 0.54, 0.56, 0.62, 0.70, 0.80, 0.90, 0.95, 0.97, 0.96, 0.93, 0.96, 0.97, 0.95, 0.92, 0.93, 1.00, 0.99, 0.94, 0.85, 0.74, 0.65], akhirPekan: 0.90 },
    'rata': { nama: 'Rata sepanjang hari', jam: new Array(24).fill(1), akhirPekan: 1.00 }
  };
  const BULAN_CONTOH = [1.00, 0.98, 0.99, 1.00, 0.99, 0.97, 0.96, 0.97, 1.00, 1.03, 1.05, 1.04];
  // Bentuk dasar setahun: 8.760 nilai dengan jumlah 1 (jadi × energi kWh = kW per jam).
  function bentukTahun(opsi) {
    const o = opsi || {}, dasar = BENTUK[o.id] || BENTUK['pulau-malam'];
    const jam = Array.isArray(o.jam) && o.jam.length === 24 ? o.jam.map((v) => Math.max(0, num(v))) : dasar.jam;
    const bulan = Array.isArray(o.bulan) && o.bulan.length === 12 ? o.bulan.map((v) => Math.max(0, num(v, 1))) : BULAN_CONTOH;
    const ap = num(o.akhirPekan, dasar.akhirPekan), sd = num(o.variasiHari, 0) / 100, sj = num(o.variasiJam, 0) / 100;
    const r = acak(num(o.benih, 1)), h0 = hariPertama(o.tahun), a = new Float64Array(JAM_TAHUN);
    let total = 0;
    for (let d = 0; d < 365; d++) {
      const hp = (h0 + d) % 7, fh = bulan[bulanDari(d)] * (hp === 0 || hp === 6 ? ap : 1) * Math.max(0.2, 1 + (sd ? sd * normal(r) : 0));
      for (let j = 0; j < 24; j++) { const v = Math.max(0, jam[j] * fh * (1 + (sj ? sj * normal(r) : 0))); a[d * 24 + j] = v; total += v; }
    }
    if (total > 0) for (let i = 0; i < JAM_TAHUN; i++) a[i] /= total;
    return a;
  }
  // Bentuk setahun untuk beban baru (jumlah 1).
  function bentukBaru(jenis, tahun) {
    const a = new Float64Array(JAM_TAHUN), h0 = hariPertama(tahun); let total = 0;
    for (let d = 0; d < 365; d++) {
      const hp = (h0 + d) % 7, libur = hp === 0 || hp === 6;
      for (let j = 0; j < 24; j++) {
        let v = 1;
        if (jenis === 'siang') v = j >= 7 && j < 17 ? 1 : 0.15;
        else if (jenis === 'malam') v = j >= 17 && j < 23 ? 1 : 0.2;
        else if (jenis === 'kerja') v = !libur && j >= 8 && j < 16 ? 1 : 0.1;
        a[d * 24 + j] = v; total += v;
      }
    }
    for (let i = 0; i < JAM_TAHUN; i++) a[i] /= total;
    return a;
  }
  // Profil pembangkitan 8.760 jam (kW) untuk satu tahun: bagian dasar + beban baru, sudah termasuk susut.
  function profilTahun(o) {
    const susut = clamp(num(o.susut, 0) / 100, 0, 0.6), bentuk = o.bentuk, a = new Float64Array(JAM_TAHUN);
    const baru = (o.baru || []).filter((b) => b.mwh > 0), eBaru = baru.reduce((s, b) => s + b.mwh, 0);
    const dasar = Math.max(0, num(o.jual) - eBaru) / (1 - susut) * 1000;
    for (let i = 0; i < JAM_TAHUN; i++) a[i] = dasar * bentuk[i];
    const simpan = o.cache || {};
    baru.forEach((b) => {
      const kunci = (b.bentuk || 'rata') + ':' + hariPertama(o.tahun), s = simpan[kunci] || (simpan[kunci] = bentukBaru(b.bentuk, o.tahun)), e = b.mwh / (1 - susut) * 1000;
      for (let i = 0; i < JAM_TAHUN; i++) a[i] += e * s[i];
    });
    return a;
  }
  function statistik(p) {
    let maks = -Infinity, min = Infinity, s = 0, iMaks = 0;
    for (let i = 0; i < p.length; i++) { const v = p[i]; s += v; if (v > maks) { maks = v; iMaks = i; } if (v < min) min = v; }
    const r = s / p.length;
    return { energiMWh: s / 1000, puncak: maks, minimum: min, rata: r, fb: maks > 0 ? r / maks : 0, jamPuncak: iMaks % 24, hariPuncak: Math.floor(iMaks / 24) };
  }
  // Kurva durasi beban: nilai diurutkan dari terbesar; `titik` buah sampel.
  function ldc(p, titik) {
    const s = Array.from(p).sort((a, b) => b - a), n = Math.max(2, Math.round(num(titik, 200))), o = [];
    for (let i = 0; i < n; i++) o.push(s[Math.min(s.length - 1, Math.round(i * (s.length - 1) / (n - 1)))]);
    return o;
  }
  // Rata-rata, minimum, dan maksimum tiap jam dalam sehari.
  function rataJam(p) {
    const r = new Array(24).fill(0), mn = new Array(24).fill(Infinity), mx = new Array(24).fill(-Infinity), hari = p.length / 24;
    for (let i = 0; i < p.length; i++) { const j = i % 24, v = p[i]; r[j] += v / hari; if (v < mn[j]) mn[j] = v; if (v > mx[j]) mx[j] = v; }
    return { rata: r, min: mn, maks: mx };
  }
  function energiBulanan(p) {
    const o = new Array(12).fill(0);
    for (let d = 0; d < 365; d++) { const b = bulanDari(d); for (let j = 0; j < 24; j++) o[b] += p[d * 24 + j] / 1000; }
    return o;
  }

  /* ───────────── deret tahunan: jual → produksi → puncak → neraca ───────────── */
  // jual[]: energi terjual per tahun prakiraan untuk metode terpilih.
  function deretTahunan(k, sk, tahun, jual, opsiBentuk) {
    const a = titikAwal(k), H = tahun.length, s0 = num(k.susut, 9), s1 = num(sk.susutAkhir, s0), cache = {}, o = { tahun, jual, produksi: [], puncak: [], fb: [], susut: [] };
    const bentukCache = {};
    tahun.forEach((t, i) => {
      const susut = s0 + (s1 - s0) * (i + 1) / H, hp = hariPertama(t);
      const bentuk = bentukCache[hp] || (bentukCache[hp] = bentukTahun(Object.assign({}, opsiBentuk, { tahun: t })));
      const baru = bebanBaruAktif(sk).map((b) => ({ mwh: energiSatuBaru(b, t), bentuk: b.bentuk }));
      const p = profilTahun({ jual: jual[i], susut, bentuk, baru, tahun: t, cache }), st = statistik(p);
      o.produksi.push(st.energiMWh); o.puncak.push(st.puncak); o.fb.push(st.fb); o.susut.push(susut);
    });
    o.awal = a;
    return o;
  }
  // Profil 8.760 jam satu tahun target, untuk diekspor.
  function profilTarget(k, sk, tahun, jualTahunItu, opsiBentuk, indeksDariAkhir, cakrawala) {
    const s0 = num(k.susut, 9), s1 = num(sk.susutAkhir, s0), susut = s0 + (s1 - s0) * indeksDariAkhir / Math.max(1, cakrawala);
    const baru = bebanBaruAktif(sk).map((b) => ({ mwh: energiSatuBaru(b, tahun), bentuk: b.bentuk }));
    return profilTahun({ jual: jualTahunItu, susut, bentuk: bentukTahun(Object.assign({}, opsiBentuk, { tahun })), baru, tahun });
  }
  // Neraca daya: cadangan = daya mampu − beban puncak; kriteria N−1 = cadangan ≥ unit terbesar.
  function neracaDaya(tahun, puncak, opsi) {
    const o = opsi || {}, tambah = o.tambahan || [];
    let defisit = null, siaga = null;
    const baris = tahun.map((t, i) => {
      const dm = num(o.dayaMampu) + tambah.reduce((s, x) => s + (t >= Math.round(num(x.tahun)) ? num(x.kw) : 0), 0);
      const cad = dm - puncak[i], n1 = cad - num(o.unitTerbesar);
      const status = cad < 0 ? 'defisit' : (n1 < 0 ? 'siaga' : 'cukup');
      if (status === 'defisit' && defisit == null) defisit = t;
      if (status !== 'cukup' && siaga == null) siaga = t;
      return { tahun: t, puncak: puncak[i], dayaMampu: dm, cadangan: cad, cadanganPersen: puncak[i] > 0 ? 100 * cad / puncak[i] : 0, sisaN1: n1, status };
    });
    return { baris, tahunDefisit: defisit, tahunSiaga: siaga };
  }

  /* ───────────── uji sensitivitas (end-use, satu per satu) ───────────── */
  function sensitivitas(k, sk, tahunTarget, tahunAkhir) {
    const akhir = Math.round(num(tahunAkhir, tahunTarget)), ambil = (s) => { const r = prakiraEndUse(k, s, akhir), i = r.tahun.indexOf(Math.round(tahunTarget)); return r.total[i < 0 ? r.total.length - 1 : i]; };
    const dasar = ambil(sk), ubah = (kunci, d) => Object.assign({}, sk, { [kunci]: num(sk[kunci]) + d });
    const daftar = [
      { nama: 'Pertumbuhan PDRB ± 1 poin', lo: ubah('pdrb', -1), hi: ubah('pdrb', 1) },
      { nama: 'Pertumbuhan penduduk ± 0,5 poin', lo: ubah('penduduk', -0.5), hi: ubah('penduduk', 0.5) },
      { nama: 'Kenaikan kWh per pelanggan rumah tangga ± 1 poin', lo: ubah('intensitasRT', -1), hi: ubah('intensitasRT', 1) },
      { nama: 'Rasio elektrifikasi akhir ± 2 poin', lo: ubah('re', -2), hi: ubah('re', 2) },
      { nama: 'Efisiensi ± 0,5 poin', lo: ubah('efisiensi', 0.5), hi: ubah('efisiensi', -0.5) },
      { nama: 'Beban baru: batal semua atau 1,5 kali', lo: Object.assign({}, sk, { bebanBaru: [] }), hi: Object.assign({}, sk, { bebanBaru: (sk.bebanBaru || []).map((b) => Object.assign({}, b, { kw: num(b.kw) * 1.5 })) }) }
    ];
    return { dasar, baris: daftar.map((x) => { const lo = ambil(x.lo), hi = ambil(x.hi); return { nama: x.nama, rendah: lo, tinggi: hi, rentang: Math.abs(hi - lo) }; }).sort((p, q) => q.rentang - p.rentang) };
  }

  /* ───────────── rakitan peralatan stokastik (gagasan RAMP) ───────────── */
  // kelompok: [{ nama, jumlah, alat: [{ nama, watt, n, menit, jendela: [[mulai, akhir], …] (jam, boleh melewati tengah malam),
  //   sekali (menit per penyalaan; kosong = satu blok), acak (0–0,5), peluang (0–1) }] }]
  function langkahJendela(jendela, per, geser) {
    const ada = new Uint8Array(per), dt = 24 / per;
    (jendela && jendela.length ? jendela : [[0, 24]]).forEach((w) => {
      let a = Math.round(num(w[0]) / dt) + geser, b = Math.round(num(w[1]) / dt) + geser;
      if (num(w[1]) <= num(w[0])) b += per;
      for (let i = a; i < b; i++) ada[((i % per) + per) % per] = 1;
    });
    const o = []; for (let i = 0; i < per; i++) if (ada[i]) o.push(i);
    return o;
  }
  function rakitProfil(kelompok, opsi) {
    const o = opsi || {}, dt = [5, 10, 15, 30, 60].includes(num(o.dt)) ? num(o.dt) : 15, per = 1440 / dt, nHari = clamp(Math.round(num(o.hari, 20)), 1, 120);
    const maksSampel = clamp(Math.round(num(o.maksSampel, 40)), 1, 400), r = acak(num(o.benih, 1));
    const hari = Array.from({ length: nHari }, () => new Float64Array(per)), perKelompok = [];
    (kelompok || []).forEach((g) => {
      const N = Math.max(0, Math.round(num(g.jumlah))); if (!N || !(g.alat || []).length) { perKelompok.push({ nama: g.nama, jumlah: N, energiHari: 0 }); return; }
      const S = Math.min(N, maksSampel), skala = N / S; let eKel = 0;
      for (let d = 0; d < nHari; d++) for (let u = 0; u < S; u++) (g.alat || []).forEach((al) => {
        const kw = num(al.watt) / 1000, nUnit = Math.max(0, Math.round(num(al.n, 1))), ac = clamp(num(al.acak, 0.2), 0, 0.5);
        for (let q = 0; q < nUnit; q++) {
          if (r() > clamp(num(al.peluang, 1), 0, 1)) continue;
          const menit = num(al.menit) * (1 + ac * (2 * r() - 1)), kandidat = langkahJendela(al.jendela, per, Math.round((2 * r() - 1) * ac * 60 / dt));
          let sisa = Math.min(kandidat.length, Math.floor(menit / dt) + (r() < (menit / dt) % 1 ? 1 : 0));
          if (sisa <= 0 || !kandidat.length) continue;
          const blok = Math.max(1, Math.round(num(al.sekali, menit) / dt)), nyala = new Uint8Array(per);
          let jaga = 0;
          while (sisa > 0 && jaga++ < 400) {
            let p = Math.floor(r() * kandidat.length), isi = 0;
            while (isi < blok && sisa > 0 && p < kandidat.length) { const i = kandidat[p++]; if (!nyala[i]) { nyala[i] = 1; hari[d][i] += kw * skala; sisa--; isi++; eKel += kw * skala * dt / 60; } }
          }
        }
      });
      perKelompok.push({ nama: g.nama, jumlah: N, energiHari: eKel / nHari });
    });
    const rataLangkah = new Float64Array(per); let puncakRata = 0, puncakMaks = 0;
    hari.forEach((h) => { let m = 0; for (let i = 0; i < per; i++) { rataLangkah[i] += h[i] / nHari; if (h[i] > m) m = h[i]; } puncakRata += m / nHari; if (m > puncakMaks) puncakMaks = m; });
    const jam24 = new Array(24).fill(0), perJam = per / 24;
    for (let i = 0; i < per; i++) jam24[Math.floor(i / perJam)] += rataLangkah[i] / perJam;
    const energiHari = jumlah(rataLangkah) * dt / 60;
    return { dt, hari: nHari, rata: Array.from(rataLangkah), jam24, contoh: hari.slice(0, 3).map((h) => Array.from(h)), energiHari, puncakRata, puncakMaks,
      fb: puncakRata > 0 ? energiHari / (24 * puncakRata) : 0, perKelompok };
  }

  // Bentuk harian (24 nilai) dari tabel angka: 24 baris × banyak hari (tata letak langgam beban), atau satu kolom berisi kelipatan 24 nilai.
  function bentukDariTabel(baris) {
    const M = (baris || []).map((r) => (Array.isArray(r) ? r : [r]).map((v) => num(v, NaN)));
    // Tata letak langgam: 24 baris berurutan dengan kolom label jam (1–24 atau 0–23); baris judul dan kolom label dibuang.
    let blok = null;
    for (let i = 0; i + 24 <= M.length && !blok; i++) for (let c = 0; c < 3 && !blok; c++) for (const awal of [1, 0]) {
      // Label jam bisa berupa angka (1, 2, …) atau pecahan hari dari sel waktu Excel (1/24, 2/24, …).
      let cocok = true; for (let j = 0; j < 24 && cocok; j++) { const v = M[i + j][c]; cocok = v === awal + j || (awal + j > 0 && Math.abs(v - (awal + j) / 24) < 1e-4); }
      if (cocok) { blok = M.slice(i, i + 24).map((r) => r.filter((v, x) => x !== c && Number.isFinite(v))); break; }
    }
    if (blok && blok.every((r) => r.length)) {
      const jamL = blok.map((r) => rata(r)), mx = Math.max.apply(null, jamL);
      if (!(mx > 0)) return { galat: 'Semua nilai nol.' };
      return { jam: jamL.map((v) => v / mx), puncak: mx, rata: rata(jamL), fb: rata(jamL) / mx, hari: Math.min.apply(null, blok.map((r) => r.length)) };
    }
    const angkaBaris = M.map((r) => r.filter(Number.isFinite)).filter((r) => r.length);
    if (!angkaBaris.length) return { galat: 'Tidak ada angka yang terbaca.' };
    let jam;
    if (angkaBaris.length === 24 && angkaBaris.every((r) => r.length >= 1)) jam = angkaBaris.map((r) => rata(r));
    else {
      const kolom = angkaBaris.map((r) => r[r.length - 1]);
      if (kolom.length < 24) return { galat: `Butuh minimal 24 nilai per jam; terbaca ${kolom.length}.` };
      const hari = Math.floor(kolom.length / 24); jam = new Array(24).fill(0);
      for (let d = 0; d < hari; d++) for (let j = 0; j < 24; j++) jam[j] += kolom[d * 24 + j] / hari;
    }
    const maks = Math.max.apply(null, jam);
    if (!(maks > 0)) return { galat: 'Semua nilai nol.' };
    return { jam: jam.map((v) => v / maks), puncak: maks, rata: rata(jam), fb: rata(jam) / maks, hari: angkaBaris.length === 24 ? angkaBaris[0].length : Math.floor(angkaBaris.length / 24) };
  }

  // Memeriksa data riwayat; mengembalikan daftar pesan (kosong = sah).
  function periksaKasus(k) {
    const m = [], n = (k.tahun || []).length;
    if (n < 5) m.push('Riwayat minimal 5 tahun.');
    ['jual', 'pelanggan', 'penduduk', 'pdrb'].forEach((x) => {
      if (!Array.isArray(k[x]) || k[x].length !== n) m.push(`Kolom ${x} harus berisi ${n} nilai.`);
      else if (k[x].some((v) => !(num(v, NaN) > 0))) m.push(`Kolom ${x} harus berisi angka positif di setiap tahun.`);
    });
    for (let i = 1; i < n; i++) if (k.tahun[i] !== k.tahun[i - 1] + 1) { m.push('Tahun harus berurutan tanpa lompatan.'); break; }
    const s = k.sektor || {}, tot = num(s.rt) + num(s.bisnis) + num(s.publik) + num(s.industri);
    if (Math.abs(tot - 1) > 0.02) m.push('Porsi sektor harus berjumlah 100%.');
    return m;
  }

  const csvProfil = (p, judul) => (judul || 'jam,beban_kW') + '\n' + Array.from(p).map((v, i) => `${i + 1},${v.toFixed(1)}`).join('\n') + '\n';

  /* ───────────── kasus contoh ───────────── */
  // Semua angka di bawah adalah angka contoh untuk latihan, bukan data resmi.
  // Besarannya dikalibrasi ke kisaran sistem pulau berbeban puncak sekitar 6 MW.
  const KASUS_ROTE = {
    id: 'rote', nama: 'Sistem pulau Rote Ndao (angka contoh)',
    tahun: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
    jual: [17800, 19900, 22100, 24300, 26500, 26900, 27900, 29200, 30900, 32800],
    pelanggan: [21500, 23600, 25900, 28300, 30600, 32400, 34000, 35600, 37200, 38900],
    penduduk: [131400, 133800, 136200, 138700, 141200, 143800, 146000, 148200, 150400, 152600],
    pdrb: [100.0, 105.1, 110.4, 116.1, 122.0, 121.4, 124.4, 128.4, 132.8, 137.1],
    puncak: [3820, 4250, 4700, 5150, 5590, 5720, 5900, 6110, 6460, 6860],
    susut: 9, orangPerRT: 4.1, porsiPelangganRT: 0.92,
    sektor: { rt: 0.62, bisnis: 0.17, publik: 0.13, industri: 0.08 },
    dayaMampu: 7200, unitTerbesar: 1200, bentuk: 'pulau-malam'
  };
  const SKENARIO_ROTE = {
    rendah: { nama: 'Rendah', pdrb: 2.5, penduduk: 1.2, re: 97, intensitasRT: 1.0, efisiensi: 0.5, susutAkhir: 9, elastisitas: { bisnis: 1.2, publik: 0.8, industri: 1.0 }, bebanBaru: [] },
    dasar: { nama: 'Dasar', pdrb: 4.0, penduduk: 1.5, re: 99, intensitasRT: 2.0, efisiensi: 0.3, susutAkhir: 8, elastisitas: { bisnis: 1.2, publik: 0.8, industri: 1.0 },
      bebanBaru: [{ nama: 'Cold storage perikanan', tahun: 2026, kw: 200, fb: 0.7, bentuk: 'rata' }, { nama: 'Pengolahan garam tahap 1', tahun: 2027, kw: 600, fb: 0.55, bentuk: 'siang' }] },
    tinggi: { nama: 'Tinggi', pdrb: 5.5, penduduk: 1.8, re: 100, intensitasRT: 3.0, efisiensi: 0.2, susutAkhir: 7.5, elastisitas: { bisnis: 1.2, publik: 0.8, industri: 1.0 },
      bebanBaru: [{ nama: 'Cold storage perikanan', tahun: 2026, kw: 200, fb: 0.7, bentuk: 'rata' }, { nama: 'Pengolahan garam tahap 1', tahun: 2027, kw: 600, fb: 0.55, bentuk: 'siang' },
        { nama: 'Kawasan pariwisata', tahun: 2028, kw: 500, fb: 0.45, bentuk: 'malam' }, { nama: 'Pengolahan garam tahap 2', tahun: 2029, kw: 1500, fb: 0.55, bentuk: 'siang' },
        { nama: 'Kompor induksi dan kendaraan listrik', tahun: 2030, kw: 400, fb: 0.3, bentuk: 'malam' }] }
  };
  // Kelompok pengguna contoh untuk rakitan profil sebuah desa pulau kecil.
  const KELOMPOK_DESA = [
    { nama: 'Rumah tangga dasar', jumlah: 180, alat: [
      { nama: 'Lampu LED', watt: 8, n: 4, menit: 300, jendela: [[18, 23], [4.5, 6]], sekali: 120 },
      { nama: 'Televisi', watt: 60, n: 1, menit: 180, jendela: [[18, 23]], peluang: 0.8 },
      { nama: 'Pengisi daya ponsel', watt: 5, n: 2, menit: 120, jendela: [[18, 24]] },
      { nama: 'Kipas angin', watt: 40, n: 1, menit: 240, jendela: [[11, 15], [19, 24]], sekali: 120, peluang: 0.7 }] },
    { nama: 'Rumah tangga menengah', jumlah: 90, alat: [
      { nama: 'Lampu LED', watt: 10, n: 6, menit: 330, jendela: [[18, 23.5], [4.5, 6]], sekali: 120 },
      { nama: 'Televisi', watt: 80, n: 1, menit: 240, jendela: [[17, 23]] },
      { nama: 'Kulkas', watt: 90, n: 1, menit: 480, jendela: [[0, 24]], sekali: 20, acak: 0.1 },
      { nama: 'Penanak nasi', watt: 350, n: 1, menit: 45, jendela: [[5, 7], [16, 18]], sekali: 45 },
      { nama: 'Pompa air', watt: 250, n: 1, menit: 30, jendela: [[5, 7], [16, 18]], sekali: 15, peluang: 0.8 },
      { nama: 'Kipas angin', watt: 45, n: 2, menit: 300, jendela: [[11, 15], [19, 24]], sekali: 120 }] },
    { nama: 'Kios dan warung', jumlah: 20, alat: [
      { nama: 'Lampu LED', watt: 12, n: 4, menit: 420, jendela: [[17, 23]] },
      { nama: 'Lemari pembeku', watt: 150, n: 1, menit: 600, jendela: [[0, 24]], sekali: 30, acak: 0.1 },
      { nama: 'Televisi', watt: 60, n: 1, menit: 300, jendela: [[9, 22]] }] },
    { nama: 'Sekolah', jumlah: 3, alat: [
      { nama: 'Lampu kelas', watt: 18, n: 20, menit: 300, jendela: [[7, 13]] },
      { nama: 'Komputer', watt: 100, n: 10, menit: 180, jendela: [[8, 12]], peluang: 0.7 },
      { nama: 'Kipas angin', watt: 50, n: 8, menit: 240, jendela: [[9, 13]] }] },
    { nama: 'Puskesmas', jumlah: 1, alat: [
      { nama: 'Kulkas vaksin', watt: 120, n: 1, menit: 720, jendela: [[0, 24]], sekali: 30, acak: 0.1 },
      { nama: 'Lampu', watt: 18, n: 15, menit: 600, jendela: [[17, 6]] },
      { nama: 'Alat medis dan sterilisasi', watt: 500, n: 1, menit: 120, jendela: [[8, 14]], sekali: 40 }] },
    { nama: 'Kantor desa dan rumah ibadah', jumlah: 8, alat: [
      { nama: 'Lampu', watt: 15, n: 8, menit: 240, jendela: [[18, 22], [4.5, 5.5]] },
      { nama: 'Pengeras suara', watt: 100, n: 1, menit: 60, jendela: [[4.5, 5.5], [12, 13], [18, 19.5]], sekali: 20 }] },
    { nama: 'Penerangan jalan', jumlah: 30, alat: [
      { nama: 'Lampu jalan', watt: 40, n: 1, menit: 720, jendela: [[18, 6]], acak: 0 }] }
  ];

  return { HARI_BULAN, NAMA_BULAN, JAM_TAHUN, TREN, PENGGERAK, METODE, BENTUK, BENTUK_BARU, BULAN_CONTOH, KASUS_ROTE, SKENARIO_ROTE, KELOMPOK_DESA,
    num, clamp, jumlah, rata, acak, normal, bulanDari, hariPertama, cagr, kuadratTerkecil, vif, holt, latihTren, latihEkonometrik, titikAwal, jalurPenggerak,
    energiSatuBaru, bebanBaruAktif, energiBebanBaru, prakiraEndUse, parameterRiwayat, prakira, ukurGalat, ujiBalik, bobotDariGalat, bentukTahun, bentukBaru, profilTahun,
    statistik, ldc, rataJam, energiBulanan, deretTahunan, profilTarget, neracaDaya, sensitivitas, rakitProfil, bentukDariTabel, periksaKasus, csvProfil };
});
