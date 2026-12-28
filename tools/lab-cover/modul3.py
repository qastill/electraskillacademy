"""Sampul modul Teori: panas bumi dan CCUS."""
from parts2 import *
from adegan import BG, s, A, papan, dinding, F3, sinus, lonceng, BEBAN
def alas(w, d, c='sage', p=(0, 0, 0)): box(w, d, .14, (p[0], p[1], p[2]-.14), c, bev=.05)
def ker(p, h=3.0, c='tembaga', s_=1): cyl(.17, h, p, c, 'metal')

# ═══ Panas bumi ═══
@s('3V.07', 'langit', -24, 14)
def _():
    strata([(.5, 'tanah'), (.6, 'pasir'), (.65, 'abutua'), (.8, 'karat')], 7.2, 1.9); rig((0, .1, 0), .8, 2.7)
    for r, z in ((.34, -.9), (.25, -1.6), (.16, -2.35)): cyl(r, -z, (0, -1.02, z), 'besi', 'metal')
    lathe([(.0, 0), (.24, .15), (.26, .35), (.14, .45)], (0, -1.06, -2.65), 'kuning', 'metal'); truk((-2.4, .1, 0), .5, 'merah', 'tangki', 'putih'); [tangki((1.7+i*.75, .2, 0), .32, .9, c) for i, c in enumerate(('oranye', 'putih', 'putih'))]
@s('3V.08', 'hutan', -22, 16)
def _():
    alas(7.6, 2.8, 'sage'); kepala_sumur((-2.4, .1, 0), 1.05); pipal([(-1.6, .1, 1.5), (-.7, .1, 1.5), (-.7, .1, .9)], .13); lathe([(.45, 0), (.5, 1.1), (.4, 1.4), (.55, 1.5)], (-.7, .1, 0), 'abutua'); uap((-.7, .1, 1.7), 1.0, 5); layar(3.0, 1.9, (2.1, .2, 0), lambda w, h: (sumbu(w, h), kurva(lambda x: .85*math.sqrt(max(0, 1-x**2.4)), w, h, c='#FFC857', R=.04), [sph(.06, (-1.3+2.6*x, -.05, .2+1.5*.85*math.sqrt(1-x**2.4)), '#FF6B6B', 'glow', e=2) for x in (.1, .35, .6, .82)]))
@s('3V.10', 'pasir', -26, 24)
def _():
    alas(8, 3.8, 'daun'); [kepala_sumur((-3.3+i*.9, .9-i*.75, 0), .55) for i in range(3)]; [pipal([(-3.0+i*.9, .9-i*.75, .75), (-.6, .9-i*.75, .75), (-.6, .3, .75)], .07, 'abu') for i in range(3)]; tangki((.2, .3, 0), .5, 1.6, 'besi', 'SEP', kaki=True); tangki((1.7, .3, 0), .38, 1.3, 'putih', None, kaki=True); pipal([(.2, .3, 2.2), (.2, .3, 2.7), (1.7, .3, 2.7), (1.7, .3, 1.9)], .09); pipal([(2.0, .3, 1.0), (3.6, .3, 1.0)], .14, 'putih', 'plastik'); [box(.12, .4, .9, (x, .3, 0), 'abutua') for x in (2.5, 3.3)]
@s('4V.08', 'navy', -18, 15)
def _():
    spin([(.05, 0), (.6, .1), (.85, .4), (.85, 2.6), (.6, 2.95), (.05, 3.05)], (-1.9, .2, .2), 'besi', 'metal', 0, 180, .1); tube([(-1.9+.55*math.cos(a), .1+.35*math.sin(a) if False else -.1+.3*math.sin(a), 2.5-a*.13) for a in [j*.35 for j in range(40)]], .05, '#BFE0F5', 'glow', e=.8); lathe([(.72, .35), (.72, .95)], (-1.9, .2, .1), 'biru', 'kilap'); pipal([(-3.4, .2, 2.5), (-2.7, .2, 2.5)], .15); pipal([(-1.9, .2, 3.2), (-1.9, .2, 3.6), (.6, .2, 3.6)], .15, 'putih', 'plastik')
    pipal([(.6, .2, 3.6), (.6, .2, 2.7), (3.4, .2, 2.7)], .15, 'putih', 'plastik'); [(dial((.9+i*1.15, -.05, 1.6), .45, a, label='bar'), cyl(.05, .6, (.9+i*1.15, .1, 2.05), 'emas', 'metal')) for i, a in enumerate((60, 20, -25))]; panah((.6, -.3, .55), (3.3, -.3, .55), .08, 'merah'); txt('ΔP', (2.0, -.35, .15), .45, 'putih', ext=.03)
@s('3V.12', 'krem', -24, 17)
def _():
    alas(8.4, 2.8, 'abu'); turbin((-2.0, .1, 0), .58, 'biru'); box(1.5, 1.1, .9, (.4, .2, 0), 'tosca', 'kilap'); [cyl(.09, .1, (-.1+i*.25, -.36, .3+j*.28), 'tembaga', 'metal', '-y') for i in range(5) for j in range(2)]
    box(2.6, 1.5, 1.4, (2.7, .2, 0), 'putih'); [box(2.4, .04, .08, (2.7, -.56, .25+i*.2), 'abu') for i in range(5)]; [(lathe([(.5, 0), (.42, .35), (.48, .5)], (2.1+i*1.2, .2, 1.4), 'putih', tutup=False), uap((2.1+i*1.2, .2, 2.1), .7, 3)) for i in range(2)]; pipal([(1.15, .2, .5), (1.45, .2, .5)], .12, 'biru', 'kilap')
@s('3V.13', 'terakota', -24, 17)
def _(): gunung((-3.0, 1.0, 0), .85, 'tanah2'); turbin((-1.0, -.3, 0), .5, 'tosca'); trafo((1.3, -.1, 0), 'abu', .75, besar=True); q = menara((3.2, .3, 0), 3.8, s=.85); [rentang((.8+i*.5, .2, 2.25), q[i*2], .1) for i in range(3)]; alas(8.6, 3.2, 'pasir'); tube([(.2, -.5, .8), (.5, -.7, .4), (.7, -.3, .7)], .06, 'kuning')
@s('3V.15', 'mint', -22, 18)
def _():
    alas(8, 3.4, 'daun'); gunung((-2.6, .7, 0), .9, 'hutan2'); box(1.8, 1.2, .1, (.0, -.6, 0), 'beton'); box(1.6, 1.0, .06, (.0, -.6, .08), '#58B8C9', 'kilap'); pipal([(-1.6, -.4, .35), (-.8, -.5, .35), (-.8, -.5, .2)], .08); [rumah((1.9+i*1.3, .6, 0), .45) for i in range(2)]; [orang((1.6+i*.6, -.8, 0), c, .6) for i, c in enumerate(('oranye', 'biru', 'merah', 'ungu'))]; pohon((.6, .9, 0), .9); awan((-.2, .3, 2.6), .7, 'abu')
