// Pemandu dan slide sambutan (pemandu.js).
//
//   ESA_URL=http://127.0.0.1:8080 node tests/pemandu.test.mjs
//
//   1. Klik "Masuk Academy" memutar slide sambutan: halo, yang dipelajari,
//      disiapkan untuk apa, lalu berhenti di pilihan peran dan menunggu.
//   2. Klik peran memutar slide peran; klik Teori satu kalimat.
//   3. Bisa dimajukan, dilewati, ditutup Esc; tidak diulang dalam satu kunjungan,
//      dan jadi satu kalimat pada kunjungan berikutnya.
//   4. Pemandu berbalon kata ada di tiap langkah dan mengulang saat diklik.
//   5. Balonnya dibacakan hanya dengan suara Indonesia, slide menunggu ucapannya
//      selesai, dan tombol suara mematikannya untuk seterusnya.
//   6. Semua Academy dan peran punya teks lengkap; layar tidak bergeser.
import assert from 'node:assert/strict';

const BASE = process.env.ESA_URL || process.env.BASE || 'http://127.0.0.1:8080';
const { chromium } = await import(process.env.PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright/index.mjs');
const br = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
const salah = [];
async function halaman(opsi, masuk, suara) {
  const c = await br.newContext(opsi);
  if (suara) await c.addInitScript(suaraTiruan, suara);
  await c.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (r) => r.abort());
  if (masuk) await c.addInitScript(() => { try { localStorage.setItem('esa_logged_in_user', JSON.stringify({ name: 'Uji Pemandu', email: 'uji-pemandu@contoh.id', loggedAt: Date.now(), provider: 'manual' })); } catch (e) {} });
  const p = await c.newPage();
  p.setDefaultTimeout(20000);
  p.on('pageerror', (e) => salah.push(e.message));
  await siap(p);
  return p;
}
const siap = async (p) => { await p.goto(BASE + '/', { waitUntil: 'domcontentloaded' }); await p.waitForFunction(() => window.esaSambut && window.esaKarakter && window.esaLobbySelect && window.esaPeranJalur); };
const kalimat = (p) => p.evaluate(() => (document.querySelector('.smb-kalimat') || { textContent: '' }).textContent.replace(/\s+/g, ' ').trim());
const balon = (p) => p.evaluate(() => (document.querySelector('.pmd .pmd-balon') || { textContent: '' }).textContent.trim());
const tutup = (p) => p.waitForFunction(() => !document.querySelector('.smb'));
const masukAcademy = async (p, id) => { await p.evaluate((i) => { esaLobbySelect(i); document.getElementById('academy-enter').click(); }, id); };
const klikKartu = (p, sel) => p.evaluate((s) => document.querySelector('#level-list .jl-kartu' + s).click(), sel);

