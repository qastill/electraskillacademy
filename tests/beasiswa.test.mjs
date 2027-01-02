import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
const baca = (f) => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
Object.assign(process.env, { SUPABASE_URL: 'https://sb.test', SUPABASE_SERVICE_ROLE_KEY: 'kunci-uji' });
const { default: handler, buatTiket, bacaTiket, kunciEmail, tautanPost } = await import('../api/beasiswa.js');
const { KARIER, TANYA, cocokkan } = await import('../lib/karier-beasiswa.js');
const { KARAKTER } = await import('../beasiswa/karakter.js');

// Pencocokan: 24 bidang semuanya bisa menang, dan hasilnya selalu sesuai minat.
const { LATAR } = await import('../beasiswa/adegan.js');
for (const x of [KARAKTER, LATAR]) assert.deepEqual(Object.keys(KARIER), Object.keys(x));
for (const [id, x] of Object.entries(KARIER)) { assert.ok(x.s && x.a && x.g, id); for (const [, n] of LATAR[id].matchAll(/href="(\w+)"/g)) readFileSync(new URL(`../beasiswa/${n}.webp`, import.meta.url)); } assert.equal(Object.keys(KARIER).length, 24);
const menang = new Set(), minat = TANYA[0].pilih.map((x) => x[0]);
for (const a of minat) for (const b of minat) for (const [t] of TANYA[1].pilih) for (const [k] of TANYA[2].pilih) {
  const h = cocokkan({ m: a === b ? [a] : [a, b], t: [t], k: [k] }); menang.add(h[0]);
  assert.equal(new Set(h).size, 3); assert.ok(KARIER[h[0]].m.some((x) => x === a || x === b));
}
assert.equal(menang.size, 24);

// Tiket: berlaku 30 hari, tidak bisa diubah.
const t = buatTiket('a@x.id');
assert.equal(bacaTiket(t), 'a@x.id'); assert.equal(bacaTiket(t, Date.now() + 31 * 864e5), null);
assert.equal(bacaTiket(Buffer.from('{"e":"b@x.id","h":9999999999999}').toString('base64url') + '.' + t.split('.')[1]), null);
for (const x of ['', 'x', 'x.y', null]) assert.equal(bacaTiket(x), null);
assert.equal(kunciEmail('ra.ni+1@googlemail.com'), 'rani@gmail.com'); assert.equal(kunciEmail('ra.ni+1@x.id'), 'ra.ni@x.id');

// Tautan post.
const IG = 'https://www.instagram.com/p/DAbc_12-x/', LI = 'https://www.linkedin.com/feed/update/urn:li:activity:7123456789012345678/';
for (const u of [IG, 'instagram.com/reel/DAbc_12-x/?igsh=zz', 'https://www.instagram.com/rani.p/p/DAbc_12-x']) assert.equal(tautanPost('ig', u), IG);
assert.equal(tautanPost('ig', 'https://www.instagram.com/share/p/BAabc12/'), 'https://www.instagram.com/share/p/BAabc12/');
for (const u of [LI, 'https://id.linkedin.com/posts/rani-putri_halo-activity-7123456789012345678-AbCd?utm_source=share', 'https://www.linkedin.com/feed/update/urn%3Ali%3Aactivity%3A7123456789012345678']) assert.equal(tautanPost('li', u), LI);
assert.match(tautanPost('li', 'https://www.linkedin.com/posts/r_x-share-7123456789012345678-a'), /urn:li:share:/);
assert.equal(tautanPost('li', 'https://lnkd.in/p/gAb12cd'), 'https://lnkd.in/p/gAb12cd');
for (const u of ['', 'https://www.instagram.com/rani/', 'https://evil.test/p/DAbc_12-x/', 'https://instagram.com.evil.test/p/DAbc_12-x/', 'javascript:alert(1)', 'https://www.instagram.com/%E0%A4%A']) assert.equal(tautanPost('ig', u), null);
for (const u of ['https://www.linkedin.com/in/rani/', 'https://evil.test/posts/a-activity-7123456789012345678', IG]) assert.equal(tautanPost('li', u), null);

