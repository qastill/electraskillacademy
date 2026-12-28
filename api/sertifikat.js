// Halaman publik satu sertifikat: /sertifikat/<ID> (lihat rewrites di vercel.json).
//
// Dirakit di server karena perayap LinkedIn, WhatsApp, dan X tidak menjalankan
// JavaScript: judul kartunya harus sudah memuat nama peserta dan pelatihannya.
// Datanya sama dengan /api/verify-cert, yaitu tampilan publik
// v_cert_verification: tidak ada data pribadi lain yang ikut keluar.
import { rateLimited } from '../lib/guard.js';
import { AKADEMI, PROGRAM } from '../lib/nama-program.js';

const SUPABASE_URL = process.env.SUPABASE_URL || '';
const KEY = process.env.SUPABASE_ANON_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || '';
const SITUS = 'https://electraacademy.com';
const PENAFIAN = 'Sertifikat penyelesaian pelatihan Electra, bukan sertifikat kompetensi BNSP atau sertifikat auditor terdaftar.';

const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function namaProgram(level, track) {
  const l = String(level || ''), akademi = AKADEMI[track] || '';
  const kode = l === 'LULUS' ? '' : l.replace(/^LULUS-/, '');
  const program = (PROGRAM[track] || {})[kode] || '';
  if (program && akademi) return { program, akademi };
  return { program: akademi || kode || 'Pelatihan', akademi: '' };
}

