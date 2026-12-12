// Pemeriksa lapisan "ajar" modul Energy Audit (sertifikasi-energi/ajar/<kode>.json).
// Bentuk dan aturan gaya ada di sertifikasi-energi/ajar/PANDUAN.md.
//
//   node tools/cek-ajar.mjs            → periksa semua modul S6
//   node tools/cek-ajar.mjs 3F.01 4F.02 → periksa modul tertentu saja
//
// Keluar dengan kode 1 bila ada berkas yang hilang atau tidak sah.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(ROOT, 'sertifikasi-energi/ajar');

const ctx = { console }; ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'data/materi-s6.js'), 'utf8'), ctx);
const M = ctx.MATERI_S6 || {};

// Satuan dan simbol yang lazim, boleh dipakai tanpa entri singkatan.
const BEBAS = new Set(['GJ', 'MJ', 'TJ', 'MWh', 'GWh', 'MW', 'GW', 'MVA', 'CO2', 'tCO2', 'kgCO2', 'tCO2e', 'NO', 'OK', 'PV', 'DC', 'AC', 'PT', 'CV', 'II', 'III', 'IV', 'VI', 'VII', 'VIII', 'IX', 'XI', 'XII']);

const teks = v => typeof v === 'string' ? [v] : Array.isArray(v) ? v.flatMap(teks) : v && typeof v === 'object' ? Object.values(v).flatMap(teks) : [];
const str = (v, min = 1) => typeof v === 'string' && v.trim().length >= min;
const kalimat = s => String(s).split(/[.!?](?:\s|$)/).filter(x => x.trim()).length;

