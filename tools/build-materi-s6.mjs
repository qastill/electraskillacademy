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
 *   - CURRICULUM.S6 di data/app-data.js (32 unit kompetensi: 9 Manajer Energi,
 *     15 Auditor Energi, 8 Pengukuran & Verifikasi, ditambah 17 modul versi GIZ),
 *   - LEVEL_OVERRIDES S6_L3..L5, TRACKS_META.S6, kartu jalur, TRACK_EXTRA.S6,
 *   - data/materi-s6.js (window.MATERI_S6 + perender mind map),
 *   - QUIZ_BANK dan QUIZ_HINTS untuk kode baru (kode lama 3F–6F dibuang),
 *   - YOUTUBE_MAP untuk kode baru; MODULE_MEDIA dan MODULE_THUMBS lama dibuang,
 *   - CURRICULUM_MINI di peta-karir.html.
 * Jalankan ulang setiap kali materi sertifikasi berubah.
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { pencocok } from './bab-materi.mjs';
import { bangunAcuan } from './acuan-s6.mjs';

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

// Acuan resmi elemen dan KUK per unit (disalin dari lampiran SKKNI di JDIH
// Kemnaker): sertifikasi-energi/skkni/<skema>.json. Bila ada, elemen kompetensi
// yang ditampilkan diambil dari sini supaya sama persis dengan naskah resmi.
const SKKNI = {};
for (const k of ['manajer', 'auditor', 'pv']) { try { SKKNI[k] = JSON.parse(rd(`sertifikasi-energi/skkni/${k}.json`)); } catch (e) { if (e.code !== 'ENOENT') throw e; } }
const resmi = (sk, kode) => ((SKKNI[sk] || {}).unit || []).find(u => u.kode === kode);

const SKEMA = [
  { k: 'manajer', level: 'L3', prefix: '3F', cat: 'Manajer Energi · SKKNI 33/2023' },
  { k: 'auditor', level: 'L4', prefix: '4F', cat: 'Auditor Energi · SKKNI 53/2018' },
  { k: 'pv',      level: 'L5', prefix: '5F', cat: 'Pengukuran & Verifikasi · SKKNI 223/2020' }
];
const unitCode = (s, k) => `${s.kode.split('.').slice(0, 2).join('.')}.${k}.${s.kode.split('.').pop()}`;

// Modul praktik audit energi dari GIZ Energy Audit Guidebook (MOIT/GIZ, Vietnam,
// 2017): satu modul per bab, sumbernya sertifikasi-energi/giz/NN.json (diperiksa
// tools/cek-giz.mjs). Tampil di bawah 15 unit Auditor Energi sebagai "Versi GIZ".
// Kodenya tetap 4F.18–4F.34 (GIZ_MULAI) walau unit SKKNI kini 15, supaya progres
// belajar dan kuis yang tersimpan per kode tidak tertukar dengan unit lain. Enam soal pertama tiap modul menjadi soal latihan dasar di
// QUIZ_BANK; sisanya ke QUIZ_BANK_S6 seperti bank soal unit SKKNI.
const GIZ_DIR = 'sertifikasi-energi/giz';
const GIZ = fs.existsSync(path.join(ROOT, GIZ_DIR))
  ? fs.readdirSync(path.join(ROOT, GIZ_DIR)).filter(f => /^\d\d\.json$/.test(f)).sort().map(f => JSON.parse(rd(`${GIZ_DIR}/${f}`)))
  : [];
const GIZ_SUMBER = 'Energy Audit Guidebook, MOIT/GIZ Energy Support Programme (Vietnam), Agustus 2017';
const GIZ_MULAI = 17;
const JENIS_GIZ = { konsep: 'pg', hitung: 'calc', kasus: 'case', prosedur: 'pg' };

