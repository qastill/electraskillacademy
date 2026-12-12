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
    "kenapa": [{ "k": "Perumpamaan", "t": "…" }, { "k": "Fungsi", "t": "…" }],
    "bisa": ["3–5 kalimat 'Menghitung …', kata kerja yang bisa diamati"],
    "hasil": "Dokumen atau hasil kerja nyata yang kamu punya di akhir unit.",
    "bekal": "Yang sebaiknya sudah kamu tahu sebelum mulai (1 kalimat)."
  },
  "singkatan": [{ "s": "SME", "p": "Sistem Manajemen Energi", "a": "Arti dalam 1 kalimat sederhana." }],
  "kata": [{ "t": "Ruang lingkup", "a": "Arti sederhana 1–2 kalimat.", "contoh": "Contoh pemakaian yang konkret." }],
  "teori": [{ "nama": "Definisi Isu Internal dan Isu Eksternal", "inti": "1 kalimat", "butir": [{ "k": "Isu internal", "t": "Isu yang berasal dari dalam organisasi, misalnya …" }], "analogi": "Perumpamaan sehari-hari", "rumus": "opsional: rumus + arti tiap simbol" }],
  "inti": [{ "judul": "Identifikasi Isu Internal dan Eksternal", "poin": "1 kalimat inti", "butir": [{ "k": "Langkah 1 · PESTLE", "t": "…" }],
    "analogi": "Perumpamaan sehari-hari untuk topik ini (1–2 kalimat)", "ingat": "1 kalimat untuk diingat",
    "studi": { "judul": "Register Kepatuhan Gedung 18 Lantai", "soal": "opsional bila pendalaman punya contoh hitung", "langkah": ["opsional"], "hasil": "opsional",
      "keluaran": { "judul": "Entri register kewajiban kepatuhan", "tabel": { "head": ["Persyaratan", "Isi kewajiban", "Bukti"], "rows": [["PP 33/2023", "…", "…"]] }, "catatan": "opsional" } } }],
  "peta": { "baca": [{ "k": "Pusat", "t": "…" }, { "k": "Urutan baca", "t": "…" }], "cabang": ["1–2 kalimat per cabang map.b, urutan sama"],
    "urutan": { "judul": "Urutan Tepat Menyusun Konteks Organisasi", "alasan": "opsional", "langkah": [{ "k": "Isu internal", "klausul": "4.1", "t": "Apa yang dikerjakan", "hasil": "Dokumen hasilnya" }] } },
  "kasus": {
    "judul": "Penentuan Kewajiban Manajemen Energi PT Kardus Jaya", "cerita": [{ "k": "Tokoh", "t": "…" }, { "k": "Permintaan", "t": "…" }],
    "data": [["Listrik PLN", "26.500 MWh per tahun"]],
    "tanya": "Pertanyaan yang harus dijawab",
    "langkah": [{ "t": "Apa yang dilakukan", "isi": "Isi/hitungan lengkap dengan angka", "kenapa": "Alasan langkah ini" }],
    "jawaban": "Jawaban akhir", "pelajaran": [{ "k": "Prinsip", "t": "…" }]
  },
  "langkah": [{ "t": "Judul langkah (kata kerja)", "cara": "2–4 kalimat", "kenapa": "1 kalimat", "hasil": "Hasil langkah ini",
    "contoh": { "judul": "PT Kardus Jaya", "tabel": { "head": ["Kolom 1", "Kolom 2"], "rows": [["…", "…"], ["…", "…"]] }, "catatan": "opsional" } }],
  "rangkuman": ["5–8 kalimat ringkas"],
  "cek": [{ "q": "Pertanyaan", "a": "Jawaban" }]
}
```

Jumlah: `bisa` 3–5, `singkatan` ≥ 3, `kata` 6–14, `teori` 3–5, `inti` = jumlah
pendalaman modul (urutan sama), `peta.cabang` = jumlah cabang `map.b`,
`kasus.data` 2–8, `kasus.langkah` 4–7, `langkah` 6–10, `rangkuman` 5–8,
`cek` 5–8 (dari mudah ke sulit). Poin berlabel: `tujuan.kenapa` 2–4,
`teori[].butir` 3–6, `inti[].butir` 3–8, `peta.baca` 2–5, `kasus.cerita` 2–6,
`kasus.pelajaran` 1–3.

## Acuan resmi unit kompetensi

Isi setiap modul unit SKKNI harus menutup **elemen kompetensi dan kriteria unjuk
kerja (KUK) resmi** di `sertifikasi-energi/skkni/<skema>.json` (disalin dari
lampiran SKKNI di JDIH Kemnaker). Halaman modul menampilkan nomor urut dan kode
unit ("Unit 3 dari 15 · M.74AEN00.003.2") serta daftar KUK resmi. Setiap KUK
harus bisa ditemukan penjelasannya di teori, inti, atau langkah modul itu.

## Perumpamaan di setiap topik

`inti[].analogi` wajib: satu perumpamaan sehari-hari (1–2 kalimat, 20–320 huruf)
yang membuat topik itu mudah dibayangkan pemula, misalnya "Neraca energi seperti
struk belanja bulanan: total di bawah harus sama dengan jumlah tiap barisnya."
Perumpamaan harus tepat secara teknis; jangan memakai perumpamaan yang menyesatkan.

## Urutan kerja di peta konsep (opsional)

`peta.urutan` mengganti kartu cabang peta konsep (di desktop) dengan langkah
bernomor "urutan tepat menyusun …": 3–9 langkah, tiap langkah punya `k` (nama),
`t` (apa yang dikerjakan), `hasil`, dan boleh `klausul`. Judulnya judul formal.

## Studi kasus dan contoh hasil

Setiap topik inti dan setiap langkah kerja wajib menunjukkan **seperti apa hasil
kerjanya**, bukan hanya menyebut nama dokumennya.

- `inti[].studi`: studi kasus topik itu. Soal, langkah, dan hasil diambil dari
  contoh hitung pendalaman bila ada (tidak perlu ditulis ulang); bila tidak ada,
  tulis sendiri `soal` (kasus konkret dengan angka), `langkah` (2–8), dan `hasil`.
  `keluaran` wajib: tabel isian nyata yang dihasilkan kasus itu (register, lembar
  hitung, matriks, notulen, daftar periksa), 2–5 kolom dan 2–8 baris.
- `langkah[].contoh`: tabel isian nyata yang dihasilkan langkah kerja itu, memakai
  data contoh kasus modul supaya angkanya nyambung dari langkah ke langkah.
- Semua angka di tabel harus cocok dengan soal dan hitungannya (hitung ulang).
  Baris yang diawali "Total", "Jumlah", "Status", atau "Kesimpulan" ditebalkan.
- Angka ilustrasi diberi catatan; aturan dan angka resmi hanya yang sudah ada di
  modul atau pendalamannya.

## Poin, bukan narasi

Penjelasan tidak ditulis sebagai paragraf. Setiap penjelasan adalah daftar poin
`{ "k": label, "t": isi }`:

- **Satu gagasan per poin.** Isi poin 1–2 kalimat pendek, paling banyak sekitar
  260 huruf. Jangan merangkai poin dengan "Lalu", "Setelah itu", "Pertama".
- **Label menyebut jenis gagasannya**, 1–5 kata: `Definisi`, `Isu internal`,
  `Contoh`, `Fungsi`, `Syarat`, `Rumus`, `Ambang PP 33/2023`, `Langkah 1`,
  `Kesalahan 2`, `Perhatian`. Untuk urutan kerja pakai `Langkah 1`, `Langkah 2`, …
- **Definisi didahulukan.** Bila sebuah bagian membandingkan dua hal, tulis
  definisi masing-masing sebagai poin sendiri (mis. `Isu internal` lalu
  `Isu eksternal`), baru alat atau contohnya.
- Semua fakta, angka, dan singkatan dari penjelasan lama harus tetap ada.

## Judul formal

Judul teori (`teori[].nama`), judul topik inti (`inti[].judul`), dan judul kasus
(`kasus.judul`) ditulis seperti judul subbab buku ajar:

- Frasa benda yang baku dan akademik, bukan kalimat obrolan. Contoh:
  "Dua arah isu: dari dalam dan dari luar" → "Definisi Isu Internal dan Isu
  Eksternal"; "Menyetarakan energi dengan TOE" → "Penyetaraan Energi dalam
  Satuan TOE"; "Jebakan dan pertanyaan asesor" → "Kesalahan Umum dan
  Pertanyaan Asesor".
- Huruf besar di awal setiap kata, kecuali kata tugas (dan, atau, di, ke, dari,
  yang, untuk, pada, dengan, sebagai, dalam, terhadap, menurut, sebelum,
  setelah, saat, karena, akibat, …). Singkatan dan
  satuan tetap seperti aslinya (ISO, kWh).
- Tanpa sapaan "kamu".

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
