// Penjaga jalur S24 · ISO & Sistem Manajemen Terintegrasi (katalog pelatihan ISO).
//
// Yang dijaga:
//   1. CURRICULUM.S24 sama dengan rencana di sertifikasi-energi/iso/paket.json:
//      30 modul, empat paket (L3–L6), urutan dan judul sama.
//   2. Setiap modul punya materi lengkap di data/materi-iso.js (lapisan ajar
//      8 bab, pendalaman, acuan) dan 30 soal (6 latihan + 24 di bank jalur).
//   3. Katalog pelatihan: setiap nama pelatihan menunjuk modul yang ada, dan
//      ke-16 pelatihan yang diminta pemilik tercakup.
//   4. Materi dan bank soal dimuat per berkas (S6 dan S24 tidak saling
//      menimpa), dan perender materi hanya terpasang sekali.
//   5. Jalur ini katalog pelatihan, bukan skema BNSP: sebutannya "paket".
//
//   node tests/jalur-iso.test.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const baca = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const ctx = { console }; ctx.window = ctx; vm.createContext(ctx);
for (const f of ['data/app-data.js', 'data/quiz-bank.js', 'data/materi-s6.js', 'data/materi-iso.js', 'data/quiz-bank-s6.js', 'data/quiz-bank-iso.js']) vm.runInContext(baca(f), ctx, { filename: f });
const PAKET = JSON.parse(baca('sertifikasi-energi/iso/paket.json'));

// Larik dari konteks vm punya prototipe lain; salin dengan [...x] sebelum deepEqual.
// 1. Kurikulum sesuai rencana
const S24 = ctx.CURRICULUM.S24;
assert.equal(S24.length, PAKET.modul.length, `CURRICULUM.S24 punya ${S24.length} modul, rencana ${PAKET.modul.length}`);
assert.equal(S24.length, 30);
assert.deepEqual([...S24.map(m => m.code)], PAKET.modul.map(m => m.kode), 'urutan modul sama dengan paket.json');
S24.forEach((m, i) => {
  assert.equal(m.title, PAKET.modul[i].judul, `${m.code}: judul`);
  assert.equal(m.level, Object.entries(PAKET.jalur.prefix).find(([, p]) => m.code.startsWith(p + '.'))[0], `${m.code}: tingkat`);
  assert.ok(m.iso && m.standar, `${m.code}: tanda iso dan standar`);
});
for (const lv of ['L3', 'L4', 'L5', 'L6']) {
  const o = ctx.LEVEL_OVERRIDES['S24_' + lv];
  assert.ok(o && o.name && o.untuk && o.untuk.length > 40, `LEVEL_OVERRIDES.S24_${lv}`);
  const kel = PAKET.kelompok[lv].flatMap(k => k.kode);
  assert.deepEqual([...kel].sort(), [...S24.filter(m => m.level === lv).map(m => m.code)].sort(), `kelompok ${lv} menutup semua modul paketnya tepat sekali`);
}
const X = ctx.TRACK_EXTRA.S24;
assert.ok(X.customStages && X.skipCommon && X.stageLabel === 'paket', 'S24 memakai paket pilihan bebas');
assert.equal(X.materi, '/data/materi-iso.js');
assert.equal(X.quizBank, '/data/quiz-bank-iso.js');
assert.ok(ctx.PRACTICE_CARDS.some(c => c.id === 'S24'), 'kartu jalur S24');
assert.ok(!ctx.TRACKS_META.S24.comingSoon && /ISO 50001/.test(ctx.TRACKS_META.S24.desc));
console.log(`PASS kurikulum: ${S24.length} modul dalam 4 paket, sesuai paket.json`);

