// Penjaga bagian Sertifikasi di halaman peran
// (data/skema-sertifikasi.js + bagian 5 kurikulum-peran.js).
//   node tests/skema-sertifikasi.test.mjs                              # tanpa browser
//   ESA_URL=http://127.0.0.1:8080 node tests/skema-sertifikasi.test.mjs  # + cek tampilan
//
// Bagian ini menjawab "sesudah belajar di sini, ujian resmi mana yang bisa
// saya daftar, siapa pengujinya, dan modul mana yang berkaitan dengan tiap
// unit kompetensinya". Electra bukan lembaga sertifikasi, jadi yang dijaga
// terutama kejujurannya:
//   1. data: setiap skema yang ditunjuk sebuah peran ada di daftar resmi
//      beserta lembaga pengujinya; jumlah unitnya cocok; peta unit → modul
//      lengkap (tiap unit resmi punya baris, walau kosong) dan hanya
//      menunjuk modul yang memang ada di Academy itu;
//   2. angka: jumlah unit "ada / sebagian / belum" dihitung dari peta, dan
//      unit baru disebut tuntas bila semua modulnya lulus dan kaitannya penuh;
//   3. kalimat: panel menyebut Electra bukan lembaga sertifikasi, tidak
//      menjanjikan lulus, memberi peringatan bila lisensi lembaga sudah
//      lewat, dan tidak menyebut "ada uji resmi" untuk peran yang belum ada;
//   4. muat belakangan: daftar unit (±85 KB) baru diminta saat panel dibuka
//      dan panel tetap utuh selama menunggu atau bila gagal;
//   5. tampilan (dengan ESA_URL): kartu Sertifikasi muncul di layar pilihan
//      bagian, layar itu tetap satu layar, panel terbuka tanpa galat dan
//      tanpa geser samping, tombol modul membuka modulnya.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const baca = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const sama = (a, b, pesan) => assert.equal(JSON.stringify(a), JSON.stringify(b), pesan);

const ANGKAT = '\n;for (const [k, v] of [["CURRICULUM", typeof CURRICULUM !== "undefined" ? CURRICULUM : undefined], ["LEVELS", typeof LEVELS !== "undefined" ? LEVELS : undefined], ["LEVEL_OVERRIDES", typeof LEVEL_OVERRIDES !== "undefined" ? LEVEL_OVERRIDES : undefined], ["TRACK_EXTRA", typeof TRACK_EXTRA !== "undefined" ? TRACK_EXTRA : undefined]]) if (v) this[k] = v;';
function muat(berkas, { tanggal } = {}) {
  const simpan = {};
  const ctx = vm.createContext({ console });
  ctx.window = ctx;
  ctx.localStorage = { getItem: (k) => (k in simpan ? simpan[k] : null), setItem: (k, v) => { simpan[k] = String(v); } };
  ctx.skripDiminta = [];
  ctx.document = { addEventListener() {}, dispatchEvent() {}, createElement: () => ({}), head: { appendChild: (el) => ctx.skripDiminta.push(el) } };
  ctx.CustomEvent = function (n, o) { this.type = n; Object.assign(this, o); };
  if (tanggal) {
    // Jam dipaku supaya peringatan lisensi tidak bergantung pada hari tes dijalankan.
    const Asli = Date;
    ctx.Date = class extends Asli { constructor(...a) { super(...(a.length ? a : [tanggal])); } static now() { return new Asli(tanggal).getTime(); } };
  }
  for (const f of berkas) vm.runInContext(baca(f) + ANGKAT, ctx, { filename: f });
  return ctx;
}
const DASAR = ['data/app-data.js', 'academy-names.js', 'data/kurikulum-peran.js'];
const c = muat([...DASAR, 'data/skema-sertifikasi.js', 'kurikulum-peran.js'], { tanggal: '2026-12-19T03:00:00Z' });
const K = c.ESA_KURIKULUM, D = c.ESA_SKEMA;
assert(D && D.skema && D.lsp && D.peta, 'data/skema-sertifikasi.js memuat ESA_SKEMA');

