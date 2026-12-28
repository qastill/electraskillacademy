"""Ubah hasil render (PNG) jadi sampul WebP.

    python webp.py <folder-png> ../../img/lab            # lab, 720x450
    python webp.py <folder-png> ../../img/modul 800 450  # modul Teori
"""
import glob, os, sys
from PIL import Image
asal, tujuan = sys.argv[1], sys.argv[2]; os.makedirs(tujuan, exist_ok=True)
ukuran = tuple(map(int, sys.argv[3:5])) if len(sys.argv) > 4 else (720, 450)
for f in glob.glob(os.path.join(asal, '*.png')):
    Image.open(f).convert('RGB').resize(ukuran, Image.LANCZOS).save(os.path.join(tujuan, os.path.basename(f)[:-4] + '.webp'), quality=82, method=6)
