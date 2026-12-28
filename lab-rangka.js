/* ============================================================
   RANGKA PRAKTIK SATU LAYAR — dipakai esaSimBuka() di index.html
   Papan lab mengisi layar tanpa gulir. Langkah ada di panel samping,
   sedangkan keterangan, uji paham, dan tanya AI muncul sebagai pop-up
   saat tombolnya ditekan. Isi halaman lab yang dibingkai (iframe)
   ditata oleh /lab-tanam.js.
   ============================================================ */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var KUNCI = 'esa_lab_sisi';
  var IKON = {
    langkah: '<path d="M6 4h8M6 8h8M6 12h8M2 4h.01M2 8h.01M2 12h.01"/>',
    ket: '<circle cx="8" cy="8" r="6.6"/><path d="M8 7.3v3.6M8 4.9h.01"/>',
    uji: '<path d="M3 8.6l3.2 3.2L13 4.8"/>',
    tanya: '<path d="M2 3h12v8H7l-3.4 2.6V11H2z"/>',
    tutup: '<path d="M3.5 3.5l9 9M12.5 3.5l-9 9"/>'
  };
  function ikon(n) { return '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + IKON[n] + '</svg>'; }
  function sempit() { return window.innerWidth < 900; }

  /* Pembungkus pop-up. Isinya HTML yang sudah aman (dirakit pemanggil). */
  window.esaLabPopHTML = function (id, judul, isi, kelas) {
    return '<div class="lab-pop' + (kelas ? ' ' + kelas : '') + '" id="' + id + '" role="dialog" aria-modal="' + (/lab-pop-tanya/.test(kelas || '') ? 'false' : 'true') + '" aria-label="' + judul + '" hidden>' +
      '<div class="lab-pop-kotak"><div class="lab-pop-h"><b>' + judul + '</b><button type="button" class="lab-pop-x" data-lab-tutup aria-label="Tutup">' + ikon('tutup') + '</button></div>' +
      '<div class="lab-pop-isi">' + isi + '</div></div></div>';
  };

  var asal = null;
  function popTerbuka() { return document.querySelector('#sim-modal-content > .lab-pop:not([hidden])'); }
  function tutupPop() {
    var p = popTerbuka(); if (!p) return false;
    p.hidden = true;
    tandai();
    if (asal && document.contains(asal)) { try { asal.focus({ preventScroll: true }); } catch (e) {} }
    asal = null;
    return true;
  }
  window.esaLabPop = function (id) {
    var p = $(id); if (!p) return;
    if (!p.hidden) { tutupPop(); return; }
    var dari = document.activeElement;
    tutupPop();
    if (sempit()) sisi(false, true);
    asal = dari;
    p.hidden = false;
    tandai();
    var f = p.querySelector('textarea') || p.querySelector('.lab-pop-x');
    // Di layar sentuh, papan ketik tidak langsung dimunculkan.
    if (f && f.tagName === 'TEXTAREA' && window.matchMedia('(pointer: coarse)').matches) f = p.querySelector('.lab-pop-x');
    if (f) { try { f.focus({ preventScroll: true }); } catch (e) {} }
  };
  /* Esc: tutup pop-up atau lembar langkah dulu; baru sesudah itu labnya. */
  window.esaLabTutupAtas = function () {
    if (tutupPop()) return true;
    var c = $('sim-modal-content');
    if (sempit() && c && c.classList.contains('lab-layar') && c.classList.contains('lab-sisi-buka')) { sisi(false); return true; }
    return false;
  };

  function sisi(buka, tanpaSimpan) {
    var c = $('sim-modal-content'); if (!c) return;
    c.classList.toggle('lab-sisi-buka', !!buka);
    if (!tanpaSimpan && !sempit()) { try { sessionStorage.setItem(KUNCI, buka ? '1' : '0'); } catch (e) {} }
    tandai();
    pasBerikut();
  }
  window.esaLabSisi = function (buka) {
    var c = $('sim-modal-content'); if (!c) return;
    tutupPop();
    sisi(buka === undefined ? !c.classList.contains('lab-sisi-buka') : buka);
  };

  function tandai() {
    var c = $('sim-modal-content'), a = $('sim-page-alat'); if (!c || !a) return;
    var p = popTerbuka();
    a.querySelectorAll('button').forEach(function (b) {
      var on = b.dataset.pop ? !!(p && p.id === b.dataset.pop) : c.classList.contains('lab-sisi-buka');
      b.setAttribute('aria-expanded', on ? 'true' : 'false');
    });
  }

  function tombol(n, teks, atribut) {
    return '<button type="button" class="sim-page-tb" ' + atribut + ' aria-expanded="false">' + ikon(n) + '<span>' + teks + '</span></button>';
  }

  /* Papan lab asli (tanpa iframe) dikecilkan seperlunya supaya muat satu
     layar. Memakai transform, bukan zoom, agar koordinat klik di SVG tetap
     benar di semua peramban. */
  var skala = 1, tunda = 0, amat = null, amatTeks = null;
  function pas() {
    var c = $('sim-modal-content'), papan = $('sim-lab-board'); if (!c || !papan) return;
    var isi = papan.querySelector(':scope > .lab-isi'); if (!isi) return;
    if (sempit()) { isi.style.transform = isi.style.width = isi.style.minHeight = papan.style.overflow = ''; skala = 1; rapatTeks(isi); return; }
    isi.style.minHeight = '';
    var gaya = getComputedStyle(papan);
    var W = papan.clientWidth - parseFloat(gaya.paddingLeft) - parseFloat(gaya.paddingRight);
    var H = papan.clientHeight - parseFloat(gaya.paddingTop) - parseFloat(gaya.paddingBottom);
    if (W < 50 || H < 50) return;
    var muat = function (s) { isi.style.width = (W / s) + 'px'; return isi.offsetHeight * s <= H + 0.5; };
    var s = 1.3;
    while (s > 0.62 && !muat(s)) s -= 0.02;
    // Jangan bergetar saat isi berubah sedikit: naikkan hanya bila jauh lebih lega.
    if (s > skala && s - skala < 0.05 && muat(skala)) s = skala;
    muat(s); skala = s;
    isi.style.transform = 'scale(' + s.toFixed(3) + ')';
    // Muat: papan tidak menggulir dan isinya mengisi seluruh tinggi.
    papan.style.overflow = muat(s) ? 'hidden' : '';
    isi.style.minHeight = (H / s) + 'px';
    rapatTeks(isi);
  }
  /* Kalimat di dalam gambar SVG tidak melipat; yang lebih lebar dari gambarnya
     diperkecil hurufnya supaya tidak terpotong. */
  function rapatTeks(isi) {
    isi.querySelectorAll('svg text').forEach(function (t) {
      if (t.__isi === t.textContent) return;
      t.__isi = t.textContent; t.style.fontSize = '';
      var v = t.ownerSVGElement && t.ownerSVGElement.viewBox.baseVal, b;
      if (!v || !v.width || t.getAttribute('transform')) return;
      try { b = t.getBBox(); } catch (e) { return; }
      var kiri = v.x + 4, kanan = v.x + v.width - 4, jangkar = getComputedStyle(t).textAnchor, tengah = b.x + b.width / 2;
      var ruang = jangkar === 'middle' ? 2 * Math.min(tengah - kiri, kanan - tengah) : jangkar === 'end' ? b.x + b.width - kiri : kanan - b.x;
      if (b.width <= ruang || ruang < 20) return;
      var huruf = parseFloat(getComputedStyle(t).fontSize), skalaTeks = ruang / b.width;
      if (skalaTeks < 0.78 && !t.children.length) {
        // Terlalu panjang untuk satu baris: lipat menjadi dua atau tiga baris.
        var kata = t.textContent.split(' '), n = Math.min(3, Math.ceil(0.9 / skalaTeks)), per = t.textContent.length / n, baris = [''], x = t.getAttribute('x') || '0';
        kata.forEach(function (k) { if (baris[baris.length - 1].length >= per && baris.length < n) baris.push(''); baris[baris.length - 1] += k + ' '; });
        var isiTeks = t.textContent; t.textContent = '';
        baris.forEach(function (r, i) { var d = document.createElementNS('http://www.w3.org/2000/svg', 'tspan'); d.setAttribute('x', x); if (i) d.setAttribute('dy', '1.25em'); d.textContent = i === baris.length - 1 ? r.trim() : r; t.appendChild(d); });
        t.__isi = isiTeks; b = t.getBBox(); tengah = b.x + b.width / 2;
        skalaTeks = Math.min(1, ruang / b.width);
      }
      if (skalaTeks < 1) t.style.fontSize = (huruf * skalaTeks).toFixed(2) + 'px';
    });
  }
  function pasBerikut() { cancelAnimationFrame(tunda); tunda = requestAnimationFrame(pas); }
  window.addEventListener('resize', function () { var c = $('sim-modal-content'); if (c && c.classList.contains('lab-layar')) pasBerikut(); });

  /* Dipanggil esaSimBuka() setiap kali isi halaman praktik berganti. */
  window.esaLabLayar = function () {
    var c = $('sim-modal-content'), modal = $('sim-modal'), alat = $('sim-page-alat');
    if (!c || !modal) return;
    if (amat) { amat.disconnect(); amat = null; }
    if (amatTeks) { amatTeks.disconnect(); amatTeks = null; }
    asal = null; skala = 1.3;
    c.className = ''; if (alat) alat.innerHTML = '';
    modal.classList.remove('lab-penuh');
    if (!c.firstElementChild || c.querySelector('.sim-page-loading')) return;
    modal.classList.add('lab-penuh');
    c.classList.add('lab-layar');

    var papan = $('sim-lab-board');
    if (!papan) {
      papan = document.createElement('section');
      papan.className = 'sim-lab-board'; papan.id = 'sim-lab-board'; papan.setAttribute('aria-label', 'Papan lab');
      while (c.firstChild) papan.appendChild(c.firstChild);
      c.appendChild(papan);
    }
    var frame = papan.querySelector('iframe.sim-page-frame');
    if (frame) c.classList.add('lab-iframe');
    else {
      c.classList.add('lab-asli');
      var isi = document.createElement('div'); isi.className = 'lab-isi';
      [].slice.call(papan.childNodes).forEach(function (n) { if (!(n.classList && n.classList.contains('sim-lab-board-h'))) isi.appendChild(n); });
      papan.appendChild(isi);
      // Judul besar + uraian lab pindah ke pop-up Keterangan.
      var kepala = isi.querySelector('.sim-modal-header'), ket = $('lab-pop-ket');
      if (kepala) {
        if (!ket) { c.insertAdjacentHTML('beforeend', window.esaLabPopHTML('lab-pop-ket', 'Keterangan', '')); ket = $('lab-pop-ket'); }
        ket.querySelector('.lab-pop-isi').prepend(kepala);
      }
      if (window.ResizeObserver) { amat = new ResizeObserver(pasBerikut); amat.observe(papan); amat.observe(isi); }
      amatTeks = new MutationObserver(function () { rapatTeks(isi); });
      amatTeks.observe(isi, { childList: true, subtree: true, characterData: true });
    }
    var ada = $('sim-panduan');
    if (alat) alat.innerHTML =
      (ada ? tombol('langkah', 'Langkah <em class="lp-prog-angka"></em>', 'onclick="esaLabSisi()" aria-controls="sim-panduan"') : '') +
      ($('lab-pop-ket') ? tombol('ket', 'Keterangan', 'data-pop="lab-pop-ket" onclick="esaLabPop(\'lab-pop-ket\')"') : '') +
      ($('sim-panduan-sesudah') ? tombol('uji', 'Uji paham', 'data-pop="sim-panduan-sesudah" onclick="esaLabPop(\'sim-panduan-sesudah\')"') : '') +
      ($('lab-pop-tanya') ? tombol('tanya', 'Tanya AI', 'data-pop="lab-pop-tanya" onclick="esaLabPop(\'lab-pop-tanya\')"') : '');
    if (window._lpAngka) window._lpAngka();
    var simpan = null; try { simpan = sessionStorage.getItem(KUNCI); } catch (e) {}
    if (ada && !sempit() && simpan !== '0') c.classList.add('lab-sisi-buka');
    c.classList.toggle('lab-tanpa-sisi', !ada);
    tandai(); pas(); pasBerikut();
  };
  window.esaLabLayarTutup = function () {
    if (amat) { amat.disconnect(); amat = null; }
    if (amatTeks) { amatTeks.disconnect(); amatTeks = null; }
    var c = $('sim-modal-content'), modal = $('sim-modal'), alat = $('sim-page-alat');
    if (c) c.className = ''; if (alat) alat.innerHTML = ''; if (modal) modal.classList.remove('lab-penuh');
    asal = null;
  };

  document.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    if (e.target.closest('[data-lab-tutup]') || (e.target.classList.contains('lab-pop') && !e.target.classList.contains('lab-pop-tanya'))) tutupPop();
  });
})();
