// Merakit bank soal per Academy: data/kuis/<jalur>.js (window.QUIZ_BANK_KUIS).
//
//   node tools/build-kuis.mjs [--dir .kuis-staging]
//
// Sumber: DIR/<jalur>/<kode>.json, satu modul satu berkas (array soal). Modul
// yang ada di sumber menggantikan isi modul yang sama di data/kuis/<jalur>.js;
// modul lain yang sudah ada di berkas itu dipertahankan. Setiap soal diperiksa
// dengan aturan tools/cek-kuis.mjs; build gagal bila ada satu pun pelanggaran.
// Setelah dirakit, data/kuis/<jalur>.js adalah sumber resmi dan boleh disunting
// langsung (isinya JSON yang dirapikan per soal).
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { cekModul } from './cek-kuis.mjs';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const arg = process.argv.slice(2);
const iDir = arg.indexOf('--dir');
const DIR = path.resolve(ROOT, iDir >= 0 ? arg[iDir + 1] : '.kuis-staging');
const OUT = path.join(ROOT, 'data/kuis');

const ctx = vm.createContext({}); ctx.window = ctx; ctx.globalThis = ctx;
vm.runInContext(fs.readFileSync(path.join(ROOT, 'data/app-data.js'), 'utf8'), ctx);
const CUR = ctx.window.CURRICULUM, META = ctx.window.TRACKS_META;

function muatLama(file) {
  if (!fs.existsSync(file)) return {};
  const c = vm.createContext({}); c.window = c; c.globalThis = c;
  vm.runInContext(fs.readFileSync(file, 'utf8'), c);
  return c.window.QUIZ_BANK_KUIS || {};
}

const KUNCI = ['type', 'q', 'caseText', 'calc', 'opts', 'a', 'explain', 'hint'];
const rapikan = q => Object.fromEntries(KUNCI.filter(k => q[k] !== undefined).map(k => [k, q[k]]));

fs.mkdirSync(OUT, { recursive: true });
const masalah = [];
const ringkas = [];
const jalurSumber = fs.existsSync(DIR) ? fs.readdirSync(DIR).filter(t => /^S\d+$/.test(t) && fs.statSync(path.join(DIR, t)).isDirectory()) : [];
for (const t of jalurSumber) {
  const fileOut = path.join(OUT, t + '.js');
  const bank = muatLama(fileOut);
  const urut = (CUR[t] || []).filter(m => !m.bersama).map(m => m.code);
  for (const f of fs.readdirSync(path.join(DIR, t)).filter(x => x.endsWith('.json'))) {
    const kode = f.replace(/\.json$/, '');
    if (!urut.includes(kode)) { masalah.push(`${t}/${f}: kode tidak ada di kurikulum ${t}`); continue; }
    let isi;
    try { isi = JSON.parse(fs.readFileSync(path.join(DIR, t, f), 'utf8')); } catch (e) { masalah.push(`${t}/${f}: ${e.message}`); continue; }
    masalah.push(...cekModul(kode, isi));
    bank[kode] = isi.map(rapikan);
  }
  const kode = Object.keys(bank).sort((a, b) => urut.indexOf(a) - urut.indexOf(b));
  const nama = (META[t] && META[t].name) || t;
  const n = kode.reduce((s, k) => s + bank[k].length, 0);
  const isiJs = kode.map(k => ` ${JSON.stringify(k)}: [\n` + bank[k].map(q => '  ' + JSON.stringify(q)).join(',\n') + '\n ]').join(',\n');
  const teks = `// Bank soal Academy ${nama} (${t}) — ${kode.length} modul, ${n} soal.\n` +
    `// Dirakit oleh tools/build-kuis.mjs; boleh disunting langsung (satu soal per baris).\n` +
    `// Aturan: soal dapat dijawab dari cakupan judul modul, tanpa rujukan gambar,\n` +
    `// setiap soal punya hint (tanpa membocorkan jawaban) dan pembahasan, pengecoh\n` +
    `// masuk akal, angka ilustratif ditandai "contoh". Diperiksa tools/cek-kuis.mjs\n` +
    `// dan tests/quiz-coverage.test.mjs. Dimuat hanya saat modul Academy ini dibuka.\n` +
    `window.QUIZ_BANK_KUIS = window.QUIZ_BANK_KUIS || {};\n` +
    `Object.assign(window.QUIZ_BANK_KUIS, {\n${isiJs}\n});\n`;
  fs.writeFileSync(fileOut, teks);
  ringkas.push(`${t}: ${kode.length} modul, ${n} soal, ${(teks.length / 1024).toFixed(0)} KB`);
}
// Daftar Academy yang punya berkas di index.html ikut diperbarui, supaya
// aplikasi tidak pernah meminta berkas yang tidak ada (atau melewatkan yang ada).
{
  const ada = fs.readdirSync(OUT).filter(f => /^S\d+\.js$/.test(f)).map(f => f.replace(/\.js$/, ''))
    .sort((a, b) => Number(a.slice(1)) - Number(b.slice(1)));
  const idx = path.join(ROOT, 'index.html');
  const html = fs.readFileSync(idx, 'utf8');
  const baru = html.replace(/var ESA_KUIS_JALUR = \[[^\]]*\];/, `var ESA_KUIS_JALUR = ${JSON.stringify(ada).replace(/","/g, "', '").replace(/^\["/, "['").replace(/"\]$/, "']").replace(/^\[\]$/, '[]')};`);
  if (baru === html && !/var ESA_KUIS_JALUR = /.test(html)) masalah.push('index.html: baris ESA_KUIS_JALUR tidak ditemukan');
  fs.writeFileSync(idx, baru);
  ringkas.push(`index.html: ESA_KUIS_JALUR = ${ada.join(', ') || '(kosong)'}`);
}
ringkas.forEach(x => console.log(x));
if (masalah.length) {
  console.error(`\n${masalah.length} masalah:`);
  masalah.slice(0, 40).forEach(x => console.error('  - ' + x));
  process.exit(1);
}
