"""Komponen tambahan untuk sampul modul Teori: proses, nuklir, panas bumi, CCUS, kebijakan, pusat data."""
from parts import *
import parts
def spin(prof, p=(0, 0, 0), c='besi', k='metal', a0=0, a1=180, t=.08, seg=40, r=(0, 0, 0)):
    """Cangkang putar terbelah (tampak dalam): prof [(r,z)…] luar, tebal t. a0..a1 derajat; 0..180 = separuh belakang."""
    L = list(prof)+[(max(R-t, .001), z) for R, z in reversed(prof)]; m = len(L); v, f = [], []
    for i in range(seg+1):
        a = math.radians(a0+(a1-a0)*i/seg); v += [(R*math.cos(a), R*math.sin(a), z) for R, z in L]
    for i in range(seg):
        for j in range(m): j2 = (j+1) % m; f.append((i*m+j, i*m+j2, (i+1)*m+j2, (i+1)*m+j))
    f += [tuple(range(m)), tuple(seg*m+j for j in reversed(range(m)))]
    me = bpy.data.meshes.new('sp'); me.from_pydata(v, [], f); bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
    parts._halus(me, 30); return parts._obj(me, p, r, mat(c, k))
def orang(p=(0, 0, 0), c='biru', s=1, topi=None, kulit='#D9A07A'):
    with at(*p, s=s):
        lathe([(.42, 0), (.46, .1), (.36, .75), (.2, 1.1), (.1, 1.2)], (0, 0, 0), c, 'kilap'); sph(.3, (0, 0, 1.42), kulit)
        if topi: lathe([(.4, 0), (.38, .05), (.32, .08), (.28, .25), (.12, .36), (0, .38)], (0, 0, 1.5), topi, 'kilap')
def tangki(p=(0, 0, 0), R=.7, h=2, c='putih', label=None, strip=None, s=1, kaki=False, lc='gelap'):
    with at(*p, s=s):
        z = .35 if kaki else 0
        if kaki: [cyl(.06, .5, (R*.7*math.cos(a), R*.7*math.sin(a), 0), 'abutua') for a in (.8, 2.3, 3.9, 5.4)]
        lathe([(R*.9, z), (R, z+.08), (R, z+h), (R*.8, z+h+R*.28), (R*.4, z+h+R*.42), (0, z+h+R*.45)], (0, 0, 0), c, 'kilap')
        if strip: cyl(R+.015, .16, (0, 0, z+h*.82), strip, bev=.01)
        if label: txt(label, (0, -R-.02, z+h*.48), min(R*.55, 1.5*R/max(len(label), 1)*1.3), lc)
def tangki_h(p=(0, 0, 0), L=3, R=.55, c='putih', label=None, s=1, strip=None):
    with at(*p, s=s):
        z = R+.25; lathe([(0, 0), (R*.6, .06), (R*.92, .22), (R, .42), (R, L-.42), (R*.92, L-.22), (R*.6, L-.06), (0, L)], (-L/2, 0, z), c, 'kilap', r=(0, 90, 0))
        for x in (-L*.3, L*.3): box(.22, R*1.5, z*.75, (x, 0, 0), 'abutua')
        if strip: cyl(R+.012, .2, (-L*.35, 0, z), strip, ax='x', bev=.01)
        if label: txt(label, (0, -R-.02, z), R*.6, 'gelap')
def pipa(pts, R=.12, c='besi', k='metal', flens=True):
    tube(pts, R, c, k)
    if flens: [sph(R*1.35, q, c, k) for q in (pts[0], pts[-1])]
def pipal(pts, R=.12, c='besi', k='metal'):
    """Pipa siku-siku dengan sambungan bulat."""
    tube(pts, R, c, k, lurus=True); [sph(R*1.18, q, c, k) for q in pts]
def katup(p=(0, 0, 0), s=1, c='merah'):
    with at(*p, s=s): lathe([(.3, 0), (.3, .06), (.12, .35), (.3, .64), (.3, .7)], (-.35, 0, 0), 'abutua', r=(0, 90, 0)); cyl(.05, .55, (0, 0, 0), 'besi', 'metal'); torus(.28, .045, (0, 0, .55), c, 'kilap'); [box(.52, .05, .04, (0, 0, .53), c, r=(0, 0, a)) for a in (0, 90)]
