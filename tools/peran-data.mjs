/**
 * ============================================================
 * Electra Skill Academy — data peran kerja untuk halaman SEO
 * ============================================================
 *
 * Membaca tiga berkas yang juga dipakai aplikasi:
 *   data/app-data.js           → CURRICULUM (modul, JP)
 *   data/kurikulum-peran.js    → peran kerja, unit kerja, bagian opsional
 *   data/skema-sertifikasi.js  → skema resmi dan lembaga pengujinya
 *
 * Halaman SEO tidak boleh menyalin nama peran atau skema dengan tangan:
 * begitu kurikulum digeser, salinan itu basi tanpa ada yang tahu. Semua
 * angka dan nama di halaman jalur diambil dari sini, jadi cukup jalankan
 * ulang build-seo-pages.mjs setelah data berubah.
 *
 * Peta sertifikasi resmi hanya tampil di halaman publik; di dalam aplikasi
 * halaman peran berisi Teori, Praktik, Proyek akhir, dan pie chart progres.
 * Electra bukan lembaga sertifikasi; label status di bawah petunjuk arah,
 * bukan janji lulus.
 */

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

function muat(...berkas) {
  const ctx = { console };
  ctx.window = ctx;
  vm.createContext(ctx);
  for (const rel of berkas) vm.runInContext(readFileSync(join(ROOT, rel), 'utf8'), ctx);
  return ctx;
}

const ctx = muat('data/app-data.js', 'data/kurikulum-peran.js', 'data/skema-sertifikasi.js');
const K = ctx.ESA_KURIKULUM;
const SKEMA = ctx.ESA_SKEMA;
const CUR = ctx.CURRICULUM;

if (!K || !SKEMA || !CUR) {
  throw new Error('peran-data: data kurikulum tidak terbaca (app-data, kurikulum-peran, skema-sertifikasi).');
}

// Kode modul → modul. Satu kode hanya ada satu di seluruh kurikulum; unit kerja
// boleh meminjam modul Academy lain tanpa menyalinnya.
const MODUL = new Map();
for (const daftar of Object.values(CUR)) for (const m of daftar) if (!MODUL.has(m.code)) MODUL.set(m.code, m);

const BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
/** '2026-12-19' → '19 Des 2026' (sama dengan format di aplikasi). */
export const tgl = (iso) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso || ''));
  return m ? `${+m[3]} ${BULAN[+m[2] - 1]} ${m[1]}` : '';
};

const jp = (kode) => kode.reduce((n, c) => n + ((MODUL.get(c) || {}).jp || 0), 0);
const unik = (a) => [...new Set(a)];

export const PINTU = { B: 'BNSP', E: 'ESDM', K: 'Kemnaker', N: 'BAPETEN', I: 'Internasional', X: 'Belum ada' };
export const SIAP = {
  A: 'Ada uji resmi',
  B: 'Ada uji, ada syarat lain',
  C: 'Belum ada uji terbuka',
};
export const SIAP_ARTI = {
  A: 'ada uji resmi yang bisa didaftar sendiri ke lembaga pengujinya setelah pembekalan',
  B: 'ada uji resmi, tetapi lembaganya mewajibkan langkah di luar belajar daring (pembinaan resmi, pengalaman kerja, atau pelatihan tatap muka)',
  C: 'belum ditemukan lembaga yang membuka uji untuk umum',
};

const kodeUnit = (unit) => unik((unit || []).flatMap((u) => u.modul || []));

/**
 * Susunan satu peran. Tidak ada tahap bersama: tiap jalur langsung berisi
 * peran kerja, dan tiap peran punya tiga bagian (Teori, Praktik, Proyek akhir).
 * Sertifikat pelatihan ditentukan Teori saja: semua kuis modul unit kerja lulus.
 * Praktik dan Proyek akhir pengayaan. Modul di luar unit kerja (Bekal dasar,
 * Pendalaman, Kit profesi) disembunyikan selama ESA_KURIKULUM.tampilOpsional
 * bernilai false, jadi halaman publik tidak menyebutnya.
 */
export const SUSUNAN = {
  bagian: ['Teori', 'Praktik', 'Proyek akhir'],
  tampilOpsional: K.tampilOpsional !== false,
};
if (SUSUNAN.tampilOpsional) {
  throw new Error('peran-data: tampilOpsional menyala. Halaman publik ditulis untuk kurikulum yang hanya menampilkan modul unit kerja; tulis ulang dulu teks dan angkanya.');
}