// ---------- 1. Data ----------
assert.match(D.dicek, /^\d{4}-\d{2}-\d{2}$/, 'tanggal pemeriksaan sumber tercatat');
assert(D.sumber && D.sumber.length > 10, 'sumber data tercatat');
for (const [slug, l] of Object.entries(D.lsp)) {
  assert(l.nama && l.no && /^BNSP-LSP-\d+-ID$/.test(l.no), `LSP ${slug}: nama dan nomor lisensi`);
  assert.match(l.sampai, /^\d{4}-\d{2}-\d{2}$/, `LSP ${slug}: tanggal akhir lisensi`);
  // Alamat dicatat seperti di laman BNSP (sebagian masih http); yang dijaga: benar-benar alamat web.
  if (l.web) assert.match(l.web, /^https?:\/\/[\w.-]+\.[a-z]{2,}(\/\S*)?$/i, `LSP ${slug}: tautan situs berupa alamat web`);
}
for (const [sid, sk] of Object.entries(D.skema)) {
  assert(sk.nama && D.lsp[sk.lsp], `skema ${sid}: nama dan lembaga penguji dikenal`);
  assert(sk.unit.length >= 1, `skema ${sid}: punya unit kompetensi`);
  const kode = sk.unit.map((u) => u[0]);
  sama(kode.filter((x, i) => kode.indexOf(x) !== i), [], `skema ${sid}: kode unit tidak dobel`);
  for (const [k, judul] of sk.unit) assert(/^[A-Z]{1,6}[.\w-]+$/.test(k) && judul.length >= 8, `skema ${sid}: unit ${k} punya kode dan judul`);
}

const dipakai = new Set(), lspDipakai = new Set();
const hitung = { baris: 0, ada: 0, sebagian: 0, kosong: 0 };
for (const [t, a] of Object.entries(K.academy)) {
  const kodeModul = new Set(c.CURRICULUM[t].map((m) => m.code));
  for (const p of a.peran) {
    for (const k of p.sertifikasi.skema) {
      if (k.lsp) { assert(D.lsp[k.lsp], `${t} ${p.id}: lembaga ${k.lsp} ada di daftar`); lspDipakai.add(k.lsp); }
      if (!k.sid) continue;
      dipakai.add(k.sid);
      const sk = D.skema[k.sid];
      assert(sk, `${t} ${p.id}: skema ${k.sid} ada di daftar resmi`);
      assert.equal(sk.lsp, k.lsp, `${t} ${p.id} ${k.sid}: lembaga penguji sama di kedua berkas`);
      // 73322 di laman BNSP menggabung dua unit dalam satu baris; di sini dipisah
      // supaya tiap unit bisa dipetakan, jadi jumlahnya boleh lebih satu.
      assert(sk.unit.length === k.unit || (k.sid === '73322' && sk.unit.length === k.unit + 1), `${t} ${p.id} ${k.sid}: jumlah unit ${sk.unit.length} ≠ ${k.unit}`);
      const peta = D.peta[t] && D.peta[t][p.id] && D.peta[t][p.id][k.sid];
      assert(peta, `${t} ${p.id} ${k.sid}: peta unit → modul ada`);
      sama(Object.keys(peta).sort(), sk.unit.map((u) => u[0]).sort(), `${t} ${p.id} ${k.sid}: setiap unit resmi punya baris di peta`);
      for (const [unit, v] of Object.entries(peta)) {
        hitung.baris++;
        const sebagian = v[0] === '~';
        const modul = sebagian ? v.slice(1) : v;
        assert(!modul.includes('~'), `${t} ${p.id} ${k.sid} ${unit}: tanda sebagian hanya di depan`);
        if (sebagian) assert(modul.length >= 1, `${t} ${p.id} ${k.sid} ${unit}: "sebagian" harus menunjuk modul`);
        assert(modul.length <= 4, `${t} ${p.id} ${k.sid} ${unit}: paling banyak empat modul`);
        sama(modul.filter((x, i) => modul.indexOf(x) !== i), [], `${t} ${p.id} ${k.sid} ${unit}: modul tidak dobel`);
        for (const m of modul) assert(kodeModul.has(m), `${t} ${p.id} ${k.sid} ${unit}: modul ${m} tidak ada di ${t}`);
        hitung[!modul.length ? 'kosong' : sebagian ? 'sebagian' : 'ada']++;
      }
    }
  }
}
sama([...dipakai].sort(), Object.keys(D.skema).sort(), 'tidak ada skema resmi yang tidak dipakai peran mana pun');
sama([...lspDipakai].sort(), Object.keys(D.lsp).sort(), 'tidak ada lembaga yang tidak dipakai');
// Peta tidak memuat peran atau skema yang tidak ditunjuk kurikulum.
for (const [t, pp] of Object.entries(D.peta)) for (const [id, ss] of Object.entries(pp)) {
  const p = K.academy[t] && K.academy[t].peran.find((x) => x.id === id);
  assert(p, `peta ${t} ${id}: peran dikenal`);
  for (const sid of Object.keys(ss)) assert(p.sertifikasi.skema.some((k) => k.sid === sid), `peta ${t} ${id} ${sid}: skema ini memang dituju peran itu`);
}
for (const kunci of Object.keys(D.catatanPeta)) {
  const [t, id, sid] = kunci.split('.');
  assert(D.peta[t] && D.peta[t][id] && D.peta[t][id][sid], `catatan ${kunci}: menunjuk peta yang ada`);
}
// Sebaran dikunci: angka inilah yang dilaporkan ke pemilik situs. Ubah bila peta diperbarui.
sama(hitung, { baris: 604, ada: 445, sebagian: 76, kosong: 83 }, 'sebaran kaitan unit → modul');
console.log(`PASS data    : ${Object.keys(D.skema).length} skema, ${Object.keys(D.lsp).length} lembaga, ${hitung.baris} baris unit (${hitung.ada} ada modul, ${hitung.sebagian} sebagian, ${hitung.kosong} belum)`);

