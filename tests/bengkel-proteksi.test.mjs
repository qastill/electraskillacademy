/* Bengkel Listrik Electra — mesin proteksi dan misi Lab Proteksi & Switchgear.
   Jalankan: node tests/bengkel-proteksi.test.mjs   (tanpa browser)
   Memeriksa:
   • kurva waktu-arus: MCB B/C/D trip seketika di 5/10/20 × In dan tidak trip
     di 1,13 × In; RCD tidak trip di 0,5 × IΔn, ≤ 300 ms di 1 × dan ≤ 40 ms di
     5 ×; RCD tipe S tertunda; relai standard inverse 2,97 s di 10 × Is TMS 1;
   • rangkaian: arus beban, arus gangguan TN dibatasi impedans loop, sistem TT
     tanpa RCD tidak trip dan badan bertegangan, kabel tanpa pengaman terbakar,
     selektivitas MCB bertingkat;
   • data misi: 25 misi, 5 level, kuis 5 soal; tiap solusi LULUS, kabel awal
     TIDAK lulus, semua kabel menunjuk terminal yang ada, gambar tanpa NaN;
   • mutasi: setelan atau sambungan yang salah gagal karena perilakunya. */
import path from 'node:path';
import { createRequire } from 'node:module';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const require = createRequire(import.meta.url);
const M = require(path.join(ROOT, 'bengkel/mesin.js'));
require(path.join(ROOT, 'bengkel/proteksi.js'));
const LAB = require(path.join(ROOT, 'bengkel/misi-proteksi.js'));
const G = require(path.join(ROOT, 'bengkel/gambar.js'));
let gagal = 0, lulus = 0;
const cek = (ok, pesan) => { if (ok) lulus++; else { gagal++; console.error('✗ ' + pesan); } };
const salin = (o) => JSON.parse(JSON.stringify(o));
const dekat = (a, b, tol) => Math.abs(a - b) <= tol;
const K = M.KURVA;

/* ---------- Kurva waktu-arus ---------- */
cek(K.mcb(10, 'C') <= 0.01 && K.mcb(5, 'B') <= 0.01 && K.mcb(20, 'D') <= 0.01, 'MCB B/C/D trip seketika di 5/10/20 × In');
cek(K.mcb(1.13, 'C') === Infinity, 'MCB tidak trip di 1,13 × In (arus tidak trip konvensional)');
const t145 = K.mcb(1.45, 'C');
cek(t145 > 60 && t145 < 3600, `MCB trip termal di 1,45 × In dalam orde menit (${t145.toFixed(0)} s)`);
cek(K.mcb(9, 'C') > 0.1 && K.mcb(9, 'D') > 0.1, 'C dan D di 9 × In masih daerah termal');
cek(K.rcd(15, 30) === Infinity, 'RCD 30 mA tidak trip di 15 mA');
cek(K.rcd(30, 30) <= 0.3, 'RCD trip ≤ 300 ms di 1 × IΔn');
cek(K.rcd(150, 30) <= 0.04, 'RCD trip ≤ 40 ms di 5 × IΔn');
cek(K.rcd(150, 30, 'S') >= 0.13 && K.rcd(150, 30, 'S') <= 0.15, 'RCD tipe S tertunda 130–150 ms di 5 × IΔn');
cek(dekat(K.ocr(500, { is: 50, tms: 1 }), 2.97, 0.02), 'relai standard inverse: 2,97 s di 10 × Is, TMS 1');
cek(K.ocr(54, { is: 50, tms: 1 }) === Infinity, 'relai tidak bekerja di bawah 1,1 × Is');
cek(K.sekring(1.2) === Infinity && K.sekring(20) < 0.02, 'sekring: tidak lebur di 1,2 × In, cepat di 20 × In');
{
  const r = { parts: M.parsBagian('F1 mcbk1 0 0 rating=16 kurva=C; F0 sekring 0 0 rating=63; Q1 rcd 0 0 idn=30 jenis=S') };
  const ka = M.kurvaPengaman(r), ks = M.kurvaSisa(r);
  cek(ka.length === 2 && ka.every((k) => k.t(1000) < 1), 'kurvaPengaman mengumpulkan kurva arus lebih untuk grafik I–t');
  cek(ks.length === 1 && ks[0].t(0.15) >= 0.13 && ks[0].t(0.01) === Infinity, 'kurvaSisa mengumpulkan kurva RCD (sumbu ampere)');
}

