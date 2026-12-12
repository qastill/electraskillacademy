// Pustaka acuan S6: standar dan regulasi yang disebut di materi.
// Dipanggil tools/build-materi-s6.mjs. Sumber: sertifikasi-energi/acuan/*.json
// (lihat PANDUAN.md di folder itu) ditambah entri SKKNI yang dibangun dari
// sertifikasi-energi/skkni/*.json dan ujikom-data.js.
//
// Hasil:
//   indeks   — [{id, kode, nama, jenis, alias}] untuk tautan otomatis (kecil,
//              disalin ke data/materi-s6.js sebagai window.ACUAN_S6_INDEX),
//   data     — isi lengkap per id (data/acuan-s6.js, dimuat saat dibuka),
//   perModul — kode modul → [id acuan yang disebut di modul itu].
import fs from 'node:fs';
import path from 'node:path';

const SKKNI_META = {
  manajer: { id: 'skkni-33-2023', no: 33, th: 2023, alias: ['SKKNI No. 33 Tahun 2023', 'SKKNI Nomor 33 Tahun 2023', 'SKKNI 33/2023'], terkait: ['iso-50001', 'pp-33-2023', 'permen-esdm-8-2025'] },
  auditor: { id: 'skkni-53-2018', no: 53, th: 2018, alias: ['SKKNI No. 53 Tahun 2018', 'SKKNI Nomor 53 Tahun 2018', 'SKKNI 53/2018', 'Kepmenaker 53/2018'], terkait: ['iso-50002', 'sni-6196', 'pp-33-2023'] },
  pv: { id: 'skkni-223-2020', no: 223, th: 2020, alias: ['SKKNI No. 223 Tahun 2020', 'SKKNI Nomor 223 Tahun 2020', 'SKKNI 223/2020'], terkait: ['ipmvp', 'iso-50015', 'ashrae-guideline-14'] }
};

function entriSkkni(sk, S, U) {
  const m = SKKNI_META[sk], ujk = U.skema[sk];
  const nama = ujk.nama;
  const resmi = S && Array.isArray(S.unit) && S.unit.length;
  const unit = resmi
    ? S.unit.map((u, iu) => ({
      no: u.kode, judul: u.judul, inti: u.deskripsi,
      isi: u.elemen.map(e => ({ no: `Elemen ${iu + 1}.${e.no}`, judul: e.nama, inti: 'Kriteria unjuk kerja (KUK) yang dinilai asesor untuk elemen ini:', poin: e.kuk.map(k => k.no + ' ' + k.t) }))
    }))
    : ujk.unit.map((u, iu) => ({
      no: ujk.kode.replace('x', u.k.slice(-1)).replace('00x', u.k), judul: u.n,
      inti: 'Ringkasan elemen kompetensi unit ini (teks KUK resmi belum dimuat di pustaka ini; cocokkan dengan naskah SKKNI).',
      isi: u.e.map((e, i) => ({ no: `Elemen ${iu + 1}.${i + 1}`, judul: e, inti: 'Bukti yang biasa diminta asesor: ' + u.b }))
    }));
  return {
    id: m.id, kode: `SKKNI ${m.no}/${m.th}`, jenis: 'skkni',
    nama: `Standar Kompetensi Kerja Nasional Indonesia: ${nama}`,
    penerbit: 'Kementerian Ketenagakerjaan RI (ditetapkan dengan Keputusan Menteri Ketenagakerjaan)',
    terbit: String(m.th),
    status: 'Berlaku sebagai acuan uji kompetensi skema ' + nama + ' di LSP Energi (BNSP).',
    alias: m.alias,
    ringkas: `SKKNI ${m.no}/${m.th} menetapkan apa yang harus bisa dikerjakan seorang ${nama}. Isinya ${ujk.unit.length} unit kompetensi; tiap unit terdiri dari elemen, dan tiap elemen dirinci menjadi kriteria unjuk kerja (KUK) yang dinilai asesor saat uji kompetensi.`,
    untuk: `Peserta uji kompetensi ${nama}, asesor LSP, dan pemberi kerja yang menyusun uraian jabatan.`,
    kenapa: 'Semua soal, tugas praktik, dan wawancara asesor mengacu ke KUK di dokumen ini. Modul belajar di jalur ini disusun satu modul per unit kompetensi SKKNI.',
    analogi: 'SKKNI seperti daftar periksa ujian SIM: tiap gerakan yang harus bisa kamu lakukan sudah ditulis, dan penguji mencentang satu per satu.',
    struktur: unit,
    istilah: [
      { t: 'Unit kompetensi', a: 'Satu tugas kerja utuh yang bisa diuji dan disertifikasi tersendiri, misalnya "Menyusun Konteks Organisasi".' },
      { t: 'Elemen kompetensi', a: 'Langkah besar di dalam satu unit kompetensi.' },
      { t: 'Kriteria unjuk kerja (KUK)', a: 'Pernyataan hasil kerja yang dinilai asesor untuk satu elemen; ditulis dalam bentuk pasif, mis. "Isu internal … diidentifikasi".' },
      { t: 'Asesor', a: 'Penguji kompetensi bersertifikat BNSP yang menilai bukti peserta terhadap KUK.' },
      { t: 'LSP', a: 'Lembaga Sertifikasi Profesi, pelaksana uji kompetensi atas lisensi BNSP.' }
    ],
    terkait: m.terkait,
    sumber: resmi && S.sumber ? [{ nama: `JDIH Kemnaker — naskah SKKNI ${m.no}/${m.th}`, url: S.sumber }] : [{ nama: 'JDIH Kemnaker', url: 'https://jdih.kemnaker.go.id/' }],
    catatan: resmi ? (S.catatan || '') : 'Naskah KUK resmi skema ini belum dimuat; yang ditampilkan adalah ringkasan elemen.'
  };
}

