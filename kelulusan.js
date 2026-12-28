/* ==================================================================
   KELULUSAN PELATIHAN: semua kuis modul lulus → selebrasi + sertifikat
   ------------------------------------------------------------------
   Syaratnya satu: seluruh kuis modul satuan itu lulus (≥70). Praktik dan
   Proyek akhir adalah pengayaan: tidak menahan sertifikat, tetapi yang sudah
   selesai ikut dicatat di transkripnya.

   Satuan kelulusan:
     - jalur skema/paket (Energy Audit S6, ISO S24): per skema/paket,
       mis. "S6_L3" = Manajer Energi. Modul versi GIZ di Auditor Energi
       (m.giz) opsional dan tidak dihitung;
     - Academy lain (kurikulum per peran, kurikulum-peran.js): per PERAN
       KERJA, mis. "S1_P1" = Teknisi Instalasi Bangunan. Bekal dasar,
       pendalaman, dan kit profesi di dalam peran bersifat opsional dan
       tidak punya kelulusan sendiri;
     - tanpa kurikulum-peran.js: per Academy penuh, mis. "S1".
   Syarat:
     - Teori: semua modul satuan itu lulus kuis (≥70) dan rata-ratanya ≥70.
       Untuk peran kerja yang dihitung hanya modul unit kerjanya;
   Pengayaan (tidak menentukan kelulusan):
     - Praktik: lab BERPANDUAN di daftar Praktik yang berstatus "Selesai"
       (langkah dicentang + 2 soal bukti paham benar);
     - Proyek akhir (hanya peran kerja): rubriknya dicentang penuh lalu
       ditandai selesai oleh peserta. Ini PENILAIAN MANDIRI dan tercetak
       begitu di sertifikat.
     Yang selesai sesudah sertifikat terbit ditambahkan ke rekaman yang sama
     (ID sertifikat tidak berubah).

   Rekamannya disimpan terpisah di localStorage 'esa_kelulusan_v1' supaya
   tidak bercampur dengan state.levels yang dipakai banyak bagian lain.
   ID sertifikat dicatat ke tabel level_completions yang sama (level_id
   "LULUS-L3" untuk skema, "LULUS" untuk Academy) sehingga QR di sertifikat
   bisa diverifikasi di /verify.html.

   Ini sertifikat penyelesaian pelatihan Electra, BUKAN sertifikat
   kompetensi BNSP atau sertifikat auditor terdaftar; kalimat itu tercetak
   di selebrasi dan di sertifikatnya.
   ================================================================== */
