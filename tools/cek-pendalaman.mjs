// Pemeriksa materi pendalaman (per sub-bab) modul S6 Energy Audit Academy.
// Sumber yang diperiksa:
//   sertifikasi-energi/bank/<skema>-<unit>.json  (35 unit SKKNI + ujikom)
//   sertifikasi-energi/giz/NN.json               (17 modul panduan GIZ)
// Jalankan:
//   node tools/cek-pendalaman.mjs                       → semua berkas
//   node tools/cek-pendalaman.mjs giz/05.json bank/pv-003.json
//
// Bentuk satu bab:
//   { h, intinya, p:[{k,t}] 4–6, istilah?:[{t,d}], tabel?, contoh?{soal,langkah[],hasil},
//     tanpaHitung?:true, tips:[…] 1–3, cek:[{q,a}] 2–3 }
// Permintaan asalnya: materi dibuat lebih detail dan bahasanya mudah dimengerti —
// penjelasan bertahap (apa, mengapa, cara kerja, cara ukur/hitung, contoh lapangan),
// contoh hitung di tiap sub-bab teknis, ringkasan "Intinya" + cek pemahaman, dan
// tips lapangan Indonesia.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const teks = (v, min = 3) => typeof v === 'string' && v.trim().length >= min;
const arr = (v, a, b) => Array.isArray(v) && v.length >= a && v.length <= b;
const MEREK = /\b(Envisor|Qastill?|PLNlytics|MAGNETO|OctoAgent)\b/i;
const RUJUK_BUKU = /\b(tabel \d+|gambar \d+|figure \d+|table \d+)\b/i;
const FIGURE_REF = /\b(pada|perhatikan|lihat)\s+(gambar|grafik|diagram)\b|\b(gambar|grafik|diagram)\s+(di\s+)?(atas|bawah|samping|berikut)\b/i;
const GUMAM = /\b(wait[:,\s]|hmm+\b|actually,? let me|let me (re)?(compute|check|calculate)|scratch that|my bad|oops)\b/i;
// Rumus atau hitungan di teks → bab itu teknis dan wajib punya contoh hitung.
const RUMUS = /[=÷]|\s×\s/;

