// Penjaga materi pendalaman 52 modul S6 (Energy Audit Academy).
// Dijalankan: node --test tests/materi-pendalaman.test.mjs
//
// Permintaan yang memicu tes ini: "untuk materi buat lebih detail dan bisa
// dimengerti bahasanya". Tiap sub-bab harus punya kotak Intinya, penjelasan
// bertahap 4–6 langkah berkalimat pendek, contoh hitung (atau ditandai non-teknis),
// tips lapangan Indonesia, dan 2–3 pertanyaan cek pemahaman berjawaban.
// Tes gagal bila sumber (bank/*.json, giz/*.json) melanggar aturan
// tools/cek-pendalaman.mjs, atau bila hasil build/renderer kehilangan bagian itu.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import test from 'node:test';
import { cekBerkas, semuaBerkas } from '../tools/cek-pendalaman.mjs';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const ctx = vm.createContext({});
ctx.window = ctx; ctx.globalThis = ctx;
ctx.document = { getElementById: () => null, querySelector: () => null, querySelectorAll: () => [] };
for (const f of ['data/app-data.js', 'data/materi-s6.js']) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
const S6 = ctx.window.CURRICULUM.S6;

test('semua 52 sumber materi lolos pemeriksa pendalaman', () => {
  const daftar = semuaBerkas();
  assert.equal(daftar.length, 52);
  const masalah = daftar.flatMap(cekBerkas);
  assert.deepEqual(masalah, [], masalah.slice(0, 15).join('\n'));
});

test('52 modul S6 membawa materi pendalaman bentuk baru', () => {
  assert.equal(S6.length, 52);
  let bab = 0, contoh = 0;
  for (const m of S6) {
    const L = ctx.window.MATERI_S6[m.code];
    assert.ok(L && Array.isArray(L.pendalaman) && L.pendalaman.length >= 2, `${m.code}: pendalaman`);
    for (const b of L.pendalaman) {
      bab++; if (b.contoh) contoh++;
      assert.ok(b.intinya, `${m.code} "${b.h}": intinya`);
      assert.ok(b.p.length >= 4 && b.p.every(x => x && x.k && x.t), `${m.code} "${b.h}": 4–6 langkah {k,t}`);
      assert.ok(b.tips && b.tips.length >= 1, `${m.code} "${b.h}": tips lapangan`);
      assert.ok(b.cek && b.cek.length >= 2, `${m.code} "${b.h}": cek pemahaman`);
    }
    const html = ctx.window.esaMateriS6Html(m.code);
    for (const s of ['esa-pd-intinya', 'esa-pd-langkah', 'esa-pd-tips', 'Tips lapangan Indonesia', 'esa-pd-cek', 'Cek pemahaman']) assert.ok(html.includes(s), `${m.code}: renderer tanpa ${s}`);
    assert.ok(!/undefined|NaN|\[object Object\]/.test(html), `${m.code}: renderer menghasilkan undefined/NaN/[object Object]`);
  }
  assert.ok(bab >= 350, `jumlah bab ${bab}`);
  assert.ok(contoh / bab >= 0.6, `bab dengan contoh hitung hanya ${contoh}/${bab}`);
});

test('simulator ujikom memakai materi pendalaman bentuk baru', () => {
  const c = vm.createContext({}); c.window = c;
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'sertifikasi-energi/bank-soal.js'), 'utf8'), c);
  const unit = Object.values(c.window.BANK_S6).flatMap(s => Object.values(s));
  assert.equal(unit.length, 35);
  assert.ok(unit.every(u => u.pendalaman.every(b => b.intinya && b.tips && b.cek && typeof b.p[0] === 'object')));
  const js = fs.readFileSync(path.join(ROOT, 'sertifikasi-energi/ujikom.js'), 'utf8');
  for (const s of ['pd-intinya', 'pd-tips', 'pd-cek', 'Tips lapangan Indonesia']) assert.ok(js.includes(s), 'ujikom.js tanpa ' + s);
});
