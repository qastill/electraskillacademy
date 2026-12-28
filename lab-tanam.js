/* ============================================================
   ISI LAB SATU LAYAR — dimuat di <head> setiap halaman lab.
   Hanya aktif saat halaman dibingkai oleh halaman Praktik (iframe
   .sim-page-frame di index.html). Dibuka langsung, tampilannya tetap
   seperti semula.
   - Papan rangkai (VoltaSim, Wiring Lab, CapBank): papan mengisi layar,
     langkah berikutnya satu baris, daftar langkah dan penjelasan pop-up.
   - Aplikasi hitung: isi dibagi per halaman yang pas satu layar, dengan
     tombol ‹ 1/3 ›. Kolom isian dan kolom hasil dibagi sendiri-sendiri.
   ============================================================ */
(function () {
  'use strict';
  var bingkai = null;
  try { bingkai = window.frameElement; } catch (e) {}
  if (!bingkai || !bingkai.classList || !bingkai.classList.contains('sim-page-frame')) return;
  var akar = document.documentElement;
  akar.classList.add('lt');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  function lega() { return window.innerWidth >= 700 && window.innerHeight >= 380; }
  function ukurLayar() { akar.classList.toggle('lt-lega', lega()); }
  ukurLayar();
  function buat(tag, kelas, html) { var e = document.createElement(tag); if (kelas) e.className = kelas; if (html != null) e.innerHTML = html; if (tag === 'button') e.type = 'button'; return e; }

  /* ---------- Pop-up ---------- */
  var asal = null;
  function pop(judul, kelas) {
    var p = buat('div', 'lt-pop' + (kelas ? ' ' + kelas : ''), '<div class="lt-pop-k" role="dialog" aria-modal="true"><div class="lt-pop-h"><b></b><button type="button" aria-label="Tutup">✕</button></div><div class="lt-pop-i"></div></div>');
    $('b', p).textContent = judul; $('.lt-pop-k', p).setAttribute('aria-label', judul); p.hidden = true;
    p.addEventListener('click', function (e) { if (e.target === p || e.target.closest('.lt-pop-h button')) tutup(p); });
    document.body.appendChild(p);
    p.isi = $('.lt-pop-i', p);
    return p;
  }
  function buka(p) { $$('.lt-pop:not([hidden])').forEach(function (x) { x.hidden = true; }); asal = document.activeElement; p.hidden = false; $('.lt-pop-h button', p).focus({ preventScroll: true }); }
  function tutup(p) { p.hidden = true; if (asal && document.contains(asal)) try { asal.focus({ preventScroll: true }); } catch (e) {} asal = null; }
  document.addEventListener('keydown', function (e) { if (e.key !== 'Escape') return; var p = $('.lt-pop:not([hidden])'); if (p) { e.preventDefault(); e.stopPropagation(); tutup(p); } }, true);
  function tombolPop(teks, p, kelas) { var b = buat('button', 'lt-btn' + (kelas ? ' ' + kelas : '')); b.textContent = teks; b.addEventListener('click', function () { buka(p); }); return b; }
  var popKet = null;
  function ketBuka(judul, html) { if (!popKet) popKet = pop(''); $('b', popKet).textContent = judul; popKet.isi.innerHTML = html; buka(popKet); }

  /* ---------- Papan rangkai ---------- */
  /* Potong ruang kosong di tepi papan supaya komponen tampil sebesar mungkin. */
  function rapatPapan(svg) {
    var milik = '';
    var pas = function () {
      if (!svg.getClientRects().length || svg.getAttribute('viewBox') === milik) return;
      var b; try { b = svg.getBBox(); } catch (e) { return; }
      if (!b.width || !b.height) return;
      var t = 34;
      milik = [b.x - t, b.y - t, b.width + 2 * t, b.height + 2 * t].map(Math.round).join(' ');
      svg.setAttribute('viewBox', milik);
    };
    var tunda = 0, nanti = function () { cancelAnimationFrame(tunda); tunda = requestAnimationFrame(pas); };
    new MutationObserver(nanti).observe(svg, { attributes: true, attributeFilter: ['viewBox'] });
    if (window.ResizeObserver) new ResizeObserver(nanti).observe(svg);
    nanti();
  }
  function papanRangkai(o) {
    rapatPapan($('svg', o.papan));
    var rk = buat('div', 'lt-rk'), atas = buat('div', 'lt-rk-atas'), tengah = buat('div', 'lt-rk-papan'), bar = buat('div', 'lt-rk-bar');
    (o.atas || []).forEach(function (n) { if (n) atas.appendChild(n); });
    tengah.appendChild(o.papan);
    if (o.petunjuk) { o.petunjuk.classList.add('lt-petunjuk'); tengah.appendChild(o.petunjuk); }
    if (o.umpan) {
      o.umpan.classList.add('lt-umpan'); tengah.appendChild(o.umpan);
      // Hasil periksa menumpang di atas papan; ketuk untuk menutupnya.
      o.umpan.title = 'Ketuk untuk menutup';
      o.umpan.addEventListener('click', function () { o.umpan.classList.add('lt-diam'); });
      new MutationObserver(function () { o.umpan.classList.remove('lt-diam'); }).observe(o.umpan, { childList: true, subtree: true });
    }
    var pl = pop('Urutan kabel'); pl.isi.appendChild(o.langkah);
    var lk = buat('button', 'lt-lk', '<b></b><span></span>');
    lk.addEventListener('click', function () { buka(pl); });
    var segar = function () {
      var s = $$('.step', o.langkah), i = s.findIndex(function (x) { return x.classList.contains('next'); });
      if (i < 0) i = s.findIndex(function (x) { return !x.classList.contains('done'); });
      if (!s.length) { lk.hidden = true; return; }
      lk.hidden = false; lk.classList.toggle('lt-beres', i < 0);
      var isi = '';
      if (i >= 0) { var k = ($('.stx', s[i]) || s[i]).cloneNode(true); $$('.why', k).forEach(function (w) { w.remove(); }); isi = k.innerHTML; }
      lk.firstChild.textContent = i < 0 ? '✓ ' + s.length + '/' + s.length : (i + 1) + '/' + s.length;
      lk.lastChild.innerHTML = i < 0 ? 'Semua sambungan terpasang. Tekan Periksa.' : isi;
      lk.title = 'Lihat semua langkah';
    };
    new MutationObserver(segar).observe(o.langkah, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    segar();
    (o.tombol || []).forEach(function (n) { if (n) bar.appendChild(n); });
    var grup = buat('div', 'lt-rk-info');
    grup.appendChild(tombolPop('Urutan kabel', pl));
    (o.uraian || []).forEach(function (u) { if (!u) return; var p = pop(u[0], u[2]); u[1].forEach(function (n) { if (n) p.isi.appendChild(n); }); grup.appendChild(tombolPop(u[0], p)); });
    bar.appendChild(grup);
    var baris = buat('div', 'lt-lkbar'); baris.appendChild(lk); if (o.fase) baris.appendChild(o.fase);
    [atas, baris, tengah].forEach(function (n) { if (n !== atas || atas.childNodes.length) rk.appendChild(n); });
    if (o.legenda) { o.legenda.classList.add('lt-legenda'); rk.appendChild(o.legenda); }
    rk.appendChild(bar);
    o.wadah.appendChild(rk);
    return rk;
  }

  function volta() {
    var wrap = $('.wrap');
    var ganti = buat('button', 'lt-btn lt-ganti'); var pm = pop('Pilih rangkaian'); pm.isi.appendChild($('#modList'));
    ganti.addEventListener('click', function () { buka(pm); });
    var judul = $('#exTitle'), selesai = $('#doneCount'), semua = $('#totalCount');
    var segar = function () { var n = +semua.textContent || 0; ganti.hidden = n < 2; ganti.textContent = '☰ Rangkaian · ' + selesai.textContent + '/' + n; };
    [judul, selesai, semua].forEach(function (e) { new MutationObserver(segar).observe(e, { childList: true, characterData: true, subtree: true }); });
    segar();
    pm.addEventListener('click', function (e) { if (e.target.closest('[data-mod]')) pm.hidden = true; }, true);
    var kontrol = $('.controls');
    papanRangkai({
      wadah: wrap, atas: [ganti, judul, $('#exTask')], papan: $('.board-wrap'), petunjuk: $('.hintbar'), umpan: $('#feedback'),
      langkah: $('#guideSteps'), tombol: [kontrol], uraian: [['Penjelasan', [$('#learnBody')]]], legenda: $('#legend')
    });
    var h = $('#helpOv'); if (h) document.body.appendChild(h);
  }
  function wlab() {
    papanRangkai({
      wadah: $('.wrap'), papan: $('.board-wrap'), petunjuk: $('#hint'), fase: $('#phasebar'), umpan: $('#fb'), langkah: $('#steps'),
      tombol: [$('.wbtns')], uraian: [['Penjelasan', [$('#tut')]]], legenda: $('#legend')
    });
  }
  function capbank() {
    var w = $('#paneWiring'), kartu = $('#cbPfSlider').closest('.card');
    papanRangkai({
      wadah: w, papan: $('.board-wrap', w), petunjuk: $('#cbHint'), umpan: $('#cbFb'), langkah: $('#cbSteps'),
      tombol: [$('.wbtns', w)], uraian: [['Respons Controller (AUTO)', [kartu]]], legenda: $('#cbLegend')
    });
    kolom($('#paneDesign .grid2'));
  }
  function vlab() {
    var stage = $('#stage'), info = $('#info'), wawas = $('#insightBox');
    var strip = buat('div', 'lt-strip'), p = pop('Tentang eksperimen'); p.isi.appendChild($('#goalBanner')); p.isi.appendChild(info);
    strip.appendChild($('#expTitle')); strip.appendChild($('#expSub')); strip.appendChild(tombolPop('Cara mencoba & teori', p));
    stage.parentNode.insertBefore(strip, stage);
    var susun = function () {
      if ($(':scope > .lt-vk', stage) || !stage.firstElementChild) return;
      var k = buat('div', 'lt-vk'), n = buat('div', 'lt-vn'), ke = k;
      [].slice.call(stage.children).forEach(function (e) { if (e.classList.contains('controls')) ke = n; ke.appendChild(e); });
      n.appendChild(wawas); stage.appendChild(k); stage.appendChild(n);
      halaman(n);
    };
    new MutationObserver(susun).observe(stage, { childList: true });
    susun();
  }
  function electrasim() {
    var m = $('#simMount');
    var susun = function () {
      var g = $('.sim-grid', m); if (!g || g.dataset.lt) return; g.dataset.lt = '1';
      var h = $('.sim-head', m), t = h && $('p', h);
      if (t) { var b = buat('button', 'lt-i'); b.textContent = 'i'; b.setAttribute('aria-label', 'Keterangan simulator'); b.addEventListener('click', function () { ketBuka($('h2', h).textContent, t.innerHTML); }); $('h2', h).appendChild(b); }
      kolom(g);
    };
    new MutationObserver(susun).observe(m, { childList: true });
    susun();
  }

  /* ---------- Pembagi halaman ----------
     Membagi isi wadah menjadi halaman yang pas tinggi layar. Blok yang lebih
     tinggi dari layar dibuka ke dalam (kartu → isi kartu, tabel → baris). */
  var KEPALA = /^(H1|H2|H3|H4|SUMMARY|LEGEND)$/, LEWAT = /^(SCRIPT|STYLE|TEMPLATE|DATALIST|DIALOG)$/;
  function kepala(e) { return KEPALA.test(e.tagName) || /(^| )(ph|sub|eyebrow|jump)( |$)/.test(typeof e.className === 'string' ? e.className : ''); }
  function tampak(e) { if (LEWAT.test(e.tagName) || e.hidden) return false; var g = getComputedStyle(e); return g.display !== 'none' && g.position !== 'absolute' && g.position !== 'fixed' && e.getBoundingClientRect().height > 0; }
  function kotak(g) { var a = Infinity, b = -Infinity; g.forEach(function (e) { var r = e.getBoundingClientRect(); a = Math.min(a, r.top); b = Math.max(b, r.bottom); }); return { a: a, b: b, t: b - a }; }
  function tepi(e) { var g = getComputedStyle(e); return parseFloat(g.paddingTop) + parseFloat(g.paddingBottom) + parseFloat(g.borderTopWidth) + parseFloat(g.borderBottomWidth); }

  var semuaHal = [];
  function halaman(isi, opsi) {
    opsi = opsi || {};
    var H = { isi: isi, i: 0, n: 1, opsi: opsi };
    isi.classList.add('lt-hal');
    var bar = buat('div', 'lt-bar'), kiri = buat('button', 'lt-ke', '‹'), nomor = buat('span', 'lt-no'), kanan = buat('button', 'lt-ke', '›');
    kiri.setAttribute('aria-label', 'Halaman sebelumnya'); kanan.setAttribute('aria-label', 'Halaman berikutnya');
    bar.appendChild(kiri); bar.appendChild(nomor); bar.appendChild(kanan);
    isi.parentNode.insertBefore(bar, isi.nextSibling);
    H.bar = bar;
    var langkahLuar = function (arah) { return opsi.luar ? opsi.luar(arah) : null; };
    kiri.addEventListener('click', function () { if (H.i > 0) { H.i--; H.tampil(); } else { var l = langkahLuar(-1); if (l) l.click(); } });
    kanan.addEventListener('click', function () { if (H.i < H.n - 1) { H.i++; H.tampil(); } else { var l = langkahLuar(1); if (l) l.click(); } });

    function pecah(el, maks, induk, hasil) {
      var anak = [].slice.call(el.children).filter(tampak);
      // Baris-baris: elemen yang bersebelahan dianggap satu baris.
      var baris = [], akhir = null;
      anak.forEach(function (e) {
        var r = e.getBoundingClientRect();
        if (akhir && r.top < akhir.b - 2) { akhir.e.push(e); akhir.b = Math.max(akhir.b, r.bottom); }
        else { akhir = { e: [e], b: r.bottom }; baris.push(akhir); }
      });
      var bawa = null; // judul ikut blok sesudahnya
      baris.forEach(function (b, k) {
        var g = b.e, t = kotak(g).t;
        if (k === 0 && el !== isi && k < baris.length - 1 && t < 90 && g.length === 1 && (kepala(g[0]) || g[0].tagName === 'THEAD')) return; // judul kartu: selalu ikut tampil
        if (k < baris.length - 1 && t < 70 && g.length === 1 && (kepala(g[0]) || (k < 2 && g[0].tagName === 'P' && el !== isi))) { bawa = (bawa || []).concat(g); return; }
        var sisa = maks - (bawa ? kotak(bawa).t : 0);
        if (t <= sisa) { hasil.push({ e: (bawa || []).concat(g), induk: induk }); bawa = null; return; }
        if (g.length > 1) {
          // Kolom bersebelahan yang terlalu tinggi: jadikan satu kolom, ukur lagi.
          if (!el.classList.contains('lt-tumpuk')) { el.classList.add('lt-tumpuk'); throw 'ulang'; }
        }
        g.forEach(function (e) {
          var tt = e.getBoundingClientRect().height, bisa = e.children.length && !/^(SVG|CANVAS|SELECT|BUTTON|IMG|LABEL|P|TR|UL|OL)$/i.test(e.tagName) || (/^(UL|OL)$/.test(e.tagName) && e.children.length > 1);
          if (tt > sisa && bisa && !e.matches('.grafik,.gulir-diam')) {
            var n0 = hasil.length;
            pecah(e, maks - tepi(e) - kepalaTetap(e), induk.concat(e), hasil);
            if (bawa && hasil[n0]) { hasil[n0].e = bawa.concat(hasil[n0].e); bawa = null; }
          } else { hasil.push({ e: (bawa || []).concat(e), induk: induk }); bawa = null; }
        });
      });
      if (bawa) hasil.push({ e: bawa, induk: induk });
    }
    function kepalaTetap(e) { var a = [].slice.call(e.children).filter(tampak)[0]; return a && e.children.length > 1 && (kepala(a) || a.tagName === 'THEAD') && a.getBoundingClientRect().height < 90 ? a.getBoundingClientRect().height + 8 : 0; }

    H.susun = function () {
      if (!document.contains(isi) || !isi.offsetParent) { bar.hidden = true; amatLagi(); return; }
      amat.disconnect();
      $$('.lt-sembunyi', isi).forEach(function (e) { e.classList.remove('lt-sembunyi'); });
      isi.classList.remove('lt-sembunyi');
      isi.style.zoom = '';
      if (opsi.siap) opsi.siap(isi);
      // Tabel dan diagram lebar dikecilkan supaya tidak perlu digeser ke samping.
      $$('.gulir,.tw,.diagram', isi).forEach(function (w) {
        var t = w.firstElementChild; if (!t || w.children.length > 1) return;
        t.style.zoom = '';
        if (lega() && w.clientWidth > 80 && w.scrollWidth > w.clientWidth + 2) t.style.zoom = Math.max(0.6, Math.floor(100 * w.clientWidth / w.scrollWidth) / 100);
      });
      bar.hidden = !(langkahLuar(-1) || langkahLuar(1)); H.blok = null; H.n = 1;
      if (lega()) {
        var muat = function () { return isi.scrollHeight <= isi.clientHeight + 2; };
        var ok = muat();
        // Sedikit lebih kecil lebih baik daripada berganti halaman.
        [0.94, 0.88].concat(opsi.kecil || []).forEach(function (z) { if (!ok) { isi.style.zoom = z; ok = muat(); } });
        if (!ok) {
          isi.style.zoom = opsi.kecil ? '0.88' : '0.94';
          bar.hidden = false;
          for (var c = 0; c < 8; c++) {
            var g = getComputedStyle(isi), maks = isi.clientHeight - parseFloat(g.paddingTop) - parseFloat(g.paddingBottom) - 2, skala = isi.getBoundingClientRect().height / isi.offsetHeight || 1;
            H.blok = [];
            try { pecah(isi, maks * skala, [], H.blok); break; } catch (e) { if (e !== 'ulang') throw e; }
          }
          // Kemas menurut ukuran, lalu periksa hasil sebenarnya; bila masih ada
          // halaman yang lebih tinggi dari layar, kemas ulang sedikit lebih longgar.
          var batas = maks * skala;
          ukurBlok();
          for (var u = 0; u < 8; u++) {
            kemas(batas);
            var lebih = 0;
            for (var h = 0; h < H.n; h++) { pilih(h); lebih = Math.max(lebih, isi.scrollHeight - isi.clientHeight); }
            if (lebih <= 2 || lebih > 160) break;
            batas -= lebih * skala + 2;
          }
          // Sisa sedikit (satu blok yang tak bisa dipecah): kecilkan menurut halaman tertinggi.
          for (var z = 0; z < 4 && lebih > 2 && lebih < 80; z++) {
            isi.style.zoom = Math.floor(100 * (parseFloat(isi.style.zoom) || 1) * isi.clientHeight / (isi.clientHeight + lebih) - 1) / 100;
            lebih = 0;
            for (var j = 0; j < H.n; j++) { pilih(j); lebih = Math.max(lebih, isi.scrollHeight - isi.clientHeight); }
          }
        }
      } else $$('.lt-tumpuk', isi).forEach(function (e) { e.classList.remove('lt-tumpuk'); });
      // Tetap di halaman yang sedang dikerjakan.
      var f = document.activeElement, p = f && isi.contains(f) ? H.cari(f) : -1;
      if (p >= 0) H.i = p;
      H.i = Math.min(H.i, H.n - 1);
      H.tampil(true);
      amatLagi();
    };
    /* Ukuran diambil sekali, selagi semua blok masih tampil. */
    function ukurBlok() {
      H.blok.forEach(function (b) {
        b.r = kotak(b.e);
        b.pinggir = 0; b.kepala = b.induk.map(function (x) { b.pinggir += tepi(x) / 2; return kepalaTetap(x); });
      });
    }
    function kemas(maks) {
      var hal = 0, m = -1;
      H.blok.forEach(function (b, k) {
        if (m >= 0) {
          // Bingkai dan judul kartu yang terpotong tampil lagi di halaman ini.
          var awal = H.blok[m], lebih = awal.pinggir + b.pinggir;
          if (m) awal.induk.forEach(function (x, i) { if (H.blok[m - 1].induk.indexOf(x) >= 0) lebih += awal.kepala[i]; });
          if (b.r.b - awal.r.a + lebih > maks) { hal++; m = -1; }
        }
        if (m < 0) m = k;
        b.hal = hal;
      });
      H.n = hal + 1;
    }
    H.cari = function (el) { if (!H.blok) return -1; var p = -1; H.blok.forEach(function (b) { if (p < 0 && b.e.some(function (x) { return x === el || x.contains(el); })) p = b.hal; }); return p; };
    function pilih(i) {
      var hidup = [];
      H.blok.forEach(function (b) { var on = b.hal === i; b.e.forEach(function (e) { e.classList.toggle('lt-sembunyi', !on); }); if (on) b.induk.forEach(function (x) { hidup.push(x); }); });
      H.blok.forEach(function (b) { b.induk.forEach(function (x) { x.classList.toggle('lt-sembunyi', hidup.indexOf(x) < 0); }); });
    }
    H.tampil = function (diam) {
      amat.disconnect();
      if (H.blok) pilih(H.i);
      isi.scrollTop = 0;
      var l0 = langkahLuar(-1), l1 = langkahLuar(1);
      bar.hidden = !lega() || !isi.offsetParent || (H.n < 2 && !l0 && !l1);
      nomor.textContent = H.n > 1 ? (H.i + 1) + ' / ' + H.n : '';
      kiri.disabled = H.i === 0 && !l0; kanan.disabled = H.i === H.n - 1 && !l1;
      kanan.innerHTML = H.i === H.n - 1 && l1 ? '<span>' + l1.textContent.trim() + '</span> ›' : '›';
      kiri.innerHTML = H.i === 0 && l0 ? '‹ <span>' + l0.textContent.trim() + '</span>' : '‹';
      if (!diam || H._n !== H.i) grafikUlang();
      H._n = H.i;
      amatLagi();
    };
    var tunda = 0;
    var amat = new MutationObserver(function () { cancelAnimationFrame(tunda); tunda = requestAnimationFrame(H.susun); });
    function amatLagi() { amat.disconnect(); amat.observe(isi, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'open'] }); }
    H.ulang = function () { cancelAnimationFrame(tunda); tunda = requestAnimationFrame(H.susun); };
    // Wadah baru tampil atau berubah ukuran (tab dibuka, panel samping ditutup).
    var ukuran = '';
    if (window.ResizeObserver) new ResizeObserver(function () {
      var u = isi.offsetParent ? isi.clientWidth + 'x' + (isi.clientHeight + (bar.hidden ? 0 : bar.offsetHeight)) : '';
      if (u === ukuran) return; if (!ukuran) H.i = 0; ukuran = u;
      cancelAnimationFrame(tunda); tunda = requestAnimationFrame(H.susun);
    }).observe(isi);
    isi.addEventListener('focusin', function (e) { var p = H.cari(e.target); if (p >= 0 && p !== H.i) { H.i = p; H.tampil(); } });
    semuaHal.push(H);
    H.susun();
    return H;
  }
  /* Grafik digambar menurut lebar wadahnya; yang tadinya tersembunyi perlu
     digambar ulang saat halamannya tampil. */
  var gambarUlang = false;
  function grafikUlang() { if (gambarUlang) return; gambarUlang = true; requestAnimationFrame(function () { window.dispatchEvent(new Event('resize')); gambarUlang = false; }); }
  var lebar = 0, tinggi = 0, tundaUkur = 0;
  window.addEventListener('resize', function () {
    if (window.innerWidth === lebar && window.innerHeight === tinggi) return;
    lebar = window.innerWidth; tinggi = window.innerHeight;
    clearTimeout(tundaUkur);
    tundaUkur = setTimeout(function () {
      // Papan ketik HP mengubah tinggi saja: jangan menyusun ulang isian.
      ukurLayar();
      $$('.lt-tumpuk').forEach(function (e) { e.classList.remove('lt-tumpuk'); });
      semuaHal.forEach(function (H) { H.susun(); });
    }, 120);
  });
  // scrollIntoView ke bagian yang ada di halaman lain → pindah halaman.
  var asli = Element.prototype.scrollIntoView;
  Element.prototype.scrollIntoView = function (o) {
    for (var k = 0; k < semuaHal.length; k++) { var H = semuaHal[k]; if (H.isi.contains(this)) { H.susun(); var p = H.cari(this); if (p >= 0 && p !== H.i) { H.i = p; H.tampil(); } if (lega()) return; } }
    return asli.call(this, o);
  };
  function kolom(wadah) {
    wadah.classList.add('lt-kolom');
    [].slice.call(wadah.children).forEach(function (k) {
      var bungkus = buat('div', 'lt-kol'); wadah.insertBefore(bungkus, k); bungkus.appendChild(k); halaman(k, { siap: ringkasKet });
    });
  }

  /* Uraian di bawah judul diganti tombol "i" yang membuka pop-up. */
  function ringkasKet(isi) {
    $$('p.ket, p.lead, .ph p:not(.eyebrow)', isi).forEach(function (p) {
      if (p.dataset.lt || p.id || p.closest('.hero,.isi') || p.textContent.trim().length < 60) return;
      var j = p.previousElementSibling;
      if (j && !KEPALA.test(j.tagName)) j = $('h2,h3', j) || null;
      if (!j) return;
      p.dataset.lt = '1'; p.classList.add('lt-ket');
      if ($('.lt-i', j)) return;
      var b = buat('button', 'lt-i'); b.textContent = 'i'; b.setAttribute('aria-label', 'Keterangan: ' + j.textContent.trim());
      b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); ketBuka(j.firstChild && j.firstChild.textContent.trim() || 'Keterangan', p.innerHTML); });
      j.appendChild(b);
    });
  }

  function aplikasiTab() { // aliran-daya, bess-jaringan, dispatch-unit, lcoh-hidrogen, prakiraan-beban, pv-bess
    akar.classList.add('lt-app');
    // Pindah tab selalu mulai dari halaman pertama.
    document.addEventListener('click', function (e) { if (e.target.closest('[data-buka]')) semuaHal.forEach(function (H) { H.i = 0; H.ulang(); }); });
    // Kartu yang menyusul di bawah dua kolom masuk ke kolom hasil.
    $$('.atas').forEach(function (a) {
      var k = a.lastElementChild; while (a.nextElementSibling) k.appendChild(a.nextElementSibling);
    });
    $$('.kerja, .atas').forEach(function (a) { kolom(a); var s = a.closest('section[data-view]'); if (s) s.classList.add('lt-dua-kolom'); });
    $$('section[data-view]').forEach(function (s) { if (!s.closest('.lt-kolom') && !$('.lt-kolom', s)) halaman(s, { siap: ringkasKet }); });
  }
  function aplikasiLangkah() { // audit-gedung, manajer-energi, mrv-gedung
    akar.classList.add('lt-app', 'lt-langkah');
    var panel = $('#panel');
    $$('.tools .tbtn').forEach(function (b) { b.setAttribute('aria-label', b.textContent.trim()); });
    var beri = function () { $$('#stepList .st').forEach(function (b) { b.title = ($('.lbl', b) || b).textContent.trim(); }); };
    new MutationObserver(beri).observe($('#stepList'), { childList: true }); beri();
    var aktif = '';
    var H = halaman(panel, {
      siap: function (p) {
        ringkasKet(p);
        var a = $('#stepList .st[aria-current]'), id = a ? a.dataset.step : ''; if (id !== aktif) { aktif = id; if (H) H.i = 0; }
      },
      luar: function (arah) { return $(arah > 0 ? '.navbar .btn.dark' : '.navbar .btn:not(.dark)', panel); }
    });
  }
  function bengkel() {
    var app = $('#app'), H = null;
    var susun = function () {
      var isi = $('.hal > .isi', app); if (!isi || isi.classList.contains('lt-hal')) return;
      semuaHal = []; H = halaman(isi);
    };
    new MutationObserver(susun).observe(app, { childList: true }); susun();
  }

  function mulai() {
    akar.classList.add('lt-siap');
    try {
      if ($('#guideSteps') && $('#modList') && !$('#hubView')) volta();
      else if ($('#cbBoard')) capbank();
      else if ($('#picker') && $('#board')) wlab();
      else if ($('#stage') && $('#expTitle')) vlab();
      else if ($('#simMount')) electrasim();
      else if ($('#stepList') && $('#panel')) aplikasiLangkah();
      else if ($('.nav [data-buka]')) aplikasiTab();
      else if ($('#app') && $('header.atas')) bengkel();
    } catch (e) { akar.classList.remove('lt', 'lt-lega'); if (window.console) console.error('lab-tanam', e); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mulai); else mulai();
})();
