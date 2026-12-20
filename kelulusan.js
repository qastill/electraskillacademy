/* ==================================================================
   KELULUSAN PELATIHAN: Teori + Praktik 100% → selebrasi + sertifikat
   ------------------------------------------------------------------
   Sertifikat level yang sudah ada terbit begitu TEORI satu tahap lulus.
   Kelulusan Pelatihan adalah tingkat di atasnya: terbit hanya setelah
   seluruh Teori DAN seluruh Praktik wajib selesai.

   Satuan kelulusan:
     - jalur skema/paket (Energy Audit S6, ISO S24): per skema/paket,
       mis. "S6_L3" = Manajer Energi;
     - Academy lain (kurikulum per peran, kurikulum-peran.js): per PERAN
       KERJA, mis. "S1_P1" = Teknisi Instalasi Bangunan. Bekal dasar,
       pendalaman, dan kit profesi di dalam peran bersifat opsional dan
       tidak punya kelulusan sendiri;
     - tanpa kurikulum-peran.js: per Academy penuh, mis. "S1".
   Syarat:
     - Teori: semua modul satuan itu lulus kuis (≥70) dan rata-ratanya ≥70.
       Untuk peran kerja yang dihitung hanya modul unit kerjanya;
     - Praktik: semua lab BERPANDUAN di daftar Praktik berstatus "Selesai"
       (langkah dicentang + 2 soal bukti paham benar). Lab tanpa panduan
       tetap tampil tetapi tidak dihitung;
     - Proyek akhir (hanya peran kerja): rubriknya dicentang penuh lalu
       ditandai selesai oleh peserta. Ini PENILAIAN MANDIRI dan tercetak
       begitu di sertifikat.
     Skema/paket atau Academy tanpa lab berpanduan belum punya kelulusan
     (bukan otomatis lulus). Peran kerja tanpa lab berpanduan tetap bisa
     lulus lewat Teori + Proyek akhir.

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
    return (CURRICULUM[t] || []).filter((m) => m.level === l);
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
    const total = modul.length + lab.length + (proyek ? 1 : 0);
    const tersedia = modul.length > 0 && (lab.length > 0 || !!proyek);
    const kunci = kunciDari(t, l);
    return Object.assign({
      kunci, trackId: t, levelId: l, modul, modulLulus: lulus.length, skor, lab, labSelesai, proyek,
      persen: total ? Math.floor((lulus.length + labSelesai + (proyek && proyek.selesai ? 1 : 0)) / total * 100) : 0,
      tersedia,
      lengkap: tersedia && lulus.length === modul.length && labSelesai === lab.length && skor >= BATAS_SKOR && (!proyek || proyek.selesai),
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
      lab: st.lab.map((x) => ({ id: x.id, nama: x.nama })),
      proyek: st.proyek ? { judul: st.proyek.judul, kriteria: st.proyek.kriteria.length, tanggal: st.proyek.tanggal } : null,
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
      if (st && st.lengkap && !st.sertifikat) baru.push(terbitkan(st));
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

  // "seluruh Teori dan Praktik", "seluruh Teori, Praktik, dan Proyek akhir", …
  function cakupan(r) {
    const b = ['Teori'];
    if (r.lab.length || !r.proyek) b.push('Praktik');
    if (r.proyek) b.push('Proyek akhir');
    return 'seluruh ' + (b.length > 2 ? `${b.slice(0, -1).join(', ')}, dan ${b[b.length - 1]}` : b.join(' dan '));
  }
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
        <p class="kl-sub">Kamu menuntaskan ${esc(jenis)} <strong>${esc(r.pelatihan)}</strong>: ${esc(cakupan(r))} selesai 100%.</p>
        <dl class="kl-angka">
          <div><dt>Teori</dt><dd>${r.modul.length}/${r.modul.length}</dd><span>modul lulus</span></div>
          <div><dt>Nilai akhir</dt><dd>${esc(r.skor)}</dd><span>predikat ${esc(predikat(r.skor))} · batas lulus ${BATAS_SKOR}</span></div>
          ${r.lab.length || !r.proyek ? `<div><dt>Praktik</dt><dd>${r.lab.length}/${r.lab.length}</dd><span>lab wajib selesai</span></div>` : ''}
          ${r.proyek ? `<div><dt>Proyek akhir</dt><dd>${r.proyek.kriteria}/${r.proyek.kriteria}</dd><span class="kl-mandiri">dinilai mandiri</span></div>` : ''}
        </dl>
        <div class="kl-aksi">
          <button type="button" class="kl-unduh" data-kl-unduh>Unduh sertifikat (PDF)</button>
          <a class="kl-verif" href="/verify.html?id=${encodeURIComponent(r.certId)}" target="_blank" rel="noopener">Cek verifikasi</a>
        </div>
        <p class="kl-id">ID sertifikat <span>${esc(r.certId)}</span> · terbit ${esc(tglPanjang(r.tanggal))}</p>
        <p class="kl-catatan">${esc(PENAFIAN)} Untuk sertifikasi profesi, lanjutkan ke lembaga sertifikasi resmi.</p>
      </div>`;
    document.body.appendChild(el);
    document.documentElement.classList.add('kl-terbuka');
    const selesai = () => { tutup(); if (sebelum && sebelum.focus) try { sebelum.focus(); } catch (e) {} };
    el.addEventListener('click', (e) => {
      if (e.target === el || e.target.closest('[data-kl-tutup]')) selesai();
      else if (e.target.closest('[data-kl-unduh]')) unduh(kunci);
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
  const MUAT_PERTAMA = 11; // baris setinggi 31 px setelah ringkasan angka
  const MUAT_LANJUT = 15;
  function barisTranskrip(r) {
    if (r.jenis !== 'academy') {
      return r.modul.map((m, i) => `
      <tr><td style="width:40px;">${i + 1}</td><td style="width:90px;font-weight:600;color:var(--navy-deep);">${esc(m.code)}</td>
      <td>${esc(m.title)}</td><td class="score-cell" style="width:70px;text-align:right;">${esc(m.skor)}%</td></tr>`);
    }
    const nama = (id) => { const l = typeof LEVELS !== 'undefined' && LEVELS.find((x) => x.id === id); return (l && l.name) || id; };
    const urut = [];
    r.modul.forEach((m) => { const k = m.tingkat || '-'; if (!urut.includes(k)) urut.push(k); });
    return urut.map((k, i) => {
      const ms = r.modul.filter((m) => (m.tingkat || '-') === k);
      const rata = Math.round(ms.reduce((a, m) => a + (m.skor || 0), 0) / Math.max(ms.length, 1));
      return `
      <tr><td style="width:40px;">${i + 1}</td><td style="width:150px;font-weight:600;color:var(--navy-deep);">Tahap ${i + 1} · ${esc(nama(k))}</td>
      <td>${ms.length} modul lulus</td><td class="score-cell" style="width:70px;text-align:right;">${rata}%</td></tr>`;
    });
  }

  // Kalimat isi di halaman depan: apa saja yang dituntaskan.
  function isiSertifikat(r) {
    const b = [`<strong>Teori ${r.modul.length} modul</strong> (rata-rata kuis <strong>${esc(r.skor)}%</strong>)`];
    if (r.lab.length || !r.proyek) b.push(`<strong>Praktik ${r.lab.length} lab terpandu</strong>`);
    if (r.proyek) b.push('<strong>Proyek akhir</strong> yang dinilai mandiri dengan rubrik');
    return b.length > 2 ? `${b.slice(0, -1).join(', ')}, dan ${b[b.length - 1]}` : b.join(' dan ');
  }

  function htmlSertifikat(r, nama) {
    const tgl = tglPanjang(r.tanggal);
    const jenis = JENIS[r.jenis] || 'skema';
    const program = r.jenis === 'academy' ? r.akademi : `${r.pelatihan} — ${r.akademi}`;
    // Baris teori, lalu subjudul Praktik dan baris lab, dibagi ke halaman
    // menurut tinggi: halaman transkrip pertama memuat ringkasan angka.
    const kepalaLab = '<tr><th>No</th><th colspan="2">Lab Praktik (terpandu + bukti paham)</th><th style="text-align:right;">Status</th></tr>';
    const kepalaProyek = '<tr><th>No</th><th colspan="2">Proyek Akhir (penilaian mandiri dengan rubrik)</th><th style="text-align:right;">Rubrik</th></tr>';
    const butir = barisTranskrip(r).map((html) => ({ html, berat: 1, bagian: 'teori' }));
    if (r.lab.length) butir.push({ html: kepalaLab, berat: 1.5, bagian: 'subjudul' });
    r.lab.forEach((x, i) => butir.push({ berat: 1, bagian: 'lab', html: `
      <tr><td style="width:40px;">${i + 1}</td><td colspan="2">${esc(x.nama)}</td><td class="score-cell" style="width:70px;text-align:right;">Selesai</td></tr>` }));
    // Proyek akhir: dinilai peserta sendiri dengan rubrik, dan ditulis begitu.
    if (r.proyek) {
      butir.push({ html: kepalaProyek, berat: 1.5, bagian: 'subjudul' });
      butir.push({ berat: 1.6, bagian: 'proyek', html: `
      <tr><td style="width:40px;">1</td><td colspan="2">${esc(r.proyek.judul)}</td><td class="score-cell" style="width:120px;text-align:right;">${r.proyek.kriteria}/${r.proyek.kriteria} kriteria</td></tr>` });
    }
    const halaman = [[]];
    let muat = 0;
    butir.forEach((b, i) => {
      const batas = halaman.length === 1 ? MUAT_PERTAMA : MUAT_LANJUT;
      // Subjudul Praktik tidak boleh jadi baris terakhir sebuah halaman.
      const tambahan = (b.berat > 1 && butir[i + 1]) ? butir[i + 1].berat : 0;
      if (muat + b.berat + tambahan > batas && halaman[halaman.length - 1].length) { halaman.push([]); muat = 0; }
      halaman[halaman.length - 1].push(b);
      muat += b.berat;
    });
    const kepala = r.jenis === 'academy'
      ? '<tr><th>No</th><th>Tahap</th><th>Modul Teori</th><th style="text-align:right;">Rerata</th></tr>'
      : '<tr><th>No</th><th>Kode</th><th>Modul Teori</th><th style="text-align:right;">Skor</th></tr>';
    const halamanTranskrip = halaman.map((isi, hi) => `
      <div class="esa-cert-page esa-cert-page-2 kl-cert-halaman" id="kl-cert-page-${hi + 2}">
        <div class="esa-cert-bg"></div><div class="esa-cert-border-outer"></div><div class="esa-cert-border-inner"></div>
        <div class="esa-cert-content">
          <div class="esa-cert-p2-header">
            <div class="esa-cert-p2-title">${r.proyek ? (r.lab.length ? 'Transkrip Teori, Praktik &amp; Proyek' : 'Transkrip Teori &amp; Proyek') : 'Transkrip Teori &amp; Praktik'}${halaman.length > 1 ? ` (${hi + 1}/${halaman.length})` : ''}</div>
            <div class="esa-cert-p2-subtitle">${esc(nama)} · ${esc(program)}</div>
          </div>
          ${hi === 0 ? `<div class="esa-cert-p2-summary">
            <div class="esa-cert-p2-summary-item"><div class="esa-cert-p2-summary-num">${r.modul.length}</div><div class="esa-cert-p2-summary-label">Modul Teori</div></div>
            <div class="esa-cert-p2-summary-item"><div class="esa-cert-p2-summary-num">${esc(r.skor)}</div><div class="esa-cert-p2-summary-label">Nilai Akhir · ${esc(predikat(r.skor))}</div></div>
            ${jpRekaman(r) ? `<div class="esa-cert-p2-summary-item"><div class="esa-cert-p2-summary-num">${jpRekaman(r)}</div><div class="esa-cert-p2-summary-label">JP Teori (1 JP = 45 menit)</div></div>` : ''}
            ${r.lab.length || !r.proyek ? `<div class="esa-cert-p2-summary-item"><div class="esa-cert-p2-summary-num">${r.lab.length}</div><div class="esa-cert-p2-summary-label">Lab Praktik</div></div>` : ''}
            ${r.proyek ? `<div class="esa-cert-p2-summary-item"><div class="esa-cert-p2-summary-num">1</div><div class="esa-cert-p2-summary-label">Proyek Akhir (mandiri)</div></div>` : ''}
          </div>` : ''}
          <table class="esa-cert-p2-table">
            ${isi[0].bagian === 'subjudul' ? '' : `<thead>${isi[0].bagian === 'lab' ? kepalaLab : (isi[0].bagian === 'proyek' ? kepalaProyek : kepala)}</thead>`}
            <tbody>${isi.map((b) => b.html).join('')}</tbody>
          </table>
          <div style="margin-top:18px;padding-top:12px;border-top:1px solid var(--line);font-size:10px;color:var(--ink-mute);text-align:center;font-family:var(--sans);">
            Sertifikat ID: <strong style="color:var(--navy-deep);letter-spacing:1px;">${esc(r.certId)}</strong> · Diterbitkan: ${esc(tgl)} · ${esc(PENAFIAN)}
          </div>
        </div>
      </div>`).join('');
    return `
      <div class="esa-cert-page" id="kl-cert-page-1">
        <div class="esa-cert-bg"></div><div class="esa-cert-border-outer"></div><div class="esa-cert-border-inner"></div>
        <div class="esa-cert-corner tl"></div><div class="esa-cert-corner tr"></div><div class="esa-cert-corner bl"></div><div class="esa-cert-corner br"></div>
        <div class="esa-cert-content">
          <div class="esa-cert-header">
            <div class="esa-cert-logo"><svg viewBox="0 0 44 44" fill="none"><circle cx="22" cy="22" r="20" stroke="#1a1d2e" stroke-width="1.5"/><path d="M22 8L29 22L22 36L15 22L22 8Z" stroke="#c9a96e" stroke-width="1.5" fill="none"/><path d="M8 22L36 22M22 8L22 36" stroke="#c9a96e" stroke-width="1"/><circle cx="22" cy="22" r="3" fill="#c9a96e"/></svg></div>
            <div class="esa-cert-brand">Electra Skill Academy</div>
            <div class="esa-cert-brand-line2">— premium technical education —</div>
          </div>
          <div class="esa-cert-title-block">
            <div class="esa-cert-eyebrow">Certificate of Training Completion</div>
            <div class="esa-cert-title">Sertifikat Kelulusan Pelatihan</div>
            <div class="esa-cert-title-italic">${esc(r.jenis === 'academy' ? r.akademi : r.pelatihan)}</div>
            <div class="esa-cert-awarded-to">Diberikan kepada</div>
            <div class="esa-cert-recipient-name">${esc(nama)}</div>
            <p class="esa-cert-body">
              Atas penyelesaian ${esc(jenis)} <strong>${esc(program)}</strong>:
              ${isiSertifikat(r)}. Diterbitkan di Indramayu, <strong>${esc(tgl)}</strong>.
            </p>
            <p class="kl-cert-nilai">Nilai akhir <strong>${esc(r.skor)}</strong> · Predikat <strong>${esc(predikat(r.skor))}</strong>${jpRekaman(r) ? ` · <strong>${jpRekaman(r)} JP</strong> (${jamDariJp(jpRekaman(r))} jam pelatihan)` : ''}</p>
            <p class="kl-cert-penafian">${esc(PENAFIAN)}</p>
          </div>
          <div class="esa-cert-footer">
            <div class="esa-cert-sign">
              <div class="esa-cert-sign-image">Qashtalani</div><div class="esa-cert-sign-line"></div>
              <div class="esa-cert-sign-name">Qashtalani Haramaini, Ph.D.</div>
              <div class="esa-cert-sign-title">Program Director, Electra Skill Academy</div>
            </div>
            <div class="esa-cert-seal"><div class="esa-cert-seal-icon">✦</div><div class="esa-cert-seal-text">ESA<br>Verified</div></div>
            <div class="esa-cert-sign">
              <div class="esa-cert-sign-image" style="font-size:20px;">${r.proyek ? (r.lab.length ? 'Teori + Praktik + Proyek' : 'Teori + Proyek') : 'Teori + Praktik'}</div><div class="esa-cert-sign-line"></div>
              <div class="esa-cert-sign-name">Training Completion</div>
              <div class="esa-cert-sign-title">${r.proyek ? (r.lab.length ? '100% modul, lab wajib &amp; proyek akhir' : '100% modul &amp; proyek akhir') : '100% modul &amp; lab wajib'}</div>
            </div>
          </div>
        </div>
        <div class="esa-cert-meta" style="display:flex;align-items:center;justify-content:space-between;gap:16px;">
          <div>CERTIFICATE ID: <span class="esa-cert-id">${esc(r.certId)}</span><br>
            <small style="opacity:0.7">Verifikasi di ${esc(location.host)}/verify.html?id=${esc(r.certId)}</small></div>
          <div data-cert-qr-target="${esc(r.certId)}" style="width:90px;height:90px;background:#fff;padding:6px;border-radius:6px;flex-shrink:0;"></div>
        </div>
      </div>
      ${halamanTranskrip}`;
  }

  function toast(judul, pesan, ikon) {
    if (typeof window.esaToast === 'function') window.esaToast(judul, pesan, ikon);
  }

  let _mengunduh = false;
  async function unduh(kunci) {
    const semua = baca();
    const r = semua[kunci];
    if (!r || _mengunduh) return;
    const profil = dataESA().profile || {};
    const nama = r.nama || profil.name;
    if (!nama) {
      toast('Lengkapi profil', 'Isi nama lengkapmu dulu; nama itu yang tercetak di sertifikat.', '✍️');
      tutup();
      if (typeof window.esaShowProfileCompletion === 'function') window.esaShowProfileCompletion();
      return;
    }
    if (!r.nama) r.nama = nama;
    sinkron(r, profil);
    simpanRekaman(r);
    if (typeof window.esaLoadPDFLibraries !== 'function') return;
    _mengunduh = true;
    const tombol = document.querySelector('[data-kl-unduh]');
    if (tombol) { tombol.disabled = true; tombol.textContent = 'Menyiapkan PDF…'; }
    try {
      await window.esaLoadPDFLibraries();
      let wadah = document.getElementById('esa-cert-container');
      if (!wadah) { wadah = document.createElement('div'); wadah.id = 'esa-cert-container'; wadah.className = 'esa-cert-container'; document.body.appendChild(wadah); }
      wadah.innerHTML = htmlSertifikat(r, nama);
      if (typeof window.esaRenderCertQRCodes === 'function') window.esaRenderCertQRCodes(wadah);
      await new Promise((res) => setTimeout(res, 400));
      const { jsPDF } = window.jspdf;
      const pdf = new jsPDF({ orientation: 'landscape', unit: 'px', format: 'a4' });
      const w = pdf.internal.pageSize.getWidth(), h = pdf.internal.pageSize.getHeight();
      const h1 = await window.html2canvas(document.getElementById('kl-cert-page-1'), { scale: 2, backgroundColor: '#faf7f0', logging: false });
      pdf.addImage(h1.toDataURL('image/jpeg', 0.95), 'JPEG', 0, 0, w, h);
      for (const hal of wadah.querySelectorAll('.kl-cert-halaman')) {
        pdf.addPage();
        const k = await window.html2canvas(hal, { scale: 2, backgroundColor: '#faf7f0', logging: false });
        pdf.addImage(k.toDataURL('image/jpeg', 0.95), 'JPEG', 0, 0, w, h);
      }
      pdf.save(`Sertifikat_Kelulusan_${String(r.pelatihan).replace(/[^\w]+/g, '_')}_${nama.replace(/\s+/g, '_')}.pdf`);
      wadah.innerHTML = '';
      toast('PDF tersimpan', `Sertifikat kelulusan ${r.pelatihan} sudah diunduh.`, '✅');
    } catch (e) {
      console.error('[Kelulusan] PDF gagal:', e);
      toast('PDF gagal dibuat', 'Periksa koneksi internet lalu coba lagi.', '⚠️');
    } finally {
      _mengunduh = false;
      if (tombol && tombol.isConnected) { tombol.disabled = false; tombol.textContent = 'Unduh sertifikat (PDF)'; }
    }
  }
  window.esaUnduhKelulusan = unduh;
  window.esaHtmlSertifikatKelulusan = htmlSertifikat; // dipakai tes tampilan sertifikat

  /* Daftar untuk modal profil (lihat esaDaftarSertifikat di index.html). */
  window.esaDaftarKelulusan = () => Object.values(baca()).filter(Boolean).map((r) => ({
    kunci: r.kunci, jenis: 'lulus', levelId: 'Kelulusan', levelLabel: r.proyek ? (r.lab.length ? 'Teori + Praktik + Proyek' : 'Teori + Proyek') : 'Teori + Praktik',
    jalur: r.jenis === 'academy' ? r.akademi : `${r.pelatihan} · ${r.akademi}`,
    certId: r.certId, tanggal: r.tanggal, skor: r.skor, jumlahModul: r.modul.length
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
    const rinci = [`Teori ${st.modulLulus}/${st.modul.length} modul`];
    if (st.lab.length || !st.proyek) rinci.push(`Praktik ${st.labSelesai}/${st.lab.length} lab wajib`);
    if (st.proyek) rinci.push(`Proyek akhir ${st.proyek.selesai ? 'selesai' : 'belum selesai'}`);
    return `<span class="kl-lencana" title="${esc(rinci.join(' · '))}">Kelulusan ${st.persen}%</span>`;
  };

  // Lab terakhir bisa diselesaikan di dalam jendela simulator: periksa saat itu juga.
  document.addEventListener('esa:lab-selesai', () => periksa(null, { jeda: 900 }));
  // Proyek akhir bisa jadi syarat terakhir sebuah peran kerja.
  document.addEventListener('esa:proyek-selesai', (e) => periksa((e.detail && e.detail.track) || null, { jeda: 600 }));
})();
