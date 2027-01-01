// Unduh PPT bergerak sebagai berkas .pptx. Teks dan tabelnya bisa diedit;
// gambarnya diam karena PowerPoint tidak memutar animasi SVG.
// Dimuat ppt.html saat tombol unduh ditekan: esaBuatPptx(D) → Promise<Blob>.
(function (g) {
  'use strict';
  var TEMA = { dk1: '1A1D2E', lt1: 'FFFFFF', dk2: '141A2C', lt2: 'FAF7F0', accent1: '12806F', accent2: 'C9A96E', accent3: '5B8DEF', accent4: 'B8402E', accent5: 'E6C785', accent6: '4A4E60', hlink: '12806F', folHlink: '7A6235' };
  var L = 13.333, T = 7.5, KIRI = 7.35, HIT = 4.7;
  // Aturan dari ppt.html yang mengubah keadaan akhir gambar, tanpa geraknya.
  var GAYA = '<style>*{animation:none!important}</style>';

  function png(svg, w, h) {
    return new Promise(function (ya, tidak) {
      var im = new Image();
      im.onload = function () { var c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(im, 0, 0, w, h); ya(c.toDataURL('image/png')); };
      im.onerror = function () { tidak(new Error('gambar gagal dibuat')); };
      im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    });
  }
  function adegan(w) {
    var s = w.querySelector('svg'), vb = s.getAttribute('viewBox').split(/[ ,]+/).map(Number), r = vb[2] / vb[3], px = Math.round(Math.min(1500, 1000 * r));
    var x = s.cloneNode(true); x.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); x.setAttribute('width', vb[2]); x.setAttribute('height', vb[3]); x.setAttribute('font-family', 'Arial, sans-serif');
    x.insertAdjacentHTML('afterbegin', GAYA);
    return png(new XMLSerializer().serializeToString(x), px, Math.round(px / r)).then(function (d) { return { data: d, r: r }; });
  }
  // Ikon ditulis untuk HTML; berkas gambar butuh XML yang sah.
  function rapi(h) { var w = document.createElement('div'); w.innerHTML = h; return new XMLSerializer().serializeToString(w.firstChild); }
  var simpanan = {};
  function ikon(n) {
    if (!g.esaGambar(n)) n = 'tanya';
    return simpanan[n] || (simpanan[n] = png(rapi('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200" font-family="Arial, sans-serif">' + GAYA + g.esaGambar(n) + '</svg>'), 300, 300));
  }
  function foto(u) {
    return new Promise(function (ya) {
      var im = new Image(); im.crossOrigin = 'anonymous';
      im.onload = function () { try { var k = Math.min(1, 1200 / im.naturalWidth), c = document.createElement('canvas'); c.width = im.naturalWidth * k; c.height = im.naturalHeight * k; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); ya({ data: c.toDataURL('image/jpeg', .88), r: c.width / c.height }); } catch (e) { ya(null); } };
      im.onerror = function () { ya(null); }; im.src = u;
    });
  }
  // Ukuran huruf terbesar yang muat: lebar huruf rata-rata 0,46 em.
  function muat(teks, w, h, maks, min) {
    for (var u = maks; u > min; u--) { var n = 0; teks.forEach(function (t) { n += Math.ceil(String(t).length * u * .46 / 72 / w * 1.06); }); if ((n * u * 1.22 + (teks.length - 1) * u * .5) / 72 <= h) return u; }
    return min;
  }

  // Selama berkas dibuat, adegan langsung digambar di keadaan akhirnya.
  g.esaBuatPptx = function (D, maju) {
    var lepas = function () { g.ESA_DIAM = false; }; g.ESA_DIAM = true;
    var P = new g.PptxGenJS(), C = P.SchemeColor, no = 0;
    P.layout = 'LAYOUT_WIDE'; P.theme = { headFontFace: 'Cambria', bodyFontFace: 'Calibri' };
    P.title = D.judul; P.author = 'Electra Academy'; P.subject = D.academy + ' · Modul ' + D.kode;
    var nomor = function (w) { return { x: L - 1, y: T - .46, w: .6, h: .3, fontSize: 11, align: 'right', color: w }; };
    var kaki = function (x, w, warna) { return { text: { text: 'Electra Academy · Modul ' + D.kode, options: { x: x, y: T - .46, w: w, h: .3, margin: 0, fontSize: 11, color: warna } } }; };
    var judul = function (x, y, w, h, u, warna, valign) { return { placeholder: { options: { name: 'title', type: 'title', x: x, y: y, w: w, h: h, margin: 0, fontSize: u, bold: true, color: warna, align: 'left', valign: valign || 'middle' }, text: '' } }; };
    var panel = function (w) { return { rect: { x: 0, y: 0, w: w, h: T, fill: { color: C.text2 } } }; };
    P.defineSlideMaster({ title: 'Sampul', background: { color: TEMA.dk2 }, objects: [judul(.6, 1.9, 5.7, 2.9, 36, C.background1, 'bottom')] });
    P.defineSlideMaster({ title: 'Gambar dan teks', background: { color: TEMA.lt1 }, objects: [panel(KIRI), judul(KIRI + .4, .55, L - KIRI - .9, 1.25, 28, C.text1, 'top'), kaki(KIRI + .4, 3.6, C.accent6)], slideNumber: nomor(C.accent6) });
    P.defineSlideMaster({ title: 'Hitungan', background: { color: TEMA.lt1 }, objects: [panel(HIT), judul(HIT + .4, .55, L - HIT - .9, .7, 28, C.text1, 'top'), kaki(HIT + .4, 3.6, C.accent6)], slideNumber: nomor(C.accent6) });
    P.defineSlideMaster({ title: 'Gambar lebar', background: { color: TEMA.dk2 }, objects: [judul(.6, .4, L - 1.2, .9, 32, C.background1), kaki(.6, 5, C.accent5)], slideNumber: nomor(C.accent5) });
    P.defineSlideMaster({ title: 'Judul dan isi', background: { color: TEMA.lt1 }, objects: [judul(.6, .4, L - 1.2, .9, 32, C.text1), kaki(.6, 5, C.accent6)], slideNumber: nomor(C.accent6) });
    P.defineSlideMaster({ title: 'Pertanyaan', background: { color: TEMA.dk2 }, objects: [judul(1.6, 2.9, L - 3.2, 1.5, 32, C.background1), kaki(.6, 5, C.accent5)], slideNumber: nomor(C.accent5) });
    P.addSection({ title: 'Materi' });
    var slide = function (m, s) { var x = P.addSlide({ masterName: m, sectionTitle: 'Materi' }); no++; x.addText(m === 'Gambar dan teks' && s.h.length > 34 ? [{ text: s.h, options: { fontSize: 24 } }] : s.h, { placeholder: 'title' }); if (s.catatan) x.addNotes(s.catatan.join('\n\n')); return x; };
    var teks = function (x, isi, o) { x.addText(isi, Object.assign({ isTextBox: true, margin: 0, valign: 'top', color: C.text1 }, o)); };
    // Gambar utuh di tengah kotak.
    var pasang = function (x, a, kx, ky, kw, kh, alt) { var w = Math.min(kw, kh * a.r), h = w / a.r; x.addImage({ data: a.data, x: kx + (kw - w) / 2, y: ky + (kh - h) / 2, w: w, h: h, altText: alt, objectName: 'Gambar' }); };
    var lukis = function (fn) { var w = document.createElement('div'); w.style.cssText = 'position:fixed;left:-3000px;top:0;width:800px;height:520px'; document.body.appendChild(w); var a = fn(w); return adegan(w).then(function (r) { if (a && a.henti) a.henti(); w.remove(); return r; }, function (e) { w.remove(); throw e; }); };
    var gambar = function (o, lebar) { return lukis(function (w) { return g.ADEGAN[o.g](w, Object.assign({}, o, lebar ? { W: 1240, H: 410 } : {})); }); };
    // Butir berjudul di kolom kanan.
    var butir = function (x, a, y) {
      var w = L - KIRI - .9, h = T - y - .65, u = muat(a.map(function (b) { return b[0] + '. ' + b[1]; }), w, h, 20, 12);
      teks(x, [].concat.apply([], a.map(function (b, i) { var ak = i === a.length - 1; return [{ text: b[0] + (/[.?!:]$/.test(b[0]) ? ' ' : '. '), options: { bold: true, color: C.accent1 } }, { text: b[1], options: { color: C.accent6, breakLine: !ak, paraSpaceAfter: ak ? 0 : u * .5 } }]; })), { x: KIRI + .4, y: y, w: w, h: h, fontSize: u, objectName: 'Penjelasan' });
    };
    var isiKiri = function (a, s, b) { var x = slide('Gambar dan teks', s); pasang(x, a, .35, .5, KIRI - .7, T - 1, s.h); butir(x, b, 1.95); return x; };

    var kartu = function (s, nomori) {
      return Promise.all(s.isi.map(function (k) { return ikon(k[0]); })).then(function (im) {
        var x = slide('Judul dan isi', s), n = s.isi.length, k = n <= 4 ? 2 : 3, b = Math.ceil(n / k), w = (L - 1.2 - .3 * (k - 1)) / k, h = Math.min((T - 2.25 - .3 * (b - 1)) / b, 2.4), y0 = 1.55 + (T - 2.25 - b * h - (b - 1) * .3) / 2, wi = k === 2 ? 1.15 : .95;
        s.isi.forEach(function (q, i) {
          var cx = .6 + (i % k) * (w + .3), cy = y0 + Math.floor(i / k) * (h + .3);
          x.addShape(P.ShapeType.roundRect, { x: cx, y: cy, w: w, h: h, rectRadius: .1, fill: { color: C.background2 }, line: { color: C.background2 }, objectName: 'Kartu ' + (i + 1) });
          x.addShape(P.ShapeType.roundRect, { x: cx + .2, y: cy + (h - wi) / 2, w: wi, h: wi, rectRadius: .1, fill: { color: C.text2 }, line: { color: C.text2 }, objectName: 'Latar ikon ' + (i + 1) });
          x.addImage({ data: im[i], x: cx + .27, y: cy + (h - wi) / 2 + .07, w: wi - .14, h: wi - .14, altText: q[1], objectName: 'Ikon ' + (i + 1) });
          var tw = w - wi - .6, j = (nomori ? i + 1 + '. ' : '') + q[1], u = muat([j, q[2] || ''], tw, h - .3, 18, 12);
          teks(x, [{ text: j, options: { bold: true, color: C.text1, breakLine: !!q[2], paraSpaceAfter: 3 } }].concat(q[2] ? [{ text: q[2], options: { color: C.accent6 } }] : []), { x: cx + wi + .4, y: cy + .15, w: tw, h: h - .3, valign: 'middle', fontSize: u, objectName: 'Isi kartu ' + (i + 1) });
        });
        return x;
      });
    };
    var tabel = function (s, head, rows) {
      var x = slide('Judul dan isi', s), n = head.length, w = L - 1.2, pj = head.map(function (h, j) { return Math.max(h.length, 8, Math.sqrt(rows.reduce(function (a, b) { return a + String(b[j]).length; }, 0) / rows.length) * 6); }), jml = pj.reduce(function (a, b) { return a + b; }), kol = pj.map(function (v) { return v / jml * w; }), h = T - 2.2, u;
      for (u = 16; u > 10; u--) { var t = 0; [head].concat(rows).forEach(function (b) { t += Math.max.apply(null, b.map(function (c, j) { return Math.ceil(String(c).length * u * .52 / 72 / (kol[j] - .2)); })) * u * 1.22 / 72 + .14; }); if (t <= h) break; }
      var sel = function (c, o) { return { text: String(c), options: o }; };
      x.addTable([head.map(function (c) { return sel(c, { bold: true, color: C.background1, fill: { color: C.text2 } }); })].concat(rows.map(function (b, i) { return b.map(function (c, j) { return sel(c, { bold: j === 0, color: C.text1, fill: { color: i % 2 ? C.background1 : C.background2 } }); }); })), { x: .6, y: 1.5, w: w, colW: kol, fontSize: u, valign: 'middle', margin: [.06, .1, .06, .1], border: { type: 'solid', pt: .5, color: 'E3DDCF' }, objectName: 'Tabel' });
      return x;
    };
    var hitungan = function (s, im, soal, langkah, hasil, mulai) {
      var x = slide('Hitungan', s), lw = L - HIT - .9, sw = HIT - 1;
      x.addImage({ data: im, x: HIT / 2 - .8, y: .55, w: 1.6, h: 1.6, altText: s.h, objectName: 'Gambar' });
      teks(x, soal, { x: .5, y: 2.45, w: sw, h: T - 3, fontSize: muat([soal], sw, T - 3, 20, 13), color: C.background1, objectName: 'Soal' });
      var a = langkah.map(function (q, i) { return [String(i + 1 + (mulai || 0)) + '. ', q]; }), y = 1.4, h = T - y - .65, u = muat(langkah.concat(hasil ? [hasil + 'Hasil: '] : []), lw - .3, h, 20, 12);
      teks(x, [].concat.apply([], a.map(function (q, i) { var ak = i === a.length - 1 && !hasil; return [{ text: q[0], options: { bold: true, color: C.accent1 } }, { text: q[1], options: { breakLine: !ak, paraSpaceAfter: u * .5 } }]; })).concat(hasil ? [{ text: 'Hasil: ', options: { bold: true, color: C.accent1 } }, { text: hasil, options: { bold: true } }] : []), { x: HIT + .4, y: y, w: lw, h: h, fontSize: u, objectName: 'Langkah hitungan' });
    };

    var JENIS = {
      sampul: function (s) { return foto(D.gambar).then(function (f) { return f || gambar({ g: 'pandang', latar: 'siang', i: [[D.lambang || 'lampu', D.academy]] }); }).then(function (f) { var x = slide('Sampul', s); teks(x, D.academy + ' · Modul ' + D.kode, { x: .6, y: 1.3, w: 5.7, h: .4, fontSize: 16, bold: true, color: C.accent5, objectName: 'Academy' }); teks(x, s.sub, { x: .6, y: 5, w: 5.7, h: 1.1, fontSize: 18, color: C.background2, objectName: 'Subjudul' }); pasang(x, f, 6.7, 1.1, 6, T - 2.2, D.judul); }); },
      gambar: function (s) {
        return gambar(s.g, s.lebar).then(function (a) {
          if (s.lebar) { var x = slide('Gambar lebar', s), p = (s.p || [])[0]; pasang(x, a, .6, 1.45, L - 1.2, 4.1, s.h); if (p) teks(x, [{ text: p[0].length > 3 ? p[0] + '. ' : '', options: { bold: true, color: C.accent5 } }, { text: p[1], options: { color: C.background2 } }], { x: 1.2, y: 5.7, w: L - 2.4, h: 1.15, fontSize: 18, align: 'center', objectName: 'Keterangan' }); return; }
          isiKiri(a, s, s.ket ? g.esaLabelSimpul(s.g).map(function (l, i) { return [l, s.ket[i]]; }) : s.p || []);
        });
      },
      varian: function (s) { return s.v.reduce(function (j, v, i) { return j.then(function () { return gambar(v[3]).then(function (a) { isiKiri(a, { h: s.h, catatan: i ? null : s.catatan }, [[v[0] + ': ' + v[1], v[2]]]); }); }); }, Promise.resolve()); },
      adegan: function (s) { var o = s.pilihan || [{ v: s.awal }]; return o.reduce(function (j, v, i) { return j.then(function () { return lukis(function (w) { return g.ADEGAN[s.adegan](w, Object.assign({}, s.opsi || {}, { awal: v.v || s.awal })); }).then(function (a) { isiKiri(a, { h: s.h, catatan: i ? null : s.catatan }, v.k ? [[v.k, v.t]] : s.poin || []); }); }); }, Promise.resolve()); },
      lebar: function (s) { return lukis(function (w) { return g.ADEGAN[s.adegan](w, {}); }).then(function (a) { var x = slide('Gambar lebar', s); pasang(x, a, .6, 1.45, L - 1.2, 4.1, s.h); teks(x, s.ket, { x: 1.2, y: 5.7, w: L - 2.4, h: 1.15, fontSize: 18, align: 'center', color: C.background2, objectName: 'Keterangan' }); }); },
      tujuan: function (s) { return kartu(s); }, rangkum: function (s) { return kartu(s).then(function (x) { teks(x, 'Sumber: ' + D.sumber, { x: 4, y: T - .58, w: L - 5.2, h: .5, fontSize: 10, valign: 'middle', color: C.accent6, objectName: 'Sumber' }); }); },
      langkah: function (s) { return kartu(s, true); }, salah: function (s) { return kartu(s); },
      tabel: function (s) { tabel(s, s.head, s.rows); },
      banding: function (s) { var T2 = { naik: '+ ', turun: '− ', tetap: '= ', bagi: '÷ ' }; tabel(s, ['', s.kiri, s.kanan], s.baris.map(function (b) { return [b[0], T2[b[1]] + b[2], T2[b[3]] + b[4]]; })); },
      soal: function (s) { return ikon(s.o || 'kalkulator').then(function (im) { hitungan(s, im, s.soal, s.langkah, s.hasil, s.mulai); }); },
      hitung: function (s) { return ikon('kalkulator').then(function (im) { hitungan(s, im, s.diketahui, s.langkah.map(function (l) { return l[0] + ': ' + l[1] + ' = ' + l[2]; }), s.uji); }); },
      susun: function (s) { return lukis(function (w) { return g.ADEGAN.pack(w, { s: s.s, p: s.p }); }).then(function (a) { var n = g.ESA_ANGKA; isiKiri(a, s, [['Susunan', s.p + 'P' + s.s + 'S dari sel ' + n(s.v) + ' V ' + s.ah + ' Ah'], ['Tegangan', n(s.s * s.v) + ' V'], ['Kapasitas', s.p * s.ah + ' Ah'], ['Energi', n(s.s * s.v * s.p * s.ah / 1000, 2) + ' kWh']]); }); },
      cek: function (s) {
        return ikon(s.o || 'tanya').then(function (im) {
          [0, 1].forEach(function (jawab) {
            var x = slide('Pertanyaan', { h: s.q }); x.addImage({ data: im, x: 1.6, y: .8, w: 1.5, h: 1.5, altText: s.h, objectName: 'Gambar' });
            teks(x, jawab ? 'Jawaban' : s.h, { x: 1.6, y: 2.45, w: 6, h: .4, fontSize: 16, bold: true, color: C.accent5, objectName: 'Label' });
            if (jawab) teks(x, s.a, { x: 1.6, y: 4.65, w: L - 3.2, h: 2, fontSize: muat([s.a], L - 3.2, 2, 20, 14), color: C.background2, objectName: 'Jawaban' });
          });
        });
      }
    };
    return D.slide.reduce(function (j, s, i) { return j.then(function () { if (maju) maju(i / D.slide.length); return JENIS[s.t](s); }); }, Promise.resolve())
      .then(function () { return P.write({ outputType: 'arraybuffer' }); }).then(function (b) { return g.JSZip.loadAsync(b); })
      .then(function (z) {
        // pptxgenjs menulis palet bawaan Office; ganti dengan warna Electra. Folder kosong dibuang.
        var n = 'ppt/theme/theme1.xml';
        return z.file(n).async('string').then(function (x) {
          z.file(n, x.replace(/<a:clrScheme\b[\s\S]*?<\/a:clrScheme>/, '<a:clrScheme name="Electra">' + Object.keys(TEMA).map(function (k) { return '<a:' + k + '><a:srgbClr val="' + TEMA[k] + '"/></a:' + k + '>'; }).join('') + '</a:clrScheme>').replace(/(<a:(?:theme|fontScheme)\b[^>]*?\bname=")[^"]*"/g, '$1Electra"'));
          Object.keys(z.files).forEach(function (k) { if (z.files[k].dir) delete z.files[k]; });
          return z.generateAsync({ type: 'blob', compression: 'DEFLATE', mimeType: 'application/vnd.openxmlformats-officedocument.presentationml.presentation' });
        });
      }).then(function (b) { lepas(); return b; }, function (e) { lepas(); throw e; });
  };
})(window);
