#!/usr/bin/env node
// Membangun PDF Handbook Manajer Energi (Electra Skill Academy).
//
//   node tools/build-handbook-me.cjs           → bangun ulang PDF saja
//   node tools/build-handbook-me.cjs --shots   → ambil ulang tangkapan layar
//                                                praktikum, lalu bangun PDF
//
// Butuh server statis yang melayani akar repo. Alamat bawaan
// http://127.0.0.1:8765, bisa diganti dengan BASE=http://localhost:8080.
//
// Tangkapan layar diambil dari manajer-energi.html (mode kasus) dan disimpan
// sebagai WebP (lebar 1200 px, kualitas 75) di handbook/img/me-*.webp.
// Konversi PNG → WebP memakai Python PIL. Hasil hitung di praktikum terkunci
// sampai jawaban dikirim, jadi untuk setiap kasus kunci jawaban diisi dan
// dikirim dulu sebelum layar hasil dipotret. Bila praktikum belum ada atau
// sebuah pemilih berubah, gambar itu dilewati dengan peringatan "dilewati"
// dan gambar lama tetap dipakai; skrip tidak gagal karenanya.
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
const PDF = path.join(ROOT, 'handbook', 'handbook-manajer-energi-electra.pdf');
const HAL = '/handbook-manajer-energi.html';
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'hbme-'));
const SHOTS = process.argv.includes('--shots');

