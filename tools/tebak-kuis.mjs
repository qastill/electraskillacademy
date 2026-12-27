// Simulasi peserta TANPA ILMU: berapa nilai kuis kalau peserta hanya memakai
// trik menebak, tanpa membaca materinya? Dipakai tools/cek-kuis-inti.mjs dan
// tests/kuis-anti-tebak.test.mjs. Keluhan pemicunya: "kunci jawaban mudah
// ditebak karena opsi yang panjang dan lengkap pasti jawabannya".
//
// Tiga trik yang disimulasikan:
//   panjang : pilih opsi terpanjang;
//   pendek  : pilih opsi terpendek;
//   mutlak  : buang opsi yang memuat kata mutlak ("selalu", "hanya", "semua"),
//             lalu pilih yang terpanjang dari sisanya. Soal benar/salah dijawab
//             SALAH bila pernyataannya memuat kata mutlak, selain itu BENAR.
// Hasil seri dihitung sebagai peluang (1 dibagi jumlah opsi yang seri).
export const KATA_MUTLAK = /\b(selalu|tidak pernah|hanya|semua|seluruh|pasti|cukup|tanpa|tidak perlu|tidak ada|apa pun|sama sekali|mustahil|kapan pun|sepenuhnya)\b/i;

const pilih = (opts, calon, a, terbaik) => {
  const p = calon.map((i) => String(opts[i]).trim().length);
  const t = terbaik(...p);
  const seri = calon.filter((i, k) => p[k] === t);
  return seri.includes(a) ? 1 / seri.length : 0;
};
export function tebakSoal(q) {
  const semua = q.opts.map((_, i) => i);
  if (q.type === 'tf') {
    const benar = /^benar$/i.test(String(q.opts[q.a]).trim());
    return { panjang: 0.5, pendek: 0.5, mutlak: KATA_MUTLAK.test(q.q) ? (benar ? 0 : 1) : (benar ? 1 : 0) };
  }
  const sisa = semua.filter((i) => !KATA_MUTLAK.test(String(q.opts[i])));
  return {
    panjang: pilih(q.opts, semua, q.a, Math.max),
    pendek: pilih(q.opts, semua, q.a, Math.min),
    mutlak: pilih(q.opts, sisa.length ? sisa : semua, q.a, Math.max)
  };
}
// Nilai (0–1) tiap trik untuk satu kuis.
export function tebakKuis(daftar) {
  const n = daftar.length || 1, r = { panjang: 0, pendek: 0, mutlak: 0 };
  daftar.forEach((q) => { const t = tebakSoal(q); for (const k in r) r[k] += t[k] / n; });
  return r;
}
