# Lapisan "ajar": modul Energy Audit yang runut dan mudah dipahami

Satu berkas `<kode>.json` per modul jalur S6 (3F.xx, 4F.xx, 5F.xx). Berkas ini
ditulis ulang dari bahan modul (`data/materi-s6.js`: tujuan, konsep, istilah,
kunci, pendalaman, map, praktik, salah, dit) supaya setiap modul punya alur
belajar yang SAMA, mengikuti pola modul kompetensi internasional (ILO/CBLM):

| Bab | Isi | Sumber di berkas ini |
|-----|-----|----------------------|
| 1 | Tujuan belajar | `tujuan` |
| 2 | Kata & singkatan | `singkatan`, `kata` |
| 3 | Teori dasar | `teori` (+ angka kunci modul) |
| 4.x | Inti materi, satu sub-bab per topik pendalaman | `inti[i]` + pendalaman ke-i (dibuka sebagai "Pelajari lebih dalam") |
| 5 | Peta konsep | `peta` + mind map modul |
| 6 | Contoh kasus | `kasus` (+ grafik, + kasus DIT bila ada) |
| 7 | Langkah demi langkah | `langkah` (+ flow chart, masukan/keluaran, kesalahan umum) |
| 8 | Rangkuman & cek diri | `rangkuman`, `cek` |

Diperiksa oleh `node tools/cek-ajar.mjs`; dirakit ke `data/materi-s6.js` oleh
`node tools/build-materi-s6.mjs` (kunci `ajar`).

## Bentuk data

```json
{
  "kode": "3F.01",
  "tujuan": {
    "kenapa": "2–3 kalimat: mengapa unit ini penting, dengan perumpamaan sehari-hari.",
    "bisa": ["3–5 kalimat 'Menghitung …', kata kerja yang bisa diamati"],
    "hasil": "Dokumen atau hasil kerja nyata yang kamu punya di akhir unit.",
    "bekal": "Yang sebaiknya sudah kamu tahu sebelum mulai (1 kalimat)."
  },
  "singkatan": [{ "s": "SME", "p": "Sistem Manajemen Energi", "a": "Arti dalam 1 kalimat sederhana." }],
  "kata": [{ "t": "Ruang lingkup", "a": "Arti sederhana 1–2 kalimat.", "contoh": "Contoh pemakaian yang konkret." }],
  "teori": [{ "nama": "Nama teori/prinsip", "inti": "1 kalimat", "jelas": "3–5 kalimat sederhana", "analogi": "Perumpamaan sehari-hari", "rumus": "opsional: rumus + arti tiap simbol" }],
  "inti": [{ "judul": "Judul topik", "poin": "1 kalimat inti", "jelas": "4–7 kalimat sederhana", "ingat": "1 kalimat untuk diingat" }],
  "peta": { "baca": "2–3 kalimat cara membaca peta", "cabang": ["1–2 kalimat per cabang map.b, urutan sama"] },
  "kasus": {
    "judul": "…", "cerita": "3–5 kalimat: tokoh, tempat, masalah",
    "data": [["Listrik PLN", "26.500 MWh per tahun"]],
    "tanya": "Pertanyaan yang harus dijawab",
    "langkah": [{ "t": "Apa yang dilakukan", "isi": "Isi/hitungan lengkap dengan angka", "kenapa": "Alasan langkah ini" }],
    "jawaban": "Jawaban akhir", "pelajaran": "1–2 kalimat pelajaran"
  },
  "langkah": [{ "t": "Judul langkah (kata kerja)", "cara": "2–4 kalimat", "kenapa": "1 kalimat", "hasil": "Hasil langkah ini" }],
  "rangkuman": ["5–8 kalimat ringkas"],
  "cek": [{ "q": "Pertanyaan", "a": "Jawaban" }]
}
```

Jumlah: `bisa` 3–5, `singkatan` ≥ 3, `kata` 6–14, `teori` 3–5, `inti` = jumlah
pendalaman modul (urutan sama), `peta.cabang` = jumlah cabang `map.b`,
`kasus.data` 2–8, `kasus.langkah` 4–7, `langkah` 6–10, `rangkuman` 5–8,
`cek` 5–8 (dari mudah ke sulit).

## Gaya bahasa

- Sapa pembaca dengan "kamu". Kalimat pendek, satu gagasan per kalimat.
  Bayangkan mengajari anak SD yang cerdas: tidak ada lompatan logika.
- Setiap singkatan yang dipakai di berkas ini wajib ada di `singkatan`
  (pemeriksa menolak singkatan yang tidak dijelaskan). Satuan umum seperti
  kWh, MWh, GJ, kW boleh tanpa entri, tetapi satuan yang tidak lazim
  (TOE, Nm³, kVArh) sebaiknya dijelaskan.
- Jangan mengarang aturan, ambang, standar, atau faktor konversi. Semua angka
  resmi harus berasal dari bahan modul. Angka kasus boleh fiktif, tetapi
  hitungannya harus benar.
- Angka gaya Indonesia: 1.234,5. Teks polos: tanpa HTML, markdown, atau emoji.
