// Penjaga kurikulum per peran kerja (data/kurikulum-peran.js + kurikulum-peran.js).
//   node tests/kurikulum-peran.test.mjs        # tanpa browser
//
// Halaman Academy tidak lagi enam tingkat L1–L6, dan tidak punya tahap
// bersama (Fondasi & Keselamatan, Lanjutan). Tiap Academy langsung berisi
// peran kerja: unit kerja (Teori), lab (Praktik), dan proyek akhir. Bekal
// dasar, Pendalaman, dan Kit profesi ada DI DALAM peran sebagai bagian
// opsional yang tidak dihitung untuk sertifikat. data/app-data.js tidak
// diubah; mesin menyusun ulang CURRICULUM saat halaman dimuat. Yang dijaga:
//   1. data: setiap kode modul ada di kurikulum, satu modul hanya dipakai
//      sekali per Academy, setiap peran punya jenjang, unit kerja, dan proyek
//      akhir, setiap lab yang disebut memang ada; setiap peran (termasuk
//      skema asli) punya target sertifikasi dengan status yang sah;
//   2. mesin: tidak ada modul yang hilang atau dobel, setiap modul punya
//      tahap, modul milik sebuah Academy tetap tercatat sekali (katalog),
//      fondasi lama L1/L2 tidak disentuh; peran dulu, lalu wadah opsional;
//      modul K3 dasar (1.07–1.11) hanya menjadi unit kerja di empat peran
//      yang skema ujinya memerlukannya, dan bekal opsional K3 Listrik Academy;
//   3. kejujuran: unit tanpa modul disebut "Sedang ditulis" dan daftarnya
//      disengaja; proyek akhir disebut penilaian mandiri; skema/paket asli
//      (Energy Audit, ISO) tidak diberi proyek atau unit buatan;
//   4. cadangan: tanpa berkas data, mesin tidak mengubah apa pun (situs
//      kembali ke alur lama);
//   5. pemasangan di index.html dan halaman verifikasi;
//   6. yang dilihat peserta: ESA_KURIKULUM.tampilOpsional bernilai false, jadi
//      hanya modul unit kerja yang tampil (777), sementara susunan lengkap
//      tetap tersimpan untuk sertifikat lama. Bagian 2–3 diuji dengan sakelar
//      menyala, supaya modul opsional bisa ditampilkan lagi kapan saja.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const baca = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const sama = (a, b, pesan) => assert.equal(JSON.stringify(a), JSON.stringify(b), pesan);

// app-data.js mendeklarasikan sebagian datanya dengan const; diangkat ke
// konteks supaya bisa dibaca dari luar vm.
const ANGKAT = '\n;for (const [k, v] of [["CURRICULUM", typeof CURRICULUM !== "undefined" ? CURRICULUM : undefined], ["LEVELS", typeof LEVELS !== "undefined" ? LEVELS : undefined], ["LEVEL_OVERRIDES", typeof LEVEL_OVERRIDES !== "undefined" ? LEVEL_OVERRIDES : undefined], ["TRACK_EXTRA", typeof TRACK_EXTRA !== "undefined" ? TRACK_EXTRA : undefined]]) if (v) this[k] = v;';
function muat(berkas, opsional) {
  const simpan = {};
  const ctx = vm.createContext({ console });
  ctx.window = ctx;
  ctx.localStorage = { getItem: (k) => (k in simpan ? simpan[k] : null), setItem: (k, v) => { simpan[k] = String(v); } };
  ctx.document = { addEventListener() {}, dispatchEvent() {} };
  ctx.CustomEvent = function (n, o) { this.type = n; Object.assign(this, o); };
  for (const f of berkas) {
    vm.runInContext(baca(f) + ANGKAT, ctx, { filename: f });
    if (opsional !== undefined && ctx.ESA_KURIKULUM) ctx.ESA_KURIKULUM.tampilOpsional = opsional;
  }
  return ctx;
}

const lama = muat(['data/app-data.js']);
const BERKAS = ['data/app-data.js', 'academy-names.js', 'data/kurikulum-peran.js', 'kurikulum-peran.js'];
const c = muat(BERKAS, true);
const K = c.ESA_KURIKULUM;
assert(K && K.academy, 'data/kurikulum-peran.js memuat ESA_KURIKULUM');

