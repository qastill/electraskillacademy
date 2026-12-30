import sys, time, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import parts; from parts import *; import adegan
MODUL = os.environ.get('SET') == 'modul'          # SET=modul: sampul modul Teori (800x450); tanpa itu: sampul lab
BUKU = os.environ.get('SET') == 'buku'            # SET=buku: sampul buku Library (tegak 480x720)
if MODUL or BUKU: adegan.A.clear()
for n in (('buku',) if BUKU else ('modul1', 'modul2', 'modul3', 'modul4', 'modul5') if MODUL else ('adegan2', 'adegan3')):
    if os.path.exists(os.path.join(os.path.dirname(os.path.abspath(__file__)), n+'.py')): __import__(n)
out, mode, k, n = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]); pilih = sys.argv[5].split(',') if len(sys.argv) > 5 else None
ids = [i for i in adegan.A if not pilih or i in pilih][k::n]; ids = [i for i in ids if mode == 'uji' or not os.path.exists(f'{out}/{i}.png')]; os.makedirs(out, exist_ok=True)
for i in ids:
    f, bg, az, el, kw = adegan.A[i]; t = time.time(); reset()
    try:
        if BUKU: kw = {**(dict(W=240, H=360, samples=5) if mode == 'uji' else dict(W=480, H=720, samples=14)), 'isi': (.84, .52), 'geser': (0, -.05), **kw}
        f(); render(f'{out}/{i}.png', adegan.BG[bg], az, el, **{**((dict(W=352, H=198, samples=6) if MODUL else dict(W=400, H=250, samples=10)) if mode == 'uji' else dict(W=800 if MODUL else 720, H=450, samples=16)), **kw}); print('OK', i, round(time.time()-t, 1), flush=True)
    except Exception as e: import traceback; print('GAGAL', i, repr(e), traceback.format_exc().splitlines()[-4:], flush=True)
