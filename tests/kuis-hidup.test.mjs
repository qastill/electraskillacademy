// Kuis bergambar (quiz-hidup.js). Di Node: gambar tiap soal tersedia dan tidak
// pernah menunjuk ke sebagian pilihan jawaban. Di peramban: adegan tampil,
// baterai dan efek mengikuti jawaban, semua soal muat satu layar.
// Jalankan: ESA_URL=http://127.0.0.1:8080 node tests/kuis-hidup.test.mjs
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import fs from 'node:fs';
import vm from 'node:vm';
const ROOT = new URL('../', import.meta.url), BASE = process.env.ESA_URL || process.env.BASE || 'http://127.0.0.1:8080', baca = f => fs.readFileSync(new URL(f, ROOT), 'utf8');
let lulus = 0, gagal = 0; const cek = (ok, n) => { if (ok) lulus++; else { gagal++; console.log('✗ ' + n); } };
const w = {}; w.window = w; vm.createContext(w);
for (const f of ['ppt-gambar.js', 'quiz-hidup.js', 'data/quiz-bank.js', ...['kuis-inti', 'kuis'].flatMap(d => fs.readdirSync(new URL(`data/${d}/`, ROOT)).filter(x => x.endsWith('.js')).map(x => `data/${d}/${x}`))]) vm.runInContext(baca(f) + '\n;if (typeof QUIZ_BANK !== "undefined") this.QUIZ_BANK = QUIZ_BANK;', w, { filename: f });
vm.runInContext(baca('data/app-data.js'), w); const judul = {}; for (const t in w.CURRICULUM) for (const m of w.CURRICULUM[t]) judul[m.code] = m.title;
const { pilih, aturan } = w.ESA_KUIS_GAMBAR, nama = [...new Set(aturan.map(a => a[0]))];
cek(nama.every(n => w.esaGambar(n)), 'semua gambar ada di pustaka: ' + nama.filter(n => !w.esaGambar(n)));
let n = 0, khas = 0; const bocor = [], polos = h => String(h).replace(/<[^>]*>/g, ' ').replace(/&[a-z]+;/g, ' ').toLowerCase();
for (const bank of [w.KUIS_INTI, w.QUIZ_BANK_KUIS, w.QUIZ_BANK]) for (const k in bank || {}) for (const q of bank[k]) {
  const p = pilih(q, judul[k] || ''); n++; if (!['tanya', 'kalkulator'].includes(p[0])) khas++;
  for (const g of p) for (const a of aturan) if (a[0] === g) { const c = q.opts.filter(o => a[1].test(polos(o))).length; if (c && c < q.opts.length) bocor.push(`${k}: ${g}`); }
  const r = pilih({ ...q, a: (q.a + 1) % q.opts.length, explain: 'x' }, judul[k] || ''); if (r.join() !== p.join()) bocor.push(`${k}: gambar bergantung kunci`);
}
cek(n > 2900 && !bocor.length, `gambar tidak membocorkan jawaban (${n} soal): ${bocor.slice(0, 5)}`); cek(khas / n > .8, `soal bergambar khas ${Math.round(khas / n * 100)}%`);

