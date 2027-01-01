// Sentuhan gerak, halaman akun, dan musik latar (hidup.js, akun.js, musik.js).
//   ESA_URL=http://127.0.0.1:8080 CHROMIUM=/opt/pw-browsers/chromium node tests/hidup.test.mjs
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const BASE = (process.env.ESA_URL || process.env.BASE || 'http://127.0.0.1:8080').replace(/\/$/, '');
let gagal = 0;
const cek = (syarat, pesan) => { if (!syarat) gagal++; console.log((syarat ? 'OK    ' : 'GAGAL ') + pesan); };

const lisensi = fs.readFileSync(path.join(ROOT, 'pustaka/LISENSI.txt'), 'utf8');
cek(['motiondivision/motion', 'barvian/number-flow', 'gre/bezier-easing', 'clauderic/dnd-kit', 'imskyleen/animate-ui', 'magicuidesign/magicui', 'flohoeller/affectui', 'DavidHDev/react-bits'].every(x => lisensi.includes(x)), 'lisensi kedelapan pustaka ikut dirilis');

let chromium;
for (const c of ['playwright', `${execSync('npm root -g').toString().trim()}/playwright/index.mjs`]) {
  try { ({ chromium } = await import(c)); break; } catch { /* coba berikutnya */ }
}
const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
async function buka(viewport, { isi = false, ...opsi } = {}) {
  const c = await b.newContext({ viewport, ...opsi });
  await c.addInitScript(() => { if (!localStorage.esa_logged_in_user) localStorage.esa_logged_in_user = JSON.stringify({ name: 'Peserta <b>Uji</b>', email: 'uji@contoh.id', loggedAt: Date.now(), provider: 'manual' }); });
  const p = await c.newPage(); p.galat = []; p.on('pageerror', e => p.galat.push(e.message));
  await p.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, r => r.abort());
  await p.goto(BASE + '/', { waitUntil: 'load' });
  await p.waitForFunction(() => window.esaAkun && window.esaMusik && window.esaStatusKelulusan && window.esaPeranJalur && document.querySelectorAll('.academy-card').length);
  if (isi) await p.evaluate(() => {
    const M = {}, ambil = (t, i, n) => CURRICULUM[t].filter(m => m.level === esaPeranJalur(t)[i].id).slice(0, n).forEach(m => { M[m.code] = { passed: true, bestScore: 90 }; });
    ambil('S6', 0, 4); ambil('S10', 0, 5); ambil('S4', 1, 3);
    localStorage.esa_data_v1 = JSON.stringify({ profile: { name: 'Peserta Uji', email: 'uji@contoh.id', isPaid: true }, levels: {}, modules: M });
  });
  return p;
}
const tunggu = (p, f, a) => p.waitForFunction(f, a, { timeout: 8000 }).then(() => true, () => false);

