# Sampul 3D

Sumber 142 gambar lab di `img/lab/` dan 223 gambar modul Teori di `img/modul/`. Perlu Python dengan `bpy`, `shapely`, dan `pillow`.

    python jalan.py hasil final 0 1            # semua adegan (yang sudah ada dilewati)
    python jalan.py hasil final 0 1 loto-sequence,wlab-bess
    python webp.py hasil ../../img/lab

`jalan.py <keluaran> <uji|final> <bagian> <jumlah-bagian> [id,...]`: pakai beberapa bagian untuk merender paralel.
Adegan peta dunia membaca `countries-*.json` dari paket npm `world-atlas`; arahkan variabel `WORLD_ATLAS` ke foldernya.

## Modul Teori

Adegan modul ada di `modul1.py` s.d. `modul5.py` (satu adegan per kode modul), dengan komponen tambahan di `parts2.py`. Pakai `SET=modul`:

    SET=modul python jalan.py hasil-modul final 0 1
    python webp.py hasil-modul ../../img/modul 800 450

Sesudahnya tambahkan `'<KODE>': '/img/modul/<KODE>.webp'` ke `data/module-thumbs.js` dan naikkan `?v=` berkas itu di `index.html`.

## Buku Library

Satu adegan tegak per id buku di `buku.py` (id = `data/books.js`). Pakai `SET=buku`:

    SET=buku python jalan.py hasil-buku final 0 1
    python webp.py hasil-buku ../../img/library 480 720
