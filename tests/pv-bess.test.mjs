// Penjaga Lab Analisis PLTS + Baterai. Dijalankan: node tests/pv-bess.test.mjs
//
// Latar: pemilik platform meminta praktik Solar Academy yang fungsinya sama
// dengan alat riset PV-BESS (analisis tekno-ekonomi dan sizing PLTS + baterai
// skala kecil), dalam bahasa Indonesia. Mesin hitung ditulis sendiri di
// pv-bess-engine.js dari metode yang dipublikasikan; antarmukanya pv-bess.html.
//
// Yang dijaga:
//   1. kalender: batas bulan benar (pernah salah: semua hari setelah Januari
//      dianggap Desember, sehingga musim hujan dan jendela tarif keliru);
//   2. profil buatan: beban tepat sejumlah kWh yang diminta, PV tepat di yield
//      yang diminta, nol di malam hari, bulan basah lebih rendah, EV sesuai
//      jarak tempuh;
//   3. berkas: CSV koma, titik koma (desimal koma) dan tab; tebakan kolom dan
//      resolusi; ubah resolusi tidak mengubah energi;
//   4. simulasi: neraca energi tertutup, SoC di dalam batas, tagihan tarif
//      tunggal dihitung tangan, tanpa baterai hasilnya sama dengan PV saja,
//      batas ekspor memangkas, jendela tarif yang melewati tengah malam;
//   5. penuaan: rainflow sama dengan contoh ASTM E1049, baterai diam setahun
//      sama dengan rumus kalender, lebih panas lebih cepat tua, SoH turun terus;
//   6. ekonomi: NPV, AROI, balik modal, dan subsidi dihitung tangan;
//   7. pengoptimal isi malam tidak pernah lebih buruk dari titik awal, dan
//      sizing memilih ukuran di dalam batas dengan NPV tidak kalah dari titik
//      lain yang dihitung langsung;
//   8. halaman: berbahasa Indonesia, menyebut asal metode tanpa mengaku
//      berafiliasi, terdaftar di Solar Academy (S10) dengan panduan, masuk lab
//      peran Perancang PLTS;
//   9. bila BASE/ESA_URL diberikan (server lokal), lab dijalankan di Chromium
//      1280 dan 390 px: tiga skenario, multi-tahun, pengoptimal, sizing, unggah
//      CSV dan .xlsx, tanpa galat dan tanpa luapan horizontal.

import { sebagaiMember } from './bantu-akses.mjs';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const E = require(path.join(ROOT, 'pv-bess-engine.js'));

let jumlah = 0;
function assert(ok, pesan) { jumlah++; if (!ok) { console.error('GAGAL: ' + pesan); process.exit(1); } }
const dekat = (a, b, tol) => Math.abs(a - b) <= (tol == null ? 1e-6 : tol);
const jumlahkan = (a) => { let s = 0; for (let i = 0; i < a.length; i++) s += a[i]; return s; };

// ---------------------------------------------------------------- 1. kalender
assert([0, 30, 31, 58, 59, 89, 90, 333, 334, 364].map(E.bulanDari).join() === '0,0,1,1,2,2,3,10,11,11', 'batas bulan salah: ' + [0, 30, 31, 58, 59, 89, 90, 333, 334, 364].map(E.bulanDari).join());
assert(E.bulanDari(365) === 0 && E.bulanDari(-1) === 11, 'hari di luar 0–364 harus berputar');
assert(jumlahkan(E.HARI_BULAN) === 365 && E.NAMA_BULAN[4] === 'Mei' && E.NAMA_BULAN[7] === 'Agu', 'kalender Indonesia');
assert(E.langkahPerHari(60) === 24 && E.langkahPerHari(30) === 48 && E.langkahPerHari(10) === 144, 'langkah per hari');