// ---------- 1. Data ----------
const semuaKode = new Set(Object.values(lama.CURRICULUM).flat().map((m) => m.code));
const adaKode = (kode, di) => assert(semuaKode.has(kode), `${di}: kode modul ${kode} tidak ada di kurikulum`);
const unik = (daftar, di) => { const d = daftar.filter((x, i) => daftar.indexOf(x) !== i); sama(d, [], `${di}: modul dipakai dua kali`); };

// Tidak ada tahap bersama: gerbang keselamatan, fondasi bersama, pustaka, dan
// tahap kit profesi sudah dihapus dari data.
for (const k of ['gerbang', 'bersama', 'pustaka', 'profesi']) assert.equal(K[k], undefined, `data tidak lagi punya tahap bersama "${k}"`);
sama(Object.keys(K.rumpun).sort(), ['B', 'D', 'L', 'P']);
for (const [r, isi] of Object.entries(K.rumpun)) assert(isi.nama && !isi.modul, `rumpun ${r} hanya nama (untuk sertifikat lama), tanpa modul wajib`);
for (const k of ['dasar', 'pendalaman', 'kit']) assert(K[k].nama && /^Opsional/.test(K[k].untuk), `bagian ${k} disebut opsional`);
const K3_DASAR = ['1.07', '1.08', '1.09', '1.10', '1.11'];
// Peran yang skema ujinya memuat unit K3 M.71KKK02.015.1 dan tidak punya modul
// lain yang mengajarkannya: di sini K3 dasar menjadi satu unit kerja.
const PERAN_K3 = { S1: ['P1'], S2: ['P1', 'P4'], S3: ['P3'] };
const kitSemua = [...K.kit.P, ...K.kit.E, ...K.kit.A, ...K.kit.listrik.E, ...K.kit.listrik.A];
kitSemua.forEach((k) => adaKode(k, 'kit profesi'));
for (const j of ['P', 'E', 'A']) unik(K.kit[j], `kit profesi ${j}`);

const jalurBerkurikulum = Object.keys(lama.CURRICULUM).filter((k) => /^S\d+$/.test(k) && lama.CURRICULUM[k].length);
sama(Object.keys(K.academy).sort(), jalurBerkurikulum.sort(), 'setiap Academy berkurikulum punya susunan peran');