def pompa(p=(0, 0, 0), s=1, c='biru'):
    with at(*p, s=s): box(2.4, .9, .16, (0, 0, 0), 'abutua'); cyl(.5, .45, (-.8, .22, .75), c, ax='-y', bev=.08); cyl(.2, .6, (-.8, 0, .9), c); cyl(.26, .08, (-.8, 0, 1.5), c); cyl(.36, 1.1, (-.1, 0, .72), 'abutua', ax='x', bev=.06); cyl(.12, .4, (-.55, 0, .72), 'besi', 'metal', 'x'); [cyl(.375, .04, (.1+i*.16, 0, .72), 'gelap', ax='x') for i in range(5)]
def kolom(p=(0, 0, 0), R=.45, h=3.6, c='besi', s=1, k='metal', n=4, label=None):
    with at(*p, s=s):
        lathe([(R*1.15, 0), (R*1.15, .25), (R, .3), (R, h), (R*.75, h+R*.4), (0, h+R*.55)], (0, 0, 0), c, k)
        for i in range(n): torus(R*1.02, .035, (0, 0, .7+i*(h-1)/max(n-1, 1)), 'abutua')
        torus(R*1.3, .025, (0, 0, h*.72), 'kuning'); cyl(R*1.35, .03, (0, 0, h*.66), 'abutua')
        for x in (-.09, .09): tube([(x+R*.55, -R*.95, .3), (x+R*.55, -R*.95, h*.66)], .015, 'kuning', lurus=True)
        [tube([(R*.55-.09, -R*.95, .4+j*.18), (R*.55+.09, -R*.95, .4+j*.18)], .012, 'kuning', lurus=True) for j in range(int((h*.66-.3)/.18))]
        if label: txt(label, (-R*.1, -R-.03, h*.42), R*.6, 'gelap')
def kapal(p=(0, 0, 0), s=1, c='birutua', muatan='tangki', cm='putih', label=None, n=3):
    with at(*p, s=s):
        poly([(-2.9, .95), (-2.6, 0), (2.5, 0), (3.3, 1.15), (2.6, 1.0), (2.3, .95)], 1.1, (0, 0, .0), c, bev=.05); poly([(-2.62, .02), (-2.68, .3), (2.72, .3), (2.5, .02)], 1.13, (0, 0, 0), 'bata' if 'bata' in C else 'karat', bev=.05); box(5.2, 1.0, .06, (-.2, 0, .95), 'karat')
        box(.9, .95, 1.1, (-2.25, 0, .95), 'putih'); box(1.0, 1.1, .3, (-2.25, 0, 1.75), 'putih'); box(.95, 1.12, .14, (-2.25, 0, 1.83), 'layar', 'layar'); cyl(.16, .5, (-2.5, .1, 2.05), 'oranye')
        if muatan == 'tangki':
            for i in range(n): sph(.62*3/max(n, 3), (-1.0+i*3.0/max(n-1, 1)*.98, 0, 1.18), cm, 'kilap'); torus(.62*3/max(n, 3), .03, (-1.0+i*3.0/max(n-1, 1)*.98, 0, 1.18), 'abutua')
        elif muatan == 'silinder': [cyl(.33, 3.4, (-1.45, y, 1.35), cm, 'kilap', 'x', bev=.15) for y in (-.33, .33)]
        elif muatan == 'peti':
            for i in range(4):
                for j in range(2 if i % 3 else 1): box(.78, .95, .42, (-1.2+i*.86, 0, 1.0+j*.43), ('merah', 'kuning', 'tosca', 'oranye', 'hijau')[(i+j) % 5], bev=.03)
        if label: txt(label, (.2, -.62, .62), .34, 'putih')
def laut(w=8, d=3, p=(0, 0, 0), c='#2E7FB3'):
    x, y, z = p; box(w, d, .22, (x, y, z-.2), c, 'kilap', bev=.08); R = random.Random(2)
    for _ in range(7): a, b = R.uniform(-w/2+.5, w/2-1), R.uniform(-d/2+.2, -.75); tube([(x+a, y+b, z+.03), (x+a+.15, y+b, z+.07), (x+a+.3, y+b, z+.03), (x+a+.45, y+b, z+.07), (x+a+.6, y+b, z+.03)], .02, 'putih', 'plastik')
