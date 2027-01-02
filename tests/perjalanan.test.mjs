// Perjalanan alur kerja tiap Academy (perjalanan.js, data/perjalanan.js).
//
//   ESA_URL=http://127.0.0.1:8080 node tests/perjalanan.test.mjs
//
//   1. Data: 24 Academy, masing-masing enam titik; bendanya ada di pustaka gambar,
//      kode modulnya memang milik Academy itu, teksnya wajar panjangnya.
//   2. Semua titik di semua Academy muat di layar: balon, gambar, dan labelnya tidak
//      saling menutup, dari laptop sampai HP kecil dan HP dimiringkan.
//   3. Beranda tidak memuat satu pun berkasnya.
//   4. Alurnya maju sendiri dan menunggu ucapan selesai; berhenti begitu peserta
//      menggulir; bisa mundur, dilompati, dilewati, dijeda, dan diputar ulang.
//   5. Tanpa gerak (prefers-reduced-motion) tidak maju sendiri. Berkas gagal dimuat:
//      sambutan biasa menggantikannya.
import assert from 'node:assert/strict';

const BASE = process.env.ESA_URL || process.env.BASE || 'http://127.0.0.1:8080';
const { chromium } = await import(process.env.PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright/index.mjs');
const br = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
const salah = [];
async function halaman(opsi, { suara, putus } = {}) {
  const c = await br.newContext(opsi);
  if (suara) await c.addInitScript((lama) => {
    const v = { lang: 'id-ID', name: 'Suara id', localService: true }, diri = { speaking: false, pending: false, paused: false, getVoices: () => [v], addEventListener() {}, removeEventListener() {}, pause() {}, resume() {}, cancel() { clearTimeout(diri.j); const u = diri.u; diri.u = null; diri.speaking = false; if (u && u.onerror) u.onerror({ error: 'interrupted' }); }, speak(u) { window.__ucap.push(u.text); diri.u = u; diri.speaking = true; setTimeout(() => u.onstart && u.onstart({}), 5); diri.j = setTimeout(() => { diri.u = null; diri.speaking = false; if (u.onend) u.onend({}); }, lama); } };
    window.__ucap = []; Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: diri });
    window.SpeechSynthesisUtterance = function (t) { this.text = t; };
  }, suara);
  await c.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (r) => r.abort());
  if (putus) await c.route('**/data/perjalanan.js*', (r) => r.abort());
  const p = await c.newPage(); p.setDefaultTimeout(20000); p.minta = [];
  p.on('pageerror', (e) => salah.push(e.message)); p.on('request', (r) => p.minta.push(new URL(r.url()).pathname));
  await p.goto(BASE + '/', { waitUntil: 'domcontentloaded' }); await p.waitForFunction(() => window.esaSambut && window.esaKarakter && window.esaLobbySelect && window.esaPeranJalur);
  return p;
}
const keadaan = (p) => p.evaluate(() => { const a = esaSambut.alur(); if (!a) return null; const k = a.keadaan(); return { titik: k.titik, pos: k.pos, jalan: k.jalan, geser: k.geser }; });
const buka = (p, t) => p.evaluate((i) => { esaLobbySelect(i); document.getElementById('academy-enter').click(); }, t);
const tiba = (p, n) => p.waitForFunction((i) => { const a = window.esaSambut.alur(); if (!a) return false; const k = a.keadaan(); return k.titik === i && !k.geser && Math.abs(k.pos - i) < .02; }, n);
const tutup = (p) => p.waitForFunction(() => !document.querySelector('.smb'));

