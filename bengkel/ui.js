/* Bengkel Listrik Electra — antarmuka.
 * Halaman: #beranda (daftar lab) → #lab/<lab> (level dan misi) → #misi/<id>
 * (meja kerja) → #kuis/<level> (Lab Kendali Motor) atau #kuis/<lab>/<level>.
 * #bebas = lab bebas. Lab selain Kendali Motor dan lab bebas perlu masuk.
 * Mesin simulasi: bengkel/mesin.js (+ proteksi.js). Gambar: bengkel/gambar.js,
 * grafik I–t: bengkel/kurva.js. Misi: bengkel/misi-motor.js, bengkel/misi-proteksi.js.
 */
(function () {
  'use strict';
  const M = window.BengkelMesin, G = window.BengkelGambar, KV = window.BengkelKurva;
  const DATA = { motor: window.BENGKEL_LAB_MOTOR, proteksi: window.BENGKEL_LAB_PROTEKSI };
  let LAB = DATA.motor;   // lab yang sedang dibuka, diganti oleh router
  const $ = (s, el) => (el || document).querySelector(s);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const app = $('#app');
  const salin = (o) => JSON.parse(JSON.stringify(o));
  const koma = (v, d) => (+v).toFixed(d == null ? 1 : d).replace('.', ',');
  const qs = new URLSearchParams(location.search);

  /* ---------- Penyimpanan per peramban ---------- */
  const KUNCI = 'bengkel_progres_v2';
  function baca() { try { return JSON.parse(localStorage.getItem(KUNCI)) || {}; } catch (e) { return {}; } }
  function tulis(d) { try { localStorage.setItem(KUNCI, JSON.stringify(d)); } catch (e) { /* mode privat */ } }
  const prog = Object.assign({ selesai: {}, kuis: {}, kabel: {}, setel: {} }, baca());
  prog.setel = Object.assign({ skema: 'puil', bentuk: 'siku' }, prog.setel);
  const simpan = () => tulis(prog);
  function sudahMasuk() { try { return Object.keys(localStorage).some((k) => /^sb-.*-auth-token$/.test(k)); } catch (e) { return false; } }
  const misiKe = (m) => LAB.misi.indexOf(m) + 1;
  // Kunci progres kuis: Lab Kendali Motor memakai nomor level saja (data lama tetap terbaca).
  const kunciKuis = (no) => (LAB.id === 'motor' ? String(no) : LAB.id + ':' + no);
  const hashKuis = (no) => (LAB.id === 'motor' ? 'kuis/' + no : `kuis/${LAB.id}/${no}`);
  const hashLab = () => 'lab/' + LAB.id;
  const labDariMisi = (id) => Object.values(DATA).find((d) => d && d.misi.some((m) => m.id === id));

  /* ---------- Daftar lab ---------- */
  const LABS = [
    { id: 'motor', judul: 'Lab Kendali Motor', ringkas: DATA.motor.ringkas, buka: true },
    { id: 'proteksi', judul: 'Lab Proteksi & Switchgear', ringkas: DATA.proteksi ? DATA.proteksi.ringkas : '', buka: !!DATA.proteksi },
    { id: 'instalasi', judul: 'Lab Instalasi & Distribusi', ringkas: 'PHB rumah dan gedung, pembumian TN-C-S dan TT, ukuran kabel dan susut tegangan, pengujian sebelum serah terima.' },
    { id: 'mesin', judul: 'Lab Mesin Listrik', ringkas: 'Uji trafo tanpa beban dan hubung singkat, kelompok vektor, uji motor induksi, generator sinkron ke jaringan.' },
    { id: 'ukur', judul: 'Lab Pengukuran', ringkas: 'Ampere, volt, dan watt meter, tang ampere, kWh meter, CT dan faktor kali, urutan fasa.' },
    { id: 'vfd', judul: 'Lab VFD (Inverter)', ringkas: 'Pengawatan daya dan kendali inverter, parameter, rampa, trip, PID tekanan konstan.' },
    { id: 'plc', judul: 'Lab PLC & Otomasi', ringkas: 'Pengawatan I/O, ladder, timer dan counter, 4–20 mA, HMI.' }
  ];

  /* ---------- Router ---------- */
  let S = null, putar = null, putarHero = null;
  function jejak(arr) {
    $('#jejak').innerHTML = arr.map((x, i) => (i ? '<span aria-hidden="true">›</span>' : '') + (x.h ? `<a data-ke="${x.h}">${esc(x.t)}</a>` : `<span>${esc(x.t)}</span>`)).join('');
  }
  document.addEventListener('click', (e) => { const a = e.target.closest('[data-ke]'); if (a) { e.preventDefault(); location.hash = a.dataset.ke; } });
  function rute() {
    berhenti();
    document.body.classList.remove('di-meja');
    const h = location.hash.replace(/^#/, '') || (DATA[qs.get('lab')] ? 'lab/' + qs.get('lab') : qs.get('misi') ? 'misi/' + qs.get('misi') : 'beranda');
    const [a, b, c] = h.split('/');
    LAB = DATA.motor;
    document.querySelectorAll('.lapis').forEach((x) => x.remove());   // dialog (gambar, kurva) tidak ikut ke halaman lain
    // Lab berbayar (gratis: false) terbuka setelah masuk ke akun Electra.
    const buka = (d, f) => { LAB = d; return d.gratis === false && !sudahMasuk() ? halMasuk(d) : f(); };
    if (a === 'lab' && DATA[b || 'motor']) return buka(DATA[b || 'motor'], halLab);
    if (a === 'misi' && labDariMisi(b)) { const d = labDariMisi(b); return buka(d, () => halMeja(d.misi.find((m) => m.id === b))); }
    if (a === 'kuis' && c && DATA[b] && DATA[b].kuis[c]) return buka(DATA[b], () => halKuis(+c));
    if (a === 'kuis' && LAB.kuis[b]) return halKuis(+b);
    if (a === 'bebas') return sudahMasuk() ? halMeja(null) : halMasuk(null);
    return halBeranda();
  }
  window.addEventListener('hashchange', rute);

  /* ---------- Beranda: panel DOL hidup sebagai gambar utama ---------- */
  function halBeranda() {
    jejak([{ t: 'Bengkel Listrik' }]);
    const labs = Object.values(DATA).filter(Boolean);
    const n = LAB.misi.filter((m) => prog.selesai[m.id]).length;
    const nMisi = labs.reduce((s, d) => s + d.misi.length, 0), nLevel = labs.reduce((s, d) => s + d.level.length, 0);
    const nSoal = labs.reduce((s, d) => s + Object.values(d.kuis).reduce((x, q) => x + q.length, 0), 0);
    const lanjut = LAB.misi.find((m) => !prog.selesai[m.id]) || LAB.misi[0];
    app.innerHTML = `<div class="hal"><div class="isi">
      <section class="hero">
        <div class="hero-teks">
          <p class="eyebrow">Bengkel listrik virtual · bahasa Indonesia</p>
          <h1>Rangkai panelnya. Tekan simulasi. <em>Lihat motornya berputar.</em></h1>
          <p>Pasang kabel terminal demi terminal di meja kerja, lalu uji: kontaktor menarik, MCB trip, relai beban lebih memanas. Warna kabel mengikuti PUIL 2011, tegangan 230/400 V 50 Hz.</p>
          <div class="aksi"><button class="btn emas besar" data-ke="misi/${lanjut.id}" type="button">${n ? 'Lanjutkan misi →' : 'Mulai misi pertama →'}</button><button class="btn hantu besar" data-ke="lab/motor" type="button">Lihat semua misi</button></div>
          <p class="kecil">Lab Kendali Motor terbuka tanpa masuk. Lab Proteksi &amp; Switchgear terbuka setelah masuk. Lab lain menyusul bertahap.</p>
          <dl class="angka"><div><dt>${nMisi}</dt><dd>misi terpandu</dd></div><div><dt>${nLevel}</dt><dd>level</dd></div><div><dt>${nSoal}</dt><dd>soal kuis</dd></div><div><dt>${Object.keys(M.TIPE).length}</dt><dd>jenis komponen</dd></div></dl>
        </div>
        <figure class="hero-meja"><svg id="hero-svg" aria-label="Contoh panel starter DOL yang sedang disimulasikan"></svg>
          <figcaption><span class="lampu-status" id="hero-led"></span><span id="hero-status">Menyiapkan simulasi…</span><b id="hero-arus"></b></figcaption></figure>
      </section>
      <ol class="alur4"><li><b>Rangkai</b><span>Sambungkan terminal dengan warna kabel PUIL.</span></li><li><b>Simulasikan</b><span>Motor berputar, pengaman trip bila salah.</span></li><li><b>Gambar kerja</b><span>Daftar komponen, daftar kabel, jalur arus.</span></li><li><b>Buktikan</b><span>Kuis gaya wawancara kerja dan mencari gangguan.</span></li></ol>
      <h2 class="judul-bagian">Pilih lab</h2>
      <div class="labs">
        ${LABS.map((l) => l.buka
          ? (() => { const d = DATA[l.id], sel = d.misi.filter((m) => prog.selesai[m.id]).length; return `<button type="button" class="lab buka" data-ke="lab/${l.id}"><span class="chip ${d.gratis === false ? 'gold' : 'ok'}">${d.gratis === false ? 'Perlu masuk' : 'Terbuka tanpa masuk'}</span><h3>${esc(l.judul)}</h3><p>${esc(l.ringkas)}</p><span class="meta"><span>${d.misi.length} misi · ${d.level.length} level · kuis</span><span>${sel}/${d.misi.length} selesai</span></span></button>`; })()
          : `<div class="lab"><span class="chip">Sedang disusun</span><h3>${esc(l.judul)}</h3><p>${esc(l.ringkas)}</p><span class="meta">Sambil menunggu, latihan terkait ada di halaman Praktik Electra.</span></div>`).join('')}
        <button type="button" class="lab buka" data-ke="bebas"><span class="chip gold">Perlu masuk</span><h3>Lab bebas</h3><p>Meja kosong dengan semua komponen. Rangkai apa saja, simulasikan, dan buat gambar kerjanya.</p><span class="meta">Progres tersimpan di peramban ini.</span></button>
      </div>
      <p class="catatan">Komponen digambar untuk Electra dengan nilai khas lembar data (contoh). Untuk belajar saja: bukan untuk desain instalasi, setelan proteksi, atau komisioning. Latihan ini tidak menggantikan praktik langsung di bawah pengawasan instruktur, dan hasil kuis bukan sertifikat kompetensi.</p>
    </div></div>`;
    heroHidup();
  }
  function heroHidup() {
    const m = DATA.motor.misi.find((x) => x.id === 'dol-ol');
    const r = { parts: G.tataPanel(M.parsBagian(m.bagian)), wires: M.parsKabel(m.solusi) };
    (m.ubah || []).forEach(([id, k, v]) => { r.parts.find((p) => p.id === id).prop[k] = v; });
    const svg = $('#hero-svg'); if (!svg) return;
    const b = G.batas(r.parts, 70);
    svg.setAttribute('viewBox', `${b.x} ${b.y} ${b.w} ${b.h}`);
    const sim = new M.Simulasi(salin(r));
    let t0 = performance.now(), lalu = t0, fase = 0, tumpuk = 0;
    sim.r.parts.forEach((p) => { if (p.tipe === 'mcb1' || p.tipe === 'mcb3') sim.st[p.id].on = true; });
    const loop = (t) => {
      if (!document.body.contains(svg)) return;
      tumpuk += Math.min(0.2, (t - lalu) / 1000); lalu = t;
      while (tumpuk >= 0.05) { sim.langkah(0.05); tumpuk -= 0.05; }
      const dtk = (t - t0) / 1000;
      if (fase === 0 && dtk > 1.2) { M.kendali(sim, 'S2', 'tekan'); fase = 1; }
      if (fase === 1 && dtk > 1.6) { M.kendali(sim, 'S2', 'lepas'); fase = 2; }
      if (fase === 2 && dtk > 9) { M.kendali(sim, 'S1', 'tekan'); fase = 3; }
      if (fase === 3 && dtk > 9.4) { M.kendali(sim, 'S1', 'lepas'); fase = 4; }
      if (fase === 4 && dtk > 12.5) { t0 = t; fase = 0; }
      animasi(sim);
      svg.innerHTML = G.meja(sim.r, { st: sim.st, skema: prog.setel.skema });
      const ia = sim.st.F1.arus || 0, mt = sim.st.M1;
      $('#hero-arus').textContent = `Arus saluran ${koma(ia)} A`;
      $('#hero-status').textContent = fase < 1 ? 'Siap. Operator akan menekan START.' : mt.jalan ? 'Jalan: arus turun ke nilai nominal motor (11 A).' : ia > 20 ? `Start: arus sekitar ${Math.round(ia / 11)} kali arus nominal.` : fase >= 3 ? 'STOP ditekan: kontaktor jatuh, motor melambat.' : 'Motor berakselerasi…';
      $('#hero-led').className = 'lampu-status ' + (mt.jalan ? 'hijau' : ia > 20 ? 'oranye' : '');
      putarHero = requestAnimationFrame(loop);
    };
    putarHero = requestAnimationFrame(loop);
  }

  function halMasuk(d) {
    const nama = d ? d.judul : 'Lab bebas';
    jejak([{ t: 'Bengkel Listrik', h: 'beranda' }, { t: nama }]);
    app.innerHTML = `<div class="hal"><div class="isi sempit"><h1>Masuk untuk membuka ${esc(nama)}</h1>
      <p class="lead">${d ? `${esc(d.ringkas)} ` : ''}Lab Kendali Motor bisa dipakai tanpa masuk. Lab bebas dan lab berikutnya terbuka setelah Anda masuk ke akun Electra.</p>
      <div class="aksi"><a class="btn utama" href="/" target="_top">Masuk ke Electra</a><button class="btn" data-ke="lab/motor" type="button">Buka Lab Kendali Motor</button></div></div></div>`;
  }

  function halLab() {
    jejak([{ t: 'Bengkel Listrik', h: 'beranda' }, { t: LAB.judul }]);
    const urutLab = LABS.findIndex((l) => l.id === LAB.id) + 1;
    const total = LAB.misi.length, n = LAB.misi.filter((m) => prog.selesai[m.id]).length;
    app.innerHTML = `<div class="hal"><div class="isi sempit">
      <p class="eyebrow gelap">Lab ${urutLab} dari ${LABS.length}</p>
      <h1>${esc(LAB.judul)}</h1>
      <p class="lead">${esc(LAB.ringkas)} Komponen misi sudah terpasang di ${LAB.id === 'motor' ? 'pelat panel' : 'meja kerja'}. Anda tinggal merangkai, menyetel, dan menguji.</p>
      <div class="progres" role="progressbar" aria-label="Progres lab" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${n}"><i style="width:${(100 * n / total).toFixed(0)}%"></i></div>
      <p class="kecil gelap">${n} dari ${total} misi selesai</p>
      <div class="levels">${LAB.level.map((lv) => {
        const ms = LAB.misi.filter((m) => m.level === lv.no), sel = ms.filter((m) => prog.selesai[m.id]).length, kq = prog.kuis[kunciKuis(lv.no)];
        const lanjut = ms.find((m) => !prog.selesai[m.id]) || ms[0];
        return `<details class="level" ${lv.no === 1 || (sel && sel < ms.length) ? 'open' : ''}><summary><span class="no">${lv.no}</span><span class="jd"><b>Level ${lv.no} · ${esc(lv.judul)}</b><small>${esc(lv.ringkas)}</small></span><span class="hit">${sel}/${ms.length}</span></summary>
          <div class="misi-list">${ms.map((m) => `<button type="button" class="mkartu ${prog.selesai[m.id] ? 'beres' : ''}" data-ke="misi/${m.id}"><span class="no">${misiKe(m)}</span><span class="jd">${esc(m.judul)}</span><span class="st">${prog.selesai[m.id] ? '✓' : '›'}</span></button>`).join('')}</div>
          <div class="aksi"><button class="btn utama" type="button" data-ke="misi/${lanjut.id}">${sel ? 'Lanjutkan' : 'Mulai'}</button><button class="btn ${kq && kq.lulus ? 'lulus' : ''}" type="button" data-ke="${hashKuis(lv.no)}">${kq && kq.lulus ? `✓ Kuis lulus (${kq.terbaik}/5)` : 'Kerjakan kuis level'}</button></div></details>`;
      }).join('')}</div>
    </div></div>`;
  }

  function halKuis(no) {
    const lv = LAB.level.find((l) => l.no === no), soal = LAB.kuis[no];
    jejak([{ t: 'Bengkel Listrik', h: 'beranda' }, { t: LAB.judul, h: hashLab() }, { t: 'Kuis level ' + no }]);
    app.innerHTML = `<div class="hal"><div class="isi sempit"><h1>Kuis level ${no}: ${esc(lv.judul)}</h1>
      <p class="lead">Lima soal yang biasa muncul di wawancara kerja dan uji praktik. Lulus bila minimal 4 benar.</p>
      <form id="fkuis">${soal.map((q, i) => `<fieldset class="soal" id="q${i}"><legend>${i + 1}. ${esc(q.t)}</legend>${q.p.map((p, j) => `<label><input type="radio" name="q${i}" value="${j}"> ${esc(p)}</label>`).join('')}<div class="x" hidden>${esc(q.x)}</div></fieldset>`).join('')}
      <div class="aksi"><button class="btn utama" type="submit">Periksa jawaban</button><button class="btn" type="button" data-ke="${hashLab()}">Kembali ke daftar misi</button></div>
      <div id="skor" aria-live="polite"></div></form></div></div>`;
    $('#fkuis').addEventListener('submit', (e) => {
      e.preventDefault();
      let benar = 0;
      soal.forEach((q, i) => {
        const v = (document.querySelector(`input[name=q${i}]:checked`) || {}).value;
        const ok = +v === q.b; if (ok) benar++;
        const el = $('#q' + i); el.classList.toggle('b', ok); el.classList.toggle('s', !ok); el.querySelector('.x').hidden = false;
      });
      const kk = kunciKuis(no), lama = prog.kuis[kk] || {};
      prog.kuis[kk] = { terbaik: Math.max(lama.terbaik || 0, benar), lulus: !!lama.lulus || benar >= 4 };
      simpan();
      $('#skor').innerHTML = `<div class="hasil ${benar >= 4 ? 'ok' : 'gagal'}"><b>${benar} dari 5 benar.</b> ${benar >= 4 ? 'Kuis level ini lulus.' : 'Pelajari penjelasan di tiap soal, lalu coba lagi.'}</div>`;
    });
  }

  /* ---------- Meja kerja ---------- */
  function halMeja(misi) {
    const bebas = !misi;
    document.body.classList.add('di-meja');
    jejak(bebas ? [{ t: 'Bengkel Listrik', h: 'beranda' }, { t: 'Lab bebas' }]
      : [{ t: 'Bengkel Listrik', h: 'beranda' }, { t: LAB.judul, h: hashLab() }, { t: `${misiKe(misi)}. ${misi.judul}` }]);
    const r = bebas ? (prog.kabel._bebas ? salin(prog.kabel._bebas) : { parts: M.parsBagian('PLN pln3 70 0'), wires: [] }) : muatMisi(misi);
    S = { misi, r, sim: null, pilihW: null, pilihP: null, mulai: null, alat: null, probe: [], tanda: [], riwayat: [], maju: [], kursor: null, view: null, hasil: null, cepat: 1, idn: 1, pakai: false, pakaiMeter: false, lipat: matchMedia('(max-width: 860px)').matches };
    S.idn = 1 + Math.max(0, ...r.wires.map((w) => +(String(w.id).replace(/\D/g, '')) || 0));
    app.innerHTML = `<div class="kerja">
      <div class="alat" role="toolbar" aria-label="Alat meja kerja">
        ${bebas ? '<button class="btn" id="t-tambah" type="button">＋ Komponen</button>' : `<button class="btn" data-ke="${hashLab()}" type="button">← Misi</button>`}
        <button class="btn" id="t-meter" type="button" title="Multimeter: klik dua terminal">Multimeter</button>
        <span class="pisah"></span>
        <button class="btn" id="t-undo" type="button" title="Urungkan (Ctrl+Z)">Urungkan</button>
        <button class="btn" id="t-redo" type="button" title="Ulangi (Ctrl+Y)">Ulangi</button>
        <button class="btn" id="t-hapus" type="button" title="Hapus kabel atau komponen terpilih (Delete)">Hapus</button>
        <span class="pisah"></span>
        <button class="btn ikon" id="t-kecil" type="button" aria-label="Perkecil">−</button>
        <button class="btn" id="t-pas" type="button">Pas layar</button>
        <button class="btn ikon" id="t-besar" type="button" aria-label="Perbesar">＋</button>
        <span class="pisah"></span>
        <button class="btn" id="t-gambar" type="button">Gambar kerja</button>
        <button class="btn" id="t-kurva" type="button" title="Kurva waktu-arus pengaman di meja ini"${punyaKurva(r) ? '' : ' hidden'}>Kurva I–t</button>
        <button class="btn cta" id="t-sim" type="button">▶ Simulasikan</button>
      </div>
      <section class="meja">
        <svg id="papan" role="application" aria-label="Meja kerja panel listrik"></svg>
        <div class="log" id="log" aria-live="polite"></div>
        <div class="meter" id="meter" hidden></div>
        <aside class="kartu-misi" id="kartu" aria-label="Misi"></aside>
      </section>
      <footer class="status"><b id="mode">Mode rancang</b><span id="hitung"></span><span class="petik">Klik terminal lalu terminal tujuan untuk memasang kabel · klik kabel untuk memilih · roda mouse atau −/＋ untuk perbesar · seret latar untuk menggeser</span></footer>
    </div>`;
    pasangAcara();
    gambarKartu();
    pasView();
    render();
  }

  const punyaKurva = (r) => !!(M.kurvaPengaman && (M.kurvaPengaman(r).length || M.kurvaSisa(r).length));
  function muatMisi(m) {
    const parts = G.tataPanel(M.parsBagian(m.bagian));
    const sim = prog.kabel[m.id];
    if (sim && sim.wires) {
      const pos = sim.pos || {}, prop = sim.prop || {};
      parts.forEach((p) => { if (pos[p.id]) { p.x = pos[p.id][0]; p.y = pos[p.id][1]; } if (prop[p.id]) Object.assign(p.prop, prop[p.id]); });
      return { parts, wires: sim.wires };
    }
    return { parts, wires: M.parsKabel(m.awal || '', 'a') };
  }
  function simpanMeja() {
    if (!S) return;
    if (!S.misi) { prog.kabel._bebas = salin(S.r); simpan(); return; }
    const pos = {}, prop = {};
    S.r.parts.forEach((p) => { pos[p.id] = [p.x, p.y]; prop[p.id] = p.prop; });
    prog.kabel[S.misi.id] = { wires: S.r.wires, pos, prop };
    simpan();
  }
  function catatRiwayat() { S.riwayat.push(JSON.stringify(S.r)); if (S.riwayat.length > 80) S.riwayat.shift(); S.maju = []; }
  function urungkan() { if (!S.riwayat.length || S.sim) return; S.maju.push(JSON.stringify(S.r)); S.r = JSON.parse(S.riwayat.pop()); selesaiUbah(); }
  function ulangi() { if (!S.maju.length || S.sim) return; S.riwayat.push(JSON.stringify(S.r)); S.r = JSON.parse(S.maju.pop()); selesaiUbah(); }
  function selesaiUbah() { S.pilihW = S.pilihP = null; S.hasil = null; simpanMeja(); gambarKartu(); render(); const kb = $('#t-kurva'); if (kb) kb.hidden = !punyaKurva(S.r); }

  /* ---------- Langkah terpandu ---------- */
  const namaTerm = (t) => { const [pid, tn] = t.split('.'); const p = S.r.parts.find((x) => x.id === pid); return { kode: `-${pid}:${tn}`, nama: p ? M.TIPE[p.tipe].nama : '' }; };
  function langkahMisi() {
    const m = S.misi; if (!m) return null;
    if (m.gangguan) return { gangguan: true };
    const sol = M.parsKabel(m.solusi), uf = netSolusi(sol);
    // Kabel yang menyambung titik yang di rangkaian benar terpisah: harus dilepas
    const lebihDari = (ws) => ws.filter((w) => !w.putus && uf(w.a) !== uf(w.b));
    const awalW = M.parsKabel(m.awal || '', 'a'), awal = { parts: S.r.parts, wires: awalW };
    const total = M.kabelKurang(awal, sol).length + lebihDari(awalW).length;
    const kurang = M.kabelKurang(S.r, sol), lebih = lebihDari(S.r.wires);
    const setel = (m.ubah || []).filter(([id, k, v]) => { const p = S.r.parts.find((x) => x.id === id); return p && (typeof v === 'string' ? String(p.prop[k]) !== v : Math.abs(+p.prop[k] - v) > Math.max(0.3, v * 0.05)); });
    return { total: Math.max(total, kurang.length + lebih.length), sisa: kurang.length + lebih.length, lepas: lebih[0] || null, berikut: kurang[0] || null, setel };
  }

  /* ---------- Kartu misi ---------- */
  function gambarKartu() {
    const el = $('#kartu'); if (!el) return;
    const m = S.misi;
    el.classList.toggle('lipat', !!S.lipat);
    let h = '';
    if (m) {
      const lv = LAB.level.find((l) => l.no === m.level), L = langkahMisi();
      h += `<header class="kepala"><button type="button" class="lipat-btn" id="k-lipat" aria-expanded="${!S.lipat}" aria-label="${S.lipat ? 'Buka kartu misi' : 'Lipat kartu misi'}"><span class="bendera" aria-hidden="true">⚑</span><span class="kj"><b>${esc(m.judul)}</b><small>Level ${m.level} · ${esc(lv.judul)} · Misi ${misiKe(m)}/${LAB.misi.length}</small></span><span class="panah" aria-hidden="true">${S.lipat ? '▴' : '–'}</span></button></header>`;
      h += `<div class="badan-kartu">`;
      h += propHtml();
      h += `<p class="tujuan">${esc(m.tujuan)}</p>`;
      h += langkahHtml(L);
      h += `<div class="aksi"><button class="btn utama" id="s-periksa" type="button">Periksa misi</button>${m.gangguan ? '<button class="btn" id="s-petunjuk" type="button">Petunjuk</button>' : ''}<button class="btn" id="s-ulang" type="button">Ulang misi</button></div>`;
      h += `<div id="s-hasil" aria-live="polite">${hasilHtml()}</div>`;
      h += kendaliSimHtml();
      h += `<details class="lipatan"><summary>Semua langkah · ${m.petunjuk.length}</summary><ol>${m.petunjuk.map((x) => `<li>${esc(x)}</li>`).join('')}</ol></details>`;
      h += `<details class="lipatan hijau"><summary>Mengapa penting · di lapangan</summary><p>${esc(m.konteks)}</p></details>`;
      h += `<details class="lipatan"><summary>Komponen di misi ini · ${S.r.parts.length}</summary><ul class="komp">${S.r.parts.map((p) => `<li><b>-${esc(p.id)}</b> ${esc(M.TIPE[p.tipe].spek(p))}</li>`).join('')}</ul></details>`;
      h += `</div>`;
    } else {
      h += `<header class="kepala"><button type="button" class="lipat-btn" id="k-lipat" aria-expanded="${!S.lipat}"><span class="bendera" aria-hidden="true">✎</span><span class="kj"><b>Lab bebas</b><small>${S.r.parts.length} komponen · ${S.r.wires.length} kabel</small></span><span class="panah" aria-hidden="true">${S.lipat ? '▴' : '–'}</span></button></header>
        <div class="badan-kartu">${propHtml()}<p class="tujuan">Tambahkan komponen dengan ＋ Komponen, seret ke tempatnya, rangkai, lalu simulasikan. Rangkaian tersimpan otomatis di peramban ini.</p>
        <div class="aksi"><button class="btn" id="s-kosong" type="button">Kosongkan meja</button></div>${kendaliSimHtml()}</div>`;
    }
    el.innerHTML = h;
    const on = (id, f) => { const b = $('#' + id); if (b) b.addEventListener('click', f); };
    on('k-lipat', () => { S.lipat = !S.lipat; gambarKartu(); });
    on('s-pilih-lepas', (e) => { S.pilihW = e.currentTarget.dataset.w; S.pilihP = null; render(); });
    on('s-periksa', periksa);
    on('s-petunjuk', petunjukGangguan);
    on('s-ulang', () => { if (S.sim) berhentiSim(); catatRiwayat(); S.r = { parts: G.tataPanel(M.parsBagian(m.bagian)), wires: M.parsKabel(m.awal || '', 'a') }; delete prog.kabel[m.id]; simpan(); selesaiUbah(); pasView(); render(); });
    on('s-kosong', () => { if (S.sim) berhentiSim(); catatRiwayat(); S.r = { parts: M.parsBagian('PLN pln3 70 0'), wires: [] }; selesaiUbah(); });
    on('s-lanjut', () => { const i = LAB.misi.indexOf(m); location.hash = i + 1 < LAB.misi.length && LAB.misi[i + 1].level === m.level ? 'misi/' + LAB.misi[i + 1].id : hashKuis(m.level); });
    el.querySelectorAll('[data-prop]').forEach((inp) => inp.addEventListener('change', () => {
      const p = S.r.parts.find((x) => x.id === S.pilihP); if (!p) return;
      catatRiwayat(); const v = inp.value.replace(',', '.'); p.prop[inp.dataset.prop] = isNaN(+v) || v === '' ? v : +v; simpanMeja(); gambarKartu(); render();
    }));
    el.querySelectorAll('[data-sim]').forEach((b) => b.addEventListener('click', () => aksiSim(b.dataset.sim, b.dataset.id)));
    const hb = $('#hitung'); if (hb) hb.textContent = `${S.r.parts.length} komponen · ${S.r.wires.length} kabel`;
  }
  function langkahHtml(L) {
    if (!L) return '';
    if (L.gangguan && LAB.id !== 'motor') return `<div class="langkah"><div class="lk-kepala">Cari gangguan</div><p>Jalankan simulasi dan coba alatnya. Perhatikan pengaman mana yang trip dan pesan yang muncul, lalu telusuri kabel di sekitar komponen itu. Saat simulasi berhenti, <b>Multimeter</b> mengukur hambatan (Ω): isolasi yang baik terbaca OL.</p></div>`;
    if (L.gangguan) return `<div class="langkah"><div class="lk-kepala">Cari gangguan</div><p>Jalankan simulasi dan uji dulu. Lalu pilih <b>Multimeter</b> dan ukur tegangan dari rel netral ke titik-titik jalur kendali secara berurutan. Saat simulasi berhenti, multimeter mengukur hambatan (Ω).</p></div>`;
    const ke = L.total - L.sisa;
    const bar = `<div class="lk-bar"><i style="width:${L.total ? (100 * ke / L.total).toFixed(0) : 100}%"></i></div>`;
    if (L.lepas) {
      const a = namaTerm(L.lepas.a), b = namaTerm(L.lepas.b);
      return `<div class="langkah lepas"><div class="lk-kepala">Langkah ${ke + 1} dari ${L.total} · lepas kabel</div>${bar}<p>Kabel ini menyambung dua titik yang seharusnya terpisah:</p>
        <div class="pasangan"><div><span class="cincin" aria-hidden="true"></span><b>${esc(a.kode)}</b> <small>${esc(a.nama)}</small></div><div class="panah-turun" aria-hidden="true">✕</div><div><span class="cincin" aria-hidden="true"></span><b>${esc(b.kode)}</b> <small>${esc(b.nama)}</small></div></div>
        <div class="aksi"><button class="btn" id="s-pilih-lepas" type="button" data-w="${esc(L.lepas.id)}">Pilih kabel ini</button></div>
        <p class="kecil">Setelah terpilih, tekan Hapus di bilah alat (atau tombol Delete).</p></div>`;
    }
    if (L.berikut) {
      const a = namaTerm(L.berikut.a), b = namaTerm(L.berikut.b);
      return `<div class="langkah"><div class="lk-kepala">Langkah ${ke + 1} dari ${L.total}</div>${bar}<p>Sambungkan dua terminal ini:</p>
        <div class="pasangan"><div><span class="cincin" aria-hidden="true"></span><b>${esc(a.kode)}</b> <small>${esc(a.nama)}</small></div><div class="panah-turun" aria-hidden="true">↓</div><div><span class="cincin" aria-hidden="true"></span><b>${esc(b.kode)}</b> <small>${esc(b.nama)}</small></div></div>
        <p class="kecil">Kedua terminal berkedip oranye di meja. Susunan lain yang bekerja sama juga diterima.</p></div>`;
    }
    if (L.setel.length) {
      const [id, k] = L.setel[0], pp = S.r.parts.find((x) => x.id === id), dSet = pp && (M.TIPE[pp.tipe].setelan || []).find((x) => x.k === k);
      return `<div class="langkah"><div class="lk-kepala">Langkah setelan</div>${bar}<p>Kabel sudah lengkap. Klik <b>-${esc(id)}</b> di meja, lalu ubah setelan ${k === 'ir' ? 'arus Ir' : dSet ? esc(dSet.label) : esc(k)} di kartu ini. Lihat bagian Semua langkah untuk nilainya.</p></div>`;
    }
    return `<div class="langkah selesai"><div class="lk-kepala">Rangkaian lengkap</div>${bar}<p>Tekan <b>▶ Simulasikan</b> dan coba tombolnya sendiri, lalu tekan <b>Periksa misi</b>. Pemeriksa menjalankan urutan uji lengkap di simulator.</p></div>`;
  }
  function hasilHtml() {
    const h = S.hasil; if (!h) return '';
    if (h.lulus) {
      const i = LAB.misi.indexOf(S.misi), akhirLevel = i + 1 >= LAB.misi.length || LAB.misi[i + 1].level !== S.misi.level;
      return `<div class="hasil ok"><b>✓ Misi selesai.</b>${esc(S.misi.penjelasan)}<div class="aksi"><button class="btn emas" id="s-lanjut" type="button">${akhirLevel ? `Lanjut ke kuis level ${S.misi.level} →` : 'Misi berikutnya →'}</button></div></div>`;
    }
    return `<div class="hasil gagal"><b>Belum lulus.</b>${esc(h.pesan)}${h.sebab ? `<span class="sebab">Yang terjadi di simulasi: ${esc(h.sebab)}</span>` : ''}</div>`;
  }
  function kendaliSimHtml() {
    if (!S.sim) return '';
    const b = [];
    S.r.parts.forEach((p) => {
      const st = S.sim.st[p.id];
      if (p.tipe === 'pln3' || p.tipe === 'pln1') b.push(`<div class="baris"><span>-${p.id} sumber PLN</span><span><button class="btn kecil" data-sim="padam" data-id="${p.id}" type="button">${st.padam ? 'Nyalakan' : 'Padamkan'}</button>${p.tipe === 'pln3' ? ` <button class="btn kecil" data-sim="hilang" data-id="${p.id}" type="button">${st.hilang ? 'Pulihkan L3' : 'Hilangkan L3'}</button>` : ''}</span></div>`);
      if (p.tipe === 'genset') b.push(`<div class="baris"><span>-${p.id} genset</span><button class="btn kecil" data-sim="genset" data-id="${p.id}" type="button">${st.jalan ? 'Matikan' : 'Hidupkan'}</button></div>`);
      if (p.tipe === 'pelampung') b.push(`<div class="baris"><span>Pemakaian air tandon</span><button class="btn kecil" data-sim="pakai" type="button">${S.pakai ? 'Hentikan' : 'Mulai'}</button></div>`);
      const tb = M.TIPE[p.tipe].tombolSim;
      if (tb) b.push(`<div class="baris"><span>-${esc(p.id)}${p.prop.label ? ' ' + esc(String(p.prop.label).replace(/_/g, ' ')) : ''}${bacaan(p, st)}</span><span>${tb.map((x) => `<button class="btn kecil" data-sim="aksi:${x.aksi}" data-id="${esc(p.id)}" type="button"${x.boleh && !x.boleh(st) ? ' disabled' : ''}>${esc(x.label(st, p))}</button>`).join(' ')}</span></div>`);
    });
    return `<div class="kendali-sim"><div class="lv">Kendali simulasi</div>
      <div class="baris"><span>Kecepatan waktu</span><span><button class="btn kecil ${S.cepat === 1 ? 'utama' : ''}" data-sim="cepat1" type="button">×1</button> <button class="btn kecil ${S.cepat === 10 ? 'utama' : ''}" data-sim="cepat10" type="button">×10</button></span></div>
      ${b.join('')}<p class="kecil">${LAB.id === 'motor' || !S.misi ? 'Klik MCB dan saklar untuk ON/OFF, tekan dan tahan tombol, klik saklar pilih untuk memutarnya, klik TOR untuk reset.' : 'Klik pengaman untuk menaikkan atau menurunkan tuasnya, klik alat untuk menyalakannya, klik titik gangguan untuk menutupnya. Buka Kurva I–t untuk melihat kapan tiap pengaman trip.'}</p></div>`;
  }
  // Nilai terukur singkat di samping tombol simulasi (tegangan sentuh, arus sisa)
  function bacaan(p, st) {
    if (!st) return '';
    if (p.tipe === 'alat' && st.sentuh) return ` <small>· sentuh ${Math.round(st.vSentuh || 0)} V, ${Math.round((st.iOrang || 0) * 1000)} mA</small>`;
    if ((p.tipe === 'rcd' || p.tipe === 'rcbo') && st.residu != null) return ` <small>· arus sisa ${st.residu >= 1 ? koma(st.residu) + ' A' : Math.round(st.residu * 1000) + ' mA'}</small>`;
    return '';
  }
  function propHtml() {
    const p = S.r.parts.find((x) => x.id === S.pilihP); if (!p) return '';
    const tp = M.TIPE[p.tipe];
    let f = '';
    if (p.tipe === 'ol') f += `<label>Setelan arus Ir (A) <input id="p-ir" data-prop="ir" type="number" step="0.1" min="0.5" max="100" value="${esc(p.prop.ir)}"></label>`;
    if (p.tipe === 'timer' || p.tipe === 'timerOff') f += `<label>Waktu tunda (detik) <input id="p-t" data-prop="t" type="number" step="0.5" min="0.5" max="120" value="${esc(p.prop.t)}"></label>`;
    if (!S.misi && (p.tipe === 'mcb1' || p.tipe === 'mcb3')) f += `<label>Rating (A) <select id="p-rating" data-prop="rating">${[2, 4, 6, 10, 16, 20, 25, 32, 40, 63].map((v) => `<option ${+p.prop.rating === v ? 'selected' : ''}>${v}</option>`).join('')}</select></label><label>Kurva <select id="p-kurva" data-prop="kurva">${['B', 'C', 'D'].map((v) => `<option ${(p.prop.kurva || 'C') === v ? 'selected' : ''}>${v}</option>`).join('')}</select></label>`;
    if (!S.misi && tp.motor) f += `<label>Arus nominal In (A) <input id="p-in" data-prop="in" type="number" step="0.1" min="0.5" max="200" value="${esc(p.prop.in || 11)}"></label>`;
    if (!S.misi && p.tipe === 'rel') f += `<label>Jenis rel <select id="p-jenis" data-prop="jenis">${['N', 'PE'].map((v) => `<option ${(p.prop.jenis || 'N') === v ? 'selected' : ''}>${v}</option>`).join('')}</select></label>`;
    (tp.setelan || []).forEach((d) => {
      const kini = p.prop[d.k] != null ? p.prop[d.k] : d.pilih[0];
      f += `<label>${esc(d.label)} <select id="p-${esc(d.k)}" data-prop="${esc(d.k)}"${S.sim ? ' disabled' : ''}>${d.pilih.map((v) => `<option value="${esc(v)}" ${String(kini) === String(v) ? 'selected' : ''}>${esc(String(v).replace('.', ','))}</option>`).join('')}</select></label>`;
    });
    if (tp.setelan && S.sim) f += '<p class="kecil">Hentikan simulasi untuk mengubah setelan.</p>';
    const st = S.sim && S.sim.st[p.id];
    if (st && st.arus != null && (tp.pengaman || /^kabel/.test(p.tipe))) f += `<p class="kecil">Arus saat ini: <b>${KV ? KV.arusTeks(Math.max(st.arus, 1e-4)) : koma(st.arus) + ' A'}</b>${st.trip ? ' · <b>TRIP</b>' : ''}</p>`;
    if (!S.misi && p.tipe === 'pilot') f += `<label>Warna <select id="p-warna" data-prop="warna">${['hijau', 'merah', 'kuning', 'putih', 'biru'].map((v) => `<option ${(p.prop.warna || 'hijau') === v ? 'selected' : ''}>${v}</option>`).join('')}</select></label>`;
    return `<div class="prop"><div class="lv">Komponen terpilih · -${esc(p.id)}</div><p><b>${esc(tp.nama)}</b></p><p class="kecil">${esc(tp.spek(p))}</p>${f}</div>`;
  }
  function aksiSim(a, id) {
    if (a === 'cepat1') S.cepat = 1; else if (a === 'cepat10') S.cepat = 10;
    else if (a === 'pakai') { S.pakai = !S.pakai; if (S.sim) S.sim.pakaiAir = S.pakai; }
    else if (S.sim && a === 'padam') M.kendali(S.sim, id, 'padam');
    else if (S.sim && a === 'hilang') M.kendali(S.sim, id, 'hilang', S.sim.st[id].hilang ? null : 'L3');
    else if (S.sim && a === 'genset') M.kendali(S.sim, id, 'genset');
    else if (S.sim && a.startsWith('aksi:')) M.kendali(S.sim, id, a.slice(5));
    gambarKartu(); render();
  }

  /* ---------- Periksa & petunjuk ---------- */
  function periksa() {
    const h = M.ujiMisi(S.misi, S.r);
    S.hasil = { lulus: h.lulus, pesan: h.pesan, sebab: h.sebab };
    if (h.lulus) { prog.selesai[S.misi.id] = Date.now(); simpan(); }
    S.lipat = false;
    gambarKartu();
    const el = $('#s-hasil'); if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' });
  }
  function petunjukGangguan() {
    const putus = S.r.wires.find((w) => w.putus);
    let teks;
    const tk = (x) => '-' + x.replace('.', ':');
    if (!S.pakaiMeter && LAB.id === 'motor') teks = 'Mulai dengan mengukur. Jalankan simulasi, pilih Multimeter, lalu ukur tegangan dari rel netral ke titik-titik jalur kendali secara berurutan.';
    else if (putus) { S.tanda = [putus.a, putus.b]; teks = `Ukur kabel ${tk(putus.a)} – ${tk(putus.b)}. Kalau ujung yang satu bertegangan dan ujung lainnya tidak, kabel itu putus: klik kabelnya lalu pilih Ganti kabel.`; }
    else {
      const uf = netSolusi(M.parsKabel(S.misi.solusi));
      const lebih = S.r.wires.find((w) => uf(w.a) !== uf(w.b));
      if (lebih) { S.pilihW = lebih.id; teks = `Periksa kabel ${tk(lebih.a)} – ${tk(lebih.b)} (terpilih di meja). Apakah kabel ini memang seharusnya ada?`; }
      else { const k = M.kabelKurang(S.r, M.parsKabel(S.misi.solusi))[0]; if (k) { S.tanda = [k.a, k.b]; teks = `Ada sambungan yang belum ada antara ${tk(k.a)} dan ${tk(k.b)}.`; } else teks = 'Sambungan sudah sesuai. Jalankan simulasi lalu Periksa misi.'; }
    }
    pesan(teks, 'info', 9000); render();
  }
  function netSolusi(sol) {
    const p = new Map(); const f = (x) => { if (!p.has(x)) p.set(x, x); const y = p.get(x); if (y === x) return x; const r = f(y); p.set(x, r); return r; };
    sol.forEach((w) => p.set(f(w.a), f(w.b)));
    S.r.parts.filter((q) => q.tipe === 'rel').forEach((q) => [2, 3, 4, 5, 6].forEach((i) => p.set(f(q.id + '.' + i), f(q.id + '.1'))));
    return f;
  }

  /* ---------- Simulasi ---------- */
  function animasi(sim) {
    sim.r.parts.forEach((p) => {
      const s = sim.st[p.id];
      if (M.TIPE[p.tipe].motor) s._sudut = ((s._sudut || 0) + (s.putar || 0) * 38) % 360;
      if (p.tipe === 'lampu' || p.tipe === 'pilot') { const v = sim.ukurTegangan(p.id + '.X1', p.id + '.X2'); s._terang = s.putus ? 0 : Math.min(1, (v / 230) ** 2); }
    });
  }
  function mulaiSim() {
    S.sim = new M.Simulasi(S.r);
    S.r.parts.forEach((p) => { if ((p.tipe === 'mcb1' || p.tipe === 'mcb3' || M.TIPE[p.tipe].pengaman) && p.prop.on !== false) S.sim.st[p.id].on = true; });
    S.sim.pakaiAir = S.pakai;
    S.mulai = null; S.pilihW = null;
    let lalu = performance.now(), tumpuk = 0, n = 0;
    const loop = (t) => {
      if (!S || !S.sim) return;
      tumpuk += Math.min(0.25, (t - lalu) / 1000) * S.cepat; lalu = t;
      let k = 0; while (tumpuk >= 0.05 && k < 60) { S.sim.langkah(0.05); tumpuk -= 0.05; k++; }
      if (S.sim.galat) { pesan(S.sim.galat.teks, 'galat', 12000); berhentiSim(); return; }
      if (++n % 2 === 0) { render(); tampilLog(); }
      if (n % 6 === 0) { const sig = tandaKartu(); if (sig !== S.sigKartu) { S.sigKartu = sig; gambarKartu(); } }
      putar = requestAnimationFrame(loop);
    };
    putar = requestAnimationFrame(loop);
    const b = $('#t-sim'); b.textContent = '■ Hentikan'; b.classList.add('jalan');
    $('#mode').textContent = 'Simulasi berjalan';
    gambarKartu();
  }
  // Tanda keadaan yang memengaruhi kartu (tombol aktif, arus terbaca): kartu digambar ulang hanya bila berubah.
  function tandaKartu() {
    return S.r.parts.map((p) => { const st = S.sim.st[p.id] || {}; return [st.on, st.trip, st.putus, st.gangguan, st.sentuh, st.uji, Math.round((st.vSentuh || 0) / 5), Math.round((st.residu || 0) * 200)].join(','); }).join('|') + (S.pilihP ? '#' + S.pilihP + Math.round((S.sim.st[S.pilihP] || {}).arus || 0) : '');
  }
  function berhentiSim() {
    if (putar) cancelAnimationFrame(putar); putar = null;
    if (!S) return;
    S.simLalu = S.sim; S.sim = null;
    const b = $('#t-sim'); if (b) { b.textContent = '▶ Simulasikan'; b.classList.remove('jalan'); }
    const md = $('#mode'); if (md) md.textContent = 'Mode rancang';
    gambarKartu(); render(); tampilMeter();
  }
  function berhenti() { if (putar) cancelAnimationFrame(putar); if (putarHero) cancelAnimationFrame(putarHero); putar = putarHero = null; S = null; }
  let logLama = null;
  function tampilLog() {
    if (!S.sim) return;
    const akhir = S.sim.pesan[S.sim.pesan.length - 1];
    if (akhir && akhir !== logLama) { logLama = akhir; pesan(akhir.teks, akhir.jenis, 7000); }
    tampilMeter();
  }
  function pesan(teks, jenis, ms) {
    const el = $('#log'); if (!el) return;
    const d = document.createElement('div'); d.className = jenis || 'info'; d.textContent = teks;
    el.appendChild(d); while (el.children.length > 3) el.removeChild(el.firstChild);
    setTimeout(() => d.remove(), ms || 5000);
  }

  /* ---------- Multimeter ---------- */
  function tampilMeter() {
    const el = $('#meter'); if (!el) return;
    el.hidden = S.alat !== 'meter';
    if (el.hidden) return;
    const [a, b] = S.probe;
    let nilai = '----', satuan = '', mode = S.sim ? 'V~ AC' : 'Ω';
    if (a && b) {
      if (S.sim) { const v = S.sim.ukurTegangan(a, b); nilai = v < 0.5 ? '0,0' : koma(v, v < 100 ? 1 : 0); satuan = 'V'; }
      else { const r = new M.Simulasi(S.r).ukurResistansi(a, b); if (r === Infinity) nilai = 'OL'; else if (r >= 1000) { nilai = koma(r / 1000, r > 1e5 ? 0 : 2); satuan = 'kΩ'; } else { nilai = koma(r, r < 10 ? 2 : 0); satuan = 'Ω'; } }
    }
    const tk = (x) => (x ? '-' + x.replace('.', ':') : '—');
    el.innerHTML = `<div class="mm"><span>MULTIMETER</span><span>${mode}</span></div><div class="lyr">${nilai}<small> ${satuan}</small></div>
      <div class="ket"><span class="pr merah"></span>${esc(tk(a))}<br><span class="pr hitam"></span>${esc(tk(b))}<br>${a && b ? 'Klik terminal lain untuk mengukur lagi.' : 'Klik terminal untuk menempelkan probe.'}${S.sim ? '' : '<br>Panel padam: mengukur hambatan.'}</div>`;
  }

  /* ---------- Render meja ---------- */
  function render() {
    const svg = $('#papan'); if (!svg || !S || !S.view) return;
    if (S.sim) animasi(S.sim);
    const L = S.misi && !S.sim ? langkahMisi() : null;
    const arah = L && (L.lepas || L.berikut) ? [(L.lepas || L.berikut).a, (L.lepas || L.berikut).b] : [];
    const v = S.view;
    svg.setAttribute('viewBox', `${v.x} ${v.y} ${v.w} ${v.h}`);
    svg.innerHTML = G.meja(S.r, { st: S.sim ? S.sim.st : {}, skema: prog.setel.skema, bentuk: prog.setel.bentuk, pilihW: S.pilihW, pilihP: S.pilihP, mulai: S.mulai, tanda: S.tanda, probe: S.probe, arah })
      + '<line id="pratinjau" stroke="#f08a24" stroke-width="2.5" stroke-dasharray="7 5" pointer-events="none" visibility="hidden"/>';
    garisPratinjau();
    const sel = S.r.wires.find((w) => w.id === S.pilihW);
    const hb = $('#t-hapus'); if (hb) { hb.disabled = !!S.sim || (!S.pilihW && !(S.pilihP && !S.misi)); hb.textContent = sel && sel.putus ? 'Ganti kabel' : 'Hapus'; }
    const u = $('#t-undo'), rd = $('#t-redo'); if (u) u.disabled = !S.riwayat.length || !!S.sim; if (rd) rd.disabled = !S.maju.length || !!S.sim;
  }
  function garisPratinjau() {
    const g = document.getElementById('pratinjau'); if (!g || !S) return;
    const a = S.mulai && S.kursor ? G.posTerm(S.r, S.mulai) : null;
    if (!a) { g.setAttribute('visibility', 'hidden'); return; }
    g.setAttribute('x1', a.x); g.setAttribute('y1', a.y); g.setAttribute('x2', S.kursor.x); g.setAttribute('y2', S.kursor.y); g.setAttribute('visibility', 'visible');
  }

  /* ---------- Tampilan (geser & perbesar) ---------- */
  function pasView() {
    const svg = $('#papan'); if (!svg || !S) return;
    const b = G.batas(S.r.parts, 50), rect = svg.getBoundingClientRect();
    // Sisakan ruang untuk kartu misi: kanan di layar lebar, bawah di HP
    const kartu = $('#kartu'), kr = kartu ? kartu.getBoundingClientRect() : { width: 0, height: 0 };
    const hp = matchMedia('(max-width: 860px)').matches;
    const W = rect.width || 1000, H = rect.height || 700;
    const lebar = Math.max(200, W - (hp ? 0 : kr.width + 32)), tinggi = Math.max(160, H - (hp ? kr.height + 8 : 0));
    const k = Math.max(b.w / lebar, b.h / tinggi);
    S.view = { x: b.x - (lebar * k - b.w) / 2, y: b.y - (tinggi * k - b.h) / 2, w: W * k, h: H * k };
  }
  function titik(e) {
    const svg = $('#papan'); const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
    const m = svg.getScreenCTM(); return m ? pt.matrixTransform(m.inverse()) : { x: 0, y: 0 };
  }
  function zoomDi(px, py, f) {
    const v = S.view, w = Math.min(8000, Math.max(220, v.w * f)), k = w / v.w;
    S.view = { x: px - (px - v.x) * k, y: py - (py - v.y) * k, w, h: v.h * k }; render();
  }

  /* ---------- Acara pointer & keyboard ---------- */
  function pasangAcara() {
    const svg = $('#papan');
    let seret = null, tahan = null;
    const jari = new Map(); let cubit = null;
    svg.addEventListener('pointerdown', (e) => {
      jari.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (jari.size === 2) { const [p1, p2] = [...jari.values()]; cubit = { d: Math.hypot(p1.x - p2.x, p1.y - p2.y) }; seret = null; return; }
      const t = e.target.closest('[data-t]'), w = e.target.closest('[data-w]'), p = e.target.closest('[data-p]');
      const pt = titik(e);
      if (t) { klikTerminal(t.dataset.t); e.preventDefault(); return; }
      if (S.sim && p) {
        const part = S.r.parts.find((x) => x.id === p.dataset.p), tp = M.TIPE[part.tipe];
        if (tp.kendali === 'tekan') { M.kendali(S.sim, part.id, 'tekan'); tahan = part.id; svg.setPointerCapture(e.pointerId); }
        else if (tp.kendali === 'tuas') M.kendali(S.sim, part.id, 'tuas');
        else if (tp.kendali === 'kunci') M.kendali(S.sim, part.id, 'kunci');
        else if (tp.kendali === 'posisi') M.kendali(S.sim, part.id, 'posisi');
        else if (tp.kendali === 'reset') M.kendali(S.sim, part.id, 'reset');
        else if (tp.kendali === 'genset') { M.kendali(S.sim, part.id, 'genset'); gambarKartu(); }
        else if (tp.kendali === 'ganti' || tp.kendali === 'uji') M.kendali(S.sim, part.id, tp.kendali);
        if (tp.tombolSim || tp.pengaman) gambarKartu();
        render(); e.preventDefault(); return;
      }
      if (w && !S.sim) { S.pilihW = w.dataset.w; S.pilihP = null; gambarKartu(); render(); return; }
      if (p && !S.sim) {
        const part = S.r.parts.find((x) => x.id === p.dataset.p);
        seret = { jenis: 'part', id: part.id, dx: pt.x - part.x, dy: pt.y - part.y, gerak: false, awal: JSON.stringify(S.r) };
        svg.setPointerCapture(e.pointerId); return;
      }
      if (S.mulai) { S.mulai = null; render(); }
      seret = { jenis: 'geser', x: e.clientX, y: e.clientY, v: Object.assign({}, S.view) };
      svg.setPointerCapture(e.pointerId);
      if (S.pilihW || S.pilihP) { S.pilihW = S.pilihP = null; gambarKartu(); render(); }
    });
    svg.addEventListener('pointermove', (e) => {
      if (jari.has(e.pointerId)) jari.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (cubit && jari.size === 2) {
        const [p1, p2] = [...jari.values()], d = Math.hypot(p1.x - p2.x, p1.y - p2.y);
        if (d > 10) { const mid = titik({ clientX: (p1.x + p2.x) / 2, clientY: (p1.y + p2.y) / 2 }); zoomDi(mid.x, mid.y, cubit.d / d); cubit.d = d; }
        return;
      }
      if (S.mulai) { S.kursor = titik(e); garisPratinjau(); }
      if (!seret) return;
      if (seret.jenis === 'part') {
        const pt = titik(e), part = S.r.parts.find((x) => x.id === seret.id);
        const nx = Math.round((pt.x - seret.dx) / 10) * 10, ny = Math.round((pt.y - seret.dy) / 10) * 10;
        if (nx !== part.x || ny !== part.y) { part.x = nx; part.y = ny; seret.gerak = true; render(); }
      } else {
        const rect = svg.getBoundingClientRect(), k = S.view.w / rect.width;
        S.view.x = seret.v.x - (e.clientX - seret.x) * k; S.view.y = seret.v.y - (e.clientY - seret.y) * k; render();
      }
    });
    const lepas = (e) => {
      jari.delete(e.pointerId); if (jari.size < 2) cubit = null;
      if (tahan && S && S.sim) { M.kendali(S.sim, tahan, 'lepas'); render(); }
      tahan = null;
      if (seret && seret.jenis === 'part') {
        if (seret.gerak) { S.riwayat.push(seret.awal); S.maju = []; simpanMeja(); }
        else { S.pilihP = seret.id; S.pilihW = null; S.lipat = false; gambarKartu(); render(); }
      }
      seret = null;
    };
    svg.addEventListener('pointerup', lepas);
    svg.addEventListener('pointercancel', lepas);
    svg.addEventListener('wheel', (e) => { e.preventDefault(); const pt = titik(e); zoomDi(pt.x, pt.y, e.deltaY > 0 ? 1.12 : 1 / 1.12); }, { passive: false });
    svg.addEventListener('contextmenu', (e) => e.preventDefault());
    let ukuranLama = '';
    const ro = new ResizeObserver(() => { const r = svg.getBoundingClientRect(), k = Math.round(r.width) + 'x' + Math.round(r.height); if (S && r.width && k !== ukuranLama) { ukuranLama = k; pasView(); render(); } });
    ro.observe(svg);
    $('#t-sim').addEventListener('click', () => (S.sim ? berhentiSim() : mulaiSim()));
    $('#t-meter').addEventListener('click', () => { S.alat = S.alat === 'meter' ? null : 'meter'; S.probe = []; S.mulai = null; if (S.alat) S.pakaiMeter = true; $('#t-meter').classList.toggle('aktif', S.alat === 'meter'); tampilMeter(); render(); });
    $('#t-undo').addEventListener('click', urungkan);
    $('#t-redo').addEventListener('click', ulangi);
    $('#t-hapus').addEventListener('click', hapusPilihan);
    $('#t-pas').addEventListener('click', () => { pasView(); render(); });
    const zoomTengah = (f) => { const v = S.view; zoomDi(v.x + v.w / 2, v.y + v.h / 2, f); };
    $('#t-kecil').addEventListener('click', () => zoomTengah(1.25));
    $('#t-besar').addEventListener('click', () => zoomTengah(0.8));
    $('#t-gambar').addEventListener('click', bukaGambar);
    $('#t-kurva').addEventListener('click', bukaKurva);
    const tb = $('#t-tambah'); if (tb) tb.addEventListener('click', bukaTambah);
  }
  function klikTerminal(id) {
    if (S.alat === 'meter') { S.probe = S.probe.length >= 2 ? [id] : S.probe.concat(id); tampilMeter(); render(); return; }
    if (S.sim) { pesan('Hentikan simulasi dulu untuk memasang kabel.', 'info', 3000); return; }
    if (!S.mulai) { S.mulai = id; S.pilihW = null; render(); return; }
    if (S.mulai === id) { S.mulai = null; render(); return; }
    const ada = S.r.wires.some((w) => (w.a === S.mulai && w.b === id) || (w.a === id && w.b === S.mulai));
    if (!ada) { catatRiwayat(); S.r.wires.push({ id: 'u' + (S.idn++), a: S.mulai, b: id }); S.hasil = null; }
    S.mulai = null; S.kursor = null; S.tanda = []; simpanMeja(); gambarKartu(); render();
  }
  function hapusPilihan() {
    if (S.sim) return;
    if (S.pilihW) {
      catatRiwayat();
      const w = S.r.wires.find((x) => x.id === S.pilihW);
      if (w && w.putus) { w.putus = false; w.id = 'u' + (S.idn++); pesan('Kabel diganti dengan yang baru.', 'info', 3000); }
      else S.r.wires = S.r.wires.filter((x) => x.id !== S.pilihW);
      S.tanda = []; selesaiUbah(); return;
    }
    if (S.pilihP && !S.misi) {
      catatRiwayat(); const id = S.pilihP;
      S.r.parts = S.r.parts.filter((p) => p.id !== id); S.r.wires = S.r.wires.filter((w) => !w.a.startsWith(id + '.') && !w.b.startsWith(id + '.'));
      selesaiUbah();
    }
  }
  document.addEventListener('keydown', (e) => {
    if (!S || /INPUT|SELECT|TEXTAREA/.test((e.target.tagName || ''))) return;
    if (e.key === 'Escape') { S.mulai = null; S.tanda = []; if (S.alat) { S.alat = null; S.probe = []; $('#t-meter').classList.remove('aktif'); tampilMeter(); } render(); }
    else if (e.key === 'Delete' || e.key === 'Backspace') { if (S.pilihW || S.pilihP) { e.preventDefault(); hapusPilihan(); } }
    else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); urungkan(); }
    else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') { e.preventDefault(); ulangi(); }
  });

  /* ---------- Tambah komponen (lab bebas) ---------- */
  const AWALAN = { pln3: 'PLN', pln1: 'PLN', genset: 'G', mcb1: 'F', mcb3: 'F', kontaktor: 'K', ol: 'F', motor3: 'M', motor6: 'M', tombolNO: 'S', tombolNC: 'S', tombol2: 'S', darurat: 'S', saklar: 'S', tukar: 'S', lampu: 'E', pilot: 'H', timer: 'KT', timerOff: 'KT', selektor2: 'S', selektor3: 'S', rpf: 'A', pelampung: 'B', rel: 'X', trafoTN: 'S', trafoTT: 'S', trafoTN3: 'S', kabel: 'W', kabel3: 'W', mcbk1: 'F', mcbk3: 'F', sekring: 'F', rcd: 'Q', rcbo: 'Q', mccb: 'Q', pmt: 'Q', elektroda: 'RA', gangguan: 'G', alat: 'E', beban3: 'E', penguji: 'T' };
  const PROP_AWAL = { mcb1: { rating: 6, kurva: 'C' }, mcb3: { rating: 16, kurva: 'C' }, ol: { ir: 11 }, motor3: { in: 11, kw: 5.5 }, motor6: { in: 11, kw: 5.5 }, timer: { t: 5 }, timerOff: { t: 5 }, pilot: { warna: 'hijau' }, rel: { jenis: 'N' }, pelampung: { level: 15 }, kabel: { panjang: 20, luas: 2.5 }, kabel3: { panjang: 30, luas: 10 }, mcbk1: { rating: 16, kurva: 'C' }, mcbk3: { rating: 32, kurva: 'C' }, sekring: { rating: 16 }, rcd: { idn: 30, jenis: 'umum' }, rcbo: { rating: 16, kurva: 'C', idn: 30 }, mccb: { in: 100, ir: 1, isd: 0, tsd: 0.1, ii: 10 }, pmt: { is: 50, tms: 0.1, ib: 0, io: 0, to: 0.3 }, elektroda: { ra: 30 }, alat: { daya: 2000, label: 'Pemanas' }, beban3: { daya: 27 }, penguji: { kali: 1, idn: 30 } };
  const miniBox = (k) => { const tp = M.TIPE[k]; return `-30 -40 ${tp.w + 60} ${tp.h + 80}`; };
  const miniPart = (k) => G.meja({ parts: [{ id: AWALAN[k], tipe: k, x: 0, y: 0, prop: salin(PROP_AWAL[k] || {}) }], wires: [] }, { skema: prog.setel.skema }).replace(/<rect x="-6000"[^>]*\/>/, '').replace(/data-t="[^"]*"/g, '');
  function bukaTambah() {
    const lap = document.createElement('div'); lap.className = 'lapis';
    lap.innerHTML = `<div class="kartu-lapis" role="dialog" aria-label="Tambah komponen" style="max-width:760px"><header><h3>Tambah komponen</h3><button class="btn" data-tutup type="button">Tutup</button></header>
      <div class="badan"><div class="rak">${Object.keys(M.TIPE).map((k) => `<button class="rak-item" data-tipe="${k}" type="button"><svg viewBox="${miniBox(k)}" aria-hidden="true">${miniPart(k)}</svg><span>${esc(M.TIPE[k].nama)}</span></button>`).join('')}</div></div></div>`;
    document.body.appendChild(lap);
    lap.addEventListener('click', (e) => {
      if (e.target === lap || e.target.closest('[data-tutup]')) { lap.remove(); return; }
      const b = e.target.closest('[data-tipe]'); if (!b) return;
      const tipe = b.dataset.tipe, aw = AWALAN[tipe];
      let i = 1; while (S.r.parts.some((p) => p.id === aw + (aw === 'PLN' && i === 1 ? '' : i))) i++;
      const id = aw + (aw === 'PLN' && i === 1 ? '' : i);
      catatRiwayat();
      S.r.parts.push({ id, tipe, x: Math.round((S.view.x + S.view.w / 2) / 10) * 10, y: Math.round((S.view.y + S.view.h / 2) / 10) * 10, prop: salin(PROP_AWAL[tipe] || {}) });
      lap.remove(); S.pilihP = id; selesaiUbah();
    });
  }

  /* ---------- Gambar kerja ---------- */
  function lembarSvg() {
    const r = S.r, b = G.batas(r.parts, 50), skema = prog.setel.skema;
    const kab = M.daftarKabel(r, skema);
    const isi = G.meja(r, { mono: true, nomor: true, skema, bentuk: prog.setel.bentuk });
    const judul = S.misi ? S.misi.judul : 'Rangkaian lab bebas';
    const W = b.w, H = b.h + 72, x = b.x, y = b.y;
    const kepala = `<rect x="${x}" y="${y + b.h + 8}" width="${W}" height="60" fill="#fff" stroke="#000"/>
      <text x="${x + 12}" y="${y + b.h + 30}" font-size="14" font-weight="700" font-family="Inter,sans-serif">${esc(judul)}</text>
      <text x="${x + 12}" y="${y + b.h + 47}" font-size="10" font-family="Inter,sans-serif">Diagram pengawatan dari rangkaian peserta · ${r.parts.length} komponen · ${kab.length} kabel · warna kabel ${skema === 'puil' ? 'PUIL 2011' : 'lama (R-S-T)'}</text>
      <text x="${x + 12}" y="${y + b.h + 61}" font-size="9" font-family="Inter,sans-serif">Gambar latihan Electra Bengkel Listrik, bukan gambar instalasi. ${new Date().toLocaleDateString('id-ID')}</text>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${W} ${H}" width="${Math.round(W)}" height="${Math.round(H)}"><rect x="${x}" y="${y}" width="${W}" height="${H}" fill="#fff"/>${isi}${kepala}</svg>`;
  }
  function bukaGambar() {
    const r = S.r, skema = prog.setel.skema;
    const lap = document.createElement('div'); lap.className = 'lapis';
    const komp = M.daftarKomponen(r), kab = M.daftarKabel(r, skema), jalur = M.jalurArus(r);
    const svg = lembarSvg();
    const tab = {
      diagram: `<div class="lembar">${svg}</div>`,
      komponen: `<div class="gulir"><table class="tb"><thead><tr><th>Tag</th><th>Komponen</th><th>Spesifikasi (contoh)</th></tr></thead><tbody>${komp.map((k) => `<tr><td>-${esc(k.tag)}</td><td>${esc(k.nama)}</td><td>${esc(k.spek)}</td></tr>`).join('')}</tbody></table></div>`,
      kabel: kab.length ? `<div class="gulir"><table class="tb"><thead><tr><th>No</th><th>Dari</th><th>Ke</th><th>Fungsi</th><th>Warna</th><th>Ukuran (contoh)</th></tr></thead><tbody>${kab.map((k) => `<tr><td>${k.no}</td><td>-${esc(k.dari)}</td><td>-${esc(k.ke)}</td><td>${esc(k.fungsi)}</td><td>${esc(k.warna)}</td><td>${esc(k.ukuran)}</td></tr>`).join('')}</tbody></table></div>` : '<p>Belum ada kabel.</p>',
      jalur: jalur.length ? `<p class="kecil">Setiap baris adalah satu lintasan arus kendali dari fasa ke netral, disusun dari kabel Anda.</p><ol class="jalur">${jalur.map((j) => `<li>L → ${j.map(esc).join(' → ')} → N</li>`).join('')}</ol>` : '<p>Belum ada lintasan arus kendali dari fasa ke netral.</p>'
    };
    lap.innerHTML = `<div class="kartu-lapis" role="dialog" aria-label="Gambar kerja"><header><h3>Gambar kerja</h3>
      <div class="tabs"><button class="tab aktif" data-tab="diagram" type="button">Diagram pengawatan</button><button class="tab" data-tab="komponen" type="button">Daftar komponen</button><button class="tab" data-tab="kabel" type="button">Daftar kabel</button><button class="tab" data-tab="jalur" type="button">Jalur arus kendali</button></div>
      <button class="btn" data-unduh type="button">Unduh SVG</button><button class="btn" data-cetak type="button">Cetak / PDF</button><button class="btn" data-tutup type="button">Tutup</button></header>
      <div class="badan" id="g-badan">${tab.diagram}</div></div>`;
    document.body.appendChild(lap);
    lap.addEventListener('click', (e) => {
      if (e.target === lap || e.target.closest('[data-tutup]')) { lap.remove(); return; }
      const t = e.target.closest('[data-tab]');
      if (t) { lap.querySelectorAll('.tab').forEach((x) => x.classList.toggle('aktif', x === t)); $('#g-badan', lap).innerHTML = tab[t.dataset.tab]; }
      if (e.target.closest('[data-unduh]')) {
        const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
        a.download = 'gambar-kerja-' + (S.misi ? S.misi.id : 'lab-bebas') + '.svg'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
      }
      if (e.target.closest('[data-cetak]')) { lap.querySelectorAll('.tab').forEach((x) => x.classList.toggle('aktif', x.dataset.tab === 'diagram')); $('#g-badan', lap).innerHTML = tab.diagram; window.print(); }
    });
  }

  /* ---------- Kurva waktu-arus ---------- */
  function bukaKurva() {
    if (!KV || !M.kurvaPengaman) return;
    const kLebih = M.kurvaPengaman(S.r), kSisa = M.kurvaSisa(S.r);
    let mode = kLebih.length ? 'lebih' : 'sisa';
    const sim = S.sim || S.simLalu;
    // Titik trip dari simulasi terakhir: arus saat trip dan waktu menurut kurvanya
    const titik = (kurva) => (sim ? kurva.map((k) => {
      const st = sim.st[k.id]; if (!st || st.arusTrip == null) return null;
      const t = k.t(st.arusTrip); if (!isFinite(t)) return null;
      return { id: k.id, I: st.arusTrip, t, teks: `-${k.id} trip · ${KV.arusTeks(st.arusTrip)} · ${KV.waktuTeks(t)}` };
    }).filter(Boolean) : []);
    const lap = document.createElement('div'); lap.className = 'lapis';
    lap.innerHTML = `<div class="kartu-lapis" role="dialog" aria-label="Kurva waktu-arus" style="max-width:900px"><header><h3>Kurva waktu-arus (I–t)</h3>
      ${kLebih.length && kSisa.length ? '<div class="tabs"><button class="tab" data-mode="lebih" type="button">Arus lebih</button><button class="tab" data-mode="sisa" type="button">Arus sisa (RCD)</button></div>' : ''}
      <button class="btn" data-tutup type="button">Tutup</button></header><div class="badan" id="kv-badan"></div></div>`;
    document.body.appendChild(lap);
    const gambar = () => {
      const kurva = mode === 'lebih' ? kLebih : kSisa, tt = titik(kurva);
      lap.querySelectorAll('[data-mode]').forEach((x) => x.classList.toggle('aktif', x.dataset.mode === mode));
      const lebihDari = kurva.length > KV.WARNA.length ? `<p class="kecil">Hanya ${KV.WARNA.length} pengaman pertama yang digambar.</p>` : '';
      const baris = KV.tabel(kurva, mode);
      $('#kv-badan', lap).innerHTML = `<p class="kecil">${mode === 'lebih' ? 'Tiap garis menunjukkan berapa lama pengaman membiarkan arus tertentu mengalir sebelum memutus. Pengaman induk selektif bila garisnya berada di atas garis pengaman cabang pada arus gangguan.' : 'Waktu trip RCD menurut arus sisa. Di bawah ±80% IΔn RCD tidak trip. RCD tipe S sengaja ditunda agar RCD cabang memutus lebih dulu.'} Kurva disederhanakan dari bentuk khas lembar data (contoh).</p>
        <ul class="kv-legenda">${kurva.slice(0, KV.WARNA.length).map((k, i) => `<li><svg width="30" height="10" aria-hidden="true"><line x1="0" y1="5" x2="30" y2="5" stroke="${KV.WARNA[i]}" stroke-width="2.5" ${KV.GARIS[i] ? `stroke-dasharray="${KV.GARIS[i]}"` : ''}/></svg>${esc(k.nama)}</li>`).join('')}</ul>
        <div class="kv-bungkus"><svg id="kv-svg" viewBox="0 0 ${KV.W} ${KV.H}" role="img" aria-label="Grafik waktu trip terhadap arus, skala log-log">${KV.svg(kurva, { mode, titik: tt })}</svg><div class="kv-tip" id="kv-tip" hidden></div></div>
        ${tt.length ? `<p class="kecil">Titik bulat: trip terakhir di simulasi. ${tt.map((p) => esc(p.teks)).join(' · ')}</p>` : '<p class="kecil">Jalankan simulasi dan buat gangguan: titik trip akan muncul di grafik.</p>'}${lebihDari}
        <details class="lipatan"><summary>Lihat sebagai tabel</summary><div class="gulir"><table class="tb"><thead><tr><th>Arus</th>${kurva.slice(0, KV.WARNA.length).map((k) => `<th>-${esc(k.id)}</th>`).join('')}</tr></thead><tbody>${baris.map((b) => `<tr><td>${esc(b.teks)}</td>${b.t.map((x) => `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></details>`;
      const svg = $('#kv-svg', lap), tip = $('#kv-tip', lap), sk = KV.skala({ mode });
      const geser = (e) => {
        const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
        const m = svg.getScreenCTM(); if (!m) return; const q = pt.matrixTransform(m.inverse());
        const garis = $('#kv-silang', lap);
        if (q.x < sk.ML || q.x > sk.W - sk.MR) { garis.setAttribute('visibility', 'hidden'); tip.hidden = true; return; }
        const I = sk.Ix(q.x);
        garis.setAttribute('x1', q.x); garis.setAttribute('x2', q.x); garis.setAttribute('visibility', 'visible');
        tip.innerHTML = `<b>${esc(KV.arusTeks(I))}</b>${kurva.slice(0, KV.WARNA.length).map((k, i) => `<span><i style="background:${KV.WARNA[i]}"></i>-${esc(k.id)} ${esc(KV.waktuTeks(k.t(I)))}</span>`).join('')}`;
        const r = svg.getBoundingClientRect(), kanan = e.clientX - r.left > r.width * 0.6;
        tip.style.left = kanan ? '' : (e.clientX - r.left + 14) + 'px'; tip.style.right = kanan ? (r.right - e.clientX + 14) + 'px' : '';
        tip.style.top = Math.max(0, e.clientY - r.top - 20) + 'px'; tip.hidden = false;
      };
      svg.addEventListener('pointermove', geser);
      svg.addEventListener('pointerdown', geser);
      svg.addEventListener('pointerleave', () => { $('#kv-silang', lap).setAttribute('visibility', 'hidden'); tip.hidden = true; });
    };
    gambar();
    lap.addEventListener('click', (e) => {
      if (e.target === lap || e.target.closest('[data-tutup]')) { lap.remove(); return; }
      const t = e.target.closest('[data-mode]'); if (t) { mode = t.dataset.mode; gambar(); }
    });
  }

  /* ---------- Pengaturan ---------- */
  $('#btn-setel').addEventListener('click', () => {
    const lap = document.createElement('div'); lap.className = 'lapis';
    lap.innerHTML = `<div class="kartu-lapis" role="dialog" aria-label="Pengaturan" style="max-width:500px"><header><h3>Pengaturan</h3><button class="btn" data-tutup type="button">Tutup</button></header>
      <div class="badan prop">
        <label>Warna kabel <select id="set-skema"><option value="puil" ${prog.setel.skema === 'puil' ? 'selected' : ''}>PUIL 2011: L1 coklat, L2 hitam, L3 abu-abu</option><option value="lama" ${prog.setel.skema === 'lama' ? 'selected' : ''}>Lama: R merah, S kuning, T hitam</option></select></label>
        <label>Bentuk kabel <select id="set-bentuk"><option value="siku" ${prog.setel.bentuk !== 'lengkung' ? 'selected' : ''}>Siku lewat duct</option><option value="lengkung" ${prog.setel.bentuk === 'lengkung' ? 'selected' : ''}>Kabel lentur</option></select></label>
        <p class="kecil">Netral selalu biru dan PE hijau-kuning. Kabel kendali ikut warna fasa sumbernya. Tag komponen gaya IEC: -F1 pengaman, -K1 kontaktor, -S1 tombol, -M1 motor.</p>
        <div class="aksi"><button class="btn" id="set-reset" type="button">Hapus semua progres di peramban ini</button></div>
      </div></div>`;
    document.body.appendChild(lap);
    lap.addEventListener('change', () => { prog.setel.skema = $('#set-skema', lap).value; prog.setel.bentuk = $('#set-bentuk', lap).value; simpan(); if (S) render(); });
    lap.addEventListener('click', (e) => {
      if (e.target === lap || e.target.closest('[data-tutup]')) lap.remove();
      if (e.target.id === 'set-reset') { const b = e.target; if (b.dataset.yakin) { tulis({}); location.reload(); } else { b.dataset.yakin = '1'; b.textContent = 'Klik sekali lagi untuk menghapus'; } }
    });
  });

  window.BengkelUI = { keadaan: () => S, render, mulaiSim, berhentiSim, periksa };
  rute();
})();