def truk(p=(0, 0, 0), s=1, c='merah', muatan='tabung', cm='putih', label=None, rz=0):
    with at(*p, rz=rz, s=s):
        box(1.0, 1.15, 1.25, (2.0, 0, .45), c, 'kilap', .12); box(.5, 1.17, .5, (2.2, 0, 1.05), '#1A2733', 'kilap', .05); box(4.9, .8, .18, (-.1, 0, .42), 'gelap')
        for x in (-2.0, -1.4, 1.1, 2.1): [cyl(.3, .2, (x, y+.1, .3), 'hitam', 'karet', '-y', bev=.05) for y in (-.5, .5)]; cyl(.15, .22, (x, -.41, .3), 'besi', 'metal', '-y')
        if muatan == 'tabung': [cyl(.2, 3.6, (-2.4, -.4+j*.4, .85+i*.42), cm, 'kilap', 'x', bev=.1) for i in range(3) for j in range(3)]; [box(.08, 1.3, 1.35, (x, 0, .6), 'abutua') for x in (-2.0, -.6, .8)]
        elif muatan == 'tangki': lathe([(0, 0), (.45, .08), (.6, .3), (.6, 3.3), (.45, 3.52), (0, 3.6)], (-2.4, 0, 1.22), cm, 'kilap', r=(0, 90, 0))
        elif muatan == 'box': box(3.6, 1.2, 1.45, (-.6, 0, .6), cm, bev=.05)
        if label: txt(label, (-.6, -.64, 1.25), .36, 'gelap')
def rak(p=(0, 0, 0), s=1, n=8, c='gelap', led=('hijau',), h=3.2, w=1.5, rz=0):
    with at(*p, rz=rz, s=s):
        box(w, 1.3, h, (0, 0, 0), c, bev=.05); dz = (h-.25)/n
        for j in range(n): box(w-.2, .04, dz-.07, (0, -.66, .14+j*dz), 'abutua', bev=.02); lampu_tanda((-w/2+.25, -.68, .14+(j+.45)*dz), led[j % len(led)], R=.035); lampu_tanda((-w/2+.38, -.68, .14+(j+.45)*dz), led[(j+1) % len(led)], R=.035); [box(.06, .02, dz*.35, (w/2-.2-i*.12, -.685, .14+j*dz+dz*.2), 'gelap', bev=0) for i in range(4)]
def ikatan(a, b, R=.09, c='besi'): tube([a, b], R, c, 'plastik', lurus=True)
def co2(p=(0, 0, 0), s=1, ry=0, rz=0, huruf=False):
    with at(*p, ry=ry, rz=rz, s=s):
        sph(.42, (0, 0, 0), 'gelap', 'kilap'); [sph(.36, (x, 0, 0), 'merah', 'kilap') for x in (-.72, .72)]
        if huruf: txt('C', (0, -.43, 0), .34, 'putih'); [txt('O', (x, -.37, 0), .3, 'putih') for x in (-.72, .72)]
def h2(p=(0, 0, 0), s=1, ry=0, c='putih'):
    with at(*p, ry=ry, s=s): [sph(.32, (x, 0, 0), c, 'kilap') for x in (-.24, .24)]
def atom(p=(0, 0, 0), s=1, inti=12, c=('merah', 'biru'), orbit=3, ce='kuning', benih=2):
    R = random.Random(benih)
    with at(*p, s=s):
        for i in range(inti):
            a = math.acos(1-2*(i+.5)/inti); b = i*2.4; r = .3*(inti/12)**.33; sph(.2, (r*math.sin(a)*math.cos(b), r*math.sin(a)*math.sin(b), r*math.cos(a)), c[i % 2], 'kilap')
        for i in range(orbit):
            with at(ry=i*180/orbit, rx=0):
                q = [(1.55*math.cos(t), 0, .55*math.sin(t)) for t in [j*math.pi/32 for j in range(64)]]; tube(q, .025, 'besi', 'metal', lurus=True, siklik=True); a = R.uniform(.3, 1.2); sph(.13, (1.55*math.cos(a), 0, .55*math.sin(a)), ce, 'glow', e=1.5)
def kubah(p=(0, 0, 0), s=1, c='beton', R=1.1, h=1.6, belah=False):
    prof = [(R, 0), (R, h)]+[(R*math.cos(a), h+R*.8*math.sin(a)) for a in [i*math.pi/2/12 for i in range(1, 12)]]+[(.001, h+R*.8)]
    with at(*p, s=s):
        if belah: spin(prof, (0, 0, 0), c, 'plastik', 0, 180, .14)
        else: lathe(prof, (0, 0, 0), c); torus(R*1.0, .04, (0, 0, h), 'abu'); [box(.12, .06, h, (R*math.sin(a), -R*math.cos(a), 0), 'abu', r=(0, 0, math.degrees(a))) for a in (-.9, -.3, .3, .9)]
