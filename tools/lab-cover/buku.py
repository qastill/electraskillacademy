"""Sampul buku Library: satu adegan tegak (2:3) per id buku di data/books.js."""
from parts2 import *
from adegan import BG, s, A, papan, F3, sinus, lonceng, BEBAN
BG.update(malam='#141E33', tomat='#B84A3A', laut='#1F6E8C', lumut='#4C6B3C', anggur='#6B2F4A', gading='#EFE6D2', tembaga2='#A8623A', ungu2='#4B3F86', salem='#E3A48A', es='#BFDCE6')
def M(w=3.6, d=2.4, c='pasir', z=0): box(w, d, .14, (0, 0, z-.14), c, bev=.05)
def lengan(p=(0, 0, 0), c='oranye', s=1, a=28, b=-70, alat='jepit'):
    with at(*p, s=s):
        cyl(.7, .25, (0, 0, 0), 'abutua'); cyl(.48, .5, (0, 0, .25), c)
        with at(0, 0, .85, ry=a):
            sph(.36, (0, 0, 0), 'abutua'); box(.42, .42, 1.7, (0, 0, 0), c, bev=.1)
            with at(0, 0, 1.75, ry=180+b):
                sph(.3, (0, 0, 0), 'abutua'); box(.34, .34, 1.35, (0, 0, 0), c, bev=.09)
                with at(0, 0, 1.45):
                    cyl(.2, .2, (0, 0, 0), 'abutua')
                    if alat == 'jepit': [box(.09, .2, .4, (x, 0, .2), 'besi', 'metal', .02) for x in (-.16, .16)]
                    else: cyl(.07, .5, (0, 0, .2), 'besi', 'metal'); sph(.12, (0, 0, .75), '#9FE3FF', 'glow', e=5)
def parabola(p=(0, 0, 0), s=1, c='putih', el=50, az=20):
    with at(*p, rz=az, s=s):
        cyl(.45, .2, (0, 0, 0), 'abutua'); cyl(.13, 1.3, (0, 0, .2), 'abu')
        with at(0, 0, 1.6, rx=el):
            P = [(0, 0)]+[(r, .22*r*r) for r in (.3, .6, .9, 1.2, 1.5)]; lathe(P+[(1.5, .56)]+[(r, .22*r*r+.06) for r in (1.2, .9, .6, .3)]+[(0, .06)], (0, 0, 0), c, tutup=False)
            [tube([(1.3*math.cos(a), 1.3*math.sin(a), .4), (0, 0, 1.25)], .03, 'besi', 'metal', lurus=True) for a in (0, 2.1, 4.2)]; cyl(.14, .28, (0, 0, 1.15), 'merah')
def magnet(p=(0, 0, 0), s=1, ry=0):
    with at(*p, ry=ry, s=s):
        for sx, c in ((-1, 'merah'), (1, 'biru')):
            n = 16; pts = [(sx*(.9*math.sin(math.pi/2*i/n)), 0, 1.0-.9*math.cos(math.pi/2*i/n)) for i in range(n+1)]
            tube(pts+[(sx*.9, 0, 1.9)], .3, c, 'kilap', lurus=True); cyl(.31, .5, (sx*.9, 0, 1.85), 'besi', 'metal'); txt('U' if sx < 0 else 'S', (sx*.9, -.33, 1.35), .42, 'putih', rz=0) if ry == 0 else None
def solenoida(p=(0, 0, 0), s=1, n=12, medan=True):
    with at(*p, s=s):
        cyl(.42, 2.9, (-1.45, 0, 0), 'krem', ax='x'); [torus(.5, .07, (-1.2+i*2.4/(n-1), 0, 0), 'tembaga', 'metal', 'x') for i in range(n)]
        if medan:
            for sz in (1, -1):
                for k in (1.0, 1.5): tube([(-1.5*math.cos(a)*(1+.1*k), 0, sz*k*math.sin(a)+sz*.05) for a in [math.pi*i/20 for i in range(21)]], .03, '#4FD6FF', 'glow', lurus=True, e=2)
def sumbu3(L=2.2, c='gelap'):
    panah((0, 0, 0), (L, 0, 0), .04, 'merah'); panah((0, 0, 0), (0, L, 0), .04, 'hijau'); panah((0, 0, 0), (0, 0, L), .04, 'biru')
def tulis(baris, w=3.4, h=3.6, c='hijautua', rx=-8, p=(0, 0, 0), size=.42, warna='putih'):
    with at(*p, rx=rx):
        box(w+.24, .12, h+.24, (0, .05, -.12), 'coklat', bev=.05); box(w, .1, h, (0, -.02, 0), c, bev=.02)
        for i, b in enumerate(baris): txt(b, (0, -.09, h-.5-i*(h-.7)/max(1, len(baris)-.4)), size, warna if i % 2 == 0 else 'kuning')
def toga(p=(0, 0, 0), s=1):
    with at(*p, s=s): cyl(.62, .5, (0, 0, 0), 'hitam', R2=.7); box(2.0, 2.0, .1, (0, 0, .5), 'gelap', bev=.03, r=(0, 0, 38)); cyl(.1, .08, (0, 0, .6), 'kuning'); tube([(0, 0, .66), (.6, -.6, .66), (.98, -.95, .6), (1.0, -1.0, .05)], .035, 'kuning'); cyl(.09, .3, (1.0, -1.0, -.25), 'kuning')
def dadu(p, s=1, c='putih', rz=0, rx=0, n=5):
    T = {1: [(0, 0)], 2: [(-1, -1), (1, 1)], 3: [(-1, -1), (0, 0), (1, 1)], 5: [(-1, -1), (1, 1), (-1, 1), (1, -1), (0, 0)], 6: [(-1, -1), (-1, 0), (-1, 1), (1, -1), (1, 0), (1, 1)]}
    with at(*p, rz=rz, rx=rx, s=s):
        box(1.2, 1.2, 1.2, (0, 0, 0), c, 'kilap', .14); d = 'gelap' if c != 'gelap' else 'putih'
        [cyl(.11, .03, (x*.3, -.595, .6+z*.3), d, ax='-y', bev=.01) for x, z in T[n]]; [cyl(.11, .03, (x*.3, y*.3, 1.18), d, bev=.01) for x, y in T[3 if n != 3 else 6]]; [cyl(.11, .03, (.595, y*.3, .6+z*.3), d, ax='x', bev=.01) for y, z in T[2]]
def ponsel(p, s=1, c='gelap', rz=0, fn=None, ry=0):
    with at(*p, rz=rz, ry=ry, s=s):
        box(1.3, .16, 2.6, (0, 0, 0), c, bev=.1); box(1.14, .03, 2.3, (0, -.085, .15), 'layar', 'layar', .03)
        if fn: 
            with at(0, -.13, .15): fn()
def gelembung(p, w=1.5, h=.8, c='hijau', t='', kiri=True):
    x, y, z = p; box(w, .2, h, p, c, bev=.14); poly([(-.2, 0), (.2, 0), (-.28 if kiri else .28, -.32)], .2, (x+(-w*.25 if kiri else w*.25), y, z+.05), c)
    if t: txt(t, (x, y-.12, z+h/2), .34, 'putih')
def transistor(p=(0, 0, 0), s=1, label='BC547', c='gelap'):
    with at(*p, s=s):
        cyl(.75, 1.4, (0, 0, 1.9), c, bev=.08); box(1.2, .3, 1.36, (0, -.62, 1.92), c, bev=.04); txt(label, (0, -.785, 2.6), .27, 'putih')
        [tube([(x, 0, 1.95), (x*1.5, 0, 1.2), (x*1.5, 0, 0)], .06, 'besi', 'metal') for x in (-.4, 0, .4)]
def ic(p, t='AND', s=1, c='gelap'):
    with at(*p, s=s): chip((0, 0, 0), 1.8, 1.0, 4, t, 1, True)
def piston(p=(0, 0, 0), s=1, L=2.4, julur=1.1, c='besi', rz=0):
    with at(*p, rz=rz, s=s):
        cyl(.5, L, (-L/2, 0, .75), c, 'metal', 'x'); [box(.3, 1.2, 1.2, (x, 0, .15), 'birutua', bev=.05) for x in (-L/2, L/2)]
        cyl(.14, julur, (L/2, 0, .75), 'besi', 'metal', 'x'); box(.3, .6, .6, (L/2+julur, 0, .45), 'oranye', bev=.05); [cyl(.11, .3, (x, 0, 1.3), 'emas', 'metal') for x in (-L/2, L/2)]
def pegas(a, b, R=.3, n=8, c='besi', t=.05):
    ax, ay, az = a; L = b[2]-az; tube([(ax+R*math.cos(q*2*math.pi*n), ay+R*math.sin(q*2*math.pi*n), az+L*q) for q in [i/(n*14) for i in range(n*14+1)]], t, c, 'metal', lurus=True)
