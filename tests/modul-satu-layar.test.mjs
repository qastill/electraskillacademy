/* Halaman modul satu layar: kuis soal per soal, materi + mind map, pembaca bab.
   Jalankan: ESA_URL=http://127.0.0.1:8080 node tests/modul-satu-layar.test.mjs
   Permintaan yang memicu tes ini: "desain quiz buat soal per soal jangan scroll,
   materi mind maps juga kalau bisa satu layar, maksimalkan kiri dan kanannya". */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const baca = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
let gagal = 0, lulus = 0;
const cek = (ok, pesan) => { if (ok) lulus++; else { gagal++; console.error('✗ ' + pesan); } };

const html = baca('index.html'), render = baca('tools/materi-s6-renderer.js');
cek(/<script src="\/modul-layar\.js\?v=\d+">/.test(html), 'modul-layar.js dimuat halaman');
for (const [nama, pola] of [['renderQuiz', /esaSoalPasang\(\)/], ['answerQuiz', /esaSoalTandai\(qIdx\)/], ['kembali ke soal', /esaSoalKe\(idx\)/], ['materi', /esaSusunMateri\(code\)/]]) cek(pola.test(html), `index.html: ${nama} memanggil modul-layar.js`);
for (const f of ['esaBacaSiap', 'esaBacaGeser', 'esaBacaKe']) cek(render.includes(f) && baca('data/materi-perender.js').includes(f), `perender materi memakai ${f} dan hasil build-nya ikut`);

