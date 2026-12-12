// Penjaga tautan "Pelajari lagi" di petunjuk soal kuis.
// Dijalankan: node --test tests/kuis-tautan-materi.test.mjs
//
// Permintaan yang memicu tes ini: petunjuk soal punya tautan yang langsung
// membuka materi terkait, untuk semua soal. Soal S6 menunjuk bab rute belajar
// yang membahasnya (q.bab, diisi tools/build-materi-s6.mjs lewat
// tools/bab-materi.mjs); modul lain menautkan materi atau video modulnya.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import test from 'node:test';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const baca = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

const ctx = vm.createContext({});
ctx.window = ctx;
ctx.document = { getElementById: () => null, querySelector: () => null, querySelectorAll: () => [] };
for (const f of ['data/app-data.js', 'data/materi-s6.js', 'data/quiz-bank-s6.js', 'data/quiz-bank.js']) vm.runInContext(baca(f), ctx, { filename: f });
const S6 = [...ctx.CURRICULUM.S6];
const M = ctx.MATERI_S6, BANK_S6 = ctx.QUIZ_BANK_S6, BANK = ctx.QUIZ_BANK;
const html = baca('index.html');

const babSah = (code, bab) => {
  const A = M[code] && M[code].ajar;
  if (!A || typeof bab !== 'string') return false;
  if (bab === 'teori' || bab === 'langkah') return true;
  const m = /^inti-(\d+)$/.exec(bab);
  return !!m && +m[1] >= 1 && +m[1] <= A.inti.length;
};

test('setiap soal S6 menunjuk bab rute belajar yang ada', () => {
  let n = 0;
  const salah = [];
  for (const { code } of S6) {
    const soal = [].concat(BANK_S6[code] || [], BANK[code] || []);
    assert.ok(soal.length > 0, code + ' tanpa soal');
    for (const q of soal) { n++; if (!babSah(code, q.bab)) salah.push(code + ': ' + String(q.q).slice(0, 60) + ' → ' + q.bab); }
  }
  assert.deepEqual(salah, [], salah.length + ' soal tanpa bab sah');
  assert.ok(n >= 2000, 'jumlah soal S6 ' + n);
});

test('soal tersebar ke banyak bab, tidak menumpuk di satu bab', () => {
  for (const { code } of S6) {
    const soal = BANK_S6[code] || [];
    const per = {};
    for (const q of soal) per[q.bab] = (per[q.bab] || 0) + 1;
    const terbesar = Math.max(...Object.values(per));
    assert.ok(Object.keys(per).length >= 3, `${code}: hanya ${Object.keys(per).length} bab dipakai`);
    assert.ok(terbesar / soal.length <= 0.5, `${code}: ${terbesar} dari ${soal.length} soal ke satu bab`);
  }
});

test('pencocokan menunjuk bab yang judulnya sejalan dengan soal', async () => {
  const { pencocok } = await import(path.join(ROOT, 'tools/bab-materi.mjs'));
  // Soal buatan dengan kata kunci yang jelas milik satu bab tertentu.
  const L = M['4F.28'];
  const cocok = pencocok(L);
  const judul = id => L.ajar.inti[+id.split('-')[1] - 1].judul;
  const r = cocok({ q: 'Impeler pompa dipangkas (trimming) dari 250 mm menjadi 230 mm. Berapa daya barunya?', opts: ['58 kW'], a: 0, explain: 'Daya sebanding pangkat tiga diameter impeler.' });
  assert.match(judul(r.id), /[Tt]rimming/);
});

test('kotak petunjuk memuat tautan materi dan jalan kembali ke soal', () => {
  assert.match(html, /class="quiz-hint-materi" data-bab=/, 'wadah tautan di kotak petunjuk');
  assert.match(html, /function esaIsiTautanMateri\(idx\)/);
  assert.match(html, /function esaBukaMateriSoal\(idx, ke\)/);
  assert.match(html, /function esaKembaliKeSoal\(\)/);
  assert.match(html, /Kembali ke soal/);
  // Soal pendalaman dari modul lain tidak ditautkan ke materi modul ini.
  assert.match(html, /const adaMateri = !q\.__pendalaman/);
  // Pop-up materi S6 memanggil kait sesudah ditutup supaya peserta kembali ke soal.
  assert.match(baca('tools/materi-s6-renderer.js'), /window\.esaSesudahPop/);
  assert.match(baca('data/materi-s6.js'), /window\.esaSesudahPop/);
  assert.match(baca('styles.css'), /\.quiz-hint-link\b/);
});
