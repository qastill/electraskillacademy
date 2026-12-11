#!/usr/bin/env node
/**
 * Electra Skill Academy — pembangun kurikulum jalur S6 (Energy Audit Academy)
 * dari materi sertifikasi energi.
 *
 *   node tools/build-materi-s6.mjs
 *
 * Sumber kebenaran: sertifikasi-energi/ujikom-data.js (unit kompetensi dan
 * bank soal) dan sertifikasi-energi/materi-data.js (pelajaran per unit).
 * Skrip ini menurunkan darinya:
 *   - CURRICULUM.S6 di data/app-data.js (35 modul: 9 Manajer Energi,
 *     17 Auditor Energi, 8 Pengukuran & Verifikasi, 1 Simulasi Ujikom),
 *   - LEVEL_OVERRIDES S6_L3..L6, TRACKS_META.S6, kartu jalur, TRACK_EXTRA.S6,
 *   - data/materi-s6.js (window.MATERI_S6 + perender mind map),
 *   - QUIZ_BANK dan QUIZ_HINTS untuk kode baru (kode lama 3F–6F dibuang),
 *   - YOUTUBE_MAP untuk kode baru; MODULE_MEDIA dan MODULE_THUMBS lama dibuang,
 *   - CURRICULUM_MINI di peta-karir.html.
 * Jalankan ulang setiap kali materi sertifikasi berubah.
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const wr = (f, s) => fs.writeFileSync(path.join(ROOT, f), s);

const ctx = vm.createContext({}); ctx.window = ctx; ctx.globalThis = ctx;
for (const f of ['sertifikasi-energi/ujikom-data.js', 'sertifikasi-energi/materi-data.js']) vm.runInContext(rd(f), ctx, { filename: f });
const U = ctx.UJIKOM, M = ctx.MATERI;
// Bank soal tingkat ujikom (opsional; dibangkitkan tools/build-bank-s6.mjs).
let BANK = {};
try { vm.runInContext(rd('sertifikasi-energi/bank-soal.js'), ctx, { filename: 'bank-soal.js' }); BANK = ctx.BANK_S6 || {}; } catch (e) { BANK = {}; }
const JENIS_KUIS = { hitung: 'calc', kasus: 'case', regulasi: 'pg', prosedur: 'pg' };
const soalBank = (sk, unit) => (((BANK[sk] || {})[unit] || {}).pg || []).map(q => ({ type: JENIS_KUIS[q.t] || 'pg', q: q.q, opts: q.o, a: q.a, explain: q.x }));
const pendalamanBank = (sk, unit) => ((BANK[sk] || {})[unit] || {}).pendalaman || [];
const QUIZ_SIZE = 50, QUIZ_MINUTES = 60;
// Bahan visual per unit (infografis, flow chart, grafik, penjelasan cabang mind
// map): sertifikasi-energi/visual/<skema>.json, kunci = kode unit.
const VIS = {};
for (const k of ['manajer', 'auditor', 'pv', 'ujikom']) { try { VIS[k] = JSON.parse(rd(`sertifikasi-energi/visual/${k}.json`)); } catch (e) { if (e.code !== 'ENOENT') throw e; VIS[k] = {}; } }

const SKEMA = [
  { k: 'manajer', level: 'L3', prefix: '3F', cat: 'Manajer Energi · SKKNI 33/2023' },
  { k: 'auditor', level: 'L4', prefix: '4F', cat: 'Auditor Energi · SKKNI 53/2018' },
  { k: 'pv',      level: 'L5', prefix: '5F', cat: 'Pengukuran & Verifikasi · SKKNI 223/2020' }
];
const unitCode = (s, k) => `${s.kode.split('.').slice(0, 2).join('.')}.${k}.${s.kode.split('.').pop()}`;

// Modul praktik audit energi dari GIZ Energy Audit Guidebook (MOIT/GIZ, Vietnam,
// 2017): satu modul per bab, sumbernya sertifikasi-energi/giz/NN.json (diperiksa
// tools/cek-giz.mjs). Masuk tahap Auditor Energi sesudah 17 unit SKKNI, berkode
// lanjutan 4F.18 dst. Enam soal pertama tiap modul menjadi soal latihan dasar di
// QUIZ_BANK; sisanya ke QUIZ_BANK_S6 seperti bank soal unit SKKNI.
const GIZ_DIR = 'sertifikasi-energi/giz';
const GIZ = fs.existsSync(path.join(ROOT, GIZ_DIR))
  ? fs.readdirSync(path.join(ROOT, GIZ_DIR)).filter(f => /^\d\d\.json$/.test(f)).sort().map(f => JSON.parse(rd(`${GIZ_DIR}/${f}`)))
  : [];
const GIZ_SUMBER = 'Energy Audit Guidebook, MOIT/GIZ Energy Support Programme (Vietnam), Agustus 2017';
const JENIS_GIZ = { konsep: 'pg', hitung: 'calc', kasus: 'case', prosedur: 'pg' };

const modules = [], materi = {}, bank = {}, bankS6 = {}, hints = {}, yt = {};
for (const sk of SKEMA) {
  const s = U.skema[sk.k], L = M[sk.k];
  s.unit.forEach((u, i) => {
    const code = `${sk.prefix}.${String(i + 1).padStart(2, '0')}`;
    const les = L[u.k];
    modules.push({ code, title: u.n, level: sk.level, jp: 4, category: sk.cat, mode: 'T' });
    materi[code] = { skema: sk.k, skemaNama: s.nama, skkni: s.skkni, unitKode: unitCode(s, u.k), unitNama: u.n, elemen: u.e, bukti: u.b,
      tujuan: les.tujuan, konsep: les.konsep, map: les.map, kunci: les.kunci, praktik: les.praktik, salah: les.salah, video: les.video };
    if (VIS[sk.k][u.k]) materi[code].visual = VIS[sk.k][u.k];
    // Soal tingkat ujikom (50/unit) didahulukan; soal latihan lama ikut sebagai cadangan.
    // Soal latihan ringkas ke QUIZ_BANK bersama; soal tingkat ujikom (50/unit) ke
    // data/quiz-bank-s6.js yang hanya dimuat untuk modul jalur S6.
    const soalUjikom = soalBank(sk.k, u.k);
    bank[code] = s.pg.filter(q => q.u === u.k).map(q => ({ type: 'theory', q: q.q, opts: q.o, a: q.a, explain: q.x }));
    if (soalUjikom.length) { bankS6[code] = soalUjikom; materi[code].pendalaman = pendalamanBank(sk.k, u.k); materi[code].jumlahSoal = Math.min(QUIZ_SIZE, soalUjikom.length + bank[code].length); materi[code].menitUjian = QUIZ_MINUTES; }
    // Panduan tugas DIT (FR.IA.04A): data per unit digabung dengan data kelompok
    // pekerjaannya supaya perender tidak perlu memuat berkas lain.
    const G = ctx.DIT && ctx.DIT[sk.k], kp = G && les.dit ? G.kp.find(x => x.k === les.dit.kp) : null;
    if (kp) materi[code].dit = { ...les.dit, form: G.form, nama: G.nama, presentasi: G.presentasi, tanyaMenit: G.tanya,
      kpJudul: kp.judul, kpMenit: kp.menit, kpKeluaran: kp.keluaran,
      kpUnit: kp.unit.map(k => { const j = s.unit.findIndex(x => x.k === k); return { k, n: s.unit[j].n, code: `${sk.prefix}.${String(j + 1).padStart(2, '0')}` }; }) };
    const b = les.map.b;
    hints[code] = `Buka kembali mind map "${les.map.c}": cabang ${b[0].t}, ${b[1].t}, dan ${b[2].t} memuat petunjuknya.`;
    yt[code] = (les.video.find(v => !Object.values(yt).includes(v.id)) || les.video[0]).id;
  });
  if (sk.k === 'auditor') tambahGiz(sk, s.unit.length);
}

function tambahGiz(sk, mulai) {
  for (const D of GIZ) {
    const code = `${sk.prefix}.${String(mulai + D.no).padStart(2, '0')}`;
    modules.push({ code, title: D.judul, level: sk.level, jp: 4, category: 'Praktik Audit Energi · Panduan GIZ 2017', mode: 'T' });
    materi[code] = { skema: 'giz', skemaNama: 'Praktik Audit Energi', skkni: 'Panduan GIZ 2017', unitKode: `${D.bab} · hlm. ${D.halaman}`, unitNama: D.judul,
      elemen: D.elemen, bukti: D.bukti, tujuan: D.tujuan, konsep: D.konsep, map: D.map, kunci: D.kunci, praktik: D.praktik, salah: D.salah, video: D.video,
      visual: D.visual, pendalaman: D.pendalaman.map(({ tanpaHitung, ...b }) => b), sumber: `${GIZ_SUMBER}, ${D.bab}, hlm. ${D.halaman}`,
      jumlahSoal: Math.min(QUIZ_SIZE, D.soal.length), menitUjian: QUIZ_MINUTES };
    const soal = D.soal.map(q => ({ type: JENIS_GIZ[q.t] || 'pg', q: q.q, opts: q.o, a: q.a, explain: q.x }));
    bank[code] = soal.slice(0, 6).map(q => ({ ...q, type: 'theory' }));
    bankS6[code] = soal.slice(6);
    const b = D.map.b;
    hints[code] = `Buka kembali mind map "${D.map.c}": cabang ${b[0].t}, ${b[1].t}, dan ${b[2].t} memuat petunjuknya.`;
    yt[code] = (D.video.find(v => !Object.values(yt).includes(v.id)) || D.video[0]).id;
  }
}

// ---------- Tahap 4: simulasi ujikom ----------
const UJ = '6F.01';
modules.push({ code: UJ, title: 'Alur ujikom BNSP: APL-01, APL-02, metode uji, dan keputusan K/BK', level: 'L6', jp: 3, category: 'Simulasi Ujikom BNSP', mode: 'T' });
materi[UJ] = {
  skema: 'ujikom', skemaNama: 'Simulasi Ujikom BNSP', skkni: 'Pedoman asesmen BNSP', unitKode: 'FR.APL.01 – FR.AK.06', unitNama: 'Alur uji kompetensi',
  elemen: ['Menyiapkan permohonan (APL-01) dan asesmen mandiri (APL-02) dengan bukti', 'Mengikuti asesmen dengan berbagai metode pengumpulan bukti', 'Memahami keputusan K/BK, banding, sertifikat, dan surveilans'],
  bukti: 'Berkas APL-01 dan APL-02 yang terisi, map portofolio per unit, hasil simulasi tes tulis.',
  tujuan: ['Menjelaskan urutan ujikom dari pendaftaran sampai sertifikat', 'Mengisi APL-02 per elemen dengan bukti yang valid, asli, terkini, memadai', 'Mengetahui metode uji (tulis, lisan, observasi, portofolio) dan cara asesor memutuskan K/BK'],
  konsep: U.alur.map(a => `${a.t}. ${a.d}`),
  map: { c: 'Alur ujikom BNSP', b: [
    { t: 'Pendaftaran', l: ['FR.APL.01 permohonan', 'Bukti persyaratan dasar', 'Verifikasi administrasi'] },
    { t: 'Asesmen mandiri', l: ['FR.APL.02 per elemen', 'K atau BK + bukti', 'Dasar rencana asesmen'] },
    { t: 'Pra-asesmen', l: ['Persetujuan FR.AK.01', 'Metode dan jadwal', 'Kerahasiaan dan banding'] },
    { t: 'Pengumpulan bukti', l: ['Tulis PG dan esai', 'Lisan dan wawancara', 'Observasi dan portofolio'] },
    { t: 'Aturan bukti VATM', l: ['Valid', 'Asli', 'Terkini, memadai'] },
    { t: 'Keputusan', l: ['K atau BK per unit', 'Umpan balik, banding', 'Sertifikat 3 tahun, surveilans'] }
  ] },
  kunci: ['Formulir: APL.01 permohonan, APL.02 asesmen mandiri, AK.01 persetujuan, IA.01–11 instrumen asesmen, AK.02 rekaman, AK.03 umpan balik, AK.04 banding', 'VATM: valid, asli (authentic), terkini (current), memadai (sufficient)', 'Keputusan diambil per unit kompetensi; semua unit harus K untuk sertifikat', 'Masa berlaku sertifikat umumnya 3 tahun, dengan surveilans berkala'],
  praktik: ['Isi APL-02 di simulator untuk skema Anda, tulis nama bukti per elemen', 'Susun map portofolio per unit, urut sesuai kode unit', 'Kerjakan simulasi tes tulis sampai ≥ 80% tanpa unit kosong', 'Latih 8 pertanyaan lisan dengan satu kasus nyata beserta angkanya', 'Cek indeks kesiapan; daftar ke LSP ketika ≥ 75%'],
  salah: ['Menulis K pada APL-02 tanpa bukti yang bisa ditunjukkan', 'Menganggap tes tulis satu-satunya penentu; asesor memutuskan dari bukti', 'Mengabaikan unit "ringan" seperti rapat pembukaan sehingga satu unit BK'],
  video: [{ id: 'RBcQ4KFMxVw', t: 'Pelatihan dan Sertifikasi Manajer Energi Pengelola Gedung Pemerintah', ch: 'IREEM' }, { id: 'cxu_Y0_-TlA', t: 'ISO 50001 Certification Process', ch: 'TNV Akademi' }],
  simulator: '/sertifikasi-energi/'
};
bank[UJ] = [
  { type: 'theory', q: 'Formulir yang diisi peserta untuk menilai dirinya sendiri K atau BK per elemen kompetensi sebelum asesmen adalah …', opts: ['FR.APL.01', 'FR.APL.02', 'FR.AK.04', 'FR.IA.05'], a: 1, explain: 'FR.APL.02 adalah asesmen mandiri: peserta menilai tiap kriteria unjuk kerja dan menyebut bukti. FR.APL.01 adalah permohonan sertifikasi, FR.AK.04 formulir banding, FR.IA.05 instrumen tes tulis pilihan ganda.' },
  { type: 'theory', q: 'Aturan bukti VATM dalam asesmen BNSP terdiri dari …', opts: ['Valid, akurat, teratur, murah', 'Valid, asli, terkini, memadai', 'Verifikasi, analisis, tes, monitoring', 'Visual, audio, teks, model'], a: 1, explain: 'Bukti harus valid (berhubungan langsung dengan KUK), asli (hasil kerja peserta), terkini (masih relevan), dan memadai (cukup menutupi seluruh elemen). Keempatnya diperiksa asesor sebelum memutuskan.' },
  { type: 'theory', q: 'Keputusan asesmen kompetensi BNSP dinyatakan sebagai …', opts: ['Nilai angka 0–100', 'Lulus atau gagal secara keseluruhan', 'Kompeten (K) atau Belum Kompeten (BK) untuk tiap unit kompetensi', 'Peringkat A, B, C'], a: 2, explain: 'Asesor memutuskan per unit kompetensi berdasarkan bukti. Sertifikat terbit bila seluruh unit kompetensi skema tersebut dinyatakan K; unit yang BK dapat diulang tanpa mengulang semuanya.' },
  { type: 'theory', q: 'Masa berlaku sertifikat kompetensi BNSP pada umumnya …', opts: ['1 tahun', '3 tahun', '5 tahun', 'Seumur hidup'], a: 1, explain: 'Sertifikat kompetensi BNSP umumnya berlaku 3 tahun, dengan surveilans berkala oleh LSP dan resertifikasi menjelang habis masa berlaku.' },
  { type: 'theory', q: 'Metode uji yang paling tepat untuk membuktikan unit "Menyusun Laporan Audit Energi" adalah …', opts: ['Tes tulis pilihan ganda saja', 'Verifikasi portofolio laporan audit yang disusun peserta, didukung wawancara', 'Tes lisan tentang definisi', 'Observasi memasang alat ukur'], a: 1, explain: 'Bukti paling valid untuk unit penyusunan laporan adalah laporan nyata yang dikerjakan peserta (portofolio), lalu asesor menggali perannya lewat wawancara. Tes tulis hanya bukti pendukung.' },
  { type: 'theory', q: 'Sebelum asesmen dimulai, asesor dan peserta menandatangani persetujuan asesmen dan kerahasiaan pada formulir …', opts: ['FR.AK.01', 'FR.AK.03', 'FR.IA.08', 'FR.APL.01'], a: 0, explain: 'FR.AK.01 memuat persetujuan asesmen: tujuan, metode, kerahasiaan, dan hak banding. FR.AK.03 adalah umpan balik, FR.IA.08 ceklis verifikasi portofolio, FR.APL.01 permohonan.' },
  { type: 'theory', q: 'Jika peserta dinyatakan BK pada satu unit, langkah yang tepat adalah …', opts: ['Mengulang seluruh skema dari awal', 'Meminta umpan balik unit dan elemen mana yang kurang, lalu mengulang bagian itu pada jadwal berikutnya', 'Mengajukan banding tanpa alasan', 'Mendaftar ke LSP lain dengan skema sama'], a: 1, explain: 'Keputusan BK disertai umpan balik (FR.AK.03). Peserta melengkapi bukti atau kompetensi pada unit yang kurang dan mengikuti asesmen ulang untuk unit itu saja. Banding hanya jika proses asesmen dinilai tidak adil.' },
  { type: 'theory', q: 'Persyaratan dasar skema Manajer Energi di LSP Energi mencakup, antara lain …', opts: ['Ijazah S2 dan surat rekomendasi direksi', 'KTP, CV, pas foto, bukti pengalaman di bidang energi sesuai jenjang pendidikan, dan sertifikat pelatihan Manajer Energi', 'Hanya sertifikat pelatihan', 'Hanya surat keterangan kerja'], a: 1, explain: 'Persyaratan dasar: identitas, CV, pas foto, pengalaman 1 tahun sebagai manajer energi atau pengalaman di bidang energi 3–7 tahun sesuai pendidikan (S1 3 tahun, D3 5 tahun, SMA/SMK 7 tahun), dan sertifikat pelatihan Manajer Energi.' }
];
{
  const soalUjikom = soalBank('ujikom', '6F01');
  if (soalUjikom.length) { bankS6[UJ] = soalUjikom; materi[UJ].pendalaman = pendalamanBank('ujikom', '6F01'); materi[UJ].jumlahSoal = Math.min(QUIZ_SIZE, soalUjikom.length + bank[UJ].length); materi[UJ].menitUjian = QUIZ_MINUTES; }
}
if (VIS.ujikom['6F01']) materi[UJ].visual = VIS.ujikom['6F01'];
hints[UJ] = 'Ingat urutan ujikom: permohonan, asesmen mandiri, persetujuan, pengumpulan bukti, keputusan per unit, sertifikat tiga tahun.';
yt[UJ] = materi[UJ].video[0].id;

const isOldS6 = code => /^[3-6]F\.\d\d$/.test(code);

// ---------- data/app-data.js ----------
{
  const lines = rd('data/app-data.js').split('\n');
  const ix = (re) => { const i = lines.findIndex(l => re.test(l)); if (i < 0) throw new Error('baris tidak ditemukan: ' + re); return i; };
  // CURRICULUM
  const iC = ix(/^window\.CURRICULUM = /);
  const cur = JSON.parse(lines[iC].replace(/^window\.CURRICULUM = /, '').replace(/;\s*$/, ''));
  cur.S6 = modules;
  lines[iC] = 'window.CURRICULUM = ' + JSON.stringify(cur) + ';';
  // TRACKS_META
  const iT = ix(/^window\.TRACKS_META = /);
  const tm = JSON.parse(lines[iT].replace(/^window\.TRACKS_META = /, '').replace(/;\s*$/, ''));
  tm.S6.tagline = 'Materi ujikom Manajer Energi, Auditor Energi, dan M&V.';
  tm.S6.desc = 'Persiapan sertifikasi BNSP tiga skema LSP Energi: Manajer Energi (SKKNI 33/2023), Auditor Energi (SKKNI 53/2018), dan Pengukuran & Verifikasi Kinerja Energi (SKKNI 223/2020). Satu modul per unit kompetensi' + (GIZ.length ? `, ditambah ${GIZ.length} modul praktik audit energi per sistem dari panduan audit energi GIZ.` : '.');
  lines[iT] = 'window.TRACKS_META = ' + JSON.stringify(tm) + ';';
  // LEVEL_OVERRIDES S6
  const ov = {
    S6_L3: { name: 'Manajer Energi', subtitle: 'SKKNI 33/2023 · 9 unit kompetensi', desc: 'Sembilan unit kompetensi Manajer Energi yang selaras ISO 50001:2018: konteks organisasi, kepemimpinan, rencana energi (SEU, EnPI, EnB), dukungan, operasi, evaluasi kinerja, audit internal dan tinjauan manajemen, tindakan korektif, serta peningkatan berkelanjutan. Satu modul per unit, lengkap dengan mind map, rumus, dan video.' },
    S6_L4: { name: 'Auditor Energi', subtitle: 'SKKNI 53/2018 · 17 unit kompetensi' + (GIZ.length ? ` + ${GIZ.length} modul praktik` : ''), desc: 'Tujuh belas unit Auditor Energi dari perencanaan audit, rapat pembukaan, pengumpulan data, perencanaan dan pelaksanaan pengukuran gedung, termal-mekanikal, dan kelistrikan, survei lapangan, analisis peluang hemat energi, rapat penutupan, sampai penyusunan laporan audit energi.' + (GIZ.length ? ` Dilanjutkan ${GIZ.length} modul praktik dari Energy Audit Guidebook (MOIT/GIZ, 2017): metodologi dan template laporan, alat ukur, lalu audit per sistem (listrik, pencahayaan, motor, fan, pompa, udara tekan, tata udara, refrigerasi, boiler, tungku) dan keselamatan kerja.` : '') },
    S6_L5: { name: 'Pengukuran & Verifikasi', subtitle: 'SKKNI 223/2020 · 8 unit kompetensi', desc: 'Delapan unit Pengukuran dan Verifikasi Kinerja Energi selaras IPMVP dan ISO 50015: rencana awal M&V, variabel relevan, baseline regresi, dokumentasi rencana, pengumpulan data, verifikasi EPIA dan perhitungan penghematan, kaji ulang, dan pelaporan.' },
    S6_L6: { name: 'Simulasi Ujikom BNSP', subtitle: 'Alur asesmen, APL-02, tes tulis, portofolio', desc: 'Pahami alur ujikom dari APL-01 sampai sertifikat, lalu latihan di simulator: asesmen mandiri, tes tulis berwaktu dengan pembahasan, esai berkunci, pertanyaan lisan, dan ceklis portofolio untuk ketiga skema.' }
  };
  for (const [k, v] of Object.entries(ov)) {
    const i = ix(new RegExp(`^\\s*'${k}': \\{`));
    const q = s => s.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
    lines[i] = `  '${k}': { name: '${q(v.name)}', subtitle: '${q(v.subtitle)}', desc: '${q(v.desc)}' },`;
  }
  // kartu jalur
  const iK = ix(/^\s*\{ id: 'S6', num: '06',/);
  lines[iK] = lines[iK].replace(/desc: '[^']*'/, "desc: 'Persiapan ujikom BNSP: Manajer Energi, Auditor Energi, Pengukuran & Verifikasi (3 skema LSP Energi).'");
  // TRACK_EXTRA
  const iX = ix(/^\s*'S6': \{ photo:/);
  if (!lines[iX].includes('skipCommon')) lines[iX] = lines[iX].replace(/ \},\s*$/, ", skipCommon: true, customStages: true, materi: '/data/materi-s6.js', stageIntro: 'Tiga skema sertifikasi, lalu simulasi ujikom. Pilih tahap untuk melihat unit kompetensinya.' },");
  if (Object.keys(BANK).length) {
    lines[iX] = lines[iX].replace(/, quizSize: \d+, quizMinutes: \d+(, quizBank: '[^']*')?/, '');
    lines[iX] = lines[iX].replace(/ \},\s*$/, `, quizSize: ${QUIZ_SIZE}, quizMinutes: ${QUIZ_MINUTES}, quizBank: '/data/quiz-bank-s6.js' },`);
  }
  wr('data/app-data.js', lines.join('\n'));
}

// ---------- data/quiz-bank-s6.js ----------
wr('data/quiz-bank-s6.js', `// Bank soal tingkat ujikom jalur S6 (50 soal per unit kompetensi).
// DIBANGKITKAN oleh tools/build-materi-s6.mjs dari sertifikasi-energi/bank-soal.js —
// jangan disunting langsung. Dimuat lazy oleh openModul() hanya untuk jalur yang
// menyatakan TRACK_EXTRA[track].quizBank, supaya kuis jalur lain tidak ikut berat.
window.QUIZ_BANK_S6 = ` + JSON.stringify(bankS6) + ';\n');

// ---------- data/materi-s6.js ----------
{
  const renderer = rd('tools/ikon-s6.js') + rd('tools/materi-s6-renderer.js');
  const header = `// Materi per unit kompetensi jalur S6 (Energy Audit Academy).\n// DIBANGKITKAN oleh tools/build-materi-s6.mjs dari sertifikasi-energi/*.js —\n// jangan disunting langsung; ubah sumbernya lalu jalankan ulang skripnya.\n// Dimuat lazy oleh openModul() hanya untuk jalur yang punya TRACK_EXTRA.materi.\n`;
  wr('data/materi-s6.js', header + 'window.MATERI_S6 = ' + JSON.stringify(materi) + ';\n' + renderer);
}

// ---------- quiz-bank.js ----------
{
  const src = rd('data/quiz-bank.js');
  const head = src.slice(0, src.indexOf('window.QUIZ_BANK = '));
  const c2 = vm.createContext({}); c2.window = c2; vm.runInContext(src, c2);
  const qb = c2.QUIZ_BANK;
  for (const k of Object.keys(qb)) if (isOldS6(k)) delete qb[k];
  Object.assign(qb, bank);
  wr('data/quiz-bank.js', head + 'window.QUIZ_BANK = ' + JSON.stringify(qb, null, 1) + ';\n');
}
// ---------- quiz-hints.js ----------
{
  let lines = rd('data/quiz-hints.js').split('\n').filter(l => !/^\s*'[3-6]F\.\d\d':/.test(l) && !l.includes('dibangkitkan tools/build-materi-s6'));
  const end = lines.lastIndexOf('};');
  if (!/,\s*$/.test(lines[end - 1])) lines[end - 1] += ',';
  const q = s => s.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  const add = Object.entries(hints).map(([k, v]) => `  '${k}': '${q(v)}',`);
  lines.splice(end, 0, '  // ===== S6 · Energy Audit Academy (dibangkitkan tools/build-materi-s6.mjs) =====', ...add);
  wr('data/quiz-hints.js', lines.join('\n'));
}
// ---------- youtube-map.js ----------
{
  let lines = rd('data/youtube-map.js').split('\n').filter(l => !/^\s*'[3-6]F\.\d\d':/.test(l) && !l.includes('video rujukan per unit (dibangkitkan)'));
  const i = lines.findIndex(l => /^\s*'6K\.15':/.test(l));
  const add = Object.entries(yt).map(([k, v]) => `  '${k}': '${v}',`);
  lines.splice(i + 1, 0, '  // ===== S6 · Energy Audit Academy: video rujukan per unit (dibangkitkan) =====', ...add);
  wr('data/youtube-map.js', lines.join('\n'));
}
// ---------- module-media.js & module-thumbs.js: buang kode lama ----------
// Sampul seragam S6 (tools/build-sampul-s6.mjs -> img/modul/<KODE>.webp) dipasang
// ulang di module-thumbs.js supaya kartu dan pemutar memakai sampul yang sama.
for (const f of ['data/module-media.js', 'data/module-thumbs.js']) {
  const lines = rd(f).split('\n');
  const kept = lines.filter(l => !/^\s*'[3-6]F\.\d\d':/.test(l) && !l.includes('sampul seragam S6 (dibangkitkan)'));
  if (f === 'data/module-thumbs.js') {
    const ada = modules.map(m => m.code).filter(k => fs.existsSync(path.join(ROOT, 'img/modul', k + '.webp')));
    const end = kept.lastIndexOf('};');
    if (ada.length) kept.splice(end, 0, '  // ===== S6 · Energy Audit Academy: sampul seragam S6 (dibangkitkan) =====', ...ada.map(k => `  '${k}': '/img/modul/${k}.webp',`));
  }
  wr(f, kept.join('\n'));
}
// ---------- peta-karir.html CURRICULUM_MINI ----------
{
  const src = rd('peta-karir.html');
  const m = src.match(/const CURRICULUM_MINI = (\[.*?\]);/s);
  if (!m) throw new Error('CURRICULUM_MINI tidak ditemukan');
  const arr = JSON.parse(m[1]);
  const first = arr.findIndex(x => x.track === 'S6');
  const rest = arr.filter(x => x.track !== 'S6');
  const mine = modules.map(x => ({ code: x.code, title: x.title, track: 'S6', level: 'S6' }));
  const at = first < 0 ? rest.length : Math.min(first, rest.length);
  rest.splice(at, 0, ...mine);
  wr('peta-karir.html', src.replace(m[0], 'const CURRICULUM_MINI = ' + JSON.stringify(rest) + ';'));
}

console.log(`S6: ${modules.length} modul, ${Object.values(bank).reduce((n, a) => n + a.length, 0)} soal, ${Object.keys(yt).length} video utama.`);