const b = await chromium.launch(), galat = [];
const buka = async (v, kode) => { const p = await b.newPage({ viewport: v }); p.on('pageerror', e => galat.push(e.message)); await p.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort()); await p.addInitScript(() => { localStorage.setItem('esa_logged_in_user', JSON.stringify({ name: 'Uji Kuis', email: 'uji-kuis@contoh.id', loggedAt: Date.now(), provider: 'manual' })); window.__nada = 0; const A = window.AudioContext; if (A) { const s = A.prototype.createOscillator; A.prototype.createOscillator = function () { __nada++; return s.call(this); }; } }); await p.goto(BASE + '/'); await p.waitForFunction(() => typeof openModul === 'function' && typeof esaTempatModul === 'function' && window.CURRICULUM && window.CURRICULUM.S1); await p.evaluate(k => { window.esaIsMemberActive = () => true; const t = esaTempatModul(k); openModul(k, t.track, t.level); }, kode); await p.waitForFunction(k => window.esaKuisAktif && esaKuisAktif.code === k && document.querySelector('.quiz-item.kini'), kode); await p.evaluate(() => { switchTab('quiz'); }); await p.waitForSelector('.quiz-item.kini .quiz-adegan svg', { timeout: 15000 }); await p.waitForTimeout(300); return p; };
const jawab = (p, benar) => p.evaluate(x => { const it = document.querySelector('.quiz-item.kini'), o = [...it.querySelectorAll('.quiz-option')], a = +o[0].getAttribute('onclick').match(/(\d+)\)$/)[1]; o[x ? a : (a + 1) % o.length].click(); }, benar);
try {
  for (const [nm, v] of [['laptop', { width: 1280, height: 720 }], ['desktop', { width: 1440, height: 900 }], ['HP', { width: 390, height: 844 }]]) {
    const p = await buka(v, '4F.31'), jml = await p.locator('#quiz-list > .quiz-item').count();
    cek(await p.locator('.quiz-adegan svg, .quiz-svg-wrap').count() === jml, `${nm}: semua soal bergambar`);
    const utama = await p.$$eval('.quiz-adegan', e => e.map(x => x.dataset.gambar.split(' ')[0])); cek(new Set(utama).size >= 5, `${nm}: gambarnya beragam (${utama})`);
    await jawab(p, true); await p.waitForTimeout(60);
    cek(await p.locator('#quiz-baterai i.isi').count() === 1 && await p.evaluate(() => __nada) >= 2 && await p.locator('.quiz-percik').count() > 5, `${nm}: benar → baterai terisi, bunyi, percikan`);
    await p.evaluate(() => esaSoalGeser(1)); await jawab(p, false); await p.waitForTimeout(60);
    cek(await p.locator('#quiz-baterai i.isi').count() === 1 && await p.locator('.quiz-item.kini .quiz-option.wrong').count() === 1, `${nm}: salah → baterai tidak bertambah`);
    const buruk = [];
    for (let i = 0; i < jml; i++) {
      await p.evaluate(i => esaSoalKe(i), i); if (i > 1) await jawab(p, true); await p.waitForTimeout(40);
      const r = await p.evaluate(() => { const l = document.getElementById('quiz-list'), a = document.querySelector('.quiz-item.kini .quiz-adegan'); return { lebih: l.scrollHeight - l.clientHeight, lebar: document.documentElement.scrollWidth - innerWidth, tinggi: a ? a.offsetHeight : 99, huruf: parseFloat(getComputedStyle(document.querySelector('.quiz-item.kini .quiz-q-text')).fontSize) }; });
      if ((v.width > 900 && r.lebih > 1) || r.lebar > 0 || r.huruf < 14) buruk.push(`${i + 1}:${JSON.stringify(r)}`);
    }
    cek(!buruk.length, `${nm}: muat satu layar setelah dijawab: ${buruk}`);
    cek(await p.evaluate(() => document.getElementById('quiz-baterai').classList.contains('lulus') && document.getElementById('quiz-baterai').querySelectorAll('.isi').length) === jml - 1, `${nm}: baterai melewati batas lulus`);
    cek(/batas lulus|beruntun/.test(await p.textContent('#quiz-kabar')), `${nm}: kabar kemajuan muncul`);
    if (nm === 'laptop') { await p.click('#quiz-suara'); const s0 = await p.evaluate(() => __nada); await p.evaluate(() => esaSoalKe(1)); await jawab(p, true); await p.waitForTimeout(60); cek(await p.evaluate(() => __nada) === s0 && await p.getAttribute('#quiz-suara', 'aria-pressed') === 'false', 'tombol bunyi mematikan suara'); }
    await p.close();
  }
  cek(!galat.length, 'tanpa galat: ' + galat.join(' | '));
} finally { await b.close(); }
console.log(`${lulus} lulus, ${gagal} gagal`); process.exit(gagal ? 1 : 0);
