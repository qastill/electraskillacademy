// Penjaga data skema sertifikasi resmi (data/skema-sertifikasi.js).
//   node tests/skema-sertifikasi.test.mjs        # tanpa browser
//
// Data ini menjawab "sesudah belajar di sini, ujian resmi mana yang bisa saya
// daftar dan siapa pengujinya". Electra bukan lembaga sertifikasi, jadi yang
// dijaga terutama kejujuran datanya.
//
// Sejak halaman peran berisi Teori, Praktik, Proyek akhir, dan pie chart
// progres, bagian Sertifikasi tidak lagi tampil di dalam aplikasi. Tes untuk
// panel itu (angka cakupan, kalimat panel, muat belakangan, tampilan) ikut
// dihapus bersama panelnya. Nama skema dan lembaga pengujinya sekarang hanya
// tampil di halaman publik, yang dijaga tests/seo-kurikulum-peran.test.mjs.
// Yang dijaga di sini:
//   1. data: setiap skema yang ditunjuk sebuah peran ada di daftar resmi
//      beserta lembaga pengujinya; jumlah unitnya cocok; peta unit → modul
//      lengkap (tiap unit resmi punya baris, walau kosong) dan hanya
//      menunjuk modul yang memang ada di kurikulum;
//   2. aplikasi: tidak memuat berkas skema, tidak punya kartu atau panel
//      Sertifikasi, dan mesin kurikulum tidak lagi punya fungsi-fungsinya;
//   3. halaman publik tetap memakai data ini.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const baca = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const sama = (a, b, pesan) => assert.equal(JSON.stringify(a), JSON.stringify(b), pesan);

const ANGKAT = '\n;for (const [k, v] of [["CURRICULUM", typeof CURRICULUM !== "undefined" ? CURRICULUM : undefined], ["LEVELS", typeof LEVELS !== "undefined" ? LEVELS : undefined], ["LEVEL_OVERRIDES", typeof LEVEL_OVERRIDES !== "undefined" ? LEVEL_OVERRIDES : undefined], ["TRACK_EXTRA", typeof TRACK_EXTRA !== "undefined" ? TRACK_EXTRA : undefined]]) if (v) this[k] = v;';
function muat(berkas, { tanggal } = {}) {
  const simpan = {};
  const ctx = vm.createContext({ console });
  ctx.window = ctx;
  ctx.localStorage = { getItem: (k) => (k in simpan ? simpan[k] : null), setItem: (k, v) => { simpan[k] = String(v); } };
  ctx.skripDiminta = [];
  ctx.document = { addEventListener() {}, dispatchEvent() {}, createElement: () => ({}), head: { appendChild: (el) => ctx.skripDiminta.push(el) } };
  ctx.CustomEvent = function (n, o) { this.type = n; Object.assign(this, o); };
  if (tanggal) {
    // Jam dipaku supaya peringatan lisensi tidak bergantung pada hari tes dijalankan.
    const Asli = Date;
    ctx.Date = class extends Asli { constructor(...a) { super(...(a.length ? a : [tanggal])); } static now() { return new Asli(tanggal).getTime(); } };
  }
  for (const f of berkas) vm.runInContext(baca(f) + ANGKAT, ctx, { filename: f });
  return ctx;
}
const DASAR = ['data/app-data.js', 'academy-names.js', 'data/kurikulum-peran.js'];
const c = muat([...DASAR, 'data/skema-sertifikasi.js', 'kurikulum-peran.js'], { tanggal: '2026-12-19T03:00:00Z' });
const K = c.ESA_KURIKULUM, D = c.ESA_SKEMA;
assert(D && D.skema && D.lsp && D.peta, 'data/skema-sertifikasi.js memuat ESA_SKEMA');

