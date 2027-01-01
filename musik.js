/* Musik latar, dirakit dengan Web Audio (tanpa berkas audio).
   Akor lembut dan petikan pelan. Mati sampai dinyalakan; pilihannya diingat.
   Berhenti sendiri di halaman modul (ada video dan narasi), saat pemandu
   berbicara suaranya mengecil, dan saat tab ditinggal musiknya jeda.
     esaMusik.atur(ya)  nyalakan atau matikan
     esaMusik.status    { nyala, bunyi, keras }
   Perubahan disiarkan lewat peristiwa "esa-musik" di document. */
(function () {
  'use strict';
  var AC = window.AudioContext || window.webkitAudioContext, KUNCI = 'esa-musik';
  var ac, induk, gema, nyala = false, bunyi = false, keras = 0, jam = 0, jamCek = 0, waktu = 0, langkah = 0;
  var PENUH = .42, KETUK = 60 / 66 / 2;                         // 66 ketuk per menit, dihitung per setengah ketuk
  // Empat akor berulang; nada petikan diambil dari tangga nada yang sama supaya tidak pernah sumbang.
  var AKOR = [[0, 7, 12, 16, 19], [-3, 4, 9, 12, 19], [-7, 0, 9, 12, 16], [-5, 2, 7, 11, 14]];
  var PETIK = [[24, , 19, , 16, , 19, 28, , , 24, , , 19, , ], [21, , 24, , 28, , , 24, , 19, , , 16, , , ], [24, , 21, , 16, , 21, , 28, , , 24, , , , ], [19, , 23, , 26, , , 31, , , 26, , 23, , , ]];
  var simpan = function (v) { try { localStorage.setItem(KUNCI, v ? 'nyala' : 'mati'); } catch (e) {} };
  var ingat = (function () { try { return localStorage.getItem(KUNCI) === 'nyala'; } catch (e) { return false; } })();

  function siap() {
    if (ac || !AC) return !!ac;
    ac = new AC(); induk = ac.createGain(); induk.gain.value = 0; induk.connect(ac.destination);
    gema = ac.createDelay(1); gema.delayTime.value = KETUK * 1.5;
    var balik = ac.createGain(), basah = ac.createGain(), saring = ac.createBiquadFilter();
    balik.gain.value = .34; basah.gain.value = .4; saring.type = 'lowpass'; saring.frequency.value = 1800;
    gema.connect(saring); saring.connect(balik); balik.connect(gema); saring.connect(basah); basah.connect(induk);
    return true;
  }
  // Di beranda nadanya mengikuti suara panggung supaya keduanya selaras.
  function dasar() { var s = window.esaSuaraLobi && window.esaSuaraLobi.status; return (s && s.hidup && !s.senyap && s.akar || 196) / 2; }
  function nada(f, t, lama, k, tipe, naik, tujuan) {
    var o = ac.createOscillator(), v = ac.createGain(), s = ac.createBiquadFilter();
    o.type = tipe; o.frequency.value = f; s.type = 'lowpass'; s.frequency.value = tipe === 'sine' ? 2600 : 900;
    v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(k, t + naik); v.gain.exponentialRampToValueAtTime(.0005, t + lama);
    o.connect(s); s.connect(v); v.connect(induk); if (tujuan) v.connect(tujuan); o.start(t); o.stop(t + lama + .05);
  }
  function susun() {
    if (waktu < ac.currentTime) waktu = ac.currentTime + .08;
    while (waktu < ac.currentTime + .6) {
      var bar = Math.floor(langkah / 16) % 4, i = langkah % 16, r = dasar(), x = PETIK[bar][i], bait = Math.floor(langkah / 64) % 4;
      if (!i) AKOR[bar].forEach(function (n, j) { nada(r * Math.pow(2, n / 12), waktu, KETUK * 18, j ? .075 : .15, 'triangle', 1.6); });
      // Petikan kadang dilewati supaya putarannya tidak terasa sama terus.
      if (x !== undefined && (bait !== 3 || i % 4 === 0) && Math.random() > .14) nada(r * Math.pow(2, x / 12), waktu, 1.7, .11, 'sine', .01, gema);
      langkah++; waktu += KETUK;
    }
  }
  function sasaran() {
    if (!nyala || document.hidden) return 0;
    var m = document.getElementById('view-modul');
    if (m && m.classList.contains('active')) return 0;
    try { if (window.speechSynthesis && speechSynthesis.speaking) return PENUH * .22; } catch (e) {}
    return PENUH;
  }
  function periksa() {
    var k = sasaran();
    if (k === keras || !ac) return;
    keras = k; bunyi = k > 0;
    if (bunyi) { ac.resume(); if (!jam) { jam = setInterval(susun, 200); susun(); } }
    induk.gain.cancelScheduledValues(ac.currentTime); induk.gain.setTargetAtTime(k, ac.currentTime, k ? .5 : .18);
    if (!bunyi) { clearInterval(jam); jam = 0; setTimeout(function () { if (!bunyi) ac.suspend(); }, 1200); }
  }
  function atur(ya, diam) {
    nyala = !!ya && siap();
    if (!diam) simpan(nyala);
    clearInterval(jamCek); jamCek = nyala ? setInterval(periksa, 350) : 0;
    periksa(); lukis();
    document.dispatchEvent(new CustomEvent('esa-musik', { detail: { nyala: nyala } }));
  }

  // Tombol kecil di kepala halaman lain. Di beranda tombolnya tetap yang di panggung.
  var IKON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/></svg><i></i><i></i><i></i>';
  function lukis() {
    document.querySelectorAll('.musik-tombol').forEach(function (b) {
      b.setAttribute('aria-pressed', String(nyala)); b.title = nyala ? 'Matikan musik' : 'Nyalakan musik';
    });
  }
  function pasang() {
    document.querySelectorAll('.view:not(#view-home):not(#view-modul) .detail-nav-right').forEach(function (w) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'musik-tombol'; b.innerHTML = IKON; b.setAttribute('aria-label', 'Musik latar');
      b.addEventListener('click', function () { atur(!nyala); });
      w.insertBefore(b, w.firstChild);
    });
    lukis();
  }
  window.esaMusik = { atur: atur, get status() { return { nyala: nyala, bunyi: bunyi, keras: keras }; } };
  document.addEventListener('visibilitychange', periksa);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pasang); else pasang();
  // Pernah dinyalakan: lanjut lagi pada sentuhan pertama (peramban melarang bunyi sebelum itu).
  if (ingat) {
    var mulai = function (e) {
      document.removeEventListener('click', mulai, true); document.removeEventListener('keydown', mulai, true);
      if (!nyala && !(e.target.closest && e.target.closest('.musik-tombol, .suara-toggle'))) atur(true, true);
    };
    document.addEventListener('click', mulai, true); document.addEventListener('keydown', mulai, true);
  }
})();
