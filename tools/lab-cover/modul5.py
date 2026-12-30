"""Sampul modul Teori: integrasi EBT dan BESS (Power System Studies)."""
from parts2 import *
from adegan import s, papan, sinus
def alas(w, d, c='sage', p=(0, 0, 0)): box(w, d, .14, (p[0], p[1], p[2]-.14), c, bev=.05)
def tabung_kabel(q, c='oranye', R=.06): tube(q, R, c, 'kilap')

@s('4U.17', 'sage', -28, 24)
def _():
    alas(9, 4.4, 'daun'); [pv((-3.2+i*1.9, 1.0-j*1.9, .1), 5, 3, .36) for i in range(2) for j in range(2)]; [box(.55, .5, .55, (-3.2+i*1.75, .05-j*1.45, 0), 'putih', bev=.05) for i in range(2) for j in range(2)]
    [tabung_kabel([(-3.2, .05-j*1.45-.35, .05), (-1.4, .05-j*1.45-.35, .05), (.4, .05-j*1.45-.35, .05), (1.4, -.3, .05), (2.2, -.1, .3)], c) for j, c in enumerate(('oranye', 'merah'))]; trafo((2.7, .2, 0), 'abu', .72, besar=True); kincir((3.9, 1.2, 0), 3.4, .8)
@s('4U.18', 'navy', -20, 16)
def _():
    def pq(w, h):
        c = h*.5; garis([(-w/2+.3, .2), (-w/2+.3, h-.15)], '#5B7388', .014, .8); garis([(-w/2+.3, c), (w/2-.15, c)], '#5B7388', .014, .8)
        garis([(-w/2+.3+(w-.75)*math.cos(a), c+(h*.42)*math.sin(a)) for a in [(-90+i*6)*math.pi/180 for i in range(31)]], '#4FD6FF', .04); garis([(-w/2+.3, c+.42), (w/2-.75, c+.42), (w/2-.75, c-.42), (-w/2+.3, c-.42)], '#FFC857', .03)
    layar(3.5, 2.5, (-1.7, .3, 0), pq); txt('P-Q', (-3.0, -.4, .25), .36, 'putih', ext=.02); box(1.6, 1.0, 2.2, (1.6, .2, 0), 'putih', bev=.07); txt('STATCOM', (1.6, -.32, 1.85), .24, 'birutua'); [box(1.2, .04, .1, (1.6, -.31, .4+i*.2), 'abutua') for i in range(5)]
    for i in range(3): box(.42, .5, 1.1, (3.0+i*.55, .2, 0), 'tosca', 'kilap', .05); isolator((3.0+i*.55, .2, 1.1), .45)
@s('4U.19', 'langit', -24, 20)
def _():
    alas(9.4, 3.4, 'daun'); kontainer((-3.0, .3, 0), 2.6, 1.6, 1.3, 'putih', strip='hijau', pintu=3); baterai((-1.0, .1, 0), .8, 'hijau', 'SoC')
    layar(2.2, 1.45, (.75, .2, 0), lambda w, h: (sumbu(w, h), garis([(-w/2+.2, 1.15), (-.4, 1.15), (-.2, .4), (w/2-.2, .4)], '#FF6B6B', .03), garis([(-w/2+.2, 1.2), (-.42, 1.2), (w/2-.3, .45)], '#7CF5B0', .038)))
    box(1.9, 2.0, 2.3, (3.5, .4, 0), 'hutan2', bev=.12); box(1.5, 1.5, .1, (3.5, .4, 2.27), '#2E7FB3', 'kilap'); tube([(3.5, -.5, 2.15), (3.5, -.75, 1.6), (3.5, -1.0, .3)], .13, 'putih', 'kilap'); box(.9, .45, .45, (3.5, -1.15, 0), 'krem'); box(1.5, .5, .06, (2.2, -1.2, 0), '#2E7FB3', 'kilap')
@s('5U.16', 'arang', -22, 17)
def _():
    alas(8.6, 2.8, 'abutua'); menara((-3.1, .2, 0), 3.4, s=.85); tube([(-2.5, 0, 2.6), (-1.6, 0, 2.1), (-.6, 0, 1.95)], .05, 'oranye')
    inverter((.4, .2, 0), 1.0, 'PLL'); osiloskop((2.7, .1, 0), [lambda x: .5+(.06+.36*x)*math.sin(2*math.pi*5*x)], .8); awas((-1.2, -.6, 0), .75)