/* ---------- Rangkaian ---------- */
const BAG = 'S trafoTN 60 0; F1 mcbk1 90 150 rating=16 kurva=C; W1 kabel 60 330 panjang=20 luas=2.5; E1 alat 55 520 daya=2000';
const KAB = 'S.L-F1.1 F1.2-W1.L1 S.N-W1.N1 S.PE-W1.PE1 W1.L2-E1.L W1.N2-E1.N W1.PE2-E1.PE';
function sim(bagian, kabel, on = ['F1']) {
  const s = new M.Simulasi({ parts: M.parsBagian(bagian), wires: M.parsKabel(kabel) });
  on.forEach((id) => { s.st[id].on = true; });
  return s;
}
const jalan = (s, d) => { for (let t = 0; t < d - 1e-9; t += 0.05) { s.langkah(0.05); if (s.galat) return; } };
{
  const s = sim(BAG, KAB); jalan(s, 1);
  const v = s.ukurTegangan('E1.L', 'E1.N');
  cek(v > 215 && v < 230, `tegangan beban turun sedikit oleh impedans sumber dan kabel (${v.toFixed(1)} V)`);
  cek(!s.st.F1.trip, 'beban 2 kW tidak membuat C16 trip');
  M.kendali(s, 'E1', 'gangguan', true); jalan(s, 0.3);
  cek(s.st.F1.trip && s.st.F1.tTrip - s.tGangguan < 0.05, 'TN: gangguan ke badan diputus C16 seketika');
  cek(dekat(s.st.F1.arusTrip, 230 / (0.3 + 2 * 0.0225 * 20 / 2.5), 40), `arus gangguan TN mengikuti impedans loop (${Math.round(s.st.F1.arusTrip)} A)`);
}
{
  const s = sim('S trafoTT 60 0; F1 mcbk1 90 150 rating=16 kurva=C; W1 kabel 60 330 panjang=20 luas=2.5; E1 alat 55 520 daya=2000; RA elektroda 300 330 ra=60',
    'S.L-F1.1 F1.2-W1.L1 S.N-W1.N1 RA.E-W1.PE1 W1.L2-E1.L W1.N2-E1.N W1.PE2-E1.PE');
  jalan(s, 0.5); M.kendali(s, 'E1', 'gangguan', true); jalan(s, 2);
  cek(!s.st.F1.trip, 'TT tanpa RCD: arus gangguan beberapa ampere tidak membuat MCB trip');
  const v = s.ukurTegangan('E1._B', M.BUMI);
  cek(v > 150, `TT tanpa RCD: badan alat tetap bertegangan (${Math.round(v)} V)`);
}
{
  const s = sim('S trafoTN 60 0; W1 kabel 60 330 panjang=20 luas=2.5; G1 gangguan 200 530', 'S.L-W1.L1 S.N-W1.N1 W1.L2-G1.A W1.N2-G1.B', []);
  jalan(s, 0.2); M.kendali(s, 'G1', 'tuas', true); jalan(s, 2);
  cek(!!s.galat, 'hubung singkat tanpa pengaman: kabel melewati batas I²t dan dilaporkan rusak');
}
{
  const s = sim('S trafoTN 60 0; F1 mcbk1 90 150 rating=32 kurva=C; F2 mcbk1 200 150 rating=16 kurva=C; W2 kabel 300 330 panjang=40 luas=2.5; G1 gangguan 440 530',
    'S.L-F1.1 F1.2-F2.1 F2.2-W2.L1 S.N-W2.N1 S.PE-W2.PE1 W2.L2-G1.A W2.N2-G1.B', ['F1', 'F2']);
  jalan(s, 0.2); M.kendali(s, 'G1', 'tuas', true); jalan(s, 0.5);
  cek(s.st.F2.trip && !s.st.F1.trip, 'selektivitas: arus gangguan di bawah ambang C32 hanya memutus C16 cabang');
}

/* ---------- Data misi ---------- */
cek(LAB.id === 'proteksi' && !('gratis' in LAB), 'Lab Proteksi berid proteksi; aksesnya diatur kunci-akses.js, bukan per lab');
cek(LAB.misi.length === 25, `Lab Proteksi punya 25 misi (${LAB.misi.length})`);
cek(new Set(LAB.misi.map((m) => m.id)).size === LAB.misi.length && LAB.misi.every((m) => m.id.startsWith('p-')), 'id misi unik dan berawalan p-');
cek(LAB.level.length === 5 && LAB.level.every((l) => LAB.misi.some((m) => m.level === l.no)), '5 level, tiap level punya misi');
cek(LAB.level.every((l) => (LAB.kuis[l.no] || []).length === 5 && LAB.kuis[l.no].every((q) => q.p.length === 4 && q.b >= 0 && q.b < 4 && q.x)), 'kuis 5 soal per level, 4 pilihan, ada penjelasan');
const hasil = {};
for (const m of LAB.misi) {
  cek(m.judul && m.tujuan && m.konteks && m.penjelasan && (m.petunjuk || []).length, `${m.id}: teks misi lengkap`);
  const parts = M.parsBagian(m.bagian);
  cek(parts.every((p) => M.TIPE[p.tipe].manual || p.tipe === 'rel'), `${m.id}: semua komponen punya letak tetap di meja`);
  const sol = { parts: salin(parts), wires: M.parsKabel(m.solusi) };
  (m.ubah || []).forEach(([id, k, v]) => { sol.parts.find((p) => p.id === id).prop[k] = v; });
  const awal = { parts: salin(parts), wires: M.parsKabel(m.awal || '') };
  cek(!M.validasiKabel(sol).length && !M.validasiKabel(awal).length, `${m.id}: semua kabel menunjuk terminal yang ada`);
  const h = M.ujiMisi(m, sol);
  cek(h.lulus, `${m.id}: solusi lulus uji (${h.pesan || ''} ${h.sebab || ''})`);
  cek(!M.ujiMisi(m, awal).lulus, `${m.id}: kabel awal tidak lulus`);
  (m.ubah || []).forEach(([id, k, v]) => {
    const pil = (M.TIPE[parts.find((p) => p.id === id).tipe].setelan || []).find((x) => x.k === k);
    cek(pil && pil.pilih.includes(v), `${m.id}: setelan ${id}.${k}=${v} bisa dipilih di kartu`);
  });
  cek(!G.meja({ parts: G.tataPanel(salin(parts)), wires: sol.wires }, {}).includes('NaN'), `${m.id}: gambar meja tanpa koordinat NaN`);
  hasil[m.id] = { m, parts };
}

