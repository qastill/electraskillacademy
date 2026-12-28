"""Versi bergerak dari sampul 3D: putaran pendek yang ujungnya menyambung ke awal.

    SET=modul python gerak.py <folder> <bagian> <jumlah-bagian> [id,...]   # tanpa SET: sampul lab

Bingkai 0 sama persis dengan gambar diamnya, jadi video bisa muncul di atas gambar
tanpa meloncat. Yang bergerak: kamera (mengitari benda pelan-pelan) dan komponen
yang memang bergerak: turbin, kipas, roda gigi, uap, api, jarum alat ukur, molekul.
"""
import inspect, math, os, subprocess, sys, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy
from mathutils import Matrix, Vector
import parts

LAKU = []        # (daftar objek, fungsi(t, i) -> matriks lokal terhadap poros)
TAU = 2*math.pi

def putar(sudut, sumbu): return Matrix.Rotation(math.radians(sudut), 4, sumbu)
def catat(obj, poros, fn):
    inv = poros.inverted(); LAKU.append([(o, poros, inv, o.matrix_world.copy(), i, len(obj)) for i, o in enumerate(obj)]+[fn])

def bungkus(mod, nama, fn, ambil=lambda o, a: o, pusat=lambda a: a['p']):
    """Catat objek yang dibuat komponen `nama`, lalu gerakkan dengan fn(t, i, n, a)."""
    asli = getattr(mod, nama); tanda = inspect.signature(asli)
    def baru(*a, **k):
        n = len(parts.ISI); hasil = asli(*a, **k); b = tanda.bind(*a, **k); b.apply_defaults(); arg = b.arguments
        o = ambil(parts.ISI[n:], arg)
        if o:
            poros = parts.STACK[-1] @ Matrix.Translation(Vector(pusat(arg))) @ Matrix.Scale(arg.get('s', 1) or 1, 4)
            catat(o, poros, lambda t, i, n, arg=arg: fn(t, i, n, arg))
        return hasil
    baru.__wrapped__ = asli; setattr(mod, nama, baru)

goyang = lambda t, d, f=1, fase=0: d*(math.sin(TAU*(f*t)+fase)-math.sin(fase))
def _uap(t, i, n, a):
    pos = lambda u: Vector((a['geser']*u*u*.5, 0, .396*u)); r = lambda u: .24+.1*u
    if i == n-1:                       # gumpalan teratas menipis, lalu lahir lagi di mulut cerobong
        u, k = (i+t, 1-2*t) if t < .5 else (t-1, 2*t-1)
    else: u, k = i+t, 1
    k = max(k, .02)*r(u)/r(i); return Matrix.Translation(pos(u)) @ Matrix.Scale(k, 4) @ Matrix.Translation(-pos(i))
def _panah(t, i, n, a):
    d = Vector(a['b'])-Vector(a['a']); L = d.length or 1; return Matrix.Translation(d/L*goyang(t, min(.14, .12*L), 2))

bungkus(parts, 'kincir', lambda t, i, n, a: putar(360*t, 'Y'), lambda o, a: o[-3:], lambda a: Vector(a['p'])+Vector((0, -.36, a['h']+.05))*a['s'])
bungkus(parts, 'matahari', lambda t, i, n, a: putar(72*t, 'Y'), lambda o, a: o[1:])
bungkus(parts, 'awan', lambda t, i, n, a: Matrix.Translation((goyang(t, .14), 0, goyang(t, .04, 2))))
bungkus(parts, 'panah', _panah, pusat=lambda a: (0, 0, 0))
bungkus(parts, 'dial', lambda t, i, n, a: putar(goyang(t, 9)+goyang(t, 3, 3), 'Y'), lambda o, a: [o[-2-bool(a['label'])]])
bungkus(parts, 'petir', lambda t, i, n, a: Matrix.Scale(1+goyang(t, .09, 3), 4))
bungkus(parts, 'pohon', lambda t, i, n, a: putar(goyang(t, 2.2, 1, a['p'][0]), 'Y'))
bungkus(parts, 'kaca_pembesar', lambda t, i, n, a: Matrix.Translation((goyang(t, .12), 0, goyang(t, .07, 2))))

def titik(jalur, R, c):
    """Titik cahaya yang menyusuri jalur; di bingkai 0 belum tampak."""
    n = len(parts.ISI); parts.sph(R, (0, 0, 0), c, 'glow', e=4); o = parts.ISI[n:]; del parts.ISI[n:]
    pj = [Vector(q) for q in jalur]; L = [0]
    for a, b in zip(pj, pj[1:]): L.append(L[-1]+(b-a).length)
    def fn(t, i, n):
        d = t*L[-1]; k = next((j for j in range(1, len(L)) if L[j] >= d), len(L)-1); s = (d-L[k-1])/((L[k]-L[k-1]) or 1)
        return Matrix.Translation(pj[k-1].lerp(pj[k], s)) @ Matrix.Scale(max(.001, min(1, 6*t, 6*(1-t))), 4)
    catat(o, parts.STACK[-1].copy(), fn); o[0].matrix_world = parts.STACK[-1] @ Matrix.Scale(.001, 4)
def susul(mod, nama, fn):
    asli = getattr(mod, nama); tanda = inspect.signature(asli)
    def baru(*a, **k): h = asli(*a, **k); b = tanda.bind(*a, **k); b.apply_defaults(); fn(b.arguments); return h
    setattr(mod, nama, baru)