@s('5U.17', 'teal', -14, 14)
def _():
    def frt(w, h):
        sumbu(w, h); garis([(-w/2+.2, h-.45), (-w/2+.75, h-.45), (-w/2+.75, .4), (-w/2+1.35, .4), (w/2-1.2, h-.75), (w/2-.2, h-.75)], '#FFC857', .045); garis([(-w/2+.2, h-.35), (-w/2+.8, h-.35), (-w/2+.85, .75), (-w/2+1.3, .75), (-w/2+1.7, h-.5), (w/2-.2, h-.38)], '#4FD6FF', .035)
    layar(4.2, 2.6, (-.9, .2, 0), frt); txt('LVRT', (-.2, -.15, 1.35), .34, '#FFC857', k='glow', e=1.4); kincir((2.7, .3, 0), 4.0, .85); petir((3.7, -.3, 1.3), .8, 'kuning')
@s('5U.18', 'biru', -18, 16)
def _():
    bumi((0, .3, 1.75), 1.6); buku((-3.0, 0, 0), .95, ('merah', 'biru', 'hijau'), ('IEEE 2800', 'Grid Code', 'Permen ESDM'), 8); klip((3.0, .1, 0), .82, 5, judul='Kepatuhan'); [centang((2.45, -.12, 1.55-i*.4), .22, 'hijau') for i in range(3)]
@s('5U.19', 'krem', -20, 17)
def _():
    blok((0, 0, 2.4), 1.8, .95, 'PPC', 'birutua', .6, .46); X = (-3.0, -1.0, 1.0, 3.0)
    [inverter((x, .1, 0), .72, 'INV') for x in X]; tube([(0, 0, 2.4), (0, 0, 1.95)], .05, 'oranye', 'kilap', lurus=True); tube([(-3.0, 0, 1.95), (3.0, 0, 1.95)], .05, 'oranye', 'kilap', lurus=True); [panah((x, 0, 1.95), (x, 0, 1.5), .05, 'oranye') for x in X]
    dial((-2.2, 0, 3.0), .55, 20, label='V'); dial((2.2, 0, 3.0), .55, -25, label='Q')
@s('5U.20', 'kuning', -24, 18)
def _():
    alas(8.6, 3, 'abu'); trafo((-.6, .3, 0), 'abu', 1.05, besar=True); petir((-.6, -.6, 2.9), .85, 'merah'); klip((2.6, -.1, 0), .72, 5, judul='Energisasi'); [centang((2.1, -.3, 1.4-i*.34), .2, 'hijau') for i in range(3)]; orang((-3.2, -.4, 0), 'oranye', 1.1, 'putih'); gembok((3.9, -.5, 0), 'merah', .55)
@s('5U.21', 'mint', -22, 18)
def _():
    alas(9, 3, 'putih'); box(1.3, 1.0, 2.0, (-3.3, .2, 0), 'krem', bev=.06); txt('AC / DC', (-3.3, -.32, 1.6), .25, 'birutua'); [box(.95, .04, .1, (-3.3, -.31, .35+i*.2), 'abutua') for i in range(4)]
    tube([(-2.6, -.1, .6), (-2.1, -.4, .5), (-1.5, -.1, .6)], .09, 'merah'); elektroliser((-.5, .2, 0), .95); pipal([(.7, .2, .9), (1.5, .2, .9)], .08, 'putih', 'kilap'); tangki((2.0, .2, 0), .55, 1.9, 'putih', 'H₂', 'hijau'); kolom((3.5, .3, 0), .42, 3.1, 'besi', label='NH₃')
@s('6U.16', 'plum', -16, 15)
def _():
    laptop((-1.9, 0, 0), g_kurva(lambda x: .8-.55*math.exp(-((x-.35)/.08)**2), warna=('#FFC857',), R=.045), 1.05); layar(3.2, 2.1, (2.0, .3, 0), g_kurva(lambda x: .5+.36*(1-.75*math.exp(-((x-.35)/.1)**2))*math.sin(2*math.pi*9*x), warna=('#4FD6FF',), R=.032)); txt('RMS', (-1.9, -1.25, .0), .42, 'kuning', ext=.02); txt('EMT', (2.0, -.9, .0), .42, 'birumuda', ext=.02)
@s('6U.17', 'bata', -20, 16)
def _():
    alas(8.4, 2.6, 'abutua'); [cyl(R, L, (x, 0, 1.0), 'besi', 'metal', 'x') for x, L, R in ((-3.6, .9, .62), (-2.1, 1.1, .8), (-.4, 1.4, .7))]; cyl(.17, 5.0, (-3.8, 0, 1.0), 'tembaga', 'metal', 'x'); [box(.3, .8, .55, (x, 0, 0), 'krem') for x in (-2.45, -.65, 1.05)]
    panahk([(-2.9, -.95*math.cos(a), 1.0+.95*math.sin(a)) for a in [.2+i*.2 for i in range(10)]], .06, 'kuning'); [box(.12, 1.2, 1.5, (1.9+i*.45, 0, .3), 'emas', 'metal') for i in range(2)]; tube([(1.1, 0, 1.0), (1.9, 0, 1.0)], .06, 'oranye', lurus=True); tube([(2.4, 0, 1.0), (3.2, 0, 1.0)], .06, 'oranye', lurus=True)
    layar(2.6, 1.25, (.2, .9, 1.5), g_kurva(lambda x: .5+(.04+.42*x)*math.sin(2*math.pi*6*x), warna=('#FF6B6B',), R=.035), kaki=False)
