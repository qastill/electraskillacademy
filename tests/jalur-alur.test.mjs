// Alur halaman Academy satu layar per langkah (butuh server statis + Chromium).
//   python3 -m http.server 8080 &
//   ESA_URL=http://127.0.0.1:8080 node tests/jalur-alur.test.mjs
//
// Halaman Academy dulu memuat sambutan, pilihan skema, daftar modul, dan lab
// sekaligus, sehingga peserta harus menggulir jauh. Sekarang tiap langkah
// hanya berisi satu keputusan dan muat satu layar. Sejak kurikulum per peran
// (kurikulum-peran.js) semua Academy memakai alur yang sama:
//   layar pertama : Fondasi & Keselamatan · peran/skema/paket · Lanjutan
//   peran         : Teori / Praktik / Proyek akhir → materi
//   grup          : tahap di dalamnya (mis. Gerbang Keselamatan) → modul
// Yang dijaga:
//   1. di setiap Academy, SEMUA layar pilihan (layar pertama, kedua grup,
//      dan Teori/Praktik tiap peran) muat di layar desktop, laptop pendek,
//      dan ponsel, tanpa overflow horizontal, dan tidak memuat modul atau lab;
//   2. alur S6 lewat klik: skema → Teori/Praktik → lab khusus skema itu,
//      sakelar ke Teori, tombol kembali, dan breadcrumb;
//   3. alur peran kerja (S1): peran → Teori per unit kerja, Praktik, Proyek
//      akhir berubrik; grup Fondasi → Gerbang Keselamatan → modul; kembali;
//   4. kembali dari modul melanjutkan langkah terakhir, membuka Academy
//      dari luar selalu mulai dari layar pertama;
//   5. tidak ada galat JavaScript.
import assert from 'node:assert/strict';
import { chromium, devices } from '/opt/node22/lib/node_modules/playwright/index.mjs';

const ASAL = process.env.ESA_URL || process.env.BASE || 'http://127.0.0.1:8080';
const b = await chromium.launch();
const hasil = [];
const cek = (nama, kondisi, info = '') => { hasil.push([nama, !!kondisi, info]); if (!kondisi) process.exitCode = 1; };

async function halaman(ukuran) {
  const ctx = await b.newContext({ ...ukuran, locale: 'id-ID' });
  await ctx.addInitScript(() => {
    try {
      const profil = { name: 'Uji Alur', email: 'uji@contoh.id', isPaid: true, authMethod: 'manual' };
      localStorage.setItem('esa_data_v1', JSON.stringify({ profile: profil, levels: {}, progress: {} }));
      localStorage.setItem('esa_logged_in_user', JSON.stringify({ name: profil.name, email: profil.email, loggedAt: Date.now(), provider: 'manual' }));
    } catch (e) {}
  });
  const p = await ctx.newPage();
  const galat = [];
  p.on('pageerror', e => galat.push(e.message));
  await p.goto(ASAL + '/', { waitUntil: 'load' });
  await p.waitForTimeout(800);
  // Muat data media sekali supaya openJalur berikutnya langsung merender.
  await p.evaluate(() => openJalur('S1'));
  await p.waitForFunction(() => document.querySelector('#level-list .jl-panggung'), null, { timeout: 30000 });
  return { p, ctx, galat };
}

const keadaan = p => p.evaluate(() => {
  const list = document.getElementById('level-list');
  const panggung = document.querySelector('.jl-panggung');
  return {
    langkah: list.dataset.langkah,
    bawah: panggung ? Math.round(panggung.getBoundingClientRect().bottom + scrollY) : null,
    tinggi: innerHeight,
    luap: document.documentElement.scrollWidth - innerWidth,
    modul: list.querySelectorAll('.crs-card, .module-card').length,
    lab: list.querySelectorAll('.prak-card').length,
    skema: list.querySelectorAll('.jl-kartu-skema:not([data-grup])').length,
    grup: [...list.querySelectorAll('.jl-kartu-skema[data-grup]')].map(k => k.dataset.grup),
    unit: list.querySelectorAll('.esa-unit').length,
    rubrik: list.querySelectorAll('.proyek-rubrik input').length,
    lencana: (list.querySelector('.journey-kicker') || {}).innerText || '',
    bagian: [...list.querySelectorAll('.jl-kartu-bagian')].map(k => k.dataset.bagian),
    tahap: list.querySelectorAll('.jl-kartu-tahap').length,
    labIds: [...list.querySelectorAll('.prak-card')].map(k => k.dataset.lab),
    bc: document.getElementById('jalur-breadcrumb').innerText.replace(/\s+/g, ' ').trim()
  };
});

