// Penjaga isi visual materi S6 (Energy Audit Academy).
// Dijalankan: node --test tests/materi-visual.test.mjs
//
// Keluhan yang memicu tes ini: materi audit energi terasa seperti dinding teks.
// Tiap unit sekarang punya ringkasan angka, diagram masukan–keluaran, flow chart
// dengan titik keputusan, grafik, daftar istilah, dan penjelasan tiap cabang mind
// map. Tes ini gagal bila ada unit yang kehilangan salah satunya, atau bila
// strukturnya tidak bisa digambar oleh tools/materi-s6-renderer.js.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import test from 'node:test';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const ctx = vm.createContext({});
ctx.window = ctx;
ctx.globalThis = ctx;
ctx.document = { getElementById: () => null, querySelector: () => null, querySelectorAll: () => [] };
vm.runInContext(fs.readFileSync(path.join(ROOT, 'data/materi-s6.js'), 'utf8'), ctx, { filename: 'data/materi-s6.js' });
const M = ctx.window.MATERI_S6 || {};
const kode = Object.keys(M);
const JENIS = new Set(['mulai', 'proses', 'putus', 'dok', 'selesai']);
const teks = (v, min = 3) => typeof v === 'string' && v.trim().length >= min;

// 32 unit SKKNI sesuai sertifikat BNSP (9 Manajer Energi, 15 Auditor Energi,
// 8 PVKE), ditambah modul versi GIZ (satu per berkas sertifikasi-energi/giz/NN.json).
const GIZ_N = fs.readdirSync(path.join(ROOT, 'sertifikasi-energi/giz')).filter(f => /^\d\d\.json$/.test(f)).length;

test(`ke-${32 + GIZ_N} modul S6 punya data visual`, () => {
  assert.equal(kode.length, 32 + GIZ_N);
  const kosong = kode.filter(k => !M[k].visual);
  assert.deepEqual(kosong, [], 'unit tanpa visual: ' + kosong.join(', '));
});

for (const k of kode) {
  const V = M[k].visual;
  if (!V) continue;
  test(`${k}: struktur visual lengkap`, () => {
    assert.ok(teks(V.analogi, 40), 'analogi terlalu pendek');
    assert.ok(Array.isArray(V.angka) && V.angka.length >= 3 && V.angka.length <= 4, 'angka harus 3–4 butir');
    for (const a of V.angka) assert.ok(a.length === 3 && a.every(x => teks(x, 1)), 'angka = [nilai, satuan, label]: ' + JSON.stringify(a));
    for (const sisi of ['masuk', 'keluar']) {
      assert.ok(Array.isArray(V[sisi]) && V[sisi].length === 3 && V[sisi].every(x => teks(x)), sisi + ' harus 3 butir');
    }
    const A = V.alur;
    assert.ok(Array.isArray(A) && A.length >= 6 && A.length <= 9, 'alur harus 6–9 simpul, ada ' + (A && A.length));
    assert.equal(A[0][0], 'mulai');
    assert.equal(A[A.length - 1][0], 'selesai');
    for (const n of A) {
      assert.ok(JENIS.has(n[0]), 'jenis simpul tidak dikenal: ' + n[0]);
      assert.ok(teks(n[1]), 'simpul tanpa teks');
    }
    const putus = A.filter(n => n[0] === 'putus');
    assert.ok(putus.length >= 1, 'flow chart tanpa titik keputusan');
    for (const p of putus) {
      assert.ok(/\?$/.test(p[1]), 'keputusan harus berupa pertanyaan: ' + p[1]);
      assert.ok(teks(p[2], 10), 'keputusan tanpa cabang "Tidak": ' + p[1]);
    }
    assert.equal(A.filter(n => n[0] === 'mulai').length, 1);
    assert.equal(A.filter(n => n[0] === 'selesai').length, 1);
    const G = V.grafik;
    assert.ok(G && teks(G.judul) && teks(G.satuan, 1) && teks(G.catatan, 10), 'grafik perlu judul, satuan, catatan');
    assert.ok(G.data.length >= 3 && G.data.length <= 6, 'grafik harus 3–6 batang');
    for (const d of G.data) assert.ok(teks(d[0], 1) && Number.isFinite(d[1]) && d[1] > 0, 'batang tidak sah: ' + JSON.stringify(d));
    assert.ok(Array.isArray(V.istilah) && V.istilah.length >= 4 && V.istilah.length <= 5, 'istilah harus 4–5 butir');
    for (const i of V.istilah) assert.ok(i.length === 2 && teks(i[0], 1) && teks(i[1], 10), 'istilah = [istilah, definisi]');
    const cabang = M[k].map.b.length;
    assert.equal(V.detail.length, cabang, `detail (${V.detail.length}) harus sejajar cabang mind map (${cabang})`);
    assert.ok(V.detail.every(x => teks(x, 15)));
  });
}

test('renderer menggambar semua bagian visual', () => {
  assert.equal(typeof ctx.window.esaMateriS6Html, 'function');
  for (const k of kode) {
    const html = ctx.window.esaMateriS6Html(k);
    for (const tanda of ['esa-a-tujuan', 'esa-m-ipo', 'esa-m-alur', 'esa-m-grafik', 'esa-aj-singkatan', 'esa-angka', 'esa-mindtree punya-detail', 'fl-putus']) {
      assert.ok(html.includes(tanda), `${k}: bagian ${tanda} tidak tergambar`);
    }
    assert.ok(!/undefined|NaN|\[object Object\]/.test(html), `${k}: keluaran mengandung nilai rusak`);
  }
});
