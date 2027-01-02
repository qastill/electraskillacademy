/* Sentuhan gerak di seluruh situs. Efeknya ditulis ulang dari pustaka di
   pustaka/LISENSI.txt; angka dan jalannya gerak memakai Motion, NumberFlow,
   dan bezier-easing (pustaka/gerak.js, dimuat setelah halaman selesai).

     bintang panggung   Animate UI, gravity stars
     percikan klik      React Bits, ClickSpark
     cahaya kartu       React Bits, SpotlightCard
     kartu masuk        Magic UI, BlurFade
     garis tab geser    Animate UI, highlight
     angka bergulir     NumberFlow  ->  esaAngka(elemen, nilai, akhiran)

   Semuanya hiasan: tanpa berkas ini situs tetap berjalan sama. Diam bila
   perangkat meminta kurangi gerakan. */
(function () {
  'use strict';
  var mq = window.matchMedia('(prefers-reduced-motion: reduce)'), tetikus = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  var tenang = function () { return mq.matches; };
  var janji = null;
  function gerak() {
    return janji = janji || new Promise(function (ok, gagal) {
      var s = document.createElement('script'); s.src = '/pustaka/gerak.js?v=1';
      s.onload = function () { ok(window.ESA_GERAK); }; s.onerror = function () { janji = null; gagal(new Error('gerak.js')); };
      document.head.append(s);
    });
  }
  window.esaGerak = gerak;

  /* Angka bergulir. Sebelum pustakanya siap, teks biasa yang tampil. */
  window.esaAngka = function (el, nilai, akhiran, dari) {
    if (!el) return;
    var nf = el.querySelector('number-flow');
    if (!window.ESA_GERAK || tenang() || !customElements.get('number-flow')) { if (!nf) el.textContent = nilai + (akhiran || ''); else nf.update(nilai); return; }
    if (!nf) {
      nf = document.createElement('number-flow'); nf.numberSuffix = akhiran || ''; nf.locales = 'id-ID';
      el.replaceChildren(nf); if (dari !== undefined) nf.update(dari);
    }
    if (dari !== undefined) requestAnimationFrame(function () { nf.update(nilai); }); else nf.update(nilai);
  };

  /* Percikan di titik klik tombol utama. */
  var PERCIK = '.academy-enter:not(.is-soon), .smb-lanjut, .pf-tombol.utama, .ak-lanjut, .jl-kartu';
  function percik(x, y, warna) {
    var k = document.createElement('canvas'), R = 46, d = Math.min(2, devicePixelRatio || 1), c = k.getContext('2d'), mulai = 0;
    var laju = window.ESA_GERAK ? window.ESA_GERAK.bezier(.16, .84, .3, 1) : function (t) { return 1 - Math.pow(1 - t, 3); };
    k.className = 'hd-percik'; k.width = k.height = R * 2 * d; k.style.cssText = 'left:' + (x - R) + 'px;top:' + (y - R) + 'px;width:' + R * 2 + 'px;height:' + R * 2 + 'px';
    c.scale(d, d); c.lineCap = 'round'; c.lineWidth = 2; c.strokeStyle = warna; document.body.append(k);
    requestAnimationFrame(function gambar(t) {
      mulai = mulai || t; var p = (t - mulai) / 520; if (p >= 1) { k.remove(); return; }
      var e = laju(p), jauh = 12 + 28 * e, pjg = 11 * (1 - e);
      c.clearRect(0, 0, R * 2, R * 2); c.globalAlpha = 1 - p * p;
      for (var i = 0; i < 9; i++) { var a = i / 9 * Math.PI * 2 - .3, s = Math.cos(a), n = Math.sin(a); c.beginPath(); c.moveTo(R + s * jauh, R + n * jauh); c.lineTo(R + s * (jauh + pjg), R + n * (jauh + pjg)); c.stroke(); }
      requestAnimationFrame(gambar);
    });
  }
  document.addEventListener('click', function (e) {
    var b = e.clientX && e.target.closest && e.target.closest(PERCIK);
    if (b && !b.disabled && !tenang()) percik(e.clientX, e.clientY, b.matches('.jl-kartu') ? '#e0c58a' : '#f3e2b8');
  }, true);

  /* Cahaya lembut mengikuti penunjuk di atas kartu. */
  if (tetikus) {
    var jadwal = 0;
    document.addEventListener('pointermove', function (e) {
      var k = e.target.closest && e.target.closest('.academy-card, .jl-kartu, .pf-kartu, .ak-peran');
      if (!k || jadwal || tenang()) return;
      jadwal = requestAnimationFrame(function () {
        jadwal = 0; var r = k.getBoundingClientRect();
        k.style.setProperty('--mx', (e.clientX - r.left).toFixed(0) + 'px'); k.style.setProperty('--my', (e.clientY - r.top).toFixed(0) + 'px');
        k.classList.add('hd-cahaya');
      });
    }, { passive: true });
  }

  /* Bintang kecil di panggung beranda; yang dekat penunjuk ikut tertarik. */
  function bintang() {
    var st = document.querySelector('.career-stage'); if (!st || tenang()) return;
    var k = document.createElement('canvas'), c = k.getContext('2d'), L = 0, T = 0, titik = [], mx = -999, my = -999, jalan = false, tampak = true, lalu = 0;
    k.className = 'hd-bintang'; k.setAttribute('aria-hidden', 'true'); st.prepend(k);
    function ukur() {
      var d = Math.min(1.5, devicePixelRatio || 1); L = st.clientWidth; T = st.clientHeight; k.width = L * d; k.height = T * d; c.setTransform(d, 0, 0, d, 0, 0);
      var n = L < 600 ? 16 : 36;
      titik = Array.from({ length: n }, function () { var a = Math.random() * 6.28, v = .05 + Math.random() * .1; return { x: Math.random() * L, y: Math.random() * T, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: .6 + Math.random() * 1.1, o: .15 + Math.random() * .35, f: Math.random() * 6 }; });
    }
    function gambar(t) {
      if (!jalan) return;
      if (t - lalu > 32) {
        lalu = t; c.clearRect(0, 0, L, T); c.fillStyle = '#e9f3d2';
        titik.forEach(function (p) {
          var dx = mx - p.x, dy = my - p.y, j = Math.hypot(dx, dy), g = j < 110 && j > 1 ? (110 - j) / 110 : 0;
          p.vx = (p.vx + dx / (j || 1) * g * .05) * .995; p.vy = (p.vy + dy / (j || 1) * g * .05) * .995;
          if (Math.hypot(p.vx, p.vy) < .05) { p.vx *= 1.05; p.vy *= 1.05; }
          p.x = (p.x + p.vx + L) % L; p.y = (p.y + p.vy + T) % T;
          c.globalAlpha = Math.min(1, p.o * (.65 + .35 * Math.sin(t / 900 + p.f)) + g * .45); c.beginPath(); c.arc(p.x, p.y, p.r + g, 0, 6.28); c.fill();
        });
      }
      requestAnimationFrame(gambar);
    }
    function atur() {
      var ya = tampak && !document.hidden && !st.classList.contains('is-paused') && !tenang();
      if (ya && !jalan) { jalan = true; requestAnimationFrame(gambar); } else if (!ya) jalan = false;
    }
    st.addEventListener('pointermove', function (e) { var r = st.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; }, { passive: true });
    st.addEventListener('pointerleave', function () { mx = my = -999; });
    new ResizeObserver(function () { if (Math.abs(st.clientWidth - L) > 2 || Math.abs(st.clientHeight - T) > 2) ukur(); }).observe(st);
    new IntersectionObserver(function (e) { tampak = e[0].isIntersecting; atur(); }).observe(st);
    new MutationObserver(atur).observe(st, { attributes: true, attributeFilter: ['class'] });
    document.addEventListener('visibilitychange', atur);
    ukur(); atur();
  }

  /* Kartu di halaman yang baru dibuka muncul bergantian. Beranda, halaman
     Academy, dan modul sudah punya geraknya sendiri. */
  var KARTU = '#referensi-grid > *, #faq-list > *, #crs-grid > *, .pk-topik, .calc-grid > *, .job-card, .talent-card, .career-hub-grid > *, .esa-gallery-grid > *';
  function masuk(v) {
    if (tenang() || !window.ESA_GERAK || /^(home|jalur|modul)$/.test(v)) return;
    requestAnimationFrame(function () {
      var w = document.getElementById('view-' + v); if (!w) return;
      var d = Array.prototype.filter.call(w.querySelectorAll(KARTU), function (x) { var r = x.getBoundingClientRect(); return r.width && r.top < innerHeight && r.bottom > 0; }).slice(0, 24);
      if (d.length) window.ESA_GERAK.animate(d, { opacity: [0, 1], transform: ['translateY(14px)', 'none'], filter: ['blur(5px)', 'blur(0px)'] }, { duration: .42, delay: window.ESA_GERAK.stagger(.035), ease: [.2, .8, .2, 1] })
        // Pustaka gerak kadang menulis gaya akhirnya sesudah janji ini selesai, jadi dibersihkan sesaat kemudian.
        .then(function () { setTimeout(function () { d.forEach(function (x) { x.style.opacity = x.style.transform = x.style.filter = ''; }); }, 80); });
    });
  }

  /* Garis di bawah tab bergeser ke tab yang dipilih. */
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.rnc-tab button'); if (!b || tenang() || !window.ESA_GERAK) return;
    var w = b.parentNode, a = w.querySelector('[aria-pressed=true]'); if (!a || a === b) return;
    var g = document.createElement('i'), o = w.getBoundingClientRect(), r1 = a.getBoundingClientRect(), r2 = b.getBoundingClientRect();
    g.className = 'hd-geser'; w.classList.add('hd-gerak'); w.append(g);
    window.ESA_GERAK.animate(g, { left: [r1.left - o.left + 'px', r2.left - o.left + 'px'], width: [r1.width + 'px', r2.width + 'px'] }, { type: 'spring', duration: .45, bounce: .18 })
      .then(function () { g.remove(); w.classList.remove('hd-gerak'); });
  }, true);

  function mulai() {
    bintang();
    var f = window.showView;
    if (typeof f === 'function') window.showView = function (v) { var h = f.apply(this, arguments); masuk(v); return h; };
    // Pustakanya menyusul saat peramban senggang, jadi tidak menunda halaman.
    if (!tenang()) (window.requestIdleCallback || function (g) { setTimeout(g, 1200); })(function () { gerak().catch(function () {}); }, { timeout: 4000 });
  }
  if (document.readyState === 'complete') mulai(); else window.addEventListener('load', mulai);
})();
