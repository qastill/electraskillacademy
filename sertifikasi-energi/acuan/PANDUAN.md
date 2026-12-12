# Pustaka acuan: standar dan regulasi

Satu berkas JSON per dokumen acuan (standar ISO/SNI/IEC/IEEE, protokol seperti
IPMVP, undang-undang, PP, Permen). `tools/build-materi-s6.mjs` merangkum semua
berkas ini ke `data/acuan-s6.js`. Setiap penyebutan alias dokumen di materi S6
(mis. "ISO 50001", "PP 33/2023") otomatis menjadi tautan yang membuka isi
lengkap dokumen itu, dan tiap modul menampilkan daftar acuan yang dipakainya.

Periksa berkas dengan `node tools/cek-acuan.mjs [nama.json ...]`.

SKKNI (33/2023, 53/2018, 223/2020) tidak ditulis di sini: entrinya dibangun
otomatis dari `sertifikasi-energi/skkni/*.json` dan `ujikom-data.js`.

## Skema

```json
{
  "id": "iso-50001",                 // sama dengan nama berkas tanpa .json; huruf kecil, angka, tanda hubung
  "kode": "ISO 50001:2018",          // nama pendek resmi
  "nama": "Sistem Manajemen Energi — Persyaratan dengan Panduan Penggunaan",
  "namaAsli": "Energy management systems — Requirements with guidance for use", // opsional, untuk dokumen berbahasa asing
  "jenis": "iso",                    // iso | sni | iec | ieee | standar | protokol | uu | pp | permen | lain
  "penerbit": "International Organization for Standardization (ISO), Komite Teknis ISO/TC 301",
  "terbit": "Agustus 2018",          // tanggal/tahun terbit atau penetapan
  "status": "Berlaku. ...",          // berlaku / dicabut oleh ... / diganti ... ; tulis hanya yang pasti
  "padanan": "SNI ISO 50001:2018",   // opsional: adopsi nasional
  "alias": ["ISO 50001:2018", "ISO 50001"], // teks persis yang dicari di materi; yang paling panjang dulu
  "ringkas": "2–4 kalimat: dokumen ini tentang apa.",
  "untuk": "Siapa yang memakai dan kapan wajib.",
  "kenapa": "Kenapa penting untuk sertifikasi Manajer Energi / Auditor Energi / PVKE.",
  "analogi": "Satu perumpamaan sehari-hari (≤ 320 huruf).",
  "hakCipta": "opsional, wajib untuk standar berbayar: teks resmi dilindungi hak cipta; isi di sini penjelasan, bukan kutipan.",
  "struktur": [                      // SELURUH susunan dokumen, urut, tidak ada bab/klausul yang dilewati
    {
      "no": "4",                     // nomor klausul / "Bab I" / "Bagian 2"
      "judul": "Konteks organisasi",
      "inti": "1–2 kalimat isi bagian ini.",
      "isi": [                       // sub-klausul / pasal / subbagian
        {
          "no": "4.1",
          "judul": "Memahami organisasi dan konteksnya",
          "inti": "Apa yang diminta / diatur, 1–3 kalimat.",
          "poin": ["rincian 1", "rincian 2"],   // opsional, isi rinci per butir
          "bukti": "opsional: bukti/rekaman yang biasa diperiksa auditor atau asesor",
          "contoh": "opsional: contoh penerapan nyata di pabrik/gedung Indonesia"
        }
      ]
    }
  ],
  "istilah": [{ "t": "Kinerja energi", "a": "penjelasan singkat dengan bahasa sendiri" }],
  "angka": [["4.000 TOE", "batas wajib manajemen energi industri", "PP 33/2023 Pasal …"]], // opsional: angka/ambang penting
  "terkait": ["iso-50006", "pp-33-2023"], // id acuan lain yang berhubungan
  "sumber": [{ "nama": "ISO — halaman resmi ISO 50001:2018", "url": "https://www.iso.org/standard/69426.html" }]
}
```

## Aturan isi

1. **Lengkap.** `struktur` memuat semua bab/klausul/pasal dokumen, berurutan.
   Untuk standar sistem manajemen: semua klausul 1–10 beserta semua
   sub-klausulnya (mis. 6.1, 6.2, 6.3 … 6.6), dan lampiran informatif bila ada.
   Untuk peraturan: semua bab, dengan pasal-pasalnya dikelompokkan per isi
   (sebut rentang pasal, mis. "Pasal 9–12").
2. **Hak cipta.** Standar ISO/IEC/IEEE/SNI/ASHRAE/AHRI berbayar dan dilindungi
   hak cipta: jangan menyalin kalimat standar. Tulis judul klausul dan jelaskan
   isinya dengan kata-kata sendiri, ditambah bukti dan contoh. Isi `hakCipta`.
   Peraturan perundang-undangan (UU, PP, Permen) bukan objek hak cipta dan boleh
   dikutip, tetapi kutip hanya bila teksnya benar-benar kamu baca dari sumber
   resmi; selain itu tulis ringkasan.
3. **Benar dan bisa dicek.** Nomor klausul/pasal, tahun, status, dan angka
   ambang harus sesuai sumber resmi. Cari dulu (WebSearch/WebFetch) sebelum
   menulis. Bila satu hal tidak bisa dipastikan, jangan ditulis atau tulis
   terus terang bahwa belum dipastikan. Cantumkan sumber yang dipakai.
4. **Bahasa.** Bahasa Indonesia yang sederhana, kalimat pendek, istilah teknis
   dijelaskan. Gaya seperti modul ajar (lihat `sertifikasi-energi/ajar/PANDUAN.md`).
5. **Alias.** Tulis semua cara dokumen itu disebut di materi
   (cek dengan `grep -o` di `sertifikasi-energi/ajar`, `bank`, `materi-data.js`),
   mis. "ISO 50001:2018", "ISO 50001", "SNI ISO 50001". Jangan memakai alias
   yang juga cocok untuk dokumen lain.
