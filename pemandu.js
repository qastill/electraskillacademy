/* Pemandu: karakter engineer dari panggung beranda ikut masuk ke tiap langkah
   dan membimbing lewat balon kata.

   1. Slide sambutan satu layar (esaSambut) saat peserta mengklik masuk:
        academy : halo → yang dipelajari → disiapkan untuk apa → pilih peran
        peran   : peran yang dipilih → unit kerja → proyek akhir → mulai dari Teori
        bagian  : satu kalimat untuk Teori, Praktik, atau Proyek akhir
      Berjalan sendiri; ketuk untuk maju, "Lewati" atau Esc untuk menutup.
      Halaman tujuannya sudah dibuka di belakang slide, jadi tidak ada waktu
      tunggu tambahan. Kunjungan berikutnya memakai versi satu kalimat, dan
      dalam satu kunjungan slide yang sama tidak diulang.
   2. Pemandu di halaman (esaPemandu): berdiri di atas kartu pilihan pada layar
      lebar; di HP, daftar modul, dan halaman modul ia di pojok kiri bawah dan
      balonnya menutup sendiri. Klik pemandu untuk memutar sambutannya lagi.

   3. Balonnya juga dibacakan dalam bahasa Indonesia (speechSynthesis bawaan
      peramban, tanpa layanan luar dari kami). Tanpa suara Indonesia di perangkat,
      pemandu tetap tampil dengan teks saja: tidak pernah dibaca dengan suara
      bahasa lain. Tombol pengeras suara mematikannya dan pilihannya diingat.

   Teks diambil dari data yang sudah ada: ESA_ACADEMY_THEMES (academy-journey.js)
   dan peran di kurikulum-peran.js. Gambarnya dari esaKarakter (academy-lobby.js). */
