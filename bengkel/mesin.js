/* Bengkel Listrik Electra — mesin simulasi.
 *
 * Mesin ini tidak mencocokkan kabel dengan kunci jawaban. Ia menghitung
 * tegangan dan arus di setiap titik rangkaian (analisis nodal fasor 50 Hz),
 * lalu komponen bereaksi seperti aslinya: kumparan kontaktor menarik di atas
 * ~80% tegangan nominal, MCB trip karena arus hubung singkat, relai beban
 * lebih memanas, motor berputar sesuai urutan fasa yang diterima belitannya.
 *
 * Akibatnya rangkaian yang benar dengan susunan lain tetap lulus, dan
 * rangkaian yang salah gagal karena perilakunya, persis seperti di panel.
 *
 * Nilai komponen memakai angka khas lembar data (contoh), untuk belajar saja:
 * bukan untuk desain instalasi, setelan proteksi, atau komisioning nyata.
 *
 * Dipakai oleh bengkel.html (peramban) dan tests/bengkel-mesin.test.mjs (Node).
 */
(function (root) {
  'use strict';

  /* ---------- Bilangan kompleks [re, im] ---------- */
  const cadd = (a, b) => [a[0] + b[0], a[1] + b[1]];
  const csub = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const cmul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
  const cdiv = (a, b) => { const d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; };
  const cabs = (a) => Math.hypot(a[0], a[1]);
  const polar = (m, deg) => [m * Math.cos(deg * Math.PI / 180), m * Math.sin(deg * Math.PI / 180)];
  const NOL = [0, 0];
  const A = polar(1, 120), A2 = polar(1, 240);

  const VF = 230;                 // tegangan fasa-netral nominal (V)
  const SUDUT = { L1: 0, L2: -120, L3: 120, L: 0 };
  const R_KUTUB = 0.004;          // resistansi satu kutub MCB / relai beban lebih (ohm)
  const MAGNET = { B: 4, C: 7, D: 14 }; // ambang trip seketika × In (titik tengah kurva, contoh)

  /* ---------- Pustaka komponen ----------
     t: terminal [nama, x, y, jenis]  jenis: d=daya, k=kendali, n=netral, pe=pembumian
     Elemen yang dihasilkan elemen():
       ['S', a, b]            sambungan nol ohm (kontak tertutup, rel)
       ['Z', a, b, z, kunci]  impedans kompleks; kunci → arusnya dicatat
       ['V', a, v]            titik bertegangan tetap (sumber)
     Terminal berawalan "_" adalah simpul dalam yang tidak digambar. */
  const T = (nama, x, y, jenis) => ({ nama, x, y, jenis: jenis || 'k' });

  function zKumparan(o) { return o.ohm ? [600, 0] : polar(6600, 72); }   // ±8 VA saat menahan
  function belitanZ(p, st, o) {
    if (o.ohm) return [2.6, 0];
    const In = +(p.prop.in || 11);
    const yRun = polar((In / Math.sqrt(3)) / 400, -32);         // belitan Δ 400 V
    const yLr = polar(6 * cabs(yRun), -70);                       // rotor terkunci ±6 × In
    const s = Math.min(1, Math.abs(st.putar || 0));
    const f = Math.pow(s, 6);
    const y = cadd(cmul([1 - f, 0], yLr), cmul([f, 0], yRun));
    return cdiv([1, 0], y);
  }

  const TIPE = {
    pln3: {
      nama: 'Sumber PLN 3 fasa', w: 200, h: 60,
      t: [T('L1', 30, 60, 'd'), T('L2', 65, 60, 'd'), T('L3', 100, 60, 'd'), T('N', 135, 60, 'n'), T('PE', 170, 60, 'pe')],
      spek: () => '3 fasa 4 kawat + PE, 230/400 V, 50 Hz',
      elemen(p, st, o) {
        if (o.ohm) return ['L1', 'L2', 'L3'].map((f) => ['Z', f, 'N', [0.05, 0]]).concat([['S', 'N', 'PE']]);
        const e = [['V', 'N', NOL], ['V', 'PE', NOL]];
        if (!st.padam) ['L1', 'L2', 'L3'].forEach((f) => { if (st.hilang !== f) e.push(['V', f, polar(VF, SUDUT[f])]); });
        return e;
      }
    },
    pln1: {
      nama: 'Sumber PLN 1 fasa', w: 120, h: 60,
      t: [T('L', 30, 60, 'd'), T('N', 60, 60, 'n'), T('PE', 90, 60, 'pe')],
      spek: () => '1 fasa, 230 V, 50 Hz',
      elemen(p, st, o) {
        if (o.ohm) return [['Z', 'L', 'N', [0.05, 0]], ['S', 'N', 'PE']];
        const e = [['V', 'N', NOL], ['V', 'PE', NOL]];
        if (!st.padam) e.push(['V', 'L', polar(VF, 0)]);
        return e;
      }
    },
    genset: {
      nama: 'Genset 3 fasa', w: 200, h: 70, kendali: 'genset',
      t: [T('L1', 30, 70, 'd'), T('L2', 65, 70, 'd'), T('L3', 100, 70, 'd'), T('N', 135, 70, 'n')],
      spek: (p) => `Genset 3 fasa ${p.prop.kva || 30} kVA, 230/400 V`,
      elemen(p, st, o) {
        if (o.ohm) return ['L1', 'L2', 'L3'].map((f) => ['Z', f, 'N', [0.08, 0]]);
        const e = [['V', 'N', NOL]];
        // Genset tidak sinkron dengan PLN: selisih sudut 17°. Menyambung keduanya
        // bersamaan menghasilkan arus besar, persis seperti paralel tanpa sinkronisasi.
        if (st.jalan) ['L1', 'L2', 'L3'].forEach((f) => e.push(['V', f, polar(VF, SUDUT[f] + 17)]));
        return e;
      }
    },
    mcb1: {
      nama: 'MCB 1 kutub', w: 40, h: 110, kendali: 'tuas',
      t: [T('1', 20, 0, 'd'), T('2', 20, 110, 'd')],
      spek: (p) => `MCB 1 kutub ${p.prop.rating || 6} A kurva ${p.prop.kurva || 'C'}, 6 kA`,
      elemen: (p, st) => (st.on ? [['Z', '1', '2', [R_KUTUB, 0], 'p1']] : [])
    },
    mcb3: {
      nama: 'MCB 3 kutub', w: 90, h: 110, kendali: 'tuas',
      t: [T('1', 20, 0, 'd'), T('3', 45, 0, 'd'), T('5', 70, 0, 'd'), T('2', 20, 110, 'd'), T('4', 45, 110, 'd'), T('6', 70, 110, 'd')],
      spek: (p) => `MCB 3 kutub ${p.prop.rating || 16} A kurva ${p.prop.kurva || 'C'}, 6 kA`,
      elemen: (p, st) => (st.on ? [['Z', '1', '2', [R_KUTUB, 0], 'p1'], ['Z', '3', '4', [R_KUTUB, 0], 'p2'], ['Z', '5', '6', [R_KUTUB, 0], 'p3']] : [])
    },
    kontaktor: {
      nama: 'Kontaktor', w: 175, h: 130,
      t: [T('A1', 15, 0), T('1', 45, 0, 'd'), T('3', 70, 0, 'd'), T('5', 95, 0, 'd'), T('13', 120, 0), T('21', 140, 0), T('43', 160, 0),
          T('A2', 15, 130), T('2', 45, 130, 'd'), T('4', 70, 130, 'd'), T('6', 95, 130, 'd'), T('14', 120, 130), T('22', 140, 130), T('44', 160, 130)],
      spek: () => 'Kontaktor 3 kutub AC-3, kumparan 230 V AC, bantu 13-14 NO, 21-22 NC, 43-44 NO',
      elemen(p, st, o) {
        const e = [];
        if (!st.terbakar) e.push(['Z', 'A1', 'A2', zKumparan(o), 'kumparan']);
        const tarik = (st.tarik || st.lengket) && !o.ohm;
        if (tarik) e.push(['S', '1', '2'], ['S', '3', '4'], ['S', '5', '6'], ['S', '13', '14'], ['S', '43', '44']);
        else e.push(['S', '21', '22']);
        return e;
      }
    },
    ol: {
      nama: 'Relai beban lebih (TOR)', w: 140, h: 100, kendali: 'reset',
      t: [T('1', 20, 0, 'd'), T('3', 45, 0, 'd'), T('5', 70, 0, 'd'), T('95', 100, 0), T('97', 122, 0),
          T('2', 20, 100, 'd'), T('4', 45, 100, 'd'), T('6', 70, 100, 'd'), T('96', 100, 100), T('98', 122, 100)],
      spek: (p) => `Relai beban lebih termal kelas 10, setelan ${p.prop.ir} A, peka kehilangan fasa`,
      elemen(p, st) {
        const e = [['Z', '1', '2', [R_KUTUB, 0], 'p1'], ['Z', '3', '4', [R_KUTUB, 0], 'p2'], ['Z', '5', '6', [R_KUTUB, 0], 'p3']];
        e.push(st.trip ? ['S', '97', '98'] : ['S', '95', '96']);
        return e;
      }
    },
    motor3: {
      nama: 'Motor induksi 3 fasa', w: 120, h: 100, motor: true,
      t: [T('U', 30, 0, 'd'), T('V', 60, 0, 'd'), T('W', 90, 0, 'd'), T('PE', 60, 100, 'pe')],
      spek: (p) => `Motor induksi 3 fasa ${p.prop.kw || 5.5} kW, 400 V Δ, In ${p.prop.in || 11} A (contoh)`,
      // Kotak terminal sudah dijembatani segitiga di pabrik: belitan U–V, V–W, W–U.
      belitan: [['U', 'V'], ['V', 'W'], ['W', 'U']],
      elemen(p, st, o) { const z = belitanZ(p, st, o); return [['Z', 'U', 'V', z, 'wa'], ['Z', 'V', 'W', z, 'wb'], ['Z', 'W', 'U', z, 'wc']]; }
    },
    motor6: {
      nama: 'Motor induksi 3 fasa (6 terminal)', w: 160, h: 110, motor: true,
      t: [T('U1', 25, 0, 'd'), T('V1', 60, 0, 'd'), T('W1', 95, 0, 'd'), T('W2', 25, 110, 'd'), T('U2', 60, 110, 'd'), T('V2', 95, 110, 'd'), T('PE', 145, 55, 'pe')],
      spek: (p) => `Motor induksi 3 fasa ${p.prop.kw || 5.5} kW, 400 V Δ / 690 V Y, In Δ ${p.prop.in || 11} A, 6 terminal (contoh)`,
      belitan: [['U1', 'U2'], ['V1', 'V2'], ['W1', 'W2']],
      elemen(p, st, o) { const z = belitanZ(p, st, o); return [['Z', 'U1', 'U2', z, 'wa'], ['Z', 'V1', 'V2', z, 'wb'], ['Z', 'W1', 'W2', z, 'wc']]; }
    },
    tombolNO: {
      nama: 'Tombol tekan NO (START)', w: 50, h: 70, kendali: 'tekan', warna: 'hijau',
      t: [T('13', 25, 0), T('14', 25, 70)], spek: () => 'Tombol tekan hijau 22 mm, 1 NO',
      elemen: (p, st) => (st.tekan ? [['S', '13', '14']] : [])
    },
    tombolNC: {
      nama: 'Tombol tekan NC (STOP)', w: 50, h: 70, kendali: 'tekan', warna: 'merah',
      t: [T('11', 25, 0), T('12', 25, 70)], spek: () => 'Tombol tekan merah 22 mm, 1 NC',
      elemen: (p, st) => (st.tekan ? [] : [['S', '11', '12']])
    },
    tombol2: {
      nama: 'Tombol tekan NO+NC', w: 70, h: 70, kendali: 'tekan', warna: 'hitam',
      t: [T('13', 15, 0), T('14', 15, 70), T('21', 55, 0), T('22', 55, 70)], spek: () => 'Tombol tekan hitam 22 mm, 1 NO + 1 NC',
      // NC menutup sedikit terlambat saat dilepas (kontak tumpang): kontaktor sempat jatuh dulu.
      elemen: (p, st) => (st.tekan ? [['S', '13', '14']] : (st.tunda > 0 ? [] : [['S', '21', '22']]))
    },
    darurat: {
      nama: 'Tombol henti darurat', w: 60, h: 70, kendali: 'kunci', warna: 'merah',
      t: [T('11', 30, 0), T('12', 30, 70)], spek: () => 'Tombol jamur merah, terkunci saat ditekan, putar untuk melepas, 1 NC',
      elemen: (p, st) => (st.tekan ? [] : [['S', '11', '12']])
    },
    saklar: {
      nama: 'Saklar tunggal', w: 50, h: 70, kendali: 'tuas',
      t: [T('1', 25, 0), T('2', 25, 70)], spek: () => 'Saklar tunggal 10 A 250 V',
      elemen: (p, st) => (st.on ? [['S', '1', '2']] : [])
    },
    tukar: {
      nama: 'Saklar tukar', w: 70, h: 70, kendali: 'tuas',
      t: [T('C', 35, 0), T('1', 15, 70), T('2', 55, 70)], spek: () => 'Saklar tukar (hotel) 10 A 250 V',
      elemen: (p, st) => (st.on ? [['S', 'C', '2']] : [['S', 'C', '1']])
    },
    lampu: {
      nama: 'Lampu', w: 60, h: 90, beban: true,
      t: [T('X1', 14, 90), T('X2', 46, 90)], spek: () => 'Lampu 60 W 230 V',
      elemen: (p, st, o) => (st.putus ? [] : [['Z', 'X1', 'X2', [o.ohm ? 70 : 882, 0], 'i']])
    },
    pilot: {
      nama: 'Lampu indikator', w: 46, h: 60, beban: true,
      t: [T('X1', 23, 0), T('X2', 23, 60)], spek: (p) => `Lampu indikator LED ${p.prop.warna || 'hijau'} 22 mm, 230 V AC`,
      elemen: (p, st, o) => (st.putus ? [] : [['Z', 'X1', 'X2', [o.ohm ? 30000 : 26450, 0], 'i']])
    },
    timer: {
      nama: 'Timer tunda-hidup', w: 90, h: 100, kendali: 'setel',
      t: [T('A1', 15, 0), T('15', 60, 0), T('A2', 15, 100), T('16', 48, 100), T('18', 75, 100)],
      spek: (p) => `Relai timer tunda-hidup (on-delay) 230 V AC, disetel ${p.prop.t} s, kontak 15-16 NC / 15-18 NO`,
      elemen(p, st, o) {
        const e = [['Z', 'A1', 'A2', [o.ohm ? 20000 : 26450, 0], 'kumparan']];
        e.push(st.habis && !o.ohm ? ['S', '15', '18'] : ['S', '15', '16']);
        return e;
      }
    },
    timerOff: {
      nama: 'Timer tunda-mati', w: 90, h: 100, kendali: 'setel',
      t: [T('A1', 15, 0), T('15', 60, 0), T('A2', 15, 100), T('16', 48, 100), T('18', 75, 100)],
      spek: (p) => `Relai timer tunda-mati (off-delay, model sederhana) 230 V AC, disetel ${p.prop.t} s`,
      elemen(p, st, o) {
        const e = [['Z', 'A1', 'A2', [o.ohm ? 20000 : 26450, 0], 'kumparan']];
        e.push(st.aktif && !o.ohm ? ['S', '15', '18'] : ['S', '15', '16']);
        return e;
      }
    },
    selektor2: {
      nama: 'Saklar pilih 2 posisi', w: 70, h: 70, kendali: 'posisi', posisi: ['0', '1'],
      t: [T('13', 15, 0), T('14', 15, 70), T('21', 55, 0), T('22', 55, 70)], spek: () => 'Saklar pilih 0–1, 1 NO + 1 NC',
      elemen: (p, st) => (st.pos === 1 ? [['S', '13', '14']] : [['S', '21', '22']])
    },
    selektor3: {
      nama: 'Saklar pilih 3 posisi', w: 70, h: 70, kendali: 'posisi', posisi: ['I', '0', 'II'],
      t: [T('13', 15, 0), T('14', 15, 70), T('23', 55, 0), T('24', 55, 70)], spek: () => 'Saklar pilih I–0–II, 2 NO',
      elemen: (p, st) => (st.pos === 0 ? [['S', '13', '14']] : st.pos === 2 ? [['S', '23', '24']] : [])
    },
    rpf: {
      nama: 'Relai pengaman fasa', w: 120, h: 90,
      t: [T('L1', 20, 0, 'd'), T('L2', 45, 0, 'd'), T('L3', 70, 0, 'd'), T('12', 40, 90), T('11', 65, 90), T('14', 90, 90)],
      spek: () => 'Relai pengaman fasa 400 V: kehilangan fasa, urutan fasa, tegangan kurang; kontak 11-12 NC / 11-14 NO',
      elemen(p, st, o) {
        const r = [o.ohm ? 100000 : 100000, 0];
        const e = [['Z', 'L1', '_s', r], ['Z', 'L2', '_s', r], ['Z', 'L3', '_s', r]];
        e.push(st.sehat && !o.ohm ? ['S', '11', '14'] : ['S', '11', '12']);
        return e;
      }
    },
    pelampung: {
      nama: 'Saklar pelampung tandon', w: 90, h: 120, tangki: true,
      t: [T('C', 30, 120), T('NC', 60, 120)],
      spek: () => 'Saklar pelampung 10 A 250 V: kontak C–NC tertutup saat air rendah, terbuka saat penuh',
      elemen: (p, st) => (st.tutup ? [['S', 'C', 'NC']] : [])
    },
    rel: {
      nama: 'Rel terminal', w: 170, h: 30,
      t: [1, 2, 3, 4, 5, 6].map((i) => T(String(i), 15 + 28 * (i - 1), 30)),
      spek: (p) => `Rel terminal ${p.prop.jenis || 'N'}, 6 lubang`,
      elemen: () => [['S', '1', '2'], ['S', '2', '3'], ['S', '3', '4'], ['S', '4', '5'], ['S', '5', '6']]
    }
  };
  // Terminal rel ikut jenis relnya (N biru, PE hijau-kuning) untuk warna kabel.
  const jenisTerminal = (p, t) => (p.tipe === 'rel' ? (p.prop.jenis === 'PE' ? 'pe' : 'n') : t.jenis);

  /* ---------- Pemecah rangkaian ---------- */
  class UF {
    constructor() { this.p = new Map(); }
    cari(x) { let p = this.p.get(x); if (p === undefined) { this.p.set(x, x); return x; } if (p === x) return x; const r = this.cari(p); this.p.set(x, r); return r; }
    gabung(a, b) { const ra = this.cari(a), rb = this.cari(b); if (ra !== rb) this.p.set(ra, rb); }
  }

  function selesaikan(elemen, kabel, opsi = {}) {
    const uf = new UF();
    kabel.forEach((w) => { if (!w.putus) uf.gabung(w.a, w.b); });
    elemen.forEach((e) => { if (e.k === 'S') uf.gabung(e.a, e.b); });
    (opsi.gabung || []).forEach(([a, b]) => uf.gabung(a, b));
    const tetap = new Map();
    const pendek = [];
    elemen.forEach((e) => {
      if (e.k !== 'V') return;
      const r = uf.cari(e.a);
      if (tetap.has(r)) { if (cabs(csub(tetap.get(r).v, e.v)) > 1) pendek.push([tetap.get(r).dari, e.dari]); }
      else tetap.set(r, { v: e.v, dari: e.dari });
    });
    Object.entries(opsi.tetap || {}).forEach(([t, v]) => tetap.set(uf.cari(t), { v }));
    if (pendek.length) return { pendek, uf };
    // Simpul tak diketahui
    const idx = new Map(); let n = 0;
    const simpul = (t) => { const r = uf.cari(t); if (tetap.has(r)) return { tetap: tetap.get(r).v }; if (!idx.has(r)) idx.set(r, n++); return { i: idx.get(r) }; };
    const cabang = elemen.filter((e) => e.k === 'Z').map((e) => ({ e, p: simpul(e.a), q: simpul(e.b) }));
    Object.keys(opsi.injeksi || {}).forEach((t) => simpul(t));
    const Yr = [], Yi = [], Ir = new Float64Array(n), Ii = new Float64Array(n);
    for (let i = 0; i < n; i++) { Yr.push(new Float64Array(n)); Yi.push(new Float64Array(n)); Yr[i][i] = 1e-9; }
    cabang.forEach(({ e, p, q }) => {
      const y = cdiv([1, 0], e.z);
      const s = (a, b) => {
        if (a.i === undefined) return;
        Yr[a.i][a.i] += y[0]; Yi[a.i][a.i] += y[1];
        if (b.i !== undefined) { Yr[a.i][b.i] -= y[0]; Yi[a.i][b.i] -= y[1]; }
        else { const c = cmul(y, b.tetap); Ir[a.i] += c[0]; Ii[a.i] += c[1]; }
      };
      if (p.i !== undefined && p.i === q.i) return;
      s(p, q); s(q, p);
    });
    Object.entries(opsi.injeksi || {}).forEach(([t, c]) => { const s = simpul(t); if (s.i !== undefined) { Ir[s.i] += c[0]; Ii[s.i] += c[1]; } });
    // Eliminasi Gauss kompleks dengan pivot parsial
    for (let k = 0; k < n; k++) {
      let piv = k, best = Math.hypot(Yr[k][k], Yi[k][k]);
      for (let r = k + 1; r < n; r++) { const m = Math.hypot(Yr[r][k], Yi[r][k]); if (m > best) { best = m; piv = r; } }
      if (piv !== k) { [Yr[k], Yr[piv]] = [Yr[piv], Yr[k]]; [Yi[k], Yi[piv]] = [Yi[piv], Yi[k]]; [Ir[k], Ir[piv]] = [Ir[piv], Ir[k]]; [Ii[k], Ii[piv]] = [Ii[piv], Ii[k]]; }
      const d = [Yr[k][k], Yi[k][k]];
      for (let r = k + 1; r < n; r++) {
        if (Yr[r][k] === 0 && Yi[r][k] === 0) continue;
        const f = cdiv([Yr[r][k], Yi[r][k]], d);
        for (let c = k; c < n; c++) { const m = cmul(f, [Yr[k][c], Yi[k][c]]); Yr[r][c] -= m[0]; Yi[r][c] -= m[1]; }
        const m = cmul(f, [Ir[k], Ii[k]]); Ir[r] -= m[0]; Ii[r] -= m[1];
      }
    }
    const x = new Array(n);
    for (let k = n - 1; k >= 0; k--) {
      let s = [Ir[k], Ii[k]];
      for (let c = k + 1; c < n; c++) s = csub(s, cmul([Yr[k][c], Yi[k][c]], x[c]));
      x[k] = cdiv(s, [Yr[k][k], Yi[k][k]]);
    }
    const V = (t) => { const r = uf.cari(t); if (tetap.has(r)) return tetap.get(r).v; return idx.has(r) ? x[idx.get(r)] : NOL; };
    const I = {};
    cabang.forEach(({ e }) => { if (e.kunci) I[e.kunci] = cdiv(csub(V(e.a), V(e.b)), e.z); });
    return { V, I, uf };
  }

  /* ---------- Rangkaian & simulasi ---------- */
  const salin = (o) => JSON.parse(JSON.stringify(o));

  function keadaanAwal(p) {
    const t = TIPE[p.tipe] || {};
    const st = {};
    if (t.kendali === 'tuas') st.on = !!p.prop.on;
    if (t.kendali === 'posisi') st.pos = p.prop.pos != null ? +p.prop.pos : (t.posisi.length === 3 ? 1 : 0);
    if (t.motor) st.putar = 0;
    if (p.tipe === 'ol') st.panas = 0;
    if (p.tipe === 'mcb1' || p.tipe === 'mcb3') st.panas = 0;
    if (p.tipe === 'genset') st.jalan = !!p.prop.jalan;
    if (p.tipe === 'pelampung') { st.level = p.prop.level != null ? +p.prop.level : 15; st.tutup = st.level < 90; }
    if (t.awal) Object.assign(st, t.awal(p));
    return st;
  }

  class Simulasi {
    constructor(rangkaian) {
      this.r = rangkaian;
      this.st = {};
      rangkaian.parts.forEach((p) => { p.prop = p.prop || {}; this.st[p.id] = keadaanAwal(p); });
      this.t = 0;
      this.galat = null;
      this.pesan = [];
      this.pakaiAir = false;
      this.hasil = null;
      this._ingat = {};
    }
    bagian(id) { return this.r.parts.find((p) => p.id === id); }
    catat(teks, jenis) { if (this.pesan.slice(-6).some((m) => m.teks === teks && this.t - m.t < 5)) return; this.pesan.push({ t: this.t, teks, jenis: jenis || 'info' }); if (this.pesan.length > 60) this.pesan.shift(); }

    elemen(o = {}) {
      const e = [];
      this.r.parts.forEach((p) => {
        const tp = TIPE[p.tipe]; if (!tp) return;
        tp.elemen(p, this.st[p.id], o).forEach((x) => {
          // Simpul berawalan '@' bersama untuk semua komponen (mis. @BUMI: tanah).
          const g = (n) => (n[0] === '@' ? n : p.id + '.' + n);
          if (x[0] === 'S') e.push({ k: 'S', a: g(x[1]), b: g(x[2]) });
          else if (x[0] === 'Z') e.push({ k: 'Z', a: g(x[1]), b: g(x[2]), z: x[3], kunci: x[4] ? p.id + '.' + x[4] : null });
          else if (x[0] === 'V') e.push({ k: 'V', a: g(x[1]), v: x[2], dari: g(x[1]) });
        });
      });
      return e;
    }
    pecahkan(o) { return selesaikan(this.elemen(o), this.r.wires, o); }
    teg(a, b) { if (!this.hasil || !this.hasil.V) return 0; return cabs(csub(this.hasil.V(a), b ? this.hasil.V(b) : NOL)); }
    tegK(a, b) { return csub(this.hasil.V(a), this.hasil.V(b)); }

    // Kumparan, relai, lampu: keadaan diskret yang saling memengaruhi lewat kontak.
    perbaruiRelai(h) {
      let ubah = [];
      this.r.parts.forEach((p) => {
        const st = this.st[p.id], id = p.id;
        if (p.tipe === 'kontaktor' && !st.terbakar) {
          const v = this.teg(id + '.A1', id + '.A2');
          if (v > 1.3 * VF) { st.terbakar = true; st.tarik = false; ubah.push(id); this.catat(`Kumparan ${id} terbakar: menerima ${Math.round(v)} V, padahal kumparannya 230 V.`, 'galat'); return; }
          if (!st.tarik && v >= 0.8 * VF) { st.tarik = true; ubah.push(id); }
          else if (st.tarik && v < 0.55 * VF) { st.tarik = false; ubah.push(id); }
        } else if (p.tipe === 'timer' || p.tipe === 'timerOff') {
          const on = this.teg(id + '.A1', id + '.A2') >= 0.8 * VF;
          if (p.tipe === 'timerOff' && on && !st.aktif) { st.aktif = true; st.sisa = +p.prop.t; ubah.push(id); }
          if (on !== !!st.energi) { st.energi = on; if (p.tipe === 'timer' && !on && st.habis) { st.habis = false; ubah.push(id); } if (!on) st.jalan = 0; }
        } else if (p.tipe === 'rpf') {
          const v12 = this.tegK(id + '.L1', id + '.L2'), v23 = this.tegK(id + '.L2', id + '.L3'), v31 = this.tegK(id + '.L3', id + '.L1');
          const ok = [v12, v23, v31].every((v) => cabs(v) > 340 && cabs(v) < 460);
          // Urutan benar: V23 tertinggal 120° dari V12.
          const urut = ok && cabs(csub(cmul(v12, polar(1, -120)), v23)) < 0.3 * cabs(v12);
          const sehat = ok && urut;
          if (sehat !== !!st.sehat) { st.sehat = sehat; ubah.push(id); }
        } else if ((p.tipe === 'lampu' || p.tipe === 'pilot') && !st.putus) {
          const v = this.teg(id + '.X1', id + '.X2');
          if (v > 1.3 * VF) { st.putus = true; ubah.push(id); this.catat(`Lampu ${id} putus: menerima ${Math.round(v)} V.`, 'galat'); }
        }
      });
      return ubah;
    }

    langkah(dt) {
      if (this.galat) return;
      let h, iter = 0; const balik = {};
      for (;;) {
        h = this.pecahkan();
        if (h.pendek) {
          const ab = h.pendek[0];
          this.galat = { jenis: 'pendek', antara: ab, teks: `Hubung singkat langsung antara ${ab[0]} dan ${ab[1]} tanpa pengaman di jalurnya. Di panel nyata ini menimbulkan busur api dan merusak sumber.` };
          this.catat(this.galat.teks, 'galat');
          this.hasil = null; return;
        }
        this.hasil = h;
        const ubah = this.perbaruiRelai(h);
        if (!ubah.length) break;
        ubah.forEach((id) => { balik[id] = (balik[id] || 0) + 1; });
        if (++iter > 16) {
          Object.keys(balik).filter((id) => balik[id] > 3 && this.bagian(id).tipe === 'kontaktor').forEach((id) => {
            const st = this.st[id];
            if (!st.getar) this.catat(`Kontaktor ${id} bergetar (chattering): kumparannya memutus dirinya sendiri lewat kontaknya.`, 'galat');
            st.getar = true; st.tarik = false;
          });
          h = this.pecahkan(); this.hasil = h; break;
        }
      }
      if (iter <= 16) this.r.parts.forEach((p) => { if (this.st[p.id].getar && !balik[p.id]) this.st[p.id].getar = false; });
      h = this.waktuPengaman(h, dt);
      if (this.galat) return;
      this.waktu(h, dt);
      this.t += dt;
    }

    /* Pengaman berkurva waktu-arus (TIPE[...].trip): MCB, sekring, RCD, MCCB, relai.
       Tiap pengaman mengumpulkan kemajuan ∫dt / t(I). Langkah dipecah di saat
       pengaman pertama mencapai 1, rangkaian dihitung ulang, lalu waktu sisa
       dilanjutkan. Pengaman lain yang mencapai 1 dalam JENDELA detik sesudahnya
       ikut trip: selisih sekecil itu tidak dapat dibedakan (waktu buka kontak),
       sehingga dua pengaman seketika yang bertingkat sama-sama trip. */
    waktuPengaman(h, dt) {
      const daftarP = this.r.parts.filter((p) => TIPE[p.tipe] && TIPE[p.tipe].trip);
      const daftarT = this.r.parts.filter((p) => TIPE[p.tipe] && TIPE[p.tipe].tick);
      if (!daftarP.length && !daftarT.length) return h;
      const JENDELA = 0.015;
      let sisa = dt, putaran = 0;
      while (sisa > 1e-9 && h && h.V && putaran++ < 10) {
        const calon = [];
        daftarP.forEach((p) => {
          const st = this.st[p.id], tp = TIPE[p.tipe];
          if (!tp.aktif(st)) { st.arus = 0; st.prog = Math.max(0, (st.prog || 0) - sisa / (tp.dingin || 30)); return; }
          const r = tp.trip(p, st, h, this);
          st.arus = r.arus || 0;
          if (r.t > 0 && isFinite(r.t)) calon.push({ p, st, r, sisaT: (1 - (st.prog || 0)) * r.t });
          else st.prog = Math.max(0, (st.prog || 0) - sisa / (tp.dingin || 30));
        });
        const min = calon.length ? Math.min(...calon.map((c) => c.sisaT)) : Infinity;
        // Komponen berwaktu (kabel, alat uji, sumber) mengikuti tiap potongan waktu.
        const potong = Math.min(sisa, Math.max(0, min));
        daftarT.forEach((p) => TIPE[p.tipe].tick(p, this.st[p.id], h, potong, this));
        if (this.galat) return h;
        if (min > sisa) { calon.forEach((c) => { c.st.prog = (c.st.prog || 0) + sisa / c.r.t; }); break; }
        const tTrip = this.t + (dt - sisa) + Math.max(0, min);
        calon.forEach((c) => {
          if (c.sisaT <= min + JENDELA) {
            const tp = TIPE[c.p.tipe];
            c.st.prog = 0; c.st.trip = true; c.st.tTrip = tTrip; c.st.arusTrip = c.r.arus; c.st.sebab = c.r.sebab;
            if (tp.saatTrip) tp.saatTrip(c.p, c.st, this); else c.st.on = false;
            this.catat(tp.pesanTrip ? tp.pesanTrip(c.p, c.r, this) : `${c.p.id} trip (${c.r.sebab}).`, 'peringatan');
          } else c.st.prog = (c.st.prog || 0) + Math.max(0, min) / c.r.t;
        });
        sisa -= Math.max(0, min);
        h = this.pecahkan();
        if (h.pendek) break;
        this.hasil = h;
        this.perbaruiRelai(h);
      }
      return h;
    }

    waktu(h, dt) {
      const trip = [];
      this.r.parts.forEach((p) => {
        const st = this.st[p.id], id = p.id, pr = p.prop;
        if ((p.tipe === 'mcb1' || p.tipe === 'mcb3') && st.on) {
          const In = +(pr.rating || (p.tipe === 'mcb3' ? 16 : 6));
          const arus = ['p1', 'p2', 'p3'].map((k) => h.I[id + '.' + k]).filter(Boolean).map(cabs);
          const maks = Math.max(0, ...arus);
          st.arus = maks;
          if (maks > (MAGNET[pr.kurva || 'C'] || 7) * In) trip.push({ id, In, sebab: 'magnet', arus: maks });
          st.panas += (((maks / In) ** 2) - st.panas) * dt / 120;
          if (st.panas >= 1.25) trip.push({ id, In, sebab: 'termal', arus: maks });
        } else if (p.tipe === 'mcb1' || p.tipe === 'mcb3') { st.arus = 0; st.panas = Math.max(0, st.panas - st.panas * dt / 120); }
        if (p.tipe === 'ol') {
          const arus = ['p1', 'p2', 'p3'].map((k) => cabs(h.I[id + '.' + k] || NOL));
          const ir = +pr.ir || 1;
          const maks = Math.max(...arus), min = Math.min(...arus);
          let beban = (maks / ir) ** 2;
          if (maks > 0.5 * ir && min < 0.15 * maks) beban *= 1.5;   // peka kehilangan fasa
          st.arus = maks;
          st.panas += (beban - st.panas) * dt / 164;
          if (!st.trip && st.panas >= 1.25) { st.trip = true; this.catat(`Relai beban lebih ${id} trip: arus ${maks.toFixed(1)} A melebihi setelan ${ir} A terlalu lama.`, 'peringatan'); }
        }
        if (st.tunda > 0) st.tunda -= dt;
        if (p.tipe === 'timer' && st.energi && !st.habis) { st.jalan = (st.jalan || 0) + dt; if (st.jalan >= +pr.t) st.habis = true; }
        if (p.tipe === 'timerOff' && st.aktif && !st.energi) { st.sisa -= dt; if (st.sisa <= 0) st.aktif = false; }
        if (TIPE[p.tipe] && TIPE[p.tipe].motor) this.motor(p, st, h, dt);
        if (p.tipe === 'pelampung') {
          const pompa = this.r.parts.some((m) => TIPE[m.tipe] && TIPE[m.tipe].motor && m.prop.pompa && this.st[m.id].jalan);
          st.level = Math.max(0, Math.min(100, st.level + (pompa ? 6 : 0) * dt - (this.pakaiAir ? 3 : 0) * dt));
          if (st.level <= 25) st.tutup = true;
          if (st.level >= 90) st.tutup = false;
        }
      });
      if (trip.length) {
        // Diskriminasi sederhana: hanya pengaman dengan rating terkecil yang trip.
        trip.sort((a, b) => a.In - b.In);
        const t0 = trip[0], st = this.st[t0.id];
        st.on = false; st.trip = true; st.panas = 0;
        this.catat(t0.sebab === 'magnet'
          ? `${t0.id} trip seketika: arus ${t0.arus >= 1000 ? (t0.arus / 1000).toFixed(1) + ' kA' : Math.round(t0.arus) + ' A'} (hubung singkat atau arus start terlalu besar untuk kurvanya).`
          : `${t0.id} trip termal: beban lebih ${t0.arus.toFixed(1)} A pada MCB ${t0.In} A.`, 'peringatan');
      }
    }

    motor(p, st, h, dt) {
      const tp = TIPE[p.tipe];
      const w = tp.belitan.map(([a, b]) => csub(h.V(p.id + '.' + a), h.V(p.id + '.' + b)));
      const vPos = cabs(cadd(cadd(w[0], cmul(A, w[1])), cmul(A2, w[2]))) / 3;
      const vNeg = cabs(cadd(cadd(w[0], cmul(A2, w[1])), cmul(A, w[2]))) / 3;
      const torsi = (vPos * vPos - vNeg * vNeg) / (400 * 400);
      const timpang = vPos > 1 ? vNeg / vPos : 0;
      const rata = w.reduce((s, x) => s + cabs(x), 0) / 3;
      st.vBelitan = rata;
      st.hubung = rata > 320 ? 'segitiga' : rata > 150 ? 'bintang' : rata > 20 ? 'tak seimbang' : '';
      const arah = Math.sign(torsi);
      let target = 0;
      if (Math.abs(torsi) >= 0.28) target = arah * (timpang > 0.3 ? 0.8 : 1);
      else if (Math.abs(torsi) >= 0.18) target = arah * 0.7;
      const laju = target === 0 ? 0.6 : 1.5 * Math.abs(torsi);
      const d = target - st.putar;
      st.putar += Math.sign(d) * Math.min(Math.abs(d), laju * dt);
      if (Math.abs(st.putar) < 1e-3) st.putar = 0;
      st.berdengung = rata > 100 && Math.abs(torsi) < 0.18;
      st.jalan = Math.abs(st.putar) > 0.85 && rata > 150;
      st.arah = st.putar > 0.05 ? 'maju' : st.putar < -0.05 ? 'mundur' : '';
      st.arus = Math.max(...['wa', 'wb', 'wc'].map((k) => cabs(h.I[p.id + '.' + k] || NOL)));
    }

    // Multimeter. Saat simulasi berjalan: tegangan AC. Saat padam: resistansi.
    ukurTegangan(a, b) { return this.hasil && this.hasil.V ? this.teg(a, b) : 0; }
    ukurResistansi(a, b) {
      const uf = new UF(); this.r.wires.forEach((w) => { if (!w.putus) uf.gabung(w.a, w.b); });
      const h = selesaikan(this.elemen({ ohm: true }), this.r.wires, { ohm: true, tetap: { [b]: NOL }, injeksi: { [a]: [1e-3, 0] } });
      if (h.pendek) return 0;
      const r = cabs(h.V(a)) / 1e-3;
      return r > 2e7 ? Infinity : r;
    }
  }

  /* ---------- Interaksi pengguna ---------- */
  function kendali(sim, id, aksi, nilai) {
    const p = sim.bagian(id); if (!p) return;
    const st = sim.st[id], tp = TIPE[p.tipe];
    if (tp.aksi && tp.aksi(sim, p, st, aksi, nilai)) return;
    if (aksi === 'tuas') { st.on = nilai != null ? !!nilai : !st.on; if (st.on) st.trip = false; }
    else if (aksi === 'tekan') st.tekan = true;
    else if (aksi === 'lepas') { if (st.tekan && p.tipe === 'tombol2') st.tunda = 0.15; st.tekan = false; }
    else if (aksi === 'kunci') st.tekan = nilai != null ? !!nilai : !st.tekan;
    else if (aksi === 'posisi') st.pos = nilai != null ? +nilai : (st.pos + 1) % tp.posisi.length;
    else if (aksi === 'reset') { if (st.trip && st.panas < 1.0) { st.trip = false; } else if (st.trip) sim.catat(`${id} masih panas. Tunggu dingin sebelum direset.`, 'info'); }
    else if (aksi === 'genset') st.jalan = nilai != null ? !!nilai : !st.jalan;
    else if (aksi === 'padam') st.padam = nilai != null ? !!nilai : !st.padam;
    else if (aksi === 'hilang') st.hilang = nilai || null;
    else if (aksi === 'paksaTrip') { st.trip = true; st.panas = 1.3; }
    else if (aksi === 'lengket') st.lengket = nilai != null ? !!nilai : !st.lengket;
  }

  /* ---------- Warna kabel (PUIL 2011 / SNI, atau warna lama) ----------
     Tiap terminal diberi identitas sumber terdekat: telusuri kabel dan semua
     kontak (dianggap tertutup), tidak menembus beban. */
  const WARNA = {
    puil: { L1: '#7a4a24', L2: '#1f1f1f', L3: '#8c9198', N: '#2a6fdb', PE: 'pe', kendali: '#b5302a' },
    lama: { L1: '#c62f25', L2: '#d9a91a', L3: '#1f1f1f', N: '#2a6fdb', PE: 'pe', kendali: '#b5302a' }
  };
  function identitasTerminal(r) {
    const adj = new Map();
    const sambung = (a, b) => { if (!adj.has(a)) adj.set(a, []); if (!adj.has(b)) adj.set(b, []); adj.get(a).push(b); adj.get(b).push(a); };
    r.wires.forEach((w) => sambung(w.a, w.b));
    const sumber = [];
    r.parts.forEach((p) => {
      const g = (n) => p.id + '.' + n;
      const pasang = {
        mcb1: [['1', '2']], mcb3: [['1', '2'], ['3', '4'], ['5', '6']], ol: [['1', '2'], ['3', '4'], ['5', '6'], ['95', '96'], ['97', '98']],
        kontaktor: [['1', '2'], ['3', '4'], ['5', '6'], ['13', '14'], ['21', '22'], ['43', '44']],
        tombolNO: [['13', '14']], tombolNC: [['11', '12']], tombol2: [['13', '14'], ['21', '22']], darurat: [['11', '12']],
        saklar: [['1', '2']], tukar: [['C', '1'], ['C', '2']], timer: [['15', '16'], ['15', '18']], timerOff: [['15', '16'], ['15', '18']],
        selektor2: [['13', '14'], ['21', '22']], selektor3: [['13', '14'], ['23', '24']], rpf: [['11', '12'], ['11', '14']],
        pelampung: [['C', 'NC']], rel: [['1', '2'], ['2', '3'], ['3', '4'], ['4', '5'], ['5', '6']]
      }[p.tipe] || (TIPE[p.tipe] && TIPE[p.tipe].lewat) || [];
      pasang.forEach(([a, b]) => sambung(g(a), g(b)));
      if (TIPE[p.tipe] && TIPE[p.tipe].sumber) TIPE[p.tipe].sumber.forEach(([n, f]) => sumber.push([g(n), f]));
      if (p.tipe === 'pln3' || p.tipe === 'genset') ['L1', 'L2', 'L3', 'N', 'PE'].forEach((f) => sumber.push([g(f), f]));
      if (p.tipe === 'pln1') [['L', 'L1'], ['N', 'N'], ['PE', 'PE']].forEach(([n, f]) => sumber.push([g(n), f]));
      if (p.tipe === 'rel') TIPE.rel.t.forEach((t) => sumber.push([g(t.nama), p.prop.jenis === 'PE' ? 'PE' : 'N']));
    });
    const id = new Map(); let antre = [];
    sumber.forEach(([t, f]) => { if (!id.has(t)) { id.set(t, f); antre.push(t); } });
    while (antre.length) {
      const baru = [];
      antre.forEach((t) => (adj.get(t) || []).forEach((u) => { if (!id.has(u)) { id.set(u, id.get(t)); baru.push(u); } }));
      antre = baru;
    }
    return id;
  }
  function warnaKabel(r, skema) {
    const W = WARNA[skema] || WARNA.puil, id = identitasTerminal(r), hasil = {};
    r.wires.forEach((w) => {
      const pa = jenisPart(r, w.a), pb = jenisPart(r, w.b);
      let f = (pa === 'pe' || pb === 'pe') ? 'PE' : (id.get(w.a) || id.get(w.b) || 'kendali');
      if (f !== 'PE' && (pa === 'n' || pb === 'n')) f = 'N';
      hasil[w.id] = W[f] || W.kendali;
    });
    return hasil;
  }
  function jenisPart(r, term) {
    const [pid, tn] = term.split('.'); const p = r.parts.find((x) => x.id === pid); if (!p) return 'k';
    const t = (TIPE[p.tipe] || { t: [] }).t.find((x) => x.nama === tn); return t ? jenisTerminal(p, t) : 'k';
  }

  /* ---------- Gambar kerja: daftar komponen, daftar kabel, jalur arus ---------- */
  function daftarKomponen(r) {
    return r.parts.map((p) => ({ tag: p.id, nama: TIPE[p.tipe].nama, spek: TIPE[p.tipe].spek(p) }));
  }
  function daftarKabel(r, skema) {
    const id = identitasTerminal(r), nama = { puil: { L1: 'coklat', L2: 'hitam', L3: 'abu-abu' }, lama: { L1: 'merah', L2: 'kuning', L3: 'hitam' } }[skema || 'puil'];
    return r.wires.map((w, i) => {
      const ja = jenisPart(r, w.a), jb = jenisPart(r, w.b);
      const daya = ja === 'd' && jb === 'd';
      let f = (ja === 'pe' || jb === 'pe') ? 'PE' : (ja === 'n' || jb === 'n') ? 'N' : (id.get(w.a) || id.get(w.b));
      const warna = f === 'PE' ? 'hijau-kuning' : f === 'N' ? 'biru' : nama[f] || 'merah (kendali)';
      return { no: i + 1, dari: w.a.replace('.', ':'), ke: w.b.replace('.', ':'), fungsi: f === 'PE' ? 'Pembumian' : f === 'N' ? 'Netral' : daya ? 'Daya ' + (f || '') : 'Kendali', warna, ukuran: (daya || f === 'PE') ? '2,5 mm²' : '1,5 mm²' };
    });
  }
  // Jalur arus kendali: semua lintasan sederhana dari fasa ke netral lewat kontak dan beban kendali.
  function jalurArus(r, batas) {
    const uf = new UF(); r.wires.forEach((w) => { if (!w.putus) uf.gabung(w.a, w.b); });
    r.parts.filter((p) => p.tipe === 'rel').forEach((p) => TIPE.rel.t.forEach((t) => uf.gabung(p.id + '.1', p.id + '.' + t.nama)));
    const sisi = [];
    const pasang = {
      mcb1: [['1', '2', '']], tombolNO: [['13', '14', 'NO']], tombolNC: [['11', '12', 'NC']], tombol2: [['13', '14', 'NO'], ['21', '22', 'NC']], darurat: [['11', '12', 'NC']],
      kontaktor: [['13', '14', 'NO'], ['21', '22', 'NC'], ['43', '44', 'NO'], ['A1', 'A2', 'kumparan']], ol: [['95', '96', 'NC'], ['97', '98', 'NO']],
      saklar: [['1', '2', '']], tukar: [['C', '1', ''], ['C', '2', '']], timer: [['A1', 'A2', 'kumparan'], ['15', '16', 'NC'], ['15', '18', 'NO']],
      timerOff: [['A1', 'A2', 'kumparan'], ['15', '16', 'NC'], ['15', '18', 'NO']], selektor2: [['13', '14', ''], ['21', '22', '']], selektor3: [['13', '14', 'I'], ['23', '24', 'II']],
      rpf: [['11', '14', 'NO'], ['11', '12', 'NC']], pelampung: [['C', 'NC', '']], lampu: [['X1', 'X2', '']], pilot: [['X1', 'X2', '']]
    };
    r.parts.forEach((p) => (pasang[p.tipe] || []).forEach(([a, b, k]) => sisi.push({ a: uf.cari(p.id + '.' + a), b: uf.cari(p.id + '.' + b), label: `${p.id} (${a}-${b}${k ? ' ' + k : ''})`, beban: k === 'kumparan' || p.tipe === 'lampu' || p.tipe === 'pilot' })));
    const awal = new Set(), akhir = new Set();
    r.parts.forEach((p) => {
      if (p.tipe === 'pln3' || p.tipe === 'genset') { ['L1', 'L2', 'L3'].forEach((f) => awal.add(uf.cari(p.id + '.' + f))); akhir.add(uf.cari(p.id + '.N')); }
      if (p.tipe === 'pln1') { awal.add(uf.cari(p.id + '.L')); akhir.add(uf.cari(p.id + '.N')); }
      if (p.tipe === 'rel' && p.prop.jenis !== 'PE') akhir.add(uf.cari(p.id + '.1'));
    });
    const hasil = [], maks = batas || 24;
    const dfs = (net, jalur, kunjung, adaBeban) => {
      if (hasil.length >= maks || jalur.length > 14) return;
      if (akhir.has(net) && jalur.length) { if (adaBeban) hasil.push(jalur.map((s) => s.label)); return; }
      sisi.forEach((s) => {
        let lanjut = null; if (s.a === net) lanjut = s.b; else if (s.b === net) lanjut = s.a;
        if (lanjut == null || kunjung.has(lanjut) || jalur.includes(s)) return;
        if (adaBeban && s.beban) return;       // satu beban per lintasan
        kunjung.add(lanjut); jalur.push(s);
        dfs(lanjut, jalur, kunjung, adaBeban || s.beban);
        jalur.pop(); kunjung.delete(lanjut);
      });
    };
    awal.forEach((n) => dfs(n, [], new Set([n]), false));
    return hasil;
  }

  /* ---------- Menyusun rangkaian dari teks ringkas ---------- */
  // 'F1 mcb3 60 150 rating=16 kurva=C; K1 kontaktor 40 320'
  function parsBagian(teks) {
    return teks.split(';').map((s) => s.trim()).filter(Boolean).map((s) => {
      const [id, tipe, x, y, ...kv] = s.split(/\s+/);
      const prop = {};
      kv.forEach((x2) => { const [k, v] = x2.split('='); prop[k] = isNaN(+v) || v === '' ? (v === 'true' ? true : v === 'false' ? false : v) : +v; });
      if (!TIPE[tipe]) throw new Error('Tipe komponen tidak dikenal: ' + tipe);
      return { id, tipe, x: +x, y: +y, prop };
    });
  }
  // 'PLN.L1-F1.1 F1.2-K1.1  !K1.14-K1.A1' (tanda ! = kabel putus di dalam)
  function parsKabel(teks, awalan) {
    return (teks || '').split(/\s+/).filter(Boolean).map((s, i) => {
      const putus = s[0] === '!'; const [a, b] = s.replace('!', '').split('-');
      return { id: (awalan || 'w') + (i + 1), a, b, putus };
    });
  }
  function validasiKabel(r) {
    const galat = [];
    r.wires.forEach((w) => [w.a, w.b].forEach((t) => {
      const [pid, tn] = t.split('.'); const p = r.parts.find((x) => x.id === pid);
      if (!p || !TIPE[p.tipe].t.some((x) => x.nama === tn)) galat.push(t);
    }));
    return galat;
  }

  /* ---------- Penguji misi ----------
     Langkah: {tekan:id} {lepas:id} {tuas:[id,on]} {posisi:[id,n]} {kunci:[id,on]}
              {tunggu:s} {padam:[id,on]} {genset:[id,on]} {hilang:[id,'L3'|null]}
              {paksaTrip:id} {pakaiAir:bool} {setel:[id,prop,nilai]}
              {harap:[kondisi...], pesan:'...'}
     Kondisi: {motor:id, jalan, arah, hubung} {lampu:id, nyala} {kontaktor:id, tarik}
              {trip:id|false} {teg:[a,b], maks|min} {setelan:[id,prop], min, maks} {level:id, min|maks} */
  // Kondisi tambahan dari modul lain (mis. proteksi.js): KONDISI[nama](sim, k).
  const KONDISI = {};
  function cekKondisi(sim, k) {
    for (const nama in KONDISI) if (nama in k) return KONDISI[nama](sim, k);
    const st = k.motor || k.lampu || k.kontaktor ? sim.st[k.motor || k.lampu || k.kontaktor] : null;
    if (k.motor) {
      if (k.jalan != null && !!st.jalan !== k.jalan) return false;
      if (k.arah && st.arah !== k.arah) return false;
      if (k.hubung && st.hubung !== k.hubung) return false;
      if (k.diam && Math.abs(st.putar) > 0.05) return false;
      return true;
    }
    if (k.lampu) {
      const nyala = lampuNyala(sim, k.lampu);
      if (k.berubah) { const lama = sim._ingat[k.lampu]; sim._ingat[k.lampu] = nyala; return nyala !== lama; }
      return nyala === k.nyala;
    }
    if (k.sambung) { const uf = new UF(); sim.r.wires.forEach((w) => { if (!w.putus) uf.gabung(w.a, w.b); }); sim.r.parts.filter((p) => p.tipe === 'rel').forEach((p) => TIPE.rel.t.forEach((t) => uf.gabung(p.id + '.1', p.id + '.' + t.nama))); return uf.cari(k.sambung[0]) === uf.cari(k.sambung[1]); }
    if (k.kontaktor) return !!st.tarik === k.tarik;
    if ('trip' in k) {
      if (k.trip === false) return !sim.galat && !sim.r.parts.some((p) => sim.st[p.id].trip || sim.st[p.id].terbakar || sim.st[p.id].putus || sim.st[p.id].getar);
      return !!sim.st[k.trip].trip;
    }
    if (k.teg) { const v = sim.ukurTegangan(k.teg[0], k.teg[1]); return (k.maks == null || v <= k.maks) && (k.min == null || v >= k.min); }
    if (k.setelan) { const v = +sim.bagian(k.setelan[0]).prop[k.setelan[1]]; return (k.min == null || v >= k.min) && (k.maks == null || v <= k.maks); }
    if (k.level) { const v = sim.st[k.level].level; return (k.min == null || v >= k.min) && (k.maks == null || v <= k.maks); }
    return true;
  }
  function lampuNyala(sim, id) { return !sim.st[id].putus && sim.ukurTegangan(id + '.X1', id + '.X2') > 0.8 * VF; }
  function jalankan(sim, detik) { const dt = 0.05; for (let t = 0; t < detik - 1e-9; t += dt) { sim.langkah(dt); if (sim.galat) return; } }

  function ujiMisi(misi, rangkaian) {
    const r = salin(rangkaian);
    const sim = new Simulasi(r);
    // Kondisi awal uji: semua pengaman ON, relai beban lebih direset, sumber hidup.
    r.parts.forEach((p) => { const st = sim.st[p.id]; if (p.tipe === 'mcb1' || p.tipe === 'mcb3') st.on = true; if (p.tipe === 'ol') { st.trip = false; st.panas = 0; } if (TIPE[p.tipe].pengaman) { st.on = true; st.trip = false; } });
    (misi.awalUji || []).forEach((l) => terapkan(sim, l));
    jalankan(sim, 0.5);
    const langkah = misi.uji || [];
    for (let i = 0; i < langkah.length; i++) {
      const l = langkah[i];
      if (l.harap) {
        const gagal = l.harap.find((k) => !cekKondisi(sim, k));
        if (sim.galat) return { lulus: false, langkah: i, pesan: sim.galat.teks, sim };
        if (gagal) return { lulus: false, langkah: i, pesan: l.pesan || 'Rangkaian belum berperilaku seperti yang diminta.', sebab: sebabTerakhir(sim), sim };
      } else {
        terapkan(sim, l);
        jalankan(sim, l.tunggu != null ? l.tunggu : 0.4);
        if (sim.galat) return { lulus: false, langkah: i, pesan: sim.galat.teks, sim };
      }
    }
    const burak = r.parts.find((p) => sim.st[p.id].terbakar || sim.st[p.id].putus);
    if (burak) return { lulus: false, langkah: langkah.length, pesan: `${burak.id} rusak karena salah tegangan. Periksa ke mana kumparan atau lampunya disambung.`, sim };
    return { lulus: true, sim };
  }
  function sebabTerakhir(sim) { const m = sim.pesan.filter((x) => x.jenis !== 'info').pop(); return m ? m.teks : ''; }
  function terapkan(sim, l) {
    if (l.tekan) kendali(sim, l.tekan, 'tekan');
    if (l.lepas) kendali(sim, l.lepas, 'lepas');
    if (l.klik) { kendali(sim, l.klik, 'tekan'); jalankan(sim, 0.4); kendali(sim, l.klik, 'lepas'); }
    if (l.tuas) kendali(sim, l.tuas[0], 'tuas', l.tuas[1]);
    if (l.posisi) kendali(sim, l.posisi[0], 'posisi', l.posisi[1]);
    if (l.kunci) kendali(sim, l.kunci[0], 'kunci', l.kunci[1]);
    if (l.padam) kendali(sim, l.padam[0], 'padam', l.padam[1]);
    if (l.genset) kendali(sim, l.genset[0], 'genset', l.genset[1]);
    if (l.hilang) kendali(sim, l.hilang[0], 'hilang', l.hilang[1]);
    if (l.paksaTrip) kendali(sim, l.paksaTrip, 'paksaTrip');
    if (l.pakaiAir != null) sim.pakaiAir = !!l.pakaiAir;
    if (l.setel) sim.bagian(l.setel[0]).prop[l.setel[1]] = l.setel[2];
    if (l.level) sim.st[l.level[0]].level = l.level[1];
    if (l.lengket) kendali(sim, l.lengket[0], 'lengket', l.lengket[1]);
    if (l.aksi) kendali(sim, l.aksi[0], l.aksi[1], l.aksi[2]);
    if (l.ingat) { sim._ingat = sim._ingat || {}; sim._ingat[l.ingat] = lampuNyala(sim, l.ingat); }
  }

  // Kabel solusi yang belum terwujud (dipakai tombol Petunjuk). Sambungan
  // dianggap ada bila kedua ujungnya sudah satu simpul lewat kabel apa pun.
  function kabelKurang(r, solusi) {
    const uf = new UF(); r.wires.forEach((w) => { if (!w.putus) uf.gabung(w.a, w.b); });
    r.parts.filter((p) => p.tipe === 'rel').forEach((p) => TIPE.rel.t.forEach((t) => uf.gabung(p.id + '.1', p.id + '.' + t.nama)));
    return solusi.filter((w) => uf.cari(w.a) !== uf.cari(w.b));
  }

  const API = { TIPE, WARNA, KONDISI, Simulasi, cekKondisi, NOL, cadd, csub, cmul, cdiv, selesaikan, kendali, warnaKabel, daftarKomponen, daftarKabel, jalurArus, parsBagian, parsKabel, validasiKabel, ujiMisi, kabelKurang, identitasTerminal, cabs, polar, VF };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  root.BengkelMesin = API;
})(typeof window !== 'undefined' ? window : globalThis);
