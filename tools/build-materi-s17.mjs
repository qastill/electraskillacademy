#!/usr/bin/env node
/**
 * Electra Skill Academy — pembangun Energy Modeller Academy (jalur S17).
 *
 *   node tools/cek-modeller.mjs --ada && node tools/build-materi-s17.mjs
 *
 * Sumber kebenaran: sertifikasi-energi/modeller/paket.json (jalur, peran, urutan
 * modul) dan sertifikasi-energi/modeller/<kode>.json (isi tiap modul, bentuknya
 * sama dengan modul ISO/GIZ dan diperiksa tools/cek-modeller.mjs).
 * Skrip ini menurunkan darinya:
 *   - CURRICULUM.S17, TRACKS_META.S17 (tanpa penanda comingSoon), kartu jalur,
 *     dan TRACK_EXTRA.S17 di data/app-data.js,
 *   - data/materi-s17.js (window.MATERI_S6 + perender materi bersama),
 *   - data/quiz-bank-s17.js (soal ke-7 dan seterusnya; enam soal pertama ke QUIZ_BANK),
 *   - entri S17 di data/quiz-hints.js dan data/youtube-map.js.
 * Bagian jalur lain tidak disentuh, jadi skrip ini aman dijalankan ulang.
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { pencocok } from './bab-materi.mjs';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const wr = (f, s) => fs.writeFileSync(path.join(ROOT, f), s);
const DIR = 'sertifikasi-energi/modeller';
const PAKET = JSON.parse(rd(`${DIR}/paket.json`));
const J = PAKET.jalur;
const JENIS = { konsep: 'pg', hitung: 'calc', kasus: 'case', prosedur: 'pg' };
// Kuis tiap modul: maksimal 20 soal terbobot, tanpa batas waktu (bisa dicicil).
const QUIZ_SIZE = 20;
const isS17 = c => /^[3-6]R\.\d\d$/.test(c);

const modules = [], materi = {}, bank = {}, bankS17 = {}, hints = {}, yt = {};
for (const P of PAKET.peran) {
  const pre = J.prefix[P.level];
  const daftar = PAKET.modul.filter(m => m.kode.startsWith(pre + '.'));
  daftar.forEach((R, i) => {
    const f = `${DIR}/${R.kode}.json`;
    if (!fs.existsSync(path.join(ROOT, f))) throw new Error(`${f} belum ada (jalankan node tools/cek-modeller.mjs --ada)`);
    const D = JSON.parse(rd(f)), code = R.kode;
    if (D.kode !== code || D.judul !== R.judul) throw new Error(`${f}: kode/judul tidak sama dengan paket.json`);
    modules.push({ code, title: D.judul, level: P.level, jp: R.jp || 4, category: P.kategori, mode: R.mode || 'T', urut: i + 1, dari: daftar.length, soal: Math.min(QUIZ_SIZE, D.soal.length) });
    materi[code] = {
      skema: 'modeller', skemaNama: P.nama, skkni: D.acuan, unitKode: D.acuan, urut: i + 1, dari: daftar.length, iso: true, unitNama: D.judul,
      kicker: `${P.nama} · Modul ${i + 1} dari ${daftar.length}`,
      elemen: D.elemen, bukti: D.bukti, tujuan: D.tujuan, konsep: D.konsep, map: D.map, kunci: D.kunci, praktik: D.praktik, salah: D.salah, video: D.video || [],
      visual: D.visual, pendalaman: (D.pendalaman || []).map(({ tanpaHitung, ...b }) => b), sumber: D.sumber, catatanSumber: J.catatanSumber,
      jumlahSoal: Math.min(QUIZ_SIZE, D.soal.length)
    };
    const soal = D.soal.map(q => ({ type: JENIS[q.t] || 'pg', q: q.q, opts: q.o, a: q.a, explain: q.x }));
    bank[code] = soal.slice(0, 6).map(q => ({ ...q, type: 'theory' }));
    bankS17[code] = soal.slice(6);
    const b = D.map.b;
    hints[code] = `Buka kembali peta konsep "${D.map.c}": cabang ${b.slice(0, 3).map(x => x.t).join(', ').replace(/, ([^,]*)$/, ', dan $1')} memuat petunjuknya.`;
    const v = (D.video || []).find(x => !Object.values(yt).includes(x.id)) || (D.video || [])[0];
    if (v) yt[code] = v.id;
  });
}

// Setiap soal diberi `bab`: bagian materi yang paling membahasnya (lihat tools/bab-materi.mjs).
for (const [code, L] of Object.entries(materi)) {
  const cocok = pencocok(L);
  for (const q of [].concat(bankS17[code] || [], bank[code] || [])) { const r = cocok(q); if (r) q.bab = r.id; }
}

// ---------- data/app-data.js ----------
{
  const lines = rd('data/app-data.js').split('\n');
  const ix = (re) => { const i = lines.findIndex(l => re.test(l)); if (i < 0) throw new Error('baris tidak ditemukan: ' + re); return i; };
  const q = s => String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  const iC = ix(/^window\.CURRICULUM = /);
  const cur = JSON.parse(lines[iC].replace(/^window\.CURRICULUM = /, '').replace(/;\s*$/, ''));
  cur.S17 = modules;
  lines[iC] = 'window.CURRICULUM = ' + JSON.stringify(cur) + ';';
  const iT = ix(/^window\.TRACKS_META = /);
  const tm = JSON.parse(lines[iT].replace(/^window\.TRACKS_META = /, '').replace(/;\s*$/, ''));
  tm.S17 = { name: J.nama, shortName: J.pendek, tagline: J.tagline, desc: J.desc, prefix_l3: J.prefix.L3, prefix_l4: J.prefix.L4, prefix_l5: J.prefix.L5, prefix_l6: J.prefix.L6 };
  lines[iT] = 'window.TRACKS_META = ' + JSON.stringify(tm) + ';';
  const kartu = `  { id: 'S17', num: '17', name: '${q(J.pendek)}', desc: '${q(J.kartu)}', photo: 'track-art/s17.webp' },`;
  const iK = lines.findIndex(l => /^\s*\{ id: 'S17', num:/.test(l));
  if (iK >= 0) lines[iK] = kartu; else lines.splice(ix(/^\s*\{ id: 'S16', num:/) + 1, 0, kartu);
  const extra = `  'S17': { photo: 'track-art/s17.webp', expertTitle: '${q(J.expertTitle)}', materi: '/data/materi-s17.js', quizSize: ${QUIZ_SIZE}, quizBank: '/data/quiz-bank-s17.js', quizUrut: true },`;
  const iX = lines.findIndex(l => /^\s*'S17': \{ photo:/.test(l));
  if (iX >= 0) lines[iX] = extra; else lines.splice(ix(/^\s*'S16': \{ photo:/) + 1, 0, extra);
  wr('data/app-data.js', lines.join('\n'));
}

// ---------- data/quiz-bank-s17.js ----------
wr('data/quiz-bank-s17.js', `// Bank soal Energy Modeller Academy (S17): soal ke-7 dan seterusnya tiap modul;
// enam soal pertama ada di QUIZ_BANK. DIBANGKITKAN oleh tools/build-materi-s17.mjs
// dari sertifikasi-energi/modeller/*.json — jangan disunting langsung. Dimuat lazy
// hanya untuk jalur yang menyatakan TRACK_EXTRA[track].quizBank.
window.QUIZ_BANK_S6 = Object.assign(window.QUIZ_BANK_S6 || {}, ` + JSON.stringify(bankS17) + ');\n');

// ---------- data/materi-s17.js ----------
{
  const renderer = rd('tools/ikon-s6.js') + rd('tools/materi-s6-renderer.js');
  const header = `// Materi Energy Modeller Academy (S17), satu entri per modul.\n// DIBANGKITKAN oleh tools/build-materi-s17.mjs dari sertifikasi-energi/modeller/*.json —\n// jangan disunting langsung. Perendernya sama dengan data/materi-s6.js (hanya terpasang sekali).\n`;
  wr('data/materi-s17.js', header + 'window.MATERI_S6 = Object.assign(window.MATERI_S6 || {}, ' + JSON.stringify(materi) + ');\nwindow.ACUAN_S6_INDEX = window.ACUAN_S6_INDEX || [];\n' + renderer);
}

// ---------- data/quiz-bank.js ----------
{
  const src = rd('data/quiz-bank.js');
  const head = src.slice(0, src.indexOf('window.QUIZ_BANK = '));
  const c2 = vm.createContext({}); c2.window = c2; vm.runInContext(src, c2);
  const qb = c2.QUIZ_BANK;
  for (const k of Object.keys(qb)) if (isS17(k)) delete qb[k];
  Object.assign(qb, bank);
  wr('data/quiz-bank.js', head + 'window.QUIZ_BANK = ' + JSON.stringify(qb, null, 1) + ';\n');
}
// ---------- data/quiz-hints.js ----------
{
  const lines = rd('data/quiz-hints.js').split('\n').filter(l => !/^\s*'[3-6]R\.\d\d':/.test(l) && !l.includes('dibangkitkan tools/build-materi-s17'));
  const end = lines.lastIndexOf('};');
  if (!/,\s*$/.test(lines[end - 1])) lines[end - 1] += ',';
  const q = s => s.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  lines.splice(end, 0, '  // ===== S17 · Energy Modeller Academy (dibangkitkan tools/build-materi-s17.mjs) =====', ...Object.entries(hints).map(([k, v]) => `  '${k}': '${q(v)}',`));
  wr('data/quiz-hints.js', lines.join('\n'));
}
// ---------- data/youtube-map.js ----------
{
  const lines = rd('data/youtube-map.js').split('\n').filter(l => !/^\s*'[3-6]R\.\d\d':/.test(l) && !l.includes('S17 · Energy Modeller Academy: video'));
  const end = lines.lastIndexOf('};');
  if (Object.keys(yt).length) lines.splice(end, 0, '  // ===== S17 · Energy Modeller Academy: video rujukan per modul (dibangkitkan tools/build-materi-s17.mjs) =====', ...Object.entries(yt).map(([k, v]) => `  '${k}': '${v}',`));
  wr('data/youtube-map.js', lines.join('\n'));
}

console.log(`S17: ${modules.length} modul, ${Object.values(bank).reduce((n, a) => n + a.length, 0)} soal latihan + ${Object.values(bankS17).reduce((n, a) => n + a.length, 0)} soal ujian, ${Object.keys(yt).length} modul bervideo.`);