@s('3V.14', 'kuning', -18, 15)
def _():
    orang((-.2, 0, 0), 'oranye', 1.75, 'putih'); box(.95, .35, .3, (-.2, -.42, 2.35), 'layar', 'kilap', .12); [cyl(.17, .2, (-.2+sx*.25, -.5, 2.15), 'gelap', ax='-y') for sx in (-1, 1)]; box(.5, .25, .7, (-.2, -.78, .9), 'kuning'); box(.36, .03, .22, (-.2, -.92, 1.25), 'layar', 'layar'); txt('10', (-.2, -.95, 1.36), .17, '#FF6B6B', k='glow')
    awas((-2.8, 0, .3), 1.0, 'H₂S', 'putih'); kepala_sumur((2.4, .2, 0), .9); uap((2.4, .2, 2.0), 1.0, 4, '#E8DFA0')
@s('4V.14', 'bata', -22, 16)
def _():
    alas(8, 3, 'krem')
    with at(-2.4, .2, 0): box(1.1, 1.0, .5, (0, 0, 0), 'abutua'); box(1.3, 1.1, .55, (0, 0, .5), 'merah', 'kilap'); box(1.3, 1.1, .55, (0, 0, 1.15), 'kuning', 'kilap'); [cyl(.2, 2.3, (-1.15, 0, z), 'besi', 'metal', 'x') for z in (.78, 1.42)]; cyl(.42, .6, (0, 0, 1.75), 'merah', 'kilap'); cyl(.14, 1.0, (0, 0, 2.3), 'besi', 'metal')
    cyl(.07, 2.6, (.4, .4, 0), 'besi', 'metal'); lathe([(.22, 0), (.12, 1.1)], (.4, .4, 2.45), 'oranye', r=(0, 80, 0)); box(1.9, .1, 1.3, (2.4, .5, .5), 'hijau'); [orang((1.9+i*.5, .3, .62), 'putih', .4) for i in range(3)]; panah((1.7, .4, 1.55), (3.1, .4, 1.55), .05, 'putih'); [cyl(.05, .6, (x, .5, 0), 'abutua') for x in (1.7, 3.1)]; orang((.9, -.8, 0), 'biru', .85, 'kuning')
@s('3V.11', 'biru', -16, 16)
def _():
    for i, (t, n, c) in enumerate((('DRY', 0, 'abu'), ('FLASH', 1, 'tosca'), ('DOUBLE', 2, 'oranye'), ('BINARY', 3, 'hijau'))):
        x = -3.0+i*2.0; box(1.7, 1.5, .35, (x, 0, 0), c, 'kilap'); txt(t, (x, -.78, .18), .24, 'putih')
        with at(x, 0, .35):
            lathe([(.45, 0), (.2, .7), (.2, .75)], (.05, 0, 1.7), 'besi', 'metal', r=(0, 90, 0)); cyl(.28, .45, (-.5, 0, 1.7), 'merah', ax='x')
            if n in (1, 2): [tangki((-.35+j*.62, 0, 0), .26, 1.15, 'putih') for j in range(n)]
            if n == 0: cyl(.13, 1.35, (0, 0, 0), 'besi', 'metal')
            if n == 3: cyl(.32, 1.2, (-.6, 0, .55), 'tembaga', 'metal', 'x'); cyl(.09, .8, (0, 0, .8), 'besi', 'metal'); [torus(.33, .04, (-.4+j*.25, 0, .55), 'emas', 'metal', 'x') for j in range(4)]
@s('5V.07', 'lilac', -18, 16)
def _():
    termometer((-3.0, 0, 0), .8, 1.1)
    for i, (h, c, t) in enumerate(((2.6, 'merah', 'Uap kering'), (1.7, 'oranye', '>170°C'), (.9, 'biru', '120–170°C'))): box(1.35, 1.1, h, (-.9+i*1.7, 0, 0), c, 'kilap'); txt(t, (-.9+i*1.7, -.58, .3), .22, 'putih')
    with at(-.9, 0, 2.6, s=.42): uap((0, 0, .2), 1.3, 3); tangki((0, 0, 0), .6, .6, 'putih')
    tangki((.8, 0, 1.7), .3, .6, 'putih'); cyl(.3, 1.1, (1.95, 0, 1.3), 'tembaga', 'metal', 'x'); txt('ORC', (2.5, -.32, 1.3), .27, 'putih')
@s('4V.09', 'arang', -16, 14)
def _(): layar(4.2, 2.6, (-1.0, .2, 0), lambda w, h: (sumbu(w, h), kurva(lambda x: .1+.78*math.exp(-((x-.42)/.24)**2), w, h, c='#7FA9CC', R=.025), garis([(-1.3, .62), (-.55, 1.72), (.42, 1.72), (.55, .62), (-1.3, .62)], '#FFC857', .04), [sph(.07, (x, -.05, z), '#FF6B6B', 'glow', e=2) for x, z in ((-1.3, .62), (-.55, 1.72), (.42, 1.72), (.55, .62))])); rotor((2.9, .2, 1.4), .72, 5, 'besi', True, 1.9); box(2.2, .9, .3, (2.9, .2, 0), 'abutua'); [box(.16, .5, 1.0, (x, .2, .3), 'abutua') for x in (1.95, 3.85)]
@s('4V.10', 'langit', -24, 17)
def _():
    alas(8, 2.8, 'abu'); tangki_h((-1.9, .1, 0), 3.0, .75, 'tosca', 'KONDENSOR'); pipal([(-1.9, .1, 1.75), (-1.9, .1, 2.5), (.5, .1, 2.5), (.5, .1, 1.6)], .11, 'kuning', 'kilap'); lathe([(.16, 0), (.3, .4), (.1, .9), (.24, 1.5)], (.5, .1, .1), 'oranye', 'kilap'); txt('NCG', (-.7, -.05, 2.82), .4, 'gelap', ext=.03); [co2((-1.4+i*.95, 0, 3.35), .28, 20*i) for i in range(2)]
    lathe([(1.0, 0), (.72, 1.2), (.74, 1.7), (.8, 2.0)], (2.6, .2, 0), 'beton', tutup=False); uap((2.6, .2, 2.1), 1.0, 4)
@s('5V.08', 'plum', -20, 15)
def _():
    dial((-2.2, 0, 1.6), 1.25, 55, label='t/MWh', zona=('hijau', .9, .2)); rotor((1.6, .2, 1.75), .95, 6, 'emas', True, 2.6); box(3.4, 1.0, .3, (1.6, .2, 0), 'abutua'); [box(.2, .6, 1.3, (x, .2, .3), 'abutua') for x in (.2, 3.0)]; panahk([(.4, -.9, .55), (1.6, -1.0, .75), (2.9, -.9, 1.2)], .07, 'hijau')