// ---------- 1. Data ----------
assert.match(D.dicek, /^\d{4}-\d{2}-\d{2}$/, 'tanggal pemeriksaan sumber tercatat');
assert(D.sumber && D.sumber.length > 10, 'sumber data tercatat');
for (const [slug, l] of Object.entries(D.lsp)) {
  assert(l.nama && l.no && /^BNSP-LSP-\d+-ID$/.test(l.no), `LSP ${slug}: nama dan nomor lisensi`);
  assert.match(l.sampai, /^\d{4}-\d{2}-\d{2}$/, `LSP ${slug}: tanggal akhir lisensi`);
  // Alamat dicatat seperti di laman BNSP (sebagian masih http); yang dijaga: benar-benar alamat web.
  if (l.web) assert.match(l.web, /^https?:\/\/[\w.-]+\.[a-z]{2,}(\/\S*)?$/i, `LSP ${slug}: tautan situs berupa alamat web`);
}
for (const [sid, sk] of Object.entries(D.skema)) {
  assert(sk.nama && D.lsp[sk.lsp], `skema ${sid}: nama dan lembaga penguji dikenal`);
  assert(sk.unit.length >= 1, `skema ${sid}: punya unit kompetensi`);
  const kode = sk.unit.map((u) => u[0]);
  sama(kode.filter((x, i) => kode.indexOf(x) !== i), [], `skema ${sid}: kode unit tidak dobel`);
  for (const [k, judul] of sk.unit) assert(/^[A-Z]{1,6}[.\w-]+$/.test(k) && judul.length >= 8, `skema ${sid}: unit ${k} punya kode dan judul`);
}

const dipakai = new Set(), lspDipakai = new Set();
const hitung = { baris: 0, ada: 0, sebagian: 0, kosong: 0 };
for (const [t, a] of Object.entries(K.academy)) {
  // Peta boleh menunjuk modul Academy itu atau modul dasar kelistrikan
  // (L1/L2), termasuk modul opsional yang sedang disembunyikan: peta ini arsip
  // riset dan tidak ditampilkan ke peserta.
  const kodeModul = new Set([...c.esaModulLengkap(t), ...c.esaModulLengkap('L1'), ...c.esaModulLengkap('L2')].map((m) => m.code));
  for (const p of a.peran) {
    for (const k of p.sertifikasi.skema) {
      if (k.lsp) { assert(D.lsp[k.lsp], `${t} ${p.id}: lembaga ${k.lsp} ada di daftar`); lspDipakai.add(k.lsp); }
      if (!k.sid) continue;
      dipakai.add(k.sid);
      const sk = D.skema[k.sid];
      assert(sk, `${t} ${p.id}: skema ${k.sid} ada di daftar resmi`);
      assert.equal(sk.lsp, k.lsp, `${t} ${p.id} ${k.sid}: lembaga penguji sama di kedua berkas`);
      // 73322 di laman BNSP menggabung dua unit dalam satu baris; di sini dipisah
      // supaya tiap unit bisa dipetakan, jadi jumlahnya boleh lebih satu.
      assert(sk.unit.length === k.unit || (k.sid === '73322' && sk.unit.length === k.unit + 1), `${t} ${p.id} ${k.sid}: jumlah unit ${sk.unit.length} ≠ ${k.unit}`);
      const peta = D.peta[t] && D.peta[t][p.id] && D.peta[t][p.id][k.sid];
      assert(peta, `${t} ${p.id} ${k.sid}: peta unit → modul ada`);
      sama(Object.keys(peta).sort(), sk.unit.map((u) => u[0]).sort(), `${t} ${p.id} ${k.sid}: setiap unit resmi punya baris di peta`);
      for (const [unit, v] of Object.entries(peta)) {
        hitung.baris++;
        const sebagian = v[0] === '~';
        const modul = sebagian ? v.slice(1) : v;
        assert(!modul.includes('~'), `${t} ${p.id} ${k.sid} ${unit}: tanda sebagian hanya di depan`);
        if (sebagian) assert(modul.length >= 1, `${t} ${p.id} ${k.sid} ${unit}: "sebagian" harus menunjuk modul`);
        assert(modul.length <= 4, `${t} ${p.id} ${k.sid} ${unit}: paling banyak empat modul`);
        sama(modul.filter((x, i) => modul.indexOf(x) !== i), [], `${t} ${p.id} ${k.sid} ${unit}: modul tidak dobel`);
        for (const m of modul) assert(kodeModul.has(m), `${t} ${p.id} ${k.sid} ${unit}: modul ${m} tidak ada di ${t} maupun katalog dasar`);
        hitung[!modul.length ? 'kosong' : sebagian ? 'sebagian' : 'ada']++;
      }
    }
  }
}
sama([...dipakai].sort(), Object.keys(D.skema).sort(), 'tidak ada skema resmi yang tidak dipakai peran mana pun');
sama([...lspDipakai].sort(), Object.keys(D.lsp).sort(), 'tidak ada lembaga yang tidak dipakai');
// Peta tidak memuat peran atau skema yang tidak ditunjuk kurikulum.
for (const [t, pp] of Object.entries(D.peta)) for (const [id, ss] of Object.entries(pp)) {
  const p = K.academy[t] && K.academy[t].peran.find((x) => x.id === id);
  assert(p, `peta ${t} ${id}: peran dikenal`);
  for (const sid of Object.keys(ss)) assert(p.sertifikasi.skema.some((k) => k.sid === sid), `peta ${t} ${id} ${sid}: skema ini memang dituju peran itu`);
}
for (const kunci of Object.keys(D.catatanPeta)) {
  const [t, id, sid] = kunci.split('.');
  assert(D.peta[t] && D.peta[t][id] && D.peta[t][id][sid], `catatan ${kunci}: menunjuk peta yang ada`);
}
// Sebaran dikunci: angka inilah yang dilaporkan ke pemilik situs. Ubah bila peta diperbarui.
sama(hitung, { baris: 604, ada: 445, sebagian: 76, kosong: 83 }, 'sebaran kaitan unit → modul');
console.log(`PASS data    : ${Object.keys(D.skema).length} skema, ${Object.keys(D.lsp).length} lembaga, ${hitung.baris} baris unit (${hitung.ada} ada modul, ${hitung.sebagian} sebagian, ${hitung.kosong} belum)`);

