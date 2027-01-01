/* Halaman akun: kartu peserta bergambar tokoh bidangnya, tiga angka ringkas, dan
   daftar peran yang sedang dipelajari. Kerangkanya dirakit showProfileModal di
   index.html; berkas ini mengisi bagian atasnya lalu menghidupkannya.

     kartu miring mengikuti penunjuk   React Bits, TiltedCard
     ikon yang mengorbit               Magic UI, orbiting circles; AffectUI, model orbit
     nama muncul per huruf             AffectUI, text reveal
     baris kemajuan                    AffectUI, progress tracker
     urutan yang bisa digeser          dnd kit
     angka bergulir                    NumberFlow (esaAngka di hidup.js)

   Peran teratas di daftar menjadi bidang utama: tokoh dan warna kartunya ikut. */
(function () {
  'use strict';
  var KUNCI = 'esa-urutan-peran';
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var tenang = function () { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; };
  var urutan = function () { try { return JSON.parse(localStorage.getItem(KUNCI)) || []; } catch (e) { return []; } };
  var tema = function (t) { return (window.ESA_ACADEMY_THEMES || {})[t] || ['#e6c785', '#1a1d2e']; };
  var tercatat = function () { try { return JSON.parse(localStorage.getItem('esa_data_v1')).modules || {}; } catch (e) { return {}; } };

  // Peran yang sudah punya minimal satu modul lulus.
  function peranBerjalan() {
    var lulus = tercatat(), kode = Object.keys(lulus).filter(function (k) { return lulus[k] && lulus[k].passed; }), out = [], simpan = urutan();
    if (!kode.length || !window.esaPeranJalur || !window.esaStatusKelulusan) return out;
    Object.keys(window.ACADEMY_NAMES || {}).forEach(function (t) {
      var C = (typeof CURRICULUM !== 'undefined' && CURRICULUM[t]) || [], ada = C.filter(function (m) { return kode.indexOf(m.code) > -1; });
      if (!ada.length) return;
      window.esaPeranJalur(t).forEach(function (p) {
        if (!ada.some(function (m) { return m.level === p.id; })) return;
        var s = window.esaStatusKelulusan(t, p.id);
        if (s && s.modulLulus) out.push({ kunci: t + '_' + p.id, t: t, l: p.id, nama: p.name, lulus: s.modulLulus, semua: s.modul.length, persen: s.persen });
      });
    });
    var ke = function (x) { var i = simpan.indexOf(x.kunci); return i < 0 ? 999 : i; };
    return out.sort(function (a, b) { return ke(a) - ke(b) || b.persen - a.persen; });
  }
  function jumlahLulus() { var m = tercatat(); return Object.keys(m).filter(function (k) { return m[k] && m[k].passed; }).length; }

  function tokoh(t) { return window.esaKarakter ? window.esaKarakter.badan(t) : ''; }
  // Empat ikon pekerjaan mengelilingi tokoh: gambar kartu Academy dari beranda.
  function orbit(t) {
    var semua = Object.keys(window.ACADEMY_NAMES || {}), i = semua.indexOf(t);
    return [t, semua[(i + 5) % semua.length], semua[(i + 11) % semua.length], semua[(i + 17) % semua.length]].map(function (x, n) {
      var s = document.querySelector('.academy-card[data-card="' + x + '"] .academy-card-icon svg');
      return s ? '<i style="--n:' + n + ';--c:' + tema(x)[0] + '"><b>' + s.outerHTML + '</b></i>' : '';
    }).join('');
  }
  var huruf = function (n) { var i = 0; return esc(n).split(' ').map(function (k) { return '<span>' + k.replace(/&[^;]+;|./g, function (h) { return '<i style="--i:' + (i++) + '">' + h + '</i>'; }) + '</span>'; }).join(' '); };

  function kartu(o, d) {
    var t = d[0] ? d[0].t : (window.esaLobbyCurrent && window.esaLobbyCurrent()) || 'S1', T = tema(t);
    return '<div class="ak-atas" data-t="' + t + '" style="--ak:' + T[0] + ';--ak-gelap:' + T[1] + '">'
      + '<div class="ak-kartu"><div class="ak-muka"><span class="ak-merek">Electra Skill Academy</span>'
      + '<div class="ak-orbit" aria-hidden="true">' + orbit(t) + '</div><div class="ak-tokoh" aria-hidden="true">' + tokoh(t) + '</div>'
      + '<span class="ak-bidang">' + esc((window.ACADEMY_NAMES || {})[t] || '') + '</span><i class="ak-kilap"></i></div></div>'
      + '<div class="ak-siapa"><div class="ak-nama">' + o.avatar + '<div><h2 aria-label="' + esc(o.nama) + '">' + '<span class="ak-huruf" aria-hidden="true">' + huruf(o.nama) + '</span></h2><p>' + esc(o.email) + '</p></div></div>'
      + '<div class="ak-status">' + o.status + o.admin + '</div>'
      + '<dl class="ak-angka"><div><dd data-n="' + jumlahLulus() + '">' + jumlahLulus() + '</dd><dt>modul lulus</dt></div><div><dd data-n="' + d.length + '">' + d.length + '</dd><dt>peran dipelajari</dt></div><div><dd data-n="' + o.sertifikat + '">' + o.sertifikat + '</dd><dt>sertifikat</dt></div></dl></div></div>';
  }
  function baris(x) {
    return '<li class="ak-peran" data-k="' + x.kunci + '" style="--c:' + tema(x.t)[0] + '">'
      + '<button type="button" class="ak-pegang" aria-label="Pindahkan ' + esc(x.nama) + '"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><circle cx="9" cy="6" r="1.7"/><circle cx="15" cy="6" r="1.7"/><circle cx="9" cy="12" r="1.7"/><circle cx="15" cy="12" r="1.7"/><circle cx="9" cy="18" r="1.7"/><circle cx="15" cy="18" r="1.7"/></svg></button>'
      + '<span class="ak-wajah" aria-hidden="true">' + (window.esaKarakter ? window.esaKarakter.wajah(x.t) : '') + '</span>'
      + '<div class="ak-isi"><strong>' + esc(x.nama) + '</strong><small>' + esc(window.ACADEMY_NAMES[x.t]) + ' · ' + x.lulus + ' dari ' + x.semua + ' modul</small>'
      + '<div class="ak-maju" role="progressbar" aria-label="Kemajuan ' + esc(x.nama) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + x.persen + '"><i style="--p:' + x.persen / 100 + '"></i></div></div>'
      + '<button type="button" class="ak-lanjut" data-t="' + x.t + '" data-l="' + esc(x.l) + '">' + (x.persen >= 100 ? 'Buka' : 'Lanjut') + '</button></li>';
  }

  window.esaAkun = {
    // o: { nama, email, avatar, status, admin, sertifikat }
    atas: function (o) {
      var d = peranBerjalan();
      return kartu(o, d) + (d.length ? '<section class="pf-bagian ak-belajar"><header class="pf-judul"><h3>Peran saya</h3>' + (d.length > 1 ? '<span>Geser untuk urutkan</span>' : '') + '</header><ul class="ak-daftar' + (d.length > 1 ? '' : ' is-satu') + '">' + d.map(baris).join('') + '</ul></section>' : '');
    },
    hidupkan: function (pf, tutup) {
      pf.addEventListener('click', function (e) {
        var b = e.target.closest('.ak-lanjut'); if (!b) return;
        tutup(); window.openJalur(b.dataset.t, { level: b.dataset.l });
      });
      var daftar = pf.querySelector('.ak-daftar');
      if (daftar) setTimeout(function () { daftar.classList.add('is-tampil'); }, 1600);  // baris kemajuan cukup terisi sekali
      if (daftar && daftar.children.length > 1) geser(pf, daftar);
      if (tenang()) return;
      if (window.esaGerak) window.esaGerak().then(function () { if (pf.isConnected) pf.querySelectorAll('.ak-angka dd').forEach(function (x) { window.esaAngka(x, +x.dataset.n, '', 0); }); }, function () {});
      miring(pf.querySelector('.ak-kartu'));
    }
  };

  function miring(k) {
    if (!window.matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    var m = k.firstElementChild;
    k.addEventListener('pointermove', function (e) {
      var r = k.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      m.style.cssText = '--rx:' + ((.5 - y) * 16).toFixed(1) + 'deg;--ry:' + ((x - .5) * 18).toFixed(1) + 'deg;--kx:' + (x * 100).toFixed(0) + '%;--ky:' + (y * 100).toFixed(0) + '%';
      k.classList.add('is-dipegang');
    });
    k.addEventListener('pointerleave', function () { m.style.cssText = ''; k.classList.remove('is-dipegang'); });
  }

  /* Urutan peran digeser dengan dnd kit: penunjuk, sentuhan, atau papan ketik. */
  var janji = null;
  function muat() {
    return janji = janji || new Promise(function (ok, gagal) {
      var s = document.createElement('script'); s.src = '/pustaka/urut.js?v=1'; s.onload = ok; s.onerror = function () { janji = null; gagal(new Error('urut.js')); }; document.head.append(s);
    });
  }
  function geser(pf, ul) {
    muat().then(function () {
      if (!ul.isConnected) return;
      var U = window.ESA_URUT, nama = function (x) { var e = x && ul.querySelector('[data-k="' + x.id + '"] strong'); return e ? e.textContent : ''; };
      var m = new U.DragDropManager({ plugins: function (d) {
        return d.map(function (P) { return P !== U.Accessibility ? P : U.Accessibility.configure({
          screenReaderInstructions: { draggable: 'Tekan spasi untuk mengangkat, tombol panah untuk memindahkan, spasi lagi untuk menaruh, atau Escape untuk batal.' },
          announcements: {
            dragstart: function (e) { return nama(e.operation.source) + ' diangkat.'; },
            dragover: function (e) { var o = e.operation; return o.source && o.target && o.source.id !== o.target.id ? nama(o.source) + ' dipindahkan ke tempat ' + nama(o.target) + '.' : undefined; },
            dragend: function (e) { return nama(e.operation.source) + (e.canceled ? ' dikembalikan.' : ' ditaruh.'); }
          } }); });
      } });
      Array.prototype.forEach.call(ul.children, function (li, i) { new U.Sortable({ id: li.dataset.k, element: li, handle: li.querySelector('.ak-pegang'), index: i, type: 'peran', accept: 'peran' }, m); });
      ul.classList.add('is-siap');
      m.monitor.addEventListener('dragend', function (e) {
        if (e.canceled) return;
        // Susunan akhir dibaca setelah dnd kit selesai memindahkan barisnya.
        setTimeout(function () {
          var k = []; ul.querySelectorAll('.ak-peran[data-k]').forEach(function (x) { if (k.indexOf(x.dataset.k) < 0) k.push(x.dataset.k); });
          try { localStorage.setItem(KUNCI, JSON.stringify(k)); } catch (x) {}
          gantiTokoh(pf, k[0].split('_')[0]);
        }, 320);
      });
      // Jendela ditutup: lepaskan semua pendengarnya.
      new MutationObserver(function (r, o) { if (!ul.isConnected) { o.disconnect(); m.destroy(); } }).observe(document.body, { childList: true });
    }, function () {});
  }
  function gantiTokoh(pf, t) {
    var a = pf.querySelector('.ak-atas'); if (!a || a.dataset.t === t) return;
    a.dataset.t = t; a.style.setProperty('--ak', tema(t)[0]); a.style.setProperty('--ak-gelap', tema(t)[1]);
    a.querySelector('.ak-tokoh').innerHTML = tokoh(t); a.querySelector('.ak-orbit').innerHTML = orbit(t); a.querySelector('.ak-bidang').textContent = window.ACADEMY_NAMES[t];
    a.classList.remove('is-ganti'); void a.offsetWidth; a.classList.add('is-ganti');
  }
})();