def obeng(p, rz=0, c='merah', s=1, rx=0):
    with at(*p, rz=rz, rx=rx, s=s): cyl(.17, .95, (0, 0, .2), c, 'kilap', 'x', bev=.06); cyl(.055, 1.3, (.95, 0, .2), 'besi', 'metal', 'x')
def lampu_jalan(p=(0, 0, 0), h=4.6, s=1, sisi=1):
    with at(*p, s=s): cyl(.3, .3, (0, 0, 0), 'abutua'); tube([(0, 0, .2), (0, 0, h*.8), (sisi*.35, 0, h*.97), (sisi*1.2, 0, h)], .09, 'gelap', 'plastik'); box(.9, .36, .14, (sisi*1.45, 0, h-.1), 'gelap', bev=.05); box(.7, .26, .05, (sisi*1.45, 0, h-.14), '#FFD48A', 'glow', .01, e=7)

# ═══ Fondasi ═══
@s('gambar-teknik', 'laut', -20, 38)
def _():
    M(3.8, 4.0, 'coklat'); box(3.0, 3.3, .04, (0, 0, 0), '#1D5C96', bev=.01)
    for i in range(9): box(2.8, .012, .01, (0, -1.5+i*.37, .04), '#8FC4EE', bev=0); box(.012, 3.1, .01, (-1.4+i*.35, 0, .04), '#8FC4EE', bev=0)
    tube([(-1, -.9, .07), (-1, .8, .07), (.2, 1.3, .07), (1, .8, .07), (1, -.9, .07), (-1, -.9, .07)], .03, 'putih', lurus=True); poly([(0, 0), (1.9, 0), (0, 1.5)], .06, (-.6, -1.7, .12), 'kuning', face='z')
    tube([(.9, .1, .1), (1.5, 1.2, .55)], .09, 'merah', 'kilap', lurus=True); lathe([(.09, 0), (0, .3)], (.9, .1, .1), 'krem', r=(0, 200, -30))
@s('pengembangan-peserta', 'kuning', -20, 14)
def _(): buku((0, 0, 0), 1.35, ('biru', 'merah', 'hijau'), None, 12); toga((0, 0, 1.78), 1.15); [orang((x, -1.7, 0), c, .62) for x, c in ((-1.15, 'tosca'), (0, 'oranye'), (1.15, 'ungu'))]
@s('panduan-pandemi', 'mint', -22, 18)
def _():
    laptop((0, .3, 0), lambda w, h: [(box(w*.27, .05, h*.36, (-w*.31+i*w*.31, 0, h*(.52-j*.42)), c, bev=.03), sph(.13, (-w*.31+i*w*.31, -.06, h*(.72-j*.42)), 'krem')) for (i, j, c) in ((0, 0, 'biru'), (1, 0, 'oranye'), (2, 0, 'hijau'), (0, 1, 'ungu'), (1, 1, 'merah'), (2, 1, 'tosca'))], 1.05)
    box(.7, .06, .42, (1.0, -1.7, .3), 'langit', bev=.05); [torus(.18, .02, (1.0+x, -1.7, .5), 'putih', ax='y') for x in (-.45, .45)]; perisai((-.9, -1.6, 0), .55, 'hijau')
# ═══ Instalasi ═══
@s('instalasi-tenaga-xi', 'navy', -18, 10)
def _(): panel(3.2, 4.6, .9, 'krem', False); rel(2.7, (0, .2, 3.0)); [mcb((-.95+i*.45, .1, 2.45), 1, i != 2, 'C16') for i in range(5)]; rel(2.7, (0, .2, .85)); mccb((-.6, .1, .35), '100 A', .95); rcd((.75, .1, .45))
@s('instalasi-tenaga-xii', 'tomat', -26, 12)
def _(): panel(3.3, 4.6, .9, 'abu', False, 'krem'); busbar(2.7, (0, .1, 4.0)); [kontaktor((x, .1, 1.75), t, on=o, s=.95) for x, t, o in ((-1.05, 'K1', 1), (0, 'K2', 0), (1.05, 'K3', 0))]; olr((-1.05, .1, .7), .9); [tombol((.1+i*.8, -.1, 1.0), c) for i, c in enumerate(('hijau', 'merah'))]
@s('instalasi-penerangan-xi', 'malam', -20, 4)
def _(): [bohlam((x, y, z), True, sc, gantung=True) for x, y, z, sc in ((-1.15, 0, 3.2, 1.1), (.15, .2, 2.4, 1.35), (1.4, -.1, 3.4, .95))]; saklar((0, .2, -1.1), 2, (1, 0), 1.1)
@s('tek-penerangan', 'ungu2', -24, 8)
def _(): lampu_jalan((-1.2, 0, 0), 5.2); lampu_jalan((1.5, .9, 0), 4.0, 1, -1); box(4.4, 2.4, .12, (.1, .3, -.12), 'abutua'); [box(.6, .12, .02, (-1.4+i*1.1, -.35, 0), 'kuning', bev=.005) for i in range(4)]; pohon((.3, 1.2, 0), .8)
@s('electrical-installation', 'krem', -22, 8)
def _(): stopkontak((-.95, 0, 2.0), 1.2); saklar((.95, 0, 2.0), 2, (1, 0), 1.2); stopkontak((-.95, 0, 0), 1.2); cyl(.62, .8, (-.95, -.2, .9), 'gelap', ax='-y'); tube([(-.95, -1.0, .9), (-.9, -1.4, .5), (.2, -1.3, -.35), (1.6, -.8, -.1)], .1, 'gelap'); saklar((.95, 0, 0), 1, (0,), 1.2)
@s('homeowner-wiring', 'langit', -30, 14)
def _(): rumah((0, 0, 0), 1.65, 'putih', 'merah'); petir((0, -1.7, 3.0), 1.3, 'kuning', .16); obeng((-1.6, -2.0, 0), 25, 'biru', 1.1); [box(4.6, 3.8, .12, (0, 0, -.12), 'daun')]
@s('tptl-1-prelim', 'teal', -24, 16)
def _(): drum((0, .3, 0), 1.5, 'oranye', 18); obeng((-1.6, -1.6, 0), 10, 'merah', 1.0)
@s('tptl-1-bab1', 'lilac', -26, 10)
def _(): gedung((-.55, .2, 0), 1.9, 1.5, 9, 1, 'birutua', 4, .65); gedung((1.15, -.2, 0), 1.3, 1.2, 5, 1, 'terakota', 3, .6, 7); box(4, 2.8, .12, (.1, 0, -.12), 'sage'); pohon((-1.5, -1.0, 0), .7)
@s('tptl-1-bab2', 'bata', -30, 20)
def _(): [penampang((x, y, z), .62, 2.4, i, c) for x, y, z, i, c in ((-.8, 0, 0, F3+('PE',), 'gelap'), (.8, .1, 0, F3+('N',), 'abutua'), (0, .1, 1.25, ('L1', 'N', 'PE'), 'biru'))]
@s('tptl-1-bab3', 'gading', -26, 14)
def _(): blok_tanah(3.6, 2.2, 2.8); batang_arde((-.8, -1.13, 3.0), 2.6); tube([(-.8, -1.13, 2.95), (-.8, -1.0, 3.5), (.6, -.6, 3.6), (.8, -.4, 4.0)], .07, 'PE'); box(1.2, .6, 1.5, (.8, 0, 2.8), 'putih', bev=.06); simbol_arde((.8, -.35, 3.1), .9)
@s('tptl-3-prelim', 'lumut', -28, 12)
def _(): trafo((0, 0, 0), 'abu', 1.35)
@s('tptl-3-bab', 'salem', -26, 14)
def _(): genset((0, 0, 0), 'kuning', 1.0); box(4.2, 2.6, .14, (0, 0, -.14), 'abutua')
# ═══ Motor & industri ═══
@s('motor-xi-3', 'biru', -32, 18)
def _(): M(3.8, 2.6, 'krem'); motor((-.2, 0, 0), 'oranye', 1.35)
@s('motor-xii-5', 'hutan', -28, 14)
def _(): motor((0, 0, 0), 'tosca', 1.25); kontaktor((-.75, .5, 2.5), 'K1', on=True, s=1.05); olr((.75, .5, 2.65), 1.05); tube([(-.75, .1, 2.6), (-.9, -.6, 2.3), (-.3, -.4, 2.1)], .06, 'L1'); tube([(.75, .1, 2.7), (.8, -.6, 2.3), (.1, -.4, 2.1)], .06, 'L3')
@s('motor-xii-6', 'plum', -20, 10)
def _():
    for a, b in (((0, 3.7), (-1.1, 2.0)), ((-1.1, 2.0), (1.1, 2.0)), ((1.1, 2.0), (0, 3.7))): tube([(a[0], 0, a[1]), (b[0], 0, b[1])], .12, 'kuning', 'kilap', lurus=True)
    [sph(.22, (x, 0, z), c, 'kilap') for x, z, c in ((0, 3.7, 'L1'), (-1.1, 2.0, 'L2'), (1.1, 2.0, 'L3'))]
    for i, c in enumerate(F3): a = math.radians(90+120*i); tube([(0, 0, .55), (1.1*math.cos(a), 0, .55+1.0*math.sin(a))], .12, 'langit', 'kilap', lurus=True); sph(.22, (1.1*math.cos(a), 0, .55+1.0*math.sin(a)), c, 'kilap')