// ---------------------------------------------------------------- 2. profil buatan
for (const jenis of ['rumah', 'kantor', 'pabrik', 'rumah4musim']) {
  const b = E.buatBeban({ kwhTahun: 3900, jenis, benih: 1, dt: 30 });
  assert(b.length === 365 * 48, `${jenis}: panjang profil`);
  assert(dekat(E.kWhDari(b, 30), 3900, 0.01), `${jenis}: jumlah energi ${E.kWhDari(b, 30)} bukan 3.900 kWh`);
  assert(b.every((v) => v >= 0), `${jenis}: beban negatif`);
}
{
  const a = E.buatBeban({ kwhTahun: 3900, jenis: 'rumah', benih: 1, dt: 60 });
  const b = E.buatBeban({ kwhTahun: 3900, jenis: 'rumah', benih: 1, dt: 60 });
  const c = E.buatBeban({ kwhTahun: 3900, jenis: 'rumah', benih: 2, dt: 60 });
  assert(a.every((v, i) => v === b[i]), 'benih sama harus memberi profil sama');
  assert(a.some((v, i) => v !== c[i]), 'benih beda harus memberi profil beda');
  assert(E.perkiraanKwhRumah({ penghuni: 4, ac: 2, pemanasAir: false }) === 500 + 300 * 4 + 1100 * 2, 'perkiraan kWh rumah');
  assert(E.perkiraanKwhRumah({ penghuni: 4, ac: 2, pemanasAir: true }) === 500 + 300 * 4 + 1100 * 2 + 600, 'perkiraan kWh rumah dengan pemanas air');
}
const opsiPV = { lat: -6.21, lon: 106.85, zona: 7, kwp: 2, miring: 10, azimut: 0, yieldSpesifik: 1350, turunBasah: 20, bulanBasah: [10, 11, 0, 1, 2], benih: 1, dt: 60 };
{
  const r = E.buatPV(opsiPV);
  assert(dekat(E.kWhDari(r.pv, 60), 2 * 1350, 2), `PV setahun ${E.kWhDari(r.pv, 60)} bukan 2.700 kWh`);
  assert(dekat(r.yieldTercapai, 1350, 1), 'yield tercapai');
  let malam = 0, puncak = 0; const bulan = new Array(12).fill(0);
  for (let i = 0; i < r.pv.length; i++) { const jam = i % 24; if (jam < 5 || jam > 19) malam += r.pv[i]; puncak = Math.max(puncak, r.pv[i]); bulan[E.bulanDari(Math.floor(i / 24))] += r.pv[i]; }
  assert(malam === 0, 'PV harus nol di malam hari (Jakarta, WIB)');
  assert(puncak > 0.8 && puncak <= 2, `puncak PV ${puncak} kW tidak wajar untuk 2 kWp`);
  const harian = bulan.map((v, i) => v / E.HARI_BULAN[i]);
  const basah = (harian[10] + harian[11] + harian[0] + harian[1] + harian[2]) / 5, kering = (harian[5] + harian[6] + harian[7] + harian[8]) / 4;
  assert(basah < kering, `musim hujan (${basah}) harus lebih rendah dari kemarau (${kering})`);
  const tinggi = E.buatPV(Object.assign({}, opsiPV, { yieldSpesifik: 5000 }));
  assert(tinggi.yieldTercapai < 2500 && dekat(tinggi.yieldTercapai, tinggi.yieldMaks, 1), 'yield di atas batas langit cerah harus dipotong ke maksimum');
  const nol = E.buatPV(Object.assign({}, opsiPV, { kwp: 0 }));
  assert(jumlahkan(nol.pv) === 0, 'PV 0 kWp harus nol');
}
{
  const r = E.rencanaEV({ kwCharger: 7.4, kmMinggu: 200, porsiRumah: 75, kwhBaterai: 60, jamColok: 18 });
  assert(dekat(r.kwhMinggu, 200 * E.KWH_PER_KM * 0.75, 1e-9) && E.KWH_PER_KM === 0.18, 'energi EV per minggu');
  const ev = E.buatEV({ kwCharger: 7.4, kmMinggu: 200, porsiRumah: 75, kwhBaterai: 60, jamColok: 18, benih: 1, dt: 30 });
  const setahun = E.kWhDari(ev, 30);
  assert(setahun > 27 * 52 * 0.85 && setahun < 27 * 52 * 1.15, `EV setahun ${setahun} kWh jauh dari 27 kWh/minggu`);
  assert(Math.max(...ev) <= 7.4 + 1e-9, 'daya EV melebihi daya charger');
  assert(jumlahkan(E.buatEV({ kwCharger: 7.4, kmMinggu: 0, porsiRumah: 75, kwhBaterai: 60, jamColok: 18, benih: 1, dt: 30 })) === 0, 'tanpa jarak tempuh EV harus nol');
}

// ---------------------------------------------------------------- 3. berkas
{
  const koma = E.bacaCSV('Beban,PV,EV\n1.5,0,0\n2,0.25,7.4\n');
  assert(koma.kolom.join() === 'Beban,PV,EV' && koma.data.length === 2 && koma.data[1][2] === 7.4, 'CSV koma');
  const titikKoma = E.bacaCSV('\uFEFFBeban;PV\r\n1,5;0\r\n1.250,75;0,25\r\n');
  assert(titikKoma.data[0][0] === 1.5 && titikKoma.data[1][0] === 1250.75 && titikKoma.data[1][1] === 0.25, 'CSV titik koma dengan desimal koma');
  assert(E.bacaCSV('a;b\n1.5;2\n').data[0][0] === 1.5, 'CSV titik koma dengan desimal titik');
  const tab = E.bacaCSV('a\tb\n1\t2\n');
  assert(tab.data[0][1] === 2, 'CSV tab');
  const tanpaJudul = E.bacaCSV('1,2\n3,4\n');
  assert(tanpaJudul.kolom.join() === 'Kolom 1,Kolom 2' && tanpaJudul.data.length === 2, 'CSV tanpa baris judul');
  assert(E.bacaCSV('').data.length === 0, 'CSV kosong');

  const t = (k, d) => { const p = E.tebakKolom(k, d); return [p.beban, p.pv, p.ev].join(); };
  assert(t(['Waktu', 'Beban (kW)', 'PV (kW)'], [[NaN, 1, 2], [NaN, 1, 2]]) === '1,2,-1', 'kolom waktu berupa teks harus dilewati');
  assert(t(['timestamp', 'solar', 'demand', 'ev'], [[45000.1, 1, 2, 0], [45000.2, 1, 2, 0]]) === '2,1,3', 'nama kolom dipakai walau urutannya lain');
  assert(t(['time', 'a', 'b', 'c'], [[1, 1, 2, 3], [2, 1, 2, 3]]) === '1,2,3', 'kolom waktu berupa angka harus dilewati');
  assert(t(['Kolom 1', 'Kolom 2'], [[1, 2], [1, 2]]) === '0,1,-1', 'tanpa nama: urutan beban, PV, EV');

  assert(E.tebakResolusi(8760) === 60 && E.tebakResolusi(17520) === 30 && E.tebakResolusi(52560) === 10, 'tebak resolusi');
  const data = []; for (let i = 0; i < 48 * 3 + 5; i++) data.push([i % 2 ? 2 : 1, -1, 0]);
  const p = E.profilDariTabel(data, { beban: 0, pv: 1, ev: -1 }, 30);
  assert(p.hari === 3 && p.sisaBaris === 5 && p.dipotong === 48 * 3 && jumlahkan(p.pv) === 0, 'profil dari tabel: hari penuh, sisa baris, nilai negatif dipotong');
  const kasar = E.resample(p, 60);
  assert(kasar.dt === 60 && kasar.beban.length === 72 && dekat(E.kWhDari(kasar.beban, 60), E.kWhDari(p.beban, 30), 1e-9) && kasar.beban[0] === 1.5, 'ubah resolusi harus menjaga energi');
  let lempar = false; try { E.resample(kasar, 30); } catch { lempar = true; }
  assert(lempar, 'resolusi lebih halus dari data harus ditolak');
}

