#!/usr/bin/env node
/* Menulis ulang rekomendasi modul di peta-karir.html dari kurikulum per peran.
 * Yang diambil hanya modul yang tampil di situs, untuk empat jalur yang
 * dipetakan ke bidang okupasi. Jalankan sesudah susunan peran berubah:
 *   node tools/build-peta-karir-modul.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const JALUR = ['S7', 'S4', 'S3', 'S1'];
const ctx = { console };
ctx.window = ctx;
vm.createContext(ctx);
for (const f of ['data/app-data.js', 'academy-names.js', 'data/kurikulum-peran.js', 'kurikulum-peran.js']) vm.runInContext(readFileSync(join(ROOT, f), 'utf8'), ctx);
const C = vm.runInContext('CURRICULUM', ctx);

const daftar = JALUR.flatMap((t) => C[t].map((m) => ({ code: m.code, title: m.title, track: t, level: m.level })));
const peran = Object.fromEntries(JALUR.map((t) => [t, {
  nama: (ctx.ACADEMY_NAMES || {})[t] || t,
  peran: Object.fromEntries(ctx.esaPeranJalur(t).map((p) => [p.id, p.name])),
}]));

const f = join(ROOT, 'peta-karir.html');
let s = readFileSync(f, 'utf8');
const ganti = (pola, isi) => {
  if (!pola.test(s)) throw new Error(`peta-karir.html: ${pola} tidak ditemukan`);
  s = s.replace(pola, () => isi);
};
ganti(/const CURRICULUM_MINI = \[.*?\];/s, `const CURRICULUM_MINI = ${JSON.stringify(daftar)};`);
ganti(/const PERAN_JALUR = \{.*?\};/s, `const PERAN_JALUR = ${JSON.stringify(peran)};`);
writeFileSync(f, s);
console.log(`peta-karir.html: ${daftar.length} modul dari ${JALUR.length} jalur.`);