@s('6U.18', 'hutan', -20, 16)
def _():
    alas(8.4, 2.8, 'hutan2'); cyl(1.35, .55, (-2.4, .3, 1.55), 'besi', 'metal', '-y'); cyl(.42, .7, (-2.4, .35, 1.55), 'emas', 'metal', '-y'); [box(.5, .9, 1.1, (-2.4, .3, 0), 'krem')]; txt('H', (-2.4, -.45, 1.55), .55, 'gelap', ext=.02)
    layar(3.0, 2.0, (1.4, .2, 0), lambda w, h: (sumbu(w, h), kurva(lambda x: .9 if x < .15 else .9-.75*(1-math.exp(-(x-.15)*14))+.35*max(0, x-.35), w, h, c='#FF6B6B', R=.035), kurva(lambda x: .9 if x < .15 else .9-.35*(1-math.exp(-(x-.15)*5))+.15*max(0, x-.5), w, h, c='#7CF5B0', R=.045))); pv((3.6, .2, 0), 3, 2, .34)
@s('5U.03', 'pasir', -18, 16)
def _():
    def nose(w, h):
        sumbu(w, h)
        for k, c in ((1, '#4FD6FF'), (.72, '#FFC857')): garis([(-w/2+.2+(w-.5)*k*math.sin(a), .25+(h-.5)*(.5+.5*math.cos(a))*(.9 if k < 1 else 1)) for a in [i*math.pi/30 for i in range(27)]], c, .04)
    layar(3.8, 2.5, (-1.0, .2, 0), nose); trafo((2.0, .2, 0), 'abu', .6); pabrik((3.6, .3, 0), .55); awas((.95, -.55, 0), .6)
@s('5U.07', 'lilac', -18, 16)
def _():
    osiloskop((-2.4, .2, 0), [lambda x: .5+.3*math.sin(4*math.pi*x)+.12*math.sin(20*math.pi*x)+.07*math.sin(28*math.pi*x)], .95); box(1.3, .9, 2.4, (.35, .2, 0), 'putih', bev=.07); txt('FILTER', (.35, -.27, 2.0), .24, 'ungu'); [box(.9, .04, .1, (.35, -.26, .4+i*.22), 'abutua') for i in range(5)]
    layar(2.7, 1.9, (2.8, .2, 0), g_kurva(sinus(2, .38), warna=('#7CF5B0',), R=.05))
@s('6U.05', 'zaitun', -20, 17)
def _():
    klip((-2.5, 0, 0), 1.05, 6, judul='Grid Code'); [centang((-3.2, -.25, 2.05-i*.47), .3, 'hijau') for i in range(3)]; menara((.4, .3, 0), 3.6, s=.9); gedung_negara((3.0, .3, 0), .7, bendera=False); cap((1.7, -.7, 0), .7)
@s('6U.06', 'langit', -28, 24)
def _():
    alas(9, 4.2, 'daun'); [pv((-3.1+i*1.8, .9, .1), 5, 3, .32) for i in range(2)]; [kontainer((-3.0+i*2.1, -1.0, 0), 1.8, 1.05, .9, 'putih', strip='tosca', pintu=2, logo=False) for i in range(2)]; trafo((1.6, -.1, 0), 'abu', .7, besar=True); menara((3.5, .4, 0), 3.4, s=.8)
    tabung_kabel([(-.4, .2, .06), (.4, .1, .06), (1.0, 0, .2)], 'oranye'); tabung_kabel([(.1, -1.0, .06), (.6, -.7, .06), (1.0, -.4, .2)], 'hijau')
@s('6U.08', 'terakota', -20, 17)
def _():
    alas(8.6, 3.2, 'krem'); pabrik((-2.9, .5, 0), .85); genset((.35, .2, 0), 'kuning', .6)
    for i, (c, t) in enumerate((('hijau', 'P1'), ('kuning', 'P2'), ('merah', 'P3'))): box(.72, .6, 1.5-.32*i, (2.2+i*.85, .2, 0), c, 'kilap'); txt(t, (2.2+i*.85, -.12, .4), .3, 'putih')
    silang((3.9, -.35, 1.35), .5); tube([(-1.2, -.6, .05), (.4, -.8, .05), (3.9, -.6, .05)], .06, 'oranye')