const uji = [
  // ── Halaman akun, digeser dengan tetikus ──
  async () => {
    const p = await buka({ width: 1366, height: 800 }, { isi: true });
    await p.evaluate(() => esaShowProfile());
    cek(await tunggu(p, () => document.querySelector('.ak-daftar.is-siap')), 'daftar peran yang dipelajari bisa digeser');
    const a = await p.evaluate(() => ({ n: [...document.querySelectorAll('.ak-angka dd')].map(x => +x.dataset.n), k: [...document.querySelectorAll('.ak-peran')].map(x => x.dataset.k), t: document.querySelector('.ak-atas').dataset.t,
      nama: document.querySelector('.ak-nama h2').getAttribute('aria-label'), tag: !!document.querySelector('.ak-nama h2 b'), tokoh: !!document.querySelector('.ak-tokoh svg .engineer'), orbit: document.querySelectorAll('.ak-orbit svg').length, lama: /\bXP\b|gaji|tujuan karir/i.test(document.querySelector('.pf').textContent) }));
    cek(a.n[0] === 12 && a.n[1] === a.k.length && a.k.length === 3 && a.n[2] === 0, `angka sesuai kemajuan: ${a.n}`);
    cek(a.nama === 'Peserta <b>Uji</b>' && !a.tag, 'nama ditulis apa adanya, bukan sebagai HTML');
    cek(a.tokoh && a.orbit === 4 && a.t === a.k[0].split('_')[0], 'tokoh dan ikonnya mengikuti peran teratas');
    cek(!a.lama, 'tidak ada XP, gaji, atau tujuan karir');
    cek(await tunggu(p, () => document.querySelectorAll('.ak-angka number-flow').length === 3), 'angkanya bergulir');
    const g = await p.$$('.ak-pegang'), r1 = await g[0].boundingBox(), r2 = await g[2].boundingBox();
    await p.mouse.move(r1.x + 20, r1.y + 20); await p.mouse.down(); await p.mouse.move(r1.x + 22, r1.y + 40, { steps: 4 }); await p.mouse.move(r2.x + 20, r2.y + 28, { steps: 12 }); await p.waitForTimeout(250); await p.mouse.up();
    cek(await tunggu(p, k => (JSON.parse(localStorage['esa-urutan-peran'] || '[]'))[2] === k, a.k[0]), 'urutan baru tersimpan setelah digeser');
    cek(await p.evaluate(k => document.querySelector('.ak-atas').dataset.t === k, a.k[1].split('_')[0]), 'kartu peserta berganti ke bidang teratas yang baru');
    await p.evaluate(() => { esaCloseProfileModal(); esaShowProfile(); });
    cek(await p.evaluate(k => document.querySelector('.ak-peran').dataset.k === k, a.k[1]), 'urutannya tetap saat akun dibuka lagi');
    await p.click('.ak-lanjut');
    cek(await tunggu(p, () => !document.querySelector('.pf') && document.getElementById('view-jalur').classList.contains('active')), 'tombol Lanjut membuka perannya');
    cek(!p.galat.length, 'akun: tanpa galat halaman ' + (p.galat[0] || ''));
    await p.context().close();
  },
  // ── Papan ketik dan ponsel ──
  async () => {
    for (const w of [390, 320]) {
      const p = await buka({ width: w, height: 780 }, { isi: true, isMobile: true, hasTouch: true });
      await p.evaluate(() => esaShowProfile()); await tunggu(p, () => document.querySelector('.ak-daftar.is-siap'));
      cek(await p.evaluate(() => { const f = document.querySelector('.pf'); return f.scrollWidth <= f.clientWidth && document.documentElement.scrollWidth <= innerWidth && [...f.querySelectorAll('button')].filter(x => x.offsetWidth && x.closest('.ak-daftar,.pf-kepala')).every(x => x.offsetHeight >= 44); }), `akun ${w}px: tidak melebar, tombolnya cukup besar`);
      const awal = await p.evaluate(() => document.querySelector('.ak-peran').dataset.k);
      await p.focus('.ak-pegang'); await p.keyboard.press('Space'); await p.waitForTimeout(250); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(350); await p.keyboard.press('Space');
      cek(await tunggu(p, k => (JSON.parse(localStorage['esa-urutan-peran'] || '[]'))[1] === k, awal), `akun ${w}px: urutan bisa diubah lewat papan ketik`);
      cek(await p.evaluate(() => /diangkat|dipindahkan|ditaruh/.test(document.body.textContent) && !/draggable item/i.test(document.body.textContent)), `akun ${w}px: pengumuman pembaca layar berbahasa Indonesia`);
      await p.context().close();
    }
    const p = await buka({ width: 1366, height: 800 });
    await p.evaluate(() => esaShowProfile());
    cek(await p.evaluate(() => !!document.querySelector('.ak-tokoh svg') && !document.querySelector('.ak-belajar') && document.querySelector('.pf-kosong').textContent.includes('Pilih Academy')), 'akun baru: tetap ada tokoh, diarahkan memilih Academy');
    await p.context().close();
  },
  // ── Musik ──
  async () => {
    const p = await buka({ width: 1366, height: 800 }, { isi: true });
    cek(await p.evaluate(() => !esaMusik.status.nyala && !document.querySelector('#view-home .musik-tombol')), 'musik mati sampai dinyalakan; susunan beranda tidak ditambah tombol');
    await p.click('#suara-toggle');
    cek(await tunggu(p, () => esaMusik.status.bunyi && window.esaSuaraLobi?.status.hidup), 'tombol suara beranda menyalakan musik dan suara panggung');
    await p.evaluate(() => showView('faq')); await p.waitForTimeout(500);
    cek(await p.evaluate(() => esaMusik.status.bunyi && document.querySelector('#view-faq .musik-tombol').getAttribute('aria-pressed') === 'true'), 'musik berlanjut di halaman lain');
    await p.evaluate(() => { const m = CURRICULUM.S6[0]; openModul(m.code, 'S6', m.level); });
    cek(await tunggu(p, () => document.getElementById('view-modul').classList.contains('active') && !esaMusik.status.bunyi && esaMusik.status.nyala), 'musik diam di halaman modul');
    await p.evaluate(() => showView('faq')); cek(await tunggu(p, () => esaMusik.status.bunyi), 'musik kembali setelah keluar dari modul');
    await p.evaluate(() => Object.defineProperty(speechSynthesis, 'speaking', { configurable: true, get: () => true }));
    cek(await tunggu(p, () => esaMusik.status.keras > 0 && esaMusik.status.keras < .15), 'musik mengecil saat pemandu berbicara');
    await p.reload(); await p.waitForFunction(() => window.esaMusik); cek(await p.evaluate(() => !esaMusik.status.nyala), 'kunjungan berikutnya: menunggu sentuhan pertama');
    await p.click('.stage-corner'); cek(await tunggu(p, () => esaMusik.status.nyala && document.getElementById('suara-toggle').getAttribute('aria-pressed') === 'true'), 'lalu menyala lagi sesuai pilihan terakhir');
    await p.evaluate(() => showView('faq')); await p.click('#view-faq .musik-tombol');
    cek(await p.evaluate(() => !esaMusik.status.nyala && localStorage['esa-musik'] === 'mati' && document.getElementById('suara-toggle').getAttribute('aria-pressed') === 'false' && !esaSuaraLobi.status.hidup), 'tombol musik mematikan semuanya');
    cek(!p.galat.length, 'musik: tanpa galat halaman ' + (p.galat[0] || ''));
    await p.context().close();
  },
  // ── Polesan beranda dan halaman lain ──
  async () => {
    const p = await buka({ width: 1440, height: 860 });
    cek(await tunggu(p, () => window.ESA_GERAK && document.querySelector('.hd-bintang')), 'pustaka gerak menyusul setelah halaman selesai');
    const urut = await p.evaluate(() => { const y = s => document.querySelector(s).getBoundingClientRect().top; return [y('.lobby-intro'), y('.career-stage'), y('#academy-enter'), y('.academy-picker')]; });
    cek(urut.every((v, i) => !i || v > urut[i - 1]) && await p.evaluate(() => !!document.querySelector('.career-world .engineer') && /Kamu jadi ahli apa/.test(document.querySelector('.lobby-intro h1').textContent)), 'susunan beranda tetap: judul, panggung tokoh, tombol Masuk, 24 Academy');
    await p.click('[data-academy="S10"]');
    cek(await p.evaluate(() => { const c = document.querySelector('.academy-card[data-card="S10"]'), nf = document.querySelector('#academy-modules number-flow'); return getComputedStyle(c, ':before').animationName === 'hd-kilau' && nf && nf.numberSuffix === ' modul'; }), 'ubin terpilih berkilau, jumlah modul bergulir');
    await p.click('#motion-toggle'); cek(await p.evaluate(() => getComputedStyle(document.querySelector('.academy-card.is-selected'), ':before').animationPlayState === 'paused'), 'tombol jeda ikut menghentikan kilaunya');
    { const r = await p.locator('#academy-enter').boundingBox(); await p.mouse.click(r.x + r.width / 2, r.y + r.height / 2); }   // tombolnya berdenyut terus, jadi diklik di titiknya
    cek(await p.evaluate(() => !!document.querySelector('.hd-percik')), 'percikan di titik klik');
    cek(await tunggu(p, () => !document.querySelector('.hd-percik')), 'percikannya bersih sendiri');
    await p.keyboard.press('Escape'); await p.evaluate(() => showView('faq')); await p.waitForTimeout(1900);
    cek(await p.evaluate(() => { const d = [...document.querySelectorAll('#faq-list > *')]; return d.length > 0 && d.every(x => getComputedStyle(x).opacity === '1' && !x.style.filter); }), 'kartu halaman lain tampil utuh setelah geraknya selesai');
    cek(!p.galat.length, 'beranda: tanpa galat halaman ' + (p.galat[0] || ''));
    await p.context().close();
    const q = await buka({ width: 1440, height: 860 }, { reducedMotion: 'reduce', isi: true }); await q.waitForTimeout(600);
    await q.evaluate(() => esaShowProfile());
    cek(await q.evaluate(() => !document.querySelector('.hd-bintang') && !window.ESA_GERAK && ['.ak-tokoh', '.ak-orbit i', '.ak-huruf i', '.ak-maju i'].every(s => getComputedStyle(document.querySelector(s)).animationName === 'none') && document.querySelector('.ak-angka dd').textContent === '12'), 'diam bila perangkat meminta kurangi gerakan');
    await q.context().close();
  }
];
const h = await Promise.allSettled(uji.map(f => f()));
h.forEach(x => { if (x.status === 'rejected') cek(false, x.reason.message.split('\n').slice(0, 12).join(' / ')); });
await b.close();
console.log(gagal ? `\n${gagal} GAGAL` : '\nSemua lulus');
process.exit(gagal ? 1 : 0);
