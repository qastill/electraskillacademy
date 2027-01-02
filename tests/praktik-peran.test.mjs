/* Pengayaan Praktik per peran (academy-labs.js → PENGAYAAN).
   Jalankan: node tests/praktik-peran.test.mjs
   Tanpa browser: setiap peran di data/kurikulum-peran.js punya daftar
   pengayaan, kuncinya merujuk peran yang ada, kodenya berformat Katalog
   Praktik dan merujuk skenario VoltaSim / simulator ElectraSim yang ada,
   tidak ada kode dobel dalam satu peran, dan Lab Kendali Motor ada di peran
   Teknisi Listrik Industri dan Teknisi Instalasi Bangunan.
   Dengan ESA_URL=http://127.0.0.1:8080 ikut membuka browser: semua kode bisa
   dibuka, pengayaan tidak pernah masuk syarat sertifikat, peran tanpa lab
   utama tetap punya langkah Praktik, halaman Praktik peran menampilkan kartu
   pengayaan yang membuka latihannya lalu kembali ke peran, dan tampilan HP
   tidak menggeser ke samping. */
import { sebagaiMember } from './bantu-akses.mjs';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
let gagal = 0, lulus = 0;
const cek = (ok, pesan) => { if (ok) lulus++; else { gagal++; console.error('✗ ' + pesan); } };
const baca = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');

// Data peran
const wk = {};
vm.runInNewContext(baca('data/kurikulum-peran.js'), { window: wk });
const peran = [];
for (const [t, d] of Object.entries(wk.ESA_KURIKULUM.academy)) for (const p of d.peran || []) peran.push({ t, id: p.id, nama: p.nama || p.id, lab: p.lab || [] });
cek(peran.length >= 70, `peran terbaca (${peran.length})`);

// academy-labs.js tanpa browser
const wa = { ESA_LABS_INDEX: {} };
vm.runInNewContext(baca('academy-labs.js'), { window: wa, localStorage: { getItem: () => null } });
const PENG = wa.ESA_PENGAYAAN_PERAN;
cek(PENG && typeof PENG === 'object', 'academy-labs.js mengekspor ESA_PENGAYAAN_PERAN');

// Katalog Praktik tanpa browser
const wp = {};
vm.runInNewContext(baca('praktik-katalog.js'), { window: wp, document: { getElementById: () => null } });
const P = wp.ESA_PRAKTIK;
cek(P && P.JENIS && P.JENIS.wiring, 'praktik-katalog.js mengekspor label jenis latihan');

for (const p of peran) cek(Array.isArray(PENG[p.t + '_' + p.id]) && PENG[p.t + '_' + p.id].length > 0, `peran ${p.t} ${p.id} (${p.nama}) punya pengayaan`);
for (const [k, daftar] of Object.entries(PENG)) {
  const [t, id] = k.split('_');
  cek(peran.some((p) => p.t === t && p.id === id), `${k} merujuk peran yang ada`);
  cek(daftar.length <= 8, `${k} tidak lebih dari 8 latihan`);
  cek(new Set(daftar).size === daftar.length, `${k} tanpa kode dobel`);
  for (const kode of daftar) {
    cek(/^(volta-|es-|vlab-)?[a-z0-9-]+$/.test(kode), `${k}: format kode ${kode}`);
    if (kode.startsWith('volta-')) cek(!!P.VOLTA[kode.slice(6)], `${k}: ${kode} ada di VoltaSim`);
    if (kode.startsWith('es-')) cek(!!P.ES[kode.slice(3)], `${k}: ${kode} ada di ElectraSim`);
  }
}
cek(PENG.S2_P1.includes('bengkel-motor'), 'Lab Kendali Motor di Teknisi Listrik Industri');
cek(PENG.S1_P1.includes('bengkel-motor'), 'Lab Kendali Motor di Teknisi Instalasi Bangunan');
cek(!peran.some((p) => p.lab.some((l) => /^(volta|es)-/.test(l))), 'lab utama peran tidak tercampur kode katalog');

