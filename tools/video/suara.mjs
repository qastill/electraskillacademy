// Membuat rekaman narasi video + waktu tiap kalimat.
//   SUARA_MODEL=… SUARA_PY=… SUARA_TMP=… node tools/video/suara.mjs 4F.29 [kode …]
// Mesin suara Supertonic 3 (lokal, tanpa layanan luar). Dua pekerja sejajar.
import fs from 'node:fs';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';
import { ucapkan } from './ucap.mjs';
import { cekVideo } from './cek.mjs';
import { sidikNaskah } from './sidik.mjs';
const ROOT = path.resolve(import.meta.dirname, '../..'), T = process.env.SUARA_TMP, PY = process.env.SUARA_PY || 'python3', M = process.env.SUARA_MODEL, LANGKAH = process.env.SUARA_LANGKAH || '8';
fs.mkdirSync(T + '/kalimat', { recursive: true }); fs.mkdirSync(T + '/hasil', { recursive: true });
const berkas = k => `${ROOT}/data/video/${k}.json`, tugas = [];
for (const k of process.argv.slice(2)) {
  const D = JSON.parse(fs.readFileSync(berkas(k), 'utf8')), g = cekVideo(k, D); if (g.length) { console.log(g.join('\n')); continue; }
  const kalimat = []; D.bab.forEach((b, i) => b.adegan.forEach((a, j) => a.kata.forEach((x, q) => { const akhir = q === a.kata.length - 1; kalimat.push([ucapkan(typeof x === 'string' ? x : x.teks), (x.jeda || 0) + (!akhir ? .32 : j === b.adegan.length - 1 ? i === D.bab.length - 1 ? .1 : .95 : .6)]); })));
  tugas.push({ kode: k, kalimat, sidik: sidikNaskah(D), sid: +k.split('.')[0].charCodeAt(1) % 2 ? 3 : 8, laju: +k.split('.')[0].charCodeAt(1) % 2 ? .94 : 1, keluar: `${T}/hasil/${k}` });
}
const N = Math.min(+(process.env.PEKERJA || 2), tugas.length);
await Promise.all(Array.from({ length: N }, async (_, i) => { const b = tugas.filter((_, j) => j % N === i), f = `${T}/tugas${process.pid}-${i}.json`; fs.writeFileSync(f, JSON.stringify(b)); await new Promise((y, n) => { const p = spawn(PY, ['-I', `${ROOT}/tools/video/narasi.py`, M, f, T + '/kalimat', LANGKAH], { stdio: ['ignore', 'inherit', 'inherit'] }); p.on('exit', c => c ? n(new Error('mesin suara gagal')) : y()); }); }));
for (const q of tugas) {
  // Naskah yang ditulis ulang selagi direkam dilewati: suaranya sudah basi.
  if (sidikNaskah(JSON.parse(fs.readFileSync(berkas(q.kode), 'utf8'))) !== q.sidik) { console.log(q.kode, 'naskah berubah saat direkam, dilewati'); continue; }
  const r = JSON.parse(fs.readFileSync(q.keluar + '.json', 'utf8')), mp3 = `${ROOT}/suara-video/${q.kode}.mp3`;
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', q.keluar + '.suara.wav', '-i', q.keluar + '.alas.wav', '-filter_complex', '[0:a]loudnorm=I=-16:TP=-1.5:LRA=11,aresample=24000[v];[1:a]volume=-24dB[m];[v][m]amix=inputs=2:normalize=0,alimiter=limit=.95[a]', '-map', '[a]', '-ac', '1', '-ar', '24000', '-c:a', 'libmp3lame', '-b:a', '32k', mp3]);
  for (const e of ['.suara.wav', '.alas.wav']) fs.rmSync(q.keluar + e);
  const D = JSON.parse(fs.readFileSync(berkas(q.kode), 'utf8')); if (JSON.stringify(D.waktu) !== JSON.stringify(r.waktu)) D.v = (D.v || 0) + 1; D.durasi = r.durasi; D.sidik = q.sidik; D.waktu = r.waktu; fs.writeFileSync(berkas(q.kode), JSON.stringify(D));
  console.log(q.kode, r.durasi + ' dtk', Math.round(fs.statSync(mp3).size / 1024) + ' kB', r.durasi < 240 || r.durasi > 300 ? '← DI LUAR 4–5 MENIT' : '');
}