@s('motor-c3-xi', 'es', -30, 14)
def _(): pompa((0, 0, 0), 1.35, 'biru'); pipal([(-.2, .2, 1.6), (-.2, .2, 3.4), (1.2, .2, 3.4)], .2, 'besi', 'metal'); katup((-.2, .2, 2.7), .8)
@s('motor-c3-xii', 'arang', -20, 10)
def _(): box(2.7, .7, 4.2, (0, 0, 0), 'kuning', bev=.12); tombol((-.6, -.4, 3.2), 'hijau', 'START', s=1.5); tombol((.6, -.4, 3.2), 'merah', 'STOP', s=1.5); tombol((0, -.4, 1.4), 'merah', None, True, 2.2); lampu_tanda((0, -.38, 2.3), 'hijau')
@s('tli-1-prelim', 'salem', -28, 14)
def _(): pabrik((0, 0, 0), 1.35, 'krem', True, 2); gerigi((-1.1, -1.7, .7), .7, 12, .3, 'birutua'); gerigi((.15, -1.7, .5), .5, 10, .3, 'oranye', a0=10)
@s('tli-1-bab1', 'teal', -24, 14)
def _(): M(3.6, 2.6, 'krem'); cyl(.5, 1.7, (-1.0, .2, 0), 'hijau', 'kilap'); cyl(.16, .15, (-1.0, .2, 1.7), 'besi', 'metal'); txt('+', (-1.0, -.32, 1.3), .5, 'putih'); bohlam((.9, .2, .1), True, 1.7); tube([(-1.0, .2, 1.85), (-.6, 0, 2.4), (.2, -.1, 1.4), (.7, 0, .3)], .06, 'merah'); tube([(-1.0, -.3, .06), (-.3, -1.0, .06), (.9, -.4, .06)], .06, 'gelap')
@s('tli-1-bab2', 'gading', -16, 6)
def _(): magnet((0, 0, 0), 1.45, 180); [txt(h, (x, -.5, -1.95), .6, 'putih') for h, x in (('U', 1.3), ('S', -1.3))]; [tube([(-1.1+.0, -.2, -3.6-.25*k), (0, -.2, -4.1-.45*k), (1.1, -.2, -3.6-.25*k)], .035, 'gelap') for k in range(3)]
@s('tli-1-bab3', 'laut', -26, 14)
def _(): trafo_kecil((0, 0, .2), 1.7); M(3.6, 2.0, 'krem', .2); tube([(-1.27, -.5, 1.0), (-1.5, -1.0, .6), (-1.3, -1.2, .3)], .05, 'merah'); tube([(1.27, -.5, 1.0), (1.5, -1.0, .6), (1.3, -1.2, .3)], .05, 'biru')
@s('tli-1-bab4', 'zaitun', -20, 10)
def _(): kwh((0, .2, 0), '20482.7', 1.35); [tube([(-.8+i*.55, -.1, .35), (-.8+i*.55, -.7, -.3), (-.8+i*.55, -.5, -.9)], .08, c) for i, c in enumerate(F3+('N',))]
@s('tli-2-bab5', 'navy', -36, 20)
def _():
    spin([(1.35, 0), (1.35, 1.9)], (-.95, 0, 1.4), 'biru', 'plastik', 20, 340, .16, r=(0, 90, 0)); rotor((0, 0, 1.4), .78, 8, 'tembaga', False, 3.2); box(2.4, 2.0, .2, (0, 0, -.2), 'abutua')
@s('tli-2-bab6', 'tomat', -34, 18)
def _():
    cyl(.12, 3.6, (-1.7, 0, 1.4), 'besi', 'metal', 'x'); cyl(.8, 1.4, (-.9, 0, 1.4), 'tembaga', 'metal', 'x'); cyl(.45, .7, (.65, 0, 1.4), 'emas', 'metal', 'x'); [box(.72, .03, .5, (1.0, -.46*math.cos(a), 1.4+.46*math.sin(a)-.25), 'gelap', bev=0) for a in (0,)]
    [box(.4, .35, .34, (1.0, y, 1.23), 'gelap', bev=.04) for y in (-.68, .68)]; [box(1.4, .5, 1.5, (-.2, y, .65), c, bev=.12) for y, c in ((1.2, 'merah'), (-1.25, 'biru'))][:1]; box(3.2, 2.4, .18, (0, 0, .1), 'abutua')
@s('tli-2-bab7', 'mint', -24, 12)
def _(): box(2.5, .9, 2.6, (0, .3, 1.6), 'putih', bev=.1); box(1.6, .08, .7, (0, -.2, 3.2), 'layar', 'layar'); txt('50.0 Hz', (0, -.26, 3.55), .36, '#7CF5B0', k='glow', e=2); tombol((-.6, -.15, 2.4), 'hijau'); tombol((.0, -.15, 2.4), 'merah'); cyl(.26, .16, (.7, -.15, 2.4), 'gelap', ax='-y'); motor((0, -.4, 0), 'biru', .72)
@s('tli-2-bab8', 'kuning', -20, 12)
def _(): multimeter((-.75, 0, 0), '380.5', 1.25, 'V~', False); tang_ampere((1.2, .2, .2), '12.6', 1.05, 'L1')
@s('tli-2-bab9', 'plum', -24, 16)
def _(): transistor((0, 0, 0), 1.25, '2N2222'); resistor((-1.0, -1.4, 0), .9); elko((1.4, -.9, 0), .95, 'biru')
@s('tli-3-bab10', 'arang', -26, 12)
def _():
    box(2.4, 1.2, 3.8, (0, 0, 0), 'abutua', bev=.1); box(1.9, .1, 1.4, (0, -.62, 2.1), 'gelap', bev=.05); box(1.4, .05, .6, (0, -.7, 2.7), 'layar', 'layar'); txt('3~ 37 kW', (0, -.74, 3.0), .28, '#4FD6FF', k='glow', e=2)
    [box(2.0, .05, .07, (0, -.62, .45+i*.2), 'gelap', bev=.01) for i in range(5)]; petir((0, -.7, 1.75), .55, 'kuning', .06); [tube([(-.6+i*.6, -.2, .05), (-.6+i*.6, -.5, -.6), (-.6+i*.6, -.3, -1.1)], .1, c) for i, c in enumerate(F3)]
# ═══ Otomasi ═══
@s('sensor-aktuator-1', 'terakota', -26, 20)
def _():
    M(3.6, 3.0, 'abu'); 
    for x, c, h in ((-1.1, 'biru', 1.8), (0, 'emas', 2.4), (1.1, 'biru', 1.5)): cyl(.32, h, (x, .3, 0), 'besi', 'metal'); cyl(.3, .26, (x, .3, h), c, 'kilap'); cyl(.42, .16, (x, .3, .7), 'besi', 'metal', seg=6); tube([(x, .3, .1), (x+.1, -.5, .1), (x+.3, -1.3, .1)], .07, 'gelap')
    [torus(.35+.25*i, .03, (0, .3, 2.9+.16*i), '#FF6B6B', 'glow') for i in range(3)]
@s('sensor-aktuator-xi-1', 'lumut', -34, 20)
def _(): piston((0, .5, 0), .85, 2.4, 1.1); piston((0, -1.0, 0), .85, 2.4, .5, 'emas'); M(4.0, 3.6, 'krem')
@s('sensor-aktuator-xi-3', 'langit', -34, 24)
def _():
    box(4.0, 1.4, .35, (0, 0, .9), 'gelap', bev=.15); [cyl(.2, 1.5, (-1.7+i*.85, .75, 1.08), 'besi', 'metal', '-y') for i in range(5)]; [box(.12, .12, .9, (x, y, 0), 'abutua') for x in (-1.6, 1.6) for y in (-.5, .5)]; [box(.75, .75, .75, (x, 0, 1.26), c, bev=.05) for x, c in ((-1.3, 'coklat'), (0, 'pasir'), (1.3, 'coklat'))]
    box(.3, .3, 2.6, (0, 1.05, .5), 'abu'); box(.5, .9, .4, (0, .7, 3.0), 'biru'); tube([(0, .5, 3.0), (0, 0, 2.05)], .035, '#FF4B3E', 'glow', lurus=True, e=6)
