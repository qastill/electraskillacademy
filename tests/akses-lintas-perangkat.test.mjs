// Penjaga "akun yang sama bisa dibuka di perangkat mana pun". Dijalankan:
//   node tests/akses-lintas-perangkat.test.mjs                      # tanpa browser
//   ESA_URL=http://localhost:8080 node tests/akses-lintas-perangkat.test.mjs   # + alur di Chromium
//
// Keluhan peserta yang memicu tes ini: akun yang sudah dibayar dibuka dari
// laptop dan tablet, lalu salah satunya diminta bayar lagi. Penyebab yang
// terbukti:
//   a. formulir "lengkapi profil" (muncul setelah login Google di perangkat
//      baru) menulis ulang profil dan MEMBUANG tanda sudah-bayar yang baru
//      saja diambil dari server;
//   b. login lewat formulir (nama + email + HP) tidak pernah menanyakan status
//      akses ke server, jadi akun aktif tetap terkunci sampai halaman dimuat
//      ulang;
//   c. email tersimpan apa adanya ("Budi@Gmail.com") sementara server mencari
//      dengan huruf kecil — akun yang sama tidak ketemu;
//   d. akun aktif yang cara aktivasinya bukan 'payment' dianggap belum bayar;
//   e. browser ikut mengirim status akses "belum aktif" saat login. Pada
//      kebijakan basis data tertentu itu menimpa akun yang sudah dibayar.
// Yang dijaga:
//   1. browser tidak pernah mengirim kolom status akses ke tabel peserta;
//   2. /api/check-access menemukan akun tanpa membedakan huruf besar/kecil,
//      memilih baris yang benar bila ada duplikat, dan melaporkan `paid`;
//   3. akun yang belum diaktifkan admin TETAP belum aktif walau ada catatan
//      pembayaran (catatan itu bisa dibuat dari browser);
//   4. migrasi 015 menjaga kolom status di sisi basis data;
//   5. (dengan ESA_URL) kedua jalur login di perangkat baru berakhir dengan
//      akses terbuka, dan ajakan bayar menutup sendiri untuk akun aktif.
// Tidak ada panggilan jaringan sungguhan: fetch diganti tiruan.

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const baca = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const html = baca('index.html');

// ---------- 1. Browser tidak mengirim status akses ----------
const awal = html.indexOf('window.esaSyncParticipant = async function');
const akhir = html.indexOf('window.esaSyncModuleAttempt = async function');
assert(awal > 0 && akhir > awal, 'esaSyncParticipant ketemu di index.html');
const kodeSinkron = html.slice(awal, akhir).replace(/\/\/[^\n]*/g, '');
for (const kolom of ['is_active', 'activated_at', 'activation_method', 'subscription_expires_at', 'is_banned', 'is_paid']) {
  assert(!new RegExp('\\b' + kolom + '\\b').test(kodeSinkron), `esaSyncParticipant tidak boleh menyebut kolom ${kolom}`);
}
assert.match(kodeSinkron, /ignoreDuplicates:\s*true/, 'baris yang sudah ada tidak ditimpa (ON CONFLICT DO NOTHING)');
assert(!/upsert\([^)]*\{\s*onConflict:\s*'email'\s*\}\s*\)/.test(kodeSinkron), 'tidak ada upsert yang menimpa baris lama');
assert.match(kodeSinkron, /toLowerCase\(\)/, 'email dikirim huruf kecil');

// Formulir profil: email huruf kecil, status akses ikut, lalu tanya server.
const awalSimpan = html.indexOf('function saveProfile()');
const kodeSimpan = html.slice(awalSimpan, html.indexOf('window.esaSaveProfile = saveProfile'));
assert.match(kodeSimpan, /email = emailRaw\.toLowerCase\(\)/, 'email formulir disimpan huruf kecil');
assert.match(kodeSimpan, /\['isPaid', 'subscriptionExpiresAt', 'isBanned', 'paymentMethod'\]/, 'status akses ikut saat profil ditulis ulang');
assert.match(kodeSimpan, /syncMemberStatusFromServer\(state\.profile\.email\)/, 'formulir menanyakan status akses ke server');
assert.match(html, /data\.activation_method === 'payment' \|\| data\.paid === true/, 'klien menerima tanda `paid` dari server');

