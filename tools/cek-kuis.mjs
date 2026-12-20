// Pemeriksa bank soal per Academy (data/kuis/<jalur>.js dan berkas sumber JSON).
//
// Dipakai dua cara:
//   node tools/cek-kuis.mjs                      → periksa semua data/kuis/*.js
//   node tools/cek-kuis.mjs --dir DIR [--kerja kerja.json]
//        → periksa berkas sumber DIR/<jalur>/<kode>.json (satu modul satu berkas);
//          dengan --kerja, juga pastikan setiap modul di daftar kerja sudah ada
//          dan jumlah soalnya memenuhi `perlu`.
//
// Aturan yang ditegakkan sama dengan tests/quiz-coverage, quiz-integrity, dan
// quiz-kejelasan, ditambah dua aturan mutu yang hanya masuk akal untuk soal
// baru: tidak ada opsi "semua benar" sejenisnya, dan kunci jawaban tidak boleh
// condong menjadi opsi terpanjang (peserta bisa lulus dengan memilih opsi
// paling panjang tanpa membaca soal).
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const TIPE = new Set(['pg', 'theory', 'calc', 'tf', 'case']);
const DOCUMENT_TERMS = /gambar (sld|as[- ]?built|kerja|teknik|rencana|instalasi)\b|\bgambar \d|menggambar\b|penggambaran\b/i;
const FIGURE_REF = /\b(pada|perhatikan|berdasarkan|dari|di|dalam)\s+(gambar|grafik|diagram|skema)\b|\b(gambar|grafik|diagram|skema)\s+di\s+(atas|bawah|samping)\b/i;
const GUMAM = /\b(wait[:,\s]|hmm+\b|actually,? let me|let me (re)?(compute|check|calculate)|scratch that|my bad|oops)\b/i;
const HURUF = /\b(?:[Jj]awaban|[Oo]psi|[Pp]ilihan)\s+[A-D]\b/;
const NILAI_DI_OPSI = /\((sangat\s+)?(aman|benar|salah|tepat|keliru|berbahaya|ideal)\)/i;
const MEREK = /\b(Envisor|Qastill?|PLNlytics|MAGNETO|OctoAgent)\b/i;
const KODE_LEVEL = /\bL[1-6]\b/;
const OPSI_MALAS = /^(semua (jawaban |opsi |pilihan )?(di atas )?(benar|salah)|tidak ada (jawaban |opsi )?yang benar|[a-d] dan [a-d] benar|semua di atas|none of the above|all of the above)\.?$/i;
const PLACEHOLDER = /^\s*(random|none|same|skip|always|never)\s*$/i;

