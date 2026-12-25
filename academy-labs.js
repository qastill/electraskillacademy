/* Praktik per Academy — menempelkan lab/simulator ke bidangnya masing-masing.
 *
 * Alasannya: sebelumnya semua lab menumpuk di satu menu "Labs" yang terpisah
 * dari materi. Peserta menonton modul di satu tempat, lalu harus ingat sendiri
 * bahwa ada lab yang relevan di menu lain — dan hampir tidak ada yang melakukannya.
 * Sekarang tiap Academy punya bagian "Praktik" tepat di bawah daftar modulnya,
 * jadi urutannya jelas: pelajari teorinya, lalu coba sendiri.
 *
 * DARI MANA ISINYA
 *   • Simulator  — diambil OTOMATIS dari SIMULATORS, yang setiap entrinya sudah
 *     menyebut `jalur` (S1..S23). Datanya sendiri yang tahu miliknya siapa, jadi
 *     tidak ada daftar tangan yang perlu ikut diperbarui: simulator baru langsung
 *     muncul di Academy yang benar.
 *   • Virtual lab & kalkulator — keduanya lintas bidang dan tidak menyebut jalur,
 *     jadi di sinilah pemetaannya ditulis tangan, berdasarkan kecocokan materi.
 *
 * Daftar sumbernya dibaca dari window.ESA_LABS_INDEX (lihat index.html) yang
 * isinya sudah disaring: simulator tanpa embed dan bukan lab hands-on dibuang
 * saat muat. Id yang tidak ada di indeks dilewati diam-diam, jadi tidak pernah
 * ada tombol yang menuju lab kosong.
 */
