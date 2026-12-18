# Modul jalur S24 · ISO & Sistem Manajemen Terintegrasi

Jalur S24 adalah katalog pelatihan ISO (bukan skema BNSP). Rencana lengkapnya
ada di `paket.json`: empat paket (tahap L3–L6), kelompok modul per paket, 30
modul (kode 3Y.xx, 4Y.xx, 5Y.xx, 6Y.xx), dan katalog pelatihan yang memetakan
nama pelatihan di pasar ke modul S6 dan S24.

Setiap modul punya dua berkas:

| Berkas | Isi | Pemeriksa |
|--------|-----|-----------|
| `sertifikasi-energi/iso/<kode>.json` | sumber modul: elemen, konsep, mind map, rumus kunci, praktik, kesalahan, video, visual, pendalaman per topik, 30 soal | `node tools/cek-iso.mjs <kode>` |
| `sertifikasi-energi/ajar/<kode>.json` | lapisan ajar 8 bab (lihat `../ajar/PANDUAN.md`) | `node tools/cek-ajar.mjs <kode>` |

Keduanya dirakit oleh `node tools/build-materi-s6.mjs` ke `data/materi-iso.js`
dan `data/quiz-bank-iso.js`, dan CURRICULUM.S24 di `data/app-data.js`.

## Bentuk sumber modul

Sama dengan modul GIZ (`sertifikasi-energi/giz/NN.json`, contoh lengkap
`giz/04.json`), kecuali bagian identitas:

```json
{
  "kode": "3Y.01",
  "judul": "sama persis dengan paket.json",
  "standar": "ISO 19011:2026",
  "klausul": "Klausul 4–5; ISO 50001:2018 klausul 9.2",
  "elemen": ["3–4 hal yang dipelajari"],
  "bukti": "Hasil kerja yang diharapkan (≥ 30 karakter)",
  "tujuan": ["3–4"],
  "konsep": ["3–4 paragraf ≥ 250 karakter"],
  "map": { "c": "pusat", "b": [{ "t": "≤ 34 kar", "l": ["3 butir ≤ 48 kar"] }] },
  "kunci": ["3–6 rumus atau aturan kunci"],
  "praktik": ["4–6"],
  "salah": ["3–4"],
  "video": [{ "id": "11 karakter", "t": "judul", "ch": "kanal" }],
  "visual": { "analogi", "angka", "masuk", "keluar", "alur", "grafik", "istilah", "detail" },
  "pendalaman": [ "3–8 bab, bentuk bab lihat tools/cek-pendalaman.mjs" ],
  "soal": [ "tepat 30: enam pertama t=konsep, ≥ 4 hitung (atau tanpaHitung: true), kunci tersebar 5–10 per posisi" ]
}
```

## Aturan isi

1. **Edisi terbaru dan benar.** Per Desember 2026: ISO 19011:2026 (Mei 2026,
   menggantikan 2018), ISO 14001:2026 (April 2026), ISO 50001:2018 + Amd 1:2024,
   ISO 45001:2018 + Amd 1:2024 (revisi pada tahap DIS 2026, edisi baru
   diperkirakan 2027), ISO 55000:2024 dan ISO 55001:2024, IEC 60034-30-1:2025
   (menambah IE5), ISO 50100:2026 (dekarbonisasi). Periksa edisi standar lain
   dengan WebSearch sebelum menulis. Jangan mengarang nomor klausul, ambang,
   atau tahun. Bila tidak pasti, jangan ditulis.
2. **Hak cipta.** Jangan menyalin kalimat standar ISO/IEC. Tulis judul klausul
   dan jelaskan isinya dengan kata-kata sendiri, ditambah contoh lapangan.
3. **Konteks Indonesia.** Pakai contoh pabrik, gedung, dan utilitas di
   Indonesia dan regulasi yang berlaku (PP 33/2023, UU 32/2009, PP 22/2021,
   PP 50/2012, UU 1/1970, Perpres 98/2021) hanya bila relevan dan pasti.
4. **Video nyata.** Setiap id video wajib dicek:
   `curl -s "https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=<ID>&format=json"`
   harus mengembalikan JSON; isi `t` dan `ch` dari judul dan kanal hasil cek itu
   (judul boleh diterjemahkan singkat). Jangan menebak id.
5. **Sertifikat.** Modul ini pelatihan. Jangan menjanjikan sertifikat BNSP,
   gelar auditor terdaftar (IRCA, Exemplar Global), atau sertifikasi ISO.
6. **Bahasa.** Bahasa Indonesia sederhana, kalimat pendek, angka gaya Indonesia
   (1.234,5), teks polos tanpa HTML, markdown, atau emoji. Singkatan yang dipakai
   di berkas ajar wajib dijelaskan di `singkatan`.
