// Penjaga halaman SEO, llms.txt, dan llms-full.txt terhadap kurikulum per peran.
//   node tests/seo-kurikulum-peran.test.mjs        # tanpa browser, tanpa jaringan
//
// Halaman publik inilah yang dibaca mesin pencari dan mesin AI. Kalau isinya
// masih menyebut "enam level L1–L6" atau nama peran yang berbeda dengan
// aplikasi, pengunjung dijanjikan sesuatu yang tidak akan mereka temui. Yang
// dijaga:
//   1. sumber: tools/peran-data.mjs membaca data yang sama dengan aplikasi
//      (jumlah peran, status A/B/C, tiga bagian peran, bagian opsional);
//   2. halaman jalur: setiap peran, unit kerja, proyek akhir, dan skema yang
//      ada di data tertulis di halaman, lengkap dengan catatan bahwa Electra
//      bukan lembaga sertifikasi;
//   3. kejujuran status: peran yang belum ada uji terbukanya tidak ditulis
//      seolah punya skema yang "dituju", dan lisensi lembaga yang tercatat
//      sudah lewat diberi tanda;
//   4. tidak ada sisa susunan lama (L1–L6, Level 3–6, empat jenjang) di
//      halaman hasil generator maupun berkas llms, dan tidak ada sisa susunan
//      bertahap yang juga sudah diganti: tahap bersama di depan peran, lima
//      modul K3 sebagai syarat sertifikat, dan bagian Sertifikasi di aplikasi.
//      Sekarang tiap jalur langsung berisi peran kerja; tiap peran berisi
//      Teori, Praktik, dan Proyek akhir. Modul opsional disembunyikan dari
//      situs, jadi halaman publik tidak menawarkannya;
//   5. angka: jumlah modul di halaman sama dengan jumlah modul yang tampil.
//
// Halaman hasil generate tidak boleh diedit tangan. Kalau tes ini gagal
// setelah data kurikulum berubah, jalankan: node tools/build-seo-pages.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const baca = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const { peranJalur, RINGKAS, SUSUNAN, SIAP } = await import(path.join(ROOT, 'tools/peran-data.mjs'));
const { TRACK_PAGES } = await import(path.join(ROOT, 'tools/track-data.generated.mjs'));
const { FACTS } = await import(path.join(ROOT, 'tools/seo-pages.data.mjs'));

const teks = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ');

let lulus = 0;
const uji = (nama, fn) => {
  fn();
  lulus += 1;
  console.log(`  ✓ ${nama}`);
};

