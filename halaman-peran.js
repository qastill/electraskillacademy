/* Layar peran: kartu Teori dan Praktik dengan adegan bergerak.
 *
 *   Teori   : buku terbuka yang halamannya dibalik; di atasnya benda khas
 *             Academy, dikelilingi tanda video, materi, dan kuis.
 *   Praktik : meja kerja dengan alat ukur yang jarumnya bergerak, kabelnya
 *             mengalirkan arus ke benda khas Academy yang lain.
 *
 * Bendanya diambil dari ppt-gambar.js (dimuat belakangan lewat
 * esaPustakaGambar); sebelum itu adegannya sudah utuh dengan lampu sederhana.
 * Semua gerak ada di halaman-peran.css dan berhenti pada prefers-reduced-motion.
 * Dipanggil esaJalurKartuBagian() di academy-journey.js. */
(function () {
  'use strict';
  // [benda untuk Teori, benda untuk Praktik]; nama gambar di ppt-gambar.js.
  var BENDA = {
    S1: ['rumah', 'panel'], S2: ['pabrik', 'motor'], S3: ['kota', 'trafo'], S4: ['menara', 'gardu'], S5: ['grafik', 'komputer'], S6: ['gedung', 'ahu'],
    S7: ['angin', 'generator'], S8: ['perisai', 'gembok'], S9: ['paket', 'kalkulator'], S10: ['surya', 'inverter'], S11: ['daun', 'cerobong'], S12: ['mobil', 'spklu'],
    S13: ['truksampah', 'digester'], S14: ['tangkih2', 'elektroliser'], S15: ['bess', 'baterai'], S16: ['robot', 'plc'], S17: ['peta', 'laptop'], S18: ['atom', 'reaktor'],
    S19: ['pemerintah', 'dokumen'], S20: ['menara', 'relai'], S21: ['gunung', 'turbin'], S22: ['co2', 'kompresor'], S23: ['datacenter', 'ups'], S24: ['papanperiksa', 'gerigi']
  };
  var LAMPU = '<circle cx="100" cy="84" r="52" fill="#f6c65b"/><path d="M78 136h44v12H78zM84 154h32v10H84z" fill="#dfe3ec"/>';
  var benda = function (t, i, x, y, u) {
    var n = (BENDA[t] || ['ide', 'panel'])[i];
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + u / 200 + ')"><g class="adg-benda" data-gb="' + n + '">' + (window.esaGambar ? window.esaGambar(n) : LAMPU) + '</g></g>';
  };
  var percik = function () {
    var s = ''; for (var i = 0; i < 8; i++) s += '<circle class="adg-percik" cx="' + (34 + i * 51) + '" cy="' + (30 + (i * 53) % 120) + '" r="' + (1.6 + i % 3) + '" style="animation-delay:-' + i * .7 + 's"/>';
    return s;
  };
  var tanda = function (x, y, isi, i) {
    return '<g class="adg-tanda" style="animation-delay:-' + i * 1.1 + 's"><circle cx="' + x + '" cy="' + y + '" r="21"/><g transform="translate(' + x + ' ' + y + ')">' + isi + '</g></g>';
  };
  var ADEGAN = {
    teori: function (t) {
      var baris = function (x) { return '<path class="adg-baris" d="M' + x + ' 124q28-4 56 4M' + x + ' 138q28-4 56 4M' + x + ' 152q28-4 56 4"/>'; };
      return '<ellipse class="adg-sinar" cx="210" cy="92" rx="112" ry="84"/>'
        + '<path class="adg-jejak" d="M74 92C96 14 290 10 328 46M344 82q12 12 16 26"/>'
        + benda(t, 0, 160, 8, 100)
        + tanda(62, 112, '<path d="M-5-8 9 0-5 8z"/>', 0)
        + tanda(336, 62, '<path d="M-8-9H8V9H-8zM-4-4h8M-4 0h8M-4 4h5" class="adg-garis"/>', 1)
        + tanda(366, 128, '<path d="m-8 0 5 6L8-6" class="adg-garis"/>', 2)
        + '<path d="M104 112q56-10 106 12 50-22 106-12v66q-56-10-106 12-50-22-106-12z" fill="#8a5a2b"/>'
        + '<path d="M110 106q54-9 100 12v64q-46-20-100-11z" fill="#fffaf0"/><path d="M310 106q-54-9-100 12v64q46-20 100-11z" fill="#f3ead6"/>'
        + baris(134) + baris(230)
        + '<path class="adg-balik" d="M210 118q46-21 98-12v64q-52-9-98 12z"/><path class="adg-balik adg-balik-2" d="M210 118q46-21 98-12v64q-52-9-98 12z"/>'
        + '<path d="M210 118v64" stroke="#c9b48a" stroke-width="2"/>';
    },
    praktik: function (t) {
      return '<ellipse class="adg-sinar" cx="300" cy="92" rx="96" ry="78"/>'
        + '<g class="adg-roda" transform="translate(206 40)"><g><path d="M-5-26h10l2 8 7 4 8-3 5 9-6 6v6l6 6-5 9-8-3-7 4-2 8H-5l-2-8-7-4-8 3-5-9 6-6v-6l-6-6 5-9 8 3 7-4z"/><circle r="9"/></g></g>'
        + '<path d="M26 176h368v10H26z" fill="#b98a4b"/><path d="M44 186h10v14H44zM366 186h10v14h-10z" fill="#8a5a2b"/>'
        + '<path class="adg-kabel" d="M112 150c0 34 54 20 78 4s40-20 64-8" stroke="#1b2233"/><path class="adg-kabel" d="M88 150c0 42 72 36 110 14s44-8 60 0" stroke="#d8553f"/>'
        + '<path class="adg-arus" d="M88 150c0 42 72 36 110 14s44-8 60 0"/>'
        + '<rect x="58" y="44" width="84" height="122" rx="14" fill="#e9b949"/><rect x="65" y="51" width="70" height="108" rx="9" fill="#222c40"/>'
        + '<path d="M71 58h58v44H71z" fill="#f7f4e6"/><path class="adg-skala" d="M79 92a23 23 0 0 1 42 0"/><path class="adg-skala adg-skala-2" d="M111 77a23 23 0 0 1 10 15"/>'
        + '<path class="adg-jarum" d="M100 98 100 70"/><circle cx="100" cy="98" r="3.5" fill="#1b2233"/>'
        + '<g class="adg-putaran"><circle cx="100" cy="126" r="16" fill="#e9eef5"/><path d="M100 126v-13" stroke="#d8553f" stroke-width="5" stroke-linecap="round"/></g>'
        + '<circle cx="112" cy="150" r="4" fill="#0d1320"/><circle cx="88" cy="150" r="4" fill="#d8553f"/>'
        + benda(t, 1, 236, 30, 146)
        + '<g class="adg-klik"><circle class="adg-riak" cx="352" cy="132" r="15"/><path d="M350 128l4 32 8-9 9 14 7-4-8-14 12-2z" fill="#fff" stroke="#1b2233" stroke-width="2.5" stroke-linejoin="round"/></g>';
    }
  };
  function lengkapi() {
    if (!document.querySelector('.adg-benda:not([data-siap])') || !window.esaPustakaGambar) return;
    window.esaPustakaGambar().then(function () {
      document.querySelectorAll('.adg-benda:not([data-siap])').forEach(function (g) {
        var isi = window.esaGambar(g.dataset.gb);
        if (isi) g.innerHTML = isi;
        g.dataset.siap = '1';
      });
    }, function () {});
  }
  window.esaAdeganBagian = function (bagian, track) {
    if (!ADEGAN[bagian]) return '';
    setTimeout(lengkapi, 0);
    return '<span class="jl-adegan quiz-adegan" aria-hidden="true"><svg viewBox="0 0 420 200" preserveAspectRatio="xMidYMid slice">' + percik() + ADEGAN[bagian](track) + '</svg></span>';
  };
  window.esaAdeganBenda = BENDA;
})();
