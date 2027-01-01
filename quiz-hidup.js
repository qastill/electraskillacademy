/* Kuis bergambar dan beranimasi.
 *
 *   1. Gambar  : tiap soal mendapat adegan kecil dari pustaka ppt-gambar.js.
 *                Dipilih dari kalimat soalnya saja. Gambar yang kata kuncinya
 *                muncul di sebagian pilihan jawaban dibuang, supaya gambar
 *                tidak pernah menunjuk ke salah satu pilihan.
 *   2. Baterai : terisi satu ruas tiap jawaban benar, dengan garis batas lulus.
 *   3. Efek    : percikan dan bunyi saat benar, getar saat salah, hitungan
 *                benar beruntun. Aturan dan skor kuis tidak berubah.
 */
(function (g) {
  'use strict';
  // gambar: kata kunci. Urutan = kekhususan: yang paling khas di atas.
  var ATURAN = [
    // Benda dan alat yang khas
    'kilnsemen:kiln|semen', 'klinker:klinker', 'bajacair:baja cair|peleburan|arc furnace', 'tanur:tungku|tanur|furnace|oven', 'hrsg:hrsg|heat recovery', 'steamtrap:steam trap', 'menaradingin:cooling tower|menara pendingin', 'chiller:chiller|refrigeran|refrigerasi', 'pompakalor:pompa kalor|heat pump', 'kondensor:kondensor|kondensasi', 'penukar:penukar panas|penukar kalor|heat exchanger|ekonomizer|economizer', 'bundelpipa:superheater|pipa boiler', 'boiler:boiler|ketel uap|pltu', 'kompresor:kompresor|udara bertekanan|udara tekan|compressed air', 'saluranudara:ducting|saluran udara', 'kipas:kipas|fan|blower|ventilasi|exhaust', 'pompa:pompa', 'vfd:vsd|vfd|variable speed|drive|inverter motor', 'plc:plc|ladder|ppc|kontroler|controller|emS|rtu', 'layar:scada|hmi|dcim', 'robot:robot|aktuator',
    'kameratermal:termografi|inframerah|kamera termal', 'luxmeter:lux|pencahayaan|penerangan', 'osiloskop:osiloskop|power quality|kualitas daya|power analyzer', 'gelombang:harmonisa|thd|distorsi|gelombang|sinus|ripple|flicker', 'multimeter:multimeter|megger|tahanan isolasi|insulation resistance', 'tangampere:tang ampere|clamp meter', 'anemometer:anemometer|kecepatan angin', 'flowmeter:flow meter|flowmeter|laju alir|debit', 'termokopel:termokopel|rtd', 'ct:transformator arus|trafo arus|ct', 'relai:relai|relay|proteksi|selektivitas|koordinasi proteksi|ansi', 'pms:pemisah|pms|disconnector', 'pemutus:pmt|circuit breaker|pemutus tenaga|pemutus daya|kapasitas pemutusan', 'vcb:vcb', 'mcb:mcb|mccb', 'rcd:rcd|elcb|gpas|gawai proteksi arus sisa|arus sisa|arus bocor', 'sekring:sekring|sekering|fuse', 'spd:spd|surge|arester|arrester', 'penangkal:penangkal petir|proteksi petir', 'petir:petir|sambaran', 'pembumian:pembumian|grounding|elektrode bumi|elektroda bumi|pentanahan|ditanahkan|pe', 'busway:busbar|busway|rel daya', 'panel:panel|phb|papan hubung bagi|switchgear|kubikel', 'kontaktor:kontaktor', 'ats:ats|sts|saklar transfer', 'saklar:saklar|sakelar', 'stopkontak:kotak kontak|stopkontak|kkb', 'kabel:kabel|penghantar|konduktor|khа|kha', 'menara:sutt|sutet|transmisi|tower|isolator|sutm|saluran udara tegangan', 'gardu:gardu|switchyard', 'trafo:trafo|transformator|transformer', 'generator:generator|alternator|eksitasi|avr', 'genset:genset|diesel|pltd', 'rotor:rotor|stator|slip', 'motor:motor induksi|motor listrik|motor|star-delta|bintang-segitiga', 'kapasitor:kapasitor|faktor daya|daya reaktif|kvar|cos φ|cosφ', 'induktor:induktor|reaktor shunt|induktansi|lilitan|kumparan', 'dioda:dioda|diode', 'tiristor:tiristor|scr|igbt|mosfet|penyearah',
    'selretak:mikro retak|microcrack|retak sel|hotspot|hot spot', 'mc4:mc4', 'surya:plts|modul surya|panel surya|fotovoltaik|photovoltaic|pv|string|larik|kwp|solar', 'matahari:iradiasi|matahari|irradiance|radiasi surya|psh', 'inverter:inverter|grid-forming|grid-following|pcs', 'bess:bess|penyimpanan energi|energy storage', 'ups:ups', 'baterai:baterai|battery|lfp|nmc|litium|lithium|soc|dod|bms|sel baterai', 'angin:pltb|turbin angin|angin', 'turbin:turbin', 'rodagila:inersia|inertia|rocof', 'elektroliser:elektroliser|elektrolisis|electrolyzer', 'selbahanbakar:sel bahan bakar|fuel cell|fcev', 'tangkih2:tangki hidrogen|tabung hidrogen', 'h2:hidrogen|hydrogen|h2|h₂', 'nh3:amonia|ammonia|nh₃|nh3', 'ch4:metana|gas alam|gas bumi|lng|cng|ch₄', 'tangkico2:penangkapan karbon|penyimpanan karbon|ccs|ccus|co₂ superkritis', 'kolom:absorber|stripper|amina|desorpsi|fgd', 'membran:membran', 'co2:co₂|co2|emisi|karbon|gas rumah kaca|grk|scope|dekarbonisasi|net zero',
    'pltn:-', 'fisi:fisi|uranium|neutron|reaksi berantai', 'batangkendali:batang kendali', 'reaktor:pltn|nuklir|reaktor|teras', 'dosimeter:dosimeter|dosis|milisievert|msv', 'radiasi:radiasi|radioaktif|peluruhan', 'fumarol:fumarol|manifestasi', 'sumur:sumur|pengeboran|wellhead|reservoir', 'gunung:panas bumi|geotermal|geothermal|pltp', 'rig:migas|rig|offshore|lepas pantai', 'separator:separator', 'katup:katup|valve', 'tangki:tangki', 'drumlimbah:limbah b3|b3', 'ipal:ipal|air limbah|bod|cod', 'mikroba:bakteri|mikroba|anaerob', 'digester:digester|biogas', 'sapi:kotoran|ternak', 'insinerator:insinerator|pltsa|waste to energy', 'pelet:pelet', 'karung:pupuk|urea', 'pohon:biomassa|cangkang|kayu|hutan', 'sampah:sampah|rdf|limbah padat|limbah', 'cerobong:cerobong|flue gas|gas buang|stack', 'debu:debu|partikulat|pm2.5|pm10|abu',
    'ccs2:ccs2|chademo|combo', 'type2:type 2|konektor ev', 'spklu:spklu|evse|charger|pengisian daya|stasiun pengisian|ocpp|pengisian cepat|home charging', 'bus:-', 'motorlistrik:sepeda motor', 'mobil:kendaraan|mobil|ev|bev|phev|obc', 'truk:truk|trailer|angkutan', 'kapal:kapal|pelabuhan|maritim', 'gpu:gpu|rak gpu', 'server:server|rak|it load', 'datacenter:data center|pusat data|pue|tier', 'komporinduksi:kompor|memasak', 'ac:tata udara|hvac|ac ruang|ahu|pengondisian', 'kulkas:kulkas|cold storage|pendingin makanan', 'led:led', 'tabunglampu:lampu tl|balas|ballast', 'lampu:lampu|luminer', 'rumahsakit:rumah sakit|klinik|medis', 'sekolah:sekolah|kampus|universitas', 'rumah:rumah|rumah tangga|instalasi rumah', 'pulau:pulau|off-grid|microgrid|mikrogrid|terisolasi|rote',
    // Keselamatan
    'loto:loto|lockout|tagout|gembok|energi berbahaya', 'setrum:tersengat|tersetrum|sengatan|tegangan sentuh|tegangan langkah|kejut listrik|busur api|arc flash', 'scba:scba|gas beracun', 'beracun:beracun|sf6|sf₆|toksik', 'tripod:ruang terbatas|confined', 'harness:ketinggian|harness|jatuh|perancah|tangga', 'apar:apar|pemadam|kebakaran|memadamkan', 'api:api|terbakar|ledakan|thermal runaway|mudah menyala', 'evakuasi:evakuasi|titik kumpul', 'ambulans:korban|pertolongan|cpr|p3k', 'sarung:sarung tangan|apd|alat pelindung', 'helm:k3|keselamatan|kecelakaan', 'darurat:darurat|emergency', 'alarm:alarm|gangguan|trip', 'bahaya:risiko|bahaya|hazard|jsa|hirarc',
    // Dokumen, ekonomi, manajemen
    'kontrak:kontrak|ppa|pjbl|epc', 'bank:pinjaman|bank|pembiayaan|dscr|utang|kredit', 'dolar:usd|dolar|kurs', 'uang:biaya|tarif|rupiah|rp|investasi|capex|opex|harga|pendapatan|anggaran', 'untung:npv|irr|payback|penghematan|hemat|keuntungan', 'hukum:undang-undang|uu|perpres|permen|peraturan|regulasi|izin|grid code', 'sertifikat:sertifikat|sertifikasi|akreditasi|iso|sni|standar|iec|puil', 'papanperiksa:daftar periksa|checklist|inspeksi|temuan|audit', 'target:target|sasaran|enpi|baseline|enb|garis dasar', 'kue:pareto|pangsa|porsi|persentase|seu', 'rapat:rapat|pemangku kepentingan|manajemen puncak|tim energi|komitmen', 'megafon:komunikasi|sosialisasi|kampanye', 'kalender:jadwal|tahunan|bulanan|periode', 'kunci:pemeliharaan|perawatan|perbaikan|torsi|mengencangkan|maintenance', 'sandi:siber|cyber|kata sandi|firewall', 'awandata:cloud|iot|data logger', 'komputer:simulasi|pemodelan|model|perangkat lunak|software|digital twin|algoritma|machine learning', 'satelit:satelit|cuaca|meteorologi', 'grafik:prakiraan|peramalan|forecast|regresi|tren|kurva|profil beban|grafik|load factor|faktor beban',
    // Umum
    'termometer:suhu|temperatur|panas|kalor|termal', 'tekanan:tekanan|bar|kpa|vakum', 'uap:uap|steam', 'dingin:pendinginan|dingin', 'air:air|plta|hidro|waduk', 'pipa:pipa|aliran', 'volt:tegangan|volt|kv', 'ampere:arus|ampere', 'meter:kwh|meter energi|konsumsi energi|energi listrik|pemakaian|intensitas energi', 'grid:jaringan|grid|interkoneksi|sistem tenaga|frekuensi|penyaluran', 'pembangkit:pembangkit|pembangkitan|kapasitas terpasang', 'pabrik:pabrik|industri|produksi', 'gedung:gedung|bangunan|kantor', 'kota:kota|pelanggan|beban', 'teknisi:teknisi|operator|petugas|pekerja|montir', 'insinyur:insinyur|engineer|perancang|auditor|konsultan', 'jam:waktu|durasi|jam', 'meter:daya|watt|kw|mw', 'dokumen:laporan|dokumen|data|catatan', 'petir:listrik|energi'
  ].map(function (s) { var p = s.indexOf(':'), k = s.slice(p + 1).split('|').sort(function (a, b) { return b.length - a.length; }); return [s.slice(0, p), new RegExp('(?:^|[^a-z\\d₀-₉])(?:' + k.map(function (x) { return x.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|') + ')(?:nya|mu)?(?![a-z\\d₀-₉])')]; }).filter(function (r) { return r[1].source.indexOf('(?:-)') < 0; });
  var polos = function (h) { return String(h == null ? '' : h).replace(/<[^>]*>/g, ' ').replace(/&[a-z]+;/g, ' ').toLowerCase(); };

  // Tiga gambar untuk satu soal: satu utama dan paling banyak dua pendamping.
  function pilihGambar(q, judul, dipakai) {
    var opsi = (q.opts || []).map(polos), hasil = [], nama = {};
    var boleh = function (re) { var n = opsi.filter(function (o) { return re.test(o); }).length; return !n || n === opsi.length; };
    var cari = function (teks, maks) { ATURAN.forEach(function (r) { if (hasil.length < maks && !nama[r[0]] && r[1].test(teks) && ATURAN.every(function (a) { return a[0] !== r[0] || boleh(a[1]); })) { nama[r[0]] = 1; hasil.push(r[0]); } }); };
    cari(polos(q.q), 3); cari(polos(q.caseText), 3); if (hasil.length < 2) cari(polos(judul), 2);
    if (!hasil.length) hasil.push(q.type === 'calc' ? 'kalkulator' : 'tanya');
    // Gambar utama jangan sama dengan soal sebelumnya bila ada pilihan lain.
    if (dipakai) { hasil.sort(function (a, b) { return (dipakai[a] || 0) - (dipakai[b] || 0); }); dipakai[hasil[0]] = (dipakai[hasil[0]] || 0) + 1; }
    return hasil;
  }
  g.ESA_KUIS_GAMBAR = { pilih: pilihGambar, aturan: ATURAN };
  if (!g.document) return;

  // ── Adegan ────────────────────────────────────────────────────────────
  var LATAR = [['#1f2a4d', '#2f6f8f'], ['#26224a', '#8a5a9c'], ['#123a3a', '#2f9a7f'], ['#33264a', '#b8743a']];
  function lukis(nama, i) {
    var w = LATAR[i % LATAR.length], x = nama.length === 1 ? [280] : nama.length === 2 ? [205, 372] : [280, 104, 456], u = nama.length === 2 ? [150, 116] : [158, 104, 104], id = 'qz' + i;
    var titik = ''; for (var k = 0; k < 9; k++) titik += '<circle class="qz-titik" cx="' + (30 + k * 63) + '" cy="' + (26 + (k * 47 + i * 31) % 130) + '" r="' + (2 + (k + i) % 3) + '" fill="#f3e2b8" style="animation-delay:-' + (k * .7) + 's"/>';
    return '<svg viewBox="0 0 560 190" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="' + id + '" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="' + w[1] + '"/><stop offset="1" stop-color="' + w[0] + '"/></radialGradient></defs><rect x="-700" width="1960" height="190" fill="url(#' + id + ')"/>' +
      '<circle cx="' + x[0] + '" cy="95" r="88" fill="#fff" opacity=".09" class="qz-napas"/>' + titik +
      nama.map(function (n, j) { return '<g transform="translate(' + (x[j] - u[j] / 2) + ' ' + ((j ? 104 : 94) - u[j] / 2) + ') scale(' + u[j] / 200 + ')"><g class="qz-' + (j ? 'teman' : 'utama') + '" style="animation-delay:-' + j * 1.3 + 's">' + g.esaGambar(n) + '</g></g>'; }).reverse().join('') + '</svg>';
  }
  var siap = null;
  function pustaka() {
    return siap || (siap = g.esaGambar ? Promise.resolve() : new Promise(function (ya, tidak) { var s = document.createElement('script'); s.src = '/ppt-gambar.js?v=2'; s.onload = ya; s.onerror = function () { siap = null; s.remove(); tidak(); }; document.head.appendChild(s); }));
  }
  g.esaPustakaGambar = pustaka; // dipakai juga pemandu.js
  // Dipanggil renderQuiz() sebelum soal pertama ditampilkan. Tempatnya dipesan
  // dulu, gambarnya menyusul, jadi susunan halaman tidak melompat.
  g.esaKuisHidup = function (soal, judul) {
    var dipakai = {}; beruntun = 0; lulusDikabari = false;
    var wadah = soal.map(function (q, i) {
      var it = document.getElementById('quiz-' + i), no = it && it.querySelector('.quiz-q-num'); if (!no || q.svg) return null;
      var d = document.createElement('div'); d.className = 'quiz-adegan'; d.setAttribute('aria-hidden', 'true'); d.dataset.gambar = pilihGambar(q, judul, dipakai).join(' '); no.after(d); return d;
    });
    pustaka().then(function () { wadah.forEach(function (d, i) { if (d && d.isConnected) d.innerHTML = lukis(d.dataset.gambar.split(' '), i); }); }, function () { wadah.forEach(function (d) { if (d) d.remove(); }); if (g.esaSoalPaskan) g.esaSoalPaskan(); });
    baterai();
  };

  // ── Baterai kemajuan ──────────────────────────────────────────────────
  var beruntun = 0, lulusDikabari = false;
  var soalDi = function () { return Array.prototype.slice.call(document.querySelectorAll('#quiz-list > .quiz-item')); };
  var benarkah = function (it) { return it.classList.contains('answered') && !it.querySelector('.quiz-option.wrong'); };
  function baterai() {
    var d = soalDi(), n = d.length, b = document.getElementById('quiz-baterai'); if (!b || !n) return { benar: 0, batas: 1, n: 0 };
    var benar = d.filter(benarkah).length, batas = Math.ceil(n * .695), ruas = b.querySelector('.qb-isi');
    if (ruas.children.length !== n) ruas.innerHTML = new Array(n + 1).join('<i></i>');
    Array.prototype.forEach.call(ruas.children, function (x, i) { x.className = (i < benar ? 'isi' : '') + (i === batas - 1 ? ' batas' : ''); });
    b.classList.toggle('lulus', benar >= batas); b.setAttribute('aria-label', 'Jawaban benar ' + benar + ' dari ' + n + ', batas lulus ' + batas);
    b.title = 'Benar ' + benar + ' dari ' + n + '. Lulus mulai ' + batas + ' benar.';
    return { benar: benar, batas: batas, n: n };
  }
  g.esaKuisBaterai = baterai;

  // ── Efek jawaban ──────────────────────────────────────────────────────
  var KUNCI = 'esa-kuis-suara', tenang = g.matchMedia && g.matchMedia('(prefers-reduced-motion: reduce)'), ctx = null;
  var senyap = function () { try { return localStorage.getItem(KUNCI) === 'mati'; } catch (e) { return false; } };
  function nada(daftar) {
    if (senyap()) return; var A = g.AudioContext || g.webkitAudioContext; if (!A) return;
    try {
      ctx = ctx || new A(); if (ctx.state === 'suspended') ctx.resume();
      daftar.forEach(function (x) { var o = ctx.createOscillator(), v = ctx.createGain(), t = ctx.currentTime + x[1]; o.type = x[3] || 'triangle'; o.frequency.value = x[0]; v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(.09, t + .015); v.gain.exponentialRampToValueAtTime(.0001, t + x[2]); o.connect(v); v.connect(ctx.destination); o.start(t); o.stop(t + x[2] + .02); });
    } catch (e) {}
  }
  var gerak = function (e, k, o) { if (e && e.animate && !(tenang && tenang.matches)) return e.animate(k, o); };
  function percik(e) {
    if (!e || !e.animate || (tenang && tenang.matches)) return; var r = e.getBoundingClientRect(), w = ['#e6c785', '#2fd1a5', '#5b8def', '#ff9f7a'];
    for (var i = 0; i < 18; i++) (function (i) {
      var p = document.createElement('span'), s = 7 + i % 3 * 3, a = -Math.PI * (.08 + .84 * (i / 17)), j = 70 + (i * 37) % 70; p.className = 'quiz-percik';
      p.style.cssText = 'left:' + (r.left + 30 + (r.width - 60) * (i / 17)) + 'px;top:' + (r.top + r.height / 2) + 'px;width:' + s + 'px;height:' + (i % 2 ? s : s * .5) + 'px;background:' + w[i % 4]; document.body.appendChild(p);
      p.animate([{ transform: 'none', opacity: 1 }, { transform: 'translate(' + Math.cos(a) * j + 'px,' + Math.sin(a) * j + 'px) rotate(200deg)', opacity: 1, offset: .55 }, { transform: 'translate(' + Math.cos(a) * j * 1.25 + 'px,' + (Math.sin(a) * j + 110) + 'px) rotate(420deg)', opacity: 0 }], { duration: 850 + i % 4 * 90, easing: 'cubic-bezier(.2,.7,.4,1)' }).onfinish = function () { p.remove(); };
    })(i);
  }
  var tunda = 0;
  function kabar(t) { var k = document.getElementById('quiz-kabar'); if (!k) return; k.textContent = t; k.classList.add('tampak'); clearTimeout(tunda); tunda = setTimeout(function () { k.classList.remove('tampak'); }, 2300); }

  document.addEventListener('click', function (e) {
    var s = e.target.closest && e.target.closest('#quiz-suara');
    if (s) { var m = !senyap(); try { localStorage.setItem(KUNCI, m ? 'mati' : 'nyala'); } catch (x) {} tombol(); if (!m) nada([[660, 0, .15]]); return; }
    var o = e.target.closest && e.target.closest('#quiz-list .quiz-option'); if (!o) return;
    var it = o.closest('.quiz-item'), pernah = it.classList.contains('answered'), lama = it.querySelector('.quiz-option.wrong') || (pernah && it.querySelector('.quiz-option.correct'));
    if (pernah && lama === o) return;
    // Setelah answerQuiz() menilai pilihannya.
    setTimeout(function () {
      var ok = benarkah(it), ad = it.querySelector('.quiz-adegan'), h = baterai(); if (!it.classList.contains('answered')) return;
      if (ok) {
        if (!pernah) beruntun++;
        nada(beruntun >= 3 && !pernah ? [[523, 0, .16], [659, .09, .16], [784, .18, .16], [1047, .27, .3]] : [[659, 0, .16], [988, .1, .28]]); percik(o);
        gerak(ad && ad.querySelector('.qz-utama'), [{ transform: 'none' }, { transform: 'translateY(-22px) scale(1.1)', offset: .35 }, { transform: 'translateY(0) scale(.96)', offset: .7 }, { transform: 'none' }], { duration: 700, easing: 'ease-out' });
        gerak(document.querySelector('#quiz-baterai i.isi:nth-child(' + h.benar + ')'), [{ transform: 'scaleY(.1)' }, { transform: 'scaleY(1.35)', offset: .6 }, { transform: 'none' }], { duration: 480, easing: 'ease-out' });
        if (h.benar >= h.batas && !lulusDikabari) { lulusDikabari = true; kabar(h.benar === h.n ? 'Semua benar!' : 'Baterai melewati batas lulus'); }
        else if (h.benar === h.n) kabar('Semua benar!'); else if (!pernah && beruntun >= 3) kabar(beruntun + ' benar beruntun');
      } else {
        beruntun = 0; if (h.benar < h.batas) lulusDikabari = false; nada([[220, 0, .18, 'sine'], [165, .13, .26, 'sine']]);
        gerak(o, [0, -9, 8, -6, 4, 0].map(function (x) { return { transform: 'translateX(' + x + 'px)' }; }), { duration: 420 });
        gerak(ad, [{ filter: 'none' }, { filter: 'grayscale(1) brightness(.7)', offset: .3 }, { filter: 'none' }], { duration: 900 });
      }
    }, 0);
  }, true);
  function tombol() { var b = document.getElementById('quiz-suara'); if (b) { b.setAttribute('aria-pressed', String(!senyap())); b.title = b.ariaLabel = senyap() ? 'Nyalakan bunyi kuis' : 'Matikan bunyi kuis'; } }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tombol); else tombol();
})(window);
