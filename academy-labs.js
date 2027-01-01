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
    S1:  { sim: ['bengkel-motor', 'bengkel-proteksi'], vlab: ['circuits', 'measure'], calc: ['cs-iec-60364', 'max-demand'] },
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

  // Pengayaan per peran: latihan dari Katalog Praktik (Bengkel Listrik,
  // skenario VoltaSim, simulator ElectraSim, lab Wiring lain) yang relevan
  // dengan peran itu. Tampil di bawah lab utama dengan label "Pengayaan" dan
  // TIDAK dihitung untuk sertifikat Kelulusan Pelatihan (esaAcademyPracticeWajib
  // hanya membaca lab utama), jadi syarat peserta yang sedang berjalan tetap.
  // Kode memakai format Katalog Praktik (praktik-katalog.js): id SIMULATORS,
  // 'volta-<id>', 'es-<id>', 'vlab-<id>'. Kunci: jalur_peran. Tampilan tanpa
  // peran (Praktik bidang) memakai gabungan semua peran di jalur itu.
  // tests/praktik-peran.test.mjs memastikan setiap kode bisa dibuka.
  const PENGAYAAN = {
    // Instalasi Bangunan
    S1_P1: ['bengkel-motor', 'bengkel-proteksi', 'volta-rumah', 'volta-kwh', 'volta-soket', 'volta-tukar', 'volta-silang', 'volta-mcb1'],
    S1_P2: ['bengkel-proteksi', 'es-pa5', 'es-pa4', 'es-pa2', 'wlab-mdp-sdp', 'wlab-panel-mdp', 'es-t9'],
    S1_P3: ['bengkel-proteksi', 'wlab-mdp-sdp', 'wlab-panel-mdp', 'volta-rumah', 'es-pa5', 'wlab-tns-3f'],
    // Industrial
    S2_P1: ['bengkel-motor', 'wlab-star-delta', 'wlab-fwd-rev', 'volta-motor3', 'volta-dol', 'es-t2'],
    S2_P2: ['es-t2', 'es-pa5', 'es-t6', 'wlab-power-monitor', 'es-pa2'],
    S2_P3: ['es-t6', 'wlab-power-monitor', 'harmonics-thd', 'anomaly-zscore', 'es-t8'],
    S2_P4: ['es-t16', 'bengkel-motor', 'pid-tuning', 'vlab-control', 'vlab-digital'],
    // Distribusi
    S3_P1: ['volta-dist-trafo', 'es-t3', 'wlab-ocr-gfr', 'bengkel-proteksi', 'es-t8'],
    S3_P2: ['es-t3', 'es-t4', 'es-pa2', 'es-t5', 'wlab-gardu-distribusi'],
    S3_P3: ['es-t3', 'es-t5', 'wlab-smart-metering', 'es-pa2'],
    // Transmisi
    S4_P1: ['wlab-diff-87t', 'es-t4', 'wlab-ocr-gfr', 'bengkel-proteksi', 'es-t8'],
    S4_P2: ['es-t4', 'wlab-ocr-gfr', 'es-pa2', 'manuver-sutet'],
    S4_P3: ['es-pa2', 'es-pa6', 'aliran-daya'],
    // Power System Studies
    S20_P1: ['es-pa2', 'es-pa6', 'loadflow-s3'],
    S20_P2: ['es-pa2', 'es-pa6', 'es-t4', 'es-pa7', 'es-pa8'],
    S20_P3: ['es-pa6', 'es-pa8', 'es-pa7', 'es-pa10'],
    S20_P4: ['bess-jaringan', 'pv-bess', 'es-pa6', 'es-pa8', 'es-pa10'],
    // K3 Listrik
    S8_P1: ['es-t8', 'wlab-earthing', 'wlab-tns-3f', 'volta-soket'],
    S8_P2: ['es-t8', 'volta-soket', 'wlab-inst-1f-pe', 'loto-sequence'],
    S8_P3: ['es-t8', 'wlab-earthing', 'wlab-tns-3f'],
    // Kendaraan Listrik
    S12_P1: ['volta-ev-ac', 'es-t12', 'volta-soket'],
    S12_P2: ['es-t12', 'volta-ev-ac', 'es-pa5', 'wlab-spklu-dc'],
    S12_P3: ['es-t12', 'es-pa10', 'wlab-spklu-dc'],
    // Data Center
    S23_P1: ['wlab-mdp-sdp', 'wlab-ats', 'volta-bess-bms', 'wlab-tns-3f'],
    S23_P2: ['es-pa5', 'es-pa2', 'wlab-mdp-sdp', 'wlab-bess'],
    S23_P3: ['wlab-ats', 'wlab-mdp-sdp', 'wlab-tns-3f', 'vlab-measure'],
    // Solar PV
    S10_P1: ['volta-plts-string', 'volta-plts-combiner', 'volta-plts-ongrid', 'es-t10', 'pv-string'],
    S10_P2: ['es-t10', 'es-pa3', 'es-pa1', 'volta-plts-ongrid', 'wlab-pv-gridtie'],
    S10_P3: ['es-pa3', 'es-pa9', 'es-pa1', 'es-t10', 'pv-bess'],
    // BESS
    S15_P1: ['volta-bess-series', 'volta-bess-parallel', 'volta-bess-bms', 'wlab-bess-dccoupled'],
    S15_P2: ['es-t15', 'volta-bess-bms', 'bess-jaringan', 'pv-bess'],
    S15_P3: ['es-t15', 'es-pa7', 'pv-bess'],
    // Pembangkitan
    S7_P1: ['es-t7', 'dispatch-unit', 'es-t8'],
    S7_P2: ['es-t7', 'dispatch-unit', 'es-pa7', 'es-pa8'],
    S7_P3: ['es-pa10', 'es-pa8', 'es-pa1', 'ed-uc-s7'],
    // Panas Bumi
    S21_P1: ['gen-sinkron', 'wlab-gen-sync', 'es-t8'],
    S21_P2: ['gen-sinkron', 'es-t7', 'wlab-gen-sync', 'es-pa2'],
    S21_P3: ['es-pa10', 'es-pa8', 'ed-uc-s7'],
    // Waste-to-Energy
    S13_P1: ['es-t13', 'wlab-gen-sync'],
    S13_P2: ['es-t13', 'gen-sinkron'],
    S13_P3: ['es-t13', 'es-pa10'],
    // Hidrogen
    S14_P1: ['es-t14', 'h2-pabrik'],
    S14_P2: ['es-t14', 'es-pa1'],
    S14_P3: ['es-t14', 'es-pa1'],
    // Nuklir
    S18_P1: ['es-t8', 'wlab-ats', 'gen-sinkron'],
    S18_P2: ['wlab-ats', 'es-t4', 'wlab-diff-87t', 'gen-sinkron'],
    S18_P3: ['es-pa10', 'es-pa8', 'ed-uc-s7'],
    // CCUS
    S22_P1: ['wlab-power-monitor', 'es-t6'],
    S22_P2: ['es-t11', 'es-t6', 'karbon-aksi'],
    S22_P3: ['es-t11', 'karbon-aksi'],
    // Efisiensi Energi (skema)
    S6_L3: ['es-t6', 'wlab-power-monitor', 'es-t11'],
    S6_L4: ['es-t6', 'es-pa4', 'capbank-s2', 'harmonics-thd'],
    S6_L5: ['es-t6', 'regression-trend', 'anomaly-zscore', 'wlab-smart-metering'],
    // Otomasi
    S16_P1: ['es-t16', 'bengkel-motor', 'wlab-dol-control', 'vlab-micro'],
    S16_P2: ['es-t16', 'vlab-digital', 'vlab-micro'],
    S16_P3: ['es-t16', 'pid-tuning', 'vlab-micro'],
    // Data & Analitik
    S5_P1: ['es-t5', 'es-t6'],
    S5_P2: ['es-t5', 'es-pa7', 'prakiraan-beban'],
    S5_P3: ['es-pa10', 'es-pa8', 'es-t5'],
    // Karbon & ESG
    S11_P1: ['es-t11', 'mrv-gedung'],
    S11_P2: ['es-t11', 'mrv-gedung', 'es-t6'],
    S11_P3: ['es-t11', 'es-pa10', 'manajer-energi'],
    S11_P4: ['es-t11', 'mrv-gedung', 'es-t13'],
    // Energy Modeller
    S17_P1: ['es-t5', 'regression-trend'],
    S17_P2: ['es-pa1', 'es-pa7', 'es-t15', 'es-t10'],
    S17_P3: ['es-pa1', 'es-pa7', 'es-pa8', 'es-pa10'],
    // Kebijakan Energi
    S19_P1: ['es-pa10', 'es-pa9', 'es-pa8', 'world-electricity-s7'],
    S19_P2: ['es-pa10', 'es-pa8', 'es-t11'],
    // Sales Engineering
    S9_P1: ['es-t9', 'es-pa5', 'es-t10'],
    S9_P2: ['es-t9', 'es-t10', 'es-pa1'],
    S9_P3: ['es-t9', 'es-pa1'],
    // ISO Management (paket)
    S24_L3: ['es-t6', 'es-t11'],
    S24_L4: ['es-t8', 'es-t11'],
    S24_L5: ['es-t6', 'es-pa4'],
    S24_L6: ['es-t11']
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

  // Pengayaan untuk satu peran (atau gabungan semua peran di jalur bila
  // levelId kosong). Kode yang tidak bisa dibuka atau sudah ada di lab utama
  // dilewati, jadi tidak pernah ada kartu ganda atau tombol mati.
  function kumpulkanPengayaan(trackId, levelId, utama) {
    const P = window.ESA_PRAKTIK;
    if (!P || typeof P.latihan !== 'function') return [];
    const kode = levelId
      ? (PENGAYAAN[trackId + '_' + levelId] || [])
      : Object.keys(PENGAYAAN).filter((k) => k.split('_')[0] === trackId).flatMap((k) => PENGAYAAN[k]);
    const ada = new Set((utama || []).map((l) => l.id));
    const hasil = [];
    for (const k of kode) {
      if (ada.has(k) || ada.has(k.replace(/^vlab-/, '')) || hasil.some((h) => h.id === k)) continue;
      const x = P.latihan(k);
      if (!x) continue;
      const topik = (P.indeks()[k] || {}).topik;
      hasil.push({ jenis: 'pengayaan', id: k, nama: x.nama, desc: ringkas(x.ringkas), label: (P.JENIS || {})[x.jenis] || 'Latihan', tingkat: x.tingkat, category: topik ? topik.judul : '' });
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
     /data/lab-panduan.js, sehingga bisa ditandai "Selesai". Lab yang
     selesai dicatat di transkrip sertifikat Kelulusan Pelatihan (kelulusan.js),
     tetapi tidak menjadi syaratnya. Daftarnya ditulis di sini agar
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
    'mrv-gedung', 'manajer-energi', 'bengkel-motor', 'bengkel-proteksi', 'ed-uc-s5', 'loadflow-s3', 'ed-uc-s7',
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

  /* Tingkat lab: Dasar → Menengah → Lanjut. Sumbernya Katalog Praktik
     (praktik-katalog.js); kalkulator tidak ada di katalog, jadi ditulis di sini. */
  const TINGKAT = ['Dasar', 'Menengah', 'Lanjut'];
  const TINGKAT_KALKULATOR = { 'max-demand': 'Dasar', 'cable-pulling': 'Lanjut', 'protection-coord': 'Lanjut', 'arc-flash': 'Lanjut' };
  function tingkatLab(lab) {
    if (TINGKAT.includes(lab.tingkat)) return lab.tingkat;
    if (lab.jenis === 'calc') return TINGKAT_KALKULATOR[lab.id] || 'Menengah';
    const P = window.ESA_PRAKTIK;
    const x = P && typeof P.latihan === 'function' ? P.latihan(lab.jenis === 'vlab' ? 'vlab-' + lab.id : lab.id) : null;
    return x && TINGKAT.includes(x.tingkat) ? x.tingkat : 'Menengah';
  }

  function kartu(lab, no) {
    const tambahan = lab.jenis === 'pengayaan';
    const j = JENIS[lab.jenis];
    const selesai = labSelesai(lab.id);
    const art = window.esaCatalogArt ? window.esaCatalogArt({ id: lab.id, name: lab.nama, category: lab.category }) : '';
    return `
      <button type="button" class="${tambahan ? 'prak-card prak-card-pengayaan' : 'prak-card'}" data-lab="${esc(lab.id)}" onclick="${tambahan ? `esaPraktikBuka('${esc(lab.id)}')` : j.buka(lab.id)}">
        ${art}
        <span class="prak-desc">${esc(lab.desc)}</span>
        <span class="prak-isi">
          <span class="prak-name">${esc(lab.nama)}</span>
          <span class="prak-kind"><b>${no}</b><span class="prak-jenis">${esc(tambahan ? lab.label : j.label)}</span>${tambahan ? '<span class="prak-tambah">Pengayaan</span>' : ''}</span>
        </span>
        ${selesai ? '<span class="prak-done">✓ Selesai</span>' : ''}
      </button>`;
  }

  /* HTML bagian "Praktik" untuk satu Academy, atau untuk satu skema/paket bila
     levelId diberikan dan skemanya punya peta sendiri. Dirakit renderLevels()
     sebagai isi langkah Praktik: lab utama dan pengayaan disatukan lalu
     dikelompokkan per tingkat, dan praktik-deck.js menatanya jadi satu layar. */
  window.esaAcademyPracticeHtml = function (trackId, levelId) {
    const semua = kumpulkan(trackId, levelId);
    const tambah = kumpulkanPengayaan(trackId, levelId, semua).slice(0, BATAS);
    if (!semua.length && !tambah.length) return '';
    const labs = semua.slice(0, BATAS);
    const sisa = semua.length - labs.length;
    const isi = [...labs, ...tambah];
    let no = 0;
    const tingkat = TINGKAT.map((tg) => [tg, isi.filter((l) => tingkatLab(l) === tg)]).filter(([, a]) => a.length)
      .map(([tg, a]) => `
        <div class="prak-tingkat" data-tingkat="${tg}">${a.map((l) => kartu(l, ++no)).join('')}</div>`).join('');

    return `
      <section class="journey-practice" aria-labelledby="prak-judul">
        <div class="journey-episodes prak-kepala"><h3 id="prak-judul">Daftar praktik</h3>
          <div class="jl-episodes-aksi"><span class="prak-count">${semua.length ? semua.length + ' lab' : ''}${semua.length && tambah.length ? ' + ' : ''}${tambah.length ? tambah.length + ' pengayaan' : ''}</span></div></div>${tingkat}
        <div class="prak-hint">
          <button type="button" class="prak-hint-tombol" aria-expanded="false" aria-controls="prak-hint-isi"><i aria-hidden="true">?</i>Materi apa ini?</button>${sisa > 0 ? `<button type="button" class="prak-more" onclick="showView('labs')">Lihat ${sisa} lab lainnya →</button>` : ''}
        </div>
        <div class="prak-hint-isi" id="prak-hint-isi" hidden></div>
      </section>`;
  };

  // Jumlah lab untuk kartu pilihan Praktik (tanpa merakit HTML-nya). Pengayaan
  // ikut dihitung supaya peran yang belum punya lab utama tetap punya langkah
  // Praktik; yang dicatat di transkrip hanya esaAcademyPracticeWajib.
  window.esaAcademyPracticeCount = (trackId, levelId) => {
    const semua = kumpulkan(trackId, levelId);
    return semua.length + Math.min(BATAS, kumpulkanPengayaan(trackId, levelId, semua).length);
  };
  // Lab yang tampil di halaman Praktik, urut dari tingkat Dasar; dipakai
  // pemandu.js untuk menjelaskan isinya sebelum peserta memilih.
  window.esaAcademyPracticeDaftar = (trackId, levelId) => {
    const semua = kumpulkan(trackId, levelId);
    return [...semua.slice(0, BATAS), ...kumpulkanPengayaan(trackId, levelId, semua).slice(0, BATAS)]
      .map((l) => ({ id: l.id, nama: l.nama, tingkat: tingkatLab(l), selesai: labSelesai(l.id) }))
      .sort((a, b) => TINGKAT.indexOf(a.tingkat) - TINGKAT.indexOf(b.tingkat));
  };
  window.esaAcademyPengayaan = (trackId, levelId) => kumpulkanPengayaan(trackId, levelId, kumpulkan(trackId, levelId));
  window.ESA_PENGAYAAN_PERAN = PENGAYAAN;

  // Lab yang dicatat di transkrip kelulusan: lab berpanduan di antara kartu yang tampil di
  // langkah Praktik (BATAS pertama), lengkap dengan status selesainya.
  window.esaAcademyPracticeWajib = (trackId, levelId) => kumpulkan(trackId, levelId).slice(0, BATAS)
    .filter((l) => berpanduan(l.id))
    .map((l) => ({ id: l.id, nama: l.nama, selesai: labSelesai(l.id) }));

  window.ESA_ACADEMY_LABS = PETA;
  window.ESA_SKEMA_LABS = SKEMA;
})();