const teksLab = baca('index.html') + baca('academy-labs.js') + baca('data/lab-panduan.js');
const kosong = [], tanpaLab = [], kombinasi = {};
let jumlahPeran = 0;
for (const [t, a] of Object.entries(K.academy)) {
  assert(K.rumpun[a.rumpun], `${t}: rumpun ${a.rumpun} dikenal`);
  assert(a.peran.length >= 2 && a.peran.length <= 4, `${t}: 2–4 peran`);
  unik(a.peran.map((p) => p.id), `${t} id peran`);
  jumlahPeran += a.peran.length;
  for (const p of a.peran) {
    assert(['P', 'E', 'A'].includes(p.jenjang), `${t} ${p.id}: jenjang Pelaksana/Engineer/Ahli`);
    // Target sertifikasi: status kesiapan, tingkat kecocokan, dan daftar pintu uji.
    const st = p.sertifikasi;
    assert(st && ['A', 'B', 'C'].includes(st.siap) && ['selaras', 'sebagian', 'tiada'].includes(st.cocok), `${t} ${p.id}: sertifikasi punya siap dan cocok`);
    assert(Array.isArray(st.skema) && st.skema.length >= 1 && st.skema.length <= 5, `${t} ${p.id}: 1–5 skema`);
    for (const k of st.skema) {
      assert(['B', 'E', 'K', 'N', 'I', 'X'].includes(k.pintu) && k.nama && k.nama.length >= 8, `${t} ${p.id}: skema punya pintu dan nama`);
      assert(!k.sid || (k.pintu === 'B' && k.lsp && k.unit > 0), `${t} ${p.id} ${k.sid}: skema resmi BNSP mencatat lembaga dan jumlah unit`);
    }
    // "Ada uji resmi" hanya bila memang ada skema selain penanda "belum ada".
    if (st.siap !== 'C') assert(st.skema.some((k) => k.pintu !== 'X'), `${t} ${p.id}: siap ${st.siap} tetapi tanpa skema`);
    if (st.cocok === 'selaras') assert(st.skema.some((k) => k.sid), `${t} ${p.id}: selaras harus menunjuk skema resmi`);
    kombinasi[`${st.siap}/${st.cocok}`] = (kombinasi[`${st.siap}/${st.cocok}`] || 0) + 1;
    if (a.asli) {
      // Skema BNSP dan paket ISO memakai tahap aslinya: tanpa unit atau proyek buatan.
      assert.match(p.id, /^L[3-6]$/, `${t} ${p.id}: skema asli memakai tahap lama`);
      assert(!p.unit && !p.proyek, `${t} ${p.id}: skema asli tidak diberi unit kerja atau proyek`);
      continue;
    }
    assert.match(p.id, /^P[1-4]$/); assert(p.nama && p.nama.length >= 6, `${t} ${p.id}: punya nama`);
    assert(p.proyek && p.proyek.length >= 15, `${t} ${p.id}: punya proyek akhir`);
    assert(p.unit.length >= 2 && p.unit.length <= 8, `${t} ${p.id}: 2–8 unit kerja (ada ${p.unit.length})`);
    p.unit.forEach((u, i) => {
      assert(u.nama && Array.isArray(u.modul), `${t} ${p.id} unit ${i + 1}: nama dan daftar modul`);
      u.modul.forEach((k) => adaKode(k, `${t} ${p.id}`));
      if (!u.modul.length) kosong.push(`${t} ${p.id} u${i + 1}`);
    });
    assert(p.unit.some((u) => u.modul.length), `${t} ${p.id}: setidaknya satu unit berisi modul`);
    for (const l of p.lab || []) assert(teksLab.includes(`'${l}'`) || teksLab.includes(`"${l}"`), `${t} ${p.id}: lab ${l} tidak dikenal`);
    if (!(p.lab || []).length) tanpaLab.push(`${t} ${p.id}`);
    // Modul K3 dasar hanya ada di peran yang ujiannya memerlukannya, sebagai satu
    // unit kerja penuh yang tidak mengubah rubrik Proyek akhir.
    const k3 = p.unit.filter((u) => u.modul.some((k) => K3_DASAR.includes(k)));
    sama(k3.map((u) => u.modul), (PERAN_K3[t] || []).includes(p.id) ? [K3_DASAR] : [], `${t} ${p.id}: unit kerja K3 dasar`);
    assert(k3.every((u) => u.diLuarRubrik), `${t} ${p.id}: unit K3 tidak menambah kriteria rubrik`);
  }
  if (a.asli) { assert.equal(a.dasar, undefined, `${t}: skema asli tanpa bekal dasar buatan`); continue; }
  unik(a.peran.flatMap((p) => p.unit.flatMap((u) => u.modul)).filter((k) => !K3_DASAR.includes(k)), `${t} antar-peran`);
  a.peran.forEach((p) => unik(p.unit.flatMap((u) => u.modul), `${t} ${p.id}`));
  // Bekal dasar: daftar pendek pilihan per bidang, bukan seluruh fondasi.
  assert(Array.isArray(a.dasar) && a.dasar.length >= 4 && a.dasar.length <= 13, `${t}: 4–13 modul bekal dasar (ada ${(a.dasar || []).length})`);
  a.dasar.forEach((k) => adaKode(k, `${t} bekal dasar`)); unik(a.dasar, `${t} bekal dasar`);
  // K3 dasar hanya jadi bekal di K3 Listrik Academy, karena itu memang bidangnya.
  sama(a.dasar.filter((k) => K3_DASAR.includes(k)), t === 'S8' ? K3_DASAR : [], `${t}: modul K3 dasar di bekal`);
}
assert.equal(jumlahPeran, 74, 'jumlah peran kerja (ubah angka ini bila daftar peran memang diubah)');
// Unit yang materinya belum ada tampil sebagai "Sedang ditulis". Daftarnya
// dikunci supaya unit kosong baru tidak masuk tanpa disadari; kurangi daftar
// ini begitu materinya ditulis.
// Sejak susunan beracuan skema resmi, unit kerja tanpa modul sudah dilebur
// ke unit lain; daftar ini kosong dan harus tetap kosong.
sama(kosong.sort(), [], 'daftar unit kerja tanpa modul');
// Daftar peran tanpa lab berpanduan juga dikunci (lab hanya pengayaan).
sama(tanpaLab.sort(), ['S11 P4', 'S18 P3', 'S19 P2', 'S2 P3', 'S21 P3', 'S22 P3', 'S23 P3', 'S9 P3'], 'daftar peran tanpa lab');
// Sebaran status sertifikasi dikunci supaya label "Ada uji resmi" tidak
// bertambah tanpa pemeriksaan sumber. Ubah angka ini bila datanya memang diperbarui.
sama(Object.entries(kombinasi).sort(), Object.entries({ 'A/selaras': 20, 'A/sebagian': 20, 'B/sebagian': 2, 'B/tiada': 1, 'C/sebagian': 5, 'C/tiada': 26 }).sort(), 'sebaran status sertifikasi');
console.log(`PASS data    : ${Object.keys(K.academy).length} Academy, ${jumlahPeran} peran, kode modul sah dan tidak dobel, ${kosong.length} unit sedang ditulis`);