// ---------------------------------------------------------------- 4. simulasi
const profil = (dt, kwp) => ({ dt, beban: E.buatBeban({ kwhTahun: 3900, jenis: 'rumah', benih: 1, dt }), pv: E.buatPV(Object.assign({}, opsiPV, { kwp, dt })).pv, ev: E.buatEV({ kwCharger: 7.4, kmMinggu: 200, porsiRumah: 75, kwhBaterai: 60, jamColok: 18, benih: 1, dt }) });
const tarifTunggal = { jenis: 'tunggal', normal: 1444.7, murah: 1444.7, jendela: Array.from({ length: 12 }, () => ({ mulai: 22, akhir: 17 })), tetapBulanan: 0, ekspor: 0, batasEkspor: null };
const tarifDua = Object.assign({}, tarifTunggal, { jenis: 'dua', normal: 1450.09, murah: 1035.78 });
const setelanDasar = (o) => Object.assign({ kwp: 2, pakaiPV: true, pakaiEV: false, skalaPV: 1, bess: { kwh: 5, kw: 2.5, dod: 90, eff: 90, soh: 1, suhu: 30 }, kontrol: { ambangBawah: 0, ambangAtas: 0, tahanSaatMurah: true, isiMalam: 0 }, tarif: tarifTunggal }, o || {});
for (const dt of [60, 30]) {
  const p = profil(dt, 2), s = E.simulasi(p, setelanDasar(), { deret: true });
  assert(dekat(s.tanpa.impor, 3900, 0.01) && s.tanpa.ekspor === 0, `${dt} mnt: tanpa sistem impor harus sama dengan beban`);
  assert(dekat(s.tanpa.tagihan, 3900 * 1444.7, 20), `${dt} mnt: tagihan tarif tunggal ${s.tanpa.tagihan} bukan kWh × tarif`);
  // Neraca tanpa baterai: beban + ekspor + pangkas = PV + impor.
  assert(dekat(s.energi.beban + s.denganPV.ekspor + s.denganPV.pangkas, s.energi.pv + s.denganPV.impor, 0.01), `${dt} mnt: neraca PV tidak tertutup`);
  // Neraca dengan baterai: beban + isi + ekspor + pangkas = PV + impor + lepas.
  assert(dekat(s.energi.beban + s.energi.isi + s.denganBESS.ekspor + s.denganBESS.pangkas, s.energi.pv + s.denganBESS.impor + s.energi.lepas, 0.01), `${dt} mnt: neraca baterai tidak tertutup`);
  // Rugi baterai: energi keluar ≈ energi masuk × efisiensi bolak-balik (selisih isi awal/akhir kecil).
  assert(s.energi.lepas < s.energi.isi && s.energi.lepas > s.energi.isi * 0.85, `${dt} mnt: rugi baterai tidak sesuai efisiensi 90% (${s.energi.lepas}/${s.energi.isi})`);
  let lo = 1, hi = 0; for (const v of s.soc) { lo = Math.min(lo, v); hi = Math.max(hi, v); }
  assert(lo >= 0.1 - 1e-9 && hi <= 1 + 1e-9, `${dt} mnt: SoC keluar batas DoD 90% (${lo}–${hi})`);
  assert(s.denganBESS.tagihan < s.denganPV.tagihan && s.denganPV.tagihan < s.tanpa.tagihan, `${dt} mnt: urutan tagihan`);
  assert(dekat(s.hematTotal, s.hematPV + s.hematBESS, 1e-6) && dekat(s.hematPV, s.tanpa.tagihan - s.denganPV.tagihan, 1e-6), `${dt} mnt: penghematan`);
  assert(s.energi.mandiriBESS > s.energi.mandiriPV && s.energi.swakonsumsiBESS > s.energi.swakonsumsiPV, `${dt} mnt: baterai harus menaikkan swakonsumsi`);
  assert(s.deret.jarBESS.length === p.beban.length, `${dt} mnt: deret waktu`);
}
{
  const p = profil(60, 2);
  const kosong = E.simulasi(p, setelanDasar({ bess: { kwh: 0, kw: 0, dod: 90, eff: 90, soh: 1, suhu: 30 } }));
  assert(dekat(kosong.denganBESS.tagihan, kosong.denganPV.tagihan, 1e-6) && kosong.hematBESS === 0, 'baterai 0 kWh harus sama dengan PV saja');
  const tanpaPV = E.simulasi(p, setelanDasar({ pakaiPV: false }));
  assert(tanpaPV.energi.pv === 0 && tanpaPV.hematPV === 0 && tanpaPV.hematBESS === 0, 'baterai saja di tarif tunggal tanpa PV tidak menghemat');
  const tetap = E.simulasi(p, setelanDasar({ tarif: Object.assign({}, tarifTunggal, { tetapBulanan: 10000 }) }));
  assert(dekat(tetap.tanpa.tagihan, 3900 * 1444.7 + 120000, 20), 'biaya tetap bulanan × 12');
  const ekspor = E.simulasi(p, setelanDasar({ tarif: Object.assign({}, tarifTunggal, { ekspor: 500 }) }));
  assert(dekat(ekspor.denganPV.pendapatanEkspor, ekspor.denganPV.ekspor * 500, 1) && ekspor.denganPV.tagihan < E.simulasi(p, setelanDasar()).denganPV.tagihan, 'harga ekspor mengurangi tagihan');
  const batas = E.simulasi(p, setelanDasar({ tarif: Object.assign({}, tarifTunggal, { batasEkspor: 0.2 }) }));
  assert(batas.denganPV.pangkas > 0 && batas.denganPV.ekspor < ekspor.denganPV.ekspor, 'batas ekspor harus memangkas PV');
  const ev = E.simulasi(p, setelanDasar({ pakaiEV: true }));
  assert(dekat(ev.energi.beban, 3900 + E.kWhDari(p.ev, 60), 0.01), 'EV menambah beban');
  const skala = E.simulasi(p, setelanDasar({ skalaPV: 2 }));
  assert(dekat(skala.energi.pv, 2 * E.simulasi(p, setelanDasar()).energi.pv, 0.01), 'skala PV');

  // Jendela murah 22 → 17 melewati tengah malam: WBP hanya 17.00–22.00.
  const J = E.dalamJendela;
  assert(J(23, 22, 17) && J(3, 22, 17) && J(16.5, 22, 17) && !J(17, 22, 17) && !J(21.5, 22, 17) && J(22, 22, 17), 'jendela murah yang melewati tengah malam');
  assert(J(2, 1, 8) && !J(9, 1, 8) && !J(8, 1, 8) && !J(5, 6, 6), 'jendela murah biasa; mulai = akhir berarti tidak ada jam murah');
  const dua = E.simulasi(p, setelanDasar({ pakaiPV: false, tarif: tarifDua }));
  assert(dekat(dua.tanpa.imporNormal + dua.tanpa.imporMurah, 3900, 0.01) && dua.tanpa.imporNormal > 0 && dua.tanpa.imporMurah > dua.tanpa.imporNormal, 'pembagian impor WBP/LWBP');
  assert(dekat(dua.tanpa.tagihan, dua.tanpa.imporNormal * 1450.09 + dua.tanpa.imporMurah * 1035.78, 20), 'tagihan dua tarif');
  // Isi malam memindahkan pemakaian dari jam mahal ke jam murah.
  const isi = E.simulasi(p, setelanDasar({ pakaiPV: false, tarif: tarifDua, kontrol: { ambangBawah: 0, ambangAtas: 0, tahanSaatMurah: true, isiMalam: 100 } }));
  assert(isi.denganBESS.imporNormal < dua.tanpa.imporNormal && isi.hematBESS > 0, 'isi malam harus mengurangi impor di jam mahal');
}

