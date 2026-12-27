// Penjaga tampilan ringkas Energy Audit Academy (S6).
// Dijalankan: node --test tests/materi-popup.test.mjs
//
// Permintaan yang memicu tes ini: semua episode S6 bersampul seragam, judul tanpa
// kode unit SKKNI, kartu dan halaman modul tanpa baris kategori/tingkat, tab
// Video polos, materi disusun sebagai rute 8 bab tetap (lihat di bawah), tiap
// bab dibuka lewat pop-up, dan
// kuis disajikan bertahap dari teori ke hitungan ke studi kasus.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import test from 'node:test';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const baca = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

const ctx = vm.createContext({});
ctx.window = ctx;
ctx.globalThis = ctx;
ctx.document = { getElementById: () => null, querySelector: () => null, querySelectorAll: () => [] };
vm.runInContext(baca('data/app-data.js'), ctx, { filename: 'data/app-data.js' });
vm.runInContext(baca('data/module-thumbs.js'), ctx, { filename: 'data/module-thumbs.js' });
vm.runInContext(baca('data/materi-s6.js'), ctx, { filename: 'data/materi-s6.js' });

const S6 = [...(ctx.CURRICULUM.S6 || [])]; // salin: array dari konteks vm beda prototipe
const THUMBS = ctx.MODULE_THUMBS || {};
const M = ctx.MATERI_S6 || {};
const html = baca('index.html');

test('judul modul S6 tanpa kode unit', () => {
  assert.ok(S6.length >= 49, 'jumlah modul S6 ' + S6.length);
  const berkode = S6.filter(m => /M\.\d{2}[A-Z]{3}\d{2}\.\d{3}\.\d{2}|Panduan GIZ,/.test(m.title)).map(m => m.code);
  assert.deepEqual(berkode, [], 'judul masih memuat kode: ' + berkode.join(', '));
});

test('tiap modul S6 punya sampul seragam yang berkasnya ada', () => {
  const salah = S6.filter(m => {
    const src = THUMBS[m.code];
    return src !== `/img/modul/${m.code}.webp` || !fs.existsSync(path.join(ROOT, src.slice(1)));
  }).map(m => m.code);
  assert.deepEqual(salah, [], 'sampul hilang/tidak seragam: ' + salah.join(', '));
});

