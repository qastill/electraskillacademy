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
          id: p.id, jenis: 'peran', jenjang: p.jenjang, proyek: p.proyek, kriteria, lab: p.lab,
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
})();
