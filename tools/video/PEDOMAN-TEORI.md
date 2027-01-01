# Pedoman video teori (gaya akademik, 4–5 menit)

Berlaku untuk naskah dengan `"gaya":"teori"`. Dipakai untuk modul yang intinya konsep, hukum, rumus, atau kerangka. Modul prosedur, K3, dan pekerjaan lapangan tetap memakai cerita kasus (`PEDOMAN.md`). Aturan fakta, ikon, format angka, dan adegan umum di `PEDOMAN.md` tetap berlaku; yang berbeda ditulis di sini. Contoh jadi: `data/video/3G.07.json`.

## Susunan
Tanpa cerita pembuka, tanpa tokoh, tanpa adegan `tempat`. 4–6 bab, 11–17 adegan, sekitar 450–520 kata:
1. **Tujuan dan pengertian** – `tujuan` (3–4 capaian), lalu `definisi` istilah pokok beserta bagiannya.
2. **Hukum atau prinsip dasar** – kenapa bisa begitu, dari sebab yang paling awal.
3. **Penurunan** – dari prinsip ke rumus atau kerangka, baris demi baris, setiap baris diberi alasan.
4. **Contoh soal** – satu hitungan dikerjakan sampai selesai, beserta satuannya.
5. **Batas berlaku** – asumsi, kondisi yang membuat teori tidak lagi tepat, atau kekeliruan konsep yang umum.
6. **Rangkuman** – 3–5 butir.

Satu `tebak` (tampil sebagai "Cek pemahaman") menguji konsep yang baru dijelaskan, diletakkan setelah penjelasannya. Modul tanpa rumus memakai `definisi` kedua, `lapis3d`, `alur3d`, `banding`, atau `grafik` untuk menyusun kerangka teorinya; jangan memaksakan rumus.

## Bahasa
Seperti dosen yang jelas dan tenang: kalimat lengkap, istilah baku, tetapi pendek dan mudah. Boleh "kita" dan "kamu". Jangan kata obrolan (nggak, kok, bikin, cuma, gimana, kayak, makanya, soalnya) dan jangan gaya laporan (Anda, yakni, apabila, dengan demikian, dalam rangka).
- Setiap istilah didefinisikan saat pertama muncul, baru dipakai.
- Setiap lambang disebut artinya dan satuannya.
- Rumus diucapkan dengan nama besarannya, bukan hurufnya: "frekuensi sama dengan jumlah kutub dikali putaran, dibagi 120".
- Perumpamaan boleh satu bila benar-benar menolong, bukan sebagai pengganti penjelasan.

## Kepala berkas
Tambahkan `"gaya":"teori"` dan `"acuan"` (≤120 huruf, dari bagian [sumber] di bahan; tampil di layar penutup). `judul` menyebut konsepnya dengan jelas, misalnya "Generator sinkron: dari putaran menjadi tegangan tiga fase".

## Adegan khusus teori
Nomor kalimat dihitung dari 0; unsur muncul tepat saat kalimatnya diucapkan.

| t | isi |
|---|---|
| `tujuan` | `isi` [[ikon, capaian ≤76]] 3–4, `s` |
| `definisi` | `ikon`, `istilah` ≤40, `arti` ≤190, `sArti`, opsional `bagian` [[ikon, nama ≤26, ket ≤84, kalimat]] 2–4 |
| `rumus` | `judul`, `rumus`, `sRumus`, `lambang` [[lambang, arti ≤44, satuan ≤26, kalimat]] 1–5 (semua lambang di rumus wajib ada), opsional `catatan` [teks ≤110, kalimat] |
| `turunan` | `judul`, `baris` [[rumus, alasan ≤64, kalimat]] 3–5; baris terakhir adalah hasil |
| `gelombang` | rotor berputar dan gelombangnya: `kutub` (2, 4, 6, 8), `tiga` (kalimat saat tiga fase muncul), `tanda` [[teks ≤62, kalimat]] |
| `vektor` | `judul`, `panah` [{nama, dari:[x,y], ke:[x,y], ket ≤62, warna (emas, biru, jingga, hijau, ungu), s, sisi:"kiri" bila label di sisi lain}] 2–4, opsional `ubah` [{panah, dari, ke, s}], `siku` [x,y], `sudut` [panah, nama, kalimat], `hasil` [rumus, kalimat] |

Penulisan rumus: `{a|b}` pecahan, `√{a}` akar, `x_{s}` indeks bawah, `x^{2}` pangkat. Contoh: `I = {S|√{3} × V}`. Rumus kimia dan satuan ditulis di antara petik tunggal supaya tegak dan tidak dianggap lambang: `'H_{2} + ½O_{2} → H_{2}O'`. `Σ` dibaca sebagai operator. Huruf tunggal menjadi lambang miring, kata biasa tetap tegak.

Wajib: dibuka `tujuan`; minimal satu `definisi`; ada `rumus`, `turunan`, atau `definisi` kedua; tepat satu `tebak`; minimal satu adegan 3D; minimal satu dari `hitung`/`grafik`/`batang3d`; ditutup `rangkum`; minimal 7 jenis; jenis sama tidak berurutan.
