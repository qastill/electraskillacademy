# Pemeriksaan mutu kuis, praktik, dan alur sertifikat

Semuanya lahir dari keluhan peserta yang nyata.

## Menjalankan

```bash
node tests/quiz-integrity.test.mjs   # tanpa browser
node tests/beasiswa.test.mjs          # Poster engineer + 100 beasiswa: pencocokan bidang, identitas dan tiket bertanda tangan, tautan post, foto tidak dikirim; dengan ESA_URL alur kuis → poster → klaim di peramban. Aturan kuota dan syarat diuji di Postgres buangan lewat tests/beasiswa.sql
node tests/quiz-coverage.test.mjs    # tanpa browser
node tests/quiz-kejelasan.test.mjs   # tanpa browser
node tests/kuis-jalur.test.mjs        # tanpa browser: bank soal data/kuis/<jalur>.js termuat dan hanya berisi modul asli; dengan ESA_URL ikut membuka modul S9 dan S23 dan memastikan hanya berkas Academy asal yang dimuat dan soalnya tampil
node tests/kuis-cicil.test.mjs        # kuis modul 10 soal terbobot (semua modul), tanpa batas waktu/pemantauan tab; dengan ESA_URL: jawaban tersimpan, kuis dilanjutkan setelah muat ulang, "Mulai dari awal", simpanan hilang saat kuis dinilai, Energy Audit tepat 10 soal bertahap dengan acuan KUK SKKNI
node tests/kuis-anti-tebak.test.mjs     # setiap modul punya kuis 10 soal; peserta tanpa ilmu (pilih opsi terpanjang, terpendek, atau buang opsi berkata mutlak) tidak lulus di modul mana pun; kuis inti maksimal 40% per trik; daftar ESA_KUIS_INTI = isi data/kuis-inti
node tests/praktik-halaman.test.mjs   # praktik dibuka sebagai halaman satu layar penuh (bukan pop-up); dengan ESA_URL ikut menguji layar penuh di desktop dan HP, alamat #praktik/<id>, tombol Kembali peramban dan bilah, Esc, dan tautan langsung
node tests/lab-satu-layar.test.mjs     # setiap praktik muat satu layar tanpa gulir; dengan ESA_URL: contoh tiap jenis lab di 1366×768 dan 1280×650, semua tab dan halaman aplikasi hitung, pop-up + Esc, panel langkah, papan rangkai, dan HP
node tests/bengkel-mesin.test.mjs     # Bengkel Listrik: solver fasor (arus start DOL, TOR kehilangan fasa, MCB hubung singkat, kumparan terbakar), warna kabel PUIL, 25 misi (solusi lulus, awal gagal, 20 mutasi gagal), mengikuti langkah terpandu sampai habis membuat tiap misi lulus, tata letak panel tanpa tumpukan
node tests/bengkel-proteksi.test.mjs  # Lab Proteksi & Switchgear: kurva MCB B/C/D, sekring, RCD, MCCB, relai OCR/GFR; gangguan TN dan TT, tegangan sentuh, kabel tanpa pengaman rusak, selektivitas; 25 misi (solusi lulus, awal gagal, 19 mutasi gagal, setelan ada di pilihan)
node tests/bengkel-halaman.test.mjs   # Bengkel Listrik: Lab Kendali Motor dan Lab Proteksi terdaftar di Praktik, Academy S1, dan pengayaan peran, tanpa merek lain; dengan ESA_URL merangkai DOL dengan klik, Periksa, simulasi START, multimeter 230 V, gambar kerja, langkah terpandu DOL+TOR, Lab Proteksi (gerbang masuk, langkah terpandu, gangguan → MCB trip, grafik Kurva I–t + tooltip, setelan rating, kuis tersimpan per lab), dan tampilan HP 390 px
node tests/praktik-katalog.test.mjs    # Katalog Praktik per materi: semua skenario VoltaSim, simulator ElectraSim, lab SIMULATORS, dan Virtual Labs masuk katalog tanpa dobel, ElectraSim tanpa nama merek; dengan ESA_URL membuka materi, cari, kartu VoltaSim satu skenario, ElectraSim tertanam tanpa hub/gerbang, #praktik/<kode>, dan tampilan HP
node tests/praktik-peran.test.mjs      # Pengayaan Praktik per peran: tiap peran punya latihan Katalog Praktik (Bengkel, VoltaSim, ElectraSim) yang bisa dibuka dan tidak masuk syarat sertifikat; dengan ESA_URL membuka Praktik peran, kartu pengayaan, dan tampilan HP
node tests/kunci-praktik.test.mjs    # Praktik terkunci seperti video teori (masuk + akses penuh): semua berkas lab dan video.html memasang kunci-akses.js, semua pembuka praktik memeriksa akses; dengan ESA_URL: tamu, belum bayar, sudah bayar, sudah keluar akun, akun lain, habis, ditangguhkan. Tes lab lain memakai peserta berbayar dari tests/bantu-akses.mjs
node tests/academy-labs.test.mjs     # tanpa browser
node tests/lab-handson.test.mjs      # tanpa browser
node tests/aset-ringan.test.mjs      # tanpa browser
node tests/sertifikat-share.test.mjs # tanpa browser
node tests/youtube-map.test.mjs      # tanpa browser
node tests/module-thumbs.test.mjs    # tanpa browser
node tests/acuan-s6.test.mjs         # tanpa browser: pustaka standar/SKKNI/regulasi S6
node tests/ai-tutor-konteks.test.mjs # tanpa browser/jaringan: Tanya AI memakai judul+cuplikan bab, riwayat, mode rinci
node tests/daftar-kp-dit.test.mjs   # tanpa browser: daftar Manajer Energi per KP DIT, halaman modul tanpa Selanjutnya
node tests/modul-desain.test.mjs    # tanpa browser: poles desain halaman modul sesuai DESIGN.md
node tests/jalur-iso.test.mjs       # tanpa browser: jalur S24 ISO (30 modul, katalog pelatihan, pemuat per berkas)
node tests/audit-gedung.test.mjs    # tanpa browser; dengan BASE=http://localhost:8080 ikut menguji alur kasus di Chromium
node tests/manajer-energi.test.mjs  # tanpa browser; dengan BASE=http://localhost:8080 ikut mengerjakan lima kasus di Chromium
node tests/pv-bess.test.mjs         # tanpa browser; dengan BASE=http://localhost:8080 ikut menjalankan lab PLTS + baterai di Chromium
node tests/prakiraan-beban.test.mjs # tanpa browser; dengan BASE ikut membuka Lab Prakiraan Beban dan serah terima ke lab PLTS + baterai
node tests/lcoh-hidrogen.test.mjs  # tanpa browser; dengan BASE ikut membuka Lab Biaya Hidrogen Hijau di 1366 dan 390 px
node tests/bess-jaringan.test.mjs  # tanpa browser; dengan BASE ikut membuka Lab BESS Layanan Jaringan di 1366 dan 390 px
node tests/aliran-daya.test.mjs    # tanpa browser; dengan BASE ikut membuka Lab Aliran Daya di 1366 dan 390 px
node tests/dispatch-unit.test.mjs  # tanpa browser; dengan BASE ikut membuka Lab Economic Dispatch & Unit Commitment di 1366 dan 390 px
BASE=http://localhost:8080 node tests/daftar-slide.test.mjs  # daftar modul satu layar: slide per unit kerja, tombol Kembali
node tests/mrv-gedung.test.mjs      # tanpa browser; dengan BASE=http://localhost:8080 ikut mengerjakan tiga kasus di Chromium
node tests/handbook-karbon.test.mjs  # tanpa browser; dengan BASE=http://localhost:8080 ikut menguji tampilan 1440/390 px
node tests/handbook-me.test.mjs       # tanpa browser; dengan BASE=http://localhost:8080 ikut menguji tampilan 1440/390 px
node tests/sertifikat-profil.test.mjs # tanpa browser
node tests/sampul-gerak.test.mjs     # BASE=http://127.0.0.1:8080
node tests/unduh-sertifikat.test.mjs # BASE=http://127.0.0.1:8080
node tests/linkedin-sertifikat.test.mjs # BASE=http://127.0.0.1:8080
node tests/kelulusan.test.mjs        # tanpa browser; dengan ESA_URL=http://localhost:8080 ikut menguji selebrasi di Chromium
node tests/kurikulum-peran.test.mjs  # tanpa browser: kurikulum per peran kerja (data, mesin, cadangan, verifikasi)
node tests/skema-sertifikasi.test.mjs # tanpa browser: data skema resmi (lembaga, peta unit → modul) dan penjaga bahwa aplikasi tidak lagi memuat panel Sertifikasi
node tests/seo-kurikulum-peran.test.mjs # tanpa browser: halaman SEO, llms.txt, dan manual sejalan dengan kurikulum per peran (peran, skema, status uji; tanpa sisa L1–L6)
node tests/institusi.test.mjs          # tanpa browser: halaman /institusi/ tanpa harga karangan, dengan disclaimer, WA sebagai teks, masuk sitemap dan footer
node tests/materi-tambahan.test.mjs   # tanpa browser: modul tambahan (6T.11 pembiayaan hijau) lolos cek format dan terpasang di S19; dengan ESA_URL ikut membuka tab Materi dan kuisnya
ESA_URL=http://127.0.0.1:8080 node tests/ringkasan-kursus.test.mjs # browser: ringkasan program per peran (Acuan/Metode/Durasi/Sertifikat), halaman Detail program, data program-peran, kolom cari katalog, tombol sebaris "Semua peran" di ponsel
ESA_URL=http://127.0.0.1:8080 node tests/tampilan-ringkas.test.mjs # browser: penjelasan beranda dan modul tertutup di awal, tampil saat diklik, tautan publik tidak hilang
node tests/video-pilihan.test.mjs     # tanpa browser: data video publik per modul; dengan ESA_URL ikut membuka modul, katalog, dan pencarian
node tests/video-terkait.test.mjs     # tanpa browser: data video pendukung YouTube per modul (id, kode modul, maks 3, tanpa duplikat/bahasa Persia); dengan ESA_URL ikut membuka modul: bagian di bawah video utama, putar di tempat, ganti modul, HP
node tests/akses-lintas-perangkat.test.mjs # tanpa browser/jaringan; dengan ESA_URL=http://localhost:8080 ikut menguji login di perangkat baru: akun berbayar tidak diminta bayar lagi
node tests/youtube-map.test.mjs --drive       # + daftar modul yang masih dari Google Drive

# butuh server statis + Chromium
npx http-server . -p 8080 --cors -s &
PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers node tests/alur-sertifikat.test.mjs
PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers node tests/mobile-ringan.test.mjs
ESA_URL=http://localhost:8080 node tests/jalur-alur.test.mjs
ESA_URL=http://localhost:8080 node tests/skema-sertifikasi.test.mjs
```

