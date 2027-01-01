// tools/youtube-modul.mjs
// Periksa rekomendasi YouTube per modul (data/youtube/<kode>.json) lewat oEmbed resmi YouTube:
// 200 = video masih publik dan boleh diputar di situs. Video bisa dihapus pemiliknya
// kapan saja, jadi jalankan berkala lalu ganti yang gugur.
//
// Pakai:  node tools/youtube-modul.mjs            semua modul
//         node tools/youtube-modul.mjs 3P.12 3O.01  modul tertentu
// Keluar 1 bila ada video yang tidak bisa diputar lagi.
import fs from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const jalan = promisify(execFile);
const DIR = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../data/youtube');
const minta = process.argv.slice(2);
const pakai = new Map(); // id -> kode modul
for (const f of fs.readdirSync(DIR)) {
  const kode = f.slice(0, -5);
  if (minta.length && !minta.includes(kode)) continue;
  for (const v of JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8'))) pakai.set(v.id, [...(pakai.get(v.id) || []), kode]);
}
async function status(id) {
  const url = 'https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent('https://www.youtube.com/watch?v=' + id);
  for (let i = 0; i < 3; i++) {
    try {
      const { stdout } = await jalan('curl', ['-s', '-o', '/dev/null', '-m', '12', '-w', '%{http_code}', url]);
      if (stdout === '200' || /^40[0134]$/.test(stdout)) return stdout;
    } catch (e) { /* coba lagi */ }
    await new Promise((r) => setTimeout(r, 1500));
  }
  return 'tak terjawab';
}
const ids = [...pakai.keys()];
let mati = 0, ragu = 0;
for (let i = 0; i < ids.length; i += 16) {
  await Promise.all(ids.slice(i, i + 16).map(async (id) => {
    const s = await status(id);
    if (s === '200') return;
    if (s === 'tak terjawab') ragu++; else mati++;
    console.log(`${s} https://youtu.be/${id} · modul ${pakai.get(id).join(', ')}`);
  }));
}
console.log(`${ids.length} video diperiksa, ${mati} tidak bisa diputar, ${ragu} tidak terjawab.`);
process.exit(mati ? 1 : 0);