async function data() {
  const p = await halaman({ viewport: { width: 1280, height: 720 } });
  assert.deepEqual(p.minta.filter((x) => /perjalanan/.test(x)), [], 'beranda tidak memuat perjalanan');
  await buka(p, 'S1'); await p.waitForFunction(() => esaSambut.alur());
  const r = await p.evaluate(() => {
    const L = esaPerjalananGambar(document.createElement('canvas').getContext('2d')), A = Object.keys(ESA_PERJALANAN), out = [], n = (s) => s.trim().split(/\s+/).length, lihat = {};
    for (const t of A) {
      const D = ESA_PERJALANAN[t], milik = new Set(CURRICULUM[t].map((m) => m.code)), sudah = new Set(), cacat = (x) => out.push(t + ': ' + x);
      if (D.titik.length !== 6) cacat('jumlah titik'); if (D.ukur.length !== 2) cacat('ukur'); if (!/^dari .+ sampai /.test(D.judul)) cacat('judul');
      D.titik.forEach((q, i) => {
        const di = (x) => cacat(i + 1 + ' ' + q.n + ': ' + x), nt = n(q.t), nb = n(q.b), teks = [q.n, q.t, q.b, ...q.v, ...q.g.map((g) => g[1]).filter(Boolean)].join(' | ');
        if (nt < 16 || nt > 40) di('panjang penjelasan ' + nt); if (nb < 6 || nb > 20) di('panjang pelajaran ' + nb); if (!/[.?]$/.test(q.t) || !/\.$/.test(q.b)) di('tanda baca');
        if (/[—–→](?!\d)|\*\*|undefined|  /.test(teks)) di('tanda yang tidak dipakai');
        if (!q.k.length) di('tanpa modul'); q.k.forEach((k) => { if (!milik.has(k)) di('modul bukan milik Academy ini: ' + k); if (sudah.has(k)) di('modul dobel: ' + k); sudah.add(k); });
        if (q.v.length !== 2 || q.v.some((v) => !v || v.length > 30)) di('isi ukur'); if (!q.g.some((g) => g[1])) di('tanpa label');
        q.g.forEach((g) => { if (!L.O[g[0]]) di('benda ' + g[0]); if (g[1].length > 26) di('label panjang ' + g[1]); });
        if (i && !q.h) di('tanpa sambungan'); if (lihat[q.t]) di('teks sama dengan ' + lihat[q.t]); lihat[q.t] = t;
      });
      try { const W = esaPerjalanan.susun(D, L); W.titik.forEach((q, i) => { if (!(q.s > (i ? W.titik[i - 1].s : 0))) cacat('aliran berhenti di titik ' + (i + 1)); }); if (W.jalur.some((q) => !Number.isFinite(q.x + q.y + q.s))) cacat('jalur rusak'); } catch (e) { cacat(e.message); }
    }
    return { A, out, semua: Object.keys(ACADEMY_NAMES) };
  });
  assert.deepEqual(r.out, []); assert.equal(r.A.length, 24); assert.deepEqual(r.A.slice().sort(), r.semua.sort());
  await p.context().close();
}

async function muat(w, h, daftar) {
  const hp = w < 700 || h < 450;
  const p = await halaman({ viewport: { width: w, height: h }, hasTouch: hp, isMobile: hp, reducedMotion: 'reduce' }, { suara: 20 });
  const cacat = [];
  for (const t of daftar) {
    await p.evaluate((i) => { openJalur(i); esaSambut.academy(i, null, true); }, t); await p.waitForFunction(() => esaSambut.alur());
    for (let i = 0; i <= 6; i++) {
      await p.evaluate((n) => esaSambut.alur().ke(n, true), i); await tiba(p, i); await p.evaluate(() => new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok))));
      cacat.push(...await p.evaluate(([di, i]) => {
        const out = [], K = (e) => { const r = e.getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom }; }, kena = (a, b) => a.l < b.r - 1 && b.l < a.r - 1 && a.t < b.b - 1 && b.t < a.b - 1;
        const el = document.querySelector('.pjl'), bal = K(el.querySelector('.pjl-balon')), a = esaSambut.alur().keadaan(), kaki = [...el.querySelectorAll('.smb-kaki button')].map(K), tmb = [...el.querySelectorAll('.pmd-suara,.pjl-jeda')].filter((e) => e.offsetWidth).map(K);
        const uk = i ? [...el.querySelectorAll(".pjl-ukur div")].filter((e) => e.offsetWidth).map(K) : [], L = (a.label || []).map(([x, y, w]) => ({ l: x - w / 2, r: x + w / 2, t: y - 11, b: y + 11 }));
        if (bal.t < 0 || bal.l < 0 || bal.r > innerWidth || bal.b > innerHeight) out.push('balon keluar layar ' + JSON.stringify(bal));
        if (kaki.concat(tmb).some((q) => kena(q, bal))) out.push('balon menutup tombol'); if (tmb.some((q) => uk.some((u) => kena(u, q)))) out.push('tombol menutup ukur'); if (uk.some((u) => kena(u, bal))) out.push('balon menutup ukur');
        if (kaki.some((q) => q.r > innerWidth + 1 || q.b > innerHeight + 1)) out.push('tombol keluar layar'); if (a.area.y2 - a.area.y1 < (innerHeight < 450 ? 180 : 130)) out.push('ruang gambar sempit ' + Math.round(a.area.y2 - a.area.y1));
        if (i && !L.length) out.push('tanpa label'); L.forEach((q, k) => { if (q.l < 0 || q.r > innerWidth || q.t < 0) out.push('label keluar'); if (kena(q, bal)) out.push('label di balik balon'); if (uk.concat(tmb).some((u) => kena(u, q))) out.push('label menimpa ukur'); if (L.some((z, m) => m > k && kena(z, q))) out.push('label bertumpuk'); });
        const px = el.querySelector('canvas').getContext('2d').getImageData(0, 0, 4, 4).data; if (px[3] !== 255) out.push('kanvas kosong');
        return out.map((x) => di + ' titik ' + i + ': ' + x);
      }, [`${w}x${h} ${t}`, i]));
    }
    await p.keyboard.press('Escape'); await tutup(p);
  }
  assert.deepEqual(cacat, []); await p.context().close();
}

