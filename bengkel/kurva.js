/* Bengkel Listrik Electra — grafik kurva waktu-arus (I–t) log-log.
 *
 *   BengkelKurva.svg(kurva, opsi)   isi <svg> grafik; kurva = [{ id, nama, t(I) }]
 *   BengkelKurva.skala(opsi)        fungsi skala x/y dan kebalikannya (dipakai tooltip)
 *   BengkelKurva.tabel(kurva, mode) baris tabel waktu trip pada arus tertentu
 *   BengkelKurva.WARNA              urutan warna seri (slot kategorikal tetap)
 *
 * opsi: { mode: 'lebih' | 'sisa', titik: [{ id, I, t, teks }] }
 * Mode 'lebih': sumbu arus 1 A – 10 kA. Mode 'sisa': 1 mA – 10 A (arus sisa RCD).
 * Sumbu waktu 1 ms – 10.000 s. Warna seri mengikuti urutan komponen, bukan peringkat.
 */
(function (root) {
  'use strict';
  const WARNA = ['#257de0', '#f47230', '#00b894', '#f2a600'];
  const GARIS = ['', '7 4', '2 3', '10 3 2 3'];
  const W = 720, H = 440, ML = 70, MR = 24, MT = 16, MB = 50;
  const RENTANG = { lebih: [1, 1e4], sisa: [1e-3, 10] }, TMIN = 1e-3, TMAX = 1e4;
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const lg = Math.log10;

  function skala(o) {
    const [x0, x1] = RENTANG[(o && o.mode) || 'lebih'];
    const pw = W - ML - MR, ph = H - MT - MB;
    const x = (I) => ML + (lg(I) - lg(x0)) / (lg(x1) - lg(x0)) * pw;
    const y = (t) => MT + (lg(TMAX) - lg(t)) / (lg(TMAX) - lg(TMIN)) * ph;
    const Ix = (px) => 10 ** (lg(x0) + (px - ML) / pw * (lg(x1) - lg(x0)));
    return { x, y, Ix, x0, x1, W, H, ML, MR, MT, MB };
  }
  function arusTeks(I) {
    if (I >= 1000) return `${String(+(I / 1000).toPrecision(3)).replace('.', ',')} kA`;
    if (I >= 1) return `${String(+I.toPrecision(3)).replace('.', ',')} A`;
    return `${String(+(I * 1000).toPrecision(3)).replace('.', ',')} mA`;
  }
  function waktuTeks(t) {
    if (!isFinite(t)) return 'tidak trip';
    if (t < 1) return `${Math.round(t * 1000)} ms`;
    if (t < 100) return `${String(+t.toPrecision(2)).replace('.', ',')} s`;
    return `${Math.round(t).toLocaleString('id-ID')} s`;
  }
  // Titik-titik kurva dalam piksel, dipotong menjadi segmen di daerah tidak trip.
  function segmen(k, s) {
    const out = []; let cur = [];
    const n = 240;
    for (let i = 0; i <= n; i++) {
      const I = 10 ** (lg(s.x0) + i / n * (lg(s.x1) - lg(s.x0)));
      let t = k.t(I);
      if (!isFinite(t) || t > TMAX) { if (cur.length > 1) out.push(cur); cur = []; continue; }
      t = Math.max(TMIN, t);
      cur.push([s.x(I), s.y(t)]);
    }
    if (cur.length > 1) out.push(cur);
    return out;
  }
  function svg(kurva, o) {
    o = o || {};
    const s = skala(o), mode = o.mode || 'lebih';
    let h = `<rect x="0" y="0" width="${W}" height="${H}" fill="#fff"/>`;
    // Grid dekade dan label sumbu
    for (let e = Math.round(lg(s.x0)); e <= Math.round(lg(s.x1)); e++) {
      const X = s.x(10 ** e);
      h += `<line x1="${X}" y1="${MT}" x2="${X}" y2="${H - MB}" stroke="#e6e7ea"/>`;
      for (const m of [2, 5]) { const Xm = s.x(m * 10 ** e); if (e < Math.round(lg(s.x1))) h += `<line x1="${Xm}" y1="${MT}" x2="${Xm}" y2="${H - MB}" stroke="#f2f3f5"/>`; }
      h += `<text x="${X}" y="${H - MB + 16}" font-size="11" text-anchor="middle" fill="#666">${arusTeks(10 ** e)}</text>`;
    }
    for (let e = lg(TMIN); e <= lg(TMAX); e++) {
      const Y = s.y(10 ** e);
      h += `<line x1="${ML}" y1="${Y}" x2="${W - MR}" y2="${Y}" stroke="#e6e7ea"/>`;
      h += `<text x="${ML - 8}" y="${Y + 4}" font-size="11" text-anchor="end" fill="#666">${waktuTeks(10 ** e).replace('tidak trip', '')}</text>`;
    }
    h += `<rect x="${ML}" y="${MT}" width="${W - ML - MR}" height="${H - MT - MB}" fill="none" stroke="#c9ccd2"/>`;
    h += `<text x="${ML + (W - ML - MR) / 2}" y="${H - 10}" font-size="12" text-anchor="middle" fill="#191919" font-weight="600">${mode === 'sisa' ? 'Arus sisa (bocor ke bumi)' : 'Arus yang mengalir'} — skala log</text>`;
    h += `<text x="16" y="${MT + (H - MT - MB) / 2}" font-size="12" text-anchor="middle" fill="#191919" font-weight="600" transform="rotate(-90 16 ${MT + (H - MT - MB) / 2})">Waktu trip — skala log</text>`;
    // Kurva
    const label = [];
    kurva.slice(0, WARNA.length).forEach((k, i) => {
      const segs = segmen(k, s);
      segs.forEach((pts) => { h += `<path d="M${pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L')}" fill="none" stroke="${WARNA[i]}" stroke-width="2" stroke-linejoin="round" ${GARIS[i] ? `stroke-dasharray="${GARIS[i]}"` : ''}/>`; });
      const a = segs[0] && segs[0][0];
      if (a) label.push({ x: a[0] + 6, y: Math.max(MT + 12, a[1] + 14), teks: k.id, i });
    });
    // Label langsung di awal tiap kurva (geser bila bertabrakan)
    label.sort((p, q) => p.x - q.x).forEach((l, i, arr) => {
      for (let j = 0; j < i; j++) if (Math.abs(arr[j].x - l.x) < 46 && Math.abs(arr[j].y - l.y) < 14) l.y = arr[j].y + 15;
      h += `<text x="${l.x.toFixed(1)}" y="${l.y.toFixed(1)}" font-size="11.5" font-weight="700" fill="#191919" stroke="#fff" stroke-width="3" paint-order="stroke">-${esc(l.teks)}</text>`;
    });
    // Titik trip dari simulasi
    (o.titik || []).forEach((p) => {
      if (!(p.I > s.x0 && p.I < s.x1) || !isFinite(p.t)) return;
      const X = s.x(p.I), Y = s.y(Math.max(TMIN, p.t)), i = kurva.findIndex((k) => k.id === p.id);
      h += `<circle cx="${X}" cy="${Y}" r="6" fill="${WARNA[i] || '#191919'}" stroke="#fff" stroke-width="2"/>`;
      const kiri = X > W - MR - 170;
      h += `<text x="${X + (kiri ? -10 : 10)}" y="${Y - 8}" font-size="11" text-anchor="${kiri ? 'end' : 'start'}" fill="#191919" stroke="#fff" stroke-width="3" paint-order="stroke">${esc(p.teks)}</text>`;
    });
    h += `<line id="kv-silang" x1="0" y1="${MT}" x2="0" y2="${H - MB}" stroke="#191919" stroke-width="1" stroke-dasharray="3 3" visibility="hidden" pointer-events="none"/>`;
    h += `<rect id="kv-tangkap" x="${ML}" y="${MT}" width="${W - ML - MR}" height="${H - MT - MB}" fill="transparent"/>`;
    return h;
  }
  const BARIS = { lebih: [10, 20, 50, 100, 200, 500, 1000, 2000], sisa: [0.01, 0.015, 0.025, 0.03, 0.06, 0.15, 0.3, 1] };
  function tabel(kurva, mode) {
    return BARIS[mode || 'lebih'].map((I) => ({ I, teks: arusTeks(I), t: kurva.slice(0, WARNA.length).map((k) => waktuTeks(k.t(I))) }));
  }

  root.BengkelKurva = { svg, skala, tabel, arusTeks, waktuTeks, WARNA, GARIS, W, H };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.BengkelKurva;
})(typeof window !== 'undefined' ? window : globalThis);
