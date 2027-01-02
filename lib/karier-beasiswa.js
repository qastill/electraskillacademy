// Satu sumber data untuk halaman beasiswa: dipakai halaman /beasiswa/ (peramban)
// dan /api/beasiswa (server). Tanpa dependensi.

// Akun yang harus ditandai peserta. Kosong = halaman menulis "akun Electra Academy".
export const AKUN = { ig: '', li: 'Electra Academy' };

// g = gelar, j = gelar pendek untuk judul poster, w = warna, m/t/k = bobot jawaban (minat, tempat, kekuatan),
// a = alasan singkat, s = kalimat di bawah nama.
export const KARIER = {
  S1: { g: 'Electrical Installation Engineer', j: 'Electrical Engineer', w: '#f2c879', m: ['rumah'], t: 'lapangan', k: ['rakit', 'rapi'], a: 'Kamu suka hasil kerja yang langsung terlihat dan menyala.', s: 'Penjaga listrik aman di setiap bangunan.' },
  S2: { g: 'Industrial Electrical Engineer', w: '#efb08c', m: ['pabrik'], t: 'pabrik', k: ['rakit', 'hitung'], a: 'Mesin besar dan pabrik yang sibuk bikin kamu semangat.', s: 'Penggerak mesin dan listrik pabrik.' },
  S3: { g: 'Distribution Engineer', w: '#aeddb4', m: ['jaringan'], t: 'lapangan', k: ['rakit', 'rapi'], a: 'Kamu ingin listrik sampai ke setiap rumah.', s: 'Pengantar listrik sampai ke setiap rumah.' },
  S4: { g: 'Transmission Engineer', w: '#b3d4f5', m: ['jaringan'], t: 'lapangan', k: ['hitung', 'rapi'], a: 'Kamu tertarik pada sistem besar yang menghubungkan antarkota.', s: 'Penjaga jalur listrik antarkota.' },
  S5: { g: 'Energy Data Scientist', w: '#d0bbfb', m: ['data'], t: 'layar', k: ['koding', 'hitung'], a: 'Kamu suka menemukan pola yang tidak dilihat orang lain.', s: 'Pembaca pola di balik data energi.' },
  S6: { g: 'Energy Auditor', w: '#d9de97', m: ['hemat'], t: 'lapangan', k: ['rapi', 'hitung'], a: 'Kamu teliti dan gemas melihat energi terbuang.', s: 'Pemburu energi yang terbuang.' },
  S7: { g: 'Power Plant Engineer', w: '#a6e6cd', m: ['ebt'], t: 'pabrik', k: ['hitung', 'rakit'], a: 'Kamu penasaran bagaimana listrik dibuat dalam skala besar.', s: 'Pembuat listrik untuk jutaan rumah.' },
  S8: { g: 'Electrical Safety Engineer', w: '#ffd48c', m: ['rumah'], t: 'lapangan', k: ['rapi', 'bicara'], a: 'Kamu peduli supaya semua orang pulang dengan selamat.', s: 'Penjaga semua orang pulang selamat.' },
  S9: { g: 'Technical Sales Engineer', w: '#dfc0ee', m: ['bisnis'], t: 'orang', k: ['bicara', 'hitung'], a: 'Kamu pandai menjelaskan hal teknis sampai orang paham.', s: 'Penghubung teknologi dan kebutuhan orang.' },
  S10: { g: 'Solar Engineer', w: '#ffe099', m: ['ebt'], t: 'lapangan', k: ['rakit', 'hitung'], a: 'Kamu ingin membangun energi bersih yang bisa dipegang.', s: 'Perancang listrik dari sinar matahari.' },
  S11: { g: 'Carbon & Sustainability Specialist', j: 'Carbon Specialist', w: '#b9e6ad', m: ['iklim'], t: 'orang', k: ['bicara', 'rapi'], a: 'Kamu ingin angka emisi benar-benar turun, bukan cuma janji.', s: 'Penurun emisi dengan angka yang nyata.' },
  S12: { g: 'EV Charging Engineer', w: '#a8dfff', m: ['ev'], t: 'pabrik', k: ['rakit', 'koding'], a: 'Kamu mengikuti perkembangan mobil listrik dan ingin ikut membuatnya.', s: 'Perancang masa depan mobilitas listrik.' },
  S13: { g: 'Waste-to-Energy Engineer', w: '#cfe69c', m: ['iklim'], t: 'pabrik', k: ['hitung', 'rakit'], a: 'Kamu melihat sampah sebagai bahan bakar, bukan masalah.', s: 'Pengubah sampah menjadi listrik.' },
  S14: { g: 'Hydrogen Engineer', w: '#9deae2', m: ['baru'], t: 'pabrik', k: ['hitung', 'rapi'], a: 'Kamu suka teknologi yang baru akan besar beberapa tahun lagi.', s: 'Perintis bahan bakar tanpa karbon.' },
  S15: { g: 'Battery Storage Engineer', w: '#c6e9a0', m: ['ev', 'ebt'], t: 'pabrik', k: ['koding', 'hitung'], a: 'Kamu ingin energi matahari tetap bisa dipakai di malam hari.', s: 'Penyimpan energi untuk malam hari.' },
  S16: { g: 'Automation Engineer', w: '#bccdff', m: ['pabrik'], t: 'pabrik', k: ['koding', 'rakit'], a: 'Kamu suka membuat mesin bekerja sendiri dengan benar.', s: 'Pembuat mesin yang bekerja sendiri.' },
  S17: { g: 'Energy Modeller', w: '#e9ddc8', m: ['data'], t: 'layar', k: ['hitung', 'koding'], a: 'Kamu senang menyusun skenario dan menebak masa depan dengan angka.', s: 'Peramal kebutuhan energi masa depan.' },
  S18: { g: 'Nuclear Engineer', w: '#b9ddd1', m: ['baru'], t: 'layar', k: ['hitung', 'rapi'], a: 'Kamu tertantang ilmu yang dalam dan tidak suka jalan pintas.', s: 'Pengendali energi dari inti atom.' },
  S19: { g: 'Energy Policy Analyst', w: '#e7d09f', m: ['bisnis'], t: 'orang', k: ['bicara', 'rapi'], a: 'Kamu ingin mengubah aturan mainnya, bukan hanya alatnya.', s: 'Perancang aturan energi yang adil.' },
  S20: { g: 'Power System Engineer', w: '#a9c8f0', m: ['jaringan'], t: 'layar', k: ['hitung', 'koding'], a: 'Kamu suka memahami sistem rumit sebagai satu kesatuan.', s: 'Penyeimbang sistem listrik negeri.' },
  S21: { g: 'Geothermal Engineer', w: '#edb18b', m: ['baru'], t: 'lapangan', k: ['hitung', 'rakit'], a: 'Kamu siap ke lapangan dan penasaran pada tenaga dari perut bumi.', s: 'Penjelajah energi dari perut bumi.' },
  S22: { g: 'Carbon Capture Engineer', w: '#b9d6a5', m: ['iklim'], t: 'pabrik', k: ['hitung', 'rapi'], a: 'Kamu ingin menangkap karbon sebelum sampai ke langit.', s: 'Penangkap karbon sebelum ke langit.' },
  S23: { g: 'Data Center Power Engineer', w: '#b4b0ec', m: ['data'], t: 'pabrik', k: ['rapi', 'koding'], a: 'Kamu suka sistem yang tidak boleh mati walau satu detik.', s: 'Penjaga server yang tidak boleh mati.' },
  S24: { g: 'Energy Management Specialist', w: '#e9ca84', m: ['hemat'], t: 'orang', k: ['rapi', 'bicara'], a: 'Kamu rapi dan pandai membuat satu tim bergerak bersama.', s: 'Penggerak tim hemat energi.' }
};

