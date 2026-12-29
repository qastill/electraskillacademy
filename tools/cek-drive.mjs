// tools/cek-drive.mjs
// Periksa berkas Google Drive yang dipakai modul (data/module-media.js) lewat
// gambar pratinjau Google: berkas yang hidup dan terbuka memberi gambar (200).
// Berkas yang dihapus atau dikunci dialihkan (302). 404 berarti berkas ada tetapi
// tidak punya pratinjau, wajar untuk PDF besar, jadi hanya dicatat.
// Pemilik berkas bisa menghapusnya kapan saja, jadi jalankan berkala.
//
// Pakai:  node tools/cek-drive.mjs              semua video dan slide
//         node tools/cek-drive.mjs 3C.01 4D.12  modul tertentu
// Keluar 1 bila ada berkas yang hilang atau terkunci.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const jalan = promisify(execFile);
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const w = {}; w.window = w; vm.createContext(w);
for (const f of ['module-media', 'youtube-map', 'video-pilihan']) vm.runInContext(fs.readFileSync(path.join(ROOT, `data/${f}.js`), 'utf8'), w);

const minta = process.argv.slice(2);
const antre = [];
for (const [kode, m] of Object.entries(w.MODULE_MEDIA)) {
  if (minta.length && !minta.includes(kode)) continue;
  for (const jenis of ['videoUrl', 'slideUrl']) {
    const id = (/drive\.google\.com\/file\/d\/([\w-]+)/.exec(m[jenis] || '') || [])[1];
    if (id) antre.push({ kode, jenis: jenis === 'videoUrl' ? 'video' : 'slide', id });
  }
}
async function status(id) {
  for (let i = 0; i < 3; i++) {
    try {
      const { stdout } = await jalan('curl', ['-s', '-o', '/dev/null', '-m', '12', '-w', '%{http_code}', `https://lh3.googleusercontent.com/d/${id}=w200`]);
      if (/^(200|30\d|40[34])$/.test(stdout)) return stdout;
    } catch (e) { /* coba lagi */ }
    await new Promise((r) => setTimeout(r, 1500));
  }
  return 'tak terjawab';
}
let mati = 0, ragu = 0, i = 0;
await Promise.all(Array.from({ length: 10 }, async () => {
  while (i < antre.length) {
    const a = antre[i++], s = await status(a.id);
    if (s === '200') continue;
    const hilang = /^30|403/.test(s);
    if (hilang) mati++; else ragu++;
    const ganti = a.jenis === 'video' && (w.YOUTUBE_MAP[a.kode] || w.ESA_VIDEO_PILIHAN[a.kode]) ? ' · ada pengganti di YouTube' : '';
    console.log(`${hilang ? 'HILANG/TERKUNCI' : 'perlu dilihat (' + s + ')'} ${a.kode} ${a.jenis} https://drive.google.com/file/d/${a.id}/view${ganti}`);
  }
}));
console.log(`${antre.length} berkas diperiksa, ${mati} hilang atau terkunci, ${ragu} perlu dilihat.`);
process.exit(mati ? 1 : 0);