def bejana(p=(0, 0, 0), s=1, c='besi', belah=True, teras=True, air=True):
    """Bejana reaktor terbelah dengan rakitan bahan bakar menyala."""
    pr = [(.05, -.45)]+[(.8*math.sin(a), .35-.8*math.cos(a)) for a in [i*math.pi/2/8 for i in range(1, 9)]]+[(.8, 2.4)]+[(.8*math.cos(a), 2.4+.6*math.sin(a)) for a in [i*math.pi/2/8 for i in range(1, 8)]]+[(.05, 3.0)]
    with at(*p, s=s):
        spin(pr, (0, 0, 0), c, 'metal', 0, 180, .12) if belah else lathe(pr, (0, 0, 0), c, 'metal'); torus(.86, .06, (0, 0, 2.35), 'abutua', bag=.5) if belah else torus(.86, .06, (0, 0, 2.35), 'abutua')
        if air and belah: lathe([(.66, .1), (.66, 1.9)], (0, .02, 0), '#2F86C9', 'kilap')
        if teras:
            for i in range(5): box(.17, .17, 1.05, (-.44+i*.22, -.66 if belah else 0, .35), '#7FD8FF' if i % 2 else '#37A9F0', 'glow', .02, e=2.2)
            for i in range(3): cyl(.035, 1.5, (-.33+i*.33, -.62, 1.45), 'gelap')
        [cyl(.17, .5, (sx*.75, 0, 1.75), 'besi', 'metal', 'x' if sx > 0 else '-x') for sx in (-1, 1)]
def trefoil(p=(0, 0, 0), s=1, c='gelap', latar='kuning', bentuk='bulat'):
    with at(*p, s=s):
        if bentuk == 'bulat': cyl(1.15, .1, (0, .1, 0), latar, 'kilap', '-y')
        elif bentuk: poly([(-1.55, -.95), (1.55, -.95), (0, 1.75)], .12, (0, .1, 0), latar, bev=.08)
        cyl(.17, .06, (0, 0, 0), c, ax='-y')
        for k in range(3):
            a0 = math.radians(60+k*120); A = [a0+math.radians(60)*i/10 for i in range(11)]
            poly([(.28*math.cos(a), .28*math.sin(a)) for a in A]+[(.92*math.cos(a), .92*math.sin(a)) for a in reversed(A)], .05, (0, -.01, 0), c, bev=.005)
def perisai(p=(0, 0, 0), s=1, c='biru', tepi='putih', tanda=True):
    P = [(0, 1.35), (.55, 1.12), (1.05, 1.05), (1.02, .2), (.75, -.55), (0, -1.2), (-.75, -.55), (-1.02, .2), (-1.05, 1.05), (-.55, 1.12)]
    with at(*p, s=s):
        poly([(x*1.14, y*1.14+.0) for x, y in P], .16, (0, .06, 0), tepi, 'kilap', bev=.04); poly(P, .2, (0, 0, 0), c, 'kilap', bev=.04)
        if tanda is True: centang((0, -.18, 0), .9)
def centang(p=(0, 0, 0), s=1, c='putih', R=.11, k='plastik'):
    with at(*p, s=s): tube([(-.45, 0, .02), (-.12, 0, -.32), (.5, 0, .42)], R, c, k, lurus=True); [sph(R, q, c, k) for q in ((-.45, 0, .02), (-.12, 0, -.32), (.5, 0, .42))]
def silang(p=(0, 0, 0), s=1, c='merah', R=.11):
    with at(*p, s=s): [tube([(-.4*a, 0, -.4), (.4*a, 0, .4)], R, c, 'kilap', lurus=True) for a in (-1, 1)]
def awas(p=(0, 0, 0), s=1, tulis='!', c='kuning'):
    with at(*p, s=s): poly([(-1.1, 0), (1.1, 0), (0, 1.9)], .16, (0, 0, 0), c, 'kilap', bev=.08); txt(tulis, (0, -.18, .68), 1.0 if len(tulis) == 1 else .44, 'gelap', ext=.02)
