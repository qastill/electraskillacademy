// Modul versi GIZ di Auditor Energi bersifat OPSIONAL.
// Dijalankan: ESA_URL=http://127.0.0.1:8080 node tests/giz-opsional.test.mjs
//
// Permintaan yang memicu tes ini: "giz keluarkan dan opsional". 17 modul dari
// panduan MOIT/GIZ bukan unit sertifikat BNSP, tetapi dulu ikut diwajibkan
// untuk sertifikat pelatihan Auditor Energi (15 + 17 = 32 kuis).
//
// Yang dijaga:
//   1. syarat sertifikat = 15 unit kompetensi; modul GIZ tidak menahan dan
//      tidak menggantikan unit, dan tidak ditulis di sertifikatnya;
//   2. halaman Auditor menghitung 15 modul dan menaruh 17 modul GIZ di bagian
//      "Opsional" paling akhir, tetap bisa dibuka;
//   3. nomor dan tombol Berikutnya tidak mencampur unit dengan modul GIZ;
//   4. sertifikat tahap lama yang memuat 32 modul tetap memuat 32 modul.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const BASE = process.env.ESA_URL || process.env.BASE || 'http://127.0.0.1:8080';

const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
const p = await b.newPage({ viewport: { width: 1366, height: 768 } });
const galat = []; p.on('pageerror', e => galat.push(e.message));
await p.route(u => !u.href.startsWith(BASE), r => r.abort());
const buka = async (lulus) => {
  await p.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
  await p.waitForFunction(() => window.openJalur && window.CURRICULUM && window.esaStatusKelulusan);
  await p.evaluate((mode) => {
    const L4 = CURRICULUM.S6.filter(m => m.level === 'L4');
    const pilih = mode === 'unit' ? L4.filter(m => !m.giz) : mode === 'giz' ? L4.filter(m => m.giz) : mode === 'kurang' ? L4.filter(m => m.code !== L4.find(x => !x.giz).code) : [];
    localStorage.clear();
    localStorage.setItem('esa_data_v1', JSON.stringify({ profile: { name: 'Peserta Uji' }, modules: Object.fromEntries(pilih.map(m => [m.code, { passed: true, bestScore: 80, attempts: 1 }])), levels: {}, certificates: [] }));
  }, lulus);
  await p.reload({ waitUntil: 'domcontentloaded' });
  await p.waitForFunction(() => window.openJalur && window.CURRICULUM && window.esaStatusKelulusan);
};
const status = () => p.evaluate(() => { const s = esaStatusKelulusan('S6', 'L4'); return { n: s.modul.length, lulus: s.modulLulus, lengkap: s.lengkap, giz: s.modul.filter(m => m.giz).length }; });