@s('sensor-aktuator-x-3', 'pink', -18, 10)
def _(): termometer((-1.0, 0, 0), .72, 1.35); dial((1.0, 0, 2.6), .85, 40, label='bar'); cyl(.13, .7, (1.0, .1, 1.1), 'emas', 'metal'); box(1.3, .5, 1.0, (1.0, .1, 0), 'tosca', bev=.08); txt('4–20 mA', (1.0, -.17, .5), .24, 'putih')
@s('teknik-kontrol-1', 'navy', -16, 8)
def _(): box(3.2, .5, 4.2, (0, .1, 0), 'krem', bev=.12); dial((-.75, -.2, 3.1), .62, -40, label='SP'); dial((.75, -.2, 3.1), .62, 25, label='PV'); box(2.6, .06, 1.4, (0, -.18, .85), 'layar', 'layar', .04); tube([(-1.15+2.3*i/40, -.25, 1.0+1.0*(1-math.exp(-i/6)*math.cos(i/3.0))*.62) for i in range(41)], .035, '#7CF5B0', 'glow', lurus=True); tube([(-1.15, -.24, 1.62), (1.15, -.24, 1.62)], .015, 'kuning', lurus=True) 
@s('pneumatik-handout', 'biru', -34, 24)
def _(): piston((0, 0, 0), 1.05, 2.3, 1.0, 'besi'); tube([(-1.2, 0, 1.6), (-1.1, -.2, 2.6), (.2, -.2, 2.7), (.2, 0, 3.1)], .07, 'biru'); tube([(1.2, 0, 1.6), (1.2, -.2, 2.3), (.7, -.2, 2.7), (.6, 0, 3.1)], .07, 'oranye'); box(1.3, .7, .7, (.4, 0, 3.0), 'gelap', bev=.06); M(4.0, 2.4, 'krem')
@s('pneumatik-hidrolik-ptm', 'bata', -28, 14)
def _(): tangki_h((0, 0, .9), 3.0, .75, 'merah', 'UDARA'); motor((-.5, 0, 1.75), 'gelap', .55); dial((1.1, -.2, 2.3), .42, 30, label='bar'); cyl(.06, .5, (1.1, 0, 1.6), 'emas', 'metal')
@s('pneumatik-hidrolik-xi', 'sage', -26, 12)
def _(): [pipal(p, .17, 'besi', 'metal') for p in ([(-1.3, 0, 0), (-1.3, 0, 3.6), (.4, 0, 3.6), (.4, 0, 2.2), (1.4, 0, 2.2), (1.4, 0, 0)], [(-1.3, 0, 1.2), (1.4, 0, 1.2)])]; katup((-1.3, 0, 2.4), .95); katup((0, 0, 1.2), .95, 'biru'); dial((.4, -.2, 4.3), .5, 20, label='bar'); cyl(.05, .3, (.4, 0, 3.6), 'emas', 'metal')
@s('tek-otomasi-1', 'teal', -22, 10)
def _(): plc((0, 0, 1.6), 4, .95); layar(2.6, 1.0, (0, -.2, 0), lambda w, h: [garis([(-1.1, z), (-.4, z)], '#7CF5B0', .03) or garis([(.4, z), (1.1, z)], '#7CF5B0', .03) for z in (.3, .7)], False)
@s('tek-otomasi-2', 'arang', -28, 12)
def _(): M(3.6, 3, 'abu'); lengan((-.7, .2, 0), 'oranye', 1.1); box(.8, .8, .8, (1.2, -.2, 0), 'pasir')
@s('kontrol-refrigerasi-3', 'laut', -24, 6)
def _():
    box(3.2, .8, 1.1, (0, 0, 3.0), 'putih', bev=.16); box(2.8, .1, .16, (0, -.4, 3.05), 'abu', bev=.03); txt('24°', (1.1, -.42, 3.65), .34, '#2E9E5B', k='glow', e=1); [tube([(x, -.5, 2.8), (x+.12, -.7, 2.2), (x-.1, -.9, 1.5), (x+.1, -1.0, .9)], .05, '#6FC8EE', 'glow', e=1) for x in (-1.0, -.35, .35, 1.0)]
    for k in range(3):
        a = math.radians(60*k); tube([(-.75*math.cos(a), 0, .5-.75*math.sin(a)), (.75*math.cos(a), 0, .5+.75*math.sin(a))], .08, 'putih', lurus=True)
@s('kontrol-refrigerasi-4', 'tembaga2', -30, 12)
def _(): box(2.0, 1.6, 4.4, (0, 0, 0), 'putih', bev=.16); box(1.9, .1, 2.6, (0, -.83, 1.7), 'langit', bev=.08); box(1.9, .1, 1.45, (0, -.83, .15), 'langit', bev=.08); box(.1, .14, 1.0, (-.7, -.92, 2.3), 'besi', 'metal'); box(.1, .14, .7, (-.7, -.92, .6), 'besi', 'metal'); txt('−18°C', (.2, -.9, 3.6), .3, 'biru')
# ═══ Pembangkit & transmisi ═══
@s('pembangkit-jilid1', 'laut', -30, 20)
def _():
    box(3.6, .8, 3.0, (0, .6, 0), 'beton', bev=.05); box(3.6, 1.6, 2.4, (0, 1.8, 0), '#2E7FB3', 'kilap', .03); [(box(.5, .3, .9, (x, .15, .6), 'abutua'), poly([(-.22, 0), (.22, 0), (.3, -.7), (-.3, -.7)], 1.0, (x, -.35, .75), 'putih')) for x in (-1.1, 0, 1.1)]; box(3.8, 1.4, .1, (0, -.5, -.1), '#4BA3D1', 'kilap')
@s('pembangkit-190', 'langit', -20, 8)
def _(): kincir((-.7, 0, 0), 4.6, 1, 15); kincir((1.1, .8, 0), 3.2, .9, 45); box(4.2, 2.6, .16, (.1, .2, -.16), 'daun'); pv((.3, -.8, 0), 4, 2, .42, 32, True, 0, .75)
@s('pembangkit-191', 'zaitun', -24, 12)
def _(): menara_dingin((-.7, .4, 0), 1.25); menara_dingin((1.1, 1.0, 0), .95); kubah((.9, -.7, 0), .62); box(4.2, 3.2, .14, (.1, .2, -.14), 'sage'); uap((-.7, .4, 3.4), 1, 3)
@s('generator-xi-3', 'ungu2', -34, 18)
def _(): turbin((0, 0, 0), .95, 'hijau')
@s('jaringan-transmisi', 'salem', -26, 6)
def _(): q = menara((0, 0, 0), 5.4, s=1); [rentang(a, (a[0]*1.7, a[1]-2.2, a[2]-.5), .25, 'gelap', .03) for a in q]; box(3.2, 2.6, .14, (0, 0, -.14), 'daun')
@s('transmisi-1-prelim', 'es', -18, 4)
def _():
    [[lathe([(.1, 0), (.62, .05), (.55, .16), (.16, .3), (.1, .36)], (x, 0, .4+i*.4), 'coklat', 'kilap') for i in range(9)] for x in (-.75, .75)]; box(2.4, .3, .24, (0, 0, 4.05), 'besi', 'metal'); [cyl(.12, 2.4, (x, 1.2, .25), 'abu', 'metal', '-y') for x in (-.75, .75)]
@s('transmisi-1-bab2', 'krem', -18, 10)
def _(): dial((0, 0, 3.1), 1.15, -35, label='kV'); box(2.8, .4, 1.6, (0, .1, 0), 'gelap', bev=.08); [dial((x, -.15, .8), .5, a, label=l) for x, a, l in ((-.68, 30, 'A'), (.68, -10, 'MW'))]
@s('transmisi-2-prelim', 'hutan', -30, 14)
def _(): trafo((0, 0, 0), 'hijau', 1.35); box(3.8, 2.8, .14, (0, 0, -.14), 'abu')
@s('transmisi-2-bab6', 'plum', -20, 8)
def _(): relai((0, 0, 2.2), '21', 1.05, 'Z< 1.8'); relai((0, 0, 0), '87', 1.05, 'dI> 0.3', (0, 1, 0))
@s('perbaikan-peralatan', 'mint', -24, 16)
def _(): cyl(.7, .3, (0, .2, 0), 'putih'); cyl(.12, 1.8, (0, .2, .3), 'putih'); kipas((0, 0, 3.0), 1.15, 1, 'biru'); torus(1.25, .05, (0, -.1, 3.0), 'besi', 'metal', 'y'); obeng((-1.5, -1.3, 0), 12, 'merah', 1.1); palu((1.2, -1.2, 0), .7, 'coklat', 20)
@s('simulasi-komunikasi', 'biru', -20, 8)
def _(): ponsel((-.85, .2, 0), 1.25, 'gelap', 14, lambda: [box(.7, .04, .28, (x, 0, z), c, bev=.05) for x, z, c in ((-.15, 1.6, 'hijau'), (.15, 1.15, 'biru'), (-.15, .7, 'hijau'))]); ponsel((.95, -.1, 0), 1.25, 'putih', -14, lambda: [box(.7, .04, .28, (x, 0, z), c, bev=.05) for x, z, c in ((.15, 1.6, 'oranye'), (-.15, 1.15, 'abu'), (.15, .7, 'oranye'))]); gelembung((0, -.2, 3.7), 1.7, .85, 'kuning', '...')
@s('pkk-xi', 'tomat', -18, 10)
def _(): bohlam((0, 0, .2), True, 2.1, 3); [koin((x, -.9, 0), n, .95) for x, n in ((-1.2, 4), (1.2, 7))]; M(3.6, 2.4, 'krem')
@s('pkk-xii', 'teal', -26, 12)
def _():
    box(3.0, 1.8, 2.6, (0, .3, 0), 'krem', bev=.05); [box(.5, 1.0, .1, (-1.25+i*.5, -.95, 2.35), ('merah', 'putih')[i % 2], bev=.03, r=(24, 0, 0)) for i in range(6)]; box(2.4, .1, 1.0, (0, -.62, 1.15), 'gelap', bev=.02); box(2.8, .5, .16, (0, -.8, 1.0), 'coklat'); box(2.0, .12, .55, (0, -.6, 2.95), 'birutua'); txt('TOKO', (0, -.68, 3.22), .4, 'kuning')
    [box(.4, .4, .4, (x, -.8, 1.16), c, bev=.05) for x, c in ((-.8, 'hijau'), (0, 'oranye'), (.8, 'biru'))]; box(4.0, 3.2, .12, (0, 0, -.12), 'sage')