function halaman({ judul, deskripsi, id, isi, sah }) {
  // Gambar bertulisan "Terverifikasi" hanya untuk sertifikat yang memang sah.
  const gambar = `${SITUS}/${sah ? 'og-sertifikat' : 'og-image'}.png`;
  const url = `${SITUS}/sertifikat/${encodeURIComponent(id)}`;
  return `<!DOCTYPE html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(judul)}</title>
<meta name="description" content="${esc(deskripsi)}">
<meta name="robots" content="noindex">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Electra Skill Academy">
<meta property="og:title" content="${esc(judul)}">
<meta property="og:description" content="${esc(deskripsi)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${gambar}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="id_ID">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(judul)}">
<meta name="twitter:description" content="${esc(deskripsi)}">
<meta name="twitter:image" content="${gambar}">
<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 44 44'%3E%3Crect width='44' height='44' rx='8' fill='%231a1d2e'/%3E%3Ccircle cx='22' cy='22' r='16' fill='none' stroke='%23c9a96e' stroke-width='1.5'/%3E%3Cpath d='M22 8L29 22L22 36L15 22Z' fill='none' stroke='%23c9a96e' stroke-width='1.5' stroke-linejoin='round'/%3E%3Cpath d='M8 22h28M22 8v28' stroke='%23c9a96e' stroke-width='1.5'/%3E%3Ccircle cx='22' cy='22' r='3' fill='%23c9a96e'/%3E%3C/svg%3E">
<style>
@font-face{font-family:Montserrat;font-weight:100 900;font-display:swap;src:url(/fonts/montserrat-latin.woff2) format("woff2")}
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px 16px;background:#f3f5fa;color:#16104a;font:500 16px/1.55 Montserrat,system-ui,sans-serif}
main{width:100%;max-width:640px;padding:36px 28px;background:#fff;border:2px solid #c9a24a;border-radius:6px;text-align:center;box-shadow:0 24px 60px -36px rgba(22,16,74,.5)}
.merek{font-weight:800;letter-spacing:.14em}.merek small{display:block;font-weight:500;font-size:11px;letter-spacing:.2em}
.sah{display:inline-block;margin:24px 0 8px;padding:6px 14px;border-radius:99px;background:#e5f6ec;color:#11693a;font-size:13px;font-weight:700}.sah.tidak{background:#fdecec;color:#a02020}
h1{margin:12px 0 4px;font-size:clamp(26px,6vw,36px);line-height:1.2;overflow-wrap:anywhere;text-wrap:balance}p{margin:8px 0}.program{font-size:20px;font-weight:700;color:#004aad}.kecil{font-size:13px;color:#5b5f78}.id{font-family:ui-monospace,monospace;overflow-wrap:anywhere}
nav{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:24px 0 12px}nav a{padding:12px 20px;border-radius:8px;font-weight:700;font-size:14px;text-decoration:none;background:#004aad;color:#fff}nav a+a{background:#eef2fb;color:#16104a}a:focus-visible{outline:3px solid #c9a24a;outline-offset:2px}
</style></head><body><main><div class="merek">ELECTRA<small>SKILL ACADEMY</small></div>${isi}</main></body></html>`;
}

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  const id = String((req.query && req.query.id) || '').trim();
  const kirim = (status, judul, pesan) => res.status(status).send(halaman({
    judul, deskripsi: 'Verifikasi keaslian sertifikat pelatihan Electra Skill Academy.', id: id.slice(0, 80),
    isi: `<span class="sah tidak">${esc(judul)}</span><p>${esc(pesan)}</p><nav><a href="/verify.html">Cek ID lain</a><a href="/">Buka Electra</a></nav>`
  }));
  if (!/^[A-Za-z0-9-]{6,80}$/.test(id)) return kirim(400, 'ID sertifikat tidak dikenali', 'Periksa lagi tautannya.');
  if (rateLimited(req, { key: 'sertifikat', max: 60, windowMs: 60000 })) return kirim(429, 'Terlalu banyak permintaan', 'Coba lagi sebentar.');
  if (!SUPABASE_URL || !KEY) return kirim(503, 'Verifikasi sedang tidak tersedia', 'Coba lagi beberapa saat lagi.');
  try {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/v_cert_verification?cert_id=eq.${encodeURIComponent(id)}&select=*`, { headers: { apikey: KEY, Authorization: `Bearer ${KEY}`, Accept: 'application/json' } });
    if (!r.ok) return kirim(502, 'Verifikasi sedang tidak tersedia', 'Coba lagi beberapa saat lagi.');
    const c = (await r.json())[0];
    if (!c) return kirim(404, 'Sertifikat tidak ditemukan', 'ID ini tidak ada di catatan kami. Periksa lagi tautannya.');
    if (c.is_revoked) return kirim(200, 'Sertifikat telah dicabut', 'Sertifikat ini tidak berlaku lagi.');
    const { program, akademi } = namaProgram(c.level_id, c.track_id);
    const nama = c.name || 'Peserta', nilai = Math.round(+c.avg_score) || 0;
    const tgl = c.completed_at ? new Date(c.completed_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Jakarta' }) : '';
    const rinci = [nilai ? `Nilai akhir ${nilai}` : '', c.module_count ? `${c.module_count} modul` : '', tgl].filter(Boolean).join(' · ');
    res.setHeader('Cache-Control', 'public, max-age=300');
    return res.status(200).send(halaman({
      judul: `${nama} lulus pelatihan ${program}`,
      deskripsi: `Sertifikat pelatihan ${akademi ? akademi + ', ' : ''}Electra Skill Academy, terverifikasi.${rinci ? ' ' + rinci + '.' : ''}`, id, sah: true,
      isi: `<span class="sah">✓ Sertifikat terverifikasi</span><p class="kecil">Diberikan kepada</p><h1>${esc(nama)}</h1><p>atas kelulusan pelatihan</p><p class="program">${esc(program)}</p>${akademi ? `<p>${esc(akademi)}</p>` : ''}<p class="kecil">${esc(rinci)}</p>
<nav><a href="/">Ikut pelatihannya</a><a href="/verify.html?id=${encodeURIComponent(id)}">Lihat verifikasi</a></nav><p class="kecil id">${esc(id)}</p><p class="kecil">${esc(PENAFIAN)}</p>`
    }));
  } catch (e) { return kirim(500, 'Verifikasi sedang tidak tersedia', 'Coba lagi beberapa saat lagi.'); }
}