## Apa yang dijaga masing-masing

### `quiz-integrity.test.mjs` — soal tidak menunjuk gambar yang tidak ada
Keluhan aslinya: peserta membaca *"Pada gambar, arus I mengalir KE ATAS…"*
padahal soal itu tidak punya gambar. Tes ini gagal kalau ada soal yang merujuk
gambar/diagram/grafik tanpa menyertakan `svg`. Rujukan yang sudah ditinjau
manual dicocokkan lewat potongan teksnya, bukan nomor urut, agar tidak bergeser
saat bank soal berubah.

### `quiz-kejelasan.test.mjs` — batang soal berdiri sendiri sebagai pertanyaan
Keluhan aslinya: peserta membaca *"Testing commissioning PHB baru:"* atau
*"RCD 30mA, TT system, R_ground = 10 Ω (marginal). Touch voltage saat fault:"* —
potongan catatan, bukan pertanyaan. Soal begitu hanya bisa dijawab dengan menebak
dari opsinya. Tes ini gagal kalau ada batang soal yang berakhir titik dua,
pembahasan yang memuat sisa "berpikir keras" model (*"Wait"*, *"Hmm"*,
*"Actually let me recompute"*), pembahasan yang merujuk huruf opsi (*"Jawaban B"* —
rapuh karena urutan opsi bisa berubah), atau opsi yang menyelipkan penilaian
dalam kurung (*"(sangat aman)"*) sehingga membocorkan jawaban.