@s('modul-pelengkap', 'anggur', -28, 16)
def _(): [box(2.4-.12*i, 1.7, .42, (.1*((-1)**i), 0, i*.44), c, bev=.05, r=(0, 0, 6*((-1)**i))) for i, c in enumerate(('biru', 'kuning', 'tosca', 'merah', 'krem'))]; petir((0, -.1, 2.95), 1.4, 'kuning', .2)

# ═══ Akademik ═══
@s('ui-s1-halliday-7', 'navy', -24, 10)
def _():
    [box(.14, .14, 3.2, (x, y, 0), 'emas', 'metal') for x in (-1.6, 1.6) for y in (-.6, .6)]; [box(3.34, .14, .14, (0, y, 3.2), 'emas', 'metal') for y in (-.6, .6)]; box(3.8, 1.8, .16, (0, 0, -.16), 'coklat')
    for i in range(5):
        x = -1.0+i*.5; dx, dz = ((-1.0, .5) if i == 0 else (0, 0)); [tube([(x, y, 3.2), (x+dx, 0, 1.0+dz)], .015, 'putih', lurus=True) for y in (-.6, .6)]; sph(.25, (x+dx, 0, .85+dz), 'besi', 'metal')
@s('ui-s1-halliday-9-sol', 'tomat', -18, 12)
def _():
    box(2.4, .7, .8, (0, 0, 2.0), 'putih', bev=.06); box(1.2, .72, .82, (-.6, 0, 1.99), 'merah', bev=.05); box(1.2, .72, .82, (.6, 0, 1.99), 'biru', bev=.05); txt('U', (-.6, -.38, 2.4), .5, 'putih'); txt('S', (.6, -.38, 2.4), .5, 'putih')
    for sz in (1, -1):
        for k in (.7, 1.2, 1.7): tube([(-(1.2+.12*k)*math.cos(a), 0, 2.4+sz*(k*math.sin(a)+.05)) for a in [math.pi*i/24 for i in range(25)]], .035, 'kuning', lurus=True)
@s('ui-s1-halliday-9-ext', 'malam', -20, 12)
def _(): atom((0, 0, 2.2), 1.7, 18, ('merah', 'biru'), 3)
@s('ui-s1-purcell-9', 'krem', -14, 8)
def _():
    panah((-1.7, 0, 0), (1.9, 0, 0), .05, 'gelap'); panah((-1.6, 0, -.1), (-1.6, 0, 3.6), .05, 'gelap'); f = lambda x: .8+.9*(x+1.4)-.24*(x+1.4)**2+.25*math.sin(3*x)
    [box(.3, .4, f(-1.2+i*.32), (-1.2+i*.32, .1, .05), ('biru', 'birumuda')[i % 2], bev=.02) for i in range(9)]; tube([(-1.5+3.1*i/40, -.15, f(-1.5+3.1*i/40)+.05) for i in range(41)], .07, 'merah', 'kilap', lurus=True)
@s('ui-s1-purcell-9-sol', 'hutan', -18, 8)
def _(): tulis(['∫ x² dx', '= ⅓x³ + C', "f '(x) = 2x"], 3.2, 3.0, 'birutua', size=.5); [cyl(.08, .7, (x, -.5, .0), c, ax='x') for x, c in ((-1.0, 'putih'), (.2, 'kuning'))]
@s('ui-s2-elem-linalg-9', 'langit', -32, 22)
def _(): sumbu3(2.6); panah((0, 0, 0), (1.5, -.9, 2.2), .08, 'kuning', 'kilap'); [tube([a, b], .02, 'putih', lurus=True) for a, b in (((1.5, -.9, 0), (1.5, -.9, 2.2)), ((0, 0, 0), (1.5, -.9, 0)))]; box(3.2, 3.2, .06, (.6, 0, -.1), 'birutua')
@s('ui-s2-elem-linalg-app', 'terakota', -28, 20)
def _(): [[box(.8, .8, .3+.5*((i*2+j*3) % 5), ((i-1)*.95, (j-1)*.95, 0), ('kuning', 'krem', 'tosca', 'putih', 'birutua')[(i*2+j*3) % 5], bev=.06) for j in range(3)] for i in range(3)]
@s('ui-s2-elem-linalg-sol', 'ungu2', -30, 18)
def _(): box(3.0, 3.0, .08, (0, 0, 1.4), 'biru', 'kilap', r=(18, 14, 0)); box(3.0, 3.0, .08, (0, 0, 1.4), 'oranye', 'kilap', r=(-62, 10, 0)); sph(.18, (0, 0, 1.45), 'putih', 'glow', e=4); sph(.05, (0, 0, 3.4), 'putih')
@s('ui-s2-anton-rorres-11', 'gading', -34, 24)
def _():
    W = ('merah', 'putih', 'kuning', 'biru', 'hijau', 'oranye'); R = random.Random(5); box(2.9, 2.9, 2.9, (0, 0, .03), 'hitam', bev=.1)
    for i in range(3):
        for j in range(3): box(.86, .06, .86, ((i-1)*.95, -1.46, .13+j*.95+.03), R.choice(W), bev=.05); box(.86, .86, .06, ((i-1)*.95, (j-1)*.95, 2.92), R.choice(W), bev=.05); box(.06, .86, .86, (1.46, (i-1)*.95, .13+j*.95+.03), R.choice(W), bev=.05); box(.06, .86, .86, (-1.46, (i-1)*.95, .13+j*.95+.03), R.choice(W), bev=.05)
@s('ui-s2-halliday-10-sol', 'sage', -16, 8)
def _(): poly([(-1.7, 0), (1.7, 0), (1.7, 2.2)], 1.3, (0, 0, 0), 'terakota'); a = math.degrees(math.atan2(2.2, 3.4)); box(.9, .8, .7, (.25, 0, 1.32), 'biru', bev=.05, r=(0, -a, 0)); panah((.1, -.1, 1.75), (.1, -.1, .5), .05, 'gelap'); panah((-.0, -.1, 1.75), (-.75, -.1, 2.95), .05, 'kuning'); txt('30°', (-.75, -.7, .25), .34, 'putih')
@s('ui-s2-halliday-9-mek', 'kuning', -22, 12)
def _():
    f = lambda x: 1.7+1.5*math.cos(x*1.9+.3)*math.exp(-(x+1.8)*.16); n = 50; [tube([(-1.8+3.6*i/n, y, f(-1.8+3.6*i/n)) for i in range(n+1)], .05, 'merah', 'kilap', lurus=True) for y in (-.3, .3)]; [cyl(.05, f(x), (x, y, 0), 'putih') for x in [-1.8+.6*i for i in range(7)] for y in (-.3, .3)]
    [(box(.52, .5, .32, (x, 0, f(x)+.1), c, bev=.08), sph(.14, (x, 0, f(x)+.52), 'krem')) for x, c in ((-1.35, 'biru'), (1.35, 'tosca'))]