/* ---------- Mutasi ---------- */
function mutasi(id, ganti, catatan, ubahProp) {
  const { m, parts } = hasil[id];
  let kabel = m.solusi;
  ganti.forEach(([a, b]) => { cek(kabel.includes(a), `${id}: pola mutasi "${a}" ada`); kabel = kabel.replace(a, b); });
  const r = { parts: salin(parts), wires: M.parsKabel(kabel) };
  (m.ubah || []).forEach(([pid, k, v]) => { r.parts.find((p) => p.id === pid).prop[k] = v; });
  (ubahProp || []).forEach(([pid, k, v]) => { r.parts.find((p) => p.id === pid).prop[k] = v; });
  cek(!M.ujiMisi(m, r).lulus, `${id}: ${catatan} harus gagal`);
}
mutasi('p-mcb-sirkit', [['S.L-F1.1 F1.2-W1.L1 S.N-W1.N1', 'S.N-F1.1 F1.2-W1.N1 S.L-W1.L1']], 'MCB di netral');
mutasi('p-beban-lebih', [], 'rating 32 A di kabel 22 A', [['F1', 'rating', 32]]);
mutasi('p-beban-lebih', [], 'rating 16 A untuk beban 17,5 A', [['F1', 'rating', 16]]);
mutasi('p-kurva-bcd', [], 'kurva B', [['F1', 'kurva', 'B']]);
mutasi('p-rcd-pasang', [['S.N-Q1.N1 Q1.N2-W1.N1', 'S.N-W1.N1']], 'netral tidak lewat RCD');
mutasi('p-uji-rcd', [['W1.PE2-T1.PE', 'W1.N2-T1.PE']], 'PE alat uji ke netral');
mutasi('p-tn-waktu', [], 'kabel 1,5 mm² 60 m', [['W1', 'luas', 1.5]]);
mutasi('p-tt-rcd', [['RA.E-W1.PE1', '']], 'PE tanpa elektroda');
mutasi('p-tt-ra', [], 'RCD 100 mA dengan RA 1.500 Ω', [['Q1', 'idn', 100]]);
mutasi('p-phb-rumah', [['Q1.N2-XN.1', 'S.N-XN.1']], 'rel N dicatu dari sebelum RCD');
mutasi('p-sel-mcb', [], 'MCB induk C16', [['F1', 'rating', 16]]);
mutasi('p-sel-mccb', [], 'Ii tetap 10 × In', [['Q1', 'ii', 10]]);
mutasi('p-sel-sekring', [], 'sekring induk 32 A', [['F0', 'rating', 32]]);
mutasi('p-sel-rcd', [], 'RCD induk jenis umum', [['Q1', 'jenis', 'umum']]);
mutasi('p-ocr', [], 'Is 80 A (beban lebih tak terdeteksi)', [['Q1', 'is', 80]]);
mutasi('p-ocr', [], 'Is 30 A (trip palsu)', [['Q1', 'is', 30]]);
mutasi('p-gfr', [], 'Io 20 A di atas arus gangguan', [['Q1', 'io', 20]]);
mutasi('p-cari-bocor', [['W1.L2-E1.L W1.N2-E1.N W1.PE2-E1.PE W1.L2-E3.L', 'W1.L2-E2.L W1.N2-E2.N W1.PE2-E2.PE W1.L2-E3.L']], 'yang dicabut alat yang sehat');
mutasi('p-serah-terima', [['RA.E-XPE.1', '']], 'rel PE tanpa elektroda');

console.log(`${gagal ? 'GAGAL' : 'LULUS'} — ${lulus} cek lulus, ${gagal} gagal`);
process.exit(gagal ? 1 : 0);
