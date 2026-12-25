/* Bengkel Listrik Electra — mesin simulasi dan misi Lab Kendali Motor.
   Jalankan: node tests/bengkel-mesin.test.mjs   (tanpa browser)
   Memeriksa:
   • pemecah rangkaian: lampu 230 V, dua lampu seri berbagi tegangan, arus
     motor DOL ≈ In saat jalan dan ±6 × In saat start, bintang = 230 V belitan;
   • proteksi: hubung singkat membuat MCB trip seketika, sambungan langsung
     tanpa pengaman dilaporkan, kumparan 230 V di 400 V terbakar, penahan lewat
     NC membuat kontaktor bergetar, relai beban lebih dengan setelan terlalu
     rendah trip, relai pengaman fasa jatuh saat fasa hilang;
   • multimeter: kontak NC 0 Ω, NO terbuka, kumparan ratusan ohm;
   • data misi: semua kabel menunjuk terminal yang ada, tiap solusi LULUS uji
     perilakunya sendiri, kabel awal TIDAK lulus, kuis 5 soal per level;
   • mutasi: rangkaian yang salah gagal karena perilakunya (saklar di netral,
     fasa terbalik, tanpa interlock, setelan relai salah, tanpa relai pengaman
     fasa, jumper interlock, segitiga salah sambung, jog tanpa NC). */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const require = createRequire(import.meta.url);
const M = require(path.join(ROOT, 'bengkel/mesin.js'));
const LAB = require(path.join(ROOT, 'bengkel/misi-motor.js'));
let gagal = 0, lulus = 0;
const cek = (ok, pesan) => { if (ok) lulus++; else { gagal++; console.error('✗ ' + pesan); } };
const salin = (o) => JSON.parse(JSON.stringify(o));
const rangkai = (bagian, kabel) => ({ parts: M.parsBagian(bagian), wires: M.parsKabel(kabel) });
const jalan = (sim, s) => { for (let t = 0; t < s; t += 0.05) sim.langkah(0.05); };