try {
  // 1. Syarat sertifikat
  await buka('giz');
  assert.deepEqual(await status(), { n: 15, lulus: 0, lengkap: false, giz: 0 }, 'lulus semua GIZ saja tidak menghasilkan apa-apa');
  await buka('kurang');
  assert.deepEqual(await status(), { n: 15, lulus: 14, lengkap: false, giz: 0 }, 'modul GIZ tidak menggantikan satu unit yang kurang');
  await buka('unit');
  assert.deepEqual(await status(), { n: 15, lulus: 15, lengkap: true, giz: 0 }, '15 unit lulus tanpa GIZ sudah cukup');
  const terbit = await p.evaluate(() => esaPeriksaKelulusan('S6', { rayakan: false }).map(r => ({ k: r.kunci, n: r.modul.length, jp: r.jp, giz: r.modul.filter(m => /^4F\.(1[89]|2\d|3[0-4])$/.test(m.code)).length })));
  assert.equal(terbit.length, 1); assert.equal(terbit[0].k, 'S6_L4'); assert.equal(terbit[0].n, 15); assert.equal(terbit[0].giz, 0);
  assert.equal(terbit[0].jp, await p.evaluate(() => CURRICULUM.S6.filter(m => m.level === 'L4' && !m.giz).reduce((n, m) => n + m.jp, 0)), 'JP hanya dari unit');

  // 2. Halaman Auditor
  await buka('');
  const h = await p.evaluate(async () => {
    openJalur('S6');
    for (let i = 0; i < 50 && !document.querySelector('#level-list .jl-kartu-skema'); i++) await new Promise(r => setTimeout(r, 100));
    esaJalurKe('materi', { level: 'L4', bagian: 'teori' });
    await new Promise(r => setTimeout(r, 400));
    const panel = document.getElementById('esa-level-panel'), ops = panel.querySelector('details.esa-ops[data-ops="giz"]');
    const chip = [...panel.querySelectorAll('.esa-deck-chip')];
    return {
      hitung: panel.querySelector('.jl-episodes-aksi span').textContent.trim(),
      ops: ops && ops.querySelectorAll('.crs-card').length, tanda: ops && ops.querySelector('.esa-ops-tanda').textContent,
      inti: panel.querySelectorAll('.crs-card').length - (ops ? ops.querySelectorAll('.crs-card').length : 0),
      chipAkhir: chip.at(-1).textContent, chipOps: chip.at(-1).classList.contains('ops'),
      sub: LEVEL_OVERRIDES.S6_L4.subtitle
    };
  });
  assert.equal(h.hitung, '0/15 modul lulus'); assert.equal(h.inti, 15); assert.equal(h.ops, 17); assert.equal(h.tanda, 'Opsional');
  assert.equal(h.chipAkhir, 'GIZ'); assert.ok(h.chipOps, 'slide GIZ paling akhir dan bertanda opsional');
  assert.doesNotMatch(h.sub, /GIZ/, 'subjudul hanya menyebut unit kompetensi');

  // 3. Nomor dan tombol Berikutnya
  const nav = await p.evaluate(() => {
    const L4 = CURRICULUM.S6.filter(m => m.level === 'L4'), unit = L4.filter(m => !m.giz), giz = L4.filter(m => m.giz);
    const lihat = c => { openModul(c, 'S6', 'L4'); return { meta: document.querySelector('#modul-meta .modul-meta-item').textContent.trim(), next: !document.getElementById('modul-nav-next').disabled, prev: !document.getElementById('modul-nav-prev').disabled }; };
    return { akhir: lihat(unit.at(-1).code), awalGiz: lihat(giz[0].code) };
  });
  assert.deepEqual(nav.akhir, { meta: 'Unit 15 dari 15', next: false, prev: true });
  assert.deepEqual(nav.awalGiz, { meta: 'Opsional · Modul 1 dari 17', next: true, prev: false });

  // Layar hasil kuis modul GIZ menyebut terus terang bahwa modulnya opsional.
  const hasil = await p.evaluate(async () => {
    const kode = CURRICULUM.S6.find(m => m.giz).code;
    esaResetQuizStats(kode, 'L4', 'S6'); window.esaQuizTotal = 10;
    for (let i = 0; i < 10; i++) esaRecordQuizAnswer(i, 0, 0);
    for (let i = 0; i < 40 && !document.querySelector('#esa-completion-modal .esa-cert-path'); i++) await new Promise(r => setTimeout(r, 100));
    const e = document.querySelector('#esa-completion-modal .esa-cert-path');
    return e ? e.textContent.replace(/\s+/g, ' ') : '';
  });
  assert.match(hasil, /Modul opsional: versi GIZ.*tidak dihitung untuk sertifikat.*15 kuis unit/);

  // 4. Sertifikat tahap lama (32 modul) dan yang baru (15 modul)
  for (const [n, jumlah] of [[32, 32], [15, 15]]) {
    await p.evaluate((n) => {
      const d = { profile: { name: 'Peserta Uji' }, modules: {}, certificates: [], levels: { L4_S6: { levelId: 'L4', trackId: 'S6', completedDate: '2026-12-01T00:00:00Z', avgScore: 80, moduleCount: n, certIssued: true, certId: 'ESA-UJI' } } };
      localStorage.setItem('esa_data_v1', JSON.stringify(d));
    }, n);
    await p.reload({ waitUntil: 'domcontentloaded' });
    await p.waitForFunction(() => window.esaDownloadCertificate && window.CURRICULUM);
    const baris = await p.evaluate(async () => {
      // Isi sertifikat dipasang ke halaman dulu, baru digambar jadi PDF.
      window.alert = () => {};
      window.jspdf = { jsPDF: function () {} };
      window.html2canvas = async () => { throw new Error('PDF tidak perlu dibuat di tes ini'); };
      await esaDownloadCertificate('L4_S6');
      return document.querySelectorAll('#esa-cert-page-2 td.score-cell').length;
    });
    assert.equal(baris, jumlah, `sertifikat ${n} modul memuat ${n} baris`);
  }

  assert.deepEqual(galat, [], 'tanpa galat halaman');
  console.log('✓ giz-opsional: sertifikat Auditor cukup 15 unit, 17 modul GIZ opsional dan tetap bisa dibuka');
} finally { await b.close(); }
