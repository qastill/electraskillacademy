# Sampul lab 3D

Sumber 142 gambar di `img/lab/`. Perlu Python dengan `bpy`, `shapely`, dan `pillow`.

    python jalan.py hasil final 0 1            # semua adegan (yang sudah ada dilewati)
    python jalan.py hasil final 0 1 loto-sequence,wlab-bess
    python webp.py hasil ../../img/lab

`jalan.py <keluaran> <uji|final> <bagian> <jumlah-bagian> [id,...]`: pakai beberapa bagian untuk merender paralel.
Adegan peta dunia membaca `countries-*.json` dari paket npm `world-atlas`; arahkan variabel `WORLD_ATLAS` ke foldernya.
