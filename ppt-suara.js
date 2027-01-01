// Narasi suara untuk PPT bergerak (/ppt.html). Judul dan penjelasan tiap slide
// dibacakan suara bahasa Indonesia milik perangkat (speechSynthesis), slide
// berpindah sendiri, dan gambar menyorot bagian yang sedang dibicarakan.
// Tanpa suara Indonesia di perangkat, teksnya tidak dibaca dengan suara bahasa lain.
(function (g) {
  'use strict';
  var SATUAN = { kWh: 'kilowatt jam', MWh: 'megawatt jam', GWh: 'gigawatt jam', Wh: 'watt jam', kWp: 'kilowatt peak', MWp: 'megawatt peak', Wp: 'watt peak', kW: 'kilowatt', MW: 'megawatt', GW: 'gigawatt', kVAr: 'kilovar', MVAr: 'megavar', kvar: 'kilovar', Mvar: 'megavar', MVA: 'megavolt ampere', kVA: 'kilovolt ampere', VA: 'volt ampere', kV: 'kilovolt', mV: 'milivolt', kA: 'kiloampere', mA: 'miliampere', mAh: 'miliampere jam', Ah: 'ampere jam', kHz: 'kilohertz', MHz: 'megahertz', Hz: 'hertz', rpm: 'putaran per menit', ppm: 'bagian per juta', mm: 'milimeter', cm: 'sentimeter', km: 'kilometer', kg: 'kilogram', kJ: 'kilojoule', MJ: 'megajoule', kPa: 'kilopascal', MPa: 'megapascal', dB: 'desibel', ms: 'milidetik', 'mΩ': 'miliohm', 'kΩ': 'kiloohm', 'MΩ': 'megaohm', 'Ω': 'ohm' };
  // Hanya dibaca sebagai satuan bila didahului angka.
  var SESUDAH_ANGKA = { V: 'volt', A: 'ampere', W: 'watt', J: 'joule', N: 'newton', m: 'meter', s: 'detik', g: 'gram', C: 'C' };
  var ANGKA = '⁰¹²³⁴⁵⁶⁷⁸⁹', BAWAH = '₀₁₂₃₄₅₆₇₈₉';
  var HURUF = { 'φ': 'phi', 'π': 'pi', 'η': 'eta', 'Σ': 'jumlah', 'σ': 'sigma', 'Δ': 'delta', 'δ': 'delta', 'θ': 'teta', 'α': 'alfa', 'ρ': 'ro', 'β': 'beta', 'κ': 'kapa', 'τ': 'tau', 'ω': 'omega', 'ζ': 'zeta', 'ε': 'epsilon', 'χ': 'ki', 'γ': 'gama', 'λ': 'lamda', '½': 'setengah', 'ⁿ': 'pangkat n', '$': 'dolar', '€': 'euro', '″': 'inci', 'µ': 'mikro', 'ᵢ': '', 'ₙ': 'n' };
  function lafal(t) {
    t = ' ' + String(t).replace(/μ/g, 'µ').replace(/[₀₁₂₃₄₅₆₇₈₉]/g, function (c) { return BAWAH.indexOf(c); }).replace(/[⁺]/g, ' plus ') + ' ';
    Object.keys(SATUAN).sort(function (a, b) { return b.length - a.length; }).forEach(function (k) { t = t.replace(new RegExp('(^|[^A-Za-zΩ])' + k + '(?![A-Za-zΩ])', 'g'), '$1 ' + SATUAN[k] + ' '); });
    return t
      .replace(/([A-Za-z]) ?²/g, '$1 persegi').replace(/([A-Za-z]) ?³/g, '$1 kubik').replace(/(^|[^A-Za-z])m(?= (?:persegi|kubik)|²|³)/g, '$1meter ')
      .replace(/(\d)\s?([VAWJNmsgC])(?![A-Za-z\d'’-])/g, function (_, a, b) { return a + ' ' + SESUDAH_ANGKA[b]; })
      .replace(/(meter|milimeter|sentimeter|kilometer) ?²/g, '$1 persegi').replace(/meter ?³/g, 'meter kubik')
      .replace(/⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, function (x) { return ' pangkat ' + x.replace('⁻', 'minus ').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, function (c) { return ANGKA.indexOf(c); }); })
      .replace(/Rp\s?(\d[\d.,]*\d|\d)((?: (?:ribu|juta|miliar|triliun))?)/g, '$1$2 rupiah')
      .replace(/°\s?C\b/g, ' derajat Celsius').replace(/°/g, ' derajat ').replace(/\bCO2(?!\d)/g, 'C O dua').replace(/\bK3\b/g, 'K tiga')
      .replace(/%/g, ' persen').replace(/&/g, ' dan ').replace(/√/g, ' akar ').replace(/\^/g, ' pangkat ')
      .replace(/(\d)\s*–\s*(\d)/g, '$1 sampai $2').replace(/ – |—/g, ', ').replace(/–/g, ' ').replace(/(^|[^\d.,-])(\d[\d.,]*)\s*-\s*(\d[\d.,]*)(?!\d*-\d)/g, '$1$2 sampai $3').replace(/⁻/g, ' minus ')
      .replace(/±/g, ' kurang lebih ').replace(/≈/g, ' kira-kira ').replace(/≥/g, ' paling sedikit ').replace(/≤/g, ' paling banyak ').replace(/∝/g, ' sebanding dengan ')
      .replace(/→/g, ', lalu ').replace(/×/g, ' kali ').replace(/÷/g, ' dibagi ').replace(/=/g, ' sama dengan ')
      .replace(/([\d)a-z])\s+[−-]\s+(?=[\d(a-zA-Z])/g, '$1 dikurangi ').replace(/−\s?(?=\d)/g, ' minus ').replace(/−/g, ' minus ').replace(/\s\+\s/g, ' ditambah ').replace(/\+(?=\d)/g, ' plus ')
      .replace(/[φπηΣσΔδθαρβκτωζεχγλ½ⁿ$€″µᵢₙ]/g, function (c) { return ' ' + HURUF[c] + ' '; }).replace(/[\u0304\u0307′]/g, '').replace(/ȳ/g, 'y rata-rata').replace(/ṁ/g, 'm')
      .replace(/ ?<(?=[\d ])/g, ' lebih kecil dari ').replace(/ ?>(?=[\d ])/g, ' lebih besar dari ').replace(/\+/g, ' plus ')
      .replace(/(jam|watt|volt|ampere|rupiah|kilogram|gram|meter|ohm|persen|joule|persegi|kubik|juta|ribu|miliar|triliun)\s*\/\s*(?=[a-z])/g, '$1 per ').replace(/([A-Z\d])\/(?=[A-Z])/g, '$1 ').replace(/(\d)\s*\/\s*(\d)/g, '$1 per $2').replace(/\s*\/\s*/g, ' atau ')
      .replace(/[“”"«»‘\[\]()|·…®]/g, function (c) { return /[()|·…\[\]]/.test(c) ? ', ' : ' '; })
      .replace(/\s+([,.;:?!])/g, '$1').replace(/,\s*(?=[.,;:?!])/g, '').replace(/^[\s,]+/, '').replace(/\s+/g, ' ').replace(/, *$/, '').trim();
  }
  // Potongan pendek: sebagian peramban berhenti sendiri pada ucapan yang panjang.
  function potong(t) {
    var a = [];
    (String(t).replace(/\s+/g, ' ').match(/[^.?!]+(?:[.?!](?=\S)[^.?!]*)*[.?!]*\s*/g) || []).forEach(function (k) {
      k = k.trim(); while (k.length > 190) { var p = k.lastIndexOf(', ', 185); if (p < 60) p = k.lastIndexOf(' ', 185); if (p < 1) break; a.push(k.slice(0, p + 1).trim()); k = k.slice(p + 1).trim(); } if (k) a.push(k);
    });
    return a;
  }
  // Semua yang dibacakan pada satu slide. Angka = jeda berpikir (milidetik).
  function naskah(s) {
    var tt = function (x) { return /[.?!:]$/.test(x) ? x : x + '.'; }, a = [tt(s.h)];
    if (s.t === 'cek') return [tt(s.h), s.q, 'Coba jawab dulu.', 5000, 'JAWAB', s.a];
    if (s.sub) a.push(tt(s.sub));
    if (s.catatan) return a.concat(s.catatan.map(tt));
    if (s.t === 'soal') return a.concat(tt(s.soal), s.langkah.map(function (x, i) { return 'Langkah ' + (i + 1 + (s.mulai || 0)) + '. ' + tt(x); }), s.hasil ? ['Jadi, ' + tt(s.hasil)] : []);
    if (s.t === 'tabel') return a.concat(s.rows.map(function (b) { return tt(b[0]) + ' ' + b.slice(1).map(function (x, j) { return s.head[j + 1] + ': ' + tt(x); }).join(' '); }));
    if (s.t === 'banding') return a.concat(s.baris.map(function (b) { return b[0] + '. ' + s.kiri + ': ' + tt(b[2]) + ' ' + s.kanan + ': ' + tt(b[4]); }));
    return a.concat((s.isi || []).map(function (x) { return tt(x[1]) + (x[2] ? ' ' + tt(x[2]) : ''); }), (s.p || s.poin || []).map(function (x) { return tt(x[0]) + ' ' + tt(x[1]); }), s.ket && !Array.isArray(s.ket) ? [tt(s.ket)] : []);
  }
  var kata = function (t) { return (String(t).toLowerCase().match(/[a-z\d]{4,}/g) || []); };
  // Pilihan gambar yang paling cocok dengan kalimat; -1 bila tidak ada yang jelas.
  function cocok(kalimat, pilihan) {
    var k = kata(kalimat), t = 0, n = -1;
    pilihan.forEach(function (p, i) { var q = kata(p), x = k.filter(function (w, j) { return q.indexOf(w) >= 0 && k.indexOf(w) === j; }).length; if (x > t) { t = x; n = i; } });
    return t >= 2 ? n : -1;
  }

  g.esaSuara = function (o) {
    var synth = g.speechSynthesis, jalan = false, giliran = 0, slideAktif = -1, posisi = 0, jam = 0, ucapan = null;
    var nilai = function (v) { return (/natural|neural|online/i.test(v.name) ? 4 : 0) + (/google|enhanced|premium/i.test(v.name) ? 2 : 0) + (v.default ? 1 : 0); };
    var pengisi = function () { var v = []; try { v = synth ? synth.getVoices() : []; } catch (e) {} return Array.prototype.filter.call(v, function (x) { return /^(id|in)([-_]|$)/i.test(x.lang); }).sort(function (a, b) { return nilai(b) - nilai(a); })[0] || null; };
    pengisi();
    var diam = function () { giliran++; clearTimeout(jam); ucapan = null; try { if (synth) synth.cancel(); } catch (e) {} };
    var atur = function (ya) { jalan = ya; o.tampak(ya); };
    function henti() { if (!jalan) return; diam(); atur(false); }
    function gagal(sebab) { diam(); atur(false); o.pesan(sebab); }
    function ucap(t, v, n, lanjut) {
      var u = ucapan = new SpeechSynthesisUtterance(lafal(t)), bunyi = false;
      u.voice = v; u.lang = v.lang.replace('_', '-').replace(/^in/i, 'id'); u.rate = 1;
      u.onstart = function () { bunyi = true; }; u.onend = function () { if (n === giliran) lanjut(); };
      u.onerror = function () { if (n === giliran) gagal('gagal'); };
      try { synth.speak(u); } catch (e) { return gagal('gagal'); }
      jam = setTimeout(function () { if (!bunyi && n === giliran) gagal('gagal'); }, 6000);
    }
    function baca() {
      diam(); var n = giliran, v = pengisi(); if (!v) return gagal('kosong');
      if (slideAktif !== o.nomor()) { slideAktif = o.nomor(); posisi = 0; }
      var s = o.slide(), a = [], pil = Array.isArray(s.ket) && s.t === 'gambar' ? s.ket.map(function (x, i) { return o.label(s)[i] + ' ' + x; }) : s.t === 'varian' ? s.v.map(function (x) { return x[0] + ' ' + x[1] + ' ' + x[2]; }) : [];
      naskah(s).forEach(function (x) { a = a.concat(typeof x === 'number' || x === 'JAWAB' ? [x] : potong(x)); });
      if (posisi >= a.length) posisi = 0;
      (function maju() {
        if (n !== giliran) return; clearTimeout(jam);
        if (posisi >= a.length) { jam = setTimeout(function () { if (n !== giliran) return; if (!o.lanjut()) { posisi = 0; atur(false); } }, 900); return; }
        var x = a[posisi], berikut = function () { posisi++; maju(); };
        if (x === 'JAWAB') { o.jawab(); return berikut(); }
        if (typeof x === 'number') { jam = setTimeout(berikut, x); return; }
        if (pil.length && posisi) { var c = cocok(x, pil); if (c >= 0) o.sorot(c); }
        ucap(x, v, n, berikut);
      })();
    }
    function saklar() {
      if (jalan) return henti();
      if (!synth || typeof SpeechSynthesisUtterance !== 'function') return o.pesan('kosong');
      atur(true); if (pengisi()) return baca();
      // Sebagian peramban baru menyediakan daftar suara setelah diminta.
      var n = ++giliran; jam = setTimeout(function () { if (n === giliran) baca(); }, 1500);
    }
    g.addEventListener('pagehide', henti);
    document.addEventListener('visibilitychange', function () { if (document.hidden) henti(); });
    // Di halaman modul, bingkai PPT disembunyikan saat pindah tab.
    if (g.IntersectionObserver) new IntersectionObserver(function (e) { var f = null; try { f = g.frameElement; } catch (x) {} if (!e[e.length - 1].isIntersecting && f && !f.getClientRects().length) henti(); }).observe(document.body);
    return { saklar: saklar, henti: henti, ganti: function () { if (jalan) baca(); }, jalan: function () { return jalan; } };
  };
  g.ESA_SUARA = { lafal: lafal, potong: potong, naskah: naskah, cocok: cocok };
})(window);
