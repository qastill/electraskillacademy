# Realistic catalog artwork

All 120 Library titles and all 73 simulator, virtual-lab and calculator entries resolve to local realistic imagery through `esaCatalogCover` / `esaCatalogArt` in `catalog-art.js`.

Fifteen original portrait illustrations were generated with the built-in image_gen tool. Exact prompts are recorded in `catalog-art-prompts.json`. Production copies are 640 × 960 WebP, quality 82, totaling about 1.1 MB. Related titles and editions share topic artwork and retain their own HTML title, author and edition. Five existing Library cover paintings and relevant existing Academy photographs are reused without modification.

Images are decorative, lazy-loaded, and decoded asynchronously. Fixed card geometry prevents loading shifts. Book titles are selectable HTML, not generated lettering. Failed images reveal the existing inline vector fallback; books retain all metadata. These are editorial cover illustrations, not wiring instructions.

Validation: `node tests/academy-labs.test.mjs` checks every catalog entry, all 16 Academy practice sections, local asset existence and critical topic mapping. Browser checks verify all 120 cover image decodes, title/metadata containment at 1440/390/320px, fallback visibility and original book destinations.

## Sampul lab (img/lab/)

Tiap simulator, lab virtual, kalkulator, dan latihan di Katalog Praktik punya sampul sendiri: 142 gambar 3D, satu per lab, memperlihatkan alat yang dipakai di lab itu. Tidak ada dua lab dengan sampul yang sama; `tests/praktik-deck.test.mjs` menjaganya.

- Gambar dirender dari model yang dibuat sendiri dengan Blender (`bpy`, Cycles), tanpa foto stok dan tanpa merek. Sumbernya di `tools/lab-cover/`: `parts.py` berisi komponen (MCB, motor, panel, trafo, dan lainnya), `adegan*.py` berisi satu adegan per id lab, `jalan.py` merendernya, `webp.py` mengubahnya ke WebP 720×450.
- Menambah lab: tulis adegan `@s('<id-lab>', ...)`, render, jalankan `webp.py`, lalu tambahkan id-nya ke daftar `SAMPUL` di `catalog-art.js`.
- Lab yang belum ada di daftar tetap memakai gambar per topik.

## Sampul modul Teori (img/modul/)

Semua modul unit kerja yang tampil di kurikulum punya sampul. 206 di antaranya gambar 3D dari sumber yang sama dengan sampul lab (`tools/lab-cover/modul1.py` s.d. `modul4.py`, 800×450). Gambarnya tidak memuat judul, jadi kodenya tidak didaftarkan di `MODULE_THUMBS_BERKODE`. `tests/module-thumbs.test.mjs` menolak modul tampil tanpa sampul dan dua modul dengan gambar lokal yang sama.

Halaman Praktik di tiap peran disusun oleh `academy-labs.js` (kartu per tingkat) dan `praktik-deck.js` (slide satu layar, Uji tingkat). Soal uji diambil dari `data/lab-panduan.js` dan `data/lab-uji.js`.
