// Penjaga poles desain halaman modul. Dijalankan: node tests/modul-desain.test.mjs
//
// Latar: halaman modul dipoles mengikuti DESIGN.md (navy + satu aksen emas,
// ikon SVG tanpa emoji, tombol emas bertulisan navy). Tes ini menjaga agar
// keputusan itu tidak diam-diam kembali:
//   1. DESIGN.md ada dan memuat sembilan bagian;
//   2. modul-desain.css dimuat paling akhir di <head> (supaya menang atas
//      styles.css dan blok inline) dan berkasnya ada;
//   3. deretan tab, tombol aksi, kepala Asisten, dan navigasi bawah tanpa emoji;
//   4. tombol aksi (Simpan/Catatan/Rating) punya label teks untuk pembaca layar;
//   5. tab memanggil esaTabKlik, yang di HP menggulir ke panel bertumpuk;
//   6. tombol "Modul berikutnya" yang terkunci memakai kelas + keterangan,
//      bukan sekadar dipudarkan, dan terbuka begitu kuis lulus;
//   7. tombol utama emas memakai teks navy, bukan putih (kontras 7,5 : 1 vs 2,2 : 1);
//   8. hero S6 diisi chip info (unit, kelompok DIT, status kuis);
//   9. tidak ada kuning terang #ffd84a lagi di CSS materi/pembaca bab.

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const baca = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const html = baca('index.html');
const css = baca('modul-desain.css');
const emoji = /\p{Extended_Pictographic}/u;

// 1. DESIGN.md
const design = baca('DESIGN.md');
const bagian = (design.match(/^## \d+\. /gm) || []).length;
assert.equal(bagian, 9, 'DESIGN.md harus punya 9 bagian bernomor, ada ' + bagian);
for (const kata of ['#1a1d2e', '#c9a96e', '#7a6235', 'Cormorant Garamond', 'Inter', 'modul-desain.css'])
  assert.ok(design.includes(kata), 'DESIGN.md harus menyebut ' + kata);

// 2. Urutan stylesheet
const head = html.slice(0, html.indexOf('</head>'));
const linkDesain = head.lastIndexOf('modul-desain.css');
assert.ok(linkDesain > 0, 'modul-desain.css harus dimuat di <head>');
assert.ok(linkDesain > head.lastIndexOf('</style>'), 'modul-desain.css harus setelah blok <style> terakhir di <head>');
assert.ok(linkDesain > head.lastIndexOf('rel="stylesheet" href="/styles.css'), 'modul-desain.css harus setelah styles.css');

// 3. Tanpa emoji di bagian tetap halaman modul
const potong = (awal, akhir) => { const a = html.indexOf(awal); assert.ok(a > 0, 'tidak ketemu: ' + awal); return html.slice(a, html.indexOf(akhir, a)); };
const tabs = potong('<div class="modul-tabs">', '<!-- Video panel -->');
const nav = potong('<div class="modul-footer-nav">', '</div>');
const kepalaAI = potong('<div class="ai-tutor-header">', '<div class="ai-tutor-messages"');
for (const [nama, isi] of [['deretan tab', tabs.replace(/<span id="esa-bookmark-icon"[^>]*>.*?<\/span>/, '')], ['navigasi bawah', nav], ['kepala Asisten', kepalaAI]])
  assert.ok(!emoji.test(isi), nama + ' tidak boleh memakai emoji: ' + (isi.match(emoji) || [''])[0]);
assert.ok(!/data-judul="[^"]*\p{Extended_Pictographic}/u.test(html), 'judul panel (data-judul) tanpa emoji');
// Label dan ikon tab Materi kini tetap (setiap modul punya materi), jadi isinya sudah
// tercakup pemeriksaan deretan tab di atas. Pastikan tidak ada skrip yang menimpanya.
assert.match(tabs, /id="tab-slides-label"[^>]*>Materi &amp; Mind Map</, 'tab bernama Materi & Mind Map');
assert.ok(!/getElementById\('tab-slides-(icon|label)'\)/.test(html), 'skrip tidak boleh menimpa ikon atau label tab Materi');

// 4. Tombol aksi berlabel
const aksi = tabs.match(/<button[^>]*class="modul-aksi-btn"[\s\S]*?<\/button>/g) || [];
assert.equal(aksi.length, 3, 'harus ada 3 tombol aksi (Simpan, Catatan, Rating)');
for (const b of aksi) {
  assert.match(b, /title="[^"]+"/, 'tombol aksi butuh title');
  assert.match(b, /class="modul-aksi-label"[^>]*>[^<]+</, 'tombol aksi butuh label teks untuk pembaca layar');
}
assert.match(html, /btn\.classList\.toggle\('tersimpan', bookmarked\)/, 'status tersimpan ditandai kelas pada tombol');

// 5. Tab → esaTabKlik
for (const t of ['video', 'slides', 'quiz', 'liveclass'])
  assert.ok(tabs.includes(`data-tab="${t}" onclick="esaTabKlik('${t}')"`), 'tab ' + t + ' harus memanggil esaTabKlik');
assert.match(html, /function esaPanelDitumpuk\(\)/, 'esaPanelDitumpuk harus ada');
assert.match(html, /esaPanelDitumpuk\(\) \? document\.getElementById\('panel-' \+ tab\) : tabs/, 'esaKeTab menggulir ke panel saat bertumpuk');

// 6. Tombol berikutnya terkunci
assert.ok(!/nextBtn\.style\.opacity = passedNow \? 1 : 0\.6/.test(html), 'jangan kembali ke tombol pudar 0.6');
assert.match(html, /nextBtn\.classList\.toggle\('terkunci', !passedNow\)/, 'kelas terkunci saat kuis belum lulus');
assert.match(html, /<p class="modul-nav-hint" id="modul-nav-hint" hidden>[^<]*70%/, 'keterangan alasan terkunci harus ada');
assert.match(html, /if \(passed\) \{\s*const nb = document\.getElementById\('modul-nav-next'\);\s*if \(nb\) \{ nb\.classList\.remove\('terkunci'\)/, 'tombol terbuka begitu kuis lulus');
assert.match(css, /\.modul-footer-nav-btn\.primary\.terkunci\s*\{/, 'CSS gaya terkunci harus ada');

// 7. Tombol emas bertulisan navy
const primer = css.match(/#view-modul \.modul-footer-nav-btn\.primary \{[^}]*\}/);
assert.ok(primer, 'aturan tombol utama harus ada');
assert.match(primer[0], /color: var\(--d-navy-900\)/, 'tombol utama emas memakai teks navy');
assert.ok(!/color:\s*#fff/i.test(primer[0]), 'tombol utama tidak boleh bertulisan putih');

// 8. Chip hero S6
assert.match(html, /if \(_ringkas\) esaIsiMetaRingkas\(module, trackId, levelId\);/, 'hero S6 diisi chip info');
const chipFn = potong('function esaIsiMetaRingkas', '\n}');
for (const kata of ["(module.giz ? 'Opsional · Modul' : module.iso ? 'Modul' : 'Unit') + ' <strong>'", 'ESA_KELOMPOK_DIT', 'data-status-quiz'])
  assert.ok(chipFn.includes(kata), 'esaIsiMetaRingkas harus memuat ' + kata);

// 9. Kuning terang di CSS materi
const materiCss = potong('<style id="esa-materi-css">', '</style>');
assert.ok(!/#ffd84a/i.test(materiCss), 'CSS materi/pembaca bab memakai emas merek, bukan #ffd84a');

console.log('modul-desain: semua pemeriksaan lolos');