// ---------- 2. Angka ----------
{
  const [t, id, sid] = ['S10', 'P1', K.academy.S10.peran[0].sertifikasi.skema.find((k) => k.sid).sid];
  let cak = c.esaSertifikasiCakupan(t, id, sid);
  const peta = D.peta[t][id][sid];
  assert.equal(cak.total, D.skema[sid].unit.length);
  assert.equal(cak.ada + cak.sebagian + cak.kosong, cak.total, 'ada + sebagian + belum = jumlah unit');
  assert.equal(cak.sebagian, Object.values(peta).filter((v) => v[0] === '~').length);
  assert.equal(cak.kosong, Object.values(peta).filter((v) => !v.length).length);
  assert.equal(cak.tuntas, 0, 'belum ada modul lulus → belum ada unit tuntas');
  sama(cak.unit.map((u) => u.kode), D.skema[sid].unit.map((u) => u[0]), 'urutan unit mengikuti skema resmi');
  // Luluskan semua modul: unit berkaitan penuh menjadi tuntas, unit "sebagian" dan kosong tidak.
  c.esaIsModulePassed = () => true;
  cak = c.esaSertifikasiCakupan(t, id, sid);
  assert.equal(cak.tuntas, cak.ada, 'unit sebagian atau tanpa modul tidak pernah dihitung tuntas');
  assert(cak.unit.filter((u) => u.sebagian).every((u) => !u.tuntas));
  // Lulus sebagian modul sebuah unit belum menuntaskan unit itu.
  const u = cak.unit.find((x) => !x.sebagian && x.modul.length >= 2);
  c.esaIsModulePassed = (kode) => kode !== u.modul[0];
  assert.equal(c.esaSertifikasiCakupan(t, id, sid).unit.find((x) => x.kode === u.kode).tuntas, false, 'satu modul belum lulus → unit belum tuntas');
  delete c.esaIsModulePassed;
  assert.equal(c.esaSertifikasiCakupan(t, id, 'tidak-ada'), null);
  assert.equal(c.esaSertifikasiCakupan('S10', 'F0', sid), null, 'tahap fondasi tidak punya peta');
}
console.log('PASS angka   : cakupan dihitung dari peta; unit tuntas hanya bila berkaitan penuh dan semua modulnya lulus');