@s('ui-s2-halliday-9-mek-sol', 'teal', -20, 6)
def _(): box(2.8, .6, .24, (0, 0, 4.4), 'coklat'); [(pegas((x, 0, z), (x, 0, 4.4), .28, 9), box(.8, .7, .8, (x, 0, z-.8), c, bev=.06), txt(t, (x, -.37, z-.4), .28, 'putih')) for x, z, c, t in ((-.75, 2.6, 'merah', '1 kg'), (.75, 1.5, 'oranye', '2 kg'))]
@s('ui-s2-giancoli-7', 'arang', -20, 8)
def _(): box(2.8, .5, .22, (0, .1, 4.4), 'besi', 'metal'); cyl(.8, .3, (0, .1, 3.3), 'kuning', 'kilap', '-y'); cyl(.12, .4, (0, .15, 3.3), 'gelap', ax='-y'); cyl(.05, .9, (0, 0, 3.4), 'besi', 'metal'); [tube([(x, -.05, 3.3), (x, -.05, z)], .04, 'krem', lurus=True) for x, z in ((-.8, 1.9), (.8, .9))]; cyl(.42, .9, (-.8, -.05, 1.1), 'tembaga', 'metal'); cyl(.55, 1.0, (.8, -.05, 0), 'besi', 'metal')
@s('ui-s2-foec-5', 'biru', -30, 26)
def _(): pcb(3.4, 3.2); resistor((-.8, .8, .1), .95); elko((.9, .7, .1), 1.05); resistor((-.7, -.7, .1), .95, 0, ('biru', 'kuning', 'hijau', 'emas')); bohlam((.9, -.8, .1), True, .8)
@s('ui-s3-kreyszig-9', 'plum', -34, 26)
def _(): [[box(.36, .36, 1.1+.75*math.sin(i*.8)*math.cos(j*.8), ((i-4)*.4, (j-4)*.4, 0), ('tosca', 'langit', 'kuning', 'oranye')[min(3, int((1.1+.75*math.sin(i*.8)*math.cos(j*.8)-.3)/.42))], bev=.03) for j in range(9)] for i in range(9)]
@s('ui-s3-kreyszig-10', 'es', -28, 26)
def _(): [torus(.25+.2*i, .1, (0, 0, .9+.7*math.cos(i*.95)*math.exp(-i*.12)), ('merah', 'oranye', 'kuning', 'tosca', 'biru', 'ungu', 'pink', 'merah')[i % 8], 'kilap') for i in range(8)]; sph(.16, (0, 0, 1.75), 'merah', 'kilap')
@s('ui-s3-glynjames-4', 'gading', -20, 10)
def _(): gerigi((-.55, 0, 2.6), 1.05, 16, .35, 'biru'); gerigi((.85, 0, 1.35), .72, 11, .35, 'oranye', a0=8); gerigi((-.75, .0, .55), .55, 9, .35, 'tosca')
@s('ui-s3-glynjames-4-sol', 'bata', -20, 8)
def _():
    box(3.0, .7, .55, (0, 0, 3.0), 'kuning', 'kilap', .12); box(.55, .7, 3.0, (-.75, 0, 0), 'kuning', 'kilap', .12); box(.55, .7, 3.0, (.7, 0, 0), 'kuning', 'kilap', .12); box(.7, .7, .5, (1.05, 0, 0), 'kuning', 'kilap', .12); M(3.6, 2.2, 'krem')
@s('ui-s3-logic-cd-4', 'lumut', -22, 10)
def _():
    pts = [(-.8, .8), (.1, .8)]+[(.1+.8*math.sin(a), .8*math.cos(a)) for a in [math.pi*i/16 for i in range(17)]]+[(-.8, -.8)]
    for z, c, t in ((3.0, 'biru', 'AND'), (.9, 'oranye', 'NAND')):
        poly(pts, .5, (0, 0, z), c, 'kilap'); txt(t, (0, -.32, z), .36, 'putih'); [tube([(-1.6, 0, z+dz), (-.8, 0, z+dz)], .06, 'emas', 'metal', lurus=True) for dz in (-.4, .4)]; tube([(.9, 0, z), (1.6, 0, z)], .06, 'emas', 'metal', lurus=True)
    sph(.13, (1.0, 0, .9), 'putih')
@s('ui-s3-logic-cd-5', 'malam', -18, 8)
def _():
    SEG = {'a': (0, 1.7, 1), 'g': (0, .9, 1), 'd': (0, .1, 1), 'f': (-.42, 1.3, 0), 'b': (.42, 1.3, 0), 'e': (-.42, .5, 0), 'c': (.42, .5, 0)}
    for x, z, on in ((-.8, 2.2, 'abged'), (.8, 2.2, 'abcdefg'), (-.8, 0, 'fgbc'), (.8, 0, 'abc')):
        box(1.5, .4, 2.1, (x, 0, z), 'gelap', bev=.08)
        for k, (dx, dz, hh) in SEG.items(): box(.62 if hh else .14, .06, .14 if hh else .62, (x+dx, -.22, z+dz+(.05 if hh else -.27)), '#FF4B3E' if k in on else '#3A2224', 'glow' if k in on else 'plastik', .04, e=3)
@s('ui-s3-pierret-semi', 'langit', -28, 14)
def _(): transistor((0, 0, 0), 1.35, 'NPN')
@s('ui-s3-kreyszig-10-prob', 'hutan', -28, 20)
def _(): dadu((-.6, 0, 0), 1.25, 'merah', 18, 0, 5); dadu((.95, .3, 0), 1.05, 'putih', -22, 0, 3); dadu((.1, .2, 1.52), 1.05, 'kuning', 35, 0, 6)
@s('ui-s3-soong-prob', 'salem', -14, 6)
def _():
    box(3.4, .14, 4.4, (0, .22, 0), 'birutua', bev=.05); [[cyl(.05, .26, ((j-i/2)*.44, .15, 4.0-i*.33), 'emas', 'metal', '-y') for j in range(i+1)] for i in range(7)]
    for i in range(7): [sph(.14, ((i-3)*.44, -.02, .16+k*.27), 'oranye', 'kilap') for k in range((1, 2, 4, 5, 4, 2, 1)[i])]; box(.04, .3, 1.5, ((i-3.5)*.44, .05, 0), 'putih', bev=.01)
    box(.04, .3, 1.5, (3.5*.44, .05, 0), 'putih', bev=.01)
@s('ui-s3-walpole-9', 'navy', -22, 12)
def _(): balok3d([.35, .8, 1.7, 2.7, 3.1, 2.7, 1.7, .8, .35], .34, .4, ('tosca', 'tosca', 'kuning', 'oranye', 'merah', 'oranye', 'kuning', 'tosca', 'tosca')); tube([(-1.75+3.5*i/40, -.35, .1+3.1*math.exp(-((i-20)/8.6)**2)) for i in range(41)], .05, 'putih', lurus=True)
@s('ui-s3-eca-3', 'krem', -20, 12)
def _():
    [tube(p, .06, 'tembaga', 'metal', lurus=True) for p in ([(-1.5, 0, 0), (-1.5, 0, 3.4), (1.5, 0, 3.4), (1.5, 0, 0), (-1.5, 0, 0)],)]
    with at(0, 0, 3.1): resistor((0, 0, 0), 1.0)
    cyl(.5, .4, (-1.5, .2, 1.7), 'putih', ax='-y'); txt('~', (-1.5, -.22, 1.7), .7, 'gelap'); [box(.9, .5, .09, (1.5, 0, z), 'biru') for z in (1.5, 1.85)]; [torus(.2, .06, (-.45+i*.22, 0, 0), 'tembaga', 'metal', 'x') for i in range(5)]
@s('ui-s3-foec-5-rl2', 'anggur', -28, 16)
def _(): solenoida((0, 0, 1.9), 1.1, 11, True)
@s('ui-s4-hayt-6', 'malam', -26, 16)
def _():
    cyl(.09, 4.4, (0, 0, 0), 'tembaga', 'metal'); [[torus(r, .035, (0, 0, z), '#4FD6FF' if k % 2 == 0 else '#FFC857', 'glow', e=2) for k, r in enumerate((.6, 1.05, 1.5))] for z in (1.0, 2.2, 3.4)]; panah((0, 0, 3.8), (0, 0, 5.0), .09, 'merah')
@s('ui-s4-hayt-6-sol', 'gading', -20, 10)
def _(): magnet((0, 0, 0), 1.25, 0); [tube([(-1.1, -.1, 3.0+.28*k), (0, -.1, 3.25+.5*k), (1.1, -.1, 3.0+.28*k)], .035, 'gelap') for k in range(3)]
@s('ui-s4-edminister-2', 'teal', -20, 10)
def _():
    P, N = (-.0, 0, 3.3), (0, 0, .9); sph(.5, P, 'merah', 'kilap'); sph(.5, N, 'biru', 'kilap'); txt('+', (0, -.52, 3.3), .7, 'putih'); txt('−', (0, -.52, .9), .7, 'putih')
    for x in (-1.6, -1.0, 1.0, 1.6): tube([(x*.28, 0, 3.05), (x, 0, 2.5), (x, 0, 1.7), (x*.28, 0, 1.15)], .04, 'kuning')
    panah((0, 0, 2.75), (0, 0, 1.5), .045, 'kuning')