(() => {
  // Virtual lab & kalkulator yang relevan per bidang.
  // vlab = virtual lab (rangkaian percobaan, dibuka di dalam halaman)
  // calc = kalkulator teknik berbasis standar
  const PETA = {
    S1:  { sim: ['bengkel-motor'], vlab: ['circuits', 'measure'], calc: ['cs-iec-60364', 'max-demand'] },
    S2:  { vlab: ['machines', 'power-elec'], calc: ['protection-coord'] },
    S3:  { vlab: ['power-sys'], calc: ['protection-coord'] },
    S4:  { vlab: ['power-sys', 'measure'], calc: ['protection-coord'] },
    S5:  { vlab: ['dsp'], calc: [] },
    S6:  { vlab: ['measure'], calc: ['max-demand'] },
    // S24 (ISO) memakai simulator ekonomi dan M&V milik S6: payback, LCC, baseline.
    S24: { sim: ['audit-gedung', 'mrv-gedung', 'manajer-energi', 'energy-payback', 'energy-mv', 'lighting-retrofit', 'chiller-eff', 'pf-correction'], vlab: ['measure'], calc: [] },
    S7:  { vlab: ['machines', 'power-sys'], calc: [] },
    S8:  { vlab: ['measure'], calc: ['arc-flash'] },
    S9:  { vlab: [], calc: ['cs-iec-60364', 'cable-pulling'] },
    S10: { vlab: ['power-elec'], calc: ['cs-iec-60364'] },
    S11: { vlab: [], calc: [] },
    S12: { vlab: ['power-elec'], calc: ['max-demand'] },
    S13: { vlab: [], calc: [] },
    S14: { vlab: [], calc: [] },
    S15: { vlab: ['power-elec'], calc: [] },
    S16: { vlab: ['control', 'micro', 'digital'], calc: [] },
    // Energy Modeller: prakiraan beban dan model PLTS + baterai untuk sistem pulau.
    S17: { sim: ['prakiraan-beban', 'pv-bess', 'load-forecast', 'regression-trend', 'ed-uc-s5'], vlab: ['power-sys'], calc: [] },
    // Nuclear: sistem kelistrikan PLTN, catu daya keselamatan, dan koordinasi proteksi.
    S18: { vlab: ['power-sys', 'measure'], calc: ['protection-coord'] },
    // Energy Policy: perencanaan sistem tenaga dan estimasi kebutuhan beban.
    S19: { vlab: ['power-sys'], calc: ['max-demand'] },
    // Power System Studies: model jaringan, hubung singkat, arc flash, dan koordinasi proteksi.
    S20: { sim: ['aliran-daya', 'dispatch-unit'], vlab: ['power-sys', 'measure'], calc: ['protection-coord', 'arc-flash'] },
    // Geothermal: generator-turbin PLTP dan evakuasi daya ke grid.
    S21: { vlab: ['machines', 'power-sys'], calc: [] },
    // CCUS: instrumentasi proses dan pengukuran (aliran, tekanan, MRV).
    S22: { vlab: ['measure'], calc: [] },
    // Data Center Power: UPS/rectifier, distribusi daya, dan estimasi beban IT.
    S23: { vlab: ['power-sys', 'power-elec'], calc: ['max-demand', 'cs-iec-60364'] }
  };

  // Lab per skema/paket. Jalur sertifikasi (S6) dan katalog pelatihan (S24)
  // dipilih per skema, jadi bagian Praktiknya ikut spesifik: Manajer Energi
  // tidak perlu melihat lab audit lapangan, dan sebaliknya. Satu lab boleh
  // muncul di lebih dari satu skema bila memang dipakai di keduanya. Kunci:
  // jalur_tingkat (sama dengan LEVEL_OVERRIDES). Urutan = urutan tampil.
  const SKEMA = {
    // Manajer Energi (SKKNI 33/2023): menjalankan SME ISO 50001; Lighting
    // Retrofit ROI untuk latihan rencana aksi (hemat, biaya, payback).
    S6_L3: { sim: ['manajer-energi', 'lighting-retrofit'] },
    // Auditor Energi (SKKNI 53/2018): audit lapangan, pengukuran, peluang hemat.
    S6_L4: { sim: ['audit-gedung', 'wlab-power-monitor', 'lighting-retrofit', 'wiring-s6'], vlab: ['measure'], calc: ['max-demand'] },
    // Pengukuran & Verifikasi (SKKNI 223/2020): ukur-lapor-verifikasi dan meter.
    S6_L5: { sim: ['mrv-gedung', 'wlab-power-monitor'], vlab: ['measure'] },
    // Paket ISO (S24).
    S24_L3: { sim: ['manajer-energi', 'audit-gedung', 'mrv-gedung'] },
    S24_L4: { sim: ['manajer-energi', 'audit-gedung'] },
    S24_L5: { sim: ['audit-gedung', 'lighting-retrofit'], vlab: ['measure'] },
    S24_L6: { sim: ['mrv-gedung'] }
  };

  // Batas kartu yang ditampilkan. Tujuannya mengedukasi, bukan memamerkan
  // katalog: satu-dua baris kartu masih terbaca sekilas, sedangkan sepuluh
  // kartu membuat orang berhenti membaca. Sisanya tetap bisa dibuka lewat
  // halaman Labs.
  const BATAS = 8;

  const esc = (t) => String(t == null ? '' : t)
    .replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // Singkatan yang memakai titik tapi bukan akhir kalimat. Tanpa daftar ini,
  // "sesuai spesialisasi (mis. PLTS, BESS)" terpotong jadi "(mis." — terbaca
  // seperti kalimat yang rusak.
  const SINGKATAN = /(?:^|[\s(])(mis|dst|dll|dsb|tsb|yakni|no|hal|kW|kV|approx|etc)$/i;

  // Satu kalimat pendek untuk kartu. Deskripsi asli sering 2-3 kalimat penuh
  // istilah; di sini cukup kalimat pertamanya supaya kartunya terbaca sekilas.
  const ringkas = (teks, batas = 96) => {
    const bersih = String(teks || '').replace(/\s+/g, ' ').trim();
    let titik = -1;
    for (let i = bersih.indexOf('. '); i !== -1; i = bersih.indexOf('. ', i + 1)) {
      if (!SINGKATAN.test(bersih.slice(0, i))) { titik = i; break; }
    }
    const satu = titik > 24 ? bersih.slice(0, titik + 1) : bersih;
    return satu.length > batas ? satu.slice(0, batas - 1).trimEnd() + '…' : satu;
  };

  const JENIS = {
    sim:  { label: 'Simulator', buka: (id) => `openSimulator('${id}')` },
    vlab: { label: 'Virtual Lab', buka: (id) => `openVirtualLab('${id}')` },
    calc: { label: 'Kalkulator', buka: (id) => `openCalculator('${id}')` }
  };

  const indeks = (jenis) => (window.ESA_LABS_INDEX || {})[jenis] || [];

  const bentuk = (jenis, item) => ({
    jenis,
    id: item.id || item.lab,
    nama: item.name,
    desc: ringkas(item.desc || (Array.isArray(item.exp) ? item.exp.slice(0, 2).join(' · ') : ''))
  });

  // Cari satu lab di indeks runtime. Mengembalikan null kalau labnya tidak
  // tersedia (mis. simulator yang disaring keluar), sehingga otomatis dilewati.
  function cari(jenis, id) {
    const item = indeks(jenis).find((x) => (x.id || x.lab) === id);
    if (!item) return null;
    // openSimulator() menolak simulator yang belum ditandai `working`, jadi
    // kartunya tidak usah ditampilkan sama sekali daripada jadi tombol mati.
    if (jenis === 'sim' && item.working === false) return null;
    return bentuk(jenis, item);
  }

  function kumpulkanSkema(kunci) {
    const peta = SKEMA[kunci];
    if (!peta) return null;
    const hasil = [];
    for (const jenis of ['sim', 'vlab', 'calc']) {
      for (const id of peta[jenis] || []) {
        const lab = cari(jenis, id);
        if (lab && !hasil.some((h) => h.id === lab.id)) hasil.push(lab);
      }
    }
    return hasil;
  }

  // Lab per peran (kurikulum-peran.js): daftar id lab ada di data peran,
  // tanpa menyebut jenisnya, jadi dicari berurutan di ketiga indeks. Tahap
  // di luar peran (Fondasi, Pendalaman, Kit Profesi) tidak punya Praktik.
  function kumpulkanPeran(trackId, levelId) {
    const tahap = typeof window.esaTahapInfo === 'function' ? window.esaTahapInfo(trackId, levelId) : null;
    if (!tahap) return null;
    if (tahap.jenis !== 'peran') return [];
    if (!Array.isArray(tahap.lab)) return null;
    const hasil = [];
    for (const id of tahap.lab) {
      const lab = cari('sim', id) || cari('vlab', id) || cari('calc', id);
      if (lab && !hasil.some((h) => h.id === lab.id)) hasil.push(lab);
    }
    return hasil;
  }

  function kumpulkan(trackId, levelId) {
    const peran = levelId ? kumpulkanPeran(trackId, levelId) : null;
    if (peran) return peran;
    const khusus = levelId ? kumpulkanSkema(trackId + '_' + levelId) : null;
    if (khusus) return khusus;
    return unik(kumpulkanBidang(trackId));
  }

  // Satu lab bisa masuk dua kali (dari field jalur SIMULATORS dan dari PETA);
  // kartunya cukup sekali.
  function unik(daftar) {
    const lihat = new Set();
    return daftar.filter((l) => !lihat.has(l.id) && lihat.add(l.id));
  }

  function kumpulkanBidang(trackId) {
    const hasil = indeks('sim')
      .filter((s) => s.jalur === trackId && s.working !== false)
      .map((s) => bentuk('sim', s));
    const peta = PETA[trackId] || {};
    for (const id of peta.sim || []) {
      const lab = cari('sim', id);
      if (lab && !hasil.some((h) => h.id === lab.id)) hasil.push(lab);
    }
    for (const jenis of ['vlab', 'calc']) {
      for (const id of peta[jenis] || []) {
        const lab = cari(jenis, id);
        if (lab) hasil.push(lab);
      }
    }
    return hasil;
  }

  /* Lab berpanduan: punya langkah kerja + 2 soal bukti paham di
     /data/lab-panduan.js, sehingga bisa ditandai "Selesai". Hanya lab ini yang
     dihitung untuk sertifikat Kelulusan Pelatihan (kelulusan.js); lab tanpa
     panduan tetap tampil tetapi tidak wajib. Daftarnya ditulis di sini agar
     tidak perlu memuat berkas panduan 108 KB setiap Academy dibuka;
     tests/kelulusan.test.mjs memastikan daftar ini sama dengan isi
     LAB_PANDUAN (termasuk keluarga wiring-, capbank-, world-electricity-). */
  const BERPANDUAN = new Set([
    'conduit-fill', 'panel-schedule', 'harmonics-thd', 'feeder-restore',
    'regression-trend', 'anomaly-zscore', 'lighting-retrofit',
    'loto-sequence', 'pid-tuning', 'gen-sinkron', 'pv-string', 'karbon-aksi',
    'ev-sesi', 'wte-komposisi', 'h2-pabrik', 'manuver-sutet', 'boq-panel',
    'bess-puncak', 'wlab-star-delta', 'wlab-fwd-rev', 'wlab-dol-control',
    'wlab-plc-io', 'wlab-ocr-gfr', 'wlab-ats', 'wlab-gen-sync',
    'wlab-spklu-dc', 'wlab-bess', 'wlab-earthing', 'wlab-pv-gridtie',
    'wlab-diff-87t', 'wlab-h2-electrolyzer', 'wlab-wte-genset',
    'wlab-power-monitor', 'wlab-smart-metering', 'wlab-hybrid-green',
    'wlab-panel-mdp', 'wlab-mcc-plc', 'wlab-gardu-distribusi',
    'wlab-inst-1f-pe', 'wlab-gardu-induk', 'wlab-bess-dccoupled',
    'wlab-tns-3f', 'wlab-vfd-motor', 'wlab-mdp-sdp', 'audit-gedung',
    'mrv-gedung', 'manajer-energi', 'bengkel-motor', 'ed-uc-s5', 'loadflow-s3', 'ed-uc-s7',
    'loadflow-s1', 'loadflow-s2', 'loadflow-s4', 'pv-bess',
    'lcoh-hidrogen', 'bess-jaringan', 'aliran-daya', 'dispatch-unit',
    'prakiraan-beban'
  ]);
  const berpanduan = (id) => BERPANDUAN.has(id) || /^(wiring|capbank|world-electricity)-/.test(id);
  window.esaLabBerpanduan = berpanduan;

  /* Lab yang sudah dikerjakan sampai tuntas (panduan dicentang + 2 soal
     bukti paham benar) ditandai di kartunya. Sumber: localStorage yang
     ditulis /data/lab-panduan.js — dibaca langsung agar tidak bergantung
     urutan muat skrip. */
  function labSelesai(id) {
    try { const s = JSON.parse(localStorage.getItem('esa_labs_panduan') || '{}'); return !!(s[id] && s[id].selesai); }
    catch (e) { return false; }
  }

  function kartu(lab) {
    const j = JENIS[lab.jenis];
    return `
      <button type="button" class="prak-card" data-lab="${esc(lab.id)}" onclick="${j.buka(lab.id)}">
        ${window.esaCatalogArt ? window.esaCatalogArt(lab) : ''}
        <span class="prak-kind prak-kind-${lab.jenis}">${esc(j.label)}</span>
        <span class="prak-name">${esc(lab.nama)}</span>
        <span class="prak-desc">${esc(lab.desc)}</span>
        <span class="prak-go">${labSelesai(lab.id) ? 'Buka lagi →' : 'Buka lab →'}</span>
        ${labSelesai(lab.id) ? '<span class="prak-done">✓ Selesai</span>' : (berpanduan(lab.id) ? '<span class="prak-wajib">Wajib kelulusan</span>' : '')}
      </button>`;
  }

  /* HTML bagian "Praktik" untuk satu Academy, atau untuk satu skema/paket bila
     levelId diberikan dan skemanya punya peta sendiri. Dirakit renderLevels()
     sebagai isi langkah Praktik. opsi.judul mengganti judul bawaan. */
  window.esaAcademyPracticeHtml = function (trackId, levelId, opsi = {}) {
    const semua = kumpulkan(trackId, levelId);
    if (!semua.length) return '';
    const labs = semua.slice(0, BATAS);
    const sisa = semua.length - labs.length;

    return `
      <section class="journey-practice" aria-labelledby="prak-judul">
        <header class="prak-head">
          <div>
            <span class="prak-eyebrow">Lab &amp; simulator</span>
            <h3 id="prak-judul">${esc(opsi.judul || 'Praktik bidang ini')}</h3>
            <p>Coba sendiri: ubah angkanya, rangkai sendiri, lihat akibatnya. Modul dan videonya ada di bagian Teori.</p>
          </div>
          <span class="prak-count">${semua.length} lab</span>
        </header>
        <div class="prak-grid">${labs.map(kartu).join('')}</div>
        ${sisa > 0 ? `<button type="button" class="prak-more" onclick="showView('labs')">Lihat ${sisa} lab lainnya di halaman Labs →</button>` : ''}
      </section>`;
  };

  // Jumlah lab untuk kartu pilihan Praktik (tanpa merakit HTML-nya).
  window.esaAcademyPracticeCount = (trackId, levelId) => kumpulkan(trackId, levelId).length;

  // Lab wajib kelulusan: lab berpanduan di antara kartu yang tampil di
  // langkah Praktik (BATAS pertama), lengkap dengan status selesainya.
  window.esaAcademyPracticeWajib = (trackId, levelId) => kumpulkan(trackId, levelId).slice(0, BATAS)
    .filter((l) => berpanduan(l.id))
    .map((l) => ({ id: l.id, nama: l.nama, selesai: labSelesai(l.id) }));

  window.ESA_ACADEMY_LABS = PETA;
  window.ESA_SKEMA_LABS = SKEMA;
})();