async function alur() {
  // Dengan suara: maju begitu ucapannya selesai, sampai titik terakhir lalu menunggu.
  const p = await halaman({ viewport: { width: 1366, height: 768 } }, { suara: 120 });
  await buka(p, 'S3'); await p.waitForFunction(() => esaSambut.alur());
  assert.match(await p.textContent('.pjl-balon'), /^Halo, selamat datang di Distribution Academy! ?Listrik dari gardu/);
  await tiba(p, 1); await tiba(p, 2);
  assert.match(await p.textContent('.pjl-balon'), /2 dari 6.*Jaringan 20 kV.*Yang kamu pelajari.*Dipakai oleh Teknisi Jaringan Distribusi/);
  // Menggulir menghentikan putaran otomatis; posisinya mengikuti gulir.
  await p.mouse.move(900, 400); await p.mouse.wheel(0, 30); await p.waitForFunction(() => !esaSambut.alur().keadaan().jalan);
  const u = await p.evaluate(() => __ucap.length); await p.waitForTimeout(1600); assert.ok((await keadaan(p)).titik <= 2, 'berhenti setelah digulir'); assert.ok(await p.evaluate(() => __ucap.length) <= u + 1);
  await p.evaluate(() => { const g = document.querySelector('.pjl-gulir'); g.scrollTop = (g.scrollHeight - g.clientHeight) * 4 / 6; }); await tiba(p, 4); assert.match(await p.textContent('.pjl-balon h2'), /Sampai di rumah/);
  await p.keyboard.press('ArrowLeft'); await tiba(p, 3); await p.click('.pjl-titik [data-ke="5"]'); await tiba(p, 5); assert.equal(await p.getAttribute('.pjl-titik [data-ke="5"]', 'aria-current'), 'step');
  // Diputar lagi: lanjut sampai titik terakhir, lalu menunggu peserta.
  await p.click('.pjl-jeda'); await tiba(p, 6); await p.waitForTimeout(1500); assert.equal((await keadaan(p)).titik, 6); assert.match(await p.textContent('.smb-lanjut'), /Lihat isi belajar/);
  assert.ok((await p.evaluate(() => __ucap)).some((x) => /^Pusat kendali dan rencana\. .+ Di sini kamu belajar memakai SCADA/.test(x)));
  await p.click('.smb-lanjut'); await p.waitForSelector('.smb.is-rinci'); await p.waitForFunction(() => document.querySelectorAll('.smb').length === 1); assert.equal(await p.$('.pjl'), null);
  await p.keyboard.press('Escape'); await tutup(p); assert.equal(await p.evaluate(() => _esaJl.langkah), 'pilih');
  // Kunjungan berikutnya: slide singkat, dengan tombol untuk memutarnya lagi.
  await p.reload({ waitUntil: 'domcontentloaded' }); await p.waitForFunction(() => window.esaSambut && window.esaKarakter && window.esaPeranJalur && window.esaLobbySelect); await buka(p, 'S3'); await p.waitForSelector('.smb');
  assert.equal(await p.$('.pjl'), null); await p.click('.smb-alur'); await p.waitForFunction(() => esaSambut.alur()); assert.equal((await keadaan(p)).titik, 0);
  // Klik gambar maju; klik lagi saat masih berjalan langsung sampai.
  await p.mouse.click(1000, 400); await p.waitForTimeout(150); await p.mouse.click(1000, 400); await tiba(p, 1); await p.click('.smb-lewati'); await tutup(p);
  await p.context().close();
}

async function tenang() {
  const p = await halaman({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, reducedMotion: 'reduce' }, { suara: 30 });
  await buka(p, 'S14'); await p.waitForFunction(() => esaSambut.alur()); await p.waitForTimeout(1800);
  assert.equal((await keadaan(p)).titik, 0, 'tanpa gerak: menunggu peserta'); assert.equal(await p.locator('.pjl-jeda').isVisible(), false);
  for (let i = 0; i < 7; i++) await p.click('.smb-lanjut'); await p.waitForSelector('.smb.is-rinci'); await p.context().close();
  const q = await halaman({ viewport: { width: 1280, height: 720 } }, { putus: true });
  await buka(q, 'S7'); await q.waitForSelector('.smb:not(.pjl) .smb-kalimat'); assert.match(await q.textContent('.smb:not(.pjl) .smb-kalimat'), /^Halo, selamat datang di Power & Renewable Academy/); await q.keyboard.press('Escape'); await tutup(q); await q.context().close();
}

try {
  const S = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => 'S' + (a + i));
  await data();
  await Promise.all([muat(1366, 650, S(1, 12)), muat(1366, 650, S(13, 24)), muat(360, 640, S(1, 12)), muat(360, 640, S(13, 24))]);
  await Promise.all([muat(390, 844, S(1, 24)), muat(844, 390, S(1, 24)), muat(1920, 1080, S(1, 6)), muat(768, 1024, S(7, 12)), alur(), tenang()]);
  assert.deepEqual(salah, []);
  console.log('PASS perjalanan: 24 Academy, 144 titik, 6 ukuran layar');
} finally { await br.close(); }
