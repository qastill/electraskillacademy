// Pemeriksa berkas sumber modul praktik audit energi (GIZ Energy Audit Guidebook).
// Dipakai saat menulis atau mengubah sertifikasi-energi/giz/NN.json, sebelum
// tools/build-materi-s6.mjs dijalankan:
//   node tools/cek-giz.mjs            → periksa semua berkas
//   node tools/cek-giz.mjs 05 06      → periksa berkas tertentu
// Aturannya sama dengan tes kuis (quiz-coverage, quiz-integrity, quiz-kejelasan)
// dan tes visual materi, ditambah aturan khusus modul GIZ (30 soal, pendalaman
// per sub-bab, sumber halaman).
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const DIR = path.join(ROOT, 'sertifikasi-energi/giz');
const pilih = process.argv.slice(2);
const berkas = fs.readdirSync(DIR).filter(f => /^\d\d\.json$/.test(f)).filter(f => !pilih.length || pilih.includes(f.slice(0, 2))).sort();

const teks = (v, min = 3) => typeof v === 'string' && v.trim().length >= min;
const arr = (v, a, b) => Array.isArray(v) && v.length >= a && v.length <= b;
const JENIS_ALUR = new Set(['mulai', 'proses', 'putus', 'dok', 'selesai']);
const JENIS_SOAL = new Set(['konsep', 'hitung', 'kasus', 'prosedur']);
const GUMAM = /\b(wait[:,\s]|hmm+\b|actually,? let me|let me (re)?(compute|check|calculate)|scratch that|my bad|oops)\b/i;
const HURUF = /\b(?:[Jj]awaban|[Oo]psi|[Pp]ilihan)\s+[A-D]\b/;
const NILAI_DI_OPSI = /\((sangat\s+)?(aman|benar|salah|tepat|keliru|berbahaya|ideal)\)/i;
const MEREK = /\b(Envisor|Qastill?|PLNlytics|MAGNETO|OctoAgent)\b/i;
const KODE_LEVEL = /\bL[1-6]\b/;
const DOCUMENT_TERMS = /gambar (sld|as[- ]?built|kerja|teknik|rencana|instalasi)\b|\bgambar \d|menggambar\b|penggambaran\b/i;
const FIGURE_REF = /\b(pada|perhatikan|berdasarkan|dari|di|dalam)\s+(gambar|grafik|diagram|skema|tabel)\b|\b(gambar|grafik|diagram|skema|tabel)\s+(di\s+)?(atas|bawah|samping|berikut)\b/i;
const INDO_HINT = /\b(yang|dari|dengan|dan|atau|pada|untuk|adalah|tidak|akan|saat|jika|apa|berapa|bagaimana|mengapa|kapan|tiap|setiap|harus|boleh|lebih|kurang|kasus|seorang|sebuah|sebagai|antara|tentang|sebelum|sesudah|sehingga|karena|maka|menjadi|terjadi|dapat|berlaku|wajib)\b/i;
const PLACEHOLDER = /^(random|none|same|skip|always|never|semua benar|semua salah|tidak ada)$/i;
const RUJUK_BUKU = /\b(tabel \d+|gambar \d+|figure \d+|table \d+)\b/i;

