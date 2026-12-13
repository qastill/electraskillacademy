// Pustaka acuan jalur S6 (standar, SKKNI, regulasi) dan tautannya dari materi.
//
// Memeriksa:
//   1. tools/cek-acuan.mjs lolos (skema tiap berkas sertifikasi-energi/acuan/*.json);
//   2. data/acuan-s6.js memuat setiap dokumen di window.ACUAN_S6_INDEX, dan setiap
//      nomor di indeks benar-benar ada di isi dokumennya;
//   3. tiap modul S6 menautkan SKKNI skemanya sendiri lebih dulu;
//   4. setiap "ISO 50001 klausul X" dan "klausul X" di modul Manajer Energi
//      menunjuk nomor yang ada di isi ISO 50001 (tidak ada klausul yang terlewat);
//   5. setiap standar yang sering disebut di materi (≥ 3 kali) punya entri acuan.
//
//   node tests/acuan-s6.test.mjs
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const baca = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

execFileSync(process.execPath, [path.join(ROOT, 'tools/cek-acuan.mjs')], { stdio: 'pipe' });
console.log('PASS skema  : tools/cek-acuan.mjs lolos');

const ctx = vm.createContext({}); ctx.window = ctx;
for (const f of ['data/materi-s6.js', 'data/acuan-s6.js']) vm.runInContext(baca(f), ctx, { filename: f });
const M = ctx.MATERI_S6, I = ctx.ACUAN_S6_INDEX, A = ctx.ACUAN_S6;
assert.ok(Array.isArray(I) && I.length >= 3, 'ACUAN_S6_INDEX kosong');
for (const d of I) {
  const D = A[d.id];
  assert.ok(D, `isi acuan ${d.id} tidak ada di data/acuan-s6.js`);
  const ada = new Set();
  for (const s of D.struktur || []) { ada.add(String(s.no)); for (const x of s.isi || []) ada.add(String(x.no)); }
  for (const n of d.no) assert.ok(ada.has(n), `${d.id}: nomor ${n} di indeks tidak ada di isi`);
  // id elemen di dialog dibentuk dari nomor; nomor ganda membuat lompatan salah
  // sasaran. Satu pengecualian: klausul tanpa sub-klausul boleh punya satu butir
  // bernomor sama dengan bagiannya (perender mengarahkan lompatan ke bagiannya).
  const kunci = n => String(n).replace(/[^A-Za-z0-9]+/g, '-');
  const nomor = [];
  for (const s of D.struktur || []) {
    nomor.push(kunci(s.no));
    const sama = (s.isi || []).filter(x => kunci(x.no) === kunci(s.no));
    assert.ok(sama.length <= 1, `${d.id}: bagian ${s.no} punya ${sama.length} butir bernomor sama`);
    for (const x of s.isi || []) if (kunci(x.no) !== kunci(s.no)) nomor.push(kunci(x.no));
  }
  const ganda = nomor.filter((x, i) => nomor.indexOf(x) !== i);
  assert.equal(ganda.length, 0, `${d.id}: nomor bagian ganda ${ganda.slice(0, 5).join(', ')}`);
}
console.log(`PASS isi    : ${I.length} dokumen, ${I.reduce((n, d) => n + d.no.length, 0)} bagian bernomor, tanpa nomor ganda`);

const SK = { manajer: 'skkni-33-2023', auditor: 'skkni-53-2018', pv: 'skkni-223-2020' };
for (const [k, L] of Object.entries(M)) {
  assert.ok(Array.isArray(L.acuan), `${k}: tidak punya daftar acuan`);
  for (const id of L.acuan) assert.ok(A[id], `${k}: acuan ${id} tidak ada isinya`);
  // Modul versi GIZ (skema "giz") bukan unit SKKNI, jadi tidak punya SKKNI sendiri.
  if (SK[L.skema]) assert.equal(L.acuan[0], SK[L.skema], `${k}: acuan pertama harus SKKNI skemanya`);
}
console.log(`PASS modul  : ${Object.keys(M).length} modul punya daftar acuan; unit SKKNI menautkan SKKNI skemanya lebih dulu`);

const teks = L => JSON.stringify([L.ajar, L.pendalaman, L.konsep, L.kunci, L.praktik, L.salah, L.map, L.visual, L.dit]);
const iso = I.find(d => d.id === 'iso-50001');
if (iso) {
  const no = new Set(iso.no), hilang = new Map();
  const cocok = n => { for (let x = n.replace(/[a-z]$/, ''); x; x = x.includes('.') ? x.slice(0, x.lastIndexOf('.')) : '') if (no.has(x)) return x === n.replace(/[a-z]$/, ''); return false; };
  for (const [k, L] of Object.entries(M)) {
    if (L.skema !== 'manajer') continue;
    for (const m of teks(L).matchAll(/(ISO\s+50001(?::2018)?\s+)?[Kk]lausul\s+((?:\d+(?:\.\d+)*)(?:\s*(?:,|dan|atau|–|-)\s*\d+(?:\.\d+)*)*)/g)) {
      for (const n of m[2].match(/\d+(?:\.\d+)*/g)) if (+n.split('.')[0] >= 4 && +n.split('.')[0] <= 10 && !cocok(n)) hilang.set(n, (hilang.get(n) || 0) + 1);
    }
  }
  assert.equal(hilang.size, 0, 'klausul ISO 50001 yang disebut materi tapi belum dijabarkan: ' + Array.from(hilang.keys()).join(', '));
  console.log(`PASS klausul: semua klausul ISO 50001 yang disebut modul Manajer Energi punya penjabaran (${iso.no.length} bagian)`);
}

// Standar yang sering disebut harus punya entri (alias dicocokkan apa adanya).
const semua = Object.values(M).map(teks).join('\n');
const alias = new Set(I.flatMap(d => d.alias.map(a => a.toLowerCase())));
const sebut = {};
for (const m of semua.matchAll(/\b(ISO(?:\/IEC)?\s+\d{4,5}(?:-\d+)?|SNI\s+\d{4}|IEEE\s+\d{3,4}|IEC\s+\d{5}(?:-\d+)*)/g)) {
  const k = m[1].replace(/\s+/g, ' ');
  sebut[k] = (sebut[k] || 0) + 1;
}
const tanpa = Object.entries(sebut).filter(([k, n]) => n >= 3 && !alias.has(k.toLowerCase()) && !Array.from(alias).some(a => a.startsWith(k.toLowerCase())));
assert.equal(tanpa.length, 0, 'standar sering disebut tanpa entri acuan: ' + tanpa.map(([k, n]) => `${k} (${n}×)`).join(', '));
console.log(`PASS cakupan: ${Object.keys(sebut).length} sebutan standar berbeda, yang ≥ 3 kali semuanya punya entri`);