susul(parts, 'kurva', lambda a: titik([(-a['w']/2+a['m']+(a['w']-2*a['m'])*i/40, -.03, a['m']+(a['h']-2*a['m'])*a['fn'](i/40)) for i in range(41)], .055, '#FFFFFF'))
import parts2
bungkus(parts2, 'orang', lambda t, i, n, a: Matrix.Translation((0, 0, abs(goyang(t, .07, 1.5, 0)))) @ putar(goyang(t, 2.5, 1, a['p'][0]), 'Y'))
bungkus(parts2, 'centang', lambda t, i, n, a: Matrix.Scale(1+goyang(t, .06, 2), 4))
bungkus(parts2, 'silang', lambda t, i, n, a: Matrix.Scale(1+goyang(t, .06, 2), 4))
bungkus(parts2, 'rotor', lambda t, i, n, a: putar(360/22*7*t, 'X'))
bungkus(parts2, 'kipas', lambda t, i, n, a: putar((-216 if a['face'] == '-y' else 216)*t, 'Y') if a['face'] == '-y' else putar(216*t, 'Z'), lambda o, a: o[4:9])
bungkus(parts2, 'gerigi', lambda t, i, n, a: putar(360/a['n']*3*t, 'Y' if a['face'] == '-y' else 'Z'))
bungkus(parts2, 'uap', _uap)
bungkus(parts2, 'api', lambda t, i, n, a: Matrix.Diagonal((1+goyang(t, .05, 2, i), 1, 1+goyang(t, .14, 3, i*1.7), 1)))
bungkus(parts2, 'co2', lambda t, i, n, a: putar(goyang(t, 14, 1, a['p'][0]), 'Y') @ putar(goyang(t, 12), 'Z'))
bungkus(parts2, 'h2', lambda t, i, n, a: putar(goyang(t, 26, 1, a['p'][0]), 'Y'))
bungkus(parts2, 'atom', lambda t, i, n, a: putar(goyang(t, 34), 'Z'))
bungkus(parts2, 'bumi', lambda t, i, n, a: putar(goyang(t, 16), 'Z'))
bungkus(parts2, 'kapal', lambda t, i, n, a: Matrix.Translation((0, 0, goyang(t, .05, 2))) @ putar(goyang(t, 1.6), 'Y'))

import adegan
MODUL = os.environ.get('SET') == 'modul'
if MODUL: adegan.A.clear()
for m in (('modul1', 'modul2', 'modul3', 'modul4') if MODUL else ('adegan2', 'adegan3')): __import__(m)

def terapkan(t):
    for g in LAKU:
        fn = g[-1]
        for o, P, inv, M0, i, n in g[:-1]: o.matrix_world = P @ fn(t, i, n) @ inv @ M0

def film(id, keluar, W, H, N, sampel):
    f, bg, az, el, kw = adegan.A[id]; parts.reset(); LAKU.clear(); f()
    os.makedirs(keluar, exist_ok=True); s = bpy.context.scene; s.render.use_persistent_data = True
    parts.render(f'{keluar}/000.png', adegan.BG[bg], az, el, **{**dict(W=W, H=H, samples=sampel), **kw})
    c = s.cycles; c.max_bounces, c.diffuse_bounces, c.glossy_bounces = 3, 2, 2; c.denoising_prefilter = 'FAST'   # bingkai 0 tetap mutu penuh
    q = [o.matrix_world @ Vector(b) for o in parts.ISI for b in o.bound_box]; mid = Vector([(min(v[i] for v in q)+max(v[i] for v in q))/2 for i in range(3)])
    cam = s.camera; a0, e0 = math.radians(az), math.radians(el)
    arah = lambda a, e: Vector((math.sin(a)*math.cos(e), -math.cos(a)*math.cos(e), math.sin(e)))
    D = (cam.location-mid).dot(arah(a0, e0)); T = cam.location-arah(a0, e0)*D
    for k in range(1, N):
        t = k/N; terapkan(t); v = arah(a0+math.radians(goyang(t, 8)), e0+math.radians(goyang(t, 1.5, 2)))
        cam.location = T+v*D*(1+.045*math.sin(TAU*t)**2); cam.rotation_euler = (-v).to_track_quat('-Z', 'Y').to_euler()
        s.render.filepath = f'{keluar}/{k:03d}.png'; bpy.ops.render.render(write_still=True)

if __name__ == '__main__':
    out, k, n = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); pilih = sys.argv[4].split(',') if len(sys.argv) > 4 else None
    W, H, N, sampel = (int(os.environ.get(x, d)) for x, d in (('LEBAR', 480), ('TINGGI', 270 if MODUL else 300), ('BINGKAI', 36), ('SAMPEL', 6)))
    for id in [i for i in adegan.A if not pilih or i in pilih][k::n]:
        t = time.time(); d = f'{out}/{id}'
        if os.path.exists(f'{d}/{N-1:03d}.png'): continue
        try: film(id, d, W, H, N, sampel); print('OK', id, round(time.time()-t, 1), 'gerak', len(LAKU), flush=True)
        except Exception as e: import traceback; print('GAGAL', id, repr(e), traceback.format_exc().splitlines()[-4:], flush=True)
