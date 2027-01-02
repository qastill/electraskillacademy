// Penjaga video teori (gaya "teori"): penulis rumus, aturan pemeriksa, dan adegannya di peramban.
//   node tests/video-teori.test.mjs                                # data
//   ESA_URL=http://127.0.0.1:8080 node tests/video-teori.test.mjs  # + browser
import { sebagaiMember } from './bantu-akses.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { rumusHtml, lambangRumus } from '../video-rumus.js';
import { cekVideo } from '../tools/video/cek.mjs';
process.env.TANPA_DURASI = '1';
const dir = new URL('../data/video/', import.meta.url), semua = fs.readdirSync(dir).map((f) => JSON.parse(fs.readFileSync(new URL(f, dir), 'utf8'))), teori = semua.filter((D) => D.gaya === 'teori');
assert.deepEqual(lambangRumus('e = N × {ΔΦ|Δt}'), ['e', 'N', 'ΔΦ', 'Δt']); assert.deepEqual(lambangRumus('I_{sc} = {S|√{3} × V}'), ['I_sc', 'S', 'V']);
assert.deepEqual(lambangRumus("'CO_{2} + H_{2}O → H_{2}CO_{3}'"), []); assert.deepEqual(lambangRumus('Σ {B_{t}|r}'), ['B_t', 'r']);
assert.match(rumusHtml('{p × n|120}'), /^<span class="rm-p"><span>.*<\/span><span><span class="rm-n">120<\/span><\/span><\/span>$/); assert.ok(!/<b>/.test(rumusHtml('<b>')), 'teks rumus harus aman');
for (const x of ['{a b}', '√{3', 'x_{s', 'a } b', "'H_{2}O", '']) assert.throws(() => rumusHtml(x), undefined, x);
assert.ok(teori.length, 'belum ada video teori');
const ubah = (f) => { const D = structuredClone(teori.find((d) => d.kode === '3G.07')); f(D); return cekVideo('3G.07', D).join('\n'); }, cari = (D, t) => D.bab.flatMap((b) => b.adegan).find((a) => a.t === t);
assert.equal(ubah(() => {}), ''); assert.match(ubah((D) => cari(D, 'rumus').lambang.pop()), /belum dijelaskan/); assert.match(ubah((D) => { cari(D, 'rumus').kata[0] = 'Ini cuma rumus biasa.'; }), /cuma/); assert.match(ubah((D) => { delete D.acuan; }), /acuan/); assert.match(ubah((D) => { D.bab[0].adegan.shift(); }), /dibuka dengan adegan tujuan/); assert.match(ubah((D) => { delete D.gaya; }), /hanya untuk video/); assert.match(ubah((D) => { cari(D, 'turunan').baris[0][0] = '{p 2}'; }), /pecahan/);
console.log(`PASS data: ${teori.length} video teori`);
const URL_ = process.env.ESA_URL; if (!URL_) { console.log('LEWATI browser: setel ESA_URL'); process.exit(0); }
let chromium; try { ({ chromium } = await import('/opt/node22/lib/node_modules/playwright/index.mjs')); } catch { ({ chromium } = await import('playwright')); }
// Satu video untuk tiap jenis adegan teori sudah cukup; isinya dijaga pemeriksa naskah.
const pilih = [], perlu = new Set(['tujuan', 'definisi', 'rumus', 'turunan', 'gelombang', 'vektor']); for (const D of teori) { const j = D.bab.flatMap((b) => b.adegan.map((a) => a.t)).filter((t) => perlu.has(t)); if (j.length) { pilih.push(D.kode); j.forEach((t) => perlu.delete(t)); } }
assert.equal(perlu.size, 0, `belum ada contoh adegan ${[...perlu]}`);
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined }), masalah = [];
for (const k of pilih) { const p = await sebagaiMember(await b.newPage({ viewport: { width: 1280, height: 770 } })); p.on('pageerror', (e) => masalah.push(`${k}: ${e.message}`)); p.on('console', (m) => /adegan gagal/.test(m.text()) && masalah.push(`${k}: ${m.text()}`)); await p.goto(`${URL_}/video.html?kode=${k}&datar=1`); await p.waitForFunction(() => window.siap, null, { timeout: 30000 });
  masalah.push(...(await p.evaluate(async () => { const m = [], J = ['tujuan', 'definisi', 'rumus', 'turunan', 'gelombang', 'vektor'];
    for (const q of V.A) { if (!J.includes(q.d.t)) continue; const t = q.z - .2; await tungguAdegan(t); gambar(t); const P = q.e.getBoundingClientRect(); for (const e of q.e.querySelectorAll('.b, .b span, .b strong, .b em')) { const r = e.getBoundingClientRect(); if (r.width && (r.left < P.left - 2 || r.right > P.right + 2 || r.bottom > P.bottom + 2)) m.push(`${q.d.t}: "${e.textContent.slice(0, 40)}" keluar layar`); }
      for (const e of q.e.querySelectorAll('.rm-k, .df-k, .tr, .vk-k, .tj, .vk-h')) { if (e.scrollHeight > e.clientHeight + 4 || e.scrollWidth > e.clientWidth + 4) m.push(`${q.d.t}: isi "${e.textContent.slice(0, 40)}" melebihi kotak`); if (getComputedStyle(e).opacity === '0') m.push(`${q.d.t}: "${e.textContent.slice(0, 40)}" tidak pernah muncul`); } }
    return m; })).map((x) => `${k} ${x}`)); await p.close(); }
await b.close(); console.log(masalah.join('\n')); assert.equal(masalah.length, 0, 'adegan teori bermasalah'); console.log(`✓ video-teori: ${pilih.join(', ')} tampil utuh`);
