/* Ringkasan program per peran, halaman Detail program, dan kolom cari katalog.
   Jalankan: node tests/ringkasan-kursus.test.mjs  (perlu ESA_URL, mis. http://127.0.0.1:8080)
   Spesifikasi baru (menggantikan baris fakta + dialog rincian):
   - Angka jam = teori (JP × 45 menit) + lab + proyek; minggu = ceil(jam / 5).
   - Layar peran hanya memuat tombol "Tentang program". Setelah diklik baru
     tampil Acuan, Metode, Durasi, Sertifikat + tombol "Detail program".
     Label sertifikat jujur: bukan BNSP. Esc atau klik di luar menutupnya.
   - Ponsel: penjelasan muncul sebagai lembar dari bawah, tidak keluar layar.
   - Halaman detail berupa akordeon: satu bagian terbuka, sisanya judul.
   - Halaman detail: situasi → jawaban singkat → hasil kerja → cara kerja
     5 langkah → untuk siapa → acuan → contoh hitung (bertanda Contoh) → FAQ
     → pelatihan terkait. Peran tanpa unit (S6, S24) juga punya halaman ini.
   - Data /data/program-peran.js: semua Academy dan peran terisi, rumus
     contoh cocok dengan hasilnya, tanpa harga.
   - Kolom cari katalog menemukan Academy dan peran, lalu membuka perannya. */
const BASE = process.env.ESA_URL || process.env.BASE;
if (!BASE) { console.log('LEWATI: setel ESA_URL=http://127.0.0.1:8080'); process.exit(0); }
const { chromium, devices } = await import(process.env.PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright/index.mjs');
let gagal = 0, lulus = 0;
const cek = (ok, pesan) => { if (ok) lulus++; else { gagal++; console.error('✗ ' + pesan); } };

const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
async function buka(opsi) {
  const ctx = await b.newContext(opsi);
  await ctx.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (r) => r.abort());
  await ctx.addInitScript(() => { try { localStorage.setItem('esa_logged_in_user', JSON.stringify({ name: 'Uji Ringkasan', email: 'uji-ringkasan@contoh.id', loggedAt: Date.now(), provider: 'manual' })); } catch (e) {} });
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  await p.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
  await p.waitForFunction(() => typeof openJalur === 'function' && typeof esaJalurKe === 'function' && typeof esaRingkasanPeran === 'function', null, { timeout: 30000 });
  return { ctx, p, errs };
}
const kePeran = async (p, t, lv) => { await p.evaluate((t) => openJalur(t), t); await p.waitForTimeout(400); await p.evaluate((lv) => esaJalurKe('bagian', { level: lv }), lv); await p.waitForTimeout(600); };
const bukaInfo = async (p) => { if (!(await p.evaluate(() => document.querySelector('.jl-program').open))) await p.click('.jl-program > summary'); await p.waitForSelector('.jl-program-buka', { state: 'visible' }); };
const keDetail = async (p) => { await bukaInfo(p); await p.click('.jl-program-buka'); await p.waitForFunction(() => document.querySelectorAll('.jl-dsec').length >= 8, null, { timeout: 15000 }); };