def api(p=(0, 0, 0), s=1, e=2.4):
    with at(*p, s=s):
        lathe([(0, 0), (.42, .12), (.55, .4), (.42, .8), (.2, 1.15), (.0, 1.55)], (0, 0, 0), 'oranye', 'glow', e=e); lathe([(0, 0), (.24, .08), (.3, .28), (.18, .58), (0, .85)], (0, -.34, .05), '#FFD54A', 'glow', e=e*1.2); lathe([(0, 0), (.2, .1), (.22, .3), (0, .8)], (.45, .05, 0), 'merah', 'glow', e=e); lathe([(0, 0), (.18, .1), (.2, .25), (0, .65)], (-.45, .05, 0), 'merah', 'glow', e=e)
def uap(p=(0, 0, 0), s=1, n=4, c='putih', geser=.12):
    with at(*p, s=s): [sph(.24+.1*i, (geser*i*i*.5, .05*(i % 2), .36*i*1.1), c, 'karet') for i in range(n)]
def gerigi(p=(0, 0, 0), R=.8, n=12, h=.3, c='abu', s=1, k='kilap', face='-y', a0=0, lubang='gelap'):
    P = []
    for i in range(n):
        for d, r in ((-.32, .82), (-.2, 1), (.2, 1), (.32, .82)): a = 2*math.pi*(i+d)/n+a0; P.append((R*r*math.cos(a), R*r*math.sin(a)))
    with at(*p, s=s): poly(P, h, (0, 0, 0), c, k, face, bev=.03); cyl(R*.3, .02, (0, -h/2-.03, 0) if face == '-y' else (0, 0, h/2+.03), lubang, ax='-y' if face == '-y' else 'z', bev=.005)
def palu(p=(0, 0, 0), s=1, c='coklat', rz=0):
    with at(*p, s=s, rz=rz):
        cyl(.75, .2, (-.7, 0, 0), c, 'kilap')
        with at(-.7, 0, .55, ry=-14):
            cyl(.32, 1.15, (-.0, .58, .25), c, 'kilap', '-y', bev=.06); [cyl(.345, .1, (0, y, .25), 'emas', 'metal', '-y') for y in (.42, -.3)]; cyl(.09, 2.6, (.25, 0, .25), c, 'kilap', 'x', R2=.13)
def timbangan(p=(0, 0, 0), s=1, miring=8, c='emas', kiri=None, kanan=None):
    with at(*p, s=s):
        cyl(.7, .14, (0, 0, 0), c, 'metal'); cyl(.07, 2.7, (0, 0, .1), c, 'metal'); sph(.14, (0, 0, 2.85), c, 'metal'); a = math.radians(miring); L = 1.6
        tube([(-L*math.cos(a), 0, 2.7+L*math.sin(a)), (L*math.cos(a), 0, 2.7-L*math.sin(a))], .06, c, 'metal', lurus=True)
        for sx, isi in ((-1, kiri), (1, kanan)):
            x, z = sx*L*math.cos(a), 2.7-sx*L*math.sin(a); [tube([(x, 0, z), (x+.6*math.cos(b), .6*math.sin(b), z-1.3)], .014, c, 'metal', lurus=True) for b in (.5, 2.6, 4.7)]
            lathe([(.15, -.16), (.5, -.08), (.68, .04), (.64, .04), (.45, -.03), (0, -.06)], (x, 0, z-1.32), c, 'metal')
            if isi:
                with at(x, 0, z-1.34): isi()
def gedung_negara(p=(0, 0, 0), s=1, c='putih', atap='krem', n=6, kub=False, bendera=True):
    with at(*p, s=s):
        [box(4.4-i*.25, 2.0-i*.2, .14, (0, -.1, i*.14), 'krem') for i in range(3)]; box(3.4, 1.0, 1.7, (0, .3, .4), 'abu'); [cyl(.13, 1.6, (-1.6+i*3.2/(n-1), -.55, .42), c, R2=.11) for i in range(n)]; [box(.36, .36, .1, (-1.6+i*3.2/(n-1), -.55, 2.0), c) for i in range(n)]
        box(3.9, 1.7, .2, (0, 0, 2.08), c)
        if kub: cyl(.95, .4, (0, 0, 2.28), c); lathe([(.95*math.cos(a), .95*math.sin(a)) for a in [i*math.pi/2/10 for i in range(10)]]+[(0, .95)], (0, 0, 2.68), atap, 'kilap'); cyl(.04, .5, (0, 0, 3.6), 'emas', 'metal')
        else: poly([(-2.0, 0), (2.0, 0), (0, .85)], 1.6, (0, 0, 2.28), atap, bev=.03)
        if bendera: tiang_bendera((2.55, -.6, 0), 3.4, .8)
