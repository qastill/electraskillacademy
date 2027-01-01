/* Petunjuk langkah berikutnya: tepat satu tanda yang berdenyut pelan per layar,
 * supaya peserta selalu tahu apa yang harus diklik.
 *
 *   - layar Teori/Praktik        : kartu Teori, atau tombol sertifikat bila tuntas;
 *   - layar pilih peran          : peran yang sedang berjalan;
 *   - daftar modul Teori         : modul wajib pertama yang belum lulus;
 *   - halaman modul              : Video → Materi → Quiz → Modul Berikutnya.
 * Halaman Praktik mengatur petunjuknya sendiri (praktik-deck.js).
 * Denyutnya CSS (.esa-denyut di academy-journey.css) dan diam bila perangkat
 * meminta "kurangi gerakan".
 */
(function () {
  'use strict';

  function tanda(teks) {
    var b = document.createElement('span');
    b.className = 'esa-tanda esa-denyut';
    b.textContent = teks;
    return b;
  }

  window.esaPetunjuk = function (list, o) {
    var tujuan;
    if (o.langkah === 'bagian' || (o.langkah === 'pilih' && list.querySelector('.jl-kartu-bagian'))) {
      tujuan = list.querySelector('.jl-kartu-bagian[data-bagian="teori"]');
      if (o.langkah === 'bagian' && o.selesai) {
        var s = list.querySelector('.jl-pg-buka');
        if (s && !s.offsetWidth) s = list.querySelector('.kl-lencana.is-lulus'); // di HP hanya lencananya yang tampil
        if (s) s.classList.add('esa-denyut');
      } else if (tujuan) (tujuan.querySelector('.jl-nama') || tujuan).appendChild(tanda(o.mulai ? 'Mulai di sini' : 'Lanjutkan'));
    } else if (o.langkah === 'pilih' || o.langkah === 'tahap') {
      var kartu = Array.prototype.slice.call(list.querySelectorAll('.jl-kartu'));
      tujuan = kartu.find(function (k) { return Array.prototype.some.call(k.querySelectorAll('.jl-meta b'), function (b) { return /^\d+ lulus$/.test(b.textContent.trim()); }) && !/🎓/.test(k.textContent) && !k.classList.contains('is-done'); });
      if (tujuan) (tujuan.querySelector('.jl-foto') || tujuan).appendChild(tanda('Lanjutkan'));
      if (tujuan) o.lanjut = (tujuan.querySelector('.jl-nama') || tujuan).textContent.trim();
    } else if (o.langkah === 'materi' && o.bagian === 'teori') {
      var m = Array.prototype.find.call(list.querySelectorAll('#esa-level-panel .crs-card'), function (k) {
        return !k.closest('.esa-ops') && !k.querySelector('.crs-badge-pass');
      });
      if (m) (m.querySelector('.crs-thumb') || m).appendChild(tanda(o.mulai ? 'Mulai di sini' : 'Lanjut di sini'));
    }
    // Karakter pemandu mengucapkan langkah berikutnya (pemandu.js).
    if (window.esaPemandu) window.esaPemandu.halaman(list, o);
  };

  // ── Halaman modul: tab berikutnya yang belum dibuka ──
  var URUT = ['video', 'slides', 'quiz'], pernah = {}, kode = '';
  function modul() {
    var tabs = document.querySelector('.modul-tabs'), lanjut = document.getElementById('modul-nav-next');
    if (!tabs || !lanjut) return;
    var ini = (document.getElementById('modul-code') || {}).textContent || '';
    if (ini !== kode) { kode = ini; pernah = {}; }
    var aktif = tabs.querySelector('.modul-tab.active');
    if (aktif) pernah[aktif.dataset.tab] = 1;
    var lulus = !!document.querySelector('#modul-meta .modul-meta-lulus');
    var tuju = lulus ? null : URUT.find(function (t) { return !pernah[t]; });
    Array.prototype.forEach.call(tabs.querySelectorAll('.modul-tab'), function (t) { t.classList.toggle('esa-denyut', t.dataset.tab === tuju); });
    lanjut.classList.toggle('esa-denyut', lulus && !lanjut.disabled);
    if (window.esaPemandu && aktif && document.querySelector('#view-modul.active')) window.esaPemandu.modul(aktif.dataset.tab, lulus, !lanjut.disabled);
  }
  function pasang() {
    var tabs = document.querySelector('.modul-tabs'), meta = document.getElementById('modul-meta');
    if (!tabs || !meta || !window.MutationObserver) return;
    var antre = 0;
    var o = new MutationObserver(function () { if (!antre) antre = requestAnimationFrame(function () { antre = 0; modul(); }); });
    Array.prototype.forEach.call(tabs.querySelectorAll('.modul-tab'), function (t) { o.observe(t, { attributes: true, attributeFilter: ['class'] }); });
    o.observe(meta, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pasang); else pasang();
})();
