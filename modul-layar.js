/* Halaman modul dalam satu layar.
 *
 *   1. Kuis        : satu soal per layar, pindah lewat nomor atau tombol.
 *   2. Materi      : deretan bab + mind map (atau slide / acuan) tanpa gulir.
 *   3. Pembaca bab : isi bab dibagi menjadi halaman yang pas selayar.
 *
 * Tata letaknya di modul-desain.css bagian 13. Di layar lebar halaman setinggi
 * layar; di HP susunan bertumpuk tetap, hanya soal kuis yang tampil satu-satu.
 */
(function () {
  'use strict';

  var LEBAR = '(min-width: 901px) and (min-height: 560px)';
  function layarPenuh() { return window.matchMedia(LEBAR).matches; }
  function el(id) { return document.getElementById(id); }
  function semua(sel, akar) { return Array.prototype.slice.call((akar || document).querySelectorAll(sel)); }

  // ── 1. Kuis: satu soal per layar ──────────────────────────────────────
  var kini = 0;
  function soal() { return semua('#quiz-list > .quiz-item'); }
  function terjawab(s) { return s.classList.contains('answered'); }
  function keadaan(s) { return !terjawab(s) ? '' : s.querySelector('.quiz-option.wrong') ? 'salah' : 'benar'; }

  // Huruf dan jarak dirapatkan bertahap sampai soal muat; kalau masih lebih
  // panjang dari layar, barulah daftar soal boleh digulir di dalam kartunya.
  function paskan() {
    var list = el('quiz-list'), s = soal()[kini];
    if (!list || !s) return;
    // HP: gambarnya mengecil (tidak pernah dilepas) supaya kepala kuis, soal, dan tombolnya
    // muat selayar; soal yang teksnya memang panjang tetap digulir.
    // Setelah dijawab ukurannya dibiarkan, supaya pilihan tidak bergeser di bawah jari.
    if (!layarPenuh()) {
      if (terjawab(s) || !list.offsetHeight) return;
      var atas = document.querySelector('.quiz-header'), bawah = el('quiz-langkah');
      s.removeAttribute('data-rapat'); s.removeAttribute('data-gbr');
      for (var h = 1; h <= 2 && atas && bawah && bawah.getBoundingClientRect().bottom - atas.getBoundingClientRect().top > innerHeight; h++) s.setAttribute('data-gbr', h);
      return;
    }
    s.removeAttribute('data-rapat'); s.removeAttribute('data-gbr');
    if (!list.clientHeight) return;
    var lebih = function () { return list.scrollHeight > list.clientHeight + 1; };
    // Gambar soal (quiz-hidup.js) mengecil lebih dulu, baru hurufnya; gambarnya
    // baru dilepas bila teksnya jadi terlalu kecil.
    for (var g = 1; g <= 2 && lebih(); g++) s.setAttribute('data-gbr', g);
    for (var k = 1; k <= 2 && lebih(); k++) s.setAttribute('data-rapat', k);
    if (lebih()) { s.setAttribute('data-gbr', 3); s.removeAttribute('data-rapat'); }
    for (var r = 1; r <= 4 && lebih(); r++) s.setAttribute('data-rapat', r);
  }

  function segarkan() {
    var d = soal(), n = d.length, nomor = el('quiz-nomor'), seb = el('quiz-sebelum'), ses = el('quiz-sesudah'), pos = el('quiz-posisi');
    // Jawaban cicilan diputar ulang sebelum esaSoalPasang(): nomornya masih milik modul sebelumnya.
    if (!n || !nomor || nomor.children.length !== n) return;
    semua('button', nomor).forEach(function (b, i) {
      var k = keadaan(d[i]);
      b.className = (k ? 'is-' + k : '') + (i === kini ? ' is-kini' : '');
      b.setAttribute('aria-label', 'Soal ' + (i + 1) + (k ? ', jawaban ' + k : ', belum dijawab'));
      if (i === kini) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    });
    if (pos) pos.textContent = 'Soal ' + (kini + 1) + ' dari ' + n;
    if (seb) seb.disabled = kini === 0;
    if (!ses) return;
    var t = tujuanAkhir(d);
    ses.textContent = kini < n - 1 ? 'Berikutnya ›' : t.teks;
    ses.classList.toggle('esa-denyut', terjawab(d[kini]));
  }

  // Di soal terakhir tombolnya menuju langkah yang masuk akal berikutnya.
  function tujuanAkhir(d) {
    var kosong = d.findIndex(function (s) { return !terjawab(s); });
    if (kosong >= 0 && kosong !== kini) return { teks: 'Ke soal ' + (kosong + 1) + ' yang belum dijawab', ke: function () { keSoal(kosong, true); } };
    if (kosong === kini) return { teks: 'Pilih jawabanmu dulu', ke: function () {} };
    var benar = d.filter(function (s) { return keadaan(s) === 'benar'; }).length;
    if (Math.round(benar / d.length * 100) < 70) return { teks: 'Ulangi kuis', ke: function () { if (window.esaKuisMulaiUlang) window.esaKuisMulaiUlang(); } };
    var lanjut = el('modul-nav-next');
    if (lanjut && !lanjut.disabled) return { teks: 'Modul berikutnya ›', ke: function () { lanjut.click(); } };
    return { teks: 'Kembali ke daftar modul', ke: function () { var b = el('modul-back-btn'); if (b) b.click(); } };
  }

  function keSoal(i, olehPeserta) {
    var d = soal();
    if (!d.length) return;
    kini = Math.max(0, Math.min(d.length - 1, i));
    d.forEach(function (s, j) { s.classList.toggle('kini', j === kini); });
    // Kuis bertahap: label tahap ikut soal yang sedang tampil.
    var tahap = null;
    for (var e = d[kini].previousElementSibling; e && !tahap; e = e.previousElementSibling) if (e.classList.contains('quiz-tahap')) tahap = e;
    semua('#quiz-list > .quiz-tahap').forEach(function (t) { t.classList.toggle('kini', t === tahap); });
    segarkan();
    paskan();
    var list = el('quiz-list');
    if (list) list.scrollTop = 0;
    if (!olehPeserta) return;
    d[kini].setAttribute('tabindex', '-1');
    d[kini].focus({ preventScroll: true });
    if (!layarPenuh()) el('panel-quiz').scrollIntoView({ block: 'start' });
  }

  window.esaSoalPaskan = paskan;
  window.esaSoalKe = function (i) { keSoal(i, false); };
  window.esaSoalGeser = function (arah) {
    var d = soal();
    if (arah > 0 && kini >= d.length - 1) { tujuanAkhir(d).ke(); return; }
    keSoal(kini + arah, true);
  };
  window.esaSoalTandai = function (i) {
    // Begitu dijawab, pembahasan menggantikan petunjuk yang sedang terbuka.
    var petunjuk = el('quiz-hint-' + i);
    if (petunjuk && !petunjuk.hidden && layarPenuh() && window.esaToggleHint) window.esaToggleHint(i);
    segarkan();
    if (i === kini) paskan();
  };
  // Dipanggil renderQuiz() setelah jawaban cicilan diputar ulang.
  window.esaSoalPasang = function () {
    var d = soal(), nomor = el('quiz-nomor');
    if (!nomor) return;
    nomor.innerHTML = d.map(function (_, i) { return '<button type="button">' + (i + 1) + '</button>'; }).join('');
    semua('button', nomor).forEach(function (b, i) { b.onclick = function () { keSoal(i, true); }; });
    var mulai = d.findIndex(function (s) { return !terjawab(s); });
    keSoal(mulai < 0 ? 0 : mulai, false);
  };

  // ── 2. Materi: bab di atas, lalu PPT; mind map tampil pertama hanya bila modul tidak punya PPT ──
  function amankan(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  window.esaSusunMateri = function (code) {
    var blok = el('esa-materi-block'), wrap = el('slides-wrap');
    var L = window.MATERI_S6 && window.MATERI_S6[code];
    if (!blok || !wrap || !L || !L.map || !window.esaMindmap || blok.querySelector('.esa-lihat')) return;
    var tiles = blok.querySelector('.esa-tiles');
    if (!tiles) return;
    var ppt = wrap.querySelector(':scope > iframe'), tautan = wrap.querySelector(':scope > .embed-actions a[href]:not([data-unduh])'), unduh = ppt && wrap.querySelector(':scope > .embed-actions [data-unduh]');
    var pilihan = (ppt ? [['slide', 'PPT materi']] : []).concat([['peta', 'Mind map']]);
    if (el('esa-m-acuan')) pilihan.push(['acuan', 'Standar & regulasi']);
    var detail = (L.visual && L.visual.detail) || [];
    tiles.insertAdjacentHTML('afterend',
      '<section class="esa-lihat" aria-label="PPT dan mind map modul"><div class="esa-lihat-bar">' +
      (pilihan.length > 1 ? '<div class="esa-lihat-tab" role="group" aria-label="Tampilan">' + pilihan.map(function (x) { return '<button type="button" data-lihat="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>' : '<b>Mind map</b>') +
      '<span class="esa-lihat-saran">' + (detail.length ? 'Klik sebuah cabang untuk membaca penjelasannya' : '') + '</span>' +
      (unduh ? unduh.outerHTML.replace('embed-btn', 'esa-materi-mini esa-lihat-tautan') : '') +
      (tautan ? '<a class="esa-materi-mini esa-lihat-tautan" target="_blank" rel="noopener" href="' + amankan(tautan.getAttribute('href')) + '">Buka di tab baru</a>' : '') +
      '<button type="button" class="esa-materi-mini" data-penuh>Layar penuh</button></div>' +
      '<div class="esa-lihat-isi">' + window.esaMindmap(L.map) + '<div class="esa-lihat-ket" role="status" hidden></div></div></section>');
    var lihat = blok.querySelector('.esa-lihat'), ket = lihat.querySelector('.esa-lihat-ket'), peta = lihat.querySelector('.esa-mindwrap');
    peta.classList.add('esa-in');
    var tampil = function (apa) {
      wrap.setAttribute('data-lihat', apa);
      semua('[data-lihat]', lihat).forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lihat === apa)); });
    };
    tampil(ppt ? 'slide' : 'peta');
    lihat.addEventListener('click', function (e) {
      var t = e.target.closest('button[data-lihat]'), g = e.target.closest('.mm-b');
      if (t) { tampil(t.dataset.lihat); return; }
      if (e.target.closest('[data-penuh]')) {
        var isi = wrap.getAttribute('data-lihat') === 'slide' ? wrap.querySelector(':scope > iframe') : peta;
        if (isi && isi.requestFullscreen) isi.requestFullscreen().catch(function () {});
        return;
      }
      if (g) jelaskan(g); else if (e.target.closest('[data-tutup]') || !e.target.closest('.esa-lihat-ket')) tutup();
    });
    lihat.addEventListener('keydown', function (e) {
      var g = e.target.closest && e.target.closest('.mm-b');
      if (g && (e.key === 'Enter' || e.key === ' ')) jelaskan(g);
      if (e.key === 'Escape') tutup();
    });
    function tutup() { ket.hidden = true; semua('.mm-b.pilih', lihat).forEach(function (x) { x.classList.remove('pilih'); }); }
    function jelaskan(g) {
      var i = +g.getAttribute('data-b'), b = L.map.b[i];
      if (!b) return;
      ket.innerHTML = '<button type="button" data-tutup aria-label="Tutup penjelasan">×</button><b>' + amankan(b.t) + '</b><p>' + amankan(detail[i] || (b.l || []).join(' · ')) + '</p>';
      ket.hidden = false;
    }
  };

  // ── 3. Pembaca bab: halaman selayar ───────────────────────────────────
  var baca = null, mulaiAkhir = false;
  var JUDUL = 'h4,h5,summary,.esa-materi-bar,.esa-pd-judul,.esa-grup';

  var TETAP = 'thead,.esa-step-no';

  function lepas() {
    if (!baca) return;
    baca.isi.classList.remove('esa-hal');
    baca.isi.style.zoom = '';
    semua('.hal-sembunyi', baca.panel).forEach(function (x) { x.classList.remove('hal-sembunyi'); });
    if (baca.titik) baca.titik.textContent = '';
    baca.hal = [];
  }

  // Potongan terkecil yang tidak perlu dibelah: blok yang lebih tinggi dari
  // satu halaman dibuka menjadi anak-anaknya.
  function pecah(e, batas) {
    if (!e.offsetHeight) return [];
    var anak = Array.prototype.filter.call(e.children, function (c) { return c.offsetHeight || c.getBoundingClientRect().height; });
    if (e.offsetHeight > batas && anak.length === 1 && anak[0].offsetHeight > batas * 0.7) return pecah(anak[0], batas);
    if (e.offsetHeight <= batas || anak.length < 2 || /^(FIGURE|P|TR|svg)$/i.test(e.tagName)) return [e];
    // Kepala tabel dan nomor langkah tidak ikut dibagi: terulang di setiap
    // halaman, dan kolomnya tetap ada.
    return anak.reduce(function (h, c) { return c.matches(TETAP) ? h : h.concat(c.offsetHeight === undefined ? [c] : pecah(c, batas)); }, []);
  }

  function bagi(tuju) {
    if (!baca) return;
    var pegang = tuju || (baca.hal.length ? baca.hal[baca.i][0] : null);
    lepas();
    var tempat = baca.tempat, isi = baca.isi;
    if (!layarPenuh() || !tempat.clientHeight) { bilah(); return; }
    isi.classList.add('esa-hal');
    var gaya = getComputedStyle(tempat);
    var batas = tempat.clientHeight - parseFloat(gaya.paddingTop) - parseFloat(gaya.paddingBottom) - (baca.panel.offsetHeight - isi.offsetHeight);
    var ruang = batas - parseFloat(getComputedStyle(isi).paddingTop) - parseFloat(getComputedStyle(isi).paddingBottom);
    isi.style.setProperty('--ruang', Math.floor(ruang) + 'px');
    var unit = Array.prototype.reduce.call(isi.children, function (h, c) { return h.concat(pecah(c, ruang)); }, []);
    var hal = [], isiHal = [];
    unit.forEach(function (u) { u.classList.add('hal-sembunyi'); });
    unit.forEach(function (u) {
      isiHal.push(u); u.classList.remove('hal-sembunyi'); kosongkan(isi);
      if (isi.offsetHeight <= batas - 1 || isiHal.length < 2) return;
      // Tidak muat: halaman ditutup; judul di ujung halaman ikut pindah.
      var pindah = [isiHal.pop()];
      while (isiHal.length > 1 && isiHal[isiHal.length - 1].matches(JUDUL)) pindah.unshift(isiHal.pop());
      hal.push(isiHal);
      isiHal.forEach(function (x) { x.classList.add('hal-sembunyi'); });
      isiHal = pindah;
      kosongkan(isi);
    });
    if (isiHal.length) hal.push(isiHal);
    baca.unit = unit; baca.hal = hal; baca.batas = batas;
    var i = pegang ? hal.findIndex(function (h) { return h.some(function (x) { return x === pegang || x.contains(pegang) || pegang.contains(x); }); }) : mulaiAkhir ? hal.length - 1 : 0;
    mulaiAkhir = false;
    halaman(Math.max(0, i));
  }

  // Pembungkus yang semua isinya sedang tersembunyi ikut disembunyikan.
  function kosongkan(isi) {
    semua('.hal-wadah', isi).forEach(function (w) { w.classList.remove('hal-wadah', 'hal-sembunyi'); });
    semua('.hal-sembunyi', isi).forEach(function (u) {
      for (var p = u.parentElement; p && p !== isi; p = p.parentElement) {
        var ada = Array.prototype.some.call(p.children, function (c) { return !c.matches(TETAP) && !c.classList.contains('hal-sembunyi'); });
        if (ada) break;
        p.classList.add('hal-wadah', 'hal-sembunyi');
      }
    });
  }

  function halaman(i) {
    baca.i = i;
    var tampak = baca.hal[i] || [];
    baca.unit.forEach(function (u) { u.classList.toggle('hal-sembunyi', tampak.indexOf(u) < 0); });
    kosongkan(baca.isi);
    // Blok utuh yang sedikit lebih tinggi dari layar dikecilkan seperlunya.
    baca.isi.style.zoom = '';
    var lebih = baca.isi.offsetHeight / baca.batas;
    if (lebih > 1) baca.isi.style.zoom = Math.max(0.78, 0.985 / lebih).toFixed(3);
    baca.tempat.scrollTop = 0;
    bilah();
  }

  function bilah() {
    var n = baca.hal.length, i = baca.i, seb = baca.dlg.querySelector('.esa-pop-nav.sebelum'), ses = baca.dlg.querySelector('.esa-pop-nav.sesudah');
    [[seb, i > 0, '‹ Sebelumnya', 'Halaman ' + i + ' dari ' + n], [ses, i < n - 1, 'Lanjut ›', 'Halaman ' + (i + 2) + ' dari ' + n]].forEach(function (x, k) {
      var b = x[0], a = baca.asal[k];
      if (!b) return;
      b.disabled = x[1] ? false : a.mati;
      b.querySelector('span').textContent = x[1] ? x[2] : a.teks;
      b.querySelector('small').textContent = x[1] ? x[3] : a.kecil;
    });
    if (baca.titik) baca.titik.innerHTML = n > 1 ? '<span>Halaman ' + (i + 1) + ' dari ' + n + '</span>' + baca.hal.map(function (_, j) { return '<i' + (j === i ? ' class="kini"' : '') + '></i>'; }).join('') : '';
  }

  // Dipanggil perender materi setiap kali sebuah bab dibuka.
  window.esaBacaSiap = function (dlg, panel) {
    lepas();
    var isi = panel.querySelector('.esa-pop-isi'), tempat = dlg.querySelector('.esa-pop-tempat'), kaki = dlg.querySelector('.esa-pop-kaki');
    if (!isi || !tempat || !kaki) { baca = null; return; }
    var titik = kaki.querySelector('.esa-hal-titik');
    if (!titik) {
      titik = document.createElement('div');
      titik.className = 'esa-hal-titik';
      titik.setAttribute('aria-live', 'polite');
      kaki.insertBefore(titik, kaki.querySelector('.sesudah'));
    }
    var asal = ['.sebelum', '.sesudah'].map(function (s, k) {
      var b = kaki.querySelector(s);
      return { mati: b.disabled, teks: k ? 'Bab berikutnya ›' : '‹ Bab sebelumnya', kecil: b.querySelector('small').textContent };
    });
    baca = { dlg: dlg, panel: panel, isi: isi, tempat: tempat, titik: titik, asal: asal, hal: [], unit: [], i: 0 };
    if (!panel.hasAttribute('data-hal')) {
      panel.setAttribute('data-hal', '');
      // "Pelajari lebih dalam" menambah isi: halamannya dihitung ulang.
      panel.addEventListener('toggle', function (e) { if (baca && baca.panel === panel) bagi(e.target); }, true);
      // Jawaban yang dibuka ikut dibagi; halaman berpindah ke jawabannya.
      panel.addEventListener('click', function (e) {
        var b = e.target.closest('.esa-buka-jawab'), jawab = b && b.nextElementSibling;
        if (jawab && baca && baca.panel === panel && baca.hal.length) bagi(jawab.hidden ? b : jawab);
      });
    }
    amatiUkuran(tempat);
    bagi();
  };
  window.esaBacaGeser = function (arah) {
    if (baca && baca.dlg.open && baca.hal.length) {
      var i = baca.i + arah;
      if (i >= 0 && i < baca.hal.length) { halaman(i); return true; }
      mulaiAkhir = arah < 0 && !baca.asal[0].mati;
    }
    return false;
  };
  window.esaBacaKe = function (tuju) {
    if (!baca || !baca.hal.length || !baca.panel.contains(tuju)) return;
    var i = baca.hal.findIndex(function (h) { return h.some(function (x) { return x === tuju || x.contains(tuju) || tuju.contains(x); }); });
    if (i >= 0) halaman(i);
  };

  // ── Ukuran berubah: soal dan halaman dipaskan ulang ───────────────────
  var ro = window.ResizeObserver ? new ResizeObserver(function (d) {
    requestAnimationFrame(function () {
      if (d.some(function (x) { return x.target.id === 'panel-quiz'; })) paskan();
      if (baca && baca.dlg.open && d.some(function (x) { return x.target === baca.tempat; })) {
        var uk = baca.tempat.clientWidth + 'x' + baca.tempat.clientHeight;
        if (baca.uk && baca.uk !== uk) bagi();
        baca.uk = uk;
      }
    });
  }) : null;
  function amatiUkuran(e) { if (ro) ro.observe(e); }

  function pasang() {
    var panel = el('panel-quiz');
    if (!panel) return;
    amatiUkuran(panel);
    // Petunjuk dan tautan materi menambah tinggi soal.
    panel.addEventListener('click', function () { requestAnimationFrame(paskan); });
    // Panah kiri/kanan berpindah soal selama tab Quiz terbuka.
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || !document.querySelector('#view-modul.active #panel-quiz.active')) return;
      if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || document.querySelector('dialog[open], .esa-modal-overlay.active')) return;
      if (e.key === 'ArrowRight' && kini >= soal().length - 1) return;
      e.preventDefault();
      window.esaSoalGeser(e.key === 'ArrowRight' ? 1 : -1);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pasang); else pasang();
})();
