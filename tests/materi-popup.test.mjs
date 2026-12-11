// Penjaga tampilan ringkas Energy Audit Academy (S6).
// Dijalankan: node --test tests/materi-popup.test.mjs
//
// Permintaan yang memicu tes ini: semua episode S6 bersampul seragam, judul tanpa
// kode unit SKKNI, kartu dan halaman modul tanpa baris kategori/tingkat, dan
// materi dibuka per poin lewat pop-up (bukan dinding teks panjang). Bagian
// "pendalaman" lama, kotak simulasi ujian, dan video rujukan di bawah materi
// sudah dibuang; isinya kini jadi kartu sub-bab yang membuka pop-up.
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
  assert.ok(S6.length >= 52, 'jumlah modul S6 ' + S6.length);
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

for (const k of Object.keys(M)) {
  test(`${k}: materi berupa kartu yang membuka pop-up`, () => {
    const h = ctx.esaMateriS6Html(k);
    assert.match(h, /<dialog class="esa-pop"/, 'tidak ada dialog pop-up');
    const kartu = (h.match(/class="esa-tile[ "]/g) || []).length;
    const panel = (h.match(/<article class="esa-panel"/g) || []).length;
    assert.ok(kartu >= 8, 'kartu terlalu sedikit: ' + kartu);
    assert.equal(kartu, panel, 'setiap kartu harus punya panel pop-up');
    // Tiap kartu menunjuk panel yang ada.
    for (const [, id] of h.matchAll(/onclick="esaPop\('([\w-]+)'\)"/g)) {
      assert.ok(h.includes(`<article class="esa-panel" id="${id}"`), 'panel tidak ada: ' + id);
    }
    // Sub-bab pendalaman ikut jadi kartu pop-up, bukan blok panjang di bawah.
    const bab = Array.isArray(M[k].pendalaman) ? M[k].pendalaman.length : 0;
    assert.equal((h.match(/class="esa-tile esa-tile-bab"/g) || []).length, bab, 'jumlah kartu sub-bab');
    // Yang sudah dibuang tidak boleh kembali.
    for (const kata of ['esa-pendalaman', 'esa-materi-ujian', 'Simulasi ujian', 'esa-vids', 'esa-materi-nav']) {
      assert.ok(!h.includes(kata), 'masih ada ' + kata);
    }
    if (M[k].unitKode) assert.ok(!h.includes(M[k].unitKode), 'kode unit masih tampil');
    // Ilustrasi: kartu dan kepala pop-up memakai ikon SVG.
    assert.ok((h.match(/<svg class="esa-ik/g) || []).length >= kartu * 2, 'ikon ilustrasi kurang');
  });
}

test('kartu dan halaman modul S6 tampil ringkas', () => {
  assert.match(html, /var ringkas = it\.trackId === 'S6';/);
  assert.match(html, /\(ringkas \? '' : '<div class="crs-card-cat">'/, 'baris kategori kartu S6 harus hilang');
  assert.match(html, /getElementById\('modul-meta'\)\.innerHTML = _ringkas \? ''/, 'meta 📚/🎓 S6 harus hilang');
  assert.match(html, /class="esa-vid-sampul"/, 'video S6 harus ditutup sampul');
  assert.match(html, /function esaBukaMateri\(bagian\)[\s\S]{0,200}esaPop\(bagian\)/, 'tombol materi membuka pop-up');
});