@s('4V.12', 'tosca' if False else 'teal', -30, 15)
def _():
    for i, (x, t, c, n) in enumerate(((-1.8, 'SiO₂', '#EDE6D6', .36), (1.8, 'CaCO₃', '#F7F7F2', .55))):
        lathe([(1.35, 0), (1.35, 2.4)], (x, 1.6, 1.5), 'besi', 'metal', r=(90, 0, 0), tutup=False); R = random.Random(i); spin([(1.33, 0), (1.33, 2.4)], (x, 1.6, 1.5), 'besi', 'metal', 0, 360, .12, r=(90, 0, 0)); spin([(1.2, 0), (1.2, 2.35)], (x, 1.6, 1.5), c, 'tanah', 0, 360, n, r=(90, 0, 0)); [sph(R.uniform(.1, .2), (x+math.cos(a)*(1.2-n*.8), -.72, 1.5+math.sin(a)*(1.2-n*.8)), c, 'tanah') for a in [j*.42 for j in range(15)]]
        txt(t, (x, -.8, -.15), .42, 'putih', ext=.03)
@s('4V.13', 'zaitun', -22, 16)
def _():
    pipal([(-3.4, .2, 1.2), (.9, .2, 1.2)], .75, 'besi', 'metal'); R = random.Random(5); [sph(R.uniform(.1, .24), (R.uniform(-2.6, .2), -.48-R.uniform(0, .06), 1.2+R.uniform(-.35, .5)), 'karat', 'tanah', (1, .3, 1)) for _ in range(16)]; [box(.4, 1.3, .6, (x, .2, 0), 'abutua') for x in (-2.6, .2)]; kaca_pembesar((-1.1, -1.4, -.1), .85, 12); box(1.1, .5, 1.7, (2.5, -.2, 0), 'kuning', bev=.1); box(.85, .04, .5, (2.5, -.46, 1.0), 'layar', 'layar'); txt('6.8 mm', (2.5, -.49, 1.25), .22, '#7CF5B0', k='glow'); tube([(2.2, -.4, .3), (1.4, -1.0, .2), (.6, -.7, .8)], .05, 'gelap'); cyl(.13, .3, (.55, -.8, .85), 'gelap', ax='y')
@s('5V.10', 'sage', -18, 17)
def _():
    P = ('biru', 'karat', 'kuning', 'hijau'); [box(1.55, .7, .5, (-2.7+i*1.75, .2, .0+i*.42), c, 'kilap') for i, c in enumerate(P)]; [box(1.55, .7, max(i*.42-.02, .02), (-2.7+i*1.75, .2, 0), 'krem') for i in range(4)]; katup((-2.7, .2, .6), .9); torus(.32, .13, (-.95, .2, 1.28), 'besi', 'metal', 'y'); gerigi((.8, .2, 1.85), .5, 10, .3, 'gelap'); perisai((2.55, .2, 2.5), .62, 'biru'); tube([(-3.4, -.4, .15), (-1, -.4, .75), (1.5, -.4, 1.35), (3.2, -.4, 1.75)], .05, 'merah', 'plastik')
@s('3V.09', 'terakota', -28, 14)
def _():
    z = strata([(.5, 'tanah'), (.55, 'abutua'), (1.0, 'oranye'), (.7, 'merah')], 5.0, 2.2); R = random.Random(3); [sph(R.uniform(.07, .13), (R.uniform(-2.2, 2.2), -1.12, R.uniform(-2.1, -1.35)), 'biru', 'kilap') for _ in range(22)]; [tube([(x, -1.13, -2.15), (x+.15, -1.13, -1.8), (x-.05, -1.13, -1.5), (x+.1, -1.13, -1.2)], .035, 'gelap', lurus=True) for x in (-1.7, -.3, 1.1, 2.0)]; kepala_sumur((0, 0, 0), .55); cyl(.09, 1.5, (0, -1.12, -1.6), 'besi', 'metal'); termometer((3.1, -.6, -2.6), .8, .9); dial((-3.2, -.6, -1.2), .65, 50, label='bar')
@s('4V.07', 'krem', -20, 12)
def _():
    strata([(.6, 'tanah'), (.6, 'abutua'), (.9, 'oranye')], 7.0, 1.8); [kepala_sumur((x, .1, 0), .62, c) for x, c in ((-2.4, 'merah'), (0, 'hijau'), (2.4, 'biru'))]; [cyl(.1, 1.9, (x, -.92, -1.95), 'besi', 'metal') for x in (-2.4, 0, 2.4)]; panah((-2.05, -1.0, -1.7), (-2.05, -1.0, -.4), .06, 'putih'); panah((2.75, -1.0, -.4), (2.75, -1.0, -1.7), .06, 'birumuda'); panah((.35, -1.0, -1.7), (.35, -1.0, -.4), .06, 'putih'); tube([(-3.0, -.2, 2.9), (-1.6, -.2, 2.4), (-.3, -.2, 2.0), (-.1, -.2, 2.7), (1.5, -.2, 2.3), (3.0, -.2, 2.0)], .055, 'merah', 'plastik', lurus=True)
@s('4V.11', 'hutan', -20, 16)
def _(): dial((-2.4, 0, 1.5), 1.1, 6, label='SYNC', zona=('hijau', 1.35, .1)); relai((-.2, .1, 0), '87G', .95, 'READY', (0, 0, 0)); trafo((1.9, .1, 0), 'biru', .75); q = menara((3.5, .5, 0), 3.8, s=.7); tube([(.7, -.4, .4), (1.0, -.8, .1), (1.5, -.7, .4)], .05, 'kuning'); alas(8.4, 2.8, 'hutan2')
@s('5V.09', 'pink', -22, 22)
def _():
    box(6.6, 3.2, .16, (0, 0, -.16), 'putih'); gunung((-2.4, .6, 0), .6, 'tanah2'); P = [(-1.2, -.6), (.6, .7), (2.4, .6), (1.6, -.9)]; [tube([(*P[a], .1), (*P[b], .1)], .06, c, 'kilap', lurus=True) for a, b, c in ((0, 1, 'hijau'), (1, 2, 'biru'), (2, 3, 'biru'), (0, 3, 'merah'))]; [cyl(.2, .22, (*q, 0), 'gelap') for q in P]
    menara((.6, .7, .1), 2.4, 'abutua', .8); gedung((2.4, .6, .1), .7, .6, 3, .9, 'biru'); petir((.3, -.95, .85), .8, 'merah'); baterai((1.6, -.9, .1), .001) if False else pabrik((1.7, -.9, .1), .32, 'krem', False)
