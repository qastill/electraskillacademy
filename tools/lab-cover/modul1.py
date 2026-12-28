"""Sampul modul Teori: pembangkit, karbon, PLTSa, hidrogen, baterai, otomasi."""
from parts2 import *
from adegan import BG, s, A, papan, dinding, F3, sinus, lonceng, BEBAN
def alas(w, d, c='sage', p=(0, 0, 0)): box(w, d, .14, (p[0], p[1], p[2]-.14), c, bev=.05)

# ═══ Power & Renewable ═══
@s('3G.04', 'bata', -22, 16)
def _():
    alas(7.6, 2.6, 'abu')
    with at(-2.3, -.2, 1.0): spin([(1.0, 0), (.8, .5), (.62, 1.3), (.7, 1.7), (.95, 2.6), (1.0, 3.0)], (-1.4, 0, 0), 'abu', 'metal', 0, 180, .07, r=(0, 90, 0)); rotor((0, 0, 0), .62, 8, 'besi', False, 3.6); [api((-.05, y, -.3), .32, 3) for y in (-.55,)]
    [box(.2, .9, .5, (x, -.1, -.0), 'abutua') for x in (-3.4, -1.2)]
    box(2.0, 1.5, 2.3, (1.0, .1, 0), 'krem', bev=.05); [tube([(.25+i*.3, -.7, .4), (.25+i*.3, -.7, 2.0)], .07, 'tembaga', 'metal') for i in range(6)]; box(.7, 1.1, 2.0, (2.35, .1, 0), 'krem'); cyl(.32, 3.6, (2.35, .1, 1.2), 'abu'); uap((2.35, .1, 4.95), .7, 3); pipal([(-.9, -.1, 1.0), (.1, -.1, 1.0)], .4, 'abu', 'metal'); lathe([(0, 0), (.3, .1), (.3, 1.3), (0, 1.4)], (.35, .1, 2.6), 'biru', r=(0, 90, 0))