@s('ui-s4-emag-eng', 'tembaga2', -22, 6)
def _():
    n = 60; tube([(.0, -.0, .1+4.4*i/n) for i in range(n+1)], .03, 'putih', lurus=True); tube([(1.1*math.sin(4*math.pi*i/n), 0, .1+4.4*i/n) for i in range(n+1)], .07, 'langit', 'kilap', lurus=True); tube([(.0, -1.1*math.sin(4*math.pi*i/n), .1+4.4*i/n) for i in range(n+1)], .07, 'kuning', 'kilap', lurus=True)
    [panah((0, 0, .1+4.4*i/n), (1.1*math.sin(4*math.pi*i/n), 0, .1+4.4*i/n), .025, 'langit') for i in (4, 8, 11, 19, 23, 27, 34, 38, 41, 49, 53, 56)]
@s('ui-s4-boylestad-11', 'hutan', -32, 34)
def _(): pcb(3.2, 3.6, (0, 0, 0), 'birutua', 11, 4); chip((0, .3, .1), 1.2, 1.2, 6, 'OPA', 1); elko((-1.1, 1.2, .1), .8); elko((1.1, 1.2, .1), .8, 'merah'); resistor((-.9, -1.1, .1), .7); [cyl(.16, .5, (.5+i*.45, -1.2, .1), c, 'glow', e=1.5) for i, c in enumerate(('#FF4B3E', '#7CF5B0', '#FFC857'))]
@s('ui-s4-boylestad-11-sol', 'lilac', -20, 10)
def _(): osiloskop((0, 0, 1.3), (lambda x: .5+.4*math.sin(12*x),), .95); transistor((-.8, -.6, 0), .5, 'BJT'); [cyl(.2, .55, (.6, -.7, .3), 'merah', 'glow', e=1.6), tube([(.52, -.7, .3), (.52, -.7, 0)], .03, 'besi', 'metal'), tube([(.68, -.7, .3), (.68, -.7, 0)], .03, 'besi', 'metal')]
@s('ui-s4-dsp-matlab', 'arang', -24, 14)
def _(): laptop((0, 0, 0), lambda w, h: (sumbu(w, h), kurva(lambda x: .5+.3*math.sin(14*x)*math.exp(-2*x)+.08*math.sin(60*x), w, h, c='#FFC857', R=.03)), 1.0); [box(.18, .3, .4+.9*abs(math.sin(i*1.3)), (-1.3+i*.29, -1.7, 0), ('tosca', 'kuning')[i % 2], bev=.03) for i in range(10)]
@s('ui-s4-haykin-signals', 'biru', -22, 10)
def _(): osiloskop((0, 0, 0), (lambda x: .5+.38*math.sin(9*x), lambda x: .5+.3*(1 if math.sin(9*x) > 0 else -1)), 1.15)
@s('ui-s4-haykin-signals-sol', 'pasir', -16, 8)
def _(): 
    box(3.7, .2, .1, (0, 0, 1.7), 'gelap')
    for i in range(11): v = 1.6*math.cos(i*.75)*math.exp(-i*.07); x = -1.65+i*.33; tube([(x, 0, 1.75), (x, 0, 1.75+v)], .04, 'biru', lurus=True); sph(.14, (x, 0, 1.75+v), 'merah', 'kilap')
@s('ui-s5-chapra-matlab', 'laut', -24, 16)
def _(): kalkulator((-.3, .2, 0), 1.35, '3.14159'); [box(.5, .5, .5, (1.3, -1.0+.0*i, .52*i), c, bev=.06) for i, c in enumerate(('kuning', 'merah', 'tosca'))]
@s('ui-s5-nise-6', 'salem', -22, 12)
def _(): box(3.4, 1.2, .3, (0, 0, .45), 'biru', bev=.08); [cyl(.38, .24, (x, y, .38), 'gelap', ax='-y') for x in (-1.1, 1.1) for y in (-.5, .85)]; tube([(0, 0, .75), (.75, 0, 4.0)], .08, 'besi', 'metal', lurus=True); sph(.4, (.78, 0, 4.1), 'merah', 'kilap'); panah((-1.0, -.7, 1.4), (-.0, -.7, 1.4), .06, 'kuning')
@s('ui-s5-nise-6-sol', 'ungu2', -20, 10)
def _(): [blok((x, 0, z), 1.35, .8, t, c) for x, z, t, c in ((-.85, 3.0, 'G(s)', 'biru'), (.9, 3.0, '1/s', 'oranye'), (0, 1.2, 'H(s)', 'tosca'))]; [panahk(p, .045, 'putih') for p in ([(-.15, 0, 3.4), (.2, 0, 3.4)], [(1.0, 0, 3.0), (1.0, 0, 1.6), (.75, 0, 1.6)], [(-.7, 0, 1.6), (-1.0, 0, 1.6), (-1.0, 0, 2.95)])]
@s('ui-s5-ogata-4', 'malam', -18, 6)
def _():
    lathe([(.5, 0), (.62, .6), (.62, 2.6), (.42, 3.5), (0, 4.2)], (0, 0, .9), 'putih', 'kilap'); cyl(.2, .08, (0, -.6, 3.1), 'langit', 'kilap', '-y'); [poly([(.45, .2), (1.15, -.35), (1.15, .3), (.5, 1.1)] if q > 0 else [(-.45, .2), (-1.15, -.35), (-1.15, .3), (-.5, 1.1)], .1, (0, 0, .95), 'merah') for q in (1, -1)]; lathe([(.4, 0), (.3, .35)], (0, 0, .55), 'abutua'); lathe([(0, 0), (.34, .8), (.28, 1.1)], (0, 0, -.45), '#FF9A2E', 'glow', e=4); [sph(.45, (x, y, -.5), 'putih') for x, y in ((-.9, 0), (.9, .1), (-.4, -.5), (.5, -.5))]
@s('ui-s5-haykin-comm-4', 'es', -24, 8)
def _(): parabola((0, 0, 0), 1.35, 'putih', 52, 25)
@s('ui-s5-proakis-comm-2', 'terakota', -22, 6)
def _():
    [tube([(sx*.75, sy*.75, 0), (sx*.08, sy*.08, 4.6)], .06, 'putih', lurus=True) for sx in (-1, 1) for sy in (-1, 1)]; [[tube([(a[0]*k, a[1]*k, z), (b[0]*k, b[1]*k, z)], .035, 'putih', lurus=True) for a, b in (((-1, -1), (1, -1)), ((1, -1), (1, 1)), ((1, 1), (-1, 1)), ((-1, 1), (-1, -1)))] for z, k in ((.9, .62), (1.9, .47), (2.9, .32), (3.8, .19))]; sph(.16, (0, 0, 4.75), 'merah', 'glow', e=5)
    for R in (.6, 1.0, 1.4):
        for q in (0, math.pi): tube([(R*math.cos(q+t), 0, 4.75+R*math.sin(q+t)) for t in [-.6+1.2*i/14 for i in range(15)]], .05, 'kuning', lurus=True)
@s('ui-s5-proakis-dcomm-5', 'mint', -18, 8)
def _(): ponsel((0, 0, 0), 1.6, 'gelap', 10, lambda: [box(.16, .04, .25+.25*i, (-.36+i*.24, 0, .75), 'hijau', 'glow', .03, e=1.2) for i in range(4)]); [tube([(R*math.cos(t), 0, 4.4+R*math.sin(t)) for t in [math.pi*.25+math.pi*.5*i/14 for i in range(15)]], .08, 'biru', lurus=True) for R in (.35, .75, 1.15)]
@s('ui-s5-proakis-comm-2-sol', 'plum', -20, 10)
def _(): torus(1.25, .14, (0, 0, 2.3), 'gelap', 'kilap', 'y', .5); [(cyl(.62, .45, (sx*1.25-.22, 0, 2.0), 'gelap', 'kilap', 'x'), cyl(.66, .22, (sx*1.05-.11, 0, 2.0), 'oranye', 'kilap', 'x')) for sx in (-1, 1)]; [box(.16, .2, .3+1.1*abs(math.sin(i*1.1+.4)), (-1.4+i*.31, 0, 0), ('kuning', 'langit')[i % 2], bev=.04) for i in range(10)]
@s('ui-s5-proakis-dcomm-sol', 'zaitun', -28, 16)
def _(): [[(box(.82, .82, .82, ((i-1)*.9, 0, j*.9), 'birutua' if b == '1' else 'krem', bev=.08), txt(b, ((i-1)*.9, -.43, j*.9+.41), .5, 'kuning' if b == '1' else 'gelap')) for i, b in enumerate(r)] for j, r in enumerate(('101', '010', '110', '011'))]
@s('ui-s5-freeman-tse-4', 'navy', -26, 16)
def _():
    with at(0, 0, 2.6, ry=-20): box(.9, .9, 1.2, (0, 0, -.6), 'emas', 'metal', .06); [(box(1.3, .06, .9, (sx*1.25, 0, -.45), 'birutua', 'kilap', .02), [box(.02, .08, .9, (sx*1.25-.4+i*.27, 0, -.45), 'langit', bev=0) for i in range(4)]) for sx in (-1, 1)]; lathe([(0, 0), (.3, .06), (.55, .24), (.52, .26), (.3, .1), (0, .05)], (0, 0, -.65), 'putih', r=(180, 0, 0), tutup=False)
    bumi((0, .3, -.6), 1.5)