export const TANYA = [
  { id: 'm', judul: 'Apa yang paling bikin kamu penasaran?', ket: 'Boleh pilih dua.', maks: 2, pilih: [
    ['rumah', 'Listrik rumah dan gedung'], ['pabrik', 'Mesin dan robot pabrik'], ['jaringan', 'Jaringan dan gardu listrik'],
    ['ebt', 'Energi matahari dan angin'], ['baru', 'Nuklir, hidrogen, panas bumi'], ['ev', 'Mobil listrik dan baterai'],
    ['data', 'Data, AI, dan komputer'], ['hemat', 'Cara menghemat energi'], ['iklim', 'Iklim dan lingkungan'], ['bisnis', 'Bisnis dan kebijakan']] },
  { id: 't', judul: 'Kamu paling betah kerja di mana?', ket: '', maks: 1, pilih: [
    ['lapangan', 'Di lapangan'], ['pabrik', 'Di pabrik atau lab'], ['layar', 'Di depan layar'], ['orang', 'Bertemu banyak orang']] },
  { id: 'k', judul: 'Temanmu bilang kamu jago apa?', ket: '', maks: 1, pilih: [
    ['rakit', 'Merakit dan memperbaiki'], ['hitung', 'Menghitung'], ['koding', 'Komputer dan coding'], ['rapi', 'Teliti dan rapi'], ['bicara', 'Bicara dan meyakinkan']] }
];

// Tiga bidang paling cocok. Minat paling menentukan; urutan seri mengikuti S1..S24.
export function cocokkan(jawab) {
  const m = jawab.m || [], t = (jawab.t || [])[0], k = (jawab.k || [])[0];
  return Object.entries(KARIER).map(([id, x], urut) => {
    const i = Math.min(...x.m.map((y) => m.indexOf(y)).filter((n) => n >= 0), 9);
    return { id, urut, nilai: (i === 9 ? 0 : 6 - i * 0.5) + (x.t === t ? 2.2 : 0) + (x.k[0] === k ? 2 : x.k[1] === k ? 1 : 0) };
  }).sort((a, b) => b.nilai - a.nilai || a.urut - b.urut).slice(0, 3).map((x) => x.id);
}