// ---------------------------------------------------------------- 5. penuaan
{
  const sik = E.rainflow([-2, 1, -3, 5, -1, 3, -4, 4, -2]);
  const ringkas = sik.map((s) => `${s.rentang}x${s.n}`).sort().join(' ');
  assert(ringkas === ['3x0.5', '4x0.5', '4x1', '8x0.5', '9x0.5', '8x0.5', '6x0.5'].sort().join(' '), 'rainflow tidak sama dengan contoh ASTM E1049: ' + ringkas);
  assert(E.rainflow([0.5, 0.5, 0.5]).length === 0, 'deret datar tidak punya siklus');

  assert(E.sohDari(0) === 1 && E.sohDari(0.05) < E.sohDari(0.01), 'SoH awal 100% dan turun');
  // Baterai diam di SoC 50% pada 25 °C: hanya penuaan kalender, k_t × detik.
  const n = 365 * 24, diam = new Float64Array(n).fill(0.5), t = E.penuaan(diam, 60, 25, 0);
  const fd = E.XU.kt * 365 * 86400;
  assert(dekat(t.fdTahun, fd, fd * 1e-6) && t.fdSiklus === 0, `penuaan kalender setahun ${t.fdTahun} bukan ${fd}`);
  const soh = E.XU.aSei * Math.exp(-E.XU.bSei * fd) + (1 - E.XU.aSei) * Math.exp(-fd);
  assert(dekat(t.sohAkhir, soh, 1e-9) && soh > 0.93 && soh < 0.95, `SoH baterai diam setahun ${t.sohAkhir} (rumus: ${soh})`);
  assert(E.penuaan(diam, 60, 35, 0).sohAkhir < t.sohAkhir, 'sel lebih panas harus lebih cepat tua');
  assert(E.penuaan(new Float64Array(n).fill(0.9), 60, 25, 0).sohAkhir < t.sohAkhir, 'SoC rata-rata lebih tinggi harus lebih cepat tua');
  const s = E.simulasi(profil(60, 2), setelanDasar()), tua = E.penuaan(s.soc, 60, 30, 0);
  assert(tua.fdSiklus > 0 && tua.sohAkhir < E.penuaan(diam, 60, 30, 0).sohAkhir + 0.02, 'baterai yang bersiklus menua');
  let turun = true; for (let d = 1; d < tua.sohHarian.length; d++) if (tua.sohHarian[d] > tua.sohHarian[d - 1] + 1e-12) turun = false;
  assert(turun && tua.sohHarian.length === 365, 'SoH harian harus turun terus');
  const umur = E.umurDariFd(tua.fdTahun, 0.6);
  assert(umur > 5 && umur < 40 && dekat(E.sohDari(tua.fdTahun * umur), 0.6, 0.01), `umur sampai SoH 60%: ${umur}`);
  assert(E.umurDariFd(tua.fdTahun, 0.8) < umur, 'batas SoH lebih tinggi berarti umur lebih pendek');
}