// ---------- 2 & 3. /api/check-access ----------
process.env.SUPABASE_URL = 'https://akses.uji.invalid';
process.env.SUPABASE_SERVICE_ROLE_KEY = 'kunci-palsu-uji';

let peserta = [];
let bayar = [];
const panggilan = [];
// Tiruan PostgREST secukupnya: eq dan ilike (dengan escape \% \_ \\).
function cocokIlike(nilai, pola) {
  let re = '';
  for (let i = 0; i < pola.length; i++) {
    const c = pola[i];
    if (c === '\\' && i + 1 < pola.length) { re += pola[++i].replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
    else if (c === '%') re += '.*';
    else if (c === '_') re += '.';
    else re += c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }
  return new RegExp('^' + re + '$', 'i').test(nilai);
}
function saring(rows, kolom, params) {
  const f = params.get(kolom);
  if (!f) return rows;
  if (f.startsWith('eq.')) return rows.filter((r) => r[kolom] === f.slice(3));
  if (f.startsWith('ilike.')) return rows.filter((r) => cocokIlike(String(r[kolom]), f.slice(6).replace(/\*/g, '%')));
  throw new Error('filter tak dikenal: ' + f);
}
globalThis.fetch = async (url, init = {}) => {
  const u = new URL(String(url));
  panggilan.push({ jalur: u.pathname, cari: u.search, metode: (init.method || 'GET').toUpperCase() });
  assert.equal((init.method || 'GET').toUpperCase(), 'GET', 'check-access hanya membaca — tidak pernah menulis');
  if (u.pathname.endsWith('/participants')) {
    return new Response(JSON.stringify(saring(peserta, 'email', u.searchParams)), { status: 200 });
  }
  if (u.pathname.endsWith('/payments')) {
    let rows = saring(bayar, 'participant_email', u.searchParams);
    const st = u.searchParams.get('status');
    if (st) rows = rows.filter((r) => 'eq.' + r.status === st);
    return new Response(JSON.stringify(rows), { status: 200 });
  }
  return new Response('[]', { status: 200 });
};

const { default: handler, polaEmail, pilihPeserta } = await import('../api/check-access.js');

let ipKe = 0;
async function cek(email) {
  let status = 0;
  let json = null;
  const res = {
    setHeader() {},
    status(s) { status = s; return this; },
    json(j) { json = j; return this; },
    end() { return this; }
  };
  await handler({ method: 'POST', headers: { 'x-forwarded-for': '10.9.0.' + (++ipKe) }, body: { email } }, res);
  return { status, ...json };
}
const baris = (email, lain = {}) => ({ email, name: 'Peserta Uji', phone: '081234567890', is_active: false, is_banned: false, banned_reason: null, subscription_expires_at: null, activation_method: null, promo_code: null, tos_accepted_at: null, ...lain });

assert.equal(polaEmail('budi@contoh.test'), 'budi@contoh.test');
assert.equal(polaEmail('a_b%c@contoh.test'), 'a\\_b\\%c@contoh.test', 'karakter pola di-escape');
assert.equal(polaEmail('a*b@contoh.test'), null, "'*' tidak bisa di-escape → pakai eq");

// 2a. Email tersimpan dengan huruf besar tetap ketemu dari perangkat mana pun.
peserta = [baris('Budi@Contoh.test', { is_active: true, activation_method: 'payment' })];
bayar = [];
let r = await cek('  BUDI@contoh.TEST ');
assert.equal(r.active, true, 'akun ketemu walau kapitalisasi berbeda');
assert.equal(r.paid, true);

// 2b. '_' di email tidak boleh mencocokkan akun orang lain.
peserta = [baris('axb@contoh.test', { is_active: true, activation_method: 'payment' })];
r = await cek('a_b@contoh.test');
assert.equal(r.exists, false, "'a_b' tidak cocok dengan 'axb'");
assert.equal(r.active, false);

// 2c. Dua baris beda kapitalisasi: baris aktif yang menentukan.
peserta = [baris('budi@contoh.test'), baris('Budi@Contoh.test', { is_active: true, activation_method: 'payment' })];
r = await cek('budi@contoh.test');
assert.equal(r.active, true, 'baris aktif dipilih walau bukan yang pertama');
// ...kecuali salah satunya di-suspend.
peserta = [baris('budi@contoh.test', { is_active: true, activation_method: 'payment' }), baris('BUDI@contoh.test', { is_banned: true, banned_reason: 'uji' })];
r = await cek('budi@contoh.test');
assert.equal(r.active, false);
assert.equal(r.reason, 'banned', 'suspend selalu menang');
assert.equal(pilihPeserta([baris('lain@contoh.test', { is_active: true })], 'budi@contoh.test'), null);

// 2d. Aktif tetapi activation_method bukan 'payment' + ada pembayaran lunas → paid.
peserta = [baris('sari@contoh.test', { is_active: true, activation_method: null })];
bayar = [{ participant_email: 'Sari@contoh.test', status: 'paid', verified: true }];
r = await cek('sari@contoh.test');
assert.equal(r.active, true);
assert.equal(r.paid, true, 'pembayaran lunas dihitung walau cara aktivasinya kosong');
// Tanpa pembayaran lunas → aktif tetapi bukan paid (aturan lama tidak melebar).
bayar = [{ participant_email: 'sari@contoh.test', status: 'pending', verified: false }];
r = await cek('sari@contoh.test');
assert.equal(r.active, true);
assert.equal(r.paid, false);
// Pembayaran milik email lain tidak dihitung.
bayar = [{ participant_email: 'orang-lain@contoh.test', status: 'paid', verified: true }];
r = await cek('sari@contoh.test');
assert.equal(r.paid, false);

// 3. Belum diaktifkan admin → tetap belum aktif walau ada catatan 'paid'.
peserta = [baris('tono@contoh.test')];
bayar = [{ participant_email: 'tono@contoh.test', status: 'paid', verified: true }];
r = await cek('tono@contoh.test');
assert.equal(r.active, false, 'catatan pembayaran saja tidak membuka akses');
assert.equal(r.reason, 'not_activated');
// Kedaluwarsa dan belum terdaftar tetap seperti semula.
peserta = [baris('lama@contoh.test', { is_active: true, activation_method: 'payment', subscription_expires_at: '2020-01-01T00:00:00Z' })];
r = await cek('lama@contoh.test');
assert.equal(r.reason, 'expired');
peserta = [];
r = await cek('baru@contoh.test');
assert.equal(r.reason, 'not_registered');
r = await cek('bukan-email');
assert.equal(r.status, 400);
assert(panggilan.length > 0 && panggilan.every((p) => p.metode === 'GET'));

// ---------- 4. Migrasi 015 ----------
const sql = baca('migration-015-jaga-status-akses.sql');
assert.match(sql, /before insert or update on public\.participants/);
assert.match(sql, /before insert on public\.payments/);
assert.match(sql, /current_user not in \('anon', 'authenticated'\)/, 'hanya permintaan browser yang dibatasi');
assert.match(sql, /public\.is_admin\(\)/, 'admin tetap bisa mengaktifkan');
for (const kolom of ['is_active', 'activated_at', 'activation_method', 'subscription_expires_at', 'is_banned', 'email']) {
  assert(new RegExp('new\\.' + kolom + '\\s+:= old\\.' + kolom).test(sql), `UPDATE dari browser mempertahankan ${kolom}`);
}
assert(!/security definer/i.test(sql.replace(/--[^\n]*/g, '')), 'trigger harus SECURITY INVOKER supaya current_user = peran pemanggil');
const diag = baca('diagnosa-akses.sql').replace(/--[^\n]*/g, '');
assert(!/\b(update|insert|delete|alter|drop|create|truncate|grant)\b/i.test(diag), 'diagnosa-akses.sql hanya membaca');

console.log('LULUS tanpa browser: sinkron peserta, check-access, migrasi 015');

// ---------- 5. Alur di Chromium ----------
const ASAL = process.env.ESA_URL || process.env.BASE;
if (!ASAL) {
  console.log('LEWATI browser: setel ESA_URL=http://localhost:8080 untuk menguji alurnya');
} else {
  const { chromium } = await import('/opt/node22/lib/node_modules/playwright/index.mjs');
  const browser = await chromium.launch();
  try {
    for (const jawaban of [
      { nama: 'aktivasi payment', badan: { ok: true, exists: true, active: true, activation_method: 'payment', paid: true, name: 'Peserta Uji' } },
      { nama: 'aktivasi manual + pembayaran lunas', badan: { ok: true, exists: true, active: true, activation_method: null, paid: true, name: 'Peserta Uji' } }
    ]) {
      const ctx = await browser.newContext();
      const page = await ctx.newPage();
      const galat = [];
      page.on('pageerror', (e) => galat.push(e.message));
      page.on('dialog', (d) => d.accept());
      const dicek = [];
      const tulisPeserta = [];
      await ctx.route('**/api/check-access', (rt) => {
        dicek.push(JSON.parse(rt.request().postData() || '{}').email);
        rt.fulfill({ contentType: 'application/json', body: JSON.stringify(jawaban.badan) });
      });
      await ctx.route((u) => /supabase\.co/.test(u.host), (rt) => {
        const q = rt.request();
        if (/\/rest\/v1\/participants/.test(q.url()) && q.method() !== 'GET') tulisPeserta.push(q.postData() || '');
        rt.fulfill({ status: 201, contentType: 'application/json', body: '[]' });
      });
      await ctx.route((u) => !/^(127\.0\.0\.1|localhost)$/.test(u.hostname) && !/supabase\.co/.test(u.host), (rt) => rt.abort());
      await page.goto(ASAL.replace(/\/$/, '') + '/index.html', { waitUntil: 'domcontentloaded' });
      await page.waitForFunction(() => typeof window.esaSyncMemberStatus === 'function' && typeof window.esaSaveProfile === 'function' && typeof window.esaShowQrisPayment === 'function');

      // A. Login Google di perangkat baru (belum ada nomor HP) → lengkapi profil.
      const A = await page.evaluate(async () => {
        const email = 'peserta@contoh.test';
        localStorage.setItem('esa_data_v1', JSON.stringify({ profile: { name: 'Peserta Uji', email, phone: '-', authMethod: 'google' }, modules: {}, levels: {}, schemaVersion: 2 }));
        localStorage.setItem('esa_logged_in_user', JSON.stringify({ name: 'Peserta Uji', email, provider: 'google', loggedAt: Date.now() }));
        const hasil = await window.esaSyncMemberStatus(email);
        const setelahSinkron = window.esaIsMemberActive();
        window.esaShowProfileCompletion();
        document.getElementById('esa-profile-phone').value = '081234567890';
        const tos = document.getElementById('esa-tos-checkbox');
        if (tos) tos.checked = true;
        window.esaSaveProfile();
        return { hasil, setelahSinkron, setelahProfil: window.esaIsMemberActive() };
      });
      assert.equal(A.hasil, true, `[${jawaban.nama}] sinkron mengembalikan true untuk akun berbayar`);
      assert.equal(A.setelahSinkron, true, `[${jawaban.nama}] akses terbuka setelah sinkron`);
      assert.equal(A.setelahProfil, true, `[${jawaban.nama}] akses TETAP terbuka setelah melengkapi profil`);

      // Ajakan bayar untuk akun yang sudah aktif menutup sendiri.
      const tertutup = await page.evaluate(async () => {
        const d = JSON.parse(localStorage.getItem('esa_data_v1'));
        d.profile.isPaid = false; // perangkat ini belum tahu akunnya sudah bayar
        localStorage.setItem('esa_data_v1', JSON.stringify(d));
        window.esaShowQrisPayment();
        const sempatTampil = !!document.getElementById('esa-qris-modal');
        for (let i = 0; i < 40 && document.getElementById('esa-qris-modal'); i++) await new Promise((r) => setTimeout(r, 50));
        return { sempatTampil, masihTampil: !!document.getElementById('esa-qris-modal'), aktif: window.esaIsMemberActive() };
      });
      assert.equal(tertutup.sempatTampil, true);
      assert.equal(tertutup.masihTampil, false, `[${jawaban.nama}] ajakan bayar menutup sendiri untuk akun aktif`);
      assert.equal(tertutup.aktif, true);

      // B. Login lewat formulir di perangkat baru, email diketik dengan huruf besar.
      await page.evaluate(() => localStorage.clear());
      await page.reload({ waitUntil: 'domcontentloaded' });
      await page.waitForFunction(() => typeof window.esaSaveProfile === 'function' && typeof window.esaShowOnboardingModal === 'function');
      dicek.length = 0;
      tulisPeserta.length = 0;
      const B = await page.evaluate(async () => {
        window.esaShowOnboardingModal();
        document.getElementById('esa-profile-name').value = 'Peserta Uji';
        const e = document.getElementById('esa-profile-email');
        e.readOnly = false;
        e.value = 'Peserta@Contoh.test';
        document.getElementById('esa-profile-phone').value = '081234567890';
        const tos = document.getElementById('esa-tos-checkbox');
        if (tos) tos.checked = true;
        window.esaSaveProfile();
        for (let i = 0; i < 40 && !window.esaIsMemberActive(); i++) await new Promise((r) => setTimeout(r, 50));
        const d = JSON.parse(localStorage.getItem('esa_data_v1') || '{}');
        return { aktif: window.esaIsMemberActive(), email: d.profile && d.profile.email };
      });
      assert.equal(B.aktif, true, `[${jawaban.nama}] login formulir di perangkat baru membuka akses tanpa muat ulang`);
      assert.equal(B.email, 'peserta@contoh.test', 'email disimpan huruf kecil');
      assert(dicek.includes('peserta@contoh.test'), 'server ditanya dengan email huruf kecil');
      await page.waitForTimeout(600);
      for (const badan of tulisPeserta) {
        assert(!/is_active|activation_method|activated_at|subscription_expires_at/.test(badan), 'tulisan ke tabel peserta tidak membawa status akses: ' + badan.slice(0, 200));
      }
      assert.deepEqual(galat, [], 'tanpa galat JavaScript: ' + galat.join(' | '));
      await ctx.close();
    }

    // C. Akun yang memang belum bayar tetap terkunci, dan tanda bayar lokal dicabut.
    const ctx = await browser.newContext();
    const page = await ctx.newPage();
    page.on('dialog', (d) => d.accept());
    await ctx.route('**/api/check-access', (rt) => rt.fulfill({ contentType: 'application/json', body: JSON.stringify({ ok: true, exists: true, active: false, reason: 'not_activated' }) }));
    await ctx.route((u) => !/^(127\.0\.0\.1|localhost)$/.test(u.hostname), (rt) => rt.abort());
    await page.goto(ASAL.replace(/\/$/, '') + '/index.html', { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof window.esaSyncMemberStatus === 'function');
    const C = await page.evaluate(async () => {
      const email = 'belum@contoh.test';
      localStorage.setItem('esa_data_v1', JSON.stringify({ profile: { name: 'Belum Bayar', email, phone: '081234567890', isPaid: true, activationMethod: 'payment' }, modules: {}, levels: {}, schemaVersion: 2 }));
      const sebelum = window.esaIsMemberActive();
      const hasil = await window.esaSyncMemberStatus(email);
      return { sebelum, hasil, aktif: window.esaIsMemberActive() };
    });
    assert.equal(C.sebelum, true, 'tanda bayar lokal semula ada');
    assert.equal(C.hasil, false);
    assert.equal(C.aktif, false, 'akun yang belum diaktifkan tetap terkunci');
    await ctx.close();

    // D. Jawaban "aktif" untuk akun LAIN tidak menempel ke profil sekarang.
    const ctx2 = await browser.newContext();
    const page2 = await ctx2.newPage();
    await ctx2.route('**/api/check-access', (rt) => rt.fulfill({ contentType: 'application/json', body: JSON.stringify({ ok: true, exists: true, active: true, activation_method: 'payment', paid: true }) }));
    await ctx2.route((u) => !/^(127\.0\.0\.1|localhost)$/.test(u.hostname), (rt) => rt.abort());
    await page2.goto(ASAL.replace(/\/$/, '') + '/index.html', { waitUntil: 'domcontentloaded' });
    await page2.waitForFunction(() => typeof window.esaSyncMemberStatus === 'function');
    const D = await page2.evaluate(async () => {
      localStorage.setItem('esa_data_v1', JSON.stringify({ profile: { name: 'Orang Lain', email: 'lain@contoh.test', phone: '081234567890' }, modules: {}, levels: {}, schemaVersion: 2 }));
      const hasil = await window.esaSyncMemberStatus('peserta@contoh.test');
      return { hasil, aktif: window.esaIsMemberActive() };
    });
    assert.equal(D.hasil, null);
    assert.equal(D.aktif, false, 'status akun lain tidak menempel');
    await ctx2.close();
    console.log('LULUS di Chromium: lengkapi profil, login formulir, ajakan bayar, akun belum bayar');
  } finally {
    await browser.close();
  }
}