// ---------- 2. Mesin ----------
sama(c.CURRICULUM.L1.map((m) => [m.code, m.level]), lama.CURRICULUM.L1.map((m) => [m.code, m.level]), 'fondasi lama L1 tidak disentuh');
sama(c.CURRICULUM.L2.map((m) => [m.code, m.level]), lama.CURRICULUM.L2.map((m) => [m.code, m.level]), 'fondasi lama L2 tidak disentuh');
for (const [t, a] of Object.entries(K.academy)) {
  const tahap = c.esaTahapJalur(t);
  const ids = tahap.map((s) => s.id);
  const peran = tahap.filter((s) => s.jenis === 'peran').map((s) => s.id);
  sama(peran, a.peran.map((p) => p.id), `${t}: peran sesuai data`);
  // Peran dulu, lalu hanya wadah modul opsional. Tidak ada tahap bersama.
  sama(ids.slice(0, peran.length), peran, `${t}: layar pertama langsung peran`);
  const wadah = tahap.slice(peran.length);
  assert(wadah.every((s) => s.jenis === 'opsional' && ['B0', 'D1', 'K1'].includes(s.id)), `${t}: selain peran hanya wadah opsional (${wadah.map((s) => s.id)})`);
  assert(!ids.some((id) => /^F[0-9]|^D0$/.test(id)), `${t}: tanpa tahap Fondasi, Gerbang, atau Pustaka`);
  assert(tahap.every((s) => !s.grup), `${t}: tidak ada grup tahap`);
  sama(c.esaPeranJalur(t).map((s) => s.id), peran);
  if (a.asli) sama(wadah, [], `${t}: skema asli tanpa wadah opsional`);
  const X = c.TRACK_EXTRA[t];
  assert(X.customStages && X.skipCommon && X.peran, `${t}: ditandai jalur per peran`);

  const modul = c.CURRICULUM[t];
  // K3 dasar boleh menjadi unit kerja di dua peran Academy yang sama; lainnya sekali.
  unik(modul.map((m) => (K3_DASAR.includes(m.code) ? `${m.code}|${m.level}` : m.code)), `${t} sesudah disusun`);
  sama(modul.filter((m) => !ids.includes(m.level)).map((m) => m.code), [], `${t}: setiap modul punya tahap`);
  // Modul milik Academy ini tetap ada, sekali, dan mengingat tingkat lamanya.
  const milik = modul.filter((m) => !m.bersama);
  sama(milik.map((m) => m.code).sort(), lama.CURRICULUM[t].map((m) => m.code).sort(), `${t}: tidak ada modul yang hilang atau bertambah`);
  const tingkatLama = Object.fromEntries(lama.CURRICULUM[t].map((m) => [m.code, m.level]));
  for (const m of milik) assert.equal(m.levelAsli || m.level, tingkatLama[m.code], `${t} ${m.code}: tingkat lama tercatat`);
  for (const m of modul.filter((x) => x.bersama)) assert(m.jalurAsal && m.jalurAsal !== t, `${t} ${m.code}: salinan mencatat jalur asalnya`);
  // Modul K3 dasar: satu salinan per peran yang memerlukannya, dan bekal opsional S8.
  sama(modul.filter((m) => K3_DASAR.includes(m.code)).map((m) => `${m.code}:${m.level}`), t === 'S8' ? K3_DASAR.map((k) => `${k}:B0`) : (PERAN_K3[t] || []).flatMap((id) => K3_DASAR.map((k) => `${k}:${id}`)), `${t}: modul K3 dasar`);
  const kodeTahap = (id) => c.esaModulTahap(t, id).map((m) => m.code);
  const semuaInti = a.asli ? [] : a.peran.flatMap((p) => p.unit.flatMap((u) => u.modul));
  for (const p of a.peran) {
    const s = c.esaTahapInfo(t, p.id);
    const isi = c.esaModulTahap(t, p.id);
    assert(isi.length > 0, `${t} ${p.id}: peran berisi modul`);
    if (a.asli) { assert.equal(s.unit, null, `${t} ${p.id}: skema asli tanpa unit kerja`); assert.equal(c.esaProyekStatus(t, p.id).ada, false); sama([s.dasar, s.lanjut], [[], []]); continue; }
    // Modul peran = persis modul unit kerjanya: bekal dan lanjutan tidak ikut dihitung.
    sama(isi.map((m) => m.code).sort(), [...new Set(p.unit.flatMap((u) => u.modul))].sort(), `${t} ${p.id}: modul peran hanya modul unit kerja`);
    // Bekal dasar: dari daftar Academy, tanpa mengulang modul unit kerja.
    sama(s.dasar, a.dasar.filter((k) => !semuaInti.includes(k)), `${t} ${p.id}: bekal dasar`);
    assert(s.dasar.every((k) => kodeTahap('B0').includes(k)), `${t} ${p.id}: bekal dasar tercatat di wadah B0`);
    // Lanjutan: Pendalaman lalu Kit profesi, tiap modulnya ada di wadahnya,
    // tidak mengulang modul unit kerja atau bekal.
    assert(s.lanjut.length >= 1 && s.lanjut.every((g) => ['D1', 'K1'].includes(g.id) && g.nama && g.modul.length), `${t} ${p.id}: lanjutan opsional`);
    sama(s.lanjut.map((g) => g.id), s.lanjut.map((g) => g.id).sort(), `${t} ${p.id}: Pendalaman sebelum Kit profesi`);
    for (const g of s.lanjut) {
      unik(g.modul, `${t} ${p.id} ${g.id}`);
      sama(g.modul.filter((k) => !kodeTahap(g.id).includes(k)), [], `${t} ${p.id}: modul ${g.id} tercatat di wadahnya`);
      sama(g.modul.filter((k) => semuaInti.includes(k) || s.dasar.includes(k)), [], `${t} ${p.id}: ${g.id} tidak mengulang unit kerja atau bekal`);
    }
    // Urutan modul mengikuti urutan unit kerja, bukan kode lama.
    const urut = p.unit.flatMap((u) => u.modul).filter((k) => isi.some((m) => m.code === k));
    sama(isi.map((m) => m.code), urut, `${t} ${p.id}: modul berurutan per unit kerja`);
    assert.equal(c.LEVEL_OVERRIDES[`${t}_${p.id}`].name, p.nama);
    const pr = c.esaProyekStatus(t, p.id);
    assert.equal(pr.ada, true); assert.equal(pr.kriteria.length, p.unit.filter((u) => !u.diLuarRubrik).length + 2, `${t} ${p.id}: satu kriteria per unit kerja bidang + dua umum`);
    assert.equal(pr.selesai, false);
  }
  if (!a.asli) {
    // Setiap modul pendalaman muncul di tepat satu jenjang peran, jadi tidak
    // ada modul Academy yang tak terjangkau dari halaman peran.
    const dalam = a.peran.flatMap((p) => (c.esaTahapInfo(t, p.id).lanjut.find((g) => g.id === 'D1') || { modul: [] }).modul);
    sama([...new Set(dalam)].sort(), kodeTahap('D1').sort(), `${t}: semua modul pendalaman terjangkau dari peran`);
    const kit = a.peran.flatMap((p) => (c.esaTahapInfo(t, p.id).lanjut.find((g) => g.id === 'K1') || { modul: [] }).modul);
    sama([...new Set(kit)].sort(), kodeTahap('K1').sort(), `${t}: semua modul kit terjangkau dari peran`);
  }
}
// Saringan katalog: fondasi lama dan bekal dasar satu kelompok, peran per jenjang.
sama(c.ESA_KELOMPOK_TAHAP.map((k) => k.id), ['fondasi', 'P', 'E', 'A', 'dalam', 'kit']);
assert.equal(c.esaKelompokTahap('L1', 'L1'), 'fondasi'); assert.equal(c.esaKelompokTahap('S1', 'B0'), 'fondasi');
assert.equal(c.esaKelompokTahap('S1', 'P1'), K.academy.S1.peran[0].jenjang); assert.equal(c.esaKelompokTahap('S1', 'D1'), 'dalam');
assert.equal(c.esaKelompokTahap('S1', 'K1'), 'kit'); assert.equal(c.esaKelompokTahap('S6', 'L3'), K.academy.S6.peran[0].jenjang);
console.log('PASS mesin   : peran saja tanpa tahap bersama, bekal & lanjutan opsional di dalam peran, K3 dasar hanya di empat peran, tidak ada modul hilang/dobel, L1/L2 utuh');

