/* Katalog Praktik per materi (praktik-katalog.js).
   Jalankan: node tests/praktik-katalog.test.mjs
   Tanpa browser: tiap kode latihan merujuk sumber yang ada (skenario
   VoltaSim, simulator ElectraSim, lab di SIMULATORS, Virtual Labs), semua
   skenario VoltaSim dan simulator ElectraSim masuk katalog, tidak ada latihan
   dobel, ElectraSim bebas nama merek perangkat lunak komersial, dan
   wiring.html / electrasim.html punya tautan langsung per latihan.
   Dengan ESA_URL=http://127.0.0.1:8080 ikut membuka katalog di browser: semua
   lab yang bisa dipakai di SIMULATORS dan semua Virtual Labs ada di katalog,
   materi bisa dibuka dan ditutup, pencarian jalan, kartu VoltaSim membuka
   satu skenario, kartu ElectraSim membuka satu simulator tanpa hub dan tanpa
   gerbang, tautan #praktik/<kode> langsung membuka latihannya, dan tampilan
   HP tidak menggeser ke samping. */
import { sebagaiMember } from './bantu-akses.mjs';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
let gagal = 0, lulus = 0;
const cek = (ok, pesan) => { if (ok) lulus++; else { gagal++; console.error('✗ ' + pesan); } };
const baca = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');

const html = baca('index.html');
const wiring = baca('wiring.html');
const es = baca('electrasim.html');
const kode = baca('praktik-katalog.js');

// Muat data katalog tanpa browser.
const win = {};
vm.runInNewContext(kode, { window: win, document: { getElementById: () => null } });
const P = win.ESA_PRAKTIK;
cek(P && Array.isArray(P.RUMPUN) && P.RUMPUN.length === 4, 'ESA_PRAKTIK berisi 4 rumpun materi');

const semuaKode = [];
for (const r of P.RUMPUN) for (const t of r.topik) {
  cek(t.item.length > 0, `materi ${t.id} punya latihan`);
  cek(t.item.includes(t.sampul), `materi ${t.id} memakai sampul salah satu latihannya (${t.sampul})`);
  semuaKode.push(...t.item);
}
const sampulTopik = P.RUMPUN.flatMap((r) => r.topik.map((t) => t.sampul));
cek(new Set(sampulTopik).size === sampulTopik.length, 'tidak ada dua materi dengan sampul yang sama');
const dobel = semuaKode.filter((k, i) => semuaKode.indexOf(k) !== i);
cek(dobel.length === 0, 'tiap latihan muncul sekali saja: ' + dobel.join(', '));

