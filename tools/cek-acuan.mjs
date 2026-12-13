// Pemeriksa berkas pustaka acuan (sertifikasi-energi/acuan/*.json).
// Pakai: node tools/cek-acuan.mjs [nama.json ...]   (tanpa argumen: semua berkas)
// Skema dan aturan isi: sertifikasi-energi/acuan/PANDUAN.md
import fs from 'node:fs';
import path from 'node:path';

const DIR = path.join(path.dirname(new URL(import.meta.url).pathname), '..', 'sertifikasi-energi', 'acuan');
const JENIS = ['iso', 'sni', 'iec', 'ieee', 'standar', 'protokol', 'uu', 'pp', 'permen', 'lain'];
const BERBAYAR = ['iso', 'sni', 'iec', 'ieee', 'standar'];
const semua = fs.readdirSync(DIR).filter(f => f.endsWith('.json')).sort();
const pilih = process.argv.slice(2).map(f => path.basename(f));
const daftar = pilih.length ? pilih : semua;
const idAda = new Set(semua.map(f => f.replace(/\.json$/, '')));
// SKKNI dibangun otomatis oleh build-materi-s6.mjs; boleh dirujuk di "terkait".
['skkni-33-2023', 'skkni-53-2018', 'skkni-223-2020'].forEach(i => idAda.add(i));

const str = (v, min) => typeof v === 'string' && v.trim().length >= (min || 1);
const aliasMilik = new Map();
let gagal = 0;
for (const f of semua) {
  try { for (const a of JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')).alias || []) { if (!aliasMilik.has(a)) aliasMilik.set(a, []); aliasMilik.get(a).push(f); } } catch (e) { /* dilaporkan di bawah */ }
}

for (const f of daftar) {
  const salah = [];
  const cek = (ok, pesan) => { if (!ok) salah.push(pesan); };
  let D;
  try { D = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')); } catch (e) { console.log('✗ ' + f + '\n  - JSON tidak valid: ' + e.message); gagal++; continue; }
  cek(D.id === f.replace(/\.json$/, '') && /^[a-z0-9-]+$/.test(D.id), 'id harus sama dengan nama berkas (huruf kecil, angka, tanda hubung)');
  for (const k of ['kode', 'nama', 'penerbit', 'terbit', 'status']) cek(str(D[k], 2), k + ' wajib');
  cek(JENIS.includes(D.jenis), 'jenis harus salah satu: ' + JENIS.join(', '));
  cek(str(D.ringkas, 60), 'ringkas wajib (≥ 60 huruf)');
  cek(str(D.untuk, 30), 'untuk wajib');
  cek(str(D.kenapa, 30), 'kenapa wajib');
  cek(str(D.analogi, 20) && D.analogi.length <= 320, 'analogi wajib, 20–320 huruf');
  if (BERBAYAR.includes(D.jenis)) cek(str(D.hakCipta, 30), 'hakCipta wajib untuk standar berbayar');
  cek(Array.isArray(D.alias) && D.alias.length >= 1 && D.alias.every(a => str(a, 3)), 'alias wajib (≥ 1)');
  (D.alias || []).forEach(a => { const p = aliasMilik.get(a) || []; cek(p.length <= 1, `alias "${a}" juga dipakai ${p.filter(x => x !== f).join(', ')}`); });
  cek(Array.isArray(D.struktur) && D.struktur.length >= 2, 'struktur wajib (≥ 2 bagian)');
  let nIsi = 0;
  (D.struktur || []).forEach((b, i) => {
    cek(str(b.no) && str(b.judul, 3) && str(b.inti, 20), `struktur[${i}] butuh no, judul, inti`);
    if (b.isi !== undefined) cek(Array.isArray(b.isi), `struktur[${i}].isi harus larik`);
    (b.isi || []).forEach((x, j) => {
      nIsi++;
      cek(str(x.no) && str(x.judul, 3) && str(x.inti, 20), `struktur[${i}].isi[${j}] butuh no, judul, inti`);
      if (x.poin !== undefined) cek(Array.isArray(x.poin) && x.poin.every(p => str(p, 3)), `struktur[${i}].isi[${j}].poin harus larik teks`);
      for (const k of ['bukti', 'contoh']) if (x[k] !== undefined) cek(str(x[k], 10), `struktur[${i}].isi[${j}].${k} terlalu pendek`);
    });
  });
  cek(nIsi >= 4, 'struktur terlalu tipis: tulis sub-klausul/pasal di "isi" (≥ 4 butir)');
  cek(Array.isArray(D.istilah) && D.istilah.length >= 3 && D.istilah.every(x => str(x.t) && str(x.a, 10)), 'istilah wajib (≥ 3, {t, a})');
  if (D.angka !== undefined) cek(Array.isArray(D.angka) && D.angka.every(a => Array.isArray(a) && a.length === 3), 'angka harus larik [nilai, arti, dasar]');
  cek(Array.isArray(D.terkait) && D.terkait.every(t => idAda.has(t) && t !== D.id), 'terkait harus id acuan yang ada (selain dirinya): ' + (D.terkait || []).filter(t => !idAda.has(t)).join(', '));
  cek(Array.isArray(D.sumber) && D.sumber.length >= 1 && D.sumber.every(s => str(s.nama, 3) && /^https:\/\//.test(s.url || '')), 'sumber wajib (≥ 1, {nama, url https})');
  if (salah.length) { gagal++; console.log('✗ ' + f + '\n' + salah.map(s => '  - ' + s).join('\n')); }
}
console.log(gagal ? `\n${gagal} dari ${daftar.length} berkas acuan belum lolos.` : `Semua ${daftar.length} berkas acuan lolos.`);
process.exit(gagal ? 1 : 0);