// ---------- 3. Kalimat ----------
const teks = (html) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
for (const [t, a] of Object.entries(K.academy)) for (const p of a.peran) {
  const html = c.esaSertifikasiHtml(t, p.id), isi = teks(html), r = c.esaSertifikasiRingkas(t, p.id);
  const di = `${t} ${p.id}`;
  assert(html.startsWith('<section class="sert"'), `${di}: panel tersusun`);
  assert.match(isi, /Electra bukan lembaga sertifikasi\./, `${di}: menyebut bukan lembaga sertifikasi`);
  assert.match(isi, /sertifikat penyelesaian pelatihan Electra, bukan sertifikat kompetensi BNSP atau sertifikat auditor terdaftar/, `${di}: batas sertifikat`);
  assert.match(isi, /bukan jaminan lulus/, `${di}: tidak menjanjikan lulus`);
  assert.doesNotMatch(isi, /pasti lulus|dijamin lulus|langsung (dapat|memperoleh) sertifikat kompetensi/i, `${di}: tanpa janji`);
  assert.doesNotMatch(html, /undefined|\[object Object\]|NaN/, `${di}: tanpa nilai bocor`);
  const s = p.sertifikasi;
  assert.equal(r.siap, s.siap);
  if (s.siap === 'C') {
    assert.match(isi, /Belum ada uji yang terbuka untuk umum/, `${di}: menyebut belum ada uji`);
    assert.doesNotMatch(isi, /Ada uji resmi/, `${di}: tidak menyebut ada uji resmi`);
    assert.match(teks(r.meta), /Belum ada uji terbuka/);
  } else {
    assert.match(isi, /kamu mendaftar sendiri|langkah wajib di luar Electra/i, `${di}: pendaftaran dilakukan peserta sendiri`);
    assert.match(isi, /Daftar uji ke lembaga penguji/, `${di}: langkah terakhir di luar Electra`);
  }
  // Setiap skema resmi tampil dengan lembaga, ringkasan unit, dan seluruh unitnya.
  for (const k of s.skema.filter((x) => x.sid)) {
    const cak = c.esaSertifikasiCakupan(t, p.id, k.sid);
    assert(html.includes(`data-sid="${k.sid}"`), `${di} ${k.sid}: skema tampil`);
    assert(isi.includes(`${cak.total} unit kompetensi`), `${di} ${k.sid}: jumlah unit`);
    for (const u of cak.unit) assert(html.includes(`<code>${u.kode}</code>`), `${di} ${k.sid}: unit ${u.kode} tampil`);
  }
  const cakupan = s.skema.filter((x) => x.sid).map((k) => c.esaSertifikasiCakupan(t, p.id, k.sid));
  assert.equal((html.match(/class="sert-tag is-kosong"/g) || []).length, cakupan.reduce((n, x) => n + x.kosong, 0), `${di}: setiap unit tanpa modul diberi tanda "Belum ada modul"`);
  assert.equal((html.match(/class="sert-tag is-sebagian"/g) || []).length, cakupan.reduce((n, x) => n + x.sebagian, 0), `${di}: setiap kaitan sebagian diberi tanda`);
  // Tombol modul membuka modul yang benar di tahap tempat modul itu berada.
  for (const m of html.matchAll(/onclick="openModul\('([^']+)','([^']+)','([^']+)'\)"/g)) {
    const mod = c.CURRICULUM[t].find((x) => x.code === m[1]);
    assert(mod && m[2] === t && m[3] === mod.level, `${di}: tombol modul ${m[1]} menunjuk tahap ${m[3]}`);
  }
}
// Lisensi lembaga yang sudah lewat diberi peringatan; yang masih berlaku tidak.
{
  const habis = Object.entries(D.lsp).filter(([, l]) => l.sampai < '2026-12-19').map(([s]) => s);
  sama(habis, ['teknik-listrik'], 'lembaga yang lisensinya tercatat sudah lewat pada tanggal pemeriksaan');
  const s1 = c.esaSertifikasiHtml('S1', 'P1');
  assert.match(teks(s1), /Lisensinya tercatat berakhir 9 Des 2026\. Tanyakan status perpanjangannya ke LSP sebelum mendaftar\./);
  const s10 = c.esaSertifikasiHtml('S10', 'P1');
  assert.match(teks(s10), /Lisensi tercatat berlaku sampai 21 Nov 2030\./);
  const jumlahPeringatan = (h) => (h.match(/class="sert-peringatan"/g) || []).length;
  assert.equal(jumlahPeringatan(s1), K.academy.S1.peran[0].sertifikasi.skema.filter((k) => k.lsp === 'teknik-listrik').length);
  // Sebelum tanggal itu, peringatan belum muncul.
  const dulu = muat([...DASAR, 'data/skema-sertifikasi.js', 'kurikulum-peran.js'], { tanggal: '2026-12-01T03:00:00Z' });
  assert.equal(jumlahPeringatan(dulu.esaSertifikasiHtml('S1', 'P1')), 0);
}
assert.equal(c.esaSertifikasiHtml('S1', 'F0'), '', 'tahap fondasi tanpa panel sertifikasi');
assert.equal(c.esaSertifikasiRingkas('S1', 'K1'), null);
// Peran tanpa skema apa pun selain penanda "belum ada": baris biasa, tidak bisa dibuka kosong.
assert.doesNotMatch(c.esaSertifikasiHtml('S2', 'P3'), /<div class="sert-badan"><\/div>/, 'tidak ada rincian kosong yang bisa dibuka');
console.log(`PASS kalimat : ${Object.values(K.academy).reduce((n, a) => n + a.peran.length, 0)} panel peran menyebut batasnya, tanpa janji lulus, lisensi lewat diberi peringatan`);

