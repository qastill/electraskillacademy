#!/usr/bin/env node
/**
 * Electra Skill Academy — pembangun materi tambahan untuk modul jalur lain.
 *
 *   MODUL_DIR=sertifikasi-energi/tambahan node tools/cek-modeller.mjs && node tools/build-materi-tambahan.mjs
 *
 * Sebagian besar jalur belum punya materi per modul. Modul yang ditulis lengkap
 * satu per satu (format sama dengan modul Energy Modeller) disimpan di
 * sertifikasi-energi/tambahan/<kode>.json dan didaftarkan di paket.json di folder itu.
 * Skrip ini menurunkan:
 *   - data/materi-tambahan.js   (window.MATERI_S6 + perender materi bersama),
 *   - data/quiz-bank-tambahan.js (window.QUIZ_BANK_S6: 20 soal per modul),
 *   - TRACK_EXTRA[jalur].materiModul dan .quizBank di data/app-data.js.
 * materiModul hanya memuat materi; tampilan jalur tidak berubah menjadi tampilan
 * ringkas seperti jalur bermateri penuh (TRACK_EXTRA.materi). Aman dijalankan ulang.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pencocok } from './bab-materi.mjs';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const rd = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const wr = (f, s) => fs.writeFileSync(path.join(ROOT, f), s);
const DIR = 'sertifikasi-energi/tambahan';
const PAKET = JSON.parse(rd(`${DIR}/paket.json`));
const JENIS = { konsep: 'pg', hitung: 'calc', kasus: 'case', prosedur: 'pg' };
const MATERI = '/data/materi-tambahan.js', BANK = '/data/quiz-bank-tambahan.js';

const materi = {}, bank = {}, jalur = new Set(), kodeJalur = {};
for (const R of PAKET.modul) {
  const f = `${DIR}/${R.kode}.json`;
  if (!fs.existsSync(path.join(ROOT, f))) throw new Error(`${f} belum ada`);
  const D = JSON.parse(rd(f));
  if (D.kode !== R.kode || D.judul !== R.judul) throw new Error(`${f}: kode/judul tidak sama dengan paket.json`);
  jalur.add(R.jalur); (kodeJalur[R.jalur] = kodeJalur[R.jalur] || []).push(R.kode);
  materi[R.kode] = {
    skema: 'tambahan', skemaNama: R.peran, skkni: D.acuan, unitKode: D.acuan, urut: 1, dari: 1, iso: true, unitNama: D.judul,
    kicker: `${R.peran} · Materi lengkap`,
    elemen: D.elemen, bukti: D.bukti, tujuan: D.tujuan, konsep: D.konsep, map: D.map, kunci: D.kunci, praktik: D.praktik, salah: D.salah, video: D.video || [],
    visual: D.visual, pendalaman: (D.pendalaman || []).map(({ tanpaHitung, ...b }) => b), sumber: D.sumber,
    catatanSumber: 'Angka yang diberi tanda contoh adalah angka latihan, bukan data resmi.',
    jumlahSoal: D.soal.length
  };
  bank[R.kode] = D.soal.map((q) => ({ type: JENIS[q.t] || 'pg', q: q.q, opts: q.o, a: q.a, explain: q.x }));
  const cocok = pencocok(materi[R.kode]);
  for (const q of bank[R.kode]) { const r = cocok(q); if (r) q.bab = r.id; }
}

wr('data/quiz-bank-tambahan.js', `// Bank soal modul bermateri tambahan (lihat tools/build-materi-tambahan.mjs).
// DIBANGKITKAN dari ${DIR}/*.json — jangan disunting langsung. Dimuat lazy hanya
// untuk jalur yang menyatakan TRACK_EXTRA[track].quizBank.
window.QUIZ_BANK_S6 = Object.assign(window.QUIZ_BANK_S6 || {}, ${JSON.stringify(bank)});
`);

{
  const renderer = rd('tools/ikon-s6.js') + rd('tools/materi-s6-renderer.js');
  wr('data/materi-tambahan.js', `// Materi lengkap untuk modul jalur lain, satu entri per modul.\n// DIBANGKITKAN oleh tools/build-materi-tambahan.mjs dari ${DIR}/*.json —\n// jangan disunting langsung. Perendernya sama dengan data/materi-s6.js (hanya terpasang sekali).\n` +
    'window.MATERI_S6 = Object.assign(window.MATERI_S6 || {}, ' + JSON.stringify(materi) + ');\nwindow.ACUAN_S6_INDEX = window.ACUAN_S6_INDEX || [];\n' + renderer);
}

{
  const lines = rd('data/app-data.js').split('\n');
  for (const j of jalur) {
    const i = lines.findIndex((l) => new RegExp(`^\\s*'${j}': \\{`).test(l));
    if (i < 0) throw new Error(`TRACK_EXTRA ${j} tidak ditemukan`);
    if (/materi: '/.test(lines[i]) || (/quizBank: '/.test(lines[i]) && !lines[i].includes(BANK))) throw new Error(`${j} sudah punya materi/quizBank sendiri`);
    let l = lines[i].replace(/, materiModul: '[^']*'/, '').replace(/, materiModulKode: \[[^\]]*\]/, '').replace(/, quizBank: '[^']*'/, '');
    l = l.replace(/ \},\s*$/, `, materiModul: '${MATERI}', materiModulKode: [${kodeJalur[j].map((k) => `'${k}'`).join(', ')}], quizBank: '${BANK}' },`);
    lines[i] = l;
  }
  wr('data/app-data.js', lines.join('\n'));
}

console.log(`Materi tambahan: ${Object.keys(materi).length} modul (${[...jalur].join(', ')}), ${Object.values(bank).reduce((n, a) => n + a.length, 0)} soal.`);