const escHtml = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Permintaan berikutnya: materi "tidak runut, tidak sistemik". Setiap modul kini
// memakai rute 8 bab yang SAMA (pola modul kompetensi ILO/CBLM): tujuan → kata &
// singkatan → teori dasar → inti per topik → peta konsep → contoh kasus → langkah
// demi langkah → rangkuman & cek diri. Isi pendalaman lama tidak hilang: tetap
// utuh sebagai "Pelajari lebih dalam" di sub-bab inti yang sesuai.
for (const k of Object.keys(M)) {
  test(`${k}: materi berupa rute 8 bab tetap yang membuka pop-up`, () => {
    const L = M[k], A = L.ajar;
    assert.ok(A && Array.isArray(A.inti), 'modul belum punya lapisan ajar (sertifikasi-energi/ajar/' + k + '.json)');
    const h = ctx.esaMateriS6Html(k);
    assert.match(h, /<dialog class="esa-pop[ "]/, 'tidak ada dialog pop-up');
    // Permintaan lanjutan: bab tidak lagi tampil sebagai pop-up kecil di tengah, melainkan
    // halaman baca penuh (kembali ke daftar bab, progres bab) dengan kolom Tanya AI besar.
    assert.match(h, /<dialog class="esa-pop esa-baca"/, 'bab harus dibuka sebagai halaman baca penuh');
    assert.ok(h.includes('class="esa-baca-atas"') && h.includes('esa-baca-kembali') && h.includes('class="esa-baca-prog"'), 'bilah atas halaman baca');
    assert.ok(/<aside class="esa-ai"[^>]*>[\s\S]*?<form class="esa-ai-form" data-ai-form[\s\S]*?<textarea[\s\S]*?<\/aside>/.test(h), 'kolom Tanya AI dengan kolom tulis');
    assert.ok((h.match(/data-ai-tanya=/g) || []).length >= 6, 'saran pertanyaan cepat di kolom AI');
    const bab = Array.isArray(L.pendalaman) ? L.pendalaman.length : 0;
    const urutan = ['esa-a-tujuan', 'esa-a-kata', 'esa-a-teori', ...Array.from({ length: bab }, (_, i) => 'esa-a-inti-' + (i + 1)), 'esa-a-peta', 'esa-a-kasus', 'esa-a-langkah', 'esa-a-rangkum'];
    const kartu = [...h.matchAll(/class="esa-tile[^"]*" data-p="([\w-]+)"/g)].map(m => m[1]);
    assert.deepEqual(kartu, urutan, 'urutan bab harus tetap');
    for (const id of kartu) assert.ok(h.includes(`<article class="esa-panel" id="${id}"`), 'panel tidak ada: ' + id);
    const kicker = [...h.matchAll(/<span class="esa-pop-kicker">([^<]*)/g)].map(m => m[1]);
    assert.ok(kicker[0].startsWith('Bab 1 dari 8 · Tujuan belajar') && kicker.at(-1).startsWith('Bab 8 dari 8 · Rangkuman'), 'label bab');
    // Pendalaman ke-i utuh di sub-bab inti ke-i.
    (L.pendalaman || []).forEach((b, i) => {
      const isi = h.slice(h.indexOf(`id="esa-a-inti-${i + 1}"`), h.indexOf(i + 1 < bab ? `id="esa-a-inti-${i + 2}"` : 'id="esa-a-peta"', h.indexOf(`id="esa-a-inti-${i + 1}"`) + 1));
      assert.ok(isi.includes(escHtml(b.h)) && isi.includes('esa-aj-dalam'), `pendalaman "${b.h}" tidak di sub-bab ${i + 1}`);
      if (b.intinya) assert.ok(isi.includes(escHtml(b.intinya)), 'intinya pendalaman hilang');
    });
    // Kamus: semua singkatan dan kata tampil di bab 2.
    for (const x of A.singkatan) assert.ok(h.includes(`<td><b>${escHtml(x.s)}</b></td>`), 'singkatan hilang: ' + x.s);
    for (const x of A.kata) assert.ok(h.includes(`<dt>${escHtml(x.t)}</dt>`), 'kata hilang: ' + x.t);
    // Butir resmi modul tetap lengkap: angka kunci di teori, kesalahan umum di langkah.
    for (const x of L.kunci || []) assert.ok(h.includes('<li>' + escHtml(x) + '</li>'), 'kunci hilang: ' + x.slice(0, 60));
    for (const x of L.salah || []) assert.ok(h.includes('<li>' + escHtml(x) + '</li>'), 'kesalahan umum hilang: ' + x.slice(0, 60));
    if (L.visual && L.visual.alur) assert.equal((h.match(/<ol class="esa-flow">/g) || []).length, 1, 'flow chart');
    if (L.visual && L.visual.grafik) assert.equal((h.match(/<figure class="esa-grafik/g) || []).length, 1, 'grafik');
    assert.equal((h.match(/class="esa-mindwrap/g) || []).length, 1, 'peta konsep');
    // Kasus DIT (persiapan presentasi ujikom) masuk bab Contoh kasus.
    if (L.dit) {
      const kasus = h.slice(h.indexOf('id="esa-a-kasus"'), h.indexOf('id="esa-a-langkah"', h.indexOf('id="esa-a-kasus"')));
      assert.ok(kasus.includes('<section class="esa-dit"'), 'kasus DIT harus di bab Contoh kasus');
    }
    assert.ok(!h.includes('Gambaran unit') && !h.includes('esa-konsep-k'), 'sisa susunan lama');
    // Kode unit kompetensi BNSP menjadi acuan modul: tampil bersama nomor urutnya
    // (seperti kolom NO di sertifikat), bukan disisipkan ke judul. Modul versi GIZ
    // bukan unit sertifikat, jadi diberi nomor "Versi GIZ · Modul N".
    if (L.giz) assert.ok(h.includes(`Versi GIZ · Modul ${L.urut} dari ${L.dari}`) && !h.includes(L.unitKode), 'nomor modul versi GIZ');
    else assert.ok(h.includes(`Unit ${L.urut} dari ${L.dari} · ${L.unitKode}`), 'nomor urut dan kode unit harus tampil');
    assert.ok(!/undefined|NaN|\[object Object\]/.test(h), 'keluaran mengandung nilai rusak');
    assert.ok((h.match(/<svg class="esa-ik/g) || []).length >= kartu.length * 2, 'ikon ilustrasi kurang');
  });
}

test('kartu, halaman modul, dan tab Video S6 tampil ringkas', () => {
  // Jalur bermateri lengkap (S6, dan S24 ISO) ditentukan TRACK_EXTRA[track].materi.
  assert.match(html, /function esaJalurMateri\(trackId\) \{\n  return !!\(typeof TRACK_EXTRA !== 'undefined' && TRACK_EXTRA\[trackId\] && TRACK_EXTRA\[trackId\]\.materi\);/);
  assert.match(baca('data/app-data.js'), /'S6': \{[^\n]*materi: '\/data\/materi-s6\.js'/, 'S6 tetap jalur bermateri');
  assert.match(html, /var ringkas = esaJalurMateri\(it\.trackId\);/);
  assert.match(html, /\(ringkas \? '' : '<div class="crs-card-cat">'/, 'baris kategori kartu S6 harus hilang');
  assert.match(html, /getElementById\('modul-meta'\)\.innerHTML = _ringkas \? ''/, 'meta 📚/🎓 S6 harus hilang');
  assert.match(html, /class="esa-vid-sampul"/, 'video S6 harus ditutup sampul');
  assert.ok(!/insertAdjacentHTML\([^)]*esa-materi-pintu/.test(html) && !html.includes('class="esa-materi-pintu"'), 'kartu "Bahan belajar" tidak boleh dipasang lagi');
  assert.match(html, /if \(esaJalurMateri\(trackId\)\) \{ const _sk0 = document\.getElementById\('video-info-skttk'\)/, 'kotak SKTTK disembunyikan untuk S6');
  assert.match(html, /if \(esaJalurMateri\(trackId\)\) insBlock\.style\.setProperty\('display', 'none', 'important'\)/, 'kartu instruktur disembunyikan untuk S6');
});

test('kuis S6 bertahap: 20 soal terbobot, teori → hitungan → studi kasus, ringkas → kompleks', () => {
  assert.match(baca('data/app-data.js'), /'S6': \{[^\n]*quizUrut: true/, 'TRACK_EXTRA.S6.quizUrut');
  assert.match(baca('data/app-data.js'), /'S6': \{[^\n]*quizSize: 20[,\s]/, 'TRACK_EXTRA.S6.quizSize harus 20');
  assert.ok(!/quizMinutes/.test(baca('data/app-data.js')), 'kuis tidak boleh punya batas waktu (quizMinutes)');
  const a = html.indexOf('const ESA_TAHAP_KUIS'), b = html.indexOf('// ---- Kuis dicicil');
  assert.ok(a > 0 && b > a, 'fungsi kuis bertahap tidak ditemukan');
  // Sengaja tanpa shuffleArr global: di halaman, shuffleArr hanya ada di dalam renderQuiz.
  const q = vm.createContext({});
  const balik = x => x.slice().reverse();
  vm.runInContext(html.slice(a, b) + ';this.pilih = esaPilihSoalBerbobot; this.urut = esaUrutkanBertahap; this.esaTahapSoal = esaTahapSoal; this.esaBobotSoal = esaBobotSoal; this.skor = esaSkorBobot; this.UKURAN = ESA_UKURAN_KUIS;', q);
  assert.equal(q.UKURAN, 20, 'ukuran kuis per modul');
  vm.runInContext(baca('data/quiz-bank-s6.js').replaceAll('window.QUIZ_BANK_S6', 'this.BANK'), q);
  for (const [kode, bank] of Object.entries(q.BANK)) {
    const kuis = q.urut(q.pilih(bank, q.UKURAN, balik));
    assert.equal(kuis.length, Math.min(20, bank.length), kode + ' jumlah soal');
    assert.equal(new Set(kuis).size, kuis.length, kode + ' soal ganda');
    for (let i = 1; i < kuis.length; i++) {
      const t0 = q.esaTahapSoal(kuis[i - 1]), t1 = q.esaTahapSoal(kuis[i]);
      assert.ok(t0 <= t1, `${kode}: tahap mundur di soal ${i + 1}`);
      if (t0 === t1) assert.ok(q.esaBobotSoal(kuis[i - 1]) <= q.esaBobotSoal(kuis[i]), `${kode}: soal ${i + 1} lebih ringkas dari sebelumnya`);
    }
    // Tiap tahap yang ada di bank tetap terwakili, minimal 4 soal (seperlima kuis).
    for (let t = 0; t < 3; t++) {
      const ada = bank.filter(x => q.esaTahapSoal(x) === t).length;
      if (ada) assert.ok(kuis.filter(x => q.esaTahapSoal(x) === t).length >= Math.min(4, ada), `${kode}: tahap ${t + 1} kurang terwakili`);
    }
  }
});