(() => {
  const SIMPAN = 'esa_kelulusan_v1';
  const BATAS_SKOR = 70;
  const PENAFIAN = 'Sertifikat penyelesaian pelatihan Electra, bukan sertifikat kompetensi BNSP atau sertifikat auditor terdaftar.';

  // Predikat dari nilai akhir (rata-rata kuis modul). Hanya dipakai bila
  // sudah lulus, jadi nilai di bawah 70 tidak punya predikat.
  const predikat = (n) => (n >= 90 ? 'Sangat Baik' : n >= 80 ? 'Baik' : n >= BATAS_SKOR ? 'Cukup' : '');
  window.esaPredikat = predikat;
  // Jam pelatihan: jumlah JP modul teori (1 JP = 45 menit). Rekaman lama
  // belum menyimpan JP, jadi dihitung ulang dari kurikulum.
  const MENIT_JP = 45;
  const jpModul = (code) => {
    // Modul yang kini disembunyikan tetap dihitung di sertifikat lama.
    const simpan = typeof window.esaModulKode === 'function' && window.esaModulKode(code);
    if (simpan) return +simpan.jp || 0;
    if (typeof CURRICULUM === 'undefined') return 0;
    for (const k of Object.keys(CURRICULUM)) { const m = (CURRICULUM[k] || []).find((x) => x.code === code); if (m) return +m.jp || 0; }
    return 0;
  };
  const jpRekaman = (r) => (r.jp != null ? r.jp : (r.modul || []).reduce((n, m) => n + jpModul(m.code), 0));
  const jamDariJp = (jp) => (Math.round(jp * MENIT_JP / 60 * 2) / 2).toLocaleString('id-ID');

  const esc = (t) => String(t == null ? '' : t)
    .replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const bacaJson = (k) => { try { return JSON.parse(localStorage.getItem(k) || '{}') || {}; } catch (e) { return {}; } };
  const baca = () => bacaJson(SIMPAN);
  const tulis = (d) => { try { localStorage.setItem(SIMPAN, JSON.stringify(d)); } catch (e) {} };
  const dataESA = () => bacaJson('esa_data_v1');

  const ekstra = (t) => (typeof TRACK_EXTRA !== 'undefined' && TRACK_EXTRA[t]) || {};
  const perSkema = (t) => !!ekstra(t).customStages;
  const kunciDari = (t, l) => (perSkema(t) ? `${t}_${l}` : t);
  const namaAkademi = (t) => (window.ACADEMY_NAMES && window.ACADEMY_NAMES[t]) || t;

  // Tingkat yang membentuk satu satuan kelulusan — sama dengan yang
  // ditampilkan renderLevels() untuk jalur itu.
  function tingkat(t, l) {
    if (perSkema(t)) return l ? [l] : [];
    if (typeof LEVELS === 'undefined') return [];
    return (ekstra(t).skipCommon ? LEVELS.filter((x) => !x.isCommon) : LEVELS).map((x) => x.id);
  }
  function modulTingkat(t, l) {
    if (typeof CURRICULUM === 'undefined') return [];
    if (l === 'L1' || l === 'L2') return CURRICULUM[l] || [];
    // Modul versi GIZ di Auditor Energi opsional: tidak menahan sertifikat.
    return (CURRICULUM[t] || []).filter((m) => m.level === l && !m.giz);
  }
  // Peran kerja dari kurikulum per peran. Skema/paket asli (S6, S24) juga
  // bertipe 'peran' di sana tetapi tanpa unit kerja: itu tetap diperlakukan
  // sebagai skema/paket dengan syarat lama.
  const tahapInfo = (t, l) => (ekstra(t).peran && typeof window.esaTahapInfo === 'function' && window.esaTahapInfo(t, l)) || null;
  const peranKerja = (t, l) => { const s = tahapInfo(t, l); return s && s.jenis === 'peran' && s.unit ? s : null; };
  const JENIS = { academy: 'Academy', paket: 'paket pelatihan', skema: 'skema', peran: 'peran kerja' };

  function identitas(t, l) {
    const akademi = namaAkademi(t);
    if (!perSkema(t)) return { pelatihan: akademi, akademi, jenis: 'academy' };
    const p = peranKerja(t, l);
    if (p) return { pelatihan: p.name, akademi, jenis: 'peran' };
    const o = (typeof LEVEL_OVERRIDES !== 'undefined' && LEVEL_OVERRIDES[`${t}_${l}`]) || {};
    return { pelatihan: o.name || l, akademi, jenis: ekstra(t).stageLabel === 'paket' ? 'paket' : 'skema' };
  }

  /* Status satu satuan kelulusan. Untuk jalur skema levelId wajib. */
  function status(t, l) {
    if (!t) return null;
    if (!perSkema(t)) l = null;
    else if (!l) return null;
    const peran = peranKerja(t, l);
    // Di jalur per peran hanya peran yang punya kelulusan.
    if (ekstra(t).peran) { const s = tahapInfo(t, l); if (!s || s.jenis !== 'peran') return null; }
    const modul = [];
    // Peran kerja: hanya modul unit kerjanya. Bekal dasar, pendalaman, dan
    // kit profesi di dalam peran bersifat opsional dan tidak dihitung.
    (peran ? [l] : tingkat(t, l)).forEach((x) => modulTingkat(t, x).forEach((m) => { if (!modul.some((y) => y.code === m.code)) modul.push(Object.assign({ tingkat: x }, m)); }));
    const rek = dataESA().modules || {};
    const lulus = modul.filter((m) => rek[m.code] && rek[m.code].passed);
    const skor = lulus.length ? Math.round(lulus.reduce((a, m) => a + (rek[m.code].bestScore || 0), 0) / lulus.length) : 0;
    const lab = typeof window.esaAcademyPracticeWajib === 'function' ? window.esaAcademyPracticeWajib(t, l) : [];
    const labSelesai = lab.filter((x) => x.selesai).length;
    const pr = peran && peran.proyek && typeof window.esaProyekStatus === 'function' ? window.esaProyekStatus(t, l) : null;
    const proyek = pr && pr.ada ? { judul: peran.proyek, kriteria: pr.kriteria, terpenuhi: pr.terpenuhi, selesai: pr.selesai, tanggal: pr.tanggal } : null;
    const tersedia = modul.length > 0;
    const kunci = kunciDari(t, l);
    return Object.assign({
      kunci, trackId: t, levelId: l, modul, modulLulus: lulus.length, skor, lab, labSelesai, proyek,
      persen: modul.length ? Math.floor(lulus.length / modul.length * 100) : 0,
      tersedia,
      lengkap: tersedia && lulus.length === modul.length && skor >= BATAS_SKOR,
      sertifikat: baca()[kunci] || null
    }, identitas(t, l));
  }
  window.esaStatusKelulusan = status;

  function sinkron(r, profil) {
    if (r.tersinkron || !profil || !profil.email || typeof window.esaSyncLevelCompletion !== 'function') return;
    try {
      window.esaSyncLevelCompletion({
        levelId: r.levelId ? `LULUS-${r.levelId}` : 'LULUS', trackId: r.trackId, certId: r.certId,
        avgScore: r.skor, moduleCount: r.modul.length, completedDate: r.tanggal,
        participantName: r.nama || profil.name || null
      }, profil);
      r.tersinkron = true;
    } catch (e) {}
  }

  // Pengayaan yang sudah selesai: hanya ini yang boleh disebut di sertifikat.
  const labTuntas = (st) => st.lab.filter((x) => x.selesai).map((x) => ({ id: x.id, nama: x.nama }));
  const proyekTuntas = (st) => (st.proyek && st.proyek.selesai
    ? { judul: st.proyek.judul, kriteria: st.proyek.kriteria.length, tanggal: st.proyek.tanggal } : null);
  // Lab atau proyek yang selesai SESUDAH sertifikat terbit ditambahkan ke
  // rekamannya. Tidak pernah mengurangi isi sertifikat yang sudah terbit.
  function tambahPengayaan(st) {
    const r = st.sertifikat;
    if (!r) return;
    const baru = labTuntas(st).filter((x) => !(r.lab || []).some((y) => y.id === x.id));
    const proyek = r.proyek ? null : proyekTuntas(st);
    if (!baru.length && !proyek) return;
    r.lab = (r.lab || []).concat(baru);
    if (proyek) r.proyek = proyek;
    simpanRekaman(r);
  }

  function terbitkan(st) {
    const semua = baca();
    if (semua[st.kunci]) return semua[st.kunci];
    const d = dataESA();
    const profil = d.profile || {};
    const rek = d.modules || {};
    const ts = Date.now().toString(36).toUpperCase();
    const acak = Math.random().toString(36).slice(2, 6).toUpperCase();
    const r = {
      kunci: st.kunci, trackId: st.trackId, levelId: st.levelId,
      pelatihan: st.pelatihan, akademi: st.akademi, jenis: st.jenis,
      certId: `ESA-LULUS-${st.trackId}${st.levelId ? '-' + st.levelId : ''}-${ts}-${acak}`,
      tanggal: new Date().toISOString(),
      skor: st.skor,
      modul: st.modul.map((m) => ({ code: m.code, title: m.title, tingkat: m.tingkat, skor: (rek[m.code] && rek[m.code].bestScore) || 0 })),
      jp: st.modul.reduce((n, m) => n + (+m.jp || 0), 0),
      lab: labTuntas(st),
      proyek: proyekTuntas(st),
      nama: profil.name || null,
      dirayakan: false
    };
    sinkron(r, profil);
    semua[st.kunci] = r;
    tulis(semua);
    return r;
  }

  function simpanRekaman(r) { const semua = baca(); semua[r.kunci] = r; tulis(semua); }

  // Semua satuan kelulusan sebuah jalur (atau semua jalur bila t kosong).
  function satuan(t) {
    const jalur = t ? [t] : Object.keys(window.ESA_ACADEMY_THEMES || {});
    const out = [];
    jalur.forEach((j) => {
      if (perSkema(j)) {
        if (typeof LEVEL_OVERRIDES === 'undefined') return;
        Object.keys(LEVEL_OVERRIDES).filter((k) => k.indexOf(j + '_') === 0).forEach((k) => out.push([j, k.slice(j.length + 1)]));
      } else out.push([j, null]);
    });
    return out;
  }

  /* Periksa dan terbitkan. Mengembalikan rekaman yang BARU terbit. Selebrasi
     dijadwalkan kecuali opsi.rayakan === false. */
  function periksa(t, opsi = {}) {
    const baru = [];
    satuan(t).forEach(([j, l]) => {
      const st = status(j, l);
      if (st && st.sertifikat) tambahPengayaan(st);
      else if (st && st.lengkap) baru.push(terbitkan(st));
    });
    if (opsi.rayakan !== false) jadwalkanSelebrasi(opsi.jeda);
    return baru;
  }
  window.esaPeriksaKelulusan = periksa;

  /* ---------------- Selebrasi ---------------- */
  let _jadwal = null;
  function jadwalkanSelebrasi(jeda) {
    clearTimeout(_jadwal);
    _jadwal = setTimeout(rayakanTertunda, jeda == null ? 400 : jeda);
  }
  function rayakanTertunda() {
    if (document.getElementById('kl-overlay')) return;
    const r = Object.values(baca()).find((x) => x && !x.dirayakan);
    if (!r) return;
    r.dirayakan = true;
    simpanRekaman(r);
    buka(r.kunci, { konfeti: true });
  }
  window.esaRayakanKelulusan = rayakanTertunda;

  const IKON_MEDALI = '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M22 4h20l-4 16H26z" fill="currentColor" opacity=".35"/><circle cx="32" cy="38" r="18" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="32" cy="38" r="12" fill="currentColor" opacity=".18"/><path d="m26 38 4.5 4.5L39 34" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  const IKON_LINKEDIN = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z"/></svg>';

  // "Teori", "Teori + Praktik", "Teori + Praktik + Proyek", … menurut isinya.
  const cakupan = (r) => ['Teori'].concat(r.lab.length ? ['Praktik'] : [], r.proyek ? ['Proyek'] : []).join(' + ');
  function namaDepan(n) { return String(n || '').trim().split(/\s+/)[0] || ''; }
  function tglPanjang(iso) {
    try { return new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return ''; }
  }

  /* Buka layar kelulusan untuk rekaman kunci. opsi.konfeti untuk perayaan
     pertama; tanpa konfeti dipakai tombol "Sertifikat kelulusan". */
  function buka(kunci, opsi = {}) {
    const r = baca()[kunci];
    if (!r) return;
    tutup();
    const profil = dataESA().profile || {};
    const nama = r.nama || profil.name || '';
    const sebelum = document.activeElement;
    const el = document.createElement('div');
    el.id = 'kl-overlay';
    el.dataset.kunci = kunci;
    el.className = 'kl-overlay';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-labelledby', 'kl-judul');
    const jenis = JENIS[r.jenis] || 'skema';
    el.innerHTML = `
      ${opsi.konfeti ? '<canvas class="kl-konfeti" aria-hidden="true"></canvas>' : ''}
      <div class="kl-kartu">
        <button type="button" class="kl-x" aria-label="Tutup" data-kl-tutup>×</button>
        <div class="kl-medali">${IKON_MEDALI}</div>
        <p class="kl-kicker">Kelulusan pelatihan · ${esc(r.akademi)}</p>
        <h2 id="kl-judul">${nama ? `Selamat, ${esc(namaDepan(nama))}!` : 'Selamat, kamu lulus!'}</h2>
        <p class="kl-sub">Kamu menuntaskan ${esc(jenis)} <strong>${esc(r.pelatihan)}</strong>: semua kuis modulnya lulus.</p>
        <dl class="kl-angka">
          <div><dt>Teori</dt><dd>${r.modul.length}/${r.modul.length}</dd><span>modul lulus</span></div>
          <div><dt>Nilai akhir</dt><dd>${esc(r.skor)}</dd><span>predikat ${esc(predikat(r.skor))} · batas lulus ${BATAS_SKOR}</span></div>
          ${r.lab.length ? `<div><dt>Praktik</dt><dd>${r.lab.length}</dd><span>lab selesai</span></div>` : ''}
          ${r.proyek ? `<div><dt>Proyek akhir</dt><dd>${r.proyek.kriteria}/${r.proyek.kriteria}</dd><span class="kl-mandiri">dinilai mandiri</span></div>` : ''}
        </dl>
        <div class="kl-aksi">
          <button type="button" class="kl-unduh" data-kl-unduh>Unduh sertifikat (PDF)</button>
          <button type="button" class="kl-li" data-kl-linkedin="linkedin">${IKON_LINKEDIN}Posting ke LinkedIn</button>
        </div>
        <p class="kl-lain"><button type="button" data-kl-linkedin="linkedin-profil">Tambahkan ke profil LinkedIn</button> · <a class="kl-verif" href="/verify.html?id=${encodeURIComponent(r.certId)}" target="_blank" rel="noopener">Cek verifikasi</a></p>
        <p class="kl-buka" hidden>Belum terunduh? <a target="_blank">Buka PDF-nya</a></p>
        <p class="kl-id">ID sertifikat <span>${esc(r.certId)}</span> · terbit ${esc(tglPanjang(r.tanggal))}</p>
        <p class="kl-catatan">${esc(PENAFIAN)} Untuk sertifikasi profesi, lanjutkan ke lembaga sertifikasi resmi.</p>
      </div>`;
    document.body.appendChild(el);
    document.documentElement.classList.add('kl-terbuka');
    const selesai = () => { tutup(); if (sebelum && sebelum.focus) try { sebelum.focus(); } catch (e) {} };
    el.addEventListener('click', (e) => {
      if (e.target === el || e.target.closest('[data-kl-tutup]')) selesai();
      else if (e.target.closest('[data-kl-linkedin]')) bagikan(kunci, e.target.closest('[data-kl-linkedin]').dataset.klLinkedin);
      else if (e.target.closest('[data-kl-unduh]')) klikUnduh(kunci, e.target.closest('[data-kl-unduh]'));
    });
    el._kunci = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); selesai(); return; }
      if (e.key !== 'Tab') return;
      const f = [...el.querySelectorAll('button, a[href]')];
      const i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    };
    document.addEventListener('keydown', el._kunci);
    const tombol = el.querySelector('[data-kl-unduh]');
    if (tombol) tombol.focus();
    if (opsi.konfeti) konfeti(el.querySelector('.kl-konfeti'));
    // PDF disiapkan sekarang, bukan saat tombol diklik (lihat siapkanPdf).
    if (nama) setTimeout(() => { if (el.isConnected) siapkanPdf(kunci).then((b) => pasangTautan(kunci, b)).catch(() => {}); }, 60);
  }
  window.esaBukaKelulusan = buka;

  function tutup() {
    const el = document.getElementById('kl-overlay');
    if (!el) return;
    if (el._kunci) document.removeEventListener('keydown', el._kunci);
    if (el._henti) el._henti();
    el.remove();
    document.documentElement.classList.remove('kl-terbuka');
  }

  // Konfeti ringan di kanvas: ±3 detik, berhenti sendiri, dilewati bila
  // pengguna memilih gerak dikurangi.
  function konfeti(kanvas) {
    if (!kanvas || !kanvas.getContext) return;
    try { if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { kanvas.remove(); return; } } catch (e) {}
    const ctx = kanvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = window.innerWidth, H = window.innerHeight;
    kanvas.width = W * dpr; kanvas.height = H * dpr;
    ctx.scale(dpr, dpr);
    const warna = ['#c9a96e', '#f0d080', '#e6c785', '#fff7e0', '#9ce9e3', '#bff2d4'];
    const n = W < 600 ? 90 : 150;
    const p = Array.from({ length: n }, (_, i) => ({
      x: W / 2 + (Math.random() - 0.5) * W * 0.25, y: H * 0.42,
      vx: (Math.random() - 0.5) * (W < 600 ? 9 : 14), vy: -(Math.random() * 11 + 6),
      r: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.3,
      w: 5 + Math.random() * 6, h: 8 + Math.random() * 8, c: warna[i % warna.length]
    }));
    const awal = performance.now();
    let id = 0;
    const langkah = (t) => {
      const umur = t - awal;
      ctx.clearRect(0, 0, W, H);
      ctx.globalAlpha = umur > 2400 ? Math.max(0, 1 - (umur - 2400) / 800) : 1;
      p.forEach((q) => {
        q.vy += 0.32; q.vx *= 0.99; q.x += q.vx; q.y += q.vy; q.r += q.vr;
        ctx.save(); ctx.translate(q.x, q.y); ctx.rotate(q.r);
        ctx.fillStyle = q.c; ctx.fillRect(-q.w / 2, -q.h / 2, q.w, q.h * Math.abs(Math.cos(q.r * 2)) + 1);
        ctx.restore();
      });
      if (umur < 3200) id = requestAnimationFrame(langkah); else kanvas.remove();
    };
    id = requestAnimationFrame(langkah);
    const el = document.getElementById('kl-overlay');
    if (el) el._henti = () => cancelAnimationFrame(id);
  }

  /* ---------------- Sertifikat PDF ---------------- */
  // Baris transkrip per halaman A4 mendatar. Kelulusan Academy mencakup
  // 105–145 modul, jadi transkripnya diringkas per tahap; skema/paket
  // (≤32 modul) mencantumkan tiap modul, dipecah ke beberapa halaman.
  // Kartu per halaman materi: sampai 9 modul memakai kartu besar (3 × 3) dengan
  // topik berbutir; lebih dari itu kartu ringkas (3 × 4).
  const KARTU_BESAR = 9;
  const KARTU_RINGKAS = 12;
  const LAB_SEBARIS = 6;
  // Kartu "materi yang telah dipelajari": satu per modul, dengan topik dari
  // materinya. Sertifikat Academy lama diringkas per tahap.
  function kartuMateri(r, topik) {
    if (r.jenis !== 'academy') {
      return r.modul.map((m) => ({ kode: m.code, judul: m.title, skor: m.skor, topik: (topik && topik[m.code]) || [] }));
    }
    const nama = (id) => { const l = typeof LEVELS !== 'undefined' && LEVELS.find((x) => x.id === id); return (l && l.name) || id; };
    const urut = [];
    r.modul.forEach((m) => { const k = m.tingkat || '-'; if (!urut.includes(k)) urut.push(k); });
    return urut.map((k, i) => {
      const ms = r.modul.filter((m) => (m.tingkat || '-') === k);
      return { kode: `${ms.length} modul`, judul: `Tahap ${i + 1} · ${nama(k)}`, skor: Math.round(ms.reduce((a, m) => a + (m.skor || 0), 0) / Math.max(ms.length, 1)), topik: [] };
    });
  }

  /* Topik tiap modul diambil dari judul bahasan teorinya (ajar.teori) atau dari
     cabang peta materinya (map).
     Berkas materi dimuat saat sertifikat dibuat; modul yang gagal dimuat tetap
     tercantum, hanya tanpa daftar topiknya. */
  function muatTopik(r) {
    if (r.jenis === 'academy' || typeof window.esaMuatMateri !== 'function') return Promise.resolve({});
    const hasil = {};
    const satu = (m) => new Promise((res) => {
      const batas = setTimeout(res, 8000);
      const modul = (typeof window.esaModulKode === 'function' && window.esaModulKode(m.code)) || m;
      try {
        window.esaMuatMateri(modul, m.code, r.trackId, () => {
          const L = window.MATERI_S6 && window.MATERI_S6[m.code];
          const bahasan = ((L && L.ajar && L.ajar.teori) || []).map((t) => t.nama);
          const cabang = ((L && L.map && L.map.b) || []).map((c) => c.t);
          // Kartu besar memuat judul bahasan utuh; kartu ringkas memuat cabang peta yang pendek.
          hasil[m.code] = (r.modul.length <= KARTU_BESAR && bahasan.length ? bahasan : cabang).filter((t) => t && !/modul ini/i.test(t));
          clearTimeout(batas); res();
        });
      } catch (e) { clearTimeout(batas); res(); }
    });
    return Promise.all(r.modul.map(satu)).then(() => hasil);
  }

  // Kalimat isi di halaman depan: apa saja yang dituntaskan.
  function isiSertifikat(r) {
    const b = [`<strong>Teori ${r.modul.length} modul</strong> (rata-rata kuis <strong>${esc(r.skor)}%</strong>)`];
    if (r.lab.length) b.push(`<strong>Praktik ${r.lab.length} lab terpandu</strong>`);
    if (r.proyek) b.push('<strong>Proyek akhir</strong> yang dinilai mandiri dengan rubrik');
    return b.length > 2 ? `${b.slice(0, -1).join(', ')}, dan ${b[b.length - 1]}` : b.join(' dan ');
  }

  // ---- Gambar pembentuk sertifikat (SVG sebaris, supaya ikut tercetak) ----
  const NAVY = '#16104a', BIRU = '#004aad', LANGIT = '#55aee6';
  const emas = (id) => `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b8862f"/><stop offset=".28" stop-color="#f3dc93"/><stop offset=".5" stop-color="#b8862f"/><stop offset=".74" stop-color="#f6e3a5"/><stop offset="1" stop-color="#a87424"/></linearGradient>`;
  // Pita sudut kanan atas; sudut kiri bawah = putaran 180 derajatnya.
  const PITA = `<path fill="${LANGIT}" d="M1009 0H1123V114Z"/><path fill="${NAVY}" d="M1031 0H1071L1106 35L1086 55Z"/><path fill="${BIRU}" d="M934 0H1009L1123 114V189Z"/><path fill="${NAVY}" d="M1006 72L966 112L1123 269V189Z"/>`;
  // Ornamen sudut: ikal yang meruncing ke ujungnya dan kelopak di pojok.
  const SULUR = (() => {
    const f = (v) => v.toFixed(1);
    const pita2 = (ttk, tebal) => {
      const kiri = [], kanan = [];
      ttk.forEach(([x, y], i) => {
        const [ax, ay] = ttk[Math.max(i - 1, 0)], [bx, by] = ttk[Math.min(i + 1, ttk.length - 1)];
        const n = Math.hypot(bx - ax, by - ay) || 1, t = i / (ttk.length - 1), w = tebal * (.25 + .75 * Math.sin(Math.PI * Math.min(1, .12 + t * .88)));
        kiri.push(`${f(x - (by - ay) / n * w)} ${f(y + (bx - ax) / n * w)}`); kanan.unshift(`${f(x + (by - ay) / n * w)} ${f(y - (bx - ax) / n * w)}`);
      });
      return `M${kiri.concat(kanan).join('L')}Z`;
    };
    // Ikal: spiral dari jari-jari r menyusut ke pusat (cx, cy).
    const ikal = (cx, cy, r, mulai, putar, tebal) => {
      const ttk = Array.from({ length: 34 }, (_, i) => { const t = i / 33, a = mulai + putar * t, q = r * Math.pow(1 - t, .8) + r * .13; return [cx + q * Math.cos(a), cy + q * Math.sin(a)]; });
      const [ux, uy] = ttk[33];
      return pita2(ttk, tebal) + `M${f(ux - r * .16)} ${f(uy)}a${f(r * .16)} ${f(r * .16)} 0 1 0 ${f(r * .32)} 0a${f(r * .16)} ${f(r * .16)} 0 1 0 ${f(-r * .32)} 0Z`;
    };
    const lengkung = (p0, p1, p2, p3, tebal) => pita2(Array.from({ length: 22 }, (_, i) => { const t = i / 21, u = 1 - t; return [0, 1].map((k) => u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k]); }), tebal);
    const kelopak = (x, y, a, p, l) => { const c = Math.cos(a), n = Math.sin(a), q = (d, e) => `${f(x + d * c - e * n)} ${f(y + d * n + e * c)}`; return `M${q(0, 0)}C${q(p * .3, l)} ${q(p * .75, l)} ${q(p, 0)}C${q(p * .75, -l)} ${q(p * .3, -l)} ${q(0, 0)}Z`; };
    const P = Math.PI;
    const separuh = lengkung([60, 60], [84, 30], [118, 62], [196, 43], 2.1) + ikal(98, 66, 17, -P * .62, P * 2.9, 1.9) + ikal(131, 62, 11, -P * .7, P * 2.7, 1.5)
      + ikal(76, 45, 7, P * .55, -P * 2.4, 1.2) + ikal(157, 57, 7, -P * .75, P * 2.4, 1.1) + kelopak(118, 51, -P * .16, 15, 2.8) + kelopak(146, 48, -P * .1, 13, 2.3) + kelopak(112, 80, P * .2, 11, 2.2);
    const pojok = [-.5, 0, .5].map((d) => kelopak(66, 66, P / 4 + d, d ? 21 : 27, 3.6)).join('') + [-.42, 0, .42].map((d) => kelopak(60, 60, P * 1.25 + d, d ? 15 : 19, 3)).join('');
    return `<path d="${separuh}${pojok}"/><path transform="matrix(0 1 1 0 0 0)" d="${separuh}"/><circle cx="63" cy="63" r="4"/>`;
  })();
  function bingkai(id, depan) {
    const p = depan ? 1 : .56;
    const sulur = depan ? `<g fill="url(#${id}s)">${SULUR}<g transform="rotate(180 561.5 397)">${SULUR}</g></g>` : '';
    const pita = `<g transform="translate(${1123 * (1 - p)} 0) scale(${p})">${PITA}</g>`;
    return `<svg class="ks-bingkai" width="1123" height="794" viewBox="0 0 1123 794" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>${emas(id)}<linearGradient id="${id}s" gradientUnits="userSpaceOnUse" x1="40" y1="40" x2="170" y2="170"><stop offset="0" stop-color="#a87424"/><stop offset=".45" stop-color="#d9ac4a"/><stop offset="1" stop-color="#b8862f"/></linearGradient></defs><path fill="#fff" d="M0 0H1123V794H0Z"/><g fill="none" stroke="url(#${id})"><path stroke-width="4" d="M20 20H1103V774H20Z"/><path stroke-width="1.4" d="M30 30H1093V764H30Z"/></g>${sulur}${pita}<g transform="rotate(180 561.5 397)">${pita}</g></svg>`;
  }
  function medali(id) {
    const gerigi = Array.from({ length: 48 }, (_, i) => { const a = i / 48 * Math.PI * 2, j = i % 2 ? 62 : 70; return `${(80 + j * Math.sin(a)).toFixed(1)} ${(80 - j * Math.cos(a)).toFixed(1)}`; }).join('L');
    const kilau = Array.from({ length: 12 }, (_, i) => { const a = i / 12 * Math.PI * 2, b = a + .2; return `<path d="M80 80L${(80 + 46 * Math.sin(a)).toFixed(1)} ${(80 - 46 * Math.cos(a)).toFixed(1)}L${(80 + 46 * Math.sin(b)).toFixed(1)} ${(80 - 46 * Math.cos(b)).toFixed(1)}Z"/>`; }).join('');
    return `<svg width="132" height="165" viewBox="0 0 160 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>${emas(id)}<radialGradient id="${id}r" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#fbeeb9"/><stop offset=".55" stop-color="#d9ac4a"/><stop offset="1" stop-color="#a06f1f"/></radialGradient></defs>
      <path fill="#d9ac4a" d="M46 122L26 188L48 178L62 198L78 134Z"/><path fill="#c08f33" d="M114 122L134 188L112 178L98 198L82 134Z"/>
      <path fill="url(#${id})" stroke="#a87424" stroke-width="1" d="M${gerigi}Z"/><circle cx="80" cy="80" r="54" fill="none" stroke="#fff6d6" stroke-width="1.6"/><circle cx="80" cy="80" r="48" fill="url(#${id}r)" stroke="#a87424" stroke-width="1.2"/><g fill="#fff" fill-opacity=".16">${kilau}</g>
      <path fill="none" stroke="${NAVY}" stroke-width="3" stroke-linejoin="round" d="M80 50L95 80L80 110L65 80Z"/><path stroke="${NAVY}" stroke-width="2" d="M52 80H108M80 50V110"/><circle cx="80" cy="80" r="6" fill="${NAVY}"/></svg>`;
  }
  const garis = (lebar) => `<div class="ks-garis" style="width:${lebar}px"><svg width="${lebar}" height="12" viewBox="0 0 ${lebar} 12" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path stroke="${BIRU}" stroke-width="2" d="M6 6H${lebar - 6}"/><path fill="${BIRU}" d="M6 0L12 6L6 12L0 6ZM${lebar - 6} 0L${lebar} 6L${lebar - 6} 12L${lebar - 12} 6Z"/></svg></div>`;
  const LOGO = `<div class="ks-logo"><div class="ks-electra"><svg width="46" height="46" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="22" cy="22" r="20" stroke="${NAVY}" stroke-width="1.6"/><path d="M22 8L29 22L22 36L15 22Z" stroke="#c0913a" stroke-width="1.8"/><path d="M8 22H36M22 8V36" stroke="#c0913a" stroke-width="1.2"/><circle cx="22" cy="22" r="3" fill="#c0913a"/></svg><div><b>ELECTRA</b><small>SKILL ACADEMY</small></div></div><i></i><img src="/img/logo-envisor.svg" width="158" height="60" alt="Envisor Consulting"></div>`;

  // Topik dalam satu kalimat, berhenti sebelum melebihi ruang kartunya.
  function topikRingkas(daftar, batas) {
    const pakai = [];
    for (const t of daftar) { if (pakai.length && pakai.join(' · ').length + t.length + 3 > batas) break; pakai.push(t); }
    return pakai.join(' · ');
  }

  function htmlSertifikat(r, nama, topik) {
    const tgl = tglPanjang(r.tanggal);
    const jenis = JENIS[r.jenis] || 'skema';
    const program = r.jenis === 'academy' ? r.akademi : `${r.pelatihan} — ${r.akademi}`;
    const jp = jpRekaman(r);
    const kartu = kartuMateri(r, topik);
    const besar = kartu.length <= KARTU_BESAR;
    const isiHalaman = besar ? KARTU_BESAR : KARTU_RINGKAS;
    const halaman = [];
    for (let i = 0; i < kartu.length; i += isiHalaman) halaman.push({ jenis: 'teori', mulai: i, isi: kartu.slice(i, i + isiHalaman) });
    // Lab dan proyek: satu pita di dasar halaman materi terakhir. Bila labnya
    // banyak, daftarnya mendapat halaman sendiri supaya tidak ada yang terpotong.
    const labPanjang = r.lab.length > LAB_SEBARIS;
    if (labPanjang) for (let i = 0; i < r.lab.length; i += KARTU_RINGKAS) halaman.push({ jenis: 'lab', mulai: i, isi: r.lab.slice(i, i + KARTU_RINGKAS) });
    const pita = (r.lab.length && !labPanjang ? `<p><b>Lab Praktik (terpandu + bukti paham)</b> ${r.lab.map((x) => esc(x.nama)).join(' · ')}</p>` : '')
      + (r.proyek ? `<p><b>Proyek Akhir (penilaian mandiri dengan rubrik)</b> ${esc(r.proyek.judul)} · ${r.proyek.kriteria}/${r.proyek.kriteria} kriteria</p>` : '');
    const angka = [
      [r.modul.length, 'Modul Teori'], [esc(r.skor), `Nilai Akhir · ${esc(predikat(r.skor))}`],
      jp ? [jp, `JP Teori · ${jamDariJp(jp)} jam`] : null, r.lab.length ? [r.lab.length, 'Lab Praktik'] : null, r.proyek ? [1, 'Proyek Akhir (mandiri)'] : null
    ].filter(Boolean).map(([n, t]) => `<div><b>${n}</b><span>${t}</span></div>`).join('');
    const satuKartu = (k, no) => `<article class="ks-kartu"><header><b>${no}</b><h4>${esc(k.judul)}</h4></header>${k.topik.length ? (besar ? `<ul>${k.topik.slice(0, 5).map((t) => `<li><i></i>${esc(t)}</li>`).join('')}</ul>` : `<p>${esc(topikRingkas(k.topik, 105))}</p>`) : ''}<footer><span>${esc(k.kode)}</span><span>${r.jenis === 'academy' ? 'Rerata' : 'Nilai'} <strong>${esc(k.skor)}</strong></span></footer></article>`;
    const satuLab = (x, no) => `<article class="ks-kartu"><header><b>${no}</b><h4>${esc(x.nama)}</h4></header><footer><span>Lab terpandu</span><span><strong>Selesai</strong></span></footer></article>`;
    const halamanMateri = halaman.map((h, hi) => `
      <div class="ks-page ks-materi kl-cert-halaman${besar ? '' : ' is-ringkas'}" id="kl-cert-page-${hi + 2}">
        ${bingkai(`ksm${hi}`, false)}
        <div class="ks-isi">
          <div class="ks-kepala2">
            <div><h3>${h.jenis === 'lab' ? 'Lab Praktik yang Telah Diselesaikan' : 'Materi yang Telah Dipelajari'}</h3>
              <p>${esc(program)}</p>
              <p><strong>${esc(nama)}</strong> · Transkrip ${cakupan(r)}${halaman.length > 1 ? ` (${hi + 1}/${halaman.length})` : ''}</p></div>
            ${hi === 0 ? `<div class="ks-angka">${angka}</div>` : ''}
          </div>
          <div class="ks-grid">${h.isi.map((k, i) => (h.jenis === 'lab' ? satuLab : satuKartu)(k, h.mulai + i + 1)).join('')}</div>
          ${hi === halaman.length - 1 && pita ? `<div class="ks-pita">${pita}</div>` : ''}
          <p class="ks-kaki">ID Sertifikat <strong>${esc(r.certId)}</strong> · Diterbitkan ${esc(tgl)}</p>
        </div>
      </div>`).join('');
    const kelasNama = nama.length > 54 ? ' is-sangat-panjang' : nama.length > 38 ? ' is-panjang' : nama.length > 26 ? ' is-sedang' : '';
    return `
      <div class="ks-page ks-depan" id="kl-cert-page-1">
        ${bingkai('ksd', true)}
        <div class="ks-isi">
          ${LOGO}
          <h2 aria-label="Sertifikat Kelulusan Pelatihan"><span>Sertifikat</span> Kelulusan Pelatihan</h2>
          <p class="ks-untuk">Diberikan kepada:</p>
          <p class="ks-nama${kelasNama}">${esc(nama)}</p>
          ${garis(700)}
          <p class="ks-badan">Atas penyelesaian ${esc(jenis)} <strong>${esc(program)}</strong>:
            ${isiSertifikat(r)}. Diterbitkan di Indramayu, <strong>${esc(tgl)}</strong>.</p>
          <p class="ks-nilai">Nilai akhir <strong>${esc(r.skor)}</strong> · Predikat <strong>${esc(predikat(r.skor))}</strong>${jp ? ` · <strong>${jp} JP</strong> (${jamDariJp(jp)} jam pelatihan)` : ''} · 100% kuis modul lulus</p>
          <div class="ks-ttd"><em>Qashtalani</em>${garis(300)}<b>Dr. Qashtalani Haramaini</b><span>CEO, Envisor Consulting</span><span>Program Director, Electra Skill Academy</span></div>
        </div>
        <div class="ks-qr"><div data-cert-qr-target="${esc(r.certId)}"></div><small>Pindai untuk verifikasi</small></div>
        <div class="ks-medali">${medali('ksg')}</div>
        <p class="ks-kaki">ID Sertifikat <strong>${esc(r.certId)}</strong> · ${esc(location.host)}/verify.html</p>
      </div>
      ${halamanMateri}`;
  }

  // Huruf sertifikat hanya diunduh saat sertifikat dibuat. Bila gagal, dipakai
  // Inter yang sudah ada di halaman.
  function muatHuruf() {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    const siap = Promise.all([400, 500, 600, 700, 800].map((w) => document.fonts.load(`${w} 16px Montserrat`)).concat(document.fonts.load('italic 500 38px "Cormorant Garamond"')));
    return Promise.race([siap, new Promise((res) => setTimeout(res, 4000))]).catch(() => {});
  }

  function toast(judul, pesan, ikon) {
    if (typeof window.esaToast === 'function') window.esaToast(judul, pesan, ikon);
  }

  /* Unduhan sekali klik.
     Safari hanya menerima unduhan yang dimulai selagi klik penggunanya masih
     berlaku (sekitar 5 detik). Membuat PDF bisa lebih lama dari itu, jadi PDF
     dibuat begitu layar kelulusan dibuka, lalu tombolnya menjadi tautan biasa ke
     berkas yang sudah jadi. Kliknya langsung mengunduh, tanpa menunggu apa pun. */
  const _pdf = {};          // kunci → { sidik, janji, hasil }
  const TEKS_UNDUH = 'Unduh sertifikat (PDF)';
  let _antre = Promise.resolve(), _mintaUnduh = null;

  function siapkanPdf(kunci) {
    const r = baca()[kunci];
    const profil = dataESA().profile || {};
    const nama = r && (r.nama || profil.name);
    if (!nama || typeof window.esaLoadPDFLibraries !== 'function') return Promise.reject(new Error('belum siap'));
    if (!r.nama) r.nama = nama;
    sinkron(r, profil);
    simpanRekaman(r);
    const sidik = JSON.stringify([r, nama]);
    const ada = _pdf[kunci];
    if (ada && ada.sidik === sidik) return ada.janji;
    if (ada && ada.hasil) URL.revokeObjectURL(ada.hasil.url);
    const isi = _pdf[kunci] = { sidik, hasil: null };
    isi.janji = _antre.then(() => buatPdf(r, nama)).then((hasil) => (isi.hasil = hasil));
    _antre = isi.janji.catch(() => {});
    isi.janji.catch((e) => { console.error('[Kelulusan] PDF gagal:', e); if (_pdf[kunci] === isi) delete _pdf[kunci]; });
    return isi.janji;
  }

  // Safari salah menghitung ukuran asli SVG di <img>, sehingga html2canvas
  // memotong logonya. Logo digambar dulu ke PNG tajam (4×).
  async function jadikanPng(img) {
    try {
      const s = new Image(); s.src = img.src; await s.decode();
      const c = document.createElement('canvas'); c.width = img.width * 4; c.height = img.height * 4;
      c.getContext('2d').drawImage(s, 0, 0, c.width, c.height);
      img.src = c.toDataURL('image/png'); await img.decode();
    } catch (e) {}
  }

  async function buatPdf(r, nama) {
    const wadah = document.createElement('div');
    wadah.className = 'esa-cert-container';
    wadah.setAttribute('aria-hidden', 'true');
    try {
      const [topik] = await Promise.all([muatTopik(r), window.esaLoadPDFLibraries(), muatHuruf()]);
      wadah.innerHTML = htmlSertifikat(r, nama, topik);
      document.body.appendChild(wadah);
      if (typeof window.esaRenderCertQRCodes === 'function') await window.esaRenderCertQRCodes(wadah);
      await Promise.all([...wadah.querySelectorAll('img[src$=".svg"]')].map(jadikanPng));
      const { jsPDF } = window.jspdf;
      const pdf = new jsPDF({ orientation: 'landscape', unit: 'px', format: 'a4' });
      const w = pdf.internal.pageSize.getWidth(), h = pdf.internal.pageSize.getHeight();
      for (const [i, hal] of [...wadah.querySelectorAll('.ks-page')].entries()) {
        if (i) pdf.addPage();
        const k = await window.esaGambarSertifikat(hal, '#ffffff');
        pdf.addImage(k.toDataURL('image/jpeg', 0.95), 'JPEG', 0, 0, w, h);
      }
      const berkas = `Sertifikat_Kelulusan_${String(r.pelatihan).replace(/[^\w]+/g, '_')}_${nama.trim().replace(/[\s/\\:*?"<>|]+/g, '_')}.pdf`;
      return { url: URL.createObjectURL(pdf.output('blob')), berkas };
    } finally { wadah.remove(); }
  }

  // Ganti tombol dengan tautan ke PDF yang sudah jadi.
  function pasangTautan(kunci, hasil) {
    const lama = document.querySelector('#kl-overlay [data-kl-unduh]');
    if (!lama || lama.closest('#kl-overlay').dataset.kunci !== kunci) return;
    const a = document.createElement('a');
    a.className = 'kl-unduh'; a.setAttribute('data-kl-unduh', '');
    a.href = hasil.url; a.download = hasil.berkas; a.textContent = TEKS_UNDUH;
    const fokus = document.activeElement === lama;
    lama.replaceWith(a);
    if (fokus) a.focus();
    const buka2 = document.querySelector('#kl-overlay .kl-buka a');
    if (buka2) buka2.href = hasil.url;
    // Sudah diklik sebelum PDF siap: unduh sekarang. Bila peramban menolaknya,
    // tombol yang sama kini tautan biasa, jadi satu ketukan lagi pasti jalan.
    if (_mintaUnduh === kunci) { _mintaUnduh = null; a.click(); }
  }

  function perluNama(r) {
    if (r.nama || (dataESA().profile || {}).name) return false;
    toast('Lengkapi profil', 'Isi nama lengkapmu dulu; nama itu yang tercetak di sertifikat.', '✍️');
    tutup();
    if (typeof window.esaShowProfileCompletion === 'function') window.esaShowProfileCompletion();
    return true;
  }

  // Unggahan atau profil LinkedIn (sertifikat-share.js). Catatannya dipastikan
  // terkirim dulu, supaya tautan sertifikatnya bisa dibuka orang lain.
  function bagikan(kunci, kanal) {
    const r = baca()[kunci];
    if (!r || perluNama(r) || typeof window.esaShareCert !== 'function') return;
    if (!r.tersinkron) { sinkron(r, dataESA().profile); if (r.tersinkron) simpanRekaman(r); }
    window.esaShareCert(kunci, kanal);
  }

  function klikUnduh(kunci, tombol) {
    if (tombol.href) {
      const p = document.querySelector('#kl-overlay .kl-buka');
      if (p) p.hidden = false;
      toast('Unduhan dimulai', 'Sertifikat tersimpan di folder Unduhan.', '✅');
      return;
    }
    const r = baca()[kunci];
    if (!r) return;
    if (perluNama(r)) return;
    _mintaUnduh = kunci;
    tombol.disabled = true; tombol.textContent = 'Menyiapkan PDF…';
    siapkanPdf(kunci).then((h) => pasangTautan(kunci, h)).catch(() => {
      _mintaUnduh = null;
      if (tombol.isConnected) { tombol.disabled = false; tombol.textContent = TEKS_UNDUH; }
      toast('PDF gagal dibuat', 'Periksa koneksi internet lalu coba lagi.', '⚠️');
    });
  }

  // Dari daftar sertifikat di profil: buka layar kelulusannya, unduh di sana.
  function unduh(kunci) {
    const el = document.getElementById('kl-overlay');
    if (!el || el.dataset.kunci !== kunci) buka(kunci);
    const tombol = document.querySelector('#kl-overlay [data-kl-unduh]');
    if (!tombol) return;
    if (tombol.href) tombol.click(); else klikUnduh(kunci, tombol);
  }

  /* Untuk berkas yang baru jadi setelah kliknya lama berlalu (sertifikat level):
     coba unduh, dan tampilkan tautannya supaya satu ketukan pasti berhasil. */
  window.esaSerahkanBerkas = (blob, berkas) => {
    document.getElementById('kl-siap')?.remove();
    const url = URL.createObjectURL(blob), el = document.createElement('div');
    el.id = 'kl-siap'; el.className = 'kl-siap'; el.setAttribute('role', 'status');
    el.innerHTML = '<span>Sertifikat siap.</span><a class="kl-unduh">Unduh PDF</a><button type="button" aria-label="Tutup">×</button>';
    const a = el.querySelector('a'); a.href = url; a.download = berkas;
    el.querySelector('button').onclick = () => el.remove();
    document.body.appendChild(el);
    a.click();
  };
  window.esaUnduhKelulusan = unduh;
  window.esaHtmlSertifikatKelulusan = htmlSertifikat; // dipakai tes tampilan sertifikat
  window.esaTopikSertifikat = muatTopik;

  /* Daftar untuk modal profil (lihat esaDaftarSertifikat di index.html). */
  window.esaDaftarKelulusan = () => Object.values(baca()).filter(Boolean).map((r) => ({
    kunci: r.kunci, satuan: r.levelId ? `${r.levelId}_${r.trackId}` : null, jenis: 'lulus', levelId: 'Kelulusan', levelLabel: cakupan(r),
    jalur: r.jenis === 'academy' ? r.akademi : `${r.pelatihan} · ${r.akademi}`,
    certId: r.certId, tanggal: r.tanggal, skor: r.skor, jumlahModul: r.modul.length,
    pelatihan: r.pelatihan, materi: r.jenis === 'academy' ? [] : r.modul.map((m) => m.title)
  }));

  /* Potongan untuk halaman Academy: tombol di baris atas panggung. */
  window.esaKelulusanLencana = (t, l) => {
    const st = status(t, l);
    // Kelulusan per Academy dari susunan lama tetap bisa dibuka.
    if (!st && !l && baca()[t]) return `<button type="button" class="kl-lencana is-lulus" onclick="esaBukaKelulusan('${esc(t)}')">🎓 Lulus · sertifikat</button>`;
    if (!st || !st.tersedia) return '';
    if (st.sertifikat) {
      return `<button type="button" class="kl-lencana is-lulus" onclick="esaBukaKelulusan('${esc(st.kunci)}')">🎓 Lulus · sertifikat</button>`;
    }
    return `<span class="kl-lencana" title="${st.modulLulus}/${st.modul.length} kuis modul lulus">Kelulusan ${st.persen}%</span>`;
  };

  // Lab dan proyek yang selesai ikut dicatat di sertifikat yang sudah terbit.
  document.addEventListener('esa:lab-selesai', () => periksa(null, { jeda: 900 }));
  document.addEventListener('esa:proyek-selesai', (e) => periksa((e.detail && e.detail.track) || null, { jeda: 600 }));
})();