function keWebp(png, nama) {
  fs.mkdirSync(IMG, { recursive: true });
  const out = path.join(IMG, nama + '.webp');
  const py = `import sys\nfrom PIL import Image\nim=Image.open(sys.argv[1]).convert('RGB')\nw=1200\nif im.width>w:\n  im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)\nim.save(sys.argv[2],'WEBP',quality=75,method=6)\n`;
  const r = spawnSync('python3', ['-I', '-c', py, png, out], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error('konversi WebP gagal: ' + r.stderr);
  console.log('  gambar', path.relative(ROOT, out), Math.round(fs.statSync(out).size / 1024) + ' KB');
}

// Potret seluruh viewport (1280 × 860 → 1200 × 806), sama ukurannya dengan
// atribut width/height di halaman handbook.
async function potret(pg, nama) {
  await pg.addStyleTag({ content: '.toast,#toast{display:none!important}' });
  await pg.waitForTimeout(150);
  const png = path.join(TMP, nama + '.png');
  await pg.screenshot({ path: png });
  keWebp(png, nama);
}

async function langkah(pg, id) {
  const el = await pg.$(`.st[data-step="${id}"]`);
  if (!el) throw new Error(`langkah .st[data-step="${id}"] tidak ada`);
  await el.click();
  await pg.waitForTimeout(300);
  await pg.evaluate(() => window.scrollTo(0, 0));
}

// Gulir ke judul bagian pertama yang cocok dengan pola (mis. /baseline/i).
// Bila tidak ada judul yang cocok, halaman tetap di atas.
async function gulirKe(pg, pola) {
  const ok = await pg.evaluate(({ src, flags }) => {
    document.documentElement.style.scrollBehavior = 'auto';
    const re = new RegExp(src, flags);
    const akar = document.getElementById('panel') || document.body;
    const el = [...akar.querySelectorAll('h2,h3,h4,legend,.sec-h,.judul')].find(h => re.test(h.textContent || ''));
    if (!el) return false;
    const y = el.getBoundingClientRect().top + window.scrollY - 70;
    window.scrollTo(0, Math.max(0, y));
    return true;
  }, { src: pola.source, flags: pola.flags });
  if (!ok) console.warn(`  ! judul ${pola} tidak ditemukan, potret dari atas`);
  await pg.waitForTimeout(150);
}

async function shotsManajer(b) {
  const pg = await b.newPage({ viewport: { width: 1280, height: 860 }, deviceScaleFactor: 1 });
  const errs = [];
  pg.on('pageerror', e => errs.push(e.message));
  const r = await pg.goto(BASE + '/manajer-energi.html');
  if (!r || !r.ok()) throw new Error('manajer-energi.html belum tersedia');
  await pg.evaluate(() => { try { localStorage.clear(); } catch (e) { /* abaikan */ } });
  await pg.reload();
  await pg.waitForTimeout(300);

  const coba = async (nama, fn) => {
    try { await fn(); } catch (e) { console.warn(`  ! ${nama} dilewati: ${e.message.split('\n')[0]}`); }
  };

  const keModeKasus = async () => {
    const m = await pg.$('[data-mode="kasus"]');
    if (!m) throw new Error('tombol [data-mode="kasus"] tidak ada');
    await m.click();
    await pg.waitForTimeout(250);
  };

  const bukaKasus = async (id) => {
    await keModeKasus();
    // Bila sebuah kasus sedang terbuka, kembali ke daftar kasus lewat lembar kasus.
    if (!(await pg.$(`[data-kasus="${id}"]`))) {
      await langkah(pg, 'lembar');
      const ganti = await pg.$('#panel [data-act="gantiKasus"]');
      if (!ganti) throw new Error('tombol gantiKasus tidak ada');
      await ganti.click();
      await pg.waitForTimeout(250);
    }
    const kartu = await pg.$(`[data-kasus="${id}"]`);
    if (!kartu) throw new Error(`kartu [data-kasus="${id}"] tidak ada`);
    await kartu.click();
    await pg.waitForTimeout(250);
    const muat = await pg.$('[data-isi="muat"]'); if (muat) { await muat.click(); await pg.waitForTimeout(200); }
  };

  // Isi kunci jawaban dari mesin lalu kirim, supaya hasil yang terkunci terbuka.
  const kirimKunci = async (id) => {
    await langkah(pg, 'jawaban');
    const kunci = await pg.evaluate((kid) => {
      const M = window.ManajerEnergi; if (!M || !M.soalKasus || !M.KASUS) return null;
      const k = M.KASUS.find(x => x.id === kid);
      return k ? M.soalKasus(k).map(q => ({ id: q.id, jenis: q.jenis, kunci: q.kunci })) : null;
    }, id);
    if (!kunci) throw new Error('ManajerEnergi.soalKasus tidak tersedia');
    for (const q of kunci) {
      try {
        if (q.jenis === 'angka') await pg.fill(`input[data-jw="${q.id}"]`, Number(q.kunci).toFixed(2).replace('.', ','), { timeout: 2000 });
        else if (q.jenis === 'pilih') await pg.check(`input[data-jw="${q.id}"][value="${q.kunci}"]`, { timeout: 2000 });
        else for (const v of q.kunci) await pg.check(`input[data-jwc="${q.id}"][value="${v}"]`, { timeout: 2000 });
      } catch (e) { console.warn(`  ! soal ${id}/${q.id} dilewati: ${e.message.split('\n')[0]}`); }
    }
    const kirim = await pg.$('[data-act="kirim"]');
    if (!kirim) throw new Error('tombol kirim tidak ada');
    await kirim.click();
    await pg.waitForTimeout(400);
    const skor = await pg.$eval('.skor .ring span', el => el.textContent.trim()).catch(() => '?');
    console.log(`  kasus ${id}: skor kunci ${skor}`);
    await pg.evaluate(() => window.scrollTo(0, 0));
  };

  await coba('me-kasus', async () => {
    await keModeKasus();
    await pg.evaluate(() => window.scrollTo(0, 0));
    if (!(await pg.$('[data-kasus]'))) throw new Error('daftar kasus tidak tampil');
    await potret(pg, 'me-kasus');
  });

  // Kasus tekstil: U1 konteks, U3 Pareto dan baseline, lalu halaman jawaban.
  await coba('kasus tekstil', async () => {
    await bukaKasus('tekstil');
    await kirimKunci('tekstil');
    await potret(pg, 'me-jawaban');
    await coba('me-konteks', async () => { await langkah(pg, 'u1'); await gulirKe(pg, /^Konsumsi energi tahun dasar/i); await potret(pg, 'me-konteks'); });
    await coba('me-pareto', async () => { await langkah(pg, 'u3'); await gulirKe(pg, /^Tinjauan energi dan SEU/i); await potret(pg, 'me-pareto'); });
    await coba('me-baseline', async () => { await langkah(pg, 'u3'); await gulirKe(pg, /^Hasil: model baseline/i); await potret(pg, 'me-baseline'); });
  });

  // Kasus logam: U3 rencana aksi, U5 LCC.
  await coba('kasus logam', async () => {
    await bukaKasus('logam');
    await kirimKunci('logam');
    await coba('me-aksi', async () => { await langkah(pg, 'u3'); const tb = await pg.$('[data-act="terapkanTerbaik"]'); if (tb) { await tb.click(); await pg.waitForTimeout(300); } await gulirKe(pg, /^Tujuan, target, dan rencana aksi/i); await potret(pg, 'me-aksi'); });
    await coba('me-lcc', async () => { await langkah(pg, 'u5'); await gulirKe(pg, /LCC|siklus hidup|pengadaan/i); await potret(pg, 'me-lcc'); });
  });

  // Kasus makanan: U6 evaluasi kinerja energi dan CUSUM.
  await coba('kasus makanan', async () => {
    await bukaKasus('makanan');
    await kirimKunci('makanan');
    await coba('me-evaluasi', async () => { await langkah(pg, 'u6'); await potret(pg, 'me-evaluasi'); });
  });

  // Kasus rs: U7 kepatuhan, U8 temuan audit, langkah dokumen.
  await coba('kasus rs', async () => {
    await bukaKasus('rs');
    await kirimKunci('rs');
    await coba('me-legal', async () => { await langkah(pg, 'u7'); await gulirKe(pg, /kepatuhan|legal|regulasi/i); await potret(pg, 'me-legal'); });
    await coba('me-perbaikan', async () => { await langkah(pg, 'u8'); await potret(pg, 'me-perbaikan'); });
    await coba('me-dokumen', async () => { await langkah(pg, 'dokumen'); await potret(pg, 'me-dokumen'); });
  });

  if (errs.length) console.warn('  ! galat halaman praktikum:', errs.slice(0, 3).join(' | '));
  await pg.close();
}

async function buatPdf(b) {
  const pg = await b.newPage();
  await pg.emulateMedia({ media: 'print' });
  await pg.goto(BASE + HAL, { waitUntil: 'networkidle' });
  await pg.evaluate(async () => {
    await document.fonts.ready;
    document.querySelectorAll('img[loading="lazy"]').forEach(i => i.removeAttribute('loading'));
    await Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; })));
  });
  const hilang = await pg.evaluate(() => [...document.images].filter(i => i.naturalWidth === 0).map(i => i.getAttribute('src')));
  if (hilang.length) console.warn(`  ! ${hilang.length} gambar belum ada (jalankan --shots): ${hilang.join(', ')}`);
  const kaki = `<div style="width:100%;font:8px Inter,Arial,sans-serif;color:#6b6e7e;padding:0 16mm;display:flex;justify-content:space-between">
    <span>Handbook Manajer Energi · Electra Skill Academy</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`;
  const opsi = { format: 'A4', printBackground: true, preferCSSPageSize: true };
  const badan = path.join(TMP, 'badan.pdf');
  const sampul = path.join(TMP, 'sampul.pdf');
  await pg.pdf({ ...opsi, path: badan, displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: kaki });
  await pg.pdf({ ...opsi, path: sampul, pageRanges: '1' });
  await pg.close();
  const py = `import sys\nfrom pypdf import PdfReader, PdfWriter\nw=PdfWriter()\nw.add_page(PdfReader(sys.argv[1]).pages[0])\nr=PdfReader(sys.argv[2])\nfor p in r.pages[1:]: w.add_page(p)\nw.add_metadata({'/Title':'Handbook Manajer Energi: Sistem Manajemen Energi sesuai SKKNI','/Author':'Electra Skill Academy','/Subject':'Panduan belajar sembilan unit SKKNI Manajer Energi dan Praktikum Manajer Energi','/Lang':'id'})\nw.compress_identical_objects(remove_identicals=True, remove_orphans=True)\nw.write(sys.argv[3])\nprint(len(w.pages))\n`;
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
      console.log('Tangkapan layar manajer-energi');
      try { await shotsManajer(b); } catch (e) { console.warn('  ! praktikum Manajer Energi dilewati:', e.message.split('\n')[0]); }
    }
    console.log('PDF');
    await buatPdf(b);
  } finally {
    await b.close();
    fs.rmSync(TMP, { recursive: true, force: true });
  }
})().catch(e => { console.error(e); process.exit(1); });
