/* Tab YouTube di halaman modul: tiga video publik paling relevan, diputar di tempat.
 * Datanya /data/youtube/<kode>.json, disusun dan diperiksa tools/youtube-modul.mjs:
 * [{ id, t: judul asli, k: keterangan, n/u: kanal, b: bahasa }] urut dari yang paling cocok. */
(function () {
  'use strict';
  var wadah = function () { return document.getElementById('youtube-content'); };
  var minta = 0, daftar = [];
  var aman = function (s) { return window.escapeHtml(s == null ? '' : s); };
  var gambar = function (id, uk) { return 'https://i.ytimg.com/vi/' + id + '/' + uk + '.jpg'; };
  var PUTAR = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';

  // Layar besar: gambar video dengan tombol putar, atau pemutar YouTube bila `main`.
  function layar(i, main) {
    var v = daftar[i], l = document.querySelector('#youtube-content .yt-layar');
    if (!v || !l) return;
    l.innerHTML = main
      ? '<iframe src="https://www.youtube-nocookie.com/embed/' + v.id + '?autoplay=1&rel=0&modestbranding=1&playsinline=1" title="' + aman(v.t) +
        '" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>'
      : '<button type="button" class="yt-besar" onclick="esaYoutubePutar(' + i + ')" aria-label="Putar: ' + aman(v.t) + '">' +
        '<img src="' + gambar(v.id, 'maxresdefault') + '" alt="" decoding="async" onload="esaYoutubeSampul(this)" onerror="esaYoutubeSampul(this, true)"><span class="yt-tombol">' + PUTAR + '</span></button>';
    document.querySelector('#youtube-content .yt-info').innerHTML =
      '<div><p class="yt-ket">' + aman(v.k) + '</p><p class="yt-judul" lang="' + (v.b === 'Indonesia' ? 'id' : 'en') + '">' + aman(v.t) + '</p></div>' +
      '<a class="yt-buka" href="https://www.youtube.com/watch?v=' + v.id + '" target="_blank" rel="noopener">Buka di YouTube ↗</a>';
    document.querySelectorAll('#youtube-content .yt-item').forEach(function (b, j) {
      b.classList.toggle('kini', j === i);
      b.classList.toggle('main', j === i && !!main);
      if (j === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    });
  }
  // Tidak semua video punya gambar besar: YouTube lalu mengirim gambar kosong selebar 120 piksel.
  window.esaYoutubeSampul = function (img, gagal) {
    if (img.dataset.kecil || !(gagal || img.naturalWidth <= 120)) return;
    img.dataset.kecil = '1';
    img.src = img.src.replace('maxresdefault', 'mqdefault');
  };
  window.esaYoutubePutar = function (i) { layar(i, true); };
  // Pindah tab: video berhenti, gambarnya kembali.
  window.esaYoutubeHenti = function () {
    if (!document.querySelector('#youtube-content .yt-layar iframe')) return;
    layar(Math.max(0, [].findIndex.call(document.querySelectorAll('#youtube-content .yt-item'), function (b) { return b.classList.contains('kini'); })), false);
  };

  function kosong(judul) {
    wadah().innerHTML = '<div class="yt-kosong"><p>Rekomendasi video belum bisa dimuat.</p><a class="yt-buka" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=' +
      encodeURIComponent(judul) + '">Cari topik ini di YouTube ↗</a></div>';
  }

  window.esaYoutubeModul = function (modul) {
    var w = wadah(), no = ++minta;
    if (!w || !modul) return;
    daftar = [];
    w.innerHTML = '<p class="yt-muat" role="status">Memuat rekomendasi video…</p>';
    fetch('/data/youtube/' + encodeURIComponent(modul.code) + '.json').then(function (r) { if (!r.ok) throw r.status; return r.json(); }).then(function (d) {
      if (no !== minta) return; // modul sudah berganti
      // Video yang sudah diputar di tab Video tidak diulang di sini.
      var utama = window.esaResolveModuleMedia ? (esaResolveModuleMedia(modul.code) || {}).youtubeId : null;
      daftar = d.filter(function (v) { return /^[\w-]{11}$/.test(v.id) && v.id !== utama; }).slice(0, 3);
      if (!daftar.length) { kosong(modul.title); return; }
      w.innerHTML = '<div class="yt-meja"><div class="yt-utama"><div class="yt-layar"></div><div class="yt-info"></div></div>' +
        '<div class="yt-samping"><h3>Rekomendasi YouTube</h3><ol>' + daftar.map(function (v, i) {
          return '<li><button type="button" class="yt-item" onclick="esaYoutubePutar(' + i + ')"><span class="yt-kecil"><img src="' + gambar(v.id, 'mqdefault') +
            '" alt="" loading="lazy" decoding="async" width="320" height="180"><span class="yt-tanda">' + PUTAR + '</span></span>' +
            '<span class="yt-teks"><b>' + aman(v.k) + '</b><small>' + aman(v.n) + ' · ' + aman(v.b) + '</small></span></button></li>';
        }).join('') + '</ol><p class="yt-sumber">Video milik kanal masing-masing, diputar lewat YouTube. Tidak masuk penilaian kuis.</p></div></div>';
      layar(0, false);
    }).catch(function () { if (no === minta) kosong(modul.title); });
  };
})();