// 1. Hitungan murni + data program.
{
  const { ctx, p, errs } = await buka({ viewport: { width: 1280, height: 800 } });
  const r = await p.evaluate(() => esaRingkasanPeran({
    trackId: 'X', levelId: 'P9', akademi: 'Uji', modules: [{ jp: 6 }, { jp: 4 }], labs: [],
    tahap: { id: 'P9', name: 'Peran Uji', jenjang: 'E', proyek: 'Proyek uji.', unit: [{ nama: 'Unit A' }] }, peran: [],
  }));
  // 10 JP × 45 menit = 7,5 jam; proyek jenjang E = 10 jam; total 17,5 jam → 4 minggu (5 jam/minggu).
  cek(r && r.jp === 10 && r.jamTeori === 7.5 && r.jamProyek === 10 && r.jam === 17.5 && r.minggu === 4, 'hitungan jam dan minggu: ' + JSON.stringify(r && { jp: r.jp, jam: r.jam, minggu: r.minggu }));
  cek((await p.evaluate(() => esaRingkasanPeran({ tahap: null }))) === null, 'tanpa tahap → null');

  await p.evaluate(() => new Promise((ok) => esaMuatProgram(ok)));
  const masalah = await p.evaluate(() => {
    const P = window.ESA_PROGRAM || {}, A = (window.ESA_KURIKULUM || {}).academy || {}, out = [];
    for (const t of Object.keys(A)) {
      const x = P[t];
      if (!x) { out.push(t + ': tidak ada data'); continue; }
      for (const k of ['situasi', 'jawaban', 'acuanDetail', 'contoh', 'faq', 'terkait', 'hasil']) if (!x[k] || (Array.isArray(x[k]) && !x[k].length)) out.push(`${t}: ${k} kosong`);
      for (const pr of window.esaPeranJalur(t)) if (!(x.hasil[pr.id] || []).length) out.push(`${t} ${pr.id}: hasil kosong`);
      for (const id of x.terkait || []) if (id === t || !A[id]) out.push(`${t}: terkait ${id} tidak sah`);
      const c = x.contoh && x.contoh.cek;
      const v = c ? Function('return (' + c.rumus + ')')() : NaN;
      if (!c || !(Math.abs(v - c.nilai) <= Math.max(0.01 * Math.abs(c.nilai), 0.051))) out.push(`${t}: rumus contoh ${v} ≠ ${c && c.nilai}`);
      if (/Rp\s?\d/.test(JSON.stringify(x))) out.push(`${t}: memuat harga`);
    }
    return out;
  });
  cek(masalah.length === 0, 'data program lengkap dan konsisten: ' + masalah.join(' | '));

  // 2. Laptop: penjelasan program tertutup dulu, tampil setelah diklik.
  await kePeran(p, 'S1', 'P1');
  const isiTampil = () => p.evaluate(() => { const g = document.querySelector('.jl-program-grid'); return !!g && g.checkVisibility(); });
  cek(!(await isiTampil()), 'penjelasan program tertutup sebelum diklik');
  await bukaInfo(p);
  await p.keyboard.press('Escape');
  cek(!(await isiTampil()), 'Esc menutup penjelasan');
  await bukaInfo(p);
  await p.mouse.click(5, 5);
  cek(!(await isiTampil()), 'klik di luar menutup penjelasan');
  await bukaInfo(p);
  const f = await p.evaluate(() => { const el = document.querySelector('.jl-program'); return el ? el.innerText : ''; });
  for (const k of ['ACUAN', 'METODE', 'DURASI', 'SERTIFIKAT', 'SKKNI 304/2019', 'jam', 'minggu', 'bukan BNSP', 'Detail program'])
    cek(f.toUpperCase().includes(k.toUpperCase()), `kotak program memuat "${k}": ` + f.replace(/\n/g, ' | '));

  // 3. Halaman detail: urutan bagian.
  await keDetail(p);
  const urut = await p.evaluate(() => [...document.querySelectorAll('.jl-dsec h3')].map((h) => h.textContent));
  const harap = ['Ringkasan program', 'Berangkat dari situasi kerja', 'Jawaban singkat', 'Hasil yang bisa dipakai kerja', 'Cara kerja dalam 5 langkah', 'Untuk siapa', 'Acuan yang dipakai', 'Contoh hitung', 'Pertanyaan yang sering muncul', 'Pelatihan terkait'];
  cek(JSON.stringify(urut) === JSON.stringify(harap), 'urutan bagian detail: ' + urut.join(' → '));
  cek(await p.evaluate(() => document.querySelectorAll('.jl-dsec[open]').length) === 1, 'hanya satu bagian detail terbuka di awal');
  await p.click('.jl-dsec:nth-of-type(3) > summary');
  cek(await p.evaluate(() => { const x = [...document.querySelectorAll('.jl-dsec')]; return x[2].open && x.filter((y) => y.open).length === 1; }), 'membuka satu bagian menutup bagian lain');
  // Isi tiap bagian dibaca dalam keadaan terbuka.
  const teksDetail = await p.evaluate(() => { document.querySelectorAll('.jl-dsec').forEach((x) => { x.removeAttribute('name'); x.open = true; }); return document.querySelector('.jl-detail').innerText; });
  const d = await p.evaluate((teks) => ({
    teks,
    langkah: document.querySelectorAll('.jl-langkah li').length,
    contohTanda: (document.querySelector('.jl-contoh-tanda') || {}).textContent || '',
    faq: [...document.querySelectorAll('.jl-faq summary')].map((s) => s.textContent),
    terkait: document.querySelectorAll('.jl-terkait').length,
    hash: location.hash,
  }), teksDetail);
  cek(d.langkah === 5, 'cara kerja 5 langkah: ' + d.langkah);
  cek(/contoh/i.test(d.contohTanda) && d.teks.includes('bukan data proyek nyata'), 'contoh hitung bertanda Contoh dan catatan');
  cek(d.teks.includes('bukan sertifikat kompetensi BNSP') && d.teks.includes('bukan lembaga sertifikasi'), 'penafian sertifikat di detail');
  cek(d.faq.length >= 5 && d.faq.some((q) => /BNSP/.test(q)) && d.faq.some((q) => /70/.test(q)), 'FAQ memuat BNSP dan nilai 70: ' + d.faq.length);
  cek(d.terkait >= 2, 'pelatihan terkait: ' + d.terkait);
  await p.click('.jl-faq summary');
  cek(await p.evaluate(() => document.querySelector('.jl-faq').open), 'FAQ bisa dibuka');
  // Klik peran terkait di Academy yang sama → layar peran itu.
  const tujuan = await p.evaluate(() => { const bt = [...document.querySelectorAll('.jl-terkait')].find((x) => /esaJalurKe/.test(x.getAttribute('onclick'))); const m = bt && bt.getAttribute('onclick').match(/level:'(\w+)'/); if (bt) bt.click(); return m && m[1]; });
  await p.waitForTimeout(500);
  cek(tujuan && await p.evaluate((lv) => _esaJl.langkah === 'bagian' && _esaActiveLevel === lv && !!document.querySelector('.jl-program'), tujuan), 'peran terkait membuka layar peran ' + tujuan);
  // Kembali dari detail ke layar peran.
  await keDetail(p);
  await p.click('.jl-kepala .jl-kembali'); await p.waitForTimeout(400);
  cek(await p.evaluate(() => _esaJl.langkah === 'bagian' && !!document.querySelector('.jl-program')), 'tombol kembali di detail → layar peran');
  // Academy terkait → Academy lain.
  await keDetail(p);
  const lain = await p.evaluate(() => { const bt = [...document.querySelectorAll('.jl-terkait')].find((x) => /openJalur/.test(x.getAttribute('onclick'))); const m = bt && bt.getAttribute('onclick').match(/openJalur\('(\w+)'/); if (bt) bt.click(); return m && m[1]; });
  await p.waitForTimeout(900);
  cek(lain && await p.evaluate((t) => currentTrackId === t, lain), 'Academy terkait membuka ' + lain);

  // 4. Peran tanpa unit (S6 dan S24) tetap punya ringkasan + detail.
  for (const [t, lv] of [['S6', 'L4'], ['S24', 'L3']]) {
    await kePeran(p, t, lv);
    cek(await p.evaluate(() => !!document.querySelector('.jl-program-buka')), `${t} ${lv}: kotak ringkasan program ada`);
    await keDetail(p);
    const n = await p.evaluate(() => [document.querySelectorAll('.jl-dsec').length, (document.querySelector('.jl-detail') || {}).innerText || '']);
    cek(n[0] >= 9 && /Hasil yang bisa dipakai kerja/i.test(n[1]), `${t} ${lv}: halaman detail lengkap (${n[0]} bagian)`);
  }
  cek(errs.length === 0, 'laptop tanpa galat: ' + errs.join(' | '));
  await ctx.close();
}

// 5. Kolom cari katalog.
{
  const { ctx, p, errs } = await buka({ viewport: { width: 1280, height: 800 } });
  await p.waitForFunction(() => typeof esaLobbyCari === 'function', null, { timeout: 15000 });
  await p.evaluate(() => document.querySelector('.academy-picker').scrollIntoView());
  await p.fill('#academy-q', 'surya');
  await p.waitForTimeout(200);
  const h = await p.evaluate(() => ({
    item: [...document.querySelectorAll('.academy-hasil-item')].map((x) => x.innerText.replace(/\n/g, ' ')),
    kartuTampil: !!document.querySelector('#academy-choices').offsetParent,
  }));
  cek(h.item.some((x) => /Solar Academy/.test(x)), 'cari "surya" menemukan Solar Academy: ' + h.item.slice(0, 4).join(' | '));
  cek(!h.kartuTampil, 'kartu kategori disembunyikan saat mencari');
  await p.fill('#academy-q', 'qwxz tidak ada');
  cek(/Tidak ada yang cocok/.test(await p.innerText('#academy-hasil')), 'pesan bila tidak ada hasil');
  await p.fill('#academy-q', 'perancang plts');
  await p.waitForTimeout(200);
  await p.click('.academy-hasil-item.is-peran');
  await p.waitForFunction(() => window._esaJl && _esaJl.langkah === 'bagian' && currentTrackId === 'S10', null, { timeout: 20000 });
  cek(await p.evaluate(() => /Perancang PLTS/.test(document.querySelector('.jl-salin h1').textContent)), 'hasil peran membuka layar peran Perancang PLTS');
  await p.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
  await p.waitForFunction(() => typeof esaLobbyCari === 'function', null, { timeout: 15000 });
  await p.fill('#academy-q', 'audit');
  await p.press('#academy-q', 'Escape');
  cek(await p.evaluate(() => document.querySelector('#academy-q').value === '' && document.querySelector('#academy-hasil').hidden && !!document.querySelector('#academy-choices').offsetParent), 'Escape mengosongkan pencarian dan memulihkan kategori');
  cek(errs.length === 0, 'cari tanpa galat: ' + errs.join(' | '));
  await ctx.close();
}

// 6. Ponsel: penjelasan jadi lembar dari bawah layar; detail muat lebar.
for (const nama of ['iPhone 12', 'iPhone SE']) {
  const { ctx, p, errs } = await buka({ ...devices[nama] });
  for (const [t, lv] of [['S1', 'P1'], ['S2', 'P4']]) {
    await kePeran(p, t, lv);
    const tutup = await p.evaluate(() => { const g = document.querySelector('.jl-program-grid'); return !!g && !g.checkVisibility(); });
    cek(tutup, `${nama} ${t} ${lv}: penjelasan tertutup sebelum diklik`);
    await bukaInfo(p); await p.waitForTimeout(300);
    const g = await p.evaluate(() => {
      const r = (s) => { const x = document.querySelector(s).getBoundingClientRect(); return { l: x.left, t: x.top, r: x.right, b: x.bottom }; };
      const x = r('.jl-program-buka'), el = document.elementFromPoint((x.l + x.r) / 2, (x.t + x.b) / 2);
      return { isi: r('.jl-program .esa-info-isi'), btn: x, vw: innerWidth, vh: innerHeight, bebas: !!el && !!el.closest('.jl-program-buka') };
    });
    cek(g.isi.l >= -1 && g.isi.r <= g.vw + 1 && Math.abs(g.isi.b - g.vh) <= 2 && g.isi.t >= 0, `${nama} ${t} ${lv}: lembar penjelasan menempel di bawah layar: ` + JSON.stringify(g));
    cek(g.bebas && g.btn.b <= g.vh, `${nama} ${t} ${lv}: tombol "Detail program" bisa diketuk`);
  }
  await keDetail(p);
  cek(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${nama}: halaman detail tanpa geser ke samping`);
  cek(errs.length === 0, `${nama} tanpa galat: ` + errs.join(' | '));
  await ctx.close();
}
await b.close();
console.log(`${gagal ? 'GAGAL' : 'LULUS'} — ${lulus} cek lulus, ${gagal} gagal`);
process.exit(gagal ? 1 : 0);
