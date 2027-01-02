// Pemandu dan slide sambutan (pemandu.js).
//
//   ESA_URL=http://127.0.0.1:8080 node tests/pemandu.test.mjs
//
//   1. Klik "Masuk Academy" memutar perjalanan alur kerja Academy itu (rinciannya di
//      perjalanan.test.mjs), lalu slide sambutan: isi tiap
//      peran (prospek kerja, modul Teori, lab Praktik, nanti bisa apa; menunggu peserta), lalu
//      kemampuan yang diharapkan dan pilihan peran. Juga untuk yang belum bayar.
//   2. Klik peran memutar slide peran. Klik Teori atau Praktik memutar tiga slide:
//      apa bagian ini, semua modul atau labnya beserta tujuannya, lalu caranya.
//      Kunjungan berikutnya cukup satu kalimat tentang posisi terakhir peserta.
//   3. Bisa dimajukan, dilewati, ditutup Esc; tidak diulang dalam satu kunjungan,
//      dan langsung ke slide isi pada kunjungan berikutnya.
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
// Dari perjalanan alur kerja langsung ke titik terakhir, lalu ke slide isi peran.
const keIsi = async (p) => { await p.waitForFunction(() => esaSambut.alur()); await p.evaluate(() => esaSambut.alur().ke(6, true)); await p.waitForFunction(() => /Lihat isi belajar/.test(document.querySelector('.smb-lanjut').textContent)); await p.click('.smb-lanjut'); await p.waitForFunction(() => document.querySelector('.smb.is-rinci') && !document.querySelector('.pjl')); };
const klikKartu = async (p, sel) => { await p.waitForSelector('#level-list .jl-kartu' + sel, { state: 'attached' }); return p.evaluate((s) => document.querySelector('#level-list .jl-kartu' + s).click(), sel); };