@s('3V.04', 'daun' if False else 'mint', -20, 20)
def _():
    alas(8.4, 3.2, 'daun'); gunung((3.0, .9, 0), .8, 'hutan2')
    for i, c in enumerate(('kuning', 'oranye', 'merah')): x = -3.1+i*2.2; cyl(.75, .3, (x, -.4, 0), c, 'kilap'); txt(str(i+1), (x, -1.17, .15), .28, 'putih')
    orang((-3.3, -.4, .3), 'biru', .7, 'putih'); box(.5, .05, .38, (-2.8, -.7, .85), 'krem'); [cyl(.05, .55, (-1.3+i*.4, -.4, .3), 'gelap') for i in range(3)]; tube([(-1.3, -.4, .85), (-.9, -.6, .55), (-.5, -.4, .85)], .03, 'oranye'); box(.4, .3, .35, (-.9, -.85, .3), 'kuning'); rig((1.3, -.4, .3), .48, 3.2)
@s('5V.01', 'sage', -8, 42)
def _():
    box(5.8, 3.6, .1, (0, 0, -.1), 'krem', bev=.03)
    for i in range(6): r = 1.55-.24*i; tube([(-.7+r*1.25*math.cos(a)*(1+.12*math.sin(3*a)), .2+r*math.sin(a)*(1+.1*math.cos(2*a)), .04) for a in [j*math.pi/20 for j in range(40)]], .03, ('hijau', 'daun', 'kuning', 'oranye', 'merah', 'merah')[i], 'plastik', siklik=True)
    for x, y, c in ((-.7, .2, 'merah'), (1.5, 1.0, 'biru'), (1.7, -.9, 'biru')): lathe([(0, 0), (.28, .62), (.32, .85), (.22, 1.06), (0, 1.15)], (x, y, 0), c, 'kilap'); cyl(.13, .05, (x, y-.3, .82), 'putih', ax='-y')
    torus(.35, .05, (2.2, .1, .06), 'gelap'); poly([(-.1, 0), (0, .32), (.1, 0), (0, -.32)], .06, (2.2, .1, .1), 'merah', face='z')
@s('5V.02', 'arang', -26, 22)
def _():
    for i, (c, z) in enumerate((('daun', 2.4), ('kuning', 1.6), ('ungu', .8), ('merah', 0))):
        n = 20; v = []; f = []
        for a in range(n+1):
            for b in range(n+1): x = -2+4*a/n; y = -1.3+2.6*b/n; v.append((x, y, z+.38*math.exp(-((x-.4*i+.5)**2+y*y)/(.6+.3*i))*(1 if i < 3 else 1.6)))
        f = [(a*(n+1)+b, (a+1)*(n+1)+b, (a+1)*(n+1)+b+1, a*(n+1)+b+1) for a in range(n) for b in range(n)]; me = bpy.data.meshes.new('q'); me.from_pydata(v, [], f); parts._halus(me, 80); parts._obj(me, (-1.0, 0, 0), (0, 0, 0), mat(c, 'kilap'))
    cyl(.05, 3.3, (-1.2, 0, 0), 'putih'); layar(1.9, 1.4, (2.6, -.2, .5), g_kurva(lonceng(.5, .2), warna=('#7CF5B0',), R=.045))
@s('3V.16', 'navy', -20, 17)
def _():
    gunung((-2.0, .4, 0), 1.25, 'hijautua'); tiang_bendera((-3.6, -.9, 0), 2.6, .8); poly([(-1.1, 0), (1.1, 0), (1.1, 2.9), (-1.1, 2.9)], .3, (1.9, .2, .0), 'krem', bev=.08); txt('§', (1.9, 0, 1.75), 1.5, 'merah', ext=.05); txt('UU 21/2014', (1.9, 0, .5), .3, 'gelap', ext=.02); box(2.8, .8, .2, (1.9, .2, -.05), 'coklat'); alas(8, 3.4, 'hutan2')
@s('4V.15', 'kuning', -20, 17)
def _():
    m = [(-1.5, -.9), (.2, -1.1), (1.4, -.2), (.9, 1.0), (-1.0, .9)]; poly([(x*1.2, y*1.2) for x, y in m], .2, (-1.6, 0, .1), 'daun', face='z'); tube([(-1.6+x*1.2, y*1.2, .28) for x, y in m]+[(-1.6+m[0][0]*1.2, m[0][1]*1.2, .28)], .05, 'merah', 'plastik', lurus=True); gunung((-1.6, .2, .2), .55, 'tanah2'); cyl(.03, 1.3, (-.4, -.5, .2), 'putih'); box(.7, .03, .4, (-.04, -.5, 1.1), 'merah'); txt('WKP', (-.04, -.53, 1.3), .22, 'putih'); palu((2.2, -.5, 0), .95); kertas((3.0, .8, 0), .8, 'IZIN', 4, warna='tosca')
@s('5V.11', 'langit', -20, 17)
def _():
    alas(8, 3.4, 'daun'); [pohon((x, y, 0), q, c) for x, y, q, c in ((-3.2, .8, 1.3, 'daun'), (-2.3, 1.1, 1.6, 'hijau'), (-1.4, .7, 1.2, 'daun'))]; sph(.2, (-2.6, -.5, .28), 'oranye'); sph(.15, (-2.42, -.62, .5), 'oranye'); kertas((-.1, .5, 0), .85, 'AMDAL', 4, warna='hijau', angka=False); cyl(1.0, .3, (2.2, -.2, 0), 'coklat'); [orang((2.2+1.45*math.cos(a), -.2+1.0*math.sin(a), 0), ('biru', 'merah', 'tosca', 'kuning', 'ungu')[i], .7) for i, a in enumerate((.3, 1.4, 2.6, 3.7, 5.4))]; uap((.0, 1.4, 1.2), .01, 1) if False else None
@s('4V.16', 'hutan', -18, 16)
def _():
    V = [-1.5, -1.0, .35, .55, .75, .85, .95, 1.0]
    for i, v in enumerate(V): x = -3.2+i*.68; box(.5, .6, abs(v)*1.4, (x, 0, 1.9 if v > 0 else 1.9+v*1.4), 'merah' if v < 0 else 'hijau', 'kilap')
    box(5.8, .7, .05, (-.8, 0, 1.87), 'putih'); tube([(-3.2, -.45, .2), (-2.5, -.45, -.1), (-1.2, -.45, .5), (.3, -.45, 1.7), (1.6, -.45, 3.1)], .05, 'kuning', 'plastik'); koin((3.0, -.1, .1), 11, 1.05); txt('NPV', (3.0, -.2, 2.0), .5, 'putih', ext=.03); txt('IRR', (3.0, -.2, 2.55), .5, 'kuning', ext=.03)
@s('5V.12', 'terakota', -20, 17)
def _():
    gunung((-3.0, .5, 0), .75, 'tanah2'); q = menara((-.6, .6, 0), 3.0, s=.7); tube([(-2.0, -.1, .1), (-1.2, -.2, .1), (-.7, .1, .1)], .06, 'kuning'); kertas((1.0, .2, 0), .95, 'PPA', 5, warna='biru'); koin_tegak((2.9, .2, 1.9), .7); [box(.7, .5, .35, (2.5+i*.85, .1, 0), c, 'kilap') for i, c in enumerate(('hijau', 'merah'))]; cyl(.07, 1.0, (2.9, .2, .3), 'emas', 'metal'); alas(8.2, 2.8, 'pasir')
