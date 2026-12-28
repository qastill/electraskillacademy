/* Presentation only: curriculum IDs, grading, membership and certificate rules stay authoritative. */
(() => {
  const themes = {
    S1: ['#f2cc86', '#403222', 'Instalasi yang rapi. Sistem yang andal.', 'Instalasi bangunan, pengawatan, proteksi, dan desain kelistrikan.', 'Menganalisis kebutuhan instalasi dan menjelaskan pilihan desain serta proteksinya.', 'WIRING / DESIGN'],
    S2: ['#f0b18d', '#452d2b', 'Pahami mesin. Jaga industri bergerak.', 'Motor listrik, sistem industri, pemeliharaan, dan keandalan.', 'Menyusun pendekatan pemeliharaan dan analisis sistem listrik industri.', 'MOTOR / INDUSTRY'],
    S3: ['#b0ddb4', '#203d32', 'Hubungkan energi dengan kehidupan.', 'Jaringan distribusi, gardu, proteksi, dan smart grid.', 'Menganalisis jaringan distribusi dan menyusun rekomendasi peningkatan keandalan.', 'GRID / DISTRIBUTION'],
    S4: ['#b5d5f4', '#23354c', 'Jelajahi jaringan bertegangan tinggi.', 'Transmisi, gardu induk, proteksi, dan perencanaan sistem tenaga.', 'Menjelaskan analisis dan perencanaan pengembangan jaringan transmisi.', 'POWER / TRANSMISSION'],
    S5: ['#d1bcff', '#35284d', 'Ubah data energi menjadi keputusan.', 'Python, analisis beban, machine learning, dan peramalan energi.', 'Mengolah data energi dan mengevaluasi hasil analisis untuk mendukung keputusan.', 'DATA / INTELLIGENCE'],
    S6: ['#d9df9b', '#363d25', 'Temukan potensi hemat di setiap watt.', 'Pengukuran, audit energi, efisiensi, dan manajemen energi.', 'Mengidentifikasi peluang penghematan dan menjelaskan rekomendasi audit energi.', 'MEASURE / IMPROVE'],
    S7: ['#a6e5cd', '#1e4037', 'Kenali sumber energi masa depan.', 'Sistem pembangkit, turbin, energi terbarukan, dan ekonomi energi.', 'Membandingkan teknologi pembangkit dan menganalisis pilihan pengembangannya.', 'GENERATION / RENEWABLE'],
    S8: ['#ffd48e', '#453421', 'Keselamatan dimulai dari pemahaman.', 'Bahaya listrik, LOTO, manajemen risiko, dan keselamatan kerja.', 'Mengidentifikasi risiko listrik dan menyusun pendekatan pengendaliannya.', 'SAFETY / PROTECTION'],
    S9: ['#e0c1ef', '#402c48', 'Terjemahkan teknologi menjadi solusi.', 'Produk elektrikal, kebutuhan pelanggan, proposal, dan strategi penjualan.', 'Menjelaskan solusi teknis dan menyusun argumentasi nilai untuk pelanggan.', 'SOLUTION / BUSINESS'],
    S10: ['#ffe09a', '#44391f', 'Dari sinar matahari menjadi energi.', 'Panel surya, desain PLTS, pemasangan, dan evaluasi kinerja.', 'Menjelaskan rancangan PLTS serta mengevaluasi pilihan komponen dan kinerjanya.', 'SOLAR / CLEAN ENERGY'],
    S11: ['#bbe5af', '#2a402c', 'Rancang langkah menuju rendah karbon.', 'Emisi, carbon accounting, ESG, dan strategi dekarbonisasi.', 'Menganalisis sumber emisi dan merumuskan prioritas pengurangannya.', 'CARBON / SUSTAINABILITY'],
    S12: ['#a9dfff', '#213c4e', 'Isi energi untuk mobilitas baru.', 'Kendaraan listrik, SPKLU, sistem charging, dan infrastruktur EV.', 'Mengevaluasi kebutuhan charging dan menjelaskan perencanaan infrastruktur EV.', 'EV / CHARGING'],
    S13: ['#cde49d', '#354229', 'Lihat sampah sebagai sumber energi.', 'Biogas, PLTSa, konversi limbah, dan kelayakan proyek energi.', 'Membandingkan teknologi pengolahan limbah menjadi energi beserta kelayakannya.', 'WASTE / ENERGY'],
    S14: ['#9ce9e3', '#164447', 'Molekul kecil. Potensi energi besar.', 'Elektrolisis, green hydrogen, penyimpanan, dan fuel cell.', 'Menjelaskan rantai nilai hidrogen dan mengevaluasi pilihan teknologi serta aplikasinya.', 'H₂ / HYDROGEN'],
    S15: ['#c6e6a4', '#30412a', 'Simpan energi. Seimbangkan kebutuhan.', 'Teknologi baterai, BMS, BESS, dan integrasi penyimpanan ke grid.', 'Menganalisis kebutuhan penyimpanan dan menjelaskan pilihan sistem BESS.', 'BATTERY / STORAGE'],
    S16: ['#bccfff', '#2c3553', 'Beri sistem kemampuan untuk bergerak.', 'PLC, kontrol industri, robotika, dan otomasi cerdas.', 'Menjelaskan rancangan kontrol dan menyusun pendekatan otomasi industri.', 'CONTROL / AUTOMATION'],
    S17: ['#e9dcc6', '#2b3644', 'Rencanakan energi dengan angka yang bisa diuji.', 'Prakiraan beban multi-metode, model hibrida PLTD + PLTS + baterai, dan skenario energi jangka panjang.', 'Menyusun prakiraan beban beberapa skenario dan memodelkan sistem hibrida pulau sampai ukuran PLTS dan baterai.', 'FORECAST / MODEL'],
    S18: ['#b9dcd2', '#1f3a3c', 'Energi besar dari inti yang kecil.', 'Fisika reaktor, PWR/BWR/SMR, proteksi radiasi, keselamatan nuklir, dan regulasi PLTN.', 'Menjelaskan prinsip kerja reaktor dan menilai keselamatan serta kelayakan program PLTN.', 'NUCLEAR / REACTOR'],
    S19: ['#e6cf9e', '#3d3320', 'Rancang aturan yang menggerakkan energi.', 'KEN, RUEN, RUPTL, tarif dan subsidi, PPA, pendanaan transisi, dan analisis kebijakan energi.', 'Menganalisis kebijakan energi dan menyusun rekomendasi berbasis data untuk transisi energi.', 'POLICY / TRANSITION'],
    S20: ['#a8c8f0', '#1e2f45', 'Hitung dulu. Bangun kemudian.', 'ETAP, DIgSILENT, load flow, short circuit, arc flash, dan koordinasi proteksi untuk konsultan dan EPC.', 'Menyusun studi sistem tenaga yang lengkap dan menyiapkan laporan yang siap diaudit klien.', 'STUDY / ETAP · DIgSILENT'],
    S21: ['#eab38c', '#43291a', 'Energi dari perut bumi Indonesia.', 'Eksplorasi, pengeboran, reservoir, PLTP flash dan binary, regulasi panas bumi, dan keekonomian proyek.', 'Menilai potensi lapangan panas bumi dan menjelaskan rancangan pembangkit serta keekonomiannya.', 'GEOTHERMAL / PLTP'],
    S22: ['#b8d4a4', '#25361f', 'Tangkap karbon. Kunci di bawah tanah.', 'Penangkapan CO₂, kompresi, transportasi, penyimpanan geologi, MRV, dan regulasi CCS Indonesia.', 'Menjelaskan rantai nilai CCUS dan menilai kelayakan teknis serta ekonomi proyeknya.', 'CCUS / CO₂ STORAGE'],
    S23: ['#b4b0ea', '#26234a', 'Listrik tak boleh berkedip.', 'Tier, redundansi N+1 dan 2N, UPS, genset, pendinginan, PUE, dan beban AI berdensitas tinggi.', 'Merancang arsitektur daya dan pendingin data center yang andal dan efisien.', 'DATA CENTER / POWER'],
    S24: ['#e6c785', '#1a1d2e', 'Satu sistem untuk energi, aset, lingkungan, dan K3.', 'ISO 50001, 55001, 14001, dan 45001, integrasi sistem manajemen, optimasi sistem utilitas, life cycle costing, dan karbon.', 'Menyusun, mengaudit, dan memadukan sistem manajemen ISO di pabrik dan gedung.', 'PLAN / DO / CHECK / ACT'],
  };
  window.ESA_ACADEMY_THEMES = themes;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  // Potret tiap tingkat dipakai sebagai WebP 480 px (±28 KB), bukan PNG
  // master 1.145×1.374 px (1,5–2,1 MB). Kartunya sendiri hanya ±140 px di
  // ponsel; enam PNG itu (9,8 MB) dulu ikut terunduh setiap kali sebuah
  // Academy dibuka dan menjadi penyebab utama halaman terasa berat di HP.
  // Potret untuk peran kerja (kurikulum-peran.js). Enam potret lama dipakai
  // ulang menurut jenjangnya: Pelaksana, Engineer, Ahli. Wadah modul opsional
  // (bekal dasar, pendalaman, kit) memakai potret pemula dan konsultan.
  const POTRET_TAHAP = { B0: 'L2', D1: 'L5', K1: 'L6' };
  const POTRET_JENJANG = { P: 'L3', E: 'L4', A: 'L5' };
  const potretTahap = (trackId, levelId) => {
    if (/^L[1-6]$/.test(levelId)) return levelId;
    if (POTRET_TAHAP[levelId]) return POTRET_TAHAP[levelId];
    const info = typeof window.esaTahapInfo === 'function' ? window.esaTahapInfo(trackId, levelId) : null;
    return (info && POTRET_JENJANG[info.jenjang]) || null;
  };
  window.esaJourneyCover = (trackId, levelId, num) => {
    const t = themes[trackId];
    if (!t) return '';
    const stageNames = {L1:'Pemula',L2:'Teknisi pemula',L3:'Praktisi',L4:'Perancang',L5:'Ahli',L6:'Konsultan'};
    const potret = potretTahap(trackId, levelId);
    if (!potret) return '';
    return `<img class="journey-stage-world" src="/track-art/${trackId.toLowerCase()}.webp" alt="" loading="lazy" decoding="async"><span class="journey-stage-shade" aria-hidden="true"></span><img class="journey-stage-person" src="/img/journey/${potret.toLowerCase()}.webp" alt="${esc(stageNames[potret])} — ${esc(window.ACADEMY_NAMES[trackId])}" loading="lazy" decoding="async"><span class="journey-cover-topic">${esc(t[5])}</span><span class="journey-cover-level">TAHAP ${esc(num != null ? String(num) : levelId.slice(1))}</span>`;
  };
  // Sampul kartu skema: dunia Academy + potret profesi, tanpa label "TAHAP n"
  // karena skema sertifikasi tidak berurutan. Teks nama ada di kartu, jadi
  // gambarnya dekoratif (alt kosong).
  window.esaSkemaCover = (trackId, levelId) => {
    const potret = themes[trackId] && potretTahap(trackId, levelId);
    if (!potret) return '';
    return `<img class="journey-stage-world" src="/track-art/${trackId.toLowerCase()}.webp" alt="" loading="lazy" decoding="async"><span class="journey-stage-shade" aria-hidden="true"></span><img class="journey-stage-person" src="/img/journey/${potret.toLowerCase()}.webp" alt="" loading="lazy" decoding="async">`;
  };
  // ------------------------------------------------------------------
  // HALAMAN ACADEMY: satu layar per langkah.
  //
  // Dulu halaman Academy memuat semuanya sekaligus: sambutan besar, pilihan
  // skema, daftar modul, dan lab di bawahnya, sehingga peserta harus
  // menggulir jauh dan pilihan pentingnya tenggelam. Sekarang setiap langkah
  // cukup satu layar dan hanya berisi satu keputusan:
  //   jalur skema (S6, S24): skema → Teori atau Praktik → materi
  //   jalur tahap (lainnya): Teori atau Praktik → (Teori) tahap → materi
  // Lab tidak dibagi per tahap, jadi pada jalur tahap Praktik dipilih lebih
  // dulu dan langsung berisi lab bidangnya. Data dan status tiap langkah
  // diatur renderLevels() di index.html; berkas ini hanya merakit tampilan.
  // ------------------------------------------------------------------
  const IKON = {
    teori: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5.5C3 4.7 3.7 4 4.5 4H10a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4.5A1.5 1.5 0 0 1 3 16.5v-11Z"/><path d="M21 5.5c0-.8-.7-1.5-1.5-1.5H14a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h5.5a1.5 1.5 0 0 0 1.5-1.5v-11Z"/></svg>',
    praktik: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3h6"/><path d="M10 3v6.2L4.6 18.4A1.7 1.7 0 0 0 6.1 21h11.8a1.7 1.7 0 0 0 1.5-2.6L14 9.2V3"/><path d="M7.2 15h9.6"/></svg>',
    proyek: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4h6a1 1 0 0 1 1 1v1H8V5a1 1 0 0 1 1-1Z"/><path d="M8 5H6.5A1.5 1.5 0 0 0 5 6.5v12A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5v-12A1.5 1.5 0 0 0 17.5 5H16"/><path d="m9 13 2.2 2.2L15.5 11"/></svg>',
    panah: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
    kembali: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>'
  };
  window.ESA_JL_IKON = IKON;

  // Penjelasan yang baru tampil saat diklik. Layar cukup memuat gambar, nama,
  // dan satu keputusan; keterangan panjang disimpan di sini.
  // o = { label, isi (HTML aman), kelas }
  window.esaInfo = o => `<details class="esa-info${o.kelas ? ' ' + o.kelas : ''}"><summary><i aria-hidden="true">i</i>${esc(o.label)}</summary><div class="esa-info-isi">${o.isi}</div></details>`;
  if (!window._esaInfoSiap && document.addEventListener) {
    window._esaInfoSiap = true;
    const tutup = kecuali => document.querySelectorAll('.esa-info[open]').forEach(d => { if (d !== kecuali) d.open = false; });
    document.addEventListener('click', e => tutup(e.target.closest('.esa-info')));
    document.addEventListener('keydown', e => {
      if (e.key !== 'Escape') return;
      const d = document.querySelector('.esa-info[open]');
      if (d) { d.open = false; d.querySelector('summary').focus(); }
    });
  }

  // Menyiapkan warna Academy pada wadah halaman.
  window.esaJalurTema = trackId => {
    const t = themes[trackId];
    const view = document.getElementById('view-jalur');
    if (!t || !view) return false;
    view.style.setProperty('--journey-accent', t[0]);
    view.style.setProperty('--journey-dark', t[1]);
    view.classList.add('has-journey');
    return true;
  };

  // Panggung satu layar. o = { trackId, langkah, kicker, lencana, lulus (HTML
  // lencana kelulusan dari kelulusan.js), judul, sub,
  // teks (HTML aman), info ({label, isi} penjelasan yang dibuka lewat klik), kembali: {label, aksi}, progres: {passed,total},
  // tambahan (HTML aman di bawah teks, mis. pie Menuju Ahli),
  // potret (HTML gambar pengganti seni jalur), pilihan (HTML kartu), n }.
  window.esaJalurPanggung = o => {
    const t = themes[o.trackId];
    if (!t) return '';
    const name = window.ACADEMY_NAMES[o.trackId];
    const latar = o.potret
      ? `<div class="jl-latar jl-latar-potret" aria-hidden="true">${o.potret}</div>`
      : `<div class="jl-latar" aria-hidden="true"><img src="/track-art/${o.trackId.toLowerCase()}.webp" alt="" fetchpriority="high"></div>`;
    const p = o.progres;
    return `<section class="jl-panggung" data-langkah="${esc(o.langkah)}" aria-labelledby="jl-judul">
      ${latar}
      <div class="jl-salin">
        ${o.kembali ? `<button type="button" class="jl-kembali" onclick="${o.kembali.aksi}">${IKON.kembali}<span>${esc(o.kembali.label)}</span></button>` : ''}
        <div class="journey-kicker">${o.kicker ? `<span class="jl-kicker-utama">${esc(o.kicker)}</span>` : ''}${o.lencana ? `<span>${esc(o.lencana)}</span>` : ''}${o.lulus || ''}</div>
        <h1 id="jl-judul" tabindex="-1">${esc(o.judul || name.replace(' Academy', ''))}${o.sub ? `<em>${esc(o.sub)}</em>` : ''}</h1>
        ${o.teks ? `<p class="journey-learn">${o.teks}</p>` : ''}
        ${o.tambahan || ''}
        ${o.info ? window.esaInfo(o.info) : ''}
        ${p ? `<div class="journey-progress"><span>${p.passed} dari ${p.total} modul lulus</span><span>${Math.round(p.passed / Math.max(p.total, 1) * 100)}%</span><progress aria-label="Progres modul" value="${p.passed}" max="${p.total || 1}"></progress></div>` : ''}
      </div>
      <div class="jl-pilihan" style="--n:${o.n || 1}" data-n="${o.n || 1}">${o.pilihan || ''}</div>
    </section>`;
  };

  // Kartu Teori, Praktik, atau Proyek. k = { bagian, judul, meta, aksi, nonaktif,
  // progres (keluaran esaJalurProgresBagian: pie di kanan kartu) }
  window.esaJalurKartuBagian = k => `
    <button type="button" class="jl-kartu jl-kartu-bagian" data-bagian="${esc(k.bagian)}"${k.nonaktif ? ' disabled' : ` onclick="${k.aksi}"`}>
      <span class="jl-ikon">${IKON[k.bagian] || ''}</span>
      <span class="jl-isi">
        <span class="jl-nama">${esc(k.judul)}</span>
        <span class="jl-meta">${k.meta}</span>
      </span>
      ${k.progres ? pie(k.progres) : `<span class="jl-panah">${IKON.panah}</span>`}
    </button>`;

  // Kartu skema/paket/peran. k = { trackId, levelId, kode, nama, meta, aksi }
  window.esaJalurKartuSkema = k => `
    <button type="button" class="jl-kartu jl-kartu-skema" data-level="${esc(k.levelId)}" onclick="${k.aksi}">
      <span class="jl-foto">${window.esaSkemaCover(k.trackId, k.levelId)}</span>
      <span class="jl-isi">
        <span class="jl-kode">${esc(k.kode)}</span>
        <span class="jl-nama">${esc(k.nama)}</span>
        <span class="jl-meta">${k.meta}</span>
      </span>
    </button>`;

  // Kartu tahap (jalur enam tahap). k = { trackId, levelId, num, nama, tag, meta, status, aksi }
  window.esaJalurKartuTahap = k => `
    <button type="button" class="jl-kartu jl-kartu-tahap is-${esc(k.status)}" data-level="${esc(k.levelId)}" onclick="${k.aksi}">
      <span class="jl-foto">${window.esaJourneyCover(k.trackId, k.levelId, k.num)}${k.status === 'done' ? '<span class="jl-lulus" aria-label="Selesai">✓</span>' : ''}</span>
      <span class="jl-isi">
        <span class="jl-nama">${esc(k.nama)}</span>
        <span class="jl-desc">${esc(k.tag)}</span>
        <span class="jl-meta">${k.meta}</span>
      </span>
    </button>`;

  // ------------------------------------------------------------------
  // PIE CHART PROGRES
  //
  // Satu pie = satu bagian dari satu keseluruhan (berapa persen yang sudah
  // tuntas), jadi hanya satu warna di atas alurnya. Angka persen di tengah
  // dan rinciannya di bawah selalu berupa teks, sehingga artinya tidak
  // bergantung pada warna. Lingkaran r = 15,915 berkeliling tepat 100, jadi
  // panjang busurnya sama dengan nilai persennya.
  // ------------------------------------------------------------------
  // o = { persen 0–100, nama, rinci, mati (bagian tidak disyaratkan) }
  const pie = o => {
    const p = Math.max(0, Math.min(100, Math.round(o.persen || 0)));
    const penuh = p === 100 && !o.mati;
    return `<div class="jl-pie${penuh ? ' is-penuh' : ''}${o.mati ? ' is-mati' : ''}" role="img" aria-label="${esc(o.nama)}: ${o.mati ? esc(o.rinci) : `${p}%, ${esc(o.rinci)}`}">
      <svg viewBox="0 0 36 36" aria-hidden="true">
        <circle class="jl-pie-alur" cx="18" cy="18" r="15.915"/>
        ${o.mati || !p ? '' : `<circle class="jl-pie-isi" cx="18" cy="18" r="15.915" stroke-dasharray="${p} ${100 - p}" transform="rotate(-90 18 18)"/>`}
        <text x="18" y="18" dy=".35em" text-anchor="middle">${o.mati ? '–' : penuh ? '✓' : p + '%'}</text>
      </svg>
      <span class="jl-pie-nama">${esc(o.nama)}</span>
      <span class="jl-pie-rinci">${esc(o.rinci)}</span>
    </div>`;
  };
  // Teori menentukan sertifikat pelatihan (semua kuis modul lulus). Praktik dan
  // Proyek akhir pengayaan: progresnya tampil, tetapi tidak menahan sertifikat.
  const bagianProgres = st => {
    const b = [{ nama: 'Teori', persen: st.modul.length ? st.modulLulus / st.modul.length * 100 : 0, rinci: `${st.modulLulus}/${st.modul.length} kuis lulus` }];
    if (st.lab.length) b.push({ nama: 'Praktik', persen: st.labSelesai / st.lab.length * 100, rinci: `${st.labSelesai}/${st.lab.length} lab` });
    else b.push({ nama: 'Praktik', mati: true, rinci: 'Lab disiapkan' });
    if (st.proyek) {
      const k = st.proyek.kriteria.length;
      // Rubrik penuh belum berarti selesai: peserta masih harus menyatakannya.
      b.push({ nama: 'Proyek akhir', persen: st.proyek.selesai ? 100 : Math.min(99, k ? st.proyek.terpenuhi / k * 100 : 0),
        rinci: st.proyek.selesai ? 'Selesai' : st.proyek.terpenuhi === k && k ? 'Nyatakan selesai' : `${st.proyek.terpenuhi}/${k} kriteria` });
    }
    return b;
  };
  // Pie untuk tiap kartu bagian: { teori, praktik, proyek }.
  window.esaJalurProgresBagian = st => {
    const b = bagianProgres(st), o = {};
    b.forEach(x => { o[{ Teori: 'teori', Praktik: 'praktik', 'Proyek akhir': 'proyek' }[x.nama]] = x; });
    return o;
  };
  // Sesudah semua kuis lulus: satu baris dengan tombol sertifikat.
  window.esaJalurPanelProgres = st => {
    if (!st.sertifikat) return '';
    const kunci = String(st.kunci).replace(/[^A-Za-z0-9_-]/g, '');
    return `<div class="jl-progres is-lulus" data-bagian="progres"><p class="jl-pg-ket"><b>Lulus.</b> Sertifikat pelatihanmu sudah terbit. <button type="button" class="jl-pg-buka" onclick="esaBukaKelulusan('${kunci}')">Buka sertifikat</button></p></div>`;
  };
  // Isi penjelasan layar peran: apa yang dipelajari tiap peran + progresnya.
  window.esaJalurDaftarPeran = daftar => `<ul class="jl-ahli-peran">${(daftar || []).map(x => {
    const lulus = x.st && (x.st.sertifikat || x.st.lengkap);
    return `<li${lulus ? ' class="is-lulus"' : ''}><span><b>${esc(x.nama)}</b>${x.untuk ? esc(x.untuk) : ''}</span>${x.st && x.st.tersedia ? `<em>${lulus ? 'Lulus' : x.st.persen + '%'}</em>` : ''}</li>`;
  }).join('')}</ul>`;
  // Menuju Ahli: gabungan semua peran di satu bidang. daftar = [{ nama, st }]
  window.esaJalurPieAhli = daftar => {
    const d = (daftar || []).filter(x => x.st && x.st.tersedia);
    if (d.length < 2) return '';
    const hitung = st => ({
      selesai: st.modulLulus,
      total: st.modul.length
    });
    const semua = d.map(x => hitung(x.st));
    const selesai = semua.reduce((n, x) => n + x.selesai, 0), total = semua.reduce((n, x) => n + x.total, 0);
    const lulus = d.filter(x => x.st.sertifikat || x.st.lengkap).length;
    return `<div class="jl-ahli">${pie({ nama: 'Menuju Ahli', persen: total ? selesai / total * 100 : 0, rinci: `${lulus} dari ${d.length} peran lulus` })}
    </div>`;
  };


  // ------------------------------------------------------------------
  // RINGKASAN KURSUS PER PERAN
  //
  // Format baku halaman kursus: tujuan, untuk siapa, prasyarat, isi, jam
  // belajar, cara lulus, sertifikat. Di layar peran tampil sebagai satu baris
  // fakta singkat (supaya tetap satu layar); rinciannya dibuka di dialog.
  // Jam belajar: 1 JP = 45 menit. Lab memakai durasi di daftar lab; proyek
  // akhir memakai perkiraan per jenjang dan ditulis sebagai perkiraan.
  // ------------------------------------------------------------------
  const MENIT_JP = 45;
  const JAM_PROYEK = { P: 6, E: 10, A: 16 };
  const JAM_PER_MINGGU = 5;
  const SASARAN = {
    P: 'Teknisi, lulusan SMK/D3, atau pekerja lapangan yang ingin bekerja sebagai {peran}.',
    E: 'Lulusan D4/S1 teknik, atau teknisi berpengalaman yang ingin naik ke peran engineer.',
    A: 'Engineer berpengalaman yang menyiapkan diri merancang, memimpin, atau meninjau pekerjaan di bidang ini.'
  };
  const menitLab = id => {
    const cari = typeof SIMULATORS !== 'undefined' && Array.isArray(SIMULATORS) ? SIMULATORS.find(x => x.id === id) : null;
    const m = cari && /(\d+)\s*menit/.exec(cari.duration || '');
    return m ? +m[1] : 30;
  };
  const fmtJam = j => (Math.round(j * 2) / 2).toLocaleString('id-ID');
  const _ringkas = {};
  // o = { trackId, levelId, tahap, modules, labs, peran (semua peran di Academy), akademi }
  window.esaRingkasanPeran = o => {
    const t = o.tahap;
    if (!t) return null;
    const unit = t.unit || [];
    const jp = (o.modules || []).reduce((n, m) => n + (+m.jp || 0), 0);
    const lab = (o.labs || []).map(l => ({ id: l.id, nama: l.nama, menit: menitLab(l.id) }));
    const jamTeori = jp * MENIT_JP / 60;
    const jamLab = lab.reduce((n, l) => n + l.menit, 0) / 60;
    const jamProyek = t.proyek ? (JAM_PROYEK[t.jenjang] || 8) : 0;
    const jam = jamTeori + jamLab + jamProyek;
    const urut = ['P', 'E', 'A'];
    const sebelum = (o.peran || []).filter(p => p.id !== t.id && urut.indexOf(p.jenjang) === urut.indexOf(t.jenjang) - 1);
    const r = {
      kunci: `${o.trackId}_${o.levelId}`, trackId: o.trackId, levelId: o.levelId, judul: t.name, akademi: o.akademi || '',
      jenjang: (window.ESA_JENJANG || {})[t.jenjang] || '', untuk: o.untuk || t.untuk || '',
      tujuan: unit.map(u => u.nama), proyek: t.proyek || '',
      sasaran: (SASARAN[t.jenjang] || SASARAN.E).replace('{peran}', t.name),
      prasyarat: sebelum.length ? `Disarankan sudah menuntaskan peran ${sebelum.map(p => p.name).join(' atau ')}, atau punya pengalaman setara.`
        : unit.length ? 'Tidak ada. Kalau dasarnya belum kuat, mulai dari peran pertama di Academy ini.'
        : 'Tidak ada syarat formal. Pengalaman kerja di bidang ini membantu.',
      unit: unit.length, modul: (o.modules || []).length, jp, lab, jamTeori, jamLab, jamProyek, jam,
      minggu: Math.max(1, Math.ceil(jam / JAM_PER_MINGGU)),
      paket: !!o.paket,
      peranLain: (o.peran || []).filter(p => p.id !== t.id).map(p => ({ id: p.id, nama: p.name, jenjang: (window.ESA_JENJANG || {})[p.jenjang] || '' }))
    };
    _ringkas[r.kunci] = r;
    return r;
  };

  // ── Ringkasan Program & Detail program ───────────────────────────
  // Pola penyajian kursus: kotak Ringkasan Program (Acuan, Metode, Durasi,
  // Sertifikat) di layar peran, dan halaman Detail program yang urut:
  // situasi → jawaban singkat → hasil kerja → cara kerja → untuk siapa →
  // acuan → contoh hitung → FAQ → pelatihan terkait. Teks per Academy ada di
  // /data/program-peran.js (dimuat saat halaman detail dibuka); angka jam,
  // unit, lab, dan proyek dihitung dari kurikulum di atas.
  const _acuanAkademi = t => ((window.ESA_KURIKULUM || {}).academy || {})[t]?.acuan || '';
  // Acuan singkat dari teks acuan kurikulum: dua nomor pertama beserta
  // jenisnya (SKKNI, PP, Permenaker). Bila teks diawali "Tidak ada", kotak
  // menyebut terus terang bahwa belum ada SKKNI khusus.
  const acuanSingkat = (r, ringkas) => {
    const teks = _acuanAkademi(r.trackId);
    if (/^Tidak (ada|ditemukan)/i.test(teks)) {
      const iso = ((teks.match(/ISO\s+\d{4,5}(?:,\s*\d{4,5})*/) || [''])[0].match(/\d{4,5}/g) || []);
      if (ringkas) return 'Belum ada SKKNI khusus';
      return iso.length ? `Belum ada SKKNI khusus; mengacu ISO ${iso.join(', ')}` : 'Belum ada SKKNI khusus; lihat detail program';
    }
    const nomor = [];
    for (const m of teks.matchAll(/\d+\/\d{4}/g)) {
      const jenis = (teks.slice(0, m.index).match(/(SKKNI|Permenaker|Permen ESDM|PP)(?!.*(SKKNI|Permenaker|Permen ESDM|PP))/) || [])[1] || 'SKKNI';
      if (!nomor.some(n => n[1] === m[0])) nomor.push([jenis, m[0]]);
    }
    if (!nomor.length) return 'Standar dan regulasi bidang ini';
    if (ringkas) return nomor[0].join(' ') + (nomor.length > 1 ? ` (+${nomor.length - 1})` : '');
    const dua = nomor.slice(0, 2);
    const lagi = nomor.length > 2;
    const teksDua = dua[1] && dua[1][0] === dua[0][0] ? `${dua[0][0]} ${dua[0][1]}${lagi ? ', ' : ' dan '}${dua[1][1]}` : dua.map(n => n.join(' ')).join(', ');
    return teksDua + (lagi ? ' dan lainnya' : '');
  };
  const metodeTeks = (r, panjang) => {
    const bagian = ['video', 'materi baca', 'kuis per modul'];
    if (r.lab.length) bagian.push(`${r.lab.length} lab simulasi`);
    if (r.proyek) bagian.push('proyek akhir');
    return panjang ? `Belajar mandiri daring: ${bagian.join(', ')}. Lab berjalan langsung di peramban.`
      : ['Mandiri daring', r.lab.length ? `${r.lab.length} lab` : '', r.proyek ? 'proyek' : ''].filter(Boolean).join(' · ');
  };
  const sertifikatTeks = (r, panjang) => panjang
    ? `Sertifikat penyelesaian pelatihan Electra, mencantumkan nilai akhir, predikat, jumlah JP, dan kode QR untuk verifikasi. Ini bukan sertifikat kompetensi BNSP${r.paket ? ' atau sertifikat auditor terdaftar' : ''}, dan Electra bukan lembaga sertifikasi.`
    : 'Electra, bukan BNSP';
  const keDetail = "esaJalurKe('materi',{bagian:'program'})";
  // Penjelasan peran di layar peran (dibuka lewat klik) + tombol ke halaman detail.
  window.esaRingkasanFakta = (r, untuk, catatan) => !r ? '' : window.esaInfo({ label: 'Tentang program', kelas: 'jl-program', isi: `
      ${untuk ? `<p>${esc(untuk)}</p>` : ''}
      <dl class="jl-program-grid">
        <div><dt>Acuan</dt><dd>${esc(acuanSingkat(r))}</dd></div>
        <div><dt>Metode</dt><dd>${esc(metodeTeks(r))}</dd></div>
        <div><dt>Durasi</dt><dd>± ${fmtJam(r.jam)} jam · ± ${r.minggu} minggu</dd></div>
        <div><dt>Sertifikat</dt><dd>Terbit saat semua kuis modul lulus (minimal 70). ${esc(catatan || 'Sertifikat pelatihan Electra, bukan BNSP.')}</dd></div>
      </dl>
      <button type="button" class="jl-program-buka" onclick="${keDetail}">Detail program <span aria-hidden="true">→</span></button>` });
  // Pemanggil lama (dialog rincian) diarahkan ke halaman detail.
  window.esaBukaRingkasan = () => { if (typeof window.esaJalurKe === 'function') window.esaJalurKe('materi', { bagian: 'program' }); };

  // Data teks program dimuat sekali, saat halaman detail pertama dibuka.
  let _programMuat = null;
  window.esaMuatProgram = cb => {
    if (window.ESA_PROGRAM) { cb && cb(); return; }
    if (!_programMuat) {
      _programMuat = [];
      const s = document.createElement('script');
      s.src = '/data/program-peran.js?v=1';
      s.onload = s.onerror = () => { if (!window.ESA_PROGRAM) window.ESA_PROGRAM = {}; const f = _programMuat; _programMuat = null; f.forEach(x => { try { x(); } catch (e) {} }); };
      document.head.appendChild(s);
    }
    if (cb) _programMuat.push(cb);
  };

  const FAQ_UMUM = [
    { q: 'Apakah sertifikatnya sertifikat BNSP?', a: 'Bukan. Kamu mendapat sertifikat penyelesaian pelatihan Electra yang bisa diverifikasi lewat kode QR. Electra bukan lembaga sertifikasi profesi. Kalau kamu butuh sertifikat kompetensi, uji kompetensinya dilakukan terpisah di lembaga yang berwenang.' },
    { q: 'Kapan bisa mulai, dan berapa lama selesainya?', a: `Belajar mandiri, mulai kapan saja. Lama belajar tergantung waktumu. Perkiraan durasi di atas memakai ${JAM_PER_MINGGU} jam belajar per minggu.` },
    { q: 'Perlu alat atau perangkat lunak apa?', a: 'Cukup peramban di laptop atau HP. Video, kuis, dan lab simulasi berjalan di peramban. Perangkat lunak industri yang dibahas di modul tidak wajib kamu miliki untuk lulus.' },
    { q: 'Bagaimana kalau nilai kuis belum mencapai 70?', a: 'Pelajari lagi materi dan video modulnya, lalu kerjakan ulang kuisnya. Modul baru dihitung lulus setelah skornya minimal 70.' },
    { q: 'Bisa dipakai untuk pelatihan tim atau instansi?', a: 'Bisa. Lihat halaman Electra untuk Institusi untuk pilihan akun tim dan pemantauan progres peserta.' }
  ];

  // o = { r, kembaliAksi } ; r dari esaRingkasanPeran.
  window.esaProgramHtml = r => {
    if (!r) return '<div class="jl-detail"><p>Ringkasan program untuk bagian ini belum tersedia.</p></div>';
    if (!window.ESA_PROGRAM) {
      window.esaMuatProgram(() => {
        const st = window._esaJl || {};
        if (st.track === r.trackId && st.langkah === 'materi' && window._esaBagian === 'program' && typeof window.esaJalurKe === 'function') window.esaJalurKe('materi', { bagian: 'program' });
      });
      return '<div class="jl-detail"><p class="jl-detail-muat">Menyiapkan detail program…</p></div>';
    }
    const P = window.ESA_PROGRAM[r.trackId] || {};
    const hasil = (P.hasil || {})[r.levelId] || [];
    const sec = (id, judul, isi, kelas = '') => isi ? `<details class="jl-dsec${kelas ? ' ' + kelas : ''}" name="jl-detail"><summary><h3 id="jl-d-${id}">${judul}</h3></summary><div class="jl-dsec-isi">${isi}</div></details>` : '';
    const ul = xs => xs && xs.length ? `<ul>${xs.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '';
    // Cara kerja: lima langkah dari angka peran itu sendiri.
    const langkah = [
      ['Cek prasyarat', r.prasyarat],
      [`Pelajari ${r.unit ? `${r.unit} unit kerja` : `${r.modul} modul`}`, `${r.modul} modul berisi video, materi baca, dan kuis.${r.tujuan.length ? ' Unit kerjanya: ' + r.tujuan.join('; ') + '.' : ''}`],
      ['Lulus kuis tiap modul', 'Sepuluh soal per modul, skor minimal 70. Begitu semua kuis modul lulus, sertifikat penyelesaian langsung terbit dan bisa diverifikasi.'],
      r.lab.length ? [`Perdalam dengan ${r.lab.length} lab (pengayaan)`, `Di bagian Praktik: ${r.lab.map(l => l.nama).filter(Boolean).join(', ')}. Centang langkahnya dan jawab dua soal bukti paham di tiap lab.`]
        : ['Latih di bagian Praktik (pengayaan)', 'Pakai lab dan kalkulator bidang ini untuk mencoba angka sendiri.'],
      ...(r.proyek ? [['Susun proyek akhir (pengayaan)', `${r.proyek}. Centang rubriknya sampai penuh; hasilnya ikut tercatat di transkrip sertifikat dan bisa kamu pakai sebagai portofolio.`]] : [])
    ];
    const contoh = P.contoh ? `<div class="jl-contoh"><span class="jl-contoh-tanda">Contoh</span>
        <h4>${esc(P.contoh.judul)}</h4><p>${esc(P.contoh.soal)}</p>
        <ol>${(P.contoh.langkah || []).map(x => `<li>${esc(x)}</li>`).join('')}</ol>
        <p class="jl-contoh-hasil"><b>Hasil:</b> ${esc(P.contoh.hasil)}</p>
        <p class="jl-contoh-catatan">Angka di atas contoh untuk latihan, bukan data proyek nyata.</p></div>` : '';
    const faq = [...(P.faq || []), ...FAQ_UMUM].map(f => `<details class="jl-faq"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('');
    const terkaitPeran = r.peranLain.map(p => `<button type="button" class="jl-terkait" onclick="esaJalurKe('bagian',{level:'${esc(p.id)}'})"><small>${esc(r.akademi.replace(' Academy', ''))}${p.jenjang ? ' · ' + esc(p.jenjang) : ''}</small><span>${esc(p.nama)}</span></button>`);
    const terkaitAkademi = (P.terkait || []).filter(id => (window.ACADEMY_NAMES || {})[id]).map(id => `<button type="button" class="jl-terkait" onclick="openJalur('${esc(id)}')"><small>Academy lain</small><span>${esc(window.ACADEMY_NAMES[id])}</span></button>`);
    return `<div class="jl-detail">
      <details class="jl-dsec jl-dringkas" name="jl-detail" open><summary><h3 id="jl-d-ringkas">Ringkasan program</h3></summary><div class="jl-dsec-isi">
        <dl class="jl-program-grid jl-program-grid-terang">
          <div><dt>Acuan</dt><dd>${esc(acuanSingkat(r))}</dd></div>
          <div><dt>Metode</dt><dd>${esc(metodeTeks(r, true))}</dd></div>
          <div><dt>Durasi</dt><dd><b>± ${fmtJam(r.jam)} jam</b>: teori ${r.jp} JP (${fmtJam(r.jamTeori)} jam, 1 JP = ${MENIT_JP} menit)${r.lab.length ? `, lab ${fmtJam(r.jamLab)} jam` : ''}${r.jamProyek ? `, proyek akhir ± ${r.jamProyek} jam (perkiraan)` : ''}. Sekitar ${r.minggu} minggu dengan ${JAM_PER_MINGGU} jam per minggu.</dd></div>
          <div><dt>Sertifikat</dt><dd>${esc(sertifikatTeks(r, true))}</dd></div>
        </dl></div>
      </details>
      ${sec('situasi', 'Berangkat dari situasi kerja', ul(P.situasi))}
      ${sec('jawaban', 'Jawaban singkat', (P.jawaban ? `<p>${esc(P.jawaban)}</p>` : '') + (r.untuk ? `<p class="jl-dperan"><b>${esc(r.judul)}:</b> ${esc(r.untuk)}</p>` : ''))}
      ${sec('hasil', 'Hasil yang bisa dipakai kerja', ul(hasil))}
      ${sec('cara', `Cara kerja dalam ${langkah.length} langkah`, `<ol class="jl-langkah">${langkah.map(([j, t]) => `<li><b>${esc(j)}</b><span>${esc(t)}</span></li>`).join('')}</ol>`)}
      ${sec('siapa', 'Untuk siapa', `<p>${esc(r.sasaran)}</p><p><b>Prasyarat:</b> ${esc(r.prasyarat)}</p>`)}
      ${sec('acuan', 'Acuan yang dipakai', ul(P.acuanDetail) + (_acuanAkademi(r.trackId) ? `<p class="jl-dcatatan"><b>Standar kompetensi terkait:</b> ${esc(_acuanAkademi(r.trackId))}</p>` : ''))}
      ${sec('contoh', 'Contoh hitung', contoh)}
      ${sec('faq', 'Pertanyaan yang sering muncul', faq)}
      ${sec('terkait', 'Pelatihan terkait', terkaitPeran.length || terkaitAkademi.length ? `<div class="jl-terkait-grid">${terkaitPeran.join('')}${terkaitAkademi.join('')}</div>` : '')}
    </div>`;
  };

  // Kepala langkah materi: tombol kembali, judul, dan sakelar Teori/Praktik
  // supaya peserta bisa berpindah tanpa kembali ke layar pilihan.
  // o = { judul, eyebrow, kembali: {label, aksi}, bagian, sakelar: {teori, praktik, proyek?} (aksi) }
  // Bagian ("· Teori") tetap terbaca pembaca layar, tetapi di layar cukup sakelarnya.
  const judulKepala = o => {
    const i = o.sakelar && o.bagian !== 'program' ? o.judul.lastIndexOf(' · ') : -1;
    return i < 0 ? esc(o.judul) : `${esc(o.judul.slice(0, i))}<span class="jl-kepala-bagian">${esc(o.judul.slice(i))}</span>`;
  };
  window.esaJalurKepalaMateri = o => `
    <header class="jl-kepala">
      ${o.trackId ? `<img class="jl-kepala-seni" src="/track-art/${o.trackId.toLowerCase()}.webp" alt="" aria-hidden="true">` : ''}
      <button type="button" class="jl-kembali jl-kembali-terang" onclick="${o.kembali.aksi}">${IKON.kembali}<span>${esc(o.kembali.label)}</span></button>
      <div class="jl-kepala-teks"><span class="journey-eyebrow">${esc(o.eyebrow || '')}</span><h2 id="jl-judul" tabindex="-1">${judulKepala(o)}</h2></div>
      ${o.sakelar ? `<div class="jl-sakelar" role="group" aria-label="Pindah bagian">
        ${['teori', 'praktik', ...(o.sakelar.proyek ? ['proyek'] : [])].map(b => `<button type="button" class="${o.bagian === b ? 'is-active' : ''}" aria-pressed="${o.bagian === b}"${o.sakelar[b] ? ` onclick="${o.sakelar[b]}"` : ' disabled'}>${IKON[b]}<span>${{ teori: 'Teori', praktik: 'Praktik', proyek: 'Proyek' }[b]}</span></button>`).join('')}
      </div>` : ''}
    </header>`;
})();
