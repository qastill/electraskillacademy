/* Daftar modul sebagai slide: satu unit kerja per layar, tanpa scroll ke bawah.
 *
 * renderLevels() tetap merakit daftar modul seperti biasa (bekal dasar, unit
 * kerja, kelompok KP/ISO, lanjutan opsional). Sesudah HTML-nya terpasang,
 * esaDaftarSlide() memindahkan setiap kelompok itu ke dalam satu slide:
 *   - baris nomor di atas (Bekal · 1 · 2 · … · Lanjut) untuk melompat,
 *   - tombol "‹" dan "Berikutnya ›" untuk pindah satu slide,
 *   - geser horizontal (scroll-snap) di layar sentuh, panah kiri/kanan di keyboard.
 * Kartu modul yang sama dipindahkan, bukan dibuat ulang, jadi onclick-nya tetap.
 * Kelompok yang kartunya lebih banyak dari muatan satu layar dipecah menjadi
 * "bagian 1 dari 2" dan seterusnya.
 */
(function () {
  'use strict';

  var POSISI = {}; // kunci (jalur:tingkat) -> nomor slide terakhir yang dibuka

  function kartuDi(el) {
    var g = el.matches && el.matches('.crs-grid') ? el : el.querySelector('.crs-grid');
    return g ? Array.prototype.slice.call(g.children) : [];
  }
  function lulus(k) { return !!k.querySelector('.crs-badge-pass'); }

  // Berapa kartu muat di satu slide: kolom menurut lebar, baris menurut tinggi layar.
  function muatan(lebar) {
    var hp = lebar < 600;
    if (hp) {
      // Sisa tinggi sesudah kepala halaman, judul daftar, tombol, dan kepala unit.
      var sisa = (window.innerHeight || 700) - 430;
      return Math.max(2, Math.min(4, Math.floor(sisa / 84)));
    }
    var kolom = Math.max(1, Math.floor((lebar + 18) / (250 + 18)));
    return Math.min(kolom, 5);
  }

  // Pecah kelompok yang terlalu panjang. Potongan lanjutan menyalin kepala
  // unitnya tetapi tidak membawa kelas .esa-unit, supaya hitungan unit tetap.
  function pecah(el, k) {
    var kartu = kartuDi(el);
    if (kartu.length <= k || el.matches('details.esa-ops')) return [el];
    var hasil = [el];
    var total = Math.ceil(kartu.length / k);
    var kepala = el.querySelector('.esa-kp-head, .esa-giz-head');
    var tandai = function (node, i) {
      var kecil = node.querySelector('.esa-kp-teks small');
      if (kecil) {
        var b = document.createElement('span');
        b.className = 'esa-deck-bagian';
        b.textContent = ' · bagian ' + i + ' dari ' + total;
        kecil.appendChild(b);
      }
    };
    if (kepala) tandai(el, 1);
    for (var i = 1; i < total; i++) {
      var baru = document.createElement(el.tagName === 'SECTION' ? 'section' : 'div');
      baru.className = el.matches('.crs-grid') ? '' : 'esa-kp esa-kp-lanjut';
      if (el.dataset.unit) baru.dataset.unit = el.dataset.unit;
      if (el.dataset.kp) baru.dataset.kpLanjut = el.dataset.kp;
      if (kepala) {
        var salin = kepala.cloneNode(true);
        var lama = salin.querySelector('.esa-deck-bagian');
        if (lama) lama.remove();
        baru.appendChild(salin);
      }
      var grid = document.createElement('div');
      grid.className = 'crs-grid esa-modgrid';
      kartu.slice(i * k, (i + 1) * k).forEach(function (c) { grid.appendChild(c); });
      if (el.matches('.crs-grid')) { baru = grid; } else { baru.appendChild(grid); }
      if (kepala) tandai(baru, i + 1);
      hasil.push(baru);
    }
    return hasil;
  }

  function label(el) {
    if (el.matches('details.esa-ops')) {
      var id = el.dataset.ops;
      return { teks: id === 'dasar' ? 'Bekal' : id === 'kit' ? 'Kit' : 'Lanjut', nama: (el.querySelector('.esa-ops-teks b') || {}).textContent || 'Opsional', opsional: true };
    }
    var no = el.querySelector('.esa-kp-no');
    var judul = el.querySelector('.esa-kp-teks h4, .esa-giz-head h4');
    if (no) return { teks: no.textContent.trim(), nama: judul ? judul.textContent.trim() : '' };
    if (el.querySelector('.esa-giz-head')) return { teks: 'GIZ', nama: judul ? judul.textContent.trim() : 'Versi GIZ' };
    return { teks: '', nama: 'Modul' };
  }

  window.esaDaftarSlide = function (panel, kunci) {
    if (!panel || panel.dataset.deck === '1') return;
    var kepalaPanel = panel.querySelector('.journey-episodes');
    var lebar = panel.clientWidth || 1000;
    var k = muatan(lebar);

    // 1. Kumpulkan kelompok: elemen langsung di panel sesudah judul "Daftar modul".
    var kelompok = [];
    var anak = Array.prototype.slice.call(panel.children);
    for (var i = 0; i < anak.length; i++) {
      var el = anak[i];
      if (el === kepalaPanel || el.matches('.lvlpanel-foot, .crs-empty, .esa-ops-kepala')) continue;
      if (el.matches('.esa-giz-head')) {
        // Kepala GIZ + grid sesudahnya jadi satu kelompok.
        var bungkus = document.createElement('div');
        bungkus.className = 'esa-deck-giz';
        panel.insertBefore(bungkus, el);
        bungkus.appendChild(el);
        var grid = anak[i + 1];
        if (grid && grid.matches('.crs-grid')) { bungkus.appendChild(grid); i++; }
        kelompok.push(bungkus);
        continue;
      }
      if (el.matches('details.esa-ops, section.esa-kp, .crs-grid')) kelompok.push(el);
    }
    var semuaKartu = kelompok.reduce(function (n, g) { return n + kartuDi(g).length; }, 0);
    if (!kelompok.length || (kelompok.length === 1 && semuaKartu <= k)) return;

    // 2. Pecah kelompok panjang lalu bungkus tiap potongan sebagai slide.
    var potongan = [];
    kelompok.forEach(function (g) { pecah(g, k).forEach(function (p) { potongan.push(p); }); });
    // Judul "Lanjut, kalau kamu mau" tidak perlu lagi; tanda Opsional sudah ada di slide.
    Array.prototype.forEach.call(panel.querySelectorAll(':scope > .esa-ops-kepala'), function (h) { h.remove(); });

    var deck = document.createElement('div');
    deck.className = 'esa-deck';
    deck.innerHTML = '<div class="esa-deck-bar">'
      + '<button type="button" class="esa-deck-prev" aria-label="Slide sebelumnya">‹</button>'
      + '<div class="esa-deck-chips" role="tablist" aria-label="Pilih unit"></div>'
      + '<button type="button" class="esa-deck-next"><span class="esa-deck-next-teks">Berikutnya</span> ›</button>'
      + '</div><div class="esa-deck-track" tabindex="0" aria-roledescription="slide"></div>';
    var track = deck.querySelector('.esa-deck-track');
    var chips = deck.querySelector('.esa-deck-chips');
    var kaki = panel.querySelector(':scope > .lvlpanel-foot');
    panel.insertBefore(deck, kaki || null);

    var info = potongan.map(function (p, n) {
      var s = document.createElement('div');
      s.className = 'esa-slide';
      s.dataset.i = n;
      s.setAttribute('role', 'tabpanel');
      track.appendChild(s);
      s.appendChild(p);
      var kartu = kartuDi(p);
      var lb = label(p);
      var lanjutan = p.classList.contains('esa-kp-lanjut') || (n > 0 && lb.teks && label(potongan[n - 1]).teks === lb.teks);
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'esa-deck-chip' + (lb.opsional ? ' ops' : '') + (lanjutan ? ' lanjut' : '');
      b.setAttribute('role', 'tab');
      b.dataset.i = n;
      var selesai = kartu.length > 0 && kartu.every(lulus);
      if (selesai) b.classList.add('lulus');
      b.textContent = lanjutan ? '+' : (lb.teks || String(n + 1));
      b.title = lb.nama + (lanjutan ? ' (lanjutan)' : '') + (selesai ? ' · lulus' : '');
      chips.appendChild(b);
      return { el: s, chip: b, nama: lb.nama, opsional: !!lb.opsional, selesai: selesai, ada: kartu.length };
    });
    panel.dataset.deck = '1';
    panel.classList.add('esa-deck-on');

    var kini = 0;
    var prev = deck.querySelector('.esa-deck-prev');
    var next = deck.querySelector('.esa-deck-next');
    var nextTeks = deck.querySelector('.esa-deck-next-teks');

    // Tinggi jalur slide mengikuti slide yang tampil, bukan slide tertinggi,
    // supaya unit yang pendek tidak menyisakan ruang kosong yang harus di-scroll.
    function ukur() {
      var s = info[kini] && info[kini].el;
      if (s) track.style.height = s.offsetHeight + 'px';
    }
    function tandai(n) {
      kini = n;
      ukur();
      POSISI[kunci] = n;
      info.forEach(function (x, j) {
        x.chip.classList.toggle('aktif', j === n);
        x.chip.setAttribute('aria-selected', j === n ? 'true' : 'false');
      });
      prev.disabled = n === 0;
      next.disabled = n === info.length - 1;
      next.classList.toggle('esa-denyut', info[n].selesai && !next.disabled);
      var b = info[n + 1];
      nextTeks.textContent = b ? (b.opsional ? 'Berikutnya: ' + b.nama : 'Berikutnya') : 'Selesai';
      var c = info[n].chip;
      if (c.scrollIntoView && chips.scrollWidth > chips.clientWidth) {
        chips.scrollLeft = c.offsetLeft - chips.clientWidth / 2 + c.offsetWidth / 2;
      }
    }
    function ke(n, halus) {
      n = Math.max(0, Math.min(info.length - 1, n));
      var d = info[n].el.querySelector('details.esa-ops');
      if (d && !d.open) d.open = true; // slide opsional dibuka begitu dituju
      track.scrollTo({ left: n * track.clientWidth, behavior: halus === false ? 'auto' : 'smooth' });
      tandai(n);
    }
    prev.addEventListener('click', function () { ke(kini - 1); });
    next.addEventListener('click', function () { ke(kini + 1); });
    chips.addEventListener('click', function (e) {
      var b = e.target.closest('.esa-deck-chip');
      if (b) ke(+b.dataset.i);
    });
    var tunda = 0;
    track.addEventListener('scroll', function () {
      clearTimeout(tunda);
      tunda = setTimeout(function () {
        var n = Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
        if (n !== kini && info[n]) tandai(n);
      }, 80);
    }, { passive: true });
    track.addEventListener('toggle', function () { ukur(); }, true);
    window.addEventListener('resize', function () {
      if (!deck.isConnected) return;
      track.scrollLeft = kini * track.clientWidth;
      ukur();
    });
    deck.addEventListener('keydown', function (e) {
      if (e.target.closest('input, textarea, select')) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); ke(kini + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); ke(kini - 1); }
    });

    // 3. Slide awal: posisi terakhir di tingkat ini, kalau tidak ada unit
    //    wajib pertama yang belum lulus.
    var awal = POSISI[kunci];
    if (!(awal >= 0 && awal < info.length)) {
      awal = info.findIndex(function (x) { return !x.opsional && x.ada && !x.selesai; });
      if (awal < 0) awal = info.findIndex(function (x) { return !x.opsional; });
      if (awal < 0) awal = 0;
    }
    track.scrollLeft = awal * track.clientWidth;
    tandai(awal);
    requestAnimationFrame(function () { track.scrollLeft = awal * track.clientWidth; });
  };

  // Panah kiri/kanan juga bekerja tanpa harus fokus di dalam deck, selama
  // halaman jalur yang tampil dan pengguna tidak sedang mengetik.
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    var a = document.activeElement;
    if (a && (a.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))) return;
    var v = document.getElementById('view-jalur');
    if (!v || !v.classList.contains('active')) return;
    var tombol = v.querySelector('.esa-deck ' + (e.key === 'ArrowRight' ? '.esa-deck-next' : '.esa-deck-prev'));
    if (tombol && !tombol.disabled) { e.preventDefault(); tombol.click(); }
  });
})();