const modules = [], materi = {}, bank = {}, bankS6 = {}, hints = {}, yt = {};
for (const sk of SKEMA) {
  const s = U.skema[sk.k], L = M[sk.k];
  s.unit.forEach((u, i) => {
    const code = `${sk.prefix}.${String(i + 1).padStart(2, '0')}`;
    const les = L[u.k];
    const kodeUnit = unitCode(s, u.k), R = resmi(sk.k, kodeUnit);
    // urut = nomor unit seperti kolom NO di sertifikat BNSP; kodeUnit = acuan modul.
    modules.push({ code, title: u.n, level: sk.level, jp: 4, category: sk.cat, mode: 'T', urut: i + 1, dari: s.unit.length, kodeUnit });
    materi[code] = { skema: sk.k, skemaNama: s.nama, skkni: s.skkni, unitKode: kodeUnit, urut: i + 1, dari: s.unit.length, unitNama: u.n,
      elemen: R ? R.elemen.map(e => e.nama) : u.e, bukti: u.b,
      tujuan: les.tujuan, konsep: les.konsep, map: les.map, kunci: les.kunci, praktik: les.praktik, salah: les.salah, video: les.video };
    if (R) materi[code].kuk = R.elemen.map(e => ({ nama: e.nama, kuk: e.kuk.map(k => k.no + ' ' + k.t) }));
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
  if (sk.k === 'auditor') tambahGiz(sk, GIZ_MULAI);
}

function tambahGiz(sk, mulai) {
  for (const D of GIZ) {
    const code = `${sk.prefix}.${String(mulai + D.no).padStart(2, '0')}`;
    modules.push({ code, title: D.judul, level: sk.level, jp: 4, category: 'Praktik Audit Energi · Panduan GIZ 2017', mode: 'T', urut: D.no, dari: GIZ.length, giz: true });
    materi[code] = { skema: 'giz', skemaNama: 'Praktik Audit Energi · Versi GIZ', skkni: 'Panduan GIZ 2017', unitKode: `${D.bab} · hlm. ${D.halaman}`, urut: D.no, dari: GIZ.length, giz: true, unitNama: D.judul,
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

// ---------- Jalur S24 · ISO & Sistem Manajemen Terintegrasi ----------
// Katalog pelatihan ISO (bukan skema BNSP). Rencana dan urutan modul di
// sertifikasi-energi/iso/paket.json; isi tiap modul di iso/<kode>.json (bentuk
// sama dengan modul GIZ, diperiksa tools/cek-iso.mjs). Materinya ditulis ke
// data/materi-iso.js dan bank soalnya ke data/quiz-bank-iso.js supaya peserta
// S6 tidak ikut mengunduh materi ISO, dan sebaliknya.
const ISO_DIR = 'sertifikasi-energi/iso';
const PAKET = JSON.parse(rd(`${ISO_DIR}/paket.json`));
const modIso = [], materiIso = {}, bankIso = {};
{
  const tahap = Object.fromEntries(PAKET.tahap.map(t => [t.level, t]));
  for (const [lv, pre] of Object.entries(PAKET.jalur.prefix)) {
    const daftar = PAKET.modul.filter(m => m.kode.startsWith(pre + '.'));
    daftar.forEach((R, i) => {
      const f = `${ISO_DIR}/${R.kode}.json`;
      if (!fs.existsSync(path.join(ROOT, f))) { console.warn(`S24: ${f} belum ada, modul dilewati`); return; }
      const D = JSON.parse(rd(f)), code = R.kode, T = tahap[lv];
      if (D.kode !== code || D.judul !== R.judul) throw new Error(`${f}: kode/judul tidak sama dengan paket.json (jalankan node tools/cek-iso.mjs)`);
      const kel = ((PAKET.kelompok || {})[lv] || []).find(k => k.kode.includes(code));
      modIso.push({ code, title: D.judul, level: lv, jp: 4, category: `${T.nama} · ${D.standar}`, mode: 'T', urut: i + 1, dari: daftar.length, iso: true, standar: D.standar });
      materiIso[code] = { skema: 'iso', skemaNama: kel ? `${T.nama} · ${kel.judul}` : T.nama, skkni: D.standar, unitKode: D.standar, urut: i + 1, dari: daftar.length, iso: true, unitNama: D.judul,
        kicker: `${T.nama} · Modul ${i + 1} dari ${daftar.length} · ${D.standar}`,
        elemen: D.elemen, bukti: D.bukti, tujuan: D.tujuan, konsep: D.konsep, map: D.map, kunci: D.kunci, praktik: D.praktik, salah: D.salah, video: D.video,
        visual: D.visual, pendalaman: D.pendalaman.map(({ tanpaHitung, ...b }) => b), sumber: `${D.standar}, ${D.klausul}`,
        catatanSumber: 'Isi standar dijelaskan ulang dengan kata-kata sendiri untuk peserta di Indonesia, bukan salinan naskah standar. Sertifikat jalur ini adalah sertifikat penyelesaian pelatihan.',
        jumlahSoal: Math.min(QUIZ_SIZE, D.soal.length), menitUjian: 45 };
      const soal = D.soal.map(q => ({ type: JENIS_GIZ[q.t] || 'pg', q: q.q, opts: q.o, a: q.a, explain: q.x }));
      bank[code] = soal.slice(0, 6).map(q => ({ ...q, type: 'theory' }));
      bankIso[code] = soal.slice(6);
      const b = D.map.b;
      hints[code] = `Buka kembali mind map "${D.map.c}": cabang ${b[0].t}, ${b[1].t}, dan ${b[2].t} memuat petunjuknya.`;
      yt[code] = (D.video.find(v => !Object.values(yt).includes(v.id)) || D.video[0]).id;
    });
  }
}

// Lapisan "ajar": alur belajar tetap 8 bab (tujuan → kata & singkatan → teori →
// inti → peta konsep → contoh kasus → langkah → rangkuman) yang ditulis ulang
// dengan bahasa sederhana. Sumber: sertifikasi-energi/ajar/<kode>.json, diperiksa
// tools/cek-ajar.mjs. Modul tanpa berkas ajar tetap tampil dengan susunan lama.
for (const [code, L] of Object.entries({ ...materi, ...materiIso })) {
  try { L.ajar = JSON.parse(rd(`sertifikasi-energi/ajar/${code}.json`)); }
  catch (e) { if (e.code !== 'ENOENT') throw new Error(`ajar/${code}.json: ${e.message}`); }
}

// Setiap soal kuis S6 diberi `bab`: bagian rute belajar yang paling membahasnya
// (inti-N, teori, atau langkah). Petunjuk soal memakainya untuk menautkan
// langsung ke bab itu (lihat tools/bab-materi.mjs).
for (const [code, L] of Object.entries({ ...materi, ...materiIso })) {
  const cocok = pencocok(L);
  for (const q of [].concat(bankS6[code] || [], bankIso[code] || [], bank[code] || [])) { const r = cocok(q); if (r) q.bab = r.id; }
}

// Tahap 4 "Simulasi Ujikom BNSP" (6F.01) dihapus atas permintaan pemilik: Academy
// kini hanya memuat tiga skema sertifikasi yang bisa dipilih bebas. Kode 6F.xx
// tetap tercakup isOldS6 sehingga sisa lamanya dibersihkan dari berkas turunan.

const isOldS6 = code => /^[3-6][FY]\.\d\d$/.test(code);

// ---------- data/app-data.js ----------
{
  const lines = rd('data/app-data.js').split('\n');
  const ix = (re) => { const i = lines.findIndex(l => re.test(l)); if (i < 0) throw new Error('baris tidak ditemukan: ' + re); return i; };
  // CURRICULUM
  const iC = ix(/^window\.CURRICULUM = /);
  const cur = JSON.parse(lines[iC].replace(/^window\.CURRICULUM = /, '').replace(/;\s*$/, ''));
  // Jumlah soal kuis per modul ikut dicatat supaya kartu modul menulis angka
  // yang benar (50 untuk unit SKKNI, 30 untuk modul praktik GIZ), bukan 25.
  for (const m of modules) if (materi[m.code] && materi[m.code].jumlahSoal) m.soal = materi[m.code].jumlahSoal;
  cur.S6 = modules;
  for (const m of modIso) if (materiIso[m.code]) m.soal = materiIso[m.code].jumlahSoal;
  cur.S24 = modIso;
  lines[iC] = 'window.CURRICULUM = ' + JSON.stringify(cur) + ';';
  // TRACKS_META
  const iT = ix(/^window\.TRACKS_META = /);
  const tm = JSON.parse(lines[iT].replace(/^window\.TRACKS_META = /, '').replace(/;\s*$/, ''));
  tm.S6.tagline = 'Materi ujikom Manajer Energi, Auditor Energi, dan M&V.';
  tm.S6.desc = 'Persiapan sertifikasi BNSP tiga skema LSP Energi: Manajer Energi (SKKNI 33/2023), Auditor Energi (SKKNI 53/2018), dan Pengukuran & Verifikasi Kinerja Energi (SKKNI 223/2020). Satu modul per unit kompetensi' + (GIZ.length ? `, ditambah ${GIZ.length} modul versi GIZ untuk pendalaman praktik audit energi per sistem.` : '.');
  const J = PAKET.jalur;
  tm.S24 = { name: J.nama, shortName: J.pendek, tagline: J.tagline, desc: J.desc, prefix_l3: J.prefix.L3, prefix_l4: J.prefix.L4, prefix_l5: J.prefix.L5, prefix_l6: J.prefix.L6 };
  lines[iT] = 'window.TRACKS_META = ' + JSON.stringify(tm) + ';';
  // LEVEL_OVERRIDES S6
  const ov = {
    S6_L3: { untuk: 'Penanggung jawab energi di gedung atau pabrik yang menerapkan sistem manajemen energi ISO 50001.', name: 'Manajer Energi', subtitle: 'SKKNI 33/2023 · 9 unit kompetensi', desc: 'Sembilan unit kompetensi Manajer Energi yang selaras ISO 50001:2018: konteks organisasi, kepemimpinan, rencana energi (SEU, EnPI, EnB), dukungan, operasi, evaluasi kinerja, audit internal dan tinjauan manajemen, tindakan korektif, serta peningkatan berkelanjutan. Satu modul per unit, lengkap dengan mind map, rumus, dan video.' },
    S6_L4: { untuk: 'Teknisi dan konsultan yang memeriksa pemakaian energi di lapangan dan menghitung peluang hemat.', name: 'Auditor Energi', subtitle: 'SKKNI 53/2018 · 15 unit kompetensi' + (GIZ.length ? ` + ${GIZ.length} modul versi GIZ` : ''), desc: 'Lima belas unit Auditor Energi sesuai sertifikat BNSP: merencanakan audit, rapat pembukaan, mengumpulkan data (gedung, termal-mekanikal, kelistrikan), merencanakan pengukuran, survei lapangan, menganalisis data dan peluang hemat, sampai melaporkan hasil audit dan rapat penutupan.' + (GIZ.length ? ` Di bawahnya ada ${GIZ.length} modul versi GIZ dari Energy Audit Guidebook (MOIT/GIZ, 2017) sebagai pendalaman praktik per sistem: alat ukur, listrik, pencahayaan, motor, fan, pompa, udara tekan, tata udara, refrigerasi, boiler, tungku, dan keselamatan kerja.` : '') },
    S6_L5: { untuk: 'Ahli yang membuktikan besar penghematan setelah proyek efisiensi energi berjalan.', name: 'Pengukuran & Verifikasi', subtitle: 'SKKNI 223/2020 · 8 unit kompetensi', desc: 'Delapan unit Pengukuran dan Verifikasi Kinerja Energi selaras IPMVP dan ISO 50015: rencana awal M&V, variabel relevan, baseline regresi, dokumentasi rencana, pengumpulan data, verifikasi EPIA dan perhitungan penghematan, kaji ulang, dan pelaporan.' },
  };
  for (const [k, v] of Object.entries(ov)) {
    const i = ix(new RegExp(`^\\s*'${k}': \\{`));
    const q = s => s.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
    lines[i] = `  '${k}': { name: '${q(v.name)}', subtitle: '${q(v.subtitle)}', untuk: '${q(v.untuk)}', desc: '${q(v.desc)}' },`;
  }
  // Paket S24 (empat tahap pilihan bebas) ditaruh tepat di bawah tahap S6.
  {
    const q = s => s.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
    const baris = PAKET.tahap.map(t => `  'S24_${t.level}': { name: '${q(t.nama)}', subtitle: '${q(t.subtitle)}', untuk: '${q(t.untuk)}', desc: '${q(t.desc)}' },`);
    const ada = lines.map((l, i) => /^\s*'S24_L\d': \{/.test(l) ? i : -1).filter(i => i >= 0);
    for (const i of ada.reverse()) lines.splice(i, 1);
    lines.splice(ix(/^\s*'S6_L5': \{/) + 1, 0, ...baris);
  }
  // Tahap 4 lama (Simulasi Ujikom) dibuang dari LEVEL_OVERRIDES.
  { const i = lines.findIndex(l => /^\s*'S6_L6': \{/.test(l)); if (i >= 0) lines.splice(i, 1); }
  // kartu jalur
  const iK = ix(/^\s*\{ id: 'S6', num: '06',/);
  lines[iK] = lines[iK].replace(/desc: '[^']*'/, "desc: 'Persiapan ujikom BNSP: Manajer Energi, Auditor Energi, Pengukuran & Verifikasi (3 skema LSP Energi).'");
  // kartu jalur dan TRACK_EXTRA S24
  {
    const q = s => s.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
    const J = PAKET.jalur, foto = 'https://images.unsplash.com/photo-1565608087341-404b25492fee?auto=format&fit=crop&w=';
    const kartu = `  { id: 'S24', num: '24', name: '${q(J.pendek)}', desc: '${q(J.kartu)}', photo: '${foto}800&q=80' },`;
    const extra = `  'S24': { photo: '${foto}2400&q=85', expertTitle: '${q(J.expertTitle)}', skipCommon: true, customStages: true, stageLabel: 'paket', materi: '/data/materi-iso.js', stageIntro: '${q(J.stageIntro)}', quizSize: 30, quizMinutes: 45, quizBank: '/data/quiz-bank-iso.js', quizUrut: true },`;
    const iK24 = lines.findIndex(l => /^\s*\{ id: 'S24', num:/.test(l));
    if (iK24 >= 0) lines[iK24] = kartu; else lines.splice(ix(/^\s*\{ id: 'S23', num:/) + 1, 0, kartu);
    const iX24 = lines.findIndex(l => /^\s*'S24': \{ photo:/.test(l));
    if (iX24 >= 0) lines[iX24] = extra; else lines.splice(ix(/^\s*'S23': \{ photo:/) + 1, 0, extra);
  }
  // TRACK_EXTRA
  const iX = ix(/^\s*'S6': \{ photo:/);
  lines[iX] = lines[iX].replace(/stageIntro: '[^']*'/, "stageIntro: 'Tiga skema dari LSP Energi. Masing-masing sertifikat berdiri sendiri: pilih yang sesuai pekerjaanmu.'");
  if (!lines[iX].includes('skipCommon')) lines[iX] = lines[iX].replace(/ \},\s*$/, ", skipCommon: true, customStages: true, materi: '/data/materi-s6.js', stageIntro: 'Tiga skema dari LSP Energi. Masing-masing sertifikat berdiri sendiri: pilih yang sesuai pekerjaanmu.' },");
  if (Object.keys(BANK).length) {
    lines[iX] = lines[iX].replace(/, quizSize: \d+, quizMinutes: \d+(, quizBank: '[^']*')?(, quizUrut: true)?/, '');
    // quizUrut: soal disajikan bertahap dari mudah ke sulit (teori → hitungan → studi kasus).
    lines[iX] = lines[iX].replace(/ \},\s*$/, `, quizSize: ${QUIZ_SIZE}, quizMinutes: ${QUIZ_MINUTES}, quizBank: '/data/quiz-bank-s6.js', quizUrut: true },`);
  }
  // Katalog pelatihan S24: nama pelatihan di pasar → modul S6/S24 (judul, jalur,
  // tingkat), plus kelompok modul per paket. Dipakai index.html untuk panel
  // katalog dan pengelompokan daftar modul.
  {
    const semua = new Map();
    for (const t of Object.keys(cur)) for (const m of cur[t] || []) if (/^S\d+$/.test(t)) semua.set(m.code, { t, m });
    const katalog = PAKET.katalog.map(k => ({ judul: k.judul, standar: k.standar, baru: !!k.baru,
      modul: k.kode.map(c => { const x = semua.get(c); if (!x) { console.warn(`katalog "${k.judul}": modul ${c} belum ada`); return null; } return { code: c, title: x.m.title, track: x.t, level: x.m.level }; }).filter(Boolean) }))
      .filter(k => k.modul.length);
    const data = { kelompok: PAKET.kelompok, katalog };
    const baris = 'window.ESA_PAKET_ISO = ' + JSON.stringify(data) + ';';
    const i = lines.findIndex(l => l.startsWith('window.ESA_PAKET_ISO = '));
    if (i >= 0) lines[i] = baris; else lines.splice(ix(/^window\.TRACK_EXTRA = \{/), 0, '// Katalog pelatihan jalur S24 (dibangkitkan tools/build-materi-s6.mjs dari sertifikasi-energi/iso/paket.json).', baris, '');
  }
  wr('data/app-data.js', lines.join('\n'));
}

// ---------- data/quiz-bank-s6.js ----------
wr('data/quiz-bank-s6.js', `// Bank soal tingkat ujikom jalur S6 (50 soal per unit kompetensi).
// DIBANGKITKAN oleh tools/build-materi-s6.mjs dari sertifikasi-energi/bank-soal.js —
// jangan disunting langsung. Dimuat lazy oleh openModul() hanya untuk jalur yang
// menyatakan TRACK_EXTRA[track].quizBank, supaya kuis jalur lain tidak ikut berat.
window.QUIZ_BANK_S6 = Object.assign(window.QUIZ_BANK_S6 || {}, ` + JSON.stringify(bankS6) + ');\n');
wr('data/quiz-bank-iso.js', `// Bank soal jalur S24 (ISO & Sistem Manajemen Terintegrasi), 24 soal per modul
// di luar 6 soal latihan dasar di QUIZ_BANK. DIBANGKITKAN oleh
// tools/build-materi-s6.mjs dari sertifikasi-energi/iso/*.json — jangan disunting
// langsung. Dimuat lazy hanya untuk jalur yang menyatakan TRACK_EXTRA[track].quizBank.
window.QUIZ_BANK_S6 = Object.assign(window.QUIZ_BANK_S6 || {}, ` + JSON.stringify(bankIso) + ');\n');

// ---------- data/materi-s6.js ----------
{
  const renderer = rd('tools/ikon-s6.js') + rd('tools/materi-s6-renderer.js');
  const header = `// Materi per unit kompetensi jalur S6 (Energy Audit Academy).\n// DIBANGKITKAN oleh tools/build-materi-s6.mjs dari sertifikasi-energi/*.js —\n// jangan disunting langsung; ubah sumbernya lalu jalankan ulang skripnya.\n// Dimuat lazy oleh openModul() hanya untuk jalur yang punya TRACK_EXTRA.materi.\n`;
  // Pustaka acuan (standar, SKKNI, regulasi): indeks kecil ikut materi-s6.js
  // untuk tautan otomatis; isi lengkapnya di data/acuan-s6.js, dimuat saat dibuka.
  const AC = bangunAcuan({ ROOT, U, SKKNI, materi: { ...materi, ...materiIso } });
  for (const [k, ids] of Object.entries(AC.perModul)) (materi[k] || materiIso[k]).acuan = ids;
  // Acuan baku modul ISO: dokumen yang disebut di kolom standar, supaya "klausul
  // 6.3" tanpa nama standar ditautkan ke standar modul itu.
  for (const [k, L] of Object.entries(materiIso)) {
    const std = PAKET.modul.find(m => m.kode === k).standar;
    const kena = AC.indeks.map(d => ({ id: d.id, at: Math.min(...(d.alias || []).map(a => std.indexOf(a)).filter(n => n >= 0)) })).filter(x => Number.isFinite(x.at)).sort((a, b) => a.at - b.at);
    if (kena.length) L.acuanBaku = kena.map(x => x.id);
  }
  wr('data/acuan-s6.js', `// Pustaka acuan jalur S6: isi lengkap standar, SKKNI, dan regulasi yang disebut
// di materi. DIBANGKITKAN oleh tools/build-materi-s6.mjs dari
// sertifikasi-energi/acuan/*.json dan sertifikasi-energi/skkni/*.json — jangan
// disunting langsung. Dimuat lazy oleh perender materi saat acuan dibuka.
// Isi standar ISO/IEC/SNI berbayar ditulis ulang sebagai penjelasan, bukan salinan naskah.
window.ACUAN_S6 = ` + JSON.stringify(AC.data) + ';\n');
  console.log(`Acuan: ${AC.indeks.length} dokumen, ${AC.indeks.reduce((n, d) => n + d.no.length, 0)} bagian bernomor`);
  wr('data/materi-s6.js', header + 'window.MATERI_S6 = Object.assign(window.MATERI_S6 || {}, ' + JSON.stringify(materi) + ');\nwindow.ACUAN_S6_INDEX = ' + JSON.stringify(AC.indeks) + ';\n' + renderer);
  const headerIso = `// Materi jalur S24 (ISO & Sistem Manajemen Terintegrasi), satu entri per modul.\n// DIBANGKITKAN oleh tools/build-materi-s6.mjs dari sertifikasi-energi/iso/*.json dan\n// sertifikasi-energi/ajar/*.json — jangan disunting langsung. Perender dan indeks\n// acuannya sama dengan data/materi-s6.js (perender hanya terpasang sekali).\n`;
  wr('data/materi-iso.js', headerIso + 'window.MATERI_S6 = Object.assign(window.MATERI_S6 || {}, ' + JSON.stringify(materiIso) + ');\nwindow.ACUAN_S6_INDEX = ' + JSON.stringify(AC.indeks) + ';\n' + renderer);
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
  let lines = rd('data/quiz-hints.js').split('\n').filter(l => !/^\s*'[3-6][FY]\.\d\d':/.test(l) && !l.includes('dibangkitkan tools/build-materi-s6'));
  const end = lines.lastIndexOf('};');
  if (!/,\s*$/.test(lines[end - 1])) lines[end - 1] += ',';
  const q = s => s.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  const add = Object.entries(hints).map(([k, v]) => `  '${k}': '${q(v)}',`);
  lines.splice(end, 0, '  // ===== S6 · Energy Audit Academy (dibangkitkan tools/build-materi-s6.mjs) =====', ...add);
  wr('data/quiz-hints.js', lines.join('\n'));
}
// ---------- youtube-map.js ----------
{
  let lines = rd('data/youtube-map.js').split('\n').filter(l => !/^\s*'[3-6][FY]\.\d\d':/.test(l) && !l.includes('video rujukan per unit (dibangkitkan)'));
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
  const kept = lines.filter(l => !/^\s*'[3-6][FY]\.\d\d':/.test(l) && !l.includes('sampul seragam S6 (dibangkitkan)'));
  if (f === 'data/module-thumbs.js') {
    const ada = modules.concat(modIso).map(m => m.code).filter(k => fs.existsSync(path.join(ROOT, 'img/modul', k + '.webp')));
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
  for (let i = rest.length - 1; i >= 0; i--) if (rest[i].track === 'S24') rest.splice(i, 1);
  rest.push(...modIso.map(x => ({ code: x.code, title: x.title, track: 'S24', level: 'S24' })));
  wr('peta-karir.html', src.replace(m[0], 'const CURRICULUM_MINI = ' + JSON.stringify(rest) + ';'));
}

console.log(`S24: ${modIso.length} modul ISO, ${Object.values(bankIso).reduce((n, a) => n + a.length, 0)} soal ujian.`);
console.log(`S6 + S24 latihan: ${modules.length} + ${modIso.length} modul, ${Object.values(bank).reduce((n, a) => n + a.length, 0)} soal latihan, ${Object.keys(yt).length} video utama.`);
