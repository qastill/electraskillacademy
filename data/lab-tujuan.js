/* Isi tombol "Materi apa ini?" di halaman Praktik (praktik-deck.js).
 *
 * Satu baris per lab: [yang dipelajari, yang dikuasai]. Dibaca sebagai
 * "Kalau kamu mau belajar tentang <a> dan menguasai <b>, pelajari ini."
 * Kunci = kode lab. Lab yang sama di beberapa Academy cukup ditulis sekali
 * tanpa awalan 'vlab-' atau akhiran '-s<nomor>' (lihat esaLabTujuan).
 * tests/praktik-hint.test.mjs memastikan setiap lab di setiap peran punya isi.
 */
window.LAB_TUJUAN = {
  // Instalasi & panel
  'wlab-inst-1f-pe': ['instalasi listrik 1 fasa di rumah dan gedung', 'cara merangkai MCB, saklar, lampu, stop kontak, dan pembumian'],
  'volta-kwh': ['sambungan listrik dari kWh meter ke rumah', 'urutan terminal masuk dan keluar kWh meter 1 fasa'],
  'volta-soket': ['pemasangan stop kontak yang aman', 'sambungan fasa, netral, dan kabel PE ke rel pembumian'],
  'volta-mcb1': ['pengaman instalasi 1 fasa', 'letak MCB di sisi fasa dan cara mengujinya'],
  'volta-rumah': ['instalasi rumah secara utuh', 'cara menyatukan kWh meter, MCB, lampu, saklar, dan stop kontak'],
  'volta-tukar': ['satu lampu yang dikendalikan dari dua tempat', 'pengawatan dua saklar tukar untuk tangga atau kamar hotel'],
  'volta-silang': ['satu lampu yang dikendalikan dari tiga tempat', 'letak saklar silang di antara dua saklar tukar'],
  'conduit-fill': ['pemilihan pipa konduit untuk kabel', 'batas isi konduit supaya kabel mudah ditarik dan tidak panas'],
  'cable-pulling': ['penarikan kabel di jalur panjang dan berbelok', 'perhitungan gaya tarik dan tekanan di tikungan supaya kabel tidak rusak'],
  'max-demand': ['beban puncak sebuah instalasi', 'cara memakai faktor diversitas untuk menentukan daya terpasang'],
  'cs-iec-60364': ['ukuran kabel menurut IEC 60364-5-52', 'pemilihan luas penampang dari arus, cara pasang, dan suhu'],
  'es-pa5': ['hubungan arus beban, rating pengaman, dan kemampuan kabel', 'urutan Ib, In, lalu Iz sampai susut tegangan memenuhi batas'],
  'es-pa4': ['desain pencahayaan ruangan', 'metode lumen untuk menghitung jumlah armatur dan W/m²'],
  'panel-schedule': ['pembagian beban di panel 3 fasa', 'cara menyeimbangkan fasa R, S, T dan membaca tabel beban panel'],
  'wlab-panel-mdp': ['susunan panel distribusi', 'rangkaian dari incoming, MCCB utama, busbar, sampai MCB per grup'],
  'wlab-mdp-sdp': ['distribusi listrik bertingkat di gedung', 'hubungan panel utama MDP dengan panel cabang SDP'],
  'wlab-ats': ['perpindahan otomatis dari PLN ke genset', 'rangkaian ATS dua kontaktor yang tidak boleh masuk bersamaan'],
  'boq-panel': ['penawaran harga panel listrik', 'penyusunan daftar material (BoQ) sampai harga jual'],
  'es-t9': ['penawaran teknis kelistrikan', 'pemilihan kabel dan trafo yang benar sebelum menyusun harga'],

  // Wiring Trainer per bidang
  'wiring-s1': ['instalasi bangunan dari dasar', 'rangkaian lampu, saklar tukar, MCB, stop kontak, dan kWh meter'],
  'wiring-s2': ['pengawatan motor industri', 'sambungan motor 3 fasa, kontaktor, serta hubungan bintang dan segitiga'],
  'wiring-s3': ['pengawatan di jaringan distribusi', 'sambungan gardu 20 kV, kWh meter, dan proteksi 1 fasa'],
  'wiring-s6': ['titik ukur energi di lapangan', 'rangkaian MCB, kWh meter, dan kontaktor yang ditemui auditor'],
  'wiring-s10': ['pengawatan PLTS', 'string seri, combiner paralel, sampai PLTS on-grid lengkap'],
  'wiring-s12': ['pengawatan charger dan baterai kendaraan listrik', 'sambungan charger AC berarde, baterai paralel, dan BMS'],
  'wiring-s13': ['kelistrikan pembangkit listrik tenaga sampah', 'hubungan bintang, kendali kontaktor, dan gardu 20 kV'],
  'wiring-s14': ['sistem daya DC untuk hidrogen', 'jalur baterai lewat BMS ke inverter beserta pengamannya'],
  'wiring-s15': ['penyusunan pack baterai', 'sambungan seri, paralel, dan jalur daya lewat BMS'],
  'wiring-s16': ['kendali motor sebelum masuk ke PLC', 'rangkaian kontaktor serta hubungan bintang dan segitiga'],

  // Motor
  'bengkel-motor': ['kendali motor dari nol sampai panel lengkap', 'perakitan rangkaian daya dan kontrol terminal demi terminal'],
  'volta-motor3': ['sambungan motor 3 fasa', 'jalur L1, L2, L3 lewat MCB ke terminal U, V, W'],
  'volta-dol': ['cara kerja kontaktor', 'kendali motor lewat tombol dan kumparan kontaktor'],
  'wlab-dol-control': ['starter motor langsung (DOL)', 'rangkaian daya dan kontrol dengan overload dan tombol darurat'],
  'wlab-star-delta': ['starter bintang-segitiga', 'rangkaian tiga kontaktor yang menurunkan arus start motor'],
  'wlab-fwd-rev': ['pembalikan arah putar motor', 'penukaran dua fasa dengan dua kontaktor yang saling mengunci'],
  'es-t2': ['pilihan cara menjalankan motor', 'perbandingan DOL, bintang-segitiga, soft starter, dan VFD'],
  'wlab-vfd-motor': ['pengaturan kecepatan motor dengan VFD', 'sambungan masukan, keluaran, dan sinyal RUN pada VFD'],
  'machines': ['transformator, motor, dan generator', 'karakteristik dan pengaturan mesin listrik AC dan DC'],
  'power-elec': ['pengubahan daya listrik dengan semikonduktor', 'cara kerja penyearah terkendali, chopper, dan inverter'],

  // Pengukuran & kualitas daya
  'measure': ['pengukuran besaran listrik yang teliti', 'pengukuran resistansi, induktansi, kapasitansi, dan daya'],
  'wlab-power-monitor': ['pemantauan daya 3 fasa', 'pemasangan power analyzer: tegangan paralel, arus lewat CT'],
  'harmonics-thd': ['harmonik dan bentuk gelombang yang cacat', 'pembacaan spektrum dan nilai THD'],
  'capbank': ['perbaikan faktor daya', 'perhitungan kVAR per step dan perakitan panel kapasitor bank'],

  // Proteksi & keselamatan
  'bengkel-proteksi': ['proteksi panel hubung bagi', 'pemilihan dan pengujian MCB, sekring, RCD, MCCB, dan relai'],
  'protection-coord': ['koordinasi antar pengaman', 'pemeriksaan selektivitas supaya hanya pengaman terdekat yang trip'],
  'wlab-ocr-gfr': ['proteksi arus lebih di gardu 20 kV', 'sambungan CT, relai OCR/GFR, sampai koil trip PMT'],
  'es-t4': ['setelan relai arus lebih', 'pengaturan pickup dan TMS untuk mendapat waktu trip yang tepat'],
  'wlab-diff-87t': ['proteksi diferensial trafo daya', 'rangkaian CT dua sisi ke relai 87T dan sinyal trip'],
  'wlab-tns-3f': ['sistem pembumian TN-S 3 fasa', 'pemisahan netral dan PE serta bonding semua bodi logam'],
  'wlab-earthing': ['perlindungan dari sengatan listrik', 'pembumian bodi peralatan dan cara kerja RCD 30 mA'],
  'es-t8': ['prosedur LOTO sebelum pemeliharaan', 'urutan mengunci dan memberi label sumber energi'],
  'loto-sequence': ['prosedur Lock-Out Tag-Out', 'urutan langkah LOTO yang benar tanpa ada yang terlewat'],
  'arc-flash': ['bahaya busur api di panel', 'perhitungan energi insiden dan jarak aman'],

  // Distribusi, transmisi, studi sistem
  'wlab-gardu-distribusi': ['gardu distribusi 20 kV ke 400 V', 'rangkaian LBS, trafo distribusi, dan panel tegangan rendah'],
  'volta-dist-trafo': ['alur listrik di gardu distribusi', 'urutan sumber 20 kV, LBS, trafo, lalu beban'],
  'es-t3': ['gangguan di penyulang 20 kV', 'cara mengisolasi gangguan dan memulihkan pasokan lewat tie-switch'],
  'feeder-restore': ['pemulihan pelanggan saat penyulang terganggu', 'manuver sectionalizer dan tie-switch dengan urutan yang benar'],
  'wlab-gardu-induk': ['gardu induk 150/20 kV', 'susunan PMT, trafo daya, busbar, dan penyulang'],
  'manuver-sutet': ['pembebasan tegangan saluran 150 kV', 'urutan manuver yang aman sebelum pemeliharaan'],
  'power-sys': ['analisis jaringan tenaga listrik', 'parameter saluran, aliran daya, dan arus hubung singkat'],
  'loadflow': ['aliran daya di jaringan listrik', 'penyusunan bus dan saluran serta pembacaan tegangan dan bebannya'],
  'aliran-daya': ['metode hitung aliran daya', 'perbandingan Newton-Raphson, Gauss-Seidel, dan aliran daya DC'],
  'es-pa2': ['susut tegangan dan hubung singkat jaringan radial', 'perhitungan dari sumber, trafo, kabel, sampai bus beban'],
  'es-pa6': ['aliran daya di jaringan bertautan', 'pengaruh reaktansi saluran terhadap pembagian daya'],

  // Pembangkitan & perencanaan
  'gen-sinkron': ['sinkronisasi generator ke jaringan', 'penyetelan governor dan AVR serta saat tepat menutup PMT'],
  'wlab-gen-sync': ['rangkaian paralel generator', 'sambungan sensing tegangan, relai check-sync, dan PMT generator'],
  'ed-uc': ['pembagian beban antar pembangkit', 'pemilihan unit yang menyala supaya biaya paling murah'],
  'es-t7': ['urutan pembangkit termurah', 'pembagian beban menurut biaya marjinal'],
  'dispatch-unit': ['economic dispatch dan unit commitment', 'iterasi lambda dan perhitungan rugi transmisi'],
  'es-pa8': ['cara kerja pasar listrik', 'merit order dan harga marginal tiap jam'],
  'es-pa7': ['operasi sistem hibrida selama 24 jam', 'jadwal EBT, baterai, dan termal dengan biaya terendah'],
  'es-pa1': ['perancangan microgrid hibrida', 'penentuan ukuran PV, baterai, dan genset dari NPC dan COE'],
  'prakiraan-beban': ['prakiraan kebutuhan listrik jangka panjang', 'metode tren, ekonometri, dan skenario beban puncak'],
  'world-electricity': ['peta pembangkit listrik dunia', 'perbandingan kapasitas dan bahan bakar antar negara'],
  'es-pa10': ['kondisi kelistrikan Indonesia', 'pembacaan kapasitas per sistem dan bauran energinya'],

  // Data & otomasi
  'es-t5': ['peramalan beban dan susut non-teknis', 'regresi linear dan pengenalan pola pemakaian yang janggal'],
  'regression-trend': ['membaca tren dari data', 'garis regresi, nilai R², dan proyeksinya'],
  'anomaly-zscore': ['pencarian data yang janggal', 'penentuan ambang z-score pada profil beban'],
  'wlab-smart-metering': ['meter pintar dan pengiriman datanya', 'pemisahan jalur daya dan jalur data RS485/Modbus'],
  'dsp': ['pengolahan sinyal digital', 'analisis sinyal diskrit dan perancangan filter'],
  'es-t16': ['program ladder pertama', 'rangkaian start/stop dengan pengunci di PLC'],
  'wlab-plc-io': ['sambungan masukan dan keluaran PLC', 'pengawatan tombol, common, dan beban ke modul I/O'],
  'wlab-mcc-plc': ['kendali motor lewat PLC', 'penyatuan rangkaian daya motor dan rangkaian kontrol 24 V'],
  'pid-tuning': ['kendali otomatis dengan PID', 'pengaturan Kp, Ki, Kd sampai respon cepat dan stabil'],
  'control': ['perilaku sistem kendali', 'analisis kestabilan di domain waktu dan frekuensi'],
  'digital': ['elektronika digital', 'rangkaian logika kombinasional dan sekuensial'],
  'micro': ['mikroprosesor dan sistem tertanam', 'pemrograman dasar 8085/8086 dan antarmukanya'],

  // Audit, manajemen energi, karbon
  'es-t6': ['audit energi pabrik', 'perhitungan biaya energi, penghematan, dan balik modal'],
  'audit-gedung': ['audit energi gedung', 'perhitungan IKE dan pemilihan langkah hemat energi (ECM)'],
  'lighting-retrofit': ['penggantian lampu lama ke LED', 'perhitungan hemat energi dan waktu balik modalnya'],
  'manajer-energi': ['pekerjaan seorang manajer energi', '9 unit SKKNI Manajer Energi lewat satu kasus utuh'],
  'es-t11': ['jejak karbon perusahaan', 'pembagian emisi Scope 1, 2, 3 dan target penurunannya'],
  'karbon-aksi': ['emisi sebuah gedung', 'perhitungan Scope 1 dan 2 serta pilihan aksi untuk menurunkannya'],
  'mrv-gedung': ['pengukuran, pelaporan, dan verifikasi karbon', 'alur MRV gedung dari proyeksi sampai laporan'],

  // PLTS
  'es-t10': ['desain cepat PLTS', 'penentuan jumlah panel, inverter, produksi, dan balik modal'],
  'volta-plts-string': ['string panel surya', 'sambungan seri untuk menaikkan tegangan'],
  'volta-plts-combiner': ['penggabungan string PLTS', 'sambungan paralel dua string di kotak combiner'],
  'volta-plts-ongrid': ['jalur daya PLTS on-grid', 'urutan string, isolator DC, inverter, lalu jaringan'],
  'wlab-pv-gridtie': ['PLTS on-grid yang lengkap', 'rangkaian combiner, isolator, inverter, dan meter ekspor-impor'],
  'pv-string': ['jumlah modul dalam satu string', 'pemeriksaan tegangan saat dingin dan panas terhadap batas inverter'],
  'pv-bess': ['kelayakan PLTS atap dengan baterai', 'penentuan ukuran sistem dari simulasi satu tahun'],
  'es-pa3': ['produksi dan rugi-rugi PLTS', 'pembacaan diagram rugi sampai energi yang masuk jaringan'],
  'es-pa9': ['sebaran PLTS di Indonesia', 'perbandingan potensi penyinaran tiap wilayah'],

  // Sampah, EV, hidrogen, baterai
  'es-t13': ['listrik dari sampah kota', 'perhitungan daya dari tonase dan nilai kalor sampah'],
  'wte-komposisi': ['pengaruh komposisi sampah pada PLTSa', 'pembacaan nilai kalor basah dan daya listrik netto'],
  'wlab-wte-genset': ['penyaluran daya genset biogas', 'rangkaian genset, trafo step-up, dan PMT ke jaringan'],
  'es-t12': ['pengisian kendaraan listrik di SPKLU', 'pengaruh penurunan daya di atas 80% pada waktu dan biaya'],
  'ev-sesi': ['satu sesi pengisian kendaraan listrik', 'pemilihan charger dan pembacaan kurva dayanya'],
  'volta-ev-ac': ['pengisi daya AC untuk kendaraan listrik', 'pengawatan pengaman dan pembumian SPKLU AC'],
  'wlab-spklu-dc': ['pengisian cepat DC', 'rangkaian SPKLU DC dengan RCBO Type B dan jalur Control Pilot'],
  'es-t14': ['produksi hidrogen hijau', 'hubungan daya listrik, efisiensi elektroliser, dan hasil hidrogen'],
  'wlab-h2-electrolyzer': ['catu daya elektroliser', 'rangkaian rectifier arus besar ke stack elektroliser'],
  'h2-pabrik': ['perancangan pabrik hidrogen hijau', 'keseimbangan kapasitas PLTS dan elektroliser'],
  'lcoh-hidrogen': ['biaya produksi hidrogen hijau', 'perhitungan LCOH dari operasi jam per jam'],
  'volta-bess-series': ['modul baterai yang disusun seri', 'cara menaikkan tegangan pack'],
  'volta-bess-parallel': ['modul baterai yang disusun paralel', 'cara menaikkan kapasitas pack'],
  'volta-bess-bms': ['peran BMS dalam pack baterai', 'jalur daya dari baterai lewat BMS ke inverter'],
  'wlab-bess': ['sistem penyimpanan energi skala jaringan', 'rangkaian pack, BMS, PCS, sampai trafo ke jaringan'],
  'wlab-bess-dccoupled': ['PLTS dan baterai di satu bus DC', 'rangkaian BESS DC-coupled dengan satu PCS'],
  'es-t15': ['pemangkasan beban puncak dengan baterai', 'penentuan saat baterai dilepas untuk menghemat biaya daya'],
  'bess-puncak': ['jadwal kerja baterai selama sehari', 'penempatan jam isi dan lepas untuk memangkas puncak'],
  'bess-jaringan': ['baterai sebagai penjaga frekuensi', 'pembacaan titik terendah dan laju jatuh frekuensi']
};
window.esaLabTujuan = function (id) {
  var T = window.LAB_TUJUAN, polos = String(id).replace(/^vlab-/, '');
  return T[id] || T[polos] || T[polos.replace(/-s\d+$/, '')] || null;
};
