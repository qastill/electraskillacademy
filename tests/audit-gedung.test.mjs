// Penjaga Praktikum Audit Energi Gedung. Dijalankan: node tests/audit-gedung.test.mjs
//
// Latar: pemilik platform meminta praktikum Energy Auditor berbahasa
// Indonesia dengan alur seperti BEAT (data gedung → detail operasional per
// sistem → ringkasan energi), ditambah kasus latihan berpenilaian. Mesin hitung
// ada di audit-gedung-engine.js, kasus di audit-gedung-kasus.js, antarmuka di
// audit-gedung.html.
//
// Yang dijaga:
//   1. rumus inti benar terhadap hitungan tangan (AC, chiller, ventilasi SFP,
//      lampu + LPD SNI, lift 7,5%, PLTS + tagihan, IKE, emisi);
//   2. tiap kasus wajar dan kuncinya tidak ambigu: model dekat tagihan,
//      tindakan terbesar unggul jelas, ada pengecoh yang tidak berlaku,
//      posisi pembanding bervariasi antar kasus;
//   3. penilaian: jawaban kunci = 100, jawaban kosong = 0, centang dinilai
//      per opsi;
//   4. halaman memuat mesin dan kasus, mencantumkan atribusi Apache-2.0 tanpa
//      meniru merek BEAT/GGGI, dan terdaftar sebagai simulator S6 ber-embed
//      dengan panduan lab;
//   5. bila BASE diberikan (server lokal), alur kasus di peramban berjalan
//      tanpa galat dan tanpa luapan horizontal di 390 px.

import { sebagaiMember } from './bantu-akses.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const A = require(path.join(ROOT, 'audit-gedung-engine.js'));
require(path.join(ROOT, 'audit-gedung-kasus.js'));
const dekat = (a, b, tol = 1e-6) => assert(Math.abs(a - b) <= Math.abs(b) * tol + 1e-9, `${a} ≠ ${b}`);

