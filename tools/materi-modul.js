// Materi per modul (data/materi/<kode>.json). Setiap modul di luar jalur S6, S24,
// dan S17 punya satu berkas kecil, jadi peserta hanya mengunduh materi modul yang
// dibuka. Berkas itu sekaligus sumbernya: tidak ada langkah build untuk isinya,
// cukup periksa dengan tools/cek-materi.mjs.
//
// Fungsi di bawah menerjemahkan bentuk ringkas itu ke bentuk yang dipakai
// perender materi (tools/materi-s6-renderer.js). Keduanya digabung menjadi
// data/materi-perender.js oleh tools/build-materi-perender.mjs.
window.esaRapikanMateri = function (D, modul) {
  var m = modul || {};
  return {
    ringkas: true, skema: 'modul', aksen: '#2b5c8a', iso: true,
    unitKode: 'Modul ' + D.kode, unitNama: D.judul, kicker: (m.category ? m.category + ' · ' : '') + 'Materi & mind map',
    tujuan: D.tujuan, elemen: D.tujuan, konsep: [D.ringkas],
    map: { c: D.map.c, b: D.map.b.map(function (b) { return { t: b.t, l: b.l }; }) },
    kunci: D.kunci, praktik: D.praktik, salah: D.salah,
    visual: { analogi: D.analogi, detail: D.map.b.map(function (b) { return b.d; }) },
    pendalaman: D.bab, sumber: String(D.sumber).replace(/\.\s*$/, ''),
    catatanSumber: 'Angka yang diberi tanda contoh adalah angka latihan, bukan data resmi. Selalu periksa edisi aturan dan standar yang berlaku di lokasi kerja Anda.',
    jumlahSoal: 10
  };
};
