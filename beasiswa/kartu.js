// Menyusun poster hasil 1080×1350 (ukuran post Instagram) di kanvas.
// Tata letak dihitung pada bidang 1122×1402 lalu diperkecil.
import { LATAR, KEPALA } from '/beasiswa/adegan.js?v=1';
const W = 1122, H = 1402, HITAM = '#0c110f', KUNING = '#ffd00b', HIJAU = '#25523a', KREM = '#fdf4e7', F = 'Figtree,Arial,sans-serif';
const muat = (src) => new Promise((ok, no) => { const g = new Image(); g.onload = () => ok(g); g.onerror = no; g.src = src; });
const simpanan = {};
const aset = (n) => simpanan[n] ||= fetch(`/beasiswa/${n}.webp?v=1`).then((r) => r.blob()).then((b) => new Promise((ok) => { const f = new FileReader(); f.onload = () => ok(f.result); f.readAsDataURL(b); }));
async function gambarSvg(isi, w, h, kotak = `0 0 ${w} ${h}`) { // gambar di dalam SVG harus ikut tertanam
  for (const n of new Set([...isi.matchAll(/href="(\w+)"/g)].map((x) => x[1]))) isi = isi.replaceAll(`href="${n}"`, `href="${await aset(n)}"`);
  return muat('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${kotak}">${isi}</svg>`));
}
const kanvasBaru = () => { const k = document.createElement('canvas'); k.width = 1080; k.height = 1350; const x = k.getContext('2d'); x.scale(1080 / W, 1350 / H); return [k, x]; };

// Semua cara memecah judul menjadi 1–3 baris; dipilih yang hurufnya paling besar.
function judul(x, teks) {
  const kata = teks.split(' '), pilihan = [];
  const pecah = (sisa, baris) => { if (!sisa.length) pilihan.push(baris); else if (baris.length < 3) for (let i = 1; i <= sisa.length; i++) pecah(sisa.slice(i), [...baris, sisa.slice(0, i).join(' ')]); };
  pecah(kata, []); x.font = `900 100px ${F}`; x.letterSpacing = '-3px';
  return pilihan.map((baris) => ({ baris, s: Math.min(148, 256 / baris.length / .9, ...baris.map((b) => 100 * 1030 / x.measureText(b).width)) })).sort((a, b) => b.s - a.s || a.baris.length - b.baris.length)[0];
}
function pas(x, teks, tebal, ukuran, maks) { do { x.font = `${tebal} ${ukuran}px ${F}`; } while (x.measureText(teks).width > maks && --ukuran > 16); return x.measureText(teks).width; }
function bungkus(x, teks, maks) { const b = ['']; for (const k of teks.split(' ')) { const c = (b.at(-1) + ' ' + k).trim(); if (x.measureText(c).width > maks && b.at(-1)) b.push(k); else b[b.length - 1] = c; } return b; }
const jajar = (x, a, b, w, h, m, c) => { x.fillStyle = c; x.beginPath(); x.moveTo(a + m, b); x.lineTo(a + w + m, b); x.lineTo(a + w, b + h); x.lineTo(a, b + h); x.fill(); };

let urut = 0;
// d: { academy, karier, nama, kerja, kepala:{src,kulit}, besar, naik, kode, dibuka }
export async function gambarKartu(tujuan, d) {
  if (!tujuan) return;
  const giliran = tujuan.__giliran = ++urut;
  const [latar, badan, kepala] = await Promise.all([gambarSvg(LATAR[d.academy], W, H), aset('badan').then(muat),
    d.kepala ? muat(d.kepala.src) : gambarSvg(KEPALA, 600, 660, '0 0 300 330'),
    ...[900, 700, 600].map((t) => document.fonts.load(`${t} 40px Figtree`).catch(() => null))]);
  if (giliran !== tujuan.__giliran) return; // ada gambar yang lebih baru
  const [k, x] = kanvasBaru();
  x.fillStyle = KREM; x.fillRect(0, 0, W, H); x.textBaseline = 'alphabetic';

  // kepala poster
  x.fillStyle = KUNING; x.beginPath(); [[60, 14], [43, 43], [56, 43], [49, 69], [79, 34], [65, 34], [74, 14]].forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.fill();
  x.fillStyle = HITAM; x.letterSpacing = '-.5px'; x.font = `900 39px ${F}`; x.fillText('ELECTRA ACADEMY', 94, 50); x.fillRect(498, 38, 584, 4);
  x.letterSpacing = '-2px'; x.font = `900 82px ${F}`; x.fillText('KAMU ADALAH', 44, 139);
  const j = judul(x, (d.karier.j || d.karier.g).toUpperCase()), jeda = j.s * .9; x.font = `900 ${j.s}px ${F}`; x.letterSpacing = `${-j.s * .03}px`;
  const mulai = 152 + j.s * .72 + Math.max(0, (242 - jeda * (j.baris.length - 1) - j.s * .72) / 2), akhir = mulai + jeda * (j.baris.length - 1);
  x.fillStyle = KUNING; x.fillRect(36, akhir - j.s * .14, x.measureText(j.baris.at(-1)).width + 40, j.s * .14 + 20);
  x.fillStyle = HITAM; j.baris.forEach((b, i) => x.fillText(b, 40, mulai + i * jeda));

  x.drawImage(latar, 0, 0, W, H);

  // orangnya: leher, kepala, lalu badan di depan; semuanya bergaris tepi putih seperti stiker
  const [ko, o] = kanvasBaru(), kulit = d.kepala?.kulit, besar = (d.besar ?? 100) / 100, naik = (d.naik ?? 50) - 50;
  x.fillStyle = 'rgba(12,17,15,.28)'; x.beginPath(); x.ellipse(490, 1190, 196, 13, 0, 0, 7); x.fill();
  o.fillStyle = kulit ? `rgb(${kulit})` : '#e6a878'; d.kepala ? o.fillRect(470, 598, 36, 44) : o.fillRect(462, 578, 60, 62);
  if (d.kepala) { const s = .66 * besar; o.drawImage(kepala, 494 - 256 * s, 602 - naik - 480 * s, 512 * s, 620 * s); }
  else o.drawImage(kepala, 402, 398, 184, 203);
  const kb = document.createElement('canvas'); kb.width = badan.width; kb.height = badan.height; const bx = kb.getContext('2d'); bx.drawImage(badan, 0, 0);
  if (kulit) { // tangan mengikuti warna kulit di foto
    const p = bx.getImageData(0, 0, kb.width, kb.height), q = p.data, f = kulit.map((c, i) => Math.min(1.05, Math.max(.35, c / [226, 170, 128][i])));
    for (let i = 0; i < q.length; i += 4) if (q[i] > 200 && q[i + 1] > 130 && q[i + 1] < 212 && q[i + 2] > 85 && q[i + 2] < 180 && q[i] - q[i + 2] > 60) for (let c = 0; c < 3; c++) q[i + c] *= f[c];
    bx.putImageData(p, 0, 0);
  }
  o.drawImage(kb, 290, 570, 520, 650);
  const [kt, t] = kanvasBaru(); t.drawImage(ko, 0, 0, W, H); t.globalCompositeOperation = 'source-in'; t.fillStyle = '#fffdf8'; t.fillRect(0, 0, W, H);
  for (let i = 0; i < 28; i++) x.drawImage(kt, Math.cos(i * .2244) * 7, Math.sin(i * .2244) * 7, W, H);
  x.drawImage(ko, 0, 0, W, H);

  // nama
  x.letterSpacing = '-1px'; const lebar = pas(x, d.nama.toUpperCase(), 900, 50, 400); jajar(x, 636, 452, lebar + 44, 63, 12, KUNING);
  x.fillStyle = HITAM; x.fillText(d.nama.toUpperCase(), 663, 501);
  x.letterSpacing = '0px'; x.font = `600 33px ${F}`; let isi = bungkus(x, d.kerja ? `Cita-cita: kerja di ${d.kerja}.` : d.karier.s, 430);
  if (isi.length > 2) { x.font = `600 27px ${F}`; isi = bungkus(x, isi.join(' '), 440); }
  for (let m = 430; isi.length === 2 && m > 180; m -= 12) { const c = bungkus(x, isi.join(' '), m); if (c.length > 2) break; isi = c; } // baris seimbang
  isi.slice(0, 3).forEach((b, i) => x.fillText(b, 644, 552 + i * (isi.length > 2 ? 30 : 36)));

  // pita dan kaki
  x.save(); x.translate(38, 1128); x.rotate(-.05); jajar(x, -8, 0, 304, 52, 10, HIJAU); x.transform(1, 0, -.16, 1, 0, 0); x.fillStyle = '#fffdf8'; x.font = `900 29px ${F}`; x.fillText('MY ENGINEER TYPE', 24, 37); x.restore();
  x.fillStyle = HITAM; x.fillRect(34, 1222, 1056, 4);
  x.letterSpacing = '-1.5px'; pas(x, 'AKU SUDAH TAHU. KAMU?', 900, 60, 720); x.fillText('AKU SUDAH TAHU. KAMU?', 34, 1290);
  x.letterSpacing = '0px'; x.font = `600 28px ${F}`; x.fillText('Bagikan hasilmu. Ajak teman temukan jalurnya.', 35, 1324);
  x.font = `800 27px ${F}`; x.fillText('electraacademy.com/beasiswa', 35, 1370); const u = 35 + x.measureText('electraacademy.com/beasiswa').width + 20; x.fillRect(u, 1346, 3, 30); x.fillText('#EngineerApaKamu', u + 23, 1370);
  jajar(x, 796, 1262, 286, 102, 24, KUNING); x.fillStyle = HITAM; x.textAlign = 'center'; x.letterSpacing = '-1px'; x.font = `900 39px ${F}`; x.fillText('100 BEASISWA', 951, 1311);
  x.letterSpacing = d.kode || d.dibuka ? '1px' : '3px'; x.font = `700 27px ${F}`; x.fillText(d.kode ? `KODE ${d.kode}` : d.dibuka ? 'AKSES SELAMANYA' : 'COMING SOON', 951, 1345); x.textAlign = 'left';
  const z = tujuan.getContext('2d'); z.clearRect(0, 0, 1080, 1350); z.drawImage(k, 0, 0);
}
