# DESIGN.md — Electra Skill Academy

Panduan desain untuk halaman belajar Electra Skill Academy (halaman modul,
materi, pembaca bab, kuis, dan Asisten Modul). Formatnya mengikuti sembilan
bagian DESIGN.md yang lazim dipakai agen AI (tema, warna, huruf, komponen,
tata letak, kedalaman, boleh/jangan, responsif, panduan prompt), tetapi isinya
khusus identitas Electra: navy dan emas, huruf serif untuk judul.

Berkas yang menerapkan panduan ini untuk halaman modul: `modul-desain.css`.
Tulis aturan baru di sana, bukan sebagai `style="..."` di HTML.

---

## 1. Tema visual dan suasana

- **Kesan yang dicari:** ruang belajar profesional untuk insinyur dan auditor
  energi. Tenang, rapi, berwibawa, tidak ramai. Mirip buku teknis yang dicetak
  baik, bukan aplikasi permainan.
- **Dua lapis:** pita gelap (navy) untuk identitas dan judul; permukaan terang
  (kertas krem dan kartu putih) untuk membaca lama.
- **Emas adalah satu-satunya aksen.** Dipakai untuk penanda aktif, garis
  aksen, dan tombol utama. Bukan untuk teks kecil di atas putih.
- **Tanpa emoji di antarmuka tetap** (tab, tombol, judul panel). Ikon memakai
  SVG garis 1,7 px, sudut membulat, `currentColor`. Emoji boleh di isi
  percakapan AI atau pesan toast.

## 2. Palet warna dan peran

| Token | Nilai | Peran |
|---|---|---|
| `--d-navy-950` | `#11131f` | Latar paling gelap, tirai (scrim) video terkunci |
| `--d-navy-900` | `#1a1d2e` | Pita hero, kepala Asisten, teks utama |
| `--d-navy-800` | `#252940` | Gradasi pita, kartu gelap |
| `--d-navy-700` | `#2d3148` | Ujung gradasi |
| `--d-gold-500` | `#c9a96e` | Aksen merek: garis tab aktif, tombol utama, ikon aktif |
| `--d-gold-400` | `#d4af6a` | Teks dan ikon emas **di atas navy** |
| `--d-gold-700` | `#7a6235` | Teks emas **di atas putih/krem** (kontras ≥ 4,5:1) |
| `--d-paper` | `#ece7dc` | Latar halaman |
| `--d-cream` | `#faf7f0` | Permukaan lembut di dalam kartu (kotak outcome, chip) |
| `--d-card` | `#ffffff` | Kartu utama |
| `--d-ink` | `#1a1d2e` | Teks judul dan isi utama |
| `--d-ink-2` | `#3d4052` | Teks isi |
| `--d-ink-3` | `#5a5c6b` | Teks pendukung |
| `--d-ink-mute` | `#6b6e7e` | Keterangan kecil (kontras ≥ 4,5:1 di putih) |
| `--d-line` | `rgba(26,29,46,.09)` | Garis pemisah dan bingkai kartu |
| `--d-teal` | `#0f766e` | **Khusus** pustaka acuan (standar, SKKNI, regulasi) |
| `--d-ok` | `#059669` | Status lulus / benar |
| `--d-bad` | `#c0392b` | Status salah / kuota hampir habis |

Aturan:
- Teks putih **tidak** boleh di atas emas (kontras ±2,3:1). Tombol emas
  memakai teks navy.
- Teks emas `#c9a96e` tidak dipakai untuk teks kecil di atas putih; pakai
  `--d-gold-700`.
- Hijau dan merah hanya untuk status, selalu disertai ikon atau kata
  ("Lulus", "Salah"), tidak hanya warna.

## 3. Aturan tipografi

- **Judul:** Cormorant Garamond 600–700. Dipakai untuk judul halaman (h1),
  judul panel, nama Asisten. Tracking `-0.01em` sampai `-0.02em`.
- **Isi dan antarmuka:** Inter 400/500/600. Tab, tombol, chip, isi materi.
- **Angka** (timer, hitungan soal, skor): `font-variant-numeric: tabular-nums`.
- **Skala:** h1 hero `clamp(28px, 3.4vw, 40px)`; judul panel 20–22 px;
  isi 14–15 px, tinggi baris 1,7; keterangan 12–12,5 px.
- **Huruf kapital** hanya untuk label kecil (≤ 11 px, tracking 0,08–0,12em)
  seperti remah roti dan label bagian. Tombol dan tab memakai huruf biasa
  (sentence case), tanpa jarak huruf lebar.
- Paragraf panjang dibatasi ±70 karakter per baris (`max-width: 68ch`).
- `text-wrap: balance` untuk judul agar tidak ada satu kata menggantung.

## 4. Gaya komponen

**Kartu konten modul.** Satu kartu putih membungkus tab, panel, dan navigasi
bawah. Sudut 16 px, bayangan berwarna navy tipis
(`0 1px 2px rgba(26,29,46,.05), 0 8px 24px rgba(26,29,46,.06)`). Bagian di
dalamnya tidak punya bingkai sendiri; pemisahnya garis `--d-line`.