export function cekSoal(q, di) {
  const m = [];
  if (!q || typeof q !== 'object') return [`${di}: bukan objek soal`];
  if (!TIPE.has(q.type)) m.push(`${di}: type "${q.type}" tidak dikenal (pakai pg/calc/tf/case)`);
  const teks = String(q.q || '').trim();
  if (teks.length < 20) m.push(`${di}: batang soal terlalu pendek`);
  if (/:$/.test(teks)) m.push(`${di}: batang soal berakhir titik dua`);
  if (!Array.isArray(q.opts)) { m.push(`${di}: opts bukan array`); return m; }
  if (q.type === 'tf') {
    if (q.opts.length !== 2 || q.opts[0] !== 'BENAR' || q.opts[1] !== 'SALAH') m.push(`${di}: soal tf harus opts ["BENAR","SALAH"]`);
  } else if (q.opts.length !== 4) m.push(`${di}: soal non-tf harus tepat 4 opsi`);
  const norm = q.opts.map(o => String(o).trim().toLowerCase());
  if (new Set(norm).size !== norm.length) m.push(`${di}: ada opsi kembar`);
  if (norm.some(o => !o)) m.push(`${di}: ada opsi kosong`);
  q.opts.forEach(o => {
    const s = String(o).trim();
    if (OPSI_MALAS.test(s)) m.push(`${di}: opsi malas "${s}"`);
    if (PLACEHOLDER.test(s)) m.push(`${di}: opsi placeholder "${s}"`);
    if (NILAI_DI_OPSI.test(s)) m.push(`${di}: opsi menyelipkan penilaian "${s.slice(0, 40)}"`);
  });
  if (!Number.isInteger(q.a) || q.a < 0 || q.a >= q.opts.length) m.push(`${di}: kunci a di luar rentang`);
  const ex = String(q.explain || '').trim();
  if (ex.length < 60) m.push(`${di}: pembahasan terlalu pendek (min 60 karakter)`);
  if (GUMAM.test(ex)) m.push(`${di}: pembahasan memuat gumaman model`);
  if (HURUF.test(ex)) m.push(`${di}: pembahasan merujuk huruf opsi`);
  const h = String(q.hint || '').trim();
  if (h.length < 15) m.push(`${di}: hint wajib (min 15 karakter)`);
  const hl = h.toLowerCase();
  if (hl.length > 25 && ex.toLowerCase().includes(hl)) m.push(`${di}: hint menyalin pembahasan`);
  const benar = Number.isInteger(q.a) ? String(q.opts[q.a] || '').trim().toLowerCase() : '';
  if (q.type !== 'tf' && benar.length > 12 && hl.includes(benar)) m.push(`${di}: hint menyebut jawaban benar`);
  if (q.type === 'calc' && !(typeof q.calc === 'string' && q.calc.trim().length >= 3)) m.push(`${di}: soal calc wajib punya field calc (rumus)`);
  if (q.type === 'case' && !(typeof q.caseText === 'string' && q.caseText.trim().length >= 60)) m.push(`${di}: soal case wajib punya caseText (min 60 karakter)`);
  const semua = [teks, q.caseText || '', ex, h].concat(q.opts).join(' ');
  if (MEREK.test(semua)) m.push(`${di}: menyebut nama perusahaan/orang penyusun`);
  if (KODE_LEVEL.test(teks)) m.push(`${di}: batang soal memuat kode level internal`);
  if (/\bundefined\b|\bNaN\b|\[object Object\]/.test(semua)) m.push(`${di}: ada sisa undefined/NaN`);
  if (/<[a-z][^>]*>/i.test(semua)) m.push(`${di}: jangan memakai tag HTML`);
  for (const f of ['q', 'caseText', 'explain']) {
    const v = String(q[f] || '').replace(DOCUMENT_TERMS, ' ');
    if (!q.svg && FIGURE_REF.test(v)) m.push(`${di}: ${f} menunjuk gambar/diagram yang tidak ada`);
  }
  return m;
}

// Kunci jawaban yang condong ke opsi terpanjang, dihitung per kelompok soal.
export function cekCondong(daftar, label) {
  const pg = daftar.filter(q => q && q.type !== 'tf' && Array.isArray(q.opts) && q.opts.length === 4);
  if (pg.length < 8) return [];
  // Koreksi yang kebablasan sama buruknya: kalau kunci selalu opsi terpendek,
  // peserta cukup memilih opsi paling pendek.
  let terpanjang = 0, terpendek = 0;
  for (const q of pg) {
    const len = q.opts.map(o => String(o).length);
    const max = Math.max(...len), min = Math.min(...len);
    if (len[q.a] === max && len.filter(x => x === max).length === 1) terpanjang++;
    if (len[q.a] === min && len.filter(x => x === min).length === 1) terpendek++;
  }
  const r = terpanjang / pg.length, s = terpendek / pg.length;
  const m = [];
  if (r > 0.4) m.push(`${label}: ${(r * 100).toFixed(0)}% kunci jawaban adalah opsi terpanjang (batas 40%) — samakan panjang opsi`);
  if (s > 0.4) m.push(`${label}: ${(s * 100).toFixed(0)}% kunci jawaban adalah opsi terpendek (batas 40%) — samakan panjang opsi`);
  return m;
}