// ---------- 3. Kejujuran ----------
// Proyek: centang penuh dulu, baru boleh dinyatakan selesai; mencabut centang membatalkan.
{
  const [t, p] = ['S1', K.academy.S1.peran[0]];
  c.esaProyekSelesai(t, p.id);
  assert.equal(c.esaProyekStatus(t, p.id).selesai, false, 'tidak bisa selesai sebelum rubrik penuh');
  const n = c.esaProyekStatus(t, p.id).kriteria.length;
  for (let i = 0; i < n; i++) c.esaProyekCentang(t, p.id, i, true);
  assert.equal(c.esaProyekStatus(t, p.id).penuh, true); assert.equal(c.esaProyekStatus(t, p.id).selesai, false, 'centang penuh belum berarti selesai');
  c.esaProyekSelesai(t, p.id);
  assert.equal(c.esaProyekStatus(t, p.id).selesai, true);
  c.esaProyekCentang(t, p.id, 0, false);
  assert.equal(c.esaProyekStatus(t, p.id).selesai, false, 'mencabut satu centang membatalkan status selesai');
  const html = c.esaProyekHtml(t, p.id);
  assert.match(html, /Penilaian mandiri: tidak ada berkas yang diunggah dan tidak ada penilai yang memeriksa\./);
  assert.match(html, /bukan sertifikat kompetensi BNSP/);
  assert.equal(c.esaProyekHtml('S6', 'L3'), '', 'skema asli tanpa proyek akhir');
}
// Gerbang keselamatan dan mesin Sertifikasi sudah dihapus dari aplikasi.
for (const f of ['esaGerbang', 'esaTahapBersama', 'esaSertifikasiHtml', 'esaSertifikasiRingkas', 'esaSertifikasiCakupan']) assert.equal(typeof c[f], 'undefined', `${f} sudah dihapus`);
const mesin = baca('kurikulum-peran.js');
assert.match(mesin, /'Sedang ditulis'/); assert.match(mesin, /Materi unit ini sedang ditulis\. Unit lain di peran ini sudah bisa dipelajari\./);
assert(!/Gerbang Keselamatan|skema-sertifikasi/.test(mesin), 'mesin tidak lagi menyebut gerbang atau memuat data skema');
// Daftar Teori: bekal dasar tertutup di atas unit kerja, lanjutan opsional di bawahnya.
{
  const kartu = (isi) => isi.map((m) => `<article class="crs-card" data-kode="${m.code}" data-level="${m.level}"></article>`).join('');
  const s1 = c.esaTahapInfo('S1', 'P1');
  const grid = c.esaGridUnitPeran('S1', s1, c.esaModulTahap('S1', 'P1'), kartu);
  const iDasar = grid.indexOf('data-ops="dasar"'), iUnit = grid.indexOf('esa-unit'), iLanjut = grid.indexOf('Lanjut, kalau kamu mau'), iDalam = grid.indexOf('data-ops="pendalaman"'), iKit = grid.indexOf('data-ops="kit"');
  assert(iDasar >= 0 && iDasar < iUnit && iUnit < iLanjut && iLanjut < iDalam && iDalam < iKit, 'urutan: bekal dasar → unit kerja → lanjutan (pendalaman, kit)');
  assert(!/<details class="esa-ops" data-ops="dasar" open/.test(grid), 'bekal dasar tertutup sampai dibuka');
  assert.equal((grid.match(/class="esa-ops-tanda">Opsional</g) || []).length, 3, 'ketiga bagian diberi tanda Opsional');
  for (const k of s1.dasar) assert(grid.includes(`data-kode="${k}" data-level="B0"`), `bekal ${k} tampil dengan tingkat B0`);
  assert(K3_DASAR.every((k) => grid.includes(`data-kode="${k}" data-level="P1"`)), 'halaman Teori S1 P1 memuat kelima modul K3 dasar sebagai modul peran');
  assert(!K3_DASAR.some((k) => c.esaModulTahap('S1', 'P2').some((m) => m.code === k)), 'Perancang Instalasi (S1 P2) tanpa modul K3 dasar');
}
console.log('PASS jujur   : rubrik penuh dulu baru selesai, proyek disebut penilaian mandiri, bagian opsional diberi tanda, unit kosong disebut apa adanya');