function periksa(kode) {
  const salah = [];
  const f = path.join(DIR, kode + '.json');
  if (!fs.existsSync(f)) return ['berkas tidak ada'];
  let A;
  try { A = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { return ['JSON rusak: ' + e.message]; }
  const L = M[kode] || {};
  const nPd = (L.pendalaman || []).length, nMap = ((L.map || {}).b || []).length;
  const cek = (ok, pesan) => { if (!ok) salah.push(pesan); };
  const rentang = (arr, a, b, nama) => cek(Array.isArray(arr) && arr.length >= a && arr.length <= b, `${nama}: harus ${a}–${b} butir (ada ${Array.isArray(arr) ? arr.length : 'bukan daftar'})`);

  cek(A.kode === kode, `kode harus "${kode}"`);
  const T = A.tujuan || {};
  cek(str(T.kenapa, 40), 'tujuan.kenapa kosong/terlalu pendek');
  rentang(T.bisa, 3, 5, 'tujuan.bisa');
  (T.bisa || []).forEach((x, i) => cek(str(x, 15), `tujuan.bisa[${i}] kosong`));
  cek(str(T.hasil, 15), 'tujuan.hasil kosong');
  cek(typeof T.bekal === 'string', 'tujuan.bekal harus teks');

  rentang(A.singkatan, 3, 40, 'singkatan');
  const sing = new Set();
  (A.singkatan || []).forEach((x, i) => {
    cek(str(x.s) && str(x.p, 3) && str(x.a, 10), `singkatan[${i}] harus punya s, p, a`);
    if (x.s) { cek(!sing.has(x.s), `singkatan "${x.s}" ganda`); sing.add(x.s); }
  });
  rentang(A.kata, 6, 14, 'kata');
  (A.kata || []).forEach((x, i) => cek(str(x.t) && str(x.a, 10) && str(x.contoh, 10), `kata[${i}] harus punya t, a, contoh`));

  rentang(A.teori, 3, 5, 'teori');
  (A.teori || []).forEach((x, i) => {
    cek(str(x.nama, 3) && str(x.inti, 10) && str(x.jelas, 60) && str(x.analogi, 20), `teori[${i}] harus punya nama, inti, jelas, analogi`);
    cek(x.rumus === undefined || typeof x.rumus === 'string', `teori[${i}].rumus harus teks`);
  });

  cek(Array.isArray(A.inti) && A.inti.length === nPd, `inti: harus ${nPd} butir, satu per pendalaman (ada ${Array.isArray(A.inti) ? A.inti.length : 0})`);
  (A.inti || []).forEach((x, i) => {
    cek(str(x.judul, 3) && str(x.poin, 15) && str(x.ingat, 10), `inti[${i}] harus punya judul, poin, ingat`);
    cek(str(x.jelas, 120) && kalimat(x.jelas) >= 3, `inti[${i}].jelas terlalu pendek (minimal 3 kalimat)`);
  });

  const P = A.peta || {};
  cek(str(P.baca, 40), 'peta.baca kosong');
  cek(Array.isArray(P.cabang) && P.cabang.length === nMap, `peta.cabang: harus ${nMap} butir, satu per cabang mind map`);
  (P.cabang || []).forEach((x, i) => cek(str(x, 20), `peta.cabang[${i}] kosong`));

  const K = A.kasus || {};
  cek(str(K.judul, 5) && str(K.cerita, 60) && str(K.tanya, 15) && str(K.jawaban, 20) && str(K.pelajaran, 15), 'kasus harus punya judul, cerita, tanya, jawaban, pelajaran');
  rentang(K.data, 2, 8, 'kasus.data');
  (K.data || []).forEach((x, i) => cek(Array.isArray(x) && x.length === 2 && str(x[0]) && str(x[1]), `kasus.data[${i}] harus [label, nilai]`));
  rentang(K.langkah, 4, 7, 'kasus.langkah');
  (K.langkah || []).forEach((x, i) => cek(str(x.t, 5) && str(x.isi, 15) && str(x.kenapa, 10), `kasus.langkah[${i}] harus punya t, isi, kenapa`));

  rentang(A.langkah, 6, 10, 'langkah');
  (A.langkah || []).forEach((x, i) => cek(str(x.t, 5) && str(x.cara, 30) && str(x.kenapa, 10) && str(x.hasil, 5), `langkah[${i}] harus punya t, cara, kenapa, hasil`));
  rentang(A.rangkuman, 5, 8, 'rangkuman');
  rentang(A.cek, 5, 8, 'cek');
  (A.cek || []).forEach((x, i) => cek(str(x.q, 10) && str(x.a, 10), `cek[${i}] harus punya q dan a`));

  // Gaya: teks polos, dan setiap singkatan yang dipakai sudah dijelaskan.
  const semua = teks({ ...A, kode: '' , singkatan: (A.singkatan || []).map(x => [x.p, x.a]) });
  const gabung = semua.join('\n');
  cek(!/<\/?[a-z][^>]*>|\*\*|^#|`/im.test(gabung), 'ada HTML/markdown; tulis teks polos');
  cek(!/simulator ujikom|simulasi ujikom/i.test(gabung), 'menyebut simulator ujikom yang sudah dihapus');
  const tanpa = new Set();
  for (const s of semua) {
    for (const m of s.matchAll(/(?<![\p{L}\d])([A-Z][A-Za-z0-9&]*[A-Z][A-Za-z0-9&]*)(?![\p{L}\d])/gu)) {
      const t = m[1];
      if (!BEBAS.has(t) && !sing.has(t) && !/^[A-Z][a-z]+$/.test(t)) tanpa.add(t);
    }
  }
  cek(!tanpa.size, `singkatan dipakai tanpa penjelasan: ${[...tanpa].slice(0, 15).join(', ')}`);
  return salah;
}

const kode = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(M).filter(k => /^[345]F\.\d\d$/.test(k)).sort();
let gagal = 0;
for (const k of kode) {
  const s = periksa(k);
  if (s.length) { gagal++; console.log(`✗ ${k}\n  - ${s.join('\n  - ')}`); }
}
console.log(gagal ? `\n${gagal} dari ${kode.length} berkas ajar belum lolos.` : `Semua ${kode.length} berkas ajar lolos.`);
process.exit(gagal ? 1 : 0);