# ═══ CCUS ═══
@s('3W.09', 'navy', -16, 14)
def _():
    layar(4.4, 2.7, (-.6, .3, 0), lambda w, h: (sumbu(w, h), kurva(lambda x: .12+.10*x+.45*x**2.2 if x < .62 else .12+.062+.45*.62**2.2, w*.0+4.4, h, c='#4FD6FF', R=.0001) if False else None, garis([(-1.9, .3), (-1.2, .55), (-.6, .8), (.1, 1.25), (.6, 1.75)], '#4FD6FF', .035), garis([(-.6-.6, .55), (-1.1, 1.4), (-1.0, 2.4)], '#7CF5B0', .035), box(1.2, .02, .7, (1.3, .02, 1.75), '#FF8F6B', 'glow', .05, e=.7), sph(.1, (.6, -.05, 1.75), '#FFC857', 'glow', e=3), txt('31°C · 73,8 bar', (.95, -.05, 1.35), .2, '#FFFFFF', k='glow', e=1.4)))
    co2((2.9, -.6, .5), .85, 0, 0, True); co2((3.0, -.5, 1.5), .6, 35)
@s('3W.18', 'bata', -20, 15)
def _():
    awas((-2.3, .1, .2), 1.25, 'CO₂'); [sph(r, (x, y, z), 'abu', 'karet') for x, y, z, r in ((.2, .2, .3, .5), (.9, -.1, .25, .45), (1.6, .2, .35, .55), (2.4, 0, .28, .48), (3.0, .3, .3, .45))]; orang((1.4, .5, .0), 'oranye', 1.55, 'putih'); box(.7, .3, .25, (1.4, .1, 2.1), 'layar', 'kilap', .1); [cyl(.2, 1.1, (1.4+sx*.24, .95, .9), 'kuning', 'kilap', bev=.1) for sx in (-1, 1)]; panah((2.7, -.2, 1.6), (3.7, -.2, 1.6), .1, 'hijau')
@s('3W.07', 'sage', -20, 15)
def _():
    alas(7.6, 2.6, 'abu'); kolom((-2.0, .1, 0), .6, 3.6, 'tosca', k='kilap', label=None); kolom((1.6, .1, 0), .5, 3.2, 'oranye', k='kilap'); pipal([(-1.35, 0, .5), (-.2, 0, .5), (-.2, 0, 2.8), (1.1, 0, 2.8)], .09, 'biru', 'kilap'); pipal([(1.1, 0, .35), (.3, 0, .35), (.3, 0, 3.1), (-1.35, 0, 3.1)], .09, 'merah', 'kilap'); cyl(.33, 1.1, (-.5, -.35, 1.5), 'emas', 'metal', 'x'); tangki_h((2.95, .0, 0), 1.1, .35, 'merah'); panah((-3.6, 0, .7), (-2.7, 0, .7), .09, 'gelap'); co2((1.6, 0, 4.05), .42); pipal([(2.05, .1, 3.0), (3.3, .1, 3.0)], .08); uap((-2.0, .1, 4.1), .5, 2)
@s('4W.01', 'krem', -20, 16)
def _():
    kolom((0, .1, 0), .7, 3.0, 'besi'); [panah((-3.2, 0, z), (-1.0, 0, z), r, c) for z, r, c in ((2.4, .13, 'gelap'), (.7, .16, 'merah'))]; [panah((1.0, 0, z), (3.2, 0, z), r, c) for z, r, c in ((2.6, .07, 'birumuda'), (1.6, .13, 'gelap'), (.6, .09, 'biru'))]; co2((-2.5, 0, 2.85), .42); txt('STEAM', (-2.3, -.1, 1.12), .36, 'merah', ext=.02); co2((2.5, 0, 2.05), .5); txt('90%', (2.4, -.1, 3.0), .42, 'hijautua', ext=.02); txt('GJ/t', (2.4, -.1, .12), .36, 'biru', ext=.02)
@s('4W.02', 'lilac', -18, 17)
def _():
    meja(7.4, 2.4, c='putih')
    for i, (t, c) in enumerate((('MEA', '#F0C94B'), ('MDEA', '#6FC2A0'), ('PZ', '#7DA7E0'))): x = -2.7+i*1.7; lathe([(0, 0), (.62, .03), (.66, .12), (.22, 1.15), (.2, 1.6), (.26, 1.65)], (x, 0, 0), c, 'kilap'); txt(t, (x, -.66, .3), .26, 'gelap')
    box(1.0, .16, 1.7, (2.6, .1, .1), 'besi', 'metal'); R = random.Random(3); [sph(R.uniform(.07, .17), (2.6+R.uniform(-.4, .4), .0, .3+R.uniform(0, 1.3)), 'karat', 'tanah', (1, .5, 1)) for _ in range(18)]; lathe([(0, 0), (.2, .1), (.0, .55)], (2.6, -.45, .02), '#8A4B2A', 'kilap')
