// Set ikon simbolik Energy Audit Academy (S6). Satu sumber untuk dua pemakai:
//   - sampul modul (tools/build-sampul-s6.mjs merender img/modul/<KODE>.webp),
//   - kartu topik dan pop-up materi (disalin ke data/materi-s6.js oleh
//     tools/build-materi-s6.mjs, dibaca tools/materi-s6-renderer.js).
// Tiap ikon = isi <svg viewBox="0 0 48 48"> bergaya garis: stroke currentColor,
// tanpa isian kecuali titik kecil yang memakai fill="currentColor".
(function (g) {
  const titik = (pts, r = 1.9) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor" stroke="none"/>`).join('');
  // Roda gigi: n gigi trapesium di sekeliling lingkaran.
  const gir = (cx = 24, cy = 24, rDalam = 13, rLuar = 18, n = 8) => {
    const d = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, w = Math.PI / n * 0.55, s = Math.PI / n * 0.85;
      const p = (r, t) => `${(cx + r * Math.cos(t)).toFixed(1)},${(cy + r * Math.sin(t)).toFixed(1)}`;
      d.push(`${i ? 'L' : 'M'}${p(rDalam, a - s)} L${p(rLuar, a - w)} L${p(rLuar, a + w)} L${p(rDalam, a + s)}`);
    }
    return `<path d="${d.join(' ')} Z"/><circle cx="${cx}" cy="${cy}" r="5.5"/>`;
  };
  const IK = {
    lampu: '<path d="M17 31c-3.2-2.7-5-6.4-5-10.5a12 12 0 0 1 24 0c0 4.1-1.8 7.8-5 10.5v3.5H17z"/><path d="M19 39h10M21 43.5h6"/><path d="M21 22l3 3 3-3M24 25v6"/>',
    target: '<circle cx="22" cy="26" r="16"/><circle cx="22" cy="26" r="9"/>' + titik([[22, 26]], 2.6) + '<path d="M22 26L40 8M34 6.5h6.5V13"/>',
    buku: '<path d="M5 11.5c6.5-2.4 13-2.2 19 2v25.5c-6-4.2-12.5-4.4-19-2z"/><path d="M43 11.5c-6.5-2.4-13-2.2-19 2v25.5c6-4.2 12.5-4.4 19-2z"/><path d="M10 18c3-.8 6-.6 9 .8M10 24c3-.8 6-.6 9 .8M29 18.8c3-1.4 6-1.6 9-.8"/>',
    peta: '<circle cx="24" cy="24" r="6"/><circle cx="8.5" cy="10.5" r="4"/><circle cx="39.5" cy="10.5" r="4"/><circle cx="8.5" cy="37.5" r="4"/><circle cx="39.5" cy="37.5" r="4"/><path d="M11.6 13.4l7.6 6.2M36.4 13.4l-7.6 6.2M11.6 34.6l7.6-6.2M36.4 34.6l-7.6-6.2"/>',
    alur: '<rect x="15" y="3.5" width="18" height="8.5" rx="4.25"/><path d="M24 12v5.5"/><path d="M24 17.5l9.5 6.5-9.5 6.5-9.5-6.5z"/><path d="M24 30.5v5"/><rect x="14.5" y="35.5" width="19" height="9" rx="1.6"/><path d="M33.5 24H41v16h-7.5"/>',
    grafik: '<path d="M5 42.5h38"/><rect x="9" y="26" width="7" height="16.5" rx="1.2"/><rect x="20.5" y="16" width="7" height="26.5" rx="1.2"/><rect x="32" y="7" width="7" height="35.5" rx="1.2"/>',
    garis: '<path d="M6 5v37h37"/><path d="M10 26h31" stroke-dasharray="3 3.4"/><path d="M10 35l8-9 7 5 8-13 8 4"/>' + titik([[18, 26], [25, 31], [33, 18]], 2),
    sebar: '<path d="M6 5v37h37"/><path d="M10 37L41 11"/>' + titik([[13, 31], [16, 35], [19, 28], [23, 30], [26, 22], [29, 25], [33, 17], [37, 19], [38, 13]], 2),
    rumus: '<rect x="5" y="5" width="38" height="38" rx="7"/><path d="M31 14H16.5l8.5 10-8.5 10H31"/>',
    kalkulator: '<rect x="10" y="4" width="28" height="40" rx="4.5"/><rect x="15" y="9" width="18" height="8" rx="1.6"/>' + titik([[17, 24.5], [24, 24.5], [31, 24.5], [17, 31.5], [24, 31.5], [17, 38.5], [24, 38.5]], 2) + '<path d="M31 29.5v11"/>',
    ceklis: '<rect x="9.5" y="7" width="29" height="37" rx="4.5"/><rect x="17.5" y="3.5" width="13" height="7" rx="2"/><path d="M15.5 21l3 3 5.5-5.5M15.5 32.5l3 3 5.5-5.5M28 22h5.5M28 33.5h5.5"/>',
    presentasi: '<rect x="5" y="5" width="38" height="25" rx="2.5"/><path d="M24 30v6M15.5 44l8.5-8 8.5 8"/><path d="M11.5 24l7.5-7.5 5.5 4.5 8.5-9.5"/>',
    gedung: '<path d="M8 44V12l16-6v38"/><path d="M24 44V18l16 5v21"/><path d="M3.5 44h41"/><path d="M13 16h5.5M13 23h5.5M13 30h5.5M13 37h5.5M29 28h5.5M29 35h5.5"/>',
    kompas: '<circle cx="24" cy="24" r="18.5"/><path d="M31 17l-4 10-10 4 4-10z"/><path d="M24 5.5v4M24 38.5v4M5.5 24h4M38.5 24h4"/>' + titik([[24, 24]], 1.6),
    bendera: '<path d="M11 44.5V4.5"/><path d="M11 7c6.2-3.2 11.6 3.1 17.6 0 6.1-3.1 9.4-1 9.4-1v16.5s-3.3-2.1-9.4 1c-6 3.1-11.4-3.2-17.6 0"/><path d="M5 44.5h12"/>',
    kalender: '<rect x="5.5" y="8.5" width="37" height="34" rx="4.5"/><path d="M5.5 18h37M15 4.5v8M33 4.5v8"/><path d="M13 26h5M21.5 26h5M30 26h5M13 34h5M21.5 34h5"/>',
    perisai: '<path d="M24 3.5l16.5 6.2V22c0 10.4-7.2 17.8-16.5 22.5C14.7 39.8 7.5 32.4 7.5 22V9.7z"/><path d="M16.5 24l5.5 5.5 10-11"/>',
    gir: gir(),
    gauge: '<path d="M7 35a17 17 0 1 1 34 0"/><path d="M24 35l9.5-11.5"/><circle cx="24" cy="35" r="3.2"/><path d="M11 35h3.5M33.5 35H37M24 18v3.5M14.6 24.4l2.5 2.5M33.4 24.4l-2.5 2.5"/><path d="M9 42h30"/>',
    kunciPas: '<path d="M29.5 5.5a9.5 9.5 0 0 0-8.6 12.9L6.7 32.6a4.4 4.4 0 0 0 6.2 6.2l14.2-14.2a9.5 9.5 0 0 0 12.9-8.6l-5.6 5.6-6.4-1-1-6.4z"/>' + titik([[9.8, 35.7]], 1.5),
    naik: '<path d="M5 41l12.5-12.5 8 8L42 18"/><path d="M31 17.5h11.5V29"/><path d="M5 44.5h38"/>',
    rapat: '<circle cx="13.5" cy="13" r="5"/><circle cx="34.5" cy="13" r="5"/><path d="M4.5 30c0-5 4-8.5 9-8.5s9 3.5 9 8.5M25.5 30c0-5 4-8.5 9-8.5s9 3.5 9 8.5"/><path d="M3.5 34h41M9 34v9M39 34v9"/>',
    tim: '<circle cx="24" cy="13" r="6.5"/><path d="M12.5 41c0-7 5.2-12.5 11.5-12.5S35.5 34 35.5 41"/><circle cx="9.5" cy="18.5" r="4.2"/><circle cx="38.5" cy="18.5" r="4.2"/><path d="M2.5 36c0-5.2 3-8.6 7-8.6M45.5 36c0-5.2-3-8.6-7-8.6"/>',
    termo: '<path d="M19.5 28.5V9a4.5 4.5 0 0 1 9 0v19.5a8.5 8.5 0 1 1-9 0z"/><circle cx="24" cy="35" r="3.6" fill="currentColor" stroke="none"/><path d="M24 31.5V15M33 11h5M33 17.5h5M33 24h5"/>',
    petir: '<path d="M27.5 3.5L10.5 27H22l-3 17.5L37.5 20H25.5z"/>',
    ukur: '<rect x="3.5" y="16.5" width="41" height="15" rx="2.2"/><path d="M9.5 16.5v5M15.5 16.5v8M21.5 16.5v5M27.5 16.5v8M33.5 16.5v5M39.5 16.5v8"/><path d="M9.5 38.5h29M9.5 36v5M38.5 36v5"/>',
    api: '<path d="M24 44.5c-8.1 0-14-5.2-14-12.9 0-7.3 6.2-11.1 7.2-18.6 3.9 2.8 5.3 6.7 5.3 10.1 2-2 3-5.5 2.6-9.6 7.2 4.9 12.9 11.4 12.9 18.1 0 7.7-5.9 12.9-14 12.9z"/><path d="M24 44.5c-3.4 0-6.1-2.2-6.1-5.6 0-3.2 2.7-4.9 3.6-8 3.4 2.3 8.5 5.2 8.5 8.7 0 2.9-2.6 4.9-6 4.9z"/>',
    kaca: '<circle cx="20" cy="20" r="13.5"/><path d="M30 30l13.5 13.5"/><path d="M13.5 20a6.5 6.5 0 0 1 6.5-6.5"/>',
    dokumen: '<path d="M10.5 3.5h18.5l10 10v31H10.5z"/><path d="M29 3.5v10h10"/><path d="M17 23h15M17 30h15M17 37h9.5"/>',
    motor: '<rect x="7" y="14" width="25" height="22" rx="4.5"/><path d="M32 21.5h5.5v7H32M37.5 25h6.5"/><path d="M12 14v-4h15v4M5 40.5h29"/><path d="M13.5 20v10M19.5 20v10M25.5 20v10"/>',
    kipas: '<circle cx="24" cy="24" r="3.4"/><path d="M24 20.6c-2.5-8.4 1.6-15.4 7.6-14.4s4.6 9.5-5.2 14.8M27.4 24c8.4-2.5 15.4 1.6 14.4 7.6s-9.5 4.6-14.8-5.2M24 27.4c2.5 8.4-1.6 15.4-7.6 14.4s-4.6-9.5 5.2-14.8M20.6 24c-8.4 2.5-15.4-1.6-14.4-7.6s9.5-4.6 14.8 5.2"/>',
    pompa: '<circle cx="21" cy="26" r="12"/><circle cx="21" cy="26" r="4.2"/><path d="M21 14h19v8h-7.5"/><path d="M9 26H2.5"/><path d="M6 44.5h31M13.5 37l-3 7.5M28.5 37l3 7.5"/>',
    tabung: '<rect x="5" y="19" width="31" height="18" rx="9"/><path d="M36 28h7"/><circle cx="20.5" cy="9.5" r="6"/><path d="M20.5 9.5l3.2-3.2M20.5 15.5V19"/><path d="M10 37v6M31 37v6"/>',
    salju: '<path d="M24 3.5v41M6.3 13.8l35.4 20.4M6.3 34.2l35.4-20.4"/><path d="M19.5 7.5l4.5 4.5 4.5-4.5M19.5 40.5l4.5-4.5 4.5 4.5M7.6 20.4l6.1-1.6-1.6-6.1M40.4 27.6l-6.1 1.6 1.6 6.1M7.6 27.6l6.1 1.6-1.6 6.1M40.4 20.4l-6.1-1.6 1.6-6.1"/>',
    boiler: '<rect x="9" y="12" width="22" height="25" rx="4"/><path d="M20 12V6.5h13"/><path d="M38 3.5c-2.4 2.2 2.4 4.4 0 6.6M43.5 3.5c-2.4 2.2 2.4 4.4 0 6.6"/><path d="M9 21h22"/><circle cx="20" cy="28.5" r="3.6"/><path d="M14.5 44c0-3 1.8-4 2.8-6 1 2 2.6 3 2.6 6M21.5 44c0-3 1.8-4 2.8-6 1 2 2.6 3 2.6 6"/>',
    tungku: '<path d="M6 44.5V17L24 6l18 11v27.5z"/><rect x="14.5" y="24" width="19" height="14.5" rx="2"/><path d="M19.5 38.5c0-4 2.1-5.2 4.5-8.5 2.4 3.3 4.5 4.5 4.5 8.5"/><path d="M3 44.5h42"/>',
    helm: '<path d="M8.5 33a15.5 15.5 0 0 1 31 0"/><path d="M19.5 18.5v-6h9v6"/><path d="M4 33h40v4.5H4z"/><path d="M24 12.5V33"/>',
    gelombang: '<path d="M3.5 24c3.4-11 7-11 10.3 0s7 11 10.2 0 6.9-11 10.2 0 6.9 11 10.3 0"/><path d="M3.5 24h41" stroke-dasharray="2.5 3"/><path d="M3.5 8v32"/>',
    trafo: '<circle cx="17" cy="24" r="10.5"/><circle cx="31" cy="24" r="10.5"/><path d="M2.5 24h4M41.5 24h4"/><path d="M24 8v-3M24 43v-3"/>',
    tetes: '<path d="M24 4.5C18 13.6 11.5 21 11.5 29.5a12.5 12.5 0 0 0 25 0C36.5 21 30 13.6 24 4.5z"/><path d="M17.5 30a6.5 6.5 0 0 0 6.5 6.5"/>',
    uang: '<rect x="3.5" y="11.5" width="41" height="25" rx="3"/><circle cx="24" cy="24" r="6.5"/><path d="M9.5 17.5v13M38.5 17.5v13"/>',
    jam: '<circle cx="24" cy="24" r="18.5"/><path d="M24 12.5V24l7.5 5"/>',
    sertifikat: '<rect x="3.5" y="7.5" width="41" height="28" rx="3"/><path d="M10 16.5h17M10 23.5h12"/><circle cx="34" cy="25" r="5.5"/><path d="M30.6 29.4L28.5 41l5.5-3.2 5.5 3.2-2.1-11.6"/>',
    siklus: '<path d="M38.5 17.5A16.5 16.5 0 0 0 9.8 13.8"/><path d="M9.5 5.5v8.5H18"/><path d="M9.5 30.5a16.5 16.5 0 0 0 28.7 3.7"/><path d="M38.5 42.5V34H30"/>' + titik([[24, 24]], 2.4),
    daun: '<path d="M7 41C7 20.5 19.5 8 42.5 6 40.5 29 28 41 7 41z"/><path d="M7 41l21-21M17.5 30.5h8.5M23 25v-8"/>',
    data: '<ellipse cx="24" cy="9.5" rx="15.5" ry="5.5"/><path d="M8.5 9.5V38c0 3 7 5.5 15.5 5.5S39.5 41 39.5 38V9.5"/><path d="M8.5 19c0 3 7 5.5 15.5 5.5S39.5 22 39.5 19M8.5 28.5c0 3 7 5.5 15.5 5.5s15.5-2.5 15.5-5.5"/>',
    risiko: '<path d="M24 4.5L2.5 42.5h43z"/><path d="M24 17.5v12"/>' + titik([[24, 35.5]], 2.2),
    hukum: '<path d="M24 5.5v36M14 42.5h20M7.5 11.5h33"/><path d="M7.5 11.5L3 24a4.6 4.6 0 0 0 9.1 0zM40.5 11.5L36 24a4.6 4.6 0 0 0 9.1 0z"/>' + titik([[24, 5.5]], 2.2),
    surya: '<circle cx="35" cy="11" r="5"/><path d="M35 2v2.5M35 17.5V20M26 11h2.5M41.5 11H44M28.6 4.6l1.8 1.8M39.6 15.6l1.8 1.8M41.4 4.6l-1.8 1.8"/><path d="M4 42l6-20h22l-6 20z"/><path d="M7 32h22M18 22l-3 20M26 22l-5 20"/>',
    bintang: '<path d="M24 4.5l5.8 12.2 13.2 1.7-9.7 9.2 2.4 13.1L24 34.3l-11.7 6.4 2.4-13.1L5 18.4l13.2-1.7z"/>'
  };
  g.ESA_IKON = IK;
  if (typeof module !== 'undefined' && module.exports) module.exports = IK;
})(typeof window !== 'undefined' ? window : globalThis);