async function alurLengkap() {
  const p = await halaman({ viewport: { width: 1366, height: 768 } }, true);
  // 1. Berjalan sendiri sampai pilihan peran.
  await masukAcademy(p, 'S4');
  await p.waitForSelector('.smb');
  assert.equal(await p.evaluate(() => document.querySelector('.smb').getAttribute('aria-modal')), 'true');
  const terbaca = [];
  for (let i = 0; i < 160 && await p.$('.smb:not(.is-pergi)'); i++) { const k = await kalimat(p); if (k && terbaca.at(-1) !== k) terbaca.push(k); await p.waitForTimeout(150); }
  assert.equal(terbaca.length, 4, 'empat adegan: ' + terbaca.join(' | '));
  assert.match(terbaca[0], /^Halo! Selamat datang di Transmission Academy\.$/);
  assert.match(terbaca[1], /^Di sini kamu akan belajar:.+/);
  assert.match(terbaca[2], /^Kamu disiapkan untuk .+\.$/);
  assert.match(terbaca[3], /pilih peran kerja yang kamu tuju/);
  await tutup(p);
  assert.equal(await p.evaluate(() => _esaJl.langkah), 'pilih', 'menunggu peserta memilih');
  assert.match(await balon(p), /pilih satu peran kerja/);
  await p.waitForTimeout(600);
  assert.equal(await p.evaluate(() => _esaJl.langkah), 'pilih');

  // 2. Peran.
  await klikKartu(p, '[data-level="P1"]');
  await p.waitForSelector('.smb');
  assert.match(await kalimat(p), /Kamu memilih Teknisi Gardu Induk dan Transmisi/);
  assert.ok(await p.$('.smb-foto img'), 'potret peran tampil');
  await p.click('.smb-lanjut');
  assert.match(await kalimat(p), /Di sini kamu akan belajar:.*lagi$/);
  await p.keyboard.press('ArrowRight');
  assert.match(await kalimat(p), /menuntaskan proyek: Laporan pemeliharaan satu bay GI/);
  await p.click('.smb-latar', { position: { x: 20, y: 20 }, force: true });
  assert.match(await kalimat(p), /mulai dari Teori\. Luluskan 13 kuis/);
  await p.click('.smb-lewati'); await tutup(p);
  assert.equal(await p.evaluate(() => _esaJl.langkah), 'bagian');
  assert.match(await balon(p), /Teori/);

  // Teori: satu kalimat, Esc menutup.
  await klikKartu(p, '[data-bagian="teori"]');
  await p.waitForSelector('.smb');
  assert.match(await kalimat(p), /Di Teori, klik satu modul/);
  assert.equal(await p.locator('.smb-titik i').count(), 0);
  await p.keyboard.press('Escape'); await tutup(p);
  assert.ok(await p.$('body > .pmd-dok'), 'pemandu di pojok pada daftar modul');
  assert.match(await balon(p), /Mulai di sini/);

  // 3. Tidak diulang dalam kunjungan yang sama.
  await p.evaluate(() => esaJalurKe('pilih')); await klikKartu(p, '[data-level="P1"]'); await p.waitForTimeout(250);
  assert.equal(await p.$('.smb'), null, 'slide yang sama tidak diulang');
  // Klik pemandu memutar lagi yang lengkap.
  await p.evaluate(() => document.querySelector('.pmd-orang').click());
  assert.match(await kalimat(p), /Kamu memilih/);
  assert.equal(await p.locator('.smb-titik i').count(), 4);
  await p.keyboard.press('Escape'); await tutup(p);

  // 4. Halaman modul: pemandu mengikuti tab.
  await p.evaluate(() => { const m = CURRICULUM.S4.find((x) => x.level === 'P1'); openModul(m.code, 'S4', 'P1'); });
  await p.waitForFunction(() => /video/i.test((document.querySelector('.pmd .pmd-balon') || {}).textContent || ''));
  await p.evaluate(() => document.querySelector('.modul-tab[data-tab="slides"]').click());
  await p.waitForFunction(() => /Baca materinya/.test((document.querySelector('.pmd .pmd-balon') || {}).textContent || ''));
  assert.equal(await p.locator('.pmd').count(), 1);
  await p.evaluate(() => showView('home'));
  assert.equal(await p.evaluate(() => getComputedStyle(document.querySelector('.pmd')).display), 'none', 'pemandu tidak ikut ke beranda');

  // 3b. Kunjungan berikutnya: satu kalimat.
  await siap(p); await masukAcademy(p, 'S4'); await p.waitForSelector('.smb');
  assert.match(await kalimat(p), /^Selamat datang kembali di Transmission Academy!/);
  assert.equal(await p.locator('.smb-titik i').count(), 0);
  await p.keyboard.press('Escape'); await tutup(p);
  await klikKartu(p, '[data-level="P1"]');
  assert.match(await kalimat(p), /Mulai dari Teori/);
  await p.context().close();
}