function skemaPeran(s) {
  return (s.skema || []).map((k) => {
    const L = k.lsp && SKEMA.lsp[k.lsp] ? SKEMA.lsp[k.lsp] : null;
    // Lisensi lembaga yang tercatat sudah lewat pada tanggal data diperiksa
    // ditulis terang di halaman, supaya pembaca memastikan dulu ke lembaganya.
    const lewat = !!(L && L.sampai && SKEMA.dicek && L.sampai < SKEMA.dicek);
    return {
      pintu: k.pintu,
      pintuNama: PINTU[k.pintu] || '',
      nama: k.nama,
      unit: k.unit || 0,
      lsp: L ? L.nama : '',
      lspSampai: L ? L.sampai || '' : '',
      lspLewat: lewat,
      ket: k.ket || '',
    };
  });
}

/**
 * Peran kerja satu jalur. `namaAsli` dipakai jalur skema (S6, S24) yang id
 * perannya masih L3–L6 dan namanya ada di LEVEL_OVERRIDES.
 */
export function peranJalur(id, namaAsli = {}) {
  const a = K.academy[id];
  if (!a) return null;
  const semua = CUR[id] || [];
  const kodePeran = (p) => (a.asli ? semua.filter((m) => m.level === p.id && !m.giz).map((m) => m.code) : kodeUnit(p.unit));
  const peran = a.peran.map((p) => {
    const kode = kodePeran(p);
    const s = p.sertifikasi || { siap: 'C', cocok: 'tiada', skema: [] };
    const skema = skemaPeran(s);
    return {
      id: p.id,
      nama: p.nama || namaAsli[p.id] || p.id,
      proyek: p.proyek || '',
      lab: (p.lab || []).length,
      unit: (p.unit || []).map((u) => ({ nama: u.nama, modul: (u.modul || []).length })),
      modul: kode.length,
      jp: jp(kode),
      siap: s.siap,
      siapLabel: SIAP[s.siap] || SIAP.C,
      cocok: s.cocok,
      skema,
      // skemaResmi: semua skema yang tercatat. skemaTerbuka: hanya milik peran
      // yang ujinya benar-benar bisa didaftar (status A atau B). Untuk status C,
      // skema yang tercatat adalah "yang kami temukan", bukan tujuan uji.
      skemaResmi: skema.filter((k) => k.pintu !== 'X'),
      skemaTerbuka: s.siap === 'C' ? [] : skema.filter((k) => k.pintu !== 'X'),
    };
  });
  return {
    id,
    asli: !!a.asli,
    acuan: a.acuan || '',
    lab: peran.reduce((n, p) => n + p.lab, 0),
    // Modul yang tampil di jalur ini: gabungan modul semua perannya.
    modulJalur: unik(a.peran.flatMap(kodePeran)).length,
    peran,
    skemaResmi: peran.reduce((n, p) => n + p.skemaResmi.length, 0),
    skemaTerbuka: peran.reduce((n, p) => n + p.skemaTerbuka.length, 0),
  };
}

/** Ringkasan seluruh kurikulum, untuk kalimat yang menyebut angka. */
export const RINGKAS = (() => {
  const ids = Object.keys(K.academy);
  let peran = 0;
  const tampil = new Set();
  const siap = { A: 0, B: 0, C: 0 };
  for (const id of ids) {
    for (const p of K.academy[id].peran) {
      const kode = K.academy[id].asli ? (CUR[id] || []).filter((m) => m.level === p.id).map((m) => m.code) : kodeUnit(p.unit);
      kode.forEach((c) => tampil.add(c));
      peran += 1;
      const s = (p.sertifikasi || {}).siap || 'C';
      siap[s] = (siap[s] || 0) + 1;
    }
  }
  return {
    academy: ids.length,
    peran,
    siap,
    skema: Object.keys(SKEMA.skema).length,
    lsp: Object.keys(SKEMA.lsp).length,
    dicek: SKEMA.dicek,
    // Modul yang benar-benar bisa dibuka: modul unit kerja, tanpa hitung ganda.
    modul: tampil.size,
  };
})();
