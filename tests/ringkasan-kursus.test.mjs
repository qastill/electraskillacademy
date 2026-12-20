/* Ringkasan kursus baku per peran (layar peran + dialog rincian).
   Jalankan: node tests/ringkasan-kursus.test.mjs  (perlu ESA_URL, mis. http://127.0.0.1:8080)
   - Angka jam = teori (JP × 45 menit) + lab + proyek; minggu = ceil(jam / 5).
   - Laptop: baris fakta tampil (jam, minggu, unit/modul/lab) + tombol.
   - Ponsel: hanya tombol, sebaris dengan "Semua peran", tidak bertumpuk, dan
     layar peran tetap muat satu layar (dijaga juga oleh jalur-alur).
   - Dialog memuat tujuan, prasyarat, jam belajar, cara lulus, dan penafian sertifikat. */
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

// 1. Hitungan murni.
{
  const { ctx, p, errs } = await buka({ viewport: { width: 1280, height: 800 } });
  const r = await p.evaluate(() => esaRingkasanPeran({
    trackId: 'X', levelId: 'P9', akademi: 'Uji', modules: [{ jp: 6 }, { jp: 4 }], labs: [],
    tahap: { id: 'P9', name: 'Peran Uji', jenjang: 'E', proyek: 'Proyek uji.', unit: [{ nama: 'Unit A' }] }, peran: [],
  }));
  // 10 JP × 45 menit = 7,5 jam; proyek jenjang E = 10 jam; total 17,5 jam → 4 minggu (5 jam/minggu).
  cek(r && r.jp === 10 && r.jamTeori === 7.5 && r.jamProyek === 10 && r.jam === 17.5 && r.minggu === 4, 'hitungan jam dan minggu: ' + JSON.stringify(r && { jp: r.jp, jam: r.jam, minggu: r.minggu }));
  cek(esaNull(await p.evaluate(() => esaRingkasanPeran({ tahap: null }))), 'tanpa tahap → null');

  // 2. Laptop: baris fakta lengkap.
  await kePeran(p, 'S1', 'P1');
  const f = await p.evaluate(() => { const el = document.querySelector('.jl-fakta'); return el ? el.innerText : ''; });
  cek(/jam\s+belajar/.test(f) && /minggu/.test(f) && /unit kerja/.test(f) && /Ringkasan kursus/.test(f), 'laptop: baris fakta lengkap: ' + f.replace(/\n/g, ' | '));
  await p.click('.jl-fakta-buka');
  const d = await p.evaluate(() => { const el = document.querySelector('dialog.jl-ringkas[open]'); return el ? el.innerText : ''; });
  for (const k of ['Tujuan', 'Untuk siapa', 'Prasyarat', 'Jam belajar', 'Cara lulus', 'minimal 70', 'bukan sertifikat kompetensi BNSP'])
    cek(d.includes(k) || d.toUpperCase().includes(k.toUpperCase()), `dialog memuat "${k}"`);
  await p.keyboard.press('Escape'); await p.waitForTimeout(200);
  cek(await p.evaluate(() => !document.querySelector('dialog.jl-ringkas[open]')), 'dialog tertutup dengan Escape');
  cek(errs.length === 0, 'laptop tanpa galat: ' + errs.join(' | '));
  await ctx.close();
}

// 3. Ponsel: tombol sebaris dengan "Semua peran", tidak bertumpuk.
for (const nama of ['iPhone 12', 'iPhone SE']) {
  const { ctx, p, errs } = await buka({ ...devices[nama] });
  for (const [t, lv] of [['S1', 'P1'], ['S2', 'P4']]) {
    await kePeran(p, t, lv);
    const g = await p.evaluate(() => {
      const r = (s) => { const e = document.querySelector(s); if (!e) return null; const x = e.getBoundingClientRect(); return { l: x.left, t: x.top, r: x.right, b: x.bottom }; };
      const tampil = [...document.querySelectorAll('.jl-fakta span')].some((s) => s.offsetParent);
      return { btn: r('.jl-fakta-buka'), back: r('.jl-kembali'), vw: innerWidth, tampil };
    });
    cek(g.btn && g.back && Math.abs(g.btn.t - g.back.t) < 2, `${nama} ${t} ${lv}: tombol sebaris dengan "Semua peran"`);
    cek(g.btn && g.back && g.btn.l >= g.back.r + 6 && g.btn.r <= g.vw, `${nama} ${t} ${lv}: tombol tidak bertumpuk dan tidak keluar layar`);
    cek(!g.tampil, `${nama} ${t} ${lv}: teks fakta disembunyikan (ada di dialog)`);
  }
  await p.click('.jl-fakta-buka');
  cek(await p.evaluate(() => { const d = document.querySelector('dialog.jl-ringkas[open]'); return !!d && d.getBoundingClientRect().right <= innerWidth + 1; }), `${nama}: dialog terbuka dan muat lebar layar`);
  cek(errs.length === 0, `${nama} tanpa galat: ` + errs.join(' | '));
  await ctx.close();
}
await b.close();
function esaNull(v) { return v === null; }
console.log(`${gagal ? 'GAGAL' : 'LULUS'} — ${lulus} cek lulus, ${gagal} gagal`);
process.exit(gagal ? 1 : 0);