async function alurLengkap() {
  const p = await halaman({ viewport: { width: 1366, height: 768 } }, true);
  // 1. Berjalan sendiri sampai pilihan peran.
  await masukAcademy(p, 'S4');
  await p.waitForSelector('.smb');
  assert.equal(await p.evaluate(() => document.querySelector('.smb').getAttribute('aria-modal')), 'true');
  await p.waitForFunction(() => esaSambut.alur());
  assert.match(await kalimat(p), /^Halo, selamat datang di Transmission Academy! ?Kita masuk ke tegangan tinggi/);
  await p.waitForFunction(() => /^1 dari 6/.test(document.querySelector('.smb-kalimat').textContent), null, { timeout: 25000 }); // maju sendiri
  await keIsi(p);
  assert.match(await kalimat(p), /^Ada 3 peran kerja di sini/);
  await p.waitForTimeout(1500);
  assert.ok(await p.$('.smb.is-rinci'), 'slide isi menunggu peserta membaca');
  assert.match(await p.textContent('.rnc-bebas'), /belum perlu bayar/);
  // Ganti peran, buka Praktik dan kemampuannya, lalu tujuan satu modul.
  await p.click('[data-peran="P2"]');
  assert.equal(await p.locator('.rnc-modul').count(), await p.evaluate(() => CURRICULUM.S4.filter((m) => m.level === 'P2' && !m.giz).length));
  // Prospek kerja terbuka lebih dulu: orang, empat tempat kerja, jabatan, kebutuhan.
  assert.equal(await p.getAttribute('[data-tab="prospek"]', 'aria-pressed'), 'true');
  assert.match(await p.textContent('[data-isi="prospek"]'), /Engineer proteksi.*Yang perlu kamu siapkan.*terpisah dari sertifikat pelatihan Electra/);
  await p.waitForFunction(() => document.querySelectorAll('.rnc-adegan .rnc-gb svg > *').length >= 5 && !document.querySelector('.rnc-gb:empty'));
  await p.click('[data-tab="praktik"]');
  assert.match(await p.textContent('[data-isi="praktik"]'), /Proteksi Diferensial Trafo 87T \(pengawatan\).*Kamu belajar tentang .+ sampai menguasai /);
  assert.doesNotMatch(await p.textContent('.smb-kalimat'), /proyek akhir/i);
  await p.click('[data-tab="bisa"]');
  assert.ok(await p.locator('[data-isi="bisa"] li').count() >= 4);
  await p.click('[data-tab="teori"]');
  await p.click('.rnc-modul >> nth=0');
  await p.waitForSelector('.rnc-tujuan[data-siap] li');
  assert.match(await p.textContent('.rnc-tujuan[data-siap]'), /^Setelah modul ini, kamu bisa:.{40,}/);
  assert.ok(await p.$('.smb.is-rinci'), 'klik di panel tidak memajukan slide');
  await p.click('.smb-lanjut');
  assert.match(await kalimat(p), /^Kalau sudah selesai, kamu diharapkan bisa memahami cara kerja gardu induk.*pilih dulu peran kerja/);
  assert.match(await p.textContent('.smb-lanjut'), /Pilih peran/);
  await tutup(p);
  assert.equal(await p.evaluate(() => _esaJl.langkah), 'pilih', 'menunggu peserta memilih');
  assert.match(await balon(p), /pilih satu peran kerja/);
  await p.waitForTimeout(600);
  assert.equal(await p.evaluate(() => _esaJl.langkah), 'pilih');

  // 2. Peran.
  await klikKartu(p, '[data-level="P1"]');
  await p.waitForSelector('.smb');
  assert.match(await kalimat(p), /kamu memilih Teknisi Gardu Induk dan Transmisi\. ?Isinya 13 modul teori dan \d+ lab praktik/);
  assert.ok(await p.$('.smb-foto img'), 'potret peran tampil');
  await p.click('.smb-lanjut');
  assert.equal(await p.locator('.rnc-modul').count(), 13);
  assert.equal(await p.locator('[data-peran]').count(), 0);
  await p.keyboard.press('ArrowRight');
  assert.match(await kalimat(p), /^Kalau sudah selesai, kamu diharapkan bisa .*Setelah 13 kuis modulnya lulus/);
  await p.click('.smb-lewati'); await tutup(p);
  assert.equal(await p.evaluate(() => _esaJl.langkah), 'bagian');
  assert.match(await balon(p), /Teori/);

  // Teori: apa ini, semua modulnya, lalu caranya.
  await klikKartu(p, '[data-bagian="teori"]');
  await p.waitForSelector('.smb');
  assert.match(await kalimat(p), /^Ini bagian Teori untuk Teknisi Gardu Induk dan Transmisi\. ?Ada 13 modul/);
  assert.ok(await p.$('.smb-kalimat .jl-adegan .adg-balik'), 'adegan buku bergerak');
  assert.equal(await p.locator('.smb-titik i').count(), 3);
  await p.click('.smb-lanjut');
  assert.equal(await p.locator('.rnc-modul').count(), 13); assert.equal(await p.locator('.smb [data-tab]').count(), 0);
  await p.click('.rnc-modul >> nth=1'); await p.waitForSelector('.rnc-tujuan[data-siap] li');
  await p.click('.smb-lanjut');
  assert.match(await kalimat(p), /Tonton videonya.*Baca materinya.*Kerjakan kuisnya.*lulus mulai nilai 70.*sertifikat pelatihanmu terbit/);
  await p.keyboard.press('Escape'); await tutup(p);
  assert.ok(await p.$('body > .pmd-dok'), 'pemandu di pojok pada daftar modul');
  assert.match(await balon(p), /Mulai di sini/);

  // Praktik lewat sakelar di atas daftar: sambutannya sama lengkap dengan Teori.
  await p.click('.jl-sakelar [data-bagian="praktik"]');
  await p.waitForSelector('.smb');
  const nLab = await p.evaluate(() => esaAcademyPracticeDaftar('S4', 'P1').length);
  assert.ok(nLab > 0);
  assert.match(await kalimat(p), new RegExp('^Ini bagian Praktik untuk Teknisi Gardu Induk dan Transmisi\\. ?Ada ' + nLab + ' lab simulasi.*salah pun aman'));
  assert.ok(await p.$('.smb-kalimat .jl-adegan .adg-jarum'), 'adegan alat ukur bergerak');
  await p.click('.smb-lanjut');
  await p.waitForFunction((n) => document.querySelectorAll('.rnc-lab li').length === n && !document.querySelector('[data-lab]:empty'), nLab);
  assert.ok(await p.$('.smb.is-rinci'), 'daftar lab menunggu peserta membaca');
  await p.click('.smb-lanjut');
  assert.match(await kalimat(p), /Pilih satu lab.*Coba dan ubah angkanya.*Uji pemahamanmu.*tidak menahan sertifikatmu/);
  assert.match(await p.textContent('.smb-lanjut'), /Pilih lab/);
  await p.click('.smb-lanjut'); await tutup(p);
  assert.deepEqual(await p.evaluate(() => [_esaJl.langkah, document.querySelector('.jl-sakelar .is-active').dataset.bagian]), ['materi', 'praktik']);

  // 3. Tidak diulang dalam kunjungan yang sama.
  await p.evaluate(() => esaJalurKe('pilih')); await klikKartu(p, '[data-level="P1"]'); await p.waitForTimeout(250);
  assert.equal(await p.$('.smb'), null, 'slide yang sama tidak diulang');
  // Klik pemandu memutar lagi yang lengkap.
  await p.evaluate(() => document.querySelector('.pmd-orang').click());
  assert.match(await kalimat(p), /kamu memilih/);
  assert.equal(await p.locator('.smb-titik i').count(), 3);
  await p.keyboard.press('Escape'); await tutup(p);

  // 4. Halaman modul: pemandu mengikuti tab.
  await p.evaluate(() => { const m = CURRICULUM.S4.find((x) => x.level === 'P1'); openModul(m.code, 'S4', 'P1'); });
  await p.waitForFunction(() => /video/i.test((document.querySelector('.pmd .pmd-balon') || {}).textContent || ''));
  await p.evaluate(() => document.querySelector('.modul-tab[data-tab="slides"]').click());
  await p.waitForFunction(() => /Baca materinya/.test((document.querySelector('.pmd .pmd-balon') || {}).textContent || ''));
  assert.equal(await p.locator('.pmd').count(), 1);
  await p.evaluate(() => showView('home'));
  assert.equal(await p.evaluate(() => getComputedStyle(document.querySelector('.pmd')).display), 'none', 'pemandu tidak ikut ke beranda');

  // 3b. Kunjungan berikutnya: langsung ke isi peran.
  await siap(p); await masukAcademy(p, 'S4'); await p.waitForSelector('.smb');
  assert.match(await kalimat(p), /^Hai, ketemu lagi di Transmission Academy\./);
  assert.ok(await p.locator('.rnc-modul').count() > 5, 'isi peran langsung terlihat');
  assert.equal(await p.locator('.smb-titik i').count(), 0);
  await p.keyboard.press('Escape'); await tutup(p);
  await klikKartu(p, '[data-level="P1"]');
  assert.match(await kalimat(p), /13 modul teori/);
  await p.keyboard.press('Escape'); await tutup(p);
  await klikKartu(p, '[data-bagian="praktik"]');
  assert.match(await kalimat(p), /^Ada \d+ lab yang bisa kamu coba/);
  assert.equal(await p.locator('.smb-titik i').count(), 0);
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
  // Pembuka dan keenam titik dibacakan; tiap titik maju begitu ucapannya selesai.
  const t0 = Date.now(); await p.waitForFunction(() => __ucap.length === 7, null, { timeout: 45000 }); assert.ok(Date.now() - t0 < 40000, 'maju begitu ucapannya selesai');
  await p.waitForTimeout(500); await p.click('.smb-lanjut'); await p.waitForFunction(() => document.querySelector('.smb.is-rinci') && !document.querySelector('.pjl'));
  await p.waitForFunction(() => __ucap.length === 8); await p.waitForTimeout(700); await p.click('.smb-lanjut'); await tutup(p);
  let u = await p.evaluate(() => __ucap);
  assert.equal(u.length, 9, JSON.stringify(u));
  assert.ok(u.every((x) => x.suara === 'id-ID' && x.lang === 'id-ID'), 'selalu suara Indonesia');
  assert.match(u[0].teks, /^Halo, selamat datang di ISO Management Academy! .*beberapa sistem ISO/); assert.match(u[7].teks, /ISO 50001 Lanjutan, 6 modul teori dan \d+ lab praktik/);
  // Matikan di halaman peran: tidak ada ucapan baru, juga setelah dimuat ulang.
  await klikKartu(p, '[data-level="L3"]'); await p.waitForSelector('.smb');
  await p.click('.smb > .pmd-suara');
  assert.equal(await p.evaluate(() => document.querySelector('.smb > .pmd-suara').getAttribute('aria-pressed')), 'false');
  assert.ok(await p.$('.smb'), 'tombol suara tidak memajukan slide'); assert.match(await kalimat(p), /kamu memilih/);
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
  await q.waitForFunction(() => /^1 dari 6/.test(document.querySelector('.smb-kalimat').textContent), null, { timeout: 25000 }); await keIsi(q); await q.click('.smb-lanjut'); await tutup(q); assert.equal(await q.evaluate(() => __ucap.length), 0);
  await q.context().close();
}