// Kalimat: dipisah titik/tanya/seru + spasi + huruf besar/angka/kutip.
export const kalimat = s => String(s).split(/(?<=[.!?])\s+(?=[A-Z0-9"“(])/).map(x => x.trim()).filter(Boolean);
const kata = s => String(s).split(/\s+/).filter(Boolean).length;

export function cekBab(b, label = 'bab') {
  const m = [];
  const L = x => m.push(`${label}: ${x}`);
  if (!b || typeof b !== 'object') return [`${label}: bukan objek`];
  if (!teks(b.h, 5)) L('judul h kosong');
  if (!teks(b.intinya, 60) || b.intinya.length > 360) L('intinya 60–360 karakter');
  else if (kalimat(b.intinya).length > 3) L('intinya maksimal 2–3 kalimat');
  if (!arr(b.p, 4, 6)) L('p harus 4–6 langkah penjelasan {k, t}');
  else {
    b.p.forEach((x, i) => {
      if (!x || typeof x !== 'object' || !teks(x.k, 3) || x.k.length > 48) L(`p#${i}: k (label langkah) 3–48 karakter`);
      if (!x || !teks(x.t, 160) || x.t.length > 1400) L(`p#${i}: t 160–1400 karakter`);
    });
    const semua = b.p.map(x => (x && x.t) || '').join(' ');
    if (semua.length < 1100) L(`p total ${semua.length} karakter, minimal 1.100`);
    const K = kalimat(semua);
    const rata = K.reduce((s, k) => s + kata(k), 0) / Math.max(1, K.length);
    if (rata > 21) L(`kalimat terlalu panjang: rata-rata ${rata.toFixed(1)} kata (maks 21)`);
    const panjang = K.filter(k => kata(k) > 42);
    if (panjang.length) L(`${panjang.length} kalimat > 42 kata, pecah jadi dua: "${panjang[0].slice(0, 80)}…"`);
  }
  if (b.istilah !== undefined && !(arr(b.istilah, 1, 8) && b.istilah.every(x => x && teks(x.t, 2) && x.t.length <= 60 && teks(x.d, 20) && x.d.length <= 320))) L('istilah 1–8 {t ≤ 60, d 20–320}');
  if (b.tabel !== undefined && !(b.tabel && arr(b.tabel.head, 2, 6) && arr(b.tabel.rows, 2, 14) && b.tabel.rows.every(r => Array.isArray(r) && r.length === b.tabel.head.length))) L('tabel head 2–6 kolom, rows 2–14 baris sama lebar');
  if (b.contoh !== undefined && !(b.contoh && teks(b.contoh.soal, 30) && arr(b.contoh.langkah, 2, 10) && b.contoh.langkah.every(x => teks(x, 5)) && teks(b.contoh.hasil, 10))) L('contoh {soal ≥ 30, langkah 2–10, hasil}');
  if (!b.contoh && b.tanpaHitung !== true) L('bab tanpa contoh hitung harus diberi tanpaHitung: true (bab non-teknis)');
  if (b.contoh && b.tanpaHitung) L('pilih salah satu: contoh atau tanpaHitung');
  if (b.tanpaHitung && RUMUS.test((b.p || []).map(x => (x && x.t) || '').join(' '))) L('teks memuat rumus (= ÷ ×) jadi bab ini teknis: beri contoh hitung');
  if (!arr(b.tips, 1, 3) || !b.tips.every(x => teks(x, 60) && x.length <= 480)) L('tips 1–3 butir, 60–480 karakter');
  if (!arr(b.cek, 2, 3) || !b.cek.every(x => x && teks(x.q, 20) && /\?$/.test(x.q.trim()) && teks(x.a, 40) && x.a.length <= 600)) L('cek 2–3 {q diakhiri "?", a 40–600}');
  const isi = JSON.stringify(b);
  if (MEREK.test(isi)) L(`merek terlarang: ${MEREK.exec(isi)[0]}`);
  if (RUJUK_BUKU.test(isi)) L(`jangan menunjuk tabel/gambar buku: "${RUJUK_BUKU.exec(isi)[0]}"`);
  if (FIGURE_REF.test(isi)) L(`jangan menunjuk gambar/grafik yang tidak ditampilkan: "${FIGURE_REF.exec(isi)[0]}"`);
  if (GUMAM.test(isi)) L('ada sisa catatan kerja (wait/hmm/let me…)');
  return m;
}

export function cekBerkas(rel) {
  const f = path.join(ROOT, 'sertifikasi-energi', rel);
  let D;
  try { D = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { return [`${rel}: JSON tidak sah — ${e.message}`]; }
  const P = D.pendalaman;
  if (!arr(P, 2, 14)) return [`${rel}: pendalaman 2–14 bab`];
  const m = [];
  P.forEach((b, i) => m.push(...cekBab(b, `${rel} bab#${i} "${String(b.h || '').slice(0, 40)}"`)));
  if (!P.some(b => b.contoh)) m.push(`${rel}: minimal satu bab punya contoh hitung`);
  return m;
}

export const semuaBerkas = () => [
  ...fs.readdirSync(path.join(ROOT, 'sertifikasi-energi/bank')).filter(f => f.endsWith('.json')).sort().map(f => `bank/${f}`),
  ...fs.readdirSync(path.join(ROOT, 'sertifikasi-energi/giz')).filter(f => /^\d\d\.json$/.test(f)).sort().map(f => `giz/${f}`)
];

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) {
  const pilih = process.argv.slice(2);
  const daftar = pilih.length ? pilih : semuaBerkas();
  let gagal = 0;
  for (const rel of daftar) {
    const m = cekBerkas(rel);
    if (m.length) { gagal++; console.log(`✗ ${rel} (${m.length} masalah)`); m.slice(0, 40).forEach(x => console.log('   ' + x)); }
    else console.log(`✓ ${rel}`);
  }
  console.log(gagal ? `\n${gagal} dari ${daftar.length} berkas bermasalah` : `\nSemua ${daftar.length} berkas lolos`);
  process.exit(gagal ? 1 : 0);
}