### `sertifikat-profil.test.mjs` — profil menampilkan sertifikat apa saja, bukan cuma jumlahnya
Profil dulu hanya menyebut *"3 sertifikat"* tanpa memberi tahu sertifikat mana
dan dari Academy mana. Tes ini menjaga `esaDaftarSertifikat()` dari tiga cara
gagal yang tidak memunculkan galat apa pun: ikut menampilkan level yang
sertifikatnya belum terbit, gagal menerjemahkan kode jalur jadi nama Academy
(peserta cuma melihat "S1"), dan urutan yang tidak menaruh sertifikat terbaru di
atas. Ia juga memastikan daftarnya benar-benar dipasang di modal profil berikut
tombol unduh dan tautan verifikasinya — bukan sekadar fungsinya ada.

### `academy-labs.test.mjs` — tiap Academy punya teori DAN praktik
Sejak lab dilepas dari menu atas dan ditempelkan ke bawah daftar modul tiap
Academy, janjinya berubah jadi: setiap bidang bisa langsung dicoba, bukan cuma
ditonton. Simulator diambil otomatis dari field `jalur` tiap entri `SIMULATORS`,
sedangkan virtual lab dan kalkulator dipetakan tangan di `academy-labs.js`.
Tes ini gagal kalau ada Academy yang bagian praktiknya kosong, ada id lab yang
tidak dikenal, atau ada tombol yang memanggil fungsi pembuka yang tidak ada —
tiga cara paling gampang bagian ini membusuk tanpa ketahuan.

### `lab-handson.test.mjs` — tiap Academy punya lab yang benar-benar dikerjakan
`academy-labs.test.mjs` memastikan bagian praktik tidak kosong; tes ini soal
mutunya. Audit menemukan sembilan Academy (S4, S7, S9, S10, S11, S12, S13, S14,
S15) yang bagian praktiknya cuma berisi Wiring Trainer generik plus kalkulator
geser-slider — peserta di bidang itu tidak pernah benar-benar melakukan apa pun.
Yang dijaga: setiap id di `ESA_HANDSON_LABS` punya pembangun di
`data/sim-builders.js`, terdaftar di `SIMULATORS` dengan `working: true` dan
jalur yang sah, punya entri `SIM_INFO`, dan — yang paling penting — tidak ada
satu pun dari keenam belas Academy yang kembali nol lab berbasis aksi. Menghapus
sebuah lab tanpa menggantinya gagal di sini, bukan di keluhan peserta.

### `aset-ringan.test.mjs` — halaman tidak diam-diam jadi berat di ponsel
Audit ponsel menemukan dua hal yang tidak pernah memunculkan galat: halaman
Academy mengunduh enam PNG potret 1,5–2,1 MB (9,8 MB) untuk kartu selebar
±140 px, dan grid 16 Academy jatuh ke 8 kolom selebar 38 px di layar 390 px
karena aturan dasarnya ditulis setelah media query-nya. Tes ini, tanpa
browser, menolak gambar yang dirujuk tetapi > 300 KB atau tidak ada, potret
jalur yang bukan WebP ≤ 60 KB, aturan grid lobby yang urutannya terbalik,
dan skrip data berat (bank soal, pembangun lab, media modul) yang dimuat
eager lewat `<script src>`.

### `mobile-ringan.test.mjs` — alur peserta di iPhone (butuh server + Chromium)
Menjalankan alur peserta berbayar di iPhone 12 dengan CPU 4× lebih lambat:
beranda → lobby → jalur → modul → kuis → tiga lab → view Labs → Talent →
view lain. Menjaga: tidak ada overflow horizontal di view mana pun, 16
tombol Academy ≥ 44 px, jalur tidak mengunduh PNG potret, beranda tidak
merakit grid Labs/Talent (< 10.000 node; dulu 11.921), dan kuis serta lab
tetap bekerja setelah skrip labnya dipindah ke berkas yang dimuat lazy.

### `sertifikat-share.test.mjs` — sertifikat bisa dibagikan, dan tautannya publik
Setelah sertifikat terbit, peserta bisa membagikannya ke LinkedIn, X,
WhatsApp, Instagram, atau menyalin teksnya. Tes ini memuat
`sertifikat-share.js` di sandbox dan memastikan setiap tautan membawa
`/verify.html?id=<ID>` (halaman verifikasi publik — bukan halaman login),
caption menyebut level, Academy, dan skor, Instagram memakai Web Share API
dengan PNG dan jatuh ke unduh + salin caption bila tidak tersedia, tombolnya
terpasang di modal selesai kuis dan modal profil, serta "Tambahkan ke
LinkedIn" tidak lagi menunjuk `#cert=` yang hanya berarti bagi pemiliknya.

### `module-thumbs.test.mjs` — sampul modul tidak menunjuk berkas yang tidak ada
`data/module-thumbs.js` memetakan kode modul ke sampul kartu (folder "thumbnail"
di Drive, atau berkas lokal `/img/modul/`). Tes ini menolak kode modul yang tidak
ada di kurikulum, berkas lokal yang hilang, dan URL yang bentuknya tidak dikenal.
Ia juga memeriksa urutan cabang di `esaMediaThumb()` — MODULE_THUMBS → YouTube →
sampul "segera hadir" (frame video Drive tidak dipakai) — dan bahwa sampul Drive
dikecilkan lewat lh3, karena urutan yang tertukar tidak memunculkan galat apa pun,
hanya gambar yang diam-diam salah. Selain itu, setiap modul yang tampil di
kurikulum per peran wajib punya sampul, dan tidak boleh ada dua modul dengan
berkas lokal yang isinya sama atau lebih dari 150 KB.

### `youtube-map.test.mjs` — peta video tidak salah tunjuk
`data/youtube-map.js` adalah cadangan untuk modul yang belum punya `videoUrl`
Google Drive; satu baris yang salah membuat modul itu memutar video yang keliru.
Tes ini menolak kode modul yang tidak ada di kurikulum, ID YouTube yang bentuknya
tidak sah, dan satu video yang dipakai dua modul. Ia juga mencetak perbandingan
sumber video (Google Drive vs YouTube vs belum ada).

