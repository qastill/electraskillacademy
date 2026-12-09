// Perender blok materi dan mind map untuk modul jalur S6. Disalin ke bagian
// bawah data/materi-s6.js oleh tools/build-materi-s6.mjs.
(function () {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MC = ['#d4af6a', '#5fcf98', '#6fb3ff', '#f07d6a', '#d8a7ff', '#ffd166'];
  // Mind map: SVG dua sisi untuk layar lebar (lebar dihitung dari isi supaya huruf
  // tetap terbaca), dan pohon HTML untuk layar sempit (teks bisa turun baris).
  window.esaMindmap = function (m) {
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
      out.push(`<path d="M${cx + dir * CW / 2},${H / 2} C${cx + dir * (CW / 2 + 26)},${H / 2} ${near - dir * 26},${ny} ${near},${ny}" stroke="${col}" fill="none" stroke-width="2.5"/>`);
      out.push(`<path d="M${sx},${y + BH} V${y + BH + (b.l.length - 1) * LH + 14}" stroke="${col}" fill="none" stroke-width="1.5" opacity=".75"/>`);
      out.push(`<rect x="${px}" y="${y}" width="${tw}" height="${BH}" rx="15" fill="${col}"/><text x="${px + tw / 2}" y="${ny + 4.5}" text-anchor="middle" font-weight="700" font-size="13" fill="#0d0f1c">${esc(b.t)}</text>`);
      b.l.forEach((l, j) => { const ly = y + BH + j * LH + 14;
        out.push(`<path d="M${sx},${ly} h${dir * 8}" stroke="${col}" stroke-width="1.5" opacity=".75"/><circle cx="${sx + dir * 8}" cy="${ly}" r="2.6" fill="${col}"/><text x="${sx + dir * 15}" y="${ly + 4.5}" text-anchor="${dir > 0 ? 'start' : 'end'}" font-size="13" fill="currentColor">${esc(l)}</text>`); });
      y += blockH(b); }); };
    place(right, 1); place(left, -1);
    const ty = H / 2 - (baris.length - 1) * 9 + 5;
    out.push(`<rect x="${cx - CW / 2}" y="${H / 2 - CH / 2}" width="${CW}" height="${CH}" rx="14" fill="#161a2b" stroke="#d4af6a" stroke-width="2"/>${baris.map((t, i) => `<text x="${cx}" y="${ty + i * 18}" text-anchor="middle" font-weight="700" font-size="14" fill="#f3efe6">${esc(t)}</text>`).join('')}`);
    const pohon = `<div class="esa-mindtree" role="group" aria-label="Mind map ${esc(m.c)}"><div class="esa-mt-pusat">${esc(m.c)}</div><ul class="esa-mt-cabang">${B.map((b, i) => `<li style="--c:${warna(i)}"><b>${esc(b.t)}</b><ul>${b.l.map(l => `<li>${esc(l)}</li>`).join('')}</ul></li>`).join('')}</ul></div>`;
    return `<div class="esa-mindwrap" tabindex="0"><svg viewBox="0 0 ${W} ${H}" class="esa-mind" style="min-width:${Math.round(W * .78)}px;max-width:${Math.round(W * 1.12)}px" role="img" aria-label="Mind map ${esc(m.c)}">${out.join('')}</svg></div>${pohon}`;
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
  window.esaMateriS6Html = function (code) {
    const L = window.MATERI_S6 && window.MATERI_S6[code];
    if (!L) return '';
    const adaBab = Array.isArray(L.pendalaman) && L.pendalaman.length;
    const nav = [['esa-m-tujuan', 'Tujuan'], ['esa-m-konsep', 'Konsep inti'], ['esa-m-map', 'Mind map'], ['esa-m-kunci', 'Rumus kunci'], ['esa-m-praktik', 'Langkah praktik']]
      .concat(L.dit ? [['esa-dit', 'Tugas DIT']] : [], adaBab ? [['esa-m-bab', 'Pendalaman (' + L.pendalaman.length + ' bab)']] : [], [['esa-m-video', 'Video rujukan']]);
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
      <div class="esa-materi-grid" id="esa-m-tujuan"><div><h4>Tujuan belajar</h4><ul>${L.tujuan.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
      <div><h4>Elemen kompetensi</h4><ol>${L.elemen.map(x => `<li>${esc(x)}</li>`).join('')}</ol><p class="esa-materi-muted"><b>Bukti yang dicari asesor:</b> ${esc(L.bukti)}</p></div></div>
      <h4 id="esa-m-konsep">Konsep inti</h4>${L.konsep.map(x => `<p>${esc(x)}</p>`).join('')}
      <div class="esa-materi-bar" id="esa-m-map"><h4>Mind map</h4><button type="button" class="esa-materi-mini esa-mind-penuh" onclick="esaMateriPenuh(this)">Layar penuh</button></div>${window.esaMindmap(L.map)}
      <div class="esa-materi-grid" id="esa-m-kunci"><div><h4>Angka dan rumus kunci</h4><ul class="esa-kunci">${L.kunci.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
      <div><h4>Kesalahan umum</h4><ul class="esa-salah">${L.salah.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></div>
      <h4 id="esa-m-praktik">Langkah praktik</h4><ol class="esa-praktik">${L.praktik.map(x => `<li>${esc(x)}</li>`).join('')}</ol>
      ${dit(L.dit)}
      ${adaBab ? `<div class="esa-materi-bar" id="esa-m-bab"><h4>Materi pendalaman</h4><button type="button" class="esa-materi-mini" onclick="esaMateriBab(this)">Buka semua bab</button></div><p class="esa-materi-muted">Bahan belajar lengkap untuk unit ini: landasan standar, rumus dan nilai acuan, prosedur, contoh perhitungan, dan jebakan ujian. Buka tiap bab.</p>${L.pendalaman.map(b => `<details class="esa-pendalaman"><summary>${esc(b.h)}</summary><div class="esa-pd-body">${(b.p || []).map(x => `<p>${esc(x)}</p>`).join('')}${b.tabel && Array.isArray(b.tabel.head) ? `<div class="esa-pd-tabel"><table><thead><tr>${b.tabel.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${(b.tabel.rows || []).map(rw => `<tr>${rw.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}${b.contoh ? `<div class="esa-pd-contoh"><b>Contoh kerja:</b> ${esc(b.contoh.soal)}<ol>${(b.contoh.langkah || []).map(x => `<li>${esc(x)}</li>`).join('')}</ol><b>Hasil:</b> ${esc(b.contoh.hasil)}</div>` : ''}</div></details>`).join('')}` : ''}
      ${L.jumlahSoal ? `<div class="esa-materi-ujian"><b>Simulasi ujian:</b> <button type="button" class="esa-materi-link" onclick="if(window.esaKeTab)esaKeTab('quiz')">kuis unit ini</button> memakai ${L.jumlahSoal} soal tingkat ujikom (kasus lapangan, perhitungan, regulasi, prosedur) dengan batas waktu ${L.menitUjian || 60} menit dan pembahasan rinci tiap soal. Pelajari materi pendalaman dulu, lalu kerjakan tanpa membuka catatan.${L.dit ? ` Tes tulis hanya satu metode: unit ini juga diuji lewat tugas praktik DIT (${esc(L.dit.form)}) KP${L.dit.kp}. <a href="/sertifikasi-energi/#dit-kp${L.dit.kp}" target="_blank" rel="noopener">Latihan Simulasi DIT KP${L.dit.kp} ↗</a>` : ''}</div>` : ''}
      <h4 id="esa-m-video">Video rujukan</h4><div class="esa-vids">${L.video.map(vid).join('')}</div>
      ${L.simulator ? `<p><a class="esa-materi-cta" href="${esc(L.simulator)}" target="_blank" rel="noopener">Buka simulator ujikom: APL-02, tes tulis, esai, lisan, portofolio ↗</a></p>` : `<p class="esa-materi-muted">Latihan ujian unit ini (APL-02, tes tulis berpembahasan, esai, lisan) ada di <a href="/sertifikasi-energi/" target="_blank" rel="noopener">simulator ujikom</a>.</p>`}
    </section>`;
  };
})();
