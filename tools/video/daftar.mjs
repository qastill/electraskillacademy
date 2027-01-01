// Menyusun data/video-electra.js dari video yang naskah DAN suaranya sudah jadi,
// lalu mengeluarkan modul itu dari data/video-pilihan.js (video kanal lain).
//   node tools/video/daftar.mjs
import fs from 'node:fs';
import vm from 'node:vm';
import { sidikNaskah } from './sidik.mjs';
const R = new URL('../../', import.meta.url), D = {};
for (const f of fs.readdirSync(new URL('data/video/', R)).sort()) { const k = f.replace('.json', ''), v = JSON.parse(fs.readFileSync(new URL('data/video/' + f, R), 'utf8')); if (v.durasi && v.sidik === sidikNaskah(v) && fs.existsSync(new URL(`suara-video/${k}.mp3`, R))) D[k] = Math.floor(v.durasi / 60) + ':' + String(Math.round(v.durasi % 60)).padStart(2, '0'); }
fs.writeFileSync(new URL('data/video-electra.js', R), `// Video bersuara buatan Electra (/video.html), disusun tools/video/daftar.mjs. Jangan disunting tangan.\nwindow.ESA_VIDEO_ELECTRA = ${JSON.stringify(D)};\n`);
const fp = new URL('data/video-pilihan.js', R), isi = fs.readFileSync(fp, 'utf8'), g = {}; g.window = g; vm.createContext(g); vm.runInContext(isi, g);
const keluar = Object.keys(g.ESA_VIDEO_PILIHAN).filter(k => D[k]); let baru = isi;
for (const k of keluar) { const b = new RegExp(`^.*['"]${k.replace('.', '\\.')}['"]\\s*:.*\\n`, 'm'); if (!b.test(baru)) throw new Error('baris tidak dikenali: ' + k); baru = baru.replace(b, ''); }
if (keluar.length) fs.writeFileSync(fp, baru); console.log(Object.keys(D).length, 'video Electra,', keluar.length, 'dikeluarkan dari video pilihan');
