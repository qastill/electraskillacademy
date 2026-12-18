#!/usr/bin/env node
// Membangun PDF Handbook Karbon Gedung (Electra Skill Academy).
//
//   node tools/build-handbook.cjs           → bangun ulang PDF saja
//   node tools/build-handbook.cjs --shots   → ambil ulang tangkapan layar
//                                             praktikum, lalu bangun PDF
//
// Butuh server statis yang melayani akar repo. Alamat bawaan
// http://127.0.0.1:8765, bisa diganti dengan BASE=http://localhost:8080.
//
// Tangkapan layar disimpan sebagai WebP (lebar 1200 px, kualitas 75) di
// handbook/img/. Konversi PNG → WebP memakai Python PIL. Bila praktikum MRV
// belum ada atau pemilihnya berubah, bagian MRV dilewati dengan peringatan
// dan gambar lama tetap dipakai.
//
// PDF: A4, latar ikut tercetak, nomor halaman di kaki. Sampul (halaman 1)
// dicetak tanpa kaki lalu digabung dengan badan memakai pypdf; bila pypdf
// tidak ada, PDF tunggal dengan kaki di semua halaman tetap dibuat.

const fs = require('fs');
const path = require('path');
const os = require('os');
const { spawnSync } = require('child_process');

let chromium;
try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require('/opt/node-tools/node_modules/playwright')); }

const ROOT = path.join(__dirname, '..');
const BASE = (process.env.BASE || 'http://127.0.0.1:8765').replace(/\/$/, '');
const IMG = path.join(ROOT, 'handbook', 'img');
const PDF = path.join(ROOT, 'handbook', 'handbook-karbon-gedung-electra.pdf');
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'hb-'));
const SHOTS = process.argv.includes('--shots');