// ---------- 4. Cadangan: tanpa berkas data, tidak ada yang berubah ----------
{
  const tanpa = muat(['data/app-data.js', 'academy-names.js', 'kurikulum-peran.js']);
  assert.equal(typeof tanpa.esaTahapJalur, 'undefined', 'mesin tidak aktif tanpa data');
  for (const t of Object.keys(lama.CURRICULUM)) sama(tanpa.CURRICULUM[t].map((m) => [m.code, m.level]), lama.CURRICULUM[t].map((m) => [m.code, m.level]), `${t}: kurikulum lama utuh`);
  assert(!tanpa.TRACK_EXTRA.S1 || !tanpa.TRACK_EXTRA.S1.peran, 'S1 tetap jalur lama');
}
console.log('PASS cadangan: tanpa data/kurikulum-peran.js kurikulum lama tidak berubah');

// ---------- 5. Pemasangan ----------
const html = baca('index.html');
const posisi = (pola) => { const m = html.match(pola); assert(m, `index.html memuat ${pola}`); return m.index; };
const pData = posisi(/<script src="\/data\/kurikulum-peran\.js\?v=\d+"><\/script>/);
const pMesin = posisi(/<script src="\/kurikulum-peran\.js\?v=\d+"><\/script>/);
const pApp = posisi(/<script src="\/data\/app-data\.js[^"]*"><\/script>/);
assert(pApp < pData && pData < pMesin, 'urutan muat: app-data → data peran → mesin');
assert(pMesin < posisi(/<script src="\/academy-journey\.js\?v=\d+"/), 'mesin dimuat sebelum halaman Academy');
assert.match(html, /const tahapPeran = \(trackExtra\.peran && typeof window\.esaTahapJalur === 'function' && window\.esaTahapJalur\(trackId\)\) \|\| null;/, 'renderLevels memakai tahap per peran bila ada');
assert.match(html, /if \(!m\.bersama\) push\(m, tid, meta\.name/, 'katalog tidak menghitung salinan modul bersama dua kali');
assert.match(html, /s\.levels\.indexOf\(it\.kelompok\) === -1/, 'saringan katalog memakai kelompok tahap');
const verif = baca('verify.html');
assert.match(verif, /<script src="\/data\/kurikulum-peran\.js\?v=\d+"><\/script>/, 'verifikasi mengenal nama peran');
// Halaman verifikasi menampilkan nama peran, bukan kode tahap.
{
  const v = vm.createContext({});
  v.window = v; v.document = { getElementById: () => ({ value: '' }) }; v.URLSearchParams = URLSearchParams; v.setTimeout = () => 0;
  v.location = { search: '' }; v.window.location = v.location;
  vm.runInContext(baca('academy-names.js') + baca('data/kurikulum-peran.js'), v);
  const skrip = [...verif.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]).find((x) => x.includes('function labelLevel'));
  vm.runInContext(skrip, v);
  const p1 = K.academy.S1.peran[0];
  const a = v.labelLevel('LULUS-P1', 'S1');
  assert(a.includes(`peran kerja ${p1.nama}`) && a.includes('Electrical Installation Academy') && !/Teori \+ Praktik/.test(a) && /bukan sertifikat kompetensi BNSP/.test(a), a);
  assert.match(v.labelLevel('LULUS-L3', 'S6'), /Kelulusan Pelatihan — Energy Audit Academy · skema L3[\s\S]*bukan sertifikat kompetensi BNSP/);
  assert.match(v.labelLevel('LULUS', 'S3'), /Kelulusan Pelatihan — Distribution Academy<br>/);
  assert.equal(v.labelLevel('F0', 'S1'), 'Gerbang Keselamatan — semua jalur', 'sertifikat tahap lama tetap terbaca');
  assert.equal(v.labelLevel('P1', 'S1'), `${p1.nama} — Electrical Installation Academy`);
  assert.equal(v.labelLevel('L3', 'S6'), 'L3 — Energy Audit Academy', 'sertifikat tingkat lama tetap terbaca');
}
console.log('PASS pasang  : urutan skrip, katalog tanpa dobel, verifikasi menyebut nama peran');

