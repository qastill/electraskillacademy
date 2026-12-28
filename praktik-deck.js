/* Halaman Praktik satu layar, berjenjang.
 *
 * academy-labs.js merakit kartu lab per tingkat (Dasar → Menengah → Lanjut).
 * Berkas ini menatanya menjadi urutan slide yang mengisi tinggi layar:
 *
 *   1 Dasar → Uji → 2 Menengah → Uji → 3 Lanjut → Uji
 *
 *   - ukuran dan jumlah kolom kartu dihitung dari sisa layar, jadi halaman
 *     tidak perlu digulir; tingkat yang kartunya terlalu banyak dipecah dua;
 *   - "Uji tingkat" mengambil 2 soal dari tiap lab di tingkat itu
 *     (data/lab-panduan.js untuk lab berpanduan, data/lab-uji.js untuk lainnya).
 *     Lulus bila 70% benar. Hasilnya tersimpan di localStorage
 *     'esa_uji_praktik' dan tidak menjadi syarat sertifikat.
 *
 * Baris tombolnya memakai kelas .esa-deck yang sama dengan daftar modul Teori,
 * jadi panah kiri/kanan di keyboard juga sama.
 */
(function () {
  'use strict';

  var LULUS = 70, MAKS_SOAL = 10, KEY = 'esa_uji_praktik';
  var POSISI = {}; // kunci -> { tingkat, uji }

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function baca() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function simpan(k, v) { var a = baca(); if (!a[k] || v.nilai >= a[k].nilai) a[k] = v; try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} }
  function acak(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  // ── Tata letak ──────────────────────────────────────────────────
  // Luas gambar yang benar-benar terlihat: gambar aslinya 16:10, jadi kotak
  // yang terlalu pipih atau terlalu sempit memotong isinya.
  function luas(w, h) { var r = w / h / 1.6; return w * h * Math.min(r, 1 / r); }

  function tata(n, W, H) {
    var hp = W < 600, gap = hp ? 10 : 14, best = null;
    for (var kol = 1; kol <= Math.min(n, 5); kol++) {
      var baris = Math.ceil(n / kol);
      var w = (W - gap * (kol - 1)) / kol, h = (H - gap * (baris - 1)) / baris;
      var isi = Math.sqrt(n / (kol * baris));
      // Kartu tegak: gambar di atas, teks di bawah.
      var dasar = 104, ht = Math.min(h, w * 0.68 + 165), g = Math.min(ht - dasar, w * 0.68);
      if (ht - g - dasar < 38 && ht - dasar - 38 >= w * 0.5) g = ht - dasar - 38; // muat dua baris keterangan
      if (w >= 210 && g >= 90 && g >= w * 0.4) {
        var a = luas(w, g) * isi;
        if (!best || a > best.a) best = { a: a, kol: kol, baris: baris, h: ht, bentuk: 'tegak', gambar: g, desc: Math.max(0, Math.floor((ht - g - dasar) / 19)), gap: gap };
      }
      // Kartu datar: gambar di kiri, teks di kanan.
      if (w >= 300 && h >= (hp ? 84 : 140)) {
        var hd = Math.min(h, hp ? 132 : w * 0.45), lg = Math.min(hd * 1.6, w * (hp ? 0.4 : 0.56));
        var b = luas(lg, hd) * isi;
        if (!best || b > best.a) best = { a: b, kol: kol, baris: baris, h: hd, bentuk: 'datar', gambar: lg, desc: Math.max(0, Math.floor((hd - 104) / 19)), gap: gap };
      }
    }
    return best;
  }

  // Pakai halaman sesedikit mungkin; kartu dibagi rata antar halaman.
  function bagi(n, W, H) {
    for (var hal = 1; hal <= n; hal++) {
      var per = Math.ceil(n / hal), t = tata(per, W, H);
      if (t) return { hal: hal, per: per, tata: t };
    }
    return { hal: n, per: 1, tata: { kol: 1, baris: 1, h: H, bentuk: 'tegak', gambar: Math.max(90, H - 104), desc: 0, gap: 10 } };
  }
  window.esaPraktikTata = bagi; // dipakai tes

  // ── Soal ────────────────────────────────────────────────────────
  function muatBerkas(src) {
    return new Promise(function (ok, gagal) {
      var s = document.createElement('script');
      s.src = src; s.onload = ok; s.onerror = gagal;
      document.head.appendChild(s);
    });
  }
  function muatSoal() {
    var p = [];
    if (typeof window.esaLabPanduan !== 'function') p.push(muatBerkas('/data/lab-panduan.js?v=7'));
    if (!window.LAB_UJI) p.push(muatBerkas('/data/lab-uji.js?v=1'));
    return Promise.all(p);
  }
  function soalLab(id) {
    var p = typeof window.esaLabPanduan === 'function' ? window.esaLabPanduan(id) : null;
    if (p && p.uji) return p.uji.map(function (u) { return { q: u.q, benar: u.o[u.j], pilihan: u.o }; });
    return ((window.LAB_UJI || {})[id] || []).map(function (u) { return { q: u[0], benar: u[1], pilihan: u.slice(1) }; });
  }
  window.esaPraktikSoalLab = soalLab; // dipakai tes
  function rakitSoal(labs) {
    var lihat = {}, putaran = [[], []];
    labs.forEach(function (l) {
      acak(soalLab(l.id)).forEach(function (s, i) {
        if (lihat[s.q]) return;
        lihat[s.q] = 1;
        putaran[Math.min(i, 1)].push({ q: s.q, benar: s.benar, pilihan: acak(s.pilihan), lab: l });
      });
    });
    return acak(acak(putaran[0]).concat(acak(putaran[1])).slice(0, MAKS_SOAL));
  }
  window.esaPraktikMuatSoal = muatSoal;

  // ── Deck ────────────────────────────────────────────────────────
  window.esaPraktikDeck = function (sek, kunci) {
    if (!sek || sek.dataset.deck === '1') return;
    var tingkat = Array.prototype.map.call(sek.querySelectorAll('.prak-tingkat'), function (el) {
      var kartu = Array.prototype.slice.call(el.querySelectorAll('.prak-card'));
      return {
        el: el, nama: el.dataset.tingkat, kartu: kartu, kunci: kunci + ':' + el.dataset.tingkat, uji: null,
        labs: kartu.map(function (k) { return { id: k.dataset.lab, nama: (k.querySelector('.prak-name') || {}).textContent || '', kartu: k }; })
      };
    });
    if (!tingkat.length) return;
    sek.dataset.deck = '1';
    sek.classList.add('esa-deck', 'prak-deck');

    var bar = document.createElement('div');
    bar.className = 'esa-deck-bar prak-bar';
    bar.innerHTML = '<button type="button" class="esa-deck-prev" aria-label="Slide sebelumnya">‹</button>'
      + '<div class="esa-deck-chips" role="tablist" aria-label="Pilih tingkat"></div>'
      + '<button type="button" class="esa-deck-next"><span class="esa-deck-next-teks">Berikutnya</span> ›</button>';
    var panggung = document.createElement('div');
    panggung.className = 'prak-panggung';
    var chips = bar.querySelector('.esa-deck-chips'), prev = bar.querySelector('.esa-deck-prev'), next = bar.querySelector('.esa-deck-next'), nextTeks = bar.querySelector('.esa-deck-next-teks');
    var hitung = sek.querySelector('.prak-count');
    if (hitung) bar.insertBefore(hitung, next);
    sek.insertBefore(bar, sek.querySelector('.prak-tingkat'));
    sek.insertBefore(panggung, bar.nextSibling);

    tingkat.forEach(function (t, i) {
      panggung.appendChild(t.el);
      t.ujiEl = document.createElement('div');
      t.ujiEl.className = 'prak-uji';
      t.ujiEl.setAttribute('role', 'tabpanel');
      t.ujiEl.setAttribute('aria-label', 'Uji tingkat ' + t.nama);
      t.el.setAttribute('role', 'tabpanel');
      t.el.setAttribute('aria-label', 'Tingkat ' + t.nama);
      panggung.appendChild(t.ujiEl);
      ['lab', 'uji'].forEach(function (j) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'esa-deck-chip prak-chip prak-chip-' + j;
        b.setAttribute('role', 'tab');
        b.dataset.t = i; b.dataset.j = j;
        b.innerHTML = j === 'lab' ? '<span class="prak-chip-no">' + (i + 1) + '</span>' + esc(t.nama) + '<small>' + t.kartu.length + ' lab</small>' : 'Uji';
        if (j === 'uji') b.title = 'Uji tingkat ' + t.nama;
        chips.appendChild(b);
        t[j === 'lab' ? 'chip' : 'chipUji'] = b;
      });
    });

    var slides = [], kini = 0, W = 0, H = 0;

    function ukuran() {
      var kotak = panggung.getBoundingClientRect(), hp = window.innerWidth < 700;
      var catatan = sek.querySelector('.prak-catatan');
      var bawah = hp ? Math.max(76, catatan ? catatan.offsetHeight + 12 : 0) : (catatan ? catatan.offsetHeight + 20 : 16); // di HP sisakan ruang tombol melayang
      // Kaki situs mulai di bawah layar, jadi yang terlihat hanya isi tingkat ini.
      sek.style.minHeight = Math.max(0, window.innerHeight - (sek.getBoundingClientRect().top + window.scrollY)) + 'px';
      W = panggung.clientWidth;
      H = Math.max(hp ? 270 : 230, window.innerHeight - (kotak.top + window.scrollY) - bawah);
    }
    function susun() {
      ukuran();
      slides = [];
      tingkat.forEach(function (t, i) {
        var b = bagi(t.kartu.length, W, H);
        t.bagi = b;
        for (var h = 0; h < b.hal; h++) slides.push({ t: i, j: 'lab', hal: h });
        slides.push({ t: i, j: 'uji' });
      });
    }
    function status() {
      var semua = baca();
      tingkat.forEach(function (t) {
        var s = semua[t.kunci], ok = !!(s && s.lulus);
        t.chipUji.classList.toggle('lulus', ok);
        t.chipUji.title = 'Uji tingkat ' + t.nama + (s ? ' · nilai ' + s.nilai : '');
        t.chip.classList.toggle('lulus', t.kartu.every(function (k) { return k.querySelector('.prak-done'); }));
      });
    }
    function sebut(s) {
      if (!s) return 'Selesai';
      var t = tingkat[s.t];
      return s.j === 'uji' ? 'Uji ' + t.nama : s.hal ? t.nama + ' ' + (s.hal + 1) : t.nama;
    }
    function tampil(n) {
      kini = Math.max(0, Math.min(slides.length - 1, n));
      var s = slides[kini], t = tingkat[s.t], T = t.bagi.tata;
      sek.dataset.kini = s.j;
      POSISI[kunci] = { t: s.t, j: s.j, hal: s.hal || 0 };
      tingkat.forEach(function (x, i) {
        x.el.hidden = !(i === s.t && s.j === 'lab');
        x.ujiEl.hidden = !(i === s.t && s.j === 'uji');
        x.chip.classList.toggle('aktif', i === s.t && s.j === 'lab');
        x.chipUji.classList.toggle('aktif', i === s.t && s.j === 'uji');
        x.chip.setAttribute('aria-selected', String(i === s.t && s.j === 'lab'));
        x.chipUji.setAttribute('aria-selected', String(i === s.t && s.j === 'uji'));
      });
      if (s.j === 'lab') {
        t.kartu.forEach(function (k, i) { k.hidden = Math.floor(i / t.bagi.per) !== s.hal; });
        t.el.dataset.bentuk = T.bentuk;
        t.el.dataset.n = t.kartu.length;
        t.el.dataset.desc = T.desc > 0 ? '1' : '0';
        t.el.style.setProperty('--kol', T.kol);
        t.el.style.setProperty('--h', Math.floor(T.h) + 'px');
        t.el.style.setProperty('--gambar', Math.floor(T.gambar) + 'px');
        t.el.style.setProperty('--baris', Math.min(5, T.desc) || 1);
        t.el.style.setProperty('--gap', T.gap + 'px');
      } else {
        t.ujiEl.style.setProperty('--h', Math.floor(Math.min(H, 560)) + 'px');
        if (!t.uji) ujiAwal(t);
      }
      prev.disabled = kini === 0;
      next.disabled = kini === slides.length - 1;
      nextTeks.textContent = sebut(slides[kini + 1]);
      var c = s.j === 'uji' ? t.chipUji : t.chip;
      if (chips.scrollWidth > chips.clientWidth) chips.scrollLeft = c.offsetLeft - chips.offsetLeft - chips.clientWidth / 2 + c.offsetWidth / 2;
    }
    function cariSlide(p) {
      var i = slides.findIndex(function (s) { return s.t === p.t && s.j === p.j && (s.j === 'uji' || s.hal === (p.hal || 0)); });
      return i >= 0 ? i : slides.findIndex(function (s) { return s.t === p.t; });
    }

    // ── Uji tingkat ──
    function ujiAwal(t) {
      var s = baca()[t.kunci];
      t.uji = { fase: 'awal' };
      t.ujiEl.dataset.fase = 'awal';
      var gambar = t.kartu.slice(0, 4).map(function (k) { var im = k.querySelector('.catalog-art-photo'); return im ? '<img src="' + esc(im.getAttribute('src')) + '" alt="" loading="lazy" decoding="async">' : ''; }).join('');
      t.ujiEl.innerHTML = '<div class="prak-uji-gambar" data-n="' + Math.min(4, t.kartu.length) + '" aria-hidden="true">' + gambar + '</div>'
        + '<div class="prak-uji-isi"><h4>Uji tingkat ' + esc(t.nama) + '</h4>'
        + '<p>Soal singkat dari ' + t.kartu.length + ' lab di tingkat ini. Lulus bila ' + LULUS + '% benar, boleh diulang kapan saja.</p>'
        + (s ? '<p class="prak-uji-lalu' + (s.lulus ? ' ok' : '') + '">' + (s.lulus ? '✓ Lulus' : 'Belum lulus') + ' · nilai terbaik ' + s.nilai + '</p>' : '')
        + '<button type="button" class="prak-uji-mulai">' + (s ? 'Ulangi uji' : 'Mulai uji') + '</button><p class="prak-uji-pesan" role="status"></p></div>';
    }
    function ujiMulai(t) {
      var pesan = t.ujiEl.querySelector('.prak-uji-pesan'), tombol = t.ujiEl.querySelector('.prak-uji-mulai');
      if (tombol) tombol.disabled = true;
      if (pesan) pesan.textContent = 'Menyiapkan soal…';
      muatSoal().then(function () {
        var soal = rakitSoal(t.labs);
        if (!soal.length) throw new Error('kosong');
        t.uji = { fase: 'soal', soal: soal, i: 0, benar: 0, salah: [] };
        ujiSoal(t);
      }).catch(function () {
        if (tombol) tombol.disabled = false;
        if (pesan) pesan.textContent = 'Soal belum termuat. Periksa koneksi, lalu coba lagi.';
      });
    }
    function ujiSoal(t) {
      t.ujiEl.dataset.fase = 'soal';
      var u = t.uji, s = u.soal[u.i], im = s.lab.kartu.querySelector('.catalog-art-photo');
      t.ujiEl.innerHTML = '<div class="prak-uji-gambar" data-n="1" aria-hidden="true">' + (im ? '<img src="' + esc(im.getAttribute('src')) + '" alt="">' : '') + '</div>'
        + '<div class="prak-uji-isi"><div class="prak-uji-maju"><span>Soal ' + (u.i + 1) + ' dari ' + u.soal.length + '</span><i><b style="width:' + Math.round(u.i / u.soal.length * 100) + '%"></b></i></div>'
        + '<h4 tabindex="-1">' + esc(s.q) + '</h4><div class="prak-uji-opsi">'
        + s.pilihan.map(function (o, i) { return '<button type="button" data-o="' + i + '"><span>' + 'ABCD'[i] + '</span>' + esc(o) + '</button>'; }).join('')
        + '</div><div class="prak-uji-kaki" role="status"></div></div>';
      var h = t.ujiEl.querySelector('h4'); try { h.focus({ preventScroll: true }); } catch (e) {}
    }
    function ujiJawab(t, btn) {
      var u = t.uji, s = u.soal[u.i];
      if (u.dijawab === u.i) return;
      u.dijawab = u.i;
      var ok = s.pilihan[+btn.dataset.o] === s.benar;
      if (ok) u.benar++; else if (u.salah.indexOf(s.lab) < 0) u.salah.push(s.lab);
      Array.prototype.forEach.call(t.ujiEl.querySelectorAll('.prak-uji-opsi button'), function (b) {
        b.disabled = true;
        if (s.pilihan[+b.dataset.o] === s.benar) b.classList.add('benar');
      });
      if (!ok) btn.classList.add('salah');
      t.ujiEl.querySelector('.prak-uji-kaki').innerHTML = '<span class="' + (ok ? 'ok' : 'no') + '">' + (ok ? '✓ Tepat.' : 'Belum tepat. Lihat lagi di lab ' + esc(s.lab.nama) + '.') + '</span>'
        + '<button type="button" class="prak-uji-lanjut">' + (u.i + 1 < u.soal.length ? 'Soal berikutnya' : 'Lihat nilai') + '</button>';
      t.ujiEl.querySelector('.prak-uji-lanjut').focus({ preventScroll: true });
    }
    function ujiSelesai(t) {
      var u = t.uji, nilai = Math.round(u.benar / u.soal.length * 100), lulus = nilai >= LULUS;
      simpan(t.kunci, { nilai: nilai, lulus: lulus, tgl: new Date().toISOString() });
      u.fase = t.ujiEl.dataset.fase = 'nilai';
      t.ujiEl.innerHTML = '<div class="prak-uji-skor' + (lulus ? ' ok' : '') + '"><b>' + nilai + '</b><span>' + u.benar + ' dari ' + u.soal.length + ' benar</span></div>'
        + '<div class="prak-uji-isi"><h4 tabindex="-1">' + (lulus ? 'Lulus uji tingkat ' + esc(t.nama) : 'Belum lulus, batasnya ' + LULUS) + '</h4>'
        + (u.salah.length ? '<p>Lab yang perlu diulang:</p><div class="prak-uji-ulang">' + u.salah.slice(0, 4).map(function (l) { return '<button type="button" data-buka="' + esc(l.id) + '">' + esc(l.nama) + '</button>'; }).join('') + '</div>' : '<p>Semua jawaban benar.</p>')
        + '<div class="prak-uji-kaki"><button type="button" class="prak-uji-mulai' + (lulus ? ' tipis' : '') + '">Ulangi uji</button>' + (lulus && kini < slides.length - 1 ? '<button type="button" class="prak-uji-terus">Lanjut ke ' + esc(sebut(slides[kini + 1])) + '</button>' : '') + '</div><p class="prak-uji-pesan" role="status"></p></div>';
      try { t.ujiEl.querySelector('h4').focus({ preventScroll: true }); } catch (e) {}
      status();
    }

    prev.addEventListener('click', function () { tampil(kini - 1); });
    next.addEventListener('click', function () { tampil(kini + 1); });
    chips.addEventListener('click', function (e) {
      var b = e.target.closest('.esa-deck-chip');
      if (b) tampil(cariSlide({ t: +b.dataset.t, j: b.dataset.j }));
    });
    panggung.addEventListener('click', function (e) {
      var kotak = e.target.closest('.prak-uji');
      if (!kotak) return;
      var t = tingkat.find(function (x) { return x.ujiEl === kotak; }), b = e.target.closest('button');
      if (!b) return;
      if (b.matches('.prak-uji-mulai')) ujiMulai(t);
      else if (b.dataset.o) ujiJawab(t, b);
      else if (b.matches('.prak-uji-lanjut')) { t.uji.i++; if (t.uji.i < t.uji.soal.length) ujiSoal(t); else ujiSelesai(t); }
      else if (b.matches('.prak-uji-terus')) tampil(kini + 1);
      else if (b.dataset.buka) { var l = t.labs.find(function (x) { return x.id === b.dataset.buka; }); if (l) l.kartu.click(); }
    });
    // Geser kiri/kanan di layar sentuh.
    var x0 = null, y0 = 0;
    panggung.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    panggung.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      x0 = null;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.6) tampil(kini + (dx < 0 ? 1 : -1));
    }, { passive: true });
    var tunda = 0;
    function ulang() {
      if (!sek.isConnected) { window.removeEventListener('resize', antre); document.removeEventListener('esa:lab-selesai', status); return; }
      var s = slides[kini]; susun(); tampil(cariSlide(s));
    }
    function antre() { clearTimeout(tunda); tunda = setTimeout(ulang, 60); }
    window.addEventListener('resize', antre);
    document.addEventListener('esa:lab-selesai', function () { setTimeout(status, 50); });

    susun();
    status();
    var lulusDi = baca(), p = POSISI[kunci];
    if (!p) { // mulai di tingkat pertama yang ujinya belum lulus
      var mulai = tingkat.findIndex(function (t) { return !(lulusDi[t.kunci] && lulusDi[t.kunci].lulus); });
      p = { t: mulai < 0 ? 0 : mulai, j: 'lab', hal: 0 };
    }
    tampil(cariSlide(p));
    // Tinggi kepala halaman baru pasti sesudah huruf dan tata letak siap.
    requestAnimationFrame(ulang);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(ulang);
  };
})();
