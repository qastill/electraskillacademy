// Vercel Serverless Function — server-side access gate.
// Frontend POST { email } → server cek participant.is_active +
// !is_banned + subscription not expired → return access state.
// Cocok untuk gate AI Tutor / module access supaya tidak bisa di-bypass
// via DevTools (frontend-only check tidak cukup).
//
// REQUIRED ENV:
//   - SUPABASE_URL
//   - SUPABASE_SERVICE_ROLE_KEY  (atau anon kalau RLS sudah benar)

const SUPABASE_URL = process.env.SUPABASE_URL || '';
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
const ANON_KEY = process.env.SUPABASE_ANON_KEY || '';

const KEY_TO_USE = SERVICE_KEY || ANON_KEY;

import { applyCors, rateLimited } from '../lib/guard.js';

// Pola ILIKE yang cocok PERSIS dengan satu email tanpa membedakan huruf
// besar/kecil. Karakter pola (% _ \) di-escape. PostgREST mengubah '*' jadi
// '%' dan itu tidak bisa di-escape → kembalikan null, pemanggil pakai eq.
export function polaEmail(email) {
  if (email.indexOf('*') !== -1) return null;
  return email.replace(/[\\%_]/g, function (c) { return '\\' + c; });
}

// Satu orang bisa punya lebih dari satu baris kalau emailnya pernah tercatat
// dengan kapitalisasi berbeda ("Budi@x.com" vs "budi@x.com"). Pilih baris
// yang menentukan akses: suspend menang, lalu baris aktif, lalu yang pertama.
export function pilihPeserta(rows, email) {
  const cocok = (rows || []).filter(function (r) {
    return r && String(r.email || '').trim().toLowerCase() === email;
  });
  if (!cocok.length) return null;
  const banned = cocok.find(function (r) { return r.is_banned; });
  if (banned) return banned;
  const kini = Date.now();
  const hidup = function (r) {
    return !r.subscription_expires_at || new Date(r.subscription_expires_at).getTime() >= kini;
  };
  return cocok.find(function (r) { return r.is_active && hidup(r) && r.activation_method === 'payment'; })
      || cocok.find(function (r) { return r.is_active && hidup(r); })
      || cocok.find(function (r) { return r.is_active; })
      || cocok[0];
}

function filterEmail(kolom, email) {
  const pola = polaEmail(email);
  return pola === null
    ? kolom + '=eq.' + encodeURIComponent(email)
    : kolom + '=ilike.' + encodeURIComponent(pola);
}

export default async function handler(req, res) {
  applyCors(req, res, 'POST, OPTIONS');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'method_not_allowed' });
  if (rateLimited(req, { key: 'check-access', max: 60, windowMs: 60000 })) return res.status(429).json({ ok: false, error: 'rate_limited', message: 'Terlalu sering. Coba lagi sebentar.' });

  if (!SUPABASE_URL || !KEY_TO_USE) {
    return res.status(503).json({
      ok: false,
      error: 'server_not_configured',
      message: 'Endpoint butuh SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY (atau SUPABASE_ANON_KEY).'
    });
  }

  let body;
  try {
    body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
  } catch (e) {
    return res.status(400).json({ ok: false, error: 'invalid_json' });
  }

  const email = String(body.email || '').trim().toLowerCase();
  if (!email || !email.includes('@')) {
    return res.status(400).json({ ok: false, error: 'invalid_email' });
  }

  try {
    // Cocokkan email TANPA membedakan huruf besar/kecil: akun yang sama harus
    // ketemu dari perangkat mana pun, apa pun kapitalisasi yang dulu tercatat.
    const url = `${SUPABASE_URL}/rest/v1/participants?${filterEmail('email', email)}&select=email,name,phone,is_active,is_banned,banned_reason,subscription_expires_at,activation_method,promo_code,tos_accepted_at&limit=20`;
    const r = await fetch(url, {
      headers: {
        'apikey': KEY_TO_USE,
        'Authorization': `Bearer ${KEY_TO_USE}`,
        'Accept': 'application/json'
      }
    });

    if (!r.ok) {
      const text = await r.text();
      return res.status(502).json({ ok: false, error: 'supabase_error', detail: text.slice(0, 200) });
    }

    const rows = await r.json();
    const p = pilihPeserta(rows, email);
    if (!p) {
      return res.status(200).json({
        ok: true,
        exists: false,
        active: false,
        reason: 'not_registered',
        message: 'Email belum terdaftar. Silakan login dulu.'
      });
    }

    if (p.is_banned) {
      return res.status(200).json({
        ok: true,
        exists: true,
        active: false,
        reason: 'banned',
        message: 'Akun di-suspend: ' + (p.banned_reason || 'Hubungi admin'),
        banned_reason: p.banned_reason
      });
    }

    const expired = p.subscription_expires_at &&
      new Date(p.subscription_expires_at) < new Date();
    if (expired) {
      return res.status(200).json({
        ok: true,
        exists: true,
        active: false,
        reason: 'expired',
        expires_at: p.subscription_expires_at,
        message: 'Subscription expired pada ' + new Date(p.subscription_expires_at).toLocaleDateString('id-ID')
      });
    }

    if (!p.is_active) {
      return res.status(200).json({
        ok: true,
        exists: true,
        active: false,
        reason: 'not_activated',
        message: 'Akun belum aktif. Lakukan pembayaran atau redeem kode.'
      });
    }

    // Akun aktif yang activation_method-nya bukan 'payment' (mis. diaktifkan
    // manual lewat Dashboard) tetap dihitung berbayar kalau ada catatan
    // pembayaran lunas. Tanpa ini akun seperti itu aktif di server tetapi
    // terkunci di setiap perangkat baru. Gagal baca = dianggap tidak ada.
    // Penerima beasiswa (migration-016) mendapat akses penuh tanpa batas waktu.
    let paid = p.activation_method === 'payment' || p.activation_method === 'beasiswa';
    if (!paid) {
      try {
        const pr = await fetch(`${SUPABASE_URL}/rest/v1/payments?${filterEmail('participant_email', email)}&status=eq.paid&select=participant_email,verified&limit=20`, {
          headers: { 'apikey': KEY_TO_USE, 'Authorization': `Bearer ${KEY_TO_USE}`, 'Accept': 'application/json' }
        });
        if (pr.ok) {
          const bayar = await pr.json();
          paid = (bayar || []).some(function (b) {
            return b && b.verified !== false && String(b.participant_email || '').trim().toLowerCase() === email;
          });
        }
      } catch (e) { /* biarkan paid=false */ }
    }

    const profileComplete = !!(p.phone && p.phone !== '-' && p.phone.trim().length >= 8);
    const tosAccepted = !!p.tos_accepted_at;

    return res.status(200).json({
      ok: true,
      exists: true,
      active: true,
      profile_complete: profileComplete,
      tos_accepted: tosAccepted,
      activation_method: p.activation_method,
      paid: paid,
      promo_code: p.promo_code,
      expires_at: p.subscription_expires_at,
      name: p.name
    });
  } catch (e) {
    return res.status(500).json({ ok: false, error: 'internal', message: String(e).slice(0, 200) });
  }
}