@s('3G.07', 'navy', -34, 16)
def _():
    spin([(1.7, 0), (1.7, 1.7)], (0, 0, 1.75), 'biru', 'plastik', -40, 220, .16, r=(90, 0, 0)); spin([(1.52, 0), (1.52, 1.6)], (0, -.05, 1.75), 'besi', 'metal', -40, 220, .3, r=(90, 0, 0))
    for i in range(12):
        a = math.radians(-40+260*i/11); cyl(.09, 2.0, (math.cos(a)*1.32, .15, 1.75+math.sin(a)*1.32), ('merah', 'kuning', 'biru')[i//2 % 3], 'metal', '-y')
    for k in range(4):
        with at(0, -.35, 1.75, ry=45+90*k): box(.42, 1.2, .5, (0, -.4, .38), 'abutua', 'metal'); box(.72, 1.25, .16, (0, -.4, .84), 'abu', 'metal'); [torus(.0, .05, (0, 0, 0), 'tembaga') if False else box(.62, 1.3, .06, (0, -.4, .42+j*.1), 'tembaga', 'metal') for j in range(4)]
    cyl(.38, 1.7, (0, .3, 1.75), 'gelap', 'metal', '-y'); cyl(.16, 2.6, (0, .3, 1.75), 'besi', 'metal', '-y'); box(3.0, 1.6, .16, (0, -.8, 0), 'biru')
# ═══ Karbon ═══
@s('4K.04', 'sage', -20, 18)
def _():
    alas(7, 2.4, 'krem'); garis = tube([(-3.2, -.3, 1.0), (-1.6, -.3, 1.5), (0, -.3, 2.0), (1.6, -.3, 2.6), (3.2, -.3, 3.2)], .06, 'merah', 'plastik')
    for i, (a, b) in enumerate(((1.0, 1.0), (1.45, 1.2), (1.9, 1.15), (2.45, .95), (3.0, .7))): x = -2.8+i*1.35; box(.8, .7, b, (x, .1, 0), 'abutua', 'kilap'); (box(.8, .7, a-b-.03, (x, .1, b+.03), 'daun', 'kilap') if a-b > .1 else None)
    pohon((3.1, -.9, 0), .8); awan((-2.4, .1, 2.6), .6, 'abutua'); txt('CO₂', (-2.4, -.35, 2.62), .34, 'putih'); panah((2.6, -.75, 2.7), (2.6, -.75, 1.0), .06, 'hijau')
@s('5K.13', 'biru', -20, 14)
def _():
    bumi((-1.2, 0, 1.7), 1.6, 105, 6); pohon((1.6, .2, 0), 1.1); kertas((2.3, -.5, 0), .95, 'REGISTRY', 5, warna='hijau', rz=-8); medali((3.1, -.75, 1.0), .5); alas(6.6, 2.6, 'hutan2')
    [tube([(-1.2+1.95*math.cos(a), -1.95*math.sin(a)*.5, 1.7+math.sin(a)*.2) for a in [math.pi*.1+j*math.pi*.9/20 for j in range(21)]], .035, 'kuning')]
# ═══ PLTSa / WtE ═══
@s('5N.04', 'langit', -24, 15)
def _():
    alas(6.4, 2.6, 'abu'); cyl(.75, 4.2, (-1.4, .2, 0), 'putih', R2=.5); [cyl(.66-.05*i, .5, (-1.4, .2, 2.2+i*.9), 'merah') for i in range(2)]; uap((-1.4, .2, 4.4), .8, 3); torus(.85, .05, (-1.4, .2, 1.7), 'kuning')
    box(.5, .5, .4, (-.6, -.05, 1.75), 'gelap'); tube([(-.4, -.1, 1.9), (.4, -.3, 1.7), (.7, -.3, .9)], .05, 'oranye'); layar(2.6, 1.9, (1.6, 0, 0), lambda w, h: [(txt(t, (-.55, 0, h-.3-i*.42), .24, '#FFFFFF', k='glow', e=1.4), batang([v], .9, .36, c, .05)) if False else (txt(t, (-.7, 0, h-.32-i*.42), .24, '#FFFFFF', k='glow', e=1.4), box(1.3*v, .02, .16, (.55-(1.3-1.3*v)/2, 0, h-.4-i*.42), c, 'glow', .01, e=1.6)) for i, (t, v, c) in enumerate((('SO₂', .5, '#7CF5B0'), ('NOx', .8, '#FFC857'), ('CO', .35, '#7CF5B0'), ('PM', .6, '#4FD6FF')))])
@s('5N.06', 'zaitun', -22, 17)
def _(): pabrik((-1.5, .4, 0), 1.0, 'krem', True, 2); klip((1.7, -.3, 0), .95, 5, judul='AUDIT'); kaca_pembesar((-.2, -1.3, .1), .75, 20); pohon((-3.6, -.5, 0), .8); alas(8, 3.4, 'sage')
@s('6N.03', 'hutan', -24, 18)
def _():
    alas(6.8, 2.8, 'abu'); truk((-1.2, -.2, .1), .95, 'hijau', 'box', 'daun'); box(5.6, 1.6, .1, (-1.0, -.2, 0), 'abutua'); poly([(-.3, .1), (.3, .1), (.42, .55), (-.42, .55)], .05, (-1.75, -.93, .85), 'putih')
    koin((2.2, -.2, 0), 9, 1.1); koin((3.05, -.5, 0), 5, 1.0); koin((2.7, .5, 0), 13, 1.0); gedung_negara((1.6, 2.2, 0), .6)
@s('6N.01', 'terakota', -20, 16)
def _(): gedung_negara((-1.6, .5, 0), .95); buku((2.0, -.6, 0), .9, ('hijau', 'krem', 'biru'), ('PSEL', 'PLTSa', 'PERPRES'), -8); [box(.34, .3, .5, (1.6+i*.42, -.9, 1.2), c, bev=.05) for i, c in enumerate(('hijau', 'kuning', 'biru'))]; petir((2.0, -1.12, 2.35), .9, 'kuning', .1); alas(8, 3.6, 'pasir')
@s('6N.05', 'plum', -18, 17)
def _():
    P = (('BOT', 'tosca', -2.6), ('EPC', 'oranye', -.9), ('O&M', 'biru', .8), ('PPA', 'hijau', 2.5))
    for i, (t, c, x) in enumerate(P):
        blok((x, 0, .35*i), 1.35, .95, t, c, .8, .42)
        if i: tube([(x-1.0, -.1, .35*i+.35), (x-.72, -.1, .35*i+.45)], .09, 'emas', 'metal')
        box(1.35, .8, max(.35*i, .02), (x, 0, 0), 'abutua')
    kertas((-1.7, .9, .6), .85, 'KONTRAK', 5, warna='merah'); pabrik((1.4, 1.6, .6), .8, 'krem', True, 1)
@s('6N.02', 'mint', -22, 17)
def _(): kertas((-1.8, 0, 0), 1.05, 'AMDAL', 6, warna='hijau', rz=8, angka=False); cap((.3, -.7, 0), 1.0); pabrik((2.6, .5, 0), .85, 'krem', False, 1); pohon((1.1, .7, 0), 1.1); alas(7.4, 3, 'sage')
# ═══ Hidrogen ═══
@s('3O.08', 'langit', -22, 15)
def _():
    alas(7.6, 2.6, 'abu'); [tabung((-3.0+i*.75, -.1+(i % 2)*.5, 0), 'merah', .85, 'H₂', 2.8, .42) for i in range(3)]
    sph(1.15, (.5, .1, 1.5), 'putih', 'kilap'); [cyl(.08, 1.2, (.5+.8*math.cos(a), .1+.8*math.sin(a), 0), 'abutua') for a in (.6, 2.5, 3.8, 5.6)]; txt('LH₂', (.5, -1.08, 1.5), .5, 'biru')
    with at(2.9, 0, .1): [[box(.32, .32, .32, (-.5+i*.5, -.3+j*.5, k*.5), ('ungu' if (i+j+k) % 2 else 'abu'), 'metal') for i in range(3) for j in range(2)] for k in range(3)]; [sph(.1, (-.25+i*.5, -.45, .4+k*.5), 'putih', 'kilap') for i in range(2) for k in range(2)]
@s('3O.11', 'teal', -34, 20)
def _():
    L = (('abu', 1.0), ('gelap', .8), ('#F2E9B8', .9), ('gelap', .8), ('abu', 1.0))
    for i, (c, sc) in enumerate(L):
        x = -1.6+i*.8; box(.16, 2.2*sc, 2.2*sc, (x, 0, 1.4-1.1*sc), c, 'kilap')
    [tube([(-1.7, -.7+j*.35, .5), (-1.7, -.7+j*.35, 2.3)], .04, 'abutua') for j in range(5)]
    [sph(.17, (-3.1+i*.4, -.5+.3*(i % 2), 1.9), 'putih', 'kilap') for i in range(3)]; [sph(.2, (3.1-i*.45, -.5+.3*(i % 2), 1.9), 'merah', 'kilap') for i in range(3)]; panah((-3.4, -.2, 1.3), (-2.0, -.2, 1.3), .07, 'hijau'); panah((3.4, -.2, 1.3), (2.0, -.2, 1.3), .07, 'merah')
    tube([(-1.6, 0, 2.5), (-1.4, 0, 3.3), (0, 0, 3.55), (1.4, 0, 3.3), (1.6, 0, 2.5)], .05, 'kuning'); bohlam((0, 0, 3.5), True, .6)
@s('3O.04', 'pasir', -22, 15)
def _():
    alas(7.6, 2.6, 'abu'); box(1.7, 1.4, 2.0, (-2.4, 0, .5), 'karat'); [tube([(-3.0+i*.3, -.72, .7), (-3.0+i*.3, -.72, 2.35)], .06, 'oranye', 'glow', e=1.4) for i in range(5)]; [box(.12, .12, .5, (x, y, 0), 'gelap') for x in (-3.1, -1.7) for y in (-.5, .5)]; cyl(.2, 1.6, (-2.4, .2, 2.4), 'abutua')
    kolom((-.4, .1, 0), .42, 2.9); kolom((.7, .1, 0), .36, 2.3); pipal([(-1.5, 0, 1.6), (-.8, 0, 1.6)], .1); pipal([(0, 0, 2.2), (.4, 0, 2.2)], .1); tangki((2.1, .1, 0), .55, 1.6, 'biru', 'H₂', lc='putih'); pipal([(1.0, 0, 1.0), (1.6, 0, 1.0)], .1, 'biru', 'plastik')
    panah((3.2, -.3, 2.4), (3.2, -.3, .35), .08, 'gelap'); co2((3.2, -.3, 2.75), .5); 
@s('3O.09', 'biru', -24, 30)
def _():
    laut(8, 2.4, (0, 1.9, 0)); kapal((-.2, 1.8, -.05), 1.0, 'putih', 'silinder', 'tosca', 'H₂'); alas(8, 2.4, 'abu', (0, -.9, .1)); truk((-1.6, -.9, .1), .8, 'merah', 'tabung', 'putih'); pipal([(1.2, -.9, .1), (1.2, -.9, .7), (3.6, -.9, .7)], .19, 'kuning', 'kilap'); katup((2.4, -.9, .7), .8)
@s('4O.05', 'hutan', -26, 18)
def _():
    alas(6.8, 3, 'abu'); box(1.9, 1.2, 1.4, (0, 0, .3), 'gelap'); [box(.09, 1.24, 1.3, (-.8+i*.2, 0, .35), 'tosca' if i % 2 else 'besi', 'metal') for i in range(9)]; tabung((-2.7, .3, 0), 'merah', .85, 'H₂', 2.6, .45); pipal([(-2.3, .1, 1.7), (-1.0, .1, 1.4)], .07, 'merah', 'kilap')
    kipas((2.5, .3, 1.5), .75); box(1.7, .35, 1.8, (2.5, .55, .6), 'abu'); pompa((1.4, -1.1, 0), .5, 'biru'); pipal([(1.0, -.4, .7), (1.5, -.6, .9), (2.3, .2, .8)], .06, 'biru', 'kilap'); inverter((-.8, -1.1, .05), .55, 'DC/AC'); 
@s('6O.03', 'mint', -20, 15)
def _(): tabung((-1.9, .1, 0), 'putih', 1.2, 'H₂', 2.6, .6); kertas((.9, 0, 0), 1.05, 'GUARANTEE', 5, warna='hijau', angka=False, rz=-5); medali((1.7, -.35, 1.15), .7, 'emas'); kincir((3.0, .8, 0), 3.0, .95); alas(7, 2.8, 'sage')
# ═══ Baterai & BESS ═══
@s('3P.02', 'navy', -24, 19)
def _():
    sel18650((-2.9, 0, 0), 'tosca', 1.1); panah((-2.2, 0, .8), (-1.65, 0, .8), .06, 'kuning')
    [sel18650((-1.1+i*.55, -.3+j*.6, .1), 'tosca', .8) for i in range(3) for j in range(2)]; box(1.8, 1.4, .1, (-.55, 0, 0), 'gelap'); panah((.65, 0, .8), (1.2, 0, .8), .06, 'kuning')
    box(2.4, 1.6, .5, (2.8, 0, 0), 'gelap'); [[sel18650((1.9+i*.36, -.5+j*.5, .3), 'tosca', .62, .27) for i in range(6)] for j in range(3)]; box(2.4, .08, 1.3, (2.8, .8, 0), 'gelap')
@s('3P.04', 'plum', -20, 17)
def _():
    alas(8.2, 2.2, 'abu'); sel18650((-3.4, 0, 0), 'biru', 1.2); txt('NMC', (-3.4, -.42, 1.0), .24, 'putih'); box(1.1, .5, 1.7, (-2.0, 0, 0), 'hijau', 'kilap', .06); txt('LFP', (-2.0, -.27, .9), .36, 'putih'); [cyl(.09, .12, (x, 0, 1.7), 'besi', 'metal') for x in (-2.3, -1.7)]
    box(1.7, .95, 1.1, (-.2, 0, 0), 'gelap'); txt('Pb', (-.2, -.5, .55), .5, 'putih'); [cyl(.11, .22, (x, 0, 1.1), c) for x, c in ((-.75, 'merah'), (.35, 'hitam'))]; tangki((1.5, .1, 0), .48, 1.7, 'oranye', 'V⁴⁺', lc='putih'); tangki((3.3, .1, 0), .48, 1.7, 'ungu', 'V³⁺', lc='putih'); box(.5, .7, 1.0, (2.4, 0, .3), 'besi', 'metal'); pipal([(1.9, 0, .6), (2.2, 0, .6)], .06); pipal([(2.6, 0, .6), (2.9, 0, .6)], .06)
@s('3P.16', 'arang', -24, 18)
def _():
    box(4.6, 1.8, .2, (0, 0, -.2), 'abutua'); [[sel18650((-1.8+i*.72, -.45+j*.8, 0), ('merah' if i == 2 else 'oranye' if i in (1, 3) else 'tosca'), 1, .32, 1.5) for i in range(6)] for j in range(2)]; api((-.36, -.45, 1.5), 1.15); termometer((2.9, 0, -.2), .92, 1.05)
@s('3P.07', 'hutan', -24, 20)
def _():
    alas(7.6, 3.2, 'sage'); kontainer((-2.0, .5, 0), 2.6, 1.7, 1.3, strip='hijau', pintu=3); inverter((.6, .5, .15), .75, 'PCS'); trafo((2.6, .4, 0), 'abu', .8); [tube([(a, -.1, .3), ((a+b)/2, -.4, .12), (b, -.1, .3)], .06, 'oranye') for a, b in ((-.7, .2), (1.1, 1.8))]
    layar(1.3, .8, (-1.4, -1.0, 0), g_batang([.4, .7, .9, .6]), True); txt('EMS', (-1.4, -1.25, .3), .22, 'gelap'); pcb(1.2, .7, (1.2, -1.0, .15), 'biru'); chip((1.2, -1.0, .22), .5, .4, 4, 'BMS', .8); 
@s('3P.08', 'teal', -26, 32)
def _():
    pcb(3.4, 2.2, (1.2, 0, 0), 'hijautua'); chip((1.3, .1, .1), 1.1, 1.1, 6, 'BMS'); [resistor((.2, .7-i*.35, .1), .4) for i in range(3)]; elko((2.5, .6, .1), .5, 'birutua', .8, '')
    [(sel18650((-2.4, .9-i*.62, .0), 'oranye', .9, .3, 1.4), tube([(-2.1, .9-i*.62, 1.3), (-1.3, .7-i*.45, .9), (-.5, .6-i*.38, .12)], .035, ('merah', 'kuning', 'biru', 'hitam')[i])) for i in range(4)]
@s('3P.17', 'kuning', -24, 18)
def _():
    alas(7, 3, 'abu'); truk((-1.0, .5, 0), .85, 'biru', 'box', 'putih'); [awas((-2.2, -.05, .75), .45, '!', 'oranye')]; box(1.3, 1.0, .9, (1.9, -.5, .12), 'pasir'); box(1.4, 1.1, .12, (1.9, -.5, 0), 'coklat'); [sel18650((1.5+i*.4, -.5, .9), 'tosca', .55) for i in range(3)]; orang((3.1, -.4, 0), 'oranye', .95, 'putih')
@s('4P.16', 'krem', -22, 17)
def _(): kontainer((-1.4, .5, 0), 3.4, 2.0, 1.5, strip='tosca', pintu=3); multimeter((1.4, -.5, 0), '51.2', .8, 'V=', False); klip((2.9, .1, 0), .8, 5, judul='UJI'); tube([(1.15, -.8, .3), (.5, -1.2, .05), (-.4, -.9, .1), (-.7, -.4, .8)], .045, 'merah'); alas(7.6, 3.2, 'abu')
@s('3P.03', 'biru', -16, 13)
def _():
    with at(-1.7, 0, 0): box(2.0, .9, 3.0, (0, 0, 0), 'gelap', bev=.12); box(.7, .5, .22, (0, 0, 3.0), 'besi', 'metal'); [box(1.7, .06, .52, (0, -.45, .2+i*.66), '#38D27A' if i < 3 else 'abutua', 'glow' if i < 3 else 'plastik', .04, e=1.5) for i in range(4)]
    dial((1.7, 0, 2.2), .95, 40, label='C-rate', zona=('hijau', .3, .4)); txt('SoC 72%', (1.7, -.1, .75), .42, 'putih', ext=.03); txt('SoH 94%', (1.7, -.1, .2), .42, 'kuning', ext=.03)
@s('3P.12', 'lilac', -20, 16)
def _(): baterai((-2.4, .2, 0), .95, 'ungu'); kwh((0, 0, 0), '1240.5', .85); layar(2.4, 1.6, (2.5, .2, 0), g_kurva(lambda x: .2+.6*abs(math.sin(x*5)), lambda x: .7-.4*x, warna=('#7CF5B0', '#FFC857'))); kabel((-1.4, -.2, .8), (-.4, -.4, .3), 'merah', .05, .4); kabel((.5, -.4, .3), (1.6, 0, .7), 'biru', .05, .4)
@s('4P.02', 'arang', -20, 16)
def _():
    layar(3.6, 2.3, (-.9, .3, 0), lambda w, h: (sumbu(w, h), kurva(lambda x: .9-.75*x+.06*math.sin(24*x), w, h, c='#FF8F6B', R=.02), kurva(lambda x: .88-.75*x, w, h, c='#7CF5B0', R=.035))); chip((2.4, -.5, 0), 1.3, 1.3, 6, 'KF'); baterai((2.4, .8, 0), .75, 'tosca', 'SoC', 3); tube([(1.6, -.4, .2), (.9, -.7, .1), (.3, -.2, .4)], .04, 'kuning')
@s('3P.10', 'langit', -26, 17)
def _():
    kontainer((0, 0, 0), 4.8, 2.2, 1.7, strip='merah', pintu=3); [kipas((x, 0, 2.7), .4, face='z') for x in (-1.6, -.5)]; [box(.95, .95, .35, (x, 0, 2.3), 'abu') for x in (-1.6, -.5)]; [cyl(.2, 1.15, (2.9+i*.45, -.3, .0), 'merah', 'kilap', bev=.08) for i in range(2)]; [cyl(.06, .2, (2.9+i*.45, -.3, 1.12), 'gelap') for i in range(2)]; pipal([(2.9, -.3, 1.35), (3.35, -.3, 1.35), (3.35, -.3, 2.6), (1.2, -.3, 2.6)], .05, 'merah', 'kilap'); alas(8, 2.8, 'abu')
@s('3P.15', 'terakota', -18, 15)
def _():
    baterai((-.0, .4, 0), 1.1, 'kuning'); [awas(p, .72, '', c) for p, c in (((-2.6, -.1, 0), 'kuning'), ((2.5, -.1, 0), 'kuning'), ((0, .4, 2.0), 'kuning'))]; petir((-2.6, -.26, .45), .75, 'gelap', .03); 
    with at(2.5, -.24, .22, s=.42): api((0, 0, 0), .8, 1.6)
    with at(0, .22, 2.25, s=.4): lathe([(0, 0), (.42, .1), (.5, .3), (.18, .7), (.16, 1.1), (.22, 1.15)], (0, 0, 0), 'ungu', 'kilap')
    [box(.5, .35, .75, (-1.0+i*.65, -1.3, 0), 'oranye', 'karet', .15) for i in range(2)]; helm((1.3, -1.25, 0), 'putih', .7)
@s('3P.06', 'pasir', -18, 15)
def _():
    baterai((2.6, .1, 0), .9, 'hijau'); layar(3.8, 2.4, (-1.0, .2, 0), lambda w, h: (sumbu(w, h), kurva(lambda x: .28+.42*x+.22*x**8-.18*math.exp(-14*x), w, h, c='#7CF5B0', R=.035), kurva(lambda x: .82-.34*x-.42*x**9-.05, w, h, c='#FF8F6B', R=.035))); [panahk([(2.6+1.35*math.cos(a), -.3, 1.0+1.35*math.sin(a)) for a in [a0+j*.22 for j in range(9)]], .06, c) for a0, c in ((2.4, 'hijau'), (5.6, 'oranye'))]
@s('4P.04', 'mint', -20, 17)
def _(): kontainer((-1.5, .3, 0), 2.8, 1.8, 1.4, strip='oranye', pintu=2); [box(.14, .1, .06, (0, 0, 0), 'gelap')]; tube([(-3.0, -.8, .1), (0, -.8, .1)], .05, 'gelap', lurus=True); [box(.05, .05, .4, (x, -.8, -.1), 'gelap') for x in (-3.0, 0)]; txt('kWh', (-1.5, -.85, -.32), .4, 'gelap', ext=.02); kalkulator((1.6, -.2, 0), 1.15, '2 MWh'); txt('kW', (3.2, 0, 1.2), .7, 'karat', ext=.05); petir((3.2, 0, 2.2), 1.1, 'kuning')
@s('4P.07', 'bata', -20, 18)
def _():
    V = (('100', 3.0, 'hijau'), ('PCS', 2.8, 'tosca'), ('Trafo', 2.65, 'biru'), ('HVAC', 2.35, 'ungu'), ('87%', 2.1, 'kuning'))
    for i, (t, h, c) in enumerate(V): x = -2.8+i*1.4; box(.95, .7, h, (x, 0, 0), c, 'kilap'); txt(t, (x, -.38, .35), .28, 'putih' if c != 'kuning' else 'gelap'); (box(.95, .7, V[i-1][1]-h-.02, (x, 0, h+.02), 'merah', 'glow', e=.8) if i else None)
    tube([(-3.2, -.45, 3.2), (0, -.45, 2.85), (3.1, -.45, 2.25)], .04, 'putih', 'plastik')
@s('3P.13', 'navy', -20, 17)
def _():
    n = 14; B = [.8, .75, .8, .95, 1.1, 1.3, 1.2, 1.4, 1.7, 2.4, 2.8, 2.5, 1.6, 1.0]
    for i, v in enumerate(B): box(.36, .5, min(v, 1.75), (-3.2+i*.44, .3, 0), 'biru', 'kilap'); (box(.36, .5, v-1.77, (-3.2+i*.44, .3, 1.77), 'hijau', 'glow', e=1.0) if v > 1.75 else None); (box(.36, .5, .3, (-3.2+i*.44, .3, v+.02), 'kuning', 'kilap') if i < 3 else None)
    tube([(-3.5, 0, 1.78), (2.8, 0, 1.78)], .035, 'merah', 'glow', e=1.6); baterai((-1.6, -1.1, 0), .7, 'hijau'); rumah((2.6, -1.1, 0), .55); tube([(-.9, -1.3, .3), (.6, -1.5, .05), (1.8, -1.2, .3)], .05, 'kuning')
@s('4P.09', 'biru', -18, 15)
def _():
    dial((0, 0, 1.75), 1.45, 0, label='50 Hz', zona=('hijau', 1.15, .13)); gerigi((-2.7, .2, 1.4), 1.0, 14, .35, 'oranye', lubang='gelap'); txt('f', (-2.7, -.1, 1.4), .7, 'putih'); gerigi((2.7, .2, 1.4), 1.0, 14, .35, 'tosca', a0=.2); txt('V', (2.7, -.1, 1.4), .7, 'putih')
@s('5P.01', 'plum', -20, 16)
def _():
    for i, h in enumerate((1.0, .86, .7, .5)): 
        with at(-2.9+i*1.1, 0, 0): box(.85, .6, 2.0, (0, 0, 0), 'gelap', bev=.07); box(.35, .3, .16, (0, 0, 2.0), 'besi', 'metal'); box(.68, .05, 1.75*h, (0, -.3, .12), ('#38D27A', '#A6D23A', '#F2B632', '#E8562C')[i], 'glow', .03, e=1.4)
    layar(2.4, 1.7, (2.6, .2, 0), g_kurva(lambda x: .92-.32*x-.4*x**5, warna=('#FFC857',), R=.04)); jam((.3, -.7, .55), .5, 10, 10) if False else None
@s('5P.02', 'zaitun', -20, 17)
def _(): baterai((-2.5, .1, 0), .95, 'hijau', '92%'); [cyl(.32, .16, (-.5+i*1.0, -.05, 1.0), 'gelap', ax='-y') for i in range(0)]; layar(2.7, 1.9, (.5, .3, 0), lambda w, h: (sumbu(w, h), kurva(lambda x: 1.6*(x-.55)**2+.2, w, h, c='#7CF5B0', R=.04), sph(.09, (.12, -.05, .53), '#FF6B6B', 'glow', e=3))); [box(.22, .3, 1.7, (2.5+i*.6, 0, .2), 'abutua') for i in range(3)]; [box(.48, .4, .26, (2.5+i*.6, -.05, .5+[.9, .3, .6][i]), c, 'kilap') for i, c in enumerate(('merah', 'kuning', 'tosca'))]
@s('4P.08', 'abu', -20, 16)
def _():
    inverter((-2.5, .1, 0), 1.0, 'GFL', 'putih'); inverter((2.5, .1, 0), 1.0, 'GFM', 'birumuda'); orang((-.75, -.5, 0), 'biru', .8); orang((.2, -.5, 0), 'oranye', 1.15); tube([(1.0+i*.05, -.2, .4+.22*math.sin(i*.8)) for i in range(16)], .035, 'merah', 'plastik'); 
    [tube([(-3.3+i*.066*1.0, -.7, 2.75+.22*math.sin(i*.35)) for i in range(100)], .035, 'karat', 'plastik')]
@s('4P.10', 'teal', -16, 14)
def _():
    layar(4.4, 2.6, (-.8, .3, 0), lambda w, h: (sumbu(w, h), kurva(lambda x: .85 if x < .25 else (.1 if x < .4 else min(.85, .1+(x-.4)*1.6)), w, h, c='#FF6B6B', R=.04), kurva(lambda x: .85-.55*math.exp(-((x-.34)/.08)**2), w, h, c='#7CF5B0', R=.035))); perisai((2.8, -.1, 1.45), 1.0, 'biru', 'putih', None); txt('GRID\nCODE', (2.8, -.24, 1.5), .4, 'putih')
@s('3P.18', 'krem', -20, 16)
def _(): buku((-1.6, .2, 0), 1.15, ('merah', 'biru', 'hijau'), ('NFPA 855', 'IEC 62619', 'K3'), 10); baterai((-1.6, .2, 1.45), .62, 'hijau', '', 4); perisai((1.7, 0, 1.35), 1.1, 'hijau')
@s('5P.04', 'bata', -28, 24)
def _():
    for i in range(6):
        c = ('#FF3B1F', '#FF6A1F', '#FFA31F', 'kuning', 'tosca', 'tosca')[i]; box(.42, 1.6, 1.5, (-2.0+i*.62, 0, 0), c, 'glow' if i < 3 else 'kilap', .05, e=1.8-.5*i if i < 3 else 1); [box(.1, .2, .1, (-2.0+i*.62, y, 1.5), 'besi', 'metal') for y in (-.5, .5)]
    api((-2.0, 0, 1.55), .85); [panah((-1.6+i*.62, -1.0, .6), (-1.15+i*.62, -1.0, .6), .05, 'putih') for i in range(4)]; layar(1.9, 1.4, (3.1, .5, 0), g_kurva(lambda x: .12+.75/(1+math.exp(-14*(x-.6))), warna=('#FF6B6B',), R=.04)); box(4.6, 2.0, .12, (-.45, 0, -.12), 'gelap')
@s('5P.05', 'langit', -24, 17)
def _():
    kontainer((-.3, .2, 0), 4.2, 2.1, 1.7, strip='oranye', pintu=3, logo=False); [cyl(.26, .8, (x, .2, 2.4), 'abutua') for x in (-1.6,)]; uap((-1.6, .2, 3.3), .7, 4, 'abu'); pipal([(-2.2, -.9, 2.75), (1.8, -.9, 2.75)], .06, 'merah', 'kilap'); [(cyl(.05, .15, (x, -.9, 2.55), 'emas', 'metal'), [tube([(x, -.9, 2.5), (x+d, -.95, 1.9)], .015, 'birumuda', 'kilap') for d in (-.25, -.1, .1, .25)]) for x in (-1.6, -.2, 1.2)]
    with at(2.75, -.4, 0): cyl(.36, 1.9, (0, 0, 0), 'merah', 'kilap', bev=.12); cyl(.1, .3, (0, 0, 1.9), 'besi', 'metal'); dial((0, -.38, 1.2), .16, 30)
    alas(7.4, 2.8, 'abu')
@s('4P.14', 'hutan', -20, 17)
def _():
    for i, (h, c, t) in enumerate(((.8, 'biru', 'Arbitrase'), (.7, 'tosca', 'Frekuensi'), (.6, 'oranye', 'Kapasitas'), (.45, 'ungu', 'Backup'))): z = sum((.8, .7, .6, .45)[:i])+.03*i; box(2.4, 1.2, h, (.6, 0, z), c, 'kilap', .06); txt(t, (.6, -.63, z+h/2), .3, 'putih')
    baterai((-2.2, 0, 0), .95, 'hijau'); koin((2.8, -.2, 0), 14, 1.1); koin((3.3, -.9, 0), 6, .95); 
@s('4P.13', 'arang', -24, 18)
def _():
    alas(7.4, 3, 'abutua'); gedung((-2.6, .3, 0), 1.3, 1.1, 5, 1, 'birutua', nyala=.0); gedung((2.5, .3, 0), 1.3, 1.1, 5, 1, 'biru', nyala=1); kontainer((0, -.2, 0), 2.0, 1.3, 1.1, strip='hijau', pintu=2); [tube([(.9, -.5, .5), (1.4, -.7, .1), (1.9, -.4, .5)], .07, 'kuning', 'glow', e=1.5)]; tube([(-.9, -.5, .4), (-1.3, -.7, .06), (-1.5, -.6, .06)], .07, 'gelap'); silang((-1.75, -.7, .35), .5); torus(1.0, .04, (0, -.2, 2.3), 'kuning', bag=1) if False else petir((0, -.3, 2.4), 1.2, 'kuning')
@s('6P.02', 'kuning', -20, 16)
def _():
    with at(-1.4, .2, 0): box(3.4, 1.2, 1.0, (0, 0, 0), 'coklat'); [poly([(-.34, 0), (.34, 0), (.34, .5), (0, .3), (-.34, .5)] if False else [(-.34, 0), (.34, 0), (.34, .6), (-.34, .6)], 1.7, (-1.36+i*.68, -.1, 2.4), 'merah' if i % 2 else 'putih') for i in range(5)]; [cyl(.06, 2.5, (x, -.75, 0), 'coklat') for x in (-1.6, 1.6)]; [baterai((-1.0+i*1.0, -.1, 1.0), .42, c, '', 4) for i, c in enumerate(('hijau', 'biru', 'oranye'))]
    layar(2.0, 1.5, (2.0, .3, 0), g_kurva(lambda x: .3+.25*math.sin(9*x)+.35*x, warna=('#7CF5B0',), R=.04)); koin((1.7, -.9, 0), 6, .8); koin((2.6, -.9, 0), 9, .8)
@s('5P.10', 'sage', -26, 19)
def _():
    alas(7.8, 3.6, 'abu'); [kontainer((-2.2+i*1.9, .7+0*i, 0), 1.6, 1.3, 1.2, strip='tosca', pintu=2, logo=False) for i in range(3)]; [kontainer((-2.2+i*1.9, -.9, 0), 1.6, 1.3, 1.2, strip='tosca', pintu=2, logo=False) for i in range(2)]; orang((1.6, -1.1, 0), 'oranye', .9, 'kuning'); klip((2.6, -1.2, 0), .55, 4); trafo((3.2, .6, 0), 'hijau', .6)
@s('6P.05', 'lilac', -20, 17)
def _():
    baterai((0, .5, 0), 1.0, 'ungu'); [orang((x, -.4, 0), c, 1.0, t) for x, c, t in ((-2.2, 'biru', None), (2.2, 'oranye', 'kuning'))]; tube([(-1.8, -.6, 1.0), (-.9, -.9, .9), (0, -1.0, .95), (.9, -.9, .9), (1.8, -.6, 1.0)], .11, 'pasir', 'plastik'); kertas((0, .9, 1.6), .7, 'PPA', 4, warna='ungu')
@s('5P.12', 'pasir', -24, 19)
def _():
    rak((-1.3, .3, 0), 1, 5, 'putih', ('hijau',), 3.0, 1.9); box(1.6, 1.1, .5, (.9, -.7, .75), 'tosca', 'kilap'); txt('BARU', (.9, -1.27, 1.0), .28, 'putih'); panah((.3, -.75, 1.0), (-.35, -.75, 1.0), .09, 'hijau') if False else panah((1.0, -.5, 2.2), (-.1, -.5, 2.2), .09, 'hijau'); box(1.3, 1.1, .7, (.9, -.7, 0), 'abutua'); orang((2.6, -.3, 0), 'biru', 1.15, 'putih'); box(1.5, .9, .45, (3.9, .2, 0), 'karat')
@s('6P.10', 'hutan', -20, 17)
def _():
    for i, c in enumerate(('daun', 'tosca', 'hijau')):
        a0 = math.pi/2-i*2*math.pi/3-.25; panahk([(1.75*math.cos(a0-t*1.45), 0, 1.9+1.75*math.sin(a0-t*1.45)) for t in [j/12 for j in range(13)]], .16, c)
    sel18650((-.35, 0, 1.15), 'kuning', .9); sel18650((.35, 0, 1.15), 'kuning', .9); [box(.5, .5, .5, (2.8+(i % 2)*.55, -.2+.0*i, (i//2)*.52), c, 'metal') for i, c in enumerate(('tembaga', 'besi', 'emas'))]; txt('Li', (3.05, -.47, .8) if False else (2.8, -.47, .77), .26, 'putih')
@s('6P.11', 'terakota', -22, 17)
def _(): mobil((-2.2, .3, 0), 'putih', 1.0); panahk([(-1.6, -.6, 1.9), (-.6, -.6, 2.6), (.6, -.6, 2.5), (1.3, -.6, 1.9)], .08, 'kuning'); baterai((-.2, -.7, 0), .72, 'hijau', '78%', 3); rumah((2.5, .3, 0), .95); pv((2.1, -.35, 1.8), 3, 2, .32, 34, False); alas(8, 3, 'pasir')
# ═══ Otomasi ═══
@s('3Q.10', 'navy', -18, 15)
def _(): termometer((-2.8, 0, 0), .6, .95); dial((-1.0, 0, 1.6), .95, 40, label='bar'); cyl(.12, .6, (-1.0, .1, 0), 'emas', 'metal'); box(1.2, .9, .9, (.95, 0, .9), 'biru', 'kilap', .2); cyl(.55, .3, (.95, -.4, 1.35), 'biru', 'kilap', '-y'); cyl(.45, .03, (.95, -.7, 1.35), 'layar', ax='-y'); txt('12.0', (.95, -.75, 1.35), .28, '#7CF5B0', k='glow', e=1.6); cyl(.2, .9, (.95, 0, 0), 'besi', 'metal'); tube([(1.5, -.1, 1.2), (2.2, -.4, .8), (2.8, -.2, 1.3)], .06, 'kuning'); txt('4–20\nmA', (3.3, -.1, 1.7), .55, 'kuning', ext=.04)
@s('3Q.17', 'kuning', -22, 16)
def _():
    with at(-1.3, .3, 0): panel(2.4, 3.2, .8, 'abu'); kontaktor((-.55, -.05, 1.7), 'K1', s=.8); mcb((.5, .0, 1.7), 1, False, 'OFF'); plc((-.65, .0, .45), 2, .45, False)
    gembok((1.9, -.9, 0), 'merah', .62, None); orang((3.0, .1, 0), 'oranye', 1.35, 'putih'); [box(.35, .3, .55, (1.0+i*.42, -1.2, 0), 'merah', 'karet', .12) for i in range(0)]; awas((-3.3, -.3, 0), .6)
@s('4Q.04', 'arang', -20, 17)
def _():
    laptop((-1.3, 0, 0), lambda w, h: [(garis([(-1.3, h-.35-j*.5), (-.7, h-.35-j*.5)], '#7CF5B0', .02), garis([(-.4, h-.35-j*.5), (.7, h-.35-j*.5)], '#FF6B6B' if j == 1 else '#7CF5B0', .02), [garis([(x, h-.5-j*.5), (x, h-.2-j*.5)], '#7CF5B0', .02) for x in (-.7, -.4)], torus(.14, .02, (.9, 0, h-.35-j*.5), '#FF6B6B' if j == 1 else '#7CF5B0', 'glow', 'y', e=2)) for j in range(3)], 1.15)
    plc((2.0, .4, 0), 2, .95, False); kaca_pembesar((1.0, -1.3, .1), .8, -25); 
@s('3Q.15', 'mint', -20, 17)
def _(): cyl(.5, .9, (-2.4, 0, .3), 'besi', 'metal'); cyl(.12, 1.4, (-2.4, 0, 1.2), 'besi', 'metal'); box(1.0, .8, .6, (-2.4, 0, 2.5), 'biru', 'kilap', .1); [tube([(-2.4, -.4, 2.7), (-1.6, -.9, 2.2), (-.6, -.6, 1.2)], .05, 'gelap')]; box(1.9, .8, 1.5, (.1, 0, 0), 'oranye', bev=.12); box(1.4, .04, .6, (.1, -.41, .75), '#B9CDB4', 'layar'); txt('100.0', (.1, -.44, 1.05), .36, 'hitam'); [cyl(.09, .06, (-.5+i*.4, -.4, .35), 'gelap', ax='-y') for i in range(4)]; layar(1.9, 1.5, (2.6, .2, 0), lambda w, h: (sumbu(w, h), garis([(-.75, .2), (.75, 1.3)], '#FFC857', .02), [sph(.06, (-.7+i*.35, -.04, .24+i*.255+[.05, -.04, .03, -.03, .02][i]), '#7CF5B0', 'glow', e=2) for i in range(5)]))
@s('3Q.05', 'plum', -16, 14)
def _():
    def lad(w, h): [(garis([(-.7, h-.3-j*.55), (.7, h-.3-j*.55)], '#7CF5B0', .018), [box(.03, .02, .28, (x, -.02, h-.44-j*.55), '#FFFFFF', 'glow', 0, e=1.5) for x in (-.25, -.1)], torus(.12, .02, (.4, -.02, h-.3-j*.55), '#FFC857', 'glow', 'y', e=2)) for j in range(3)]
    def fbd(w, h): box(.7, .03, .9, (0, 0, h/2-.45), 'biru', 'glow', .04, e=.7); txt('AND', (0, -.04, h/2), .24, '#FFFFFF', k='glow'); [garis([(-.75, z), (-.35, z)], '#7CF5B0', .02) for z in (h/2+.25, h/2-.25)]; garis([(.35, h/2), (.75, h/2)], '#7CF5B0', .02)
    def st(w, h): [box(L, .02, .1, (-.72+L/2+x, 0, h-.35-j*.27), c, 'glow', .01, e=1.4) for j, (L, x, c) in enumerate(((.5, 0, '#FF8F6B'), (.8, .2, '#4FD6FF'), (.6, .2, '#7CF5B0'), (.7, .4, '#FFFFFF'), (.4, .2, '#FFC857'), (.45, 0, '#FF8F6B')))]
    for i, (g, t) in enumerate(((lad, 'LD'), (fbd, 'FBD'), (st, 'ST'))): layar(1.8, 1.9, (-2.3+i*2.3, 0, .0), g, True); blok((-2.3+i*2.3, -.7, 0), .9, .42, t, ('tosca', 'oranye', 'merah')[i], .3)
@s('4Q.01', 'biru', -24, 17)
def _():
    with at(-1.2, 0, .1): box(2.4, .8, 2.6, (0, 0, 0), 'gelap', bev=.1); box(2.4, .84, .5, (0, 0, 2.1), 'oranye', bev=.08); txt('FB_MOTOR', (0, -.45, 2.35), .3, 'putih'); [(txt(a, (-.75, -.42, 1.7-i*.45), .2, '#FFFFFF', k='glow', e=1.2), txt(b, (.8, -.42, 1.7-i*.45), .2, '#7CF5B0', k='glow', e=1.2), cyl(.06, .7, (-1.9, 0, 1.7-i*.45), 'kuning', ax='x'), cyl(.06, .7, (1.2, 0, 1.7-i*.45), 'hijau', ax='x')) for i, (a, b) in enumerate((('EN', 'RUN'), ('SP', 'SPD'), ('RST', 'ERR')))]
    motor((2.6, 0, .1), 'tosca', .85); tube([(.7, 0, 1.8), (1.3, -.5, 1.9), (2.4, -.2, 1.9)], .06, 'hijau')
@s('4Q.03', 'hutan', -18, 17)
def _():
    P = [(-2.6, 2.2), (0, 2.2), (2.6, 2.2), (2.6, .2), (0, .2), (-2.6, .2)]
    for i, (x, z) in enumerate(P): blok((x, 0, z), 1.3, .85, f'S{i}', 'kuning' if i == 2 else 'birutua', .4, .42, 'gelap' if i == 2 else 'putih')
    for i, (x, z) in enumerate(P):
        x2, z2 = P[(i+1) % 6]; dx, dz = x2-x, z2-z; L = math.hypot(dx, dz); u, w = dx/L, dz/L; r = .72 if abs(u) > .5 else .5; panah((x+u*r, 0, z+.42+w*r), (x2-u*r, 0, z2+.42-w*r), .06, 'putih'); m = ((x+x2)/2, -.1, (z+z2)/2+.42); box(.34 if abs(w) > .5 else .07, .1, .07 if abs(w) > .5 else .34, (m[0], m[1], m[2]-(.03 if abs(w) > .5 else .17)), 'merah')
@s('4Q.02', 'abu', -22, 17)
def _():
    alas(7.2, 2.6, 'birumuda'); tangki((-2.3, 0, 0), .85, 1.7, 'putih', None); box(.3, .1, 1.5, (-2.3, -.85, .2), 'layar', 'layar'); box(.24, .1, .95, (-2.3, -.88, .24), '#37A9F0', 'glow', .02, e=1.5); pipal([(-1.4, 0, .5), (.1, 0, .5)], .12); katup((-.6, 0, .5), 1.0, 'biru'); plc((1.3, .2, 0), 3, .9, False)
    [blok((1.0+i*.75, -.9, 0), .62, .62, t, c, .3, .36) for i, (t, c) in enumerate((('P', 'merah'), ('I', 'kuning'), ('D', 'tosca')))]; tube([(-.6, -.1, 1.1), (.1, -.5, 1.9), (1.0, -.3, 1.6)], .04, 'oranye')
@s('4Q.13', 'teal', -14, 14)
def _():
    layar(4.6, 2.7, (0, .3, 0), lambda w, h: (sumbu(w, h), garis([(-2.1, 1.75), (2.1, 1.75)], '#5B7388', .012), kurva(lambda x: .66*(1-math.exp(-3*x)*math.cos(22*x)), w, h, c='#FF6B6B', R=.022), kurva(lambda x: .66*(1-math.exp(-8*x)*math.cos(9*x)), w, h, c='#7CF5B0', R=.04)))
    [(cyl(.36, .28, (-1.4+i*1.4, -1.1, 0), 'gelap'), box(.06, .3, .03, (-1.4+i*1.4+.1*(i-1), -1.2, .28), c, 'glow', 0, r=(0, 0, 30*(1-i)), e=2)) for i, c in enumerate(('#FF6B6B', '#FFC857', '#4FD6FF'))]
@s('4Q.08', 'pasir', -22, 20)
def _():
    tube([(-3.4, -.6, .12), (3.4, -.6, .12)], .11, 'ungu', 'kilap', lurus=True)
    for i, (x, c) in enumerate(((-2.7, 'ungu'), (-.9, 'tosca'), (.9, 'oranye'), (2.7, 'biru'))): (plc((x-.4, .4, 0), 1, .8, False) if i == 0 else inverter((x, .4, .1), .75, 'Hz') if i == 1 else motor((x, .5, 0), 'biru', .68) if i == 2 else layar(1.3, 1.0, (x, .4, 0), g_batang([.4, .8, .6])));  tube([(x, 0, .4), (x, -.4, .4), (x, -.6, .15)], .06, c); box(.34, .34, .26, (x, -.6, 0), c, 'kilap')
@s('4Q.09', 'navy', -22, 18)
def _():
    box(3.0, .9, .6, (0, 0, 0), 'gelap', bev=.06); [(box(.26, .06, .24, (-1.15+i*.33, -.45, .15), 'hitam'), box(.08, .03, .05, (-1.15+i*.33, -.48, .43), 'hijau' if i % 3 else 'kuning', 'glow', .01, e=2)) for i in range(8)]
    [tube([(-1.15+i*.33, -.5, .25), (-1.3+i*.4, -1.0, .1), (-2.8+i*.8, -1.1, .06)], .05, ('biru', 'kuning', 'tosca', 'merah')[i % 4]) for i in range(8)]; awan((0, .2, 2.2), 1.3, 'putih'); txt('OPC UA', (0, -.62, 2.25), .5, 'biru', ext=.02); [tube([(x, 0, .65), (x, 0, 1.65)], .05, '#7CE3FF', 'glow', lurus=True) for x in (-.5, 0, .5)]; [box(1.0, .8, 1.2, (x, .3, 0), 'abutua') for x in (-2.5, 2.5)]; [gerigi((x, -.15, .65), .36, 10, .1, 'oranye') for x in (-2.5, 2.5)]
@s('3Q.16', 'langit', -14, 34)
def _():
    box(6.4, 3.8, .06, (0, 0, -.06), 'putih', bev=.02); K = dict(k='plastik')
    def gl(pts, c='birutua', R=.035): tube([(x, y, .04) for x, y in pts], R, c, 'plastik', lurus=True)
    gl([(-2.8, 1.2), (-1.6, 1.2), (-1.6, .5)]); gl([(-1.6, -.9), (-1.6, -1.3), (.3, -1.3)]); gl([(1.0, -1.3), (2.0, -1.3), (2.0, .2)]); lathe([(.5, 0), (.5, 1.4)], (-1.6, .5, .28), 'birumuda', r=(90, 0, 0)); cyl(.4, .2, (.65, -1.3, 0), 'hijau'); poly([(-.22, .2), (.22, -.2), (.22, .2), (-.22, -.2)], .12, (-2.2, 1.2, .1), 'merah', face='z')
    for x, y, t in ((.2, .8, 'TIC'), (2.0, .6, 'PT'), (-.3, -.2, 'FT')): cyl(.4, .1, (x, y, 0), 'kuning'); txt(t, (x, y, .11), .27, 'gelap', 'z')
    gl([(-1.1, -.2), (-.7, -.2)], 'karat', .02); gl([(.2, .4), (.0, .1)], 'karat', .02); gl([(.6, .8), (1.6, .65)], 'karat', .02); cyl(.09, 2.2, (1.2, -1.75, .2), 'kuning', ax='x'); lathe([(.09, 0), (0, .25)], (3.4, -1.75, .2), 'pasir', r=(0, 90, 0))
@s('4Q.14', 'sage', -22, 17)
def _():
    P = [(-2.7, 0, .4), (0, 0, 2.5), (2.7, 0, .4)]; cyl(.5, .9, (-2.7, 0, 0), 'biru', 'kilap'); txt('PT', (-2.7, -.53, .45), .34, 'putih'); layar(1.6, 1.0, (0, .1, 1.9), g_teks('LOOP', 'OK'), False); katup((2.7, 0, .2), 1.5, 'merah'); [panahk(q, .06, c) for q, c in (([(-2.6, -.1, 1.1), (-2.2, -.1, 2.0), (-1.15, -.1, 2.5)], 'kuning'), ([(1.15, -.1, 2.5), (2.2, -.1, 2.1), (2.6, -.1, 1.5)], 'kuning'), ([(1.8, -.3, .3), (0, -.5, .1), (-1.8, -.3, .3)], 'oranye'))]; multimeter((0, -.6, .3), '12.0', .5, 'mA', False)
@s('5Q.13', 'terakota', -24, 20)
def _():
    alas(8, 3.4, 'abu'); tangki((-3.0, .7, 0), .6, 1.7, 'putih'); kolom((-1.7, .8, 0), .36, 2.8); kolom((-.8, .9, 0), .3, 2.2); pipal([(-2.5, .5, .5), (-.8, .5, .5), (.3, .5, .5)], .09); pabrik((2.0, .7, 0), .85, 'krem', True, 1); [orang((x, -.9, 0), c, .75, 'kuning') for x, c in ((-1.3, 'oranye'), (-.5, 'biru'))]; layar(1.5, 1.0, (.9, -.9, 0), g_teks('START'), True); klip((-2.7, -1.1, 0), .5, 4)
@s('5Q.01', 'arang', -18, 24)
def _():
    box(6.4, 1.3, .8, (0, -.3, 0), 'krem', bev=.08); box(6.4, .2, 2.6, (0, 1.3, .3), 'abutua')
    [box(1.9, .05, 1.0, (-2.1+i*2.1, 1.17, 1.6), 'layar', 'layar') for i in range(3)]
    for i, g in enumerate((g_kurva(sinus(2)), g_batang([.4, .8, .6, .9]), g_kurva(lambda x: .8-.6*x, lambda x: .2+.5*x))):
        with at(-2.1+i*2.1, 1.1, 1.6): g(1.9, 1.0)
    [layar(1.1, .7, (-2.4+i*1.6, 0, .8), g, True, s=.9) for i, g in enumerate((g_kurva(sinus(1)), g_teks('72%'), g_batang([.5, .7, .3]), g_kurva(lonceng())))]; [orang((x, -1.5, 0), c, .85) for x, c in ((-1.6, 'biru'), (1.6, 'tosca'))]
@s('5Q.02', 'lilac', -18, 16)
def _(): timbangan((0, 0, 0), 1.15, 5, 'emas', lambda: rak((0, 0, .06), .26, 5, 'biru', ('hijau',), 3.0, 2.0), lambda: plc((-.35, 0, .06), .4 and 2, .42, False)); blok((-2.6, -.5, 0), 1.2, .6, 'DCS', 'biru', .4); blok((2.6, -.5, 0), 1.2, .6, 'PLC', 'oranye', .4)
@s('5Q.03', 'bata', -20, 18)
def _():
    rak((-2.4, .2, 0), 1, 7, 'putih', ('hijau', 'kuning'), 3.2, 1.4); laptop((.9, -.3, 0), lambda w, h: ([blok((x, 0, z), .55, .35, '', c, .04) for x, z, c in ((-1.0, .75, 'tosca'), (0, 1.2, 'oranye'), (0, .3, 'biru'), (1.0, .75, 'hijau'))], [garis(q, '#FFFFFF', .015) for q in ([(-.7, .92), (-.3, 1.35)], [(-.7, .92), (-.3, .5)], [(.3, 1.35), (.7, .92)], [(.3, .5), (.7, .92)])]), 1.2); gerigi((3.2, .3, 2.6), .6, 12, .2, 'kuning'); gerigi((2.55, .3, 1.85) if False else (3.9, .3, 1.8), .45, 10, .2, 'abu'); tube([(-1.7, -.4, .8), (-1.0, -.9, .1), (-.4, -.6, .1)], .05, 'biru')
@s('6Q.07', 'biru', -18, 15)
def _():
    perisai((-1.7, 0, 1.6), 1.35, 'oranye', 'putih', None); txt('SIL', (-1.7, -.16, 1.7), .8, 'putih', ext=.03)
    for i in range(4): box(.75, .8, .7+i*.65, (.9+i*.85, 0, 0), ('hijau', 'kuning', 'oranye', 'merah')[i], 'kilap'); txt(str(i+1), (.9+i*.85, -.43, .36), .42, 'putih')
@s('6Q.08', 'mint', -18, 16)
def _():
    n = 8
    for i in range(n):
        a = math.pi/2-2*math.pi*i/n; x, z = 1.75*math.cos(a), 1.95+1.55*math.sin(a); blok((x, 0, z-.28), .72, .56, str(i+1), ('biru', 'tosca', 'hijau', 'kuning', 'oranye', 'merah', 'ungu', 'birutua')[i], .4, .34)
    torus(1.65, .04, (0, .1, 1.95), 'putih', ax='y'); perisai((0, -.05, 1.95), .62, 'hijautua'); kalkulator((3.2, 0, 0), .95, '1E-3'); buku((-3.4, 0, 0), .75, ('birutua', 'oranye'), None, 8)
@s('6Q.09', 'kuning', -24, 17)
def _():
    alas(7, 2.6, 'abu'); box(1.5, .7, 1.5, (-2.3, -.2, 0), 'gelap'); tombol((-2.3, -.56, .8), 'merah', None, True, 2.0); pipal([(-.9, .1, .9), (3.3, .1, .9)], .22, 'besi', 'metal'); box(.5, .7, .7, (.9, .1, .55), 'merah', 'kilap'); lathe([(0, 0), (.6, .02), (.62, .5), (.3, .75), (0, .8)], (.9, .1, 1.5), 'merah', 'kilap'); cyl(.09, .5, (.9, .1, 1.1), 'besi', 'metal'); [box(.2, .5, .9, (x, .1, 0), 'abutua') for x in (-.4, 2.6)]; tube([(-1.6, -.4, .9), (-.9, -.7, 1.8), (.3, -.3, 2.0)], .05, 'merah'); txt('ESD', (.9, -.62 if False else -.53, 1.78), .36, 'putih'); silang((2.2, -.35, 1.7), .8)
