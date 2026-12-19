/* Kurikulum berbasis peran kerja.
 *
 * Dulu setiap Academy memakai enam tingkatan senioritas (L1 Esensial sampai
 * L6 Consultant). Sumbu itu tidak menjawab pertanyaan peserta: "sesudah ini
 * saya bisa mengerjakan apa?". Sekarang alurnya mengikuti pekerjaan:
 *
 *   Gerbang Keselamatan → Fondasi Bersama → Fondasi Rumpun
 *     → Peran (Pelaksana / Engineer / Ahli) → Pendalaman → Kit Profesi
 *
 * Berkas ini TIDAK menulis ulang materi. Ia menyusun ulang modul yang sudah
 * ada di CURRICULUM (data/app-data.js) memakai peta di data/kurikulum-peran.js:
 *   - modul inti tiap unit kerja diberi `level` = id peran (P1, P2, …);
 *   - modul lain di jalur itu menjadi Pendalaman (D1);
 *   - modul fondasi, pustaka, dan kit profesi disalin ke setiap jalur dengan
 *     kode yang sama, jadi progres, kuis, dan videonya tetap satu.
 * Kode modul tidak berubah, sehingga progres lama peserta tetap terhitung.
 * Tingkat lama tiap modul disimpan di `levelAsli`.
 *
 * WAJIB dimuat sesudah data/app-data.js dan data/kurikulum-peran.js, dan
 * sebelum skrip aplikasi di index.html, karena kode aplikasi membaca
 * CURRICULUM, LEVEL_OVERRIDES, dan TRACK_EXTRA yang sudah disusun ulang.
 */