@s('3W.10', 'teal', -20, 17)
def _():
    R = random.Random(8); [sph(.17, (-2.6+(i % 5)*.36-.1*(i//5 % 2), -.2+(i//10)*.35, .3+(i//5 % 4)*.4), 'gelap' if i % 6 else ('merah', 'kuning', 'biru')[i//6 % 3], 'kilap') for i in range(40)]
    lathe([(1.1, 1.2), (.9, .9), (.2, .3), (.2, 0)], (.3, 0, .9), 'besi', 'metal', tutup=False); poly([(-1.0, 0), (1.0, 0), (.95, .08), (-.95, .08)], 1.6, (.3, 0, 2.05), 'kuning'); panah((.3, 0, .85), (.3, 0, .1), .08, 'putih'); dial((2.6, 0, 1.7), 1.0, 72, label='%CO₂', zona=('hijau', -.2, .16)); txt('99.5', (2.6, -.1, .35), .5, 'putih', ext=.03)
@s('3W.11', 'zaitun', -24, 17)
def _():
    alas(8, 2.6, 'abu'); tangki((-3.0, .1, 0), .5, 1.9, 'birumuda', 'H₂O', kaki=True); 
    for i, r in enumerate((.85, .65, .48)): x = -1.3+i*1.55; lathe([(r*.4, 0), (r, .15), (r, .5), (r*.4, .65)], (x-.3, .1, 1.1), ('biru', 'tosca', 'hijau')[i], 'kilap', r=(0, 90, 0)); pipal([(x+.1, .1, 1.1), (x+1.0, .1, 1.1)], .1); box(.5, .8, 1.1-r*.7, (x, .1, 0), 'abutua')
    motor((3.4, .1, .35), 'oranye', .6, 180); dial((.1, -.7, .5), .38, -40, label='bar') ; dial((2.0, -.7, .5), .38, 50, label='bar'); pipal([(-2.5, .1, 1.3), (-1.8, .1, 1.1)], .1); sph(.13, (-3.0, -.6, .1), 'biru', 'kilap')
@s('3W.12', 'biru', -22, 24)
def _():
    laut(8, 1.8, (0, 1.7, .1)); kapal((.4, 1.7, .05), .7, 'birutua', 'tangki', 'putih', None, 3); box(8, 3.0, .3, (0, -.75, -.2), 'daun', 'tanah'); pipal([(-3.8, .4, .4), (3.8, .4, .4)], .15, 'besi', 'metal'); [box(.12, .3, .3, (x, .4, .1), 'abutua') for x in (-2.8, -.9, 1.0, 2.9)]; truk((-1.8, -.6, .1), .52, 'merah', 'tangki', 'putih'); [tube([(-3.8, -1.6+dy, .13), (3.8, -1.6+dy, .13)], .035, 'besi', 'metal', lurus=True) for dy in (-.2, .2)]; [tangki_h((-.4+i*1.65, -1.6, .15), 1.5, .28, 'putih', strip='hijau') for i in range(2)]; box(1.1, .55, .75, (2.9, -1.6, .2), 'hijau', 'kilap')
@s('3W.05', 'abu', -20, 16)
def _():
    cyl(.8, 3.6, (-2.9, .2, 0), 'karat', R2=.62); [sph(.42+.08*i, (-2.9+.35*i, .2, 3.9+.25*i), 'abutua', 'karet') for i in range(2)]
    for i, (n, t) in enumerate(((1, '4%'), (3, '12%'), (5, '20%'))):
        x = -.9+i*2.05; box(1.8, .8, 2.1, (x, .2, 0), 'birumuda', 'kilap', .05); m = {1: (12,), 3: (6, 13, 17), 5: (2, 6, 13, 16, 24)}[n]; [sph(.145, (x-.66+(j % 5)*.33, -.24, .28+(j//5)*.38), 'merah' if j in m else 'putih', 'kilap') for j in range(25)]; txt(t, (x, -.1, 2.45), .55, 'birutua', ext=.03)
@s('5W.02', 'plum', -20, 16)
def _():
    alas(8, 2.4, 'ungu'); lathe([(0, 0), (.55, .03), (.6, .12), (.2, 1.1), (.18, 1.6), (.24, 1.65)], (-3.0, 0, 0), 'tosca', 'kilap'); [cyl(.075, 2.0, (-1.45+.2*(i % 4), -.3+.2*(i//4), .1), 'putih', 'kilap') for i in range(12)]; cyl(.55, .14, (-1.15, -.1, 0), 'besi', 'metal'); cyl(.55, .14, (-1.15, -.1, 2.05), 'besi', 'metal'); spin([(.65, 0), (.65, 2.0)], (.8, .1, .05), 'besi', 'metal', 0, 180, .08); [sph(.13, (.8-.42+.28*(i % 4), -.18+.0*i, .2+.25*(i//4)), 'oranye' if i % 3 else 'kuning', 'kilap') for i in range(24)]
    box(1.2, 1.0, 1.9, (2.9, 0, 0), 'birumuda', 'kilap', .1); [box(.7, .05, .07, (2.9, -.52, .95), 'putih', bev=.01, r=(0, a, 0)) for a in (0, 60, 120)]; txt('−', (2.4, -.55, 1.55) if False else (2.9, -.53, .28), .001, 'putih') if False else None
@s('4W.03', 'mint', -18, 15)
def _():
    for i, (n, x, t) in enumerate(((5, -2.5, 'gas'), (14, 0, 'superkritis'), (30, 2.5, 'padat'))):
        R = random.Random(i+4); torus(.95, .06, (x, 0, .1), 'gelap'); torus(.95, .06, (x, 0, 2.3), 'gelap'); [cyl(.03, 2.2, (x+.95*math.cos(a), .95*math.sin(a), .1), 'gelap') for a in (0, 1.57, 3.14)]; cyl(.92, .06, (x, 0, 0), 'abutua')
        [co2((x-.45+(j % 3)*.45+R.uniform(-.08, .08), -.35+(j//3 % 2)*.5, .35+(j//6)*(1.9/max(1, (n-1)//6+.3) if n > 6 else 1)+R.uniform(0, .1)+(.35*(j) if n == 5 else 0)), .21, R.uniform(0, 180)) for j in range(n)]; cyl(.9, .1, (x, 0, 2.3-.0*i), 'besi', 'metal')
    panah((-2.2, -.9, 2.95), (2.4, -.9, 2.95), .07, 'merah'); txt('P', (2.85, -.9, 2.95), .45, 'merah', ext=.03)
@s('4W.04', 'navy', -20, 17)
def _():
    alas(8.4, 2.4, 'birutua'); W = ('merah', 'oranye', 'kuning', 'hijau')
    for i in range(4):
        x = -3.4+i*1.75; r = .7-.12*i; cyl(r, .5, (x, .1, 1.0), W[i], 'kilap', 'x', bev=.1); box(.5, .6, .4, (x+.25, .1, 0), 'abutua')
        if i < 3: pipal([(x+.5, .1, 1.0), (x+.85, .1, 1.0), (x+.85, .1, 1.9), (x+1.45, .1, 1.9), (x+1.45, .1, 1.0)], .07); box(.55, .5, .5, (x+1.15, .1, 1.65), 'birumuda', 'kilap'); [box(.4, .03, .04, (x+1.15, -.17, 1.75+j*.13), 'biru') for j in range(3)]
    pompa((3.3, .1, 0), .55, 'ungu') ; txt('150 bar', (3.0, -.2, 1.6), .38, 'putih', ext=.03)
@s('4W.08', 'pasir', -30, 15)
def _():
    box(6.6, 2.2, .5, (0, .4, -.5), 'tanah2', 'tanah'); [spin([(r, 0), (r, 4.2)], (x, 2.4, r), c, 'metal', 0, 360, t, r=(90, 0, 0)) for x, r, c, t in ((-2.0, .55, 'besi', .12), (-.3, .8, 'tembaga', .12), (1.9, 1.1, 'besi', .16))]; [cyl(r*.9, 3.8, (x, 2.2, r), '#37A9F0', 'glow', '-y', e=.6) for x, r in ((-2.0, .4), (-.3, .62), (1.9, .88))] if False else None
    tube([(.8, -1.95, 0), (.8, -1.95, 2.2)], .025, 'gelap'); tube([(1.9-1.1, -1.95, 2.5), (1.9+1.1, -1.95, 2.5)], .04, 'merah', lurus=True); [box(.05, .05, .3, (1.9+sx*1.1, -1.95, 2.35), 'merah') for sx in (-1, 1)]; txt('D', (1.9, -1.95, 2.8), .45, 'merah', ext=.03); [panah((x, -2.1, r), (x, -2.9, r), .07, 'biru') for x, r in ((-2.0, .55), (-.3, .8), (1.9, 1.1))]
@s('3W.13', 'langit', -26, 13)
def _():
    strata([(.45, 'tanah'), (.5, 'abutua'), (.75, 'pasir'), (.35, 'coklat'), (.7, 'kuning')], 5.6, 2.0); kepala_sumur((-.6, .1, 0), .5, 'biru'); cyl(.09, 2.5, (-.6, -1.0, -2.5), 'besi', 'metal'); [sph(.15, (-.6+.27*dx, -1.0, -2.55+.2*dz), 'hijau', 'glow', e=.9) for dx in range(-4, 5) for dz in range(3) if abs(dx)+dz*1.2 < 5]; pohon((1.9, .3, 0), .8); rumah((-2.1, .3, 0), .35); [box(1.0, .04, .34, (1.9, -1.0, z), 'putih') for z in ()]
@s('4W.10', 'terakota', -24, 16)
def _():
    R = random.Random(12); [sph(R.uniform(.26, .4), (-2.0+.55*(i % 5)+R.uniform(-.06, .06), -.5+.5*(i//5 % 2), .35+.52*(i//10)+R.uniform(-.04, .04)), 'pasir', 'tanah') for i in range(50)]; [sph(.13, (-1.9+.55*(i % 5)+.27, -.98, .5+.52*(i//5)), 'hijau' if i % 3 else 'biru', 'kilap') for i in range(20)]
    [cyl(.55, .75, (2.0, .1, .02+i*.8), c, 'tanah') for i, c in enumerate(('kuning', 'abutua', 'pasir'))]; R2 = random.Random(2); [sph(.055, (2.0+.5*math.sin(a), .1-.55*math.cos(a), z), 'gelap', 'tanah') for a, z in [(R2.uniform(-1, 1), R2.uniform(.1, 2.2)) for _ in range(26)]]; dial((3.7, 0, 1.3), .75, 20, label='mD')
@s('4W.11', 'arang', -20, 17)
def _():
    with at(-1.4, 0, 0): box(3.6, 1.8, 2.0, (0, 0, 0), 'pasir', 'tanah'); box(1.4, .06, 1.7, (-.8, -.92, .15), 'hijau', 'glow', .03, e=.8); txt('E %', (.95, -.94, 1.0), .6, 'gelap', ext=.02); box(3.6, 1.8, .4, (0, 0, 2.0), 'coklat', 'tanah'); kepala_sumur((-.8, 0, 2.4), .5, 'biru')
    dial((2.4, 0, 1.6), 1.05, 40, label='Mt/th', zona=('hijau', .5, .3)); panah((2.4, -.1, 3.7), (2.4, -.1, 2.95), .08, 'biru')
@s('4W.12', 'teal', -26, 17)
def _():
    strata([(.5, 'tanah'), (.6, 'abutua'), (.9, 'pasir')], 6.0, 2.2); truk((-1.6, .1, 0), .45, 'putih', 'box', 'oranye'); [torus(.4+.4*i, .03, (-.6, -1.12, -.15), 'putih', ax='y', bag=.42, mulai=math.pi*1.04) for i in range(4)]; [(cyl(.05, .4, (x, .1, 0), 'kuning'), sph(.1, (x, .1, .42), 'merah', 'glow')) for x in (.4, 1.0, 1.6)]; cyl(.07, 1.7, (2.4, -1.1, -1.8), 'besi', 'metal'); cyl(.12, .7, (2.4, -.6, 0), 'biru', 'kilap'); box(.5, .4, .35, (2.4, -.6, .65), 'kuning'); sph(.42, (.6, -1.05, -1.65), 'hijau', 'glow', (1.9, .25, .7), e=.8)
    with at(1.0, .3, 2.0): box(.5, .4, .4, (0, 0, 0), 'putih'); [box(.9, .5, .04, (sx*.8, 0, .2), 'biru', 'kilap') for sx in (-1, 1)]; gelombang((0, -.1, -.1), .001) if False else None
@s('3W.15', 'kuning', -20, 17)
def _():
    co2((0, 0, 1.7), 1.0, 0, 0, True); P = ((-2.8, 2.4, 'urea'), (-2.8, .4, 'metanol'), (2.8, 2.4, 'efuel'), (2.8, .4, 'beton'))
    for x, z, t in P: panah((x*.38, 0, 1.7+(z-1.35)*.3), (x*.72, 0, 1.0+(z-.9)*.55+.35), .06, 'gelap')
    with at(-2.8, 0, 2.3): box(1.0, .5, 1.2, (0, 0, 0), 'putih', bev=.14); box(1.02, .52, .3, (0, 0, .5), 'hijau'); txt('UREA', (0, -.28, .65), .24, 'putih')
    with at(-2.8, 0, .1): lathe([(0, 0), (.42, .05), (.42, 1.0), (.16, 1.3), (.16, 1.55), (0, 1.55)], (0, 0, 0), 'biru', 'kilap'); txt('CH₃OH', (0, -.44, .55), .2, 'putih')
    with at(2.8, 0, 2.3): box(.9, .4, 1.1, (0, 0, 0), 'merah', bev=.1); tube([(-.25, 0, 1.1), (-.2, 0, 1.3), (.2, 0, 1.3), (.25, 0, 1.1)], .06, 'merah', 'plastik'); txt('e-fuel', (0, -.22, .55), .22, 'putih')
    with at(2.8, 0, .1): [box(.75, .5, .4, ((i % 2)*.8-.4+(.2 if i > 1 else 0), 0, (i//2)*.43), 'beton') for i in range(4)]
@s('4W.13', 'langit', -18, 17)
def _():
    P = (([('gelap', 0, 0), ('merah', .5, .1), ('merah', -.5, .1)], 'biru'),); box(1.5, 1.2, 1.7, (0, .2, .3), 'oranye', 'kilap', .1); cyl(.4, .5, (0, .2, 2.0), 'abutua'); gerigi((0, -.45, 1.15), .42, 10, .1, 'kuning')
    co2((-2.9, 0, 2.2), .62); [h2((-3.1+i*.75, 0, .9), .62, 30*i) for i in range(3)]; panah((-2.1, 0, 1.9), (-1.0, 0, 1.5), .07, 'gelap'); panah((-1.35, 0, .95), (-.95, 0, 1.0), .07, 'gelap')
    with at(2.6, 0, 2.2, s=.75): sph(.42, (0, 0, 0), 'gelap', 'kilap'); [sph(.24, q, 'putih', 'kilap') for q in ((-.4, -.1, .3), (-.42, 0, -.28), (.05, -.4, -.2))]; sph(.36, (.62, 0, .1), 'merah', 'kilap'); sph(.24, (1.0, 0, .3), 'putih', 'kilap')
    with at(2.7, 0, .8, s=.7): sph(.36, (0, 0, 0), 'merah', 'kilap'); [sph(.24, (x, -.1, -.28), 'putih', 'kilap') for x in (-.36, .36)]
    panah((1.0, 0, 1.5), (1.95, 0, 2.05), .07, 'gelap'); panah((1.0, 0, 1.0), (2.1, 0, .8), .07, 'gelap')
@s('4W.15', 'bata', -18, 16)
def _():
    co2((-2.4, 0, 2.9), .7); box(1.7, 1.2, 1.5, (-2.4, 0, .8), 'abutua', bev=.12); txt('1 ton', (-2.4, -.63, 1.55), .44, 'putih', ext=.02); box(2.2, 1.4, .3, (-2.4, 0, .45), 'besi', 'metal'); box(1.2, 1.0, .45, (-2.4, 0, 0), 'gelap')
    [box(1.5, 1.0, h-.03, (.3, 0, z), c, 'kilap') for h, z, c in ((1.5, 0, 'biru'), (1.0, 1.5, 'oranye'))]; txt('CAPEX', (.3, -.53, .75), .32, 'putih'); txt('OPEX', (.3, -.53, 2.0), .32, 'putih'); koin((2.6, .0, 0), 17, 1.15); koin((3.5, -.4, 0), 9, 1.0); txt('=', (-1.0, 0, 1.3), .8, 'putih', ext=.03) if False else None
@s('5W.11', 'hutan', -18, 15)
def _():
    n = ((1.7, 'Listrik'), (1.3, 'CAPEX'), (.9, 'Steam'), (.6, 'Bunga'), (.35, 'Tarif'))
    for i, (v, t) in enumerate(n): z = 2.7-i*.62; box(v, .5, .46, (v/2, 0, z), 'merah', 'kilap'); box(v*.85, .5, .46, (-v*.85/2, 0, z), 'tosca', 'kilap')
    cyl(.05, 3.3, (0, -.3, 0), 'putih'); co2((-2.9, 0, 2.6), .6); koin((-2.9, 0, 0), 12, 1.0); kalkulator((3.0, 0, .2), 1.0, 'NPV')
@s('3W.17', 'biru', -10, 38)
def _():
    m = nusantara(.17, 'hutan2', 'kuning'); 
    for lo, la in ((104.5, -2.8), (107.8, -5.8), (117.3, .2), (133.0, -2.4)): x, y, z = m(lo, la); cyl(.09, .9, (x, y, z), 'putih'); sph(.24, (x, y, z+.95), 'hijau', 'kilap')
    kertas((2.9, 2.2, .1), .75, 'CCS', 4, warna='merah'); [box(.001, .001, .001, (0, 0, 0), 'putih')]
@s('4W.14', 'krem', -18, 17)
def _():
    laut(8.2, 2.6, (0, 0, .1)); [tiang_bendera((-3.2+i*.0, .9, 0), .01, .01)] if False else None; buku((-2.4, 0, .12), .95, ('biru', 'hijau', 'merah'), ('ISO 27914', 'LONDON', '45Q'), 8); 
    with at(1.8, .2, .1): [cyl(.13, 1.5, (x, y, -.1), 'kuning') for x in (-1.0, 1.0) for y in (-.5, .5)]; box(2.6, 1.5, .2, (0, 0, 1.4), 'abutua'); box(.9, .9, .7, (-.7, 0, 1.6), 'putih'); menara((.6, 0, 1.6), 1.9, 'merah', .7, 0); cyl(.1, 1.4, (.6, -.2, .0), 'besi', 'metal')
    torus(1.9, .035, (1.8, .2, .16), 'merah')
@s('5W.05', 'sage', -20, 34)
def _():
    box(7, 4.2, .16, (0, 0, -.16), 'krem', bev=.05); cyl(.62, .3, (.5, -.1, 0), 'hijau', 'kilap'); tangki((.5, -.1, .3), .38, .7, 'putih')
    for x, y, i in ((-2.6, 1.3, 0), (-2.8, -.2, 1), (-2.2, -1.5, 2), (.2, 1.6, 3)):
        tube([(x, y, .12), ((x+.5)/2, (y-.1)/2+.1, .12), (.5, -.1, .12)], .08, 'biru', 'kilap'); [pabrik, menara_dingin, pabrik, gedung][i]((x, y, 0), *((.42, 'krem', True, 1) if i in (0, 2) else (.42,) if i == 1 else (.8, .7, 3)))
    tube([(.5, -.1, .14), (1.6, -.4, .14), (2.6, -.2, .14)], .14, 'hijau', 'kilap'); cyl(.7, .1, (2.6, -.2, 0), 'biru'); kepala_sumur((2.6, -.2, .1), .6)
@s('5W.13', 'plum', -18, 16)
def _():
    kapal((-1.6, .3, .1), .62, 'biru', 'tangki', 'putih', None, 3); laut(5.0, 1.8, (-1.6, .2, .25)); kertas((2.0, .3, 0), .95, 'SHIP OR PAY', 5, warna='merah', rz=-5); timbangan((3.9, .2, 0), .75, 6) if False else koin((3.6, -.2, 0), 12, .95); orang((1.0, -.7, 0), 'tosca', .8); orang((2.9, -.8, 0), 'oranye', .8)
@s('6W.06', 'teal', -10, 40)
def _():
    m = daratan((92, -13, 152, 27), .14, h=.12, c='hutan2', sorot='360', c2='kuning'); H = m(107, -4)
    for lo, la in ((104, 1.4), (121, 14.5), (101, 14), (114, 22.5), (146, -6) if False else (106.7, 16.5)): x, y, z = m(lo, la); cyl(.13, .12, (x, y, z-.02), 'merah', 'kilap'); d = [(x+(H[0]-x)*t, y+(H[1]-y)*t, z+1.1*4*t*(1-t)*.6+.1) for t in [j/10 for j in range(11)]]; panahk(d, .04, 'oranye')
    lathe([(0, 0), (.32, .7), (.36, .95), (.25, 1.2), (0, 1.3)], H, 'merah', 'kilap'); cyl(.15, .05, (H[0], H[1]-.34, H[2]+.95), 'putih', ax='-y')
@s('5W.12', 'navy', -18, 15)
def _():
    timbangan((-1.2, 0, 0), 1.15, 7, 'emas', lambda: koin((0, 0, .02), 5, .7), lambda: co2((0, 0, .3), .45)); layar(2.7, 1.8, (2.7, .3, 0), lambda w, h: (sumbu(w, h), kurva(lambda x: .15+.55*x+.12*math.sin(11*x), w, h, c='#7CF5B0', R=.035), kurva(lambda x: .12+.25*x, w, h, c='#FFC857', R=.03))); txt('Rp/t', (2.7, -.3, .15), .4, 'putih', ext=.03)