// Mesin suara tiruan: Chromium uji tidak punya suara. Tiap ucapan "berbunyi" lama ms.
function suaraTiruan({ bahasa, lama }) {
  const suara = bahasa.map((lang) => ({ lang, name: 'Suara ' + lang, default: false }));
  window.__ucap = [];
  let kini = null;
  window.SpeechSynthesisUtterance = function (t) { this.text = t; };
  Object.defineProperty(window, 'speechSynthesis', { value: {
    speaking: false, pending: false, getVoices: () => suara, addEventListener() {},
    speak(u) { this.speaking = true; __ucap.push({ teks: u.text, lang: u.lang, suara: u.voice && u.voice.lang }); setTimeout(() => u.onstart && u.onstart(), 5); kini = { u, jam: setTimeout(() => { this.speaking = false; kini = null; u.onend && u.onend(); }, lama) }; },
    cancel() { this.speaking = false; if (kini) { clearTimeout(kini.jam); const u = kini.u; kini = null; u.onerror && u.onerror({ error: 'canceled' }); } }
  } });
}
async function bersuara() {
  const p = await halaman({ viewport: { width: 1366, height: 768 } }, true, { bahasa: ['en-US', 'id-ID'], lama: 350 });
  await masukAcademy(p, 'S24'); await p.waitForSelector('.smb.is-suara');
  assert.equal(await p.evaluate(() => getComputedStyle(document.querySelector('.smb .pmd-suara')).display), 'grid');
  const t0 = Date.now(); await tutup(p); assert.ok(Date.now() - t0 < 9000, 'adegan maju begitu ucapannya selesai');
  let u = await p.evaluate(() => __ucap);
  assert.equal(u.length, 4, JSON.stringify(u));
  assert.ok(u.every((x) => x.suara === 'id-ID' && x.lang === 'id-ID'), 'selalu suara Indonesia');
  assert.match(u[0].teks, /^Halo! Selamat datang di ISO Management Academy\.$/); assert.match(u[1].teks, /ISO 50001, ISO 55001/);
  // Matikan di halaman peran: tidak ada ucapan baru, juga setelah dimuat ulang.
  await klikKartu(p, '[data-level="L3"]'); await p.waitForSelector('.smb');
  await p.click('.smb > .pmd-suara');
  assert.equal(await p.evaluate(() => document.querySelector('.smb > .pmd-suara').getAttribute('aria-pressed')), 'false');
  assert.ok(await p.$('.smb'), 'tombol suara tidak memajukan slide'); assert.match(await kalimat(p), /Kamu memilih/);
  const n = await p.evaluate(() => __ucap.length);
  await p.keyboard.press('ArrowRight'); await p.keyboard.press('Escape'); await tutup(p);
  await p.evaluate(() => document.querySelector('.pmd-orang').click()); await p.keyboard.press('Escape');
  assert.equal(await p.evaluate(() => __ucap.length), n, 'senyap setelah dimatikan');
  await siap(p); await masukAcademy(p, 'S24'); await p.waitForSelector('.smb'); await p.keyboard.press('Escape'); await tutup(p);
  assert.equal(await p.evaluate(() => __ucap.length), 0, 'pilihan senyap diingat');
  // Nyalakan lagi dari pemandu di halaman: langsung bicara.
  await p.click('.pmd .pmd-suara');
  assert.match(await p.evaluate(() => __ucap.at(-1).teks), /pilih satu paket pelatihan/);
  await p.context().close();

  // Tanpa suara Indonesia: teks saja, tombolnya tidak tampil, slide tetap berjalan.
  const q = await halaman({ viewport: { width: 390, height: 844 } }, true, { bahasa: ['en-US', 'ms-MY'], lama: 300 });
  await masukAcademy(q, 'S4'); await q.waitForSelector('.smb');
  assert.equal(await q.evaluate(() => getComputedStyle(document.querySelector('.smb .pmd-suara')).display), 'none');
  await tutup(q); assert.equal(await q.evaluate(() => __ucap.length), 0);
  await q.context().close();
}

async function semuaTeks(w, h) {
  const p = await halaman({ viewport: { width: w, height: h }, reducedMotion: 'reduce' }, false, { bahasa: ['id-ID'], lama: 50 });
  const cacat = await p.evaluate(() => {
    const out = [];
    const isi = (nama, jalan) => {
      if (!jalan()) { out.push(nama + ': tidak tampil'); return; }
      const teks = [];
      for (let i = 0; i < 6 && esaSambut.aktif(); i++) {
        const k = document.querySelector('.smb-kalimat'), t = k.textContent.replace(/\s+/g, ' ').trim(), r = k.getBoundingClientRect(), kaki = document.querySelector('.smb-kaki').getBoundingClientRect();
        teks.push(t);
        if (/undefined|null|NaN|\*\*|\.\.|: ?\.|untuk \./.test(t) || t.length < 12) out.push(nama + ': ' + t);
        const s = document.querySelector('.smb > .pmd-suara').getBoundingClientRect();
        if (s.left < r.right && s.right > r.left && s.top < r.bottom && s.bottom > r.top) out.push(nama + ': balon menindih tombol suara ' + t.slice(0, 40));
        if (r.top < 0 || r.bottom > kaki.top + 2 || r.right > innerWidth) out.push(nama + ': keluar layar ' + [r.top, r.bottom, kaki.top].map(Math.round) + ' ' + t.slice(0, 60));
        document.querySelector('.smb-lanjut').click();
      }
      if (teks.length !== 4) out.push(nama + ': ' + teks.length + ' adegan');
      if (document.querySelector('.smb')) out.push(nama + ': tidak tertutup');
    };
    let n = 0;
    for (const id of Object.keys(ACADEMY_NAMES)) {
      if (!esaPeranJalur(id).length) continue;
      isi(id, () => esaSambut.academy(id, null, 1)); n++;
      for (const x of esaPeranJalur(id)) { isi(id + ' ' + x.id, () => esaSambut.peran(id, x.id, null, 1)); n++; }
    }
    return { n, out };
  });
  assert.ok(cacat.n > 80, 'semua Academy dan peran diperiksa: ' + cacat.n);
  assert.deepEqual(cacat.out, [], `${w}x${h}`);
  // Gerak dikurangi: slide tidak maju sendiri.
  await p.evaluate(() => esaSambut.academy('S1', null, 1));
  await p.waitForTimeout(2500);
  assert.match(await kalimat(p), /^Halo!/);
  await p.context().close();
}

