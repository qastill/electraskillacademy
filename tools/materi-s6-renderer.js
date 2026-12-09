// Perender blok materi dan mind map untuk modul jalur S6. Disalin ke bagian
// bawah data/materi-s6.js oleh tools/build-materi-s6.mjs.
(function () {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MC = ['#d4af6a', '#5fcf98', '#6fb3ff', '#f07d6a', '#d8a7ff', '#ffd166'];
  window.esaMindmap = function (m) {
    const B = m.b, right = B.filter((_, i) => i % 2 === 0), left = B.filter((_, i) => i % 2 === 1);
    const LH = 21, BH = 34, GAP = 16, W = 1260, cx = W / 2, cw = 230, blockH = b => BH + b.l.length * LH + GAP, colH = a => a.reduce((x, b) => x + blockH(b), 0);
    const H = Math.max(colH(right), colH(left), 140) + 24, out = [];
    const place = (arr, dir) => { let y = (H - colH(arr)) / 2 + 12; arr.forEach((b, i) => {
      const col = MC[(dir > 0 ? i * 2 : i * 2 + 1) % MC.length], nx = cx + dir * (cw / 2 + 40), ny = y + BH / 2, tw = Math.min(170, Math.max(96, b.t.length * 6.6 + 22)), rx = dir > 0 ? nx : nx - tw;
      out.push(`<path d="M${cx + dir * cw / 2},${H / 2} C${cx + dir * (cw / 2 + 24)},${H / 2} ${nx - dir * 24},${ny} ${nx},${ny}" stroke="${col}" fill="none" stroke-width="2.5"/>`);
      out.push(`<rect x="${rx}" y="${ny - 14}" width="${tw}" height="28" rx="14" fill="${col}"/><text x="${rx + tw / 2}" y="${ny + 4}" text-anchor="middle" font-weight="600" font-size="12.5" fill="#0d0f1c">${esc(b.t.length > 26 ? b.t.slice(0, 25) + '…' : b.t)}</text>`);
      b.l.forEach((l, j) => { const ly = y + BH + j * LH + 8, lx = dir > 0 ? rx + tw + 26 : rx - 26, ex = dir > 0 ? rx + tw : rx;
        out.push(`<path d="M${ex},${ny} C${ex + dir * 12},${ny} ${lx - dir * 12},${ly} ${lx},${ly}" stroke="${col}" fill="none" stroke-width="1.5" opacity=".8"/><circle cx="${lx}" cy="${ly}" r="3" fill="${col}"/><text x="${lx + dir * 8}" y="${ly + 4}" text-anchor="${dir > 0 ? 'start' : 'end'}" font-size="12.5" fill="currentColor">${esc(l)}</text>`); });
      y += blockH(b); }); };
    place(right, 1); place(left, -1);
    const c = m.c, sp = c.length > 24 ? c.lastIndexOf(' ', Math.floor(c.length / 2) + 6) : -1, l1 = sp > 0 ? c.slice(0, sp) : c, l2 = sp > 0 ? c.slice(sp + 1) : '';
    out.push(`<rect x="${cx - cw / 2}" y="${H / 2 - 28}" width="${cw}" height="56" rx="14" fill="#161a2b" stroke="#d4af6a" stroke-width="2"/><text x="${cx}" y="${H / 2 + (l2 ? -2 : 5)}" text-anchor="middle" font-weight="700" font-size="14" fill="#f3efe6">${esc(l1)}</text>${l2 ? `<text x="${cx}" y="${H / 2 + 15}" text-anchor="middle" font-weight="700" font-size="14" fill="#f3efe6">${esc(l2)}</text>` : ''}`);
    return `<div class="esa-mindwrap"><svg viewBox="0 0 ${W} ${H}" class="esa-mind" role="img" aria-label="Mind map ${esc(m.c)}">${out.join('')}</svg></div>`;
  };
  window.esaMateriS6Html = function (code) {
    const L = window.MATERI_S6 && window.MATERI_S6[code];
    if (!L) return '';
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
      <div class="esa-materi-grid"><div><h4>Tujuan belajar</h4><ul>${L.tujuan.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
      <div><h4>Elemen kompetensi</h4><ol>${L.elemen.map(x => `<li>${esc(x)}</li>`).join('')}</ol><p class="esa-materi-muted"><b>Bukti yang dicari asesor:</b> ${esc(L.bukti)}</p></div></div>
      <h4>Konsep inti</h4>${L.konsep.map(x => `<p>${esc(x)}</p>`).join('')}
      <h4>Mind map</h4>${window.esaMindmap(L.map)}
      <div class="esa-materi-grid"><div><h4>Angka dan rumus kunci</h4><ul class="esa-kunci">${L.kunci.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
      <div><h4>Kesalahan umum</h4><ul class="esa-salah">${L.salah.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></div>
      <h4>Langkah praktik</h4><ol class="esa-praktik">${L.praktik.map(x => `<li>${esc(x)}</li>`).join('')}</ol>
      ${dit(L.dit)}
      ${Array.isArray(L.pendalaman) && L.pendalaman.length ? `<h4>Materi pendalaman</h4><p class="esa-materi-muted">Bahan belajar lengkap untuk unit ini: landasan standar, rumus dan nilai acuan, prosedur, contoh perhitungan, dan jebakan ujian. Buka tiap bab.</p>${L.pendalaman.map(b => `<details class="esa-pendalaman"><summary>${esc(b.h)}</summary><div class="esa-pd-body">${(b.p || []).map(x => `<p>${esc(x)}</p>`).join('')}${b.tabel && Array.isArray(b.tabel.head) ? `<div class="esa-pd-tabel"><table><thead><tr>${b.tabel.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${(b.tabel.rows || []).map(rw => `<tr>${rw.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}${b.contoh ? `<div class="esa-pd-contoh"><b>Contoh kerja:</b> ${esc(b.contoh.soal)}<ol>${(b.contoh.langkah || []).map(x => `<li>${esc(x)}</li>`).join('')}</ol><b>Hasil:</b> ${esc(b.contoh.hasil)}</div>` : ''}</div></details>`).join('')}` : ''}
      ${L.jumlahSoal ? `<div class="esa-materi-ujian"><b>Simulasi ujian unit ini:</b> kuis di bawah memakai ${L.jumlahSoal} soal tingkat ujikom (kasus lapangan, perhitungan, regulasi, prosedur) dengan batas waktu ${L.menitUjian || 60} menit dan pembahasan rinci tiap soal. Pelajari materi pendalaman dulu, lalu kerjakan tanpa membuka catatan.${L.dit ? ` Tes tulis hanya satu metode: unit ini juga diuji lewat tugas praktik DIT (${esc(L.dit.form)}) KP${L.dit.kp}. <a href="/sertifikasi-energi/#dit-kp${L.dit.kp}" target="_blank" rel="noopener">Latihan Simulasi DIT KP${L.dit.kp} ↗</a>` : ''}</div>` : ''}
      <h4>Video rujukan</h4><div class="esa-vids">${L.video.map(vid).join('')}</div>
      ${L.simulator ? `<p><a class="esa-materi-cta" href="${esc(L.simulator)}" target="_blank" rel="noopener">Buka simulator ujikom: APL-02, tes tulis, esai, lisan, portofolio ↗</a></p>` : `<p class="esa-materi-muted">Latihan ujian unit ini (APL-02, tes tulis berpembahasan, esai, lisan) ada di <a href="/sertifikasi-energi/" target="_blank" rel="noopener">simulator ujikom</a>.</p>`}
    </section>`;
  };
})();