/* ---------- Pemecah rangkaian ---------- */
{
  const r = rangkai('PLN pln1 0 0; E1 lampu 0 0; E2 lampu 0 0', 'PLN.L-E1.X1 E1.X2-E2.X1 E2.X2-PLN.N');
  const s = new M.Simulasi(r); s.langkah(0.05);
  const v1 = s.ukurTegangan('E1.X1', 'E1.X2'), v2 = s.ukurTegangan('E2.X1', 'E2.X2');
  cek(Math.abs(v1 - 115) < 1 && Math.abs(v2 - 115) < 1, `dua lampu seri berbagi 230 V (${v1.toFixed(1)} / ${v2.toFixed(1)} V)`);
}
const DOL_BAGIAN = 'PLN pln3 0 0; F1 mcb3 0 0 rating=16 kurva=C; F2 mcb1 0 0 rating=6; XN rel 0 0 jenis=N; K1 kontaktor 0 0; F3 ol 0 0 ir=11; M1 motor3 0 0 in=11; S1 tombolNC 0 0; S2 tombolNO 0 0';
const DOL_KABEL = 'PLN.L1-F1.1 PLN.L2-F1.3 PLN.L3-F1.5 F1.2-K1.1 F1.4-K1.3 F1.6-K1.5 K1.2-F3.1 K1.4-F3.3 K1.6-F3.5 F3.2-M1.U F3.4-M1.V F3.6-M1.W PLN.N-XN.1 PLN.L1-F2.1 F2.2-F3.95 F3.96-S1.11 S1.12-S2.13 S2.14-K1.A1 S2.13-K1.13 K1.14-K1.A1 K1.A2-XN.2';
{
  const s = new M.Simulasi(rangkai(DOL_BAGIAN, DOL_KABEL));
  s.st.F1.on = s.st.F2.on = true;
  M.kendali(s, 'S2', 'tekan'); jalan(s, 0.15);
  const arusStart = s.st.F1.arus;
  M.kendali(s, 'S2', 'lepas'); jalan(s, 3);
  cek(arusStart > 50 && arusStart < 75, `arus start DOL ±6 × In (${arusStart.toFixed(1)} A)`);
  cek(Math.abs(s.st.F1.arus - 11) < 0.6, `arus saluran saat jalan ≈ In 11 A (${s.st.F1.arus.toFixed(2)} A)`);
  cek(s.st.M1.jalan && s.st.M1.arah === 'maju' && s.st.M1.hubung === 'segitiga', 'motor DOL jalan maju, belitan 400 V');
  // Fasa hilang saat jalan → relai beban lebih trip dalam waktu wajar
  M.kendali(s, 'PLN', 'hilang', 'L3');
  let t = 0; while (!s.st.F3.trip && t < 300) { s.langkah(0.1); t += 0.1; }
  cek(s.st.F3.trip && t > 2 && t < 200, `kehilangan fasa: relai beban lebih trip setelah ${t.toFixed(0)} s`);
}
{
  // Setelan relai terlalu rendah (6 A untuk motor 11 A) → trip
  const r = rangkai(DOL_BAGIAN.replace('ir=11', 'ir=6'), DOL_KABEL);
  const s = new M.Simulasi(r); s.st.F1.on = s.st.F2.on = true;
  M.kendali(s, 'S2', 'tekan'); jalan(s, 0.3); M.kendali(s, 'S2', 'lepas');
  let t = 0; while (!s.st.F3.trip && t < 300) { s.langkah(0.1); t += 0.1; }
  jalan(s, 3);
  cek(s.st.F3.trip && !s.st.M1.jalan, `setelan 6 A pada motor 11 A: relai trip (${t.toFixed(0)} s) dan motor berhenti`);
}
{
  // Hubung singkat di hilir MCB → trip seketika; tanpa pengaman → galat
  const s = new M.Simulasi(rangkai('PLN pln1 0 0; F1 mcb1 0 0 rating=6', 'PLN.L-F1.1 F1.2-PLN.N'));
  s.st.F1.on = true; jalan(s, 0.1);
  cek(s.st.F1.trip && !s.st.F1.on, 'hubung singkat di hilir MCB: MCB trip seketika');
  const s2 = new M.Simulasi(rangkai('PLN pln1 0 0', 'PLN.L-PLN.N')); s2.langkah(0.05);
  cek(s2.galat && s2.galat.jenis === 'pendek', 'fasa langsung ke netral tanpa pengaman dilaporkan sebagai hubung singkat');
  const s3 = new M.Simulasi(rangkai('PLN pln3 0 0; K1 kontaktor 0 0', 'PLN.L1-K1.A1 PLN.L2-K1.A2')); jalan(s3, 0.1);
  cek(s3.st.K1.terbakar, 'kumparan 230 V di tegangan 400 V terbakar');
  const s4 = new M.Simulasi(rangkai(DOL_BAGIAN, DOL_KABEL.replace('S2.13-K1.13 K1.14-K1.A1', 'S2.13-K1.21 K1.22-K1.A1')));
  s4.st.F1.on = s4.st.F2.on = true; M.kendali(s4, 'S2', 'tekan'); jalan(s4, 0.3); M.kendali(s4, 'S2', 'lepas'); jalan(s4, 0.3);
  cek(s4.st.K1.getar || s4.pesan.some((p) => /bergetar/.test(p.teks)), 'penahan lewat NC: kontaktor bergetar terdeteksi');
}
{
  // Multimeter
  const s = new M.Simulasi(rangkai(DOL_BAGIAN, DOL_KABEL));
  cek(s.ukurResistansi('S1.11', 'S1.12') < 1, 'Ω: tombol NC tertutup ±0 Ω');
  cek(s.ukurResistansi('S2.13', 'S2.14') === Infinity, 'Ω: tombol NO terbuka (OL)');
  const rk = s.ukurResistansi('K1.A1', 'K1.A2');
  cek(rk > 100 && rk < 2000, `Ω: kumparan kontaktor ratusan ohm (${rk.toFixed(0)} Ω)`);
}
{
  // Warna kabel PUIL: L1 coklat, N biru
  const r = rangkai(DOL_BAGIAN, DOL_KABEL);
  const w = M.warnaKabel(r, 'puil');
  cek(w[r.wires[0].id] === M.WARNA.puil.L1 && w[r.wires.find((x) => x.a === 'PLN.N').id] === M.WARNA.puil.N, 'warna kabel PUIL: L1 coklat, N biru');
  const jalur = M.jalurArus(r);
  cek(jalur.length === 2 && jalur.every((j) => j[j.length - 1].startsWith('K1 (A1-A2')), `jalur arus DOL: 2 lintasan ke kumparan K1 (${jalur.length})`);
  cek(M.daftarKabel(r, 'puil').length === r.wires.length && M.daftarKomponen(r).length === r.parts.length, 'daftar kabel dan daftar komponen lengkap');
}

