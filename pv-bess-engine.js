/*
 * pv-bess-engine.js
 * Mesin hitung Lab Analisis PLTS + Baterai (Electra Skill Academy).
 *
 * Fungsinya setara dengan alat tekno-ekonomi PV dan baterai skala kecil yang
 * dijelaskan A. A. R. Mohamed, R. J. Best, X. A. Liu, D. J. Morrow,
 * "A Comprehensive Robust Techno-Economic Analysis and Sizing Tool for the
 * Small-Scale PV and BESS", IEEE Transactions on Energy Conversion, 2021,
 * doi:10.1109/TEC.2021.3107103. Kode di berkas ini ditulis sendiri dari
 * metode yang dipublikasikan, bukan salinan kode alat tersebut, sehingga
 * angkanya bisa berbeda dari alat aslinya.
 *
 * Bagian:
 *  1. Waktu dan angka acak berbenih.
 *  2. Pembuat profil: beban, produksi PV (geometri matahari + langit cerah
 *     Haurwitz, DNI massa udara Meinel, difus isotropik Liu-Jordan), dan
 *     pengisian kendaraan listrik.
 *  3. Baca berkas: CSV dan resampling.
 *  4. Simulasi baterai per langkah waktu: isi dari surplus surya, lepas saat
 *     beban melebihi surya, isi dari jaringan di jam tarif murah.
 *  5. Umur baterai: hitung siklus rainflow (ASTM E1049-85) dan model penuaan
 *     Li-ion Xu dkk., IEEE Trans. Smart Grid 9(2), 2018.
 *  6. Ekonomi: lima penilaian investasi (total hemat, NPV, AROI, balik modal,
 *     subsidi yang diperlukan) dan simulasi multi-tahun.
 *  7. Optimasi: porsi isi malam per musim dan ukuran PV/baterai.
 *
 * Tanpa dependensi. Dipakai oleh pv-bess.html (browser) dan
 * tests/pv-bess.test.mjs (Node).
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.PVBESS = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ───────────── 1. Waktu dan angka acak ───────────── */

  const HARI_BULAN = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  const AWAL_BULAN = HARI_BULAN.reduce((a, n, i) => { a.push(i ? a[i - 1] + HARI_BULAN[i - 1] : 0); return a; }, []);
  const NAMA_BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  // Hari ke-0 dianggap 1 Januari dan hari Senin; tahun tidak kabisat.
  const bulanDari = (hari) => { const h = ((hari % 365) + 365) % 365; let b = 11; while (AWAL_BULAN[b] > h) b--; return b; };
  const num = (v, d = 0) => { const n = typeof v === 'number' ? v : parseFloat(String(v).replace(',', '.')); return Number.isFinite(n) ? n : d; };
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const acak = (benih) => { let s = (benih >>> 0) || 1; return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const langkahPerHari = (dt) => Math.round(1440 / dt);
  const jumlah = (a) => { let s = 0; for (let i = 0; i < a.length; i++) s += a[i]; return s; };
  const kWhDari = (a, dt) => jumlah(a) * dt / 60;

  /* ───────────── 2. Pembuat profil ───────────── */

  // Bentuk beban 24 jam (relatif). Dua baris: hari kerja dan akhir pekan.
  const BENTUK = {
    rumah: {
      nama: 'Rumah (iklim tropis)',
      kerja: [.55, .5, .48, .47, .5, .62, .7, .62, .5, .45, .45, .48, .52, .5, .48, .5, .6, .8, 1, 1.05, 1, .9, .75, .62],
      libur: [.58, .52, .5, .48, .5, .58, .66, .7, .68, .66, .66, .7, .74, .72, .68, .68, .72, .85, 1, 1.05, 1, .92, .78, .65],
      liburSkala: 1, musim: { amp: .04, puncak: 290 }
    },
    kantor: {
      nama: 'Kantor / komersial',
      kerja: [.25, .25, .25, .25, .25, .28, .4, .7, 1, 1, 1, 1, .95, 1, 1, 1, .95, .75, .5, .35, .3, .28, .25, .25],
      libur: [.25, .25, .25, .25, .25, .25, .28, .32, .36, .38, .38, .38, .38, .38, .36, .34, .32, .3, .28, .26, .25, .25, .25, .25],
      liburSkala: 1, musim: { amp: .04, puncak: 290 }
    },
    pabrik: {
      nama: 'Pabrik dua shift',
      kerja: [.45, .45, .45, .45, .45, .5, .75, 1, 1, 1, 1, 1, .9, 1, 1, 1, 1, 1, .95, .95, .95, .95, .9, .6],
      libur: [.45, .45, .45, .45, .45, .45, .5, .55, .55, .55, .55, .55, .55, .55, .55, .55, .55, .5, .5, .48, .46, .45, .45, .45],
      liburSkala: 1, musim: { amp: .02, puncak: 290 }
    },
    rumah4musim: {
      nama: 'Rumah (iklim empat musim)',
      kerja: [.4, .36, .34, .33, .34, .42, .65, .85, .75, .58, .52, .52, .56, .54, .52, .56, .72, .95, 1.1, 1.08, 1, .88, .68, .5],
      libur: [.42, .38, .35, .34, .34, .38, .5, .68, .8, .8, .76, .76, .8, .78, .72, .72, .8, .96, 1.08, 1.1, 1.02, .9, .72, .54],
      liburSkala: 1, musim: { amp: .3, puncak: 15 }
    }
  };

  const interpol = (bentuk, jam) => { const a = Math.floor(jam) % 24, b = (a + 1) % 24, f = jam - Math.floor(jam); return bentuk[a] * (1 - f) + bentuk[b] * f; };

  // Perkiraan kasar kebutuhan listrik rumah per tahun (kWh). Rumus sederhana:
  // dasar 500 + 300 per penghuni + 1.100 per unit AC (±0,8 kW × 4 jam/hari)
  // + 600 bila memakai pemanas air listrik.
  function perkiraanKwhRumah(o) {
    return Math.round(500 + 300 * clamp(num(o.penghuni, 3), 1, 12) + 1100 * clamp(num(o.ac, 0), 0, 10) + (o.pemanasAir ? 600 : 0));
  }

  function buatBeban(o) {
    const dt = num(o.dt, 60), n = langkahPerHari(dt), hari = Math.round(num(o.hari, 365));
    const b = BENTUK[o.jenis] || BENTUK.rumah, r = acak(num(o.benih, 1) * 7919 + 11);
    const out = new Float64Array(n * hari);
    for (let d = 0; d < hari; d++) {
      const libur = (d % 7) >= 5;
      const musim = 1 + b.musim.amp * Math.cos(2 * Math.PI * (d - b.musim.puncak) / 365);
      const harian = 1 + .16 * (r() - .5);
      const kurva = libur ? b.libur : b.kerja;
      for (let k = 0; k < n; k++) out[d * n + k] = interpol(kurva, (k + .5) * dt / 60) * musim * harian * (1 + .1 * (r() - .5));
    }
    const skala = num(o.kwhTahun, 3600) * (hari / 365) / (kWhDari(out, dt) || 1);
    for (let i = 0; i < out.length; i++) out[i] *= skala;
    return out;
  }

  const RAD = Math.PI / 180;
  // Posisi matahari di tengah langkah waktu. n = hari ke- (1..365), jam lokal.
  function posisiMatahari(n, jam, lat, lon, zona) {
    const B = 2 * Math.PI * (n - 81) / 364;
    const eot = 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B);
    const dek = 23.45 * RAD * Math.sin(2 * Math.PI * (284 + n) / 365);
    const surya = jam + (4 * (lon - 15 * zona) + eot) / 60;
    const w = 15 * RAD * (surya - 12), f = lat * RAD;
    const cosZ = Math.sin(f) * Math.sin(dek) + Math.cos(f) * Math.cos(dek) * Math.cos(w);
    const az = Math.atan2(-Math.sin(w) * Math.cos(dek), Math.sin(dek) * Math.cos(f) - Math.cos(dek) * Math.sin(f) * Math.cos(w));
    return { cosZ, az };
  }
  // Iradiasi langit cerah pada bidang miring (W/m²). Azimut bidang = arah
  // hadap panel menurut kompas: 0 utara, 90 timur, 180 selatan, 270 barat.
  function iradiasiCerah(n, jam, o) {
    const { cosZ, az } = posisiMatahari(n, jam, o.lat, o.lon, o.zona);
    if (cosZ <= 0.01) return 0;
    const ghi = 1098 * cosZ * Math.exp(-0.057 / cosZ);                      // Haurwitz
    const dni = 1353 * Math.pow(0.7, Math.pow(1 / cosZ, 0.678));            // Meinel
    const dhi = Math.max(0, ghi - dni * cosZ);
    const b = o.miring * RAD, sinZ = Math.sqrt(Math.max(0, 1 - cosZ * cosZ));
    const cosI = cosZ * Math.cos(b) + sinZ * Math.sin(b) * Math.cos(az - o.azimut * RAD);
    return Math.max(0, dni * Math.max(0, cosI)) + dhi * (1 + Math.cos(b)) / 2 + ghi * 0.2 * (1 - Math.cos(b)) / 2;
  }

  const PR_CERAH = 0.8;   // keluaran AC per kWp saat langit cerah, relatif terhadap iradiasi 1.000 W/m²
  const K_MIN = 0.12;     // hari paling mendung masih menghasilkan sebagian kecil

  // Profil produksi PV (kW AC). Bentuk harian dari langit cerah, lalu faktor
  // awan harian (acak berbenih, lebih rendah di bulan basah) disetel supaya
  // hasil setahun sama dengan yield spesifik yang diminta (kWh/kWp/tahun).
  function buatPV(o) {
    const dt = num(o.dt, 60), n = langkahPerHari(dt), hari = Math.round(num(o.hari, 365));
    const kwp = Math.max(0, num(o.kwp, 1));
    const geo = { lat: num(o.lat, -6.2), lon: num(o.lon, 106.8), miring: clamp(num(o.miring, 10), 0, 90), azimut: num(o.azimut, 0) };
    geo.zona = o.zona == null || o.zona === '' ? Math.round(geo.lon / 15) : num(o.zona, 7);
    const basah = new Set(o.bulanBasah || []), turun = clamp(num(o.turunBasah, 0), 0, 80) / 100;
    const r = acak(num(o.benih, 1) * 104729 + 3);
    const cerah = new Float64Array(hari), u = new Float64Array(hari), musim = new Float64Array(hari);
    const bentuk = new Float64Array(n * hari);
    for (let d = 0; d < hari; d++) {
      let s = 0;
      for (let k = 0; k < n; k++) { const g = iradiasiCerah((d % 365) + 1, (k + .5) * dt / 60, geo); bentuk[d * n + k] = g; s += g; }
      cerah[d] = s * dt / 60 / 1000 * PR_CERAH;            // kWh/kWp bila hari itu cerah penuh
      u[d] = r(); musim[d] = basah.has(bulanDari(d)) ? 1 - turun : 1;
    }
    const target = num(o.yieldSpesifik, 1350) * hari / 365;
    const hasil = (p) => { let s = 0; for (let d = 0; d < hari; d++) s += cerah[d] * (K_MIN + (1 - K_MIN) * Math.pow(u[d], p) * musim[d]); return s; };
    let lo = 0.02, hi = 30;
    const maks = hasil(lo), min = hasil(hi);
    let p = lo;
    if (target <= min) p = hi; else if (target < maks) { for (let i = 0; i < 60; i++) { p = (lo + hi) / 2; if (hasil(p) > target) lo = p; else hi = p; } }
    const out = new Float64Array(n * hari);
    for (let d = 0; d < hari; d++) {
      const k = K_MIN + (1 - K_MIN) * Math.pow(u[d], p) * musim[d];
      for (let j = 0; j < n; j++) out[d * n + j] = kwp * bentuk[d * n + j] / 1000 * PR_CERAH * k;
    }
    return { pv: out, yieldTercapai: kwp ? kWhDari(out, dt) / kwp * 365 / hari : 0, yieldMaks: maks * 365 / hari, zona: geo.zona };
  }

  const KWH_PER_KM = 0.18;   // ±5,6 km/kWh, setara 3,5 mil/kWh pada alat acuan

  function rencanaEV(o) {
    const mingguan = Math.max(0, num(o.kmMinggu, 0)) * KWH_PER_KM * clamp(num(o.porsiRumah, 75), 0, 100) / 100;
    const batas = Math.max(0.1, num(o.kwhBaterai, 60) * 0.5);
    let perSesi = Math.min(batas, Math.max(0.1, num(o.kwhBaterai, 60) * 0.25));
    let sesi = mingguan / perSesi;
    if (sesi > 7) { sesi = 7; perSesi = Math.min(batas, mingguan / 7); }
    return { kwhMinggu: mingguan, sesiMinggu: sesi, kwhSesi: mingguan ? perSesi : 0 };
  }

  function buatEV(o) {
    const dt = num(o.dt, 60), n = langkahPerHari(dt), hari = Math.round(num(o.hari, 365));
    const out = new Float64Array(n * hari), kw = Math.max(0.1, num(o.kwCharger, 7.4));
    const rc = rencanaEV(o), r = acak(num(o.benih, 1) * 15485863 + 5);
    if (!rc.kwhMinggu) return out;
    let hutang = 0;                                        // energi yang belum terisi (kWh)
    for (let d = 0; d < hari; d++) {
      hutang += rc.kwhMinggu / 7;
      const colok = hutang >= rc.kwhSesi * 0.999 || r() < 0.02;
      if (!colok) continue;
      let sisa = Math.min(hutang, rc.kwhSesi); hutang -= sisa;
      const mulai = clamp(num(o.jamColok, 18) + (r() - .5) * 1.5, 0, 23.9);
      let i = d * n + Math.floor(mulai * 60 / dt);
      while (sisa > 1e-9 && i < out.length) {
        const ruang = Math.max(0, kw - out[i]);
        const e = Math.min(sisa, ruang * dt / 60);
        out[i] += e * 60 / dt; sisa -= e; i++;
      }
    }
    return out;
  }

  /* ───────────── 3. Baca berkas ───────────── */

  // CSV dengan pemisah koma, titik koma, atau tab. Baris yang tidak berisi
  // angka di kolom mana pun dianggap judul.
  function bacaCSV(teks, paksaPemisah) {
    const baris = String(teks || '').replace(/^\uFEFF/, '').split(/\r?\n/).filter((b) => b.trim() !== '');
    if (!baris.length) return { kolom: [], data: [] };
    const contoh = baris.slice(0, 5).join('\n');
    const pemisah = paksaPemisah || (/;/.test(contoh) ? ';' : (/\t/.test(contoh) ? '\t' : ','));
    const pecah = (b) => b.split(pemisah).map((s) => s.trim().replace(/^"|"$/g, ''));
    const angka = (s) => { if (s === '') return NaN; const t = pemisah !== ',' && s.includes(',') ? s.replace(/\./g, '').replace(',', '.') : s; return /^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(t) ? parseFloat(t) : NaN; };
    let kolom = null; const data = [];
    for (const b of baris) {
      const sel = pecah(b), nilai = sel.map(angka);
      if (nilai.every((v) => Number.isNaN(v))) { if (!data.length) kolom = sel; continue; }
      data.push(nilai);
    }
    const lebar = data.reduce((m, r) => Math.max(m, r.length), 0);
    if (!kolom || kolom.length < lebar) kolom = Array.from({ length: lebar }, (_, i) => (kolom && kolom[i]) || `Kolom ${i + 1}`);
    return { kolom, data };
  }

  // Tebak kolom mana yang berisi beban, PV, dan EV. Nama kolom dipakai lebih
  // dulu; sisanya diisi berurutan dari kolom angka yang bukan kolom waktu.
  function tebakKolom(kolom, data) {
    const pola = { beban: /beban|load|demand|konsumsi|pemakaian|pakai/i, pv: /pv|plts|surya|solar|produksi/i, ev: /\bev\b|kendaraan|mobil|charger|spklu/i };
    const waktu = /waktu|time|tanggal|date|jam|hour|menit|minute|timestamp|^no\.?$|index/i;
    const contoh = (data || []).slice(0, 200), lebar = Math.max(kolom.length, contoh.reduce((m, r) => Math.max(m, r.length), 0));
    const angka = (k) => contoh.length > 0 && contoh.filter((r) => Number.isFinite(r[k])).length >= contoh.length / 2;
    const peta = { beban: -1, pv: -1, ev: -1 }, dipakai = new Set();
    for (const j of ['beban', 'pv', 'ev']) for (let k = 0; k < lebar; k++) if (!dipakai.has(k) && angka(k) && pola[j].test(kolom[k] || '') && peta[j] < 0) { peta[j] = k; dipakai.add(k); }
    const bernama = Object.values(peta).some((v) => v >= 0);
    const sisa = []; for (let k = 0; k < lebar; k++) if (!dipakai.has(k) && angka(k) && !waktu.test(kolom[k] || '')) sisa.push(k);
    // Bila tak satu pun nama dikenali, urutan kolom dianggap beban, PV, EV.
    if (!bernama) { ['beban', 'pv', 'ev'].forEach((j, i) => { if (sisa[i] != null) peta[j] = sisa[i]; }); }
    else if (peta.beban < 0 && sisa.length) peta.beban = sisa[0];
    return peta;
  }

  // Tebak resolusi dari jumlah baris: yang menghasilkan jumlah hari paling
  // dekat ke 365 dan berupa hari penuh.
  function tebakResolusi(nBaris) {
    let best = 60, skor = Infinity;
    for (const dt of [10, 15, 30, 60]) {
      const hari = nBaris * dt / 1440, s = Math.abs(hari - 365) + (Math.abs(hari - Math.round(hari)) > 1e-9 ? 400 : 0);
      if (s < skor) { skor = s; best = dt; }
    }
    return best;
  }

  // Susun profil dari tabel angka. peta = { beban, pv, ev } berisi indeks
  // kolom atau -1. Nilai negatif dipotong ke nol.
  function profilDariTabel(data, peta, dt) {
    const n = langkahPerHari(dt), hari = Math.floor(data.length / n), N = hari * n;
    const ambil = (k) => { const a = new Float64Array(N); let potong = 0; if (k >= 0) for (let i = 0; i < N; i++) { const v = data[i][k]; if (Number.isFinite(v)) { if (v < 0) potong++; a[i] = Math.max(0, v); } } return [a, potong]; };
    const [beban, a] = ambil(peta.beban), [pv, b] = ambil(peta.pv), [ev, c] = ambil(peta.ev);
    return { dt, hari, beban, pv, ev, dipotong: a + b + c, sisaBaris: data.length - N };
  }

  // Ubah resolusi ke yang lebih kasar (kelipatan bulat). Jumlah hari tetap.
  function resample(p, dtBaru) {
    if (dtBaru === p.dt) return p;
    const f = dtBaru / p.dt;
    if (f < 1 || Math.abs(f - Math.round(f)) > 1e-9) throw new Error(`Tidak bisa mengubah ${p.dt} menit menjadi ${dtBaru} menit: hanya ke resolusi lebih kasar dengan kelipatan bulat.`);
    const rata = (a) => { const o = new Float64Array(Math.floor(a.length / f)); for (let i = 0; i < o.length; i++) { let s = 0; for (let j = 0; j < f; j++) s += a[i * f + j]; o[i] = s / f; } return o; };
    return Object.assign({}, p, { dt: dtBaru, beban: rata(p.beban), pv: rata(p.pv), ev: rata(p.ev) });
  }

  /* ───────────── 4. Simulasi baterai ───────────── */

  const dalamJendela = (jam, mulai, akhir) => mulai === akhir ? false : (mulai < akhir ? jam >= mulai && jam < akhir : jam >= mulai || jam < akhir);

  // Bentuk standar setelan sistem; semua pemanggil boleh mengisi sebagian.
  function lengkapi(s) {
    const b = s.bess || {}, k = s.kontrol || {}, t = s.tarif || {};
    const dua = t.jenis === 'dua';
    const jendela = Array.from({ length: 12 }, (_, m) => { const j = (t.jendela && (t.jendela[m] || t.jendela[0])) || {}; return { mulai: num(j.mulai, 22), akhir: num(j.akhir, 17) }; });
    const isi = Array.from({ length: 12 }, (_, m) => clamp(num(Array.isArray(k.isiMalam) ? k.isiMalam[m] : k.isiMalam, 0), 0, 100) / 100);
    return {
      pakaiPV: s.pakaiPV !== false, pakaiEV: s.pakaiEV !== false,
      skalaPV: num(s.skalaPV, 1),
      bess: { kwh: Math.max(0, num(b.kwh, 0)), kw: Math.max(0, num(b.kw, 0)), dod: clamp(num(b.dod, 90), 1, 100) / 100, eff: clamp(num(b.eff, 90), 30, 100) / 100, soh: clamp(num(b.soh, 1), 0.05, 1), suhu: num(b.suhu, 25) },
      kontrol: { bawah: num(k.ambangBawah, 0), atas: num(k.ambangAtas, 0), tahan: k.tahanSaatMurah !== false, isi },
      tarif: { dua, normal: Math.max(0, num(t.normal, 0)), murah: Math.max(0, num(dua ? t.murah : t.normal, 0)), jendela, tetap: Math.max(0, num(t.tetapBulanan, 0)), ekspor: Math.max(0, num(t.ekspor, 0)), batas: t.batasEkspor == null || t.batasEkspor === '' ? Infinity : Math.max(0, num(t.batasEkspor, 0)) }
    };
  }

  // Satu tahun (atau sepanjang data) operasi. Mengembalikan deret per langkah
  // dan ringkasan yang sudah disetarakan ke 365 hari.
  function simulasi(p, setelan, opsi) {
    const s = lengkapi(setelan), dt = p.dt, h = dt / 60, N = p.beban.length, n = langkahPerHari(dt);
    const simpan = !opsi || opsi.deret !== false;
    const Eu = s.bess.kwh * s.bess.soh * s.bess.dod, P = s.bess.kw, eta = Math.sqrt(s.bess.eff);
    const lantai = 1 - s.bess.dod;                                    // SoC terendah yang diizinkan
    const soc = new Float64Array(N), d = simpan ? { beban: new Float64Array(N), pv: new Float64Array(N), jar0: new Float64Array(N), jarPV: new Float64Array(N), jarBESS: new Float64Array(N), bess: new Float64Array(N) } : null;
    const kasus = () => ({ imporNormal: 0, imporMurah: 0, ekspor: 0, pangkas: 0, biayaImpor: 0, pendapatanEkspor: 0 });
    const k0 = kasus(), k1 = kasus(), k2 = kasus();
    let E = 0, target = null, tadiMurah = false, eIsi = 0, eLepas = 0, ePV = 0, eBeban = 0, pakaiSendiri1 = 0, pakaiSendiri2 = 0;
    const catat = (k, daya, harga, murah) => {
      if (daya >= 0) { const e = daya * h; if (murah) k.imporMurah += e; else k.imporNormal += e; k.biayaImpor += e * harga; }
      else { const keluar = -daya, dibayar = Math.min(keluar, s.tarif.batas); k.ekspor += dibayar * h; k.pangkas += (keluar - dibayar) * h; k.pendapatanEkspor += dibayar * h * s.tarif.ekspor; }
    };
    for (let i = 0; i < N; i++) {
      const hari = Math.floor(i / n), bln = bulanDari(hari), jam = (i % n) * h;
      const j = s.tarif.jendela[bln], murah = s.tarif.dua && dalamJendela(jam, j.mulai, j.akhir);
      const harga = murah ? s.tarif.murah : s.tarif.normal;
      const beban = p.beban[i] + (s.pakaiEV ? p.ev[i] : 0), pv = s.pakaiPV ? p.pv[i] * s.skalaPV : 0, bersih = beban - pv;
      // Awal jendela murah: tentukan berapa ruang kosong yang diisi dari jaringan.
      if (murah && !tadiMurah) target = E + s.kontrol.isi[bln] * (Eu - E);
      if (!murah) target = null;
      tadiMurah = murah;
      let b = 0;                                                       // + mengisi, − melepas (kW di sisi AC)
      if (Eu > 0 && P > 0) {
        if (bersih < s.kontrol.bawah) b = Math.min(P, s.kontrol.bawah - bersih, (Eu - E) / (eta * h));
        else if (bersih > s.kontrol.atas && !(murah && s.kontrol.tahan)) b = -Math.min(P, bersih - s.kontrol.atas, E * eta / h);
        if (target != null && E + Math.max(0, b) * eta * h < target - 1e-9 && b >= 0) b = Math.min(P, b + (target - E - b * eta * h) / (eta * h));
        if (b > 0) { E = Math.min(Eu, E + b * eta * h); eIsi += b * h; } else if (b < 0) { E = Math.max(0, E + b * h / eta); eLepas += -b * h; }
      }
      soc[i] = s.bess.kwh > 0 ? (lantai * s.bess.kwh * s.bess.soh + E) / (s.bess.kwh * s.bess.soh) : 0;
      catat(k0, beban, harga, murah); catat(k1, bersih, harga, murah); catat(k2, bersih + b, harga, murah);
      ePV += pv * h; eBeban += beban * h;
      pakaiSendiri1 += Math.min(pv, beban) * h;
      if (d) { d.beban[i] = beban; d.pv[i] = pv; d.jar0[i] = beban; d.jarPV[i] = bersih; d.jarBESS[i] = bersih + b; d.bess[i] = b; }
    }
    const hari = N / n, thn = 365 / hari, bulan = 12;
    const tutup = (k) => { const o = {}; for (const key in k) o[key] = k[key] * thn; o.impor = o.imporNormal + o.imporMurah; o.tagihan = o.biayaImpor - o.pendapatanEkspor + s.tarif.tetap * bulan; return o; };
    const tanpa = tutup(k0), denganPV = tutup(k1), denganBESS = tutup(k2);
    pakaiSendiri2 = ePV * thn - denganBESS.ekspor - denganBESS.pangkas;
    return {
      dt, hari, soc, deret: d,
      tanpa, denganPV, denganBESS,
      hematPV: tanpa.tagihan - denganPV.tagihan,
      hematBESS: denganPV.tagihan - denganBESS.tagihan,
      hematTotal: tanpa.tagihan - denganBESS.tagihan,
      energi: {
        beban: eBeban * thn, pv: ePV * thn, isi: eIsi * thn, lepas: eLepas * thn,
        swakonsumsiPV: ePV ? pakaiSendiri1 / ePV : 0,
        swakonsumsiBESS: ePV ? clamp(pakaiSendiri2 / (ePV * thn), 0, 1) : 0,
        mandiriPV: eBeban ? 1 - denganPV.impor / (eBeban * thn) : 0,
        mandiriBESS: eBeban ? 1 - denganBESS.impor / (eBeban * thn) : 0,
        siklusSetara: Eu > 0 ? eLepas * thn / Eu : 0
      },
      usable: Eu, setelan: s
    };
  }

  /* ───────────── 5. Umur baterai ───────────── */

  // Rainflow tiga titik (ASTM E1049-85). Masukan: deret nilai. Keluaran:
  // daftar siklus { rentang, rata, n (1 atau 0,5), di (indeks penutup) }.
  function rainflow(x) {
    const tp = [], ti = [];
    for (let i = 0; i < x.length; i++) {
      const v = x[i], L = tp.length;
      if (L && v === tp[L - 1]) continue;
      if (L >= 2 && (tp[L - 1] - tp[L - 2]) * (v - tp[L - 1]) > 0) { tp[L - 1] = v; ti[L - 1] = i; }
      else { tp.push(v); ti.push(i); }
    }
    const out = [], st = [], si = [];
    const siklus = (a, b, nn, di) => out.push({ rentang: Math.abs(a - b), rata: (a + b) / 2, n: nn, di });
    for (let k = 0; k < tp.length; k++) {
      st.push(tp[k]); si.push(ti[k]);
      while (st.length >= 3) {
        const m = st.length, X = Math.abs(st[m - 1] - st[m - 2]), Y = Math.abs(st[m - 2] - st[m - 3]);
        if (X < Y) break;
        if (m === 3) { siklus(st[0], st[1], 0.5, si[1]); st.shift(); si.shift(); }
        else { siklus(st[m - 3], st[m - 2], 1, si[m - 1]); st.splice(m - 3, 2); si.splice(m - 3, 2); }
      }
    }
    for (let k = 0; k + 1 < st.length; k++) siklus(st[k], st[k + 1], 0.5, si[k + 1]);
    return out;
  }

  // Parameter model Xu dkk. (2018) untuk sel Li-ion (LMO).
  const XU = { aSei: 5.75e-2, bSei: 121, kd1: 1.40e5, kd2: -5.01e-1, kd3: -1.23e5, ks: 1.04, sRef: 0.5, kT: 6.93e-2, TRef: 25, kt: 4.14e-10 };
  const stresDoD = (d) => d <= 0 ? 0 : 1 / (XU.kd1 * Math.pow(d, XU.kd2) + XU.kd3);
  const stresSoC = (s) => Math.exp(XU.ks * (s - XU.sRef));
  const stresSuhu = (T) => Math.exp(XU.kT * (T - XU.TRef) * (XU.TRef + 273.15) / (T + 273.15));
  const sohDari = (fd) => XU.aSei * Math.exp(-XU.bSei * fd) + (1 - XU.aSei) * Math.exp(-fd);
  function fdUntukSoH(soh) {
    if (soh >= 1) return 0;
    let lo = 0, hi = 20;
    for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (sohDari(m) > soh) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }

  // Penuaan dari deret SoC (0..1) hasil simulasi. fd adalah "degradasi
  // linear" model Xu: bertambah lurus terhadap siklus dan waktu, lalu
  // dipetakan ke SoH lewat dua eksponensial (lapisan SEI + keausan).
  function penuaan(soc, dt, suhu, fdAwal) {
    const n = langkahPerHari(dt), hari = Math.round(soc.length / n), T = stresSuhu(num(suhu, 25));
    const perHari = new Float64Array(hari);
    const sk = rainflow(soc);
    let fdSiklus = 0;
    for (const c of sk) { const f = c.n * stresDoD(c.rentang) * stresSoC(c.rata) * T; fdSiklus += f; perHari[Math.min(hari - 1, Math.floor(c.di / n))] += f; }
    const rataSoC = soc.length ? jumlah(soc) / soc.length : 0.5;
    const fdKalenderHari = XU.kt * 86400 * stresSoC(rataSoC) * T;
    const fdKalender = fdKalenderHari * hari;
    const awal = num(fdAwal, 0), sohHarian = new Float64Array(hari);
    let fd = awal;
    for (let d = 0; d < hari; d++) { fd += perHari[d] + fdKalenderHari; sohHarian[d] = sohDari(fd); }
    const fdTahun = (fdSiklus + fdKalender) * 365 / Math.max(1, hari);
    return { siklus: sk.length, fdSiklus, fdKalender, fdTahun, sohHarian, sohAkhir: sohDari(awal + fdSiklus + fdKalender), rataSoC };
  }

  // Umur (tahun) sampai SoH menyentuh batas, bila tiap tahun menua sama.
  const umurDariFd = (fdTahun, minSoH, maks = 40) => fdTahun > 0 ? Math.min(maks, fdUntukSoH(minSoH) / fdTahun) : maks;

  /* ───────────── 6. Ekonomi ───────────── */

  function asumsi(e) {
    return {
      d: num(e.diskonto, 6) / 100, inf: num(e.inflasi, 3) / 100, turun: num(e.turunBESS, 5) / 100,
      hargaBESS: Math.max(0, num(e.hargaBESS, 0)), hargaPV: Math.max(0, num(e.hargaPV, 0)),
      umurPV: Math.round(clamp(num(e.umurPV, 25), 1, 40)), garansi: Math.round(clamp(num(e.garansi, 10), 1, 40)),
      minSoH: clamp(num(e.minSoH, 60), 20, 95) / 100, degPV: num(e.degPV, 0.5) / 100, omPV: num(e.omPV, 1) / 100,
      tetap: clamp(num(e.porsiTetap, 15), 0, 100) / 100, tahun: Math.round(num(e.tahunPasang, 2026))
    };
  }

  // Ringkas deret arus kas tahunan menjadi satu penilaian. biaya0 = modal di
  // tahun 0; arus[y] = arus kas bersih akhir tahun y (boleh negatif saat
  // penggantian baterai). nBiaya = nilai kini seluruh biaya.
  function nilai(biaya0, arus, d, satuan) {
    let kum = -biaya0, hemat = 0, balik = null, biaya = biaya0;
    const kumulatif = [kum];
    for (let y = 1; y < arus.length; y++) {
      const a = arus[y] || { masuk: 0, keluar: 0 }, df = Math.pow(1 + d, y);
      const sebelum = kum;
      hemat += a.masuk / df; biaya += a.keluar / df; kum += (a.masuk - a.keluar) / df;
      kumulatif.push(kum);
      if (balik == null && sebelum < 0 && kum >= 0) balik = y - 1 + (-sebelum) / (kum - sebelum);
    }
    if (balik == null && biaya0 <= 0 && kum >= 0) balik = 0;
    const tahun = arus.length - 1, npv = hemat - biaya;
    return { totalHemat: hemat, biaya, npv, aroi: biaya > 0 && tahun > 0 ? npv / biaya / tahun : 0, balikModal: kum >= 0 ? balik : null, tahun, subsidi: Math.max(0, -npv), subsidiPerSatuan: satuan > 0 ? Math.max(0, -npv) / satuan : 0, kumulatif };
  }

  // Hemat BESS di tahun ke-y umur baterai: sebanding kapasitas yang tersisa
  // (SoH di tengah tahun itu) dan naik mengikuti harga listrik.
  const pudar = (fdTahun, umurKe) => sohDari(fdTahun * (umurKe - 0.5));
  const hargaUnit = (a, kwh, tahunKe) => kwh * a.hargaBESS * (a.tetap + (1 - a.tetap) * Math.pow(1 - a.turun, tahunKe));

  // Lima penilaian investasi dari hasil satu tahun simulasi.
  // h = { hematPV, hematBESS, fdTahun }, ukuran = { kwp, kwh }.
  function ekonomi(h, ukuran, e) {
    const a = asumsi(e), Cpv = ukuran.kwp * a.hargaPV, Cb = ukuran.kwh * a.hargaBESS;
    const umurSoH = Math.max(1, Math.round(umurDariFd(h.fdTahun, a.minSoH)));
    const arusPV = (N) => { const r = [null]; for (let y = 1; y <= N; y++) r.push({ masuk: h.hematPV * Math.pow(1 - a.degPV, y - 1) * Math.pow(1 + a.inf, y - 1), keluar: a.omPV * Cpv }); return r; };
    const arusBESS = (L) => { const r = [null]; for (let y = 1; y <= L; y++) r.push({ masuk: h.hematBESS * pudar(h.fdTahun, y) * Math.pow(1 + a.inf, y - 1), keluar: 0 }); return r; };
    const proyek = (L) => {
      const N = a.umurPV, r = arusPV(N), unit = [];
      for (let mulai = 0; mulai < N; mulai += L) {
        const biaya = hargaUnit(a, ukuran.kwh, mulai);
        unit.push({ mulai, akhir: Math.min(N, mulai + L), biaya });
        if (mulai > 0) r[mulai].keluar += biaya;
        for (let y = mulai + 1; y <= Math.min(N, mulai + L); y++) r[y].masuk += h.hematBESS * pudar(h.fdTahun, y - mulai) * Math.pow(1 + a.inf, y - 1);
      }
      return Object.assign(nilai(Cpv + Cb, r, a.d, ukuran.kwh), { unit });
    };
    return {
      asumsi: a, biayaPV: Cpv, biayaBESS: Cb, umurSoH, sohGaransi: sohDari(h.fdTahun * a.garansi), sohUmur: sohDari(h.fdTahun * umurSoH),
      pv: nilai(Cpv, arusPV(a.umurPV), a.d, ukuran.kwp),
      bessGaransi: nilai(Cb, arusBESS(a.garansi), a.d, ukuran.kwh),
      bessSoH: nilai(Cb, arusBESS(umurSoH), a.d, ukuran.kwh),
      proyekGaransi: proyek(a.garansi),
      proyekSoH: proyek(umurSoH)
    };
  }

  // Satu putaran lengkap: simulasi + penuaan + ekonomi.
  function analisis(p, setelan, e, opsi) {
    const sim = simulasi(p, setelan, opsi);
    const tua = penuaan(sim.soc, sim.dt, sim.setelan.bess.suhu, 0);
    const kwp = num(setelan.kwp, 0) * (sim.setelan.pakaiPV ? 1 : 0);
    const eko = ekonomi({ hematPV: sim.hematPV, hematBESS: sim.hematBESS, fdTahun: tua.fdTahun }, { kwp, kwh: sim.setelan.bess.kwh }, e);
    return { sim, tua, eko };
  }

  // Simulasi multi-tahun: kapasitas menyusut tiap tahun, lalu tahun
  // berikutnya disimulasikan ulang dengan baterai yang lebih kecil.
  function multiTahun(p, setelan, e, maks = 30) {
    const a = asumsi(e), baris = [];
    const s0 = lengkapi(setelan), Cb = s0.bess.kwh * a.hargaBESS;
    let fd = 0, kum = -Cb, balik = null;
    for (let y = 1; y <= maks; y++) {
      const soh = sohDari(fd);
      if (soh <= a.minSoH) break;
      const sim = simulasi(p, Object.assign({}, setelan, { bess: Object.assign({}, setelan.bess, { soh }) }), { deret: false });
      const tua = penuaan(sim.soc, sim.dt, sim.setelan.bess.suhu, fd);
      const hemat = sim.hematBESS * Math.pow(1 + a.inf, y - 1), kini = hemat / Math.pow(1 + a.d, y), sebelum = kum;
      kum += kini; fd += tua.fdTahun;
      if (balik == null && sebelum < 0 && kum >= 0) balik = y - 1 + (-sebelum) / (kum - sebelum);
      baris.push({ tahun: y, kalender: a.tahun + y - 1, sohAwal: soh, sohAkhir: sohDari(fd), kapasitas: s0.bess.kwh * soh, hemat, hematKini: kini, npv: kum });
    }
    return { baris, umur: baris.length, npv: kum, balikModal: balik, biaya: Cb };
  }

  /* ───────────── 7. Optimasi ───────────── */

  // Cari porsi isi malam per musim yang memaksimalkan NPV baterai (umur
  // garansi). musim = daftar kelompok bulan, mis. [[10,11,0,1,2],[3..9]].
  function optimasiIsiMalam(p, setelan, e, musim, langkah = 10) {
    const nilaiDari = (isi) => { const s = Object.assign({}, setelan, { kontrol: Object.assign({}, setelan.kontrol, { isiMalam: isi }) }); const r = analisis(p, s, e, { deret: false }); return r.eko.bessGaransi.npv; };
    const kini = lengkapi(setelan).kontrol.isi.map((v) => Math.round(v * 100));
    let isi = kini.slice(), terbaik = nilaiDari(isi), evaluasi = 1;
    const awal = terbaik;
    for (let putar = 0; putar < 2; putar++) {
      let berubah = false;
      for (const g of musim) {
        let pilih = isi[g[0]];
        for (let v = 0; v <= 100; v += langkah) {
          if (v === isi[g[0]]) continue;
          const coba = isi.slice(); g.forEach((m) => { coba[m] = v; });
          const nv = nilaiDari(coba); evaluasi++;
          if (nv > terbaik + 1e-9) { terbaik = nv; pilih = v; }
        }
        if (pilih !== isi[g[0]]) { g.forEach((m) => { isi[m] = pilih; }); berubah = true; }
      }
      if (!berubah) break;
    }
    return { isiMalam: isi, perMusim: musim.map((g) => isi[g[0]]), npv: terbaik, npvAwal: awal, evaluasi };
  }

  const deretUkuran = (lo, hi, langkah) => { const o = []; const n = Math.max(0, Math.round((hi - lo) / langkah + 1e-9)); for (let i = 0; i <= n; i++) o.push(Math.round((lo + i * langkah) * 1000) / 1000); return o; };
  const langkahRapi = (rentang, maksTitik, dasar) => { let l = dasar; const pilihan = [1, 2, 2.5, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000]; let k = 0; while (rentang / l + 1 > maksTitik && k < pilihan.length) l = dasar * pilihan[k++]; return l; };

  // Penilai ukuran: daftar titik (kwp, kwh) yang perlu disimulasikan satu
  // per satu (supaya antarmuka bisa menampilkan progres), lalu hasil().
  //   cari = { mode: 'keduanya' | 'pv' | 'bess', pvLo, pvHi, bessLo, bessHi, rasioDaya }
  // Profil PV dianggap milik ukuran setelan.kwp; ukuran lain diskalakan.
  function penilaiUkuran(p, setelan, e, cari) {
    const a = asumsi(e), kwp0 = Math.max(1e-9, num(setelan.kwp, 1)), b0 = lengkapi(setelan).bess;
    const rasio = Math.max(0.05, num(cari.rasioDaya, 0.5));
    const lPV = langkahRapi(Math.max(0, cari.pvHi - cari.pvLo), 21, Math.max(0.1, num(cari.langkahPV, 0.25)));
    const lB = langkahRapi(Math.max(0, cari.bessHi - cari.bessLo), 21, Math.max(0.1, num(cari.langkahBESS, 0.5)));
    const pvs = cari.mode === 'bess' ? [kwp0] : deretUkuran(cari.pvLo, cari.pvHi, lPV);
    const bs = cari.mode === 'pv' ? [b0.kwh] : deretUkuran(cari.bessLo, cari.bessHi, lB);
    const titik = []; pvs.forEach((kwp) => bs.forEach((kwh) => titik.push({ kwp, kwh })));
    const cache = new Map(), kunci = (t) => t.kwp + '|' + t.kwh;
    const hitung = (i) => {
      const t = titik[i]; if (cache.has(kunci(t))) return cache.get(kunci(t));
      const kw = cari.mode === 'pv' ? b0.kw : t.kwh * rasio;
      const s = Object.assign({}, setelan, { kwp: t.kwp, skalaPV: t.kwp / kwp0, bess: Object.assign({}, setelan.bess, { kwh: t.kwh, kw }) });
      const sim = simulasi(p, s, { deret: false }), tua = penuaan(sim.soc, sim.dt, sim.setelan.bess.suhu, 0);
      const r = { kwp: t.kwp, kwh: t.kwh, kw, hematPV: sim.hematPV, hematBESS: sim.hematBESS, fdTahun: tua.fdTahun };
      cache.set(kunci(t), r); return r;
    };
    // Rangkai unit baterai sepanjang umur PV untuk satu ukuran PV.
    const rangkai = (kwp, skenario) => {
      const N = a.umurPV, kandidat = bs.map((kwh) => cache.get(kwp + '|' + kwh)).filter(Boolean), unit = [];
      let total = 0;
      for (let mulai = 0; mulai < N;) {
        let pilih = null;
        for (const c of kandidat) {
          const umurPenuh = skenario === 'garansi' ? a.garansi : Math.max(1, Math.round(umurDariFd(c.fdTahun, a.minSoH)));
          const L = Math.min(umurPenuh, N - mulai), biaya = hargaUnit(a, c.kwh, mulai);
          let hemat = 0, hematTahun1 = 0;
          for (let y = 1; y <= L; y++) { const v = c.hematBESS * pudar(c.fdTahun, y) * Math.pow(1 + a.inf, mulai + y - 1); if (y === 1) hematTahun1 = v; hemat += v / Math.pow(1 + a.d, y); }
          const npvLokal = hemat - biaya;
          if (!pilih || npvLokal > pilih.npvLokal) pilih = { mulai, akhir: mulai + L, umur: L, umurPenuh, kwh: c.kwh, kw: c.kw, biaya, hargaPerKwh: c.kwh ? biaya / c.kwh : 0, hematTahun1, npvLokal, npv: npvLokal / Math.pow(1 + a.d, mulai), aroi: biaya > 0 ? npvLokal / biaya / L : 0, sohAkhir: sohDari(c.fdTahun * L) };
        }
        if (!pilih) break;
        unit.push(pilih); total += pilih.npv; mulai = pilih.akhir;
      }
      return { unit, npvBESS: total };
    };
    const hasil = () => {
      for (let i = 0; i < titik.length; i++) hitung(i);
      const npvPV = (kwp) => { const c = cache.get(kwp + '|' + bs[0]); const C = kwp * a.hargaPV; const r = [null]; for (let y = 1; y <= a.umurPV; y++) r.push({ masuk: c.hematPV * Math.pow(1 - a.degPV, y - 1) * Math.pow(1 + a.inf, y - 1), keluar: a.omPV * C }); return nilai(C, r, a.d, kwp); };
      const skenario = {};
      for (const sk of ['garansi', 'soh']) {
        let best = null;
        for (const kwp of pvs) {
          const pv = npvPV(kwp), rk = rangkai(kwp, sk), total = pv.npv + rk.npvBESS;
          const biaya = pv.biaya + rk.unit.reduce((s, u) => s + u.biaya / Math.pow(1 + a.d, u.mulai), 0);
          if (!best || total > best.npv) best = { kwp, pv, unit: rk.unit, npvBESS: rk.npvBESS, npv: total, aroi: biaya > 0 ? total / biaya / a.umurPV : 0 };
        }
        skenario[sk] = best;
      }
      return { asumsi: a, mode: cari.mode, langkahPV: lPV, langkahBESS: lB, jumlahSimulasi: titik.length, pvs, bs, garansi: skenario.garansi, soh: skenario.soh };
    };
    return { titik, hitung, hasil };
  }

  return {
    HARI_BULAN, NAMA_BULAN, BENTUK, XU, KWH_PER_KM, PR_CERAH,
    num, clamp, acak, bulanDari, langkahPerHari, kWhDari, dalamJendela,
    perkiraanKwhRumah, buatBeban, posisiMatahari, iradiasiCerah, buatPV, rencanaEV, buatEV,
    bacaCSV, tebakKolom, tebakResolusi, profilDariTabel, resample,
    lengkapi, simulasi, rainflow, stresDoD, stresSoC, stresSuhu, sohDari, fdUntukSoH, penuaan, umurDariFd,
    asumsi, nilai, ekonomi, analisis, multiTahun, optimasiIsiMalam, penilaiUkuran
  };
});
