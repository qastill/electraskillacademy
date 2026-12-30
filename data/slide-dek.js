// Dek PPT yang disimpan di situs sendiri (bukan Google Drive), dibuka oleh
// /slide.html. Tiap modul hanya memuat halaman yang membahas topiknya.
//   dek   : folder gambar img/slide/<id>/<nn>.webp, nn = nomor halaman dek asli
//   modul : kode modul → [id dek, halaman menurut urutan tampil]
// Kode di `modul` juga didaftarkan di akhir data/module-media.js (slideUrl).
// Halaman sampul, profil, pembatas, dan kartu nama dek asli sengaja tidak dimuat.
window.ESA_SLIDE = {
  dek: {
    'plts-bess': {
      judul: 'Teknologi dan Pengembangan PLTS (+ BESS) untuk Transisi Energi Indonesia',
      penyusun: 'Romel Hidayat, Ph.D.',
      halaman: {
        5: 'Dampak emisi gas rumah kaca',
        6: 'Net zero emission',
        7: 'Sejarah dan evolusi teknologi PLTS',
        8: 'Prinsip fotovoltaik: cahaya menjadi listrik',
        9: 'Efisiensi PLTS terkini: sel, modul, dan sistem',
        10: 'Teknologi sel surya: generasi dan desain modul',
        11: 'Konfigurasi pemasangan PLTS di berbagai lokasi',
        13: 'Faktor penentu kinerja PLTS di lapangan',
        14: 'Arsitektur integrasi PLTS: off-grid, on-grid, hybrid',
        15: 'Integrasi PLTS ke jaringan: duck curve, dampak, dan BESS',
        17: 'Keseimbangan supply–demand sebelum dan setelah VRE',
        18: 'PLTS–BESS dalam trilema energi',
        19: 'Implementasi PLTS–BESS: Rengit, Nusa Penida, dan CAISO',
        20: 'PLTS Indonesia: implementasi dan rencana (RUPTL 2025–2034)',
        21: 'Tantangan dan arah pengembangan PLTS',
        22: 'Kesimpulan'
      }
    }
  },
  modul: {
    // Solar Academy
    '3J.01': ['plts-bess', [8, 7, 9]],
    '3J.02': ['plts-bess', [10, 9]],
    '3J.05': ['plts-bess', [8, 14]],
    '3J.08': ['plts-bess', [11, 13, 14]],
    '3J.15': ['plts-bess', [13, 9]],
    '4J.03': ['plts-bess', [14, 15, 18, 19]],
    '4J.04': ['plts-bess', [14, 19]],
    // BESS Academy
    '3P.13': ['plts-bess', [15, 19]],
    '3P.14': ['plts-bess', [17, 15, 14, 19]],
    // Power System Studies
    '4U.14': ['plts-bess', [15, 17]],
    '4U.19': ['plts-bess', [17, 15, 19]],
    // Energy Modeller
    '4R.01': ['plts-bess', [14, 19]],
    '4R.02': ['plts-bess', [13, 9]],
    // Sustainability dan kebijakan energi
    '3K.02': ['plts-bess', [5, 6]],
    '3K.11': ['plts-bess', [6, 18, 21]],
    '3T.14': ['plts-bess', [20, 18, 21]]
  }
};