export function cekModul(kode, daftar, adaLama = []) {
  const m = [];
  if (!Array.isArray(daftar)) return [`${kode}: isi berkas harus array soal`];
  daftar.forEach((q, i) => m.push(...cekSoal(q, `${kode}#${i}`)));
  const kunci = s => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const lihat = new Set(adaLama.map(kunci));
  daftar.forEach((q, i) => {
    const k = kunci(q && q.q);
    if (lihat.has(k)) m.push(`${kode}#${i}: soal kembar (dengan soal lain atau soal lama)`);
    lihat.add(k);
  });
  // Condong panjang juga diperiksa per modul: satu kuis disajikan dari satu
  // modul, jadi kalau lebih dari separuh kuncinya opsi terpanjang (atau
  // terpendek), peserta bisa lulus modul itu dengan menebak dari panjang opsi
  // walaupun rata-rata satu Academy terlihat seimbang.
  {
    const pg = daftar.filter(q => q && q.type !== 'tf' && Array.isArray(q.opts) && q.opts.length === 4);
    if (pg.length >= 6) {
      let pj = 0, pd = 0;
      for (const q of pg) {
        const len = q.opts.map(o => String(o).length);
        const max = Math.max(...len), min = Math.min(...len);
        if (len[q.a] === max && len.filter(x => x === max).length === 1) pj++;
        if (len[q.a] === min && len.filter(x => x === min).length === 1) pd++;
      }
      if (pj * 2 > pg.length) m.push(`${kode}: ${pj} dari ${pg.length} kunci adalah opsi terpanjang — samakan panjang opsi`);
      if (pd * 2 > pg.length) m.push(`${kode}: ${pd} dari ${pg.length} kunci adalah opsi terpendek — samakan panjang opsi`);
    }
  }
  const tf = daftar.filter(q => q && q.type === 'tf');
  if (tf.length > 3) m.push(`${kode}: soal benar/salah maksimal 3 per modul`);
  if (tf.length >= 2 && (tf.every(q => q.a === 0) || tf.every(q => q.a === 1))) m.push(`${kode}: kunci soal benar/salah jangan semuanya sama`);
  return m;
}

function muatJs(file) {
  const ctx = vm.createContext({}); ctx.window = ctx; ctx.globalThis = ctx;
  vm.runInContext(fs.readFileSync(file, 'utf8'), ctx, { filename: file });
  return ctx.window.QUIZ_BANK_KUIS || {};
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname);
if (isMain) {
  const arg = process.argv.slice(2);
  const ambil = k => { const i = arg.indexOf(k); return i >= 0 ? arg[i + 1] : null; };
  const dir = ambil('--dir'), kerjaF = ambil('--kerja');
  const masalah = [];
  let nModul = 0, nSoal = 0;
  if (dir) {
    const kerja = kerjaF ? JSON.parse(fs.readFileSync(kerjaF, 'utf8')) : null;
    const daftarKerja = kerja ? (Array.isArray(kerja) ? kerja : Object.entries(kerja).flatMap(([t, v]) => v.modul.map(x => ({ ...x, t })))) : null;
    const semuaSoal = [];
    if (daftarKerja) {
      for (const w of daftarKerja) {
        const f = path.join(dir, w.t, w.code + '.json');
        if (!fs.existsSync(f)) { masalah.push(`${w.code}: berkas belum ada (${f})`); continue; }
        let isi; try { isi = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { masalah.push(`${w.code}: JSON tidak valid — ${e.message}`); continue; }
        nModul++; nSoal += isi.length; semuaSoal.push(...isi);
        if (isi.length < w.perlu) masalah.push(`${w.code}: baru ${isi.length} soal, perlu ${w.perlu}`);
        masalah.push(...cekModul(w.code, isi, w.ada || []));
      }
    } else {
      for (const t of fs.readdirSync(dir)) {
        const d = path.join(dir, t); if (!fs.statSync(d).isDirectory()) continue;
        for (const f of fs.readdirSync(d).filter(x => x.endsWith('.json'))) {
          let isi; try { isi = JSON.parse(fs.readFileSync(path.join(d, f), 'utf8')); } catch (e) { masalah.push(`${f}: JSON tidak valid — ${e.message}`); continue; }
          nModul++; nSoal += isi.length; semuaSoal.push(...isi);
          masalah.push(...cekModul(f.replace(/\.json$/, ''), isi));
        }
      }
    }
    masalah.push(...cekCondong(semuaSoal, 'kelompok ini'));
  } else {
    const d = 'data/kuis';
    for (const f of fs.readdirSync(d).filter(x => x.endsWith('.js'))) {
      const bank = muatJs(path.join(d, f));
      const semua = [];
      for (const [kode, isi] of Object.entries(bank)) { nModul++; nSoal += isi.length; semua.push(...isi); masalah.push(...cekModul(kode, isi)); }
      masalah.push(...cekCondong(semua, f));
    }
  }
  if (masalah.length) {
    console.error(`${masalah.length} masalah:`);
    masalah.slice(0, 60).forEach(x => console.error('  - ' + x));
    if (masalah.length > 60) console.error(`  … dan ${masalah.length - 60} lagi`);
    process.exit(1);
  }
  console.log(`OK: ${nModul} modul, ${nSoal} soal lolos pemeriksaan`);
}
