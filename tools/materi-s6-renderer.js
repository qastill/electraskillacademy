// Perender blok materi dan mind map untuk modul jalur S6. Disalin ke bagian
// bawah data/materi-s6.js oleh tools/build-materi-s6.mjs.
(function () {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MC = ['#d4af6a', '#5fcf98', '#6fb3ff', '#f07d6a', '#d8a7ff', '#ffd166'];
  // Satu bab materi pendalaman: Intinya → istilah → penjelasan bertahap → tabel →
  // contoh hitung → tips lapangan Indonesia → cek pemahaman (jawaban dilipat).
  // Paragraf lama berupa string tetap didukung.
  const babPendalaman = b => {
    const langkah = (b.p || []).map((x, i) => x && typeof x === 'object'
      ? `<div class="esa-pd-langkah"><h5><span>${i + 1}</span>${esc(x.k)}</h5><p>${esc(x.t)}</p></div>`
      : `<p>${esc(x)}</p>`).join('');
    return `<details class="esa-pendalaman"><summary>${esc(b.h)}</summary><div class="esa-pd-body">`
      + (b.intinya ? `<div class="esa-pd-intinya"><b>Intinya</b><p>${esc(b.intinya)}</p></div>` : '')
      + (Array.isArray(b.istilah) && b.istilah.length ? `<div class="esa-pd-istilah"><b>Istilah penting</b><dl>${b.istilah.map(x => `<dt>${esc(x.t)}</dt><dd>${esc(x.d)}</dd>`).join('')}</dl></div>` : '')
      + langkah
      + (b.tabel && Array.isArray(b.tabel.head) ? `<div class="esa-pd-tabel"><table><thead><tr>${b.tabel.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${(b.tabel.rows || []).map(rw => `<tr>${rw.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '')
      + (b.contoh ? `<div class="esa-pd-contoh"><b>Contoh hitung:</b> ${esc(b.contoh.soal)}<ol>${(b.contoh.langkah || []).map(x => `<li>${esc(x)}</li>`).join('')}</ol><b>Hasil:</b> ${esc(b.contoh.hasil)}</div>` : '')
      + (Array.isArray(b.tips) && b.tips.length ? `<div class="esa-pd-tips"><b>Tips lapangan Indonesia</b><ul>${b.tips.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : '')
      + (Array.isArray(b.cek) && b.cek.length ? `<div class="esa-pd-cek"><b>Cek pemahaman</b><p class="esa-materi-muted">Jawab dulu dalam hati, lalu buka jawabannya.</p>${b.cek.map((c, i) => `<details><summary>${i + 1}. ${esc(c.q)}</summary><p>${esc(c.a)}</p></details>`).join('')}</div>` : '')
      + '</div></details>';
  };
  // Mind map: SVG dua sisi untuk layar lebar (lebar dihitung dari isi supaya huruf
  // tetap terbaca), dan pohon HTML untuk layar sempit (teks bisa turun baris).
  window.esaMindmap = function (m, detail) {
    const B = m.b, right = B.filter((_, i) => i % 2 === 0), left = B.filter((_, i) => i % 2 === 1);
    const LH = 22, BH = 30, GAP = 18, CW = 190, ARM = 36, PAD = 8;
    const warna = i => MC[i % MC.length];
    const wPill = t => Math.min(280, Math.max(92, t.length * 7.8 + 28)), wLeaf = l => 28 + l.length * 7.3;
    const side = arr => arr.length ? Math.max(150, ...arr.map(b => Math.max(wPill(b.t), ...b.l.map(wLeaf)))) : 0;
    const WR = side(right), WL = side(left), armL = left.length ? ARM : 0;
    const W = Math.round(PAD + WL + armL + CW + ARM + WR + PAD), cx = PAD + WL + armL + CW / 2;
    const blockH = b => BH + b.l.length * LH + GAP, colH = arr => arr.reduce((x, b) => x + blockH(b), 0) - GAP;
    const kata = m.c.split(' '), baris = [];
    kata.forEach(k => { const n = baris.length - 1; if (n >= 0 && (baris[n] + ' ' + k).length <= 20) baris[n] += ' ' + k; else baris.push(k); });
    const CH = 26 + baris.length * 18, H = Math.max(colH(right), colH(left), CH) + 2 * PAD, out = [];
    const place = (arr, dir) => { let y = (H - colH(arr)) / 2; arr.forEach((b, i) => {
      const col = warna(dir > 0 ? i * 2 : i * 2 + 1), tw = wPill(b.t), near = cx + dir * (CW / 2 + ARM), px = dir > 0 ? near : near - tw, ny = y + BH / 2, sx = near + dir * 14;
      const idx = dir > 0 ? i * 2 : i * 2 + 1, t0 = (.15 + idx * .14).toFixed(2);
      out.push(`<path class="mm-g" pathLength="1" style="--d:${t0}s" d="M${cx + dir * CW / 2},${H / 2} C${cx + dir * (CW / 2 + 26)},${H / 2} ${near - dir * 26},${ny} ${near},${ny}" stroke="${col}" fill="none" stroke-width="2.5"/>`);
      out.push(`<g class="mm-n mm-b" style="--d:${(+t0 + .35).toFixed(2)}s" data-b="${idx}" tabindex="0" role="button" aria-label="Cabang ${esc(b.t)}" onclick="esaMapPilih(this)" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();esaMapPilih(this)}"><rect x="${px}" y="${y}" width="${tw}" height="${BH}" rx="15" fill="${col}"/><text x="${px + tw / 2}" y="${ny + 4.5}" text-anchor="middle" font-weight="700" font-size="13" fill="#0d0f1c">${esc(b.t)}</text></g>`);
      out.push(`<g class="mm-n" style="--d:${(+t0 + .55).toFixed(2)}s"><path d="M${sx},${y + BH} V${y + BH + (b.l.length - 1) * LH + 14}" stroke="${col}" fill="none" stroke-width="1.5" opacity=".75"/>${b.l.map((l, j) => { const ly = y + BH + j * LH + 14;
        return `<path d="M${sx},${ly} h${dir * 8}" stroke="${col}" stroke-width="1.5" opacity=".75"/><circle cx="${sx + dir * 8}" cy="${ly}" r="2.6" fill="${col}"/><text x="${sx + dir * 15}" y="${ly + 4.5}" text-anchor="${dir > 0 ? 'start' : 'end'}" font-size="13" fill="currentColor">${esc(l)}</text>`; }).join('')}</g>`);
      y += blockH(b); }); };
    place(right, 1); place(left, -1);
    const ty = H / 2 - (baris.length - 1) * 9 + 5;
    out.push(`<g class="mm-n" style="--d:0s"><rect x="${cx - CW / 2}" y="${H / 2 - CH / 2}" width="${CW}" height="${CH}" rx="14" fill="#161a2b" stroke="#d4af6a" stroke-width="2"/>${baris.map((t, i) => `<text x="${cx}" y="${ty + i * 18}" text-anchor="middle" font-weight="700" font-size="14" fill="#f3efe6">${esc(t)}</text>`).join('')}</g>`);
    const D = Array.isArray(detail) ? detail : [];
    const pohon = `<div class="esa-mindtree${D.length ? ' punya-detail' : ''}" role="group" aria-label="Mind map ${esc(m.c)}"><div class="esa-mt-pusat">${esc(m.c)}</div><ul class="esa-mt-cabang">${B.map((b, i) => `<li class="esa-anim" style="--c:${warna(i)};--i:${i}" data-b="${i}"><b>${esc(b.t)}</b>${D[i] ? `<p>${esc(D[i])}</p>` : ''}<ul>${b.l.map(l => `<li>${esc(l)}</li>`).join('')}</ul></li>`).join('')}</ul></div>`;
    return `<div class="esa-mindwrap esa-anim" tabindex="0"><svg viewBox="0 0 ${W} ${H}" class="esa-mind" style="min-width:${Math.round(W * .78)}px;max-width:${Math.round(W * 1.12)}px" role="img" aria-label="Mind map ${esc(m.c)}">${out.join('')}</svg></div>${D.length ? '<p class="esa-materi-muted esa-map-petunjuk">Klik sebuah cabang pada peta untuk menyorot penjelasannya di bawah.</p>' : ''}${pohon}`;
  };
  // Lompat ke satu bagian materi tanpa mengubah hash (hash dipakai router halaman).
  window.esaMateriKe = function (id) {
    const el = document.getElementById(id);
    if (!el) return;
    if (el.tagName === 'DETAILS') el.open = true;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  window.esaMateriBab = function (btn) {
    const semua = Array.from(document.querySelectorAll('#esa-materi-block details.esa-pendalaman'));
    const buka = semua.some(d => !d.open);
    semua.forEach(d => { d.open = buka; });
    if (btn) btn.textContent = buka ? 'Tutup semua bab' : 'Buka semua bab';
  };
  window.esaMateriPenuh = function (btn) {
    const w = btn && btn.closest('.esa-materi') && btn.closest('.esa-materi').querySelector('.esa-mindwrap');
    if (!w) return;
    if (document.fullscreenElement) { document.exitFullscreen(); return; }
    if (w.requestFullscreen) w.requestFullscreen().catch(function () {});
  };
  // Cabang mind map diklik: sorot kartu penjelasannya.
  window.esaMapPilih = function (g) {
    const blok = g.closest('.esa-materi'), i = g.getAttribute('data-b');
    if (!blok) return;
    blok.querySelectorAll('.mm-b.pilih, .esa-mt-cabang>li.sorot').forEach(x => x.classList.remove('pilih', 'sorot'));
    g.classList.add('pilih');
    const kartu = blok.querySelector('.esa-mt-cabang>li[data-b="' + i + '"]');
    if (kartu && kartu.offsetParent !== null) { kartu.classList.add('sorot'); kartu.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
  };
  // Tombol "Jalankan alur": menyalakan simpul flow chart satu per satu.
  window.esaAlurPutar = function (btn) {
    const blok = btn.closest('.esa-materi'), simpul = blok ? Array.from(blok.querySelectorAll('.esa-flow>li')) : [];
    if (!simpul.length || btn.disabled) return;
    btn.disabled = true; simpul.forEach(x => x.classList.remove('aktif', 'lewat'));
    blok.querySelector('.esa-flow').classList.add('main');
    let i = 0;
    const langkah = function () {
      if (i > 0) { simpul[i - 1].classList.remove('aktif'); simpul[i - 1].classList.add('lewat'); }
      if (i >= simpul.length) { btn.disabled = false; btn.textContent = '↻ Ulangi alur'; return; }
      simpul[i].classList.add('aktif');
      const r = simpul[i].getBoundingClientRect();
      if (r.bottom > innerHeight - 40 || r.top < 80) simpul[i].scrollIntoView({ behavior: 'smooth', block: 'center' });
      i++; setTimeout(langkah, 1100);
    };
    langkah();
  };
  // Menghidupkan blok materi: elemen .esa-anim muncul saat masuk layar, angka
  // kunci dihitung naik. Tanpa IntersectionObserver semuanya langsung tampil.
  window.esaMateriHidup = function () {
    const blok = document.getElementById('esa-materi-block');
    if (!blok || !('IntersectionObserver' in window)) return;
    const tenang = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (tenang) return;
    blok.classList.add('esa-siap');
    const fmt = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    const io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        const el = e.target; io.unobserve(el); el.classList.add('esa-in');
        el.querySelectorAll('b[data-n]').forEach(function (b) {
          const akhir = +b.getAttribute('data-n'), t0 = performance.now(), lama = 900;
          const f = function (t) { const k = Math.min(1, (t - t0) / lama); b.textContent = fmt(akhir * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); };
          requestAnimationFrame(f);
        });
      });
    }, { threshold: 0, rootMargin: '0px 0px -60px 0px' });
    blok.querySelectorAll('.esa-anim').forEach(el => io.observe(el));
  };
  window.esaMateriS6Html = function (code) {
    const L = window.MATERI_S6 && window.MATERI_S6[code];
    if (!L) return '';
    const V = L.visual || null;
    const angka = a => { const bulat = /^\d{1,3}(\.\d{3})+$|^\d+$/.test(a[0]); return `<div class="esa-angka-k"><b${bulat ? ` data-n="${a[0].replace(/\./g, '')}"` : ''}>${esc(a[0])}</b><i>${esc(a[1])}</i><span>${esc(a[2])}</span></div>`; };
    const sekilas = V ? `<div class="esa-sekilas" id="esa-m-sekilas">
        ${V.analogi ? `<div class="esa-analogi esa-anim"><span aria-hidden="true">💡</span><div><b>Bayangkan begini</b><p>${esc(V.analogi)}</p></div></div>` : ''}
        ${Array.isArray(V.angka) ? `<div class="esa-angka esa-anim">${V.angka.map(angka).join('')}</div>` : ''}</div>` : '';
    const ipo = V && V.masuk && V.keluar ? `<div class="esa-materi-bar" id="esa-m-ipo"><h4>Gambaran unit: masukan, proses, keluaran</h4></div>
      <div class="esa-ipo esa-anim"><div class="esa-ipo-k masuk"><h5>Masukan</h5><ul>${V.masuk.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
        <span class="esa-ipo-panah" aria-hidden="true"></span>
        <div class="esa-ipo-k proses"><h5>Yang Anda kerjakan</h5><ol>${L.elemen.map(x => `<li>${esc(x)}</li>`).join('')}</ol></div>
        <span class="esa-ipo-panah" aria-hidden="true"></span>
        <div class="esa-ipo-k keluar"><h5>Keluaran dan bukti</h5><ul>${V.keluar.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></div>
      <p class="esa-materi-muted"><b>${L.sumber ? 'Hasil kerja yang diharapkan' : 'Bukti yang dicari asesor'}:</b> ${esc(L.bukti)}</p>` : '';
    let no = 0;
    const simpul = (a, i) => {
      const j = a[0], garis = i ? `<span class="fl-garis" aria-hidden="true">${V.alur[i - 1][0] === 'putus' ? '<em>Ya</em>' : ''}</span>` : '';
      const isi = j === 'proses' ? `<i class="fl-no">${++no}</i><span><b>${esc(a[1])}</b>${a[2] ? `<small>${esc(a[2])}</small>` : ''}</span>`
        : j === 'putus' ? `<span><b>${esc(a[1])}</b></span>` : `<span>${j === 'dok' ? '<i class="fl-ikon" aria-hidden="true">▤</i> ' : ''}${esc(a[1])}</span>`;
      return `<li class="fl-${j} esa-anim" style="--i:${Math.min(i, 6)}"><div class="fl-utama">${garis}<div class="fl-k">${isi}</div></div>${j === 'putus' && a[2] ? `<div class="fl-sisi"><em>Tidak</em><span>${esc(a[2])}</span></div>` : ''}</li>`;
    };
    const alur = V && Array.isArray(V.alur) ? `<div class="esa-materi-bar" id="esa-m-alur"><h4>Flow chart: alur kerja unit</h4><button type="button" class="esa-materi-mini" onclick="esaAlurPutar(this)">▶ Jalankan alur</button></div>
      <div class="esa-flow-legenda" aria-hidden="true"><span class="lg-mulai">Mulai / selesai</span><span class="lg-proses">Proses</span><span class="lg-putus">Keputusan</span><span class="lg-dok">Dokumen</span></div>
      <ol class="esa-flow">${V.alur.map(simpul).join('')}</ol>` : '';
    const G = V && V.grafik, gmax = G ? Math.max(...G.data.map(d => d[1])) : 1;
    const gfmt = v => String(v).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    const grafik = G ? `<figure class="esa-grafik esa-anim" id="esa-m-grafik"><figcaption><b>${esc(G.judul)}</b><span>${esc(G.satuan)}</span></figcaption>
      ${G.data.map(d => `<div class="esa-bar" title="${esc(d[0])}: ${gfmt(d[1])} ${esc(G.satuan)}"><span class="esa-bar-l">${esc(d[0])}</span><span class="esa-bar-t"><i style="--w:${(d[1] / gmax * 100).toFixed(1)}%"></i></span><span class="esa-bar-v">${gfmt(d[1])}</span></div>`).join('')}
      ${G.catatan ? `<p class="esa-materi-muted">${esc(G.catatan)}</p>` : ''}</figure>` : '';
    const istilah = V && Array.isArray(V.istilah) ? `<dl class="esa-istilah esa-anim">${V.istilah.map(x => `<div><dt>${esc(x[0])}</dt><dd>${esc(x[1])}</dd></div>`).join('')}</dl>` : '';
    const adaBab = Array.isArray(L.pendalaman) && L.pendalaman.length;
    const nav = [].concat(V ? [['esa-m-sekilas', 'Sekilas']] : [], [['esa-m-tujuan', 'Tujuan']], ipo ? [['esa-m-ipo', 'Masukan–keluaran']] : [], [['esa-m-konsep', 'Konsep inti'], ['esa-m-map', 'Mind map']], alur ? [['esa-m-alur', 'Flow chart']] : [], grafik ? [['esa-m-grafik', 'Grafik']] : [], [['esa-m-kunci', 'Rumus kunci'], ['esa-m-praktik', 'Langkah praktik']])
      .concat(L.dit ? [['esa-dit', 'Tugas DIT']] : [], adaBab ? [['esa-m-bab', (L.sumber ? 'Materi per sub-bab (' : 'Pendalaman (') + L.pendalaman.length + ' bab)']] : [], [['esa-m-video', 'Video rujukan']]);
    const vid = v => `<a class="esa-vid" href="https://www.youtube.com/watch?v=${esc(v.id)}" target="_blank" rel="noopener"><span class="esa-vid-thumb" style="background-image:url('https://i.ytimg.com/vi/${esc(v.id)}/mqdefault.jpg')"><i>▶</i></span><span><b>${esc(v.t)}</b><small>${esc(v.ch)} · YouTube ↗</small></span></a>`;
    const dit = D => {
      if (!D) return '';
      const mine = new Set(D.keluaran || []), c = D.contoh;
      return `<section class="esa-dit" id="esa-dit" aria-label="Tugas DIT ${esc(D.form)}">
        <div class="esa-dit-head"><span class="esa-dit-tag">${esc(D.form)} · tugas praktik</span><b class="esa-dit-title">Tugas DIT: KP${D.kp} · ${esc(D.kpJudul)}</b></div>
        <div class="esa-dit-meta"><span>Waktu kerja KP${D.kp}: <b>${D.kpMenit} menit</b></span><span>Porsi unit ini: <b>± ${D.porsi} menit</b></span><span>Presentasi <b>${D.presentasi} menit</b></span><span>Tanya-jawab <b>${D.tanyaMenit} menit</b></span></div>
        <p>${esc(D.inti)}</p>
        <h5>Informasi yang wajib ada di presentasi KP${D.kp}</h5>
        <ol class="esa-dit-out">${D.kpKeluaran.map((t, i) => `<li${mine.has(i + 1) ? ' class="on"' : ''}>${esc(t)}${mine.has(i + 1) ? ' <span class="esa-dit-pill">dijawab unit ini</span>' : ''}</li>`).join('')}</ol>
        <p class="esa-materi-muted">Satu kasus KP${D.kp} dikerjakan dengan gabungan unit: ${D.kpUnit.map(u => esc(u.code + ' ' + u.n)).join('; ')}.</p>
        <h5>Yang harus ada di slide Anda</h5>
        <ul class="esa-dit-slide">${D.slide.map(x => `<li><span class="esa-dit-pill">butir ${x.k}</span> ${esc(x.t)}</li>`).join('')}</ul>
        <h5>Langkah menyusun dalam waktu ujian (± ${D.porsi} menit)</h5>
        <ol class="esa-dit-langkah">${D.langkah.map(x => `<li><b>${x.m} mnt</b><span>${esc(x.t)}</span></li>`).join('')}</ol>
        <h5>Contoh isi singkat</h5>
        <div class="esa-pd-contoh"><b>${esc(c.judul)}.</b> ${esc(c.soal)}${c.tabel ? `<div class="esa-pd-tabel"><table><thead><tr>${c.tabel.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${c.tabel.rows.map(rw => `<tr>${rw.map(v => `<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}<ol>${c.langkah.map(x => `<li>${esc(x)}</li>`).join('')}</ol><b>Hasil:</b> ${esc(c.hasil)}</div>
        <h5>Kesalahan yang sering menjatuhkan nilai</h5>
        <ul class="esa-salah">${D.salah.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
        <h5>Pertanyaan asesor yang sering muncul</h5>
        ${D.tanya.map(x => `<details class="esa-dit-q"><summary>${esc(x.q)}</summary><div><span class="esa-dit-pill">ISO 50001:2018 klausul ${esc(x.kl)}</span> ${esc(x.a)}</div></details>`).join('')}
        <p><a class="esa-materi-cta" href="/sertifikasi-energi/#dit-kp${D.kp}" target="_blank" rel="noopener">Latihan Simulasi DIT KP${D.kp}: kerja ${D.kpMenit} menit, presentasi, tanya-jawab ↗</a></p>
      </section>`;
    };
    return `<section class="esa-materi" id="esa-materi-block" aria-label="Materi unit kompetensi">
      <div class="esa-materi-head"><span class="esa-materi-kicker">${esc(L.skemaNama)} · ${esc(L.skkni)}</span><h3>${esc(L.unitNama)} <small>${esc(L.unitKode)}</small></h3></div>
      <nav class="esa-materi-nav" aria-label="Isi materi">${nav.map(n => `<button type="button" onclick="esaMateriKe('${n[0]}')">${esc(n[1])}</button>`).join('')}</nav>
      ${sekilas}
      ${ipo ? `<h4 id="esa-m-tujuan">Tujuan belajar</h4><ul class="esa-tujuan">${L.tujuan.map(x => `<li>${esc(x)}</li>`).join('')}</ul>${ipo}` : `<div class="esa-materi-grid" id="esa-m-tujuan"><div><h4>Tujuan belajar</h4><ul>${L.tujuan.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
      <div><h4>Elemen kompetensi</h4><ol>${L.elemen.map(x => `<li>${esc(x)}</li>`).join('')}</ol><p class="esa-materi-muted"><b>Bukti yang dicari asesor:</b> ${esc(L.bukti)}</p></div></div>`}
      <h4 id="esa-m-konsep">Konsep inti</h4>${L.konsep.map(x => `<p>${esc(x)}</p>`).join('')}
      ${istilah ? `<h5 class="esa-sub">Istilah kunci</h5>${istilah}` : ''}
      <div class="esa-materi-bar" id="esa-m-map"><h4>Mind map</h4><button type="button" class="esa-materi-mini esa-mind-penuh" onclick="esaMateriPenuh(this)">Layar penuh</button></div>${window.esaMindmap(L.map, V && V.detail)}
      ${alur}
      ${grafik}
      <div class="esa-materi-grid" id="esa-m-kunci"><div><h4>Angka dan rumus kunci</h4><ul class="esa-kunci">${L.kunci.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
      <div><h4>Kesalahan umum</h4><ul class="esa-salah">${L.salah.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></div>
      <h4 id="esa-m-praktik">Langkah praktik</h4><ol class="esa-praktik">${L.praktik.map(x => `<li>${esc(x)}</li>`).join('')}</ol>
      ${dit(L.dit)}
      ${adaBab ? `<div class="esa-materi-bar" id="esa-m-bab"><h4>Materi pendalaman</h4><button type="button" class="esa-materi-mini" onclick="esaMateriBab(this)">Buka semua bab</button></div><p class="esa-materi-muted">${L.sumber ? 'Isi tiap sub-bab buku panduan, ditulis ulang dengan bahasa sederhana.' : 'Bahan belajar lengkap untuk unit ini.'} Tiap bab dibuka dengan <b>Intinya</b>, lalu penjelasan bertahap (apa, mengapa, cara kerja, cara ukur/hitung, contoh lapangan), contoh hitung, tips lapangan Indonesia, dan <b>cek pemahaman</b> di akhir. Buka tiap bab.</p>${L.pendalaman.map(babPendalaman).join('')}` : ''}
      ${L.jumlahSoal ? `<div class="esa-materi-ujian"><b>Simulasi ujian:</b> <button type="button" class="esa-materi-link" onclick="if(window.esaKeTab)esaKeTab('quiz')">kuis unit ini</button> memakai ${L.jumlahSoal} soal ${L.sumber ? 'latihan (konsep, kasus lapangan, perhitungan, prosedur)' : 'tingkat ujikom (kasus lapangan, perhitungan, regulasi, prosedur)'} dengan batas waktu ${L.menitUjian || 60} menit dan pembahasan rinci tiap soal. Pelajari materi pendalaman dulu, lalu kerjakan tanpa membuka catatan.${L.dit ? ` Tes tulis hanya satu metode: unit ini juga diuji lewat tugas praktik DIT (${esc(L.dit.form)}) KP${L.dit.kp}. <a href="/sertifikasi-energi/#dit-kp${L.dit.kp}" target="_blank" rel="noopener">Latihan Simulasi DIT KP${L.dit.kp} ↗</a>` : ''}</div>` : ''}
      <h4 id="esa-m-video">Video rujukan</h4><div class="esa-vids">${L.video.map(vid).join('')}</div>
      ${L.sumber ? `<p class="esa-materi-muted esa-sumber"><b>Sumber:</b> ${esc(L.sumber)}. Materi ditulis ulang dalam bahasa Indonesia dan disesuaikan untuk auditor di Indonesia; contoh regulasi dan angka acuan Vietnam dalam buku disebut sebagai contoh Vietnam.</p>` : ''}
      ${L.sumber ? '' : L.simulator ? `<p><a class="esa-materi-cta" href="${esc(L.simulator)}" target="_blank" rel="noopener">Buka simulator ujikom: APL-02, tes tulis, esai, lisan, portofolio ↗</a></p>` : `<p class="esa-materi-muted">Latihan ujian unit ini (APL-02, tes tulis berpembahasan, esai, lisan) ada di <a href="/sertifikasi-energi/" target="_blank" rel="noopener">simulator ujikom</a>.</p>`}
    </section>`;
  };
})();
