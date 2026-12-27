// Pemeriksa kuis inti: 10 soal per modul yang tidak bisa dijawab dengan trik
// menebak. Dipakai saat menulis dan saat merakit (tools/build-kuis-inti.mjs).
//   node tools/cek-kuis-inti.mjs berkas.json [berkas lain …]
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { cekModul } from './cek-kuis.mjs';
import { tebakKuis, KATA_MUTLAK } from './tebak-kuis.mjs';

export const JUMLAH_INTI = 10;
export const BATAS_TEBAK = 0.4; // nilai tertinggi yang boleh diraih satu trik

export function cekInti(kode, daftar) {
  const m = cekModul(kode, daftar);
  if (!Array.isArray(daftar)) return m;
  if (daftar.length !== JUMLAH_INTI) m.push(`${kode}: ada ${daftar.length} soal, harus tepat ${JUMLAH_INTI}`);
  let mutlakSalah = 0, salah = 0, kasus = 0;
  daftar.forEach((q, i) => {
    if (!q || !Array.isArray(q.opts)) return;
    if (q.type === 'tf') m.push(`${kode}#${i}: soal benar/salah tidak dipakai di kuis inti (peluang tebak 50%)`);
    if (q.type === 'case') kasus++;
    const p = q.opts.map((o) => String(o).trim().length), max = Math.max(...p), min = Math.min(...p);
    // Opsi angka/istilah pendek boleh berbeda beberapa huruf; kalimat harus setara.
    if (max > 24 && max / Math.max(min, 1) > 1.45) m.push(`${kode}#${i}: panjang opsi tidak setara (${p.join('/')}; terpanjang maks 1,45× terpendek)`);
    q.opts.forEach((o, k) => { if (k !== q.a) { salah++; if (KATA_MUTLAK.test(String(o))) mutlakSalah++; } });
  });
  if (kasus < 3) m.push(`${kode}: baru ${kasus} soal kasus, minimal 3`);
  if (mutlakSalah > 3) m.push(`${kode}: ${mutlakSalah} dari ${salah} pengecoh memakai kata mutlak (hanya/selalu/semua/cukup/tanpa …), maksimal 3`);
  const t = tebakKuis(daftar);
  for (const k in t) if (t[k] > BATAS_TEBAK + 1e-9) m.push(`${kode}: trik "${k}" menghasilkan nilai ${Math.round(t[k] * 100)}% (batas ${BATAS_TEBAK * 100}%)`);
  return m;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  let n = 0;
  for (const f of process.argv.slice(2)) {
    const kode = path.basename(f, '.json');
    let isi; try { isi = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { console.log(`${kode}: JSON rusak: ${e.message}`); n++; continue; }
    const m = cekInti(kode, isi); n += m.length;
    console.log(m.length ? m.join('\n') : `${kode}: OK`);
  }
  process.exit(n ? 1 : 0);
}