// ---------------------------------------------------------------- 1. rumus
const jd = { jam: 10, hari: 5, minggu: 52 };
{
  // AC split 2 × 12.000 BTU/jam, EER 10,236 BTU/jam/W → COP 3,0
  const r = A.hitungPendingin({ tipe: 'split', kap: 12000, kapSat: 'btu', unit: 2, efMetrik: 'eer_btu', efNilai: 3 * 3.412, beban: 100, refrigeran: 'R-32', kg: 1, bocor: 10, tahun: 2022 }, jd);
  dekat(r.kwtr, 3.516 / 3);
  dekat(r.kwh, 3.516 * 2 / 3 * 2600);
  dekat(r.bocorT, 2 * 1 * 0.10 * 675 / 1000);
}
{
  // Chiller: 2 × 300 TR × 50% × 0,7 kW/TR × 2.600 jam + pompa 40 kW × 2.600
  const r = A.hitungPendingin({ tipe: 'chillerAir', kapTr: 300, unit: 2, efMetrik: 'kwtr', efNilai: 0.7, beban: 50, auxKw: 40, refrigeran: 'R-134a', kg: '', bocor: '', tahun: 2010 }, jd);
  dekat(r.eKomp, 600 * 0.5 * 0.7 * 2600);
  dekat(r.eAux, 40 * 2600);
  dekat(r.kgPerUnit, 300 * 0.6 + 100);           // muatan bawaan BEAT
  assert.equal(r.bocorPersen, 10);                // umur ≥ 7 tahun
  const cop = A.hitungPendingin({ tipe: 'chillerUdara', kapTr: 100, unit: 1, efMetrik: 'cop', efNilai: 2.98, beban: 100, refrigeran: 'R-410A' }, jd);
  dekat(cop.kwtr, 3.516 / 2.98);
}
{
  const r = A.hitungVentilasi({ tipe: 'ahu', unit: 2, metode: 'sfp', aliran: 1000, aliranSat: 'cfm', sfp: 0.5 }, jd);
  dekat(r.kW, 1000 * 1.699 * 0.5 / 1000 * 2);
  const k = A.hitungVentilasi({ tipe: 'kipas', unit: 10, dayaW: 250 }, jd);
  dekat(k.kwh, 2.5 * 2600);
}
{
  const r = A.hitungCahaya({ ruang: 'kantor_kerja', luas: 100, lampu: 'tl_t8', fixture: 10, tabung: 2, watt: 46, sensor: 'ya' }, jd);
  dekat(r.kW, 0.92);
  dekat(r.lpd, 9.2);
  assert.equal(r.batas, 7.53);
  assert.equal(r.lebih, true);
  dekat(r.kwh, 0.92 * 2600 * 0.8);
  const hid = A.hitungCahaya({ ruang: 'parkir', luas: 100, lampu: 'metal_halide', fixture: 1, watt: 100, sensor: 'ya' }, jd);
  assert.equal(hid.sensor, false, 'sensor tidak berlaku untuk HID');
}
{
  // Gedung kecil: lift diperkirakan 7,5%, peralatan 25% (kantor), PLTS + tagihan.
  const p = A.proyekKosong();
  Object.assign(p.gedung, { nama: 'Uji', tipe: 'kantor', subtipe: 'Kelas A', gfa: 1000, luasAC: 800, tagihan: 100000 });
  Object.assign(p.jadwal, { jam: 10, hari: 5, minggu: 52, setpoint: 25, pvMode: 'kwh', pvKwh: 20000, bms: 'ya' });
  p.cahaya.push({ ruang: 'kantor_kerja', luas: 1000, lampu: 'led_panel', fixture: 200, tabung: 1, watt: 30, sensor: 'tidak' });
  p.lift.lift = 1;
  const H = A.hitung(p);
  dekat(H.eLight, 6 * 2600);
  dekat(H.eLift, 0.075 * H.eLight);
  dekat(H.ePlug, 0.25 * (H.eLight + H.eLift));
  dekat(H.konsumsi, 120000);
  dekat(H.impor, 100000);
  dekat(H.ike, 120);
  dekat(H.emListrik, 100000 * 0.78 / 1000);
  assert.equal(H.basis, 'tagihan');
  assert.equal(H.tingkat.kode, 'terbaik');        // 120 ≤ 136
  // Model tanpa tagihan: PLTS mengurangi impor, IKE tetap bruto.
  p.ekon.pakaiTagihan = 'tidak';
  const M = A.hitung(p);
  dekat(M.konsumsi, M.model);
  dekat(M.impor, M.model - 20000);
  // Tindakan yang sudah terpasang tidak berlaku.
  const ecm = Object.fromEntries(M.ecm.daftar.map(x => [x.id, x]));
  assert.equal(ecm.led.berlaku, false);
  assert.equal(ecm.bms.berlaku, false);
  assert.equal(ecm.setpoint.berlaku, false);
  assert.equal(ecm.sensor.berlaku, true);
  dekat(ecm.sensor.dKwh, 0.2 * M.eLight);
}
{
  // Pembanding: RS tidak memakai praktik terbaik (447 > 214).
  const b = A.pembanding({ tipe: 'rs', subtipe: 'RS swasta' });
  assert.equal(b.best, null);
  assert.equal(A.tingkat(200, b).kode, 'bawah');
  assert.equal(A.tingkat(250, b).kode, 'atas');
  assert.equal(A.pembanding({ tipe: 'industri' }), null);
  assert.equal(A.pembanding({ tipe: 'kantor', gfa: 1000, luasAC: 300 }).nas, 158);
  assert.equal(A.pembanding({ tipe: 'hotel', subtipe: 'Bintang 5' }).nas, 196);
}
{
  // Boiler LPG → pompa kalor: bahan bakar hilang, listrik naik panas/3,3.
  const p = A.proyekKosong();
  Object.assign(p.gedung, { tipe: 'hotel', subtipe: 'Bintang 3', gfa: 1000 });
  p.airPanas.push({ tipe: 'boiler', bbm: 'lpg', konsumsi: 1000, efisiensi: 80, kapasitasKw: 50 });
  p.na.alat = true;
  const H = A.hitung(p);
  const fuel = 1000 * 47.3 / 3.6;
  dekat(H.fuelKwh, fuel);
  const hp = H.ecm.daftar.find(x => x.id === 'heatPump');
  dekat(hp.dFuel, fuel);
  dekat(hp.dKwh, -fuel * 0.8 / 3.3);
  dekat(H.emBbm, fuel * 63.1 * 3.6 / 1000 / 1000);
}

