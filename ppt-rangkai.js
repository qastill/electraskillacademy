// Adegan umum PPT modul: merangkai gambar dari ppt-gambar.js menjadi alur,
// siklus, grafik, rangkaian, penampang bumi, dan sebagainya.
// Semua adegan: ADEGAN.nama(wadah, spek) → { set(i), henti() }.
// spek.W × spek.H = ukuran kanvas (bawaan 800×520). Geraknya SMIL/CSS, jadi
// ringan dan dapat dihentikan sekaligus bila "kurangi gerak" aktif.
(function (g) {
  'use strict';
  var A = '#c3ccd9', B = '#5b8def', D = '#1c2440', E = '#e6c785', H = '#4fb477', K = '#ffd23f', M = '#ff6b57', N = '#0d1222', O = '#ff9d5c', P = '#f3efe6', R = '#aab2c8', S = '#39435f', T = '#2fb8a6';
  var SERI = [T, E, B, O, H, M];
  var ZAT = { listrik: K, air: B, uap: P, panas: O, gas: '#8fd3f4', h2: '#8fd3f4', co2: O, data: T, uang: K, radiasi: M, bahan: '#c9803f', ion: T, energi: K, udara: '#8fd3f4', bahaya: M };
  var diam = g.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var aman = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var r1 = function (x) { return Math.round(x * 10) / 10; };
  // Teks yang membungkus sendiri; mengecil bila tidak cukup. y = tengah blok.
  function tl(x, y, s, o) {
    o = o || {}; s = String(s === undefined ? '' : s); var u = o.u || 25, lebar = o.l || 9999, maks = o.b || 2, w = o.w || 700, br, k = w > 600 ? 0.585 : 0.545;
    for (; ; u--) {
      br = []; var kata = s.split(' '), isi = '';
      kata.forEach(function (q) { var c = isi ? isi + ' ' + q : q; if (c.length * u * k > lebar && isi) { br.push(isi); isi = q; } else isi = c; }); br.push(isi);
      if (u <= 13 || (br.length <= maks && br.every(function (q) { return q.length * u * k <= lebar + 2; }))) break;
    }
    if (g.ESA_TEKS) g.ESA_TEKS.push({ s: s, u: u, u0: o.u || 25 });
    var y0 = y - (br.length - 1) * u * 0.58 + u * 0.35;
    if (o.atas) y0 = y + u * 0.8;
    return '<text text-anchor="' + (o.a || 'middle') + '" font-size="' + u + '" font-weight="' + w + '" fill="' + (o.f || P) + '">' + br.map(function (q, i) { return '<tspan x="' + r1(x) + '" y="' + r1(y0 + i * u * 1.16) + '">' + aman(q) + '</tspan>'; }).join('') + '</text>';
  }
  var gb = function (n, x, y, u) { return '<g transform="translate(' + r1(x - u / 2) + ' ' + r1(y - u / 2) + ') scale(' + (u / 200).toFixed(3) + ')">' + (g.esaGambar(n) || g.esaGambar('tanya')) + '</g>'; };
  var kotak = function (x, y, w, h, f, gr, q) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (q === undefined ? 14 : q) + '" fill="' + f + '"' + (gr ? ' stroke="' + gr + '" stroke-width="3"' : '') + '/>'; };
  var garis = function (d, f, w, e) { return '<path d="' + d + '" fill="none" stroke="' + f + '" stroke-width="' + (w || 5) + '" stroke-linecap="round" stroke-linejoin="round"' + (e ? ' ' + e : '') + '/>'; };
  var muncul = function (i, isi, ekstra) { return '<g class="muncul" style="animation-delay:' + (i * 0.14 + 0.1).toFixed(2) + 's"' + (ekstra || '') + '>' + isi + '</g>'; };
  var simpul = function (i, isi) { return '<g class="simpul" data-i="' + i + '">' + muncul(i, isi) + '</g>'; };
  // Butir yang mengalir sepanjang lintasan.
  function arus(d, warna, n, lama, q, tanpaGaris) {
    var s = tanpaGaris ? '' : garis(d, S, 7); n = n || 3; lama = lama || 2.6;
    for (var i = 0; i < n; i++) s += '<circle r="' + (q || 7) + '" fill="' + warna + '"><animateMotion dur="' + lama + 's" repeatCount="indefinite" begin="-' + (i * lama / n).toFixed(2) + 's" path="' + d + '"/></circle>';
    return s;
  }
  var panah = function (x1, y1, x2, y2, f) { var a = Math.atan2(y2 - y1, x2 - x1), q = 13; return '<path d="M' + r1(x2) + ' ' + r1(y2) + 'L' + r1(x2 - q * Math.cos(a - .55)) + ' ' + r1(y2 - q * Math.sin(a - .55)) + 'M' + r1(x2) + ' ' + r1(y2) + 'L' + r1(x2 - q * Math.cos(a + .55)) + ' ' + r1(y2 - q * Math.sin(a + .55)) + '" stroke="' + f + '" stroke-width="6" stroke-linecap="round"/>'; };
  function pasang(w, o, isi, ket) {
    var Wd = o.W || 800, Hg = o.H || 520;
    w.innerHTML = '<svg viewBox="0 0 ' + Wd + ' ' + Hg + '" role="img" aria-label="' + aman(ket || '') + '" preserveAspectRatio="xMidYMid meet">' + isi + '</svg>';
    var s = w.firstChild;
    if (diam && s.pauseAnimations) { s.setCurrentTime(1.7); s.pauseAnimations(); }
    s.addEventListener('click', function (e) { var b = e.target.closest('.simpul'); if (b && o.pilih) o.pilih(+b.dataset.i); });
    return { henti: function () {}, set: function (i) { s.querySelectorAll('.simpul').forEach(function (b) { b.style.opacity = i === null || +b.dataset.i === +i ? 1 : 0.28; }); } };
  }
  var nama = function (o, k) { return o.i.map(function (x) { return x[k]; }).join(', '); };
  // Letak n simpul berurutan (ular), menyesuaikan bentuk kanvas.
  function letak(n, W, H) {
    var kol = W / H > 2.2 ? n : W / H < 1 ? (n < 3 ? 1 : 2) : n <= 3 ? n : n === 4 ? 2 : Math.ceil(n / 2), br = Math.ceil(n / kol), cw = W / kol, ch = H / br, a = [];
    for (var i = 0; i < n; i++) { var b = Math.floor(i / kol), k = i % kol, isi = b === br - 1 ? n - b * kol : kol, geser = (kol - isi) * cw / 2; if (b % 2) { k = kol - 1 - k; geser = 0; } a.push({ x: cw * (k + .5) + geser, y: ch * (b + .5) }); }
    a.cw = cw; a.ch = ch; return a;
  }
  var kartu = function (x, y, w, h, x1, f) { var u = Math.min(w * .72, h - 70); return kotak(x - w / 2, y - h / 2, w, h, D, f || S) + gb(x1[0], x, y - h / 2 + 12 + u / 2, u) + tl(x, y + h / 2 - 31, x1[1], { u: 25, l: w - 16, b: 2 }); };

  function simbolSatuGaris(W, bb) {
    return {
      grid: function (x, y) { return kotak(x - 32, y - 22, 64, 44, N, A, 3) + garis('M' + (x - 32) + ' ' + (y + 22) + 'L' + (x + 32) + ' ' + (y - 22) + 'M' + (x - 32) + ' ' + (y - 22) + 'L' + (x + 32) + ' ' + (y + 22), A, 3); },
      gen: function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="24" fill="' + N + '" stroke="' + A + '" stroke-width="4"/>' + tl(x, y, 'G', { u: 24, w: 800 }); },
      cb: function (x, y) { return kotak(x - 17, y - 17, 34, 34, N, E, 3); },
      pms: function (x, y) { return kotak(x - 8, y - 20, 16, 40, '#141a2c', '', 0) + '<circle cx="' + x + '" cy="' + (y + 18) + '" r="5" fill="' + A + '"/>' + garis('M' + x + ' ' + (y + 18) + 'l-20-34', A, 5); },
      trafo: function (x, y) { return '<circle cx="' + x + '" cy="' + (y - 12) + '" r="19" fill="' + N + '" stroke="' + T + '" stroke-width="4"/><circle cx="' + x + '" cy="' + (y + 13) + '" r="19" fill="none" stroke="' + T + '" stroke-width="4"/>'; },
      ct: function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="16" fill="none" stroke="' + O + '" stroke-width="4"/>'; },
      bat: function (x, y) { return kotak(x - 30, y - 22, 60, 44, N, T, 4) + garis('M' + (x - 14) + ' ' + (y - 12) + 'v24M' + (x + 12) + ' ' + (y - 12) + 'v24', T, 4) + garis('M' + (x - 3) + ' ' + (y - 6) + 'v12M' + (x + 22) + ' ' + (y - 6) + 'v12', T, 8); },
      relai: function (x, y, lb) { return kotak(x + 34, y - 20, 58, 40, N, O, 6) + tl(x + 63, y, (String(lb).match(/\b\d{2}[A-Z]?(\/\d{2}[A-Z]?)?\b/) || ['RELAI'])[0], { u: 16 }) + garis('M' + x + ' ' + y + 'h34', O, 3, 'stroke-dasharray="5 6"'); },
      bus: function (x, y) { return bb ? garis('M' + (bb.length ? 40 : x - 180) + ' ' + y + 'H' + (bb.length ? W - 40 : x + 180), E, 10) : garis('M' + (x - 34) + ' ' + y + 'h68', E, 10); },
      ups: function (x, y) { return kotak(x - 30, y - 20, 60, 40, N, T, 4) + tl(x, y, 'UPS', { u: 18 }); }, sts: function (x, y) { return kotak(x - 30, y - 20, 60, 40, N, T, 4) + tl(x, y, 'STS', { u: 18 }); }, ats: function (x, y) { return kotak(x - 30, y - 20, 60, 40, N, T, 4) + tl(x, y, 'ATS', { u: 18 }); }, inv: function (x, y) { return kotak(x - 26, y - 22, 52, 44, N, T, 4) + garis('M' + (x - 26) + ' ' + (y + 22) + 'L' + (x + 26) + ' ' + (y - 22), T, 3); }, kabel: function (x, y) { return garis('M' + x + ' ' + (y - 20) + 'v40', E, 12); }
    };
  }
  var X = {
    alir: function (w, o) {
      var W = o.W || 800, H = o.H || 520, q = letak(o.i.length, W, H), cw = Math.min(q.cw - 54, 250), ch = Math.min(q.ch - 44, 250), z = ZAT[o.z] || K, h = '';
      for (var i = 0; i < q.length - 1; i++) {
        var a = q[i], b = q[i + 1], dx = b.x - a.x, dy = b.y - a.y, mendatar = Math.abs(dx) > Math.abs(dy), x1 = a.x + (mendatar ? Math.sign(dx) * cw / 2 : 0), y1 = a.y + (mendatar ? 0 : ch / 2), x2 = b.x - (mendatar ? Math.sign(dx) * cw / 2 : 0), y2 = b.y - (mendatar ? 0 : ch / 2);
        h += garis('M' + r1(x1) + ' ' + r1(y1) + 'L' + r1(x2) + ' ' + r1(y2), S, 9) + arus('M' + r1(a.x) + ' ' + r1(a.y) + 'L' + r1(b.x) + ' ' + r1(b.y), z, 3, 2.4, 8, true);
      }
      o.i.forEach(function (x, i) { h += simpul(i, kartu(q[i].x, q[i].y, cw, ch, x)); });
      for (i = 0; i < q.length - 1; i++) { a = q[i]; b = q[i + 1]; dx = b.x - a.x; dy = b.y - a.y; mendatar = Math.abs(dx) > Math.abs(dy); h += panah(a.x, a.y, b.x - (mendatar ? Math.sign(dx) * (cw / 2 + 5) : 0), b.y - (mendatar ? 0 : ch / 2 + 5), z); }
      return pasang(w, o, h, 'Alur: ' + nama(o, 1));
    },
    siklus: function (w, o) {
      var W = o.W || 800, H = o.H || 520, n = o.i.length, rx = W * .36, ry = H * .32, tg = H / 2 - 11, h = '', u = n > 4 ? 104 : 126, z = ZAT[o.z] || E;
      var d = 'M' + W / 2 + ' ' + (tg - ry) + 'a' + rx + ' ' + ry + ' 0 0 1 0 ' + 2 * ry + 'a' + rx + ' ' + ry + ' 0 0 1 0 ' + -2 * ry;
      h += arus(d, z, 10, 9, 8);
      if (o.c) h += gb(o.c[0], W / 2, tg - 18, 120) + tl(W / 2, tg + 62, o.c[1], { u: 25, l: 250, f: E });
      o.i.forEach(function (x, i) { var a = i / n * Math.PI * 2 - Math.PI / 2, cx = W / 2 + rx * Math.cos(a), cy = tg + ry * Math.sin(a); h += simpul(i, '<circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="' + u * .62 + '" fill="' + D + '" stroke="' + S + '" stroke-width="3"/>' + gb(x[0], cx, cy - 13, u * .68) + kotak(cx - 96, cy + u * .32, 192, x[1].length > 13 ? 58 : 42, N, S, 12) + tl(cx, cy + u * .32 + (x[1].length > 13 ? 29 : 21), x[1], { u: 22, l: 180, b: 2 })); });
      return pasang(w, o, h, 'Siklus: ' + nama(o, 1));
    },
    pusat: function (w, o) {
      var W = o.W || 800, H = o.H || 520, n = o.i.length, rx = W * .355, ry = H * .325, h = '', z = ZAT[o.z] || E, akh = '';
      o.i.forEach(function (x, i) {
        var a = (i + .5) / n * Math.PI * 2 - Math.PI / 2 + (n % 2 ? -Math.PI / n : 0), cx = W / 2 + rx * Math.cos(a), cy = H / 2 + ry * Math.sin(a), d = o.arah === 'keluar' ? 'M' + W / 2 + ' ' + H / 2 + 'L' + r1(cx) + ' ' + r1(cy) : 'M' + r1(cx) + ' ' + r1(cy) + 'L' + W / 2 + ' ' + H / 2;
        h += arus(d, z, 2, 2.2, 6);
        akh += simpul(i, kotak(cx - 100, cy - 70, 200, 140, D, S) + gb(x[0], cx, cy - 24, 80) + tl(cx, cy + 42, x[1], { u: 23, l: 184 }));
      });
      h += '<circle cx="' + W / 2 + '" cy="' + H / 2 + '" r="88" fill="' + N + '" stroke="' + E + '" stroke-width="4"/>' + gb(o.c[0], W / 2, H / 2 - (o.c[1] ? 16 : 0), o.c[1] ? 96 : 124) + (o.c[1] ? tl(W / 2, H / 2 + 52, o.c[1], { u: 21, l: 138, f: E }) : '') + akh;
      return pasang(w, o, h, (o.c[1] || '') + ': ' + nama(o, 1));
    },
    banding: function (w, o) {
      var W = o.W || 800, H = o.H || 520, h = '', n = o.i.length, tegak = W / H < 1, cw = tegak ? W - 30 : (W - 24 * (n + 1)) / n, ch = tegak ? (H - 20 * (n + 1)) / n : H - 24;
      o.i.forEach(function (x, i) {
        var X0 = tegak ? 15 : 24 + i * (cw + 24), Y0 = tegak ? 20 + i * (ch + 20) : 12, pn = x[2] || [], u = Math.min(cw * .62, ch - 100 - pn.length * 58, 230), s = kotak(X0, Y0, cw, ch, D, o.baik === undefined ? S : i === o.baik ? T : M, 18);
        s += gb(x[0], X0 + cw / 2, Y0 + 14 + u / 2, u) + tl(X0 + cw / 2, Y0 + u + 44, x[1], { u: n > 2 && !tegak ? 25 : 30, l: cw - 24, b: 2, w: 800 });
        pn.forEach(function (q, k) { var tanda = /^[+\-]/.test(q) ? q[0] : '', y = Y0 + u + 104 + k * ((ch - u - 116) / Math.max(1, pn.length)); s += (tanda ? '<circle cx="' + (X0 + 34) + '" cy="' + y + '" r="14" fill="' + (tanda === '+' ? T : M) + '"/>' + garis(tanda === '+' ? 'M' + (X0 + 27) + ' ' + y + 'l5 6 9-11' : 'M' + (X0 + 28) + ' ' + (y - 6) + 'l12 12M' + (X0 + 40) + ' ' + (y - 6) + 'l-12 12', '#fff', 4) : '<circle cx="' + (X0 + 34) + '" cy="' + y + '" r="7" fill="' + E + '"/>') + tl(X0 + 58, y, q.replace(/^[+\-]\s*/, ''), { a: 'start', u: 23, w: 500, l: cw - 74, b: 2 }); });
        h += simpul(i, s);
      });
      return pasang(w, o, h, 'Perbandingan ' + nama(o, 1));
    },
    // Kurva biaya penurunan emisi: lebar balok = potensi, tinggi = biaya per ton.
    macc: function (w, o) {
      var W = o.W || 800, H = o.H || 520, x0 = 30, lb = W - 60, tot = o.i.reduce(function (s, x) { return s + x[2]; }, 0), mx = Math.max.apply(0, o.i.map(function (x) { return x[1]; }).concat(0)), mn = Math.min.apply(0, o.i.map(function (x) { return x[1]; }).concat(0)), y1 = 24, bawah = H - 74, sk = (bawah - y1) / (mx - Math.min(mn, -mx * .16)), nol = y1 + mx * sk, x = x0, h = '';
      o.i.forEach(function (b, i) {
        var bw = lb * b[2] / tot, t = Math.max(8, Math.abs(b[1]) * sk), f = b[1] < 0 ? T : SERI[(i % 5) + 1] || E, yl = 30 + i * 33;
        h += simpul(i, '<g class="muncul" style="animation-delay:' + i * .3 + 's">' + kotak(x + 1.5, b[1] < 0 ? nol : nol - t, bw - 3, t, f, '', 3) + tl(x + bw / 2, b[1] < 0 ? nol + t + 16 : nol - t - 15, i + 1, { u: 22, w: 800, f: f }) + '</g>' + '<circle cx="' + (x0 + 14) + '" cy="' + yl + '" r="13" fill="' + f + '"/>' + tl(x0 + 14, yl, i + 1, { u: 17, w: 800, f: N }) + tl(x0 + 36, yl, b[0], { a: 'start', u: 20, l: W * .42 - 40, b: 1, w: 600 }));
        x += bw;
      });
      h += garis('M' + x0 + ' ' + nol + 'H' + (W - 24), P, 4) + tl(W - 30, nol + 20, o.nol || '0', { a: 'end', u: 19, w: 700, f: R }) + tl(W / 2, H - 42, '↔ ' + o.x, { u: 21, l: W - 40, b: 1, f: E }) + tl(W / 2, H - 16, '↕ ' + o.y, { u: 21, l: W - 40, b: 1, f: E });
      return pasang(w, o, h, 'Kurva biaya penurunan emisi: ' + nama(o, 0));
    },
    // Diagram tornado: ayunan hasil tiap asumsi, terbesar di atas.
    tornado: function (w, o) {
      var W = o.W || 800, H = o.H || 520, n = o.i.length, mx = o.i[0][1], jr = (H - 70) / n, tb = Math.min(jr * .46, 50), cx = W / 2, mk = W * .44, h = '';
      o.i.forEach(function (x, i) { var y = 14 + jr * i, s = Math.max(7, mk * x[1] / mx); h += simpul(i, tl(cx, y + 15, x[0] + ': ' + g.ESA_ANGKA(+x[1], 3) + (o.sat ? ' ' + o.sat : ''), { u: 24, l: W - 60, b: 1, w: 700 }) + '<g class="muncul" style="animation-delay:' + i * .25 + 's">' + kotak(cx - s, y + 34, s, tb, B, '', 6) + kotak(cx, y + 34, s, tb, O, '', 6) + '</g>' + garis('M' + cx + ' ' + (y + 28) + 'v' + (tb + 12), P, 4)); });
      h += tl(W * .06, H - 24, '◂ ' + (o.ujung || ['hasil turun'])[0], { a: 'start', u: 20, l: W * .42, b: 1, f: '#9dbcff' }) + tl(W * .94, H - 24, (o.ujung || ['', 'hasil naik'])[1] + ' ▸', { a: 'end', u: 20, l: W * .42, b: 1, f: '#ffc08a' });
      return pasang(w, o, h, 'Diagram tornado: ' + nama(o, 0));
    },
    batang: function (w, o) {
      var W = o.W || 800, H = o.H || 520, n = o.i.length, mx = Math.max.apply(0, o.i.map(function (x) { return +x[1]; })), cw = Math.min((W - 40) / n, 190), x0 = (W - cw * n) / 2, dasar = H - 92, tg = dasar - 70, h = garis('M20 ' + dasar + 'H' + (W - 20), R, 4);
      o.i.forEach(function (x, i) { var t = Math.max(6, x[1] / mx * tg), cx = x0 + cw * (i + .5), bw = Math.min(cw * .58, 96), f = x[2] === 'baik' ? T : x[2] === 'buruk' ? M : SERI[0]; h += simpul(i, '<g class="tumbuh" style="animation-delay:' + i * .18 + 's">' + kotak(cx - bw / 2, dasar - t, bw, t, f, '', 8) + '</g>' + tl(cx, dasar - t - 24, g.ESA_ANGKA(+x[1], 3) + (o.sat ? ' ' + o.sat : ''), { u: 28, l: cw - 4, b: 1, w: 800 }) + tl(cx, dasar + 44, x[0], { u: 23, l: cw - 10, b: 3, w: 600, f: P })); });
      return pasang(w, o, h, 'Grafik batang ' + nama(o, 0));
    },
    donat: function (w, o) {
      var W = o.W || 800, H = o.H || 520, tot = o.i.reduce(function (a, x) { return a + +x[1]; }, 0), q = 128, kl = 2 * Math.PI * q, cx = 200, cy = H / 2, jl = 0, h = '';
      o.i.forEach(function (x, i) { var f = x[1] / tot; if (!f) return; h += '<g class="simpul" data-i="' + i + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + q + '" fill="none" stroke="' + SERI[i % 6] + '" stroke-width="62" stroke-dasharray="' + (kl * f - 4).toFixed(1) + ' ' + (kl * (1 - f) + 4).toFixed(1) + '" transform="rotate(' + (jl * 360 - 90).toFixed(2) + ' ' + cx + ' ' + cy + ')" class="kabur" style="animation-delay:' + i * .3 + 's"/></g>'; jl += f; });
      if (o.c) h += tl(cx, cy, o.c, { u: 27, l: 150, b: 3, w: 800 });
      var jr = Math.min(84, (H - 30) / o.i.length), y0 = H / 2 - jr * (o.i.length - 1) / 2;
      o.i.forEach(function (x, i) { h += simpul(i, kotak(398, y0 + i * jr - 14, 28, 28, SERI[i % 6], '', 8) + tl(442, y0 + i * jr, x[0], { a: 'start', u: 25, l: 226, b: 2, w: 600 }) + tl(W - 14, y0 + i * jr, g.ESA_ANGKA(+x[1], 3) + (o.sat ? ' ' + o.sat : ''), { a: 'end', u: 28, w: 800, l: 120, b: 1, f: E })); });
      return pasang(w, o, h, 'Komposisi ' + nama(o, 0));
    },
    garis: function (w, o) {
      var W = o.W || 800, H = o.H || 520, x0 = 74, x1 = W - 30, y0 = H - 92, y1 = 62, semua = [].concat.apply([], o.s.map(function (s) { return s[1]; })), mn = Math.min.apply(0, semua), mx = Math.max.apply(0, semua), h = garis('M' + x0 + ' ' + (y1 - 14) + 'V' + y0 + 'H' + x1, R, 5);
      if (o.min !== undefined) mn = Math.min(mn, o.min); if (o.maks !== undefined) mx = Math.max(mx, o.maks);
      if (mx === mn) mx = mn + 1;
      [0, 1, 2].forEach(function (i) { h += garis('M' + (x0 + 6) + ' ' + (y1 + (y0 - y1) * i / 3) + 'H' + x1, S, 2, 'stroke-dasharray="4 10"'); });
      if (mn < 0 && mx > 0) { var ny = y0 - 14 + mn / (mx - mn) * (y0 - y1 - 34); h += garis('M' + (x0 + 2) + ' ' + r1(ny) + 'H' + x1, P, 3) + tl(x0 - 8, ny, '0', { u: 20, a: 'end' }); }
      if (o.tanda) { var tx = x0 + (x1 - x0) * o.tanda[0]; h += garis('M' + tx + ' ' + y1 + 'V' + y0, M, 3, 'stroke-dasharray="8 9"') + tl(tx, y1 - 20, o.tanda[1], { u: 21, l: 240, b: 1, f: '#ffb4a8', a: o.tanda[0] > .75 ? 'end' : o.tanda[0] < .2 ? 'start' : 'middle' }); }
      var py = function (v) { return y0 - 14 - (v - mn) / (mx - mn) * (y0 - y1 - 34); }, px = function (k, n) { return x0 + 8 + (x1 - x0 - 26) * k / (n - 1); };
      // celah: arsiran di antara dua kurva (penghematan); sebar: titik data di sekitar garis pertama (regresi).
      if (o.celah && o.s.length > 1) { var ca = o.s[0][1], cb = o.s[1][1]; h += '<path class="muncul" style="animation-delay:1.2s" d="M' + ca.map(function (v, k) { return r1(px(k, ca.length)) + ' ' + r1(py(v)); }).concat(cb.map(function (v, k) { return r1(px(k, cb.length)) + ' ' + r1(py(v)); }).reverse()).join('L') + 'z" fill="#4fb477" opacity=".38"/>'; }
      if (o.sebar) { var sa = o.s[0][1], ns = 12; for (var q = 0; q < ns; q++) { var u = q / (ns - 1) * (sa.length - 1), f0 = Math.floor(Math.min(u, sa.length - 2)), v = sa[f0] + (sa[f0 + 1] - sa[f0]) * (u - f0) + [1, -1.4, .6, 1.5, -.9, -.3, 1.2, -1.3, .4, -.8, 1.1, -.6][q] * (mx - mn) * .06; h += '<circle class="muncul" style="animation-delay:' + q * .08 + 's" cx="' + r1(px(u, sa.length)) + '" cy="' + r1(Math.min(y0 - 8, py(v))) + '" r="9" fill="' + K + '"/>'; } }
      o.s.forEach(function (s, i) {
        var n = s[1].length, t = s[1].map(function (v, k) { return [x0 + 8 + (x1 - x0 - 26) * k / (n - 1), y0 - 14 - (v - mn) / (mx - mn) * (y0 - y1 - 34)]; }), d = 'M' + r1(t[0][0]) + ' ' + r1(t[0][1]);
        for (var k = 0; k < n - 1; k++) { var a = t[Math.max(0, k - 1)], b = t[k], c = t[k + 1], e = t[Math.min(n - 1, k + 2)], jp = function (y) { return Math.min(Math.max(y, Math.min(b[1], c[1])), Math.max(b[1], c[1])); }; if (o.patah === 2) d += 'H' + r1(c[0]) + 'V' + r1(c[1]); else if (o.patah) d += 'L' + r1(c[0]) + ' ' + r1(c[1]); else d += 'C' + r1(b[0] + (c[0] - a[0]) / 6) + ' ' + r1(jp(b[1] + (c[1] - a[1]) / 6)) + ' ' + r1(c[0] - (e[0] - b[0]) / 6) + ' ' + r1(jp(c[1] - (e[1] - b[1]) / 6)) + ' ' + r1(c[0]) + ' ' + r1(c[1]); }
        h += '<g class="simpul" data-i="' + i + '">' + (o.isi ? '<path d="' + d + 'V' + y0 + 'H' + (x0 + 8) + 'z" fill="' + SERI[i % 6] + '" opacity=".22"/>' : '') + garis(d, SERI[i % 6], 7, 'pathLength="1" class="lukis" style="animation-delay:' + i * .5 + 's"') + '<circle r="11" fill="' + SERI[i % 6] + '" stroke="#fff" stroke-width="3"><animateMotion dur="6s" repeatCount="indefinite" path="' + d + '" calcMode="linear"/></circle></g>';
      });
      var lx = x0 + 4; if (o.s.length > 1 || o.s[0][0]) { h += '<g>'; var lb = (x1 - x0) / o.s.length; o.s.forEach(function (s, i) { h += kotak(lx + i * lb, 8, 24, 10, SERI[i % 6], '', 5) + tl(lx + i * lb + 34, 13, s[0], { a: 'start', u: 21, l: lb - 42, b: 1, w: 600 }); }); h += '</g>'; }
      if (o.xl) o.xl.forEach(function (q, i) { h += tl(x0 + 8 + (x1 - x0 - 26) * i / (o.xl.length - 1), y0 + 24, q, { u: 20, w: 500, l: (x1 - x0) / o.xl.length, b: 1, f: R, a: i === 0 ? 'start' : i === o.xl.length - 1 ? 'end' : 'middle' }); });
      h += tl((x0 + x1) / 2, H - 24, o.x, { u: 24, l: W - 120, b: 1 }) + '<g transform="translate(34 ' + (y0 + y1) / 2 + ') rotate(-90)">' + tl(0, 0, o.y, { u: 24, l: y0 - y1 + 30, b: 1 }) + '</g>';
      return pasang(w, o, h, 'Grafik ' + o.y + ' terhadap ' + o.x);
    },
    lapis: function (w, o) {
      var W = o.W || 800, H = o.H || 520, n = o.i.length, jr = Math.min(96, (H - 30) / n), y0 = (H - jr * n) / 2, kiri = o.o ? 236 : 20, h = o.o ? gb(o.o, 118, H / 2, 200) : '';
      o.i.forEach(function (x, i) { var f = SERI[i % 6]; h += simpul(i, kotak(kiri, y0 + i * jr + 5, W - kiri - 20, jr - 10, D, f, 14) + kotak(kiri, y0 + i * jr + 5, 18, jr - 10, f, '', 8) + tl(kiri + 40, y0 + i * jr + jr / 2 - (x[1] ? 14 : 0), x[0], { a: 'start', u: 26, l: W - kiri - 74, b: 1, w: 800 }) + (x[1] ? tl(kiri + 40, y0 + i * jr + jr / 2 + 17, x[1], { a: 'start', u: 21, l: W - kiri - 74, b: 1, w: 500, f: R }) : '')); });
      return pasang(w, o, h, 'Lapisan: ' + nama(o, 0));
    },
    tingkat: function (w, o) {
      var W = o.W || 800, H = o.H || 520, n = o.i.length, cw = (W - 30) / n, h = '', titik = [];
      o.i.forEach(function (x, i) { var t = 172 + (H - 314) * i / Math.max(1, n - 1), X0 = 15 + i * cw; titik.push([X0 + cw / 2, H - 14 - t - 26]); h += simpul(i, kotak(X0 + 4, H - 14 - t, cw - 8, t, D, SERI[i % 6], 12) + '<circle cx="' + (X0 + cw / 2) + '" cy="' + (H - 14 - t + 26) + '" r="19" fill="' + SERI[i % 6] + '"/>' + tl(X0 + cw / 2, H - 14 - t + 26, i + 1, { u: 22, w: 800, f: N }) + tl(X0 + cw / 2, H - 14 - t + 50, x[0], { u: 24, l: cw - 20, b: 2, atas: 1, w: 800 }) + (x[1] && t > 150 ? tl(X0 + cw / 2, H - 14 - t + 108, x[1], { u: 20, l: cw - 20, b: Math.max(1, Math.floor((t - 112) / 24)), atas: 1, w: 500, f: R }) : '')); });
      var d = 'M' + titik.map(function (q) { return r1(q[0]) + ' ' + r1(q[1]); }).join('L');
      h += garis(d, E, 4, 'stroke-dasharray="3 11"') + '<g><g transform="translate(-42 -84)"><g transform="scale(.42)">' + g.esaGambar(o.o || 'teknisi') + '</g></g><animateMotion dur="' + n * 1.6 + 's" repeatCount="indefinite" path="' + d + '" calcMode="linear"/></g>';
      return pasang(w, o, h, 'Tahapan: ' + nama(o, 0));
    },
    ukur: function (w, o) {
      var W = o.W || 800, H = o.H || 520, cx = W / 2, cy = H - 120, q = 262, mn = o.min || 0, sd = function (v) { return -180 + 180 * (v - mn) / (o.maks - mn); }, tt = function (a, s) { return [cx + s * Math.cos(a * Math.PI / 180), cy + s * Math.sin(a * Math.PI / 180)]; }, h = '', lalu = mn, WR = { h: '#4fb477', k: K, m: M };
      o.zona.forEach(function (z) { var a = tt(sd(lalu) + 1, q), b = tt(sd(z[0]) - 1, q); h += garis('M' + r1(a[0]) + ' ' + r1(a[1]) + 'A' + q + ' ' + q + ' 0 0 1 ' + r1(b[0]) + ' ' + r1(b[1]), WR[z[2]] || T, 44, 'style="stroke-linecap:butt"'); var sm = (sd(lalu) + sd(z[0])) / 2, hw = Math.min(75, z[1].length * 6), hh = z[1].length * 12 > 150 ? 27 : 14, rj = q - 40, md = tt(sm, rj); while (rj > 96 && Math.hypot(Math.abs(md[0] - cx) + hw, Math.abs(md[1] - cy) + hh) > q - 28) { rj -= 4; md = tt(sm, rj); } h += tl(md[0], md[1], z[1], { u: 22, l: 150, b: 2, w: 600 }); lalu = z[0]; });
      var ak = sd(o.nilai); h += '<g transform="translate(' + cx + ' ' + cy + ') rotate(' + ak + ')"><g class="goyang"><circle r="230" fill="none"/>' + garis('M0 0H84', P, 12) + '</g></g><circle cx="' + cx + '" cy="' + cy + '" r="24" fill="' + E + '"/>';
      h += tl(cx, cy + 64, (typeof o.nilai === 'number' ? g.ESA_ANGKA(o.nilai, 3) : o.nilai) + ' ' + (o.sat || ''), { u: 44, w: 800, l: 420, b: 1, f: E }) + tl(cx - q, cy + 34, g.ESA_ANGKA(mn, 2), { u: 22, f: R }) + tl(cx + q, cy + 34, g.ESA_ANGKA(o.maks, 2), { u: 22, f: R }) + (o.c ? tl(cx, cy + 100, o.c, { u: 22, w: 500, l: 560, b: 1, f: R }) : '');
      return pasang(w, o, h, 'Penunjuk ' + o.nilai + ' ' + (o.sat || ''));
    },
    gelombang: function (w, o) {
      var W = o.W || 800, H = o.H || 520, m = o.m || 'satu', cy = H / 2, am = H * .3, id = 'k' + Math.random().toString(36).slice(2, 8), pj = 260, h = '', L = W + pj * 2;
      var f = { satu: [[0, 1, K]], tiga: [[0, 1, M], [o.balik ? 240 : 120, 1, K], [o.balik ? 120 : 240, 1, B]], geser: [[0, 1, K], [o.sudut === undefined ? 60 : o.sudut, o.sama ? 1 : .72, B]], harmonik: [[0, 1, '#8f9bb8'], ['h', 1, K]], kedip: [['s', 1, K]], naik: [['n', 1, K]], dc: [['d', 1, K], [0, .6, '#9fb0d6']], pwm: [['p', 1, T], [0, .9, K]], putus: [['0', 1, K]] }[m] || [[0, 1, K]];
      var lk = function (z) { var d = '', a = am * z[1]; for (var x = 0; x <= L; x += 4) { var t = x / pj * 2 * Math.PI, y; if (z[0] === 'h') y = Math.sin(t) + .3 * Math.sin(5 * t) + .16 * Math.sin(7 * t); else if (z[0] === 'd') y = .6; else if (z[0] === 'p') y = (Math.sin(t) > (((x / 26) % 1) * 2 - 1) ? 1 : -1); else y = Math.sin(t - (typeof z[0] === 'number' ? z[0] * Math.PI / 180 : 0)); d += (x ? 'L' : 'M') + x + ' ' + r1(cy - y * a); } return d; };
      if (/^(kedip|naik|putus)$/.test(m)) { var dd = '', sk = m === 'kedip' ? .4 : m === 'naik' ? 1.38 : 0; for (var x = 0; x <= W; x += 3) { var di = x > W * .36 && x < W * .66; dd += (x ? 'L' : 'M') + x + ' ' + r1(cy - Math.sin(x / 100 * 2 * Math.PI) * am * .72 * (di ? sk : 1)); } h += kotak(W * .36, 40, W * .3, H - 110, 'rgba(255,107,87,.14)', '', 8) + garis('M0 ' + cy + 'H' + W, S, 3) + garis(dd, K, 6, 'pathLength="1" class="lukis"') + '<circle r="10" fill="#fff"><animateMotion dur="7s" repeatCount="indefinite" path="' + dd + '" calcMode="linear"/></circle>'; }
      else { h += '<clipPath id="' + id + '"><rect width="' + W + '" height="' + H + '"/></clipPath><g clip-path="url(#' + id + ')">' + garis('M0 ' + cy + 'H' + W, S, 3); f.forEach(function (z) { h += '<g class="lari">' + garis(lk(z), z[2], 7) + '</g>'; }); h += '</g>'; }
      var lb = o.l || [], ww = W / Math.max(1, lb.length), wr = m === 'harmonik' || m === 'dc' ? f.map(function (z) { return z[2]; }) : f.map(function (z) { return z[2]; });
      lb.forEach(function (q, i) { h += (lb.length > 1 && f.length > 1 ? '<circle cx="' + (ww * i + 24) + '" cy="' + (H - 26) + '" r="10" fill="' + (wr[i] || P) + '"/>' : '') + tl(lb.length > 1 && f.length > 1 ? ww * i + 44 : ww * (i + .5), H - 26, q, { u: 24, l: ww - 54, b: 1, a: lb.length > 1 && f.length > 1 ? 'start' : 'middle' }); });
      return pasang(w, o, h, 'Gelombang: ' + lb.join(', '));
    },
    pohon: function (w, o) {
      var W = o.W || 800, H = o.H || 520, h = '', c2 = [[W * .25, 'Ya', o.ya, o.netral ? B : T], [W * .75, 'Tidak', o.tidak, o.netral ? E : M]];
      c2.forEach(function (c) { h += arus('M' + W / 2 + ' 120V168H' + c[0] + 'V250', c[3], 3, 2.6, 7); });
      h += kotak(W * .12, 18, W * .76, 112, D, E, 56) + tl(W / 2, 74, o.q, { u: 28, l: W * .66, b: 2, w: 800 });
      c2.forEach(function (c, i) { h += '<circle cx="' + c[0] + '" cy="204" r="0"/>' + kotak(c[0] - 46, 186, 92, 38, c[3], '', 19) + tl(c[0], 205, c[1], { u: 23, w: 800, f: N }) + simpul(i, kotak(c[0] - W * .225, 252, W * .45, H - 266, D, c[3]) + gb(c[2][0], c[0], 330, 128) + tl(c[0], H - 72, c[2][1], { u: 25, l: W * .4, b: 3 })); });
      return pasang(w, o, h, o.q + ' Ya: ' + o.ya[1] + '. Tidak: ' + o.tidak[1]);
    },
    matriks: function (w, o) {
      var W = o.W || 800, H = o.H || 520, n = 5, x0 = 84, y0 = 16, cw = (W - x0 - 20) / n, ch = (H - y0 - 62) / n, h = '';
      for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) { var sk = (i + 1) * (n - j); if (o.baik) sk = (n - i) * (j + 1); h += kotak(x0 + i * cw + 3, y0 + j * ch + 3, cw - 6, ch - 6, sk >= 15 ? '#8f3227' : sk >= 8 ? '#9a6b1f' : sk >= 4 ? '#5f6b2a' : '#1f5e4a', '', 8); }
      o.i.forEach(function (x, i) { var cx = x0 + (x[1] - .5) * cw, cy = y0 + (n - x[2] + .5) * ch; h += simpul(i, '<g class="dn"><circle cx="' + cx + '" cy="' + cy + '" r="' + (ch * .36) + '" fill="' + P + '"/></g>' + tl(cx, cy, String.fromCharCode(65 + i), { u: 28, f: N, w: 800 })); });
      h += tl(x0 + (W - x0) / 2, H - 24, o.x + ' →', { u: 24, l: 500, b: 1 }) + '<g transform="translate(40 ' + (y0 + ch * 2.5) + ') rotate(-90)">' + tl(0, 0, o.y + ' →', { u: 24, l: 400, b: 1 }) + '</g>';
      return pasang(w, o, h, (o.baik ? 'Matriks pilihan: ' : 'Matriks risiko: ') + nama(o, 0));
    },
    waktu: function (w, o) {
      var W = o.W || 800, H = o.H || 520, n = o.i.length, h = '';
      if (W / H > 2.2) { var cw = W / n, y = H * .36; h += arus('M30 ' + y + 'H' + (W - 30), E, 4, 7, 8); o.i.forEach(function (x, i) { var cx = cw * (i + .5); h += simpul(i, '<circle cx="' + cx + '" cy="' + y + '" r="20" fill="' + SERI[i % 6] + '" stroke="' + N + '" stroke-width="6"/>' + tl(cx, y - 60, x[0], { u: 32, w: 800, l: cw - 14, b: 2, f: E }) + tl(cx, y + 44, x[1], { u: 25, w: 600, l: cw - 22, b: 5, atas: 1 })); }); }
      else { var jr = (H - 16) / n, yy; h += arus('M200 ' + (8 + jr / 2) + 'V' + (H - 8 - jr / 2), E, 3, 5, 8); o.i.forEach(function (x, i) { yy = 8 + jr * (i + .5); h += simpul(i, '<circle cx="200" cy="' + yy + '" r="17" fill="' + SERI[i % 6] + '" stroke="' + N + '" stroke-width="5"/>' + tl(168, yy, x[0], { a: 'end', u: 27, w: 800, l: 156, b: 2, f: E }) + kotak(238, yy - Math.min(38, jr / 2 - 5), W - 252, Math.min(76, jr - 10), D, S) + tl(258, yy, x[1], { a: 'start', u: 24, w: 600, l: W - 296, b: 2 })); }); }
      return pasang(w, o, h, 'Urutan waktu: ' + o.i.map(function (x) { return x.slice(0, 2).join(' '); }).join(', '));
    },
    dialog: function (w, o) {
      var W = o.W || 800, H = o.H || 520, n = o.i.length, jr = H / n, h = '';
      o.i.forEach(function (x, i) { var kiri = i % 2 === 0, u = Math.min(jr - 16, 190), cx = kiri ? u / 2 + 10 : W - u / 2 - 10, y = jr * i + 10, bx = kiri ? u + 44 : 14, bw = W - u - 58; h += '<g class="muncul" style="animation-delay:' + i * .8 + 's">' + gb(x[0], cx, y + (jr - 16) / 2, u) + kotak(bx, y + 6, bw, jr - 32, kiri ? P : '#d6f1ec', '', 22) + '<path d="M' + (kiri ? bx + 4 : bx + bw - 4) + ' ' + (y + jr / 2 - 24) + 'l' + (kiri ? -24 : 24) + ' 14 ' + (kiri ? 24 : -24) + ' 14z" fill="' + (kiri ? P : '#d6f1ec') + '"/>' + tl(bx + bw / 2, y + 6 + (jr - 32) / 2, x[1], { u: 28, l: bw - 44, b: 4, w: 600, f: N }) + '</g>'; });
      return pasang(w, o, h, o.i.map(function (x) { return x[0] + ': ' + x[1]; }).join(' '));
    },
    pandang: function (w, o) {
      var W = o.W || 800, H = o.H || 520, n = o.i.length, lt = { siang: ['#2b5c8a', '#7db6d8', '#3f7f58'], malam: ['#0b1024', '#24305c', '#1d3a35'], laut: ['#2b5c8a', '#8cc3dc', '#22679a'], gunung: ['#3a4a7a', '#e2a27c', '#4c6b46'], ruang: ['#232c4c', '#2e3a62', '#4a5268'], pabrik: ['#46506e', '#b08f7a', '#59606f'] }[o.latar] || ['#2b5c8a', '#7db6d8', '#3f7f58'], id = 'l' + Math.random().toString(36).slice(2, 8), dasar = H * .7, h = '';
      h += '<defs><linearGradient id="' + id + '" x2="0" y2="1"><stop stop-color="' + lt[0] + '"/><stop offset="1" stop-color="' + lt[1] + '"/></linearGradient></defs>' + kotak(0, 0, W, H, 'url(#' + id + ')', '', 18);
      if (o.latar === 'ruang') { for (var i = 1; i < 6; i++) h += garis('M' + W * i / 6 + ' 0V' + dasar, '#3a466f', 3); h += kotak(W * .3, 22, W * .4, 14, P, '', 7); }
      else { h += o.latar === 'malam' ? '<circle cx="' + (W - 90) + '" cy="76" r="34" fill="' + P + '"/>' + [60, 180, 300, 420, 540, 650].map(function (x, i) { return '<circle class="kd" style="animation-delay:-' + i * .4 + 's" cx="' + x + '" cy="' + (30 + i * 37 % 90) + '" r="3" fill="#fff"/>'; }).join('') : gb('matahari', W - 84, 78, 112); if (o.latar === 'gunung') h += '<path d="M0 ' + dasar + 'L170 ' + dasar * .42 + ' 300 ' + dasar * .78 + ' 460 ' + dasar * .34 + ' ' + W + ' ' + dasar + 'z" fill="#39466b"/>'; if (o.latar === 'pabrik') h += '<path d="M0 ' + dasar + 'v-90h90v-46h50v46h130v-120h30v120h90v-60h110v60h110v-150h34v150H' + W + 'v90z" fill="#3b435c"/>'; h += '<g class="hanyut">' + gb('awan', 130, 66, 104) + '</g>'; }
      h += o.latar === 'laut' ? '<path d="M0 ' + dasar + 'q50-14 100 0t100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0V' + H + 'H0z" fill="' + lt[2] + '"/>' : kotak(0, dasar, W, H - dasar, lt[2], '', 0);
      var cw = W / n, u = Math.min(cw * .92, dasar * .72, 230), yk = dasar + 26;
      if (o.z) h += arus('M' + cw / 2 + ' ' + yk + 'H' + (W - cw / 2), ZAT[o.z] || K, n * 2, 4, 7);
      o.i.forEach(function (x, i) { h += simpul(i, gb(x[0], cw * (i + .5), dasar + 12 - u / 2 + 8, u) + kotak(cw * i + 8, H - 88, cw - 16, 70, 'rgba(13,18,34,.82)', '', 14) + tl(cw * (i + .5), H - 53, x[1], { u: 25, l: cw - 30, b: 2 })); });
      return pasang(w, o, h, 'Pemandangan: ' + nama(o, 1));
    },
    bumi: function (w, o) {
      var W = o.W || 800, H = o.H || 520, n = o.i.length, y0 = 176, jr = (H - y0) / n, wn = { tanah: '#6e5136', kedap: '#5a6280', pori: '#c08a52', panas: '#c9563a', air: '#2f6ea8', garam: '#8a93a8', batu: '#4b4238' }, z = ZAT[o.z] || B, h = kotak(0, 0, W, y0, '#23406b', '', 14) + kotak(0, y0 - 8, W, 14, '#4fb477', '', 0), xs = o.arah === 'dua' ? [W * .4, W * .6] : [W * .5];
      o.i.forEach(function (x, i) { h += simpul(i, kotak(0, y0 + i * jr, W, jr + 1, wn[x[2]] || ['#6e5136', '#5a6280', '#c08a52', '#c9563a'][i % 4], '', 0) + (x[2] === 'pori' || x[2] === 'panas' ? [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (k) { return '<circle class="kd" style="animation-delay:-' + k * .3 + 's" cx="' + (40 + k * 78) + '" cy="' + (y0 + i * jr + jr * (k % 2 ? .3 : .75)) + '" r="6" fill="' + z + '" opacity=".6"/>'; }).join('') : '') + kotak(12, y0 + (i + .5) * jr - 32, W * .3, 64, 'rgba(13,18,34,.78)', '', 12) + tl(12 + W * .15, y0 + (i + .5) * jr, x[0], { u: 24, l: W * .28, b: 2 }) + (x[1] ? kotak(W * .7 - 12, y0 + (i + .5) * jr - 32, W * .3, 64, 'rgba(13,18,34,.78)', '', 12) + tl(W * .85 - 12, y0 + (i + .5) * jr, x[1], { u: 21, l: W * .28, b: 2, w: 500, f: '#dfe4f0' }) : '')); });
      if (o.arah) xs.forEach(function (x, k) { var turun = o.arah === 'turun' || (o.arah === 'dua' && k === 1), a = y0 - 26, b = H - jr * .42; h += kotak(x - 13, a, 26, b - a, A, '', 5) + kotak(x - 7, a, 14, b - a, N, '', 3) + arus(turun ? 'M' + x + ' ' + a + 'V' + b : 'M' + x + ' ' + b + 'V' + a, o.arah === 'dua' && k === 1 ? B : z, 5, 3, 6, true); });
      var at = o.atas || (o.arah ? [['sumur', 'Kepala sumur']] : []), aw = W / at.length; at.forEach(function (x, i) { var cx = aw * (i + .5); h += gb(x[0], cx, 76, 128) + tl(cx + 72, 40, x[1], { a: 'start', u: 23, l: aw / 2 - 74, b: 3 }); });
      return pasang(w, o, h, 'Penampang bawah tanah: ' + nama(o, 0));
    },
    energi: function (w, o) {
      var W = o.W || 800, H = o.H || 520, tot = o.i.reduce(function (a, x) { return a + +x[1]; }, 0), tg = Math.min(300, H - 190), h = '', y = H / 2 - tg / 2, sela = (H - 40 - tg) / Math.max(1, o.i.length - 1), yk = 20;
      h += kotak(12, y - 4, 150, tg + 8, D, E) + gb(o.masuk[0], 87, H / 2 - 38, 116) + tl(87, H / 2 + 54, o.masuk[1], { u: 24, l: 134, b: 3 });
      if (o.i.length === 1) sela = 0;
      o.i.forEach(function (x, i) { yk = Math.min(Math.max(yk, 24), H - 44); var t = Math.max(8, tg * x[1] / tot), f = x[2] === 'rugi' ? '#a8503f' : T, xa = 164, xb = W - 262, d = 'M' + xa + ' ' + r1(y) + 'C' + (xa + 150) + ' ' + r1(y) + ' ' + (xb - 150) + ' ' + r1(yk) + ' ' + xb + ' ' + r1(yk) + 'V' + r1(yk + t) + 'C' + (xb - 150) + ' ' + r1(yk + t) + ' ' + (xa + 150) + ' ' + r1(y + t) + ' ' + xa + ' ' + r1(y + t) + 'z', m = 'M' + xa + ' ' + r1(y + t / 2) + 'C' + (xa + 150) + ' ' + r1(y + t / 2) + ' ' + (xb - 150) + ' ' + r1(yk + t / 2) + ' ' + xb + ' ' + r1(yk + t / 2); h += simpul(i, '<path d="' + d + '" fill="' + f + '" opacity=".8"/>' + arus(m, x[2] === 'rugi' ? O : K, 3, 3, Math.min(7, t / 2 + 2), true) + tl(W - 248, yk + t / 2 - 15, x[0], { a: 'start', u: 25, l: 236, b: 1, w: 700 }) + tl(W - 248, yk + t / 2 + 18, g.ESA_ANGKA(+x[1], 3) + ' ' + (o.sat || '%'), { a: 'start', u: 27, l: 236, b: 1, w: 800, f: E })); y += t; yk += t + Math.max(sela * (o.i.length > 1 ? 1 : 0), 0); });
      return pasang(w, o, h, 'Aliran energi: ' + nama(o, 0));
    },
    rangkai: function (w, o) {
      var W = o.W || 800, H = o.H || 520, n = o.i.length, h = '', d;
      var sb = kotak(20, H / 2 - 92, 160, 184, D, E) + gb(o.sumber[0], 100, H / 2 - 24, 122) + tl(100, H / 2 + 62, o.sumber[1], { u: 23, l: 146 });
      if (o.m === 'paralel') { var jr = (H - 20) / n; o.i.forEach(function (x, i) { var y = 10 + jr * (i + .5); d = 'M100 ' + H / 2 + 'H270V' + y + 'H' + (W - 40) + 'V' + (H - 6) + 'H100V' + H / 2; h += arus(d, K, 6, 6 + i, 7); }); o.i.forEach(function (x, i) { var y = 10 + jr * (i + .5), t = Math.min(jr - 14, 128); h += simpul(i, kotak(330, y - t / 2, W - 410, t, D, S) + gb(x[0], 330 + t / 2 + 6, y, t - 12) + tl(340 + t, y, x[1], { a: 'start', u: 26, l: W - 432 - t, b: 2 })); }); }
      else { var cw = (W - 220) / n; d = 'M100 ' + H / 2 + 'V60H' + (W - 24) + 'V' + (H - 50) + 'H100V' + H / 2; h += arus(d, K, 12, 9, 8); h = h.replace('V60H', 'V' + H * .32 + 'H').split('V60H').join('V' + H * .32 + 'H'); o.i.forEach(function (x, i) { var cx = 210 + cw * (i + .5), t = Math.min(230, H * .5); h += simpul(i, kotak(cx - cw / 2 + 8, H * .32 - t / 2 + 20, cw - 16, t, D, S) + gb(x[0], cx, H * .32 - 14, Math.min(cw - 34, t - 76)) + tl(cx, H * .32 + t / 2 - 10, x[1], { u: 24, l: cw - 28, b: 2 })); }); }
      return pasang(w, o, h + sb, 'Rangkaian ' + (o.m || 'seri') + ': ' + nama(o, 1));
    },
    duajalur: function (w, o) {
      var W = o.W || 800, H = o.H || 520, SB = simbolSatuGaris(W, null), h = '', aks = '', atas = 62, bawah = o.beban ? 128 : 20, sempit = W < 700;
      o.i.forEach(function (x, i) {
        var cx = W * (i ? .6 : .12), lis = x[1], jr = (H - atas - bawah) / lis.length, wr = i ? B : K, isi = '';
        var jalan = o.beban ? 'M' + cx + ' ' + (atas - 8) + 'V' + (H - bawah + 20) + 'H' + (i ? W / 2 + 52 : W / 2 - 52) : 'M' + cx + ' ' + (atas - 8) + 'V' + (H - bawah), mati = o.putus === i;
        h += mati ? garis(jalan, S, 5, 'stroke-dasharray="10 12"') + garis('M' + (cx - 20) + ' ' + (atas - 2) + 'l40 40m0-40l-40 40', M, 9) : arus(jalan, wr, 5, 4, 6);
        isi += kotak(cx - 44, 8, W * .4, 42, N, wr, 21) + tl(cx - 44 + W * .2, 29, x[0], { u: 23, l: W * .36, b: 1, w: 800 });
        lis.forEach(function (q, k) { var y = atas + jr * (k + .5); isi += (SB[q[0]] || SB.cb)(cx, y, q[1]) + tl(cx + (q[0] === 'relai' ? 104 : 46), y, q[1], { a: 'start', u: 22, l: W * .4 - (q[0] === 'relai' ? 106 : 50), b: sempit ? 2 : 1 }); });
        aks += simpul(i, isi);
      });
      if (o.beban) aks += kotak(W / 2 - 52, H - bawah - 2, 104, 92, N, E, 12) + gb(o.beban[0], W / 2, H - bawah + 44, 82) + tl(W / 2, H - 18, o.beban[1], { u: 22, l: W * .5, b: 1, f: E });
      return pasang(w, o, h + aks, 'Dua jalur: ' + nama(o, 0));
    },
    sld: function (w, o) {
      var W = o.W || 800, H = o.H || 520, bb = o.beban || [], n = o.i.length, bawah = bb.length ? 132 : 24, jr = (H - bawah - 10) / n, cx = bb.length ? W * .32 : W / 2, h = '', y;
      var yp = o.putus === undefined ? 10 : 10 + jr * (o.putus + .5); if (yp > 10) h += garis('M' + cx + ' 10V' + yp, '#3a4668', 7); h += arus('M' + cx + ' ' + yp + 'V' + (10 + jr * (n - (bb.length ? .5 : 0))), K, 5, 4, 6);
      var SB = simbolSatuGaris(W, bb);
      var aks = '';
      bb.forEach(function (x, i) { var bx = 40 + (W - 80) * (i + .5) / bb.length, yb = 10 + jr * (n - .5); h += arus('M' + bx + ' ' + yb + 'V' + (H - 90), K, 2, 1.8, 6); aks += simpul(n + i, gb(x[0], bx, H - 76, 84) + tl(bx, H - 17, x[1], { u: 22, l: (W - 90) / bb.length, b: 1 })); });
      o.i.forEach(function (x, i) { y = 10 + jr * (i + .5); aks += simpul(i, (SB[x[0]] || SB.cb)(cx, y, x[1]) + tl(cx + (x[0] === 'relai' ? 106 : 52), x[0] === 'bus' ? y - 24 : y, x[1], { a: 'start', u: 24, l: W - cx - 60, b: 1 }) + (o.ggn === i ? '<g class="kd">' + gb('petir', cx - 74, y, 62) + '</g>' : '')); });
      return pasang(w, o, h + aks, 'Diagram satu garis: ' + nama(o, 1));
    },
    timbang: function (w, o) {
      var W = o.W || 800, H = o.H || 520, a = o.berat === 'kiri' ? -7 : o.berat === 'kanan' ? 7 : 0, h = garis('M' + W / 2 + ' 90V' + (H - 40) + 'M' + (W / 2 - 110) + ' ' + (H - 34) + 'h220', E, 14), rr = W * .29, sisi = function (x, k) { var s = k ? 1 : -1, cx = W / 2 + s * rr * Math.cos(a * Math.PI / 180), cy = 92 + s * rr * Math.sin(a * Math.PI / 180); return simpul(k, garis('M' + cx + ' ' + cy + 'l-96 80M' + cx + ' ' + cy + 'l96 80', A, 4) + kotak(cx - 128, cy + 82, 256, 226, D, k ? B : T, 24) + gb(x[0], cx, cy + 162, 136) + tl(cx, cy + 268, x[1], { u: 25, l: 236, b: 2 })); };
      h += '<g transform="rotate(' + a + ' ' + W / 2 + ' 92)">' + garis('M' + (W / 2 - rr) + ' 92H' + (W / 2 + rr), E, 14) + '</g><circle cx="' + W / 2 + '" cy="92" r="20" fill="' + K + '"/><g class="ayun">' + sisi(o.kiri, 0) + sisi(o.kanan, 1) + '</g>';
      return pasang(w, o, h, o.kiri[1] + ' dibanding ' + o.kanan[1]);
    },
    corong: function (w, o) {
      var W = o.W || 800, H = o.H || 520, n = o.i.length, jr = (H - 20) / n, h = '', at = W * .94, bw = W * .4;
      o.i.forEach(function (x, i) { var a = at - (at - bw) * i / n, b = at - (at - bw) * (i + 1) / n, y = 10 + jr * i; h += simpul(i, '<path d="M' + (W - a) / 2 + ' ' + (y + 3) + 'h' + a + 'L' + (W + b) / 2 + ' ' + (y + jr - 3) + 'h' + -b + 'z" fill="' + D + '" stroke="' + SERI[i % 6] + '" stroke-width="4" stroke-linejoin="round"/>' + tl(W / 2, y + jr / 2 - (x[1] ? 15 : 0), x[0], { u: 27, l: b - 50, b: 1, w: 800 }) + (x[1] ? tl(W / 2, y + jr / 2 + 18, x[1], { u: 21, l: b - 50, b: 1, w: 500, f: R }) : '')); });
      return pasang(w, o, h + arus('M' + ((W - at) / 2 + 26) + ' 14L' + ((W - bw) / 2 + 26) + ' ' + (H - 14), E, 4, 4, 5, true), 'Penyaringan: ' + nama(o, 0));
    },
    piramida: function (w, o) {
      var W = o.W || 800, H = o.H || 520, n = o.i.length, jr = (H - 24) / n, h = '', lb = function (k) { return 90 + (W * .56 - 90) * k / n; }, cx = W * .3;
      o.i.forEach(function (x, i) { var y = 12 + jr * i, a = lb(i), b = lb(i + 1); h += simpul(i, '<path d="M' + (cx - a / 2) + ' ' + (y + 3) + 'h' + a + 'L' + (cx + b / 2) + ' ' + (y + jr - 3) + 'h' + -b + 'z" fill="' + SERI[i % 6] + '" opacity=".92"/>' + tl(cx, y + jr / 2, i + 1, { u: 32, w: 800, f: N }) + garis('M' + (cx + (a + b) / 4 + 4) + ' ' + (y + jr / 2) + 'H' + W * .585, S, 3) + tl(W * .6, y + jr / 2 - (x[1] ? 15 : 0), x[0], { a: 'start', u: 26, l: W * .39, b: 1, w: 800 }) + (x[1] ? tl(W * .6, y + jr / 2 + 17, x[1], { a: 'start', u: 20, l: W * .39, b: 2, w: 500, f: R }) : '')); });
      return pasang(w, o, h, 'Jenjang: ' + nama(o, 0));
    },
    daftar: function (w, o) {
      var W = o.W || 800, H = o.H || 520, n = o.i.length, jr = (H - 60) / n, h = gb(o.o || 'teknisi', 128, H / 2, 236) + kotak(272, 14, W - 290, H - 28, P, '', 16) + kotak(272 + (W - 290) / 2 - 60, 0, 120, 34, '#7d89a3', '', 9);
      o.i.forEach(function (x, i) { x = [].concat(x); var y = 48 + jr * (i + .5); h += simpul(i, kotak(294, y - 19, 38, 38, '#e3dccb', '', 9) + garis(o.tanda === 'x' ? 'M304 ' + (y - 9) + 'l18 18M322 ' + (y - 9) + 'l-18 18' : 'M303 ' + y + 'l8 9 15-18', o.tanda === 'x' ? '#c8432f' : T, 7, 'pathLength="1" class="lukis" style="animation-delay:' + (i * .7 + .4) + 's"') + tl(350, y, x[0], { a: 'start', u: 26, l: W - 390, b: 2, w: 600, f: '#1a1d2e' })); });
      return pasang(w, o, h, 'Daftar periksa: ' + o.i.join(', '));
    },
    rumus: function (w, o) {
      var W = o.W || 800, H = o.H || 520, it = [o.hasil, '='].concat(o.i), blok = it.filter(function (x) { return typeof x !== 'string'; }).length, op = it.length - blok, baris2 = blok > 3 && W / H < 2.2, h = '', bw = Math.min(200, (W - 30 - (baris2 ? op - 1 : op) * 46) / (baris2 ? blok - 1 : blok));
      var gambar = function (a, y, i0) { var l = a.reduce(function (s, x) { return s + (typeof x === 'string' ? 46 : bw); }, 0), x0 = (W - l) / 2; a.forEach(function (x, k) { if (typeof x === 'string') { h += muncul(i0 + k, tl(x0 + 23, y, x, { u: 52, w: 800, f: E })); x0 += 46; } else { var utama = i0 + k === 0; h += muncul((i0 + k) * 1.4, kotak(x0 + 5, y - 104, bw - 10, 208, utama ? '#17352f' : D, utama ? T : S, 20) + (x[2] ? gb(x[2], x0 + bw / 2, y - 46, 86) : '') + tl(x0 + bw / 2, x[2] ? y + 24 : y - 24, x[0], { u: x[2] ? 36 : 48, l: bw - 22, b: 1, w: 800, f: utama ? K : P }) + tl(x0 + bw / 2, y + 70, x[1], { u: 21, l: bw - 22, b: 2, w: 500, f: R })); x0 += bw; } }); };
      var muatC = o.c && baris2 && H >= 505; if (baris2) { gambar(it.slice(0, 2), muatC ? 114 : H * .24, 0); gambar(it.slice(2), muatC ? 334 : H * .74, 2); if (muatC) h += tl(W / 2, 334 + (H - 230) / 2, o.c, { u: 24, l: W - 60, b: 1, w: 600, f: E }); } else gambar(it, H / 2 - (o.c ? 24 : 0), 0);
      if (o.c && !baris2) h += tl(W / 2, H - 60, o.c, { u: 26, l: W - 60, b: 2, w: 600, f: E });
      return pasang(w, o, h, it.map(function (x) { return typeof x === 'string' ? x : x[1]; }).join(' '));
    },
    segitiga: function (w, o) {
      var x0 = 110, y0 = 390, x1 = 590, y1 = 130, h = '<path d="M' + x0 + ' ' + y0 + 'H' + x1 + 'V' + y1 + 'z" fill="' + D + '"/>' + garis('M' + x0 + ' ' + y0 + 'H' + x1, T, 11) + garis('M' + x1 + ' ' + y0 + 'V' + y1, O, 11) + garis('M' + x0 + ' ' + y0 + 'L' + x1 + ' ' + y1, K, 11);
      h += '<circle r="10" fill="#fff"><animateMotion dur="6s" repeatCount="indefinite" path="M' + x0 + ' ' + y0 + 'H' + x1 + 'V' + y1 + 'z"/></circle>' + garis('M210 390a100 100 0 0 0-12-48', P, 5) + tl(236, 360, o.k || 'φ', { u: 32, a: 'start' }) + tl(350, 436, o.a, { u: 28, l: 440, b: 1, f: '#7fe3d5' }) + tl(612, 260, o.b, { a: 'start', u: 27, l: 180, b: 3, f: O }) + '<g transform="translate(318 222) rotate(-28.4)">' + tl(0, 0, o.c, { u: 28, l: 400, b: 1, f: K }) + '</g>' + (o.ket ? tl(400, 494, o.ket, { u: 23, l: 760, b: 1, w: 500, f: R }) : '');
      return pasang(w, { pilih: o.pilih }, h, 'Segitiga ' + [o.a, o.b, o.c].join(', '));
    },
    zona: function (w, o) {
      var W = o.W || 800, H = o.H || 520, n = o.i.length, R0 = 78, R1 = H / 2 - 10, cx = H / 2 + 6, cy = H / 2, h = '', wr = o.aman === 'dalam' ? [T, E, O, M, B] : [M, O, E, T, B], jr = (H - 20) / n;
      for (var i = n - 1; i >= 0; i--) { var q = R0 + (R1 - R0) * (i + 1) / n; h += simpul(i, '<circle cx="' + cx + '" cy="' + cy + '" r="' + r1(q) + '" fill="' + wr[i % 5] + '" opacity=".9"/><circle cx="' + cx + '" cy="' + cy + '" r="' + r1(q - 5) + '" fill="#18203a"/>'); }
      h += '<circle class="dn" cx="' + cx + '" cy="' + cy + '" r="' + R0 + '" fill="' + N + '"/>' + gb(o.c[0], cx, cy, 118);
      o.i.forEach(function (x, i) { var q = R0 + (R1 - R0) * (i + .55) / n, y = 10 + jr * (i + .5), a = Math.asin(Math.max(-1, Math.min(1, (y - cy) / q))) || 0, px = cx + q * Math.cos(a), py = cy + q * Math.sin(a); h += simpul(i, garis('M' + r1(px) + ' ' + r1(py) + 'L' + (H + 30) + ' ' + y, wr[i % 5], 3) + '<circle cx="' + r1(px) + '" cy="' + r1(py) + '" r="9" fill="' + wr[i % 5] + '"/>' + tl(H + 42, y - (x[1] ? 16 : 0), x[0], { a: 'start', u: 25, l: W - H - 52, b: 1, w: 800 }) + (x[1] ? tl(H + 42, y + 18, x[1], { a: 'start', u: 20, l: W - H - 52, b: 2, w: 500, f: R }) : '')); });
      return pasang(w, o, h, (o.c[1] || 'Pusat') + ' dikelilingi ' + nama(o, 0));
    },
    reaksi: function (w, o) {
      var W = o.W || 800, H = o.H || 520, h = '', kol = function (a, x, masuk) { var jr = Math.min(170, (H - 20) / a.length), y0 = H / 2 - jr * (a.length - 1) / 2; a.forEach(function (q, i) { var y = y0 + jr * i; h += arus(masuk ? 'M' + x + ' ' + y + 'L' + W / 2 + ' ' + H / 2 : 'M' + W / 2 + ' ' + H / 2 + 'L' + x + ' ' + y, ZAT[q[2]] || (masuk ? T : O), 3, 2.6, 7); }); return a.map(function (q, i) { var y = y0 + jr * i; return muncul(i + (masuk ? 0 : 3), kotak(x - 92, y - jr / 2 + 6, 184, jr - 12, D, S) + gb(q[0], x, y - 18, Math.min(96, jr - 60)) + tl(x, y + jr / 2 - 32, q[1], { u: 23, l: 170, b: 2 })); }).join(''); };
      var a = kol(o.kiri, 108, true), b = kol(o.kanan, W - 108, false);
      h += a + b + kotak(W / 2 - 124, H / 2 - 130, 248, 260, N, E, 24) + gb(o.o[0], W / 2, H / 2 - 28, 170) + tl(W / 2, H / 2 + 92, o.o[1], { u: 26, l: 226, b: 2, f: E });
      return pasang(w, o, h, o.kiri.map(function (x) { return x[1]; }).join(' + ') + ' menjadi ' + o.kanan.map(function (x) { return x[1]; }).join(' + '));
    }
  };
  // Label simpul tiap adegan (untuk tombol pilihan).
  var BERNAMA0 = ['batang', 'donat', 'garis', 'lapis', 'tingkat', 'matriks', 'waktu', 'corong', 'piramida', 'zona', 'bumi', 'daftar', 'duajalur'];
  g.esaLabelSimpul = function (o) { if (o.g === 'garis') return (o.s || []).map(function (x) { return x[0]; }); return (o.i || []).map(function (x) { return typeof x === 'string' ? x : BERNAMA0.indexOf(o.g) >= 0 ? x[0] : x[1]; }); };
  g.ADEGAN = Object.assign(g.ADEGAN || {}, X);
  g.ESA_ADEGAN_UMUM = Object.keys(X);
})(typeof window === 'undefined' ? globalThis : window);
