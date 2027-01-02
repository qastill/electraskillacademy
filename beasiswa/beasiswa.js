// Halaman /beasiswa/: kuis minat → data diri → poster engineer → syarat beasiswa.
// Foto dipotong dan poster disusun di peramban; foto tidak pernah dikirim.
import { KARIER, TANYA, AKUN, cocokkan } from '/lib/karier-beasiswa.js?v=1';
import { KARAKTER } from '/beasiswa/karakter.js?v=1';
import { gambarKartu } from '/beasiswa/kartu.js?v=1';

const $ = (s, a = document) => a.querySelector(s), $$ = (s, a = document) => [...a.querySelectorAll(s)];
const aman = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
const simpan = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const baca = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
const GOOGLE_ID = '110973101594-8apm9jols5m0g936ctt2h2foviu70iip.apps.googleusercontent.com';
const IG = AKUN.ig ? '@' + AKUN.ig : 'akun Instagram Electra Academy';
const CENTANG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="Selesai"><path d="M4 12.5l5.500 5.500L20 7"/></svg>';
const PESAN = {
  nama_kosong: 'Isi namamu dulu.', belum_setuju: 'Centang persetujuan dulu.', masuk_dulu: 'Sesi masukmu habis. Masuk lagi, ya.',
  email_sama: 'Email ini sudah terdaftar dengan penulisan lain.', ditutup: 'Pendaftaran beasiswa sudah ditutup.', terlalu_sering: 'Terlalu sering. Tunggu satu menit, lalu coba lagi.',
  tautan_ig: 'Tautan Instagram belum benar. Buka post-mu, pilih Salin tautan, lalu tempel di sini.', tautan_li: 'Tautan LinkedIn belum benar. Buka post-mu, pilih Salin tautan ke post, lalu tempel di sini.',
  post_sudah_dipakai: 'Post itu sudah dipakai orang lain. Pakai tautan post milikmu sendiri.', belum_siap: 'Pendaftaran beasiswa belum dibuka.'
};
const AJAK = { kode_tidak_ada: 'Kode temanmu tidak ditemukan. Periksa lagi kodenya.', kode_sendiri: 'Itu kodemu sendiri.', kode_lebih_baru: 'Postermu lebih dulu dibuat daripada milik temanmu, jadi kodenya tidak bisa dipakai.', perangkat_sama: 'Poster temanmu dibuat di perangkat ini juga. Kode teman berlaku kalau posternya dibuat di perangkat berbeda.' };
const pesan = (k) => PESAN[k] || 'Ada gangguan di server. Coba lagi sebentar.';

let info = { siap: false }, peserta = null;
let d = { jawab: {}, langkah: 0, ...(baca('esa_beasiswa_draf') || {}) };
delete d.foto; delete d.ai; delete d.geser;
let perangkat = baca('esa_beasiswa_alat');
if (!perangkat) { perangkat = crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now(); simpan('esa_beasiswa_alat', perangkat); }
const ajakUrl = (new URL(location.href).searchParams.get('ajak') || '').toUpperCase();
if (/^[A-Z0-9]{6}$/.test(ajakUrl)) d.ajak = ajakUrl;
const catat = () => simpan('esa_beasiswa_draf', d);
catat();

async function api(isi) {
  const r = await fetch('/api/beasiswa', isi ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(isi) } : undefined);
  const j = await r.json().catch(() => ({ ok: false, error: 'server' }));
  if (j.tiket) simpan('esa_beasiswa_tiket', j.tiket);
  if (j.error === 'masuk_dulu') { simpan('esa_beasiswa_tiket', null); peserta = null; }
  return j;
}
const kirim = (aksi, isi = {}) => api({ aksi, tiket: baca('esa_beasiswa_tiket'), ...isi });
const orang = (id) => `<svg viewBox="0 0 120 124" style="--w:${KARIER[id].w}" aria-hidden="true">${KARAKTER[id]}</svg>`;

