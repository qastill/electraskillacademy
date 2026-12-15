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
  window.esaJourneyCover = (trackId, levelId, num) => {
    const t = themes[trackId];
    if (!t) return '';
    const stageNames = {L1:'Pemula',L2:'Teknisi pemula',L3:'Praktisi',L4:'Perancang',L5:'Ahli',L6:'Konsultan'};
    if (!stageNames[levelId]) return '';
    return `<img class="journey-stage-world" src="/track-art/${trackId.toLowerCase()}.webp" alt="" loading="lazy" decoding="async"><span class="journey-stage-shade" aria-hidden="true"></span><img class="journey-stage-person" src="/img/journey/${levelId.toLowerCase()}.webp" alt="${esc(stageNames[levelId])} — ${esc(window.ACADEMY_NAMES[trackId])}" loading="lazy" decoding="async"><span class="journey-cover-topic">${esc(t[5])}</span><span class="journey-cover-level">TAHAP ${esc(num != null ? String(num) : levelId.slice(1))}</span>`;
  };
  // Sampul kartu skema: dunia Academy + potret profesi, tanpa label "TAHAP n"
  // karena skema sertifikasi tidak berurutan. Teks nama ada di kartu, jadi
  // gambarnya dekoratif (alt kosong).
  window.esaSkemaCover = (trackId, levelId) => {
    if (!themes[trackId] || !/^L[1-6]$/.test(levelId)) return '';
    return `<img class="journey-stage-world" src="/track-art/${trackId.toLowerCase()}.webp" alt="" loading="lazy" decoding="async"><span class="journey-stage-shade" aria-hidden="true"></span><img class="journey-stage-person" src="/img/journey/${levelId.toLowerCase()}.webp" alt="" loading="lazy" decoding="async">`;
  };
  // Halaman Academy punya dua bagian: Teori (skema/tingkat + modul) dan
  // Praktik (lab & simulator). Teori tampil lebih dulu; lab baru muncul saat
  // tombol Praktik di sambutan diklik, supaya halaman utama tidak penuh kartu
  // lab. Pilihan disimpan di window._esaBagian agar tetap bertahan ketika
  // renderLevels() merender ulang (mis. saat pindah skema).
  window.esaJourneyGo = (bagian, btn) => {
    const praktik = document.getElementById('journey-praktik');
    const teori = document.getElementById('journey-teori');
    if (bagian === 'praktik' && !praktik) bagian = 'teori';
    window._esaBagian = bagian;
    const wadah = (btn && btn.parentElement) || document.querySelector('.journey-switch');
    if (wadah) for (const b of wadah.querySelectorAll('.jswitch-btn')) {
      const aktif = b.dataset.bagian === bagian;
      b.classList.toggle('is-active', aktif);
      b.setAttribute('aria-pressed', aktif ? 'true' : 'false');
    }
    if (praktik) praktik.hidden = bagian !== 'praktik';
    if (teori) teori.hidden = bagian === 'praktik';
    const sasaran = bagian === 'praktik' ? praktik : teori;
    if (!sasaran || !btn) return;
    const halus = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    sasaran.scrollIntoView({ behavior: halus ? 'smooth' : 'auto', block: 'start' });
  };

  // opsi: { skema: true } untuk jalur sertifikasi (S6) yang tahapnya berupa
  // skema BNSP, atau { skema: true, paket: true } untuk katalog pelatihan (S24)
  // yang tahapnya berupa paket; keduanya dipilih bebas. Asal opsi skema:
  // skema yang dipilih bebas; { adaPraktik } menentukan apakah tombol Praktik
  // ditampilkan; { bagian } bagian yang sedang terbuka ('teori' | 'praktik').
  window.esaJourneyHero = (trackId, data, opsi = {}) => {
    const t = themes[trackId];
    if (!t) return '';
    const view = document.getElementById('view-jalur');
    view.style.setProperty('--journey-accent', t[0]);
    view.style.setProperty('--journey-dark', t[1]);
    view.classList.add('has-journey');
    const total = data.reduce((n,d) => n+d.total,0);
    const passed = data.reduce((n,d) => n+d.passed,0);
    const bagian = opsi.bagian === 'praktik' ? 'praktik' : 'teori';
    // Jalur skema: tombol utama membuka skema yang sedang dipilih, bukan
    // "tahap berikutnya", karena skema tidak berurutan.
    const next = (opsi.skema && data.find(d => d.lvl.id === opsi.aktif)) || data.find(d => d.total && !d.complete) || data[0];
    const name = window.ACADEMY_NAMES[trackId];
    return `<section class="journey-hero" aria-label="Tentang ${esc(name)}">
      <div class="journey-copy"><div class="journey-kicker">ELECTRA ORIGINAL LEARNING PATH <span>● ${opsi.paket ? `${data.length} PAKET PELATIHAN` : opsi.skema ? `${data.length} SKEMA BNSP` : `${data.length} TAHAP`}</span></div>
      <h1>${esc(name.replace(' Academy',''))}<em>${esc(t[2])}</em></h1>
      <p class="journey-learn"><strong>Di sini kamu akan belajar</strong> ${esc(t[3])} ${opsi.paket ? 'Pilih paket pelatihan yang sesuai pekerjaanmu; tiap paket berdiri sendiri.' : opsi.skema ? 'Pilih skema sertifikasi BNSP yang sesuai pekerjaanmu.' : 'Mulai dari fondasi listrik, lalu masuk ke spesialisasimu.'}</p>
      ${opsi.adaPraktik === false ? '' : `<div class="journey-switch" role="group" aria-label="Pilih bagian">
        <button type="button" class="jswitch-btn${bagian === 'teori' ? ' is-active' : ''}" data-bagian="teori" aria-pressed="${bagian === 'teori'}" onclick="esaJourneyGo('teori', this)"><b>Teori</b><small>Modul &amp; video</small></button>
        <button type="button" class="jswitch-btn${bagian === 'praktik' ? ' is-active' : ''}" data-bagian="praktik" aria-pressed="${bagian === 'praktik'}" onclick="esaJourneyGo('praktik', this)"><b>Praktik</b><small>Lab &amp; simulator</small></button>
      </div>`}
      <div class="journey-actions"><button type="button" class="journey-play" onclick="startLevel('${next.lvl.id}','${trackId}')">▶ ${opsi.skema ? `${next.passed ? 'Lanjutkan' : 'Mulai'} ${esc(next.lvl.name)}` : passed ? (passed===total ? 'Ulangi perjalanan' : 'Lanjutkan belajar') : 'Mulai perjalanan'} <span>→</span></button></div>
      <div class="journey-progress"><span>${passed} dari ${total} modul lulus</span><span>${Math.round(passed/Math.max(total,1)*100)}%</span><progress aria-label="Progres modul Academy" value="${passed}" max="${total||1}"></progress></div>
      </div><div class="journey-art"><img src="/track-art/${trackId.toLowerCase()}.webp" alt="Ilustrasi ${esc(name)}" fetchpriority="high"><div class="journey-art-label"><span>YOUR NEXT CHAPTER</span><strong>${esc(t[5])}</strong></div></div>
    </section>`;
  };
})();