(function () {
  'use strict';
  var KUNCI = 'esa-sambut-v1';
  var tenang = function () { return window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var pernah = (function () { try { return JSON.parse(localStorage.getItem(KUNCI)) || {}; } catch (e) { return {}; } })();
  var barusan = {};
  function catat(k) { barusan[k] = 1; pernah[k] = 1; try { localStorage.setItem(KUNCI, JSON.stringify(pernah)); } catch (e) {} }

  // "**tebal**" jadi <b>; tiap kata muncul bergantian seperti sedang diucapkan.
  function ucapkan(teks) {
    var i = 0;
    return String(teks).split('**').map(function (bagian, n) {
      var isi = bagian.split(/(\s+)/).map(function (k) { return /\S/.test(k) ? '<span class="pmd-kata" style="--i:' + (i++) + '">' + esc(k) + '</span>' : k; }).join('');
      return n % 2 ? '<b>' + isi + '</b>' : isi;
    }).join('');
  }
  var polos = function (teks) { return String(teks).replace(/\*\*/g, ''); };
  var jumlahKata = function (t) { return (polos(t).match(/\S+/g) || []).length; };
  var kecil = function (t) { return /^[A-Z][a-z]/.test(t) ? t.charAt(0).toLowerCase() + t.slice(1) : t; };
  var besar = function (t) { return t.charAt(0).toUpperCase() + t.slice(1); };
  var tanpaTitik = function (t) { return String(t || '').trim().replace(/\.$/, ''); };

  /* ---------- Suara ---------- */
  var KUNCI_SUARA = 'esa-pemandu-suara', synth = window.speechSynthesis, pengisi = null, ucapan = null, nomor = 0;
  var senyap = (function () { try { return localStorage.getItem(KUNCI_SUARA) === 'mati'; } catch (e) { return false; } })();
  // Suara Indonesia terbaik di perangkat; suara alami/daring didahulukan.
  function pilihPengisi() {
    var ada = [];
    try { ada = synth ? synth.getVoices() : []; } catch (e) {}
    var nilai = function (v) { return (/natural|neural|online/i.test(v.name) ? 4 : 0) + (/google|enhanced|premium/i.test(v.name) ? 2 : 0) + (v.default ? 1 : 0); };
    pengisi = Array.prototype.filter.call(ada, function (v) { return /^(id|in)([-_]|$)/i.test(v.lang); }).sort(function (a, b) { return nilai(b) - nilai(a); })[0] || null;
    document.documentElement.classList.toggle('pmd-ada-suara', !!pengisi && typeof SpeechSynthesisUtterance === 'function');
  }
  pilihPengisi();
  if (synth && synth.addEventListener) synth.addEventListener('voiceschanged', pilihPengisi); else if (synth) synth.onvoiceschanged = pilihPengisi;
  var bersuara = function () { return !!pengisi && !senyap && typeof SpeechSynthesisUtterance === 'function'; };
  function diamkan() { nomor++; ucapan = null; try { if (synth && (synth.speaking || synth.pending)) synth.cancel(); } catch (e) {} }
  // Tulisan yang janggal bila dibaca apa adanya.
  function lafal(teks) {
    return polos(teks).replace(/\+(\d+) lagi/g, 'dan $1 lainnya').replace(/&/g, ' dan ').replace(/(\d)\s*[–-]\s*(\d)/g, '$1 sampai $2')
      .replace(/[–—]/g, ', ').replace(/([A-Z\d])\/(?=[A-Z])/g, '$1 ').replace(/\s*\/\s*/g, ' atau ').replace(/\s+\+\s+/g, ' dan ').replace(/[()]/g, ', ').replace(/%/g, ' persen')
      .replace(/\bkWp\b/g, 'kilowatt peak').replace(/\bkV\b/g, 'kilovolt').replace(/\bMW\b/g, 'megawatt').replace(/\bCO[2₂]/g, 'C O dua')
      .replace(/\s+,/g, ',').replace(/,\s*([.,])/g, '$1').replace(/\s+/g, ' ').trim();
  }
  // selesai('ya') bila terbaca sampai habis, selesai('gagal') bila tidak berbunyi.
  function suarakan(teks, mulai, selesai) {
    diamkan();
    if (!bersuara()) return false;
    var n = nomor, u = ucapan = new SpeechSynthesisUtterance(lafal(teks)), bunyi = false;
    u.voice = pengisi; u.lang = pengisi.lang.replace('_', '-').replace(/^in/i, 'id'); u.rate = 1.02; u.pitch = 1.05;
    var tamat = function (hasil) { if (n !== nomor) return; nomor++; if (selesai) selesai(hasil); };
    u.onstart = function () { bunyi = true; if (n === nomor && mulai) mulai(); };
    u.onend = function () { tamat('ya'); };
    u.onerror = function () { tamat('gagal'); };
    try { synth.speak(u); } catch (e) { tamat('gagal'); return true; }
    setTimeout(function () { if (!bunyi && n === nomor) { try { synth.cancel(); } catch (e) {} tamat('gagal'); } }, 2500);
    return true;
  }
  var tombolSuara = function () {
    return '<button type="button" class="pmd-suara" aria-pressed="' + !senyap + '" aria-label="Suara pemandu" title="Suara pemandu"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path class="pmd-bunyi" d="M15 9.5a4 4 0 0 1 0 5M18 7a8 8 0 0 1 0 10"/><path class="pmd-bisu" d="m16 9.5 5 5m0-5-5 5"/></svg></button>';
  };
  function saklar() {
    senyap = !senyap;
    try { localStorage.setItem(KUNCI_SUARA, senyap ? 'mati' : 'nyala'); } catch (e) {}
    document.querySelectorAll('.pmd-suara').forEach(function (b) { b.setAttribute('aria-pressed', String(!senyap)); });
    if (senyap) { diamkan(); if (kini) kini.tanpaSuara(); } else if (kini) kini.ulangi(); else { var d = document.querySelector('.pmd'); if (d) bicara(d, 1); }
  }
  // Berhenti bicara saat tab ditinggal, video diputar, atau halaman lain dibuka.
  document.addEventListener('visibilitychange', function () { if (document.hidden) { diamkan(); if (kini) kini.tanpaSuara(); } });
  window.addEventListener('pagehide', diamkan);
  window.addEventListener('blur', function () { if (!kini) diamkan(); });

  /* ---------- Isi sambutan ---------- */
  var tema = function (t) { return (window.ESA_ACADEMY_THEMES || {})[t]; };
  var nama = function (t) { return (window.ACADEMY_NAMES || {})[t] || ''; };
  var peran = function (t, l) { return (window.esaPeranJalur ? window.esaPeranJalur(t) : []).find(function (p) { return p.id === l; }) || null; };
  var sebutan = function (t) { return t === 'S24' ? 'paket pelatihan' : t === 'S6' ? 'skema' : 'peran kerja'; };
  function pecah(daftar) {
    return tanpaTitik(daftar).split(/,\s*(?:dan\s+)?/).map(function (x) { return x.trim(); }).filter(Boolean)
      .map(function (x) { return besar(/^\d{4,5}$/.test(x) ? 'ISO ' + x : x); });
  }
  var modulPeran = function (t, l) { return ((typeof CURRICULUM !== 'undefined' && CURRICULUM[t]) || []).filter(function (m) { return m.level === l && !m.giz; }); };

  function isiAcademy(t, singkat) {
    var T = tema(t);
    if (!T || !nama(t)) return null;
    var pilih = 'Sekarang, pilih **' + sebutan(t) + '** yang kamu tuju.';
    if (singkat) return [{ teks: 'Selamat datang kembali di **' + nama(t) + '**! ' + pilih }];
    return [
      { teks: 'Halo! Selamat datang di **' + nama(t) + '**.', besar: 1 },
      { teks: 'Di sini kamu akan belajar:', butir: pecah(T[3]) },
      { teks: 'Kamu disiapkan untuk **' + kecil(tanpaTitik(T[4])) + '**.' },
      { teks: pilih, besar: 1 }
    ];
  }
  function isiPeran(t, l, singkat) {
    var p = peran(t, l);
    if (!p) return null;
    var m = modulPeran(t, l), foto = window.esaSkemaCover ? window.esaSkemaCover(t, l) : '';
    var st = typeof window.esaStatusKelulusan === 'function' ? window.esaStatusKelulusan(t, l) : null;
    if (singkat) {
      return [{ foto: foto, teks: st && st.lengkap ? '**' + p.name + '**: semua kuis sudah lulus. Sertifikatmu siap dibuka.'
        : st && st.modulLulus ? '**' + p.name + '**: ' + st.modulLulus + ' dari ' + st.modul.length + ' modul lulus. Lanjutkan **Teori**.'
        : '**' + p.name + '**. Mulai dari **Teori**.' }];
    }
    var butir = p.unit && p.unit.length ? p.unit.map(function (u) { return u.nama; }) : m.map(function (x) { return x.title; });
    var tampil = butir.slice(0, 4);
    if (butir.length > 4) tampil.push('+' + (butir.length - 4) + ' lagi');
    // "Manajer energi, tim SMEn, dan calon auditor yang …": cukup sampai "yang".
    var untuk = tanpaTitik(p.untuk), pendek = untuk.split(' yang ')[0];
    if (jumlahKata(pendek) > 2) untuk = pendek;
    return [
      { teks: 'Kamu memilih **' + p.name + '**.', besar: 1, foto: foto },
      { teks: 'Di sini kamu akan belajar:', butir: tampil },
      { teks: p.proyek ? 'Kamu disiapkan untuk menuntaskan proyek: **' + tanpaTitik(p.proyek) + '**.' : 'Ini cocok untuk **' + kecil(untuk) + '**.' },
      { teks: 'Sekarang, mulai dari **Teori**. Luluskan ' + m.length + ' kuis modulnya, sertifikat pelatihanmu terbit.' }
    ];
  }
  function isiBagian(t, l, b) {
    var p = peran(t, l);
    if (b === 'teori') return [{ teks: 'Di **Teori**, klik satu modul: tonton videonya, baca materinya, lalu kerjakan kuisnya.' }];
    if (b === 'praktik') return [{ teks: 'Di **Praktik**, kamu mencoba sendiri lewat lab dan simulasi. Pilih satu lab untuk mulai.' }];
    if (b === 'proyek' && p && p.proyek) return [{ teks: 'Di **Proyek akhir**, kamu menerapkan semuanya: **' + tanpaTitik(p.proyek) + '**.' }];
    return null;
  }

  /* ---------- Slide sambutan ---------- */
  var kini = null;
  function titikTengah(el) {
    var r = el && el.getBoundingClientRect && el.getBoundingClientRect();
    return r && r.width ? [r.left + r.width / 2, r.top + r.height / 2] : [innerWidth / 2, innerHeight / 2];
  }
  function putar(t, adegan, asal) {
    if (!adegan || !tema(t) || !window.esaKarakter) return false;
    if (kini) kini.tutup(true);
    var T = tema(t), diam = tenang(), ke = -1, jam = 0, el = document.createElement('div'), p = titikTengah(asal);
    el.className = 'smb' + (diam ? ' is-tenang' : '');
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Sambutan ' + nama(t));
    el.style.cssText = '--accent:' + T[0] + ';--gelap:' + T[1] + ';--x:' + Math.round(p[0]) + 'px;--y:' + Math.round(p[1]) + 'px';
    el.innerHTML = '<div class="smb-latar" aria-hidden="true"><img src="/track-art/' + t.toLowerCase() + '.webp" alt=""><i class="smb-riak"></i></div>'
      + '<div class="smb-isi"><div class="smb-tokoh" aria-hidden="true">' + window.esaKarakter.adegan(t) + '</div>'
      + '<div class="smb-balon" aria-live="polite"></div></div>'
      + tombolSuara() + '<div class="smb-kaki"><button type="button" class="smb-lewati">Lewati</button>'
      + '<span class="smb-titik" aria-hidden="true">' + (adegan.length > 1 ? adegan.map(function () { return '<i></i>'; }).join('') : '') + '</span>'
      + '<button type="button" class="smb-lanjut">Lanjut <span aria-hidden="true">→</span></button></div>';
    var balon = el.querySelector('.smb-balon'), tokoh = el.querySelector('.smb-tokoh'), titik = el.querySelectorAll('.smb-titik i'), mulai = 0, fokusLama = document.activeElement;

    function maju() {
      if (ke + 1 >= adegan.length) { ke = adegan.length; tutup(); return; }
      ke++; tampilkan();
    }
    function tampilkan() {
      clearTimeout(jam);
      var a = adegan[ke], n = jumlahKata(a.teks), butir = a.butir || [];
      balon.innerHTML = '<div class="smb-kalimat' + (a.besar ? ' is-besar' : '') + '" style="--n:' + n + '">'
        + (a.foto ? '<span class="smb-foto" aria-hidden="true">' + a.foto + '</span>' : '')
        + '<p>' + ucapkan(a.teks) + '</p>'
        + (butir.length ? '<ul>' + butir.map(function (x, i) { return '<li style="--i:' + i + '">' + esc(x) + '</li>'; }).join('') + '</ul>' : '') + '</div>';
      titik.forEach(function (x, i) { x.className = i < ke ? 'is-lewat' : i === ke ? 'is-kini' : ''; });
      tokoh.classList.add('is-bicara');
      // Waktu tayang mengikuti panjang teks (± 0,25 detik per kata).
      var bicara = n * 190 + butir.length * 320, baca = (n + butir.reduce(function (s, x) { return s + jumlahKata(x); }, 0)) * 250;
      var lama = 1000 + Math.max(bicara, baca);
      var giliran = ++mulai, masih = function () { return kini === sesi && giliran === mulai; };
      var tanpaSuara = function () {
        if (!masih()) return;
        el.classList.remove('is-suara'); el.style.setProperty('--lama', lama + 'ms');
        setTimeout(function () { if (masih()) tokoh.classList.remove('is-bicara'); }, bicara);
        clearTimeout(jam); if (!diam) jam = setTimeout(maju, lama);
      };
      sesi.tanpaSuara = tanpaSuara;
      // Dengan suara, adegan berganti setelah kalimatnya selesai dibacakan.
      var ucap = a.teks + ' ' + butir.join(', '), kira = 900 + jumlahKata(ucap) * 430;
      if (suarakan(ucap, null, function (hasil) {
        if (hasil !== 'ya') { tanpaSuara(); return; }
        if (!masih()) return;
        tokoh.classList.remove('is-bicara');
        clearTimeout(jam); if (!diam) jam = setTimeout(maju, 650);
      })) {
        el.classList.add('is-suara'); el.style.setProperty('--lama', kira + 'ms');
        // Jaga-jaga bila peramban tidak pernah mengabari ucapannya selesai.
        if (!diam) jam = setTimeout(maju, kira * 2 + 4000);
      } else tanpaSuara();
    }
    function tutup(langsung) {
      if (kini !== sesi) return;
      kini = null; mulai++; clearTimeout(jam); diamkan();
      document.removeEventListener('keydown', tombol, true);
      document.documentElement.classList.remove('smb-buka');
      var h = document.getElementById('jl-judul');
      if (h && h.offsetParent) h.focus({ preventScroll: true }); else if (fokusLama && fokusLama.focus) fokusLama.focus({ preventScroll: true });
      if (langsung || diam || !el.animate) { el.remove(); bicaraLagi(); return; }
      // Slide menciut ke arah pemandu di halaman, seolah tokohnya pindah ke sana.
      var o = titikTengah(document.querySelector('.pmd .pmd-orang')), R = Math.hypot(innerWidth, innerHeight), di = ' at ' + o[0] + 'px ' + o[1] + 'px)';
      el.classList.add('is-pergi');
      var g = el.animate([{ clipPath: 'circle(' + R + 'px' + di }, { clipPath: 'circle(0px' + di }], { duration: 620, easing: 'cubic-bezier(.6,0,.3,1)', fill: 'forwards' });
      g.onfinish = g.oncancel = function () { el.remove(); };
      setTimeout(bicaraLagi, 380);
    }
    function tombol(e) {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); tutup(); return; }
      if (e.key === 'ArrowRight') { e.preventDefault(); maju(); return; }
      if (e.key !== 'Tab') return;
      var b = Array.prototype.filter.call(el.querySelectorAll('button'), function (x) { return x.offsetWidth; }), i = Array.prototype.indexOf.call(b, document.activeElement);
      e.preventDefault(); b[(i + (e.shiftKey ? b.length - 1 : 1)) % b.length].focus();
    }
    var sesi = kini = { tutup: tutup, ulangi: tampilkan };
    el.addEventListener('click', function (e) { if (e.target.closest('.pmd-suara')) saklar(); else if (e.target.closest('.smb-lewati')) tutup(); else maju(); });
    document.addEventListener('keydown', tombol, true);
    document.documentElement.classList.add('smb-buka');
    document.body.appendChild(el);
    el.querySelector('.smb-lanjut').focus({ preventScroll: true });
    maju();
    return true;
  }
  // Pertama kali: lengkap. Kunjungan berikutnya: satu kalimat. Sesudah itu diam.
  function sekali(kunci, lengkap, singkat, t, asal, ulang) {
    if (barusan[kunci] && !ulang) return false;
    var a = pernah[kunci] && !ulang ? (singkat ? singkat() : null) : lengkap();
    if (!a) return false;
    var ok = putar(t, a, asal);
    if (ok) catat(kunci);
    return ok;
  }
  window.esaSambut = {
    academy: function (t, asal, ulang) { return sekali(t, function () { return isiAcademy(t); }, function () { return isiAcademy(t, 1); }, t, asal, ulang); },
    peran: function (t, l, asal, ulang) { return sekali(t + '_' + l, function () { return isiPeran(t, l); }, function () { return isiPeran(t, l, 1); }, t, asal, ulang); },
    bagian: function (t, l, b, asal, ulang) { return sekali(b, function () { return isiBagian(t, l, b); }, null, t, asal, ulang); },
    tutup: function () { if (kini) kini.tutup(); },
    aktif: function () { return !!kini; }
  };

  // Kartu peran dan kartu Teori/Praktik/Proyek. Aksi kartunya (onclick) tetap
  // berjalan; slide hanya tampil di atas halaman yang sedang berganti.
  document.addEventListener('click', function (e) {
    var k = e.target.closest && e.target.closest('#level-list .jl-kartu');
    var t = window._esaJl && window._esaJl.track;
    if (!k || k.disabled || !t) return;
    if (k.dataset.bagian) window.esaSambut.bagian(t, levelKini(), k.dataset.bagian, k);
    else if (k.dataset.level) window.esaSambut.peran(t, k.dataset.level, k);
  }, true);
  function levelKini() { return typeof _esaActiveLevel !== 'undefined' ? _esaActiveLevel : ''; }

  /* ---------- Pemandu di halaman ---------- */
  var jamTutup = 0, terakhir = '', sudahBunyi = {};
  function buat(t, teks, dok, ulangi) {
    var d = document.createElement('div');
    d.className = 'pmd' + (dok ? ' pmd-dok' : ' pmd-panggung');
    d.style.setProperty('--accent', (tema(t) || ['#e6c785'])[0]);
    d.innerHTML = '<button type="button" class="pmd-orang" aria-label="Pemandu: ulangi penjelasan" title="Klik untuk mendengar penjelasannya lagi">' + (dok ? window.esaKarakter.wajah(t) : window.esaKarakter.badan(t)) + '</button>' + tombolSuara() + '<p class="pmd-balon" role="status"></p>';
    d._teks = teks;
    d.querySelector('.pmd-orang').addEventListener('click', function () { if (!(ulangi && ulangi(this))) bicara(d, 1); });
    d.querySelector('.pmd-suara').addEventListener('click', saklar);
    return d;
  }
  // suara: 1 = selalu dibacakan (diklik), 0 = teks saja; tanpa nilai = dibacakan
  // sekali per kalimat dalam satu kunjungan supaya tidak mengulang-ulang.
  function bicara(d, suara) {
    if (!d || !d.isConnected) return;
    var b = d.querySelector('.pmd-balon'), n = jumlahKata(d._teks);
    b.innerHTML = ucapkan(d._teks); d.classList.add('is-buka', 'is-bicara');
    clearTimeout(d._diam); clearTimeout(jamTutup);
    var berhenti = function () { d.classList.remove('is-bicara'); };
    if (suara === undefined) suara = !sudahBunyi[d._teks];
    if (suara && bersuara()) sudahBunyi[d._teks] = 1;
    if (!(suara && suarakan(d._teks, null, berhenti))) { if (!suara) diamkan(); d._diam = setTimeout(berhenti, n * 190); }
    if (d.classList.contains('pmd-dok')) jamTutup = setTimeout(function () { d.classList.remove('is-buka'); }, 3500 + n * 260);
  }
  // Selama slide sambutan tampil, pemandu menunggu gilirannya.
  // Isinya baru saja disampaikan di slide, jadi cukup teksnya.
  function bicaraLagi() { document.querySelectorAll('.pmd').forEach(function (d) { bicara(d, 0); }); }
  function pasang(d, wadah, sebelum) {
    document.querySelectorAll('.pmd').forEach(function (x) { x.remove(); });
    wadah.insertBefore(d, sebelum || null);
    if (!kini) bicara(d);
  }
  window.esaPemandu = {
    // Dipanggil esaPetunjuk() tiap kali halaman Academy digambar.
    halaman: function (list, o) {
      if (!window.esaKarakter) return;
      var t = window._esaJl && window._esaJl.track, l = levelKini(), teks, ulangi;
      if (!tema(t)) return;
      if (o.langkah === 'pilih' || o.langkah === 'tahap') {
        teks = o.lanjut ? 'Lanjutkan **' + o.lanjut + '**, atau pilih yang lain.' : 'Sekarang, pilih **satu ' + sebutan(t) + '** yang kamu tuju.';
        ulangi = function (el) { return window.esaSambut.academy(t, el, 1); };
      } else if (o.langkah === 'bagian') {
        teks = o.selesai ? 'Semua kuis lulus! **Buka sertifikatmu** di bawah.' : (o.mulai ? 'Mulai dari **Teori** dulu, ya.' : 'Lanjutkan **Teori** kamu.');
        ulangi = function (el) { return window.esaSambut.peran(t, l, el, 1); };
      } else {
        teks = { teori: o.selesai ? 'Semua modul lulus. Kamu bisa mencoba **Praktik**.' : 'Klik modul bertanda **' + (o.mulai ? 'Mulai' : 'Lanjut') + ' di sini**.',
          praktik: 'Pilih satu lab untuk mulai mencoba.', proyek: 'Kerjakan proyeknya, lalu centang kriteria yang sudah terpenuhi.' }[o.bagian];
        ulangi = function (el) { return window.esaSambut.bagian(t, l, o.bagian, el, 1); };
      }
      terakhir = '';
      if (!teks) { document.querySelectorAll('.pmd').forEach(function (x) { x.remove(); }); return; }
      var pilihan = list.querySelector('.jl-panggung > .jl-pilihan');
      if (pilihan && innerWidth > 640) pasang(buat(t, teks, false, ulangi), pilihan.parentNode, pilihan);
      else pasang(buat(t, teks, true, ulangi), document.body);
    },
    // Dipanggil petunjuk.js saat tab halaman modul berganti.
    modul: function (tab, lulus, adaLanjut) {
      if (!window.esaKarakter) return;
      var t = typeof currentTrackId !== 'undefined' && currentTrackId;
      if (!tema(t)) return;
      var teks = lulus ? (adaLanjut ? 'Kamu lulus! Lanjut ke **modul berikutnya**.' : 'Kamu lulus modul ini!')
        : { video: 'Tonton videonya dulu, lalu buka **Materi**.', slides: 'Baca materinya. Kalau sudah paham, buka **Quiz**.', quiz: 'Jawab semua soalnya. Nilai **70** ke atas berarti lulus.' }[tab];
      if (!teks || teks === terakhir) return;
      terakhir = teks;
      pasang(buat(t, teks, true), document.body);
    }
  };
})();
