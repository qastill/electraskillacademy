// Penjaga berbagi sertifikat ke LinkedIn.
//   BASE=http://127.0.0.1:8080 node tests/linkedin-sertifikat.test.mjs
//
// Yang dijaga:
//   1. /sertifikat/<ID> dirakit di server: kartu tautannya memuat nama dan
//      pelatihannya tanpa JavaScript, aman dari sisipan HTML, dan sertifikat
//      yang tidak ada/dicabut tidak pernah tampil sebagai terverifikasi;
//   2. tombol LinkedIn di layar kelulusan membuka unggahan yang sudah terisi,
//      teksnya ikut disalin, dan formulir profilnya terisi;
//   3. nama program di server sama dengan yang dipakai aplikasi.
import { chromium, devices } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const ASAL = process.env.BASE || process.env.ESA_URL || 'http://127.0.0.1:8080';
let gagal = 0;
const cek = (nama, ok, info = '') => { console.log(`${ok ? 'PASS' : 'FAIL'} ${nama}${ok ? '' : ' — ' + info}`); if (!ok) gagal++; };

// ---- 1. Halaman yang dirakit di server ----
process.env.SUPABASE_URL = 'https://uji.invalid'; process.env.SUPABASE_ANON_KEY = 'uji';
const { default: handler, namaProgram } = await import(path.join(ROOT, 'api/sertifikat.js'));
const { AKADEMI, PROGRAM } = await import(path.join(ROOT, 'lib/nama-program.js'));
let baris = [];
globalThis.fetch = async (u) => { cek.url = String(u); return { ok: true, json: async () => baris }; };
async function minta(id) {
  const h = {}; let status = 0, isi = '';
  const res = { setHeader: (k, v) => { h[k] = v; }, status(s) { status = s; return this; }, send(t) { isi = t; return this; } };
  await handler({ query: { id }, headers: {}, socket: {} }, res);
  return { status, isi, h };
}
const og = (t, n) => (t.match(new RegExp(`property="og:${n}" content="([^"]*)"`)) || [])[1];
const ID = 'ESA-LULUS-S6-L3-ABC123-XY9Z';
baris = [{ name: 'Rina Kartika Sari', level_id: 'LULUS-L3', track_id: 'S6', avg_score: 86, module_count: 9, completed_at: '2026-12-28T03:00:00Z' }];
let r = await minta(ID);
cek('kartu memuat nama dan pelatihannya', r.status === 200 && og(r.isi, 'title') === 'Rina Kartika Sari lulus pelatihan Manajer Energi', og(r.isi, 'title'));
cek('keterangan kartu: Academy, nilai, tanggal', /Energy Audit Academy.*Nilai akhir 86 · 9 modul · 28 Desember 2026/.test(og(r.isi, 'description')), og(r.isi, 'description'));
cek('gambar kartu sertifikat 1200×630 ada', og(r.isi, 'image').endsWith('/og-sertifikat.png') && (() => { const b = fs.readFileSync(path.join(ROOT, 'og-sertifikat.png')); return b.readUInt32BE(16) === 1200 && b.readUInt32BE(20) === 630; })());
cek('alamat kartu = alamat yang dibagikan', og(r.isi, 'url') === `https://electraacademy.com/sertifikat/${ID}`);
cek('penafian BNSP tercantum', /bukan sertifikat kompetensi BNSP/.test(r.isi));
baris = [{ ...baris[0], name: '<script>alert(1)</script>"' }];
r = await minta(ID);
cek('nama tidak bisa menyisipkan HTML', !/<script/i.test(r.isi));
baris = [];
r = await minta(ID);
cek('sertifikat yang tidak ada: 404, tanpa kata terverifikasi', r.status === 404 && !/terverifikasi/i.test(r.isi) && og(r.isi, 'image').endsWith('/og-image.png'));
baris = [{ name: 'Rina', level_id: 'LULUS-L3', track_id: 'S6', is_revoked: true }];
r = await minta(ID);
cek('sertifikat yang dicabut tidak tampil sah', /dicabut/.test(r.isi) && !/terverifikasi/i.test(r.isi));
r = await minta('"><img src=x>');
cek('ID aneh ditolak', r.status === 400 && !/<img/.test(r.isi));
cek('nama program: skema, peran, dan Academy lama', namaProgram('LULUS-P1', 'S1').program === 'Teknisi Instalasi Bangunan' && namaProgram('LULUS', 'S1').program === 'Electrical Installation Academy' && namaProgram('LULUS-L3', 'S24').program === 'ISO 50001 Lanjutan');
const v = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
cek('alamat /sertifikat/<ID> diarahkan ke perakitnya', (v.rewrites || []).some((x) => x.source === '/sertifikat/:id' && x.destination === '/api/sertifikat?id=:id'));

