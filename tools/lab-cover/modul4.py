"""Sampul modul Teori: catu daya pusat data."""
from parts2 import *
from adegan import BG, s, A, papan, dinding, F3, sinus, lonceng, BEBAN
def alas(w, d, c='sage', p=(0, 0, 0)): box(w, d, .14, (p[0], p[1], p[2]-.14), c, bev=.05)
def ups(p, s_=1, t='UPS', c='putih', n=4, w=1.3):
    with at(*p, s=s_): box(w, 1.0, 2.4, (0, 0, 0), c, bev=.06); box(w*.55, .04, .34, (0, -.51, 1.85), 'layar', 'layar'); txt(t, (0, -.54, 2.02), .2, '#7CF5B0', k='glow', e=1.5); [box(w-.25, .04, .22, (0, -.51, .2+i*.36), 'abutua') for i in range(n)]; lampu_tanda((w*.36, -.52, 1.75), 'hijau', R=.04)
def genb(p, s_=1, c='kuning'):
    with at(*p, s=s_): kontainer((0, 0, 0), 2.8, 1.5, 1.3, c, strip='gelap', pintu=3, logo=False); cyl(.12, .8, (-1.0, .2, 1.6), 'besi', 'metal')

@s('3X.01', 'navy', -26, 20)
def _():
    box(6.4, 3.4, .14, (0, 0, -.14), 'abutua'); box(6.4, .12, 2.6, (0, 1.7, 0), 'biru'); box(.12, 3.4, 2.6, (3.2, 0, 0), 'biru'); [rak((-2.4+i*1.0, .9, 0), .62, 7, 'gelap', ('hijau', 'biru'), 3.2, 1.45) for i in range(5)]; [rak((-2.4+i*1.0, -.9, 0), .62, 7, 'gelap', ('hijau', 'kuning'), 3.2, 1.45) for i in range(3)]; ups((1.5, -.8, 0), .75); awan((-1.4, -1.2, 2.9), .5, 'putih') if False else None
@s('3X.06', 'sage', -24, 20)
def _():
    alas(9, 2.6, 'abu'); menara((-3.9, .2, 0), 2.8, s=.6); trafo((-2.6, .1, 0), 'abu', .55); box(.8, .8, 1.5, (-1.35, .1, 0), 'krem'); [lampu_tanda((-1.5+i*.3, -.32, 1.2), c, R=.05) for i, c in enumerate(('merah', 'hijau'))]; genset((-1.2, -1.0, 0) if False else (.15, .1, 0), 'kuning', .45); ups((1.8, .1, 0), .7); rak((3.3, .1, 0), .65, 7, 'gelap', ('hijau',), 3.0, 1.4)
    tube([(-3.6, -.8, .06), (3.6, -.8, .06)], .06, 'oranye', 'kilap', lurus=True); [tube([(x, -.8, .06), (x, -.35, .06)], .05, 'oranye', 'kilap') for x in (-2.6, -1.35, .15, 1.8, 3.3)]