// ---------------------------------------------------------------- 6. ekonomi
{
  const e0 = { diskonto: 0, inflasi: 0, turunBESS: 0, hargaBESS: 1000, hargaPV: 5000, umurPV: 10, garansi: 10, minSoH: 60, degPV: 0, omPV: 0, porsiTetap: 0, tahunPasang: 2026 };
  const a = E.ekonomi({ hematPV: 1000, hematBESS: 0, fdTahun: 0.01 }, { kwp: 1, kwh: 0 }, e0).pv;
  assert(a.biaya === 5000 && dekat(a.totalHemat, 10000) && dekat(a.npv, 5000) && dekat(a.aroi, 0.1) && dekat(a.balikModal, 5) && a.subsidi === 0 && a.tahun === 10, 'PV tanpa diskonto: NPV 5.000, AROI 10%, balik modal 5 tahun');
  assert(a.kumulatif.length === 11 && a.kumulatif[0] === -5000 && dekat(a.kumulatif[10], 5000), 'NPV kumulatif');
  // Diskonto 10%: nilai kini anuitas 10 tahun = (1 − 1,1^−10)/0,1 = 6,1446.
  const b = E.ekonomi({ hematPV: 1000, hematBESS: 0, fdTahun: 0.01 }, { kwp: 1, kwh: 0 }, Object.assign({}, e0, { diskonto: 10 })).pv;
  assert(dekat(b.totalHemat, 6144.567, 0.01) && dekat(b.npv, 1144.567, 0.01), `anuitas terdiskonto: ${b.totalHemat}`);
  // Inflasi listrik = diskonto: tiap tahun bernilai 1000/1,05.
  const c = E.ekonomi({ hematPV: 1000, hematBESS: 0, fdTahun: 0.01 }, { kwp: 1, kwh: 0 }, Object.assign({}, e0, { diskonto: 5, inflasi: 5 })).pv;
  assert(dekat(c.totalHemat, 10000 / 1.05, 0.01), 'kenaikan harga listrik');
  // O&M 2% modal per tahun dan penurunan keluaran 1%/tahun.
  const d = E.ekonomi({ hematPV: 1000, hematBESS: 0, fdTahun: 0.01 }, { kwp: 1, kwh: 0 }, Object.assign({}, e0, { omPV: 2, degPV: 1 })).pv;
  let hemat = 0; for (let y = 0; y < 10; y++) hemat += 1000 * Math.pow(0.99, y);
  assert(dekat(d.totalHemat, hemat, 0.01) && dekat(d.biaya, 5000 + 10 * 100, 0.01), 'O&M dan penurunan keluaran PV');
  // PV yang tidak balik modal: subsidi = kekurangan NPV, balik modal kosong.
  const f = E.ekonomi({ hematPV: 100, hematBESS: 0, fdTahun: 0.01 }, { kwp: 2, kwh: 0 }, e0).pv;
  assert(dekat(f.npv, 1000 - 10000) && f.balikModal === null && dekat(f.subsidi, 9000) && dekat(f.subsidiPerSatuan, 4500) && f.aroi < 0, 'investasi rugi: subsidi per kWp');

  // Baterai: hemat memudar mengikuti SoH di tengah tiap tahun.
  const fd = 0.02, g = E.ekonomi({ hematPV: 0, hematBESS: 500, fdTahun: fd }, { kwp: 0, kwh: 5 }, e0);
  let hb = 0; for (let y = 1; y <= 10; y++) hb += 500 * E.sohDari(fd * (y - 0.5));
  assert(g.biayaBESS === 5000 && dekat(g.bessGaransi.totalHemat, hb, 0.01) && dekat(g.bessGaransi.npv, hb - 5000, 0.01), 'baterai, umur garansi');
  assert(g.umurSoH === Math.max(1, Math.round(E.umurDariFd(fd, 0.6))) && g.bessSoH.tahun === g.umurSoH, 'umur dari degradasi');
  assert(dekat(g.sohGaransi, E.sohDari(fd * 10), 1e-9), 'SoH di akhir garansi');
  // Proyek 25 tahun dengan garansi 10 tahun: 3 unit, pengganti lebih murah.
  const h = E.ekonomi({ hematPV: 1000, hematBESS: 500, fdTahun: fd }, { kwp: 1, kwh: 5 }, Object.assign({}, e0, { umurPV: 25, turunBESS: 5, porsiTetap: 20 }));
  const u = h.proyekGaransi.unit;
  assert(u.length === 3 && u.map((x) => x.mulai).join() === '0,10,20' && u[2].akhir === 25, 'jadwal penggantian baterai');
  assert(dekat(u[1].biaya, 5000 * (0.2 + 0.8 * Math.pow(0.95, 10)), 0.01) && u[2].biaya < u[1].biaya && u[1].biaya < u[0].biaya, 'harga unit pengganti turun 5%/tahun dengan porsi tetap 20%');
  assert(dekat(h.proyekGaransi.biaya, 5000 + 5000 + u[1].biaya + u[2].biaya, 0.01), 'biaya proyek = PV + semua unit baterai');
}

