/* ============================================================
   KUNCI AKSES — satu aturan untuk semua halaman berdiri sendiri
   Dipasang di <head> tiap berkas lab dan /video.html, supaya membuka
   berkasnya langsung lewat alamat sama terkuncinya dengan membukanya
   dari situs: harus masuk ke akun DAN akses penuh sudah aktif (bayar).
   Di index.html aturan yang sama ada di esaContentUnlocked().

   <script src="/kunci-akses.js?v=1"></script>              kunci halaman ini
   <script src="/kunci-akses.js?v=1" data-manual></script>  hanya sediakan
       window.ESA_AKSES; halamannya sendiri yang memutuskan kapan mengunci
       (ElectraSim 3D: daftar labnya boleh dilihat, labnya terkunci).
   ============================================================ */
(function () {
  'use strict';
  function baca(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function email(x) { return String((x && x.email) || '').trim().toLowerCase(); }
  function terbuka() {
    var u = baca('esa_logged_in_user'), p = (baca('esa_data_v1') || {}).profile;
    if (!u || !p || p.isBanned === true || p.isPaid !== true) return false;
    // Status bayar milik akun lain yang tertinggal di peramban ini tidak berlaku.
    if (email(u) && email(p) && email(u) !== email(p)) return false;
    if (p.subscriptionExpiresAt) { var h = new Date(p.subscriptionExpiresAt); if (!isNaN(h.getTime()) && h < new Date()) return false; }
    return true;
  }
  window.ESA_AKSES = { terbuka: terbuka };

  var sk = document.currentScript, akar = document.documentElement;
  if ((sk && sk.hasAttribute('data-manual')) || terbuka()) return;

  var video = /\/video(\.html)?$/.test(location.pathname), layar;
  var gaya = document.createElement('style');
  gaya.textContent = 'html.esa-terkunci{overflow:hidden!important}html.esa-terkunci body{visibility:hidden!important}' +
    '#esa-kunci{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:24px;overflow:auto;background:#10131f;color:#f5f0e6;font:400 15px/1.6 Inter,system-ui,sans-serif;text-align:center}' +
    '#esa-kunci>div{max-width:440px;margin:auto}#esa-kunci svg{width:34px;height:34px;color:#d4af6a}#esa-kunci h1{margin:14px 0 8px;font:700 22px/1.3 Inter,system-ui,sans-serif;color:#fff}' +
    '#esa-kunci p{margin:0 0 22px;color:#c9ccd8}#esa-kunci a{display:inline-block;padding:13px 24px;border-radius:10px;background:#d4af6a;color:#1a1d2e;font-weight:700;text-decoration:none}' +
    '#esa-kunci a:focus-visible{outline:3px solid #fff;outline-offset:3px}';
  (document.head || akar).appendChild(gaya);
  akar.classList.add('esa-terkunci');

  layar = document.createElement('div');
  layar.id = 'esa-kunci';
  layar.setAttribute('role', 'dialog');
  layar.setAttribute('aria-modal', 'true');
  layar.setAttribute('aria-labelledby', 'esa-kunci-j');
  layar.innerHTML = '<div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></svg>' +
    '<h1 id="esa-kunci-j">' + (video ? 'Video ini' : 'Praktik ini') + ' khusus member</h1>' +
    '<p>Masuk ke akun Electra, lalu aktifkan akses penuh. Sekali bayar untuk semua video dan praktik.</p>' +
    '<a href="/#akses" target="_top">Masuk dan buka akses</a></div>';

  // Isi halaman di belakang layar kunci tidak boleh bisa dipakai lewat papan ketik.
  // Tombol pada layar kunci tetap jalan (aksi bawaan peramban), tetapi skrip halaman
  // tidak ikut menerimanya: spasi, misalnya, memutar video.
  function jaga(e) { e.stopImmediatePropagation(); if (e.key !== 'Tab' && !layar.contains(e.target)) e.preventDefault(); }
  ['keydown', 'keypress', 'keyup'].forEach(function (j) { window.addEventListener(j, jaga, true); });
  function pasang() {
    if (document.body) document.body.inert = true;
    if (!layar.isConnected) akar.appendChild(layar);
    layar.querySelector('a').focus({ preventScroll: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pasang); else pasang();
  // Akses diaktifkan di tab lain → halaman ini ikut terbuka.
  window.addEventListener('storage', function () { if (terbuka()) location.reload(); });
})();