@s('3X.10', 'krem', -22, 17)
def _(): ups((-2.5, .2, 0), 1.1); box(2.4, 1.0, .1, (.2, .1, 1.35), 'abutua'); box(2.4, 1.0, .1, (.2, .1, 0), 'abutua'); [cyl(.05, 2.6, (.2+sx*1.15, .1-.4, 0), 'abutua') for sx in (-1, 1)]; [baterai((-.45+i*1.25, .1, .1), .52, 'merah', 'VRLA') for i in range(2)]; [baterai((-.45+i*1.25, .1, 1.45), .52, 'hijau', 'Li-ion') for i in range(2)]; jam((2.7, 0, 1.4), .95, 15, 12); torus(.62, .05, (2.7, -.3, 1.4), 'hijau', ax='y', bag=.25, mulai=0); txt('15 min', (2.7, -.1, .15), .36, 'gelap', ext=.02)
@s('3X.11', 'terakota', -24, 17)
def _(): alas(8, 3, 'krem'); genset((-1.2, .2, 0), 'hijau', 1.05); tangki_h((2.6, .3, 0), 1.9, .5, 'merah', 'SOLAR'); klip((1.0, -.9, 0), .5, 4); jam((-3.6, .4, 2.4) if False else (1.1, .4, 2.6), .5, 30, 9) if False else None; uap((-1.7, .5, 2.4), .5, 3, 'abutua'); orang((3.4, -.9, 0), 'biru', .8, 'putih')
@s('3X.07', 'mint', -20, 16)
def _():
    menara((-3.0, .2, 1.5), 2.2, 'abutua', .7); box(1.5, 1.0, 1.4, (-3.0, .2, 0), 'krem'); genset((-2.9, -.2, 0), 'kuning', .001) if False else None
    box(1.9, .8, 2.8, (0, .1, 0), 'putih', bev=.08); [cyl(.13, .08, (x, -.32, z), 'emas', 'metal', '-y') for x, z in ((-.55, 2.1), (.55, 2.1), (0, .9))]; tube([(0, -.42, .9), (-.5, -.42, 2.05)], .075, 'merah', 'kilap', lurus=True); txt('ATS', (0, -.33, 2.5), .32, 'gelap'); lampu_tanda((-.75, -.32, 2.4), 'hijau', R=.07); lampu_tanda((.75, -.32, 2.4), 'merah', False, R=.07)
    genset((3.0, .1, 0), 'kuning', .62); tube([(-2.2, -.1, 1.0), (-1.6, -.4, 1.3), (-.95, 0, 2.1)], .06, 'biru'); tube([(2.1, -.1, .8), (1.6, -.4, 1.3), (.95, 0, 2.1)], .06, 'oranye'); tube([(0, -.3, .1), (0, -.9, -.0), (1.2, -1.2, .0)], .07, 'gelap')
@s('4X.07', 'zaitun', -24, 17)
def _():
    alas(8.2, 2.8, 'krem'); genb((-2.5, .2, 0), .9, 'putih'); spin([(.75, 0), (.75, 2.0)], (.3, .2, .1), 'abu', 'metal', 0, 180, .07); cyl(.66, 1.3, (.3, .2, .15), 'oranye', 'kilap'); txt('48 jam', (.3, 0, 2.45), .36, 'gelap', ext=.02); box(1.7, 1.0, 1.7, (2.8, .2, .2), 'abutua'); [tube([(2.2, -.33, .5+i*.22), (3.4, -.33, .5+i*.22)], .05, '#FF7A2E', 'glow', lurus=True, e=1.6) for i in range(6)]; kipas((2.8, .2, 1.98), .5, face='z'); tube([(-1.2, -.4, .3), (.3, -1.1, .05), (1.9, -.4, .4)], .06, 'merah')
@s('3X.14', 'plum', -26, 19)
def _():
    alas(7.6, 2.6, 'ungu'); [rak((-1.6+i*1.15, .2, 0), .75, 7, 'gelap', ('hijau',), 3.0, 1.45) for i in range(4)]; box(6.6, .3, .22, (.2, .2, 2.95), 'tembaga', 'metal'); [(box(.4, .4, .4, (-1.6+i*1.15, .2, 2.6), 'putih'), tube([(-1.6+i*1.15, .1, 2.6), (-1.5+i*1.15, 0, 2.4), (-1.5+i*1.15, .1, 2.25)], .05, 'merah')) for i in range(4)]; ups((-3.1, .2, 0), .85); pipal([(-3.1, .2, 2.0), (-3.1, .2, 3.05)], .08, 'tembaga', 'metal')
    with at(3.4, -.4, 0): box(.3, .25, 2.4, (0, 0, 0), 'putih'); [box(.18, .03, .16, (0, -.13, .2+i*.27), 'gelap') for i in range(8)]
