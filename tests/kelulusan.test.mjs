// Penjaga Kelulusan Pelatihan (kelulusan.js). Dijalankan:
//   node tests/kelulusan.test.mjs                      # tanpa browser
//   ESA_URL=http://localhost:8080 node tests/kelulusan.test.mjs   # + alur di Chromium
//
// Begitu SEMUA KUIS MODUL sebuah peran, skema, atau paket lulus (≥70), peserta
// melihat layar selebrasi dan bisa mengunduh sertifikat Kelulusan Pelatihan.
// Permintaan pemiliknya: "untuk dapat sertifikat pelatihan cukup tuntaskan quiz
// saja". Praktik dan Proyek akhir pengayaan: tidak menahan sertifikat, dan
// sertifikat hanya menyebut yang benar-benar selesai. Yang dijaga:
//   1. daftar lab berpanduan di academy-labs.js sama dengan isi LAB_PANDUAN —
//      kalau tidak, lab yang tidak bisa ditandai "Selesai" ikut dihitung
//      atau lab berpanduan terlewat dari transkrip;
//   2. aturan lulus: semua modul lulus dan rata-rata ≥70, dengan atau tanpa
//      lab; terbit sekali; lab yang selesai belakangan ditambahkan;
//   3. penafian "bukan sertifikat kompetensi BNSP" tercetak di selebrasi
//      dan halaman verifikasi; lembar sertifikatnya sengaja tanpa kalimat itu;
//   2b. peran kerja (kurikulum per peran): cukup kuis modul unit kerjanya,
//      tanpa syarat lab, proyek, atau gerbang keselamatan; bagian opsional (bekal dasar, pendalaman, kit)
//      tidak dihitung dan tidak punya kelulusan; skema asli (S6/S24) tetap;
//      sertifikat menyebut proyeknya dinilai mandiri;
//   4. (dengan ESA_URL) selebrasi muncul sekali, lencana membuka ulang tanpa
//      konfeti, profil mencantumkan sertifikatnya, lulus kuis modul
//      terakhir memicu selebrasi, dan tidak ada galat JavaScript.

import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const baca = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');

// ---------- 1. Daftar lab berpanduan sinkron dengan LAB_PANDUAN ----------
const labsJs = baca('academy-labs.js');
const blok = labsJs.match(/const BERPANDUAN = new Set\(\[([\s\S]*?)\]\);/);
assert(blok, 'academy-labs.js punya daftar BERPANDUAN');
const berpanduan = new Set([...blok[1].matchAll(/'([a-z0-9-]+)'/g)].map((m) => m[1]));
const KELUARGA = /^(wiring|capbank|world-electricity)-/;
assert.match(labsJs, /const berpanduan = \(id\) => BERPANDUAN\.has\(id\) \|\| \/\^\(wiring\|capbank\|world-electricity\)-\/\.test\(id\);/);