### `quiz-coverage.test.mjs` — kuis tidak keluar bidang, dan bentuk soalnya layak
Menjaga satu janji yang tegas: **tidak ada modul yang menyajikan soal di luar
bidangnya.** Modul yang bank soalnya masih tipis boleh ditambal soal dari modul
lain di Academy yang sama (lihat `ambilSoalSeAcademy()` di `index.html`), tetapi
Academy itu harus punya bank soalnya sendiri — kalau tidak, kuisnya akan jatuh
ke soal kelistrikan umum dan itu dihitung sebagai kegagalan.

Selain itu tiap soal diperiksa: minimal 3 opsi (2 untuk Benar/Salah), tidak ada
opsi kembar atau kosong, kunci jawaban ada dalam rentang opsi, pembahasan tidak
kosong, dan tersedia petunjuk — entah pada soal itu sendiri atau pada modulnya
di `data/quiz-hints.js`. Petunjuk juga tidak boleh menyalin pembahasan atau
menyebut teks jawaban benar, karena itu sama saja membocorkan kuncinya.

**Minimal 6 soal sendiri per modul** kini kegagalan, bukan lagi backlog yang
hanya dicetak. Soal dihitung gabungan dari `data/quiz-bank.js`,
`data/quiz-bank-ext.js`, bank per Academy `data/kuis/<jalur>.js`, dan bank
jalur khusus (`TRACK_EXTRA[jalur].quizBank`, mis. S6/S17/S19/S24) untuk modul
asal Academy itu. Bank per Academy dirakit `node tools/build-kuis.mjs` dari
`.kuis-staging/` dan diperiksa `node tools/cek-kuis.mjs` (termasuk kunci yang
condong ke opsi terpanjang/terpendek, per Academy dan per modul).

### `alur-sertifikat.test.mjs` — dari mengerjakan kuis sampai sertifikat diunduh
Menjawab pertanyaan yang paling sering diajukan peserta, *"sertifikatnya
bagaimana?"*. Skenarionya: kerjakan satu kuis sampai selesai, pastikan jalur
menuju sertifikat muncul lengkap dengan posisi saat ini dan apa yang masih
kurang, lalu tuntaskan seluruh modul level dan pastikan sertifikat terbit
otomatis, tombol unduhnya ada, dan datanya tersimpan.

Tes ini juga menjaga agar modal hasil tidak kembali mengancam *"kuis dikunci
1 jam"* — penguncian itu tidak pernah benar-benar terjadi karena
`recordModuleResult` selalu menyetel `cooldownUntil = null`.

Tes ini melewati dirinya sendiri (keluar berstatus 0) bila Playwright atau
server di `localhost:8080` tidak tersedia, agar tidak menghambat pemeriksaan
lain yang tidak butuh browser.

## Alat bantu

`tools/clean-quiz-bank.mjs` membuang soal yang bisa dijawab benar tanpa
memahami materi: opsi placeholder ("Random", "None"), opsi kembar, pengecoh
yang absurd pendek ("Sama", "Old") berdampingan dengan jawaban berupa kalimat,
dan jawaban yang jauh lebih panjang dari semua pengecohnya. Jalankan dengan
`--check` untuk melihat laporannya tanpa mengubah berkas.

### `academy-soon.test.mjs` — Academy baru lengkap, dan terklasifikasi
Menjaga S18–S23 (Nuclear, Energy Policy, Power System Studies, Geothermal, CCUS,
Data Center Power): 64 modul per Academy dengan sebaran L3 18 / L4 16 / L5 15 /
L6 15 (Power System Studies 76 modul: 18 / 19 / 21 / 18), kode modul sesuai prefix unik, tampil di lobi, dan ikon panggungnya ada.
Juga memastikan `ACADEMY_CATEGORIES` (6 kelompok) mencakup persis Academy yang
ada di lobi, tanpa satu pun masuk dua kelompok.

### `modul-desain.test.mjs` — halaman modul tetap mengikuti DESIGN.md
Halaman modul dipoles: tab dan tombol aksi memakai ikon SVG (bukan emoji),
tombol emas bertulisan navy, tombol "Modul berikutnya" yang terkunci memakai
gembok dan keterangan alasan (bukan sekadar dipudarkan), hero S6 diisi chip
unit/kelompok DIT/status kuis, dan di HP tab menggulir ke panel yang
bertumpuk. Tes ini menjaga keputusan itu, urutan pemuatan `modul-desain.css`
(paling akhir di `<head>`), serta sembilan bagian `DESIGN.md`.

### `jalur-iso.test.mjs` — jalur S24 ISO & Sistem Manajemen Terintegrasi
S24 adalah katalog pelatihan ISO (ISO 50001 lanjutan, 55001, 14001, 45001,
integrasi, optimasi sistem utilitas, karbon, dan air), bukan skema BNSP. Sumber
kebenarannya `sertifikasi-energi/iso/paket.json`. Tes ini memastikan
`CURRICULUM.S24` sama persis dengan rencana (30 modul dalam empat paket, urutan
dan judul), setiap kelompok paket menutup modulnya tepat sekali, setiap modul
punya lapisan ajar, pendalaman, acuan tertaut, dan 30 soal (6 latihan + 24 di
`quiz-bank-iso.js`), setiap pelatihan di katalog menunjuk modul yang ada dan
ke-16 pelatihan yang diminta pemilik tercakup, materi dan bank soal S6 dan S24
dimuat per berkas tanpa saling menimpa, perender materi terpasang sekali, dan
halaman memakai bahasa "paket pelatihan", bukan "skema sertifikasi".

