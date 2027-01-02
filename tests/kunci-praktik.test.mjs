/* Praktik terkunci sama seperti video teori: harus masuk akun DAN akses penuh aktif.
   - Tanpa browser: setiap berkas lab (yang memuat lab-tanam.js atau dibingkai
     SIMULATORS) dan video.html memasang kunci-akses.js sebelum skrip lain; semua
     pembuka praktik memanggil esaRequireAccess(); tidak ada teks "lab gratis".
   - Dengan ESA_URL: tamu, sudah masuk tapi belum bayar, sudah bayar, sudah keluar
     akun, akun lain di peramban yang sama, langganan habis, dan akun ditangguhkan
     mencoba membuka praktik dari situs maupun langsung lewat alamat berkasnya. */
import { readFileSync, readdirSync } from 'node:fs';
const baca = (f) => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
let gagal = 0, jumlah = 0;
const cek = (ok, apa, info = '') => { jumlah++; if (!ok) { gagal++; console.error('GAGAL: ' + apa, info); } };

const idx = baca('index.html');
const PETA = new Set(['peta-dunia.html']); // halaman peta publik, bukan lab
const berkas = new Set(readdirSync(new URL('..', import.meta.url)).filter((f) => f.endsWith('.html') && /src="\/lab-tanam\.js/.test(baca(f))));
for (const m of idx.matchAll(/embed: '([a-z0-9-]+\.html)/g)) if (!PETA.has(m[1])) berkas.add(m[1]);
for (const m of baca('praktik-katalog.js').matchAll(/url: '([a-z0-9-]+\.html)/g)) berkas.add(m[1]);
cek(berkas.size >= 15, 'semua berkas lab ditemukan', [...berkas]);
for (const f of [...berkas, 'video.html']) {
  const s = baca(f), skrip = [...s.matchAll(/<script(?![^>]*(?:ld\+json|importmap))[^>]*>/g)].map((m) => m[0]);
  cek(/src="\/kunci-akses\.js\?v=\d+"><?/.test(skrip[0]) && !/data-manual/.test(skrip[0]), `${f} memasang kunci sebagai skrip pertama`, skrip[0]);
  cek(!/esa-sim-gate/.test(s), `${f} tidak punya gerbang lama kedua`);
}
const e3 = baca('electrasim3d.html');
cek(/kunci-akses\.js\?v=\d+" data-manual/.test(e3) && /function allowed\(\)\{ return !!\(window\.ESA_AKSES/.test(e3), 'ElectraSim 3D memakai aturan yang sama');
for (const f of ['openSimulator', 'openVirtualLab', 'openCalculator', 'openExternalSim']) {
  const i = idx.indexOf(`function ${f}(`), isi = idx.slice(i, idx.indexOf('\n}\n', i));
  const a = isi.indexOf('esaRequireAccess()'), b = isi.search(/innerHTML = [`'<]/);
  cek(i > 0 && a > 0 && (b < 0 || a < b), `${f} memeriksa akses sebelum merakit lab`);
}
cek(/if \(!window\.esaRequireAccess\(\)\) return false;/.test(baca('praktik-katalog.js')), 'katalog praktik memeriksa akses');
cek(!/esaIsFreeLab|Level 1 Gratis|Hanya video yang butuh/.test(idx), 'tidak ada lagi sisa aturan lab gratis di beranda');
cek(!/tanpa masuk|sudahMasuk/.test(baca('bengkel/ui.js')), 'Bengkel tidak lagi punya aturan masuk sendiri');

if (process.env.ESA_URL) {
  const U = process.env.ESA_URL;
  const pw = await import('playwright').catch(() => import('/opt/node22/lib/node_modules/playwright/index.js'));
  const { chromium } = pw.chromium ? pw : pw.default;
  const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
  const akun = (email) => ({ name: 'Uji Kunci', email, loggedAt: 1, provider: 'manual' });
  const profil = (x = {}) => ({ name: 'Uji Kunci', email: 'uji@contoh.id', phone: '081234567890', authMethod: 'manual', ...x });
  const ORANG = {
    tamu: [null, null, false],
    belumBayar: [akun('uji@contoh.id'), profil(), false],
    sudahBayar: [akun('uji@contoh.id'), profil({ isPaid: true }), true],
    sudahKeluar: [null, profil({ isPaid: true }), false],
    akunLain: [akun('lain@contoh.id'), profil({ isPaid: true }), false],
    habis: [akun('uji@contoh.id'), profil({ isPaid: true, subscriptionExpiresAt: '2020-01-01T00:00:00Z' }), false],
    ditangguhkan: [akun('uji@contoh.id'), profil({ isPaid: true, isBanned: true }), false],
  };
  const buka = async (nama, o = {}) => {
    const [u, p] = ORANG[nama], c = await b.newContext({ viewport: { width: 1280, height: 800 }, serviceWorkers: 'block', ...o });
    await c.addInitScript(([u, p]) => { try { if (u) localStorage.esa_logged_in_user = JSON.stringify(u); if (p) localStorage.esa_data_v1 = JSON.stringify({ profile: p, levels: {}, modules: {} }); } catch (e) {} }, [u, p]);
    const h = await c.newPage(); h.setDefaultTimeout(20000); return [c, h];
  };
  const terkunci = (h) => h.evaluate(() => {
    const k = document.getElementById('esa-kunci');
    return !!k && document.body.inert && getComputedStyle(document.body).visibility === 'hidden' && k.contains(document.elementFromPoint(innerWidth / 2, innerHeight / 2));
  });

  const situs = async (nama) => {
    const boleh = ORANG[nama][2], [c, h] = await buka(nama);
    await h.goto(U + '/index.html', { waitUntil: 'domcontentloaded' });
    await h.waitForFunction(() => window.ESA_PRAKTIK && window.esaShowAuthModal && window.esaIsMemberActive);
    const r = await h.evaluate(() => {
      const aktif = () => document.getElementById('sim-modal').classList.contains('active'), hasil = {};
      const coba = { openSimulator: () => openSimulator('bengkel-motor'), papanWiring: () => openSimulator(SIMULATORS.find((s) => s.working && /^wlab/.test(s.embed)).id), openVirtualLab: () => openVirtualLab(VIRTUAL_LABS[0].lab), openCalculator: () => openCalculator(CALCULATORS[0].id),
        volta: () => esaPraktikBuka('volta-rumah'), electrasim: () => esaPraktikBuka(ESA_PRAKTIK.semuaItem().find((x) => x.src === 'es').kode), openExternalSim: () => openExternalSim() };
      for (const k in coba) {
        coba[k]();
        hasil[k] = [aktif(), !!document.querySelector('#sim-modal-content iframe, #sim-modal-content .sim-lab-board, #sim-modal-content .sim-page-loading, #sim-modal-content > *'),
          !!document.getElementById('esa-auth-modal'), !!document.getElementById('esa-activation-modal')];
        if (aktif()) _esaSimTutup();
        document.getElementById('esa-auth-modal')?.remove(); document.getElementById('esa-activation-modal')?.remove();
      }
      return { hasil, gembok: document.documentElement.classList.contains('esa-belum-akses'), video: esaModuleLocked('3G.07', 'x'), masuk: !!localStorage.esa_logged_in_user };
    });
    for (const [k, [aktif, isi, login, bayar]] of Object.entries(r.hasil)) {
      if (boleh) cek(aktif && isi && !login && !bayar, `${nama}: ${k} terbuka`, JSON.stringify([aktif, isi, login, bayar]));
      else cek(!aktif && !isi && (r.masuk ? bayar && !login : login && !bayar), `${nama}: ${k} terkunci dan diarahkan ${r.masuk ? 'bayar' : 'masuk'}`, JSON.stringify([aktif, isi, login, bayar]));
    }
    cek(r.gembok === !boleh, `${nama}: tanda gembok kartu sesuai`);
    cek(r.video === !boleh, `${nama}: video teori dan praktik memakai aturan yang sama`);
    await c.close();
    // Tautan #praktik/<kode> dan #akses
    const [c2, h2] = await buka(nama);
    await h2.goto(U + '/index.html#praktik/volta-rumah', { waitUntil: 'load' }); await h2.waitForTimeout(600);
    const t = await h2.evaluate(() => [document.getElementById('sim-modal').classList.contains('active'), !!(document.getElementById('esa-auth-modal') || document.getElementById('esa-activation-modal')), location.hash]);
    cek(boleh ? t[0] && !t[1] : !t[0] && t[1] && t[2] === '', `${nama}: tautan #praktik/… ${boleh ? 'terbuka' : 'terkunci'}`, JSON.stringify(t));
    if (!boleh) {
      await h2.goto('about:blank'); await h2.goto(U + '/index.html#akses', { waitUntil: 'load' }); await h2.waitForTimeout(400);
      cek(await h2.evaluate(() => !!(document.getElementById('esa-auth-modal') || document.getElementById('esa-activation-modal')) && location.hash === ''), `${nama}: #akses membuka ajakan masuk/bayar`);
    }
    await c2.close();
  };
  const langsung = async (nama, daftar) => {
    const [c, h] = await buka(nama);
    for (const f of daftar) {
      await h.goto(`${U}/${f}`, { waitUntil: 'domcontentloaded' });
      cek(await terkunci(h) === !ORANG[nama][2], `${nama}: /${f} langsung ${ORANG[nama][2] ? 'terbuka' : 'terkunci'}`);
    }
    await c.close();
  };
  const SEMUA = [...berkas, 'video.html?kode=3G.07'], SATU = ['wlab.html?lab=dol-control', 'video.html?kode=3G.07'];
  const papanKetik = async () => { // spasi memutar video; di balik kunci tidak boleh berbunyi
    const [c, h] = await buka('tamu');
    await h.goto(`${U}/video.html?kode=3G.07`, { waitUntil: 'load' });
    let suara = 0; h.on('request', (q) => { if (/\.mp3/.test(q.url())) suara++; });
    await h.evaluate(() => { window.__main = 0; const a = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { window.__main++; return a.call(this); }; });
    for (const k of ['Space', 'Tab', 'Space', 'Escape']) await h.keyboard.press(k);
    await h.waitForTimeout(300);
    if (/video\.html/.test(h.url())) cek(await h.evaluate(() => window.__main) === 0 && await terkunci(h), 'papan ketik tidak memutar video di balik kunci');
    else cek(true, '');
    await c.close();
  };
  const tabLain = async () => { // bayar di tab lain → lab yang menunggu ikut terbuka
    const [c, h] = await buka('tamu'); await h.goto(`${U}/wlab.html`, { waitUntil: 'load' });
    const l = await c.newPage(); await l.goto(`${U}/robots.txt`);
    const [u, p] = ORANG.sudahBayar;
    await l.evaluate(([u, p]) => { localStorage.esa_logged_in_user = JSON.stringify(u); localStorage.esa_data_v1 = JSON.stringify({ profile: p }); }, [u, p]);
    await h.waitForFunction(() => !document.getElementById('esa-kunci')).catch(() => {});
    cek(!(await terkunci(h)), 'lab terbuka sendiri setelah akses aktif di tab lain');
    await c.close();
  };
  const gantiAkun = async () => { // masuk dengan akun Google lain di perangkat yang akun lamanya sudah bayar
    const [c, h] = await buka('sudahKeluar');
    await h.route(/accounts\.google\.com/, (r) => r.abort());
    await h.route(/\/api\//, (r) => r.fulfill({ status: 503, body: '' })); // server tidak menjawab: status lama tetap tidak boleh ikut
    await h.addInitScript(() => { const k = () => {}; window.google = { accounts: { id: { initialize: (o) => { window.__masuk = o.callback; }, renderButton: k, prompt: k, disableAutoSelect: k, cancel: k } } }; });
    h.on('dialog', (d) => d.accept());
    await h.goto(U + '/index.html', { waitUntil: 'domcontentloaded' });
    await h.waitForFunction(() => window.esaShowAuthModal && window.esaIsMemberActive);
    await h.evaluate(() => esaShowAuthModal()); await h.waitForFunction(() => window.__masuk);
    const r = await h.evaluate(() => {
      const b = (o) => btoa(JSON.stringify(o)).replace(/=+$/, '');
      __masuk({ credential: [b({ alg: 'none' }), b({ email: 'baru@contoh.id', name: 'Akun Baru', sub: '1' }), 'x'].join('.') });
      const p = JSON.parse(localStorage.esa_data_v1).profile;
      return [p.email, p.isPaid === true, esaContentUnlocked(), document.documentElement.classList.contains('esa-belum-akses')];
    });
    cek(r.join() === 'baru@contoh.id,false,false,true', 'ganti akun di perangkat yang sama tidak mewarisi status bayar', JSON.stringify(r));
    await c.close();
  };
  const tugas = [() => langsung('tamu', SEMUA), () => langsung('sudahBayar', SEMUA), ...Object.keys(ORANG).map((n) => () => situs(n)),
    ...['belumBayar', 'sudahKeluar', 'akunLain', 'habis', 'ditangguhkan'].map((n) => () => langsung(n, SATU)), papanKetik, tabLain, gantiAkun];
  await Promise.all([0, 1, 2].map(async () => { while (tugas.length) { const t = tugas.shift(); await t().catch((e) => cek(false, 'galat ' + String(t), e.message)); } }));
  await b.close();
}
console.log(gagal ? `${gagal} dari ${jumlah} pemeriksaan gagal` : `OK: ${jumlah} pemeriksaan lulus`);
process.exit(gagal ? 1 : 0);
