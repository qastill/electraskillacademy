// Narasi suara PPT (ppt-suara.js). Pengucapan dan naskah semua dek diperiksa di
// Node; urutan baca, pindah slide, dan berhenti diperiksa di peramban dengan
// suara tiruan (mesin suara sungguhan hanya ada di perangkat pengguna).
// Jalankan: BASE=http://127.0.0.1:8080 node tests/ppt-suara.test.mjs
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import fs from 'node:fs';
import vm from 'node:vm';

const ROOT = new URL('../', import.meta.url), BASE = process.env.BASE || process.env.ESA_URL || 'http://127.0.0.1:8080';
let lulus = 0, gagal = 0;
const cek = (ok, nama) => { if (ok) lulus++; else { gagal++; console.log('✗ ' + nama); } };
const w = { addEventListener() {} }; w.window = w; vm.createContext(w); vm.runInContext(fs.readFileSync(new URL('ppt-suara.js', ROOT), 'utf8'), w);
const { lafal, potong, naskah, cocok } = w.ESA_SUARA;

for (const [a, b] of [
  ['Energi 7.300 kWh/m² × Rp 1.500', 'Energi 7.300 kilowatt jam per meter persegi kali 1.500 rupiah'],
  ['48 V, 12,5 A, 25 °C ± 2%', '48 volt, 12,5 ampere, 25 derajat Celsius kurang lebih 2 persen'],
  ['10 − 2 = 8 m³/jam', '10 dikurangi 2 sama dengan 8 meter kubik per jam'],
  ['IEC 60364-4-41', 'IEC 60364-4-41'], ['15-20%', '15 sampai 20 persen'], ['10⁻³ detik', '10 pangkat minus 3 detik'],
  ['Rp 2,5 juta/tahun', '2,5 juta rupiah per tahun'], ['Petugas K3 & CO₂', 'Petugas K tiga dan C O dua'], ['Kabel A dan V', 'Kabel A dan V'], ['cos φ 0,85', 'cos phi 0,85'],
]) cek(lafal(a) === b, `lafal "${a}" → "${lafal(a)}"`);
cek(cocok('Trafo interbus menghubungkan dua jaringan transmisi', ['Pembangkit besar dengan pusat beban', 'Trafo menghubungkan jaringan transmisi']) === 1 && cocok('Cuaca hari ini cerah', ['Trafo daya']) === -1, 'gambar yang disorot sesuai kalimat');