/* ---------- langkah-langkah ---------- */
const kerja = $('#kerja');
function buka(gulir = true) {
  $('#pembuka').hidden = true; kerja.hidden = false; catat();
  if (d.langkah < TANYA.length) tanya(); else if (d.langkah === TANYA.length) hasilKuis(); else if (d.langkah === TANYA.length + 1) form(); else kartu();
  if (gulir) { scrollTo(0, 0); const h = $('h2', kerja); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
}
const pindah = (n) => { d.langkah = n; buka(); };
const maju = () => '<div class="maju" aria-hidden="true">' + [0, 1, 2, 3, 4].map((i) => `<i class="${i <= d.langkah ? 'y' : ''}"></i>`).join('') + '</div>';

function tanya() {
  const q = TANYA[d.langkah], p = d.jawab[q.id] = d.jawab[q.id] || [];
  kerja.innerHTML = `<div class="kotak">${maju()}<h2>${q.judul}</h2><p class="ket">${q.ket}</p><div class="pilihan">${q.pilih.map(([id, t]) => `<button type="button" data-p="${id}" aria-pressed="${p.includes(id)}">${t}</button>`).join('')}</div>
    <div class="navi"><button class="kedua" type="button" data-mundur>Kembali</button><button class="utama" type="button" data-lanjut ${p.length ? '' : 'disabled'}>Lanjut</button></div></div>`;
  $$('[data-p]', kerja).forEach((b) => b.onclick = () => {
    const i = p.indexOf(b.dataset.p);
    if (i >= 0) p.splice(i, 1); else { if (p.length >= q.maks) p.shift(); p.push(b.dataset.p); }
    $$('[data-p]', kerja).forEach((x) => x.setAttribute('aria-pressed', p.includes(x.dataset.p)));
    $('[data-lanjut]', kerja).disabled = !p.length; delete d.academy; catat();
  });
  $('[data-mundur]', kerja).onclick = () => d.langkah ? pindah(d.langkah - 1) : (kerja.hidden = true, $('#pembuka').hidden = false);
  $('[data-lanjut]', kerja).onclick = () => pindah(d.langkah + 1);
}

function hasilKuis() {
  const tiga = cocokkan(d.jawab); d.academy = d.academy || tiga[0];
  const daftar = tiga.includes(d.academy) ? tiga : [d.academy, ...tiga.slice(0, 2)];
  kerja.innerHTML = `<div class="kotak">${maju()}<h2>Kamu cocok jadi ${KARIER[daftar[0]].g}</h2><p class="ket">Ini tiga bidang yang paling dekat dengan jawabanmu. Pilih satu untuk postermu.</p>
    <div class="bidang">${daftar.map((id) => `<button type="button" data-a="${id}" aria-pressed="${id === d.academy}">${orang(id)}<b>${KARIER[id].g}</b><span>${KARIER[id].a}</span></button>`).join('')}</div>
    <div class="medan"><label for="lain">Ada bidang lain yang kamu mau?</label><select id="lain"><option value="">Lihat 24 bidang</option>${Object.entries(KARIER).map(([id, x]) => `<option value="${id}">${aman(x.g)}</option>`).join('')}</select></div>
    <div class="navi"><button class="kedua" type="button" data-mundur>Kembali</button><button class="utama" type="button" data-lanjut>Pakai bidang ini</button></div></div>`;
  $$('[data-a]', kerja).forEach((b) => b.onclick = () => { d.academy = b.dataset.a; catat(); $$('[data-a]', kerja).forEach((x) => x.setAttribute('aria-pressed', x === b)); });
  $('#lain').onchange = (e) => { if (e.target.value) { d.academy = e.target.value; buka(false); } };
  $('[data-mundur]', kerja).onclick = () => pindah(d.langkah - 1);
  $('[data-lanjut]', kerja).onclick = () => pindah(d.langkah + 1);
}

function form() {
  kerja.innerHTML = `<form class="kotak" novalidate>${maju()}<h2>Siapa nama di postermu?</h2>
    <div class="medan"><label for="nama">Nama</label><input id="nama" type="text" maxlength="24" autocomplete="name" value="${aman(d.nama)}"></div>
    <div class="medan"><label for="tempat">Nanti kamu ingin kerja di mana?</label><input id="tempat" type="text" maxlength="40" value="${aman(d.kerja)}" placeholder="Contoh: perusahaan energi surya"><small>Boleh nama perusahaan impianmu. Di poster tertulis sebagai cita-cita.</small></div>
    <div class="medan"><b>Fotomu</b><div class="foto"><img id="lihat" alt="Foto pilihanmu" src="${d.kepala ? d.kepala.src : ''}" ${d.kepala ? '' : 'hidden'}><input id="foto" type="file" accept="image/*"><label class="kedua" for="foto">${d.kepala ? 'Ganti foto' : 'Pilih foto'}</label></div><small>Menghadap kamera, wajah terlihat jelas. Foto diproses di perangkatmu dan tidak dikirim ke mana pun. Tanpa foto juga boleh.</small></div>
    <div class="dua"><div class="medan"><label for="umur">Umurmu</label><select id="umur"><option value="">Pilih</option><option value="dewasa">18 tahun ke atas</option><option value="muda">Di bawah 18, sudah diizinkan orang tua</option></select></div>
    <div class="medan"><label for="ajak">Kode teman (kalau ada)</label><input id="ajak" type="text" maxlength="6" autocapitalize="characters" autocomplete="off" value="${aman(d.ajak)}"></div></div>
    <label class="centang"><input id="setuju" type="checkbox" ${d.setuju ? 'checked' : ''}><span>Saya setuju nama, email, bidang, dan tempat kerja impian saya disimpan untuk program beasiswa ini.</span></label>
    <p class="pesan" role="alert"></p>
    <div class="navi"><button class="kedua" type="button" data-mundur>Kembali</button><button class="utama">Lihat hasilku</button></div></form>`;
  $('#umur').value = d.umur || '';
  const galat = $('.pesan', kerja);
  const isi = () => { d.nama = $('#nama').value.trim(); d.kerja = $('#tempat').value.trim(); d.umur = $('#umur').value; d.ajak = $('#ajak').value.trim().toUpperCase(); d.setuju = $('#setuju').checked; catat(); };
  $('#foto').onchange = async (e) => {
    const b = e.target.files[0]; if (!b) return;
    const label = $('.foto label'), lanjut = $('form .utama'); galat.className = 'pesan ok'; galat.textContent = 'Memotong fotomu di perangkat ini. Pertama kali bisa agak lama.'; lanjut.disabled = true;
    try {
      const k = await (await import('/beasiswa/kepala.js?v=1')).potongKepala(b);
      galat.className = 'pesan'; galat.textContent = k ? '' : 'Wajahnya belum terlihat jelas. Coba foto lain yang lebih dekat dan terang.';
      if (k) { d.kepala = k; d.besar = 100; d.naik = 50; $('#lihat').src = k.src; $('#lihat').hidden = false; label.textContent = 'Ganti foto'; catat(); }
    } catch (x) { galat.className = 'pesan'; galat.textContent = 'Foto belum bisa diproses. Periksa koneksi internet, atau coba berkas JPG lain.'; }
    lanjut.disabled = false; e.target.value = '';
  };
  $('[data-mundur]', kerja).onclick = () => { isi(); pindah(d.langkah - 1); };
  $('form', kerja).onsubmit = (e) => {
    e.preventDefault(); isi();
    const salah = d.nama.length < 2 ? ['nama', PESAN.nama_kosong] : !d.umur ? ['umur', 'Pilih umurmu dulu.'] : d.ajak && !/^[A-Z0-9]{6}$/.test(d.ajak) ? ['ajak', 'Kode teman terdiri dari 6 huruf atau angka.'] : !d.setuju ? ['setuju', PESAN.belum_setuju] : null;
    if (salah) { galat.textContent = salah[1]; $('#' + salah[0]).focus(); return; }
    pindah(d.langkah + 1); if (baca('esa_beasiswa_tiket') && info.siap) daftarkan();
  };
}

/* ---------- kartu dan beasiswa ---------- */
const link = () => location.origin + '/beasiswa/' + (peserta?.kode ? '?ajak=' + peserta.kode : '');
const caption = () => `Ternyata aku cocok jadi ${KARIER[d.academy].g}.\nKalau kamu, engineer apa? Cari tahu gratis di ${link()}${peserta?.kode ? ` (kode teman: ${peserta.kode})` : ''}\n\n${AKUN.ig ? '@' + AKUN.ig + ' ' : ''}#EngineerApaKamu #ElectraAcademy`;
const lukis = () => gambarKartu($('#kanvas'), { ...d, kode: peserta?.kode, dibuka: info.siap, karier: KARIER[d.academy] });
const berkasKartu = () => new Promise((ok) => $('#kanvas').toBlob((b) => ok(new File([b], 'engineer-apa-kamu.jpg', { type: 'image/jpeg' })), 'image/jpeg', 0.94));
async function salin(teks, tombol) {
  const asli = tombol.textContent;
  try { await navigator.clipboard.writeText(teks); tombol.textContent = 'Tersalin'; } catch (e) { prompt('Salin teks ini:', teks); }
  setTimeout(() => { tombol.textContent = asli; }, 1600);
}

function kartu() {
  kerja.innerHTML = `<div class="hasil"><div class="kartu"><canvas id="kanvas" width="1080" height="1350" role="img" aria-label="Poster ${aman(d.nama)} sebagai ${aman(KARIER[d.academy].g)}"></canvas>
    ${d.kepala ? `<div class="geser"><label>Ukuran kepala<input data-g="besar" type="range" min="75" max="130" value="${d.besar ?? 100}"></label><label>Naik turun<input data-g="naik" type="range" min="20" max="80" value="${d.naik ?? 50}"></label></div>` : ''}
    <div class="aksi"><button class="utama" type="button" id="unduh">Unduh gambar</button><button class="kedua" type="button" id="bagi" hidden>Bagikan</button><button class="kedua" type="button" id="ubah">Ubah isi</button></div></div><div class="rencana" id="rencana"></div></div>`;
  $('#unduh').onclick = async () => { const a = document.createElement('a'); a.href = URL.createObjectURL(await berkasKartu()); a.download = 'engineer-apa-kamu.jpg'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };
  if (navigator.canShare && navigator.canShare({ files: [new File([''], 'a.jpg', { type: 'image/jpeg' })] })) {
    $('#bagi').hidden = false; $('#bagi').onclick = async () => { try { await navigator.share({ files: [await berkasKartu()], text: caption() }); } catch (e) {} };
  }
  $('#ubah').onclick = () => pindah(TANYA.length + 1);
  $$('[data-g]', kerja).forEach((g) => g.oninput = () => { d[g.dataset.g] = +g.value; catat(); lukis(); });
  lukis(); rencana();
}

function rencana(catatan = '', baik = false) {
  const w = $('#rencana'); if (!w) return;
  const pesanHtml = `<p class="pesan${baik ? ' ok' : ''}" role="status">${aman(catatan)}</p>`, x = KARIER[d.academy];
  const kepala = `<h2>${aman(d.nama.split(' ')[0])}, kamu cocok jadi ${aman(x.g)}</h2><p class="ket">${x.a}</p>`;
  if (!info.siap) { w.innerHTML = kepala + '<div class="langkah"><h3>Beasiswanya segera dibuka</h3><p>Postermu sudah bisa diunduh dan dibagikan. Cek lagi halaman ini untuk ikut 100 beasiswa.</p></div>'; return; }
  if (!peserta?.ada) {
    w.innerHTML = kepala + `<div class="langkah"><h3>Ikut 100 beasiswa</h3><p>Masuk sekali saja. Kamu akan dapat kode untuk mengajak teman.</p><div id="g-masuk"></div>
      <div class="aksi" style="margin-top:12px"><button class="kedua" type="button" id="li-masuk">Masuk dengan LinkedIn</button></div>
      <div class="medan"><label for="surel">Atau kirim tautan masuk ke email</label><div class="tautan"><input id="surel" type="email" autocomplete="email"><button class="kedua" type="button" id="surel-kirim">Kirim</button></div></div>${pesanHtml}</div>`;
    tombolGoogle(); $('#li-masuk').onclick = () => lewatSupabase('linkedin_oidc'); $('#surel-kirim').onclick = () => lewatSupabase('email', $('#surel').value.trim()); return;
  }
  const p = peserta, kd = p.keadaan, teman = p.teman || [], sudahPost = p.post_ig && p.post_li;
  if (kd === 'dicabut') { w.innerHTML = kepala + '<div class="langkah"><h3>Beasiswamu dicabut</h3><p>Kalau menurutmu ini keliru, hubungi <a href="https://wa.me/6285121532407" target="_blank" rel="noopener">admin lewat WhatsApp</a>.</p></div>'; return; }
  const akhir = kd === 'aktif' ? `<div class="menang"><h3>Beasiswamu aktif</h3><p>Semua video dan praktik Electra terbuka selamanya untuk ${aman(p.email)}. Masuk di beranda dengan email yang sama.</p><a class="utama" href="/">Mulai belajar</a></div>`
    : kd === 'sudah_punya_akses' ? '<div class="langkah"><h3>Kamu sudah punya akses penuh</h3><p>Beasiswanya kami simpan untuk orang lain. Postermu tetap bisa dibagikan.</p></div>'
    : kd === 'kuota_habis' ? '<div class="langkah"><h3>100 beasiswa sudah habis</h3><p>Terima kasih sudah ikut. Postermu tetap milikmu dan bisa dibagikan.</p></div>' : '';
  const syarat = kd === 'berjalan' ? `<form class="langkah" id="post"><h3>${sudahPost ? CENTANG : ''}Post di Instagram dan LinkedIn</h3><p>Unduh gambarmu, post di keduanya, dan tandai ${aman(IG)}. Ajak temanmu di caption.</p>
      <div class="aksi"><button class="kedua" type="button" id="cap">Salin caption</button></div>
      <div class="medan"><label for="ig">Tautan post Instagram</label><input id="ig" type="url" value="${aman(p.post_ig)}" placeholder="https://www.instagram.com/p/…"></div>
      <div class="medan"><label for="li">Tautan post LinkedIn</label><input id="li" type="url" value="${aman(p.post_li)}" placeholder="https://www.linkedin.com/posts/…"></div>
      <div class="aksi" style="margin-top:14px"><button class="utama">${sudahPost ? 'Perbarui tautan' : 'Klaim beasiswa'}</button></div></form>` : '';
  const ajakan = `<div class="langkah"><h3>${teman.length ? CENTANG : ''}Ajak satu teman</h3><p>${teman.length ? 'Sudah bergabung: ' + teman.map(aman).join(', ') + '.' : 'Temanmu cukup membuat posternya lewat tautan ini dari perangkatnya sendiri.'}</p>
      <div class="tautan"><input readonly aria-label="Tautan ajakanmu" value="${aman(link())}"><button class="kedua" type="button" id="sal">Salin</button></div>
      <p style="margin:12px 0 0">Kodemu <b>${aman(p.kode)}</b>. <a href="https://wa.me/?text=${encodeURIComponent(caption())}" target="_blank" rel="noopener">Kirim lewat WhatsApp</a></p></div>`;
  w.innerHTML = kepala + akhir + pesanHtml + syarat + ajakan;
  $('#sal').onclick = (e) => salin(link(), e.target);
  if ($('#cap')) $('#cap').onclick = (e) => salin(caption(), e.target);
  if ($('#post')) $('#post').onsubmit = async (e) => {
    e.preventDefault(); const t = $('#post .utama'); t.disabled = true;
    const j = await kirim('klaim', { ig: $('#ig').value, li: $('#li').value });
    if (!j.ok) { t.disabled = false; $('#rencana .pesan').className = 'pesan'; $('#rencana .pesan').textContent = pesan(j.error); $('#rencana .pesan').scrollIntoView({ block: 'center' }); return; }
    peserta = j; rencana(j.hasil === 'belum_ada_teman' ? 'Tautan post tersimpan. Tinggal menunggu satu temanmu membuat posternya.' : j.hasil === 'ditangguhkan' ? 'Akunmu sedang ditangguhkan. Hubungi admin.' : '', true);
  };
}

async function daftarkan(bukti = {}) {
  const j = await kirim('daftar', { nama: d.nama, academy: d.academy, kerja: d.kerja, dewasa: d.umur === 'dewasa', setuju: d.setuju, ajak: d.ajak, perangkat, ...bukti });
  if (!j.ok) return rencana(pesan(j.error));
  peserta = j; if (j.ajak === 'tercatat') d.ajak = ''; catat();
  lukis(); rencana(AJAK[j.ajak] || '');
}

/* ---------- masuk ---------- */
const muat = (src) => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); });
async function tombolGoogle() {
  try {
    if (!window.google?.accounts) await muat('https://accounts.google.com/gsi/client');
    google.accounts.id.initialize({ client_id: GOOGLE_ID, callback: (r) => { simpan('esa_beasiswa_tiket', null); daftarkan({ google: r.credential, tiket: undefined }); } });
    if ($('#g-masuk')) google.accounts.id.renderButton($('#g-masuk'), { theme: 'filled_blue', size: 'large', text: 'continue_with', locale: 'id', width: 280 });
  } catch (e) { if ($('#g-masuk')) $('#g-masuk').hidden = true; }
}
async function supabase() {
  if (!window.supabase) await muat('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2');
  return window.__sbBea ||= window.supabase.createClient(ESA_SUPABASE.url, ESA_SUPABASE.anonKey, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false, flowType: 'pkce' } });
}
// Alamat kembali yang diizinkan Supabase hanya beranda, jadi beranda yang
// menyelesaikan proses masuk lalu mengantar balik ke sini (kunci esa_kembali).
async function lewatSupabase(cara, surel) {
  const galat = $('#rencana .pesan'); galat.className = 'pesan';
  if (cara === 'email' && !/^\S+@\S+\.\S+$/.test(surel)) { galat.textContent = 'Tulis emailmu dengan lengkap.'; return; }
  try {
    simpan('esa_kembali', { ke: '/beasiswa/', pada: Date.now() });
    const sb = await supabase(), tuju = location.origin + '/';
    const r = cara === 'email' ? await sb.auth.signInWithOtp({ email: surel, options: { emailRedirectTo: tuju, shouldCreateUser: true } }) : await sb.auth.signInWithOAuth({ provider: cara, options: { redirectTo: tuju } });
    if (r.error) throw r.error;
    if (cara === 'email') { galat.className = 'pesan ok'; galat.textContent = 'Tautan masuk sudah dikirim. Buka emailmu di perangkat ini.'; }
  } catch (e) { galat.textContent = 'Belum berhasil masuk. Coba cara lain.'; }
}

