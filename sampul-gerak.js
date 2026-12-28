/* Sampul bergerak untuk kartu Teori dan Praktik.
 *
 * Gambar diam tetap dimuat dulu seperti biasa. Begitu kartunya terlihat di layar:
 *   - sampul 3D (daftar di data/sampul-gerak.js) diganti video pendek tanpa suara
 *     yang bingkai pertamanya sama persis dengan gambarnya, jadi tidak meloncat;
 *   - sampul datar (gambar biasa) bergeser dan membesar pelan lewat CSS.
 * Kartu yang keluar dari layar berhenti. Gerak dimatikan bila perangkat meminta
 * "kurangi gerakan" atau penghemat data menyala; gambar diam tetap tampil.
 */
(function () {
  'use strict';
  var MAKS_PUTAR = 12, MAKS_SIMPAN = 30;
  if (!('IntersectionObserver' in window) || !('MutationObserver' in window)) return;

  var daftar = window.SAMPUL_GERAK || {}, punya = {};
  ['modul', 'lab'].forEach(function (j) {
    (daftar[j] || '').split(' ').forEach(function (k) { if (k) punya[j + '/' + k] = 1; });
  });
  var kurangi = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  function boleh() {
    var c = navigator.connection || {};
    return !kurangi.matches && !c.saveData && !/2g/.test(c.effectiveType || '');
  }
  function kunci(img) {
    var m = /^\/img\/(modul|lab)\/([^/?]+)\.webp/.exec(img.getAttribute('src') || '');
    // Kolase (beberapa gambar dalam satu wadah) tetap diam: video mengisi seluruh wadahnya.
    if (!img.parentElement || img.parentElement.querySelectorAll(':scope > img').length !== 1) return null;
    return m && punya[m[1] + '/' + m[2]] ? m[1] + '/' + m[2] : null;
  }

  var hidup = []; // video yang sudah dibuat, terlama di depan
  function buang(v) {
    v.pause(); v.removeAttribute('src'); v.load(); v.remove();
    if (v._img) v._img._sg = null;
  }
  function pasang(img, k) {
    if (getComputedStyle(img.parentElement).position === 'static') img.parentElement.classList.add('sg-wadah');
    var v = document.createElement('video');
    v.className = 'sg-video'; v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'auto';
    v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1;
    v.disablePictureInPicture = true;
    v.addEventListener('playing', function () { v.classList.add('siap'); });
    v.addEventListener('error', function () { if (v.getAttribute('src')) { delete punya[k]; hidup = hidup.filter(function (x) { return x !== v; }); buang(v); } });
    v.src = '/vid/sampul/' + k + '.mp4';
    v._img = img; img._sg = v;
    // Sesudah .crs-hook: CSS menyembunyikan hook hanya bila ia tepat sesudah gambar.
    var sesudah = img.nextElementSibling;
    if (!sesudah || !sesudah.classList.contains('crs-hook')) sesudah = img;
    sesudah.after(v);
    hidup.push(v);
    if (hidup.length > MAKS_SIMPAN) {
      var i = hidup.findIndex(function (x) { return x.paused && x !== v; });
      if (i > -1) buang(hidup.splice(i, 1)[0]);
    }
    return v;
  }
  function mulai(img) {
    if (!boleh() || !img.isConnected) return;
    var k = kunci(img);
    if (!k) { if (img.parentElement && img.parentElement.classList.contains('crs-thumb')) img.classList.add('sg-geser'); return; }
    if (hidup.filter(function (x) { return !x.paused; }).length >= MAKS_PUTAR) return;
    var v = img._sg || pasang(img, k), p = v.play();
    if (p && p.catch) p.catch(function () {}); // putar otomatis ditolak: gambar diam tetap tampil
  }
  function henti(img) { img.classList.remove('sg-geser'); if (img._sg) img._sg.pause(); }

  var terlihat = new Set();
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) terlihat.add(e.target); else { terlihat.delete(e.target); henti(e.target); }
    });
    terlihat.forEach(mulai);
  }, { threshold: 0.4 });

  var PILIH = '.crs-thumb > img, img[src^="/img/lab/"], img[src^="/img/modul/"]';
  function cari(akar) {
    if (akar.matches && akar.matches(PILIH)) amati(akar);
    if (akar.querySelectorAll) akar.querySelectorAll(PILIH).forEach(amati);
  }
  function amati(img) { if (!img._sgAmati) { img._sgAmati = 1; io.observe(img); } }
  function lepas(akar) {
    if (akar.nodeType !== 1 || akar.isConnected) return; // dipindahkan, bukan dihapus
    (akar.matches('img') ? [akar] : akar.querySelectorAll('img')).forEach(function (i) {
      if (!i._sgAmati) return;
      io.unobserve(i); i._sgAmati = 0; terlihat.delete(i);
      if (i._sg) { hidup = hidup.filter(function (x) { return x !== i._sg; }); buang(i._sg); }
    });
  }
  function pasangPengamat() {
    cari(document.body);
    new MutationObserver(function (ms) {
      ms.forEach(function (m) { m.removedNodes.forEach(lepas); m.addedNodes.forEach(function (n) { if (n.nodeType === 1 && n.isConnected) cari(n); }); });
    }).observe(document.body, { childList: true, subtree: true });
  }
  if (kurangi.addEventListener) kurangi.addEventListener('change', function () { terlihat.forEach(boleh() ? mulai : henti); });
  if (document.body) pasangPengamat(); else document.addEventListener('DOMContentLoaded', pasangPengamat);
})();
