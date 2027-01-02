/* Pemandu: karakter engineer dari panggung beranda ikut masuk ke tiap langkah
   dan membimbing lewat balon kata.

   1. Slide sambutan satu layar (esaSambut) saat peserta mengklik masuk:
        academy : perjalanan alur kerja bidang itu (perjalanan.js) → isi tiap peran →
                  diharapkan bisa apa, pilih peran
        peran   : peran yang dipilih → isi peran itu → diharapkan bisa apa, mulai dari Teori
        bagian  : Teori atau Praktik peran itu → isinya satu per satu → cara mengerjakannya
      Berjalan sendiri; ketuk untuk maju, "Lewati" atau Esc untuk menutup.
      Halaman tujuannya sudah dibuka di belakang slide, jadi tidak ada waktu
      tunggu tambahan. Kunjungan berikutnya langsung ke slide isinya, dan
      dalam satu kunjungan slide yang sama tidak diulang.
      Slide "isi" (rinci) memuat semua modul Teori, lab Praktik, dan
      kemampuan yang diharapkan. Klik modul untuk melihat tujuannya. Slide ini
      menunggu, tidak maju sendiri, dan terbuka juga untuk yang belum bayar.
   2. Pemandu di halaman (esaPemandu): berdiri di atas kartu pilihan pada layar
      lebar; di HP, daftar modul, dan halaman modul ia di pojok kiri bawah dan
      balonnya menutup sendiri. Klik pemandu untuk memutar sambutannya lagi.

   3. Pemandu praktik (esaPemandu.praktik): dipanggil esaSimBuka() untuk semua lab.
      Slide pertama menjelaskan labnya untuk apa, slide kedua menyebut apa saja
      yang dikerjakan. Sesudah itu tokohnya pindah ke bilah atas lab dan
      membacakan langkah yang sedang dikerjakan satu per satu. Tujuannya dari
      data/lab-tujuan.js, langkahnya dari panel langkah lab itu, dari urutan kabel
      di papan rangkai, atau dari data/lab-pemandu.js.
   4. Balonnya juga dibacakan dalam bahasa Indonesia (speechSynthesis bawaan
      peramban, tanpa layanan luar dari kami). Tanpa suara Indonesia di perangkat,
      pemandu tetap tampil dengan teks saja: tidak pernah dibaca dengan suara
      bahasa lain. Tombol pengeras suara mematikannya dan pilihannya diingat.

   Teksnya dari data/sambutan.js (pengantar tiap Academy), peran dan unit kerja di
   kurikulum-peran.js, dan tujuan belajar di berkas materi tiap modul. Gambarnya dari esaKarakter (academy-lobby.js). */
