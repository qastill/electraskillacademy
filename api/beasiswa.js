// Poster engineer + 100 beasiswa (halaman /beasiswa/). Satu berkas untuk semua aksi
// supaya jumlah fungsi server tetap sedikit.
//   GET                      → sisa kuota
//   POST {aksi:'daftar', …}  → simpan kartu, catat kode teman
//   POST {aksi:'klaim', ig, li} → simpan tautan post Instagram dan LinkedIn
//   POST {aksi:'status'}     → keadaan peserta yang masuk
//
// IDENTITAS: email TIDAK pernah dipercaya dari isi permintaan. Yang diterima
// hanya bukti login Google (diperiksa ke Google), sesi Supabase (diperiksa ke
// Supabase), atau tiket bertanda tangan yang dibuat server ini sebelumnya.
//
// FOTO tidak pernah dikirim ke sini: poster disusun di perangkat peserta.
//
// ENV: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY (wajib)
import crypto from 'node:crypto';
import { applyCors, rateLimited, clientIp } from '../lib/guard.js';
import { KARIER } from '../lib/karier-beasiswa.js';

const GOOGLE_ID = '110973101594-8apm9jols5m0g936ctt2h2foviu70iip.apps.googleusercontent.com';
const UMUR_TIKET = 30 * 24 * 3600 * 1000;
const env = (k) => process.env[k] || '';
const siap = () => !!(env('SUPABASE_URL') && env('SUPABASE_SERVICE_ROLE_KEY'));

const tanda = (isi) => crypto.createHmac('sha256', 'beasiswa:' + env('SUPABASE_SERVICE_ROLE_KEY')).update(isi).digest('base64url');
export function buatTiket(email, kini = Date.now()) {
  const isi = Buffer.from(JSON.stringify({ e: email, h: kini + UMUR_TIKET })).toString('base64url');
  return isi + '.' + tanda(isi);
}
export function bacaTiket(t, kini = Date.now()) {
  const [isi, ttd] = String(t || '').split('.');
  if (!isi || !ttd) return null;
  const a = Buffer.from(tanda(isi)), b = Buffer.from(ttd);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try { const d = JSON.parse(Buffer.from(isi, 'base64url').toString()); return d.h > kini ? d.e : null; } catch (e) { return null; }
}

// Satu kotak surat = satu kunci, walau ditulis dengan titik atau +label.
export function kunciEmail(email) {
  let [u, d] = email.split('@');
  u = u.split('+')[0];
  if (d === 'googlemail.com') d = 'gmail.com';
  if (d === 'gmail.com') u = u.replace(/\./g, '');
  return u + '@' + d;
}

async function siapa(b) {
  if (b.tiket) return bacaTiket(b.tiket);
  if (b.google) {
    const r = await fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(String(b.google)));
    if (!r.ok) return null;
    const d = await r.json();
    if (d.aud !== GOOGLE_ID || String(d.email_verified) !== 'true' || Number(d.exp) * 1000 < Date.now()) return null;
    return String(d.email || '').toLowerCase() || null;
  }
  if (b.sesi) {
    const r = await fetch(env('SUPABASE_URL') + '/auth/v1/user', { headers: { apikey: env('SUPABASE_SERVICE_ROLE_KEY'), Authorization: 'Bearer ' + b.sesi } });
    if (!r.ok) return null;
    const d = await r.json();
    return d && d.email && d.email_confirmed_at ? String(d.email).toLowerCase() : null;
  }
  return null;
}

