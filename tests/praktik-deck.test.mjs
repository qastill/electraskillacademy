/* Halaman Praktik satu layar berjenjang (praktik-deck.js) dan sampul lab.
   Jalankan: node tests/praktik-deck.test.mjs
   Tanpa browser: tiap sampul ada berkasnya, tidak ada dua sampul yang sama
   isinya, ukurannya ringan, dan tiap soal di data/lab-uji.js lengkap.
   Dengan ESA_URL=http://127.0.0.1:8080 ikut membuka browser: di setiap peran
   tiap kartu punya sampul sendiri yang tidak kembar, tiap lab punya soal,
   urutannya Dasar → Menengah → Lanjut dengan uji di antaranya, halaman muat
   satu layar di laptop dan HP, dan uji tingkat menyimpan hasil. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
let gagal = 0, lulus = 0;
const cek = (ok, pesan) => { if (ok) lulus++; else { gagal++; console.error('✗ ' + pesan); } };
const baca = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');

// Sampul: daftar di catalog-art.js = berkas di img/lab/, semuanya berbeda.
const w = {};
vm.runInNewContext(baca('catalog-art.js'), { window: w });
const daftar = baca('catalog-art.js').match(/new Set\('([^']+)'\.split/)[1].split(' ');
const berkas = fs.readdirSync(path.join(ROOT, 'img/lab')).filter((f) => f.endsWith('.webp')).map((f) => f.slice(0, -5));
cek(daftar.length >= 140 && new Set(daftar).size === daftar.length, `daftar sampul (${daftar.length}) tanpa dobel`);
cek(daftar.every((k) => berkas.includes(k)), 'tiap sampul di daftar punya berkas: ' + daftar.filter((k) => !berkas.includes(k)).join(', '));
cek(berkas.every((k) => daftar.includes(k)), 'tidak ada berkas sampul yang menganggur: ' + berkas.filter((k) => !daftar.includes(k)).join(', '));
const sidik = new Map();
for (const k of berkas) {
  const isi = fs.readFileSync(path.join(ROOT, 'img/lab', k + '.webp'));
  const h = crypto.createHash('sha1').update(isi).digest('hex');
  cek(!sidik.has(h), `sampul ${k} sama dengan ${sidik.get(h)}`);
  sidik.set(h, k);
  cek(isi.length > 2000 && isi.length < 60000, `sampul ${k} berukuran wajar (${isi.length} byte)`);
}
cek(w.esaCatalogCover({ id: 'vlab-circuits', name: '' }) === '/img/lab/circuits.webp', 'awalan vlab- memakai sampul lab yang sama');
cek(w.esaCatalogCover({ id: 'capbank-s2', name: '' }) === '/img/lab/capbank.webp', 'akhiran jalur memakai sampul lab yang sama');

// Soal lab
const u = {};
vm.runInNewContext(baca('data/lab-uji.js'), { window: u });
for (const [id, soal] of Object.entries(u.LAB_UJI)) {
  cek(soal.length >= 2, `${id}: minimal 2 soal`);
  for (const s of soal) cek(s.length === 4 && s.every((x) => typeof x === 'string' && x.trim()) && new Set(s.slice(1)).size === 3, `${id}: soal lengkap dan pilihannya berbeda (${s[0]})`);
}

if (process.env.ESA_URL) {
  const BASE = process.env.ESA_URL.replace(/\/$/, '');
  const { chromium } = await import(process.env.PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright/index.mjs');
  const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
  const galat = [];
  const buka = async (viewport) => {
    const p = await b.newPage({ viewport });
    p.on('pageerror', (e) => galat.push(e.message));
    await p.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (r) => r.abort());
    await p.goto(BASE + '/index.html', { waitUntil: 'domcontentloaded' });
    await p.waitForFunction(() => window.esaPraktikDeck && window.ESA_LABS_INDEX && typeof openJalur === 'function');
    return p;
  };
  const ke = async (p, jalur, level) => {
    await p.evaluate((t) => openJalur(t), jalur);
    await p.waitForTimeout(600);
    await p.evaluate((l) => esaJalurKe('materi', { level: l, bagian: 'praktik' }), level);
    await p.waitForSelector('.prak-deck');
    await p.waitForTimeout(250);
  };
  const p = await buka({ width: 1366, height: 650 });

  // Semua peran: kartu bergambar sendiri, soal tersedia, tingkat berurutan.
  const semua = await p.evaluate(async () => {
    await esaPraktikMuatSoal();
    const out = [];
    for (const k of [...Object.keys(ESA_PENGAYAAN_PERAN), 'S6_L3', 'S6_L4', 'S6_L5', 'S24_L4']) {
      const [t, l] = k.split('_');
      const d = document.createElement('div');
      d.innerHTML = esaAcademyPracticeHtml(t, l);
      const kartu = [...d.querySelectorAll('.prak-card')];
      if (!kartu.length) continue;
      out.push({
        k,
        gambar: kartu.map((x) => x.querySelector('.catalog-art-photo')?.getAttribute('src') || ''),
        lab: kartu.map((x) => x.dataset.lab),
        no: kartu.map((x) => +x.querySelector('.prak-kind b').textContent),
        soal: kartu.map((x) => esaPraktikSoalLab(x.dataset.lab).filter((s) => s.pilihan.includes(s.benar) && s.pilihan.length >= 3).length),
        tingkat: [...d.querySelectorAll('.prak-tingkat')].map((x) => x.dataset.tingkat)
      });
    }
    return out;
  });
  cek(semua.length >= 70, `halaman Praktik terbaca (${semua.length})`);
  const URUT = ['Dasar', 'Menengah', 'Lanjut'];
  for (const h of semua) {
    cek(h.gambar.every((g) => g.startsWith('/img/lab/')), `${h.k}: tiap lab punya sampul sendiri (${h.lab.filter((x, i) => !h.gambar[i].startsWith('/img/lab/')).join(', ')})`);
    cek(new Set(h.gambar).size === h.gambar.length, `${h.k}: tidak ada sampul kembar`);
    cek(h.soal.every((n) => n >= 2), `${h.k}: tiap lab punya soal uji (${h.lab.filter((x, i) => h.soal[i] < 2).join(', ')})`);
    cek(h.tingkat.join() === URUT.filter((x) => h.tingkat.includes(x)).join(), `${h.k}: tingkat berurutan (${h.tingkat})`);
    cek(h.no.every((n, i) => n === i + 1), `${h.k}: nomor langkah berurutan`);
  }

  // Muat satu layar: semua slide, termasuk soal, tidak lewat batas bawah.
  const muat = (hal) => hal.evaluate(async () => {
    const d = document.querySelector('.prak-deck'), next = d.querySelector('.prak-bar .esa-deck-next'), out = [];
    const ukur = (nama) => out.push({ nama, sisa: Math.round(innerHeight - scrollY - Math.max(d.querySelector('.prak-panggung').getBoundingClientRect().bottom, d.querySelector('.prak-hint').getBoundingClientRect().bottom)), samping: document.documentElement.scrollWidth - innerWidth,
      potong: [...d.querySelectorAll('.prak-card')].filter((x) => x.offsetParent && x.querySelector('.prak-isi').scrollHeight > x.querySelector('.prak-isi').clientHeight + 1).map((x) => x.dataset.lab) });
    const jeda = () => new Promise((r) => setTimeout(r, 60));
    // Berkas soal dimuat saat uji dimulai; tunggu sampai soalnya tampil (maks. 8 detik).
    const tunggu = async (s) => { for (let i = 0; i < 130 && !d.querySelector(s); i++) await jeda(); return d.querySelector(s); };
    for (let i = 0; i < 20; i++) {
      await jeda();
      ukur(d.querySelector('.esa-deck-chip.aktif').textContent);
      const mulai = d.querySelector('.prak-uji:not([hidden]) .prak-uji-mulai');
      if (mulai) { mulai.click(); const o = await tunggu('.prak-uji:not([hidden]) .prak-uji-opsi button'); if (o) { o.click(); ukur('soal'); } else out.push({ nama: 'soal tidak tampil', sisa: -1, samping: 0, potong: [] }); }
      if (next.disabled) break;
      next.click();
    }
    return out;
  });
  const periksa = async (hal, nama) => {
    for (const s of await muat(hal)) cek(s.sisa >= 0 && s.samping <= 0 && !s.potong.length, `${nama} · ${s.nama}: muat satu layar (sisa ${s.sisa}px, samping ${s.samping}px, teks terpotong ${s.potong})`);
  };
  for (const [t, l] of [['S1', 'P1'], ['S9', 'P1'], ['S6', 'L4']]) { await ke(p, t, l); await periksa(p, `1366×650 ${t} ${l}`); }
  const m = await buka({ width: 390, height: 844 });
  for (const [t, l] of [['S1', 'P1'], ['S9', 'P1']]) { await ke(m, t, l); await periksa(m, `390×844 ${t} ${l}`); }

  const kecil = await buka({ width: 360, height: 740 });
  await ke(kecil, 'S1', 'P1'); await periksa(kecil, '360×740 S1 P1');
  // Soalnya diacak, jadi periksa SEMUA soal peran ini, bukan yang kebetulan muncul.
  const lewat = await kecil.evaluate(async () => {
    const jeda = () => new Promise((r) => setTimeout(r, 20)), sisa = {};
    await esaPraktikMuatSoal();
    for (const c of document.querySelectorAll('.prak-chip-uji')) {
      c.click();
      for (let u = 0; u < 14; u++) {
        const q = (s) => document.querySelector('.prak-uji:not([hidden]) ' + s);
        q('.prak-uji-mulai')?.click(); await jeda(); // uji yang sedang berjalan diteruskan
        for (let i = 0; i < 12 && q('.prak-uji-opsi'); i++) {
          const t = q('h4').textContent; q('.prak-uji-opsi button').click();
          sisa[t] = Math.min(sisa[t] ?? 999, Math.round(innerHeight - scrollY - document.querySelector('.prak-panggung').getBoundingClientRect().bottom));
          q('.prak-uji-lanjut').click(); await jeda();
        }
      }
    }
    return { n: Object.keys(sisa).length, lewat: Object.entries(sisa).filter((x) => x[1] < 0) };
  });
  cek(lewat.n >= 20 && !lewat.lewat.length, `360×740: semua ${lewat.n} soal uji muat satu layar ${JSON.stringify(lewat.lewat)}`);

  // Uji tingkat: semua benar → lulus, tersimpan, dan tetap ada sesudah dimuat ulang.
  await ke(m, 'S9', 'P1');
  await m.click('.prak-chip-uji >> nth=0');
  const nilai = await m.evaluate(async () => {
    const q = (s) => document.querySelector('.prak-uji:not([hidden]) ' + s), jeda = () => new Promise((r) => setTimeout(r, 60));
    await esaPraktikMuatSoal();
    const kunci = {};
    document.querySelectorAll('.prak-card').forEach((k) => esaPraktikSoalLab(k.dataset.lab).forEach((s) => { kunci[s.q] = s.benar; }));
    q('.prak-uji-mulai').click();
    for (let i = 0; i < 130 && !q('.prak-uji-opsi'); i++) await jeda();
    for (let i = 0; i < 12 && q('.prak-uji-opsi'); i++) {
      const benar = kunci[q('h4').textContent];
      [...document.querySelectorAll('.prak-uji:not([hidden]) .prak-uji-opsi button')].find((x) => x.lastChild.textContent === benar).click();
      q('.prak-uji-lanjut').click(); await jeda();
    }
    return { skor: q('.prak-uji-skor b')?.textContent, chip: document.querySelector('.prak-chip-uji').classList.contains('lulus'), simpan: JSON.parse(localStorage.getItem('esa_uji_praktik') || '{}') };
  });
  cek(nilai.skor === '100' && nilai.chip, `uji tingkat dinilai dan ditandai lulus (${nilai.skor})`);
  cek(nilai.simpan['S9:P1:Dasar']?.lulus === true, 'hasil uji tersimpan di perangkat');
  await m.reload({ waitUntil: 'domcontentloaded' });
  await m.waitForFunction(() => window.esaPraktikDeck && window.ESA_LABS_INDEX && typeof openJalur === 'function');
  await ke(m, 'S9', 'P1');
  cek(await m.evaluate(() => document.querySelector('.prak-chip-uji').classList.contains('lulus') && /Menengah/.test(document.querySelector('.esa-deck-chip.aktif').textContent)), 'dibuka lagi: tanda lulus tetap dan mulai di tingkat berikutnya');
  cek(galat.length === 0, 'tanpa galat JavaScript: ' + galat.join(' | '));
  await b.close();
}

console.log(`${gagal ? 'GAGAL' : 'LULUS'} praktik-deck: ${lulus} cek lulus, ${gagal} gagal`);
process.exit(gagal ? 1 : 0);