// Server dengan jaringan tiruan.
let panggil = [], jawab = {};
globalThis.fetch = async (url, o = {}) => {
  url = String(url); const b = o.body ? JSON.parse(o.body) : null; panggil.push({ url, b, o });
  const j = (d, s = 200) => ({ ok: s < 400, status: s, json: async () => d });
  if (url.includes('tokeninfo')) return j(jawab.google || {}, jawab.google ? 200 : 400);
  if (url.includes('/auth/v1/user')) return j(jawab.sesi || {}, jawab.sesi ? 200 : 401);
  const n = url.split('/rpc/')[1]; if (jawab[n] === 404) return j({}, 404);
  return j(jawab[n] || { ok: true });
};
let urut = 0;
const minta = async (isi, metode = 'POST') => {
  const r = { kode: 0, setHeader() {}, status(k) { this.kode = k; return this; }, json(d) { this.d = d; return this; }, end() { return this; } };
  await handler({ method: metode, headers: { 'x-forwarded-for': '10.0.0.' + (urut++ % 250) }, body: isi, socket: {} }, r); return r;
};
const daftar = { aksi: 'daftar', nama: ' <b>Rani</b>  Putri ', academy: 'S10', kerja: 'PLTS', setuju: true, dewasa: true, perangkat: 'alat-1234567890abcdef' };
let r = await minta(daftar); assert.equal(r.kode, 401);
r = await minta({ ...daftar, email: 'korban@x.id' }); assert.equal(r.kode, 401, 'email dari isi permintaan tidak dipercaya');
const G = { aud: '110973101594-8apm9jols5m0g936ctt2h2foviu70iip.apps.googleusercontent.com', email: 'Rani@gmail.com', email_verified: 'true', exp: String(Date.now() / 1000 + 600) };
for (const buruk of [{ aud: 'lain' }, { email_verified: 'false' }, { exp: '1' }]) { jawab.google = { ...G, ...buruk }; assert.equal((await minta({ ...daftar, google: 'x' })).kode, 401); }
jawab.google = G; panggil = []; r = await minta({ ...daftar, google: 'x', ajak: 'k7mpq2' });
assert.equal(r.kode, 200); assert.equal(bacaTiket(r.d.tiket), 'rani@gmail.com');
const kirim = panggil.find((p) => p.url.endsWith('beasiswa_daftar')).b;
assert.equal(kirim.p_nama, 'b Rani /b Putri'); assert.equal(kirim.p_ajak, 'K7MPQ2'); assert.doesNotMatch(kirim.p_ip, /10\.0/);
jawab.sesi = { email: 'li@x.id' }; assert.equal((await minta({ aksi: 'status', sesi: 's' })).kode, 401, 'email belum dikonfirmasi');
jawab.sesi.email_confirmed_at = '2026-01-01'; assert.equal((await minta({ aksi: 'status', sesi: 's' })).kode, 200);
const tiket = t;
for (const [ubah, galat] of [[{ nama: 'a' }, 'nama_kosong'], [{ academy: 'S99' }, 'bidang_salah'], [{ academy: '__proto__' }, 'bidang_salah'], [{ setuju: false }, 'belum_setuju']]) assert.equal((await minta({ ...daftar, tiket, ...ubah })).d.error, galat);
assert.equal((await minta({ aksi: 'klaim', tiket, ig: '', li: LI })).d.error, 'tautan_ig');
assert.equal((await minta({ aksi: 'klaim', tiket, ig: IG, li: '' })).d.error, 'tautan_li');
assert.equal((await minta({ aksi: 'klaim', tiket, ig: IG, li: LI })).kode, 200);

// Foto tidak punya jalan ke server, dan tidak ada panggilan AI berbayar.
assert.equal((await minta({ aksi: 'gambar', tiket, foto: 'x' })).d.error, 'aksi');
assert.doesNotMatch(baca('api/beasiswa.js'), /ai-gateway/); assert.doesNotMatch(baca('beasiswa/beasiswa.js'), /foto: d\.|kepala: d\./); assert.doesNotMatch(baca('beasiswa/kepala.js'), /\/api\//);

// Migrasi belum dijalankan: halaman tetap hidup.
jawab.beasiswa_info = 404; assert.deepEqual((await minta(null, 'GET')).d, { ok: true, siap: false });

// Sambungan ke bagian lain.
assert.match(baca('api/check-access.js'), /activation_method === 'beasiswa'/);
const admin = baca('admin.html'); assert.equal((admin.match(/activation_method: 'payment'[^}]*subscription_expires_at: null/g) || []).length, 2); assert.match(admin, /beasiswa_cabut/);
const beranda = baca('index.html'); assert.match(beranda, /class="esa-strip-beasiswa" href="\/beasiswa\/"/); assert.match(beranda, /k\.ke==='\/beasiswa\/'/);
assert.match(baca('sitemap.xml'), /\/beasiswa\/</);
assert.ok(readdirSync(new URL('../api/', import.meta.url)).filter((f) => f.endsWith('.js')).length <= 12, 'paket Vercel membatasi 12 fungsi');
const hal = baca('beasiswa/index.html'); assert.match(hal, /bukan sertifikat kompetensi BNSP/);
console.log('PASS beasiswa: 24 bidang, identitas, tiket, tautan post, foto tidak dikirim, sambungan situs');

