"""Ubah hasil render (PNG) jadi sampul WebP: python webp.py <folder-png> <repo>/img/lab"""
import glob, os, sys
from PIL import Image
asal, tujuan = sys.argv[1], sys.argv[2]; os.makedirs(tujuan, exist_ok=True)
for f in glob.glob(os.path.join(asal, '*.png')):
    Image.open(f).convert('RGB').resize((720, 450), Image.LANCZOS).save(os.path.join(tujuan, os.path.basename(f)[:-4] + '.webp'), quality=82, method=6)
