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
// Jalur S24 (ISO): materinya di data/materi-iso.js, tetapi pemeriksa membaca
// sumbernya (sertifikasi-energi/iso/<kode>.json) bila ada, supaya berkas ajar
// bisa diperiksa sebelum tools/build-materi-s6.mjs dijalankan dan tidak
// dibandingkan dengan hasil rakitan yang sudah usang.
const fIso = path.join(ROOT, 'data/materi-iso.js');
if (fs.existsSync(fIso)) vm.runInContext(fs.readFileSync(fIso, 'utf8'), ctx);
const M = ctx.MATERI_S6 || {};
const ISO_DIR = path.join(ROOT, 'sertifikasi-energi/iso');
const ISO_KODE = fs.existsSync(path.join(ISO_DIR, 'paket.json')) ? JSON.parse(fs.readFileSync(path.join(ISO_DIR, 'paket.json'), 'utf8')).modul.map(m => m.kode) : [];
for (const k of ISO_KODE) {
  const f = path.join(ISO_DIR, k + '.json');
  if (fs.existsSync(f)) { try { M[k] = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { /* dilaporkan tools/cek-iso.mjs */ } }
}

// Satuan dan simbol yang lazim, boleh dipakai tanpa entri singkatan.
const BEBAS = new Set(['GJ', 'MJ', 'TJ', 'MWh', 'GWh', 'MW', 'GW', 'MVA', 'CO2', 'tCO2', 'kgCO2', 'tCO2e', 'NO', 'OK', 'PV', 'DC', 'AC', 'PT', 'CV', 'II', 'III', 'IV', 'VI', 'VII', 'VIII', 'IX', 'XI', 'XII']);

const teks = v => typeof v === 'string' ? [v] : Array.isArray(v) ? v.flatMap(teks) : v && typeof v === 'object' ? Object.values(v).flatMap(teks) : [];
const str = (v, min = 1) => typeof v === 'string' && v.trim().length >= min;
// Poin berlabel {k, t}: satu gagasan per poin, label pendek (1–5 kata).
const poin = (arr, a, b, nama, cek) => {
  cek(Array.isArray(arr) && arr.length >= a && arr.length <= b, `${nama}: harus daftar poin ${a}–${b} butir (ada ${Array.isArray(arr) ? arr.length : 'bukan daftar'})`);
  (Array.isArray(arr) ? arr : []).forEach((x, i) => {
    cek(x && str(x.k, 2) && x.k.length <= 40 && x.k.trim().split(/\s+/).length <= 5, `${nama}[${i}].k harus label pendek (1–5 kata)`);
    cek(x && str(x.t, 8) && x.t.length <= 260, `${nama}[${i}].t harus satu gagasan (8–260 huruf)`);
  });
};
// Judul formal: setiap kata diawali huruf besar kecuali kata tugas (Judul Bab
// gaya akademik), dan tanpa sapaan "kamu".
const TUGAS = new Set('dan atau di ke dari yang untuk pada dengan sebagai dalam terhadap oleh serta tentang per bagi antara secara tanpa melalui menurut hingga sampai sebelum sesudah setelah saat ketika selama agar supaya karena bila jika akibat vs dan/atau'.split(' '));
const judulFormal = s => typeof s === 'string' && !/\bkamu\b/i.test(s) && s.split(/\s+/).every((w, i) => {
  const h = w.replace(/^[("“'«·–-]+/, '');
  if (!h || !/^\p{L}/u.test(h)) return true;
  if (/^\p{Lu}/u.test(h)) return true;
  if (i > 0 && TUGAS.has(h.toLowerCase().replace(/[,:;)]+$/, ''))) return true;
  return /[\p{Lu}\d/³²·%]/u.test(h) || h.replace(/[,:;)]+$/, '').length <= 2;
});

// Contoh hasil: tabel isian nyata {judul?, tabel: {head, rows}, catatan?}.
const tabelContoh = (C, nama, cek) => {
  cek(C && typeof C === 'object', `${nama} wajib (contoh hasil berupa tabel)`);
  const T = (C || {}).tabel || {};
  cek(Array.isArray(T.head) && T.head.length >= 2 && T.head.length <= 5 && T.head.every(h => str(h)), `${nama}.tabel.head harus 2–5 kolom`);
  cek(Array.isArray(T.rows) && T.rows.length >= 2 && T.rows.length <= 8 && T.rows.every(r => Array.isArray(r) && r.length === (T.head || []).length && r.every(v => str(v))), `${nama}.tabel.rows harus 2–8 baris selebar head`);
  cek(!C || C.catatan === undefined || str(C.catatan, 8), `${nama}.catatan kosong`);
  cek(!C || C.judul === undefined || str(C.judul, 3), `${nama}.judul kosong`);
};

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
  poin(T.kenapa, 2, 4, 'tujuan.kenapa', cek);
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
    cek(str(x.nama, 3) && str(x.inti, 10) && str(x.analogi, 20), `teori[${i}] harus punya nama, inti, analogi`);
    cek(x.jelas === undefined, `teori[${i}].jelas (narasi) harus diganti butir`);
    cek(judulFormal(x.nama), `teori[${i}].nama belum judul formal: "${x.nama}"`);
    poin(x.butir, 3, 6, `teori[${i}].butir`, cek);
    cek(x.rumus === undefined || typeof x.rumus === 'string', `teori[${i}].rumus harus teks`);
  });

  cek(Array.isArray(A.inti) && A.inti.length === nPd, `inti: harus ${nPd} butir, satu per pendalaman (ada ${Array.isArray(A.inti) ? A.inti.length : 0})`);
  (A.inti || []).forEach((x, i) => {
    cek(str(x.judul, 3) && str(x.poin, 15) && str(x.ingat, 10), `inti[${i}] harus punya judul, poin, ingat`);
    cek(x.jelas === undefined, `inti[${i}].jelas (narasi) harus diganti butir`);
    cek(judulFormal(x.judul), `inti[${i}].judul belum judul formal: "${x.judul}"`);
    poin(x.butir, 3, 8, `inti[${i}].butir`, cek);
    // Perumpamaan wajib di setiap topik: gambaran sehari-hari, 1–2 kalimat.
    cek(str(x.analogi, 20) && x.analogi.length <= 320, `inti[${i}].analogi wajib (perumpamaan sehari-hari, 20–320 huruf)`);
    // Studi kasus wajib: soal → penyelesaian → hasil → contoh hasil (tabel nyata).
    // Soal, langkah, dan hasil boleh diambil dari contoh hitung pendalaman.
    const S = Object.assign({}, ((L.pendalaman || [])[i] || {}).contoh || {}, x.studi || {});
    cek(x.studi && typeof x.studi === 'object', `inti[${i}].studi wajib (studi kasus dan contoh hasil)`);
    cek(str(S.soal, 30), `inti[${i}].studi.soal kosong (dan pendalaman tidak punya contoh hitung)`);
    cek(Array.isArray(S.langkah) && S.langkah.length >= 2 && S.langkah.length <= 8 && S.langkah.every(t => str(t, 8)), `inti[${i}].studi.langkah harus 2–8 langkah`);
    cek(str(S.hasil, 15), `inti[${i}].studi.hasil kosong`);
    tabelContoh(S.keluaran, `inti[${i}].studi.keluaran`, cek);
  });

  const P = A.peta || {};
  poin(P.baca, 2, 5, 'peta.baca', cek);
  if (P.urutan !== undefined) {
    const U = P.urutan || {};
    cek(judulFormal(U.judul), `peta.urutan.judul belum judul formal: "${U.judul}"`);
    cek(Array.isArray(U.langkah) && U.langkah.length >= 3 && U.langkah.length <= 9, 'peta.urutan.langkah harus 3–9 langkah');
    (U.langkah || []).forEach((x, i) => cek(str(x.k, 3) && str(x.t, 10) && str(x.hasil, 5) && (x.klausul === undefined || str(x.klausul, 2)), `peta.urutan.langkah[${i}] harus punya k, t, hasil`));
  }
  cek(Array.isArray(P.cabang) && P.cabang.length === nMap, `peta.cabang: harus ${nMap} butir, satu per cabang mind map`);
  (P.cabang || []).forEach((x, i) => cek(str(x, 20), `peta.cabang[${i}] kosong`));

  const K = A.kasus || {};
  cek(str(K.judul, 5) && str(K.tanya, 15) && str(K.jawaban, 20), 'kasus harus punya judul, tanya, jawaban');
  cek(judulFormal(K.judul), `kasus.judul belum judul formal: "${K.judul}"`);
  poin(K.cerita, 2, 6, 'kasus.cerita', cek);
  poin(K.pelajaran, 1, 3, 'kasus.pelajaran', cek);
  rentang(K.data, 2, 8, 'kasus.data');
  (K.data || []).forEach((x, i) => cek(Array.isArray(x) && x.length === 2 && str(x[0]) && str(x[1]), `kasus.data[${i}] harus [label, nilai]`));
  rentang(K.langkah, 4, 7, 'kasus.langkah');
  (K.langkah || []).forEach((x, i) => cek(str(x.t, 5) && str(x.isi, 15) && str(x.kenapa, 10), `kasus.langkah[${i}] harus punya t, isi, kenapa`));

  rentang(A.langkah, 6, 10, 'langkah');
  (A.langkah || []).forEach((x, i) => cek(str(x.t, 5) && str(x.cara, 30) && str(x.kenapa, 10) && str(x.hasil, 5), `langkah[${i}] harus punya t, cara, kenapa, hasil`));
  // Contoh hasil wajib: tabel isian nyata yang dihasilkan langkah itu.
  (A.langkah || []).forEach((x, i) => tabelContoh(x.contoh, `langkah[${i}].contoh`, cek));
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

const kode = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(M).filter(k => /^[345]F\.\d\d$/.test(k)).sort().concat(ISO_KODE);
let gagal = 0;
for (const k of kode) {
  const s = periksa(k);
  if (s.length) { gagal++; console.log(`✗ ${k}\n  - ${s.join('\n  - ')}`); }
}
console.log(gagal ? `\n${gagal} dari ${kode.length} berkas ajar belum lolos.` : `Semua ${kode.length} berkas ajar lolos.`);
process.exit(gagal ? 1 : 0);