async function semuaTeks(w, h) {
  const p = await halaman({ viewport: { width: w, height: h }, reducedMotion: 'reduce' }, false, { bahasa: ['id-ID'], lama: 50 });
  const cacat = await p.evaluate(async () => {
    await new Promise((ok, tak) => { const x = document.createElement('script'); x.src = '/data/lab-tujuan.js?v=1'; x.onload = ok; x.onerror = tak; document.head.appendChild(x); });
    const out = [];
    const isi = (nama, jalan, bagian, harus = 3) => {
      if (!jalan()) { out.push(nama + ': tidak tampil'); return; }
      const teks = [];
      for (let i = 0; i < 6 && esaSambut.aktif(); i++) {
        const k = document.querySelector('.smb-kalimat'), t = k.textContent.replace(/\s+/g, ' ').trim(), r = k.getBoundingClientRect(), kaki = document.querySelector('.smb-kaki').getBoundingClientRect();
        teks.push(t);
        if (k.matches('.is-rinci')) {
          const g = k.querySelector('.rnc-gulir'), tab = [...k.querySelectorAll('[data-tab]')];
          for (const e of [...k.querySelectorAll('[data-peran]')].concat(tab)) { if (e.offsetHeight < 44) out.push(nama + ': tombol kecil ' + e.textContent); }
          const pr = k.querySelector('[data-isi="prospek"]');
          if (bagian === 'praktik') {
            const d = [...k.querySelectorAll('.rnc-lab li')], harap = esaAcademyPracticeDaftar(...nama.split(' '));
            if (d.length !== harap.length || d.some((e) => e.querySelector('p').textContent.length < 30)) out.push(nama + ': lab tidak lengkap ' + d.length + '/' + harap.length);
            if (/[↔→φ—]/.test(d.map((e) => e.querySelector('strong').textContent).join())) out.push(nama + ': huruf khusus di nama lab');
          } else if (bagian) { /* daftar modul diperiksa di bawah */ } else if (!pr || pr.querySelectorAll('.rnc-adegan li').length !== 4 || pr.querySelectorAll('.rnc-jadi li').length !== 3 || pr.querySelectorAll('.rnc-siap li').length !== 3) out.push(nama + ': prospek kerja tidak lengkap');
          else if (/undefined|null|NaN|Rp|[—→]/.test(pr.textContent)) out.push(nama + ': teks prospek ' + pr.textContent.slice(0, 80));
          for (const e of pr ? pr.querySelectorAll('li') : []) { const q = e.getBoundingClientRect(); if (e.offsetParent && (q.right > r.right || e.scrollWidth > e.clientWidth + 1)) out.push(nama + ': prospek keluar ' + e.textContent); }
          if (bagian ? tab.length : tab.length < 4 || tab.at(-1).getBoundingClientRect().right > r.right - 8) out.push(nama + ': tab isi tidak muat');
          if (g.clientHeight < 90 || g.scrollWidth > g.clientWidth + 1) out.push(nama + ': daftar modul sempit ' + g.clientHeight);
          const l = nama.split(' ')[1];
          if (l && bagian !== 'praktik' && k.querySelectorAll('.rnc-modul').length !== CURRICULUM[nama.split(' ')[0]].filter((m) => m.level === l && !m.giz).length) out.push(nama + ': modul tidak lengkap');
        }
        if (/undefined|null|NaN|\*\*|\.\.|: ?\.|untuk \.|bisa \.|, \./.test(t) || /[↔→φ—]/.test(k.matches('.is-rinci') ? k.querySelector('p').textContent : t) || t.length < 12) out.push(nama + ': ' + t.slice(0, 200));
        const s = document.querySelector('.smb > .pmd-suara').getBoundingClientRect();
        if (s.left < r.right && s.right > r.left && s.top < r.bottom && s.bottom > r.top) out.push(nama + ': balon menindih tombol suara ' + t.slice(0, 40));
        if (r.top < 0 || r.bottom > kaki.top + 2 || r.right > innerWidth) out.push(nama + ': keluar layar ' + [r.top, r.bottom, kaki.top].map(Math.round) + ' ' + t.slice(0, 60));
        document.querySelector('.smb-lanjut').click();
      }
      if (teks.length !== harus) out.push(nama + ': ' + teks.length + ' adegan');
      if (document.querySelector('.smb')) out.push(nama + ': tidak tertutup');
    };
    let n = 0;
    for (const id of Object.keys(ACADEMY_NAMES)) {
      if (!esaPeranJalur(id).length) continue;
      // Sesudah perjalanan alur kerjanya: isi tiap peran, lalu pilihan peran.
      esaSambut.academy(id, null, 1); for (let i = 0; i < 200 && !esaSambut.alur(); i++) await new Promise((ok) => setTimeout(ok, 20));
      esaSambut.alur().ke(6, true); for (let i = 0; i < 100 && esaSambut.alur().keadaan().titik !== 6; i++) await new Promise((ok) => setTimeout(ok, 20));
      document.querySelector('.smb-lanjut').click(); await new Promise((ok) => setTimeout(ok, 260));
      isi(id, () => esaSambut.aktif() && !esaSambut.alur(), undefined, 2); n++;
      for (const x of esaPeranJalur(id)) { isi(id + ' ' + x.id, () => esaSambut.peran(id, x.id, null, 1)); n++;
        isi(id + ' ' + x.id, () => esaSambut.bagian(id, x.id, 'teori', null, 1), 'teori'); n++;
        if (esaAcademyPracticeDaftar(id, x.id).length) { isi(id + ' ' + x.id, () => esaSambut.bagian(id, x.id, 'praktik', null, 1), 'praktik'); n++; } }
    }
    return { n, out };
  });
  assert.ok(cacat.n > 230, 'semua Academy dan peran diperiksa: ' + cacat.n);
  assert.deepEqual(cacat.out, [], `${w}x${h}`);
  // Gerak dikurangi: slide tidak maju sendiri.
  await p.evaluate(() => esaSambut.academy('S1', null, 1));
  await p.waitForTimeout(2500);
  assert.match(await kalimat(p), /^Halo, selamat/);
  await p.context().close();
}