let total = 0;
const semuaMasalah = [];
const stemGlobal = new Map();
for (const f of berkas) {
  const m = [];
  let D;
  try { D = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')); } catch (e) { semuaMasalah.push(`${f}: JSON tidak sah — ${e.message}`); continue; }
  const no = Number(f.slice(0, 2));
  if (D.no !== no) m.push(`no harus ${no}`);
  if (!teks(D.judul, 10) || D.judul.length > 90) m.push('judul 10–90 karakter');
  if (!teks(D.bab, 5)) m.push('bab kosong');
  if (!/^\d+(–\d+)?$/.test(String(D.halaman || ''))) m.push('halaman harus "a–b" (en dash) atau "a"');
  if (!arr(D.elemen, 3, 4) || !D.elemen.every(x => teks(x, 10))) m.push('elemen 3–4 butir');
  if (!teks(D.bukti, 30)) m.push('bukti ≥ 30 karakter');
  if (!arr(D.tujuan, 3, 4) || !D.tujuan.every(x => teks(x, 10))) m.push('tujuan 3–4 butir');
  if (!arr(D.konsep, 3, 4) || !D.konsep.every(x => teks(x, 250))) m.push('konsep 3–4 paragraf, masing-masing ≥ 250 karakter');
  const map = D.map || {};
  if (!teks(map.c, 5) || !arr(map.b, 5, 5) || !map.b.every(b => teks(b.t, 3) && b.t.length <= 34 && arr(b.l, 3, 3) && b.l.every(x => teks(x, 2) && x.length <= 48))) m.push('map: c + tepat 5 cabang {t ≤ 34 kar, l: 3 butir ≤ 48 kar}');
  if (!arr(D.kunci, 3, 6) || !D.kunci.every(x => teks(x, 15))) m.push('kunci 3–6 butir');
  if (!arr(D.praktik, 4, 6) || !D.praktik.every(x => teks(x, 15))) m.push('praktik 4–6 butir');
  if (!arr(D.salah, 3, 4) || !D.salah.every(x => teks(x, 15))) m.push('salah 3–4 butir');
  if (!arr(D.video, 1, 4) || !D.video.every(v => /^[\w-]{11}$/.test(v.id) && teks(v.t) && teks(v.ch, 2))) m.push('video 1–4 {id 11 kar, t, ch}');
  // pendalaman = satu bab per sub-bab buku
  const P = D.pendalaman;
  if (!arr(P, 2, 12)) m.push('pendalaman 2–12 bab');
  else {
    P.forEach((b, i) => {
      if (!teks(b.h, 5)) m.push(`pendalaman#${i}: judul kosong`);
      if (!arr(b.p, 1, 6) || !b.p.every(x => teks(x, 120))) m.push(`pendalaman#${i}: p 1–6 paragraf ≥ 120 karakter`);
      if (b.tabel && !(arr(b.tabel.head, 2, 6) && arr(b.tabel.rows, 2, 14) && b.tabel.rows.every(r => r.length === b.tabel.head.length))) m.push(`pendalaman#${i}: tabel head 2–6 kolom, rows 2–14 baris sama lebar`);
      if (b.contoh && !(teks(b.contoh.soal, 30) && arr(b.contoh.langkah, 2, 8) && teks(b.contoh.hasil, 10))) m.push(`pendalaman#${i}: contoh {soal, langkah 2–8, hasil}`);
      const isi = [b.h].concat(b.p || []).join(' ');
      if (RUJUK_BUKU.test(isi)) m.push(`pendalaman#${i}: jangan menunjuk tabel/gambar buku yang tidak ditampilkan — "${(RUJUK_BUKU.exec(isi) || [''])[0]}"`);
    });
    if (!P.some(b => b.tabel)) m.push('pendalaman: minimal satu bab punya tabel');
    if (!P.some(b => b.contoh)) m.push('pendalaman: minimal satu bab punya contoh kerja');
  }
  // visual
  const V = D.visual || {};
  if (!teks(V.analogi, 40)) m.push('visual.analogi ≥ 40 karakter');
  if (!arr(V.angka, 3, 4) || !V.angka.every(a => Array.isArray(a) && a.length === 3 && a.every(x => teks(x, 1)))) m.push('visual.angka 3–4 × [nilai, satuan, label]');
  for (const s of ['masuk', 'keluar']) if (!arr(V[s], 3, 3) || !V[s].every(x => teks(x))) m.push(`visual.${s} tepat 3 butir`);
  const A = V.alur;
  if (!arr(A, 6, 9)) m.push('visual.alur 6–9 simpul');
  else {
    if (A[0][0] !== 'mulai' || A[A.length - 1][0] !== 'selesai') m.push('alur: mulai di awal, selesai di akhir');
    if (A.filter(n => n[0] === 'mulai').length !== 1 || A.filter(n => n[0] === 'selesai').length !== 1) m.push('alur: tepat satu mulai dan satu selesai');
    if (!A.every(n => JENIS_ALUR.has(n[0]) && teks(n[1]))) m.push('alur: jenis simpul mulai/proses/putus/dok/selesai + teks');
    const pu = A.filter(n => n[0] === 'putus');
    if (!pu.length || !pu.every(p => /\?$/.test(p[1]) && teks(p[2], 10))) m.push('alur: ≥ 1 putus, teks diakhiri "?" dan cabang Tidak ≥ 10 karakter');
  }
  const G = V.grafik;
  if (!(G && teks(G.judul) && teks(G.satuan, 1) && teks(G.catatan, 10) && arr(G.data, 3, 6) && G.data.every(d => teks(d[0], 1) && Number.isFinite(d[1]) && d[1] > 0))) m.push('visual.grafik {judul, satuan, data 3–6 [label, angka > 0], catatan}');
  if (!arr(V.istilah, 4, 5) || !V.istilah.every(i => i.length === 2 && teks(i[0], 1) && teks(i[1], 10))) m.push('visual.istilah 4–5 × [istilah, definisi ≥ 10]');
  if (!Array.isArray(V.detail) || V.detail.length !== (map.b || []).length || !V.detail.every(x => teks(x, 15))) m.push('visual.detail sejajar cabang mind map, masing-masing ≥ 15 karakter');
  // soal
  const S = D.soal;
  if (!Array.isArray(S) || S.length !== 30) m.push(`soal harus tepat 30, ada ${Array.isArray(S) ? S.length : 0}`);
  else {
    const kunci = [0, 0, 0, 0];
    S.forEach((q, i) => {
      const di = `soal#${i}`;
      if (!JENIS_SOAL.has(q.t)) m.push(`${di}: t harus konsep/hitung/kasus/prosedur`);
      if (i < 6 && q.t !== 'konsep') m.push(`${di}: enam soal pertama harus t "konsep"`);
      const st = String(q.q || '').trim();
      if (st.length < 25) m.push(`${di}: batang soal terlalu pendek`);
      if (/:$/.test(st)) m.push(`${di}: batang soal berakhir titik dua`);
      if (KODE_LEVEL.test(st)) m.push(`${di}: batang soal memuat kode level L1–L6`);
      // Kuis aplikasi membuang soal yang dikira berbahasa Inggris (tanpa satu pun
      // kata penanda Indonesia, lihat INDO_HINT_RE di index.html).
      if (!INDO_HINT.test(st)) m.push(`${di}: batang soal akan disaring sebagai soal berbahasa Inggris; sisipkan kata seperti "yang", "apa", "jika", "dari"`);
      if (!Array.isArray(q.o) || q.o.length !== 4 || !q.o.every(o => teks(String(o), 1))) m.push(`${di}: tepat 4 opsi tidak kosong`);
      else {
        const norm = q.o.map(o => String(o).trim().toLowerCase());
        if (new Set(norm).size !== 4) m.push(`${di}: ada opsi kembar`);
        if (q.o.some(o => NILAI_DI_OPSI.test(o))) m.push(`${di}: opsi menyelipkan penilaian dalam kurung`);
        if (norm.some(o => PLACEHOLDER.test(o))) m.push(`${di}: opsi pengisi (semua benar/tidak ada/…)`);
      }
      if (!Number.isInteger(q.a) || q.a < 0 || q.a > 3) m.push(`${di}: a harus 0–3`); else kunci[q.a]++;
      const x = String(q.x || '');
      if (x.trim().length < 120) m.push(`${di}: pembahasan ≥ 120 karakter (jelaskan kenapa benar dan kenapa pengecoh salah)`);
      if (GUMAM.test(x)) m.push(`${di}: pembahasan memuat gumaman`);
      if (HURUF.test(x)) m.push(`${di}: pembahasan merujuk huruf opsi`);
      const semua = [st, x].concat(q.o || []).join(' ');
      if (MEREK.test(semua)) m.push(`${di}: menyebut merek terlarang`);
      for (const [fld, t] of [['q', st], ['x', x]]) if (FIGURE_REF.test(t.replace(DOCUMENT_TERMS, ' '))) m.push(`${di} (${fld}): menunjuk gambar/tabel/grafik yang tidak ada`);
      const k = st.toLowerCase().replace(/\s+/g, ' ');
      if (stemGlobal.has(k)) m.push(`${di}: batang soal sama dengan ${stemGlobal.get(k)}`); else stemGlobal.set(k, `${f} ${di}`);
    });
    if (kunci.some(n => n < 5 || n > 10)) m.push(`sebaran kunci tidak seimbang [${kunci.join(', ')}] — tiap posisi 5–10 kali`);
    if (S.filter(q => q.t === 'hitung').length < 4 && !D.tanpaHitung) m.push('minimal 4 soal hitung (atau set "tanpaHitung": true untuk bab non-teknis)');
  }
  total++;
  if (m.length) semuaMasalah.push(...m.map(x => `${f}: ${x}`));
}
if (semuaMasalah.length) {
  console.error(`MASALAH (${semuaMasalah.length}):`);
  semuaMasalah.forEach(x => console.error('  - ' + x));
  process.exit(1);
}
console.log(`OK: ${total} berkas GIZ lolos pemeriksaan.`);