(function () {
  'use strict';
  var KUNCI = 'esa-sambut-v1';
  var tenang = function () { return window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var pernah = (function () { try { return JSON.parse(localStorage.getItem(KUNCI)) || {}; } catch (e) { return {}; } })();
  var barusan = {};
  function catat(k) { barusan[k] = 1; pernah[k] = 1; try { localStorage.setItem(KUNCI, JSON.stringify(pernah)); } catch (e) {} }

  // "**tebal**" jadi <b>; tiap kata muncul bergantian seperti sedang diucapkan.
  function ucapkan(teks, dari) {
    var i = dari || 0;
    return String(teks).split('**').map(function (bagian, n) {
      var isi = bagian.split(/(\s+)/).map(function (k) { return /\S/.test(k) ? '<span class="pmd-kata" style="--i:' + (i++) + '">' + esc(k) + '</span>' : k; }).join('');
      return n % 2 ? '<b>' + isi + '</b>' : isi;
    }).join('');
  }
  var polos = function (teks) { return String(teks).replace(/\*\*/g, ''); };
  var jumlahKata = function (t) { return (polos(t).match(/\S+/g) || []).length; };
  var kecil = function (t) { return /^[A-Z][a-z]/.test(t) ? t.charAt(0).toLowerCase() + t.slice(1) : t; };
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
      .replace(/[–—]/g, ', ').replace(/\s*→\s*/g, ' ke ').replace(/["“”]/g, '').replace(/mm²/g, 'milimeter persegi').replace(/\((?:−|-)\)/g, ' minus').replace(/\(\+\)/g, ' plus').replace(/([A-Z\d])\/(?=[A-Z])/g, '$1 ').replace(/\s*\/\s*/g, ' atau ').replace(/\s+\+\s+/g, ' dan ').replace(/[()]/g, ', ').replace(/%/g, ' persen')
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
    if (senyap) { diamkan(); if (kini) kini.tanpaSuara(); } else if (kini) kini.ulangi(); else { var d = pemanduKini(); if (d) bicara(d, 1); }
  }
  // Berhenti bicara saat tab ditinggal, video diputar, atau halaman lain dibuka.
  document.addEventListener('visibilitychange', function () { if (document.hidden) { diamkan(); if (kini) kini.tanpaSuara(); } });
  window.addEventListener('pagehide', diamkan);
  // (Mengklik papan lab di dalam bingkai juga memicu blur; pemandunya tetap bicara.)
  window.addEventListener('blur', function () { if (lab) singkir(); else if (!kini) diamkan(); });
  // Begitu peserta mulai bekerja di papan, balonnya menyingkir supaya tidak menutupi angka.
  function singkir() { if (lab && lab.kotak && !kini) lab.kotak.classList.remove('is-buka'); }
  document.addEventListener('pointerdown', function (e) { if (lab && e.target.closest && e.target.closest('#sim-lab-board')) singkir(); }, true);
  var pemanduKini = function () { return document.querySelector('.pmd-lab') || document.querySelector('.pmd'); };

  /* ---------- Isi sambutan ---------- */
  var tema = function (t) { return (window.ESA_ACADEMY_THEMES || {})[t]; };
  var nama = function (t) { return (window.ACADEMY_NAMES || {})[t] || ''; };
  var peran = function (t, l) { return (window.esaPeranJalur ? window.esaPeranJalur(t) : []).find(function (p) { return p.id === l; }) || null; };
  var sebutan = function (t) { return t === 'S24' ? 'paket pelatihan' : t === 'S6' ? 'skema' : 'peran kerja'; };
  var naskah = function (t) { return (window.ESA_SAMBUTAN || {})[t] || {}; };
  var modulPeran = function (t, l) { return ((typeof CURRICULUM !== 'undefined' && CURRICULUM[t]) || []).filter(function (m) { return m.level === l && !m.giz; }); };
  var status = function (t, l) { return typeof window.esaStatusKelulusan === 'function' ? window.esaStatusKelulusan(t, l) : null; };
  var depan = function (judul) { return tanpaTitik(String(judul).split(':')[0]); };
  // Nama lab di katalog memakai singkatan gambar kerja; di sini dibuat terbaca.
  var namaLab = function (n) { return String(n).replace(/\s*—\s*Wiring\b/, ' (pengawatan)').replace(/\s*—\s*/g, ': ').replace(/(\d)\s*φ/g, '$1 fasa').replace(/\s*↔\s*/g, ' dan ').replace(/\s*→\s*/g, ' ke '); };
  function rangkai(d) { return d.length < 2 ? d.join('') : d.slice(0, -1).join(', ') + (d.length > 2 ? ',' : '') + ' dan ' + d[d.length - 1]; }
  function bisaPeran(t, l) {
    var p = peran(t, l) || {};
    return p.unit && p.unit.length ? p.unit.map(function (u) { return u.nama; }) : (naskah('peran')[t + '_' + l] || []);
  }
  // Semua lab yang tampil di halaman Praktik peran itu (sama dengan jumlah di kartunya).
  function labPeran(t, l) { return typeof window.esaAcademyPracticeDaftar === 'function' ? window.esaAcademyPracticeDaftar(t, l).map(function (x) { return { id: x.id, tingkat: x.tingkat, selesai: x.selesai, nama: namaLab(x.nama) }; }) : []; }
  var namaSaja = function (d) { return d.map(function (x) { return x.nama; }); };
  var dicoba = function () { try { return JSON.parse(localStorage.getItem('esa_lab_dibuka')) || {}; } catch (e) { return {}; } };
  // "21 modul teori dan 3 lab praktik"
  function takaran(t, l) {
    var n = labPeran(t, l).length;
    return modulPeran(t, l).length + ' modul teori' + (n ? ' dan ' + n + ' lab praktik' : '');
  }

  function isiAcademy(t, singkat) {
    var N = naskah(t), P = window.esaPeranJalur ? window.esaPeranJalur(t) : [];
    if (!tema(t) || !nama(t)) return null;
    var isi = { rinci: P.map(function (p) { return p.id; }), teks: 'Ada **' + P.length + ' ' + sebutan(t) + '** di sini. Ketuk namanya untuk melihat prospek kerja dan isi belajarnya.' };
    isi.ucap = isi.teks + ' ' + P.map(function (p) { return p.name + ', ' + takaran(t, p.id); }).join('. ') + '.';
    if (singkat) { isi.teks = 'Hai, ketemu lagi di **' + nama(t) + '**. Mau lanjut ke ' + sebutan(t) + ' yang mana?'; isi.ucap = ''; isi.alur = 1; isi.lanjut = 'Pilih ' + sebutan(t).split(' ')[0]; return [isi]; }
    return [
      { teks: 'Halo, selamat datang di **' + nama(t) + '**!', sambung: N.buka },
      isi,
      { teks: 'Kalau sudah selesai, kamu diharapkan bisa **' + N.bisa + '**.', sambung: 'Sekarang pilih dulu ' + sebutan(t) + ' yang paling cocok buatmu.', lanjut: 'Pilih ' + sebutan(t).split(' ')[0] }
    ];
  }
  function isiPeran(t, l, singkat) {
    var p = peran(t, l);
    if (!p) return null;
    var m = modulPeran(t, l), foto = window.esaSkemaCover ? window.esaSkemaCover(t, l) : '', st = status(t, l), bisa = bisaPeran(t, l), lab = labPeran(t, l);
    var isi = { rinci: [l], lanjut: 'Mulai belajar', teks: 'Ini prospek kerjanya. Isi belajarnya ada di tab **Teori** dan **Praktik**.' };
    isi.ucap = ucapProspek(t, l) + 'Di teori ada ' + m.length + ' modul, mulai dari ' + depan(m[0].title) + '. '
      + (lab.length ? 'Di praktik ada ' + lab.length + ' lab, misalnya ' + rangkai(namaSaja(lab).slice(0, 3)) + '. ' : '')
      + (bisa.length ? 'Nanti kamu diharapkan bisa ' + rangkai(bisa.slice(0, 3).map(kecil)) + '.' : '');
    if (singkat) {
      if (st && st.lengkap) return [{ foto: foto, teks: 'Semua kuis **' + p.name + '** sudah lulus. Sertifikatmu tinggal dibuka.' }];
      if (st && st.modulLulus) return [{ foto: foto, teks: 'Kamu sudah lulus ' + st.modulLulus + ' dari ' + st.modul.length + ' modul **' + p.name + '**. Yuk, lanjutkan **Teori**-nya.' }];
      isi.teks = '**' + p.name + '**: ' + takaran(t, l) + '. Ketuk modulnya kalau mau lihat isinya lagi.'; isi.ucap = ''; isi.tab = 'teori';
      return [isi];
    }
    isi.lanjut = '';
    return [
      { teks: 'Oke, kamu memilih **' + p.name + '**.', sambung: 'Isinya ' + takaran(t, l) + '. Kita lihat satu per satu, ya.', foto: foto },
      isi,
      { teks: 'Kalau sudah selesai, kamu diharapkan bisa ' + rangkai(bisa.slice(0, 3).map(function (x) { return '**' + kecil(x) + '**'; })) + '.',
        sambung: 'Mulainya dari Teori dulu. Setelah ' + m.length + ' kuis modulnya lulus, sertifikat pelatihanmu terbit.', lanjut: 'Mulai belajar' }
    ];
  }
  // Teori dan Praktik sebuah peran: apa ini → isinya satu per satu → caranya.
  // Kunjungan berikutnya cukup satu kalimat tentang posisi terakhir peserta.
  function isiBagian(t, l, b, singkat) {
    var p = peran(t, l), m = modulPeran(t, l), lab = labPeran(t, l), st = status(t, l), unit = p && p.unit ? p.unit.length : 0;
    if (!p) return null;
    if (b === 'teori' && m.length) {
      if (singkat) {
        var n = st ? st.modulLulus : 0;
        return [{ teks: st && st.lengkap ? 'Semua modul **Teori** sudah lulus. Boleh dibaca ulang, atau lanjut ke **Praktik**.'
          : n ? 'Kamu sudah lulus **' + n + ' dari ' + m.length + ' modul**. Lanjut dari yang bertanda, ya.' : 'Kita mulai dari modul pertama, **' + depan(m[0].title) + '**.' }];
      }
      return [
        { adegan: 'teori', teks: 'Ini bagian **Teori** untuk **' + p.name + '**.', sambung: 'Ada ' + m.length + ' modul' + (unit ? ' yang dibagi ke dalam ' + unit + ' unit kerja' : '') + '. Di sini kamu belajar dasarnya dulu, supaya paham alasannya sebelum mencoba sendiri.' },
        { rinci: [l], hanya: 'teori', teks: 'Ini semua modulnya. Ketuk satu modul untuk melihat **apa yang akan kamu bisa**.',
          ucap: 'Ini semua modulnya, mulai dari ' + depan(m[0].title) + ', sampai ' + depan(m[m.length - 1].title) + '. Ketuk satu modul untuk melihat apa yang akan kamu bisa.' },
        { teks: 'Caranya sama untuk **tiap modul**:', langkah: [['televisi', 'Tonton videonya', 'Bisa dijeda dan diulang'], ['buku', 'Baca materinya', 'Ada slide bergambar dan peta pikiran'], ['benar', 'Kerjakan kuisnya', '10 soal, lulus mulai nilai 70']],
          sambung: 'Boleh dicicil kapan saja. Begitu ' + m.length + ' kuisnya lulus, sertifikat pelatihanmu terbit.', lanjut: 'Mulai belajar' }
      ];
    }
    if (b === 'praktik' && lab.length) {
      var sudah = dicoba(), coba = lab.filter(function (x) { return x.selesai || sudah[x.id]; }).length;
      if (singkat) return [{ teks: coba >= lab.length ? 'Semua lab sudah pernah kamu coba. Ulangi yang mana saja, angkanya boleh kamu ubah.' : coba ? 'Kamu sudah mencoba **' + coba + ' dari ' + lab.length + ' lab**. Mau coba yang mana sekarang?' : 'Ada **' + lab.length + ' lab** yang bisa kamu coba. Mulai dari yang Dasar, ya.' }];
      var per = TINGKAT.map(function (x) { return [x[0], lab.filter(function (y) { return y.tingkat === x[0]; })]; }).filter(function (x) { return x[1].length; });
      return [
        { adegan: 'praktik', teks: 'Ini bagian **Praktik** untuk **' + p.name + '**.', sambung: 'Ada ' + lab.length + ' lab simulasi yang bisa kamu coba sendiri. Alatnya tidak sungguhan, jadi salah pun aman. Kamu bisa mengulang sesukamu.' },
        { rinci: [l], hanya: 'praktik', teks: 'Ini semua labnya, dan **apa yang kamu kuasai** di tiap lab.',
          ucap: 'Ini semua labnya. ' + per.map(function (x) { return 'Di tingkat ' + x[0].toLowerCase() + ' ada ' + x[1].length + ' lab, misalnya ' + x[1][0].nama; }).join('. ') + '.' },
        { teks: 'Caranya **gampang**:', langkah: [['target', 'Pilih satu lab', per.length > 1 ? 'Mulai dari tingkat ' + per[0][0] : 'Mulai dari nomor satu'], ['saklar', 'Coba dan ubah angkanya', 'Lihat sendiri apa yang terjadi'], ['benar', 'Uji pemahamanmu', 'Ada soal singkat di akhir tingkat']],
          sambung: 'Praktik ini pengayaan, jadi tidak menahan sertifikatmu. Kalau bingung di halaman labnya, tekan tombol Materi apa ini.', lanjut: 'Pilih lab' }
      ];
    }
    return null;
  }
  var TINGKAT = [['Dasar', 'kenali alat dan prinsipnya'], ['Menengah', 'terapkan pada rangkaian dan data nyata'], ['Lanjut', 'selesaikan kasus kerja utuh']];
  // Semua lab per tingkat; tujuannya menyusul dari data/lab-tujuan.js.
  function daftarLab(t, l) {
    var lab = labPeran(t, l), sudah = dicoba(), no = 0;
    return TINGKAT.map(function (x) {
      var d = lab.filter(function (y) { return y.tingkat === x[0]; });
      return d.length ? '<h4><b>' + x[0] + '</b>, ' + x[1] + '</h4><ul class="rnc-lab">' + d.map(function (y) {
        return '<li><i>' + (++no) + '</i><div><strong>' + esc(y.nama) + '</strong>' + (y.selesai || sudah[y.id] ? ' <em>sudah dicoba</em>' : '') + '<p data-lab="' + esc(y.id) + '">' + tujuanLab(y.id) + '</p></div></li>';
      }).join('') + '</ul>' : '';
    }).join('');
  }
  var tujuanLab = function (id) { var d = window.esaLabTujuan && window.esaLabTujuan(id); return d ? 'Kamu belajar tentang ' + esc(d[0]) + ', sampai menguasai ' + esc(d[1]) + '.' : ''; };
  function pasangTujuan(wadah) {
    if (!wadah.querySelector('[data-lab]:empty')) return;
    var isi = function () { wadah.querySelectorAll('[data-lab]:empty').forEach(function (x) { x.innerHTML = tujuanLab(x.dataset.lab); }); };
    if (window.esaLabTujuan) { isi(); return; }
    var s = document.createElement('script'); s.src = '/data/lab-tujuan.js?v=1'; s.onload = isi; document.head.appendChild(s);
  }

  /* ---------- Isi peran: modul Teori, lab Praktik, kemampuan ---------- */
  function daftarModul(t, l) {
    var p = peran(t, l) || {}, m = modulPeran(t, l), no = 0;
    var baris = function (x) {
      no++;
      return '<li><button type="button" class="rnc-modul" data-kode="' + esc(x.code) + '" aria-expanded="false"><i>' + no + '</i><span>' + esc(x.title) + '</span><b aria-hidden="true"></b></button><div class="rnc-tujuan" hidden></div></li>';
    };
    var kelompok = (p.unit || []).map(function (u, i) { return [u.nama, m.filter(function (x) { return x.unit === i; })]; });
    var sisa = m.filter(function (x) { return !(p.unit || [])[x.unit]; });
    if (sisa.length) kelompok.push([kelompok.length ? 'Modul lain' : '', sisa]);
    return kelompok.filter(function (k) { return k[1].length; }).map(function (k) { return (k[0] ? '<h4>' + esc(k[0]) + '</h4>' : '') + '<ul>' + k[1].map(baris).join('') + '</ul>'; }).join('');
  }
  // Prospek kerja (data/prospek.js): bekerja sebagai apa, di mana, dan apa yang perlu disiapkan.
  function prospek(t, l) {
    var A = (window.ESA_PROSPEK || {})[t], d = A && A[l];
    return d ? { butuh: A.butuh, tempat: A.tempat, jadi: d[0].split('|'), siap: d[1].split('|') } : null;
  }
  function ucapProspek(t, l) {
    var d = prospek(t, l);
    return d ? 'Nanti kamu bisa bekerja sebagai ' + rangkai(d.jadi).replace(/, dan (?=[^,]*$)/, ', atau ').replace(/\s*\(([^)]*)\)/g, '') + '. ' : '';
  }
  // Orang berjalan menuju empat tempat kerja; gambarnya menyusul dari ppt-gambar.js.
  function isiProspek(t, l) {
    var d = prospek(t, l), p = peran(t, l) || {}, orang = { A: 'manajer', E: 'insinyur' }[p.jenjang] || 'teknisi', gb = gambar;
    return '<div class="rnc-adegan quiz-adegan"><div class="rnc-orang" aria-hidden="true">' + gb(orang) + '</div><svg class="rnc-arus" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><path class="al" d="M0 5H100"/></svg><ul aria-label="Tempat kerja">'
      + d.tempat.map(function (x, i) { return '<li style="--i:' + i + '">' + gb(x[0]) + '<span>' + esc(x[1]) + '</span></li>'; }).join('') + '</ul></div>'
      + '<p class="rnc-butuh">' + esc(d.butuh) + '</p>'
      + '<div class="rnc-dua"><div><h4>Kamu bisa bekerja sebagai</h4><ul class="rnc-jadi">' + d.jadi.map(function (x, i) { return '<li style="--i:' + i + '">' + esc(x) + '</li>'; }).join('') + '</ul></div>'
      + '<div><h4>Yang perlu kamu siapkan</h4><ul class="rnc-siap">' + d.siap.map(function (x, i) { return '<li style="--i:' + i + '">' + esc(x) + '</li>'; }).join('') + '</ul></div></div>'
      + '<p class="rnc-catat">Syarat tiap perusahaan bisa berbeda. Kalau lowongannya meminta sertifikat kompetensi, ujiannya ada di lembaga sertifikasi dan terpisah dari sertifikat pelatihan Electra.</p>';
  }
  var gambar = function (n) { return '<span class="rnc-gb" data-gb="' + n + '">' + (window.esaGambar ? lukisGambar(n) : '') + '</span>'; };
  var lukisGambar = function (n) { return '<svg viewBox="0 0 200 200">' + window.esaGambar(n) + '</svg>'; };
  function pasangGambar(wadah) {
    if (!wadah.querySelector('.rnc-gb:empty') || !window.esaPustakaGambar) return;
    window.esaPustakaGambar().then(function () { wadah.querySelectorAll('.rnc-gb:empty').forEach(function (x) { x.innerHTML = lukisGambar(x.dataset.gb); }); }, function () {});
  }
  function isiPanel(t, l, tab) {
    var lab = labPeran(t, l), bisa = bisaPeran(t, l), titik = function (d) { return '<ul class="rnc-titik">' + d.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; };
    var bagian = prospek(t, l) ? [['prospek', 'Prospek<span> kerja</span>', '', isiProspek(t, l)]] : [];
    bagian.push(['teori', 'Teori', modulPeran(t, l).length + '<span> modul</span>', daftarModul(t, l)]);
    if (lab.length) bagian.push(['praktik', 'Praktik', lab.length + '<span> lab</span>', daftarLab(t, l)]);
    if (bisa.length) bagian.push(['bisa', 'Nanti bisa<span> apa</span>', '', '<h4>Kalau semuanya sudah kamu selesaikan, kamu diharapkan bisa:</h4>' + titik(bisa.map(kecil))]);
    var buka = bagian.some(function (x) { return x[0] === tab; }) ? tab : bagian[0][0];
    return '<div class="rnc-tab">' + bagian.map(function (x) { return '<button type="button" data-tab="' + x[0] + '" aria-pressed="' + (x[0] === buka) + '">' + x[1] + (x[2] ? ' <small>' + x[2] + '</small>' : '') + '</button>'; }).join('') + '</div>'
      + '<div class="rnc-gulir">' + bagian.map(function (x) { return '<section data-isi="' + x[0] + '"' + (x[0] !== buka ? ' hidden' : '') + '>' + x[3] + '</section>'; }).join('') + '</div>';
  }
  function panelRinci(t, daftar, buka, hanya) {
    var tab = daftar.length > 1 ? '<div class="rnc-peran">' + daftar.map(function (l, i) {
      return '<button type="button" data-peran="' + esc(l) + '" aria-pressed="' + !i + '">' + esc((peran(t, l) || {}).name) + '</button>';
    }).join('') + '</div>' : '';
    var bebas = typeof window.esaContentUnlocked === 'function' && window.esaContentUnlocked() ? '' : '<p class="rnc-bebas">Daftar ini bebas dilihat siapa saja, belum perlu bayar.</p>';
    return tab + '<div class="rnc-isi">' + (hanya ? '<div class="rnc-gulir" tabindex="0">' + (hanya === 'teori' ? daftarModul : daftarLab)(t, daftar[0]) + '</div>' : isiPanel(t, daftar[0], buka)) + '</div>' + bebas;
  }
  // Klik di dalam panel: ganti peran, atau buka tujuan satu modul.
  function klikPanel(t, e) {
    var b = e.target.closest('button'), wadah = e.target.closest('.smb-kalimat');
    if (!b) return;
    if (b.dataset.peran) {
      wadah.querySelectorAll('[data-peran]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      var l = b.dataset.peran;
      b.scrollIntoView({ block: 'nearest', inline: 'center' });
      wadah.querySelector('.rnc-isi').innerHTML = isiPanel(t, l); pasangGambar(wadah); pasangTujuan(wadah);
      suarakan(peran(t, l).name + '. ' + ucapProspek(t, l) + 'Yang dipelajari ada ' + takaran(t, l) + '. Nanti kamu diharapkan bisa ' + rangkai(bisaPeran(t, l).slice(0, 3).map(kecil)) + '.');
      return;
    }
    if (b.dataset.tab) {
      wadah.querySelectorAll('[data-tab]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      wadah.querySelectorAll('[data-isi]').forEach(function (x) { x.hidden = x.dataset.isi !== b.dataset.tab; });
      wadah.querySelector('.rnc-gulir').scrollTop = 0;
      return;
    }
    var isi = b.nextElementSibling, buka = b.getAttribute('aria-expanded') !== 'true', kode = b.dataset.kode;
    b.setAttribute('aria-expanded', String(buka)); isi.hidden = !buka;
    if (!buka || isi.dataset.siap) return;
    isi.textContent = 'Sebentar, sedang dibuka…';
    var m = ((typeof CURRICULUM !== 'undefined' && CURRICULUM[t]) || []).find(function (x) { return x.code === kode; });
    window.esaMuatMateri(m, kode, t, function () {
      var d = (window.MATERI_S6 || {})[kode];
      if (!d || !d.tujuan || !d.tujuan.length) { isi.textContent = 'Detailnya belum bisa dibuka. Coba lagi sebentar lagi.'; return; }
      isi.dataset.siap = 1;
      isi.innerHTML = '<p>Setelah modul ini, kamu bisa:</p><ul>' + d.tujuan.map(function (x) { return '<li>' + esc(kecil(x)) + '</li>'; }).join('') + '</ul>';
    });
  }

  /* ---------- Slide sambutan ---------- */
  var kini = null;
  function titikTengah(el) {
    var r = el && el.getBoundingClientRect && el.getBoundingClientRect();
    return r && r.width ? [r.left + r.width / 2, r.top + r.height / 2] : [innerWidth / 2, innerHeight / 2];
  }
  // Menutup layar sambutan: fokus kembali ke halaman, lalu layarnya menciut ke arah pemandu.
  function lepas(el, langsung, fokusLama) {
    var h = document.getElementById('jl-judul');
    if (h && h.offsetParent && !lab) h.focus({ preventScroll: true }); else if (fokusLama && fokusLama.focus) fokusLama.focus({ preventScroll: true });
    if (langsung || tenang() || !el.animate) { el.remove(); bicaraLagi(); return; }
    // Slide menciut ke arah pemandu di halaman, seolah tokohnya pindah ke sana.
    var o = titikTengah((pemanduKini() || document).querySelector('.pmd-orang')), R = Math.hypot(innerWidth, innerHeight), di = ' at ' + o[0] + 'px ' + o[1] + 'px)';
    el.classList.add('is-pergi');
    var g = el.animate([{ clipPath: 'circle(' + R + 'px' + di }, { clipPath: 'circle(0px' + di }], { duration: 620, easing: 'cubic-bezier(.6,0,.3,1)', fill: 'forwards' });
    g.onfinish = g.oncancel = function () { el.remove(); };
    setTimeout(bicaraLagi, 380);
  }
  function putarFokus(el, e) {
    var b = Array.prototype.filter.call(el.querySelectorAll('button'), function (x) { return x.offsetWidth && getComputedStyle(x).visibility !== 'hidden'; }), i = Array.prototype.indexOf.call(b, document.activeElement);
    e.preventDefault(); b[(i + (e.shiftKey ? b.length - 1 : 1)) % b.length].focus();
  }
  /* Perjalanan alur kerja Academy. Berkasnya baru dimuat di sini, tidak di beranda.
     Kalau gagal dimuat, sambutannya memakai slide biasa. */
  function muatAlur() {
    if (!muatAlur.janji) muatAlur.janji = Promise.all(['/perjalanan.css?v=1', '/data/perjalanan.js?v=1', '/perjalanan-gambar.js?v=1', '/perjalanan.js?v=1'].map(function (x) {
      return new Promise(function (ok, gagal) {
        var c = /\.css/.test(x), s = document.createElement(c ? 'link' : 'script');
        if (c) { s.rel = 'stylesheet'; s.href = x; } else s.src = x;
        s.onload = ok; s.onerror = gagal; document.head.appendChild(s);
      });
    })).catch(function (e) { muatAlur.janji = null; throw e; });
    return muatAlur.janji;
  }
  function jalan(t, asal) {
    if (!tema(t) || !nama(t) || !window.esaKarakter) return false;
    if (kini) kini.tutup(true);
    var T = tema(t), el = document.createElement('div'), p = titikTengah(asal), fokusLama = document.activeElement, mesin = null, jam = 0;
    el.className = 'smb pjl is-buka' + (tenang() ? ' is-tenang' : '');
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Alur kerja ' + nama(t));
    el.style.cssText = '--accent:' + T[0] + ';--gelap:' + T[1] + ';--x:' + Math.round(p[0]) + 'px;--y:' + Math.round(p[1]) + 'px';
    el.innerHTML = '<i class="smb-riak" aria-hidden="true"></i>' + tombolSuara() + '<div class="smb-kaki"><button type="button" class="smb-lewati">Lewati</button><div class="pjl-titik" role="group" aria-label="Titik perjalanan"></div><button type="button" class="smb-lanjut" hidden>Lanjut <span aria-hidden="true">→</span></button></div>';
    var sesi = kini = { tutup: tutup, ulangi: function () { if (mesin) mesin.ulangi(); }, tanpaSuara: function () {}, mesin: function () { return mesin; } };
    function beres() { if (kini !== sesi) return false; kini = null; clearTimeout(jam); if (mesin) mesin.henti(); diamkan(); document.removeEventListener('keydown', tombol, true); return true; }
    function tutup(langsung) { if (!beres()) return; document.documentElement.classList.remove('smb-buka'); lepas(el, langsung, fokusLama); }
    // Sesudah titik terakhir: isi tiap peran, lalu pilih peran.
    function selesai(dariAwal) { if (!beres()) return; putar(t, dariAwal ? isiAcademy(t) : isiAcademy(t).slice(1), asal); setTimeout(function () { el.remove(); }, 240); }
    function tombol(e) {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); tutup(); }
      else if (e.key === 'Tab') putarFokus(el, e);
      else if (mesin && (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'PageDown')) { e.preventDefault(); mesin.maju(); }
      else if (mesin && (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp')) { e.preventDefault(); mesin.mundur(); }
    }
    el.addEventListener('click', function (e) {
      if (e.target.closest('.pmd-suara')) saklar(); else if (e.target.closest('.smb-lewati')) tutup();
      else if (mesin && e.target.closest('.smb-lanjut,.pjl-gulir')) mesin.maju();
    });
    document.addEventListener('keydown', tombol, true);
    document.documentElement.classList.add('smb-buka');
    document.body.appendChild(el);
    el.querySelector('.smb-lewati').focus({ preventScroll: true });
    jam = setTimeout(function () { selesai(true); }, 7000);
    muatAlur().then(function () {
      if (kini !== sesi) return;
      clearTimeout(jam);
      if (!(window.ESA_PERJALANAN || {})[t]) { selesai(true); return; }
      mesin = window.esaPerjalanan.mulai(el, t, { tema: T, nama: nama(t), tenang: tenang(), esc: esc, ucapkan: ucapkan, jumlahKata: jumlahKata, rangkai: rangkai, suarakan: suarakan, diamkan: diamkan, sesi: sesi, selesai: function () { selesai(); } });
      el.querySelector('.smb-lanjut').focus({ preventScroll: true });
    }).catch(function () { selesai(true); });
    return true;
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
    var balon = el.querySelector('.smb-balon'), tokoh = el.querySelector('.smb-tokoh'), titik = el.querySelectorAll('.smb-titik i'), lanjut = el.querySelector('.smb-lanjut'), mulai = 0, fokusLama = document.activeElement;

    function maju() {
      if (ke + 1 >= adegan.length) { ke = adegan.length; tutup(); return; }
      ke++; tampilkan();
    }
    function tampilkan() {
      clearTimeout(jam);
      var a = adegan[ke], langkah = (a.langkah || []).map(function (x) { return x[1] + ', ' + x[2].charAt(0).toLowerCase() + x[2].slice(1); }).join('. '), n = jumlahKata(a.teks + ' ' + langkah + ' ' + (a.sambung || '')), berhenti = diam || !!a.rinci || !!a.daftar;
      balon.innerHTML = '<div class="smb-kalimat' + (a.rinci ? ' is-rinci' : '') + '">'
        + (a.adegan && window.esaAdeganBagian ? window.esaAdeganBagian(a.adegan, t) : '')
        + (a.foto ? '<span class="smb-foto" aria-hidden="true">' + a.foto + '</span>' : '')
        + (a.rinci ? '<span class="smb-wajah" aria-hidden="true">' + window.esaKarakter.wajah(t) + '</span>' : '')
        + '<p>' + ucapkan(a.teks) + '</p>'
        + (a.alur ? '<button type="button" class="smb-alur">Lihat lagi alur kerjanya</button>' : '')
        + (a.langkah ? '<ol class="smb-langkah quiz-adegan">' + a.langkah.map(function (x, i) { return '<li style="--i:' + i + '"><span class="smb-lk" aria-hidden="true">' + gambar(x[0]) + '</span><strong>' + esc(x[1]) + '</strong><span>' + esc(x[2]) + '</span></li>'; }).join('') + '</ol>' : '')
        + (a.daftar ? '<ol class="smb-kerja" tabindex="0">' + a.daftar.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' : '')
        + (a.sambung ? '<p class="smb-sambung">' + ucapkan(a.sambung, jumlahKata(a.teks)) + '</p>' : '')
        + (a.rinci ? panelRinci(t, a.rinci, a.tab, a.hanya) : '') + '</div>';
      el.classList.toggle('is-rinci', !!a.rinci); pasangGambar(balon); if (a.rinci) pasangTujuan(balon);
      lanjut.firstChild.nodeValue = (a.lanjut || 'Lanjut') + ' ';
      titik.forEach(function (x, i) { x.className = i < ke ? 'is-lewat' : i === ke ? 'is-kini' : ''; });
      tokoh.classList.add('is-bicara');
      // Waktu tayang mengikuti panjang teks (± 0,25 detik per kata).
      var bicara = n * 190, lama = 1000 + n * 250;
      var giliran = ++mulai, masih = function () { return kini === sesi && giliran === mulai; };
      var tanpaSuara = function () {
        if (!masih()) return;
        el.classList.remove('is-suara'); el.style.setProperty('--lama', lama + 'ms');
        setTimeout(function () { if (masih()) tokoh.classList.remove('is-bicara'); }, bicara);
        clearTimeout(jam); if (!berhenti) jam = setTimeout(maju, lama);
      };
      sesi.tanpaSuara = tanpaSuara;
      // Dengan suara, adegan berganti setelah kalimatnya selesai dibacakan.
      var ucap = a.ucap || a.teks + ' ' + (langkah ? langkah + '. ' : '') + (a.sambung || ''), kira = 900 + jumlahKata(ucap) * 430;
      if (suarakan(ucap, null, function (hasil) {
        if (hasil !== 'ya') { tanpaSuara(); return; }
        if (!masih()) return;
        tokoh.classList.remove('is-bicara');
        clearTimeout(jam); if (!berhenti) jam = setTimeout(maju, 650);
      })) {
        el.classList.add('is-suara'); el.style.setProperty('--lama', kira + 'ms');
        // Jaga-jaga bila peramban tidak pernah mengabari ucapannya selesai.
        if (!berhenti) jam = setTimeout(maju, kira * 2 + 4000);
      } else tanpaSuara();
    }
    function tutup(langsung) {
      if (kini !== sesi) return;
      kini = null; mulai++; clearTimeout(jam); diamkan();
      document.removeEventListener('keydown', tombol, true);
      document.documentElement.classList.remove('smb-buka');
      lepas(el, langsung, fokusLama);
    }
    function tombol(e) {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); tutup(); return; }
      if (e.key === 'ArrowRight') { e.preventDefault(); maju(); return; }
      if (e.key !== 'Tab') return;
      putarFokus(el, e);
    }
    var sesi = kini = { tutup: tutup, ulangi: tampilkan };
    el.addEventListener('click', function (e) { if (e.target.closest('.pmd-suara')) saklar(); else if (e.target.closest('.smb-alur')) window.esaSambut.academy(t, e.target, true); else if (e.target.closest('.smb-kalimat.is-rinci')) klikPanel(t, e); else if (e.target.closest('.smb-lewati')) tutup(); else if (!e.target.closest('.smb-kerja')) maju(); });
    document.addEventListener('keydown', tombol, true);
    document.documentElement.classList.add('smb-buka');
    document.body.appendChild(el);
    el.querySelector('.smb-lanjut').focus({ preventScroll: true });
    maju();
    return true;
  }
  // Pertama kali: lengkap. Kunjungan berikutnya: satu slide. Sesudah itu diam.
  function sekali(kunci, lengkap, singkat, t, asal, ulang) {
    if (barusan[kunci] && !ulang) return false;
    var a = pernah[kunci] && !ulang ? (singkat ? singkat() : null) : lengkap();
    if (!a) return false;
    var ok = putar(t, a, asal);
    if (ok) catat(kunci);
    return ok;
  }
  window.esaSambut = {
    // Alur kerjanya tampil sekali untuk tiap Academy; sesudah itu slide singkat, dengan
    // tombol untuk melihat alurnya lagi.
    academy: function (t, asal, ulang) {
      if (barusan[t] && !ulang) return false;
      if (pernah['alur_' + t] && !ulang) return sekali(t, null, function () { return isiAcademy(t, 1); }, t, asal);
      var ok = jalan(t, asal);
      if (ok) { catat(t); catat('alur_' + t); }
      return ok;
    },
    peran: function (t, l, asal, ulang) { return sekali(t + '_' + l, function () { return isiPeran(t, l); }, function () { return isiPeran(t, l, 1); }, t, asal, ulang); },
    bagian: function (t, l, b, asal, ulang) { return sekali(t + '_' + l + '_' + b, function () { return isiBagian(t, l, b); }, function () { return isiBagian(t, l, b, 1); }, t, asal, ulang); },
    tutup: function () { if (kini) kini.tutup(); },
    aktif: function () { return !!kini; },
    alur: function () { return kini && kini.mesin ? kini.mesin() : null; }
  };

  // Kartu peran, kartu Teori/Praktik, dan sakelar Teori/Praktik. Aksi kartunya (onclick) tetap
  // berjalan; slide hanya tampil di atas halaman yang sedang berganti.
  document.addEventListener('click', function (e) {
    var k = e.target.closest && e.target.closest('#level-list .jl-kartu, #level-list .jl-sakelar button:not(.is-active)');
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
    if (d.classList.contains('pmd-lab')) jamTutup = setTimeout(function () { d.classList.remove('is-buka'); }, 6000 + n * 430);
    else if (d.classList.contains('pmd-dok')) jamTutup = setTimeout(function () { d.classList.remove('is-buka'); }, 3500 + n * 260);
  }
  // Selama slide sambutan tampil, pemandu menunggu gilirannya.
  // Isinya baru saja disampaikan di slide, jadi cukup teksnya.
  function bicaraLagi() { if (lab) { segarLab(1); return; } document.querySelectorAll('.pmd').forEach(function (d) { bicara(d, 0); }); }
  function pasang(d, wadah, sebelum) {
    document.querySelectorAll('.pmd:not(.pmd-lab)').forEach(function (x) { x.remove(); });
    wadah.insertBefore(d, sebelum || null);
    if (!kini && !lab) bicara(d);
  }

  /* ---------- Pemandu praktik ---------- */
  var lab = null; // { id, nama, t, kotak, ke, jam, teks }
  function muat(src) { return new Promise(function (ok) { var s = document.createElement('script'); s.src = src; s.onload = s.onerror = ok; document.head.appendChild(s); }); }
  // Academy pemilik lab: yang sedang dibuka lebih dulu, lalu Academy pertama yang memakainya.
  function academyLab(id) {
    var j = window._esaJl && window._esaJl.track, punya = function (t) { return (window.esaPeranJalur ? window.esaPeranJalur(t) : []).some(function (p) { return labPeran(t, p.id).some(function (x) { return x.id === id || 'vlab-' + x.id === id; }); }); };
    return tema(j) ? j : Object.keys(window.ESA_ACADEMY_THEMES || {}).find(punya) || 'S2';
  }
  var kalimatAwal = function (t) { var m = /^.{20,}?[.!?](?=\s|$)/.exec(t); return m ? m[0] : t; };
  function langkahLab() {
    var d = window.esaLabPanduan && window.esaLabPanduan(lab.id);
    return d ? d.langkah : (window.esaLabPetunjuk && window.esaLabPetunjuk(lab.id)) || [];
  }
  function isiLab() {
    var d = window.esaLabPanduan && window.esaLabPanduan(lab.id), x = window.esaLabTujuan && window.esaLabTujuan(lab.id), L = langkahLab();
    var info = window.ESA_PRAKTIK && window.ESA_PRAKTIK.latihan(lab.id);
    var tujuan = x ? 'Di sini kamu belajar tentang ' + x[0] + ', sampai menguasai ' + x[1] + '.' : (d && d.tujuan) || (info && info.ringkas) || '';
    var gb = window.esaCatalogCover && window.esaCatalogCover({ id: lab.id, name: lab.nama });
    var isi = [{ foto: gb ? '<img class="smb-sampul" src="' + esc(gb) + '" alt="">' : '', teks: 'Ini lab **' + namaLab(lab.nama) + '**.', sambung: tujuan + ' Ini simulasi, jadi salah pun aman.' }];
    if (L.length) isi.push({ teks: 'Ini yang **kamu kerjakan**:', daftar: L.map(kalimatAwal), lanjut: 'Mulai praktik',
      sambung: 'Tidak perlu dihafal. Aku bacakan satu per satu sambil kamu mengerjakan.' + (d ? ' Di akhir, jawab ' + d.uji.length + ' soal di Uji paham.' : ''),
      ucap: 'Ada ' + L.length + ' langkah. Kamu mulai dari sini. ' + kalimatAwal(L[0]) + ' Sisanya tidak perlu dihafal. Aku bacakan satu per satu sambil kamu mengerjakan.' + (d ? ' Di akhir, jawab ' + d.uji.length + ' soal di Uji paham.' : '') });
    else isi[0].lanjut = 'Mulai praktik';
    return isi;
  }
  // "L Sumber ke COM S1" di papan menjadi kalimat perintah.
  function kalimatKabel(t) {
    t = t.trim().replace(/\s*→\s*/g, ' ke ').replace(/^ON-kan /, 'Nyalakan ').replace(/^Periksa$/, 'Tekan Periksa');
    return / ke /.test(t) && !/^(Tekan|Nyalakan|Satukan|Sambung|Hubung|Pasang)/.test(t) ? 'Sambungkan ' + t.replace(/^(Kanan|Kiri)/, function (x) { return x.toLowerCase(); }) : t;
  }
  // Apa yang harus dikatakan sekarang: [teks, tulisan tombol, aksi tombol].
  function posisiLab() {
    var li = document.querySelectorAll('#sim-panduan .lp-steps > li');
    if (li.length) {
      var k = Array.prototype.findIndex.call(li, function (x) { return x.classList.contains('lp-kini'); });
      if (k >= 0 && !li[k].classList.contains('lp-ok')) return ['**Langkah ' + (k + 1) + '.** ' + li[k].querySelector('.lp-txt').textContent, 'Sudah, lanjut', function () { li[k].querySelector('input').click(); }];
      if (k >= 0) return ['**Langkah ' + (k + 1) + '** sudah kamu kerjakan. ' + li[k].querySelector('.lp-txt').textContent];
      if (window.esaLabSelesai && window.esaLabSelesai(lab.id)) return ['Lab ini **sudah selesai**. Mau mencoba lagi? Ubah angkanya dan lihat apa yang berbeda.'];
      return ['Semua langkah beres. Sekarang buka **Uji paham** dan jawab soalnya, lalu tandai lab ini selesai.', 'Buka Uji paham', function () { lab.kotak.classList.remove('is-buka'); window.esaLabPop('sim-panduan-sesudah'); }];
    }
    if (/^volta-/.test(lab.id)) { // urutan kabel yang sedang ditunjuk papan rangkai
      var f = document.querySelector('#sim-modal iframe.sim-page-frame'), b = null;
      try { b = f.contentDocument.querySelector('.lt-lk'); } catch (e) {}
      if (!b) return ['Papan rangkainya sedang disiapkan.'];
      if (b.classList.contains('lt-beres')) return ['Semua kabel sudah terpasang. Sekarang tekan **Periksa Rangkaian**.'];
      return ['**Langkah ' + b.firstChild.textContent.replace('/', ' dari ') + '.** ' + kalimatKabel(b.lastChild.textContent) + '.'];
    }
    var L = langkahLab();
    if (lab.ke < L.length) return ['**Langkah ' + (lab.ke + 1) + '.** ' + L[lab.ke], 'Sudah, lanjut', function () { lab.ke++; segarLab(); }];
    return ['Selesai. Coba ubah angka lain sesukamu. Kalau sudah cukup, tekan **Kembali**.'];
  }
  // Dipanggil berkala selama lab terbuka; hanya bicara bila langkahnya berganti.
  function segarLab(paksa) {
    if (!lab || !lab.kotak || kini) return;
    if (!lab.kotak.isConnected) { window.esaPemandu.praktikTutup(); return; }
    var p = posisiLab(), d = lab.kotak, b = d.querySelector('[data-a="lanjut"]');
    if (p[0] === lab.teks && !paksa) return;
    lab.teks = d._teks = p[0]; lab.aksi = p[2] || null;
    b.hidden = !p[1]; b.textContent = p[1] || '';
    // Tanpa panel langkah, posisinya ditulis di samping tokohnya.
    var ke = document.querySelector('#sim-panduan') ? null : /^\*\*(Langkah \d+(?: dari \d+)?)/.exec(p[0]);
    d.querySelector('.pmd-lab-ke').textContent = ke ? ke[1].replace(/^(Langkah \d+)$/, '$1 dari ' + langkahLab().length) : '';
    bicara(d, paksa === 2 ? 1 : undefined);
  }
  function kotakLab() {
    var d = document.createElement('div');
    d.className = 'pmd pmd-lab'; d.style.setProperty('--accent', (tema(lab.t) || ['#e6c785'])[0]);
    d.innerHTML = '<button type="button" class="pmd-orang" aria-label="Pemandu praktik: bacakan langkah sekarang" title="Klik untuk mendengar langkah sekarang">' + window.esaKarakter.wajah(lab.t) + '<span class="pmd-lab-ke"></span></button>' + tombolSuara()
      + '<div class="pmd-lab-kotak"><p class="pmd-balon" role="status"></p><div class="pmd-lab-aksi"><button type="button" data-a="ulang">Jelaskan dari awal</button><button type="button" data-a="lanjut" hidden></button></div></div>';
    d.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !lab) return;
      if (b.classList.contains('pmd-suara')) saklar();
      else if (b.dataset.a === 'ulang') putar(lab.t, isiLab(), b);
      else if (b.dataset.a === 'lanjut') { if (lab.aksi) lab.aksi(); segarLab(); }
      else if (d.classList.contains('is-buka')) { d.classList.remove('is-buka'); diamkan(); }
      else segarLab(2);
    });
    return d;
  }
  window.esaPemandu = {
    // Dipanggil esaSimBuka() begitu isi lab siap.
    praktik: function (id, namaNya) {
      this.praktikTutup();
      if (!id || !window.esaKarakter) return;
      var L = lab = { id: id, nama: namaNya || id, ke: 0 };
      Promise.all([window.esaLabTujuan ? 0 : muat('/data/lab-tujuan.js?v=1'), window.esaLabPetunjuk ? 0 : muat('/data/lab-pemandu.js?v=1')]).then(function () {
        var bar = document.querySelector('#sim-modal.active .sim-page-bar');
        if (lab !== L || !bar) return;
        var x = window.ESA_PRAKTIK && window.ESA_PRAKTIK.latihan(id); if (x && x.nama) L.nama = x.nama;
        L.t = academyLab(id); L.kotak = kotakLab();
        bar.insertBefore(L.kotak, bar.querySelector('.sim-page-alat'));
        L.jam = setInterval(segarLab, 500);
        if (!sekali('lab_' + id, isiLab, null, L.t, null)) segarLab();
      });
    },
    praktikTutup: function () {
      if (!lab) return;
      var L = lab; lab = null; clearInterval(L.jam); clearTimeout(jamTutup); diamkan();
      if (L.kotak) { L.kotak.remove(); if (kini) kini.tutup(true); }
    },
    // Dipanggil esaPetunjuk() tiap kali halaman Academy digambar.
    halaman: function (list, o) {
      if (!window.esaKarakter) return;
      var t = window._esaJl && window._esaJl.track, l = levelKini(), teks, ulangi;
      if (!tema(t)) return;
      if (o.langkah === 'pilih' || o.langkah === 'tahap') {
        teks = o.lanjut ? 'Lanjutkan **' + o.lanjut + '**, atau pilih yang lain.' : 'Sekarang, pilih **satu ' + sebutan(t) + '** yang kamu tuju.';
        ulangi = function (el) { return window.esaSambut.academy(t, el, 1); };
      } else if (o.langkah === 'bagian') {
        teks = o.selesai ? 'Semua kuis lulus! **Buka sertifikatmu**, ya.' : (o.mulai ? 'Mulai dari **Teori** dulu, ya.' : 'Lanjutkan **Teori** kamu.');
        ulangi = function (el) { return window.esaSambut.peran(t, l, el, 1); };
      } else {
        teks = { teori: o.selesai ? 'Semua modul lulus. Kamu bisa mencoba **Praktik**.' : 'Klik modul bertanda **' + (o.mulai ? 'Mulai' : 'Lanjut') + ' di sini**.',
          praktik: 'Pilih satu lab untuk mulai mencoba.' }[o.bagian];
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
