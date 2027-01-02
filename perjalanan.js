/* Perjalanan Academy: pembuka tiap Academy (24 alur kerja).

   Saat peserta memilih Academy, layar ini tampil lebih dulu. Peserta menggulir
   (atau membiarkannya berjalan) dari awal sampai akhir proses kerja di bidang itu.
   Di tiap titik, pemandu menjelaskan apa yang terjadi dan apa yang dipelajari.

   Alurnya dari data/perjalanan.js, gambarnya dari perjalanan-gambar.js. Dipanggil
   oleh pemandu.js (esaSambut.academy), yang juga memegang suara, tombol Esc,
   fokus, dan penutupannya. Tidak dimuat di beranda sebelum Academy dipilih. */
(function () {
  'use strict';
  var JARAK = { lantai: 210, udara: 150, pipa: 260, berkas: 300, data: 300, jalan: 460, laut: 560, tanam: 360, dalam: 420, tiang: 0, menara: 0, tr: 0 };
  var DALAM = { lantai: 40, udara: 34, pipa: 46, berkas: 56, data: 56, tanam: 90 };
  var GAYA = { lantai: 'k', udara: 'k', tanam: 'k', dalam: 'k', pipa: 'p', berkas: 'berkas', data: 'data', jalan: 'jalan', laut: 'laut', tiang: 'k', menara: 'k', tr: 'k' };
  var hex = function (s) { s = String(s).replace('#', ''); return [0, 2, 4].map(function (i) { return parseInt(s.substr(i, 2), 16); }); };

  /* Menyusun dunia: benda berjajar kiri ke kanan, satu garis aliran dari awal sampai akhir. */
  function susun(D, L) {
    var x = 0, benda = [], alas = [], T = [], kawat = [], titik = [], gaya = 'k', ujung = null, terakhir = null;
    var taruh = function (k, o, no, label) {
      var d = L.O[k]; if (!d) throw new Error('benda perjalanan tidak dikenal: ' + k);
      var b = { k: k, d: d, x: x, o: o || {}, no: no, label: label || '', s: 0 }; benda.push(b); return b;
    };
    var ke = function (px, py, g, no, kendur) { T.push([px, py, g, no, kendur || 0]); };
    // Menarik aliran lewat satu benda. p kosong: lewat di belakangnya, dekat tanah.
    var lewat = function (b, no) {
      var p = b.d.p || [[0, -16], [b.d.w, -16]], g = b.d.p ? gaya : gaya === 'k' || gaya === 'p' ? 'redup' : gaya;
      p.forEach(function (q, i) { if (q[2]) g = q[2]; if (i || !T.length) ke(b.x + q[0], q[1], i ? g : gaya, no); });
      if (b.d.p && g !== 'm' && g !== 'redup') gaya = g;
      ujung = [b.x + p[p.length - 1][0], p[p.length - 1][1]]; terakhir = b;
    };
    var sambung = function (j, jarak, d, no) {
      var p = d.p || [[0, -16]], x1 = ujung[0], y1 = ujung[1], x0 = terakhir.x + terakhir.d.w, tuju = function () { return [x + p[0][0], p[0][1]]; };
      if (j === 'tiang' || j === 'menara' || j === 'tr') {
        var k = j === 'tr' ? 'tiangtr' : j, n = j === 'menara' ? 2 : j === 'tiang' ? 3 : 2, renggang = j === 'menara' ? 300 : 120;
        for (var i = 0; i < n; i++) { x += renggang; var b = taruh(k, {}, no); ke(b.x + b.d.p[0][0], b.d.p[0][1], 'k', no, j === 'menara' ? 26 : 12); kawat.push([ujung, [b.x + b.d.p[0][0], b.d.p[0][1]], j, b]); b.d.p.slice(1).forEach(function (q) { ke(b.x + q[0], q[1], 'k', no); }); ujung = [b.x + b.d.p[b.d.p.length - 1][0], b.d.p[b.d.p.length - 1][1]]; x += b.d.w; }
        x += renggang; ke(tuju()[0], tuju()[1], 'k', no, j === 'menara' ? 26 : 12); kawat.push([ujung, tuju(), j, null]); gaya = 'k'; return;
      }
      x += jarak; var t = tuju(); gaya = GAYA[j] || 'k';
      if (j === 'dalam') { ke(t[0], t[1], 'k', no); return; } // lewat reservoir
      if (j === 'udara') { ke(t[0], t[1], 'k', no, 8); return; }
      if (j === 'berkas' || j === 'data') { var hop = Math.max(1, Math.round((t[0] - x1) / 260)), hx = x1, hy = y1; for (i = 1; i <= hop; i++) { var nx = L.lerp(x1, t[0], i / hop), ny = i === hop ? t[1] : -40; ke(nx, ny, gaya, no, -Math.min(62, (nx - hx) * .22)); hx = nx; hy = ny; } return; }
      if (j === 'lantai' && !d.p && !terakhir.d.p) { gaya = 'redup'; ke(t[0], t[1], gaya, no); gaya = 'k'; return; }
      var dasar = j === 'pipa' ? -26 : j === 'tanam' ? 40 : j === 'jalan' ? -8 : j === 'laut' ? -14 : -9, kiri = Math.min(x0 + 12, x0 + jarak * .3), kanan = x - Math.min(12, jarak * .3);
      if (Math.abs(y1 - dasar) < 9 && Math.abs(t[1] - dasar) < 9) { ke(t[0], t[1], gaya, no); alas.push([j, kiri, kanan, no]); return; }
      if (Math.abs(y1 - dasar) > 1) { ke(kiri, y1, gaya, no); ke(kiri, dasar, gaya, no); }
      if (Math.abs(t[1] - dasar) > 1) { ke(kanan, dasar, gaya, no); ke(kanan, t[1], gaya, no); }
      ke(t[0], t[1], gaya, no);
      alas.push([j, kiri, kanan, no]);
    };
    D.titik.forEach(function (t, no) {
      var awal = null, tinggi = 0, dalam = 0;
      t.g.forEach(function (q, i) {
        var d = L.O[q[0]], j = q[2] === undefined || q[2] === null ? (i ? 'lantai' : t.h || 'lantai') : q[2], hias = j === '-';
        if (!d) throw new Error('benda perjalanan tidak dikenal: ' + q[0]);
        if (hias) x += i ? 16 : 180;
        else if (ujung) sambung(j, i ? DALAM[j] || 60 : JARAK[j] || 200, d, no);
        var b = taruh(q[0], q[3], no, q[1]); b.hias = hias; if (awal === null) awal = x;
        if (!hias) { b.mulai = T.length; lewat(b, no); } else b.mulai = T.length;
        b.l = typeof d.l === 'function' ? d.l(b.o) : d.l || d.h; tinggi = Math.max(tinggi, b.l); dalam = Math.max(dalam, d.d || 0); x += d.w;
      });
      titik.push({ x1: awal, x2: x, h: tinggi, d: dalam, akhir: T.length - 1 });
    });
    // Jalur dicuplik rapat dengan jarak tempuh s.
    var jalur = [], S = 0, sT = [];
    T.forEach(function (t, i) {
      if (!i) { jalur.push({ x: t[0], y: t[1], s: 0, g: t[2] }); sT.push(0); return; }
      var a = T[i - 1], n = t[4] ? 18 : Math.max(2, Math.ceil(Math.hypot(t[0] - a[0], t[1] - a[1]) / 40));
      for (var k = 1; k <= n; k++) { var u = k / n, px = L.lerp(a[0], t[0], u), py = L.lerp(a[1], t[1], u) + t[4] * 4 * u * (1 - u), q = jalur[jalur.length - 1]; S += Math.hypot(px - q.x, py - q.y); jalur.push({ x: px, y: py, s: S, g: t[2] }); }
      sT.push(S);
    });
    titik.forEach(function (t) { t.s = sT[t.akhir]; });
    benda.forEach(function (b) { var akhir = titik[b.no].s; b.s = Math.min(sT[Math.min(b.mulai, sT.length - 1)], Math.max(0, akhir - 120)); b.lama = Math.max(60, Math.min(190, akhir - b.s)); });
    return { benda: benda, alas: alas, jalur: jalur, S: S, titik: titik, kawat: kawat };
  }

  function mulai(el, t, alat) {
    var D = window.ESA_PERJALANAN[t], tema = alat.tema, N = D.titik.length, diam = alat.tenang, buka = ((window.ESA_SAMBUTAN || {})[t] || {}).buka || '', jepit = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
    var esc = alat.esc, peran = function (l) { return (window.esaPeranJalur ? window.esaPeranJalur(t) : []).find(function (p) { return p.id === l; }); };
    var modul = function (k) { return ((typeof CURRICULUM !== 'undefined' && CURRICULUM[t]) || []).find(function (m) { return m.code === k; }); };
    el.insertAdjacentHTML('beforeend',
      '<canvas class="pjl-kanvas" aria-hidden="true"></canvas><div class="pjl-gulir" tabindex="-1"><div class="pjl-tinggi"></div></div>'
      + '<div class="pjl-ukur" aria-hidden="true">' + D.ukur.map(function (u) { return '<div><small>' + esc(u) + '</small><strong></strong></div>'; }).join('') + '</div>'
      + '<div class="pjl-kiri"><div class="smb-kalimat pjl-balon" aria-live="polite"></div><div class="pjl-orang" aria-hidden="true">' + window.esaKarakter.badan(t) + '</div><div class="pjl-wajah" aria-hidden="true">' + window.esaKarakter.wajah(t) + '</div></div>'
      + '<button type="button" class="pjl-jeda" aria-pressed="false"></button>');
    var kaki = el.querySelector('.smb-kaki'), batang = el.querySelector('.pjl-titik'), lanjut = el.querySelector('.smb-lanjut');
    batang.innerHTML = [0].concat(D.titik).map(function (x, i) { return '<button type="button" data-ke="' + i + '" aria-label="' + esc(i ? i + ' dari ' + N + ': ' + x.n : 'Pembuka') + '"><i></i></button>'; }).join('');
    lanjut.hidden = false;
    var kanvas = el.querySelector('canvas'), c = kanvas.getContext('2d'), gulir = el.querySelector('.pjl-gulir'), balon = el.querySelector('.pjl-balon'), ukur = el.querySelectorAll('.pjl-ukur strong'), jeda = el.querySelector('.pjl-jeda'), tokoh = el.querySelector('.pjl-kiri'), ruas = batang.querySelectorAll('button');
    var L = window.esaPerjalananGambar(c), Z = L.Z, W3 = susun(D, L), gelap = hex(tema[1]), aksen = hex(tema[0]);
    L.lampion.muatan = D.muatan;
    Z.aksen = aksen; Z.mati = [0, 1, 2].map(function (i) { return Math.round(gelap[i] * .55 + 150 * .45); });
    Z.isi = L.campur(gelap, [18, 22, 40], .5); Z.isi2 = L.campur(gelap, [122, 130, 160], .2); Z.gelap = L.campur(gelap, [6, 8, 18], .66);

    /* ---------- Kamera ---------- */
    var W = 0, H = 0, R = null, kamera = [];
    function ukuran() {
      W = el.clientWidth; H = el.clientHeight; var P = Math.min(devicePixelRatio || 1, 2);
      kanvas.width = Math.round(W * P); kanvas.height = Math.round(H * P); c._p = P;
      var sempit = W <= 760;
      el.classList.toggle('is-sempit', sempit);
      if (sempit) { var bl = tokoh.getBoundingClientRect().top - el.getBoundingClientRect().top; R = { x1: 14, x2: W - 14, y1: H <= 700 ? 88 : Math.min(122, H * .16), y2: Math.max(H * .3, bl - 34) }; }
      else R = { x1: W * (H <= 560 ? .51 : .43), x2: W - Math.max(26, W * .03), y1: H <= 560 ? 58 : 124, y2: H - (H <= 560 ? 74 : 112) };
      kamera = W3.titik.map(function (q) { return bidik(q, sempit ? 1.2 : 1.85); });
      var b = bidik(W3.titik[0], sempit ? .8 : 1.05); b.z *= .9; kamera.unshift(b);
    }
    function bidik(q, maks) { var d = q.d ? q.d + 8 : 22, z = Math.min((R.x2 - R.x1) / (q.x2 - q.x1 + 24), (R.y2 - R.y1 - 32) / (q.h + d), maks); var sisa = R.y2 - R.y1 - 32 - (q.h + d) * z; return { cx: (q.x1 + q.x2) / 2, z: z, d: d, y: R.y2 - d * z - Math.max(0, sisa) * .42 }; }

    /* ---------- Menggambar ---------- */
    var acak = L.acak, halus = function (u) { return u * u * (3 - 2 * u); };
    function titikDi(s) { var J = W3.jalur, a = 0, b = J.length - 1; while (b - a > 1) { var m = (a + b) >> 1; if (J[m].s <= s) a = m; else b = m; } var A = J[a], B = J[b], u = jepit((s - A.s) / (B.s - A.s || 1), 0, 1); return { x: L.lerp(A.x, B.x, u), y: L.lerp(A.y, B.y, u), g: u > 0 ? B.g : A.g, i: a }; }
    function gambar(pos, waktu) {
      var i = Math.min(N, Math.floor(pos)), u = pos - i, a = kamera[i], b = kamera[Math.min(N, i + 1)], sA = i ? W3.titik[i - 1].s : 0, sB = W3.titik[Math.min(N, i + 1) - 1].s, s = L.lerp(sA, sB, u);
      var z = L.lerp(a.z, b.z, u) * (1 - .14 * Math.sin(Math.PI * u)), cx = L.lerp(a.cx, b.cx, u), ty = L.lerp(a.y, b.y, u), mx = (R.x1 + R.x2) / 2, P = c._p;
      var X = function (x) { return (x - cx) * z + mx; }, kiri = cx - mx / z, kanan = cx + (W - mx) / z;
      Z.t = waktu;
      c.setTransform(P, 0, 0, P, 0, 0);
      var langit = c.createLinearGradient(0, 0, 0, ty); langit.addColorStop(0, L.campur(gelap, [5, 7, 16], .72)); langit.addColorStop(.7, L.campur(gelap, [8, 11, 24], .28)); langit.addColorStop(1, L.campur(gelap, aksen, .17)); c.fillStyle = langit; c.fillRect(0, 0, W, ty + 1);
      for (var k = 0; k < 46; k++) { c.globalAlpha = .1 + .34 * acak(k) * (.7 + .3 * Math.sin(waktu * .001 + k)); c.fillStyle = '#fff'; var bx = ((acak(k + 50) * (W + 60) - cx * .03) % (W + 60) + W + 60) % (W + 60) - 30; c.fillRect(bx, acak(k + 90) * ty * .62, 1.6, 1.6); } c.globalAlpha = 1;
      latar(cx, ty);
      var tanah = c.createLinearGradient(0, ty, 0, H); tanah.addColorStop(0, L.campur(gelap, [14, 14, 24], .5)); tanah.addColorStop(1, L.campur(gelap, [5, 6, 13], .82)); c.fillStyle = tanah; c.fillRect(0, ty, W, H - ty);
      c.save(); c.setTransform(P * z, 0, 0, P * z, P * (mx - cx * z), P * ty); c.lineJoin = 'round';
      Z.n = .3; L.A(1.6); c.globalAlpha = .6; c.beginPath(); c.moveTo(kiri, 0); c.lineTo(kanan, 0); c.stroke(); c.globalAlpha = 1;
      W3.alas.forEach(function (q) { if (q[2] < kiri || q[1] > kanan) return; Z.n = s >= (q[3] ? W3.titik[q[3] - 1].s : 0) ? .7 : .15; L.A(); L.alas(q[0], q[1], q[2]); });
      W3.kawat.forEach(function (q) { if (q[1][0] < kiri || q[0][0] > kanan) return; Z.n = .35; L.A(1.2); var m = q[2] === 'menara'; (m ? [-50, 58] : [-38, 38]).forEach(function (d) { var x1 = q[0][0] + (m ? 0 : d * .4), x2 = q[1][0] + (m ? 0 : d * .4), y1 = q[0][1] + (m ? d : 0), y2 = q[1][1] + (m ? d : 0); c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo((x1 + x2) / 2, (y1 + y2) / 2 + (m ? 52 : 24), x2, y2); c.stroke(); }); });
      aliran(s, kiri, kanan, waktu, true);
      W3.benda.forEach(function (q) { if (q.x + q.d.w < kiri - 20 || q.x > kanan + 20) return; Z.n = Math.max(pos < .5 && q.no === 0 ? .2 : .06, halus(jepit((s - q.s) / q.lama, 0, 1))); q.n = Z.n; c.save(); c.translate(q.x, 0); L.A(); q.d.g(q.o); c.restore(); });
      aliran(s, kiri, kanan, waktu, false);
      var h = titikDi(s), g = h.g; if (g !== 'm' && g !== 'redup' && pos > .002 && !(u === 0 && (g === 'jalan' || g === 'laut'))) L.lampion(g, h.x, g === 'laut' || g === 'jalan' ? 2 : h.y);
      c.restore(); c.setTransform(P, 0, 0, P, 0, 0);
      label(pos, X, ty, z);
      return s;
    }
    // Aliran: bagian yang lewat di belakang benda digambar lebih dulu.
    function aliran(s, kiri, kanan, waktu, belakang) {
      var J = W3.jalur, i, j, g;
      var garis = function (a, b) { c.beginPath(); c.moveTo(J[a].x, J[a].y); for (var k = a + 1; k <= b; k++) c.lineTo(J[k].x, J[k].y); };
      for (i = 0; i < J.length - 1; i = j) {
        g = J[i + 1].g; for (j = i + 1; j < J.length - 1 && J[j + 1].g === g; j++);
        if (Math.max(J[i].x, J[j].x) < kiri - 40 || Math.min(J[i].x, J[j].x) > kanan + 40 || g === 'm') continue;
        var titik = g === 'berkas' || g === 'data', jln = g === 'jalan' || g === 'laut';
        if ((titik || jln || g === 'redup') !== belakang) continue;
        c.lineCap = 'round'; c.lineJoin = 'round';
        if (g === 'p') { garis(i, j); c.strokeStyle = L.campur(Z.mati, aksen, .15); c.lineWidth = 13; c.stroke(); c.strokeStyle = Z.gelap; c.lineWidth = 9; c.stroke(); }
        else if (!jln) { garis(i, j); c.strokeStyle = 'rgba(' + Z.mati.join() + ',' + (titik ? .5 : .75) + ')'; c.lineWidth = titik ? 2.4 : 3; if (titik) c.setLineDash([2, 9]); c.stroke(); c.setLineDash([]); }
        if (J[i].s >= s || jln) continue;
        var ke = j; while (ke > i && J[ke].s > s) ke--; garis(i, ke); var e = titikDi(Math.min(s, J[j].s)); c.lineTo(e.x, e.y);
        if (g === 'redup') { c.strokeStyle = L.warna(.5); c.lineWidth = 3; c.stroke(); continue; }
        c.strokeStyle = L.warna(titik ? .14 : .2); c.lineWidth = g === 'p' ? 17 : 11; c.stroke();
        c.strokeStyle = L.warna(titik ? .95 : 1); c.lineWidth = g === 'p' ? 5 : titik ? 3 : 3.6; if (titik) { c.setLineDash([2, 9]); c.lineDashOffset = -waktu * .02; } c.stroke();
        if (!titik) { c.setLineDash([7, 26]); c.lineDashOffset = -waktu * .07; c.strokeStyle = '#fffdf6'; c.lineWidth = 2; c.stroke(); }
        c.setLineDash([]);
      }
      c.lineCap = 'butt';
    }
    function latar(cx, ty) {
      var j = D.latar || 'bukit';
      [[.1, .2, .5], [.2, .12, .26]].forEach(function (q, n) {
        c.fillStyle = L.campur(gelap, [10, 13, 28], n ? .58 : .36); c.beginPath(); c.moveTo(0, ty); var geser = cx * q[0];
        if (j === 'kota') for (var k = Math.floor(geser / 64) - 1; k * 64 - geser < W + 64; k++) { var x = k * 64 - geser, t = ty * q[1] * (.4 + .95 * acak(k + n * 77)); c.lineTo(x, ty - t); c.lineTo(x + 46, ty - t); c.lineTo(x + 46, ty - t * .3); c.lineTo(x + 64, ty - t * .3); }
        else for (x = 0; x <= W + 24; x += 24) { var w = (x + geser) * .0034; c.lineTo(x, ty - ty * q[1] * (j === 'laut' ? .16 + .1 * Math.sin(w * .6 + n) : .5 + .3 * Math.sin(w + n * 2) + .2 * Math.sin(w * 2.3 + n))); }
        c.lineTo(W, ty); c.closePath(); c.fill();
      });
    }
    // Nama benda di titik yang sedang dijelaskan; yang bertabrakan digeser ke atas.
    function label(pos, X, ty, z) {
      var no = Math.round(pos) - 1, pekat = jepit(1 - Math.abs(pos - Math.round(pos)) * 5, 0, 1); if (no < 0 || pekat <= 0) return;
      var pakai = [], kecil = W <= 760; c.font = '600 ' + (kecil ? 12 : 13.5) + 'px Inter,system-ui,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      W3.benda.forEach(function (b) {
        if (b.no !== no || !b.label) return;
        var w = c.measureText(b.label).width + 18, h = kecil ? 22 : 25, x = jepit(X(b.x + b.d.w / 2), R.x1 + w / 2 - 6, R.x2 - w / 2 + 6), y = Math.max(ty - b.l * z - h * .8, h / 2 + 4), coba = 0;
        while (coba++ < 6 && pakai.some(function (q) { return Math.abs(q[0] - x) < (q[2] + w) / 2 + 5 && Math.abs(q[1] - y) < h + 3; })) y -= h + 5;
        pakai.push([x, y, w]); c.globalAlpha = pekat * jepit(b.n * 1.6, 0, 1); c.beginPath(); c.roundRect(x - w / 2, y - h / 2, w, h, 7); c.fillStyle = 'rgba(8,11,22,.86)'; c.fill(); c.strokeStyle = L.warna(.55); c.lineWidth = 1; c.stroke(); c.fillStyle = '#fff'; c.fillText(b.label, x, y + .5); c.globalAlpha = 1;
      });
      el._label = pakai;
    }

    /* ---------- Gulir, langkah, dan suara ---------- */
    var kini = -1, geser = null, jalan = !diam, jam = 0, raf = 0, hidup = true, giliran = 0, pos = 0, lama = 0;
    var maks = function () { return Math.max(1, gulir.scrollHeight - gulir.clientHeight); };
    var posGulir = function () { var q = jepit(gulir.scrollTop / maks(), 0, 1) * N, i = Math.floor(q); return i + halus(jepit((q - i - .2) / .6, 0, 1)); };
    function pergi(i, langsung) {
      i = jepit(i, 0, N); clearTimeout(jam); var dari = gulir.scrollTop, ke = i / N * maks();
      if (diam || langsung) { geser = null; gulir.scrollTop = ke; return; }
      geser = { a: dari, b: ke, t: performance.now(), d: 1700 + Math.min(1500, Math.abs(ke - dari) * .5) };
    }
    function naskah(i) {
      if (!i) return { html: '<p>' + alat.ucapkan('Halo, selamat datang di **' + alat.nama + '**! ' + buka) + '</p><p class="smb-sambung">' + alat.ucapkan('Kita ikuti alur kerjanya, **' + D.judul + '**. Di tiap titik aku jelaskan apa yang terjadi dan apa yang kamu pelajari.', alat.jumlahKata(buka) + 5) + '</p>', ucap: 'Halo, selamat datang di ' + alat.nama + '! ' + buka + ' Kita ikuti alur kerjanya, ' + D.judul + '. Di tiap titik aku jelaskan apa yang terjadi dan apa yang kamu pelajari.' };
      var q = D.titik[i - 1], p = []; (q.k || []).forEach(function (k) { var m = modul(k), r = m && peran(m.level); if (r && p.indexOf(r.name) < 0) p.push(r.name); });
      return { html: '<small class="pjl-no">' + i + ' dari ' + N + '</small><h2>' + esc(q.n) + '</h2><p>' + alat.ucapkan(q.t) + '</p><p class="pjl-belajar"><strong>Yang kamu pelajari</strong>' + alat.ucapkan(q.b, alat.jumlahKata(q.t)) + '</p>' + (p.length ? '<p class="pjl-peran">Dipakai oleh ' + esc(alat.rangkai(p)) + '</p>' : ''), ucap: q.n + '. ' + q.t + ' Di sini kamu belajar ' + q.b.charAt(0).toLowerCase() + q.b.slice(1) };
    }
    function tampilkan(i) {
      kini = i; giliran++; clearTimeout(jam); alat.diamkan(); el.classList.remove('is-suara');
      var n = naskah(i), g = giliran; balon.innerHTML = n.html; balon.dataset.titik = i;
      balon.classList.remove('is-baru'); void balon.offsetWidth; balon.classList.add('is-baru');
      ruas.forEach(function (r, k) { r.className = k < i ? 'is-lewat' : k === i ? 'is-kini' : ''; if (k === i) r.setAttribute('aria-current', 'step'); else r.removeAttribute('aria-current'); });
      ukur.forEach(function (x, k) { x.textContent = i ? D.titik[i - 1].v[k] : ''; }); el.classList.toggle('is-buka', !i);
      lanjut.firstChild.nodeValue = (i === N ? 'Lihat isi belajar' : i ? 'Lanjut' : 'Mulai') + ' ';
      tokoh.classList.add('is-bicara');
      // Suaranya menunggu sampai tiba di titiknya.
      jam = setTimeout(function tunggu() { if (g !== giliran || !hidup) return; if (geser || Math.abs(pos - i) > .02) { jam = setTimeout(tunggu, 160); return; } bicara(n, g); }, i ? 260 : 60);
    }
    function bicara(n, g) {
      var kata = alat.jumlahKata(n.ucap), masih = function () { return hidup && g === giliran; }, baca = 1200 + kata * 250;
      var terus = function (ms) { clearTimeout(jam); if (jalan && kini < N) jam = setTimeout(function () { if (masih() && jalan) pergi(kini + 1); }, ms); };
      var tanpa = alat.sesi.tanpaSuara = function () { if (!masih()) return; el.classList.remove('is-suara'); setTimeout(function () { if (masih()) tokoh.classList.remove('is-bicara'); }, Math.min(kata * 190, 9000)); terus(baca); };
      if (alat.suarakan(n.ucap, null, function (h) { if (!masih()) return; if (h !== 'ya') { tanpa(); return; } tokoh.classList.remove('is-bicara'); terus(800); })) { el.classList.add('is-suara'); terus(kata * 860 + 6000); } else tanpa();
    }
    function aturJalan(ya) { jalan = ya && !diam; jeda.setAttribute('aria-pressed', String(!jalan)); jeda.setAttribute('aria-label', jalan ? 'Jeda, jangan maju sendiri' : 'Putar, maju sendiri'); jeda.title = jeda.getAttribute('aria-label'); jeda.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">' + (jalan ? '<path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z"/>' : '<path d="M8 5l11 7-11 7z"/>') + '</svg>'; }
    function manual() { geser = null; if (jalan) { aturJalan(false); clearTimeout(jam); } }
    function bingkai(w) {
      raf = 0; if (!hidup) return; lama = w;
      if (geser) { var u = jepit((w - geser.t) / geser.d, 0, 1); gulir.scrollTop = L.lerp(geser.a, geser.b, u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2); if (u === 1) geser = null; }
      var p = posGulir(); pos = Math.abs(p - pos) < .0005 || diam ? p : L.lerp(pos, p, .22);
      gambar(pos, diam ? 0 : w); var i = Math.round(pos); if (i !== kini) tampilkan(i);
      if (!document.hidden) raf = requestAnimationFrame(bingkai);
    }
    var bangun = function () { if (!raf && hidup) raf = requestAnimationFrame(bingkai); };
    var maju = function () { if (geser) { var ke = Math.round(geser.b / maks() * N); pergi(ke, true); pos = ke; return; } if (kini >= N) alat.selesai(); else pergi(Math.round(posGulir()) + 1); };
    var mundur = function () { aturJalan(false); pergi(Math.round(posGulir()) - 1); };
    gulir.addEventListener('wheel', manual, { passive: true });
    gulir.addEventListener('touchmove', manual, { passive: true });
    jeda.addEventListener('click', function () { aturJalan(!jalan); if (jalan) { if (kini < N) pergi(kini + 1); } else clearTimeout(jam); });
    jeda.hidden = diam;
    batang.addEventListener('click', function (e) { var b = e.target.closest('[data-ke]'); if (!b) return; aturJalan(false); pergi(+b.dataset.ke); });
    document.addEventListener('visibilitychange', bangun);
    var ro = new ResizeObserver(function () { var q = geser ? null : kini; ukuran(); if (q > 0 && Math.abs(pos - q) < .02) pergi(q, true); }); ro.observe(el); ro.observe(tokoh);
    aturJalan(!diam); tampilkan(0); ukuran(); bangun();
    return {
      maju: maju, mundur: mundur, ulangi: function () { tampilkan(Math.max(0, kini)); }, ke: function (i, l) { aturJalan(false); pergi(i, l); },
      henti: function () { hidup = false; giliran++; clearTimeout(jam); cancelAnimationFrame(raf); ro.disconnect(); document.removeEventListener('visibilitychange', bangun); },
      keadaan: function () { return { titik: kini, pos: pos, jumlah: N, jalan: jalan, geser: !!geser, label: el._label, area: R, dunia: W3 }; }
    };
  }
  window.esaPerjalanan = { mulai: mulai, susun: susun };
})();