// Belum daftar maupun belum bayar: sambutan, isi peran, dan daftar modul tetap terbuka.
async function belumBayar(masuk) {
  const p = await halaman({ viewport: { width: 1366, height: 768 }, reducedMotion: 'reduce' }, masuk);
  assert.equal(await p.evaluate(() => esaContentUnlocked()), false);
  await masukAcademy(p, 'S10'); await p.waitForSelector('.smb');
  await keIsi(p); await p.click('[data-tab="teori"]'); await p.click('.rnc-modul >> nth=0'); await p.waitForSelector('.rnc-tujuan[data-siap] li');
  await p.click('.smb-lewati'); await tutup(p);
  await klikKartu(p, '[data-level="P1"]'); await p.waitForSelector('.smb'); await p.click('.smb-lewati'); await tutup(p);
  await klikKartu(p, '[data-bagian="teori"]'); await p.waitForSelector('.smb'); await p.click('.smb-lewati'); await tutup(p);
  assert.equal(await p.evaluate(() => _esaJl.langkah), 'materi', 'daftar modul terbuka');
  assert.equal(await p.$('#esa-auth-modal'), null);
  await p.context().close();
}

// Pemberitahuan versi baru: muncul hanya bila index.html yang tayang berganti.
async function versiBaru() {
  const c = await br.newContext(); let tanda = '"a"';
  await c.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (r) => r.abort());
  await c.addInitScript(() => { const asli = Date.now; window.__geser = 0; Date.now = () => asli() + window.__geser; });
  const p = await c.newPage(); let n = 0;
  await p.route(BASE + '/', (r) => (r.request().method() === 'HEAD' ? (n++, r.fulfill({ status: 200, headers: { etag: tanda }, body: '' })) : r.continue()));
  await p.goto(BASE + '/'); while (!n) await p.waitForTimeout(50); await p.waitForTimeout(100);
  const kembali = async () => { const a = n; await p.evaluate(() => { __geser += 120000; document.dispatchEvent(new Event('visibilitychange')); }); while (n === a) await p.waitForTimeout(50); await p.waitForTimeout(150); };
  await kembali(); assert.equal(await p.$('.versi-baru'), null, 'versi sama: diam');
  tanda = '"b"'; await kembali();
  assert.match(await p.textContent('.versi-baru'), /sudah diperbarui/);
  await p.click('.versi-baru [data-nanti]'); assert.equal(await p.$('.versi-baru'), null);
  await c.close();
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
  await Promise.all([belumBayar(false), belumBayar(true), versiBaru()]);
  await Promise.all([semuaTeks(360, 740), semuaTeks(844, 390), semuaTeks(820, 1180)]);
  await Promise.all([ukuran(1366, 650), ukuran(1500, 980), ukuran(820, 1180)]);
  assert.deepEqual(salah, [], 'tanpa galat halaman');
  console.log('OK pemandu: slide sambutan, teks semua Academy dan peran, pemandu di tiap langkah');
} finally { await br.close(); }
