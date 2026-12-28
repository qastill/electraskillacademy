/* Katalog Praktik per materi.
 *
 * Satu tempat untuk semua latihan praktik Electra, disusun per materi:
 * rumpun → topik → latihan. Sumbernya digabung di sini:
 *   - SIMULATORS di index.html (Bengkel Listrik, Wiring Lab, simulasi, aplikasi)
 *   - VoltaSim / Wiring Trainer (wiring.html?skenario=<id>), satu kartu per skenario
 *   - ElectraSim (electrasim.html?sim=<id>&embed=1), satu kartu per simulator
 *   - Virtual Labs (vlab-id.html?lab=<id>)
 *
 * Lab yang di index.html terdaftar berulang per jalur (wiring-s1..s16,
 * capbank-s1..s3, world-electricity-*, loadflow-*, ed-uc-*) cukup muncul sekali.
 * Wiring Trainer per jalur digantikan kartu per skenario.
 *
 * Kartu ditata per tingkat: Dasar → Menengah → Lanjut.
 * tests/praktik-katalog.test.mjs memastikan setiap latihan bisa dibuka dan
 * tidak ada lab yang tertinggal.
 */
(() => {
  // ── Latihan dari VoltaSim (Wiring Trainer) ──────────────────────
  const VOLTA = {
    lampu1: ['Lampu Tunggal + Saklar', 'Dasar', 'Rangkai fasa → saklar → lampu → netral, lalu nyalakan.'],
    seri: ['Dua Lampu Seri', 'Dasar', 'Dua lampu dalam satu jalur: lihat mengapa keduanya redup dan padam bersamaan.'],
    paralel: ['Dua Lampu Paralel', 'Dasar', 'Dua lampu bercabang: sama terang, satu padam yang lain tetap menyala.'],
    bel: ['Bel Listrik dengan Tombol', 'Dasar', 'Tombol tekan sebagai kontak sesaat untuk bel rumah.'],
    star: ['Beban 3 Fasa Hubungan Bintang (Y)', 'Menengah', 'Ujung beban disatukan di titik bintang; tegangan tiap beban 230 V.'],
    delta: ['Beban 3 Fasa Hubungan Segitiga (Δ)', 'Menengah', 'Beban dipasang antarfasa; tegangan tiap beban 400 V.'],
    mcb1: ['Proteksi 1 Fasa: MCB → Beban', 'Dasar', 'MCB di sisi fasa sebelum beban, lalu uji ON/OFF.'],
    soket: ['Stop Kontak + Pembumian', 'Dasar', 'Stop kontak dengan kabel PE ke rel pembumian.'],
    seri2: ['Saklar Seri (Saklar Dobel)', 'Dasar', 'Satu saklar dua tuas untuk dua kelompok lampu.'],
    tukar: ['Saklar Tukar (Tangga / Hotel)', 'Menengah', 'Satu lampu dari dua tempat dengan dua saklar tukar.'],
    silang: ['Saklar Tukar Silang (3 Titik)', 'Menengah', 'Tambah saklar silang di antara dua saklar tukar.'],
    kwh: ['Sambungan kWh Meter 1 Fasa', 'Dasar', 'Urutan masuk-keluar kWh meter sebelum MCB pelanggan.'],
    rumah: ['Instalasi Rumah Sederhana', 'Menengah', 'Gabungan kWh meter, MCB, lampu, saklar, dan stop kontak.'],
    motor3: ['Motor 3 Fasa via MCB 3 Fasa', 'Dasar', 'Sambungan daya L1-L2-L3 ke terminal motor U-V-W.'],
    dol: ['Kontaktor: Kendali Motor', 'Menengah', 'Kumparan kontaktor dikendalikan tombol untuk menjalankan motor.'],
    'dist-trafo': ['Gardu Distribusi 20 kV → 400 V', 'Menengah', 'Sumber 20 kV, LBS, trafo distribusi, lalu beban tegangan rendah.'],
    'plts-string': ['String Panel Surya (Seri)', 'Dasar', 'Seri modul untuk menaikkan tegangan string.'],
    'plts-combiner': ['Dua String Paralel (Combiner)', 'Menengah', 'Gabungkan dua string di kotak combiner.'],
    'plts-ongrid': ['PLTS On-Grid: Isolator DC + Inverter', 'Menengah', 'String → isolator DC → inverter → jaringan.'],
    'bess-series': ['Modul Baterai Seri', 'Dasar', 'Seri modul untuk menaikkan tegangan pack.'],
    'bess-parallel': ['Modul Baterai Paralel', 'Dasar', 'Paralel modul untuk menaikkan kapasitas.'],
    'bess-bms': ['Baterai → BMS → Inverter', 'Menengah', 'Jalur daya pack melalui BMS ke inverter.'],
    'ev-ac': ['SPKLU AC + Pembumian', 'Menengah', 'Pengawatan pengisi daya AC dengan pengaman dan PE.']
  };

  // ── Latihan dari ElectraSim (simulator cepat per topik) ─────────
  const ES = {
    t2: ['Metode Start Motor & Setelan Proteksi', 'Menengah', 'Bandingkan DOL, bintang-segitiga, soft starter, dan VFD: arus start, torsi, dan setelan pengaman.'],
    t3: ['Isolasi Gangguan & Pemulihan Penyulang 20 kV', 'Menengah', 'Buka sakelar seksi untuk mengisolasi gangguan, lalu pulihkan pasokan lewat tie-switch.'],
    t4: ['Setelan Relai Arus Lebih (Standard Inverse)', 'Menengah', 'Atur pickup dan TMS, lalu baca waktu trip saat gangguan.'],
    t5: ['Peramalan Beban & Deteksi Susut Non-Teknis', 'Menengah', 'Regresi linear untuk peramalan dan pola konsumsi untuk deteksi pencurian listrik.'],
    t6: ['Audit Energi Pabrik: Biaya & Balik Modal', 'Menengah', 'Hitung konsumsi dan biaya tahunan, terapkan langkah efisiensi, lihat penghematan.'],
    t7: ['Economic Dispatch: Urutan Biaya Marjinal', 'Menengah', 'Penuhi beban dengan pembangkit termurah lebih dulu.'],
    t8: ['Urutan Prosedur LOTO', 'Dasar', 'Susun langkah Lock-Out Tag-Out dalam urutan yang benar.'],
    t9: ['Penawaran Teknis: Kabel, Trafo & Harga', 'Menengah', 'Hitung arus beban, pilih kabel dan trafo, cek susut tegangan, lalu susun harga.'],
    t10: ['Desain Cepat PLTS: Panel, Inverter & Balik Modal', 'Dasar', 'Dari kapasitas target ke jumlah panel, produksi tahunan, inverter, dan balik modal.'],
    t11: ['Jejak Karbon Scope 1-2-3 & Target Net Zero', 'Menengah', 'Hitung emisi per scope dan uji target pengurangannya.'],
    t12: ['Waktu & Biaya Pengisian di SPKLU', 'Dasar', 'Efek tapering di atas 80% pada waktu dan biaya pengisian.'],
    t13: ['Potensi Listrik dari Sampah Kota', 'Menengah', 'Dari tonase dan nilai kalor sampah ke daya listrik insinerator.'],
    t14: ['Produksi Hidrogen Hijau via Elektrolisis', 'Menengah', 'Daya listrik terbarukan, efisiensi elektroliser, dan produksi hidrogen.'],
    t15: ['Peak Shaving dengan BESS', 'Menengah', 'Lepas baterai saat beban tinggi untuk memangkas puncak dan biaya daya.'],
    t16: ['Ladder PLC Start/Stop dengan Pengunci', 'Dasar', 'Tekan Start/Stop dan amati anak tangga yang bertegangan.'],
    pa1: ['Optimasi Microgrid Hibrida (NPC & COE)', 'Lanjut', 'Ukur PV, baterai, dan genset atau jaringan untuk biaya energi terendah dan fraksi EBT.'],
    pa2: ['Load Flow & Hubung Singkat Jaringan Radial', 'Lanjut', 'Sumber → trafo → kabel → bus beban: susut tegangan dan arus hubung singkat.'],
    pa3: ['Produksi PLTS & Diagram Rugi', 'Lanjut', 'Uraikan rugi dari energi referensi sampai energi yang masuk jaringan.'],
    pa4: ['Desain Pencahayaan Metode Lumen', 'Menengah', 'Jumlah armatur untuk mencapai target lux, lux tercapai, dan W/m².'],
    pa5: ['Pemilihan Pengaman & Kabel (Ib → In → Iz)', 'Menengah', 'Dari arus desain ke rating MCB/MCCB, KHA kabel, lalu cek susut tegangan.'],
    pa6: ['Aliran Daya Jaringan Mesh (DC)', 'Lanjut', 'Sudut bus dan aliran daya tiap saluran sesuai reaktansinya.'],
    pa7: ['Dispatch Biaya-Minimum 24 Jam', 'Lanjut', 'EBT diutamakan, baterai menggeser energi ke malam, termal menutup sisanya.'],
    pa8: ['Simulasi Pasar Listrik: Merit Order', 'Lanjut', 'Unit commitment berdasarkan merit order dan harga marginal per jam.'],
    pa9: ['Peta PLTS Indonesia', 'Dasar', 'Sebaran PLTS utama dan potensi penyinaran per wilayah (data publik, estimasi).'],
    pa10: ['Peta Kelistrikan Indonesia', 'Dasar', 'Kapasitas per sistem, rasio elektrifikasi, dan bauran fosil vs EBT (data publik, estimasi).']
  };

  // ── Rumpun → topik → latihan ────────────────────────────────────
  // sampul: lab yang gambarnya mewakili topik (satu topik satu gambar).
  // Kode latihan: id SIMULATORS apa adanya, 'volta-<id>', 'es-<id>', 'vlab-<id>'.
  // bengkel: lab Bengkel Listrik untuk topik ini yang sedang disusun.
  const RUMPUN = [
    { id: 'bangunan', judul: 'Kelistrikan Bangunan & Industri', ringkas: 'Dari lampu pertama sampai panel motor dan PLC.', topik: [
      { id: 'dasar', judul: 'Dasar Listrik & Rangkaian', ringkas: 'Seri, paralel, beban 3 fasa, dan teorema rangkaian.', sampul: 'vlab-circuits',
        item: ['volta-lampu1', 'volta-seri', 'volta-paralel', 'volta-bel', 'volta-star', 'volta-delta', 'vlab-circuits', 'vlab-analog'] },
      { id: 'instalasi', judul: 'Instalasi Penerangan & Stop Kontak', ringkas: 'Saklar, stop kontak, kWh meter, MCB, dan instalasi rumah.', sampul: 'volta-rumah', bengkel: 'Lab Instalasi & Distribusi',
        item: ['volta-mcb1', 'volta-soket', 'volta-seri2', 'volta-kwh', 'wlab-inst-1f-pe', 'volta-tukar', 'volta-silang', 'volta-rumah', 'conduit-fill', 'es-pa4', 'es-pa5'] },
      { id: 'panel', judul: 'Panel & Distribusi Tegangan Rendah', ringkas: 'PHB, MDP → SDP, keseimbangan fasa, dan ATS PLN–genset.', sampul: 'wlab-panel-mdp', bengkel: 'Lab Instalasi & Distribusi',
        item: ['panel-schedule', 'wlab-panel-mdp', 'wlab-mdp-sdp', 'wlab-ats'] },
      { id: 'motor', judul: 'Kendali Motor', ringkas: 'Kontaktor, DOL, bintang-segitiga, maju-mundur, dan relai beban lebih.', sampul: 'bengkel-motor',
        item: ['bengkel-motor', 'volta-motor3', 'volta-dol', 'wlab-dol-control', 'wlab-star-delta', 'wlab-fwd-rev', 'es-t2'] },
      { id: 'mesin', judul: 'Mesin Listrik & Elektronika Daya', ringkas: 'Trafo, motor, generator, inverter, dan VFD.', sampul: 'vlab-machines', bengkel: 'Lab Mesin Listrik · Lab VFD',
        item: ['vlab-machines', 'vlab-power-elec', 'wlab-vfd-motor'] },
      { id: 'k3', judul: 'Pembumian & K3 Listrik', ringkas: 'Sistem pembumian, RCD, bonding, dan prosedur LOTO.', sampul: 'loto-sequence',
        item: ['es-t8', 'loto-sequence', 'wlab-earthing', 'wlab-tns-3f'] },
      { id: 'plc', judul: 'PLC & Otomasi', ringkas: 'Ladder, I/O PLC, MCC, PID, dan elektronika digital.', sampul: 'wlab-plc-io', bengkel: 'Lab PLC & Otomasi',
        item: ['es-t16', 'wlab-plc-io', 'wlab-mcc-plc', 'pid-tuning', 'vlab-control', 'vlab-digital', 'vlab-micro'] },
      { id: 'ukur', judul: 'Pengukuran & Kualitas Daya', ringkas: 'Alat ukur, power meter, harmonik, dan kapasitor bank.', sampul: 'vlab-measure', bengkel: 'Lab Pengukuran',
        item: ['vlab-measure', 'wlab-power-monitor', 'capbank-s2', 'harmonics-thd'] }
    ] },
    { id: 'tenaga', judul: 'Sistem Tenaga Listrik', ringkas: 'Jaringan 20 kV, gardu induk, proteksi, pembangkitan, dan studi sistem.', topik: [
      { id: 'distribusi', judul: 'Distribusi 20 kV', ringkas: 'Gardu distribusi, penyulang, isolasi gangguan, dan pemulihan.', sampul: 'volta-dist-trafo',
        item: ['volta-dist-trafo', 'wlab-gardu-distribusi', 'feeder-restore', 'es-t3'] },
      { id: 'transmisi', judul: 'Transmisi & Gardu Induk', ringkas: 'Gardu induk 150/20 kV dan manuver pembebasan tegangan.', sampul: 'wlab-gardu-induk',
        item: ['wlab-gardu-induk', 'manuver-sutet'] },
      { id: 'proteksi', judul: 'Proteksi Sistem Tenaga', ringkas: 'MCB, RCD, dan MCCB di PHB, sistem TN/TT, selektivitas, relai arus lebih dan gangguan tanah, serta diferensial trafo.', sampul: 'bengkel-proteksi',
        item: ['bengkel-proteksi', 'es-t4', 'wlab-ocr-gfr', 'wlab-diff-87t'] },
      { id: 'pembangkitan', judul: 'Pembangkitan & Operasi Sistem', ringkas: 'Sinkronisasi generator, economic dispatch, unit commitment, dan pasar listrik.', sampul: 'wlab-gen-sync',
        item: ['gen-sinkron', 'wlab-gen-sync', 'es-t7', 'dispatch-unit', 'ed-uc-s7', 'es-pa8'] },
      { id: 'studi', judul: 'Studi Sistem Tenaga', ringkas: 'Aliran daya, hubung singkat, dan analisis jaringan.', sampul: 'vlab-power-sys',
        item: ['vlab-power-sys', 'aliran-daya', 'loadflow-s3', 'es-pa2', 'es-pa6'] }
    ] },
    { id: 'ebt', judul: 'Energi Terbarukan & Penyimpanan', ringkas: 'PLTS, baterai, kendaraan listrik, hidrogen, dan bioenergi.', topik: [
      { id: 'plts', judul: 'PLTS', ringkas: 'String, combiner, inverter on-grid, MPPT, yield, dan kelayakan.', sampul: 'volta-plts-ongrid',
        item: ['volta-plts-string', 'es-t10', 'volta-plts-combiner', 'volta-plts-ongrid', 'wlab-pv-gridtie', 'pv-string', 'es-pa3', 'pv-bess'] },
      { id: 'bess', judul: 'Baterai & BESS', ringkas: 'Seri-paralel modul, BMS, PCS, peak shaving, dan respons frekuensi.', sampul: 'wlab-bess',
        item: ['volta-bess-series', 'volta-bess-parallel', 'volta-bess-bms', 'wlab-bess', 'wlab-bess-dccoupled', 'bess-puncak', 'es-t15', 'bess-jaringan'] },
      { id: 'ev', judul: 'Kendaraan Listrik & SPKLU', ringkas: 'Pengisi daya AC dan DC, sesi pengisian, waktu dan biaya.', sampul: 'wlab-spklu-dc',
        item: ['es-t12', 'volta-ev-ac', 'ev-sesi', 'wlab-spklu-dc'] },
      { id: 'hidrogen', judul: 'Hidrogen Hijau', ringkas: 'Elektroliser, catu daya, rancangan pabrik, dan biaya hidrogen.', sampul: 'wlab-h2-electrolyzer',
        item: ['es-t14', 'wlab-h2-electrolyzer', 'h2-pabrik', 'lcoh-hidrogen'] },
      { id: 'wte', judul: 'Sampah & Bioenergi', ringkas: 'Komposisi sampah, nilai kalor, dan evakuasi daya genset biogas.', sampul: 'es-t13',
        item: ['wte-komposisi', 'es-t13', 'wlab-wte-genset'] },
      { id: 'hibrida', judul: 'Sistem Hibrida & Perencanaan', ringkas: 'PLTS + jaringan, microgrid, dispatch 24 jam, dan prakiraan beban.', sampul: 'wlab-hybrid-green',
        item: ['wlab-hybrid-green', 'es-pa1', 'es-pa7', 'prakiraan-beban'] }
    ] },
    { id: 'bisnis', judul: 'Energi, Data & Bisnis', ringkas: 'Audit dan manajemen energi, karbon, analitik data, penawaran teknis, dan peta energi.', topik: [
      { id: 'audit', judul: 'Audit & Manajemen Energi', ringkas: 'Audit gedung dan pabrik, retrofit, dan ISO 50001.', sampul: 'audit-gedung',
        item: ['es-t6', 'lighting-retrofit', 'audit-gedung', 'manajer-energi'] },
      { id: 'karbon', judul: 'Karbon & Keberlanjutan', ringkas: 'Inventarisasi GRK, aksi mitigasi, dan MRV gedung.', sampul: 'karbon-aksi',
        item: ['karbon-aksi', 'es-t11', 'mrv-gedung'] },
      { id: 'data', judul: 'Data & Analitik Energi', ringkas: 'Regresi, deteksi anomali, smart meter, dan pengolahan sinyal.', sampul: 'regression-trend',
        item: ['regression-trend', 'anomaly-zscore', 'wlab-smart-metering', 'es-t5', 'vlab-dsp'] },
      { id: 'sales', judul: 'Penawaran Teknis & Estimasi', ringkas: 'BoQ panel, pemilihan kabel dan trafo, dan harga penawaran.', sampul: 'es-t9',
        item: ['es-t9', 'boq-panel'] },
      { id: 'peta', judul: 'Peta Energi', ringkas: 'Peta PLTS dan kelistrikan Indonesia serta data kelistrikan dunia.', sampul: 'es-pa10',
        item: ['es-pa9', 'es-pa10', 'world-electricity-s7'] }
    ] }
  ];

  // Nama tampilan untuk lab yang di index.html berulang per jalur.
  const NAMA = {
    'capbank-s2': 'Kapasitor Bank: Desain & Wiring',
    'world-electricity-s7': 'Peta Kelistrikan Dunia',
    'loadflow-s3': 'Load Flow Simulator',
    'ed-uc-s7': 'Economic Dispatch & Unit Commitment'
  };

  const JENIS = {
    panel: 'Rangkai panel', wiring: 'Rangkai wiring', simulasi: 'Simulasi', aplikasi: 'Aplikasi analisis',
    vlab: 'Lab virtual', peta: 'Peta', alat: 'Alat pihak ketiga'
  };
  const TINGKAT = ['Dasar', 'Menengah', 'Lanjut'];
  const esc = (t) => String(t == null ? '' : t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const sims = () => (typeof SIMULATORS !== 'undefined' ? SIMULATORS : []);
  const vlabs = () => (typeof VIRTUAL_LABS !== 'undefined' ? VIRTUAL_LABS : []);

  function tingkatSim(level) {
    const l = String(level || '').toLowerCase();
    if (/→/.test(l)) return 'Dasar';
    if (/esensial|fundamental|dasar/.test(l)) return 'Dasar';
    if (/advance|lanjut/.test(l)) return 'Lanjut';
    return 'Menengah';
  }
  function jenisSim(s) {
    const e = s.embed || '';
    if (/^bengkel\.html/.test(e)) return 'panel';
    if (/^(wlab|wiring|capbank)\.html/.test(e)) return 'wiring';
    if (/^https?:/.test(e)) return 'alat';
    if (/^peta-/.test(e)) return 'peta';
    if (e) return 'aplikasi';
    return 'simulasi';
  }

  // Ubah kode latihan menjadi kartu siap tampil; null bila sumbernya tidak ada.
  function latihan(kode) {
    let m;
    if ((m = /^volta-(.+)$/.exec(kode))) {
      const v = VOLTA[m[1]];
      return v && { kode, src: 'volta', nama: v[0], tingkat: v[1], ringkas: v[2], jenis: 'wiring', durasi: '~10 menit', url: 'wiring.html?skenario=' + encodeURIComponent(m[1]) };
    }
    if ((m = /^es-(.+)$/.exec(kode))) {
      const v = ES[m[1]];
      const peta = /^pa(9|10)$/.test(m[1]);
      return v && { kode, src: 'es', nama: v[0], tingkat: v[1], ringkas: v[2], jenis: peta ? 'peta' : 'simulasi', durasi: '~10 menit', url: 'electrasim.html?sim=' + encodeURIComponent(m[1]) + '&embed=1' };
    }
    if ((m = /^vlab-(.+)$/.exec(kode))) {
      const l = vlabs().find((x) => x.lab === m[1]);
      return l && { kode, src: 'vlab', nama: l.name, tingkat: 'Menengah', ringkas: l.desc, jenis: 'vlab', durasi: l.exp.length + ' percobaan', url: 'vlab-id.html?lab=' + encodeURIComponent(m[1]), percobaan: l.exp };
    }
    const s = sims().find((x) => x.id === kode && x.working);
    return s && { kode, src: 'sim', nama: NAMA[kode] || s.name, tingkat: tingkatSim(s.level), ringkas: s.desc, jenis: jenisSim(s), durasi: s.duration || '', sim: s };
  }

  // Indeks: kode → { item, topik, rumpun }
  let _indeks = null;
  function indeks() {
    if (_indeks) return _indeks;
    _indeks = {};
    for (const r of RUMPUN) for (const t of r.topik) for (const k of t.item) {
      if (!_indeks[k]) _indeks[k] = { topik: t, rumpun: r };
    }
    return _indeks;
  }
  function itemTopik(t) {
    const daftar = t.item.map(latihan).filter(Boolean);
    return TINGKAT.flatMap((tg) => daftar.filter((x) => x.tingkat === tg));
  }
  function semuaItem() {
    const lihat = new Set(), out = [];
    for (const r of RUMPUN) for (const t of r.topik) for (const x of itemTopik(t)) {
      if (!lihat.has(x.kode)) { lihat.add(x.kode); out.push(Object.assign({ topik: t, rumpun: r }, x)); }
    }
    return out;
  }

  // ── Tampilan ────────────────────────────────────────────────────
  const PANAH = '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M1 8h14m-5-5l5 5-5 5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  let _topikBuka = null, _cari = '', _rumpun = RUMPUN[0].id;

  function kartuLatihan(x, konteks) {
    const art = window.esaCatalogArt ? window.esaCatalogArt({ id: x.kode, name: x.nama, category: (x.topik || konteks || {}).judul }) : '';
    const baru = /^bengkel-/.test(x.kode) ? '<span class="pk-baru">Baru</span>' : '';
    return `<button type="button" class="lab-tile pk-tile" data-pk="${esc(x.kode)}" aria-label="Buka latihan ${esc(x.nama)}">
      ${art}<span class="lab-tile-shade"></span>${baru}
      <span class="lab-tile-content">
        <span class="lab-tile-cat">${esc(JENIS[x.jenis] || 'Latihan')}</span>
        <span class="lab-tile-title">${esc(x.nama)}</span>
        <span class="lab-tile-meta">${esc(x.tingkat)}${x.durasi ? ' · ' + esc(x.durasi) : ''}</span>
        <span class="lab-tile-open">Buka latihan ${PANAH}</span>
      </span>
    </button>`;
  }

  function htmlBeranda(host) {
    return `<div class="pk-rumpun-tab" role="tablist" aria-label="Bidang praktik">${RUMPUN.map((r) => `<button type="button" role="tab" id="pk-r-${r.id}" data-pk-rumpun="${r.id}" aria-controls="pk-p-${r.id}" aria-selected="${r.id === _rumpun}" tabindex="${r.id === _rumpun ? 0 : -1}">${esc(r.judul)}</button>`).join('')}</div>` + RUMPUN.map((r) => `
      <section class="pk-rumpun" role="tabpanel" id="pk-p-${r.id}" aria-labelledby="pk-r-${r.id}"${r.id === _rumpun ? '' : ' hidden'}>
        <div class="pk-topik-grid">${r.topik.map((t) => {
          const d = itemTopik(t);
          if (!d.length) return '';
          const cover = window.esaCatalogCover ? window.esaCatalogCover({ id: t.sampul }) : '';
          return `<button type="button" class="pk-topik" data-pk-topik="${t.id}" aria-label="Buka materi ${esc(t.judul)}">
            <span class="pk-topik-thumb">${cover ? `<img src="${cover}" alt="" loading="lazy" decoding="async" onerror="this.remove()">` : ''}</span>
            <span class="pk-topik-body">
              <span class="pk-topik-judul">${esc(t.judul)}</span>
              <span class="pk-topik-n">${d.length} latihan ${PANAH}</span>
            </span>
          </button>`;
        }).join('')}</div>
      </section>`).join('');
  }

  function htmlTopik(t) {
    const r = RUMPUN.find((x) => x.topik.includes(t));
    const d = itemTopik(t);
    const per = TINGKAT.map((tg) => [tg, d.filter((x) => x.tingkat === tg)]).filter(([, a]) => a.length);
    return `<div class="lab-back-bar">
        <button type="button" class="lab-back-btn" data-pk-kembali>← Semua materi</button>
        <div class="pk-topik-kepala"><span class="pk-kicker">${esc(r.judul)}</span><h3>${esc(t.judul)}</h3><p>${esc(t.ringkas)}</p></div>
        <span class="lab-group-count">${d.length} latihan</span>
      </div>
      ${per.map(([tg, a]) => `<section class="pk-tingkat"><h4>${tg}</h4><div class="lab-launch-grid">${a.map((x) => kartuLatihan(x, t)).join('')}</div></section>`).join('')}
      ${t.bengkel ? `<p class="pk-segera">Sedang disusun di Bengkel Listrik untuk materi ini: <b>${esc(t.bengkel)}</b>. Meja kerjanya sama dengan Lab Kendali Motor.</p>` : ''}`;
  }

  function htmlCari(q) {
    const kata = q.toLowerCase().split(/\s+/).filter(Boolean);
    const hasil = semuaItem().filter((x) => {
      const teks = [x.nama, x.ringkas, x.topik.judul, x.rumpun.judul, JENIS[x.jenis]].join(' ').toLowerCase();
      return kata.every((k) => teks.includes(k));
    });
    return `<p class="pk-total" role="status">${hasil.length} latihan cocok dengan “${esc(q)}”</p>` +
      (hasil.length
        ? `<div class="lab-launch-grid">${hasil.map((x) => kartuLatihan(x)).join('')}</div>`
        : '<p class="pk-kosong">Belum ada latihan yang cocok. Coba kata lain, misalnya <b>motor</b>, <b>PLTS</b>, atau <b>pembumian</b>.</p>');
  }

  function render() {
    const host = document.getElementById('praktik-katalog');
    if (!host) return;
    const t = _topikBuka && RUMPUN.flatMap((r) => r.topik).find((x) => x.id === _topikBuka);
    host.innerHTML = _cari ? htmlCari(_cari) : t ? htmlTopik(t) : htmlBeranda(host);
    const sek = document.getElementById('lab-simulator');
    if (sek) sek.classList.toggle('pk-dalam', !!(_cari || t));
  }

  function pasang() {
    const host = document.getElementById('praktik-katalog');
    if (!host || host.dataset.siap) return;
    host.dataset.siap = '1';
    host.addEventListener('click', (e) => {
      const k = e.target.closest('[data-pk]');
      if (k) { buka(k.getAttribute('data-pk')); return; }
      const rp = e.target.closest('[data-pk-rumpun]');
      if (rp) { pilihRumpun(rp.getAttribute('data-pk-rumpun')); return; }
      const tp = e.target.closest('[data-pk-topik]');
      if (tp) { _topikBuka = tp.getAttribute('data-pk-topik'); render(); gulirKeAtas(); return; }
      if (e.target.closest('[data-pk-kembali]')) { _topikBuka = null; render(); gulirKeAtas(); }
    });
    host.addEventListener('keydown', (e) => {
      const b = e.target.closest('[data-pk-rumpun]');
      if (!b || !['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
      e.preventDefault();
      const i = RUMPUN.findIndex((r) => r.id === _rumpun), n = RUMPUN.length;
      pilihRumpun(RUMPUN[(i + (e.key === 'ArrowRight' ? 1 : n - 1)) % n].id, true);
    });
    const cari = document.getElementById('praktik-cari');
    if (cari) cari.addEventListener('input', () => { _cari = cari.value.trim(); render(); });
    render();
  }
  function pilihRumpun(id, fokus) {
    _rumpun = id;
    document.querySelectorAll('[data-pk-rumpun]').forEach((b) => {
      const on = b.getAttribute('data-pk-rumpun') === id;
      b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1;
      document.getElementById(b.getAttribute('aria-controls')).hidden = !on;
      if (on && fokus) b.focus();
    });
  }
  function gulirKeAtas() {
    const el = document.getElementById('praktik-katalog-atas') || document.getElementById('praktik-katalog');
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // ── Membuka latihan ─────────────────────────────────────────────
  function buka(kode) {
    const x = latihan(kode);
    if (!x) return false;
    if (x.src === 'sim') { openSimulator(x.sim.id); return true; }
    const content = document.getElementById('sim-modal-content');
    if (!content) return false;
    const info = indeks()[kode] || {};
    const t = info.topik, r = info.rumpun;
    const cover = window.esaCatalogCover ? window.esaCatalogCover({ id: kode, name: x.nama }) : '';
    const percobaan = x.percobaan ? `<div class="sim-about-item"><span class="sim-about-tag">Percobaan</span><p>${x.percobaan.map(esc).join(' · ')}</p></div>` : '';
    content.innerHTML = `
      <div class="sim-banner">
        ${cover ? `<img src="${cover}" alt="" loading="lazy" decoding="async" onerror="this.style.display='none'">` : ''}
        <span class="sim-banner-grad" style="background:linear-gradient(135deg,#1d3a5c,#0f1a2b)"></span>
        <span class="sim-banner-shade"></span>
        <span class="sim-banner-txt">
          <span class="sim-banner-cat">${esc(r ? r.judul : 'Praktik')}${t ? ' · ' + esc(t.judul) : ''}</span>
          <span class="sim-banner-title">${esc(x.nama)}</span>
        </span>
      </div>
      <details class="sim-about sim-lipat"><summary>Tentang latihan ini</summary>
        <div class="sim-about-grid">
          <div class="sim-about-item"><span class="sim-about-tag">${esc(JENIS[x.jenis])} · ${esc(x.tingkat)}</span><p>${esc(x.ringkas)}</p></div>
          ${percobaan}
        </div>
      </details>
      <section class="sim-lab-board" id="sim-lab-board" aria-label="Papan lab"><div class="sim-lab-board-h"><span class="sim-lab-board-t">🧪 Papan lab</span></div>
        <iframe class="sim-page-frame" src="${esc(x.url)}" title="${esc(x.nama)}" loading="lazy" allow="fullscreen" allowfullscreen style="width:100%;height:80vh;min-height:560px;border:0;border-radius:12px;background:#0b0f17;display:block"></iframe>
      </section>`;
    esaSimBuka(x.nama, t ? t.judul : 'Praktik', kode);
    return true;
  }

  window.ESA_PRAKTIK = { RUMPUN, VOLTA, ES, JENIS, latihan, semuaItem, itemTopik, indeks };
  window.esaPraktikRender = function () { pasang(); render(); };
  window.esaPraktikBuka = buka;
  // Dipakai pembuka alamat #praktik/<kode> di index.html.
  window.esaPraktikPunya = (kode) => !!(/^(volta|es|vlab)-/.test(kode) && latihan(kode));
  window.esaPraktikTopik = function (id) { _cari = ''; _topikBuka = id; const c = document.getElementById('praktik-cari'); if (c) c.value = ''; render(); };
})();