def tiang_bendera(p=(0, 0, 0), h=3, s=1):
    with at(*p, s=s): cyl(.04, h, (0, 0, 0), 'besi', 'metal'); box(1.1, .03, .36, (.58, 0, h-.4), 'merah', bev=.01); box(1.1, .03, .36, (.58, 0, h-.76), 'putih', bev=.01)
def _darat():
    from shapely.geometry import Polygon
    import os
    t = json.load(open(os.path.join(os.environ.get('WORLD_ATLAS', 'world-atlas'), 'countries-110m.json'))); sc, tr = t['transform']['scale'], t['transform']['translate']; arcs = []
    for a in t['arcs']:
        x = y = 0; o = []
        for dx, dy in a: x += dx; y += dy; o.append((x*sc[0]+tr[0], y*sc[1]+tr[1]))
        arcs.append(o)
    out = []
    for g in t['objects']['countries']['geometries']:
        for pol in (g.get('arcs', []) if g['type'] == 'MultiPolygon' else [g.get('arcs', [[]])]):
            r = []
            for i in pol[0]: q = arcs[i] if i >= 0 else arcs[~i][::-1]; r += q[1:] if r else q
            if len(r) > 3: out.append(Polygon(r).buffer(0))
    return out
def bumi(p=(0, 0, 0), R=1.4, lon=110, lat=8, c='#2A6FB0', cd='daun', langkah=3.2):
    """Bola dunia dengan daratan dari titik-titik (data Natural Earth)."""
    from shapely.geometry import Point
    from shapely.strtree import STRtree
    P = _darat(); T = STRtree(P); v, f = [], []; a0 = math.radians(lat)
    with at(*p):
        sph(R, (0, 0, 0), c, 'kilap'); la = -80
        while la < 84:
            n = max(6, int(360*math.cos(math.radians(la))/langkah))
            for i in range(n):
                lo = -180+360*i/n; q = Point(lo, la)
                if not any(P[j].contains(q) for j in T.query(q)): continue
                l, b = math.radians(lo-lon), math.radians(la); d = Vector((math.cos(b)*math.sin(l), -math.cos(b)*math.cos(l), math.sin(b))); d = Matrix.Rotation(a0, 3, 'X') @ d
                if d.y > .35: continue
                u = d.cross(Vector((0, 0, 1))).normalized(); w = u.cross(d); r = R*math.radians(langkah)*.46; k = len(v)
                for h, rr in ((1.0, 1.0), (1.022, .8)):
                    for j in range(8): z = 2*math.pi*j/8; v.append(tuple(d*R*h+(u*math.cos(z)+w*math.sin(z))*r*rr))
                f += [(k+j, k+(j+1) % 8, k+8+(j+1) % 8, k+8+j) for j in range(8)]+[tuple(k+8+j for j in range(8))]
            la += langkah
        me = bpy.data.meshes.new('dt'); me.from_pydata(v, [], f); bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free(); parts._obj(me, (0, 0, 0), (0, 0, 0), mat(cd, 'plastik'))
def nusantara(skala=.2, c='hutan2', c2='sage', h=.14): return daratan((94.5, -11.2, 141.2, 6.0), skala, h=h, c=c, sorot='360', c2=c2)
def strata(lapis, w=5, d=2, p=(0, 0, 0), rumput=True):
    """Lapisan bumi dari atas ke bawah: [(tebal, warna)…]; permukaan di z = p.z."""
    x, y, z = p
    if rumput: box(w, d, .14, (x, y, z-.14), 'daun', 'tanah', .04); z -= .14
    for t, c in lapis: box(w, d, t, (x, y, z-t), c, 'tanah', .03); z -= t
    return z
def rig(p=(0, 0, 0), s=1, h=3.2):
    with at(*p, s=s):
        box(2.0, 1.6, .5, (0, 0, 0), 'abutua'); box(2.1, 1.7, .08, (0, 0, .5), 'kuning'); menara((0, 0, .58), h, 'merah', .85, 0); cyl(.05, h*.55, (0, 0, .5), 'besi', 'metal'); box(.24, .24, .4, (0, 0, h*.5), 'kuning'); box(.7, .6, .55, (.75, -.3, .58), 'putih')