const BASE = process.env.ESA_URL || process.env.BASE;
if (BASE) {
  const { chromium } = await import(process.env.PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright/index.mjs');
  const br = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
  const errs = [];
  const buka = async (width, height) => {
    const c = await br.newContext({ viewport: { width, height }, serviceWorkers: 'block' });
    await c.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (r) => r.abort());
    await c.addInitScript(() => { try { localStorage.setItem('esa_logged_in_user', JSON.stringify({ name: 'Uji Layar', email: 'uji-layar@contoh.id', loggedAt: Date.now(), provider: 'manual' })); } catch (e) {} });
    const p = await c.newPage();
    p.on('pageerror', (e) => errs.push(e.message));
    await p.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
    await p.waitForFunction(() => typeof openModul === 'function' && typeof esaTempatModul === 'function' && window.CURRICULUM && window.CURRICULUM.S1, null, { timeout: 30000 });
    p.modul = async (kode) => {
      await p.evaluate((k) => { window.esaIsMemberActive = () => true; const t = esaTempatModul(k); openModul(k, t.track, t.level); }, kode);
      await p.waitForFunction((k) => window.esaKuisAktif && esaKuisAktif.code === k && document.querySelector('.quiz-item.kini') && document.querySelector('.esa-tile'), kode, { timeout: 20000 });
      await p.waitForTimeout(400);
    };
    return p;
  };
  const gulir = (p) => p.evaluate(() => document.documentElement.scrollHeight - innerHeight);

  const meja = async (w, h, daftar) => {
    const p = await buka(w, h), uk = `${w}×${h}`;
    for (const kode of daftar) {
      const nama = `${uk} ${kode}`;
      await p.modul(kode);
      for (const tab of ['video', 'slides', 'quiz', 'liveclass']) {
        await p.evaluate((t) => switchTab(t), tab);
        cek(await gulir(p) <= 0, `${nama}: tab ${tab} tanpa gulir halaman`);
      }
      // Kiri-kanan terpakai penuh: kartu + asisten mengisi lebar layar, tidak ada yang keluar.
      const lebar = await p.evaluate(() => { const k = document.querySelector('.modul-main-inner > div').getBoundingClientRect(), a = document.querySelector('.modul-side .ai-tutor-sidebar').getBoundingClientRect(); return { kiri: k.left, kanan: innerWidth - a.right, sela: a.left - k.right }; });
      cek(lebar.kiri <= 24 && lebar.kanan >= 8 && lebar.kanan <= 24 && lebar.sela < 24, `${nama}: isi selebar layar (${JSON.stringify(lebar)})`);

      // Kuis: satu soal tampak, muat sebelum dijawab, dengan petunjuk, dan sesudah dijawab.
      await p.evaluate(() => switchTab('quiz'));
      const k = await p.evaluate(async () => {
        const w = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        const L = document.getElementById('quiz-list'), n = document.querySelectorAll('.quiz-item').length, lebih = [], ganda = [];
        const ukur = (i, kapan) => { const x = L.scrollHeight - L.clientHeight; if (x > 1) lebih.push(`soal ${i + 1} ${kapan} +${x}`); };
        for (let i = 0; i < n; i++) {
          document.querySelectorAll('#quiz-nomor button')[i].click(); await w();
          const tampak = [...document.querySelectorAll('.quiz-item')].filter((e) => e.offsetHeight);
          if (tampak.length !== 1 || tampak[0].id !== 'quiz-' + i) ganda.push(i + 1);
          ukur(i, 'awal');
          const h = document.querySelector(`#quiz-${i} .quiz-hint-btn`);
          if (h) { h.click(); await w(); ukur(i, 'petunjuk'); }
          if (i === n - 1) break;            // soal terakhir dibiarkan supaya kuis belum dinilai
          document.querySelector(`#quiz-${i} .quiz-option`).click(); await w(); ukur(i, 'dijawab');
        }
        return { n, lebih, ganda, tanda: document.querySelectorAll('#quiz-nomor :is(.is-benar, .is-salah)').length };
      });
      cek(k.n > 4 && !k.ganda.length, `${nama}: hanya satu soal tampil pada satu waktu (${k.ganda})`);
      cek(!k.lebih.length, `${nama}: tiap soal muat tanpa gulir: ${k.lebih.slice(0, 5).join('; ')}`);
      cek(k.tanda === k.n - 1, `${nama}: nomor soal menandai yang sudah dijawab`);

      // Materi: bab dan mind map terlihat utuh bersama-sama (modul ber-PPT: lewat tombol Mind map).
      await p.evaluate(() => { switchTab('slides'); const t = document.querySelector('.esa-lihat-tab [data-lihat="peta"]'); if (t) t.click(); });
      const m = await p.evaluate(() => {
        const kotak = document.getElementById('panel-slides').getBoundingClientRect(), dalam = (e) => { const r = e.getBoundingClientRect(); return r.height > 0 && r.top >= kotak.top - 1 && r.bottom <= kotak.bottom + 1 && r.right <= kotak.right + 1; };
        const peta = document.querySelector('.esa-lihat .esa-mind');
        return { bab: [...document.querySelectorAll('.esa-tiles .esa-tile')].filter((e) => !dalam(e)).length, peta: !!peta && dalam(peta) && peta.getBoundingClientRect().height };
      });
      cek(m.bab === 0 && m.peta > 200, `${nama}: semua bab dan mind map tampak utuh (${JSON.stringify(m)})`);

      // Pembaca bab: setiap halaman pas selayar dan semua isi bab kebagian halaman.
      const b = await p.evaluate(async () => {
        const w = () => new Promise((r) => setTimeout(r, 30)), lebih = [], hilang = [];
        for (const t of [...document.querySelectorAll('.esa-tile[data-p]')]) {
          esaPop(t.dataset.p); await w();
          const isi = document.querySelector('.esa-hal'), tempat = document.querySelector('dialog[open] .esa-pop-tempat');
          if (!isi) { hilang.push(t.dataset.p + ' tidak dibagi'); continue; }
          const teks = [...isi.querySelectorAll('p, li, td, dd, h5')].filter((e) => !e.closest('[hidden], details:not([open]), .esa-mindtree') && !e.querySelector('p, li')), terlihat = new Set();
          for (let i = 0; i < 40; i++) {
            if (tempat.scrollHeight > tempat.clientHeight + 1 || tempat.scrollWidth > tempat.clientWidth + 1) lebih.push(`${t.dataset.p} hal ${i + 1} +${tempat.scrollHeight - tempat.clientHeight}`);
            teks.forEach((e) => { if (e.getClientRects().length) terlihat.add(e); });
            if (!document.querySelector('dialog[open] .esa-pop-nav.sesudah span').textContent.startsWith('Lanjut')) break;
            esaPopGeser(1); await w();
          }
          const sisa = teks.filter((e) => !terlihat.has(e) && getComputedStyle(e).display !== 'none' && e.textContent.trim());
          if (sisa.length) hilang.push(`${t.dataset.p}: ${sisa.length} bagian, mis. "${sisa[0].textContent.trim().slice(0, 40)}"`);
        }
        esaPopTutup();
        return { lebih, hilang };
      });
      cek(!b.lebih.length, `${nama}: halaman bab pas selayar: ${b.lebih.slice(0, 5).join('; ')}`);
      cek(!b.hilang.length, `${nama}: tidak ada isi bab yang hilang: ${b.hilang.slice(0, 5).join('; ')}`);
    }
    return p;
  };

  // S6 (rute 8 bab), Academy ringkas, dan topik S17; dua ukuran layar berjalan bersamaan.
  const [p] = await Promise.all([meja(1366, 768, ['3F.08', '5C.01']), meja(1800, 1080, ['3R.01', '3F.01'])]);

  // Navigasi kuis: tombol, papan ketik, dan lanjut dari soal yang belum dijawab.
  await p.modul('5C.02');
  await p.evaluate(() => switchTab('quiz'));
  const kini = () => p.evaluate(() => document.querySelector('.quiz-item.kini').id);
  cek(await kini() === 'quiz-0' && await p.isDisabled('#quiz-sebelum'), 'mulai dari soal 1, tombol Sebelumnya mati');
  await p.click('#quiz-0 .quiz-option >> nth=0');
  cek(await kini() === 'quiz-0' && await p.isVisible('#quiz-0 .quiz-explain'), 'sesudah menjawab tetap di soal itu supaya pembahasannya terbaca');
  await p.click('#quiz-sesudah');
  cek(await kini() === 'quiz-1', 'tombol Berikutnya membuka soal 2');
  await p.keyboard.press('ArrowRight');
  cek(await kini() === 'quiz-2', 'panah kanan membuka soal 3');
  await p.click('#quiz-sebelum');
  cek(await kini() === 'quiz-1', 'tombol Sebelumnya kembali ke soal 2');
  await p.modul('5C.02');
  cek(await kini() === 'quiz-1', 'dibuka lagi: langsung ke soal pertama yang belum dijawab');
  await p.evaluate(() => { switchTab('quiz'); esaSoalKe(document.querySelectorAll('.quiz-item').length - 1); });
  cek(/soal 2 yang belum/.test(await p.textContent('#quiz-sesudah')), 'soal terakhir: tombol menuju soal yang belum dijawab');
  await p.click('#quiz-sesudah');
  cek(await kini() === 'quiz-1', 'tombolnya membuka soal itu');

  // Mind map: cabang yang diklik menampilkan penjelasannya.
  // PPT adalah tampilan bawaan; mind map menyusul, dan jadi bawaan hanya bila modul tidak punya PPT.
  await p.evaluate(() => switchTab('slides'));
  const lihat = (q) => q.evaluate(() => {
    const w = document.getElementById('slides-wrap'), f = w.querySelector(':scope > iframe'), r = f && f.getBoundingClientRect(), k = document.getElementById('panel-slides').getBoundingClientRect(), m = document.querySelector('.esa-lihat .esa-mind');
    return { mode: w.dataset.lihat, src: f && f.src, tinggi: r ? Math.round(r.height) : 0, lebar: r ? Math.round(r.width) : 0, dalam: !!r && r.top >= k.top && r.bottom <= k.bottom + 1, porsi: r ? r.height / k.height : 0, peta: m ? m.getBoundingClientRect().height : 0, tombol: [...document.querySelectorAll('.esa-lihat-tab button')].map((b) => b.dataset.lihat).join() };
  });
  for (const kode of ['1.20', '3E.02', '5C.02']) {
    await p.modul(kode);
    await p.evaluate(() => switchTab('slides'));
    const s = await lihat(p);
    cek(s.mode === 'slide' && s.src && s.lebar > 800 && s.dalam && s.porsi > 0.78, `${kode}: PPT langsung tampil besar dan utuh (${JSON.stringify(s)})`);
    cek(s.tombol.startsWith('slide,peta') && s.peta === 0, `${kode}: tombol PPT lebih dulu, mind map di belakangnya`);
    cek(await gulir(p) <= 0, `${kode}: PPT tanpa gulir halaman`);
    await p.click('.esa-lihat-tab [data-lihat="peta"]');
    const g = await lihat(p);
    cek(g.mode === 'peta' && g.peta > 200 && g.tinggi === 0, `${kode}: satu klik ke mind map (${JSON.stringify(g)})`);
    await p.click('.esa-lihat-tab [data-lihat="slide"]');
    cek((await lihat(p)).tinggi > 400, `${kode}: kembali ke PPT`);
  }
  // Semua modul sudah punya PPT, jadi tautannya dilepas dulu untuk menguji cadangannya.
  await p.evaluate(() => { delete MODULE_MEDIA['3F.08'].slideUrl; });
  await p.modul('3F.08');
  await p.evaluate(() => switchTab('slides'));
  const tanpa = await lihat(p);
  cek(!tanpa.src && tanpa.mode === 'peta' && tanpa.peta > 200, `modul tanpa PPT dibuka dengan mind map (${JSON.stringify(tanpa)})`);

  await p.modul('5C.02');
  await p.evaluate(() => { switchTab('slides'); document.querySelector('.esa-lihat-tab [data-lihat="peta"]').click(); });
  await p.click('.esa-lihat .mm-b >> nth=0');
  cek((await p.textContent('.esa-lihat-ket')).length > 30 && await p.isVisible('.esa-lihat-ket'), 'klik cabang mind map memunculkan penjelasan');
  await p.keyboard.press('Escape');
  await p.click('.esa-lihat-ket [data-tutup]', { timeout: 500 }).catch(() => {});
  cek(await p.isHidden('.esa-lihat-ket'), 'penjelasan bisa ditutup');

  // HP: panel tetap bertumpuk, soal tetap satu per satu, tanpa geser ke samping.
  const hp = await buka(390, 844);
  await hp.modul('5C.01');
  const h = await hp.evaluate(() => { const k = document.querySelector('.quiz-item.kini'), bawah = document.getElementById('quiz-langkah').getBoundingClientRect().bottom, atas = document.querySelector('.quiz-header').getBoundingClientRect().top; return { tampak: [...document.querySelectorAll('.quiz-item')].filter((e) => e.offsetHeight).length, samping: document.documentElement.scrollWidth - innerWidth, tinggi: bawah - atas, lihat: document.querySelector('.esa-lihat').offsetHeight, ada: !!k }; });
  cek(h.ada && h.tampak === 1, 'HP: satu soal tampil');
  cek(h.samping <= 0, 'HP: tidak bergeser ke samping');
  cek(h.tinggi <= 844, `HP: kepala kuis + soal + tombol muat selayar (${Math.round(h.tinggi)} px)`);
  const urut = await hp.evaluate(() => { const f = document.querySelector('#slides-wrap > iframe').getBoundingClientRect(), b = document.getElementById('esa-materi-block').getBoundingClientRect(); return { tinggi: f.height, dulu: f.bottom <= b.top }; });
  cek(urut.tinggi > 200 && urut.dulu, `HP: PPT tampil sebelum daftar bab (${JSON.stringify(urut)})`);
  cek(h.lihat === 0, 'HP: mind map ganda tidak ditampilkan (ada di Bab 1)');

  cek(!errs.length, 'tanpa galat JavaScript: ' + errs.join(' | '));
  await br.close();
} else console.log('LEWATI browser: setel ESA_URL=http://127.0.0.1:8080');

console.log(`${gagal ? 'GAGAL' : 'LULUS'} — ${lulus} cek lulus, ${gagal} gagal`);
process.exit(gagal ? 1 : 0);
