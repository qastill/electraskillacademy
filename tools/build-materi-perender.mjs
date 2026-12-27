// Merakit data/materi-perender.js: perender materi + mind map untuk modul yang
// materinya ada di data/materi/<kode>.json. Jalankan setelah mengubah
// tools/materi-s6-renderer.js, tools/ikon-s6.js, atau tools/materi-modul.js
// (lalu jalankan juga build-materi-s6, -s17, dan -tambahan: berkas mereka
// membawa salinan perender yang sama).
import fs from 'node:fs';
import path from 'node:path';
const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
fs.writeFileSync(path.join(ROOT, 'data/materi-perender.js'),
  '// Perender materi + mind map per modul. DIBANGKITKAN oleh tools/build-materi-perender.mjs —\n// jangan disunting langsung.\n'
  + 'window.MATERI_S6 = window.MATERI_S6 || {};\nwindow.ACUAN_S6_INDEX = window.ACUAN_S6_INDEX || [];\n'
  + rd('tools/ikon-s6.js') + rd('tools/materi-s6-renderer.js') + rd('tools/materi-modul.js'));
console.log('data/materi-perender.js');