def kepala_sumur(p=(0, 0, 0), s=1, c='merah'):
    with at(*p, s=s):
        cyl(.32, .12, (0, 0, 0), 'abutua'); cyl(.16, 1.9, (0, 0, 0), c, 'kilap')
        for z in (.4, .85, 1.3): box(.44, .4, .28, (0, 0, z), c, 'kilap'); cyl(.05, .25, (0, -.2, z+.14), 'besi', 'metal', '-y'); torus(.2, .035, (0, -.45, z+.14), 'gelap', ax='y')
        cyl(.12, 1.5, (0, 0, 1.44), c, 'kilap', 'x'); cyl(.24, .1, (0, 0, 1.9), c, 'kilap')
def gunung(p=(0, 0, 0), s=1, c='hutan2', asap=True, salju=False):
    with at(*p, s=s):
        lathe([(2.0, 0), (1.45, .5), (.95, 1.15), (.55, 1.8), (.36, 2.15), (.28, 2.1), (.1, 1.95), (0, 1.93)], (0, 0, 0), c, 'tanah'); lathe([(.3, 1.98), (0, 1.99)], (0, 0, .03), 'oranye', 'glow', e=2)
        if asap: uap((.05, 0, 2.3), .75, 4)
def jam(p=(0, 0, 0), R=1, menit=0, jamnya=3, c='putih', s=1):
    with at(*p, s=s):
        cyl(R*1.12, .2, (0, 0, 0), 'gelap', 'kilap', '-y', bev=.07); cyl(R, .03, (0, -.19, 0), c, ax='-y')
        for i in range(12): a = i*math.pi/6; box(.05*R, .02, (.2 if i % 3 == 0 else .1)*R, (math.sin(a)*R*(.72 if i % 3 == 0 else .82), -.225, math.cos(a)*R*(.72 if i % 3 == 0 else .82)), 'gelap', bev=0, r=(0, math.degrees(a), 0))
        for L, a, t in ((.5, jamnya*30+menit*.5, .045), (.76, menit*6, .03)): a = math.radians(a); tube([(0, -.26, 0), (math.sin(a)*L*R, -.26, math.cos(a)*L*R)], t*R, 'gelap', 'plastik', lurus=True)
        cyl(.08*R, .1, (0, -.22, 0), 'merah', ax='-y')
def termometer(p=(0, 0, 0), isi=.7, s=1, c='merah', h=2.4):
    with at(*p, s=s): box(.8, .1, h+.9, (0, .12, 0), 'putih', bev=.08); sph(.3, (0, -.05, .42), c, 'kilap'); cyl(.13, h, (0, -.03, .5), 'abu'); cyl(.1, h*isi, (0, -.1, .5), c, 'kilap'); [box(.2 if i % 2 else .3, .02, .03, (.24, .05, .85+i*(h-.5)/7), 'gelap', bev=0) for i in range(8)]
def sel18650(p=(0, 0, 0), c='hijau', s=1, R=.32, h=1.6, isi=None):
    with at(*p, s=s): cyl(R, h, (0, 0, 0), c, 'kilap', bev=.04); cyl(R*.96, .03, (0, 0, h), 'besi', 'metal'); cyl(R*.38, .09, (0, 0, h+.02), 'besi', 'metal'); torus(R*.9, .02, (0, 0, h-.12), 'gelap')
def blok(p, w=1.4, h=.7, label='', c='tosca', d=.35, size=None, tc='putih'):
    box(w, d, h, p, c, 'kilap', .08)
    if label: txt(label, (p[0], p[1]-d/2-.02, p[2]+h/2), size or min(h*.42, 1.5*w/max(max(len(q) for q in label.split('\n')), 1)*.95), tc)
def buku(p=(0, 0, 0), s=1, w=('merah', 'biru', 'hijau'), judul=None, rz=0):
    with at(*p, s=s, rz=rz):
        for i, c in enumerate(w):
            with at(0, 0, i*.42, rz=(i*37) % 17-8): box(2.2, 1.55, .38, (0, 0, 0), c, bev=.04); box(2.1, 1.5, .28, (.06, -.05, .05), 'krem', bev=.01); box(2.2, .04, .05, (0, -.77, 0), c, bev=.01); box(2.2, .04, .05, (0, -.77, .33), c, bev=.01); (txt(judul[i], (0, -.81, .19), .2, 'gelap') if judul else None)
