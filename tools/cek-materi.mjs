// Pemeriksa materi per modul (data/materi/<kode>.json).
//   node tools/cek-materi.mjs               → semua modul; gagal bila ada yang belum bermateri
//   node tools/cek-materi.mjs --ada         → hanya berkas yang sudah ada
//   node tools/cek-materi.mjs 7A.01 7A.02   → modul tertentu
//
// Permintaan asalnya: "pastikan semua modul ada materinya lengkap", termasuk
// mind map. "Lengkap" diukur terhadap kuis modul itu sendiri: materi harus
// memuat bahan untuk menjawab setiap soalnya (lihat cakupan()).
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { kalimat } from './cek-pendalaman.mjs';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const DIR = path.join(ROOT, 'data/materi');
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const muat = (...f) => { const c = vm.createContext({ document: { getElementById: () => null, querySelector: () => null, querySelectorAll: () => [], addEventListener() {} }, addEventListener() {} }); c.window = c; f.forEach(x => vm.runInContext(rd(x), c, { filename: x })); return c; };

// Modul yang materinya ditulis per berkas: semua modul milik sendiri kecuali
// yang jalurnya punya berkas materi (S6, S24, S17) atau ada di materiModulKode.
export function daftarModul() {
  const c = muat('data/app-data.js'), out = [];
  for (const t in c.CURRICULUM) {
    const te = c.TRACK_EXTRA[t] || {};
    if (te.materi) continue;
    for (const m of c.CURRICULUM[t]) if (!m.bersama && !(te.materiModulKode || []).includes(m.code)) out.push({ ...m, asal: t });
  }
  return out;
}

// Soal yang mewakili kuis modul: kuis inti bila ada, selain itu 10 soal
// berbobot tertinggi dari bank modul (aturan yang sama dengan halaman kuis).
let BANK = null;
export function soalModul(kode) {
  if (!BANK) {
    const ls = d => fs.readdirSync(path.join(ROOT, d)).filter(f => f.endsWith('.js')).map(f => d + '/' + f);
    const c = muat('data/quiz-bank.js', 'data/quiz-bank-ext.js', ...ls('data/kuis'), ...ls('data/kuis-inti'));
    BANK = { inti: c.KUIS_INTI || {}, lain: [c.QUIZ_BANK || {}, c.QUIZ_BANK_EXT || {}, c.QUIZ_BANK_KUIS || {}] };
  }
  const inti = BANK.inti[kode];
  if (inti && inti.length) return inti;
  const w = { case: 4, calc: 4, svg: 3, pg: 2, theory: 2, tf: 1 };
  return BANK.lain.flatMap(b => b[kode] || []).map((q, i) => ({ q, i, s: (w[q.type || 'pg'] || 2) + (String(q.explain || '').length >= 120 ? 0.5 : 0) }))
    .sort((a, b) => b.s - a.s || a.i - b.i).slice(0, 10).map(x => x.q);
}

const teks = (v, a = 3, b = 1e9) => typeof v === 'string' && v.trim().length >= a && v.length <= b;
const arr = (v, a, b) => Array.isArray(v) && v.length >= a && v.length <= b;
const semuaTeks = v => v == null ? '' : typeof v === 'string' ? v : Array.isArray(v) ? v.map(semuaTeks).join(' \n') : typeof v === 'object' ? Object.values(v).map(semuaTeks).join(' \n') : String(v);
const MEREK = /\b(Envisor|Qastill?|PLNlytics|MAGNETO|OctoAgent)\b/i;
const GUMAM = /\b(wait[:,\s]|hmm+\b|actually,? let me|let me (re)?(compute|check|calculate)|scratch that|oops|TODO|lorem ipsum)\b/i;
const RUJUK = /\b(tabel \d+|gambar \d+)\b|\b(pada|perhatikan|lihat)\s+(gambar|grafik|diagram)\b|\b(gambar|grafik|diagram|tabel)\s+(di\s+)?(atas|bawah|samping|berikut)\b/i;
const KUIS = /\b(soal kuis|kuis ini|pilihan [A-D]\b|opsi [A-D]\b|jawaban [A-D]\b)/i;
const KLISE = /(di era (modern|digital)|tidak dapat dipungkiri|sangatlah penting|merupakan hal yang (sangat )?penting|modul ini (akan )?(membahas|mempelajari))/i;