// ---------- 4. Muat belakangan ----------
{
  const b = muat([...DASAR, 'kurikulum-peran.js']);
  assert.equal(typeof b.ESA_SKEMA, 'undefined'); assert.equal(b.skripDiminta.length, 0, 'data skema tidak diminta saat halaman dimuat');
  assert(b.esaSertifikasiRingkas('S10', 'P1').meta, 'kartu ringkas tidak butuh data skema');
  assert.equal(b.skripDiminta.length, 0, 'kartu ringkas tidak memicu unduhan');
  let html = b.esaSertifikasiHtml('S10', 'P1');
  assert.equal(b.skripDiminta.length, 1); assert.match(b.skripDiminta[0].src, /^\/data\/skema-sertifikasi\.js\?v=\d+$/);
  assert.match(html, /Memuat daftar unit kompetensi…/); assert.match(html, /Electra bukan lembaga sertifikasi\./);
  b.esaSertifikasiHtml('S10', 'P1');
  assert.equal(b.skripDiminta.length, 1, 'tidak diminta dua kali');
  // Gagal: panel memberi tahu dan menawarkan coba lagi.
  b.skripDiminta[0].onerror();
  html = b.esaSertifikasiHtml('S10', 'P1');
  assert.match(html, /Daftar unit tidak bisa dimuat\./); assert.match(html, /esaSertifikasiUlang\(\)/);
  b.esaSertifikasiUlang();
  assert.equal(b.skripDiminta.length, 2, 'coba lagi meminta ulang');
  // Berhasil: unit tampil.
  vm.runInContext(baca('data/skema-sertifikasi.js'), b);
  b.skripDiminta[1].onload();
  html = b.esaSertifikasiHtml('S10', 'P1');
  assert.match(html, /class="sert-unit"/); assert.doesNotMatch(html, /Memuat daftar unit/);
  // Peran yang tidak menunjuk skema resmi tidak memicu unduhan sama sekali.
  const tanpaSid = Object.entries(K.academy).flatMap(([t, a]) => a.peran.filter((p) => !p.sertifikasi.skema.some((k) => k.sid || k.lsp)).map((p) => [t, p.id]))[0];
  const d = muat([...DASAR, 'kurikulum-peran.js']);
  d.esaSertifikasiHtml(...tanpaSid);
  assert.equal(d.skripDiminta.length, 0, `${tanpaSid.join(' ')}: tanpa skema resmi, tanpa unduhan`);
}
// Pemasangan di halaman.
{
  const html = baca('index.html');
  assert.doesNotMatch(html, /<script[^>]+skema-sertifikasi\.js/, 'data skema tidak dimuat lewat tag skrip di halaman');
  assert.match(html, /window\.esaSertifikasiRingkas\(trackId, a\.lvl\.id\)/);
  assert.match(html, /bagian: 'uji', judul: 'Sertifikasi'/);
  assert.match(html, /if \(card\.classList\.contains\('sert'\)\) return;/, 'panel sertifikasi tidak diberi gembok atau batang progres tingkat');
  assert.match(baca('academy-journey.js'), /uji: '<svg/);
  const sw = baca('sw.js');
  assert.doesNotMatch(sw, /skema-sertifikasi/, 'data skema tidak masuk daftar pra-muat service worker');
}
console.log('PASS muat    : daftar unit diminta saat panel dibuka, sekali; menunggu dan gagal ditangani; coba lagi bekerja');

// ---------- 5. Tampilan ----------
const ASAL = process.env.ESA_URL || process.env.BASE;
if (!ASAL) {
  console.log('LEWATI tampilan: setel ESA_URL untuk memeriksa di browser');
} else {
  const { chromium, devices } = await import('/opt/node22/lib/node_modules/playwright/index.mjs');
  const b = await chromium.launch();
  const UKURAN = [['desktop 1440×900', { viewport: { width: 1440, height: 900 } }], ['laptop 1280×720', { viewport: { width: 1280, height: 720 } }], ['iPhone 12', devices['iPhone 12']]];
  const KASUS = [['S10', 'P1'], ['S1', 'P1'], ['S6', 'L4'], ['S2', 'P3'], ['S12', 'P2'], ['S24', 'L4']];
  for (const [nama, ukuran] of UKURAN) {
    const ctx = await b.newContext({ ...ukuran, locale: 'id-ID' });
    await ctx.addInitScript(() => {
      try {
        const profil = { name: 'Uji Sertifikasi', email: 'uji@contoh.id', isPaid: true, authMethod: 'manual' };
        localStorage.setItem('esa_data_v1', JSON.stringify({ profile: profil, levels: {}, progress: {} }));
        localStorage.setItem('esa_logged_in_user', JSON.stringify({ name: profil.name, email: profil.email, loggedAt: Date.now(), provider: 'manual' }));
      } catch (e) {}
    });
    const p = await ctx.newPage();
    const galat = [], minta = [];
    p.on('pageerror', (e) => galat.push(e.message));
    p.on('request', (r) => { if (/skema-sertifikasi/.test(r.url())) minta.push(r.url()); });
    await p.goto(ASAL + '/', { waitUntil: 'load' });
    await p.waitForTimeout(800);
    await p.evaluate(() => openJalur('S1'));
    await p.waitForFunction(() => document.querySelector('#level-list .jl-panggung'), null, { timeout: 30000 });
    for (const [t, id] of KASUS) {
      await p.evaluate((t) => openJalur(t), t); await p.waitForTimeout(120);
      await p.evaluate((id) => esaJalurKe('bagian', { level: id }), id); await p.waitForTimeout(150);
      const k = await p.evaluate(() => {
        const pg = document.querySelector('.jl-panggung');
        return { bagian: [...document.querySelectorAll('.jl-kartu-bagian')].map((x) => x.dataset.bagian), bawah: Math.round(pg.getBoundingClientRect().bottom + scrollY), tinggi: innerHeight, luap: document.documentElement.scrollWidth - innerWidth,
          kartu: [...document.querySelectorAll('.jl-kartu-bagian')].map((x) => { const r = x.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height), x.scrollWidth - x.clientWidth]; }) };
      });
      assert.equal(k.bagian[k.bagian.length - 1], 'uji', `${nama} ${t} ${id}: kartu Sertifikasi di urutan terakhir`);
      assert(k.bawah <= k.tinggi, `${nama} ${t} ${id}: layar pilihan bagian muat satu layar (${k.bawah}px dari ${k.tinggi}px)`);
      assert(k.luap <= 0, `${nama} ${t} ${id}: tanpa geser samping di layar pilihan`);
      assert(k.kartu.every(([w, h, lebih]) => w >= 140 && h >= 60 && lebih <= 0), `${nama} ${t} ${id}: kartu cukup besar untuk disentuh ${JSON.stringify(k.kartu)}`);
      if (t === KASUS[0][0]) assert.equal(minta.length, 0, `${nama}: data skema belum diminta sebelum panel dibuka`);
      await p.click('.jl-kartu-bagian[data-bagian="uji"]');
      await p.waitForFunction(() => document.querySelector('.sert') && !/Memuat daftar unit/.test(document.querySelector('.sert').innerText), null, { timeout: 15000 });
      await p.waitForTimeout(150);   // penghias tingkat lama berjalan 50 ms sesudah render
      const s = await p.evaluate(() => {
        const el = document.querySelector('.sert');
        return { langkah: document.getElementById('level-list').dataset.langkah, luap: document.documentElement.scrollWidth - innerWidth, lebar: Math.round(el.getBoundingClientRect().width),
          unit: el.querySelectorAll('.sert-unit > li').length, modul: el.querySelectorAll('.sert-modul').length, hias: el.querySelectorAll('.esa-progress-bar, .esa-lock-overlay').length,
          aktif: (document.querySelector('.jl-sakelar .is-aktif, .jl-sakelar [aria-pressed="true"], .jl-sakelar [aria-current]') || {}).innerText || '',
          sakelar: [...document.querySelectorAll('.jl-sakelar button')].map((x) => x.innerText.trim()), bc: document.getElementById('jalur-breadcrumb').textContent.replace(/\s+/g, ' ').trim(),
          meluap: [...el.querySelectorAll('*')].filter((x) => x.getBoundingClientRect().right > innerWidth + 1).length };
      });
      assert.equal(s.langkah, 'materi'); assert(s.luap <= 0 && s.meluap === 0, `${nama} ${t} ${id}: panel tanpa geser samping (${s.luap}px, ${s.meluap} elemen)`);
      assert.equal(s.hias, 0, `${nama} ${t} ${id}: panel tidak diberi gembok atau batang progres tingkat`);
      assert.equal(s.sakelar[s.sakelar.length - 1], 'Sertifikasi'); assert.match(s.bc, /SERTIFIKASI$/i, s.bc);
      const harap = K.academy[t].peran.find((x) => x.id === id).sertifikasi.skema.filter((x) => x.sid).reduce((n, x) => n + D.skema[x.sid].unit.length, 0);
      assert.equal(s.unit, harap, `${nama} ${t} ${id}: ${harap} unit resmi tampil`);
    }
    assert.equal(minta.length, 1, `${nama}: data skema diminta tepat sekali`);
    // Tombol modul membuka modulnya.
    await p.evaluate(() => { openJalur('S10'); esaJalurKe('materi', { level: 'P1', bagian: 'uji' }); });
    await p.waitForSelector('.sert-modul');
    const kode = await p.evaluate(() => document.querySelector('.sert-modul .sert-modul-kode').innerText.trim());
    await p.click('.sert-modul');
    await p.waitForFunction(() => { const v = document.getElementById('view-modul'); return v && v.classList.contains('active'); }, null, { timeout: 15000 });
    const judul = await p.evaluate(() => document.getElementById('view-modul').innerText.slice(0, 600));
    assert(judul.includes(kode), `${nama}: tombol modul ${kode} membuka modul itu`);
    assert.equal(galat.length, 0, `${nama}: galat JavaScript: ${galat.slice(0, 2).join(' | ')}`);
    await ctx.close();
    console.log(`PASS tampilan: ${nama}: ${KASUS.length} peran, kartu dan panel Sertifikasi muat, tanpa geser samping, tanpa galat`);
  }
  await b.close();
}
console.log('\nSEMUA TES SERTIFIKASI LULUS');