def cap(p=(0, 0, 0), s=1, c='coklat'):
    with at(*p, s=s): cyl(.55, .18, (0, 0, 0), 'merah', 'karet'); cyl(.58, .22, (0, 0, .16), c, 'kilap'); lathe([(.25, 0), (.16, .3), (.2, .6), (.34, .85), (.26, 1.1), (0, 1.2)], (0, 0, .36), c, 'kilap')
def medali(p=(0, 0, 0), s=1, c='emas', isi=None):
    with at(*p, s=s): [poly([(x-.22, -.2), (x+.22, -.2), (x+.22+sx*.12, -1.3), (x+sx*.12, -1.05), (x-.22+sx*.12, -1.3)], .05, (0, .08, 0), 'merah') for x, sx in ((-.28, -1), (.28, 1))]; gerigi((0, 0, 0), .85, 18, .14, c, k='metal', lubang=c); cyl(.6, .05, (0, -.1, 0), 'putih', ax='-y'); (centang((0, -.2, 0), .7, 'hijau', .1) if isi is None else txt(isi, (0, -.17, 0), .42, 'gelap'))
def kipas(p=(0, 0, 0), R=.7, s=1, c='gelap', face='-y'):
    with at(*p, s=s, rx=0 if face == '-y' else -90):
        torus(R, .07, (0, 0, 0), c, ax='y'); [torus(R*k, .018, (0, -.1, 0), 'besi', 'metal', 'y') for k in (.35, .65, .95)]
        for i in range(5):
            with at(ry=72*i): poly([(-.06, .1), (-.3*R, .85*R), (.12*R, .9*R), (.1, .1)], .04, (0, 0, 0), 'abu', bev=.01)
        cyl(.17*R, .16, (0, 0, 0), c, ax='-y')
def rotor(p=(0, 0, 0), s=1, n=7, c='besi', membesar=True, L=3.4, R0=.5, R1=1.15):
    """Rotor turbin: poros + cakram bersudu, sumbu X."""
    with at(*p, s=s):
        cyl(.13, L+1, (-L/2-.5, 0, 0), 'abutua', 'metal', 'x')
        for i in range(n):
            x = -L/2+L*i/(n-1); R = R0+(R1-R0)*i/(n-1) if membesar else R1; cyl(R*.55, .16, (x-.08, 0, 0), c, 'metal', 'x'); m = 22
            for j in range(m): a = 2*math.pi*j/m; box(.12, .05, R*.48, (x, math.cos(a)*R*.52, math.sin(a)*R*.52), c, 'metal', .006, r=(math.degrees(a)-90, 0, 0))
def turbin_angin_kecil(*a, **k): return kincir(*a, **k)
def gelombang(p=(0, 0, 0), s=1, n=3, c='putih'):
    [torus((.35+.28*i)*s, .04*s, p, c, ax='y', bag=.2, mulai=-.2*math.pi) for i in range(n)]
def rp(p=(0, 0, 0), s=1, n=5): koin(p, n, s)
def koin_tegak(p=(0, 0, 0), R=.6, label='Rp', s=1):
    with at(*p, s=s): cyl(R, .16, (0, .08, 0), 'kuning', 'metal', '-y'); torus(R*.82, .025, (0, -.1, 0), 'emas', 'metal', 'y'); txt(label, (0, -.11, 0), R*.75, 'karat', ext=.02)
def balok3d(vals, w=.5, jarak=.68, warna=('tosca',), p=(0, 0, 0), d=.5, s=1):
    with at(*p, s=s): [box(w, d, max(v, .04), ((i-(len(vals)-1)/2)*jarak, 0, 0), warna[i % len(warna)], 'kilap') for i, v in enumerate(vals)]
def panahk(pts, R=.05, c='kuning', k='plastik', e=2):
    """Panah melengkung mengikuti titik-titik."""
    tube(pts, R, c, k, e=e); a, b = Vector(pts[-2]), Vector(pts[-1]); d = (b-a).normalized(); lathe([(R*2.8, 0), (0, R*5)], b, c, k, r=[math.degrees(x) for x in d.to_track_quat('Z', 'Y').to_euler()], e=e)
def meja(w=5, d=2, p=(0, 0, 0), c='pasir'): box(w, d, .14, (p[0], p[1], p[2]-.14), c, bev=.05)
def dioda(p=(0, 0, 0), s=1): box(.6*s, .4*s, .12*s, p, 'hitam')