async function ukuran(w, h) {
  const p = await halaman({ viewport: { width: w, height: h }, hasTouch: w < 700, isMobile: w < 700, reducedMotion: 'reduce' }, false, { bahasa: ['id-ID'], lama: 50 });
  for (const t of ['S4', 'S24', 'S2']) {
    await p.evaluate((i) => openJalur(i), t);
    await p.waitForFunction((i) => _esaJl.track === i && document.querySelector('.pmd.is-buka') && document.querySelector('#level-list .jl-kartu'), t);
    const lv = await p.evaluate((i) => esaPeranJalur(i)[0].id, t);
    for (const [lk, o] of [['pilih', {}], ['bagian', { level: lv }], ['materi', { level: lv, bagian: 'teori' }]]) {
      await p.evaluate(([l, x]) => esaJalurKe(l, x), [lk, o]); await p.waitForTimeout(80);
      const u = await p.evaluate(() => {
        const kotak = (e) => { const r = e.getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom }; };
        const tabrak = (a, b) => a.l < b.r - 1 && b.l < a.r - 1 && a.t < b.b - 1 && b.t < a.b - 1;
        const tombol = kotak(document.querySelector('.pmd .pmd-suara')), orang = kotak(document.querySelector('.pmd-orang')), bal = kotak(document.querySelector('.pmd-balon'));
        const lain = [...document.querySelectorAll('.eai-fab,.esa-fab-wa,.jl-salin .esa-info,.jl-salin h1,.jl-pilihan')].filter((e) => e.offsetWidth && getComputedStyle(e).visibility !== 'hidden');
        return { n: document.querySelectorAll('.pmd').length, geser: document.documentElement.scrollWidth - innerWidth, kiri: Math.min(orang.l, bal.l), kanan: innerWidth - bal.r, tabrak: lain.filter((e) => tabrak(bal, kotak(e)) || tabrak(tombol, kotak(e)) || tabrak({ ...orang, b: orang.b - 14 }, kotak(e))).map((e) => e.className || e.tagName) };
      });
      const di = `${w}x${h} ${t} ${lk}`;
      assert.equal(u.n, 1, di + ': satu pemandu'); assert.ok(u.geser <= 0, di + ': layar bergeser'); assert.ok(u.kiri >= 0 && u.kanan >= 0, di + ': pemandu keluar layar');
      const boleh = w < 700 ? ['jl-pilihan'] : []; // di HP balon menutup sendiri dan tidak menghalangi ketukan
      assert.deepEqual(u.tabrak.filter((x) => !boleh.includes(String(x).split(' ')[0])), [], di + ': menutupi elemen lain');
    }
  }
  assert.equal(await p.evaluate(() => document.querySelector('.pmd-dok') && getComputedStyle(document.querySelector('.pmd-dok')).pointerEvents), 'none');
  await p.context().close();
}

try {
  await Promise.all([alurLengkap(), bersuara(), semuaTeks(1366, 650), ukuran(390, 844), ukuran(360, 740)]);
  await Promise.all([semuaTeks(360, 740), semuaTeks(844, 390), semuaTeks(820, 1180)]);
  await Promise.all([ukuran(1366, 650), ukuran(1500, 980), ukuran(820, 1180)]);
  assert.deepEqual(salah, [], 'tanpa galat halaman');
  console.log('OK pemandu: slide sambutan, teks semua Academy dan peran, pemandu di tiap langkah');
} finally { await br.close(); }
