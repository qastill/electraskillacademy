/* Bengkel Listrik Electra — komponen Lab Proteksi & Switchgear.
 *
 * Menambah pustaka komponen mesin (bengkel/mesin.js) dengan sumber yang punya
 * impedans (sistem TN dan TT), kabel dengan resistansi nyata, pengaman
 * berkurva waktu-arus (MCB B/C/D, sekring gG, RCD/RCBO, MCCB, PMT + relai
 * OCR/GFR), elektroda bumi, beban berbadan logam yang bisa mengalami gangguan
 * isolasi dan disentuh orang, titik gangguan, dan alat uji RCD.
 *
 * Kurva waktu-arus di sini adalah kurva contoh di tengah pita standar, bukan
 * kurva pabrikan. Untuk belajar membaca kurva, selektivitas, dan waktu putus;
 * bukan untuk desain instalasi, setelan proteksi, atau komisioning nyata.
 *
 * Simpul '@BUMI' adalah tanah bersama: netral trafo dibumikan lewat RB,
 * elektroda instalasi lewat RA, dan orang yang menyentuh badan alat lewat
 * tubuhnya.
 */
(function (root) {
  'use strict';
  const M = root.BengkelMesin || (typeof require === 'function' ? require('./mesin.js') : null);
  const { TIPE, KONDISI, polar, cabs, cadd, NOL, VF } = M;
  const T = (nama, x, y, jenis) => ({ nama, x, y, jenis: jenis || 'k' });
  const BUMI = '@BUMI';
  const R_KUTUB = 0.004;
  const R_ORANG = 1000;          // resistansi tubuh tangan-kaki, kondisi lembap (contoh)
  const RHO = 0.0225;            // Ω·mm²/m tembaga pada suhu kerja (nilai lazim hitung gangguan)
  const K_PVC = 115;             // konstanta adiabatik kabel tembaga isolasi PVC (k²S² ≥ I²t)
  const SUDUT = { L1: 0, L2: -120, L3: 120 };
  const KHA = { 1.5: 16, 2.5: 22, 4: 30, 6: 38, 10: 52, 16: 69, 25: 90, 35: 111 }; // contoh, pola tabel KHA kabel PVC di pipa

  /* ---------- Kurva waktu-arus (contoh) ---------- */
  const MAGNET = { B: 5, C: 10, D: 20 };     // batas atas pita trip seketika × In: nilai yang dijamin trip
  const KURVA = {
    mcb(m, kurva) { if (m >= (MAGNET[kurva] || 10)) return 0.01; if (m <= 1.3) return Infinity; return 40 / (m * m - 1.69); },
    sekring(m) { if (m <= 1.25) return Infinity; return Math.max(0.004, 60 / Math.pow(m - 1.25, 2.8)); },
    rcd(d, idn, jenis) { if (d < 0.8 * idn) return Infinity; return (jenis === 'S' ? 0.13 : 0.025) + 0.2 * (idn / d) ** 2; },
    mccb(I, pr) {
      const In = +pr.in || 100, Ir = (+pr.ir || 1) * In;
      let t = Infinity; const m = I / Ir;
      if (m > 1.2) t = (+pr.tr || 5) * 36 / (m * m);
      if (+pr.isd > 0 && I >= +pr.isd * Ir) t = Math.min(t, +pr.tsd || 0.1);
      if (+pr.ii > 0 && I >= +pr.ii * In) t = Math.min(t, 0.02);
      return t;
    },
    // IEC standard inverse: t = TMS × 0,14 / ((I/Is)^0,02 − 1)
    ocr(I, pr) {
      const is = +pr.is || 50; let t = Infinity; const m = I / is;
      if (m > 1.1) t = (+pr.tms || 0.1) * 0.14 / (Math.pow(m, 0.02) - 1);
      if (+pr.ib > 0 && I >= +pr.ib * is) t = Math.min(t, 0.05);
      return t;
    }
  };
  const kA = (a) => (a >= 1000 ? (a / 1000).toFixed(2).replace('.', ',') + ' kA' : (a >= 10 ? Math.round(a) : a.toFixed(1).replace('.', ',')) + ' A');
  const ms = (s) => (s < 1 ? Math.round(s * 1000) + ' ms' : s.toFixed(1).replace('.', ',') + ' s');
  const arus = (h, p, k) => cabs((h.I && h.I[p.id + '.' + k]) || NOL);
  const aksiTuas = (st, nilai) => { st.on = nilai != null ? !!nilai : !st.on; if (st.on) st.trip = false; };

  /* ---------- Sumber: trafo distribusi dengan impedans ---------- */
  function sumberFasa(p, st, fasa) {
    const ze = +p.prop.ze || 0.3, e = [];
    if (st.padam) return e;
    fasa.forEach(([t, f]) => e.push(['V', '_' + t, polar(VF, SUDUT[f])], ['Z', '_' + t, t, polar(ze, 25), 'i' + t]));
    return e;
  }
  function tickSumber(fasa) {
    return (p, st, h, d, sim) => {
      const I = Math.max(...fasa.map(([t]) => arus(h, p, 'i' + t)));
      st.arus = I;
      st.tLebih = I > 200 ? (st.tLebih || 0) + d : 0;
      if (st.tLebih > 3 && !sim.galat) {
        sim.galat = { jenis: 'gangguan', teks: `Arus gangguan ${kA(I)} mengalir terus lebih dari 3 detik dari -${p.id}: tidak ada pengaman di jalurnya yang memutus. Di instalasi nyata kabel terbakar.` };
        sim.catat(sim.galat.teks, 'galat');
      }
    };
  }
  TIPE.trafoTN = {
    nama: 'Sumber 1 fasa sistem TN-C-S', w: 150, h: 60, manual: true, sumberBaru: true,
    t: [T('L', 30, 60, 'd'), T('N', 75, 60, 'n'), T('PE', 120, 60, 'pe')],
    spek: (p) => `230 V 50 Hz, TN-C-S: PE dari sumber, impedans loop sumber Ze ${String(+p.prop.ze || 0.3).replace('.', ',')} Ω, netral trafo dibumikan RB ${p.prop.rb || 5} Ω (contoh)`,
    sumber: [['L', 'L1'], ['N', 'N'], ['PE', 'PE']],
    elemen(p, st, o) {
      const rb = [+p.prop.rb || 5, 0];
      if (o.ohm) return [['Z', 'L', 'N', [+p.prop.ze || 0.3, 0]], ['S', 'N', 'PE'], ['Z', 'N', BUMI, rb]];
      return [['V', 'N', NOL], ['V', 'PE', NOL], ['Z', 'N', BUMI, rb]].concat(sumberFasa(p, st, [['L', 'L1']]));
    },
    tick: tickSumber([['L']])
  };
  TIPE.trafoTT = {
    nama: 'Sumber 1 fasa sistem TT', w: 120, h: 60, manual: true, sumberBaru: true,
    t: [T('L', 30, 60, 'd'), T('N', 80, 60, 'n')],
    spek: (p) => `230 V 50 Hz, TT: tanpa PE dari sumber, instalasi memakai elektroda sendiri; Ze ${String(+p.prop.ze || 0.3).replace('.', ',')} Ω, RB ${p.prop.rb || 5} Ω (contoh)`,
    sumber: [['L', 'L1'], ['N', 'N']],
    elemen(p, st, o) {
      const rb = [+p.prop.rb || 5, 0];
      if (o.ohm) return [['Z', 'L', 'N', [+p.prop.ze || 0.3, 0]], ['Z', 'N', BUMI, rb]];
      return [['V', 'N', NOL], ['Z', 'N', BUMI, rb]].concat(sumberFasa(p, st, [['L', 'L1']]));
    },
    tick: tickSumber([['L']])
  };
  TIPE.trafoTN3 = {
    nama: 'Sumber 3 fasa sistem TN-C-S', w: 200, h: 60, manual: true, sumberBaru: true,
    t: [T('L1', 30, 60, 'd'), T('L2', 65, 60, 'd'), T('L3', 100, 60, 'd'), T('N', 135, 60, 'n'), T('PE', 170, 60, 'pe')],
    spek: (p) => `230/400 V 50 Hz, TN-C-S, Ze ${String(+p.prop.ze || 0.05).replace('.', ',')} Ω per fasa (contoh trafo distribusi)`,
    sumber: [['L1', 'L1'], ['L2', 'L2'], ['L3', 'L3'], ['N', 'N'], ['PE', 'PE']],
    elemen(p, st, o) {
      const rb = [+p.prop.rb || 5, 0];
      if (o.ohm) return ['L1', 'L2', 'L3'].map((f) => ['Z', f, 'N', [0.05, 0]]).concat([['S', 'N', 'PE'], ['Z', 'N', BUMI, rb]]);
      const q = Object.assign({}, p, { prop: Object.assign({ ze: 0.05 }, p.prop) });
      return [['V', 'N', NOL], ['V', 'PE', NOL], ['Z', 'N', BUMI, rb]].concat(sumberFasa(q, st, [['L1', 'L1'], ['L2', 'L2'], ['L3', 'L3']]));
    },
    tick: tickSumber([['L1'], ['L2'], ['L3']])
  };

  /* ---------- Kabel: resistansi per inti, panas beban lebih, energi gangguan ---------- */
  function rInti(p) { return RHO * (+p.prop.panjang || 20) / (+p.prop.luas || 2.5); }
  function tickKabel(inti) {
    return (p, st, h, d, sim) => {
      const S = +p.prop.luas || 2.5, Iz = KHA[S] || 6 * S;
      const I = Math.max(...inti.map((k) => arus(h, p, 'i' + k)));
      st.arus = I;
      // Panas beban lebih (konstanta waktu 5 menit)
      st.panas = (st.panas || 0) + (((I / Iz) ** 2) - (st.panas || 0)) * d / 300;
      if (!st.kepanasan && st.panas > 1.45 ** 2) { st.kepanasan = true; sim.catat(`Kabel -${p.id} kepanasan: ${kA(I)} melebihi KHA ${Iz} A (contoh) terlalu lama. Pengamannya terlalu besar untuk kabel ini.`, 'peringatan'); }
      // Energi gangguan (adiabatik): I²t tidak boleh melebihi k²S²
      if (I > 4 * Iz) st.i2t = (st.i2t || 0) + I * I * d; else st.i2t = 0;
      if (st.i2t > (K_PVC * S) ** 2 && !sim.galat) {
        st.rusak = true;
        sim.galat = { jenis: 'kabel', teks: `Isolasi kabel -${p.id} (${String(S).replace('.', ',')} mm²) rusak: energi gangguan I²t ${Math.round(st.i2t).toLocaleString('id-ID')} A²s melebihi k²S² = ${Math.round((K_PVC * S) ** 2).toLocaleString('id-ID')} A²s. Pengamannya memutus terlalu lambat.` };
        sim.catat(sim.galat.teks, 'galat');
      }
    };
  }
  const setelKabel = [{ k: 'luas', label: 'Luas penampang (mm²)', pilih: [1.5, 2.5, 4, 6, 10, 16] }];
  TIPE.kabel = {
    nama: 'Kabel 3 inti (L, N, PE)', w: 110, h: 90, manual: true,
    t: [T('L1', 25, 0, 'd'), T('N1', 55, 0, 'n'), T('PE1', 85, 0, 'pe'), T('L2', 25, 90, 'd'), T('N2', 55, 90, 'n'), T('PE2', 85, 90, 'pe')],
    spek: (p) => `Kabel NYM 3×${String(+p.prop.luas || 2.5).replace('.', ',')} mm², ${p.prop.panjang || 20} m, R ${rInti(p).toFixed(3).replace('.', ',')} Ω per inti, KHA ${KHA[+p.prop.luas || 2.5] || '?'} A (contoh)`,
    lewat: [['L1', 'L2'], ['N1', 'N2'], ['PE1', 'PE2']],
    setelan: setelKabel,
    elemen: (p) => { const r = [rInti(p), 0]; return [['Z', 'L1', 'L2', r, 'iL'], ['Z', 'N1', 'N2', r, 'iN'], ['Z', 'PE1', 'PE2', r, 'iPE']]; },
    tick: tickKabel(['L', 'N', 'PE'])
  };
  TIPE.kabel3 = {
    nama: 'Kabel 5 inti (L1, L2, L3, N, PE)', w: 170, h: 90, manual: true,
    t: [T('L1', 25, 0, 'd'), T('L2', 55, 0, 'd'), T('L3', 85, 0, 'd'), T('N', 115, 0, 'n'), T('PE', 145, 0, 'pe'),
        T("L1'", 25, 90, 'd'), T("L2'", 55, 90, 'd'), T("L3'", 85, 90, 'd'), T("N'", 115, 90, 'n'), T("PE'", 145, 90, 'pe')],
    spek: (p) => `Kabel NYY 5×${String(+p.prop.luas || 10).replace('.', ',')} mm², ${p.prop.panjang || 40} m, R ${rInti(p).toFixed(3).replace('.', ',')} Ω per inti, KHA ${KHA[+p.prop.luas || 10] || '?'} A (contoh)`,
    lewat: [['L1', "L1'"], ['L2', "L2'"], ['L3', "L3'"], ['N', "N'"], ['PE', "PE'"]],
    setelan: [{ k: 'luas', label: 'Luas penampang (mm²)', pilih: [4, 6, 10, 16, 25, 35] }],
    elemen: (p) => { const r = [rInti(p), 0]; return ['L1', 'L2', 'L3', 'N', 'PE'].map((k) => ['Z', k, k + "'", r, 'i' + k]); },
    tick: tickKabel(['L1', 'L2', 'L3', 'N', 'PE'])
  };

  /* ---------- Pengaman arus lebih ---------- */
  const RATING = [2, 4, 6, 10, 16, 20, 25, 32, 40, 50, 63];
  function pesanArusLebih(nama) {
    return (p, r) => (r.sebab === 'magnetik' || r.sebab === 'seketika'
      ? `${p.id} trip seketika: arus ${kA(r.arus)} melewati ambang trip seketika ${nama(p)}.`
      : r.sebab === 'putus' ? `Sekring ${p.id} putus: ${kA(r.arus)} pada sekring ${p.prop.rating || 16} A, lebur dalam ${ms(r.t)}.`
        : `${p.id} trip (${r.sebab}): arus ${kA(r.arus)} selama ±${ms(r.t)}.`);
  }
  function tripMcb(kutub) {
    return (p, st, h) => {
      const In = +p.prop.rating || 16, kv = p.prop.kurva || 'C';
      const I = Math.max(...kutub.map((k) => arus(h, p, k)));
      const m = I / In, t = KURVA.mcb(m, kv);
      return { t, arus: I, sebab: m >= (MAGNET[kv] || 10) ? 'magnetik' : 'termal' };
    };
  }
  const setelMcb = [{ k: 'rating', label: 'Rating In (A)', pilih: RATING }, { k: 'kurva', label: 'Kurva', pilih: ['B', 'C', 'D'] }];
  const kurvaMcb = (p) => [{ nama: `${p.id} MCB ${p.prop.kurva || 'C'}${p.prop.rating || 16}`, t: (I) => KURVA.mcb(I / (+p.prop.rating || 16), p.prop.kurva || 'C') }];
  TIPE.mcbk1 = {
    nama: 'MCB 1 kutub', w: 40, h: 110, kendali: 'tuas', pengaman: true, manual: true, gambarSeperti: 'mcb1',
    t: [T('1', 20, 0, 'd'), T('2', 20, 110, 'd')],
    spek: (p) => `MCB 1 kutub ${p.prop.rating || 16} A kurva ${p.prop.kurva || 'C'}, 6 kA, trip seketika ≤ ${MAGNET[p.prop.kurva || 'C']} × In`,
    lewat: [['1', '2']], setelan: setelMcb, dingin: 60,
    aktif: (st) => st.on,
    elemen: (p, st) => (st.on ? [['Z', '1', '2', [R_KUTUB, 0], 'p1']] : []),
    trip: tripMcb(['p1']), kurva: kurvaMcb, pesanTrip: pesanArusLebih((p) => `MCB ${p.prop.kurva || 'C'}${p.prop.rating || 16}`)
  };
  TIPE.mcbk3 = {
    nama: 'MCB 3 kutub', w: 90, h: 110, kendali: 'tuas', pengaman: true, manual: true, gambarSeperti: 'mcb3',
    t: [T('1', 20, 0, 'd'), T('3', 45, 0, 'd'), T('5', 70, 0, 'd'), T('2', 20, 110, 'd'), T('4', 45, 110, 'd'), T('6', 70, 110, 'd')],
    spek: (p) => `MCB 3 kutub ${p.prop.rating || 32} A kurva ${p.prop.kurva || 'C'}, 10 kA`,
    lewat: [['1', '2'], ['3', '4'], ['5', '6']], setelan: setelMcb, dingin: 60,
    aktif: (st) => st.on,
    elemen: (p, st) => (st.on ? [['Z', '1', '2', [R_KUTUB, 0], 'p1'], ['Z', '3', '4', [R_KUTUB, 0], 'p2'], ['Z', '5', '6', [R_KUTUB, 0], 'p3']] : []),
    trip: (p, st, h) => tripMcb(['p1', 'p2', 'p3'])(Object.assign({}, p, { prop: Object.assign({ rating: 32 }, p.prop) }), st, h),
    kurva: (p) => kurvaMcb(Object.assign({}, p, { prop: Object.assign({ rating: 32 }, p.prop) })),
    pesanTrip: pesanArusLebih((p) => `MCB ${p.prop.kurva || 'C'}${p.prop.rating || 32}`)
  };
  TIPE.sekring = {
    nama: 'Sekring gG (patron)', w: 44, h: 110, kendali: 'ganti', pengaman: true, manual: true,
    t: [T('1', 22, 0, 'd'), T('2', 22, 110, 'd')],
    spek: (p) => `Sekring gG ${p.prop.rating || 16} A dengan rumah sekring; tidak bisa direset, patron harus diganti`,
    lewat: [['1', '2']], setelan: [{ k: 'rating', label: 'Rating In (A)', pilih: [2, 4, 6, 10, 16, 20, 25, 32, 35, 40, 50, 63, 80, 100] }], dingin: 120,
    aktif: (st) => !st.putus,
    elemen: (p, st) => (st.putus ? [] : [['Z', '1', '2', [0.006, 0], 'p1']]),
    trip(p, st, h) { const In = +p.prop.rating || 16, I = arus(h, p, 'p1'); return { t: KURVA.sekring(I / In), arus: I, sebab: 'putus' }; },
    saatTrip: (p, st) => { st.putus = true; },
    aksi(sim, p, st, aksi) {
      if (aksi !== 'ganti' && aksi !== 'tuas') return false;
      if (st.putus) { st.putus = false; st.trip = false; st.prog = 0; sim.catat(`Patron sekring ${p.id} diganti dengan yang baru (${p.prop.rating || 16} A).`, 'info'); }
      return true;
    },
    tombolSim: [{ aksi: 'ganti', label: () => 'Ganti patron', boleh: (st) => st.putus }],
    kurva: (p) => [{ nama: `${p.id} sekring gG ${p.prop.rating || 16} A`, t: (I) => KURVA.sekring(I / (+p.prop.rating || 16)) }],
    pesanTrip: pesanArusLebih(() => '')
  };
  TIPE.mccb = {
    nama: 'MCCB 3 kutub (unit trip elektronik)', w: 130, h: 140, kendali: 'tuas', pengaman: true, manual: true,
    t: [T('1', 30, 0, 'd'), T('3', 65, 0, 'd'), T('5', 100, 0, 'd'), T('2', 30, 140, 'd'), T('4', 65, 140, 'd'), T('6', 100, 140, 'd')],
    spek: (p) => { const pr = p.prop, In = +pr.in || 100, Ir = (+pr.ir || 1) * In; return `MCCB ${In} A, Ir ${Math.round(Ir)} A, ${+pr.isd > 0 ? `Isd ${pr.isd}×Ir tsd ${String(+pr.tsd || 0.1).replace('.', ',')} s` : 'tunda singkat mati'}, Ii ${pr.ii || 10}×In (${Math.round((+pr.ii || 10) * In)} A)`; },
    lewat: [['1', '2'], ['3', '4'], ['5', '6']], dingin: 60,
    setelan: [
      { k: 'ir', label: 'Ir (× In)', pilih: [0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1] },
      { k: 'isd', label: 'Isd tunda singkat (× Ir, 0 = mati)', pilih: [0, 2, 3, 4, 6, 8, 10] },
      { k: 'tsd', label: 'tsd (s)', pilih: [0.1, 0.2, 0.3, 0.4] },
      { k: 'ii', label: 'Ii seketika (× In)', pilih: [4, 6, 8, 10, 12, 15] }
    ],
    aktif: (st) => st.on,
    elemen: (p, st) => (st.on ? [['Z', '1', '2', [0.0006, 0], 'p1'], ['Z', '3', '4', [0.0006, 0], 'p2'], ['Z', '5', '6', [0.0006, 0], 'p3']] : []),
    trip(p, st, h) {
      const pr = Object.assign({ in: 100, ir: 1, tr: 5, ii: 10 }, p.prop);
      const I = Math.max(arus(h, p, 'p1'), arus(h, p, 'p2'), arus(h, p, 'p3')), t = KURVA.mccb(I, pr);
      const sebab = +pr.ii > 0 && I >= pr.ii * pr.in ? 'seketika' : +pr.isd > 0 && I >= pr.isd * pr.ir * pr.in ? 'tunda singkat' : 'tunda panjang';
      return { t, arus: I, sebab };
    },
    kurva: (p) => [{ nama: `${p.id} MCCB Ir ${Math.round((+p.prop.ir || 1) * (+p.prop.in || 100))} A`, t: (I) => KURVA.mccb(I, Object.assign({ in: 100, ir: 1, tr: 5, ii: 10 }, p.prop)) }],
    pesanTrip: pesanArusLebih((p) => `MCCB (Ii ${Math.round((+p.prop.ii || 10) * (+p.prop.in || 100))} A)`)
  };
  TIPE.pmt = {
    nama: 'PMT + relai OCR/GFR', w: 160, h: 140, kendali: 'tuas', pengaman: true, manual: true,
    t: [T('1', 25, 0, 'd'), T('3', 55, 0, 'd'), T('5', 85, 0, 'd'), T('N1', 130, 0, 'n'), T('2', 25, 140, 'd'), T('4', 55, 140, 'd'), T('6', 85, 140, 'd'), T('N2', 130, 140, 'n')],
    spek: (p) => { const pr = p.prop; return `Pemutus tenaga 4 kutub dengan relai digital: OCR Is ${pr.is || 50} A TMS ${String(+pr.tms || 0.1).replace('.', ',')} kurva standard inverse${+pr.ib > 0 ? `, I>> ${pr.ib}×Is` : ''}; GFR ${+pr.io > 0 ? `Io ${pr.io} A t ${String(+pr.to || 0.3).replace('.', ',')} s` : 'mati'}; CT di tiga fasa dan netral`; },
    lewat: [['1', '2'], ['3', '4'], ['5', '6'], ['N1', 'N2']], dingin: 30,
    setelan: [
      { k: 'is', label: 'Is OCR (A)', pilih: [20, 30, 40, 50, 60, 80, 100] },
      { k: 'tms', label: 'TMS', pilih: [0.05, 0.1, 0.2, 0.3, 0.5, 1] },
      { k: 'ib', label: 'I>> seketika (× Is, 0 = mati)', pilih: [0, 4, 6, 8, 10] },
      { k: 'io', label: 'Io GFR (A, 0 = mati)', pilih: [0, 2, 5, 10, 20] },
      { k: 'to', label: 't GFR (s)', pilih: [0.1, 0.3, 0.5, 1] }
    ],
    aktif: (st) => st.on,
    elemen: (p, st) => (st.on ? [['Z', '1', '2', [R_KUTUB, 0], 'p1'], ['Z', '3', '4', [R_KUTUB, 0], 'p2'], ['Z', '5', '6', [R_KUTUB, 0], 'p3'], ['Z', 'N1', 'N2', [R_KUTUB, 0], 'pN']] : []),
    trip(p, st, h) {
      const pr = Object.assign({ is: 50, tms: 0.1, ib: 0, io: 0, to: 0.3 }, p.prop);
      const I = Math.max(arus(h, p, 'p1'), arus(h, p, 'p2'), arus(h, p, 'p3'));
      const io = cabs(['p1', 'p2', 'p3', 'pN'].reduce((s, k) => cadd(s, (h.I && h.I[p.id + '.' + k]) || NOL), NOL));
      st.io = io;
      let t = KURVA.ocr(I, pr), sebab = +pr.ib > 0 && I >= pr.ib * pr.is ? 'OCR seketika I>>' : 'OCR';
      if (+pr.io > 0 && io >= +pr.io && (+pr.to || 0.3) < t) { t = +pr.to || 0.3; sebab = 'GFR'; }
      return { t, arus: sebab === 'GFR' ? io : I, sebab };
    },
    kurva: (p) => [{ nama: `${p.id} OCR Is ${p.prop.is || 50} A TMS ${String(+p.prop.tms || 0.1).replace('.', ',')}`, t: (I) => KURVA.ocr(I, Object.assign({ is: 50, tms: 0.1, ib: 0 }, p.prop)) }],
    pesanTrip: (p, r) => (r.sebab === 'GFR'
      ? `Relai ${p.id} trip GFR: arus sisa ${kA(r.arus)} melewati setelan Io ${p.prop.io} A selama ${ms(r.t)}.`
      : `Relai ${p.id} trip ${r.sebab}: arus fasa ${kA(r.arus)}, waktu ${ms(r.t)} menurut kurva standard inverse.`)
  };

  /* ---------- Pengaman arus sisa ---------- */
  function residu(h, p) { return cabs(cadd((h.I && h.I[p.id + '.pL']) || NOL, (h.I && h.I[p.id + '.pN']) || NOL)); }
  function tripRcd(p, st, h, sim) {
    const idn = (+p.prop.idn || 30) / 1000, jenis = p.prop.jenis || 'umum';
    let d = residu(h, p);
    st.residu = d;
    let sebab = 'arus sisa';
    if (st.tombol) { if (sim.teg(p.id + '.1', p.id + '.N1') > 150) { d = Math.max(d, 2.5 * idn); sebab = 'tombol uji T'; } else st.tombol = false; }
    return { t: KURVA.rcd(d, idn, jenis), arus: d, sebab, arusSisa: true };
  }
  const setelRcd = [{ k: 'idn', label: 'IΔn (mA)', pilih: [10, 30, 100, 300, 500] }, { k: 'jenis', label: 'Jenis', pilih: ['umum', 'S'] }];
  const tRcdNama = (p) => `${p.prop.idn || 30} mA${p.prop.jenis === 'S' ? ' tipe S (tunda)' : ''}`;
  function pesanRcd(p, r) {
    return r.sebab === 'tombol uji T' ? `RCD ${p.id} trip oleh tombol uji T: mekanismenya bekerja.`
      : `RCD ${p.id} (${tRcdNama(p)}) trip: arus sisa ${r.arus >= 1 ? kA(r.arus) : Math.round(r.arus * 1000) + ' mA'} dalam ${ms(r.t)}.`;
  }
  // Kurva arus sisa (sumbu arus dalam ampere) untuk grafik I–t mode arus sisa.
  const kurvaRcd = (p) => [{ nama: `${p.id} RCD ${tRcdNama(p)}`, t: (I) => KURVA.rcd(I, (+p.prop.idn || 30) / 1000, p.prop.jenis) }];
  const aksiRcd = (sim, p, st, aksi) => {
    if (aksi !== 'uji') return false;
    if (!st.on) { sim.catat(`${p.id} sedang OFF: naikkan tuasnya dulu sebelum menekan T.`, 'info'); return true; }
    st.tombol = true; sim.tGangguan = sim.t; return true;
  };
  TIPE.rcd = {
    nama: 'RCD/ELCB 2 kutub (RCCB)', w: 80, h: 110, kendali: 'tuas', pengaman: true, manual: true,
    t: [T('1', 20, 0, 'd'), T('N1', 60, 0, 'n'), T('2', 20, 110, 'd'), T('N2', 60, 110, 'n')],
    spek: (p) => `RCCB 2 kutub ${p.prop.rating || 40} A, IΔn ${tRcdNama(p)}; tidak melindungi beban lebih dan hubung singkat L–N`,
    lewat: [['1', '2'], ['N1', 'N2']], setelan: setelRcd, dingin: 0.2,
    aktif: (st) => st.on,
    elemen: (p, st) => (st.on ? [['Z', '1', '2', [R_KUTUB, 0], 'pL'], ['Z', 'N1', 'N2', [R_KUTUB, 0], 'pN']] : []),
    trip: tripRcd, saatTrip: (p, st) => { st.on = false; st.tombol = false; },
    aksi: aksiRcd, tombolSim: [{ aksi: 'uji', label: () => 'Tekan T (uji)', boleh: (st) => st.on }],
    pesanTrip: pesanRcd, arusSisa: true, kurvaSisa: kurvaRcd
  };
  TIPE.rcbo = {
    nama: 'RCBO (MCB + RCD) 1P+N', w: 80, h: 110, kendali: 'tuas', pengaman: true, manual: true,
    t: [T('1', 20, 0, 'd'), T('N1', 60, 0, 'n'), T('2', 20, 110, 'd'), T('N2', 60, 110, 'n')],
    spek: (p) => `RCBO ${p.prop.kurva || 'C'}${p.prop.rating || 16} IΔn ${tRcdNama(p)}: arus lebih dan arus sisa dalam satu modul`,
    lewat: [['1', '2'], ['N1', 'N2']], setelan: setelMcb.concat(setelRcd), dingin: 60,
    aktif: (st) => st.on,
    elemen: (p, st) => (st.on ? [['Z', '1', '2', [R_KUTUB, 0], 'pL'], ['Z', 'N1', 'N2', [R_KUTUB, 0], 'pN']] : []),
    trip(p, st, h, sim) {
      const a = tripRcd(p, st, h, sim), In = +p.prop.rating || 16, kv = p.prop.kurva || 'C', I = arus(h, p, 'pL');
      const t = KURVA.mcb(I / In, kv);
      return t < a.t ? { t, arus: I, sebab: I / In >= (MAGNET[kv] || 10) ? 'magnetik' : 'termal' } : a;
    },
    saatTrip: (p, st) => { st.on = false; st.tombol = false; },
    aksi: aksiRcd, tombolSim: [{ aksi: 'uji', label: () => 'Tekan T (uji)', boleh: (st) => st.on }],
    kurva: kurvaMcb,
    pesanTrip: (p, r) => (r.sebab === 'magnetik' || r.sebab === 'termal' ? pesanArusLebih((q) => `RCBO ${q.prop.kurva || 'C'}${q.prop.rating || 16}`)(p, r) : pesanRcd(p, r)), arusSisa: true, kurvaSisa: kurvaRcd
  };

  /* ---------- Pembumian, gangguan, beban ---------- */
  TIPE.elektroda = {
    nama: 'Elektroda bumi', w: 60, h: 90, manual: true,
    t: [T('E', 30, 0, 'pe')],
    spek: (p) => `Elektroda batang tembaga, resistansi pembumian RA ${p.prop.ra || 30} Ω (hasil ukur, contoh)`,
    elemen: (p) => [['Z', 'E', BUMI, [+p.prop.ra || 30, 0]]]
  };
  TIPE.gangguan = {
    nama: 'Titik gangguan', w: 70, h: 70, kendali: 'tuas', manual: true,
    t: [T('A', 20, 0), T('B', 50, 0)],
    spek: (p) => `Penghubung gangguan ${+p.prop.z ? String(p.prop.z).replace('.', ',') + ' Ω' : 'nol ohm'}: menutup = gangguan terjadi`,
    elemen: (p, st) => (st.on ? [['Z', 'A', 'B', [+p.prop.z || 0.01, 0], 'i']] : []),
    aksi(sim, p, st, aksi, nilai) { if (aksi !== 'tuas') return false; st.on = nilai != null ? !!nilai : !st.on; if (st.on) sim.tGangguan = sim.t; return true; }
  };
  function tickAlat(p, st, h, d, sim) {
    const hidup = st.on && sim.teg(p.id + '.L', p.id + '.N') > 150;
    st.tNyala = hidup ? (st.tNyala || 0) + d : 0;
    if (st.sentuh) {
      const v = sim.teg(p.id + '._B', BUMI), i = v / R_ORANG;
      st.vSentuh = v; st.iOrang = i;
      if (i > 0.01) st.tKejut = (st.tKejut || 0) + d;
      // Arus di atas ±30 mA yang mengalir lebih dari 0,2 s: berbahaya (penyederhanaan kurva efek arus pada tubuh).
      if (i > 0.03 && st.tKejut > 0.2 && !st.dikabari) { st.dikabari = true; sim.catat(`Bahaya: orang yang menyentuh badan -${p.id} dialiri ${Math.round(i * 1000)} mA (tegangan sentuh ${Math.round(v)} V).`, 'galat'); }
    } else { st.vSentuh = 0; st.iOrang = 0; }
  }
  TIPE.alat = {
    nama: 'Peralatan kelas I (badan logam)', w: 120, h: 90, kendali: 'tuas', beban: true, manual: true,
    t: [T('L', 30, 90, 'd'), T('N', 60, 90, 'n'), T('PE', 90, 90, 'pe')],
    spek: (p) => { const pr = p.prop; return `${pr.label || 'Peralatan'} ${pr.daya || 2000} W 230 V, badan logam ke PE${+pr.lonjakan > 1 ? `, arus awal ${pr.lonjakan}× selama ${String(pr.tl || 0.3).replace('.', ',')} s` : ''}${+pr.bocor > 0 ? `, arus bocor tetap ${pr.bocor} mA` : ''}${+pr.isolasi > 0 ? `, isolasi melemah ${(pr.isolasi / 1000).toFixed(1).replace('.', ',')} kΩ` : ''}`; },
    awal: (p) => ({ on: p.prop.on !== false }),
    elemen(p, st, o) {
      const pr = p.prop, e = [['S', 'PE', '_B']], R = VF * VF / (+pr.daya || 2000);
      if (o.ohm) {
        e.push(['Z', 'L', 'N', [R * 0.9, 0]]);
      } else if (st.on) {
        const lonjak = (+pr.lonjakan || 1) > 1 && (st.tNyala || 0) < (+pr.tl || 0.3);
        e.push(['Z', 'L', 'N', [lonjak ? R / pr.lonjakan : R, 0], 'i']);
        if (+pr.bocor > 0) e.push(['Z', 'L', '_B', [VF / (pr.bocor / 1000), 0], 'ib']);
      }
      if (+pr.isolasi > 0) e.push(['Z', 'L', '_B', [+pr.isolasi, 0], 'iso']);
      if (st.gangguan) e.push(['Z', 'L', '_B', [+pr.rf || 0.05, 0], 'ig']);
      if (st.sentuh && !o.ohm) e.push(['Z', '_B', BUMI, [R_ORANG, 0], 'io']);
      return e;
    },
    tick: tickAlat,
    aksi(sim, p, st, aksi, nilai) {
      if (aksi === 'sentuh') { st.sentuh = nilai != null ? !!nilai : !st.sentuh; st.dikabari = false; st.tKejut = 0; if (st.sentuh) sim.tGangguan = sim.t; return true; }
      if (aksi === 'gangguan') { st.gangguan = nilai != null ? !!nilai : !st.gangguan; if (st.gangguan) sim.tGangguan = sim.t; return true; }
      return false;
    },
    tombolSim: [
      { aksi: 'gangguan', label: (st) => (st.gangguan ? 'Pulihkan isolasi' : 'Buat gangguan isolasi') },
      { aksi: 'sentuh', label: (st) => (st.sentuh ? 'Lepas sentuhan' : 'Sentuh badan alat') }
    ]
  };
  TIPE.beban3 = {
    nama: 'Beban 3 fasa (pemanas)', w: 160, h: 90, kendali: 'tuas', beban: true, manual: true,
    t: [T('L1', 25, 90, 'd'), T('L2', 55, 90, 'd'), T('L3', 85, 90, 'd'), T('N', 115, 90, 'n'), T('PE', 145, 90, 'pe')],
    spek: (p) => `${p.prop.label || 'Pemanas 3 fasa'} ${p.prop.daya || 27} kW 400 V (bintang), ${Math.round((+p.prop.daya || 27) * 1000 / 3 / VF)} A per fasa`,
    awal: (p) => ({ on: p.prop.on !== false }),
    elemen(p, st, o) {
      const R = VF * VF / ((+p.prop.daya || 27) * 1000 / 3), e = [['S', 'PE', '_B']];
      if (st.on || o.ohm) ['L1', 'L2', 'L3'].forEach((f) => e.push(['Z', f, 'N', [R, 0], 'i' + f]));
      if (st.gangguan) e.push(['Z', 'L1', '_B', [+p.prop.rf || 0.05, 0], 'ig']);
      return e;
    },
    aksi(sim, p, st, aksi, nilai) { if (aksi === 'gangguan') { st.gangguan = nilai != null ? !!nilai : !st.gangguan; if (st.gangguan) sim.tGangguan = sim.t; return true; } return false; },
    tombolSim: [{ aksi: 'gangguan', label: (st) => (st.gangguan ? 'Pulihkan isolasi' : 'Gangguan L1 ke badan') }]
  };
  TIPE.penguji = {
    nama: 'Alat uji RCD', w: 120, h: 90, kendali: 'uji', manual: true,
    t: [T('L', 30, 0, 'd'), T('N', 60, 0, 'n'), T('PE', 90, 0, 'pe')],
    spek: (p) => `Penguji RCD: menyuntikkan ${String(+p.prop.kali || 1).replace('.', ',')} × ${p.prop.idn || 30} mA dari L ke PE dan mengukur waktu trip`,
    setelan: [{ k: 'kali', label: 'Arus uji (× IΔn)', pilih: [0.5, 1, 5] }, { k: 'idn', label: 'IΔn RCD yang diuji (mA)', pilih: [10, 30, 100, 300] }],
    awal: () => ({ hasil: [] }),
    elemen(p, st, o) {
      if (o.ohm || !st.uji) return [];
      const i = (+p.prop.kali || 1) * (+p.prop.idn || 30) / 1000;
      return [['Z', 'L', 'PE', [VF / i, 0], 'iu']];
    },
    aksi(sim, p, st, aksi) {
      if (aksi !== 'uji') return false;
      if (st.uji) return true;
      if (sim.teg(p.id + '.L', p.id + '.N') < 150) { sim.catat(`Penguji -${p.id}: tidak ada tegangan antara L dan N. Periksa sambungannya.`, 'info'); return true; }
      st.uji = true; st.tUji = 0; sim.tGangguan = sim.t; return true;
    },
    tick(p, st, h, d, sim) {
      if (!st.uji) return;
      const kali = +p.prop.kali || 1, v = sim.teg(p.id + '.L', p.id + '.N');
      if (v < 50 && st.tUji > 0) { st.uji = false; st.hasil.push({ kali, trip: true, ms: Math.round(st.tUji * 1000) }); sim.catat(`Uji RCD ${String(kali).replace('.', ',')} × IΔn: trip dalam ${Math.round(st.tUji * 1000)} ms.`, 'info'); return; }
      st.tUji += d;
      if (st.tUji >= (kali < 1 ? 1 : 0.5)) { st.uji = false; st.hasil.push({ kali, trip: false, ms: null }); sim.catat(`Uji RCD ${String(kali).replace('.', ',')} × IΔn: tidak trip dalam ${kali < 1 ? 1000 : 500} ms.`, kali < 1 ? 'info' : 'peringatan'); }
      if (st.hasil.length > 8) st.hasil.shift();
    },
    tombolSim: [{ aksi: 'uji', label: (st, p) => `Jalankan uji ${String(+p.prop.kali || 1).replace('.', ',')} × IΔn` }]
  };

  /* ---------- Kondisi uji misi ---------- */
  KONDISI.alat = (sim, k) => { const st = sim.st[k.alat]; const on = !!st.on && sim.teg(k.alat + '.L', k.alat + '.N') >= 0.8 * VF; return on === k.nyala; };
  KONDISI.sentuh = (sim, k) => sim.teg(k.sentuh + '._B', BUMI) <= k.maks;
  KONDISI.tidakTrip = (sim, k) => !sim.st[k.tidakTrip].trip;
  KONDISI.putusDalam = (sim, k) => { const st = sim.st[k.putusDalam]; return !!st.trip && st.tTrip != null && sim.tGangguan != null && st.tTrip - sim.tGangguan <= k.maks + 1e-6; };
  KONDISI.ujiRcd = (sim, k) => {
    const hs = (sim.st[k.ujiRcd].hasil || []).filter((x) => x.kali === k.kali); const h = hs[hs.length - 1];
    if (!h) return false;
    if (k.tanpaTrip) return !h.trip;
    return h.trip && h.ms <= k.maks * 1000;
  };
  KONDISI.arusSisa = (sim, k) => { const v = sim.st[k.arusSisa].residu || 0; return (k.maks == null || v <= k.maks) && (k.min == null || v >= k.min); };

  M.KURVA = KURVA;
  M.MAGNET_PROTEKSI = MAGNET;
  M.KHA = KHA;
  M.BUMI = BUMI;
  M.kurvaPengaman = (r) => r.parts.filter((p) => TIPE[p.tipe] && TIPE[p.tipe].kurva).flatMap((p) => TIPE[p.tipe].kurva(p).map((k) => Object.assign({ id: p.id }, k)));
  M.kurvaSisa = (r) => r.parts.filter((p) => TIPE[p.tipe] && TIPE[p.tipe].kurvaSisa).flatMap((p) => TIPE[p.tipe].kurvaSisa(p).map((k) => Object.assign({ id: p.id }, k)));
  if (typeof module !== 'undefined' && module.exports) module.exports = M;
})(typeof window !== 'undefined' ? window : globalThis);