@s('3X.08', 'biru', -18, 17)
def _():
    for i, (t, n) in enumerate((('N', (1, 0)), ('N+1', (1, 1)), ('2N', (2, 2)), ('2N+1', (2, 3)))):
        x = -3.1+i*2.05; box(1.75, 1.3, .2, (x, 0, 0), 'putih'); txt(t, (x, -.68, .1), .001, 'gelap') if False else blok((x, -.85, 0), 1.2, .5, t, 'birutua', .2, .32)
        N, E = {'N': (3, 0), 'N+1': (3, 1), '2N': (3, 3), '2N+1': (3, 4)}[t]; [box(.32, .5, .7, (x-.5+j*.5, .25, .2), 'hijau', 'kilap') for j in range(N)]; [box(.32, .5, .7, (x-.5+(j % 3)*.5, .25, .95+(j//3)*.75), 'kuning', 'kilap') for j in range(E)]
@s('4X.02', 'arang', -14, 15)
def _():
    for sx, c, t in ((-1, 'biru', 'A'), (1, 'merah', 'B')):
        x = sx*2.6; trafo((x, .3, 0), c, .62); ups((sx*1.35 if False else x, -.0, 1.65), .001) if False else None; box(1.0, .8, 1.0, (x, .2, 1.75) if False else (x, .2, 1.9), 'putih'); txt(t, (x, -.22, 2.4), .6, c, ext=.02); tube([(x-sx*.5, .1, 2.4), (sx*1.1, -.2, 2.5), (sx*.6, 0, 2.2)], .08, c, 'kilap'); tube([(x-sx*.7, .1, .6), (sx*1.3, -.3, .5), (sx*.6, 0, .8)], .08, c, 'kilap')
    rak((0, .2, 0), 1, 8, 'gelap', ('hijau',), 3.1, 1.4)
@s('4X.03', 'pasir', -16, 24)
def _():
    for g, x0 in enumerate((-2.95, 0, 2.95)):
        box(2.75, 2.6, .12, (x0, -.1, 0), ('birumuda', 'sage', 'pink')[g]); [(box(.66, .6, 1.9, (x0-.85+j*.85, .6, .12), 'kuning' if g == 1 and j == 2 else 'putih', bev=.05), box(.42, .04, .26, (x0-.85+j*.85, .28, 1.5), 'layar', 'layar'), lampu_tanda((x0-.85+j*.85, .28, 1.3), 'hijau', R=.045)) for j in range(3)]
        if g == 0: tube([(x0-1.15, -.3, .22), (x0+1.15, -.3, .22)], .09, 'merah', 'kilap', lurus=True); [tube([(x0-.85+j*.85, .3, .4), (x0-.85+j*.85, -.3, .22)], .055, 'gelap') for j in range(3)]; box(1.3, .5, .6, (x0, -.95, .12), 'gelap')
        elif g == 1: [box(.66, .5, .6, (x0-.85+j*.85, -.95, .12), 'gelap') for j in range(2)]; [tube([(x0-.85+j*.85, .3, .4), (x0-.85+j*.85, -.7, .5)], .055, 'gelap') for j in range(2)]; [tube([(x0+.85, .3, .5), (x0+.6-.6*j, -.1, .35), (x0-.6+j*.85, .3, .6)], .055, 'kuning') for j in range(2)]
        else: [box(.66, .5, .6, (x0-.85+j*.85, -.95, .12), 'gelap') for j in range(3)]; [tube([(x0-.85+j*.85, .3, .4), (x0-.85+((j+d) % 3)*.85, -.7, .55)], .05, c) for j in range(3) for d, c in ((0, 'biru'), (1, 'merah'))]
@s('4X.01', 'kuning', -20, 16)
def _():
    kalkulator((-2.6, 0, 0), 1.15, '1.250 kW'); 
    for i, (h, c, t) in enumerate(((1.3, 'biru', 'Beban IT'), (.6, 'tosca', 'Pendingin'), (.4, 'oranye', 'Derating'), (.45, 'merah', 'Margin'))): z = sum((1.3, .6, .4, .45)[:i]); box(2.0, 1.1, h-.03, (.4, 0, z), c, 'kilap'); txt(t, (.4, -.58, z+h/2), .27, 'putih')
    rak((2.9, .1, 0), .9, 8, 'gelap', ('hijau',), 3.1, 1.4)
@s('4X.04', 'lilac', -20, 17)
def _(): [ups((-3.2+i*.95, .3, 0), .95, f'{t}', 'putih' if i < 3 else 'mint' if False else 'birumuda', 4, .95) for i, t in enumerate(('100', '100', '100', 'ECO'))]; layar(3.2, 2.0, (2.2, .3, 0), lambda w, h: (sumbu(w, h), kurva(lambda x: .88*(1-math.exp(-9*x))-.05*x, w, h, c='#7CF5B0', R=.04), kurva(lambda x: .75*(1-math.exp(-5*x))-.03*x, w, h, c='#FFC857', R=.03))); pohon((3.6, -.7, 0), .6)
@s('4X.06', 'hutan', -26, 20)
def _():
    alas(8.4, 3.8, 'hutan2'); [genb((-2.4+i*.9, 1.1-i*1.05, 0), .8, c) for i, c in enumerate(('kuning', 'oranye', 'merah'))]; dial((2.6, .4, 2.3), .75, 4, label='SYNC'); box(2.0, .7, 1.5, (2.6, .5, 0), 'putih'); [box(.32, .1, .3+.3*i, (2.0+i*.4, .1, .15), 'tosca', 'kilap') for i in range(4)]
@s('4X.09', 'bata', -18, 16)
def _():
    layar(2.9, 2.1, (-2.1, .2, 0), lambda w, h: (sumbu(w, h), [garis([(-1.2+k*.55, 1.95), (-1.1+k*.55, 1.1), (-.85+k*.55, .7-.12*(2-k)), (-.6+k*.55, .3)] if False else [(-1.15+k*.5, 1.9), (-1.05+k*.5, 1.15), (-.75+k*.5, .6), (-.2+k*.5, .3)], c, .03) for k, c in enumerate(('#7CF5B0', '#FFC857', '#FF6B6B'))])); mccb((.4, .1, 0), '1600', .95); mccb((1.6, -.3, 0), '250', .62)
    with at(3.1, .1, 0): sph(.8, (0, 0, 1.3), '#FFB020', 'glow', (1, .6, 1), e=2.2); [box(.1, .1, .7, (math.sin(a)*1.05, 0, 1.3+math.cos(a)*1.05-.35), '#FFD54A', 'glow', .02, r=(0, math.degrees(a), 0), e=2) for a in ()]; [lathe([(.16, 0), (0, .55)], (math.sin(a)*.72, 0, 1.3+math.cos(a)*.72), '#FF8F2B', 'glow', r=(0, math.degrees(a), 0), e=2) for a in [k*math.pi/5 for k in range(10)]]
@s('3X.04', 'teal', -18, 17)
def _():
    for i, (c, t) in enumerate((('abutua', 'I'), ('biru', 'II'), ('tosca', 'III'), ('emas', 'IV'))): h = .6+i*.62; box(1.45, 1.4, h, (-2.5+i*1.65, 0, 0), c, 'kilap'); txt(t, (-2.5+i*1.65, -.73, h/2), .55, 'putih'); rak((-2.5+i*1.65, .1, h), .36, 5, 'gelap', ('hijau',), 3.0, 1.6)
@s('3X.05', 'abu', -20, 16)
def _(): buku((-1.7, .1, 0), 1.2, ('biru', 'hijau', 'merah'), ('TIA-942', 'ISO 22237', 'EN 50600'), 8); rak((1.5, .2, 0), .98, 8, 'birutua', ('hijau', 'kuning'), 3.1, 1.4); medali((3.0, -.2, 1.4), .72)
@s('5X.10', 'mint', -18, 15)
def _():
    dial((-2.0, 0, 1.75), 1.35, -48, label='PUE', zona=('hijau', 1.9, .22)); rak((.6, .3, 0), .85, 7, 'gelap', ('hijau',), 3.1, 1.4); lathe([(0, 0), (.42, .12), (.55, .42), (.4, .85), (.12, 1.3), (0, 1.5)], (2.2, 0, 1.4), 'biru', 'kilap'); txt('WUE', (2.2, -.1, 1.0), .36, 'birutua', ext=.02); panahk([(3.1+.45*math.cos(a), 0, 1.1-.0+.45*math.sin(a)-.4) for a in [5.6-j*.45 for j in range(11)]], .06, 'oranye'); txt('ERF', (3.1, -.1, .7) if False else (3.1, -.1, .7), .24, 'karat', ext=.02)
@s('3X.12', 'langit', -52, 36)
def _():
    box(7, 4, .14, (0, 0, -.14), 'putih'); box(6.6, 1.0, .03, (0, 0, 0), 'biru', 'glow', .01, e=.35); [rak((-1.6+i*1.0, 1.0, 0), .6, 6, 'gelap', ('hijau',), 3.0, 1.55) for i in range(4)]; [rak((-1.6+i*1.0, -1.0, 0), .6, 6, 'gelap', ('hijau',), 3.0, 1.55, 180) for i in range(4)]; box(1.0, 1.6, 2.1, (2.9, .0, 0), 'krem'); box(.04, 1.2, 1.2, (2.38, 0, .5), 'abutua'); [panah((2.2, y, .3), (-2.4, y, .3), .06, 'birumuda') for y in (-.25, .25)]; [panah((x, 1.5 if False else 1.75, 1.0), (x, 1.75, 2.7), .06, 'merah') for x in (-1.6, .4)]
@s('4X.13', 'arang', -24, 17)
def _():
    rak((-2.4, .3, 0), 1, 4, 'abutua', ('hijau',), 3.0, 1.5); txt('8 kW', (-2.4, -.5, 3.35), .4, 'putih', ext=.02); rak((-.2, .3, 0), 1, 9, 'gelap', ('oranye', 'merah'), 3.0, 1.5); txt('40 kW+', (-.2, -.5, 3.35), .4, 'oranye', ext=.02)
    with at(2.5, 0, .1): pcb(2.4, 1.5, (0, 0, 0), 'hijautua'); chip((-.2, 0, .1), 1.0, 1.0, 6, 'GPU'); [box(.24, .4, .16, (.75, -.5+i*.5, .1), 'gelap') for i in range(3)]
    kipas((2.5, .9, 1.7), .7); [panah((1.7, -.2, .9+i*.5), (.75, -.2, .9+i*.5), .05, 'birumuda') for i in range(3)]
@s('4X.16', 'terakota', -18, 17)
def _():
    for i in range(5): h = .4+i*.45; box(1.15, 1.3, h, (-2.6+i*1.2, 0, 0), ('abu', 'biru', 'tosca', 'hijau', 'emas')[i], 'kilap'); txt(f'L{i+1}', (-2.6+i*1.2, -.68, .22), .3, 'putih')
    box(.6, .6, .5, (-2.6, 0, .4), 'pasir'); trafo((-1.4, 0, .85), 'abu', .28); mccb((-.2, 0, 1.3), '', .36); ups((1.0, 0, 1.75), .42); rak((2.2, 0, 2.2), .36, 6, 'gelap', ('hijau',), 3.0, 1.6); centang((3.3, -.2, 2.4), .7)
@s('5X.11', 'navy', -22, 18)
def _():
    alas(8, 3, 'abutua'); rak((2.4, .3, 0), .85, 7, 'gelap', ('hijau',), 3.0, 1.4); ups((.9, .3, 0), .95); box(1.3, .8, 2.0, (-.9, .3, 0), 'krem'); silang((-.9, -.2, 1.3), .85); genset((-2.9, .3, 0), 'kuning', .5); orang((-1.9, -1.0, 0), 'oranye', .8, 'putih'); layar(1.6, 1.0, (.6, -1.0, 0), g_kurva(lambda x: .75 if x < .35 or x > .6 else .75-.5*math.exp(-((x-.45)/.06)**2), warna=('#7CF5B0',)))
@s('6X.03', 'sage', -30, 28)
def _():
    box(7.4, 4.2, .16, (0, 0, -.16), 'daun', bev=.05); D = ((-2.3, .6, 'biru', 1), (0, .6, 'tosca', 1), (2.3, .6, None, 0)); [(box(1.9, 2.0, 1.0, (x, y, 0), c, bev=.04), [box(.3, .3, .2, (x-.6+i*.6, y, 1.0), 'putih') for i in range(3)], txt(str(k+1), (x, y-1.03, .5), .6, 'putih')) for k, (x, y, c, a) in enumerate(D[:2])]
    tube([(1.35, -.4, .04), (3.25, -.4, .04), (3.25, 1.6, .04), (1.35, 1.6, .04)], .04, 'putih', 'plastik', lurus=True, siklik=True); [cyl(.03, 1.0, q, 'putih') for q in ((1.35, -.4, 0), (3.25, -.4, 0), (3.25, 1.6, 0), (1.35, 1.6, 0))]; tube([(1.35, -.4, 1.0), (3.25, -.4, 1.0), (3.25, 1.6, 1.0), (1.35, 1.6, 1.0)], .03, 'putih', 'plastik', lurus=True, siklik=True); chip((2.3, .5, .1), 1.0, 1.0, 5, 'AI'); [pohon((x, -1.5, 0), .5) for x in (-3.2, -1.2, 1.0, 3.1)]; box(7.4, .5, .03, (0, -.9 if False else -1.0, 0), 'abutua') if False else None
@s('5X.01', 'krem', -14, 15)
def _():
    B = [(-3.0, 1.5, 'Trafo', 'biru'), (-.9, 2.5, 'UPS A', 'tosca'), (-.9, .5, 'UPS B', 'tosca'), (1.2, 1.5, 'PDU', 'oranye')]; [blok((x, 0, z), 1.35, .8, t, c, .5, .3) for x, z, t, c in B]
    for q in ([(-2.3, 0, 1.9), (-1.95, 0, 1.9), (-1.95, 0, 2.9), (-1.6, 0, 2.9)], [(-1.95, 0, 1.9), (-1.95, 0, .9), (-1.6, 0, .9)], [(-.2, 0, 2.9), (.2, 0, 2.9), (.2, 0, 1.9), (.5, 0, 1.9)], [(-.2, 0, .9), (.2, 0, .9), (.2, 0, 1.9)], [(1.9, 0, 1.9), (2.4, 0, 1.9)]): tube(q, .05, 'gelap', 'plastik', lurus=True)
    txt('99,99', (3.4, 0, 2.1), .55, 'hijautua', ext=.04); txt('%', (3.4, 0, 1.55), .45, 'hijautua', ext=.04)
@s('6X.08', 'plum', -20, 17)
def _():
    laut(3.4, 2.0, (-2.6, 0, .14), 'biru'); rak((-2.6, .1, .0), .75, 6, 'gelap', ('merah',), 3.0, 1.5); petir((-1.6, -.2, 2.8), .9, 'kuning'); awan((-2.6, .2, 3.1), .75, 'abutua'); panahk([(-1.4, -.6, 1.0), (.0, -.7, 1.5), (1.5, -.6, 1.0)], .1, 'hijau'); box(2.0, 1.6, .14, (2.5, .1, 0), 'hijau'); rak((2.5, .1, .14), .75, 6, 'putih', ('hijau',), 3.0, 1.5); jam((.05, 0, 2.6), .7, 0, 4); [txt(t, (x, -.3, .55), .32, 'putih', ext=.02) for t, x in (('RTO', -.4), ('RPO', .6))] if False else txt('RTO · RPO', (.0, -.75, .45), .36, 'putih', ext=.02)