// ---------------------------------------------------------------- 2. kasus
assert.equal(A.KASUS.length, 4, 'harus ada 4 kasus latihan');
const tingkatKasus = new Set();
for (const k of A.KASUS) {
  const H = A.hitung(k.data);
  assert(Math.abs(H.deviasi) <= 5, `${k.id}: model menyimpang ${H.deviasi.toFixed(1)}% dari tagihan`);
  assert(H.ike > 100 && H.ike < 450, `${k.id}: IKE ${H.ike} tidak wajar`);
  tingkatKasus.add(H.tingkat.kode);
  assert(/fiktif/.test(k.data.gedung.nama), `${k.id}: nama gedung harus ditandai fiktif`);
  for (const id of k.pilihanEcm) assert(A.ECM[id], `${k.id}: ECM ${id} tidak dikenal`);
  const ecm = Object.fromEntries(H.ecm.daftar.map(x => [x.id, x]));
  assert(k.pilihanEcm.some(id => !ecm[id].berlaku), `${k.id}: tidak ada pengecoh yang tidak berlaku`);
  assert(k.pilihanEcm.includes(H.ecm.terbesar), `${k.id}: tindakan terbesar tidak ada di pilihan`);
  const [a, b] = H.ecm.urutMandiri.map(id => ecm[id].mandiri);
  assert(a >= b * 1.15, `${k.id}: tindakan terbesar hanya unggul ${((a / b - 1) * 100).toFixed(0)}%`);
  const pb = ecm[k.paybackEcm];
  assert(pb.berlaku && pb.payback > 0, `${k.id}: tindakan soal payback harus berlaku dan berbiaya`);
  const soal = A.soalKasus(k);
  assert.equal(soal.length, 8);
  assert.equal(soal.reduce((s, q) => s + q.bobot, 0), 100, `${k.id}: bobot soal harus 100`);
  for (const q of soal) {
    if (q.jenis === 'angka') assert(Number.isFinite(q.kunci) && q.kunci > 0, `${k.id}/${q.id}: kunci tidak sah`);
    if (q.jenis === 'pilih') assert(q.pilihan.some(o => o.id === q.kunci), `${k.id}/${q.id}: kunci tidak ada di pilihan`);
  }

  // ---------------------------------------------------------- 3. penilaian
  const benar = Object.fromEntries(soal.map(q => [q.id, q.kunci]));
  const n1 = A.nilaiJawaban(soal, benar);
  assert.equal(n1.skor, 100, `${k.id}: jawaban kunci harus bernilai 100`);
  assert.equal(n1.lulus, true);
  assert.equal(A.nilaiJawaban(soal, {}).skor, 0, `${k.id}: jawaban kosong harus bernilai 0`);
  const qc = soal.find(q => q.jenis === 'centang');
  const semua = A.nilaiJawaban([qc], { [qc.id]: qc.pilihan.map(o => o.id) }).rinci[0];
  assert(semua.poin < qc.bobot && !semua.benar, `${k.id}: mencentang semua opsi tidak boleh dapat nilai penuh`);
  const sebagian = A.nilaiJawaban([qc], { [qc.id]: qc.kunci.slice(0, 1) }).rinci[0];
  dekat(sebagian.poin, qc.bobot / qc.kunci.length);
  const salahIke = Object.assign({}, benar, { ike: soal[0].kunci * 1.2 });
  assert.equal(A.nilaiJawaban(soal, salahIke).skor, 80, `${k.id}: IKE meleset 20% harus kehilangan 20 poin`);
  const dalamTol = Object.assign({}, benar, { ike: soal[0].kunci * 1.04 });
  assert.equal(A.nilaiJawaban(soal, dalamTol).skor, 100, `${k.id}: IKE dalam toleransi 5% harus benar`);
}
assert(tingkatKasus.size >= 2, 'posisi pembanding semua kasus sama');