// --- 1. layar pilihan muat satu layar di semua Academy ---
const UKURAN = [
  ['desktop 1440×900', { viewport: { width: 1440, height: 900 } }],
  ['laptop 1280×720', { viewport: { width: 1280, height: 720 } }],
  ['iPhone 12', devices['iPhone 12']]
];
for (const [nama, ukuran] of UKURAN) {
  const { p, ctx, galat } = await halaman(ukuran);
  const jalur = await p.evaluate(() => Object.keys(window.ESA_ACADEMY_THEMES).filter(t => (CURRICULUM[t] || []).length && TRACKS_META[t] && !TRACKS_META[t].externalUrl));
  const gagal = [];
  let layar = 0;
  for (const t of jalur) {
    await p.evaluate(t => { openJalur(t); }, t);
    await p.waitForTimeout(120);
    // Layar pertama, kedua grup, dan layar Teori/Praktik setiap peran.
    const tahap = await p.evaluate(t => (esaTahapJalur(t) || []).map(s => ({ id: s.id, jenis: s.jenis })), t);
    if (!tahap.length) { gagal.push(`${t}: tidak memakai kurikulum per peran`); continue; }
    const langkah = [[null], ['grup', { grup: 'fondasi' }], ['grup', { grup: 'lanjut' }],
      ...tahap.filter(s => s.jenis === 'peran').map(s => ['bagian', { level: s.id }])];
    for (const [lk, o] of langkah) {
      if (lk) { await p.evaluate(([lk, o]) => esaJalurKe(lk, o), [lk, o]); await p.waitForTimeout(80); }
      const k = await keadaan(p);
      layar++;
      const salah = [];
      if (k.langkah !== (lk || 'pilih')) salah.push(`diminta ${lk || 'pilih'} tetapi tampil ${k.langkah}`);
      if (k.bawah === null || k.bawah > k.tinggi) salah.push(`panggung berakhir di ${k.bawah}px (layar ${k.tinggi}px)`);
      if (k.luap > 0) salah.push(`overflow horizontal ${k.luap}px`);
      if (k.modul || k.lab) salah.push(`memuat ${k.modul} modul dan ${k.lab} lab`);
      if (!k.skema && !k.bagian.length && !k.tahap) salah.push('tanpa kartu pilihan');
      if (salah.length) gagal.push(`${t} ${k.langkah}${o ? ' ' + (o.grup || o.level) : ''}: ${salah.join(', ')}`);
    }
  }
  cek(`${nama}: ${layar} layar pilihan di ${jalur.length} Academy muat satu layar, tanpa modul/lab`, !gagal.length, gagal.slice(0, 4).join(' | '));
  cek(`${nama}: tanpa galat JavaScript`, !galat.length, galat.slice(0, 2).join(' | '));
  await ctx.close();
}