// VoltaSim: semua skenario ada di katalog dan semua kode merujuk skenario yang ada.
const exIds = [...wiring.matchAll(/\{id:'([a-z0-9-]+)',cat:'[a-z0-9]+'/g)].map((m) => m[1]);
cek(exIds.length >= 23, `skenario VoltaSim terbaca (${exIds.length})`);
for (const id of exIds) cek(semuaKode.includes('volta-' + id), `skenario VoltaSim ${id} masuk katalog`);
for (const k of semuaKode.filter((x) => x.startsWith('volta-'))) {
  cek(exIds.includes(k.slice(6)), `${k} merujuk skenario yang ada`);
  cek(P.VOLTA[k.slice(6)], `${k} punya judul dan tingkat`);
}
cek(/get\('skenario'\)/.test(wiring), 'wiring.html menerima ?skenario=<id>');

// ElectraSim: semua simulator (kecuali jalur wiring yang sama dengan VoltaSim) ada di katalog.
const trackIds = [...es.matchAll(/^ *\{id:'((?:t|pa)\d+)', *cat:/gm)].map((m) => m[1]).filter((id) => id !== 't1');
cek(trackIds.length === 25, `simulator ElectraSim terbaca (${trackIds.length})`);
for (const id of trackIds) cek(semuaKode.includes('es-' + id), `simulator ElectraSim ${id} masuk katalog`);
for (const k of semuaKode.filter((x) => x.startsWith('es-'))) cek(trackIds.includes(k.slice(3)) && P.ES[k.slice(3)], `${k} merujuk simulator yang ada`);
cek(/ES_Q\.get\('sim'\)/.test(es) && /ES_Q\.get\('embed'\)==='1'/.test(es), 'electrasim.html menerima ?sim=<id>&embed=1');
cek(/src="\/kunci-akses\.js/.test(es) && !/window\.parent\.location\.origin===location\.origin/.test(es), 'ElectraSim memakai kunci akses bersama, tanpa pengecualian saat ditanam');

// Tanpa nama merek perangkat lunak komersial di teks yang dibaca peserta.
const MEREK = /HOMER|ETAP|PVsyst|DIALux|Ecodial|pandapower|PyPSA|PLEXOS/;
const judul = (es.match(/<title>[^<]*<\/title>/) || [''])[0];
cek(!MEREK.test(judul), 'judul electrasim.html tanpa nama merek');
cek(!MEREK.test(es.match(/<!-- esa-seo:start -->[\s\S]*?<!-- esa-seo:end -->/)?.[0] || ''), 'meta SEO electrasim.html tanpa nama merek');
const tracks = (es.match(/const TRACKS=\[[\s\S]*?\n\];/) || [''])[0];
cek(tracks && !/title:'[^']*(Light|HOMER|ETAP|PVsyst|DIALux|Ecodial|pandapower|PyPSA|PLEXOS)/.test(tracks), 'judul simulator ElectraSim tanpa nama merek');
cek(!/(ala|seperti|meniru alur kerja) <b>(HOMER|ETAP|PVsyst|DIALux|Ecodial|pandapower|PyPSA|PLEXOS)/.test(es), 'pengantar simulator ElectraSim tanpa "ala <merek>"');
cek(!MEREK.test(kode), 'praktik-katalog.js tanpa nama merek');

// Virtual Labs yang dirujuk ada di index.html. Lab dari SIMULATORS diperiksa di
// browser (sebagian entrinya dirakit lewat kode, bukan ditulis apa adanya).
for (const k of semuaKode.filter((x) => x.startsWith('vlab-'))) cek(new RegExp(`lab: '${k.slice(5)}'`).test(html), `${k} terdaftar di VIRTUAL_LABS`);

// index.html: katalog menggantikan tab Virtual Labs.
cek(/<script src="\/praktik-katalog\.js\?v=\d+"><\/script>/.test(html), 'index.html memuat praktik-katalog.js');
cek(/id="praktik-katalog"/.test(html) && /id="praktik-cari"/.test(html), 'panel Praktik berisi wadah katalog dan kolom cari');
cek(!/labsShowSection\('vlab'\)/.test(html) && !/id="lab-vlab"/.test(html), 'tab Virtual Labs tersendiri sudah digabung ke katalog');
cek(/esaPraktikPunya\(id\)/.test(html) && /window\.esaPraktikBuka\(id\)/.test(html), 'alamat #praktik/<kode> mengenali kode katalog');
cek(fs.existsSync(path.join(ROOT, 'track-art/bengkel.webp')), 'gambar kartu Bengkel ada');

const BASE = process.env.ESA_URL || process.env.BASE;
if (BASE) {
  const { chromium } = await import(process.env.PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright/index.mjs');
  const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
  const p = await sebagaiMember(await b.newPage({ viewport: { width: 1366, height: 860 } }));
  const galat = [];
  p.on('pageerror', (e) => galat.push(e.message));
  await p.goto(BASE + '/index.html', { waitUntil: 'domcontentloaded' });
  await p.waitForFunction(() => typeof showView === 'function' && window.ESA_PRAKTIK);
  await p.evaluate(() => showView('labs'));
  await p.waitForSelector('#praktik-katalog .pk-topik');

  const cakupan = await p.evaluate(() => {
    const P = window.ESA_PRAKTIK;
    const ada = new Set(P.semuaItem().map((x) => x.kode));
    const kosong = [];
    for (const r of P.RUMPUN) for (const t of r.topik) for (const k of t.item) if (!P.latihan(k)) kosong.push(k);
    // Lab yang di SIMULATORS terdaftar berulang per jalur cukup diwakili satu.
    const keluarga = /^(wiring-s\d+|capbank-s\d+|world-electricity-s\d+|loadflow-s\d+|ed-uc-s\d+)$/;
    const wakil = ['capbank-s2', 'world-electricity-s7', 'loadflow-s3', 'ed-uc-s7'];
    const tertinggal = SIMULATORS.filter((s) => s.working && !ada.has(s.id) && !keluarga.test(s.id)).map((s) => s.id);
    return {
      kosong, tertinggal,
      wakil: wakil.filter((k) => !ada.has(k)),
      vlab: VIRTUAL_LABS.filter((l) => !ada.has('vlab-' + l.lab)).map((l) => l.lab),
      jumlah: ada.size,
      topik: document.querySelectorAll('#praktik-katalog .pk-topik').length,
      nTopik: P.RUMPUN.reduce((a, r) => a + r.topik.length, 0)
    };
  });
  cek(cakupan.kosong.length === 0, 'semua kode latihan bisa dibuka: ' + cakupan.kosong.join(', '));
  cek(cakupan.tertinggal.length === 0, 'semua lab SIMULATORS yang bisa dipakai ada di katalog: ' + cakupan.tertinggal.join(', '));
  cek(cakupan.wakil.length === 0, 'lab berulang per jalur terwakili sekali: ' + cakupan.wakil.join(', '));
  cek(cakupan.vlab.length === 0, 'semua Virtual Labs ada di katalog: ' + cakupan.vlab.join(', '));
  cek(cakupan.topik === cakupan.nTopik, `beranda katalog menampilkan semua materi (${cakupan.topik})`);
  cek(cakupan.jumlah >= 110, `katalog berisi ${cakupan.jumlah} latihan`);

  // Buka materi, lihat kartu per tingkat, kembali.
  await p.click('[data-pk-topik="motor"]');
  const isi = await p.evaluate(() => ({
    kartu: document.querySelectorAll('#praktik-katalog [data-pk]').length,
    harus: window.ESA_PRAKTIK.itemTopik(window.ESA_PRAKTIK.RUMPUN[0].topik.find((t) => t.id === 'motor')).length,
    tingkat: [...document.querySelectorAll('.pk-tingkat h4')].map((h) => h.textContent),
    unggulanSembunyi: getComputedStyle(document.querySelector('.pk-unggulan')).display === 'none'
  }));
  cek(isi.kartu === isi.harus && isi.kartu > 0, `materi Kendali Motor menampilkan ${isi.kartu} kartu`);
  cek(isi.tingkat.join() === 'Dasar,Menengah', 'kartu dikelompokkan per tingkat: ' + isi.tingkat.join());
  cek(isi.unggulanSembunyi, 'kartu unggulan disembunyikan saat materi dibuka');
  await p.click('[data-pk-kembali]');
  cek(await p.locator('#praktik-katalog .pk-topik').count() === cakupan.nTopik, 'tombol Semua materi kembali ke beranda katalog');

  // Pencarian.
  await p.fill('#praktik-cari', 'saklar tukar');
  cek(await p.locator('#praktik-katalog [data-pk="volta-tukar"]').count() === 1, 'cari "saklar tukar" menemukan skenario saklar tukar');
  await p.fill('#praktik-cari', 'zzqx');
  cek(await p.locator('#praktik-katalog .pk-kosong').count() === 1, 'pencarian tanpa hasil memberi saran kata lain');
  await p.fill('#praktik-cari', '');
  cek(await p.locator('#praktik-katalog .pk-topik').count() === cakupan.nTopik, 'mengosongkan pencarian kembali ke beranda');

  // Kartu VoltaSim membuka satu skenario saja.
  await p.click('[data-pk-topik="instalasi"]');
  await p.click('[data-pk="volta-tukar"]');
  await p.waitForSelector('#sim-modal iframe.sim-page-frame');
  cek(await p.evaluate(() => location.hash) === '#praktik/volta-tukar', 'alamat berubah ke #praktik/volta-tukar');
  cek(/wiring\.html\?skenario=tukar$/.test(await p.getAttribute('#sim-modal iframe.sim-page-frame', 'src')), 'iframe memuat wiring.html?skenario=tukar');
  const volta = p.frameLocator('#sim-modal iframe.sim-page-frame');
  await volta.locator('#totalCount').waitFor({ state: 'attached' });
  cek((await volta.locator('#totalCount').textContent()) === '1', 'VoltaSim hanya menampilkan satu skenario');
  cek(/Saklar Tukar/.test(await volta.locator('.brand p').textContent()), 'VoltaSim menyebut nama skenarionya');
  await p.evaluate(() => closeSimulator());

  // Tautan langsung ke simulator ElectraSim: tanpa hub, tanpa tombol kembali, tanpa gerbang.
  await p.goto(BASE + '/index.html#praktik/es-pa4', { waitUntil: 'domcontentloaded' });
  await p.waitForSelector('#sim-modal iframe.sim-page-frame');
  const esf = p.frameLocator('#sim-modal iframe.sim-page-frame');
  await esf.locator('#trackView, #simHost, .sim-shell, body').first().waitFor();
  await p.waitForTimeout(1200);
  const keadaan = await p.evaluate(() => {
    const d = document.querySelector('#sim-modal iframe.sim-page-frame').contentDocument;
    const vis = (el) => !!el && getComputedStyle(el).display !== 'none';
    return {
      hub: vis(d.getElementById('hubView')),
      kembali: vis(d.getElementById('backBtn')),
      gerbang: !!d.getElementById('esa-sim-gate'),
      teks: d.body.innerText
    };
  });
  cek(!keadaan.hub, 'ElectraSim tertanam tidak menampilkan hub semua jalur');
  cek(!keadaan.kembali, 'ElectraSim tertanam tanpa tombol "Semua Jalur"');
  cek(!keadaan.gerbang, 'ElectraSim tertanam tidak menampilkan gerbang langganan');
  cek(/Pencahayaan/.test(keadaan.teks) && !/DIALux/.test(keadaan.teks), 'simulator pencahayaan terbuka tanpa nama merek');
  await p.evaluate(() => closeSimulator());

  // Kartu dari SIMULATORS tetap lewat openSimulator; Virtual Lab memuat lab yang dipilih.
  await p.evaluate(() => window.esaPraktikBuka('bengkel-motor'));
  await p.waitForSelector('#sim-modal iframe');
  cek(await p.evaluate(() => location.hash) === '#praktik/bengkel-motor', 'kartu Bengkel membuka #praktik/bengkel-motor');
  await p.evaluate(() => closeSimulator());
  await p.evaluate(() => window.esaPraktikBuka('vlab-measure'));
  await p.waitForSelector('#sim-modal iframe.sim-page-frame');
  cek(/vlab-id\.html\?lab=measure$/.test(await p.getAttribute('#sim-modal iframe.sim-page-frame', 'src')), 'kartu lab virtual memuat vlab-id.html?lab=measure');
  await p.evaluate(() => closeSimulator());
  cek(galat.length === 0, 'tanpa galat JavaScript (desktop): ' + galat.slice(0, 2).join(' | '));

  // HP: tanpa geser ke samping di beranda dan di dalam materi.
  const m = await sebagaiMember(await b.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }));
  const galatHp = [];
  m.on('pageerror', (e) => galatHp.push(e.message));
  await m.goto(BASE + '/index.html', { waitUntil: 'domcontentloaded' });
  await m.waitForFunction(() => typeof showView === 'function' && window.ESA_PRAKTIK);
  await m.evaluate(() => showView('labs'));
  await m.waitForSelector('#praktik-katalog .pk-topik');
  const geser = () => m.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  cek(await geser() <= 0, 'HP: beranda katalog tanpa geser ke samping');
  // Bidang dipilih lewat tab: hanya topik bidang itu yang tampil.
  const topikTampil = () => m.evaluate(() => [...document.querySelectorAll('.pk-topik')].filter((x) => x.checkVisibility()).map((x) => x.dataset.pkTopik));
  cek(!(await topikTampil()).includes('plts'), 'HP: topik bidang lain tersembunyi sampai tabnya dipilih');
  await m.click('[data-pk-rumpun]:has-text("Energi Terbarukan")');
  cek((await topikTampil()).includes('plts') && await m.evaluate(() => document.querySelectorAll('[data-pk-rumpun][aria-selected=true]').length) === 1, 'HP: tab bidang menampilkan topiknya');
  await m.click('[data-pk-topik="plts"]');
  cek(await geser() <= 0, 'HP: materi PLTS tanpa geser ke samping');
  const kolom = await m.evaluate(() => getComputedStyle(document.querySelector('#praktik-katalog .lab-launch-grid')).gridTemplateColumns.split(' ').length);
  cek(kolom === 1, 'HP: kartu latihan satu kolom agar judul terbaca');
  cek(galatHp.length === 0, 'tanpa galat JavaScript (HP): ' + galatHp.slice(0, 2).join(' | '));
  await b.close();
}

console.log(`praktik-katalog: ${lulus} lulus, ${gagal} gagal`);
process.exit(gagal ? 1 : 0);
