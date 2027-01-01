// Rumus di layar video teori. Ditulis ringkas di naskah, digambar seperti di buku:
//   {a|b} pecahan · √{a} akar · x_{s} indeks bawah · x^{2} pangkat
//   '…' rumus kimia atau teks tegak, misalnya 'H_{2}O → H_{2} + ½O_{2}'
// Huruf tunggal (boleh didahului Δ) jadi lambang miring; kata biasa tetap tegak.
// Dipakai video-teori.js dan pemeriksa naskah (tools/video/cek.mjs).
const aman = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export function rumusHtml(s) {
  let i = 0, tegak = false;
  const isi = tutup => {
    let h = '', d = 0;
    while (i < s.length && !tutup.includes(s[i])) {
      const c = s[i];
      if (c === "'") { if (!tegak && !s.includes("'", i + 1)) throw new Error(`tanda petik belum ditutup di ${s}`); tegak = !tegak; i++; }
      else if (c === '{') { i++; const a = isi('|}'); if (s[i] !== '|') throw new Error(`pecahan tanpa "|" di ${s}`); i++; const b = isi('}'); if (s[i] !== '}') throw new Error(`kurung belum ditutup di ${s}`); i++; h += `<span class="rm-p"><span>${a}</span><span>${b}</span></span>`; }
      else if (c === '√' && s[i + 1] === '{') { i += 2; const a = isi('}'); if (s[i] !== '}') throw new Error(`akar belum ditutup di ${s}`); i++; h += `<span class="rm-a"><svg viewBox="0 0 20 40" preserveAspectRatio="none"><path d="M1 24l4-3 6 16L19 1" fill="none" stroke="currentColor" stroke-width="2.4" vector-effect="non-scaling-stroke"/></svg><span>${a}</span></span>`; }
      else if (c === '}' || c === '|') throw new Error(`"${c}" tidak pada tempatnya di ${s}`);
      else {
        const m = /^(Δ?\p{L}+|[\d.,]+|\s+|.)/u.exec(s.slice(i))[0]; i += m.length;
        if (/^\s+$/.test(m)) { h += ' '; continue; }
        const lambang = !tegak && /^Δ?\p{L}$/u.test(m) && m !== 'Σ'; let bawah = '', atas = '';
        for (;;) { const t = s.slice(i, i + 2); if (t !== '_{' && t !== '^{') break; const k = s.indexOf('}', i); if (k < 0) throw new Error(`indeks belum ditutup di ${s}`); const x = s.slice(i + 2, k); t[0] === '_' ? bawah = x : atas = x; i = k + 1; }
        h += (lambang ? `<i data-l="${aman(m + (bawah ? '_' + bawah : ''))}">${aman(m)}` : `<span class="${/^[=×÷+−·≈<>≤≥→⇌Σ-]$/.test(m) ? 'rm-o' : /^[\d.,]+$/.test(m) ? 'rm-n' : 'rm-t'}">${aman(m)}`) + (bawah ? `<sub>${aman(bawah)}</sub>` : '') + (atas ? `<sup>${aman(atas)}</sup>` : '') + (lambang ? '</i>' : '</span>');
      }
      if (++d > 200) throw new Error('rumus terlalu panjang');
    }
    return h;
  };
  const h = isi(''); if (!h.trim()) throw new Error('rumus kosong'); return h;
}
export const lambangRumus = s => [...rumusHtml(s).matchAll(/data-l="([^"]+)"/g)].map(m => m[1]);