// ---- 2. Tombol di layar kelulusan ----
const browser = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
for (const [label, opsi] of [['komputer', { viewport: { width: 1366, height: 800 } }], ['ponsel', devices['iPhone 13']]]) {
  const ctx = await browser.newContext({ serviceWorkers: 'block', ...opsi });
  await ctx.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (x) => x.abort());
  await ctx.addInitScript(() => {
    localStorage.setItem('esa_logged_in_user', JSON.stringify({ name: 'Rina Kartika Sari', email: 'uji@contoh.id', loggedAt: Date.now(), provider: 'manual' }));
    localStorage.setItem('esa_data_v1', JSON.stringify({ profile: { name: 'Rina Kartika Sari', email: 'uji@contoh.id' }, modules: {}, levels: {} }));
    localStorage.setItem('esa_kelulusan_v1', JSON.stringify({ S6_L3: { kunci: 'S6_L3', trackId: 'S6', levelId: 'L3', pelatihan: 'Manajer Energi', akademi: 'Energy Audit Academy', jenis: 'skema', certId: 'ESA-LULUS-S6-L3-ABC123-XY9Z', tanggal: '2026-12-28T03:00:00Z', skor: 86, modul: ['Menyusun rencana', 'Menerapkan sistem', 'Memantau kinerja', 'Mengevaluasi hasil', 'Modul kelima'].map((title, i) => ({ code: '6X.0' + i, title, tingkat: 'L3', skor: 86 })), jp: 36, lab: [], proyek: null, nama: 'Rina Kartika Sari', dirayakan: true } }));
    window.__buka = []; window.__salin = [];
    window.open = (u) => { window.__buka.push(u); return null; };
    document.addEventListener('copy', () => window.__salin.push((document.activeElement && document.activeElement.value) || ''));
  });
  const p = await ctx.newPage(), galat = [];
  p.on('pageerror', (e) => galat.push(e.message));
  await p.goto(ASAL + '/', { waitUntil: 'load' });
  await p.waitForFunction(() => window.esaBukaKelulusan && window.esaShareCert);
  await p.evaluate(() => { window.__sinkron = []; window.esaSyncLevelCompletion = (d) => window.__sinkron.push(d); esaBukaKelulusan('S6_L3'); });
  await p.click('[data-kl-linkedin="linkedin"]');
  const a = await p.evaluate(() => ({ buka: window.__buka, salin: window.__salin, sinkron: window.__sinkron.map((x) => x.certId), masih: !!document.getElementById('kl-overlay') }));
  const u = new URL(a.buka[0] || 'about:blank'), tautan = ASAL + '/sertifikat/ESA-LULUS-S6-L3-ABC123-XY9Z';
  const teks = a.salin[0] || '';
  cek(`${label}: satu klik membuka unggahan LinkedIn`, a.buka.length === 1 && (label === 'ponsel' ? u.pathname === '/sharing/share-offsite/' && u.searchParams.get('url') === tautan : u.searchParams.get('shareActive') === 'true' && u.searchParams.get('text') === teks), a.buka[0]);
  cek(`${label}: teksnya lengkap dan sudah disalin`, ['lulus pelatihan Manajer Energi', 'nilai akhir 86', '• Menyusun rencana', '• Mengevaluasi hasil', tautan, '#ManajerEnergi'].every((k) => teks.includes(k)) && !teks.includes('Modul kelima') && teks.length < 3000, teks);
  cek(`${label}: catatan sertifikat dikirim dulu supaya tautannya hidup`, a.sinkron[0] === 'ESA-LULUS-S6-L3-ABC123-XY9Z' && a.masih);
  await p.waitForTimeout(700);
  cek(`${label}: petunjuk "tekan Post" terlihat di atas layar kelulusan`, await p.evaluate(() => { const e = [...document.querySelectorAll('.esa-toast.show, .esa-toast.active')].find((x) => /Post/.test(x.textContent)); if (!e) return false; const q = e.getBoundingClientRect(); return e.contains(document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2)) || +getComputedStyle(e).zIndex > +getComputedStyle(document.getElementById('kl-overlay')).zIndex; }));
  if (process.env.FOTO) await p.screenshot({ path: `${process.env.FOTO}-${label}.png` });
  await p.click('[data-kl-linkedin="linkedin-profil"]');
  const f = new URL(await p.evaluate(() => window.__buka[1])).searchParams;
  cek(`${label}: formulir profil terisi`, f.get('name') === 'Pelatihan Manajer Energi' && f.get('organizationName') === 'Electra Skill Academy' && f.get('issueYear') === '2026' && f.get('issueMonth') === '12' && f.get('certUrl') === tautan, String(f));
  cek(`${label}: tombol tidak meluber, tidak perlu menggulir`, await p.evaluate(() => { const k = document.querySelector('.kl-kartu'), q = k.getBoundingClientRect(); return k.scrollHeight <= k.clientHeight + 1 && q.bottom <= innerHeight + 1 && [...k.querySelectorAll('button,a')].every((e) => !e.offsetWidth || (e.getBoundingClientRect().left >= q.left - 1 && e.getBoundingClientRect().right <= q.right + 1)); }));
  const tombol = await p.evaluate(() => esaShareCertButtonsHTML('S6_L3', { gelap: true, lulus: true }));
  cek(`${label}: daftar sertifikat di profil juga punya tombolnya`, /'linkedin'/.test(tombol) && /'linkedin-profil'/.test(tombol) && !/'instagram'/.test(tombol));
  if (label === 'komputer') {
    const app = await p.evaluate(() => ({ a: ACADEMY_NAMES, o: Object.fromEntries(Object.entries(LEVEL_OVERRIDES).map(([k, x]) => [k, x.name])) }));
    const beda = Object.keys(app.o).filter((k) => { const [t, l] = k.split('_'); return (PROGRAM[t] || {})[l] !== app.o[k]; }).concat(Object.keys(app.a).filter((k) => AKADEMI[k] !== app.a[k]));
    cek('nama program di server = di aplikasi', !beda.length, beda.join(', '));
  }
  cek(`${label}: tanpa galat`, !galat.length, galat.join(' | '));
  await ctx.close();
}
await browser.close();
console.log(gagal ? `${gagal} GAGAL` : 'Semua lolos');
process.exit(gagal ? 1 : 0);
