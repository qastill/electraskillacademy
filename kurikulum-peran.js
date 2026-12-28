/* Kurikulum berbasis peran kerja.
 *
 * Dulu setiap Academy memakai enam tingkatan senioritas (L1 Esensial sampai
 * L6 Consultant). Sumbu itu tidak menjawab pertanyaan peserta: "sesudah ini
 * saya bisa mengerjakan apa?". Sekarang semua belajar ada di dalam peran:
 *
 *   Peran = Teori (modul per unit kerja; penentu sertifikat) + Praktik (lab) + Proyek akhir
 *
 * Tidak ada tahap bersama di depan atau di belakang peran. Di dalam Teori
 * tiap peran ada dua bagian opsional yang tidak dihitung untuk sertifikat:
 *   - Bekal dasar : modul dasar yang relevan dengan bidang itu;
 *   - Lanjut      : pendalaman bidang dan kit profesi sesuai jenjang peran.
 *
 * Berkas ini TIDAK menulis ulang materi. Ia menyusun ulang modul yang sudah
 * ada di CURRICULUM (data/app-data.js) memakai peta di data/kurikulum-peran.js:
 *   - modul inti tiap unit kerja diberi `level` = id peran (P1, P2, …);
 *   - bekal dasar bidang diberi level B0, pendalaman D1, kit profesi K1.
 *     Ketiganya bukan tahap: hanya tampil sebagai bagian opsional di dalam
 *     Teori sebuah peran;
 *   - modul Academy lain atau fondasi lama yang dipakai disalin dengan kode
 *     yang sama, jadi progres, kuis, dan videonya tetap satu.
 * Kode modul tidak berubah, sehingga progres lama peserta tetap terhitung.
 * Tingkat lama tiap modul disimpan di `levelAsli`.
 *
 * Selama ESA_KURIKULUM.tampilOpsional bernilai false, kedua bagian opsional itu
 * disembunyikan (lihat 1b) dan peserta hanya melihat modul unit kerja.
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
  // Salinan modul untuk `level` di jalur `t`. Di jalur asalnya modul itu
  // dipindah (bukan disalin), supaya katalog tetap mencatatnya sekali.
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

  // "Kamu belajar membaca gambar…, menghitung beban…, dan 4 unit kerja lain."
  const kecil = (x) => (/^[A-Z][a-z]/.test(x) ? x.charAt(0).toLowerCase() + x.slice(1) : x);
  const ringkasUnit = (k) => {
    if (!k.length) return '';
    const awal = k.slice(0, 2).map(kecil);
    return `Kamu belajar ${awal.join(', ')}${k.length > 2 ? `, dan ${k.length - 2} unit kerja lain` : ''}.`;
  };

  // Pendalaman dibagi ke peran menurut tingkat lama modulnya: L3 ke peran
  // Pelaksana, L4 ke Engineer, L5 dan L6 ke Ahli. Bila sebuah Academy tidak
  // punya jenjang itu, modulnya ikut jenjang terdekat yang ada.
  const JENJANG_LAMA = { L3: 'P', L4: 'E', L5: 'A', L6: 'A' };
  const URUT = { P: 0, E: 1, A: 2 };
  const jenjangTerdekat = (j, ada) => {
    if (ada.includes(j)) return j;
    return ada.slice().sort((a, b) => Math.abs(URUT[a] - URUT[j]) - Math.abs(URUT[b] - URUT[j]) || URUT[a] - URUT[b])[0];
  };
  const unik = (a) => [...new Set(a)];

  const KIT = K.kit || {};
  const TAHAP = {};

  for (const t of Object.keys(K.academy)) {
    const A = K.academy[t];
    const milikAsli = CURRICULUM[t];
    if (!milikAsli || !milikAsli.length) continue;
    milikAsli.forEach((m) => { if (!m.levelAsli) m.levelAsli = m.level; });

    const pendek = ((window.ACADEMY_NAMES && window.ACADEMY_NAMES[t]) || t).replace(' Academy', '');
    const lama = (id) => LEVEL_OVERRIDES[`${t}_${id}`] || {};
    const dasarPeran = {}, lanjutPeran = {};

    if (!A.asli) {
      const punya = new Set(milikAsli.map((m) => m.code));
      const pinjaman = [];
      // 1) Modul unit kerja → peran.
      const peta = new Map();
      A.peran.forEach((p) => p.unit.forEach((u, i) => u.modul.forEach((c) => {
        // Unit kerja boleh memakai modul fondasi lama (mis. PHB untuk teknisi
        // instalasi); modul itu disalin ke peran ini dengan kode yang sama.
        // Modul pinjaman boleh dipakai beberapa peran: tiap peran satu salinan.
        if (!punya.has(c) && !pinjaman.some((m) => m.code === c && m.level === p.id)) { const x = salin(c, p.id, i, t); if (x) pinjaman.push(x); }
        if (!peta.has(c)) peta.set(c, { level: p.id, unit: i });
      })));
      // 2) Bekal dasar bidang (opsional). Yang sudah jadi modul unit tidak diulang.
      const dasar = unik(A.dasar || []).filter((c) => !peta.has(c) && asal.has(c));
      const setDasar = new Set(dasar);
      // 3) Kit profesi per jenjang peran (opsional).
      const kitPeran = (p) => unik([...(KIT[p.jenjang] || []), ...((A.rumpun === 'L' && KIT.listrik && KIT.listrik[p.jenjang]) || [])])
        .filter((c) => !peta.has(c) && !setDasar.has(c) && asal.has(c));
      const setKit = new Set(A.peran.flatMap(kitPeran));

      milikAsli.forEach((m) => {
        const x = peta.get(m.code);
        if (x) { m.level = x.level; m.unit = x.unit; return; }
        delete m.unit;
        m.level = setDasar.has(m.code) ? 'B0' : setKit.has(m.code) ? 'K1' : 'D1';
      });
      const salinan = (kode, level) => kode.filter((c) => !punya.has(c)).map((c) => salin(c, level, undefined, t)).filter(Boolean);
      const luarDasar = salinan(dasar, 'B0'), luarKit = salinan([...setKit], 'K1');

      // Modul peran diurutkan menurut unit kerjanya (dasar dulu), supaya
      // "Mulai modul 1" membuka unit 1, bukan urutan kode lama.
      const urutan = new Map();
      A.peran.forEach((p, pi) => p.unit.forEach((u, ui) => u.modul.forEach((c, ci) => { const k = `${p.id}|${c}`; if (!urutan.has(k)) urutan.set(k, pi * 1e4 + ui * 100 + ci); })));
      const inti = [...pinjaman, ...milikAsli.filter((m) => peta.has(m.code))]
        .map((m, i) => [m, i]).sort((a, b) => (urutan.get(`${a[0].level}|${a[0].code}`) - urutan.get(`${b[0].level}|${b[0].code}`)) || (a[1] - b[1])).map((x) => x[0]);
      const urutDasar = (m) => dasar.indexOf(m.code);
      const semuaDasar = [...luarDasar, ...milikAsli.filter((m) => m.level === 'B0')].sort((a, b) => urutDasar(a) - urutDasar(b));
      const dalam = milikAsli.filter((m) => m.level === 'D1');
      CURRICULUM[t] = [...inti, ...semuaDasar, ...dalam, ...luarKit, ...milikAsli.filter((m) => m.level === 'K1')];

      const ada = unik(A.peran.map((p) => p.jenjang));
      A.peran.forEach((p) => {
        dasarPeran[p.id] = dasar;
        const pendalaman = dalam.filter((m) => jenjangTerdekat(JENJANG_LAMA[m.levelAsli] || 'A', ada) === p.jenjang).map((m) => m.code);
        lanjutPeran[p.id] = [
          { id: 'D1', nama: `${K.pendalaman.nama} ${pendek}`, untuk: K.pendalaman.untuk, modul: pendalaman },
          { id: 'K1', nama: KIT.nama, untuk: KIT.untuk, modul: kitPeran(p) }
        ].filter((g) => g.modul.length);
      });
    }

    const daftar = [
      ...A.peran.map((p) => {
        const namaUnit = (p.unit || []).map((u) => u.nama);
        const kriteria = p.kriteria || (p.unit || []).filter((u) => !u.diLuarRubrik).map((u) => u.nama);
        return Object.assign({}, lama(p.id), {
          id: p.id, jenis: 'peran', jenjang: p.jenjang, proyek: p.proyek, kriteria, lab: p.lab,
          name: (A.asli && lama(p.id).name) || p.nama,
          subtitle: (A.asli && lama(p.id).subtitle) || `${JENJANG[p.jenjang]} · ${namaUnit.length || kriteria.length} unit kerja`,
          untuk: (A.asli && lama(p.id).untuk) || p.untuk || ringkasUnit(namaUnit.length ? namaUnit : kriteria),
          unit: A.asli ? null : p.unit,
          dasar: dasarPeran[p.id] || [], lanjut: lanjutPeran[p.id] || []
        });
      }),
      // Bukan tahap: hanya wadah modul opsional yang tampil di dalam peran.
      { id: 'B0', jenis: 'opsional', name: `${K.dasar.nama} ${pendek}`, subtitle: 'Opsional', untuk: K.dasar.untuk },
      { id: 'D1', jenis: 'opsional', name: `${K.pendalaman.nama} ${pendek}`, subtitle: 'Opsional', untuk: K.pendalaman.untuk },
      { id: 'K1', jenis: 'opsional', name: KIT.nama, subtitle: 'Opsional', untuk: KIT.untuk }
    ].filter((s) => s.jenis === 'peran' || CURRICULUM[t].some((m) => m.level === s.id));

    daftar.forEach((s) => { LEVEL_OVERRIDES[`${t}_${s.id}`] = Object.assign({}, lama(s.id), { name: s.name, subtitle: s.subtitle, untuk: s.untuk }); });
    TRACK_EXTRA[t] = Object.assign({}, TRACK_EXTRA[t], { customStages: true, skipCommon: true, peran: true, rumpun: A.rumpun });
    TAHAP[t] = daftar;
  }

  // ---------------------------------------------------------------
  // 1b. Modul opsional disembunyikan (ESA_KURIKULUM.tampilOpsional: false)
  // ---------------------------------------------------------------
  // CURRICULUM hanya menyisakan modul unit kerja, jadi katalog, pencarian,
  // jadwal, dan hitungan modul otomatis sama dengan kurikulum per peran.
  // Susunan lengkapnya disimpan untuk yang tetap memerlukannya: transkrip dan
  // sertifikat lama, kuis, serta status gratis modul fondasi.
  const LENGKAP = {};
  for (const k of Object.keys(CURRICULUM)) LENGKAP[k] = CURRICULUM[k].slice();
  const tampilOpsional = K.tampilOpsional !== false;
  if (!tampilOpsional) {
    for (const t of Object.keys(TAHAP)) {
      TAHAP[t].filter((s) => s.jenis === 'opsional').forEach((s) => { delete LEVEL_OVERRIDES[`${t}_${s.id}`]; });
      TAHAP[t] = TAHAP[t].filter((s) => s.jenis === 'peran');
      TAHAP[t].forEach((s) => { s.dasar = []; s.lanjut = []; });
      const peran = new Set(TAHAP[t].map((s) => s.id));
      CURRICULUM[t] = CURRICULUM[t].filter((m) => peran.has(m.level));
    }
    // Fondasi lama: yang dipakai unit kerja sudah tampil di dalam perannya.
    CURRICULUM.L1 = [];
    CURRICULUM.L2 = [];
  }
  window.esaTampilOpsional = () => tampilOpsional;
  // Susunan lengkap satu jalur, termasuk modul yang disembunyikan.
  window.esaModulLengkap = (k) => LENGKAP[k] || [];
  // Jalur asal dan data modul menurut kodenya, tersembunyi atau tidak.
  window.esaAsalModul = (code) => (asal.has(code) ? asal.get(code).jalur : null);
  window.esaModulKode = (code) => (asal.has(code) ? asal.get(code).m : null);
  // Tempat modul itu tampil sekarang: jalur asalnya dulu, lalu peran lain
  // yang meminjamnya. null bila modulnya sedang disembunyikan.
  window.esaTempatModul = (code) => {
    const a = window.esaAsalModul(code);
    if (!a) return null;
    for (const t of [a, ...Object.keys(CURRICULUM).filter((k) => k !== a)]) {
      const m = (CURRICULUM[t] || []).find((x) => x.code === code);
      if (m) return { track: t, level: t === 'L1' || t === 'L2' ? t : m.level };
    }
    return null;
  };

  // ---------------------------------------------------------------
  // 2. Pembaca struktur
  // ---------------------------------------------------------------
  window.ESA_JENJANG = JENJANG;
  window.esaTahapJalur = (t) => TAHAP[t] || null;
  window.esaTahapInfo = (t, id) => (TAHAP[t] || []).find((s) => s.id === id) || null;
  window.esaPeranJalur = (t) => (TAHAP[t] || []).filter((s) => s.jenis === 'peran');
  window.esaModulTahap = (t, id) => (CURRICULUM[t] || []).filter((m) => m.level === id);

  // Kelompok untuk saringan katalog modul. Fondasi lama (L1/L2) dan bekal
  // dasar jadi satu kelompok; peran dikelompokkan per jenjang.
  window.ESA_KELOMPOK_TAHAP = [
    { id: 'fondasi', name: 'Dasar' },
    { id: 'P', name: 'Peran Pelaksana' },
    { id: 'E', name: 'Peran Engineer' },
    { id: 'A', name: 'Peran Ahli' },
    { id: 'dalam', name: 'Pendalaman' },
    { id: 'kit', name: 'Kit Profesi' }
  ];
  window.esaKelompokTahap = (t, id) => {
    if (/^(L1|L2|B0)$/.test(String(id || '')) || t === 'L1' || t === 'L2') return 'fondasi';
    if (id === 'K1') return 'kit';
    const s = window.esaTahapInfo(t, id);
    if (s && s.jenis === 'peran') return s.jenjang || 'E';
    return 'dalam';
  };

  // ---------------------------------------------------------------
  // 3. Daftar modul per unit kerja, dengan bagian opsional di dalam peran
  // ---------------------------------------------------------------
  // modules: modul peran itu; kartuModul: perakit kartu milik renderLevels().
  // Urutannya: bekal dasar (opsional, tertutup), unit kerja (wajib), lalu
  // lanjutan opsional yang terbuka sendiri begitu semua unit kerja lulus.
  window.esaGridUnitPeran = (t, tahap, modules, kartuModul) => {
    if (!tahap || !tahap.unit) return '';
    const lulus = (m) => typeof window.esaIsModulePassed === 'function' && window.esaIsModulePassed(m.code);
    const cari = (c) => (CURRICULUM[t] || []).find((m) => m.code === c);
    const opsional = (o) => {
      const isi = o.modul.map(cari).filter(Boolean);
      if (!isi.length) return '';
      const sudah = isi.filter(lulus).length;
      return `<details class="esa-ops" data-ops="${esc(o.id)}"${o.buka ? ' open' : ''}>
        <summary>
          <span class="esa-ops-tanda">Opsional</span>
          <span class="esa-ops-teks"><b>${esc(o.nama)}</b><small>${esc(o.ket)}</small></span>
          <span class="esa-ops-hitung">${isi.length} modul${sudah ? ` · ${sudah} lulus` : ''}</span>
        </summary>
        <div class="crs-grid esa-modgrid">${kartuModul(isi)}</div>
      </details>`;
    };
    const terpakai = new Set();
    const bagian = tahap.unit.map((u, i) => {
      const isi = u.modul.map((c) => modules.find((m) => m.code === c)).filter(Boolean);
      isi.forEach((m) => terpakai.add(m.code));
      const sudah = isi.filter(lulus).length;
      return `<section class="esa-kp esa-unit" data-unit="${i + 1}">
        <div class="esa-kp-head">
          <span class="esa-kp-no">${i + 1}</span>
          <div class="esa-kp-teks"><small>Unit kerja ${i + 1}</small><h4>${esc(u.nama)}</h4></div>
          <span class="esa-kp-lulus">${isi.length ? `${sudah}/${isi.length} lulus` : 'Sedang ditulis'}</span>
        </div>
        ${isi.length ? `<div class="crs-grid esa-modgrid">${kartuModul(isi)}</div>`
          : '<p class="esa-unit-kosong">Materi unit ini sedang ditulis. Unit lain di peran ini sudah bisa dipelajari.</p>'}
      </section>`;
    }).join('');
    const sisa = modules.filter((m) => !terpakai.has(m.code));
    const tuntas = modules.length > 0 && modules.every(lulus);
    const dasar = opsional({ id: 'dasar', nama: 'Bekal dasar', ket: 'Belum punya dasarnya? Mulai dari sini. Tidak dihitung untuk sertifikat.', modul: tahap.dasar || [] });
    const lanjut = (tahap.lanjut || []).map((g) => opsional({
      id: g.id === 'K1' ? 'kit' : 'pendalaman', nama: g.nama,
      ket: g.id === 'K1' ? 'Keterampilan pendukung untuk jenjang peran ini.' : 'Langkah berikutnya sesudah unit kerja tuntas.',
      modul: g.modul, buka: tuntas && g.id !== 'K1'
    })).join('');
    return dasar + bagian + (sisa.length ? `<div class="crs-grid esa-modgrid">${kartuModul(sisa)}</div>` : '')
      + (lanjut ? `<div class="esa-ops-kepala"><span>Sesudah unit kerja</span><h4>Lanjut, kalau kamu mau</h4></div>${lanjut}` : '');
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

  // Di layar cukup kemampuannya; awalan "Menunjukkan kamu bisa:" ada di judul daftar.
  const tampil = (k) => { const x = String(k).replace(/^Menunjukkan kamu bisa: /, ''); return x.charAt(0).toUpperCase() + x.slice(1); };
  const info = (o) => (window.esaInfo ? window.esaInfo(o) : `<details><summary>${o.label}</summary>${o.isi}</details>`);
  window.esaProyekHtml = (t, id) => {
    const s = window.esaTahapInfo(t, id);
    const st = window.esaProyekStatus(t, id);
    if (!s || !st.ada) return '';
    const a = `'${t}','${id}'`;
    return `<section class="proyek" aria-labelledby="proyek-judul">
      <header class="proyek-head">
        <span class="proyek-eyebrow">Proyek akhir · ${esc(JENJANG[s.jenjang] || '')}</span>
        <h3 id="proyek-judul">${esc(s.proyek)}</h3>
        ${info({ label: 'Cara mengerjakan', kelas: 'esa-info-terang', isi: `<p>Buat sebagai dokumen kerja yang bisa kamu tunjukkan ke atasan, klien, atau asesor. Pakai lab di bagian Praktik dan lembar kerja di tiap modul.</p><p>Sesudah jadi, periksa sendiri dengan daftar ini. Centang hanya yang benar-benar terpenuhi.</p><p>Penilaian mandiri: tidak ada berkas yang diunggah dan tidak ada penilai yang memeriksa. Proyek ini pengayaan, bukan syarat sertifikat. Kalau dinyatakan selesai, ia ikut dicatat di transkrip sertifikat penyelesaian pelatihan Electra, bukan sertifikat kompetensi BNSP.</p>` })}
      </header>
      <ol class="proyek-rubrik">
        ${st.kriteria.map((k, i) => `<li><label><input type="checkbox" id="proyek-k${i}"${st.centang[i] ? ' checked' : ''}${st.selesai ? ' disabled' : ''} onchange="esaProyekCentang(${a},${i},this.checked)"><span>${esc(tampil(k))}</span></label></li>`).join('')}
      </ol>
      <div class="proyek-aksi">
        <span class="proyek-hitung">${st.terpenuhi}/${st.kriteria.length} terpenuhi</span>
        ${st.selesai
          ? `<span class="proyek-selesai">✓ Proyek dinyatakan selesai</span><button type="button" class="proyek-ubah" onclick="esaProyekBatal(${a})">Ubah penilaian</button>`
          : `<button type="button" class="proyek-tombol"${st.penuh ? '' : ' disabled'} onclick="esaProyekSelesai(${a})">Nyatakan proyek selesai</button>`}
      </div>
    </section>`;
  };
})();