### `audit-gedung.test.mjs` — Praktikum Audit Energi Gedung (alur seperti BEAT)
Praktikum Energy Auditor meniru alur BEAT (data gedung → detail operasional per
sistem → ringkasan) dalam bahasa Indonesia, ditambah empat kasus fiktif
berpenilaian (kantor, hotel, rumah sakit, mal). Tes ini menghitung ulang rumus
inti dengan tangan (AC dari EER, chiller kW/TR + pompa, SFP ventilasi, lampu dan
batas LPD SNI 6197:2020, lift 7,5%, PLTS dan tagihan, boiler LPG ke pompa kalor),
memastikan setiap kasus wajar dan kuncinya tidak ambigu (model ≤5% dari tagihan,
tindakan terbesar unggul ≥15%, ada pengecoh yang tidak berlaku, posisi pembanding
tidak seragam), penilaiannya adil (kunci = 100, kosong = 0, mencentang semua
tidak dapat nilai penuh), halaman memuat atribusi Apache-2.0 tanpa merek BEAT/GGGI
di judul, dan aplikasi terdaftar sebagai simulator S6 serta di S24 dengan panduan
lab. Dengan `BASE`, kasus RS dikerjakan di Chromium 1280 dan 390 px: hasil
terkunci sebelum jawaban dikirim, skor kunci 100, tanpa luapan horizontal.

### `manajer-energi.test.mjs` — Praktikum Manajer Energi (9 unit SKKNI)
Praktikum Manajer Energi berbahasa Indonesia yang langkahnya mengikuti 9 unit
SKKNI Manajer Energi (Kepmenaker 33/2023) dengan isi ISO 50001/50006/50015,
PP 33/2023, dan Permen ESDM 8/2025, ditambah lima kasus fiktif berpenilaian
(pabrik tekstil, pabrik makanan, hotel, rumah sakit, pabrik baja). Tes ini
memastikan 9 unit dan elemennya sama persis dengan
`sertifikasi-energi/skkni/manajer.json`, lalu menghitung ulang dengan tangan:
TOE dan ambang wajib (termasuk tepat di ambang), Pareto SEU 80%, regresi
baseline terhadap rumus tertutup (kemiringan, intersep, CV(RMSE), t), NPV,
LCC, penghematan ternormalisasi dan CUSUM (hanya bulan boros yang ditandai,
ekstrapolasi ditandai), serta tanggal kepatuhan (audit 3 tahun, laporan
30 Juni, sertifikat manajer). Daftar wajib ISO 50001 dijaga (7 unsur
kebijakan, 14 informasi terdokumentasi, 8 masukan tinjauan manajemen).
Kasus diuji adil (kunci = 100, kosong = 0, mencentang semua tidak penuh,
bobot 100), mencakup kesembilan unit, dan kuncinya tidak ambigu (batas SEU,
satu bulan boros, satu variabel lemah, kombinasi aksi unggul > Rp 100 juta).
Halaman harus memuat mesin dan kasus, menautkan Handbook, tanpa merek
ESDM/BNSP di judul dan tanpa janji sertifikasi, serta terdaftar di S6, S24,
dan panduan lab. Dengan `BASE`, kelima kasus dikerjakan di Chromium 1280 dan
390 px: langkah hasil terkunci sebelum dikirim, skor kunci 100, tanpa galat
dan tanpa luapan.

### `mrv-gedung.test.mjs` — Praktikum MRV Karbon Gedung (alur seperti ALCBT MRV Tool)
Praktikum MRV berbahasa Indonesia dengan dua kelompok: stok gedung nasional
(BAU vs kebijakan vs jalur acuan Net Zero 2060, operasional + embodied) dan
siklus ukur-lapor-verifikasi portofolio gedung, ditambah tiga kasus fiktif
berpenilaian (stok nasional, portofolio pemda, verifikasi klaim perusahaan).
Tes ini mencocokkan pembanding intensitas 2025 dengan tabel ALCBT (Hunian 34,8;
Komersial 66,5; Institusional 62,9; nasional 41,8 kgCO₂e/m²) dan emisi
operasional 2025 dengan hitungan tangan, memeriksa jalur acuan dan lintasan
faktor emisi, aturan struktural GHG Protocol (dijual keluar dari kedua tahun,
akuisisi masuk tahun dasar, gedung baru tidak menghitung ulang), IKE
like-for-like dibobot luas dan target linear, aturan verifikasi (MWh tertulis
kWh, data 11 bulan, gedung hilang, faktor emisi berbeda, data estimasi kecil
tidak ditandai), salah saji terhadap emisi yang dilaporkan dan opini pada ambang
5%, penilaian yang adil (kunci = 100, kosong = 0, mencentang semua tidak penuh),
kunci yang tidak ambigu, atribusi ALCBT tanpa merek di judul, tautan Handbook,
serta pendaftaran S6/S24 dengan panduan lab. Dengan `BASE`, semua langkah dibuka
dan ketiga kasus dikerjakan di Chromium 1280 dan 390 px: langkah hasil terkunci
sebelum jawaban dikirim, skor kunci 100, tanpa galat dan tanpa luapan.

### `handbook-karbon.test.mjs` — Handbook Karbon Gedung (web + PDF)
Handbook versi Electra untuk Praktikum Audit Energi Gedung dan Praktikum MRV,
di `handbook-karbon-gedung.html` dengan gambar di `handbook/img/` dan PDF di
`handbook/handbook-karbon-gedung-electra.pdf`. Tes memastikan halaman
berbahasa Indonesia, semua bab di daftar isi ada (Bab 1–8, glosarium, pustaka),
setiap gambar menunjuk berkas lokal yang ada dan punya teks alt, ada tautan ke
`audit-gedung.html`, `mrv-gedung.html`, dan PDF, atribusi BEAT Handbook Part 1
dan ALCBT MRV Tool tercantum tanpa merek BEAT/GGGI di judul, tanpa janji
sertifikasi, serta PDF ada (>50 KB, diawali `%PDF`). Dengan `BASE`, halaman
dibuka di Chromium 1440 dan 390 px: tanpa galat, tanpa luapan horizontal,
daftar isi terbuka di desktop dan terlipat di ponsel, bab aktif tersorot.
Bangun ulang PDF (dan tangkapan layar dengan `--shots`) memakai
`node tools/build-handbook.cjs`.