async function rpc(nama, isi) {
  const r = await fetch(`${env('SUPABASE_URL')}/rest/v1/rpc/${nama}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', apikey: env('SUPABASE_SERVICE_ROLE_KEY'), Authorization: 'Bearer ' + env('SUPABASE_SERVICE_ROLE_KEY') },
    body: JSON.stringify(isi || {})
  });
  if (!r.ok) { const e = new Error('rpc ' + nama + ' ' + r.status); e.status = r.status; throw e; }
  return r.status === 204 ? null : r.json();
}

// Huruf kontrol dan tanda kurung sudut dibuang; panjang dibatasi sesuai kartu.
const rapi = (s, n) => String(s || '').replace(/[\u0000-\u001f\u007f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);

// Tautan post → bentuk baku, supaya post yang sama tidak bisa dipakai dua orang.
export function tautanPost(jenis, teks) {
  let u, jalan;
  try { u = new URL(String(teks || '').trim().replace(/^(?!https?:)/i, 'https://')); jalan = decodeURIComponent(u.pathname); } catch (e) { return null; }
  const host = u.hostname.toLowerCase().replace(/^(www|m|id)\./, '');
  if (jenis === 'ig') {
    const c = host === 'instagram.com' && u.pathname.match(/^\/(?:(share)\/|[\w.]+\/)?(?:p|reel|reels)\/([\w-]{5,40})\/?$/);
    return c ? `https://www.instagram.com/${c[1] ? 'share/' : ''}p/${c[2]}/` : null;
  }
  if (host === 'lnkd.in') { const c = u.pathname.match(/^\/(p\/)?([\w-]{4,40})\/?$/); return c ? 'https://lnkd.in/' + (c[1] || '') + c[2] : null; }
  if (host !== 'linkedin.com') return null;
  const c = jalan.match(/^\/(?:posts|feed\/update)\/.*?(activity|share|ugcPost)[:-](\d{15,25})/);
  return c ? `https://www.linkedin.com/feed/update/urn:li:${c[1]}:${c[2]}/` : null;
}

export default async function handler(req, res) {
  applyCors(req, res, 'GET, POST, OPTIONS');
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'OPTIONS') return res.status(204).end();
  const tolak = (kode, error) => res.status(kode).json({ ok: false, error });
  if (rateLimited(req, { key: 'beasiswa', max: 40, windowMs: 60000 })) return tolak(429, 'terlalu_sering');

  if (req.method === 'GET') {
    // Migrasi belum dijalankan → halaman tetap bisa membuat kartu, pendaftaran belum buka.
    if (!siap()) return res.status(200).json({ ok: true, siap: false });
    try { return res.status(200).json({ ok: true, siap: true, ...(await rpc('beasiswa_info')) }); }
    catch (e) { return res.status(200).json({ ok: true, siap: false }); }
  }
  if (req.method !== 'POST') return tolak(405, 'metode');
  if (!siap()) return tolak(503, 'belum_siap');

  let b = req.body;
  try { if (typeof b === 'string') b = JSON.parse(b); } catch (e) { return tolak(400, 'isi_rusak'); }
  b = b || {};
  try {
    const email = await siapa(b);
    if (!email) return tolak(401, 'masuk_dulu');
    const beri = (d) => res.status(200).json({ ok: true, email, tiket: buatTiket(email), ...d });

    if (b.aksi === 'status') return beri(await rpc('beasiswa_status', { p_email: email }));

    if (b.aksi === 'daftar') {
      const nama = rapi(b.nama, 40), academy = String(b.academy || '');
      if (nama.length < 2) return tolak(400, 'nama_kosong');
      if (!Object.hasOwn(KARIER, academy)) return tolak(400, 'bidang_salah');
      if (b.setuju !== true) return tolak(400, 'belum_setuju');
      const ajak = String(b.ajak || '').trim().toUpperCase();
      const d = await rpc('beasiswa_daftar', {
        p_email: email, p_kunci: kunciEmail(email), p_nama: nama, p_academy: academy, p_kerja: rapi(b.kerja, 40) || null,
        p_dewasa: b.dewasa === true, p_ajak: /^[A-Z0-9]{6}$/.test(ajak) ? ajak : (ajak ? '-' : ''),
        p_perangkat: /^[\w-]{16,64}$/.test(b.perangkat || '') ? b.perangkat : null, p_ip: tanda('ip:' + clientIp(req)).slice(0, 24)
      });
      if (!d.ok) return tolak(409, d.error);
      return beri(d);
    }

    if (b.aksi === 'klaim') {
      const ig = tautanPost('ig', b.ig), li = tautanPost('li', b.li);
      if (!ig) return tolak(400, 'tautan_ig');
      if (!li) return tolak(400, 'tautan_li');
      const d = await rpc('beasiswa_klaim', { p_email: email, p_ig: ig, p_li: li });
      return d.ok ? beri(d) : tolak(409, d.error);
    }

    return tolak(400, 'aksi');
  } catch (e) {
    console.error('[beasiswa]', String(e.message).slice(0, 120));
    return tolak(e.status === 404 ? 503 : 502, e.status === 404 ? 'belum_siap' : 'server');
  }
}