// ---------- 2. Aplikasi tidak lagi menampilkan bagian Sertifikasi ----------
{
  const html = baca('index.html'), mesin = baca('kurikulum-peran.js'), alur = baca('academy-journey.js'), gaya = baca('academy-journey.css');
  assert(!/skema-sertifikasi/.test(html + mesin + alur), 'aplikasi tidak memuat data/skema-sertifikasi.js');
  for (const f of ['esaSertifikasiHtml', 'esaSertifikasiRingkas', 'esaSertifikasiCakupan', 'esaSertifikasiUlang']) {
    assert.equal(typeof c[f], 'undefined', `${f} sudah dihapus dari mesin`);
    assert(!html.includes(f) && !alur.includes(f), `${f} tidak dipanggil lagi`);
  }
  assert(!/bagian: 'uji'|bagian === 'uji'|uji: 'Sertifikasi'/.test(html + alur), 'tidak ada kartu atau sakelar Sertifikasi');
  assert(!/\.sert[-{ ]/.test(gaya), 'gaya panel Sertifikasi sudah dibuang');
  // Penggantinya: pie chart progres menuju sertifikat pelatihan.
  assert.match(alur, /window\.esaJalurPanelProgres = /); assert.match(alur, /window\.esaJalurPieAhli = /);
  assert.match(html, /window\.esaJalurPanelProgres\(stKl\)/, 'layar peran memasang pie progres');
  assert.match(alur, /[Tt]erbit saat semua kuis modul lulus \(minimal 70\)/, 'penjelasan program menyebut sertifikat terbit saat semua kuis lulus');
}
console.log('PASS aplikasi: tanpa kartu/panel Sertifikasi dan tanpa data skema; diganti pie chart progres');

// ---------- 3. Halaman publik tetap memakai data ini ----------
{
  const alat = baca('tools/peran-data.mjs');
  assert.match(alat, /'data\/skema-sertifikasi\.js'/, 'pembangun halaman publik membaca data skema');
  const hal = baca('sertifikasi-kompetensi-ketenagalistrikan/index.html');
  const lspPertama = Object.values(D.lsp)[0].nama;
  assert(hal.includes('bukan lembaga sertifikasi') || hal.includes('Electra bukan lembaga sertifikasi'), 'halaman sertifikasi menyebut batas Electra');
  assert(Object.values(D.lsp).some((l) => baca('llms-full.txt').includes(l.nama)) || baca('llms-full.txt').includes(lspPertama), 'nama lembaga penguji tampil di keluaran publik');
}
console.log('PASS publik  : data skema dipakai halaman publik, dengan batas Electra disebut');