### `handbook-me.test.mjs` — Handbook Manajer Energi (web + PDF)
Handbook versi Electra untuk Praktikum Manajer Energi, di
`handbook-manajer-energi.html` dengan gambar di `handbook/img/me-*.webp` dan PDF
di `handbook/handbook-manajer-energi-electra.pdf`. Urutan bab mengikuti 9 unit
SKKNI Manajer Energi (Kepmenaker 33/2023). Tes memastikan halaman berbahasa
Indonesia, semua bab di daftar isi ada (Bab 0–12, glosarium, pustaka), setiap
gambar lokal, berkasnya ada, dan punya teks alt, ada tautan ke
`manajer-energi.html` dan PDF, kesembilan kode unit M.74KME00.001.03–009.03 dan
semua elemennya tercantum, setiap rumus sama persis dengan `METODE.rumus` di
`manajer-energi-engine.js`, sumber utama dikutip (Kepmenaker 33/2023, PP
33/2023, Permen ESDM 8/2025, ISO 50001/50006/50015, IPMVP, ASHRAE G14, PP
40/2025), angka contoh berlabel ilustratif, tanpa janji kelulusan atau
sertifikasi, serta PDF ada (>50 KB, diawali `%PDF`). Dengan `BASE`, halaman
dibuka di Chromium 1440 dan 390 px: tanpa galat, tanpa luapan horizontal,
gambar termuat, daftar isi terbuka di desktop dan terlipat di ponsel, bab
aktif tersorot. Bangun ulang PDF memakai `node tools/build-handbook-me.cjs`;
tambah `--shots` untuk memotret ulang praktikum (kunci jawaban tiap kasus diisi
dan dikirim dulu agar hasil yang terkunci terbuka).

### `jalur-alur.test.mjs` — halaman Academy satu layar per langkah
Halaman Academy satu keputusan per layar, dan semua Academy memakai alur yang
sama: layar pertama berisi peran kerja saja (atau skema Energy Audit / paket
ISO) dengan pie "Menuju Ahli"; sebuah peran membuka kartu Teori dan
Praktik dengan satu pie progres di tiap kartu. Tidak ada tahap bersama (Fondasi
& Keselamatan, Lanjutan) dan tidak ada kartu Sertifikasi.
Tes ini membuka SEMUA layar pilihan (layar pertama dan layar Teori/Praktik
tiap peran: 94 layar) di ke-23 Academy pada 1440×900, 1280×720, dan iPhone 12
(tinggi tampilan Safari 664 px) dan gagal kalau panggungnya melewati bawah
layar, halaman melebar ke samping, kartu modul/lab sudah muncul sebelum
pengguna memilih, masih ada kartu grup tahap, atau jumlah pie tidak sama
dengan jumlah kartu bagian. Tes ini juga mengklik alur S6, S1, dan S24 sampai
materi: Praktik tiap skema hanya berisi lab skema itu, Teori sebuah peran
dikelompokkan per unit kerja tanpa bagian opsional, modul fondasi lama yang
dipakai sebuah peran terbuka sebagai modul peran itu, tombol kembali mengembalikan ke langkah yang sama, dan
tidak ada galat JavaScript.

### `halaman-peran.test.mjs` — kartu Teori dan Praktik di tengah layar
Halaman peran menaruh kartu Teori dan Praktik tepat di bawah judul, masing-masing
dengan adegan bergerak. Tes ini memastikan benda tiap Academy memang ada di
pustaka gambar dan berbeda antara dua kartunya, kartu berada di tengah atas dan
muat di laptop, tablet, dan ponsel, tombol kepalanya tidak bertumpuk, adegannya
bergerak (dan diam pada "kurangi gerakan"), tidak ada lagi Proyek akhir, serta
lencana sertifikat tetap terjangkau di ponsel sesudah lulus.

### `video-pilihan.test.mjs` — video publik YouTube dan katalog modul peran
Modul tanpa video Electra memutar video publik dari kanal lain
(`data/video-pilihan.js`). Tes ini menjaga datanya (hanya modul yang tampil dan
belum punya video Electra, ID sah, kredit kanal terisi, satu video paling banyak
untuk tiga modul) dan, dengan `ESA_URL`, tampilannya di laptop dan ponsel: video
terbuka tanpa akses berbayar dengan kanal disebut, video Electra tetap terkunci,
katalog dan pencarian tepat sebanyak modul peran, serta tautan lama dialihkan
atau diberi keterangan. Tautan YouTube yang mati dicek terpisah dengan
`node tools/cek-video-pilihan.mjs` karena butuh internet.