/* ---------- mulai ---------- */
$$('[data-ig]').forEach((e) => { e.textContent = IG; });
if (d.ajak) { $('#diajak').hidden = false; $('#diajak').textContent = 'Kamu diajak teman. Kodenya sudah kami pasang.'; }
$('#mulai').onclick = () => { if (d.langkah > TANYA.length + 2) d.langkah = 0; buka(); };
if (d.langkah > TANYA.length + 1 && KARIER[d.academy] && d.nama) buka(false);

(async () => {
  try { info = await api(); } catch (e) {}
  if (info.siap && info.kuota) { $('#sisa').hidden = false; $('#sisa').innerHTML = `Sisa beasiswa <b>${+info.sisa}</b> dari ${+info.kuota}`; }
  const diKartu = () => !kerja.hidden && $('#rencana');
  if (info.siap) {
    if (baca('esa_beasiswa_tiket')) { const j = await kirim('status'); if (j.ok) peserta = j; }
    else if (Object.keys(localStorage).some((k) => /^sb-.*-auth-token$/.test(k))) {
      try { const s = (await (await supabase()).auth.getSession()).data.session; if (s && diKartu() && d.setuju) { await daftarkan({ sesi: s.access_token }); return; } } catch (e) {}
    }
    if (peserta?.ada && !(d.nama && d.academy && d.langkah > TANYA.length + 1)) { Object.assign(d, { nama: peserta.nama, academy: peserta.academy, kerja: peserta.kerja || '', umur: peserta.dewasa ? 'dewasa' : 'muda', setuju: true, langkah: TANYA.length + 2 }); buka(false); return; }
  }
  if (diKartu()) { lukis(); rencana(); }
})();
// Teman selesai membuat poster → keadaan diperbarui saat halaman dibuka lagi.
document.addEventListener('visibilitychange', async () => {
  if (document.hidden || !peserta?.ada || peserta.keadaan !== 'berjalan' || !$('#rencana') || $('#rencana').contains(document.activeElement)) return;
  const j = await kirim('status'); if (j.ok && (j.keadaan !== peserta.keadaan || j.teman.length !== peserta.teman.length)) { peserta = j; rencana(); }
});
