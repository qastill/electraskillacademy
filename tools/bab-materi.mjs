// Memetakan satu soal kuis ke bagian materi yang paling relevan di rute belajar
// 8 bab (lapisan "ajar" jalur S6). Dipakai tools/build-materi-s6.mjs supaya
// petunjuk tiap soal bisa menautkan langsung ke bab yang membahasnya.
//
// Caranya sederhana dan bisa diulang: setiap bagian kandidat (inti 4.x, teori
// dasar, langkah kerja) diubah menjadi kumpulan kata berbobot TF-IDF, begitu
// juga soalnya (pertanyaan + jawaban benar + pembahasan). Bagian dengan
// kemiripan kosinus tertinggi dipilih. Bab inti didahulukan karena paling
// spesifik; teori dan langkah hanya menang bila jelas lebih cocok.

const STOP = new Set(('yang dan di ke dari untuk dengan pada ini itu atau adalah dalam tidak akan oleh '
  + 'sebagai juga lebih bisa dapat harus agar karena jika bila saat setiap tiap satu dua tiga para '
  + 'apa siapa berapa bagaimana mengapa kapan mana kamu anda kita kami mereka ia nya sudah belum '
  + 'telah masih hanya semua sangat paling secara serta maka sehingga yaitu seperti antara tentang '
  + 'menjadi ada banyak lain sama hal cara bukan namun tetapi tapi pun lalu kemudian dulu sendiri '
  + 'berikut tersebut perlu wajib boleh benar salah pilih pilihan jawaban soal sekitar kira hasil '
  + 'the and of to in for is on').split(/\s+/));

const kata = s => String(s || '').toLowerCase()
  .replace(/[^a-z0-9à-ÿ\s.,]/g, ' ')
  .replace(/(\d)[.,](\d)/g, '$1$2')
  .split(/[^a-z0-9à-ÿ]+/)
  .filter(t => t.length >= 3 && !STOP.has(t) && !/^\d+$/.test(t));

// Semua string di dalam nilai apa pun (objek, array, string), digabung.
const teks = v => v == null ? '' : typeof v === 'string' ? v : Array.isArray(v) ? v.map(teks).join(' ') : typeof v === 'object' ? Object.values(v).map(teks).join(' ') : String(v);

const hitung = (daftar, bobot = 1, tf = new Map()) => { for (const t of daftar) tf.set(t, (tf.get(t) || 0) + bobot); return tf; };

// Kandidat bagian untuk satu modul. id = akhiran id panel (esa-a-<id>).
export function bagianMateri(L) {
  const A = L && L.ajar;
  if (!A || !Array.isArray(A.inti)) return [];
  const P = L.pendalaman || [];
  const out = A.inti.map((x, i) => {
    const tf = hitung(kata(x.judul), 3);
    hitung(kata(teks([x.poin, x.ingat])), 2, tf);
    hitung(kata(teks([x.butir, x.jelas])), 1, tf);
    if (P[i]) { hitung(kata(P[i].h), 3, tf); hitung(kata(teks(P[i].intinya)), 2, tf); hitung(kata(teks({ ...P[i], h: '', intinya: '' })), 1, tf); }
    return { id: 'inti-' + (i + 1), bab: '4.' + (i + 1), judul: x.judul, tf, faktor: 1 };
  });
  const teori = hitung(kata(teks((A.teori || []).map(t => [t.nama, t.nama, t.inti]))), 2);
  hitung(kata(teks([(A.teori || []).map(t => [t.butir, t.jelas, t.rumus]), L.kunci])), 1, teori);
  out.push({ id: 'teori', bab: '3', judul: 'Teori dasar', tf: teori, faktor: 0.8 });
  const langkah = hitung(kata(teks((A.langkah || []).map(l => l.t))), 2);
  hitung(kata(teks([(A.langkah || []).map(l => [l.cara, l.kenapa, l.hasil]), L.salah])), 1, langkah);
  out.push({ id: 'langkah', bab: '7', judul: 'Langkah demi langkah', tf: langkah, faktor: 0.8 });
  return out;
}

// Pencocok untuk satu modul: kembalikan fungsi soal → { id, skor }.
export function pencocok(L) {
  const B = bagianMateri(L);
  if (!B.length) return () => null;
  const df = new Map();
  for (const b of B) for (const t of b.tf.keys()) df.set(t, (df.get(t) || 0) + 1);
  const idf = t => Math.log(1 + B.length / (df.get(t) || 0.5));
  const vek = tf => { const v = new Map(); let n = 0; for (const [t, c] of tf) { const w = (1 + Math.log(c)) * idf(t); v.set(t, w); n += w * w; } return { v, n: Math.sqrt(n) || 1 }; };
  const VB = B.map(b => ({ ...b, ...vek(b.tf) }));
  return q => {
    const benar = Array.isArray(q.opts) ? q.opts[q.a] : '';
    const tf = hitung(kata(q.q), 2);
    hitung(kata(benar), 2, tf);
    hitung(kata(q.explain), 1, tf);
    const Q = vek(tf);
    let best = null;
    for (const b of VB) {
      let dot = 0;
      for (const [t, w] of Q.v) { const u = b.v.get(t); if (u) dot += w * u; }
      const skor = dot / (Q.n * b.n) * b.faktor;
      if (!best || skor > best.skor) best = { id: b.id, skor };
    }
    return best;
  };
}
