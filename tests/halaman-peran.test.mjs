// Halaman peran: kartu Teori dan Praktik di tengah atas (halaman-peran.js/.css).
//   ESA_URL=http://127.0.0.1:8080 node tests/halaman-peran.test.mjs
import assert from 'node:assert/strict';
const BASE = process.env.ESA_URL || process.env.BASE || 'http://127.0.0.1:8080';
const { chromium } = await import(process.env.PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright/index.mjs');
const br = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
const salah = [];
async function halaman(w, h, diam) {
  const c = await br.newContext({ viewport: { width: w, height: h }, reducedMotion: diam ? 'reduce' : 'no-preference' });
  await c.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (r) => r.abort());
  const p = await c.newPage(); p.setDefaultTimeout(20000); p.on('pageerror', (e) => salah.push(e.message));
  await p.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
  await p.waitForFunction(() => window.esaSambut && window.esaPeranJalur && window.esaPustakaGambar && window.esaAdeganBagian && window.esaJalurKe);
  return p;
}
const buka = async (p, t, lv) => { await p.evaluate((i) => openJalur(i), t); await p.waitForFunction((i) => _esaJl.track === i, t); await p.evaluate((l) => { esaSambut.tutup(); esaJalurKe('bagian', { level: l }); }, lv); await p.waitForFunction(() => document.querySelectorAll('.jl-kartu-bagian .adg-benda[data-siap]').length === 2); };

async function ukuran(w, h) {
  const p = await halaman(w, h, true);
  for (const [t, lv] of [['S10', 'P2'], ['S4', 'P2'], ['S18', 'P2'], ['S24', 'L3'], ['S6', 'L5']]) {
    await buka(p, t, lv); await p.waitForTimeout(150);
    const u = await p.evaluate(() => {
      const k = (s) => { const r = document.querySelector(s).getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom, w: r.width }; };
      return { kartu: [...document.querySelectorAll('.jl-kartu-bagian')].map((e) => e.dataset.bagian + ':' + !!e.querySelector('.jl-adegan svg')).join(), panggung: k('.jl-panggung'), judul: k('.jl-salin h1'), pilihan: k('.jl-pilihan'), teori: k('[data-bagian="teori"]'), adegan: k('.jl-adegan'),
        kembali: k('.jl-salin>.jl-kembali'), info: k('.jl-salin>.esa-info'), geser: document.documentElement.scrollWidth - innerWidth, proyek: /proyek akhir/i.test(document.querySelector('#level-list').textContent), meluber: [...document.querySelectorAll('.jl-kartu-bagian .jl-nama,.jl-kartu-bagian .jl-desc,.jl-kartu-bagian .jl-meta')].filter((e) => e.scrollWidth > e.clientWidth + 1).length };
    });
    const di = `${w}x${h} ${t}`;
    assert.equal(u.kartu, 'teori:true,praktik:true', di); assert.equal(u.proyek, false, di + ': Proyek akhir sudah dihapus');
    assert.ok(Math.abs(u.pilihan.l + u.pilihan.r - u.panggung.l - u.panggung.r) <= 3, di + ': kartu di tengah');
    assert.ok(u.teori.t >= u.judul.b - 1 && u.teori.t - u.judul.b < 90, di + ': kartu tepat di bawah judul ' + Math.round(u.teori.t - u.judul.b));
    assert.ok(u.kembali.r <= u.info.l, di + ': tombol kepala tidak bertumpuk'); assert.ok(u.adegan.b - u.adegan.t >= 54 && u.adegan.w > 200, di + ': adegan terlihat');
    assert.ok(u.geser <= 0 && !u.meluber, di + ': tidak melebar');
  }
  await p.context().close();
}
async function gerak() {
  const p = await halaman(1366, 768);
  const cacat = await p.evaluate(async () => {
    await esaPustakaGambar(); const out = [];
    for (const t of Object.keys(ACADEMY_NAMES)) {
      if (!esaPeranJalur(t).length) continue;
      const b = esaAdeganBenda[t];
      if (!b || b[0] === b[1]) { out.push(t + ': benda tidak lengkap'); continue; }
      for (const n of b) if (!esaGambar(n)) out.push(t + ': gambar ' + n + ' tidak ada');
    }
    return out;
  });
  assert.deepEqual(cacat, []);
  await buka(p, 'S10', 'P2');
  const jalan = () => p.evaluate(() => ['teori', 'praktik'].map((b) => document.querySelector(`.jl-kartu-bagian[data-bagian="${b}"] .jl-adegan`).getAnimations({ subtree: true }).filter((a) => a.playState === 'running').length));
  const n = await jalan(); assert.ok(n.every((x) => x >= 8), 'kedua adegan bergerak: ' + n);
  await p.emulateMedia({ reducedMotion: 'reduce' }); await p.waitForTimeout(100);
  assert.deepEqual(await jalan(), [0, 0], 'diam pada kurangi gerakan');
  await p.context().close();
}
async function lulus() {
  const p = await halaman(390, 664, true);
  await p.evaluate(() => { const d = JSON.parse(localStorage.getItem('esa_data_v1') || '{}'); d.modules = d.modules || {}; CURRICULUM.S10.filter((m) => m.level === 'P2').forEach((m) => { d.modules[m.code] = { passed: true, bestScore: 88, attempts: 1 }; }); localStorage.setItem('esa_data_v1', JSON.stringify(d)); });
  await buka(p, 'S10', 'P2');
  await p.waitForSelector('#kl-overlay'); await p.keyboard.press('Escape'); await p.waitForFunction(() => !document.getElementById('kl-overlay'));
  await p.evaluate(() => esaJalurKe('bagian', { level: 'P2' }));
  const r = await p.evaluate(() => { const e = document.querySelector('.jl-salin .kl-lencana.is-lulus').getBoundingClientRect(); return [e.height, e.bottom]; });
  assert.ok(r[0] >= 44 && r[1] < 664, 'lencana sertifikat mudah diketuk di HP: ' + r);
  await p.click('.jl-salin .kl-lencana.is-lulus'); await p.waitForSelector('#kl-overlay');
  await p.context().close();
}
try {
  await Promise.all([gerak(), lulus(), ukuran(1366, 650), ukuran(390, 664)]);
  await Promise.all([ukuran(1280, 720), ukuran(820, 1180), ukuran(320, 568), ukuran(1920, 1080)]);
  assert.deepEqual(salah, [], 'tanpa galat halaman');
  console.log('OK halaman peran: kartu Teori dan Praktik di tengah, adegan bergerak, tanpa Proyek akhir');
} finally { await br.close(); }