// Pemakaian bersama skrip
const html = baca('index.html');
cek(/academy-labs\.js\?v=17/.test(html) && /praktik-katalog\.js\?v=6/.test(html) && /academy-labs\.css\?v=8/.test(html), 'index.html memuat versi skrip dan gaya yang baru');
cek(/esaAcademyPracticeWajib = \(trackId, levelId\) => kumpulkan\(trackId, levelId\)\.slice/.test(baca('academy-labs.js')), 'lab yang masuk transkrip sertifikat hanya lab utama');

if (process.env.ESA_URL) {
  const BASE = process.env.ESA_URL.replace(/\/$/, '');
  const { chromium } = await import(process.env.PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright/index.mjs');
  const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
  const p = await sebagaiMember(await b.newPage({ viewport: { width: 1280, height: 900 } }));
  const galat = [];
  p.on('pageerror', (e) => galat.push(e.message));
  await p.goto(BASE + '/index.html', { waitUntil: 'domcontentloaded' });
  await p.waitForFunction(() => window.ESA_PRAKTIK && window.esaAcademyPengayaan && window.ESA_LABS_INDEX && typeof openJalur === 'function');

  const hasil = await p.evaluate(() => {
    const out = [];
    for (const [k, daftar] of Object.entries(window.ESA_PENGAYAAN_PERAN)) {
      const [t, l] = k.split('_');
      const ada = window.esaAcademyPengayaan(t, l).map((x) => x.id);
      const wajib = window.esaAcademyPracticeWajib(t, l).map((x) => x.id);
      out.push({ k, daftar, ada, wajib, n: window.esaAcademyPracticeCount(t, l) });
    }
    return out;
  });
  for (const h of hasil) {
    const hilang = h.daftar.filter((x) => !h.ada.includes(x));
    cek(hilang.length === 0, `${h.k}: semua pengayaan bisa dibuka (tidak terbuka: ${hilang.join(', ')})`);
    cek(!h.ada.some((x) => h.wajib.includes(x)), `${h.k}: pengayaan tidak masuk syarat sertifikat`);
    cek(h.n > 0, `${h.k}: langkah Praktik tersedia`);
  }

  // Halaman Praktik peran Teknisi Listrik Industri
  await p.evaluate(() => openJalur('S2'));
  await p.waitForFunction(() => typeof esaJalurKe === 'function' && document.querySelector('.jl-panggung, .journey, #levelsContainer'));
  await p.waitForTimeout(600);
  await p.evaluate(() => esaJalurKe('materi', { level: 'P1', bagian: 'praktik' }));
  await p.waitForSelector('.prak-deck');
  const isi = await p.evaluate(() => ({
    utama: document.querySelectorAll('.journey-practice .prak-card:not(.prak-card-pengayaan)').length,
    tambah: [...document.querySelectorAll('.prak-card-pengayaan')].map((x) => x.dataset.lab),
    label: [...document.querySelectorAll('.prak-card-pengayaan')].filter((x) => x.querySelector('.prak-tambah')?.textContent === 'Pengayaan').length,
    labelUtama: document.querySelectorAll('.prak-card:not(.prak-card-pengayaan) .prak-tambah').length,
    catatan: /Kerjakan urut|sertifikat pelatihan terbit/i.test(document.querySelector('.journey-practice').textContent),
    hint: document.querySelector('.prak-hint-tombol')?.textContent || '',
    hitung: document.querySelector('.prak-count')?.textContent || '',
    wajibDiTambah: [...document.querySelectorAll('.journey-practice .prak-card')].filter((x) => /wajib/i.test(x.textContent.replace(x.querySelector('.prak-desc')?.textContent || '', ''))).length
  }));
  cek(isi.utama === 4, `lab utama peran tetap 4 (${isi.utama})`);
  cek(isi.tambah.includes('bengkel-motor') && isi.tambah.includes('volta-dol') && isi.tambah.includes('es-t2'), 'kartu pengayaan: Bengkel, VoltaSim, ElectraSim');
  cek(isi.label === isi.tambah.length && isi.labelUtama === 0, `tiap kartu tambahan berlabel Pengayaan, lab utama tidak (${isi.label}/${isi.tambah.length}, ${isi.labelUtama})`);
  cek(!isi.catatan && /Materi apa ini\?/.test(isi.hint), 'catatan bawah diganti tombol "Materi apa ini?"');
  cek(/4 lab \+ 6 pengayaan/.test(isi.hitung), `penghitung kartu (${isi.hitung})`);
  cek(isi.wajibDiTambah === 0, 'tidak ada kartu lab berlabel wajib: sertifikat cukup dari kuis');

  // Kartu ada di slide tingkatnya masing-masing: buka slidenya dulu.
  const klikLab = async (id) => {
    for (let i = 0; i < 12 && !(await p.isVisible(`.prak-card[data-lab="${id}"]`)); i++) {
      if (await p.isDisabled('.prak-bar .esa-deck-next')) { while (!(await p.isDisabled('.prak-bar .esa-deck-prev'))) await p.click('.prak-bar .esa-deck-prev'); }
      else await p.click('.prak-bar .esa-deck-next');
    }
    await p.click(`.prak-card[data-lab="${id}"]`);
  };
  await klikLab('volta-dol');
  await p.waitForFunction(() => location.hash === '#praktik/volta-dol');
  cek(/wiring\.html\?skenario=dol/.test(await p.evaluate(() => document.querySelector('#sim-modal-content iframe')?.getAttribute('src') || '')), 'kartu VoltaSim membuka skenarionya');
  await p.evaluate(() => closeSimulator());
  await p.waitForTimeout(300);
  cek(await p.evaluate(() => !!document.querySelector('.prak-deck .prak-card[data-lab="volta-dol"]')?.offsetParent), 'menutup latihan kembali ke Praktik peran, di tingkat yang sama');
  await klikLab('bengkel-motor');
  await p.waitForFunction(() => location.hash === '#praktik/bengkel-motor');
  lulus++;
  await p.evaluate(() => closeSimulator());

  // Peran yang belum punya lab utama: Lead Keandalan Listrik (S2 P3)
  await p.evaluate(() => esaJalurKe('materi', { level: 'P3', bagian: 'praktik' }));
  await p.waitForTimeout(400);
  const p3 = await p.evaluate(() => ({ tambah: document.querySelectorAll('.prak-card-pengayaan').length, utama: document.querySelectorAll('.journey-practice .prak-card:not(.prak-card-pengayaan)').length }));
  cek(p3.utama === 0 && p3.tambah >= 3, `peran tanpa lab utama menampilkan pengayaan (${p3.tambah})`);
  cek(galat.length === 0, 'tanpa galat JavaScript: ' + galat.join(' | '));

  // HP
  const m = await sebagaiMember(await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 }));
  await m.goto(BASE + '/index.html', { waitUntil: 'domcontentloaded' });
  await m.waitForFunction(() => window.esaAcademyPengayaan && typeof openJalur === 'function');
  await m.evaluate(() => openJalur('S10'));
  await m.waitForTimeout(800);
  await m.evaluate(() => esaJalurKe('materi', { level: 'P1', bagian: 'praktik' }));
  await m.waitForSelector('.prak-deck');
  cek(await m.evaluate(() => document.documentElement.scrollWidth - innerWidth) <= 0, 'HP 390 px: halaman Praktik peran tidak menggeser ke samping');
  await b.close();
}

console.log(`${gagal ? 'GAGAL' : 'LULUS'} praktik-peran: ${lulus} cek lulus, ${gagal} gagal`);
process.exit(gagal ? 1 : 0);