const aneh = {};
for (const f of fs.readdirSync(new URL('data/ppt/', ROOT))) {
  const salah = [];
  JSON.parse(fs.readFileSync(new URL('data/ppt/' + f, ROOT))).slide.forEach((s, i) => {
    const n = naskah(s);
    if (n.some(x => x === undefined || /undefined|\[object/.test(x)) || n.length < 2 && s.t !== 'sampul') salah.push(`slide ${i + 1} (${s.t}) naskahnya kurang`);
    for (const x of n) if (typeof x === 'string' && x !== 'JAWAB') for (const k of potong(x)) { const b = lafal(k); if (k.length > 190 || !b) salah.push(`slide ${i + 1}: potongan ${k.length} huruf`); for (const c of b.match(/[^\w\s.,:;?!'’\-\u00c0-\u017f]/g) || []) aneh[c] = (aneh[c] || 0) + 1; }
  });
  cek(!salah.length, `${f}: ${salah.join('; ')}`);
}
cek(!Object.keys(aneh).length, 'simbol yang belum punya lafal: ' + JSON.stringify(aneh));

const b = await chromium.launch(), galat = [];
// Suara tiruan: tiap ucapan "selesai" dalam beberapa milidetik dan dicatat.
const tiruan = bahasa => { const q = window.__ucap = []; let n = 0; const S = { getVoices: () => bahasa ? [{ name: 'Google', lang: 'en-US', default: true }, { name: 'Google Bahasa Indonesia', lang: bahasa }] : [{ name: 'Google', lang: 'en-US' }], addEventListener() {}, cancel() { n++; }, speak(u) { const m = n; q.push([u.text, u.lang, document.getElementById('hal').textContent]); setTimeout(() => { if (m === n) u.onstart?.({}); }, 1); setTimeout(() => { if (m === n && !window.__tahan) u.onend?.({}); }, 4); } }; Object.defineProperty(window, 'speechSynthesis', { value: S, configurable: true }); window.SpeechSynthesisUtterance = function (t) { this.text = t; }; };
const buka = async (bahasa, ukuran = { width: 1280, height: 720 }, url = '/ppt.html?m=4F.34') => { const p = await b.newPage({ viewport: ukuran }); p.on('pageerror', e => galat.push(e.message)); await p.route(/googleapis|gstatic|googleusercontent/, r => r.abort()); await p.addInitScript(tiruan, bahasa); await p.goto(BASE + url); await p.waitForSelector('#bilah:not([hidden])'); return p; };
try {
  const D = JSON.parse(fs.readFileSync(new URL('data/ppt/4F.34.json', ROOT))), p = await buka('id-ID');
  cek(!(await p.evaluate(() => __ucap.length)), 'tidak bersuara sebelum tombol ditekan');
  await p.click('#suara'); await p.waitForFunction(() => __ucap.some(x => /^3 \//.test(x[2])), null, { timeout: 15000 });
  let q = await p.evaluate(() => __ucap);
  cek(q.every(x => x[1] === 'id-ID') && q[0][0].startsWith(D.slide[0].h.slice(0, 20)) && q.some(x => x[2].startsWith('2 /') && x[0].includes('dapur restoran')), 'judul dan penjelasan dibaca suara Indonesia, slide maju sendiri');
  cek(await p.getAttribute('#suara', 'aria-pressed') === 'true' && (await p.textContent('#suara')).trim() === 'Hentikan', 'tombol menunjukkan suara menyala');
  await p.click('#suara'); await p.waitForTimeout(100); const n0 = await p.evaluate(() => __ucap.length), h0 = await p.textContent('#hal'); await p.waitForTimeout(1400);
  cek(await p.evaluate(() => __ucap.length) === n0 && await p.textContent('#hal') === h0, 'tombol menghentikan suara dan slide');
  // Kuis di dalam dek: jeda dulu, baru jawabannya dibuka dan dibaca.
  const c = D.slide.findIndex(s => s.t === 'cek'); await p.goto('about:blank'); await p.goto(`${BASE}/ppt.html?m=4F.34#${c + 1}`); await p.waitForSelector('.cek .utama'); await p.click('#suara'); await p.waitForTimeout(1500);
  cek(await p.isVisible('.cek .utama') && !(await p.evaluate(a => __ucap.some(x => x[0].startsWith(a)), D.slide[c].a.slice(0, 12))), 'jawaban belum dibuka saat jeda berpikir');
  await p.waitForFunction(k => __ucap.filter(x => x[2].startsWith(k)).length >= 4, `${c + 1} /`, { timeout: 9000 }); cek(true, 'jawaban dibuka lalu dibaca');
  await p.click('#suara');
  // Gambar ikut kalimat.
  const g = D.slide.findIndex(s => s.ket && s.t === 'gambar');
  if (g >= 0) { await p.goto('about:blank'); await p.goto(`${BASE}/ppt.html?m=4F.34#${g + 1}`); await p.waitForSelector('.pilih button'); await p.evaluate(() => { window.__klik = new Set(); document.addEventListener('click', e => { if (e.target.closest('.pilih')) __klik.add(e.target.textContent); }, true); }); await p.click('#suara'); await p.waitForFunction(k => !document.getElementById('hal').textContent.startsWith(k), `${g + 1} /`, { timeout: 15000 }); cek(await p.evaluate(() => __klik.size) >= 1, 'bagian gambar disorot saat dibicarakan'); await p.click('#suara'); }
  // Slide terakhir: berhenti sendiri.
  await p.goto('about:blank'); await p.goto(`${BASE}/ppt.html?m=4F.34#${D.slide.length}`); await p.waitForSelector('#suara'); await p.click('#suara'); await p.waitForFunction(() => document.getElementById('suara').getAttribute('aria-pressed') === 'false', null, { timeout: 9000 }); cek(true, 'berhenti di slide terakhir');
  await p.close();

  const t = await buka(null); await t.click('#suara'); await t.waitForSelector('#catatan', { timeout: 5000 });
  cek(!(await t.evaluate(() => __ucap.length)) && /belum punya suara bahasa Indonesia/.test(await t.textContent('#catatan')), 'tanpa suara Indonesia: diberi petunjuk, tidak dibaca suara asing'); await t.close();
  const h = await buka('in_ID', { width: 360, height: 640 });
  cek(await h.evaluate(() => { const r = [...document.querySelectorAll('#bilah > *')].filter(e => e.offsetWidth).map(e => e.getBoundingClientRect()); return document.documentElement.scrollWidth <= 360 && r.every((x, i) => x.left >= 0 && x.right <= 360 && (!i || x.left >= r[i - 1].right)) && [...document.querySelectorAll('#bilah button, #hal')].every(e => { if (!e.offsetWidth) return true; const g = document.createRange(); g.selectNodeContents(e); const t = g.getBoundingClientRect(), k = e.getBoundingClientRect(); return t.height < 24 && t.left >= k.left - 1 && t.right <= k.right + 1; }); }), 'bilah muat di HP 360 tanpa tulisan patah'); await h.click('#suara'); await h.waitForFunction(() => __ucap.length > 1); cek((await h.evaluate(() => __ucap[0][1])) === 'id-ID', 'kode bahasa lama (in_ID) dikenali'); await h.close();
  // Di dalam bingkai: berhenti saat bingkainya disembunyikan (pindah tab modul).
  const f = await b.newPage(); await f.addInitScript(tiruan, 'id-ID'); await f.addInitScript(() => { window.__tahan = true; }); await f.goto(BASE + '/robots.txt'); await f.evaluate(() => { document.body.innerHTML = '<div id="w"><iframe src="/ppt.html?m=4F.34" width="900" height="560"></iframe></div>'; });
  const fr = f.frameLocator('iframe'); await fr.locator('#suara').click(); cek(await fr.locator('#suara').getAttribute('aria-pressed') === 'true', 'menyala di dalam halaman modul'); await f.evaluate(() => { document.getElementById('w').style.display = 'none'; }); await f.waitForTimeout(400); cek(await fr.locator('#suara').getAttribute('aria-pressed') === 'false', 'berhenti saat pindah tab modul'); await f.close();
  cek(!galat.length, 'tanpa galat: ' + galat.join(' | '));
} finally { await b.close(); }
console.log(`${lulus} lulus, ${gagal} gagal`);
process.exit(gagal ? 1 : 0);
