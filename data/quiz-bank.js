// Bank soal Electra Skill Academy (window.QUIZ_BANK).
//
// Berkas ini dibersihkan oleh tools/clean-quiz-bank.mjs: soal dengan opsi
// placeholder ("Random", "None", "Always") dan soal yang jawaban benarnya jauh
// lebih panjang dari semua pengecohnya telah dibuang, karena keduanya bisa
// dijawab benar tanpa memahami materi sehingga skornya tidak berarti.
//
// Soal susulan untuk modul yang banknya menipis ada di data/quiz-bank-ext.js.
// Dijaga oleh tests/quiz-coverage.test.mjs dan tests/quiz-integrity.test.mjs.

window.QUIZ_BANK = {
 "1.01": [
  {
   "type": "theory",
   "q": "Apa satuan SI untuk muatan listrik?",
   "opts": [
    "Volt (V)",
    "Ampere (A)",
    "Coulomb (C)",
    "Watt (W)"
   ],
   "a": 2,
   "explain": "Muatan listrik dalam SI dinyatakan dalam Coulomb (C). Volt adalah satuan beda potensial, Ampere adalah satuan arus listrik, dan Watt adalah satuan daya. Hubungannya: 1 C = 1 A × 1 detik. Artinya muatan 1 Coulomb sama dengan arus 1 Ampere yang mengalir selama 1 detik."
  },
  {
   "type": "theory",
   "q": "Berapa muatan listrik yang dimiliki oleh satu elektron?",
   "opts": [
    "+1,6 × 10⁻¹⁹ C",
    "−1,6 × 10⁻¹⁹ C",
    "+9,1 × 10⁻³¹ C",
    "−6,02 × 10²³ C"
   ],
   "a": 1,
   "explain": "Elektron membawa muatan negatif sebesar −1,6 × 10⁻¹⁹ Coulomb (disebut juga muatan elementer 'e'). Proton membawa muatan +1,6 × 10⁻¹⁹ C. Nilai 9,1 × 10⁻³¹ adalah massa elektron (kg), bukan muatan, sedangkan 6,02 × 10²³ adalah bilangan Avogadro."
  },
  {
   "type": "theory",
   "q": "Dua benda bermuatan sejenis (sama-sama positif atau sama-sama negatif) akan…",
   "opts": [
    "Tarik-menarik",
    "Tolak-menolak",
    "Diam tidak berinteraksi",
    "Berputar mengelilingi sumbu"
   ],
   "a": 1,
   "explain": "Hukum dasar elektrostatika: muatan sejenis tolak-menolak, muatan tak sejenis tarik-menarik. Inilah dasar dari Hukum Coulomb. Aplikasi praktisnya: pada arc flash, ion-ion bermuatan saling berinteraksi sesuai prinsip ini."
  },
  {
   "type": "theory",
   "q": "Hukum Coulomb menyatakan bahwa gaya antara dua muatan titik berbanding…",
   "opts": [
    "Lurus dengan jarak",
    "Lurus dengan kuadrat jarak",
    "Terbalik dengan jarak",
    "Terbalik dengan kuadrat jarak"
   ],
   "a": 3,
   "explain": "Hukum Coulomb: F = k·q₁·q₂/r². Gaya berbanding lurus dengan hasil kali kedua muatan, dan berbanding TERBALIK dengan KUADRAT jarak. Jadi jika jarak digandakan (2×), gaya menjadi 1/4 nya. Konstanta k = 9 × 10⁹ N·m²/C²."
  },
  {
   "type": "theory",
   "q": "Apa yang dimaksud dengan medan listrik (E) pada suatu titik?",
   "opts": [
    "Gaya listrik per satuan muatan uji positif di titik tersebut",
    "Energi listrik per satuan waktu",
    "Muatan listrik per satuan luas",
    "Arus listrik per satuan tegangan"
   ],
   "a": 0,
   "explain": "Medan listrik E adalah gaya per satuan muatan uji positif: E = F/q. Satuannya N/C atau V/m. Medan listrik adalah konsep 'pengaruh' muatan di sekitarnya, bahkan tanpa muatan uji. Arah E selalu mengikuti arah gaya pada muatan uji POSITIF."
  },
  {
   "type": "theory",
   "q": "Arah garis medan listrik dari muatan titik POSITIF adalah…",
   "opts": [
    "Menuju ke muatan",
    "Keluar dari muatan secara radial",
    "Sejajar permukaan tanah",
    "Tegak lurus muatan"
   ],
   "a": 1,
   "explain": "Konvensi: garis medan listrik KELUAR dari muatan positif (sumber) dan MASUK ke muatan negatif (penerima). Garis medan tidak pernah berpotongan dan menggambarkan arah gaya pada muatan uji positif jika diletakkan di titik tersebut."
  },
  {
   "type": "theory",
   "q": "Apa satuan SI untuk medan listrik?",
   "opts": [
    "Tesla (T)",
    "Newton/Coulomb (N/C) atau Volt/meter (V/m)",
    "Coulomb/meter (C/m)",
    "Joule/Coulomb (J/C)"
   ],
   "a": 1,
   "explain": "Medan listrik diukur dalam N/C (Newton per Coulomb) atau V/m (Volt per meter) — keduanya ekuivalen secara dimensi. Tesla adalah satuan medan magnet. J/C adalah satuan potensial listrik (Volt). C/m bukan satuan medan listrik standar."
  },
  {
   "type": "theory",
   "q": "Potensial listrik V di suatu titik didefinisikan sebagai…",
   "opts": [
    "Jumlah muatan total di titik tersebut",
    "Energi potensial per satuan muatan uji positif",
    "Gaya per satuan jarak",
    "Daya listrik per satuan waktu"
   ],
   "a": 1,
   "explain": "Potensial listrik V = W/q (energi per satuan muatan), satuan Volt = Joule/Coulomb. Beda potensial antara dua titik adalah usaha untuk memindahkan satu satuan muatan dari titik satu ke titik lain. Inilah dasar konsep 'tegangan' dalam elektrikal praktis."
  },
  {
   "type": "theory",
   "q": "Beda potensial 1 Volt setara dengan…",
   "opts": [
    "1 Joule per Coulomb",
    "1 Coulomb per detik",
    "1 Newton per meter",
    "1 Watt per Ampere"
   ],
   "a": 0,
   "explain": "Definisi: 1 V = 1 J/C. Artinya, untuk memindahkan muatan 1 Coulomb melalui beda potensial 1 Volt, dibutuhkan energi 1 Joule. Bentuk 1 W/A juga benar secara matematis (W = V·A → V = W/A), tetapi definisi yang paling mendasar adalah Joule per Coulomb."
  },
  {
   "type": "theory",
   "q": "Garis ekipotensial selalu…",
   "opts": [
    "Sejajar dengan garis medan listrik",
    "Tegak lurus dengan garis medan listrik",
    "Berpotongan satu sama lain",
    "Menuju ke pusat bumi"
   ],
   "a": 1,
   "explain": "Garis ekipotensial (titik-titik yang potensialnya sama) selalu TEGAK LURUS terhadap garis medan listrik. Jika tidak demikian, akan ada komponen E sepanjang garis itu, padahal usaha sepanjang garis ekipotensial harus = 0. Konsep ini penting di gardu untuk memahami step potential."
  },
  {
   "type": "theory",
   "q": "Berapa jumlah elektron yang menyusun muatan 1 Coulomb?",
   "opts": [
    "≈ 1,6 × 10⁻¹⁹",
    "≈ 6,02 × 10²³",
    "≈ 6,25 × 10¹⁸",
    "≈ 9,1 × 10³¹"
   ],
   "a": 2,
   "explain": "Jumlah elektron = 1 C ÷ 1,6 × 10⁻¹⁹ C per elektron ≈ 6,25 × 10¹⁸ elektron. Angka 6,02 × 10²³ adalah bilangan Avogadro, yaitu jumlah partikel per mol — bukan untuk muatan. Sedangkan 1,6 × 10⁻¹⁹ C adalah muatan satu elektron itu sendiri."
  },
  {
   "type": "theory",
   "q": "Hukum kekekalan muatan listrik menyatakan bahwa…",
   "opts": [
    "Muatan total dalam sistem terisolasi selalu konstan",
    "Muatan listrik dapat diciptakan dari ketiadaan",
    "Muatan positif lebih banyak dari muatan negatif di alam",
    "Muatan dapat berubah menjadi energi panas"
   ],
   "a": 0,
   "explain": "Hukum kekekalan muatan: muatan total dalam sistem terisolasi tidak berubah; muatan tidak bisa diciptakan atau dimusnahkan, hanya bisa berpindah. Inilah dasar mengapa arus yang masuk ke suatu titik = arus yang keluar (Hukum Kirchhoff Arus / KCL)."
  },
  {
   "type": "theory",
   "q": "Hukum Faraday tentang induksi elektromagnetik menyatakan bahwa GGL induksi sebanding dengan…",
   "opts": [
    "Besarnya fluks magnetik",
    "Laju perubahan fluks magnetik terhadap waktu",
    "Kuadrat fluks magnetik",
    "Kebalikan kuadrat fluks magnetik"
   ],
   "a": 1,
   "explain": "Hukum Faraday: ε = −N·(dΦ/dt). GGL (electromotive force) sebanding dengan LAJU PERUBAHAN fluks magnetik (dΦ/dt), bukan besar fluks itu sendiri. Inilah prinsip kerja generator, transformator, dan ignition coil. Tanda minus berkaitan dengan Hukum Lenz."
  },
  {
   "type": "theory",
   "q": "Hukum Lenz menyatakan bahwa arah arus induksi adalah sedemikian sehingga…",
   "opts": [
    "Memperkuat perubahan fluks penyebabnya",
    "Melawan perubahan fluks penyebabnya",
    "Tegak lurus dengan medan magnet",
    "Sejajar dengan garis fluks"
   ],
   "a": 1,
   "explain": "Hukum Lenz: arus induksi selalu MELAWAN penyebabnya (arah yang menentang perubahan fluks). Ini wujud kekekalan energi — kalau memperkuat penyebab, kita dapat energi gratis (mustahil). Inilah dasar pengereman elektromagnetik (eddy current brake) di kereta dan motor."
  },
  {
   "type": "theory",
   "q": "Aturan tangan kanan untuk kawat lurus berarus digunakan untuk menentukan…",
   "opts": [
    "Arah arus listrik",
    "Arah medan magnet di sekitar kawat",
    "Besarnya GGL induksi",
    "Polaritas baterai"
   ],
   "a": 1,
   "explain": "Aturan tangan kanan: ibu jari = arah arus (I), keempat jari yang menggenggam = arah medan magnet (B) yang melingkari kawat. Aturan ini sangat penting saat memasang konduktor di sistem 3 fasa supaya tidak terjadi medan yang saling membatalkan secara tidak terkendali."
  },
  {
   "type": "theory",
   "q": "Satuan SI untuk fluks magnetik (Φ) adalah…",
   "opts": [
    "Tesla (T)",
    "Weber (Wb)",
    "Henry (H)",
    "Newton (N)"
   ],
   "a": 1,
   "explain": "Fluks magnetik diukur dalam Weber (Wb), dimana 1 Wb = 1 T·m². Tesla adalah satuan rapat fluks magnetik (B = Φ/A). Henry adalah satuan induktansi. Newton adalah satuan gaya. Hubungan kunci: 1 V = 1 Wb/s (volt = laju perubahan weber)."
  },
  {
   "type": "theory",
   "q": "Pada konduktor yang netral dalam keadaan setimbang elektrostatik, di manakah muatan ekstra terdistribusi?",
   "opts": [
    "Merata di seluruh volume konduktor",
    "Hanya di titik pusat konduktor",
    "Hanya di permukaan luar konduktor",
    "Acak tergantung suhu"
   ],
   "a": 2,
   "explain": "Pada konduktor dalam setimbang elektrostatik, muatan berlebih HANYA terdistribusi di permukaan luar. Di dalam konduktor E = 0. Inilah dasar 'sangkar Faraday' — alasan mengapa di dalam mobil aman saat petir menyambar (badan mobil = konduktor, kita di dalam terlindungi)."
  },
  {
   "type": "theory",
   "q": "Kapasitansi sebuah kapasitor pelat sejajar TIDAK bergantung pada…",
   "opts": [
    "Luas pelat (A)",
    "Jarak antar pelat (d)",
    "Bahan dielektrik (ε)",
    "Tegangan yang diberikan (V)"
   ],
   "a": 3,
   "explain": "C = ε·A/d. Kapasitansi adalah sifat geometri & bahan kapasitor — tidak bergantung pada tegangan atau muatan. Tegangan hanya menentukan SEBERAPA BANYAK muatan yang tersimpan (Q = C·V), bukan kapasitansinya. Konsep ini penting saat sizing kapasitor bank."
  },
  {
   "type": "theory",
   "q": "Energi yang tersimpan dalam kapasitor diberikan oleh rumus…",
   "opts": [
    "W = Q·V",
    "W = ½ C·V²",
    "W = V²/R",
    "W = I²·R·t"
   ],
   "a": 1,
   "explain": "Energi kapasitor: W = ½·C·V² = ½·Q·V = Q²/(2C). Bukan Q·V — itu jika muatan dipindah pada beda potensial konstan, tetapi saat mengisi kapasitor, V bertumbuh dari 0 ke V akhir, sehingga energi rata-ratanya jadi setengahnya. V²/R itu daya disipasi resistor, I²Rt itu energi panas resistor."
  },
  {
   "type": "theory",
   "q": "Gaya pada konduktor berarus dalam medan magnet (gaya Lorentz makroskopik) dinyatakan dengan…",
   "opts": [
    "F = q·E",
    "F = B·I·L·sin θ",
    "F = m·a",
    "F = k·Q₁·Q₂/r²"
   ],
   "a": 1,
   "explain": "Gaya pada kawat sepanjang L yang dialiri arus I di dalam medan magnet B: F = B·I·L·sin θ, dengan θ sudut antara arah arus dan medan. Gayanya maksimum saat θ = 90°. Inilah prinsip kerja motor listrik. Rumus F = q·E berlaku untuk muatan dalam medan listrik, F = k·q₁·q₂/r² adalah Hukum Coulomb, dan F = m·a adalah Hukum II Newton."
  },
  {
   "type": "theory",
   "q": "Dua muatan q₁ = +2 μC dan q₂ = +3 μC berjarak 0,1 m. Hitung gaya Coulomb antara keduanya. (k = 9 × 10⁹ N·m²/C²)",
   "opts": [
    "0,54 N",
    "5,4 N",
    "54 N",
    "540 N"
   ],
   "a": 1,
   "explain": "F = k·q₁·q₂/r² = (9 × 10⁹) × (2 × 10⁻⁶) × (3 × 10⁻⁶) / (0,1)²"
  },
  {
   "type": "theory",
   "q": "Sebuah muatan titik q = 5 μC. Hitung medan listrik pada jarak 0,5 m dari muatan tersebut.",
   "opts": [
    "1,8 × 10⁴ N/C",
    "1,8 × 10⁵ N/C",
    "9 × 10⁴ N/C",
    "9 × 10⁵ N/C"
   ],
   "a": 1,
   "explain": "E = k·q/r² = (9 × 10⁹) × (5 × 10⁻⁶) / (0,5)²"
  },
  {
   "type": "theory",
   "q": "Berapa potensial listrik pada jarak 0,3 m dari muatan titik +6 μC?",
   "opts": [
    "1,8 × 10⁴ V",
    "6 × 10⁴ V",
    "1,8 × 10⁵ V",
    "6 × 10⁵ V"
   ],
   "a": 2,
   "explain": "V = k·q/r = (9 × 10⁹) × (6 × 10⁻⁶) / 0,3"
  },
  {
   "type": "theory",
   "q": "Berapa banyak elektron yang dipindahkan jika muatan total yang berpindah adalah 3,2 × 10⁻¹⁸ C?",
   "opts": [
    "10 elektron",
    "20 elektron",
    "200 elektron",
    "2000 elektron"
   ],
   "a": 1,
   "explain": "n = Q / e = (3,2 × 10⁻¹⁸) / (1,6 × 10⁻¹⁹)"
  },
  {
   "type": "theory",
   "q": "Berapa usaha (kerja) untuk memindahkan muatan 4 μC dari titik berpotensial 0 V ke titik berpotensial 50 V?",
   "opts": [
    "2 × 10⁻⁵ J",
    "2 × 10⁻⁴ J",
    "2 × 10⁻³ J",
    "2 × 10⁻² J"
   ],
   "a": 1,
   "explain": "W = q × ΔV = (4 × 10⁻⁶) × (50 − 0) = 200 × 10⁻⁶ = 2 × 10⁻⁴ J."
  },
  {
   "type": "theory",
   "q": "Sebuah kapasitor 100 μF diberi tegangan 220 V. Berapa muatan yang tersimpan?",
   "opts": [
    "2,2 mC",
    "22 mC",
    "220 mC",
    "2200 mC"
   ],
   "a": 1,
   "explain": "Q = C × V = (100 × 10⁻⁶) × 220 = 22.000 × 10⁻⁶ = 0,022 C = 22 mC."
  },
  {
   "type": "theory",
   "q": "Hitung energi yang tersimpan dalam kapasitor 50 μF yang diisi tegangan 100 V.",
   "opts": [
    "0,025 J",
    "0,25 J",
    "2,5 J",
    "25 J"
   ],
   "a": 1,
   "explain": "W = ½ × C × V² = ½ × (50 × 10⁻⁶) × (100)²"
  },
  {
   "type": "theory",
   "q": "Sebuah kumparan dengan 200 lilitan mengalami perubahan fluks magnetik 0,02 Wb dalam 0,1 detik. Berapa GGL induksi yang dibangkitkan?",
   "opts": [
    "0,4 V",
    "4 V",
    "40 V",
    "400 V"
   ],
   "a": 2,
   "explain": "ε = N × (dΦ/dt) = 200 × (0,02 / 0,1)"
  },
  {
   "type": "theory",
   "q": "Sebuah konduktor sepanjang 0,5 m dialiri arus 10 A dalam medan magnet B = 0,4 T tegak lurus. Berapa gaya yang bekerja pada konduktor?",
   "opts": [
    "0,2 N",
    "2 N",
    "20 N",
    "200 N"
   ],
   "a": 1,
   "explain": "F = B × I × L × sin θ = 0,4 × 10 × 0,5 × sin 90°"
  },
  {
   "type": "theory",
   "q": "Berapa medan listrik di antara dua pelat sejajar yang berjarak 5 mm dengan beda potensial 100 V?",
   "opts": [
    "200 V/m",
    "2.000 V/m",
    "20.000 V/m",
    "200.000 V/m"
   ],
   "a": 2,
   "explain": "Untuk pelat sejajar (medan seragam): E = V/d = 100 / (5 × 10⁻³) = 100/0,005 = 20.000 V/m = 20 kV/m."
  },
  {
   "type": "theory",
   "q": "Seorang teknisi PLN menyentuh pagar besi gardu yang ternyata tidak ditanahkan dengan baik saat ada gangguan ke tanah pada trafo. Konsep fisika apa yang menjelaskan mengapa teknisi tersebut bisa tersengat?",
   "opts": [
    "Beda potensial (touch voltage) muncul antara pagar dan tanah tempat teknisi berdiri",
    "Muatan listrik berkumpul karena efek piezoelektrik",
    "Hukum Lenz menarik muatan ke teknisi",
    "Resistansi pagar menjadi nol karena suhu rendah"
   ],
   "a": 0,
   "explain": "Saat ada gangguan ke tanah, arus mengalir lewat pagar yang seharusnya 0 V menjadi bertegangan signifikan. Beda potensial antara pagar (yang disentuh tangan) dan tanah (tempat kaki) adalah TOUCH VOLTAGE. Inilah alasan kenapa pagar gardu HARUS di-bonding dan grounding sesuai PUIL/IEC 61936. Konsep step potential berlaku serupa saat berjalan menjauhi sumber gangguan."
  },
  {
   "type": "theory",
   "q": "Pada saat terjadi arc flash di panel LV (Low Voltage), terbentuk plasma berisi ion-ion dan elektron bebas. Mengapa fenomena ini sangat berbahaya secara fisika?",
   "opts": [
    "Plasma menyebabkan suhu sangat tinggi (>5.000°C), tekanan ledakan, dan radiasi cahaya/UV intens",
    "Plasma menyerap semua medan magnet di sekitar",
    "Plasma menetralkan semua muatan listrik",
    "Plasma menghentikan arus listrik segera"
   ],
   "a": 0,
   "explain": "Arc flash adalah fenomena ionisasi udara yang menghasilkan plasma dengan suhu hingga 19.000°C (lebih panas dari permukaan matahari!), tekanan gelombang ledakan, serta radiasi UV yang dapat membutakan. Energi ini disebut 'incident energy' (cal/cm²) dan dasar pemilihan APD FR Clothing menurut NFPA 70E / IEEE 1584."
  },
  {
   "type": "theory",
   "q": "Sebuah generator sinkron PLN bekerja dengan rotor diputar oleh turbin di dalam medan magnet stator. Hukum fisika MANA yang paling fundamental menjelaskan terbangkitnya tegangan output generator?",
   "opts": [
    "Hukum Coulomb",
    "Hukum Faraday tentang induksi elektromagnetik",
    "Hukum Ohm",
    "Hukum Pascal"
   ],
   "a": 1,
   "explain": "Generator membangkitkan listrik karena fluks magnetik yang ditembus kumparan stator BERUBAH terhadap waktu seiring rotasi rotor. Sesuai Hukum Faraday: ε = −N·(dΦ/dt). Frekuensi 50 Hz Indonesia dicapai dengan rotor 2 kutub berputar 3000 rpm atau 4 kutub 1500 rpm (f = p·n/120)."
  },
  {
   "type": "theory",
   "q": "Motor induksi 3 fasa di pabrik bekerja berdasarkan medan magnet putar di stator yang menginduksi arus pada rotor. Mengapa rotor BERPUTAR (menghasilkan torsi)?",
   "opts": [
    "Karena gaya Lorentz pada arus induksi rotor di dalam medan stator",
    "Karena Hukum Coulomb antara muatan-muatan rotor dan stator",
    "Karena angin di dalam motor meniup rotor",
    "Karena ekspansi termal kumparan"
   ],
   "a": 0,
   "explain": "Medan magnet putar stator (300 rpm—3000 rpm tergantung kutub) menginduksi arus di batang rotor (Hukum Faraday). Arus di rotor + medan stator → gaya Lorentz F = BIL → torsi. Slip (perbedaan kecepatan rotor vs medan) WAJIB ada agar arus terinduksi — inilah sebabnya disebut motor 'asinkron'."
  },
  {
   "type": "theory",
   "q": "Saat petir menyambar SUTT 150 kV, muncul tegangan lebih (overvoltage) yang merambat ke peralatan gardu induk. Konsep fisika manakah yang paling relevan untuk memahami fenomena ini?",
   "opts": [
    "Surge propagation sebagai gelombang elektromagnetik dengan tegangan & arus tinggi",
    "Hukum Newton tentang gerak",
    "Persamaan Bernoulli pada fluida",
    "Hukum Boyle pada gas"
   ],
   "a": 0,
   "explain": "Petir = transient pulse dengan rise time ~µs dan amplitudo MV. Gelombang ini merambat sepanjang konduktor sebagai gelombang elektromagnetik dengan impedansi karakteristik Z₀ ≈ 300-500 Ω. Saat ketemu peralatan dengan impedansi berbeda → terjadi pemantulan & overvoltage. Inilah mengapa surge arrester (SA) sangat penting di GI."
  },
  {
   "type": "theory",
   "q": "Petugas P2TL menemukan rumah pelanggan dengan kWh meter yang kabelnya 'di-jumper' agar muatan listrik tidak tercatat. Dari sisi fisika, kenapa cara ini berhasil 'mencuri' listrik tanpa terbaca?",
   "opts": [
    "Karena arus dialihkan tidak melewati kumparan arus meter, sehingga torsi pada disk/sensor pengukur tidak proporsional dengan beban riil",
    "Karena kabel jumper memperbesar muatan listrik",
    "Karena kabel jumper memperkecil resistansi total instalasi",
    "Karena kabel jumper menambah fluks magnetik"
   ],
   "a": 0,
   "explain": "kWh meter membaca daya berdasarkan fluks magnetik yang dihasilkan kumparan arus dan kumparan tegangan (induksi tipe Ferraris) atau sensor Hall (digital). Jika arus 'dijumper' melewati kumparan arus, sensor tidak melihat sebagian arus tersebut → bacaan rendah. Inilah modus pencurian klasik yang dideteksi oleh petugas P2TL melalui pemeriksaan visual, segel, dan pengukuran arus aktual."
  },
  {
   "type": "theory",
   "q": "Dalam sistem grounding gardu, terdapat istilah STEP POTENTIAL (potensial langkah). Bagaimana cara meminimalisirnya?",
   "opts": [
    "Membuat grid grounding rapat dan menambah lapisan kerikil/aspal di permukaan tanah",
    "Memutus seluruh sistem grounding gardu",
    "Menggunakan kabel berdiameter kecil",
    "Mengganti tanah dengan logam padat"
   ],
   "a": 0,
   "explain": "Step potential = beda potensial antara dua kaki seseorang (~1 m) di tanah saat ada arus gangguan ke tanah. Dikurangi dengan: (1) grid grounding rapat (mesh) supaya gradien potensial halus, (2) lapisan kerikil/aspal (resistivitas tinggi) di permukaan menambah resistansi seri tubuh, sesuai standar IEEE 80. PEMUTUSAN grounding justru SANGAT BERBAHAYA."
  },
  {
   "type": "theory",
   "q": "Pada SUTT 150 kV yang melintasi area pertanian, sering terjadi induksi tegangan pada pagar kawat di bawahnya. Fenomena fisika apa yang terjadi?",
   "opts": [
    "Kopling kapasitif (medan listrik) dan kopling induktif (medan magnet) dari konduktor SUTT ke pagar",
    "Pagar memancarkan radiasi ionizing",
    "Tanah menarik elektron dari pagar",
    "Hukum Lenz menyebabkan pagar memuai"
   ],
   "a": 0,
   "explain": "SUTT 150 kV menghasilkan medan listrik & medan magnet kuat di sekitarnya. Pagar yang panjang dan paralel dengan SUTT akan terinduksi via: (1) kopling kapasitif (E-field, naik jika tegangan tinggi), (2) kopling induktif (B-field, naik jika arus tinggi). Solusi standar: pagar harus di-bonding dan ground secara periodik (setiap ±50 m) sesuai SPLN."
  },
  {
   "type": "theory",
   "q": "Operator menyimpan modul SCADA cadangan di gudang tanpa kemasan anti-statik dan tanpa wrist strap. Setelah dipasang, modul rusak. Apa kemungkinan penyebabnya menurut prinsip fisika listrik?",
   "opts": [
    "Electrostatic Discharge (ESD) merusak komponen IC karena akumulasi muatan statis",
    "Kelembaban tinggi menyebabkan korsleting",
    "Resonansi mekanik dari getaran",
    "Demagnetisasi karena medan bumi"
   ],
   "a": 0,
   "explain": "Electrostatic Discharge (ESD): tubuh manusia bisa menumpuk muatan ribuan volt (terasa kecil karena Q kecil). Saat menyentuh komponen elektronik sensitif (CMOS, FPGA, DSP) — discharge ke pin IC dapat melubangi gerbang transistor. Pencegahan: kemasan anti-statik (ESD bag), wrist strap, ESD mat, dan kontrol kelembaban (40-60% RH)."
  },
  {
   "type": "theory",
   "q": "Sebuah trafo distribusi 20 kV/400 V mengalami inrush current saat di-energize pertama kali. Mengapa fenomena ini bisa muncul dari sudut pandang elektromagnetik?",
   "opts": [
    "Inti besi mengalami saturasi magnetik karena fluks transient saat energizing",
    "Trafo sedang menarik muatan dari sumber",
    "Resistansi belitan turun drastis",
    "Trafo memantulkan arus dari sumber"
   ],
   "a": 0,
   "explain": "Saat trafo dienergize, ada offset DC pada fluks magnetik (tergantung sudut switching tegangan). Bisa membawa fluks ke daerah saturasi inti besi. Saat saturasi, induktansi magnetisasi anjlok → arus magnetisasi melonjak (5-10× nominal) selama beberapa siklus. Ini sebabnya proteksi trafo perlu fitur 2nd harmonic restraint untuk membedakan inrush vs gangguan internal."
  },
  {
   "type": "theory",
   "q": "Pola garis medan listrik di sekitar sebuah muatan titik digambarkan dengan anak panah yang mengarah MENJAUHI muatan. Jenis muatan di pusat pola itu adalah…",
   "opts": [
    "Muatan negatif",
    "Muatan positif",
    "Muatan netral",
    "Tidak bisa ditentukan"
   ],
   "a": 1,
   "explain": "Garis medan listrik selalu KELUAR dari muatan POSITIF dan MASUK ke muatan negatif. Karena semua panah menjauhi pusat secara radial → menunjukkan muatan POSITIF (+Q). Jika muatan negatif, semua panah akan menuju ke pusat."
  },
  {
   "type": "theory",
   "q": "Di sekitar sebuah muatan titik, selain garis medan yang memancar radial, sering digambarkan garis putus-putus berbentuk lingkaran konsentris. Lingkaran-lingkaran itu menunjukkan…",
   "opts": [
    "Garis arus listrik",
    "Garis ekipotensial (titik-titik dengan potensial listrik sama)",
    "Garis fluks magnetik",
    "Lintasan partikel"
   ],
   "a": 1,
   "explain": "Garis ekipotensial adalah lokus titik-titik berpotensial listrik sama. Pada muatan titik, ekipotensial berbentuk bola konsentris (terlihat 2D sebagai lingkaran). Penting: garis ekipotensial selalu TEGAK LURUS dengan garis medan listrik. Tidak ada usaha untuk menggerakkan muatan sepanjang garis ekipotensial."
  },
  {
   "type": "theory",
   "q": "Pada sebuah kapasitor pelat sejajar, beda potensial antar pelat dijaga tetap sebesar V sementara jarak antar pelat d diperbesar 2× lipat. Medan listrik E di antara pelat akan menjadi…",
   "opts": [
    "2× lipat lebih besar",
    "Setengahnya",
    "Tetap",
    "Nol"
   ],
   "a": 1,
   "explain": "Untuk pelat sejajar dengan medan seragam: E = V/d. Jika V tetap tapi d digandakan, E menjadi setengahnya (E_baru = V/2d = ½ E_lama). Konsekuensinya kapasitansi C = ε·A/d juga turun setengah, dan muatan tersimpan Q = C·V juga turun setengah."
  },
  {
   "type": "theory",
   "q": "Arus I mengalir KE ATAS pada sebuah kawat lurus vertikal. Berdasarkan aturan tangan kanan, arah medan magnet B di sisi KANAN kawat (dilihat oleh pengamat yang berdiri di depan kawat) adalah…",
   "opts": [
    "Menuju keluar dari bidang gambar (ke pengamat)",
    "Menuju masuk ke dalam bidang gambar (menjauhi pengamat)",
    "Sejajar arah arus (ke atas)",
    "Berlawanan arus (ke bawah)"
   ],
   "a": 1,
   "explain": "Aturan tangan kanan: ibu jari mengikuti arus (ke atas), jari-jari yang menggenggam menunjukkan arah B. Di sisi KANAN kawat, jari-jari mengarah ke DALAM bidang (menjauhi pengamat). Di sisi KIRI, sebaliknya, mengarah KELUAR. Inilah dasar interaksi antar konduktor paralel — arus searah saling menarik, arus berlawanan saling menolak."
  },
  {
   "type": "theory",
   "q": "Sebuah solenoida berarus memiliki kutub selatan (S) di ujung kiri dan kutub utara (N) di ujung kanan. Di DALAM solenoida, arah medan magnet B adalah…",
   "opts": [
    "Dari N ke S (di dalam) — yaitu dari kanan ke kiri",
    "Dari S ke N (di dalam) — yaitu dari kiri ke kanan",
    "Tegak lurus terhadap sumbu solenoida",
    "Tidak ada medan magnet di dalam solenoida"
   ],
   "a": 1,
   "explain": "Konvensi: garis medan magnet keluar dari kutub UTARA dan masuk ke SELATAN di luar magnet, tetapi DI DALAM magnet/solenoida arahnya dari S ke N (dari kiri ke kanan). Artinya garis B membentuk loop tertutup. Ini berbeda dengan garis E yang dimulai/berakhir di muatan. Besar B di pusat solenoida = μ₀·n·I."
  },
  {
   "type": "theory",
   "q": "Sebuah magnet batang digerakkan MASUK ke dalam kumparan dengan kecepatan v. Galvanometer (G) yang terhubung pada kumparan akan…",
   "opts": [
    "Menunjukkan nol karena tidak ada arus",
    "Menunjukkan defleksi karena arus induksi mengalir",
    "Hanya bekerja untuk arus DC",
    "Membutuhkan baterai untuk berfungsi"
   ],
   "a": 1,
   "explain": "Saat magnet bergerak, fluks magnetik yang menembus kumparan BERUBAH terhadap waktu (dΦ/dt ≠ 0). Sesuai Hukum Faraday → terinduksi GGL → mengalir arus → galvanometer berdefleksi. Jika magnet diam (tidak bergerak), fluks konstan dan tidak ada arus. Inilah prinsip kerja generator dan transduser sensor (LVDT, MPU encoder)."
  },
  {
   "type": "theory",
   "q": "Pada sebuah konduktor bola bermuatan positif dalam keadaan setimbang, mengapa medan listrik (E) di dalam bola sama dengan nol?",
   "opts": [
    "Karena muatan terdistribusi di permukaan luar dan elektron bebas dalam konduktor menetralkan medan dalam",
    "Karena bola tidak memiliki muatan sama sekali",
    "Karena potensial listrik bernilai tak hingga di dalam",
    "Karena hukum Coulomb tidak berlaku di dalam konduktor"
   ],
   "a": 0,
   "explain": "Pada konduktor dalam setimbang elektrostatik: (1) muatan berlebih hanya di permukaan, (2) elektron bebas akan menyusun ulang sampai E_dalam = 0 (jika tidak, akan terus mengalir, dan tidak setimbang). Inilah dasar prinsip SANGKAR FARADAY — alasan kenapa di dalam pesawat/mobil aman saat ada petir, dan kenapa shielding kabel bekerja."
  },
  {
   "type": "theory",
   "q": "Dua muatan (+q₁) dan (+q₂) bertanda sama terpisah sejauh r. Jika jaraknya diperbesar menjadi 3× lipat (r → 3r), gaya Coulomb F akan menjadi…",
   "opts": [
    "3× lebih besar",
    "9× lebih besar",
    "1/3 dari semula",
    "1/9 dari semula"
   ],
   "a": 3,
   "explain": "Hukum Coulomb: F = k·q₁·q₂/r². Karena r berbanding terbalik KUADRAT, jika r → 3r maka F → F/(3²) = F/9 (sembilan kali lebih kecil). Hal ini juga berlaku untuk medan E pada muatan titik (E ∝ 1/r²), tapi TIDAK untuk potensial V (V ∝ 1/r, hanya pangkat satu)."
  },
  {
   "type": "theory",
   "q": "Medan listrik di sekitar muatan +Q berpola radial menjauhi muatan. Jika muatan uji POSITIF kecil (+q) diletakkan di salah satu titik di sekitar +Q, muatan uji itu akan…",
   "opts": [
    "Tertarik menuju +Q",
    "Diam tidak bergerak",
    "Terdorong menjauh dari +Q searah panah medan listrik",
    "Bergerak melingkar mengelilingi +Q"
   ],
   "a": 2,
   "explain": "Gaya pada muatan dalam medan: F = q·E. Karena muatan uji POSITIF dan medan E mengarah keluar, gaya pada +q juga searah keluar (menjauh dari +Q). Jika muatan uji NEGATIF, gayanya berlawanan arah dengan E (tertarik ke +Q). Inilah dasar pengertian 'arah medan' selalu didefinisikan untuk muatan uji POSITIF."
  },
  {
   "type": "theory",
   "q": "Pada sebuah kapasitor pelat sejajar, di antara pelat dimasukkan bahan dielektrik dengan konstanta dielektrik εr = 4 (sebelumnya udara, εr = 1). Kapasitansinya akan…",
   "opts": [
    "Tetap sama",
    "Menjadi 2× lipat",
    "Menjadi 4× lipat",
    "Menjadi 1/4 nya"
   ],
   "a": 2,
   "explain": "Kapasitansi pelat sejajar: C = ε₀·εr·A/d. Jika εr berubah dari 1 → 4, maka C menjadi 4× lipat (asalkan A dan d tetap). Aplikasi: dielektrik dengan εr tinggi (mika, keramik, plastik berbahan khusus) membuat kapasitor lebih kompak. Tantangannya: dielektrik juga harus tahan tegangan tinggi (high dielectric strength) untuk mencegah breakdown."
  }
 ],
 "1.02": [
  {
   "type": "theory",
   "q": "Hukum Ohm menyatakan hubungan antara tegangan (V), arus (I), dan resistansi (R) sebagai…",
   "opts": [
    "V = I + R",
    "V = I × R",
    "V = I / R",
    "V = I − R"
   ],
   "a": 1,
   "explain": "Hukum Ohm: V = I × R. Tegangan adalah hasil kali arus dengan resistansi. Bisa juga ditulis I = V/R atau R = V/I. Hukum ini hanya berlaku untuk material 'ohmic' (linear) seperti tembaga, alumunium, resistor karbon — tidak berlaku untuk dioda, transistor, atau lampu pijar pada suhu sangat panas."
  },
  {
   "type": "theory",
   "q": "Apa satuan SI untuk resistansi listrik?",
   "opts": [
    "Volt (V)",
    "Ampere (A)",
    "Ohm (Ω)",
    "Watt (W)"
   ],
   "a": 2,
   "explain": "Resistansi diukur dalam Ohm (Ω). Definisi: 1 Ω = 1 V/A — yaitu resistansi sebuah konduktor yang dilewati arus 1 A saat tegangan 1 V diberikan. Volt adalah satuan tegangan, Ampere satuan arus, Watt satuan daya."
  },
  {
   "type": "theory",
   "q": "Hukum Kirchhoff Arus (KCL — Kirchhoff's Current Law) menyatakan bahwa pada sebuah node…",
   "opts": [
    "Jumlah arus masuk sama dengan jumlah arus keluar",
    "Jumlah tegangan masuk sama dengan tegangan keluar",
    "Daya masuk lebih besar dari daya keluar",
    "Arus selalu nol pada setiap node"
   ],
   "a": 0,
   "explain": "KCL: ΣI_masuk = ΣI_keluar di setiap node, atau setara: ΣI = 0 (arus masuk dianggap +, keluar dianggap −). Dasarnya adalah hukum kekekalan muatan — muatan tidak menumpuk di node. Inilah dasar 'percabangan' dalam analisis rangkaian."
  },
  {
   "type": "theory",
   "q": "Hukum Kirchhoff Tegangan (KVL — Kirchhoff's Voltage Law) menyatakan bahwa pada sebuah loop tertutup…",
   "opts": [
    "Jumlah aljabar tegangan = 0",
    "Jumlah arus = 0",
    "Jumlah resistansi = 0",
    "Jumlah daya = 0"
   ],
   "a": 0,
   "explain": "KVL: jumlah aljabar (memperhatikan tanda + dan −) tegangan dalam loop tertutup = 0. Dasarnya adalah hukum kekekalan energi — energi yang diberikan sumber = energi yang didisipasi/disimpan komponen lain. Untuk loop CW, tegangan naik (sumber) dianggap +, tegangan turun (resistor di arah arus) dianggap −."
  },
  {
   "type": "theory",
   "q": "Untuk N resistor disusun SERI, resistansi totalnya adalah…",
   "opts": [
    "R_total = R₁ × R₂ × ... × R_N",
    "R_total = R₁ + R₂ + ... + R_N",
    "1/R_total = 1/R₁ + 1/R₂ + ... + 1/R_N",
    "R_total = (R₁ × R₂)/(R₁ + R₂)"
   ],
   "a": 1,
   "explain": "Resistor SERI: R_total = R₁ + R₂ + ... + R_N. Karena arus yang sama mengalir di semua resistor, dan tegangan total adalah jumlah tegangan tiap resistor. Hasilnya R_total selalu LEBIH BESAR dari resistor individu manapun."
  },
  {
   "type": "theory",
   "q": "Untuk N resistor disusun PARALEL, resistansi totalnya dihitung dengan…",
   "opts": [
    "R_total = R₁ + R₂ + ... + R_N",
    "R_total = R₁ × R₂ × ... × R_N",
    "1/R_total = 1/R₁ + 1/R₂ + ... + 1/R_N",
    "R_total = R₁ − R₂"
   ],
   "a": 2,
   "explain": "Resistor PARALEL: 1/R_total = Σ(1/R_i). Karena tegangan sama di tiap cabang, tapi arus terbagi. Hasilnya R_total selalu LEBIH KECIL dari resistor individu terkecil. Untuk dua resistor: R_total = (R₁ × R₂)/(R₁ + R₂) — rumus 'product over sum'."
  },
  {
   "type": "theory",
   "q": "Pada rangkaian SERI, besaran apa yang sama di setiap komponen?",
   "opts": [
    "Tegangan",
    "Arus",
    "Resistansi",
    "Daya"
   ],
   "a": 1,
   "explain": "Pada rangkaian SERI, ARUS yang sama mengalir di semua komponen (karena hanya ada satu jalur). Tegangan terbagi sesuai resistansinya (V = IR per komponen). Daya pun terbagi (P = I²R per komponen). Sebaliknya, di rangkaian PARALEL, TEGANGAN yang sama di setiap cabang."
  },
  {
   "type": "theory",
   "q": "Pada rangkaian PARALEL, besaran apa yang sama di setiap cabang?",
   "opts": [
    "Tegangan",
    "Arus",
    "Resistansi",
    "Daya"
   ],
   "a": 0,
   "explain": "Pada rangkaian PARALEL, TEGANGAN sama di tiap cabang (karena ujung-ujung tiap cabang terhubung ke node yang sama). Arus terbagi inversely terhadap resistansinya. Inilah kenapa lampu rumah dipasang paralel — kalau satu mati, yang lain tetap menyala dengan tegangan jala-jala penuh."
  },
  {
   "type": "theory",
   "q": "Konduktansi (G) adalah kebalikan dari resistansi. Satuannya adalah…",
   "opts": [
    "Ohm (Ω)",
    "Siemens (S) atau mho",
    "Henry (H)",
    "Farad (F)"
   ],
   "a": 1,
   "explain": "Konduktansi G = 1/R, satuannya Siemens (S), atau dahulu disebut 'mho' (Ohm dibalik). 1 S = 1 Ω⁻¹. Konduktansi sangat berguna saat menganalisis resistor paralel: G_total = G₁ + G₂ + ... (lebih simpel dari kebalikan jumlah kebalikan)."
  },
  {
   "type": "theory",
   "q": "Daya listrik (P) yang didisipasi pada resistor dengan tegangan V dan arus I adalah…",
   "opts": [
    "P = V/I",
    "P = V × I",
    "P = V + I",
    "P = V − I"
   ],
   "a": 1,
   "explain": "Daya: P = V × I. Untuk resistor (yang juga berlaku Hukum Ohm), bisa diturunkan: P = I²R = V²/R. Satuan: Watt (W) = J/s. Daya total yang diberikan sumber = jumlah daya yang didisipasi seluruh resistor di rangkaian (kekekalan energi)."
  },
  {
   "type": "theory",
   "q": "Sumber tegangan ideal memiliki ciri…",
   "opts": [
    "Resistansi internal nol — tegangan output konstan apapun bebannya",
    "Resistansi internal tak hingga",
    "Arus output selalu nol",
    "Daya output selalu nol"
   ],
   "a": 0,
   "explain": "Sumber tegangan ideal: r_internal = 0, sehingga V_terminal = ε (EMF) tidak peduli arus yang ditarik beban. Sumber riil selalu memiliki r_internal kecil tapi tidak nol. Saat beban besar (arus besar), V_terminal turun karena I·r_internal tidak bisa diabaikan — inilah penyebab 'voltage drop' saat starting motor besar."
  },
  {
   "type": "theory",
   "q": "Resistansi sebuah konduktor (kabel) berbanding lurus dengan… dan berbanding terbalik dengan…",
   "opts": [
    "Panjang ; luas penampang",
    "Luas penampang ; panjang",
    "Panjang ; resistivitas",
    "Tegangan ; arus"
   ],
   "a": 0,
   "explain": "R = ρ × L / A, dimana ρ = resistivitas (Ω·m), L = panjang, A = luas penampang. Kabel makin panjang → R naik (drop tegangan besar). Kabel makin tebal → R turun. Inilah dasar pemilihan KHA kabel dan tabel SNI/PUIL — semakin jauh dari sumber, kabel harus lebih tebal untuk menjaga drop tegangan ≤ 5%."
  },
  {
   "type": "theory",
   "q": "Resistivitas (ρ) tembaga pada suhu kamar adalah sekitar…",
   "opts": [
    "1,68 × 10⁻⁸ Ω·m",
    "1,68 × 10⁻⁵ Ω·m",
    "1,68 × 10⁻³ Ω·m",
    "1,68 × 10⁰ Ω·m"
   ],
   "a": 0,
   "explain": "Tembaga: ρ ≈ 1,68 × 10⁻⁸ Ω·m pada 20°C. Aluminium ≈ 2,82 × 10⁻⁸ Ω·m (sekitar 60% lebih konduktif tembaga, tapi 1/3 berat tembaga — alasan kenapa SUTM/SUTT pakai ACSR aluminium). Resistivitas naik sekitar 0,4%/°C untuk tembaga — penting saat menganalisis pemanasan kabel pada beban berat."
  },
  {
   "type": "theory",
   "q": "Pernyataan yang BENAR tentang short circuit (hubung singkat) adalah…",
   "opts": [
    "Resistansi sangat tinggi, arus sangat kecil",
    "Resistansi mendekati nol, arus sangat tinggi",
    "Tegangan tak hingga, arus nol",
    "Tidak terjadi aliran arus sama sekali"
   ],
   "a": 1,
   "explain": "Short circuit: dua titik dengan beda potensial dihubungkan langsung tanpa beban → R ≈ 0 → I = V/R sangat besar (bisa ribuan Ampere). Inilah penyebab kebakaran panel jika tidak dilindungi MCB/MCCB. Breaking capacity (kA) MCB harus melebihi arus hubung singkat prospektif di titik pemasangan."
  },
  {
   "type": "theory",
   "q": "Pada open circuit (rangkaian terbuka), hal yang BENAR adalah…",
   "opts": [
    "Resistansi mendekati nol, arus sangat besar",
    "Resistansi mendekati tak hingga, arus = 0",
    "Tegangan menjadi nol, arus tetap mengalir",
    "Tegangan menjadi tak hingga"
   ],
   "a": 1,
   "explain": "Open circuit: jalur arus terputus → R ≈ ∞ → I = 0. Tegangan antar terminal terbuka tetap = EMF sumber (tidak ada drop karena tidak ada arus). Inilah kenapa multimeter mode 'Volt' bisa diukur antar dua terminal yang 'belum nyambung' — masih ada tegangan tapi belum ada arus."
  },
  {
   "type": "theory",
   "q": "Pada rangkaian DC, tanda anak panah arah arus konvensional menunjukkan arah aliran…",
   "opts": [
    "Elektron",
    "Muatan positif (kebalikan dari elektron)",
    "Tegangan",
    "Energi panas"
   ],
   "a": 1,
   "explain": "Arus konvensional adalah arah aliran muatan POSITIF (dari + baterai → ke − baterai melalui rangkaian luar). Sebenarnya yang bergerak adalah elektron (dari − ke +), tapi konvensi sejak Benjamin Franklin diadopsi seluruh dunia. Anak panah I = arah muatan +."
  },
  {
   "type": "theory",
   "q": "Pernyataan yang BENAR tentang baterai/sumber tegangan riil…",
   "opts": [
    "Tidak memiliki resistansi internal",
    "Memiliki EMF (ε) dan resistansi internal r — V_terminal = ε − I·r saat berbeban",
    "V_terminal selalu sama dengan EMF",
    "Tidak bisa disebut sumber tegangan"
   ],
   "a": 1,
   "explain": "Baterai riil = sumber tegangan ideal (ε) seri dengan resistansi internal r kecil. Saat berbeban: V_terminal = ε − I·r. Saat tanpa beban (I=0): V_terminal = ε. Saat short circuit: I_max = ε/r, V_terminal = 0. Inilah kenapa baterai aki kemasan jelek terasa cepat 'lemah' saat starter mobil — r-nya naik karena sulfasi pelat."
  },
  {
   "type": "theory",
   "q": "Dalam analisis rangkaian dengan KVL, polaritas tegangan resistor (drop) ditentukan oleh…",
   "opts": [
    "Acak, terserah pengguna",
    "Arah arus yang melaluinya — sisi tempat arus masuk = +, sisi keluar = −",
    "Warna kabel resistor",
    "Suhu sekitar"
   ],
   "a": 1,
   "explain": "Konvensi: arus masuk ke resistor di sisi A → sisi A = potensial lebih tinggi (+), sisi B = lebih rendah (−). Jika kita lewati resistor sesuai arah arus saat menulis KVL, V resistor dihitung NEGATIF (drop). Jika berlawanan arah arus, dihitung POSITIF (rise)."
  },
  {
   "type": "theory",
   "q": "Energi listrik yang dikonsumsi peralatan dengan daya P selama waktu t adalah…",
   "opts": [
    "W = P/t",
    "W = P × t",
    "W = P + t",
    "W = P²·t"
   ],
   "a": 1,
   "explain": "Energi: W = P × t. Satuan SI: Joule (J) = W·s. Satuan praktis untuk listrik: kWh = 1000 W × 3600 s = 3,6 × 10⁶ J. Inilah yang dibaca kWh meter dan tagihan listrik PLN — pelanggan dikenakan biaya per kWh sesuai golongan tarif."
  },
  {
   "type": "theory",
   "q": "Titik referensi 'ground' (0 V) dalam rangkaian DC berarti…",
   "opts": [
    "Titik dengan tegangan terendah secara mutlak",
    "Titik referensi yang dipilih sebagai 0 V — tegangan titik lain diukur relatif terhadap titik ini",
    "Selalu terhubung ke tanah (earth)",
    "Titik dengan arus terbesar"
   ],
   "a": 1,
   "explain": "Ground/referensi adalah titik yang DIPILIH sebagai 0 V untuk memudahkan analisis. Tegangan pada titik lain adalah BEDA POTENSIAL relatif terhadap ground. Bisa berbeda dengan 'earth ground' (chassis ground) yang fisik terhubung ke tanah. Pemilihan ground yang baik membuat persamaan rangkaian lebih sederhana."
  },
  {
   "type": "theory",
   "q": "Sebuah resistor 10 Ω dialiri arus 0,5 A. Berapa tegangan di kedua ujungnya?",
   "opts": [
    "0,05 V",
    "5 V",
    "50 V",
    "200 V"
   ],
   "a": 1,
   "explain": "Hukum Ohm: V = I × R = 0,5 × 10 = 5 V."
  },
  {
   "type": "theory",
   "q": "Tiga resistor seri: R₁ = 4 Ω, R₂ = 6 Ω, R₃ = 10 Ω. Berapa resistansi total?",
   "opts": [
    "2 Ω",
    "12 Ω",
    "20 Ω",
    "24 Ω"
   ],
   "a": 2,
   "explain": "R_total seri = R₁ + R₂ + R₃ = 4 + 6 + 10 = 20 Ω."
  },
  {
   "type": "theory",
   "q": "Dua resistor paralel: R₁ = 6 Ω dan R₂ = 12 Ω. Berapa resistansi total?",
   "opts": [
    "4 Ω",
    "6 Ω",
    "18 Ω",
    "72 Ω"
   ],
   "a": 0,
   "explain": "R_total = (R₁ × R₂)/(R₁ + R₂) = (6 × 12)/(6 + 12) = 72/18 = 4 Ω."
  },
  {
   "type": "theory",
   "q": "Pada pembagi tegangan dengan V_in = 12 V, R₁ = 4 kΩ (atas), R₂ = 8 kΩ (bawah). Berapa V_out di antara R₁ dan R₂?",
   "opts": [
    "4 V",
    "6 V",
    "8 V",
    "12 V"
   ],
   "a": 2,
   "explain": "V_out = V_in × R₂/(R₁ + R₂) = 12 × 8/(4+8) = 12 × 8/12 = 8 V."
  },
  {
   "type": "theory",
   "q": "Total arus sumber 6 A dibagi pada dua cabang paralel: R₁ = 4 Ω, R₂ = 12 Ω. Berapa arus pada R₁?",
   "opts": [
    "1,5 A",
    "3 A",
    "4,5 A",
    "6 A"
   ],
   "a": 2,
   "explain": "Pembagi arus: I₁ = I_total × R₂/(R₁ + R₂) = 6 × 12/(4+12) = 6 × 12/16 = 4,5 A."
  },
  {
   "type": "theory",
   "q": "Resistor 100 Ω dialiri arus 2 A. Berapa daya yang didisipasi?",
   "opts": [
    "50 W",
    "200 W",
    "400 W",
    "800 W"
   ],
   "a": 2,
   "explain": "P = I² × R = (2)² × 100 = 4 × 100 = 400 W."
  },
  {
   "type": "theory",
   "q": "Sebuah lampu 60 W dipasang pada tegangan 230 V. Berapa arus yang mengalir?",
   "opts": [
    "0,26 A",
    "0,38 A",
    "2,6 A",
    "3,8 A"
   ],
   "a": 0,
   "explain": "I = P/V = 60/230 ≈ 0,26 A = 260 mA."
  },
  {
   "type": "theory",
   "q": "Pada node A: I₁ = 5 A masuk, I₂ = 3 A masuk, I₄ = 4 A keluar. Berapa I₃ yang keluar?",
   "opts": [
    "2 A",
    "4 A",
    "8 A",
    "12 A"
   ],
   "a": 1,
   "explain": "KCL: ΣI_masuk = ΣI_keluar."
  },
  {
   "type": "theory",
   "q": "Loop tunggal: V = 12 V, R₁ = 2 Ω, R₂ = 4 Ω (seri). Berapa arus I yang mengalir?",
   "opts": [
    "0,5 A",
    "2 A",
    "3 A",
    "6 A"
   ],
   "a": 1,
   "explain": "KVL: V − I·R₁ − I·R₂ = 0"
  },
  {
   "type": "theory",
   "q": "Sebuah pemanas 2.000 W dipakai 5 jam per hari. Berapa kWh per hari?",
   "opts": [
    "1 kWh",
    "5 kWh",
    "10 kWh",
    "1.000 kWh"
   ],
   "a": 2,
   "explain": "W = P × t = 2.000 W × 5 jam = 10.000 Wh = 10 kWh per hari."
  },
  {
   "type": "theory",
   "q": "Pada instalasi rumah, kabel sepanjang 50 m dengan resistansi 0,02 Ω/m menyalurkan beban 30 A. Berapa drop tegangan kabel? Apa konsekuensinya untuk peralatan?",
   "opts": [
    "Drop ≈ 30 V — peralatan berisiko bekerja under-voltage",
    "Drop ≈ 0,06 V — diabaikan saja",
    "Drop ≈ 600 V — peralatan akan rusak",
    "Tidak ada drop tegangan"
   ],
   "a": 0,
   "explain": "R_kabel = 0,02 × 50 = 1 Ω (per fasa). Untuk go-and-return (loop), kalikan 2: 2 Ω."
  },
  {
   "type": "theory",
   "q": "Seorang teknisi memilih kabel NYY 2,5 mm² (KHA ≈ 25 A) untuk beban 30 A. Apa risiko keputusan ini?",
   "opts": [
    "Tidak ada masalah — cukup aman",
    "Kabel akan overheat, isolasi rusak/terbakar, risiko kebakaran",
    "Kabel akan menjadi superkonduktor",
    "Tegangan akan naik melebihi 230 V"
   ],
   "a": 1,
   "explain": "KHA (Kemampuan Hantar Arus) adalah arus maksimum yang ditolerir kabel tanpa isolasi rusak akibat panas (I²R loss). Beban 30 A pada kabel 25 A → arus 20% di atas KHA → suhu kabel naik melebihi suhu kerja isolasi (PVC: 70°C, XLPE: 90°C) → degradasi isolasi → korslet → kebakaran. Solusi sesuai PUIL 2020: pakai 4 mm² (KHA ≈ 32 A) atau pakai derating factor."
  },
  {
   "type": "theory",
   "q": "Operator menyalakan multimeter pada mode AMPERE dan langsung memasangnya PARALEL dengan peralatan untuk mengukur arus yang ditarik. Apa yang akan terjadi?",
   "opts": [
    "Pengukuran berhasil dengan benar",
    "Multimeter rusak/sekring putus karena pada mode A resistansi internalnya sangat kecil → arus besar tak terkendali",
    "Multimeter menampilkan nol",
    "Tegangan peralatan akan naik"
   ],
   "a": 1,
   "explain": "Mode AMPERE = R_internal sangat kecil (mΩ) — DESAIN agar tidak mengganggu rangkaian saat dipasang SERI. Jika dipasang PARALEL ke sumber, multimeter menjadi 'short circuit' → arus besar mengalir → sekring fuse multimeter putus, atau multimeter rusak permanen jika tidak ada sekring. KAIDAH: Voltmeter PARALEL, Ammeter SERI."
  },
  {
   "type": "theory",
   "q": "Pada panel distribusi industri, ditemukan terminal pengencang baut yang longgar pada salah satu fasa, menyebabkan sambungan menjadi resistansi kontak tinggi (~ 0,5 Ω). Pada beban 50 A, apa fenomena yang terjadi?",
   "opts": [
    "Sambungan tidak panas, tidak ada masalah",
    "Disipasi panas P = I²R = 50²×0,5 = 1.250 W di titik kontak — pemanasan ekstrem, hot spot, risiko kebakaran",
    "Tegangan output naik 50 V",
    "Arus akan menjadi nol"
   ],
   "a": 1,
   "explain": "P = I² × R_kontak = (50)² × 0,5 = 1.250 W di titik sambungan kecil. Akibat hukum Joule, panas terkonsentrasi → titik leleh → terbentuk arc → kebakaran. Inilah mengapa termografi (thermal imaging) wajib di panel — hot spot >70°C indikasi loose connection. Solusi: torque ulang baut sesuai spec, gunakan Belleville washer."
  },
  {
   "type": "theory",
   "q": "Sebuah LED 3 V / 20 mA harus dipasang ke sumber 12 V. Resistor pembatas yang tepat adalah…",
   "opts": [
    "100 Ω / ¼ W",
    "450 Ω / ¼ W",
    "600 Ω / ½ W",
    "1.000 Ω / 1 W"
   ],
   "a": 1,
   "explain": "V_resistor = 12 − 3 = 9 V (drop yang harus diserap resistor)."
  },
  {
   "type": "theory",
   "q": "Untuk membaca sensor PT100 (RTD), arus eksitasi harus dibatasi ~1 mA. Mengapa arus tidak boleh terlalu besar?",
   "opts": [
    "Karena PT100 akan meledak",
    "Karena pemanasan sendiri (self-heating) akibat I²R akan menaikkan suhu RTD dan membuat pembacaan tidak akurat",
    "Karena kabel akan putus",
    "Karena multimeter akan rusak"
   ],
   "a": 1,
   "explain": "PT100 mengukur suhu via perubahan R (≈ 0,385 Ω/°C dari 100 Ω di 0°C). Jika arus eksitasi terlalu besar (misal 100 mA), P = I²R menyebabkan PT100 SENDIRI memanas, sehingga yang terukur bukan suhu sekitar tapi suhu sensor itu sendiri. Standar: arus eksitasi 0,5—1 mA."
  },
  {
   "type": "theory",
   "q": "Pelanggan PLN mengeluh listrik di rumahnya 'redup' saat menyalakan AC. Pengukuran V_terminal saat AC nyala turun dari 220 V → 195 V. Penjelasannya?",
   "opts": [
    "PLN sengaja menurunkan tegangan",
    "Sumber + kabel SR (sambungan rumah) memiliki resistansi internal tidak nol — saat I naik (AC starting), drop I·r juga naik",
    "AC menyebabkan elektron berhenti mengalir",
    "Lampu rumah rusak"
   ],
   "a": 1,
   "explain": "V_terminal = ε − I·r_total. Saat AC start, I_inrush = 5—7× I_nominal (motor compressor). Jika r_total (trafo + JTR + SR) = 1 Ω, AC tarik 25 A → drop tambahan 25 V. Solusi: cek ukuran trafo distribusi, kabel SR, MCB; ganti AC ke inverter (soft start). Standar PLN: drop max ≤ 5% dari tegangan nominal."
  },
  {
   "type": "theory",
   "q": "Saat troubleshooting motor, teknisi mengukur resistansi belitan dengan multimeter. Hasil ukur: 0 Ω antara fasa U dan rangka motor. Apa kesimpulannya?",
   "opts": [
    "Motor masih bagus",
    "Terjadi short ke ground/rangka (insulation breakdown) — motor rusak, berbahaya jika dinyalakan",
    "Belitan terlalu panjang",
    "Multimeter rusak"
   ],
   "a": 1,
   "explain": "Belitan motor seharusnya TERISOLASI dari rangka (R_isolasi >> 1 MΩ). Jika antara U dan rangka = 0 Ω, berarti isolasi belitan ke ground sudah bocor → fasa langsung kontak rangka. Bahaya: rangka jadi bertegangan, ELCB akan trip. Wajib diukur dengan MEGGER (500/1000/5000 V DC) — bukan multimeter biasa — untuk evaluasi kondisi isolasi sesuai standar IEC 60204."
  },
  {
   "type": "theory",
   "q": "Bagaimana cara analisis rangkaian yang TEPAT untuk menentukan tegangan dan arus pada rangkaian dengan banyak resistor dan banyak sumber?",
   "opts": [
    "Tebak-tebakan secara intuitif",
    "Menggunakan KCL, KVL, atau metode mesh/nodal analysis secara sistematis",
    "Menjumlahkan semua tegangan dan resistansi",
    "Mengabaikan beberapa komponen"
   ],
   "a": 1,
   "explain": "Metode sistematis: (1) Mesh analysis — tulis KVL untuk tiap loop, dapat sistem persamaan dalam I_loop; (2) Nodal analysis — tulis KCL untuk tiap node, dapat sistem dalam V_node; (3) Superposisi — analisis efek tiap sumber bergantian; (4) Thevenin/Norton untuk menyederhanakan jaringan kompleks. Pemilihan metode tergantung jumlah node vs loop."
  },
  {
   "type": "theory",
   "q": "Sebuah rangkaian DC sederhana terdiri atas satu sumber tegangan V dan satu resistor R. Jika V = 12 V dan R = 4 Ω, berapa arus I yang mengalir?",
   "opts": [
    "0,33 A",
    "3 A",
    "8 A",
    "48 A"
   ],
   "a": 1,
   "explain": "Hukum Ohm langsung: I = V/R = 12/4 = 3 A. Arah arus konvensional mengikuti panah (dari + baterai → ke − baterai melalui rangkaian luar)."
  },
  {
   "type": "theory",
   "q": "Dua resistor dirangkai SERI antara terminal A dan B (R₁ = 4 Ω, R₂ = 6 Ω). Berapa resistansi total antara A dan B?",
   "opts": [
    "2,4 Ω",
    "5 Ω",
    "10 Ω",
    "24 Ω"
   ],
   "a": 2,
   "explain": "Resistor SERI (satu jalur): R_AB = R₁ + R₂ = 4 + 6 = 10 Ω. Pada rangkaian seri, arus I sama di kedua resistor — tegangan terbagi: V_R1 = 4·I, V_R2 = 6·I (lebih besar di resistor lebih besar)."
  },
  {
   "type": "theory",
   "q": "Tiga resistor dirangkai PARALEL antara terminal A dan B (R₁ = 6 Ω, R₂ = 12 Ω, R₃ = 4 Ω). Berapa resistansi total antara A dan B?",
   "opts": [
    "2 Ω",
    "4 Ω",
    "6 Ω",
    "22 Ω"
   ],
   "a": 0,
   "explain": "1/R_total = 1/R₁ + 1/R₂ + 1/R₃ = 1/6 + 1/12 + 1/4"
  },
  {
   "type": "theory",
   "q": "Sebuah pembagi tegangan disusun dari R₁ = 4 kΩ dan R₂ = 8 kΩ yang diseri pada sumber V = 12 V. Berapa V_out yang diambil pada R₂?",
   "opts": [
    "3 V",
    "4 V",
    "6 V",
    "8 V"
   ],
   "a": 3,
   "explain": "V_out = V × R₂/(R₁ + R₂) = 12 × 8/(4+8) = 12 × 8/12 = 8 V."
  },
  {
   "type": "theory",
   "q": "Pada sebuah titik percabangan (Node A) mengalir I₁ = 5 A masuk, I₂ = 3 A masuk, dan I₄ = 4 A keluar. Berapa I₃ yang keluar?",
   "opts": [
    "2 A",
    "4 A",
    "8 A",
    "12 A"
   ],
   "a": 1,
   "explain": "KCL: ΣI_masuk = ΣI_keluar"
  },
  {
   "type": "theory",
   "q": "Sebuah loop tertutup berisi sumber V₁ = 12 V yang diseri dengan R₁ = 2 Ω dan R₂ = 4 Ω. Berapa arus I yang mengalir pada loop itu?",
   "opts": [
    "1 A",
    "2 A",
    "3 A",
    "6 A"
   ],
   "a": 1,
   "explain": "KVL searah loop CW: V₁ − I·R₁ − I·R₂ = 0"
  },
  {
   "type": "theory",
   "q": "Cara pemasangan alat ukur pada rangkaian yang BENAR adalah…",
   "opts": [
    "Voltmeter dipasang seri, Ammeter dipasang paralel",
    "Voltmeter dipasang paralel dengan beban, Ammeter dipasang seri dalam jalur arus",
    "Keduanya dipasang seri",
    "Keduanya dipasang paralel"
   ],
   "a": 1,
   "explain": "Voltmeter (ukur tegangan) dipasang PARALEL — agar tidak mengganggu rangkaian, R_internalnya sangat besar (MΩ)."
  },
  {
   "type": "theory",
   "q": "Sebuah sumber dengan EMF ε = 12 V dan resistansi internal r = 0,5 Ω dibebani R_L = 5 Ω. Berapa V_terminal yang terukur di terminal output?",
   "opts": [
    "0,5 V",
    "6 V",
    "10,9 V",
    "12 V"
   ],
   "a": 2,
   "explain": "Pertama hitung arus loop: I = ε/(r + R_L) = 12/(0,5 + 5) = 12/5,5 ≈ 2,18 A."
  },
  {
   "type": "theory",
   "q": "Pada sebuah rangkaian resistif, tegangan V dinaikkan 2× lipat (V → 2V) sementara R tetap. Daya yang didisipasi resistor akan menjadi…",
   "opts": [
    "Tetap sama",
    "Naik 2× lipat",
    "Naik 4× lipat",
    "Turun setengahnya"
   ],
   "a": 2,
   "explain": "P = V²/R. Jika V naik 2× → V² naik 4× → P naik 4×. Atau: I = V/R juga naik 2×, P = I²R juga naik 4×. Konsekuensi: jika tegangan suplai dinaikkan, daya disipasi naik kuadratik — penting saat memilih rating watt resistor."
  },
  {
   "type": "theory",
   "q": "Pada rangkaian paralel R₁ = 6 Ω, R₂ = 12 Ω, dan R₃ = 4 Ω, tiba-tiba R₂ TERPUTUS (open circuit). Resistansi total R_AB akan…",
   "opts": [
    "Tetap 2 Ω",
    "Naik menjadi 2,4 Ω",
    "Turun menjadi nol",
    "Menjadi tak hingga"
   ],
   "a": 1,
   "explain": "Jika R₂ open, hanya R₁ dan R₃ yang aktif paralel:"
  }
 ],
 "1.03": [
  {
   "type": "theory",
   "q": "Apa perbedaan utama antara arus searah (DC) dan arus bolak-balik (AC)?",
   "opts": [
    "DC mengalir satu arah konstan, AC arah dan besarnya berubah secara periodik",
    "DC lebih besar dari AC",
    "AC tidak bisa digunakan untuk peralatan rumah tangga",
    "DC dan AC sama saja"
   ],
   "a": 0,
   "explain": "DC: arus mengalir satu arah konstan (contoh: baterai). AC: besar dan arah berubah periodik mengikuti gelombang sinusoidal (contoh: jala-jala PLN). AC dipilih untuk distribusi daya karena mudah diubah tegangannya dengan transformator (efisien untuk transmisi jarak jauh)."
  },
  {
   "type": "theory",
   "q": "Frekuensi sistem tenaga listrik di Indonesia adalah…",
   "opts": [
    "50 Hz",
    "60 Hz",
    "100 Hz",
    "220 Hz"
   ],
   "a": 0,
   "explain": "Indonesia mengikuti standar 50 Hz (sama dengan Eropa, Asia mayoritas). Sebagian negara seperti AS, Kanada, sebagian Brasil pakai 60 Hz. Frekuensi ini dijaga sangat ketat (50 ± 0,5 Hz untuk operasi normal) karena mempengaruhi kecepatan motor listrik dan akurasi peralatan elektronik."
  },
  {
   "type": "theory",
   "q": "Hubungan antara periode (T) dan frekuensi (f) adalah…",
   "opts": [
    "T = f",
    "T = 1/f",
    "T = 2πf",
    "T = f²"
   ],
   "a": 1,
   "explain": "Periode T (detik) = 1/frekuensi f (Hz). Untuk f = 50 Hz, T = 1/50 = 0,02 detik = 20 ms. Artinya satu siklus penuh AC Indonesia berlangsung 20 milidetik. Setengah siklus = 10 ms (waktu antar zero crossing — penting untuk timing trigger SCR/TRIAC dimmer)."
  },
  {
   "type": "theory",
   "q": "Hubungan antara nilai puncak (V_peak) dan nilai RMS (V_rms) untuk gelombang sinusoidal adalah…",
   "opts": [
    "V_rms = V_peak",
    "V_rms = V_peak / √2 ≈ 0,707 × V_peak",
    "V_rms = V_peak × √2",
    "V_rms = 2 × V_peak"
   ],
   "a": 1,
   "explain": "V_rms = V_peak/√2 ≈ 0,707 × V_peak (untuk sinusoidal saja). RMS = Root Mean Square = nilai DC ekuivalen yang menghasilkan daya disipasi sama. Inilah alasan PLN menggunakan tegangan RMS pada nameplate (220/380 V), bukan puncaknya. V_peak Indonesia: 220 × √2 ≈ 311 V."
  },
  {
   "type": "theory",
   "q": "Tegangan jala-jala 1 fasa Indonesia (rumah tangga) adalah… (RMS)",
   "opts": [
    "110 V",
    "220 V",
    "380 V",
    "440 V"
   ],
   "a": 1,
   "explain": "Indonesia menggunakan 220 V (1 fasa, fasa-netral, RMS) untuk rumah tangga. Untuk industri 3 fasa: 380 V (line-to-line) / 220 V (line-to-netral). Standar ini disebut 'TT 220/380' dan merupakan standar IEC 60038 yang dipakai PLN sejak harmonisasi tegangan tahun 1990an."
  },
  {
   "type": "theory",
   "q": "Apa yang dimaksud dengan 'fasor'?",
   "opts": [
    "Alat pengukur fase listrik",
    "Representasi kompleks dari besaran sinusoidal — magnitude dan sudut fase",
    "Frekuensi sumber AC",
    "Daya dalam sistem AC"
   ],
   "a": 1,
   "explain": "Fasor (phasor) adalah representasi kompleks/vektor dari sinyal sinusoidal: panjang = amplitudo, sudut = fase awal. Dengan fasor, persamaan diferensial untuk rangkaian AC menjadi persamaan aljabar biasa. Contoh: V(t) = V_m·sin(ωt + φ) → V̄ = V_m∠φ."
  },
  {
   "type": "theory",
   "q": "Pada beban INDUKTIF murni, hubungan fase antara arus dan tegangan adalah…",
   "opts": [
    "Arus mendahului tegangan 90°",
    "Arus tertinggal tegangan 90° (lagging)",
    "Arus dan tegangan sefase",
    "Arus berlawanan tegangan 180°"
   ],
   "a": 1,
   "explain": "Pada induktor murni, arus LAGGING 90° terhadap tegangan. Mnemonik: 'ELI' — di induktor (L), tegangan E mendahului arus I. Pada motor induksi (yang induktif), faktor daya cos φ rendah → PLN mengenakan denda kVARh. Solusi: kapasitor bank untuk PF correction."
  },
  {
   "type": "theory",
   "q": "Pada beban KAPASITIF murni, hubungan fase antara arus dan tegangan adalah…",
   "opts": [
    "Arus mendahului tegangan 90° (leading)",
    "Arus tertinggal tegangan 90°",
    "Arus sefase dengan tegangan",
    "Tidak ada arus mengalir"
   ],
   "a": 0,
   "explain": "Pada kapasitor murni, arus LEADING 90° terhadap tegangan. Mnemonik: 'ICE' — di kapasitor (C), arus I mendahului tegangan E. Sifat ini dimanfaatkan kapasitor bank untuk meng-kompensasi kVAR induktif beban motor di pabrik."
  },
  {
   "type": "theory",
   "q": "Pada beban RESISTIF murni, hubungan fase antara arus dan tegangan adalah…",
   "opts": [
    "Lagging 90°",
    "Leading 90°",
    "Sefase (φ = 0°)",
    "Berlawanan 180°"
   ],
   "a": 2,
   "explain": "Pada resistor murni, V dan I selalu SEFASE (φ = 0°), karena V = IR mengikuti tepat secara sesaat. Cos φ = 1 (PF = 1, ideal). Contoh: lampu pijar, pemanas resistif. Daya yang didisipasi semuanya daya AKTIF (P = VI), tidak ada daya reaktif."
  },
  {
   "type": "theory",
   "q": "Reaktansi induktif (X_L) dihitung dengan rumus…",
   "opts": [
    "X_L = ωL = 2πfL",
    "X_L = 1/(ωL)",
    "X_L = L/f",
    "X_L = R + jL"
   ],
   "a": 0,
   "explain": "X_L = ωL = 2πf·L (Ω), dimana ω = kecepatan sudut (rad/s), f = frekuensi (Hz), L = induktansi (H). Semakin tinggi f atau L, semakin besar X_L. Pada DC (f=0), X_L = 0 (induktor seperti kawat biasa). Pada f tinggi, induktor 'memblok' arus."
  },
  {
   "type": "theory",
   "q": "Reaktansi kapasitif (X_C) dihitung dengan rumus…",
   "opts": [
    "X_C = ωC",
    "X_C = 1/(ωC) = 1/(2πfC)",
    "X_C = 2πfC",
    "X_C = R + jC"
   ],
   "a": 1,
   "explain": "X_C = 1/(ωC) = 1/(2πf·C) (Ω). Berbanding terbalik dengan f dan C. Pada DC (f=0), X_C → ∞ (kapasitor 'memblok' DC = open circuit). Pada f tinggi, kapasitor menjadi seperti kawat (short). Inilah dasar filter HPF/LPF dan kopling sinyal."
  },
  {
   "type": "theory",
   "q": "Impedansi (Z) pada rangkaian AC dengan resistor R dan reaktansi X dihitung dengan…",
   "opts": [
    "Z = R + X",
    "Z = √(R² + X²)",
    "Z = R × X",
    "Z = R/X"
   ],
   "a": 1,
   "explain": "Z = √(R² + X²) adalah magnitude impedansi (Ω). X = X_L − X_C (reaktansi total). Karena R real dan X imajiner, total impedansi adalah hipotenusa segitiga vektor. Sudut fase: tan φ = X/R. Hukum Ohm AC: V_rms = I_rms × Z."
  },
  {
   "type": "theory",
   "q": "Daya AKTIF (P) dalam sistem AC diukur dalam satuan…",
   "opts": [
    "VA (Volt-Ampere)",
    "VAR (Volt-Ampere Reaktif)",
    "W (Watt)",
    "Wb (Weber)"
   ],
   "a": 2,
   "explain": "Daya AKTIF (P) — yang benar-benar terkonversi menjadi kerja/panas — diukur dalam Watt (W). Daya REAKTIF (Q) dalam VAR. Daya SEMU (S) dalam VA. Hubungan: S² = P² + Q² (segitiga daya). PLN menagih kWh untuk P (energi aktif)."
  },
  {
   "type": "theory",
   "q": "Faktor daya (Power Factor / PF) dalam sistem AC didefinisikan sebagai…",
   "opts": [
    "PF = sin φ",
    "PF = cos φ = P/S",
    "PF = tan φ",
    "PF = Q/P"
   ],
   "a": 1,
   "explain": "PF = cos φ = P/S, dimana φ = sudut fase antara V dan I. PF = 1 (resistif murni, ideal). PF < 1 (induktif/kapasitif). PLN denda jika PF < 0,85. Industri sering memasang kapasitor bank untuk menaikkan PF dari ~0,7 menjadi ~0,95+. PF rendah = arus tinggi untuk daya nyata sama → rugi-rugi I²R lebih besar."
  },
  {
   "type": "theory",
   "q": "Pada sistem 3 fasa SEIMBANG, beda fase antara fasa R, S, dan T adalah…",
   "opts": [
    "60°",
    "90°",
    "120°",
    "180°"
   ],
   "a": 2,
   "explain": "3 fasa seimbang: tiap fasa berbeda 120° (1/3 putaran penuh). Inilah keunggulan sistem 3 fasa: jumlah daya konstan tiap saat (smooth power), motor 3 fasa self-starting tanpa kapasitor. Nama populer: R-S-T atau L1-L2-L3 atau A-B-C."
  },
  {
   "type": "theory",
   "q": "Pada sambungan Y (bintang), hubungan tegangan line (V_L) dan tegangan fasa (V_ph) adalah…",
   "opts": [
    "V_L = V_ph",
    "V_L = √3 × V_ph",
    "V_L = 3 × V_ph",
    "V_L = V_ph / √3"
   ],
   "a": 1,
   "explain": "Sambungan Y: V_line = √3 × V_fasa, sedangkan I_line = I_fasa. Inilah sebabnya V_RST = √3 × V_RN: 380 V = √3 × 220 V (Indonesia). Netral keluar dari titik bintang — bisa untuk beban 1 fasa 220 V."
  },
  {
   "type": "theory",
   "q": "Pada sambungan Δ (delta), hubungan arus line (I_L) dan arus fasa (I_ph) adalah…",
   "opts": [
    "I_L = I_ph",
    "I_L = √3 × I_ph",
    "I_L = 3 × I_ph",
    "I_L = I_ph / 3"
   ],
   "a": 1,
   "explain": "Sambungan Δ: I_line = √3 × I_fasa, sedangkan V_line = V_fasa. Tidak ada netral di delta murni. Banyak dipakai untuk: trafo distribusi sisi 20 kV, motor 3 fasa untuk operasi normal (setelah Y-Δ starting)."
  },
  {
   "type": "theory",
   "q": "Daya total pada sistem 3 fasa seimbang dihitung dengan rumus…",
   "opts": [
    "P = V_L × I_L × cos φ",
    "P = √3 × V_L × I_L × cos φ",
    "P = 3 × V_L × I_L",
    "P = V_L²/R"
   ],
   "a": 1,
   "explain": "P_total 3 fasa = √3 × V_L × I_L × cos φ. Berlaku untuk Y maupun Δ asalkan seimbang. √3 muncul dari konversi V_phase / I_phase ke V_line / I_line. Untuk daya semu: S = √3 × V_L × I_L (tanpa cos φ)."
  },
  {
   "type": "theory",
   "q": "Apa fungsi konduktor NETRAL dalam sistem 3 fasa Y dengan beban tidak seimbang?",
   "opts": [
    "Membawa arus bocor saja",
    "Membawa arus selisih dari ketidakseimbangan beban antar fasa",
    "Tidak berfungsi sama sekali",
    "Hanya untuk grounding"
   ],
   "a": 1,
   "explain": "Pada sistem 4 kawat (3 fasa + N): netral membawa arus selisih (vector sum) dari ketidakseimbangan beban. Pada beban seimbang: I_N = 0. Pada unbalance, I_N bisa signifikan. Penting: kabel netral harus di-size cukup besar — beberapa standar mengharuskan 1,75× konduktor fasa untuk beban dengan harmonik tinggi (efek 3rd harmonic yang menumpuk di netral)."
  },
  {
   "type": "theory",
   "q": "Urutan fasa (phase sequence) yang umum di Indonesia adalah…",
   "opts": [
    "R-S-T (counterclockwise)",
    "R-S-T (clockwise / direct)",
    "T-S-R",
    "Tidak ada urutan baku"
   ],
   "a": 1,
   "explain": "Standar PLN: urutan R-S-T (positive sequence / clockwise pada diagram fasor). Urutan ini mempengaruhi arah putaran motor 3 fasa. Jika dibalik (RST → RTS), motor akan berputar arah sebaliknya. Cek dengan phase sequence indicator atau motor starter sebelum koneksi resmi."
  },
  {
   "type": "theory",
   "q": "Tegangan rumah tangga V_rms = 220 V. Berapa V_peak (puncak)?",
   "opts": [
    "110 V",
    "156 V",
    "311 V",
    "440 V"
   ],
   "a": 2,
   "explain": "V_peak = V_rms × √2 = 220 × 1,414 ≈ 311 V."
  },
  {
   "type": "theory",
   "q": "Sebuah induktor 0,1 H pada frekuensi 50 Hz. Berapa reaktansi induktifnya?",
   "opts": [
    "0,5 Ω",
    "5 Ω",
    "31,4 Ω",
    "314 Ω"
   ],
   "a": 2,
   "explain": "X_L = 2πfL = 2 × 3,14 × 50 × 0,1"
  },
  {
   "type": "theory",
   "q": "Sebuah kapasitor 100 μF pada frekuensi 50 Hz. Berapa reaktansi kapasitifnya?",
   "opts": [
    "0,318 Ω",
    "3,18 Ω",
    "31,8 Ω",
    "318 Ω"
   ],
   "a": 2,
   "explain": "X_C = 1/(2πfC) = 1/(2 × 3,14 × 50 × 100×10⁻⁶)"
  },
  {
   "type": "theory",
   "q": "Rangkaian seri R = 6 Ω dan X_L = 8 Ω. Berapa impedansi totalnya?",
   "opts": [
    "2 Ω",
    "7 Ω",
    "10 Ω",
    "14 Ω"
   ],
   "a": 2,
   "explain": "Z = √(R² + X_L²) = √(6² + 8²) = √(36 + 64) = √100 = 10 Ω."
  },
  {
   "type": "theory",
   "q": "Sebuah beban menarik P = 8 kW dengan PF (cos φ) = 0,8. Berapa daya semu (S) dan daya reaktif (Q)?",
   "opts": [
    "S = 8 kVA, Q = 0",
    "S = 10 kVA, Q = 6 kVAR",
    "S = 6 kVA, Q = 10 kVAR",
    "S = 12 kVA, Q = 8 kVAR"
   ],
   "a": 1,
   "explain": "S = P/cos φ = 8/0,8 = 10 kVA."
  },
  {
   "type": "theory",
   "q": "Sistem 3 fasa Y dengan V_phase = 220 V. Berapa V_line (line-to-line)?",
   "opts": [
    "127 V",
    "220 V",
    "380 V",
    "660 V"
   ],
   "a": 2,
   "explain": "V_line = √3 × V_phase = 1,732 × 220 ≈ 381 V ≈ 380 V."
  },
  {
   "type": "theory",
   "q": "Beban 3 fasa Y seimbang dengan V_L = 380 V dan I_L = 10 A, PF = 0,8. Berapa daya aktif (P)?",
   "opts": [
    "3,04 kW",
    "5,26 kW",
    "5,26 kVA",
    "6,58 kW"
   ],
   "a": 1,
   "explain": "P = √3 × V_L × I_L × cos φ"
  },
  {
   "type": "theory",
   "q": "Sebuah motor 3 fasa berdaya 15 kW, V_L = 380 V, PF = 0,85, η = 90%. Berapa arus line yang ditarik dari jala-jala?",
   "opts": [
    "12,5 A",
    "22,7 A",
    "26,8 A",
    "30 A"
   ],
   "a": 2,
   "explain": "Daya input listrik P_in = P_output / η = 15 / 0,9 = 16,67 kW."
  },
  {
   "type": "theory",
   "q": "Periode (T) dari gelombang AC dengan frekuensi 50 Hz adalah…",
   "opts": [
    "5 ms",
    "10 ms",
    "20 ms",
    "50 ms"
   ],
   "a": 2,
   "explain": "T = 1/f = 1/50 = 0,02 detik = 20 milidetik (ms)."
  },
  {
   "type": "theory",
   "q": "Resonansi seri RLC terjadi saat X_L = X_C. Pada L = 100 mH dan C = 100 μF, berapa frekuensi resonansi?",
   "opts": [
    "16 Hz",
    "50 Hz",
    "100 Hz",
    "1.000 Hz"
   ],
   "a": 1,
   "explain": "= 1/(2π × √(0,1 × 100×10⁻⁶))"
  },
  {
   "type": "theory",
   "q": "Pelanggan industri PLN dikenakan denda kVARh setiap bulan. Hasil pengukuran: PF rata-rata 0,72. Solusi terbaik untuk menaikkan PF ke ≥ 0,85?",
   "opts": [
    "Mengganti semua motor dengan motor DC",
    "Memasang kapasitor bank dengan kontroler otomatis (APFC) sesuai kVAR yang diperlukan",
    "Menambah trafo distribusi",
    "Menambah jumlah kabel"
   ],
   "a": 1,
   "explain": "PF rendah disebabkan beban induktif (motor, ballast, trafo). Solusi standar: kapasitor bank yang menyuplai kVAR lokal sehingga arus reaktif tidak lagi ditarik dari PLN. APFC (Automatic Power Factor Controller) menghidupkan/mematikan step kapasitor sesuai PF real-time."
  },
  {
   "type": "theory",
   "q": "Sebuah motor 3 fasa terbalik arah putarannya setelah pemasangan ulang. Apa penyebab dan cara koreksinya?",
   "opts": [
    "Motor rusak, perlu diganti",
    "Urutan fasa terbalik — koreksi dengan menukar 2 dari 3 kabel fasa (misal R↔T)",
    "Tegangan terlalu tinggi",
    "Frekuensi salah"
   ],
   "a": 1,
   "explain": "Arah putaran motor 3 fasa ditentukan urutan fasa. Jika urutan terbalik (R-T-S vs R-S-T), medan stator berputar arah sebaliknya → rotor ikut. Koreksi: tukar 2 dari 3 kabel fasa pada terminal motor. Selalu test dengan 'phase sequence meter' atau 'bump test' (jog cepat) sebelum operasi penuh. Kesalahan ini bisa berbahaya untuk pompa, conveyor, atau lift."
  },
  {
   "type": "theory",
   "q": "Saat starting motor induksi 3 fasa besar, tegangan jala-jala turun signifikan dan lampu redup. Mengapa, dan bagaimana cara mitigasi?",
   "opts": [
    "Inrush current motor (5-7× I_nominal) menyebabkan drop tegangan di kabel/trafo. Solusi: soft starter atau VFD",
    "Motor tidak kompatibel dengan tegangan",
    "Kabel terlalu pendek",
    "Frekuensi tidak stabil"
   ],
   "a": 0,
   "explain": "Inrush motor induksi: 500-700% arus nominal selama beberapa detik (locked rotor current). Pada saat ini: drop V = I_inrush × Z_kabel-trafo signifikan. Solusi: (1) Soft starter — turunkan V starting bertahap, (2) VFD — frekuensi naik dari 0 secara terkontrol, arus < 150% I_nom, (3) Star-Delta starter — start di Y (V/√3), run di Δ. Pemilihan tergantung beban inertia dan frequency of starting."
  },
  {
   "type": "theory",
   "q": "Hasil pengukuran arus netral di panel utama 3 fasa = 75 A, padahal tiap fasa hanya 30, 40, dan 35 A. Mengapa I_N bisa lebih besar dari I_fasa? Apa risikonya?",
   "opts": [
    "Karena harmonik 3rd dan kelipatannya menumpuk di netral (zero sequence). Risiko: kabel netral overheat",
    "Karena beban tidak seimbang biasa",
    "Pengukuran salah",
    "Tidak ada risiko"
   ],
   "a": 0,
   "explain": "Pada beban non-linear (UPS, VFD, switching power supply, lampu LED), harmonik orde 3 (150 Hz) dan kelipatannya di tiap fasa BERFASE SAMA → menumpuk di netral (TIDAK saling cancel). I_N bisa > I_fasa terbesar. Risiko: overheating kabel netral, transformator delta-Y naik suhunya. Solusi: kabel netral 1,75× luas penampang fasa, pasang K-rated trafo, atau filter aktif harmonic."
  },
  {
   "type": "theory",
   "q": "Mengapa transmisi tenaga listrik dari pembangkit ke kota menggunakan tegangan tinggi (150-500 kV) padahal pelanggan butuh 220/380 V?",
   "opts": [
    "Karena tegangan tinggi mengurangi arus transmisi sehingga rugi-rugi I²R kabel jauh lebih kecil",
    "Karena pembangkit hanya bisa menghasilkan tegangan tinggi",
    "Karena kabel tegangan tinggi lebih murah",
    "Karena lebih aman"
   ],
   "a": 0,
   "explain": "Untuk daya P konstan: V naik 10× → I turun 10× → rugi kabel I²R turun 100×. Itu sebabnya transmisi pakai SUTT 150 kV / 500 kV jarak jauh. Di GI step-down ke 20 kV (distribusi), lalu trafo distribusi step-down ke 380/220 V untuk pelanggan. Inilah fungsi utama TRAFO — yang hanya bisa dengan AC, sebabnya AC dipilih sebagai sistem global."
  },
  {
   "type": "theory",
   "q": "Pada autotrafo penurun tegangan untuk lab, tertulis 'rating 220 V / 110 V, 5 A'. Berapa daya maksimum yang bisa disalurkan ke beban 110 V?",
   "opts": [
    "110 W",
    "550 W (= 110V × 5A)",
    "1.100 W",
    "2.200 W"
   ],
   "a": 1,
   "explain": "Daya output = V_output × I_max = 110 × 5 = 550 VA (atau W jika cos φ = 1). Rating arus dibatasi oleh penampang kawat lilitan, BUKAN oleh tegangan. Inilah mengapa autotrafo lebih kecil dan murah dibanding trafo isolasi untuk daya yang sama — sebagian belitan dipakai bersama (bukan terisolasi)."
  },
  {
   "type": "theory",
   "q": "Pada motor induksi 3 fasa yang dipakai pompa, ditemukan 1 fasa terputus (single phasing). Apa yang terjadi?",
   "opts": [
    "Motor mati total seketika",
    "Motor terus berputar tapi tarik arus berlebih, panas berlebih, akhirnya rusak (single phasing damage)",
    "Motor berputar lebih cepat",
    "Tidak ada efek apapun"
   ],
   "a": 1,
   "explain": "Jika 1 fasa hilang saat motor sudah berputar, motor bisa terus berjalan dengan 2 fasa tersisa. TAPI: arus kedua fasa tersebut naik 1,7-2× untuk mempertahankan torsi → I²R pemanasan ekstrem → belitan terbakar dalam menit. Proteksi WAJIB: phase failure relay atau MCB with phase loss. Jangan andalkan thermal overload saja — bisa terlambat."
  },
  {
   "type": "theory",
   "q": "Pada osiloskop, sinyal AC dari sumber PLN ditampilkan dengan amplitudo puncak 311 V dan periode 20 ms. Apa interpretasinya?",
   "opts": [
    "Sinyal tidak normal — indikasi gangguan",
    "Sinyal normal — V_rms ≈ 220 V, f = 50 Hz, sesuai standar Indonesia",
    "Sinyal frekuensi tinggi",
    "Sinyal DC"
   ],
   "a": 1,
   "explain": "V_rms = V_peak/√2 = 311/1,414 ≈ 220 V ✓"
  },
  {
   "type": "theory",
   "q": "Pada sebuah gelombang AC sinusoidal dengan V_peak = 311 V, nilai V_rms-nya adalah…",
   "opts": [
    "110 V",
    "156 V",
    "220 V",
    "311 V"
   ],
   "a": 2,
   "explain": "V_rms = V_peak / √2 = 311/1,414 ≈ 220 V."
  },
  {
   "type": "theory",
   "q": "Pada diagram fasor sistem 3 fasa seimbang, fasor R, S, dan T memiliki magnitude sama tetapi berbeda fase. Berapa beda fase antar fasor?",
   "opts": [
    "60°",
    "90°",
    "120°",
    "180°"
   ],
   "a": 2,
   "explain": "Sistem 3 fasa SEIMBANG: tiga fasor sama besar dan berbeda 120° satu sama lain (= 360°/3). Contoh penempatan fasor: R di 90°, S di -30°, T di 210° — masing-masing terpisah 120°. Properti penting: jumlah ketiga fasor seimbang = 0 (alasan kenapa I_N = 0 saat seimbang)."
  },
  {
   "type": "theory",
   "q": "Pada sambungan Y (bintang), tegangan tiap fasa ke netral (V_RN, V_SN, V_TN) = 220 V. Berapa tegangan line-to-line (V_RS, V_ST, V_TR)?",
   "opts": [
    "110 V",
    "220 V",
    "380 V",
    "660 V"
   ],
   "a": 2,
   "explain": "Sambungan Y: V_LL = √3 × V_LN = 1,732 × 220 ≈ 381 V ≈ 380 V."
  },
  {
   "type": "theory",
   "q": "Pada sambungan Δ (delta), arus dalam tiap belitan (I_phase) = 10 A. Berapa arus line (I_L)?",
   "opts": [
    "5,77 A",
    "10 A",
    "17,3 A",
    "30 A"
   ],
   "a": 2,
   "explain": "Sambungan Δ: I_L = √3 × I_phase = 1,732 × 10 ≈ 17,3 A."
  },
  {
   "type": "theory",
   "q": "Pada sebuah segitiga daya diketahui P = 4 kW dan Q = 3 kVAR. Berapa daya semu S?",
   "opts": [
    "1 kVA",
    "5 kVA",
    "7 kVA",
    "12 kVA"
   ],
   "a": 1,
   "explain": "S = √(P² + Q²) = √(4² + 3²) = √(16+9) = √25 = 5 kVA."
  },
  {
   "type": "theory",
   "q": "Pada sebuah beban AC, arus I(t) tertinggal (lagging) terhadap tegangan V(t) sebesar sudut φ. Beban seperti ini bersifat…",
   "opts": [
    "Resistif murni",
    "Induktif (motor, ballast, trafo)",
    "Kapasitif",
    "Tidak ada beban"
   ],
   "a": 1,
   "explain": "Arus LAGGING (tertinggal) tegangan = beban INDUKTIF dominan. Mnemonik: 'ELI' (E mendahului I di L). Contoh: motor induksi, ballast lampu fluorescent, trafo, induktor. Solusi PF correction: kapasitor bank yang menarik arus leading untuk meng-kompensasi."
  },
  {
   "type": "theory",
   "q": "Pada sistem tegangan 3 fasa seimbang, ketiga gelombang R, S, dan T memiliki…",
   "opts": [
    "Frekuensi berbeda",
    "Amplitudo berbeda",
    "Frekuensi & amplitudo sama, beda fase 120°",
    "Beda fase 90°"
   ],
   "a": 2,
   "explain": "Sistem 3 fasa seimbang: ketiga gelombang FREKUENSI SAMA (50 Hz), AMPLITUDO SAMA (V_peak), tapi BEDA FASE 120°. Itu sebabnya saat satu fasa di puncak positif, dua fasa lain di setengah negatif. Sum-nya selalu 0 secara sesaat — alasan kenapa beban seimbang tidak butuh netral kembali."
  },
  {
   "type": "theory",
   "q": "Pada rangkaian RLC seri diketahui R = 3 Ω, X_L = 2,5 Ω, dan X_C = 1,5 Ω. Berapa magnitude impedansi total Z?",
   "opts": [
    "2 Ω",
    "3 Ω",
    "3,16 Ω",
    "7 Ω"
   ],
   "a": 2,
   "explain": "X_total = X_L − X_C = 2,5 − 1,5 = 1 Ω (dominan induktif)."
  },
  {
   "type": "theory",
   "q": "Pada sebuah gelombang AC, frekuensi diubah dari 50 Hz menjadi 100 Hz. Bentuk gelombang terhadap waktu akan tampak…",
   "opts": [
    "Amplitudo (tinggi puncak) berkurang setengah",
    "Periode menjadi setengah (gelombang lebih rapat dalam waktu yang sama)",
    "Gelombang menjadi datar",
    "Tidak ada perubahan"
   ],
   "a": 1,
   "explain": "Frekuensi naik 2× → periode T = 1/f turun setengah → gelombang menjadi 2× lebih rapat di sumbu waktu. AMPLITUDO tidak berubah (masih V_peak yang sama). T = 1/100 = 10 ms (vs sebelumnya 20 ms di 50 Hz). Inilah dasar variable frequency drive (VFD) untuk kontrol kecepatan motor — frekuensi diubah, amplitudo dijaga proporsional (V/f constant)."
  },
  {
   "type": "theory",
   "q": "Pada sistem 3 fasa seimbang, jumlah aljabar tegangan ketiga fasa pada saat tertentu (V_R + V_S + V_T) =…",
   "opts": [
    "3 × V_peak",
    "√3 × V_peak",
    "Selalu nol untuk sistem seimbang",
    "Tidak bisa dihitung"
   ],
   "a": 2,
   "explain": "Untuk sistem 3 fasa SEIMBANG: V_R + V_S + V_T = 0 secara sesaat (vector sum 3 fasor sama besar terpisah 120° = 0). Inilah dasar mengapa pada beban Y SEIMBANG, arus netral I_N = 0 (tidak perlu konduktor netral untuk membawa arus). Pada beban TIDAK SEIMBANG, sum ≠ 0, sehingga I_N ≠ 0 dan netral wajib ada."
  }
 ],
 "1.04": [
  {
   "type": "theory",
   "q": "Apa satuan SI untuk daya (Power)?",
   "opts": [
    "Joule (J)",
    "Watt (W)",
    "Coulomb (C)",
    "Newton (N)"
   ],
   "a": 1,
   "explain": "Daya diukur dalam Watt (W) = Joule/detik. Satu watt artinya 1 joule energi dikonversi/disipasi per detik. Joule sendiri adalah satuan ENERGI bukan daya. Daya = laju perubahan energi terhadap waktu (P = dW/dt)."
  },
  {
   "type": "theory",
   "q": "Hubungan antara daya (P), tegangan (V), dan arus (I) dalam sistem DC adalah…",
   "opts": [
    "P = V + I",
    "P = V × I",
    "P = V/I",
    "P = V − I"
   ],
   "a": 1,
   "explain": "Daya P = V × I (Watt). Untuk resistor, juga berlaku P = I²R = V²/R (Hukum Joule). Satuan: 1 W = 1 V × 1 A = 1 J/s. Untuk AC perlu memperhitungkan faktor daya: P = V·I·cos φ."
  },
  {
   "type": "theory",
   "q": "Energi listrik W yang dikonsumsi peralatan dengan daya P selama waktu t adalah…",
   "opts": [
    "W = P/t",
    "W = P × t",
    "W = P + t",
    "W = P²·t"
   ],
   "a": 1,
   "explain": "Energi: W = P × t. Satuan SI: Joule (J) = Watt·detik. Satuan praktis di kelistrikan: kWh (kilowatt-hour). 1 kWh = 1.000 W × 3.600 s = 3,6 × 10⁶ J. Inilah satuan yang ditampilkan kWh meter dan ditagihkan PLN."
  },
  {
   "type": "theory",
   "q": "1 kWh setara dengan berapa Joule?",
   "opts": [
    "1.000 J",
    "3.600 J",
    "3.600.000 J (3,6 MJ)",
    "1.000.000 J (1 MJ)"
   ],
   "a": 2,
   "explain": "1 kWh = 1.000 W × 3.600 s = 3.600.000 J = 3,6 × 10⁶ J = 3,6 MJ."
  },
  {
   "type": "theory",
   "q": "Efisiensi (η) sebuah peralatan didefinisikan sebagai…",
   "opts": [
    "η = P_input / P_output",
    "η = P_output / P_input × 100%",
    "η = P_input − P_output",
    "η = P_input × P_output"
   ],
   "a": 1,
   "explain": "Efisiensi η = (daya/energi yang berguna) / (daya/energi yang masuk) × 100%. Selalu < 100% (kecuali ideal). Selisihnya (1−η) menjadi rugi-rugi (losses), umumnya berupa panas. Untuk motor industri standar IE3: η ≈ 90%, IE4 (premium): ≈ 92-95%."
  },
  {
   "type": "theory",
   "q": "Hukum kekekalan energi pada peralatan listrik menyatakan bahwa…",
   "opts": [
    "P_input = P_output (selalu sama)",
    "P_input = P_output + P_losses",
    "P_output > P_input (mustahil)",
    "Tidak ada hubungan"
   ],
   "a": 1,
   "explain": "Hukum kekekalan energi: energi tidak diciptakan atau dimusnahkan. Energi listrik masuk = energi keluar + energi yang hilang sebagai panas/gesekan/dll. Untuk motor: P_listrik = P_mekanik + P_losses (panas belitan, gesekan bearing, eddy current pada inti, dll)."
  },
  {
   "type": "theory",
   "q": "Disipasi daya pada resistor (Hukum Joule) dinyatakan dengan…",
   "opts": [
    "P = V/R",
    "P = I²R atau V²/R",
    "P = R/I",
    "P = V × R"
   ],
   "a": 1,
   "explain": "Hukum Joule: P = I²R = V²/R = V·I (untuk resistor, V dan I sefase)."
  },
  {
   "type": "theory",
   "q": "Pada sistem AC, daya rata-rata yang DIKONSUMSI beban dinamakan…",
   "opts": [
    "Daya semu (S) — VA",
    "Daya aktif (P) — Watt",
    "Daya reaktif (Q) — VAR",
    "Daya kompleks"
   ],
   "a": 1,
   "explain": "Daya AKTIF (P, Watt) = daya yang benar-benar terkonversi menjadi kerja/panas berguna. Daya REAKTIF (Q, VAR) bolak-balik antara sumber dan beban tanpa konversi (untuk membangun medan magnet/listrik). Daya SEMU (S, VA) = produk V·I langsung. Hubungan: S² = P² + Q²."
  },
  {
   "type": "theory",
   "q": "Faktor daya (Power Factor) cos φ menggambarkan…",
   "opts": [
    "Persentase efisiensi peralatan",
    "Rasio daya aktif terhadap daya semu (P/S)",
    "Rasio tegangan input/output",
    "Frekuensi sumber"
   ],
   "a": 1,
   "explain": "PF = cos φ = P/S. PF = 1 → semua daya 'berguna' (resistif murni). PF = 0,7 → 70% daya berguna, 30% reaktif (terbuang sebagai 'arus berputar'). PLN denda jika PF < 0,85. Faktor daya bukan efisiensi — efisiensi membandingkan daya keluaran vs masukan, sedangkan PF membandingkan daya aktif vs semu."
  },
  {
   "type": "theory",
   "q": "Satuan praktis untuk konsumsi energi rumah tangga adalah…",
   "opts": [
    "Joule (J)",
    "Watt (W)",
    "Kilowatt-hour (kWh)",
    "Volt-Ampere (VA)"
   ],
   "a": 2,
   "explain": "Energi rumah tangga ditagihkan dalam kWh. Karena 1 J terlalu kecil untuk skala konsumsi harian (rumah ~10 kWh/hari = 36 MJ). Konversi: 1 kWh = 3,6 MJ. PLN mengenakan tarif berbasis golongan (R1/450, R1/900 subsidi, R1/1300, R1/2200, R2/3500, R3>6600 VA, dst.)."
  },
  {
   "type": "theory",
   "q": "Daya 1 horsepower (HP) standar setara dengan berapa Watt?",
   "opts": [
    "100 W",
    "500 W",
    "746 W",
    "1.000 W"
   ],
   "a": 2,
   "explain": "1 HP = 746 W (mechanical horsepower, definisi James Watt). Sering dipakai di nameplate motor industri. Motor 1 HP secara mekanik output ≈ 746 W. P_listrik input = P_mekanik / η ≈ 746/0,85 ≈ 880 W. Hati-hati: HP metric (Eropa) = 735,5 W (selisih kecil)."
  },
  {
   "type": "theory",
   "q": "Pada kapasitor ideal (tanpa rugi), daya RATA-RATA yang dikonsumsi adalah…",
   "opts": [
    "P = V × I (positif)",
    "P = 0 (energi hanya disimpan dan dikembalikan)",
    "P = I²·X_C",
    "P negatif (sumber daya)"
   ],
   "a": 1,
   "explain": "Kapasitor ideal: daya rata-rata = 0 — energi disimpan dalam medan listrik (saat charging) dan dilepaskan kembali (saat discharging). Tidak ada konversi ke panas. Tetapi kapasitor membutuhkan dan mengembalikan daya REAKTIF (Q = V²·ωC). Sama untuk induktor ideal. Hanya resistor yang konsumsi daya AKTIF."
  },
  {
   "type": "theory",
   "q": "Konversi: 1 BTU (British Thermal Unit) setara dengan berapa Joule?",
   "opts": [
    "≈ 1 J",
    "≈ 1.055 J",
    "≈ 4.186 J",
    "≈ 100 J"
   ],
   "a": 1,
   "explain": "1 BTU ≈ 1.055 J (energi untuk menaikkan suhu 1 lb air sebesar 1°F). BTU dipakai di rating AC dan boiler. Konversi praktis: 1 ton refrigeration = 12.000 BTU/hr = 3,5 kW (cocok untuk AC). 1 kcal = 4.186 J (kalori). 1 TOE (Ton Oil Equivalent) = 41,87 GJ — penting di audit energi."
  },
  {
   "type": "theory",
   "q": "Untuk meningkatkan efisiensi keseluruhan sistem listrik, strategi MANA yang TIDAK efektif?",
   "opts": [
    "Mengganti motor lama dengan motor IE3/IE4 efisiensi tinggi",
    "Memperbaiki faktor daya dengan kapasitor bank",
    "Menambah panjang kabel tanpa upgrade ukuran",
    "Mengurangi rugi-rugi I²R dengan kabel lebih tebal"
   ],
   "a": 2,
   "explain": "Menambah panjang kabel tanpa upgrade ukuran = NAIK rugi-rugi I²R (R kabel sebanding dengan L). Ini KEBALIKAN dari efisien. Strategi efisien: (A) motor IE3 hemat 5-10%, (B) kapasitor bank kurangi arus reaktif → I²R kabel berkurang, (D) kabel tebal kurangi R total. Ini semua adalah ECO (Energy Conservation Opportunity) klasik dalam audit."
  },
  {
   "type": "theory",
   "q": "Pernyataan yang BENAR tentang energi listrik dan tagihan PLN…",
   "opts": [
    "PLN menagih berdasarkan daya tertinggi sesaat",
    "PLN menagih berdasarkan akumulasi energi (kWh) yang dikonsumsi selama periode billing",
    "PLN menagih berdasarkan jumlah peralatan yang digunakan",
    "PLN menagih berdasarkan tegangan saja"
   ],
   "a": 1,
   "explain": "Tagihan listrik = (kWh terpakai) × (tarif Rp/kWh sesuai golongan). Untuk pelanggan industri, ada juga: biaya beban (BB) berdasarkan kVA tersambung, biaya kVARh jika PF rendah, dan tarif WBP/LWBP (waktu beban puncak / luar). Pelanggan rumah subsidi (R1/450, R1/900-S) dapat tarif lebih rendah."
  },
  {
   "type": "theory",
   "q": "Pada peralatan elektronik dengan adapter (charger), daya yang ditarik dari jala-jala saat 'standby' (tidak terhubung beban) disebut…",
   "opts": [
    "Phantom load / vampire power",
    "Daya aktif maksimum",
    "Daya reaktif",
    "Inrush current"
   ],
   "a": 0,
   "explain": "Phantom load (atau standby/vampire power): daya kecil (1-10 W) yang ditarik peralatan elektronik bahkan saat 'mati'/standby. TV, set-top box, charger HP yang dibiarkan colok, microwave dengan jam, dll. Total bisa 5-10% konsumsi rumah. Strategi: smart plug, atau cabut steker saat tidak dipakai."
  },
  {
   "type": "theory",
   "q": "Mengapa efisiensi pembangkit listrik termal (PLTU/PLTG) umumnya hanya 35-50%?",
   "opts": [
    "Karena hukum termodinamika kedua membatasi efisiensi siklus panas (Carnot limit)",
    "Karena bahan bakar tidak murni",
    "Karena turbin selalu aus",
    "Karena kabel listrik bermasalah"
   ],
   "a": 0,
   "explain": "Efisiensi pembangkit termal dibatasi oleh batas Carnot: η_max = 1 - T_dingin/T_panas (suhu absolut, Kelvin). PLTU subkritis: ~35%, supercritical: ~42%, ultra-supercritical: ~45%. PLTGU combined cycle: ~58% (paling efisien). Sisanya energi panas dibuang ke kondensor/cooling tower. Inilah keuntungan renewable seperti PLTS — tidak terikat batas Carnot."
  },
  {
   "type": "theory",
   "q": "1 TOE (Ton Oil Equivalent) setara dengan berapa kWh?",
   "opts": [
    "≈ 1.163 kWh",
    "≈ 11.630 kWh",
    "≈ 116.300 kWh",
    "≈ 1 kWh"
   ],
   "a": 1,
   "explain": "1 TOE = 41,87 GJ = 41,87 × 10⁹ / 3,6 × 10⁶ = 11.630 kWh. Satuan TOE banyak dipakai di laporan audit energi & laporan ESDM, untuk membandingkan konsumsi energi dari sumber berbeda (listrik, gas, BBM) dalam satu satuan. 1 kWh = 1/11.630 TOE ≈ 86 × 10⁻⁶ TOE."
  },
  {
   "type": "theory",
   "q": "Tarif listrik PLN biasanya dinyatakan dalam…",
   "opts": [
    "Rupiah per Watt",
    "Rupiah per kWh",
    "Rupiah per kVA",
    "Rupiah per Volt"
   ],
   "a": 1,
   "explain": "Tarif energi: Rp/kWh (variabel sesuai konsumsi). Selain itu pelanggan industri/bisnis besar dikenakan: biaya beban (BB) Rp/kVA (tetap berdasarkan daya tersambung), biaya kVARh denda jika PF rendah. Untuk 2025, tarif R-1/1300 VA non-subsidi sekitar Rp 1.444,70/kWh; tarif industri I-3 / I-4 lebih murah karena tegangan tinggi & block."
  },
  {
   "type": "theory",
   "q": "Pada sistem 3 fasa, daya total (real power) dihitung dengan rumus…",
   "opts": [
    "P = V_L × I_L",
    "P = √3 × V_L × I_L × cos φ",
    "P = 3 × V_L × I_L",
    "P = V_L²/R"
   ],
   "a": 1,
   "explain": "P_3φ = √3 × V_L × I_L × cos φ (Watt), berlaku untuk Y maupun Δ asalkan seimbang."
  },
  {
   "type": "theory",
   "q": "Sebuah pemanas listrik 2.000 W dipakai 5 jam per hari. Berapa kWh per hari?",
   "opts": [
    "1 kWh",
    "5 kWh",
    "10 kWh",
    "100 kWh"
   ],
   "a": 2,
   "explain": "W = P × t = 2.000 W × 5 jam = 10.000 Wh = 10 kWh per hari."
  },
  {
   "type": "theory",
   "q": "Lampu 60 W pada tegangan 220 V. Berapa arus dan resistansinya?",
   "opts": [
    "I = 0,27 A, R = 814 Ω",
    "I = 1,5 A, R = 100 Ω",
    "I = 3,67 A, R = 60 Ω",
    "I = 60 A, R = 220 Ω"
   ],
   "a": 0,
   "explain": "I = P/V = 60/220 ≈ 0,273 A."
  },
  {
   "type": "theory",
   "q": "Sebuah motor menarik 5 A pada tegangan 220 V dengan PF 0,8. Berapa daya aktif (P)?",
   "opts": [
    "220 W",
    "880 W",
    "1.100 W",
    "1.375 W"
   ],
   "a": 1,
   "explain": "P = V × I × cos φ = 220 × 5 × 0,8 = 880 W."
  },
  {
   "type": "theory",
   "q": "Konversi: berapa Joule dalam 1 kWh?",
   "opts": [
    "1.000 J",
    "60.000 J",
    "3.600.000 J (3,6 MJ)",
    "86.400 J"
   ],
   "a": 2,
   "explain": "1 kWh = 1.000 W × 3.600 s = 3.600.000 J = 3,6 × 10⁶ J = 3,6 MJ."
  },
  {
   "type": "theory",
   "q": "Motor menarik daya listrik 1.500 W dan menghasilkan daya mekanik 1.200 W. Berapa efisiensi?",
   "opts": [
    "65%",
    "75%",
    "80%",
    "90%"
   ],
   "a": 2,
   "explain": "η = P_output / P_input × 100% = 1.200/1.500 × 100% = 80%."
  },
  {
   "type": "theory",
   "q": "Kabel sepanjang 100 m dengan resistansi 0,5 Ω/km menyalurkan 50 A. Berapa rugi-rugi daya pada kabel?",
   "opts": [
    "25 W",
    "125 W",
    "250 W",
    "1.250 W"
   ],
   "a": 1,
   "explain": "R_kabel = 0,5 Ω/km × 0,1 km = 0,05 Ω."
  },
  {
   "type": "theory",
   "q": "Sebuah AC ½ PK menarik daya 400 W. Berapa BTU/jam outputnya secara perkiraan? (asumsi efisiensi termal = 100%)",
   "opts": [
    "≈ 380 BTU/hr",
    "≈ 1.365 BTU/hr",
    "≈ 5.000 BTU/hr",
    "≈ 12.000 BTU/hr"
   ],
   "a": 1,
   "explain": "400 W × 3,412 = 1.365 BTU/hr."
  },
  {
   "type": "theory",
   "q": "Beban 3 fasa Y seimbang dengan V_L = 380 V dan I_L = 20 A, PF = 0,9. Berapa daya aktif?",
   "opts": [
    "7,6 kW",
    "11,84 kW",
    "13,15 kW",
    "15 kW"
   ],
   "a": 1,
   "explain": "P = √3 × V_L × I_L × cos φ"
  },
  {
   "type": "theory",
   "q": "Total konsumsi rumah: lampu 5×10 W (8 jam/hari) + TV 100 W (5 jam) + kulkas 150 W (24 jam) + AC 800 W (8 jam). Berapa kWh/hari total?",
   "opts": [
    "5,5 kWh",
    "8,5 kWh",
    "10,7 kWh",
    "14,3 kWh"
   ],
   "a": 3,
   "explain": "Lampu: 5 × 10 × 8 = 400 Wh"
  },
  {
   "type": "theory",
   "q": "Sebuah pelanggan industri membayar Rp 5.000.000 untuk 5.000 kWh. Selain itu denda kVARh Rp 200.000 dan biaya beban Rp 800.000. Berapa biaya RIIL per kWh terpakai?",
   "opts": [
    "Rp 1.000/kWh",
    "Rp 1.040/kWh",
    "Rp 1.160/kWh",
    "Rp 1.200/kWh"
   ],
   "a": 3,
   "explain": "Total biaya = 5.000.000 + 200.000 + 800.000 = Rp 6.000.000."
  },
  {
   "type": "theory",
   "q": "Pabrik mengganti 50 motor lama (η = 80%) dengan motor IE3 (η = 92%) berdaya output 10 kW masing-masing, beroperasi 16 jam/hari, 25 hari/bulan. Berapa kira-kira penghematan listrik bulanan?",
   "opts": [
    "Sekitar 200 kWh/bulan",
    "Sekitar 6.500 kWh/bulan",
    "Sekitar 65.000 kWh/bulan",
    "Tidak ada penghematan"
   ],
   "a": 1,
   "explain": "P_input lama: 10/0,80 = 12,5 kW per motor."
  },
  {
   "type": "theory",
   "q": "Pelanggan industri PLN dengan tagihan tinggi melaporkan: konsumsi 100.000 kWh, denda kVARh Rp 8 juta. Setelah audit, ditemukan PF rata-rata 0,7. Apa solusi terbaik?",
   "opts": [
    "Pasang APFC (Automatic Power Factor Controller) dengan kapasitor bank untuk naikkan PF ≥ 0,85",
    "Pindah ke daerah lain",
    "Kurangi konsumsi listrik 50%",
    "Negosiasi dengan PLN agar tidak didenda"
   ],
   "a": 0,
   "explain": "PF 0,7 → arus reaktif besar → denda kVARh. Investasi APFC dengan kapasitor bank biasanya Rp 50-200 juta tergantung kVAR yang dibutuhkan, ROI 4-12 bulan dari pemotongan denda kVARh + diskon kVA tersambung."
  },
  {
   "type": "theory",
   "q": "Pelanggan rumah ingin tahu mengapa AC 1 PK barunya konsumsi listrik berbeda dengan AC 1 PK lama. Spesifikasi: AC lama EER 8 BTU/W, AC baru inverter EER 13 BTU/W. Mengapa berbeda?",
   "opts": [
    "AC inverter dapat menyesuaikan kompresor sesuai beban — tidak siklus on/off penuh, lebih efisien",
    "AC baru lebih besar",
    "AC inverter butuh lebih banyak listrik",
    "Tidak ada perbedaan sebenarnya"
   ],
   "a": 0,
   "explain": "AC lama (non-inverter): kompresor on/off — boros saat starting (inrush) dan suhu fluktuasi. AC inverter: VFD memvariasi kecepatan kompresor sesuai beban thermal → daya rata-rata lebih rendah, suhu stabil. EER (Energy Efficiency Ratio) menggambarkan ini — semakin tinggi semakin hemat. Penghematan: 30-50% kWh untuk AC inverter vs konvensional."
  },
  {
   "type": "theory",
   "q": "Motor 11 kW (η = 90%) dijalankan 24 jam/hari. Tarif listrik Rp 1.200/kWh. Berapa biaya energi listrik motor per tahun?",
   "opts": [
    "Rp 50 juta",
    "Rp 128 juta",
    "Rp 200 juta",
    "Rp 500 juta"
   ],
   "a": 1,
   "explain": "P_input = 11/0,9 ≈ 12,22 kW."
  },
  {
   "type": "theory",
   "q": "Pada audit energi ditemukan: 20 trafo distribusi pabrik beroperasi pada beban hanya 25% dari kapasitas. Apa implikasi efisiensinya?",
   "opts": [
    "Trafo paling efisien saat beban rendah",
    "Trafo paling efisien sekitar 40-60% beban; di 25% rugi-rugi inti dominan, efisiensi turun signifikan",
    "Tidak ada hubungan beban dengan efisiensi",
    "Trafo selalu efisien 100%"
   ],
   "a": 1,
   "explain": "Trafo: rugi inti (no-load loss) konstan di setiap beban; rugi tembaga (load loss) ∝ I². Efisiensi puncak saat rugi inti = rugi tembaga, biasanya 40-60% beban. Di 25%, rugi inti dominan → efisiensi rendah (mungkin 95% vs nominal 98%). Solusi: (1) konsolidasi beban ke trafo lebih kecil, (2) matikan trafo cadangan, (3) ganti trafo amorphous core (rugi inti rendah)."
  },
  {
   "type": "theory",
   "q": "Seorang Manajer Energi (sertifikasi kompetensi) ingin menyusun program penghematan untuk gedung. Manakah strategi prioritas untuk audit awal?",
   "opts": [
    "Mulai dengan 'low-hanging fruit' — quick win seperti LED retrofit, optimasi setpoint AC, behavior change",
    "Langsung investasi sistem solar PV besar",
    "Ganti seluruh peralatan baru sekaligus",
    "Kurangi semua peralatan listrik"
   ],
   "a": 0,
   "explain": "Standar audit ASHRAE Level 1: walk-through audit identifikasi quick win (no-cost / low-cost). LED retrofit ROI 1-2 tahun, optimasi BMS setpoint AC dari 22°C → 24°C bisa hemat 15%, behavior change (matikan saat tidak dipakai) gratis. Setelah quick win selesai, baru evaluasi investasi besar (Level 2: detailed audit)."
  },
  {
   "type": "theory",
   "q": "Pada motor pompa air 5 kW dengan VFD (Variable Frequency Drive), saat beban turun ke 50% (debit air dikurangi setengah), daya motor turun menjadi…",
   "opts": [
    "Tetap 5 kW",
    "~ 2,5 kW (turun setengah)",
    "~ 0,625 kW (turun proporsional pangkat 3 - hukum afinitas pump)",
    "Bertambah jadi 10 kW"
   ],
   "a": 2,
   "explain": "Affinity laws untuk pump/fan:"
  },
  {
   "type": "theory",
   "q": "Mengganti 100 lampu pijar 60 W dengan LED 8 W (output cahaya setara), dipakai 12 jam/hari. Berapa penghematan kWh per tahun?",
   "opts": [
    "1.230 kWh/tahun",
    "22.776 kWh/tahun",
    "50.000 kWh/tahun",
    "100.000 kWh/tahun"
   ],
   "a": 1,
   "explain": "Penghematan per lampu: 60 − 8 = 52 W."
  },
  {
   "type": "theory",
   "q": "Pabrik mempertimbangkan PLTS atap 100 kWp untuk hemat energi. Asumsi produksi 1.300 kWh/kWp/tahun (Indonesia). Berapa kira-kira produksi PLTS per tahun?",
   "opts": [
    "1.300 kWh/tahun",
    "13.000 kWh/tahun",
    "130.000 kWh/tahun",
    "1.300.000 kWh/tahun"
   ],
   "a": 2,
   "explain": "Produksi PLTS = kapasitas (kWp) × yield (kWh/kWp/tahun) = 100 × 1.300 = 130.000 kWh/tahun."
  },
  {
   "type": "theory",
   "q": "Dalam evaluasi proyek hemat energi, parameter MANA yang paling penting untuk justifikasi investasi?",
   "opts": [
    "Warna peralatan",
    "Total CapEx + OpEx + Payback Period (ROI) + IRR + NPV — analisis kelayakan finansial menyeluruh",
    "Hanya harga awal peralatan",
    "Berapa banyak orang yang menggunakan"
   ],
   "a": 1,
   "explain": "Analisis kelayakan investasi efisiensi energi: (1) CapEx — biaya investasi awal, (2) OpEx — biaya operasional (maintenance, downtime), (3) Saving — penghematan kWh × tarif, (4) Payback Period = CapEx/Saving annual, (5) NPV (Net Present Value) — diskonto cash flow ke present, (6) IRR (Internal Rate of Return). Proyek umumnya GO jika payback < 3 tahun atau IRR > 20%. Konsultan ESCO bahkan bisa pakai skema 'shared saving' — tidak ada CapEx untuk klien."
  },
  {
   "type": "theory",
   "q": "Pada aliran energi sebuah motor diketahui P_input = 1.000 W dan P_output = 850 W. Berapa P_losses dan efisiensi η?",
   "opts": [
    "P_losses = 50 W, η = 95%",
    "P_losses = 150 W, η = 85%",
    "P_losses = 850 W, η = 100%",
    "P_losses = 1.000 W, η = 0%"
   ],
   "a": 1,
   "explain": "P_losses = P_input − P_output = 1.000 − 850 = 150 W (sebagai panas)."
  },
  {
   "type": "theory",
   "q": "Dalam konversi satuan energi listrik, 1 GWh setara dengan…",
   "opts": [
    "1.000 kWh",
    "1.000.000 kWh (1 juta kWh)",
    "1 kWh",
    "100 kWh"
   ],
   "a": 1,
   "explain": "1 GWh = 1.000 MWh = 1.000.000 kWh = 10⁶ kWh."
  },
  {
   "type": "theory",
   "q": "Pada profil beban harian rumah tangga, total konsumsi energi (kWh) per hari adalah luas di bawah kurva daya-waktu. Beban puncak sore-malam terutama disebabkan oleh…",
   "opts": [
    "Beban dasar (kulkas)",
    "Beban AC saat suhu tertinggi (sore) dan penerangan + AC malam",
    "Penurunan tegangan PLN",
    "Tidak diketahui"
   ],
   "a": 1,
   "explain": "Profil beban rumah Indonesia: dasar (kulkas, freezer, standby) ~ 200 W konstan; lonjakan sore (AC + penerangan) ~ 1.500 W; lonjakan malam puncak (TV + AC + lighting) ~ 1.700 W. Inilah dasar struktur tarif WBP/LWBP — PLN ingin pelanggan industri mengurangi konsumsi di waktu beban puncak. Konsumen rumah dapat memanfaatkan PLTS atap untuk meratakan profil siang."
  },
  {
   "type": "theory",
   "q": "Pada rantai efisiensi dari bahan bakar sampai beban motor (pembangkit → transmisi → distribusi → motor), efisiensi end-to-end ≈ 32,5%. Tahap MANA yang paling banyak menyumbang rugi-rugi?",
   "opts": [
    "Pembangkit (40% efisiensi → losses 60%)",
    "Transmisi (4% loss)",
    "Distribusi (6% loss)",
    "Beban motor (10% loss)"
   ],
   "a": 0,
   "explain": "Pembangkit termal terikat batas Carnot — efisiensi tertinggi 40-58% untuk PLTU/PLTGU. INI bottleneck terbesar (60% energi BBM jadi panas yang dibuang). Itu alasan dorongan ke energi terbarukan: PLTS dan PLTB tidak terikat batas Carnot (proses bukan termal). Inilah pula keuntungan EV (motor listrik) yang ujungnya 90% efisien vs ICE 20-30% efisien — meski sumber listriknya pembangkit termal."
  },
  {
   "type": "theory",
   "q": "Menurut Hukum Joule, jika arus I dinaikkan 2× lipat sementara R tetap, daya yang didisipasi sebagai panas akan…",
   "opts": [
    "Tetap sama",
    "Naik 2× lipat",
    "Naik 4× lipat",
    "Turun setengahnya"
   ],
   "a": 2,
   "explain": "P = I²R. Jika I dinaikkan 2× → I² menjadi 4× → P naik 4× lipat."
  },
  {
   "type": "theory",
   "q": "Pada sebuah kWh meter, angka yang tertera di display menunjukkan…",
   "opts": [
    "Tegangan instan",
    "Akumulasi energi listrik (kWh) yang sudah dikonsumsi",
    "Daya saat ini (kW)",
    "Faktor daya"
   ],
   "a": 1,
   "explain": "kWh meter mengakumulasi energi (kWh) yang dikonsumsi pelanggan sepanjang waktu (running counter). Inilah yang dibaca petugas catat meter atau dikirim secara remote (smart meter AMI). Tagihan PLN = (selisih bacaan akhir-awal) × tarif. Beberapa kWh meter modern juga bisa baca kVARh, demand maksimum, profil beban (TOU - Time of Use)."
  },
  {
   "type": "theory",
   "q": "Pada kurva daya terhadap waktu, energi adalah luas di bawah kurva. Untuk daya konstan 1.000 W selama 1 jam, energinya = …",
   "opts": [
    "1 J",
    "60 Wh",
    "1 kWh = 3,6 MJ",
    "1.000 kWh"
   ],
   "a": 2,
   "explain": "Energi = daya × waktu = 1.000 W × 1 jam = 1.000 Wh = 1 kWh."
  },
  {
   "type": "theory",
   "q": "Dalam perbandingan lampu pijar vs LED: 100 lampu pijar 60 W diganti dengan LED 8 W, masing-masing menyala 8 jam/hari. Berapa penghematan energi harian?",
   "opts": [
    "≈ 4 kWh/hari",
    "≈ 42 kWh/hari",
    "≈ 100 kWh/hari",
    "≈ 480 kWh/hari"
   ],
   "a": 1,
   "explain": "Penghematan per lampu: 60 − 8 = 52 W per lampu."
  },
  {
   "type": "theory",
   "q": "Sebuah motor IE4 premium bekerja dengan efisiensi 95%. Untuk P_output = 10 kW, P_input dan P_losses adalah…",
   "opts": [
    "P_input = 9,5 kW, P_losses = 0,5 kW",
    "P_input = 10,53 kW, P_losses = 0,53 kW",
    "P_input = 15 kW, P_losses = 5 kW",
    "P_input = 5 kW, P_losses = 5 kW"
   ],
   "a": 1,
   "explain": "η = P_output / P_input → P_input = P_output / η = 10/0,95 ≈ 10,53 kW."
  },
  {
   "type": "theory",
   "q": "Jika daya tidak konstan melainkan bervariasi (1.500 W selama 30 menit, lalu 500 W selama 30 menit), berapa total energi dalam 1 jam?",
   "opts": [
    "0,5 kWh",
    "1,0 kWh",
    "2,0 kWh",
    "Tidak bisa dihitung"
   ],
   "a": 1,
   "explain": "Energi = jumlah luas di bawah kurva untuk tiap segmen."
  }
 ],
 "1.05": [
  {
   "type": "theory",
   "q": "Berdasarkan resistivitas, bahan kelistrikan dibagi menjadi 3 kategori utama, yaitu…",
   "opts": [
    "Konduktor, semikonduktor, isolator",
    "Logam, nonlogam, plastik",
    "Padat, cair, gas",
    "Magnetik, paramagnetik, diamagnetik"
   ],
   "a": 0,
   "explain": "Klasifikasi standar bahan listrik: KONDUKTOR (ρ ~ 10⁻⁸ Ω·m, banyak elektron bebas, contoh: Cu, Al), SEMIKONDUKTOR (ρ ~ 10⁻⁵-10² Ω·m, energi gap kecil, contoh: Si, Ge), ISOLATOR (ρ ~ 10⁸-10¹⁶ Ω·m, energi gap besar, contoh: PVC, kaca, mika). Semikonduktor menjadi dasar elektronika modern karena propertinya bisa diubah dengan doping."
  },
  {
   "type": "theory",
   "q": "Yang termasuk konduktor TERBAIK (resistivitas terendah) adalah…",
   "opts": [
    "Tembaga (Cu)",
    "Aluminium (Al)",
    "Perak (Ag)",
    "Besi (Fe)"
   ],
   "a": 2,
   "explain": "Urutan konduktor terbaik (ρ kecil → besar): Perak (Ag, 1,59×10⁻⁸ Ω·m) < Tembaga (Cu, 1,68×10⁻⁸) < Emas (Au, 2,44×10⁻⁸) < Aluminium (Al, 2,82×10⁻⁸) < Besi (Fe, 9,71×10⁻⁸). Perak terbaik tapi mahal, jadi Cu menjadi standar. Untuk skala besar (SUTM/SUTT) dipakai Al — lebih murah, ringan walau ρ lebih tinggi."
  },
  {
   "type": "theory",
   "q": "Mengapa aluminium sering dipilih untuk kabel transmisi tegangan tinggi (SUTT/SUTM) walaupun resistivitasnya lebih besar dari tembaga?",
   "opts": [
    "Aluminium lebih murah (~1/3 harga Cu), berat 1/3 lipat — lebih ringan untuk konstruksi tower jauh",
    "Aluminium lebih kuat dari tembaga",
    "Aluminium tidak korosif",
    "Aluminium memiliki konduktivitas lebih baik"
   ],
   "a": 0,
   "explain": "Untuk transmisi tegangan tinggi: faktor BERAT lebih kritis dari konduktivitas. Aluminium 1/3 berat Cu, harga 1/3 (per kg). Dengan luas penampang 1,6× Cu, konduktansi sama dengan Cu tapi total LEBIH RINGAN dan MURAH. Konstruksi ACSR (Aluminium Conductor Steel Reinforced) memberi kekuatan tarik dengan inti baja. Untuk kabel rumah/instalasi gedung, Cu tetap dipakai (lebih kompak)."
  },
  {
   "type": "theory",
   "q": "Pernyataan yang BENAR tentang isolator…",
   "opts": [
    "Banyak elektron bebas, mudah hantarkan listrik",
    "Sedikit elektron bebas, energi gap besar (>5 eV), tahan tegangan tinggi tanpa breakdown",
    "Sama dengan konduktor",
    "Tidak punya struktur atom"
   ],
   "a": 1,
   "explain": "Isolator: energi gap antara pita valensi dan konduksi sangat besar (>5 eV, kadang >9 eV) → elektron sulit pindah ke pita konduksi → resistivitas sangat tinggi. Bahan: PVC (kabel), karet, kaca/porselin (insulator transmisi), mika (stator motor), kertas berimpregnasi minyak (trafo lama), SF6 (GIS), udara/vakum (jarak isolasi)."
  },
  {
   "type": "theory",
   "q": "Resistivitas tembaga pada suhu kamar (20°C) adalah…",
   "opts": [
    "1,68 × 10⁻⁸ Ω·m",
    "1,68 × 10⁻⁵ Ω·m",
    "1,68 × 10⁻³ Ω·m",
    "1,68 × 10⁰ Ω·m"
   ],
   "a": 0,
   "explain": "Cu: ρ ≈ 1,68 × 10⁻⁸ Ω·m pada 20°C. Sangat kecil — itulah yang membuat tembaga konduktor unggul. Untuk konteks: 1 m kabel Cu ⌀1 mm² → R = ρL/A = 1,68×10⁻⁸ × 1 / 10⁻⁶ = 0,0168 Ω/m — sangat kecil. Resistivitas naik ~0,4%/°C (TCR positif)."
  },
  {
   "type": "theory",
   "q": "Apa yang dimaksud dengan 'doping' pada semikonduktor?",
   "opts": [
    "Memanaskan semikonduktor",
    "Menambahkan atom pengotor (impurity) untuk mengubah karakteristik konduktivitas",
    "Mengukur resistivitas",
    "Memberi tegangan"
   ],
   "a": 1,
   "explain": "Doping = menambahkan atom pengotor terkontrol (1 dalam 10⁶-10⁹ atom Si) untuk mengubah konduktivitas dramatis. Atom donor (P, As — 5 valensi) → menambah elektron bebas → semikonduktor TIPE-N. Atom akseptor (B, Al — 3 valensi) → menambah hole → semikonduktor TIPE-P. Junction p-n adalah dasar dioda, transistor, IC."
  },
  {
   "type": "theory",
   "q": "Pada semikonduktor TIPE-N, pembawa muatan mayoritas adalah…",
   "opts": [
    "Hole (lubang)",
    "Elektron",
    "Ion positif",
    "Proton"
   ],
   "a": 1,
   "explain": "Tipe-N (negative): doping dengan atom donor (P, As) yang memiliki 5 valensi → 1 elektron 'bebas' (tidak terikat dalam ikatan kovalen) → mayoritas pembawa adalah ELEKTRON (negatif). Sebaliknya Tipe-P: doping dengan B, Al (3 valensi) → kekurangan elektron → mayoritas pembawa adalah HOLE (positif)."
  },
  {
   "type": "theory",
   "q": "Bahan magnetik dikelompokkan menjadi tiga kategori utama. Kelompok apa saja itu?",
   "opts": [
    "Ferromagnetik, paramagnetik, diamagnetik",
    "Konduktor, isolator, semikonduktor",
    "Kaku, lentur, brittle",
    "Padat, cair, gas"
   ],
   "a": 0,
   "explain": "Klasifikasi magnetik: (1) FERROMAGNETIK (Fe, Co, Ni, alloy) — atraksi kuat, permeabilitas relatif μr >> 1 (bisa 1.000-100.000), bisa tetap magnet; (2) PARAMAGNETIK (Al, Pt, Cr) — atraksi lemah, μr sedikit > 1; (3) DIAMAGNETIK (Cu, Au, Bi, air) — repulsi lemah, μr sedikit < 1. Ferromagnetik penting untuk inti trafo, motor, generator."
  },
  {
   "type": "theory",
   "q": "Mengapa inti transformator menggunakan bahan ferromagnetik (silicon steel) yang dilaminasi?",
   "opts": [
    "Ferromagnetik permeabilitas tinggi → konsentrasi fluks magnet; laminasi mengurangi rugi eddy current",
    "Untuk tampilan estetis",
    "Karena murah",
    "Karena ringan"
   ],
   "a": 0,
   "explain": "Inti trafo: SILICON STEEL (Fe + 3% Si) — μr ~1.000-10.000 → konsentrasi medan magnet kuat dari belitan primer ke sekunder. LAMINASI 0,3-0,5 mm dengan isolasi antar lembar → memutus jalur arus eddy yang akan mengalir di inti (eddy current loss ∝ tebal² → laminasi tipis = loss kecil). Rugi inti standar: ~1-2 W/kg untuk grain-oriented silicon steel."
  },
  {
   "type": "theory",
   "q": "Permeabilitas magnetik (μ) menggambarkan…",
   "opts": [
    "Konduktivitas listrik",
    "Kemampuan bahan menghantarkan medan magnet (B/H)",
    "Resistansi termal",
    "Dielectric strength"
   ],
   "a": 1,
   "explain": "Permeabilitas μ = B/H (T·m/A atau H/m), menggambarkan seberapa mudah suatu bahan dihantarkan medan magnet. μ₀ = 4π×10⁻⁷ H/m (vakum/udara). Permeabilitas relatif μr = μ/μ₀. Material magnetik ditandai dengan μr besar — ferromagnetik bisa mencapai 5.000-100.000. Inilah dasar pemilihan inti untuk trafo, motor, induktor."
  },
  {
   "type": "theory",
   "q": "Permitivitas relatif (εr) atau dielectric constant penting dalam konteks…",
   "opts": [
    "Bahan magnetik",
    "Bahan dielektrik (isolator) untuk kapasitor",
    "Konduktor",
    "Resistor"
   ],
   "a": 1,
   "explain": "Permitivitas ε = ε₀ × εr — kemampuan bahan menyimpan energi listrik dalam medan E. Dipakai untuk kapasitor: C = ε·A/d. εr udara ≈ 1, kertas ≈ 3, mica ≈ 6, ceramic Class 1 ≈ 30, ceramic Class 2 (X7R) ≈ 1000-3000, electrolytic Al ~ 8. Material εr tinggi → kapasitor lebih kecil untuk C sama. Inilah dasar pemilihan dielektrik."
  },
  {
   "type": "theory",
   "q": "Pernyataan yang BENAR tentang resistivitas konduktor logam saat suhu naik…",
   "opts": [
    "Resistivitas konduktor TURUN saat suhu naik",
    "Resistivitas konduktor NAIK saat suhu naik (TCR positif, ~0,4%/°C untuk Cu)",
    "Resistivitas tidak berubah dengan suhu",
    "Resistivitas berubah random"
   ],
   "a": 1,
   "explain": "Logam memiliki TCR (Temperature Coefficient of Resistance) POSITIF — saat T naik, vibrasi atom (phonon) lebih intensif → elektron lebih sering tabrakan → ρ naik. Cu: ρ_T = ρ_20[1 + α(T−20)], α ≈ 0,00393/°C. Untuk semikonduktor & isolator: TCR NEGATIF (ρ TURUN saat T naik karena lebih banyak elektron tereksitasi ke pita konduksi)."
  },
  {
   "type": "theory",
   "q": "Apa yang dimaksud 'breakdown voltage' (tegangan tembus) pada isolator?",
   "opts": [
    "Tegangan minimum untuk operasi normal",
    "Tegangan maksimum yang dapat ditahan isolator sebelum konduktivitas naik mendadak (rusak/arc)",
    "Tegangan rata-rata",
    "Tegangan output peralatan"
   ],
   "a": 1,
   "explain": "Breakdown voltage (V_BD) = tegangan saat E-field melampaui kekuatan dielektrik (dielectric strength) bahan → ionisasi → konduksi mendadak → arc → rusak. Contoh: udara 3 kV/mm, PVC 25 kV/mm, polietilen 50 kV/mm, mika 100 kV/mm, vakum >100 kV/mm. PUIL/IEC mensyaratkan margin keselamatan biasanya 2-3× tegangan operasi."
  },
  {
   "type": "theory",
   "q": "Pemilihan isolasi kabel untuk peralatan tegangan menengah (TM, 20 kV) yang umum di PLN adalah…",
   "opts": [
    "PVC",
    "XLPE (Cross-linked Polyethylene)",
    "Karet",
    "Kertas saja"
   ],
   "a": 1,
   "explain": "XLPE (Cross-Linked Polyethylene) standar untuk kabel TM 20 kV PLN dan TT 150 kV. Keunggulan: dielectric strength tinggi (~50 kV/mm), suhu kerja 90°C kontinu (vs PVC 70°C), tahan kimia, umur panjang (40+ tahun). PVC untuk LV (≤1 kV). Untuk kabel TM/TT lama dipakai PILC (Paper-Insulated Lead-Covered, dengan minyak), masih ada di beberapa jaringan distribusi PLN lama tapi bertahap diganti XLPE."
  },
  {
   "type": "theory",
   "q": "Karbon (grafit) memiliki properti yang BERBEDA dari logam konduktor lain dalam hal…",
   "opts": [
    "TCR positif sangat besar",
    "TCR negatif (resistansi turun saat panas), dipakai untuk sikat motor (carbon brush)",
    "Tidak menghantarkan listrik sama sekali",
    "Adalah isolator sempurna"
   ],
   "a": 1,
   "explain": "Grafit: konduktor (ρ ~ 10⁻⁵ Ω·m, ~1000× tembaga) tapi unik — TCR NEGATIF, resistansi turun saat panas. Dipakai untuk: sikat motor DC/universal (kontak slip ring, self-lubricating), elektroda (electric arc furnace), pencil resistor. Tahan panas hingga 3500°C (titik sublimasi). Vs kontak logam yang aus saat gesek, grafit aus pelan dan tidak merusak komutator."
  },
  {
   "type": "theory",
   "q": "Superkonduktor (superconductor) memiliki ciri…",
   "opts": [
    "Resistivitas sangat tinggi",
    "Resistivitas = 0 di bawah suhu kritis (T_c) tertentu — tanpa rugi I²R",
    "Sama dengan konduktor biasa",
    "Tidak menghantarkan listrik"
   ],
   "a": 1,
   "explain": "Superkonduktor: ρ = 0 di bawah T_c (suhu kritis). Tipe I (Hg, Pb): T_c < 10 K. Tipe II HTS (YBCO, BSCCO): T_c sampai 100+ K (cooled with liquid N₂, lebih praktis). Aplikasi: MRI medical, partikel akselerator (LHC CERN), eksperimen kabel transmisi tanpa rugi-rugi (Korea, AS). Indonesia masih riset awal — kendala biaya pendinginan kriogenik."
  },
  {
   "type": "theory",
   "q": "Konduktivitas (σ) adalah kebalikan dari…",
   "opts": [
    "Tegangan",
    "Arus",
    "Resistivitas (σ = 1/ρ)",
    "Daya"
   ],
   "a": 2,
   "explain": "Konduktivitas σ = 1/ρ (S/m atau Ω⁻¹·m⁻¹). Lebih intuitif dipakai untuk konduktor bagus: σ_Cu = 1/(1,68×10⁻⁸) ≈ 5,96×10⁷ S/m. Lebih besar σ → bahan lebih konduktif. Konduktansi G = 1/R (S, Siemens). Hubungan: G = σ × A/L (analogi dengan R = ρL/A)."
  },
  {
   "type": "theory",
   "q": "Pada kabel tegangan tinggi modern, yang berfungsi melindungi konduktor dari pengaruh luar dan medan listrik luar adalah…",
   "opts": [
    "Konduktor sendiri",
    "Sheath/perisai logam (metal screen) — biasanya dihubungkan ke ground",
    "Outer jacket plastik",
    "Tidak ada perlindungan"
   ],
   "a": 1,
   "explain": "Sheath/perisai logam (Cu tape atau Al wire screen) dipasang di luar isolasi XLPE pada kabel TM/TT — fungsinya: (1) Meratakan distribusi medan listrik (mengurangi stress), (2) Membawa arus gangguan ke ground, (3) Shield terhadap interferensi EMI, (4) Konduktor netral pada sistem tertentu. Outer jacket PVC/HDPE melindungi dari mekanis dan kimia luar."
  },
  {
   "type": "theory",
   "q": "Pernyataan yang BENAR tentang efek 'skin effect' pada konduktor AC frekuensi tinggi…",
   "opts": [
    "Arus terdistribusi merata di seluruh penampang konduktor",
    "Arus cenderung mengalir di permukaan konduktor (kulit), pusat konduktor under-utilized",
    "Arus mengalir hanya di pusat konduktor",
    "Arus tidak bisa mengalir pada AC"
   ],
   "a": 1,
   "explain": "Skin effect: arus AC cenderung mengalir di permukaan konduktor karena induksi medan magnetik internal. Skin depth δ ∝ 1/√f. Pada 50 Hz Cu: δ ≈ 9 mm — kabel diameter ≤ 18 mm masih merata. Pada f tinggi (kHz, MHz): δ kecil → resistansi efektif AC > DC. Solusi: konduktor multi-strand (ACSR), Litz wire (banyak kawat kecil terisolasi), kabel rongga, busbar berbentuk channel."
  },
  {
   "type": "theory",
   "q": "Sebuah kabel tembaga panjang 100 m, luas penampang 4 mm². Berapa resistansinya pada 20°C? (ρ_Cu = 1,68×10⁻⁸ Ω·m)",
   "opts": [
    "0,042 Ω",
    "0,42 Ω",
    "4,2 Ω",
    "42 Ω"
   ],
   "a": 1,
   "explain": "R = ρL/A = (1,68×10⁻⁸ Ω·m × 100 m) / (4×10⁻⁶ m²)"
  },
  {
   "type": "theory",
   "q": "Resistansi sebuah konduktor pada 20°C adalah 1 Ω. Pada suhu 70°C, berapa resistansinya? (α_Cu = 0,00393/°C)",
   "opts": [
    "0,85 Ω",
    "1,00 Ω",
    "1,20 Ω",
    "2,00 Ω"
   ],
   "a": 2,
   "explain": "R_T = R_20 × [1 + α × (T − 20)]"
  },
  {
   "type": "theory",
   "q": "Kabel aluminium dengan ρ_Al = 2,82×10⁻⁸ Ω·m, panjang 1 km, luas penampang 50 mm². Berapa resistansinya?",
   "opts": [
    "0,0564 Ω",
    "0,564 Ω",
    "5,64 Ω",
    "56,4 Ω"
   ],
   "a": 1,
   "explain": "R = ρL/A = (2,82×10⁻⁸ × 1000) / (50×10⁻⁶)"
  },
  {
   "type": "theory",
   "q": "Konduktivitas tembaga σ_Cu adalah… (jika ρ_Cu = 1,68×10⁻⁸ Ω·m)",
   "opts": [
    "5,96 × 10⁻⁸ S/m",
    "5,96 × 10⁵ S/m",
    "5,96 × 10⁷ S/m",
    "5,96 × 10¹⁰ S/m"
   ],
   "a": 2,
   "explain": "σ = 1/ρ = 1/(1,68×10⁻⁸) = 5,952×10⁷ S/m ≈ 5,96 × 10⁷ S/m."
  },
  {
   "type": "theory",
   "q": "Kapasitor pelat sejajar dengan luas pelat 100 cm², jarak antar pelat 0,1 mm, dielektrik mica (εr = 6). Berapa kapasitansinya? (ε₀ = 8,85×10⁻¹² F/m)",
   "opts": [
    "≈ 5,3 nF",
    "≈ 53 nF",
    "≈ 530 nF",
    "≈ 5,3 μF"
   ],
   "a": 0,
   "explain": "C = ε × A/d = ε₀ × εr × A/d"
  },
  {
   "type": "theory",
   "q": "Permitivitas relatif udara εr ≈ 1. Permitivitas absolut udara adalah…",
   "opts": [
    "8,85 × 10⁻¹² F/m",
    "8,85 × 10⁻⁹ F/m",
    "8,85 × 10⁻⁶ F/m",
    "8,85 × 10⁰ F/m"
   ],
   "a": 0,
   "explain": "Untuk udara/vakum: ε = ε₀ × εr = 8,85×10⁻¹² × 1 = 8,85×10⁻¹² F/m."
  },
  {
   "type": "theory",
   "q": "Resistansi sebuah konduktor 10 Ω pada 0°C. Pada 100°C menjadi 14 Ω. Berapa koefisien suhu α-nya?",
   "opts": [
    "0,0004/°C",
    "0,004/°C",
    "0,04/°C",
    "0,4/°C"
   ],
   "a": 1,
   "explain": "R_T = R_0 × (1 + α × T)"
  },
  {
   "type": "theory",
   "q": "Sebuah induktor inti udara dengan 100 lilitan, luas 5 cm², panjang solenoida 10 cm. Berapa induktansinya? (μ₀ = 4π×10⁻⁷ H/m)",
   "opts": [
    "≈ 0,628 μH",
    "≈ 6,28 μH",
    "≈ 62,8 μH",
    "≈ 628 μH"
   ],
   "a": 2,
   "explain": "= 4π×10⁻⁷ × (100)² × (5×10⁻⁴) / 0,1"
  },
  {
   "type": "theory",
   "q": "Jika resistansi sebuah kabel adalah 1 Ω, dan kabel tersebut diregangkan menjadi 2× panjang aslinya (volume tetap konstan), berapa resistansi baru?",
   "opts": [
    "1 Ω (tetap)",
    "2 Ω",
    "4 Ω",
    "0,5 Ω"
   ],
   "a": 2,
   "explain": "Volume V = A × L tetap. Jika L → 2L, maka A → A/2."
  },
  {
   "type": "theory",
   "q": "Sebuah inti trafo silicon steel memiliki μr = 5.000. Permeabilitas absolutnya adalah… (μ₀ = 4π×10⁻⁷ H/m)",
   "opts": [
    "≈ 6,28 × 10⁻⁷ H/m",
    "≈ 6,28 × 10⁻³ H/m",
    "≈ 6,28 × 10⁰ H/m",
    "≈ 6,28 × 10³ H/m"
   ],
   "a": 1,
   "explain": "μ = μ₀ × μr = (4π × 10⁻⁷) × 5.000"
  },
  {
   "type": "theory",
   "q": "Untuk consumer load besar (lebih 200 kVA), trafo distribusi PLN menggunakan minyak (transformer oil) sebagai…",
   "opts": [
    "Pelumas",
    "Isolator dielektrik DAN media pendingin (untuk membuang panas dari belitan/inti)",
    "Bahan bakar",
    "Tidak ada fungsi spesifik"
   ],
   "a": 1,
   "explain": "Minyak trafo (mineral oil atau ester ramah lingkungan): DUAL FUNCTION — (1) DIELEKTRIK — isolasi antar belitan, antar belitan-inti-tangki (dielectric strength 30+ kV/mm), (2) PENDINGIN — sirkulasi alami (ONAN) atau dipompa (ONAF/ODAF) membawa panas dari inti/belitan ke radiator. Standar PLN: oil testing (DGA — Dissolved Gas Analysis) setiap 1-2 tahun untuk indikasi kondisi trafo. Trafo kering (cast resin) untuk indoor/sensitif lingkungan (pakai epoxy bukan minyak)."
  },
  {
   "type": "theory",
   "q": "Mengapa kawat lampu pijar konvensional dibuat dari WOLFRAM (Tungsten) bukan tembaga?",
   "opts": [
    "Wolfram lebih murah",
    "Wolfram memiliki titik lebur sangat tinggi (3.422°C) dan bisa berpijar putih pada suhu kerja ~2500°C tanpa meleleh",
    "Wolfram konduktor terbaik",
    "Tradisi industri"
   ],
   "a": 1,
   "explain": "Tembaga meleleh di 1.085°C — terlalu rendah untuk dipanaskan jadi pijar putih. Wolfram (W): titik lebur 3.422°C (tertinggi semua logam), bisa beroperasi di 2.500-2.800°C terus-menerus tanpa meleleh. Tahan oxidasi dengan bola lampu vakum/gas inert (Ar, N₂). Kelemahan: mahal, brittle, sublim perlahan → filamen menipis lama-lama. Sekarang lampu pijar diganti LED yang efisien jauh lebih tinggi."
  },
  {
   "type": "theory",
   "q": "Untuk grounding rod yang baik (resistansi pentanahan rendah), tanah dengan kondisi MANA yang lebih ideal?",
   "opts": [
    "Tanah pasir kering",
    "Tanah liat lembab (clay, moisture content tinggi, kandungan elektrolit tinggi)",
    "Batu kapur kering",
    "Tanah tidak berpengaruh"
   ],
   "a": 1,
   "explain": "Resistivitas tanah tergantung: (1) Komposisi mineral, (2) Moisture content, (3) Suhu, (4) Kandungan garam/elektrolit. Tanah lembab + clay + elektrolit: resistivitas RENDAH (~10-100 Ω·m). Tanah pasir kering: TINGGI (>1000 Ω·m). Untuk lokasi sulit (rocky/sandy/dry): teknik enhancement — bentonite/marconite di sekitar rod, multiple rods (mesh grid), Ufer ground (in foundation concrete), GEM (Ground Enhancement Material). Standar PLN: R_grounding ≤ 5 Ω pelanggan, ≤ 1 Ω gardu, ≤ 0,5 Ω GI."
  },
  {
   "type": "theory",
   "q": "Dalam klasifikasi bahan menurut resistivitas, bahan dengan ρ = 10⁻⁸ Ω·m termasuk kategori…",
   "opts": [
    "Konduktor",
    "Semikonduktor",
    "Isolator",
    "Tidak ada kategori"
   ],
   "a": 0,
   "explain": "Nilai ρ ~ 10⁻⁸ Ω·m berada di ujung terendah skala resistivitas = wilayah KONDUKTOR. Ini adalah orde resistivitas khas logam (tembaga 1,68×10⁻⁸, aluminium 2,82×10⁻⁸, perak 1,59×10⁻⁸). Konduktor memiliki banyak elektron bebas → mudah hantarkan listrik."
  },
  {
   "type": "theory",
   "q": "Berdasarkan model atom konduktor, mengapa logam bisa menghantarkan listrik dengan baik?",
   "opts": [
    "Karena ion-ion lattice bergerak bebas",
    "Karena ada banyak ELEKTRON BEBAS (delocalized electrons) yang bisa drift saat ada medan E luar",
    "Karena tidak ada ion dalam logam",
    "Karena atom sangat kecil"
   ],
   "a": 1,
   "explain": "Model 'lautan elektron' (electron sea model) untuk logam: Atom logam menyumbangkan elektron valensi ke 'lautan' yang DELOKALISASI di seluruh kristal. Ion + tetap dalam lattice. Saat E diberi luar, elektron drift → arus mengalir. Ini jauh lebih konduktif dari semikonduktor karena densitas elektron bebas tinggi (~10²² /cm³ untuk Cu). Inilah dasar Hukum Ohm pada logam."
  },
  {
   "type": "theory",
   "q": "Berdasarkan diagram band energi, bahan apa yang memiliki energi gap (Eg) sekitar 1 eV?",
   "opts": [
    "Konduktor",
    "Semikonduktor",
    "Isolator",
    "Tidak ada"
   ],
   "a": 1,
   "explain": "Semikonduktor: Eg ~1 eV (Si = 1,12 eV, Ge = 0,67 eV, GaAs = 1,42 eV). Cukup kecil sehingga elektron bisa tereksitasi ke pita konduksi via thermal energy (kT pada room temp ~25 meV) — terutama dengan doping. Vs konduktor (Eg ≈ 0, overlap) dan isolator (Eg > 5 eV). Inilah dasar mengapa Si menjadi material chip elektronik — gap kecil cukup untuk diaktifkan, tapi tidak terlalu konduktif tanpa kontrol."
  },
  {
   "type": "theory",
   "q": "Pada konstruksi kabel bertegangan, lapisan tengah (XLPE/PVC) di antara konduktor dan selubung luar berfungsi sebagai…",
   "opts": [
    "Penghantar arus utama",
    "Isolasi dielektrik antara konduktor dan dunia luar",
    "Sumber tegangan",
    "Pelindung mekanis utama"
   ],
   "a": 1,
   "explain": "Lapisan isolasi (XLPE atau PVC) adalah jantung kabel bertegangan: menahan beda potensial antara konduktor dan ground/sheath. Untuk kabel TM 20 kV, ketebalan XLPE ~5-6 mm dengan dielectric strength 50 kV/mm. Total kemampuan tahan: ratusan kV. Outer jacket (PVC hitam) hanya pelindung mekanis dari tanah/UV. Sheath logam membawa arus gangguan ke ground."
  },
  {
   "type": "theory",
   "q": "Untuk bahan KONDUKTOR (Cu, Al), tren resistansi terhadap suhu adalah…",
   "opts": [
    "Resistansi NAIK saat suhu naik (TCR positif)",
    "Resistansi TURUN saat suhu naik",
    "Resistansi tetap konstan",
    "Resistansi turun lalu naik"
   ],
   "a": 0,
   "explain": "Konduktor: R naik linear dengan suhu — TCR positif. Mekanisme: vibrasi atom (phonon) lebih intensif pada suhu tinggi → tabrakan elektron-phonon lebih sering → mobility turun → R naik. Untuk Cu: ~0,393%/°C. Sebaliknya semikonduktor & isolator (kurva hijau & merah): R turun dengan suhu (TCR negatif) karena lebih banyak elektron tereksitasi ke pita konduksi."
  },
  {
   "type": "theory",
   "q": "Dalam proses doping semikonduktor, tipe-P dihasilkan dengan menambahkan atom dopan jenis…",
   "opts": [
    "Donor (P, As) — 5 valensi",
    "Akseptor (B, Al) — 3 valensi → membuat 'hole' (kekurangan elektron)",
    "Logam mulia",
    "Gas mulia"
   ],
   "a": 1,
   "explain": "Tipe-P: doping dengan atom akseptor (3 valensi seperti B, Al, Ga). Si memiliki 4 valensi → ikatan kovalen 4 tetangga. Ketika diganti B (3 valensi), salah satu ikatan kekurangan 1 elektron = HOLE (lubang). Hole bermuatan + (positif) dan bisa 'pindah' saat elektron dari atom tetangga loncat mengisinya. Inilah pembawa muatan mayoritas di tipe-P. Junction p-n adalah dasar dioda — dipakai di rectifier, LED, solar cell."
  },
  {
   "type": "theory",
   "q": "Pada kurva histeresis B-H bahan ferromagnetik, luas area di dalam loop menunjukkan…",
   "opts": [
    "Energi yang dihasilkan",
    "Energi yang HILANG sebagai panas tiap siklus magnetisasi (rugi histeresis)",
    "Tegangan output",
    "Tidak ada makna"
   ],
   "a": 1,
   "explain": "Luas loop histeresis = energi/volume yang hilang sebagai panas TIAP SIKLUS magnetisasi. Pada trafo 50 Hz beroperasi 1 tahun (≈ 1,57 miliar siklus), losses ini akumulatif. Material untuk inti trafo dipilih dengan loop 'kurus' (silicon steel grain-oriented, amorphous Metglas) → losses kecil. Material untuk magnet permanen sebaliknya: loop 'gemuk' (alnico, ferrite, NdFeB) → tetap magnet stabil. Hc kecil = soft magnetic (inti), Hc besar = hard magnetic (magnet permanen)."
  },
  {
   "type": "theory",
   "q": "Berdasarkan tabel resistivitas, bahan apa yang paling cocok untuk filamen lampu pijar (perlu titik lebur tinggi & resistivitas relatif tinggi untuk pemanasan resistif)?",
   "opts": [
    "Tembaga (Cu)",
    "Aluminium (Al)",
    "Wolfram/Tungsten (W)",
    "Karet"
   ],
   "a": 2,
   "explain": "Wolfram (W): ρ ≈ 5,60×10⁻⁸ Ω·m (resistansi cukup untuk dipanaskan ~ 200 Ω di filamen 60W), titik lebur 3.422°C (terbisa berpijar di 2.500-2.800°C tanpa meleleh). Cu/Al meleleh di <1.100°C, terlalu rendah. Karet adalah isolator. Inilah keajaiban tungsten yang membuat lampu pijar mungkin selama 100+ tahun — sampai akhirnya digantikan LED yang lebih efisien."
  },
  {
   "type": "theory",
   "q": "Jika silikon (semikonduktor) didoping dengan boron, nilai resistivitasnya akan…",
   "opts": [
    "Pindah ke kanan (lebih ke arah isolator)",
    "Pindah ke kiri (lebih konduktif, mendekati semikonduktor low-ρ)",
    "Tetap di tengah",
    "Pindah keluar diagram"
   ],
   "a": 1,
   "explain": "Doping silikon (intrinsik ρ ~ 640 Ω·m) menambahkan pembawa muatan (elektron untuk donor, hole untuk akseptor) → konduktivitas naik dramatis → resistivitas TURUN, bergeser ke arah wilayah konduktor. Si tipe-N atau tipe-P heavily doped bisa mencapai ρ ~ 10⁻⁴-10⁻² Ω·m (mendekati konduktor). Inilah keajaiban semikonduktor — sifat dapat dikontrol dengan doping presisi (1 dopant per 10⁸-10⁹ Si atoms cukup untuk perubahan signifikan)."
  },
  {
   "type": "theory",
   "q": "Berdasarkan tabel, bahan yang TIDAK cocok dipakai sebagai isolasi tegangan tinggi adalah…",
   "opts": [
    "PVC (ρ ~ 10¹⁴ Ω·m)",
    "Karet (ρ ~ 10¹³ Ω·m)",
    "Karbon/grafit (ρ ~ 3,5×10⁻⁵ Ω·m)",
    "Mika (ρ ~ 10¹⁴ Ω·m)"
   ],
   "a": 2,
   "explain": "Karbon/grafit dengan ρ ~ 10⁻⁵ Ω·m adalah KONDUKTOR (meskipun bukan logam). Sebagai isolasi tegangan akan langsung short-circuit. Bahan yang tepat untuk isolasi TT: PVC, karet, mika, kaca, porselin (semuanya ρ > 10¹² Ω·m). Karbon dipakai sebagai SIKAT motor (carbon brush) — kontak slip ring konduktif yang self-lubricating, bukan isolator."
  }
 ],
 "1.06": [
  {
   "type": "theory",
   "q": "Apa fungsi utama dioda dalam rangkaian elektronika?",
   "opts": [
    "Memperkuat sinyal",
    "Hanya melewatkan arus dalam satu arah (anode → cathode)",
    "Menyimpan muatan",
    "Menghasilkan tegangan"
   ],
   "a": 1,
   "explain": "Dioda = komponen 2 terminal (anode A, cathode K) yang berfungsi sebagai 'katup' satu arah. Forward bias (V_A > V_K + V_F): arus mengalir. Reverse bias (V_K > V_A): arus ≈ 0. V_F (forward voltage drop) ≈ 0,7 V untuk Si, 0,3 V untuk Ge, 1,2-3,5 V untuk LED. Aplikasi: rectifier (AC→DC), proteksi reverse polarity, freewheeling diode, signal limiter."
  },
  {
   "type": "theory",
   "q": "Tegangan jatuh maju (forward voltage / V_F) dioda silikon adalah sekitar…",
   "opts": [
    "0,3 V",
    "0,7 V",
    "1,2 V",
    "5 V"
   ],
   "a": 1,
   "explain": "Si: V_F ≈ 0,6-0,7 V (paling umum). Ge: V_F ≈ 0,2-0,3 V (jarang dipakai sekarang, untuk aplikasi low signal). Schottky: V_F ≈ 0,2-0,4 V (cepat switching, low loss). LED: 1,8-3,5 V tergantung warna (merah ~1,8, hijau ~2,2, biru ~3,2 V). Power diode: V_F ≈ 1-1,5 V pada arus nominal."
  },
  {
   "type": "theory",
   "q": "Yang dimaksud penyearah (rectifier) adalah…",
   "opts": [
    "Mengubah AC menjadi DC",
    "Mengubah DC menjadi AC",
    "Memperkuat tegangan",
    "Memperbaiki bentuk gelombang"
   ],
   "a": 0,
   "explain": "Rectifier (penyearah): mengubah AC → DC. Jenis: (1) Half-wave — 1 dioda, hanya separuh siklus terlewat; (2) Full-wave center-tap — 2 dioda + trafo dengan center tap; (3) Bridge rectifier — 4 dioda dalam jembatan, tidak butuh center tap. Bridge paling efisien dan banyak dipakai di adapter, charger, power supply switching."
  },
  {
   "type": "theory",
   "q": "Apa tiga terminal dasar pada transistor BJT?",
   "opts": [
    "Anode, Cathode, Gate",
    "Base, Collector, Emitter",
    "Source, Drain, Gate",
    "Input, Output, Common"
   ],
   "a": 1,
   "explain": "BJT (Bipolar Junction Transistor): BASE (B), COLLECTOR (C), EMITTER (E). Tipe NPN dan PNP. Base = terminal kontrol (arus kecil). Collector = arus besar masuk (NPN). Emitter = arus total keluar/masuk. Hubungan: I_E = I_B + I_C, I_C = β × I_B (β/hFE biasanya 50-300). Untuk MOSFET: Source (S), Drain (D), Gate (G) — kontrol via TEGANGAN bukan arus."
  },
  {
   "type": "theory",
   "q": "Pada transistor NPN dalam mode aktif, hubungan arus base (I_B) dan arus collector (I_C) adalah…",
   "opts": [
    "I_C = I_B (sama)",
    "I_C = β × I_B (β ~ 50-300, gain)",
    "I_C = I_B / β",
    "I_C = I_B²"
   ],
   "a": 1,
   "explain": "I_C = β × I_B, dimana β (atau hFE) adalah current gain DC, biasanya 50-300 tergantung tipe. Inilah dasar penguatan transistor: arus base kecil mengontrol arus collector besar. Contoh: β=100, I_B=1 mA → I_C=100 mA. Saturasi: ketika V_CE turun ke 0,2 V dan I_C tidak naik lagi walaupun I_B naik. Cut-off: I_B = 0 → I_C = 0 (kecuali leakage)."
  },
  {
   "type": "theory",
   "q": "Mode operasi transistor sebagai SAKLAR (switch) menggunakan dua region…",
   "opts": [
    "Cut-off & Saturation",
    "Active mode saja",
    "Forward bias saja",
    "Reverse bias saja"
   ],
   "a": 0,
   "explain": "Transistor sebagai SWITCH: (1) Cut-off (OFF): I_B = 0 → I_C = 0, V_CE = V_supply (open switch). (2) Saturation (ON): I_B besar (saturating) → V_CE ≈ 0,2 V, I_C maksimum (closed switch). Mode active (linear) dipakai untuk amplifier, bukan switch. Aplikasi: switching LED, relay, motor; logic gates; switching power supply."
  },
  {
   "type": "theory",
   "q": "Kapasitor dalam rangkaian DC ideal akan…",
   "opts": [
    "Mengalirkan arus terus-menerus",
    "Mengalirkan arus saat charging/discharging, tapi I=0 saat sudah charged penuh (steady state DC)",
    "Memblok semua arus",
    "Menghasilkan tegangan sendiri"
   ],
   "a": 1,
   "explain": "Kapasitor pada DC: charging dengan I = (V_supply − V_C)/R, exponen menurun. Steady state: V_C = V_supply, I = 0 (kapasitor seperti open circuit). Pada AC: kapasitor 'mengalirkan' arus reaktif (berosilasi charge/discharge). Inilah dasar filter: AC pass, DC block (kopling AC sinyal). Time constant τ = R·C menentukan kecepatan charging."
  },
  {
   "type": "theory",
   "q": "Konstanta waktu (τ — tau) RC circuit dihitung dengan…",
   "opts": [
    "τ = R + C",
    "τ = R × C",
    "τ = R/C",
    "τ = √(RC)"
   ],
   "a": 1,
   "explain": "τ = R × C. Satuan: ohm × farad = detik. Pada τ, V_C mencapai 63,2% dari V_final saat charging. Pada 5τ, V_C mencapai ~99,3% (dianggap fully charged). Pada discharge, V_C turun ke 36,8% pada τ. Aplikasi: timing circuit (555 timer), debouncing switch, audio coupling, power supply filter (besar τ = ripple kecil)."
  },
  {
   "type": "theory",
   "q": "Pada relay, kontak NO (Normally Open) artinya…",
   "opts": [
    "Selalu terbuka, tidak pernah menutup",
    "Terbuka saat coil tidak energized; menutup saat coil energized",
    "Selalu menutup",
    "Random buka-tutup"
   ],
   "a": 1,
   "explain": "NO (Normally Open): saat coil OFF, kontak TERBUKA (load tidak energized). Saat coil ON, magnet menarik armature → kontak MENUTUP. NC (Normally Closed): kebalikan — saat coil OFF, kontak tertutup. SPDT relay punya: 1 COM (common), 1 NO, 1 NC. Dipakai sesuai kebutuhan: gunakan NO untuk start (default off), NC untuk fail-safe (saat power loss, otomatis ON)."
  },
  {
   "type": "theory",
   "q": "LED (Light Emitting Diode) berbeda dari dioda biasa karena…",
   "opts": [
    "Tidak menghantarkan arus",
    "Saat forward bias, mengeluarkan cahaya (foton) hasil rekombinasi elektron-hole pada junction",
    "Hanya bekerja pada AC",
    "Tidak punya kutub"
   ],
   "a": 1,
   "explain": "LED: dioda dengan junction p-n yang dirancang agar rekombinasi e-hole memancarkan FOTON (cahaya). V_F dan warna tergantung material: GaAs (IR), AlGaInP (red, V_F ~ 1,8 V), GaP (green, ~ 2,2 V), GaN (blue, ~ 3,2 V), white LED = blue + phosphor yellow. Efisiensi: 60-200 lm/W (vs incandescent 10-15 lm/W) — alasan revolusi LED dalam pencahayaan."
  },
  {
   "type": "theory",
   "q": "Kenapa LED selalu dipasang dengan resistor seri?",
   "opts": [
    "Untuk mempercepat respon",
    "Untuk membatasi arus — tanpa resistor, LED akan menarik arus tak terbatas dan terbakar (karakteristik V-I curam)",
    "Untuk mengubah warna",
    "Untuk meningkatkan tegangan"
   ],
   "a": 1,
   "explain": "LED memiliki V-I curva curam — kenaikan kecil V_F → kenaikan besar arus. Tanpa pembatas, arus akan melebihi rating (~20 mA standard) → burnout. Resistor pembatas: R = (V_supply − V_F) / I. Contoh: V=12V, V_F=2V, I=20mA → R = (12−2)/0,02 = 500 Ω. Untuk LED bertenaga (1-100 W) digunakan driver konstan-arus (current-source IC) yang lebih efisien dari resistor pembatas."
  },
  {
   "type": "theory",
   "q": "Dioda Zener berbeda dari dioda biasa karena…",
   "opts": [
    "Hanya bekerja di forward bias",
    "Dirancang beroperasi di REVERSE BREAKDOWN region (V_Z) tanpa rusak — dipakai sebagai voltage reference/regulator",
    "Tidak bisa konduksi sama sekali",
    "Lebih cepat dari dioda biasa"
   ],
   "a": 1,
   "explain": "Dioda Zener: didesain untuk operasi REVERSE BREAKDOWN. Saat V_R > V_Z (3-200 V tergantung tipe), arus mengalir tanpa merusak dioda — V tetap di V_Z. Aplikasi: voltage reference (precision), shunt regulator (rangkaian sederhana), proteksi over-voltage. Limit: daya = V_Z × I, biasanya 0,4-50 W. Untuk regulator presisi: pakai TL431 atau LM4040."
  },
  {
   "type": "theory",
   "q": "Op-amp (Operational Amplifier) IDEAL memiliki sifat…",
   "opts": [
    "Resistansi input tak hingga, resistansi output nol, gain tak hingga, bandwidth tak hingga",
    "Resistansi input nol",
    "Gain = 1",
    "Bandwidth nol"
   ],
   "a": 0,
   "explain": "Op-amp ideal: R_in = ∞ (tidak menarik arus dari sumber), R_out = 0 (drive beban apapun tanpa drop), A = ∞ (gain tak hingga), BW = ∞ (semua frekuensi tanpa attenuation). Op-amp riil mendekati ini: R_in MΩ-GΩ, R_out << 100 Ω, A_OL ~ 10⁵-10⁶, GBP ~ MHz-GHz. Aplikasi: amplifier, comparator, integrator, differentiator, filter, buffer (voltage follower), instrumentation."
  },
  {
   "type": "theory",
   "q": "Untuk konfigurasi op-amp BUFFER (voltage follower), ciri khasnya adalah…",
   "opts": [
    "Gain tegangan = 1, output mengikuti input dengan impedansi tinggi-input dan rendah-output (isolasi impedansi)",
    "Gain tegangan tak hingga",
    "Gain tegangan = 0",
    "Membalik fase sinyal"
   ],
   "a": 0,
   "explain": "Voltage follower: V_out = V_in (gain = 1). Konfigurasi: V+ ke input, V- ke output (full feedback). Tujuan utama BUKAN amplifikasi melainkan ISOLASI IMPEDANSI: R_in tinggi (tidak membebani sumber sensor lemah), R_out rendah (drive beban). Sangat berguna untuk koneksikan sensor mΩ-Ω ke ADC tanpa loading effect."
  },
  {
   "type": "theory",
   "q": "Komponen yang dipakai untuk menyimpan energi dalam medan MAGNET adalah…",
   "opts": [
    "Resistor",
    "Kapasitor",
    "Induktor (kumparan)",
    "Transistor"
   ],
   "a": 2,
   "explain": "Induktor (L, satuan Henry, H): menyimpan energi dalam medan magnet, W = ½LI². Lawan kapasitor yang menyimpan dalam medan listrik (W = ½CV²). Sifat: pada DC steady state, induktor seperti kawat (impedansi 0). Pada AC, X_L = ωL. Dipakai: filter, transformator, motor, choke (block AC pass DC), tuning circuit, energy storage di buck/boost converter."
  },
  {
   "type": "theory",
   "q": "MOSFET berbeda dari BJT dalam hal kontrol — MOSFET dikontrol oleh…",
   "opts": [
    "ARUS Base seperti BJT",
    "TEGANGAN Gate (input impedance sangat tinggi, hampir tidak ada arus gate steady-state)",
    "Arus Source",
    "Suhu"
   ],
   "a": 1,
   "explain": "MOSFET: kontrol via tegangan V_GS antara Gate dan Source (oxide isolasi → tidak ada arus DC ke gate steady-state, tapi ada capacitive charging during switching). BJT: kontrol via I_B. Keuntungan MOSFET: drive lebih efisien (no continuous I_B), ON-resistance rendah (mΩ untuk power MOSFET), switching cepat. BJT masih dipakai untuk amplifier audio (linearity), low cost. Power switching modern dominan MOSFET dan IGBT."
  },
  {
   "type": "theory",
   "q": "Dioda yang dipakai untuk PROTEKSI dari reverse polarity (saat baterai terbalik) dipasang dalam konfigurasi…",
   "opts": [
    "Seri dengan beban (forward bias saat polaritas benar, reverse bias = blocking saat terbalik)",
    "Paralel dengan beban",
    "Tidak diperlukan",
    "Setelah beban"
   ],
   "a": 0,
   "explain": "Reverse polarity protection: dioda SERI di jalur positif. Polaritas benar: dioda forward bias, drop V_F ~0,7 V (atau pakai Schottky drop ~0,3 V). Polaritas terbalik: reverse bias, blocking → tidak ada arus → beban aman. Drop V_F = energi loss. Untuk aplikasi sensitive: pakai P-MOSFET di jalur positif (drop hanya I × R_DSon, mΩ) dengan gate ke ground via resistor."
  },
  {
   "type": "theory",
   "q": "Pernyataan yang BENAR tentang IC (Integrated Circuit)…",
   "opts": [
    "IC adalah satu transistor besar",
    "IC adalah jutaan-miliaran transistor + komponen lain dipadatkan dalam chip silicon kecil",
    "IC tidak memiliki transistor",
    "IC hanya mengandung resistor"
   ],
   "a": 1,
   "explain": "IC (Integrated Circuit): banyak komponen (transistor, resistor, kapasitor, dioda) dipadatkan secara terintegrasi dalam wafer Si dengan proses fotolitografi. Skala: SSI <100 transistor, MSI 100-1000, LSI 1000-10000, VLSI 10000-1000000, ULSI > 1 juta. Modern smartphone CPU: ~ 15-20 miliar transistor (2023, 4-5 nm process). IC analog (op-amp, regulator) atau digital (mikroprosesor, memori)."
  },
  {
   "type": "theory",
   "q": "LED merah V_F = 2V, I_LED = 20 mA, sumber tegangan 12V. Berapa resistor pembatas yang dibutuhkan?",
   "opts": [
    "50 Ω",
    "100 Ω",
    "500 Ω",
    "1.000 Ω"
   ],
   "a": 2,
   "explain": "R = (V_supply − V_F) / I_LED"
  },
  {
   "type": "theory",
   "q": "Transistor dengan β = 100 dan I_B = 0,5 mA. Berapa I_C?",
   "opts": [
    "5 mA",
    "50 mA",
    "100 mA",
    "500 mA"
   ],
   "a": 1,
   "explain": "I_C = β × I_B = 100 × 0,5 mA = 50 mA."
  },
  {
   "type": "theory",
   "q": "Rangkaian RC: R = 10 kΩ, C = 100 μF. Berapa konstanta waktu τ?",
   "opts": [
    "1 ms",
    "100 ms",
    "1 detik",
    "10 detik"
   ],
   "a": 2,
   "explain": "τ = R × C = 10.000 × 100×10⁻⁶ = 1 detik."
  },
  {
   "type": "theory",
   "q": "Kapasitor 1.000 μF di-charge ke 12 V. Berapa energi yang tersimpan?",
   "opts": [
    "0,012 J",
    "0,072 J",
    "0,144 J",
    "12 J"
   ],
   "a": 1,
   "explain": "= 0,5 × (1.000×10⁻⁶) × 12²"
  },
  {
   "type": "theory",
   "q": "Bridge rectifier dengan V_input AC RMS = 220 V. Berapa V_output DC peak (sebelum filter, asumsi V_F dioda diabaikan)?",
   "opts": [
    "110 V",
    "220 V",
    "311 V",
    "440 V"
   ],
   "a": 2,
   "explain": "Output bridge tanpa filter = |V_input|, dengan puncak = V_peak = V_RMS × √2 = 220 × 1,414 ≈ 311 V."
  },
  {
   "type": "theory",
   "q": "Tegangan ripple pada power supply: V_p-p = 1V, V_DC = 12V. Berapa ripple factor (%)?",
   "opts": [
    "0,8%",
    "8,3%",
    "12%",
    "100%"
   ],
   "a": 1,
   "explain": "Ripple factor = V_ripple / V_DC × 100%"
  },
  {
   "type": "theory",
   "q": "Op-amp non-inverting amplifier dengan R_f = 90 kΩ dan R_i = 10 kΩ. Berapa gain tegangan?",
   "opts": [
    "9",
    "10",
    "90",
    "100"
   ],
   "a": 1,
   "explain": "Gain non-inverting: A = 1 + R_f/R_i = 1 + 90/10 = 10."
  },
  {
   "type": "theory",
   "q": "Dua kapasitor 10 μF dipasang SERI. Berapa kapasitansi totalnya?",
   "opts": [
    "5 μF",
    "10 μF",
    "20 μF",
    "100 μF"
   ],
   "a": 0,
   "explain": "Kapasitor SERI (kebalikan dari resistor):"
  },
  {
   "type": "theory",
   "q": "Coil relay 24 VDC dengan resistansi 240 Ω. Berapa arus yang ditarik saat energized?",
   "opts": [
    "10 mA",
    "100 mA",
    "1 A",
    "10 A"
   ],
   "a": 1,
   "explain": "I = V/R = 24/240 = 0,1 A = 100 mA."
  },
  {
   "type": "theory",
   "q": "Dioda Zener V_Z = 5,1 V, P_max = 0,5 W. Berapa arus maksimum yang aman?",
   "opts": [
    "10 mA",
    "50 mA",
    "98 mA",
    "250 mA"
   ],
   "a": 2,
   "explain": "I_max = P_max / V_Z = 0,5 / 5,1 ≈ 0,098 A = 98 mA."
  },
  {
   "type": "theory",
   "q": "Pada panel PLC industri, output relay (24VDC) untuk solenoid valve sering gagal — kontak terbakar setelah beberapa bulan operasi. Solusi engineering yang tepat?",
   "opts": [
    "Ganti relay terus-menerus",
    "Pasang dioda flyback paralel solenoid + RC snubber paralel kontak — disipasi spike inductive saat coil de-energize",
    "Naikkan tegangan supply",
    "Pakai relay yang lebih kecil"
   ],
   "a": 1,
   "explain": "Solenoid (induktif) saat OFF menghasilkan back-EMF tinggi → arc di kontak → korosi/burnout. Solusi STANDAR: (1) Dioda flyback paralel coil (untuk DC) — energi bercirculation, (2) RC snubber (R + C series) paralel kontak (untuk AC dan DC) — limit dV/dt, (3) MOV paralel coil untuk surge AC. Kombinasi 1+2 melipatgandakan umur kontak relay 10-100×."
  },
  {
   "type": "theory",
   "q": "Untuk dimming lampu LED 100W di gedung, manakah pendekatan yang TIDAK COCOK?",
   "opts": [
    "Pakai LED driver dengan kontrol PWM atau analog 0-10V",
    "Pakai LED driver yang dimmable (mendukung TRIAC, DALI, atau 0-10V protocol)",
    "Pasang dimmer rotary biasa (yang dirancang untuk lampu pijar saja) ke LED non-dimmable",
    "Pakai DALI (Digital Addressable Lighting Interface) untuk kontrol presisi & individual"
   ],
   "a": 2,
   "explain": "Dimmer pijar konvensional (TRIAC phase-cut) dipasang ke LED NON-DIMMABLE = flickering, buzzing, kerusakan driver. LED butuh: (1) LED dimmable + dimmer compatible, ATAU (2) Driver dengan protokol khusus (0-10V analog, DALI digital). DALI adalah standar IEC 62386 untuk smart lighting — bisa kontrol per-fixture, scenes, scheduling. Modern building management pakai DALI atau wireless (Zigbee, BLE)."
  },
  {
   "type": "theory",
   "q": "Suatu sistem proteksi katodik (cathodic protection) pada pipa gas memerlukan power supply DC 30V/100A yang sangat stabil. Topology mana yang tepat?",
   "opts": [
    "Linear regulator dengan trafo 50 Hz",
    "Switching mode power supply (SMPS) dengan PFC dan regulasi presisi — efisiensi 90%+ vs linear ~50%",
    "Half-wave rectifier sederhana",
    "Battery bank langsung"
   ],
   "a": 1,
   "explain": "Untuk daya besar (3 kW di sini), linear regulator boros (efisiensi 50-60%) — perlu heatsink masif, AC trafo besar/berat, biaya tinggi. SMPS: efisiensi 90-95%, ukuran ringkas, regulasi presisi (PID feedback), built-in proteksi (OCP/OVP/OTP). Untuk cathodic protection wajib stabilitas tegangan kritis — fluktuasi merusak kontrol corrosion. PFC (Power Factor Correction) wajib untuk daya >75 W per IEC 61000-3-2."
  },
  {
   "type": "theory",
   "q": "Pada simbol dioda, arah panah segitiga menunjukkan…",
   "opts": [
    "Arah arus konvensional saat forward bias (anode → cathode)",
    "Arah elektron",
    "Arah arus reverse",
    "Tidak punya makna"
   ],
   "a": 0,
   "explain": "Panah segitiga simbol dioda menunjukkan arah arus KONVENSIONAL saat forward bias: dari ANODE (+) → CATHODE (−). Garis vertikal di ujung panah = pita 'pembatas'/cathode. Aliran elektron sebenarnya berlawanan (dari cathode ke anode). Konvensi ini dipakai universally pada skematik elektronika."
  },
  {
   "type": "theory",
   "q": "Pada karakteristik V-I dioda, apa yang terjadi saat tegangan reverse (V < 0) melampaui V_BR?",
   "opts": [
    "Tidak ada arus mengalir",
    "Breakdown — arus reverse besar mendadak; pada dioda biasa = rusak permanen; pada dioda Zener = operasi normal",
    "Tegangan menjadi positif",
    "Dioda menjadi konduktor sempurna"
   ],
   "a": 1,
   "explain": "V_BR (Breakdown Voltage): saat V_reverse melampaui V_BR (50-1000V untuk dioda standar), arus reverse besar mendadak. Pada dioda biasa: dissipasi P = V × I tinggi → kerusakan permanen (junction melt). Pada dioda Zener: didesain TAHAN breakdown — V tetap di V_Z, dipakai sebagai voltage reference. Penting: rating PIV (Peak Inverse Voltage) wajib dipilih > V_max yang diharapkan, biasanya 2× margin."
  },
  {
   "type": "theory",
   "q": "Pada simbol transistor BJT NPN, arah panah pada kaki Emitter menunjukkan…",
   "opts": [
    "Arah arus konvensional (KELUAR dari emitter di NPN)",
    "Arah elektron",
    "Arah base current",
    "Tidak ada arah"
   ],
   "a": 0,
   "explain": "NPN: panah emitter MENGARAH KELUAR (sesuai arah arus konvensional yang keluar dari emitter). PNP: panah mengarah MASUK. Cara ingat: NPN = 'Not Pointing iN', PNP = 'Pointing iN Permanently'. Pada NPN, tegangan harus: V_C > V_B > V_E (semua > 0). Mode aktif: V_BE = 0,7V (forward), V_BC < 0 (reverse)."
  },
  {
   "type": "theory",
   "q": "Pada penyearah setengah gelombang (half-wave), tegangan output hanya muncul saat…",
   "opts": [
    "Setiap saat",
    "Setengah siklus positif AC saja (dioda forward bias)",
    "Setengah siklus negatif",
    "Tidak ada output"
   ],
   "a": 1,
   "explain": "Half-wave rectifier: 1 dioda hanya melewatkan polaritas POSITIF AC (forward bias). Polaritas NEGATIF: dioda reverse bias → blocking → output = 0. Hasil: pulsa DC dengan setengah siklus 'kosong'. Frekuensi ripple = f_input (50 Hz). Efisiensi rendah (transfer hanya 50% gelombang). Hampir tidak dipakai modern — digantikan bridge rectifier yang full-wave."
  },
  {
   "type": "theory",
   "q": "Pada bridge rectifier (full-wave) dengan masukan jala-jala 50 Hz, frekuensi ripple outputnya adalah…",
   "opts": [
    "Sama dengan f_input (50 Hz)",
    "2× f_input (100 Hz untuk input 50 Hz)",
    "Setengah f_input (25 Hz)",
    "Tidak ada ripple"
   ],
   "a": 1,
   "explain": "Full-wave rectifier: kedua polaritas AC dilewatkan dengan re-orientasi → 2 'humps' per siklus AC. Frekuensi ripple = 2 × f_input = 100 Hz untuk input 50 Hz. Keuntungan vs half-wave: (1) Ripple frekuensi 2× → filter capacitor lebih kecil, (2) Efisiensi power transfer lebih tinggi, (3) DC output lebih halus. Inilah default modern power supply."
  },
  {
   "type": "theory",
   "q": "Pada kurva charging kapasitor, pada t = τ (1 time constant), V_C mencapai…",
   "opts": [
    "100% V_supply",
    "63,2% V_supply",
    "36,8% V_supply",
    "50% V_supply"
   ],
   "a": 1,
   "explain": "V_C(τ) = V_supply × (1 − e⁻¹) = V_supply × 0,632 = 63,2% V_supply."
  },
  {
   "type": "theory",
   "q": "Pada konstruksi sebuah relay elektromekanis, prinsip kerjanya adalah…",
   "opts": [
    "Coil energized → magnet menarik armature → kontak NO menutup, NC terbuka",
    "Tidak ada interaksi mekanis",
    "Kontak selalu terbuka",
    "Coil hanya untuk dekorasi"
   ],
   "a": 0,
   "explain": "Operasi relay: (1) Sinyal kontrol → coil → arus mengalir → medan magnet di inti besi. (2) Magnet menarik armature (lengan logam yang tersambung pegas). (3) Armature bergerak → kontak NO menutup (tadinya terbuka), NC terbuka (tadinya tertutup). (4) Saat coil de-energize → pegas mengembalikan armature → posisi default. Reaksi cepat (5-15 ms typical), umur kontak 10⁵-10⁷ cycles."
  },
  {
   "type": "theory",
   "q": "Di antara bentuk simbol komponen berikut, manakah yang merupakan simbol INDUKTOR (kumparan)?",
   "opts": [
    "Zigzag (resistor)",
    "Dua garis paralel pendek (kapasitor)",
    "Beberapa setengah lingkaran berurutan (induktor)",
    "Segitiga panah (dioda)"
   ],
   "a": 2,
   "explain": "Simbol komponen pasif:"
  },
  {
   "type": "theory",
   "q": "Pada simbol op-amp, input '+' (V+) dan '−' (V−) berbeda dalam hal…",
   "opts": [
    "V+ menerima sinyal positif saja, V− negatif saja",
    "V+ adalah input non-inverting (output sefase), V− adalah input inverting (output 180° terbalik)",
    "V+ membutuhkan tegangan lebih tinggi",
    "Tidak ada perbedaan"
   ],
   "a": 1,
   "explain": "Op-amp dasar: V_out = A × (V+ − V−)."
  },
  {
   "type": "theory",
   "q": "Pada kurva karakteristik V-I sebuah dioda, daerah tempat dioda 'mati' (resistansi tinggi, hampir tidak ada arus) adalah saat…",
   "opts": [
    "V > 0,7V (forward)",
    "V_BR < V < 0,7V (reverse bias kecil sampai forward < V_F)",
    "V > 5V",
    "Selalu konduksi"
   ],
   "a": 1,
   "explain": "Dioda 'OFF' (high resistance, I ~ μA leakage): saat V_anode < V_cathode + V_F (~ 0,7V Si). Jadi:"
  }
 ],
 "1.07": [
  {
   "type": "theory",
   "q": "Apa kepanjangan K3 dalam konteks pekerjaan listrik?",
   "opts": [
    "Keselamatan dan Kesehatan Kerja",
    "Konstruksi, Komunikasi, Komersial",
    "Kabel, Konduktor, Konektor",
    "Kontrol, Komando, Koordinasi"
   ],
   "a": 0,
   "explain": "K3 = Keselamatan dan Kesehatan Kerja. Diatur oleh UU No. 1 Tahun 1970 tentang Keselamatan Kerja. Untuk listrik secara khusus diatur Permenaker No. 12 Tahun 2015 tentang K3 Listrik di Tempat Kerja."
  },
  {
   "type": "theory",
   "q": "Berapa arus listrik AC 50 Hz minimum yang dapat menyebabkan FIBRILASI VENTRIKEL pada manusia (kontak pendek)?",
   "opts": [
    "0,5 mA",
    "50-100 mA",
    "1.000 mA (1 A)",
    "10.000 mA (10 A)"
   ],
   "a": 1,
   "explain": "Threshold fibrilasi ventrikel pada AC 50/60 Hz: ~50-100 mA. Threshold persepsi: 0,5-1 mA. Let-go limit: ~10-15 mA. Threshold pernapasan terganggu: 30 mA. Inilah dasar setting ELCB rumah tangga di 30 mA — di bawah ambang fibrilasi sehingga manusia masih bisa selamat."
  },
  {
   "type": "theory",
   "q": "Apa fungsi utama ELCB / RCBO / RCD pada instalasi listrik rumah?",
   "opts": [
    "Memutus arus saat ada beban berlebih",
    "Mendeteksi arus bocor ke ground (sentuhan tubuh, isolasi rusak) dan memutus rangkaian dalam <30 ms",
    "Menstabilkan tegangan",
    "Memperbaiki faktor daya"
   ],
   "a": 1,
   "explain": "ELCB / RCD / RCBO mendeteksi DIFFERENCE arus antara fasa dan netral. Jika selisih > 30 mA → trip dalam <30 ms. PUIL 2020 mensyaratkan ELCB untuk titik-titik risiko basah (kamar mandi, dapur, outdoor)."
  },
  {
   "type": "theory",
   "q": "Pada kontak listrik, jalur arus YANG PALING BERBAHAYA bagi manusia adalah…",
   "opts": [
    "Tangan ke tangan (left-right) atau tangan ke kaki — melewati jantung",
    "Tangan ke tangan kanan",
    "Kaki ke kaki",
    "Tidak ada perbedaan jalur"
   ],
   "a": 0,
   "explain": "Jalur paling berbahaya: arus melalui JANTUNG. Faktor jantung: tangan-tangan = 0,4; tangan kiri-kaki = 1,0; tangan kanan-kaki = 0,8. Tips: (1) bekerja dengan tangan kanan jika memungkinkan, (2) jangan bawa kedua tangan ke peralatan listrik, (3) pakai sepatu insulasi."
  },
  {
   "type": "theory",
   "q": "APD WAJIB untuk pekerjaan listrik tegangan rendah meliputi…",
   "opts": [
    "Helm safety, sarung tangan biasa, sepatu olahraga",
    "Helm safety class E, face shield, sarung tangan isolasi (rated voltage), pakaian FR, sepatu safety EH",
    "Hanya helm",
    "Tidak perlu APD untuk LV"
   ],
   "a": 1,
   "explain": "APD listrik per NFPA 70E / Permenaker 12/2015: HELM CLASS E (rated 20 kV), FACE SHIELD + safety glass, SARUNG TANGAN ISOLASI sesuai class voltage, PAKAIAN FR (Flame Resistant) ATPV-rated, SEPATU SAFETY EH (Electrical Hazard rated)."
  },
  {
   "type": "theory",
   "q": "Apa kepanjangan dan tujuan LOTO?",
   "opts": [
    "Lockout/Tagout — mengisolasi sumber energi berbahaya selama maintenance/servis",
    "Long-Term Operations",
    "Light On/Tag Out",
    "Lock Onto Top Outside"
   ],
   "a": 0,
   "explain": "LOTO = Lockout-Tagout (OSHA 29 CFR 1910.147). Prosedur: notifikasi, shutdown, isolasi sumber, pasang lock + tag, verifikasi zero energy, mulai kerja. SETIAP pekerja pasang LOCK SENDIRI (multiple lock principle)."
  },
  {
   "type": "theory",
   "q": "Yang dimaksud 'arc flash' adalah…",
   "opts": [
    "Lampu LED yang berkelap-kelip",
    "Pelepasan energi mendadak (arc) saat short circuit/ground fault — plasma 19.000°C, gelombang tekanan, sangat fatal",
    "Pencahayaan emergency",
    "Suara dari motor"
   ],
   "a": 1,
   "explain": "Arc flash: ledakan plasma listrik saat short di tegangan tinggi. Suhu busur 19.000°C (lebih panas dari permukaan matahari). NFPA 70E mensyaratkan label arc flash di tiap panel switching."
  },
  {
   "type": "theory",
   "q": "Kabel grounding (PE) di Indonesia menggunakan warna isolasi…",
   "opts": [
    "Merah",
    "Hijau-Kuning (loreng)",
    "Biru",
    "Hitam"
   ],
   "a": 1,
   "explain": "PUIL 2020 / IEC 60446: FASA hitam/coklat/abu-abu, NETRAL biru muda, GROUNDING (PE) HIJAU-KUNING LORENG. Warna ini WAJIB untuk identifikasi visual cepat."
  },
  {
   "type": "theory",
   "q": "Resistansi pentanahan pada instalasi rumah pelanggan PLN sesuai standar adalah…",
   "opts": [
    "≤ 5 Ω",
    "≤ 50 Ω",
    "≤ 500 Ω",
    "> 1.000 Ω"
   ],
   "a": 0,
   "explain": "Standar PLN/PUIL 2020: R_grounding ≤ 5 Ω untuk pelanggan, ≤ 1 Ω untuk gardu, ≤ 0,5 Ω untuk GI. R rendah → V_sentuh saat fault tetap aman."
  },
  {
   "type": "theory",
   "q": "Mengapa AIR sangat berbahaya saat bekerja dengan listrik?",
   "opts": [
    "Air adalah isolator sempurna",
    "Air mengandung mineral menjadi konduktor — menurunkan resistansi tubuh, menyediakan jalur arus",
    "Air membuat kabel berkarat",
    "Air tidak berbahaya"
   ],
   "a": 1,
   "explain": "Air tap mengandung mineral → konduktif. Saat tubuh basah: R_kulit (1-100 kΩ) turun ke 1-5 kΩ → arus naik >10×. PUIL ada peraturan zona basah: ELCB wajib, voltase rendah dekat shower."
  },
  {
   "type": "theory",
   "q": "Klasifikasi LOW VOLTAGE menurut IEC adalah…",
   "opts": [
    "< 50 V AC",
    "50 V - 1.000 V AC",
    "1 - 35 kV AC",
    "> 35 kV AC"
   ],
   "a": 1,
   "explain": "Klasifikasi: ELV < 50 V AC; LV 50-1000 V AC; MV 1-35 kV (TM PLN 20 kV); HV 35-230 kV (TT 70/150 kV); EHV > 230 kV (500 kV)."
  },
  {
   "type": "theory",
   "q": "Menurut ASTM F496 dan IEC 60903, bagaimana jadwal pemeriksaan dan pengujian sarung tangan isolasi listrik?",
   "opts": [
    "Pemeriksaan visual dan uji tiup setiap hari sebelum dipakai, ditambah uji dielektrik laboratorium setiap 6 bulan",
    "Cukup uji dielektrik laboratorium setiap 6 bulan tanpa pemeriksaan harian",
    "Cukup pemeriksaan visual harian tanpa uji laboratorium",
    "Cukup sekali saat sarung tangan dibeli"
   ],
   "a": 0,
   "explain": "Standar mensyaratkan dua lapis pemeriksaan. Sebelum tiap pemakaian, sarung tangan diperiksa visual dan diuji tiup untuk menemukan lubang kecil. Setiap 6 bulan, sarung tangan diuji dielektrik di laboratorium. Sarung tangan yang gagal salah satu pengujian harus dimusnahkan, bukan diperbaiki.",
   "hint": "Ada dua tingkat pemeriksaan: yang bisa dilakukan sendiri tiap hari, dan yang perlu laboratorium."
  },
  {
   "type": "theory",
   "q": "Pada PLN, P2TL adalah singkatan dari…",
   "opts": [
    "Penertiban Pemakaian Tenaga Listrik",
    "Pengukuran Pemakaian Tegangan Listrik",
    "Pengaman Pemutusan Tenaga Listrik",
    "Penyaluran Pelayanan Tenaga Listrik"
   ],
   "a": 0,
   "explain": "P2TL = Penertiban Pemakaian Tenaga Listrik. Kegiatan PLN untuk mendeteksi dan menertibkan pemakaian listrik tidak sah. Berbahaya: risiko sengatan listrik, kebakaran, sanksi pidana."
  },
  {
   "type": "theory",
   "q": "Mengapa pada perbaikan peralatan listrik harus selalu MEMVERIFIKASI 'zero energy' SEBELUM mulai bekerja?",
   "opts": [
    "Untuk dokumentasi saja",
    "Karena breaker bisa GAGAL TRIP atau ada tegangan dari sumber lain (UPS, generator backup)",
    "Tidak perlu dilakukan",
    "Hanya formalitas"
   ],
   "a": 1,
   "explain": "Aturan KARDINAL K3 listrik: 'TEST BEFORE TOUCH'. Three-point test: (1) Test detector di sumber known live, (2) Test di titik kerja = dead, (3) Test ulang sumber known live."
  },
  {
   "type": "theory",
   "q": "Pada relay/panel/peralatan dengan banyak pekerja, prinsip MULTIPLE LOCK pada LOTO berarti…",
   "opts": [
    "Cukup satu lock untuk semua pekerja",
    "SETIAP pekerja yang terlibat memasang LOCK SENDIRI dengan ID jelas",
    "Lock dipasang oleh supervisor saja",
    "Tidak perlu lock"
   ],
   "a": 1,
   "explain": "Multiple Lock Principle: SETIAP individu pasang lock sendiri di hasp. Pekerja A selesai → lepas lock A. Tapi sistem tidak bisa di-energize karena lock B, C, D masih ada. NEVER lepas lock orang lain."
  },
  {
   "type": "theory",
   "q": "Apa yang harus dilakukan PERTAMA saat menemukan rekan kerja TERSENGAT LISTRIK dan masih kontak dengan sumber?",
   "opts": [
    "Langsung menarik tubuhnya dengan tangan",
    "PUTUSKAN ARUS LISTRIK terlebih dahulu, atau gunakan benda non-konduktor untuk memisahkan korban",
    "Siram dengan air",
    "Diamkan saja"
   ],
   "a": 1,
   "explain": "Aturan PERTAMA pertolongan listrik: 'JANGAN JADI KORBAN BERIKUTNYA'. (1) Matikan sumber. (2) Jika tidak bisa: pakai benda kering non-konduktif (kayu, plastik). (3) Cek napas, nadi. (4) CPR + ambulans."
  },
  {
   "type": "theory",
   "q": "Pernyataan yang BENAR tentang generator backup / UPS dalam konteks K3 listrik…",
   "opts": [
    "Tidak perlu dipertimbangkan saat shutdown",
    "WAJIB diisolasi juga saat LOTO — saat PLN OFF, generator/UPS bisa otomatis START dan menyuplai sistem",
    "Selalu otomatis terputus",
    "Tidak berbahaya"
   ],
   "a": 1,
   "explain": "BACK-FEED hazard: ATS bisa memicu genset menyala. WAJIB: LOTO juga sumber backup, ATS lock-out, disconnect battery UPS, zero energy verification multi-source."
  },
  {
   "type": "theory",
   "q": "Pada pekerjaan di ketinggian dekat saluran udara, JARAK MINIMUM dari konduktor 20 kV (TM) untuk pekerjaan tanpa APD khusus adalah…",
   "opts": [
    "Boleh kontak langsung",
    "< 0,5 m",
    "1,5 - 3 m (sesuai standar PLN)",
    "Tidak ada batasan"
   ],
   "a": 2,
   "explain": "Jarak aman dari 20 kV: minimum 1,5-3 m. Untuk SUTT 150 kV: 2 m qualified. Untuk 500 kV: 3,4 m. Bekerja closer butuh live line techniques dengan stick fiberglass."
  },
  {
   "type": "theory",
   "q": "Tanda peringatan dengan latar KUNING dan simbol kilat (⚡) menunjukkan…",
   "opts": [
    "Tempat istirahat",
    "PERINGATAN — Bahaya tegangan/sengatan listrik",
    "Lokasi tempat sampah",
    "Pintu darurat"
   ],
   "a": 1,
   "explain": "Standar ISO 7010: KUNING dengan ⚡ = WARNING bahaya listrik. MERAH = LARANGAN. BIRU = MANDATORY (wajib pakai APD). HIJAU = INFORMASI safety (P3K, exit)."
  },
  {
   "type": "theory",
   "q": "Yang BUKAN bahaya utama dari listrik bagi manusia adalah…",
   "opts": [
    "Sengatan listrik (electric shock)",
    "Luka bakar listrik & arc flash",
    "Jatuh akibat reaksi tubuh",
    "Radiasi nuklir"
   ],
   "a": 3,
   "explain": "Bahaya listrik: ELECTRIC SHOCK, ELECTRICAL BURN, ARC FLASH (plasma 19.000°C), ARC BLAST (gelombang tekanan), JATUH karena reaksi muscular tibatiba. Radiasi nuklir bukan bahaya kelistrikan biasa."
  },
  {
   "type": "theory",
   "q": "Resistansi tubuh manusia kondisi normal 1.000 Ω. Berapa arus saat tersengat 220 V?",
   "opts": [
    "22 mA",
    "220 mA",
    "2,2 A",
    "22 A"
   ],
   "a": 1,
   "explain": "I = V/R = 220/1.000 = 220 mA. Jauh di atas threshold fibrilasi (50-100 mA) = FATAL. R kulit kering 10-100 kΩ; basah 1 kΩ; internal 200-500 Ω."
  },
  {
   "type": "theory",
   "q": "Saat fault dengan I_fault = 100 A dan R_grounding = 10 Ω, berapa V_sentuh?",
   "opts": [
    "10 V",
    "100 V",
    "1.000 V",
    "10.000 V"
   ],
   "a": 2,
   "explain": "V_sentuh = I_fault × R_grounding = 100 × 10 = 1.000 V (BAHAYA fatal). Standar IEEE 80: V_sentuh aman 50-200 V untuk durasi 0,5 detik. Solusi: R_ground rendah."
  },
  {
   "type": "theory",
   "q": "ELCB 30 mA. Standar IEC 61008 maksimum trip time pada I_n adalah…",
   "opts": [
    "1 detik",
    "0,3 detik (300 ms)",
    "30 detik",
    "5 menit"
   ],
   "a": 1,
   "explain": "Standar IEC 61008-1: pada I_n (30 mA): trip ≤ 300 ms; pada 5×I_n (150 mA): trip ≤ 40 ms. Kombinasi arus + waktu di bawah threshold fibrilasi."
  },
  {
   "type": "theory",
   "q": "Kabel ekstensi 100 m kabel 1,5 mm² (R ≈ 12 mΩ/m) untuk 2.000 W. Apakah aman?",
   "opts": [
    "Drop 22 V (~10%) — TIDAK AMAN, kabel panas",
    "Drop 0,2 V — sangat aman",
    "Drop 1.000 V",
    "Tidak ada drop"
   ],
   "a": 0,
   "explain": "I = 2000/220 = 9,1 A. R = 12 × 100 = 1,2 Ω (loop 2,4 Ω). Drop = 9,1 × 2,4 ≈ 22 V (10%, di atas batas PUIL 5%). P_loss = I²R ≈ 200 W → kabel panas, fire risk."
  },
  {
   "type": "theory",
   "q": "Pada TM 20 kV, sarung tangan kelas 2 R_isolasi 1.000 MΩ. Berapa arus bocor maksimum?",
   "opts": [
    "20 μA",
    "200 μA",
    "2 mA",
    "20 mA"
   ],
   "a": 0,
   "explain": "I_bocor = V/R = 20.000 / 10⁹ = 20 μA. Jauh di bawah threshold persepsi (500 μA) → AMAN. Kelas 2 max use 17 kV (test 20 kV)."
  },
  {
   "type": "theory",
   "q": "Panel I_fault prospective 10 kA. MCB breaking capacity 6 kA. Apa terjadi saat short?",
   "opts": [
    "MCB akan memutus dengan aman",
    "MCB BISA RUSAK / MELEDAK karena 6 kA < 10 kA. Wajib breaking capacity > prospective fault",
    "Tidak ada masalah",
    "MCB akan mengubah tegangan"
   ],
   "a": 1,
   "explain": "Icu (breaking capacity) harus ≥ I_fault prospective. Jika tidak: contact welds, terbakar, EXPLODE. Standar IEC 60898-1 / 60947-2."
  },
  {
   "type": "theory",
   "q": "Jika R_grounding terukur 50 Ω (seharusnya ≤ 5 Ω) dan I_fault 20 A, apa risikonya?",
   "opts": [
    "Tidak ada risiko",
    "V_sentuh = 1.000 V (fatal); proteksi tidak trip karena Z_loop fault tinggi → I_fault terlalu kecil",
    "Listrik mengalir balik",
    "Hanya estetis"
   ],
   "a": 1,
   "explain": "V_sentuh = 20 × 50 = 1.000 V (fatal!). Selain itu Z_loop tinggi → I_fault rendah → MCB tidak trip atau lambat. Solusi: improve grounding + ELCB."
  },
  {
   "type": "theory",
   "q": "Energi tersimpan di SUTT 150 kV per km per fasa (C ~ 10 nF/km, V_phase ≈ 86,6 kV)?",
   "opts": [
    "~ 0,038 J/km",
    "~ 38 J/km",
    "~ 38.000 J/km",
    "~ 0 J"
   ],
   "a": 1,
   "explain": "W = ½ C V² = 0,5 × 10×10⁻⁹ × (86.600)² ≈ 37,5 J/km. Saat de-energize, energi ini bisa men-shock pekerja. WAJIB pasang grounding kerja + short circuit."
  },
  {
   "type": "theory",
   "q": "Panel 380V 3-fasa dengan kapasitansi parasit ke ground 1 μF. Berapa arus leakage?",
   "opts": [
    "~ 70 mA (perlu ELCB Type S atau Type B)",
    "~ 7 A",
    "~ 0",
    "~ 1 mA"
   ],
   "a": 0,
   "explain": "I = V × ω × C = 220 × 314 × 10⁻⁶ ≈ 69 mA. Di atas 30 mA → false trip ELCB standard. Solusi: ELCB tipe S (selective) atau tipe B untuk peralatan VFD/UPS."
  },
  {
   "type": "theory",
   "q": "Incident energy arc flash pada panel 380V/25kA/100ms typical sekitar…",
   "opts": [
    "< 1 cal/cm² (PPE Cat 0)",
    "~ 8-15 cal/cm² (PPE Cat 3)",
    "~ 50 cal/cm² (Cat 4 max)",
    "> 100 cal/cm²"
   ],
   "a": 1,
   "explain": "Per IEEE 1584: ~ 8-15 cal/cm². NFPA 70E Cat: 1=4, 2=8, 3=25, 4=40 cal/cm². > 40 cal/cm² = JANGAN BEKERJA, design out atau remote operation."
  },
  {
   "type": "theory",
   "q": "Menurut IEC 60479 tentang efek arus listrik pada tubuh manusia, mulai dari arus berapa terjadi 'fibrilasi ventrikel'?",
   "opts": [
    "0,5 mA",
    "5 mA",
    "50 mA",
    "1.000 mA"
   ],
   "a": 2,
   "explain": "Threshold fibrilasi 50-100 mA pada AC 50/60 Hz. Pada arus ini jantung kehilangan koordinasi pumping → kematian dalam menit. ELCB 30 mA dipilih JUST BELOW threshold ini."
  },
  {
   "type": "theory",
   "q": "Sarung tangan apa yang WAJIB untuk pekerjaan elektrikal?",
   "opts": [
    "Sarung tangan kain biasa",
    "Sarung tangan isolasi listrik (kelas tegangan sesuai)",
    "Sarung tangan karet biasa",
    "Tidak perlu"
   ],
   "a": 1,
   "explain": "Sarung tangan ISOLASI LISTRIK (ASTM D120/IEC 60903): Class 0 (1kV), 1 (7,5kV), 2 (17kV), 3 (26,5kV), 4 (36kV). Wajib leather protector + inspeksi visual+air test setiap pakai."
  },
  {
   "type": "theory",
   "q": "Setelah lock & tag, langkah TERPENTING adalah…",
   "opts": [
    "Langsung mulai bekerja",
    "VERIFIKASI ZERO ENERGY dengan voltage detector — jangan asumsi breaker pasti memutus arus",
    "Notifikasi atasan",
    "Memberitahu media"
   ],
   "a": 1,
   "explain": "Test before touch: three-point test detector. Breaker bisa fail, mungkin yang salah di-lock, ada backup source, atau kapasitor charged. Hanya setelah konfirmasi triple-zero baru kerja."
  },
  {
   "type": "theory",
   "q": "Distribusi PLN 20 kV termasuk kategori…",
   "opts": [
    "ELV",
    "LV/TR",
    "MV/TM",
    "HV/TT"
   ],
   "a": 2,
   "explain": "20 kV = MV/TM (1-35 kV). Indonesia distribusi standar 20 kV. Pekerjaan TM butuh: pelatihan/sertifikasi kompetensi, sarung tangan kelas 2/3, hot stick, kerja paling aman dengan kondisi DEAD+GROUND."
  },
  {
   "type": "theory",
   "q": "Saat ada kebocoran ke body, sistem grounding+ELCB akan…",
   "opts": [
    "Body bertegangan dan berbahaya",
    "Arus lewat PE → ground rod → ELCB deteksi imbalance → trip <30 ms → orang aman",
    "ELCB tidak bereaksi",
    "Beban terbakar"
   ],
   "a": 1,
   "explain": "Mekanisme: arus bocor → PE kuning-hijau → ground rod, ELCB bandingkan fasa vs netral → imbalance ≥ 30 mA → trip <30 ms. Wajib: PE intact, R ≤ 5 Ω, ELCB test button monthly."
  },
  {
   "type": "theory",
   "q": "Zone PALING DEKAT ke sumber, hanya boleh dengan ENERGIZED WORK PERMIT, adalah…",
   "opts": [
    "Limited Approach Boundary",
    "Restricted Approach Boundary",
    "Prohibited Approach Boundary",
    "Arc Flash Boundary"
   ],
   "a": 2,
   "explain": "Boundaries NFPA 70E: (1) Arc Flash B. — paling jauh, 1,2 cal/cm². (2) Limited — qualified worker tanpa PPE bisa berdiri. (3) Restricted — qualified+PPE. (4) Prohibited — paling dekat, butuh permit + max PPE."
  },
  {
   "type": "theory",
   "q": "Tanda BIRU dengan simbol sarung tangan menunjukkan…",
   "opts": [
    "Larangan",
    "Wajib (mandatory) — pakai sarung tangan",
    "Bahaya",
    "Informasi umum"
   ],
   "a": 1,
   "explain": "ISO 7010: KUNING+⚡ = warning; MERAH+slash = larangan; BIRU+lingkaran = MANDATORY (wajib); HIJAU = safety/emergency info. Tanda biru sarung tangan = wajib pakai sarung tangan."
  },
  {
   "type": "theory",
   "q": "Langkah ke-4 (PASANG GROUNDING & SHORT CIRCUIT) penting untuk…",
   "opts": [
    "Estetika",
    "Membuang muatan kapasitansi residual + proteksi backup jika tegangan kembali (terutama HV)",
    "Formalitas",
    "Mengukur tegangan"
   ],
   "a": 1,
   "explain": "Grounding kerja: (1) discharge muatan kapasitansi residual (line panjang TT, kapasitor bank), (2) proteksi backup jika back-feed dari genset → trigger upstream protection. Wajib HV/MV."
  },
  {
   "type": "theory",
   "q": "Tersengat 15 mA selama beberapa detik akan mengalami…",
   "opts": [
    "Tidak merasa apa-apa",
    "'Let-go limit' — otot mengeras tidak bisa lepas; kontak makin lama → arus naik (kulit basah keringat) → fatal",
    "Langsung henti jantung",
    "Geli"
   ],
   "a": 1,
   "explain": "10-15 mA AC: let-go limit. Korban TIDAK BISA MELEPAS konduktor. Bahaya progresif: kontak terus → keringat → R turun → I naik → fibrilasi. RESCUE wajib potong sumber atau dorong dengan benda non-konduktif."
  },
  {
   "type": "theory",
   "q": "Urutan BENAR untuk memulai pekerjaan listrik aman?",
   "opts": [
    "Pasang grounding dulu, baru isolasi",
    "PISAHKAN → AMANKAN (LOTO) → PASTIKAN bebas tegangan → GROUNDING & short circuit → PASANG BARRIER",
    "Mulai bekerja, baru isolasi",
    "Cukup matikan"
   ],
   "a": 1,
   "explain": "5 Aturan Aman (IEC 50191/VDE 0105) BERURUTAN: (1) Pisahkan, (2) Amankan via LOTO, (3) Pastikan dengan voltage detector, (4) Grounding+short circuit, (5) Pasang barrier. STANDAR INTERNASIONAL. Skip salah satu = sistem tidak aman."
  }
 ],
 "1.08": [
  {
   "type": "theory",
   "q": "APD adalah singkatan dari…",
   "opts": [
    "Alat Pelindung Diri",
    "Alat Pengukur Daya",
    "Alat Penyalur Distribusi",
    "Alat Pengaman Darurat"
   ],
   "a": 0,
   "explain": "APD = Alat Pelindung Diri (PPE — Personal Protective Equipment). Diatur Permenaker No. 8/2010 (umum) dan Permenaker No. 12/2015 (khusus K3 listrik). APD adalah LAYER TERAKHIR dari hierarki kontrol bahaya — setelah eliminasi, substitusi, engineering control, dan administrative control."
  },
  {
   "type": "theory",
   "q": "Helm safety yang WAJIB untuk pekerjaan listrik adalah…",
   "opts": [
    "Class C (Conductive)",
    "Class G (General)",
    "Class E (Electrical) rated 20 kV",
    "Topi biasa"
   ],
   "a": 2,
   "explain": "Class E (Electrical) rated max 20.000 V — wajib untuk pekerjaan listrik. Class G hanya 2.200 V. Class C TIDAK ADA proteksi listrik (justru konduktif!). Standar: ANSI Z89.1, SNI 1811:2007."
  },
  {
   "type": "theory",
   "q": "Sarung tangan isolasi listrik diatur oleh standar…",
   "opts": [
    "ASTM D120 / IEC 60903",
    "ISO 9001",
    "PUIL 2020 saja",
    "Tidak ada standar"
   ],
   "a": 0,
   "explain": "ASTM D120 (USA) / IEC 60903 (international) mengatur klasifikasi sarung tangan isolasi listrik. Indonesia juga mengikuti standar ini. Sertifikasi sarung tangan harus jelas: brand, class, test date, expiry."
  },
  {
   "type": "theory",
   "q": "Untuk pekerjaan di sistem 20 kV (TM), kelas sarung tangan minimum yang dibutuhkan…",
   "opts": [
    "Class 0 (1 kV)",
    "Class 1 (7,5 kV)",
    "Class 2 (17 kV) — masih kurang!",
    "Class 3 (26,5 kV) atau lebih tinggi"
   ],
   "a": 3,
   "explain": "20 kV > 17 kV (Class 2 max use), jadi WAJIB Class 3 (max use 26,5 kV). Margin keselamatan: pilih kelas dengan max use voltage MINIMAL 1,3× tegangan kerja. Class 2 hanya cukup untuk distribusi sampai 17 kV (yang jarang ada di Indonesia)."
  },
  {
   "type": "theory",
   "q": "Air test (tes inflasi) sarung tangan isolasi WAJIB dilakukan…",
   "opts": [
    "Setahun sekali",
    "Setiap bulan",
    "Setiap kali sebelum pakai (harian)",
    "Tidak perlu"
   ],
   "a": 2,
   "explain": "AIR TEST = HARIAN sebelum pakai. Visual + inflasi (gulung-tiup-cek bocor). Dielectric test laboratorium = setiap 6 bulan. Sarung tangan rusak = REJECT, JANGAN dipakai."
  },
  {
   "type": "theory",
   "q": "Leather protector di atas sarung tangan isolasi berfungsi untuk…",
   "opts": [
    "Estetika",
    "Proteksi mekanis (tearing, cuts) yang bisa merusak rubber glove di bawahnya",
    "Insulasi listrik tambahan",
    "Anti-slip"
   ],
   "a": 1,
   "explain": "Rubber glove isolasi RAPUH terhadap robekan/tusukan. Leather protector di atasnya melindungi dari mekanis. WAJIB pakai leather protector kecuali untuk Class 00/0 di lingkungan ringan. Tanpa leather, masa pakai rubber glove < 3 bulan."
  },
  {
   "type": "theory",
   "q": "Pakaian FR (Flame Resistant) berbeda dari pakaian biasa karena…",
   "opts": [
    "Lebih mahal saja",
    "Tidak menyala/melebur saat arc flash, melindungi kulit dari luka bakar termal",
    "Anti air",
    "Lebih ringan"
   ],
   "a": 1,
   "explain": "Pakaian FR (Nomex, Kevlar blend) tidak menyala/melebur pada arc flash, sebaliknya katun/poli AKAN TERBAKAR + melekat di kulit memperburuk luka. ATPV (Arc Thermal Performance Value) cal/cm² menentukan tingkat proteksi."
  },
  {
   "type": "theory",
   "q": "Sepatu safety untuk pekerjaan listrik harus rated…",
   "opts": [
    "SR (Slip Resistant) saja",
    "EH (Electrical Hazard) — sole insulating min 18 kV/60s",
    "PR (Puncture Resistant)",
    "Boleh sepatu apapun"
   ],
   "a": 1,
   "explain": "Sepatu EH (Electrical Hazard) per ASTM F2413: sole INSULATING tested 18 kV / 60s tanpa breakdown. Toe cap baja/composite (impact 200J). NO METAL EYELETS yang konduktif. Sepatu wet/conductive justru BERBAHAYA untuk listrik."
  },
  {
   "type": "theory",
   "q": "Voltage detector (NCV — Non-Contact Voltage) berfungsi untuk…",
   "opts": [
    "Mengukur tegangan akurat",
    "Verifikasi 'test before touch' — deteksi presence tegangan tanpa kontak langsung",
    "Mengukur arus",
    "Mengukur resistansi"
   ],
   "a": 1,
   "explain": "NCV pen: untuk SCREENING cepat — apakah ada tegangan? (yes/no LED+buzzer). Tidak akurat untuk nilai tegangan. Untuk pengukuran akurat: pakai multimeter atau two-pole tester. Wajib diuji di sumber known live SEBELUM dipakai (test the tester)."
  },
  {
   "type": "theory",
   "q": "Inspeksi visual sarung tangan harus mencari…",
   "opts": [
    "Lubang, retak, swelling, ozone cracking, expired test stamp",
    "Hanya warnanya",
    "Hanya beratnya",
    "Tidak perlu inspeksi"
   ],
   "a": 0,
   "explain": "Defect yang harus dicari: (1) LUBANG/CUT — sekecil pin hole REJECT, (2) CRACK area lipatan jari, (3) SWELLING karena chemical, (4) OZONE CRACKING (retak halus dari UV), (5) PUNCTURE benda tajam, (6) EXPIRED stamp test (>6 bulan = re-test wajib)."
  },
  {
   "type": "theory",
   "q": "Pakaian sintetis (polyester, nylon) DILARANG untuk pekerjaan listrik karena…",
   "opts": [
    "Tidak nyaman",
    "Meleleh saat arc flash → melekat di kulit, memperburuk luka bakar",
    "Mahal",
    "Warna terlalu cerah"
   ],
   "a": 1,
   "explain": "Sintetis MELEBUR pada suhu < 200°C → liquid plastik panas melekat di kulit, sangat sulit dilepas medical, luka bakar lebih dalam dari arc flash sendiri. Bahkan KATUN biasa terbakar. Hanya FR fabric (Nomex/Kevlar) yang aman."
  },
  {
   "type": "theory",
   "q": "Body harness untuk kerja di ketinggian wajib digunakan saat bekerja di…",
   "opts": [
    "Lantai 1",
    "Ketinggian > 1,8 m (per OSHA, atau >2 m per Permenaker)",
    "Bawah tanah",
    "Hanya di tower TT"
   ],
   "a": 1,
   "explain": "OSHA: fall protection wajib > 1,8 m (6 ft); Permenaker 9/2016: > 2 m. Pekerjaan listrik di tiang JTR/JTM, di atas trafo, panel tinggi → wajib body harness + lanyard + anchor point yang rated 5.000 lbs (22 kN)."
  },
  {
   "type": "theory",
   "q": "Stempel test pada sarung tangan isolasi yang VALID umumnya…",
   "opts": [
    "Tidak ada batas waktu",
    "Maksimum 6 bulan dari tanggal test terakhir",
    "Setahun",
    "5 tahun"
   ],
   "a": 1,
   "explain": "Standar OSHA / ASTM F496: dielectric test laboratorium WAJIB setiap 6 bulan. Stempel pada sarung tangan menunjukkan tanggal test terakhir. Lewat 6 bulan = re-test wajib sebelum dipakai. Saat ini banyak vendor menyediakan testing service tersertifikasi."
  },
  {
   "type": "theory",
   "q": "Arc flash hood/balaclava arc-rated dipakai untuk proteksi…",
   "opts": [
    "Hidung dan dahi saja",
    "Seluruh kepala+leher dari panas radiasi arc flash, kombinasi dengan helm dan face shield",
    "Mata saja",
    "Tidak perlu"
   ],
   "a": 1,
   "explain": "Untuk arc flash Cat 3-4 (incident energy >8 cal/cm²), kepala bagian depan terlindungi face shield, tapi BELAKANG/SAMPING leher tidak. Arc flash hood = kain FR yang menutup seluruh kepala+leher. Wajib untuk panel besar dengan PPE Cat 3+."
  },
  {
   "type": "theory",
   "q": "Insulating mat (matras isolasi) di depan panel listrik berfungsi untuk…",
   "opts": [
    "Estetika",
    "Memberi insulasi tambahan dari ground saat operator berdiri di depan panel — mengurangi risiko sengatan",
    "Anti-slip saja",
    "Tempat menyimpan tools"
   ],
   "a": 1,
   "explain": "Insulating mat (rubber, rated 1-36 kV) dipasang di depan panel/switchgear. Saat operator berdiri di atasnya: kaki ter-isolasi dari ground, sehingga jika ada sentuhan tegangan, loop tidak terhubung ke ground. Standar: IEC 61111. Dimensi minimum: 1m × 1m, ketebalan 6-12 mm."
  },
  {
   "type": "theory",
   "q": "Storage sarung tangan isolasi yang BENAR adalah…",
   "opts": [
    "Lipat dan tumpuk dengan benda lain",
    "Tas khusus, ditaruh datar/digantung, suhu sejuk, jauhkan dari sinar matahari/UV/ozone/bahan kimia",
    "Bebas dimana saja",
    "Direndam air"
   ],
   "a": 1,
   "explain": "Penyimpanan: TAS KHUSUS (cotton bag), tidak terlipat tajam, suhu 10-21°C, jauh dari UV/ozone (fluorescent UV, ozonator), tidak ada chemical (oils, gasoline). UV+Ozone mempercepat aging rubber (cracking). Inspect saat ambil dari storage."
  },
  {
   "type": "theory",
   "q": "Hierarki KONTROL bahaya menempatkan APD pada level…",
   "opts": [
    "Pertama (paling efektif)",
    "Terakhir (least effective) — setelah eliminasi, substitusi, engineering control, administrative control",
    "Tidak masuk hierarki",
    "Setara dengan eliminasi"
   ],
   "a": 1,
   "explain": "Hierarki kontrol bahaya (NIOSH/ANSI Z10): (1) ELIMINATION — hilangkan bahaya; (2) SUBSTITUTION — ganti dengan yang less hazardous; (3) ENGINEERING CONTROL — guard, interlock, isolasi; (4) ADMINISTRATIVE CONTROL — SOP, training, signage; (5) PPE/APD — last line. APD bukan substitusi safety design — wajib dikombinasi."
  },
  {
   "type": "theory",
   "q": "Untuk pekerjaan switching panel besar (>1 kA fault current), incident energy bisa >25 cal/cm² → PPE yang dibutuhkan…",
   "opts": [
    "T-shirt + topi",
    "Cat 3 atau 4: FR coverall + arc flash hood + leather glove + face shield",
    "Hanya safety glass",
    "Tidak perlu PPE"
   ],
   "a": 1,
   "explain": "PPE Cat 3 (≤25 cal/cm²): FR coverall ATPV 25, arc flash hood, FR balaclava, leather/rubber gloves, face shield ATPV 25. Cat 4 (≤40 cal/cm²): mirip + arc flash suit. >40 cal/cm² = JANGAN BEKERJA energized — lakukan remote racking atau de-energize."
  },
  {
   "type": "theory",
   "q": "AVR/Voltage Stabilizer di rumah BUKAN APD karena…",
   "opts": [
    "AVR adalah peralatan untuk perlindungan PERALATAN dari fluktuasi tegangan, bukan perlindungan TUBUH manusia",
    "AVR adalah APD",
    "AVR berbahaya",
    "Tidak ada hubungan"
   ],
   "a": 0,
   "explain": "APD = Alat Pelindung DIRI (TUBUH MANUSIA). AVR/stabilizer = melindungi peralatan elektronik dari fluktuasi V. Demikian pula UPS, surge protector, power conditioner — bukan APD. Konsep: APD = PPE = body protection equipment."
  },
  {
   "type": "theory",
   "q": "Pekerja akan service panel 380V 3-fasa dengan I_fault 15 kA, clearing time 100 ms. Incident energy ≈ 10 cal/cm². PPE Cat yang dibutuhkan?",
   "opts": [
    "Cat 1",
    "Cat 2",
    "Cat 3",
    "Cat 4"
   ],
   "a": 2,
   "explain": "Cat 1: ≤4 cal/cm² (tidak cukup)."
  },
  {
   "type": "theory",
   "q": "Sebuah perusahaan punya 50 pekerja yang membutuhkan sarung tangan kelas 2. Harga 1 pasang Rp 1,5 juta, harus di-test ulang setiap 6 bulan biaya Rp 200rb/pasang. Berapa total biaya APD setahun?",
   "opts": [
    "Rp 75 juta",
    "Rp 95 juta",
    "Rp 115 juta",
    "Rp 200 juta"
   ],
   "a": 1,
   "explain": "Investasi awal: 50 × Rp 1,5jt = Rp 75 juta."
  },
  {
   "type": "theory",
   "q": "Sarung tangan kelas 3 dengan max use voltage 26,5 kV. Untuk pekerjaan 24 kV, faktor margin keselamatan adalah…",
   "opts": [
    "0,9× (di bawah margin)",
    "1,1× (margin minimal)",
    "2,5× (margin baik)",
    "5× (overkill)"
   ],
   "a": 1,
   "explain": "Margin = 26,5/24 ≈ 1,10× (10% margin). Margin yang DIREKOMENDASIKAN minimal 1,3× (30% margin). Untuk 24 kV lebih aman pakai Class 4 (max 36 kV, margin 1,5×). Margin penting untuk transient/surge yang melampaui tegangan nominal."
  },
  {
   "type": "theory",
   "q": "Sepatu EH rated 18 kV/60s. Saat berdiri di lantai konduktif, R_isolasi sole ≥ 100 MΩ. Berapa arus bocor maksimum saat menyentuh konduktor 220 V?",
   "opts": [
    "2,2 μA",
    "22 μA",
    "220 μA",
    "2,2 mA"
   ],
   "a": 0,
   "explain": "I_bocor = V/R = 220 / (100 × 10⁶) = 2,2 × 10⁻⁶ A = 2,2 μA."
  },
  {
   "type": "theory",
   "q": "Insulating mat 6 mm thickness rated 15 kV. Berapa breakdown voltage per mm?",
   "opts": [
    "1,5 kV/mm",
    "2,5 kV/mm",
    "9 kV/mm",
    "15 kV/mm"
   ],
   "a": 1,
   "explain": "Breakdown per mm = 15 kV / 6 mm = 2,5 kV/mm."
  },
  {
   "type": "theory",
   "q": "Pakaian FR ATPV 8 cal/cm² beratnya 0,8 kg/m². Untuk 1 set (jacket+pants) ~3 m². Berapa berat?",
   "opts": [
    "1,4 kg",
    "2,4 kg",
    "3,8 kg",
    "5 kg"
   ],
   "a": 1,
   "explain": "Berat = 3 m² × 0,8 kg/m² = 2,4 kg."
  },
  {
   "type": "theory",
   "q": "Helm Class E rated 20 kV, dilakukan dielectric test. Tegangan test minimum?",
   "opts": [
    "10 kV",
    "15 kV",
    "20 kV",
    "30 kV"
   ],
   "a": 2,
   "explain": "Class E test voltage = 20 kV (proof test). Helm tidak boleh konduktif > tertentu pada voltage ini. Class G = 2.200 V. Class C = NO test (konduktif). Helm DIBUANG jika: ada crack, retak, hit hard impact, tertabrak benda berat, atau setelah arc flash exposure."
  },
  {
   "type": "theory",
   "q": "Untuk perusahaan dengan 200 pekerja listrik dan rata-rata 1 set APD lengkap Rp 5 juta/orang, berapa investasi awal?",
   "opts": [
    "Rp 50 juta",
    "Rp 500 juta",
    "Rp 1 miliar",
    "Rp 5 miliar"
   ],
   "a": 2,
   "explain": "Total = 200 × Rp 5 juta = Rp 1 miliar."
  },
  {
   "type": "theory",
   "q": "Sarung tangan harus diganti jika R_isolasi < 0,5 MΩ pada test 5 kV (Class 1). Berapa arus bocor saat ini?",
   "opts": [
    "0,1 mA",
    "1 mA",
    "10 mA (BAHAYA)",
    "100 mA"
   ],
   "a": 2,
   "explain": "I_leakage = V/R = 5.000 / (0,5 × 10⁶) = 0,01 A = 10 mA."
  },
  {
   "type": "theory",
   "q": "Pekerjaan di ketinggian 5 m. Untuk fall arrest, harus ada vertical clearance. Lanyard 1,8 m + deceleration 1,1 m + body length 1,8 m + safety 0,9 m = …",
   "opts": [
    "2,5 m",
    "4,5 m",
    "5,6 m (vertical clearance dibutuhkan)",
    "10 m"
   ],
   "a": 2,
   "explain": "Total clearance = 1,8 + 1,1 + 1,8 + 0,9 = 5,6 m."
  },
  {
   "type": "theory",
   "q": "Kontraktor menyediakan sarung tangan isolasi class 0 (1 kV) untuk pekerjaan switching gardu 20 kV. Apa risikonya?",
   "opts": [
    "Tidak ada risiko",
    "SANGAT BERBAHAYA — class 0 hanya rated 1 kV; pada 20 kV breakdown rubber → arus mengalir → fatal. Wajib class 3 atau 4",
    "Class 0 lebih ringan jadi lebih nyaman",
    "Tidak masalah"
   ],
   "a": 1,
   "explain": "Class 0 = max use 1 kV. 20 kV adalah 20× rating! Rubber pasti breakdown → korban langsung kena 20 kV → kematian instan. Pengawas yang mengizinkan ini = pidana jika ada kecelakaan. SOP: sarung tangan dipilih dengan rating MIN 1,3× tegangan kerja, untuk 20 kV pakai Class 3 (26,5 kV) atau lebih tinggi."
  },
  {
   "type": "theory",
   "q": "Berdasarkan hierarki APD, urutan dari KEPALA ke KAKI yang BENAR adalah…",
   "opts": [
    "Sepatu, sarung tangan, helm",
    "Helm Class E, face shield, FR clothing, sarung tangan isolasi+leather, sepatu EH, body harness (jika ketinggian)",
    "Hanya helm dan sarung tangan",
    "Bebas urutan"
   ],
   "a": 1,
   "explain": "APD STANDAR pekerjaan listrik wajib menutupi seluruh tubuh: KEPALA (helm + face shield + arc hood untuk Cat 3+), BADAN (FR clothing ATPV-rated), TANGAN (sarung tangan isolasi + leather protector), KAKI (sepatu EH). PLUS body harness untuk kerja >2 m. Setiap layer tidak boleh dilewat — protection dirancang sebagai sistem terintegrasi."
  },
  {
   "type": "theory",
   "q": "Untuk pekerjaan sistem 380V (LV), kelas sarung tangan minimum yang cukup adalah…",
   "opts": [
    "Class 00 (500 V) — TIDAK CUKUP",
    "Class 0 (1.000 V) — minimum, dengan margin 2,6×",
    "Class 1 atau 2",
    "Class 4"
   ],
   "a": 1,
   "explain": "Sistem 380 V (LV 3-fase Indonesia): minimum Class 0 (max use 1.000 V). Margin: 1.000/380 = 2,6× (memenuhi minimum 1,3×). Class 00 (500V) hanya untuk peralatan elektronik low voltage. Class 1 (7,5 kV) untuk distribusi 6,6 kV (jarang di Indo). Class 2 untuk 10-17 kV (hampir tidak ada). Class 3-4 untuk TM 20 kV+."
  },
  {
   "type": "theory",
   "q": "Tujuan utama AIR TEST sarung tangan isolasi adalah…",
   "opts": [
    "Menentukan ukuran",
    "Mendeteksi kebocoran/lubang/retak yang tidak terlihat secara visual — kecil = REJECT",
    "Membersihkan",
    "Mengukur ketebalan"
   ],
   "a": 1,
   "explain": "Air test mendeteksi kebocoran mikroskopik yang tidak terlihat mata. Langkah: (1) ROLL gulung dari lengan ke jari sampai hampir tertutup, (2) INFLATE dengan tiup atau air pump → sarung tangan harus mengembang, (3) INSPEKSI dengarkan/rasakan kebocoran udara + cek visual lubang. Pin hole sekecil pun = REJECT. WAJIB harian sebelum pakai."
  },
  {
   "type": "theory",
   "q": "Helm Class C TIDAK BOLEH digunakan untuk pekerjaan listrik karena…",
   "opts": [
    "Warnanya tidak bagus",
    "Class C = CONDUCTIVE — tidak ada insulasi listrik (hanya proteksi impact); pakai untuk listrik = MAUT",
    "Terlalu mahal",
    "Boleh saja"
   ],
   "a": 1,
   "explain": "Class C = Conductive material (aluminium, fiber konduktif) — RINGAN, ANTI IMPACT, tapi NO INSULASI LISTRIK. Bahkan justru MENGHANTARKAN listrik dari kontak. Wajib Class E (Electrical, 20 kV) untuk pekerjaan listrik. Class G (General, 2,2 kV) cukup untuk lingkungan electrical hazard rendah. KESALAHAN PEMILIHAN HELM = PIDANA jika ada accident."
  },
  {
   "type": "theory",
   "q": "Berdasarkan kategori PPE, untuk panel dengan incident energy 30 cal/cm², PPE Cat yang dibutuhkan…",
   "opts": [
    "Cat 1",
    "Cat 2",
    "Cat 3 (sampai 25) — TIDAK CUKUP",
    "Cat 4 (sampai 40 cal/cm²)"
   ],
   "a": 3,
   "explain": "30 cal/cm² > 25 cal/cm² (limit Cat 3), maka WAJIB Cat 4 (≤40 cal/cm²). PPE Cat 4 = full arc flash suit + hood. Hindari pekerjaan energized di sini jika memungkinkan. Diatas 40 cal/cm² = JANGAN BEKERJA — design out (improve protection scheme, modify clearing time, atau remote racking/closing)."
  },
  {
   "type": "theory",
   "q": "Pada sepatu safety EH, fitur 'INSULATING SOLE' berfungsi untuk…",
   "opts": [
    "Kenyamanan",
    "Memberi proteksi sekunder dari sengatan listrik dengan mengisolasi kaki dari ground (dielectric strength tested 18 kV)",
    "Anti-air",
    "Anti-bau"
   ],
   "a": 1,
   "explain": "Sole insulating (rubber/PU): proteksi sekunder. Test ASTM F2413: 18 kV/60s tanpa breakdown. JIKA pekerja menyentuh konduktor energized, sole mencegah loop arus melalui ground → mengurangi risiko electric shock. TAPI ini PROTEKSI SEKUNDER — primary tetap LOTO + zero energy verification. Sole rusak/basah = proteksi gagal."
  },
  {
   "type": "theory",
   "q": "NCV pen (Non-Contact Voltage detector) digunakan untuk…",
   "opts": [
    "Pengukuran tegangan akurat",
    "SCREENING cepat untuk verifikasi presence/absence tegangan tanpa kontak — sensitif AC, output indikator visual+audio",
    "Mengukur arus",
    "Mengukur PF"
   ],
   "a": 1,
   "explain": "NCV pen: detector tegangan AC tanpa kontak (capacitive sensing). Output: LED + buzzer ketika dekat sumber bertegangan. Sangat berguna untuk SCREENING cepat sebelum sentuh. KETERBATASAN: (1) Tidak akurat untuk nilai V, (2) Tidak deteksi DC, (3) Bisa false positive (induksi field nearby), (4) Bisa false negative (shielded cable). Konfirmasi dengan two-pole tester / multimeter."
  },
  {
   "type": "theory",
   "q": "Berdasarkan kriteria reject sarung tangan, manakah defect yang TIDAK boleh diperbaiki dan harus REJECT total?",
   "opts": [
    "Pin hole — boleh ditambal",
    "SEMUA defect (cut, crack, swelling, ozone cracking, puncture, expired stamp) = REJECT, ganti baru",
    "Hanya ozone cracking",
    "Hanya yang besar"
   ],
   "a": 1,
   "explain": "JANGAN PERNAH MEMPERBAIKI sarung tangan isolasi. Tambalan/lem mengubah karakteristik dielectric, bisa menjadi titik lemah. SETIAP defect (sekecil pin hole pun) = REJECT total → buang/destroy → ganti baru. Cost sarung tangan baru << cost 1 nyawa. Investasi APD adalah biaya operasional, bukan area untuk efisiensi."
  },
  {
   "type": "theory",
   "q": "Pekerja menggunakan helm Class E + sarung tangan Class 2 + sepatu EH, TAPI memakai T-SHIRT KATUN BIASA. Apakah aman untuk arc flash?",
   "opts": [
    "Aman, karena lainnya lengkap",
    "TIDAK AMAN — katun TERBAKAR pada arc flash, melekat di kulit. Wajib pakaian FR ATPV ≥ incident energy panel",
    "Aman jika t-shirt baru",
    "T-shirt warna gelap aman"
   ],
   "a": 1,
   "explain": "Setiap layer APD wajib lengkap. T-shirt katun: TERBAKAR pada arc flash → 2nd-3rd degree burn di torso. Walaupun helm dan sarung tangan sudah benar, TUBUH TIDAK TERLINDUNGI. WAJIB PAKAI: FR shirt minimal Cat 1 (4 cal/cm²) untuk sembarang pekerjaan listrik. Untuk panel besar Cat 2-4. APD adalah SISTEM — kompromi salah satu = compromise total."
  }
 ],
 "1.09": [
  {
   "type": "theory",
   "q": "Kepanjangan LOTO adalah…",
   "opts": [
    "Lock Out Tag Out",
    "Long Term Operation",
    "Light On Tag Out",
    "Lock On Top Of"
   ],
   "a": 0,
   "explain": "LOTO = Lockout-Tagout. Prosedur isolasi sumber energi berbahaya selama maintenance/servis. Diatur OSHA 29 CFR 1910.147 (USA), Permenaker 12/2015 (Indonesia), ANSI Z244.1."
  },
  {
   "type": "theory",
   "q": "Berapa LANGKAH umum dalam prosedur LOTO standar?",
   "opts": [
    "2 langkah",
    "3 langkah",
    "6 langkah (Prepare-Notify-Shutdown-Isolate-Lockout-Verify)",
    "10 langkah"
   ],
   "a": 2,
   "explain": "6 langkah LOTO standar OSHA: (1) PREPARE — identifikasi sumber energi, (2) NOTIFY — komunikasi dengan personel terkait, (3) SHUTDOWN — matikan peralatan, (4) ISOLATE — buka switch/breaker, (5) LOCKOUT — pasang lock+tag personal, (6) VERIFY — test zero energy."
  },
  {
   "type": "theory",
   "q": "Pada Multiple Lock Principle, jika ada 5 pekerja terlibat, jumlah lock yang harus dipasang adalah…",
   "opts": [
    "1 lock saja (oleh supervisor)",
    "5 lock — SETIAP pekerja pasang LOCK SENDIRI dengan ID jelas",
    "2 lock (operator + supervisor)",
    "Tidak perlu lock"
   ],
   "a": 1,
   "explain": "Multiple Lock Principle (group lockout): SETIAP pekerja pasang lock sendiri di hasp. 5 pekerja = 5 lock. Equipment hanya bisa di-energize jika SEMUA lock dilepas (= semua pekerja konfirmasi selesai). Mencegah scenario satu pekerja masih di dalam saat orang lain start."
  },
  {
   "type": "theory",
   "q": "Yang BUKAN sumber energi yang harus di-LOTO adalah…",
   "opts": [
    "Listrik (electrical)",
    "Mekanik (kinetic, gravity, spring)",
    "Hidrolik & pneumatik",
    "Cahaya matahari ambient"
   ],
   "a": 3,
   "explain": "Sumber energi LOTO meliputi: ELECTRICAL, MECHANICAL (kinetic, gravity, spring), HYDRAULIC (pressurized fluid), PNEUMATIC (compressed air/gas), THERMAL (steam, hot water), CHEMICAL (caustic, acidic). Cahaya ambient bukan energi terkontrol di sumber yang bisa diisolasi."
  },
  {
   "type": "theory",
   "q": "STORED ENERGY (energi tersimpan) yang sering terlewat dalam LOTO listrik adalah…",
   "opts": [
    "Tidak ada energi tersimpan",
    "Kapasitor charged (bisa hold 30 menit setelah disconnect, terutama TM/TT), pegas terkompresi, fluida bertekanan",
    "Hanya listrik di switch",
    "Cahaya plafon"
   ],
   "a": 1,
   "explain": "Stored energy yang sering terlewat: (1) KAPASITOR — charging hold sampai 30 menit setelah disconnect (PFC bank, drive DC link), (2) BATERAI/UPS, (3) PEGAS terkompresi (pintu auto, breaker spring), (4) FLUIDA BERTEKANAN. WAJIB di-discharge/release sebelum kerja. Untuk kapasitor: pakai grounding stick + bleed resistor."
  },
  {
   "type": "theory",
   "q": "TAG identifikasi LOTO minimal harus berisi…",
   "opts": [
    "Hanya warna merah",
    "Nama pekerja, tanggal, peralatan, kontak — informasi cukup untuk traceability",
    "Tidak perlu informasi",
    "Logo perusahaan saja"
   ],
   "a": 1,
   "explain": "Tag minimum: NAMA pekerja, TANGGAL pasang, PERALATAN/SISTEM yang di-LOTO, NOMOR KONTAK pekerja, ALASAN (work description). Plus tulisan 'DANGER - DO NOT OPERATE'. Format universal: kuning/oranye background, tahan robek, weather-resistant. ID jelas sehingga supervisor bisa kontak pemilik lock."
  },
  {
   "type": "theory",
   "q": "Verifikasi 'zero energy' setelah pasang LOTO menggunakan…",
   "opts": [
    "Lihat saja",
    "Voltage detector (NCV pen, two-pole tester, multimeter) dengan three-point test",
    "Ditebak",
    "Tidak perlu verifikasi"
   ],
   "a": 1,
   "explain": "TEST BEFORE TOUCH dengan voltage detector. Three-point test: (1) Test detector di sumber known live → confirm working, (2) Test di titik kerja → confirm dead, (3) Re-test sumber known live → confirm detector still working. Detector bisa rusak/baterai habis — wajib confirm functional."
  },
  {
   "type": "theory",
   "q": "PTW umumnya VALIDITAS terbatas waktu, biasanya…",
   "opts": [
    "Tak terbatas",
    "1 shift kerja (8-12 jam) atau ditentukan supervisor — wajib EXTEND/RENEW jika lebih lama",
    "1 bulan",
    "1 tahun"
   ],
   "a": 1,
   "explain": "PTW validitas: 1 shift atau task-based. Jika belum selesai dalam validitas → wajib EXTEND (dengan re-evaluation hazard) atau ISSUE NEW PTW. Tidak boleh otomatis lanjut. Setiap pergantian shift = handover formal antar pekerja + supervisor verifikasi PTW masih valid + LOTO masih intact."
  },
  {
   "type": "theory",
   "q": "Yang berhak ISSUE Permit to Work biasanya adalah…",
   "opts": [
    "Pekerja sembarang",
    "PEMILIK aset/area (Asset Owner) atau yang ditunjuk (Permit Issuer); kompeten + sertifikasi K3 + memahami sistem",
    "Pengunjung",
    "Tidak ada syarat"
   ],
   "a": 1,
   "explain": "PERMIT ISSUER = orang yang diotorisasi mengeluarkan PTW. Syarat: (1) Pemilik atau yang ditunjuk untuk area/sistem, (2) Kompeten dengan training PTW, (3) Pemahaman sistem listrik area tersebut, (4) Sertifikasi K3 (AK3 Listrik di Indonesia). Receiver = supervisor pekerja yang akan mengerjakan. Safety Officer = audit independen + persetujuan."
  },
  {
   "type": "theory",
   "q": "Untuk pekerjaan dengan 5 isolation point dan 4 pekerja, total LOCK yang dibutuhkan minimum?",
   "opts": [
    "5 lock",
    "9 lock",
    "20 lock (5 isolation × 4 pekerja)",
    "1 lock"
   ],
   "a": 2,
   "explain": "5 isolation point × 4 pekerja = 20 lock total. SETIAP isolation point harus punya hasp dengan multiple lock untuk SEMUA pekerja yang akan kerja. Pekerja 1 selesai dengan isolation 1 → lepas locknya di isolation 1. Praktisnya: lock kit per pekerja minimal 6-8 lock untuk fleksibilitas multi-job."
  },
  {
   "type": "theory",
   "q": "Kapasitor bank perbaikan faktor daya berkapasitas 50 kVAR dipasang pada jaringan 380 V / 50 Hz. Berapa energi yang tersimpan di kapasitor saat tegangan berada di puncaknya?",
   "opts": [
    "80 J",
    "159 J",
    "318 J",
    "1.000 J"
   ],
   "a": 1,
   "explain": "Daya reaktif menyatakan energi yang bolak-balik tersimpan dan dilepas tiap siklus: E_puncak = Q / (2πf) = 50.000 ÷ (2π × 50) = 50.000 ÷ 314 = 159 J. Lewat jalur kapasitansi hasilnya sama: C = Q/(2πf·V²) = 1,1 mF, lalu E = ½·C·V_puncak² = ½ × 1,1×10⁻³ × (380√2)² ≈ 159 J. Memakai 380 V tanpa mengubahnya ke nilai puncak memberi 80 J — kesalahan yang paling sering terjadi."
  },
  {
   "type": "theory",
   "q": "PTW valid 8 jam (1 shift). Pekerjaan baru 50% selesai pada akhir shift. Tindakan?",
   "opts": [
    "Lanjutkan otomatis",
    "EXTEND PTW dengan re-evaluation hazard + persetujuan ulang issuer + handover formal ke shift baru",
    "Stop, tunggu besok",
    "Buka sebagian saja"
   ],
   "a": 1,
   "explain": "PTW EXTENSION procedure: (1) Issuer review status pekerjaan + hazard masih sama atau ada perubahan, (2) Re-issue/extend PTW dengan validitas baru, (3) Handover formal ke pekerja shift baru (scope, hazard, status LOTO), (4) Update tag dengan info shift baru. Waktu maksimum extend tergantung policy perusahaan (typical 24 jam max sebelum re-issue PTW baru)."
  },
  {
   "type": "theory",
   "q": "Trafo 1.000 kVA 20/0.4 kV di-shutdown untuk maintenance. Berapa source yang minimum harus di-LOTO?",
   "opts": [
    "1 (sisi HV saja)",
    "2 (sisi HV LBS + sisi LV main MCCB)",
    "3-4 (HV LBS, LV main, semua feeders LV ke pelanggan critical, plus genset/UPS pelanggan jika ada)",
    "Tidak perlu LOTO"
   ],
   "a": 2,
   "explain": "Multi-source LOTO trafo: (1) HV side LBS open + lock, (2) LV main MCCB open + lock, (3) JIKA ada sambungan pelanggan dengan genset/UPS yang bisa back-feed → harus disconnect/lock juga, (4) Verifikasi zero energy SEMUA fasa di kedua sisi. PLN SOP: notifikasi pelanggan untuk shutdown genset/UPS mereka selama maintenance."
  },
  {
   "type": "theory",
   "q": "Lock LOTO industri standard ~ Rp 100-300 ribu per unit. Tag tahan industri ~ Rp 20-50 ribu. Untuk 100 pekerja, investasi awal lock+tag kit lengkap (8 lock+tag per orang)?",
   "opts": [
    "Rp 1 juta",
    "Rp 10 juta",
    "Rp 100 juta - Rp 200 juta (8 set × 100 pekerja × Rp 200rb avg)",
    "Rp 1 miliar"
   ],
   "a": 2,
   "explain": "Lock kit per pekerja: 8 lock × Rp 200rb = Rp 1,6 juta + 8 tag × Rp 30rb = Rp 240rb. Total Rp ~ 2 juta per pekerja. Untuk 100 pekerja: Rp 200 juta. Plus lockout devices (hasp, breaker lockout, valve lockout, dll): Rp 50 juta. Total investasi awal LOTO program: Rp 250 juta. Vs cost 1 fatal: Rp 1-2 miliar = ROI safety jelas."
  },
  {
   "type": "theory",
   "q": "Kapasitor TM 6 kV, 100 kVAR. Time constant discharge dengan bleed resistor 1 MΩ?",
   "opts": [
    "0,001 detik",
    "1 detik",
    "100 detik (1,7 menit)",
    "1 jam"
   ],
   "a": 2,
   "explain": "C = Q/(2πf V²) = 100.000/(314 × 6.000²) ≈ 100 μF."
  },
  {
   "type": "theory",
   "q": "Audit keselamatan menemukan 30% pekerjaan listrik di sebuah pabrik dilakukan tanpa izin kerja (PTW). Berdasarkan studi OSHA dan industri, seberapa besar kenaikan risiko kecelakaan fatal dibandingkan pekerjaan dengan PTW yang disiplin?",
   "opts": [
    "Tidak ada perbedaan",
    "Sekitar 5–10 kali lebih tinggi",
    "Sekitar 2 kali lebih tinggi",
    "Lebih rendah, karena pekerjaan selesai lebih cepat"
   ],
   "a": 1,
   "explain": "Studi OSHA dan industri menunjukkan pekerjaan tanpa PTW berisiko fatal 5–10 kali lebih tinggi, karena tidak ada identifikasi bahaya yang sistematis, tidak ada otorisasi dan akuntabilitas, APD dan LOTO tidak diverifikasi, komunikasi antar shift terputus, dan tidak ada jejak audit.",
   "hint": "Apa saja yang hilang ketika pekerjaan dilakukan tanpa izin kerja?"
  },
  {
   "type": "theory",
   "q": "PLN APP/UP3 mengelola 50.000 pelanggan industri. Jika 1% per tahun ada pekerjaan kompleks butuh PTW (500 PTW/tahun) dan masing-masing perlu 4 jam admin processing, total man-hour PTW?",
   "opts": [
    "200 jam",
    "2.000 jam (≈ 1 FTE)",
    "20.000 jam",
    "200.000 jam"
   ],
   "a": 1,
   "explain": "500 PTW × 4 jam = 2.000 jam ≈ 1 FTE (Full Time Equivalent, ≈ 2.000 jam/tahun). Realistis: PLN UP3 perlu dedikasi 1-2 staf untuk PTW management + safety officer untuk audit. Sistem digital (e-PTW) bisa kurangi 50% admin time. Investasi sistem ini terbayar dari reduksi accident."
  },
  {
   "type": "theory",
   "q": "Lock removal procedure (LRP) saat owner tidak available memerlukan minimum berapa orang/role untuk approval?",
   "opts": [
    "1 orang (anyone)",
    "Minimum 2 (supervisor + safety officer); ideal 3 (plus saksi independen) dengan dokumentasi tertulis lengkap",
    "10 orang",
    "Tidak perlu approval"
   ],
   "a": 1,
   "explain": "LRP (Lock Removal Procedure) standar OSHA: minimum 2 approver: (1) DIRECT SUPERVISOR pemilik lock yang akan dipotong, (2) SAFETY OFFICER independen. Plus: (3) Saksi independen (operator/foreman lain). Dokumentasi: form LRP signed, alasan, verifikasi area aman, tindakan kontak pemilik. Notify pemilik lock ASAP setelah operasi. NEVER skip — banyak fatality dari sembarang lock removal."
  },
  {
   "type": "theory",
   "q": "Dalam prosedur 6 langkah LOTO, langkah TERAKHIR sebelum mulai bekerja adalah…",
   "opts": [
    "Prepare",
    "Notify",
    "Lockout",
    "Verify (test zero energy)"
   ],
   "a": 3,
   "explain": "Urutan: PREPARE → NOTIFY → SHUTDOWN → ISOLATE → LOCKOUT → VERIFY. VERIFY adalah final step: TEST BEFORE TOUCH dengan voltage detector + three-point test. Tanpa verify, tidak ada jaminan zero energy walaupun lock sudah dipasang (breaker bisa fail, ada source lain, kapasitor charged)."
  },
  {
   "type": "theory",
   "q": "Pada gembok dan label (lock + tag) personal LOTO, informasi yang WAJIB tercantum di tag adalah…",
   "opts": [
    "Hanya warna merah",
    "NAMA pekerja, TANGGAL pasang, PERALATAN/SISTEM yang di-LOTO, NOMOR KONTAK pekerja",
    "Hanya tanggal",
    "Tidak perlu informasi"
   ],
   "a": 1,
   "explain": "Tag WAJIB info: (1) DANGER - DO NOT OPERATE, (2) Nama pekerja, (3) Tanggal pasang, (4) Equipment ID, (5) Nomor kontak pekerja. Plus: (6) Reason/work description. Format universal: kuning/merah background, tahan robek, weather-resistant. Identifikasi cukup sehingga supervisor bisa kontak pemilik lock kapan saja."
  },
  {
   "type": "theory",
   "q": "Pada Multiple Lock Principle, equipment hanya bisa di-energize jika…",
   "opts": [
    "Supervisor lepas master key",
    "SEMUA lock dilepas (= semua pekerja konfirmasi selesai dengan tugasnya)",
    "Mayoritas lock dilepas",
    "1 lock dilepas saja"
   ],
   "a": 1,
   "explain": "Multiple Lock Principle: hasp tetap LOCKED selama ada minimum 1 lock terpasang. Setiap pekerja PASANG dan LEPAS lock SENDIRI (kunci dipegang sendiri, no master). Equipment energize hanya saat hasp BENAR-BENAR KOSONG = semua pekerja konfirmasi selesai. Mencegah scenario: Pekerja A masih di dalam panel, Pekerja B (yang sudah selesai) lepas semua lock dan energize → A MATI."
  },
  {
   "type": "theory",
   "q": "Pada template PTW, otorisasi yang DIBUTUHKAN minimum…",
   "opts": [
    "Hanya pekerja",
    "ISSUER (asset owner / yang ditunjuk) + RECEIVER (supervisor pekerja) + SAFETY OFFICER (audit independen)",
    "Hanya supervisor",
    "Tidak perlu otorisasi"
   ],
   "a": 1,
   "explain": "PTW chain of authority: (1) ISSUER — yang otorisasi keluarkan PTW (asset owner / area manager), kompeten + sertifikasi K3, (2) RECEIVER — supervisor pekerja yang akan kerja, akuntabel terhadap pelaksanaan, (3) SAFETY OFFICER — review independen + tanda tangan persetujuan. Multiple signature untuk dual-check + akuntabilitas. Tanpa salah satu = PTW invalid."
  },
  {
   "type": "theory",
   "q": "Sumber energi yang HARUS di-LOTO sebelum bekerja meliputi…",
   "opts": [
    "Hanya electrical",
    "ELECTRICAL, MECHANICAL, HYDRAULIC, PNEUMATIC, THERMAL/CHEMICAL — plus stored energy (kapasitor, pegas, tekanan)",
    "Hanya mechanical",
    "Tidak ada yang perlu"
   ],
   "a": 1,
   "explain": "5 jenis sumber energi LOTO: (1) ELECTRICAL — listrik, (2) MECHANICAL — kinetic, gravity, spring, (3) HYDRAULIC — pressurized fluid, (4) PNEUMATIC — compressed air/gas, (5) THERMAL/CHEMICAL — steam, hot water, caustic. PLUS STORED ENERGY: kapasitor charged, pegas terkompresi, fluida bertekanan — wajib release/discharge. Banyak fatal dari stored energy yang dilupakan."
  },
  {
   "type": "theory",
   "q": "Berdasarkan three-point test, urutan yang BENAR…",
   "opts": [
    "Test work point dulu",
    "(1) Test detector di sumber known LIVE, (2) Test di work point (must be DEAD), (3) Re-test detector di sumber known LIVE",
    "Hanya 1 test",
    "Tidak ada urutan"
   ],
   "a": 1,
   "explain": "Three-point test PENTING: detector mungkin rusak/baterai habis tanpa diketahui. Step 1: TEST di sumber known live → confirm detector working (LED+buzzer). Step 2: TEST di work point → harus DEAD. Step 3: RE-TEST di sumber known live → confirm detector STILL working (mungkin rusak antara step 1 dan 2). Hanya setelah triple-zero confirmed, baru mulai kerja."
  },
  {
   "type": "theory",
   "q": "Pekerjaan PDKB (Pekerjaan Dalam Keadaan Bertegangan) PLN termasuk dalam permit…",
   "opts": [
    "Cold work permit",
    "Hot work permit",
    "Tidak butuh permit",
    "PTW khusus PDKB"
   ],
   "a": 1,
   "explain": "PDKB = pekerjaan saat sistem ENERGIZED (tidak di-isolasi) → HOT WORK PERMIT. Risiko TINGGI. Membutuhkan: (1) PERMIT khusus dengan signoff manajemen senior, (2) Tim sertifikasi PDKB level 1/2/3, (3) APD lengkap highest grade, (4) Hot stick + grading ring + insulating mat, (5) Crew minimum 3-4 (leader, executor, observer, safety), (6) Medical fitness recent. Hanya saat tidak bisa de-energize."
  },
  {
   "type": "theory",
   "q": "Pada prosedur removal LOTO, langkah PERTAMA setelah kerja selesai adalah…",
   "opts": [
    "Lepas semua lock",
    "KONFIRMASI pekerjaan benar-benar SELESAI (tools collected, no debris, no pending work)",
    "Energize",
    "Pulang"
   ],
   "a": 1,
   "explain": "Sequence: (1) Konfirmasi work COMPLETE — tidak ada pending, tools collected, (2) Inspeksi area — bersih, no people inside, (3) Notify all affected, (4) Each person removes OWN lock (NEVER somebody else's), (5) Re-energize STEP-BY-STEP + observe normal operation. Setiap step penting — skip = potential accident."
  },
  {
   "type": "theory",
   "q": "Pada step 4 prosedur removal, 'lepas LOCK MASING-MASING', artinya…",
   "opts": [
    "Supervisor lepas semua lock",
    "Setiap pekerja lepas LOCK SENDIRI dengan kunci miliknya — NEVER seseorang lepas lock orang lain (= aturan absolut)",
    "Lepas dengan urutan abjad",
    "Lepas saat sudah pulang"
   ],
   "a": 1,
   "explain": "ATURAN ABSOLUT: NEVER lepas lock orang lain. Pelanggaran = pidana jika ada accident. Setiap pekerja punya kunci unik dan SENDIRI yang lepas lock-nya. Pengecualian (tightly controlled): jika owner tidak available (sakit/pulang), formal LOCK REMOVAL PROCEDURE dengan supervisor + safety officer + dokumentasi. NEVER potong lock sembarangan."
  }
 ],
 "1.10": [
  {
   "type": "theory",
   "q": "Apa kepanjangan P3K?",
   "opts": [
    "Pertolongan Pertama Pada Kecelakaan",
    "Pengaman Pertama Pada Karyawan",
    "Pemeriksaan Periodik Personalia Kerja",
    "Pelatihan Praktek Pekerjaan Konstruksi"
   ],
   "a": 0,
   "explain": "P3K = Pertolongan Pertama Pada Kecelakaan. Diatur oleh Permenakertrans No. 15/2008. Tujuan P3K: menyelamatkan nyawa, mencegah kondisi memburuk, mempercepat penyembuhan, meminimalisir disabilitas. P3K adalah TINDAKAN PERTAMA sebelum bantuan medis profesional tiba."
  },
  {
   "type": "theory",
   "q": "Aturan PALING PENTING saat menemui korban yang masih kontak listrik adalah…",
   "opts": [
    "Langsung tarik korban",
    "JANGAN JADI KORBAN BERIKUTNYA — Putuskan arus dulu, atau gunakan benda non-konduktif",
    "Siram air",
    "Tunggu polisi"
   ],
   "a": 1,
   "explain": "ATURAN ABSOLUT: 'JANGAN JADI KORBAN BERIKUTNYA'. Jika korban masih kontak listrik dan Anda menyentuhnya = Anda juga tersengat. Langkah: (1) Matikan sumber di breaker terdekat, (2) Jika tidak bisa: gunakan benda KERING + NON-KONDUKTIF (kayu, plastik) untuk pisahkan. JANGAN PERNAH kontak langsung dengan tangan kosong."
  },
  {
   "type": "theory",
   "q": "Apa kepanjangan CPR?",
   "opts": [
    "Cardio Pulmonary Resuscitation",
    "Critical Pulse Recovery",
    "Cardiac Pressure Reset",
    "Code Pulmonary Response"
   ],
   "a": 0,
   "explain": "CPR = Cardio Pulmonary Resuscitation (Resusitasi Jantung Paru/RJP). Tindakan kombinasi kompresi dada + bantuan napas untuk korban henti jantung/napas. CPR yang dimulai dalam 4 menit pertama henti jantung dapat melipatgandakan survival rate. Standar terkini: AHA Guidelines 2020."
  },
  {
   "type": "theory",
   "q": "Apa kepanjangan AED?",
   "opts": [
    "Automated External Defibrillator",
    "Automatic Emergency Device",
    "Acute Electrical Defense",
    "Adaptive Energy Delivery"
   ],
   "a": 0,
   "explain": "AED = Automated External Defibrillator. Alat portable yang mendeteksi rhythm jantung abnormal (ventricular fibrillation, VT pulseless) dan memberi shock listrik untuk RESET ritme normal. Dirancang untuk awam — voice prompt panduan tiap langkah. Wajib di tempat publik (mall, bandara, kantor besar) di banyak negara."
  },
  {
   "type": "theory",
   "q": "Urutan DRSABCD primary survey yang BENAR…",
   "opts": [
    "CPR-Danger-Response-Airway-Breathing-Send-Defibrilasi",
    "Danger-Response-Send help-Airway-Breathing-CPR-Defibrilasi",
    "Bebas urutan",
    "Tidak ada urutan baku"
   ],
   "a": 1,
   "explain": "DRSABCD: D-Danger (cek aman?), R-Response (cek respons), S-Send for help (telp 119/118), A-Airway (buka jalan napas), B-Breathing (cek napas 10 detik), C-CPR (kompresi+napas), D-Defibrilation (AED). Standar Australian Resuscitation Council. Versi AHA: BLS algorithm dengan urutan serupa."
  },
  {
   "type": "theory",
   "q": "Rasio kompresi:napas pada CPR dewasa adalah…",
   "opts": [
    "15:2",
    "30:2",
    "5:1",
    "100:5"
   ],
   "a": 1,
   "explain": "RATIO 30:2 untuk CPR DEWASA (single rescuer): 30 kompresi dada lalu 2 napas bantuan. Lakukan 5 siklus (~2 menit) lalu cek nadi. Untuk dua rescuer dewasa: tetap 30:2. Untuk anak (1-puberty) dengan 2 rescuer: 15:2. Untuk bayi: 15:2 (2 rescuer) atau 30:2 (1 rescuer)."
  },
  {
   "type": "theory",
   "q": "Kedalaman kompresi CPR untuk DEWASA adalah…",
   "opts": [
    "1-2 cm",
    "5-6 cm (atau 1/3 kedalaman dada)",
    "10-15 cm",
    "Sedalam mungkin"
   ],
   "a": 1,
   "explain": "Kedalaman kompresi DEWASA: 5-6 cm (≈1/3 anteroposterior chest depth). Anak (1-puberty): 5 cm (1/3 chest depth). Bayi: 4 cm. Allow FULL CHEST RECOIL setelah setiap kompresi (lepaskan tekanan, jangan lean). Kedalaman cukup KRITIS untuk efektivitas — terlalu dangkal = perfusi tidak adekuat, terlalu dalam = trauma."
  },
  {
   "type": "theory",
   "q": "Rate kompresi CPR adalah…",
   "opts": [
    "30-60 per menit",
    "100-120 kompresi per menit",
    "200-300 per menit",
    "Bebas"
   ],
   "a": 1,
   "explain": "Rate KOMPRESI: 100-120 per menit (= 'Stayin' Alive' atau 'Baby Shark' tempo). Rate yang terlalu rendah = perfusi tidak optimal. Terlalu cepat = full recoil tidak terjadi → cardiac filling tidak adekuat. Konsisten 100-120/menit. Total kompresi per cycle 30:2: ~18 detik."
  },
  {
   "type": "theory",
   "q": "Posisi tangan untuk CPR DEWASA adalah…",
   "opts": [
    "Di leher",
    "Lower half of sternum (tengah dada, garis antar puting susu)",
    "Di perut",
    "Di kepala"
   ],
   "a": 1,
   "explain": "Posisi tangan dewasa: TUMIT (heel) dari satu tangan di LOWER HALF OF STERNUM (tengah dada, di garis imajiner antara puting susu). Tangan kedua di atas tangan pertama, jari interlocked atau ekstensi. Lengan LURUS, gunakan berat badan. Bahu vertikal di atas tangan."
  },
  {
   "type": "theory",
   "q": "Cek napas korban dilakukan dalam waktu…",
   "opts": [
    "1 detik",
    "10 detik (look-listen-feel)",
    "1 menit",
    "5 menit"
   ],
   "a": 1,
   "explain": "Cek napas MAKSIMUM 10 detik dengan teknik LOOK-LISTEN-FEEL: LOOK (lihat gerakan dada), LISTEN (dengarkan napas dengan telinga dekat hidung), FEEL (rasakan hembusan napas di pipi). Jika tidak yakin atau napas abnormal (gasping/agonal): mulai CPR. Jangan tunda — agonal breathing = jantung sudah berhenti."
  },
  {
   "type": "theory",
   "q": "AED memberi shock untuk rhythm jantung jenis…",
   "opts": [
    "Asystole (flat line)",
    "VF (Ventricular Fibrillation) atau VT pulseless (Ventricular Tachycardia tanpa nadi)",
    "Bradikardia",
    "Sinus rhythm normal"
   ],
   "a": 1,
   "explain": "AED hanya shock SHOCKABLE RHYTHMS: (1) VF — Ventricular Fibrillation (jantung 'gemetar' tidak terkoordinasi), (2) VT pulseless — Ventricular Tachycardia tanpa pulse. NON-SHOCKABLE: asystole (flat line — tidak bisa direstart dengan shock, hanya CPR + obat), PEA (Pulseless Electrical Activity). AED otomatis analyze — tidak bisa salah shock."
  },
  {
   "type": "theory",
   "q": "Posisi pemasangan PAD AED adalah…",
   "opts": [
    "Di kepala dan kaki",
    "1 di kanan atas dada (di bawah klavikula), 1 di kiri bawah dada (di samping ribcage)",
    "Di perut",
    "Bebas"
   ],
   "a": 1,
   "explain": "Posisi PAD AED untuk DEWASA: PAD 1 di kanan atas dada (di bawah klavikula), PAD 2 di kiri bawah dada (samping/bawah puting kiri, di lateral chest). Tujuan: arus shock melewati JANTUNG. Untuk anak <8 tahun atau <25 kg: pakai PAD anak (lebih kecil) atau PAD dewasa anterior-posterior (depan dada + belakang)."
  },
  {
   "type": "theory",
   "q": "Saat AED 'Analyzing' atau 'Shock Advised', responder harus…",
   "opts": [
    "Lanjut kompresi",
    "JANGAN sentuh korban — clear the patient (tangan, kaki, semua)",
    "Pegang tangan korban",
    "Beri air"
   ],
   "a": 1,
   "explain": "Saat ANALYZE/SHOCK: 'CLEAR!' — semua orang menjauh, JANGAN sentuh korban. Reason: (1) AED analyze butuh signal bersih (gerakan = noise), (2) Saat shock, arus 200-360 J akan mengalir — jika ada kontak, responder ikut tersengat. Verifikasi visual semua orang clear sebelum tekan SHOCK button."
  },
  {
   "type": "theory",
   "q": "Setelah memberi shock, langkah selanjutnya adalah…",
   "opts": [
    "Cek nadi terus",
    "LANJUT CPR 2 menit (5 cycles), AED akan analyze ulang otomatis setelah 2 menit",
    "Berhenti",
    "Beri shock lagi langsung"
   ],
   "a": 1,
   "explain": "POST-SHOCK: LANJUT CPR SEGERA selama 2 menit (5 cycles 30:2). AHA Guidelines 2020: minimize interruption ke kompresi. AED akan re-analyze otomatis setiap 2 menit — saat itulah cek apakah masih shockable. JANGAN cek nadi setelah shock — waste time. Resume CPR immediately."
  },
  {
   "type": "theory",
   "q": "Untuk luka bakar listrik, tindakan PERTAMA setelah amankan dari sumber listrik adalah…",
   "opts": [
    "Beri pasta gigi/mentega",
    "COOL — siram dengan air mengalir suhu kamar selama 20 menit",
    "Pecahkan blister",
    "Tutup dengan kain tebal"
   ],
   "a": 1,
   "explain": "Burn first aid: COOL-COVER-CALL. (1) COOL: air mengalir SUHU KAMAR (TIDAK air es!) 20 menit. Air es vasokonstriksi bikin makin parah, plus risiko hypothermia. (2) COVER: kasa steril longgar, JANGAN pasta gigi/mentega/minyak (infeksi). (3) CALL: ambulans 119 — luka bakar listrik bukan hanya kulit, tapi internal damage organ + risiko aritmia jantung."
  },
  {
   "type": "theory",
   "q": "Recovery position dipakai untuk korban yang…",
   "opts": [
    "Henti napas",
    "Sadar tapi tidak stabil/bingung; atau tidak sadar TAPI MASIH BERNAPAS",
    "Patah tulang punggung",
    "Henti jantung"
   ],
   "a": 1,
   "explain": "RECOVERY POSITION (lateral position): untuk korban TIDAK SADAR TAPI MASIH BERNAPAS. Posisi miring dengan kepala tilted: (1) Mencegah aspirasi muntahan, (2) Menjaga jalan napas terbuka. JANGAN dipakai untuk: trauma tulang belakang (jangan digerakkan), henti napas/jantung (CPR posisi terlentang), korban sadar (biarkan posisi nyaman mereka)."
  },
  {
   "type": "theory",
   "q": "Nomor telepon ambulans di Indonesia adalah…",
   "opts": [
    "110",
    "119 (PSC) atau 118 (PMI)",
    "911",
    "123"
   ],
   "a": 1,
   "explain": "Indonesia emergency: 119 (Public Safety Center / Sehat Indonesiaku — ambulans pemerintah), 118 (PMI — Palang Merah Indonesia ambulans). Plus: 110 (Polisi), 113 (Pemadam Kebakaran), 123 (PLN gangguan listrik), 112 (single emergency number nasional, di sebagian wilayah). Di lokasi spesifik: nomor RS terdekat sebaiknya tertempel di kotak P3K."
  },
  {
   "type": "theory",
   "q": "Penyebab kematian utama dari sengatan listrik adalah…",
   "opts": [
    "Trauma fisik",
    "Fibrilasi ventrikel jantung (50-100 mA cukup)",
    "Demam",
    "Anaphylaxis"
   ],
   "a": 1,
   "explain": "Penyebab UTAMA kematian sengatan listrik: VENTRICULAR FIBRILLATION (VF) — jantung 'gemetar' tidak pumping efektif → otak kekurangan O2 → kematian dalam menit. Threshold VF: 50-100 mA AC (rendah!). Penyebab lain: (2) Henti napas (paralisis otot dada), (3) Luka bakar parah, (4) Trauma sekunder (jatuh dari ketinggian), (5) Aritmia tertunda. CPR + AED adalah lifeline."
  },
  {
   "type": "theory",
   "q": "Setiap MENIT delay defibrilasi pada VF mengurangi survival rate sekitar…",
   "opts": [
    "1%",
    "10% per menit",
    "50%",
    "100%"
   ],
   "a": 1,
   "explain": "TIME IS LIFE: setiap menit tanpa defibrilasi pada VF, survival turun ~10%. Tanpa intervensi, survival rate turun dari ~70% (1 menit) → 0% (>10 menit). Inilah alasan AED HARUS dekat lokasi (golden 4 minutes). Public access defibrillation (PAD) program: AED di mall/bandara/tempat publik. Indonesia masih kurang AED dibanding negara maju — peluang program K3 nasional."
  },
  {
   "type": "theory",
   "q": "CPR rate 110/menit. Untuk 30 kompresi, butuh waktu berapa detik?",
   "opts": [
    "5 detik",
    "16 detik",
    "30 detik",
    "60 detik"
   ],
   "a": 1,
   "explain": "Rate 110/menit = 110/60 ≈ 1,83 kompresi/detik."
  },
  {
   "type": "theory",
   "q": "AED memberi shock 200 J. Berapa watt jika durasi pulse 10 ms?",
   "opts": [
    "2 W",
    "200 W",
    "2.000 W",
    "20.000 W (20 kW)"
   ],
   "a": 3,
   "explain": "P = E/t = 200 J / 0,01 s = 20.000 W = 20 kW."
  },
  {
   "type": "theory",
   "q": "Untuk perusahaan dengan 100 karyawan, jumlah PERSONEL P3K minimum (Permenakertrans 15/2008)?",
   "opts": [
    "1 orang",
    "1 personel per 25-150 karyawan, jadi minimum 1-2 orang",
    "50 orang",
    "Tidak ditentukan"
   ],
   "a": 1,
   "explain": "Permenakertrans 15/2008: rasio personel P3K bersertifikat:"
  },
  {
   "type": "theory",
   "q": "Survival rate VF saat AED diberikan dalam 1 menit ≈ 90%, dalam 5 menit ≈ 50%. Berapa drop per menit?",
   "opts": [
    "5%/menit",
    "10%/menit",
    "20%/menit",
    "40%/menit"
   ],
   "a": 1,
   "explain": "Drop = (90-50)/(5-1) = 40/4 = 10% per menit. Aturan klasik: setiap menit delay defibrilasi = -10% survival. Pada 10 menit: ~0% survival. INI alasan utama PROGRAM PAD (Public Access Defibrillation): AED di lokasi publik agar bystander bisa intervensi sebelum ambulans tiba (response time 8-15 menit)."
  },
  {
   "type": "theory",
   "q": "Investasi AED unit ~ Rp 25-50 juta + maintenance ~ Rp 2 juta/tahun. Untuk gedung 1.000 orang dengan 1 AED, cost per orang per tahun?",
   "opts": [
    "Rp 5.000",
    "Rp 50.000",
    "Rp 500.000",
    "Rp 5 juta"
   ],
   "a": 0,
   "explain": "Asumsi AED Rp 30 juta amortized 10 tahun = Rp 3 juta/tahun + maintenance Rp 2 juta = Rp 5 juta/tahun."
  },
  {
   "type": "theory",
   "q": "Kotak P3K untuk 100 pekerja minimum berisi (Permenakertrans 15/2008): kasa steril 20 lbr, plester 1 rol, perban 4 rol, dst. Berapa kotak P3K minimum?",
   "opts": [
    "1 kotak A",
    "2 kotak B (untuk 100-300 pekerja, minimum 1 kotak B per 100)",
    "10 kotak",
    "Tidak ditentukan"
   ],
   "a": 1,
   "explain": "Permenakertrans 15/2008 — Tabel 1: Kotak A (untuk <25 pekerja), Kotak B (25-100), Kotak C (>100). Untuk 100 pekerja: minimum 1 KOTAK B (atau 1 Kotak C). Rekomendasi: 1 kotak per area kerja yang accessible dalam 3 menit. PLN UP3 dengan banyak unit area: distribusi kotak P3K di tiap kantor unit, gardu utama, kendaraan operasional."
  },
  {
   "type": "theory",
   "q": "Shock AED biphasic biasanya 200 J pertama, 300 J kedua, 360 J ketiga. Rasio energi yang dibutuhkan pria 80 kg vs wanita 60 kg?",
   "opts": [
    "AED otomatis adjust tiap pasien — sama untuk semua adult",
    "80 J vs 60 J",
    "200 J vs 150 J",
    "Beda jauh"
   ],
   "a": 0,
   "explain": "AED modern: ENERGI SAMA untuk semua adult (≥8 tahun atau ≥25 kg). Tidak diadjust per berat — biphasic energy waveform sudah dioptimalkan untuk range 25-150 kg. Untuk anak <8 tahun atau <25 kg: pakai PAD ANAK (energy attenuation ~ 50-75 J via dose attenuator). Beberapa AED model dengan switch dewasa/anak. Fokus: ikuti prompt AED, jangan overthink dosis."
  },
  {
   "type": "theory",
   "q": "Korban luka bakar listrik 25% body surface area (BSA). Cairan IV menurut Parkland Formula = 4 ml × kg × %BSA per 24 jam. Untuk korban 70 kg: berapa cairan dalam 24 jam?",
   "opts": [
    "700 ml",
    "7.000 ml (7 L)",
    "70 L",
    "100 ml"
   ],
   "a": 1,
   "explain": "Parkland Formula: 4 × 70 × 25 = 7.000 ml = 7 L Ringer Lactate dalam 24 jam."
  },
  {
   "type": "theory",
   "q": "Response time ambulans di Indramayu rata-rata 15 menit. Survival rate VF tanpa intervensi sebelum ambulans?",
   "opts": [
    "90%",
    "50%",
    "~5-10%",
    "0%"
   ],
   "a": 2,
   "explain": "Survival rate VF setelah 10+ menit tanpa CPR/AED ≈ 0-10%. Setelah 15 menit ≈ <5%. Inilah PENTINGNYA: (1) BLS bystander intervention DALAM 4 MENIT, (2) AED di lokasi (response time AED bystander < 2 menit), (3) Telp ambulans SEGERA paralel dengan CPR. Bystander CPR meningkatkan survival 2-3× dibanding tunggu ambulans."
  },
  {
   "type": "theory",
   "q": "Pelatihan BLS (Basic Life Support) untuk pekerja PLN — frequency yang direkomendasikan?",
   "opts": [
    "Sekali seumur hidup",
    "AHA standar: re-certify SETIAP 2 TAHUN. Untuk industri high-risk: refresh setahun sekali + drill simulasi 6-bulanan",
    "Setiap 10 tahun",
    "Tidak perlu"
   ],
   "a": 1,
   "explain": "AHA standard BLS certification: VALIDITAS 2 TAHUN. Re-cert wajib karena: (1) Skill DEKAY (tanpa praktek, kompresi dada quality drop dalam 3-6 bulan), (2) Update guidelines (AHA refresh tiap 5 tahun), (3) Confidence build dengan praktek. Untuk industri high-risk (PLN, oil&gas, mining): training tahunan + DRILL 6-bulanan dengan mannequin + scenario. Vendor training: PMI, AHA-licensed providers di Indonesia."
  },
  {
   "type": "theory",
   "q": "Pada Chain of Survival, link KEDUA setelah 'Recognize & Call' adalah…",
   "opts": [
    "Defibrilation",
    "Early CPR",
    "ALS",
    "Hospital care"
   ],
   "a": 1,
   "explain": "Chain of Survival: (1) Recognize & Call, (2) EARLY CPR, (3) Rapid Defibrilation (AED), (4) ALS (Advanced Life Support — ambulans), (5) Post-Cardiac Arrest Care. Setiap link KRITIS — chain only as strong as weakest link. Bystander CPR + AED dalam 4 menit pertama meningkatkan survival 2-3×."
  },
  {
   "type": "theory",
   "q": "Berdasarkan DRSABCD, langkah PERTAMA adalah…",
   "opts": [
    "CPR langsung",
    "D - Danger (cek area aman, jangan jadi korban)",
    "Telp ambulans",
    "Buka airway"
   ],
   "a": 1,
   "explain": "PRIMARY SURVEY DRSABCD step pertama: D - DANGER. Pastikan AREA AMAN sebelum approach korban. Untuk listrik: cek sumber sudah off, no live wires, no fire. Untuk traffic: cek lalu lintas. Untuk gas: cek atmosphere safe. JANGAN JADI KORBAN BERIKUTNYA — fundamental rule of all rescue."
  },
  {
   "type": "theory",
   "q": "Dalam prosedur CPR pada orang DEWASA, posisi tangan yang benar adalah…",
   "opts": [
    "Di leher",
    "Lower half of sternum (tengah dada, garis antar puting susu)",
    "Di perut",
    "Di kepala"
   ],
   "a": 1,
   "explain": "Posisi: TUMIT (heel) tangan di LOWER HALF OF STERNUM — tengah dada, di garis horizontal imajiner antara dua puting susu. Tangan kedua di atas tangan pertama, jari interlocked. Lengan LURUS, bahu vertikal di atas tangan, gunakan berat badan. Untuk anak: 1 atau 2 tangan tergantung ukuran. Untuk bayi: 2 jari atau dua tumb teknik."
  },
  {
   "type": "theory",
   "q": "Berdasarkan 5 langkah AED, setelah PASANG PAD, langkah selanjutnya…",
   "opts": [
    "Langsung shock",
    "ANALISE — AED analyze rhythm, JANGAN sentuh korban",
    "Lepas pad",
    "Tunggu ambulans"
   ],
   "a": 1,
   "explain": "Setelah PAD terpasang, AED OTOMATIS ANALYZE rhythm jantung. SAAT analyze: 'CLEAR!' — semua orang menjauh, JANGAN sentuh korban (gerakan = noise, mengganggu signal). AED akan announce: 'SHOCK ADVISED' atau 'NO SHOCK ADVISED'. Jika shock: 'STAND CLEAR' lalu tekan tombol shock. Setelah shock: LANJUT CPR 2 menit. AED re-analyze setiap 2 menit otomatis."
  },
  {
   "type": "theory",
   "q": "Dalam penanganan luka bakar listrik, tindakan berikut yang BUKAN termasuk pantangan ('jangan') adalah…",
   "opts": [
    "Beri pasta gigi/mentega",
    "Pecahkan blister",
    "COOL dengan air mengalir 20 menit",
    "Beri air es"
   ],
   "a": 2,
   "explain": "C adalah hal yang HARUS DILAKUKAN, bukan jangan. Cool dengan AIR MENGALIR SUHU KAMAR 20 menit = treatment standard. Yang JANGAN: pasta gigi/mentega/minyak (infection), pecah blister (lose protection), lepas pakaian melekat (rip skin), AIR ES (vasokonstriksi makin parah, hypothermia), beri makan/minum (aspirasi). Selalu CALL ambulans untuk luka bakar listrik."
  },
  {
   "type": "theory",
   "q": "Recovery position dipakai untuk korban yang…",
   "opts": [
    "Henti jantung — perlu CPR",
    "TIDAK SADAR TAPI MASIH BERNAPAS — mencegah aspirasi muntahan, jaga airway terbuka",
    "Sadar penuh",
    "Trauma tulang punggung"
   ],
   "a": 1,
   "explain": "RECOVERY POSITION = LATERAL POSITION untuk korban TIDAK SADAR + MASIH BERNAPAS. Posisi miring, kepala tilted, lutut bengkok untuk stability. Tujuan: jaga airway terbuka + cegah aspirasi muntahan. JANGAN dipakai jika: (1) Trauma tulang belakang (jangan move), (2) Henti napas/jantung (CPR posisi terlentang), (3) Korban sadar (biar mereka pilih posisi nyaman)."
  },
  {
   "type": "theory",
   "q": "Item berikut yang TIDAK termasuk isi minimal kotak P3K adalah…",
   "opts": [
    "Plester, kasa steril, perban",
    "Antiseptik, gunting, termometer",
    "Sarung tangan medis, masker, cold pack",
    "Obat resep dokter (antibiotik, opioid)"
   ],
   "a": 3,
   "explain": "Permenakertrans 15/2008: kotak P3K BERISI ITEM DASAR yang aman digunakan tanpa preskripsi medis. Obat resep (antibiotik, opioid, sedatif) BUKAN isi kotak P3K — perlu preskripsi dokter, salah pakai berbahaya. Item P3K standar: dressings (kasa, plester, perban), antiseptik basic (povidone iodine), tools (gunting, pinset), PPE (sarung tangan, masker), supportive (cold pack, termometer), obat dasar (paracetamol, oralit)."
  },
  {
   "type": "theory",
   "q": "Cara BENAR memisahkan korban dari sumber listrik (jika tidak bisa matikan sumber)…",
   "opts": [
    "Tarik dengan tangan kosong",
    "Gunakan benda KERING + NON-KONDUKTIF (kayu kering, plastik, sapu kayu)",
    "Siram dengan air dulu",
    "Tunggu sampai listrik mati sendiri"
   ],
   "a": 1,
   "explain": "Jika sumber tidak bisa di-OFF segera: (1) DIAM, JANGAN PANIK, (2) Gunakan BENDA KERING + NON-KONDUKTIF: gagang sapu kayu, kursi plastik, papan kayu, tali nylon kering, (3) Pisahkan kontak korban dari sumber listrik dari JARAK AMAN, (4) JANGAN gunakan: tangan kosong, benda logam, benda basah. Jika air → spread konduktif. Setelah lepas: cek napas, mulai CPR jika perlu, telp 119."
  },
  {
   "type": "theory",
   "q": "Yang BUKAN bagian dari Chain of Survival adalah…",
   "opts": [
    "Recognize & Call",
    "Early CPR",
    "AED Defibrilation",
    "Pijat refleksi"
   ],
   "a": 3,
   "explain": "Chain of Survival AHA: (1) Recognize & Call EMS, (2) Early CPR, (3) Rapid Defibrillation (AED), (4) ALS (paramedic ambulans), (5) Post-Cardiac Arrest Care (RS). Pijat refleksi BUKAN bagian — itu pengobatan alternatif, tidak terbukti untuk life-threatening cardiac event. Untuk henti jantung, ONLY EVIDENCE-BASED interventions yang menyelamatkan nyawa."
  },
  {
   "type": "theory",
   "q": "Berdasarkan DRSABCD, jika korban TIDAK BERNAPAS, langkah selanjutnya…",
   "opts": [
    "Diam saja",
    "C - CPR (mulai 30 kompresi : 2 napas) + D - pasang AED segera",
    "Beri minum",
    "Tunggu"
   ],
   "a": 1,
   "explain": "Jika cek napas (B) menunjukkan TIDAK BERNAPAS atau napas abnormal (gasping/agonal): segera mulai C - CPR (30 kompresi : 2 napas) + D - Defibrilation (pasang AED ASAP). JANGAN delay untuk cek nadi (kontroversial, sering miss). JANGAN tunggu confirm — tindakan cepat = nyawa diselamatkan. Even kompresi-only CPR (tanpa napas) better than no CPR untuk bystander tanpa training rescue breath."
  }
 ],
 "1.11": [
  {
   "type": "theory",
   "q": "Apa kepanjangan HIRARC?",
   "opts": [
    "Hazard Identification, Risk Assessment & Risk Control",
    "High Risk Area Risk Control",
    "Hazard Inspection Risk Analysis Report Card",
    "Hazardous Industrial Risk Assessment Coordination"
   ],
   "a": 0,
   "explain": "HIRARC = Hazard Identification, Risk Assessment & Risk Control. Framework manajemen risiko K3 yang sistematis. Dianjurkan oleh OHSAS 18001, ISO 45001, Permenaker 5/2018 (SMK3). Tahapan: identify → assess → control → monitor & review (continual improvement)."
  },
  {
   "type": "theory",
   "q": "Apa kepanjangan JSA?",
   "opts": [
    "Job Safety Analysis",
    "Job Site Audit",
    "Joint Safety Authority",
    "Just Sufficient Action"
   ],
   "a": 0,
   "explain": "JSA = Job Safety Analysis (atau JHA — Job Hazard Analysis). Teknik mendecompose pekerjaan ke step-by-step → identifikasi bahaya tiap step → tentukan kontrol/mitigasi. Dilakukan SEBELUM pekerjaan dimulai. Documented dalam form/template. Wajib untuk pekerjaan high-risk seperti listrik."
  },
  {
   "type": "theory",
   "q": "Definisi HAZARD adalah…",
   "opts": [
    "Kecelakaan yang sudah terjadi",
    "Sumber/situasi yang berpotensi menyebabkan kerugian (cedera, sakit, kerusakan, dll)",
    "Hasil akhir investigasi",
    "Sama dengan risk"
   ],
   "a": 1,
   "explain": "HAZARD = sumber/situasi/aktivitas yang berpotensi menyebabkan kerugian. Contoh listrik: konduktor terbuka, panel tidak tergrounding, arc flash potential, kabel rusak, area basah dekat listrik. RISK = LIKELIHOOD × SEVERITY dari hazard tersebut menjadi accident. Hazard ≠ Risk."
  },
  {
   "type": "theory",
   "q": "Risk = Likelihood × Severity. Apa interpretasi 'Likelihood'?",
   "opts": [
    "Berat-ringan kerugian",
    "KEMUNGKINAN/probabilitas hazard menjadi accident (rare → almost certain)",
    "Lokasi accident",
    "Biaya accident"
   ],
   "a": 1,
   "explain": "LIKELIHOOD (probabilitas) = seberapa MUNGKIN hazard menjadi accident. Skala 1-5: (1) Rare — sangat jarang, (2) Unlikely — jarang, (3) Possible — mungkin, (4) Likely — sering, (5) Almost Certain — hampir pasti. Berdasarkan: data historis, kondisi exposure, frequency. SEVERITY = berat-ringan akibat (insignificant → catastrophic)."
  },
  {
   "type": "theory",
   "q": "Risk Matrix 5×5 menghasilkan score 1-25. Score berapa yang dikategorikan EXTREME RISK?",
   "opts": [
    "1-4",
    "5-9",
    "10-16",
    "17-25"
   ],
   "a": 3,
   "explain": "Risk Matrix 5×5 standard:"
  },
  {
   "type": "theory",
   "q": "Hierarki Kontrol Bahaya yang PALING EFEKTIF adalah…",
   "opts": [
    "PPE/APD",
    "ELIMINATION (hilangkan total bahaya)",
    "Administrative Control",
    "Substitution"
   ],
   "a": 1,
   "explain": "Hierarki Kontrol (most effective → least): (1) ELIMINATION — hilangkan bahaya total, (2) SUBSTITUTION — ganti dengan less hazardous, (3) ENGINEERING CONTROL — guard/interlock/isolasi, (4) ADMIN CONTROL — SOP/training/signage, (5) PPE/APD — last line. APD adalah PALING TIDAK EFEKTIF sebagai SOLO control — wajib kombinasi dengan upper-level controls."
  },
  {
   "type": "theory",
   "q": "Contoh ENGINEERING CONTROL untuk bahaya listrik adalah…",
   "opts": [
    "Training pekerja",
    "Pasang ELCB, interlock door panel, guard di moving parts, isolasi rack",
    "Pakai sarung tangan",
    "Brief safety meeting"
   ],
   "a": 1,
   "explain": "ENGINEERING CONTROL listrik: (1) ELCB/RCD untuk proteksi shock, (2) INTERLOCK door — panel tidak bisa dibuka jika energized, (3) GUARD untuk moving parts (motor coupling), (4) ISOLATION RACK untuk panel TM, (5) ARC-RESISTANT SWITCHGEAR (vent atas), (6) REMOTE RACKING untuk closing breaker. Built-in safety design — pekerja tidak bisa salah tanpa effort khusus."
  },
  {
   "type": "theory",
   "q": "Pada JSA, langkah PERTAMA adalah…",
   "opts": [
    "Tulis APD yang dipakai",
    "DECOMPOSE pekerjaan ke step-by-step (langkah-langkah berurutan)",
    "Hitung biaya",
    "Identifikasi pekerja"
   ],
   "a": 1,
   "explain": "JSA process: (1) DECOMPOSE pekerjaan ke 5-15 step berurutan logis, (2) Untuk SETIAP step: identify hazards (apa yang bisa salah?), (3) Untuk SETIAP hazard: tentukan KONTROL/MITIGASI, (4) Review dan approval, (5) Communicate ke pekerja, (6) Implement & monitor. Step decomposition KUNCI — terlalu broad miss hazards, terlalu detail jadi tidak praktis."
  },
  {
   "type": "theory",
   "q": "Bow-Tie Analysis adalah teknik visualisasi yang menampilkan…",
   "opts": [
    "Hanya consequences",
    "THREATS (penyebab) → TOP EVENT (kejadian) → CONSEQUENCES (akibat) dengan PREVENTIVE & MITIGATIVE BARRIERS",
    "Cuma timeline",
    "Hanya budget"
   ],
   "a": 1,
   "explain": "BOW-TIE: visual risk model. KIRI: THREATS (causes) — kondisi yang bisa trigger event. CENTER: TOP EVENT — accident scenario (e.g., 'sengatan listrik'). KANAN: CONSEQUENCES — akibat (fatal, injury, damage). PREVENTIVE BARRIERS (kiri): cegah threat → top event. MITIGATIVE BARRIERS (kanan): kurangi top event → consequences. Multiple barriers = defense in depth."
  },
  {
   "type": "theory",
   "q": "PDCA Cycle dalam K3 berarti…",
   "opts": [
    "Plan-Do-Check-Act",
    "Person-Device-Control-Audit",
    "Process-Document-Communicate-Approve",
    "Public-Distribution-Control-Authority"
   ],
   "a": 0,
   "explain": "PDCA = Plan-Do-Check-Act (Deming Cycle). PLAN: identifikasi risk + buat rencana mitigasi. DO: implementasi kontrol + dokumentasi. CHECK: monitor + audit + measure effectiveness. ACT: corrective action + improve. Loop kontinu. Filosofi ISO 45001 (SMK3): K3 bukan one-time activity, tapi PROSES BERKELANJUTAN improvement."
  },
  {
   "type": "theory",
   "q": "Heinrich's Pyramid (1931) menunjukkan rasio…",
   "opts": [
    "1 fatal : 10 injury : 30 near miss : 600 unsafe acts",
    "1 fatal : 1 injury",
    "Tidak ada rasio",
    "1 fatal : 1.000.000 injuries"
   ],
   "a": 0,
   "explain": "Heinrich's Pyramid (1931): untuk 1 fatal → 10 lost-time injuries → 30 minor injuries → 600 near misses → ribuan at-risk behaviors. UPDATE: Bird's Triangle (1969) memperluas. APLIKASI: focus REPORTING & PREVENTION pada layer bawah (near miss, unsafe acts) → otomatis cegah top fatal. Kultur reporting tanpa hukuman penting untuk surface base of pyramid."
  },
  {
   "type": "theory",
   "q": "Swiss Cheese Model (James Reason) menjelaskan bahwa accident terjadi saat…",
   "opts": [
    "Hanya 1 layer kontrol gagal",
    "HOLES (kelemahan) di MULTIPLE layer pertahanan SEJAJAR / aligned",
    "Tidak ada kontrol sama sekali",
    "Ada keberuntungan buruk"
   ],
   "a": 1,
   "explain": "Swiss Cheese: setiap layer defense (engineering, admin, training, PPE, vigilance) punya HOLES (kelemahan/gap). Accident hanya terjadi saat HOLES SEMUA LAYER ALIGNED — hazard menembus ALL barrier. Implication: (1) MULTIPLE LAYERS lebih aman dari 1 layer kuat, (2) Identifikasi & tutup HOLES di tiap layer, (3) Defense in depth strategy. Banyak fatal accident analisa retrospektif menunjukkan MULTI-LAYER FAILURE."
  },
  {
   "type": "theory",
   "q": "ISO 45001:2018 adalah standar internasional untuk…",
   "opts": [
    "Sistem manajemen kualitas",
    "Occupational Health & Safety Management System (SMK3) — pengganti OHSAS 18001",
    "Sistem manajemen lingkungan",
    "Sistem manajemen finansial"
   ],
   "a": 1,
   "explain": "ISO 45001:2018 = OHS Management System standard, mengganti OHSAS 18001. Indonesia: SMK3 diatur PP 50/2012 + Permenaker 26/2014. ISO 45001 menerapkan High Level Structure (HLS) — kompatibel dengan ISO 9001, 14001. Mensyaratkan: leadership commitment, worker participation, hazard identification, risk assessment, controls, performance evaluation, continual improvement."
  },
  {
   "type": "theory",
   "q": "Pelaporan NEAR MISS dalam budaya K3 yang baik adalah…",
   "opts": [
    "Tidak perlu dilaporkan",
    "WAJIB dilaporkan dan diinvestigasi tanpa hukuman pelapor (Just Culture) — leading indicator untuk cegah accident actual",
    "Hanya jika ada saksi",
    "Hanya yang besar"
   ],
   "a": 1,
   "explain": "NEAR MISS REPORTING fundamental untuk safety culture. Just Culture (no-blame, no-shame): pelapor tidak dihukum (kecuali pelanggaran sengaja/gross negligence). Near miss = leading indicator — predictor accident yang akan datang. 1 fatal preceded oleh 600 near miss (Heinrich). Investigate near miss → fix root cause → cegah escalation. PLN, BUMN, & multinational sudah implement near miss reporting system."
  },
  {
   "type": "theory",
   "q": "Selisih antara 'Inherent Risk' dan 'Residual Risk' adalah…",
   "opts": [
    "Tidak ada bedanya",
    "INHERENT = risiko BAWAAN aktivitas tanpa kontrol; RESIDUAL = risiko TERSISA setelah kontrol diterapkan",
    "Inherent lebih kecil",
    "Residual = future risk"
   ],
   "a": 1,
   "explain": "INHERENT RISK = risiko alami dari aktivitas TANPA kontrol apapun. RESIDUAL RISK = risiko yang TERSISA setelah kontrol diterapkan. Tujuan risk management: TURUNKAN residual ke level acceptable (ALARP — As Low As Reasonably Practicable). Tidak ada zero risk — selalu ada residual. Documented dalam risk register dengan tracking."
  },
  {
   "type": "theory",
   "q": "Untuk pekerjaan listrik dengan risk score 'EXTREME', tindakan yang BENAR adalah…",
   "opts": [
    "Lanjutkan dengan APD ekstra",
    "STOP WORK — review desain, eliminasi/redesign, escalate ke manajemen senior, baru proceed jika acceptable",
    "Tunda 1 hari",
    "Bonus untuk pekerja"
   ],
   "a": 1,
   "explain": "EXTREME risk: STOP-WORK AUTHORITY harus dipakai. Tindakan: (1) STOP WORK segera — semua pekerja keluar area, (2) ESCALATE ke manajemen senior (manager UP3, COO), (3) RE-DESIGN engineering control (eliminasi/substitusi), (4) RE-ASSESS dengan kontrol baru → harus turun ke moderate/low, (5) DOKUMENTASI keputusan + approval, (6) PROCEED hanya setelah residual risk acceptable. NEVER lanjutkan extreme risk dengan only PPE."
  },
  {
   "type": "theory",
   "q": "Toolbox Meeting (Pre-Work Briefing) sebelum pekerjaan listrik membahas…",
   "opts": [
    "Cuaca",
    "Scope kerja, hazard, kontrol, APD checklist, peran masing-masing pekerja, emergency response, communication protocol",
    "Hanya nama pekerja",
    "Tidak perlu meeting"
   ],
   "a": 1,
   "explain": "TOOLBOX MEETING (5-15 menit) wajib sebelum pekerjaan kompleks/risky. Agenda: (1) SCOPE today's work, (2) HAZARDS dari JSA, (3) CONTROLS yang akan diterapkan, (4) APD CHECKLIST, (5) ROLES & responsibilities tiap pekerja, (6) EMERGENCY response (P3K location, AED, evacuation), (7) COMMUNICATION protocol (HT channel, hand signals), (8) Q&A. Documented dengan attendance + sign-off. PLN SOP wajibkan ini sebelum pekerjaan high-risk."
  },
  {
   "type": "theory",
   "q": "Yang TIDAK termasuk hazard listrik adalah…",
   "opts": [
    "Sengatan listrik (electric shock)",
    "Arc flash & arc blast",
    "Luka bakar listrik",
    "Pencemaran udara dari emisi pabrik"
   ],
   "a": 3,
   "explain": "Hazard LISTRIK: shock, arc flash, arc blast, luka bakar (entry+exit), trauma sekunder (jatuh karena reaksi muscular), kebakaran/ledakan, ionisasi atmosfir (ozone). Pencemaran udara emisi pabrik = hazard LINGKUNGAN/KIMIA, bukan listrik (kecuali dari arc flash menghasilkan vapor logam beracun)."
  },
  {
   "type": "theory",
   "q": "Permit-to-Work System dalam HIRARC berfungsi sebagai…",
   "opts": [
    "Beban birokrasi",
    "ADMINISTRATIVE CONTROL untuk pekerjaan high-risk: dokumentasi hazard + control + otorisasi + akuntabilitas",
    "Estetika dokumen",
    "Tidak ada fungsi"
   ],
   "a": 1,
   "explain": "PTW = administrative control kuat: (1) Dokumentasi formal hazard + control measures, (2) OTORISASI dari pemilik aset/safety officer (bukan ad-hoc), (3) AKUNTABILITAS — chain of responsibility, (4) PRE-WORK INSPECTION verified, (5) HANDOVER protocol antar shift, (6) AUDIT TRAIL untuk compliance + investigation. Bukan birokrasi — risk control essential untuk pekerjaan kompleks."
  },
  {
   "type": "theory",
   "q": "Pada Risk Matrix 5×5, jika Likelihood = 3 (Possible) dan Severity = 4 (Major), risk score-nya?",
   "opts": [
    "7 (penjumlahan)",
    "12 (perkalian)",
    "1 (selisih)",
    "0,75 (pembagian)"
   ],
   "a": 1,
   "explain": "Risk Score = Likelihood × Severity = 3 × 4 = 12."
  },
  {
   "type": "theory",
   "q": "Pekerjaan dengan inherent risk 20 (extreme). Setelah pasang ELCB, sarung tangan kelas 3, dan PTW, residual risk turun ke 6. Berapa risk reduction (%)?",
   "opts": [
    "14%",
    "30%",
    "70%",
    "99%"
   ],
   "a": 2,
   "explain": "Risk reduction = (Inherent − Residual) / Inherent × 100%"
  },
  {
   "type": "theory",
   "q": "Pabrik melakukan JSA untuk pekerjaan switching trafo TM 20 kV. Identifikasi 8 step kerja, rata-rata 3 hazard per step. Total hazard yang teridentifikasi?",
   "opts": [
    "8",
    "11",
    "24",
    "100"
   ],
   "a": 2,
   "explain": "Total hazard = 8 step × 3 hazard/step = 24 hazard total. Untuk pekerjaan kompleks 24 hazard adalah realistis. Setiap hazard butuh CONTROL/mitigasi spesifik. Documented dalam JSA sheet dengan struktur: step-hazard-control. Approval supervisor + safety officer."
  },
  {
   "type": "theory",
   "q": "Untuk PT PLN UP3 Indramayu (1.000 pekerja), prediksi accident pertahun via Heinrich's pyramid jika ada 2 fatal/tahun?",
   "opts": [
    "2 lost-time injury",
    "20 LTI, 60 minor injury, 1.200 near miss, ribuan at-risk behavior",
    "0",
    "100.000"
   ],
   "a": 1,
   "explain": "Heinrich rasio: 1 fatal : 10 LTI : 30 minor : 600 near miss. Untuk 2 fatal: 2 × 10 = 20 LTI, 2 × 30 = 60 minor injury, 2 × 600 = 1.200 near miss, ~12.000 at-risk behaviors. ANGKA REAL — banyak yang tidak terlaporkan! Reporting culture penting untuk surface ini → identify trends → fix root cause → cegah escalation."
  },
  {
   "type": "theory",
   "q": "Audit safety mengungkap 80% pekerjaan pakai PTW lengkap (compliant), 20% short-cut. Risk multiplier untuk non-compliant work?",
   "opts": [
    "1× (sama)",
    "5-10× (per studi industri)",
    "100×",
    "0×"
   ],
   "a": 1,
   "explain": "Studi OSHA & industri: pekerjaan tanpa PTW disiplin → risiko fatal 5-10× dibanding dengan PTW. 20% non-compliance bisa tunggu accident. Tindakan: (1) ROOT CAUSE non-compliance: training? availability? supervisor toleransi? rushed work?, (2) ADDRESS sistemik, bukan hukum personal, (3) Target 100% compliance dengan continual improvement."
  },
  {
   "type": "theory",
   "q": "Kontrol level berbeda effectiveness berbeda. Engineering control biasanya 90% effective, admin 70%, PPE 50%. Untuk hazard dengan inherent risk 20, residual setelah ENGINEERING saja?",
   "opts": [
    "18 (10% reduction)",
    "14 (30% reduction)",
    "2 (90% reduction)",
    "0"
   ],
   "a": 2,
   "explain": "Residual = Inherent × (1 − effectiveness) = 20 × (1 − 0,9) = 20 × 0,1 = 2 (LOW)."
  },
  {
   "type": "theory",
   "q": "Frequency Rate (FR) = (Jumlah accident × 1.000.000) / total man-hours. Untuk pabrik dengan 5 LTI dalam 1 juta man-hours, FR-nya?",
   "opts": [
    "0,005",
    "5",
    "1.000",
    "100"
   ],
   "a": 1,
   "explain": "FR = (5 × 1.000.000) / 1.000.000 = 5. Standar FR: world class < 1, baik 1-3, average 3-5, perlu improvement > 5. Indonesia industri rata-rata FR 4-6 (dengan caveat under-reporting). Severity Rate (SR) = (lost days × 1.000.000) / man-hours. Indikator KPI safety. Tracked monthly + reported ke management + Disnaker untuk SMK3 audit."
  },
  {
   "type": "theory",
   "q": "Annual man-hours pabrik PLN UP3 = 1.500 pekerja × 2.000 jam = 3.000.000. Jika ada 6 LTI, FR-nya?",
   "opts": [
    "1",
    "2",
    "6",
    "12"
   ],
   "a": 1,
   "explain": "FR = (6 × 1.000.000) / 3.000.000 = 2."
  },
  {
   "type": "theory",
   "q": "Risk register memiliki 50 risk items dengan distribusi: 5 extreme, 15 high, 20 moderate, 10 low. Berapa % yang TERMASUK PRIORITY (high+extreme)?",
   "opts": [
    "10%",
    "20%",
    "40%",
    "100%"
   ],
   "a": 2,
   "explain": "Priority risk = high + extreme = 15 + 5 = 20 dari 50 = 40%."
  },
  {
   "type": "theory",
   "q": "Dalam metode HIRARC, langkah PERTAMA adalah…",
   "opts": [
    "Risk Control",
    "Hazard Identification",
    "Risk Assessment",
    "Monitor & Review"
   ],
   "a": 1,
   "explain": "Urutan HIRARC: (1) HAZARD IDENTIFICATION — survey + listing potensi bahaya di area/aktivitas, (2) RISK ASSESSMENT — nilai L × S, (3) RISK CONTROL — terapkan kontrol via hierarki, (4) MONITOR & REVIEW — evaluasi periodik + update. Tanpa hazard identification yang lengkap, risk assessment akan miss banyak hal — fundamental bahwa kita tidak bisa kelola apa yang tidak teridentifikasi."
  },
  {
   "type": "theory",
   "q": "Pada Risk Matrix 5×5, score 16 termasuk kategori…",
   "opts": [
    "Low",
    "Moderate",
    "High",
    "Extreme"
   ],
   "a": 2,
   "explain": "Score 16: HIGH (range 10-16). Action: WAJIB dikendalikan, manajemen approval. Kategori standar:"
  },
  {
   "type": "theory",
   "q": "Berdasarkan hierarki kontrol, kontrol PALING EFEKTIF adalah…",
   "opts": [
    "PPE/APD",
    "Elimination (hilangkan total bahaya)",
    "Administrative Control",
    "Engineering Control"
   ],
   "a": 1,
   "explain": "Hierarki MOST → LEAST effective: (1) ELIMINATION — hilangkan total bahaya (e.g., remove the task), (2) SUBSTITUTION — ganti dengan less hazardous (e.g., low voltage tools), (3) ENGINEERING CONTROL — guard, interlock, isolasi, (4) ADMIN CONTROL — SOP, training, signage, (5) PPE/APD — last line. APD adalah PALING TIDAK EFEKTIF sebagai SOLO control — wajib KOMBINASI dengan upper controls. Jangan rely on PPE alone."
  },
  {
   "type": "theory",
   "q": "Template JSA berisi kolom utama…",
   "opts": [
    "Hanya nama pekerja",
    "No, Langkah Pekerjaan, Potensi Bahaya, Kontrol/Mitigasi",
    "Jadwal kerja",
    "Budget"
   ],
   "a": 1,
   "explain": "JSA template kolom utama: (1) NO — urutan, (2) LANGKAH PEKERJAAN — decompose detail, (3) POTENSI BAHAYA — what could go wrong di step ini, (4) KONTROL/MITIGASI — actions untuk eliminate/mitigate. Plus header: pekerjaan, lokasi, tanggal, pelaksana, approver. Sederhana tapi kuat sebagai analisis sistematis."
  },
  {
   "type": "theory",
   "q": "Pada Bow-Tie Analysis, BARRIER di SISI KIRI (antara threats dan top event) berfungsi sebagai…",
   "opts": [
    "Mitigative — kurangi consequences",
    "PREVENTIVE — cegah threats menjadi top event (mencegah accident terjadi)",
    "Eliminasi total",
    "Tidak ada fungsi"
   ],
   "a": 1,
   "explain": "- KIRI (sisi threats → top event): PREVENTIVE BARRIERS — cegah accident terjadi. Contoh: ELCB, LOTO, training, APD pre-check."
  },
  {
   "type": "theory",
   "q": "Pada PDCA cycle, urutan yang BENAR adalah…",
   "opts": [
    "Plan-Do-Check-Act (loop kontinu)",
    "Act-Check-Do-Plan",
    "Bebas urutan",
    "Plan saja"
   ],
   "a": 0,
   "explain": "PDCA = Plan-Do-Check-Act (Deming Cycle): (1) PLAN — identify risk + buat rencana, (2) DO — implementasi + dokumentasi, (3) CHECK — monitor + audit + measure effectiveness, (4) ACT — corrective action + improve, → loop kembali ke PLAN dengan learnings baru. Loop kontinu = continual improvement. Filosofi ISO 45001/SMK3."
  },
  {
   "type": "theory",
   "q": "Berdasarkan Heinrich's Pyramid, untuk mencegah 1 fatal, fokus action di layer mana?",
   "opts": [
    "Hanya level fatal",
    "BAWAH PYRAMID (near miss + at-risk behavior + unsafe acts) — surface dan address sebelum escalate ke fatal",
    "Hanya level injury",
    "Tidak peduli pyramid"
   ],
   "a": 1,
   "explain": "Heinrich's INSIGHT: untuk mencegah 1 FATAL di puncak, fokus REPORTING & PREVENTION di BAWAH PYRAMID (near miss, unsafe acts). Reasoning: (1) Setiap fatal preceded oleh 600+ near miss + ribuan at-risk behaviors, (2) Address near miss = identify hazards SEBELUM accident actual, (3) Surface unsafe acts → coach + corrective action, (4) Build SAFETY CULTURE bottom-up. Industri terbaik: encourage reporting tanpa hukuman, recognize reporters, close-loop action tracking."
  },
  {
   "type": "theory",
   "q": "Berdasarkan Swiss Cheese Model, accident TERJADI saat…",
   "opts": [
    "1 layer kontrol gagal",
    "HOLES (kelemahan) di MULTIPLE layer pertahanan ALIGNED — hazard menembus semua barrier",
    "Tidak ada layer",
    "Layer terlalu kuat"
   ],
   "a": 1,
   "explain": "Swiss Cheese Model (James Reason): setiap layer defense punya HOLES (gaps/weaknesses). Accident HANYA terjadi saat HOLES SEMUA LAYER SEJAJAR/ALIGNED — hazard penetrate ALL barriers. Implication: (1) MULTIPLE LAYERS lebih aman dari 1 layer kuat, (2) IDENTIFY & TUTUP HOLES tiap layer (audit, near miss analysis), (3) DEFENSE IN DEPTH — engineering + admin + training + PPE + vigilance. Jangan rely on single defense."
  }
 ],
 "1.12": [
  {
   "type": "theory",
   "q": "Mengukur tegangan dengan multimeter, probe dipasang…",
   "opts": [
    "SERI dengan beban",
    "PARALEL dengan beban (impedansi multimeter sangat tinggi, ~10 MΩ)",
    "Bebas",
    "Tidak perlu probe"
   ],
   "a": 1,
   "explain": "VOLTMETER → PARALEL ke beban yang diukur. Impedansi voltmeter sangat tinggi (~10 MΩ digital, 20 kΩ/V analog) → arus yang melalui voltmeter SANGAT KECIL → tidak mengganggu rangkaian. Voltase = beda potensial antar 2 titik."
  },
  {
   "type": "theory",
   "q": "Mengukur arus dengan multimeter, probe dipasang…",
   "opts": [
    "PARALEL dengan beban",
    "SERI dengan beban (multimeter jadi bagian dari loop arus, impedansi <1 Ω)",
    "Bebas",
    "Tidak bisa diukur"
   ],
   "a": 1,
   "explain": "AMMETER → SERI dengan beban. Multimeter menjadi BAGIAN DARI LOOP arus. Impedansi ammeter SANGAT RENDAH (<1 Ω) → tidak menambah resistansi signifikan ke rangkaian. WAJIB DISCONNECT KABEL untuk insert ammeter — JANGAN insert paralel (= short circuit). Untuk pengukuran arus tanpa memutus kabel: pakai TANG AMPERE."
  },
  {
   "type": "theory",
   "q": "Tang Ampere (Clamp Meter) berfungsi mengukur arus dengan cara…",
   "opts": [
    "Memutus kabel dan disambung",
    "JEPIT KABEL dengan jaws (tanpa memutus); deteksi medan magnetik di sekitar kabel berdasarkan Hukum Ampere",
    "Tidak bisa mengukur arus",
    "Pakai probe biasa"
   ],
   "a": 1,
   "explain": "Tang Ampere bekerja non-invasive: JEPIT 1 kabel (single conductor) dengan jaws → deteksi medan magnet di sekitar kabel (Hukum Ampere). Untuk AC: induksi current transformer. Untuk DC: hall effect sensor. KEUNTUNGAN: tidak perlu putus kabel, isolasi galvanic, aman untuk arus besar (sampai 1000A+). Penting: hanya 1 conductor di dalam jaws (jangan jepit cable bundle multi-conductor karena sum = 0)."
  },
  {
   "type": "theory",
   "q": "Pada DMM, jack 'COM' (Common) selalu menggunakan probe…",
   "opts": [
    "Merah",
    "Hitam (negative/return)",
    "Hijau",
    "Biru"
   ],
   "a": 1,
   "explain": "KONVENSI UNIVERSAL: COM (Common) = HITAM (negative/return path). Jack lain = MERAH untuk positif: V/Ω/Hz, mA/μA, 10A. Saat measure V: hitam ke COM (referensi negatif), merah ke V jack (probe ke titik positif yang diukur). Polaritas DC akan ditampilkan minus jika probe terbalik."
  },
  {
   "type": "theory",
   "q": "CAT rating multimeter (CAT I/II/III/IV) menunjukkan…",
   "opts": [
    "Akurasi",
    "Kategori instalasi listrik yang aman diukur — semakin tinggi (CAT IV > CAT III), semakin tahan transient surge",
    "Resolusi display",
    "Harga"
   ],
   "a": 1,
   "explain": "CAT (Category Overvoltage) — IEC 61010-1: rating safety untuk transient withstand. CAT I — elektronika low-energy. CAT II — outlet rumah. CAT III — panel distribusi, sub-main. CAT IV — source utama, meter PLN, SUTR. PILIH: CAT rating multimeter ≥ kategori instalasi yang diukur. CAT yang rendah pakai di CAT tinggi = potensi EXPLODE saat transient."
  },
  {
   "type": "theory",
   "q": "Resolusi multimeter '3-1/2 digit' berarti…",
   "opts": [
    "Display 3 angka",
    "Display 3 digit lengkap (0-9) + 1 digit half (0 atau 1) = max count 1.999",
    "Display 3,5 digit",
    "Akurasi 50%"
   ],
   "a": 1,
   "explain": "- 3-1/2 digit = max display 1999 (3 full digit + 1 leading half)"
  },
  {
   "type": "theory",
   "q": "Akurasi DMM dinyatakan sebagai ± (% reading + count digit). Untuk reading 100V dengan akurasi ±(0,5% + 2 count) range 200V, error maksimum?",
   "opts": [
    "± 0,5 V",
    "± 0,7 V",
    "± 5 V",
    "± 10 V"
   ],
   "a": 1,
   "explain": "Error = (0,5% × 100V) + (2 × resolution)."
  },
  {
   "type": "theory",
   "q": "Fungsi 'continuity' (beep) pada DMM digunakan untuk…",
   "opts": [
    "Mengukur tegangan tinggi",
    "Mengecek koneksi/kabel TIDAK PUTUS dengan beep audio jika R < threshold (~50 Ω)",
    "Mengukur frekuensi",
    "Mengukur capacitance"
   ],
   "a": 1,
   "explain": "CONTINUITY mode = mode test dengan BEEP audio jika R rendah (typically <50 Ω). Berguna untuk: cek kabel putus/tersambung, cek fuse blown/OK, cek koneksi ground, cek short circuit (R < 1 Ω). WAJIB pada peralatan DI-OFF + LOTO (fungsi ini kirim small test voltage 0,5-3V). Operator tidak perlu lihat display, fokus probing."
  },
  {
   "type": "theory",
   "q": "Saat akan mengukur tegangan TIDAK DIKETAHUI, set selector ke…",
   "opts": [
    "Range terendah dulu",
    "Range TERTINGGI dulu, lalu turunkan jika diperlukan; atau pakai AUTO-RANGE",
    "Bebas",
    "Tidak perlu set"
   ],
   "a": 1,
   "explain": "PRINSIP SAFETY: range TERTINGGI dulu untuk avoid OVERRANGE damage. Jika reading kelihatan terlalu kecil dengan resolusi rendah, baru turunkan range secara bertahap. AUTO-RANGE multimeter modern handle ini otomatis. Manual range untuk presisi spesifik. Selalu confirm CAT rating multimeter ≥ kategori yang diukur."
  },
  {
   "type": "theory",
   "q": "JANGAN PERNAH lakukan saat menggunakan DMM…",
   "opts": [
    "Pakai sarung tangan",
    "Mengukur tegangan dengan probe di mA jack (= short circuit, fuse blown atau ledakan)",
    "Lihat display",
    "Set selector"
   ],
   "a": 1,
   "explain": "KESALAHAN PALING UMUM + BERBAHAYA: probe di mA jack (low impedance, ~0,5Ω) saat mengukur tegangan = SHORT CIRCUIT via mA shunt → arus huge → fuse blow (jika ada HRC fuse), atau jika tanpa fuse: meter EXPLODE + arc flash + injury operator. Selalu cek selector + jack sebelum sentuh probe ke live. Multimeter modern punya warning beep untuk konfigurasi salah."
  },
  {
   "type": "theory",
   "q": "Untuk mengukur arus AC 50 A pada panel motor, alat yang TEPAT adalah…",
   "opts": [
    "DMM dengan probe seri (perlu putus kabel)",
    "TANG AMPERE (Clamp Meter) — non-invasive, AC range biasanya 10-1000 A",
    "Voltmeter",
    "Ohmmeter"
   ],
   "a": 1,
   "explain": "Untuk arus besar (>10 A) pada peralatan running: TANG AMPERE adalah alat tepat. Non-invasive (tidak perlu putus kabel), aman, isolasi galvanic, akurat. DMM bisa ukur arus tapi terbatas (10A max via direct probe, putus kabel). Tang ampere dengan AC clamp (CT-based): 10-1000 A. AC+DC clamp (Hall effect): 50-2000 A."
  },
  {
   "type": "theory",
   "q": "Pada Tang Ampere, jika 2 kabel (fasa + netral) dijepit bersamaan dalam jaws, hasil pengukuran…",
   "opts": [
    "Sama dengan 1 kabel",
    "NEAR ZERO (fluks magnetik fasa + netral SALING CANCEL — tujuan ELCB)",
    "Dua kali lebih besar",
    "Tidak bisa diukur"
   ],
   "a": 1,
   "explain": "PRINSIP TANG AMPERE: deteksi medan magnet net dari conductor di jaws. Jika hanya 1 kabel: arus mengalir 1 arah → medan terdeteksi. Jika 2 kabel (fasa + netral): arus IN = arus OUT → medan SALING CANCEL → reading near ZERO (kecuali ada arus bocor / leakage). INILAH PRINSIP ELCB / RCBO! Tang ampere bisa dipakai untuk SCREENING leakage current di peralatan dengan menjepit semua conductor (fasa+netral)."
  },
  {
   "type": "theory",
   "q": "Pada DMM, simbol ⏛ atau diode-like di selector berarti…",
   "opts": [
    "Mode tegangan",
    "Diode test mode — ukur V_F dioda forward bias",
    "Mode arus",
    "Continuity"
   ],
   "a": 1,
   "explain": "DIODE TEST mode: kirim small current (~1 mA) ke dioda → display V_F (forward voltage). Reading: Si dioda ~0,5-0,8 V, Ge dioda ~0,2-0,3 V, LED ~1,8-3,5 V (depends warna). Reverse bias: 'OL' (open). Cek: dioda OK forward + reverse OL. Untuk transistor BJT: cek 2 dioda (B-E forward + B-C forward) untuk NPN, kebalikan untuk PNP."
  },
  {
   "type": "theory",
   "q": "Pada peralatan dengan VFD (Variable Frequency Drive), yang mengukur tegangan output dengan multimeter NON-True-RMS akan…",
   "opts": [
    "Memberi reading akurat",
    "Memberi reading SALAH karena VFD output tidak sinusoidal murni — wajib pakai True RMS multimeter atau oscilloscope",
    "Damage motor",
    "Tidak bisa mengukur"
   ],
   "a": 1,
   "explain": "VFD output: PWM modulated waveform — banyak harmonic, tidak sinusoidal murni. Average responding multimeter MISREAD karena assumption salah. True RMS multimeter integrate signal real-time → akurat untuk APAPUN waveform. Untuk troubleshooting industri modern (VFD, UPS, switching PS, LED, dimmer): True RMS WAJIB. Cek tag 'TRUE RMS' atau 'TRMS' di multimeter."
  },
  {
   "type": "theory",
   "q": "DMM 3-1/2 digit pada range 200V. Berapa resolution?",
   "opts": [
    "1 V",
    "0,1 V",
    "0,01 V",
    "0,001 V"
   ],
   "a": 1,
   "explain": "3-1/2 digit max count 1999. Range 200V → smallest increment = 200/1999 ≈ 0,1 V. Reading bentuk 199,9 V (3 angka setelah desimal). Untuk resolusi lebih halus, pindah ke range 20V (jika reading <20V): resolusi 20/1999 ≈ 0,01 V."
  },
  {
   "type": "theory",
   "q": "DMM dengan akurasi ±(0,3% + 2 count) pada range 200V. Reading 150V. Error maksimum?",
   "opts": [
    "± 0,1 V",
    "± 0,65 V",
    "± 1,5 V",
    "± 5 V"
   ],
   "a": 1,
   "explain": "Error = (0,3% × 150) + (2 × 0,1)"
  },
  {
   "type": "theory",
   "q": "Tang ampere True RMS rentang 20 A membaca arus motor 14,3 A. Akurasi alat ±(2% + 5 digit), resolusi 0,1 A. Berapa kesalahan maksimumnya?",
   "opts": [
    "± 0,29 A",
    "± 0,79 A",
    "± 1,5 A",
    "± 5 A"
   ],
   "a": 1,
   "explain": "Kesalahan = 2% × 14,3 A + 5 × 0,1 A = 0,286 + 0,5 = ±0,79 A. Bagian 'digit' dihitung dari resolusi tampilan, sehingga pada rentang besar bagian ini bisa lebih dominan daripada persentasenya.",
   "hint": "Jumlahkan bagian persentase dan bagian digit (digit × resolusi)."
  },
  {
   "type": "theory",
   "q": "DMM impedance input 10 MΩ. Saat ukur V pada R = 1 MΩ, loading effect mengurangi reading sekitar…",
   "opts": [
    "0% (no effect)",
    "~10% (impedance ratio)",
    "~50%",
    "100%"
   ],
   "a": 1,
   "explain": "Loading effect = R_circuit / (R_circuit + R_DMM) × 100%."
  },
  {
   "type": "theory",
   "q": "Sebuah multimeter berkategori CAT III 600 V. Pada rangkaian mana alat itu boleh dipakai?",
   "opts": [
    "Panel distribusi 380 V dan stop kontak rumah 220 V, tetapi tidak boleh pada sisi masuk layanan PLN (CAT IV)",
    "Hanya pada stop kontak rumah 220 V",
    "Semua rangkaian, termasuk sisi masuk layanan PLN",
    "Hanya pada rangkaian elektronika bertegangan rendah"
   ],
   "a": 0,
   "explain": "Alat berkategori lebih tinggi boleh dipakai pada kategori yang lebih rendah, tidak sebaliknya. CAT III 600 V mencakup CAT III, CAT II, dan CAT I sampai 600 V — jadi panel distribusi dan stop kontak rumah aman. Sisi masuk layanan PLN termasuk CAT IV yang transiennya jauh lebih besar dan menuntut alat berperingkat CAT IV.",
   "hint": "Kategori yang lebih tinggi mencakup yang lebih rendah — ke arah mana alat CAT III boleh \"turun\"?"
  },
  {
   "type": "theory",
   "q": "Ammeter shunt internal 100 mΩ. Saat ukur arus 10A, drop tegangan internal ammeter?",
   "opts": [
    "0,1 V (1 V)",
    "1 V",
    "10 V",
    "100 V"
   ],
   "a": 1,
   "explain": "V_drop = I × R_shunt = 10 × 0,1 = 1 V."
  },
  {
   "type": "theory",
   "q": "Tang ampere rentang sensitifitas mengukur arus minimum tergantung resolusi. Range 60A dengan resolusi 0,01A. Berapa minimum arus yang akurat (assuming ±5% akurasi minimum)?",
   "opts": [
    "0,01 A",
    "0,2 A (resolusi × 20)",
    "5 A",
    "60 A"
   ],
   "a": 1,
   "explain": "Rule of thumb: minimum reliable reading ≈ resolusi × 10-50 untuk reasonable accuracy. Untuk 0,01A resolusi: minimum ~0,1-0,5A reading reliable. Di bawah ini, error % menjadi sangat besar (resolution count digit dominan). Untuk arus kecil (mA range): pakai DMM dengan jack mA + putus kabel, atau pakai tang ampere range sensitive (1A range dengan resolusi 0,001A)."
  },
  {
   "type": "theory",
   "q": "Pengukuran resistansi grounding dengan earth tester (mode 3-pole). Reading 4,8 Ω. Standar PUIL ≤ 5 Ω. Apakah pass?",
   "opts": [
    "Tidak — close to limit, perlu improve",
    "PASS — di bawah threshold ≤ 5 Ω, tapi marginal — saran improve untuk margin keselamatan",
    "Tidak relevan",
    "Wajib re-test"
   ],
   "a": 1,
   "explain": "Reading 4,8 Ω PASS standar PUIL ≤ 5 Ω (pelanggan), tapi MARGINAL (96% threshold). Risk: aging soil/dryness/season change bisa naik di atas 5Ω. SARAN: (1) Tambah ground rod untuk improve, (2) Pakai bentonite/GEM, (3) Re-test musim kering, (4) Document trend. Target ideal: ≤ 1 Ω untuk industri, ≤ 0,5 Ω untuk gardu/GI."
  },
  {
   "type": "theory",
   "q": "Untuk PLN UP3 dengan 50 teknisi lapangan, butuh DMM CAT IV 1000V quality (~Rp 5jt/unit). Total investasi alat ukur basic?",
   "opts": [
    "Rp 10 juta",
    "Rp 250 juta (50 × Rp 5jt)",
    "Rp 50 juta",
    "Rp 1 miliar"
   ],
   "a": 1,
   "explain": "Investment alat ukur PLN 50 teknisi:"
  },
  {
   "type": "theory",
   "q": "Continuity test threshold typical 50Ω. Reading 5Ω pada kabel pendek. Interpretasi?",
   "opts": [
    "Kabel rusak",
    "Continuity OK (< 50Ω) — kabel terhubung. Beep audio confirm. R 5Ω untuk kabel pendek normal",
    "Kabel terlalu panjang",
    "Tidak relevan"
   ],
   "a": 1,
   "explain": "Continuity threshold typical 30-50Ω. Reading 5Ω = OK + beep. Kabel pendek (1-10m) dengan R total 1-10Ω normal. Untuk troubleshooting koneksi: (1) Cek beep + reading R rendah = OK, (2) No beep + R tinggi/OL = putus, (3) Reading variable = loose connection. Untuk presisi koneksi grounding (R sangat penting): pakai 4-wire kelvin measurement atau micro-ohmmeter."
  },
  {
   "type": "theory",
   "q": "Tim pemeliharaan melaporkan pembacaan multimeter yang aneh: kabel sudah diputus dari sumber, tetapi multimeter masih menunjukkan puluhan volt. Apa penyebab yang paling mungkin?",
   "opts": [
    "Tegangan hantu (ghost voltage): induksi kapasitif dari kabel bertegangan di dekatnya, yang tertangkap multimeter berimpedansi masukan tinggi",
    "Multimeter pasti rusak",
    "Baterai multimeter lemah",
    "Kabel yang sudah diputus tidak mungkin menunjukkan tegangan"
   ],
   "a": 0,
   "explain": "Kabel yang diputus tetapi berjalan sejajar dengan kabel bertegangan mendapat induksi kapasitif; multimeter dengan impedansi masukan 10 MΩ menangkap tegangan 1–100 V itu. Untuk memastikan, gunakan tester berimpedansi rendah (mode LoZ) yang 'membebani' tegangan hantu hingga hilang, dan tetap verifikasi bahwa semua sumber sudah diisolasi.",
   "hint": "Apa yang terjadi pada dua kabel sejajar jika salah satunya bertegangan?"
  },
  {
   "type": "theory",
   "q": "Pada DMM, jack untuk probe HITAM (negative/return) selalu yang berlabel…",
   "opts": [
    "V/Ω/Hz",
    "COM (Common)",
    "mA",
    "10A"
   ],
   "a": 1,
   "explain": "KONVENSI universal: COM (Common) = HITAM (negative/return). Jack lain semua MERAH untuk positive: V/Ω/Hz (untuk tegangan, resistansi, frekuensi), mA/μA (arus kecil), 10A (arus besar). Setiap pengukuran membutuhkan kombinasi 2 jack: COM + jack yang sesuai fungsi."
  },
  {
   "type": "theory",
   "q": "Untuk mengukur ARUS dengan digital multimeter (DMM), probe dipasang…",
   "opts": [
    "PARALEL ke beban",
    "SERI dengan beban (DMM jadi bagian dari loop arus)",
    "Bebas posisi",
    "Tidak bisa diukur"
   ],
   "a": 1,
   "explain": "AMMETER → SERI dengan beban. DMM impedance untuk arus sangat rendah (~0,1Ω). Insert ke loop arus → arus mengalir lewat DMM → display reading. WAJIB DISCONNECT KABEL untuk insert ammeter. Kalau insert PARALEL = SHORT CIRCUIT (low Z DMM bypass beban) → fuse blown atau meter damage. Untuk arus besar tanpa putus kabel: pakai TANG AMPERE."
  },
  {
   "type": "theory",
   "q": "Tang ampere mengukur arus dengan cara…",
   "opts": [
    "Memutus kabel",
    "Menjepit 1 kabel dengan jaws — deteksi medan magnet (induksi CT untuk AC, Hall effect untuk DC)",
    "Probe biasa",
    "Tidak bisa untuk arus AC"
   ],
   "a": 1,
   "explain": "Tang ampere bekerja non-invasive: jepit 1 kabel dengan jaws → deteksi medan magnet di sekitar kabel (Hukum Ampere). AC: induksi via current transformer (CT) integrated jaws. DC: Hall effect sensor. PENTING: hanya 1 conductor di dalam jaws (jangan multi-conductor — sum cancel). Untuk leakage current: jepit fasa+netral bersamaan → reading = leakage."
  },
  {
   "type": "theory",
   "q": "Berdasarkan CAT rating, untuk mengukur tegangan di SUTR atau meter PLN, multimeter rated minimum…",
   "opts": [
    "CAT I",
    "CAT II",
    "CAT III",
    "CAT IV"
   ],
   "a": 3,
   "explain": "SUTR (Saluran Udara Tegangan Rendah) atau meter PLN = SOURCE (paling dekat dengan sumber utama) = CAT IV. Transient surge possible dari lightning, switching → multimeter butuh withstand 8 kV minimum. CAT IV rating WAJIB. CAT III hanya untuk panel distribusi sub-main (downstream meter)."
  },
  {
   "type": "theory",
   "q": "Untuk mengukur tegangan output VFD (gelombang terdistorsi) dengan AKURAT, dibutuhkan multimeter…",
   "opts": [
    "Average responding (assume sinusoidal)",
    "TRUE RMS (integrate signal real-time, akurat untuk waveform apapun)",
    "Bebas tipe",
    "Hanya analog"
   ],
   "a": 1,
   "explain": "VFD output PWM = highly distorted (banyak harmonic). Average responding MISREAD karena assume sinusoidal. True RMS calculate sqrt(mean(V²)) real-time = akurat untuk APAPUN waveform. Industri modern dengan VFD/UPS/switching PS: WAJIB True RMS. Multimeter dengan tag 'TRMS' atau 'True RMS' (Fluke 87V, 287/289, etc)."
  },
  {
   "type": "theory",
   "q": "Pada prosedur pengukuran V, langkah PERTAMA adalah…",
   "opts": [
    "Sentuhkan probe ke beban langsung",
    "Pasang probe: HITAM ke COM, MERAH ke V/Ω/Hz",
    "Set selector ke A",
    "Tidak ada urutan"
   ],
   "a": 1,
   "explain": "Urutan benar: (1) PASANG PROBE — hitam COM, merah V jack, (2) Set SELECTOR ke V~ (AC) atau V= (DC), (3) Pilih range tertinggi atau auto-range, (4) Sentuhkan probe PARALEL ke beban (probe ke 2 titik antar mana V dibaca), (5) Baca display, (6) Selesai: lepas probe + set OFF. JANGAN: probe di mA jack untuk V (= short circuit, meter explode!)."
  },
  {
   "type": "theory",
   "q": "Pada multimeter, simbol 'V~' di selector berarti…",
   "opts": [
    "Voltage AC (alternating current)",
    "Voltage DC",
    "Variable voltage",
    "Voltage out"
   ],
   "a": 0,
   "explain": "Simbol selector multimeter:"
  }
 ],
 "1.13": [
  {
   "type": "pg",
   "q": "Besaran apa yang diukur oleh megger (insulation tester)?",
   "opts": [
    "Tahanan konduktor",
    "Tahanan isolasi antara konduktor dan ground atau antar konduktor",
    "Tegangan",
    "Arus"
   ],
   "a": 1,
   "explain": "Megger = megohmmeter. Inject tegangan DC tinggi (500V/1000V/2500V/5000V) → ukur arus kecil yang lewat isolasi → hitung R_iso dalam MΩ/GΩ."
  },
  {
   "type": "pg",
   "q": "Berapa tegangan uji megger yang standar dipakai untuk instalasi tegangan rendah 230 V?",
   "opts": [
    "100V",
    "500V",
    "2500V",
    "10kV"
   ],
   "a": 1,
   "explain": "PUIL 2011 / IEC 60364: untuk 230V LV pakai test 500V DC. Sistem TT/TN-S. Untuk HV (6-20kV) pakai 2500V/5000V DC megger."
  },
  {
   "type": "pg",
   "q": "Menurut PUIL, berapa resistansi isolasi minimum yang masih bisa diterima untuk instalasi 230 V?",
   "opts": [
    "100 Ω",
    "1000 Ω",
    "0.5 MΩ (minimal) - 1 MΩ (acceptable)",
    "100 MΩ"
   ],
   "a": 2,
   "explain": "PUIL 2011: minimum 0.5 MΩ untuk instalasi LV baru. Best practice: ≥1 MΩ. Lebih rendah = insulasi rusak/damp. Trend over time penting (degradation)."
  },
  {
   "type": "calc",
   "calc": "R = V/I",
   "q": "Megger diuji pada 500 V dan arus bocor yang terbaca 2 μA. Berapa resistansi isolasinya?",
   "opts": [
    "250 kΩ",
    "250 MΩ",
    "1 GΩ",
    "2 TΩ"
   ],
   "a": 1,
   "explain": "R = 500/2×10⁻⁶ = 2.5 × 10⁸ = 250 MΩ. Excellent untuk LV residential. Rule of thumb: 1 MΩ per kV operating voltage minimum."
  },
  {
   "type": "pg",
   "q": "Dari perbandingan dua pembacaan megger yang mana Polarization Index (PI) dihitung?",
   "opts": [
    "Arus peak / average",
    "R isolasi at 10 menit / R at 1 menit",
    "Voltage / Current",
    "Time constant"
   ],
   "a": 1,
   "explain": "PI = R₁₀ / R₁. PI >2 = isolasi good (trending meningkat = dry). PI <1.5 = basah/terkontaminasi. Test 10 menit dengan megger 500V-5000V."
  },
  {
   "type": "pg",
   "q": "Dielectric Absorption Ratio (DAR) dihitung dari perbandingan dua pembacaan megger yang mana?",
   "opts": [
    "R at 60 detik / R at 30 detik",
    "Luas area",
    "Konstanta material",
    "Angka random"
   ],
   "a": 0,
   "explain": "DAR = R₆₀ / R₃₀. Quick test (1 menit), alternatif PI. DAR >1.4 acceptable, >1.6 good. Cocok untuk field test cepat."
  },
  {
   "type": "tf",
   "q": "Sebelum pakai megger, kabel yang mau di-test HARUS di-discharge (disconnect & grounded dulu).",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Step: (1) isolasi dari sumber, (2) discharge dengan grounding (≥5 menit untuk MV cable), (3) verifikasi voltmeter 0V, (4) baru test. After test: discharge lagi."
  },
  {
   "type": "case",
   "caseText": "Megger 1000V di motor 3-fasa 380V: R isolasi winding-to-ground: 0.3 MΩ (< 1 MΩ PUIL). Motor masih bisa start tapi trip thermal overload.",
   "q": "Uji megger pada belitan sebuah motor menunjukkan resistansi isolasi di bawah 1 MΩ. Apa diagnosis dan tindakan yang tepat?",
   "opts": [
    "Normal, lanjut pakai",
    "Insulasi degraded (kelembapan, aging, kontaminasi) → dry-out atau rewind",
    "MCB rusak",
    "Sumber daya kurang"
   ],
   "a": 1,
   "explain": "R_iso < 1 MΩ = kritis. Kemungkinan: moisture (pabrik lembap), contamination (dust + oil), aging (>20 thn), atau winding fault incipient. Action: (1) dry-out heating, (2) PI test → evaluasi, (3) kalau gagal, rewind."
  },
  {
   "type": "pg",
   "q": "Bagaimana pengaruh kenaikan suhu terhadap nilai resistansi isolasi?",
   "opts": [
    "Tidak ada",
    "R turun saat T naik (10°C naik → R bisa turun 50%)",
    "R naik saat T naik",
    "Acak"
   ],
   "a": 1,
   "explain": "Insulation negative temp coeff: naik 10°C → R turun ~50%. Reading harus dinormalize ke 20°C/40°C (depending standard). IEEE 43 tabel konversi."
  },
  {
   "type": "calc",
   "calc": "R_min = (kV + 1) MΩ (IEEE)",
   "q": "Trafo 11 kV diuji megger 1.000 V dan terbaca 200 MΩ. Dengan acuan minimum (tegangan nominal dalam kV + 1) MΩ, apakah nilainya memenuhi?",
   "opts": [
    "Memenuhi — batas minimumnya 12 MΩ",
    "Gagal — harus di atas 100 MΩ",
    "Gagal — harus di atas 500 MΩ",
    "Tidak dapat disimpulkan"
   ],
   "a": 0,
   "explain": "Aturan praktis IEEE: R_min = (kV + 1) MΩ = 11 + 1 = 12 MΩ. Pembacaan 200 MΩ jauh di atasnya, sehingga isolasi trafo dalam kondisi sangat baik.",
   "hint": "Hitung (11 + 1) MΩ lalu bandingkan dengan 200 MΩ."
  },
  {
   "type": "pg",
   "q": "Kapan pengujian tahanan isolasi (megger) wajib dilakukan pada sebuah instalasi?",
   "opts": [
    "Hanya saat komisioning instalasi baru",
    "Saat komisioning, setelah perbaikan besar, dan pada pemeliharaan berkala",
    "Hanya setelah terjadi gangguan",
    "Hanya jika diminta perusahaan asuransi"
   ],
   "a": 1,
   "explain": "Pengujian dilakukan saat komisioning (nilai acuan), setelah perbaikan pasca gangguan, pada jadwal pemeliharaan berkala, saat penerimaan barang, dan sebelum LOTO dilepas. Hasilnya dicatat agar trennya bisa dibandingkan.",
   "hint": "Isolasi menua — cukupkah diuji sekali seumur hidup instalasi?"
  },
  {
   "type": "pg",
   "q": "Apa fungsi terminal guard pada megger berakurasi tinggi?",
   "opts": [
    "Dekorasi",
    "Guard against surface leakage current (di luar bulk resistance) untuk pengukuran R tinggi akurat",
    "Extra ground",
    "Display"
   ],
   "a": 1,
   "explain": "Guard electrode: terminal ketiga yang intercept surface leakage (film kelembapan, kontaminasi) → arus tidak lewat meter → R bulk akurat. Penting untuk R > GΩ measurement."
  },
  {
   "type": "svg",
   "svg": "<svg viewBox='0 0 340 160' xmlns='http://www.w3.org/2000/svg'><rect x='30' y='40' width='120' height='80' fill='#1a1d2e' stroke='#c9a96e' stroke-width='2' rx='8'/><text x='90' y='65' text-anchor='middle' font-family='Georgia' font-size='13' fill='#c9a96e' font-weight='700'>MEGGER</text><text x='90' y='85' text-anchor='middle' font-family='Courier' font-size='18' fill='#c9a96e'>250 MΩ</text><text x='90' y='105' text-anchor='middle' font-family='Georgia' font-size='10' fill='white'>500V DC</text><line x1='150' y1='60' x2='200' y2='60' stroke='#c9a96e' stroke-width='2'/><line x1='150' y1='100' x2='200' y2='100' stroke='#1a1d2e' stroke-width='2'/><text x='175' y='55' text-anchor='middle' font-family='Georgia' font-size='10' fill='#c9a96e'>+</text><text x='175' y='115' text-anchor='middle' font-family='Georgia' font-size='10' fill='#1a1d2e'>−(Earth)</text><rect x='200' y='50' width='120' height='60' fill='#c9a96e' opacity='0.15' stroke='#1a1d2e' stroke-width='2'/><text x='260' y='75' text-anchor='middle' font-family='Georgia' font-size='12' fill='#1a1d2e'>Instalasi</text><text x='260' y='90' text-anchor='middle' font-family='Georgia' font-size='11' fill='#1a1d2e' font-style='italic'>(de-energized)</text></svg>",
   "q": "Uji megger 500 V pada instalasi 230 V menghasilkan pembacaan 250 MΩ. Bagaimana menilai hasil itu?",
   "opts": [
    "Gagal (< 1 MΩ min)",
    "Excellent (>> minimum PUIL 0.5 MΩ)",
    "Minimum OK",
    "Tidak terukur"
   ],
   "a": 1,
   "explain": "250 MΩ >> 0.5 MΩ PUIL minimum. Excellent state. Simpan data untuk trend baseline — monitoring degradasi over time."
  },
  {
   "type": "pg",
   "q": "Berapa tegangan uji megger yang dipakai untuk menguji isolasi kabel tegangan menengah 20 kV?",
   "opts": [
    "500V",
    "1000V",
    "2500V",
    "5000V"
   ],
   "a": 2,
   "explain": "IEEE/IEC: untuk rated 20 kV pakai test 2500V (atau 5000V). Tidak boleh test dengan V lebih tinggi dari test voltage HiPot factory (bisa damage)."
  },
  {
   "type": "tf",
   "q": "Pembacaan megger yang tetap datar (tidak naik) selama pengujian 10 menit menandakan isolasi dalam kondisi baik.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Isolasi yang baik menunjukkan nilai yang naik seiring waktu karena polarisasi. Nilai yang datar atau turun menandakan isolasi basah, terkontaminasi, atau rusak. Indeks polarisasi (PI = R₁₀ menit / R₁ menit) yang normal berkisar 2–4; PI di bawah 1 berarti buruk.",
   "hint": "Apa yang terjadi pada pembacaan isolasi sehat jika tegangan uji dipertahankan lebih lama?"
  },
  {
   "type": "pg",
   "q": "Apa perbedaan utama antara uji Hipot (High Potential) dan uji resistansi isolasi?",
   "opts": [
    "Hipot AC/DC tegangan sangat tinggi untuk proof test breakdown. Megger DC lower untuk measure R.",
    "Sama",
    "Megger lebih tinggi",
    "Tidak ada beda"
   ],
   "a": 0,
   "explain": "HiPot: destructive/proof test (bila isolasi marginal akan breakdown). Megger: non-destructive measurement of existing R. Factory biasanya pakai HiPot. Field rutinnya megger."
  },
  {
   "type": "case",
   "caseText": "Generator 1 MVA, 6.6 kV. Megger test 2500V: R isolasi = 50 MΩ saat 30°C. Evaluasi:",
   "q": "Mesin putar 6,6 kV diuji megger pada suhu 30 °C dan terbaca 50 MΩ. Menurut IEEE 43, bagaimana menilai hasil itu?",
   "opts": [
    "OK, well above threshold",
    "Gagal karena terlalu tinggi",
    "Marginal, perlu konfirmasi dgn PI",
    "Tidak bisa dievaluasi"
   ],
   "a": 2,
   "explain": "IEEE 43 R_min ~ (6.6+1)×1.25 (correction 30°C→20°C) = ~9.5 MΩ minimum. 50 MΩ OK secara number, TAPI untuk mesin rotating critical tidak cukup — perlu PI test. PI > 2 = acceptable."
  },
  {
   "type": "pg",
   "q": "Bolehkah megger dipakai untuk melakukan uji spike overvoltage?",
   "opts": [
    "Bahaya",
    "Tidak direkomendasi — megger bukan untuk over-voltage stress",
    "Setiap minggu",
    "Standard practice"
   ],
   "a": 1,
   "explain": "Jangan over-stress dengan megger — pakai untuk R measurement only. Stress test pakai HiPot factory atau VLF (Very Low Freq) untuk kabel."
  },
  {
   "type": "pg",
   "q": "Pada uji megger yang normal, arus bocor yang terbaca berada di kisaran berapa?",
   "opts": [
    "Ampere",
    "Milliampere",
    "Microampere sampai nanoampere",
    "Tidak ada"
   ],
   "a": 2,
   "explain": "R isolasi tinggi → I = V/R kecil. Contoh: 500V/250MΩ = 2μA. Megger sensitivity nA - μA range."
  },
  {
   "type": "pg",
   "q": "Faktor lingkungan apa yang paling besar pengaruhnya terhadap kualitas isolasi listrik?",
   "opts": [
    "Cahaya matahari",
    "Kelembapan (moisture) & kontaminasi",
    "Angin",
    "Suara"
   ],
   "a": 1,
   "explain": "Moisture = musuh #1. Surface tracking, dielectric degradation, breakdown lower. Kontaminasi (debu, oli, salt spray) trigger tracking. Dry + clean = long life."
  },
  {
   "type": "calc",
   "calc": "R spesifik (MΩ·km)",
   "q": "Kabel XLPE 20 kV sepanjang 500 m diuji megger 2.500 V dan terbaca 10 GΩ. Berapa resistansi isolasi per satuan panjangnya?",
   "opts": [
    "5 MΩ·km",
    "5 GΩ·km",
    "20 GΩ·km",
    "Tidak bisa dihitung"
   ],
   "a": 1,
   "explain": "R dikalikan L agar per km. Kabel panjang R turun (parallel kondensor). 10 GΩ × 0.5 km = 5 GΩ·km (dibalik untuk normalize). Cable length factor harus diperhitungkan."
  },
  {
   "type": "tf",
   "q": "Megger bisa digunakan pada kabel yang tidak terhubung ke apapun — asal dua ujung kabel sendiri yang ditest.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Test: satu probe ke konduktor, yang lain ke shield/armour/earth. Atau inter-conductor test (fasa ke fasa). Bentuk umum acceptance test cable baru."
  },
  {
   "type": "pg",
   "q": "Setelah diuji megger 5.000 V DC, berapa lama kabel tegangan menengah harus dibumikan untuk membuang muatan sisanya?",
   "opts": [
    "Segera",
    "≥ 4-5× durasi test, minimum 5 menit dengan grounding stick",
    "Beberapa detik",
    "1 hari"
   ],
   "a": 1,
   "explain": "Stored charge di dielektrik panjang release time. Safety: ground stick clamp selama minimum 5 menit atau 4× test duration, whichever longer. Bahaya: residual charge bisa fatal."
  }
 ],
 "1.14": [
  {
   "type": "pg",
   "q": "Besaran apa yang diukur oleh earth tester?",
   "opts": [
    "Tahanan tanah terhadap listrik (ground resistance)",
    "Tegangan tanah",
    "Arus tanah",
    "Salinitas tanah"
   ],
   "a": 0,
   "explain": "Earth tester (grounding tester): inject arus AC, ukur tegangan jatuh, hitung R_ground. Satuan Ω. Kritikal untuk safety grounding."
  },
  {
   "type": "pg",
   "q": "Menurut PUIL 2011, berapa batas maksimum tahanan pentanahan untuk instalasi umum?",
   "opts": [
    "0.5 Ω",
    "5 Ω",
    "50 Ω",
    "500 Ω"
   ],
   "a": 1,
   "explain": "PUIL 2011 pasal 3: R_ground ≤ 5 Ω untuk sistem pentanahan umum. Untuk tempat khusus (rumah sakit, substation): lebih rendah 1-2 Ω."
  },
  {
   "type": "calc",
   "calc": "R = V/I",
   "q": "Pada uji pentanahan, arus 1 A diinjeksikan dan beda tegangan antara probe P dan E terbaca 3,5 V. Berapa resistansi pentanahannya?",
   "opts": [
    "0.35 Ω",
    "3.5 Ω",
    "35 Ω",
    "350 Ω"
   ],
   "a": 1,
   "explain": "R = 3.5/1 = 3.5 Ω. Di bawah batas PUIL 5 Ω. Acceptable untuk sistem umum. Target kualitas: < 2 Ω."
  },
  {
   "type": "pg",
   "q": "Pada metode 62%, berapa jarak minimum antara probe arus (C) dan elektrode yang sedang diuji (E)?",
   "opts": [
    "1 meter",
    "10-30 meter (tergantung size grounding)",
    "1 km",
    "Tidak ada aturan"
   ],
   "a": 1,
   "explain": "Untuk single rod: C pada 20-30m, P pada 62% × jarak EC = 12-18m. Untuk grid besar (substation): jauhkan hingga 100-400m agar hasil akurat (keluar dari zona pengaruh)."
  },
  {
   "type": "svg",
   "svg": "<svg viewBox='0 0 380 160' xmlns='http://www.w3.org/2000/svg'><line x1='30' y1='120' x2='350' y2='120' stroke='#8a6d3d' stroke-width='3'/><rect x='40' y='80' width='6' height='40' fill='#1a1d2e'/><text x='43' y='75' text-anchor='middle' font-family='Georgia' font-size='11' fill='#1a1d2e' font-weight='700'>E</text><text x='43' y='140' text-anchor='middle' font-family='Georgia' font-size='10' fill='#1a1d2e'>Test</text><rect x='180' y='90' width='4' height='30' fill='#c9a96e'/><text x='182' y='85' text-anchor='middle' font-family='Georgia' font-size='11' fill='#c9a96e' font-weight='700'>P</text><text x='182' y='145' text-anchor='middle' font-family='Georgia' font-size='10' fill='#1a1d2e'>62%</text><rect x='310' y='90' width='4' height='30' fill='#1a1d2e'/><text x='312' y='85' text-anchor='middle' font-family='Georgia' font-size='11' fill='#1a1d2e' font-weight='700'>C</text><text x='312' y='145' text-anchor='middle' font-family='Georgia' font-size='10' fill='#1a1d2e'>100%</text><line x1='43' y1='55' x2='312' y2='55' stroke='#c9a96e' stroke-width='1.5' stroke-dasharray='3,2'/><text x='175' y='45' text-anchor='middle' font-family='Georgia' font-size='11' fill='#c9a96e'>D (misal: 20 m)</text><line x1='43' y1='40' x2='182' y2='40' stroke='#1a1d2e' stroke-width='1.5'/><text x='110' y='30' text-anchor='middle' font-family='Georgia' font-size='10' fill='#1a1d2e'>0.62 × D</text></svg>",
   "q": "Pada metode Fall-of-Potential, di posisi mana probe potensial (P) harus ditempatkan?",
   "opts": [
    "Dekat E (10% jarak)",
    "Pada 62% jarak EC dari E",
    "Di tengah-tengah (50%)",
    "Bebas"
   ],
   "a": 1,
   "explain": "Metode 62% (IEEE 81): posisi optimal P di 62% × jarak EC dari E. Pada posisi ini pengaruh tegangan C minimal → R_true measurement."
  },
  {
   "type": "pg",
   "q": "Bagaimana prinsip kerja clamp-on earth tester yang tidak memerlukan probe tambahan?",
   "opts": [
    "Sama dengan 3-pin",
    "Inject + sensing via clamp pada konduktor grounding (butuh return path via lingkungan grounding)",
    "Tidak pakai arus",
    "Ukur tegangan"
   ],
   "a": 1,
   "explain": "Clamp-on: pakai 2 coil (inject + sense) dalam 1 clamp. Mengukur loop resistance grounding ke neighboring grounds. Cepat tapi butuh multiple ground points terhubung (urban/industrial ok, rural tunggal → tidak akurat)."
  },
  {
   "type": "tf",
   "q": "Tahanan tanah bervariasi dengan musim — lebih rendah saat hujan, tinggi saat kering.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Soil resistivity ρ berubah: basah hujan = rendah (mineral terlarut), kering = tinggi. Best practice: test di musim kering (worst case). Monitor seasonal, buat rekaman."
  },
  {
   "type": "pg",
   "q": "Apa saja cara yang bisa dipakai untuk menurunkan tahanan pentanahan yang terlalu tinggi?",
   "opts": [
    "Tambah elektroda paralel (multiple rods)",
    "Ground enhancement chemical (bentonit, GEM)",
    "Elektroda lebih panjang/dalam",
    "Semua di atas"
   ],
   "a": 3,
   "explain": "Strategies: (1) parallel rods 3m apart (diminishing return), (2) longer rod (deeper to wet soil), (3) chemical enhancement (bentonite, Erico GEM), (4) grid/mesh, (5) water treatment (terbatas)."
  },
  {
   "type": "pg",
   "q": "Resistivitas tanah sekitar 5.000 Ω·m pada batuan kering dan sekitar 30 Ω·m pada lempung basah. Apa pengaruh perbedaan itu?",
   "opts": [
    "Tidak ada",
    "Desain grounding: area dengan ρ tinggi butuh deep rod / enhancement",
    "Hanya temperatur",
    "Kelembapan"
   ],
   "a": 1,
   "explain": "Soil ρ = basis desain. Wenner 4-pin test dapat ρ vs depth. Desain sesuai: batuan → deep rod/grid, clay → shallow rod OK. ρ berpengaruh langsung ke R_ground yang achievable."
  },
  {
   "type": "case",
   "caseText": "Teknisi install ground rod 1.5m (single) di lokasi berbatuan Indramayu. Hasil earth test: 12 Ω (> PUIL 5 Ω).",
   "q": "Tahanan pentanahan sebuah instalasi terukur 12 Ω, sedangkan syaratnya di bawah 5 Ω. Perbaikan apa yang paling efektif?",
   "opts": [
    "Pasrah saja",
    "Ground enhancement: (a) tambah 2-3 rod paralel 3m apart, (b) rod lebih panjang/dalam, (c) bentonite/GEM backfill",
    "Cat rod emas",
    "Pindah lokasi"
   ],
   "a": 1,
   "explain": "Reduction plan: (1) paralel rod 3m apart → R turun ~40%, (2) rod lebih panjang ke clay/water table → R turun signifikan, (3) bentonite (clay absorbent) kurangi ρ lokal. Kombinasi bisa turun 12 → <3 Ω."
  },
  {
   "type": "pg",
   "q": "Tegangan sentuh dan tegangan langkah timbul sebagai akibat dari apa?",
   "opts": [
    "Grounding sempurna",
    "Ground rise potential (GPR) saat fault — tegangan tanah di sekitar ground electrode",
    "AC normal",
    "Korslet"
   ],
   "a": 1,
   "explain": "Saat fault, arus besar mengalir ke tanah via grounding → potensi tanah naik. Touch V (tangan-kaki) & step V (langkah) → bisa fatal. IEEE 80 standar desain."
  },
  {
   "type": "calc",
   "calc": "GPR = I × R",
   "q": "Gardu induk mengalami arus gangguan 5.000 A dengan resistansi pentanahan 1 Ω. Berapa Ground Rise Potential (GPR) yang timbul?",
   "opts": [
    "500 V",
    "5000 V",
    "50 V",
    "50000 V"
   ],
   "a": 1,
   "explain": "GPR = 5000 × 1 = 5000V. Harus < safe touch voltage (biasanya 200-400V). Solusi: turunkan R_ground (grid design), atau fast-trip protection (< 0.5s)."
  },
  {
   "type": "tf",
   "q": "Pentanahan TN-S (terminal N dan PE terpisah dari sumber) lebih aman daripada TN-C (netral + PE dalam 1 konduktor).",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. TN-S: ada jalur PE dedicated → arus fault lewat PE (bukan netral). TN-C: risk of PEN break → casing peralatan menjadi fasa hidup. Modern install = TN-S atau TN-C-S (dipisah di distribution board)."
  },
  {
   "type": "pg",
   "q": "Sistem pentanahan gardu induk 150 kV umumnya berbentuk apa?",
   "opts": [
    "1 ground rod",
    "Ground grid (mesh konduktor tembaga besar + banyak rod) untuk menurunkan R + smooth potential distribution",
    "Tidak ada grounding",
    "Koin di tanah"
   ],
   "a": 1,
   "explain": "Substation: grid 50-70mm² copper conductor, mesh spacing 3-10m, rod 3-10m deep di intersection, crusher rock surface (resistivity tinggi untuk insulate kaki). Design per IEEE 80. R < 1 Ω target."
  },
  {
   "type": "pg",
   "q": "SPD (Surge Protection Device) tidak akan bekerja tanpa adanya apa?",
   "opts": [
    "Grounding yang baik",
    "Fuse",
    "Breaker",
    "Kapasitor"
   ],
   "a": 0,
   "explain": "SPD shunt surge current ke ground. Tanpa good ground (R rendah), surge tidak bisa dibuang → SPD tidak efektif. Seperti jalan tol tanpa exit."
  },
  {
   "type": "pg",
   "q": "Pada frekuensi berapa earth tester umumnya melakukan pengukuran?",
   "opts": [
    "DC",
    "50 Hz (sama dengan PLN)",
    "Off-frequency (biasanya 128 Hz atau switched DC) untuk hindari interferensi grid",
    "10 MHz"
   ],
   "a": 2,
   "explain": "Grid 50/60 Hz noise di tanah. Modern tester pakai frekuensi lain (128 Hz, 270 Hz, atau pulsed DC) dengan filter untuk reject 50/60 Hz interference. Hasil lebih accurate."
  },
  {
   "type": "case",
   "caseText": "Di area pabrik kimia, engineer lihat sparking di chassis motor saat hujan. Earth test motor: 25 Ω (> 5 Ω).",
   "q": "Bodi sebuah motor memercikkan bunga api saat disentuh alat ukur. Apa analisis dan perbaikannya?",
   "opts": [
    "Normal",
    "Bonding/grounding motor rusak/korosi — cek kabel ground motor, check continuity, improve rod",
    "MCB rusak",
    "Motor rusak"
   ],
   "a": 1,
   "explain": "Sparking casing = ada tegangan diference dengan ground → korosi/putus koneksi ground konduktor. Fix: (1) visual inspect grounding cable, (2) Ductor test (low-R measure), (3) re-terminate, (4) check rod resistivity. Safety risk tinggi — segera tangani."
  },
  {
   "type": "pg",
   "q": "Apa fungsi equipotential bonding pada instalasi gedung?",
   "opts": [
    "Estetika",
    "Semua metal (rebar, pipa, casing, dll) saling connect + ke earth → minimalkan beda potensial saat fault",
    "Hanya 1 titik",
    "Decorative"
   ],
   "a": 1,
   "explain": "Bonding: semua bagian konduktif disambung + ke MET (Main Earth Terminal). Saat fault, semua naik sama rata → tidak ada touch voltage berbahaya. Mandatory di area basah (kamar mandi, kolam)."
  },
  {
   "type": "pg",
   "q": "Dalam kondisi apa counterpoise (penghantar pembumian horizontal) biasanya dipakai?",
   "opts": [
    "Hanya di tanah lembap yang tahanannya sudah rendah",
    "Saat batang vertikal sulit ditanam (tanah berbatu) atau untuk pembumian tower dan area luas",
    "Hanya di dalam gedung",
    "Sebagai pengganti penghantar PE di dalam kabel"
   ],
   "a": 1,
   "explain": "Counterpoise adalah konduktor yang ditanam mendatar di kedalaman dangkal. Ia menjadi alternatif atau pelengkap batang vertikal di daerah berbatu, dan lazim dipakai untuk pembumian kaki tower SUTT.",
   "hint": "Bagaimana membumikan tower di puncak bukit berbatu yang tidak bisa dibor?"
  },
  {
   "type": "tf",
   "q": "Menurunkan tahanan pembumian selalu sepadan dengan biayanya, berapa pun nilai yang sudah dicapai.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Dari sisi keselamatan, makin rendah memang makin baik, tetapi biayanya naik tajam: menurunkan dari 5 Ω ke 1 Ω sudah mahal, dari 1 Ω ke 0,1 Ω sangat mahal. Nilai sasaran ditetapkan dari kebutuhan (instalasi umum sekitar ≤ 5 Ω, gardu dan rumah sakit jauh lebih rendah) dengan pertimbangan biaya-manfaat.",
   "hint": "Berapa biaya tambahan untuk menurunkan 1 Ω menjadi 0,1 Ω, dan apa manfaat tambahannya?"
  },
  {
   "type": "pg",
   "q": "Seberapa sering pengujian ulang tahanan pentanahan dilakukan pada sistem kritikal?",
   "opts": [
    "Seumur hidup",
    "Annually (environments korosif lebih sering)",
    "10 tahun",
    "Tidak perlu"
   ],
   "a": 1,
   "explain": "Annual test minimum. Industries berat (chemical, coastal): 6 bulan. Substation: triennial major + annual visual. Trending penting — degradasi perlahan tapi pasti."
  }
 ],
 "1.15": [
  {
   "type": "pg",
   "q": "Untuk mengukur di panel distribusi gedung, mana yang lebih aman: multimeter CAT III 600 V atau CAT II 1000 V?",
   "opts": [
    "CAT II 1000 V, karena angka tegangannya lebih tinggi",
    "CAT III 600 V, karena ketahanannya terhadap transien di panel distribusi lebih tinggi",
    "Sama saja",
    "CAT I"
   ],
   "a": 1,
   "explain": "Kategori pengukuran menyatakan ketahanan terhadap lonjakan transien, bukan sekadar tegangan kerja. CAT III dirancang untuk panel distribusi yang transiennya besar; CAT II hanya untuk peralatan rumah tangga meskipun angka voltnya lebih tinggi.",
   "hint": "Apa yang lebih penting di panel distribusi: angka volt atau ketahanan terhadap lonjakan?"
  },
  {
   "type": "pg",
   "q": "Sebelum mulai mengukur, langkah verifikasi alat apa yang harus dilakukan?",
   "opts": [
    "Langsung pakai",
    "Visual inspect probe/alat → test di sumber known live → ukur target → re-test known live (three-point test)",
    "Hanya baca manual",
    "Reset ke default"
   ],
   "a": 1,
   "explain": "Three-point verification mandatory OSHA. Mencegah false negative: detector bisa rusak diam-diam. Verifikasi pre-and-post."
  },
  {
   "type": "calc",
   "calc": "E = (% × reading) + (digits × LSD)",
   "q": "Sebuah DMM berakurasi ±1% pembacaan + 2 digit (tampilan 4½ digit, LSD 0,001 V pada rentang 2 V) menunjukkan 1,500 V. Berapa kesalahan absolutnya?",
   "opts": [
    "±0.015V",
    "±0.017V",
    "±0.020V",
    "±0.050V"
   ],
   "a": 1,
   "explain": "E = 1% × 1.500 + 2 × 0.001 = 0.015 + 0.002 = 0.017V. True value: 1.483 - 1.517V."
  },
  {
   "type": "tf",
   "q": "Jika dua alat ukur memberi hasil berbeda pada objek yang sama, alat digital pasti yang lebih akurat.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Tampilan digital tidak menjamin akurasi. Yang menentukan adalah kalibrasi (sertifikat yang masih berlaku), spesifikasi akurasi, dan kesesuaian rentang ukur. Alat analog yang terkalibrasi bisa lebih akurat, dan lebih baik untuk melihat tren dan puncak sesaat.",
   "hint": "Apa yang membuktikan sebuah alat ukur akurat: jenis tampilannya atau sertifikat kalibrasinya?"
  },
  {
   "type": "case",
   "caseText": "Teknisi PLN Indramayu ukur tegangan di PHB-TR gardu (incoming utility trafo 20kV/400V) pakai DMM CAT III 600V. Supervisor menegur.",
   "q": "Apakah pilihan alat tepat?",
   "opts": [
    "Ya, 400V < 600V jadi aman",
    "Tidak — PHB-TR secondary trafo = CAT IV environment (butuh CAT IV rating untuk margin transient)",
    "Boleh kalau hati-hati",
    "Tergantung cuaca"
   ],
   "a": 1,
   "explain": "Incoming utility/trafo sekunder = CAT IV. Meski V rating cukup, transient impulse dari petir/switching bisa jauh lebih besar dari line voltage. CAT III tidak designed tahan itu. Risk: arc flash saat impulse datang."
  },
  {
   "type": "pg",
   "q": "Pengukuran arus pada tiga fasa menghasilkan 10 A, 9,5 A, dan 13 A. Apa indikasi utama dari data itu?",
   "opts": [
    "Normal",
    "Unbalance >10% — investigate penyebab (supply, winding, loose connection)",
    "Over-current",
    "Single phasing"
   ],
   "a": 1,
   "explain": "I_avg = 10.83A. Deviation max = (13-10.83)/10.83 = 20%. Jauh di atas NEMA 10% limit. Motor derating minimum diperlukan, investigasi mandatory."
  },
  {
   "type": "pg",
   "q": "Besaran apa saja yang dibutuhkan untuk mengukur daya aktif?",
   "opts": [
    "Hanya V",
    "Hanya I",
    "V & I bersamaan + cos φ (atau langsung wattmeter)",
    "Frekuensi saja"
   ],
   "a": 2,
   "explain": "P = V × I × cos φ. Wattmeter menghitung integral v(t)×i(t). DMM biasa hitung V×I (VA), bukan Watt. Untuk AC: pakai power analyzer / wattmeter dedicated."
  },
  {
   "type": "pg",
   "q": "Apa yang dimaksud dengan 'burden' pada trafo arus (CT)?",
   "opts": [
    "Berat fisik CT",
    "Total impedansi yang tersambung ke sekunder CT (meter, kabel, relai)",
    "Arus primer maksimum CT",
    "Suhu operasi maksimum CT"
   ],
   "a": 1,
   "explain": "Burden dinyatakan dalam VA dan menyatakan beban yang boleh dipikul sekunder CT. Impedansi meter, relai, dan kabel sekunder harus lebih kecil dari burden pengenal; bila melebihi, inti CT jenuh dan akurasinya turun.",
   "hint": "Apa yang 'dibebankan' pada sisi sekunder sebuah CT?"
  },
  {
   "type": "calc",
   "calc": "Is = Ip × (5/400)",
   "q": "Sebuah CT berrasio 400/5 A mengukur arus primer 240 A. Berapa arus yang mengalir di sisi sekundernya?",
   "opts": [
    "3.0 A",
    "5.0 A",
    "48 A",
    "0.05 A"
   ],
   "a": 0,
   "explain": "Is = 240 × 5/400 = 3.0A. CT step-down arus dengan ratio. Sekunder CT WAJIB short-circuited kalau tidak ada beban (meter dilepas) — atau induksi tegangan tinggi → bahaya."
  },
  {
   "type": "tf",
   "q": "Sekunder CT tidak boleh open-circuit saat primer dialiri arus.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Sekunder CT open-circuit = induksi tegangan tinggi (bisa kV) → bahaya arcing, merusak isolasi. Short-circuit sekunder SEBELUM remove beban. Golden rule operator gardu."
  },
  {
   "type": "pg",
   "q": "Dengan alat seperti apa pengukuran tegangan sentuh (touch voltage) dilakukan?",
   "opts": [
    "Voltmeter biasa",
    "Voltmeter dengan resistansi 1 kΩ (simulate resistansi tubuh) — sesuai IEC 61557",
    "Megger",
    "Earth tester"
   ],
   "a": 1,
   "explain": "Touch voltage measurement: pakai voltmeter + 1 kΩ paralel (body impedance model). Standar IEC 61557. Hasil lebih representative vs tegangan tanpa load."
  },
  {
   "type": "pg",
   "q": "Mengapa data hasil pengukuran perlu dicatat dan disimpan secara berkala?",
   "opts": [
    "Hanya untuk memenuhi formalitas laporan",
    "Untuk melihat tren penurunan kondisi, mendukung pemeliharaan prediktif, dan menjadi bukti saat audit atau investigasi",
    "Agar alat ukur tidak perlu dikalibrasi lagi",
    "Hanya diperlukan setelah terjadi insiden"
   ],
   "a": 1,
   "explain": "Catatan pengukuran memperlihatkan tren penurunan isolasi, lonjakan transien, dan kondisi acuan operasi. SMK3 dan ISO 50001 mensyaratkannya. Multimeter modern dapat mengekspor data lewat Bluetooth atau kartu memori.",
   "hint": "Bagaimana tahu isolasi memburuk jika nilai tahun lalu tidak disimpan?"
  },
  {
   "type": "pg",
   "q": "Pada test lead multimeter standar, warna apa yang menandai kutub positif dan kutub negatif?",
   "opts": [
    "Merah = + / hitam = −",
    "Hitam = + / merah = −",
    "Warna bebas",
    "Hijau untuk fasa"
   ],
   "a": 0,
   "explain": "Konvensi universal: RED = positive/high potential, BLACK = negative/common/ground. Kabel test ditandai sesuai. Tidak boleh terbalik untuk DC mode."
  },
  {
   "type": "svg",
   "svg": "<svg viewBox='0 0 340 180' xmlns='http://www.w3.org/2000/svg'><rect x='30' y='40' width='60' height='100' fill='#1a1d2e' stroke='#c9a96e' stroke-width='2' rx='5'/><text x='60' y='90' text-anchor='middle' font-family='Georgia' font-size='10' fill='#c9a96e'>CAT II</text><text x='60' y='105' text-anchor='middle' font-family='Courier' font-size='11' fill='#c9a96e'>1000V</text><rect x='120' y='40' width='60' height='100' fill='#1a1d2e' stroke='#c9a96e' stroke-width='2' rx='5'/><text x='150' y='90' text-anchor='middle' font-family='Georgia' font-size='10' fill='#c9a96e'>CAT III</text><text x='150' y='105' text-anchor='middle' font-family='Courier' font-size='11' fill='#c9a96e'>600V</text><rect x='210' y='40' width='60' height='100' fill='#1a1d2e' stroke='#c9a96e' stroke-width='2' rx='5'/><text x='240' y='90' text-anchor='middle' font-family='Georgia' font-size='10' fill='#c9a96e'>CAT IV</text><text x='240' y='105' text-anchor='middle' font-family='Courier' font-size='11' fill='#c9a96e'>600V</text><text x='150' y='160' text-anchor='middle' font-family='Georgia' font-size='10' fill='#1a1d2e' font-style='italic'>Untuk panel LV dist 400V trafo sekunder</text></svg>",
   "q": "Dari tiga DMM pada gambar, mana yang cocok dipakai untuk mengukur panel LV di sisi sekunder trafo?",
   "opts": [
    "Kiri (CAT II 1000V)",
    "Tengah (CAT III 600V)",
    "Kanan (CAT IV 600V)",
    "Semua cocok"
   ],
   "a": 2,
   "explain": "Panel sekunder trafo utility = CAT IV (transient tertinggi). Rating 600V cukup untuk 400V system dengan margin. CAT II & CAT III rating rendah untuk lokasi ini."
  },
  {
   "type": "pg",
   "q": "Alat apa yang dibutuhkan untuk mengukur distorsi harmonisa (THD)?",
   "opts": [
    "DMM biasa",
    "Power quality analyzer (FFT analysis)",
    "Oscilloscope saja",
    "Stopwatch"
   ],
   "a": 1,
   "explain": "THD analysis = spectrum analyzer. Ukur individual harmonics (fundamental, 3rd, 5th, 7th, dst). IEEE 519 batas: V_THD <5%, I_THD <20% (untuk beban <10 kVA)."
  },
  {
   "type": "pg",
   "q": "Untuk keperluan apa pencitraan inframerah (thermography) dipakai pada instalasi listrik?",
   "opts": [
    "Audit energi",
    "Deteksi hot spot di panel, terminasi, motor — predictive maintenance",
    "Dekorasi",
    "Cek cat"
   ],
   "a": 1,
   "explain": "IR camera detect ΔT > 5°C dari reference = anomali. Common: loose termination, unbalanced load, internal short, overload. Inspection aman tanpa kontak."
  },
  {
   "type": "case",
   "caseText": "Pengukuran bulanan panel distribusi Indramayu: R isolasi N-G: 0.3 MΩ (normal 2.5 MΩ). Trend 6 bulan terakhir: 2.5 → 1.8 → 1.1 → 0.3.",
   "q": "Pemantauan berkala menunjukkan resistansi isolasi sebuah instalasi turun makin cepat dari waktu ke waktu. Apa analisis dan tindakannya?",
   "opts": [
    "Nilai cukup, abaikan",
    "Trend turun cepat → degradasi isolasi (moisture/kontaminasi) → investigate asap sebelum failure",
    "MCB rusak",
    "Trafo harus diganti"
   ],
   "a": 1,
   "explain": "Trend exponential decrease = insulasi degradation accelerating. Root cause: moisture ingress, cable damage, terminal contamination. Action: (1) visual + thermal scan, (2) dry-out, (3) re-megger, (4) replace bagian degraded. Predictive maintenance paling efektif saat trend monitoring."
  },
  {
   "type": "pg",
   "q": "Faktor apa saja yang perlu dikoreksi saat mengukur faktor daya di lapangan?",
   "opts": [
    "Tidak ada",
    "Suhu, kalibrasi alat, harmonic distortion, stabilitas supply",
    "Hanya suhu",
    "Bayar listrik"
   ],
   "a": 1,
   "explain": "Correction factor: temperature (drift drift sensor), calibration certificate (uncertainty), harmonic (PF = true vs displacement), supply stability (voltage sag affect). Good lab practice: documented."
  },
  {
   "type": "pg",
   "q": "Dengan alat apa arus bocor (leakage current) sebuah instalasi diukur?",
   "opts": [
    "DMM biasa",
    "Clamp meter sensitif (μA-mA) kurung fasa+netral sekaligus — reading = arus bocor",
    "Megger",
    "Earth tester"
   ],
   "a": 1,
   "explain": "Leakage test: clamp kurung fasa+netral (I bocor hasil dari sum tidak nol, karena fault ke earth). Range μA-mA. Normal <3mA, trip ELCB 30mA."
  },
  {
   "type": "tf",
   "q": "Satu kali pengukuran di satu titik sudah cukup untuk menggambarkan kinerja sebuah instalasi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Pengukuran tunggal hanya potret sesaat yang bisa kebetulan menyimpang. Gambaran yang lengkap membutuhkan pengukuran berulang dari waktu ke waktu (tren) dan di beberapa titik, termasuk variasi harian dan musiman.",
   "hint": "Beban pukul 10 pagi dan pukul 7 malam — apakah sama?"
  },
  {
   "type": "pg",
   "q": "Apa saja yang harus ada dalam sebuah laporan hasil pengukuran teknis?",
   "opts": [
    "Bebas",
    "Header (tanggal, alat, teknisi) + data + interpretasi + recommendation + signature",
    "Hanya angka",
    "Foto saja"
   ],
   "a": 1,
   "explain": "Formal report: traceable, auditable, actionable. Alat kalibrasi ID, metode, condition (temp, humidity), raw data, assessment vs limit, action plan. Standar ISO 17025 lab."
  },
  {
   "type": "pg",
   "q": "Bagaimana ketidakpastian (uncertainty) sebuah pengukuran dihitung?",
   "opts": [
    "Jumlah error",
    "Root Sum Square (RSS) dari komponen: instrument + kalibrasi + resolusi + metode",
    "Rata-rata",
    "Tidak perlu"
   ],
   "a": 1,
   "explain": "U = √(u₁² + u₂² + ... + uₙ²). Type A (statistik) + Type B (kalibrasi). Wajib untuk measurement accreditation & decision-making kritikal."
  },
  {
   "type": "pg",
   "q": "Apa manfaat alat ukur modern yang dilengkapi Bluetooth atau WiFi?",
   "opts": [
    "Lebih berat",
    "Remote reading (tidak perlu dekat live circuit) + data logging",
    "Lebih mahal tanpa manfaat",
    "Susah dipakai"
   ],
   "a": 1,
   "explain": "Wireless reading = safer (hands-free saat tangan handling tool), live trending, cloud backup, team collaboration. Fluke Connect, Megger DataLink contoh aplikasi."
  }
 ],
 "1.16": [
  {
   "type": "pg",
   "q": "MCB adalah singkatan dari apa?",
   "opts": [
    "Main Circuit Breaker",
    "Miniature Circuit Breaker",
    "Magnetic Circuit Breaker",
    "Multi Current Breaker"
   ],
   "a": 1,
   "explain": "MCB = circuit breaker miniature untuk residensial/komersial LV. Rating ≤ 125A. Jenis: A, B, C, D (kurva trip magnetik berbeda)."
  },
  {
   "type": "pg",
   "q": "Apa arti kode 'C16' pada sebuah MCB?",
   "opts": [
    "16A, kurva C",
    "16V, tipe C",
    "Kapasitas 16kVA",
    "Kelas insulasi C"
   ],
   "a": 0,
   "explain": "C = kurva trip magnetik (5-10× In). 16 = nominal 16A. Pilihan kurva: B (3-5×) resistif, C (5-10×) umum, D (10-20×) motor/transformer inrush."
  },
  {
   "type": "pg",
   "q": "Berapa breaking capacity MCB yang standar dipakai di instalasi rumah?",
   "opts": [
    "1 kA",
    "3 kA",
    "6 kA",
    "25 kA"
   ],
   "a": 2,
   "explain": "MCB residensial: 4.5 kA, 6 kA, 10 kA. 6 kA paling umum (SNI). Kalau prospective short circuit current (Isc) lebih tinggi → perlu MCCB atau upstream breaker coordination."
  },
  {
   "type": "calc",
   "calc": "Isc = I_rated/Z_pu",
   "q": "Trafo 630 kVA 400 V memiliki impedansi hubung singkat 4%. Berapa perkiraan arus hubung singkat di sisi sekundernya?",
   "opts": [
    "910 A",
    "9.1 kA",
    "22.7 kA",
    "45 kA"
   ],
   "a": 2,
   "explain": "I_rated = 630k/(√3 × 400) = 910 A. Isc = 910/0.04 = 22,750 A ≈ 22.7 kA. MCB 6kA TIDAK CUKUP → pakai MCCB 25kA."
  },
  {
   "type": "pg",
   "q": "Apa keunggulan MCCB dibandingkan MCB?",
   "opts": [
    "Lebih kecil",
    "Rating arus lebih besar (≤1600A typical) + breaking capacity lebih tinggi (25-100 kA) + adjustable trip",
    "Hanya estetika",
    "Sama fungsi"
   ],
   "a": 1,
   "explain": "MCCB untuk main distribution: adjustable settings (Ir, Im, tm), higher breaking capacity, larger physical size. Microprocessor trip unit di modern MCCB (ETU)."
  },
  {
   "type": "pg",
   "q": "Fuse HRC adalah singkatan dari apa?",
   "opts": [
    "High Response Class",
    "High Rupture Capacity / High Breaking Capacity",
    "High Resistance Class",
    "Hardware Rupture"
   ],
   "a": 1,
   "explain": "HRC (High Rupture Capacity) fuse: ketahanan arus pemutusan tinggi (sampai 120 kA). Material pasir silika dalam keramik. Cocok untuk application dengan prospective Isc tinggi."
  },
  {
   "type": "pg",
   "q": "Fuse NH adalah singkatan dari apa?",
   "opts": [
    "Normal Heat",
    "Niederspannungs Hochleistung (LV High Performance, German) — tipe HRC industri",
    "New High",
    "Nuclear Heat"
   ],
   "a": 1,
   "explain": "NH fuse = LV HRC German standard. Size NH00, NH1, NH2, NH3, NH4 by physical blade size. Current rating 6-1250A. Common di panel industri Europe."
  },
  {
   "type": "svg",
   "svg": "<svg viewBox='0 0 340 200' xmlns='http://www.w3.org/2000/svg'><line x1='30' y1='180' x2='320' y2='180' stroke='#1a1d2e' stroke-width='2'/><line x1='30' y1='30' x2='30' y2='180' stroke='#1a1d2e' stroke-width='2'/><text x='10' y='30' font-family='Georgia' font-size='10' fill='#1a1d2e'>t(s)</text><text x='325' y='195' font-family='Georgia' font-size='10' fill='#1a1d2e'>I/In</text><path d='M 60 50 Q 110 100 160 140 Q 210 165 280 172' stroke='#2d7d46' stroke-width='2.5' fill='none'/><text x='160' y='75' font-family='Georgia' font-size='10' fill='#2d7d46' font-weight='700'>Thermal (bimetal)</text><line x1='180' y1='172' x2='180' y2='180' stroke='#c9a96e' stroke-width='3'/><line x1='180' y1='172' x2='280' y2='172' stroke='#c9a96e' stroke-width='3'/><text x='200' y='165' font-family='Georgia' font-size='10' fill='#c9a96e' font-weight='700'>Magnetic (instant)</text><text x='50' y='195' font-family='Georgia' font-size='9' fill='#1a1d2e'>1</text><text x='120' y='195' font-family='Georgia' font-size='9' fill='#1a1d2e'>3</text><text x='180' y='195' font-family='Georgia' font-size='9' fill='#1a1d2e'>5</text><text x='260' y='195' font-family='Georgia' font-size='9' fill='#1a1d2e'>10</text></svg>",
   "q": "Dari kurva MCB kurva C pada gambar, pada kelipatan arus berapa trip magnetiknya bekerja?",
   "opts": [
    "1-3× In",
    "3-5× In",
    "5-10× In",
    "> 20× In"
   ],
   "a": 2,
   "explain": "Kurva C = trip magnetik 5-10× In (instant trip <100ms). Di bawah itu: trip thermal via bimetal (lambat, untuk overload). Graph menunjukkan dua mekanisme bergabung."
  },
  {
   "type": "calc",
   "calc": "I_load = 0.8 × I_CB",
   "q": "Sebuah MCB 25 A memikul beban kontinyu lebih dari 3 jam. Menurut aturan 80%, berapa beban maksimum yang aman?",
   "opts": [
    "25A",
    "20A",
    "32A",
    "15A"
   ],
   "a": 1,
   "explain": "IEC/NEC: continuous load ≤ 80% rated breaker (thermal margin). 25 × 0.8 = 20A max continuous. Kebanyakan breaker rated 'not suitable 100%' kecuali listed otherwise."
  },
  {
   "type": "tf",
   "q": "Untuk arus gangguan yang sangat besar, sekering HRC memutus lebih cepat daripada MCB.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Sekering HRC bekerja secara pembatas arus (current limiting): elemennya melebur sebelum arus gangguan mencapai puncaknya. MCB memerlukan waktu gerak mekanis. Pada arus hubung singkat 50 kA ke atas, sekering sering lebih cepat dan lebih aman.",
   "hint": "Mana yang bisa memutus arus sebelum gelombang pertama mencapai puncak: elemen yang melebur atau kontak yang bergerak?"
  },
  {
   "type": "case",
   "caseText": "Panel restoran Indramayu: MCB 32A feeder trip berkali-kali saat jam sibuk walau beban < 30A. Inspection: kontak MCB oxidize, panel panas 55°C ambient.",
   "q": "Sebuah MCB 25 A di panel bersuhu 55 °C berulang kali trip padahal bebannya di bawah rating. Apa diagnosis dan perbaikannya?",
   "opts": [
    "MCB rusak, ganti",
    "Kombinasi: (a) derating MCB di 40°C+, (b) kontak oxidize increase R → heat, (c) perlu clean + ganti + ventilation panel",
    "Beban terlalu tinggi",
    "Kabel putus"
   ],
   "a": 1,
   "explain": "(1) Thermal derating: MCB rated 30°C ambient; di 55°C derate ~15-20% → effective 25.6A. (2) Oxidation contact adds resistance → heat loop → cascade. (3) Panel ventilation perlu supaya ambient turun. Fix holistic."
  },
  {
   "type": "pg",
   "q": "Apa arti besaran 'I²t' pada karakteristik sebuah fuse?",
   "opts": [
    "Integral arus² × waktu — energi thermal yang melewati fuse",
    "Arus saja",
    "Waktu trip",
    "Angka random"
   ],
   "a": 0,
   "explain": "I²t = let-through energy. Koordinasi dengan device downstream: I²t fuse < I²t device = protection OK. Lower I²t = fuse cut faster. Penting untuk semikonduktor protection."
  },
  {
   "type": "pg",
   "q": "Mengapa fungsi RCD/RCCB berbeda dari MCB?",
   "opts": [
    "Sama fungsi",
    "RCD deteksi arus BOCOR (residual) ke tanah, MCB deteksi OVERCURRENT",
    "RCD lebih murah",
    "MCB lebih cepat"
   ],
   "a": 1,
   "explain": "MCB: overcurrent (overload & short). RCD/ELCB: residual current (arus bocor ke tanah, untuk life safety personel). Kedua dibutuhkan bersama; RCBO combine both in one unit."
  },
  {
   "type": "pg",
   "q": "Berapa rating arus maksimum untuk fuse NH ukuran NH00?",
   "opts": [
    "6A",
    "160A",
    "630A",
    "1250A"
   ],
   "a": 1,
   "explain": "Size: NH00 ≤160A, NH0 ≤160A (slim), NH1 ≤250A, NH2 ≤400A, NH3 ≤630A, NH4 ≤1250A. Pemilihan size based on rating + panel space."
  },
  {
   "type": "pg",
   "q": "Apa fungsi striker pin pada fuse NH?",
   "opts": [
    "Menarik fuse",
    "Mechanical indicator + interlock: saat fuse blow, pin menonjol → trigger alarm atau auxiliary contact",
    "Dekorasi",
    "Pengaman extra"
   ],
   "a": 1,
   "explain": "Striker pin: pin kecil yang menonjol saat fuse blown. Bisa trigger micro-switch untuk alarm atau activate changeover. Signalling mandatory untuk remote monitoring."
  },
  {
   "type": "tf",
   "q": "Sekering yang sudah putus boleh dipakai kembali selama tidak hangus parah.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Sekering adalah pengaman sekali pakai: elemennya sudah melebur dan bahannya terkikis. Ganti dengan sekering baru yang rating dan tipenya sama persis — jangan diganti dengan kawat atau rating lain.",
   "hint": "Apa yang terjadi di dalam sekering saat ia memutus arus?"
  },
  {
   "type": "pg",
   "q": "Pada koordinasi proteksi antara MCB dan fuse, mana yang biasanya dipasang di sisi hulu?",
   "opts": [
    "MCB upstream",
    "Fuse upstream (breaking capacity lebih besar) + MCB downstream (reset-able)",
    "Sama besar",
    "Tidak koordinasi"
   ],
   "a": 1,
   "explain": "Typical: fuse upstream (high breaking) as backup, MCB downstream (distribute + reset-able). Cascade: MCB trip for normal overload/small faults; fuse handle catastrophic Isc."
  },
  {
   "type": "pg",
   "q": "GFCI adalah istilah Amerika untuk perangkat apa?",
   "opts": [
    "MCB",
    "RCD/ELCB",
    "Fuse",
    "Generator"
   ],
   "a": 1,
   "explain": "GFCI (US, NEC) = RCD (IEC) = ELCB (UK). Proteksi arus bocor, trip 4-6mA personal, 30mA standar panel. Nomenklatur geografis sama fungsi."
  },
  {
   "type": "pg",
   "q": "Apa perbedaan MCB tipe DP (Double Pole) dan SP (Single Pole)?",
   "opts": [
    "Warna",
    "DP putus fasa DAN netral sekaligus; SP hanya fasa",
    "Ukuran",
    "Rating"
   ],
   "a": 1,
   "explain": "DP = isolasi penuh (fasa + netral). SP = hanya fasa (netral tetap terhubung). Penting di instalasi IT/TT atau jika polarity uncertain. DP mandatory untuk kamar mandi/outdoor."
  }
 ],
 "1.17": [
  {
   "type": "pg",
   "q": "Apa fungsi utama ELCB, RCCB, atau RCD?",
   "opts": [
    "Proteksi overcurrent",
    "Proteksi arus bocor ke tanah (ground fault)",
    "Memutus daya manual",
    "Mengukur voltase"
   ],
   "a": 1,
   "explain": "RCD (Residual Current Device) trip saat ada imbalance fasa-netral (sisanya mengalir ke tanah = ground fault → bahaya sengatan/kebakaran). Life safety device."
  },
  {
   "type": "pg",
   "q": "Prinsip kerja RCD berbasis pada apa?",
   "opts": [
    "Thermal bimetal",
    "Core balance transformer (CT): sum arus fasa + netral harus = 0; jika tidak, trip",
    "Magnetic saja",
    "Fuse"
   ],
   "a": 1,
   "explain": "RCD: toroidal CT kurung semua konduktor aktif. I_fasa + I_netral = 0 (normal). Jika ada fault ke ground: I_fasa ≠ I_netral → net flux in core → induced current di sensing coil → trip."
  },
  {
   "type": "pg",
   "q": "Berapa sensitivitas RCD yang standar dipakai untuk melindungi manusia?",
   "opts": [
    "300 mA",
    "100 mA",
    "30 mA",
    "10 mA"
   ],
   "a": 2,
   "explain": "RCD 30 mA = personal life safety (standar rumah/office). Trip time <200ms pada 30mA. Di bawah ambang fibrilasi 50mA. 10mA = ultra-sensitive (rumah sakit, area basah)."
  },
  {
   "type": "pg",
   "q": "Untuk keperluan apa RCD dengan sensitivitas 300 mA dipakai?",
   "opts": [
    "Personal safety",
    "Fire protection / equipment protection (bukan personal)",
    "Rumah tinggal",
    "Tidak dipakai"
   ],
   "a": 1,
   "explain": "300mA RCD: proteksi kebakaran akibat earth leakage (pre-fire), proteksi peralatan. Tidak adequate untuk personal life safety (di atas fibrilasi threshold)."
  },
  {
   "type": "calc",
   "calc": "Threshold IEC 61008",
   "q": "RCD 30mA trip pada 22mA fault. Apakah benar trip?",
   "opts": [
    "Tidak, di bawah rating",
    "Ya — RCD trip antara 0.5-1× rated (15-30mA) untuk Type AC",
    "Salah",
    "RCD rusak"
   ],
   "a": 1,
   "explain": "IEC 61008: RCD Type AC trip window = 0.5 In to In (15-30mA for 30mA rated). Trip pada 22mA = NORMAL, within spec. RCD sensitivitas tidak exact."
  },
  {
   "type": "svg",
   "svg": "<svg viewBox='0 0 340 160' xmlns='http://www.w3.org/2000/svg'><circle cx='170' cy='90' r='45' fill='none' stroke='#1a1d2e' stroke-width='3'/><line x1='110' y1='70' x2='230' y2='70' stroke='#c9a96e' stroke-width='3'/><line x1='110' y1='90' x2='230' y2='90' stroke='#c9a96e' stroke-width='3'/><line x1='110' y1='110' x2='230' y2='110' stroke='#1a1d2e' stroke-width='3'/><text x='90' y='75' text-anchor='end' font-family='Georgia' font-size='11' fill='#c9a96e' font-weight='700'>R</text><text x='90' y='95' text-anchor='end' font-family='Georgia' font-size='11' fill='#c9a96e' font-weight='700'>S</text><text x='90' y='115' text-anchor='end' font-family='Georgia' font-size='11' fill='#1a1d2e' font-weight='700'>N</text><text x='170' y='150' text-anchor='middle' font-family='Georgia' font-size='11' fill='#1a1d2e' font-style='italic'>Core balance CT (torroid)</text><rect x='250' y='80' width='50' height='25' fill='#c9a96e' opacity='0.3' stroke='#1a1d2e' stroke-width='2'/><text x='275' y='97' text-anchor='middle' font-family='Georgia' font-size='10' fill='#1a1d2e' font-weight='700'>TRIP</text></svg>",
   "q": "Dari diagram, dalam keadaan apa RCD akan trip?",
   "opts": [
    "Arus total melebihi rating",
    "Sum arus (R+S+N) ≠ 0 (ada arus lari ke tanah)",
    "Arus kurang",
    "MCB trip"
   ],
   "a": 1,
   "explain": "Core balance CT mendeteksi ketidakseimbangan. Normal: I_R + I_S + I_T + I_N = 0. Ground fault: sebagian arus lari via tanah → net flux → induced EMF di sensing coil → trip."
  },
  {
   "type": "tf",
   "q": "Setiap bulan, RCD rumah harus di-test dengan menekan tombol 'T' (Test) di badan RCD.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Tombol Test simulate fault internal → RCD harus trip. Monthly test wajib untuk confirm mekanis still working. Mechanical stuck = silent failure = bahaya."
  },
  {
   "type": "pg",
   "q": "Tombol test pada RCD ditekan tetapi RCD tidak trip. Apa artinya?",
   "opts": [
    "Normal",
    "RCD rusak — GANTI segera",
    "Belum dingin",
    "Tegangan rendah"
   ],
   "a": 1,
   "explain": "No-trip on test = RCD DEAD. Mechanism macet (corrosion, debu, spring failure). Ganti immediately — RCD tidak berfungsi saat dibutuhkan = fatal. Harga RCD murah vs jiwa."
  },
  {
   "type": "pg",
   "q": "Apa saja yang diuji saat menguji RCD di lapangan dengan RCD tester?",
   "opts": [
    "Tidak perlu",
    "Uji: (a) No-trip at 0.5In, (b) trip ≤300ms at In, (c) trip ≤40ms at 5In, (d) ramp test actual trip current",
    "Sekali setup",
    "Hanya test button"
   ],
   "a": 1,
   "explain": "Proper RCD test sequence (IEC 61009): verify trip characteristic, tidak cuma test button (mekanis). Dokumentasi hasil. Annual untuk instalasi komersial/industri."
  },
  {
   "type": "pg",
   "q": "Apa penyebab paling umum RCD trip berulang tanpa gangguan yang jelas?",
   "opts": [
    "Benar-benar fault",
    "Leakage akumulasi dari beberapa beban (elektronik filter), transient surge, kapasitansi kabel panjang",
    "RCD terlalu sensitif",
    "Angin"
   ],
   "a": 1,
   "explain": "Multiple causes: (1) beban elektronik (PC, TV) kecil leak ~1-3mA per unit, akumulasi >30mA, (2) transient from switching, (3) kabel panjang + high capacitance to ground, (4) moisture ingress. Solusi: split ke multi-RCD dedicated circuit."
  },
  {
   "type": "calc",
   "calc": "Σ leakage",
   "q": "Sebuah rumah memiliki 15 peralatan elektronik dengan arus bocor 2 mA masing-masing. Berapa total arus bocornya?",
   "opts": [
    "15 mA",
    "30 mA",
    "45 mA",
    "Tidak relevan"
   ],
   "a": 1,
   "explain": "Accumulated leakage 15 × 2mA = 30mA — tepat di threshold RCD 30mA. Bisa nuisance trip. Solusi: split beban di 2 atau 3 RCD groups (IEC 60364)."
  },
  {
   "type": "pg",
   "q": "Apa perbedaan RCBO dengan pemasangan RCD dan MCB secara terpisah?",
   "opts": [
    "Sama",
    "RCBO = combined overcurrent + residual current in 1 unit; RCD + MCB = separate units",
    "RCBO lebih mahal without benefit",
    "MCB lebih safe"
   ],
   "a": 1,
   "explain": "RCBO (Residual Current Breaker with Overcurrent): all-in-one. Per-circuit individual RCBO lebih favored (selektivitas tinggi, faulty circuit doesn't kill whole). Lebih mahal per unit tapi better coverage."
  },
  {
   "type": "pg",
   "q": "Kondisi apa yang TIDAK BOLEH ada pada sistem yang diproteksi RCD?",
   "opts": [
    "Netral terhubung ke ground DI SISI BEBAN (setelah RCD)",
    "Netral sebelum RCD",
    "Fasa sebelum RCD",
    "Cable pendek"
   ],
   "a": 0,
   "explain": "N-PE bond di sisi LOAD RCD = sama dengan ground fault permanent → RCD trip terus. N-PE bond HANYA di sisi supply (main earth terminal). Installasi kesalahan sering → troubleshoot time waste."
  },
  {
   "type": "tf",
   "q": "RCD tipe AC mampu mendeteksi arus bocor DC murni.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. RCD tipe AC hanya mendeteksi arus bocor sinusoidal. Peralatan seperti VFD, pengisi daya kendaraan listrik, dan inverter PLTS dapat menghasilkan arus bocor DC yang membutuhkan RCD tipe B. Salah pilih tipe berarti RCD diam saat seharusnya trip.",
   "hint": "Peralatan apa di rumah modern yang bisa membocorkan arus DC ke tanah?"
  },
  {
   "type": "pg",
   "q": "Impedansi loop gangguan (Zs) memengaruhi apa?",
   "opts": [
    "Tidak ada",
    "Arus fault ground loop. R rendah = arus besar = breaker trip cepat. R tinggi = arus kecil = breaker mungkin tidak trip",
    "Kelembapan",
    "Dekorasi"
   ],
   "a": 1,
   "explain": "Zs = R fasa + R PE + R source. I_fault = V/Zs. Harus cukup besar untuk trip upstream OCPD dalam disconnection time (0.4s atau 5s per IEC 60364). Zs tinggi → RCD essential karena OCPD saja tidak cukup."
  },
  {
   "type": "pg",
   "q": "Pada sistem TT yang dibumikan lewat elektrode lokal, mengapa RCD menjadi wajib?",
   "opts": [
    "Tidak wajib",
    "Earth rod R tinggi → Zs besar → OCPD tidak trip untuk ground fault → RCD satu-satunya proteksi",
    "Harga",
    "Estetika"
   ],
   "a": 1,
   "explain": "TT system: I_fault biasanya 50-100A saja (tidak cukup trip MCB 32A instant). Tanpa RCD, casing peralatan bisa jadi live permanent saat fault. RCD mandatory untuk TT (IEC 60364)."
  },
  {
   "type": "case",
   "caseText": "Klinik gigi pakai peralatan X-ray, suction, laser. Ingin pakai RCD untuk safety pasien. RCD standar 30mA sering trip saat X-ray fire.",
   "q": "Sebuah ruang radiologi memakai pesawat X-ray dan peralatan medis yang dapat menghasilkan arus bocor DC. RCD jenis apa yang direkomendasikan?",
   "opts": [
    "Tidak pakai RCD",
    "Type B RCD (tolerant DC residual from rectifier X-ray) + koordinasi 300mA upstream + 30mA per circuit (multi-level)",
    "Turunkan sensitivitas",
    "Tambah grounding saja"
   ],
   "a": 1,
   "explain": "X-ray & peralatan medis = DC residual possible → Type B RCD. Plus multi-level: 300mA main (fire) + 30mA per circuit (personal). Medis: 10mA di beberapa kasus. Compliance IEC 60364-7-710."
  },
  {
   "type": "pg",
   "q": "Berapa waktu trip maksimum yang disyaratkan untuk RCD 30 mA pada arus gangguan 30 mA?",
   "opts": [
    "≤ 40 ms",
    "≤ 200 ms",
    "≤ 1 s",
    "5 detik"
   ],
   "a": 1,
   "explain": "IEC 61008: RCD 30mA trip ≤ 300ms at 1×In. Di 5×In (150mA) trip ≤ 40ms. Time-current curve harus di bawah IEC fibrillation curve."
  },
  {
   "type": "pg",
   "q": "Bagaimana cara menguji RCD tanpa alat khusus?",
   "opts": [
    "Ada cara: pijit tombol T tiap bulan",
    "Menggunakan tangan",
    "Sentuh kabel",
    "Tidak bisa"
   ],
   "a": 0,
   "explain": "Monthly self-test = tombol T (Test) di badan RCD. Simulasikan imbalance → RCD harus click trip. Test button tiap bulan wajib untuk rumah."
  },
  {
   "type": "tf",
   "q": "Bila sudah ada RCD, pembumian yang baik tidak lagi diperlukan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. RCD adalah lapisan tambahan, bukan pengganti pembumian. Pembumian tetap menjadi dasar keselamatan, dan RCD justru bekerja lebih andal jika pembumiannya baik karena arus bocor mengalir lebih jelas. Keduanya harus ada.",
   "hint": "Ke mana arus bocor harus mengalir agar RCD bisa mendeteksinya?"
  },
  {
   "type": "pg",
   "q": "Menurut PUIL 2011, pada sirkuit mana pemasangan RCD diwajibkan?",
   "opts": [
    "Opsional",
    "Wajib untuk sirkuit stopkontak (< 20A) di area domestic & similar",
    "Hanya kamar mandi",
    "Untuk industri saja"
   ],
   "a": 1,
   "explain": "PUIL 2011 mandatory RCD 30mA untuk: sirkuit final stopkontak rumah tinggal, area basah (kamar mandi/kolam), outdoor, equipment portable. SNI 0225 compliance audit."
  }
 ],
 "1.18": [
  {
   "type": "pg",
   "q": "Kode kabel NYA merupakan singkatan dari apa?",
   "opts": [
    "Normal Yellow A",
    "N (tembaga)-Y (PVC)-A (tunggal) → kabel tembaga isolasi PVC 1 konduktor",
    "New Yield",
    "Nothing"
   ],
   "a": 1,
   "explain": "Kode NYA: N=tembaga, Y=PVC isolation, A=aderen tunggal (single core). Dipakai dalam conduit untuk instalasi tetap rumah. Suhu max 70°C."
  },
  {
   "type": "pg",
   "q": "Apa yang membedakan kabel NYM dari kabel NYA?",
   "opts": [
    "Sama",
    "NYM = multi-core (biasanya 3 atau 4) dengan sheath PVC luar, siap pakai tanpa conduit",
    "Beda warna",
    "Merek beda"
   ],
   "a": 1,
   "explain": "NYM: 3 core (fasa+netral+PE) atau 4, dengan outer sheath. Dapat dipasang surface/embedded. Lebih fleksibel dari NYA (yang butuh conduit)."
  },
  {
   "type": "pg",
   "q": "Apa arti kode kabel NYFGbY?",
   "opts": [
    "Kode nonsense",
    "N-Y-F (anyaman baja)-Gb (lapisan aspal)-Y (PVC) → kabel tanam dengan steel wire armour",
    "Tipe Eropa",
    "Kabel emas"
   ],
   "a": 1,
   "explain": "NYFGbY: Fabric = steel wire armour (F), bitumen layer (Gb), outer PVC (Y). Dipakai untuk underground installation tanpa ducting, mechanical protection."
  },
  {
   "type": "calc",
   "calc": "I_safe = 0.8 × KHA",
   "q": "Kabel NYA 2,5 mm² dalam konduit memiliki KHA 18 A menurut PUIL. Berapa beban kontinyu maksimum yang aman menurut aturan 80%?",
   "opts": [
    "18A",
    "14.4A",
    "22A",
    "10A"
   ],
   "a": 1,
   "explain": "PUIL 2011 Tabel: NYA 2.5 mm² dalam conduit = KHA 18A. Continuous load 80%: 14.4A. Lebih dari itu over-heat accelerate aging."
  },
  {
   "type": "calc",
   "calc": "KHA × f_temp × f_group",
   "q": "Kabel NYM 4 mm² berKHA 22 A di udara 30 °C. Berapa KHA terkoreksinya bila dipasang dalam konduit pada ruang 45 °C bersama 3 kabel lain?",
   "opts": [
    "22A",
    "22 × 0.82 × 0.7 = 12.6A",
    "22 × 0.7 = 15.4A",
    "10A"
   ],
   "a": 1,
   "explain": "Derating: suhu 45°C f_temp ≈ 0.82 (PUIL Tabel), 3 kabel grup f_group = 0.7. KHA efektif = 22 × 0.82 × 0.7 = 12.63A. JAUH di bawah rating. Sizing harus dari KHA derated."
  },
  {
   "type": "pg",
   "q": "Menurut PUIL 2011, warna apa yang dipakai untuk penghantar fasa?",
   "opts": [
    "Bebas",
    "R (merah)-S (kuning)-T (hitam) atau L1-L2-L3 (coklat-hitam-abu untuk EU style)",
    "Semua merah",
    "Semua biru"
   ],
   "a": 1,
   "explain": "PUIL: R=merah, S=kuning, T=hitam, N=biru, PE=kuning-hijau. IEC standard baru (adopsi EU): L1=coklat, L2=hitam, L3=abu, N=biru, PE=kuning-hijau."
  },
  {
   "type": "pg",
   "q": "Menurut PUIL 2011, berapa penampang minimum penghantar fasa untuk sirkuit stopkontak rumah?",
   "opts": [
    "1.0 mm²",
    "1.5 mm² (untuk penerangan), 2.5 mm² (untuk stopkontak)",
    "4 mm² untuk semua",
    "6 mm²"
   ],
   "a": 1,
   "explain": "PUIL minimum: penerangan 1.5 mm², stopkontak 2.5 mm². Kabel PE (grounding) minimum 2.5 mm² (sama dengan fasa untuk stopkontak)."
  },
  {
   "type": "calc",
   "calc": "V_drop = 2×ρ×L×I/A",
   "q": "Kabel tembaga 2,5 mm² sepanjang 50 m mengalirkan arus 16 A pada instalasi 1 fasa 220 V (ρ_Cu = 1,72×10⁻⁸ Ω·m). Berapa rugi tegangan di sepanjang kabel itu, dan apakah masih memenuhi batas PUIL?",
   "opts": [
    "1.1 V (0.5%)",
    "2.2 V (1%)",
    "11 V (5%)",
    "22 V"
   ],
   "a": 2,
   "explain": "Arus pergi dan pulang lewat dua penghantar, jadi panjang yang dihitung 2 × 50 m. V_drop = 2 × ρ × L × I / A = 2 × 1,72×10⁻⁸ × 50 × 16 ÷ (2,5×10⁻⁶) = 11,0 V. Terhadap 220 V itu 5%, melewati batas PUIL 3% untuk penerangan — penampang kabel harus diperbesar."
  },
  {
   "type": "tf",
   "q": "Menurut PUIL, jatuh tegangan maksimum untuk sirkuit penerangan adalah 3% dari tegangan nominal.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. PUIL 2011 membatasi jatuh tegangan 3% untuk penerangan dan 5% untuk beban lain seperti motor, dihitung dari titik asal sampai titik beban. Pada 220 V, 3% berarti sekitar 6,6 V.",
   "hint": "Berapa volt 3% dari 220 V?"
  },
  {
   "type": "pg",
   "q": "Apa keunggulan isolasi XLPE dibandingkan PVC?",
   "opts": [
    "Lebih murah",
    "Suhu operasi 90°C continuous (PVC 70°C) → KHA lebih tinggi + tahan short circuit 250°C",
    "Lebih tipis",
    "Lebih ringan"
   ],
   "a": 1,
   "explain": "XLPE: rating 90°C normal, 250°C short circuit 5s, self-healing, UV resistant (if jacketed), longer life. Dipakai di MV cable & critical LV. PVC: 70°/160°C, cheaper."
  },
  {
   "type": "case",
   "caseText": "Instalasi industri Indramayu: motor 50kW, 3-fasa 400V, cos φ 0.85, efisiensi 93%. Kabel panjang 80m dari MCC ke motor.",
   "q": "Motor 50 kW dengan efisiensi 93% disuplai dari panel 400 V 3 fasa (cos φ 0,85) melalui kabel NYY sepanjang 80 m. Berapa penampang kabel minimum yang dipakai?",
   "opts": [
    "2.5 mm²",
    "16 mm²",
    "25 mm²",
    "50 mm²"
   ],
   "a": 2,
   "explain": "Daya yang ditarik dari jaringan: P = 50 ÷ 0,93 = 53,8 kW. Arus kerja: I = 53.800 ÷ (√3 × 400 × 0,85) = 91 A. Kabel harus punya KHA di atas 91 A dan rugi tegangan sepanjang 80 m masih wajar: NYY 25 mm² berkemampuan ±90–100 A memenuhi keduanya. Arus asut motor mencapai 6 × 91 = 546 A, tetapi hanya sesaat sehingga yang menentukan tetap arus kerjanya."
  },
  {
   "type": "pg",
   "q": "Untuk pemasangan seperti apa kabel berarmor (NYFGbY) dipakai?",
   "opts": [
    "Indoor only",
    "Direct burial underground tanpa ducting + tempat dengan risiko mekanis",
    "Di pohon",
    "Dinding tipis"
   ],
   "a": 1,
   "explain": "Steel wire armour (SWA): mechanical protection dari penggalian, batu, gigitan tikus. Underground direct burial. Armour juga jadi jalur grounding tambahan (bila bonded)."
  },
  {
   "type": "pg",
   "q": "Menurut SNI/PUIL, warna apa yang dipakai untuk penghantar pembumian (PE)?",
   "opts": [
    "Merah",
    "Biru",
    "Kuning-hijau belang-belang",
    "Hitam"
   ],
   "a": 2,
   "explain": "GREEN-YELLOW striped universal (IEC, PUIL, NEC). Tidak boleh dipakai untuk tujuan lain. Hanya biru untuk netral; kuning-hijau khusus PE. Kedua tidak boleh bertukar."
  },
  {
   "type": "tf",
   "q": "Kabel yang terlalu panjang TANPA derate penampang bisa menyebabkan voltage drop berlebihan dan motor kerja pada tegangan rendah.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Low V → motor overheat (arus naik compensate), torque turun, efisiensi drop. Voltage drop calculation WAJIB untuk cable sizing, bukan cuma KHA."
  },
  {
   "type": "pg",
   "q": "Di area seperti apa kabel tahan api (FRC/FRLS) dipakai?",
   "opts": [
    "Semua rumah",
    "Area high-fire risk: tangga emergency, fire alarm, elevator, public building",
    "Underground saja",
    "Tidak pernah"
   ],
   "a": 1,
   "explain": "FRC (fire-resistant): maintain circuit integrity during fire (30-120 min per IEC 60331). FRLS (low smoke, zero halogen): reduce toxic smoke. Code requirement untuk life-safety circuits."
  },
  {
   "type": "pg",
   "q": "Untuk instalasi industri yang sering berubah dan berkembang, mana yang lebih sesuai: cable tray atau konduit?",
   "opts": [
    "Konduit selalu lebih baik",
    "Cable tray — pemasangan lebih mudah, pengembangan lebih fleksibel, dan pelepasan panas lebih baik",
    "Tanam langsung di lantai",
    "Tanpa penyangga apa pun"
   ],
   "a": 1,
   "explain": "Cable tray terbuka atau berlubang memberi penyangga mekanis, pelepasan panas yang baik, dan kemudahan menambah kabel di kemudian hari. PUIL dan NEC mengizinkannya untuk industri, dengan syarat tray dibumikan dengan benar.",
   "hint": "Bagaimana menambah lima kabel baru tahun depan pada konduit yang sudah penuh?"
  },
  {
   "type": "calc",
   "calc": "P = I²R = I² × ρ × L/A",
   "q": "Kabel tembaga 10 mm² mengalirkan arus 50 A (ρ_Cu = 1,72×10⁻⁸ Ω·m). Berapa daya yang terbuang menjadi panas pada setiap meter kabel?",
   "opts": [
    "0.43 W/m",
    "4.3 W/m",
    "43 W/m",
    "430 W/m"
   ],
   "a": 1,
   "explain": "Resistansi per meter: R = ρ / A = 1,72×10⁻⁸ ÷ (10×10⁻⁶) = 0,00172 Ω/m. Rugi daya: P = I² × R = 50² × 0,00172 = 2.500 × 0,00172 = 4,3 W/m. Pada kabel 100 m berarti 430 W terbuang jadi panas — alasan penampang kabel tidak boleh dipilih pas-pasan."
  },
  {
   "type": "pg",
   "q": "Berapa radius tekukan minimum untuk kabel XLPE tegangan menengah?",
   "opts": [
    "Lebih kecil lebih baik",
    "Biasanya 12-15× OD (outer diameter) — melebihi bisa damage insulation",
    "Sebebasnya",
    "5 cm"
   ],
   "a": 1,
   "explain": "Over-bend: stress + kerusakan isolasi permanen (crazing, void). Power cables: 12-15× OD minimum. Armoured: 15-20× OD. Harus follow manufacturer data sheet."
  },
  {
   "type": "case",
   "caseText": "Inspeksi kabel NYM 3×2.5 mm² 5 tahun pakai di Indramayu (tropis, lembap). Insulasi getas, crack, warna fade.",
   "q": "Kabel NYM yang dipasang di luar ruangan menjadi getas dan isolasinya retak setelah beberapa tahun. Apa akar masalah dan tindakannya?",
   "opts": [
    "Normal aging",
    "UV degradation (tidak cocok outdoor) + panas tropis + lembap → replace dengan NYY/XLPE yang UV + weather resistant",
    "Merek kabel palsu",
    "Instalasi salah"
   ],
   "a": 1,
   "explain": "NYM PVC tidak UV-rated. Indoor only per spec. Outdoor → NYY (PVC thicker + UV-inhibitor) atau XLPE. Inspection & replace. Lesson: spec kabel sesuai environment (indoor/outdoor/underground)."
  }
 ],
 "1.19": [
  {
   "type": "pg",
   "q": "IP rating merupakan singkatan dari apa?",
   "opts": [
    "Internal Protection",
    "Ingress Protection (IEC 60529) — proteksi ingress solid + water",
    "IP Address",
    "International Protocol"
   ],
   "a": 1,
   "explain": "IEC 60529: IP XY dimana X=solid ingress (0-6), Y=water ingress (0-8+). Contoh: IP44 = tahan objek 1mm+ splashing water, IP65 = dust-tight + water jet, IP68 = dust-tight + immersion."
  },
  {
   "type": "pg",
   "q": "Pada IP rating, apa arti digit kedua bernilai '5'?",
   "opts": [
    "Submerged",
    "Water jet from any direction (low pressure)",
    "Vapor only",
    "Dust proof"
   ],
   "a": 1,
   "explain": "Second digit: 0=none, 1=drip, 2=drip 15°, 3=spray 60°, 4=splash, 5=water jet, 6=powerful jet, 7=immersion 1m/30min, 8=continuous immersion (manufacturer defines depth)."
  },
  {
   "type": "pg",
   "q": "Untuk lokasi seperti apa stop kontak ber-IP44 cocok dipakai?",
   "opts": [
    "Indoor dry",
    "Indoor dengan occasional splash (dapur, toilet dinding)",
    "Outdoor langsung hujan",
    "Submerged"
   ],
   "a": 1,
   "explain": "IP44: 1mm object ingress + splash water. Cocok kamar mandi (not direct spray), dapur dinding, outdoor covered/awning. Outdoor langsung hujan butuh IP54/65."
  },
  {
   "type": "svg",
   "svg": "<svg viewBox='0 0 340 180' xmlns='http://www.w3.org/2000/svg'><circle cx='80' cy='90' r='8' fill='#1a1d2e'/><line x1='80' y1='98' x2='80' y2='130' stroke='#1a1d2e' stroke-width='2'/><text x='80' y='145' text-anchor='middle' font-family='Georgia' font-size='10' fill='#1a1d2e'>Common</text><text x='80' y='80' text-anchor='middle' font-family='Georgia' font-size='10' fill='#1a1d2e'>SW1</text><line x1='80' y1='90' x2='130' y2='60' stroke='#c9a96e' stroke-width='2'/><circle cx='130' cy='60' r='6' fill='none' stroke='#1a1d2e' stroke-width='2'/><circle cx='200' cy='60' r='6' fill='none' stroke='#1a1d2e' stroke-width='2'/><circle cx='200' cy='120' r='6' fill='none' stroke='#1a1d2e' stroke-width='2'/><line x1='130' y1='60' x2='200' y2='60' stroke='#1a1d2e' stroke-width='2'/><line x1='130' y1='60' x2='130' y2='130' stroke='#1a1d2e' stroke-width='2' stroke-dasharray='4,2'/><line x1='200' y1='90' x2='250' y2='90' stroke='#c9a96e' stroke-width='2'/><circle cx='260' cy='90' r='10' fill='#fc0' stroke='#1a1d2e' stroke-width='2'/><text x='260' y='95' text-anchor='middle' font-family='Arial' font-size='12' fill='#1a1d2e'>⊙</text><text x='200' y='50' text-anchor='middle' font-family='Georgia' font-size='10' fill='#1a1d2e'>SW2</text><text x='260' y='120' text-anchor='middle' font-family='Georgia' font-size='10' fill='#1a1d2e'>LAMP</text></svg>",
   "q": "Diagram menunjukkan konfigurasi saklar untuk mengendalikan satu lampu dari dua lokasi. Rangkaian ini disebut apa?",
   "opts": [
    "One-way",
    "Two-way (hotel / staircase)",
    "Motor control",
    "DC only"
   ],
   "a": 1,
   "explain": "Two-way / staircase / hotel switch: 2 SPDT switches, lampu bisa on/off dari kedua tempat. Common di tangga, lorong, kamar tidur."
  },
  {
   "type": "pg",
   "q": "Stop kontak standar Indonesia memakai tipe pin yang mana?",
   "opts": [
    "Standar US 2-flat",
    "Type F / Schuko (2-round + grounding pin)",
    "Type G (3-pin UK)",
    "Type I"
   ],
   "a": 1,
   "explain": "Indonesia pakai Type F (Schuko, German): 2 pin round (fasa+netral) + side ground contact. 230V 50Hz. Compatible Type C (Euro 2-pin non-grounded) untuk peralatan kecil."
  },
  {
   "type": "tf",
   "q": "Saklar harus memutus HANYA konduktor fasa (L), bukan netral.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR (untuk single-phase). Saklar di jalur fasa → saat off, tidak ada voltage di fitting → aman untuk maintenance. Saklar di netral = fitting tetap live → bahaya. Double-pole switch memutus keduanya."
  },
  {
   "type": "pg",
   "q": "Apa keunggulan konektor push-in (wago) dibandingkan terminal blok berulir?",
   "opts": [
    "Screw lebih baik",
    "Push-in (wago): lebih cepat, konsisten torque, lebih aman (no over/under tighten)",
    "Tidak ada beda",
    "Push-in tidak tahan"
   ],
   "a": 1,
   "explain": "Push-in connector: spring-loaded, pre-set pressure. Advantages: speed, no torque error, vibration resistant. Trade-off: lebih mahal per unit, harder untuk stranded wire tebal."
  },
  {
   "type": "pg",
   "q": "Mengapa torsi pengencangan sekrup terminal kabel itu penting?",
   "opts": [
    "Estetika",
    "Loose connection = arcing + heating + fire risk; over-tight = damage konduktor",
    "Tidak penting",
    "Untuk putus"
   ],
   "a": 1,
   "explain": "Torque spec per manufacturer (Nm). Under-torque: bad contact, heat, fire. Over-torque: stripped thread, fractured strand. Torque wrench mandatory untuk panel komersial. Check ulang setelah 1 bulan."
  },
  {
   "type": "case",
   "caseText": "Kamar mandi dengan shower butuh stop kontak (untuk mesin cuci) dan saklar lampu. Area kerja: lembap, dekat shower.",
   "q": "Sebuah stop kontak akan dipasang di kamar mandi. Spesifikasi seperti apa yang tepat?",
   "opts": [
    "Stop kontak normal",
    "IP44 minimum (zone 2) atau IP55 (zone 1) + RCD 30mA dedicated + kabel NYM dengan grounding",
    "Stop kontak outdoor",
    "Tidak boleh ada stop kontak"
   ],
   "a": 1,
   "explain": "PUIL zone khusus kamar mandi: zone 0 (dalam tub) no device, zone 1 (di atas tub) SELV 12V only, zone 2 (splash zone) IP44 RCD-protected. RCD 30mA MANDATORY. Distance from shower >60cm."
  },
  {
   "type": "pg",
   "q": "Berapa rating arus stop kontak standar untuk rumah di Indonesia?",
   "opts": [
    "6A",
    "10A",
    "13A",
    "16A"
   ],
   "a": 3,
   "explain": "Stop kontak Schuko Indonesia: rating 16A, 250V. Compatible dengan plug standar. MCB proteksi 16A. Max beban continuous 12.8A (80% rule)."
  },
  {
   "type": "pg",
   "q": "Untuk lokasi seperti apa junction box ber-IP20 dipakai?",
   "opts": [
    "Outdoor use",
    "Indoor dry: dust protection terhadap jari, no water protection",
    "Underground",
    "Splash zone"
   ],
   "a": 1,
   "explain": "IP20: 12.5mm finger protection + no water protection. Indoor dry only: dinding batu, ceiling, cable tray indoor. Tidak untuk basement basah, outdoor, kitchen counter."
  },
  {
   "type": "tf",
   "q": "Kabel tembaga 2,5 mm² boleh disambung langsung ke kabel aluminium 2,5 mm² memakai terminal biasa.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Kontak langsung tembaga-aluminium menimbulkan korosi galvanis dan oksidasi yang menaikkan tahanan sambungan dan menjadi titik panas. Gunakan konektor bimetal khusus Cu-Al atau terminal dengan gemuk anti-oksidasi.",
   "hint": "Apa yang terjadi bila dua logam berbeda bersentuhan dalam kondisi lembap?"
  },
  {
   "type": "pg",
   "q": "Berapa IP rating minimum untuk fitting lampu taman di luar ruangan?",
   "opts": [
    "IP20",
    "IP44",
    "IP54/65",
    "Tidak perlu IP"
   ],
   "a": 2,
   "explain": "Outdoor fitting langsung hujan: IP54 minimum (dust protected + splash all direction), IP65 recommended untuk area terbuka. UV-resistant housing juga needed."
  },
  {
   "type": "pg",
   "q": "Untuk apa terminal block DIN-rail dipakai?",
   "opts": [
    "Dekorasi",
    "Cable distribution & connection point di panel industri, standar mounting 35mm rail",
    "Rumah",
    "Outdoor"
   ],
   "a": 1,
   "explain": "DIN rail 35mm = standar universal panel industrial. Terminal block, MCB, RCD, PLC modules, relay semua mount di DIN rail. Phoenix Contact, Wago, Entrelec brands."
  },
  {
   "type": "pg",
   "q": "Apa fungsi fitur shutter pada stop kontak?",
   "opts": [
    "Hanya estetika",
    "Shutter otomatis tutup lubang saat plug dilepas — cegah anak masukkan jari/benda",
    "Anti-thief",
    "Suara"
   ],
   "a": 1,
   "explain": "Child-proof shutter: shutter internal buka hanya saat kedua pin plug masuk bersamaan. Cegah electrocution anak. UK regulasi mandatory; Indonesia optional (best practice untuk rumah ada anak)."
  },
  {
   "type": "pg",
   "q": "Bahan seperti apa yang dipakai untuk enclosure tahan cuaca?",
   "opts": [
    "Sembarang",
    "Polycarbonate UV-stabilized atau aluminum die-cast + gasket + IP65+ dengan drain",
    "Plastik tipis",
    "Semua sama"
   ],
   "a": 1,
   "explain": "Outdoor enclosure IEC 62208: UV-resistant (polycarbonate atau aluminum), gasket EPDM (weather seal), breathing vent atau drain (prevent condensation), lockable. Rating IP65 outdoor common."
  },
  {
   "type": "pg",
   "q": "Apa fungsi cable gland pada sebuah enclosure?",
   "opts": [
    "Dekorasi",
    "Seal dimana kabel masuk enclosure: weatherproof + strain relief",
    "Warna",
    "Mounting saja"
   ],
   "a": 1,
   "explain": "Cable gland: seal entry point, sekaligus strain relief (kabel tidak bisa ditarik lepas). Material: plastic (IP68), metal (industri), Ex-proof (hazardous area). Match IP rating enclosure."
  },
  {
   "type": "pg",
   "q": "Stop kontak standar Indonesia tipe F (Schuko) memiliki bentuk seperti apa?",
   "opts": [
    "1 lubang",
    "2 round pins (4.8mm Ø) jarak 19mm + 2 metal grounding clips di samping (untuk plug Type F)",
    "3 pin",
    "5 lubang"
   ],
   "a": 1,
   "explain": "Stop kontak Indonesia mengikuti standar IEC 60083 'Type-F' (juga disebut Schuko, asal Jerman): (1) 2 ROUND PIN — diameter 4.8 mm, panjang 19 mm, jarak antar pin 19 mm; karena diameter besar (vs Type-C 4.0 mm), Type-F socket bisa accept BOTH Type-C plug (kecil, 2 pin tanpa ground) dan Type-F plug (dengan ground); (2) 2 METAL GROUNDING CLIPS — di sisi atas & bawah socket, mengontak rim plug Type-F (yang punya extension grounding); ini WAJIB konek ke PE conductor (kuning-hijau); (3) RATING — 16 A 250V AC (standar rumah). Plug Type-C ('Europlug', 2 pin) BISA dimasukkan ke socket Type-F tapi tidak terkoneksi grounding (acceptable untuk peralatan double-insulated class II yang tidak butuh ground). Kebanyakan elektronik konsumer Indonesia (charger, lampu, kipas) pakai plug Type-C; AC, kulkas, microwave pakai Type-F (butuh ground). Indonesia tidak pakai Type-G UK (3 pin persegi) atau Type-A USA (2 pin pipih). Untuk import peralatan dengan plug aneh: pakai adapter atau ganti plug Type-F lokal. PUIL 2011/2020 mensyaratkan ground wajib di stop kontak baru (tidak boleh socket 2-pin tanpa ground)."
  }
 ],
 "1.20": [
  {
   "type": "pg",
   "q": "Standar mana yang mengatur simbol kelistrikan yang dipakai di Indonesia?",
   "opts": [
    "IEC 60617",
    "ANSI Y32",
    "SNI 04-0225",
    "Semua dipakai di Indonesia"
   ],
   "a": 3,
   "explain": "IEC 60617: simbol internasional. ANSI: US tradition. SNI 04-0225 / PUIL: Indonesia adopt IEC sebagai base. Drawing harus consistent 1 standard per project."
  },
  {
   "type": "pg",
   "q": "Bagaimana bentuk simbol resistor menurut standar IEC?",
   "opts": [
    "Zig-zag",
    "Persegi panjang / rectangle",
    "Lingkaran",
    "Segitiga"
   ],
   "a": 1,
   "explain": "IEC 60617: resistor = rectangle (kotak panjang). ANSI: zig-zag (gigi gergaji). Kedua valid tapi beda standar."
  },
  {
   "type": "pg",
   "q": "Bagaimana bentuk simbol kapasitor?",
   "opts": [
    "2 garis paralel",
    "Kotak",
    "Lingkaran",
    "Segitiga"
   ],
   "a": 0,
   "explain": "Kapasitor = 2 garis paralel (representasi plat). Polar: 1 garis melengkung (-). Variable: panah diagonal. IEC + ANSI sama untuk simbol ini."
  },
  {
   "type": "pg",
   "q": "Bagaimana bentuk simbol pembumian (ground) yang paling umum?",
   "opts": [
    "3 garis horizontal bertumpuk",
    "Segitiga",
    "Lingkaran",
    "Silang"
   ],
   "a": 0,
   "explain": "Ground (earth): 3 garis horizontal mengecil ke bawah. Variasi: chassis ground (segitiga terbalik terbuka), signal ground (lingkaran)."
  },
  {
   "type": "svg",
   "svg": "<svg viewBox='0 0 340 180' xmlns='http://www.w3.org/2000/svg'><line x1='30' y1='90' x2='60' y2='90' stroke='#1a1d2e' stroke-width='2'/><rect x='60' y='80' width='40' height='20' fill='white' stroke='#1a1d2e' stroke-width='2'/><line x1='100' y1='90' x2='130' y2='90' stroke='#1a1d2e' stroke-width='2'/><text x='80' y='75' text-anchor='middle' font-family='Georgia' font-size='11' fill='#1a1d2e'>A</text><line x1='170' y1='90' x2='200' y2='90' stroke='#1a1d2e' stroke-width='2'/><line x1='200' y1='80' x2='200' y2='100' stroke='#1a1d2e' stroke-width='2'/><line x1='210' y1='80' x2='210' y2='100' stroke='#1a1d2e' stroke-width='2'/><line x1='210' y1='90' x2='240' y2='90' stroke='#1a1d2e' stroke-width='2'/><text x='205' y='75' text-anchor='middle' font-family='Georgia' font-size='11' fill='#1a1d2e'>B</text><line x1='270' y1='90' x2='300' y2='90' stroke='#1a1d2e' stroke-width='2'/><line x1='300' y1='80' x2='330' y2='100' stroke='#1a1d2e' stroke-width='2'/><line x1='330' y1='80' x2='300' y2='100' stroke='#1a1d2e' stroke-width='2'/><text x='310' y='75' text-anchor='middle' font-family='Georgia' font-size='11' fill='#1a1d2e'>C</text></svg>",
   "q": "Dari tiga simbol pada gambar, mana yang merupakan kapasitor?",
   "opts": [
    "A",
    "B",
    "C",
    "Semua"
   ],
   "a": 1,
   "explain": "A = resistor (rectangle), B = kapasitor (2 garis paralel), C = saklar terbuka (silang). Kenali bentuk dasar simbol."
  },
  {
   "type": "pg",
   "q": "Bagaimana bentuk simbol motor listrik menurut standar IEC?",
   "opts": [
    "Kotak dengan huruf M",
    "Lingkaran dengan M",
    "Segitiga",
    "Garis lurus"
   ],
   "a": 1,
   "explain": "Motor: lingkaran dengan huruf M di dalam. 3-fasa: M3~ atau M dengan 3 garis. DC: M= atau rotating ring + commutator detail."
  },
  {
   "type": "tf",
   "q": "Dalam diagram SLD (Single Line Diagram), 1 garis mewakili 3 fasa + netral (4 konduktor fisik).",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. SLD = representasi simplify: 1 garis = multi-phase system. Memudahkan overview architecture. Detail per fasa di wiring diagram terpisah."
  },
  {
   "type": "pg",
   "q": "Bagaimana bentuk simbol kumparan (coil) relay?",
   "opts": [
    "Lingkaran",
    "Kotak/rectangle dengan representasi coil",
    "Segitiga",
    "Silang"
   ],
   "a": 1,
   "explain": "Relay coil: rectangle sederhana dengan terminal keluar (atau lingkaran dengan tanda + cross-hatch). Contact NO/NC terpisah dengan referensi (e.g., K1/1 = kontak ke-1 dari relay K1)."
  },
  {
   "type": "pg",
   "q": "Dua kabel yang bersilangan tetapi tidak saling terhubung ditandai dengan simbol apa?",
   "opts": [
    "X silang",
    "Hop/jumper (setengah lingkaran) pada salah satu kabel, atau simply cross (no dot)",
    "Titik besar",
    "Tidak boleh digambar"
   ],
   "a": 1,
   "explain": "IEC convention: kabel crossing tanpa dot = tidak connect. Dengan dot = connect (T-junction). Hop (half-circle) = optional clarity. Jangan keliru dot vs no-dot."
  },
  {
   "type": "pg",
   "q": "Penomoran kabel dan terminal di panel disebut apa?",
   "opts": [
    "Tag number",
    "Wire marking / ferrule number (1,2,3 atau L1,L2,L3 standar)",
    "Product ID",
    "Serial number"
   ],
   "a": 1,
   "explain": "Wire number: label di setiap konduktor sesuai diagram. Ferrule printed number → trace back ke drawing. Penting untuk maintenance, troubleshooting, modifikasi."
  },
  {
   "type": "pg",
   "q": "Apa yang disediakan pustaka simbol (symbol library) di AutoCAD Electrical atau EPLAN?",
   "opts": [
    "Manual drawing",
    "Pre-made block library sesuai IEC/NFPA standard, auto-numbering, BOM generation",
    "Hanya rectangle",
    "Tidak ada"
   ],
   "a": 1,
   "explain": "Professional tools: EPLAN, AutoCAD Electrical, SEE Electrical. Library: 5000+ symbols. Auto-cross-reference contact NO/NC, auto-generate BOM, wire list, panel layout."
  },
  {
   "type": "pg",
   "q": "Apa saja yang harus dimuat kotak informasi (block title) di pojok gambar teknik?",
   "opts": [
    "Tidak perlu",
    "Wajib: nama project, drawing title, drawing number, revision, date, designer, approver, scale",
    "Hanya nama",
    "Logo"
   ],
   "a": 1,
   "explain": "Title block IEC ISO 5457: info lengkap untuk traceability. Setiap drawing unique number + revision history. Critical untuk audit, modification, legal."
  },
  {
   "type": "pg",
   "q": "Apa fungsi revision cloud pada sebuah gambar teknik?",
   "opts": [
    "Ornamen",
    "Highlight area yang di-revisi + revision number segitiga, dengan entry di revision table",
    "Acak",
    "Tidak penting"
   ],
   "a": 1,
   "explain": "Cloud around modified area + triangle with rev number. Revision block records: date, description, initial. Wajib untuk change control. Baca latest rev!"
  },
  {
   "type": "pg",
   "q": "Bagaimana bentuk simbol fuse yang paling umum?",
   "opts": [
    "Kotak dengan tulisan FUSE",
    "Rectangle panjang dengan garis di dalam (kedua ujung terminal)",
    "Lingkaran",
    "Segitiga"
   ],
   "a": 1,
   "explain": "Fuse: rectangle with line through middle (element), atau cylinder shape. Variasi HRC, NH, glass cartridge masing-masing beda simbol. Label rating (A) + class."
  },
  {
   "type": "pg",
   "q": "Bahasa apa yang wajib dipakai untuk pelabelan gambar teknik di Indonesia?",
   "opts": [
    "Hanya Inggris",
    "Bahasa Indonesia (atau bilingual) sesuai standar BSN",
    "Cina",
    "Tanpa label"
   ],
   "a": 1,
   "explain": "SNI / KAN / BSN: drawing resmi wajib Bahasa Indonesia. Untuk project internasional atau spec EN: bilingual ID/EN acceptable. Legal drawing (SLO, as-built) HARUS bahasa Indonesia."
  },
  {
   "type": "pg",
   "q": "Apa yang dimaksud dengan as-built drawing?",
   "opts": [
    "Drawing original",
    "Drawing FINAL yang merefleksikan kondisi aktual instalasi setelah selesai (termasuk semua perubahan field)",
    "Concept",
    "Sketch"
   ],
   "a": 1,
   "explain": "As-built ≠ design drawing. Revisi per change field (any modification, re-routing, substitusi). Handover ke owner. Critical untuk future maintenance. Often neglected → bahaya karena info wrong."
  },
  {
   "type": "pg",
   "q": "Skala berapa yang biasa dipakai untuk gambar tata letak panel?",
   "opts": [
    "1:1",
    "1:10 untuk panel layout, schematic tidak berskala",
    "1:1000",
    "Tidak ada"
   ],
   "a": 1,
   "explain": "Panel layout fisik: 1:10 atau 1:20 untuk fit paper. Schematic: tidak berskala (logical only), grid 5mm common untuk alignment. Layout berskala untuk instalasi, dimensioning."
  },
  {
   "type": "tf",
   "q": "Semua gambar kelistrikan wajib mencantumkan panah arah utara.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Panah utara diperlukan untuk denah dan tata letak lokasi yang bersifat spasial. Diagram skematik dan diagram satu garis bersifat logis, bukan spasial, sehingga tidak memerlukannya.",
   "hint": "Apakah diagram satu garis menggambarkan posisi geografis peralatan?"
  },
  {
   "type": "pg",
   "q": "Bagaimana konektor IDC (Insulation Displacement Connector) digambarkan?",
   "opts": [
    "Sama terminal biasa",
    "Biasanya rectangle dengan internal teeth/blade — pierce isolation",
    "Lingkaran",
    "Silang"
   ],
   "a": 1,
   "explain": "IDC: technology untuk network/telecom connection (Cat6 RJ45). Pierce insulation jack. Simbol: rectangle dengan teeth/blade implied. Common di data cable, not power."
  },
  {
   "type": "pg",
   "q": "Penandaan peralatan di plant seperti 'CB-01' atau 'M101' mengikuti aturan apa?",
   "opts": [
    "Bebas",
    "Sesuai KKS (Kraftwerk Kennzeichensystem) atau plant tagging standard: function code + number",
    "Hanya nomor",
    "Alphabet"
   ],
   "a": 1,
   "explain": "Tagging standard (e.g., KKS, ISA S5.1): systematic identifier. F+function+number. CB = Circuit Breaker, M = Motor, TR = Transformer. Uniformity across drawings + P&ID."
  }
 ],
 "1.21": [
  {
   "type": "pg",
   "q": "Apa yang dimaksud dengan Single Line Diagram (SLD)?",
   "opts": [
    "Detail wiring per fasa",
    "Representasi simplified 1 line untuk multi-phase, fokus pada arsitektur sistem",
    "Only 1 kabel fisik",
    "Gambar sketch"
   ],
   "a": 1,
   "explain": "SLD: 1 garis = multi-phase (3-fasa+N+PE semua di 1 line). Show: source, trafo, busbar, CB, load. Level planning & overview. Paling penting dari semua drawing."
  },
  {
   "type": "pg",
   "q": "Komponen apa saja yang wajib ada dalam SLD sebuah sistem industri?",
   "opts": [
    "Hanya CB",
    "Incoming source, trafo (jika ada), main CB, busbar, sub-feeder CB, kapasitor bank, protection devices, load summary",
    "Lampu saja",
    "Estetika"
   ],
   "a": 1,
   "explain": "Complete SLD: source + trafo + proteksi + distribution + load. Plus: CT/PT, relay, grounding, surge arrester. Informasi: rating, KA, setting, cable size."
  },
  {
   "type": "svg",
   "svg": "<svg viewBox='0 0 340 200' xmlns='http://www.w3.org/2000/svg'><rect x='140' y='20' width='60' height='30' fill='#c9a96e' opacity='0.3' stroke='#1a1d2e' stroke-width='2'/><text x='170' y='40' text-anchor='middle' font-family='Georgia' font-size='11' fill='#1a1d2e'>Utility 20kV</text><line x1='170' y1='50' x2='170' y2='70' stroke='#1a1d2e' stroke-width='2'/><circle cx='170' cy='80' r='10' fill='none' stroke='#1a1d2e' stroke-width='2'/><circle cx='170' cy='90' r='10' fill='none' stroke='#1a1d2e' stroke-width='2'/><text x='190' y='90' font-family='Georgia' font-size='10' fill='#1a1d2e'>Trafo</text><line x1='170' y1='100' x2='170' y2='120' stroke='#1a1d2e' stroke-width='2'/><line x1='40' y1='120' x2='310' y2='120' stroke='#1a1d2e' stroke-width='3'/><text x='310' y='115' font-family='Georgia' font-size='10' fill='#1a1d2e'>Busbar 400V</text><line x1='80' y1='120' x2='80' y2='150' stroke='#1a1d2e' stroke-width='2'/><rect x='72' y='150' width='16' height='16' fill='white' stroke='#1a1d2e' stroke-width='2'/><text x='80' y='162' text-anchor='middle' font-family='Arial' font-size='10' fill='#1a1d2e'>CB</text><line x1='80' y1='166' x2='80' y2='185' stroke='#1a1d2e' stroke-width='2'/><text x='80' y='198' text-anchor='middle' font-family='Georgia' font-size='10' fill='#1a1d2e'>Feeder 1</text><line x1='170' y1='120' x2='170' y2='150' stroke='#1a1d2e' stroke-width='2'/><rect x='162' y='150' width='16' height='16' fill='white' stroke='#1a1d2e' stroke-width='2'/><line x1='170' y1='166' x2='170' y2='185' stroke='#1a1d2e' stroke-width='2'/><text x='170' y='198' text-anchor='middle' font-family='Georgia' font-size='10' fill='#1a1d2e'>Motor M1</text><line x1='260' y1='120' x2='260' y2='150' stroke='#1a1d2e' stroke-width='2'/><rect x='252' y='150' width='16' height='16' fill='white' stroke='#1a1d2e' stroke-width='2'/><line x1='260' y1='166' x2='260' y2='185' stroke='#1a1d2e' stroke-width='2'/><text x='260' y='198' text-anchor='middle' font-family='Georgia' font-size='10' fill='#1a1d2e'>Lamp</text></svg>",
   "q": "Dari SLD pada gambar, apa fungsi trafo 20 kV/400 V?",
   "opts": [
    "Menaikkan tegangan",
    "Step-down dari MV utility ke LV panel distribusi",
    "Tidak ada",
    "Isolasi saja"
   ],
   "a": 1,
   "explain": "SLD typical industri: utility MV (20kV) → trafo distribution → LV busbar (400V) → feeders to loads (motor, lighting, MCC). Trafo step-down 20kV ke 400V."
  },
  {
   "type": "pg",
   "q": "Sebuah wiring diagram panel kontrol motor umumnya terdiri dari bagian apa saja?",
   "opts": [
    "Hanya main circuit",
    "Main (power) circuit + control (auxiliary) circuit — biasanya di halaman terpisah",
    "Tidak perlu",
    "Gabungan kacau"
   ],
   "a": 1,
   "explain": "Panel drawing: (1) main circuit (power, daya besar dari CB ke motor via contactor), (2) control circuit (auxiliary 24V atau 230V untuk kontak relay, PB, lampu indikator). Separasi untuk clarity."
  },
  {
   "type": "pg",
   "q": "Komponen apa saja yang menyusun rangkaian starter motor DOL (Direct On-Line)?",
   "opts": [
    "CB+contactor only",
    "CB main + overload relay + contactor + start/stop push button + aux contact",
    "Resistor",
    "VFD"
   ],
   "a": 1,
   "explain": "DOL starter: MCB (short protection) + kontaktor KM (switch) + TOR thermal overload (overload protection) + PB_S/PB_ST (start/stop) + kontak K1/1 (seal-in). Seal-in contact self-hold."
  },
  {
   "type": "pg",
   "q": "Apa fungsi seal-in contact (kontak pengunci) pada rangkaian starter motor?",
   "opts": [
    "Tidak ada",
    "Self-hold coil kontaktor setelah tombol start dilepas, lewat aux contact sendiri",
    "Proteksi",
    "Timer"
   ],
   "a": 1,
   "explain": "Setelah Start PB dilepas, seal-in (NO aux contact K1/1) tetap supply coil → kontaktor stay energized. Stop PB interrupt circuit → release. Basic self-latching."
  },
  {
   "type": "svg",
   "svg": "<svg viewBox='0 0 340 220' xmlns='http://www.w3.org/2000/svg'><line x1='30' y1='30' x2='320' y2='30' stroke='#1a1d2e' stroke-width='2'/><line x1='30' y1='200' x2='320' y2='200' stroke='#1a1d2e' stroke-width='2'/><text x='15' y='35' font-family='Georgia' font-size='10' fill='#c9a96e'>L</text><text x='15' y='205' font-family='Georgia' font-size='10' fill='#1a1d2e'>N</text><line x1='80' y1='30' x2='80' y2='70' stroke='#1a1d2e' stroke-width='2'/><circle cx='80' cy='75' r='5' fill='none' stroke='#1a1d2e' stroke-width='2'/><line x1='80' y1='80' x2='80' y2='110' stroke='#1a1d2e' stroke-width='2'/><text x='60' y='75' text-anchor='end' font-family='Arial' font-size='9' fill='#1a1d2e'>PB_STOP</text><line x1='80' y1='110' x2='130' y2='110' stroke='#1a1d2e' stroke-width='2'/><line x1='130' y1='100' x2='130' y2='120' stroke='#1a1d2e' stroke-width='2'/><line x1='140' y1='100' x2='140' y2='120' stroke='#1a1d2e' stroke-width='2'/><line x1='140' y1='110' x2='180' y2='110' stroke='#1a1d2e' stroke-width='2'/><text x='140' y='95' text-anchor='middle' font-family='Arial' font-size='9' fill='#1a1d2e'>PB_START</text><line x1='80' y1='110' x2='80' y2='140' stroke='#1a1d2e' stroke-width='2' stroke-dasharray='3,2'/><line x1='80' y1='140' x2='130' y2='140' stroke='#1a1d2e' stroke-width='2' stroke-dasharray='3,2'/><text x='105' y='155' font-family='Arial' font-size='9' fill='#c9a96e'>K1/1 seal-in</text><rect x='175' y='100' width='40' height='20' fill='white' stroke='#1a1d2e' stroke-width='2'/><text x='195' y='115' text-anchor='middle' font-family='Arial' font-size='10' fill='#1a1d2e'>K1</text><line x1='215' y1='110' x2='250' y2='110' stroke='#1a1d2e' stroke-width='2'/><line x1='250' y1='110' x2='250' y2='200' stroke='#1a1d2e' stroke-width='2'/></svg>",
   "q": "Dari rangkaian kontrol starter motor pada gambar, apa yang terjadi pada kontaktor K1 saat tombol START dilepas?",
   "opts": [
    "OFF langsung",
    "Tetap ON karena seal-in contact K1/1 (paralel dengan PB_START) maintain circuit",
    "Blinking",
    "Tergantung timer"
   ],
   "a": 1,
   "explain": "Seal-in K1/1 (NO aux) paralel dengan PB_START. Begitu K1 energized (via PB_START), K1/1 close → maintain circuit even PB_START released. PB_STOP (NC) interrupt = drop K1."
  },
  {
   "type": "pg",
   "q": "Bagaimana aturan penamaan kumparan dan kontak sebuah kontaktor K1?",
   "opts": [
    "Bebas",
    "K1 = coil. Kontak: K1/1, K1/2 (utama), K1/13-14 (aux NO), K1/21-22 (aux NC) per IEC",
    "Cuma angka",
    "Tidak ada"
   ],
   "a": 1,
   "explain": "IEC 60445: kontak nomor standar. Utama: 1-2, 3-4, 5-6 (3 pole). Aux NO: 13-14, 23-24. Aux NC: 21-22, 31-32. Cross-reference K1 di banyak tempat drawing."
  },
  {
   "type": "tf",
   "q": "Drawing SLD harus diupdate setiap kali ada perubahan di lapangan, baru disebut as-built.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. As-built = refleksi reality. Setiap modifikasi (swap CB, re-route cable, tambah load) harus di-redline → as-built revised. Outdated drawing = hazard."
  },
  {
   "type": "pg",
   "q": "Apa yang dicegah oleh interlock pada rangkaian kontrol?",
   "opts": [
    "Motor run",
    "Kombinasi state berbahaya: contoh forward-reverse motor kontaktor boleh tidak on bersamaan (short 2 fasa)",
    "Power loss",
    "Noise"
   ],
   "a": 1,
   "explain": "Mechanical interlock (dilever bar) + electrical interlock (NC aux cross-wired). Safety: Y-Δ transition, forward-reverse, emergency stop. Multi-layer protection prevent operator error."
  },
  {
   "type": "pg",
   "q": "Tegangan nominal yang dicantumkan untuk sebuah peralatan harus mengikuti apa?",
   "opts": [
    "Voltage rating equipment rated (not just supply)",
    "Sama dengan supply",
    "Lebih tinggi",
    "Bebas"
   ],
   "a": 0,
   "explain": "Rating equipment (U_r) = max sustained voltage. Misal CB 'Ue 690V' OK untuk supply 400V. Mis-match: Ue < supply = breakdown; over-rated = over-spend. Match operational + overvoltage margin."
  },
  {
   "type": "tf",
   "q": "Pada SLD sistem 3-fasa, 1 garis mewakili semua 3 fasa + netral (= 4 konduktor fisik di LV, atau 3 di MV tanpa N).",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. SLD: 1 line = multi-phase. Detail konduktor jumlah di legenda / table. Contoh: '3ph+N+PE' notation di kabel spec. Visualisasi simplified, maintenance detail di wiring/cable schedule."
  },
  {
   "type": "case",
   "caseText": "Audit SLO gardu industri: inspector minta drawing as-built dan Arc Flash Study. Engineer provide SLD original (6 tahun lalu), tidak ada AF study.",
   "q": "Sebuah pabrik mengajukan perpanjangan SLO hanya dengan diagram satu garis lama — gambar as-built tidak diperbarui dan belum ada studi arc flash untuk panel industrinya. Apakah instalasi ini akan lolos audit SLO?",
   "opts": [
    "Ya, diagram satu garis lama sudah cukup",
    "Tidak — gambar as-built harus diperbarui dan studi arc flash harus dilakukan lebih dulu",
    "Tergantung kemurahan hati inspektur",
    "Lolos asalkan kontraktornya berpengalaman"
   ],
   "a": 1,
   "explain": "Audit SLO modern mengacu IEC 60364 dan, untuk instalasi industri berbahaya busur api, IEEE 1584. Gambar as-built wajib mencerminkan kondisi terkini, dan panel industri memerlukan studi arc flash beserta labelnya. Persiapannya: survei lapangan, revisi diagram satu garis, perhitungan arc flash, dan pelabelan panel.",
   "hint": "Dokumen apa yang harus mencerminkan kondisi instalasi saat ini, dan studi apa yang diwajibkan untuk panel industri?"
  },
  {
   "type": "svg",
   "svg": "<svg viewBox='0 0 320 220' xmlns='http://www.w3.org/2000/svg'><rect x='130' y='10' width='60' height='25' fill='#fef3c7' stroke='#1a1d2e' stroke-width='2'/><text x='160' y='27' text-anchor='middle' font-family='Georgia' font-size='12' font-weight='700'>20 kV</text><line x1='160' y1='35' x2='160' y2='60' stroke='#1a1d2e' stroke-width='2'/><circle cx='160' cy='75' r='15' fill='none' stroke='#1a1d2e' stroke-width='2'/><circle cx='160' cy='100' r='15' fill='none' stroke='#1a1d2e' stroke-width='2'/><text x='200' y='90' font-family='Georgia' font-size='11'>T1: 100 kVA</text><line x1='160' y1='115' x2='160' y2='130' stroke='#1a1d2e' stroke-width='2'/><rect x='130' y='130' width='60' height='15' fill='#dcfce7' stroke='#1a1d2e' stroke-width='2'/><text x='160' y='142' text-anchor='middle' font-family='Georgia' font-size='11' font-weight='700'>BUS 400V</text><line x1='160' y1='145' x2='160' y2='160' stroke='#1a1d2e' stroke-width='2'/><rect x='150' y='160' width='20' height='30' fill='#fed7aa' stroke='#1a1d2e' stroke-width='2'/><text x='160' y='180' text-anchor='middle' font-family='Georgia' font-size='10' font-weight='700'>Q1</text><text x='200' y='180' font-family='Georgia' font-size='11'>MCCB 160A</text><line x1='160' y1='190' x2='160' y2='210' stroke='#1a1d2e' stroke-width='2'/><text x='160' y='220' text-anchor='middle' font-family='Georgia' font-size='10'>ke load</text></svg>",
   "q": "Dari SLD pada gambar (sumber 20 kV → trafo T1 100 kVA → bus 400 V → MCCB Q1 160 A → beban), berapa arus nominal di sisi sekunder trafo dan mengapa Q1 dipilih 160 A?",
   "opts": [
    "I = 100A; rating breaker over-spec",
    "I = 100kVA / (√3 × 0.4kV) ≈ 144 A; Q1 dipilih 160A (>1× In, margin 10-15%) sesuai praktik standar (KHA kabel & MCCB)",
    "Tidak bisa dihitung",
    "Q1 harus 1000A"
   ],
   "a": 1,
   "explain": "Hitung arus sekunder trafo 3-fasa: I = S / (√3 × V_line) = 100.000 VA / (1,732 × 400 V) = 100.000 / 692,8 ≈ 144 A. Pemilihan MCCB Q1: rating ≥ In dengan margin: (a) 1,1× = 158 A → MCCB rating standar terdekat 160 A; (b) memberi margin untuk fluktuasi beban + thermal; (c) tidak terlalu over-sized (kalau pilih 250 A, MCB tidak akan trip saat overload sedang). Setting overload Q1 di-tune ke 1× In = 144 A (atau bahkan di-set 130-140 A kalau beban diketahui tidak akan mendekati rating trafo). Rating Icu (breaking capacity) Q1: hitung Isc di bus 400 V. Isc trafo: I_sc ≈ In × 100/Z%, untuk trafo 100 kVA Z=4-6%, Isc = 144 × 100/5 = 2.880 A = 2,88 kA. Tambah dari sumber upstream (ABB tip: 1.05× factor), final Isc ≈ 3-4 kA. Pilih Q1 dengan Icu ≥ 6 kA (PUIL minimum + margin). Kabel sekunder: KHA ≥ 144 A → minimum NYY 4×35 mm² Cu (KHA tabel ≈170 A, derate ~150 A actual). Voltage drop di kabel max 4-5% untuk panjang reasonable."
  },
  {
   "type": "tf",
   "q": "Pada serah terima proyek modern, gambar dalam bentuk digital (PDF/DWG) sudah sepenuhnya menggantikan gambar cetak.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Praktik yang lazim adalah keduanya: berkas digital (PDF untuk dibaca, DWG/EPLAN untuk diubah) sebagai arsip utama, dan cetakan untuk operator di lapangan, inspeksi LIT, serta dokumen resmi seperti SLO yang sering masih meminta tanda tangan basah. Dokumen elektronik sah secara hukum (UU ITE), tetapi kebutuhan lapangan tetap ada.",
   "hint": "Bagaimana operator membaca gambar panel saat listrik dan komputer padam?"
  }
 ],
 "1.22": [
  {
   "type": "pg",
   "q": "Apa yang ditunjukkan oleh denah instalasi listrik (floor plan electrical)?",
   "opts": [
    "Schematic circuit",
    "Tata letak fisik: titik lampu, saklar, stop kontak, panel, jalur kabel — di atas arsitek plan",
    "Sketch",
    "SLD"
   ],
   "a": 1,
   "explain": "Electrical plan overlay architect floor plan. Show position outlets, switches, lights, panels, cable tray. Dimensioning optional tapi recommended untuk installation."
  },
  {
   "type": "pg",
   "q": "Berapa tinggi pemasangan saklar lampu yang standar?",
   "opts": [
    "50 cm",
    "110-130 cm dari lantai (reachable by adult + child)",
    "200 cm",
    "Sembarang"
   ],
   "a": 1,
   "explain": "Universal design: 120 cm (± 10) = reachable untuk dewasa + kursi roda accessible. Di samping pintu (buka arah) ~120 cm from floor. Ergonomi consistent."
  },
  {
   "type": "pg",
   "q": "Berapa tingkat penerangan minimum untuk kamar tidur rumah?",
   "opts": [
    "50 lux",
    "100-150 lux (umum), 300 lux (membaca)",
    "1000 lux",
    "Tidak ada standar"
   ],
   "a": 1,
   "explain": "SNI 03-6197: kamar tidur umum 120 lux, baca/bekerja 300 lux, kamar mandi 250 lux, dapur 250 lux, living room 120-150 lux. Task lighting separate untuk specific need."
  },
  {
   "type": "calc",
   "calc": "N = (E × A)/(Φ × UF × MF)",
   "q": "Sebuah ruang 4×5 m membutuhkan 200 lux dan memakai lampu LED 10 W berfluks 1.200 lumen. Berapa jumlah lampu minimum bila UF 0,6 dan MF 0,8?",
   "opts": [
    "2",
    "4",
    "7",
    "15"
   ],
   "a": 2,
   "explain": "N = (200 × 20)/(1200 × 0.6 × 0.8) = 4000/576 = 6.94 ≈ 7 lampu. UF = utilization factor (reflection), MF = maintenance factor (aging + kotor)."
  },
  {
   "type": "tf",
   "q": "Kamar mandi harus memiliki stop kontak dengan RCD dan IP minimum 44, jarak >60cm dari shower.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. PUIL/IEC 60364-7-701: kamar mandi zone classification. Zone 0 (dalam bath) no electric, zone 1 (atas bath ≤1.2m) SELV only, zone 2 (sekitar) IP44 + RCD 30mA. Outside zones: standard."
  },
  {
   "type": "svg",
   "svg": "<svg viewBox='0 0 340 200' xmlns='http://www.w3.org/2000/svg'><rect x='30' y='30' width='280' height='140' fill='none' stroke='#1a1d2e' stroke-width='2'/><text x='170' y='20' text-anchor='middle' font-family='Georgia' font-size='11' fill='#1a1d2e'>Kamar 4×3m</text><circle cx='100' cy='60' r='8' fill='white' stroke='#1a1d2e' stroke-width='2'/><line x1='94' y1='54' x2='106' y2='66' stroke='#1a1d2e' stroke-width='1.5'/><line x1='94' y1='66' x2='106' y2='54' stroke='#1a1d2e' stroke-width='1.5'/><circle cx='240' cy='60' r='8' fill='white' stroke='#1a1d2e' stroke-width='2'/><line x1='234' y1='54' x2='246' y2='66' stroke='#1a1d2e' stroke-width='1.5'/><line x1='234' y1='66' x2='246' y2='54' stroke='#1a1d2e' stroke-width='1.5'/><rect x='55' y='150' width='12' height='8' fill='#c9a96e' stroke='#1a1d2e' stroke-width='1.5'/><text x='61' y='170' text-anchor='middle' font-family='Arial' font-size='9' fill='#1a1d2e'>SK</text><rect x='275' y='150' width='12' height='8' fill='#c9a96e' stroke='#1a1d2e' stroke-width='1.5'/><text x='281' y='170' text-anchor='middle' font-family='Arial' font-size='9' fill='#1a1d2e'>SK</text><circle cx='170' cy='150' r='6' fill='none' stroke='#1a1d2e' stroke-width='1.5'/><line x1='170' y1='150' x2='180' y2='160' stroke='#1a1d2e' stroke-width='1.5'/><text x='170' y='175' text-anchor='middle' font-family='Arial' font-size='9' fill='#1a1d2e'>Saklar</text></svg>",
   "q": "Dari denah kamar 4 × 3 m pada gambar: 2 lampu plafon, 2 stopkontak, dan 1 sakelar. Apakah tata letak ini sudah memadai untuk kamar tidur?",
   "opts": [
    "Cukup sebagai tata letak minimal",
    "Kurang — tambah sakelar kedua (dekat tempat tidur) dan lebih banyak stopkontak",
    "Terlalu banyak titik untuk kamar sekecil ini",
    "Kamar tidur tidak memerlukan sakelar"
   ],
   "a": 1,
   "explain": "Praktik yang baik untuk kamar tidur: sakelar hotel (dua arah) di pintu masuk dan di sisi tempat tidur agar lampu bisa dimatikan tanpa bangun, serta minimal empat stopkontak (sisi tempat tidur, meja, area lain) untuk keleluasaan.",
   "hint": "Bagaimana mematikan lampu dari tempat tidur dengan satu sakelar di dekat pintu?"
  },
  {
   "type": "pg",
   "q": "Apa kebutuhan khusus instalasi listrik untuk area dapur?",
   "opts": [
    "Stop kontak tinggi saja",
    "Stop kontak di atas counter (height 1.1m) + dedicated circuit untuk kulkas/appliance besar + cooker point 16A",
    "Normal",
    "Tidak ada"
   ],
   "a": 1,
   "explain": "Dapur dense electrical: 2-4 counter outlets @110cm height, 1 dedicated circuit kulkas (continuous load), 1 cooker outlet 20-32A 3-fasa untuk induction hob. Water proximity → RCD 30mA."
  },
  {
   "type": "pg",
   "q": "Di mana panel hubung bagi (PHB) rumah sebaiknya ditempatkan?",
   "opts": [
    "Pojok jauh",
    "Dekat pintu masuk (accessible, ventilated) atau ruang utility (selemari meter)",
    "Kamar mandi",
    "Basement basah"
   ],
   "a": 1,
   "explain": "PHB accessible untuk: maintenance, emergency (turn off), visibility oleh penghuni. Tidak di: kamar mandi (basah), closet (ventilasi kurang + enak lupa). IP20 indoor dry. Door key optional."
  },
  {
   "type": "tf",
   "q": "Jalur kabel daya dan kabel data (Cat6) yang sejajar perlu dipisahkan minimal sekitar 30 cm untuk menghindari gangguan elektromagnetik.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Medan dari kabel daya menginduksi derau ke kabel data dan menurunkan kinerjanya. Standar TIA/EIA menganjurkan jarak pisah yang bertambah untuk arus yang lebih besar; persilangan tegak lurus 90° tidak masalah, dan kabel berpelindung (STP) lebih tahan.",
   "hint": "Bagaimana jika kabel data harus menyeberangi kabel daya — sejajar atau tegak lurus?"
  },
  {
   "type": "pg",
   "q": "Apa saja yang harus ada agar dokumentasi denah instalasi listrik dianggap lengkap?",
   "opts": [
    "Denah saja",
    "Denah + legenda simbol + circuit schedule + panel directory + as-built notes",
    "Gambar SLD",
    "Sketch"
   ],
   "a": 1,
   "explain": "Complete package: (1) floor plan dengan simbol, (2) legend (interpretasi simbol), (3) circuit schedule (which circuit feeds what outlet), (4) panel directory (sticker di pintu panel), (5) notes + revision."
  },
  {
   "type": "pg",
   "q": "Apa kebutuhan instalasi listrik untuk area teras di luar ruangan?",
   "opts": [
    "Tidak perlu",
    "IP44+ outlet, weatherproof switch, lighting controlled by motion sensor atau photocell",
    "Indoor biasa",
    "Tanpa lampu"
   ],
   "a": 1,
   "explain": "Outdoor: weatherproof enclosure IP44 (covered) - IP65 (exposed). Motion sensor untuk security + efisiensi energi. Photocell auto-on saat gelap. Dedicated RCD 30mA circuit."
  },
  {
   "type": "pg",
   "q": "Informasi apa saja yang harus dimuat dalam circuit schedule atau panel directory?",
   "opts": [
    "Hanya nomor",
    "Nomor circuit + rating CB + area served + cable size + load (W/A) + notes",
    "Hanya rating",
    "Bebas"
   ],
   "a": 1,
   "explain": "Per circuit: ID, CB rating, cable size, load description (e.g., 'Kitchen outlets'), estimated load. Panel directory sticker di pintu panel untuk quick reference."
  },
  {
   "type": "tf",
   "q": "Kabel data dan kabel daya boleh dimasukkan ke satu konduit yang sama demi efisiensi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Keduanya harus di konduit terpisah. Selain gangguan elektromagnetik, ada risiko keselamatan bila isolasi kabel daya rusak dan membuat kabel data bertegangan. Konduit logam kabel daya dibumikan; kabel data memakai konduit atau tray tersendiri dengan pemisah.",
   "hint": "Apa yang terjadi pada kabel data jika isolasi kabel daya di sebelahnya terkelupas?"
  },
  {
   "type": "pg",
   "q": "Data apa yang perlu dicatat untuk setiap titik lampu pada denah?",
   "opts": [
    "Tidak perlu",
    "Jumlah + wattage per fitting → total per circuit ≤ 80% CB rating",
    "Hanya jumlah",
    "Bebas"
   ],
   "a": 1,
   "explain": "Load estimation per circuit: Σ(wattage) ≤ 0.8 × (CB × V). Contoh 10A MCB × 220V × 0.8 = 1760W = sekitar 20 LED 9W. Consider diversity factor untuk banyak fitting."
  }
 ],
 "1.23": [
  {
   "type": "pg",
   "q": "PUIL merupakan singkatan dari apa?",
   "opts": [
    "Pedoman Umum Instalasi Listrik",
    "Persyaratan Umum Instalasi Listrik",
    "Pelayanan Usaha Industri Listrik",
    "Perusahaan Umum Industri"
   ],
   "a": 1,
   "explain": "Persyaratan Umum Instalasi Listrik. Standar teknis wajib Indonesia. Versi: PUIL 2000, PUIL 2011 (SNI 0225:2011), PUIL 2020 (SNI 0225:2020) — yang terbaru."
  },
  {
   "type": "pg",
   "q": "Bagian apa yang diperbarui PUIL 2020 dari PUIL 2011?",
   "opts": [
    "Tidak ada change",
    "Proteksi petir & surge, pentanahan TN-C-S detail, EV charger, PV instalation, energy management",
    "Hanya cover",
    "Typo"
   ],
   "a": 1,
   "explain": "Major updates PUIL 2020: charging EV (bagian 722), PV installation detail, energy efficiency, lebih align dengan IEC current edition. Professional harus study perbedaan untuk compliance."
  },
  {
   "type": "tf",
   "q": "Setiap instalasi listrik baru di Indonesia wajib dioperasikan hanya setelah mendapat SLO (Sertifikat Laik Operasi).",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. UU 30/2009 + PP 62/2012 + Permen ESDM 38/2018: SLO wajib untuk instalasi konsumen sebelum pengoperasian. Issued by Lembaga Inspeksi Teknik (LIT) terakreditasi."
  },
  {
   "type": "pg",
   "q": "Berapa lama Sertifikat Laik Operasi (SLO) berlaku?",
   "opts": [
    "1 tahun",
    "Instalasi TM/TT: 15 tahun; Instalasi TR: 15 tahun (dulu 10 tahun, updated)",
    "Seumur hidup",
    "1 bulan"
   ],
   "a": 1,
   "explain": "Permen ESDM terbaru: SLO TM/TT 15 tahun, TR 15 tahun untuk instalasi konsumen. Re-certification saat habis. SLO pembangkit: 5-10 tahun tergantung jenis."
  },
  {
   "type": "pg",
   "q": "Standar SNI mana yang wajib dipenuhi di bidang kelistrikan?",
   "opts": [
    "SNI 0225 (PUIL)",
    "SNI ISO 50001",
    "SNI 04 series (berbagai komponen)",
    "Semua di atas"
   ],
   "a": 3,
   "explain": "Kelistrikan SNI: PUIL (0225), ISO 50001 energy management, 04 series untuk komponen (MCB, kabel, trafo, dll). Kompliance wajib untuk SLO, sertifikasi produk."
  },
  {
   "type": "pg",
   "q": "SNI 04-2005:2016 mengatur tentang apa?",
   "opts": [
    "Kabel",
    "Kapasitor",
    "Panel hubung bagi",
    "Trafo"
   ],
   "a": 2,
   "explain": "SNI 04-2005:2016: PHB (Panel Hubung Bagi) dan assembly LV. Harmonisasi dengan IEC 61439. Test: rating, insulation, temperature rise, short circuit withstand."
  },
  {
   "type": "pg",
   "q": "Apa fungsi Dewan Energi Nasional (DEN)?",
   "opts": [
    "Operator",
    "Policy-making: kebijakan energi, RUEN, RUKN",
    "Distributor",
    "Konsumen"
   ],
   "a": 1,
   "explain": "DEN (Dewan Energi Nasional): menyusun RUEN (Rencana Umum Energi Nasional) + RUKN (Rencana Umum Ketenagalistrikan Nasional). Per 10 tahunan, guide pembangunan sektor."
  },
  {
   "type": "case",
   "caseText": "Pengusaha kontraktor listrik ingin ikut tender instalasi panel industri. PLN meminta SBU + IUJPTL + teknisi SKTTK.",
   "q": "Apa saja yang harus dimiliki sebuah badan usaha agar sah menjadi kontraktor listrik?",
   "opts": [
    "Cukup KTP",
    "SBU (Sertifikat Badan Usaha) + IUJPTL kualifikasi sesuai scope + min X teknisi dengan SKTTK sesuai level + kompliance K3",
    "Duit saja",
    "Tidak perlu apa-apa"
   ],
   "a": 1,
   "explain": "Kontraktor listrik compliance: (1) Akta perusahaan + NIB, (2) IUJPTL sesuai bidang/kualifikasi (K/M/B), (3) SBU oleh asosiasi (AKLI, APEI, dll), (4) SKTTK (Sertifikat Kompetensi Tenaga Teknik Ketenagalistrikan) personel sesuai level, (5) SMK3 + ISO 45001 bonus."
  },
  {
   "type": "pg",
   "q": "Sertifikat Ahli K3 Listrik diterbitkan oleh lembaga mana?",
   "opts": [
    "PLN",
    "Kemnaker (SKP) & LSP terakreditasi",
    "PUPR",
    "Kampus"
   ],
   "a": 1,
   "explain": "Ahli K3 Listrik: (1) SKP (Surat Keputusan Penunjukan) dari Kemnaker, (2) Sertifikat kompetensi dari LSP terakreditasi. Wajib di tempat kerja dengan listrik >200kVA atau berisiko tinggi."
  },
  {
   "type": "tf",
   "q": "Denda administratif untuk operate instalasi tanpa SLO bisa mencapai Rp 500 juta – miliaran.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. UU 30/2009 pasal 54 + PP 62/2012: sanksi operating tanpa SLO: administratif + pidana. Bisnis besar, denda bisa miliaran + penutupan operasi + pidana penjara untuk DPJ (direksi)."
  },
  {
   "type": "pg",
   "q": "Kapan instalasi lama (pre-PUIL 2020) harus di-upgrade?",
   "opts": [
    "Segera semua",
    "Tidak mandatory retrofit. Pembaruan dipicu oleh: major renovation, SLO renewal, incident",
    "10 tahun",
    "Tidak pernah"
   ],
   "a": 1,
   "explain": "PUIL grandfather principle: existing installation per standar saat dipasang. Tidak wajib retrofit. Tapi: modifikasi harus sesuai PUIL terbaru, SLO renewal bisa trigger upgrade, incident root cause juga."
  },
  {
   "type": "pg",
   "q": "PP 14/2012 mengatur tentang apa?",
   "opts": [
    "Tarif PLN saja",
    "Implementasi UU 30/2009: izin usaha (IUPTL/IUJPTL), wilayah usaha, hak konsumen, ketentuan teknik, sanksi administratif",
    "Hanya struktur PLN",
    "Hanya untuk pembangkit"
   ],
   "a": 1,
   "explain": "PP 14/2012 jo PP 23/2014 jo PP 1/2017 adalah implementasi UU 30/2009. Mengatur: (1) IZIN USAHA — IUPTL (Izin Usaha Penyediaan Tenaga Listrik) untuk pembangkit/transmisi/distribusi, IUJPTL (Izin Usaha Jasa Penunjang) untuk konsultan/kontraktor/inspeksi; (2) WILAYAH USAHA — area geografis pelayanan PLN/IPP yang ditetapkan ESDM (untuk koperasi listrik desa, PT swasta wilayah remote); (3) KETENTUAN TEKNIK — wajib SLO, klasifikasi tenaga teknik (SKTTK), standar instalasi (PUIL); (4) HAK KONSUMEN — listrik andal, harga wajar, kompensasi padam; (5) SANKSI ADMINISTRATIF — pencabutan izin, denda, hingga sanksi pidana. PP 14/2012 sudah diturunkan ke beberapa Permen ESDM (11, 12, 13, 14, 26, 38, dst) yang lebih operasional. Untuk tenaga teknik: yang paling relevan IUJPTL (perusahaan tempat kerja) + Pasal 26 (kewajiban SLO) + Pasal 32-33 (sertifikasi tenaga teknik)."
  },
  {
   "type": "pg",
   "q": "PUIL 2020 ditetapkan sebagai SNI berapa?",
   "opts": [
    "SNI 04-2020",
    "SNI 0225:2020 — adopsi modifikasi IEC 60364 (latest edition) untuk instalasi listrik bangunan tegangan rendah Indonesia",
    "SNI 100:2020",
    "Tidak ada"
   ],
   "a": 1,
   "explain": "PUIL 2020 = SNI 0225:2020, ditetapkan BSN tahun 2020, adopsi modifikasi (MOD) dari IEC 60364 series (Low-voltage electrical installations). 'Modifikasi' artinya disesuaikan dengan kondisi Indonesia: iklim tropis (suhu 35°C ambient default — derating kabel), praktek lokal (sistem TN-C-S dominan), regulasi turunan (PLN, ESDM). Bagian-bagian PUIL 2020 (mengikut IEC 60364): Bagian 1 (Umum & definisi), Bagian 4 (Proteksi keamanan), Bagian 5 (Pemilihan & pemasangan peralatan), Bagian 6 (Verifikasi/inspeksi/pengujian), Bagian 7 (Persyaratan instalasi atau lokasi khusus seperti kamar mandi, kolam renang, area medis, EV charging). PUIL 2020 mencakup ~1500 halaman dengan tabel KHA, derating, jenis kabel, MCB rating, RCD persyaratan, dll. Beli di BSN atau toko SNI online (Rp 500rb-2 juta). Update menetapkan PUIL 2020 sebagai standar acuan SLO instalasi baru — kalau Anda tenaga teknik, harus dimiliki + dipelajari. Kursus PUIL 2020 di PII/LSP biasanya 16-24 jam dengan sertifikat refresher."
  },
  {
   "type": "tf",
   "q": "Semua instalasi lama wajib dibongkar dan dibangun ulang sesuai PUIL 2020 begitu PUIL 2020 berlaku.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. PUIL 2020 wajib untuk instalasi baru dan modifikasi besar. Instalasi lama yang tidak diubah boleh tetap memakai PUIL edisi saat dibangun (asas 'grandfather'). Pemicu penyesuaian adalah modifikasi besar, perpanjangan SLO bila LIT mensyaratkan, atau setelah insiden.",
   "hint": "Apa yang memicu kewajiban menyesuaikan instalasi lama ke standar baru?"
  },
  {
   "type": "tf",
   "q": "Peraturan Menteri mulai berlaku setelah ditandatangani menteri dan diundangkan, tanpa memerlukan persetujuan DPR.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Menurut UU 12/2011, Permen adalah peraturan pelaksana dari UU/PP/Perpres yang sudah ada, sehingga cukup ditandatangani menteri lalu diundangkan dalam Berita Negara. Persetujuan DPR diperlukan untuk undang-undang. Permen tidak boleh melampaui mandat peraturan di atasnya.",
   "hint": "Peraturan tingkat apa yang memerlukan persetujuan DPR?"
  }
 ],
 "1.24": [
  {
   "type": "tf",
   "q": "SKTTK level 1 (operator) bisa melakukan pekerjaan design panel industri.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Design panel = activity ahli madya/ahli (level 6-7), butuh SKTTK design ketenagalistrikan level tinggi + sertifikat insinyur profesional (IP). Operator level 1-3: execution & basic support only."
  },
  {
   "type": "pg",
   "q": "Berapa kisaran biaya sertifikasi SKTTK?",
   "opts": [
    "Gratis",
    "Ratusan ribu - jutaan rupiah per sertifikat tergantung level & skema",
    "Dibayar negara",
    "Jutaan"
   ],
   "a": 1,
   "explain": "Biaya LSK/LSP: SKTTK operator Rp 300-500rb, teknisi Rp 500rb-1.5jt, ahli madya Rp 2-5jt, ahli 5-10jt. Harga bervariasi per LSK, kadang sponsored perusahaan."
  },
  {
   "type": "pg",
   "q": "Berapa lama sertifikat kompetensi SKTTK berlaku?",
   "opts": [
    "1 tahun",
    "3 tahun (re-sertifikasi setelah)",
    "Seumur hidup",
    "1 bulan"
   ],
   "a": 1,
   "explain": "SKTTK 3 tahun validity. Re-sertifikasi: assessment ulang + bukti pengalaman kerja (portofolio 3 tahun terakhir). Demonstrates maintained competency. CPE (Continuing Professional Education) bisa substitute sebagian."
  },
  {
   "type": "tf",
   "q": "Tenaga kerja ketenagalistrikan di Indonesia WAJIB punya SKTTK untuk pekerjaan dengan risiko listrik (panel, instalasi, gardu, pemeliharaan).",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. UU 30/2009 + Permen ESDM 46/2017: tenaga teknik ketenagalistrikan wajib SKTTK per klasifikasi. Enforcement via PLN vendor contract + audit K3. Non-complied = denda + kontrak batal."
  },
  {
   "type": "pg",
   "q": "Bagaimana prosedur perpanjangan SKTTK?",
   "opts": [
    "Otomatis",
    "3-6 bulan sebelum expiry: apply LSK, submit portofolio 3 tahun, mungkin re-asesmen (atau CPE credit)",
    "Tidak perlu",
    "Beli"
   ],
   "a": 1,
   "explain": "Renewal process: early renewal (jangan telat → dianggap lapse). Submit: record kerja 3 tahun (min project/tugas per unit kompetensi), CPE training, self-assessment. LSK decide: direct renew atau re-test."
  },
  {
   "type": "tf",
   "q": "Sertifikat kompetensi BNSP otomatis diakui di seluruh negara ASEAN tanpa proses tambahan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Sertifikat BNSP bersifat nasional. Pengakuan lintas negara ASEAN hanya ada untuk profesi tertentu melalui MRA (misalnya insinyur lewat ASEAN Chartered Professional Engineer), dan tetap memerlukan pendaftaran serta penilaian. Teknisi bersertifikat SKTTK belum termasuk skema MRA.",
   "hint": "Skema apa yang memungkinkan insinyur Indonesia diakui di negara ASEAN lain?"
  },
  {
   "type": "tf",
   "q": "Pembangkit milik PLN tidak memerlukan SLO karena PLN sendiri yang mengoperasikannya.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. UU 30/2009 dan Permen ESDM 12/2021 mewajibkan SLO untuk semua instalasi tenaga listrik — pembangkit, transmisi, distribusi, dan instalasi pelanggan — termasuk milik PLN. SLO pembangkit diterbitkan setelah komisioning oleh lembaga inspeksi yang terakreditasi dan diperbarui secara berkala.",
   "hint": "Apakah kepemilikan instalasi mengubah kewajiban kelaikan operasinya?"
  }
 ],
 "1.25": [
  {
   "type": "tf",
   "q": "Insinyur wajib menolak design atau rekomendasi yang tidak sesuai dengan prinsip safety/ethics, bahkan jika itu arahan atasan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Kode etik: loyalty to public welfare supersedes loyalty to employer. Whistleblower protection di beberapa jurisdiksi. Document dissent in writing; escalate via proper channel; resign if necessary."
  },
  {
   "type": "tf",
   "q": "Insinyur bertanggung jawab atas kegagalan design SELAMA dia sign-off, bahkan setelah project handover.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Professional liability: signing engineer accountable untuk design issue. Statute of limitation varies (5-10 tahun Indonesia). Malpractice insurance recommended. Document review chain."
  },
  {
   "type": "tf",
   "q": "Insinyur harus update dengan teknologi terbaru (CPE) sebagai bagian dari kewajiban etis dan legal.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. 'Competence' = current knowledge. Technology evolve (PUIL update, new codes, digital tools). CPE hours mandatory untuk SKTTK renewal. Out-of-date engineer = liability + unsafe."
  },
  {
   "type": "pg",
   "q": "Kode etik profesi insinyur Indonesia 'Catur Karsa & Sapta Dharma' diterbitkan oleh lembaga mana?",
   "opts": [
    "Kementerian PUPR",
    "Persatuan Insinyur Indonesia (PII) — wajib dipatuhi semua insinyur ber-IPI/SKA",
    "BNSP secara langsung",
    "Asosiasi Kontraktor Listrik"
   ],
   "a": 1,
   "explain": "Persatuan Insinyur Indonesia (PII) adalah organisasi profesi resmi yang menerbitkan Kode Etik Insinyur Indonesia: 'CATUR KARSA' (4 prinsip dasar) — mengutamakan keluhuran budi, menggunakan pengetahuan demi kesejahteraan umat manusia, bekerja sungguh-sungguh demi kepentingan masyarakat, meningkatkan kompetensi diri terus-menerus. 'SAPTA DHARMA' (7 tuntunan sikap) — mengutamakan keselamatan publik, jujur dan adil, profesional, menjunjung integritas, dll. Wajib bagi pemegang IPI (Insinyur Profesional Indonesia) dan SKA (Sertifikat Keahlian) — pelanggaran bisa menyebabkan sertifikat dicabut. UU 11/2014 Keinsinyuran mewajibkan kode etik sebagai bagian sertifikasi profesi."
  },
  {
   "type": "pg",
   "q": "Apa dasar hukum tanggung jawab perdata tenaga teknik atas kerugian yang timbul akibat instalasi yang tidak sesuai standar?",
   "opts": [
    "Tidak ada di hukum perdata Indonesia",
    "KUHPerdata Pasal 1365 (perbuatan melawan hukum) — wajib ganti rugi penuh atas kerugian materiil + immateriil korban",
    "Hanya pidana",
    "Hanya tanggung jawab perusahaan, bukan individu"
   ],
   "a": 1,
   "explain": "KUHPerdata Pasal 1365: 'Tiap perbuatan melawan hukum yang membawa kerugian kepada orang lain, mewajibkan orang yang karena salahnya menimbulkan kerugian itu mengganti kerugian tersebut.' Berlaku untuk: instalasi listrik tidak sesuai PUIL → kebakaran/sengatan → kerugian harta + korban jiwa → tenaga teknik yang tanda tangan sign-off bisa digugat perdata oleh korban/keluarga. Ganti rugi mencakup: kerugian materiil (peralatan rusak, biaya pengobatan, kehilangan penghasilan) + immateriil (penderitaan, trauma). Selain perdata, masih ada pidana (KUHP 359/360 — kelalaian) dan administratif (sanksi Disnaker). Perusahaan dan individu BISA dituntut bersamaan (vicarious liability). Asuransi profesi (Professional Indemnity Insurance) sangat disarankan untuk insinyur senior."
  },
  {
   "type": "pg",
   "q": "Seorang tenaga teknik menemukan pelanggaran K3 serius di proyek, misalnya tidak ada LOTO dan sambungan kabel darurat tanpa standar. Tindakan apa yang benar menurut etika profesi?",
   "opts": [
    "Diam karena bukan urusan kita",
    "Lapor langsung ke media sosial",
    "Whistleblowing: laporkan ke supervisor → kalau diabaikan → ke Disnaker/Kemnaker (PSC) atau LSP/PII secara dokumentatif",
    "Hanya laporkan setelah resign"
   ],
   "a": 2,
   "explain": "Hierarki whistleblowing yang etis dan efektif: (1) INTERNAL — laporkan ke supervisor/manajer K3 perusahaan secara tertulis, beri waktu wajar untuk respons, simpan bukti komunikasi; (2) ESKALASI INTERNAL — kalau diabaikan, lapor ke direksi/komisaris atau hotline whistleblower perusahaan; (3) EKSTERNAL — kalau internal gagal/menutupi, laporkan ke Disnaker setempat (PSC — Pelaksana Sentral Komite K3), Kemnaker, atau PII (untuk pelanggaran kode etik insinyur); (4) DOKUMENTASIKAN seluruh proses (foto pelanggaran, kronologi, korban). Permenaker 5/2018 pasal 26 melindungi pelapor K3 dari pembalasan (anti-retaliation). UU 30/2009 mensanksi pelanggaran K3 listrik. Sosial media SEBAIKNYA bukan first resort — bisa dianggap pencemaran nama baik kalau tidak ada bukti kuat. Diam = ikut bertanggung jawab kalau terjadi kecelakaan."
  },
  {
   "type": "pg",
   "q": "Tenaga teknik MENGGUNAKAN gambar SLD (Single Line Diagram) milik perusahaan lain tanpa izin untuk proyek baru. Pelanggaran apa yang terjadi?",
   "opts": [
    "Tidak masalah karena SLD itu generic",
    "Pelanggaran HAK CIPTA (UU 28/2014) + plagiarisme + pelanggaran kode etik profesi — bisa pidana 4 tahun + denda 1 miliar",
    "Tidak masalah selama tidak diunggah ke internet",
    "Hanya etika, tidak melanggar hukum"
   ],
   "a": 1,
   "explain": "Gambar teknik (SLD, layout panel, wiring diagram) yang dibuat insinyur adalah karya intelektual yang dilindungi UU 28/2014 Hak Cipta — sama seperti tulisan, foto, software. Penggunaan tanpa izin (copy-paste atau modifikasi minor) adalah pelanggaran hak cipta. Sanksi pidana: penjara hingga 4 tahun + denda hingga Rp 1 miliar (UU 28/2014 Pasal 113). Etika: melanggar prinsip kejujuran intelektual + Sapta Dharma PII. Konsekuensi profesional: dicabut sertifikat PII, dipecat, dituntut perdata oleh perusahaan asal. Cara legal: (1) buat sendiri dari awal; (2) lisensi dari pemilik (license fee); (3) pakai design yang sudah public domain (>70 tahun setelah pencipta meninggal); (4) gambar standar IEC/SNI yang BUKAN milik vendor. AI-generated design juga harus disclose, bukan klaim sendiri."
  },
  {
   "type": "pg",
   "q": "Seorang tenaga teknik mengerjakan instalasi tegangan menengah 20 kV tanpa SKTTK yang sesuai. Apa sanksi yang berlaku?",
   "opts": [
    "Tidak ada karena pekerja sudah berpengalaman",
    "UU 30/2009 Pasal 49: pidana penjara maksimal 1 tahun + denda Rp 100 juta + pencabutan izin usaha kontraktor",
    "Hanya teguran lisan",
    "Boleh kalau diawasi senior"
   ],
   "a": 1,
   "explain": "UU 30/2009 Ketenagalistrikan Pasal 44 mensyaratkan: setiap tenaga teknik di bidang ketenagalistrikan WAJIB punya sertifikat kompetensi yang dikeluarkan LSP terakreditasi — sesuai kelas tegangan & tipe pekerjaan. Klasifikasi SKTTK: TR (≤1 kV), TM (1-35 kV), TT (35-230 kV), TET (≥500 kV). Pasal 49 sanksi pelaksana tanpa SKTTK: penjara 1 tahun + denda Rp 100 juta. Untuk perusahaan pemberi kerja: izin usaha pelaksana (Badan Usaha Jasa Penunjang Tenaga Listrik / IUJPTL) bisa dicabut Kementerian ESDM. Plus: kalau terjadi kecelakaan, KUHP 359/360 (kelalaian menyebabkan luka/mati) tambahan. 'Pengalaman' tidak bisa menggantikan sertifikat — sertifikat = bukti kompetensi yang teruji formal. Senior yang menugaskan junior tanpa SKTTK juga turut bertanggung jawab. Perpanjangan SKTTK tiap 3 tahun via uji ulang LSP."
  },
  {
   "type": "case",
   "caseText": "Anda dipanggil owner pabrik tekstil dengan tenggat ketat 2 hari sebelum audit asuransi. Owner minta Anda tanda tangan SLO untuk panel TM 20 kV padahal Anda BELUM melakukan inspeksi tahanan isolasi & tahanan pentanahan. Owner janji bayar fee 3× lipat dari normal.",
   "q": "Seorang tenaga teknik bersertifikat diminta menandatangani SLO padahal instalasinya belum diinspeksi. Tindakan apa yang paling etis?",
   "opts": [
    "Tanda tangan saja, owner sudah janji bertanggung jawab kalau ada apa-apa",
    "Tolak sign-off; jelaskan pengukuran wajib (Megger ≥1 MΩ + earth tester ≤5 Ω); tawarkan inspeksi cepat dengan biaya wajar; kalau owner menolak, dokumentasikan & laporkan ke LIT",
    "Sign tapi tulis 'untuk syarat asuransi saja' di catatan",
    "Kerjakan inspeksi tapi laporannya disesuaikan agar lulus"
   ],
   "a": 1,
   "explain": "SLO bukan formalitas — itu sertifikat keselamatan publik yang melibatkan nyawa pekerja & properti. Tanda tangan tanpa inspeksi = pemalsuan dokumen (KUHP 263, penjara 6 tahun) + pelanggaran etika fatal. Konsekuensi nyata kalau ditandatangani palsu: (1) kalau panel meledak/kebakaran → tenaga teknik tertuduh utama; (2) sertifikat kompetensi & SKTTK dicabut; (3) civil claim dari korban; (4) blacklist Lembaga Inspeksi Teknik. 'Owner bertanggung jawab' tidak pernah jadi pembelaan — yang sign yang liable. Tindakan benar: (a) tolak dengan profesional, jelaskan minimal items wajib; (b) tawarkan paket inspeksi cepat (1 hari) dengan biaya transparan; (c) kalau owner tetap memaksa kompromi, dokumentasikan refusal Anda secara tertulis (email/WA), lapor ke LIT/PII; (d) walk away — biaya 3× lipat tidak sebanding dengan risiko sertifikat dicabut + pidana."
  },
  {
   "type": "tf",
   "q": "Asuransi profesi (professional indemnity) membebaskan tenaga teknik dari semua tuntutan hukum, termasuk pidana.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Asuransi profesi hanya menanggung tanggung jawab perdata (ganti rugi) atas kelalaian yang tidak disengaja. Tuntutan pidana, kelalaian berat yang disengaja, dan pekerjaan di luar lingkup kompetensi tidak ditanggung. Asuransi adalah perlindungan finansial, bukan kekebalan hukum.",
   "hint": "Bisakah asuransi membayar hukuman penjara?"
  },
  {
   "type": "pg",
   "q": "Konsultan PERENCANA listrik menggambar SLD dengan kabel 16 mm² untuk beban yang seharusnya butuh 25 mm². Kontraktor PELAKSANA memasang sesuai gambar. Saat panel terbakar karena overload, siapa yang paling bertanggung jawab?",
   "opts": [
    "Hanya kontraktor pelaksana karena dia yang memasang",
    "Konsultan perencana paling bertanggung jawab atas DESIGN ERROR; kontraktor berbagi tanggung jawab kalau seharusnya cek silang teknis (due diligence)",
    "Tidak ada yang bersalah karena sudah sesuai gambar",
    "Hanya pemilik bangunan"
   ],
   "a": 1,
   "explain": "Pemisahan tanggung jawab konsultan vs kontraktor di proyek kelistrikan: (1) KONSULTAN PERENCANA — bertanggung jawab atas design correctness (kalkulasi KHA, voltage drop, proteksi, koordinasi). Sign-off design = professional liability seumur hidup proyek. Pasal: KUHPerdata 1365 + UU Jasa Konstruksi 2/2017 Pasal 65; (2) KONTRAKTOR PELAKSANA — bertanggung jawab atas eksekusi sesuai gambar + workmanship + spesifikasi material; tapi punya kewajiban DUE DILIGENCE: cek silang gambar terhadap kondisi lapangan & standar PUIL — kalau menemukan error obvious, WAJIB konsultasi kembali ke perencana sebelum melaksanakan. Dalam kasus undersized (16 vs 25 mm²): konsultan paling bertanggung jawab, tapi kontraktor BERSAMA-SAMA bertanggung jawab kalau bisa dibuktikan dia 'should have known' (pengalaman kontraktor profesional seharusnya melihat anomali). Pemilik tidak bertanggung jawab teknis kecuali memaksa pemotongan biaya material. Praktik baik: kontraktor selalu RFI (Request For Information) tertulis ke konsultan kalau ada keraguan teknis — dokumentasi melindungi kontraktor."
  },
  {
   "type": "svg",
   "svg": "<svg viewBox='0 0 320 220' xmlns='http://www.w3.org/2000/svg'><polygon points='160,20 60,200 260,200' fill='none' stroke='#1a1d2e' stroke-width='2'/><line x1='118' y1='100' x2='202' y2='100' stroke='#1a1d2e' stroke-width='1.5'/><line x1='95' y1='150' x2='225' y2='150' stroke='#1a1d2e' stroke-width='1.5'/><text x='160' y='75' text-anchor='middle' font-family='Georgia' font-size='13' font-weight='700' fill='#c9a96e'>PIDANA</text><text x='160' y='90' text-anchor='middle' font-family='Georgia' font-size='10' fill='#1a1d2e'>(penjara)</text><text x='160' y='130' text-anchor='middle' font-family='Georgia' font-size='13' font-weight='700' fill='#1a1d2e'>PERDATA</text><text x='160' y='145' text-anchor='middle' font-family='Georgia' font-size='10' fill='#1a1d2e'>(ganti rugi)</text><text x='160' y='180' text-anchor='middle' font-family='Georgia' font-size='13' font-weight='700' fill='#1a1d2e'>ADMINISTRATIF</text><text x='160' y='195' text-anchor='middle' font-family='Georgia' font-size='10' fill='#1a1d2e'>(cabut sertifikat, denda)</text></svg>",
   "q": "Berdasarkan piramida sanksi pada gambar, bagaimana urutan sanksi pelanggaran tenaga teknik kelistrikan dari yang paling berat ke paling ringan?",
   "opts": [
    "Administratif → Perdata → Pidana",
    "Pidana → Perdata → Administratif (paling berat = penjara, paling ringan = sanksi profesi)",
    "Perdata → Pidana → Administratif",
    "Semua sama beratnya"
   ],
   "a": 1,
   "explain": "Hirarki tingkat sanksi hukum di Indonesia, dari paling berat ke paling ringan: (1) PIDANA (paling berat) — sanksi penjara, terhadap KEPENTINGAN PUBLIK; tidak bisa dihindari dengan ganti rugi finansial; contoh: KUHP 359 (kelalaian menyebabkan mati) penjara hingga 5 tahun, KUHP 263 (pemalsuan) hingga 6 tahun, UU Tipikor hingga 20 tahun; (2) PERDATA (menengah) — kewajiban GANTI RUGI finansial kepada korban/klien (KUHPerdata 1365); bisa diasuransikan dengan PI; sifat hukum privat antara pihak; (3) ADMINISTRATIF (paling ringan tapi praktis sangat merugikan) — sanksi profesional/regulator: pencabutan sertifikat (LSP, PII, SKTTK), blacklist, denda administratif; tidak masuk pidana tapi efeknya = tidak bisa praktek lagi. SATU pelanggaran bisa kena KETIGA sanksi sekaligus (cumulative). Contoh kasus fatal: kecelakaan listrik karena kelalaian → tenaga teknik bisa kena pidana KUHP + perdata ganti rugi keluarga + administratif cabut SKTTK. Pelajaran: jangan kira sanksi administratif 'ringan' — kehilangan lisensi = kehilangan mata pencaharian."
  },
  {
   "type": "case",
   "caseText": "Anda sebagai tenaga teknik bekerja di pabrik 5 tahun, mengetahui detail proses produksi, kapasitas listrik kritis, dan kelemahan instalasi. Kompetitor menawarkan posisi senior dengan gaji 2× lipat dan minta info teknis pabrik lama Anda untuk 'analisis pasar'.",
   "q": "Seorang tenaga teknik yang sudah pindah kerja diminta membagikan data teknis rahasia milik perusahaan lamanya. Tindakan apa yang paling etis?",
   "opts": [
    "Terima dan share semua info — itu bagian negosiasi",
    "TOLAK share info konfidensial walau Anda pindah; hormati NDA & loyalitas profesional; tawarkan keahlian Anda tanpa mengorbankan rahasia mantan klien",
    "Share info parsial saja",
    "Share asal dibayar lebih"
   ],
   "a": 1,
   "explain": "Etika kerahasiaan profesional (confidentiality) berlaku SEUMUR HIDUP, bukan hanya selama kontrak. Dasar: (1) NDA / Non-Disclosure Agreement yang biasanya ditandatangani saat onboarding — pelanggaran bisa dituntut perdata KUHPerdata 1365 ganti rugi miliaran; (2) UU 5/1999 tentang Larangan Praktek Monopoli — share trade secret untuk persaingan tidak sehat; (3) UU 11/2014 Keinsinyuran & Kode Etik PII — kewajiban menjaga kerahasiaan klien; (4) untuk industri tertentu (bank, kesehatan, telekomunikasi) ada UU khusus + sanksi pidana. Anda boleh PINDAH KERJA dengan keahlian umum (skill set, pengalaman) tapi TIDAK BOLEH share: detail proses produksi, supplier rahasia, customer list, formula, instalasi spesifik. Kalau ragu — konsultasi pengacara industrial. Reputasi terbangun dari INTEGRITAS — kompetitor yang minta hal ini menunjukkan red flag, mereka mungkin akan minta hal sama dari Anda kalau Anda pindah lagi. Long-term, integritas membayar lebih dari short-term gain."
  },
  {
   "type": "tf",
   "q": "Kontraktor utama bebas dari tanggung jawab atas pekerjaan listrik yang disubkontrakkan; subkontraktorlah yang sepenuhnya bertanggung jawab kepada pemilik proyek.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Menurut UU Jasa Konstruksi 2/2017, kontraktor utama tetap bertanggung jawab penuh kepada pemilik proyek atas hasil akhir, karena pemilik hanya berkontrak dengan kontraktor utama. Kontraktor utama boleh menuntut balik subkontraktornya, tetapi yang dituntut pemilik tetap kontraktor utama.",
   "hint": "Dengan siapa pemilik proyek menandatangani kontrak?"
  },
  {
   "type": "tf",
   "q": "Standar IEC boleh langsung dipakai sebagai dasar instalasi listrik di Indonesia tanpa merujuk PUIL/SNI.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Di Indonesia, PUIL/SNI berkedudukan wajib, sedangkan IEC adalah rujukan internasional. PUIL mengadopsi IEC 60364 dengan penyesuaian kondisi lokal. Bila ada perbedaan, PUIL yang berlaku; standar IEC yang belum diadopsi boleh dipakai sebagai pelengkap, bukan pengganti.",
   "hint": "Dokumen mana yang dipakai LIT sebagai daftar periksa saat menerbitkan SLO?"
  }
 ],
 "2.01": [
  {
   "type": "pg",
   "q": "Berapa rating MCB utama untuk sambungan PLN tarif R1 daya 1300 VA?",
   "opts": [
    "4A",
    "6A",
    "10A",
    "16A"
   ],
   "a": 1,
   "explain": "Hubungan daya PLN ke MCB: 1300 VA / 230 V ≈ 5.65 A → MCB 6A. Formula: MCB = VA / 230V, dibulatkan ke ukuran standar (2, 4, 6, 10, 16, 20, 25, 32, 40A)."
  },
  {
   "type": "pg",
   "q": "Menurut PUIL 2011, warna apa yang dipakai untuk penghantar fasa pada instalasi 1 fasa?",
   "opts": [
    "Hitam atau coklat",
    "Biru",
    "Hijau-kuning",
    "Merah"
   ],
   "a": 0,
   "explain": "PUIL 2011 (mengikuti IEC): Fasa = hitam/coklat/abu-abu. Netral = biru. PE (protective earth) = hijau-kuning. Konsisten di semua instalasi baru."
  },
  {
   "type": "pg",
   "q": "Apa yang menentukan panjang maksimum sirkuit cabang pada instalasi rumah 1 fasa 230 V?",
   "opts": [
    "Tidak ada batas",
    "Ditentukan drop voltage ≤ 5% dari tegangan nominal",
    "1 km",
    "10 meter"
   ],
   "a": 1,
   "explain": "PUIL 2011 pasal 8: drop voltage pada final circuit ≤ 5% (penerangan biasa) atau ≤ 3% (untuk circuit kritikal). Kalkulasi dengan V_drop = 2 × I × R × L / cos φ."
  },
  {
   "type": "calc",
   "calc": "I = VA × cos φ / V",
   "q": "Rumah berdaya 1300 VA dengan faktor daya 0,85. Berapa arus beban penuhnya?",
   "opts": [
    "4.8 A",
    "5.65 A",
    "6.5 A",
    "10 A"
   ],
   "a": 1,
   "explain": "VA adalah apparent power: I = VA/V = 1300/230 = 5.65 A. cos φ tidak perlu karena PLN charge berdasar apparent power (VA). Dasar sizing MCB & kabel."
  },
  {
   "type": "pg",
   "q": "Untuk sirkuit apa kabel NYM 3×2,5 mm² dipakai?",
   "opts": [
    "Penerangan (stop kontak small)",
    "Stop kontak umum 16A",
    "Motor besar",
    "TV saja"
   ],
   "a": 1,
   "explain": "NYM 3×2.5 mm² → 3 konduktor (L+N+PE), KHA ~20A di udara bebas. Standar untuk stop kontak 16A di rumah. Penerangan biasa pakai 3×1.5 mm² (10A)."
  },
  {
   "type": "pg",
   "q": "Komponen apa yang dipakai agar satu lampu bisa dinyalakan dari dua saklar di lokasi berbeda?",
   "opts": [
    "Tidak mungkin",
    "Saklar tukar (SPDT) dengan 3 konduktor antara dua saklar",
    "Saklar biasa paralel",
    "Saklar ground"
   ],
   "a": 1,
   "explain": "Saklar hotel / two-way switch: 2× SPDT (Single Pole Double Throw). Common terminal → L atau lamp; travel wires (2) antara switch. Lampu nyala/mati dari kedua posisi."
  },
  {
   "type": "tf",
   "q": "Di dalam instalasi rumah, penghantar netral dan PE harus terpisah setelah titik pemisahan di panel utama (sistem TN-C-S menjadi TN-S di sisi pelanggan).",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Dari PLN, netral dan PE biasanya menyatu (PEN). Di panel utama pelanggan keduanya dipisah dan hanya dihubungkan di satu titik itu; di sirkuit-sirkuit selanjutnya netral dan PE tidak boleh disatukan lagi.",
   "hint": "Di titik mana saja netral dan PE boleh terhubung?"
  },
  {
   "type": "case",
   "caseText": "Rumah tinggal Indramayu daya 2200 VA. Pelanggan keluhkan MCB utama sering trip saat pompa air + AC + microwave bersamaan, padahal total kWh bulanan masih normal.",
   "q": "MCB utama rumah 1300 VA sering trip tepat saat pompa air dan AC menyala bersamaan, padahal beban tetapnya hanya sekitar 8 A. Apa penyebab yang paling mungkin?",
   "opts": [
    "Trip thermal karena overload momentary (inrush + load kombinasi melampaui 10A MCB)",
    "MCB rusak",
    "Kabel putus",
    "Instalasi rusak"
   ],
   "a": 0,
   "explain": "Pump + AC startup = inrush 3-5× FLA. Kalau load steady ~8A + pump inrush 20A momentary = trip magnetis. Solusi: (1) curve D MCB, (2) naik ke 3500 VA R1, (3) sequencing load, (4) soft-starter pump."
  },
  {
   "type": "pg",
   "q": "Menurut PUIL 2011, berapa penampang minimum penghantar fasa untuk instalasi rumah 1 fasa?",
   "opts": [
    "0.75 mm²",
    "1.5 mm² untuk penerangan, 2.5 mm² stop kontak",
    "4 mm² minimum",
    "6 mm²"
   ],
   "a": 1,
   "explain": "Minimum penghantar tembaga: 1.5 mm² (lighting circuit, 10A MCB). 2.5 mm² (socket circuit, 16A). 4-6 mm² (main feeder rumah). Alu minimum naik level."
  },
  {
   "type": "pg",
   "q": "Kapan pemakaian junction box menjadi wajib?",
   "opts": [
    "Tidak pernah",
    "Ada sambungan/percabangan kabel — harus accessible untuk inspeksi",
    "Kabel lurus",
    "Estetika"
   ],
   "a": 1,
   "explain": "PUIL: semua sambungan harus di dalam junction box, accessible (tidak boleh dikubur di dinding). Sambungan = crimping/wago/terminal, bukan lilit isolasi."
  },
  {
   "type": "pg",
   "q": "Pengujian apa yang harus dilakukan pada instalasi rumah baru sebelum dialiri listrik?",
   "opts": [
    "Tidak perlu",
    "Ukur insulation resistance > 0.5 MΩ (PUIL min), ideal > 1 MΩ",
    "Ukur arus",
    "Ukur panjang"
   ],
   "a": 1,
   "explain": "Komisioning: (1) visual inspect, (2) continuity PE, (3) insulation resistance > 0.5 MΩ (PUIL), (4) earth loop impedance, (5) RCD trip test, (6) polarity. Tanpa test = SLO tidak terbit."
  },
  {
   "type": "pg",
   "q": "Menurut IEC 60364-7-701, apa persyaratan untuk Zona 1 kamar mandi?",
   "opts": [
    "Outlet boleh",
    "IPX4 minimum, tidak boleh socket, hanya fixed equipment SELV",
    "Bebas",
    "Tidak ada aturan"
   ],
   "a": 1,
   "explain": "Zone 0 (inside tub): SELV 12V saja. Zone 1 (above tub up to 2.25m): IPX4, tidak socket. Zone 2 (0.6m around tub): socket boleh dengan RCD 30mA + IPX4."
  },
  {
   "type": "svg",
   "svg": "<svg viewBox='0 0 340 180' xmlns='http://www.w3.org/2000/svg'><rect x='30' y='30' width='280' height='120' fill='none' stroke='#1a1d2e' stroke-width='2'/><rect x='50' y='50' width='80' height='40' fill='#c9a96e' opacity='0.2' stroke='#1a1d2e'/><text x='90' y='75' text-anchor='middle' font-family='Georgia' font-size='11' fill='#1a1d2e' font-weight='700'>MCB Utama</text><text x='90' y='87' text-anchor='middle' font-family='Georgia' font-size='9' fill='#1a1d2e'>10A C</text><rect x='150' y='50' width='60' height='40' fill='#fff' stroke='#1a1d2e'/><text x='180' y='72' text-anchor='middle' font-family='Georgia' font-size='10' fill='#1a1d2e'>RCD</text><text x='180' y='82' text-anchor='middle' font-family='Georgia' font-size='9' fill='#1a1d2e'>30mA</text><rect x='230' y='50' width='65' height='40' fill='#fff' stroke='#1a1d2e'/><text x='262' y='75' text-anchor='middle' font-family='Georgia' font-size='10' fill='#1a1d2e'>MCB Cabang</text><text x='262' y='85' text-anchor='middle' font-family='Georgia' font-size='8' fill='#1a1d2e'>6A/10A/16A</text><text x='170' y='130' text-anchor='middle' font-family='Georgia' font-size='11' fill='#c9a96e' font-weight='700'>Panel MCB rumah tipikal 2200 VA</text></svg>",
   "q": "Bagaimana urutan pemasangan peralatan yang benar pada panel rumah, dihitung dari sisi sumber PLN?",
   "opts": [
    "MCB cabang → RCD → MCB utama",
    "MCB utama (service entrance) → RCD → MCB cabang (per circuit)",
    "RCD → MCB utama → RCD lagi",
    "Tidak ada urutan"
   ],
   "a": 1,
   "explain": "Urutan: PLN service → kWh meter → MCB utama (rating = daya tarif) → RCD 30mA (personal protection) → MCB cabang (per circuit 6-16A). Busbar PE & N terpisah di panel."
  },
  {
   "type": "pg",
   "q": "Jenis kabel apa yang dipakai untuk menyuplai panel baru di dalam rumah?",
   "opts": [
    "NYY (armored)",
    "NYM atau NYA dengan conduit",
    "Kabel bebas",
    "Kabel telepon"
   ],
   "a": 1,
   "explain": "Kabel dalam rumah: NYM (multicore with inner sheath) atau NYA (single core) dalam conduit PVC. NYY untuk outdoor/tanah. NYFGBY untuk armored outdoor."
  },
  {
   "type": "pg",
   "q": "Sebuah instalasi rumah sebaiknya dibagi menjadi berapa sirkuit dan atas dasar apa?",
   "opts": [
    "1 circuit",
    "Minimum 3-4: penerangan, stop kontak umum, AC/pompa (daya besar), kamar mandi/wet area (RCD dedicated)",
    "Per ruangan",
    "Bebas"
   ],
   "a": 1,
   "explain": "Best practice: separation by function. Penerangan (10A), socket umum (16A), high-current dedicated (AC, pompa - 16-20A), wet area (separate RCD). Reduces nuisance trip & maintenance easier."
  },
  {
   "type": "tf",
   "q": "Ketika memasang stop kontak baru, L (fasa) dan N (netral) boleh dibolak-balik karena sistem AC.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Polaritas penting: saklar hanya boleh pada fasa (bukan netral). Kalau terbalik, saklar posisi OFF tapi appliance tetap berpotensi. Polarity tester wajib saat komisioning."
  },
  {
   "type": "pg",
   "q": "Menurut PUIL, berapa jarak minimum antara kabel listrik dan pipa gas?",
   "opts": [
    "Boleh satu jalur",
    "Minimum 10 cm, atau dipisah dengan partisi metal",
    "Bebas",
    "1 meter"
   ],
   "a": 1,
   "explain": "PUIL 2011 pasal 4: separation kabel listrik dari pipa gas/air panas ≥ 10 cm untuk cegah thermal dan kebocoran gas terinjeksi arc fault. Best practice: parallel route terpisah, cross 90°."
  },
  {
   "type": "calc",
   "calc": "V_drop = 2 × I × R × L",
   "q": "Kabel tembaga 2,5 mm² (R = 8,87 mΩ/m) sepanjang 20 m memikul beban 16 A pada instalasi 1 fasa. Berapa rugi tegangannya?",
   "opts": [
    "1.4 V",
    "2.8 V",
    "5.7 V",
    "10 V"
   ],
   "a": 2,
   "explain": "V_drop = 2 × 16A × 0.00887 Ω/m × 20m = 5.68 V (faktor 2 karena round-trip L+N). Di 230V = 2.5% drop → OK di bawah 5% PUIL. Jarak panjang: upgrade ke 4 mm²."
  },
  {
   "type": "pg",
   "q": "Bagaimana cara kerja socket tester 3 lampu untuk memeriksa polaritas?",
   "opts": [
    "Tidak valid",
    "3 lampu indikator posisi berbeda → tampilan pattern tell correct/fault wiring",
    "Bukan alat",
    "Decorative"
   ],
   "a": 1,
   "explain": "Socket tester: 3 LED pattern indicate: (1) correct wiring, (2) open earth, (3) open neutral, (4) open live, (5) L-N reversed, (6) L-PE reversed. Pre-commissioning + troubleshoot."
  },
  {
   "type": "pg",
   "q": "Siapa yang berwenang menerbitkan Sertifikat Laik Operasi (SLO) untuk instalasi rumah baru?",
   "opts": [
    "PLN langsung",
    "Lembaga Inspeksi Teknik (LIT) terakreditasi — wajib sebelum PLN energize",
    "Tukang listrik",
    "Tidak perlu"
   ],
   "a": 1,
   "explain": "UU 30/2009 & Permen ESDM 12/2021: semua instalasi baru wajib SLO dari LIT (contoh: Konsuil, Jasa Sertifikasi Listrik Indonesia). Hasil: laik/tidak laik. PLN baru energize bila SLO terbit."
  }
 ],
 "2.02": [
  {
   "type": "pg",
   "q": "Pada sistem 3 fasa 400/230 V hubungan bintang, berapa tegangan antar fasa dan tegangan fasa-netralnya?",
   "opts": [
    "230V / 400V",
    "400V / 230V",
    "380V / 220V (nominal lama)",
    "Keduanya 400V"
   ],
   "a": 1,
   "explain": "Standar IEC: 3-fasa Y (bintang) dengan netral. V_L-L = 400V, V_L-N = 400/√3 = 230V. Lama Indonesia: 380/220V (masih umum di spec tua). Modern harmonized: 400/230V."
  },
  {
   "type": "calc",
   "calc": "I = P / (√3 × V × cos φ)",
   "q": "Beban 3 fasa seimbang 50 kW dengan faktor daya 0,85 pada 400 V. Berapa arus beban penuh per fasa?",
   "opts": [
    "72 A",
    "85 A",
    "127 A",
    "185 A"
   ],
   "a": 1,
   "explain": "I = 50000 / (√3 × 400 × 0.85) = 50000 / 588.9 = 84.9 A. Dasar sizing MCCB & kabel. Tambah margin 25% → 106A → MCCB 125A."
  },
  {
   "type": "pg",
   "q": "Komponen apa saja yang minimal harus ada pada panel 3 fasa komersial?",
   "opts": [
    "Hanya MCB",
    "MCCB utama 3P + RCD/RCCB + MCB cabang 1P/3P + busbar distribution",
    "Cuma kabel",
    "Tiga MCB"
   ],
   "a": 1,
   "explain": "Panel PHB komersial tipikal: MCCB utama 3P (400A tipikal), bus bar 3P+N+PE, MCB cabang per circuit, RCD Type A/B, metering, indicator lamp, emergency stop."
  },
  {
   "type": "pg",
   "q": "Beban 3 fasa jenis apa yang tidak memerlukan penghantar netral?",
   "opts": [
    "Penerangan",
    "Motor 3-fasa (Delta atau Wye tanpa N)",
    "Heating 1-fasa",
    "AC rumah"
   ],
   "a": 1,
   "explain": "Motor 3-fasa balanced: tidak butuh N (summed current = 0). Delta connection definitely no N. Wye motor bisa tanpa N bila balanced. Beban 1-fasa dalam gedung → butuh N."
  },
  {
   "type": "pg",
   "q": "Apa akibat beban yang tidak seimbang antar fasa?",
   "opts": [
    "Tidak ada efek",
    "Arus netral tidak nol → losses + voltage drop + motor heating",
    "Efisiensi naik",
    "Tidak relevan"
   ],
   "a": 1,
   "explain": "Balanced: I_N = 0 (phasor sum). Unbalanced: I_N = residual current, losses di N wire, beda voltage L-N antar fasa, motor rotating di medan non-simetris → heat, vibrasi. NEMA: ≤10% unbalance."
  },
  {
   "type": "tf",
   "q": "Pada bangunan komersial, beban satu fasa (lampu, stopkontak) harus dibagi merata ke ketiga fasa.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pembagian yang merata menjaga arus netral kecil dan tegangan tiap fasa seimbang. Praktik yang baik: ketidakseimbangan di bawah 10% pada beban penuh, diperiksa dengan tang ampere, dan catatan instalasi diperbarui bila beban berubah.",
   "hint": "Apa yang terjadi pada arus netral jika 80% beban dipasang di fasa R?"
  },
  {
   "type": "pg",
   "q": "Menurut PUIL 2011, warna apa yang dipakai untuk ketiga penghantar fasa, netral, dan pembumian?",
   "opts": [
    "Merah-kuning-biru",
    "Hitam-coklat-abu (L1-L2-L3), biru (N), hijau-kuning (PE)",
    "Bebas",
    "Hitam semua"
   ],
   "a": 1,
   "explain": "PUIL 2011 / IEC 60446: L1=coklat, L2=hitam, L3=abu-abu, N=biru, PE=hijau-kuning. Lama: merah-kuning-biru fasa, kuning = ground (obsolete). Legacy building campur."
  },
  {
   "type": "case",
   "caseText": "Kantor 3-fasa 100 kVA baru di Indramayu. Engineer install MCCB 3P utama 160A, RCD 300mA time-delay, dan MCB 1P 16A tiap cabang lighting (10 cabang, total 160A terdistribusi).",
   "q": "Sebuah panel komersial dirancang memakai RCD 300 mA tipe selektif di sisi utama dan RCD 30 mA di sirkuit stop kontak. Bagaimana menilai rancangan itu?",
   "opts": [
    "Sempurna",
    "OK, tapi 30mA RCD wajib untuk socket outlet + wet area (selain 300mA fire-RCD upstream) — selektif",
    "Overengineered",
    "Kurang MCB"
   ],
   "a": 1,
   "explain": "Multi-layer RCD: 300mA S-type (selective) fire protection utama + 30mA instant untuk socket/wet area. Selectivity: downstream trip dulu, upstream backup. Standar IEC 60364."
  },
  {
   "type": "pg",
   "q": "Apa perbedaan sistem pembumian TN-S dan TN-C-S?",
   "opts": [
    "Sama",
    "TN-S: N & PE terpisah dari sumber. TN-C-S: gabung PEN dari sumber, split di MET bangunan",
    "TN-S obsolete",
    "TN-C-S lebih mahal"
   ],
   "a": 1,
   "explain": "TN-S: dedicated PE line dari trafo (paling aman). TN-C-S: PEN combine dari PLN, dipisah di MET (PLN hard jamin). TT: ground rod bangunan sendiri. IT: isolated (rarer, hospital/lab)."
  },
  {
   "type": "svg",
   "svg": "<svg viewBox='0 0 340 180' xmlns='http://www.w3.org/2000/svg'><circle cx='80' cy='100' r='30' fill='none' stroke='#1a1d2e' stroke-width='2'/><text x='80' y='100' text-anchor='middle' font-family='Georgia' font-size='13' fill='#1a1d2e' font-weight='700'>Y</text><line x1='80' y1='70' x2='80' y2='30' stroke='#c9a96e' stroke-width='2'/><text x='85' y='25' font-family='Georgia' font-size='11' fill='#c9a96e'>L1</text><line x1='106' y1='115' x2='150' y2='140' stroke='#1a1d2e' stroke-width='2'/><text x='155' y='150' font-family='Georgia' font-size='11' fill='#1a1d2e'>L2</text><line x1='54' y1='115' x2='10' y2='140' stroke='#c9a96e' stroke-width='2'/><text x='3' y='150' font-family='Georgia' font-size='11' fill='#c9a96e'>L3</text><line x1='80' y1='100' x2='180' y2='100' stroke='#1a1d2e' stroke-width='1.5' stroke-dasharray='4,3'/><text x='190' y='105' font-family='Georgia' font-size='11' fill='#1a1d2e'>N (230V)</text><text x='200' y='80' font-family='Georgia' font-size='11' fill='#c9a96e' font-weight='700'>V_LL = 400V</text><text x='200' y='130' font-family='Georgia' font-size='11' fill='#c9a96e'>V_LN = 230V</text></svg>",
   "q": "Pada sistem bintang 3 fasa di gambar, bagaimana hubungan antara tegangan antar fasa dan tegangan fasa-netral?",
   "opts": [
    "V_LL = V_LN",
    "V_LL = √3 × V_LN",
    "V_LL = 3 × V_LN",
    "V_LL = 2 × V_LN"
   ],
   "a": 1,
   "explain": "Sistem Y: V_LL = √3 × V_LN ≈ 1.732 × V_LN. Contoh: 230V × √3 = 398 ≈ 400V. Phase shift 120° antar fasa."
  },
  {
   "type": "pg",
   "q": "Bagaimana pola distribusi daya yang lazim untuk gedung komersial 3 fasa?",
   "opts": [
    "Tidak efisien",
    "Normal for commercial 3-phase (trafo privat atau tap dari PLN via CT metering)",
    "Sangat mahal",
    "Tidak ada"
   ],
   "a": 1,
   "explain": "Komersial >200 kVA: trafo step-down privat (20kV → 400V) + CT metering + MDP. <200 kVA: direct 400V dari PLN via kWh meter CT-rated + MDP. Studi Isc per titik."
  },
  {
   "type": "pg",
   "q": "Apa perbedaan demand factor dengan installed load?",
   "opts": [
    "Sama",
    "Demand = maksimum beban aktual / installed. Tipikal office 0.5-0.7, industrial 0.6-0.85",
    "Selalu 1",
    "Tidak ada"
   ],
   "a": 1,
   "explain": "Demand factor: tidak semua beban terpasang dipakai bersamaan. Office: 0.5-0.7. Hotel: 0.4-0.5. Pabrik: 0.7-0.85. Design sesuai demand untuk sizing trafo & MDP tepat (tidak over)."
  },
  {
   "type": "pg",
   "q": "Apa saja komponen sistem proteksi petir untuk bangunan komersial bertingkat?",
   "opts": [
    "Tidak perlu",
    "Air terminal + down conductor + ground termination system + SPD di panel",
    "Optional",
    "Ground saja"
   ],
   "a": 1,
   "explain": "LPS (Lightning Protection System) per SNI 03-7015 / IEC 62305: (1) air rod/mesh di atap, (2) down conductor (≤20m spacing), (3) earth termination R<10Ω, (4) equipotential bonding. SPD Type 1+2 di panel."
  },
  {
   "type": "pg",
   "q": "Berapa rating busbar di MDP seharusnya dibandingkan MCCB utamanya?",
   "opts": [
    "Sama dengan MCCB utama",
    "Di atas rating MCCB utama + temperature rise margin",
    "Bebas",
    "Rendah"
   ],
   "a": 1,
   "explain": "Busbar rating: Continuous I_rated ≥ MCCB utama. Short-circuit withstand (Icw) ≥ prospective Isc × duration. Temperature rise ≤ 65K (standar) di ambient. Material Cu (standar) atau Al (ekonomis)."
  },
  {
   "type": "pg",
   "q": "Apa persyaratan lampu darurat (emergency lighting) di bangunan komersial?",
   "opts": [
    "Tidak ada",
    "Battery backup 1-3 jam setelah power failure, lokasi evacuation route",
    "Cuma gedung tinggi",
    "Decorative"
   ],
   "a": 1,
   "explain": "SNI 03-6574 / NFPA 101: emergency lighting evacuation route, exit sign battery backup ≥ 1 jam (Indonesia), 1.5-3 jam internasional. Self-testing fixtures ideal."
  },
  {
   "type": "pg",
   "q": "Perangkat apa yang dipakai untuk proteksi arc fault di panel komersial?",
   "opts": [
    "Tidak ada",
    "AFDD (Arc Fault Detection Device) deteksi arc signature + trip — mencegah kebakaran listrik",
    "Hanya MCB cukup",
    "Fuse"
   ],
   "a": 1,
   "explain": "AFDD (SNI / IEC 62606): detect arc signature (series & parallel) via pattern recognition. Protect series arc (loose connection yang heat up) — MCB/RCD miss ini. Gedung modern req'd."
  },
  {
   "type": "pg",
   "q": "Bagaimana cara melakukan metering listrik per tenant di ruko 3 fasa?",
   "opts": [
    "Shared kWh meter",
    "CT-operated kWh meter per tenant (submetering) untuk alokasi biaya",
    "Estimasi",
    "Tidak perlu"
   ],
   "a": 1,
   "explain": "Multi-tenant: submetering kWh CT-operated per tenant. Main meter utility PLN. Tenant billing proportional actual usage. Smart meter dengan MODBUS/Ethernet optional untuk real-time."
  },
  {
   "type": "pg",
   "q": "Apa perbedaan besar arus gangguan 3 fasa dibandingkan gangguan 1 fasa ke netral?",
   "opts": [
    "Sama",
    "3-phase: arus fault tinggi (Isc max). 1-phase L-N: arus lebih rendah tergantung Z_loop",
    "Tidak relevan",
    "1-phase lebih berbahaya"
   ],
   "a": 1,
   "explain": "Sizing proteksi: Isc_3ph max (Zsc minimal). Isc_1ph bisa 0.5-0.8× Isc_3ph tergantung transformer vector group & earthing. Semua fault type harus dihandle oleh CB."
  },
  {
   "type": "tf",
   "q": "Neutral wire pada sistem 3-fasa boleh pakai ukuran lebih kecil dari fasa bila beban balanced.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. PUIL 2011: N harus sama dengan fasa minimum. Kenapa: (1) unbalance risk, (2) harmonisa triplen di beban non-linear (3rd harmonic) → akumulasi di N bisa > fasa. Sizing conservatively."
  },
  {
   "type": "pg",
   "q": "Apa dampak harmonisa dari beban non-linear seperti VFD, LED, dan komputer terhadap penghantar netral?",
   "opts": [
    "Tidak ada",
    "Triplen harmonics (3rd, 9th, 15th) additive di N → N current > phase current possible",
    "Cancel",
    "Biru"
   ],
   "a": 1,
   "explain": "Non-linear load generate harmonic. Fundamental + non-triplen cancel di N. Triplen (3rd, 9th) sama-fase → additive. Office dengan banyak LED/PC: N wire sizing perlu 2× phase. Isolation transformer dengan delta-wye mitigate."
  },
  {
   "type": "pg",
   "q": "Apa tujuan melakukan short-circuit study pada gedung komersial?",
   "opts": [
    "Decorative",
    "Hitung Isc di setiap titik → spec protective device Icu ≥ Isc + koordinasi selektif",
    "Tidak perlu",
    "Billing"
   ],
   "a": 1,
   "explain": "SC study: prospective Isc per bus. Based on transformer impedance, cable impedance, source impedance. Output: spec MCCB/MCB sesuai Icu. Software: ETAP, SKM PowerTools, DigSILENT."
  }
 ],
 "2.03": [
  {
   "type": "pg",
   "q": "Metode penyambungan apa yang paling andal untuk penghantar tembaga berukuran besar (≥16 mm²)?",
   "opts": [
    "Lilit isolasi",
    "Solder",
    "Crimping lug dengan hydraulic tool",
    "Paku"
   ],
   "a": 2,
   "explain": "Crimping lug hidrolik: koneksi permanen low-resistance, tahan vibrasi, tahan korosi. Untuk 16+ mm² solder tidak cukup (panas tinggi bisa damage insulasi). Mandatory di PLN/komersial."
  },
  {
   "type": "pg",
   "q": "Bagaimana cara yang benar menerminasi kabel serabut (stranded) ke terminal sekrup?",
   "opts": [
    "Langsung pluck",
    "Bootlace ferrule: crimp di ujung fleksibel untuk cegah 'fan-out' dan jaga kontak rata",
    "Twist saja",
    "Solder sebelumnya"
   ],
   "a": 1,
   "explain": "Ferrule (adereindhuls): tube Cu tin-plated, crimp ke ujung stranded. Keuntungan: (1) kontak full area, (2) cegah strand lepas, (3) insert mudah ke terminal. Warna-coded per ukuran."
  },
  {
   "type": "pg",
   "q": "Berapa torsi pengencangan yang tepat untuk terminal kabel 10–16 mm²?",
   "opts": [
    "Tangan saja",
    "Torque wrench sesuai spec manufacturer (mis. 2.5-3.5 Nm untuk 10 mm²)",
    "1 Nm",
    "100 Nm"
   ],
   "a": 1,
   "explain": "Under-torque: R kontak tinggi. Over-torque: damage screw thread atau crush konduktor. Pakai torque wrench sesuai data sheet. Thermograph follow-up konfirmasi quality."
  },
  {
   "type": "pg",
   "q": "Bagaimana cara menyolder sambungan listrik kecil di bawah 2,5 mm² dengan benar?",
   "opts": [
    "Tidak boleh",
    "Rosin-core solder, heat joint (bukan solder), flow solder in — cold joint no-go",
    "Hanya flux",
    "Tin saja"
   ],
   "a": 1,
   "explain": "Soldering technique: (1) clean joint, (2) mechanical connection first, (3) heat joint with iron, (4) feed solder into joint (bukan ke iron), (5) cool undisturbed. Cold joint (grey, lumpy) = reject."
  },
  {
   "type": "pg",
   "q": "Apa keunggulan konektor Wago tipe lever-nut?",
   "opts": [
    "Tidak tahan",
    "Toolless, tested pull strength, reusable, equal for solid & stranded",
    "Hanya kecil",
    "Mahal"
   ],
   "a": 1,
   "explain": "Wago 221/222: spring clamp. Insert stripped wire → flip lever. Certified UL/IEC, pull strength ≥ 80N (2.5mm²). Saves time di junction box. Alternatif Wago 773 push-in (stranded needs ferrule)."
  },
  {
   "type": "tf",
   "q": "Sambungan kabel boleh ditanam langsung di dalam tanah tanpa kotak sambung asalkan dibungkus selongsong ciut panas (heat-shrink).",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. PUIL mensyaratkan sambungan dapat diakses untuk inspeksi dan perbaikan, yaitu di dalam kotak sambung. Pengecualian hanya untuk sambungan kabel utilitas berisi gel kedap air yang disetujui pabrikan, bukan untuk instalasi rumah.",
   "hint": "Bagaimana memperbaiki sambungan yang rusak jika tidak diketahui letaknya di bawah tanah?"
  },
  {
   "type": "pg",
   "q": "Untuk keperluan apa split-bolt connector dipakai?",
   "opts": [
    "Crimp",
    "Tap connection besar (mis. main feeder ke sub-feeder di overhead)",
    "Solder",
    "Decorative"
   ],
   "a": 1,
   "explain": "Split-bolt: bronze/Cu body, bolt-pressed two conductors. Rated tap connection up to 500 MCM. Outdoor aerial tapping, underground splice. Must insulate completely after (tape/heat-shrink)."
  },
  {
   "type": "pg",
   "q": "Apa fungsi heat-shrink tubing pada sambungan kabel?",
   "opts": [
    "Decorative",
    "Insulation restoration setelah sambungan, mechanical protection, cable identification",
    "Konduktor",
    "Solder"
   ],
   "a": 1,
   "explain": "Heat-shrink polyolefin 2:1-4:1 shrink ratio. Restore insulasi pasca splice/crimp. Color code untuk phase ID. Adhesive-lined variants: water-tight seal. Shrink dengan heat gun 120-150°C."
  },
  {
   "type": "pg",
   "q": "Mengapa terminal perlu dikencangkan ulang (re-torque) setelah beroperasi 24 jam?",
   "opts": [
    "Paranoid",
    "Standard practice: heat cycle bisa loose connection, recheck critical joints",
    "Tidak perlu",
    "Setiap jam"
   ],
   "a": 1,
   "explain": "After first energize: heat cycle (thermal expansion/contraction) bisa settle mechanical connection → torque drop. NEC recommendation: re-torque within 24-48 jam. Annual thermograph inspection ongoing."
  },
  {
   "type": "pg",
   "q": "Apa persyaratan khusus saat menyambung penghantar aluminium?",
   "opts": [
    "Sama dengan Cu",
    "Anti-oxidant paste + AL-rated lug (CO/ALR marking) + torque sesuai spec Al",
    "Tidak boleh",
    "Solder saja"
   ],
   "a": 1,
   "explain": "Al oxide insulator & creep tinggi. Proper: (1) brush clean, (2) NO-OX-ID grease, (3) Al-rated lug (CO/ALR), (4) correct torque (higher than Cu), (5) re-torque 24h after. Failure → joint heat → fire (historic Al wiring fires)."
  }
 ],
 "2.04": [
  {
   "type": "pg",
   "q": "Apa fungsi utama Panel Hubung Bagi (PHB)?",
   "opts": [
    "Decorative",
    "Distribusi daya dari sumber ke cabang dengan proteksi per circuit",
    "Menyimpan",
    "Trafo"
   ],
   "a": 1,
   "explain": "PHB / MDP / distribution board: entry point, main protection, busbar, branch protection, metering. Standar IEC 61439, PUIL 2011."
  },
  {
   "type": "pg",
   "q": "Berapa IP rating minimum untuk PHB komersial di dalam ruangan?",
   "opts": [
    "IP20 (finger safe)",
    "IP2X ≥ IP20 atau lebih tinggi (IP4X/IP54 bila dust/moisture)",
    "IP68",
    "IP00"
   ],
   "a": 0,
   "explain": "IP20 protects against fingers (12.5mm) — minimum to prevent accidental contact. IP4X (1mm object) better. IP54 weatherproof outdoor. IEC 60529 tabel."
  },
  {
   "type": "pg",
   "q": "Apa yang dimaksud internal separation Form 4 menurut IEC 61439?",
   "opts": [
    "Tidak ada",
    "Semua part terpisah: busbar, device, terminal — maksimum safety selama maintenance live section",
    "Form 1 lebih baik",
    "Decorative"
   ],
   "a": 1,
   "explain": "Form classification 1-4: segregation level. Form 1 = no separation (open busbar). Form 4 = all separated (busbar, devices, terminals). Mission-critical → Form 3/4. Residential → Form 1 sufficient."
  },
  {
   "type": "pg",
   "q": "Bagaimana kabel di dalam PHB seharusnya ditata?",
   "opts": [
    "Bebas",
    "Wire duct (D-line), routed segregated per voltage level, labelled",
    "Bundle random",
    "Tied all"
   ],
   "a": 1,
   "explain": "Wire duct (Panduit/Cabloplast): horizontal + vertical separated. Segregate: power cable vs control cable. Labelling per IEC 61346. Ferrules on stranded terminations. No cross-over live-control."
  },
  {
   "type": "svg",
   "svg": "<svg viewBox='0 0 340 220' xmlns='http://www.w3.org/2000/svg'><rect x='40' y='30' width='260' height='170' fill='none' stroke='#1a1d2e' stroke-width='2'/><rect x='60' y='50' width='70' height='40' fill='#c9a96e' opacity='0.3' stroke='#1a1d2e'/><text x='95' y='75' text-anchor='middle' font-family='Georgia' font-size='10' fill='#1a1d2e' font-weight='700'>MCCB 3P</text><line x1='140' y1='70' x2='280' y2='70' stroke='#c9a96e' stroke-width='3'/><text x='285' y='72' font-family='Georgia' font-size='9' fill='#c9a96e'>L1</text><line x1='140' y1='85' x2='280' y2='85' stroke='#1a1d2e' stroke-width='3'/><text x='285' y='87' font-family='Georgia' font-size='9' fill='#1a1d2e'>L2</text><line x1='140' y1='100' x2='280' y2='100' stroke='#888' stroke-width='3'/><text x='285' y='102' font-family='Georgia' font-size='9' fill='#888'>L3</text><line x1='140' y1='115' x2='280' y2='115' stroke='#2b78cd' stroke-width='3'/><text x='285' y='117' font-family='Georgia' font-size='9' fill='#2b78cd'>N</text><rect x='60' y='130' width='30' height='50' fill='#fff' stroke='#1a1d2e'/><text x='75' y='160' text-anchor='middle' font-family='Georgia' font-size='9' fill='#1a1d2e'>MCB1</text><rect x='100' y='130' width='30' height='50' fill='#fff' stroke='#1a1d2e'/><text x='115' y='160' text-anchor='middle' font-family='Georgia' font-size='9' fill='#1a1d2e'>MCB2</text><rect x='140' y='130' width='30' height='50' fill='#fff' stroke='#1a1d2e'/><text x='155' y='160' text-anchor='middle' font-family='Georgia' font-size='9' fill='#1a1d2e'>MCB3</text><text x='170' y='210' text-anchor='middle' font-family='Georgia' font-size='11' fill='#1a1d2e' font-weight='700'>PHB 3-fasa Tipikal</text></svg>",
   "q": "Dari tata letak PHB 3 fasa pada gambar, bagaimana sistem distribusinya bekerja?",
   "opts": [
    "Semua 1-fasa",
    "MCCB 3P utama → busbar 4-konduktor (L1-L2-L3-N) → MCB 1P cabang",
    "Sekering",
    "Tak jelas"
   ],
   "a": 1,
   "explain": "Layout tipikal: MCCB utama 3P → busbar 4-wire (L1-L2-L3-N) horizontal across panel → MCB 1P branch tapped off one phase + N. PE bar separate. Distribusi merata antar fasa."
  },
  {
   "type": "pg",
   "q": "Apa bahaya yang timbul bila terjadi arc fault di dalam PHB?",
   "opts": [
    "Normal",
    "Arc Flash: destructive energy, can cause injury/fire → IEC 62271 arc testing for internal fault",
    "Minor",
    "Decorative"
   ],
   "a": 1,
   "explain": "Internal arc fault di PHB: thermal + blast wave + ionization. IEC 62271-200 test chamber requirement. Arc-resistant switchgear: vent top, sealed front. PPE CAT rating saat kerja live."
  },
  {
   "type": "pg",
   "q": "Informasi apa saja yang wajib tercantum pada label PHB menurut IEC 61439?",
   "opts": [
    "Tidak perlu",
    "Manufacturer, rating plate, SCCR (Isc), type designation, hazard label sesuai arc flash",
    "Artistic",
    "Warna"
   ],
   "a": 1,
   "explain": "Rating plate: manufacturer, type, IEC/SNI compliance, SCCR, frequency, IP, weight. Arc flash warning label sesuai NFPA 70E/IEC 61439-1. QR code untuk dokumentasi link."
  },
  {
   "type": "tf",
   "q": "PHB boleh dipasang di kamar mandi selama IP rating ≥ IP65.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. PUIL & IEC 60364-7-701: PHB (even IP65) tidak boleh di zone 0, 1 kamar mandi. Zone 2 boleh dengan rating tepat + RCD. Best practice: di luar kamar mandi."
  },
  {
   "type": "pg",
   "q": "Seberapa sering pemeriksaan thermal imaging pada PHB dianjurkan?",
   "opts": [
    "Sekali",
    "Annual under full load (identify hot spot before failure)",
    "10 tahun",
    "Tidak perlu"
   ],
   "a": 1,
   "explain": "Infrared thermography: annual baseline for commercial, 6-monthly for critical/industrial. Detect bad connection early. Trend data. Combine with ultrasound (corona) for comprehensive predictive maintenance."
  },
  {
   "type": "pg",
   "q": "Apa perbedaan PHB Form 1 dan Form 4 dari sisi biaya dan pemakaiannya?",
   "opts": [
    "Sama",
    "Form 1: ekonomis, home/simple. Form 4: mahal, mission-critical (hospital, data center, industri)",
    "Form 4 selalu",
    "Form 1 selalu"
   ],
   "a": 1,
   "explain": "Cost increment Form 1→4: 2-3×. Specification driven by criticality: can circuit be maintained live safely? Hospital/data center: Form 4 (live maintenance possible). Residential: Form 1 fine."
  },
  {
   "type": "case",
   "caseText": "Inspeksi PHB industri 5 tahun: ditemukan busbar connection MCCB-utama hangus (melting), phase rotation confused, cable ducts penuh coke powder.",
   "q": "Pemeriksaan sebuah PHB menemukan jejak leleh pada sambungan, urutan fasa yang tertukar, dan tumpukan debu tebal. Apa kesimpulan kondisinya dan tindakan yang harus diambil?",
   "opts": [
    "Normal aging",
    "Kritikal: poor maintenance → terms loose + arc damage. Shutdown + rebuilt busbar joints + clean + re-commission",
    "Boleh lanjut",
    "Repair minor"
   ],
   "a": 1,
   "explain": "Signs: (1) melting = arcing joint, (2) phase confusion = wiring error, (3) dust accumulation = tracking risk. Full shutdown + disassemble + clean + re-torque + thermograph + megger + energize stepwise. Document findings."
  },
  {
   "type": "pg",
   "q": "Apakah Single Line Diagram wajib disertakan dalam dokumentasi PHB, dan di mana ditempatkan?",
   "opts": [
    "Optional",
    "Mandatory: inside panel door (laminated), as-built record maintained, version controlled",
    "Computer only",
    "Decorative"
   ],
   "a": 1,
   "explain": "SLD: blueprint of PHB. Every device, rating, setting. Laminated inside door atau digital accessible (AS-BUILT). Update after any modification. Troubleshoot & safety reference."
  },
  {
   "type": "pg",
   "q": "Pengujian apa saja yang harus dilakukan saat commissioning sebuah PHB baru?",
   "opts": [
    "Hanya energize",
    "Dielectric (HiPot), insulation, continuity, phase sequence, functional protection, FAT + SAT",
    "Cuma visual",
    "Tidak ada"
   ],
   "a": 1,
   "explain": "IEC 61439 tests: (1) HiPot proof, (2) insulation megger, (3) functional (trip test), (4) ground continuity, (5) phase rotation. FAT (Factory Acceptance Test) + SAT (Site Acceptance Test). Documentation required."
  }
 ],
 "2.05": [
  {
   "type": "pg",
   "q": "Apa saja jenis cable tray yang umum dipakai?",
   "opts": [
    "1 saja",
    "Ladder (open rung), perforated (drainage holes), solid bottom, channel (small)",
    "Tak ada",
    "Hanya ladder"
   ],
   "a": 1,
   "explain": "Ladder tray: max ventilation, easy inspect (power). Perforated: balanced (power+control). Solid bottom: dust/water protection (outdoor/comms). Wire basket: pre-galvanized, quick install."
  },
  {
   "type": "calc",
   "calc": "Area fill ≤ 50%",
   "q": "Cable tray ladder selebar 300 mm akan diisi 10 kabel NYY 4×16 mm² berdiameter 25 mm. Apakah lebar itu memadai?",
   "opts": [
    "Sempit, butuh 400mm",
    "OK (10 kabel × 25mm = 250mm + spacing 10% = 275mm, fit di 300mm)",
    "Kebesaran",
    "Tidak ada"
   ],
   "a": 1,
   "explain": "Calc: 10 × 25mm = 250mm. Plus 10% separation recommended = 275mm. 300mm tray: fits single layer OK. Multi-layer = derating significant; prefer single layer horizontal."
  },
  {
   "type": "tf",
   "q": "Cable tray logam harus dibumikan dan disambung (bonding) di setiap sambungan sepanjang jalurnya.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Tray baja atau aluminium menjadi penghantar ekipotensial yang melindungi dari tegangan sentuh bila isolasi kabel rusak. Setiap sambungan antar seksi diberi jumper bonding. Kabel tetap harus membawa penghantar PE sendiri.",
   "hint": "Apa yang terjadi jika kabel yang terkelupas menyentuh tray yang tidak dibumikan?"
  },
  {
   "type": "pg",
   "q": "Jenis kabel apa yang disyaratkan untuk gedung bertingkat dari sisi ketahanan api?",
   "opts": [
    "Tidak ada",
    "FRNC (Fire Retardant Non-Corrosive), LSZH (Low Smoke Zero Halogen), fire rated barrier penetrations",
    "Bebas",
    "Plastic"
   ],
   "a": 1,
   "explain": "High-rise: LSZH = low smoke + no HCl acid (kabel PVC release toxic saat burn). FR (Fire Resistant): continue operate during fire (emergency circuit). Cable penetration fire barrier: intumescent sealant."
  },
  {
   "type": "pg",
   "q": "Bahan apa yang dipakai untuk cable tray di luar ruangan?",
   "opts": [
    "Steel biasa",
    "Hot-dip galvanized, SS316, fiberglass (chemical) — weather & corrosion resistant",
    "Aluminum biasa",
    "Wood"
   ],
   "a": 1,
   "explain": "Outdoor: hot-dip galvanized (economic, 20yr), SS316 (coastal/chemical), aluminum (light non-magnetic), FRP (full chemical/electrical isolation). Pilih sesuai environment."
  },
  {
   "type": "pg",
   "q": "Apa fungsi pelumas saat menarik kabel (cable pulling lubricant)?",
   "opts": [
    "Decorative",
    "Reduce friction (≤ cable max pulling tension) untuk prevent damage sheath",
    "Wetting",
    "Cleaning"
   ],
   "a": 1,
   "explain": "Friction factor tipikal 0.5 kabel-conduit. Lubricant turunkan ke 0.2-0.3. Max pulling tension formula: T = w × L × μ × k. Over-tension = jacket stretch damage + conductor stress."
  },
  {
   "type": "pg",
   "q": "Apa itu konduit EMT (Electrical Metallic Tubing) dan di mana dipakai?",
   "opts": [
    "Rigid PVC",
    "Steel tube thin-wall, indoor/commercial, EMI shielding bila grounded",
    "Fleksibel",
    "Armor"
   ],
   "a": 1,
   "explain": "EMT: lightweight steel conduit, press-on fittings. Indoor wet/dry. EMI shielding bila bonded. Alternative: RMC (rigid metal, heaviest), IMC (intermediate), ENT (PVC flexible smurf)."
  },
  {
   "type": "pg",
   "q": "Apa perbedaan pemasangan kabel bawah tanah secara langsung (direct bury) dengan yang memakai konduit?",
   "opts": [
    "Sama",
    "Direct bury: NYFGBY armored, warning tape 300mm above. Conduit: easier replacement",
    "Tidak ada",
    "Conduit selalu"
   ],
   "a": 1,
   "explain": "Direct bury: NYFGBY (armored + PVC jacket), dgn lapisan pasir + warning tape kuning 300mm di atas kabel. Conduit PVC: ease of future replacement, lebih mahal. Mix: conduit untuk crossing saja."
  },
  {
   "type": "pg",
   "q": "Bagaimana kabel dikelompokkan menurut kelas tegangan untuk keperluan pemisahan jalur?",
   "opts": [
    "Tidak ada",
    "ELV (0-50V), LV (50-1000V), HV (>1000V) — physical separation antar kelas",
    "Campur",
    "Tegangan sama"
   ],
   "a": 1,
   "explain": "Voltage segregation: ELV (signaling), LV (power 220/380V), HV (>1kV) = separate trays/conduits. Cross 90°. Mengurangi EMI, facilitate maintenance, prevent accidental cross-contact."
  },
  {
   "type": "pg",
   "q": "Bahan apa yang dipakai untuk cable tray di area pantai yang korosif?",
   "opts": [
    "Steel biasa",
    "Hot-dip galvanized atau SS316 / FRP (chloride environment butuh higher grade)",
    "Cat saja",
    "Tidak perlu"
   ],
   "a": 1,
   "explain": "Pantai = Cl salt spray = korosi akselerasi. HDG 50-100μm zinc 15-20 tahun. SS316 20+ tahun. FRP fiberglass lifetime 25 tahun. Initial cost ×2 tapi lifecycle cost jauh lebih rendah."
  },
  {
   "type": "pg",
   "q": "Untuk aplikasi apa modular trunking atau cable carrier lantai dipakai?",
   "opts": [
    "Tidak ada",
    "Office raised floor, datacenter hot aisle/cold aisle, retrofit building — flexible cable distribution",
    "Pabrik saja",
    "Rumah"
   ],
   "a": 1,
   "explain": "Raised floor cable trunking (Schroff/Panduit): 100-200mm height, accessible tile. Data center, office. Modular power drops. Alternative: overhead cable tray (industrial aesthetic tolerable). Choose by architecture."
  },
  {
   "type": "tf",
   "q": "Cable tray yang kontinu dan dibumikan boleh dipakai sebagai pengganti penghantar PE kabel.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. PUIL mengharuskan penghantar PE tersendiri di dalam kabel. Tray hanya dibonding sebagai ekipotensial; sambungan baut tray bisa berkarat dan longgar seiring waktu, sehingga tidak boleh diandalkan sebagai jalur arus gangguan.",
   "hint": "Seberapa andal sambungan baut tray setelah 15 tahun di lingkungan lembap?"
  }
 ],
 "2.06": [
  {
   "type": "pg",
   "q": "Apa langkah pertama dalam mengerjakan instalasi listrik rumah baru?",
   "opts": [
    "Install MCB",
    "Survey + design: load calc, SLD, denah, bill of material",
    "Beli kabel",
    "Tarik kabel"
   ],
   "a": 1,
   "explain": "Urutan: (1) survey/load calc, (2) design (SLD + layout denah + BOM), (3) approval, (4) procurement, (5) install conduit/rough-in, (6) wire pulling, (7) device installation, (8) test & commissioning, (9) SLO application."
  },
  {
   "type": "pg",
   "q": "Apa yang dikerjakan pada tahap rough-in sebuah instalasi?",
   "opts": [
    "Final install",
    "Install conduit + junction box + main panel kosong sebelum dinding finishing",
    "Test",
    "Energize"
   ],
   "a": 1,
   "explain": "Rough-in: infrastructure install (conduit, box, wire pull) sebelum drywall / plester. Second fix: device install post-finishing. Key: plan accurate so no chasing later."
  },
  {
   "type": "pg",
   "q": "Di mana posisi paling tepat untuk memasang panel MCB di rumah?",
   "opts": [
    "Luar rumah",
    "Ground floor, dekat meter PLN, height 1.5-1.7m, accessible, dry, kering",
    "Plafon",
    "Kamar mandi"
   ],
   "a": 1,
   "explain": "Panel location: accessible (emergency shutdown), dry/cool, height center breaker 1.5m (ergonomic), tidak belakang pintu, clearance 1m depan. Jangan kamar mandi/dapur (humid/hot)."
  },
  {
   "type": "pg",
   "q": "Berapa jumlah minimum stop kontak yang dianjurkan untuk setiap kamar?",
   "opts": [
    "1",
    "2 (NEC) atau wall-spacing 3.6m max (outlet dalam 1.8m dari door/corner)",
    "1 per rumah",
    "Tak perlu"
   ],
   "a": 1,
   "explain": "NEC 210.52: habitable room, outlet every 3.6m wall, within 1.8m any point. Kitchen counter: 1.2m spacing. Rumah Indonesia standar 4-6 socket per kamar tidur, 8-12 ruang tamu/dapur."
  },
  {
   "type": "pg",
   "q": "Bagaimana sistem elektrode pembumian untuk rumah baru seharusnya dibuat?",
   "opts": [
    "Tidak perlu",
    "Ground rod 3m Cu-clad + ground clamp ke MET + ring electrode opsional. R < 5Ω (PUIL)",
    "Kabel biru",
    "Pipa"
   ],
   "a": 1,
   "explain": "Electrode: 3m Cu-clad rod minimum, driven dalam tanah (moist). Ground clamp brass/bronze ke conductor 16 mm² Cu to MET. Test earth resistance ≤ 5 Ω. Bonding ke pipa metal dalam rumah."
  },
  {
   "type": "svg",
   "svg": "<svg viewBox='0 0 360 200' xmlns='http://www.w3.org/2000/svg'><rect x='20' y='30' width='320' height='150' fill='none' stroke='#1a1d2e' stroke-width='2'/><text x='180' y='25' text-anchor='middle' font-family='Georgia' font-size='11' fill='#1a1d2e' font-weight='700'>Denah rumah tipikal 36m²</text><rect x='40' y='50' width='130' height='60' fill='none' stroke='#1a1d2e'/><text x='105' y='75' text-anchor='middle' font-family='Georgia' font-size='10' fill='#1a1d2e'>Ruang Tamu</text><circle cx='105' cy='90' r='4' fill='#c9a96e'/><text x='70' y='60' font-family='Georgia' font-size='8' fill='#1a1d2e'>SK1 (switch)</text><rect x='40' y='120' width='80' height='50' fill='none' stroke='#1a1d2e'/><text x='80' y='145' text-anchor='middle' font-family='Georgia' font-size='10' fill='#1a1d2e'>K.Tidur</text><rect x='130' y='120' width='80' height='50' fill='none' stroke='#1a1d2e'/><text x='170' y='145' text-anchor='middle' font-family='Georgia' font-size='10' fill='#1a1d2e'>K.Mandi</text><rect x='220' y='50' width='100' height='60' fill='none' stroke='#1a1d2e'/><text x='270' y='75' text-anchor='middle' font-family='Georgia' font-size='10' fill='#1a1d2e'>Dapur</text><circle cx='40' cy='45' r='6' fill='#1a1d2e'/><text x='45' y='48' font-family='Georgia' font-size='8' fill='#1a1d2e'>PHB</text></svg>",
   "q": "Pada rumah seluas 36 m², di mana lokasi PHB yang paling optimal?",
   "opts": [
    "Tengah rumah",
    "Pojok dekat pintu masuk (accessible emergency, dekat meter PLN luar)",
    "Kamar mandi",
    "Kamar tidur"
   ],
   "a": 1,
   "explain": "Best practice: (1) accessible (emergency shutdown), (2) dekat meter PLN (tidak long run service entrance), (3) bukan habitable room (noise MCB, aesthetics). Foyer / garasi / utility room ideal."
  },
  {
   "type": "pg",
   "q": "Proteksi apa yang wajib dipasang untuk stop kontak di dapur?",
   "opts": [
    "MCB biasa",
    "RCD 30mA wajib untuk socket kitchen (wet/splash area)",
    "Tidak ada",
    "Fuse"
   ],
   "a": 1,
   "explain": "Kitchen = wet area/water source. RCD 30mA Type A wajib (PUIL & IEC 60364). Countertop socket spacing ≤1.2m, GFCI/RCD protected, away from sink."
  },
  {
   "type": "case",
   "caseText": "Rumah baru komisioning: semua MCB trip saat RCD 30mA diaktivasi. Tanpa RCD, semua OK.",
   "q": "Sebuah RCD di panel rumah terus trip meski seluruh beban sudah dilepas. Apa penyebab yang paling mungkin?",
   "opts": [
    "RCD rusak",
    "Wiring error: N-G bonding di downstream panel (harus di MET saja) atau N dari beda circuit bersilangan",
    "MCB rusak",
    "Cuaca"
   ],
   "a": 1,
   "explain": "RCD sense current imbalance. Downstream N-G bonding path → arus netral cross ke PE → imbalance = nuisance trip. Investigasi: isolate circuit, cek wiring terminal, verify single-point N-G bonding. Common install error."
  },
  {
   "type": "pg",
   "q": "Bagaimana konduit logam harus diperlakukan terhadap sistem pembumian?",
   "opts": [
    "Tidak perlu",
    "Metal conduit bonded ke PE bar + ground lugs — equipotential",
    "Cat saja",
    "Bebas"
   ],
   "a": 1,
   "explain": "Metal conduit (EMT, RMC) = bonded equipotential conductor. PE conductor internal tetap wajib (PUIL). Conduit ground adalah tambahan, bukan pengganti. Saat fault fasa ke conduit → short to PE, MCB trip."
  },
  {
   "type": "pg",
   "q": "Peralatan apa saja yang sebaiknya diberi sirkuit khusus (dedicated circuit)?",
   "opts": [
    "Tidak pernah",
    "AC, pompa air, water heater, kulkas besar — high current continuous",
    "Semua",
    "Lighting"
   ],
   "a": 1,
   "explain": "Dedicated circuit: high-continuous-load appliance → own circuit + breaker. AC 2PK (8-10A continuous) → 16A MCB dedicated. Pompa air submersible → 10-16A. Water heater 3kW → 16A dedicated."
  },
  {
   "type": "tf",
   "q": "Instalasi rumah yang sudah selesai dipasang bisa langsung dihuni tanpa pengujian dan komisioning.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Sebelum dihuni, instalasi wajib diuji: tahanan isolasi, polaritas, kontinuitas PE, impedansi lingkar, uji RCD, dan pemeriksaan visual. SLO harus terbit sebelum PLN menyambung permanen; tanpa SLO, klaim asuransi kebakaran pun bisa ditolak.",
   "hint": "Apa yang harus terbit sebelum PLN memasang meter dan menyalakan listrik permanen?"
  },
  {
   "type": "pg",
   "q": "Pilihan apa saja yang tersedia untuk mengintegrasikan instalasi rumah dengan sistem smart home?",
   "opts": [
    "Tidak kompatibel",
    "Smart switch (Tuya/Philips Hue/Sonoff), neutral wire required at switch, hub atau WiFi direct",
    "Hanya kabel",
    "Harus ganti semua"
   ],
   "a": 1,
   "explain": "Smart switch retrofit: need neutral at switch (legacy 2-wire switch loop tidak cukup). Fresh install: pre-wire 3-wire at switch position. Protocols: Zigbee/Z-Wave (mesh), WiFi (simple), Matter (unified)."
  },
  {
   "type": "pg",
   "q": "Bagaimana alur bus DC pada instalasi PV surya rumah tangga?",
   "opts": [
    "Tidak ada",
    "DC side (PV array) → inverter → AC grid tied. Separate protection & disconnect per SNI 8151",
    "Decorative",
    "Langsung AC"
   ],
   "a": 1,
   "explain": "Solar PV: PV array (DC) → combiner box (DC breaker + SPD + fuse) → inverter → AC bus → net-metering. Separate labelling 'HAZARDOUS VOLTAGE DC' (DC arc sulit interrupt). SNI 8151-2015."
  }
 ],
 "2.07": [
  {
   "type": "pg",
   "q": "Apa ciri sistem pembumian TN-S?",
   "opts": [
    "N & PE gabung",
    "N (Neutral) & PE (Protective Earth) terpisah dari sumber — paling aman",
    "N tidak ada",
    "Ground rod sendiri"
   ],
   "a": 1,
   "explain": "TN-S: Terre-Neutre-Séparé. Dedicated PE wire dari trafo. Fault current path jelas lewat PE. Untuk fault indication & low touch voltage. Standard modern building."
  },
  {
   "type": "pg",
   "q": "Apa ciri sistem pembumian TN-C-S?",
   "opts": [
    "N terpisah selalu",
    "Combined (PEN) dari sumber, dipisah (split) di MET bangunan jadi N + PE downstream",
    "Tidak ada PE",
    "Ground sendiri"
   ],
   "a": 1,
   "explain": "TN-C-S: utility memberikan PEN combined (ekonomis), dipisah di MET (Main Earth Terminal). Downstream TN-S. Common di residential Indonesia (PLN). Risk: PEN break → N rise."
  },
  {
   "type": "calc",
   "calc": "V_touch = I × R_ground",
   "q": "Sistem pembumian TT memakai RCD 30 mA dan resistansi pembumian 10 Ω. Berapa tegangan sentuh yang muncul saat terjadi kebocoran arus ke bodi, tepat pada ambang kerja RCD?",
   "opts": [
    "0,03 V",
    "0,3 V",
    "3 V",
    "30 V"
   ],
   "a": 1,
   "explain": "Tegangan sentuh = arus kerja RCD × resistansi pembumian = 0,030 A × 10 Ω = 0,3 V. Angka itu jauh di bawah batas aman 50 V, jadi kombinasi RCD 30 mA dengan pembumian 10 Ω memenuhi syarat. Tanpa RCD, arus bocor sekecil itu tidak akan menjatuhkan MCB sama sekali."
  },
  {
   "type": "pg",
   "q": "Apa fungsi Main Earth Terminal (MET)?",
   "opts": [
    "Decorative",
    "Single-point grounding reference: busbar tempat N & PE bonded, electrode connection, equipotential bonding",
    "Tak ada",
    "Switch"
   ],
   "a": 1,
   "explain": "MET: busbar brass/Cu, semua ground connection converge: N from utility (TN-C-S), PE busbar dari PHB, electrode conductor ke rod, bonding conductor ke pipe/structure. Single point of bonding."
  },
  {
   "type": "tf",
   "q": "Pada sistem TN-S, arus gangguan ke tanah lebih besar daripada pada sistem TT.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pada TN-S, jalur gangguan kembali melalui penghantar PE yang impedansinya rendah, sehingga arus gangguan besar dan MCB cepat trip. Pada TT, jalurnya melewati dua elektrode tanah yang tahanannya tinggi, arusnya kecil, sehingga RCD wajib dipasang.",
   "hint": "Melalui apa arus gangguan kembali ke sumber pada TN-S dan pada TT?"
  },
  {
   "type": "pg",
   "q": "Apa perbedaan elektrode pembumian Cu-clad steel dengan tembaga pejal?",
   "opts": [
    "Sama",
    "Cu-clad ekonomis (core steel, layer Cu 0.25mm), 15-20thn. Solid Cu mahal, 30+thn",
    "Steel biasa",
    "Aluminum"
   ],
   "a": 1,
   "explain": "Cu-clad: core baja (strength), coating Cu 0.25mm (conductivity + corrosion). Economic standard. Solid Cu: corrosion rate lebih rendah long-term, cost ×3. Galvanized steel: murah tapi korosi cepat."
  },
  {
   "type": "pg",
   "q": "Bahan kimia apa yang dipakai untuk memperbaiki tahanan pentanahan (ground enhancement)?",
   "opts": [
    "Tidak efektif",
    "Bentonite, GEM (ground enhancement material) — attract & hold moisture, reduce ρ lokal",
    "Air saja",
    "Tidak ada"
   ],
   "a": 1,
   "explain": "Bentonite clay: absorb 5× water by weight, hold over time. GEM (Erico/nVent): carbon/graphite + cement, conductive permanent, no water needed. Backfill around rod → R turun 30-60%. ρ ~5 Ω·m."
  },
  {
   "type": "svg",
   "svg": "<svg viewBox='0 0 360 180' xmlns='http://www.w3.org/2000/svg'><line x1='20' y1='130' x2='340' y2='130' stroke='#8a6d3d' stroke-width='3'/><text x='15' y='125' font-family='Georgia' font-size='9' fill='#8a6d3d'>tanah</text><rect x='80' y='60' width='80' height='65' fill='#c9a96e' opacity='0.3' stroke='#1a1d2e'/><rect x='115' y='70' width='10' height='42' fill='#1a1d2e'/><text x='120' y='122' text-anchor='middle' font-family='Georgia' font-size='11' fill='#1a1d2e' font-weight='700'>Bangunan</text><text x='120' y='66' text-anchor='middle' font-family='Georgia' font-size='8' fill='#1a1d2e'>MET</text><rect x='113' y='130' width='14' height='40' fill='#c9a96e'/><text x='145' y='160' font-family='Georgia' font-size='9' fill='#c9a96e'>Rod 3m</text><line x1='120' y1='70' x2='200' y2='70' stroke='#2b78cd' stroke-width='1.5' stroke-dasharray='3,2'/><text x='205' y='68' font-family='Georgia' font-size='10' fill='#2b78cd'>N (dari PLN)</text><line x1='120' y1='82' x2='200' y2='82' stroke='#2d7d46' stroke-width='1.5' stroke-dasharray='3,2'/><text x='205' y='85' font-family='Georgia' font-size='10' fill='#2d7d46'>PE (dari PLN)</text><text x='20' y='50' font-family='Georgia' font-size='10' fill='#1a1d2e' font-weight='700'>Sistem TN-C-S</text></svg>",
   "q": "Pada diagram sistem TN-C-S, bagaimana penyambungan netral dan PE di MET dilakukan?",
   "opts": [
    "Tidak ada",
    "N (dari PLN PEN) dan PE bus di-bond di MET, kemudian downstream terpisah (TN-S)",
    "Terus gabung",
    "Terpisah total"
   ],
   "a": 1,
   "explain": "TN-C-S: PLN supply PEN combined. Di MET: PEN split menjadi N (ke beban via RCD) + PE (ke chassis). Bonding sekali saja di MET — downstream keduanya terpisah. Rod MET untuk redundan & surge protection."
  },
  {
   "type": "pg",
   "q": "Seberapa sering uji tahanan pentanahan dilakukan pada fasilitas kritikal?",
   "opts": [
    "Sekali",
    "Annually (seasonal effect) + post-modification. Trending baseline",
    "10 tahun",
    "Tak perlu"
   ],
   "a": 1,
   "explain": "Annual test earth resistance. Document per electrode. Trending: degradasi slow (corrosion) bisa early detect. Seasonal extreme (dry): worst-case reading. Audit SMK3 / insurance may require."
  },
  {
   "type": "pg",
   "q": "Bagaimana bentuk sistem pembumian di gardu induk PLN 20 kV?",
   "opts": [
    "Single rod",
    "Ground grid (mesh Cu 70-120 mm² + multiple rod intersection) + crusher rock surface",
    "1 bar",
    "No ground"
   ],
   "a": 1,
   "explain": "Substation grid (IEEE 80 design): mesh Cu conductor, spacing 3-10m, rod di intersection, crushed rock 150mm surface (insulate operator feet from step voltage). R target < 1 Ω."
  },
  {
   "type": "case",
   "caseText": "Gardu PLN 20/0.4kV fault bus 400V terhadap body trafo. R_ground gardu 2 Ω. Arus fault 1000A selama 0.3 detik.",
   "q": "Arus gangguan ke tanah sebesar 1.000 A mengalir melalui pentanahan 2 Ω. Apa yang perlu dikhawatirkan dari GPR dan tegangan sentuh yang timbul?",
   "opts": [
    "Aman",
    "GPR = 1000×2 = 2000V — tinggi. Body trafo rise 2000V, touch voltage tangan-kaki bisa 600V (30% GPR) dalam 0.3s = fatal",
    "Normal",
    "Tidak relevan"
   ],
   "a": 1,
   "explain": "GPR = I_fault × R_ground = 2000V. Touch voltage fraksional GPR (bergantung geometric). Safe touch per IEEE 80: 240V untuk 0.3s (70kg body). 600V excess → desain grid perlu turunkan R ke <0.5Ω atau fast-trip < 0.1s."
  },
  {
   "type": "pg",
   "q": "Bagaimana pembumian untuk instalasi PV surya di atap dilakukan?",
   "opts": [
    "Tidak perlu",
    "Structure bonded, module frame bonded, DC bus equipment ground, AC side per building",
    "Acak",
    "Ground rod sendiri"
   ],
   "a": 1,
   "explain": "PV grounding (SNI 8151 / NEC 690): module frame bonded kontinyu ke structure, structure ground (mungkin share dengan building), DC disconnect with ground. AC side per building standard. WEEB washer untuk frame bonding."
  },
  {
   "type": "pg",
   "q": "Lightning protection grounding terpisah dari electrical?",
   "opts": [
    "Ya terpisah total",
    "Bonded ke common grounding system (single-point) per IEC 62305 — equipotential",
    "Ground rod 100m apart",
    "Optional"
   ],
   "a": 1,
   "explain": "IEC 62305 / SNI 03-7015: lightning ground di-bond ke electrical ground via equipotential bonding. Cegah beda potensial saat strike (side flashing, sparking). Tidak boleh isolated: bonded but separated by impedance bridges optional."
  },
  {
   "type": "pg",
   "q": "Sistem pembumian jenis apa yang dipakai untuk ruang operasi rumah sakit?",
   "opts": [
    "TN-S biasa",
    "IT dengan IMD (Insulation Monitoring Device), line isolation transformer — first fault alert tapi tidak shutdown",
    "TT",
    "Tidak ada"
   ],
   "a": 1,
   "explain": "Medical IT: isolated from ground, IMD alert first fault without shutdown. Continued operation (OR surgery in progress). Second fault = shutdown. IEC 60364-7-710. Critical application only."
  },
  {
   "type": "pg",
   "q": "Bagaimana cara mencegah korosi pada elektrode pembumian?",
   "opts": [
    "Tidak pernah",
    "Material selection (Cu-clad/solid Cu), cathodic protection, bentonite, monitoring",
    "Cat",
    "Tak ada"
   ],
   "a": 1,
   "explain": "Corrosion electrode: galvanic (Cu vs Al/Fe struktur), electrolytic (soil electrolyte). Cu long-life. Cathodic protection (sacrificial Mg anode) untuk critical long-life. Regular visual + resistance test."
  },
  {
   "type": "tf",
   "q": "Air laut (saltwater) adalah konduktor lebih baik dari tanah basah.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Saltwater ρ ≈ 0.2 Ω·m vs clay basah 30 Ω·m vs rock 1000+ Ω·m. Kapal / offshore platform: grounding to hull submerged in saltwater = very low R naturally. Land: butuh rod/grid engineer."
  },
  {
   "type": "pg",
   "q": "Apa persyaratan khusus pembumian di SPBU atau area berbahaya (hazardous area)?",
   "opts": [
    "Tidak perlu special",
    "Equipotential bonding semua metal (dispenser, pipe, tank) + static dissipation + conductive concrete",
    "Hanya 1 rod",
    "Tidak ada"
   ],
   "a": 1,
   "explain": "Petroleum/hazardous (IEC 60079): static discharge spark ignite fuel vapor. Bonding required: truck-to-rack, tanks, dispensers. R ≤ 1 MΩ static bond. Separate from lightning ground optionally bonded."
  }
 ],
 "2.08": [
  {
   "type": "pg",
   "q": "Bagaimana cara kerja air terminal konvensional (Franklin rod)?",
   "opts": [
    "Tidak efektif",
    "Passive rod di atap, intercept strike via point-effect, Area proteksi cone angle 45-60°",
    "Active",
    "Gimmick"
   ],
   "a": 1,
   "explain": "Franklin (1752): passive rod ionize tip, intercept strike. Rolling sphere method (IEC 62305): radius 20-60m tergantung protection class. Rod tertinggi + radius protection zone."
  },
  {
   "type": "pg",
   "q": "Apa yang membedakan proteksi petir ESE (Early Streamer Emission) dari yang konvensional?",
   "opts": [
    "Standard",
    "Active: generate early upward streamer to attract strike — marketed coverage lebih luas. Controversial effectiveness",
    "Sama",
    "Tidak ada"
   ],
   "a": 1,
   "explain": "ESE: device klaim ionize udara lebih cepat → streamer earlier → larger protection radius. NF C17-102 (French). Research independent (Uman, Rakov): tidak superior vs Franklin dalam real strike test. Consider regulasi lokal."
  },
  {
   "type": "pg",
   "q": "Berapa tahanan pentanahan maksimum yang disyaratkan untuk sistem proteksi petir?",
   "opts": [
    "100 Ω",
    "≤ 10 Ω ideal. IEC 62305 guidance",
    "1000 Ω",
    "Tidak ada"
   ],
   "a": 1,
   "explain": "Lightning ground: ≤ 10 Ω acceptable (lower better). Separate atau bonded to electrical ground (equipotential). Pulse response: low-Z counterpoise > deep rod in some soil."
  },
  {
   "type": "pg",
   "q": "Ada berapa tipe SPD dan apa perbedaannya?",
   "opts": [
    "1 saja",
    "Type 1 (direct strike class at service entrance), Type 2 (transient at DB), Type 3 (point of use)",
    "Type 1 selalu",
    "Tidak ada"
   ],
   "a": 1,
   "explain": "IEC 61643: T1 (10/350μs wave, direct strike), T2 (8/20μs, residual), T3 (fine protection at outlet). Cascade: T1 → T2 → T3. Each handle decreasing energy level."
  },
  {
   "type": "pg",
   "q": "Komponen apa yang dipakai di dalam sebuah SPD?",
   "opts": [
    "Resistor",
    "MOV (metal oxide varistor), GDT (gas discharge tube), TVS diode — clamp voltage",
    "Capacitor",
    "Inductor"
   ],
   "a": 1,
   "explain": "MOV: voltage-dependent resistor, clamp excess V. GDT: spark gap dalam gas, high energy. TVS: fast response diode. Modern SPD: hybrid MOV+GDT per stage."
  },
  {
   "type": "pg",
   "q": "Bagaimana metode rolling sphere menentukan zona perlindungan petir?",
   "opts": [
    "Decorative",
    "Geometric: roll sphere radius R over building. Any point touching sphere = at risk",
    "Hanya teori",
    "Tak dipakai"
   ],
   "a": 1,
   "explain": "IEC 62305 rolling sphere: R depends on protection class (I=20m, IV=60m). Sphere 'rolled' over structure. Touching points = strike point. Air terminal placed such that sphere tidak menyentuh protected object."
  },
  {
   "type": "pg",
   "q": "Bagaimana metode mesh diterapkan pada terminasi udara proteksi petir?",
   "opts": [
    "Tidak ada",
    "Grid of conductor on roof (10×10m to 20×20m). Alternatif Franklin rod untuk flat roof",
    "Rod only",
    "Invisible"
   ],
   "a": 1,
   "explain": "Mesh method: conductor grid on roof (Class I: 5×5m, Class IV: 20×20m). Cover large flat/gentle slope roof. Intercept side strike. Combine dengan rod untuk tall section."
  },
  {
   "type": "tf",
   "q": "SPD langsung rusak setelah sekali bekerja dan harus segera diganti.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. SPD berbasis MOV dirancang menahan banyak kali surja sesuai ratingnya (misalnya I_n 20 kA sekitar 20 kali). Ia menua secara bertahap; jendela indikator berubah warna saat sudah habis, dan saat itulah diganti — atau setelah sambaran petir besar yang mencurigakan.",
   "hint": "Apa fungsi jendela indikator pada badan SPD?"
  },
  {
   "type": "pg",
   "q": "Apa tambahan persyaratan proteksi petir untuk pabrik kimia atau minyak?",
   "opts": [
    "Sama rumah",
    "Tambah level bonding ekstra, Ex-rated, no-spark design untuk hazardous area, conductive floor",
    "Lebih minimal",
    "Optional"
   ],
   "a": 1,
   "explain": "Petrochemical: explosive atmosphere. LPS design NFPA 780/API 545: all metal bonded, storage tank grounding, foam roof bonding, flare stack protection. Ex-rated SPD. Strict inspection."
  },
  {
   "type": "pg",
   "q": "Bagaimana kejadian sambaran petir dicatat pada sebuah sistem proteksi?",
   "opts": [
    "Tidak penting",
    "Lightning counter di down conductor, log date + estimated current → maintenance trigger",
    "Tak ada",
    "Manual catat"
   ],
   "a": 1,
   "explain": "Counter (mechanical/electronic): counts strike + peak current classification. Trigger post-event inspection: visual LPS, SPD status, earth R measurement. Warranty / insurance documentation."
  },
  {
   "type": "pg",
   "q": "Benarkah pembumian sistem proteksi petir harus dipisah dari pembumian instalasi listrik?",
   "opts": [
    "Wajib separate",
    "Mitos. Single bonded ground system (IEC 62305 Annex E) — equipotential prevent side-flash",
    "Terpisah 100m",
    "Ground sendiri2"
   ],
   "a": 1,
   "explain": "Modern standard (IEC 62305): single bonded ground system + equipotential bonding of ALL grounds (LPS, electrical, telecom). Separate ground creates potential difference → damage. MYTH busted since 1970s."
  },
  {
   "type": "pg",
   "q": "Bagaimana penilaian risiko menurut IEC 62305-2 dilakukan?",
   "opts": [
    "Tidak relevan",
    "Quantitative: flash density × exposure × consequence → R tolerable, protection class determination",
    "Gambar",
    "Cuaca"
   ],
   "a": 1,
   "explain": "Risk analysis formula R = N × P × L. N=flash density (Ng per km²/yr), P=probability damage, L=loss factor (life/property/service/cultural). R > R_tolerable → protection needed. Class I-IV based on required efficiency."
  },
  {
   "type": "pg",
   "q": "Apa akibat sambaran petir yang mengenai saluran listrik?",
   "opts": [
    "Tidak ada",
    "Surge propagate several km, damage appliance jauh. Mitigasi utility SPD + customer-side SPD cascade",
    "Hanya di titik strike",
    "Cepat dissipate"
   ],
   "a": 1,
   "explain": "Traveling wave propagate pada transmission line. Utility transformer + distribution SPD mitigate. Customer side wajib tambahan SPD. Direct strike rare, induced strike common (several km range)."
  },
  {
   "type": "pg",
   "q": "Mengapa kabel serat optik lebih aman sebagai jalur sinyal saat badai petir?",
   "opts": [
    "Tidak membantu",
    "Dielectric → immune lightning induced EMI, jalur komunikasi tetap jalan",
    "Sama kabel Cu",
    "Lebih buruk"
   ],
   "a": 1,
   "explain": "FO: glass core, non-conductive. Lightning strike nearby → no induced voltage on fiber. Backbone komunikasi di critical facility (substation, data center, airport) preferred. Copper signal: surge damage."
  }
 ],
 "2.09": [
  {
   "type": "pg",
   "q": "Apa tujuan selektivitas dalam koordinasi proteksi?",
   "opts": [
    "Proteksi kabel",
    "Memastikan hanya MCB terdekat dengan fault yang trip, sisanya tetap ON",
    "Hemat energi",
    "Auto reset"
   ],
   "a": 1,
   "explain": "Selectivity/discrimination: proteksi terdekat fault clear dulu → upstream stay on → minimal disruption. Design dengan TCC grading (current + time)."
  },
  {
   "type": "calc",
   "calc": "B16 trip @ 5×16=80A, B32 trip @ 5×32=160A",
   "q": "MCB B16 di hilir dan MCB B32 di hulu. Terjadi gangguan 150 A di sisi hilir. Apakah keduanya bekerja selektif?",
   "opts": [
    "Ya — B16 trip lebih dulu (ambang magnetik 48–80 A), sedangkan B32 kemungkinan tidak trip (ambang 96–160 A)",
    "Tidak — B32 selalu trip lebih dulu",
    "Keduanya pasti trip bersamaan",
    "Tidak ada yang trip"
   ],
   "a": 0,
   "explain": "Ambang magnetik kurva B adalah 3–5 × In: B16 → 48–80 A, B32 → 96–160 A. Pada 150 A, B16 trip seketika, sedangkan B32 berada di tepi ambangnya (bergantung toleransi). Selektivitasnya marginal; untuk lebih aman, MCB hulu diganti kurva C/D atau memakai pengaman bertunda.",
   "hint": "Bandingkan 150 A dengan rentang ambang magnetik masing-masing MCB."
  },
  {
   "type": "pg",
   "q": "Pada kondisi arus seperti apa studi koordinasi proteksi dilakukan?",
   "opts": [
    "Steady state",
    "Fault short-circuit (Isc 3-fasa, L-G, L-L-G, L-L) tiap titik network",
    "Normal",
    "Semua"
   ],
   "a": 1,
   "explain": "Koordinasi study: plot TCC untuk Isc worst case (3-phase bolted fault close-in) dan minimum (L-G jauh, high-Z). Software: ETAP, DigSILENT, SKM. Output: setting recommendation + report."
  },
  {
   "type": "svg",
   "svg": "<svg viewBox='0 0 340 200' xmlns='http://www.w3.org/2000/svg'><line x1='30' y1='190' x2='310' y2='190' stroke='#1a1d2e' stroke-width='1'/><line x1='30' y1='20' x2='30' y2='190' stroke='#1a1d2e' stroke-width='1'/><text x='15' y='20' font-family='Georgia' font-size='10' fill='#1a1d2e'>t</text><text x='315' y='195' font-family='Georgia' font-size='10' fill='#1a1d2e'>I</text><path d='M 50 50 Q 80 80 110 130 L 140 170 L 180 170 L 180 90 L 230 90' stroke='#c9a96e' stroke-width='2' fill='none'/><text x='80' y='45' font-family='Georgia' font-size='10' fill='#c9a96e' font-weight='700'>Upstream</text><path d='M 50 110 Q 70 130 90 160 L 110 180 L 130 180 L 130 50 L 200 50' stroke='#1a1d2e' stroke-width='2' fill='none'/><text x='130' y='45' font-family='Georgia' font-size='10' fill='#1a1d2e' font-weight='700'>Downstream</text></svg>",
   "q": "Pada kurva TCC, kondisi seperti apa yang menandakan proteksi sudah selektif?",
   "opts": [
    "Kurva bersilangan",
    "Upstream curve berada di ATAS downstream curve (lebih lambat pada arus sama)",
    "Tidak ada kurva",
    "Bebas"
   ],
   "a": 1,
   "explain": "Selective: upstream TCC always ABOVE downstream (lebih lambat). Fault di downstream → downstream trip dulu, upstream tidak karena waktu trip-nya belum tercapai. Space minimum 100-200ms."
  },
  {
   "type": "case",
   "caseText": "Rumah 3-fasa 20kVA: MCCB utama 32A + MCB cabang 16A (sub-panel). Fault short di beban cabang, keduanya trip bersama.",
   "q": "MCCB 32 A di hulu dan MCB 16 A di hilir sama-sama trip saat terjadi gangguan 200 A. Apa masalahnya dan bagaimana memperbaikinya?",
   "opts": [
    "Normal",
    "Tidak selektif. Upgrade MCCB utama ke versi adjustable magnetic, set > 5×16 = 80A+, atau cascade Icu bila fault tinggi",
    "OK",
    "Ganti semua"
   ],
   "a": 1,
   "explain": "MCCB 32A fixed magnetic 5× = 160A trip threshold. MCB 16A magnetic B = 80A. Fault 200A trip both. Fix: adjustable MCCB set magnetic 10×16 = 160A, atau time-delay ST 100ms."
  },
  {
   "type": "pg",
   "q": "Mengapa proteksi differential (kode 87) bersifat selektif dengan sendirinya?",
   "opts": [
    "Tidak ada",
    "Inherent selective: zone protected secara fisik, hanya fault dalam zone trip relay",
    "Manual",
    "Slow"
   ],
   "a": 1,
   "explain": "Differential (87T trafo, 87B busbar): compare arus masuk vs keluar zone. Unit protection, bukan graded. Sensitif + cepat (ms) + selective inherent."
  },
  {
   "type": "pg",
   "q": "Apa risiko selektivitas bila MCB kurva D dipasang bersama MCCB berating kecil?",
   "opts": [
    "Selalu bagus",
    "Bisa problem: D curve threshold tinggi, MCCB utama bisa trip dulu saat inrush motor",
    "Sama saja",
    "Tidak relevan"
   ],
   "a": 1,
   "explain": "Curve D tolerate inrush (good untuk motor), tapi threshold tinggi bisa overlap dengan MCCB upstream. Study careful: pick MCCB upstream cukup besar, atau LDS setting delay."
  },
  {
   "type": "tf",
   "q": "Sekering lebih mudah dikoordinasikan secara selektif daripada MCB karena karakteristik I²t-nya lebih tajam.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Kurva sekering sangat terdefinisi dengan I²t rendah; dua sekering seri berasio rating 1,6:1 umumnya sudah selektif. MCB memiliki pita toleransi yang lebar sehingga koordinasinya lebih sulit; industri sering memadukan keduanya.",
   "hint": "Mengapa pita toleransi yang lebar menyulitkan koordinasi?"
  },
  {
   "type": "pg",
   "q": "Pada berapa kelipatan FLA setelan magnetik MCB untuk motor sebaiknya diatur?",
   "opts": [
    "Sama FLA",
    "10-13× FLA (diatas inrush peak ~7×) agar tidak nuisance trip",
    "1× FLA",
    "100× FLA"
   ],
   "a": 1,
   "explain": "DOL inrush 6-7× FLA untuk 100-500ms. MCB magnetic setting > peak (10-13× FLA) prevent nuisance. Curve D MCB paling cocok. Thermal setting 1.15-1.25× FLA untuk overload."
  },
  {
   "type": "pg",
   "q": "Apa perbedaan setelan relay gangguan tanah (51N) dengan relay fasa (51P)?",
   "opts": [
    "Sama",
    "51N lebih sensitif (10-30% In) dan time coordination terpisah dari phase",
    "Phase lebih sensitif",
    "Tidak ada"
   ],
   "a": 1,
   "explain": "51N (earth fault overcurrent) setting 10-40% nominal typically. More sensitive karena earth fault arus kecil kompared phase fault. Curve terpisah (bisa inverse different)."
  },
  {
   "type": "pg",
   "q": "Apa yang harus terjadi bila sebuah breaker gagal trip saat terjadi gangguan?",
   "opts": [
    "Acceptable",
    "Backup protection upstream harus clear (backup zone + delay). Ini alasan koordinasi hulu-hilir WAJIB",
    "Ignore",
    "Tidak possible"
   ],
   "a": 1,
   "explain": "Reliability: primary fails → backup upstream clear (with delay). Breaker failure scheme (50BF): upstream relay detect fault persist setelah expected time → trip upstream. Industrial + utility practice."
  },
  {
   "type": "tf",
   "q": "Koordinasi proteksi dapat dilakukan secara manual dengan memplot kurva waktu-arus dari lembar data pabrikan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Untuk jaringan sederhana, kurva TCC dari lembar data cukup diplot pada kertas log-log. Jaringan yang rumit (puluhan pemutus) lebih praktis memakai perangkat lunak. Apa pun caranya, studinya harus terdokumentasi dan diperbarui saat ada perubahan.",
   "hint": "Kapan perangkat lunak menjadi keharusan, bukan pilihan?"
  },
  {
   "type": "pg",
   "q": "Apa yang bisa diatur pada MCCB dengan fitur LSIG?",
   "opts": [
    "Fitur kecil",
    "Full adjustable: L (overload), S (short-time delay), I (instantaneous), G (ground) — memungkinkan fine-tune koordinasi",
    "Tidak ada",
    "Fix"
   ],
   "a": 1,
   "explain": "Electronic trip unit LSIG: setting continuously dialable. Bagus untuk selektivitas kompleks. Micrologic (Schneider), Trip Uni-T (ABB), Sentron (Siemens). Setup per study rekomendasi."
  }
 ],
 "2.10": [
  {
   "type": "pg",
   "q": "Bagaimana prinsip kerja motor induksi 3 fasa dengan rotor sangkar?",
   "opts": [
    "DC field",
    "Rotating magnetic field (stator) induce current di rotor → torque (Lenz + Lorentz)",
    "Hanya magnet permanen",
    "Elektronik"
   ],
   "a": 1,
   "explain": "3-fasa stator coil 120° apart → RMF. Rotor (squirrel cage) induced current + flux → torque. Rotor slightly slower than RMF (slip). Simple, robust, dominan industri."
  },
  {
   "type": "pg",
   "q": "Berapa slip motor induksi 3 fasa pada beban penuh?",
   "opts": [
    "0%",
    "2-5% typical",
    "20%",
    "50%"
   ],
   "a": 1,
   "explain": "Slip = (Ns - Nr)/Ns. Full-load: 2-5%. No-load: <1%. Saat start: 100% (lockrotor). Formula: n_r = n_s × (1-s). Contoh: 50Hz, 4-pole Ns=1500, full-load Nr~1450."
  },
  {
   "type": "pg",
   "q": "Berapa kecepatan sinkron motor 3 fasa 4 kutub pada frekuensi 50 Hz?",
   "opts": [
    "750 rpm",
    "1500 rpm",
    "3000 rpm",
    "3600 rpm"
   ],
   "a": 1,
   "explain": "Ns = 120×f/P = 120×50/4 = 1500 rpm. 2-pole = 3000 rpm. 6-pole = 1000 rpm. Pilih pole sesuai target kecepatan beban."
  },
  {
   "type": "pg",
   "q": "Apa arti kode IP55 pada nameplate motor?",
   "opts": [
    "Klasifikasi isolasi",
    "Ingress Protection: 5=dust protected, 5=water jet resistant",
    "Kapasitas",
    "Warna"
   ],
   "a": 1,
   "explain": "IP55: debu tidak harm operation (dust-protected) + semprotan air dari segala arah (water jet low pressure). IP65 dust-tight. IP54 debu limit ingress + splash."
  },
  {
   "type": "pg",
   "q": "Apa arti kode duty 'S1' pada nameplate motor?",
   "opts": [
    "Intermittent",
    "Continuous duty (steady load duration sufficient for thermal equilibrium)",
    "Short time",
    "Pulse"
   ],
   "a": 1,
   "explain": "IEC 60034-1 duty cycle: S1 continuous, S2 short-time (specified), S3 intermittent periodic, S6 cont with intermittent load. Select motor sesuai aplikasi."
  },
  {
   "type": "calc",
   "calc": "I = P/(√3×V×PF×η)",
   "q": "Motor 7,5 kW 400 V 3 fasa dengan faktor daya 0,85 dan efisiensi 0,88. Berapa arus beban penuhnya?",
   "opts": [
    "10 A",
    "14.5 A",
    "20 A",
    "25 A"
   ],
   "a": 1,
   "explain": "I = 7500/(1.732×400×0.85×0.88) = 7500/517 = 14.5 A. Nameplate FLA approximately match. MCB setting 1.25× FLA = 18A → next size 20A."
  },
  {
   "type": "pg",
   "q": "Mengapa motor 1 fasa memerlukan mekanisme starter?",
   "opts": [
    "Lebih hemat",
    "Single phase tidak hasilkan rotating field sendiri — butuh start winding + capacitor untuk produce phase shift",
    "Safety",
    "Estetika"
   ],
   "a": 1,
   "explain": "1-fasa stator = pulsating field (not rotating). Start winding + capacitor (run & start cap) create 90° phase shift → quasi-RMF → torque start. Capacitor Start (CS), Capacitor Run (CR), CSCR most common."
  },
  {
   "type": "pg",
   "q": "Apa yang terjadi bila motor 400 V 50 Hz disuplai dari jaringan 60 Hz?",
   "opts": [
    "OK",
    "Frequency salah: flux naik (V/f rasio salah) → saturate core, overcurrent, overheat",
    "Lebih cepat",
    "Tidak bisa pakai"
   ],
   "a": 1,
   "explain": "Motor 50Hz @60Hz: lebih cepat 20% (Ns naik 20%). V/f harus tetap (400/50 = 8): butuh V naik ke 480V. Bila tidak, torque turun + overflux. Kompatibilitas wajib check."
  },
  {
   "type": "pg",
   "q": "Berapa batas suhu belitan untuk motor dengan kelas isolasi F?",
   "opts": [
    "80°C",
    "105°C",
    "155°C (max winding temp)",
    "180°C"
   ],
   "a": 2,
   "explain": "Class A=105, B=130, F=155, H=180. Class F most common industrial. Operational rise: ambient (40°C) + rise (100°C) + hot spot (15°C) = 155°C. Over = life halve per 10°C (Arrhenius)."
  },
  {
   "type": "tf",
   "q": "Motor TEFC cocok untuk lingkungan berdebu atau luar ruangan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. TEFC (Totally Enclosed Fan-Cooled) berumah tertutup dengan kipas luar yang meniup sirip pendingin, sehingga debu dan percikan air tidak masuk ke belitan. Motor ODP (open drip-proof) hanya untuk ruangan bersih. TEFC dengan IP55 adalah standar industri.",
   "hint": "Apa arti 'totally enclosed' bagi belitan motor?"
  },
  {
   "type": "case",
   "caseText": "Motor 11kW 3-fasa running 45°C frame temp (ambient 30°C). Nameplate rise 80K class B.",
   "q": "Pengukuran sebuah motor menunjukkan kenaikan suhu rangka 15 K, sedangkan isolasinya kelas B dengan batas 80 K. Bagaimana evaluasi termalnya?",
   "opts": [
    "Overheat",
    "OK. Frame rise 15K << class B 80K. Operating well within thermal limit",
    "Critical",
    "Error"
   ],
   "a": 1,
   "explain": "Temperature rise = 45-30 = 15K. Class B allow 80K (130°C - 50°C). Motor cool. Indicates: (1) well sized, (2) cooling effective, (3) load moderate. Life excellent."
  },
  {
   "type": "pg",
   "q": "Apa karakteristik motor NEMA Design B?",
   "opts": [
    "High start torque + high slip",
    "Normal starting torque (150% FLT) + low slip (3-5%), standar industrial 80% aplikasi",
    "Low torque",
    "Very high slip"
   ],
   "a": 1,
   "explain": "Design B: general purpose. Start torque 150% full-load torque, LRC 6× FLA, slip 3-5%. Cocok pumps, fans, conveyors. Design A/C/D untuk aplikasi khusus (high starting torque D)."
  },
  {
   "type": "pg",
   "q": "Jenis bearing apa yang umum dipakai pada motor listrik?",
   "opts": [
    "Bushing",
    "Ball bearing (deep groove) atau roller bearing, sealed / open lubricated",
    "Magnetic",
    "Tidak ada"
   ],
   "a": 1,
   "explain": "Ball bearing sealed (ZZ/2RS) untuk motor kecil/menengah. Roller bearing untuk high load (gearmotor, large). Lubrication: grease life 5-10k hours, regrease interval. Vibration analysis monitor."
  },
  {
   "type": "pg",
   "q": "Bagaimana perbandingan efisiensi motor kelas IE1, IE2, dan IE3?",
   "opts": [
    "Sama",
    "IE3 > IE2 > IE1. IE3 88-95% untuk 7.5-75 kW, mandatory EU baru (2011+)",
    "IE1 terbaik",
    "Tidak penting"
   ],
   "a": 1,
   "explain": "IEC 60034-30: IE1 standar lama, IE2 high, IE3 premium, IE4 super-premium. IE3 save energy 2-5% vs IE2. ROI: payback 2-5 years pada motor dengan running time tinggi."
  },
  {
   "type": "pg",
   "q": "Apa yang terjadi pada motor 3 fasa bila salah satu fasa suplainya putus (single-phasing)?",
   "opts": [
    "Tidak apa",
    "Motor continue running tapi overheat (2 fasa saja), tidak bisa restart. Proteksi: single phase preventer / overload",
    "OK",
    "Lebih cepat"
   ],
   "a": 1,
   "explain": "Single-phasing during run: motor continue (2-phase momentum), current rebalance unbalanced + overheat. Bila stopped: tidak bisa start (no rotating field). Proteksi: thermal overload + phase loss detector."
  },
  {
   "type": "pg",
   "q": "Apa manfaat memasang VFD pada motor induksi?",
   "opts": [
    "Fix speed",
    "Variable speed + soft start + regenerative braking. V/f rasio tetap (scalar) atau vector control",
    "Only DC",
    "Tidak cocok"
   ],
   "a": 1,
   "explain": "VFD convert fixed-f to variable-f AC. Motor speed = 120f/P × (1-s). Reduce inrush (5× → 1.5×), regenerative energy saving (pump variable load 50%+ energy save)."
  },
  {
   "type": "tf",
   "q": "Motor yang dijalankan VFD memerlukan isolasi belitan yang lebih kuat daripada motor standar karena pulsa tegangan VFD sangat curam.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Keluaran PWM VFD memiliki laju perubahan tegangan (dV/dt) yang tinggi dan menekan isolasi belitan. Motor inverter-duty memakai isolasi kelas F ke atas yang diperkuat. Motor standar yang dijalankan VFD tanpa filter bisa rusak lebih cepat.",
   "hint": "Apa yang berbeda dari gelombang tegangan VFD dibanding sinus jaringan?"
  },
  {
   "type": "pg",
   "q": "Berapa besar arus tanpa beban sebuah motor 3 fasa dibandingkan arus beban penuhnya?",
   "opts": [
    "Zero",
    "20-40% FLA (magnetizing current untuk flux)",
    "100% FLA",
    "1× FLA"
   ],
   "a": 1,
   "explain": "No-load current: magnetizing stator core. Typical 20-40% FLA. Sangat tinggi (>50%) = kerusakan iron (shorted laminations). Very low (<15%) = winding turn short. Test diagnostic."
  },
  {
   "type": "case",
   "caseText": "Motor 30kW 3-fasa baru dipasang, vibrasi tinggi saat running. Amp: R=55, S=54, T=56 (balanced). Current nominal 57A.",
   "q": "Sebuah motor bergetar berlebihan padahal tegangan dan arus ketiga fasanya normal. Apa yang perlu diselidiki?",
   "opts": [
    "Listrik OK. Vibrasi mekanis: misalignment, imbalance rotor, looseness foundation",
    "Kabel salah",
    "Supply bad",
    "Overload"
   ],
   "a": 0,
   "explain": "Current balanced + di rating → listrik sehat. Vibrasi = mekanis: (1) alignment dengan beban (laser alignment), (2) balancing dynamic rotor, (3) foundation bolt torque, (4) coupling integrity. Vibrasi analysis ISO 10816 classify severity."
  }
 ],
 "2.11": [
  {
   "type": "pg",
   "q": "Bagaimana cara kerja starter DOL (Direct On Line)?",
   "opts": [
    "Soft start",
    "Full voltage applied langsung → inrush 5-7× FLA",
    "Voltage bertahap",
    "Frequency ramp"
   ],
   "a": 1,
   "explain": "DOL: contactor close → full V langsung. Inrush 5-7× FLA durasi 0.5-3 detik. Simpel + murah. Cocok motor <5.5kW atau start jarang. Batasan PLN starting current regulation."
  },
  {
   "type": "calc",
   "calc": "Inrush ≈ 6× FLA",
   "q": "Motor 11 kW dengan arus beban penuh 22 A distart secara DOL. Berapa besar arus asutnya?",
   "opts": [
    "22 A",
    "66 A",
    "132 A",
    "220 A"
   ],
   "a": 2,
   "explain": "DOL inrush 5-7× FLA = 110-154 A. MCCB rating & supply harus tolerate. PLN limit typically 5× rated untuk reduce voltage dip di area. Motor besar butuh soft start."
  },
  {
   "type": "pg",
   "q": "Apa perbedaan soft starter berbasis thyristor dengan VFD?",
   "opts": [
    "Sama",
    "Soft starter: control voltage ramp saat start saja (fixed freq), setelah nominal by-pass. VFD: continuous freq control",
    "VFD slow",
    "Soft starter lebih canggih"
   ],
   "a": 1,
   "explain": "Soft starter: SCR phase-fire angle control voltage rise. Inrush 3-4× FLA. After ramp (5-30s), bypass contactor shorts SCR untuk eliminate loss. Cheaper dari VFD. Fixed speed after start."
  },
  {
   "type": "svg",
   "svg": "<svg viewBox='0 0 360 200' xmlns='http://www.w3.org/2000/svg'><line x1='30' y1='160' x2='340' y2='160' stroke='#1a1d2e' stroke-width='1'/><line x1='30' y1='30' x2='30' y2='160' stroke='#1a1d2e' stroke-width='1'/><text x='15' y='30' font-family='Georgia' font-size='10' fill='#1a1d2e'>I</text><text x='345' y='165' font-family='Georgia' font-size='10' fill='#1a1d2e'>t</text><path d='M 40 50 L 60 50 L 60 90 L 120 90 L 120 130 L 340 130' stroke='#c9a96e' stroke-width='2' fill='none'/><text x='80' y='45' font-family='Georgia' font-size='10' fill='#c9a96e' font-weight='700'>DOL (6× FLA)</text><path d='M 40 80 L 60 80 L 60 110 L 120 110 L 120 130 L 340 130' stroke='#1a1d2e' stroke-width='2' fill='none' stroke-dasharray='4,2'/><text x='80' y='105' font-family='Georgia' font-size='10' fill='#1a1d2e' font-weight='700'>Y-Δ (2× FLA)</text><path d='M 40 125 L 120 135 L 340 130' stroke='#2d7d46' stroke-width='2' fill='none'/><text x='180' y='155' font-family='Georgia' font-size='10' fill='#2d7d46' font-weight='700'>VFD (1-1.5× FLA)</text></svg>",
   "q": "Dari grafik arus asut pada gambar, metode starter mana yang paling besar menurunkan arus asut?",
   "opts": [
    "DOL",
    "Y-Δ",
    "VFD",
    "Sama semua"
   ],
   "a": 2,
   "explain": "Ranking inrush: VFD (1-1.5×) < Y-Δ (2×) < Soft starter (3-4×) < DOL (6×). VFD paling gentle ke motor + grid. Trade-off: biaya VFD > DOL. Sizing grid/supply pakai worst case inrush."
  },
  {
   "type": "pg",
   "q": "Bagaimana cara kerja auto-transformer starter?",
   "opts": [
    "Tidak pakai",
    "Tap 50/65/80% V selama start → reduce inrush rasio kuadrat. Switching tap ke full",
    "DC",
    "Modern"
   ],
   "a": 1,
   "explain": "Auto-trafo: tap V_reduced × motor. Inrush & torque drop (V/V_nom)². Tap 65%: I = 42% DOL, T = 42%. Transition: open/closed. Bulky, jarang di industri modern (soft starter/VFD lebih kecil)."
  },
  {
   "type": "pg",
   "q": "Bagaimana cara membalik arah putaran motor 3 fasa?",
   "opts": [
    "Software",
    "Tukar 2 dari 3 kabel fasa → arah putar reverse",
    "Tegangan lebih",
    "DC"
   ],
   "a": 1,
   "explain": "Swap any 2 of 3 phases (mis. R↔T, atau S↔T) → phase sequence reverse → RMF reverse → rotation reverse. Reversing starter: 2 contactor Forward & Reverse (mechanical/electrical interlocked)."
  },
  {
   "type": "tf",
   "q": "Membalik arah putaran motor besar secara mendadak (plugging) aman dilakukan tanpa jeda waktu.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Membalik polaritas saat motor masih berputar menarik arus 8–10 kali arus nominal dan menimbulkan sentakan mekanis serta panas belitan. Diperlukan penunda waktu atau detektor kecepatan nol sebelum arah dibalik; sistem modern memakai pengereman regeneratif lewat VFD.",
   "hint": "Berapa arus yang ditarik motor saat medannya berputar berlawanan dengan rotornya?"
  },
  {
   "type": "pg",
   "q": "Apa kelebihan starter DOL dibandingkan metode lain?",
   "opts": [
    "Selalu kurang",
    "Simpel (1 contactor), murah, full torque saat start — cocok motor kecil atau high-starting-torque load",
    "Mahal",
    "Complex"
   ],
   "a": 1,
   "explain": "DOL advantage: lowest cost, simpel, full starting torque (load berat bisa start). Disadvantage: high inrush grid stress, mechanical shock belt/coupling, limited starts/hour. <5.5 kW typical."
  },
  {
   "type": "pg",
   "q": "Apa keterbatasan utama metode starter bintang-segitiga?",
   "opts": [
    "Sempurna",
    "Torque start reduce 3× = tidak bisa start load yang butuh torque tinggi (conveyor berbeban)",
    "Semua baik",
    "Current tinggi"
   ],
   "a": 1,
   "explain": "Y-Δ: start torque 33% FLT. Mechanical load beban (full conveyor, compressor loaded): motor stall di Y, tidak bisa accelerate ke delta. Solve: unloaded start, atau pakai soft starter/VFD."
  },
  {
   "type": "case",
   "caseText": "Pabrik packaging ingin replace 2 motor DOL 15kW (jarang trip) dengan soft starter atau VFD. Aplikasi: conveyor dengan beban varying.",
   "q": "Sebuah konveyor berbeban berubah-ubah masih memakai starter DOL. Metode starter apa yang sebaiknya dipakai dan mengapa?",
   "opts": [
    "Soft starter",
    "VFD — karena beban varying, VFD saving energy (slow conveyor saat sedikit produk)",
    "DOL saja",
    "Tidak ganti"
   ],
   "a": 1,
   "explain": "Varying load = VFD payback cepat. Saving energy 20-40% vs DOL on varying load (affinity laws fan/pump). Soft starter only reduce inrush, speed tetap. Conveyor variable speed = VFD winner. ROI 2-3 tahun."
  },
  {
   "type": "pg",
   "q": "Komponen apa yang mengatur perpindahan dari bintang ke segitiga pada rangkaian kontrol klasik?",
   "opts": [
    "1 timer",
    "1 Timer ON-delay (Y-Δ transition time), 3 kontaktor (Main, Star, Delta) + interlocks",
    "Tidak ada timer",
    "Manual"
   ],
   "a": 1,
   "explain": "Classic Y-Δ: K1 Main (always on), K2 Star, K3 Delta. Timer T1: start → K1+K2 ON. Elapsed (5-10s) → K2 OFF → T1 reset → K3 ON. Interlock mechanical K2-K3 (never both)."
  },
  {
   "type": "pg",
   "q": "Masalah arus bearing apa yang timbul pada motor yang dikendalikan VFD?",
   "opts": [
    "Tidak ada",
    "VFD PWM generate common-mode voltage → induksi shaft current → bearing pitting (fluting)",
    "Sama DOL",
    "Murah diperbaiki"
   ],
   "a": 1,
   "explain": "VFD-induced bearing current: common-mode voltage → capacitive coupling shaft-ground → current discharge via bearing. Fluting/spark erosion. Mitigation: insulated bearing (NDE side), shaft grounding brush, du/dt filter."
  },
  {
   "type": "tf",
   "q": "Motor yang dijalankan VFD harus dibumikan dengan kabel berpelindung EMC dan jalur pembumian yang pendek.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pulsa PWM VFD berfrekuensi tinggi memancarkan gangguan elektromagnetik. Kabel motor berpelindung yang dibonding 360° di kedua ujung dan jalur pembumian pendek mengurangi interferensi dan arus bantalan, serta memenuhi persyaratan EMC.",
   "hint": "Mengapa pelindung kabel harus disambung di kedua ujung, bukan satu saja?"
  },
  {
   "type": "pg",
   "q": "Pengujian apa saja yang dilakukan pada sebuah starter sebelum komisioning?",
   "opts": [
    "Langsung run",
    "Contactor coil test, interlock test, overload test, current test saat start (verify ramp)",
    "Asumsi OK",
    "Tanpa test"
   ],
   "a": 1,
   "explain": "Commissioning steps: (1) continuity cables, (2) control wiring simulate, (3) interlock mekanis verify, (4) overload setting match FLA, (5) first start observe current profile + vibrasi."
  }
 ],
 "2.12": [
  {
   "type": "pg",
   "q": "Sebuah motor 3 fasa tidak mau berputar dan hanya mengeluarkan dengung. Apa penyebab yang paling mungkin?",
   "opts": [
    "Tegangan terlalu tinggi",
    "Single phasing (1 fasa putus) — motor dapat field pulsating, no torque",
    "Over-load",
    "Motor rusak"
   ],
   "a": 1,
   "explain": "Humming without rotation: 2-phase run, RMF incomplete. Measure V_L1-L2, L2-L3, L3-L1 → find missing. Causes: blown fuse 1-fasa, loose kabel, failed contactor pole."
  },
  {
   "type": "pg",
   "q": "Apa langkah pertama yang dilakukan saat mendiagnosis motor yang tidak jalan?",
   "opts": [
    "Bongkar motor",
    "Check power supply di terminal motor dulu — 3-fasa balanced?",
    "Ganti motor",
    "Call service"
   ],
   "a": 1,
   "explain": "Troubleshoot urutan: (1) supply voltage OK balanced? (2) control circuit (MCB, contactor, thermal relay tripped?), (3) wiring integrity, (4) motor test (megger, winding R). Start from simple."
  },
  {
   "type": "pg",
   "q": "Berapa nilai resistansi isolasi belitan motor terhadap bodi yang masih bisa diterima?",
   "opts": [
    "< 1 MΩ",
    "≥ 1 MΩ minimum (IEEE 43 rule: 1 MΩ per kV rating + 1)",
    "Apa saja",
    "Tidak perlu"
   ],
   "a": 1,
   "explain": "Rule of thumb: R_min = (V_rated_kV + 1) MΩ. Motor 400V: >1.5 MΩ. Industrial: practice minimum 10 MΩ cold, >100 MΩ desirable. Polarization Index >2."
  },
  {
   "type": "pg",
   "q": "Bagaimana seharusnya perbandingan resistansi belitan antar fasa sebuah motor?",
   "opts": [
    "Bebas",
    "Balanced (deviasi < 5%). Imbalance = shorted turns/bad joint",
    "Berbeda",
    "Tidak penting"
   ],
   "a": 1,
   "explain": "Test dengan micro-ohmmeter. Motor 3-fasa: R_L1-L2 ≈ R_L2-L3 ≈ R_L3-L1. Deviasi >5% = turn-to-turn short, bad brazing, atau broken rotor bar (IM). Investigate segera."
  },
  {
   "type": "case",
   "caseText": "Motor 22kW running normal tapi vibrasi tinggi + noise grinding bearing. Thermal OK.",
   "q": "Sebuah motor mengeluarkan suara kasar menggerus disertai getaran yang meningkat. Apa diagnosis dan tindakannya?",
   "opts": [
    "Electrical",
    "Bearing failure imminent — plan shutdown + replace bearing, jangan tunggu catastrophic",
    "Restart",
    "OK"
   ],
   "a": 1,
   "explain": "Grinding noise + vibrasi = bearing fail. Progression: (1) mild squeak, (2) grinding, (3) seizure/fire. Shut down segera, plan replace bearing. Vibration analysis quantify stage (ISO 10816)."
  },
  {
   "type": "pg",
   "q": "Apa arti kenaikan arus tanpa beban sebuah motor dibanding nilai awalnya?",
   "opts": [
    "Normal",
    "Indicates: shorted laminations, rewind issue, voltage tidak balance, atau supply fasa issue",
    "Lebih efisien",
    "Tidak relevan"
   ],
   "a": 1,
   "explain": "No-load I baseline = magnetizing current. Naik = flux requirement naik → iron loss, stator short, over-voltage. Compare per fasa. Investigation tool: surge test, polarization index."
  },
  {
   "type": "pg",
   "q": "Dengan alat apa arus asut (locked rotor current) sebuah motor diukur?",
   "opts": [
    "DMM",
    "Clamp meter + peak hold + oscilloscope atau power quality analyzer recording",
    "Tidak bisa",
    "Hitung saja"
   ],
   "a": 1,
   "explain": "Clamp meter with inrush function capture peak 100ms. Oscilloscope + current probe: waveform capture. PQ analyzer: full transient record. Verify vs expected (6× FLA typical)."
  },
  {
   "type": "tf",
   "q": "Tahanan belitan motor hasil rewind boleh berbeda jauh dari nilai aslinya tanpa perlu dikhawatirkan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Tahanan belitan hasil rewind harus mendekati nilai asli (dalam sekitar ±5%). Perbedaan besar menandakan jumlah lilitan atau ukuran kawat yang salah, sehingga torsi, arus, dan efisiensinya tidak sesuai. Motor seperti itu ditolak dan di-rewind ulang.",
   "hint": "Apa yang berubah jika bengkel memakai kawat lebih tipis dari aslinya?"
  },
  {
   "type": "pg",
   "q": "Bagaimana cara mendeteksi batang rotor motor induksi yang patah?",
   "opts": [
    "Suara",
    "Motor Current Signature Analysis (MCSA): sideband frekuensi ±2sf di fundamental (f±2sf)",
    "Vibration",
    "Temperature"
   ],
   "a": 1,
   "explain": "MCSA: FFT current spectrum. Broken rotor bar induce ripple di slip freq → sideband 2sf around f_line. Sensitif, bisa detect dari terminal tanpa disassembly. Specialized tool."
  },
  {
   "type": "pg",
   "q": "Apa saja penyebab motor menjadi terlalu panas padahal bebannya normal?",
   "opts": [
    "Sensor error",
    "Causes: over-load actual, voltage drop, phase unbalance, ventilation blocked, bearing drag",
    "Normal",
    "Tidak perlu investigasi"
   ],
   "a": 1,
   "explain": "Systematic check: (1) current actual vs FLA, (2) supply V balanced, (3) ambient T + airflow, (4) bearing free spin, (5) insulation aged. Multiple possible, diagnose stepwise."
  },
  {
   "type": "pg",
   "q": "Bagaimana umur pakai motor yang sudah digulung ulang dibandingkan kondisi aslinya?",
   "opts": [
    "Sama original",
    "Shortened (60-80% original kalau rewind bagus, < 50% kalau rewind murah)",
    "Lebih lama",
    "Double"
   ],
   "a": 1,
   "explain": "Core damage saat winding burn tidak fully reversible. Rewind high-quality (new inslot, VPI, proper cure): 70-80%. Cheap rewind: 40-60%. Investment VFD inverter-rated wire untuk life reduce degradation."
  },
  {
   "type": "pg",
   "q": "Sebuah motor tidak mampu mencapai putaran penuh dan tertahan di sekitar 80%. Apa penyebabnya?",
   "opts": [
    "Normal",
    "Over-loaded (slip naik), rotor bar broken, voltage drop supply, V/f VFD setting salah",
    "Sempurna",
    "Restart saja"
   ],
   "a": 1,
   "explain": "Slip > rated (s > 5% biasa): (1) load excess torque, (2) rotor bar broken (motor cant produce full torque), (3) V drop → T drop (T ∝ V²), (4) VFD V/f miscal. Current above FLA = overload sign."
  },
  {
   "type": "svg",
   "svg": "<svg viewBox='0 0 340 180' xmlns='http://www.w3.org/2000/svg'><circle cx='170' cy='90' r='60' fill='none' stroke='#1a1d2e' stroke-width='2'/><circle cx='170' cy='90' r='30' fill='none' stroke='#c9a96e' stroke-width='2'/><text x='170' y='95' text-anchor='middle' font-family='Georgia' font-size='12' fill='#1a1d2e'>M</text><line x1='50' y1='90' x2='110' y2='90' stroke='#c9a96e' stroke-width='2'/><line x1='230' y1='90' x2='290' y2='90' stroke='#c9a96e' stroke-width='2'/><line x1='170' y1='30' x2='170' y2='60' stroke='#1a1d2e' stroke-width='2'/><text x='15' y='95' font-family='Georgia' font-size='11' fill='#c9a96e' font-weight='700'>U (R)</text><text x='295' y='95' font-family='Georgia' font-size='11' fill='#c9a96e' font-weight='700'>V (S)</text><text x='180' y='25' font-family='Georgia' font-size='11' fill='#1a1d2e' font-weight='700'>W (T)</text></svg>",
   "q": "Pengukuran resistansi belitan sebuah motor 3 fasa menghasilkan U-V 1,5 Ω, V-W 1,6 Ω, dan U-W 4,2 Ω. Apa diagnosisnya?",
   "opts": [
    "Normal",
    "Winding W open-circuit / broken: U-W dan V-W tidak seharusnya berbeda jauh",
    "Kalibrasi",
    "OK"
   ],
   "a": 1,
   "explain": "Balanced 3-fasa: semua pairs harus similar. U-W terlalu tinggi suggests W open. Atau konektor bad. Investigate: continuity per terminal. Megger individual winding."
  },
  {
   "type": "pg",
   "q": "Apa gejala yang muncul bila kapasitor run pada motor 1 fasa rusak?",
   "opts": [
    "Motor mati",
    "Motor start tetap ok (start cap), tapi noise + low torque + overheat saat run (no phase-shift steady)",
    "Tidak terpengaruh",
    "Faster"
   ],
   "a": 1,
   "explain": "Run capacitor provide phase shift during running. Rusak: motor jalan but inefficient, overheating, vibration, reduced torque. Diagnosis: check capacitance value with DMM cap mode, bulging casing visual."
  },
  {
   "type": "case",
   "caseText": "Pompa motor 5kW trip sering dengan thermal overload. Hasil ukur: arus 12A vs FLA 10A. Vibrasi normal. Megger 5 MΩ.",
   "q": "Arus sebuah motor pompa terukur 20% di atas beban penuh, padahal hasil uji kelistrikannya baik. Apa akar masalah yang paling mungkin?",
   "opts": [
    "Motor OK",
    "Mechanical overload: pompa impeller scale/clog, atau cavitation → motor overcurrent. Mechanical check pompa",
    "Listrik",
    "Setting salah"
   ],
   "a": 1,
   "explain": "Current 20% above FLA = overload real. Electrical OK (megger good). Mechanical load tinggi: (1) impeller scale build-up, (2) clogged suction, (3) worn bearing pump, (4) cavitation. Inspect pompa, clean, check clearance."
  },
  {
   "type": "pg",
   "q": "Apa yang harus dilakukan lebih dulu bila belitan sebuah motor terbakar?",
   "opts": [
    "Auto replace",
    "Investigate root cause SEBELUM ganti/rewind: overload continuous? ventilation? single-phasing? insulation aged?",
    "Buang",
    "Service"
   ],
   "a": 1,
   "explain": "Root cause analysis: replace tanpa fix cause = fail lagi. Check: FLA trend, supply quality, cooling, environment. Bila ventilasi blocked: unblock. Bila chronic overload: upsize motor/VFD."
  },
  {
   "type": "tf",
   "q": "Motor yang dijalankan VFD lebih rentan mengalami kerusakan bantalan (fluting) daripada motor yang dijalankan langsung.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Tegangan mode bersama dari VFD menimbulkan arus poros yang melompat melalui bantalan dan mengikis alurnya. Pencegahannya: bantalan berisolasi di sisi non-drive dan sikat pembumian poros, terutama untuk motor di atas sekitar 11 kW.",
   "hint": "Melalui apa arus poros mengalir ke tanah?"
  }
 ],
 "2.13": [
  {
   "type": "pg",
   "q": "Mengapa penyaluran daya jarak jauh memakai tegangan tinggi 150 kV atau 500 kV?",
   "opts": [
    "Estetika",
    "Reduce loss I²R jarak jauh: P = V×I × cosφ, V tinggi → I rendah → loss kecil",
    "Murah",
    "Simpel"
   ],
   "a": 1,
   "explain": "Power transfer P = V × I cos φ. Saat V naik 10×, I untuk P sama turun 10× → loss turun 100× (I²R). Ekonomi: kabel kecil + loss rendah, tetapi trafo + insulation biaya tinggi. Break-even distance >50km."
  },
  {
   "type": "pg",
   "q": "Apa fungsi Gardu Induk 150/20 kV?",
   "opts": [
    "Pembangkit",
    "Step-down transmisi ke distribusi + switching + proteksi",
    "Load",
    "Transmission only"
   ],
   "a": 1,
   "explain": "GI: trafo 150kV/20kV 60-150 MVA, switchgear GIS/AIS, proteksi numerical relay, metering tariff. Bay inspeksi + interlock. Node kunci jaringan PLN."
  },
  {
   "type": "pg",
   "q": "Berapa panjang penyulang distribusi 20 kV yang lazim di perkotaan dan pedesaan?",
   "opts": [
    "100 m",
    "Urban: 2-10 km feeder. Rural: bisa 30-50 km",
    "1000 km",
    "Tidak terbatas"
   ],
   "a": 1,
   "explain": "Feeder 20 kV urban dense network pendek. Rural/remote feeder panjang (>30km) → voltage drop masalah → VR (voltage regulator), OLTC, atau GI di ujung feeder."
  },
  {
   "type": "calc",
   "calc": "I = S/(√3×V_L)",
   "q": "Trafo 100 kVA 20.000/400 V. Berapa arus nominal di sisi sekundernya?",
   "opts": [
    "50 A",
    "144 A",
    "500 A",
    "1000 A"
   ],
   "a": 1,
   "explain": "I_sec = 100000/(1.732×400) = 144 A. Sisi primer: 100000/(1.732×20000) = 2.89 A. CT ratio primary untuk metering tinggi."
  },
  {
   "type": "pg",
   "q": "Apa perbedaan jaringan distribusi radial dan loop?",
   "opts": [
    "Sama",
    "Radial: feeder tunggal, simpel tapi fault = outage full. Loop: normally open ring, bisa restore via alternate path",
    "Radial always",
    "Loop mahal"
   ],
   "a": 1,
   "explain": "Radial: satu jalur, cost rendah, reliability rendah (N=0). Loop NO: dua jalur redundant, auto-sectionalize via recloser. Mesh: multiple path urban. PLN urban trend ke loop + smart grid."
  },
  {
   "type": "pg",
   "q": "Masalah kualitas daya apa saja yang utama pada sistem distribusi?",
   "opts": [
    "Voltage sag/swell, harmonic, unbalance, flicker, interruptions",
    "Hanya voltage",
    "Frekuensi saja",
    "Tidak ada"
   ],
   "a": 0,
   "explain": "IEEE 1159 taxonomy: transient (ns-ms), short duration (ms-min), long (min-s), steady-state (harmonic, flicker, unbalance). Sensitive customer (IT, semikonduktor): butuh mitigation (UPS, voltage regulator, filter)."
  },
  {
   "type": "pg",
   "q": "Apa fungsi SCADA pada sistem distribusi PLN?",
   "opts": [
    "Tidak ada",
    "Remote monitor + control: breaker status, load, voltage, fault location, switching — real-time",
    "Billing",
    "Marketing"
   ],
   "a": 1,
   "explain": "SCADA (Supervisory Control And Data Acquisition): RTU/IED di lapangan + comm IEC 61850 → control center. Reduce patrol, faster restoration, better management. Indonesia: migrating from analog to digital."
  },
  {
   "type": "tf",
   "q": "Kriteria keandalan N-1 berarti sistem harus tetap beroperasi normal walaupun satu komponen besar (saluran atau trafo) mengalami gangguan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. N-1 adalah prinsip perencanaan: kehilangan satu elemen dipulihkan lewat redundansi dan manuver tanpa memadamkan pelanggan. Pada transmisi tegangan tinggi N-1 wajib; pada distribusi perkotaan sangat diinginkan.",
   "hint": "Apa yang harus terjadi pada pelanggan jika satu trafo gardu induk rusak?"
  },
  {
   "type": "pg",
   "q": "Apa yang dimaksud spinning reserve pada sistem tenaga?",
   "opts": [
    "Tidak ada",
    "Generator sinkron online dengan kapasitas cadangan — respon detik bila load naik atau gen trip",
    "Battery",
    "External"
   ],
   "a": 1,
   "explain": "Spinning reserve: 5-10% grid capacity online yang ramp up cepat. AGC (Automatic Generation Control) maintain freq 50 Hz. Hidden cost efficiency lower tapi stability critical."
  },
  {
   "type": "pg",
   "q": "Pembangkit energi terbarukan apa saja yang menonjol di Indonesia?",
   "opts": [
    "Geothermal (Kamojang, Darajat)",
    "Solar PV utility-scale (Cirata 145MW floating)",
    "Hydro Cirata 1008MW",
    "Semua di atas"
   ],
   "a": 3,
   "explain": "Indonesia EBT: geothermal 2.3 GW (2nd biggest world), hydro 6 GW, solar PV mulai scale (Cirata, Likupang), wind masih limited. Target 23% EBT 2025, 31% 2050."
  },
  {
   "type": "pg",
   "q": "Untuk kondisi seperti apa sistem SWER (single-wire earth return) dipakai?",
   "opts": [
    "Tidak ada di PLN",
    "Rural jarak jauh: 1 konduktor 20kV + tanah sebagai return. Murah tapi rugi-rugi tanah",
    "Standar",
    "Illegal"
   ],
   "a": 1,
   "explain": "SWER: Australia + NZ + Africa rural. Indonesia jarang pakai (tanah resistivity tinggi di area batuan). PLN rural: single-phase 2-wire atau 3-phase 4-wire."
  },
  {
   "type": "pg",
   "q": "Bagaimana bentuk interkoneksi sistem tenaga Jawa-Bali?",
   "opts": [
    "Terpisah",
    "Interkoneksi 500 kV SUTET (Sumatera-Jawa kabel bawah laut 275kV, Jawa-Bali 150kV)",
    "Tidak ada",
    "500V"
   ],
   "a": 1,
   "explain": "PLN JAMALI (Jawa-Madura-Bali): 500kV backbone + 150kV. Interkoneksi Sumatera-Jawa cabled HVDC 500 MW. Pulau lain (Sulawesi, Kalimantan, Papua) sistem isolated per region."
  },
  {
   "type": "tf",
   "q": "Pembangkit tersebar seperti PLTS atap mengubah aliran daya di jaringan distribusi dari satu arah menjadi dua arah.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Secara tradisional daya mengalir dari gardu induk ke pelanggan. Dengan PLTS atap dan baterai, saat surplus pelanggan mengekspor daya ke jaringan. Koordinasi proteksi, pengaturan tegangan, dan perhitungan rugi harus dirancang ulang untuk itu.",
   "hint": "Ke mana daya PLTS atap mengalir saat rumah kosong di siang hari?"
  },
  {
   "type": "pg",
   "q": "Proteksi apa yang menjadi andalan utama pada sistem transmisi?",
   "opts": [
    "Distance relay (21), differential (87), overcurrent (51), earth fault (51N), auto-reclosing",
    "Fuse",
    "Manual",
    "Tidak ada"
   ],
   "a": 0,
   "explain": "Transmisi HV: distance relay zone 1-2-3 protect line, differential bus + trafo, auto-reclosing (single-phase reclose 80% fault transient cleared). IEC 61850 communication based protection trend."
  },
  {
   "type": "pg",
   "q": "Pembangkit jenis apa yang memiliki kemampuan black-start?",
   "opts": [
    "Semua bisa",
    "Specific gen (hydro, diesel small) bisa start tanpa grid — restore sistem setelah blackout total",
    "Tidak ada",
    "Semua mustahil"
   ],
   "a": 1,
   "explain": "Black-start: gen restart tanpa external aux power. Hydro (head air = natural drive), diesel gen (auto-start). Generation besar (coal, GT) butuh aux power dari grid → depend on black-start units."
  }
 ],
 "2.14": [
  {
   "type": "pg",
   "q": "Trafo bekerja berdasarkan prinsip apa?",
   "opts": [
    "Gerakan mekanis",
    "Induksi elektromagnetik Faraday (changing flux induces EMF)",
    "Termal",
    "Kimia"
   ],
   "a": 1,
   "explain": "Faraday: EMF = -N × dΦ/dt. Primary AC → alternating flux di core → induce EMF di secondary. Rasio turn N1/N2 = V1/V2 (ideal). Iron core concentrate flux."
  },
  {
   "type": "pg",
   "q": "Berapa rasio belitan trafo step-down 20.000 V ke 400 V?",
   "opts": [
    "N1/N2 = 50",
    "N1/N2 = 0.02",
    "N1/N2 = 5",
    "N1/N2 = 2"
   ],
   "a": 0,
   "explain": "Ratio N1/N2 = V1/V2 = 20000/400 = 50. Turn primary 50× sekunder. Current rasio invers: I1/I2 = 1/50. kVA equal both sides (ideal)."
  },
  {
   "type": "calc",
   "calc": "η = P_out/(P_out + P_loss)",
   "q": "Trafo 100 kVA memiliki rugi tembaga 1,5 kW dan rugi besi 800 W. Berapa efisiensinya pada beban penuh dengan faktor daya 0,9?",
   "opts": [
    "92%",
    "95%",
    "97.5%",
    "99%"
   ],
   "a": 2,
   "explain": "P_out = 100 × 0.9 = 90 kW. P_loss = 1.5 + 0.8 = 2.3 kW. η = 90/(90+2.3) = 97.5%. Trafo modern: efisiensi 98-99% full load."
  },
  {
   "type": "pg",
   "q": "Apa perbedaan trafo kering (cast-resin) dengan trafo berpendingin minyak?",
   "opts": [
    "Sama",
    "Dry: tidak ada oil (fire safe indoor, building basement). Oil: cooling better, kapasitas besar, outdoor",
    "Dry mahal",
    "Oil selalu baik"
   ],
   "a": 1,
   "explain": "Dry-type: indoor, zero oil spill, lower maintenance, fire-resistant (building vault, rooftop). Oil-filled: better cooling, larger capacity, outdoor. Cost: dry-type 30-50% more untuk kVA same."
  },
  {
   "type": "svg",
   "svg": "<svg viewBox='0 0 340 200' xmlns='http://www.w3.org/2000/svg'><rect x='80' y='40' width='180' height='120' fill='none' stroke='#1a1d2e' stroke-width='2'/><rect x='140' y='50' width='15' height='100' fill='#1a1d2e'/><rect x='185' y='50' width='15' height='100' fill='#1a1d2e'/><g stroke='#c9a96e' stroke-width='1.5' fill='none'><path d='M 100 70 Q 115 70 115 85 Q 115 100 100 100 Q 115 100 115 115 Q 115 130 100 130'/></g><text x='80' y='170' font-family='Georgia' font-size='11' fill='#c9a96e' font-weight='700'>N1=500</text><g stroke='#c9a96e' stroke-width='1.5' fill='none'><path d='M 240 70 Q 225 70 225 85 Q 225 100 240 100'/></g><text x='220' y='170' font-family='Georgia' font-size='11' fill='#c9a96e' font-weight='700'>N2=50</text><text x='170' y='30' text-anchor='middle' font-family='Georgia' font-size='11' fill='#1a1d2e'>Core lamination</text></svg>",
   "q": "Sebuah trafo memiliki 500 lilitan primer dan 50 lilitan sekunder, disuplai 2.000 V. Berapa tegangan sekundernya?",
   "opts": [
    "20V",
    "200V",
    "2000V",
    "20000V"
   ],
   "a": 1,
   "explain": "V2 = V1 × N2/N1 = 2000 × 50/500 = 200V. Step-down 10:1. Current rasio 1:10 (sekunder 10× primary)."
  },
  {
   "type": "pg",
   "q": "Apa yang bisa dideteksi dari Dissolved Gas Analysis (DGA) minyak trafo?",
   "opts": [
    "Kualitas rasa",
    "Detect gas hasil thermal fault atau arcing di oil: H2, CH4, C2H2, CO, CO2 — diagnose fault type",
    "Tidak perlu",
    "Cosmetic"
   ],
   "a": 1,
   "explain": "DGA (IEEE C57.104): extract oil sample, lab analyze gas. C2H2 (asetilena) → arcing discharge. H2+CH4 → hot spot. CO,CO2 → cellulose insulation degradation. Duval triangle categorize fault."
  },
  {
   "type": "case",
   "caseText": "Tes Megger trafo distribusi 250 kVA: HV-LV 1000 MΩ, HV-ground 800 MΩ, LV-ground 50 MΩ. Age 12 years.",
   "q": "Uji megger sebuah trafo menghasilkan nilai sangat baik di sisi HV, tetapi sisi LV terhadap bodi hanya 50 MΩ. Bagaimana menafsirkan hasil itu?",
   "opts": [
    "OK semua",
    "HV sisi very good. LV-ground 50 MΩ marginal untuk LV side — investigate possible moisture/contamination di bushing LV",
    "Fail",
    "Replace"
   ],
   "a": 1,
   "explain": "IEEE 43: minimum (V_kV+1) MΩ. LV 400V → >1.4 MΩ, but 50 MΩ actually OK secara rule. Tapi drop significant dari historical baseline? Track trend. Bushing LV rentan kontaminasi (exposed)."
  },
  {
   "type": "pg",
   "q": "Apa fungsi relay Buchholz pada trafo berpendingin minyak?",
   "opts": [
    "Tidak ada",
    "Oil surge detector di pipa conservator: slow gas accumulate (alarm) + fast oil surge (trip). Magnet + float",
    "Voltage",
    "Modern"
   ],
   "a": 1,
   "explain": "Buchholz: 2-element mechanical protection. Float 1 accumulate gas bubble dari minor fault → alarm. Flap 2 trip oleh surge dari severe fault (internal arc). Sensitive + reliable backup."
  },
  {
   "type": "pg",
   "q": "Apa arti impedansi hubung singkat sebuah trafo yang bernilai 5%?",
   "opts": [
    "Meaningless",
    "Short circuit arus sekunder = I_rated × 100/Z% = 20× I_rated pada LV terminal (stress mechanical & thermal)",
    "Efisiensi 5%",
    "Safe"
   ],
   "a": 1,
   "explain": "Short circuit current I_sc = I_rated / (Z%/100). Z=5%: I_sc = 20 × I_rated = ~2900A at LV side 100kVA trafo. Basis sizing downstream breaker Icu. Lower Z = higher fault current."
  },
  {
   "type": "tf",
   "q": "Minyak trafo perlu diuji secara berkala: kekuatan dielektrik, kadar air, dan keasaman.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Minyak isolasi menua karena oksidasi (asam dan endapan) dan kemasukan uap air. Batas yang lazim: tegangan tembus ≥ 50 kV/2,5 mm, kadar air < 20 ppm, keasaman < 0,1 mg KOH/g. Minyak yang menurun disaring atau diganti.",
   "hint": "Apa yang terjadi pada kekuatan isolasi minyak yang mengandung air?"
  }
 ],
 "2.15": [
  {
   "type": "pg",
   "q": "Apa keunggulan kWh meter elektronik atau smart meter?",
   "opts": [
    "Lebih murah",
    "Digital, AMI 2-way (auto-read, tamper detect, consumption profile, TOU tariff)",
    "Manual",
    "Tidak akurat"
   ],
   "a": 1,
   "explain": "Smart meter: chip + komunikasi (RF mesh, PLC, celular). Features: auto-read billing, tamper alarm, load profile (15-min), tariff switching TOU, disconnect remote. Indonesia rolling-out AMI."
  },
  {
   "type": "calc",
   "calc": "Rasio CT × PT",
   "q": "Pelanggan TM 20 kV memakai CT 200/5 dan PT 20.000/100. Berapa faktor pengali meternya?",
   "opts": [
    "10",
    "200",
    "8000",
    "40000"
   ],
   "a": 2,
   "explain": "Multiplier = CT_ratio × PT_ratio = (200/5) × (20000/100) = 40 × 200 = 8000. Meter display 500W × 8000 = 4 MW (actual). Factor diset di smart meter selama komisioning."
  },
  {
   "type": "tf",
   "q": "Segel/plombir PLN pada kWh meter dilarang dibuka oleh pelanggan atau teknisi non-PLN.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Segel = bukti integritas meter. Buka segel = tampering suspect → sanksi PLN (disconnect + denda + pidana). Bila perlu service, panggil PLN atau authorized. Perda ESDM + PP 14/2012."
  },
  {
   "type": "pg",
   "q": "Bagaimana smart meter mendeteksi upaya pencurian listrik (tampering)?",
   "opts": [
    "Tidak ada",
    "Sensor: magnet (tamper), cover open, reverse current, tilt, lost voltage. Alarm ke SCADA + log",
    "Manual",
    "Optional"
   ],
   "a": 1,
   "explain": "AMI meter: onboard tamper sensor (hall effect detect magnet, reed cover, reverse flow, accelerometer). Event logged + communicated. PLN inspection auto-notify. Deterrence losses non-technical."
  },
  {
   "type": "pg",
   "q": "Berapa saja pilihan daya kontrak listrik rumah tangga di Indonesia?",
   "opts": [
    "110 VA",
    "450, 900, 1300, 2200, 3500, 4400, 5500 VA (tangga PLN)",
    "2000W",
    "Tidak ada"
   ],
   "a": 1,
   "explain": "Tangga daya PLN R1: 450, 900, 1300 VA (subsidi sampai 900). 2200 VA mulai non-subsidi. Hingga 5500 VA R2. Upgrade: pelanggan apply ke PLN, ganti MCB utama + cable bila perlu."
  },
  {
   "type": "pg",
   "q": "Bagaimana ketentuan ekspor listrik PV atap ke jaringan PLN?",
   "opts": [
    "Tidak boleh",
    "Diperbolehkan dengan kWh meter ekspor-impor + registrasi PLN. Tarif export = 65% tarif normal (2025 rule)",
    "100% harga",
    "Gratis"
   ],
   "a": 1,
   "explain": "Permen ESDM 26/2021 (revisi net metering): pelanggan PLN bisa install PV + sell excess. kWh export dicatat meter bidirectional. Tarif 65% import (revisi dari 100% sebelum). Capacity max 100% daya kontrak."
  },
  {
   "type": "tf",
   "q": "Modus pencurian listrik yang umum di Indonesia meliputi melewati (bypass) kWh meter, memanipulasi meter, dan menyadap jaringan secara langsung.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Susut non-teknis PLN sekitar 2–5% dengan kerugian triliunan rupiah per tahun. Modusnya: jumper melewati meter, mengganggu meter dengan magnet, memperlambat meter, dan sadapan ilegal di jaringan. Analitik data konsumsi membantu mengarahkan pemeriksaan P2TL.",
   "hint": "Sebutkan tiga cara umum orang mencuri listrik."
  },
  {
   "type": "pg",
   "q": "Komponen biaya apa saja yang membentuk tagihan listrik?",
   "opts": [
    "Cuma kWh",
    "Biaya energy (kWh) + biaya beban (Rp/kVA bulanan) + PPJ + PPN",
    "Generation only",
    "Tidak ada PPJ"
   ],
   "a": 1,
   "explain": "Invoice breakdown: (1) Rp/kWh energi, (2) Rp/kVA bulan (rekening minimum / capacity charge), (3) PPJ (Pajak Penerangan Jalan ~3-10%, daerah), (4) PPN 11%, (5) materai. Total receipt pelanggan."
  },
  {
   "type": "pg",
   "q": "Apa yang dimaksud burden (VA) sebuah CT?",
   "opts": [
    "Tidak relevan",
    "Beban impedance sekunder (meter + kabel + relay). CT rated burden: bila actual burden > rated → error naik",
    "Cooling",
    "Voltage"
   ],
   "a": 1,
   "explain": "CT burden: VA yang bisa CT suplai ke sekunder tanpa saturation. Hitung: I²×(R_cable + R_meter + R_relay). Over-burden: saturation → measurement error. Under-burden: OK (safer). Spec IEC 61869-2."
  }
 ],
 "2.16": [
  {
   "type": "pg",
   "q": "Berapa faktor daya motor induksi pada beban penuh sebelum dikoreksi?",
   "opts": [
    "1",
    "0.85 lagging (magnetizing reactive)",
    "0.5",
    "Leading"
   ],
   "a": 1,
   "explain": "Motor induksi consume VAR untuk flux. Full-load 0.85, partial load 0.6-0.7, no-load 0.15-0.3."
  },
  {
   "type": "calc",
   "calc": "S = P/PF",
   "q": "Beban 100 kW dengan faktor daya 0,7 lagging. Berapa daya semunya?",
   "opts": [
    "70 kVA",
    "100 kVA",
    "143 kVA",
    "200 kVA"
   ],
   "a": 2,
   "explain": "S = 100/0.7 = 143 kVA. Q = √(143²-100²) = 102 kVAR reactive."
  },
  {
   "type": "pg",
   "q": "Apa dampak faktor daya yang rendah pada sebuah instalasi?",
   "opts": [
    "Irrelevant",
    "I lebih tinggi untuk P sama → loss I²R naik, V drop naik, kapasitas kabel/trafo terpakai",
    "Lebih efisien",
    "Diskon"
   ],
   "a": 1,
   "explain": "PF 0.7 vs 1: I naik 43%, loss naik 100%. Plus PLN penalty kVARh."
  },
  {
   "type": "pg",
   "q": "Bagaimana kapasitor bank memperbaiki faktor daya?",
   "opts": [
    "Memanas",
    "Supply VAR leading kompensasi inductive lagging → grid hanya suplai W",
    "Step-up",
    "Fix"
   ],
   "a": 1,
   "explain": "Cap paralel beban: supply reactive lokal. Install dekat motor besar atau central APFC."
  },
  {
   "type": "calc",
   "calc": "Q_cap = P(tan φ1 - tan φ2)",
   "q": "Berapa kapasitor yang dibutuhkan untuk memperbaiki faktor daya dari 0,75 menjadi 0,95 pada beban 50 kW?",
   "opts": [
    "18",
    "27 kVAR",
    "45",
    "200"
   ],
   "a": 1,
   "explain": "tan(cos⁻¹0.75)=0.882, tan(cos⁻¹0.95)=0.329. Q=50×0.553=27.6 kVAR. Pilih 30 kVAR next step."
  },
  {
   "type": "pg",
   "q": "Apa yang dikerjakan APFC (Automatic Power Factor Controller)?",
   "opts": [
    "Manual",
    "Monitor PF real-time, switch cap step sesuai load",
    "Off-line",
    "Fixed"
   ],
   "a": 1,
   "explain": "APFC: CT feed controller → switch contactor cap step 6-12. Maintain PF 0.95-0.98. Thyristor fast switch untuk dynamic."
  },
  {
   "type": "tf",
   "q": "Kompensasi yang berlebihan (faktor daya leading) dapat menaikkan tegangan dan memicu resonansi harmonisa.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Kapasitor yang terlalu banyak membuat faktor daya leading, tegangan naik, dan rangkaian LC dengan induktansi jaringan dapat memperkuat harmonisa. Sasaran yang lazim 0,95–0,98 lagging; hindari leading.",
   "hint": "Apa yang terjadi jika kapasitor bank tetap penuh saat beban induktif sudah mati?"
  },
  {
   "type": "pg",
   "q": "Berapa lama kapasitor bank besar menyimpan tegangan sisa setelah dilepas, dan apa konsekuensinya?",
   "opts": [
    "Instant",
    "Residual V persist menit-jam. Built-in discharge resistor + grounding stick sebelum touch",
    "Sama batere",
    "No hazard"
   ],
   "a": 1,
   "explain": "Discharge R (2-5kΩ) bleed ke <50V dalam 5-10 menit. Grounding stick confirm 0V. Safety critical."
  },
  {
   "type": "tf",
   "q": "Power quality analyzer dapat merekam tren faktor daya dan harmonisa dari waktu ke waktu sebagai dasar menentukan ukuran kapasitor bank.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Alat seperti ini merekam per menit hingga berhari-hari dan mengekspor datanya. Dari tren faktor daya diketahui berapa kVAR yang dibutuhkan di tiap waktu, sehingga ukuran dan jumlah langkah kapasitor bisa ditentukan dengan tepat.",
   "hint": "Mengapa ukuran kapasitor bank tidak bisa ditentukan dari satu pengukuran sesaat?"
  },
  {
   "type": "pg",
   "q": "Berapa waktu respons penyakelaran otomatis sebuah kapasitor bank?",
   "opts": [
    "Langsung",
    "Contactor: ms-detik (switch noise, wear). Thyristor: ms (silent, smooth, untuk cepat-berubah load)",
    "Manual",
    "1 jam"
   ],
   "a": 1,
   "explain": "Contactor relay-based: OK steady load, 5-10s response. Thyristor-switched: 10-20ms, no arc, ideal welder/crane/EAF dengan load variasi cepat."
  }
 ],
 "2.17": [
  {
   "type": "pg",
   "q": "Untuk beban seperti apa kontaktor kategori AC-3 dipakai?",
   "opts": [
    "Resistive",
    "Squirrel-cage motor start-stop",
    "Lamp",
    "HVAC"
   ],
   "a": 1,
   "explain": "AC-3: motor induksi standar. Rating Ie (FLA) lebih rendah dari AC-1. Life 1-3M operations."
  },
  {
   "type": "tf",
   "q": "Tombol darurat (E-stop) harus berwarna merah dengan latar kuning sesuai ISO 13850.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Bentuknya kepala jamur merah di atas latar kuning, mudah dijangkau tanpa alat, mengunci saat ditekan dan dilepas dengan diputar, dan dipasang di beberapa lokasi pada mesin besar.",
   "hint": "Mengapa E-stop harus mengunci saat ditekan, bukan kembali sendiri?"
  }
 ],
 "2.18": [
  {
   "type": "calc",
   "calc": "V_DC ≈ V_peak",
   "q": "Tegangan AC 220 V RMS disearahkan dengan penyearah jembatan dan kapasitor filter besar. Berapa tegangan DC yang dihasilkan?",
   "opts": [
    "141",
    "220",
    "311 V",
    "440"
   ],
   "a": 2,
   "explain": "V_peak = 220 × √2 = 311V. Cap filter maintain near peak. Minus 2×V_diode ≈ 310V."
  },
  {
   "type": "svg",
   "svg": "<svg viewBox='0 0 340 180' xmlns='http://www.w3.org/2000/svg'><line x1='30' y1='90' x2='80' y2='90' stroke='#c9a96e' stroke-width='2'/><polygon points='80,80 100,90 80,100' fill='#1a1d2e'/><line x1='100' y1='80' x2='100' y2='100' stroke='#1a1d2e' stroke-width='2'/><line x1='100' y1='90' x2='150' y2='90' stroke='#c9a96e' stroke-width='2'/><polygon points='150,80 170,90 150,100' fill='#1a1d2e'/><line x1='170' y1='80' x2='170' y2='100' stroke='#1a1d2e' stroke-width='2'/><line x1='170' y1='90' x2='220' y2='90' stroke='#c9a96e' stroke-width='2'/><line x1='220' y1='60' x2='220' y2='120' stroke='#1a1d2e' stroke-width='2'/><rect x='216' y='60' width='8' height='8' fill='#1a1d2e'/><text x='220' y='50' text-anchor='middle' font-family='Georgia' font-size='11' fill='#1a1d2e'>C</text><line x1='220' y1='90' x2='280' y2='90' stroke='#c9a96e' stroke-width='2'/><rect x='280' y='75' width='40' height='30' fill='none' stroke='#1a1d2e' stroke-width='2'/><text x='300' y='95' text-anchor='middle' font-family='Georgia' font-size='10' fill='#1a1d2e'>Load</text></svg>",
   "q": "Rangkaian dengan dua dioda seri dan dua kapasitor (topologi voltage doubler) menghasilkan tegangan keluaran sebesar apa?",
   "opts": [
    "V_peak",
    "2 × V_peak (voltage doubler)",
    "V_RMS",
    "0"
   ],
   "a": 1,
   "explain": "Voltage doubler: cap charge both halves peak → stack V ≈ 2V_peak. Microwave oven HV, photomultiplier, Greinacher circuit."
  },
  {
   "type": "tf",
   "q": "Kapasitor elektrolit menua: kapasitansinya turun dan ESR-nya naik, sehingga catu daya akhirnya gagal.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Elektrolitnya mengering, kapasitansi turun 20% atau lebih, riak tegangan naik, komponen memanas, dan kerusakan menjalar. Kapasitor berperingkat 105 °C berumur sekitar dua kali lipat yang 85 °C pada suhu yang sama.",
   "hint": "Komponen apa yang paling sering menjadi penyebab catu daya komputer mati setelah beberapa tahun?"
  }
 ],
 "2.19": [
  {
   "type": "pg",
   "q": "Material apa saja yang bisa dideteksi oleh sensor proximity kapasitif?",
   "opts": [
    "Metal only",
    "Detect any material (metal, plastik, liquid, kayu) via change in capacitance antara sensor dan target",
    "Light",
    "Thermal"
   ],
   "a": 1,
   "explain": "Kapasitif: E-field sensor. Any material with different dielectric from air change capacitance. Detect liquid level, grain, plastik, wood. Range typically 5-25mm. Mahal dari induktif."
  },
  {
   "type": "tf",
   "q": "Sinyal sensor yang masuk ke PLC perlu di-debounce atau disaring untuk mencegah pemicu palsu.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Kontak mekanis memantul (bounce) dan derau listrik menimbulkan pulsa palsu. PLC menyediakan filter waktu masukan (1–10 ms) atau debounce di program (stabil selama 2–3 siklus pindai). Kabel panjang memerlukan pasangan berpelindung yang dibumikan.",
   "hint": "Apa yang terjadi pada hitungan produk jika satu sentuhan sensor terbaca sebagai tiga pulsa?"
  }
 ],
 "2.20": [
  {
   "type": "calc",
   "calc": "n × (M + T)",
   "q": "Instalasi 20 titik lampu dengan AHSP per titik Rp150.000 material dan Rp50.000 upah. Berapa total biayanya?",
   "opts": [
    "2 jt",
    "4 jt",
    "5 jt",
    "15 jt"
   ],
   "a": 1,
   "explain": "Per titik Rp 200rb × 20 = Rp 4jt. Plus overhead+profit+pajak biasanya ×1.3-1.4 = Rp 5.2-5.6jt. Plus panel utama, instalasi dinding, dll."
  },
  {
   "type": "tf",
   "q": "RAB proyek berjangka panjang harus menyertakan biaya tak terduga (contingency) dan kenaikan harga (escalation).",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Proyek lebih dari 6 bulan terpapar kenaikan harga material dan risiko yang belum diketahui. Kontingensi 5–10% dan klausul penyesuaian harga dalam kontrak melindungi kontraktor dari rugi dan pemilik dari tagihan tambahan yang tidak terduga.",
   "hint": "Apa yang terjadi pada harga tembaga selama proyek dua tahun?"
  }
 ],
 "2.21": [
  {
   "type": "tf",
   "q": "Koordinasi antar disiplin (mekanikal-elektrikal, sipil, arsitek) pada proyek gedung penting untuk mencegah tabrakan jalur di lapangan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pipa, tray kabel, dan ducting sering berebut ruang plafon yang sama. Deteksi tabrakan dengan model 3D (BIM) dan rapat koordinasi berkala menyelesaikannya sebelum konstruksi, bukan saat pekerja sudah di lokasi.",
   "hint": "Siapa yang harus mengalah jika ducting dan tray kabel dirancang di elevasi yang sama?"
  }
 ],
 "2.22": [
  {
   "type": "tf",
   "q": "Setelah serah terima, segel PLN pada meter tidak boleh dibuka oleh kontraktor.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Segel adalah bukti meter tidak dimanipulasi. Setelah serah terima, hanya PLN yang berwenang membukanya; kontraktor yang membuka segel dianggap merusak dan dapat dikenai denda serta pidana. Perawatan meter menjadi tanggung jawab PLN.",
   "hint": "Siapa yang berwenang membuka segel meter setelah listrik menyala?"
  }
 ],
 "2.23": [
  {
   "type": "tf",
   "q": "Laporan teknis harus selalu diperiksa ulang (proofreading) — ejaan, angka, dan satuan — sebelum diserahkan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Salah ketik dan kekeliruan angka atau satuan (kW tertukar kVA) merusak kredibilitas seluruh laporan. Periksa konsistensi angka, penomoran gambar, dan rujukan, sebaiknya dengan mata segar setelah jeda.",
   "hint": "Apa yang dipikirkan pembaca jika menemukan 'kW' yang seharusnya 'kVA' di halaman pertama?"
  },
  {
   "type": "tf",
   "q": "Bagi karier seorang insinyur, kemampuan berkomunikasi sama penting atau bahkan lebih penting daripada kemampuan teknis.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Insinyur senior menghabiskan sebagian besar waktunya untuk rapat, surat, laporan, dan presentasi. Pengetahuan teknis wajib tetapi tidak cukup; promosi sering berkaitan dengan kemampuan komunikasi dan kepemimpinan.",
   "hint": "Apa yang dilakukan manajer proyek sepanjang hari: menghitung atau berkomunikasi?"
  }
 ],
 "3A.01": [
  {
   "type": "pg",
   "q": "Berapa demand factor yang dipakai untuk kamar tidur hotel?",
   "opts": [
    "1.0",
    "0.6-0.75",
    "0.1",
    "0"
   ],
   "a": 1,
   "explain": "Tidak semua kamar simultan. IEC 60364 Table 55D: hotel 0.6-0.75. Office 0.8-0.9. Mall 0.9-1.0."
  },
  {
   "type": "calc",
   "calc": "S = L × A × VA × DF",
   "q": "Gedung 10 lantai dengan luas 500 m² per lantai berbeban 50 VA/m² dan demand factor 0,8. Berapa daya yang dibutuhkan?",
   "opts": [
    "100",
    "200 kVA",
    "250",
    "500"
   ],
   "a": 1,
   "explain": "S = 10 × 500 × 50 × 0.8 = 200,000 VA = 200 kVA. Add 20% margin → kontrak 250 kVA."
  },
  {
   "type": "pg",
   "q": "Berapa batas ketidakseimbangan beban antar fasa yang masih dapat diterima?",
   "opts": [
    "100% imbang",
    "Unbalance max 10% antar fasa",
    "Acak",
    "Tidak penting"
   ],
   "a": 1,
   "explain": "Unbalance >10%: motor derating, netral overloaded, loss tinggi. Distribute 1-fasa load ke R/S/T."
  },
  {
   "type": "pg",
   "q": "Bagaimana cara menentukan ukuran trafo distribusi untuk sebuah gedung?",
   "opts": [
    "Pas demand",
    "Load max × 1.2 margin → trafo standard (100/160/250/400/630/1000 kVA)",
    "Maximum",
    "Small"
   ],
   "a": 1,
   "explain": "Margin 20%: future expansion, overload tolerance, efficiency sweet spot 50-70% load."
  },
  {
   "type": "tf",
   "q": "Gedung bertingkat baru boleh dioperasikan sebelum Sertifikat Laik Operasi (SLO) terbit, asalkan kontraktornya sudah berpengalaman.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. UU 30/2009 dan Permen ESDM 12/2021 mewajibkan SLO terbit lebih dulu sebelum instalasi dioperasikan, siapa pun kontraktornya. SLO diterbitkan lembaga inspeksi teknik independen setelah instalasi diperiksa.",
   "hint": "Pikirkan siapa yang berwenang menyatakan instalasi laik: kontraktor atau lembaga inspeksi?"
  },
  {
   "type": "tf",
   "q": "Dalam memilih peralatan gedung, membandingkan biaya sepanjang umur pakai (harga beli + energi + perawatan) lebih tepat daripada hanya membandingkan harga beli.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Analisis biaya siklus hidup (LCCA) menghitung harga beli, biaya energi, perawatan, dan penggantian selama 20–30 tahun. Lampu LED atau VFD harganya lebih mahal di awal, tetapi total biayanya jauh lebih rendah.",
   "hint": "Peralatan gedung dipakai puluhan tahun — biaya mana yang paling besar dalam jangka panjang?"
  }
 ],
 "3A.02": [
  {
   "type": "calc",
   "calc": "I_total ÷ ampacity",
   "q": "LVMDP dengan incoming 1000 A dan 8 penyulang 125 A. Berapa penampang busbar minimumnya?",
   "opts": [
    "100",
    "400-500 mm²",
    "1000",
    "Tiny"
   ],
   "a": 1,
   "explain": "1000A × margin → busbar 1200A rated. Cu 30×40 = 1200 mm² = 1500A ok. Include temperature rise IEC 60890."
  },
  {
   "type": "tf",
   "q": "Unit trip elektronik LSIG pada MCCB utama memungkinkan setelan arus dan waktu diatur, sehingga koordinasi dengan pengaman di bawahnya lebih mudah.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. LSIG berarti Long-time (beban lebih), Short-time (hubung singkat tunda), Instantaneous (seketika), dan Ground (gangguan tanah). Setiap fungsi bisa disetel, sehingga kurva trip MCCB utama bisa disusun agar pengaman cabang trip lebih dulu.",
   "hint": "Apa arti keempat huruf L-S-I-G, dan mengapa setelan yang bisa diubah membantu koordinasi?"
  },
  {
   "type": "tf",
   "q": "Studi arc flash pada panel LVMDP hanya diperlukan untuk panel tegangan menengah; panel tegangan rendah 400 V tidak berbahaya.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Justru panel tegangan rendah berarus hubung singkat besar bisa menghasilkan energi busur api yang sangat tinggi. NFPA 70E dan IEEE 1584 mensyaratkan studi arc flash untuk panel ≥ 50 V yang dikerjakan dalam keadaan bertegangan, lalu hasilnya dipasang sebagai label dan dasar pemilihan APD.",
   "hint": "Energi busur api bergantung pada arus gangguan dan lama gangguan, bukan hanya pada tegangan."
  }
 ],
 "3A.03": [
  {
   "type": "calc",
   "calc": "W = (E×A)/(η×UF×LLF)",
   "q": "Ruang 100 m² menargetkan 300 lux memakai LED berefikasi 130 lm/W dengan UF 0,7 dan LLF 0,85. Berapa total daya lampu yang dibutuhkan?",
   "opts": [
    "200",
    "390 W",
    "1000",
    "5000"
   ],
   "a": 1,
   "explain": "Total lumen = 300×100/(0.7×0.85) = 50,420 lm. Watt = 50420/130 = 388 W."
  },
  {
   "type": "tf",
   "q": "Lux yang dihitung saat desain harus dikalikan faktor rugi cahaya (LLF) yang nilainya kurang dari 1, karena debu, penuaan driver, dan jatuh tegangan mengurangi cahaya.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. LLF tipikal 0,7–0,9. Lumen awal × LLF = lumen terpelihara. Tanpa faktor ini, ruangan yang terang saat baru akan menjadi kurang terang setelah beberapa tahun.",
   "hint": "Apakah lampu tetap seterang hari pertama setelah tiga tahun dipakai?"
  },
  {
   "type": "tf",
   "q": "Sebelum diganti LED, pencahayaan biasanya menyumbang sekitar 20–30% konsumsi energi gedung perkantoran.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pencahayaan konvensional (TL, halogen) menyumbang 25–30% energi gedung komersial. Setelah retrofit LED ditambah sensor dan pemanfaatan cahaya matahari, porsinya turun ke 10–15%.",
   "hint": "Bandingkan porsi pencahayaan dengan pendingin ruangan dalam tagihan gedung."
  }
 ],
 "3A.04": [
  {
   "type": "tf",
   "q": "Ketidakseimbangan beban antar fasa yang berlangsung terus-menerus memperpendek umur motor dan transformator.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Ketidakseimbangan tegangan 10% membuat motor harus diturunkan kemampuannya sekitar 25% (kurva derating NEMA), dan fasa yang lebih berat pada trafo menjadi lebih panas.",
   "hint": "Apa yang terjadi pada belitan yang menanggung arus lebih besar dari dua belitan lainnya?"
  },
  {
   "type": "tf",
   "q": "Untuk mengetahui riwayat ketidakseimbangan fasa, cukup mengukur arus sekali dengan tang ampere saat inspeksi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Pengukuran sesaat hanya memotret satu waktu. Ketidakseimbangan berubah sepanjang hari mengikuti beban. Meter panel multifungsi modern merekam nilai minimum, maksimum, dan rata-rata per fasa sehingga polanya bisa dianalisis.",
   "hint": "Apakah beban gedung pukul 10 pagi sama dengan pukul 8 malam?"
  }
 ],
 "3A.05": [
  {
   "type": "tf",
   "q": "Tulangan baja (rebar) dalam pondasi beton dapat dimanfaatkan sebagai bagian sistem pembumian bangunan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Rebar yang disambung las di titik silangnya memiliki luas kontak dengan tanah yang sangat besar, sehingga tahanannya rendah. Standar modern (IEC 62305, PUIL) mengenal ini sebagai elektrode pondasi.",
   "hint": "Elektrode pembumian yang baik butuh kontak seluas mungkin dengan tanah — apa yang sudah tertanam di pondasi?"
  },
  {
   "type": "tf",
   "q": "Hasil pengukuran tahanan pembumian setelah hujan lebat mewakili kondisi terburuk yang bisa terjadi sepanjang tahun.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Tanah basah justru menghantar lebih baik, sehingga nilainya lebih rendah dari biasanya. Kondisi terburuk terjadi saat musim kering. Karena itu pengukuran acuan dilakukan di musim kering dan kondisi cuaca dicatat pada laporan.",
   "hint": "Air hujan membuat tahanan tanah naik atau turun?"
  }
 ],
 "3A.06": [
  {
   "type": "calc",
   "calc": "s = k × h",
   "q": "Berapa jarak pemisah minimum yang diperlukan agar down conductor tidak menimbulkan side-flash?",
   "opts": [
    "Any",
    "Min s: ~1m per 10m down conductor height",
    "Infinite",
    "Zero"
   ],
   "a": 1,
   "explain": "s = k_i × k_c × l / k_m. Typically 1m per 10m. Side-flash risk: V difference induce strike ke nearby metal."
  },
  {
   "type": "tf",
   "q": "Sistem penangkal petir cukup diperiksa saat pertama dipasang; setelah itu tidak perlu inspeksi berkala.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. IEC 62305-3 mensyaratkan inspeksi visual tahunan dan uji kontinuitas berkala, ditambah pemeriksaan setelah sambaran besar. Sambungan yang korosi atau konduktor turun yang putus membuat sistem tidak berfungsi tanpa terlihat.",
   "hint": "Sambungan logam di atap gedung terpapar panas dan hujan bertahun-tahun — apa yang bisa terjadi?"
  },
  {
   "type": "tf",
   "q": "SPD (pelindung tegangan lebih) tetap efektif walaupun tahanan pembumiannya tinggi, karena SPD bekerja sendiri memotong tegangan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. SPD mengalihkan arus surja ke tanah. Jika jalur pembumiannya bertahanan tinggi, tegangan tetap naik dan peralatan tetap rusak. SPD dan pembumian bertahanan rendah harus dirancang sebagai satu kesatuan.",
   "hint": "Ke mana arus surja dibuang oleh SPD, dan apa yang terjadi jika jalannya sempit?"
  }
 ],
 "3A.07": [
  {
   "type": "tf",
   "q": "Sistem alarm kebakaran harus diuji secara berkala — mingguan, bulanan, kuartalan, dan tahunan — sesuai SNI dan NFPA 72.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Jadwalnya: pemeriksaan visual mingguan, uji titik panggil manual dan baterai bulanan, uji fungsi detektor kuartalan, dan uji menyeluruh tahunan. Semuanya dicatat dalam buku log.",
   "hint": "Detektor yang tidak pernah diuji — bagaimana kita tahu masih berfungsi?"
  },
  {
   "type": "tf",
   "q": "Catatan pengujian dan perawatan alarm kebakaran wajib tersedia untuk inspeksi Dinas Pemadam Kebakaran maupun audit asuransi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Buku log berisi tanggal inspeksi, temuan, dan tindakan perbaikan. Dinas Damkar memeriksanya secara berkala, dan klaim asuransi kebakaran mensyaratkan bukti bahwa sistem dirawat.",
   "hint": "Setelah kebakaran, apa yang akan ditanyakan pihak asuransi lebih dulu?"
  }
 ],
 "3A.08": [
  {
   "type": "tf",
   "q": "Jalur cable tray harus dikoordinasikan dengan arsitek dan disiplin MEP lain sejak tahap desain agar tidak bertabrakan dengan pipa, ducting, dan struktur.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Deteksi tabrakan (clash detection) dengan model BIM pada tahap desain jauh lebih murah daripada memindahkan tray di lapangan. Elevasi dan prioritas jalur setiap disiplin disepakati lebih dulu agar tinggi plafon tetap terjaga.",
   "hint": "Lebih murah memindahkan garis di gambar atau memindahkan tray yang sudah terpasang?"
  }
 ],
 "3A.09": [
  {
   "type": "tf",
   "q": "Kabel tahan api (fire-rated) tetap berfungsi saat kebakaran walaupun terminasi, konduit, dan penyangganya bukan tipe tahan api.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Ketahanan api berlaku sebagai satu sistem: kabel, sambungan, konduit, dan penyangga harus sama-sama tahan api sesuai sertifikat pabrikan. Penyangga biasa yang meleleh membuat kabel jatuh dan putus sebelum waktunya.",
   "hint": "Apa gunanya kabel yang tahan api jika penggantungnya meleleh?"
  },
  {
   "type": "tf",
   "q": "Faktor derating suhu, pengelompokan, dan cara pemasangan dikalikan bersama untuk mendapatkan kuat hantar arus efektif kabel.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. I_efektif = I_nominal × F_suhu × F_kelompok × F_pemasangan. Faktor-faktor ini saling mengalikan, bukan dipilih salah satu, sehingga kabel yang dikelompokkan di ruangan panas bisa kehilangan lebih dari separuh kapasitasnya.",
   "hint": "Jika dua faktor masing-masing 0,8, berapa faktor gabungannya?"
  }
 ],
 "3A.10": [
  {
   "type": "tf",
   "q": "Kabel data harus dipisahkan dari kabel daya dengan jarak tertentu untuk mencegah gangguan elektromagnetik.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. TIA-569 memberi jarak pisah minimum yang makin besar untuk arus dan tegangan yang makin tinggi, misalnya sekitar 100 mm untuk sirkuit kecil hingga 600 mm untuk sirkuit daya besar. Kabel berpelindung (shielded) mengurangi kebutuhan jarak.",
   "hint": "Arus bolak-balik pada kabel daya menimbulkan medan magnet — apa akibatnya pada kabel data di sebelahnya?"
  },
  {
   "type": "tf",
   "q": "Sambungan fusion splice pada serat optik menghasilkan rugi lebih kecil daripada sambungan mekanis.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Fusion splice melelehkan kedua ujung serat menjadi satu, rugi sekitar 0,1 dB. Sambungan mekanis hanya menjepit dan mensejajarkan serat, rugi sekitar 0,3 dB. Pigtail terminasi pabrik sering dipakai agar tidak perlu memoles konektor di lapangan.",
   "hint": "Mana yang lebih rapi: dua kaca yang dilebur jadi satu, atau dua kaca yang ditempelkan?"
  }
 ],
 "3A.11": [
  {
   "type": "tf",
   "q": "Sebelum bekerja pada kapasitor bank, kapasitor harus dilepas muatannya melalui resistor dan diverifikasi nol dengan tongkat pembumian.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Kapasitor menyimpan muatan yang bisa mematikan meskipun sumber sudah diputus. Resistor pelepas membutuhkan 1–5 menit untuk menurunkan tegangan di bawah 50 V, lalu tongkat pembumian memastikan benar-benar nol.",
   "hint": "Apa yang tersimpan di dalam kapasitor setelah sakelar dibuka?"
  },
  {
   "type": "tf",
   "q": "Untuk beban yang berubah sangat cepat seperti mesin las dan crane, kapasitor bank yang disakelar kontaktor sama cepatnya dengan yang disakelar thyristor.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Kontaktor butuh 100–500 ms untuk menyambung, sedangkan thyristor menyambung kurang dari 20 ms tepat di titik nol tegangan. Beban yang berubah dalam hitungan detik memerlukan penyakelaran thyristor atau Static Var Generator.",
   "hint": "Bandingkan waktu gerak kontak mekanis dengan penyakelaran elektronik."
  }
 ],
 "3A.12": [
  {
   "type": "tf",
   "q": "Multimeter biasa sudah cukup untuk mengukur kandungan harmonisa pada instalasi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Multimeter — bahkan yang True RMS — hanya membaca nilai total, tidak bisa memisahkan tiap orde harmonisa. Diperlukan power quality analyzer yang melakukan analisis spektrum (FFT) dan menampilkan THD serta besaran tiap orde.",
   "hint": "Multimeter memberi satu angka; harmonisa adalah kumpulan banyak frekuensi."
  },
  {
   "type": "tf",
   "q": "Cara paling hemat mengatasi harmonisa biasanya menggabungkan pengurangan di sumber (misalnya reaktor saluran, VFD 18-pulsa) dengan filter, bukan langsung memasang filter aktif besar.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Filter aktif (AHF) mahal. Memasang reaktor saluran, memilih VFD multi-pulsa, dan filter pasif di titik tertentu sering sudah memenuhi IEEE 519 dengan biaya jauh lebih rendah.",
   "hint": "Lebih murah mencegah gangguan di sumbernya atau membersihkannya setelah menyebar?"
  }
 ],
 "3A.13": [
  {
   "type": "tf",
   "q": "Tahanan sambungan busbar dan bonding dalam orde miliohm dapat diukur dengan ohmmeter biasa.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Ohmmeter biasa tidak punya resolusi di bawah 0,1 Ω. Diperlukan micro-ohmmeter (ductor) yang menyuntikkan arus DC 10 A atau lebih dengan metode 4 kawat, sehingga tahanan 50 µΩ pun terbaca.",
   "hint": "Sambungan busbar yang baik hanya beberapa mikro-ohm — bisakah ohmmeter Anda membacanya?"
  },
  {
   "type": "tf",
   "q": "Laporan pengujian komisioning sebaiknya disimpan minimal 10 tahun sebagai acuan tren, penelusuran gangguan, perpanjangan SLO, dan klaim asuransi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Instalasi hidup 20–30 tahun. Nilai awal tahanan isolasi, impedansi lingkar, dan waktu trip RCD menjadi pembanding saat pengujian berkala; tanpa acuan, penurunan mutu tidak terlihat.",
   "hint": "Bagaimana mengetahui isolasi memburuk jika nilai awalnya tidak pernah dicatat?"
  }
 ],
 "3A.14": [
  {
   "type": "tf",
   "q": "Catatan komisioning perlu disimpan sedikitnya 10 tahun karena menjadi dasar penelusuran gangguan, klaim asuransi, dan penyelesaian sengketa.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Umur instalasi 20–30 tahun. Ketika terjadi kegagalan atau sengketa dengan kontraktor bertahun-tahun kemudian, catatan komisioninglah yang membuktikan kondisi awal instalasi.",
   "hint": "Siapa yang akan bertanya tentang kondisi awal instalasi lima tahun setelah serah terima?"
  },
  {
   "type": "tf",
   "q": "Komisioning yang baik menemukan sebagian besar masalah sebelum serah terima, sehingga biaya perbaikannya jauh lebih rendah daripada setelah gedung dihuni.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Studi menunjukkan komisioning formal menangkap 80–95% masalah. Memperbaiki sebelum serah terima biayanya sekitar sepersepuluh dari memperbaiki setelah penghuni masuk, karena tidak perlu mobilisasi ulang dan mengganggu operasi.",
   "hint": "Bayangkan mengganti kabel di ruang yang sudah berisi karyawan dan perabot."
  }
 ],
 "3A.15": [
  {
   "type": "tf",
   "q": "Lembaga yang menerbitkan SLO harus independen dari kontraktor yang memasang instalasi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Kontraktor yang memeriksa pekerjaannya sendiri akan bias. Prinsip kepatuhan menuntut pihak ketiga independen (LIT terakreditasi) yang memeriksa dan menerbitkan SLO.",
   "hint": "Bolehkah siswa menilai ujiannya sendiri?"
  },
  {
   "type": "tf",
   "q": "Kepatuhan pada PUIL selesai begitu instalasi lulus inspeksi pertama; perubahan instalasi di kemudian hari tidak perlu diperiksa lagi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Kepatuhan berlaku sepanjang umur instalasi: pemasangan, komisioning, inspeksi berkala, dan setiap modifikasi. Penambahan beban atau perubahan tata letak yang tidak diperiksa bisa membatalkan kelaikan.",
   "hint": "Instalasi yang laik hari ini, masihkah laik setelah ditambah tiga AC dan satu lift?"
  }
 ],
 "3A.16": [
  {
   "type": "tf",
   "q": "Lampu darurat boleh disuplai dari sirkuit penerangan biasa, karena baterainya akan mengambil alih saat listrik padam.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Lampu darurat harus punya suplai tersendiri (MCB khusus) dan baterai mandiri atau UPS/inverter sentral. Jika berbagi sirkuit, MCB yang trip akan mematikan keduanya sekaligus dan baterai lampu darurat mungkin tidak pernah terisi penuh.",
   "hint": "Apa yang terjadi jika MCB sirkuit bersama itu trip karena hubung singkat?"
  },
  {
   "type": "tf",
   "q": "Lampu darurat yang gagal saat diuji harus segera diperbaiki, karena penyebab umumnya baterai yang sudah tua atau driver yang rusak.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Gagal saat uji berarti gagal saat darurat sungguhan. Baterai lampu darurat biasanya bertahan 4–7 tahun. Ganti, uji ulang, dan jangan ditunda — ini menyangkut keselamatan jiwa saat evakuasi.",
   "hint": "Kapan lampu darurat benar-benar dibutuhkan, dan apa akibatnya jika saat itu mati?"
  }
 ],
 "3A.17": [
  {
   "type": "tf",
   "q": "Uji genset tanpa beban setiap bulan sudah cukup untuk memastikan genset sanggup memikul beban penuh saat listrik padam.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Uji tanpa beban tidak mengungkap kemampuan sebenarnya dan malah menyebabkan pengerakan silinder (glazing). Diperlukan uji load bank tahunan pada 80–100% kapasitas selama sekitar 2 jam untuk memastikan genset benar-benar sanggup.",
   "hint": "Mesin yang hanya dipanaskan tanpa pernah dibebani — apakah ototnya teruji?"
  },
  {
   "type": "tf",
   "q": "Sistem daya darurat perlu diuji ujung ke ujung minimal setahun sekali: mensimulasikan padam PLN, ATS berpindah, genset start, dan UPS menjaga beban selama peralihan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Uji per komponen tidak menangkap masalah integrasi. Uji black start penuh (standar NFPA 110) memastikan seluruh rantai bekerja berurutan, dari deteksi padam hingga beban stabil di genset.",
   "hint": "Genset bagus, ATS bagus, UPS bagus — tetapi apakah ketiganya sudah pernah bekerja bersama?"
  }
 ],
 "3A.18": [
  {
   "type": "tf",
   "q": "Pada instalasi gedung, kabel dari meter PLN masuk lebih dulu ke MCB pembatas daya sebelum ke panel distribusi utama internal.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. MCB pembatas di sisi PLN membatasi daya sesuai kontrak dan menjadi titik pemisah kewenangan: sebelum MCB adalah wilayah PLN, setelahnya tanggung jawab pelanggan.",
   "hint": "Di mana batas antara milik PLN dan milik pelanggan?"
  },
  {
   "type": "tf",
   "q": "Setelah gedung diserahterimakan, seluruh tanggung jawab keamanan instalasi berpindah ke kontraktor; pemilik tidak perlu merawatnya.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. UU 30/2009 menempatkan pemilik sebagai penanggung jawab instalasinya. Kebakaran akibat instalasi yang tidak dirawat menjadi tanggung jawab hukum pemilik, dan asuransi mensyaratkan catatan perawatan. Inspeksi berkala menjaga SLO tetap berlaku.",
   "hint": "Setelah rumah dibeli, siapa yang bertanggung jawab merawatnya?"
  }
 ],
 "3B.01": [
  {
   "type": "tf",
   "q": "Gardu pelanggan tegangan menengah harus memenuhi PUIL dan SPLN, serta diperiksa PLN sebelum diberi tegangan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. SPLN D3.002 dan D3.020 mengatur konstruksi gardu pelanggan. PLN memeriksa konstruksi dan setelan proteksi sebelum menyambungkan, karena gardu pelanggan terhubung langsung ke jaringan 20 kV milik PLN.",
   "hint": "Gardu pelanggan tersambung ke jaringan siapa, dan siapa yang menanggung akibat jika terjadi gangguan?"
  },
  {
   "type": "tf",
   "q": "Dengan perawatan yang benar, gardu pelanggan dapat beroperasi lebih dari 30 tahun, sehingga membandingkan biaya sepanjang umur pakai lebih tepat daripada sekadar harga beli termurah.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Trafo berumur 30–40 tahun bila minyaknya dirawat dan pembebanan di bawah 80%; switchgear modern 40 tahun lebih. Menghemat sedikit di awal dengan komponen murah sering berakhir dengan biaya perbaikan dan gangguan yang jauh lebih besar.",
   "hint": "Aset yang dipakai 30 tahun — apa yang lebih menentukan: harga beli atau biaya operasinya?"
  }
 ],
 "3B.02": [
  {
   "type": "tf",
   "q": "Setiap feeder di LVMDP industri wajib memiliki proteksi hubung singkat dan beban lebih; proteksi gangguan tanah ditambahkan pada feeder yang kritis.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. MCB/MCCB menggabungkan pengaman termal (beban lebih) dan magnetik (hubung singkat). Proteksi gangguan tanah bersifat tambahan, tetapi sangat dianjurkan untuk beban penting agar gangguan kecil ke tanah tidak berkembang jadi kebakaran.",
   "hint": "Tiga jenis gangguan apa yang harus ditangkap pengaman feeder?"
  },
  {
   "type": "tf",
   "q": "Menunda perawatan tahunan panel LVMDP industri lebih hemat karena biaya perawatan lebih besar daripada kerugian akibat panel rusak.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Kerugian berhenti produksi bisa mencapai puluhan hingga ratusan juta rupiah per jam, belum termasuk risiko keselamatan dan kerusakan ikutan. Shutdown terencana 8 jam setahun jauh lebih murah daripada gangguan tak terduga 1–3 hari.",
   "hint": "Bandingkan biaya satu hari perawatan terencana dengan satu hari pabrik berhenti mendadak."
  }
 ],
 "3B.03": [
  {
   "type": "tf",
   "q": "Silica gel pada pernapasan trafo menyerap uap air dari udara yang masuk saat minyak trafo menyusut, dan harus diganti ketika lebih dari separuhnya berubah warna.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Minyak trafo memuai saat panas dan menyusut saat dingin, sehingga udara keluar-masuk. Silica gel kering berwarna biru dan berubah merah muda saat jenuh. Silica gel yang jenuh membiarkan uap air masuk dan merusak isolasi.",
   "hint": "Mengapa trafo perlu bernapas, dan apa bahaya udara lembap bagi minyak isolasi?"
  },
  {
   "type": "tf",
   "q": "Dua trafo hanya boleh diparalel jika kelompok vektornya sama; kelompok vektor yang berbeda (misalnya Dyn5 dengan Dyn11) menimbulkan arus sirkulasi besar.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Kelompok vektor menyatakan pergeseran sudut fasa sekunder terhadap primer. Dyn5 dan Dyn11 berbeda 180°, sehingga saat diparalel tegangan sekundernya saling melawan dan menimbulkan arus sirkulasi seperti hubung singkat. Syarat paralel lainnya: rasio tegangan sama dan impedansi mirip.",
   "hint": "Apa arti angka pada kelompok vektor, dan apa yang terjadi jika dua sumber dengan sudut fasa berbeda disambung langsung?"
  }
 ],
 "3B.04": [
  {
   "type": "tf",
   "q": "Perpindahan sumber otomatis dengan transisi tertutup (closed transition) membuat beban tidak merasakan pemadaman, karena kedua sumber sempat paralel sesaat.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pada transisi terbuka ada celah 200–500 ms tanpa suplai. Pada transisi tertutup, sumber baru disinkronkan dulu lalu diparalel 20–100 ms sebelum sumber lama dilepas, sehingga beban sensitif tidak terganggu.",
   "hint": "Apa bedanya 'putus dulu baru sambung' dengan 'sambung dulu baru putus'?"
  },
  {
   "type": "tf",
   "q": "Sistem distribusi radial selalu menjadi pilihan terbaik untuk semua jenis fasilitas karena paling sederhana dan murah.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Tidak ada satu konfigurasi yang terbaik untuk semua. Radial murah dan cocok untuk beban biasa, tetapi rumah sakit atau pusat data memerlukan konfigurasi selektif primer atau ring agar satu gangguan tidak memadamkan seluruh beban. Pilihan menimbang biaya, keandalan, dan kebutuhan pengembangan.",
   "hint": "Apakah kebutuhan keandalan gudang sama dengan ruang operasi rumah sakit?"
  }
 ],
 "3B.05": [
  {
   "type": "tf",
   "q": "Motor yang dijalankan VFD lebih rentan mengalami kerusakan bantalan (bearing fluting) daripada motor yang dijalankan langsung dari jaringan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Tegangan mode bersama dari pulsa PWM VFD terkopel ke poros dan mengalir melalui bantalan ke tanah, mengikis alur bantalan (fluting). Penangkalnya: bantalan berisolasi di sisi non-drive dan sikat pembumian poros.",
   "hint": "Pulsa tegangan cepat dari VFD mencari jalan ke tanah — lewat mana jalannya di dalam motor?"
  },
  {
   "type": "tf",
   "q": "Mengganti motor lama dengan motor efisiensi tinggi (IE3 ke atas), menambah VFD, dan memilih ukuran yang tepat dapat menghemat 15–30% energi pada motor yang beroperasi ribuan jam per tahun.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Penghematannya berlipat: efisiensi motor lebih tinggi, VFD mengurangi daya saat beban rendah, dan ukuran yang pas menghindari motor bekerja pada beban parsial yang boros. Waktu balik modal umumnya 2–4 tahun.",
   "hint": "Motor pabrik menyala 5.000 jam setahun — berapa besar arti penghematan beberapa persen?"
  }
 ],
 "3B.06": [
  {
   "type": "tf",
   "q": "Motor magnet permanen (PMAC) sangat efisien, tetapi magnetnya bisa kehilangan kemagnetan secara permanen jika terlalu panas.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Magnet neodymium mulai kehilangan sifat magnetnya secara permanen di atas sekitar 150 °C terus-menerus (titik Curie sekitar 310 °C). Karena itu motor PMAC memerlukan pemantauan suhu dan penurunan beban saat panas.",
   "hint": "Apa yang terjadi pada magnet yang dipanaskan terlalu tinggi?"
  },
  {
   "type": "tf",
   "q": "Dalam memilih motor, harga termurah hampir selalu menghasilkan biaya total terendah.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Pemilihan motor menimbang jenis beban, lingkungan (berdebu, basah, berbahaya), siklus kerja, kelas efisiensi, dan anggaran. Motor termurah sering paling boros dan paling cepat rusak, sehingga biaya totalnya justru tertinggi.",
   "hint": "Motor dibeli sekali tetapi membayar listrik setiap hari selama belasan tahun."
  }
 ],
 "3B.07": [
  {
   "type": "tf",
   "q": "Fungsi auto-tune pada VFD mengukur parameter motor (tahanan stator, induktansi, inersia) agar model kendali vektornya akurat.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. VFD menyuntikkan sinyal uji dan mengukur parameter motor sebenarnya. Tanpa auto-tune, VFD memakai nilai perkiraan sehingga torsi dan pengaturan kecepatannya kurang optimal, terutama pada kecepatan rendah.",
   "hint": "Bagaimana VFD bisa mengendalikan motor dengan tepat jika tidak tahu 'karakter' motornya?"
  },
  {
   "type": "tf",
   "q": "Menurunkan kecepatan pompa sentrifugal 20% dengan VFD menghemat daya sekitar 20% juga.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Menurut hukum afinitas, daya sebanding dengan pangkat tiga kecepatan. Kecepatan 80% berarti daya (0,8)³ ≈ 51%, jadi hematnya sekitar 49% — jauh lebih besar dari 20%. Inilah sebabnya VFD sangat menguntungkan pada pompa dan kipas.",
   "hint": "Daya ∝ kecepatan³. Hitung 0,8 × 0,8 × 0,8."
  }
 ],
 "3B.08": [
  {
   "type": "tf",
   "q": "Pada starter tegangan tereduksi, torsi awal motor turun sebanding dengan kuadrat penurunan tegangan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. T ∝ V². Pada bintang-segitiga tegangan belitan menjadi V/√3, sehingga torsi tinggal 33%. Soft starter pada 50% tegangan memberi torsi 25%. Beban yang butuh torsi awal besar bisa gagal berputar (stall).",
   "hint": "Jika tegangan separuh, torsinya seperempat — mengapa?"
  },
  {
   "type": "tf",
   "q": "Soft starter dapat mengatur kecepatan motor secara terus-menerus seperti VFD.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Soft starter hanya mengatur sudut penyalaan selama proses start untuk mengurangi arus dan sentakan; setelah itu motor berjalan pada frekuensi jaringan 50 Hz. Pengaturan kecepatan memerlukan VFD yang mengubah frekuensi.",
   "hint": "Apa yang menentukan kecepatan motor induksi: tegangan atau frekuensi?"
  }
 ],
 "3B.09": [
  {
   "type": "tf",
   "q": "Kapasitor bank tanpa reaktor peredam dapat beresonansi dengan induktansi jaringan dan memperbesar harmonisa hingga berlipat-lipat.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Resonansi paralel LC pada orde ke-5 atau ke-7 dapat memperkuat THD 5–10 kali. Reaktor detuned (sekitar 7%) menggeser titik resonansi ke bawah orde harmonisa yang ada, sehingga kapasitor aman.",
   "hint": "Kapasitor + induktansi jaringan membentuk rangkaian apa, dan apa yang terjadi pada frekuensi tertentu?"
  },
  {
   "type": "tf",
   "q": "Mematuhi IEEE 519 paling hemat dicapai dengan memasang filter aktif besar di titik masuk, tanpa perlu memperbaiki sumber harmonisanya.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Filter aktif adalah solusi termahal. Mengurangi harmonisa di sumbernya — reaktor saluran, VFD 12/18-pulsa — dipadukan dengan filter pasif di titik yang tepat umumnya memenuhi IEEE 519 dengan biaya jauh lebih rendah.",
   "hint": "Lebih murah mengurangi sampah di sumbernya atau membangun pabrik pengolah sampah besar?"
  }
 ],
 "3B.10": [
  {
   "type": "tf",
   "q": "Pengendali kapasitor bank otomatis (APFC) modern dapat dihubungkan ke BMS atau SCADA melalui Modbus untuk pemantauan dan pengendalian jarak jauh.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. APFC modern menyediakan Modbus RTU/TCP sehingga faktor daya, langkah kapasitor yang aktif, dan alarm bisa dipantau dari sistem manajemen energi tanpa mendatangi panel.",
   "hint": "Bagaimana operator di ruang kontrol tahu berapa langkah kapasitor yang sedang aktif?"
  },
  {
   "type": "tf",
   "q": "Memasukkan perbaikan faktor daya sejak tahap desain lebih murah daripada memasangnya belakangan (retrofit) pada panel yang sudah beroperasi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pada desain baru, ruang panel, pengkabelan, dan pengendali sudah diperhitungkan. Retrofit memerlukan modifikasi panel yang ada dan waktu henti untuk pemasangan, sehingga biayanya sekitar 1,5–2 kali lipat.",
   "hint": "Mana yang lebih mudah: menyediakan ruang sejak awal atau mencari ruang di panel yang sudah penuh?"
  }
 ],
 "3B.11": [
  {
   "type": "tf",
   "q": "Filter harmonisa pasif dapat berinteraksi dengan kapasitor bank lain atau impedansi jaringan dan menimbulkan resonansi baru jika tidak dianalisis lebih dulu.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Filter pasif adalah rangkaian LC yang punya titik resonansinya sendiri. Tanpa analisis impedansi sistem, filter yang dimaksudkan meredam harmonisa justru bisa memperkuat orde lain.",
   "hint": "Menambah satu rangkaian LC ke sistem yang sudah punya rangkaian LC lain — apa yang bisa terjadi?"
  },
  {
   "type": "tf",
   "q": "Manfaat filter harmonisa hanya sebatas menghindari denda dari PLN.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Selain menghindari denda, filter memperpanjang umur kapasitor bank, mengurangi rugi dan panas trafo, mengurangi kesalahan meter, dan mencegah motor serta elektronik rusak lebih cepat. Manfaatnya berlapis.",
   "hint": "Ke mana harmonisa mengalir, dan komponen apa saja yang dilewatinya?"
  }
 ],
 "3B.12": [
  {
   "type": "tf",
   "q": "Sebagian besar energi listrik yang masuk ke kompresor udara berubah menjadi panas, sehingga pemulihan panas (heat recovery) dapat memanfaatkan 70–80% energi tersebut.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Sekitar 80–90% energi kompresor menjadi panas. Penukar panas dapat memanfaatkannya untuk air panas, pemanasan proses, atau chiller absorpsi, sehingga energi yang tadinya terbuang menjadi berguna.",
   "hint": "Sentuh tabung kompresor yang baru bekerja — ke mana energi listriknya pergi?"
  },
  {
   "type": "tf",
   "q": "Komisioning sistem HVAC yang benar dapat menghemat 10–30% energi dibandingkan membiarkan pengaturan pabrik (default) tanpa penyetelan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Komisioning memverifikasi kontrol, mengoptimalkan setpoint, dan memperbaiki urutan operasi. Untuk gedung lama, retro-commissioning memberi penghematan serupa dengan biaya yang relatif kecil.",
   "hint": "Apakah setelan pabrik chiller sudah pas untuk beban gedung Anda?"
  }
 ],
 "3B.13": [
  {
   "type": "tf",
   "q": "Rangkaian keselamatan mesin harus terpisah dari kendali produksi biasa, agar tetap berfungsi walaupun kendali produksi gagal.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Relai keselamatan atau safety PLC dipisahkan dari PLC produksi, dengan redundansi dan diagnosis mandiri (SIL/PL). Kegagalan program produksi tidak boleh melumpuhkan tombol darurat atau interlock pintu.",
   "hint": "Jika PLC produksi hang, apakah tombol darurat masih harus bekerja?"
  },
  {
   "type": "tf",
   "q": "Kepatuhan pada standar keselamatan mesin bersifat pilihan dan bisa dikorbankan bila anggaran proyek terbatas.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Keselamatan pekerja tidak bisa ditawar: ada tanggung jawab pidana dan perdata atas kelalaian, persyaratan asuransi, dan reputasi perusahaan. Kecelakaan satu kali biayanya jauh melampaui penghematan yang didapat.",
   "hint": "Berapa 'harga' satu tangan operator dibanding satu relai keselamatan?"
  }
 ],
 "3B.14": [
  {
   "type": "tf",
   "q": "Bekerja dalam keadaan bertegangan pada peralatan di atas 50 V harus dibenarkan secara tertulis bila sebenarnya peralatan bisa dipadamkan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. NFPA 70E menetapkan pemadaman sebagai pilihan utama. Kerja bertegangan hanya dibolehkan jika pemadaman justru menambah bahaya atau tidak mungkin dilakukan, dan itu harus didokumentasikan dengan izin kerja bertegangan.",
   "hint": "Apa alasan yang sah untuk tetap bekerja pada peralatan hidup?"
  },
  {
   "type": "tf",
   "q": "Memakai APD tahan busur api saja sudah cukup sebagai program pengelolaan arc flash.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. APD adalah lapisan terakhir. Program yang utuh mencakup studi arc flash, pengendalian rekayasa (misalnya relai lebih cepat), prosedur kerja, pelatihan, dan pemeliharaan peralatan. Satu taktik saja tidak memadai.",
   "hint": "Apa gunanya baju tahan api jika energi busur api jauh di atas kemampuan bajunya?"
  }
 ],
 "3B.15": [
  {
   "type": "tf",
   "q": "Sertifikat peralatan Ex harus diverifikasi cocok dengan zona, kelompok gas, dan kelas suhu saat pemasangan, lalu diinspeksi berkala dan didokumentasikan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Peralatan Ex hanya aman jika markanya sesuai zona dan gas di lokasi. Inspeksi berkala mengikuti IEC 60079-17, dan setiap modifikasi harus dicatat agar sertifikasinya tetap berlaku.",
   "hint": "Lampu Ex untuk zona 2 dipasang di zona 1 — apakah tetap aman?"
  },
  {
   "type": "tf",
   "q": "Di area berbahaya, pemasangan yang tidak sepenuhnya memenuhi standar Ex masih bisa diterima asalkan peralatan bekerja normal.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Di area berbahaya berlaku toleransi nol. Satu percikan kecil dapat memicu ledakan dahsyat (seperti kejadian BP Texas City dan Buncefield), dengan tanggung jawab pidana dan asuransi yang menolak klaim.",
   "hint": "Peralatan bekerja normal hari ini — tetapi apa yang terjadi saat ada kebocoran gas?"
  }
 ],
 "3B.16": [
  {
   "type": "tf",
   "q": "Perawatan pencegahan yang terlalu sering atau tidak tepat justru bisa merusak peralatan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Setiap pembongkaran membawa risiko kesalahan pemasangan dan 'kematian dini' (infant mortality) setelah dirakit ulang. Perawatan berbasis kondisi (PdM) menghindari pembongkaran yang tidak perlu.",
   "hint": "Apakah membongkar mesin yang sehat setiap bulan membuatnya lebih sehat?"
  },
  {
   "type": "tf",
   "q": "Perawatan kelas dunia hanya mengandalkan satu pendekatan, yaitu perawatan pencegahan terjadwal.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Praktik matang memadukan beberapa pendekatan: reaktif diminimalkan, pencegahan terjadwal untuk yang sederhana, prediktif berbasis kondisi untuk yang kritis, perawatan mandiri operator, dan budaya perbaikan berkelanjutan.",
   "hint": "Apakah trafo utama dan lampu koridor perlu strategi perawatan yang sama?"
  }
 ],
 "3B.17": [
  {
   "type": "tf",
   "q": "Termografi peralatan luar ruangan lebih akurat dilakukan pada malam atau pagi hari daripada siang terik.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pemanasan matahari mengacaukan pembacaan suhu permukaan, sehingga titik panas bisa tertutup atau tampak palsu. Untuk peralatan luar ruangan, waktu terbaik adalah pagi, malam, atau saat berawan.",
   "hint": "Apa yang membuat permukaan logam panas selain arus listrik?"
  },
  {
   "type": "tf",
   "q": "Termografi paling berguna bila dipadukan dengan metode lain seperti analisis getaran dan analisis gas terlarut, karena tiap metode melihat jenis kerusakan yang berbeda.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Termografi melihat gejala panas, analisis getaran melihat kerusakan mekanis, dan DGA melihat perubahan kimia di minyak trafo. Program keandalan yang matang memakai beberapa metode sekaligus.",
   "hint": "Bisakah kamera termal melihat bantalan yang mulai aus tetapi belum panas?"
  }
 ],
 "3B.18": [
  {
   "type": "tf",
   "q": "Analisis getaran dan termografi saling melengkapi karena mendeteksi jenis kerusakan yang berbeda.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Getaran menangkap ketidakseimbangan, misalignment, dan kerusakan bantalan sejak dini; termografi menangkap panas dari sambungan longgar, belitan, atau bantalan yang sudah parah. Keduanya bersama memberi gambaran kesehatan mesin yang lengkap.",
   "hint": "Kerusakan bantalan tahap awal terasa lewat apa lebih dulu: getaran atau panas?"
  },
  {
   "type": "tf",
   "q": "Siapa pun yang punya alat ukur getaran dapat langsung menganalisis kondisi mesin tanpa pelatihan khusus.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Analisis getaran memerlukan pelatihan dan pengalaman. ISO 18436 membagi kompetensi dalam empat kategori: Kategori I pengumpulan data, II analisis dan diagnosis, III–IV spesialis lanjut. Salah tafsir spektrum bisa berakibat mesin dibongkar tanpa perlu.",
   "hint": "Membaca spektrum getaran itu seperti membaca EKG — siapa yang boleh menafsirkannya?"
  }
 ],
 "3B.19": [
  {
   "type": "tf",
   "q": "Untuk peralatan kritis, perawatan berbasis kondisi lebih unggul daripada perawatan berbasis waktu.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Perawatan berbasis waktu mengganti komponen sesuai jadwal terlepas kondisinya — kadang terlalu dini, kadang terlambat. Perawatan berbasis kondisi mengganti saat data (PD, minyak, getaran) menunjukkan penurunan, sehingga umur aset lebih panjang dan biaya lebih rendah.",
   "hint": "Lebih baik mengganti ban mobil setiap 2 tahun atau saat kembangnya sudah tipis?"
  },
  {
   "type": "tf",
   "q": "Satu jenis pengujian saja, misalnya analisis minyak, sudah cukup untuk menilai kesehatan trafo secara menyeluruh.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Tidak ada satu uji yang mengungkap semuanya. Analisis minyak melihat kimia, partial discharge dan tan delta melihat isolasi, SFRA melihat deformasi belitan, termografi melihat panas. Penilaian menyeluruh memadukan semuanya.",
   "hint": "Apakah tes darah saja cukup untuk menyatakan seseorang sehat sepenuhnya?"
  }
 ],
 "3B.20": [
  {
   "type": "tf",
   "q": "Program perawatan panel industri sebaiknya dipandang sebagai investasi, bukan biaya, karena mencegah cedera busur api, kehilangan produksi, denda kepatuhan, dan penggantian dini.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Hasil dari program perawatan yang konsisten hampir selalu positif: kecelakaan yang tercegah, produksi yang tidak terhenti, dan peralatan yang berumur lebih panjang bernilai jauh melampaui biaya perawatannya.",
   "hint": "Hitung biaya satu insiden busur api: pengobatan, produksi berhenti, dan penggantian panel."
  }
 ],
 "3C.01": [
  {
   "type": "tf",
   "q": "Jalur SUTM 20 kV sebaiknya menghindari pepohonan tinggi, bangunan yang terlalu dekat, area berbahaya, dan penyeberangan sungai yang lebar.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Sentuhan pohon adalah penyebab gangguan terbesar SUTM. Bangunan yang dekat berisiko kebakaran, area berbahaya berisiko ledakan, dan bentang sungai yang panjang menuntut tiang dan andongan khusus. Survei jalur menentukan keandalan jaringan bertahun-tahun.",
   "hint": "Apa penyebab gangguan SUTM yang paling sering terjadi saat musim hujan dan angin?"
  },
  {
   "type": "tf",
   "q": "Konduktor yang umum dipakai PLN untuk SUTM adalah AAAC (paduan aluminium tanpa inti baja), sedangkan SKTM memakai kabel XLPE berisolasi yang ditanam.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. AAAC ringan, tahan korosi, dan kuat tariknya cukup untuk bentang tiang distribusi. SKTM (saluran kabel tegangan menengah) memakai kabel berisolasi XLPE 20 kV yang ditanam, biasanya di kota padat.",
   "hint": "SU berarti saluran udara, SK berarti saluran kabel — apa bedanya bahan penghantarnya?"
  }
 ],
 "3C.02": [
  {
   "type": "tf",
   "q": "Kabel pilin (twisted cable) pada SUTR sama sekali tidak bisa disadap secara ilegal karena berisolasi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Isolasi memang mempersulit, tetapi penyadapan tetap terjadi dengan klem penusuk isolasi atau bypass di meter. Karena itu SUTR tetap menjadi sasaran utama pemeriksaan P2TL.",
   "hint": "Isolasi menghalangi, tetapi bisakah ditembus dengan alat khusus?"
  },
  {
   "type": "tf",
   "q": "Gangguan pada SUTR berdampak langsung ke pelanggan, sehingga kecepatan respons regu pelayanan teknik menjadi ukuran kinerja penting di distribusi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. SUTR 400 V adalah jaringan yang langsung menyuplai rumah dan usaha kecil. Setiap gangguan langsung dirasakan pelanggan, sehingga waktu respons dan waktu pemulihan regu Yantek dipantau sebagai KPI bersama SAIDI/SAIFI.",
   "hint": "Siapa yang langsung merasakan jika SUTR putus: gardu induk atau rumah pelanggan?"
  }
 ],
 "3C.03": [
  {
   "type": "tf",
   "q": "Sebagian besar jaringan distribusi di Indonesia berkonfigurasi radial karena paling murah dan sederhana, sedangkan loop dan spindle dipakai di kawasan perkotaan yang padat.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Radial cocok untuk daerah pedesaan dan pinggiran karena biaya rendah. Kawasan komersial padat memakai loop atau spindle agar beban dapat dipindahkan ke penyulang lain saat ada gangguan, dan pelanggan premium (mal, rumah sakit) dilayani spot network.",
   "hint": "Mengapa jaringan di sawah dan jaringan di pusat kota tidak dibangun dengan cara yang sama?"
  },
  {
   "type": "tf",
   "q": "Pada konfigurasi radial, gangguan di ujung penyulang dapat dipulihkan cepat dengan memindahkan beban ke penyulang tetangga.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Ciri radial adalah satu jalur suplai tanpa alternatif; gangguan memadamkan semua beban di hilirnya sampai diperbaiki. Pemindahan beban ke penyulang tetangga memerlukan titik tie (loop) atau gardu hubung (spindle).",
   "hint": "Radial seperti jalan buntu — kalau tertutup di tengah, adakah jalan lain?"
  }
 ],
 "3C.04": [
  {
   "type": "tf",
   "q": "Recloser adalah pemutus yang otomatis menutup kembali setelah trip, sedangkan sectionalizer menghitung operasi recloser dan membuka saat jaringan tidak bertegangan untuk mengisolasi seksi yang terganggu.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Sekitar 80% gangguan SUTM bersifat sementara (ranting, burung), sehingga recloser memulihkan pasokan dalam hitungan detik. Sectionalizer tidak mampu memutus arus gangguan; ia membuka saat jaringan mati agar recloser berikutnya hanya menyuplai seksi yang sehat.",
   "hint": "Mana yang bisa memutus arus gangguan: recloser atau sectionalizer?"
  },
  {
   "type": "tf",
   "q": "LBS (Load Break Switch) mampu memutus arus hubung singkat seperti halnya recloser.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. LBS hanya sanggup memutus arus beban normal, bukan arus gangguan. Untuk memutus arus hubung singkat diperlukan pemutus tenaga (PMT) atau recloser. Membuka LBS saat gangguan masih berlangsung sangat berbahaya.",
   "hint": "Perhatikan namanya: 'load break' — arus apa yang boleh diputusnya?"
  }
 ],
 "3C.05": [
  {
   "type": "tf",
   "q": "Gardu cantol memakai satu tiang dan umumnya untuk trafo kecil (sampai sekitar 100 kVA), sedangkan gardu portal memakai dua tiang untuk trafo yang lebih besar.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Gardu cantol menggantung trafo kecil pada satu tiang, cocok untuk beban ringan. Gardu portal berkerangka H di dua tiang menampung trafo hingga sekitar 400 kVA. Trafo yang lebih besar lagi ditempatkan di gardu beton atau kios.",
   "hint": "Berapa berat trafo yang sanggup dipikul satu tiang?"
  },
  {
   "type": "tf",
   "q": "Kerusakan trafo pada satu gardu distribusi hanya memadamkan satu rumah.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Satu gardu distribusi melayani puluhan hingga ratusan pelanggan di hilir SUTR-nya. Kerusakan trafo memadamkan semuanya sampai trafo diganti atau beban dipindahkan, sehingga gardu menjadi titik kritis keandalan dan prioritas perawatan.",
   "hint": "Hitung berapa rumah yang tersambung ke satu trafo 160 kVA."
  }
 ],
 "3C.06": [
  {
   "type": "tf",
   "q": "Tap changer pada trafo distribusi umumnya berjenis off-load, sehingga posisi tap hanya boleh diubah saat trafo tidak bertegangan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Trafo distribusi memakai tap changer tanpa beban dengan langkah ±2,5% (biasanya 5 posisi). Mengubah tap dalam keadaan bertegangan menimbulkan busur api di dalam tangki. Tap changer berbeban (OLTC) hanya ada di trafo besar gardu induk.",
   "hint": "Apa yang terjadi jika kontak tap digeser saat arus masih mengalir di belitan?"
  },
  {
   "type": "tf",
   "q": "Karena jumlahnya ribuan per unit pelaksana, trafo distribusi perlu dikelola sebagai portofolio aset dengan prioritas penggantian berdasarkan kondisi dan umur.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Satu UP3 dapat mengelola lebih dari seribu gardu. Tidak semua bisa diganti sekaligus, sehingga penilaian kondisi (pembebanan, suhu, uji minyak) menentukan mana yang diganti lebih dulu.",
   "hint": "Dengan anggaran terbatas, bagaimana memilih trafo mana yang diganti tahun ini?"
  }
 ],
 "3C.07": [
  {
   "type": "tf",
   "q": "Pada PHB-TR gardu distribusi, setiap jurusan SUTR dilindungi sekering NH tersendiri sehingga gangguan di satu jurusan tidak memadamkan jurusan lain.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Panel hubung bagi tegangan rendah membagi keluaran trafo menjadi beberapa jurusan, masing-masing dengan sekering NH. Gangguan di satu jurusan hanya memutus sekeringnya sendiri.",
   "hint": "Apa fungsi membagi keluaran trafo menjadi beberapa jurusan?"
  },
  {
   "type": "tf",
   "q": "Kerusakan PHB-TR hanya berdampak kecil karena hanya satu jurusan yang terganggu.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. PHB-TR adalah titik tunggal tempat seluruh keluaran trafo dibagi. Kerusakan pada bagian utamanya (saklar utama atau busbar) memadamkan semua jurusan sekaligus, sehingga mutu komponen dan perawatannya sangat menentukan.",
   "hint": "Di mana letak PHB-TR dalam rantai: sebelum atau sesudah percabangan jurusan?"
  }
 ],
 "3C.08": [
  {
   "type": "tf",
   "q": "ACSR memiliki inti baja sehingga kuat tariknya tinggi, sedangkan AAAC seluruhnya paduan aluminium sehingga lebih ringan dan lebih tahan korosi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Inti baja ACSR cocok untuk bentang panjang yang butuh kekuatan tarik besar. AAAC tanpa baja lebih ringan, tidak berkarat, dan konduktivitasnya baik, sehingga banyak dipakai untuk SUTM.",
   "hint": "Apa yang diberikan inti baja, dan apa kelemahannya di daerah pantai?"
  },
  {
   "type": "tf",
   "q": "Memilih ukuran penghantar hanya perlu memperhatikan kuat hantar arusnya.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Selain KHA, pemilihan penghantar menimbang jatuh tegangan sepanjang jaringan, kekuatan mekanis untuk bentang dan angin, serta biaya sepanjang umur. Penghantar yang terlalu kecil menyebabkan tegangan ujung rendah walaupun arusnya masih di bawah KHA.",
   "hint": "Penyulang 10 km dengan arus aman — apakah tegangan di ujungnya pasti aman?"
  }
 ],
 "3C.09": [
  {
   "type": "tf",
   "q": "Andongan (sag) konduktor bertambah saat suhu naik, sehingga jarak bebas ke tanah harus dihitung pada kondisi konduktor paling panas.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Konduktor memuai saat panas karena arus tinggi dan terik matahari, sehingga melendut lebih rendah. Tarikan (tension) saat stringing disetel agar pada suhu maksimum jarak bebas masih terpenuhi, dan pada suhu terendah tarikannya tidak melampaui batas tiang.",
   "hint": "Kapan kawat paling kendur: pagi yang dingin atau siang yang terik dengan beban penuh?"
  }
 ],
 "3C.10": [
  {
   "type": "tf",
   "q": "Sambungan (joint) adalah titik terlemah kabel tanah XLPE, sehingga kebersihan, keahlian penyambung, dan pengujian setelah pemasangan sangat menentukan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Sebagian besar kegagalan kabel tanah terjadi di sambungan dan terminasi, bukan di badan kabel. Debu, kelembapan, atau pengupasan yang salah menimbulkan partial discharge yang perlahan merusak isolasi. Uji VLF/PD setelah pemasangan memastikan mutunya.",
   "hint": "Bagian mana dari kabel yang dikerjakan dengan tangan di lapangan?"
  }
 ],
 "3C.11": [
  {
   "type": "tf",
   "q": "Duct bank dan manhole adalah infrastruktur sipil berumur puluhan tahun yang memungkinkan kabel diganti tanpa menggali jalan lagi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pipa yang dibungkus beton dan manhole di titik tarik/sambung bertahan 50 tahun lebih. Saat kabel harus diganti atau ditambah, cukup ditarik melalui duct yang ada tanpa membongkar jalan.",
   "hint": "Apa yang paling mahal saat mengganti kabel tanah: kabelnya atau menggali jalannya?"
  },
  {
   "type": "tf",
   "q": "Meskipun biaya bangunnya 5–10 kali saluran udara, jaringan bawah tanah dipilih di kawasan perkotaan karena lebih andal, tidak terganggu pohon dan kendaraan, dan lebih rapi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Jaringan bawah tanah kebal cuaca, tidak tersentuh pohon atau tertabrak kendaraan, dan tidak merusak pemandangan. Untuk kawasan premium, keandalan dan estetika itu sepadan dengan biaya awal yang jauh lebih tinggi.",
   "hint": "Apa saja penyebab gangguan saluran udara yang tidak dialami kabel tanah?"
  }
 ],
 "3C.12": [
  {
   "type": "tf",
   "q": "Menurut UU 30/2009, menggunakan tenaga listrik yang bukan haknya secara melawan hukum adalah tindak pidana dengan ancaman penjara hingga 7 tahun dan denda hingga Rp 2,5 miliar.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pasal 51 ayat (3) UU 30/2009 mengatur ancaman itu. Inilah dasar hukum yang membuat P2TL bukan sekadar urusan tagihan, melainkan penegakan hukum.",
   "hint": "Pencurian listrik dianggap pelanggaran perdata atau pidana?"
  },
  {
   "type": "tf",
   "q": "Petugas P2TL boleh memeriksa instalasi pelanggan tanpa surat tugas dan tanpa tanda pengenal, asalkan ada kecurigaan kuat.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Pemeriksaan harus dilakukan petugas bersurat tugas dan bertanda pengenal, mengikuti prosedur, dan hasilnya dituangkan dalam berita acara yang ditandatangani. Tanpa itu, temuannya cacat hukum dan PLN bisa digugat balik.",
   "hint": "Apa yang membuat temuan P2TL sah di mata hukum?"
  }
 ],
 "3C.13": [
  {
   "type": "tf",
   "q": "Pemeriksaan P2TL memadukan pengamatan visual (segel, kabel, meter), pengukuran arus dan tegangan, serta alat deteksi seperti pendeteksi medan magnet dan pembanding beban.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Segel yang rusak, kabel tambahan, atau meter yang tidak berputar saat beban menyala adalah tanda awal. Pengukuran membandingkan arus masuk dengan yang tercatat meter, dan alat deteksi menemukan magnet atau rangkaian bypass tersembunyi.",
   "hint": "Meter menunjukkan 0 A padahal AC menyala — apa yang harus dicurigai?"
  },
  {
   "type": "tf",
   "q": "Keberhasilan P2TL cukup diukur dari jumlah pelanggan yang ditindak.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Ukurannya berlapis: tingkat deteksi yang tepat sasaran, energi dan rupiah yang terpulihkan, penurunan susut pada penyulang, dan tidak terulangnya pelanggaran. Menindak banyak pelanggan yang ternyata tidak bersalah justru merugikan.",
   "hint": "Apa gunanya banyak penindakan jika susut jaringan tidak turun?"
  }
 ],
 "3C.14": [
  {
   "type": "tf",
   "q": "Meter elektronik modern mencatat kejadian seperti pembukaan tutup, medan magnet, dan pembalikan arus, sehingga modus pencurian yang dulu tak terlihat kini terekam.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Smart meter menyimpan log ratusan jenis kejadian (tamper event) dengan stempel waktu, dan firmware-nya terenkripsi. Data ini menjadi bukti dan bahan analisis pola pencurian.",
   "hint": "Apa yang tidak bisa dilakukan meter mekanis lama tetapi bisa dilakukan meter elektronik?"
  },
  {
   "type": "tf",
   "q": "Petugas P2TL perlu mengenali berbagai modus pencurian — bypass meter, magnet, sadapan langsung, dan manipulasi CT — karena modusnya terus berkembang.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pelaku selalu mencari cara baru mengakali meter. Pelatihan berkala tentang modus terbaru dan berbagi temuan antar tim membuat deteksi tetap efektif.",
   "hint": "Jika petugas hanya tahu modus lima tahun lalu, apa yang akan terlewat?"
  }
 ],
 "3C.15": [
  {
   "type": "tf",
   "q": "Berita Acara P2TL adalah dokumen hukum, sehingga penyusunan yang asal-asalan dapat membuat kasus gugur di pengadilan dan PLN digugat balik.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. BA memuat identitas, temuan, foto, saksi, dan tanda tangan. Kekurangan detail atau prosedur yang terlewat menjadi celah bagi pelanggan untuk membatalkan tagihan susulan atau menuntut PLN.",
   "hint": "Dokumen apa yang akan diperiksa hakim jika pelanggan menggugat?"
  },
  {
   "type": "tf",
   "q": "Tagihan susulan P2TL dihitung berdasarkan golongan pelanggaran dan daya tersambung, bukan ditentukan sesuka petugas di lapangan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Perhitungan tagihan susulan mengikuti rumus baku per golongan pelanggaran (P1–P4) dengan variabel daya dan tarif, sehingga hasilnya dapat diperiksa ulang dan dipertanggungjawabkan.",
   "hint": "Mengapa perhitungan harus memakai rumus baku, bukan perkiraan?"
  }
 ],
 "3C.16": [
  {
   "type": "tf",
   "q": "Penanganan pencurian listrik memerlukan kerja sama PLN dengan kepolisian, kejaksaan, dan pengadilan, karena PLN sendiri tidak berwenang memidana.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. PLN berwenang memeriksa, memutus, dan menagih susulan; proses pidana adalah kewenangan aparat penegak hukum. Koordinasi yang baik membuat kasus besar bisa dilanjutkan ke ranah pidana.",
   "hint": "Siapa yang berwenang menahan pelaku: petugas PLN atau polisi?"
  },
  {
   "type": "tf",
   "q": "Semua kasus P2TL, sekecil apa pun, wajib dibawa ke proses pidana.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Sebagian besar kasus diselesaikan secara administratif melalui tagihan susulan dan perbaikan instalasi. Proses pidana ditempuh untuk kasus besar, berulang, atau yang melibatkan pihak ketiga yang mengorganisir pencurian.",
   "hint": "Apakah setiap pelanggaran kecil layak menyita waktu pengadilan?"
  }
 ],
 "3C.17": [
  {
   "type": "tf",
   "q": "kWh meter adalah satu-satunya titik transaksi energi antara PLN dan pelanggan, sehingga akurasi dan ketahanannya terhadap manipulasi sangat menentukan pendapatan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Semua tagihan berasal dari angka meter. Kesalahan akurasi berarti kerugian atau sengketa, dan meter yang mudah dimanipulasi berarti pencurian. Karena itu meter harus bermutu, diuji, dan disegel.",
   "hint": "Dari mana angka tagihan listrik berasal?"
  },
  {
   "type": "tf",
   "q": "kWh meter 3 fasa pelanggan besar selalu mengukur arus secara langsung tanpa trafo arus.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Untuk arus di atas sekitar 100 A, meter tidak sanggup dilewati arus langsung; dipakai pengukuran tidak langsung melalui trafo arus (CT), dan untuk tegangan menengah juga trafo tegangan (PT). Rasio CT/PT harus diprogram di meter agar energinya benar.",
   "hint": "Bisakah kawat meter kecil dilewati arus 400 A?"
  }
 ],
 "3C.18": [
  {
   "type": "tf",
   "q": "CT untuk metering harus berkelas akurasi tinggi (misalnya 0,5 atau 0,2S) dan bebannya (burden) tidak boleh melebihi rating agar kesalahan pengukuran tetap kecil.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Kelas 0,2S berarti kesalahan ≤ 0,2% bahkan pada arus rendah. Burden yang terlalu besar (kabel sekunder panjang, banyak alat) membuat CT jenuh dan membaca lebih rendah dari sebenarnya.",
   "hint": "Apa yang terjadi pada akurasi CT jika kabel sekundernya diperpanjang jauh?"
  },
  {
   "type": "tf",
   "q": "Kesalahan CT metering sebesar 1% pada pelanggan industri 1 MVA hanya berdampak kecil pada pendapatan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Pada pelanggan 1 MVA, kesalahan 1% berarti sekitar 7.000 kWh per bulan atau lebih dari Rp 10 juta yang tidak tertagih — setiap bulan, bertahun-tahun. Pada pelanggan besar, akurasi metering adalah uang dalam jumlah besar.",
   "hint": "1% dari 1 MW selama 720 jam sebulan sama dengan berapa kWh?"
  }
 ],
 "3C.19": [
  {
   "type": "tf",
   "q": "AMR hanya membaca meter dari jarak jauh, sedangkan AMI berkomunikasi dua arah sehingga bisa mengirim data interval, memutus, dan menyambung dari jauh.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. AMR (automatic meter reading) menggantikan pencatat meter. AMI (advanced metering infrastructure) adalah platform dua arah: data per interval, deteksi tamper, pemutusan jarak jauh, dan dasar untuk demand response.",
   "hint": "Apa yang bisa dilakukan AMI tetapi tidak bisa dilakukan AMR?"
  },
  {
   "type": "tf",
   "q": "Manfaat AMI hanya menghemat biaya pencatat meter.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Penghematan pencatat meter hanya salah satunya. AMI juga meningkatkan akurasi tagihan, mendeteksi pencurian dari pola data, mempercepat deteksi padam, dan menjadi fondasi smart grid dan demand response.",
   "hint": "Data konsumsi per 15 menit dari seluruh pelanggan — apa saja yang bisa dianalisis darinya?"
  }
 ],
 "3C.20": [
  {
   "type": "tf",
   "q": "Energy balance membandingkan energi yang keluar dari trafo atau penyulang dengan total energi yang tertagih; selisih yang jauh lebih besar dari susut teknis menandakan kemungkinan pencurian.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Susut teknis (I²R, rugi trafo) bisa dihitung. Jika selisih yang terukur jauh di atas itu, ada susut non-teknis: pencurian, meter rusak, atau kesalahan data pelanggan. Ini cara menarget P2TL dengan data, bukan menebak.",
   "hint": "Trafo mengeluarkan 100 MWh, meter pelanggan menjumlah 80 MWh — ke mana 20 MWh sisanya?"
  },
  {
   "type": "tf",
   "q": "Menarget pemeriksaan P2TL berdasarkan analisis data lebih efisien daripada kunjungan acak ke lapangan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Kunjungan acak menghabiskan waktu pada pelanggan yang jujur. Analisis energy balance dan pola konsumsi memprioritaskan pelanggan yang datanya janggal, sehingga tingkat keberhasilan (hit rate) tim lapangan jauh lebih tinggi.",
   "hint": "Dengan 10 regu dan 10.000 pelanggan, bagaimana memilih siapa yang dikunjungi?"
  }
 ],
 "3C.21": [
  {
   "type": "tf",
   "q": "Kualitas data master pelanggan menentukan mutu penagihan, dispatching gangguan, dan penargetan P2TL, sehingga perlu dijaga terus-menerus.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Alamat yang salah membuat regu gangguan tersesat, daya yang tidak sesuai membuat tagihan keliru, dan gardu yang salah tercatat mengacaukan energy balance. Data yang buruk menghasilkan analisis yang buruk.",
   "hint": "Apa yang terjadi pada energy balance jika 50 pelanggan tercatat di gardu yang salah?"
  },
  {
   "type": "tf",
   "q": "Sistem pelanggan PLN yang berbeda (aplikasi pelayanan, meter AMI, aplikasi seluler pelanggan) bekerja paling baik bila datanya terintegrasi, bukan terpisah-pisah.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Integrasi membuat satu perubahan (misalnya tambah daya) langsung tercermin di penagihan, meter, dan aplikasi pelanggan. Data yang terpisah menimbulkan perbedaan angka antar sistem dan keluhan pelanggan.",
   "hint": "Pelanggan naik daya lewat aplikasi — sistem mana saja yang harus tahu?"
  }
 ],
 "3C.22": [
  {
   "type": "tf",
   "q": "Dispatcher distribusi adalah pusat kendali real-time yang memutuskan manuver jaringan dan penugasan regu berdasarkan data SCADA dan laporan pelanggan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Dispatcher bekerja 24 jam memantau SCADA, menerima laporan gangguan, memutuskan manuver isolasi, dan mengirim regu. Keputusan yang salah bisa memperluas padam, sehingga pelatihan dan SOP-nya ketat.",
   "hint": "Siapa yang memutuskan penyulang mana yang dibuka saat ada gangguan?"
  },
  {
   "type": "tf",
   "q": "Dalam prioritas penanganan gangguan, rumah sakit dan fasilitas umum vital didahulukan daripada pelanggan biasa.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Prioritas mengikuti dampak: fasilitas yang menyangkut keselamatan jiwa dan layanan publik didahulukan, lalu jumlah pelanggan yang terdampak. Karena itu daftar pelanggan prioritas harus akurat.",
   "hint": "Dua laporan masuk bersamaan: rumah sakit dan kompleks pertokoan — mana yang dikerjakan dulu?"
  }
 ],
 "3C.23": [
  {
   "type": "tf",
   "q": "Setiap gangguan JTM sebaiknya dianalisis akar penyebabnya agar tindakan pencegahan tepat — misalnya pemangkasan pohon, pemasangan pelindung burung, atau penggantian isolator tua.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Memperbaiki gangguan tanpa menghilangkan penyebabnya berarti gangguan yang sama akan berulang. Analisis akar penyebab yang sistematis menurunkan SAIDI dari waktu ke waktu.",
   "hint": "Sekering diganti tetapi pohonnya tetap menempel di kawat — apa yang terjadi minggu depan?"
  },
  {
   "type": "tf",
   "q": "Kecepatan memulihkan gangguan adalah satu-satunya hal yang penting; mencari penyebabnya bisa diabaikan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Kecepatan pemulihan penting untuk pelanggan saat itu, tetapi tanpa mencari penyebab dan mencegahnya, gangguan berulang dan SAIDI tidak membaik. Keduanya harus berjalan: pulihkan cepat, lalu cegah terulang.",
   "hint": "Apa bedanya memadamkan api dengan mencegah kebakaran?"
  }
 ],
 "3C.24": [
  {
   "type": "tf",
   "q": "Pelanggan baru hanya dapat dinyalakan setelah instalasinya memiliki SLO dari lembaga inspeksi teknik dan biaya penyambungan dilunasi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. SLO memastikan instalasi pelanggan laik dan aman sebelum disambung ke jaringan. Biaya penyambungan dan jaminan langganan diselesaikan sebelum petugas memasang meter dan menyalakan.",
   "hint": "Apa yang menjamin instalasi rumah baru tidak membahayakan jaringan dan penghuninya?"
  },
  {
   "type": "tf",
   "q": "Kualitas layanan pasang baru tidak memengaruhi citra PLN karena pelanggan tidak punya pilihan lain.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Pasang baru adalah kesan pertama pelanggan terhadap PLN. Proses yang lambat dan berbelit menimbulkan keluhan dan citra buruk, sementara layanan digital yang cepat dengan SLA yang jelas membangun kepercayaan.",
   "hint": "Meski tak bisa pindah penyedia, bisakah pelanggan mengeluh ke publik?"
  }
 ],
 "3C.25": [
  {
   "type": "tf",
   "q": "Sambungan sementara untuk acara atau konstruksi diberikan dengan jangka waktu terbatas, jaminan, dan pemantauan, karena instalasinya bersifat tidak permanen.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Instalasi sementara berisiko lebih tinggi (kabel di tanah, beban tidak tetap), sehingga PLN mensyaratkan prosedur khusus: jangka waktu jelas, uang jaminan, dan pemeriksaan agar tidak berubah menjadi sambungan permanen ilegal.",
   "hint": "Apa risiko jika sambungan 'sementara' dibiarkan bertahun-tahun?"
  },
  {
   "type": "tf",
   "q": "Sambungan sementara boleh dipasang tanpa pengaman karena hanya dipakai sebentar.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Justru instalasi sementara wajib berpengaman lengkap (MCB, RCD) karena kondisinya lebih berisiko dan dipakai banyak orang, misalnya di acara publik. Durasi singkat tidak mengurangi bahaya listrik.",
   "hint": "Apakah sengatan listrik di panggung acara kurang berbahaya karena acaranya cuma sehari?"
  }
 ],
 "3C.26": [
  {
   "type": "tf",
   "q": "Regu Yantek adalah wajah PLN di lapangan; sikap dan keterampilan mereka saat menangani gangguan langsung membentuk citra PLN di mata pelanggan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pelanggan menilai PLN dari petugas yang datang ke rumahnya. Penampilan rapi, sopan, cakap, dan bekerja aman menghasilkan kesan positif; sebaliknya satu pengalaman buruk diingat bertahun-tahun.",
   "hint": "Petugas PLN mana yang paling sering bertatap muka dengan pelanggan?"
  },
  {
   "type": "tf",
   "q": "Kinerja regu Yantek diukur antara lain dari waktu respons dan waktu pemulihan gangguan, yang berkontribusi pada SAIDI dan SAIFI unit.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Waktu dari laporan sampai petugas tiba (respons) dan sampai listrik menyala kembali (pemulihan) dicatat untuk setiap gangguan, lalu diakumulasi menjadi indeks keandalan unit.",
   "hint": "Angka apa yang dicatat sejak pelanggan melapor sampai listriknya menyala lagi?"
  }
 ],
 "3C.27": [
  {
   "type": "tf",
   "q": "Keluhan teknis pelanggan sebaiknya ditangani dengan mendengarkan, memverifikasi di lapangan, menjelaskan penyebabnya, dan menindaklanjuti sampai tuntas.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pelanggan yang keluhannya didengar dan dijelaskan dengan jujur — meski penyebabnya di instalasi pelanggan sendiri — cenderung puas. Yang membuat marah adalah dibiarkan tanpa kejelasan.",
   "hint": "Apa yang paling diinginkan pelanggan yang tegangannya sering turun: janji atau penjelasan?"
  },
  {
   "type": "tf",
   "q": "Karena PLN adalah penyedia tunggal, mutu layanan pelanggan tidak perlu diperbaiki.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Pelanggan kini punya alternatif seperti PLTS atap dan genset, dan keluhan cepat menyebar lewat media sosial. Mutu layanan memengaruhi kepercayaan publik, dukungan regulator, dan pendapatan jangka panjang.",
   "hint": "Pelanggan kecewa memasang PLTS atap — apa dampaknya pada penjualan PLN?"
  }
 ],
 "3C.28": [
  {
   "type": "tf",
   "q": "Patroli jaringan yang rutin menemukan kerusakan kecil (isolator retak, pohon mendekat, tiang miring) sebelum berkembang menjadi gangguan, sehingga lebih hemat daripada perbaikan darurat.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Perbaikan terjadwal dari hasil patroli biayanya kecil dan tidak memadamkan pelanggan secara mendadak. Gangguan darurat memerlukan mobilisasi cepat, lembur, dan menaikkan SAIDI.",
   "hint": "Lebih murah memangkas ranting hari ini atau mengganti isolator pecah tengah malam?"
  },
  {
   "type": "tf",
   "q": "Patroli jaringan modern hanya mengandalkan mata petugas tanpa alat bantu.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Patroli kini dibantu kamera termal untuk sambungan panas, drone untuk tiang tinggi dan bentang sungai, aplikasi seluler untuk mencatat temuan bergeolokasi, dan data SCADA untuk mengarahkan patroli ke seksi yang sering terganggu.",
   "hint": "Bagaimana memeriksa sambungan di puncak tiang 12 meter tanpa memanjat?"
  }
 ],
 "3C.29": [
  {
   "type": "tf",
   "q": "Praktikum P2TL melatih keterampilan teknis, ketelitian hukum, dan komunikasi dengan pelanggan sekaligus, karena ketiganya dibutuhkan di lapangan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Petugas P2TL harus bisa mengukur dan mengenali modus (teknis), menyusun berita acara yang sah (hukum), dan menghadapi pelanggan yang tegang dengan sopan (komunikasi). Kelemahan di salah satunya membuat pemeriksaan gagal.",
   "hint": "Petugas yang mahir mengukur tetapi kasar kepada pelanggan — apa risikonya?"
  },
  {
   "type": "tf",
   "q": "Dalam praktikum P2TL, etika dan sikap hormat kepada pelanggan boleh dikesampingkan demi menemukan pelanggaran.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Petugas P2TL mewakili PLN dan bekerja di ranah hukum. Sikap arogan atau melanggar prosedur merusak citra PLN dan membuat temuan cacat hukum. Pemeriksaan yang tegas tetap harus santun dan sesuai aturan.",
   "hint": "Temuan yang benar tetapi diperoleh dengan cara melanggar prosedur — apakah sah?"
  }
 ],
 "3D.01": [
  {
   "type": "tf",
   "q": "Sistem transmisi 150 kV dan 500 kV menghubungkan pembangkit besar ke pusat beban; di Jawa-Bali, jaringan 500 kV menjadi tulang punggung interkoneksi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pembangkit besar jauh dari kota, sehingga energinya disalurkan pada tegangan tinggi agar rugi kecil. Jawa-Bali terhubung dalam satu sistem 500 kV, sedangkan Sumatra dan pulau lain membangun jaringan sendiri secara bertahap.",
   "hint": "Mengapa energi dari PLTU di pantai harus dinaikkan tegangannya sebelum dikirim ke kota?"
  },
  {
   "type": "tf",
   "q": "Perancangan saluran transmisi hanya urusan kelistrikan; aspek mekanis tower dan pondasi sipil tidak berpengaruh.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Transmisi adalah pekerjaan multidisiplin: kekuatan tower terhadap angin dan gempa, pondasi sipil, jarak bebas dan isolasi listrik, korona, serta proteksi dan SCADA. Tower yang roboh memadamkan wilayah luas.",
   "hint": "Apa yang menahan konduktor 500 kV agar tidak jatuh saat badai?"
  }
 ],
 "3D.02": [
  {
   "type": "tf",
   "q": "OPGW adalah kawat tanah di puncak tower yang di dalamnya terdapat serat optik, sehingga sekaligus melindungi dari petir dan menyalurkan komunikasi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Optical Ground Wire menggantikan kawat tanah biasa. Selain menangkap sambaran petir, serat optik di dalamnya membawa sinyal proteksi (teleproteksi), SCADA, dan komunikasi antar gardu induk.",
   "hint": "Kawat paling atas di tower — apa dua fungsinya sekaligus?"
  },
  {
   "type": "tf",
   "q": "Jumlah piringan isolator pada satu rentengan sama untuk 150 kV dan 500 kV.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Makin tinggi tegangan, makin panjang jarak isolasi yang dibutuhkan, sehingga makin banyak piringan: sekitar 9–12 piringan untuk 150 kV dan 24–30 piringan untuk 500 kV, tergantung tingkat polusi.",
   "hint": "Mana yang butuh jarak isolasi lebih panjang: 150 kV atau 500 kV?"
  }
 ],
 "3D.03": [
  {
   "type": "tf",
   "q": "Kabel tanah tegangan tinggi XLPE memerlukan uji partial discharge atau uji VLF setelah pemasangan karena cacat kecil pada sambungan tidak terlihat mata.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Cacat sekecil rongga udara di sambungan menghasilkan partial discharge yang perlahan menggerus isolasi hingga gagal bertahun-tahun kemudian. Pengujian setelah pemasangan menangkapnya sebelum kabel diberi tegangan.",
   "hint": "Bagaimana menemukan gelembung udara di dalam sambungan yang sudah tertutup?"
  },
  {
   "type": "tf",
   "q": "Selubung logam kabel HV harus dibumikan dengan skema tertentu (misalnya single-point atau cross-bonding) agar arus sirkulasi di selubung tidak memanaskan kabel.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Arus di inti menginduksi tegangan pada selubung logam. Jika selubung dibumikan di kedua ujung tanpa skema, arus sirkulasi besar mengalir dan mengurangi kapasitas kabel. Skema bonding mengendalikannya.",
   "hint": "Apa yang terjadi pada konduktor yang membentuk lingkar tertutup di sekitar arus bolak-balik besar?"
  }
 ],
 "3D.04": [
  {
   "type": "tf",
   "q": "Susunan busbar ganda di gardu induk memungkinkan satu busbar dirawat sementara penyulang tetap beroperasi melalui busbar lainnya.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Dengan busbar ganda dan bus coupler, beban dapat dipindahkan dari satu busbar ke busbar lain tanpa memadamkan pelanggan. Busbar tunggal tidak memberi keleluasaan ini.",
   "hint": "Bagaimana merawat busbar tanpa memadamkan seluruh gardu?"
  },
  {
   "type": "tf",
   "q": "Manuver memindahkan beban antar busbar boleh dilakukan langsung dengan membuka pemisah busbar tanpa menutup bus coupler terlebih dahulu.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Bus coupler harus ditutup dulu agar kedua busbar berpotensial sama, barulah pemisah dipindahkan. Membuka pemisah yang mengalirkan arus tanpa jalur paralel menimbulkan busur api besar.",
   "hint": "Pemisah tidak boleh memutus arus — jadi arus harus punya jalan lain dulu lewat apa?"
  }
 ],
 "3D.05": [
  {
   "type": "tf",
   "q": "Kode pendinginan ONAF berarti minyak bersirkulasi alami sedangkan udara dihembuskan kipas, sehingga kapasitas trafo lebih tinggi daripada ONAN.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. O = oil, N = natural, A = air, F = forced. Kipas mempercepat pelepasan panas dari radiator, sehingga trafo yang sama boleh dibebani lebih tinggi. OFAF menambah pompa minyak untuk kapasitas lebih besar lagi.",
   "hint": "Apa arti huruf terakhir: N atau F?"
  },
  {
   "type": "tf",
   "q": "Tap changer berbeban (OLTC) pada trafo gardu induk memungkinkan tegangan diatur tanpa memadamkan trafo.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. OLTC mengubah tap melalui mekanisme peralihan dengan resistor sehingga tidak memutus arus. Ini memungkinkan pengaturan tegangan mengikuti beban sepanjang hari, berbeda dengan tap changer trafo distribusi yang harus dipadamkan.",
   "hint": "Tegangan jaringan berubah tiap jam — bisakah trafo dipadamkan tiap kali menyetel tap?"
  }
 ],
 "3D.06": [
  {
   "type": "tf",
   "q": "Sisi sekunder trafo arus (CT) tidak boleh dibiarkan terbuka saat sisi primer dialiri arus.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Sekunder yang terbuka membuat CT berusaha mendorong arus melalui impedansi tak hingga, menghasilkan tegangan sangat tinggi yang merusak isolasi dan membahayakan petugas. Sekunder harus dihubung singkat sebelum alat dilepas.",
   "hint": "Ke mana arus sekunder CT akan mengalir jika rangkaiannya terputus?"
  },
  {
   "type": "tf",
   "q": "Pada tegangan 150 kV ke atas, CVT (trafo tegangan kapasitif) lebih umum daripada trafo tegangan elektromagnetik karena lebih ekonomis.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pembagi kapasitor menurunkan tegangan lebih dulu, sehingga trafo elektromagnetiknya kecil. Pada tegangan tinggi ini jauh lebih murah dan sekaligus bisa dipakai untuk komunikasi PLC.",
   "hint": "Belitan trafo tegangan langsung untuk 500 kV — bayangkan ukuran dan biayanya."
  }
 ],
 "3D.07": [
  {
   "type": "tf",
   "q": "SF6 adalah media pemutus yang sangat baik, tetapi merupakan gas rumah kaca yang sangat kuat sehingga kebocorannya harus dipantau dan gasnya didaur ulang.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. SF6 memiliki potensi pemanasan global puluhan ribu kali CO₂. Pemutus SF6 dilengkapi pemantau kerapatan gas, dan penanganan gasnya diatur ketat: tidak boleh dilepas ke udara, harus dipulihkan dan didaur ulang.",
   "hint": "Mengapa pemutus SF6 dipasangi pemantau kerapatan gas?"
  }
 ],
 "3D.08": [
  {
   "type": "tf",
   "q": "Pemisah (disconnector) hanya boleh dibuka atau ditutup saat pemutus tenaga sudah terbuka, karena pemisah tidak dirancang memutus arus.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pemisah memberi jarak isolasi yang terlihat untuk keamanan kerja, tetapi kontaknya tidak sanggup memadamkan busur api. Interlock mekanis dan elektris mencegah pemisah dioperasikan saat pemutus masih tertutup.",
   "hint": "Apa yang membedakan pemutus tenaga dari pemisah dalam hal memadamkan busur api?"
  }
 ],
 "3D.09": [
  {
   "type": "tf",
   "q": "Zona 1 relai jarak biasanya disetel sekitar 80–85% panjang saluran dan bekerja seketika, sedangkan zona 2 menjangkau melewati ujung saluran dengan waktu tunda.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Zona 1 tidak disetel 100% agar tidak salah trip untuk gangguan di saluran tetangga akibat kesalahan pengukuran. Zona 2 (sekitar 120%) dengan tunda 0,3–0,5 s menutupi sisa saluran, dan zona 3 menjadi cadangan.",
   "hint": "Mengapa zona 1 tidak disetel tepat 100% panjang saluran?"
  },
  {
   "type": "tf",
   "q": "Relai jarak bekerja dengan mengukur arus saja, tanpa memerlukan tegangan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Relai jarak menghitung impedansi Z = V/I dari tegangan dan arus. Impedansi yang terukur sebanding dengan jarak ke titik gangguan, dan itulah dasar pembagian zonanya. Tanpa tegangan tidak ada 'jarak' yang bisa dihitung.",
   "hint": "Impedansi dihitung dari besaran apa saja?"
  }
 ],
 "3D.10": [
  {
   "type": "tf",
   "q": "Relai diferensial membandingkan arus yang masuk dan keluar zona yang dilindungi; selisih yang besar menandakan gangguan di dalam zona.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pada kondisi normal atau gangguan di luar zona, arus masuk sama dengan arus keluar. Gangguan di dalam zona membuat sebagian arus 'menghilang' ke titik gangguan, dan selisih itulah yang men-trip relai.",
   "hint": "Air yang masuk pipa sama dengan yang keluar — kecuali jika ada apa?"
  },
  {
   "type": "tf",
   "q": "Relai diferensial trafo perlu penahan (restraint) harmonisa kedua agar tidak salah trip saat arus inrush ketika trafo diberi tegangan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Arus inrush hanya mengalir di sisi primer sehingga tampak seperti gangguan internal, tetapi kaya harmonisa kedua. Relai mengenali ciri itu dan menahan diri, sedangkan gangguan sungguhan tidak memiliki harmonisa kedua yang dominan.",
   "hint": "Saat trafo pertama diberi tegangan, arus besar masuk tetapi tidak ada yang keluar — bagaimana relai membedakannya dari gangguan?"
  }
 ],
 "3D.11": [
  {
   "type": "tf",
   "q": "Relai arus lebih berarah diperlukan pada jaringan ring atau saluran paralel, karena gangguan dapat disuplai dari dua arah.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pada jaringan radial arus gangguan hanya mengalir satu arah. Pada ring atau saluran paralel, relai tanpa arah tidak bisa membedakan gangguan di depan dan di belakangnya, sehingga saluran yang sehat ikut trip.",
   "hint": "Pada jalan dua arah, bagaimana relai tahu gangguan ada di kiri atau di kanan?"
  },
  {
   "type": "tf",
   "q": "Relai gangguan tanah berarah menentukan arah dari arus dan tegangan urutan nol (residual), bukan dari tegangan fasa biasa.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pada gangguan tanah, tegangan dan arus residual (3V₀ dan 3I₀) muncul dan sudut di antara keduanya menunjukkan arah gangguan. Polarisasi ini tetap bekerja walaupun gangguannya bertahanan tinggi.",
   "hint": "Besaran apa yang hanya muncul saat ada gangguan ke tanah?"
  }
 ],
 "3D.12": [
  {
   "type": "tf",
   "q": "Penutupan kembali otomatis (auto-reclose) efektif karena sebagian besar gangguan saluran udara bersifat sementara dan hilang sendiri setelah pemutus terbuka sesaat.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Sambaran petir, ranting, atau burung menimbulkan busur api yang padam begitu saluran dimatikan sesaat. Auto-reclose memulihkan pasokan dalam waktu kurang dari satu detik tanpa perlu mengirim regu.",
   "hint": "Setelah petir menyambar, apakah salurannya benar-benar rusak?"
  },
  {
   "type": "tf",
   "q": "Fungsi synchrocheck mengizinkan pemutus ditutup walaupun tegangan kedua sisi berbeda sudut fasa jauh, asalkan besarnya sama.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Synchrocheck justru memeriksa selisih tegangan, frekuensi, dan sudut fasa; jika sudut fasanya di luar batas (biasanya 10–30°), penutupan diblokir. Menutup dengan sudut yang jauh menimbulkan hentakan daya yang merusak generator dan trafo.",
   "hint": "Apa saja tiga syarat yang diperiksa sebelum dua sistem disambungkan?"
  }
 ],
 "3D.13": [
  {
   "type": "tf",
   "q": "Urutan pembebasan tegangan di gardu induk adalah: buka pemutus tenaga, buka pemisah, uji tegangan nol, lalu pasang pembumian.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pemutus memutus arus, pemisah memberi jarak isolasi, uji tegangan memastikan tidak ada tegangan tersisa atau balik, dan pembumian mengamankan dari tegangan yang muncul tiba-tiba. Urutan yang terbalik dapat berakibat fatal.",
   "hint": "Mengapa pemisah tidak boleh dibuka sebelum pemutus?"
  },
  {
   "type": "tf",
   "q": "Petugas berpengalaman boleh melewati SOP switching jika yakin kondisinya aman.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. SOP dan sistem izin manuver ada justru karena manusia bisa keliru meskipun berpengalaman. Kecelakaan fatal di gardu induk umumnya terjadi saat langkah dilewati. Kepatuhan pada SOP tidak bisa ditawar.",
   "hint": "Apa yang melindungi petugas dari asumsi 'saya yakin sudah mati'?"
  }
 ],
 "3D.14": [
  {
   "type": "tf",
   "q": "Pemeliharaan gardu induk memadukan jadwal berbasis waktu, pemantauan kondisi (termografi, uji minyak, kerapatan SF6), dan prioritas berbasis risiko.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Beberapa pekerjaan memang berjadwal tetap (uji relai berkala), tetapi banyak keputusan mengikuti kondisi aset dan tingkat risikonya. Sistem manajemen aset membantu menjadwalkan dan mencatat semuanya.",
   "hint": "Haruskah trafo yang sehat dan trafo yang minyaknya buruk diperlakukan sama?"
  },
  {
   "type": "tf",
   "q": "Termografi berkala pada sambungan dan klem di gardu induk dapat menemukan titik panas sebelum berkembang menjadi kegagalan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Sambungan yang longgar atau korosi memanas jauh sebelum putus. Kamera termal menemukannya dari jarak aman saat gardu beroperasi, sehingga perbaikan dapat dijadwalkan.",
   "hint": "Bagaimana memeriksa ratusan klem di gardu bertegangan tanpa menyentuhnya?"
  }
 ],
 "3D.15": [
  {
   "type": "tf",
   "q": "Tahanan kontak pemutus tenaga diukur dengan micro-ohmmeter yang menyuntikkan arus DC besar, dan nilainya dibandingkan dengan acuan pabrikan serta hasil uji sebelumnya.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Tahanan kontak yang baik hanya puluhan mikro-ohm. Kenaikan dari nilai acuan menandakan kontak aus, kotor, atau longgar yang akan memanas saat berbeban tinggi.",
   "hint": "Mengapa nilai uji harus dibandingkan dengan hasil tahun lalu, bukan hanya dengan batas pabrikan?"
  },
  {
   "type": "tf",
   "q": "Uji rasio CT hanya perlu dilakukan sekali saat pabrik membuatnya; setelah terpasang tidak perlu diuji lagi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Uji rasio dan polaritas CT diulang saat komisioning untuk memastikan pengkabelan benar, dan diulang berkala karena belitan bisa rusak atau terhubung salah setelah perbaikan. Rasio yang salah membuat relai dan meter keliru.",
   "hint": "Apa yang terjadi jika CT terpasang dengan polaritas terbalik setelah penggantian relai?"
  }
 ],
 "3D.16": [
  {
   "type": "tf",
   "q": "Simulator gardu induk memungkinkan peserta berlatih manuver dan menangani gangguan tanpa risiko terhadap peralatan nyata dan keselamatan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Kesalahan manuver di gardu sungguhan bisa memadamkan wilayah luas atau melukai orang. Simulator memberi ruang untuk mencoba, salah, dan mengulang sampai urutannya tertanam.",
   "hint": "Di mana sebaiknya seorang pemula pertama kali salah urutan manuver?"
  },
  {
   "type": "tf",
   "q": "Praktikum pengoperasian GI mengintegrasikan pengetahuan proteksi, manuver, pengujian, dan keselamatan yang dipelajari di modul-modul sebelumnya.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Di praktikum, peserta membaca indikasi relai, memutuskan manuver isolasi, memverifikasi dengan pengujian, dan bekerja sesuai SOP keselamatan — semua materi jalur transmisi dipakai sekaligus.",
   "hint": "Modul apa saja yang harus sudah dikuasai sebelum praktikum ini?"
  }
 ],
 "3E.01": [
  {
   "type": "tf",
   "q": "Perangkat dasar analis data energi saat ini adalah Python atau SQL untuk mengolah data, notebook untuk eksplorasi, dan Git untuk menyimpan riwayat pekerjaan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Ketiganya gratis, terbuka, dan menjadi standar industri. SQL mengambil data dari basis data, Python mengolah dan memodelkannya, notebook memudahkan mencoba langkah demi langkah, dan Git menjaga agar pekerjaan bisa ditelusuri dan diulang.",
   "hint": "Apa yang dipakai untuk mengambil data, mengolahnya, dan menyimpan riwayat perubahannya?"
  },
  {
   "type": "tf",
   "q": "Analitik data di utilitas listrik hanya berguna untuk laporan keuangan, bukan untuk operasi jaringan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Analitik dipakai luas di operasi: memprediksi beban, menemukan pola pencurian, memprioritaskan perawatan trafo, dan mengarahkan patroli. Keputusan operasional yang didukung data lebih tepat daripada yang mengandalkan perkiraan.",
   "hint": "Sebutkan tiga keputusan operasional di distribusi yang bisa dibantu data."
  }
 ],
 "3E.02": [
  {
   "type": "tf",
   "q": "Perintah SELECT ... WHERE ... GROUP BY dalam SQL memungkinkan analis menyaring dan merangkum jutaan baris data meter tanpa membukanya satu per satu.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. SELECT memilih kolom, WHERE menyaring baris, dan GROUP BY merangkum per kelompok (misalnya total kWh per gardu). Basis data mengerjakan perhitungannya, sehingga analis cukup menerima hasil ringkasnya.",
   "hint": "Bagaimana menjumlahkan kWh per gardu dari 10 juta baris tanpa spreadsheet?"
  },
  {
   "type": "tf",
   "q": "Python tidak cocok untuk data energi karena hanya bisa mengolah data berukuran kecil.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Dengan pustaka seperti pandas dan NumPy, Python mengolah jutaan baris dengan cepat; untuk data yang lebih besar ada Dask atau Spark. Python justru menjadi bahasa paling umum untuk analitik dan pemodelan data energi.",
   "hint": "Pustaka apa yang membuat Python cepat mengolah tabel besar?"
  }
 ],
 "3E.03": [
  {
   "type": "tf",
   "q": "Power Query di Excel memungkinkan proses pembersihan data (gabung, saring, ubah format) direkam sebagai langkah yang bisa diulang otomatis saat data baru masuk.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Langkah-langkah transformasi disimpan sebagai query; ketika berkas sumber diperbarui, cukup klik refresh dan seluruh langkah dijalankan ulang. Ini menghilangkan pekerjaan salin-tempel manual yang rawan salah.",
   "hint": "Laporan bulanan dengan langkah pembersihan yang sama — bagaimana agar tidak mengulang dari nol tiap bulan?"
  },
  {
   "type": "tf",
   "q": "Power Pivot dan DAX memungkinkan Excel menganalisis tabel yang jauh melebihi batas satu juta baris lembar kerja biasa.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Power Pivot menyimpan data dalam model terkompresi di memori, bukan di sel lembar kerja, sehingga puluhan juta baris bisa dianalisis. DAX menulis ukuran (measure) seperti total kWh atau rata-rata beban di atas model itu.",
   "hint": "Lembar kerja Excel dibatasi sekitar 1 juta baris — di mana Power Pivot menyimpan datanya?"
  }
 ],
 "3E.04": [
  {
   "type": "tf",
   "q": "Untuk data beban yang mengandung beberapa nilai ekstrem, median lebih mewakili nilai tipikal daripada rata-rata.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Rata-rata tertarik oleh nilai ekstrem (misalnya lonjakan beban saat uji genset), sedangkan median adalah nilai tengah yang tidak terpengaruh. Untuk beban harian yang biasa terjadi, median lebih jujur.",
   "hint": "Sepuluh hari beban 100 kW dan satu hari 1.000 kW — berapa rata-ratanya, berapa mediannya?"
  },
  {
   "type": "tf",
   "q": "Standar deviasi yang besar pada data konsumsi harian berarti konsumsi setiap hari hampir sama.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Standar deviasi mengukur sebaran: nilai besar berarti konsumsi sangat bervariasi dari hari ke hari, nilai kecil berarti stabil. Pelanggan dengan standar deviasi besar perlu diperiksa polanya — mungkin ada beban musiman atau kejanggalan.",
   "hint": "Apa yang diukur standar deviasi: pusat data atau sebarannya?"
  }
 ],
 "3E.05": [
  {
   "type": "tf",
   "q": "Dasbor visual membuat data dapat dibaca cepat oleh manajemen dan operator yang tidak punya waktu membaca tabel angka.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Grafik tren, peta panas, dan indikator warna menyampaikan kondisi dalam hitungan detik. Alat seperti Tableau, Power BI, atau Looker Studio menghubungkan langsung ke sumber data sehingga tampilannya selalu mutakhir.",
   "hint": "Mana yang lebih cepat dipahami: tabel 500 baris atau satu grafik tren?"
  },
  {
   "type": "tf",
   "q": "Grafik yang menarik secara visual selalu lebih baik daripada grafik yang sederhana.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Tujuan visualisasi adalah kejelasan, bukan keindahan. Grafik 3D, warna berlebihan, atau sumbu yang dipotong justru menyesatkan pembaca. Pilih jenis grafik yang paling jujur untuk pesannya: garis untuk tren, batang untuk perbandingan.",
   "hint": "Grafik batang dengan sumbu Y mulai dari 90 — apa yang terjadi pada persepsi perbedaan?"
  }
 ],
 "3E.06": [
  {
   "type": "tf",
   "q": "Data pelanggan dan tagihan PLN, data gangguan, dan data SCADA berada di sistem yang berbeda, sehingga analisis lintas sistem memerlukan penggabungan berdasarkan kunci yang sama seperti ID pelanggan atau ID gardu.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Setiap sistem dibangun untuk tujuannya sendiri. Untuk menjawab pertanyaan seperti 'pelanggan mana yang paling sering padam', data gangguan harus digabungkan dengan data pelanggan melalui pengenal yang sama.",
   "hint": "Bagaimana menghubungkan catatan gangguan di satu sistem dengan daftar pelanggan di sistem lain?"
  },
  {
   "type": "tf",
   "q": "Data SCADA cukup dibaca sekali sebulan karena nilainya jarang berubah.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. SCADA merekam arus, tegangan, dan status peralatan setiap beberapa detik. Nilainya berubah terus mengikuti beban dan manuver. Justru resolusi waktu yang tinggi itulah yang membuatnya berharga untuk analisis beban dan gangguan.",
   "hint": "Seberapa sering arus penyulang berubah dalam sehari?"
  }
 ],
 "3E.07": [
  {
   "type": "tf",
   "q": "Data smart meter biasanya tersedia per interval (misalnya tiap 15 atau 30 menit), sehingga pola konsumsi harian pelanggan dapat dilihat, bukan hanya total bulanan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Meter konvensional hanya memberi satu angka per bulan. Data interval memperlihatkan kapan pelanggan memakai listrik: pagi, siang, atau malam. Dari situ terlihat profil beban, kejanggalan, dan peluang pengaturan beban.",
   "hint": "Apa yang bisa dilihat dari 96 angka per hari yang tidak terlihat dari 1 angka per bulan?"
  },
  {
   "type": "tf",
   "q": "Nilai konsumsi negatif pada data AMI selalu berarti kesalahan meter.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Pada pelanggan dengan PLTS atap, nilai negatif berarti ekspor energi ke jaringan — itu normal. Analis harus memeriksa apakah pelanggan punya pembangkit sendiri sebelum menandai data sebagai galat.",
   "hint": "Pelanggan mana yang bisa mengirim energi ke jaringan?"
  }
 ],
 "3E.08": [
  {
   "type": "tf",
   "q": "BPP (Biaya Pokok Penyediaan) adalah biaya rata-rata PLN untuk menyediakan satu kWh, dan selisihnya terhadap tarif menentukan besarnya subsidi atau kompensasi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. BPP mencakup bahan bakar, pembelian listrik, operasi, dan penyusutan. Jika tarif yang dibayar pelanggan lebih rendah dari BPP, pemerintah menanggung selisihnya. Karena itu BPP menjadi angka kunci dalam kebijakan tarif.",
   "hint": "Jika membuat 1 kWh berbiaya Rp 1.400 tetapi dijual Rp 1.000, siapa yang menanggung Rp 400?"
  },
  {
   "type": "tf",
   "q": "Tarif listrik PLN sama untuk semua golongan pelanggan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Tarif dibedakan menurut golongan (rumah tangga, bisnis, industri, sosial, pemerintah) dan daya tersambung, dengan sebagian golongan bersubsidi. Pelanggan besar juga dikenakan tarif berbeda untuk waktu beban puncak dan luar beban puncak.",
   "hint": "Apakah rumah 900 VA dan pabrik 1 MVA membayar tarif per kWh yang sama?"
  }
 ],
 "3E.09": [
  {
   "type": "tf",
   "q": "Data iradiasi matahari dan suhu udara diperlukan untuk memprakirakan produksi PLTS, karena keluarannya bergantung langsung pada keduanya.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Daya PLTS hampir sebanding dengan iradiasi, dan efisiensi modul turun saat suhu naik. Prakiraan cuaca menjadi masukan utama prakiraan produksi harian, yang dibutuhkan operator jaringan untuk menyiapkan cadangan.",
   "hint": "Dua variabel cuaca apa yang paling menentukan keluaran panel surya?"
  },
  {
   "type": "tf",
   "q": "Prakiraan beban tidak memerlukan data suhu udara.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Di Indonesia, suhu udara sangat memengaruhi beban pendingin ruangan yang menjadi porsi besar konsumsi gedung dan rumah. Model prakiraan beban yang mengabaikan suhu akan meleset pada hari yang sangat panas.",
   "hint": "Apa yang terjadi pada beban jaringan saat siang terik dibanding hari hujan?"
  }
 ],
 "3E.10": [
  {
   "type": "tf",
   "q": "Data publik dari BPS, Kementerian ESDM, dan lembaga internasional dapat memperkaya analisis internal, misalnya menghubungkan pertumbuhan konsumsi listrik dengan pertumbuhan ekonomi daerah.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Data internal PLN menjelaskan apa yang terjadi di jaringan; data eksternal menjelaskan mengapa. Statistik penduduk, PDRB, dan harga energi memberi konteks untuk perencanaan dan prakiraan jangka panjang.",
   "hint": "Untuk memprediksi kebutuhan listrik kabupaten 10 tahun ke depan, data apa di luar PLN yang dibutuhkan?"
  },
  {
   "type": "tf",
   "q": "Data publik boleh langsung dipakai tanpa memeriksa definisi, satuan, dan tahun acuannya.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Setiap sumber punya definisi dan satuan sendiri (TOE vs kWh, harga nominal vs riil, tahun kalender vs tahun fiskal). Menggabungkan data dengan satuan atau definisi berbeda menghasilkan kesimpulan yang salah.",
   "hint": "Apa yang terjadi jika satu sumber memakai GWh dan sumber lain memakai TOE dalam satu grafik?"
  }
 ],
 "3E.11": [
  {
   "type": "tf",
   "q": "Beban dasar (base load) adalah bagian beban yang selalu ada sepanjang hari, sedangkan beban puncak hanya muncul pada jam tertentu.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Beban dasar disuplai pembangkit yang murah dan beroperasi terus-menerus, sedangkan beban puncak yang singkat memerlukan pembangkit cepat yang lebih mahal. Membaca profil beban membantu merencanakan keduanya.",
   "hint": "Pada profil beban 24 jam, bagian mana yang tidak pernah turun?"
  },
  {
   "type": "tf",
   "q": "Di Indonesia, beban puncak sistem umumnya terjadi sekitar pukul 18.00–22.00 karena penerangan dan aktivitas rumah tangga menyatu dengan sisa beban industri.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Itulah sebabnya PLN menetapkan waktu beban puncak (WBP) pada jam-jam tersebut dengan tarif lebih tinggi bagi pelanggan besar, agar mereka terdorong menggeser beban ke luar WBP.",
   "hint": "Kapan lampu rumah menyala serentak di seluruh kota?"
  }
 ],
 "3E.12": [
  {
   "type": "tf",
   "q": "Faktor beban (load factor) adalah perbandingan beban rata-rata terhadap beban puncak; nilai yang tinggi berarti aset jaringan termanfaatkan dengan baik.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Load factor 0,9 berarti beban hampir merata sepanjang waktu; 0,4 berarti jaringan dibangun untuk puncak yang hanya sebentar terjadi. Menaikkan load factor lewat pergeseran beban membuat investasi jaringan lebih efisien.",
   "hint": "Jaringan yang dibangun untuk 1 MW tetapi rata-rata hanya dipakai 400 kW — berapa load factor-nya?"
  },
  {
   "type": "tf",
   "q": "Karena faktor keserempakan (diversity), trafo distribusi harus berkapasitas sebesar penjumlahan daya tersambung seluruh pelanggannya.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Tidak semua pelanggan memakai daya maksimum pada saat yang sama. Faktor diversitas memungkinkan trafo berkapasitas jauh lebih kecil dari jumlah daya tersambung — misalnya 100 rumah 1.300 VA cukup dilayani trafo 50 kVA, bukan 130 kVA.",
   "hint": "Apakah semua tetangga menyalakan setrika pada detik yang sama?"
  }
 ],
 "3E.13": [
  {
   "type": "tf",
   "q": "Mengelompokkan pelanggan berdasarkan pola konsumsi (misalnya dominan siang, dominan malam, atau merata) membantu menargetkan program efisiensi dan mendeteksi kejanggalan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pelanggan rumah tangga yang tiba-tiba berpola seperti industri, atau industri yang konsumsinya turun drastis tanpa perubahan produksi, menonjol dari kelompoknya. Segmentasi juga membantu merancang tarif dan layanan yang sesuai.",
   "hint": "Apa yang mencurigakan dari rumah tangga yang beban puncaknya pukul 2 dini hari?"
  },
  {
   "type": "tf",
   "q": "Pengelompokan pelanggan cukup berdasarkan golongan tarif; pola konsumsi sebenarnya tidak perlu dilihat.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Dua pelanggan dengan golongan tarif sama bisa berpola sangat berbeda. Data interval AMI memungkinkan pengelompokan berdasarkan perilaku nyata, yang jauh lebih berguna untuk analisis beban dan deteksi anomali.",
   "hint": "Apakah dua toko dengan daya 5.500 VA pasti memakai listrik dengan cara yang sama?"
  }
 ],
 "3E.14": [
  {
   "type": "tf",
   "q": "Pelanggan industri dengan faktor daya rata-rata di bawah 0,85 dikenakan biaya kelebihan pemakaian daya reaktif (kVARh) oleh PLN.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Daya reaktif membebani jaringan tanpa menghasilkan kerja. PLN membebankan biaya kVARh jika pemakaian reaktif melebihi 62% pemakaian aktif (setara faktor daya 0,85). Memasang kapasitor bank menghapus biaya itu.",
   "hint": "Berapa batas faktor daya agar tidak dikenakan biaya kVARh?"
  },
  {
   "type": "tf",
   "q": "Memperbaiki faktor daya pelanggan hanya menguntungkan pelanggan, tidak berpengaruh bagi PLN.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Arus reaktif yang lebih kecil berarti rugi I²R lebih rendah di jaringan PLN dan kapasitas trafo serta penyulang menjadi lega. Pelanggan terbebas dari biaya kVARh, PLN mendapat jaringan yang lebih efisien — keduanya untung.",
   "hint": "Jika arus di penyulang turun 15%, apa yang terjadi pada rugi jaringannya?"
  }
 ],
 "3E.15": [
  {
   "type": "tf",
   "q": "SAIDI mengukur rata-rata lama padam per pelanggan per tahun, sedangkan SAIFI mengukur rata-rata berapa kali pelanggan mengalami padam.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. SAIDI (durasi, jam/pelanggan/tahun) dan SAIFI (frekuensi, kali/pelanggan/tahun) adalah dua indeks keandalan yang berbeda. Jaringan bisa jarang padam tetapi lama (SAIFI rendah, SAIDI tinggi) atau sebaliknya.",
   "hint": "Mana yang mengukur 'berapa lama' dan mana yang mengukur 'berapa kali'?"
  },
  {
   "type": "tf",
   "q": "Dasbor operasional sebaiknya menampilkan sebanyak mungkin angka agar lengkap.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Dasbor yang penuh angka justru menyembunyikan yang penting. Dasbor yang baik menonjolkan beberapa KPI kunci dengan target dan tren, dan menyediakan rincian hanya saat diklik. Operator harus tahu dalam lima detik apa yang perlu ditindaklanjuti.",
   "hint": "Dari 40 angka di layar, mana yang akan dilihat operator saat sibuk?"
  }
 ],
 "3E.16": [
  {
   "type": "tf",
   "q": "Membandingkan konsumsi bulan ini dengan bulan yang sama tahun lalu lebih adil daripada dengan bulan sebelumnya, karena menghilangkan pengaruh musim.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Konsumsi Juli berbeda dari Juni karena cuaca dan hari libur, bukan karena efisiensi. Perbandingan tahun-ke-tahun (year-on-year) menyamakan musimnya, sehingga perubahan yang terlihat lebih mencerminkan kinerja sebenarnya.",
   "hint": "Konsumsi naik 10% dari Mei ke Juni — apakah itu pemborosan atau sekadar cuaca lebih panas?"
  },
  {
   "type": "tf",
   "q": "Benchmarking konsumsi antar gedung cukup membandingkan total kWh tanpa menormalkan terhadap luas atau jumlah penghuni.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Gedung besar wajar memakai lebih banyak kWh. Perbandingan yang adil memakai intensitas seperti kWh per m² per tahun atau kWh per penghuni, sehingga gedung kecil yang boros tidak tampak 'hemat' hanya karena totalnya kecil.",
   "hint": "Gedung 1.000 m² memakai 100.000 kWh dan gedung 5.000 m² memakai 300.000 kWh — mana yang lebih boros?"
  }
 ],
 "3E.17": [
  {
   "type": "tf",
   "q": "Langkah pertama analisis ad-hoc adalah merumuskan pertanyaan bisnisnya dengan jelas sebelum menulis query.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pertanyaan 'mengapa susut penyulang X naik?' harus diterjemahkan menjadi data apa yang dibutuhkan, periode mana, dan perbandingan apa. Tanpa perumusan itu, analis menghasilkan tabel yang tidak menjawab apa pun.",
   "hint": "Apa yang harus jelas sebelum jari menyentuh keyboard?"
  },
  {
   "type": "tf",
   "q": "Hasil analisis ad-hoc tidak perlu didokumentasikan karena hanya dipakai sekali.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Pertanyaan 'sekali' sering berulang dalam bentuk lain, dan hasil yang tidak terdokumentasi tidak bisa diverifikasi orang lain. Menyimpan query, asumsi, dan sumber data membuat analisis dapat diulang dan dipertanggungjawabkan.",
   "hint": "Tiga bulan lagi manajer bertanya 'angka itu dari mana?' — bisakah Anda menjawabnya?"
  }
 ],
 "3E.18": [
  {
   "type": "tf",
   "q": "Presentasi data kepada manajemen paling efektif bila dimulai dari kesimpulan dan rekomendasi, lalu didukung grafik yang sederhana.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Manajemen perlu tahu 'apa yang harus diputuskan' dalam menit pertama. Rincian metode dan data mentah ditaruh di lampiran. Satu grafik yang jelas dengan pesan yang tegas lebih meyakinkan daripada sepuluh tabel.",
   "hint": "Jika Anda hanya punya dua menit dengan direktur, kalimat apa yang diucapkan pertama?"
  }
 ],
 "3G.01": [
  {
   "type": "tf",
   "q": "Pembangkit termal (PLTU, PLTG) membakar bahan bakar untuk menghasilkan panas, sedangkan pembangkit terbarukan seperti PLTA, PLTS, dan PLTB memanfaatkan sumber alam yang tidak habis.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pembangkit termal mengubah energi kimia bahan bakar menjadi panas, lalu menjadi gerak dan listrik. Pembangkit terbarukan memakai aliran air, cahaya matahari, angin, atau panas bumi yang terus tersedia tanpa dibeli.",
   "hint": "Apa yang dibakar PLTU, dan apa yang 'dibakar' PLTA?"
  },
  {
   "type": "tf",
   "q": "Semua pembangkit terbarukan dapat diatur keluarannya kapan saja seperti PLTU.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. PLTS dan PLTB bergantung pada cuaca (intermiten), sedangkan PLTA berwaduk dan PLTP dapat diatur (dispatchable). Perbedaan ini menentukan bagaimana bauran pembangkit disusun agar pasokan tetap stabil.",
   "hint": "Bisakah PLTS menambah daya pada malam hari saat diminta dispatcher?"
  }
 ],
 "3G.02": [
  {
   "type": "tf",
   "q": "Siklus Rankine pada PLTU menggunakan air yang diuapkan di boiler, memutar turbin uap, lalu dikondensasikan kembali menjadi air untuk dipompa ulang.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Empat tahapnya: pompa menaikkan tekanan air, boiler mengubahnya jadi uap panas lanjut, turbin mengembangkan uap sambil menghasilkan kerja, dan kondensor mengembalikannya ke air. Fluida kerjanya berputar dalam siklus tertutup.",
   "hint": "Mengapa air yang sama dipakai berulang, bukan dibuang setelah melewati turbin?"
  },
  {
   "type": "tf",
   "q": "Siklus Brayton pada PLTG memakai uap air sebagai fluida kerja seperti PLTU.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Siklus Brayton memakai udara: kompresor memampatkan udara, ruang bakar memanaskannya dengan gas, dan gas panas mengembang di turbin gas. Tidak ada boiler dan kondensor, sehingga PLTG bisa start dalam hitungan menit.",
   "hint": "Apa yang dimampatkan kompresor turbin gas: air atau udara?"
  }
 ],
 "3G.03": [
  {
   "type": "tf",
   "q": "Kondensor PLTU mengubah uap bekas turbin menjadi air dan menciptakan vakum, sehingga uap dapat berekspansi lebih jauh dan efisiensi naik.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Makin rendah tekanan di kondensor, makin besar selisih tekanan yang dimanfaatkan turbin. Kondensor yang kotor atau kekurangan air pendingin menaikkan tekanan vakum dan langsung menurunkan daya serta efisiensi unit.",
   "hint": "Apa akibatnya jika pipa kondensor tersumbat kerang dan lumpur?"
  },
  {
   "type": "tf",
   "q": "Boiler PLTU hanya terdiri dari satu drum air tanpa komponen lain.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Boiler modern terdiri dari economizer (memanaskan air umpan), evaporator/wall tube (menguapkan), drum (memisahkan uap dan air), superheater (memanaskan uap lanjut), dan reheater. Setiap bagian memanfaatkan gas buang pada suhu yang berbeda.",
   "hint": "Mengapa uap harus dipanaskan lanjut (superheat) sebelum masuk turbin?"
  }
 ],
 "3G.04": [
  {
   "type": "tf",
   "q": "PLTGU (combined cycle) memanfaatkan gas buang panas turbin gas untuk membuat uap di HRSG yang memutar turbin uap, sehingga efisiensinya jauh lebih tinggi daripada PLTG saja.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Gas buang turbin gas masih sekitar 500–600 °C. HRSG (heat recovery steam generator) memanfaatkannya tanpa bahan bakar tambahan, menaikkan efisiensi dari sekitar 35% (PLTG) menjadi 55–60% (PLTGU).",
   "hint": "Ke mana perginya panas gas buang turbin gas jika tidak ada HRSG?"
  },
  {
   "type": "tf",
   "q": "PLTG (open cycle) lebih efisien daripada PLTGU karena lebih sederhana.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. PLTG sederhana dan cepat start, tetapi membuang sebagian besar energi lewat gas buang, efisiensinya hanya sekitar 30–38%. PLTGU memanfaatkan panas itu sehingga efisiensinya jauh lebih tinggi. PLTG dipakai untuk beban puncak, PLTGU untuk beban menengah-dasar.",
   "hint": "Mana yang lebih hemat bahan bakar per kWh: membuang panas atau memanfaatkannya?"
  }
 ],
 "3G.05": [
  {
   "type": "tf",
   "q": "Turbin Pelton cocok untuk head tinggi dengan debit kecil, turbin Francis untuk head menengah, dan turbin Kaplan untuk head rendah dengan debit besar.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pelton memakai semburan air berkecepatan tinggi ke mangkuk, cocok untuk air terjun ratusan meter. Francis paling umum untuk head 40–400 m. Kaplan berbaling-baling seperti kipas untuk sungai besar berhead rendah.",
   "hint": "Turbin apa yang dipilih untuk bendungan rendah tetapi sungainya sangat deras?"
  },
  {
   "type": "tf",
   "q": "Daya PLTA hanya bergantung pada debit air; tinggi jatuh (head) tidak berpengaruh.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Daya PLTA ≈ 9,81 × debit (m³/s) × head (m) × efisiensi (kW). Head dan debit sama pentingnya: debit kecil dengan head tinggi bisa menghasilkan daya yang sama dengan debit besar berhead rendah.",
   "hint": "Tulis rumus daya air: besaran apa saja yang dikalikan?"
  }
 ],
 "3G.06": [
  {
   "type": "tf",
   "q": "PLTP (panas bumi) dapat beroperasi terus-menerus sebagai pembangkit beban dasar karena sumber panasnya tidak bergantung cuaca.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Uap dari reservoir panas bumi tersedia 24 jam sepanjang tahun, sehingga faktor kapasitas PLTP bisa di atas 90%. Ini membedakannya dari PLTS dan PLTB yang intermiten.",
   "hint": "Apakah panas dari dalam bumi berhenti saat malam atau musim hujan?"
  },
  {
   "type": "tf",
   "q": "Siklus biner (binary cycle) pada PLTP dipakai untuk reservoir bersuhu rendah, dengan memanaskan fluida kerja organik yang titik didihnya rendah.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Jika air panas bumi hanya 100–180 °C, uapnya tidak cukup untuk turbin biasa. Panasnya dipindahkan ke fluida organik (misalnya pentana) yang mendidih pada suhu rendah, lalu fluida itu memutar turbin dalam siklus tertutup.",
   "hint": "Bagaimana memutar turbin dengan air panas yang 'hanya' 150 °C?"
  }
 ],
 "3G.07": [
  {
   "type": "tf",
   "q": "Generator sinkron menghasilkan frekuensi yang sebanding dengan kecepatan putar dan jumlah kutubnya: f = p × n / 120.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Untuk 50 Hz, generator 2 kutub berputar 3.000 rpm (turbin uap), 4 kutub 1.500 rpm, dan generator PLTA berkutub banyak berputar jauh lebih lambat. 'Sinkron' berarti frekuensi listrik terkunci pada kecepatan mekanis.",
   "hint": "Berapa rpm generator 4 kutub agar menghasilkan 50 Hz?"
  },
  {
   "type": "tf",
   "q": "Menaikkan arus eksitasi generator sinkron yang sudah paralel dengan jaringan menaikkan daya aktif (MW) yang dihasilkan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Daya aktif ditentukan oleh torsi penggerak mula (governor / bukaan katup uap). Arus eksitasi mengatur tegangan dan daya reaktif (MVAR). Menaikkan eksitasi saat paralel membuat generator memasok lebih banyak daya reaktif, bukan MW.",
   "hint": "Mana yang mengatur MW dan mana yang mengatur MVAR: governor atau AVR?"
  }
 ],
 "3G.08": [
  {
   "type": "tf",
   "q": "Start-up PLTU dilakukan bertahap dengan laju kenaikan suhu yang dibatasi, karena pemanasan yang terlalu cepat menimbulkan tegangan termal pada boiler dan turbin.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Komponen tebal seperti drum dan rotor turbin memuai tidak merata jika dipanaskan cepat, menimbulkan retak dan deformasi. Start dingin bisa memakan 6–12 jam mengikuti kurva pemanasan pabrikan.",
   "hint": "Apa yang terjadi pada gelas tebal yang tiba-tiba dituangi air mendidih?"
  }
 ],
 "3G.09": [
  {
   "type": "tf",
   "q": "DCS mengendalikan ribuan titik pengukuran dan aktuator pembangkit dari ruang kontrol pusat, dengan pengendali yang tersebar di lapangan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Distributed Control System membagi kendali ke banyak pengendali lokal yang terhubung jaringan, sehingga kegagalan satu pengendali tidak melumpuhkan seluruh unit. Operator memantau dan mengubah setelan lewat layar HMI.",
   "hint": "Mengapa kendali 'tersebar' lebih andal daripada satu komputer pusat?"
  },
  {
   "type": "tf",
   "q": "Alarm di DCS sebaiknya dibuat sebanyak mungkin agar operator tidak melewatkan apa pun.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Terlalu banyak alarm (alarm flooding) justru membuat operator kebal dan melewatkan alarm yang penting saat gangguan. Manajemen alarm yang baik memprioritaskan dan mengurangi alarm yang tidak memerlukan tindakan.",
   "hint": "Jika 500 alarm berbunyi dalam semenit, mana yang dibaca operator?"
  }
 ],
 "3G.10": [
  {
   "type": "tf",
   "q": "Parameter operasi seperti tekanan dan suhu uap, aliran, serta getaran dipantau terus-menerus dan dibandingkan dengan batas aman untuk menjaga keandalan unit.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Setiap parameter punya rentang normal dan batas alarm/trip. Penyimpangan bertahap — misalnya getaran bantalan yang perlahan naik — menjadi peringatan dini untuk perawatan sebelum unit trip.",
   "hint": "Apa gunanya mencatat getaran bantalan setiap hari?"
  },
  {
   "type": "tf",
   "q": "Suhu uap masuk turbin boleh dinaikkan setinggi mungkin untuk menaikkan efisiensi tanpa batas.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Efisiensi memang naik dengan suhu, tetapi material pipa dan sudu turbin punya batas kekuatan pada suhu tinggi (creep). Suhu dibatasi desain metalurgi, biasanya sekitar 540–600 °C untuk PLTU modern.",
   "hint": "Apa yang membatasi suhu uap: termodinamika atau material?"
  }
 ],
 "3G.11": [
  {
   "type": "tf",
   "q": "Dispatcher pusat pengatur beban mengatur pembangkit mana yang menaikkan atau menurunkan daya agar pasokan selalu seimbang dengan permintaan dan frekuensi tetap 50 Hz.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Jika pembangkitan kurang dari beban, frekuensi turun; jika lebih, frekuensi naik. Dispatcher menjaga keseimbangan itu setiap saat dengan mengirim perintah beban ke unit-unit, mendahulukan yang biaya marginalnya terendah.",
   "hint": "Apa yang terjadi pada frekuensi jika pabrik besar tiba-tiba menyala sementara pembangkit belum menambah daya?"
  },
  {
   "type": "tf",
   "q": "Operator pembangkit boleh menaikkan beban unit sesuka hati tanpa perintah dispatcher.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Pembangkit yang terhubung ke sistem harus mengikuti perintah dispatcher, karena perubahan sepihak mengganggu keseimbangan dan frekuensi sistem. Aturan jaringan (grid code) mengatur kewajiban ini.",
   "hint": "Siapa yang melihat keseluruhan sistem: operator unit atau dispatcher?"
  }
 ],
 "3G.12": [
  {
   "type": "tf",
   "q": "Pada kurva I-V modul surya, titik daya maksimum (MPP) berada di 'lutut' kurva, antara arus hubung singkat (Isc) dan tegangan rangkaian terbuka (Voc).",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pada Isc tegangannya nol dan pada Voc arusnya nol — keduanya tidak menghasilkan daya. Daya terbesar diperoleh pada kombinasi Vmp dan Imp di lutut kurva, dan inverter dengan MPPT terus mencari titik itu.",
   "hint": "Daya = V × I. Di titik mana hasil kalinya paling besar?"
  },
  {
   "type": "tf",
   "q": "Keluaran modul surya naik saat suhu modul naik.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Tegangan modul turun sekitar 0,3–0,4% per °C kenaikan suhu, sehingga dayanya turun. Modul di siang terik (suhu sel 60 °C) menghasilkan 10–15% lebih rendah daripada di kondisi uji standar 25 °C. Ventilasi di bawah modul membantu.",
   "hint": "Apa yang terjadi pada Voc modul saat panas terik?"
  }
 ],
 "3G.13": [
  {
   "type": "tf",
   "q": "Sistem PLTS atap on-grid mengalirkan kelebihan energi ke jaringan PLN dan tidak memerlukan baterai untuk beroperasi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Inverter on-grid menyinkronkan keluarannya dengan jaringan; beban diambil dari PLTS dulu, kekurangannya dari PLN, dan kelebihannya diekspor. Tanpa baterai, biayanya jauh lebih rendah — tetapi saat PLN padam inverter juga berhenti.",
   "hint": "Ke mana energi PLTS pergi saat rumah kosong di siang hari?"
  },
  {
   "type": "tf",
   "q": "Kapasitas PLTS atap boleh melebihi daya tersambung pelanggan PLN tanpa batasan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Peraturan PLTS atap membatasi kapasitas inverter maksimum sebesar daya tersambung pelanggan, dan pemasangannya harus didaftarkan ke PLN. Ini menjaga agar jaringan distribusi tidak kelebihan ekspor daya.",
   "hint": "Pelanggan 2.200 VA ingin memasang inverter 5 kW — apa masalahnya?"
  }
 ],
 "3G.14": [
  {
   "type": "tf",
   "q": "Sebelum diberi tegangan, instalasi PLTS diuji: polaritas string, tegangan rangkaian terbuka tiap string, tahanan isolasi kabel DC, dan kontinuitas pembumian.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Polaritas terbalik dapat merusak inverter, string yang tegangannya jauh berbeda menandakan sambungan longgar atau modul rusak, dan isolasi DC yang buruk berisiko busur api. Hasil uji dicatat sebagai acuan komisioning.",
   "hint": "Dua string identik tetapi tegangannya berbeda 50 V — apa yang salah?"
  },
  {
   "type": "tf",
   "q": "Kabel DC dari panel ke inverter boleh memakai kabel NYA biasa karena tegangannya rendah.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Kabel DC PLTS terpapar sinar UV, panas, dan tegangan DC hingga 1.000 V. Harus memakai kabel surya (PV1-F/H1Z2Z2-K) berisolasi ganda tahan UV, dengan konektor MC4 yang sesuai. Kabel biasa cepat getas dan menimbulkan busur api DC.",
   "hint": "Apa yang terjadi pada isolasi kabel biasa setelah tiga tahun terjemur di atap?"
  }
 ],
 "3G.15": [
  {
   "type": "tf",
   "q": "MPPT pada inverter terus mengubah titik kerja array agar selalu berada di daya maksimum meskipun iradiasi dan suhu berubah.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Titik daya maksimum bergeser saat awan lewat atau suhu berubah. Algoritma MPPT (misalnya perturb-and-observe) menggeser tegangan kerja sedikit demi sedikit dan mempertahankan arah yang menaikkan daya.",
   "hint": "Mengapa titik daya maksimum tidak bisa disetel sekali lalu dibiarkan?"
  },
  {
   "type": "tf",
   "q": "Inverter on-grid tetap menyalurkan listrik ke rumah saat jaringan PLN padam.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Inverter on-grid wajib berhenti saat jaringan padam (anti-islanding) demi keselamatan petugas PLN yang memperbaiki jaringan. Untuk tetap menyala saat padam, diperlukan inverter hybrid dengan baterai dan sakelar pemisah.",
   "hint": "Mengapa berbahaya jika PLTS atap terus mengirim listrik ke jaringan yang sedang diperbaiki?"
  }
 ],
 "3G.16": [
  {
   "type": "tf",
   "q": "Kendali pitch memutar sudut bilah turbin angin untuk mengatur daya dan melindungi turbin saat angin terlalu kencang, sedangkan kendali yaw memutar nasel menghadap arah angin.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pada angin kencang, bilah dimiringkan (pitch) agar tangkapan energi turun dan turbin tidak melebihi daya nominal; pada angin badai bilah diposisikan 'feather' untuk berhenti. Yaw memastikan rotor selalu tegak lurus arah angin.",
   "hint": "Bagaimana turbin melindungi dirinya saat angin 25 m/s?"
  },
  {
   "type": "tf",
   "q": "Daya turbin angin sebanding dengan kecepatan angin, sehingga angin dua kali lebih kencang memberi daya dua kali lipat.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Daya angin sebanding dengan pangkat tiga kecepatan. Angin dua kali lebih kencang membawa delapan kali daya. Itulah sebabnya lokasi dengan kecepatan angin rata-rata sedikit lebih tinggi menghasilkan energi jauh lebih banyak.",
   "hint": "P ∝ v³. Hitung 2³."
  }
 ],
 "3G.17": [
  {
   "type": "tf",
   "q": "Mikrohidro run-of-river memanfaatkan aliran sungai tanpa waduk besar, sehingga ramah lingkungan tetapi keluarannya mengikuti debit musiman.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Air dialihkan lewat saluran dan pipa pesat ke turbin, lalu dikembalikan ke sungai. Tanpa waduk, tidak ada genangan besar, tetapi saat musim kemarau debit turun dan daya ikut turun.",
   "hint": "Apa kelebihan dan kekurangan tidak punya waduk?"
  },
  {
   "type": "tf",
   "q": "Mikrohidro hanya bisa dibangun di lokasi dengan air terjun setinggi puluhan meter.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Mikrohidro dapat memanfaatkan head rendah beberapa meter asalkan debitnya cukup, dengan turbin jenis crossflow atau propeller. Banyak desa di Indonesia dilistriki mikrohidro dari sungai kecil bergradien sedang.",
   "hint": "Ingat rumus daya air — head rendah bisa diimbangi oleh apa?"
  }
 ],
 "3G.18": [
  {
   "type": "tf",
   "q": "Bahaya di pembangkit bersifat majemuk: listrik tegangan tinggi, uap dan permukaan panas, mesin berputar, bahan kimia, kebisingan, dan ruang terbatas.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Berbeda dari instalasi gedung, pembangkit memadukan banyak sumber energi berbahaya di satu tempat. Program K3-nya harus mencakup semuanya, dengan izin kerja khusus untuk tiap jenis pekerjaan.",
   "hint": "Sebutkan lima jenis bahaya yang ada di ruang turbin."
  },
  {
   "type": "tf",
   "q": "Kebocoran uap bertekanan tinggi tidak berbahaya karena uap hanya air panas.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Uap panas lanjut bersuhu 500 °C bertekanan ratusan bar tidak terlihat mata dan dapat memotong tubuh atau menyebabkan luka bakar fatal dalam sekejap. Kebocoran uap dicari dengan sapu lidi atau kertas, bukan dengan tangan.",
   "hint": "Mengapa kebocoran uap dicari dengan sapu lidi, bukan dengan tangan?"
  }
 ],
 "3G.19": [
  {
   "type": "tf",
   "q": "LOTO di pembangkit harus mengisolasi semua sumber energi yang terlibat — listrik, uap, hidrolik, pneumatik, dan energi tersimpan — bukan hanya listrik.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Motor yang sudah diputus listriknya masih bisa berputar oleh aliran fluida; katup yang tertutup masih menyimpan tekanan. Setiap sumber energi dikunci, digembok, dan diverifikasi nol sebelum bekerja.",
   "hint": "Pompa sudah mati listriknya — apa yang bisa memutar porosnya?"
  },
  {
   "type": "tf",
   "q": "Satu gembok LOTO dari supervisor cukup untuk melindungi seluruh regu yang bekerja pada peralatan yang sama.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Setiap pekerja memasang gembok pribadinya sendiri pada titik isolasi (dengan hasp multi-gembok). Peralatan baru boleh dihidupkan setelah semua gembok dilepas oleh pemiliknya masing-masing, sehingga tidak ada pekerja yang tertinggal di dalam.",
   "hint": "Jika supervisor melepas gemboknya sementara satu teknisi masih di dalam boiler — apa yang terjadi?"
  }
 ],
 "3G.20": [
  {
   "type": "tf",
   "q": "Rencana tanggap darurat pembangkit mencakup skenario trip unit, kebakaran, kebocoran uap dan bahan kimia, serta dilatih melalui drill berkala.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Setiap skenario punya prosedur, peran, dan jalur evakuasi sendiri. Drill berkala memastikan semua orang tahu tugasnya dan menemukan kelemahan rencana sebelum kejadian sebenarnya.",
   "hint": "Bagaimana mengetahui rencana darurat benar-benar berjalan tanpa menunggu kejadian nyata?"
  },
  {
   "type": "tf",
   "q": "Saat unit trip mendadak, operator sebaiknya langsung menyalakan ulang secepat mungkin tanpa mencari penyebabnya.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Trip adalah proteksi yang bekerja. Menyalakan ulang tanpa mengetahui penyebabnya bisa memperparah kerusakan atau membahayakan orang. Penyebab diidentifikasi dan dipastikan aman dulu, baru unit distart sesuai prosedur.",
   "hint": "Relai sudah trip karena ada masalah — apa artinya menyalakan ulang tanpa memeriksa?"
  }
 ],
 "3H.01": [
  {
   "type": "tf",
   "q": "UU No. 1 Tahun 1970 tentang Keselamatan Kerja mewajibkan pengusaha menyediakan tempat kerja yang aman, termasuk pengamanan terhadap bahaya listrik.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. UU 1/1970 adalah dasar hukum K3 di Indonesia. Pasal 3 menetapkan syarat keselamatan kerja, termasuk mencegah kejutan listrik, dan menjadi payung bagi peraturan turunan seperti Permenaker tentang K3 listrik.",
   "hint": "Peraturan mana yang menjadi induk semua aturan K3 di Indonesia?"
  },
  {
   "type": "tf",
   "q": "Tanggung jawab keselamatan kerja sepenuhnya ada pada pekerja; pengusaha tidak dibebani kewajiban.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. UU 1/1970 membebankan kewajiban utama pada pengusaha: menyediakan APD, memasang pengaman, membina pekerja, dan melaporkan kecelakaan. Pekerja wajib mematuhi, tetapi penyediaan sistem yang aman adalah tanggung jawab pengusaha.",
   "hint": "Siapa yang wajib menyediakan APD secara cuma-cuma?"
  }
 ],
 "3H.02": [
  {
   "type": "tf",
   "q": "Permenaker 12/2015 mewajibkan pemeriksaan dan pengujian instalasi listrik di tempat kerja oleh Ahli K3 Listrik atau teknisi K3 listrik yang berlisensi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Permenaker 12/2015 tentang K3 Listrik di Tempat Kerja mengatur perencanaan, pemasangan, pemeriksaan, dan pengujian instalasi. Perusahaan dengan pembangkitan listrik di atas 200 kVA wajib memiliki Ahli K3 Listrik.",
   "hint": "Berapa ambang daya yang mewajibkan perusahaan punya Ahli K3 Listrik?"
  },
  {
   "type": "tf",
   "q": "Instalasi listrik tempat kerja cukup diperiksa sekali saat baru dipasang; pemeriksaan berkala tidak diwajibkan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Permenaker 12/2015 mewajibkan pemeriksaan berkala (paling lambat setahun sekali) dan pengujian berkala (paling lambat lima tahun sekali), selain pemeriksaan awal. Instalasi menua dan berubah, sehingga kelaikannya harus dipastikan ulang.",
   "hint": "Instalasi yang aman 10 tahun lalu — masihkah aman sekarang tanpa diperiksa?"
  }
 ],
 "3H.03": [
  {
   "type": "tf",
   "q": "Sertifikasi Ahli K3 Listrik ditempuh melalui pelatihan dan uji kompetensi, lalu lisensinya diterbitkan Kementerian Ketenagakerjaan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Kepdirjen 47/2015 mengatur pembinaan calon Ahli K3 Listrik: kurikulum pelatihan, ujian, dan penerbitan sertifikat serta lisensi K3 yang berlaku untuk jangka waktu tertentu dan dapat diperpanjang.",
   "hint": "Apa bedanya sertifikat kompetensi dengan lisensi K3?"
  },
  {
   "type": "tf",
   "q": "Ahli K3 Listrik berwenang menandatangani laporan pemeriksaan instalasi hanya jika lisensinya masih berlaku.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Lisensi K3 memiliki masa berlaku dan harus diperpanjang. Laporan yang ditandatangani ahli berlisensi kedaluwarsa tidak sah secara administrasi, dan perusahaan dianggap belum memenuhi kewajiban pemeriksaan.",
   "hint": "Apa yang harus dicek sebelum memakai jasa Ahli K3 Listrik?"
  }
 ],
 "3H.04": [
  {
   "type": "tf",
   "q": "PUIL 2011 mensyaratkan RCD 30 mA untuk melindungi orang di stopkontak umum, kamar mandi, dan area luar ruangan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Arus 30 mA adalah batas yang masih aman bagi jantung dalam waktu singkat. RCD 30 mA memutus dalam sepersekian detik ketika arus bocor melalui tubuh, sebelum terjadi fibrilasi.",
   "hint": "Mengapa nilai 30 mA yang dipilih, bukan 300 mA?"
  },
  {
   "type": "tf",
   "q": "PUIL membolehkan penghantar PE (pembumian) dipakai sekaligus sebagai netral pada sirkuit akhir di dalam gedung.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Penggabungan netral dan PE (PEN) hanya diizinkan di sisi suplai sebelum titik pemisahan. Di sirkuit akhir, PE dan N harus terpisah; jika PEN putus, semua badan peralatan menjadi bertegangan penuh.",
   "hint": "Apa yang terjadi pada casing kulkas jika kabel PEN putus di tengah jalan?"
  }
 ],
 "3H.05": [
  {
   "type": "tf",
   "q": "Permenaker 8/2010 mewajibkan pengusaha menyediakan APD secara cuma-cuma dan pekerja wajib memakainya.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. APD dipilih sesuai bahaya yang ada, diberikan gratis, dan pemakaiannya diawasi. Pekerja yang menolak memakai APD dapat dikenai sanksi, tetapi tanggung jawab menyediakannya ada pada pengusaha.",
   "hint": "Bolehkah perusahaan memotong gaji untuk membeli helm pekerja?"
  },
  {
   "type": "tf",
   "q": "Dalam hierarki pengendalian bahaya, APD adalah pilihan pertama karena paling murah.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. APD adalah lapisan terakhir. Urutannya: eliminasi, substitusi, pengendalian rekayasa (pengaman, isolasi), pengendalian administratif (prosedur, pelatihan), baru APD. APD tidak menghilangkan bahaya, hanya mengurangi dampaknya jika pengendalian lain gagal.",
   "hint": "Lebih baik mematikan tegangan atau memakai sarung tangan sambil bekerja bertegangan?"
  }
 ],
 "3H.06": [
  {
   "type": "tf",
   "q": "Arus sekitar 10 mA sudah bisa membuat otot mengejang sehingga korban tidak mampu melepaskan pegangannya dari penghantar.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Ambang 'let-go' sekitar 10 mA untuk pria dewasa, lebih rendah untuk wanita dan anak. Di atas itu otot tangan mengunci pada penghantar, memperpanjang durasi sengatan dan memperbesar bahaya.",
   "hint": "Mengapa korban sengatan sering tidak bisa melepaskan kabel yang dipegangnya?"
  },
  {
   "type": "tf",
   "q": "Bahaya sengatan listrik ditentukan oleh tegangan saja; besar arus dan lamanya tidak berpengaruh.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Yang melukai adalah arus yang mengalir melalui tubuh dan lamanya. Arus 50 mA selama beberapa detik dapat memicu fibrilasi jantung. Tegangan menentukan besar arus melalui hukum Ohm dengan tahanan tubuh dan kondisi kulit.",
   "hint": "Apa yang sebenarnya menghentikan jantung: volt atau ampere?"
  }
 ],
 "3H.07": [
  {
   "type": "tf",
   "q": "Busur api (arc flash) menghasilkan suhu ribuan derajat dan energi radiasi yang dapat menyebabkan luka bakar parah dari jarak beberapa meter, tanpa korban menyentuh penghantar.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Suhu busur api bisa mencapai 20.000 °C. Energi insiden diukur dalam cal/cm²; 1,2 cal/cm² sudah menyebabkan luka bakar derajat dua. Ledakan tekanannya (arc blast) melemparkan logam cair dan pecahan.",
   "hint": "Apakah seseorang harus menyentuh busbar untuk terluka oleh busur api?"
  },
  {
   "type": "tf",
   "q": "Busur api hanya bisa terjadi pada tegangan menengah; panel tegangan rendah 400 V aman dari arc flash.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Panel tegangan rendah dekat trafo justru berarus hubung singkat sangat besar, sehingga energi busur apinya bisa lebih tinggi daripada di sisi tegangan menengah. Banyak kecelakaan arc flash serius terjadi di panel LVMDP.",
   "hint": "Energi busur api bergantung pada arus gangguan dan waktu — di mana arus gangguan terbesar?"
  }
 ],
 "3H.08": [
  {
   "type": "tf",
   "q": "Sambungan longgar adalah penyebab umum kebakaran listrik karena tahanan kontaknya menimbulkan panas terus-menerus tanpa membuat MCB trip.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Arus normal melalui sambungan bertahanan tinggi menghasilkan panas lokal yang perlahan menghanguskan isolasi dan memicu api. MCB tidak trip karena arusnya tidak lebih dari nominal. Termografi berkala menemukan titik seperti ini.",
   "hint": "Mengapa MCB tidak melindungi dari sambungan yang longgar?"
  },
  {
   "type": "tf",
   "q": "Kebakaran pada peralatan listrik yang masih bertegangan boleh dipadamkan dengan air.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Air menghantar listrik dan dapat menyengat pemadam. Gunakan APAR CO₂ atau serbuk kimia kering untuk kebakaran listrik (kelas C), dan putuskan sumber listrik lebih dulu jika memungkinkan.",
   "hint": "APAR jenis apa yang aman untuk api di panel listrik?"
  }
 ],
 "3H.09": [
  {
   "type": "tf",
   "q": "Zona 0 adalah area di mana campuran gas mudah terbakar hadir terus-menerus, zona 1 hadir sewaktu-waktu pada operasi normal, dan zona 2 jarang dan hanya sebentar.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Klasifikasi IEC 60079 ini menentukan tingkat proteksi peralatan yang boleh dipasang. Di zona 0 (misalnya di dalam tangki) hanya peralatan intrinsically safe kategori tertinggi yang diizinkan.",
   "hint": "Di dalam tangki bensin, seberapa sering uapnya ada?"
  },
  {
   "type": "tf",
   "q": "Peralatan listrik biasa boleh dipasang di zona 2 karena gasnya jarang muncul.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Zona 2 tetap area berbahaya. Peralatan harus bersertifikat Ex yang sesuai (misalnya Ex n atau Ex e untuk zona 2). 'Jarang' bukan berarti tidak pernah — satu percikan di waktu yang salah cukup untuk ledakan.",
   "hint": "Apa yang terjadi jika kebocoran gas bertepatan dengan kontaktor biasa yang menyala?"
  }
 ],
 "3H.10": [
  {
   "type": "tf",
   "q": "Walk-through identifikasi bahaya listrik memeriksa antara lain kabel terkelupas, panel terbuka, sambungan sementara, beban berlebih pada stopkontak, dan pembumian yang hilang.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Sebagian besar kecelakaan listrik berawal dari kondisi yang terlihat mata jika dicari. Daftar periksa yang sistematis memastikan tidak ada area yang terlewat, dan temuannya diprioritaskan menurut tingkat risikonya.",
   "hint": "Sebutkan tiga kondisi berbahaya yang bisa ditemukan hanya dengan melihat."
  },
  {
   "type": "tf",
   "q": "Bahaya listrik yang belum pernah menyebabkan kecelakaan tidak perlu dicatat dalam laporan identifikasi bahaya.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Identifikasi bahaya justru bertujuan menemukan kondisi berbahaya sebelum kecelakaan terjadi. Panel terbuka yang 'belum pernah' melukai siapa pun tetap berbahaya dan wajib dicatat serta ditindaklanjuti.",
   "hint": "Apa tujuan mencari bahaya: mencatat sejarah atau mencegah masa depan?"
  }
 ],
 "3H.11": [
  {
   "type": "tf",
   "q": "Sarung tangan isolasi kelas 0 untuk pemakaian hingga 1.000 V AC, sedangkan kelas 2 untuk hingga 17.000 V AC.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Kelas 00 (500 V), 0 (1.000 V), 1 (7.500 V), 2 (17.000 V), 3 (26.500 V), dan 4 (36.000 V) menurut tegangan pemakaian maksimum. Kelas harus dipilih sesuai tegangan tertinggi yang mungkin disentuh.",
   "hint": "Untuk bekerja pada jaringan 20 kV, kelas sarung tangan mana yang cukup?"
  },
  {
   "type": "tf",
   "q": "Sarung tangan isolasi kelas mana pun boleh dipakai untuk tegangan berapa pun, karena semuanya berbahan karet.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Ketebalan dan mutu karet tiap kelas diuji hanya sampai tegangan tertentu. Memakai kelas 0 pada 20 kV berarti isolasi tembus dan sengatan fatal. Kelas sarung tangan harus sesuai tegangan kerja.",
   "hint": "Karet setebal 1 mm menahan 1.000 V — apakah menahan 20.000 V?"
  }
 ],
 "3H.12": [
  {
   "type": "tf",
   "q": "Sebelum tiap pemakaian, sarung tangan isolasi diperiksa dengan uji tiup (menggulung dan menekan udara di dalamnya) untuk menemukan lubang kecil.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Lubang sekecil jarum tidak terlihat mata tetapi membuat isolasi gagal. Uji tiup memperlihatkan kebocoran udara. Selain itu, sarung tangan diuji dielektrik di laboratorium secara berkala (umumnya setiap 6 bulan).",
   "hint": "Bagaimana menemukan lubang jarum pada karet tanpa alat laboratorium?"
  },
  {
   "type": "tf",
   "q": "Sarung tangan isolasi karet boleh dipakai langsung tanpa sarung tangan pelindung kulit di luarnya.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Sarung tangan karet mudah robek dan tertusuk. Sarung tangan pelindung kulit (leather protector) dipakai di luarnya untuk melindungi dari kerusakan mekanis, sedangkan sarung tangan katun tipis di dalam menyerap keringat.",
   "hint": "Apa yang melindungi lapisan karet dari kawat tajam dan ujung baut?"
  }
 ],
 "3H.13": [
  {
   "type": "tf",
   "q": "Pakaian tahan api (FR) dipilih dengan nilai ATPV (cal/cm²) yang sama atau lebih besar dari energi insiden busur api di titik kerja.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. ATPV menyatakan energi yang mampu ditahan kain sebelum pemakainya mengalami luka bakar derajat dua. Energi insiden diperoleh dari studi arc flash dan tercantum pada label panel; pakaian harus menyamai atau melampauinya.",
   "hint": "Label panel menyebut 8 cal/cm² — pakaian dengan ATPV berapa yang boleh dipakai?"
  },
  {
   "type": "tf",
   "q": "Pakaian berbahan sintetis biasa (poliester) aman dipakai saat bekerja di panel bertegangan asalkan lengan panjang.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Bahan sintetis meleleh dan menempel di kulit saat terkena busur api, memperparah luka bakar. Pakaian kerja listrik harus berbahan tahan api (FR) atau minimal katun 100% tanpa lapisan sintetis untuk energi rendah.",
   "hint": "Apa yang terjadi pada kaus poliester saat terkena panas 1.000 °C?"
  }
 ],
 "3H.14": [
  {
   "type": "tf",
   "q": "Hot stick berbahan fiberglass memungkinkan petugas mengoperasikan peralatan bertegangan tinggi dari jarak aman, dan harus dijaga tetap bersih dan kering.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Fiberglass adalah isolator yang baik selama permukaannya bersih dan kering. Kotoran dan lembap menjadi jalur arus bocor di permukaan. Hot stick diuji dielektrik berkala dan disimpan dalam tabung pelindung.",
   "hint": "Apa yang membuat tongkat isolasi menjadi penghantar?"
  },
  {
   "type": "tf",
   "q": "Klem pembumian sementara dipasang ke penghantar dulu, baru ke titik pembumian.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Urutannya: klem ke pembumian dulu, baru ke penghantar. Dengan begitu, jika penghantar ternyata masih bertegangan, arus langsung mengalir ke tanah melalui klem, bukan melalui tubuh petugas. Melepasnya dengan urutan terbalik.",
   "hint": "Jika penghantar masih hidup saat klem pertama dipasang, ke mana arusnya akan mengalir?"
  }
 ],
 "3H.15": [
  {
   "type": "tf",
   "q": "Metode tiga titik: uji tester pada sumber yang diketahui bertegangan, uji rangkaian yang akan dikerjakan, lalu uji ulang pada sumber bertegangan untuk memastikan tester masih berfungsi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Tester yang rusak menunjukkan 'nol' pada rangkaian yang sebenarnya hidup. Uji sebelum dan sesudah pada sumber yang diketahui hidup membuktikan alatnya bekerja saat pengukuran dilakukan.",
   "hint": "Tester menunjukkan 0 V — bagaimana Anda tahu itu karena rangkaian mati, bukan karena tester rusak?"
  },
  {
   "type": "tf",
   "q": "Voltage tester tanpa kontak (NCV) cukup dijadikan satu-satunya alat untuk memastikan rangkaian bebas tegangan sebelum bekerja.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. NCV berguna untuk pemeriksaan awal, tetapi bisa gagal mendeteksi tegangan pada kabel berpelindung, kabel berselubung logam, atau tegangan DC. Verifikasi bebas tegangan memerlukan tester kontak dengan metode tiga titik.",
   "hint": "Apakah NCV bisa membaca tegangan di dalam kabel berarmor logam?"
  }
 ],
 "3H.16": [
  {
   "type": "tf",
   "q": "LOTO mengharuskan energi yang tersimpan — kapasitor, pegas, tekanan, beban tergantung — dilepaskan atau diamankan, tidak cukup hanya memutus sakelar utama.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Memutus suplai tidak menghilangkan energi yang sudah tersimpan. Kapasitor bank harus dilepas muatannya, pegas mekanis ditahan, dan tekanan dilepas sebelum verifikasi energi nol.",
   "hint": "Sakelar sudah off — apa yang masih bisa bergerak atau menyengat?"
  },
  {
   "type": "tf",
   "q": "Label (tag) peringatan saja tanpa gembok sudah memenuhi syarat LOTO.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Label hanya memberi informasi dan mudah diabaikan atau dilepas. Gembok (lock) secara fisik mencegah pengoperasian. Tag tanpa lock hanya dibenarkan jika pengunci fisik benar-benar tidak mungkin dipasang, dengan tindakan pengaman tambahan.",
   "hint": "Apa yang menghentikan orang lain menyalakan sakelar: kertas atau gembok?"
  }
 ],
 "3H.17": [
  {
   "type": "tf",
   "q": "Lima aturan emas kerja listrik: putus sumber, amankan dari penyambungan kembali, verifikasi bebas tegangan, bumikan dan hubung singkat, lalu lindungi dari bagian bertegangan di sekitarnya.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Kelima langkah ini adalah standar internasional (EN 50110) untuk bekerja pada instalasi yang dipadamkan. Urutannya tidak boleh dibalik: verifikasi bebas tegangan harus mendahului pembumian.",
   "hint": "Mengapa pembumian dipasang setelah, bukan sebelum, verifikasi bebas tegangan?"
  },
  {
   "type": "tf",
   "q": "Jika rangkaian sudah diverifikasi bebas tegangan, pembumian tidak diperlukan lagi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Tegangan bisa muncul kembali karena kesalahan penyambungan, induksi dari saluran paralel, atau genset yang hidup. Pembumian dan hubung singkat memastikan jika itu terjadi, arus langsung mengalir ke tanah dan proteksi bekerja, bukan melalui petugas.",
   "hint": "Apa yang melindungi petugas jika seseorang keliru menutup pemutus di gardu lain?"
  }
 ],
 "3H.18": [
  {
   "type": "tf",
   "q": "Izin kerja (PTW) memastikan pekerjaan berbahaya disetujui pihak berwenang, kondisinya diperiksa, dan pihak lain mengetahui ada pekerjaan berlangsung.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. PTW menuliskan lingkup, lokasi, waktu, tindakan pengaman, dan tanda tangan pemberi dan penerima izin. Ia mencegah dua regu bekerja pada sistem yang sama tanpa saling tahu, dan memastikan isolasi diverifikasi sebelum mulai.",
   "hint": "Bagaimana regu gardu tahu ada orang sedang bekerja di saluran yang mereka akan beri tegangan?"
  },
  {
   "type": "tf",
   "q": "JSA (Job Safety Analysis) menguraikan pekerjaan menjadi langkah-langkah, mengidentifikasi bahaya tiap langkah, dan menetapkan pengendaliannya sebelum pekerjaan dimulai.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. JSA dibuat bersama pelaksana, sehingga bahaya yang hanya terlihat dari sudut pandang pekerja ikut tercatat. Hasilnya dipakai saat briefing dan menjadi lampiran izin kerja.",
   "hint": "Siapa yang paling tahu bahaya di langkah ketiga suatu pekerjaan: manajer atau yang mengerjakannya?"
  }
 ],
 "3H.19": [
  {
   "type": "tf",
   "q": "Batas busur api (arc flash boundary) adalah jarak dari sumber di mana energi insiden turun menjadi 1,2 cal/cm²; di dalam batas itu diperlukan APD tahan busur api.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pada 1,2 cal/cm² kulit terbuka mengalami luka bakar derajat dua. Siapa pun yang berada di dalam batas ini saat ada kemungkinan busur api harus memakai APD sesuai tingkat energinya.",
   "hint": "Pada jarak berapa dari panel seseorang boleh berdiri tanpa baju tahan api?"
  },
  {
   "type": "tf",
   "q": "Batas pendekatan (approach boundary) untuk bahaya sengatan sama besarnya untuk semua tegangan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Makin tinggi tegangan, makin jauh jarak yang bisa dilompati busur listrik, sehingga batas pendekatan terbatas dan terlarang makin besar. Tabel NFPA 70E memberi jarak berbeda untuk 400 V, 20 kV, dan 150 kV.",
   "hint": "Bisakah berdiri sedekat pada busbar 150 kV seperti pada busbar 400 V?"
  }
 ],
 "3H.20": [
  {
   "type": "tf",
   "q": "Area kerja listrik harus dibatasi dengan barikade dan rambu agar orang yang tidak berkepentingan tidak masuk ke zona berbahaya.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Barikade fisik dan rambu 'Dilarang Masuk — Pekerjaan Listrik' mencegah orang lewat, terutama di area publik. Pengawas memastikan zona tetap tertutup selama pekerjaan berlangsung.",
   "hint": "Apa yang mencegah pejalan kaki mendekati kabel yang sedang dikerjakan di trotoar?"
  },
  {
   "type": "tf",
   "q": "Untuk pekerjaan singkat kurang dari 30 menit, barikade dan rambu tidak diperlukan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Kecelakaan terjadi dalam sekejap; durasi pekerjaan tidak mengurangi bahayanya. Barikade minimal (kerucut, pita, rambu) tetap wajib untuk pekerjaan sesingkat apa pun di area yang bisa dilalui orang.",
   "hint": "Berapa detik yang dibutuhkan anak untuk menyentuh kabel terbuka?"
  }
 ],
 "3H.21": [
  {
   "type": "tf",
   "q": "Saat menolong korban sengatan listrik, langkah pertama adalah memutus sumber listrik atau menjauhkan korban dengan benda isolator, bukan langsung menyentuhnya.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Korban yang masih bersentuhan dengan penghantar hidup akan menyengat penolong. Matikan sakelar, cabut steker, atau dorong korban dengan kayu kering. Setelah aman, periksa napas dan nadi lalu mulai RJP jika perlu.",
   "hint": "Apa yang terjadi pada penolong yang langsung memegang korban yang masih memegang kabel?"
  },
  {
   "type": "tf",
   "q": "Korban sengatan listrik yang sudah sadar dan tampak baik tidak perlu dibawa ke fasilitas kesehatan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Sengatan listrik dapat menyebabkan gangguan irama jantung yang muncul beberapa jam kemudian, serta luka bakar dalam yang tidak terlihat. Semua korban sengatan bertegangan tinggi atau dengan arus melalui dada harus diperiksa medis.",
   "hint": "Apa yang bisa terjadi pada jantung beberapa jam setelah sengatan?"
  }
 ],
 "3H.22": [
  {
   "type": "tf",
   "q": "Kompresi dada pada RJP dewasa dilakukan dengan kedalaman 5–6 cm dan laju 100–120 kali per menit, dengan perbandingan 30 kompresi : 2 napas bantuan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Ini pedoman AHA/ILCOR terkini. Kompresi yang terlalu dangkal atau lambat tidak memompa darah ke otak. Jika tidak terlatih memberi napas, kompresi terus-menerus tanpa henti tetap jauh lebih baik daripada tidak melakukan apa pun.",
   "hint": "Seberapa dalam dan seberapa cepat dada harus ditekan?"
  },
  {
   "type": "tf",
   "q": "AED hanya boleh digunakan oleh tenaga medis.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. AED dirancang untuk orang awam: alat memberi panduan suara, menganalisis irama jantung sendiri, dan hanya memberi kejut jika diperlukan. Makin cepat AED dipakai, makin besar peluang hidup — setiap menit tunda menurunkan peluang sekitar 10%.",
   "hint": "Mengapa AED ditaruh di mal dan bandara, bukan hanya di rumah sakit?"
  }
 ],
 "3H.23": [
  {
   "type": "tf",
   "q": "Luka bakar listrik sering lebih parah dari yang terlihat karena arus merusak jaringan di dalam tubuh sepanjang jalur masuk ke keluar.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Luka di kulit hanya titik masuk dan keluar; otot, pembuluh darah, dan saraf di antaranya bisa rusak parah. Korban luka bakar listrik memerlukan pemeriksaan medis meskipun luka luarnya kecil.",
   "hint": "Dua titik hitam kecil di tangan dan kaki — apa yang mungkin terjadi di antaranya?"
  },
  {
   "type": "tf",
   "q": "Luka bakar sebaiknya diolesi pasta gigi atau mentega untuk mendinginkan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Pasta gigi, mentega, atau minyak menahan panas dan mengundang infeksi. Pertolongan yang benar: dinginkan dengan air mengalir bersih bersuhu ruang selama 20 menit, tutup dengan kain bersih tidak berbulu, dan segera ke fasilitas kesehatan.",
   "hint": "Apa yang benar-benar menurunkan suhu jaringan yang terbakar?"
  }
 ],
 "3H.24": [
  {
   "type": "tf",
   "q": "Prosedur darurat mencakup evakuasi ke titik kumpul, pemadaman awal bila aman, dan komunikasi ke pihak berwenang dengan urutan dan penanggung jawab yang jelas.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Saat darurat tidak ada waktu berunding. Setiap orang harus tahu jalur evakuasi, siapa yang memadamkan, siapa yang menghubungi damkar, dan siapa yang menghitung orang di titik kumpul.",
   "hint": "Siapa yang memastikan semua orang sudah keluar, dan bagaimana caranya?"
  },
  {
   "type": "tf",
   "q": "Saat alarm kebakaran berbunyi, lift adalah jalur evakuasi tercepat.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Lift bisa berhenti saat listrik padam dan poros lift menjadi cerobong asap. Evakuasi selalu melalui tangga darurat. Lift hanya dipakai petugas pemadam dengan mode kendali khusus.",
   "hint": "Apa yang terjadi pada lift jika listrik gedung dipadamkan saat kebakaran?"
  }
 ],
 "3H.25": [
  {
   "type": "tf",
   "q": "Drill tanggap darurat berkala mengungkap kelemahan rencana — pintu darurat terkunci, alarm tidak terdengar, orang tidak tahu titik kumpul — sebelum kejadian sebenarnya.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Rencana di atas kertas sering berbeda dari kenyataan. Drill yang dievaluasi jujur, lalu rencananya diperbaiki, membuat respons darurat sungguhan lebih cepat dan tertib.",
   "hint": "Bagaimana tahu pintu darurat tidak terhalang tumpukan barang tanpa mencobanya?"
  },
  {
   "type": "tf",
   "q": "Drill cukup dilakukan sekali saat gedung baru dihuni.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Penghuni berganti, tata letak berubah, dan ingatan memudar. Drill perlu diulang berkala (umumnya minimal setahun sekali, lebih sering untuk fasilitas berisiko tinggi) agar semua orang siap.",
   "hint": "Karyawan yang masuk tahun ini — sudahkah mereka tahu jalur evakuasi?"
  }
 ],
 "3H.26": [
  {
   "type": "tf",
   "q": "Pemeriksaan harian panel meliputi suhu, bau hangus, suara dengung tidak wajar, indikator lampu, dan kondisi pintu serta segel.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pemeriksaan sederhana dengan panca indera menangkap banyak masalah awal: bau isolasi terbakar, dengung kontaktor yang longgar, atau lampu fasa yang padam. Temuan dicatat dan ditindaklanjuti sebelum berkembang.",
   "hint": "Apa yang bisa dicium, didengar, dan dilihat pada panel yang mulai bermasalah?"
  },
  {
   "type": "tf",
   "q": "Daftar periksa harian hanya formalitas; jika diisi tanpa benar-benar memeriksa, tidak ada dampaknya.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Daftar periksa yang diisi tanpa memeriksa lebih berbahaya daripada tidak ada, karena memberi rasa aman palsu dan menyembunyikan masalah. Pengawas perlu memverifikasi secara acak bahwa pemeriksaan benar-benar dilakukan.",
   "hint": "Apa gunanya centang 'normal' pada panel yang sebenarnya berbau hangus?"
  }
 ],
 "3H.27": [
  {
   "type": "tf",
   "q": "Titik yang suhunya jauh lebih tinggi dari titik serupa di sebelahnya (misalnya satu terminal fasa lebih panas 30 °C dari dua lainnya) menandakan sambungan bermasalah yang perlu segera ditangani.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Perbandingan dengan komponen serupa (delta T) adalah cara paling andal menilai termografi. Selisih di atas 20–30 °C umumnya dikategorikan serius dan dijadwalkan perbaikan segera; di atas 40 °C berarti darurat.",
   "hint": "Mengapa suhu terminal dibandingkan dengan terminal sebelahnya, bukan dengan suhu ruangan?"
  },
  {
   "type": "tf",
   "q": "Termografi panel bisa dilakukan dari luar pintu panel yang tertutup, karena kamera termal menembus logam.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Kamera termal hanya membaca suhu permukaan; pintu logam menghalangi pandangan ke sambungan di dalamnya. Pintu harus dibuka oleh petugas yang berwenang dengan APD sesuai, atau panel dilengkapi jendela inspeksi inframerah.",
   "hint": "Bisakah kamera termal melihat suhu tangan Anda di balik pelat baja?"
  }
 ],
 "3H.28": [
  {
   "type": "tf",
   "q": "Tahanan isolasi instalasi tegangan rendah diukur dengan megger 500 V, dan nilainya harus jauh di atas batas minimum agar arus bocor tetap kecil.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. PUIL menetapkan batas minimum tahanan isolasi (dalam orde megaohm) untuk instalasi tegangan rendah. Nilai yang merosot dari pengukuran sebelumnya menandakan isolasi lembap atau menua meskipun masih di atas batas.",
   "hint": "Apa yang dicari dari pengukuran tahanan isolasi: nilai mutlak saja atau juga trennya?"
  },
  {
   "type": "tf",
   "q": "Tahanan pentanahan sebesar 50 Ω sudah memenuhi syarat untuk semua jenis instalasi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Nilai yang lazim disyaratkan adalah 5 Ω atau kurang untuk instalasi umum, dan jauh lebih rendah (sekitar 1 Ω) untuk gardu dan fasilitas kritis. Tahanan 50 Ω membuat tegangan sentuh saat gangguan menjadi berbahaya.",
   "hint": "Dengan arus gangguan 10 A dan tahanan 50 Ω, berapa tegangan pada badan peralatan?"
  }
 ],
 "3H.29": [
  {
   "type": "tf",
   "q": "Melaporkan near-miss (hampir celaka) memberi peluang memperbaiki bahaya sebelum ada korban, dan tidak boleh dijadikan dasar hukuman bagi pelapor.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Setiap kecelakaan serius didahului banyak near-miss. Budaya pelaporan yang terbuka — tanpa menyalahkan — memberi data untuk perbaikan. Menghukum pelapor hanya membuat near-miss disembunyikan.",
   "hint": "Apa yang terjadi jika pekerja takut melaporkan hampir celaka?"
  },
  {
   "type": "tf",
   "q": "Kejadian yang tidak menimbulkan cedera atau kerusakan tidak perlu didokumentasikan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Near-miss adalah indikator utama (leading indicator) K3. Kabel yang hampir tersentuh atau tangga yang hampir jatuh menunjukkan bahaya yang nyata; mendokumentasikannya memungkinkan analisis pola dan pencegahan.",
   "hint": "Sepuluh kali hampir celaka di tempat yang sama — apa yang akan terjadi kesebelas kalinya?"
  }
 ],
 "3H.30": [
  {
   "type": "tf",
   "q": "Toolbox meeting adalah pengarahan singkat sebelum kerja untuk membahas pekerjaan hari itu, bahayanya, pengendaliannya, dan APD yang diperlukan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pertemuan 5–15 menit ini memastikan seluruh regu paham lingkup dan bahaya spesifik hari itu, termasuk perubahan kondisi seperti cuaca atau pekerjaan lain di dekatnya. Kehadiran dicatat sebagai bukti pembinaan.",
   "hint": "Kapan waktu terbaik mengingatkan bahaya pekerjaan: sebelum mulai atau setelah kejadian?"
  },
  {
   "type": "tf",
   "q": "Toolbox meeting boleh dilewati jika regu sudah berpengalaman mengerjakan pekerjaan yang sama.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Pekerjaan yang 'sama' selalu punya kondisi berbeda: cuaca, peralatan, orang baru, atau pekerjaan lain di sekitarnya. Rutinitas justru menurunkan kewaspadaan, sehingga pengingat singkat setiap hari tetap diperlukan.",
   "hint": "Apa yang berbeda hari ini dibanding kemarin meski pekerjaannya sama?"
  }
 ],
 "4A.01": [
  {
   "type": "tf",
   "q": "Studi aliran daya menghasilkan tegangan tiap bus, aliran daya tiap cabang, dan rugi-rugi, sedangkan studi hubung singkat menghasilkan arus gangguan untuk menentukan kapasitas pemutus.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Keduanya saling melengkapi: aliran daya memastikan tegangan dan pembebanan dalam batas saat operasi normal; hubung singkat memastikan pemutus dan kabel tahan terhadap arus gangguan terburuk.",
   "hint": "Pertanyaan apa yang dijawab tiap studi: kondisi normal atau kondisi gangguan?"
  },
  {
   "type": "tf",
   "q": "Kapasitas pemutus (breaking capacity) MCCB cukup dipilih berdasarkan arus beban maksimum.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Breaking capacity harus lebih besar dari arus hubung singkat prospektif di titik pemasangan, yang bisa puluhan kA meskipun arus bebannya hanya ratusan ampere. Pemutus berkapasitas kurang bisa meledak saat memutus gangguan.",
   "hint": "Arus mana yang harus sanggup dipadamkan pemutus: arus beban atau arus gangguan?"
  }
 ],
 "4A.02": [
  {
   "type": "tf",
   "q": "Koordinasi proteksi diatur agar pengaman terdekat dengan gangguan trip lebih dulu, dengan selang waktu (grading margin) sekitar 0,2–0,4 detik terhadap pengaman di hulunya.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Selang waktu itu menampung waktu buka pemutus, kesalahan relai, dan overshoot. Tanpa margin, pengaman hulu bisa trip bersamaan dan memadamkan area yang lebih luas dari perlu.",
   "hint": "Mengapa kurva relai hulu harus berada di atas kurva relai hilir pada grafik waktu-arus?"
  },
  {
   "type": "tf",
   "q": "Studi koordinasi cukup dilakukan sekali saat instalasi baru; penambahan trafo atau pembangkit tidak mengubah hasilnya.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Trafo baru atau genset paralel mengubah arus hubung singkat dan arah aliran, sehingga setelan lama bisa tidak selektif atau tidak sensitif. Studi diperbarui setiap ada perubahan sistem yang berarti.",
   "hint": "Apa yang berubah pada arus gangguan jika trafo diganti dengan yang lebih besar?"
  }
 ],
 "4A.03": [
  {
   "type": "tf",
   "q": "Hasil simulasi ETAP/SKM hanya seakurat data masukannya: panjang dan ukuran kabel, impedansi trafo, dan setelan relai harus sesuai kondisi lapangan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Perangkat lunak menghitung dengan tepat apa pun yang dimasukkan. Impedansi trafo yang ditebak atau panjang kabel yang salah menghasilkan arus gangguan dan koordinasi yang keliru — dengan tampilan yang meyakinkan.",
   "hint": "Apa arti 'garbage in, garbage out' untuk studi sistem tenaga?"
  },
  {
   "type": "tf",
   "q": "Dengan perangkat lunak simulasi, insinyur tidak perlu lagi memahami dasar perhitungan hubung singkat.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Tanpa pemahaman dasar, insinyur tidak bisa mengenali hasil yang janggal akibat kesalahan model. Perhitungan tangan sederhana untuk memeriksa orde besaran tetap menjadi kebiasaan insinyur yang baik.",
   "hint": "Bagaimana Anda tahu hasil 80 kA pada panel kecil itu salah, jika tidak bisa memperkirakan sendiri?"
  }
 ],
 "4A.04": [
  {
   "type": "tf",
   "q": "Kapasitas genset harus memperhitungkan arus start motor besar dan penambahan beban bertahap, bukan hanya jumlah daya beban tunak.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Motor yang distart langsung menarik 6–8 kali arus nominal dan menjatuhkan tegangan genset. Penambahan beban bertahap (step load) dibatasi agar frekuensi dan tegangan genset tidak jatuh di luar batas.",
   "hint": "Apa yang terjadi pada tegangan genset 100 kVA saat motor 30 kW distart langsung?"
  },
  {
   "type": "tf",
   "q": "Solar dalam tangki genset darurat dapat disimpan bertahun-tahun tanpa perawatan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Solar menua, menyerap air, dan ditumbuhi mikroba yang menyumbat filter. Genset darurat yang jarang jalan justru berisiko gagal karena bahan bakarnya rusak. Diperlukan pembersihan (fuel polishing) atau rotasi bahan bakar berkala.",
   "hint": "Mengapa genset yang jarang dipakai justru sering gagal start?"
  }
 ],
 "4A.05": [
  {
   "type": "tf",
   "q": "UPS online (double conversion) menyuplai beban dari inverter terus-menerus sehingga tidak ada waktu peralihan saat listrik padam.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pada UPS online, AC diubah ke DC lalu kembali ke AC secara terus-menerus; baterai sudah berada di jalur itu, sehingga padam PLN tidak menimbulkan jeda. UPS offline/line-interactive memerlukan waktu peralihan beberapa milidetik.",
   "hint": "Pada UPS jenis apa beban selalu dilayani inverter, meski PLN normal?"
  },
  {
   "type": "tf",
   "q": "Baterai VRLA pada UPS bertahan 15 tahun tanpa penggantian.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Umur baterai VRLA umumnya 3–5 tahun, lebih pendek lagi di ruangan panas (setiap kenaikan 10 °C memangkas umurnya sekitar separuh). Pemantauan tegangan dan impedansi sel serta penggantian terjadwal mencegah UPS gagal saat dibutuhkan.",
   "hint": "Apa yang terjadi pada umur baterai di ruang UPS bersuhu 35 °C?"
  }
 ],
 "4A.06": [
  {
   "type": "tf",
   "q": "Sistem daya darurat perlu diuji berkala dengan beban nyata — bukan hanya start tanpa beban — untuk memastikan genset, ATS, dan UPS bekerja berurutan saat PLN padam.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Standar seperti NFPA 110 mensyaratkan uji bulanan berbeban dan uji tahunan yang lebih lama. Uji tanpa beban tidak mengungkap ATS yang macet, genset yang tidak sanggup memikul beban, atau UPS yang baterainya lemah.",
   "hint": "Genset start normal tanpa beban — apakah itu membuktikan ia sanggup memikul rumah sakit?"
  },
  {
   "type": "tf",
   "q": "Beban keselamatan jiwa (lampu darurat, pompa kebakaran, lift pemadam) boleh dicampur dalam satu sirkuit dengan beban umum agar hemat kabel.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Beban keselamatan jiwa harus disuplai melalui jalur tersendiri yang terpisah dari beban umum, dengan ATS dan kabel tahan api sendiri, agar gangguan pada beban umum tidak memadamkannya saat darurat.",
   "hint": "Apa yang terjadi pada pompa kebakaran jika MCB sirkuit bersamanya trip karena stopkontak?"
  }
 ],
 "4A.07": [
  {
   "type": "tf",
   "q": "BACnet umum dipakai untuk sistem HVAC dan BMS, KNX untuk otomasi pencahayaan dan ruang, sedangkan Modbus adalah protokol sederhana yang banyak dipakai meter dan peralatan lapangan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Tiap protokol lahir dari kebutuhan berbeda. BMS modern biasanya memakai gateway agar perangkat berprotokol berbeda bisa saling bertukar data dalam satu tampilan.",
   "hint": "Protokol apa yang paling sering dijumpai pada power meter dan VFD?"
  },
  {
   "type": "tf",
   "q": "Semua perangkat BMS dari berbagai merek pasti langsung saling berkomunikasi tanpa konfigurasi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Meski memakai protokol terbuka yang sama, tiap perangkat punya daftar titik data (object/register) yang harus dipetakan. Integrasi memerlukan dokumentasi titik data, konfigurasi gateway, dan pengujian.",
   "hint": "Apa yang harus dipetakan agar BMS tahu register 40001 di meter itu berarti tegangan fasa R?"
  }
 ],
 "4A.08": [
  {
   "type": "tf",
   "q": "Pencahayaan pintar dengan sensor kehadiran dan cahaya matahari (daylight harvesting) dapat menghemat 30–50% energi pencahayaan dibanding sakelar manual.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Lampu mati otomatis saat ruangan kosong dan meredup saat cahaya matahari cukup. Dengan DALI, tiap luminer bisa dialamati dan diredupkan sendiri-sendiri, sehingga pengaturannya sangat fleksibel.",
   "hint": "Berapa lama lampu koridor kantor menyala tanpa ada orang jika hanya pakai sakelar?"
  },
  {
   "type": "tf",
   "q": "DALI adalah protokol pencahayaan yang hanya bisa menyalakan dan mematikan lampu, tanpa kemampuan meredupkan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. DALI (Digital Addressable Lighting Interface) justru dirancang untuk peredupan digital yang halus dan pengalamatan tiap luminer, serta umpan balik status (lampu rusak, jam operasi). Nyala-mati saja bisa dilakukan sakelar biasa.",
   "hint": "Apa arti 'addressable' dan 'digital' pada DALI?"
  }
 ],
 "4A.09": [
  {
   "type": "tf",
   "q": "Sub-metering memisahkan konsumsi per sistem (HVAC, pencahayaan, stopkontak, lift), sehingga pemborosan bisa dilacak ke sumbernya, bukan hanya terlihat sebagai total tagihan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Satu meter utama hanya menunjukkan total. Dengan sub-meter, kenaikan konsumsi bisa diketahui berasal dari chiller atau dari beban stopkontak, dan efek setiap tindakan hemat bisa diukur.",
   "hint": "Tagihan naik 10% — bagaimana tahu sistem mana yang bertanggung jawab?"
  },
  {
   "type": "tf",
   "q": "Dasbor energi hanya bermanfaat jika ada orang yang memantau dan menindaklanjutinya.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Data yang tidak dibaca tidak menghemat apa pun. Dasbor harus disertai penanggung jawab, alarm untuk penyimpangan, dan rutinitas tinjauan mingguan agar temuan berubah menjadi tindakan.",
   "hint": "Siapa yang membaca grafik konsumsi malam hari yang tiba-tiba naik?"
  }
 ],
 "4A.10": [
  {
   "type": "tf",
   "q": "Pengguna energi 6.000 TOE per tahun atau lebih wajib melakukan audit energi secara berkala dan melaporkannya, sesuai PP 70/2009 tentang Konservasi Energi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Ambang 6.000 TOE menyasar gedung besar dan industri. Auditnya dilakukan auditor bersertifikat mengikuti standar seperti SNI ISO 50002, dan hasil beserta rencana tindak lanjutnya dilaporkan ke pemerintah.",
   "hint": "Berapa ambang konsumsi yang memicu kewajiban audit energi?"
  },
  {
   "type": "tf",
   "q": "ISO 50002 adalah standar sistem manajemen energi yang bisa disertifikasi seperti ISO 50001.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. ISO 50002 adalah panduan proses audit energi (perencanaan, pengumpulan data, analisis, pelaporan), bukan sistem manajemen. Sertifikasi sistem manajemen energi mengacu pada ISO 50001; audit menurut ISO 50002 sering menjadi masukan baginya.",
   "hint": "Mana yang standar 'audit' dan mana yang standar 'sistem manajemen'?"
  }
 ],
 "4A.11": [
  {
   "type": "tf",
   "q": "Simple payback dihitung dengan membagi biaya investasi dengan penghematan tahunan, dan menjadi ukuran awal yang mudah dipahami pemilik gedung.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Investasi Rp 200 juta yang menghemat Rp 80 juta per tahun memiliki payback 2,5 tahun. Untuk keputusan besar, ukuran ini dilengkapi NPV dan IRR yang memperhitungkan nilai waktu uang dan umur peralatan.",
   "hint": "Investasi Rp 300 juta, hemat Rp 100 juta/tahun — berapa tahun balik modal?"
  },
  {
   "type": "tf",
   "q": "Dalam model ESCO, pemilik gedung menanggung seluruh risiko jika penghematan tidak tercapai.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Justru inti ESCO adalah ESCO yang menanggung risiko kinerja: lewat kontrak guaranteed savings ESCO menjamin besar penghematan, dan lewat shared savings ESCO baru dibayar dari penghematan yang benar-benar terjadi.",
   "hint": "Dari mana ESCO mendapat bayaran pada skema shared savings?"
  }
 ],
 "4A.12": [
  {
   "type": "tf",
   "q": "Lift modern dengan drive regeneratif mengembalikan energi ke jaringan gedung saat kabin turun berbeban atau naik kosong.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Motor bekerja sebagai generator saat menahan beban yang bergerak searah gravitasi. Drive regeneratif menyalurkan energi itu kembali alih-alih membuangnya sebagai panas di resistor pengereman, menghemat 20–40% energi lift.",
   "hint": "Ke mana energi pengereman lift pergi pada drive biasa?"
  },
  {
   "type": "tf",
   "q": "Pada gedung komersial, konsumsi lift jauh lebih besar daripada konsumsi HVAC.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Lift biasanya hanya 3–8% konsumsi gedung, sedangkan HVAC 40–60%. Prioritas efisiensi tetap pada sistem pendingin, meski lift regeneratif dan mode siaga tetap layak dilakukan.",
   "hint": "Sistem mana yang menyala terus di seluruh lantai sepanjang jam kerja?"
  }
 ],
 "4A.13": [
  {
   "type": "tf",
   "q": "Sistem alarm kebakaran addressable dapat menunjukkan detektor mana persisnya yang aktif, sedangkan sistem konvensional hanya menunjukkan zona.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pada sistem addressable tiap perangkat punya alamat di loop, sehingga panel menampilkan 'detektor asap lantai 3 ruang server'. Sistem konvensional mengelompokkan banyak detektor dalam satu zona kabel, sehingga lokasinya harus dicari.",
   "hint": "Saat alarm berbunyi di gedung 20 lantai, informasi apa yang paling dibutuhkan petugas?"
  },
  {
   "type": "tf",
   "q": "Kabel loop alarm kebakaran addressable boleh memakai kabel data biasa karena sinyalnya digital.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Loop alarm kebakaran harus tetap berfungsi saat kebakaran, sehingga memakai kabel tahan api (fire resistant) sesuai standar, dengan rute dan penyangga tahan api. Kabel biasa meleleh dan memutus komunikasi justru saat dibutuhkan.",
   "hint": "Kabel apa yang harus tetap utuh saat api sudah menjalar di plafon?"
  }
 ],
 "4A.14": [
  {
   "type": "tf",
   "q": "Saat alarm kebakaran aktif, sistem terintegrasi menghentikan AHU agar asap tidak menyebar, menghidupkan kipas presurisasi tangga, dan mengarahkan lift ke lantai dasar.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Integrasi fire-HVAC-BMS-lift memastikan respons otomatis yang terkoordinasi: asap tidak dihembuskan ke lantai lain, tangga darurat bebas asap, dan lift tidak terjebak di lantai yang terbakar.",
   "hint": "Apa yang terjadi jika AHU terus menghembus udara dari lantai yang terbakar?"
  },
  {
   "type": "tf",
   "q": "Integrasi antar sistem cukup diuji per sistem; uji skenario kebakaran menyeluruh tidak diperlukan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Tiap sistem bisa lulus uji sendiri tetapi gagal bekerja bersama karena sinyal antar sistem tidak tersambung. Uji integrasi (cause-and-effect test) mensimulasikan alarm dan memverifikasi semua respons terjadi sesuai matriks.",
   "hint": "Detektor bekerja, AHU bisa dimatikan — tetapi apakah sinyal dari detektor sampai ke AHU?"
  }
 ],
 "4A.15": [
  {
   "type": "tf",
   "q": "Gardu distribusi gedung tegangan menengah umumnya terdiri dari kubikel masuk (incoming), kubikel metering, dan kubikel keluar (outgoing) ke trafo, mengikuti standar PLN.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Kubikel incoming menerima suplai 20 kV dari PLN, kubikel metering berisi CT/PT untuk pengukuran transaksi, dan kubikel outgoing melindungi trafo pelanggan. Konstruksinya diperiksa PLN sebelum diberi tegangan.",
   "hint": "Di kubikel mana CT dan PT untuk kWh meter PLN dipasang?"
  },
  {
   "type": "tf",
   "q": "Trafo distribusi gedung boleh ditempatkan di ruang tanpa ventilasi asalkan pintunya tertutup rapat.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Trafo membuang panas rugi-rugi terus-menerus. Ruang tanpa ventilasi membuat suhu naik, umur isolasi memendek, dan kapasitas trafo turun. Ruang trafo memerlukan ventilasi alami atau paksa yang dihitung berdasarkan rugi trafo.",
   "hint": "Trafo 1.000 kVA dengan rugi 10 kW — ke mana panas 10 kW itu pergi?"
  }
 ],
 "4A.16": [
  {
   "type": "tf",
   "q": "FAT (Factory Acceptance Test) dilakukan di pabrik sebelum switchgear dikirim, sedangkan SAT (Site Acceptance Test) dilakukan di lokasi setelah terpasang dan terhubung.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. FAT memverifikasi rancangan dan fungsi di lingkungan terkendali sehingga cacat diperbaiki sebelum kirim. SAT memverifikasi pemasangan, pengkabelan lapangan, dan interaksi dengan sistem lain.",
   "hint": "Cacat pengkabelan internal kubikel lebih murah diperbaiki di mana?"
  },
  {
   "type": "tf",
   "q": "Uji tegangan tinggi (hi-pot) pada kubikel 20 kV baru bisa dilewati jika kubikel tampak bersih dan baru.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 1,
   "explain": "SALAH. Retak isolator, kelembapan, atau benda asing yang tertinggal saat pemasangan tidak terlihat mata. Uji tahan tegangan frekuensi daya memastikan isolasi sanggup sebelum diberi tegangan; melewatinya berisiko ledakan saat energize.",
   "hint": "Apa yang bisa tertinggal di dalam kubikel setelah pemasangan dan tak terlihat dari luar?"
  }
 ],
 "4B.01": [
  {
   "type": "tf",
   "q": "Relai numerik menggabungkan banyak fungsi proteksi dalam satu perangkat, merekam kejadian gangguan, dan dapat berkomunikasi lewat IEC 61850.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Satu relai numerik bisa berisi arus lebih, gangguan tanah, diferensial, dan fungsi lain sekaligus, dengan rekaman osilografi yang memudahkan analisis pasca-gangguan. Relai elektromekanis lama hanya satu fungsi per perangkat.",
   "hint": "Berapa relai elektromekanis dibutuhkan untuk menggantikan satu relai numerik proteksi trafo?"
  }
 ],
 "4B.02": [
  {
   "type": "tf",
   "q": "Kurva waktu-arus (TCC) relai, sekering, dan pemutus diplot pada satu grafik log-log untuk memastikan kurva hilir selalu berada di bawah kurva hulu.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Jika kurva saling memotong, ada rentang arus di mana pengaman hulu trip lebih dulu dan memadamkan area yang lebih luas. Grafik TCC membuat selektivitas terlihat di seluruh rentang arus gangguan.",
   "hint": "Apa arti dua kurva yang saling memotong pada grafik TCC?"
  }
 ],
 "4B.03": [
  {
   "type": "tf",
   "q": "Pemutus vakum kini paling umum untuk kubikel 20 kV karena hampir bebas perawatan dan tidak memakai gas rumah kaca, sedangkan SF6 lebih banyak untuk tegangan tinggi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pada tegangan menengah, ruang vakum kecil sudah cukup memadamkan busur, tahan puluhan ribu operasi, dan tidak perlu pemantauan gas. SF6 tetap dominan di 150 kV ke atas karena kemampuan isolasinya.",
   "hint": "Media pemutus apa yang tidak perlu dipantau kerapatannya?"
  }
 ],
 "4B.04": [
  {
   "type": "tf",
   "q": "Setelah kabel tegangan menengah disambung dan diterminasi, dilakukan uji tegangan tinggi (misalnya VLF) untuk memastikan tidak ada cacat pemasangan sebelum diberi tegangan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Sebagian besar kegagalan kabel MV berasal dari sambungan dan terminasi yang dikerjakan di lapangan. Uji VLF pada tegangan di atas nominal selama waktu tertentu mengungkap cacat isolasi yang tidak terlihat.",
   "hint": "Bagian kabel mana yang paling sering gagal, dan mengapa harus diuji sebelum energize?"
  }
 ],
 "4B.05": [
  {
   "type": "tf",
   "q": "Penerapan ISO 50001 memerlukan komitmen manajemen puncak, tim energi, tinjauan energi, indikator kinerja (EnPI), dan siklus perbaikan berkelanjutan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Tanpa komitmen manajemen, tim energi tidak punya wewenang dan anggaran. Tinjauan energi menemukan pengguna signifikan, EnPI mengukur kemajuan, dan tinjauan manajemen menutup siklus Plan-Do-Check-Act.",
   "hint": "Siapa yang harus menandatangani kebijakan energi agar sistemnya berjalan?"
  }
 ],
 "4B.06": [
  {
   "type": "tf",
   "q": "Baseline energi industri sebaiknya dinormalkan terhadap produksi, misalnya kWh per ton produk, agar perbandingan antar periode adil.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Konsumsi total naik saat produksi naik. Konsumsi energi spesifik (SEC) memisahkan pengaruh volume produksi dari efisiensi, sehingga perbaikan atau kemunduran efisiensi terlihat jelas.",
   "hint": "Pabrik memakai 10% lebih banyak listrik tetapi memproduksi 20% lebih banyak — lebih efisien atau tidak?"
  }
 ],
 "4B.07": [
  {
   "type": "tf",
   "q": "Analitik dari sub-meter industri dapat menemukan mesin yang tetap menarik daya besar saat tidak berproduksi (idle), yang sering menjadi peluang hemat terbesar.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Kompresor, pompa hidrolik, dan tungku pemanas sering dibiarkan menyala saat pergantian shift atau menunggu bahan. Data per menit dari sub-meter memperlihatkan beban idle ini dengan jelas.",
   "hint": "Berapa daya yang ditarik lini produksi saat istirahat makan siang?"
  }
 ],
 "4B.08": [
  {
   "type": "tf",
   "q": "Dalam kontrak kinerja energi (EPC), pembayaran ESCO dikaitkan dengan penghematan yang terverifikasi, sehingga pengukuran dan verifikasi (M&V) menjadi bagian inti kontrak.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Tanpa M&V yang disepakati (baseline, metode pengukuran, penyesuaian), penghematan menjadi bahan sengketa. Protokol seperti IPMVP menetapkan cara menghitungnya secara adil bagi kedua pihak.",
   "hint": "Bagaimana kedua pihak sepakat berapa yang 'dihemat' jika produksi tahun ini berbeda?"
  }
 ],
 "4B.09": [
  {
   "type": "tf",
   "q": "Studi aliran daya industri mengungkap bus yang tegangannya di luar batas dan kabel atau trafo yang kelebihan beban sebelum peralatan baru dipasang.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Menambah motor besar tanpa studi bisa menjatuhkan tegangan bus dan membebani trafo melebihi kapasitas. Simulasi memperlihatkan dampaknya lebih dulu, sehingga penguatan jaringan atau kompensasi bisa direncanakan.",
   "hint": "Apa yang terjadi pada tegangan bus jika beban 2 MW ditambahkan ke trafo 3 MVA yang sudah 70% terbebani?"
  }
 ],
 "4B.10": [
  {
   "type": "tf",
   "q": "Studi start motor memastikan jatuh tegangan saat motor besar distart tidak membuat tegangan di terminal motor turun di bawah sekitar 80% nominal.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Di bawah batas itu torsi start (yang sebanding V²) mungkin tidak cukup memutar beban, kontaktor bisa lepas, dan peralatan lain di bus yang sama terganggu. Solusinya: starter tereduksi, VFD, atau penguatan sumber.",
   "hint": "Torsi start turun ke berapa persen jika tegangan hanya 70%?"
  }
 ],
 "4B.11": [
  {
   "type": "tf",
   "q": "Simulasi harmonisa membantu memilih antara reaktor detuned, filter pasif tertala, atau filter aktif berdasarkan spektrum harmonisa dan impedansi jaringan yang sebenarnya.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pilihan filter yang salah bisa beresonansi dengan jaringan dan memperburuk THD. Simulasi memodelkan sumber harmonisa, kapasitor, dan impedansi sumber agar solusi yang dipasang benar-benar menurunkan distorsi.",
   "hint": "Mengapa filter pasif yang bekerja di satu pabrik bisa gagal di pabrik lain?"
  }
 ],
 "4B.12": [
  {
   "type": "tf",
   "q": "Studi stabilitas transien menentukan waktu pemutusan kritis (critical clearing time): batas waktu gangguan harus dibersihkan agar generator tidak lepas sinkron.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Selama gangguan, generator berakselerasi karena dayanya tidak tersalur. Jika gangguan berlangsung lebih lama dari waktu kritis, sudut rotor terlalu jauh dan generator lepas sinkron. Setelan proteksi harus lebih cepat dari waktu ini.",
   "hint": "Apa hubungan kecepatan relai dengan kemampuan generator tetap sinkron?"
  }
 ],
 "4B.13": [
  {
   "type": "tf",
   "q": "Hasil studi arc flash IEEE 1584 dituangkan sebagai label pada tiap panel yang menyebut energi insiden, batas busur api, dan kategori APD yang diperlukan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Label memberi tahu petugas sebelum membuka panel: seberapa besar bahayanya dan APD apa yang harus dipakai. Studi diperbarui setiap ada perubahan sumber atau proteksi, karena energi insiden bergantung pada arus gangguan dan waktu trip.",
   "hint": "Apa yang harus dibaca teknisi sebelum membuka pintu panel bertegangan?"
  }
 ],
 "4B.14": [
  {
   "type": "tf",
   "q": "Program keselamatan listrik mencakup izin kerja bertegangan (EEWP) yang hanya diberikan bila pemadaman terbukti tidak mungkin atau menambah bahaya.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pekerjaan pada peralatan hidup adalah pengecualian, bukan kebiasaan. EEWP memaksa penanggung jawab menuliskan alasan, analisis bahaya, APD, dan persetujuan manajemen sebelum pekerjaan dimulai.",
   "hint": "Alasan apa yang sah untuk tidak mematikan panel sebelum dikerjakan?"
  }
 ],
 "4B.15": [
  {
   "type": "tf",
   "q": "Marka peralatan Ex (misalnya Ex d IIC T4) harus dicocokkan dengan zona, kelompok gas, dan kelas suhu di lokasi pemasangan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. 'd' menyatakan jenis proteksi (flameproof), IIC kelompok gas paling mudah terbakar (hidrogen, asetilena), dan T4 suhu permukaan maksimum 135 °C. Peralatan untuk gas IIA tidak boleh dipasang di area gas IIC.",
   "hint": "Apa arti tiap bagian pada marka 'Ex d IIC T4'?"
  }
 ],
 "4C.01": [
  {
   "type": "tf",
   "q": "Setelan relai arus lebih penyulang 20 kV harus di atas arus beban maksimum tetapi di bawah arus gangguan minimum di ujung penyulang.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Setelan terlalu rendah membuat relai trip saat beban puncak; terlalu tinggi membuat gangguan di ujung penyulang (arus kecil karena impedansi saluran panjang) tidak terdeteksi. Relai gangguan tanah disetel jauh lebih sensitif karena tidak melihat arus beban.",
   "hint": "Mengapa relai gangguan tanah bisa disetel jauh di bawah arus beban?"
  }
 ],
 "4C.02": [
  {
   "type": "tf",
   "q": "Relai berarah (67) diperlukan pada penyulang yang mendapat suplai dari dua sisi, misalnya jaringan loop atau penyulang dengan pembangkit tersebar.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Dengan pembangkit di sisi beban (PLTS besar, genset ekspor), gangguan di penyulang tetangga bisa mengalirkan arus balik melalui penyulang sehat. Relai tanpa arah akan trip keliru; relai berarah hanya bekerja untuk gangguan di depannya.",
   "hint": "Dari mana arus gangguan bisa datang jika ada PLTS 5 MW di tengah penyulang?"
  }
 ],
 "4C.03": [
  {
   "type": "tf",
   "q": "Koordinasi penyulang biasanya berjenjang: sekering cabang paling cepat, lalu recloser, lalu relai di gardu induk sebagai cadangan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Gangguan di cabang hanya memutus sekering cabang itu. Recloser melindungi seksi utama dan mencoba menutup kembali untuk gangguan sementara. Relai GI bekerja hanya jika keduanya gagal, dengan waktu paling lama.",
   "hint": "Siapa yang harus bekerja lebih dulu saat gangguan di cabang kecil: sekering cabang atau relai GI?"
  }
 ],
 "4C.04": [
  {
   "type": "tf",
   "q": "Fault indicator (FI) menandai bahwa arus gangguan telah melewatinya, sehingga regu dapat menelusuri seksi yang terganggu dengan mengikuti FI yang menyala.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. FI dipasang di beberapa titik sepanjang penyulang. Regu mencari FI terakhir yang menyala; gangguan berada setelahnya. Ini memangkas waktu patroli dari berjam-jam menjadi puluhan menit, terutama dengan FI yang berkomunikasi ke SCADA.",
   "hint": "Jika FI ke-3 menyala tetapi FI ke-4 tidak, di mana gangguannya?"
  }
 ],
 "4C.05": [
  {
   "type": "tf",
   "q": "Dalam SCADA distribusi, RTU di gardu induk dan FTU pada recloser atau LBS mengirim status dan pengukuran ke master station, dan menerima perintah buka/tutup dari dispatcher.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. RTU (remote terminal unit) melayani banyak titik di gardu induk; FTU (feeder terminal unit) melayani satu peralatan di jaringan. Keduanya membuat dispatcher bisa melihat dan mengendalikan jaringan tanpa mengirim orang.",
   "hint": "Apa yang memungkinkan dispatcher membuka LBS 30 km jauhnya dari ruang kontrol?"
  }
 ],
 "4C.06": [
  {
   "type": "tf",
   "q": "IEC 60870-5-104 dan DNP3 umum dipakai untuk komunikasi SCADA ke peralatan lapangan melalui TCP/IP, sedangkan IEC 61850 dirancang untuk komunikasi di dalam gardu induk.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. 104 dan DNP3 adalah protokol telekontrol klasik antara master dan RTU/FTU. IEC 61850 menstandarkan model data dan pesan cepat antar IED di dalam gardu, dan makin meluas ke jaringan distribusi.",
   "hint": "Protokol mana yang paling umum menghubungkan master station dengan RTU di Indonesia?"
  }
 ],
 "4C.07": [
  {
   "type": "tf",
   "q": "OMS (Outage Management System) menggabungkan laporan pelanggan, data AMI, dan model jaringan untuk memperkirakan lokasi gangguan dan jumlah pelanggan terdampak.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Lima laporan dari pelanggan yang tersambung ke satu trafo mengarah pada gangguan di trafo itu; ratusan laporan di satu penyulang mengarah ke pemutus penyulang. OMS mengotomatiskan penalaran ini dan mengelola regu.",
   "hint": "Bagaimana sistem menebak lokasi gangguan hanya dari alamat pelanggan yang menelepon?"
  }
 ],
 "4C.08": [
  {
   "type": "tf",
   "q": "FLISR mengisolasi seksi yang terganggu dan memulihkan seksi sehat secara otomatis dalam waktu kurang dari satu menit, tanpa menunggu regu ke lapangan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Dengan recloser/LBS bermotor dan komunikasi ke SCADA, sistem mendeteksi seksi yang terganggu, membuka sakelar di kedua sisinya, dan menutup tie switch untuk menyuplai seksi hilir dari penyulang tetangga. Pelanggan di seksi sehat hanya padam sebentar.",
   "hint": "Berapa lama pelanggan di seksi sehat padam jika pemulihan harus menunggu regu patroli?"
  }
 ],
 "4C.09": [
  {
   "type": "tf",
   "q": "CVR (Conservation Voltage Reduction) menurunkan tegangan penyulang ke batas bawah yang masih diizinkan, sehingga konsumsi beban tertentu turun 1–3% tanpa mengganggu pelanggan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Beban resistif dan sebagian beban lain memakai daya lebih kecil pada tegangan lebih rendah. CVR mengandalkan pengaturan tap dan kapasitor secara terkoordinasi (VVO), dengan pemantauan agar tegangan ujung tetap di atas batas.",
   "hint": "Apa yang terjadi pada daya pemanas air jika tegangannya turun 3%?"
  }
 ],
 "4C.10": [
  {
   "type": "tf",
   "q": "GIS jaringan distribusi menyimpan lokasi tiang, gardu, dan kabel beserta atributnya, dan menjadi dasar model jaringan untuk DMS, OMS, dan analisis susut.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Tanpa peta jaringan yang akurat, sistem lain tidak tahu pelanggan mana tersambung ke trafo mana. GIS harus diperbarui setiap ada perubahan konstruksi agar tetap mencerminkan kondisi lapangan.",
   "hint": "Bagaimana OMS tahu pelanggan X disuplai gardu Y?"
  }
 ],
 "4C.11": [
  {
   "type": "tf",
   "q": "Untuk perbandingan yang adil antar unit, SAIDI dan SAIFI dihitung dengan definisi yang sama, misalnya menyangkut cara memperlakukan padam terencana dan kejadian luar biasa seperti bencana.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Unit yang memasukkan padam terencana ke SAIDI akan tampak lebih buruk dari yang tidak. Standar seperti IEEE 1366 memberi definisi baku dan cara menandai hari kejadian besar agar benchmarking bermakna.",
   "hint": "Apakah padam akibat banjir bandang layak dibandingkan dengan padam akibat sambungan longgar?"
  }
 ],
 "4C.12": [
  {
   "type": "tf",
   "q": "Analisis OLAP memungkinkan data gangguan atau susut diiris menurut waktu, wilayah, dan jenis aset sekaligus, sehingga pola seperti 'penyulang X sering terganggu tiap musim hujan' cepat ditemukan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. OLAP menyusun data dalam dimensi (waktu, lokasi, aset) dan ukuran (durasi, jumlah pelanggan). Pengguna bisa 'drill down' dari provinsi ke penyulang ke gardu tanpa menulis query baru tiap kali.",
   "hint": "Bagaimana cepat menemukan gardu dengan gangguan terbanyak di bulan Januari selama tiga tahun terakhir?"
  }
 ],
 "4C.13": [
  {
   "type": "tf",
   "q": "Rugi teknis I²R di penghantar sebanding dengan kuadrat arus, sehingga menurunkan arus 20% mengurangi rugi sekitar 36%.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. (0,8)² = 0,64, artinya rugi tinggal 64% atau turun 36%. Karena itu perbaikan faktor daya, penyeimbangan fasa, dan penguatan penghantar sangat efektif menurunkan susut teknis. Rugi besi trafo, sebaliknya, hampir tetap tak bergantung beban.",
   "hint": "Rugi ∝ I². Hitung 0,8 × 0,8."
  }
 ],
 "4C.14": [
  {
   "type": "tf",
   "q": "Model machine learning untuk deteksi pencurian menghadapi ketidakseimbangan kelas — pelanggan curang jauh lebih sedikit dari yang jujur — sehingga akurasi saja bukan ukuran yang tepat.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Model yang menebak 'semua jujur' bisa berakurasi 98% tetapi tidak menemukan satu pun pencuri. Ukuran seperti precision, recall, dan hit rate di lapangan lebih bermakna, dan biaya salah tuduh harus diperhitungkan.",
   "hint": "Jika 2% pelanggan curang, berapa akurasi model yang selalu menjawab 'jujur'?"
  }
 ],
 "4C.15": [
  {
   "type": "tf",
   "q": "Hit rate P2TL adalah perbandingan pemeriksaan yang menemukan pelanggaran terhadap total pemeriksaan, dan naik bila target dipilih berdasarkan analitik.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Kunjungan acak menghasilkan hit rate rendah dan memboroskan regu. Dengan penargetan dari energy balance dan pola konsumsi, tiap kunjungan lebih mungkin membuahkan temuan, sehingga susut turun lebih cepat dengan sumber daya yang sama.",
   "hint": "Dari 100 kunjungan hanya 5 menemukan pelanggaran — apa yang harus diperbaiki?"
  }
 ],
 "4C.16": [
  {
   "type": "tf",
   "q": "Program penurunan susut berjalan sebagai siklus: ukur susut per penyulang, tetapkan target, lakukan tindakan teknis dan non-teknis, lalu pantau hasilnya.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Susut teknis diturunkan lewat penyeimbangan, kapasitor, dan penguatan jaringan; susut non-teknis lewat P2TL dan perbaikan metering. Tanpa pengukuran per penyulang, tidak diketahui tindakan mana yang berhasil.",
   "hint": "Bagaimana tahu susut turun karena kapasitor atau karena P2TL jika tidak diukur per penyulang?"
  }
 ],
 "4C.17": [
  {
   "type": "tf",
   "q": "Dalam ekosistem smart meter, HES mengumpulkan data dari meter, MDM menyimpan dan memvalidasinya, dan DLMS/COSEM adalah protokol standar komunikasi meter.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Head-End System berbicara langsung dengan meter melalui berbagai media komunikasi. Meter Data Management membersihkan, memvalidasi, dan menyajikan data ke penagihan dan analitik. DLMS/COSEM memungkinkan meter berbagai merek dibaca dengan cara yang sama.",
   "hint": "Sistem mana yang memastikan data meter yang hilang atau janggal tidak langsung masuk tagihan?"
  }
 ],
 "4C.18": [
  {
   "type": "tf",
   "q": "Revenue assurance memadukan kejadian tamper dari meter, analisis pola konsumsi, dan pemeriksaan data penagihan untuk menemukan pendapatan yang hilang.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pendapatan bisa hilang karena pencurian, meter rusak, rasio CT yang salah diprogram, atau golongan tarif yang keliru. Pendekatan menyeluruh memeriksa seluruh rantai dari meter sampai tagihan.",
   "hint": "Sebutkan penyebab pendapatan hilang yang bukan pencurian."
  }
 ],
 "4D.01": [
  {
   "type": "tf",
   "q": "Relai saluran transmisi numerik modern menggabungkan proteksi jarak dan diferensial saluran, dan bertukar data dengan relai di ujung lain melalui serat optik.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Diferensial saluran membandingkan arus kedua ujung secara real-time lewat kanal komunikasi, memberi proteksi cepat dan selektif untuk seluruh panjang saluran. Proteksi jarak tetap ada sebagai cadangan jika komunikasi terputus.",
   "hint": "Apa yang dibutuhkan relai diferensial saluran yang tidak dibutuhkan relai jarak?"
  }
 ],
 "4D.02": [
  {
   "type": "tf",
   "q": "WAMPAC memakai PMU yang disinkronkan GPS di banyak gardu untuk melihat dinamika seluruh sistem secara serentak, sehingga osilasi dan ketidakstabilan terdeteksi lebih dini.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. SCADA konvensional membaca tiap gardu beberapa detik sekali tanpa stempel waktu presisi. PMU mengukur fasor 50 kali per detik dengan waktu GPS, sehingga sudut fasa antar wilayah bisa dibandingkan langsung.",
   "hint": "Mengapa pengukuran di dua gardu berjarak 500 km harus punya stempel waktu yang sama persis?"
  }
 ],
 "4D.03": [
  {
   "type": "tf",
   "q": "Special Protection Scheme melakukan tindakan terencana seperti pelepasan beban atau pemutusan generator saat kontingensi tertentu terjadi, untuk mencegah pemadaman meluas.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Jika saluran utama trip dan sisa jaringan tak sanggup memikul aliran daya, SPS langsung melepas sejumlah beban atau generator sesuai skenario yang telah dihitung, jauh lebih cepat daripada tindakan dispatcher.",
   "hint": "Apa yang harus terjadi dalam beberapa ratus milidetik setelah saluran 500 kV utama trip?"
  }
 ],
 "4D.04": [
  {
   "type": "tf",
   "q": "Pesan GOOSE pada IEC 61850 dikirim langsung antar IED melalui jaringan Ethernet dalam beberapa milidetik, menggantikan kabel tembaga untuk sinyal trip dan interlock.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. GOOSE adalah pesan multicast berprioritas tinggi yang diulang cepat saat ada perubahan status. Sampled Values (SV) mengirim nilai arus dan tegangan terdigitasi dari merging unit, sehingga pengkabelan CT/PT ke tiap relai bisa dihilangkan.",
   "hint": "Bagaimana relai busbar tahu pemutus penyulang sudah trip tanpa kabel tembaga?"
  }
 ],
 "4D.05": [
  {
   "type": "tf",
   "q": "Arsitektur SAS dibagi tiga tingkat: tingkat proses (CT/PT, merging unit), tingkat bay (IED proteksi dan kontrol), dan tingkat stasiun (HMI, gateway ke SCADA).",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pembagian ini menstandarkan fungsi dan jaringan komunikasinya: process bus antara tingkat proses dan bay, station bus antara bay dan stasiun. Kegagalan di satu bay tidak melumpuhkan bay lain.",
   "hint": "Di tingkat mana relai proteksi penyulang berada?"
  }
 ],
 "4D.06": [
  {
   "type": "tf",
   "q": "EMS di pusat pengatur beban menjalankan fungsi seperti estimasi keadaan, pengaturan frekuensi otomatis (AGC), dan pembebanan ekonomis (economic dispatch).",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Estimasi keadaan membersihkan data SCADA menjadi gambaran sistem yang konsisten; AGC menjaga frekuensi dan pertukaran daya antar area; economic dispatch membagi beban ke pembangkit dengan biaya terendah.",
   "hint": "Fungsi apa yang menjaga frekuensi 50 Hz secara otomatis tanpa operator?"
  }
 ],
 "4D.07": [
  {
   "type": "tf",
   "q": "PMU mengukur fasor tegangan dan arus dengan stempel waktu GPS, umumnya 50 kali per detik, sehingga sudut fasa antar gardu dapat dibandingkan secara langsung.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Perbedaan sudut fasa antar gardu mencerminkan aliran daya dan tegangan sistem. Data PMU dipakai untuk mendeteksi osilasi, memvalidasi model, dan menganalisis kejadian besar dengan resolusi yang tidak dimiliki SCADA.",
   "hint": "Apa yang diberikan GPS kepada PMU selain posisi?"
  }
 ],
 "4D.08": [
  {
   "type": "tf",
   "q": "Dalam analisis gas terlarut (DGA), kemunculan asetilena dalam jumlah berarti menandakan busur listrik di dalam trafo, sedangkan etilena tinggi menandakan pemanasan lebih suhu tinggi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Tiap jenis kegagalan menghasilkan gas yang khas: asetilena dari busur api, etilena dan etana dari panas lebih, hidrogen dari partial discharge, CO/CO₂ dari kertas isolasi yang terurai. Metode Duval dan Rogers menafsirkan rasionya.",
   "hint": "Gas apa yang paling mengkhawatirkan bila muncul tiba-tiba di minyak trafo?"
  }
 ],
 "4D.09": [
  {
   "type": "tf",
   "q": "GIS (Gas Insulated Switchgear) jauh lebih ringkas daripada switchgear terbuka (AIS), sehingga cocok untuk gardu di kota padat, tetapi memerlukan pemantauan kerapatan gas SF6 dan partial discharge.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Semua bagian bertegangan terbungkus SF6 dalam selongsong logam, sehingga jarak isolasi jauh lebih kecil. Kebocoran gas atau partikel di dalam selongsong menurunkan isolasi tanpa terlihat, maka pemantauan online penting.",
   "hint": "Mengapa gardu induk di tengah kota jarang berupa lapangan terbuka dengan isolator besar?"
  }
 ],
 "4D.10": [
  {
   "type": "tf",
   "q": "HVDC lebih ekonomis daripada AC untuk saluran udara yang sangat panjang atau kabel bawah laut, karena tidak ada arus pengisian kapasitif dan hanya perlu dua konduktor.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pada kabel AC bawah laut, arus kapasitif menghabiskan kapasitas kabel setelah beberapa puluh kilometer. HVDC tidak mengalami itu, dan biaya konverter yang mahal terbayar oleh saluran yang lebih murah pada jarak ratusan kilometer.",
   "hint": "Mengapa interkoneksi antar pulau lewat kabel laut cenderung memakai DC?"
  }
 ],
 "4D.11": [
  {
   "type": "tf",
   "q": "SVC dan STATCOM menyuntikkan atau menyerap daya reaktif dengan cepat untuk menstabilkan tegangan, sedangkan TCSC mengubah reaktansi seri saluran untuk mengatur aliran daya.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Perangkat FACTS berbasis elektronika daya bereaksi dalam milidetik. Kompensasi shunt (SVC/STATCOM) menjaga tegangan bus; kompensasi seri (TCSC) menaikkan kapasitas transfer saluran panjang dan meredam osilasi.",
   "hint": "Mana yang dipasang paralel ke bus dan mana yang seri dengan saluran?"
  }
 ],
 "4D.12": [
  {
   "type": "tf",
   "q": "Stabilitas sistem tenaga dibedakan menjadi stabilitas sudut rotor, stabilitas tegangan, dan stabilitas frekuensi, yang masing-masing punya penyebab dan penanganan berbeda.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Stabilitas sudut rotor menyangkut generator tetap sinkron setelah gangguan; stabilitas tegangan menyangkut kecukupan daya reaktif; stabilitas frekuensi menyangkut keseimbangan pembangkitan dan beban. Ketiganya dianalisis dengan alat yang berbeda.",
   "hint": "Pemadaman meluas karena tegangan merosot perlahan termasuk jenis ketidakstabilan yang mana?"
  }
 ],
 "4D.13": [
  {
   "type": "tf",
   "q": "Koordinasi isolasi memilih BIL peralatan dan arester sedemikian sehingga tegangan sisa arester berada cukup jauh di bawah BIL peralatan yang dilindungi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Margin proteksi (umumnya minimal 20%) memastikan surja petir dipotong arester sebelum mencapai tingkat yang merusak isolasi trafo. Jarak arester ke peralatan juga dibatasi karena tegangan naik sepanjang sambungan.",
   "hint": "Apa yang dibandingkan: tegangan sisa arester dengan apa?"
  }
 ],
 "4D.14": [
  {
   "type": "tf",
   "q": "Korona pada saluran tegangan ekstra tinggi menimbulkan rugi daya, derau, dan gangguan radio, dan dikurangi dengan konduktor berkas (bundle) yang memperkecil kuat medan di permukaan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Korona terjadi bila kuat medan listrik di permukaan konduktor melampaui tegangan tembus udara. Beberapa sub-konduktor dalam satu fasa memperbesar radius efektif, sehingga medan permukaan turun. Cuaca basah memperparah korona.",
   "hint": "Mengapa saluran 500 kV memakai empat kawat per fasa, bukan satu kawat besar?"
  }
 ],
 "4E.01": [
  {
   "type": "tf",
   "q": "DataFrame pandas memungkinkan data beban per jam dari ribuan meter diringkas per hari atau per bulan dengan satu perintah resample.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. pandas menangani indeks waktu secara khusus: resample('D').sum() menjumlahkan per hari, rolling() menghitung rata-rata bergerak, dan groupby mengelompokkan menurut kolom. Operasi yang di Excel butuh banyak langkah menjadi satu baris.",
   "hint": "Perintah apa yang mengubah data 15-menitan menjadi total harian?"
  }
 ],
 "4E.02": [
  {
   "type": "tf",
   "q": "Dekomposisi deret waktu memisahkan data beban menjadi tren, komponen musiman, dan sisa (residual), sehingga pola harian dan mingguan terlihat terpisah dari pertumbuhan jangka panjang.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Tren menunjukkan pertumbuhan beban, komponen musiman menunjukkan pola berulang (puncak malam, akhir pekan), dan residual menunjukkan apa yang tidak dijelaskan keduanya. Fungsi ACF membantu mengenali periode musiman yang dominan.",
   "hint": "Pola 'beban rendah tiap Minggu' termasuk komponen yang mana?"
  }
 ],
 "4E.03": [
  {
   "type": "tf",
   "q": "SARIMA memperluas ARIMA dengan komponen musiman, sehingga cocok untuk beban listrik yang berpola harian dan mingguan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. ARIMA biasa hanya menangkap ketergantungan jangka pendek. SARIMA menambahkan suku musiman berperiode (misalnya 24 jam atau 7 hari) sehingga pola berulang ikut dimodelkan. Data biasanya perlu didiferensiasi agar stasioner.",
   "hint": "Apa yang ditambahkan huruf 'S' pada SARIMA?"
  }
 ],
 "4E.04": [
  {
   "type": "tf",
   "q": "Regresi yang menunjukkan konsumsi naik seiring suhu tidak otomatis membuktikan suhu adalah satu-satunya penyebab; korelasi bukan bukti sebab-akibat.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Variabel lain yang tidak dimasukkan (jumlah penghuni, jam operasi) bisa ikut berubah bersamaan. Regresi berganda dengan variabel yang relevan dan pemahaman fisik sistem diperlukan sebelum menyimpulkan penyebab.",
   "hint": "Apa yang bisa membuat dua variabel bergerak bersama tanpa saling menyebabkan?"
  }
 ],
 "4E.06": [
  {
   "type": "tf",
   "q": "Pembelajaran terawasi (supervised) memerlukan data berlabel — misalnya pelanggan yang sudah terbukti curang — sedangkan tak terawasi (unsupervised) mencari pola tanpa label.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Klasifikasi pencurian butuh contoh kasus terbukti untuk dilatih. Clustering profil beban tidak butuh label; ia mengelompokkan pelanggan yang mirip. Model yang terlalu rumit menghafal data latih (overfitting) dan buruk pada data baru.",
   "hint": "Data apa yang dibutuhkan untuk melatih model klasifikasi pencurian?"
  }
 ],
 "4E.07": [
  {
   "type": "tf",
   "q": "Menambahkan fitur kalender (hari libur, akhir pekan) dan fitur lag (beban jam yang sama kemarin) biasanya memperbaiki prakiraan beban lebih besar daripada mengganti algoritma.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Model hanya bisa belajar dari informasi yang diberikan. Beban hari Lebaran tidak bisa diprediksi dari suhu saja; fitur libur memberi tahu model. Rekayasa fitur yang memahami domain sering menjadi pembeda utama kinerja.",
   "hint": "Informasi apa yang harus diberikan ke model agar tahu besok hari libur nasional?"
  }
 ],
 "4E.09": [
  {
   "type": "tf",
   "q": "Random Forest merata-ratakan banyak pohon keputusan yang dilatih pada sampel acak, sedangkan gradient boosting (XGBoost, LightGBM) membangun pohon berurutan yang tiap kali memperbaiki kesalahan pohon sebelumnya.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Keduanya ensemble pohon tetapi dengan strategi berbeda: bagging (paralel, mengurangi varians) versus boosting (sekuensial, mengurangi bias). Boosting sering lebih akurat pada data tabular tetapi lebih rentan overfitting jika tidak diatur.",
   "hint": "Mana yang melatih pohon-pohonnya secara bersamaan, dan mana yang berurutan?"
  }
 ],
 "4E.10": [
  {
   "type": "tf",
   "q": "LCOE adalah total biaya pembangkit sepanjang umurnya (dibagi dengan diskonto) per kWh yang dihasilkan, sehingga teknologi dengan biaya modal dan bahan bakar berbeda bisa dibandingkan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. PLTS berbiaya modal tinggi tanpa bahan bakar; PLTG berbiaya modal rendah tetapi bahan bakar mahal. LCOE menyatukan semuanya dalam satu angka Rp/kWh. NPV positif dan IRR di atas biaya modal menjadi kriteria kelayakan investasi.",
   "hint": "Bagaimana membandingkan PLTS yang mahal dibangun dengan PLTG yang mahal dijalankan?"
  }
 ],
 "4E.11": [
  {
   "type": "tf",
   "q": "Di Indonesia, PLN berperan sebagai pembeli tunggal dari pembangkit swasta (IPP) melalui kontrak jual beli tenaga listrik (PPA), dan tarif ke pelanggan ditetapkan pemerintah.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Berbeda dari pasar listrik terbuka, IPP menjual listriknya ke PLN dengan harga kontrak jangka panjang. Tarif pelanggan diatur pemerintah per golongan, dengan mekanisme penyesuaian dan subsidi untuk golongan tertentu.",
   "hint": "Kepada siapa IPP menjual listriknya di Indonesia?"
  }
 ],
 "4E.12": [
  {
   "type": "tf",
   "q": "BPP dihitung per wilayah dan sangat dipengaruhi biaya bahan bakar, sehingga wilayah yang mengandalkan PLTD berbiaya pokok jauh lebih tinggi daripada Jawa-Bali.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Di pulau kecil yang disuplai diesel, BPP bisa dua sampai tiga kali lipat Jawa-Bali. Perbedaan ini menentukan prioritas pembangunan pembangkit terbarukan dan besarnya subsidi per wilayah.",
   "hint": "Mengapa PLTS lebih cepat layak secara ekonomi di pulau terpencil daripada di Jawa?"
  }
 ],
 "4E.13": [
  {
   "type": "tf",
   "q": "Demand response menggeser atau mengurangi beban pelanggan pada jam puncak melalui insentif tarif, sehingga kebutuhan pembangkit puncak yang mahal berkurang.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pembangkit puncak hanya beroperasi beberapa ratus jam setahun tetapi biayanya tinggi. Membayar pelanggan untuk menggeser beban sering lebih murah daripada membangun pembangkit puncak baru. Tarif WBP/LWBP adalah bentuk sederhananya.",
   "hint": "Lebih murah membangun PLTG untuk 300 jam setahun, atau membayar pabrik untuk menggeser jam produksi?"
  }
 ],
 "4E.14": [
  {
   "type": "tf",
   "q": "Window function dalam SQL memungkinkan perhitungan seperti rata-rata bergerak atau peringkat per kelompok tanpa menggabungkan baris, dan CTE membuat query panjang lebih mudah dibaca.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Window function (OVER, PARTITION BY) menghitung nilai per baris berdasarkan baris di sekitarnya. CTE (WITH ...) memecah query rumit menjadi langkah bernama. Keduanya membuat analisis deret waktu di SQL lebih ringkas dan cepat.",
   "hint": "Bagaimana menghitung rata-rata beban 7 hari terakhir untuk tiap baris tanpa subquery bersarang?"
  }
 ],
 "4E.15": [
  {
   "type": "tf",
   "q": "Pada pipeline ELT, data mentah dimuat dulu ke gudang data lalu ditransformasi di sana, memanfaatkan daya komputasi gudang data modern.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. ETL klasik mentransformasi sebelum memuat, cocok saat gudang data lemah. Gudang data cloud yang kuat membuat ELT lebih praktis: data mentah tersimpan utuh, dan transformasi bisa diulang jika logikanya berubah.",
   "hint": "Di mana transformasi dilakukan pada ELT?"
  }
 ],
 "4E.16": [
  {
   "type": "tf",
   "q": "Gudang data cloud seperti BigQuery menyimpan data secara kolumnar dan menagih berdasarkan data yang dipindai, sehingga memilih hanya kolom yang perlu menghemat biaya dan waktu.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Penyimpanan kolumnar membaca hanya kolom yang diminta, bukan seluruh baris. SELECT * pada tabel miliaran baris memindai semua kolom dan mahal; menyebut kolom yang dibutuhkan bisa memangkas biaya puluhan kali.",
   "hint": "Mengapa SELECT * dihindari pada gudang data cloud?"
  }
 ],
 "4E.17": [
  {
   "type": "tf",
   "q": "PostGIS menambahkan tipe data dan fungsi spasial ke PostgreSQL, sehingga query seperti 'gardu dalam radius 500 m dari lokasi gangguan' bisa dijalankan langsung di basis data.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Fungsi seperti ST_DWithin dan ST_Intersects menghitung hubungan geometri. Dipadukan dengan peta interaktif (Leaflet, kepler.gl), analis dapat memvisualisasikan sebaran gangguan, susut, atau aset di peta.",
   "hint": "Bagaimana menemukan semua tiang dalam 100 m dari jalur yang akan digali?"
  }
 ],
 "4G.01": [
  {
   "type": "tf",
   "q": "Heat rate menyatakan energi bahan bakar yang dibutuhkan per kWh listrik; makin rendah heat rate, makin efisien pembangkit.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Efisiensi = 3.600 kJ/kWh dibagi heat rate. PLTU dengan heat rate 10.000 kJ/kWh berefisiensi 36%. Uji kinerja berkala membandingkan heat rate aktual dengan desain untuk menemukan penurunan kinerja.",
   "hint": "Heat rate 9.000 kJ/kWh — berapa efisiensinya?"
  }
 ],
 "4G.02": [
  {
   "type": "tf",
   "q": "Metode langsung menghitung efisiensi boiler dari energi uap dibagi energi bahan bakar, sedangkan metode tidak langsung menghitung 100% dikurangi seluruh rugi (gas buang, radiasi, pembakaran tak sempurna).",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Metode langsung sederhana tetapi tidak menunjukkan di mana rugi terjadi. Metode tidak langsung memerlukan lebih banyak pengukuran (suhu dan komposisi gas buang, suhu permukaan) tetapi menunjukkan rugi mana yang bisa dikurangi.",
   "hint": "Metode mana yang memberi tahu bahwa rugi gas buang terlalu besar?"
  }
 ],
 "4G.05": [
  {
   "type": "tf",
   "q": "RCM menentukan strategi perawatan tiap peralatan berdasarkan konsekuensi kegagalannya: yang berdampak besar dipantau kondisinya, yang berdampak kecil boleh dijalankan sampai rusak.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Tidak semua peralatan layak dipantau mahal-mahal. RCM menganalisis fungsi, mode kegagalan, dan dampaknya, lalu memilih perawatan prediktif, pencegahan terjadwal, atau run-to-failure secara rasional.",
   "hint": "Apakah pompa cadangan yang murah perlu sensor getaran online?"
  }
 ],
 "4G.09": [
  {
   "type": "tf",
   "q": "Jumlah modul per string dibatasi oleh tegangan rangkaian terbuka pada suhu terdingin yang tidak boleh melampaui tegangan maksimum inverter.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Voc naik saat modul dingin. Jika Voc string pada pagi terdingin melebihi batas inverter (misalnya 1.000 atau 1.100 V), inverter rusak. Batas bawah ditentukan oleh Vmp pada suhu terpanas yang harus tetap di dalam jendela MPPT.",
   "hint": "Kapan tegangan string paling tinggi: siang terik atau pagi dingin?"
  }
 ],
 "4G.11": [
  {
   "type": "tf",
   "q": "Baterai LFP (LiFePO4) lebih aman terhadap thermal runaway dan berumur siklus lebih panjang daripada NMC, tetapi kerapatan energinya lebih rendah.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Untuk penyimpanan stasioner, berat dan volume tidak terlalu penting, sehingga LFP menjadi pilihan dominan BESS. NMC dengan kerapatan energi tinggi lebih cocok untuk kendaraan listrik yang mementingkan jarak tempuh.",
   "hint": "Mengapa BESS stasioner cenderung memilih LFP meski lebih berat?"
  }
 ],
 "4G.12": [
  {
   "type": "tf",
   "q": "Sistem hibrida PLTS + diesel + BESS di daerah terpencil mengurangi jam operasi genset dan konsumsi solar, karena PLTS melayani siang dan baterai melayani malam.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Genset yang sebelumnya beroperasi 24 jam bisa dikurangi menjadi beberapa jam sebagai cadangan. Penghematan solar yang mahal diangkut ke pulau terpencil membuat sistem hibrida cepat balik modal.",
   "hint": "Berapa biaya satu liter solar setelah diangkut ke pulau kecil?"
  }
 ],
 "4G.13": [
  {
   "type": "tf",
   "q": "BESS dapat memberi beberapa layanan sekaligus — pemangkasan puncak, arbitrase tarif, respons frekuensi, dan black start — dan pendapatannya bertumpuk (value stacking).",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Satu unit BESS bisa memangkas puncak pada jam tertentu dan menyediakan respons frekuensi di jam lain. Strategi dispatch yang menggabungkan layanan-layanan ini menentukan kelayakan ekonominya.",
   "hint": "Mengapa BESS yang hanya dipakai untuk satu layanan sering tidak layak secara ekonomi?"
  }
 ],
 "4G.14": [
  {
   "type": "tf",
   "q": "Grid code menetapkan persyaratan teknis — rentang frekuensi dan tegangan, proteksi, kemampuan bertahan saat gangguan — yang wajib dipenuhi pembangkit sebelum tersambung ke jaringan PLN.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pembangkit yang tidak memenuhi grid code bisa mengganggu stabilitas sistem, misalnya lepas serentak saat gangguan kecil. Kepatuhan diuji saat komisioning dan menjadi syarat dalam PPA.",
   "hint": "Apa yang terjadi jika ratusan PLTS lepas bersamaan saat tegangan turun sesaat?"
  }
 ],
 "4G.17": [
  {
   "type": "tf",
   "q": "Kemampuan LVRT mengharuskan pembangkit tetap tersambung selama tegangan jaringan turun sesaat akibat gangguan, bukan langsung lepas, agar sistem tidak kehilangan banyak pembangkit sekaligus.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Jika semua pembangkit lepas saat gangguan singkat, pemulihan sistem justru gagal karena kekurangan daya. Kurva LVRT menetapkan berapa lama pembangkit harus bertahan pada tegangan tertentu, dan menyuntik daya reaktif membantu pemulihan tegangan.",
   "hint": "Mengapa pembangkit dilarang 'menyelamatkan diri' dengan lepas saat tegangan turun?"
  }
 ],
 "4H.01": [
  {
   "type": "tf",
   "q": "Matriks penilaian risiko menggabungkan kemungkinan terjadinya dan tingkat keparahan, sehingga bahaya listrik bisa diurutkan prioritasnya.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Risiko = kemungkinan × keparahan. Bahaya yang sering terjadi dan berakibat fatal berada di sudut merah matriks dan ditangani lebih dulu; bahaya yang jarang dan ringan bisa diterima dengan pengendalian sederhana.",
   "hint": "Dua bahaya sama-sama fatal, tetapi satu terjadi tiap bulan dan satu sekali dalam 20 tahun — mana yang lebih berisiko?"
  }
 ],
 "4H.02": [
  {
   "type": "tf",
   "q": "HAZOP memeriksa penyimpangan sistem secara sistematis dengan kata panduan (tidak ada, lebih, kurang, terbalik) pada tiap bagian, dan dilakukan oleh tim multidisiplin.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Untuk sistem kelistrikan, 'tidak ada tegangan', 'tegangan lebih', 'arus terbalik' pada tiap node diperiksa penyebab dan akibatnya. Tim yang beragam memastikan sudut pandang operasi, perawatan, dan desain terwakili.",
   "hint": "Apa akibat 'arus terbalik' pada penyulang dengan pembangkit tersebar?"
  }
 ],
 "4H.03": [
  {
   "type": "tf",
   "q": "IEEE 1584 menghitung energi insiden busur api dari arus gangguan, waktu pemutusan, jarak antar konduktor, jarak kerja, dan konfigurasi peralatan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Energi insiden meningkat dengan arus dan terutama dengan waktu — relai yang lambat bisa melipatgandakan bahaya. Hasilnya dinyatakan dalam cal/cm² pada jarak kerja tertentu dan menjadi dasar label serta pemilihan APD.",
   "hint": "Variabel mana yang paling mudah diubah untuk menurunkan energi insiden: arus atau waktu?"
  }
 ],
 "4H.04": [
  {
   "type": "tf",
   "q": "Kategori APD NFPA 70E menetapkan tingkat perlindungan minimum: kategori 1 untuk 4 cal/cm², kategori 2 untuk 8 cal/cm², kategori 3 untuk 25 cal/cm², dan kategori 4 untuk 40 cal/cm².",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Energi insiden dari studi dibandingkan dengan tabel ini untuk menentukan pakaian, pelindung wajah, dan sarung tangan. Di atas 40 cal/cm², pekerjaan bertegangan dilarang dan peralatan harus dipadamkan.",
   "hint": "Energi insiden 10 cal/cm² memerlukan APD kategori berapa?"
  }
 ],
 "4H.06": [
  {
   "type": "tf",
   "q": "Analisis akar penyebab kecelakaan listrik mencari kelemahan sistem — prosedur, pelatihan, desain, pengawasan — bukan berhenti pada 'kesalahan pekerja'.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Menyalahkan individu tidak mencegah kejadian berulang dengan orang lain. Metode seperti 5-Why dan Ishikawa menelusuri mengapa kondisi yang memungkinkan kesalahan itu ada, sehingga perbaikannya bersifat sistemik.",
   "hint": "Jika pekerja menyentuh busbar hidup, apa pertanyaan 'mengapa' berikutnya?"
  }
 ],
 "4H.07": [
  {
   "type": "tf",
   "q": "Tahanan isolasi instalasi diukur dengan megger pada tegangan uji sesuai kelas instalasi, dan hasilnya dibandingkan dengan batas minimum serta hasil pengukuran sebelumnya.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Nilai mutlak menunjukkan kelaikan saat ini; tren menunjukkan laju penuaan. Isolasi yang masih di atas batas tetapi turun 50% dari tahun lalu perlu diselidiki — mungkin lembap atau rusak mekanis.",
   "hint": "Nilai 5 MΩ tahun ini, 50 MΩ tahun lalu — masih 'lulus', tetapi apa yang harus dilakukan?"
  }
 ],
 "4H.08": [
  {
   "type": "tf",
   "q": "Metode 3 titik (fall of potential) memerlukan elektrode yang diukur dilepas dari sistem, sedangkan metode clamp-on mengukur tanpa melepas tetapi hanya sah bila ada jalur pembumian paralel.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Metode 3 titik adalah acuan tetapi memerlukan pelepasan dan dua pasak bantu. Clamp-on praktis untuk pemeriksaan rutin, tetapi pada elektrode tunggal tanpa jalur paralel ia tidak bisa membentuk lingkar arus dan hasilnya tidak berarti.",
   "hint": "Mengapa clamp-on tidak bisa mengukur satu batang pembumian yang berdiri sendiri?"
  }
 ],
 "4H.09": [
  {
   "type": "tf",
   "q": "Uji polaritas memastikan sakelar dan pengaman memutus penghantar fasa, bukan netral, dan uji kontinuitas memastikan penghantar pembumian tersambung utuh sampai setiap titik.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Polaritas terbalik membuat peralatan tetap bertegangan meski sakelar off. PE yang putus membuat proteksi gangguan tanah tidak bekerja. Keduanya wajib pada komisioning instalasi baru sebelum diberi tegangan.",
   "hint": "Apa akibatnya jika MCB memutus netral, bukan fasa?"
  }
 ],
 "4H.10": [
  {
   "type": "tf",
   "q": "Pola termal membantu diagnosis: satu terminal panas di antara tiga fasa menunjukkan sambungan longgar, sedangkan ketiga fasa sama-sama panas menunjukkan beban lebih.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Sambungan longgar bersifat lokal, sehingga hanya satu titik yang panas. Beban lebih memanaskan seluruh jalur arus secara merata. Membaca pola, bukan hanya angka suhu, mengarahkan tindakan perbaikan yang tepat.",
   "hint": "Tiga fasa 60 °C merata versus satu fasa 90 °C — apa penyebab masing-masing?"
  }
 ],
 "4H.11": [
  {
   "type": "tf",
   "q": "Audit panel distribusi mencakup pemeriksaan visual, pengukuran kelistrikan, dan pemeriksaan mekanis seperti kekencangan baut terminal sesuai torsi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Visual menemukan korosi dan tanda panas, pengukuran menemukan ketidakseimbangan dan arus bocor, dan pemeriksaan torsi menemukan baut yang mengendur akibat siklus panas-dingin. Baut longgar adalah awal dari banyak kebakaran panel.",
   "hint": "Mengapa baut terminal bisa mengendur sendiri setelah beberapa tahun?"
  }
 ],
 "4H.12": [
  {
   "type": "tf",
   "q": "SLO diterbitkan lembaga inspeksi teknik terakreditasi setelah instalasi diperiksa dan diuji sesuai PUIL, dan berlaku untuk jangka waktu tertentu sehingga perlu diperbarui.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. LIT memeriksa gambar, pemasangan, pengaman, pembumian, dan hasil uji, lalu menerbitkan SLO jika laik. Setelah masa berlakunya habis atau ada perubahan besar, instalasi diperiksa ulang.",
   "hint": "Siapa yang berwenang menyatakan instalasi laik operasi?"
  }
 ],
 "4H.13": [
  {
   "type": "tf",
   "q": "Sistem IT dipakai di ruang operasi rumah sakit karena gangguan tanah pertama tidak memutus suplai, hanya memicu alarm, sehingga peralatan penunjang hidup tetap menyala.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pada sistem IT, tidak ada titik netral yang dibumikan langsung, sehingga gangguan tanah pertama hanya mengalirkan arus sangat kecil. Insulation monitoring device memberi peringatan agar gangguan diperbaiki sebelum gangguan kedua terjadi.",
   "hint": "Mengapa memutus suplai ruang operasi saat gangguan kecil justru berbahaya?"
  }
 ],
 "4H.14": [
  {
   "type": "tf",
   "q": "Metode bola bergulir (rolling sphere) menentukan area yang terlindungi terminal petir: titik yang tidak tersentuh bola berjari-jari tertentu dianggap terlindung.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Jari-jari bola bergantung pada tingkat proteksi (misalnya 20 m untuk tingkat I, 60 m untuk tingkat IV). Metode ini menggantikan 'sudut proteksi' sederhana dan lebih akurat untuk gedung bertingkat dengan bentuk rumit.",
   "hint": "Bagian atap mana yang 'tersembunyi' dari bola bergulir?"
  }
 ],
 "4H.15": [
  {
   "type": "tf",
   "q": "SPD dipasang berjenjang: tipe 1 di titik masuk untuk arus petir langsung, tipe 2 di panel distribusi, dan tipe 3 di dekat peralatan sensitif.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Tiap tipe menangani energi yang berbeda. Tipe 1 tahan arus petir besar tetapi tegangan sisanya masih tinggi; tipe 2 dan 3 menurunkannya lebih jauh. Jarak antar jenjang dan koordinasinya diatur agar bekerja berurutan.",
   "hint": "Mengapa satu SPD di panel utama tidak cukup melindungi server di lantai 10?"
  }
 ],
 "4H.16": [
  {
   "type": "tf",
   "q": "Bonding ekipotensial menghubungkan semua bagian logam yang bisa tersentuh — pipa, rangka, tray — sehingga saat gangguan tidak ada beda potensial berbahaya di antara mereka.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Jika hanya badan peralatan yang dibumikan sementara pipa air tidak, saat gangguan seseorang yang menyentuh keduanya dilewati arus. Bonding membuat semuanya naik ke potensial yang sama sehingga tegangan sentuh mendekati nol.",
   "hint": "Apa yang terjadi jika kran air dan mesin cuci berada pada potensial berbeda saat gangguan?"
  }
 ],
 "4H.17": [
  {
   "type": "tf",
   "q": "Untuk selektivitas, RCD hulu memakai jenis tunda waktu (tipe S) dengan sensitivitas lebih besar, sedangkan RCD hilir 30 mA tanpa tunda melindungi orang langsung di sirkuit akhir.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Jika keduanya 30 mA tanpa tunda, gangguan di satu sirkuit akhir bisa men-trip RCD utama dan memadamkan seluruh gedung. RCD tipe S 100–300 mA di hulu memberi kesempatan RCD hilir bekerja lebih dulu.",
   "hint": "Mengapa RCD utama tidak boleh sama sensitif dan sama cepatnya dengan RCD sirkuit akhir?"
  }
 ],
 "4H.18": [
  {
   "type": "tf",
   "q": "Zona 1 adalah area di mana atmosfer gas mudah terbakar kemungkinan hadir pada operasi normal, sedangkan zona 2 hanya pada kondisi tidak normal dan singkat.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Klasifikasi zona ditentukan dari sumber pelepasan, ventilasi, dan sifat gas. Peralatan untuk zona 1 harus lebih ketat (misalnya Ex d atau Ex e) daripada zona 2 (Ex n dapat diterima).",
   "hint": "Area sekitar flensa pompa bensin yang kadang bocor termasuk zona berapa?"
  }
 ],
 "4H.19": [
  {
   "type": "tf",
   "q": "Ex d (flameproof) membiarkan ledakan terjadi di dalam selungkup kuat tanpa merambat keluar, sedangkan Ex i (intrinsically safe) membatasi energi rangkaian sehingga percikan tidak mampu menyulut gas.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Ex e (increased safety) mencegah percikan dan panas pada peralatan tanpa busur normal; Ex n untuk zona 2. Pemilihan jenis proteksi disesuaikan dengan zona, peralatan, dan kemudahan perawatan.",
   "hint": "Jenis proteksi mana yang cocok untuk sensor berdaya kecil di zona 0?"
  }
 ],
 "4H.20": [
  {
   "type": "tf",
   "q": "ATEX adalah sertifikasi yang berlaku di Uni Eropa, sedangkan IECEx adalah skema sertifikasi internasional; keduanya memakai sistem marka Ex yang serupa.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Marka seperti 'Ex db IIC T4 Gb' memuat jenis proteksi, kelompok gas, kelas suhu, dan tingkat proteksi peralatan. Sertifikat harus diverifikasi asli dan sesuai marka sebelum peralatan dipasang.",
   "hint": "Apa yang harus dicocokkan antara sertifikat, marka pada peralatan, dan zona pemasangan?"
  }
 ],
 "4H.21": [
  {
   "type": "tf",
   "q": "IEC 60079-14 mengatur pemasangan peralatan Ex, dan IEC 60079-17 mengatur inspeksi berkala dengan tingkat rinci (visual, dekat, detail) yang berbeda.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pemasangan yang salah (gland tidak sesuai, seal tidak terpasang) membatalkan proteksi. Inspeksi berkala memastikan integritasnya tetap terjaga setelah bertahun-tahun terpapar getaran dan korosi.",
   "hint": "Apa yang bisa merusak proteksi Ex d tanpa mengubah peralatannya sendiri?"
  }
 ],
 "4H.22": [
  {
   "type": "tf",
   "q": "Persiapan sertifikasi Ahli K3 Listrik mencakup penguasaan peraturan, praktik pemeriksaan dan pengujian instalasi, serta penyusunan laporan sesuai format yang ditetapkan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Ujian menilai kemampuan nyata: membaca gambar, menemukan ketidaksesuaian, mengukur, dan menuliskan temuan dengan dasar hukumnya. Latihan pemeriksaan lapangan lebih menentukan daripada sekadar menghafal pasal.",
   "hint": "Apa yang diuji: hafalan pasal atau kemampuan memeriksa instalasi?"
  }
 ],
 "4H.23": [
  {
   "type": "tf",
   "q": "Pelatihan K3 yang efektif menggabungkan praktik langsung, contoh kejadian nyata, dan penyegaran berkala, bukan hanya ceramah sekali.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Orang mengingat apa yang dilakukan, bukan yang didengar. Simulasi LOTO, praktik uji tegangan, dan pembahasan kecelakaan nyata membuat pelajaran melekat. Penyegaran berkala melawan kebiasaan yang mengendur.",
   "hint": "Mana yang lebih diingat: mendengar tentang LOTO atau memasang gembok sendiri?"
  }
 ],
 "4H.24": [
  {
   "type": "tf",
   "q": "SOP K3 listrik menuliskan langkah kerja, persyaratan kompetensi, APD, dan tindakan darurat secara spesifik untuk tiap jenis pekerjaan di tempat kerja itu.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. SOP yang umum dan disalin dari tempat lain tidak menjawab bahaya khas lokasi. SOP yang baik disusun bersama pelaksana, diuji di lapangan, dan diperbarui setelah setiap kejadian atau perubahan peralatan.",
   "hint": "Apa yang membedakan SOP yang dipakai dari SOP yang hanya disimpan?"
  }
 ],
 "4H.25": [
  {
   "type": "tf",
   "q": "Kecelakaan kerja wajib dilaporkan pengusaha kepada Dinas Ketenagakerjaan dalam waktu tidak lebih dari 2 × 24 jam sejak kejadian.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Permenaker 3/1998 menetapkan batas waktu itu. Laporan menjadi dasar penyelidikan, klaim jaminan kecelakaan kerja, dan statistik nasional. Menyembunyikan kecelakaan adalah pelanggaran yang dapat dikenai sanksi.",
   "hint": "Berapa lama batas waktu melaporkan kecelakaan kerja?"
  }
 ],
 "5A.01": [
  {
   "type": "tf",
   "q": "Desain MEP terintegrasi mengoordinasikan sistem mekanikal, elektrikal, dan plumbing sejak awal agar jalur ducting, tray kabel, dan pipa tidak saling bertabrakan di lapangan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Konflik jalur yang baru ketahuan saat konstruksi menyebabkan pembongkaran, keterlambatan, dan biaya tambahan. Koordinasi lewat rapat berkala dan model 3D bersama menyelesaikannya di atas kertas.",
   "hint": "Lebih murah memindahkan ducting di gambar atau di plafon yang sudah terpasang?"
  }
 ],
 "5A.02": [
  {
   "type": "tf",
   "q": "BIM 4D menambahkan dimensi waktu (jadwal) ke model 3D, dan 5D menambahkan biaya, sehingga urutan pemasangan dan arus kas proyek bisa disimulasikan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Dengan 4D, tim melihat kapan tiap elemen dipasang dan menemukan tabrakan jadwal antar disiplin. Dengan 5D, perubahan desain langsung terlihat dampaknya pada anggaran.",
   "hint": "Dimensi apa yang ditambahkan 4D dan 5D pada model 3D?"
  }
 ],
 "5A.03": [
  {
   "type": "tf",
   "q": "Value engineering mencari cara memenuhi fungsi yang sama dengan biaya lebih rendah, bukan sekadar memangkas spesifikasi hingga mutunya turun.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. VE bertanya 'apa fungsinya, adakah cara lain yang lebih murah untuk fungsi itu?'. Mengganti busduct dengan kabel pada jalur tertentu bisa VE; mengganti kabel tahan api dengan kabel biasa adalah pemangkasan mutu, bukan VE.",
   "hint": "Apa beda 'lebih murah dengan fungsi sama' dan 'lebih murah dengan fungsi hilang'?"
  }
 ],
 "5A.04": [
  {
   "type": "tf",
   "q": "IEC 60364 menjadi dasar PUIL, sedangkan NEC/NFPA 70 adalah standar Amerika dengan sistem tegangan, warna kabel, dan cara sizing yang berbeda, sehingga keduanya tidak boleh dicampur tanpa penyesuaian.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. NEC memakai 120/208 V dan 277/480 V, ukuran AWG, dan pendekatan proteksi yang berbeda. Proyek multinasional harus menetapkan satu standar acuan; IEEE Color Books melengkapi sebagai panduan praktik industri.",
   "hint": "Mengapa tabel KHA NEC tidak bisa langsung dipakai untuk kabel ukuran mm²?"
  }
 ],
 "5A.05": [
  {
   "type": "tf",
   "q": "BS 7671 (IET Wiring Regulations) adalah standar instalasi Inggris yang juga mengacu IEC 60364, sehingga prinsipnya mirip PUIL meski detail dan istilahnya berbeda.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Banyak standar nasional berakar pada IEC 60364: PUIL, BS 7671, DIN VDE 0100. Perbedaannya pada detail seperti jenis RCD wajib, warna kabel, dan persyaratan inspeksi. Insinyur yang paham IEC dapat cepat membaca standar-standar itu.",
   "hint": "Standar internasional apa yang menjadi induk PUIL dan BS 7671?"
  }
 ],
 "5A.06": [
  {
   "type": "tf",
   "q": "Earned value membandingkan nilai pekerjaan yang benar-benar selesai dengan rencana dan biaya aktual, sehingga keterlambatan dan pembengkakan biaya terdeteksi dini lewat indeks SPI dan CPI.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. SPI < 1 berarti tertinggal dari jadwal, CPI < 1 berarti biaya melebihi rencana. Tanpa earned value, proyek yang sudah menghabiskan 60% anggaran bisa dikira 60% selesai padahal baru 40%.",
   "hint": "Anggaran terpakai 60%, pekerjaan selesai 40% — berapa CPI-nya dan apa artinya?"
  }
 ],
 "5A.07": [
  {
   "type": "tf",
   "q": "Dalam FIDIC, Red Book dipakai bila desain disiapkan pemberi kerja, sedangkan Yellow Book untuk kontrak rancang-bangun di mana kontraktor yang mendesain.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pembagian tanggung jawab desain menentukan siapa menanggung risiko kesalahan desain. Memilih bentuk kontrak yang salah menimbulkan sengketa tentang siapa yang harus membayar perubahan.",
   "hint": "Siapa yang menanggung risiko desain pada kontrak rancang-bangun?"
  }
 ],
 "5A.08": [
  {
   "type": "tf",
   "q": "Penyelesaian sengketa proyek sebaiknya bertahap: negosiasi, mediasi atau dewan sengketa, baru arbitrase atau pengadilan sebagai jalan terakhir.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Arbitrase dan pengadilan mahal, lama, dan merusak hubungan. Klausul kontrak yang baik menetapkan tangga penyelesaian, dan dokumentasi proyek yang rapi (surat, notulen, foto) menjadi bukti di setiap tahap.",
   "hint": "Mengapa kontrak menyebut mediasi sebelum arbitrase?"
  }
 ],
 "5A.09": [
  {
   "type": "tf",
   "q": "Sertifikasi bangunan hijau seperti Greenship, EDGE, dan LEED memberi kredit untuk efisiensi energi, misalnya lewat sub-metering, pencahayaan efisien, dan pembangkit terbarukan di lokasi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Kategori energi biasanya berbobot terbesar dalam sertifikasi seperti ini. Insinyur elektrikal berkontribusi lewat desain pencahayaan, meter per sistem, PLTS atap, dan komisioning yang membuktikan kinerja.",
   "hint": "Kategori mana yang bobotnya paling besar dalam sertifikasi bangunan hijau?"
  }
 ],
 "5A.10": [
  {
   "type": "tf",
   "q": "Strategi bangunan net zero energy dimulai dari mengurangi kebutuhan energi (selubung, pencahayaan alami, sistem efisien), baru sisanya dipenuhi pembangkit terbarukan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Memasang PLTS besar pada bangunan boros adalah cara mahal mencapai net zero. Mengurangi kebutuhan lebih dulu membuat PLTS yang diperlukan lebih kecil dan luas atap yang terbatas mencukupi.",
   "hint": "Apa yang harus dilakukan sebelum menghitung berapa kWp PLTS yang dibutuhkan?"
  }
 ],
 "5A.11": [
  {
   "type": "tf",
   "q": "BIPV mengintegrasikan modul surya sebagai bagian selubung bangunan (fasad, atap, kanopi), sehingga menggantikan material bangunan sekaligus menghasilkan listrik.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Berbeda dari PLTS atap biasa yang dipasang di atas atap yang sudah ada, BIPV menjadi kulit bangunan itu sendiri. Biaya modulnya sebagian diimbangi oleh material fasad yang tidak perlu dibeli.",
   "hint": "Apa yang dihemat jika kaca fasad diganti modul surya?"
  }
 ],
 "5A.12": [
  {
   "type": "tf",
   "q": "Simulasi energi jam-per-jam (EnergyPlus, eQUEST) memperkirakan EUI bangunan sejak tahap desain, sehingga alternatif desain bisa dibandingkan sebelum dibangun.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Model memperhitungkan cuaca, selubung, jadwal hunian, dan sistem HVAC. Mengubah orientasi, kaca, atau jenis chiller di model memperlihatkan dampaknya pada konsumsi tahunan tanpa biaya percobaan nyata.",
   "hint": "Bagaimana mengetahui dampak kaca low-e terhadap konsumsi sebelum gedung berdiri?"
  }
 ],
 "5A.13": [
  {
   "type": "tf",
   "q": "Digital twin bangunan adalah model yang terus disinkronkan dengan data sensor nyata, sehingga bisa dipakai memantau kinerja dan menguji skenario operasi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Berbeda dari model BIM statis, digital twin hidup bersama bangunannya: menerima data BMS, membandingkan dengan yang seharusnya, dan menyimulasikan 'bagaimana jika' sebelum perubahan diterapkan.",
   "hint": "Apa yang membedakan digital twin dari model 3D biasa?"
  }
 ],
 "5A.14": [
  {
   "type": "tf",
   "q": "Pemeliharaan prediktif berbasis AI di fasilitas gedung memakai data sensor untuk memperkirakan kapan peralatan akan gagal, sehingga perbaikan dijadwalkan sebelum kerusakan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Model belajar dari pola getaran, suhu, dan arus yang mendahului kegagalan sebelumnya. Hasilnya mengurangi kerusakan mendadak dan perawatan yang tidak perlu, tetapi memerlukan data historis yang cukup dan berlabel.",
   "hint": "Apa yang dibutuhkan model untuk belajar mengenali tanda-tanda pompa akan rusak?"
  }
 ],
 "5B.01": [
  {
   "type": "tf",
   "q": "Dalam FMEA, angka prioritas risiko (RPN) adalah hasil kali keparahan, kemungkinan terjadi, dan kemampuan deteksi, dan mode kegagalan dengan RPN tertinggi ditangani lebih dulu.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Mode kegagalan yang parah, sering, dan sulit dideteksi mendapat RPN tertinggi. Tindakan yang menurunkan salah satu faktor — misalnya sensor untuk menaikkan deteksi — menurunkan RPN.",
   "hint": "Mengapa kegagalan yang jarang tetapi tak terdeteksi bisa berprioritas tinggi?"
  }
 ],
 "5B.02": [
  {
   "type": "tf",
   "q": "Parameter bentuk Weibull (β) menunjukkan pola kegagalan: β < 1 kegagalan dini, β ≈ 1 acak, dan β > 1 keausan, yang menentukan strategi perawatan yang tepat.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Kegagalan acak (β ≈ 1) tidak bisa dicegah dengan penggantian terjadwal; perawatan berbasis kondisi lebih tepat. Keausan (β > 1) justru cocok untuk penggantian terjadwal menjelang umur pakainya.",
   "hint": "Jika kegagalan bersifat acak, apakah mengganti komponen tiap tahun mengurangi kegagalan?"
  }
 ],
 "5B.03": [
  {
   "type": "tf",
   "q": "ISO 55001 menuntut keputusan aset didasarkan pada keseimbangan biaya, risiko, dan kinerja sepanjang siklus hidup, bukan hanya biaya pembelian.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Sistem manajemen aset menghubungkan tujuan organisasi dengan rencana investasi, operasi, dan perawatan tiap aset. Analisis biaya siklus hidup dan penilaian risiko menjadi dasar setiap keputusan ganti-atau-rawat.",
   "hint": "Apa tiga hal yang harus diseimbangkan dalam keputusan aset menurut ISO 55001?"
  }
 ],
 "5B.04": [
  {
   "type": "tf",
   "q": "Pemantauan online (getaran, suhu, partial discharge) memberi data terus-menerus sehingga perubahan kondisi terdeteksi jauh lebih cepat daripada inspeksi berkala.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Inspeksi tiga bulanan bisa melewatkan degradasi yang berkembang dalam hitungan minggu. Sensor online dengan ambang alarm menangkap tren sejak dini, terutama pada aset kritis yang kegagalannya mahal.",
   "hint": "Aset mana yang layak dipasangi sensor online: trafo utama atau pompa cadangan?"
  }
 ],
 "5B.05": [
  {
   "type": "tf",
   "q": "Diagram satu garis seluruh pabrik, jadwal beban, dan perhitungan ukuran kabel harus konsisten satu sama lain dan diperbarui setiap ada perubahan beban.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Kabel dihitung dari beban di jadwal; jadwal harus cocok dengan SLD. Menambah beban tanpa memperbarui ketiganya membuat kabel atau trafo kelebihan beban tanpa ada yang menyadari sampai terjadi gangguan.",
   "hint": "Motor 200 kW baru dipasang — dokumen apa saja yang harus diperbarui?"
  }
 ],
 "5B.06": [
  {
   "type": "tf",
   "q": "Desain grid pembumian pabrik mengikuti IEEE 80 untuk menjaga tegangan langkah dan sentuh saat gangguan tetap di bawah batas aman tubuh manusia.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Arus gangguan besar yang masuk tanah menimbulkan gradien potensial di permukaan. Rapat konduktor grid, kedalaman, dan lapisan kerikil dihitung agar seseorang yang berdiri atau menyentuh peralatan saat gangguan tidak terluka.",
   "hint": "Apa yang menentukan tegangan yang dirasakan orang yang melangkah di dekat titik gangguan?"
  }
 ],
 "5B.07": [
  {
   "type": "tf",
   "q": "Kogenerasi (CHP) menghasilkan listrik dan panas berguna dari satu sumber bahan bakar, sehingga efisiensi totalnya bisa mencapai 80% atau lebih.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pembangkit listrik biasa membuang 60% energi sebagai panas. Jika panas buang itu dipakai untuk proses atau pendingin absorpsi, efisiensi total melonjak. CHP cocok untuk pabrik yang butuh listrik dan uap sekaligus.",
   "hint": "Ke mana panas buang genset pergi pada pembangkit biasa?"
  }
 ],
 "5B.08": [
  {
   "type": "tf",
   "q": "Pengujian relai sebelum komisioning memakai injeksi sekunder untuk memverifikasi setelan dan waktu trip, dan injeksi primer untuk memverifikasi seluruh rantai dari CT sampai pemutus.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Injeksi sekunder menguji relainya; injeksi primer mengalirkan arus nyata melalui CT sehingga rasio, polaritas, dan pengkabelan ikut teruji. Relai yang benar setelannya tetap tidak berguna jika CT-nya terbalik.",
   "hint": "Kesalahan apa yang hanya tertangkap oleh injeksi primer?"
  }
 ],
 "5B.09": [
  {
   "type": "tf",
   "q": "Komisioning trafo mencakup DGA awal sebagai acuan, uji tan delta untuk kondisi isolasi, dan pengukuran tahanan belitan untuk memastikan sambungan dan tap changer baik.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Nilai awal ini menjadi 'sidik jari' trafo. Perubahan pada pengujian berikutnya — gas naik, tan delta naik, tahanan belitan tidak seimbang — menunjukkan masalah yang berkembang jauh sebelum gagal.",
   "hint": "Mengapa DGA saat komisioning penting meski trafonya masih baru?"
  }
 ],
 "5B.10": [
  {
   "type": "tf",
   "q": "Komisioning dingin memverifikasi pemasangan dan fungsi tanpa energi proses, sedangkan komisioning panas menguji sistem dengan energi dan beban sebenarnya secara bertahap.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pada komisioning dingin diperiksa pengkabelan, interlock, dan gerak peralatan; kesalahan ditemukan tanpa risiko. Komisioning panas baru memberi tegangan dan beban, mulai dari yang kecil, sambil memantau parameter.",
   "hint": "Kapan interlock keselamatan diuji: sebelum atau sesudah sistem diberi tegangan?"
  }
 ],
 "5B.11": [
  {
   "type": "tf",
   "q": "Pipeline pemeliharaan prediktif berbasis ML memerlukan data sensor yang bersih, label kejadian kegagalan dari riwayat perawatan, dan validasi model sebelum dipercaya.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Model tanpa label kegagalan tidak tahu apa yang harus diprediksi. Riwayat CMMS yang lengkap (kapan rusak, mengapa) sama pentingnya dengan sensornya. Model diuji pada data yang belum pernah dilihat sebelum dipakai memutuskan perawatan.",
   "hint": "Data apa yang memberi tahu model bahwa pola sensor tertentu berujung kerusakan?"
  }
 ],
 "5B.12": [
  {
   "type": "tf",
   "q": "Digital twin peralatan industri memadukan model fisika dan data operasi real-time untuk memperkirakan kondisi internal yang tidak bisa diukur langsung, misalnya suhu titik terpanas belitan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Sensor hanya mengukur permukaan; model termal menghitung suhu di dalam belitan dari arus dan suhu lingkungan. Digital twin memberi 'sensor virtual' dan memungkinkan uji skenario tanpa mengganggu operasi.",
   "hint": "Bagaimana mengetahui suhu belitan dalam trafo tanpa membongkarnya?"
  }
 ],
 "5B.13": [
  {
   "type": "tf",
   "q": "Computer vision dapat memeriksa citra termal atau foto inspeksi secara otomatis untuk menandai isolator retak, korosi, atau titik panas, mempercepat inspeksi ribuan aset.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Model dilatih dari ribuan citra berlabel. Ia menyaring citra normal dan menyerahkan yang mencurigakan kepada inspektur, sehingga inspektur fokus pada temuan, bukan menelaah semua foto satu per satu.",
   "hint": "Berapa foto drone yang harus dilihat manusia untuk 10.000 tiang tanpa bantuan AI?"
  }
 ],
 "5C.01": [
  {
   "type": "tf",
   "q": "Prakiraan beban jangka panjang memadukan metode statistik, ekonometrik (pertumbuhan ekonomi, penduduk), dan AI, karena tiap metode kuat pada horizon waktu yang berbeda.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Untuk jam ke depan, model deret waktu dan ML unggul; untuk sepuluh tahun ke depan, pendorong ekonomi dan kebijakan lebih menentukan. Perencana membandingkan beberapa metode dan skenario, bukan mengandalkan satu angka.",
   "hint": "Apakah model prakiraan beban per jam cocok untuk merencanakan gardu induk 2035?"
  }
 ],
 "5C.02": [
  {
   "type": "tf",
   "q": "Master plan distribusi menerjemahkan prakiraan beban menjadi rencana penguatan jaringan — trafo, penyulang, gardu baru — dengan urutan dan anggaran per tahun.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Tanpa master plan, investasi dilakukan reaktif saat trafo sudah kelebihan beban. Perencanaan yang baik menempatkan kapasitas sebelum dibutuhkan dengan biaya yang terkendali.",
   "hint": "Apa akibatnya jika gardu baru dibangun setelah, bukan sebelum, kawasan industri beroperasi?"
  }
 ],
 "5C.03": [
  {
   "type": "tf",
   "q": "Hosting capacity adalah batas pembangkit tersebar (misalnya PLTS atap) yang bisa ditampung sebuah penyulang tanpa melanggar batas tegangan, arus, atau proteksi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Terlalu banyak PLTS di satu penyulang menaikkan tegangan siang hari dan membalik arah aliran. Studi hosting capacity menentukan di mana PLTS bisa disambung langsung dan di mana perlu penguatan.",
   "hint": "Apa yang terjadi pada tegangan ujung penyulang saat ekspor PLTS melebihi beban lokal?"
  }
 ],
 "5C.04": [
  {
   "type": "tf",
   "q": "Perangkat lunak seperti CYME, Synergi, atau DIgSILENT memodelkan jaringan distribusi untuk studi aliran daya, hubung singkat, keandalan, dan integrasi DER pada skala ribuan bus.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Model jaringan distribusi jauh lebih besar dan tidak seimbang dibanding transmisi, sehingga memerlukan alat yang menangani analisis per fasa. Data model biasanya diambil dari GIS dan diperbarui rutin.",
   "hint": "Mengapa analisis distribusi harus per fasa, bukan model seimbang seperti transmisi?"
  }
 ],
 "5C.05": [
  {
   "type": "tf",
   "q": "Analitik di tepi (edge) memproses data smart meter di dekat sumbernya, sehingga deteksi anomali bisa cepat tanpa mengirim semua data mentah ke pusat.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Jutaan meter mengirim data tiap 15 menit; mengirim semuanya ke pusat mahal dan lambat. Pemrosesan di konsentrator atau meter sendiri menyaring dan mengirim hanya ringkasan atau kejadian penting.",
   "hint": "Apa untungnya mendeteksi tamper di meter itu sendiri daripada di server pusat?"
  }
 ],
 "5C.06": [
  {
   "type": "tf",
   "q": "Tarif dinamis memberi harga berbeda per jam sesuai kondisi sistem, sehingga pelanggan terdorong menggeser konsumsi dari jam puncak ke jam murah.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Tarif WBP/LWBP adalah bentuk sederhana; tarif dinamis bisa berubah harian mengikuti prakiraan beban dan produksi terbarukan. Keberhasilannya bergantung pada smart meter, informasi ke pelanggan, dan otomasi beban.",
   "hint": "Apa yang dibutuhkan pelanggan untuk merespons harga yang berubah tiap jam?"
  }
 ],
 "5C.07": [
  {
   "type": "tf",
   "q": "Virtual Power Plant mengagregasi banyak sumber kecil — PLTS atap, baterai, beban fleksibel — dan mengendalikannya bersama seolah satu pembangkit besar.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Satu rumah dengan baterai 10 kWh tidak berarti bagi sistem, tetapi 10.000 rumah yang dikoordinasikan setara pembangkit 50 MW yang bisa merespons perintah dispatcher. Platform VPP mengelola komunikasi dan kompensasinya.",
   "hint": "Bagaimana 10.000 baterai rumah bisa dianggap satu pembangkit oleh dispatcher?"
  }
 ],
 "5C.08": [
  {
   "type": "tf",
   "q": "Microgrid harus mampu berpindah ke mode pulau (islanding) saat jaringan utama terganggu, lalu menyinkronkan kembali sebelum tersambung lagi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Saat terpisah, satu sumber di dalam microgrid harus mengambil alih pengaturan frekuensi dan tegangan (grid-forming). Saat jaringan pulih, microgrid disinkronkan dulu — tegangan, frekuensi, sudut — sebelum sakelar penghubung ditutup.",
   "hint": "Siapa yang menjaga frekuensi 50 Hz di dalam microgrid saat terputus dari PLN?"
  }
 ],
 "5C.10": [
  {
   "type": "tf",
   "q": "Estimasi keadaan real-time menggabungkan pengukuran SCADA dan AMI yang tidak lengkap dan bising menjadi gambaran tegangan dan aliran di seluruh jaringan distribusi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Tidak setiap titik jaringan punya sensor. Estimasi keadaan memakai model jaringan dan pengukuran yang ada untuk menghitung nilai di titik tanpa sensor, menjadi dasar digital twin dan pengendalian otomatis.",
   "hint": "Bagaimana mengetahui tegangan di gardu yang tidak punya sensor?"
  }
 ],
 "5C.11": [
  {
   "type": "tf",
   "q": "Pemeliharaan prediktif jaringan memprioritaskan tiang, kabel, dan trafo yang paling mungkin gagal berdasarkan umur, riwayat gangguan, pembebanan, dan hasil inspeksi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Anggaran tidak cukup mengganti semua aset tua. Model risiko mengurutkan aset menurut kemungkinan gagal dan dampaknya, sehingga penggantian diarahkan ke yang benar-benar kritis.",
   "hint": "Dua trafo berumur sama — data apa yang membedakan mana yang lebih dulu diganti?"
  }
 ],
 "5C.14": [
  {
   "type": "tf",
   "q": "RUPTL adalah rencana usaha penyediaan tenaga listrik sepuluh tahunan yang memuat proyeksi kebutuhan, rencana pembangkit, transmisi, dan distribusi, serta target bauran energi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. RUPTL disusun PLN dan disahkan pemerintah, menjadi acuan investasi dan pengadaan pembangkit termasuk porsi energi terbarukan. Perencana distribusi menyelaraskan master plannya dengan RUPTL.",
   "hint": "Dokumen apa yang menentukan pembangkit apa saja yang boleh dibangun dalam sepuluh tahun ke depan?"
  }
 ],
 "5C.16": [
  {
   "type": "tf",
   "q": "Subsidi listrik tepat sasaran berarti tarif bersubsidi hanya untuk golongan yang berhak (misalnya rumah tangga daya kecil yang terdata), bukan untuk semua pelanggan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Subsidi yang merata membebani APBN dan sebagian dinikmati yang mampu. Pendataan berbasis data kesejahteraan memungkinkan subsidi diarahkan ke yang membutuhkan, sementara pelanggan lain membayar tarif keekonomian.",
   "hint": "Mengapa subsidi untuk semua pelanggan 900 VA dianggap tidak tepat sasaran?"
  }
 ],
 "5D.01": [
  {
   "type": "tf",
   "q": "Kriteria N-1 menuntut sistem transmisi tetap beroperasi dalam batas aman saat satu elemen (saluran, trafo, generator) lepas, tanpa pemadaman pelanggan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Studi kontingensi mensimulasikan lepasnya tiap elemen satu per satu dan memeriksa apakah ada saluran kelebihan beban atau tegangan di luar batas. N-2 diterapkan untuk koridor yang sangat kritis.",
   "hint": "Apa yang diperiksa saat satu saluran 500 kV disimulasikan lepas?"
  }
 ],
 "5D.03": [
  {
   "type": "tf",
   "q": "Proyek HVDC memerlukan studi sistem khusus — interaksi konverter dengan jaringan AC, kebutuhan daya reaktif, dan harmonisa — selain studi aliran daya biasa.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Konverter LCC menyerap daya reaktif besar dan menghasilkan harmonisa yang perlu filter; VSC lebih fleksibel tetapi mahal. Kekuatan jaringan AC di titik sambung menentukan teknologi konverter yang cocok.",
   "hint": "Mengapa HVDC LCC memerlukan kapasitor dan filter besar di stasiun konverternya?"
  }
 ],
 "5D.09": [
  {
   "type": "tf",
   "q": "Digital twin gardu induk dan saluran transmisi menggabungkan model aset, data sensor, dan riwayat perawatan untuk memantau kondisi dan menyimulasikan skenario operasi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Suhu konduktor, pembebanan dinamis saluran (dynamic line rating), dan kondisi trafo dapat diperkirakan real-time, sehingga kapasitas transmisi dimanfaatkan lebih optimal tanpa melampaui batas aman.",
   "hint": "Bagaimana mengetahui saluran bisa dibebani lebih tinggi saat angin kencang mendinginkan konduktor?"
  }
 ],
 "5D.10": [
  {
   "type": "tf",
   "q": "IEC 62351 mengatur keamanan siber komunikasi sistem tenaga, termasuk autentikasi dan enkripsi protokol seperti IEC 61850 dan 60870-5-104 yang awalnya dirancang tanpa keamanan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Protokol SCADA lama berasumsi jaringan tertutup. Dengan konektivitas modern, perintah buka pemutus bisa dipalsukan jika tidak diautentikasi. Pengendalian akses, segmentasi jaringan, dan audit log melengkapi standar ini.",
   "hint": "Apa yang bisa terjadi jika perintah 'buka pemutus' di jaringan gardu tidak diautentikasi?"
  }
 ],
 "5D.11": [
  {
   "type": "tf",
   "q": "Arsitektur SCADA berbasis cloud dan edge menempatkan pemrosesan cepat di gardu (edge) sementara analitik besar dan penyimpanan jangka panjang di cloud atau data lake.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Fungsi proteksi dan kendali real-time tetap lokal karena tidak boleh bergantung pada koneksi internet. Data historis dari ribuan gardu dikumpulkan di data lake untuk analitik armada aset dan pembelajaran mesin.",
   "hint": "Fungsi mana yang tidak boleh dipindahkan ke cloud?"
  }
 ],
 "5D.12": [
  {
   "type": "tf",
   "q": "Dalam pasar listrik, selain energi (kWh) diperdagangkan pula layanan penunjang (cadangan, pengaturan frekuensi) dan kapasitas, karena keandalan sistem memerlukan lebih dari sekadar energi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pembangkit yang siaga tetapi jarang beroperasi tetap perlu dibayar agar tersedia saat dibutuhkan. Pasar kapasitas dan layanan penunjang memberi kompensasi untuk kesiapan itu.",
   "hint": "Bagaimana pembangkit cadangan yang hanya beroperasi 100 jam setahun tetap layak secara ekonomi?"
  }
 ],
 "5D.14": [
  {
   "type": "tf",
   "q": "Regulasi berbasis kinerja memberi insentif atau penalti kepada utilitas berdasarkan pencapaian standar seperti SAIDI, SAIFI, dan waktu penyambungan, bukan hanya mengganti biaya.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pengaturan biaya-plus tidak mendorong efisiensi. Dengan target kinerja yang terukur, utilitas terdorong berinvestasi pada keandalan dan layanan yang benar-benar dirasakan pelanggan.",
   "hint": "Apa yang mendorong utilitas menurunkan SAIDI jika semua biayanya dijamin diganti?"
  }
 ],
 "5E.03": [
  {
   "type": "tf",
   "q": "Prakiraan produksi PLTS dan PLTB sebaiknya probabilistik — memberi rentang, bukan satu angka — karena ketidakpastian cuaca harus diperhitungkan dalam penyediaan cadangan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Prakiraan titik 100 MW tidak memberi tahu dispatcher seberapa mungkin produksi hanya 60 MW. Kuantil (misalnya P10–P90) memungkinkan cadangan disiapkan sesuai risiko, bukan berlebihan atau kekurangan.",
   "hint": "Apa yang dibutuhkan dispatcher selain angka prakiraan: seberapa yakin prakiraan itu?"
  }
 ],
 "5E.04": [
  {
   "type": "tf",
   "q": "Deteksi anomali untuk susut non-teknis mencari pola konsumsi yang menyimpang dari kelompok sejenis atau dari riwayat pelanggan itu sendiri, lalu memprioritaskan pemeriksaan lapangan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Penurunan konsumsi mendadak tanpa perubahan aktivitas, konsumsi malam yang tidak wajar, atau perbedaan dengan tetangga sejenis adalah sinyal. Model menghasilkan skor risiko; keputusan akhir tetap dari pemeriksaan.",
   "hint": "Toko yang konsumsinya turun 60% padahal tetap buka setiap hari — apa yang patut dicurigai?"
  }
 ],
 "5E.05": [
  {
   "type": "tf",
   "q": "Inspeksi aset dengan computer vision memerlukan kumpulan citra berlabel yang cukup beragam — berbagai cuaca, sudut, dan jenis kerusakan — agar model tidak keliru di lapangan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Model yang hanya dilatih pada foto cerah bisa gagal saat mendung. Kualitas dan keragaman data latih lebih menentukan daripada kecanggihan arsitektur model.",
   "hint": "Mengapa model yang akurat di laboratorium bisa gagal pada foto drone musim hujan?"
  }
 ],
 "5E.07": [
  {
   "type": "tf",
   "q": "Analisis survival memodelkan waktu sampai kegagalan dan mampu memanfaatkan data aset yang belum gagal (tersensor), sehingga cocok untuk memperkirakan umur trafo atau kabel.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Sebagian besar aset masih beroperasi saat analisis dilakukan; membuang datanya membuat perkiraan bias. Metode seperti Kaplan-Meier dan regresi Cox memperhitungkan aset yang 'masih hidup' dengan benar.",
   "hint": "Apa yang hilang jika hanya trafo yang sudah rusak yang dianalisis?"
  }
 ],
 "5E.08": [
  {
   "type": "tf",
   "q": "Estimasi sisa umur pakai (RUL) memperkirakan berapa lama lagi sebuah aset dapat beroperasi sebelum gagal, sehingga penggantian dijadwalkan tepat waktu.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. RUL diturunkan dari model degradasi (fisika atau data) yang diperbarui dengan pengukuran terbaru. Terlalu dini mengganti memboroskan aset yang masih baik; terlalu lambat berarti gangguan.",
   "hint": "Apa gunanya tahu trafo masih punya sisa umur 18 bulan?"
  }
 ],
 "5E.09": [
  {
   "type": "tf",
   "q": "Pemrograman linier dan bilangan bulat campuran (MIP) dipakai untuk masalah seperti penjadwalan pembangkit (unit commitment) yang melibatkan keputusan nyala/mati dan batasan operasi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Keputusan biner (unit menyala atau tidak) memerlukan variabel integer, sedangkan pembagian daya adalah kontinu. Solver MIP menemukan jadwal berbiaya terendah yang memenuhi kebutuhan beban dan batasan ramp, cadangan, dan waktu minimum.",
   "hint": "Mengapa masalah 'unit mana yang dinyalakan' tidak bisa diselesaikan pemrograman linier biasa?"
  }
 ],
 "5G.05": [
  {
   "type": "tf",
   "q": "Pemilihan lokasi PLTS skala utilitas mempertimbangkan iradiasi, ketersediaan dan status lahan, jarak ke gardu induk dengan kapasitas tersisa, serta risiko banjir dan bayangan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Lahan murah dengan iradiasi tinggi tidak berguna jika gardu terdekat 50 km jauhnya atau sudah penuh. Analisis hasil energi (yield) memakai data iradiasi lokal multi-tahun dan memperhitungkan rugi sistem.",
   "hint": "Selain matahari, apa yang menentukan biaya penyambungan PLTS besar?"
  }
 ],
 "5G.08": [
  {
   "type": "tf",
   "q": "PLTS terapung di waduk mengurangi penguapan air dan modulnya lebih dingin, tetapi memerlukan sistem pengapung, tambatan, dan kabel yang tahan gerakan air.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Suhu modul yang lebih rendah menaikkan efisiensi beberapa persen, dan lahan waduk tidak bersaing dengan pertanian. Tantangannya pada korosi, gelombang, perubahan muka air, dan perawatan di atas air.",
   "hint": "Apa keuntungan modul yang terletak di atas air dibanding di atas tanah panas?"
  }
 ],
 "5G.09": [
  {
   "type": "tf",
   "q": "Retrofit fleksibilitas PLTU menurunkan beban minimum stabil dan mempercepat laju perubahan beban, agar PLTU bisa memberi ruang bagi energi terbarukan yang berfluktuasi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. PLTU yang hanya bisa beroperasi di atas 60% beban memaksa PLTS dipangkas saat siang. Modifikasi pembakaran, kontrol, dan mill memungkinkan beban minimum 30–40% dan ramp lebih cepat.",
   "hint": "Mengapa PLTU yang tidak bisa turun beban menjadi penghalang PLTS?"
  }
 ],
 "5G.10": [
  {
   "type": "tf",
   "q": "VPP menggabungkan dan mengendalikan banyak sumber kecil sebagai satu unit dispatch, sehingga sumber-sumber itu bisa ikut menyediakan layanan ke sistem seperti pembangkit besar.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Platform VPP menerima perintah dari dispatcher, membaginya ke ribuan perangkat, dan mengumpulkan responsnya. Pemilik perangkat mendapat kompensasi, dan sistem mendapat fleksibilitas tanpa membangun pembangkit baru.",
   "hint": "Apa yang dilakukan platform VPP saat dispatcher meminta tambahan 20 MW?"
  }
 ],
 "5G.12": [
  {
   "type": "tf",
   "q": "Saat microgrid berpindah ke mode pulau, pembangkit atau baterai di dalamnya harus mampu membentuk tegangan dan frekuensi sendiri (grid-forming), bukan hanya mengikuti jaringan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Inverter grid-following biasa membutuhkan tegangan jaringan sebagai acuan dan mati saat jaringan hilang. Microgrid memerlukan minimal satu sumber grid-forming yang menjadi acuan bagi sumber lain.",
   "hint": "Mengapa inverter PLTS biasa tidak bisa menyalakan microgrid yang terputus?"
  }
 ],
 "5H.01": [
  {
   "type": "tf",
   "q": "Menurut PP 50/2012, hasil audit SMK3 dikategorikan berdasarkan tingkat pencapaian: 85–100% memuaskan (emas), 60–84% baik (perak), dan di bawah 60% kurang.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Audit SMK3 memeriksa kriteria dari 12 elemen. Perusahaan dengan pencapaian emas menunjukkan sistem K3 yang matang; yang di bawah 60% wajib melakukan perbaikan. Perusahaan berisiko tinggi atau berpekerja 100 orang lebih wajib menerapkan SMK3.",
   "hint": "Berapa persen pencapaian minimal untuk kategori emas?"
  }
 ],
 "5H.02": [
  {
   "type": "tf",
   "q": "ISO 45001 menekankan partisipasi pekerja dan kepemimpinan manajemen dalam sistem manajemen K3, serta pendekatan berbasis risiko dan peluang.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. ISO 45001 menggantikan OHSAS 18001 dengan struktur yang sama seperti ISO 9001 dan 14001, sehingga mudah diintegrasikan. Konsultasi pekerja dan komitmen pimpinan menjadi persyaratan eksplisit, bukan sekadar anjuran.",
   "hint": "Apa yang harus terlihat dari manajemen puncak agar sistem K3 dianggap berjalan?"
  }
 ],
 "5H.03": [
  {
   "type": "tf",
   "q": "K3 listrik diintegrasikan ke SMK3 perusahaan lewat identifikasi bahaya listrik dalam HIRARC, prosedur LOTO dan izin kerja, kompetensi personel, serta inspeksi instalasi berkala.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Bahaya listrik bukan sistem terpisah; ia masuk ke penilaian risiko, program pelatihan, dan audit internal SMK3 yang sama. Ahli K3 Listrik memastikan persyaratan Permenaker 12/2015 terpenuhi di dalam kerangka itu.",
   "hint": "Di dokumen SMK3 mana bahaya listrik pertama kali harus muncul?"
  }
 ],
 "5H.09": [
  {
   "type": "tf",
   "q": "Kecelakaan kerja dilaporkan secara internal segera, kepada Dinas Ketenagakerjaan dalam 2 × 24 jam, dan kepada kepolisian bila ada korban jiwa atau dugaan tindak pidana.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Tiap jalur pelaporan punya tujuan berbeda: internal untuk penanganan dan investigasi, Disnaker untuk kepatuhan dan jaminan sosial, kepolisian untuk proses hukum. Melewatkan salah satunya berakibat sanksi.",
   "hint": "Kepada siapa saja kecelakaan fatal harus dilaporkan?"
  }
 ],
 "5H.11": [
  {
   "type": "tf",
   "q": "Audit eksternal SMK3 dilakukan oleh lembaga audit yang ditunjuk pemerintah, dan sertifikatnya berlaku tiga tahun sebelum audit ulang.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Audit eksternal memverifikasi penerapan SMK3 secara independen dari perusahaan. Persiapan audit meliputi tinjauan dokumen, bukti pelaksanaan, dan wawancara pekerja; temuan harus ditindaklanjuti sebelum sertifikat terbit.",
   "hint": "Mengapa audit internal saja tidak cukup untuk sertifikat SMK3?"
  }
 ],
 "5H.23": [
  {
   "type": "tf",
   "q": "Sebelum masuk ruang terbatas berisi peralatan listrik, udara diuji: oksigen 19,5–23,5%, gas mudah terbakar di bawah 10% LEL, dan gas beracun di bawah ambang batas, dengan petugas siaga penyelamat di luar.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Ruang terbatas (tangki, manhole, ruang kabel) bisa kekurangan oksigen atau berisi gas tanpa terlihat. Uji gas sebelum dan selama pekerjaan, ventilasi, dan penyelamat siaga adalah syarat mutlak — banyak korban ruang terbatas adalah penolong yang masuk tanpa persiapan.",
   "hint": "Mengapa penolong yang langsung masuk untuk menyelamatkan sering ikut menjadi korban?"
  }
 ],
 "6A.01": [
  {
   "type": "tf",
   "q": "Tinjauan desain oleh konsultan independen memeriksa kepatuhan pada standar, kelengkapan perhitungan, dan kelayakan konstruksi sebelum gambar disetujui untuk dibangun.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Perancang bisa terjebak pada asumsinya sendiri. Peninjau independen menemukan kesalahan sizing, koordinasi yang terlewat, dan ketidaksesuaian PUIL sebelum menjadi mahal di lapangan. Komentar tinjauan dan tanggapannya didokumentasikan.",
   "hint": "Mengapa gambar yang dibuat konsultan A sebaiknya diperiksa konsultan B?"
  }
 ],
 "6A.03": [
  {
   "type": "tf",
   "q": "Analisis kegagalan peralatan listrik menelusuri urutan kejadian dari bukti fisik, rekaman relai, dan riwayat operasi untuk menemukan akar penyebab, bukan hanya komponen yang rusak.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Trafo yang meledak mungkin hanya korban dari proteksi yang gagal atau pembebanan berlebih bertahun-tahun. Tanpa akar penyebab, penggantian dengan unit baru akan mengulang kegagalan yang sama.",
   "hint": "Komponen yang rusak dan penyebab kerusakan — apakah selalu sama?"
  }
 ],
 "6A.05": [
  {
   "type": "tf",
   "q": "Alat bantu AI dapat memeriksa gambar dan perhitungan desain terhadap daftar persyaratan standar secara cepat, tetapi hasilnya tetap harus diverifikasi insinyur yang bertanggung jawab.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. AI mempercepat pemeriksaan rutin seperti kelengkapan label, konsistensi ukuran kabel, dan referensi pasal. Tanggung jawab profesional dan hukum tetap pada insinyur yang menandatangani, sehingga verifikasi manusia tidak bisa dilewati.",
   "hint": "Siapa yang bertanggung jawab jika desain yang 'lolos' AI ternyata salah?"
  }
 ],
 "6A.06": [
  {
   "type": "tf",
   "q": "Generator proposal berbasis AI mempercepat penyusunan dokumen dari templat dan data proyek, tetapi isi teknis, harga, dan komitmen tetap harus diperiksa manusia sebelum dikirim.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Proposal adalah dokumen yang mengikat. Otomasi mengurangi pekerjaan berulang, tetapi kesalahan angka atau janji yang tidak realistis dalam proposal yang dikirim bisa berakibat kerugian kontrak.",
   "hint": "Bagian mana dari proposal yang tidak boleh dipercayakan sepenuhnya kepada mesin?"
  }
 ],
 "6A.08": [
  {
   "type": "tf",
   "q": "Rencana bisnis konsultansi MEP menetapkan segmen klien, model penetapan harga (per jam, lump sum, persentase nilai proyek), dan proyeksi arus kas yang realistis.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Konsultansi sering kesulitan arus kas karena pembayaran termin menunggu kemajuan proyek. Rencana yang jelas tentang siapa klien, bagaimana menagih, dan berapa cadangan kas menentukan keberlangsungan firma.",
   "hint": "Mengapa firma konsultan dengan banyak proyek bisa kehabisan kas?"
  }
 ],
 "6A.09": [
  {
   "type": "tf",
   "q": "Bagi konsultan teknik, reputasi dan rujukan dari klien sebelumnya adalah alat pemasaran paling kuat, dilengkapi kehadiran digital yang menampilkan portofolio dan keahlian.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Klien memilih konsultan berdasarkan kepercayaan. Studi kasus proyek yang berhasil, artikel teknis, dan testimoni membangun kredibilitas lebih dari iklan. Jaringan profesional dan asosiasi juga menjadi sumber proyek.",
   "hint": "Dari mana kebanyakan proyek konsultan teknik yang mapan berasal?"
  }
 ],
 "6A.14": [
  {
   "type": "tf",
   "q": "Makalah teknis yang baik menyajikan masalah, metode, data, hasil, dan pembahasan secara jujur, termasuk keterbatasannya, agar dapat diverifikasi pembaca.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Nilai makalah ada pada kemampuan orang lain mengulang dan membangun di atasnya. Menyembunyikan keterbatasan atau data yang tidak mendukung merusak kredibilitas penulis saat ketahuan.",
   "hint": "Apa yang membuat pembaca percaya pada hasil sebuah makalah?"
  }
 ],
 "6B.05": [
  {
   "type": "tf",
   "q": "Dalam kontrak guaranteed savings, ESCO menjamin besar penghematan dan klien yang membiayai proyek; dalam kontrak shared savings, ESCO membiayai dan dibayar dari bagian penghematan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Guaranteed savings cocok untuk klien yang punya akses pembiayaan tetapi ingin kepastian hasil. Shared savings cocok untuk klien tanpa modal, dengan ESCO menanggung risiko lebih besar dan mengambil bagian lebih besar.",
   "hint": "Pada skema mana ESCO menanggung risiko pembiayaan sekaligus kinerja?"
  }
 ],
 "6B.06": [
  {
   "type": "tf",
   "q": "Dalam akuntansi karbon, Scope 1 adalah emisi langsung (bahan bakar sendiri), Scope 2 emisi dari listrik yang dibeli, dan Scope 3 emisi tidak langsung di rantai nilai.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pembagian menurut GHG Protocol ini mencegah penghitungan ganda dan memperjelas tanggung jawab. Bagi kebanyakan gedung, Scope 2 dari listrik PLN adalah yang terbesar dan paling mudah ditekan lewat efisiensi.",
   "hint": "Emisi dari genset milik sendiri dan dari listrik PLN masuk scope mana?"
  }
 ],
 "6B.08": [
  {
   "type": "tf",
   "q": "Layanan optimasi energi berbasis AI menawarkan penghematan berkelanjutan dengan menyetel operasi peralatan secara terus-menerus, dan nilainya dibuktikan lewat M&V, bukan klaim.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Algoritma mengatur setpoint chiller atau jadwal peralatan mengikuti cuaca dan hunian. Klien membayar untuk hasil yang terukur; penawaran yang tidak menyertakan metode verifikasi sulit dipercaya.",
   "hint": "Bagaimana klien tahu penghematan berasal dari AI, bukan dari cuaca yang lebih sejuk?"
  }
 ],
 "6B.09": [
  {
   "type": "tf",
   "q": "Rencana bisnis konsultansi energi menetapkan layanan inti, pasar sasaran, sumber daya yang dibutuhkan, dan titik impas, dengan asumsi yang dapat diuji.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Rencana yang terlalu optimistis tentang jumlah klien atau harga membuat firma kehabisan modal sebelum mapan. Asumsi yang jelas memungkinkan rencana dikoreksi cepat saat kenyataan berbeda.",
   "hint": "Apa yang harus diketahui sebelum menentukan berapa proyek per tahun yang dibutuhkan agar impas?"
  }
 ],
 "6B.13": [
  {
   "type": "tf",
   "q": "Kemitraan atau usaha patungan memungkinkan firma konsultan mengakses keahlian, sertifikasi, atau pasar yang tidak dimilikinya, dengan pembagian peran dan risiko yang dituangkan dalam perjanjian tertulis.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Tender besar sering mensyaratkan pengalaman atau sertifikasi yang belum dimiliki firma kecil. Bermitra membuka peluang itu, tetapi tanpa perjanjian yang jelas tentang tanggung jawab dan pembagian hasil, kemitraan berujung sengketa.",
   "hint": "Apa yang harus disepakati tertulis sebelum dua firma mengikuti tender bersama?"
  }
 ],
 "6B.14": [
  {
   "type": "tf",
   "q": "Asesor kompetensi menilai peserta berdasarkan bukti kinerja terhadap standar kompetensi, bukan kesan pribadi, dan harus sendiri bersertifikat asesor dari BNSP.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Asesmen kompetensi memakai bukti: observasi praktik, portofolio, dan uji tertulis, dibandingkan dengan unit kompetensi SKKNI. Pelatihan untuk pelatih (ToT) menyiapkan ahli teknis menjadi pengajar dan asesor yang efektif.",
   "hint": "Apa yang dinilai asesor: pengetahuan peserta atau bukti kemampuannya?"
  }
 ],
 "6C.01": [
  {
   "type": "tf",
   "q": "Master plan modernisasi jaringan menetapkan tahapan teknologi — SCADA, AMI, otomasi, analitik — selama 10–20 tahun dengan prioritas berdasarkan manfaat dan kesiapan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Memasang analitik sebelum data meter tersedia sia-sia; memasang otomasi tanpa komunikasi tidak berjalan. Peta jalan menyusun urutan yang logis dan anggaran per tahap.",
   "hint": "Mengapa AMI biasanya didahulukan sebelum analitik pelanggan?"
  }
 ],
 "6C.02": [
  {
   "type": "tf",
   "q": "Analisis biaya-manfaat investasi smart grid menghitung manfaat yang tersebar — pengurangan susut, SAIDI, biaya pembacaan meter, penundaan investasi — dibandingkan biaya sepanjang umur proyek.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Manfaat smart grid jarang berasal dari satu sumber. Analisis yang jujur menyertakan manfaat yang terukur maupun yang sulit diukur (kepuasan pelanggan), dengan asumsi yang dinyatakan terbuka.",
   "hint": "Sebutkan tiga manfaat AMI yang bisa diberi nilai rupiah."
  }
 ],
 "6C.03": [
  {
   "type": "tf",
   "q": "Penasihat regulasi membantu regulator atau utilitas merancang aturan yang memberi insentif tepat, misalnya skema tarif yang mendorong investasi terbarukan tanpa membebani pelanggan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Aturan yang keliru bisa menghambat investasi atau memindahkan beban ke pelanggan kecil. Penasihat menganalisis dampak alternatif kebijakan dengan data dan pengalaman negara lain.",
   "hint": "Apa akibatnya jika tarif ekspor PLTS atap ditetapkan terlalu tinggi atau terlalu rendah?"
  }
 ],
 "6C.04": [
  {
   "type": "tf",
   "q": "Kerangka KPI utilitas menyeimbangkan keandalan, efisiensi, keuangan, pelanggan, dan keselamatan, karena mengejar satu ukuran saja bisa merusak yang lain.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Memangkas biaya perawatan menaikkan laba jangka pendek tetapi menaikkan SAIDI kemudian. KPI yang berimbang dan dibandingkan dengan utilitas sejenis mencegah keputusan yang mengorbankan jangka panjang.",
   "hint": "Apa yang terjadi jika manajemen hanya diukur dari biaya operasi?"
  }
 ],
 "6C.07": [
  {
   "type": "tf",
   "q": "Menawarkan deteksi susut non-teknis berbasis AI sebagai produk konsultansi memerlukan bukti kinerja di lapangan (hit rate, rupiah terpulihkan), bukan hanya akurasi model di laboratorium.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Utilitas membeli hasil: berapa kasus terbukti per 100 kunjungan dan berapa pendapatan kembali. Proyek percontohan dengan pengukuran yang disepakati adalah cara membuktikannya sebelum kontrak besar.",
   "hint": "Angka apa yang paling meyakinkan manajer distribusi: F1-score atau rupiah yang kembali?"
  }
 ],
 "6C.08": [
  {
   "type": "tf",
   "q": "Platform analitik utilitas yang baik mengintegrasikan data dari banyak sistem (AMI, SCADA, GIS, pelanggan) menjadi satu model data yang bisa dipakai berbagai aplikasi analitik.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Tanpa integrasi, tiap analisis harus menggabungkan data dari awal. Model data bersama dengan kualitas terjaga membuat aplikasi baru — susut, keandalan, perencanaan — dibangun jauh lebih cepat.",
   "hint": "Mengapa menggabungkan data lebih sulit daripada membuat model analitiknya?"
  }
 ],
 "6C.09": [
  {
   "type": "tf",
   "q": "Perencanaan jaringan berbantuan AI dapat mengevaluasi ribuan alternatif penguatan jaringan terhadap prakiraan beban dan biaya, tetapi keputusan akhir mempertimbangkan faktor yang tidak ada di model.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Optimasi menemukan konfigurasi berbiaya terendah di dalam model. Ketersediaan lahan, izin, dan penerimaan masyarakat sering tidak termodelkan dan diputuskan perencana manusia.",
   "hint": "Apa yang tidak diketahui model optimasi tentang lokasi gardu baru?"
  }
 ],
 "6C.10": [
  {
   "type": "tf",
   "q": "Model bisnis konsultansi utilitas bisa berupa proyek studi, retainer penasihat berkelanjutan, atau berbasis hasil, masing-masing dengan risiko dan arus kas yang berbeda.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Proyek studi memberi pendapatan sekali; retainer memberi arus kas stabil; berbasis hasil berpotensi besar tetapi berisiko. Firma yang sehat memadukan ketiganya agar tidak bergantung pada satu tender.",
   "hint": "Model mana yang memberi pendapatan paling stabil bagi firma konsultan?"
  }
 ],
 "6C.11": [
  {
   "type": "tf",
   "q": "Pemasaran ke lembaga pemerintah (B2G) mengikuti proses pengadaan formal, sehingga kualifikasi administrasi, pengalaman terdokumentasi, dan penawaran yang menjawab kerangka acuan menentukan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Tender pemerintah menilai dokumen sebelum keahlian. Penawaran yang tidak lengkap gugur sebelum dibaca isinya. Memahami peraturan pengadaan dan menyiapkan dokumen kualifikasi jauh hari adalah bagian dari strategi.",
   "hint": "Apa yang terjadi pada penawaran terbaik secara teknis jika satu dokumen administrasi hilang?"
  }
 ],
 "6C.13": [
  {
   "type": "tf",
   "q": "Kemitraan dengan PLN, vendor teknologi, dan lembaga riset memberi konsultan akses ke data, teknologi, dan kredibilitas ilmiah yang memperkuat penawarannya.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Proyek percontohan bersama PLN membuktikan solusi di jaringan nyata, vendor menyediakan perangkat, dan kampus memberi validasi metode. Kemitraan yang jelas peran dan hak kekayaan intelektualnya menguntungkan semua pihak.",
   "hint": "Apa yang bisa diberikan universitas kepada firma konsultan yang tidak bisa dibeli?"
  }
 ],
 "6C.15": [
  {
   "type": "tf",
   "q": "Kerja sama internasional dan alih teknologi mempercepat adopsi praktik terbaik, tetapi solusi dari luar harus disesuaikan dengan regulasi, iklim, dan struktur jaringan Indonesia.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Skema demand response yang berhasil di Eropa mungkin tidak cocok dengan struktur tarif dan pola beban tropis. Alih teknologi yang efektif menyertakan pelatihan lokal dan penyesuaian, bukan sekadar membeli perangkat.",
   "hint": "Mengapa sistem yang berhasil di negara empat musim perlu diuji ulang di Indonesia?"
  }
 ],
 "6D.09": [
  {
   "type": "tf",
   "q": "Firma konsultan teknik memerlukan badan usaha yang sah, sertifikat badan usaha (SBU) sesuai klasifikasi jasa, dan tenaga ahli bersertifikat untuk mengikuti pengadaan jasa konstruksi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. UU Jasa Konstruksi mensyaratkan SBU dan SKK tenaga ahli untuk layanan perencanaan dan pengawasan. Tanpa itu, firma tidak lolos kualifikasi meski keahliannya tinggi. Perizinan disiapkan sebelum berburu proyek.",
   "hint": "Dokumen apa yang harus dimiliki firma sebelum boleh menawarkan jasa perencanaan?"
  }
 ],
 "6D.10": [
  {
   "type": "tf",
   "q": "Berkembang dari praktisi tunggal menjadi firma memerlukan sistem — templat, prosedur mutu, pendelegasian — agar mutu tidak bergantung pada satu orang.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Selama semua proyek melewati tangan pendiri, firma tidak bisa tumbuh. Standar kerja terdokumentasi, tinjauan berjenjang, dan pengembangan staf memungkinkan pekerjaan didelegasikan tanpa mutu turun.",
   "hint": "Apa yang membatasi pertumbuhan firma yang semua keputusannya harus lewat pendiri?"
  }
 ],
 "6D.12": [
  {
   "type": "tf",
   "q": "Program alih teknologi yang berhasil mencakup pelatihan tenaga lokal, dokumentasi yang lengkap, dan pendampingan sampai penerima mampu mengoperasikan dan mengembangkan sendiri.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Menyerahkan perangkat tanpa membangun kemampuan membuat penerima bergantung selamanya pada pemasok. Kerja sama bilateral yang baik mengukur keberhasilan dari kemandirian penerima, bukan dari jumlah perangkat yang dikirim.",
   "hint": "Bagaimana mengukur apakah alih teknologi berhasil lima tahun kemudian?"
  }
 ],
 "6E.04": [
  {
   "type": "tf",
   "q": "Riset kolaboratif antara utilitas dan kampus menggabungkan data dan masalah nyata dari utilitas dengan metode dan waktu riset dari akademisi, dengan kesepakatan awal tentang kerahasiaan data dan publikasi.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Utilitas punya data tetapi sedikit waktu riset; kampus sebaliknya. Tanpa perjanjian tentang siapa boleh mempublikasikan apa, kolaborasi tersendat oleh kekhawatiran kebocoran data.",
   "hint": "Apa yang harus disepakati sebelum data meter pelanggan dibagikan ke peneliti?"
  }
 ],
 "6E.05": [
  {
   "type": "tf",
   "q": "Data mesh menempatkan kepemilikan data pada tim domain (misalnya distribusi, pelanggan) yang menyajikannya sebagai produk data, berbeda dari gudang data terpusat yang dikelola satu tim IT.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Tim IT pusat sering menjadi hambatan karena tidak memahami semua domain. Dengan data mesh, tim yang paling paham datanya bertanggung jawab atas kualitas dan dokumentasinya, dengan standar bersama agar tetap terintegrasi.",
   "hint": "Siapa yang paling tahu apakah data gangguan penyulang itu benar: tim IT atau tim distribusi?"
  }
 ],
 "6E.07": [
  {
   "type": "tf",
   "q": "Budaya berbasis data tumbuh bila pimpinan meminta bukti data dalam keputusan, staf dilatih membaca data, dan data mudah diakses — bukan sekadar membeli perangkat lunak dasbor.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Dasbor yang tidak dipakai dalam rapat tidak mengubah apa pun. Transformasi terjadi ketika pertanyaan 'apa datanya?' menjadi kebiasaan dari atas ke bawah dan orang tidak takut menunjukkan angka yang buruk.",
   "hint": "Apa tanda organisasi yang benar-benar berbasis data dalam rapat mingguannya?"
  }
 ],
 "6E.13": [
  {
   "type": "tf",
   "q": "Harga SaaS untuk utilitas biasanya didasarkan pada skala (jumlah meter atau pelanggan) atau nilai yang dihasilkan, dan proses penjualannya panjang karena melibatkan pengadaan dan keamanan data.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Utilitas adalah pembeli yang berhati-hati: uji coba, audit keamanan, dan persetujuan berjenjang memakan waktu berbulan-bulan. Model harga yang mudah dipahami dan selaras dengan manfaat mempercepat keputusan.",
   "hint": "Mengapa siklus penjualan perangkat lunak ke utilitas jauh lebih lama daripada ke startup?"
  }
 ],
 "6G.04": [
  {
   "type": "tf",
   "q": "JETP adalah kemitraan pendanaan internasional yang diumumkan pada 2022 untuk mendukung transisi energi Indonesia, termasuk percepatan energi terbarukan dan pensiun dini PLTU.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Komitmen awalnya sekitar US$20 miliar dari negara mitra dan lembaga keuangan. Implementasinya memerlukan rencana investasi yang rinci, reformasi kebijakan, dan mekanisme transisi yang adil bagi pekerja dan daerah terdampak.",
   "hint": "Apa dua sasaran utama pendanaan JETP untuk sektor listrik?"
  }
 ],
 "6H.01": [
  {
   "type": "tf",
   "q": "Menanggapi permintaan proposal (RFP) konsultansi K3 dimulai dengan memahami masalah klien dan menyusun lingkup yang jelas, agar penawaran menjawab kebutuhan, bukan menjual paket standar.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Klien yang meminta 'pelatihan K3' mungkin sebenarnya bermasalah dengan kepatuhan audit. Pertanyaan klarifikasi dan lingkup yang tepat membuat proposal relevan dan menghindari sengketa lingkup di kemudian hari.",
   "hint": "Apa yang harus dilakukan sebelum menulis harga dalam proposal?"
  }
 ],
 "6H.03": [
  {
   "type": "tf",
   "q": "Peta jalan menuju SMK3 emas menetapkan tahapan: penilaian awal, penutupan kesenjangan per elemen, pembudayaan, audit internal, lalu audit eksternal.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pencapaian 85% tidak diraih dalam sebulan. Perusahaan biasanya butuh 1–2 tahun untuk membangun dokumen, praktik, dan bukti pelaksanaan yang konsisten di seluruh elemen.",
   "hint": "Mengapa audit eksternal sebaiknya didahului audit internal?"
  }
 ],
 "6H.06": [
  {
   "type": "tf",
   "q": "Laporan saksi ahli untuk pengadilan harus objektif, berdasarkan bukti dan standar yang dapat dirujuk, dan menyatakan batas keyakinan pendapatnya.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Saksi ahli melayani pengadilan, bukan pihak yang membayarnya. Pendapat yang melampaui bukti atau keahliannya akan runtuh saat pemeriksaan silang dan merusak reputasi ahli itu sendiri.",
   "hint": "Kepada siapa saksi ahli bertanggung jawab: pengadilan atau kliennya?"
  }
 ],
 "6H.11": [
  {
   "type": "tf",
   "q": "Mentoring Ahli K3 Listrik yang efektif memadukan pendampingan di lapangan, tinjauan laporan, dan umpan balik yang spesifik, bukan hanya ceramah di kelas.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Kompetensi pemeriksaan instalasi terbentuk lewat praktik yang dikoreksi. Mentor yang mendampingi inspeksi nyata dan mengulas laporan peserta mempercepat kematangan jauh lebih dari kuliah tambahan.",
   "hint": "Di mana seorang calon ahli belajar menemukan ketidaksesuaian: di kelas atau di panel sungguhan?"
  }
 ],
 "6H.12": [
  {
   "type": "tf",
   "q": "Sensor wearable dapat memantau paparan panas, detak jantung, dan lokasi pekerja secara real-time, sehingga kondisi berbahaya terdeteksi sebelum menjadi kecelakaan.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Pekerja di ruang panas atau ketinggian bisa mengalami kelelahan tanpa disadari. Peringatan otomatis dan pelacakan lokasi mempercepat respons darurat. Penerapannya harus memperhatikan privasi dan persetujuan pekerja.",
   "hint": "Apa yang harus disepakati dengan pekerja sebelum memasang pelacak lokasi?"
  }
 ],
 "6H.14": [
  {
   "type": "tf",
   "q": "Analitik keselamatan prediktif mencari indikator awal — near-miss, temuan inspeksi, jam lembur, cuaca — yang berkorelasi dengan kecelakaan, agar intervensi dilakukan sebelum kejadian.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Statistik kecelakaan (lagging) datang terlambat. Indikator awal (leading) seperti lonjakan near-miss di satu unit memberi peringatan dini untuk menambah pengawasan atau pelatihan di sana.",
   "hint": "Apa beda mengukur jumlah kecelakaan dengan mengukur jumlah near-miss?"
  }
 ],
 "6H.17": [
  {
   "type": "tf",
   "q": "Model harga konsultansi K3 bisa berupa retainer bulanan untuk pendampingan berkelanjutan, harga per proyek untuk lingkup terbatas, atau per sesi untuk pelatihan, disesuaikan dengan kebutuhan klien.",
   "opts": [
    "BENAR",
    "SALAH"
   ],
   "a": 0,
   "explain": "BENAR. Retainer memberi kepastian bagi kedua pihak untuk kebutuhan yang rutin; harga proyek cocok untuk audit atau penyusunan sistem; pelatihan dihargai per sesi atau per peserta. Kejelasan lingkup di tiap model mencegah pekerjaan tak berbayar.",
   "hint": "Model harga mana yang cocok untuk klien yang butuh konsultasi K3 setiap minggu?"
  }
 ],
 "3F.01": [
  {
   "type": "theory",
   "q": "Pada SKKNI Manajer Energi 2023 yang selaras ISO 50001:2018, \"konteks organisasi\" mencakup tiga hal berikut, KECUALI …",
   "opts": [
    "Isu internal dan eksternal yang memengaruhi kinerja energi",
    "Kebutuhan dan harapan pihak berkepentingan",
    "Ruang lingkup dan batasan SME",
    "Hasil audit internal tahun berjalan"
   ],
   "a": 3,
   "explain": "Konteks organisasi (klausul 4) terdiri dari pemahaman organisasi dan konteksnya, pihak berkepentingan, serta penetapan ruang lingkup SME. Hasil audit internal adalah bagian evaluasi kinerja (klausul 9), bukan konteks."
  },
  {
   "type": "theory",
   "q": "Contoh isu eksternal yang paling tepat dicatat dalam analisis konteks manajemen energi sebuah pabrik adalah …",
   "opts": [
    "Jadwal shift operator",
    "Kenaikan tarif listrik industri dan kewajiban PP 33/2023",
    "Usia mesin produksi",
    "Kebiasaan karyawan mematikan lampu"
   ],
   "a": 1,
   "explain": "Isu eksternal datang dari luar kendali organisasi: regulasi, tarif, iklim, pasokan energi, pasar. Shift, usia mesin, dan perilaku karyawan adalah isu internal."
  },
  {
   "type": "theory",
   "q": "Ruang lingkup dan batasan SME harus didokumentasikan. Batasan (boundary) berarti …",
   "opts": [
    "Daftar peralatan yang diaudit",
    "Batas fisik atau organisasi yang dicakup SME, misalnya satu pabrik atau satu gedung",
    "Rentang waktu baseline",
    "Jumlah personel tim energi"
   ],
   "a": 1,
   "explain": "Batasan adalah batas fisik, lokasi, atau organisasi yang masuk SME. Ruang lingkup adalah aktivitas yang dicakup. Keduanya harus dinyatakan agar jelas energi mana yang dikelola."
  }
 ],
 "3F.02": [
  {
   "type": "theory",
   "q": "Kebijakan energi yang memenuhi ISO 50001 minimal memuat komitmen berikut …",
   "opts": [
    "Target penghematan 10% per tahun",
    "Peningkatan kinerja energi berkelanjutan, ketersediaan informasi dan sumber daya, serta pemenuhan kewajiban kepatuhan",
    "Daftar vendor peralatan hemat energi",
    "Anggaran investasi energi lima tahun"
   ],
   "a": 1,
   "explain": "Kebijakan energi adalah pernyataan niat manajemen puncak: komitmen peningkatan berkelanjutan kinerja energi dan SME, ketersediaan informasi dan sumber daya, pemenuhan kewajiban, dukungan pembelian produk dan desain hemat energi. Angka target ada di tujuan dan target, bukan di kebijakan."
  },
  {
   "type": "theory",
   "q": "Siapa yang harus mengesahkan kebijakan energi dan memastikan tim manajemen energi dibentuk?",
   "opts": [
    "Manajer energi",
    "Konsultan eksternal",
    "Manajemen puncak",
    "Auditor internal"
   ],
   "a": 2,
   "explain": "Klausul 5 Kepemimpinan menempatkan tanggung jawab pada manajemen puncak: mengesahkan kebijakan, menetapkan tim energi, menyediakan sumber daya, dan menetapkan tujuan. Manajer energi memimpin tim, tetapi komitmen harus datang dari pimpinan tertinggi."
  },
  {
   "type": "theory",
   "q": "Bukti paling kuat untuk unit \"Mendemonstrasikan Fungsi Kepemimpinan dan Komitmen\" dalam portofolio Anda adalah …",
   "opts": [
    "Foto spanduk hemat energi",
    "SK pembentukan tim energi yang ditandatangani direksi dan notulen rapat tim",
    "Daftar lampu LED yang dibeli",
    "Tagihan listrik 12 bulan"
   ],
   "a": 1,
   "explain": "Asesor mencari bukti bahwa manajemen puncak terlibat dan peran ditetapkan: SK tim energi, kebijakan bertanda tangan, notulen. Spanduk dan tagihan mendukung unit lain (kesadaran, evaluasi kinerja)."
  }
 ],
 "3F.03": [
  {
   "type": "theory",
   "q": "Penggunaan Energi Signifikan (SEU) adalah …",
   "opts": [
    "Energi yang paling mahal tarifnya",
    "Penggunaan energi dengan konsumsi besar dan/atau peluang perbaikan kinerja yang besar",
    "Semua peralatan di atas 100 kW",
    "Energi yang dipakai di luar jam kerja"
   ],
   "a": 1,
   "explain": "ISO 50001 mendefinisikan SEU berdasarkan konsumsi substansial dan/atau potensi perbaikan yang besar. Kriteria dan ambang ditetapkan organisasi, misalnya 80% konsumsi (prinsip Pareto)."
  },
  {
   "type": "theory",
   "q": "Sebuah pabrik memakai listrik 12.000 MWh per tahun untuk memproduksi 40.000 ton produk. EnPI yang paling masuk akal adalah …",
   "opts": [
    "12.000 MWh",
    "300 kWh per ton produk",
    "40.000 ton",
    "3,33 ton per MWh"
   ],
   "a": 1,
   "explain": "EnPI = 12.000.000 kWh / 40.000 ton = 300 kWh/ton. Intensitas energi per unit produk memungkinkan perbandingan antar periode meski volume produksi berubah. Rasio ton per MWh adalah kebalikannya dan tidak lazim dipakai."
  },
  {
   "type": "theory",
   "q": "Baseline energi (EnB) harus dinormalisasi jika …",
   "opts": [
    "Data baseline lebih dari satu tahun",
    "Variabel relevan seperti produksi atau cuaca berubah signifikan antara periode baseline dan periode pelaporan",
    "Manajemen meminta angka yang lebih kecil",
    "Tarif listrik naik"
   ],
   "a": 1,
   "explain": "Normalisasi menyesuaikan EnB terhadap variabel relevan (produksi, hari derajat, okupansi) agar perbandingan apel dengan apel. ISO 50006 menjelaskan bahwa EnB direvisi bila terjadi perubahan besar pada proses, pola operasi, atau sistem energi."
  },
  {
   "type": "theory",
   "q": "Urutan yang benar dalam tinjauan energi (energy review) adalah …",
   "opts": [
    "Tetapkan target, lalu ukur, lalu analisis",
    "Analisis penggunaan dan konsumsi energi, identifikasi SEU dan variabel relevan, lalu identifikasi dan prioritaskan peluang",
    "Beli alat ukur, lalu pasang, lalu laporkan",
    "Audit internal, tinjauan manajemen, tindakan korektif"
   ],
   "a": 1,
   "explain": "Tinjauan energi dimulai dari analisis sumber dan konsumsi energi, menentukan SEU beserta variabel relevan dan kinerjanya saat ini, lalu mengidentifikasi dan memprioritaskan peluang. Keluarannya menjadi dasar EnPI, EnB, tujuan, dan target."
  },
  {
   "type": "theory",
   "q": "Rencana aksi energi yang lengkap minimal memuat …",
   "opts": [
    "Daftar keinginan tanpa jadwal",
    "Tindakan, penanggung jawab, sumber daya, jadwal, dan metode verifikasi hasil",
    "Hanya nilai investasi",
    "Nama vendor"
   ],
   "a": 1,
   "explain": "Klausul 6.2 ISO 50001: rencana aksi memuat apa yang dilakukan, sumber daya, siapa yang bertanggung jawab, kapan selesai, bagaimana hasil dievaluasi, dan metode verifikasi peningkatan kinerja energi."
  },
  {
   "type": "theory",
   "q": "PP 33/2023 tentang Konservasi Energi menurunkan ambang kewajiban manajemen energi bagi industri menjadi sekitar …",
   "opts": [
    "6.000 TOE per tahun",
    "4.000 TOE per tahun",
    "10.000 TOE per tahun",
    "500 kWh per tahun"
   ],
   "a": 1,
   "explain": "PP 33/2023 menggantikan PP 70/2009. Ambang untuk industri turun dari 6.000 TOE menjadi 4.000 TOE per tahun. Angka 6.000 TOE kini menjadi ambang penyedia energi, dan bangunan gedung dikenai ambang 500 TOE per tahun. Pengguna di atas ambang wajib menunjuk manajer energi, menyusun program, melakukan audit berkala, dan melapor. Rinciannya diatur Permen ESDM 8/2025 tentang Manajemen Energi: audit energi paling sedikit 1 kali dalam 3 tahun dan laporan tahunan paling lambat 30 Juni tahun berikutnya."
  }
 ],
 "3F.04": [
  {
   "type": "theory",
   "q": "Cara paling tepat memastikan kompetensi operator yang mengendalikan SEU adalah …",
   "opts": [
    "Mengandalkan pengalaman kerja saja",
    "Menetapkan kompetensi yang dibutuhkan, menilai kesenjangan, melatih, lalu menyimpan rekaman",
    "Memasang poster hemat energi",
    "Mengganti operator dengan kontraktor"
   ],
   "a": 1,
   "explain": "Klausul 7.2: organisasi menentukan kompetensi yang diperlukan, memastikan personel kompeten berdasarkan pendidikan, pelatihan, atau pengalaman, mengambil tindakan bila ada kesenjangan, dan menyimpan bukti."
  },
  {
   "type": "theory",
   "q": "Informasi terdokumentasi yang WAJIB ada menurut ISO 50001 antara lain …",
   "opts": [
    "Foto semua peralatan",
    "Ruang lingkup SME, kebijakan energi, tujuan dan target, EnPI, EnB, rencana pengumpulan data energi",
    "Daftar harga listrik pesaing",
    "Profil LinkedIn tim energi"
   ],
   "a": 1,
   "explain": "Standar menyebut dokumen wajib: lingkup dan batasan, kebijakan, tujuan dan target, rencana aksi, tinjauan energi, EnPI dan metode penentuannya, EnB, rencana pengumpulan data, hasil pemantauan, audit internal, tinjauan manajemen, ketidaksesuaian."
  }
 ],
 "3F.05": [
  {
   "type": "theory",
   "q": "Pengendalian operasional SEU berarti …",
   "opts": [
    "Mematikan semua SEU pada malam hari",
    "Menetapkan kriteria operasi dan pemeliharaan, mengomunikasikannya ke personel, dan mengoperasikan sesuai kriteria",
    "Membatasi akses ruang panel",
    "Mengganti SEU dengan yang baru setiap 5 tahun"
   ],
   "a": 1,
   "explain": "Klausul 8.1: untuk SEU, organisasi menetapkan kriteria operasi dan pemeliharaan (misalnya set point chiller, tekanan kompresor, jadwal), mengomunikasikan kriteria, dan menjalankan serta memelihara sesuai kriteria tersebut."
  },
  {
   "type": "theory",
   "q": "Dalam pengadaan peralatan yang berdampak pada energi, manajer energi harus …",
   "opts": [
    "Memilih yang termurah harga belinya",
    "Menilai kinerja energi sepanjang umur pakai (life cycle cost) dan menginformasikan kriteria itu ke pemasok",
    "Membeli merek yang sama dengan sebelumnya",
    "Menyerahkan sepenuhnya ke bagian pembelian"
   ],
   "a": 1,
   "explain": "Klausul 8.3: organisasi menetapkan kriteria evaluasi kinerja energi untuk pengadaan peralatan yang berdampak signifikan, memberi tahu pemasok bahwa kinerja energi menjadi kriteria, dan mempertimbangkan umur operasi yang direncanakan."
  }
 ],
 "3F.06": [
  {
   "type": "theory",
   "q": "Alat ukur yang menjadi dasar EnPI harus …",
   "opts": [
    "Berasal dari satu merek",
    "Dikalibrasi atau diverifikasi dan rekamannya disimpan",
    "Dibaca setiap jam oleh manajer energi",
    "Memiliki tampilan digital"
   ],
   "a": 1,
   "explain": "Klausul 9.1: pemantauan dan pengukuran harus memakai peralatan yang memberi data akurat dan dapat diulang, dengan rekaman kalibrasi. Tanpa ini EnPI tidak dapat dipercaya."
  },
  {
   "type": "theory",
   "q": "EnPI bulan ini 320 kWh/ton, EnB 300 kWh/ton setelah normalisasi. Kesimpulan yang benar …",
   "opts": [
    "Kinerja energi membaik 6,7%",
    "Kinerja energi memburuk sekitar 6,7% dan perlu investigasi",
    "Data pasti salah",
    "Tidak bisa disimpulkan tanpa data tarif"
   ],
   "a": 1,
   "explain": "(320−300)/300 = 6,7% lebih boros dari baseline. Penyimpangan signifikan (significant deviation) harus diinvestigasi dan ditanggapi, sesuai klausul 9.1. Tarif tidak diperlukan untuk menilai kinerja energi fisik."
  },
  {
   "type": "theory",
   "q": "Evaluasi kepatuhan dalam SME mencakup …",
   "opts": [
    "Hanya izin lingkungan",
    "Peraturan dan persyaratan lain terkait energi, misalnya PP 33/2023, kewajiban pelaporan, standar efisiensi peralatan",
    "Audit keuangan",
    "Sertifikasi ISO 9001"
   ],
   "a": 1,
   "explain": "Organisasi harus mengevaluasi pemenuhan kewajiban kepatuhan terkait efisiensi, penggunaan, dan konsumsi energi pada interval terencana, serta menyimpan hasilnya."
  },
  {
   "type": "theory",
   "q": "Metode statistik yang lazim untuk EnB dengan variabel produksi adalah …",
   "opts": [
    "Regresi linier konsumsi energi terhadap produksi",
    "Rata-rata sederhana 12 bulan",
    "Nilai tertinggi tahun lalu",
    "Nilai terendah tahun lalu"
   ],
   "a": 0,
   "explain": "Regresi (E = a + b·P) memisahkan beban tetap (a) dan beban variabel per unit produksi (b), sehingga EnB dapat dinormalisasi terhadap produksi. Kualitas model dinilai dari R² dan CV(RMSE)."
  }
 ],
 "3F.07": [
  {
   "type": "theory",
   "q": "Perbedaan audit internal SME dengan audit energi teknis adalah …",
   "opts": [
    "Tidak ada perbedaan",
    "Audit internal menilai kesesuaian dan efektivitas sistem terhadap standar dan persyaratan organisasi; audit energi menilai peluang penghematan teknis",
    "Audit internal dilakukan konsultan, audit energi dilakukan karyawan",
    "Audit internal hanya memeriksa dokumen keuangan"
   ],
   "a": 1,
   "explain": "Audit internal (klausul 9.2) memeriksa apakah SME sesuai persyaratan ISO 50001 dan organisasi, diterapkan efektif, serta meningkatkan kinerja energi. Audit energi (ISO 50002/SNI 6196) adalah kajian teknis penggunaan energi dan peluang penghematan."
  },
  {
   "type": "theory",
   "q": "Masukan tinjauan manajemen yang disyaratkan antara lain …",
   "opts": [
    "Status tindakan dari tinjauan sebelumnya, kinerja energi dan EnPI, hasil audit, ketidaksesuaian, peluang peningkatan",
    "Daftar gaji tim energi",
    "Hasil survei kepuasan pelanggan",
    "Rencana liburan direksi"
   ],
   "a": 0,
   "explain": "Klausul 9.3 merinci masukan: status tindakan sebelumnya, perubahan isu internal/eksternal, kebijakan, kinerja energi, hasil pemantauan, audit, kepatuhan, kecukupan sumber daya, dan peluang peningkatan. Keluarannya: keputusan tentang peluang peningkatan dan perubahan SME."
  }
 ],
 "3F.08": [
  {
   "type": "theory",
   "q": "Ditemukan set point chiller diubah operator menjadi 5 °C dari standar 7 °C sehingga konsumsi naik. Tindakan korektif yang benar adalah …",
   "opts": [
    "Mengembalikan set point saja",
    "Mengembalikan set point, mencari akar penyebab (mengapa bisa diubah), memperbaiki pengendalian, lalu memverifikasi efektivitasnya",
    "Memecat operator",
    "Mencatat sebagai peluang investasi"
   ],
   "a": 1,
   "explain": "Klausul 10.1: tanggapi ketidaksesuaian (koreksi), evaluasi perlunya tindakan menghilangkan penyebab, laksanakan, tinjau efektivitas, dan ubah SME bila perlu. Koreksi saja tanpa akar penyebab akan berulang."
  },
  {
   "type": "theory",
   "q": "Ketidaksesuaian (nonconformity) dalam SME adalah …",
   "opts": [
    "Setiap kenaikan tagihan listrik",
    "Tidak terpenuhinya suatu persyaratan, baik persyaratan standar, hukum, maupun yang ditetapkan organisasi sendiri",
    "Hanya temuan auditor eksternal",
    "Kerusakan peralatan"
   ],
   "a": 1,
   "explain": "Ketidaksesuaian adalah tidak terpenuhinya persyaratan. Kenaikan tagihan atau kerusakan alat bisa menjadi gejala, tetapi ketidaksesuaiannya adalah persyaratan mana yang tidak dipenuhi."
  }
 ],
 "3F.09": [
  {
   "type": "theory",
   "q": "Peningkatan berkelanjutan dalam ISO 50001 dibuktikan dengan …",
   "opts": [
    "Sertifikat yang diperpanjang",
    "Tren EnPI yang membaik dibandingkan EnB dari waktu ke waktu dan SME yang makin efektif",
    "Jumlah rapat yang bertambah",
    "Pergantian konsultan"
   ],
   "a": 1,
   "explain": "Klausul 10.2: organisasi harus terus meningkatkan kesesuaian, kecukupan, dan efektivitas SME, serta menunjukkan peningkatan kinerja energi yang berkelanjutan. Buktinya adalah tren EnPI."
  },
  {
   "type": "theory",
   "q": "Kapan EnB wajib direvisi?",
   "opts": [
    "Setiap bulan",
    "Bila EnPI tidak lagi mencerminkan kinerja energi, ada perubahan besar pada proses atau sistem energi, atau sesuai metode yang telah ditetapkan",
    "Hanya saat audit eksternal",
    "Tidak pernah, baseline harus tetap"
   ],
   "a": 1,
   "explain": "ISO 50001 6.5: EnB direvisi jika EnPI tidak lagi mencerminkan kinerja, terjadi perubahan besar pada faktor statis, atau sesuai metode yang ditetapkan sebelumnya. Revisi harus didokumentasikan."
  }
 ],
 "4F.01": [
  {
   "type": "theory",
   "q": "Tiga tingkatan audit energi yang lazim dibedakan berdasarkan kedalaman adalah …",
   "opts": [
    "Harian, bulanan, tahunan",
    "Audit awal (walk-through), audit rinci (detailed), dan audit tingkat investasi (investment grade)",
    "Internal, eksternal, pemerintah",
    "Listrik, termal, mekanikal"
   ],
   "a": 1,
   "explain": "Audit awal memakai data sekunder dan pengamatan singkat untuk peluang kasar; audit rinci menambah pengukuran dan analisis kelayakan; investment grade memakai pengukuran intensif dan analisis finansial yang cukup untuk keputusan investasi besar."
  },
  {
   "type": "theory",
   "q": "Hal pertama yang disepakati dalam perencanaan audit energi adalah …",
   "opts": [
    "Merek alat ukur",
    "Tujuan, ruang lingkup, dan batasan audit bersama klien",
    "Jumlah lampu yang diganti",
    "Tarif konsultan"
   ],
   "a": 1,
   "explain": "Tanpa tujuan dan lingkup yang jelas, tim tidak tahu sistem mana yang diukur dan sedalam apa. Lingkup menentukan tim, alat, durasi, dan biaya."
  }
 ],
 "4F.02": [
  {
   "type": "theory",
   "q": "Yang WAJIB disampaikan pada rapat pembukaan audit energi …",
   "opts": [
    "Hasil audit",
    "Tujuan, lingkup, metode, jadwal, kebutuhan pendamping dan akses, keselamatan, serta kerahasiaan data",
    "Daftar kesalahan operator",
    "Rekomendasi investasi"
   ],
   "a": 1,
   "explain": "Rapat pembukaan menyelaraskan harapan dan mendapatkan komitmen akses. Hasil dan rekomendasi baru disampaikan di rapat penutupan setelah analisis."
  }
 ],
 "4F.03": [
  {
   "type": "theory",
   "q": "Intensitas Konsumsi Energi (IKE) bangunan gedung dinyatakan dalam satuan …",
   "opts": [
    "kW per orang",
    "kWh per m² per tahun (atau per bulan)",
    "kVA per lantai",
    "Rupiah per bulan"
   ],
   "a": 1,
   "explain": "IKE adalah energi per luas lantai per satuan waktu, lazimnya kWh/m²/tahun untuk perbandingan dengan standar efisiensi gedung. Luas yang dipakai adalah luas lantai kotor atau luas ber-AC sesuai acuan yang dinyatakan."
  },
  {
   "type": "theory",
   "q": "Data historis konsumsi energi gedung sebaiknya dikumpulkan minimal …",
   "opts": [
    "1 bulan",
    "3 bulan",
    "12 bulan berturut-turut",
    "1 minggu"
   ],
   "a": 2,
   "explain": "Dua belas bulan menangkap siklus musiman (musim hujan/kemarau, libur, puncak okupansi). Dua puluh empat bulan lebih baik untuk melihat tren."
  }
 ],
 "4F.04": [
  {
   "type": "theory",
   "q": "Parameter kinerja chiller yang paling umum dipakai auditor adalah …",
   "opts": [
    "kW/TR (daya listrik per ton refrigerasi) atau COP",
    "Volt per ampere",
    "Liter per detik saja",
    "Suhu ruangan"
   ],
   "a": 0,
   "explain": "kW/TR menunjukkan daya listrik yang dibutuhkan untuk tiap ton pendinginan; makin kecil makin efisien. COP = kapasitas pendinginan / daya masukan. Keduanya butuh pengukuran aliran air, ΔT, dan daya listrik."
  },
  {
   "type": "theory",
   "q": "Pada boiler, metode perhitungan efisiensi yang membutuhkan analisis gas buang, suhu gas buang, dan suhu udara adalah …",
   "opts": [
    "Metode langsung (input-output)",
    "Metode tidak langsung (kerugian/heat loss)",
    "Metode tagihan",
    "Metode nameplate"
   ],
   "a": 1,
   "explain": "Metode tidak langsung menghitung efisiensi = 100% − jumlah kerugian (gas buang kering, uap air, CO, radiasi, blowdown). Metode langsung membandingkan energi uap keluar dengan energi bahan bakar masuk."
  }
 ],
 "4F.05": [
  {
   "type": "theory",
   "q": "Faktor daya 0,78 pada panel utama pabrik menunjukkan …",
   "opts": [
    "Beban resistif murni",
    "Daya reaktif induktif besar; perlu kapasitor bank dan ada risiko denda kVARh PLN",
    "Tegangan terlalu tinggi",
    "Frekuensi tidak stabil"
   ],
   "a": 1,
   "explain": "PF rendah berarti arus lebih besar untuk daya aktif yang sama, rugi jaringan naik, kapasitas trafo terpakai sia-sia, dan PLN mengenakan kelebihan kVARh bila PF di bawah 0,85. Kompensasi dengan kapasitor bank."
  },
  {
   "type": "theory",
   "q": "Dokumen kelistrikan yang paling penting dikumpulkan sebelum survei adalah …",
   "opts": [
    "Brosur lampu",
    "Single line diagram terbaru beserta data trafo dan panel",
    "Daftar nama operator",
    "Foto gedung"
   ],
   "a": 1,
   "explain": "SLD menunjukkan topologi, kapasitas trafo, pembagian beban, dan titik ukur yang mungkin. Tanpa SLD, perencanaan titik pengukuran tidak aman dan tidak efisien."
  }
 ],
 "4F.06": [
  {
   "type": "theory",
   "q": "OTTV (Overall Thermal Transfer Value) menilai …",
   "opts": [
    "Efisiensi lampu",
    "Perpindahan panas melalui selubung bangunan (dinding dan kaca) per m², acuan SNI 6389 maksimum 35 W/m²",
    "Kapasitas chiller",
    "Kualitas udara dalam ruang"
   ],
   "a": 1,
   "explain": "OTTV mengukur beban panas yang masuk lewat selubung; nilai besar berarti beban AC besar. SNI 6389:2011 menetapkan batas 35 W/m²."
  },
  {
   "type": "theory",
   "q": "Tingkat pencahayaan ruang kantor menurut SNI 6197 kira-kira …",
   "opts": [
    "50 lux",
    "350 lux",
    "1.000 lux",
    "5 lux"
   ],
   "a": 1,
   "explain": "Ruang kerja kantor direkomendasikan sekitar 350 lux dengan daya pencahayaan maksimum sekitar 12 W/m². Lux meter dipakai pada bidang kerja (±0,8 m dari lantai)."
  }
 ],
 "4F.07": [
  {
   "type": "theory",
   "q": "Untuk mengukur efisiensi kompresor udara, parameter yang perlu diukur adalah …",
   "opts": [
    "Hanya tekanan",
    "Daya listrik (kW) dan aliran udara bebas (FAD) pada tekanan kerja, sehingga diperoleh kW per m³/menit",
    "Warna oli",
    "Tinggi tangki"
   ],
   "a": 1,
   "explain": "Specific power = kW / (m³/menit) adalah indikator utama kompresor. Kebocoran diukur dengan uji beban/tanpa beban saat pabrik berhenti."
  }
 ],
 "4F.08": [
  {
   "type": "theory",
   "q": "Sebelum memasang power analyzer di panel 380 V bertegangan, auditor harus …",
   "opts": [
    "Langsung memasang karena alat aman",
    "Memastikan izin kerja, APD (sarung tangan isolasi, pelindung wajah), pendamping teknisi gedung, dan prosedur pemasangan clamp CT yang benar",
    "Mematikan seluruh pabrik",
    "Meminta satpam membantu"
   ],
   "a": 1,
   "explain": "Pemasangan pada panel berenergi berisiko arc flash dan sengatan. Prosedur keselamatan, APD, dan pendamping berwenang wajib; kerja aman adalah KUK yang selalu ditanyakan asesor."
  },
  {
   "type": "theory",
   "q": "Durasi logging profil beban listrik yang representatif untuk pabrik dengan pola mingguan adalah …",
   "opts": [
    "10 menit",
    "Minimal 7 hari penuh (satu siklus kerja mingguan) dengan interval 1–15 menit",
    "1 jam saat makan siang",
    "Cukup satu pembacaan"
   ],
   "a": 1,
   "explain": "Pola beban berubah per shift dan per hari kerja/libur. Logging seminggu menangkap seluruh siklus; interval pendek menangkap puncak."
  }
 ],
 "4F.09": [
  {
   "type": "theory",
   "q": "Saat survei gedung Anda menemukan kaca tanpa pelindung di sisi barat dan AC bekerja keras sore hari. Peluang yang paling tepat dicatat …",
   "opts": [
    "Ganti chiller",
    "Pengurangan beban selubung: kaca berlapis/film, shading, atau tirai luar, lalu nilai pengaruhnya ke beban AC",
    "Tambah lampu",
    "Matikan lift"
   ],
   "a": 1,
   "explain": "Prinsip audit: kurangi beban dulu, baru perbaiki sistem. Beban panas selubung barat adalah sumber masalah; mengganti chiller tanpa mengurangi beban adalah investasi yang salah urutan."
  },
  {
   "type": "theory",
   "q": "Perilaku pengguna gedung yang dicatat auditor sebagai peluang no-cost antara lain …",
   "opts": [
    "Penggantian trafo",
    "AC dan lampu menyala di ruang kosong, set point AC 18 °C, pintu ruang ber-AC terbuka",
    "Pemasangan panel surya",
    "Renovasi fasad"
   ],
   "a": 1,
   "explain": "Peluang perilaku dan operasional tidak butuh investasi: jadwal, set point, disiplin mematikan. Biasanya 5–15% penghematan dan menjadi rekomendasi pertama."
  }
 ],
 "4F.10": [
  {
   "type": "theory",
   "q": "Kamera termal pada survei termal dan mekanikal paling berguna untuk …",
   "opts": [
    "Mengukur konsumsi kWh",
    "Menemukan kehilangan panas pada isolasi pipa uap, steam trap bocor, dan titik panas pada peralatan",
    "Menghitung payback",
    "Mengukur lux"
   ],
   "a": 1,
   "explain": "Citra termal memvisualkan perbedaan suhu permukaan sehingga isolasi rusak, steam trap gagal, dan koneksi listrik panas cepat terdeteksi. Kuantifikasi kehilangan panas tetap perlu perhitungan."
  }
 ],
 "4F.11": [
  {
   "type": "theory",
   "q": "Ketidakseimbangan arus 25% antar fasa pada motor 3 fasa menyebabkan …",
   "opts": [
    "Tidak ada dampak",
    "Pemanasan lebih, penurunan efisiensi dan umur motor; penyebabnya tegangan tak seimbang atau beban satu fasa yang tidak merata",
    "Motor lebih cepat",
    "Faktor daya naik"
   ],
   "a": 1,
   "explain": "Ketidakseimbangan tegangan kecil menimbulkan ketidakseimbangan arus yang jauh lebih besar; NEMA merekomendasikan ketidakseimbangan tegangan di bawah 1%. Periksa distribusi beban satu fasa dan koneksi."
  }
 ],
 "4F.12": [
  {
   "type": "theory",
   "q": "Pengukuran suhu dan kelembapan ruang ber-AC untuk audit sebaiknya …",
   "opts": [
    "Sekali di dekat AC",
    "Pada beberapa titik di zona hunian, pada jam operasi puncak, dibandingkan dengan standar kenyamanan (sekitar 24–27 °C, RH 40–60%)",
    "Di luar gedung",
    "Di ruang panel"
   ],
   "a": 1,
   "explain": "Set point terlalu rendah adalah pemborosan umum. Pengukuran di zona hunian saat puncak menunjukkan kondisi nyata, dan kenaikan set point 1 °C menghemat sekitar 3–6% energi AC."
  },
  {
   "type": "theory",
   "q": "Alat ukur untuk audit energi harus memiliki …",
   "opts": [
    "Warna cerah",
    "Sertifikat kalibrasi yang masih berlaku dan dicatat dalam laporan",
    "Merek terkenal",
    "Baterai cadangan saja"
   ],
   "a": 1,
   "explain": "Hasil ukur tanpa kalibrasi tidak dapat dipertanggungjawabkan. Nomor seri dan tanggal kalibrasi dicantumkan di laporan sebagai bagian dari ketertelusuran."
  }
 ],
 "4F.13": [
  {
   "type": "theory",
   "q": "Gas buang boiler terukur O₂ 8% dan suhu 280 °C. Interpretasi auditor …",
   "opts": [
    "Boiler sangat efisien",
    "Udara berlebih terlalu tinggi dan suhu gas buang tinggi: rugi gas buang besar; atur rasio udara-bahan bakar dan bersihkan permukaan pindah panas",
    "Boiler kekurangan udara",
    "Tidak bisa disimpulkan"
   ],
   "a": 1,
   "explain": "O₂ ideal gas sekitar 2–3%, bahan bakar cair 3–4%. O₂ 8% berarti udara berlebih sekitar 60%, membawa panas keluar cerobong. Suhu gas buang tinggi juga menandakan fouling. Keduanya adalah peluang no/low cost."
  },
  {
   "type": "theory",
   "q": "Sebuah chiller terukur daya 180 kW saat memasok 150 TR. Nilai kW/TR-nya …",
   "opts": [
    "0,83 kW/TR",
    "1,2 kW/TR",
    "27.000 kW/TR",
    "0,6 kW/TR"
   ],
   "a": 1,
   "explain": "180 / 150 = 1,2 kW/TR, tergolong boros untuk chiller sentrifugal atau screw berpendingin air yang baik (sekitar 0,6–0,75 kW/TR). Periksa fouling kondensor, suhu air kondensor, dan beban parsial."
  }
 ],
 "4F.14": [
  {
   "type": "theory",
   "q": "THD arus 35% pada panel yang memasok VSD dan UPS menandakan …",
   "opts": [
    "Kualitas daya baik",
    "Harmonisa tinggi dari beban non-linier; risiko pemanasan trafo dan netral, perlu filter harmonisa atau reaktor",
    "Tegangan rendah",
    "Beban kapasitif"
   ],
   "a": 1,
   "explain": "Beban elektronik menarik arus non-sinus. IEEE 519 membatasi distorsi; THD arus tinggi menaikkan rugi dan dapat mengganggu kapasitor bank (resonansi). Solusi: reaktor, filter aktif/pasif."
  }
 ],
 "4F.15": [
  {
   "type": "theory",
   "q": "Investasi penggantian 500 lampu TL 36 W (ballast 46 W) menjadi LED 18 W, 10 jam/hari, 300 hari/tahun, tarif Rp 1.445/kWh. Penghematan tahunan sekitar …",
   "opts": [
    "Rp 6 juta",
    "Rp 60,7 juta",
    "Rp 600 juta",
    "Rp 1,2 juta"
   ],
   "a": 1,
   "explain": "Selisih daya (46−18) W × 500 = 14 kW. Energi = 14 kW × 3.000 jam = 42.000 kWh. Biaya = 42.000 × 1.445 = Rp 60,69 juta per tahun. Payback = investasi dibagi angka ini."
  },
  {
   "type": "theory",
   "q": "Simple payback period adalah …",
   "opts": [
    "Penghematan tahunan dibagi investasi",
    "Investasi dibagi penghematan tahunan bersih",
    "Investasi dikali bunga",
    "Umur peralatan"
   ],
   "a": 1,
   "explain": "Payback = investasi / penghematan per tahun, dalam tahun. Sederhana tetapi mengabaikan nilai waktu uang; untuk investasi besar lengkapi dengan NPV dan IRR."
  },
  {
   "type": "theory",
   "q": "Dalam neraca energi pabrik, pemakaian energi tidak terhitung (unaccounted) sebesar 25% menunjukkan …",
   "opts": [
    "Pabrik efisien",
    "Data atau pengukuran belum lengkap; neraca harus diperbaiki sebelum peluang dihitung",
    "Boiler rusak",
    "Tidak masalah"
   ],
   "a": 1,
   "explain": "Neraca yang baik menyisakan selisih kecil (biasanya di bawah 5–10%). Selisih besar berarti ada beban yang belum terukur atau asumsi jam operasi salah; rekomendasi yang dibangun di atasnya tidak dapat dipercaya."
  }
 ],
 "4F.16": [
  {
   "type": "theory",
   "q": "Pada rapat penutupan, pihak yang diaudit membantah data jam operasi yang Anda pakai. Tindakan yang benar …",
   "opts": [
    "Mempertahankan angka Anda",
    "Mencatat keberatan, memverifikasi ulang dengan data mereka, dan merevisi analisis bila terbukti; semua dicatat dalam notulen",
    "Membatalkan audit",
    "Mengabaikan karena laporan sudah selesai"
   ],
   "a": 1,
   "explain": "Rapat penutupan justru dimaksudkan untuk klarifikasi fakta sebelum laporan final. Data yang disepakati bersama membuat rekomendasi lebih mungkin diimplementasikan."
  }
 ],
 "4F.17": [
  {
   "type": "theory",
   "q": "Urutan rekomendasi dalam laporan audit energi yang paling berguna bagi klien adalah …",
   "opts": [
    "Berdasarkan abjad",
    "Dikelompokkan no cost, low cost, dan high cost, masing-masing dengan penghematan, biaya, payback, dan risiko",
    "Berdasarkan merek peralatan",
    "Berdasarkan nama auditor"
   ],
   "a": 1,
   "explain": "Pengelompokan menurut biaya memungkinkan klien langsung mengeksekusi yang tanpa biaya, sambil merencanakan anggaran untuk yang besar. Setiap rekomendasi harus terukur dan dapat diverifikasi."
  },
  {
   "type": "theory",
   "q": "Ringkasan eksekutif laporan audit energi sebaiknya memuat …",
   "opts": [
    "Semua data mentah",
    "Profil konsumsi dan IKE, total peluang penghematan (kWh, rupiah, CO₂), investasi, payback, dan rekomendasi prioritas, dalam 1–2 halaman",
    "Daftar alat ukur",
    "CV auditor"
   ],
   "a": 1,
   "explain": "Pengambil keputusan membaca ringkasan eksekutif, bukan lampiran. Isinya harus langsung menjawab: berapa boros, berapa bisa dihemat, berapa biayanya, mulai dari mana."
  }
 ],
 "4F.18": [
  {
   "type": "theory",
   "q": "Menurut panduan GIZ, audit energi paling tepat dipandang sebagai …",
   "opts": [
    "pemeriksaan kelengkapan izin usaha dan dokumen administrasi fasilitas",
    "diagnosis kondisi kinerja dan konsumsi energi fasilitas saat ini",
    "pengujian mutu produk untuk memastikan standar pelanggan terpenuhi",
    "inspeksi keselamatan kerja di area produksi yang berisiko tinggi"
   ],
   "a": 1,
   "explain": "Panduan menyebut audit energi sebagai diagnosis kondisi fasilitas terkait kinerja dan konsumsi energinya. Dari diagnosis itu ditetapkan langkah untuk menaikkan efisiensi atau beralih ke sumber energi yang lebih murah. Pemeriksaan izin usaha adalah urusan administrasi, uji mutu produk adalah urusan pengendalian mutu, dan inspeksi keselamatan adalah urusan K3; ketiganya bisa bersinggungan dengan audit tetapi bukan inti audit energi."
  },
  {
   "type": "theory",
   "q": "Tujuan menyeluruh audit energi menurut panduan ini adalah membantu fasilitas yang diaudit untuk …",
   "opts": [
    "mengganti semua peralatan lama dengan peralatan baru yang berefisiensi tinggi",
    "memenuhi kewajiban pelaporan tanpa perlu mengubah cara operasi apa pun",
    "mengurangi jumlah karyawan bagian utilitas agar biaya tetap turun",
    "menyusun rencana aksi untuk efisiensi lebih tinggi, biaya energi lebih rendah, atau keduanya"
   ],
   "a": 3,
   "explain": "Panduan menyatakan tujuan menyeluruh audit adalah mendukung fasilitas menyusun garis besar rencana aksi untuk efisiensi energi yang lebih tinggi atau biaya energi yang lebih rendah, dan kadang keduanya. Mengganti semua peralatan bukan tujuan karena banyak langkah hemat justru tanpa investasi. Sekadar memenuhi pelaporan tanpa perubahan tidak menghasilkan penghematan, dan pengurangan karyawan tidak berkaitan dengan efisiensi energi."
  },
  {
   "type": "theory",
   "q": "Pada audit tingkat 1 (audit pendahuluan), keluaran utama yang diharapkan adalah …",
   "opts": [
    "penilaian cepat konsumsi dan kinerja energi serta titik fokus untuk audit rinci",
    "daftar langkah hemat lengkap dengan analisis biaya dan urutan prioritas investasi",
    "hasil pengukuran rinci tiap pompa, fan, udara tekan, dan sistem uap di pabrik",
    "rancangan teknis lengkap untuk pemasangan peralatan pemulihan panas buang"
   ],
   "a": 0,
   "explain": "Audit tingkat 1 adalah penilaian cepat atas konsumsi dan kinerja energi yang memberi rencana aksi dan titik fokus bagi audit tingkat 2, sehingga dapat dipakai sebagai penunjuk arah. Daftar langkah hemat dengan analisis biaya dan prioritas investasi, serta penilaian rinci tiap sistem seperti pompa, fan, dan uap, adalah ciri audit tingkat 2. Rancangan teknis pemasangan alat bahkan berada di luar audit, yaitu tahap rekayasa proyek."
  },
  {
   "type": "theory",
   "q": "Kelemahan utama audit tingkat 2 (audit rinci) dibandingkan audit tingkat 1 menurut panduan adalah …",
   "opts": [
    "tingkat keyakinan hasilnya rendah",
    "gambaran kinerja yang dihasilkan terlalu umum",
    "biaya pelaksanaannya tinggi",
    "rekomendasi yang dihasilkan kurang spesifik"
   ],
   "a": 2,
   "explain": "Panduan menuliskan kekurangan audit tingkat 2 hanya satu, yaitu biayanya tinggi. Keyakinan rendah justru kekurangan audit tingkat 1. Gambaran yang terlalu umum juga sifat audit tingkat 1, karena tingkat 2 memberi gambaran kinerja yang lebih akurat. Rekomendasi yang kurang spesifik bertentangan dengan kelebihan tingkat 2, yang menghasilkan rekomendasi perbaikan lebih spesifik lengkap dengan analisis biaya."
  },
  {
   "type": "theory",
   "q": "Panduan GIZ menganggap pembacanya sudah memahami energi dan sistem energi. Karena itu isi panduan lebih menekankan …",
   "opts": [
    "teori dasar termodinamika dan kelistrikan yang dijelaskan dari awal",
    "pendekatan sistematis berupa metodologi audit, ceklis, kuesioner, dan alat analisis data",
    "daftar harga peralatan hemat energi yang tersedia di pasaran",
    "prosedur akreditasi bagi lembaga yang menyelenggarakan sertifikasi auditor"
   ],
   "a": 1,
   "explain": "Karena auditor diasumsikan sudah memiliki pengetahuan energi yang memadai, panduan dirancang untuk memberi pendekatan sistematis: metodologi dan pendekatan audit serta alat pendukung berupa ceklis, kuesioner, dan analisis data. Teori dasar dari awal tidak menjadi fokus. Daftar harga peralatan tidak dimuat karena cepat usang, dan prosedur akreditasi lembaga sertifikasi bukan topik panduan teknis audit."
  },
  {
   "type": "theory",
   "q": "Menurut contoh regulasi Vietnam yang dikutip panduan, perusahaan industri wajib melakukan audit energi bila konsumsi energi tahunannya …",
   "opts": [
    "mencapai 1.000 TOE atau lebih",
    "mencapai 500 TOE atau lebih",
    "mencapai 4.000 TOE atau lebih",
    "mencapai 2.000 TOE atau lebih"
   ],
   "a": 0,
   "explain": "UU 50/2010/QH12 di Vietnam mewajibkan audit bagi pengguna energi intensif dengan konsumsi mulai 1.000 TOE per tahun untuk industri dan 500 TOE per tahun untuk komersial. Angka 500 TOE adalah ambang komersial, bukan industri. Angka 4.000 TOE adalah ambang industri dan transportasi di Indonesia menurut PP 33/2023, sehingga tidak boleh dicampur dengan contoh Vietnam. Angka 2.000 TOE tidak disebut dalam panduan."
  }
 ],
 "4F.19": [
  {
   "type": "theory",
   "q": "Menurut panduan, hal yang harus didefinisikan dengan jelas sebelum rencana audit disusun adalah …",
   "opts": [
    "daftar langkah hemat yang akan direkomendasikan",
    "besar penghematan yang dijanjikan kepada klien",
    "tujuan audit",
    "merek alat ukur yang akan disewa"
   ],
   "a": 2,
   "explain": "Panduan menyatakan tujuan audit harus didefinisikan dengan jelas sebelum perencanaan audit, karena tujuan menentukan lingkup, kedalaman, dan sumber daya. Daftar langkah hemat dan besar penghematan baru diketahui setelah data dikumpulkan dan dianalisis, sehingga tidak bisa ditetapkan di awal. Merek alat bukan dasar perencanaan; yang penting adalah jenis parameter yang harus diukur."
  },
  {
   "type": "theory",
   "q": "Rencana audit (audit plan) pada dasarnya menguraikan …",
   "opts": [
    "strategi dan prosedur audit",
    "hasil pengukuran dan temuan audit",
    "anggaran investasi untuk langkah hemat",
    "struktur organisasi perusahaan yang diaudit"
   ],
   "a": 0,
   "explain": "Panduan mendefinisikan rencana audit sebagai uraian strategi dan prosedur audit, termasuk langkah persiapan, jadwal tiap langkah, dan tugas anggota tim. Hasil pengukuran dan temuan adalah isi laporan audit, bukan rencana. Anggaran investasi langkah hemat dihitung pada tahap analisis, dan struktur organisasi klien hanya informasi pendukung yang dikumpulkan lewat kuesioner."
  },
  {
   "type": "theory",
   "q": "Empat jenis sumber daya audit yang disebut panduan adalah …",
   "opts": [
    "listrik, bahan bakar, air, dan udara tekan",
    "auditor, operator, teknisi, dan manajer",
    "laporan, ceklis, kuesioner, dan foto",
    "sumber daya manusia, keuangan, waktu, dan alat ukur"
   ],
   "a": 3,
   "explain": "Panduan menyebut sumber daya audit terdiri atas sumber daya manusia, keuangan, waktu, dan alat ukur yang tersedia, ditambah prosedur dan perlengkapan keselamatan yang harus disiapkan. Listrik, bahan bakar, air, dan udara tekan adalah jenis energi atau utilitas yang diaudit. Daftar jabatan orang hanya satu bagian dari sumber daya manusia, sedangkan laporan, ceklis, dan kuesioner adalah dokumen kerja, bukan sumber daya."
  },
  {
   "type": "theory",
   "q": "Selain sebagai panduan kerja tim, panduan menyebut rencana audit juga berfungsi sebagai …",
   "opts": [
    "dokumen hukum yang menggantikan perjanjian kerja dengan klien",
    "alat komunikasi agar audit konsisten, lengkap, dan efektif memakai sumber daya",
    "laporan akhir yang diserahkan kepada instansi pemerintah",
    "pengganti ceklis pengumpulan data di lapangan"
   ],
   "a": 1,
   "explain": "Panduan menegaskan rencana audit adalah alat komunikasi yang vital untuk memastikan audit konsisten, lengkap, dan efektif dalam memakai sumber daya. Rencana tidak menggantikan perjanjian kerja yang mengatur hak dan kewajiban para pihak. Rencana juga bukan laporan akhir, dan tidak menggantikan ceklis, karena ceklis justru salah satu langkah yang dijadwalkan di dalam rencana."
  },
  {
   "type": "theory",
   "q": "Menurut panduan, sertifikat auditor energi menjadi bukti bahwa pemegangnya …",
   "opts": [
    "telah melakukan sedikitnya sepuluh audit energi secara mandiri",
    "memiliki gelar magister di bidang teknik energi",
    "telah mengikuti pelatihan auditor energi dan lulus ujiannya",
    "bekerja di perusahaan konsultan yang terakreditasi"
   ],
   "a": 2,
   "explain": "Panduan menulis bahwa sertifikat auditor energi adalah bukti auditor telah mengikuti pelatihan dan lulus ujian. Syarat sepuluh audit tidak disebut; yang disebut sebagai kriteria penyaringan adalah ikut sedikitnya dua audit. Gelar magister tidak disyaratkan, karena latar sarjana teknik sudah diutamakan. Tempat bekerja di konsultan terakreditasi juga bukan isi sertifikat."
  },
  {
   "type": "theory",
   "q": "Dua kelompok sumber daya yang menurut panduan harus disiapkan dengan baik untuk menjamin mutu audit adalah …",
   "opts": [
    "anggaran promosi dan anggaran perjalanan",
    "data produksi dan data penjualan",
    "perangkat lunak dan perangkat keras komputer",
    "sumber daya manusia dan sumber daya teknis"
   ],
   "a": 3,
   "explain": "Bagian 1.2 panduan menyatakan sumber daya yang diperlukan untuk audit adalah sumber daya manusia dan sumber daya teknis, dan keduanya harus disiapkan dengan baik untuk menjamin mutu audit. Anggaran promosi tidak relevan, sedangkan anggaran perjalanan hanya bagian dari biaya. Data produksi adalah bahan analisis, bukan sumber daya audit, dan komputer hanya alat bantu kantor."
  }
 ],
 "4F.20": [
  {
   "type": "theory",
   "q": "Panduan audit ini menyusun pendekatan audit energi dalam tiga tahap. Urutan tahap yang benar adalah …",
   "opts": [
    "Neraca energi, benchmarking, lalu pengurangan konsumsi",
    "Benchmarking, neraca energi, lalu pengurangan konsumsi",
    "Pengurangan konsumsi, benchmarking, lalu neraca energi",
    "Benchmarking, pengurangan konsumsi, lalu neraca energi"
   ],
   "a": 1,
   "explain": "Pendekatan panduan dimulai dengan benchmarking untuk mengetahui seberapa jauh kinerja pabrik dari pembanding, lalu neraca energi untuk menemukan di mana rugi terjadi, baru kemudian merumuskan pengurangan konsumsi dengan memperkecil rugi itu. Menaruh neraca di depan benchmarking membuat auditor tidak tahu besar target yang dikejar. Merancang pengurangan konsumsi sebelum neraca disusun berarti mengusulkan langkah tanpa mengetahui lokasi rugi."
  },
  {
   "type": "theory",
   "q": "Seorang manajer membandingkan konsumsi energi spesifik pabriknya bulan ini dengan bulan yang sama tahun lalu. Jenis benchmarking yang ia lakukan adalah …",
   "opts": [
    "Benchmarking eksternal terhadap pabrik sejenis",
    "Benchmarking terhadap praktik terbaik internasional",
    "Benchmarking internal terhadap kinerja sendiri",
    "Benchmarking antarperusahaan dalam satu kawasan"
   ],
   "a": 2,
   "explain": "Panduan menyebut pembanding ‘sesuatu yang sebanding’ bisa internal, seperti kinerja pada waktu yang sama tahun lalu, atau eksternal, seperti fasilitas sejenis di tempat lain. Membandingkan dengan periode yang sama tahun lalu di pabrik sendiri termasuk internal. Pembanding pabrik sejenis, praktik terbaik internasional, dan benchmark kawasan semuanya melibatkan pihak luar sehingga termasuk benchmarking eksternal."
  },
  {
   "type": "theory",
   "q": "Prinsip dasar neraca energi yang dipakai auditor untuk menemukan rugi dirumuskan sebagai …",
   "opts": [
    "Energi masuk sama dengan energi berguna ditambah rugi-rugi",
    "Energi berguna sama dengan energi masuk ditambah rugi-rugi",
    "Rugi-rugi sama dengan energi masuk dikalikan efisiensi",
    "Energi masuk sama dengan energi berguna dikurangi rugi-rugi"
   ],
   "a": 0,
   "explain": "Neraca energi berangkat dari kekekalan energi: semua energi yang masuk ke sistem keluar sebagai energi berguna atau sebagai rugi. Dengan mengukur masukan dan keluaran berguna, rugi dapat dihitung dan dipilah per lokasi. Rumusan energi berguna = masuk + rugi atau masuk = berguna − rugi membalik tanda sehingga rugi menjadi negatif. Rugi = masuk × efisiensi justru menghasilkan energi berguna, bukan rugi."
  },
  {
   "type": "theory",
   "q": "Menurut panduan ini, efisiensi energi paling tepat diartikan sebagai …",
   "opts": [
    "Mengurangi produksi agar tagihan energi turun",
    "Mengganti semua peralatan lama dengan peralatan baru",
    "Menurunkan suhu proses walaupun mutu produk ikut turun",
    "Melakukan pekerjaan yang sama dengan energi lebih sedikit tanpa menurunkan kenyamanan atau mutu"
   ],
   "a": 3,
   "explain": "Panduan mendefinisikan efisiensi energi sebagai mengurangi energi yang diperlukan untuk menghasilkan produk dan jasa, yaitu pekerjaan yang sama dengan energi lebih sedikit tanpa mengorbankan kenyamanan atau mutu. Mengurangi produksi menurunkan tagihan tetapi bukan efisiensi karena keluaran ikut turun. Menurunkan suhu sampai mutu turun melanggar syarat mutu. Mengganti semua peralatan adalah salah satu cara, bukan definisi, dan belum tentu layak."
  },
  {
   "type": "theory",
   "q": "Prosedur audit energi dalam panduan ini terdiri atas tiga langkah. Apa saja ketiga langkah itu?",
   "opts": [
    "Pengukuran, pemasangan alat hemat, dan verifikasi penghematan",
    "Benchmarking, kalibrasi alat, dan pelaporan tahunan",
    "Persiapan, pengumpulan data, serta interpretasi data, temuan, dan penulisan laporan",
    "Kunjungan pendahuluan, rapat penutupan, dan sertifikasi"
   ],
   "a": 2,
   "explain": "Panduan menyebut prosedur audit biasanya terdiri atas persiapan, pengumpulan data, serta interpretasi data dan temuan yang dituangkan dalam laporan. Pemasangan alat hemat dan verifikasi adalah tahap implementasi setelah audit. Benchmarking adalah bagian dari analisis, bukan langkah prosedur tersendiri, dan kalibrasi termasuk persiapan. Kunjungan pendahuluan juga bagian dari persiapan, sedangkan sertifikasi tidak termasuk prosedur audit."
  },
  {
   "type": "theory",
   "q": "Indikator kinerja energi (EnPI) yang paling praktis dan paling sering dipakai menurut panduan ini adalah …",
   "opts": [
    "Total biaya energi tahunan dalam rupiah",
    "Intensitas energi atau konsumsi energi spesifik per satuan produk",
    "Daya terpasang seluruh peralatan dalam kW",
    "Jumlah langkah hemat yang sudah dilaksanakan"
   ],
   "a": 1,
   "explain": "EnPI paling praktis adalah intensitas energi atau konsumsi energi spesifik, yaitu energi (MJ, kWh, atau TOE) dibagi volume produksi, umumnya dalam ton. Indikator ini dapat dibandingkan antarperiode dan antarpabrik walau volume produksi berbeda. Total biaya bergantung pada tarif dan volume, daya terpasang tidak mencerminkan pemakaian sebenarnya, dan jumlah langkah hemat bukan ukuran kinerja energi."
  }
 ],
 "4F.21": [
  {
   "type": "theory",
   "q": "Menurut panduan, apa dua isi pokok yang harus ada dalam laporan audit standar?",
   "opts": [
    "profil perusahaan dan daftar pemasok energi",
    "hasil pengukuran listrik dan hasil pengukuran termal",
    "rencana audit dan jadwal kerja tim",
    "status organisasi beserta aliran dan konsumsi energinya, serta solusi penghematan energi"
   ],
   "a": 3,
   "explain": "Panduan menyebut dua isi pokok laporan: status organisasi (informasi umum, proses produksi, aliran energi, konsumsi, EPI tahunan, rugi energi) dan solusi penghematan energi (langkah per golongan, evaluasi efektivitas, analisis ekonomi). Daftar pemasok energi bukan isi pokok. Pemisahan hasil ukur listrik dan termal hanya cara menyusun data, dan rencana audit adalah dokumen sebelum audit, bukan isi laporan."
  },
  {
   "type": "theory",
   "q": "Apa yang dimuat bagian ringkasan laporan audit menurut templat panduan?",
   "opts": [
    "riwayat perusahaan dan struktur organisasi",
    "ringkasan konsumsi energi, langkah hemat berprioritas, dan usulan langkah terpilih untuk diinvestasikan",
    "daftar alat ukur beserta kode dan asalnya",
    "data mentah hasil pengukuran per jam"
   ],
   "a": 1,
   "explain": "Templat menyebut ringkasan berisi ringkasan konsumsi energi perusahaan, ringkasan langkah hemat dengan prioritasnya, dan usulan langkah terpilih untuk dilaksanakan dan diinvestasikan. Riwayat dan struktur organisasi ada di bagian informasi umum. Daftar alat ukur ada di pendahuluan. Data mentah per jam masuk lampiran sebagai profil beban, bukan ringkasan."
  },
  {
   "type": "theory",
   "q": "Kolom apa saja yang dimuat tabel ringkasan potensi penghematan dalam laporan audit standar?",
   "opts": [
    "penghematan listrik dan bahan bakar, investasi, penghematan biaya, dan masa pengembalian",
    "nama operator, giliran kerja, dan jam lembur",
    "tarif listrik per blok waktu dan konsumsi bulanan",
    "nilai kalor bahan bakar dan faktor emisi CO₂"
   ],
   "a": 0,
   "explain": "Tabel ringkasan memuat untuk setiap langkah: penghematan listrik (kWh/tahun), penghematan bahan bakar (ton/tahun), perkiraan investasi, penghematan biaya per tahun, dan masa pengembalian dalam tahun, ditutup baris total. Data operator dan lembur tidak termasuk laporan energi. Tarif per blok waktu dan konsumsi bulanan ada di bagian energi, sedangkan nilai kalor dan faktor emisi ada di bagian kendala dan lampiran."
  },
  {
   "type": "theory",
   "q": "Dalam laporan audit, langkah hemat dikelompokkan menjadi tiga golongan, yaitu …",
   "opts": [
    "langkah listrik, langkah termal, dan langkah air",
    "langkah jangka pendek, menengah, dan panjang",
    "langkah tanpa investasi, investasi rendah, dan investasi tinggi",
    "langkah wajib, dianjurkan, dan pilihan"
   ],
   "a": 2,
   "explain": "Panduan mengelompokkan langkah hemat menurut besar investasinya: tanpa investasi (misalnya memperbaiki cara operasi), investasi rendah (misalnya pengatur waktu, lampu hemat energi), dan investasi tinggi (misalnya inverter motor, penggantian chiller). Pembagian listrik-termal-air adalah pembagian sistem. Jangka waktu dipakai pada rencana aksi, bukan golongan langkah. Kategori wajib-dianjurkan-pilihan tidak disebut panduan."
  },
  {
   "type": "theory",
   "q": "Bagian kesimpulan dan rencana ke depan dalam laporan memuat usulan rencana aksi untuk jangka …",
   "opts": [
    "3 bulan dan 6 bulan",
    "1 bulan dan 1 tahun",
    "2 tahun dan 10 tahun",
    "1 tahun dan 5 tahun"
   ],
   "a": 3,
   "explain": "Templat panduan meminta usulan rencana aksi bagi perusahaan dalam dua jangka, yaitu rencana 1 tahun dan rencana 5 tahun. Rencana 1 tahun cocok untuk langkah yang segera dapat dijalankan, sedangkan rencana 5 tahun untuk langkah berinvestasi tinggi. Jangka 3 dan 6 bulan, 1 bulan dan 1 tahun, atau 2 dan 10 tahun tidak disebut dalam templat."
  },
  {
   "type": "theory",
   "q": "Bagian deskripsi proses operasi dalam laporan audit dapat disajikan dalam bentuk …",
   "opts": [
    "diagram alir atau kotak hitam berisi aliran masuk-keluar energi, bahan, dan air",
    "daftar nama karyawan per bagian produksi",
    "kumpulan foto peralatan tanpa keterangan",
    "salinan tagihan listrik bulanan"
   ],
   "a": 0,
   "explain": "Templat menyebut deskripsi proses berupa diagram alir atau deskripsi kotak hitam proses produksi, lengkap dengan aliran masuk dan keluar energi, bahan, dan air, serta pengguna energi tidak efisien dan potensi penghematannya. Daftar karyawan tidak menggambarkan aliran energi. Foto tanpa keterangan tidak bisa dianalisis, dan tagihan listrik termasuk data energi atau lampiran."
  }
 ],
 "4F.22": [
  {
   "type": "theory",
   "q": "Mengapa alat ukur listrik jenis jepit (clamp) sangat disukai dalam audit energi di pabrik yang sedang berproduksi?",
   "opts": [
    "Alat dapat dipasang pada kabel bertegangan tanpa memutus rangkaian atau menghentikan mesin",
    "Alat ini selalu lebih teliti daripada semua meter tetap yang terpasang di panel",
    "Alat ini tidak memerlukan alat pelindung diri karena tidak menyentuh konduktor",
    "Alat ini sekaligus menyimpan data tagihan dari perusahaan listrik"
   ],
   "a": 0,
   "explain": "Panduan menekankan bahwa alat ukur portabel dipasang pada jalur ketika mesin bekerja, tanpa harus menghentikan motor. Tang melingkari kabel sehingga rangkaian tidak perlu diputus dan produksi tidak terganggu. Anggapan bahwa tang selalu lebih teliti daripada meter tetap tidak benar; meter tetap kelas tertentu bisa lebih teliti. Bekerja di dekat panel bertegangan tetap memerlukan APD dan prosedur K3 listrik, dan tang tidak terhubung dengan data tagihan."
  },
  {
   "type": "theory",
   "q": "Apa kelebihan utama power analyzer dibandingkan tang ampere biasa dalam audit sistem listrik?",
   "opts": [
    "Hanya mampu mengukur arus dengan rentang yang lebih lebar",
    "Mengukur dan merekam tegangan, arus, kW, kVAR, kVA, frekuensi, dan kWh pada sistem satu atau tiga fasa",
    "Mengukur suhu sambungan kabel tanpa kontak",
    "Menggantikan kebutuhan akan diagram satu garis instalasi"
   ],
   "a": 1,
   "explain": "Power analyzer menurut panduan menganalisis sistem satu dan tiga fasa untuk Volt, Ampere, Watt, VAR, VA, Hz, dan kWh, dengan tang otomatis 20 A, 200 A, dan 1.000 A, serta dapat merekam data selama periode tertentu. Tang ampere biasa hanya membaca arus sesaat sehingga tidak memberi faktor daya maupun energi. Suhu sambungan diperiksa dengan termometer inframerah atau kamera termal. Diagram satu garis tetap diperlukan untuk merencanakan titik ukur."
  },
  {
   "type": "theory",
   "q": "Bagaimana prinsip kerja lux meter yang dipakai untuk mengukur tingkat pencahayaan di area kerja?",
   "opts": [
    "Mengukur arus lampu lalu mengalikannya dengan efikasi lampu",
    "Menghitung jumlah lampu per meter persegi ruangan",
    "Sel fotovoltaik yang peka cahaya mengubah cahaya menjadi sinyal listrik yang ditampilkan dalam lux",
    "Mengukur suhu permukaan lampu lalu mengonversinya menjadi lumen"
   ],
   "a": 2,
   "explain": "Panduan menjelaskan lux meter terdiri atas sel fotovoltaik yang peka cahaya; cahaya yang jatuh diubah menjadi pulsa listrik lalu ditampilkan sebagai lux, yaitu lumen per meter persegi di bidang ukur. Mengalikan arus dengan efikasi hanya memberi perkiraan lumen keluaran lampu, bukan cahaya yang tiba di bidang kerja. Jumlah lampu per luas dan suhu permukaan lampu tidak mengukur iluminansi."
  },
  {
   "type": "theory",
   "q": "Untuk apa penganalisis gas buang yang mengukur O₂, CO, NOx, dan SOx dipakai pada audit boiler?",
   "opts": [
    "Mengukur tekanan uap di header distribusi",
    "Menghitung udara berlebih dan rugi akibat pembakaran tidak sempurna",
    "Menentukan kadar padatan terlarut air umpan boiler",
    "Mengukur laju aliran bahan bakar cair ke pembakar"
   ],
   "a": 1,
   "explain": "Panduan menyebut penganalisis gas buang penting untuk sistem boiler, yaitu untuk menghitung jumlah udara berlebih dalam gas buang dan kerugian akibat pembakaran yang tidak tuntas. Kadar O₂ menunjukkan kelebihan udara, sedangkan CO menunjukkan bahan bakar yang tidak terbakar sempurna. Tekanan uap diukur dengan manometer, kualitas air umpan dengan alat uji air, dan laju bahan bakar dengan flowmeter, bukan dengan alat ini."
  },
  {
   "type": "theory",
   "q": "Mengapa stroboskop sering dipilih untuk mengukur putaran poros dibandingkan tachometer kontak?",
   "opts": [
    "Stroboskop mengukur tanpa kontak sehingga lebih aman pada poros yang sulit dijangkau atau berpelindung",
    "Stroboskop sekaligus mengukur daya listrik yang diserap motor",
    "Stroboskop tidak terpengaruh oleh frekuensi suplai listrik",
    "Stroboskop hanya dapat dipakai ketika motor dalam keadaan berhenti"
   ],
   "a": 0,
   "explain": "Panduan membedakan tachometer kontak yang hanya dipakai di bagian yang mudah dijangkau, dan stroboskop yang bekerja tanpa kontak langsung, lebih canggih, dan lebih aman. Lampu kedip disetel sampai poros tampak diam sehingga putaran terbaca tanpa menyentuh bagian berputar. Stroboskop tidak mengukur daya. Putaran memang diukur karena berubah menurut frekuensi suplai, beban, dan slip, dan pengukuran dilakukan saat motor berputar."
  },
  {
   "type": "theory",
   "q": "Apa keuntungan flowmeter ultrasonik jenis jepit dalam mengukur laju aliran air di pabrik?",
   "opts": [
    "Mengukur aliran dengan memasukkan baling-baling ke dalam pipa",
    "Hanya dapat mengukur aliran udara, bukan cairan",
    "Memerlukan pemotongan pipa untuk memasang sensornya",
    "Pemancar dan penerima ditempel di luar pipa sehingga aliran terbaca tanpa membuka pipa"
   ],
   "a": 3,
   "explain": "Flowmeter ultrasonik memakai efek Doppler atau prinsip gelombang ultrasonik; pemancar dan penerima dipasang berseberangan di luar pipa, dan alat langsung menampilkan laju aliran air atau fluida di dalamnya. Tidak ada pemotongan pipa dan tidak ada bagian yang masuk ke aliran, berbeda dengan meter baling-baling. Alat ini justru dirancang untuk cairan di dalam pipa, sehingga anggapan bahwa ia hanya untuk udara keliru."
  }
 ],
 "4F.23": [
  {
   "type": "theory",
   "q": "Informasi umum organisasi yang dikumpulkan di awal audit menurut panduan ini mencakup antara lain …",
   "opts": [
    "Harga saham dan laporan keuangan tiga tahun",
    "Kapasitas produksi desain dan aktual serta jumlah karyawan menurut kelompok",
    "Daftar pemasok bahan kemasan dan harga belinya",
    "Rencana pemasaran dan target penjualan tahun depan"
   ],
   "a": 1,
   "explain": "Panduan mendaftar nama dan alamat, narahubung, kegiatan utama, tahun mulai beroperasi, kapasitas produksi desain dan aktual, jumlah karyawan (manajer, teknis, produksi), serta bagan organisasi dan tata letak. Kapasitas desain dan aktual penting karena memengaruhi konsumsi energi spesifik. Harga saham, daftar pemasok kemasan, dan rencana pemasaran tidak dipakai dalam analisis energi."
  },
  {
   "type": "theory",
   "q": "Panduan meminta data listrik dan air bulanan selama setahun dan tiga tahun terakhir. Manfaat utama data tersebut adalah …",
   "opts": [
    "Menentukan ukuran kabel yang perlu diganti",
    "Menghitung efisiensi tiap motor secara langsung",
    "Mengetahui status dan tren konsumsi sehingga konsumsi ke depan dapat diperkirakan, serta jenis dan biaya energinya",
    "Menggantikan kebutuhan pengukuran di lapangan"
   ],
   "a": 2,
   "explain": "Dengan data bulanan tiga tahun dan data produksi, auditor dapat melihat status konsumsi energi tahun-tahun lalu, memperkirakan konsumsi ke depan, serta mengetahui jenis dan biaya energi, termasuk potensi hemat biaya dan emisi bila beralih ke energi lain. Ukuran kabel dan efisiensi motor memerlukan pengukuran pada peralatan. Data tagihan tidak menggantikan pengukuran lapangan, hanya melengkapinya."
  },
  {
   "type": "theory",
   "q": "Mengapa panduan menganjurkan auditor meminta hasil uji nilai kalor untuk batu bara dan biomassa yang dipakai pabrik?",
   "opts": [
    "Karena nilai kalor keduanya sangat bervariasi menurut jenis, kadar air, dan kadar abu",
    "Karena batu bara dan biomassa tidak boleh dikonversi ke TOE",
    "Karena nilai kalor keduanya selalu sama dengan minyak bakar",
    "Karena tagihan batu bara selalu dinyatakan dalam MJ"
   ],
   "a": 0,
   "explain": "Nilai kalor batu bara dan biomassa dapat berbeda jauh menurut jenis bahan bakar, persentase air, dan abu, sehingga konsumsi energi aktual atau konversinya ke TOE bisa meleset bila memakai angka umum. Karena itu auditor meminta hasil uji sampel dari pabrik atau pemasok, atau mengirim sampel ke laboratorium. Keduanya justru perlu dikonversi ke TOE, nilai kalornya tidak sama dengan minyak bakar, dan tagihan umumnya dalam ton."
  },
  {
   "type": "theory",
   "q": "Dalam penilaian manajemen energi berbasis PDCA, dua kriteria yang termasuk tahap Do adalah …",
   "opts": [
    "Kebijakan energi dan organisasi",
    "Pemeriksaan dan evaluasi serta investasi",
    "Organisasi dan investasi",
    "Pelatihan serta pertukaran informasi"
   ],
   "a": 3,
   "explain": "Panduan memetakan enam kriteria ke PDCA: kebijakan energi dan organisasi pada Plan, pelatihan dan pertukaran informasi pada Do, pemeriksaan dan evaluasi pada Check, serta investasi pada Act. Kebijakan dan organisasi adalah perencanaan. Pemeriksaan termasuk Check dan investasi termasuk Act, sehingga pasangan lain tidak tepat."
  },
  {
   "type": "theory",
   "q": "Skala skor tiap kriteria pada matriks penilaian manajemen energi dalam panduan ini adalah …",
   "opts": [
    "1 sampai 10, dengan 10 tingkat terendah",
    "0 sampai 4, dengan 0 tingkat terendah dan 4 tertinggi",
    "0 sampai 100 persen",
    "1 sampai 5, dengan 5 tingkat terendah"
   ],
   "a": 1,
   "explain": "Panduan menetapkan setiap kriteria diberi skor dari 0 sampai 4, dengan 0 menunjukkan tingkat manajemen terendah dan 4 tertinggi. Skala 1–10, 0–100%, dan 1–5 tidak dipakai dalam matriks ini. Membalik arah skala juga keliru, karena skor makin tinggi berarti pengelolaan makin baik."
  },
  {
   "type": "theory",
   "q": "Tujuan alat penilaian manajemen energi dalam panduan ini adalah …",
   "opts": [
    "Menggantikan audit peralatan dengan wawancara",
    "Menentukan besar denda bagi perusahaan yang boros",
    "Menghitung efisiensi boiler dan chiller",
    "Mengenali status manajemen energi perusahaan dan mengusulkan perbaikan efisiensi melalui perbaikan pengelolaan"
   ],
   "a": 3,
   "explain": "Panduan menyebut alat ini membantu auditor mengenali status manajemen energi dan mengusulkan peningkatan efisiensi melalui perbaikan manajemen. Penilaian ini melengkapi, bukan menggantikan, audit peralatan. Auditor tidak menetapkan denda, dan efisiensi boiler atau chiller dihitung dengan pengukuran teknis pada bab sistem."
  }
 ],
 "4F.24": [
  {
   "type": "theory",
   "q": "Jenis trafo yang paling umum dijumpai di sisi pelanggan industri, yang menurunkan tegangan menengah menjadi tegangan rendah, adalah …",
   "opts": [
    "Trafo step-down",
    "Trafo step-up",
    "Trafo ukur",
    "Trafo daya di gardu induk pembangkit"
   ],
   "a": 0,
   "explain": "Panduan mengelompokkan trafo menurut tegangan masuk; trafo step-down menurunkan tegangan tinggi menjadi tegangan rendah dan disebut sebagai jenis yang populer. Trafo step-up justru menaikkan tegangan, biasanya di sisi pembangkit. Trafo ukur hanya menurunkan tegangan dan arus untuk alat ukur, bukan memasok beban. Trafo daya di gardu induk menyalurkan daya besar pada jaringan transmisi, bukan di sisi pelanggan."
  },
  {
   "type": "theory",
   "q": "Apa fungsi utama panel utama (MSB) yang dipasang tepat setelah trafo step-down?",
   "opts": [
    "Menaikkan tegangan untuk keperluan transmisi",
    "Membagi daya ke sirkuit cabang dan melindungi sistem dengan pemutus utama, sekaligus menampung kapasitor atau ATS",
    "Mengukur tingkat pencahayaan di ruang panel",
    "Mengubah arus bolak-balik menjadi arus searah untuk motor"
   ],
   "a": 1,
   "explain": "Menurut panduan, MSB dipasang tepat setelah trafo step-down dan fungsi utamanya memutus suplai untuk melindungi sistem pengguna listrik. Di dalamnya ada lemari untuk ACB/MCCB utama, MCCB/MCB keluaran, kapasitor kompensasi, atau ATS. Menaikkan tegangan adalah tugas trafo step-up. Panel tidak mengukur pencahayaan, dan motor industri umumnya memakai arus bolak-balik, bukan penyearah di MSB."
  },
  {
   "type": "theory",
   "q": "Mengapa auditor perlu mempelajari diagram satu garis sebelum mengukur sistem listrik?",
   "opts": [
    "Karena diagram satu garis dapat menggantikan seluruh pengukuran",
    "Untuk menghitung tagihan listrik bulan berjalan",
    "Untuk memahami struktur distribusi dan menyusun rencana ukur yang logis dan efektif",
    "Untuk menentukan warna isolasi kabel tiap fasa"
   ],
   "a": 2,
   "explain": "Panduan menyebut diagram satu garis membantu auditor memahami rancangan dan struktur sistem distribusi, lalu menyusun rencana survei untuk mengukur secara logis dan efektif. Diagram tidak menggantikan pengukuran karena tidak memberi beban aktual dan sering tidak mutakhir. Tagihan dihitung dari meter dan tarif, bukan dari dokumen rancangan, dan warna isolasi kabel tidak berkaitan dengan tujuan audit energi."
  },
  {
   "type": "theory",
   "q": "Menurut panduan, grafik yang memplot konsumsi daya untuk setiap hari dalam satu bulan disebut …",
   "opts": [
    "Kurva beban per jam",
    "Kurva beban harian (daily load curve)",
    "Kurva durasi beban tahunan",
    "Profil tegangan suplai"
   ],
   "a": 1,
   "explain": "Panduan membedakan dua kurva: bila daya diplot untuk tiap jam dalam 24 jam, hasilnya kurva beban per jam; bila diplot untuk tiap hari dalam sebulan, hasilnya kurva beban harian. Kurva durasi beban mengurutkan beban dari terbesar ke terkecil, bukan menurut waktu kalender. Profil tegangan menggambarkan tegangan, bukan kebutuhan daya, sehingga bukan kurva beban."
  },
  {
   "type": "theory",
   "q": "Suatu beban listrik disebut beban nonlinier jika …",
   "opts": [
    "arusnya selalu lebih besar daripada arus nominal",
    "faktor dayanya tepat 1,0",
    "besar bebannya berubah-ubah sepanjang hari",
    "bentuk gelombang arusnya tidak sama dengan bentuk gelombang tegangan suplai"
   ],
   "a": 3,
   "explain": "Panduan mendefinisikan beban nonlinier sebagai beban yang arusnya tidak memiliki bentuk gelombang yang sama dengan tegangan suplai; beban inilah sumber arus harmonisa. Besar arus terhadap nominal tidak menentukan linier atau tidaknya beban. Faktor daya 1,0 dapat dimiliki beban resistif linier. Beban yang berubah sepanjang hari berkaitan dengan kurva beban, bukan dengan bentuk gelombang."
  },
  {
   "type": "theory",
   "q": "Manakah yang termasuk dampak harmonisa pada sistem tenaga listrik menurut panduan?",
   "opts": [
    "Panas berlebih pada trafo, kabel, dan genset serta trip palsu pemutus",
    "Kenaikan faktor daya sistem sehingga tagihan turun",
    "Penurunan rugi internal peralatan",
    "Umur kapasitor dan trafo menjadi lebih panjang"
   ],
   "a": 0,
   "explain": "Panduan mendaftar dampak harmonisa: panas berlebih pada peralatan distribusi, kabel, trafo, dan genset; kesalahan meter; rugi internal naik sehingga komponen cepat gagal dan umurnya pendek; trip palsu pemutus; dan faktor daya sistem turun sehingga muncul denda. Jadi harmonisa justru menurunkan faktor daya, menaikkan rugi, dan memperpendek umur peralatan, kebalikan dari ketiga pengecoh."
  }
 ],
 "4F.25": [
  {
   "type": "theory",
   "q": "Satu lux, satuan iluminansi suatu permukaan, setara dengan …",
   "opts": [
    "satu lumen per meter persegi",
    "satu candela per meter",
    "satu watt per meter persegi",
    "683 lumen per watt"
   ],
   "a": 0,
   "explain": "Panduan mendefinisikan lux sebagai satuan metrik iluminansi permukaan; 1 lux sama dengan 1 lumen per meter persegi. Candela adalah satuan intensitas cahaya, bukan iluminansi. Watt per meter persegi menyatakan kerapatan daya listrik atau radiasi, bukan cahaya yang dirasakan mata. Angka 683 lumen per watt adalah padanan fotometrik 1 watt pada 555 nm, bukan definisi lux."
  },
  {
   "type": "theory",
   "q": "Indeks renderasi warna (CRI) sebuah lampu menyatakan …",
   "opts": [
    "warna cahaya lampu itu sendiri dalam kelvin",
    "kemampuan lampu menampilkan warna permukaan secara tepat dibanding lampu uji, dengan nilai sempurna 100",
    "jumlah lumen yang dihasilkan tiap watt",
    "umur lampu dalam jam nyala"
   ],
   "a": 1,
   "explain": "Menurut panduan, CRI mengukur seberapa tepat sekumpulan warna uji ditampilkan oleh lampu dibanding lampu uji, dan kecocokan sempurna diberi nilai 100. Warna cahaya dalam kelvin adalah suhu warna, besaran yang berbeda. Lumen per watt adalah efikasi. Umur lampu dinyatakan dalam jam dan tidak berkaitan dengan ketepatan warna."
  },
  {
   "type": "theory",
   "q": "Suhu warna (dalam kelvin) sebuah lampu menggambarkan …",
   "opts": [
    "suhu permukaan kaca lampu saat menyala",
    "ketepatan lampu menampilkan warna benda",
    "penampakan warna lampu itu sendiri dan cahaya yang dihasilkannya",
    "panas yang dilepaskan lampu ke ruangan"
   ],
   "a": 2,
   "explain": "Panduan menyebut suhu warna sebagai penampakan warna lampu dan cahaya yang dihasilkannya, misalnya kekuningan atau kebiruan. Suhu warna bukan suhu fisik kaca lampu dan bukan panas yang dilepas ke ruangan. Ketepatan menampilkan warna benda adalah indeks renderasi warna; dua lampu bersuhu warna sama dapat memiliki CRI yang berbeda."
  },
  {
   "type": "theory",
   "q": "Jenis lampu konvensional dengan efikasi rata-rata tertinggi, sekitar 150 lm/W, tetapi renderasi warnanya buruk sehingga cocok untuk jalan raya dan terowongan adalah …",
   "opts": [
    "Halogen",
    "Natrium tekanan rendah (LPSV)",
    "Fluoresen kompak (CFL)",
    "Merkuri tekanan tinggi (HPMV)"
   ],
   "a": 1,
   "explain": "Panduan mencantumkan natrium tekanan rendah dengan efikasi 101–175 lm/W (rata-rata 150), renderasi warna buruk, untuk jalan raya, terowongan, kanal, dan penerangan jalan. Halogen justru berefikasi rendah (rata-rata 20 lm/W) dengan renderasi istimewa. CFL rata-rata 60 lm/W dengan renderasi sangat baik. Merkuri tekanan tinggi rata-rata 50 lm/W dengan renderasi cukup."
  },
  {
   "type": "theory",
   "q": "Rugi pemakaian berlebih (overuse losses) pada sistem pencahayaan berarti …",
   "opts": [
    "cahaya yang terperangkap di dalam luminer",
    "cahaya tambahan untuk mengatasi distribusi yang buruk",
    "energi listrik yang berubah menjadi panas di lampu",
    "lampu tetap menyala ketika tidak dibutuhkan"
   ],
   "a": 3,
   "explain": "Panduan mendefinisikan rugi pemakaian berlebih sebagai lampu yang dibiarkan menyala ketika tidak diperlukan; penangkalnya adalah timer, saklar senja, dan sensor hunian. Cahaya terperangkap di luminer adalah rugi luminer. Cahaya tambahan untuk mengatasi distribusi yang buruk adalah rugi iluminansi berlebih. Energi yang menjadi panas termasuk rugi konversi listrik menjadi cahaya."
  },
  {
   "type": "theory",
   "q": "Mengapa panduan menyatakan bahwa seluruh ruang yang diterangi termasuk bagian dari sistem pencahayaan?",
   "opts": [
    "Karena warna dinding, daya pantul, desain jendela, dan sekat ruang dapat memengaruhi cahaya yang tiba di titik kerja sebesar pengaruh lampu",
    "Karena tarif listrik penerangan dihitung berdasarkan luas ruang",
    "Karena lux meter hanya dapat dipakai di ruang tertutup",
    "Karena luminer selalu dipasang menempel pada dinding"
   ],
   "a": 0,
   "explain": "Panduan menegaskan bahwa lampu hanya sebagian sistem; warna dinding, daya pantul, desain jendela, dan sekat ruang dapat berpengaruh sama besar terhadap cahaya yang tiba di titik kerja. Itulah sebabnya ada rugi ruang dan perawatan berupa pengecatan ulang. Tarif listrik tidak dihitung per luas ruang. Lux meter dapat dipakai di luar ruangan, dan luminer tidak selalu menempel di dinding."
  }
 ],
 "4F.26": [
  {
   "type": "theory",
   "q": "Motor induksi rotor sangkar menjadi jenis motor yang paling banyak dipakai di industri. Alasan utama yang disebut panduan audit energi adalah …",
   "opts": [
    "Kecepatannya dapat diatur lebar tanpa peralatan tambahan",
    "Desain sederhana, murah, mudah dioperasikan, perawatan rendah, dan andal",
    "Efisiensinya selalu di atas 98% pada semua tingkat beban",
    "Torsi awalnya dapat diatur dengan tahanan luar pada rotor"
   ],
   "a": 1,
   "explain": "Keunggulan rotor sangkar adalah kesederhanaan konstruksi: harganya murah, mudah dioperasikan, perawatannya ringan, dan keandalannya tinggi. Pengaturan torsi awal dengan tahanan luar justru ciri motor rotor belitan. Kecepatan motor induksi pada dasarnya mengikuti frekuensi jaringan, jadi butuh VSD untuk diatur lebar. Efisiensi di atas 98% untuk semua beban tidak realistis; efisiensi motor turun tajam pada beban rendah."
  },
  {
   "type": "theory",
   "q": "Pompa dan fan sentrifugal digolongkan sebagai beban torsi berubah. Hubungan torsi dengan kecepatan putar pada beban jenis ini adalah …",
   "opts": [
    "Torsi tetap pada semua kecepatan",
    "Torsi berbanding terbalik dengan kecepatan",
    "Torsi sebanding kuadrat kecepatan",
    "Torsi sebanding pangkat tiga kecepatan"
   ],
   "a": 2,
   "explain": "Pada pompa dan fan sentrifugal torsi naik sebanding kuadrat kecepatan, sehingga daya (torsi × kecepatan) naik sebanding pangkat tiga kecepatan. Pangkat tiga adalah hubungan daya, bukan torsi, sehingga pengecoh itu mencampuradukkan keduanya. Torsi tetap adalah ciri beban torsi konstan seperti konveyor dan oven putar. Torsi yang berbanding terbalik dengan kecepatan adalah ciri beban daya tetap seperti mesin perkakas."
  },
  {
   "type": "theory",
   "q": "Menurut pembagian biaya siklus hidup motor yang dikutip panduan, porsi terbesar biaya seumur hidup sebuah motor adalah …",
   "opts": [
    "Biaya energi listrik, sekitar 83%",
    "Biaya investasi atau harga beli, sekitar 83%",
    "Biaya perawatan dan perbaikan, sekitar 50%",
    "Biaya energi dan investasi masing-masing sekitar 50%"
   ],
   "a": 0,
   "explain": "Panduan menunjukkan biaya energi sekitar 83%, investasi sekitar 14%, dan perawatan sekitar 3% dari biaya siklus hidup motor. Menukar porsi energi dengan investasi adalah kekeliruan yang sering terjadi karena harga beli paling terasa saat pengadaan. Perawatan hanya sekitar 3%, bukan setengah, dan pembagian rata 50:50 tidak sesuai data. Implikasinya, efisiensi jauh lebih menentukan daripada harga beli."
  },
  {
   "type": "theory",
   "q": "Kurva efisiensi motor terhadap persentase beban penuh menunjukkan perilaku tertentu. Pernyataan yang sesuai dengan panduan adalah …",
   "opts": [
    "Efisiensi naik terus ketika beban motor diturunkan",
    "Efisiensi paling tinggi tepat pada beban 25% nominal",
    "Efisiensi sama besar pada semua tingkat beban",
    "Efisiensi turun tajam ketika motor dibebani sekitar 30–40% nominal"
   ],
   "a": 3,
   "explain": "Efisiensi motor relatif datar di daerah beban tinggi tetapi menurun tajam ketika beban tinggal sekitar 30–40% dari daya nominal, karena rugi inti dan gesekan hampir tetap sementara daya keluaran kecil. Karena itu efisiensi tidak naik ketika beban diturunkan, tidak sama di semua beban, dan tidak mencapai puncak pada beban 25%. Inilah dasar mengapa motor kebesaran merugikan."
  },
  {
   "type": "theory",
   "q": "Dua motor induksi memiliki daya nominal sama tetapi kecepatan nominalnya berbeda. Menurut panduan, motor yang cenderung lebih efisien adalah …",
   "opts": [
    "Motor berkecepatan lebih rendah karena kutubnya lebih banyak",
    "Motor berkecepatan lebih tinggi",
    "Keduanya selalu sama karena dayanya sama",
    "Motor yang kecepatannya paling dekat dengan 750 rpm"
   ],
   "a": 1,
   "explain": "Panduan menyatakan bahwa pada daya nominal yang sama, motor berkecepatan lebih tinggi (jumlah kutub lebih sedikit) memiliki efisiensi lebih tinggi. Kutub lebih banyak tidak membuat motor lebih efisien; motor kecepatan rendah justru cenderung sedikit lebih rendah efisiensinya dan faktor dayanya. Daya sama tidak menjamin efisiensi sama, dan angka 750 rpm tidak punya keistimewaan dalam hal efisiensi."
  },
  {
   "type": "theory",
   "q": "Panduan menyarankan kapan sebaiknya motor standar yang terpasang diganti dengan motor efisiensi tinggi. Saran tersebut adalah …",
   "opts": [
    "Segera, untuk semua motor tanpa memandang umur dan jam operasi",
    "Hanya bila motor lama berumur kurang dari tiga tahun",
    "Ketika motor lama rusak atau habis umur, serta untuk pemasangan baru",
    "Hanya bila tarif listrik naik lebih dari 50%"
   ],
   "a": 2,
   "explain": "Motor efisiensi tinggi lebih mahal, sehingga payback-nya cepat bila yang diperhitungkan hanya selisih harga, yaitu saat pemasangan baru atau mengganti motor yang rusak atau habis umur. Mengganti motor sehat yang belum habis umurnya belum tentu layak secara finansial karena seluruh harga motor baru harus ditutup penghematan. Mengganti semua motor tanpa analisis mengabaikan jam operasi, sedangkan syarat umur tiga tahun atau kenaikan tarif 50% tidak disebut panduan."
  }
 ],
 "4F.27": [
  {
   "type": "theory",
   "q": "Panduan audit energi membedakan fan, blower, dan kompresor menurut tekanan kerjanya. Mesin yang tergolong fan bekerja pada tekanan …",
   "opts": [
    "Antara 1,4 dan 14 mH₂O",
    "Di atas 14 mH₂O",
    "Di bawah 1,4 mH₂O",
    "Di atas 2,04 mH₂O"
   ],
   "a": 2,
   "explain": "Panduan membagi fan untuk tekanan di bawah 1,4 mH₂O, blower 1,4–14 mH₂O, dan kompresor di atas 14 mH₂O. Rentang 1,4–14 mH₂O adalah blower, dan di atas 14 mH₂O adalah kompresor. Angka 2,04 mH₂O adalah batas tipikal beda tekanan fan sentrifugal, bukan batas bawah golongan tertentu, sehingga tidak tepat dipakai sebagai definisi fan."
  },
  {
   "type": "theory",
   "q": "Perbedaan karakter fan aksial dan fan sentrifugal menurut panduan adalah …",
   "opts": [
    "Aksial: aliran besar dan tekanan rendah; sentrifugal: aliran lebih kecil dan tekanan lebih tinggi",
    "Aksial: aliran kecil dan tekanan tinggi; sentrifugal: aliran besar dan tekanan rendah",
    "Keduanya sama, hanya berbeda bentuk rumah fan",
    "Aksial hanya untuk gas panas, sentrifugal hanya untuk udara bersih"
   ],
   "a": 0,
   "explain": "Fan aksial mengalirkan udara sejajar poros dengan volume besar pada tekanan rendah, sedangkan fan sentrifugal menghasilkan tekanan lebih tinggi dengan aliran lebih kecil (umumnya Δp di bawah 2,04 mH₂O). Membalik karakter keduanya adalah kesalahan umum. Perbedaannya bukan sekadar bentuk rumah karena prinsip alirannya berbeda, dan pembatasan berdasarkan jenis gas tidak disebut panduan."
  },
  {
   "type": "theory",
   "q": "Menurut data efisiensi jenis fan dalam panduan, jenis fan dengan rentang efisiensi paling rendah adalah …",
   "opts": [
    "Fan aksial",
    "Fan sentrifugal sudu berongga",
    "Fan sentrifugal sudu cembung",
    "Fan sentrifugal sudu lurus"
   ],
   "a": 3,
   "explain": "Panduan mencantumkan rentang efisiensi: sentrifugal sudu berongga 75–86%, sentrifugal sudu cembung 50–73%, sentrifugal sudu lurus 50–60%, dan aksial 60–86%. Sudu lurus memiliki batas atas terendah (60%), sehingga rentangnya paling rendah. Sudu cembung masih bisa mencapai 73%, sedangkan aksial dan sudu berongga dapat mencapai 86%."
  },
  {
   "type": "theory",
   "q": "Efisiensi total sistem fan menurut panduan dihitung sebagai …",
   "opts": [
    "Rata-rata efisiensi fan, transmisi, dan motor",
    "Hasil kali efisiensi fan, efisiensi transmisi, dan efisiensi motor",
    "Efisiensi terendah di antara fan, transmisi, dan motor",
    "Jumlah efisiensi fan dan motor dikurangi rugi transmisi"
   ],
   "a": 1,
   "explain": "Efisiensi berantai dikalikan: η = η fan × η transmisi × η motor, karena keluaran satu tahap menjadi masukan tahap berikutnya. Rata-rata efisiensi menghasilkan angka yang terlalu tinggi. Mengambil efisiensi terendah mengabaikan rugi tahap lainnya. Menjumlahkan efisiensi tidak bermakna fisik dan bisa menghasilkan angka di atas 100%."
  },
  {
   "type": "theory",
   "q": "Diagram Sankey sistem fan di panduan menunjukkan berapa bagian energi listrik yang akhirnya menjadi daya berguna?",
   "opts": [
    "Sekitar 70%",
    "Sekitar 30%",
    "Sekitar 87%",
    "Sekitar 95%"
   ],
   "a": 0,
   "explain": "Menurut diagram Sankey, total rugi sekitar 30% (transmisi dan distribusi 8%, motor 4,5%, penggerak 3,5%, fan 2,5%, katup 7%, saluran 2,5%, kebocoran 2%), sehingga daya berguna sekitar 70%. Angka 30% adalah total rugi, bukan daya berguna. Angka 87% adalah porsi biaya energi dalam biaya siklus hidup fan. Angka 95% adalah efisiensi minimal transmisi sabuk bergerigi."
  },
  {
   "type": "theory",
   "q": "Salah satu cara kontrol aliran fan adalah mengembalikan sebagian udara keluaran ke sisi isap. Penilaian yang benar tentang cara ini adalah …",
   "opts": [
    "Paling hemat karena kecepatan fan tetap stabil",
    "Setara inverter karena aliran ke proses turun",
    "Paling boros karena daya fan praktis tetap penuh",
    "Hemat sebanding pangkat tiga pengurangan aliran"
   ],
   "a": 2,
   "explain": "Pada resirkulasi fan tetap memindahkan seluruh udara pada kecepatan penuh, hanya sebagian yang diputar balik, sehingga daya praktis tetap 100%. Kecepatan stabil bukan ukuran hemat. Aliran ke proses memang turun, tetapi energi untuk udara yang diputar balik tetap terbuang, sehingga tidak setara inverter. Penghematan pangkat tiga hanya terjadi bila kecepatan fan diturunkan."
  }
 ],
 "4F.28": [
  {
   "type": "theory",
   "q": "Panduan membagi pompa menjadi pompa volumetrik dan pompa sudu. Karakter pompa volumetrik seperti pompa piston atau roda gigi adalah …",
   "opts": [
    "Aliran besar dengan tekanan rendah",
    "Aliran besar dengan tekanan tinggi",
    "Aliran dan tekanan selalu sama dengan pompa sentrifugal",
    "Aliran kecil dengan tekanan tinggi"
   ],
   "a": 3,
   "explain": "Pompa volumetrik (piston, roda gigi, ulir, rotari) memindahkan volume tetap per putaran sehingga cocok untuk aliran kecil bertekanan tinggi. Aliran besar dengan tekanan rendah adalah ciri pompa sudu seperti sentrifugal dan aksial. Aliran besar dan tekanan tinggi sekaligus tidak disebut sebagai ciri kelompok mana pun. Karakter kedua kelompok jelas berbeda, sehingga tidak bisa disamakan."
  },
  {
   "type": "theory",
   "q": "Titik operasi sebuah pompa sentrifugal di dalam sistem perpipaan ditentukan oleh …",
   "opts": [
    "Titik efisiensi maksimum pada kurva pompa",
    "Perpotongan kurva pompa dengan kurva sistem",
    "Daya nominal motor pada pelat nama",
    "Diameter pipa isap saja"
   ],
   "a": 1,
   "explain": "Pompa selalu bekerja di perpotongan kurva pompa (head yang dapat diberikan) dengan kurva sistem (head yang dibutuhkan). Titik efisiensi maksimum adalah titik yang diinginkan, tetapi pompa belum tentu bekerja di sana. Daya pelat nama hanya kapasitas motor. Diameter pipa isap memengaruhi kurva sistem, tetapi bukan satu-satunya penentu titik operasi."
  },
  {
   "type": "theory",
   "q": "Untuk dua pompa yang bekerja paralel ke satu sistem, hubungan head dan aliran yang dinyatakan panduan adalah …",
   "opts": [
    "Head sistem sama dengan head tiap pompa, dan aliran total adalah jumlah aliran kedua pompa",
    "Head sistem adalah jumlah head kedua pompa, dan aliran sama dengan aliran tiap pompa",
    "Head dan aliran sistem sama-sama dijumlahkan",
    "Head sistem setengah head tiap pompa, dan aliran tetap"
   ],
   "a": 0,
   "explain": "Pada susunan paralel, H = H₁ = H₂ dan Q total = Q₁ + Q₂ pada head tersebut. Menjumlahkan head dengan aliran tetap adalah ciri susunan seri. Menjumlahkan keduanya sekaligus tidak sesuai hukum kekekalan energi. Head setengah tidak punya dasar. Perlu diingat, aliran total paralel lebih kecil dari jumlah aliran tiap pompa bila dijalankan sendiri, karena kurva sistem naik."
  },
  {
   "type": "theory",
   "q": "Menurut panduan, porsi biaya energi dalam biaya siklus hidup sebuah pompa kira-kira …",
   "opts": [
    "14%",
    "3%",
    "83%",
    "50%"
   ],
   "a": 2,
   "explain": "Panduan menunjukkan biaya energi sekitar 83%, investasi sekitar 14%, dan perawatan sekitar 3% dari biaya siklus hidup pompa. Angka 14% adalah porsi investasi dan 3% porsi perawatan. Angka 50% tidak sesuai data. Konsekuensinya, efisiensi dan cara operasi pompa jauh lebih berpengaruh terhadap biaya daripada harga beli."
  },
  {
   "type": "theory",
   "q": "Aliran pompa sentrifugal dikurangi dengan menutup sebagian katup di sisi buang. Akibat yang dijelaskan panduan adalah …",
   "opts": [
    "Daya turun sebanding pangkat tiga pengurangan aliran",
    "Kurva sistem berubah, head naik, efisiensi turun, dan daya hampir tidak berkurang",
    "Kurva pompa bergeser ke bawah seperti pada VSD",
    "Efisiensi pompa naik karena tekanan lebih tinggi"
   ],
   "a": 1,
   "explain": "Katup cekik menambah hambatan sehingga kurva sistem menjadi lebih curam, titik operasi bergeser ke head lebih tinggi pada aliran lebih kecil, efisiensi pompa turun, dan daya hampir tidak berkurang karena selisih head dibuang di katup. Penurunan pangkat tiga hanya terjadi bila kecepatan diturunkan. Kurva pompa tidak berubah oleh katup. Tekanan lebih tinggi tidak menaikkan efisiensi."
  },
  {
   "type": "theory",
   "q": "Sebagian aliran buang pompa dikembalikan ke tangki sumber melalui jalur by-pass untuk mengatur aliran ke proses. Penilaian panduan terhadap cara ini adalah …",
   "opts": [
    "Cara paling hemat karena pompa tetap di BEP",
    "Setara VSD karena aliran ke proses berkurang",
    "Hemat bila jalur by-pass berdiameter besar",
    "Bukan strategi hemat energi karena cairan dipompa tanpa dibutuhkan"
   ],
   "a": 3,
   "explain": "Panduan menyatakan resirkulasi atau by-pass bukan strategi hemat energi: pompa tetap memompa aliran penuh dan sebagiannya hanya diputar kembali ke sumber. Tetap di BEP tidak berarti hemat bila sebagian kerjanya terbuang. Aliran ke proses memang berkurang, tetapi daya tidak turun seperti pada VSD. Diameter jalur by-pass tidak mengubah fakta bahwa energi terbuang."
  }
 ],
 "4F.29": [
  {
   "type": "theory",
   "q": "Menurut neraca energi Sankey sistem udara tekan yang dikutip panduan GIZ, kira-kira berapa bagian listrik yang masuk ke sistem udara tekan akhirnya menjadi daya berguna di titik pakai?",
   "opts": [
    "Sekitar 10%",
    "Sekitar 32%",
    "Sekitar 50%",
    "Sekitar 75%"
   ],
   "a": 0,
   "explain": "Panduan menyebut 70–90% energi yang dikonsumsi sistem udara tekan hilang, dan diagram Sankey-nya menunjukkan hanya sekitar 10% yang menjadi daya berguna. Angka 32% adalah porsi rugi pada proses kompresi itu sendiri, pos rugi terbesar, bukan energi berguna. Angka 75% adalah porsi biaya energi dalam biaya umur kompresor, besaran yang berbeda. Angka 50% tidak berasal dari data panduan dan terlalu optimistis untuk sistem udara tekan pada umumnya."
  },
  {
   "type": "theory",
   "q": "Dalam struktur biaya sepanjang umur pakai kompresor udara yang dikutip panduan, pos biaya terbesar adalah …",
   "opts": [
    "Investasi pembelian kompresor, sekitar 15%",
    "Perawatan dan suku cadang, sekitar 10%",
    "Biaya energi listrik, sekitar 75%",
    "Pemasangan jaringan pipa, sekitar 40%"
   ],
   "a": 2,
   "explain": "Menurut data UNIDO yang dikutip panduan, energi menyumbang sekitar 75% biaya umur kompresor, investasi 15%, dan perawatan 10%. Investasi dan perawatan memang ada tetapi jauh lebih kecil. Biaya pipa 40% tidak tercantum dalam pembagian tersebut. Pelajarannya: memilih kompresor yang lebih efisien walaupun sedikit lebih mahal biasanya menguntungkan, karena listrik mendominasi biaya."
  },
  {
   "type": "theory",
   "q": "Bagaimana rasio kompresi sebuah kompresor udara didefinisikan dengan benar?",
   "opts": [
    "Selisih tekanan buang dan tekanan hisap, dalam bar",
    "Tekanan buang absolut dibagi tekanan hisap absolut",
    "Tekanan hisap absolut dibagi tekanan buang absolut",
    "Tekanan buang gauge dibagi tekanan atmosfer standar"
   ],
   "a": 1,
   "explain": "Rasio kompresi ε = P₂/P₁ dengan P₂ tekanan buang dan P₁ tekanan hisap, keduanya absolut. Selisih tekanan adalah kenaikan tekanan, bukan rasio. Membalik pembagi menghasilkan angka di bawah 1 yang tidak bermakna sebagai rasio kompresi. Membagi tekanan gauge dengan tekanan atmosfer memberi angka lebih kecil satu satuan daripada rasio yang benar, misalnya 6,9 alih-alih 7,9 untuk kompresor 7 bar(g)."
  },
  {
   "type": "theory",
   "q": "Mengapa panduan menyarankan agar angka efisiensi kompresor dari pabrikan dibaca dengan hati-hati saat memilih kompresor?",
   "opts": [
    "Karena efisiensi pabrikan selalu diukur pada tekanan 3 bar",
    "Karena efisiensi pabrikan sudah memasukkan rugi kebocoran jaringan",
    "Karena efisiensi volumetrik selalu lebih tinggi dari 100%",
    "Karena yang dilaporkan biasanya efisiensi isotermal, yang lebih rendah dari adiabatik"
   ],
   "a": 3,
   "explain": "Panduan menjelaskan bahwa perhitungan daya isotermal tidak memasukkan daya untuk mengatasi gesekan dan umumnya menghasilkan efisiensi lebih rendah daripada efisiensi adiabatik, dan nilai yang dilaporkan biasanya efisiensi isotermal. Karena itu penawaran harus dibandingkan pada basis yang sama, dan pembanding paling praktis adalah daya spesifik kW per m³/menit. Klaim tentang tekanan uji 3 bar dan rugi kebocoran jaringan tidak ada dasarnya, sedangkan efisiensi volumetrik justru di bawah 100%."
  },
  {
   "type": "theory",
   "q": "Titik manakah yang menurut panduan paling sering menjadi lokasi kebocoran udara tekan?",
   "opts": [
    "Kopling, selang, fitting, regulator, dan drain kondensat yang terbuka",
    "Dinding tengah tangki penampung dan pelat nama kompresor",
    "Rotor sekrup dan bantalan motor penggerak",
    "Sirip pendingin aftercooler dan kipas ruang kompresor"
   ],
   "a": 0,
   "explain": "Panduan mendaftar lokasi bocor yang umum: kopling, selang, tabung, dan fitting; regulator tekanan; trap kondensat dan katup penutup yang terbuka; serta sambungan pipa, sambungan lepas-pasang, dan seal ulir. Dinding tangki jarang bocor karena dirancang sebagai bejana tekan. Rotor dan bantalan berada di dalam kompresor dan bukan jalur kebocoran ke luar sistem. Sirip aftercooler dan kipas tidak berhubungan dengan bocor udara tekan."
  },
  {
   "type": "theory",
   "q": "Selain menurunkan daya kompresor, menurunkan tekanan setel ke tingkat yang benar-benar dibutuhkan juga bermanfaat karena …",
   "opts": [
    "suhu udara hisap otomatis menjadi lebih rendah",
    "kondensat tidak lagi terbentuk di aftercooler",
    "laju kebocoran sistem ikut berkurang",
    "kompresor tidak lagi memerlukan filter hisap"
   ],
   "a": 2,
   "explain": "Panduan menyebut bahwa mengoperasikan kompresor pada 100 psig alih-alih 120 psig menghemat sekitar 10% energi sekaligus mengurangi laju kebocoran, karena aliran lewat lubang bocor bergantung pada tekanan sistem. Suhu udara hisap ditentukan lokasi pipa hisap, bukan tekanan buang. Kondensat tetap terbentuk saat udara didinginkan. Filter hisap tetap diperlukan untuk melindungi kompresor dari debu pada tekanan berapa pun."
  }
 ],
 "4F.30": [
  {
   "type": "theory",
   "q": "Menurut panduan, sistem tata udara unitary paling sesuai dipakai untuk …",
   "opts": [
    "seluruh gedung hotel berlantai banyak",
    "ruang terbatas seperti kamar pribadi dan ruang kecil",
    "pabrik dengan beban ratusan ton refrigerasi",
    "gedung kantor yang memakai chiller berpendingin air"
   ],
   "a": 1,
   "explain": "Panduan menyebut sistem unitary hanya mengondisikan ruang terbatas seperti kamar pribadi dan ruang kecil, dengan empat jenis umum: jendela, split, multi-split, dan kabinet. Hotel, gedung kantor besar, dan beban ratusan ton refrigerasi adalah wilayah sistem sentral, karena memasang unit di setiap ruang menjadi sangat mahal dan chiller dapat melayani seluruh gedung."
  },
  {
   "type": "theory",
   "q": "Pada siklus kompresi uap, proses saat gas superpanas bertekanan tinggi melepas panas, mencair, lalu didinginkan lanjut terjadi di …",
   "opts": [
    "evaporator",
    "kompresor",
    "kondensor",
    "katup ekspansi"
   ],
   "a": 2,
   "explain": "Proses 2–3 adalah kondensasi di kondensor: gas superpanas bertekanan tinggi mencair dan cairannya didinginkan lanjut (subcooled). Evaporator adalah tempat cairan bertekanan rendah menyerap panas dan menguap (4–1). Kompresor menaikkan tekanan dan suhu uap (1–2). Katup ekspansi menurunkan tekanan dan mengatur aliran ke evaporator (3–4)."
  },
  {
   "type": "theory",
   "q": "Fungsi perangkat ekspansi dalam siklus refrigerasi menurut panduan adalah …",
   "opts": [
    "menurunkan tekanan cairan sekaligus mengatur aliran ke evaporator",
    "menaikkan suhu uap sebelum masuk kondensor",
    "memisahkan oli dari refrigeran di sisi buang",
    "membuang panas ke udara luar"
   ],
   "a": 0,
   "explain": "Panduan menjelaskan bahwa cairan bertekanan tinggi yang sudah didinginkan lanjut melewati perangkat ekspansi, yang menurunkan tekanannya sekaligus mengendalikan aliran ke evaporator. Menaikkan suhu uap adalah akibat kompresi. Pemisahan oli dilakukan oil separator, bukan perangkat ekspansi. Pembuangan panas ke luar terjadi di kondensor."
  },
  {
   "type": "theory",
   "q": "Berdasarkan rumus COP Carnot = Te/(Tc − Te), kondisi mana yang menaikkan efisiensi ideal sistem pendingin?",
   "opts": [
    "Suhu evaporasi turun dan suhu kondensasi naik",
    "Suhu evaporasi dan suhu kondensasi sama-sama naik sebesar sama",
    "Suhu kondensasi naik tanpa perubahan suhu evaporasi",
    "Suhu evaporasi naik dan suhu kondensasi turun"
   ],
   "a": 3,
   "explain": "COP Carnot membesar bila pembilang Te naik dan penyebut Tc − Te mengecil. Menaikkan suhu evaporasi dan menurunkan suhu kondensasi melakukan keduanya. Kondisi sebaliknya memperlebar selisih suhu sehingga COP turun. Kenaikan keduanya sebesar sama membuat selisih tetap, hanya Te naik sedikit, sehingga pengaruhnya kecil. Kondensasi yang naik selalu menurunkan COP."
  },
  {
   "type": "theory",
   "q": "Mengapa operasi beban sebagian pada mesin refrigerasi sering kurang efisien walaupun suhu evaporasi naik dan suhu kondensasi turun?",
   "opts": [
    "Karena refrigeran berubah jenis pada beban rendah",
    "Karena operasi menyimpang dari titik desain dan rugi mekanis menjadi porsi lebih besar dari total daya",
    "Karena COP Carnot selalu turun saat beban berkurang",
    "Karena evaporator berhenti menyerap panas di bawah 50% beban"
   ],
   "a": 1,
   "explain": "Panduan menjelaskan bahwa pada beban sebagian, kenaikan suhu evaporasi dan penurunan suhu kondensasi memang menaikkan COP secara teori, tetapi penyimpangan dari titik desain dan rugi mekanis yang menjadi bagian lebih besar dari total daya meniadakan efek itu. Refrigeran tidak berubah jenis. COP Carnot justru naik karena selisih suhu mengecil. Evaporator tetap menyerap panas pada beban rendah."
  },
  {
   "type": "theory",
   "q": "Satu ton refrigerasi (TR) setara dengan kapasitas pendinginan sebesar …",
   "opts": [
    "1.000 kcal/jam atau 1,163 kW",
    "1 kW listrik kompresor",
    "3,517 kW atau 12.000 Btu/jam",
    "3.412 Btu/jam atau 1 kW"
   ],
   "a": 2,
   "explain": "Satu ton refrigerasi didefinisikan sebagai 12.000 Btu/jam, setara 3,517 kW kapasitas pendinginan. Angka 1.000 kcal/jam = 1,163 kW adalah konversi kalori, bukan definisi TR. TR adalah satuan kapasitas pendinginan, bukan daya listrik kompresor. Angka 3.412 Btu/jam adalah padanan 1 kW, faktor yang dipakai untuk mengubah COP menjadi EER."
  }
 ],
 "4F.31": [
  {
   "type": "theory",
   "q": "Menurut panduan, berapa kira-kira porsi daya kompresor terhadap total konsumsi daya sistem refrigerasi?",
   "opts": [
    "Sekitar 70%",
    "Sekitar 21%",
    "Sekitar 8%",
    "Sekitar 100%"
   ],
   "a": 0,
   "explain": "Panduan menyebut konsumsi daya kompresor hampir 70% dari total daya sistem refrigerasi, sehingga rancangan dan operasi kompresor yang tepat adalah kunci efisiensi. Angka 21% adalah porsi kipas udara pasok dalam contoh aliran energi, dan 8,3% adalah porsi masing-masing pompa atau kipas menara pendingin. Angka 100% mengabaikan pompa, kipas, dan peralatan bantu lain yang juga menyerap daya."
  },
  {
   "type": "theory",
   "q": "Apa ciri utama Individual Quick Freezer (IQF) menurut panduan?",
   "opts": [
    "Membekukan produk dalam blok besar di antara pelat logam",
    "Menyimpan produk beku dalam jangka panjang",
    "Membuat es serpih untuk proses pengawetan",
    "Membekukan produk per butir, dengan kecepatan konveyor yang bisa disesuaikan dengan permintaan"
   ],
   "a": 3,
   "explain": "IQF membekukan produk satu per satu, bukan berkelompok, di atas konveyor yang kecepatannya dapat diatur sesuai kebutuhan; bentuknya bisa spiral, lurus, atau impingement. Pembekuan dalam blok di antara pelat adalah contact freezer. Penyimpanan produk beku dilakukan di cold storage. Es serpih dibuat oleh flake ice machine."
  },
  {
   "type": "theory",
   "q": "Pada sistem air dingin sentral, konsumsi energi total yang dipakai untuk menghitung kW/TR sistem adalah jumlah daya …",
   "opts": [
    "kompresor saja",
    "kompresor, pompa air dingin, pompa air kondensor, kipas menara pendingin, dan kipas evaporator",
    "kompresor dan lampu ruang mesin",
    "pompa dan kipas saja, karena kompresor dihitung terpisah"
   ],
   "a": 1,
   "explain": "Panduan menyatakan bahwa selain kompresor, daya juga dipakai pompa air dingin, pompa air kondensor, kipas menara pendingin, dan kipas evaporator, sehingga konsumsi energi total adalah jumlah semuanya. Kompresor saja memberi kW/TR yang terlalu baik. Lampu ruang mesin bukan bagian dari proses pendinginan. Mengecualikan kompresor menghilangkan konsumen terbesar."
  },
  {
   "type": "theory",
   "q": "Mengapa COP sistem refrigerasi sangat bergantung pada suhu evaporasi?",
   "opts": [
    "Karena suhu evaporasi lebih tinggi menurunkan kerja kompresi dan menaikkan efek pendinginan per kg refrigeran",
    "Karena suhu evaporasi lebih tinggi menambah jumlah refrigeran dalam sistem",
    "Karena suhu evaporasi tidak memengaruhi tekanan hisap kompresor",
    "Karena suhu evaporasi lebih rendah selalu menaikkan kapasitas kompresor"
   ],
   "a": 0,
   "explain": "Menurut analisis tekanan-entalpi dalam panduan, kenaikan suhu evaporasi membuat kerja kompresi (h6 − h5) lebih kecil daripada (h2 − h1), sedangkan efek pendinginan (h5 − h7) lebih besar daripada (h1 − h4), sehingga COP naik. Jumlah refrigeran tidak berubah. Suhu evaporasi justru menentukan tekanan hisap. Suhu evaporasi lebih rendah menurunkan kapasitas, seperti terlihat pada penurunan dari 67,58 TR di 5 °C ke 23,12 TR di −20 °C."
  },
  {
   "type": "theory",
   "q": "Menurut panduan, beda suhu antara kedua media di titik terdingin evaporator yang dianggap rancangan optimal adalah …",
   "opts": [
    "10 °C",
    "5,5 °C",
    "2 °C",
    "0 °C"
   ],
   "a": 2,
   "explain": "Panduan menyatakan beda suhu 2 °C di titik terdingin adalah rancangan optimal, sehingga bila beda suhunya lebih dari 2 °C masih ada ruang perbaikan, misalnya dengan memperbesar evaporator. Angka 10 °C jauh terlalu besar dan menandakan evaporator kecil atau berlapis es. Angka 5,5 °C adalah besaran kenaikan suhu evaporasi IQF yang menghemat 20–25%, bukan beda suhu desain. Beda 0 °C mustahil karena panas memerlukan beda suhu untuk berpindah."
  },
  {
   "type": "theory",
   "q": "Panduan menyebut beberapa penyebab tekanan kondensor refrigerasi industri terlalu tinggi. Manakah kelompok penyebab yang benar?",
   "opts": [
    "Evaporator terlalu besar dan suhu produk terlalu tinggi",
    "Kompresor terlalu kecil dan pipa hisap terlalu besar",
    "Pintu cold storage tertutup dan isolasi terlalu tebal",
    "Kondensor kotor, ada udara di kondensor, kondensor terlalu kecil, dan operasi tidak efisien"
   ],
   "a": 3,
   "explain": "Panduan mendaftar empat penyebab tekanan kondensor tinggi: kondensor kurang terawat (kotor), udara di dalam kondensor, kondensor terlalu kecil, dan pengoperasian kondensor yang tidak efisien. Ukuran evaporator dan suhu produk memengaruhi sisi tekanan rendah. Kompresor kecil dan pipa hisap besar tidak menaikkan tekanan kondensasi. Pintu tertutup dan isolasi tebal justru mengurangi beban."
  }
 ],
 "4F.32": [
  {
   "type": "theory",
   "q": "Menurut panduan audit ini, alasan uap banyak dipakai sebagai media pemindah panas ke proses industri adalah …",
   "opts": [
    "uap tidak memerlukan pengolahan air sehingga biaya operasinya hampir nol",
    "uap dapat dipakai pada suhu berapa pun tanpa bergantung pada tekanannya",
    "risikonya rendah, murah, koefisien perpindahan panasnya tinggi, serta mudah didistribusikan dan dikendalikan",
    "uap selalu lebih efisien daripada pemanas listrik pada semua penggunaan"
   ],
   "a": 2,
   "explain": "Panduan menyebut lima kelebihan uap: risiko rendah, murah, koefisien perpindahan panas tinggi, mudah didistribusikan, dan mudah dikendalikan. Uap tetap memerlukan pengolahan air (mutu air umpan, blowdown), jadi pernyataan biaya hampir nol keliru. Suhu uap jenuh justru ditentukan oleh tekanannya, sehingga uap tidak bisa dipakai pada suhu sembarang tanpa mengatur tekanan. Klaim selalu lebih efisien dari pemanas listrik adalah generalisasi yang tidak dinyatakan buku."
  },
  {
   "type": "theory",
   "q": "Ketika air dipanaskan pada tekanan tetap dan sudah mencapai suhu jenuh, penambahan panas berikutnya sampai seluruh air menjadi uap jenuh akan …",
   "opts": [
    "mengubah air menjadi uap pada suhu jenuh yang tetap, karena panas dipakai sebagai kalor laten",
    "menaikkan suhu air secara terus-menerus sampai titik kritis tercapai",
    "langsung menghasilkan uap panas lanjut tanpa melewati daerah dua fase",
    "menurunkan tekanan sistem karena volume uap jauh lebih besar"
   ],
   "a": 0,
   "explain": "Antara titik cair jenuh dan uap jenuh, air berada di daerah dua fase: suhu tetap pada suhu jenuh dan panas yang masuk dipakai sebagai kalor laten untuk mengubah fase. Suhu baru naik lagi setelah seluruh air menjadi uap dan pemanasan berlanjut ke daerah panas lanjut. Titik kritis adalah pertemuan garis cair jenuh dan uap jenuh, bukan tujuan setiap pemanasan. Pada proses bertekanan tetap, tekanan memang dijaga konstan, jadi tidak turun."
  },
  {
   "type": "theory",
   "q": "Dibandingkan boiler pipa api, kelebihan boiler pipa air yang disebut panduan adalah …",
   "opts": [
    "lebih murah dan lebih sederhana dioperasikan untuk skala kecil",
    "sistem kendalinya lebih sederhana dan tidak memerlukan blowdown",
    "waktu pengisian air dan kenaikan tekanannya lebih lama sehingga lebih stabil",
    "efisiensi termal lebih tinggi dan mampu menghasilkan uap panas lanjut"
   ],
   "a": 3,
   "explain": "Boiler pipa air memiliki efisiensi termal lebih tinggi, desain yang dapat disesuaikan, dan mampu menghasilkan uap panas lanjut; kekurangannya konstruksi dan sistem kendali yang lebih rumit. Murah dan mudah dioperasikan untuk skala kecil adalah kelebihan boiler pipa api. Waktu pengisian air dan kenaikan tekanan yang lama adalah kekurangan boiler pipa api, bukan kelebihan. Boiler pipa air tetap memerlukan blowdown, bahkan jenis berdrum melakukannya di banyak titik."
  },
  {
   "type": "theory",
   "q": "Kelemahan utama metode langsung (input-output) dalam menilai efisiensi boiler adalah …",
   "opts": [
    "memerlukan analisis ultimat bahan bakar dan analisis abu di laboratorium",
    "tidak dapat menunjukkan rugi spesifik yang menyebabkan efisiensi rendah",
    "hanya dapat dipakai untuk boiler berbahan bakar gas alam",
    "membutuhkan pengukuran O₂ dan CO₂ gas buang secara kontinu"
   ],
   "a": 1,
   "explain": "Metode langsung hanya membandingkan panas yang diterima uap dengan panas bahan bakar, sehingga hasilnya satu angka total tanpa rincian rugi. Kelebihannya justru parameter dan alat ukurnya sedikit serta perhitungannya cepat. Analisis ultimat, analisis abu, serta O₂ dan CO₂ gas buang adalah kebutuhan metode tak langsung. Metode langsung berlaku untuk semua bahan bakar; contoh di panduan memakai minyak."
  },
  {
   "type": "theory",
   "q": "Pada contoh neraca panas boiler batu bara di panduan, rugi yang paling besar adalah rugi …",
   "opts": [
    "radiasi dan konveksi dari dinding boiler",
    "uap air yang terbawa dari kelembapan udara",
    "panas yang terbawa gas buang kering",
    "air yang terkandung di dalam bahan bakar"
   ],
   "a": 2,
   "explain": "Pada contoh tersebut gas buang kering membawa 12,7% energi bahan bakar, rugi terbesar, disusul uap air dari hidrogen 8,1%. Radiasi dan rugi lain hanya 1,0%, uap air dari udara 0,3%, dan air dalam bahan bakar 1,7%. Karena itu perbaikan pembakaran (udara lebih) dan pemulihan panas gas buang biasanya menjadi prioritas pertama audit boiler."
  },
  {
   "type": "theory",
   "q": "Tiga fungsi utama steam trap menurut panduan adalah …",
   "opts": [
    "membuang kondensat, mencegah uap lolos, dan membuang udara serta gas tak terkondensasi",
    "menaikkan tekanan uap, mengatur suhu proses, dan menyaring kotoran",
    "mengurangi blowdown, memanaskan air umpan, dan mengukur laju uap",
    "menahan kondensat di peralatan, membuang uap berlebih, dan menurunkan suhu"
   ],
   "a": 0,
   "explain": "Steam trap adalah katup otomatis dengan tiga fungsi: membuang kondensat, mencegah kehilangan uap, dan membuang udara serta gas yang tidak dapat mengembun. Menaikkan tekanan dan mengatur suhu adalah tugas boiler dan katup kendali. Mengurangi blowdown dan memanaskan air umpan adalah manfaat tidak langsung dari pengembalian kondensat, bukan fungsi trap. Menahan kondensat di peralatan justru tanda trap gagal tertutup."
  }
 ],
 "4F.33": [
  {
   "type": "theory",
   "q": "Menurut panduan, tungku industri dipakai terutama untuk …",
   "opts": [
    "menghasilkan uap bertekanan untuk proses pemanasan tidak langsung",
    "melelehkan logam untuk dicor atau memanaskan bahan agar dapat dibentuk atau diubah sifatnya",
    "mendinginkan produk logam setelah proses pengerolan",
    "mengeringkan udara pembakaran sebelum masuk ke boiler"
   ],
   "a": 1,
   "explain": "Panduan mendefinisikan tungku sebagai peralatan untuk melelehkan logam yang akan dicor atau memanaskan bahan untuk mengubah bentuknya (rolling, forging) atau sifatnya (perlakuan panas). Menghasilkan uap bertekanan adalah fungsi boiler. Mendinginkan produk bukan tugas tungku, dan mengeringkan udara pembakaran adalah salah satu pemanfaatan economizer boiler, bukan fungsi utama tungku."
  },
  {
   "type": "theory",
   "q": "Peran refraktori sebagai salah satu komponen utama tungku adalah …",
   "opts": [
    "mengatur rasio udara dan bahan bakar secara otomatis",
    "memindahkan bahan masuk dan keluar dari ruang bakar",
    "memulihkan panas gas buang untuk memanaskan udara pembakaran",
    "menahan rugi panas ke sekitar dan bersifat inert secara kimia terhadap proses"
   ],
   "a": 3,
   "explain": "Refraktori melapisi ruang bakar untuk mencegah panas lolos ke sekitar dan harus tahan terhadap reaksi kimia proses. Pengaturan rasio udara-bahan bakar adalah tugas instrumentasi dan kendali. Memindahkan bahan adalah fungsi sistem muat-bongkar. Memulihkan panas gas buang adalah fungsi penukar panas. Mutu dan tebal refraktori langsung menentukan rugi dinding dan panas yang tersimpan di struktur."
  },
  {
   "type": "theory",
   "q": "Bila tungku diklasifikasikan berdasarkan cara pemulihan panas buangnya, panduan membaginya menjadi tungku …",
   "opts": [
    "rekuperatif dan regeneratif",
    "radiasi dan konveksi",
    "batch dan kontinu",
    "minyak, gas, dan batu bara"
   ],
   "a": 0,
   "explain": "Berdasarkan cara pemulihan panas buang, tungku dibagi menjadi rekuperatif (panas dipindahkan terus-menerus lewat dinding penukar panas) dan regeneratif (panas disimpan di massa penyimpan lalu dilepas bergantian). Radiasi dan konveksi adalah klasifikasi berdasarkan cara perpindahan panas. Batch dan kontinu berdasarkan cara memuat bahan. Minyak, gas, dan batu bara berdasarkan jenis bahan bakar."
  },
  {
   "type": "theory",
   "q": "Dalam metode langsung, efisiensi termal tungku didefinisikan sebagai …",
   "opts": [
    "100% dikurangi rugi gas buang saja",
    "panas gas buang dibagi panas bahan bakar",
    "panas yang diserap stok dibagi panas bahan bakar yang dikonsumsi",
    "suhu akhir stok dibagi suhu operasi tungku"
   ],
   "a": 2,
   "explain": "Metode langsung membagi panas yang diserap stok, Q = m × Cp × (t2 − t1), dengan panas dalam bahan bakar yang dikonsumsi. Mengurangkan rugi dari 100% adalah metode tak langsung, dan memakai rugi gas buang saja mengabaikan rugi lain. Panas gas buang dibagi panas bahan bakar adalah persen rugi, bukan efisiensi. Perbandingan suhu tidak memperhitungkan massa dan kalor jenis bahan."
  },
  {
   "type": "theory",
   "q": "Panduan menganjurkan pemasangan pengendali tekanan tungku untuk menjaga tekanan di dalam tungku sedikit positif, karena …",
   "opts": [
    "tekanan positif menaikkan suhu nyala api secara langsung",
    "tekanan negatif mengisap udara dingin lewat celah sehingga rasio udara-bahan bakar terganggu dan pemanasan tidak merata",
    "tekanan positif mengurangi kebutuhan refraktori di dinding tungku",
    "tekanan negatif membuat gas buang keluar lewat pintu dan membahayakan operator"
   ],
   "a": 1,
   "explain": "Bila tekanan di dalam tungku negatif, udara dingin masuk lewat celah dan bukaan, tidak terukur oleh pengendali, sehingga rasio udara-bahan bakar terganggu dan logam bisa tidak mencapai suhu yang diinginkan atau suhunya tidak merata. Tekanan positif tidak menaikkan suhu nyala secara langsung dan tidak mengurangi kebutuhan refraktori. Gas keluar lewat pintu justru terjadi bila tekanan terlalu positif, bukan negatif."
  },
  {
   "type": "theory",
   "q": "Keunggulan coating keramik emisivitas tinggi dibanding permukaan refraktori biasa menurut panduan adalah …",
   "opts": [
    "emisivitasnya naik sedikit saat suhu naik, sedangkan emisivitas refraktori biasa turun",
    "coating keramik menurunkan suhu dalam tungku sehingga oksidasi berkurang",
    "coating keramik menggantikan fungsi isolasi sehingga dinding dapat dibuat tipis",
    "coating keramik hanya bertahan sampai 600 °C sehingga cocok untuk tungku anil"
   ],
   "a": 0,
   "explain": "Emisivitas refraktori biasa menurun saat suhu naik, sedangkan emisivitas coating keramik justru naik sedikit; karena itu perpindahan panas ke bahan lebih cepat dan merata, serta umur refraktori lebih panjang. Coating ini tahan lama sampai sekitar 1.350 °C, bukan 600 °C. Coating tidak dimaksudkan menurunkan suhu tungku, dan tidak menggantikan fungsi isolasi dinding."
  }
 ],
 "4F.34": [
  {
   "type": "theory",
   "q": "Menurut panduan, pihak di fasilitas yang bertanggung jawab atas kinerja keselamatan dan perlu diajak berdiskusi oleh auditor sebelum masuk area berisiko adalah …",
   "opts": [
    "manajer atau petugas keselamatan (K3) fasilitas",
    "bagian pembelian bahan baku",
    "petugas keamanan di gerbang masuk",
    "bagian pemasaran dan penjualan"
   ],
   "a": 0,
   "explain": "Panduan menyatakan manajer atau spesialis keselamatan bertanggung jawab memastikan kinerja keselamatan di pabrik, sehingga auditor harus berdiskusi dengan mereka untuk menetapkan praktik kerja aman. Bagian pembelian dan pemasaran tidak memegang informasi bahaya proses. Petugas keamanan gerbang mengatur akses masuk, tetapi bukan pihak yang menilai bahaya listrik, kimia, atau bejana tekan."
  },
  {
   "type": "theory",
   "q": "Dua penyebab kecelakaan listrik yang disebut panduan adalah …",
   "opts": [
    "korsleting lampu dan baterai bocor",
    "sambaran petir dan banjir",
    "sengatan listrik dan busur api (arc flash)",
    "getaran motor dan bising trafo"
   ],
   "a": 2,
   "explain": "Panduan menyebut kecelakaan listrik dapat terjadi karena sengatan listrik (electric shock) atau busur api (arc flash). Korsleting lampu dan baterai bocor adalah kejadian khusus yang tidak disebut. Petir dan banjir adalah bahaya alam. Getaran motor dan bising trafo adalah gejala kondisi peralatan, bukan penyebab kecelakaan listrik yang dibahas."
  },
  {
   "type": "theory",
   "q": "Pakaian kerja untuk pekerjaan listrik menurut panduan harus …",
   "opts": [
    "berbahan sintetis tipis agar tidak gerah",
    "berbahan tahan busur api dan tidak mudah terbakar, non-konduktif, berlengan dan bercelana panjang",
    "berwarna terang tanpa persyaratan bahan",
    "berlengan pendek agar tangan leluasa bergerak"
   ],
   "a": 1,
   "explain": "Panduan meminta pakaian dari bahan tahan busur api dan tidak mudah terbakar (arc-rated, flame-resistant), bersifat non-konduktif, dengan lengan dan celana panjang. Bahan sintetis tipis berbahaya karena dapat meleleh dan menempel di kulit saat busur api. Warna terang tidak menggantikan syarat bahan, dan lengan pendek membuat kulit terpapar panas busur."
  },
  {
   "type": "theory",
   "q": "Auditor tidak memakai bahan kimia, tetapi dapat memasuki area penanganan bahan kimia. Menurut panduan, cara praktis auditor mengenali bahayanya adalah …",
   "opts": [
    "menghafal rumus struktur semua bahan di pabrik",
    "mencium bau bahan untuk menebak jenisnya",
    "menanyakan harga bahan kepada bagian pembelian",
    "membaca label dan piktogram bahaya GHS pada kemasan"
   ],
   "a": 3,
   "explain": "Panduan mengakui bahwa mengenali bahan kimia dari nama dan strukturnya membutuhkan pengetahuan lanjut dan pelatihan panjang, sehingga auditor cukup mengenali bahaya dari label (piktogram GHS) untuk memilih APD yang tepat. Menghafal rumus tidak praktis. Mencium bau bahan justru berbahaya karena dapat menghirup zat beracun. Harga bahan tidak memberi informasi bahaya."
  },
  {
   "type": "theory",
   "q": "Menurut panduan, penyebab umum kecelakaan ledakan bejana tekan adalah …",
   "opts": [
    "suhu ruang di sekitar bejana terlalu rendah",
    "warna cat bejana yang tidak sesuai standar",
    "operasi pada kondisi tekanan berlebih",
    "jarak antarbejana yang terlalu jauh"
   ],
   "a": 2,
   "explain": "Panduan menyebut penyebab umum ledakan bejana tekan adalah operasi pada kondisi tekanan berlebih (overpressure). Karena itu usulan hemat yang mengubah kondisi operasi harus memeriksa batas tekanan. Suhu ruang rendah, warna cat, dan jarak antarbejana tidak disebut sebagai penyebab umum dan tidak berkaitan langsung dengan kegagalan akibat tekanan."
  },
  {
   "type": "theory",
   "q": "Dalam pengendalian bahaya jatuh menurut panduan, alat penahan jatuh seperti harness dan lanyard ditempatkan sebagai …",
   "opts": [
    "pertahanan terakhir setelah upaya menghindari dan mencegah bahaya jatuh",
    "langkah pertama sebelum pekerjaan dinilai",
    "pengganti pagar pengaman permanen",
    "perlengkapan pilihan yang dipakai bila cuaca cerah"
   ],
   "a": 0,
   "explain": "Panduan menyusun pengendalian berjenjang: pertama tinjau dan cari alternatif agar pekerjaan dilakukan dari tanah; kedua bila bahaya tidak bisa dihilangkan, pasang tangga, pagar, penghalang, dan pembatas gerak; ketiga sebagai pertahanan terakhir pakai harness, lanyard, peredam kejut, tali hidup, dan angkur. Harness bukan langkah pertama, bukan pengganti pagar, dan bukan perlengkapan pilihan."
  }
 ],
 "5F.01": [
  {
   "type": "theory",
   "q": "Prinsip dasar M&V menurut IPMVP: penghematan tidak dapat diukur langsung, melainkan dihitung dari …",
   "opts": [
    "Tagihan bulan ini dikurangi tagihan bulan lalu",
    "Energi baseline yang disesuaikan ke kondisi periode pelaporan, dikurangi energi periode pelaporan",
    "Daya nameplate lama dikurangi daya nameplate baru",
    "Estimasi vendor"
   ],
   "a": 1,
   "explain": "Penghematan = (Energi baseline ± penyesuaian) − Energi periode pelaporan. Penyesuaian membawa baseline ke kondisi periode pelaporan (produksi, cuaca), sehingga yang dibandingkan adil."
  },
  {
   "type": "theory",
   "q": "Opsi IPMVP yang mengukur seluruh fasilitas lewat meter utama dan regresi terhadap variabel relevan adalah …",
   "opts": [
    "Opsi A",
    "Opsi B",
    "Opsi C",
    "Opsi D"
   ],
   "a": 2,
   "explain": "IPMVP Option C: Whole Facility, cocok bila penghematan diharapkan di atas sekitar 10% konsumsi total sehingga terlihat di meter utama. Option A dan B adalah retrofit isolation (mengukur sistem yang diubah saja), Option D simulasi terkalibrasi."
  },
  {
   "type": "theory",
   "q": "Mengganti 2.000 lampu dengan LED di gedung yang konsumsinya didominasi AC. Opsi M&V yang paling efisien biaya …",
   "opts": [
    "Opsi C karena mudah",
    "Opsi A: ukur daya lampu sebelum/sesudah, estimasi jam nyala dengan justifikasi",
    "Opsi D",
    "Tidak perlu M&V"
   ],
   "a": 1,
   "explain": "Penghematan lampu kecil dibanding total gedung sehingga tidak terlihat di meter utama (Option C tidak sensitif). Option A mengukur parameter kunci (daya) dan mengestimasi jam nyala; bila jam nyala juga diukur dengan logger, itu Option B."
  },
  {
   "type": "theory",
   "q": "Opsi D (calibrated simulation) dipilih ketika …",
   "opts": [
    "Data baseline tidak ada, misalnya gedung baru, atau ada banyak EPIA yang saling berinteraksi",
    "Penghematan sangat besar",
    "Klien tidak mau membayar meter",
    "Semua kasus"
   ],
   "a": 0,
   "explain": "Option D memakai model simulasi bangunan yang dikalibrasi dengan data aktual; tepat untuk bangunan baru tanpa baseline atau saat efek EPIA tidak bisa dipisahkan."
  },
  {
   "type": "theory",
   "q": "Efek interaktif (interactive effects) dalam penetapan batas pengukuran adalah …",
   "opts": [
    "Interaksi antar auditor",
    "Dampak EPIA pada sistem di luar batas pengukuran, misalnya LED mengurangi beban AC",
    "Interaksi tarif",
    "Efek cuaca"
   ],
   "a": 1,
   "explain": "Jika batas pengukuran hanya pencahayaan, penghematan AC akibat lampu lebih dingin berada di luar batas; harus diestimasi atau batas diperluas. Rencana M&V harus menyatakan bagaimana efek interaktif ditangani."
  }
 ],
 "5F.02": [
  {
   "type": "theory",
   "q": "Variabel independen (relevan) dalam model baseline adalah …",
   "opts": [
    "Faktor yang jarang berubah seperti luas gedung",
    "Faktor yang berubah rutin dan memengaruhi konsumsi, misalnya produksi, hari derajat pendinginan (CDD), okupansi",
    "Harga energi",
    "Nama operator"
   ],
   "a": 1,
   "explain": "Variabel independen dipakai untuk penyesuaian rutin. Faktor statis (luas, jenis peralatan, jadwal tetap) tidak masuk model tetapi dipantau; jika berubah, perlu penyesuaian non-rutin."
  },
  {
   "type": "theory",
   "q": "Hari derajat pendinginan (CDD) dihitung dari …",
   "opts": [
    "Jumlah hari hujan",
    "Selisih suhu rata-rata harian terhadap suhu dasar (misal 18 atau 24 °C) yang positif, dijumlahkan per periode",
    "Jam operasi AC",
    "Jumlah unit AC"
   ],
   "a": 1,
   "explain": "CDD = Σ max(0, T_rata-rata harian − T_dasar). Makin panas periode, makin besar CDD, makin besar energi pendinginan. Suhu dasar dipilih yang memberi korelasi terbaik."
  },
  {
   "type": "theory",
   "q": "EnPI yang tepat untuk EPIA penggantian chiller gedung adalah …",
   "opts": [
    "kWh total gedung per karyawan",
    "kWh chiller per TR-jam atau kW/TR, dinormalisasi terhadap CDD dan okupansi",
    "Jumlah AC",
    "Tagihan"
   ],
   "a": 1,
   "explain": "EnPI harus sensitif terhadap EPIA dan ternormalisasi terhadap variabel relevan. kW/TR langsung menggambarkan kinerja chiller; kWh gedung per karyawan terlalu kasar."
  }
 ],
 "5F.03": [
  {
   "type": "theory",
   "q": "Periode baseline yang baik sebaiknya …",
   "opts": [
    "Sependek mungkin",
    "Mencakup satu siklus operasi penuh, biasanya 12 bulan, dan mewakili seluruh rentang variabel relevan",
    "Hanya bulan dengan konsumsi tertinggi",
    "Dipilih setelah EPIA dipasang"
   ],
   "a": 1,
   "explain": "Baseline harus menangkap variasi musiman dan operasi normal sebelum EPIA. Periode pendek menghasilkan model yang tidak mewakili kondisi periode pelaporan."
  },
  {
   "type": "theory",
   "q": "Model regresi baseline dianggap memadai menurut acuan umum (ASHRAE Guideline 14) bila …",
   "opts": [
    "R² ≥ 0,75 dan CV(RMSE) ≤ 20% untuk data bulanan, serta koefisien signifikan (t-stat ≥ 2)",
    "R² ≥ 0,2",
    "Jumlah data ≥ 3 titik",
    "Garis terlihat lurus"
   ],
   "a": 0,
   "explain": "R² menunjukkan porsi variasi yang dijelaskan model; CV(RMSE) menunjukkan besar galat relatif; t-stat menguji apakah koefisien berbeda nyata dari nol. Model buruk membuat penghematan tenggelam dalam galat."
  },
  {
   "type": "theory",
   "q": "Model baseline: E = 120.000 + 85·P kWh/bulan, dengan P produksi (ton). Arti koefisien 120.000 …",
   "opts": [
    "Energi per ton",
    "Beban dasar (fixed) per bulan yang tidak bergantung produksi",
    "Penghematan",
    "Galat model"
   ],
   "a": 1,
   "explain": "Intersep adalah konsumsi saat produksi nol: pencahayaan, AC kantor, utilitas siaga. Kemiringan 85 kWh/ton adalah energi variabel per unit produk."
  },
  {
   "type": "theory",
   "q": "CV(RMSE) adalah …",
   "opts": [
    "Koefisien korelasi",
    "Akar galat kuadrat rata-rata dibagi rata-rata konsumsi, dinyatakan dalam persen; makin kecil makin baik",
    "Jumlah variabel",
    "Koefisien regresi"
   ],
   "a": 1,
   "explain": "CV(RMSE) menormalkan galat model terhadap rata-rata data sehingga bisa dibandingkan antar kasus. Acuan: ≤ 20% untuk data bulanan, ≤ 30% untuk data jam."
  }
 ],
 "5F.04": [
  {
   "type": "theory",
   "q": "Rencana M&V yang lengkap minimal memuat …",
   "opts": [
    "Hanya nama alat ukur",
    "Deskripsi EPIA, opsi dan batas pengukuran, periode dan data baseline, periode pelaporan, dasar penyesuaian, prosedur analisis, spesifikasi alat dan kalibrasi, tanggung jawab, ketidakpastian, anggaran, format laporan",
    "Target penghematan saja",
    "Jadwal rapat"
   ],
   "a": 1,
   "explain": "IPMVP merinci isi rencana M&V. Rencana disepakati sebelum EPIA dipasang supaya tidak ada perdebatan metode saat hasil keluar."
  },
  {
   "type": "theory",
   "q": "Mengapa rencana M&V harus disetujui sebelum EPIA dipasang?",
   "opts": [
    "Agar vendor bisa dibayar",
    "Karena baseline hanya bisa diukur sebelum perubahan; setelah dipasang, kondisi lama tidak bisa diulang",
    "Tidak harus",
    "Agar ada tanda tangan"
   ],
   "a": 1,
   "explain": "Begitu EPIA terpasang, data kondisi sebelum hilang selamanya. Tanpa baseline terukur, penghematan hanya bisa diestimasi dan diperdebatkan."
  }
 ],
 "5F.05": [
  {
   "type": "theory",
   "q": "Data logger periode pelaporan kehilangan data 3 hari karena baterai habis. Tindakan yang benar …",
   "opts": [
    "Mengisi dengan nol",
    "Mendokumentasikan, mengisi dengan metode yang ditetapkan rencana (misal interpolasi atau model) dan menyebut dampaknya pada ketidakpastian",
    "Mengabaikan dan melanjutkan",
    "Mengulang seluruh periode"
   ],
   "a": 1,
   "explain": "Penanganan data hilang harus transparan dan konsisten dengan rencana M&V. Nol akan membesarkan penghematan palsu; dokumentasi menjaga kredibilitas."
  },
  {
   "type": "theory",
   "q": "Alat ukur energi untuk M&V kontrak ESCO sebaiknya memiliki …",
   "opts": [
    "Akurasi yang sesuai dengan besar penghematan yang diklaim dan kalibrasi tertelusur",
    "Harga termurah",
    "Tampilan besar",
    "Merek sama dengan PLN"
   ],
   "a": 0,
   "explain": "Jika penghematan 8% diukur dengan meter berakurasi ±5%, hasilnya tidak bermakna. Pilih akurasi yang membuat ketidakpastian jauh lebih kecil dari penghematan."
  }
 ],
 "5F.06": [
  {
   "type": "theory",
   "q": "Baseline tersesuaikan bulan Juli 980.000 kWh, konsumsi aktual Juli 850.000 kWh. Penghematan Juli …",
   "opts": [
    "130.000 kWh",
    "−130.000 kWh",
    "1.830.000 kWh",
    "Tidak bisa dihitung"
   ],
   "a": 0,
   "explain": "Penghematan = baseline tersesuaikan − aktual = 980.000 − 850.000 = 130.000 kWh. Baseline tersesuaikan adalah hasil model baseline yang dimasukkan variabel relevan bulan Juli."
  },
  {
   "type": "theory",
   "q": "Penyesuaian non-rutin (non-routine adjustment) diperlukan ketika …",
   "opts": [
    "Produksi bulanan berubah",
    "Faktor statis berubah, misalnya penambahan lini produksi, perubahan luas ber-AC, atau jam operasi permanen",
    "Cuaca berubah",
    "Setiap bulan"
   ],
   "a": 1,
   "explain": "Perubahan produksi dan cuaca ditangani penyesuaian rutin lewat variabel model. Perubahan faktor statis berada di luar model dan harus dihitung terpisah, didokumentasikan, dan disepakati."
  },
  {
   "type": "theory",
   "q": "Verifikasi operasional (operational verification) EPIA berarti …",
   "opts": [
    "Menghitung penghematan",
    "Memastikan EPIA terpasang, berfungsi, dan beroperasi sesuai desain sebelum penghematan diklaim, misalnya VSD benar-benar memodulasi putaran",
    "Mengecek tagihan",
    "Menandatangani kontrak"
   ],
   "a": 1,
   "explain": "Banyak EPIA \"terpasang tapi di-bypass\". Verifikasi operasional (inspeksi, uji fungsi, pengukuran singkat) adalah langkah wajib sebelum analisis."
  },
  {
   "type": "theory",
   "q": "Pabrik memasang VSD pada kompresor. Baseline kWh = 40.000 + 2,5·m³ udara/bulan. Bulan pelaporan: 900.000 m³, aktual 2.000.000 kWh. Penghematan …",
   "opts": [
    "290.000 kWh",
    "250.000 kWh",
    "2.290.000 kWh",
    "0"
   ],
   "a": 0,
   "explain": "Baseline tersesuaikan = 40.000 + 2,5 × 900.000 = 2.290.000 kWh. Penghematan = 2.290.000 − 2.000.000 = 290.000 kWh."
  }
 ],
 "5F.07": [
  {
   "type": "theory",
   "q": "Ketidakpastian penghematan bersumber dari …",
   "opts": [
    "Hanya alat ukur",
    "Kesalahan pengukuran, kesalahan model (regresi), dan sampling",
    "Hanya cuaca",
    "Tidak ada ketidakpastian"
   ],
   "a": 1,
   "explain": "IPMVP mengakui tiga sumber: instrumen, pemodelan, dan sampling. Laporan yang baik menyatakan penghematan sebagai nilai dengan rentang keyakinan, misalnya 12% ± 3% pada tingkat keyakinan 80%."
  },
  {
   "type": "theory",
   "q": "Penghematan terukur jauh di bawah rencana. Kaji ulang yang benar dimulai dari …",
   "opts": [
    "Menyalahkan klien",
    "Memeriksa verifikasi operasional EPIA, perubahan faktor statis, kualitas data, dan validitas model baseline",
    "Mengubah baseline agar hasil sesuai target",
    "Menghentikan pelaporan"
   ],
   "a": 1,
   "explain": "Urutan: apakah EPIA beroperasi, apakah ada perubahan non-rutin yang belum disesuaikan, apakah data lengkap, apakah model masih valid. Mengubah baseline tanpa dasar adalah pelanggaran integritas."
  }
 ],
 "5F.08": [
  {
   "type": "theory",
   "q": "Laporan M&V yang baik memungkinkan pihak ketiga …",
   "opts": [
    "Membaca ringkasan saja",
    "Mereproduksi perhitungan penghematan dari data, model, dan penyesuaian yang didokumentasikan",
    "Mengganti opsi",
    "Menghapus data"
   ],
   "a": 1,
   "explain": "Transparansi adalah inti M&V: data mentah, model, koefisien, penyesuaian, dan asumsi disertakan agar hasil dapat diaudit, terutama pada kontrak berbasis kinerja."
  },
  {
   "type": "theory",
   "q": "Selain kWh, laporan M&V biasanya juga menyatakan penghematan dalam …",
   "opts": [
    "Rupiah dengan tarif yang disepakati dan emisi CO₂ dengan faktor emisi grid",
    "Jumlah lampu",
    "Luas gedung",
    "Jumlah karyawan"
   ],
   "a": 0,
   "explain": "Penghematan finansial memakai tarif yang disepakati di rencana (bukan tarif aktual yang berubah-ubah, kecuali disepakati), dan emisi memakai faktor emisi grid resmi (tCO₂/MWh)."
  }
 ],
 "6F.01": [
  {
   "type": "theory",
   "q": "Formulir yang diisi peserta untuk menilai dirinya sendiri K atau BK per elemen kompetensi sebelum asesmen adalah …",
   "opts": [
    "FR.APL.01",
    "FR.APL.02",
    "FR.AK.04",
    "FR.IA.05"
   ],
   "a": 1,
   "explain": "FR.APL.02 adalah asesmen mandiri: peserta menilai tiap kriteria unjuk kerja dan menyebut bukti. FR.APL.01 adalah permohonan sertifikasi, FR.AK.04 formulir banding, FR.IA.05 instrumen tes tulis pilihan ganda."
  },
  {
   "type": "theory",
   "q": "Aturan bukti VATM dalam asesmen BNSP terdiri dari …",
   "opts": [
    "Valid, akurat, teratur, murah",
    "Valid, asli, terkini, memadai",
    "Verifikasi, analisis, tes, monitoring",
    "Visual, audio, teks, model"
   ],
   "a": 1,
   "explain": "Bukti harus valid (berhubungan langsung dengan KUK), asli (hasil kerja peserta), terkini (masih relevan), dan memadai (cukup menutupi seluruh elemen). Keempatnya diperiksa asesor sebelum memutuskan."
  },
  {
   "type": "theory",
   "q": "Keputusan asesmen kompetensi BNSP dinyatakan sebagai …",
   "opts": [
    "Nilai angka 0–100",
    "Lulus atau gagal secara keseluruhan",
    "Kompeten (K) atau Belum Kompeten (BK) untuk tiap unit kompetensi",
    "Peringkat A, B, C"
   ],
   "a": 2,
   "explain": "Asesor memutuskan per unit kompetensi berdasarkan bukti. Sertifikat terbit bila seluruh unit kompetensi skema tersebut dinyatakan K; unit yang BK dapat diulang tanpa mengulang semuanya."
  },
  {
   "type": "theory",
   "q": "Masa berlaku sertifikat kompetensi BNSP pada umumnya …",
   "opts": [
    "1 tahun",
    "3 tahun",
    "5 tahun",
    "Seumur hidup"
   ],
   "a": 1,
   "explain": "Sertifikat kompetensi BNSP umumnya berlaku 3 tahun, dengan surveilans berkala oleh LSP dan resertifikasi menjelang habis masa berlaku."
  },
  {
   "type": "theory",
   "q": "Metode uji yang paling tepat untuk membuktikan unit \"Menyusun Laporan Audit Energi\" adalah …",
   "opts": [
    "Tes tulis pilihan ganda saja",
    "Verifikasi portofolio laporan audit yang disusun peserta, didukung wawancara",
    "Tes lisan tentang definisi",
    "Observasi memasang alat ukur"
   ],
   "a": 1,
   "explain": "Bukti paling valid untuk unit penyusunan laporan adalah laporan nyata yang dikerjakan peserta (portofolio), lalu asesor menggali perannya lewat wawancara. Tes tulis hanya bukti pendukung."
  },
  {
   "type": "theory",
   "q": "Sebelum asesmen dimulai, asesor dan peserta menandatangani persetujuan asesmen dan kerahasiaan pada formulir …",
   "opts": [
    "FR.AK.01",
    "FR.AK.03",
    "FR.IA.08",
    "FR.APL.01"
   ],
   "a": 0,
   "explain": "FR.AK.01 memuat persetujuan asesmen: tujuan, metode, kerahasiaan, dan hak banding. FR.AK.03 adalah umpan balik, FR.IA.08 ceklis verifikasi portofolio, FR.APL.01 permohonan."
  },
  {
   "type": "theory",
   "q": "Jika peserta dinyatakan BK pada satu unit, langkah yang tepat adalah …",
   "opts": [
    "Mengulang seluruh skema dari awal",
    "Meminta umpan balik unit dan elemen mana yang kurang, lalu mengulang bagian itu pada jadwal berikutnya",
    "Mengajukan banding tanpa alasan",
    "Mendaftar ke LSP lain dengan skema sama"
   ],
   "a": 1,
   "explain": "Keputusan BK disertai umpan balik (FR.AK.03). Peserta melengkapi bukti atau kompetensi pada unit yang kurang dan mengikuti asesmen ulang untuk unit itu saja. Banding hanya jika proses asesmen dinilai tidak adil."
  },
  {
   "type": "theory",
   "q": "Persyaratan dasar skema Manajer Energi di LSP Energi mencakup, antara lain …",
   "opts": [
    "Ijazah S2 dan surat rekomendasi direksi",
    "KTP, CV, pas foto, bukti pengalaman di bidang energi sesuai jenjang pendidikan, dan sertifikat pelatihan Manajer Energi",
    "Hanya sertifikat pelatihan",
    "Hanya surat keterangan kerja"
   ],
   "a": 1,
   "explain": "Persyaratan dasar: identitas, CV, pas foto, pengalaman 1 tahun sebagai manajer energi atau pengalaman di bidang energi 3–7 tahun sesuai pendidikan (S1 3 tahun, D3 5 tahun, SMA/SMK 7 tahun), dan sertifikat pelatihan Manajer Energi."
  }
 ]
};
