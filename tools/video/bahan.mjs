// Bahan menulis naskah video satu modul: materi, kata kunci soal kuis, dan
// judul slide PPT (supaya videonya tidak mengulang PPT).
//   node tools/video/bahan.mjs 4F.29 [kode lain …]
import fs from 'node:fs';
import vm from 'node:vm';
const ROOT = new URL('../../', import.meta.url), baca = f => fs.readFileSync(new URL(f, ROOT), 'utf8'), ada = f => fs.existsSync(new URL(f, ROOT));
const w = {}; w.window = w; vm.createContext(w); vm.runInContext(baca('data/app-data.js'), w);
const info = k => { for (const t in w.CURRICULUM) for (const m of w.CURRICULUM[t]) if (m.code === k && !m.bersama) return { ...m, t }; };
const ABAI = new Set(['kode', 'ikon', 'id', 'icon', 'video', 'kuis', 'acuan', 'map', 'visual', 'svg', 'gambar', 'url', 'tautan', 'menitUjian', 'jumlahSoal', 'durasi']);
const rata = (v, d = 0) => v == null || typeof v === 'number' || typeof v === 'boolean' ? [] : typeof v === 'string' ? [v.replace(/<\/?[a-z][^<>]*>/gi, ' ').replace(/\s+/g, ' ').trim()].filter(Boolean) : Array.isArray(v) ? v.flatMap(x => rata(x, d + 1)) : Object.entries(v).filter(([k]) => !ABAI.has(k)).flatMap(([k, x]) => { const a = rata(x, d + 1); return a.length ? [a.length > 1 || d < 2 ? `[${k}] ` + a[0] : a[0], ...a.slice(1)] : []; });
for (const k of process.argv.slice(2)) {
  const m = info(k); if (!m) { console.log(k, 'tidak ada'); continue; } let L = null;
  if (ada(`data/materi/${k}.json`)) L = JSON.parse(baca(`data/materi/${k}.json`)); else for (const f of ['materi-s6', 'materi-iso', 'materi-s17', 'materi-tambahan']) { const c = {}; c.window = c; vm.createContext(c); vm.runInContext(baca(`data/${f}.js`), c); for (const g of Object.values(c)) if (g && g !== c && g[k]) L ||= g[k]; }
  let teks = rata(L).join('\n'); if (teks.length > 26000) teks = teks.slice(0, 26000) + '\n… (dipotong)';
  let soal = []; for (const f of fs.readdirSync(new URL('data/kuis-inti/', ROOT))) { const c = {}; c.window = c; vm.createContext(c); vm.runInContext(baca('data/kuis-inti/' + f), c); if (c.KUIS_INTI?.[k]) soal = c.KUIS_INTI[k]; }
  // Modul tanpa kuis inti memakai bank soal Academy-nya, sama seperti di halaman modul.
  if (!soal.length) for (const f of ['quiz-bank.js', ...fs.readdirSync(new URL('data/kuis/', ROOT)).map(x => 'kuis/' + x)]) { const c = {}; c.window = c; vm.createContext(c); vm.runInContext(baca('data/' + f), c); for (const n of ['QUIZ_BANK', 'QUIZ_BANK_KUIS']) if (c[n]?.[k]) soal = soal.concat(c[n][k].filter(q => q.q && q.opts)); } soal = soal.slice(0, 20);
  let ppt = ''; if (ada(`data/ppt/${k}.json`)) ppt = JSON.parse(baca(`data/ppt/${k}.json`)).slide.map(s => s.h).join(' | ');
  console.log(`===== ${k} · ${m.title}\n${teks}\n--- Yang diuji kuis (jangan dibacakan sebagai soal; pastikan konsepnya dijelaskan)\n${soal.map(q => '- ' + String(q.q).replace(/<\/?[a-z][^<>]*>/gi, ' ') + ' → ' + String(q.opts[q.a]).replace(/<\/?[a-z][^<>]*>/gi, ' ')).join('\n')}\n--- Judul slide PPT (hindari urutan dan contoh yang sama)\n${ppt}\n`);
}