### `kurikulum-peran.test.mjs` — kurikulum per peran kerja
Enam tingkat L1–L6 diganti peran kerja, tanpa tahap bersama: tiap Academy
langsung berisi peran (unit kerja dan lab). Bekal dasar, Pendalaman,
dan Kit profesi (758 modul opsional) disembunyikan lewat `tampilOpsional: false`
di `data/kurikulum-peran.js`; isinya tetap tersimpan dan tes ini juga menguji
susunan saat sakelar itu `true`, supaya bisa ditampilkan lagi. `data/app-data.js` tidak diubah; `kurikulum-peran.js`
menyusun ulang `CURRICULUM` dari `data/kurikulum-peran.js` saat halaman dimuat.
Tes ini gagal kalau data menyebut kode modul atau lab yang tidak ada, memakai
satu modul dua kali dalam satu Academy, atau ada peran tanpa jenjang atau unit
kerja; kalau Proyek akhir muncul lagi; kalau data masih punya tahap bersama (gerbang,
fondasi bersama, pustaka, tahap kit); kalau modul K3 dasar 1.07–1.11 muncul di
luar empat peran yang skema ujinya memerlukannya (S1 P1, S2 P1, S2 P4, S3 P3)
atau di bekal selain K3 Listrik Academy; kalau modul peran
tidak persis modul unit kerjanya; kalau bekal atau lanjutan mengulang modul
unit kerja, atau ada modul pendalaman/kit yang tidak terjangkau dari peran mana
pun; kalau sesudah disusun ada modul yang hilang, dobel, atau tanpa tingkat
(katalog harus tetap mencatat tiap modul sekali); kalau fondasi lama L1/L2
ikut berubah; atau kalau tanpa berkas data mesin tetap mengubah kurikulum
(cadangan ke alur lama). Daftar unit kerja yang materinya belum ada ("Sedang
ditulis", kini kosong) dan daftar peran tanpa lab dikunci di tes, supaya
penambahannya disengaja. Setiap peran, termasuk skema asli, wajib punya target
sertifikasi dengan status kesiapan (A ada uji resmi, B ada uji dengan syarat
lain, C belum ada uji terbuka) dan kecocokan (selaras, sebagian, tiada);
sebarannya dikunci supaya label "Ada uji resmi" tidak bertambah tanpa
pemeriksaan sumber. Data itu kini hanya dipakai halaman publik. Tes ini juga
menjaga tanda "Opsional" di ketiga bagian
opsional, skema Energy Audit dan paket ISO yang tidak diberi unit atau
bekal buatan, serta halaman verifikasi yang menampilkan nama peran, bukan kode
tahap (sertifikat tahap lama tetap terbaca).

### `skema-sertifikasi.test.mjs` — data skema sertifikasi resmi
Bagian Sertifikasi tidak lagi tampil di dalam aplikasi: halaman peran berisi
Teori, Praktik, dan pie chart progres. Tes panelnya (angka
cakupan, kalimat panel, muat belakangan, tampilan) dihapus bersama panelnya.
Nama skema dan lembaga penguji kini hanya tampil di halaman publik. Electra
bukan lembaga sertifikasi, jadi tes ini tetap menjaga kejujuran datanya. Gagal
kalau sebuah peran menunjuk skema atau lembaga yang tidak ada di
`data/skema-sertifikasi.js`; kalau jumlah unit tidak cocok; kalau peta unit →
modul tidak memuat semua unit resmi; kalau peta menunjuk modul yang tidak ada
di Academy itu maupun di katalog dasar L1/L2; kalau aplikasi masih memuat
berkas skema, masih punya kartu, sakelar, gaya, atau fungsi Sertifikasi; atau
kalau pie chart penggantinya tidak terpasang. Sebaran kaitan (445 unit ada
modul, 76 sebagian, 83 belum, dari 604 baris) dikunci: ubah angkanya bila peta
diperbarui. Kaitan dibuat dari judul unit, belum per kriteria unjuk kerja.

Data dibangun dari laman skema dan lembaga BNSP (tanggal pemeriksaan tercatat
di `ESA_SKEMA.dicek`). Lisensi lembaga punya masa berlaku, jadi data ini perlu
diperiksa ulang berkala.

### `sampul-gerak.test.mjs` — sampul Teori dan Praktik yang bergerak

Setiap sampul 3D punya video pendek di `vid/sampul/`. Tes ini mencocokkan daftar
dengan berkasnya, membatasi ukurannya, dan memastikan hanya kartu yang terlihat
yang memutar video. Pada mode "kurangi gerakan" dan hemat data tidak ada video
yang diunduh. `contoh-sampul.webm` menggantikan MP4 karena Chromium Playwright
tidak punya dekoder H.264.

### `unduh-sertifikat.test.mjs` — sertifikat terunduh sekali klik

PDF dulu dibuat setelah tombol diklik. Di Safari izin klik kedaluwarsa setelah
kira-kira 5 detik, jadi unduhan yang menyusul ditolak diam-diam. Tes ini
memastikan PDF sudah jadi sebelum diklik (tombolnya tautan `blob:` biasa),
sumber luar yang macet tidak menahannya, pustakanya datang dari situs sendiri,
dan klik yang terlalu cepat tetap berbuah unduhan.

### `linkedin-sertifikat.test.mjs` — sertifikat dibagikan ke LinkedIn

Menjaga dua sisi: tombol di layar kelulusan (teks terisi, disalin ke papan klip,
formulir profil terisi) dan halaman `/sertifikat/<ID>` yang dirakit di server
supaya kartu LinkedIn memuat nama dan pelatihannya. Nama program di
`lib/nama-program.js` dicocokkan dengan yang dipakai aplikasi.

### `kelulusan.test.mjs` — selebrasi dan sertifikat Kelulusan Pelatihan
Kelulusan Pelatihan terbit begitu semua kuis modul satu satuan lulus (≥70):
per skema/paket untuk Energy Audit dan ISO, per peran kerja untuk Academy lain.
Untuk peran kerja, yang dihitung hanya modul unit kerjanya; bagian opsional
(bekal dasar, pendalaman, kit) tidak dihitung dan tidak punya kelulusan sendiri.
Lab adalah pengayaan: tidak menahan sertifikat, dan hanya
tertulis di sertifikat bila benar-benar selesai (yang selesai belakangan
ditambahkan ke rekaman yang sama, ID tetap). Tes ini gagal kalau
daftar lab berpanduan di `academy-labs.js` tidak sama dengan `LAB_PANDUAN`
(ada lab terlewat dari transkrip), kalau sertifikat terbit sebelum semua kuis
lulus atau terbit dua kali, kalau sertifikat menyebut lab yang belum
dikerjakan, atau kalau penafian "bukan sertifikat kompetensi BNSP" hilang
dari selebrasi atau halaman verifikasi (lembar sertifikatnya sendiri sengaja
tanpa kalimat itu, atas permintaan pemilik). Dengan `ESA_URL`, tes ini
mengerjakan alurnya di desktop dan iPhone: kuis terakhir (7 dari 10 benar) memicu selebrasi sekali,
lencana "Lulus" membukanya lagi tanpa konfeti, dan profil mencantumkan
sertifikatnya.

### `pv-bess.test.mjs` — Lab Analisis PLTS + Baterai (Solar Academy)

Menjaga mesin hitung `pv-bess-engine.js` dan halaman `pv-bess.html`:

- kalender (batas bulan), profil buatan beban/PV/EV, pembaca CSV dan tebakan
  kolom serta resolusi;
- simulasi baterai per langkah waktu: neraca energi tertutup, SoC di dalam
  batas, tagihan tarif tunggal dan dua tarif (WBP/LWBP), batas ekspor;
- penuaan baterai: rainflow sama dengan contoh ASTM E1049, penuaan kalender
  sama dengan rumusnya, pengaruh suhu dan SoC;
- lima penilaian investasi (NPV, AROI, balik modal, subsidi) dihitung tangan,
  jadwal penggantian baterai, pengoptimal isi malam, dan sizing;
- pendaftaran lab di Solar Academy (S10), daftar lab berpanduan, panduan, dan
  lab peran Perancang PLTS;
- dengan `BASE`: tiga skenario, multi-tahun, pengoptimal, unggah CSV dan .xlsx,
  dan sizing di lebar 1280 dan 390 px tanpa galat dan tanpa luapan horizontal.

### `prakiraan-beban.test.mjs` — Lab Prakiraan Beban (Energy Modeller)

Menjaga mesin hitung `prakiraan-beban-engine.js` dan halaman `prakiraan-beban.html`:

- kasus contoh Rote Ndao lolos pemeriksaan data dan berlabel angka contoh;
- tren linear dan eksponensial tepat pada data buatan, Holt teredam lebih
  landai dari Holt biasa; ekonometrik log-log memulihkan elastisitas yang
  ditanam dan menandai multikolinearitas lewat VIF;
- skenario berurutan rendah < dasar < tinggi, beban baru menambah energi;
- uji balik tidak bocor (tahun yang ditahan tidak ikut melatih), MAPE dihitung
  tangan, bobot gabungan berjumlah 1;
- profil 8.760 jam: energi = jual + susut, faktor beban 0–1, kurva durasi
  menurun; neraca daya defisit dan siaga N-1 dihitung tangan;
- pendaftaran di Energy Modeller (S17), panduan, peran Analis Prakiraan Beban,
  dan serah terima profil ke `pv-bess.html?dari=prakiraan`;
- dengan `BASE`: semua tab di 1366 dan 390 px tanpa luapan, serah terima
  memilih preset sistem pulau, tanpa galat.

### `lcoh-hidrogen.test.mjs` — Lab Biaya Hidrogen Hijau (Hydrogen Academy)

Menjaga mesin hitung `lcoh-engine.js` dan halaman `lcoh-hidrogen.html`:

- angka bawaan berlabel angka contoh; teknologi PEM dan alkaline lengkap;
  konsumsi energi tidak boleh di bawah HHV 39,4 kWh/kg;
- neraca energi per jam (PLTS = dipakai + terbuang), beban minimum
  menghentikan elektroliser;
- LCOH = jumlah komponen per kg dan sama dengan CAPEX × CRF / produksi untuk
  kasus tangan dengan profil datar;
- arah pengaruh CAPEX, WACC, dan listrik jaringan (faktor kapasitas, emisi,
  ganti stack); rasio PLTS : elektroliser termurah ada di tengah sapuan;
  sensitivitas terurut;
- pendaftaran di Hydrogen Academy (S14), panduan dengan istilah yang ada di
  halaman, peran Engineer dan Ahli Ekonomi Hidrogen;
- dengan `BASE`: semua tab di 1366 dan 390 px tanpa luapan, latihan pertama
  dijawab benar, tanpa galat.

### `bess-jaringan.test.mjs` — Lab BESS Layanan Jaringan (Baterai & BESS Academy)

Menjaga mesin hitung `bess-jaringan-engine.js` dan halaman `bess-jaringan.html`:

- angka bawaan berlabel angka contoh, bukan data PLN;
- laju jatuh awal frekuensi dan deviasi kuasi-tunak sama dengan hitungan
  tangan; siang (PLTD lebih sedikit) lebih rawan daripada malam;
- baterai menaikkan titik terendah frekuensi; daya minimum tepat di batas
  ambang; cadangan putar kurang membuat frekuensi tidak pulih;
- regulasi: neraca SoC dengan efisiensi, rugi tidak negatif, sinyal berbenih
  dapat diulang, kapasitas lebih besar memberi ketahanan lebih lama;
- pendaftaran di Baterai & BESS Academy (S15), panduan dengan istilah yang ada
  di halaman, peran Ahli BESS Skala Utilitas;
- dengan `BASE`: semua tab di 1366 dan 390 px tanpa luapan, tombol daya
  minimum dan latihan pertama berjalan, tanpa galat.

### `aliran-daya.test.mjs` — Lab Aliran Daya (Power System Studies)

Menjaga mesin hitung `aliran-daya-engine.js` dan halaman `aliran-daya.html`:

- Newton-Raphson pada WSCC 9 bus dan IEEE 14 bus cocok dengan hasil acuan
  (tegangan, sudut, daya slack, rugi); Gauss-Seidel memberi hasil sama;
- bus PV berpindah ke PQ saat mencapai batas Q; aliran daya DC hanya sudut;
- kasus sistem pulau 150/20 kV berlabel angka contoh dan memunculkan
  pelanggaran tegangan untuk latihan;
- tidak menyebut atau meniru situs rujukan; pendaftaran di S20, panduan, peran;
- dengan `BASE`: semua tab di 1366 dan 390 px tanpa luapan dan tanpa galat.

### `dispatch-unit.test.mjs` — Lab Economic Dispatch & Unit Commitment (Power System Studies)

Menjaga mesin hitung `dispatch-unit-engine.js` dan halaman `dispatch-unit.html`:

- iterasi lambda cocok dengan hitungan buku teks, batas Pmin/Pmax dihormati,
  beban di luar rentang ditolak; dengan koefisien B, faktor penalti × biaya
  inkremental sama untuk semua unit;
- unit commitment: pemrograman dinamis sama dengan pencarian menyeluruh pada
  kasus acak dan tidak pernah lebih mahal dari daftar prioritas; cadangan putar,
  waktu nyala/mati minimum, dan biaya start terpenuhi;
- pendaftaran di S20, panduan, peran;
- dengan `BASE`: semua tab di 1366 dan 390 px tanpa luapan dan tanpa galat.

### `daftar-slide.test.mjs` — Daftar modul satu layar

Daftar modul tiap peran dipecah menjadi slide per unit kerja (`daftar-slide.js`)
dengan tombol "Berikutnya", chip unit, dan tombol panah. Diuji di 1280×720,
1440×900, dan iPhone 12 untuk tiga Academy: dek muat di layar tanpa gulir,
tanpa luapan horizontal, navigasi bekerja, kartu membuka modul, dan tombol
Kembali di kepala halaman modul berwarna navy dengan teks emas.