function keWebp(png, nama) {
  const out = path.join(IMG, nama + '.webp');
  const py = `import sys\nfrom PIL import Image\nim=Image.open(sys.argv[1]).convert('RGB')\nw=1200\nif im.width>w:\n  im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)\nim.save(sys.argv[2],'WEBP',quality=75,method=6)\n`;
  const r = spawnSync('python3', ['-I', '-c', py, png, out], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error('konversi WebP gagal: ' + r.stderr);
  console.log('  gambar', path.relative(ROOT, out), Math.round(fs.statSync(out).size / 1024) + ' KB');
}

async function potret(pg, nama, sel) {
  await pg.addStyleTag({ content: '.toast,#toast{display:none!important}' });
  const png = path.join(TMP, nama + '.png');
  if (sel) {
    const el = await pg.$(sel);
    if (!el) throw new Error(`elemen ${sel} tidak ada untuk ${nama}`);
    await el.screenshot({ path: png });
  } else {
    await pg.screenshot({ path: png });
  }
  keWebp(png, nama);
}

async function langkah(pg, id) {
  await pg.click(`.st[data-step="${id}"]`);
  await pg.waitForTimeout(250);
  await pg.evaluate(() => window.scrollTo(0, 0));
}

async function shotsAudit(b) {
  const pg = await b.newPage({ viewport: { width: 1280, height: 860 }, deviceScaleFactor: 1 });
  await pg.goto(BASE + '/audit-gedung.html');
  await pg.evaluate(() => localStorage.clear());
  await pg.reload();
  await pg.click('[data-mode="kasus"]');
  await pg.waitForTimeout(200);
  await potret(pg, 'audit-kasus');
  await pg.click('[data-kasus="kantor"]');
  await pg.click('[data-isi="muat"]');
  for (const [step, nama] of [['gedung', 'audit-gedung'], ['pendingin', 'audit-pendingin'], ['cahaya', 'audit-cahaya'], ['ringkasan', 'audit-ringkasan']]) {
    await langkah(pg, step);
    await potret(pg, nama);
  }
  await langkah(pg, 'jawaban');
  const kunci = await pg.evaluate(() => { const A = window.AuditGedung; return A.soalKasus(A.KASUS.find(k => k.id === 'kantor')).map(q => ({ id: q.id, jenis: q.jenis, kunci: q.kunci })); });
  for (const q of kunci) {
    if (q.jenis === 'angka') await pg.fill(`input[data-jw="${q.id}"]`, q.kunci.toFixed(2).replace('.', ','));
    else if (q.jenis === 'pilih') await pg.check(`input[data-jw="${q.id}"][value="${q.kunci}"]`);
    else for (const v of q.kunci) await pg.check(`input[data-jwc="${q.id}"][value="${v}"]`);
  }
  await pg.click('[data-act="kirim"]');
  await pg.waitForTimeout(300);
  await pg.evaluate(() => window.scrollTo(0, 0));
  await potret(pg, 'audit-jawaban');
  await langkah(pg, 'hasil');
  await potret(pg, 'audit-hasil');
  await pg.close();
}

// Pemilih MRV mengikuti spesifikasi praktikum (mrv-gedung.html): mode
// [data-mode], kasus [data-kasus], langkah .st[data-step]. Kasus diambil
// menurut urutan tombol: 1 nasional, 2 portofolio pemda, 3 verifikasi.
async function shotsMrv(b) {
  const pg = await b.newPage({ viewport: { width: 1280, height: 860 }, deviceScaleFactor: 1 });
  const r = await pg.goto(BASE + '/mrv-gedung.html');
  if (!r || !r.ok()) throw new Error('mrv-gedung.html belum tersedia');
  await pg.evaluate(() => localStorage.clear());
  await pg.reload();
  const coba = async (nama, fn) => {
    try { await fn(); } catch (e) { console.warn(`  ! ${nama} dilewati: ${e.message.split('\n')[0]}`); }
  };
  await coba('mrv-nasional-jalur', async () => {
    const alat = await pg.$('[data-mode="alat"]'); if (alat) await alat.click();
    await langkah(pg, 'n-jalur');
    await potret(pg, 'mrv-nasional-jalur');
  });
  const bukaKasus = async (urut) => {
    await pg.click('[data-mode="kasus"]');
    await pg.waitForTimeout(200);
    // Bila sebuah kasus sedang terbuka, kembali ke daftar kasus dulu.
    if (!(await pg.$('[data-kasus]'))) {
      await langkah(pg, 'lembar');
      await pg.click('#panel [data-act="gantiKasus"]');
      await pg.waitForTimeout(200);
    }
    const tombol = await pg.$$('[data-kasus]');
    if (tombol.length < urut) throw new Error(`hanya ${tombol.length} tombol kasus`);
    await tombol[urut - 1].click();
    const muat = await pg.$('[data-isi="muat"]'); if (muat) await muat.click();
    await pg.waitForTimeout(200);
  };
  const isiKunci = async (urut) => {
    // Mesin MRV diharapkan menyediakan KASUS dan soalKasus(k) seperti
    // audit-gedung; kasus ke-urut sama dengan tombol kasus ke-urut.
    const kunci = await pg.evaluate((u) => {
      const M = window.MrvGedung; if (!M || !M.soalKasus || !M.KASUS) return null;
      const k = M.KASUS[u - 1];
      return k ? M.soalKasus(k).map(q => ({ id: q.id, jenis: q.jenis, kunci: q.kunci })) : null;
    }, urut);
    if (!kunci) return false;
    for (const q of kunci) {
      if (q.jenis === 'angka') await pg.fill(`input[data-jw="${q.id}"]`, Number(q.kunci).toFixed(2).replace('.', ','));
      else if (q.jenis === 'pilih') await pg.check(`input[data-jw="${q.id}"][value="${q.kunci}"]`);
      else for (const v of q.kunci) await pg.check(`input[data-jwc="${q.id}"][value="${v}"]`);
    }
    return true;
  };
  await coba('mrv-portofolio-hasil', async () => {
    await bukaKasus(2);
    await langkah(pg, 'jawaban');
    if (await isiKunci(2)) { await pg.click('[data-act="kirim"]'); await pg.waitForTimeout(300); }
    await langkah(pg, 'p-hasil');
    await potret(pg, 'mrv-portofolio-hasil');
  });
  await coba('mrv-verifikasi', async () => {
    await bukaKasus(3);
    await langkah(pg, 'jawaban');
    if (await isiKunci(3)) { await pg.click('[data-act="kirim"]'); await pg.waitForTimeout(300); }
    await pg.evaluate(() => window.scrollTo(0, 0));
    await potret(pg, 'mrv-jawaban');
    await langkah(pg, 'p-verifikasi');
    await potret(pg, 'mrv-verifikasi');
  });
  await pg.close();
}

async function buatPdf(b) {
  const pg = await b.newPage();
  await pg.emulateMedia({ media: 'print' });
  await pg.goto(BASE + '/handbook-karbon-gedung.html', { waitUntil: 'networkidle' });
  await pg.evaluate(async () => {
    await document.fonts.ready;
    document.querySelectorAll('img[loading="lazy"]').forEach(i => i.removeAttribute('loading'));
    await Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; })));
  });
  const kaki = `<div style="width:100%;font:8px Inter,Arial,sans-serif;color:#6b6e7e;padding:0 16mm;display:flex;justify-content:space-between">
    <span>Handbook Karbon Gedung · Electra Skill Academy</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`;
  const opsi = { format: 'A4', printBackground: true, preferCSSPageSize: true };
  const badan = path.join(TMP, 'badan.pdf');
  const sampul = path.join(TMP, 'sampul.pdf');
  await pg.pdf({ ...opsi, path: badan, displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: kaki });
  await pg.pdf({ ...opsi, path: sampul, pageRanges: '1' });
  await pg.close();
  const py = `import sys\nfrom pypdf import PdfReader, PdfWriter\nw=PdfWriter()\nw.add_page(PdfReader(sys.argv[1]).pages[0])\nr=PdfReader(sys.argv[2])\nfor p in r.pages[1:]: w.add_page(p)\nw.add_metadata({'/Title':'Handbook Karbon Gedung: Audit Energi dan MRV','/Author':'Electra Skill Academy','/Subject':'Panduan praktikum audit energi dan MRV karbon gedung','/Lang':'id'})\nw.compress_identical_objects(remove_identicals=True, remove_orphans=True)\nw.write(sys.argv[3])\nprint(len(w.pages))\n`;
  const r = spawnSync('python3', ['-I', '-c', py, sampul, badan, PDF], { encoding: 'utf8' });
  if (r.status !== 0) {
    console.warn('  ! pypdf tidak tersedia, PDF tunggal dipakai:', (r.stderr || '').split('\n').slice(-2).join(' '));
    fs.copyFileSync(badan, PDF);
  }
  const kb = Math.round(fs.statSync(PDF).size / 1024);
  console.log(`  PDF ${path.relative(ROOT, PDF)} ${kb} KB${r.status === 0 ? ', ' + r.stdout.trim() + ' halaman' : ''}`);
}

(async () => {
  const b = await chromium.launch();
  try {
    if (SHOTS) {
      console.log('Tangkapan layar audit-gedung');
      await shotsAudit(b);
      console.log('Tangkapan layar mrv-gedung');
      try { await shotsMrv(b); } catch (e) { console.warn('  ! MRV dilewati:', e.message.split('\n')[0]); }
    }
    console.log('PDF');
    await buatPdf(b);
  } finally {
    await b.close();
    fs.rmSync(TMP, { recursive: true, force: true });
  }
})().catch(e => { console.error(e); process.exit(1); });
