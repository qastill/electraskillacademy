// tools/cek-video-pilihan.mjs
// Periksa video publik kanal lain (data/video-pilihan.js dan data/video-terkait.js)
// lewat oEmbed resmi YouTube: 200 = masih publik dan boleh disematkan.
// Video bisa dihapus atau dikunci pemiliknya kapan saja, jadi jalankan berkala.
//
// Pakai:  node tools/cek-video-pilihan.mjs            semua video
//         node tools/cek-video-pilihan.mjs 4U.03 3O.01  modul tertentu
// Keluar 1 bila ada video yang tidak bisa diputar lagi.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const jalan = promisify(execFile);
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const w = {}; w.window = w; vm.createContext(w);
for (const f of ['video-pilihan', 'video-terkait']) vm.runInContext(fs.readFileSync(path.join(ROOT, `data/${f}.js`), 'utf8'), w);

const pakai = new Map(); // id -> kode modul
const catat = (id, kode) => pakai.set(id, [...(pakai.get(id) || []), kode]);
for (const [kode, v] of Object.entries(w.ESA_VIDEO_PILIHAN)) catat(v.id, kode);
for (const [kode, l] of Object.entries(w.ESA_VIDEO_TERKAIT.modul)) l.forEach((id) => catat(id, kode));
const minta = process.argv.slice(2);
const ids = [...pakai.keys()].filter((id) => !minta.length || pakai.get(id).some((k) => minta.includes(k)));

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
let mati = 0, ragu = 0;
for (let i = 0; i < ids.length; i += 8) {
  await Promise.all(ids.slice(i, i + 8).map(async (id) => {
    const s = await status(id);
    if (s === '200') return;
    if (s === 'tak terjawab') ragu++; else mati++;
    console.log(`${s} https://youtu.be/${id} · modul ${[...new Set(pakai.get(id))].join(', ')}`);
  }));
}
console.log(`${ids.length} video diperiksa, ${mati} tidak bisa diputar, ${ragu} tidak terjawab.`);
process.exit(mati ? 1 : 0);
