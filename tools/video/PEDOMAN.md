# Pedoman naskah video materi (4–5 menit, bersuara, animatif)

Satu berkas `data/video/<kode>.json` = satu video. Contoh jadi yang dijadikan patokan mutu: `data/video/4F.29.json` (abaikan `durasi`, `waktu`, `v`: itu diisi mesin suara, jangan ditulis).

Alur kerja: `node tools/video/bahan.mjs <kode>` → tulis JSON → `node tools/video/cek.mjs data/video/<kode>.json` sampai OK. Jangan mengubah berkas lain.

## Cerita, bukan PPT yang dibacakan
Modul ini sudah punya PPT. Video harus memberi sesuatu yang lain: satu kejadian nyata yang membuat penasaran, lalu penjelasan sebab akibatnya sampai peserta bisa memutuskan sendiri di lapangan. Jangan memakai urutan, judul, atau contoh angka yang sama dengan PPT.

Modul yang intinya konsep dan rumus memakai gaya lain: lihat `PEDOMAN-TEORI.md`.

4–6 bab, 11–17 adegan, sekitar 500–580 kata:
1. **Kasus** – kejadian di tempat kerja, diakhiri pertanyaan (pakai `tempat`).
2. **Tebak dulu** – satu `tebak`, jawabannya agak mengejutkan, lalu alasan singkat.
3. **Cara kerja** – gagasan inti dari prinsip paling dasar: kenapa begitu, apa yang terjadi kalau tidak.
4. **Hitungan atau bukti** – satu perhitungan kecil yang diikuti langkah demi langkah, atau satu grafik. Untuk modul tanpa hitungan (K3, prosedur, manajemen): grafik, perbandingan angka, atau daftar periksa berangka dari bahan.
5. **Di lapangan** – kesalahan umum dan cara yang benar.
6. **Rangkuman** – 3–5 butir; kalimat terakhir mengaitkan kembali ke kasus.

Judul bab bebas dan pendek (maks 34 huruf), boleh khas modulnya.

## Kalimat narasi (`kata`): ngobrol, bukan membaca buku
Bayangkan Anda teknisi senior yang menjelaskan ke teman kerja baru sambil ngopi. Santai, hangat, gampang dicerna, tetapi tetap sopan dan isinya benar. Bacakan pelan dalam hati: kalau terdengar seperti laporan, modul, atau terjemahan, tulis ulang.

- Sapa dengan "kamu", ajak dengan "kita". Jangan "Anda", "peserta", "pembaca".
- Kata sehari-hari: pakai, bikin, cari, lihat, cek, kasih, naik, habis, soalnya, makanya, jadi, kalau, cuma, nggak, biar, gimana, kenapa. Hindari: melakukan, dilakukan, merupakan, adalah (bila bisa hilang), terhadap, sehingga, sebagaimana, guna, apabila, oleh karena itu, tersebut, yakni, dalam rangka, mengimplementasikan, mengidentifikasi, memastikan bahwa.
- Kata sambung obrolan secukupnya, tidak di setiap kalimat dan jangan diulang-ulang: "Nah,", "Jadi begini.", "Coba bayangkan", "Terus,", "Ternyata", "Kok bisa?", "Gampangnya begini". Maksimal empat "Nah" dalam satu video.
- Kalimat pendek, 5–16 kata, maksimal 25. Satu gagasan per kalimat. Selingi pertanyaan singkat yang langsung dijawab.
- Setiap istilah teknis diberi perumpamaan dari kehidupan sehari-hari saat pertama muncul. Contoh: faktor daya seperti gelas kopi, isinya kopi dan busanya; tekanan udara seperti meniup balon; proteksi berjenjang seperti satpam kompleks dan satpam rumah. Perumpamaannya harus benar secara teknik. Minimal dua perumpamaan per video.
- Sebut angka seperti orang bicara: "hampir dua kali lipat", "seperempatnya", "kira-kira sejuta setengah sebulan", lalu angka tepatnya bila perlu.
- Jangan bahasa gaul berlebihan (gue, lo, banget di mana-mana, cuy, guys) dan jangan bercanda soal kecelakaan.
- Teks di layar (label, judul, baris) ikut ringkas dan mudah, tetapi boleh memakai istilah bakunya supaya peserta mengenalinya di kuis dan uji kompetensi.
- Tulis wajar dengan angka dan satuan (`7,5 kW`, `25 persen`, `Rp 108 juta`); mesin mengubahnya menjadi ucapan. Simbol rumus jangan dibacakan: ucapkan "dibagi", "dikali", "akar tiga". Di teks layar simbol boleh.
- Ejaan angka Indonesia: koma untuk desimal, titik untuk ribuan. Nilai di kolom angka JSON tetap angka biasa (`2.08`).
- Singkatan dijelaskan sekali saat pertama muncul.
- Tanpa tanda "—" dan ";", tanpa emoji, tanpa kalimat promosi, tanpa "di video ini kita akan", tanpa "bukan X, melainkan Y" berulang-ulang, tanpa "Selamat datang".
- Tokoh cukup peran (operator, teknisi, auditor), tanpa nama orang dan tanpa Pak/Bu. Ucapan tokoh seperti orang lapangan bicara.

Kaku → alami:
- "Kebocoran udara mengakibatkan peningkatan konsumsi energi kompresor." → "Kalau pipanya bocor, kompresornya kerja terus. Listriknya ikut jalan terus."
- "Auditor harus melakukan verifikasi terhadap data pengukuran." → "Datanya jangan langsung dipercaya. Cek dulu, alat ukurnya dipasang benar nggak?"
- "Faktor beban merupakan rasio antara beban rata-rata dan beban puncak." → "Faktor beban itu gampangnya begini: seberapa rata listrik dipakai sepanjang hari."

