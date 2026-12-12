// Penjaga materi pendalaman 49 modul S6 (Energy Audit Academy). Sumbernya 50
// berkas: satu sumber unit ujikom (6F01) tetap ada tetapi tidak lagi menjadi modul.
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

test('semua 50 sumber materi lolos pemeriksa pendalaman', () => {
  const daftar = semuaBerkas();
  assert.equal(daftar.length, 50);
  const masalah = daftar.flatMap(cekBerkas);
  assert.deepEqual(masalah, [], masalah.slice(0, 15).join('\n'));
});

test('49 modul S6 membawa materi pendalaman bentuk baru', () => {
  // 9 Manajer Energi + 15 Auditor Energi (SKKNI 53/2018) + 8 PVKE + 17 versi GIZ.
  assert.equal(S6.length, 49);
  assert.ok(!S6.some(m => /^6F\./.test(m.code)), 'modul Simulasi Ujikom (6F) muncul lagi');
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
  // Batas bawah naik-turun mengikuti jumlah unit resmi: unit Auditor lama 016–017
  // dilebur ke unit 015 SKKNI 53/2018, jadi lantainya 340 (rata-rata ≥ 7 bab/modul).
  assert.ok(bab >= 340, `jumlah bab ${bab}`);
  assert.ok(contoh / bab >= 0.6, `bab dengan contoh hitung hanya ${contoh}/${bab}`);
});

// Halaman simulator /sertifikasi-energi/ (ujikom.js) dihapus atas permintaan
// pemilik; bank-soal.js tetap menjadi sumber tools/build-materi-s6.mjs, jadi
// bentuk pendalamannya tetap dijaga di sini.
test('bank soal sumber memakai materi pendalaman bentuk baru', () => {
  const c = vm.createContext({}); c.window = c;
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'sertifikasi-energi/bank-soal.js'), 'utf8'), c);
  const unit = Object.values(c.window.BANK_S6).flatMap(s => Object.values(s));
  // 9 + 15 + 8 unit SKKNI ditambah satu sumber unit ujikom (6F01).
  assert.equal(unit.length, 33);
  assert.ok(unit.every(u => u.pendalaman.every(b => b.intinya && b.tips && b.cek && typeof b.p[0] === 'object')));
});

test('simulator ujikom lama sudah dihapus dan dialihkan ke halaman Energy Auditor', () => {
  assert.ok(!fs.existsSync(path.join(ROOT, 'sertifikasi-energi/index.html')), 'halaman simulator masih ada');
  assert.ok(!fs.existsSync(path.join(ROOT, 'sertifikasi-energi/ujikom.js')), 'ujikom.js masih ada');
  const v = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
  // '/sertifikasi-energi/' perlu aturan sendiri: ':path*' tidak menangkap garis miring akhir di Vercel.
  for (const src of ['/sertifikasi-energi', '/sertifikasi-energi/', '/sertifikasi-energi/:path*']) {
    assert.ok(v.redirects.some(r => r.source === src && r.destination === '/jalur/energy-auditor/'), 'tanpa pengalihan ' + src);
  }
  const ms6 = fs.readFileSync(path.join(ROOT, 'data/materi-s6.js'), 'utf8');
  assert.ok(!ms6.includes('/sertifikasi-energi/'), 'materi S6 masih menautkan simulator lama');
});