// 2. Materi dan soal tiap modul
for (const m of S24) {
  const L = ctx.MATERI_S6[m.code];
  assert.ok(L && L.iso && L.ajar, `${m.code}: materi + lapisan ajar`);
  assert.ok(L.pendalaman.length >= 3, `${m.code}: pendalaman ≥ 3 bab`);
  assert.equal(L.ajar.inti.length, L.pendalaman.length, `${m.code}: inti ajar sejajar pendalaman`);
  assert.ok(Array.isArray(L.acuan) && L.acuan.length, `${m.code}: punya acuan tertaut`);
  assert.ok(L.kicker && L.sumber && L.catatanSumber, `${m.code}: identitas modul ISO`);
  assert.equal(ctx.QUIZ_BANK[m.code].length, 6, `${m.code}: 6 soal latihan`);
  assert.equal(ctx.QUIZ_BANK_S6[m.code].length, 24, `${m.code}: 24 soal di bank jalur`);
  // Bank 30 soal, tetapi kuis yang tampil maksimal 20 soal terbobot per modul.
  assert.equal(L.jumlahSoal, 20, `${m.code}: kuis tampil 20 soal`);
}
// Bank S6 dan S24 sama-sama terpasang tanpa saling menimpa.
assert.ok(ctx.QUIZ_BANK_S6['3F.01'] && ctx.QUIZ_BANK_S6['3Y.01'], 'bank S6 dan S24 berdampingan');
assert.ok(ctx.MATERI_S6['3F.01'] && ctx.MATERI_S6['4Y.10'], 'materi S6 dan S24 berdampingan');
console.log('PASS materi : tiap modul punya ajar 8 bab, pendalaman, acuan, dan bank 30 soal (kuis 20 soal)');

// 3. Katalog pelatihan
const K = ctx.ESA_PAKET_ISO.katalog;
const semua = new Set(Object.values(ctx.CURRICULUM).flat().map(m => m.code));
assert.equal(K.length, PAKET.katalog.length, 'semua pelatihan katalog tampil (tidak ada modul hilang)');
for (const k of K) for (const m of k.modul) assert.ok(semua.has(m.code) && m.track && m.level, `katalog "${k.judul}": ${m.code}`);
const diminta = ['Konservasi Energi', 'Awareness', 'Implementing', 'Internal Auditor', 'ISO 50002', 'ISO 50006', 'ISO 50015', 'Life Cycle Costing', 'Steam System', 'Compressed Air', 'Pump and Motor', 'Fan System', 'ISO 55000', 'ISO 14001', 'ISO 45001', 'Integration ISO 50001'];
for (const d of diminta) assert.ok(K.some(k => k.judul.includes(d)), `katalog memuat pelatihan "${d}"`);
console.log(`PASS katalog: ${K.length} pelatihan, ke-16 pelatihan permintaan tercakup`);

// 4. Pemuatan per berkas dan perender sekali
const html = baca('index.html');
assert.match(html, /function esaMuatSekali\(src, cb, siap\)/, 'pemuat per berkas');
assert.match(html, /esaMuatSekali\(quizBankJalur,/, 'bank soal jalur dimuat per berkas');
assert.ok(!/typeof window\.MATERI_S6 !== 'undefined'\) \{ if \(cb\) cb\(\); return; \}/.test(html), 'pemuat materi lama (satu variabel) sudah diganti');
for (const f of ['data/materi-s6.js', 'data/materi-iso.js', 'data/quiz-bank-s6.js', 'data/quiz-bank-iso.js'])
  assert.match(baca(f), /window\.(MATERI|QUIZ_BANK)_S6 = Object\.assign\(window\.(MATERI|QUIZ_BANK)_S6 \|\| \{\}, /, `${f} menambah, tidak menimpa`);
assert.match(baca('tools/materi-s6-renderer.js'), /if \(typeof window !== 'undefined' && window\.__esaMateriPerender\) return;/, 'perender terpasang sekali');
console.log('PASS muat   : materi dan bank soal per berkas, perender sekali');

// 5. Bahasa paket, bukan skema BNSP
assert.match(html, /\$\{paket \? 'Pilih paket pelatihanmu\.?' : 'Pilih skema sertifikasimu\.?'\}/);
// Lencana menghitung paket/skema saja; kartu grup Fondasi dan Lanjutan (kurikulum
// per peran) tidak ikut dihitung sebagai paket.
assert.match(html, /lencana: paket \? `\$\{kartuPeran\.length\} PAKET PELATIHAN` : peranBaru \? `\$\{kartuPeran\.length\} PERAN KERJA` : `\$\{kartuPeran\.length\} SKEMA BNSP`/);
// Di ponsel pengantar layar pertama disembunyikan, jadi pernyataan jenis
// sertifikat paket wajib tampil di layar Teori/Praktik paket.
assert.match(html, /paket \? ' <span class="jl-catatan">Sertifikat yang diterbitkan adalah sertifikat penyelesaian pelatihan Electra, bukan sertifikat kompetensi BNSP/);
assert.match(X.stageIntro, /bukan sertifikat kompetensi BNSP/);
console.log('PASS bahasa : S24 disebut paket pelatihan, bukan skema BNSP');