/* ---------- Data misi ---------- */
cek(LAB.misi.length === 25, `Lab Kendali Motor punya 25 misi (${LAB.misi.length})`);
cek(new Set(LAB.misi.map((m) => m.id)).size === LAB.misi.length, 'id misi unik');
cek(LAB.level.length === 5 && LAB.level.every((l) => LAB.misi.some((m) => m.level === l.no)), '5 level, tiap level punya misi');
cek(LAB.level.every((l) => (LAB.kuis[l.no] || []).length === 5 && LAB.kuis[l.no].every((q) => q.p.length === 4 && q.b >= 0 && q.b < 4 && q.x)), 'kuis 5 soal per level, 4 pilihan, ada penjelasan');
const hasil = {};
for (const m of LAB.misi) {
  cek(m.judul && m.tujuan && m.konteks && m.penjelasan && (m.petunjuk || []).length, `${m.id}: teks misi lengkap`);
  const parts = M.parsBagian(m.bagian);
  const sol = { parts: salin(parts), wires: M.parsKabel(m.solusi) };
  (m.ubah || []).forEach(([id, k, v]) => { sol.parts.find((p) => p.id === id).prop[k] = v; });
  const awal = { parts: salin(parts), wires: M.parsKabel(m.awal || '') };
  cek(!M.validasiKabel(sol).length && !M.validasiKabel(awal).length, `${m.id}: semua kabel menunjuk terminal yang ada`);
  const h = M.ujiMisi(m, sol);
  cek(h.lulus, `${m.id}: solusi lulus uji (${h.pesan || ''} ${h.sebab || ''})`);
  cek(!M.ujiMisi(m, awal).lulus, `${m.id}: kabel awal tidak lulus`);
  hasil[m.id] = { m, parts, sol };
}

/* ---------- Mutasi: rangkaian salah harus gagal karena perilakunya ---------- */
function mutasi(id, ganti, catatan, ubahProp) {
  const { m, parts } = hasil[id];
  let kabel = m.solusi;
  ganti.forEach(([a, b]) => { cek(kabel.includes(a), `${id}: pola mutasi "${a}" ada`); kabel = kabel.replace(a, b); });
  const r = { parts: salin(parts), wires: M.parsKabel(kabel) };
  (m.ubah || []).forEach(([pid, k, v]) => { r.parts.find((p) => p.id === pid).prop[k] = v; });
  (ubahProp || []).forEach(([pid, k, v]) => { r.parts.find((p) => p.id === pid).prop[k] = v; });
  const h = M.ujiMisi(m, r);
  cek(!h.lulus, `${id}: ${catatan} harus gagal`);
}
mutasi('lampu-saklar', [['PLN.L-S1.1 S1.2-E1.X1 E1.X2-PLN.N', 'PLN.L-E1.X1 E1.X2-S1.1 S1.2-PLN.N']], 'saklar di netral');
mutasi('motor-mcb', [['F1.2-M1.U F1.4-M1.V', 'F1.2-M1.V F1.4-M1.U']], 'dua fasa tertukar (putaran mundur)');
mutasi('motor-mcb', [[' PLN.PE-M1.PE', '']], 'badan motor tanpa PE');
mutasi('dol', [['S2.13-K1.13 K1.14-K1.A1', '']], 'tanpa penahan');
mutasi('dol', [['F2.2-S1.11 S1.12-S2.13', 'F2.2-S2.13']], 'tanpa tombol STOP');
mutasi('maju-mundur', [['S2.14-K2.21 K2.22-K1.A1', 'S2.14-K1.A1'], ['S3.14-K1.21 K1.22-K2.A1', 'S3.14-K2.A1']], 'tanpa interlock');
mutasi('maju-mundur', [['K2.2-M1.W K2.4-M1.V K2.6-M1.U', 'K2.2-M1.U K2.4-M1.V K2.6-M1.W']], 'K2 tanpa menukar fasa');
mutasi('dol-ol', [['F2.2-F3.95 F3.96-S1.11', 'F2.2-S1.11']], 'kontak 95-96 tidak dipakai');
mutasi('dol-ol', [], 'setelan relai 6 A', [['F3', 'ir', 6]]);
mutasi('bintang-segitiga-otomatis', [], 'setelan relai 11 A di rangkaian belitan', [['F3', 'ir', 11]]);
mutasi('bintang-segitiga', [['K3.2-M1.W2 K3.4-M1.U2 K3.6-M1.V2', 'K3.2-M1.U2 K3.4-M1.V2 K3.6-M1.W2']], 'segitiga salah sambung (belitan terhubung singkat)');
mutasi('ats-genset', [['S1.14-K2.21 K2.22-K1.A1', 'S1.14-K1.A1']], 'tanpa interlock NC K2');
mutasi('ats-genset', [['K2.2-M1.U K2.4-M1.V K2.6-M1.W', 'K2.2-M1.V K2.4-M1.U K2.6-M1.W']], 'urutan fasa genset terbalik');
mutasi('dol-rpf', [['F3.96-A1.11 A1.14-S1.11', 'F3.96-S1.11']], 'tanpa kontak relai pengaman fasa');
mutasi('jog-jalan', [['S2.13-S3.21 S3.22-K1.13', 'S2.13-K1.13']], 'jog tanpa memutus penahan');
mutasi('berurutan', [['S1.12-K1.43 K1.44-S3.11', 'S1.12-S3.11']], 'konveyor 2 tanpa syarat K1');
mutasi('timer-stop', [['S1.12-KT1.15 KT1.16-S2.13', 'S1.12-S2.13']], 'timer tidak memutus penahan');
mutasi('pompa-pelampung', [['S1.14-B1.C B1.NC-K1.A1', 'S1.14-K1.A1']], 'tanpa saklar pelampung');
mutasi('saklar-tukar', [['S1.1-S2.1 S1.2-S2.2', 'S1.1-S2.1']], 'satu kabel penghubung hilang');
mutasi('lampu-panel', [['K1.44-H1.X1', 'K1.22-H1.X1']], 'lampu JALAN dari kontak NC');