if (process.env.ESA_URL) {
  const { chromium } = await import('playwright').catch(async () => (await import('node:module')).createRequire('/opt/')('playwright'));
  const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
  try {
    const c = await b.newContext({ viewport: { width: 390, height: 844 } }), p = await c.newPage(), galat = [];
    await c.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (x) => x.abort());
    p.on('pageerror', (e) => galat.push(e.message));
    let st = { ok: true, ada: true, dewasa: true, email: 'rani@contoh.id', tiket: 'a.b', nama: 'Rani <i>Putri', academy: 'S10', kode: 'K7MPQ2', keadaan: 'berjalan', teman: [], ajak: 'tercatat' }, terakhir;
    await c.route('**/api/beasiswa', (x) => {
      const q = x.request(); if (q.method() === 'GET') return x.fulfill({ json: { ok: true, siap: true, kuota: 100, sisa: 87 } });
      terakhir = q.postDataJSON(); if (terakhir.aksi === 'klaim') st = { ...st, post_ig: IG, post_li: LI, keadaan: 'aktif', teman: ['Budi'], hasil: 'aktif' };
      return x.fulfill({ json: st });
    });
    const url = process.env.ESA_URL.replace(/\/$/, '') + '/beasiswa/';
    await p.goto(url + '?ajak=ABC234'); await p.waitForSelector('#sisa b'); assert.equal(await p.textContent('#sisa b'), '87');
    await p.click('#mulai'); await p.click('[data-p=ebt]'); await p.click('[data-lanjut]'); await p.click('[data-p=lapangan]'); await p.click('[data-lanjut]'); await p.click('[data-p=rakit]'); await p.click('[data-lanjut]');
    assert.match(await p.textContent('h2'), /Solar Engineer/); await p.click('[data-lanjut]');
    await p.click('form .utama'); assert.match(await p.textContent('.pesan'), /nama/);
    await p.fill('#nama', 'Rani <i>Putri'); await p.selectOption('#umur', 'dewasa'); assert.equal(await p.inputValue('#ajak'), 'ABC234'); await p.check('#setuju');
    await p.evaluate(() => localStorage.setItem('esa_beasiswa_tiket', '"a.b"')); await p.click('form .utama');
    await p.waitForSelector('#post'); await p.waitForFunction(() => document.querySelector('#kanvas').getContext('2d').getImageData(20, 20, 1, 1).data[3]); assert.equal(terakhir.aksi, 'daftar'); assert.equal(terakhir.ajak, 'ABC234'); assert.equal(await p.locator('#rencana i').count(), 0);
    const warna = await p.evaluate(() => { const x = document.querySelector('#kanvas').getContext('2d').getImageData(900, 1222, 1, 1).data; return [...x].slice(0, 3); });
    assert.deepEqual(warna, [255, 208, 11], 'poster tergambar');
    for (const w of [360, 390, 768, 1366]) { await p.setViewportSize({ width: w, height: 800 }); const lewat = await p.evaluate(() => [...document.querySelectorAll('main *')].filter((e) => e.getBoundingClientRect().right > innerWidth + 1).length); assert.equal(lewat, 0, 'tidak melebar di ' + w); }
    await p.fill('#ig', IG); await p.fill('#li', LI); await p.click('#post .utama'); await p.waitForSelector('.menang'); assert.equal(terakhir.aksi, 'klaim');
    assert.deepEqual(galat, []);
    console.log('PASS beasiswa di peramban: kuis, form, poster, klaim, 360–1366 px');
  } finally { await b.close(); }
}