const STOP = new Set(('yang dan di ke dari untuk dengan pada ini itu atau adalah dalam tidak akan oleh sebagai juga lebih bisa dapat harus agar karena jika bila saat setiap tiap satu dua tiga para secara antara serta hanya sudah belum maka sehingga kita anda mereka yaitu misalnya contoh seperti lain bahwa telah masih ada apa mana sama hal cara jadi tetap perlu boleh punya tanpa atas bawah ketika sebelum sesudah setelah namun tetapi tapi pun lalu kemudian semua seluruh banyak sedikit besar kecil benar salah tepat keliru opsi pilihan jawaban pertanyaan soal justru bukan padahal berarti artinya').split(' '));
const akar = w => w.length > 5 ? w.replace(/^(meng|meny|mem|men|me|peng|peny|pem|pen|ber|ter|per|di|ke|se)(?=[a-z]{4,})/, '').replace(/(kannya|annya|kan|nya|an|i)$/, '').slice(0, 7) : w;
const token = s => (String(s || '').replace(/<[^>]+>/g, ' ').toLowerCase().match(/[a-zà-ÿ][a-zà-ÿ0-9₂]*/g) || []).filter(w => w.length >= 3 && !STOP.has(w)).map(akar);
// Bagian kata isi (jawaban benar + pertanyaan + pembahasan) yang juga ada di materi.
export function cakupan(D, soal) {
  const ada = new Set(token(semuaTeks(D)));
  return soal.map(q => {
    const benar = q.type === 'tf' ? '' : (q.opts || [])[q.a] || '';
    const t = new Set(token(q.q + ' ' + benar + ' ' + (q.explain || '')));
    if (!t.size) return 1;
    let n = 0; t.forEach(x => { if (ada.has(x)) n++; });
    return n / t.size;
  });
}
export const MIN_CAKUPAN = 0.6, MIN_RATA = 0.72;

