# Pustaka antarmuka

Situs ini tanpa React dan tanpa langkah build. Pustaka yang bisa berjalan tanpa
React dirakit menjadi berkas sendiri di `pustaka/`. Yang berupa komponen React
ditulis ulang seperlunya dengan JS dan CSS biasa.

| Pustaka | Versi atau commit | Lisensi | Dipakai untuk |
| --- | --- | --- | --- |
| [Motion](https://github.com/motiondivision/motion) | 15.0.2 | MIT | kartu muncul bergantian, garis tab yang bergeser |
| [NumberFlow](https://github.com/barvian/number-flow) | 0.6.2 | MIT | jumlah modul di beranda, tiga angka di halaman akun |
| [bezier-easing](https://github.com/gre/bezier-easing) | 3.2.0 | MIT | laju percikan klik |
| [dnd kit](https://github.com/clauderic/dnd-kit) | `@dnd-kit/dom` 0.5.4 | MIT | urutan peran di halaman akun |
| [Animate UI](https://github.com/imskyleen/animate-ui) | 43ac1f4 | MIT + Commons Clause | bintang panggung (gravity stars), garis tab (highlight) |
| [Magic UI](https://github.com/magicuidesign/magicui) | ef3b3c1 | MIT | kilau ubin (shine border), ikon mengorbit (orbiting circles), kartu masuk (blur fade) |
| [AffectUI](https://github.com/flohoeller/affectui) | 5f44064 | MIT | nama per huruf (text reveal), baris kemajuan (progress tracker), orbit tokoh (model orbit) |
| [React Bits](https://github.com/DavidHDev/react-bits) | 4c1952c | MIT + Commons Clause | percikan klik (click spark), cahaya kartu (spotlight card), kartu miring (tilted card) |

Commons Clause: boleh dipakai di dalam situs atau aplikasi, tidak boleh dijual
sebagai pustaka komponen. Teks lisensi lengkap dirilis di `pustaka/LISENSI.txt`.

## Merakit ulang

Di map kosong di luar repo, dengan `REPO` menunjuk ke repo ini:

```bash
npm i motion@15.0.2 number-flow@0.6.2 bezier-easing@3.2.0 @dnd-kit/dom@0.5.4 esbuild@0.28.2
```

```bash
for f in gerak urut; do cp "$REPO/tools/pustaka/$f.js" . && npx esbuild $f.js --bundle --minify --format=iife --target=es2020 --legal-comments=none --banner:js="/* Lisensi pustaka di dalam berkas ini: /pustaka/LISENSI.txt */" --outfile="$REPO/pustaka/$f.js"; done
```

Naikkan `?v=` di `hidup.js` (gerak) atau `akun.js` (urut) setelah dirakit ulang.

## Kapan dimuat

- `pustaka/gerak.js` menyusul saat peramban senggang setelah beranda selesai. Tidak dimuat bila perangkat meminta kurangi gerakan.
- `pustaka/urut.js` hanya saat halaman akun dibuka dengan dua peran atau lebih.
- Musik latar (`musik.js`) dirakit dengan Web Audio, tanpa berkas audio dan tanpa hak cipta pihak lain.