// Nama tahap dan syarat dari susunan bertahap yang sudah diganti. Tidak boleh
// muncul lagi di halaman publik, berkas llms, maupun manual. "Lanjutan" hanya
// dilarang sebagai nama tahap; kata "lanjutan" dalam arti biasa tetap boleh.
const TAHAP_LAMA = [
  /tiga tahap/,
  /3 tahap/,
  /Fondasi (?:&|&amp;) Keselamatan/,
  /Gerbang Keselamatan/,
  /Fondasi Bersama/,
  /Fondasi Rumpun/,
  /Pustaka Dasar/,
  /Pustaka Fondasi/,
  /empat bagian/,
  /Tahap belajar:/,
  /[Tt]ahap\s+Lanjutan/,
  /Peran kerja,?\s+(?:dan\s+|lalu\s+)?Lanjutan/,
  /\bLanjutan\s*[.:(]\s*Pendalaman/,
  /(?:^|\n)\s*\d\.\s*Lanjutan\b/,
  /<strong>Lanjutan\.?<\/strong>/,
  // Peta sertifikasi hanya ada di halaman publik, bukan bagian aplikasi.
  /[Bb]agian <strong>Sertifikasi<\/strong>/,
  /[Bb]agian Sertifikasi (?:di|aplikasi)/,
  /Sertifikasi \(peta ke skema resmi\)/,
];
/** Periksa berkas mentah (termasuk JSON-LD) dan teks tampilnya sekaligus. */
const tanpaTahapLama = (f, mentah) => {
  for (const isi of [mentah, teks(mentah)]) {
    for (const re of TAHAP_LAMA) {
      const m = re.exec(isi);
      assert.ok(!m, `${f}: sisa susunan bertahap "${m && m[0]}" → …${m ? isi.slice(Math.max(0, m.index - 120), m.index + 120) : ''}…`);
    }
  }
};

console.log('Halaman SEO vs kurikulum per peran');

/* ---------- 1. sumber data ---------- */

uji('peran-data membaca data yang sama dengan aplikasi', () => {
  assert.equal(RINGKAS.peran, 74, 'jumlah peran di seluruh kurikulum');
  assert.equal(RINGKAS.siap.A + RINGKAS.siap.B + RINGKAS.siap.C, RINGKAS.peran, 'setiap peran punya status');
  assert.deepEqual([...SUSUNAN.bagian], ['Teori', 'Praktik', 'Proyek akhir'], 'tiga bagian tiap peran');
  assert.equal(SUSUNAN.tampilOpsional, false, 'halaman publik ditulis untuk kurikulum yang hanya berisi modul unit kerja');
  // Tidak ada tahap bersama: jalur tidak lagi membawa modul fondasi wajib.
  const s1 = peranJalur('S1');
  assert.ok(!('fondasiModul' in s1) && !('rumpun' in s1), 'peranJalur tidak lagi mengembalikan tahap fondasi');
  assert.equal(s1.modulJalur, s1.peran.reduce((n, p) => n + p.modul, 0), 'modul jalur = modul semua perannya');
  assert.equal(parseInt(String(FACTS.modul).replace(/\D/g, ''), 10), RINGKAS.modul, 'FACTS.modul = jumlah modul nyata');
  assert.ok(!('tahap' in FACTS), 'FACTS tidak lagi menyebut jumlah tahap');
  assert.ok(!('modulFondasi' in FACTS) && !('modulK3' in FACTS), 'FACTS tidak menyebut modul yang disembunyikan');
});

/* ---------- 2 & 3. halaman jalur ---------- */

const siap = TRACK_PAGES.filter((t) => !t.comingSoon && t.levels.length >= 3);
const dariTemplat = siap.filter((t) => t.levels.length === 4);
assert.ok(dariTemplat.length >= 7, 'minimal 7 jalur dibangun dari templat');

for (const t of dariTemplat) {
  uji(`jalur/${t.slug}: peran, unit kerja, proyek, dan skema dari data`, () => {
    const html = baca(`jalur/${t.slug}/index.html`);
    const isi = teks(html);
    const j = peranJalur(t.id);
    assert.ok(j.peran.length >= 2, 'jalur punya peran');
    for (const p of j.peran) {
      assert.ok(isi.includes(p.nama), `nama peran "${p.nama}" tertulis`);
      assert.ok(isi.includes(`${p.modul} modul · ${p.jp} JP`), `jumlah modul dan JP peran "${p.nama}"`);
      for (const u of p.unit) assert.ok(isi.includes(u.nama), `unit kerja "${u.nama}" tertulis`);
      if (p.proyek) assert.ok(isi.includes(p.proyek), `proyek akhir "${p.nama}" tertulis`);
      assert.ok(isi.includes(`Sertifikasi · ${p.siapLabel}`), `status sertifikasi "${p.nama}"`);
      for (const k of p.skemaResmi) assert.ok(isi.includes(k.nama), `skema "${k.nama}" tertulis`);
    }
    // Peran tanpa uji terbuka tidak boleh diberi judul "Sertifikasi yang dituju".
    const kartu = html.split('<article class="card">').slice(1);
    for (const p of j.peran) {
      const k = kartu.find((x) => x.includes(`<h3>${p.nama.replace(/&/g, '&amp;')}</h3>`));
      assert.ok(k, `kartu peran "${p.nama}" ada`);
      const blok = k.split('</article>')[0];
      if (p.siap === 'C') {
        assert.ok(!blok.includes('Sertifikasi yang dituju'), `"${p.nama}" belum ada uji: tidak boleh "yang dituju"`);
        assert.ok(blok.includes(SIAP.C), `"${p.nama}" memakai label ${SIAP.C}`);
      } else {
        assert.ok(blok.includes('Sertifikasi yang dituju'));
      }
      const lewat = p.skemaResmi.filter((x) => x.lspLewat).length;
      const tanda = (blok.match(/lisensi lembaga tercatat berakhir/g) || []).length;
      assert.equal(tanda, lewat, `tanda lisensi lewat pada "${p.nama}"`);
    }
    assert.ok(isi.includes('Electra bukan lembaga sertifikasi'), 'catatan bukan lembaga sertifikasi');
    assert.ok(isi.includes('bukan jaminan lulus'), 'tidak menjanjikan lulus');
    assert.ok(
      isi.includes('sertifikat penyelesaian pelatihan Electra, bukan sertifikat kompetensi BNSP atau sertifikat auditor terdaftar'),
      'kalimat jenis sertifikat tetap ada'
    );
    for (const b of SUSUNAN.bagian) assert.ok(isi.includes(b), `bagian "${b}" disebut`);
    assert.ok(/tiga bagian/.test(isi) && !/bagian wajib/.test(isi), 'peran punya tiga bagian; hanya Teori yang menentukan sertifikat');
    assert.ok(/Sertifikat Kelulusan Pelatihan Electra untuk peran itu terbit begitu semua kuis modulnya lulus \(minimal 70\)/.test(isi), 'syarat sertifikat: semua kuis modul lulus');
    assert.ok(/Praktik dan Proyek akhir adalah pengayaan/.test(isi) && !/ketiganya mencapai 100%/.test(isi), 'Praktik dan Proyek akhir bukan syarat');
    assert.ok(isi.includes('Menuju Ahli'), 'pie Menuju Ahli disebut');
    assert.ok(/tidak ada modul prasyarat/i.test(isi), 'tidak ada prasyarat');
    assert.ok(/Peta ini hanya ada di halaman publik/.test(isi), 'peta sertifikasi hanya di halaman publik');
    tanpaTahapLama(`jalur/${t.slug}/index.html`, html);
    assert.ok(isi.includes(`${j.modulJalur}`), 'jumlah modul jalur');
  });
}

uji('direktori jalur menyebut peran tiap jalur yang sudah lengkap', () => {
  const isi = teks(baca('jalur/index.html'));
  for (const t of siap) {
    const nama = Object.fromEntries(t.levels.map((l) => [l.id, l.name]));
    for (const p of peranJalur(t.id, nama).peran) assert.ok(isi.includes(p.nama), `peran "${p.nama}" (${t.name})`);
  }
  assert.ok(isi.includes('Segera hadir') || isi.includes('segera hadir'), 'status segera hadir tetap ditulis');
});

/* ---------- 4. sisa susunan lama ---------- */

const HASIL = [
  'platform-belajar-energi/index.html',
  'belajar-kelistrikan/index.html',
  'kursus-listrik-online/index.html',
  'sertifikasi-kompetensi-ketenagalistrikan/index.html',
  'belajar-energi-terbarukan/index.html',
  'pelatihan-k3-listrik/index.html',
  'karir-ketenagalistrikan/index.html',
  'faq/index.html',
  'bandingkan/index.html',
  'jalur/index.html',
  ...siap.map((t) => `jalur/${t.slug}/index.html`),
  'llms.txt',
  'llms-full.txt',
  'manual-book.html',
  'jalur/energy-auditor/index.html',
];
// "Level 2" masih boleh muncul hanya pada aturan layanan Career Advisory, dan
// "tenaga teknik level N" adalah nama jenjang SKTTK dari ESDM, bukan level Electra.
const LAMA = [
  /L[1-6]\s*[–-]\s*L[1-6]/,
  /Level\s+[3-6]\b/,
  /Level\s+1\s+Esensial/,
  /\b6 level\b/i,
  /enam jenjang/i,
  /empat jenjang/i,
  /Jenjang L3/,
  /L[3-6] (Profesional|Advance|Expertise|Consultant)/,
  /Level 1 dan Level 2/,
  /semua levelnya/,
  /pemegang, level,/,
  /per level\/jalur/,
  /progres level/,
  /syarat level/,
];
uji('tidak ada sisa susunan enam level di halaman publik', () => {
  for (const f of HASIL) {
    const isi = f.endsWith('.txt') ? baca(f) : teks(baca(f));
    for (const re of LAMA) {
      const m = re.exec(isi);
      // Satu-satunya penyebutan yang disengaja: kalimat yang menjelaskan bahwa
      // susunan lama sudah diganti.
      if (m) {
        const sekitar = isi.slice(Math.max(0, m.index - 160), m.index + 160);
        assert.ok(/tidak lagi|sudah tidak dipakai|menggantikan|Dulu kurikulum|yang lama/.test(sekitar), `${f}: sisa susunan lama "${m[0]}" → …${sekitar}…`);
      }
    }
  }
});

uji('tidak ada sisa susunan bertahap (tahap bersama, syarat lima modul K3, bagian Sertifikasi aplikasi)', () => {
  for (const f of HASIL) tanpaTahapLama(f, baca(f));
  // Halaman topik yang menjelaskan susunan kurikulum memakai susunan baru.
  for (const f of ['platform-belajar-energi/index.html', 'karir-ketenagalistrikan/index.html', 'jalur/index.html', 'manual-book.html']) {
    const isi = teks(baca(f));
    for (const b of SUSUNAN.bagian) assert.ok(isi.includes(b), `${f}: bagian "${b}" disebut`);
  }
  // Halaman pemula dan K3 mengarah ke peran nyata, bukan ke modul tersembunyi.
  assert.ok(teks(baca('belajar-kelistrikan/index.html')).includes(peranJalur('S1').peran[0].nama), 'pemula diarahkan ke peran pelaksana');
  assert.ok(teks(baca('pelatihan-k3-listrik/index.html')).includes(`${peranJalur('S8').peran[0].modul} Modul Peran Pertama`), 'angka modul peran pertama K3');
  assert.ok(/bukan tahap wajib/.test(teks(baca('belajar-kelistrikan/index.html'))), 'urutan belajar umum bukan tahap wajib program');
});

/* ---------- 5. angka dan kalimat kunci ---------- */

uji('llms.txt dan llms-full.txt menyebut tiga bagian peran dan batas janji sertifikasi', () => {
  const a = baca('llms.txt');
  const b = baca('llms-full.txt');
  for (const isi of [a, b]) {
    for (const bagian of SUSUNAN.bagian) assert.ok(isi.includes(bagian), `bagian "${bagian}"`);
    assert.ok(isi.includes('Peran kerja') && isi.includes('tiga bagian') && !isi.includes('bagian wajib'));
    assert.ok(/Sertifikat Kelulusan\s+Pelatihan Electra untuk peran itu terbit begitu semua kuis modul/.test(isi), 'sertifikat terbit saat semua kuis modul lulus');
    // Mesin AI diberi tahu terang bahwa susunan bertahap dan syarat lima modul
    // K3 sudah tidak berlaku.
    assert.ok(/[Ss]udah tidak dipakai[\s\S]{0,400}syarat lulus lima modul K3 listrik/.test(isi), 'catatan: syarat lima modul K3 sudah tidak dipakai');
    assert.ok(/[Ss]udah tidak dipakai[\s\S]{0,300}susunan bertahap/.test(isi), 'catatan: susunan bertahap sudah tidak dipakai');
    assert.ok(/hanya (?:tampil|ada) di halaman publik/.test(isi), 'peta sertifikasi hanya di halaman publik');
    tanpaTahapLama('llms', isi);
    assert.ok(/BUKAN lembaga sertifikasi|bukan lembaga sertifikasi/.test(isi));
    assert.ok(isi.includes(FACTS.modul), 'jumlah modul');
  }
  assert.ok(a.includes('bukan jaminan lulus') || a.includes('bukan\n  jaminan lulus'), 'llms.txt: peta sertifikasi bukan jaminan lulus');
  assert.ok(b.includes('bukan jaminan lulus'));
  for (const s of Object.values(SIAP)) assert.ok(b.includes(s), `status "${s}" dijelaskan`);
  const s1 = peranJalur('S1');
  for (const p of s1.peran) assert.ok(a.includes(p.nama) && b.includes(p.nama), `peran "${p.nama}" di llms`);
});

uji('jumlah modul di beranda dan halaman tulisan tangan sama dengan data', () => {
  const tulis = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const angka = tulis(RINGKAS.modul);
  assert.equal(FACTS.modul, angka);
  for (const f of ['index.html', 'jalur/energy-auditor/index.html']) {
    const isi = baca(f);
    assert.ok(isi.includes(`${angka} modul`), `${f} menyebut ${angka} modul`);
    assert.ok(!/1\.489 modul/.test(isi), `${f} tidak lagi menyebut angka lama`);
  }
});

// Modul opsional disembunyikan dari situs, jadi halaman publik tidak boleh
// menawarkannya atau memakai angka modul yang lama.
uji('halaman publik hanya menyebut modul yang benar-benar tampil', () => {
  const ctx = vm.createContext({ console });
  ctx.window = ctx;
  for (const f of ['data/app-data.js', 'data/kurikulum-peran.js', 'kurikulum-peran.js']) vm.runInContext(baca(f), ctx, { filename: f });
  const tersembunyi = vm.runInContext('Object.keys(CURRICULUM).flatMap((k) => window.esaModulLengkap(k)).filter((m) => !window.esaTempatModul(m.code)).map((m) => m.code)', ctx);
  assert.ok(tersembunyi.length > 700);
  const S = new Set(tersembunyi);
  const kamus = fs.readdirSync(path.join(ROOT, 'kamus'), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => `kamus/${d.name}/index.html`);
  for (const f of [...HASIL, 'index.html', ...kamus]) {
    const isi = f.endsWith('.txt') ? baca(f) : teks(baca(f));
    assert.ok(!/1\.535|Bekal dasar|modul fondasi/i.test(isi), `${f}: masih menyebut modul yang disembunyikan`);
    if (f === 'index.html') continue;
    const salah = [...isi.matchAll(/modul (\d[A-Z]?\.\d{2})\b/gi)].map((m) => m[1]).filter((k) => S.has(k));
    assert.deepEqual(salah, [], `${f}: menunjuk modul tersembunyi`);
  }
});

console.log(`\nLULUS — ${lulus} pemeriksaan.`);