**Tab.** Ikon SVG 16 px + label 13,5 px. Diam: `--d-ink-3`. Hover: teks navy,
latar `rgba(26,29,46,.03)`. Aktif: teks navy 600 + garis bawah emas 2 px.
Hitungan soal tampil sebagai lencana kecil.

**Tombol aksi kecil** (Simpan, Catatan, Rating). Kotak ikon 36 × 36 px, sudut
10 px, bingkai `--d-line`. Label tetap ada untuk pembaca layar dan `title`.
Status tersimpan: ikon terisi emas.

**Tombol utama.** Latar `--d-gold-500`, teks `--d-navy-900`, 600, sudut 10 px.
Hover: sedikit lebih terang dan naik 1 px. Tekan: `translateY(1px)`.
**Tombol kedua.** Latar putih, bingkai `--d-line`, teks navy.
**Tombol terkunci** (modul berikutnya sebelum lulus kuis): gaya tombol kedua
dengan ikon gembok dan keterangan alasan di bawahnya, bukan tombol pudar.

**Chip pertanyaan Asisten.** Latar putih, bingkai `rgba(201,169,110,.45)`,
teks `--d-gold-700`, sudut penuh. Hover: latar `--d-cream`.

**Kotak outcome.** Latar `--d-cream`, garis kiri emas 3 px, judul label kecil
kapital `--d-gold-700`, tanda centang emas.

**Panel terkunci (video).** Gambar sampul dikaburkan dan digelapkan, tirai
gradasi dari kiri (`--d-navy-950` 94 % → 30 %), isi rata kiri maksimum
520 px. Lencana "Video terkunci" dengan ikon gembok SVG.

**Fokus.** Semua elemen yang bisa diklik punya cincin fokus
`0 0 0 3px rgba(201,169,110,.55)` saat `:focus-visible`.

## 5. Prinsip tata letak

- Lebar isi halaman modul maksimum 1320 px, gutter 40 px (16 px di HP).
- Layar ≥ 1200 px: dua kolom, isi `minmax(0,1fr)` + Asisten 430 px, jarak 24 px.
- Hero: remah roti → judul → baris chip info (unit ke berapa, kelompok DIT,
  status kuis). Tidak ada ruang kosong besar di kanan tanpa isi.
- Ritme jarak: kelipatan 4 px (8, 12, 16, 20, 24, 32).
- Satu kartu = satu tugas. Jangan menumpuk kartu di dalam kartu kecuali untuk
  daftar butir (soal kuis, ubin bab).

## 6. Kedalaman dan elevasi

| Lapis | Pemakaian | Bayangan |
|---|---|---|
| 0 | Latar halaman | — |
| 1 | Kartu modul, kartu Asisten | `0 1px 2px rgba(26,29,46,.05), 0 8px 24px rgba(26,29,46,.06)` |
| 2 | Hover ubin/kartu | `0 10px 28px rgba(26,29,46,.10)` |
| 3 | Tombol utama | `0 4px 14px rgba(201,169,110,.35)` |

Bayangan selalu berwarna navy atau emas, tidak hitam murni. Cahaya datang dari
atas (offset y positif saja).

## 7. Boleh dan jangan

Boleh:
- Satu aksen (emas), navy sebagai warna dasar gelap.
- Ikon SVG garis yang konsisten tebalnya.
- Keterangan yang menjelaskan alasan ("Lulus kuis ≥ 70 % untuk membuka").

Jangan:
- Emoji sebagai ikon tab atau tombol.
- Teks putih di atas emas, atau teks emas kecil di atas putih.
- Gaya `style="..."` baru di HTML untuk tampilan; pakai kelas.
- Tombol pudar (`opacity`) sebagai satu-satunya tanda terkunci.
- Gradasi ungu-biru, bayangan hitam pekat, sudut membulat sama di semua elemen.
- Huruf kapital berjarak lebar pada tombol dan tab.

## 8. Perilaku responsif

- **≥ 1200 px:** dua kolom, Asisten menempel setinggi layar.
- **901–1199 px:** dua kolom sempit (Asisten 340 px), tab bisa digeser.
- **≤ 900 px:** tab disembunyikan, panel Video → Materi → Kuis ditumpuk dengan
  judul panel (serif, tanpa emoji). Tombol aksi tetap di kanan atas kartu.
- **≤ 640 px:** gutter 12–16 px, tombol navigasi bawah selebar penuh dan
  bertumpuk, chip Asisten satu baris yang bisa digeser.
- Tidak boleh ada gulir horizontal halaman di 390 px.
- Target sentuh minimal 40 × 40 px.

## 9. Panduan prompt untuk agen

Saat meminta agen mengubah tampilan halaman belajar Electra:

> Ikuti DESIGN.md di akar repo. Identitas: navy `#1a1d2e` + satu aksen emas
> `#c9a96e`, judul Cormorant Garamond, isi Inter. Ikon SVG garis 1,7 px tanpa
> emoji. Teks emas di atas putih memakai `#7a6235`; tombol emas bertulisan navy.
> Tulis CSS di `modul-desain.css` dengan awalan `#view-modul`, jangan menambah
> `style="..."`. Periksa di 1440 px dan 390 px: tanpa gulir horizontal, tanpa
> galat JavaScript, fokus keyboard terlihat.