// Semua nomor bagian satu dokumen ("4", "4.1", "A.6", "Pasal 12"), dipakai
// perender untuk memutuskan "klausul 6.3" di teks merujuk ke dokumen mana.
const nomor = D => {
  const out = [];
  for (const s of D.struktur || []) {
    if (s.no) out.push(String(s.no));
    for (const x of s.isi || []) if (x.no) out.push(String(x.no));
  }
  return Array.from(new Set(out));
};

// Teks satu modul yang dipakai untuk mencari penyebutan acuan.
const teksModul = L => JSON.stringify([L.ajar, L.pendalaman, L.konsep, L.kunci, L.praktik, L.salah, L.map, L.visual, L.dit]);

export function bangunAcuan({ ROOT, U, SKKNI, materi }) {
  const dir = path.join(ROOT, 'sertifikasi-energi/acuan');
  const data = {};
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.json')).sort()) {
    const D = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
    data[D.id] = D;
  }
  for (const sk of Object.keys(SKKNI_META)) { const e = entriSkkni(sk, SKKNI[sk], U); data[e.id] = e; }
  // Rujukan "terkait" ke id yang belum ada dibuang supaya tidak jadi tautan mati.
  for (const D of Object.values(data)) D.terkait = (D.terkait || []).filter(t => data[t] && t !== D.id);

  // Pencocok alias: yang paling panjang dicoba dulu; batas kata di kedua sisi.
  const pasang = [];
  for (const D of Object.values(data)) for (const a of D.alias || []) pasang.push([a, D.id]);
  pasang.sort((x, y) => y[0].length - x[0].length);
  const lolos = s => s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&').replace(/ /g, '\\s');
  const re = new RegExp('(?<![A-Za-z0-9])(' + pasang.map(p => lolos(p[0])).join('|') + ')(?![0-9A-Za-z]|[-/][0-9])', 'g');
  const idDari = Object.fromEntries(pasang.map(p => [p[0].replace(/\s/g, ' '), p[1]]));

  const perModul = {};
  for (const [kode, L] of Object.entries(materi)) {
    const hit = {};
    for (const m of teksModul(L).matchAll(re)) { const id = idDari[m[1].replace(/\s/g, ' ')]; if (id) hit[id] = (hit[id] || 0) + 1; }
    const sk = SKKNI_META[L.skema];
    if (sk && data[sk.id]) hit[sk.id] = (hit[sk.id] || 0) + 1000; // SKKNI skemanya selalu di depan
    perModul[kode] = Object.keys(hit).sort((a, b) => hit[b] - hit[a]);
  }
  for (const D of Object.values(data)) {
    D.dipakai = Object.entries(perModul).filter(([, ids]) => ids.includes(D.id)).map(([k]) => ({ kode: k, judul: materi[k].unitNama || materi[k].judul || k }));
  }
  const URUT = ['skkni', 'uu', 'pp', 'permen', 'iso', 'sni', 'protokol', 'iec', 'ieee', 'standar', 'lain'];
  const indeks = Object.values(data)
    .sort((a, b) => (URUT.indexOf(a.jenis) - URUT.indexOf(b.jenis)) || a.kode.localeCompare(b.kode, 'id', { numeric: true }))
    .map(D => ({ id: D.id, kode: D.kode, nama: D.nama, jenis: D.jenis, alias: D.alias, no: nomor(D) }));
  return { indeks, data, perModul };
}
