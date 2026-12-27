// Merakit kuis inti per Academy: data/kuis-inti/<asal>.js (window.KUIS_INTI).
//
//   node tools/build-kuis-inti.mjs --dir FOLDER
//
// Sumber: FOLDER/<kode>.json, satu modul satu berkas (array tepat 10 soal).
// Modul di sumber menggantikan modul yang sama; modul lain di berkas yang sudah
// ada dipertahankan. Setiap soal diperiksa tools/cek-kuis-inti.mjs, dan tidak
// ada yang ditulis bila ada satu pun pelanggaran. Setelah dirakit, berkas di
// data/kuis-inti/ adalah sumber resmi dan boleh disunting langsung.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { cekInti } from './cek-kuis-inti.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = process.argv.slice(2), i = arg.indexOf('--dir');
if (i < 0 || !arg[i + 1]) { console.error('Pakai: node tools/build-kuis-inti.mjs --dir FOLDER'); process.exit(1); }
const DIR = path.resolve(arg[i + 1]), OUT = path.join(ROOT, 'data/kuis-inti');
const muat = (f) => { const c = vm.createContext({}); c.window = c; c.globalThis = c; vm.runInContext(fs.readFileSync(f, 'utf8'), c); return c; };
const CUR = muat(path.join(ROOT, 'data/app-data.js')).CURRICULUM;
const asal = {};
for (const t in CUR) CUR[t].forEach((m) => { if (!m.bersama && !asal[m.code]) asal[m.code] = t; });

// Nama SKKNI + kode unit untuk soal ber-KUK, ditampilkan di bawah soal. Ikut di
// berkas kuis karena materi modul belum tentu sudah dimuat saat kuis tampil.
const ACUAN = {};
for (const [f, awal] of [['manajer', '3F.'], ['auditor', '4F.']]) {
  const j = JSON.parse(fs.readFileSync(path.join(ROOT, 'sertifikasi-energi/skkni', f + '.json'), 'utf8'));
  const [, no, th] = j.skkni.match(/Nomor (\d+) Tahun (\d{4})/);
  j.unit.forEach((u, n) => { ACUAN[awal + String(n + 1).padStart(2, '0')] = `SKKNI No. ${no} Tahun ${th} · unit ${u.kode}`; });
}

const KUNCI = ['type', 'q', 'caseText', 'calc', 'opts', 'a', 'explain', 'hint', 'kuk'];
const masalah = [], baru = {};
for (const f of fs.readdirSync(DIR).filter((x) => x.endsWith('.json')).sort()) {
  const kode = f.slice(0, -5);
  if (!asal[kode]) { masalah.push(`${f}: kode tidak ada di kurikulum`); continue; }
  let isi; try { isi = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')); } catch (e) { masalah.push(`${f}: ${e.message}`); continue; }
  masalah.push(...cekInti(kode, isi));
  (baru[asal[kode]] = baru[asal[kode]] || {})[kode] = isi;
}
if (masalah.length) { console.error(`${masalah.length} masalah, tidak ada yang ditulis:\n  - ` + masalah.join('\n  - ')); process.exit(1); }

fs.mkdirSync(OUT, { recursive: true });
for (const t in baru) {
  const file = path.join(OUT, t + '.js');
  const bank = Object.assign(fs.existsSync(file) ? muat(file).KUIS_INTI : {}, baru[t]);
  const urut = CUR[t].map((m) => m.code);
  const kode = Object.keys(bank).sort((a, b) => urut.indexOf(a) - urut.indexOf(b));
  const isi = kode.map((k) => ` ${JSON.stringify(k)}: [\n` + bank[k].map((q) => '  ' + JSON.stringify(Object.fromEntries(KUNCI.filter((x) => q[x] !== undefined).map((x) => [x, q[x]])))).join(',\n') + '\n ]').join(',\n');
  const ber = Object.fromEntries(kode.filter((k) => bank[k].some((q) => q.kuk) && ACUAN[k]).map((k) => [k, ACUAN[k]]));
  const acuan = Object.keys(ber).length ? `window.KUIS_INTI_ACUAN = Object.assign(window.KUIS_INTI_ACUAN || {}, ${JSON.stringify(ber, null, 1)});\n` : '';
  fs.writeFileSync(file, `// Kuis inti ${t}: ${kode.length} modul, 10 soal per modul. Dirakit tools/build-kuis-inti.mjs;\n`
    + `// boleh disunting langsung (satu soal per baris). Opsi tiap soal dibuat setara\n`
    + `// supaya tidak bisa ditebak; dijaga tests/kuis-anti-tebak.test.mjs.\n`
    + `window.KUIS_INTI = Object.assign(window.KUIS_INTI || {}, {\n${isi}\n});\n` + acuan);
  console.log(`${t}: ${kode.length} modul, ${(fs.statSync(file).size / 1024).toFixed(0)} KB`);
}
// Daftar berkas di index.html selalu sama dengan isi folder.
const ada = fs.readdirSync(OUT).filter((f) => /^[A-Z]\d+\.js$/.test(f)).map((f) => f.slice(0, -3))
  .sort((a, b) => a[0].localeCompare(b[0]) || a.slice(1) - b.slice(1));
const idx = path.join(ROOT, 'index.html'), html = fs.readFileSync(idx, 'utf8');
if (!/var ESA_KUIS_INTI = \[[^\]]*\];/.test(html)) throw new Error('index.html: ESA_KUIS_INTI tidak ditemukan');
fs.writeFileSync(idx, html.replace(/var ESA_KUIS_INTI = \[[^\]]*\];/, `var ESA_KUIS_INTI = [${ada.map((t) => `'${t}'`).join(', ')}];`));