@s('ui-s5-chapman-4', 'gading', -34, 18)
def _():
    spin([(1.2, 0), (1.2, 1.7)], (-.85, 0, 1.4), 'hijau', 'plastik', 30, 330, .2, r=(0, 90, 0)); cyl(.8, 1.7, (-.85, 0, 1.4), 'besi', 'metal', 'x'); [tube([(-.95, .98*math.cos(a), 1.4+.98*math.sin(a)), (.95, .98*math.cos(a), 1.4+.98*math.sin(a))], .08, 'tembaga', 'metal', lurus=True) for a in [2*math.pi*i/16 for i in range(16)]]; cyl(.18, 3.6, (-1.8, 0, 1.4), 'besi', 'metal', 'x'); box(2.0, 1.8, .2, (0, 0, .05), 'abutua')
@s('ui-s6-sullivan-16', 'hutan', -20, 10)
def _(): timbangan((0, .3, 0), 1.15, 6, 'emas', lambda: koin((0, 0, .06), 5, .8), lambda: pabrik((0, 0, .06), .28, 'krem', False, 1)); [koin((x, -1.2, 0), n, .8) for x, n in ((-1.1, 3), (-.2, 5), (.8, 8))]
@s('ui-s6-ljung-mds', 'bata', -24, 14)
def _(): [(cyl(.78, .1, (x, 0, z), 'besi', 'metal'), torus(.74, .05, (x, 0, z+1.6), 'besi', 'metal'), [tube([(x+.74*math.cos(a), .74*math.sin(a), z), (x+.74*math.cos(a), .74*math.sin(a), z+1.6)], .035, 'besi', 'metal', lurus=True) for a in (.8, 2.4, 4.0, 5.5)], cyl(.68, h, (x, 0, z+.1), '#5CC3F2', 'kilap')) for x, z, h in ((-.75, 2.4, 1.0), (.75, .2, .7))]; pipal([(-.0, 0, 2.6), (.75, 0, 2.6), (.75, 0, 1.9)], .1); box(1.3, 1.3, 2.3, (-.75, 0, 0), 'krem', bev=.05); panah((-.75, -.1, 4.9), (-.75, -.1, 4.0), .06, 'kuning')
@s('ui-s6-lalg-3-sol', 'tomat', -26, 14)
def _():
    for c, q in (('kuning', ((0, 0), (1, 0), (2, 0), (1, 1))), ('biru', ((3, 0), (3, 1), (3, 2), (2, 2))), ('hijau', ((0, 1), (0, 2), (1, 2), (1, 3))), ('ungu', ((2, 1),)), ('oranye', ((2, 3), (3, 3)))): [box(.8, .8, .8, ((x-1.5)*.84, 0, z*.84), c, 'kilap', .08) for x, z in q]
@s('ui-s6-lalg-5', 'lilac', -32, 20)
def _():
    P = [(i, j, k) for i in range(3) for j in range(3) for k in range(3)]; q = lambda i, j, k: ((i-1)*1.2, (j-1)*1.2, k*1.2+.3); [sph(.2, q(*p), ('merah', 'putih', 'biru')[sum(p) % 3], 'kilap') for p in P]
    for i, j, k in P: [tube([q(i, j, k), q(*b)], .035, 'gelap', lurus=True) for b in ((i+1, j, k), (i, j+1, k), (i, j, k+1)) if max(b) < 3]
@s('ui-s6-sim-matlab-2', 'lumut', -22, 12)
def _(): layar(3.4, 2.5, (0, .2, .0), lambda w, h: ([box(.7, .05, .42, (x, 0, z), c, bev=.04) for x, z, c in ((-1.1, 1.6, 'biru'), (0, 1.6, 'oranye'), (1.1, 1.6, 'hijau'), (0, .5, 'ungu'))], garis([(-.75, 1.8), (-.35, 1.8)], 'putih', .025), garis([(.35, 1.8), (.75, 1.8)], 'putih', .025), garis([(1.1, 1.55), (1.1, .7), (.35, .7)], 'putih', .025), garis([(-.35, .7), (-1.1, .7), (-1.1, 1.55)], 'putih', .025))); box(2.4, .8, .1, (0, -1.4, 0), 'abutua'); [[box(.16, .14, .05, (-1.0+i*.22, -1.65+j*.2, .1), 'putih', bev=.02) for i in range(10)] for j in range(3)]
@s('ui-s6-sokolowski-mms', 'kuning', -30, 22)
def _(): box(3.8, 3.6, .14, (0, 0, -.14), 'abutua'); [gedung((x, y, 0), .9, .8, n, 1, c, 2, .6, n) for x, y, n, c in ((-1.2, .9, 7, 'birutua'), (0, 1.0, 4, 'terakota'), (1.2, .9, 9, 'tosca'), (-1.2, -.9, 3, 'krem'))]; mobil((.6, -.9, 0), 'merah', .42, 0); pohon((1.5, -1.3, 0), .45); [box(.3, .06, .02, (-1.6+i*.55, -.15, 0), 'putih', bev=0) for i in range(7)]
@s('ui-s6-pohjolainen-mm', 'laut', -20, 14)
def _(): bumi((0, 0, 1.9), 1.6, 20, 20); torus(2.0, .04, (0, 0, 1.9), 'kuning', 'kilap'); torus(2.0, .04, (0, 0, 1.9), 'kuning', 'kilap', 'x'); cyl(.7, .2, (0, 0, -.35), 'coklat'); cyl(.1, .4, (0, 0, -.15), 'emas', 'metal')
@s('ui-s6-tangirala-sysid', 'pink', -24, 14)
def _(): box(2.0, 1.6, 1.8, (0, 0, 1.2), 'hitam', 'kilap', .12); txt('?', (0, -.83, 2.1), 1.3, 'kuning'); tube([(-1.0-.9*(1-i/30.0)-.0, 0, 3.6+.35*math.sin(i*.6)) for i in range(31)], .06, 'biru', lurus=True); panah((-.6, -.1, 3.9), (-.2, -.1, 3.1), .06, 'biru'); panah((.3, -.95, 1.15), (.3, -1.05, .3), .06, 'merah'); tube([(-1.2+2.4*i/40, -1.05, .05+.22*math.sin(i*.5)) for i in range(41)], .06, 'merah', lurus=True)
@s('ui-s7-balanis-3', 'arang', -30, 10)
def _(): cyl(.09, 4.4, (0, .1, 0), 'besi', 'metal'); cyl(.06, 3.4, (-1.7, 0, 3.6), 'putih', ax='x'); [cyl(.05, h, (-1.5+i*.5, 0, 3.6-h/2), 'emas', 'metal') for i, h in enumerate((2.3, 2.0, 1.75, 1.55, 1.4, 1.25, 1.1))]; cyl(.5, .2, (0, .1, 0), 'abutua'); box(.4, .3, .4, (-1.0, 0, 3.4), 'merah')
@s('ui-s7-craig-robotics', 'es', -30, 12)
def _(): lengan((0, .2, 0), 'biru', 1.15, -24, 75, 'las'); M(3.6, 3, 'krem')
@s('ui-s7-hve-2', 'ungu2', -18, 6)
def _():
    [(lathe([(.5, 0), (.35, .3)], (x, 0, 0), 'abutua'), [lathe([(.2, 0), (.42, .06), (.2, .22)], (x, 0, .3+i*.24), 'coklat', 'kilap') for i in range(7)], sph(.6, (x, 0, 2.55), 'emas', 'metal')) for x in (-1.0, 1.0)]
    R = random.Random(3); [tube([(-.45, -.1, 2.6)]+[(-.45+.9*i/6, -.1, 2.6+R.uniform(-.28, .28)) for i in range(1, 6)]+[(.45, -.1, 2.6)], .035, '#BFE3FF', 'glow', lurus=True, e=8) for _ in range(3)]; torus(1.2, .16, (0, .4, 3.9), 'besi', 'metal'); 
@s('ui-s7-weste-vlsi', 'hutan', -34, 32)
def _():
    box(3.4, 3.4, .16, (0, 0, 0), 'hijautua', bev=.04); box(2.5, 2.5, .2, (0, 0, .16), 'gelap', bev=.05); R = random.Random(9)
    for i in range(5):
        for j in range(5): box(.4, .4, .06+.22*R.random(), ((i-2)*.46, (j-2)*.46, .36), R.choice(('emas', 'tembaga', 'biru', 'ungu', 'tosca')), 'metal', .02)
    [[box(.12, .34, .05, (u, y, .16), 'emas', 'metal', .01) for u in [-1.2+.2*i for i in range(13)]] for y in (-1.42, 1.42)]; [[box(.34, .12, .05, (x, u, .16), 'emas', 'metal', .01) for u in [-1.2+.2*i for i in range(13)]] for x in (-1.42, 1.42)]