const ctxP = vm.createContext({});
ctxP.window = ctxP;
ctxP.localStorage = { getItem: () => null, setItem() {} };
ctxP.document = { addEventListener() {}, querySelector: () => null, querySelectorAll: () => [], getElementById: () => null };
vm.runInContext(baca('data/lab-panduan.js'), ctxP, { filename: 'lab-panduan.js' });
const PANDUAN = ctxP.window.LAB_PANDUAN;
const cari = ctxP.window.esaLabPanduan;
assert(PANDUAN && cari, 'lab-panduan.js memuat LAB_PANDUAN dan esaLabPanduan');
const kunciPanduan = Object.keys(PANDUAN).filter((k) => !KELUARGA.test(k));
const kurang = kunciPanduan.filter((k) => !berpanduan.has(k));
const lebih = [...berpanduan].filter((k) => !PANDUAN[k]);
assert.deepEqual(kurang, [], `lab berpanduan belum masuk BERPANDUAN di academy-labs.js: ${kurang.join(', ')}`);
assert.deepEqual(lebih, [], `BERPANDUAN menyebut lab tanpa panduan: ${lebih.join(', ')}`);
for (const k of ['wiring-s21', 'capbank-s9', 'world-electricity-s99']) assert(cari(k), `keluarga ${k} memang punya panduan bawaan`);
assert(!cari('measure') && !cari('max-demand'), 'lab tanpa panduan tidak dianggap berpanduan');
assert.match(baca('data/lab-panduan.js'), /dispatchEvent\(new CustomEvent\('esa:lab-selesai'/, 'lab selesai mengumumkan dirinya');
console.log(`PASS daftar  : ${berpanduan.size} lab berpanduan + 3 keluarga, sama dengan LAB_PANDUAN`);

// ---------- 2. Aturan kelulusan (kelulusan.js di vm, data tiruan) ----------
// Larik dari dalam vm punya prototipe lain, jadi dibandingkan sebagai JSON.
const sama = (a, b, pesan) => assert.equal(JSON.stringify(a), JSON.stringify(b), pesan);
function bikinKonteks() {
  const simpan = {};
  const ctx = vm.createContext({});
  ctx.window = ctx;
  ctx.localStorage = { getItem: (k) => (k in simpan ? simpan[k] : null), setItem: (k, v) => { simpan[k] = String(v); }, _isi: simpan };
  ctx.document = { addEventListener() {}, getElementById: () => null, querySelector: () => null, documentElement: { classList: { add() {}, remove() {} } } };
  ctx.setTimeout = () => 0; ctx.clearTimeout = () => {};
  ctx.ESA_ACADEMY_THEMES = { S6: [], S1: [] };
  ctx.ACADEMY_NAMES = { S6: 'Energy Audit Academy', S1: 'Electrical Installation Academy' };
  ctx.TRACK_EXTRA = { S6: { customStages: true } };
  ctx.LEVEL_OVERRIDES = { S6_L3: { name: 'Manajer Energi' }, S6_L5: { name: 'Pengukuran & Verifikasi' } };
  ctx.LEVELS = [{ id: 'L1', name: 'Esensial', isCommon: true }, { id: 'L3', name: 'Profesional' }];
  ctx.CURRICULUM = {
    L1: [{ code: 'F1', title: 'Fondasi 1' }],
    S1: [{ code: 'A1', title: 'Instalasi 1', level: 'L3' }],
    S6: [{ code: 'M1', title: 'Konteks', level: 'L3' }, { code: 'M2', title: 'Kepemimpinan', level: 'L3' }, { code: 'V1', title: 'IPMVP', level: 'L5' }]
  };
  ctx.LAB = { S6_L3: [{ id: 'manajer-energi', nama: 'Praktikum Manajer Energi' }], S6_L5: [], S1: [{ id: 'conduit-fill', nama: 'Conduit Fill' }] };
  ctx.SELESAI = new Set();
  ctx.esaAcademyPracticeWajib = (t, l) => (ctx.LAB[l ? `${t}_${l}` : t] || []).map((x) => ({ ...x, selesai: ctx.SELESAI.has(x.id) }));
  ctx.SINK = [];
  ctx.esaSyncLevelCompletion = (rec, profil) => ctx.SINK.push([rec, profil.email]);
  vm.runInContext(baca('kelulusan.js'), ctx, { filename: 'kelulusan.js' });
  const tulisModul = (m) => ctx.localStorage.setItem('esa_data_v1', JSON.stringify({ profile: { name: 'Rina Kartika', email: 'uji@example.com' }, modules: m }));
  return { ctx, tulisModul };
}

{
  const { ctx, tulisModul } = bikinKonteks();
  const st0 = ctx.esaStatusKelulusan('S6', 'L3');
  assert.equal(st0.kunci, 'S6_L3'); assert.equal(st0.pelatihan, 'Manajer Energi'); assert.equal(st0.jenis, 'skema');
  assert.equal(st0.lengkap, false); assert.equal(st0.persen, 0);
  assert.equal(ctx.esaStatusKelulusan('S6', null), null, 'jalur skema butuh levelId');

  // Lab selesai tetapi satu kuis belum lulus: belum terbit.
  tulisModul({ M1: { passed: true, bestScore: 90 }, M2: { passed: false, bestScore: 60 } });
  ctx.SELESAI.add('manajer-energi');
  let st = ctx.esaStatusKelulusan('S6', 'L3');
  assert.equal(st.modulLulus, 1); assert.equal(st.lengkap, false, 'satu kuis belum lulus: belum lulus'); assert.equal(st.persen, 50);
  assert.match(ctx.esaKelulusanLencana('S6', 'L3'), /1\/2 kuis modul lulus/);
  sama(ctx.esaPeriksaKelulusan('S6', { rayakan: false }), [], 'tidak terbit sebelum semua kuis lulus');
  ctx.SELESAI.delete('manajer-energi');

  // Semua kuis lulus, lab belum disentuh: langsung lulus.
  tulisModul({ M1: { passed: true, bestScore: 90 }, M2: { passed: true, bestScore: 80 } });
  st = ctx.esaStatusKelulusan('S6', 'L3');
  assert.equal(st.skor, 85); assert.equal(st.labSelesai, 0);
  assert.equal(st.lengkap, true, 'cukup kuis: lab bukan syarat'); assert.equal(st.persen, 100);
  const baru = ctx.esaPeriksaKelulusan('S6', { rayakan: false });
  assert.equal(baru.length, 1, 'terbit tepat satu');
  const r = baru[0];
  assert.match(r.certId, /^ESA-LULUS-S6-L3-[0-9A-Z]+-[0-9A-Z]{4}$/);
  assert.equal(r.nama, 'Rina Kartika'); assert.equal(r.skor, 85); assert.equal(r.modul.length, 2);
  sama(r.lab, [], 'sertifikat tidak mengaku lab yang belum dikerjakan'); assert.equal(r.proyek, null);
  assert.equal(r.dirayakan, false, 'selebrasi menunggu');
  assert.equal(ctx.SINK.length, 1); assert.equal(ctx.SINK[0][0].levelId, 'LULUS-L3'); assert.equal(ctx.SINK[0][0].trackId, 'S6');
  assert.equal(ctx.esaPeriksaKelulusan('S6', { rayakan: false }).length, 0, 'tidak terbit dua kali');
  assert.equal(ctx.SINK.length, 1, 'tidak dicatat dua kali');
  ctx.location = { host: 'electraacademy.com' };
  const tanpaLab = ctx.esaHtmlSertifikatKelulusan(r, 'Rina Kartika');
  assert.doesNotMatch(tanpaLab, /lab terpandu|Lab Praktik|Proyek Akhir/, 'tanpa lab: sertifikat tidak menyebut Praktik');
  assert.match(tanpaLab, /100% kuis modul lulus/);
  // Lab selesai belakangan ditambahkan ke rekaman yang sama, ID tetap.
  ctx.SELESAI.add('manajer-energi');
  assert.equal(ctx.esaPeriksaKelulusan('S6', { rayakan: false }).length, 0, 'lab susulan tidak menerbitkan sertifikat baru');
  const r1 = ctx.esaStatusKelulusan('S6', 'L3').sertifikat;
  assert.equal(r1.certId, r.certId); sama(r1.lab.map((x) => x.id), ['manajer-energi'], 'lab susulan masuk transkrip');
  assert.match(ctx.esaHtmlSertifikatKelulusan(r1, 'Rina Kartika'), /Praktik 1 lab terpandu/);

  // Skema tanpa lab berpanduan juga lulus lewat kuisnya.
  tulisModul({ M1: { passed: true, bestScore: 90 }, M2: { passed: true, bestScore: 80 }, V1: { passed: true, bestScore: 95 } });
  const v = ctx.esaStatusKelulusan('S6', 'L5');
  assert.equal(v.tersedia, true); assert.equal(v.lengkap, true);
  sama(ctx.esaPeriksaKelulusan('S6', { rayakan: false }).map((x) => x.kunci), ['S6_L5']);

  // Academy biasa: satu satuan untuk semua tahap (termasuk fondasi L1).
  let a = ctx.esaStatusKelulusan('S1', 'L3');
  assert.equal(a.kunci, 'S1', 'Academy biasa dihitung per Academy, levelId diabaikan');
  sama(a.modul.map((m) => m.code), ['F1', 'A1']);
  assert.equal(a.lengkap, false, 'modul fondasi belum lulus');
  tulisModul({ F1: { passed: true, bestScore: 60 }, A1: { passed: true, bestScore: 75 } });
  a = ctx.esaStatusKelulusan('S1');
  assert.equal(a.skor, 68); assert.equal(a.lengkap, false, 'rata-rata di bawah 70 belum lulus');
  tulisModul({ F1: { passed: true, bestScore: 72 }, A1: { passed: true, bestScore: 88 } });
  const b2 = ctx.esaPeriksaKelulusan(null, { rayakan: false });
  sama(b2.map((x) => x.kunci), ['S1']);
  assert.equal(b2[0].jenis, 'academy'); assert.equal(ctx.SINK.at(-1)[0].levelId, 'LULUS');
  sama(b2[0].modul.map((m) => m.tingkat), ['L1', 'L3'], 'transkrip Academy tahu tahap tiap modul');

  const daftar = ctx.esaDaftarKelulusan();
  assert.equal(daftar.length, 3); assert.equal(daftar[0].satuan, 'L3_S6', 'dipakai profil untuk menyatukan dengan sertifikat tahap'); assert(daftar.every((d) => d.jenis === 'lulus' && d.certId));
  assert.match(ctx.esaKelulusanLencana('S6', 'L3'), /esaBukaKelulusan\('S6_L3'\)/);

  // Sertifikat: transkrip Academy diringkas per tahap, skema per modul,
  // penafian tercetak, ID dan QR verifikasi ada.
  const hs = ctx.esaHtmlSertifikatKelulusan(r, 'Rina Kartika');
  assert.match(hs, /Sertifikat Kelulusan Pelatihan/); assert.doesNotMatch(hs, /BNSP|auditor terdaftar/, 'lembar sertifikat tanpa kalimat penafian (permintaan pemilik)');
  assert.match(hs, /data-cert-qr-target="ESA-LULUS-S6-L3-/); assert.match(hs, /Konteks/);
  const ha = ctx.esaHtmlSertifikatKelulusan(b2[0], 'Rina Kartika');
  assert.match(ha, /Tahap 1 · Esensial/); assert.match(ha, /Tahap 2 · Profesional/); assert.doesNotMatch(ha, /Fondasi 1/);
  console.log('PASS aturan  : semua kuis lulus + rata-rata ≥70 → terbit & tercatat sekali; lab pengayaan, dicatat bila selesai');
}

// ---------- 2b. Kelulusan per peran kerja ----------
{
  const { ctx, tulisModul } = bikinKonteks();
  ctx.ACADEMY_NAMES.S3 = 'Distribution Academy';
  ctx.TRACK_EXTRA = { S6: { customStages: true, peran: true }, S3: { customStages: true, peran: true } };
  ctx.LEVEL_OVERRIDES = { S6_L3: { name: 'Manajer Energi' },
    S3_B0: { name: 'Bekal dasar' }, S3_P1: { name: 'Teknisi Jaringan' }, S3_P2: { name: 'Analis Susut' }, S3_D1: { name: 'Pendalaman' }, S3_K1: { name: 'Kit profesi' } };
  const TAHAP = {
    S6: [{ id: 'L3', jenis: 'peran', name: 'Manajer Energi', unit: null }],
    S3: [
      { id: 'P1', jenis: 'peran', name: 'Teknisi Jaringan', proyek: 'Paket pemeliharaan satu penyulang', unit: [{ nama: 'Memeriksa jaringan' }, { nama: 'Mengganti isolator' }] },
      { id: 'P2', jenis: 'peran', name: 'Analis Susut', proyek: 'Kajian susut satu gardu', unit: [{ nama: 'Menghitung susut' }] },
      { id: 'B0', jenis: 'opsional' }, { id: 'D1', jenis: 'opsional' }, { id: 'K1', jenis: 'opsional' }]
  };
  ctx.esaTahapInfo = (t, id) => (TAHAP[t] || []).find((x) => x.id === id) || null;
  ctx.CURRICULUM = {
    S6: [{ code: 'M1', title: 'Konteks', level: 'L3' }],
    S3: [{ code: 'T1', title: 'Inspeksi', level: 'P1' }, { code: 'T2', title: 'Isolator', level: 'P1' },
      { code: 'A1', title: 'Susut teknis', level: 'P2' },
      { code: 'B1', title: 'Hukum Ohm', level: 'B0' }, { code: 'D9', title: 'Proteksi lanjut', level: 'D1' }, { code: 'Q1', title: 'Menulis laporan', level: 'K1' }]
  };
  ctx.LAB = { S6_L3: [{ id: 'manajer-energi', nama: 'Praktikum Manajer Energi' }], S3_P1: [{ id: 'voltage-drop', nama: 'Jatuh Tegangan' }], S3_P2: [] };
  ctx.PROYEK = {};
  ctx.esaProyekStatus = (t, id) => {
    const s = ctx.esaTahapInfo(t, id);
    const k = s && s.jenis === 'peran' && s.proyek ? [...s.unit.map((u) => u.nama), 'Data nyata', 'Rapi'] : [];
    const selesai = !!ctx.PROYEK[`${t}_${id}`];
    return { ada: k.length > 0, kriteria: k, terpenuhi: selesai ? k.length : 0, penuh: selesai, selesai, tanggal: selesai ? '2026-12-01T00:00:00.000Z' : null };
  };

  // Bagian opsional tidak punya kelulusan sendiri.
  for (const id of ['B0', 'D1', 'K1', 'F0', null]) assert.equal(ctx.esaStatusKelulusan('S3', id), null, `S3 ${id}: bukan satuan kelulusan`);
  assert.equal(ctx.esaKelulusanLencana('S3', 'B0'), '', 'bekal dasar tanpa lencana kelulusan');

  let st = ctx.esaStatusKelulusan('S3', 'P1');
  assert.equal(st.kunci, 'S3_P1'); assert.equal(st.jenis, 'peran'); assert.equal(st.pelatihan, 'Teknisi Jaringan');
  sama(st.modul.map((m) => m.code), ['T1', 'T2'], 'modul peran = modul unit kerjanya saja: tanpa gerbang, bekal, pendalaman, atau kit');
  assert.equal(st.tersedia, true); assert.equal(st.lengkap, false);

  // Satu modul peran belum lulus: belum lulus walau lab dan proyek selesai.
  tulisModul({ T1: { passed: true, bestScore: 90 } });
  ctx.SELESAI.add('voltage-drop'); ctx.PROYEK.S3_P1 = true;
  st = ctx.esaStatusKelulusan('S3', 'P1');
  assert.equal(st.lengkap, false, 'semua kuis harus lulus');
  assert.equal(st.persen, 50, '1 dari 2 kuis; lab dan proyek tidak dihitung');
  // Modul opsional yang lulus tidak mengubah hitungan apa pun.
  tulisModul({ T1: { passed: true, bestScore: 90 }, B1: { passed: true, bestScore: 100 }, D9: { passed: true, bestScore: 100 }, Q1: { passed: true, bestScore: 100 } });
  st = ctx.esaStatusKelulusan('S3', 'P1');
  assert.equal(st.persen, 50, 'modul opsional tidak dihitung'); assert.equal(st.lengkap, false);
  // Semua kuis lulus, proyek belum: sertifikat tetap terbit, tanpa menyebut proyek.
  tulisModul({ T1: { passed: true, bestScore: 90 }, T2: { passed: true, bestScore: 80 } });
  ctx.PROYEK.S3_P1 = false;
  st = ctx.esaStatusKelulusan('S3', 'P1');
  assert.equal(st.lengkap, true, 'proyek akhir bukan syarat'); assert.equal(st.proyek.selesai, false);
  const baru = ctx.esaPeriksaKelulusan('S3', { rayakan: false });
  sama(baru.map((x) => x.kunci), ['S3_P1'], 'semua kuis peran lulus → terbit, tanpa syarat proyek atau gerbang keselamatan');
  assert.equal(baru[0].proyek, null, 'proyek yang belum selesai tidak ditulis');
  ctx.PROYEK.S3_P1 = true;
  sama(ctx.esaPeriksaKelulusan('S3', { rayakan: false }), []);
  const r = ctx.esaStatusKelulusan('S3', 'P1').sertifikat;
  assert.match(r.certId, /^ESA-LULUS-S3-P1-/); assert.equal(r.jenis, 'peran'); assert.equal(r.modul.length, 2); assert.equal(r.lab.length, 1);
  sama(r.proyek, { judul: 'Paket pemeliharaan satu penyulang', kriteria: 4, tanggal: '2026-12-01T00:00:00.000Z' });
  assert.equal(ctx.SINK.at(-1)[0].levelId, 'LULUS-P1'); assert.equal(ctx.SINK.at(-1)[0].trackId, 'S3');

  // Peran tanpa lab berpanduan: sama, dan sertifikatnya tidak menyebut Praktik.
  st = ctx.esaStatusKelulusan('S3', 'P2');
  assert.equal(st.lab.length, 0); assert.equal(st.tersedia, true); assert.equal(st.lengkap, false, 'kuisnya belum lulus');
  ctx.PROYEK.S3_P2 = true;
  tulisModul({ T1: { passed: true, bestScore: 90 }, T2: { passed: true, bestScore: 80 }, A1: { passed: true, bestScore: 88 } });
  const r2 = ctx.esaPeriksaKelulusan('S3', { rayakan: false })[0];
  assert.equal(r2.kunci, 'S3_P2');
  ctx.location = { host: 'electraacademy.com' };
  const h1 = ctx.esaHtmlSertifikatKelulusan(r, 'Rina Kartika');
  assert.match(h1, /peran kerja <strong>Teknisi Jaringan — Distribution Academy<\/strong>/);
  assert.match(h1, /<strong>Praktik 1 lab terpandu<\/strong>, dan <strong>Proyek akhir<\/strong> yang dinilai mandiri dengan rubrik/);
  assert.match(h1, /Proyek Akhir \(penilaian mandiri dengan rubrik\)/); assert.match(h1, /Paket pemeliharaan satu penyulang/);
  assert.doesNotMatch(h1, /BNSP|auditor terdaftar/);
  // Halaman kedua: materi yang dipelajari, satu kartu per modul beserta topiknya.
  const hT = ctx.esaHtmlSertifikatKelulusan(r, 'Rina Kartika', { [r.modul[0].code]: ['Topik <uji>'] });
  assert.match(hT, /Materi yang Telah Dipelajari/); assert.match(hT, /Topik &lt;uji&gt;/, 'topik tampil dan lolos-HTML');
  assert.equal((hT.match(/class="ks-kartu"/g) || []).length, r.modul.length);
  assert.match(hT, /logo-envisor\.svg/); assert.match(hT, /ELECTRA/); assert.match(hT, /Dr\. Qashtalani Haramaini/);
  const h2 = ctx.esaHtmlSertifikatKelulusan(r2, 'Rina Kartika');
  assert.doesNotMatch(h2, /lab terpandu/, 'peran tanpa lab tidak mengaku punya Praktik');
  assert.match(h2, /Transkrip Teori \+ Proyek/); assert.match(h2, /dinilai mandiri dengan rubrik/);
  const daftar = ctx.esaDaftarKelulusan();
  sama(daftar.map((d) => d.levelLabel), ['Teori + Praktik + Proyek', 'Teori + Proyek']);

  // Skema asli di jalur per peran (S6): syarat sama, tanpa proyek.
  tulisModul({ M1: { passed: true, bestScore: 90 } });
  ctx.SELESAI.add('manajer-energi');
  const s6 = ctx.esaStatusKelulusan('S6', 'L3');
  assert.equal(s6.jenis, 'skema'); sama(s6.modul.map((m) => m.code), ['M1']); assert.equal(s6.proyek, null); assert.equal(s6.lengkap, true);
  assert.equal(ctx.esaStatusKelulusan('S6', 'F0'), null);
  console.log('PASS peran   : cukup kuis modul peran; lab & proyek pengayaan yang dicatat bila selesai; bagian opsional tidak dihitung');
}

// ---------- 3. Penafian dan pemasangan ----------
const kel = baca('kelulusan.js');
assert.match(kel, /Sertifikat penyelesaian pelatihan Electra, bukan sertifikat kompetensi BNSP atau sertifikat auditor terdaftar\./);
const html = baca('index.html');
assert.match(html, /<script src="\/kelulusan\.js\?v=\d+"><\/script>/);
assert.match(html, /<link rel="stylesheet" href="\/kelulusan\.css\?v=\d+">/);
assert.match(html, /window\.esaPeriksaKelulusan\(null, \{ jeda: 1800 \}\)/, 'kuis lulus memeriksa kelulusan');
assert.match(html, /window\.esaPeriksaKelulusan\(trackId, \{ jeda: 700 \}\)/, 'halaman Academy memeriksa kelulusan');
assert.match(html, /window\.esaLoadPDFLibraries = /); assert.match(html, /window\.esaRenderCertQRCodes = /);
assert.match(html, /c\.jenis==='lulus'\?'esaUnduhKelulusan':'esaDownloadCertificate'/, 'profil mengunduh lewat jalur yang benar');
// Halaman verifikasi: setiap jenis Kelulusan Pelatihan (Academy lama, skema,
// peran kerja) diakhiri penafian yang sama.
const verif = baca('verify.html');
assert.match(verif, /var penafian = '[^']*Sertifikat penyelesaian pelatihan Electra, bukan sertifikat kompetensi BNSP atau sertifikat auditor terdaftar\./);
assert.match(verif, /return 'Kelulusan Pelatihan — '[^;]*\+ penafian;/);
assert.match(verif, /return 'Kelulusan Pelatihan — peran kerja '[^;]*\+ penafian;/);
assert.doesNotMatch(verif, /Teori \+ Praktik/, 'verifikasi tidak mengaku ada Praktik: data yang dicatat hanya modulnya');
assert.match(kel, /document\.addEventListener\('esa:proyek-selesai'/, 'proyek selesai memeriksa kelulusan');
console.log('PASS pasang  : skrip, gaya, kait kuis/halaman, profil, dan halaman verifikasi');

// ---------- 4. Alur di Chromium ----------
const ASAL = process.env.ESA_URL || process.env.BASE;
if (!ASAL) {
  console.log('LEWATI browser: setel ESA_URL=http://localhost:8080 untuk menguji alurnya');
  process.exit(0);
}
const { chromium, devices } = await import('/opt/node22/lib/node_modules/playwright/index.mjs');
const browser = await chromium.launch();
const gagal = [];
const cek = (nama, ok, info = '') => { console.log(`${ok ? 'PASS' : 'FAIL'} ${nama}${ok ? '' : ' — ' + info}`); if (!ok) gagal.push(nama); };
for (const [label, opsi] of [['desktop', { viewport: { width: 1440, height: 900 } }], ['iPhone 12', { ...devices['iPhone 12'] }]]) {
  const konteks = await browser.newContext(opsi);
  await konteks.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (r) => r.abort());
  // Modul hanya bisa dibuka setelah masuk, jadi alurnya memakai akun uji.
  await konteks.addInitScript(() => { try { localStorage.setItem('esa_logged_in_user', JSON.stringify({ name: 'Rina Kartika Sari', email: 'uji-lulus@contoh.id', loggedAt: Date.now(), provider: 'manual' })); } catch (e) {} });
  const p = await konteks.newPage();
  const galat = []; p.on('pageerror', (e) => galat.push(e.message));
  await p.goto(ASAL + '/', { waitUntil: 'load' });
  await p.waitForTimeout(1200);
  await p.evaluate(() => {
    const d = JSON.parse(localStorage.getItem('esa_data_v1') || '{}');
    d.profile = { name: 'Rina Kartika Sari', email: '' }; d.modules = {};
    // Semua kuis Manajer Energi lulus kecuali modul terakhir.
    CURRICULUM.S6.filter((m) => m.level === 'L3').slice(0, -1).forEach((m) => { d.modules[m.code] = { passed: true, bestScore: 84, attempts: 1 }; });
    localStorage.setItem('esa_data_v1', JSON.stringify(d));
    localStorage.setItem('esa_labs_panduan', JSON.stringify({ 'manajer-energi': { selesai: '2026-12-01' } }));
    localStorage.removeItem('esa_kelulusan_v1');
  });
  await p.reload({ waitUntil: 'load' });
  await p.waitForTimeout(1200);
  await p.evaluate(() => { showView('courses'); openJalur('S6'); });
  await p.waitForFunction(() => document.querySelector('#view-jalur .jl-panggung'), null, { timeout: 15000 });
  await p.evaluate(() => esaJalurKe('bagian', { level: 'L3' }));
  await p.waitForTimeout(1200);
  cek(`${label}: belum lulus selama satu kuis tersisa`, await p.evaluate(() => !document.getElementById('kl-overlay') && !localStorage.getItem('esa_kelulusan_v1')));
  const meta = await p.evaluate(() => document.querySelector('.jl-kartu-bagian[data-bagian="praktik"] .jl-meta')?.textContent || '');
  cek(`${label}: kartu Praktik menyebut lab yang selesai, tanpa kata wajib`, /1\/2 selesai/.test(meta), meta);
  const lencana = await p.evaluate(() => document.querySelector('.journey-kicker .kl-lencana')?.textContent || '');
  cek(`${label}: lencana progres kelulusan`, /Kelulusan 8\d%/.test(lencana), lencana);
  cek(`${label}: layar Teori/Praktik tetap satu layar`, await p.evaluate(() => document.querySelector('.jl-panggung').getBoundingClientRect().bottom <= innerHeight + 1));

  // Kuis modul terakhir lulus → selebrasi, walau satu lab belum selesai.
  await p.evaluate(() => {
    const m = CURRICULUM.S6.filter((x) => x.level === 'L3').at(-1);
    openModul(m.code, 'S6', 'L3');
  });
  await p.waitForFunction(() => document.querySelectorAll('#quiz-list .quiz-item').length === 10 && window.esaKuisAktif && window.esaKuisAktif.code === CURRICULUM.S6.filter((x) => x.level === 'L3').at(-1).code, null, { timeout: 20000 });
  await p.evaluate(() => esaKeTab('quiz'));
  // Jawab 7 benar dan 3 salah: tepat di batas 70.
  await p.evaluate(() => window.esaKuisAktif.soal.forEach((q, i) => {
    document.querySelectorAll(`#quiz-${i} .quiz-option`)[i < 7 ? q.a : (q.a + 1) % q.opts.length].click();
  }));
  await p.waitForSelector('#esa-completion-modal', { timeout: 8000 });
  const hasil = await p.evaluate(() => ({ skor: document.querySelector('.esa-completion-score-num')?.textContent, teks: document.querySelector('.esa-level-complete-banner')?.textContent.replace(/\s+/g, ' ') || '',
    tombol: !!document.querySelector('.esa-level-complete-banner button[onclick*="esaBukaKelulusan(\'S6_L3\')"]') }));
  cek(`${label}: 7 dari 10 benar = 70% dan sertifikat pelatihan langsung terbit`, hasil.skor === '70%' && /Sertifikat Kelulusan Pelatihan sudah terbit/.test(hasil.teks) && hasil.tombol, JSON.stringify(hasil));
  await p.waitForSelector('#kl-overlay', { timeout: 8000 }).catch(() => {});
  await p.waitForTimeout(300);
  const o = await p.evaluate(() => ({
    ada: !!document.getElementById('kl-overlay'), judul: document.getElementById('kl-judul')?.textContent,
    konfeti: !!document.querySelector('.kl-konfeti'), fokus: document.activeElement?.hasAttribute('data-kl-unduh'),
    penafian: /bukan sertifikat kompetensi BNSP/.test(document.querySelector('.kl-catatan')?.textContent || ''),
    muat: (() => { const k = document.querySelector('.kl-kartu'); return k && k.getBoundingClientRect().bottom <= innerHeight + 1; })()
  }));
  cek(`${label}: kuis terakhir memicu selebrasi`, o.ada && o.judul === 'Selamat, Rina!' && o.konfeti, JSON.stringify(o));
  cek(`${label}: fokus di tombol unduh, penafian tampil, kartu muat layar`, o.fokus && o.penafian && o.muat, JSON.stringify(o));
  await p.keyboard.press('Escape');
  await p.waitForTimeout(200);
  cek(`${label}: Escape menutup selebrasi`, await p.evaluate(() => !document.getElementById('kl-overlay')));

  await p.evaluate(() => { if (typeof esaCloseCompletion === 'function') esaCloseCompletion(); });
  // Lab terakhir diselesaikan sesudahnya: masuk transkrip tanpa selebrasi baru.
  await p.evaluate(() => {
    const s = JSON.parse(localStorage.getItem('esa_labs_panduan')); s['lighting-retrofit'] = { selesai: new Date().toISOString() };
    localStorage.setItem('esa_labs_panduan', JSON.stringify(s));
    document.dispatchEvent(new CustomEvent('esa:lab-selesai', { detail: { id: 'lighting-retrofit' } }));
  });
  await p.waitForTimeout(1300);
  cek(`${label}: lab susulan dicatat di sertifikat yang sama`, await p.evaluate(() => !document.getElementById('kl-overlay') && JSON.parse(localStorage.getItem('esa_kelulusan_v1')).S6_L3.lab.length === 2));

  // Dibuka lagi: tidak dirayakan dua kali; lencana membuka tanpa konfeti.
  await p.evaluate(() => openJalur('S6', { pertahankan: true }));
  await p.waitForTimeout(1500);
  cek(`${label}: selebrasi hanya sekali`, await p.evaluate(() => !document.getElementById('kl-overlay')));
  await p.evaluate(() => esaJalurKe('bagian', { level: 'L3' }));
  await p.waitForTimeout(400);
  await p.click('.journey-kicker .kl-lencana.is-lulus');
  await p.waitForTimeout(300);
  cek(`${label}: lencana "Lulus" membuka sertifikat tanpa konfeti`, await p.evaluate(() => !!document.getElementById('kl-overlay') && !document.querySelector('.kl-konfeti')));
  await p.click('[data-kl-tutup]');
  const kartuSkema = await p.evaluate(() => { esaJalurKe('pilih'); return document.querySelector('.jl-kartu-skema[data-level="L3"] .jl-meta')?.textContent || ''; });
  cek(`${label}: kartu skema bertanda lulus`, /Lulus/.test(kartuSkema), kartuSkema);
  const profil = await p.evaluate(() => esaDaftarSertifikat().map((c) => c.jalur));
  cek(`${label}: profil mencantumkan satu sertifikat untuk skema ini, bukan dua`, profil.length === 1 && /Manajer Energi/.test(profil[0]), JSON.stringify(profil));

  // Peran kerja (S1): semua kuis unit kerja lulus, lab dan proyek belum: membuka
  // halaman peran langsung menerbitkan sertifikatnya. Proyek menyusul.
  await p.evaluate(() => {
    const d = JSON.parse(localStorage.getItem('esa_data_v1'));
    const peran = esaTahapJalur('S1').find((s) => s.jenis === 'peran').id;
    CURRICULUM.S1.filter((m) => m.level === peran).forEach((m) => { d.modules[m.code] = { passed: true, bestScore: 82, attempts: 1 }; });
    localStorage.setItem('esa_data_v1', JSON.stringify(d));
    localStorage.removeItem('esa_proyek_v1');
    window.__peran = peran;
  });
  await p.evaluate(() => { openJalur('S1'); });
  await p.waitForTimeout(600);
  await p.evaluate(() => esaJalurKe('bagian', { level: window.__peran }));
  await p.waitForTimeout(1200);
  const pr = await p.evaluate(() => ({ overlay: !!document.getElementById('kl-overlay'), st: esaStatusKelulusan('S1', window.__peran),
    lencana: document.querySelector('.journey-kicker .kl-lencana')?.textContent || '', kartu: [...document.querySelectorAll('.jl-kartu-bagian')].map((k) => k.dataset.bagian).join(),
    pie: [...document.querySelectorAll('.jl-kartu-bagian .jl-pie')].map((e) => e.getAttribute('aria-label')), ket: document.querySelector('.jl-pg-ket')?.textContent || '' }));
  cek(`${label}: peran lulus begitu semua kuisnya lulus`, pr.overlay && pr.st.lengkap && pr.st.sertifikat && pr.st.labSelesai < pr.st.lab.length && /Lulus/.test(pr.lencana) && pr.kartu === 'teori,praktik,proyek', JSON.stringify({ lencana: pr.lencana, kartu: pr.kartu }));
  // Pie chart menggantikan kartu Sertifikasi: Teori dan Praktik penuh, Proyek akhir belum.
  cek(`${label}: pie Teori 100%, Praktik & Proyek akhir belum, sertifikat sudah bisa dibuka`, pr.pie.length === 3 && /^Teori: 100%/.test(pr.pie[0]) && !/: 100%/.test(pr.pie[1]) && /^Proyek akhir: 0%/.test(pr.pie[2]) && /sudah terbit/.test(pr.ket), JSON.stringify({ pie: pr.pie, ket: pr.ket }));
  const op = await p.evaluate(() => ({ sub: document.querySelector('.kl-sub')?.textContent || '', angka: document.querySelector('.kl-angka')?.textContent || '',
    penafian: /bukan sertifikat kompetensi BNSP/.test(document.querySelector('.kl-catatan')?.textContent || ''),
    muat: (() => { const k = document.querySelector('.kl-kartu'); return k && k.getBoundingClientRect().bottom <= innerHeight + 1 && k.scrollHeight <= k.clientHeight + 1; })() }));
  cek(`${label}: selebrasi peran menyebut kuis, penafian, tanpa mengaku lab/proyek, muat layar`, /peran kerja/.test(op.sub) && /semua kuis modulnya lulus/.test(op.sub) && !/dinilai mandiri|lab selesai/.test(op.angka) && op.penafian && op.muat, JSON.stringify(op));
  await p.keyboard.press('Escape');
  await p.evaluate(() => esaJalurKe('materi', { bagian: 'proyek' }));
  await p.waitForTimeout(400);
  const nk = await p.evaluate(() => document.querySelectorAll('.proyek-rubrik input').length);
  cek(`${label}: tombol selesai mati sebelum rubrik penuh`, await p.evaluate(() => !document.querySelector('.proyek-aksi button:not([disabled])')));
  for (let i = 0; i < nk; i++) { await p.click(`#proyek-k${i}`); await p.waitForTimeout(120); }
  await p.click('.proyek-aksi button:not([disabled])');
  await p.waitForTimeout(1600);
  cek(`${label}: proyek akhir susulan dicatat, tanpa selebrasi baru`, await p.evaluate(() => !document.getElementById('kl-overlay') && !!esaStatusKelulusan('S1', window.__peran).sertifikat.proyek));
  const profil2 = await p.evaluate(() => esaDaftarSertifikat().filter((c) => c.jenis === 'lulus').map((c) => c.levelLabel));
  cek(`${label}: profil mencantumkan kelulusan peran`, profil2.includes('Teori + Proyek'), JSON.stringify(profil2));
  // Sesudah lulus: pie Teori dan Proyek penuh, Menuju Ahli mencatat satu peran, dan
  // panel menawarkan sertifikatnya.
  const sesudah = await p.evaluate(async () => {
    esaJalurKe('bagian', { level: window.__peran });
    await new Promise((r) => setTimeout(r, 300));
    const bagian = { pie: [...document.querySelectorAll('.jl-kartu-bagian .jl-pie')].map((e) => e.getAttribute('aria-label')), buka: !!document.querySelector('.jl-progres.is-lulus .jl-pg-buka') };
    esaJalurKe('pilih');
    await new Promise((r) => setTimeout(r, 300));
    return { ...bagian, ahli: document.querySelector('.jl-ahli .jl-pie')?.getAttribute('aria-label') || '', peranLulus: document.querySelectorAll('.jl-ahli-peran li.is-lulus').length };
  });
  cek(`${label}: sesudah lulus pie Teori & Proyek 100% dan sertifikat bisa dibuka dari panel`, sesudah.pie.length === 3 && /: 100%/.test(sesudah.pie[0]) && /: 100%/.test(sesudah.pie[2]) && sesudah.buka, JSON.stringify(sesudah));
  cek(`${label}: pie Menuju Ahli mencatat 1 dari 3 peran lulus`, /^Menuju Ahli: \d+%, 1 dari 3 peran lulus$/.test(sesudah.ahli) && sesudah.peranLulus === 1, JSON.stringify(sesudah));
  // Sertifikat setiap pelatihan: topik terisi dari materinya, tanpa teks yang
  // bertumpuk. Cukup sekali, ukuran halamannya tetap di perangkat apa pun.
  if (label === 'desktop') {
    const ser = await p.evaluate(async () => {
      const w = document.createElement('div'); w.className = 'esa-certificate-container'; document.body.appendChild(w);
      const masalah = []; let n = 0;
      const semua = Object.keys(CURRICULUM).flatMap((t) => [...new Set(CURRICULUM[t].map((m) => m.level))].map((lv) => ({ t, lv, st: esaStatusKelulusan(t, lv) }))).filter((x) => x.st && x.st.modul.length);
      const topikSemua = await Promise.all(semua.map(({ t, st }) => esaTopikSertifikat({ jenis: st.jenis, trackId: t, modul: st.modul })));
      for (const { t, lv, st } of semua) {
        const topik = topikSemua[n++];
        const r = { trackId: t, levelId: lv, jenis: st.jenis, pelatihan: st.pelatihan, akademi: st.akademi, certId: `ESA-LULUS-${t}-${lv}-ABCDEFGH-ABCD`, tanggal: '2026-12-27T00:00:00Z', skor: 89,
          modul: st.modul.map((m) => ({ code: m.code, title: m.title, tingkat: m.tingkat, skor: 100 })), jp: 88, lab: (st.lab || []).map((l) => ({ id: l.id, nama: l.nama || l.id })), proyek: st.proyek ? { judul: st.proyek.judul, kriteria: 6 } : null };
        r.modul.forEach((m) => { if (!(topik[m.code] || []).length) masalah.push(`${t} ${lv} ${m.code} tanpa topik`); });
        w.innerHTML = esaHtmlSertifikatKelulusan(r, 'Muhammad Rizky Ramadhan Kusumawardhana Putra', topik);
        if (w.querySelectorAll('.ks-kartu').length < r.modul.length) masalah.push(`${t} ${lv} kartu kurang`);
        const y = (e) => e.getBoundingClientRect();
        w.querySelectorAll('.ks-page').forEach((h, i) => {
          const salah = (apa) => masalah.push(`${t} ${lv} hal ${i + 1}: ${apa}`);
          h.querySelectorAll('.ks-kartu').forEach((k) => { const isi = k.querySelector('ul,p') || k.querySelector('header'); if (y(isi).bottom > y(k.querySelector('footer')).top + 1) salah(`kartu ${k.querySelector('h4').textContent}`); });
          const dasar = h.querySelector('.ks-pita') || h.querySelector('.ks-grid');
          if (dasar && y(dasar).bottom > y(h.querySelector('.ks-kaki')).top) salah('kaki halaman tertimpa');
          if (dasar && [...h.querySelector('.ks-kepala2').children].some((e) => y(e).bottom > y(h.querySelector('.ks-grid')).top + 1)) salah('kepala halaman meluap');
          if (!dasar && y(h.querySelector('.ks-nilai')).bottom > y(h.querySelector('.ks-ttd')).top) salah('tanda tangan tertimpa');
        });
      }
      w.remove();
      return { n, masalah };
    });
    cek(`${label}: sertifikat ${ser.n} pelatihan memuat topik semua modulnya tanpa teks bertumpuk`, ser.n > 60 && !ser.masalah.length, ser.masalah.slice(0, 5).join(' | '));
  }
  cek(`${label}: tanpa galat JavaScript`, galat.length === 0, galat.join(' | '));
  await konteks.close();
}
await browser.close();
assert.equal(gagal.length, 0, `alur kelulusan bermasalah: ${gagal.join('; ')}`);