// Peserta yang hanya mengikuti langkah terpandu di kartu misi (lepas kabel yang salah, pasang
// kabel yang kurang, lalu setel) harus lulus. Ini sekaligus menguji tata letak otomatis panel.
const G = require(path.join(ROOT, 'bengkel/gambar.js'));
function netSol(parts, sol) {
  const p = new Map(); const f = (x) => { if (!p.has(x)) p.set(x, x); const y = p.get(x); if (y === x) return x; const r = f(y); p.set(x, r); return r; };
  sol.forEach((w) => p.set(f(w.a), f(w.b)));
  parts.filter((q) => q.tipe === 'rel').forEach((q) => [2, 3, 4, 5, 6].forEach((i) => p.set(f(q.id + '.' + i), f(q.id + '.1'))));
  return f;
}
LAB.misi.filter((m) => !m.gangguan).forEach((m) => {
  const r = { parts: G.tataPanel(M.parsBagian(m.bagian)), wires: M.parsKabel(m.awal || '', 'a') };
  const sol = M.parsKabel(m.solusi), uf = netSol(r.parts, sol);
  for (let i = 0, n = 0; i < 80; i++) {
    const lebih = r.wires.find((w) => !w.putus && uf(w.a) !== uf(w.b));
    if (lebih) { r.wires = r.wires.filter((w) => w !== lebih); continue; }
    const k = M.kabelKurang(r, sol)[0]; if (!k) break;
    r.wires.push({ id: 'u' + (n++), a: k.a, b: k.b });
  }
  (m.ubah || []).forEach(([pid, k, v]) => { r.parts.find((p) => p.id === pid).prop[k] = v; });
  cek(M.ujiMisi(m, r).lulus, `${m.id}: mengikuti langkah terpandu sampai habis membuat misi lulus`);
  // Tata letak otomatis: tidak ada komponen yang saling menumpuk
  const T = (p) => M.TIPE[p.tipe];
  const tumpuk = r.parts.some((a, i) => r.parts.some((b, j) => j > i && a.x < b.x + T(b).w + 6 && b.x < a.x + T(a).w + 6 && a.y < b.y + T(b).h + 6 && b.y < a.y + T(a).h + 6));
  cek(!tumpuk, `${m.id}: tata letak panel otomatis tanpa komponen bertumpuk`);
  cek(!G.meja(r, {}).includes('NaN'), `${m.id}: gambar meja tanpa koordinat NaN`);
});

console.log(`${gagal ? 'GAGAL' : 'LULUS'} — ${lulus} cek lulus, ${gagal} gagal`);
process.exit(gagal ? 1 : 0);