// ---------------------------------------------------------------- 7. pengoptimal dan sizing
const eko = { diskonto: 6, inflasi: 3, turunBESS: 5, hargaBESS: 8000000, hargaPV: 14000000, umurPV: 25, garansi: 10, minSoH: 60, degPV: 0.5, omPV: 1, porsiTetap: 15, tahunPasang: 2026 };
{
  const p = profil(60, 2), s = setelanDasar({ tarif: tarifDua });
  const musim = [[10, 11, 0, 1, 2], [3, 4, 5, 6, 7, 8, 9]];
  const o = E.optimasiIsiMalam(p, s, eko, musim, 10);
  assert(o.npv >= o.npvAwal - 1e-6 && o.isiMalam.length === 12 && o.perMusim.length === 2 && o.evaluasi > 2, 'pengoptimal isi malam tidak boleh lebih buruk dari awal');
  assert(o.isiMalam.every((v) => v >= 0 && v <= 100), 'porsi isi malam 0–100%');
  const cek = E.analisis(p, Object.assign({}, s, { kontrol: Object.assign({}, s.kontrol, { isiMalam: o.isiMalam }) }), eko);
  assert(dekat(cek.eko.bessGaransi.npv, o.npv, Math.abs(o.npv) * 1e-9 + 1e-6), 'NPV pengoptimal harus bisa diulang lewat analisis');

  const a = E.analisis(p, setelanDasar(), eko);
  assert(a.sim && a.tua && a.eko && a.eko.pv.npv > a.eko.bessGaransi.npv, 'analisis lengkap');
  const m = E.multiTahun(p, setelanDasar(), eko, 30);
  assert(m.baris.length === m.umur && m.baris[0].sohAwal === 1 && m.baris[0].kalender === 2026, 'multi-tahun: baris pertama');
  assert(m.baris.every((b, i) => i === 0 || (b.sohAwal < m.baris[i - 1].sohAwal && b.kapasitas < m.baris[i - 1].kapasitas)), 'multi-tahun: kapasitas menyusut tiap tahun');
  assert(m.baris[m.baris.length - 1].sohAkhir <= 0.6 + 0.02 || m.umur === 30, 'multi-tahun berhenti di SoH akhir umur');
  assert(dekat(m.npv, m.baris[m.baris.length - 1].npv, 1e-6) && dekat(m.biaya, 5 * 8000000, 1e-6), 'multi-tahun: NPV akhir');
}
{
  const p = profil(60, 1), s = setelanDasar({ kwp: 1 });
  const cari = { mode: 'keduanya', pvLo: 1, pvHi: 4, bessLo: 2, bessHi: 8, rasioDaya: 0.5 };
  const pu = E.penilaiUkuran(p, s, eko, cari);
  assert(pu.titik.length > 4, 'ruang pencarian');
  for (let i = 0; i < pu.titik.length; i++) pu.hitung(i);
  const r = pu.hasil();
  for (const sk of [r.garansi, r.soh]) {
    assert(sk.kwp >= 1 - 1e-9 && sk.kwp <= 4 + 1e-9, `PV terpilih ${sk.kwp} di luar batas`);
    assert(sk.unit.length >= 1 && sk.unit.every((u) => u.kwh >= 2 - 1e-9 && u.kwh <= 8 + 1e-9 && dekat(u.kw, u.kwh * 0.5, 1e-9)), 'ukuran baterai di luar batas atau rasio daya salah');
    assert(sk.unit[0].mulai === 0 && sk.unit[sk.unit.length - 1].akhir === 25 && sk.unit.every((u, i) => i === 0 || u.mulai === sk.unit[i - 1].akhir), 'jadwal unit baterai harus menyambung sampai umur PV');
    assert(dekat(sk.npv, sk.pv.npv + sk.npvBESS, Math.abs(sk.npv) * 1e-9 + 1e-3), 'NPV proyek = NPV PV + NPV semua baterai');
  }
  assert(r.garansi.unit.every((u) => u.umur <= 10) && r.jumlahSimulasi === pu.titik.length, 'skenario garansi: tiap unit paling lama 10 tahun');
  // Titik terpilih harus bisa diulang lewat analisis biasa, dan unit pertama
  // harus yang terbaik di antara ukuran baterai lain pada PV yang sama.
  const g = r.garansi, di = (kwp, kwh) => E.analisis(p, Object.assign({}, s, { kwp, skalaPV: kwp / 1, bess: Object.assign({}, s.bess, { kwh, kw: kwh * 0.5 }) }), eko).eko;
  const sini = di(g.kwp, g.unit[0].kwh);
  assert(dekat(sini.pv.npv, g.pv.npv, 1) && dekat(sini.bessGaransi.npv, g.unit[0].npvLokal, 1), 'hasil sizing tidak sama dengan analisis di titik yang sama');
  for (const kwh of [2, 5, 8]) assert(g.unit[0].npvLokal >= di(g.kwp, kwh).bessGaransi.npv - 1, `baterai ${g.unit[0].kwh} kWh kalah dari ${kwh} kWh`);
  // Mode PV saja tanpa baterai: PV terpilih punya NPV PV tertinggi.
  const tanpaB = Object.assign({}, s, { bess: Object.assign({}, s.bess, { kwh: 0, kw: 0 }) });
  const pvSaja = E.penilaiUkuran(p, tanpaB, eko, Object.assign({}, cari, { mode: 'pv' }));
  for (let i = 0; i < pvSaja.titik.length; i++) pvSaja.hitung(i);
  const rp = pvSaja.hasil();
  assert(rp.mode === 'pv' && pvSaja.titik.length < pu.titik.length && rp.garansi.npvBESS === 0, 'mode PV saja mencari lebih sedikit titik dan tanpa nilai baterai');
  for (const kwp of [1, 2.5, 4]) assert(rp.garansi.pv.npv >= di(kwp, 0).pv.npv - 1, `PV ${rp.garansi.kwp} kWp kalah dari ${kwp} kWp`);
  // Batas baterai terkecil 0 mengizinkan pilihan tanpa baterai bila baterai merugi.
  const mahal = Object.assign({}, eko, { hargaBESS: 80000000 });
  const bebas = E.penilaiUkuran(p, s, mahal, Object.assign({}, cari, { bessLo: 0 }));
  for (let i = 0; i < bebas.titik.length; i++) bebas.hitung(i);
  assert(bebas.hasil().garansi.unit.every((u) => u.kwh === 0 && u.biaya === 0) && bebas.hasil().garansi.npvBESS === 0, 'baterai yang sangat mahal harus berakhir tanpa baterai bila batas terkecil 0');
}