(() => {
  const K = window.ESA_KURIKULUM;
  if (!K || typeof CURRICULUM === 'undefined' || typeof LEVEL_OVERRIDES === 'undefined' || typeof TRACK_EXTRA === 'undefined') return;

  const JENJANG = { P: 'Pelaksana', E: 'Engineer', A: 'Ahli' };
  const esc = (t) => String(t == null ? '' : t)
    .replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const bacaJson = (k) => { try { return JSON.parse(localStorage.getItem(k) || '{}') || {}; } catch (e) { return {}; } };

  // ---------------------------------------------------------------
  // 1. Susun ulang CURRICULUM
  // ---------------------------------------------------------------
  const asal = new Map();
  for (const k of Object.keys(CURRICULUM)) {
    for (const m of CURRICULUM[k]) if (!asal.has(m.code)) asal.set(m.code, { m, jalur: k });
  }
  // Salinan modul untuk tahap `level` di jalur `t`. Di jalur asalnya modul
  // itu dipindah (bukan disalin), supaya katalog tetap mencatatnya sekali.
  const salin = (code, level, unit, t) => {
    const s = asal.get(code);
    if (!s) return null;
    if (s.jalur === t) {
      if (!s.m.levelAsli) s.m.levelAsli = s.m.level;
      s.m.level = level;
      if (unit == null) delete s.m.unit; else s.m.unit = unit;
      return s.m;
    }
    return Object.assign({}, s.m, { level, levelAsli: s.m.levelAsli || s.m.level, jalurAsal: s.jalur, bersama: true, unit });
  };
  const kodeTahap = (st) => (st.unit ? st.unit.flatMap((u) => u.modul) : st.modul || []);
  const salinTahap = (st, id, t) => (st.unit
    ? st.unit.flatMap((u, i) => u.modul.map((c) => salin(c, id, i, t)))
    : (st.modul || []).map((c) => salin(c, id, undefined, t))).filter(Boolean);

  // "Kamu belajar membaca gambar…, menghitung beban…, dan 4 unit kerja lain."
  const kecil = (x) => (/^[A-Z][a-z]/.test(x) ? x.charAt(0).toLowerCase() + x.slice(1) : x);
  const ringkasUnit = (k) => {
    if (!k.length) return '';
    const awal = k.slice(0, 2).map(kecil);
    return `Kamu belajar ${awal.join(', ')}${k.length > 2 ? `, dan ${k.length - 2} unit kerja lain` : ''}.`;
  };

  const F0 = K.gerbang, F1 = K.bersama, K1 = K.profesi, D0 = K.pustaka;
  const kodeKit = new Set(kodeTahap(K1));
  const fondasiLama = [...(CURRICULUM.L1 || []), ...(CURRICULUM.L2 || [])];
  const TAHAP = {};

  for (const t of Object.keys(K.academy)) {
    const A = K.academy[t];
    const milikAsli = CURRICULUM[t];
    if (!milikAsli || !milikAsli.length) continue;
    const R = K.rumpun[A.rumpun];
    const idRumpun = 'F2' + A.rumpun;

    milikAsli.forEach((m) => { if (!m.levelAsli) m.levelAsli = m.level; });
    // Modul jalur ini yang diangkat menjadi fondasi rumpun atau kit profesi
    // cukup tampil sekali, di tahap bersamanya.
    const diangkat = new Set([...R.modul, ...kodeKit]);
    const pinjaman = [];
    if (!A.asli) {
      const punya = new Set(milikAsli.map((m) => m.code));
      const peta = new Map();
      A.peran.forEach((p) => p.unit.forEach((u, i) => u.modul.forEach((c) => {
        if (peta.has(c) || diangkat.has(c)) return;
        peta.set(c, { level: p.id, unit: i });
        // Unit kerja boleh memakai modul fondasi lama (mis. PHB untuk teknisi
        // instalasi); modul itu disalin ke peran ini dengan kode yang sama.
        if (!punya.has(c)) { const x = salin(c, p.id, i, t); if (x) pinjaman.push(x); }
      })));
      milikAsli.forEach((m) => {
        const x = peta.get(m.code);
        if (x) { m.level = x.level; m.unit = x.unit; } else { m.level = 'D1'; delete m.unit; }
      });
    }
    const milik = milikAsli.filter((m) => !diangkat.has(m.code));
    const terpakai = new Set([...F0.modul, ...kodeTahap(F1), ...R.modul, ...kodeKit, ...pinjaman.map((m) => m.code)]);
    const pustaka = fondasiLama.filter((m) => !terpakai.has(m.code)).map((m) => salin(m.code, 'D0', undefined, t));

    // Modul peran diurutkan menurut unit kerjanya (dasar dulu), supaya
    // "Mulai modul 1" membuka unit 1, bukan urutan kode lama.
    let isiJalur = [...pinjaman, ...milik];
    if (!A.asli) {
      const urutan = new Map();
      A.peran.forEach((p, pi) => p.unit.forEach((u, ui) => u.modul.forEach((c, ci) => { if (!urutan.has(c)) urutan.set(c, pi * 1e4 + ui * 100 + ci); })));
      const nilai = (m) => (m.level === 'D1' ? 1e9 : urutan.get(m.code));
      isiJalur = isiJalur.map((m, i) => [m, i]).sort((a, b) => (nilai(a[0]) - nilai(b[0])) || (a[1] - b[1])).map((x) => x[0]);
    }

    CURRICULUM[t] = [
      ...salinTahap(F0, 'F0', t), ...salinTahap(F1, 'F1', t), ...salinTahap(R, idRumpun, t),
      ...isiJalur, ...pustaka, ...salinTahap(K1, 'K1', t)
    ];

    const pendek = ((window.ACADEMY_NAMES && window.ACADEMY_NAMES[t]) || t).replace(' Academy', '');
    const lama = (id) => LEVEL_OVERRIDES[`${t}_${id}`] || {};
    const daftar = [
      { id: 'F0', grup: 'fondasi', name: F0.nama, subtitle: `Wajib · ${F0.modul.length} modul`, untuk: F0.untuk },
      { id: 'F1', grup: 'fondasi', name: F1.nama, subtitle: `Disarankan · ${kodeTahap(F1).length} modul`, untuk: F1.untuk, unit: F1.unit },
      { id: idRumpun, grup: 'fondasi', name: 'Fondasi ' + R.nama, subtitle: `Rumpun · ${R.modul.length} modul`, untuk: R.untuk },
      ...A.peran.map((p) => {
        const kriteria = p.kriteria || (p.unit || []).map((u) => u.nama);
        return Object.assign({}, lama(p.id), {
          id: p.id, jenis: 'peran', jenjang: p.jenjang, proyek: p.proyek, kriteria, lab: p.lab, sertifikasi: p.sertifikasi || null,
          name: (A.asli && lama(p.id).name) || p.nama,
          subtitle: (A.asli && lama(p.id).subtitle) || `${JENJANG[p.jenjang]} · ${kriteria.length} unit kerja`,
          untuk: (A.asli && lama(p.id).untuk) || p.untuk || ringkasUnit(kriteria),
          unit: A.asli ? null : p.unit
        });
      }),
      { id: 'D1', grup: 'lanjut', name: 'Pendalaman ' + pendek, subtitle: 'Elektif', untuk: `Modul lanjutan ${pendek} di luar unit kerja peran: per sistem, perangkat lunak, dan standar internasional.` },
      { id: 'D0', grup: 'lanjut', name: D0.nama, subtitle: 'Elektif', untuk: D0.untuk },
      { id: 'K1', grup: 'lanjut', name: K1.nama, subtitle: 'Elektif', untuk: K1.untuk, unit: K1.unit }
    ].filter((s) => CURRICULUM[t].some((m) => m.level === s.id) || s.jenis === 'peran');

    daftar.forEach((s) => { LEVEL_OVERRIDES[`${t}_${s.id}`] = Object.assign({}, lama(s.id), { name: s.name, subtitle: s.subtitle, untuk: s.untuk }); });
    TRACK_EXTRA[t] = Object.assign({}, TRACK_EXTRA[t], { customStages: true, skipCommon: true, peran: true, rumpun: A.rumpun });
    TAHAP[t] = daftar;
  }

  // ---------------------------------------------------------------
  // 2. Pembaca struktur
  // ---------------------------------------------------------------
  window.ESA_JENJANG = JENJANG;
  window.esaTahapJalur = (t) => TAHAP[t] || null;
  window.esaTahapInfo = (t, id) => (TAHAP[t] || []).find((s) => s.id === id) || null;
  // Tahap yang modulnya sama di semua Academy (progres dan sertifikatnya satu).
  window.esaTahapBersama = (id) => /^(F0|F1|F2[A-Z]|D0|K1)$/.test(String(id || ''));
  window.esaModulTahap = (t, id) => (CURRICULUM[t] || []).filter((m) => m.level === id);

  // Kelompok tahap untuk saringan katalog modul. Fondasi lama (L1/L2) dan
  // tahap fondasi baru jadi satu kelompok; peran dikelompokkan per jenjang.
  window.ESA_KELOMPOK_TAHAP = [
    { id: 'fondasi', name: 'Fondasi & Keselamatan' },
    { id: 'P', name: 'Peran Pelaksana' },
    { id: 'E', name: 'Peran Engineer' },
    { id: 'A', name: 'Peran Ahli' },
    { id: 'dalam', name: 'Pendalaman' },
    { id: 'kit', name: 'Kit Profesi' }
  ];
  window.esaKelompokTahap = (t, id) => {
    if (/^(L1|L2|F0|F1|F2[A-Z]|D0)$/.test(String(id || '')) || t === 'L1' || t === 'L2') return 'fondasi';
    if (id === 'K1') return 'kit';
    const s = window.esaTahapInfo(t, id);
    if (s && s.jenis === 'peran') return s.jenjang || 'E';
    return 'dalam';
  };

  // Gerbang Keselamatan: semua modulnya lulus dengan skor minimal K.gerbang.skor.
  window.esaGerbang = () => {
    const mod = bacaJson('esa_data_v1').modules || {};
    const batas = F0.skor || 70;
    const rinci = F0.modul.map((c) => ({ code: c, lulus: !!(mod[c] && mod[c].passed && (mod[c].bestScore || 0) >= batas) }));
    const lulus = rinci.filter((x) => x.lulus).length;
    return { total: rinci.length, lulus, ok: rinci.length > 0 && lulus === rinci.length, skor: batas, modul: rinci };
  };

  // ---------------------------------------------------------------
  // 3. Daftar modul per unit kerja
  // ---------------------------------------------------------------
  // modules: modul tahap itu; kartuModul: perakit kartu milik renderLevels().
  window.esaGridUnitPeran = (t, tahap, modules, kartuModul) => {
    if (!tahap || !tahap.unit) return '';
    const lulus = (m) => typeof window.esaIsModulePassed === 'function' && window.esaIsModulePassed(m.code);
    const terpakai = new Set();
    const bagian = tahap.unit.map((u, i) => {
      const isi = u.modul.map((c) => modules.find((m) => m.code === c)).filter(Boolean);
      isi.forEach((m) => terpakai.add(m.code));
      const sudah = isi.filter(lulus).length;
      const label = tahap.jenis === 'peran' ? `Unit kerja ${i + 1}` : `Bagian ${i + 1}`;
      return `<section class="esa-kp esa-unit" data-unit="${i + 1}">
        <div class="esa-kp-head">
          <span class="esa-kp-no">${i + 1}</span>
          <div class="esa-kp-teks"><small>${label}</small><h4>${esc(u.nama)}</h4></div>
          <span class="esa-kp-lulus">${isi.length ? `${sudah}/${isi.length} lulus` : 'Sedang ditulis'}</span>
        </div>
        ${isi.length ? `<div class="crs-grid esa-modgrid">${kartuModul(isi)}</div>`
          : '<p class="esa-unit-kosong">Materi unit ini sedang ditulis. Unit lain di peran ini sudah bisa dipelajari.</p>'}
      </section>`;
    }).join('');
    const sisa = modules.filter((m) => !terpakai.has(m.code));
    return bagian + (sisa.length ? `<div class="crs-grid esa-modgrid">${kartuModul(sisa)}</div>` : '');
  };

  // ---------------------------------------------------------------
  // 4. Proyek akhir (rubrik penilaian mandiri)
  // ---------------------------------------------------------------
  const SIMPAN_PROYEK = 'esa_proyek_v1';
  const UMUM = [
    'Memakai data atau kasus nyata, dan asumsinya ditulis',
    'Rapi, bisa dipahami orang lain, dan mencantumkan standar atau acuan yang dipakai'
  ];
  const kunci = (t, id) => `${t}_${id}`;
  const kriteria = (t, id) => {
    const s = window.esaTahapInfo(t, id);
    if (!s || s.jenis !== 'peran' || !s.proyek) return [];
    return [...(s.kriteria || []).map((k) => `Menunjukkan kamu bisa: ${k.charAt(0).toLowerCase()}${k.slice(1)}`), ...UMUM];
  };
  window.esaProyekStatus = (t, id) => {
    const k = kriteria(t, id);
    const r = bacaJson(SIMPAN_PROYEK)[kunci(t, id)] || {};
    const centang = k.map((_, i) => !!(r.centang && r.centang[i]));
    const penuh = k.length > 0 && centang.every(Boolean);
    return { ada: k.length > 0, kriteria: k, centang, terpenuhi: centang.filter(Boolean).length, penuh, selesai: penuh && !!r.selesai, tanggal: r.selesai || null };
  };
  const simpanProyek = (t, id, ubah) => {
    const d = bacaJson(SIMPAN_PROYEK);
    const r = d[kunci(t, id)] || { centang: [] };
    ubah(r);
    d[kunci(t, id)] = r;
    try { localStorage.setItem(SIMPAN_PROYEK, JSON.stringify(d)); } catch (e) {}
  };
  const segarkan = () => { if (typeof renderLevels === 'function' && typeof currentTrackId !== 'undefined' && currentTrackId) renderLevels(currentTrackId); };
  window.esaProyekCentang = (t, id, i, nilai) => {
    simpanProyek(t, id, (r) => { r.centang = r.centang || []; r.centang[i] = !!nilai; if (!nilai) delete r.selesai; });
    segarkan();
  };
  window.esaProyekSelesai = (t, id) => {
    if (!window.esaProyekStatus(t, id).penuh) return;
    simpanProyek(t, id, (r) => { r.selesai = new Date().toISOString(); });
    try { document.dispatchEvent(new CustomEvent('esa:proyek-selesai', { detail: { track: t, level: id } })); } catch (e) {}
    segarkan();
  };
  window.esaProyekBatal = (t, id) => { simpanProyek(t, id, (r) => { delete r.selesai; }); segarkan(); };

  window.esaProyekHtml = (t, id) => {
    const s = window.esaTahapInfo(t, id);
    const st = window.esaProyekStatus(t, id);
    if (!s || !st.ada) return '';
    const a = `'${t}','${id}'`;
    return `<section class="proyek" aria-labelledby="proyek-judul">
      <header class="proyek-head">
        <span class="proyek-eyebrow">Proyek akhir · ${esc(JENJANG[s.jenjang] || '')}</span>
        <h3 id="proyek-judul">${esc(s.proyek)}</h3>
        <p>Kerjakan sebagai dokumen kerja yang bisa kamu tunjukkan ke atasan, klien, atau asesor. Pakai lab di bagian Praktik dan lembar kerja di tiap modul. Sesudah jadi, periksa sendiri dengan rubrik di bawah. Centang hanya yang benar-benar terpenuhi.</p>
      </header>
      <ol class="proyek-rubrik">
        ${st.kriteria.map((k, i) => `<li><label><input type="checkbox" id="proyek-k${i}"${st.centang[i] ? ' checked' : ''}${st.selesai ? ' disabled' : ''} onchange="esaProyekCentang(${a},${i},this.checked)"><span>${esc(k)}</span></label></li>`).join('')}
      </ol>
      <div class="proyek-aksi">
        <span class="proyek-hitung">${st.terpenuhi}/${st.kriteria.length} kriteria terpenuhi</span>
        ${st.selesai
          ? `<span class="proyek-selesai">✓ Proyek dinyatakan selesai</span><button type="button" class="proyek-ubah" onclick="esaProyekBatal(${a})">Ubah penilaian</button>`
          : `<button type="button" class="proyek-tombol"${st.penuh ? '' : ' disabled'} onclick="esaProyekSelesai(${a})">Nyatakan proyek selesai</button>`}
      </div>
      <p class="proyek-catatan">Penilaian mandiri: tidak ada berkas yang diunggah dan tidak ada penilai yang memeriksa. Proyek ini menjadi syarat sertifikat Kelulusan Pelatihan, yaitu sertifikat penyelesaian pelatihan Electra, bukan sertifikat kompetensi BNSP.</p>
    </section>`;
  };

  // ---------------------------------------------------------------
  // 5. Sertifikasi: ujian resmi yang dituju sebuah peran
  // ---------------------------------------------------------------
  // Electra bukan lembaga sertifikasi. Bagian ini menunjukkan ujian mana yang
  // bisa dituju sesudah belajar di sini, lembaga mana yang mengujinya, unit
  // kompetensi resminya, dan modul mana yang berkaitan dengan tiap unit.
  // Daftar unit resmi (data/skema-sertifikasi.js, ±85 KB) baru dimuat saat
  // bagian ini dibuka.
  const PINTU = { B: 'BNSP', E: 'ESDM', K: 'Kemnaker', N: 'BAPETEN', I: 'Internasional', X: 'Belum ada' };
  const SIAP = {
    A: { label: 'Ada uji resmi', judul: 'Ada uji resmi yang bisa kamu daftar', teks: 'Sesudah tuntas di sini, kamu mendaftar sendiri ke lembaga penguji di bawah. Lembaga itu yang menetapkan syarat, biaya, jadwal, dan keputusan kompeten.' },
    B: { label: 'Ada uji, ada syarat lain', judul: 'Ada uji resmi, dengan langkah wajib di luar Electra', teks: 'Ujiannya ada, tetapi lembaganya mewajibkan hal yang tidak bisa dipenuhi lewat belajar daring, misalnya pembinaan resmi, pengalaman kerja, atau pelatihan tatap muka. Rinciannya ada di tiap skema.' },
    C: { label: 'Belum ada uji terbuka', judul: 'Belum ada uji yang terbuka untuk umum', teks: 'Kami belum menemukan lembaga yang membuka uji untuk peran ini. Yang kamu peroleh di sini adalah kemampuan kerja dan sertifikat Kelulusan Pelatihan Electra.' }
  };
  const COCOK = {
    selaras: 'Modul peran ini disusun mengikuti unit kompetensi skema di bawah.',
    sebagian: 'Modul peran ini berkaitan dengan sebagian unit skema di bawah. Unit yang belum ada modulnya ditulis terang.',
    tiada: 'Belum ada skema resmi yang isinya cocok dengan peran ini.'
  };
  const BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const tgl = (iso) => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso || '')); return m ? `${+m[3]} ${BULAN[+m[2] - 1]} ${m[1]}` : ''; };

  const SKEMA_SRC = '/data/skema-sertifikasi.js?v=1';
  let muatSkema = window.ESA_SKEMA ? 'siap' : 'belum';
  const mintaSkema = () => {
    if (window.ESA_SKEMA) { muatSkema = 'siap'; return; }
    if (muatSkema !== 'belum' || typeof document === 'undefined') return;
    muatSkema = 'memuat';
    const el = document.createElement('script');
    el.src = SKEMA_SRC;
    el.onload = () => { muatSkema = window.ESA_SKEMA ? 'siap' : 'gagal'; segarkan(); };
    el.onerror = () => { muatSkema = 'gagal'; segarkan(); };
    document.head.appendChild(el);
  };
  window.esaSertifikasiUlang = () => { if (muatSkema === 'gagal') { muatSkema = 'belum'; mintaSkema(); segarkan(); } };

  const sertPeran = (t, id) => { const s = window.esaTahapInfo(t, id); return s && s.jenis === 'peran' && s.sertifikasi ? s.sertifikasi : null; };
  const lulusModul = (c) => typeof window.esaIsModulePassed === 'function' && !!window.esaIsModulePassed(c);

  // Cakupan satu skema bagi satu peran. null bila skema itu belum punya peta.
  //   unit: [{ kode, judul, modul: [kode modul], sebagian, tuntas }]
  window.esaSertifikasiCakupan = (t, id, sid) => {
    const D = window.ESA_SKEMA;
    const sk = D && D.skema && D.skema[sid];
    const peta = D && D.peta && D.peta[t] && D.peta[t][id] && D.peta[t][id][sid];
    if (!sk || !peta) return null;
    const unit = sk.unit.map(([kode, judul]) => {
      const v = peta[kode] || [];
      const sebagian = v[0] === '~';
      const modul = sebagian ? v.slice(1) : v;
      return { kode, judul, modul, sebagian, tuntas: modul.length > 0 && !sebagian && modul.every(lulusModul) };
    });
    return {
      unit, total: unit.length,
      ada: unit.filter((u) => u.modul.length && !u.sebagian).length,
      sebagian: unit.filter((u) => u.sebagian).length,
      kosong: unit.filter((u) => !u.modul.length).length,
      tuntas: unit.filter((u) => u.tuntas).length
    };
  };

  // Ringkasan untuk kartu "Sertifikasi" di layar pilihan bagian.
  window.esaSertifikasiRingkas = (t, id) => {
    const s = sertPeran(t, id);
    if (!s) return null;
    const resmi = s.skema.filter((k) => k.pintu !== 'X');
    const pintu = [...new Set(resmi.map((k) => PINTU[k.pintu]))];
    return {
      siap: s.siap, label: (SIAP[s.siap] || SIAP.C).label,
      desc: resmi.length ? `Ujian resmi yang bisa dituju sesudah peran ini, lembaga pengujinya, dan unit kompetensinya.` : 'Belum ada ujian resmi untuk peran ini. Lihat alasannya dan pilihan terdekat.',
      meta: resmi.length ? `<b>${esc((SIAP[s.siap] || SIAP.C).label)}</b> · ${resmi.length} skema${pintu.length ? '<span class="jl-meta-lanjut"> · ' + esc(pintu.join(', ')) + '</span>' : ''}` : `<b>${esc(SIAP.C.label)}</b>`
    };
  };

  const htmlLsp = (slug) => {
    const D = window.ESA_SKEMA;
    const l = D && D.lsp && D.lsp[slug];
    if (!l) return '';
    const habis = l.sampai && new Date(l.sampai + 'T23:59:59') < new Date();
    return `<p class="sert-lsp${habis ? ' is-habis' : ''}"><b>Lembaga penguji:</b> LSP ${esc(l.nama)}${l.jenis ? ` (${esc(l.jenis.replace(/^LSP\s+/i, '').toLowerCase())})` : ''}${l.no ? `, lisensi ${esc(l.no)}` : ''}.
      ${l.sampai ? (habis
        ? `<span class="sert-peringatan">Lisensinya tercatat berakhir ${tgl(l.sampai)}. Tanyakan status perpanjangannya ke LSP sebelum mendaftar.</span>`
        : `Lisensi tercatat berlaku sampai ${tgl(l.sampai)}.`) : ''}
      ${l.web ? `<a href="${esc(l.web)}" target="_blank" rel="noopener noreferrer">Situs LSP</a>` : ''}</p>`;
  };

  const htmlUnit = (t, id, c) => {
    const judulModul = (kode) => { const m = (CURRICULUM[t] || []).find((x) => x.code === kode); return m ? m : null; };
    return `<ol class="sert-unit">${c.unit.map((u) => {
      const tombol = u.modul.map((kode) => {
        const m = judulModul(kode);
        if (!m) return '';
        const ok = lulusModul(kode);
        return `<button type="button" class="sert-modul${ok ? ' is-lulus' : ''}" onclick="openModul('${esc(kode)}','${esc(t)}','${esc(m.level)}')" title="${esc(m.title || '')}"><span class="sert-modul-kode">${esc(kode)}</span><span class="sert-modul-judul">${esc(m.title || kode)}</span>${ok ? '<span class="sert-modul-ok" aria-label="Lulus">✓</span>' : ''}</button>`;
      }).join('');
      const status = !u.modul.length ? '<span class="sert-tag is-kosong">Belum ada modul</span>'
        : u.sebagian ? '<span class="sert-tag is-sebagian">Sebagian</span>'
        : u.tuntas ? '<span class="sert-tag is-tuntas">Modulnya lulus</span>' : '';
      return `<li class="sert-baris${!u.modul.length ? ' is-kosong' : ''}">
        <div class="sert-baris-kepala"><code>${esc(u.kode)}</code><span>${esc(u.judul)}</span>${status}</div>
        ${tombol ? `<div class="sert-modul-daftar">${tombol}</div>` : ''}
      </li>`;
    }).join('')}</ol>`;
  };

  const htmlSkema = (t, id, k, i) => {
    const D = window.ESA_SKEMA;
    const c = k.sid && D ? window.esaSertifikasiCakupan(t, id, k.sid) : null;
    const resmi = k.sid && D && D.skema[k.sid];
    const catatan = [k.ket, resmi && resmi.catatan, k.sid && D && D.catatanPeta && D.catatanPeta[`${t}.${id}.${k.sid}`]].filter(Boolean);
    const jumlah = c ? c.total : k.unit;
    const ringkas = [
      jumlah ? `${jumlah} unit kompetensi` : '',
      c ? `${c.ada} unit ada modulnya${c.sebagian ? `, ${c.sebagian} sebagian` : ''}${c.kosong ? `, ${c.kosong} belum` : ''}` : ''
    ].filter(Boolean).join(' · ');
    let badan = catatan.map((x) => `<p class="sert-ket">${esc(x)}</p>`).join('');
    if (k.lsp) badan += muatSkema === 'siap' ? htmlLsp(k.lsp) : '';
    if (k.sid) {
      if (muatSkema === 'siap' && c) {
        badan += `<p class="sert-hitung"><b>${c.tuntas} dari ${c.total} unit</b> sudah kamu tuntaskan modulnya.</p>` + htmlUnit(t, id, c);
      } else if (muatSkema === 'gagal') {
        badan += `<p class="sert-ket">Daftar unit tidak bisa dimuat. Periksa koneksi, lalu <button type="button" class="sert-tautan" onclick="esaSertifikasiUlang()">coba lagi</button>.</p>`;
      } else if (muatSkema !== 'siap') {
        badan += '<p class="sert-ket" role="status">Memuat daftar unit kompetensi…</p>';
      }
    } else if (k.pintu !== 'X') {
      badan += '<p class="sert-ket">Daftar unit kompetensinya belum kami periksa di sumber resmi, jadi belum dipetakan ke modul.</p>';
    }
    const kepala = `<span class="sert-pintu">${esc(PINTU[k.pintu] || '')}</span><span class="sert-nama">${esc(k.nama)}</span>${ringkas ? `<span class="sert-ringkas">${esc(ringkas)}</span>` : ''}`;
    // Tanpa rincian (mis. "belum ada skema nasional"): baris biasa, bukan yang bisa dibuka.
    if (!badan) return `<div class="sert-skema is-datar" data-pintu="${esc(k.pintu)}"><div class="sert-skema-kepala">${kepala}</div></div>`;
    return `<details class="sert-skema" data-pintu="${esc(k.pintu)}"${k.sid ? ` data-sid="${esc(k.sid)}"` : ''}${i === 0 ? ' open' : ''}>
      <summary>${kepala}</summary>
      <div class="sert-badan">${badan}</div>
    </details>`;
  };

  // Langkah dari belajar sampai mendaftar uji, dengan status peserta saat ini.
  const htmlAlur = (t, id, s) => {
    const info = window.esaTahapInfo(t, id);
    const st = typeof window.esaStatusKelulusan === 'function' ? window.esaStatusKelulusan(t, id) : null;
    const g = info.unit && typeof window.esaGerbang === 'function' ? window.esaGerbang() : null;
    const modul = window.esaModulTahap(t, id);
    const lulus = modul.filter((m) => lulusModul(m.code)).length;
    const langkah = [];
    if (g) langkah.push({ nama: 'Gerbang Keselamatan', ket: `${g.lulus} dari ${g.total} modul lulus`, ok: g.ok });
    langkah.push({ nama: 'Teori', ket: `${lulus} dari ${modul.length} modul lulus`, ok: modul.length > 0 && lulus === modul.length });
    if (st && st.lab.length) langkah.push({ nama: 'Praktik', ket: `${st.labSelesai} dari ${st.lab.length} lab wajib selesai`, ok: st.labSelesai === st.lab.length });
    if (st && st.proyek) langkah.push({ nama: 'Proyek akhir', ket: st.proyek.selesai ? 'Selesai' : `${st.proyek.terpenuhi} dari ${st.proyek.kriteria.length} kriteria rubrik`, ok: !!st.proyek.selesai });
    langkah.push({ nama: 'Sertifikat Kelulusan Pelatihan Electra', ket: st && st.sertifikat ? 'Sudah terbit' : 'Terbit otomatis setelah langkah di atas tuntas. Bukti pelatihan, bukan sertifikat kompetensi.', ok: !!(st && st.sertifikat) });
    langkah.push(s.siap === 'C'
      ? { nama: 'Uji kompetensi', ket: 'Belum ada lembaga yang membuka uji untuk peran ini.', luar: true }
      : { nama: 'Daftar uji ke lembaga penguji', ket: 'Kamu mendaftar sendiri. Biasanya diminta portofolio atau bukti kerja, lalu uji tulis, wawancara, dan praktik di depan asesor.', luar: true });
    return `<ol class="sert-alur">${langkah.map((l) => `<li class="${l.ok ? 'is-ok' : ''}${l.luar ? ' is-luar' : ''}"><span class="sert-alur-nama">${esc(l.nama)}</span><span class="sert-alur-ket">${esc(l.ket)}</span></li>`).join('')}</ol>`;
  };

  window.esaSertifikasiHtml = (t, id) => {
    const s = sertPeran(t, id);
    const info = window.esaTahapInfo(t, id);
    if (!s || !info) return '';
    if (s.skema.some((k) => k.sid || k.lsp)) mintaSkema();
    const siap = SIAP[s.siap] || SIAP.C;
    const D = window.ESA_SKEMA;
    return `<section class="sert" data-siap="${esc(s.siap)}" aria-labelledby="sert-judul">
      <header class="sert-head">
        <span class="sert-eyebrow">Sertifikasi${info.jenjang ? ' · ' + esc(JENJANG[info.jenjang] || '') : ''}</span>
        <h3 id="sert-judul">${esc(siap.judul)}</h3>
        <p>${esc(siap.teks)} ${esc(COCOK[s.cocok] || '')}</p>
      </header>
      <h4 class="sert-sub">Dari belajar sampai uji</h4>
      ${htmlAlur(t, id, s)}
      <h4 class="sert-sub">${s.siap === 'C' ? 'Yang kami temukan' : s.skema.length > 1 ? 'Skema yang bisa dituju' : 'Skema yang dituju'}</h4>
      <div class="sert-daftar">${s.skema.map((k, i) => htmlSkema(t, id, k, i)).join('')}</div>
      <p class="sert-catatan">Electra bukan lembaga sertifikasi. Sertifikat yang terbit di sini adalah sertifikat penyelesaian pelatihan Electra, bukan sertifikat kompetensi BNSP atau sertifikat auditor terdaftar. Kaitan unit dengan modul dibuat dari judul unit, belum per kriteria unjuk kerja, jadi pakai sebagai peta belajar, bukan jaminan lulus.${D && D.dicek ? ` Data lembaga dan unit diambil dari laman BNSP pada ${tgl(D.dicek)}; pastikan lagi ke lembaganya sebelum mendaftar.` : ''}</p>
    </section>`;
  };
})();
