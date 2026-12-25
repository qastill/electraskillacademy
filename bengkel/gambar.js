/* Bengkel Listrik Electra — gambar meja kerja (SVG).
 * Semua komponen digambar sendiri untuk Electra: bentuknya mengikuti perangkat
 * yang umum di panel Indonesia (MCB rel DIN, kontaktor dengan blok bantu, TOR,
 * tombol 22 mm di kotak kendali kuning, motor induksi bersirip), tanpa merek.
 *
 *   BengkelGambar.tataPanel(parts)  menata komponen misi seperti panel nyata
 *   BengkelGambar.meja(r, opsi)     isi <svg> untuk meja kerja atau gambar kerja
 */
(function (root) {
  'use strict';
  const M = root.BengkelMesin || (typeof require === 'function' ? require('./mesin.js') : null);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const PANEL = new Set(['mcb1', 'mcb3', 'kontaktor', 'ol', 'timer', 'timerOff', 'rpf', 'rel', 'mcbk1', 'mcbk3', 'sekring', 'rcd', 'rcbo', 'mccb', 'pmt']);
  const PINTU = new Set(['tombolNO', 'tombolNC', 'tombol2', 'darurat', 'selektor2', 'selektor3', 'pilot']);
  const SUMBER = new Set(['pln3', 'pln1', 'genset', 'trafoTN', 'trafoTT', 'trafoTN3']);
  const urutTag = (a, b) => a.id.localeCompare(b.id, 'id', { numeric: true });
  const TP = (p) => M.TIPE[p.tipe];

  /* ---------- Tata letak panel ----------
     Sumber di atas, pelat panel di tengah (baris proteksi, baris kontaktor,
     baris TOR + rel N), kotak tombol di samping kanan, motor di bawah panel. */
  const ROW_A = 200, JARAK_BARIS = 130;
  function tataPanel(parts) {
    // Misi Lab Proteksi menyusun letak sendiri (sumber, PHB, kabel, beban dari atas ke bawah).
    if (parts.some((p) => TP(p).manual)) return parts;
    const ambil = (f) => parts.filter(f).sort(urutTag);
    const sumber = ambil((p) => SUMBER.has(p.tipe));
    const urutA = { mcb3: 0, mcb1: 1, rpf: 2, timer: 3, timerOff: 3 };
    const barisA = parts.filter((p) => p.tipe in urutA).sort((a, b) => (urutA[a.tipe] - urutA[b.tipe]) || urutTag(a, b));
    const kont = ambil((p) => p.tipe === 'kontaktor');
    const ol = ambil((p) => p.tipe === 'ol');
    const rel = ambil((p) => p.tipe === 'rel');
    const tombol = ambil((p) => PINTU.has(p.tipe) && p.tipe !== 'pilot');
    const pilot = ambil((p) => p.tipe === 'pilot');
    const motor = ambil((p) => TP(p).motor);
    const instal = ambil((p) => ['saklar', 'tukar', 'lampu'].includes(p.tipe)).sort((a, b) => (a.tipe === 'lampu') - (b.tipe === 'lampu') || urutTag(a, b));
    const tangki = ambil((p) => p.tipe === 'pelampung');
    const X0 = 70;
    // Sumber
    let x = X0;
    sumber.forEach((p) => { p.x = x; p.y = 0; x += TP(p).w + 70; });
    // Baris A: proteksi dan modul
    x = X0;
    barisA.forEach((p) => { p.x = x; p.y = ROW_A; x += TP(p).w + 26; });
    let kanan = x;
    const tinggiA = Math.max(110, ...barisA.map((p) => TP(p).h));
    const rowB = ROW_A + tinggiA + JARAK_BARIS;
    // Baris B: kontaktor
    x = X0;
    kont.forEach((p) => { p.x = x; p.y = rowB; x += TP(p).w + 40; });
    kanan = Math.max(kanan, x);
    const rowC = rowB + 130 + JARAK_BARIS;
    // Baris C: TOR tepat di bawah kontaktornya (kutub 2-4-6 segaris dengan 1-3-5 TOR), lalu rel N
    x = X0;
    ol.forEach((p, i) => { const k = kont[i] || kont[0]; p.x = k ? k.x + 25 : x; p.y = rowC; x = p.x + TP(p).w + 40; });
    const adaC = ol.length > 0;
    // Rel N: di baris TOR bila ada, kalau tidak di samping kontaktor (jangan menghalangi motor di bawah)
    const kananK = kont.length ? kont[kont.length - 1].x + 175 + 40 : X0;
    const yRel = adaC ? rowC + 40 : kont.length ? rowB + 60 : rowB;
    if (!adaC && kont.length) x = kananK;
    rel.forEach((p) => { p.x = x; p.y = yRel; x = p.x + TP(p).w + 40; });
    kanan = Math.max(kanan, x);
    // Instalasi rumah: MCB, saklar, dan lampu sebaris di papan instalasi
    const modeInstal = !kont.length && !motor.length;
    x = modeInstal ? (barisA.length ? kanan + 50 : X0) : X0;
    const rowI = modeInstal ? ROW_A : rowC + 160;
    instal.forEach((p) => { p.x = x; p.y = rowI + (p.tipe === 'lampu' ? -20 : 0); x += TP(p).w + 80; });
    if (modeInstal) kanan = Math.max(kanan, x);
    // Kotak tombol di kanan panel
    const xPintu = kanan + 110;
    x = xPintu;
    tombol.forEach((p) => { p.x = x; p.y = ROW_A + 20; x += TP(p).w + 24; });
    let x2 = xPintu;
    pilot.forEach((p) => { p.x = x2; p.y = rowB + 10; x2 += TP(p).w + 26; });
    const kananPintu = Math.max(x, x2);
    tangki.forEach((p) => { p.x = Math.max(kananPintu + 60, xPintu); p.y = ROW_A; });
    // Motor di bawah panel, segaris dengan keluaran TOR atau kontaktornya
    const yMotor = (adaC ? rowC + 100 : kont.length ? rowB + 130 : ROW_A + tinggiA) + 150;
    motor.forEach((p, i) => {
      const o = ol[i], k = kont[i], f = barisA.find((b) => b.tipe === 'mcb3');
      const ux = TP(p).t[0].x;
      if (o) p.x = o.x + 20 - ux; else if (k) p.x = k.x + 45 - ux; else if (f) p.x = f.x + 20 - ux; else p.x = X0 + i * 200;
      if (i > 0 && !o && !k) p.x = motor[i - 1].x + TP(motor[i - 1]).w + 80;
      p.y = yMotor;
    });
    return parts;
  }

  /* ---------- Bantu geometri ---------- */
  function posTerm(r, t) {
    const [pid, tn] = t.split('.'); const p = r.parts.find((x) => x.id === pid); if (!p) return null;
    const tp = TP(p), d = tp.t.find((x) => x.nama === tn); if (!d) return null;
    const arah = d.y <= 0 ? [0, -1] : d.y >= tp.h ? [0, 1] : d.x <= 0 ? [-1, 0] : [1, 0];
    return { x: p.x + d.x, y: p.y + d.y, arah };
  }
  function batas(parts, pad) {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    parts.forEach((p) => { const t = TP(p); x0 = Math.min(x0, p.x); y0 = Math.min(y0, p.y - (SUMBER.has(p.tipe) ? 30 : 30)); x1 = Math.max(x1, p.x + t.w); y1 = Math.max(y1, p.y + t.h + (t.motor ? 34 : 14)); });
    if (!isFinite(x0)) return { x: 0, y: 0, w: 1200, h: 800 };
    pad = pad || 0;
    return { x: x0 - pad, y: y0 - pad, w: x1 - x0 + 2 * pad, h: y1 - y0 + 2 * pad };
  }
  // Kotak halangan tiap komponen (sesuai yang digambar, termasuk kotak terminal motor)
  function kotak(p) {
    const tp = TP(p);
    let x0 = p.x, y0 = p.y, x1 = p.x + tp.w, y1 = p.y + tp.h;
    if (SUMBER.has(p.tipe)) y0 -= 14;
    if (tp.motor) { y0 -= 12; if (p.tipe === 'motor6') y1 += 12; }
    if (PINTU.has(p.tipe)) { y0 += 4; y1 -= 4; }
    return { id: p.id, x0: x0 - 3, y0: y0 + 1, x1: x1 + 3, y1: y1 - 1 };
  }
  // Pita mendatar komponen: kabel mendatar hanya lewat di sela pita (di duct antarbaris)
  function pita(parts) {
    const iv = parts.map((p) => {
      const tp = TP(p);
      const atas = PINTU.has(p.tipe) ? 44 : SUMBER.has(p.tipe) ? 34 : tp.motor ? 30 : 26;
      const bawah = PINTU.has(p.tipe) ? 30 : tp.motor ? 34 : 16;
      return [p.y - atas, p.y + tp.h + bawah];
    }).sort((a, b) => a[0] - b[0]);
    const hasil = [];
    iv.forEach(([a, b]) => { const l = hasil[hasil.length - 1]; if (l && a <= l[1]) l[1] = Math.max(l[1], b); else hasil.push([a, b]); });
    return hasil;
  }

  /* ---------- Rute kabel siku lewat duct ----------
     Tiap kabel: turun/naik dari terminal ke lajur (sela antarbaris), mendatar, lalu ke terminal
     tujuan. Bila satu lajur tidak cukup, kabel pindah lajur lewat lorong tegak yang bebas
     komponen. Dipilih rute terpendek (tiap belokan diberi biaya). Kabel yang berbagi lajur
     dibagi ke jalur-jalur sejajar supaya tidak saling menimpa. */
  let cacheRute = { kunci: '', nilai: null };
  function ruteSemua(r) {
    const kunci = r.parts.map((p) => p.id + p.x + ',' + p.y).join('|') + '#' + r.wires.map((w) => w.id + w.a + w.b).join('|');
    if (cacheRute.kunci === kunci) return cacheRute.nilai;
    const boxes = r.parts.map(kotak);
    const pb = pita(r.parts);
    const lajur = [];
    if (pb.length) lajur.push({ y: pb[0][0] - 24, ruang: 40 });
    for (let i = 1; i < pb.length; i++) lajur.push({ y: (pb[i - 1][1] + pb[i][0]) / 2, ruang: (pb[i][0] - pb[i - 1][1]) / 2 - 4 });
    if (pb.length) lajur.push({ y: pb[pb.length - 1][1] + 24, ruang: 40 });
    // Calon lorong tegak: di sisi tiap komponen, di tepi pelat panel, dan di luar semuanya
    const pan = r.parts.filter((p) => PANEL.has(p.tipe)), bp = batas(pan.length ? pan : r.parts, 0), semua = batas(r.parts, 0);
    const lorong = new Set([bp.x - 28, bp.x + bp.w + 30, semua.x - 40, semua.x + semua.w + 40]);
    boxes.forEach((b) => { lorong.add(Math.round(b.x0 - 12)); lorong.add(Math.round(b.x1 + 12)); });
    const kandidat = [...lorong];
    const tegakBebas = (x, ya, yb, kecuali) => {
      const lo = Math.min(ya, yb), hi = Math.max(ya, yb);
      return !boxes.some((b) => b.id !== kecuali && x > b.x0 && x < b.x1 && hi > b.y0 && lo < b.y1);
    };
    const hasil = {};
    const segH = [], segV = [];
    r.wires.forEach((w) => {
      const a = posTerm(r, w.a), b = posTerm(r, w.b); if (!a || !b) return;
      const ia = w.a.split('.')[0], ib = w.b.split('.')[0];
      const ujung = (t) => (t.arah[0] ? { x: t.x + t.arah[0] * 16, y: t.y } : { x: t.x, y: t.y });
      const a1 = ujung(a), b1 = ujung(b);
      const boleh = (t, L) => (t.arah[1] < 0 ? L.y < t.y - 8 : t.arah[1] > 0 ? L.y > t.y + 8 : true);
      const naik = (t, t1, L, id) => boleh(t, L) && tegakBebas(t1.x, t1.y, L.y, id);
      const la = lajur.filter((L) => naik(a, a1, L, ia)), lb = lajur.filter((L) => naik(b, b1, L, ib));
      let best = null;
      la.forEach((L) => {
        if (lb.includes(L)) {
          const c = Math.abs(a1.y - L.y) + Math.abs(a1.x - b1.x) + Math.abs(b1.y - L.y) + 40;
          if (!best || c < best.c) best = { c, La: L, Lb: L, cx: null };
        }
      });
      la.forEach((La) => lb.forEach((Lb) => {
        if (La === Lb) return;
        kandidat.forEach((cx) => {
          if (!tegakBebas(cx, La.y, Lb.y, null)) return;
          const c = Math.abs(a1.y - La.y) + Math.abs(a1.x - cx) + Math.abs(La.y - Lb.y) + Math.abs(cx - b1.x) + Math.abs(Lb.y - b1.y) + 80;
          if (!best || c < best.c) best = { c, La, Lb, cx };
        });
      }));
      if (!best) { hasil[w.id] = { a, b, a1, b1, polos: true }; return; }
      const rr = { a, b, a1, b1, La: best.La, Lb: best.Lb, cx: best.cx, offA: 0, offB: 0, offX: 0 };
      hasil[w.id] = rr;
      if (best.cx == null) segH.push({ L: best.La, x0: Math.min(a1.x, b1.x), x1: Math.max(a1.x, b1.x), set: (o) => { rr.offA = rr.offB = o; } });
      else {
        segH.push({ L: best.La, x0: Math.min(a1.x, best.cx), x1: Math.max(a1.x, best.cx), set: (o) => { rr.offA = o; } });
        segH.push({ L: best.Lb, x0: Math.min(b1.x, best.cx), x1: Math.max(b1.x, best.cx), set: (o) => { rr.offB = o; } });
        segV.push({ L: best.cx, x0: Math.min(best.La.y, best.Lb.y), x1: Math.max(best.La.y, best.Lb.y), set: (o) => { rr.offX = o; } });
      }
    });
    // Bagi jalur sejajar: segmen yang bertumpuk di lajur yang sama diberi lintasan berbeda
    const bagi = (segs, ruangDari) => {
      const grup = new Map();
      segs.forEach((s) => { const k = typeof s.L === 'number' ? s.L : s.L.y; if (!grup.has(k)) grup.set(k, []); grup.get(k).push(s); });
      grup.forEach((gs) => {
        gs.sort((u, v) => u.x0 - v.x0 || u.x1 - v.x1);
        const akhir = [];
        gs.forEach((s) => { let i = akhir.findIndex((e) => e < s.x0 - 6); if (i < 0) { i = akhir.length; akhir.push(0); } akhir[i] = s.x1; s.trek = i; });
        const n = akhir.length, ruang = ruangDari(gs[0]);
        const jarak = Math.max(2.5, Math.min(6, (2 * ruang) / Math.max(1, n)));
        gs.forEach((s) => s.set((s.trek - (n - 1) / 2) * jarak));
      });
    };
    bagi(segH, (s) => s.L.ruang);
    bagi(segV, () => 14);
    const nilai = {};
    Object.keys(hasil).forEach((id) => {
      const h = hasil[id];
      let ts;
      if (h.polos) ts = [h.a, h.a1, { x: h.a1.x, y: (h.a1.y + h.b1.y) / 2 }, { x: h.b1.x, y: (h.a1.y + h.b1.y) / 2 }, h.b1, h.b];
      else if (h.cx == null) { const y = h.La.y + h.offA; ts = [h.a, h.a1, { x: h.a1.x, y }, { x: h.b1.x, y }, h.b1, h.b]; }
      else {
        const ya = h.La.y + h.offA, yb = h.Lb.y + h.offB, cx = h.cx + h.offX;
        ts = [h.a, h.a1, { x: h.a1.x, y: ya }, { x: cx, y: ya }, { x: cx, y: yb }, { x: h.b1.x, y: yb }, h.b1, h.b];
      }
      nilai[id] = ts.filter((p, i, arr) => i === 0 || Math.abs(p.x - arr[i - 1].x) > 0.5 || Math.abs(p.y - arr[i - 1].y) > 0.5);
    });
    cacheRute = { kunci, nilai };
    return nilai;
  }
  function jalurBulat(ts, R) {
    if (ts.length < 2) return '';
    let d = `M${ts[0].x.toFixed(1)} ${ts[0].y.toFixed(1)}`;
    for (let i = 1; i < ts.length - 1; i++) {
      const p = ts[i - 1], q = ts[i], n = ts[i + 1];
      const l1 = Math.hypot(q.x - p.x, q.y - p.y), l2 = Math.hypot(n.x - q.x, n.y - q.y);
      const rr = Math.min(R, l1 / 2, l2 / 2);
      const s = { x: q.x - (q.x - p.x) / l1 * rr, y: q.y - (q.y - p.y) / l1 * rr }, e = { x: q.x + (n.x - q.x) / l2 * rr, y: q.y + (n.y - q.y) / l2 * rr };
      d += ` L${s.x.toFixed(1)} ${s.y.toFixed(1)} Q${q.x.toFixed(1)} ${q.y.toFixed(1)} ${e.x.toFixed(1)} ${e.y.toFixed(1)}`;
    }
    const z = ts[ts.length - 1];
    return d + ` L${z.x.toFixed(1)} ${z.y.toFixed(1)}`;
  }
  function jalurLentur(a, b) {
    const L = 70, a1 = { x: a.x + a.arah[0] * L, y: a.y + a.arah[1] * L }, b1 = { x: b.x + b.arah[0] * L, y: b.y + b.arah[1] * L };
    return `M${a.x} ${a.y} C${a1.x} ${a1.y} ${b1.x} ${b1.y} ${b.x} ${b.y}`;
  }

  /* ---------- Bahan gambar ---------- */
  const DEFS = `<defs>
    <linearGradient id="bk-putih" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f4f4f1"/><stop offset=".55" stop-color="#ffffff"/><stop offset="1" stop-color="#dcddd8"/></linearGradient>
    <linearGradient id="bk-abu" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cfd2cd"/><stop offset=".5" stop-color="#e6e8e4"/><stop offset="1" stop-color="#bfc3bd"/></linearGradient>
    <linearGradient id="bk-gelap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a505c"/><stop offset="1" stop-color="#262a32"/></linearGradient>
    <linearGradient id="bk-motor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b8bd0"/><stop offset=".45" stop-color="#3466ad"/><stop offset="1" stop-color="#1d3f74"/></linearGradient>
    <linearGradient id="bk-genset" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f7a4f"/><stop offset="1" stop-color="#244a30"/></linearGradient>
    <linearGradient id="bk-rel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef0f2"/><stop offset=".45" stop-color="#a9b0b8"/><stop offset=".6" stop-color="#c9ced4"/><stop offset="1" stop-color="#8c939b"/></linearGradient>
    <linearGradient id="bk-tembaga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1cf86"/><stop offset=".5" stop-color="#c8963e"/><stop offset="1" stop-color="#9b6f27"/></linearGradient>
    <linearGradient id="bk-tuas" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b5a78"/><stop offset="1" stop-color="#1f2a40"/></linearGradient>
    <linearGradient id="bk-plat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3f4f1"/><stop offset="1" stop-color="#e2e4df"/></linearGradient>
    <linearGradient id="bk-kuning" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7cf3d"/><stop offset="1" stop-color="#e0ad16"/></linearGradient>
    <radialGradient id="bk-sekrup" cx=".35" cy=".35" r=".75"><stop offset="0" stop-color="#fff3c4"/><stop offset=".45" stop-color="#d9ad4e"/><stop offset="1" stop-color="#8a6420"/></radialGradient>
    <radialGradient id="bk-krom" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#c3c8ce"/><stop offset="1" stop-color="#6e757d"/></radialGradient>
    <radialGradient id="bk-kilau" cx=".35" cy=".3" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <filter id="bk-bayang" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#1b2030" flood-opacity=".22"/></filter>
    <filter id="bk-pendar" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="6"/></filter>
    <pattern id="bk-pe" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="14" fill="#2f9e44"/><rect x="7" width="7" height="14" fill="#f0c419"/></pattern>
    <pattern id="bk-titik" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#d3d6cf"/></pattern>
    <pattern id="bk-alur" width="12" height="28" patternUnits="userSpaceOnUse"><rect width="12" height="28" fill="#9da3a9"/><rect x="2" y="4" width="8" height="20" rx="1.5" fill="#7c838a"/></pattern>
  </defs>`;
  const WARNA_TOMBOL = { hijau: ['#56c46f', '#1f8a3c'], merah: ['#f0605a', '#b3211b'], hitam: ['#5b6068', '#1c1f24'] };
  const WARNA_PILOT = { hijau: '#3ccf6e', merah: '#ff5a4d', kuning: '#ffd23f', putih: '#ffffff', biru: '#4aa3ff' };
  const t = (x, y, s, o) => `<text x="${x}" y="${y}" font-size="${o && o.s || 9}" text-anchor="${o && o.a || 'middle'}" fill="${o && o.f || '#3b3f4c'}" font-weight="${o && o.w || 500}" font-family="${o && o.m ? 'JetBrains Mono,ui-monospace,monospace' : 'Inter,system-ui,sans-serif'}">${s}</text>`;

  function badan(p, st, mono) {
    const tp = TP(p), w = tp.w, h = tp.h, pr = p.prop || {};
    const G = (id, f) => (mono ? (f || '#fff') : `url(#${id})`);
    const garis = mono ? '#000' : '#9da19a';
    let g = '';
    const on = st && st.on;
    const khusus = badanProteksi(p, st, mono, G, garis);
    if (khusus != null) return g + khusus;
    switch (tp.gambarSeperti || p.tipe) {
      case 'pln3': case 'pln1': case 'genset': {
        const gen = p.tipe === 'genset', mati = st && (gen ? !st.jalan : st.padam);
        g += `<rect x="0" y="-14" width="${w}" height="${h + 14}" rx="9" fill="${mono ? '#fff' : (gen ? 'url(#bk-genset)' : 'url(#bk-gelap)')}" stroke="${mono ? '#000' : '#1a1d24'}" stroke-width="1.2"/>`;
        if (gen && !mono) for (let i = 0; i < 9; i++) g += `<rect x="${w - 70 + i * 7}" y="-4" width="3" height="30" rx="1" fill="#1d3a26"/>`;
        const lw = p.tipe === 'pln1' ? 70 : 104;
        g += `<rect x="10" y="-6" width="${lw}" height="28" rx="4" fill="${mono ? '#fff' : '#0d1510'}" stroke="${mono ? '#000' : '#000'}"/>`;
        const teks = mati ? (gen ? 'MATI' : 'PADAM') : (p.tipe === 'pln1' ? '230 V' : (gen ? '400 V' : '230/400 V'));
        g += t(10 + lw / 2, 13, teks, { s: p.tipe === 'pln1' ? 12 : 12, f: mono ? '#000' : (mati ? '#5d6b60' : '#7dff9b'), w: 700, m: 1 });
        if (!mono) g += `<circle cx="${w - 14}" cy="0" r="4" fill="${mati ? '#5a5f66' : (gen ? '#ffd23f' : '#45e070')}"/>`;
        g += t(p.tipe === 'pln1' ? w - 14 : 10 + lw + 16, p.tipe === 'pln1' ? 36 : 12, gen ? 'GENSET' : 'PLN', { s: 10, f: mono ? '#000' : '#e9e3cf', w: 700, a: p.tipe === 'pln1' ? 'end' : 'start' });
        g += t(10 + lw + 16, 26, p.tipe === 'pln1' ? '' : '50 Hz', { s: 9, f: mono ? '#000' : '#aeb4c0', a: 'start' });
        if (st && st.hilang) g += t(w / 2, -20, `fasa ${st.hilang} hilang`, { s: 10, f: '#d9480f', w: 700 });
        break;
      }
      case 'mcb1': case 'mcb3': {
        g += `<rect x="0" y="2" width="${w}" height="${h - 4}" rx="4" fill="${G('bk-putih')}" stroke="${garis}"/>`;
        if (!mono) { g += `<rect x="1" y="3" width="${w - 2}" height="22" rx="3" fill="#e9eae6"/><rect x="1" y="${h - 25}" width="${w - 2}" height="22" rx="3" fill="#e9eae6"/>`; for (let i = 1; i < (p.tipe === 'mcb3' ? 3 : 1); i++) g += `<line x1="${i * w / 3}" y1="4" x2="${i * w / 3}" y2="${h - 4}" stroke="#d3d5cf"/>`; }
        g += t(w / 2, 34, `${pr.kurva || 'C'}${pr.rating || (p.tipe === 'mcb3' ? 16 : 6)}`, { s: 10, w: 700, f: mono ? '#000' : '#1d2230' });
        const lx = p.tipe === 'mcb3' ? 10 : 9, lw = w - 2 * lx;
        g += `<rect x="${lx - 2}" y="39" width="${lw + 4}" height="34" rx="2" fill="${mono ? '#fff' : '#2a2e35'}" stroke="${mono ? '#000' : 'none'}"/>`;
        g += `<rect x="${lx}" y="${on ? 41 : 57}" width="${lw}" height="14" rx="2" fill="${G('bk-tuas', '#ddd')}" stroke="${mono ? '#000' : '#101522'}" stroke-width=".8"/>`;
        if (!mono) g += `<rect x="${w / 2 - 6}" y="77" width="12" height="5" rx="1" fill="${st && st.trip ? '#f08a24' : on ? '#d8322a' : '#2f9e44'}"/>`;
        if (st && st.trip) g += t(w / 2, -18, 'TRIP', { s: 9, f: '#d9480f', w: 700 });
        break;
      }
      case 'kontaktor': {
        const tarik = st && (st.tarik || st.lengket);
        g += `<rect x="0" y="2" width="${w}" height="${h - 4}" rx="5" fill="${G('bk-putih')}" stroke="${garis}"/>`;
        if (!mono) {
          g += `<rect x="1" y="3" width="${w - 2}" height="24" rx="4" fill="#e7e8e4"/><rect x="1" y="${h - 27}" width="${w - 2}" height="24" rx="4" fill="#e7e8e4"/>`;
          g += `<line x1="30" y1="4" x2="30" y2="${h - 4}" stroke="#d0d2cc"/><line x1="108" y1="4" x2="108" y2="${h - 4}" stroke="#c4c7c1" stroke-width="1.5"/>`;
          g += `<rect x="112" y="34" width="58" height="62" rx="4" fill="#eef0eb" stroke="#d0d2cc"/>`;
          g += t(141, 90, 'BANTU', { s: 7, f: '#8a8f99', w: 600 });
        }
        g += `<rect x="38" y="34" width="64" height="62" rx="5" fill="${mono ? '#fff' : '#f7f7f4'}" stroke="${mono ? '#000' : '#cfd1cb'}"/>`;
        g += `<rect x="56" y="42" width="28" height="24" rx="2" fill="${mono ? '#fff' : '#22262d'}" stroke="${mono ? '#000' : 'none'}"/>`;
        if (!mono) g += `<rect x="59" y="${tarik ? 45 : 54}" width="22" height="9" rx="1" fill="${st && st.getar ? '#f08a24' : tarik ? '#f2c230' : '#7a7f88'}"/>`;
        g += t(70, 82, '230 V AC', { s: 8, f: mono ? '#000' : '#5b6072' });
        if (st && st.terbakar) g += t(w / 2, h + 26, 'KUMPARAN TERBAKAR', { s: 9, f: '#c0392b', w: 700 });
        else if (st && st.getar) g += t(w / 2, h + 26, 'BERGETAR', { s: 9, f: '#d9480f', w: 700 });
        else if (st && st.lengket) g += t(w / 2, h + 26, 'KONTAK LENGKET', { s: 9, f: '#d9480f', w: 700 });
        break;
      }
      case 'ol': {
        g += `<rect x="0" y="2" width="${w}" height="${h - 4}" rx="5" fill="${G('bk-abu')}" stroke="${garis}"/>`;
        if (!mono) g += `<rect x="1" y="3" width="${w - 2}" height="22" rx="4" fill="#d9dbd6"/><rect x="1" y="${h - 25}" width="${w - 2}" height="22" rx="4" fill="#d9dbd6"/>`;
        g += `<circle cx="28" cy="50" r="13" fill="${mono ? '#fff' : '#2f6fd6'}" stroke="${mono ? '#000' : '#1b4a99'}"/><line x1="28" y1="50" x2="28" y2="40" stroke="#fff" stroke-width="2.5" stroke-linecap="round" transform="rotate(${Math.min(120, (+pr.ir || 1) * 6) - 60} 28 50)"/>`;
        g += t(64, 47, `Ir ${String(pr.ir).replace('.', ',')} A`, { s: 10, w: 700, a: 'start', f: mono ? '#000' : '#1d2230' });
        const trip = st && st.trip;
        g += `<rect x="62" y="53" width="34" height="11" rx="2" fill="${mono ? '#fff' : trip ? '#f08a24' : '#c9ccc6'}" stroke="${mono ? '#000' : 'none'}"/>` + t(79, 61.5, trip ? 'TRIP' : 'OK', { s: 7, w: 700, f: mono ? '#000' : trip ? '#fff' : '#596070' });
        if (!mono) {
          g += `<circle cx="110" cy="46" r="7" fill="#2f6fd6" stroke="#1b4a99"/><circle cx="128" cy="46" r="5" fill="#d8322a"/>`;
          const panas = st ? Math.min(1, st.panas / 1.25) : 0;
          g += `<rect x="102" y="58" width="32" height="5" rx="2.5" fill="#bfc2bb"/><rect x="102" y="58" width="${(32 * panas).toFixed(1)}" height="5" rx="2.5" fill="${panas > .8 ? '#c0392b' : '#e0a030'}"/>`;
        }
        break;
      }
      case 'motor3': case 'motor6': {
        const m6 = p.tipe === 'motor6';
        const bx = m6 ? 100 : 6, bw = m6 ? 58 : 92, by = m6 ? 12 : 24, bh = m6 ? 86 : 56;
        g += `<rect x="${m6 ? 108 : 14}" y="${by + bh - 2}" width="${m6 ? 46 : 92}" height="10" rx="2" fill="${mono ? '#fff' : '#22406e'}" stroke="${mono ? '#000' : 'none'}"/>`;
        g += `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="12" fill="${G('bk-motor')}" stroke="${mono ? '#000' : '#163460'}"/>`;
        if (!mono) for (let i = 0; i < (m6 ? 6 : 7); i++) {
          if (m6) g += `<line x1="${bx + 8 + i * 8}" y1="${by + 8}" x2="${bx + 8 + i * 8}" y2="${by + bh - 8}" stroke="#163460" stroke-opacity=".45"/>`;
          else g += `<line x1="${bx + 8}" y1="${by + 7 + i * 7}" x2="${bx + bw - 8}" y2="${by + 7 + i * 7}" stroke="#163460" stroke-opacity=".45"/>`;
        }
        if (!m6) { g += `<rect x="40" y="40" width="34" height="20" rx="2" fill="${mono ? '#fff' : '#dfe4ea'}" stroke="${mono ? '#000' : '#9aa3ad'}"/>` + t(57, 53, `${pr.kw || 5.5} kW`, { s: 7.5, w: 700, f: '#1d2230' }); }
        // Kotak terminal
        if (m6) g += `<rect x="2" y="-12" width="112" height="134" rx="6" fill="${mono ? '#fff' : '#30353f'}" stroke="${mono ? '#000' : '#1a1d24'}"/>` + t(58, 58, 'Kotak terminal', { s: 8, f: mono ? '#000' : '#9aa1ad' });
        else g += `<rect x="14" y="-12" width="92" height="34" rx="5" fill="${mono ? '#fff' : '#30353f'}" stroke="${mono ? '#000' : '#1a1d24'}"/>`;
        // Poros dan kopling berputar
        const px = m6 ? bx + bw : bx, sisi = m6 ? 1 : -1, cy = by + bh / 2;
        g += `<rect x="${m6 ? px : px - 14}" y="${cy - 5}" width="14" height="10" fill="${mono ? '#fff' : '#aab1b8'}" stroke="${mono ? '#000' : '#6c737a'}"/>`;
        const kx = px + sisi * 20;
        g += `<circle cx="${kx}" cy="${cy}" r="11" fill="${mono ? '#fff' : '#c7ccd2'}" stroke="${mono ? '#000' : '#6c737a'}"/>`;
        if (!mono) g += `<g transform="rotate(${((st && st._sudut) || 0).toFixed(1)} ${kx} ${cy})"><rect x="${kx - 2}" y="${cy - 11}" width="4" height="22" fill="#c9a96e"/><rect x="${kx - 11}" y="${cy - 2}" width="22" height="4" fill="#7d858d"/></g>`;
        if (st && !mono) {
          const ky = h + 30;
          if (st.arah) g += t(w / 2, ky, `${st.arah === 'maju' ? '↻ maju' : '↺ mundur'}${st.hubung === 'bintang' ? ' · bintang (Y)' : st.hubung === 'segitiga' ? ' · segitiga (Δ)' : ''}`, { s: 10, w: 700, f: '#1a1d2e' });
          else if (st.berdengung) g += t(w / 2, ky, 'berdengung, tidak berputar', { s: 10, w: 700, f: '#c0392b' });
        }
        break;
      }
      case 'tombolNO': case 'tombolNC': case 'tombol2': case 'darurat': {
        const cx = w / 2, cy = 31, tekan = st && st.tekan;
        g += `<rect x="3" y="6" width="${w - 6}" height="${h - 12}" rx="6" fill="${mono ? '#fff' : '#2b2f36'}" stroke="${mono ? '#000' : '#15181d'}"/>`;
        if (p.tipe === 'darurat') { g += `<circle cx="${cx}" cy="${cy}" r="20" fill="${mono ? '#fff' : '#f2c230'}" stroke="${mono ? '#000' : '#b58a10'}"/>`; }
        g += `<circle cx="${cx}" cy="${cy}" r="${p.tipe === 'darurat' ? 17 : 15}" fill="${G('bk-krom')}" stroke="${mono ? '#000' : '#5d646c'}"/>`;
        const wn = WARNA_TOMBOL[tp.warna] || WARNA_TOMBOL.hitam, rh = (p.tipe === 'darurat' ? 14 : 11.5) - (tekan ? 1.5 : 0);
        if (!mono) g += `<circle cx="${cx}" cy="${cy}" r="${rh}" fill="${tekan ? wn[1] : wn[0]}" stroke="${wn[1]}" stroke-width="1.5"/><circle cx="${cx}" cy="${cy}" r="${rh}" fill="url(#bk-kilau)" opacity="${tekan ? .3 : 1}"/>`;
        else g += t(cx, cy + 3, { tombolNO: 'NO', tombolNC: 'NC', tombol2: 'NO/NC', darurat: 'E' }[p.tipe], { s: 8 });
        break;
      }
      case 'selektor2': case 'selektor3': {
        const cx = w / 2, cy = 34, pos = st ? st.pos : (pr.pos != null ? +pr.pos : (tp.posisi.length === 3 ? 1 : 0));
        const sud = tp.posisi.length === 3 ? [-45, 0, 45] : [-40, 40];
        g += `<rect x="3" y="6" width="${w - 6}" height="${h - 12}" rx="6" fill="${mono ? '#fff' : '#2b2f36'}" stroke="${mono ? '#000' : '#15181d'}"/>`;
        tp.posisi.forEach((nm, i) => { const a = (sud[i] - 90) * Math.PI / 180; g += t(cx + 22 * Math.cos(a), cy + 22 * Math.sin(a) + 3, nm, { s: 7.5, w: 700, f: mono ? '#000' : (i === pos ? '#ffd23f' : '#aab0ba') }); });
        g += `<circle cx="${cx}" cy="${cy}" r="13" fill="${G('bk-krom')}" stroke="${mono ? '#000' : '#5d646c'}"/>`;
        g += `<g transform="rotate(${sud[pos]} ${cx} ${cy})"><rect x="${cx - 4}" y="${cy - 12}" width="8" height="24" rx="3" fill="${mono ? '#fff' : '#1c1f24'}" stroke="${mono ? '#000' : 'none'}"/><rect x="${cx - 1.2}" y="${cy - 11}" width="2.4" height="9" fill="#fff"/></g>`;
        break;
      }
      case 'pilot': {
        const cx = w / 2, cy = 30, nyala = st && st._terang > 0.05, wn = WARNA_PILOT[pr.warna || 'hijau'] || '#3ccf6e';
        g += `<rect x="2" y="6" width="${w - 4}" height="${h - 12}" rx="6" fill="${mono ? '#fff' : '#2b2f36'}" stroke="${mono ? '#000' : '#15181d'}"/>`;
        if (nyala && !mono) g += `<circle cx="${cx}" cy="${cy}" r="18" fill="${wn}" opacity="${(.7 * st._terang).toFixed(2)}" filter="url(#bk-pendar)"/>`;
        g += `<circle cx="${cx}" cy="${cy}" r="14" fill="${G('bk-krom')}" stroke="${mono ? '#000' : '#5d646c'}"/>`;
        g += `<circle cx="${cx}" cy="${cy}" r="10" fill="${mono ? '#fff' : nyala ? wn : shade(wn)}" stroke="${mono ? '#000' : 'rgba(0,0,0,.35)'}"/>`;
        if (!mono) g += `<circle cx="${cx}" cy="${cy}" r="10" fill="url(#bk-kilau)"/>`;
        if (st && st.putus) g += t(cx, h + 26, 'PUTUS', { s: 8, f: '#c0392b', w: 700 });
        break;
      }
      case 'saklar': case 'tukar': {
        g += `<rect x="2" y="6" width="${w - 4}" height="${h - 12}" rx="7" fill="${G('bk-putih')}" stroke="${garis}"/>`;
        g += `<rect x="${w / 2 - 11}" y="18" width="22" height="34" rx="4" fill="${mono ? '#fff' : '#eceee9'}" stroke="${mono ? '#000' : '#bfc2bb'}"/>`;
        g += `<rect x="${w / 2 - 9}" y="${on ? 20 : 35}" width="18" height="15" rx="3" fill="${mono ? '#fff' : on ? '#cfd2cc' : '#f9f9f7'}" stroke="${mono ? '#000' : '#a9ada6'}"/>`;
        if (p.tipe === 'tukar') g += t(w / 2, h - 12, on ? 'C–2' : 'C–1', { s: 7.5, f: mono ? '#000' : '#5b6072' });
        break;
      }
      case 'lampu': {
        const nyala = st && st._terang > 0.05, cx = w / 2;
        if (nyala && !mono) g += `<circle cx="${cx}" cy="30" r="34" fill="#ffd96a" opacity="${(.65 * st._terang).toFixed(2)}" filter="url(#bk-pendar)"/>`;
        g += `<path d="M${cx - 13} 50 C${cx - 13} 40 ${cx - 22} 36 ${cx - 22} 24 A22 22 0 1 1 ${cx + 22} 24 C${cx + 22} 36 ${cx + 13} 40 ${cx + 13} 50 Z" fill="${mono ? '#fff' : nyala ? '#fff4c4' : '#f4f5f2'}" stroke="${mono ? '#000' : '#c8cac4'}"/>`;
        if (!mono) g += `<path d="M${cx - 6} 42 L${cx - 4} 24 L${cx} 30 L${cx + 4} 24 L${cx + 6} 42" fill="none" stroke="${nyala ? '#e08a00' : '#b9bbb5'}" stroke-width="1.3"/>`;
        g += `<rect x="${cx - 13}" y="50" width="26" height="10" rx="2" fill="${mono ? '#fff' : '#b8bdc2'}" stroke="${mono ? '#000' : '#7f868d'}"/>`;
        g += `<rect x="6" y="60" width="${w - 12}" height="28" rx="5" fill="${mono ? '#fff' : '#23262c'}" stroke="${mono ? '#000' : '#111'}"/>`;
        if (st && st.putus) g += t(cx, -8, 'PUTUS', { s: 8, f: '#c0392b', w: 700 });
        break;
      }
      case 'timer': case 'timerOff': {
        g += `<rect x="0" y="2" width="${w}" height="${h - 4}" rx="5" fill="${G('bk-putih')}" stroke="${garis}"/>`;
        if (!mono) g += `<rect x="1" y="3" width="${w - 2}" height="22" rx="4" fill="#e7e8e4"/><rect x="1" y="${h - 25}" width="${w - 2}" height="22" rx="4" fill="#e7e8e4"/>`;
        const T0 = +pr.t || 1, jalan = st ? (p.tipe === 'timer' ? (st.habis ? T0 : st.jalan || 0) : (st.aktif ? (st.energi ? 0 : T0 - (st.sisa || 0)) : 0)) : 0;
        const fr = Math.min(1, jalan / T0), a = fr * 2 * Math.PI, cx = 34, cy = 50;
        g += `<circle cx="${cx}" cy="${cy}" r="14" fill="${mono ? '#fff' : '#f1efe6'}" stroke="${mono ? '#000' : '#a9ada6'}"/>`;
        if (!mono && fr > 0) g += `<path d="M${cx} ${cy} L${cx} ${cy - 14} A14 14 0 ${a > Math.PI ? 1 : 0} 1 ${(cx + 14 * Math.sin(a)).toFixed(1)} ${(cy - 14 * Math.cos(a)).toFixed(1)} Z" fill="#c9a96e"/>`;
        g += `<circle cx="${cx}" cy="${cy}" r="5" fill="${mono ? '#fff' : '#2b2f36'}" stroke="${mono ? '#000' : 'none'}"/>`;
        if (!mono) g += `<circle cx="70" cy="40" r="3.5" fill="${st && st.energi ? '#3ccf6e' : '#9aa0a6'}"/><circle cx="70" cy="52" r="3.5" fill="${st && (st.habis || st.aktif) ? '#ffb020' : '#9aa0a6'}"/>`;
        g += t(w / 2, 72, `${p.tipe === 'timer' ? 'T-ON' : 'T-OFF'} ${String(T0).replace('.', ',')} s`, { s: 8, w: 700, f: mono ? '#000' : '#1d2230' });
        break;
      }
      case 'rpf': {
        g += `<rect x="0" y="2" width="${w}" height="${h - 4}" rx="5" fill="${G('bk-putih')}" stroke="${garis}"/>`;
        if (!mono) g += `<rect x="1" y="3" width="${w - 2}" height="22" rx="4" fill="#e7e8e4"/><rect x="1" y="${h - 25}" width="${w - 2}" height="22" rx="4" fill="#e7e8e4"/>`;
        if (!mono) g += `<circle cx="18" cy="38" r="3.5" fill="${st && st.sehat ? '#3ccf6e' : '#9aa0a6'}"/><circle cx="18" cy="52" r="3.5" fill="${st && st.sehat ? '#ffb020' : st ? '#ff5a4d' : '#9aa0a6'}"/>`;
        g += t(28, 41, 'FASA OK', { s: 7.5, a: 'start', f: mono ? '#000' : '#5b6072' }) + t(28, 55, st ? (st.sehat ? 'RELAI ON' : 'GANGGUAN') : 'RELAI', { s: 7.5, a: 'start', w: 700, f: mono ? '#000' : (st && !st.sehat ? '#c0392b' : '#5b6072') });
        break;
      }
      case 'pelampung': {
        const lv = st ? st.level : (+pr.level || 15), tinggi = 84 * lv / 100;
        g += `<rect x="4" y="0" width="${w - 8}" height="92" rx="6" fill="${mono ? '#fff' : '#eef4fa'}" stroke="${mono ? '#000' : '#8796a6'}"/>`;
        if (!mono) g += `<rect x="6" y="${(90 - tinggi).toFixed(1)}" width="${w - 12}" height="${tinggi.toFixed(1)}" rx="4" fill="#6aa7e0" opacity=".85"/>`;
        const fy = Math.max(12, 88 - tinggi);
        g += `<path d="M${w / 2} 4 Q${w / 2 + 14} ${fy / 2} ${w / 2 + 6} ${fy}" fill="none" stroke="${mono ? '#000' : '#30353f'}" stroke-width="1.5"/><circle cx="${w / 2 + 6}" cy="${fy}" r="7" fill="${mono ? '#fff' : '#f08a24'}" stroke="${mono ? '#000' : '#a5520c'}"/>`;
        g += t(w - 10, 14, `${Math.round(lv)}%`, { s: 9, w: 700, a: 'end', f: mono ? '#000' : '#1d3557' });
        g += `<rect x="16" y="98" width="${w - 32}" height="22" rx="4" fill="${mono ? '#fff' : '#30353f'}" stroke="${mono ? '#000' : '#1a1d24'}"/>`;
        g += t(w / 2, 136, st ? (st.tutup ? 'C–NC tertutup' : 'C–NC terbuka') : 'pelampung', { s: 8, f: mono ? '#000' : '#5b6072' });
        break;
      }
      case 'rel': {
        const pe = pr.jenis === 'PE';
        g += `<rect x="0" y="18" width="${w}" height="14" rx="2" fill="${G('bk-tembaga')}" stroke="${mono ? '#000' : '#8a6420'}"/>`;
        g += `<rect x="-14" y="10" width="14" height="26" rx="3" fill="${mono ? '#fff' : pe ? 'url(#bk-pe)' : '#2a6fdb'}" stroke="${mono ? '#000' : 'none'}"/><rect x="${w}" y="10" width="14" height="26" rx="3" fill="${mono ? '#fff' : pe ? 'url(#bk-pe)' : '#2a6fdb'}" stroke="${mono ? '#000' : 'none'}"/>`;
        g += t(w / 2, 12, pe ? 'Rel PE' : 'Rel netral (N)', { s: 9, w: 700, f: mono ? '#000' : '#36507a' });
        break;
      }
      default: g += `<rect width="${w}" height="${h}" fill="#fff" stroke="#000"/>`;
    }
    if (PINTU.has(p.tipe) && pr.label) {
      const lw = Math.min(w - 8, 8 + String(pr.label).length * 5.2);
      g += `<rect x="${(w - lw) / 2}" y="51" width="${lw}" height="10" rx="2" fill="${mono ? '#fff' : '#e9e6da'}" stroke="${mono ? '#000' : 'none'}"/>` + t(w / 2, 58.6, esc(pr.label), { s: 6.8, w: 700, f: '#1d2230' });
    }
    return g;
  }
  /* ---------- Komponen Lab Proteksi ---------- */
  const lbl = (s) => String(s == null ? '' : s).replace(/_/g, ' ');
  const koma = (v) => String(v).replace('.', ',');
  // Cincin warna di terminal kabel: kabel 3 inti L1/L2 = ujung awal/akhir inti fasa, kabel 5 inti L1–L3 = fasa.
  function cincinInti(nama, cincin, tiga) {
    const n = nama.replace("'", '');
    if (/^PE/.test(n)) return 'pe';
    if (/^N/.test(n)) return cincin.N;
    return tiga ? cincin[n] : cincin.L;
  }
  function tuasModul(x, w, on, mono, G) {
    return `<rect x="${x - 2}" y="39" width="${w + 4}" height="34" rx="2" fill="${mono ? '#fff' : '#2a2e35'}" stroke="${mono ? '#000' : 'none'}"/>`
      + `<rect x="${x}" y="${on ? 41 : 57}" width="${w}" height="14" rx="2" fill="${G('bk-tuas', '#ddd')}" stroke="${mono ? '#000' : '#101522'}" stroke-width=".8"/>`;
  }
  function badanProteksi(p, st, mono, G, garis) {
    const tp = TP(p), w = tp.w, h = tp.h, pr = p.prop || {}, on = st && st.on, trip = st && st.trip;
    const tulis = (x, y, s, o) => t(x, y, s, Object.assign({}, o, mono ? { f: '#000' } : {}));
    const merah = '#c0392b';
    let g = '';
    switch (p.tipe) {
      case 'trafoTN': case 'trafoTT': case 'trafoTN3': {
        const tiga = p.tipe === 'trafoTN3', tt = p.tipe === 'trafoTT';
        g += `<rect x="0" y="-14" width="${w}" height="${h + 14}" rx="9" fill="${mono ? '#fff' : 'url(#bk-gelap)'}" stroke="${mono ? '#000' : '#1a1d24'}" stroke-width="1.2"/>`;
        const lw = tiga ? 104 : 70;
        g += `<rect x="10" y="-6" width="${lw}" height="26" rx="4" fill="${mono ? '#fff' : '#0d1510'}" stroke="#000"/>`;
        g += t(10 + lw / 2, 12, tiga ? '230/400 V' : '230 V', { s: 12, f: mono ? '#000' : '#7dff9b', w: 700, m: 1 });
        g += t(w - 10, 4, tt ? 'TT' : 'TN-C-S', { s: 10, f: mono ? '#000' : '#e9e3cf', w: 700, a: 'end' });
        g += t(w - 10, 17, '50 Hz', { s: 8.5, f: mono ? '#000' : '#aeb4c0', a: 'end' });
        g += t(10, 36, `Ze ${koma(+pr.ze || (tiga ? 0.05 : 0.3))} Ω · RB ${pr.rb || 5} Ω`, { s: 8, f: mono ? '#000' : '#aeb4c0', a: 'start' });
        return g;
      }
      case 'sekring': {
        const putus = st && st.putus;
        g += `<rect x="0" y="2" width="${w}" height="${h - 4}" rx="4" fill="${G('bk-putih')}" stroke="${garis}"/>`;
        g += tulis(w / 2, 34, `${pr.rating || 16} A`, { s: 9.5, w: 700, f: '#1d2230' });
        g += `<rect x="9" y="40" width="${w - 18}" height="40" rx="5" fill="${mono ? '#fff' : '#efe6d2'}" stroke="${mono ? '#000' : '#b8ad93'}"/>`;
        g += `<circle cx="${w / 2}" cy="60" r="6" fill="${mono ? '#fff' : putus ? '#2a2e35' : '#d8322a'}" stroke="${mono ? '#000' : '#7a1c16'}"/>`;
        g += tulis(w / 2, 92, 'gG', { s: 8, w: 700, f: '#5b6072' });
        if (putus) g += t(w / 2, -18, 'PUTUS', { s: 9, f: merah, w: 700 });
        return g;
      }
      case 'rcd': case 'rcbo': {
        const rcbo = p.tipe === 'rcbo';
        g += `<rect x="0" y="2" width="${w}" height="${h - 4}" rx="4" fill="${G('bk-putih')}" stroke="${garis}"/>`;
        if (!mono) g += `<rect x="1" y="3" width="${w - 2}" height="22" rx="3" fill="#e9eae6"/><rect x="1" y="${h - 25}" width="${w - 2}" height="22" rx="3" fill="#e9eae6"/><line x1="${w / 2}" y1="4" x2="${w / 2}" y2="${h - 4}" stroke="#d3d5cf"/>`;
        g += tulis(w / 2, 34, rcbo ? `${pr.kurva || 'C'}${pr.rating || 16} · ${pr.idn || 30} mA` : `${pr.idn || 30} mA${pr.jenis === 'S' ? ' S' : ''}`, { s: 9, w: 700, f: '#1d2230' });
        g += tuasModul(10, 24, on, mono, G);
        g += `<circle cx="58" cy="56" r="9" fill="${mono ? '#fff' : '#f2c230'}" stroke="${mono ? '#000' : '#a57f0f'}"/>` + tulis(58, 59.5, 'T', { s: 9, w: 800, f: '#3d2e00' });
        if (!mono) g += `<rect x="${w / 2 - 6}" y="77" width="12" height="5" rx="1" fill="${trip ? '#f08a24' : on ? '#d8322a' : '#2f9e44'}"/>`;
        if (pr.jenis === 'S' && !mono) g += `<rect x="${w - 20}" y="78" width="14" height="12" rx="2" fill="#1d3557"/>` + t(w - 13, 87, 'S', { s: 8, w: 800, f: '#fff' });
        if (trip) g += t(w / 2, -18, 'TRIP', { s: 9, f: '#d9480f', w: 700 });
        return g;
      }
      case 'mccb': {
        const In = +pr.in || 100, Ir = Math.round((+pr.ir || 1) * In);
        g += `<rect x="0" y="2" width="${w}" height="${h - 4}" rx="6" fill="${mono ? '#fff' : '#3b4049'}" stroke="${mono ? '#000' : '#1f2329'}"/>`;
        if (!mono) g += `<rect x="2" y="3" width="${w - 4}" height="22" rx="4" fill="#4b515b"/><rect x="2" y="${h - 25}" width="${w - 4}" height="22" rx="4" fill="#4b515b"/>`;
        g += t(w / 2, 38, `MCCB ${In} A`, { s: 10, w: 700, f: mono ? '#000' : '#e9e3cf' });
        g += `<rect x="${w / 2 - 16}" y="44" width="32" height="38" rx="3" fill="${mono ? '#fff' : '#22262d'}" stroke="${mono ? '#000' : 'none'}"/>`;
        g += `<rect x="${w / 2 - 10}" y="${on ? 46 : 66}" width="20" height="14" rx="2" fill="${mono ? '#fff' : '#d8d9d4'}" stroke="${mono ? '#000' : '#888'}"/>`;
        g += `<rect x="8" y="88" width="${w - 16}" height="24" rx="3" fill="${mono ? '#fff' : '#d7dbd3'}" stroke="${mono ? '#000' : 'none'}"/>`;
        g += tulis(w / 2, 98, `Ir ${Ir} A · Ii ${pr.ii || 10}×In`, { s: 7.5, w: 700, f: '#1d2230' });
        g += tulis(w / 2, 108, +pr.isd > 0 ? `Isd ${pr.isd}×Ir · tsd ${koma(+pr.tsd || 0.1)} s` : 'tunda singkat mati', { s: 7, f: '#4a4f5c' });
        if (trip) g += t(w / 2, -18, 'TRIP', { s: 9, f: '#d9480f', w: 700 });
        return g;
      }
      case 'pmt': {
        g += `<rect x="0" y="2" width="${w}" height="${h - 4}" rx="6" fill="${mono ? '#fff' : '#c9ccc4'}" stroke="${mono ? '#000' : '#8c918a'}"/>`;
        if (!mono) g += `<rect x="2" y="3" width="${w - 4}" height="22" rx="4" fill="#b5b9b1"/><rect x="2" y="${h - 25}" width="${w - 4}" height="22" rx="4" fill="#b5b9b1"/>`;
        g += `<rect x="10" y="32" width="100" height="44" rx="3" fill="${mono ? '#fff' : '#0f2a1a'}" stroke="${mono ? '#000' : '#071509'}"/>`;
        const f = mono ? '#000' : '#7dff9b';
        g += t(16, 45, `OCR Is ${pr.is || 50} A`, { s: 8, f, a: 'start', m: 1 });
        g += t(16, 57, `TMS ${koma(+pr.tms || 0.1)} SI`, { s: 8, f, a: 'start', m: 1 });
        g += t(16, 69, +pr.io > 0 ? `GFR ${pr.io} A ${koma(+pr.to || 0.3)} s` : 'GFR mati', { s: 8, f, a: 'start', m: 1 });
        g += `<rect x="118" y="34" width="32" height="40" rx="3" fill="${mono ? '#fff' : on ? '#c62f25' : '#2f9e44'}" stroke="${mono ? '#000' : 'none'}"/>` + t(134, 59, on ? 'I' : 'O', { s: 14, w: 800, f: mono ? '#000' : '#fff' });
        g += tulis(w / 2, 92, `Io terukur ${st && st.io != null ? (st.io >= 1 ? st.io.toFixed(1).replace('.', ',') + ' A' : Math.round(st.io * 1000) + ' mA') : '–'}`, { s: 8, f: '#3b3f4c' });
        if (trip) g += t(w / 2, -18, 'TRIP', { s: 9, f: '#d9480f', w: 700 });
        return g;
      }
      case 'kabel': case 'kabel3': {
        const tiga = p.tipe === 'kabel3', S = +pr.luas || (tiga ? 10 : 2.5);
        g += `<rect x="0" y="0" width="${w}" height="24" rx="5" fill="${mono ? '#fff' : '#e3e5e0'}" stroke="${mono ? '#000' : '#a9ada6'}"/><rect x="0" y="${h - 24}" width="${w}" height="24" rx="5" fill="${mono ? '#fff' : '#e3e5e0'}" stroke="${mono ? '#000' : '#a9ada6'}"/>`;
        g += `<rect x="12" y="24" width="${w - 24}" height="${h - 48}" fill="${mono ? '#fff' : '#d4d6d2'}" stroke="${mono ? '#000' : '#9b9f99'}"/>`;
        const panas = st && st.panas ? Math.min(1, st.panas / 2.1) : 0;
        if (!mono && panas > 0.05) g += `<rect x="12" y="24" width="${w - 24}" height="${h - 48}" fill="#e8590c" opacity="${(panas * 0.6).toFixed(2)}"/>`;
        g += tulis(w / 2, 38, `${tiga ? 'NYY 5' : 'NYM 3'}×${koma(S)}`, { s: 8.5, w: 700, f: '#1d2230' });
        g += tulis(w / 2, 50, `${pr.panjang || (tiga ? 40 : 20)} m`, { s: 8, f: '#4a4f5c' });
        if (st && (st.rusak || st.kepanasan)) g += t(w + 6, h / 2 + 3, st.rusak ? 'ISOLASI RUSAK' : 'KEPANASAN', { s: 8.5, f: merah, w: 700, a: 'start' });
        return g;
      }
      case 'elektroda': {
        if (!mono) g += `<rect x="-6" y="34" width="${w + 12}" height="${h - 34}" rx="4" fill="#b38b5d" opacity=".55"/>`;
        g += `<line x1="-6" y1="34" x2="${w + 6}" y2="34" stroke="${mono ? '#000' : '#7a5a35'}" stroke-width="2"/>`;
        g += `<rect x="${w / 2 - 4}" y="6" width="8" height="${h - 14}" rx="3" fill="${G('bk-tembaga', '#fff')}" stroke="${mono ? '#000' : '#8a6420'}"/>`;
        g += `<rect x="${w / 2 - 10}" y="12" width="20" height="8" rx="2" fill="${mono ? '#fff' : '#8c939b'}" stroke="${mono ? '#000' : 'none'}"/>`;
        g += t(w / 2, h + 12, `RA ${pr.ra || 30} Ω`, { s: 9, w: 700, f: mono ? '#000' : '#5a3e1b' });
        return g;
      }
      case 'gangguan': {
        g += `<rect x="0" y="6" width="${w}" height="${h - 6}" rx="8" fill="${mono ? '#fff' : on ? '#fde2df' : '#f4f5f2'}" stroke="${mono ? '#000' : on ? merah : '#b9bbb5'}" stroke-width="${on ? 2 : 1}"/>`;
        g += `<path d="M${w / 2 + 4} 20 L${w / 2 - 8} 42 L${w / 2 + 1} 42 L${w / 2 - 4} 60 L${w / 2 + 10} 34 L${w / 2 + 1} 34 Z" fill="${mono ? '#fff' : on ? merah : '#9aa0a6'}" stroke="${mono ? '#000' : 'none'}"/>`;
        g += t(w / 2, h + 12, on ? 'TERTUTUP' : 'terbuka', { s: 8.5, w: 700, f: mono ? '#000' : on ? merah : '#5b6072' });
        return g;
      }
      case 'alat': case 'beban3': {
        const nyala = st && st.on && (p.tipe === 'beban3' || (st.tNyala || 0) > 0);
        g += `<rect x="0" y="0" width="${w}" height="${h}" rx="8" fill="${G('bk-abu')}" stroke="${mono ? '#000' : '#8c918a'}"/>`;
        if (!mono) g += `<rect x="6" y="6" width="${w - 12}" height="${h - 34}" rx="5" fill="#eceee9" stroke="#c9ccc6"/>`;
        if (p.tipe === 'beban3') {
          for (let i = 0; i < 3; i++) { const x0 = 18 + i * 42; g += `<path d="M${x0} 14 l6 6 l-12 6 l12 6 l-12 6 l6 6" fill="none" stroke="${mono ? '#000' : nyala ? '#e8590c' : '#9aa0a6'}" stroke-width="2"/>`; }
          g += tulis(w - 12, 26, `${pr.daya || 27} kW`, { s: 9, w: 700, a: 'end', f: '#1d2230' });
        } else {
          g += tulis(14, 26, `${pr.daya || 2000} W`, { s: 10, w: 700, a: 'start', f: '#1d2230' });
          if (+pr.bocor > 0) g += tulis(14, 40, `bocor ${pr.bocor} mA`, { s: 8, a: 'start', f: '#4a4f5c' });
          if (+pr.isolasi > 0) g += tulis(14, 40, `isolasi ${koma((pr.isolasi / 1000).toFixed(1))} kΩ`, { s: 8, a: 'start', f: '#4a4f5c' });
        }
        if (!mono) g += `<circle cx="${w - 14}" cy="${p.tipe === 'beban3' ? 44 : 16}" r="5" fill="${nyala ? '#3ccf6e' : '#9aa0a6'}" stroke="#4b5059"/>`;
        if (st && st.gangguan) g += `<path d="M${w / 2 - 12} 30 l8 -8 l4 10 l8 -10 l4 8" fill="none" stroke="${mono ? '#000' : merah}" stroke-width="2.4"/>` + t(w / 2, -18, 'ISOLASI RUSAK', { s: 8.5, f: merah, w: 700 });
        if (st && st.sentuh) {
          const v = st.vSentuh || 0, bahaya = v > 50;
          g += `<g transform="translate(${w + 6} 18)"><rect x="0" y="6" width="22" height="26" rx="8" fill="${mono ? '#fff' : '#f1c9a5'}" stroke="${mono ? '#000' : '#a0704a'}"/><rect x="2" y="-4" width="5" height="14" rx="2.5" fill="${mono ? '#fff' : '#f1c9a5'}" stroke="${mono ? '#000' : '#a0704a'}"/></g>`;
          g += t(w + 6, 62, `${Math.round(v)} V`, { s: 9, w: 800, a: 'start', f: mono ? '#000' : bahaya ? merah : '#2f6b3a' });
          g += t(w + 6, 73, `${Math.round((st.iOrang || 0) * 1000)} mA`, { s: 8, a: 'start', f: mono ? '#000' : bahaya ? merah : '#4a4f5c' });
        }
        return g;
      }
      case 'penguji': {
        g += `<rect x="0" y="0" width="${w}" height="${h}" rx="10" fill="${mono ? '#fff' : '#f2c230'}" stroke="${mono ? '#000' : '#a57f0f'}"/>`;
        g += `<rect x="10" y="24" width="${w - 20}" height="34" rx="4" fill="${mono ? '#fff' : '#17251b'}" stroke="${mono ? '#000' : 'none'}"/>`;
        const ht = st && st.hasil && st.hasil[st.hasil.length - 1], f = mono ? '#000' : '#7dff9b';
        const baris1 = st && st.uji ? 'menguji…' : ht ? `${koma(ht.kali)}× : ${ht.trip ? ht.ms + ' ms' : 'tidak trip'}` : 'siap';
        g += t(w / 2, 38, baris1, { s: 9, w: 700, f, m: 1 });
        g += t(w / 2, 51, `${koma(+pr.kali || 1)} × ${pr.idn || 30} mA`, { s: 8, f, m: 1 });
        g += tulis(w / 2, 72, 'PENGUJI RCD', { s: 8, w: 800, f: '#3d2e00' });
        return g;
      }
    }
    return null;
  }
  function shade(hex) { const n = parseInt(hex.slice(1), 16), r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255; const f = (v) => Math.round(v * 0.35 + 40).toString(16).padStart(2, '0'); return '#' + f(r) + f(g) + f(b); }

  // Warna cincin di terminal sumber (membantu memilih fasa yang benar)
  const CINCIN = { puil: { L1: '#7a4a24', L2: '#1f1f1f', L3: '#8c9198', L: '#7a4a24', N: '#2a6fdb' }, lama: { L1: '#c62f25', L2: '#d9a91a', L3: '#1f1f1f', L: '#c62f25', N: '#2a6fdb' } };
  function sekrup(x, y, cincin, mono) {
    if (mono) return `<circle cx="${x}" cy="${y}" r="3" fill="#000"/>`;
    let s = `<rect x="${x - 8.5}" y="${y - 8.5}" width="17" height="17" rx="3.5" fill="#2c3036"/>`;
    if (cincin) s += `<circle cx="${x}" cy="${y}" r="8" fill="none" stroke="${cincin === 'pe' ? 'url(#bk-pe)' : cincin}" stroke-width="3"/>`;
    return s + `<circle cx="${x}" cy="${y}" r="5.8" fill="url(#bk-sekrup)" stroke="#7a5b1c" stroke-width=".7"/><path d="M${x - 3.4} ${y - 3.4}L${x + 3.4} ${y + 3.4}" stroke="#6b4f16" stroke-width="1.5" stroke-linecap="round"/>`;
  }

  /* ---------- Latar: meja, pelat panel, rel DIN, duct, kotak tombol ---------- */
  function latar(r, mono) {
    if (mono) return '';
    let g = '';
    const all = batas(r.parts, 60);
    g += `<rect x="${all.x}" y="${all.y}" width="${all.w}" height="${all.h}" rx="22" fill="#e7e9e4"/><rect x="${all.x}" y="${all.y + all.h - 26}" width="${all.w}" height="26" rx="0" fill="#d5d8d2"/><rect x="${all.x}" y="${all.y + all.h - 26}" width="${all.w}" height="4" fill="#c7cbc4"/>`;
    const adaK = r.parts.some((p) => p.tipe === 'kontaktor');
    const adaInstal = r.parts.some((p) => ['saklar', 'tukar', 'lampu'].includes(p.tipe));
    const pan = r.parts.filter((p) => PANEL.has(p.tipe) && (adaK || !adaInstal || !/^mcb/.test(p.tipe)));
    if (pan.length) {
      const b = batas(pan, 0), px = b.x - 46, py = b.y - 30, pw = b.w + 92, ph = b.h + 50;
      g += `<rect x="${px - 10}" y="${py - 10}" width="${pw + 20}" height="${ph + 20}" rx="12" fill="#b8bdb6" filter="url(#bk-bayang)"/>`;
      g += `<rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="6" fill="url(#bk-plat)" stroke="#c6cac3"/>`;
      // Baris komponen panel → rel DIN di belakang tiap baris, duct di sela baris
      const baris = [];
      pan.slice().sort((a, c) => a.y - c.y).forEach((p) => { const l = baris[baris.length - 1]; if (l && Math.abs(p.y - l.y) < 60) { l.ps.push(p); } else baris.push({ y: p.y, ps: [p] }); });
      baris.forEach((bs, i) => {
        const top = Math.min(...bs.ps.map((p) => p.y)), bot = Math.max(...bs.ps.map((p) => p.y + TP(p).h));
        if (!bs.ps.every((p) => p.tipe === 'rel')) g += `<rect x="${px + 14}" y="${(top + bot) / 2 - 9}" width="${pw - 28}" height="18" rx="2" fill="url(#bk-rel)" stroke="#8c939b" stroke-width=".6"/>`;
        const nx = baris[i + 1];
        if (nx) { const nt = Math.min(...nx.ps.map((p) => p.y)), dy = (bot + nt) / 2; g += `<rect x="${px + 14}" y="${dy - 15}" width="${pw - 28}" height="30" rx="3" fill="url(#bk-alur)" opacity=".55"/>`; }
      });
      // Duct tegak di sisi kiri dan kanan pelat
      g += `<rect x="${px + 2}" y="${py + 10}" width="22" height="${ph - 20}" rx="3" fill="#a7adb3" opacity=".45"/><rect x="${px + pw - 24}" y="${py + 10}" width="22" height="${ph - 20}" rx="3" fill="#a7adb3" opacity=".45"/>`;
    }
    const inst = r.parts.filter((p) => ['saklar', 'tukar', 'lampu'].includes(p.tipe) || (!r.parts.some((q) => q.tipe === 'kontaktor') && (p.tipe === 'mcb1' || p.tipe === 'mcb3')));
    if (inst.length && !adaK) {
      const b = batas(inst, 0), px = b.x - 40, py = b.y - 16, pw = b.w + 80, ph = b.h + 34;
      g += `<rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="8" fill="#e8d6b0" stroke="#c9b083" filter="url(#bk-bayang)"/>`;
      g += `<rect x="${px + 6}" y="${py + 6}" width="${pw - 12}" height="${ph - 12}" rx="5" fill="none" stroke="#d9c49a"/>`;
      [[px + 12, py + 12], [px + pw - 12, py + 12], [px + 12, py + ph - 12], [px + pw - 12, py + ph - 12]].forEach(([x, y]) => { g += `<circle cx="${x}" cy="${y}" r="3.5" fill="url(#bk-krom)"/>`; });
      g += t(px + 24, py + 26, 'Papan instalasi', { s: 9, a: 'start', f: '#9b8152', w: 600 });
    }
    // Kotak tombol kuning: satu kotak untuk tiap kelompok tombol/lampu panel yang berdekatan
    const pintu = r.parts.filter((p) => PINTU.has(p.tipe));
    const grup = [];
    pintu.forEach((p) => {
      const b = { x0: p.x, y0: p.y, x1: p.x + TP(p).w, y1: p.y + TP(p).h };
      const g0 = grup.find((k) => b.x0 < k.x1 + 90 && b.x1 > k.x0 - 90 && b.y0 < k.y1 + 120 && b.y1 > k.y0 - 120);
      if (g0) { g0.x0 = Math.min(g0.x0, b.x0); g0.y0 = Math.min(g0.y0, b.y0); g0.x1 = Math.max(g0.x1, b.x1); g0.y1 = Math.max(g0.y1, b.y1); } else grup.push(b);
    });
    grup.forEach((k) => {
      g += `<rect x="${k.x0 - 24}" y="${k.y0 - 40}" width="${k.x1 - k.x0 + 48}" height="${k.y1 - k.y0 + 66}" rx="12" fill="url(#bk-kuning)" stroke="#b58a10" filter="url(#bk-bayang)"/>`;
      g += `<rect x="${k.x0 - 16}" y="${k.y0 - 32}" width="${k.x1 - k.x0 + 32}" height="${k.y1 - k.y0 + 50}" rx="8" fill="none" stroke="#c99a12" stroke-opacity=".6"/>`;
    });
    return g;
  }

  /* ---------- Gambar lengkap ----------
     opsi: { st, mono, warna, skema, bentuk, pilihW, pilihP, mulai, tanda[], probe[], arah[], nomor } */
  function meja(r, o) {
    o = o || {};
    const st = o.st || {}, mono = !!o.mono, rute = o.bentuk === 'lengkung' ? null : ruteSemua(r);
    const warna = o.warna || M.warnaKabel(r, o.skema || 'puil');
    let h = DEFS;
    if (!mono) h += `<rect x="-6000" y="-6000" width="12000" height="12000" fill="url(#bk-titik)" data-latar="1"/>`;
    h += latar(r, mono);
    // Badan komponen
    r.parts.forEach((p) => {
      const tp = TP(p), pr = p.prop || {};
      const label = pr.label && !PINTU.has(p.tipe) ? ` <tspan font-weight="500" fill="${mono ? '#000' : '#5b6072'}">${esc(lbl(pr.label))}</tspan>` : '';
      const ty = SUMBER.has(p.tipe) ? -22 : p.tipe === 'rel' ? -2 : PINTU.has(p.tipe) ? -22 : -14;
      h += `<g transform="translate(${p.x} ${p.y})" data-p="${esc(p.id)}" class="part"${mono ? '' : ' filter="url(#bk-bayang)"'}>${badan(p, st[p.id], mono)}</g>`;
      h += `<text x="${p.x}" y="${p.y + ty}" font-size="12" font-weight="800" fill="${mono ? '#000' : '#1a1d2e'}" font-family="Inter,system-ui,sans-serif" pointer-events="none">-${esc(p.id)}${label}</text>`;
    });
    // Kabel
    r.wires.forEach((w, i) => {
      const a = posTerm(r, w.a), b = posTerm(r, w.b); if (!a || !b) return;
      const ts = rute ? rute[w.id] : null;
      const d = ts ? jalurBulat(ts, 7) : jalurLentur(a, b);
      if (mono) {
        h += `<path d="${d}" fill="none" stroke="#000" stroke-width="1.3" ${w.putus ? 'stroke-dasharray="4 3"' : ''}/>`;
        if (o.nomor) { const m = ts ? (ts.length > 2 ? { x: (ts[1].x + ts[2].x) / 2, y: (ts[1].y + ts[2].y) / 2 } : ts[0]) : { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; h += `<rect x="${m.x - 9}" y="${m.y - 7}" width="18" height="14" rx="3" fill="#fff" stroke="#000" stroke-width=".8"/><text x="${m.x}" y="${m.y + 3.5}" font-size="9" text-anchor="middle" font-family="JetBrains Mono,monospace">${i + 1}</text>`; }
        return;
      }
      const c = warna[w.id], pilih = o.pilihW === w.id;
      h += `<g data-w="${esc(w.id)}" class="kabel"><path d="${d}" fill="none" stroke="transparent" stroke-width="14"/>`;
      if (pilih) h += `<path d="${d}" fill="none" stroke="#f08a24" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/>`;
      h += `<path d="${d}" fill="none" stroke="#0e1015" stroke-opacity=".55" stroke-width="5.4" stroke-linecap="round" stroke-linejoin="round"/>`;
      h += `<path d="${d}" fill="none" stroke="${c === 'pe' ? '#2f9e44' : c}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>`;
      if (c === 'pe') h += `<path d="${d}" fill="none" stroke="#f0c419" stroke-width="3.6" stroke-dasharray="8 8" stroke-linejoin="round"/>`;
      h += `<path d="${d}" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" transform="translate(-.6 -.6)"/>`;
      h += '</g>';
    });
    // Terminal: sekrup di atas kabel, area klik lebar, label kecil
    const cincin = CINCIN[o.skema || 'puil'];
    r.parts.forEach((p) => {
      const tp = TP(p);
      tp.t.forEach((d) => {
        const id = p.id + '.' + d.nama, x = p.x + d.x, y = p.y + d.y;
        const ring = SUMBER.has(p.tipe) ? (d.nama === 'PE' ? 'pe' : cincin[d.nama]) : (p.tipe === 'kabel' || p.tipe === 'kabel3') ? cincinInti(d.nama, cincin, p.tipe === 'kabel3') : (TP(p).motor && d.nama === 'PE' ? 'pe' : null);
        h += sekrup(x, y, ring, mono);
        // Label terminal: di dalam badan, dekat sekrupnya
        const atas = d.y <= 0, bawah = d.y >= tp.h, samping = !atas && !bawah;
        let lx = x, ly = atas ? y + 19 : bawah ? y - 12 : y + 3, an = 'middle', fill = mono ? '#000' : '#4a4f5c';
        if (PINTU.has(p.tipe) || p.tipe === 'saklar' || p.tipe === 'tukar' || p.tipe === 'pelampung') { lx = x + 11; ly = y + (atas ? -4 : 12); an = 'start'; }
        if (p.tipe === 'lampu') { ly = y + 21; }
        if (SUMBER.has(p.tipe)) { ly = y - 13; fill = mono ? '#000' : '#e9e3cf'; }
        if (TP(p).motor) { if (p.tipe === 'motor6' && !samping) { fill = mono ? '#000' : '#e9e3cf'; } else if (atas) { fill = mono ? '#000' : '#e9e3cf'; } else { lx = x + 11; ly = y + 4; an = 'start'; } }
        if (samping) { lx = x + (d.x <= 0 ? 12 : -12); an = d.x <= 0 ? 'start' : 'end'; if (TP(p).motor) { lx = x + 12; an = 'start'; } }
        if (p.tipe === 'rel') { ly = y + 18; }
        h += `<text x="${lx}" y="${ly}" font-size="8.5" text-anchor="${an}" fill="${fill}" font-weight="600" font-family="JetBrains Mono,ui-monospace,monospace" pointer-events="none">${esc(d.nama)}</text>`;
        if (mono) return;
        const aktif = o.mulai === id, arah = (o.arah || []).includes(id), tanda = (o.tanda || []).includes(id), probe = (o.probe || []).indexOf(id);
        if (arah) h += `<circle cx="${x}" cy="${y}" r="11" fill="none" stroke="#f08a24" stroke-width="3"><animate attributeName="r" values="9;14;9" dur="1.3s" repeatCount="indefinite"/><animate attributeName="stroke-opacity" values="1;.45;1" dur="1.3s" repeatCount="indefinite"/></circle>`;
        if (tanda) h += `<circle cx="${x}" cy="${y}" r="13" fill="none" stroke="#c0392b" stroke-width="2.5"><animate attributeName="r" values="9;15;9" dur="1.2s" repeatCount="indefinite"/></circle>`;
        if (aktif) h += `<circle cx="${x}" cy="${y}" r="10" fill="none" stroke="#f08a24" stroke-width="3.5"/>`;
        if (probe >= 0) h += `<circle cx="${x}" cy="${y}" r="11" fill="none" stroke="${probe === 0 ? '#d62828' : '#111'}" stroke-width="3.5"/>`;
        h += `<circle data-t="${esc(id)}" cx="${x}" cy="${y}" r="11" fill="transparent" class="term"><title>-${esc(p.id)}:${esc(d.nama)}</title></circle>`;
      });
    });
    if (!mono && o.pilihP) { const p = r.parts.find((x) => x.id === o.pilihP); if (p) { const tp = TP(p); h += `<rect x="${p.x - 12}" y="${p.y - 28}" width="${tp.w + 24}" height="${tp.h + 40}" rx="10" fill="none" stroke="#f08a24" stroke-width="2" stroke-dasharray="6 4" pointer-events="none"/>`; } }
    return h;
  }

  root.BengkelGambar = { tataPanel, meja, posTerm, batas, PANEL, PINTU };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.BengkelGambar;
})(typeof window !== 'undefined' ? window : globalThis);