// ---------------------------------------------------------------- 4. halaman
const html = fs.readFileSync(path.join(ROOT, 'audit-gedung.html'), 'utf8');
assert(/<script src="audit-gedung-engine\.js"><\/script>\s*<script src="audit-gedung-kasus\.js"><\/script>/.test(html), 'halaman tidak memuat mesin dan kasus');
assert(/Apache-2\.0/.test(A.METODE.atribusi) && /tidak berafiliasi dengan GGGI/.test(A.METODE.atribusi), 'atribusi BEAT tidak lengkap');
assert(html.includes('A.METODE.atribusi'), 'halaman tidak menampilkan atribusi');
assert(!/<title>[^<]*(BEAT|GGGI)/i.test(html), 'judul halaman tidak boleh memakai merek BEAT/GGGI');
assert(/<html lang="id">/.test(html));
const index = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
assert(/\{ id: 'audit-gedung', jalur: 'S6',[^\n]*embed: 'audit-gedung\.html' \}/.test(index), 'simulator audit-gedung belum terdaftar di S6');
assert(/S24: \{ sim: \['audit-gedung'/.test(fs.readFileSync(path.join(ROOT, 'academy-labs.js'), 'utf8')), 'S24 belum merujuk audit-gedung');
assert(fs.readFileSync(path.join(ROOT, 'data', 'lab-panduan.js'), 'utf8').includes("'audit-gedung': {"), 'panduan lab audit-gedung belum ada');

// ---------------------------------------------------------------- 5. peramban (opsional)
const BASE = process.env.BASE || process.env.ESA_URL || '';
if (BASE) {
  let chromium;
  try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require('/opt/node-tools/node_modules/playwright')); }
  const b = await chromium.launch();
  for (const w of [1280, 390]) {
    const pg = await sebagaiMember(await b.newPage({ viewport: { width: w, height: 860 } }));
    const errs = [];
    pg.on('pageerror', e => errs.push(e.message));
    await pg.goto(BASE + '/audit-gedung.html');
    await pg.evaluate(() => localStorage.clear());
    await pg.reload();
    await pg.click('[data-mode="kasus"]');
    await pg.click('[data-kasus="rs"]');
    await pg.click('[data-isi="muat"]');
    for (const s of await pg.$$eval('.st', a => a.map(x => x.dataset.step))) {
      await pg.click(`.st[data-step="${s}"]`);
      const luap = await pg.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      assert(luap <= 0, `${w}px langkah ${s}: luapan horizontal ${luap}px`);
    }
    await pg.click('.st[data-step="hasil"]');
    assert(await pg.$('.lock'), 'hasil harus terkunci sebelum jawaban dikirim');
    await pg.click('.st[data-step="jawaban"]');
    const kunci = await pg.evaluate(() => { const A = window.AuditGedung; return A.soalKasus(A.KASUS.find(k => k.id === 'rs')).map(q => ({ id: q.id, jenis: q.jenis, kunci: q.kunci })); });
    for (const q of kunci) {
      if (q.jenis === 'angka') await pg.fill(`input[data-jw="${q.id}"]`, q.kunci.toFixed(2).replace('.', ','));
      else if (q.jenis === 'pilih') await pg.check(`input[data-jw="${q.id}"][value="${q.kunci}"]`);
      else for (const v of q.kunci) await pg.check(`input[data-jwc="${q.id}"][value="${v}"]`);
    }
    await pg.click('[data-act="kirim"]');
    assert.equal((await pg.textContent('.skor .ring span')).trim(), '100');
    await pg.click('.st[data-step="hasil"]');
    assert(await pg.$('.scale .mk.me'), 'skala pembanding tidak tampil');
    assert.deepEqual(errs, [], `${w}px: galat halaman`);
    await pg.close();
  }
  await b.close();
  console.log('✓ audit-gedung: peramban 1280/390 px, kasus RS bernilai 100');
}
console.log(`✓ audit-gedung: rumus, ${A.KASUS.length} kasus (posisi: ${[...tingkatKasus].join(', ')}), penilaian, halaman, pendaftaran S6`);