## Fakta
- Angka, standar, pasal, dan batas hanya dari bahan modul. Bila bahan tidak menyebut, jangan dikarang; buat contoh hitungan yang jelas disebut "misalnya" atau "contohnya".
- Hitung ulang setiap angka. Angka yang diucapkan, di layar, dan di grafik harus sama.
- Jangan menyebut harga pasar, merek, atau nama orang. Jangan mengaku sebagai video resmi lembaga mana pun.
- K3: jangan menyarankan jalan pintas; tindakan berbahaya selalu disertai syarat aman.
- Pastikan konsep yang diuji kuis benar-benar dijelaskan, tetapi jangan membacakan soal kuisnya.

## Adegan
Setiap adegan: `{"t": jenis, "kata": [kalimat, …], …}`, 2–6 kalimat (maks 7). Nomor kalimat dihitung dari 0. Unsur layar muncul tepat saat kalimatnya diucapkan: `s` berisi nomor kalimat untuk tiap butir `isi` (menaik, sama panjang dengan `isi`). Pasangkan dengan teliti: butir muncul ketika disebut, bukan sebelumnya. `[[a,b]]` di bawah berarti daftar.

| t | isi | kapan |
|---|---|---|
| `tempat` | `latar` (kota, pabrik, laut, gunung, ladang, desa, kantor, kendali, gudang), `waktu` (pagi, siang, sore, malam, hujan), `tokoh` [[ikon, peran]] maks 2, `benda` [[ikon, label, kalimat]] maks 3, `balon` [[tokoh 0/1, teks ≤75, kalimat]], `judul` opsional. Perlu tokoh atau benda. | kejadian, percakapan |
| `kertas` | `warna` (mustard, teal, bata, hijau, ungu, biru), `isi` [[ikon, label ≤34]] 1–5, `s`, opsional `pita` [[teks ≤30, kalimat]] (angka atau kata besar di atas), `panah` true (rantai sebab akibat), `lingkar` [[butir, kalimat]], `coret` [[butir, kalimat]] | sebab akibat, yang salah dicoret |
| `tebak` | `soal` ≤105, `opsi` 3 butir ≤52, `a` 0–2, `sOpsi` (kalimat saat opsi dibacakan), `jawab` (kalimat jawaban). Kalimat tepat sebelum jawaban: `{"teks":"Pikirkan sebentar.","jeda":3}` | tepat satu kali |
| `alur3d` | `isi` [[ikon, nama ≤24, ket ≤44]] 2–5, `s`, `judul`, opsional `putar` true (siklus), `putus` [sambungan ke-, kalimat] (jalur putus), `warna` | aliran energi, proses, siklus |
| `lapis3d` | `isi` [[nama ≤28, ket ≤62]] 2–6 dari atas ke bawah, `s`, `judul`, `warna` | susunan, lapisan perlindungan, tingkatan |
| `batang3d` | `isi` [[label ≤26, angka, ikon]] 2–6, `satuan`, `s`, `sorot`, `batas` [label, angka, kalimat], `judul`, `warna` | membandingkan besaran |
| `tangki3d` | `isi` [[label ≤22, awal, akhir]] 2–6, `satuan`, `maks`, `turun` (kalimat saat berubah), `lemah` (butir yang disorot), `judul`, `warna` | level yang berubah: baterai, tangki, stok, persen |
| `grafik` | `jenis`: `garis` (`seri` [{nama, titik:[[x,y],…], s}], `x`, `y`, `tahun` true bila x tahun, `patah` true, `min`), `batang` atau `air` (`isi` [[label ≤24, angka]], `s`; `air` = butir pertama mulai, tengah tambah/kurang, terakhir total), `batas` [angka, label, kalimat], `tanda` [[x, y, teks ≤40, kalimat]] (garis saja), `judul`, `satuan` | kurva, tren, penyusutan |
| `hitung` | `judul`, `diketahui` [[nama, nilai, ikon]] 1–5, `langkah` [[teks ≤62, kalimat]] 1–4, `hasil` [teks ≤42, kalimat] | hitungan kecil |
| `banding` | `kiri` [judul ≤36, ikon, [2–3 baris ≤62]], `kanan` sama (jumlah baris sama), `s` sebanyak semua baris (kiri dulu), `netral` true bila bukan salah lawan benar. Tanpa `netral`: kiri = salah (silang), kanan = benar (centang) | salah lawan benar, pilihan A lawan B |
| `langkah` | `isi` [[ikon, judul ≤26, ket ≤52]] 2–5, `s`, `tokoh` (ikon orang), `judul` ≤40 | prosedur berurutan |
| `rangkum` | `isi` [[ikon, teks ≤78]] 3–5, `s` | adegan terakhir |

`warna` untuk adegan 3D: navy, teal, ungu, hangat.

Wajib: tepat satu `tebak`; minimal dua adegan 3D; minimal satu `tempat`, satu `kertas`, dan satu dari `hitung`/`grafik`/`batang3d`; `rangkum` terakhir; minimal 7 jenis berbeda; jenis yang sama tidak berurutan. Variasikan susunan, warna, dan latar antar video dalam satu Academy.

## Ikon
Pilih ikon yang benar-benar menggambarkan labelnya (daftar nama: kunci `GAMBAR` di `ppt-gambar.js`). Bila tidak ada yang tepat, ganti katanya, jangan memakai ikon yang menyesatkan. Jangan mengulang ikon yang sama dalam satu adegan kecuali memang bendanya sama.

## Kepala berkas
`{"kode":"4F.29","judul":"≤70 huruf, memancing rasa ingin tahu tapi jujur","sub":"≤80 huruf, apa yang dipelajari","ikon":"…","bab":[{"j":"Kasus","adegan":[…]}, …]}`
