/* Halaman Praktik: tombol "Materi apa ini?" dan tata letak di tengah.
   Tanpa browser: isi data/lab-tujuan.js rapi dan tidak kembar.
   Dengan ESA_URL=http://127.0.0.1:8080: setiap lab di setiap peran punya
   penjelasan, penjelasan muncul di bawah saat diklik dan mengikuti slide,
   "pelajari ini" membuka labnya, dan kartu Praktik maupun Teori berpusat di
   tengah meski barisnya tidak penuh.
   Jalankan: ESA_URL=http://127.0.0.1:8080 node tests/praktik-hint.test.mjs */
import { sebagaiMember } from './bantu-akses.mjs';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
let gagal = 0, lulus = 0;
const cek = (ok, pesan) => { if (ok) lulus++; else { gagal++; console.error('✗ ' + pesan); } };
const w = {};
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'data/lab-tujuan.js'), 'utf8'), { window: w });
const isi = Object.entries(w.LAB_TUJUAN);
cek(isi.every(([, x]) => x.length === 2 && x.every((t) => t.length >= 12 && t.length <= 90 && !/[.!]$/.test(t))), 'tiap lab: dua frasa pendek tanpa titik di akhir');
const frasa = isi.map(([, x]) => x.join('|'));
cek(new Set(frasa).size === frasa.length, 'penjelasan tidak ada yang kembar');

if (process.env.ESA_URL) {
  const { chromium } = await import(process.env.PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright/index.mjs');
  const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
  const galat = [];
  const buka = async (viewport) => {
    const p = await sebagaiMember(await b.newPage({ viewport }));
    p.on('pageerror', (e) => galat.push(e.message));
    await p.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (r) => r.abort());
    await p.goto(process.env.ESA_URL.replace(/\/$/, '') + '/index.html', { waitUntil: 'domcontentloaded' });
    await p.waitForFunction(() => window.esaPraktikDeck && window.ESA_LABS_INDEX && window.esaPeranJalur && typeof openJalur === 'function');
    return p;
  };
  const ke = async (p, jalur, level, bagian) => {
    await p.evaluate((t) => openJalur(t), jalur);
    await p.waitForTimeout(600);
    await p.evaluate(([l, g]) => esaJalurKe('materi', { level: l, bagian: g }), [level, bagian]);
    await p.waitForSelector(bagian === 'praktik' ? '.prak-deck' : '.esa-deck-on');
    await p.waitForTimeout(700);
  };
  // Jarak kiri dan kanan isi satu baris harus sama.
  const miring = (p, wadah, kartu) => p.evaluate(([w, k]) => {
    const W = [...document.querySelectorAll(w)].find((x) => x.offsetParent && x.getBoundingClientRect().left >= 0 && x.getBoundingClientRect().left < innerWidth).getBoundingClientRect();
    const baris = {};
    [...document.querySelectorAll(k)].filter((x) => x.offsetParent).map((x) => x.getBoundingClientRect()).filter((r) => r.left >= W.left - 2 && r.right <= W.right + 2)
      .forEach((r) => { const b = baris[Math.round(r.top)] = baris[Math.round(r.top)] || [1e9, 0]; b[0] = Math.min(b[0], r.left); b[1] = Math.max(b[1], r.right); });
    const s = Object.values(baris).map(([l, r]) => Math.abs((l - W.left) - (W.right - r)));
    return s.length ? Math.max(...s) : 999;
  }, [wadah, kartu]);

  const p = await buka({ width: 1500, height: 980 });
  await ke(p, 'S10', 'P1', 'praktik');
  cek(await p.evaluate(() => !window.LAB_TUJUAN && document.querySelector('.prak-hint-isi').hidden), 'penjelasan tertutup dan berkasnya belum diunduh sebelum diklik');
  for (let i = 0; i < 2; i++) { cek(await miring(p, '.prak-panggung', '.prak-card') <= 3, 'kartu Praktik di tengah, slide ' + i); await p.click('.prak-chip-lab >> nth=1'); await p.waitForTimeout(500); }
  await p.click('.prak-hint-tombol');
  await p.waitForSelector('.prak-hint-lab');
  const baca = () => p.evaluate(() => ({
    kartu: [...document.querySelectorAll('.prak-card')].filter((x) => x.offsetParent).map((x) => x.dataset.lab),
    isi: [...document.querySelectorAll('.prak-hint-lab')].map((x) => [x.querySelector('button').dataset.lab, x.querySelector('p').textContent]),
    bawah: document.querySelector('.prak-hint-isi').getBoundingClientRect().top >= document.querySelector('.prak-hint-tombol').getBoundingClientRect().bottom
  }));
  const satu = await baca();
  cek(satu.bawah && satu.kartu.length > 1 && satu.isi.map((x) => x[0]).join() === satu.kartu.join(), 'penjelasan di bawah tombol, satu untuk tiap lab yang tampil');
  cek(satu.isi.every((x) => /^Kalau kamu mau belajar tentang .+ dan menguasai .+, pelajari ini\.$/.test(x[1])), 'kalimatnya: belajar tentang … dan menguasai …, pelajari ini');
  await p.click('.prak-bar .esa-deck-prev'); await p.click('.prak-bar .esa-deck-prev'); await p.waitForTimeout(200);
  const dua = await baca();
  cek(dua.isi.map((x) => x[0]).join() === dua.kartu.join() && dua.kartu.join() !== satu.kartu.join(), 'pindah tingkat: penjelasan ikut berganti');
  await p.click('.prak-hint-lab button >> nth=0');
  await p.waitForFunction(() => location.hash.startsWith('#praktik/'));
  lulus++;
  await p.evaluate(() => closeSimulator());

  // Semua peran di semua Academy
  const kosong = await p.evaluate(() => {
    const d = document.createElement('div'), out = new Set(); let n = 0;
    for (const id of Object.keys(ACADEMY_NAMES)) for (const l of esaPeranJalur(id)) {
      d.innerHTML = esaAcademyPracticeHtml(id, l.id);
      d.querySelectorAll('.prak-card').forEach((k) => { n++; if (!esaLabTujuan(k.dataset.lab)) out.add(k.dataset.lab); });
    }
    return { n, out: [...out] };
  });
  cek(kosong.n > 300 && !kosong.out.length, `setiap lab di setiap peran punya penjelasan (${kosong.n} kartu; kurang: ${kosong.out})`);

  // Teori
  await ke(p, 'S10', 'P1', 'teori');
  cek(await miring(p, '.esa-deck-track', '.esa-slide .crs-card') <= 6, 'kartu Teori di tengah');
  await ke(p, 'S6', 'L3', 'teori');
  cek(await miring(p, '.esa-deck-track', '.esa-slide .crs-card') <= 6, 'kartu Teori Manajer Energi di tengah');
  await p.close();

  const m = await buka({ width: 390, height: 844 });
  await ke(m, 'S10', 'P1', 'praktik');
  await m.click('.prak-hint-tombol'); await m.waitForSelector('.prak-hint-lab');
  cek(await m.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'HP: penjelasan tidak melebar');
  cek(!galat.length, 'tanpa galat JavaScript: ' + galat.join(' | '));
  await b.close();
}
console.log(`${gagal ? 'GAGAL' : 'LULUS'} praktik-hint: ${lulus} cek lulus, ${gagal} gagal`);
process.exit(gagal ? 1 : 0);
