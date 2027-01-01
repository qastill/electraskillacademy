// Alur halaman Academy satu layar per langkah (butuh server statis + Chromium).
//   python3 -m http.server 8080 &
//   ESA_URL=http://127.0.0.1:8080 node tests/jalur-alur.test.mjs
//
// Halaman Academy dulu memuat sambutan, pilihan skema, daftar modul, dan lab
// sekaligus, sehingga peserta harus menggulir jauh. Sekarang tiap langkah
// hanya berisi satu keputusan dan muat satu layar. Sejak kurikulum per peran
// (kurikulum-peran.js) semua Academy memakai alur yang sama:
//   layar pertama : peran/skema/paket saja + pie "Menuju Ahli"
//   peran         : Teori / Praktik / Proyek akhir + pie progres → materi
// Tidak ada tahap bersama (Fondasi & Keselamatan, Lanjutan) dan tidak ada
// kartu Sertifikasi. Modul opsional (Bekal dasar, Pendalaman, Kit profesi)
// disembunyikan, jadi halaman Teori hanya berisi modul unit kerja.
// Yang dijaga:
//   1. di setiap Academy, SEMUA layar pilihan (layar pertama dan
//      Teori/Praktik tiap peran) muat di layar desktop, laptop pendek, dan
//      ponsel, tanpa overflow horizontal, tidak memuat modul atau lab, dan
//      menampilkan pie chart progres;
//   2. alur S6 lewat klik: skema → Teori/Praktik → lab khusus skema itu,
//      sakelar ke Teori, tombol kembali, dan breadcrumb;
//   3. alur peran kerja (S1): peran → Teori per unit kerja dengan bagian
//      opsional, Praktik, Proyek akhir berubrik; kembali;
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
    // Modul unit kerja saja; modul di bagian opsional dihitung terpisah.
    modul: [...list.querySelectorAll('.crs-card, .module-card')].filter(k => !k.closest('.esa-ops')).length,
    ops: [...list.querySelectorAll('.esa-ops')].map(d => ({ id: d.dataset.ops, n: d.querySelectorAll('.crs-card, .module-card').length, buka: d.open, tanda: (d.querySelector('.esa-ops-tanda') || {}).textContent || '' })),
    kode: [...list.querySelectorAll('.crs-card, .module-card')].map(k => (k.textContent.match(/\d[A-Z]?\.\d{2}/) || [''])[0]),
    pie: [...list.querySelectorAll('.jl-kartu-bagian .jl-pie')].map(e => e.getAttribute('aria-label')),
    ahli: (list.querySelector('.jl-ahli .jl-pie') || { getAttribute: () => '' }).getAttribute('aria-label'),
    sakelar: [...list.querySelectorAll('.jl-sakelar button')].map(x => x.textContent.trim()),
    lab: list.querySelectorAll('.prak-card').length,
    skema: list.querySelectorAll('.jl-kartu-skema:not([data-grup])').length,
    grup: [...list.querySelectorAll('.jl-kartu-skema[data-grup]')].map(k => k.dataset.grup),
    unit: list.querySelectorAll('.esa-unit').length,
    rubrik: list.querySelectorAll('.proyek-rubrik input').length,
    lencana: (list.querySelector('.journey-kicker') || {}).innerText || '',
    bagian: [...list.querySelectorAll('.jl-kartu-bagian')].map(k => k.dataset.bagian),
    tahap: list.querySelectorAll('.jl-kartu-tahap').length,
    // Lab utama skema/peran saja; kartu pengayaan (tidak wajib) dihitung terpisah.
    labIds: [...list.querySelectorAll('.prak-card:not(.prak-card-pengayaan)')].map(k => k.dataset.lab),
    pengayaanIds: [...list.querySelectorAll('.prak-card-pengayaan')].map(k => k.dataset.lab),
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
    // Layar pertama dan layar Teori/Praktik setiap peran.
    const tahap = await p.evaluate(t => (esaTahapJalur(t) || []).map(s => ({ id: s.id, jenis: s.jenis })), t);
    if (!tahap.length) { gagal.push(`${t}: tidak memakai kurikulum per peran`); continue; }
    const peran = tahap.filter(s => s.jenis === 'peran');
    if (tahap.some(s => s.jenis !== 'peran' && s.jenis !== 'opsional')) gagal.push(`${t}: masih punya tahap bersama`);
    const langkah = [[null], ...peran.map(s => ['bagian', { level: s.id }])];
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
      if (k.grup.length) salah.push(`masih ada kartu grup ${k.grup}`);
      // Layar pertama: hanya kartu peran. Layar peran: satu pie per kartu bagian, tanpa kartu Sertifikasi.
      if (!lk && k.skema !== peran.length) salah.push(`${k.skema} kartu untuk ${peran.length} peran`);
      if (lk && (k.bagian.includes('uji') || k.pie.length !== k.bagian.length)) salah.push(`bagian ${k.bagian} dengan ${k.pie.length} pie`);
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
  // Klik peran/skema memutar slide sambutan yang menunggu dibaca; peserta menekan Lewati.
  const klik = async sel => { await p.click(sel); await p.waitForTimeout(250); await p.evaluate(() => document.querySelector('.smb-lewati')?.click()); await p.waitForFunction(() => !document.querySelector('.smb')); return keadaan(p); };

  await p.evaluate(() => openJalur('S6')); await p.waitForTimeout(200);
  let k = await keadaan(p);
  cek('S6: layar pertama berisi tiga skema saja', k.langkah === 'pilih' && k.skema === 3 && k.grup.length === 0, JSON.stringify({ langkah: k.langkah, skema: k.skema, grup: k.grup }));
  k = await klik('.jl-kartu-skema[data-level="L3"]');
  cek('S6: pilih Manajer Energi → Teori, Praktik, dan pie keduanya', k.langkah === 'bagian' && k.bagian.join() === 'teori,praktik' && /MANAJER ENERGI/i.test(k.bc) && k.pie.length === 2 && /^Teori: 0%/.test(k.pie[0]) && /^Praktik: 0%/.test(k.pie[1]), JSON.stringify({ bc: k.bc, pie: k.pie }));
  k = await klik('.jl-kartu-bagian[data-bagian="praktik"]');
  cek('S6 Manajer Energi · Praktik: hanya lab skema ini', k.langkah === 'materi' && k.labIds.join() === 'manajer-energi,lighting-retrofit', k.labIds.join());
  cek('S6 Manajer Energi · Praktik: pengayaan terpisah dan tidak mengulang lab skema', k.pengayaanIds.length > 0 && !k.pengayaanIds.some(x => k.labIds.includes(x)), k.pengayaanIds.join());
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
  const peranS1 = await p.evaluate(() => esaTahapJalur('S1').filter(s => s.jenis === 'peran').map(s => ({ id: s.id, unit: s.unit.length, rubrik: s.unit.filter(u => !u.diLuarRubrik).length + 2, modul: CURRICULUM.S1.filter(m => m.level === s.id).length })));
  cek('S1: layar pertama tiga peran kerja saja, dengan pie Menuju Ahli', k.langkah === 'pilih' && k.skema === peranS1.length && peranS1.length === 3 && k.grup.length === 0 && /3 PERAN KERJA/.test(k.lencana) && /^Menuju Ahli: 0%, 0 dari 3 peran lulus$/.test(k.ahli), JSON.stringify({ skema: k.skema, grup: k.grup, lencana: k.lencana, ahli: k.ahli }));
  const P1 = peranS1[0];
  k = await klik(`.jl-kartu-skema[data-level="${P1.id}"]`);
  cek('S1: pilih peran → Teori, Praktik, Proyek akhir, tanpa kartu Sertifikasi', k.langkah === 'bagian' && k.bagian.join() === 'teori,praktik,proyek', k.bagian.join());
  cek('S1: tiga pie progres (Teori, Praktik, Proyek akhir) mulai dari 0%', k.pie.length === 3 && k.pie.map(x => x.split(':')[0]).join() === 'Teori,Praktik,Proyek akhir' && k.pie.every(x => /: 0%/.test(x)), JSON.stringify(k.pie));
  k = await klik('.jl-kartu-bagian[data-bagian="teori"]');
  cek('S1: Teori peran → modul dikelompokkan per unit kerja', k.langkah === 'materi' && k.modul === P1.modul && k.unit === P1.unit && k.lab === 0, `${k.modul}/${P1.modul} modul, ${k.unit}/${P1.unit} unit`);
  cek('S1: Teori hanya berisi modul unit kerja, tanpa bagian opsional', k.ops.length === 0 && k.kode.filter(Boolean).length === P1.modul, JSON.stringify({ ops: k.ops, kode: k.kode.length }));
  cek('S1: sakelar hanya Teori, Praktik, Proyek', k.sakelar.join() === 'Teori,Praktik,Proyek', k.sakelar.join());
  // Modul dari fondasi lama yang dipakai peran ini dibuka sebagai modul peran.
  await p.evaluate(() => openModul('1.18', 'S1', 'P1')); await p.waitForTimeout(500);
  const pinjam = await p.evaluate(() => ({ tampil: document.getElementById('view-modul').classList.contains('active'), jejak: document.getElementById('modul-breadcrumb').innerText.replace(/\s+/g, ' ') }));
  cek('S1: modul fondasi lama terbuka dan jejaknya menyebut nama peran', pinjam.tampil && /Teknisi Instalasi Bangunan/i.test(pinjam.jejak), JSON.stringify(pinjam));
  // K3 dasar dipakai dua peran di Industrial Academy: jejaknya ikut peran yang dibuka.
  for (const [lv, nama] of [['P1', 'Teknisi Listrik Industri'], ['P4', 'Teknisi Listrik Industri Otomasi']]) {
    await p.evaluate((l) => openModul('1.09', 'S2', l), lv); await p.waitForTimeout(300);
    const jejak = await p.evaluate(() => document.getElementById('modul-breadcrumb').innerText.replace(/\s+/g, ' ').trim().toUpperCase());
    cek(`S2 ${lv}: modul K3 1.09 terbuka sebagai modul "${nama}"`, lv === 'P4' ? jejak.includes(nama.toUpperCase()) : jejak.includes(nama.toUpperCase()) && !jejak.includes('OTOMASI'), jejak);
  }
  await p.evaluate(() => openJalur('S1', { pertahankan: true })); await p.waitForTimeout(200);
  k = await keadaan(p);
  cek('S1: kembali dari modul tetap di Teori peran', k.langkah === 'materi' && k.unit === P1.unit);
  k = await klik('.jl-kepala .jl-kembali');
  cek('S1: kembali ke pilihan Teori/Praktik/Proyek', k.langkah === 'bagian');
  k = await klik('.jl-kartu-bagian[data-bagian="praktik"]');
  cek('S1: Praktik peran berisi lab peran itu', k.langkah === 'materi' && k.lab > 0 && k.modul === 0, `${k.lab} lab`);
  k = await klik('.jl-sakelar button:nth-child(3)');
  cek('S1: sakelar Proyek membuka rubrik (satu kriteria per unit kerja bidang + dua umum)', k.langkah === 'materi' && k.rubrik === P1.rubrik && k.modul === 0 && k.lab === 0, `${k.rubrik} kriteria`);
  k = await klik('#jalur-bc-name');
  cek('S1: breadcrumb nama Academy kembali ke layar peran', k.langkah === 'pilih' && k.skema === 3);

  await p.evaluate(() => openJalur('S24')); await p.waitForTimeout(200);
  k = await keadaan(p);
  cek('S24: empat paket saja di layar pertama', k.langkah === 'pilih' && k.skema === 4 && k.grup.length === 0);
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
