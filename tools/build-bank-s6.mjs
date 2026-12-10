/**
 * Gabungkan bank soal tingkat ujikom per unit kompetensi
 * (sertifikasi-energi/bank/<skema>-<unit>.json) menjadi satu berkas
 * sertifikasi-energi/bank-soal.js → window.BANK_S6.
 *
 * Bentuk tiap JSON: { skema, unit, pg:[{q,o,a,x,t}], pendalaman:[{h,intinya,istilah?,p[{k,t}],tabel?,contoh?,tips[],cek[{q,a}]}] }
 *   (periksa dulu: node tools/cek-pendalaman.mjs)
 * Jalankan: node tools/build-bank-s6.mjs  (lalu node tools/build-materi-s6.mjs)
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const DIR = path.join(ROOT, 'sertifikasi-energi/bank');
const out = {};
let nSoal = 0, nBab = 0;
for (const f of fs.readdirSync(DIR).filter(x => x.endsWith('.json')).sort()) {
  const d = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8'));
  if (!d.skema || !d.unit || !Array.isArray(d.pg)) throw new Error(`${f}: bentuk tidak dikenal`);
  const key = d.unit.replace(/[^0-9A-Za-z]/g, '');
  out[d.skema] = out[d.skema] || {};
  out[d.skema][key] = {
    pg: d.pg.map(q => ({ q: q.q, o: q.o, a: q.a, x: q.x, t: q.t || 'kasus' })),
    pendalaman: (d.pendalaman || []).map(b => {
      const o = { h: b.h };
      if (b.intinya) o.intinya = b.intinya;
      if (Array.isArray(b.istilah) && b.istilah.length) o.istilah = b.istilah;
      o.p = b.p || [];
      if (b.tabel && Array.isArray(b.tabel.head)) o.tabel = { head: b.tabel.head, rows: b.tabel.rows || [] };
      if (b.contoh && b.contoh.soal) o.contoh = { soal: b.contoh.soal, langkah: b.contoh.langkah || [], hasil: b.contoh.hasil || '' };
      if (Array.isArray(b.tips) && b.tips.length) o.tips = b.tips;
      if (Array.isArray(b.cek) && b.cek.length) o.cek = b.cek;
      return o;
    })
  };
  nSoal += d.pg.length; nBab += (d.pendalaman || []).length;
}
const header = `// Bank soal tingkat ujikom + materi pendalaman per unit kompetensi (LSP Energi).
// DIBANGKITKAN oleh tools/build-bank-s6.mjs dari sertifikasi-energi/bank/*.json —
// jangan disunting langsung; ubah JSON sumbernya lalu jalankan ulang skripnya.
// Dipakai simulator /sertifikasi-energi/ (tes tulis 50 soal) dan, lewat
// tools/build-materi-s6.mjs, kuis modul jalur S6 di aplikasi.
`;
fs.writeFileSync(path.join(ROOT, 'sertifikasi-energi/bank-soal.js'), header + 'window.BANK_S6 = ' + JSON.stringify(out) + ';\n');
console.log(`bank-soal.js: ${Object.keys(out).map(k => `${k} ${Object.keys(out[k]).length} unit`).join(', ')} · ${nSoal} soal · ${nBab} bab pendalaman`);
