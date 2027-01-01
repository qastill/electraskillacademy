// Pustaka ilustrasi bergerak untuk PPT modul (/ppt.html).
// Tiap adegan: ADEGAN.nama(wadah, opsi) → { set(nilai), henti() }.
// Gambar memakai SVG; gerak digambar per frame, dan berhenti di keadaan yang
// tetap terbaca bila pengguna memilih "kurangi gerak".
(function (g) {
  'use strict';
  var W = { navy: '#141a2c', garis: '#39435f', emas: '#e6c785', teal: '#2fb8a6', tealTua: '#12806f', kuning: '#ffd23f', merah: '#ff6b57', teks: '#f3efe6', redup: '#aab2c8', tembaga: '#c9803f', alu: '#c3ccd9', grafit: '#4a5268', biru: '#5b8def' };
  var diam = g.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var no = 0;
  var angka = function (x, d) { return x.toLocaleString('id-ID', { maximumFractionDigits: d === undefined ? 1 : d }); };
  function svg(w, vb, isi, ket) {
    w.innerHTML = '<svg viewBox="0 0 ' + vb + '" role="img" aria-label="' + ket + '" preserveAspectRatio="xMidYMid meet">' + isi + '</svg>';
    return w.firstChild;
  }
  // Putar fungsi gambar(t detik) sampai dihentikan.
  function putar(gambar) {
    var id = 0, t0 = null;
    if (diam || g.ESA_DIAM) { gambar(2.4); return function () {}; }
    (function f(t) { if (t0 === null && t) t0 = t; gambar(t ? (t - t0) / 1000 : 0); id = requestAnimationFrame(f); })();
    return function () { cancelAnimationFrame(id); };
  }
  var teks = function (x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o.a || 'middle') + '" font-size="' + (o.u || 24) + '" font-weight="' + (o.w || 600) + '" fill="' + (o.f || W.teks) + '"' + (o.k ? ' class="' + o.k + '"' : '') + '>' + s + '</text>'; };
  // Sel silinder tegak: x tengah, y atas, lebar, tinggi, isi 0..1.
  function baterai(x, y, l, t, isi, warna) {
    var r = l * 0.16, bt = t - l * 0.18, dalam = Math.max(0, (bt - 8) * isi);
    return '<rect x="' + (x - l * 0.17) + '" y="' + (y - l * 0.14) + '" width="' + l * 0.34 + '" height="' + l * 0.2 + '" rx="3" fill="' + W.alu + '"/>' +
      '<rect x="' + (x - l / 2) + '" y="' + y + '" width="' + l + '" height="' + bt + '" rx="' + r + '" fill="#0d1222" stroke="' + W.alu + '" stroke-width="2.5"/>' +
      '<rect x="' + (x - l / 2 + 4) + '" y="' + (y + 4 + bt - 8 - dalam) + '" width="' + (l - 8) + '" height="' + dalam + '" rx="' + r * 0.7 + '" fill="' + (warna || W.teal) + '"/>' +
      '<rect x="' + (x - l / 2 + l * 0.14) + '" y="' + (y + 8) + '" width="' + l * 0.1 + '" height="' + (bt - 16) + '" rx="3" fill="#fff" opacity=".16"/>';
  }

  // Penampang sel Li-ion. set: 'lepas' | 'isi' | 'rusak' | 'anoda' | 'katoda' | 'elektrolit' | 'separator'
  function sel(w, o) {
    var n = ++no, grafit = '', oksida = '', pori = '', i, j;
    for (i = 0; i < 6; i++) grafit += '<rect x="' + (150 + i * 20) + '" y="214" width="9" height="240" rx="3" fill="' + W.grafit + '" stroke="#6c7591"/>';
    for (i = 0; i < 4; i++) for (j = 0; j < 8; j++) oksida += '<path d="M' + (545 + i * 30) + ' ' + (214 + j * 30) + 'l13 7v14l-13 7l-13-7v-14z" fill="#2d4f9e" stroke="#6f97ee"/>';
    for (i = 0; i < 9; i++) if (i !== 4) pori += '<rect x="393" y="' + (204 + i * 29) + '" width="14" height="21" rx="4" fill="' + W.emas + '"/>';
    var s = svg(w, '800 520',
      '<defs><radialGradient id="gl' + n + '"><stop offset="0" stop-color="#ffd23f" stop-opacity=".75"/><stop offset="1" stop-color="#ffd23f" stop-opacity="0"/></radialGradient><radialGradient id="pn' + n + '"><stop offset="0" stop-color="#ff5a3c" stop-opacity=".85"/><stop offset="1" stop-color="#ff5a3c" stop-opacity="0"/></radialGradient></defs>' +
      '<path d="M205 200V84H352M448 84H595V200" fill="none" stroke="' + W.alu + '" stroke-width="6" stroke-linejoin="round"/>' +
      '<g class="bagian" data-b="elektrolit"><rect x="118" y="194" width="564" height="276" rx="22" fill="#123a4a" stroke="' + W.alu + '" stroke-width="4"/></g>' +
      '<g class="bagian" data-b="anoda"><rect x="130" y="206" width="12" height="252" rx="4" fill="' + W.tembaga + '"/>' + grafit + '</g>' +
      '<g class="bagian" data-b="katoda"><rect x="658" y="206" width="12" height="252" rx="4" fill="' + W.alu + '"/>' + oksida + '</g>' +
      '<g class="bagian" data-b="separator">' + pori + '<rect class="tambal" x="393" y="320" width="14" height="21" rx="4" fill="' + W.emas + '"/></g>' +
      '<circle class="panas" cx="400" cy="331" r="120" fill="url(#pn' + n + ')" opacity="0"/>' +
      '<g class="lampu"><circle class="sinar" cx="400" cy="70" r="92" fill="url(#gl' + n + ')"/><path d="M400 34a32 32 0 0 1 19 58v12h-38V92a32 32 0 0 1 19-58z" fill="#fff3c4" stroke="' + W.emas + '" stroke-width="3" class="bola"/><path d="M384 110h32M388 118h24" stroke="' + W.alu + '" stroke-width="5" stroke-linecap="round"/></g>' +
      '<g class="casan" opacity="0"><rect x="352" y="44" width="96" height="76" rx="12" fill="#23304f" stroke="' + W.biru + '" stroke-width="4"/><path d="M406 54l-20 30h14l-6 26 22-32h-15z" fill="' + W.kuning + '"/></g>' +
      '<g class="zarah"></g>' +
      '<g class="label">' + teks(205, 504, 'Anoda (−)', { k: 'lb-anoda' }) + teks(595, 504, 'Katoda (+)', { k: 'lb-katoda' }) + teks(400, 504, 'Separator', { k: 'lb-separator', f: W.emas }) + '</g>' +
      teks(660, 48, '', { k: 'atas', a: 'middle', f: W.kuning, u: 23 }) + teks(140, 48, '', { k: 'atas2', f: '#7fe3d5', u: 23 }), 'Penampang sel litium-ion');
    var z = s.querySelector('.zarah'), mode = o && o.awal || 'lepas', q = function (c) { return s.querySelector(c); };
    var luar = [[205, 200], [205, 84], [595, 84], [595, 200]], ruas = [116, 390, 116], jml = 622;
    var titik = function (p) { var d = p * jml; for (var k = 0; k < 3; k++) { if (d <= ruas[k]) { var f = d / ruas[k]; return [luar[k][0] + (luar[k + 1][0] - luar[k][0]) * f, luar[k][1] + (luar[k + 1][1] - luar[k][1]) * f]; } d -= ruas[k]; } return luar[3]; };
    var bola = function (x, y, r, f, t, u) { return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r + '" fill="' + f + '"/>' + '<text x="' + x.toFixed(1) + '" y="' + (y + u * 0.36).toFixed(1) + '" text-anchor="middle" font-size="' + u + '" font-weight="800" fill="#10202a">' + t + '</text>'; };
    var henti = putar(function (t) {
      var h = '', k, p, x, y, gerak = mode === 'lepas' || mode === 'isi' || mode === 'rusak', arah = mode === 'isi' ? -1 : 1, redup = mode === 'rusak' ? 0.25 : 1;
      if (gerak) {
        for (k = 0; k < 7; k++) {            // ion lewat elektrolit
          p = (t * 0.17 + k / 7) % 1; if (arah < 0) p = 1 - p;
          x = 210 + p * 380; y = 236 + (k * 73 % 196) + Math.sin(t * 2 + k) * 5;
          if (Math.abs(x - 400) < 60) { var lb = 226 + Math.round((y - 226) / 29) * 29; y += (lb - y) * (1 - Math.abs(x - 400) / 60); }
          h += bola(x, y, 17, '#6fe0d0', 'Li⁺', 16);
        }
        var luarN = mode === 'rusak' ? 2 : 8;
        for (k = 0; k < luarN; k++) { p = (t * 0.17 * redup + k / luarN) % 1; if (arah < 0) p = 1 - p; var c = titik(p); if (c[0] < 350 || c[0] > 450 || c[1] > 90) h += bola(c[0], c[1], 13, W.kuning, 'e⁻', 15); }
        if (mode === 'rusak') for (k = 0; k < 7; k++) { p = (t * 0.6 + k / 7) % 1; h += bola(285 + p * 235, 331 + Math.sin(p * 9 + k) * 9 * (1 - Math.abs(p - .5)), 13, W.merah, 'e⁻', 15); }
      }
      z.innerHTML = h;
      q('.sinar').setAttribute('opacity', mode === 'rusak' ? 0.08 : (0.8 + Math.sin(t * 3) * 0.15));
      q('.panas').setAttribute('opacity', mode === 'rusak' ? (0.75 + Math.sin(t * 7) * 0.2) : 0);
    });
    function set(v) {
      mode = v;
      var sorot = ['anoda', 'katoda', 'elektrolit', 'separator'].indexOf(v) >= 0;
      s.querySelectorAll('.bagian').forEach(function (b) { b.style.opacity = !sorot || b.dataset.b === v ? 1 : 0.22; });
      q('.tambal').setAttribute('opacity', v === 'rusak' ? 0 : 1);
      q('.lampu').setAttribute('opacity', v === 'isi' ? 0 : 1); q('.casan').setAttribute('opacity', v === 'isi' ? 1 : 0);
      q('.bola').setAttribute('fill', v === 'rusak' ? '#5b6072' : '#fff3c4');
      ['anoda', 'katoda', 'separator'].forEach(function (b) { q('.lb-' + b).setAttribute('opacity', !sorot || b === v ? 1 : 0.3); });
      q('.atas').textContent = sorot ? '' : v === 'rusak' ? 'e⁻ jalan pintas' : 'e⁻ lewat luar'; q('.atas').setAttribute('fill', v === 'rusak' ? W.merah : W.kuning);
      q('.atas2').textContent = sorot ? '' : 'Li⁺ lewat dalam';
    }
    s.addEventListener('click', function (e) { var b = e.target.closest('.bagian'); if (b && o && o.pilih) o.pilih(b.dataset.b); });
    set(mode);
    return { set: set, henti: henti };
  }

  // Barisan pengoper ember. set: 'seri' | 'paralel'
  function ember(w, o) {
    var mode = o && o.awal || 'seri', kulit = ['#e8b48c', '#c98d62', '#f0c39f', '#a86f49', '#e0a77b'];
    var s = svg(w, '800 520', '<g></g>', 'Barisan orang mengoper ember');
    var X = [170, 280, 390, 500, 610];
    var orang = function (i, y, t) {
      var lambat = i === 2, b = lambat ? W.merah : W.tealTua, a = Math.sin(t * (lambat ? 1.6 : 4) + i) * 7, x = X[i];
      return '<g><path d="M' + (x - 13) + ' ' + (y + 86) + 'v44M' + (x + 13) + ' ' + (y + 86) + 'v44" stroke="#26304d" stroke-width="16" stroke-linecap="round"/><rect x="' + (x - 26) + '" y="' + (y + 24) + '" width="52" height="72" rx="20" fill="' + b + '"/><path d="M' + (x - 20) + ' ' + (y + 42) + 'q-22 ' + (18 + a) + ' -26 ' + (26 + a * .5) + 'M' + (x + 20) + ' ' + (y + 42) + 'q22 ' + (18 - a) + ' 26 ' + (26 - a * .5) + '" stroke="' + kulit[i] + '" stroke-width="12" stroke-linecap="round" fill="none"/><circle cx="' + x + '" cy="' + (y + 2) + '" r="21" fill="' + kulit[i] + '"/><path d="M' + (x - 22) + ' ' + (y - 2) + 'a22 22 0 0 1 44 0z" fill="' + W.emas + '"/></g>';
    };
    var tong = function (x, y, isi, l) { return '<rect x="' + (x - 42) + '" y="' + (y + 20) + '" width="84" height="110" rx="10" fill="#0d1222" stroke="' + W.alu + '" stroke-width="3"/><rect x="' + (x - 38) + '" y="' + (y + 126 - 100 * isi) + '" width="76" height="' + 100 * isi + '" rx="7" fill="' + W.biru + '"/>'; };
    // Waktu ember di tiap ruas: orang ke-3 menahan lebih lama.
    var ruas = [[86, 170, .5], [170, 280, .6], [280, 390, .6], [390, 390, 1.5], [390, 500, .6], [500, 610, .6], [610, 706, .5]], lama = 4.9;
    var ember1 = function (u, y) { var d = u, k; for (k = 0; k < ruas.length; k++) { if (d <= ruas[k][2]) { var f = d / ruas[k][2], x = ruas[k][0] + (ruas[k][1] - ruas[k][0]) * f, yy = y + 62 - Math.sin(f * Math.PI) * (k === 3 ? 0 : 16); return '<path d="M' + (x - 16) + ' ' + yy + 'h32l-5 30h-22z" fill="' + W.alu + '"/><path d="M' + (x - 13) + ' ' + (yy + 5) + 'h26l-1.5 8h-23z" fill="' + W.biru + '"/><path d="M' + (x - 14) + ' ' + yy + 'q14 -20 28 0" fill="none" stroke="' + W.alu + '" stroke-width="3"/>'; } d -= ruas[k][2]; } return ''; };
    var henti = putar(function (t) {
      var baris = mode === 'paralel' ? [70, 290] : [180], jeda = 2.1, putaran = 16, tp = t % putaran, h = '', laju = baris.length;
      baris.forEach(function (y) {
        for (var i = 0; i < 5; i++) h += orang(i, y, t);
        for (var k = 0; k < 3; k++) h += ember1((t + k * jeda) % (3 * jeda) > lama ? 99 : (t + k * jeda) % (3 * jeda), y);
        h += tong(56, y, .9) + '<path d="M600 ' + (y + 138) + 'H200" stroke="' + W.garis + '" stroke-width="3" stroke-dasharray="4 10"/>';
      });
      if (laju === 2) h += '<rect x="702" y="150" width="86" height="240" rx="12" fill="#0d1222" stroke="' + W.alu + '" stroke-width="3"/><rect x="706" y="' + (386 - 232 * Math.min(1, tp / putaran)) + '" width="78" height="' + 232 * Math.min(1, tp / putaran) + '" rx="9" fill="' + W.biru + '"/>';
      else h += '<rect x="702" y="150" width="86" height="240" rx="12" fill="#0d1222" stroke="' + W.alu + '" stroke-width="3"/><rect x="706" y="' + (386 - 116 * Math.min(1, tp / putaran)) + '" width="78" height="' + 116 * Math.min(1, tp / putaran) + '" rx="9" fill="' + W.biru + '"/>';
      h += teks(390, laju === 2 ? 34 : 134, 'paling lambat', { f: W.merah }) + teks(400, 508, laju === 2 ? 'Dua barisan: air yang sampai dua kali lipat' : 'Seluruh barisan mengikuti orang merah', { f: W.emas, u: 25 });
      s.firstChild.innerHTML = h;
    });
    return { set: function (v) { mode = v; }, henti: henti };
  }

  // Sel → modul → pack → rak → sistem BESS, muncul berurutan.
  function hierarki(w, o) {
    var h = '', i, j, k, tegak = o && o.tegak, tengah = [90, 290, 538, 780, 1066], skala = [1, .95, .8, .62, .62];
    var kel = function (n, isi) { var g1 = '<g class="muncul" style="animation-delay:' + (n * .55 + .2) + 's">'; return g1 + (tegak ? '<g transform="translate(' + (150 - tengah[n] * skala[n]) + ' ' + (100 + n * 196 - 186 * skala[n]) + ') scale(' + skala[n] + ')">' + isi + '</g>' : isi) + '</g>'; };
    var panah = function (x) { return tegak ? '' : '<path d="M' + x + ' 190h34m-14-14l14 14-14 14" fill="none" stroke="' + W.emas + '" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>'; };
    h += kel(0, baterai(90, 130, 56, 130, .85));
    var m = ''; for (i = 0; i < 4; i++) m += baterai(236 + i * 36, 150, 30, 96, .85);
    h += kel(1, panah(142) + '<rect x="212" y="122" width="156" height="142" rx="12" fill="#1c2440" stroke="' + W.teal + '" stroke-width="3"/>' + m);
    var p = ''; for (j = 0; j < 3; j++) { p += '<rect x="446" y="' + (108 + j * 54) + '" width="184" height="46" rx="8" fill="#1c2440" stroke="' + W.teal + '" stroke-width="2.5"/>'; for (i = 0; i < 6; i++) p += '<rect x="' + (456 + i * 28) + '" y="' + (117 + j * 54) + '" width="20" height="28" rx="4" fill="' + W.teal + '"/>'; }
    h += kel(2, panah(386) + '<rect x="434" y="96" width="208" height="178" rx="14" fill="none" stroke="' + W.emas + '" stroke-width="3"/>' + p);
    var r = ''; for (j = 0; j < 7; j++) r += '<rect x="722" y="' + (50 + j * 36) + '" width="116" height="28" rx="5" fill="#1c2440" stroke="' + W.emas + '" stroke-width="2"/><circle class="kedip" style="animation-delay:' + j * .2 + 's" cx="738" cy="' + (64 + j * 36) + '" r="5" fill="' + W.teal + '"/><rect x="754" y="' + (59 + j * 36) + '" width="70" height="10" rx="4" fill="' + W.garis + '"/>';
    h += kel(3, panah(660) + '<rect x="710" y="38" width="140" height="268" rx="10" fill="#10162a" stroke="' + W.alu + '" stroke-width="4"/>' + r);
    var b = ''; for (k = 0; k < 5; k++) b += '<rect x="' + (946 + k * 44) + '" y="132" width="36" height="126" rx="4" fill="#cfd6e2" stroke="#8d97ab" stroke-width="2"/><path d="M' + (972 + k * 44) + ' 186v18" stroke="#5a6580" stroke-width="4"/>';
    h += kel(4, panah(872) + '<path d="M926 112h260v164H926z" fill="#e9edf4"/><path d="M926 112l18-26h260l-18 26z" fill="#fff"/><path d="M1186 112l18-26v160l-18 30z" fill="#aab4c6"/>' + b + '<path d="M1064 98l-9 16h9l-4 14 14-19h-9l5-11z" fill="' + W.kuning + '"/>');
    [['Sel', 90, 'unit terkecil'], ['Modul', 290, 'kumpulan sel'], ['Pack', 538, 'kumpulan modul'], ['Rak', 780, 'pack disusun'], ['Sistem BESS', 1066, 'banyak rak']].forEach(function (x, i) { h += tegak ? '<g class="muncul" style="animation-delay:' + (i * .55 + .3) + 's">' + teks(320, 98 + i * 196, x[0], { u: 40, w: 800, a: 'start' }) + teks(320, 136 + i * 196, x[2], { u: 29, w: 500, a: 'start', f: W.redup }) + (i < 4 ? '<path d="M345 ' + (160 + i * 196) + 'v48m-14-14l14 14 14-14" fill="none" stroke="' + W.emas + '" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>' : '') + '</g>' : kel(i, teks(x[1], 352, x[0], { u: 32, w: 800 }) + teks(x[1], 386, x[2], { u: 23, w: 500, f: W.redup })); });
    svg(w, tegak ? '640 980' : '1230 410', h, 'Urutan sel, modul, pack, rak, dan sistem BESS');
    return { set: function () {}, henti: function () {} };
  }

  // Susunan S × P. set({s,p}); menggambar kisi sel beserta kabelnya.
  function pack(w, o) {
    var n = { s: o && o.s || 4, p: o && o.p || 1 }, s = svg(w, '800 400', '<g class="pk-sel"></g><g class="pk-arus"></g>', 'Susunan sel seri dan paralel');
    var geo;
    function gambar() {
      var l = Math.min(72, 640 / n.s * 0.62), jx = 660 / n.s, t = Math.min(Math.max(l * 2.1, 64), 270 / n.p * .76), jy = 290 / n.p, h = '', i, j, x, y;
      geo = { x0: 70, x1: 730, ys: [] };
      for (j = 0; j < n.p; j++) geo.ys.push(40 + jy * (j + .5));
      for (j = 0; j < n.p; j++) h += '<path d="M28 ' + geo.ys[j] + 'H772" stroke="' + W.tembaga + '" stroke-width="5"/>';
      for (i = 0; i <= n.s; i++) if (n.p > 1) h += '<path d="M' + (70 + i * jx) + ' ' + geo.ys[0] + 'V' + geo.ys[n.p - 1] + '" stroke="' + W.tembaga + '" stroke-width="4"/>';
      for (j = 0; j < n.p; j++) for (i = 0; i < n.s; i++) { x = 70 + jx * (i + .5); y = geo.ys[j]; h += '<g class="muncul" style="animation-delay:' + (i + j) * .025 + 's">' + baterai(x, y - t / 2, l, t, .85) + '</g>'; }
      h += teks(30, 24, '−', { u: 38, f: W.biru }) + teks(770, 24, '+', { u: 34, f: W.merah }) + teks(400, 384, n.s + ' seri mendatar · ' + n.p + ' paralel menurun', { u: 23, f: W.redup });
      s.querySelector('.pk-sel').innerHTML = h;
    }
    gambar();
    var henti = putar(function (t) { var h = ''; geo.ys.forEach(function (y, j) { for (var k = 0; k < 5; k++) h += '<circle cx="' + (28 + ((t * 90 + k * 149) % 744)) + '" cy="' + y + '" r="6" fill="' + W.kuning + '"/>'; }); s.querySelector('.pk-arus').innerHTML = h; });
    return { set: function (v) { n = v; gambar(); }, henti: henti };
  }

  // Lima sel seri dikosongkan bersama. set: 'seragam' | 'lemah'
  function lemah(w, o) {
    var mode = o && o.awal || 'lemah', t1 = 0, kini = 0, s = svg(w, '800 520', '<g></g>', 'Lima sel seri dikosongkan dengan arus yang sama');
    var henti = putar(function (t) {
      kini = t; var u = Math.max(0, t - t1), daur = 9, p = diam ? 1 : Math.min(1, (u % daur) / 6), batas = mode === 'lemah' ? 90 : 100, pakai = batas * p, habis = p >= 1, h = '', i;
      h += '<path d="M60 150H740M60 150v-70h260M480 80h260v70" fill="none" stroke="' + W.tembaga + '" stroke-width="6"/>';
      h += '<rect x="320" y="46" width="160" height="68" rx="14" fill="' + (habis ? '#4a1d22' : '#17352f') + '" stroke="' + (habis ? W.merah : W.teal) + '" stroke-width="3"/>' + teks(400, 90, habis ? 'BMS: berhenti' : 'Arus sama', { u: 22, f: habis ? '#ffb4a8' : '#8fe8da' });
      if (!habis) for (i = 0; i < 7; i++) { var x = 60 + ((u * 130 + i * 97) % 680); h += '<circle cx="' + x + '" cy="150" r="7" fill="' + W.kuning + '"/>'; }
      for (i = 0; i < 5; i++) {
        var kap = mode === 'lemah' && i === 2 ? 90 : 100, sisa = kap - pakai, cx = 120 + i * 140, wn = kap === 90 ? (habis ? W.merah : '#ff9d5c') : W.teal, tg = kap * 2.1;
        h += baterai(cx, 170 + (100 - kap) * 2.1, 82, tg + 15, Math.max(0, sisa / kap), wn) + teks(cx, 428, 'sisa ' + Math.round(sisa), { u: 25, f: sisa < 1 ? W.merah : W.teks, w: 800 }) + teks(cx, 456, 'dari ' + kap + ' Ah', { u: 20, w: 500, f: W.redup });
      }
      h += teks(400, 506, 'Terpakai ' + Math.round(pakai) + ' Ah' + (habis && mode === 'lemah' ? ', sisa di empat sel lain tidak terpakai' : ''), { u: 25, f: W.emas });
      s.firstChild.innerHTML = h;
    });
    return { set: function (v) { mode = v; t1 = kini; }, henti: henti };
  }

  // Lingkaran sebab-akibat yang berulang.
  function lingkaran(w, o) {
    var it = o.isi, n = it.length, s = svg(w, '800 520', '<g></g>', it.join(', lalu '));
    var henti = putar(function (t) {
      var aktif = Math.floor(t / 1.5) % n, a = t / 1.5 / n * Math.PI * 2 - Math.PI / 2, h = '<ellipse cx="400" cy="260" rx="225" ry="172" fill="none" stroke="' + W.garis + '" stroke-width="8"/>', i;
      for (i = 0; i < 14; i++) { var b = a - i * .05; h += '<circle cx="' + (400 + 225 * Math.cos(b)) + '" cy="' + (260 + 172 * Math.sin(b)) + '" r="' + (11 - i * .7) + '" fill="' + W.merah + '" opacity="' + (1 - i / 14) + '"/>'; }
      h += baterai(400, 196, 66, 142, .5, W.merah) + '<path d="M348 ' + (240 + Math.sin(t * 4) * 6) + 'q-14 16 0 32t0 32M452 ' + (240 - Math.sin(t * 4) * 6) + 'q14 16 0 32t0 32" fill="none" stroke="#ff9d5c" stroke-width="6" stroke-linecap="round"/>';
      for (i = 0; i < n; i++) { var c = i / n * Math.PI * 2 - Math.PI / 2, x = 400 + 225 * Math.cos(c), y = 260 + 172 * Math.sin(c), on = i === aktif; h += '<rect x="' + (x - 128) + '" y="' + (y - 34) + '" width="256" height="68" rx="34" fill="' + (on ? W.merah : '#222b47') + '" stroke="' + (on ? '#ffd2c9' : W.garis) + '" stroke-width="3"/>' + teks(x, y + 9, it[i], { u: 24, w: 700, f: on ? '#fff' : W.teks }); }
      s.firstChild.innerHTML = h;
    });
    return { set: function () {}, henti: henti };
  }

  g.ADEGAN = Object.assign(g.ADEGAN || {}, { sel: sel, ember: ember, hierarki: hierarki, pack: pack, lemah: lemah, lingkaran: lingkaran });
  g.ESA_ANGKA = angka;
})(window);
