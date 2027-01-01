/* Situs ini satu halaman, jadi tab yang dibiarkan terbuka tetap memakai versi
   lama setelah ada pembaruan. Berkas ini membandingkan tanda versi (ETag)
   index.html saat dibuka dengan yang sedang tayang. Bila berbeda, muncul
   pemberitahuan kecil. Tidak memuat ulang sendiri supaya kuis atau video yang
   sedang berjalan tidak terputus. */
(function () {
  'use strict';
  var JEDA = 10 * 60 * 1000, awal = '', terakhir = 0;
  function tanda() {
    return fetch('/', { method: 'HEAD', cache: 'no-store' }).then(function (r) {
      return r.ok ? (r.headers.get('etag') || r.headers.get('last-modified') || '') : '';
    }).catch(function () { return ''; });
  }
  function tampilkan() {
    if (document.querySelector('.versi-baru')) return;
    var d = document.createElement('div');
    d.className = 'versi-baru'; d.setAttribute('role', 'status');
    d.innerHTML = '<span>Halaman ini sudah diperbarui.</span><button type="button" data-muat>Muat ulang</button><button type="button" data-nanti aria-label="Tutup pemberitahuan">×</button>';
    d.addEventListener('click', function (e) {
      if (e.target.closest('[data-muat]')) location.reload();
      else if (e.target.closest('[data-nanti]')) d.remove();
    });
    document.body.appendChild(d);
  }
  function periksa() {
    if (document.hidden || !awal || Date.now() - terakhir < 60000) return Promise.resolve();
    terakhir = Date.now();
    return tanda().then(function (kini) { if (kini && kini !== awal) { awal = kini; tampilkan(); } });
  }
  window.addEventListener('load', function () {
    tanda().then(function (t) { awal = t; terakhir = Date.now(); });
    document.addEventListener('visibilitychange', periksa);
    setInterval(periksa, JEDA);
  });
})();
