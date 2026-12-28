"""Rakit bingkai dari gerak.py menjadi video sampul dan daftar isinya.

    python video.py <folder-bingkai> modul|lab [jumlah-bingkai]

Bingkai yang dirender hanya sebagian; sisanya diisi ffmpeg supaya gerakannya halus.
Putaran diolah tiga kali berturut-turut lalu diambil bagian tengahnya, sehingga
bingkai antara di sambungan akhir-awal juga ikut dihitung.
"""
import glob, os, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
asal, jenis = sys.argv[1], sys.argv[2]; N = int(sys.argv[3]) if len(sys.argv) > 3 else 32
AKAR = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..'); tujuan = os.path.join(AKAR, 'vid/sampul', jenis); os.makedirs(tujuan, exist_ok=True)
DETIK = 4
def rakit(d):
    k = os.path.basename(d); f = [f'{d}/{i:03d}.png' for i in range(N)]
    if not all(map(os.path.exists, f)): return print('LEWATI', k, 'bingkai belum lengkap')
    jadi = f'{tujuan}/{k}.mp4'
    if os.path.exists(jadi) and os.path.getsize(jadi) and os.path.getmtime(jadi) > max(map(os.path.getmtime, f)): return  # sudah dirakit
    daftar = f'{d}/daftar.txt'; open(daftar, 'w').write(''.join(f"file '{os.path.abspath(x)}'\nduration {DETIK/N}\n" for x in f*3))
    r = subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', daftar, '-vf',
        f'fps={N/DETIK},minterpolate=fps=24:mi_mode=mci:mc_mode=aobmc:vsbmc=1:scd=none,trim={DETIK}:{2*DETIK},setpts=PTS-STARTPTS,format=yuv420p',
        '-an', '-c:v', 'libx264', '-preset', 'veryslow', '-crf', '27', '-tune', 'animation', '-threads', '1', '-movflags', '+faststart', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', f'{tujuan}/{k}.mp4'], capture_output=True, text=True)
    print('OK' if r.returncode == 0 else 'GAGAL '+r.stderr[-300:], k, os.path.getsize(f'{tujuan}/{k}.mp4')//1024 if r.returncode == 0 else '', flush=True)
with ThreadPoolExecutor(4) as p: list(p.map(rakit, sorted(glob.glob(os.path.join(asal, '*')))))
ada = {j: sorted(os.path.basename(x)[:-4] for x in glob.glob(os.path.join(AKAR, 'vid/sampul', j, '*.mp4'))) for j in ('modul', 'lab')}
open(os.path.join(AKAR, 'data/sampul-gerak.js'), 'w').write('// Sampul yang punya versi bergerak di /vid/sampul/. Ditulis oleh tools/lab-cover/video.py.\nwindow.SAMPUL_GERAK = {\n'+''.join(f"  {j}: '{' '.join(v)}',\n" for j, v in ada.items())+'};\n')
print({j: len(v) for j, v in ada.items()})