// --- 2–4. alur lewat klik ---
{
  const { p, ctx, galat } = await halaman({ viewport: { width: 1440, height: 900 } });
  const klik = async sel => { await p.click(sel); await p.waitForTimeout(250); return keadaan(p); };

  await p.evaluate(() => openJalur('S6')); await p.waitForTimeout(200);
  let k = await keadaan(p);
  cek('S6: layar pertama berisi tiga skema di antara Fondasi dan Lanjutan', k.langkah === 'pilih' && k.skema === 3 && k.grup.join() === 'fondasi,lanjut', JSON.stringify({ langkah: k.langkah, skema: k.skema, grup: k.grup }));
  k = await klik('.jl-kartu-skema[data-level="L3"]');
  cek('S6: pilih Manajer Energi → Teori, Praktik, Sertifikasi', k.langkah === 'bagian' && k.bagian.join() === 'teori,praktik,uji' && /MANAJER ENERGI/i.test(k.bc), k.bc);
  k = await klik('.jl-kartu-bagian[data-bagian="praktik"]');
  cek('S6 Manajer Energi · Praktik: hanya lab skema ini', k.langkah === 'materi' && k.labIds.join() === 'manajer-energi,lighting-retrofit', k.labIds.join());
  k = await klik('.jl-sakelar button:first-child');
  const modulL3 = await p.evaluate(() => CURRICULUM.S6.filter(m => m.level === 'L3').length);
  cek('S6: sakelar Teori membuka daftar modul skema', k.langkah === 'materi' && k.modul === modulL3 && k.lab === 0, `${k.modul}/${modulL3} modul`);
  // Kembali dari modul melanjutkan langkah terakhir; membuka dari luar mulai dari awal.
  await p.evaluate(() => openJalur('S6', { pertahankan: true })); await p.waitForTimeout(150);
  k = await keadaan(p);
  cek('kembali dari modul: tetap di daftar modul', k.langkah === 'materi' && k.modul === modulL3);
  k = await klik('.jl-kepala .jl-kembali');
  cek('S6: tombol kembali ke pilihan Teori/Praktik', k.langkah === 'bagian');
  k = await klik('#jalur-bc-name');
  cek('S6: breadcrumb nama Academy kembali ke layar pertama', k.langkah === 'pilih' && k.skema === 3);
  k = await klik('.jl-kartu-skema[data-level="L5"]');
  k = await klik('.jl-kartu-bagian[data-bagian="praktik"]');
  cek('S6 Pengukuran & Verifikasi · Praktik: lab MRV, bukan lab Manajer Energi', k.labIds[0] === 'mrv-gedung' && !k.labIds.includes('manajer-energi'), k.labIds.join());
  await p.evaluate(() => openJalur('S6')); await p.waitForTimeout(150);
  k = await keadaan(p);
  cek('membuka Academy dari luar: mulai dari layar pertama', k.langkah === 'pilih');

  await p.evaluate(() => openJalur('S1')); await p.waitForTimeout(200);
  k = await keadaan(p);
  const peranS1 = await p.evaluate(() => esaTahapJalur('S1').filter(s => s.jenis === 'peran').map(s => ({ id: s.id, unit: s.unit.length, modul: CURRICULUM.S1.filter(m => m.level === s.id).length })));
  cek('S1: layar pertama Fondasi, tiga peran kerja, Lanjutan', k.langkah === 'pilih' && k.skema === peranS1.length && peranS1.length === 3 && k.grup.join() === 'fondasi,lanjut' && /3 PERAN KERJA/.test(k.lencana), JSON.stringify({ skema: k.skema, grup: k.grup, lencana: k.lencana }));
  const P1 = peranS1[0];
  k = await klik(`.jl-kartu-skema[data-level="${P1.id}"]`);
  cek('S1: pilih peran → Teori, Praktik, Proyek akhir, Sertifikasi', k.langkah === 'bagian' && k.bagian.join() === 'teori,praktik,proyek,uji', k.bagian.join());
  k = await klik('.jl-kartu-bagian[data-bagian="teori"]');
  cek('S1: Teori peran → modul dikelompokkan per unit kerja', k.langkah === 'materi' && k.modul === P1.modul && k.unit === P1.unit && k.lab === 0, `${k.modul}/${P1.modul} modul, ${k.unit}/${P1.unit} unit`);
  k = await klik('.jl-kepala .jl-kembali');
  cek('S1: kembali ke pilihan Teori/Praktik/Proyek', k.langkah === 'bagian');
  k = await klik('.jl-kartu-bagian[data-bagian="praktik"]');
  cek('S1: Praktik peran berisi lab peran itu', k.langkah === 'materi' && k.lab > 0 && k.modul === 0, `${k.lab} lab`);
  k = await klik('.jl-sakelar button:nth-child(3)');
  cek('S1: sakelar Proyek membuka rubrik (satu kriteria per unit kerja + dua umum)', k.langkah === 'materi' && k.rubrik === P1.unit + 2 && k.modul === 0 && k.lab === 0, `${k.rubrik} kriteria`);
  k = await klik('#jalur-bc-name');
  k = await klik('.jl-kartu-skema[data-grup="fondasi"]');
  cek('S1: grup Fondasi & Keselamatan berisi gerbang, fondasi bersama, fondasi rumpun', k.langkah === 'grup' && k.skema === 3 && k.modul === 0, `${k.skema} tahap`);
  k = await klik('.jl-kartu-skema[data-level="F0"]');
  const modulF0 = await p.evaluate(() => CURRICULUM.S1.filter(m => m.level === 'F0').length);
  cek('S1: Gerbang Keselamatan → lima modul keselamatan', k.langkah === 'materi' && k.modul === modulF0 && modulF0 === 5, `${k.modul}/${modulF0}`);
  k = await klik('.jl-kepala .jl-kembali');
  cek('S1: kembali dari gerbang ke grup Fondasi', k.langkah === 'grup');
  k = await klik('.jl-panggung .jl-kembali');
  cek('S1: kembali dari grup ke layar pertama', k.langkah === 'pilih');
  k = await klik('.jl-kartu-skema[data-grup="lanjut"]');
  cek('S1: grup Lanjutan berisi pendalaman, pustaka fondasi, kit profesi', k.langkah === 'grup' && k.skema === 3, `${k.skema} tahap`);

  await p.evaluate(() => openJalur('S24')); await p.waitForTimeout(200);
  k = await keadaan(p);
  cek('S24: empat paket di layar pertama, di antara Fondasi dan Lanjutan', k.langkah === 'pilih' && k.skema === 4 && k.grup.join() === 'fondasi,lanjut');
  k = await klik('.jl-tautan');
  const katalog = await p.evaluate(() => document.querySelectorAll('#level-list .esa-kat-item').length);
  cek('S24: tautan katalog membuka katalog pelatihan', k.langkah === 'materi' && katalog > 0, `${katalog} pelatihan`);
  cek('alur klik: tanpa galat JavaScript', !galat.length, galat.slice(0, 2).join(' | '));
  await ctx.close();
}
await b.close();

for (const [nama, ok, info] of hasil) console.log(`${ok ? '✓' : '✗'} ${nama}${info && !ok ? ` (${info})` : ''}`);
assert(hasil.every(h => h[1]), 'alur halaman Academy bermasalah');
console.log(`✓ jalur-alur: ${hasil.length} pemeriksaan lulus`);