export function cekModul(D, M, soal) {
  const m = [];
  if (!D || typeof D !== 'object') return ['bukan objek'];
  if (D.kode !== M.code) m.push(`kode harus "${M.code}"`);
  if (D.judul !== M.title) m.push(`judul harus persis "${M.title}"`);
  if (!teks(D.ringkas, 250, 700)) m.push('ringkas 250–700 karakter');
  if (!teks(D.analogi, 80, 420)) m.push('analogi 80–420 karakter');
  if (!arr(D.tujuan, 3, 4) || !D.tujuan.every(x => teks(x, 25, 180))) m.push('tujuan 3–4 butir, 25–180 karakter');
  const p = D.map || {};
  if (!teks(p.c, 5, 60) || !arr(p.b, 5, 5)) m.push('map: c 5–60 karakter dan tepat 5 cabang');
  else p.b.forEach((b, i) => {
    if (!teks(b.t, 3, 34)) m.push(`map cabang ${i + 1}: t 3–34 karakter`);
    if (!arr(b.l, 3, 3) || !b.l.every(x => teks(x, 3, 48))) m.push(`map cabang ${i + 1}: l tepat 3 butir, maks 48 karakter`);
    if (!teks(b.d, 40, 260)) m.push(`map cabang ${i + 1}: d 40–260 karakter`);
  });
  if (!arr(D.bab, 3, 4)) m.push('bab 3–4');
  else {
    D.bab.forEach((b, i) => {
      const L = x => m.push(`bab ${i + 1}: ${x}`);
      if (!teks(b.h, 5, 90)) L('h 5–90 karakter');
      if (!teks(b.intinya, 60, 360)) L('intinya 60–360 karakter');
      if (!arr(b.p, 3, 5) || !b.p.every(x => x && teks(x.k, 3, 48) && teks(x.t, 140, 900))) L('p 3–5 butir {k 3–48, t 140–900 karakter}');
      else {
        const s = b.p.map(x => x.t).join(' ');
        if (s.length < 600) L(`p total ${s.length} karakter, minimal 600`);
        const K = kalimat(s), w = k => k.split(/\s+/).length;
        if (K.reduce((n, k) => n + w(k), 0) / K.length > 22) L('kalimat terlalu panjang, rata-rata maksimal 22 kata');
      }
      if (b.istilah !== undefined && !(arr(b.istilah, 1, 6) && b.istilah.every(x => x && teks(x.t, 2, 60) && teks(x.d, 20, 320)))) L('istilah 1–6 {t, d 20–320}');
      if (b.tabel !== undefined && !(b.tabel && arr(b.tabel.head, 2, 5) && arr(b.tabel.rows, 2, 10) && b.tabel.rows.every(r => Array.isArray(r) && r.length === b.tabel.head.length && r.every(c => teks(String(c), 1))))) L('tabel head 2–5 kolom, rows 2–10 baris sama lebar');
      if (b.contoh !== undefined && !(b.contoh && teks(b.contoh.soal, 60) && arr(b.contoh.langkah, 2, 8) && b.contoh.langkah.every(x => teks(x, 10)) && teks(b.contoh.hasil, 20))) L('contoh {soal ≥ 60, langkah 2–8, hasil ≥ 20}');
      if (!arr(b.cek, 1, 3) || !b.cek.every(x => x && teks(x.q, 20) && /\?$/.test(x.q.trim()) && teks(x.a, 40, 600))) L('cek 1–3 {q diakhiri "?", a 40–600}');
    });
    if (D.bab.filter(b => b.istilah).length < 2) m.push('minimal 2 bab punya istilah');
    if (!D.bab.some(b => b.tabel)) m.push('minimal satu bab punya tabel');
    if (!D.bab.some(b => b.contoh)) m.push('minimal satu bab punya contoh');
    if (soal.some(q => q.type === 'calc') && !D.bab.some(b => b.contoh && !b.contoh.kasus)) m.push('kuis punya soal hitungan: minimal satu contoh hitung (contoh tanpa kasus: true)');
  }
  if (!arr(D.kunci, 3, 6) || !D.kunci.every(x => teks(x, 20, 320))) m.push('kunci 3–6 butir, 20–320 karakter');
  if (!arr(D.praktik, 4, 6) || !D.praktik.every(x => teks(x, 25, 320))) m.push('praktik 4–6 langkah, 25–320 karakter');
  if (!arr(D.salah, 3, 4) || !D.salah.every(x => teks(x, 25, 320))) m.push('salah 3–4 butir, 25–320 karakter');
  if (!teks(D.sumber, 20, 600)) m.push('sumber 20–600 karakter');
  const isi = semuaTeks(D);
  if (isi.length < 6000) m.push(`isi ${isi.length} karakter, minimal 6.000`);
  // judul mengikuti katalog apa adanya, jadi larangan merek hanya untuk isi
  const merek = MEREK.exec(semuaTeks({ ...D, judul: '' }));
  if (merek) m.push(`merek terlarang: "${merek[0]}"`);
  for (const [nama, re] of [['sisa catatan kerja', GUMAM], ['menunjuk gambar/tabel', RUJUK], ['menyebut kuis atau huruf opsi', KUIS], ['kalimat klise', KLISE], ['tag HTML', /<\/?[a-z][^>]*>/i], ['karakter bukan Latin', /[\u0400-\u04ff\u0600-\u06ff\u3040-\u30ff\u4e00-\u9fff]/]]) if (re.test(isi)) m.push(`${nama}: "${re.exec(isi)[0]}"`);
  const c = cakupan(D, soal), rata = c.reduce((a, b) => a + b, 0) / (c.length || 1);
  c.forEach((x, i) => { if (x < MIN_CAKUPAN) m.push(`soal ${i + 1} belum dibahas (cakupan ${Math.round(x * 100)}%): "${String(soal[i].q).slice(0, 90)}"`); });
  if (rata < MIN_RATA) m.push(`cakupan kuis rata-rata ${Math.round(rata * 100)}%, minimal ${MIN_RATA * 100}%`);
  return m;
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) {
  const pilih = process.argv.slice(2).filter(a => !a.startsWith('--')), hanyaAda = process.argv.includes('--ada');
  const semua = daftarModul(), kode = new Set(semua.map(m => m.code));
  let salah = 0, ok = 0, belum = 0;
  const lapor = (k, m) => { salah++; console.log(`✗ ${k}`); m.slice(0, 14).forEach(x => console.log('   ' + x)); };
  pilih.filter(k => !kode.has(k)).forEach(k => lapor(k, ['kode tidak ada di daftar modul']));
  if (!pilih.length) fs.readdirSync(DIR).filter(f => f.endsWith('.json') && !kode.has(f.slice(0, -5))).forEach(f => lapor(f, ['berkas tanpa modul']));
  const paragraf = new Map();
  for (const M of semua.filter(m => !pilih.length || pilih.includes(m.code))) {
    const f = path.join(DIR, M.code + '.json');
    if (!fs.existsSync(f)) { if (!hanyaAda) { belum++; if (belum <= 20) lapor(M.code, ['belum ada materi']); else salah++; } continue; }
    let D; try { D = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { lapor(M.code, ['JSON tidak sah: ' + e.message]); continue; }
    const m = cekModul(D, M, soalModul(M.code));
    (D.bab || []).forEach(b => (b.p || []).forEach(x => { const k = String(x && x.t).toLowerCase().replace(/\s+/g, ' '); if (paragraf.has(k)) m.push(`paragraf sama persis dengan ${paragraf.get(k)}`); else paragraf.set(k, M.code); }));
    if (m.length) lapor(M.code, m); else ok++;
  }
  console.log(`${ok} modul lolos, ${salah} bermasalah${belum ? ` (${belum} belum ada materi)` : ''}.`);
  process.exit(salah ? 1 : 0);
}