// ---------------------------------------------------------------- 8. halaman dan pendaftaran
const html = fs.readFileSync(path.join(ROOT, 'pv-bess.html'), 'utf8');
const index = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
assert(/<html lang="id">/.test(html) && /<title>Lab Analisis PLTS \+ Baterai/.test(html), 'halaman berbahasa Indonesia dengan judul lab');
assert(/pv-bess-engine\.js\?v=\d+/.test(html), 'halaman tidak memuat mesin hitung');
assert(/<link rel="icon"[^>]*href="\/logo\.svg"/.test(html) && fs.existsSync(path.join(ROOT, 'logo.svg')), 'halaman harus menunjuk ikon yang ada agar browser tidak meminta /favicon.ico');
assert(/doi:10\.1109\/TEC\.2021\.3107103/.test(html) && /tidak berafiliasi/.test(html), 'asal metode harus disebut dan lab tidak mengaku berafiliasi');
assert(/Permen ESDM 2\/2024/.test(html), 'aturan ekspor PLTS atap harus disebut');
assert(/bukan pengganti desain teknik/.test(html), 'batasan hasil harus disebut');
assert(!/sertifikat resmi|dijamin lulus/i.test(html), 'halaman tidak boleh menjanjikan sertifikasi');
for (const id of ['preset', 'berkas', 'muat-contoh', 'resolusi', 'jalankan', 'optimalkan-isi', 'multi-tahun', 'jalankan-ukuran', 'cetak-analisis', 'cetak-ukuran', 'g-daya', 'g-soc', 'g-soh', 'g-npv']) assert(new RegExp(`id="${id}"`).test(html), `elemen #${id} hilang`);
assert(/\{ id: 'pv-bess', jalur: 'S10',[^\n]*embed: 'pv-bess\.html' \}/.test(index), 'lab pv-bess belum terdaftar di Solar Academy (S10)');
assert(/BERPANDUAN = new Set\(\[[^\]]*'pv-bess'/.test(fs.readFileSync(path.join(ROOT, 'academy-labs.js'), 'utf8')), 'pv-bess belum masuk daftar lab berpanduan');
assert(fs.readFileSync(path.join(ROOT, 'data', 'lab-panduan.js'), 'utf8').includes("'pv-bess': {"), 'panduan lab pv-bess belum ada');
assert(/nama: "Perancang PLTS"[^\n]*\n\s*lab: \[[^\]]*"pv-bess"/.test(fs.readFileSync(path.join(ROOT, 'data', 'kurikulum-peran.js'), 'utf8')), 'pv-bess belum masuk lab peran Perancang PLTS');

// ---------------------------------------------------------------- 9. peramban (opsional)
const BASE = process.env.BASE || process.env.ESA_URL || '';
if (BASE) {
  let chromium;
  try { ({ chromium } = require('playwright')); } catch { ({ chromium } = await import('/opt/node22/lib/node_modules/playwright/index.mjs')); }

  // .xlsx kecil buatan sendiri (zip + XML), dengan string bersama seperti Excel.
  const zip = (berkas) => {
    const bagian = [], pusat = []; let o = 0;
    for (const [nama, isi] of berkas) {
      const n = Buffer.from(nama), mentah = Buffer.from(isi), data = zlib.deflateRawSync(mentah), crc = zlib.crc32(mentah);
      const lok = Buffer.alloc(30); lok.writeUInt32LE(0x04034b50, 0); lok.writeUInt16LE(20, 4); lok.writeUInt16LE(8, 8); lok.writeUInt32LE(crc, 14); lok.writeUInt32LE(data.length, 18); lok.writeUInt32LE(mentah.length, 22); lok.writeUInt16LE(n.length, 26);
      const cen = Buffer.alloc(46); cen.writeUInt32LE(0x02014b50, 0); cen.writeUInt16LE(20, 4); cen.writeUInt16LE(20, 6); cen.writeUInt16LE(8, 10); cen.writeUInt32LE(crc, 16); cen.writeUInt32LE(data.length, 20); cen.writeUInt32LE(mentah.length, 24); cen.writeUInt16LE(n.length, 28); cen.writeUInt32LE(o, 42);
      bagian.push(lok, n, data); pusat.push(cen, n); o += 30 + n.length + data.length;
    }
    const cd = Buffer.concat(pusat), akhir = Buffer.alloc(22); akhir.writeUInt32LE(0x06054b50, 0); akhir.writeUInt16LE(berkas.length, 8); akhir.writeUInt16LE(berkas.length, 10); akhir.writeUInt32LE(cd.length, 12); akhir.writeUInt32LE(o, 16);
    return Buffer.concat([...bagian, cd, akhir]);
  };
  const baris = ['<row r="1"><c r="A1" t="s"><v>0</v></c><c r="B1" t="s"><v>1</v></c><c r="C1" t="s"><v>2</v></c></row>'];
  let kwhBeban = 0, kwhPV = 0;
  for (let i = 0; i < 365 * 24; i++) {
    const jam = i % 24, beban = 0.3 + (jam >= 18 && jam < 23 ? 0.9 : 0), pv = jam >= 7 && jam < 17 ? 1.2 * Math.sin(Math.PI * (jam - 6.5) / 10) : 0;
    kwhBeban += beban; kwhPV += pv;
    baris.push(`<row r="${i + 2}"><c r="A${i + 2}"><v>${45000 + i / 24}</v></c><c r="B${i + 2}"><v>${pv.toFixed(4)}</v></c><c r="C${i + 2}"><v>${beban}</v></c></row>`);
  }
  const xlsx = zip([
    ['[Content_Types].xml', '<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"/>'],
    ['xl/sharedStrings.xml', '<?xml version="1.0"?><sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><si><t>Waktu</t></si><si><t>Produksi PV (kW)</t></si><si><r><t>Beban </t></r><r><t>(kW)</t></r></si></sst>'],
    ['xl/worksheets/sheet1.xml', `<?xml version="1.0"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>${baris.join('')}</sheetData></worksheet>`]
  ]);
  const csv = ['Beban;PV'].concat(Array.from({ length: 365 * 48 }, (_, i) => `${(i % 48 >= 36 ? 1.25 : 0.5).toString().replace('.', ',')};0`)).join('\r\n');

  const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
  for (const w of [1280, 390]) {
    const pg = await sebagaiMember(await b.newPage({ viewport: { width: w, height: 860 } }));
    const errs = [];
    pg.on('pageerror', (e) => errs.push(e.message));
    pg.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push(m.text()); });
    // Berkas dari server sendiri yang gagal dimuat dicatat beserta alamatnya.
    pg.on('response', (r) => { if (r.status() >= 400 && r.url().startsWith(BASE)) errs.push(`${r.status()} ${r.url()}`); });
    const luap = async (di) => { const x = await pg.evaluate(() => document.documentElement.scrollWidth - window.innerWidth); assert(x <= 0, `${w}px ${di}: luapan horizontal ${x}px`); };
    await pg.goto(BASE + '/pv-bess.html');
    await luap('beranda');
    await pg.click('.nav [data-buka=metode]'); await luap('metode');
    await pg.click('.nav [data-buka=analisis]');
    for (const preset of ['rumah', 'pabrik', 'inggris']) {
      await pg.selectOption('#preset', preset);
      await pg.check('#multi-tahun');
      await pg.click('#jalankan');
      await pg.waitForSelector('#blok-multi table');
      assert(await pg.$$eval('#hasil-analisis table.rapat thead th', (a) => a.length) === 6, `${w}px ${preset}: tabel lima penilaian harus punya 5 kolom nilai`);
      for (const g of ['g-daya', 'g-soc', 'g-soh', 'g-npv']) assert(await pg.$(`#${g} svg path`), `${w}px ${preset}: grafik ${g} kosong`);
      const teks = await pg.textContent('#hasil-analisis');
      assert(/NPV/.test(teks) && /AROI/.test(teks) && /Balik modal/.test(teks) && /Subsidi/.test(teks) && !/NaN|undefined|Infinity/.test(teks), `${w}px ${preset}: hasil analisis tidak lengkap`);
      assert(new RegExp(preset === 'inggris' ? '£' : 'Rp').test(teks), `${w}px ${preset}: mata uang`);
      assert(!/-\d+ (Jan|Feb|Mar|Apr|Mei|Jun|Jul|Agu|Sep|Okt|Nov|Des)/.test(await pg.textContent('#g-soh')), `${w}px ${preset}: tanggal negatif di sumbu grafik SoH`);
      await luap(`analisis ${preset}`);
    }
    // Pengoptimal isi malam hanya untuk dua tarif.
    await pg.selectOption('#preset', 'rumah');
    assert(await pg.isDisabled('#optimalkan-isi'), `${w}px: pengoptimal harus mati di tarif tunggal`);
    await pg.selectOption('#preset', 'pabrik');
    await pg.click('#optimalkan-isi');
    await pg.waitForFunction(() => /Dioptimalkan/.test(document.getElementById('status-isi').textContent), null, { timeout: 120000 });

    // Unggah CSV (titik koma, desimal koma, 30 menit) lalu jalankan.
    await pg.selectOption('#preset', 'rumah');
    await pg.setInputFiles('#berkas', { name: 'beban.csv', mimeType: 'text/csv', buffer: Buffer.from(csv) });
    await pg.waitForFunction(() => /^Berkas/.test(document.getElementById('status-data').textContent));
    let status = await pg.textContent('#status-data');
    // 36 langkah × 0,5 kW + 12 langkah × 1,25 kW, tiap langkah setengah jam = 16,5 kWh/hari.
    const kwhCsv = (16.5 * 365).toLocaleString('id-ID', { maximumFractionDigits: 0 });
    assert(/365 hari, 30 menit/.test(status) && status.includes(`Beban ${kwhCsv} kWh`), `${w}px CSV: ${status} (harap ${kwhCsv})`);
    await pg.selectOption('#resolusi', '60');
    status = await pg.textContent('#status-data');
    assert(/365 hari, 60 menit/.test(status) && status.includes(`Beban ${kwhCsv} kWh`), `${w}px CSV ke 60 menit: ${status}`);
    await pg.click('#jalankan'); await pg.waitForSelector('#g-npv svg path');

    // Unggah .xlsx: kolom waktu dilewati, PV dan beban dikenali dari namanya.
    await pg.setInputFiles('#berkas', { name: 'profil.xlsx', mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', buffer: xlsx });
    const id = (v) => Math.round(v).toLocaleString('id-ID');
    await pg.waitForFunction((lama) => { const t = document.getElementById('status-data').textContent; return /^Berkas/.test(t) && t !== lama; }, status, { timeout: 20000 });
    status = await pg.textContent('#status-data');
    assert(status.includes(`Beban ${id(kwhBeban)} kWh`) && status.includes(`PV ${id(kwhPV)} kWh`), `${w}px xlsx: ${status} (harap beban ${id(kwhBeban)}, PV ${id(kwhPV)})`);
    assert(await pg.$eval('#map-beban', (e) => e.selectedOptions[0].textContent) === 'Beban (kW)' && await pg.$eval('#map-pv', (e) => e.selectedOptions[0].textContent) === 'Produksi PV (kW)', `${w}px xlsx: tebakan kolom`);
    await pg.click('#jalankan'); await pg.waitForSelector('#g-npv svg path');
    await luap('setelah unggah');
    await pg.setInputFiles('#berkas', { name: 'rusak.xlsx', mimeType: 'application/octet-stream', buffer: Buffer.from('bukan zip') });
    await pg.waitForFunction(() => /tidak bisa dibaca/.test(document.getElementById('status-data').textContent));

    // Sizing.
    await pg.selectOption('#preset', 'rumah');
    await pg.click('.nav [data-buka=sizing]');
    await pg.click('#jalankan-ukuran');
    await pg.waitForSelector('#hasil-ukuran .garis-waktu', { timeout: 180000 });
    assert(await pg.$$eval('#hasil-ukuran .garis-waktu', (a) => a.length) === 2 && await pg.$$eval('#hasil-ukuran table', (a) => a.length) === 2, `${w}px: sizing harus menampilkan dua skenario umur`);
    const ukuran = await pg.textContent('#hasil-ukuran');
    assert(/kWp/.test(ukuran) && !/NaN|undefined|Infinity/.test(ukuran), `${w}px: hasil sizing`);
    await luap('sizing');
    // Baterai sangat mahal dan batas terkecil 0: hasilnya tanpa baterai, tanpa baris unit 0 kWh.
    await pg.fill('#bess-harga', '80000000'); await pg.fill('#cari-b-lo', '0');
    await pg.click('#jalankan-ukuran');
    await pg.waitForFunction(() => /tanpa baterai/.test(document.getElementById('status-ukuran').textContent), null, { timeout: 180000 });
    assert(await pg.$$eval('#hasil-ukuran table', (a) => a.length) === 0 && await pg.$$eval('#hasil-ukuran .bar.nol', (a) => a.length) === 2 && /Tanpa baterai/.test(await pg.textContent('#hasil-ukuran')), `${w}px: sizing tanpa baterai harus satu batang kosong per skenario dan tanpa tabel unit`);
    await luap('sizing tanpa baterai');
    assert(errs.length === 0, `${w}px: galat JavaScript: ${errs.join(' | ')}`);
    await pg.close();
  }
  await b.close();
  console.log(`PASS peramban: tiga skenario, multi-tahun, pengoptimal, unggah CSV dan .xlsx, sizing di 1280 dan 390 px`);
} else {
  console.log('LEWATI peramban: setel BASE=http://localhost:8080 untuk menguji lab di Chromium');
}

console.log(`PASS pv-bess: ${jumlah} pemeriksaan`);