// ---------- 6. Yang dilihat peserta: hanya modul unit kerja ----------
{
  const v = muat(BERKAS);
  assert.equal(v.ESA_KURIKULUM.tampilOpsional, false, 'modul opsional disembunyikan');
  assert.equal(v.esaTampilOpsional(), false);
  const wajib = new Set();
  for (const [t, a] of Object.entries(K.academy)) {
    const kode = a.asli ? lama.CURRICULUM[t].filter((m) => a.peran.some((p) => p.id === m.level)).map((m) => m.code) : a.peran.flatMap((p) => p.unit.flatMap((u) => u.modul));
    kode.forEach((k) => wajib.add(k));
    sama(v.esaTahapJalur(t).map((s) => s.id), a.peran.map((p) => p.id), `${t}: halaman Academy hanya berisi peran`);
    assert(v.esaTahapJalur(t).every((s) => !s.dasar.length && !s.lanjut.length), `${t}: tanpa bagian opsional`);
    sama(v.CURRICULUM[t].map((m) => m.code).sort(), kode.slice().sort(), `${t}: hanya modul unit kerja, satu per peran yang memakainya`);
    for (const id of ['B0', 'D1', 'K1']) assert.equal(v.LEVEL_OVERRIDES[`${t}_${id}`], undefined, `${t}: wadah ${id} tidak tersisa`);
    // Progres peran sama persis dengan susunan lengkap: menyembunyikan modul
    // opsional tidak mengubah syarat sertifikat.
    for (const p of a.peran) sama(v.esaModulTahap(t, p.id).map((m) => m.code), c.esaModulTahap(t, p.id).map((m) => m.code), `${t} ${p.id}: isi peran tidak berubah`);
  }
  sama([v.CURRICULUM.L1, v.CURRICULUM.L2], [[], []], 'fondasi lama tidak ditampilkan tersendiri');
  const tampil = new Set(Object.values(v.CURRICULUM).flat().map((m) => m.code));
  sama([...tampil].sort(), [...wajib].sort());
  assert.equal(tampil.size, 777, 'jumlah modul yang tampil (ubah bersama angka di beranda bila susunan peran berubah)');
  // Tidak ada yang hilang: susunan lengkap masih bisa dibaca.
  const arsip = new Set(Object.keys(v.CURRICULUM).flatMap((k) => v.esaModulLengkap(k).map((m) => m.code)));
  assert.equal(arsip.size, semuaKode.size, 'semua modul lama tetap tersimpan');
  sama(v.esaModulLengkap('L1').map((m) => m.code), lama.CURRICULUM.L1.map((m) => m.code));
  for (const k of semuaKode) {
    assert(v.esaModulKode(k), `${k}: data modul tetap terbaca`);
    const kini = v.esaTempatModul(k);
    assert.equal(!!kini, tampil.has(k), `${k}: tempat tampil`);
    if (kini) assert(v.esaModulTahap(kini.track, kini.level).some((m) => m.code === k), `${k}: benar ada di ${kini.track} ${kini.level}`);
  }
  sama(v.esaTempatModul('1.18'), { track: 'S1', level: 'P1' }, 'modul fondasi yang dipakai peran dibuka dari perannya');
  assert.equal(v.esaTempatModul('1.02'), null); assert.equal(v.esaAsalModul('1.02'), 'L1');
  const s1 = v.esaTahapInfo('S1', 'P1');
  const grid = v.esaGridUnitPeran('S1', s1, v.esaModulTahap('S1', 'P1'), (isi) => isi.map((m) => m.code).join());
  assert(grid.includes('esa-unit') && !/data-ops=|Opsional|Lanjut, kalau kamu mau/.test(grid), 'daftar Teori tanpa bagian opsional');
  // Rekomendasi modul di peta karir hanya menunjuk modul yang tampil.
  const peta = JSON.parse(baca('peta-karir.html').match(/const CURRICULUM_MINI = (\[.*?\]);/s)[1]);
  assert(peta.length > 100);
  sama(peta.filter((m) => !v.esaModulTahap(m.track, m.level).some((x) => x.code === m.code)).map((m) => m.code), [], 'peta karir: jalankan node tools/build-peta-karir-modul.mjs');
}
console.log('PASS tampil  : 777 modul unit kerja, 758 modul opsional tersembunyi tetapi tersimpan, isi peran tidak berubah');
