"""Sampul modul Teori: pemodelan energi, nuklir, kebijakan energi, studi sistem tenaga."""
from parts2 import *
from adegan import BG, s, A, papan, dinding, F3, sinus, lonceng, BEBAN
def alas(w, d, c='sage', p=(0, 0, 0)): box(w, d, .14, (p[0], p[1], p[2]-.14), c, bev=.05)

# ═══ Energy Modeller ═══
@s('3R.03', 'kuning', -18, 17)
def _():
    V = [.8, 1.0, .95, 1.2, 1.35, 1.3, 1.6]; [box(.5, .6, v, (-3.2+i*.62, 0, 0), 'birutua', 'kilap') for i, v in enumerate(V)]; [box(.5, .6, v, (1.14+i*.62, 0, 0), 'putih') for i, v in enumerate((1.75, 1.95, 2.2, 2.5))]
    tube([(-3.4, -.45, .8), (3.3, -.45, 2.3)], .05, 'merah', 'plastik', lurus=True); tube([(-3.4+i*.34, -.5, .75*1.063**i*1.0) for i in range(21)], .05, 'hijau', 'plastik'); jam((2.2, .3, 3.5), .55, 0, 9) if False else None; torus(.0001, .0001, (0, 0, 0), 'putih') if False else None
@s('3R.04', 'teal', -22, 19)
def _():
    m = [(-2.4, 'biru', .7), (-1.0, 'tosca', 1.1), (.4, 'oranye', 1.7), (1.8, 'merah', 2.5)]
    for x, c, h in m: koin((x, -.6, 0), int(h*7), .85); rumah((x, .9, 0), .28+.13*h, c='krem'); 
    [orang((3.1+(i % 2)*.6, -.6+(i//2)*.7, 0), ('biru', 'oranye', 'tosca', 'merah')[i], .7) for i in range(4)]; tube([(-3.0, -.8, .75), (2.4, -.8, 2.6)], .055, 'kuning', 'glow', lurus=True, e=1.5); alas(8, 3.2, 'hutan2')
@s('3R.07', 'navy', -16, 14)
def _():
    tube([(-3.4, 0, .8), (-2.2, 0, 1.0), (-1.2, 0, 1.15), (-.2, 0, 1.4)], .1, 'putih', 'plastik')
    for z, c, t in ((3.3, 'merah', 'Tinggi'), (2.2, 'kuning', 'Dasar'), (1.25, 'tosca', 'Rendah')): panahk([(-.2, 0, 1.4), (.9, 0, 1.4+(z-1.4)*.35), (2.0, 0, z)], .09, c, 'kilap'); txt(t, (3.05, 0, z), .42, 'putih', ext=.03)
    sph(.2, (-.2, 0, 1.4), 'oranye', 'kilap'); box(.05, .4, 2.6, (-.2, .1, .4), 'abu')
@s('4R.03', 'terakota', -24, 18)
def _(): genset((-1.9, .3, 0), 'kuning', .95); baterai((1.6, .3, 0), .95, 'hijau'); tangki((3.3, .4, 0), .5, 1.4, 'merah', 'BBM', lc='putih'); dial((.2, -1.2, .65), .55, -40, label='g/kWh'); alas(8, 3, 'pasir')
@s('4R.04', 'langit', -20, 18)
def _():
    n = 16; pvv = [max(0, math.sin((i-3)/10*math.pi))*1.9 if 3 <= i <= 13 else 0 for i in range(n)]; bb = [1.1+.5*(i > 11)+.1*math.sin(i) for i in range(n)]
    for i in range(n):
        x = -3.3+i*.44; d = max(.35, bb[i]-pvv[i]); box(.36, .5, d, (x, 0, 0), 'karat', 'kilap'); g = max(0, min(pvv[i], bb[i]-.35)); (box(.36, .5, g, (x, 0, d), 'kuning', 'kilap') if g > .05 else None); w = pvv[i]-g; (box(.36, .5, w, (x, 0, d+g), 'abu', 'kaca') if False else box(.36, .5, w, (x, 0, d+g), 'pink') if w > .05 else None)
    matahari((-.6, .4, 3.1), .38); jam((3.0, .3, 2.7), .55, 0, 2)
@s('5R.01', 'hutan', -18, 19)
def _():
    for i, (y, c, r1, r2) in enumerate(((.95, 'coklat', .42, .18), (0, 'birumuda', .3, .22), (-.95, 'kuning', .24, .2))): lathe([(r1, 0), (r1, 1.2), (r2, 2.6), (r2, 4.4)], (-2.4, y, .8), c, 'kilap', r=(0, 90, 0)); 
    box(.9, 3.2, 1.6, (.0, 0, 0), 'abutua', bev=.08); petir((0, -1.68, .85), .9, 'kuning'); box(.8, .8, .8, (-3.0, .95, .3), 'gelap'); sph(.42, (-3.0, 0, .85), 'biru', 'kilap'); matahari((-3.0, -1.1, .8), .32); rumah((2.9, .95, 0), .5); pabrik((3.0, -.1, 0), .38, 'krem', False); mobil((2.9, -1.2, 0), 'tosca', .42)
@s('5R.02', 'sage', -20, 16)
def _():
    for i, (t, c, x, z) in enumerate((('Permintaan', 'biru', 0, 2.7), ('Transformasi', 'oranye', 0, 1.6), ('Sumber daya', 'hijau', 0, .5))): blok((x, 0, z), 2.9, .8, t, c, .8, .34)
    [panah((-.9, -.1, z), (-.9, -.1, z-.32), .07, 'gelap') for z in (2.7, 1.6)]; awan((2.7, 0, 2.5), .8, 'abutua'); txt('CO₂', (2.7, -.5, 2.55), .4, 'putih'); panahk([(1.5, 0, 1.9), (2.2, -.1, 1.8), (2.6, -.1, 2.1)], .05, 'gelap'); pohon((2.7, 0, 0), .9); rumah((-2.7, 0, 2.3) if False else (-2.8, 0, 0), .62); buku((-2.8, 0, 1.95) if False else (-2.8, 0, 1.75), .001) if False else None
@s('5R.03', 'plum', -20, 17)
def _():
    W = ('coklat', 'abu', 'biru', 'kuning', 'tosca'); D = ((1.0, .5, .3, .1, .05), (.9, .6, .4, .4, .2), (.6, .6, .5, .9, .4), (.3, .5, .6, 1.4, .8))
    for i, r in enumerate(D):
        z = 0
        for v, c in zip(r, W): box(.85, .8, v-.02, (-2.6+i*1.25, 0, z), c, 'kilap'); z += v
    koin((2.9, -.1, 0), 5, 1.1); panah((2.9, -.1, 2.4), (2.9, -.1, .85), .1, 'hijau'); txt('min Rp', (2.9, -.1, 2.75), .42, 'putih', ext=.03)
@s('5R.04', 'arang', -26, 26)
def _():
    box(6.4, 3.4, .16, (0, 0, -.16), 'hutan2'); P = [(-2.5, .9), (-.7, 1.2), (1.4, .9), (2.5, -.7), (.3, -1.0), (-1.9, -.9)]
    for a, b, c in ((0, 1, 'tosca'), (1, 2, 'kuning'), (2, 3, 'merah'), (3, 4, 'tosca'), (4, 5, 'tosca'), (5, 0, 'kuning'), (1, 4, 'tosca')): tube([(*P[a], .12), (*P[b], .12)], .05, c, 'glow', lurus=True, e=1.5)
    for i, (x, y) in enumerate(P):
        cyl(.26, .2, (x, y, 0), 'putih')
        with at(x, y, .2, s=.42):
            (menara_dingin((0, 0, 0), .7) if i == 0 else kincir((0, 0, 0), 3.0) if i == 1 else pv((0, 0, 0), 4, 3, .42, 32) if i == 2 else gedung((0, 0, 0), 1.6, 1.2, 4) if i == 3 else baterai((0, 0, 0), 1.0) if i == 4 else pabrik((0, 0, 0), .8, 'krem', False))
# ═══ Nuklir ═══
@s('3S.02', 'navy', -10, 12)
def _(): atom((-1.0, 0, 1.7), 1.45, 16, ('merah', 'biru'), 3); [garis([(1.6, .4), (1.6, 2.9)], 'putih', .02), garis([(1.6, .4), (3.7, .4)], 'putih', .02)]; tube([(1.6+i*.1, 0, .45+2.3*.5**(i*.1/.5)) for i in range(21)], .05, 'kuning', 'glow', e=1.6); [tube([(1.6+k*.5, 0, .4), (1.6+k*.5, 0, .45+2.3*.5**k)], .015, 'putih') for k in (1, 2, 3)]; txt('t½', (2.1, 0, .12), .3, 'putih')
@s('3S.03', 'bata', -8, 14)
def _():
    def inti(p, s_, n=12, b=1): atom(p, s_, n, ('merah', 'biru'), 0)
    inti((-2.6, 0, 1.7), 1.5, 16); [inti((x, 0, z), 1.05, 12) for x, z in ((.0, 2.7), (.0, .7))]; [inti((2.4, 0, z), .75, 10) for z in (3.2, 2.2, 1.2, .2)]
    sph(.14, (-4.0, 0, 1.7), 'kuning', 'glow', e=2); panah((-3.8, 0, 1.7), (-3.25, 0, 1.7), .035, 'kuning'); [panah((-1.9, 0, 1.7+.15*sg), (-.55, 0, 1.7+sg*.85), .035, 'kuning') for sg in (1, -1)]; [panah((.5, 0, z), (1.85, 0, z2), .03, 'kuning') for z, z2 in ((2.75, 3.15), (2.65, 2.25), (.75, 1.15), (.65, .25))]; [sph(.1, (3.3, 0, z), 'kuning', 'glow', e=2) for z in (3.4, 3.0, 2.4, 2.0, 1.4, 1.0, .4, .0)]
@s('3S.12', 'kuning', -20, 15)
def _():
    trefoil((-2.3, 0, 1.6), 1.05, 'gelap', 'oranye', 'bulat'); orang((2.6, .1, 0), 'biru', 1.45, 'putih'); [box(.16, 1.4, 2.4, (.1+i*.34, .1, 0), c, bev=.03) for i, c in enumerate(('abu', 'beton', 'gelap'))]; [tube([(-1.0+j*.05, -.3, 1.0+k*.6+.09*math.sin(j*1.1)) for j in range(21-k*3)], .03, 'merah', 'glow', e=1.6) for k in range(3)]; txt('mSv', (2.6, -.75, .55), .3, 'putih')
@s('3S.13', 'teal', -22, 16)
def _():
    with at(-1.2, 0, 0): box(2.4, 1.1, 1.3, (0, 0, 0), 'kuning', bev=.12); tube([(-.8, 0, 1.3), (-.7, 0, 1.75), (.7, 0, 1.75), (.8, 0, 1.3)], .09, 'gelap'); dial((-.45, -.55, .68), .45, 30, label='µSv/h'); cyl(.16, .12, (.65, -.55, .8), 'gelap', ax='-y'); lampu_tanda((.65, -.55, .35), 'merah', R=.07)
    tube([(.0, -.3, .5), (.7, -1.0, .1), (1.3, -.8, .2), (1.6, -.5, .7)], .05, 'gelap'); lathe([(.1, 0), (.12, .8), (.5, 1.0), (.5, 1.25), (0, 1.25)], (1.6, -.5, .7), 'besi', 'metal'); box(.55, .16, 1.3, (3.0, -.3, .4), 'biru', bev=.08); box(.38, .03, .3, (3.0, -.39, 1.2), 'layar', 'layar'); txt('0.12', (3.0, -.42, 1.35), .15, '#7CF5B0', k='glow'); box(.2, .2, .1, (3.0, -.3, 1.7), 'besi', 'metal'); trefoil((3.0, -.4, .75), .18, 'gelap', 'kuning', 'bulat')
@s('3S.14', 'plum', -26, 20)
def _():
    box(.6, 2.6, 2.6, (-.9, 0, 0), 'beton', bev=.04); sph(.55, (-2.9, 0, .9), 'kuning', 'glow', e=2.2); cyl(.6, .3, (-2.9, 0, 0), 'gelap'); [panah((-2.2, y, .9), (-1.35, y, .9), .06, 'kuning') for y in (-.6, 0, .6)]; box(1.6, 2.6, .05, (.4, 0, 0), 'merah'); box(1.6, 2.6, .05, (2.0, 0, 0), 'kuning'); box(1.6, 2.6, .05, (3.6, 0, 0), 'hijau'); trefoil((.35, .9, 1.5), .5, 'gelap', 'kuning', 'segitiga'); cyl(.05, 1.0, (.35, 1.0, 0), 'besi', 'metal'); orang((3.6, -.1, .05), 'biru', .95, 'putih'); [cyl(.05, 1.0, (1.2, y, 0), 'besi', 'metal') for y in (-1.1, 1.1)]; tube([(1.2, -1.1, .9), (1.2, 0, .7), (1.2, 1.1, .9)], .045, 'merah')
@s('3S.10', 'abu', -24, 18)
def _():
    alas(7.8, 3, 'biru'); kubah((-2.6, .3, 0), .95, 'putih'); genset((.6, .3, 0), 'merah', .75); baterai((3.0, .3, 0), .8, 'hijau'); [box(5.6, .1, .12, (.6, -1.0, .35+i*.2), 'tembaga', 'metal') for i in range(2)]; [tube([(x, -.4, .5), (x, -.9, .5)], .05, 'kuning') for x in (-2.0, .6, 2.8)]; blok((.6, -1.15, .75), .9, .42, '1E', 'merah', .12, .34)
@s('4S.14', 'mint', -22, 17)
def _():
    pipal([(-3.4, 0, 1.0), (-1.4, 0, 1.0)], .5, 'besi', 'metal'); pipal([(.2, 0, 1.0), (.8, 0, 1.0)], .5, 'karat', 'plastik'); box(.9, 1.3, 1.3, (-.6, 0, .35), 'besi', 'metal') if False else katup((-.6, 0, .75), 1.7, 'biru'); klip((2.6, .1, 0), .85, 5, judul='AGING'); jam((-2.4, .5, 2.6), .7, 10, 2); [box(.25, 1.0, .5, (x, 0, 0), 'abutua') for x in (-2.8, .5)]
    with at(-1.7, -1.0, .1, rz=20): box(1.5, .2, .12, (0, 0, 0), 'besi', 'metal'); torus(.22, .08, (.85, 0, .06), 'besi', 'metal', bag=.8, mulai=.6)
@s('3S.15', 'hutan', -22, 26)
def _():
    for i, (r, h, c) in enumerate(((2.6, .6, 'biru'), (2.05, .95, 'tosca'), (1.5, 1.35, 'hijau'), (.98, 1.8, 'kuning'))): spin([(r, 0), (r, h)], (0, 0, 0), c, 'kilap', -55, 235, .16)
    cyl(2.8, .12, (0, 0, -.12), 'putih'); cyl(.42, 1.1, (0, 0, 0), 'abutua'); sph(.42, (0, 0, 1.35), '#FF8F2B', 'glow', e=2)
@s('4S.12', 'krem', -14, 13)
def _():
    dial((-1.9, 0, 1.75), 1.4, 28, label='°C', zona=('hijau', .5, .32)); layar(3.0, 2.0, (1.9, .2, 0), lambda w, h: (sumbu(w, h), garis([(-1.3, 1.65), (1.3, 1.65)], '#FF6B6B', .03), garis([(-1.3, .45), (1.3, .45)], '#FF6B6B', .03), kurva(lambda x: .5+.16*math.sin(12*x)*math.cos(3*x), w, h, c='#7CF5B0', R=.035)))
@s('3S.06', 'biru', -18, 17)
def _():
    for i, (t, c) in enumerate((('PWR', 'besi'), ('BWR', 'tosca'), ('PHWR', 'oranye'))):
        x = -2.7+i*2.7
        if i < 2: bejana((x, .2, .75), .82, 'besi' if i == 0 else 'tembaga', True, True)
        else: spin([(1.0, 0), (1.0, 1.8)], (x-.9, .2, 1.7), 'besi', 'metal', 0, 360, .1, r=(0, 90, 0)); [cyl(.11, 2.2, (x-1.1, -.55+.0*j, 1.2+j*.27) if False else (x-1.1, -.95+(k % 2)*.0, 1.2+k*.26), '#37A9F0' if k % 2 else '#7FD8FF', 'glow', 'x', e=1.6) for k in range(5)]
        if i == 0: cyl(.28, 1.6, (x+1.05, .3, .9), 'abu', 'metal')
        blok((x, -.9, 0), 1.5, .5, t, ('birutua', 'merah', 'ungu')[i], .3, .32)
@s('3S.07', 'lilac', -22, 18)
def _():
    alas(7.6, 2.4, 'abu'); [sph(.17, (-2.7+.36*((i*7) % 5-2)+.05*(i % 3), -.2+.3*((i*3) % 3-1), .2+.3*(i//5)), 'gelap', 'kilap') for i in range(30)]; spin([(1.05, 0), (1.05, 2.4), (.5, 2.9)], (-2.7, .1, 0), 'besi', 'metal', 0, 180, .1); [api((-2.7, -.0, 2.4), .001)] if False else None
    for i in range(3): x = .1+i*1.45; lathe([(.05, 0), (.42, .15), (.5, .5), (.5, 2.3), (.42, 2.65), (.05, 2.8)], (x, 0, .1), ('tosca', 'hijau', 'oranye')[i], 'kilap'); torus(.52, .05, (x, 0, 1.6), 'putih'); atom((x, -.6, 1.0), .3, 8, ('kuning', 'putih'), 2)
@s('5S.05', 'langit', -24, 18)
def _():
    alas(8, 2.8, 'sage'); truk((-1.6, .1, 0), 1.05, 'biru', None); lathe([(0, 0), (.6, .1), (.72, .4), (.72, 2.6), (.6, 2.95), (0, 3.05)], (-3.9, .1, 1.45), 'besi', 'metal', r=(0, 90, 0)); [torus(.75, .05, (-3.2+i*.8, .1, 1.45), 'kuning', ax='x') for i in range(3)]; box(2.2, 1.5, 1.5, (2.7, .4, 0), 'krem'); [box(.45, .05, .7, (2.0+i*.65, -.37, .3), 'biru') for i in range(3)]; poly([(-1.2, 0), (-1.2, .5), (0, .2), (0, .5), (1.2, .2), (1.2, 0)], 1.5, (2.7, .4, 1.5), 'karat')
@s('4S.07', 'teal', -20, 17)
def _():
    bejana((0, .2, .5), 1.0); [tangki((x, .4, 1.4), .5, 1.2, 'biru', None) for x in (-2.7, 2.7)]; [box(.9, .9, 1.4, (x, .4, 0), 'abutua') for x in (-2.7, 2.7)]; [pipal([(sx*2.7, -.2, 1.6), (sx*1.7, -.2, 1.6), (sx*1.7, -.1, 2.25), (sx*1.1, .1, 2.25)], .1, 'biru', 'kilap') for sx in (-1, 1)]; [sph(.09, (x, -.7, z), '#7FD8FF', 'glow', (1, 1, 1.4), e=1.6) for x, z in ((-.5, 2.55), (-.2, 2.3), (.15, 2.6), (.45, 2.35), (0, 2.85))]
@s('4S.08', 'arang', -18, 16)
def _():
    for i, c in enumerate(('merah', 'kuning', 'biru', 'hijau')): z = .2+i*.72; box(.95, .7, .55, (-3.0, 0, z), c, 'kilap'); txt('ABCD'[i], (-3.0, -.37, z+.28), .3, 'putih' if c != 'kuning' else 'gelap'); tube([(-2.5, 0, z+.28), (-1.6, 0, z+.28), (-.9, 0, 1.6+(i-1.5)*.22)], .055, c)
    [box(1.2, .9, .06, (-3.0+.3, 0, .84+i*.72-.05), 'beton') for i in range(3)]; blok((-.1, 0, 1.0), 1.5, 1.2, '2/4', 'oranye', .7, .62); panah((.7, 0, 1.6), (1.55, 0, 1.6), .08, 'merah'); [cyl(.09, 1.7, (2.0+i*.4, 0, 1.4), 'besi', 'metal') for i in range(4)]; box(1.6, .7, 1.0, (2.6, 0, 0), 'abutua'); [box(.16, .16, .8, (2.0+i*.4, -.4, .1), '#37A9F0', 'glow', e=1.6) for i in range(4)]
@s('4S.09', 'pasir', -22, 15)
def _():
    kubah((0, .3, 0), 1.5, 'beton', 1.35, 1.5, True); bejana((0, .1, .1), .62); [cyl(.2, 1.4, (x, .45, .2), 'abu', 'metal') for x in (-1.1, 1.1)]; [pipal([(sx*1.9, 0, .7), (sx*3.4, 0, .7)], .13) for sx in (-1, 1)]; [katup((sx*2.7, 0, .7), .9, 'merah') for sx in (-1, 1)]; cyl(2.3, .12, (0, .3, -.12), 'abutua'); dial((3.0, .6, 2.4), .5, -30, label='bar') if False else None
@s('3S.18', 'bata', -18, 17)
def _():
    laut(2.4, 1.6, (2.7, -.3, .14)); [menara_dingin((-3.0, .2, 0), .72)]; 
    with at(-.2, 0, 0): box(2.0, 1.4, 1.4, (0, .1, 0), 'abu'); poly([(-1.0, 0), (-1.0, .7), (-.5, .4), (-.2, .8), (.2, .3), (.5, .6), (1.0, 0)], 1.3, (0, .1, 1.4), 'abutua', bev=.02); cyl(.17, 1.5, (.6, .3, 1.4), 'merah')
    box(1.2, 1.0, 1.3, (2.7, .7, .1), 'birumuda'); tube([(1.6, -.3, .35), (2.1, -.5, 1.15), (2.6, -.6, 1.35), (2.85, -.65, 1.05), (2.65, -.7, .85)], .17, 'biru', 'kilap'); [txt(t, (x, -1.15, .2), .42, 'putih', ext=.03) for x, t in ((-3.0, '1979'), (-.2, '1986'), (2.7, '2011'))]
@s('5S.01', 'zaitun', -18, 17)
def _():
    P = [(-3.0, 1.7, 'S', 'biru'), (-1.0, 2.7, '✓', 'hijau'), (-1.0, .8, '×', 'merah'), (1.2, 3.2, '', 'hijau'), (1.2, 2.2, '', 'kuning'), (1.2, 1.3, '', 'oranye'), (1.2, .3, '', 'merah')]
    for a, b in ((0, 1), (0, 2), (1, 3), (1, 4), (2, 5), (2, 6)): tube([(P[a][0], 0, P[a][1]), ((P[a][0]+P[b][0])/2, 0, P[b][1]), (P[b][0], 0, P[b][1])], .06, 'putih', 'plastik', lurus=True)
    [sph(.36 if i < 3 else .28, (x, 0, z), c, 'kilap') for i, (x, z, t, c) in enumerate(P)]; petir((-3.0, -.4, 1.7), .5, 'kuning', .06); kubah((3.2, .1, .3), .9, 'putih'); box(2.4, 1.8, .3, (3.2, .1, 0), 'abutua')
@s('4S.10', 'terakota', -22, 17)
def _():
    alas(7.6, 2.8, 'krem'); [(box(1.5, 1.4, h, (x, 0, 0), c, 'kilap'), txt(t, (x, -.72, h/2), .5, 'putih')) for x, h, c, t in ((-2.2, 1.0, 'biru', '2'), (0, 1.6, 'merah', '1'), (2.2, .6, 'abutua', '3'))]; pompa((0, 0, 1.6), .62, 'tosca'); katup((-2.2, 0, 1.2), .95); kipas((2.2, .1, 1.25), .5); gelombang((-3.4, -.4, 2.2), .8, 3, 'putih') if False else None; medali((0, -.95, .5) if False else (3.3, -.9, .75), .5)
@s('3S.16', 'hutan', -20, 17)
def _(): trefoil((-2.3, .1, 1.5), 1.25, 'gelap', 'kuning', 'bulat'); buku((.6, .2, 0), 1.0, ('merah', 'biru'), ('UU 10/1997', 'BAPETEN'), -6); palu((1.4, -.0, .95), .62); perisai((3.2, .1, 1.3), .95, 'merah'); alas(8, 2.6, 'sage')
@s('6S.09', 'lilac', -18, 18)
def _():
    for i, (t, c) in enumerate((('TAPAK', 'daun'), ('KONSTRUKSI', 'oranye'), ('OPERASI', 'biru'))):
        x = -2.6+i*2.6; h = .5+.5*i; box(2.3, 1.8, h, (x, 0, 0), c, 'kilap', .06); txt(t, (x, -.93, h/2), .26, 'putih')
        with at(x, .1, h): ([box(1.2, .9, .1, (0, 0, 0), 'tanah2'), cyl(.03, .9, (0, 0, 0), 'putih'), box(.5, .03, .3, (.27, 0, .6), 'merah')] if i == 0 else [rig((0, 0, 0), .001)] and [box(1.1, .9, .7, (0, 0, 0), 'beton'), tube([(.6, .2, 0), (.6, .2, 2.0), (-.7, .2, 2.0)], .05, 'kuning', lurus=True), tube([(-.4, .2, 2.0), (-.4, .2, 1.1)], .015, 'gelap')] if i == 1 else kubah((0, 0, 0), .7, 'putih'))
@s('3S.09', 'navy', -24, 17)
def _(): alas(8.6, 2.8, 'hutan2'); kubah((-3.4, .3, 0), .75, 'beton'); turbin((-1.0, .1, 0), .52, 'merah'); trafo((1.4, .1, 0), 'abu', .8, besar=True); q = menara((3.2, .3, 0), 4, s=.85); tube([(.2, -.2, .9), (.6, -.4, .5), (.8, 0, .8)], .06, 'kuning'); [rentang((.9+i*.52, .3, 2.45), q[i*2], .1) for i in range(3)]
@s('5S.06', 'mint', -20, 17)
def _():
    kubah((-2.6, .3, 0), .8, 'putih'); kincir((-1.0, .8, 0), 3.0, .9); layar(3.2, 2.0, (1.6, .2, 0), lambda w, h: (sumbu(w, h), kurva(lambda x: .55+.25*math.sin(7*x), w, h, c='#FFC857', R=.03), kurva(lambda x: .42+.25*math.sin(7*x-.25), w, h, c='#4FD6FF', R=.04))); alas(7.6, 2.6, 'sage'); dial((-.7, -.9, .55), .5, 8, label='Hz')
@s('5S.04', 'biru', -24, 17)
def _():
    alas(4.0, 2.6, 'pasir', (1.6, 0, .4)); box(4.0, 2.6, .5, (1.6, 0, -.2), 'tanah2', 'tanah'); kubah((2.0, .3, .4), .85, 'putih'); box(.3, 2.6, 1.1, (-.3, 0, .0), 'beton'); laut(3.4, 2.6, (-2.2, 0, .3)); tube([(-1.4, -.2, .3), (-1.35, -.2, 1.2), (-.95, -.2, 1.7), (-.55, -.2, 1.55), (-.6, -.2, 1.3)], .28, '#2E7FB3', 'kilap'); tube([(-1.5, .6, .3), (-1.45, .6, 1.1), (-1.05, .6, 1.6), (-.65, .6, 1.45)], .28, '#2E7FB3', 'kilap')
    tube([(.2+i*.12, -1.35, .05+[0, .05, -.05, .16, -.2, .25, -.22, .15, -.1, .05, 0][i % 11]) for i in range(24)], .03, 'kuning', 'glow', e=1.8)
@s('5S.13', 'sage', -14, 40)
def _():
    box(6.2, 3.8, .16, (0, 0, -.16), 'krem', bev=.05); poly([(-3.0, -1.8), (-1.2, -1.8), (-.9, -.9), (-1.5, 0), (-1.0, .9), (-1.4, 1.8), (-3.0, 1.8)], .06, (0, 0, .03), 'biru', 'kilap', 'z'); tube([(-1.3, .5, .08), (0, .7, .08), (1.2, .2, .08), (3.0, .6, .08)], .06, 'birumuda', 'kilap')
    for x, y, c in ((-.4, -.6, 'hijau'), (1.5, 1.2, 'kuning'), (2.0, -.9, 'merah')): lathe([(0, 0), (.38, .85), (.42, 1.1), (.3, 1.4), (0, 1.52)], (x, y, 0), c, 'kilap'); cyl(.17, .05, (x, y-.4, 1.08), 'putih', ax='-y')
    [pohon((x, y, 0), .45) for x, y in ((.5, 1.4), (2.6, 1.4), (.8, -1.4))]; torus(.75, .04, (-.4, -.6, .04), 'hijau')
@s('6S.10', 'pink', -18, 16)
def _():
    orang((-2.2, 0, 0), 'biru', 1.3); [orang((1.0+i*.85, .3*(i % 2), 0), c, 1.05) for i, c in enumerate(('oranye', 'tosca', 'ungu', 'merah'))]
    with at(-.8, -.1, 2.7): box(1.7, .3, 1.0, (0, 0, -.5), 'putih', bev=.16); poly([(-.6, 0), (-.15, 0), (-.65, -.4)], .28, (0, 0, -.45), 'putih'); atom((0, -.25, 0), .33, 8, ('merah', 'biru'), 3)
    with at(2.3, 0, 2.7): box(1.5, .3, .9, (0, 0, -.45), 'hijau', bev=.16); poly([(.1, 0), (.55, 0), (.55, -.4)], .28, (0, 0, -.4), 'hijau'); centang((0, -.2, 0), .55)
@s('6S.04', 'plum', -20, 17)
def _():
    for i, (h, c) in enumerate(((2.3, 'kuning'), (1.7, 'biru'), (1.5, 'abu'), (1.2, 'tosca'))):
        x = -2.7+i*1.75; box(1.15, 1.0, h, (x, 0, 0), c, 'kilap')
        with at(x, 0, h, s=.4): (kubah((0, 0, 0), .95, 'putih') if i == 0 else pabrik((0, 0, 0), .85, 'krem', False) if i == 1 else menara_dingin((0, 0, 0), .8) if i == 2 else kincir((0, 0, 0), 2.6))
    txt('LCOE', (3.9, -.3, 1.6), .5, 'emas', ext=.04); koin((3.9, -.3, 0), 8, .9)
@s('6S.05', 'pasir', -18, 16)
def _(): kubah((0, .4, 1.25), .85, 'putih'); box(3.4, 1.8, .22, (0, .3, 1.0), 'abutua'); [(koin_tegak((x, .3, .5), .001) if False else cyl(.42, 1.0, (x, .3, 0), c, 'kilap'), txt(t, (x, -.14, .5), .22, 'putih')) for x, c, t in ((-1.2, 'biru', 'EKUITAS'), (0, 'merah', 'JAMINAN'), (1.2, 'hijau', 'UTANG'))]; gedung_negara((-3.5, .3, 0), .5); koin((3.0, .0, 0), 12, 1.0); koin((3.7, -.4, 0), 7, 1.0)
@s('6S.06', 'arang', -18, 15)
def _():
    n = 6; W = ('tanah', 'kuning', 'tosca', '#37A9F0', 'abu', 'hijau')
    for i in range(n): a = math.pi/2-2*math.pi*i/n; x, z = 1.9*math.cos(a), 2.0+1.6*math.sin(a); cyl(.48, .3, (x, .1, z), W[i], 'kilap', '-y', bev=.06)
    for i in range(n): a = math.pi/2-2*math.pi*(i+.32)/n; panahk([(1.9*math.cos(a-j*.09), -.05, 2.0+1.6*math.sin(a-j*.09)) for j in range(4)], .045, 'putih')
    [cyl(.09, 1.3, (-.36+i*.18, 0, 1.35), '#7FD8FF' if i % 2 else '#37A9F0', 'glow', e=1.4) for i in range(5)]; box(1.0, .4, .12, (0, 0, 1.25), 'besi', 'metal'); box(1.0, .4, .12, (0, 0, 2.62), 'besi', 'metal')
    with at(3.4, 0, .3): lathe([(.75, 0), (.85, .3), (.8, 1.0), (.55, 1.35), (.4, 1.45)], (0, 0, 0), 'pink', 'kilap'); box(.5, .14, .06, (0, 0, 1.45), 'gelap'); koin_tegak((0, 0, 2.0), .38)
@s('6S.01', 'biru', -20, 22)
def _():
    for i in range(19): x = -3.2+(i % 10)*.71 if i < 10 else -2.85+(i-10)*.71; y = 0 if i < 10 else -.9; box(.55, .55, .35+.1*(i % 10), (x, y, 0), ('tosca', 'hijau', 'kuning')[0 if i < 7 else 1 if i < 14 else 2], 'kilap', .06)
    bumi((-1.6, 1.4, 2.0), 1.05, 112, 4, langkah=4.2); [(cyl(.05, 1.6, (x, .9, .9+.1*k), 'putih'), box(.8, .03, .5, (x+.42, .9, 1.95+.1*k), c)) for k, (x, c) in enumerate(((.6, 'tosca'), (1.8, 'hijau'), (3.0, 'kuning')))]; [txt(str(k+1), (x+.42, .87, 2.2+.1*k), .34, 'gelap') for k, x in enumerate((.6, 1.8, 3.0))]
@s('6S.03', 'krem', -18, 16)
def _():
    P = ((0, 2.7, 'merah', 'Regulator'), (-2.6, .5, 'biru', 'Pemilik'), (0, .5, 'oranye', 'Operator'), (2.6, .5, 'hijau', 'TSO'))
    [blok((x, 0, z), 2.0, .75, t, c, .6, .33) for x, z, c, t in P]; tube([(0, .1, 2.7), (0, .1, 1.9)], .06, 'gelap', lurus=True); tube([(-2.6, .1, 1.25), (-2.6, .1, 1.9), (2.6, .1, 1.9), (2.6, .1, 1.25)], .06, 'gelap', lurus=True); tube([(0, .1, 1.9), (0, .1, 1.25)], .06, 'gelap', lurus=True); perisai((2.4, 0, 3.0), .6, 'merah') ; atom((-2.4, 0, 3.0), .5, 10, ('merah', 'biru'), 3)
# ═══ Kebijakan energi ═══
@s('3T.08', 'navy', -20, 18)
def _():
    alas(8, 3.4, 'hutan2'); gedung_negara((0, 1.0, 0), .8, 'putih', 'emas', kub=True, bendera=False); [gedung((x, -.4, 0), 1.1, .9, l, .85, c) for x, l, c in ((-3.2, 5, 'tosca'), (-1.9, 3, 'oranye'), (1.9, 4, 'biru'), (3.2, 3, 'hijau'))]; menara((-2.55, -1.3, 0), 2.6, 'besi', .5); [tube([(x, -.95, .06), (0, -.3, .06)], .05, 'kuning', 'glow', e=1.2) for x in (-3.2, -1.9, 1.9, 3.2)]
@s('3T.17', 'terakota', -16, 15)
def _():
    P = (('?', 'merah'), ('A·B·C', 'kuning'), ('≥', 'biru'), ('✓', 'hijau'))
    for i, (t, c) in enumerate(P):
        x = -2.9+i*1.93; box(1.35, .5, 1.35, (x, 0, .4+.0*i), c, 'kilap', .16)
        if i == 0: txt('?', (x, -.27, 1.1), .9, 'putih')
        elif i == 1: [cyl(.13, .05, (x-.32+j*.32, -.25, 1.1), 'gelap', ax='-y') for j in range(3)]
        elif i == 2: [box(.7-.0*j, .04, .1, (x+.12, -.26, .75+j*.28), 'putih') for j in range(3)]; [cyl(.07, .04, (x-.4, -.25, .8+j*.28), 'kuning', ax='-y') for j in range(3)]
        else: centang((x, -.3, 1.1), .75)
        if i < 3: panah((x+.72, -.05, 1.08), (x+1.2, -.05, 1.08), .07, 'putih')
@s('5T.02', 'lilac', -18, 16)
def _(): timbangan((0, 0, 0), 1.2, -6, 'emas', lambda: koin((0, 0, .02), 6, .7), lambda: (rumah((0, 0, .02), .24), pohon((.35, -.1, .02), .4))); palu((-3.0, -.2, 0), .8); klip((3.2, .1, 0), .75, 5, judul='RIA')
@s('3T.13', 'langit', -20, 16)
def _():
    bumi((-1.9, 0, 1.75), 1.55, 118, 2); termometer((.4, 0, .3), .75, .95); 
    for i, h in enumerate((2.3, 1.8, 1.2, .6, .1)): box(.5, .5, h, (1.5+i*.6, 0, 0), ('abutua', 'karat', 'oranye', 'kuning', 'hijau')[i], 'kilap')
    txt('2060', (3.75, -.1, .65), .42, 'hijautua', ext=.03)
@s('4T.12', 'hutan', -18, 17)
def _():
    pabrik((-2.7, .3, 0), .85, 'abutua', True, 2); poly([(-1.7, 0), (-1.5, .55), (-.8, .95), (0, 1.1), (.8, .95), (1.5, .55), (1.7, 0), (1.35, 0), (1.15, .3), (.6, .6), (0, .7), (-.6, .6), (-1.15, .3), (-1.35, 0)], 1.0, (0, .2, 0), 'krem', bev=.03); [koin_tegak((x, -.1, z), .3) for x, z in ((-.9, 1.25), (0, 1.55), (.9, 1.25))]; kincir((2.4, .6, 0), 3.0, .9); pv((3.0, -.5, 0), 4, 2, .4, 30); alas(8.6, 2.8, 'sage')
@s('5T.01', 'arang', -14, 15)
def _():
    P = (('coklat', 'Regulasi'), ('kuning', 'Insentif'), ('biru', 'Standar'), ('tosca', 'Informasi'))
    for i, (c, t) in enumerate(P):
        x = -2.9+i*1.93; box(1.7, 1.2, .55, (x, 0, 0), c, 'kilap'); txt(t, (x, -.63, .28), .27, 'putih' if i != 1 else 'gelap')
    palu((-2.95, .1, .55), .55, 'karat'); koin((-.97, 0, .55), 8, 1.0); 
    with at(.96, 0, .55): box(.3, .9, .2, (0, 0, 0), 'besi', 'metal') if False else None; box(.42, .3, 1.5, (-.35, 0, 0), 'oranye'); box(.42, .3, .42, (.05, 0, 0), 'oranye'); [box(.16, .02, .03, (-.46, -.16, .2+j*.2), 'gelap', bev=0) for j in range(6)]
    with at(2.89, 0, .55): lathe([(.1, 0), (.16, .5), (.55, 1.0), (.6, 1.05)], (-.4, 0, .75), 'merah', r=(0, 90, 0)); box(.12, .12, .7, (-.3, 0, 0), 'gelap'); gelombang((.55, 0, .75), .6, 3)
@s('3T.18', 'mint', -22, 17)
def _():
    kertas((-1.0, 0, 0), 1.15, 'POLICY BRIEF', 0, warna='tosca', rz=6); balok3d([.4, .7, 1.1], .28, .4, ('biru', 'oranye', 'merah'), (-1.45, -.12, .35), .08); [box(.95, .03, .08, (-.45, -.1, .55+i*.25), 'abu') for i in range(4)]
    with at(1.6, -.4, .1, ry=28): cyl(.17, 2.4, (0, 0, .5), 'kuning'); lathe([(0, 0), (.17, .5)], (0, 0, 0), 'pasir'); lathe([(0, 0), (.06, .17)], (0, -.0, -.02), 'gelap'); cyl(.175, .22, (0, 0, 2.9), 'pink')
    laptop((3.0, .8, 0), g_batang([.4, .6, .9]), .7, -14)
@s('6T.09', 'bata', -18, 18)
def _():
    gedung_negara((0, 1.6, 0), 1.0, 'putih', 'hijau', kub=True, bendera=False)
    for r, n in ((2.4, 7), (3.3, 9)): [orang((r*math.cos(a), -.4-r*.42*math.sin(a), 0), ('biru', 'oranye', 'tosca', 'kuning', 'ungu')[i % 5], .55) for i, a in enumerate([.15+j*(math.pi-.3)/(n-1) for j in range(n)])]
    box(.8, .5, .9, (0, -.3, 0), 'coklat'); cyl(.03, .4, (0, -.4, .9), 'gelap')
@s('6T.11', 'zaitun', -20, 16)
def _():
    koin((-2.4, 0, 0), 16, 1.15); 
    with at(-2.4, 0, 2.2): cyl(.06, .7, (0, 0, 0), 'hijautua'); [poly([(0, 0), (.35, .2), (.75, .15), (.45, -.12)], .06, (0, 0, .5), 'daun') , poly([(0, 0), (-.35, .25), (-.75, .25), (-.45, -.05)], .06, (0, 0, .6), 'hijau')]
    kertas((.5, .1, 0), 1.05, 'GREEN BOND', 4, warna='hijau', rz=-4); medali((1.25, -.25, .95), .45, 'hijau'); [box(1.3, .4, .55, (3.0, 0, .1+i*.7), c, 'kilap') for i, c in enumerate(('merah', 'kuning', 'hijau'))]; centang((3.0, -.28, 1.78), .4)
# ═══ Studi sistem tenaga ═══
@s('5U.11', 'teal', -18, 16)
def _(): layar(3.6, 2.2, (-1.1, .3, 0), lambda w, h: (sumbu(w, h), kurva(lambda x: .75-.5*math.exp(-6*x)*math.cos(16*x), w, h, c='#4FD6FF', R=.035), [sph(.05, (-w/2+.2+(w-.4)*i/14, -.05, .2+(h-.4)*(.75-.5*math.exp(-6*i/14)*math.cos(16*i/14)+.03*(-1)**i)), '#FFC857', 'glow', e=2) for i in range(15)])); tang_ampere((2.3, -.2, 0), '412', .85, 'L3')
@s('3U.02', 'navy', -14, 15)
def _():
    laptop((0, -.7, 0), lambda w, h: (garis([(-1.0, 1.4), (1.0, 1.4)], '#7CF5B0', .04), [garis([(x, 1.4), (x, .5)], '#4FD6FF', .025) for x in (-.7, 0, .7)], [torus(.13, .025, (x, 0, .38), '#FFC857', 'glow', 'y', e=2) for x in (-.7, 0, .7)]), 1.05)
    [(box(1.25, .7, 1.7, (x, .9, 0), c, 'kilap', .06), txt(t, (x, .53, .85), .24, 'putih')) for x, c, t in ((-3.2, 'merah', 'ETAP'), (3.2, 'hijau', 'PSCAD'))]; [(box(1.25, .7, 1.4, (x, .0, 0), c, 'kilap', .06), txt(t, (x, -.37, .75), .24, 'putih' if c != 'kuning' else 'gelap')) for x, c, t in ((-2.4, 'biru', 'PF'), (2.4, 'kuning', 'PSS®E'))]
@s('3U.04', 'pasir', -18, 16)
def _():
    box(4.8, .3, .16, (0, 0, 1.7), 'gelap', 'metal'); torus(.55, .08, (-1.6, 0, 2.6), 'biru', 'kilap', 'y'); tube([(-1.95+i*.05, 0, 2.6+.18*math.sin(i*.45)) for i in range(15)], .05, 'biru', 'plastik'); tube([(-1.6, 0, 2.05), (-1.6, 0, 1.8)], .06, 'gelap'); 
    [[tube([(1.0+i*.32, 0, 2.2), (1.32+i*.32, 0, 2.52)], .035, 'merah', lurus=True), tube([(1.32+i*.32, 0, 2.2), (1.0+i*.32, 0, 2.52)], .035, 'merah', lurus=True)] for i in range(3)]; box(.96+.1, .05, .05, (1.48, 0, 2.16), 'merah'); box(1.06, .05, .05, (1.48, 0, 2.52), 'merah'); tube([(1.48, 0, 2.16), (1.48, 0, 1.8)], .06, 'gelap')
    motor((-1.6, 0, .1), 'biru', .72); menara((1.5, 0, 0), 1.6, 'besi', .85, 0) if False else gedung((1.5, .0, 0), 1.0, .7, 2, 1, 'birutua'); tube([(-1.6, 0, 1.4), (-1.6, 0, 1.75)], .05, 'gelap')
@s('3U.08', 'hutan', -18, 32)
def _():
    box(6.2, 3.6, .16, (0, 0, -.16), 'gelap'); P = [(-2.4, 1.0, 1.02, 'hijau'), (0, 1.0, .99, 'hijau'), (2.4, 1.0, .96, 'kuning'), (-1.2, -.9, .97, 'hijau'), (1.4, -.9, .91, 'merah')]
    for a, b, w in ((0, 1, .09), (1, 2, .05), (0, 3, .07), (3, 4, .12), (2, 4, .04), (1, 3, .05)): tube([(P[a][0], P[a][1], .12), (P[b][0], P[b][1], .12)], w, 'merah' if w > .1 else 'tosca', 'glow', lurus=True, e=1.1)
    for x, y, v, c in P: box(.95, .16, .18, (x, y, .04), c, 'kilap'); blok((x, y+.25, .25), .95, .42, f'{v:.2f}', 'putih', .1, .28, 'gelap')
@s('4U.02', 'plum', -20, 17)
def _():
    [layar(1.7, 1.2, (-2.3+(i % 2)*2.1, .4*(i//2), (1-(i//2))*0+(i//2)*1.55), g, False) for i, g in enumerate((g_batang([.9, .95, .85, .9], '#FF8F6B'), g_batang([.3, .35, .28, .3], '#4FD6FF'), lambda w, h: (garis([(-.6, .3), (0, .9), (.6, .3)], '#7CF5B0', .03), garis([(-.6, .3), (.6, .3)], '#FF6B6B', .03), silang((0, -.05, .3), .35)), g_kurva(lambda x: .5+.3*math.sin(9*x)))) ]
    trafo((2.3, .2, 0), 'biru', 1.0); box(.5, .3, 1.0, (3.7, -.4, .3), 'putih'); txt('+5', (3.7, -.57, .95), .3, 'hijau'); txt('−5', (3.7, -.57, .55), .3, 'merah')
@s('3U.10', 'arang', -20, 17)
def _():
    [tube([(-3.2, y, 2.4), (3.2, y, 2.4)], .09, c, 'kilap', lurus=True) for y, c in ((-.6, 'merah'), (0, 'kuning'), (.6, 'biru'))]; [[isolator((x, y, 1.65), .7) for y in (-.6, 0, .6)] for x in (-2.6, 2.6)]; [box(.3, 1.6, 1.65, (x, 0, 0), 'abutua') for x in (-2.6, 2.6)]
    parts.lathe([(0, 0), (.4, .4), (0, .8)], (0, -.3, 2.05), '#FFD54A', 'glow', e=4); [tube([(0, -.3, 2.4), (.5*math.cos(a), -.3, 2.4+.5*math.sin(a)), (.65*math.cos(a+.25), -.35, 2.4+.65*math.sin(a+.25)), (1.0*math.cos(a), -.3, 2.4+1.0*math.sin(a))], .035, '#FFF0A8', 'glow', lurus=True, e=4) for a in [k*math.pi/4+.2 for k in range(8)]]
    layar(2.2, 1.2, (0, -.6, 0) if False else (0, -.2, 0), lambda w, h: kurva(lambda x: .42+(.42*math.exp(-2.5*x)*.6+.22)*math.sin(38*x)+.28*math.exp(-3*x), w, h, .1, c='#FF6B6B', R=.022), False)
@s('3U.11', 'terakota', -18, 16)
def _(): buku((-2.7, .1, 0), 1.0, ('biru', 'krem'), ('IEC 60909', ''), 4); layar(3.2, 2.0, (1.4, .3, 0), lambda w, h: (kurva(lambda x: .5+.42*math.sin(32*x)*(.55+.45*math.exp(-3*x)), w, h, .12, c='#4FD6FF', R=.022), kurva(lambda x: .5+.42*(.55+.45*math.exp(-3*x)), w, h, .12, c='#FFC857', R=.02))); kalkulator((-2.6, -.2, .95), .78, 'c=1.1'); txt('Ik″', (-.75, -.6, .4), .7, 'putih', ext=.05)
@s('4U.10', 'biru', -22, 17)
def _():
    motor((-2.0, .2, 0), 'oranye', 1.15); layar(3.3, 2.1, (2.1, .3, 0), lambda w, h: (sumbu(w, h), kurva(lambda x: .92 if x < .55 else .92-.72/(1+math.exp(-26*(x-.62))) if x > .55 else .92, w, h, c='#FF6B6B', R=.035), kurva(lambda x: .5 if x < .7 else .5-.3/(1+math.exp(-26*(x-.78))), w, h, c='#FFC857', R=.03), kurva(lambda x: .24, w, h, c='#7CF5B0', R=.03))); [blok((.6+i*1.1, -.9, 0), .95, .42, t, c, .2, .27) for i, (t, c) in enumerate((('DOL', 'merah'), ('SOFT', 'emas'), ('VFD', 'hijau')))]
@s('5U.05', 'mint', -20, 17)
def _(): kontainer((-2.4, .3, 0), 2.4, 1.6, 1.3, strip='biru', pintu=2); dial((.3, 0, 1.35), 1.05, -14, label='Hz', zona=('hijau', 1.2, .12)); q = menara((2.8, .3, 0), 4.2, s=.9); tube([(-1.2, -.3, .4), (-.6, -.8, .1), (1.2, -.7, .1), (2.2, -.2, .3)], .07, 'oranye'); alas(8, 2.8, 'sage')
@s('5U.06', 'kuning', -18, 15)
def _(): osiloskop((-1.2, .2, 0), [lambda x: .5+.28*math.sin(12*x)+(.22*math.exp(-9*(x-.45))*math.sin(110*x) if x > .45 else 0), lambda x: .5+.28*math.sin(12*x+2.1)+(.18*math.exp(-9*(x-.45))*math.sin(90*x) if x > .45 else 0)], 1.15); box(1.6, 1.0, .5, (2.5, 0, 0), 'gelap'); box(1.4, .9, .3, (2.5, 0, .5), 'abu', 'metal'); [box(.12, .8, .7, (1.95+i*.22, 0, .8), 'abu', 'metal') for i in range(6)]; txt('IGBT', (2.5, -.53, .25), .3, 'putih'); petir((2.5, -.2, 2.3), 1.1, 'merah')
