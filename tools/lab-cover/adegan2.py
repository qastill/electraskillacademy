from adegan import *
def alas(w, d, c='daun', h=.16, y=0): box(w, d, h, (0, y, -h), c, 'tanah', .05)
def bus(w, p, c='emas', tebal=.12): box(w, .16, tebal, p, c, 'kilap', .04)
def pmt(p, c='merah', s=1, buka=False):
    with at(*p, s=s):
        box(.7, .6, .8, (0, 0, 0), 'abu', bev=.05); lampu_tanda((0, -.31, .55), c, R=.09); box(.4, .03, .16, (0, -.31, .18), 'hijau' if buka else 'merah')
        for x in (-.2, .2): isolator((x, 0, .8), .7)
# ═══ Distribusi & transmisi ═══
@s('volta-dist-trafo', 'sage', -24, 14)
def _():
    alas(5.6, 2.4); [cyl(.15, 4, (x, .1, 0), 'beton', R2=.11) for x in (-1.1, 1.1)]; box(3.0, .7, .14, (0, .1, 1.45), 'abutua'); box(3.2, .14, .16, (0, .1, 3.7), 'abutua'); trafo((0, .1, 1.6), 'hijautua', .72); [isolator((x, .1, 3.86), .35) for x in (-1.2, 0, 1.2)]
    [tube([(-.47+.47*i, .28, 3.62-.1), (-.9+.9*i, .2, 3.6), (-1.2+1.2*i, .1, 4.3)], .03, 'gelap') for i in range(3)]; box(.8, .5, 1.0, (0, -.2, .25), 'putih', bev=.05); petir((0, -.47, .8), .4, 'kuning', .03); tube([(.3, -.1, 1.6), (.45, -.2, 1.4), (.25, -.2, 1.2)], .06, 'gelap')
@s('wlab-gardu-distribusi', 'terakota', -28, 18)
def _():
    alas(6, 3, 'beton'); box(2.4, 1.8, 2.3, (1.6, .3, 0), 'krem', bev=.03); box(2.7, 2.1, .16, (1.6, .3, 2.3), 'abutua'); [box(.9, .05, 1.7, (1.1+i*1.0, -.61, .1), 'hijautua', bev=.02) for i in range(2)]; petir((1.1, -.66, 1.2), .6, 'kuning', .03); [box(.6, .04, .05, (2.1, -.65, .5+i*.13), 'abu') for i in range(4)]
    trafo((-1.5, .1, 0), 'abu', .95); [tube([(-2.1+.62*i, .34, 2.6), (-1.2+.4*i, .3, 3.2), (.4, .3, 2.0)], .045, c) for i, c in enumerate(('merah', 'kuning', 'gelap'))]
@s('feeder-restore', 'navy', -18, 26)
def _():
    P = [tiang((-3+i*2, .8, 0), 2.6) for i in range(4)]
    for i in range(3): [rentang(P[i][j], P[i+1][j], .22, 'merah' if i == 1 else 'hijau', .03) for j in range(3)]
    petir((0, .4, 3.6), 1.6, '#FFD23F', .16, 'glow', e=2.2); [box(.5, .4, .6, (x, .35, 1.3), c, bev=.05) for x, c in ((-1, 'hijau'), (1, 'hijau'))]; [rumah((x, -1.0, 0), .42, nyala=n) for x, n in ((-2.4, True), (-.1, False), (2.4, True))]
@s('es-t3', 'langit', -16, 30)
def _():
    box(7, 3.6, .15, (0, 0, -.15), 'putih')
    def node(x, y, c): cyl(.3, .16, (x, y, 0), c, 'kilap')
    L = [((-3, 1), (-1.2, 1), 'hijau'), ((-1.2, 1), (.8, 1), 'merah'), ((.8, 1), (2.9, 1), 'hijau'), ((-3, -1), (2.9, -1), 'hijau'), ((2.9, 1), (2.9, -1), 'kuning')]
    for a, b, c in L: tube([(*a, .1), (*b, .1)], .08, c, 'plastik', lurus=True)
    [node(x, y, c) for x, y, c in ((-3, 1, 'biru'), (-3, -1, 'biru'), (2.9, 1, 'abutua'), (2.9, -1, 'abutua'))]
    for x, y, bk in ((-1.2, 1, 1), (.8, 1, 1), (-.5, -1, 0), (2.9, 0, 0)): box(.56, .46, .3, (x, y, 0), 'merah' if bk else 'hijau', 'kilap', .06); box(.1, .1, .7, (x, y, .25), 'gelap', r=(0, 40 if bk else 0, 0)); sph(.1, (x+(.45 if bk else 0), y, .82 if bk else .98), 'kuning', 'kilap')
    petir((-.2, 1, 1.0), 1.1, '#FFC93C', .12, 'glow', e=2)
@s('wlab-gardu-induk', 'abu', -30, 16)
def _():
    alas(7.2, 3.4, 'beton'); q = menara((-3.4, 1.2, 0), 4.6, s=.95); trafo((.6, 0, 0), 'abu', 1.05, besar=True)
    [box(.12, .12, 3.2, (x, 1.1, 0), 'besi', 'metal') for x in (-1.6, 2.6)]; box(4.4, .14, .14, (.5, 1.1, 3.2), 'besi', 'metal'); [isolator((x, 1.1, 3.34), .4) for x in (-.9, .5, 1.9)]; [pmt((-1.5, -.9+.85*i, 0), 'merah', .62) for i in range(2)]; [rentang(q[1+2*i], (-.9+1.4*i, 1.1, 3.75), .25) for i in range(3)]; box(1.4, 1.2, 1.4, (3.0, -.5, 0), 'krem'); box(.5, .04, .9, (3.0, -1.11, 0), 'biru')
@s('manuver-sutet', 'biru', -20, 12)
def _():
    q1 = menara((-2.6, .4, 0), 5, s=1); q2 = menara((2.8, .4, 0), 5, s=1); [rentang(a, b, .45, 'gelap', .022) for a, b in zip(q1, q2)]
    box(1.5, .5, .2, (0, -.8, .0), 'abutua'); [isolator((x, -.8, .2), .9) for x in (-.55, .55)]; box(1.2, .12, .1, (-.08, -.8, 1.55), 'tembaga', 'metal', r=(0, -48, 0)); tag((1.75, -.9, 0), 'STOP', 'BEBAS\nTEGANGAN', .5)
@s('power-sys', 'lilac', -22, 16)
def _():
    alas(7.4, 2.2, 'sage'); menara_dingin((-3.0, .2, 0), .72); q = menara((-1.0, .1, 0), 4.0, s=.85); q2 = menara((1.0, .1, 0), 4.0, s=.85); [rentang(a, b, .25) for a, b in zip(q, q2)]; trafo((2.3, -.2, 0), 'biru', .55); gedung((3.4, .2, 0), 1.0, .9, 5, .8)
@s('bengkel-proteksi', 'hutan', -22, 18)
def _():
    box(6.4, 2.6, .22, (0, 0, -.22), 'coklat'); box(6.4, .16, 3.6, (0, 1.1, 0), 'abutua'); rel(5.6, (0, .9, 2.4)); mcb((-2.5, .6, 1.8), 1, True, 'B10'); mcb((-2.0, .6, 1.8), 1, True, 'C16'); mcb((-1.5, .6, 1.8), 1, False, 'D20'); rcd((-.75, .6, 1.8)); mccb((.5, .6, 1.6), '160 A', .85); relai((2.1, .6, .95), '51', .85)
    kertas((-1.6, -.5, .02), .75, 'I–t', 5, rx=-70, rz=12); [cyl(.13, .7, (.2+i*.4, -.4, .15), 'putih', ax='-y') for i in range(3)]; [cyl(.14, .1, (.2+i*.4, -.36+.0, .15), 'besi', 'metal', '-y') for i in range(3)]; tang_ampere((2.3, -.55, 0), '16.4', .42, None)
@s('es-t4', 'arang', -18, 15)
def _():
    relai((-2.3, 0, 0), '51', 1.15, 'TMS 0.2'); layar(3.6, 2.5, (1.4, .4, 0), g_kurva(lambda x: min(1, .1/(x+.06)), lambda x: min(1, .055/(x+.03)) if x > .02 else 1, lambda x: min(1, .19/(x+.1)), R=.045))
@s('wlab-ocr-gfr', 'pasir', -24, 14)
def _():
    relai((-2.4, 0, .5), '50/51N', 1.05, 'I0> 0.2'); box(2.2, 1, .5, (-2.4, .1, 0), 'abutua')
    for i, c in enumerate(('merah', 'kuning', 'gelap')): x = .3+i*.9; torus(.36, .16, (x, 0, 1.7), 'coklat', 'kilap', 'z'); tube([(x, 0, 0), (x, 0, 3.4)], .11, c, lurus=True); tube([(x, -.45, 1.65), (x-.2, -.9, .9), (-.7, -.8, .4+.12*i), (-1.6, -.5, .7+.1*i)], .035, F3[i])
    with at(3.6, 0, 0): pmt((0, 0, 0), 'merah', 1.7)
@s('wlab-diff-87t', 'plum', -20, 16)
def _():
    trafo((0, .2, 0), 'tosca', 1.0, hv=3); [(torus(.4, .15, (x, 0, 1.4), 'kuning', 'kilap', 'x'), cyl(.09, 1.6, (x-.8, 0, 1.4), 'tembaga', 'metal', 'x')) for x in (-2.3, 2.3)]; relai((0, -1.7, 0), '87T', .62, 'Id 0.02')
    for sx in (-1, 1): tube([(sx*2.3, -.4, 1.2), (sx*2.0, -1.2, .4), (sx*1.2, -1.7, .2), (sx*.6, -1.7, .4)], .05, 'putih')
@s('protection-coord', 'bata', -16, 16)
def _():
    for i, (sz, l) in enumerate(((1.25, '630 A'), (.95, '250 A'), (.68, '100 A'))): mccb((-2.5+i*2.0-.12*i, 0, 0), l, sz)
    mcb((2.75, 0, 0), 1, False, 'C16'); panah((3.0, -.7, 2.1), (3.0, -.7, 1.62), .06, 'kuning'); [panah((-1.45+i*1.8, -.6, .5), (-1.0+i*1.8, -.6, .5), .05, 'kuning') for i in range(3)]
# ═══ Studi sistem ═══
def jaringan3d(P, L, warna, R=.09, bus_c='emas', beban=()):
    for (x, y), c in zip(P, bus_c if isinstance(bus_c, (list, tuple)) else [bus_c]*len(P)): cyl(.32, .3, (x, y, 0), c, 'kilap', bev=.06)
    for (a, b), c in zip(L, warna): tube([(*P[a], .15), (*P[b], .15)], R, c, 'glow', lurus=True, e=1.3)
@s('loadflow', 'teal', -22, 30)
def _():
    box(6.6, 4, .14, (0, 0, -.14), 'arang' if False else 'gelap'); P = [(-2.6, 1.3), (-2.6, -1.3), (0, 1.3), (0, -1.3), (2.5, 0)]; jaringan3d(P, [(0, 1), (0, 2), (1, 3), (2, 3), (2, 4), (3, 4)], ['#4FD6FF', '#7CF5B0', '#7CF5B0', '#FFC857', '#FF8F6B', '#7CF5B0'], .075)
    for (x, y), h, c in zip(P, (1.5, 1.35, 1.2, 1.0, .75), ('biru', 'biru', 'hijau', 'kuning', 'merah')): box(.34, .34, h, (x, y, .3), c, 'kilap', .05)
@s('es-pa2', 'krem', -24, 16)
def _():
    trafo((-2.6, .2, 0), 'abu', .85); tube([(-1.5, -.1, .7), (-.7, -.5, .2), (.6, -.5, .2), (1.6, -.3, .6)], .13, 'gelap'); box(1.4, .9, 2.4, (2.4, .1, 0), 'putih', bev=.07); petir((.2, -.75, 1.5), 1.7, '#FF9A2E', .16, 'glow', e=2.2); dial((2.4, -.36, 1.65), .45, 70, label='kA'); [box(.9, .04, .06, (2.4, -.37, .4+i*.15), 'abutua') for i in range(4)]
@s('es-pa6', 'biru', -26, 34)
def _():
    P = [(2.2*math.cos(a)*1.25, 1.7*math.sin(a)) for a in [i*math.pi/3 for i in range(6)]]; cyl(3.4, .12, (0, 0, -.12), 'birutua')
    L = [(i, (i+1) % 6) for i in range(6)]+[(0, 3), (1, 4)]; jaringan3d(P, L, ['#7CF5B0', '#7CF5B0', '#FFC857', '#4FD6FF', '#7CF5B0', '#FF6B6B', '#4FD6FF', '#FFC857'], .06, ['kuning', 'putih', 'putih', 'kuning', 'putih', 'oranye'])
    for i, (x, y) in enumerate(P): lathe([(.24, 0), (.0, .55)], (x, y, .32), 'putih' if i % 3 else 'emas', 'kilap'); 
@s('aliran-daya', 'pasir', -20, 18)
def _():
    laptop((0, 0, 0), lambda w, h: ([garis([a, b], c, .025, 1.6) for a, b, c in (((-1.1, 1.4), (0, 1.4), '#7CF5B0'), ((-1.1, 1.4), (-1.1, .5), '#4FD6FF'), ((0, 1.4), (.1, .5), '#FFC857'), ((-1.1, .5), (.1, .5), '#7CF5B0'), ((.1, .5), (1.1, .95), '#FF6B6B'), ((0, 1.4), (1.1, .95), '#7CF5B0'))], [box(.34, .05, .1, (x, 0, z-.05), '#FFFFFF', 'glow', .01, e=1.6) for x, z in ((-1.1, 1.4), (0, 1.4), (-1.1, .5), (.1, .5), (1.1, .95))]), 1.25)
    with at(2.9, -.4, 0): [box(.52, .52, .36, (0, 0, i*.42), c, bev=.05) for i, c in enumerate(('tosca', 'emas', 'terakota' if False else 'oranye'))]; [txt(t, (0, -.28, .18+i*.42), .22, 'putih') for i, t in enumerate(('Y', 'V', 'δ'))]
# ═══ Pembangkitan ═══
@s('gen-sinkron', 'navy', -14, 12)
def _():
    dial((0, 0, 2.1), 1.45, 8, 'putih', 'SYNC', zona=('hijau', math.pi/2-.3, .1)); dial((-2.6, 0, 1.5), .85, -25, label='Hz'); dial((2.6, 0, 1.5), .85, -10, label='kV'); [lampu_tanda((-.6+.6*i, 0, .25), 'kuning', i == 1, .17) for i in range(3)]; box(7.2, .2, 4.2, (0, .15, -.15), 'abutua', bev=.08)
@s('wlab-gen-sync', 'sage', -26, 16)
def _(): turbin((-1.0, 0, 0), .9, 'biru'); pmt((2.7, -.2, 0), 'hijau', 1.2); [tube([(.85, -.3+.15*i, 2.0), (1.6, -.3+.1*i, 2.5), (2.5+.12*i, -.2, 2.1)], .055, c) for i, c in enumerate(F3)]; q = menara((4.4, .6, 0), 4.2, s=.8)
@s('es-t7', 'kuning', -16, 18)
def _():
    for i, (h, c) in enumerate(((.7, 'hijau'), (1.1, 'tosca'), (1.7, 'biru'), (2.5, 'ungu'), (3.3, 'merah'))): box(1.0, .9, h, (-2.5+i*1.12, 0, 0), c, 'kilap', .06); koin((-2.5+i*1.12, -.0, h), 1+i, .75)
    tube([(-3.2, -.65, 2.0), (2.7, -.65, 2.0)], .045, 'gelap', lurus=True); txt('λ', (3.0, -.65, 2.05), .7, 'gelap', ext=.04)
@s('dispatch-unit', 'hutan', -24, 17)
def _():
    pabrik((-2.2, .4, 0), .85, 'krem'); menara_dingin((.6, .7, 0), .95); kincir((2.7, .4, 0), 4.0, .8); layar(2.4, 1.3, (.9, -1.4, 0), g_batang([.9, .7, .5, .35], ['#7CF5B0', '#4FD6FF', '#FFC857', '#FF8F6B']), kaki=False, s=.9)
@s('ed-uc', 'langit', -18, 18)
def _():
    R = [(0, 24, 'biru'), (4, 22, 'tosca'), (7, 21, 'kuning'), (16, 22, 'merah')]; box(6.4, .2, 3.2, (0, .2, 0), 'putih', bev=.06)
    for i, (a, b, c) in enumerate(R): box((b-a)*.24, .22, .48, (-2.9+(a+b)/2*.24, -.02, .3+i*.68), c, 'kilap', .08)
    [box(.02, .03, 2.9, (-2.9+i*.96, .08, .15), 'abu', bev=0) for i in range(7)]; [cyl(.3, .22, (-3.75, .2, .54+i*.68), c, 'kilap', '-y') for i, (_, _, c) in enumerate(R)]
@s('es-pa8', 'plum', -20, 20)
def _():
    x = -3.0
    for w, h, c in ((1.2, .5, 'kuning'), (.9, .8, 'langit'), (1.3, 1.3, 'tosca'), (1.0, 2.0, 'oranye'), (.8, 2.9, 'merah')): box(w-.05, 1.0, h, (x+w/2, 0, 0), c, 'kilap', .05); x += w
    tube([(-3.1, -.6, 1.95), (1.3, -.6, 1.95)], .05, 'putih', 'plastik', lurus=True); tube([(1.3, -.6, 0), (1.3, -.6, 3.2)], .05, 'putih', 'plastik', lurus=True); sph(.16, (1.3, -.6, 1.95), 'emas', 'metal'); koin((-2.6, -1.1, 0), 5, .9); koin((-1.7, -1.2, 0), 3, .9); txt('Rp', (2.75, -.2, 3.3), .6, 'emas', ext=.05)
# ═══ PLTS ═══
@s('volta-plts-string', 'langit', -20, 28)
def _():
    for i in range(4): pv((-3.3+i*2.2, 0, 0), 4, 5, .42, 30)
    for i in range(3): tube([(-2.7+i*2.2, .3, .7), (-2.2+i*2.2, -.3, .25), (-1.7+i*2.2, .3, .7)], .05, 'merah' if i % 2 else 'hitam')
    txt('+', (-4.5, -.3, .5), .7, 'merah', ext=.04); txt('–', (4.5, -.3, .5), .7, 'hitam', ext=.04)
@s('volta-plts-combiner', 'terakota', -24, 22)
def _():
    [pv((-2.2, y, 0), 6, 3, .4, 30) for y in (-.9, 1.3)]; box(1.5, .7, 1.7, (1.9, 0, .5), 'abu', bev=.06); [box(.1, .1, .5, (1.9+x, 0, 0), 'gelap') for x in (-.5, .5)]; [box(.24, .2, .75, (1.6+i*.3, -.36, 1.0), 'putih', bev=.03) for i in range(3)]
    for y, z in ((-.9, .75), (1.3, 1.0)): tube([(-.95, y, .6), (0, y*.6, .25), (.9, -.0, .6), (1.4, -.3, z)], .055, 'merah'); 
    tube([(1.9, -.35, .7), (2.4, -.8, .25), (3.3, -.6, .15)], .09, 'merah')
@s('volta-plts-ongrid', 'biru', -24, 18)
def _():
    pv((-2.9, .2, 0), 5, 4, .4, 32); mcb((-.75, 0, .5), 2, True, 'DC 32'); box(.9, .5, .5, (-.75, .1, 0), 'abutua'); inverter((1.0, .1, .4), .95, '5 kW'); q = tiang((3.0, .4, 0), 3.4); tube([(-1.9, 0, .6), (-1.4, -.6, .5), (-.95, -.4, .66)], .05, 'merah'); tube([(-.55, -.4, .66), (0, -.7, .4), (.6, -.2, .3)], .05, 'merah'); tube([(1.4, -.1, .3), (2.1, -.5, .3), (2.8, .2, 1.6), (2.9, .3, 3.2)], .05, 'gelap')
@s('es-t10', 'hutan', -26, 24)
def _():
    rumah((0, .4, 0), 1.35); 
    with at(-1.02, .4, 2.76, ry=-33.3): [box(.72, .8, .07, (-.4+i*.78, -.92+j*.9, .02), '#1B4A8C', 'kilap', .02) for i in range(2) for j in range(3)]
    koin((2.6, -1.0, 0), 6, .95); koin((3.4, -.7, 0), 3, .95); kalkulator((-2.9, -1.2, 0), .7, '3.200')
@s('wlab-pv-gridtie', 'kuning', -24, 16)
def _():
    pv((-3.2, .3, 0), 4, 4, .42, 30); box(.8, .5, 1.2, (-1.6, .1, .5), 'abu', bev=.05); petir((-1.6, -.18, 1.1), .45, 'kuning', .03); inverter((0, .1, .5), .85); kwh((1.7, .1, .5), '←→ 12.4', .72); q = menara((3.6, .5, 0), 4.0, s=.8)
    for a, b in ((-2.5, -1.7), (-1.4, -.4), (.45, 1.4), (2.1, 3.2)): tube([(a, -.1, .7), ((a+b)/2, -.55, .3), (b, -.15, .55)], .055, 'merah' if a < 0 else 'gelap')
@s('pv-string', 'plum', -22, 18)
def _():
    pv((-1.9, .2, 0), 6, 5, .42, 34); txt('Voc', (-1.9, -.5, .2), .4, 'emas', ext=.03)
    layar(2.9, 2.0, (1.9, 0, 0), lambda w, h: (sumbu(w, h), kurva(lambda x: .78*(1-math.exp((x-1)*14)) if x < 1 else 0, w, h, c='#4FD6FF', R=.04), kurva(lambda x: x*.95*(1-math.exp((x-1)*14)), w, h, c='#FFC857', R=.03)))
    sph(.13, (2.75, -.25, 2.1), '#FF6B6B', 'glow', e=2)
@s('es-pa3', 'pasir', -18, 16)
def _():
    matahari((-3.2, .2, 3.0), .5); box(6.8, .8, .16, (0, 0, -.16), 'krem')
    v = [2.6, 2.35, 2.05, 1.9, 1.75, 1.62]; prev = None
    for i, h in enumerate(v):
        x = -2.3+i*1.02; box(.8, .7, h, (x, 0, 0), 'biru' if i else 'kuning', 'kilap', .05)
        if prev: box(.8, .7, prev-h-.03, (x, 0, h+.02), 'merah', 'kilap', .03)
        prev = h
@s('pv-bess', 'mint', -26, 18)
def _():
    gedung((-1.6, .6, 0), 2.6, 1.8, 3, 1.0, 'krem', 5); [pv((-2.3+i*1.4, .5, 1.95), 3, 3, .36, 18, False) for i in range(2)]; kontainer((2.2, -.2, 0), 2.6, 1.5, 1.2, s=1, pintu=3); laptop((.3, -2.0, 0), g_kurva(lonceng(), lambda x: .3+.5*x*x), .55); tube([(-.2, -.3, .4), (.4, -.6, .1), (1.0, -.4, .3)], .07, 'oranye')
@s('es-pa9', 'teal', -10, 42)
def _():
    m = daratan((94.5, -11.2, 141.2, 6.0), .2, h=.14, c='hutan2', sorot='360', c2='sage'); R = random.Random(3)
    for lo, la, n in ((107.3, -6.7, 1.3), (110.4, -7.2, .8), (115.1, -8.4, .7), (119.6, -4.2, .8), (123.6, -10.0, .7), (98.7, 3.4, .8), (104.7, -3.0, .9), (116.6, -1.0, .8), (139.9, -4.0, .7)):
        x, y, z = m(lo, la)
        with at(x, y, z, s=.62*n): pv((0, 0, 0), 3, 3, .32, 30)
    matahari((4.2, 1.9, 1.3), .32)
@s('wlab-hybrid-green', 'zaitun', -26, 17)
def _():
    alas(7, 3); pv((-2.6, -.3, 0), 5, 3, .42, 30); inverter((0, -.2, .4), .85, 'Hybrid'); box(1.1, .5, .4, (0, -.2, 0), 'abutua'); q = tiang((1.9, .7, 0), 3.6); rumah((3.0, -.4, 0), .6); kincir((-1.2, 1.1, 0), 4.0, .75, 40); tube([(-1.5, -.6, .3), (-1, -.9, .15), (-.4, -.5, .3)], .05, 'merah'); tube([(.4, -.5, .3), (1.3, -1, .1), (2.3, -.9, .2)], .05, 'gelap')
@s('es-pa1', 'lilac', -28, 26)
def _():
    lathe([(2.75, 0), (2.6, .22), (2.4, .34), (0, .38)], (0, 0, -.3), 'pasir', 'tanah'); lathe([(2.35, 0), (2.2, .16), (0, .22)], (0, 0, 0), 'daun', 'tanah'); 
    with at(0, 0, .15): pv((-1.4, -.7, 0), 4, 3, .4, 28); kincir((-.6, 1.2, 0), 4.0, .8, 25); genset((1.4, 1.0, 0), 'oranye', .45); baterai((1.1, -.9, 0), .55); rumah((.1, -.1, 0), .42); pohon((2.1, .1, 0), .7)
@s('es-pa7', 'navy', -16, 18)
def _():
    n = 24
    for i in range(n):
        x = -3.6+i*.31; pvv = max(0, math.sin((i-5.5)/12.5*math.pi))*1.5 if 6 <= i <= 18 else 0; b = BEBAN[i]*2.3; hydro = .55; z = 0
        for h, c in ((hydro, 'biru'), (min(pvv, max(0, b-hydro)), 'kuning'),): 
            if h > .03: box(.27, .6, h, (x, 0, z), c, 'kilap', .02); z += h
        sisa = b-z
        if sisa > .04: box(.27, .6, sisa, (x, 0, z), 'hijau' if i >= 18 else 'abu', 'kilap', .02)
    matahari((-.2, .3, 3.1), .36); sph(.3, (3.2, .3, 3.1), 'krem', 'glow', e=1.2)
# ═══ BESS ═══
@s('volta-bess-series', 'hutan', -18, 20)
def _():
    for i in range(4): baterai((-3.3+i*2.2, 0, 0), .92, 'oranye', '12 V', 3)
    for i in range(3): tube([(-2.7+i*2.2, 0, 1.4), (-2.2+i*2.2, 0, 1.85), (-1.7+i*2.2, 0, 1.4)], .09, 'tembaga', 'metal')
    txt('48 V', (0, 0, 2.5), .7, 'emas', ext=.05)
@s('volta-bess-parallel', 'bata', -26, 26)
def _():
    for i in range(3): baterai((0, 1.7-i*1.7, 0), 1.15, 'tosca', '200 Ah', 4)
    for x, c in ((-.75, 'merah'), (.75, 'hitam')): tube([(x, 1.7, 1.7), (x, 0, 1.75), (x, -1.7, 1.7)], .09, c); tube([(x, -1.7, 1.7), (x*1.6, -2.3, 1.5), (x*2.4, -2.5, .6)], .09, c)
@s('volta-bess-bms', 'langit', -22, 18)
def _():
    [baterai((-2.3, 0, i*1.05), .85, 'hijau', '51,2 V', 4-i) for i in range(2)]
    with at(.1, -.1, .4): box(1.5, .5, 1.3, (0, 0, 0), 'birutua', bev=.05); txt('BMS', (0, -.27, 1.0), .32, 'putih'); [lampu_tanda((-.45+i*.3, -.26, .55), 'hijau' if i < 3 else 'merah', R=.06) for i in range(4)]; [cyl(.05, .04, (-.55+i*.18, -.25, .2), 'emas', 'metal', '-y') for i in range(7)]
    inverter((2.3, 0, .3), .95, 'PCS'); [tube([(-1.5, -.4, .4+.12*i), (-1.0, -.7, .3+.1*i), (-.5, -.4, .55)], .045, c) for i, c in enumerate(('merah', 'hitam', 'kuning'))]; [tube([(.8, -.35, .6), (1.2, -.7, .35-.08*i), (1.9, -.2, .2)], .055, c) for i, c in enumerate(('merah', 'hitam'))]
@s('wlab-bess', 'abu', -26, 16)
def _(): kontainer((-1.9, 0, 0), 3.8, 2.1, 1.7, pintu=4); kontainer((1.3, .1, 0), 1.6, 1.7, 1.4, 'krem', pintu=2, strip='biru', logo=False); trafo((3.2, 0, 0), 'abutua', .72); box(8.2, 2.6, .12, (.2, 0, -.12), 'beton'); [tube([(a, -.8, .3), ((a+b)/2, -1.2, .1), (b, -.7, .3)], .08, 'oranye') for a, b in ((0, .6), (2.0, 2.6))]
@s('wlab-bess-dccoupled', 'terakota', -24, 20)
def _():
    pv((-2.6, .4, 0), 5, 4, .4, 30); baterai((-2.4, -1.5, 0), .75); bus(3.2, (.4, -.6, .7), 'merah'); bus(3.2, (.4, -.6, .4), 'hitam'); [box(.12, .3, .9, (x, -.5, 0), 'putih') for x in (-.9, 1.7)]; txt('DC BUS', (.4, -.75, 1.12), .34, 'putih', ext=.02); inverter((3.0, -.3, .3), .95, 'Hybrid')
    tube([(-1.6, .2, .6), (-1.3, -.3, .5), (-1.0, -.6, .7)], .055, 'merah'); tube([(-1.75, -1.6, .9), (-1.3, -1.3, .9), (-.9, -.7, .7)], .055, 'merah'); tube([(1.9, -.7, .75), (2.3, -.9, .4), (2.6, -.4, .2)], .055, 'merah')
@s('bess-puncak', 'arang', -18, 18)
def _():
    for i, v in enumerate(BEBAN): 
        x = -3.6+i*.31; h = v*2.8; k = min(h, 2.05); box(.27, .5, k, (x, 0, 0), 'biru', 'kilap', .02)
        if h > k: box(.27, .5, h-k, (x, 0, k+.02), 'hijau', 'kilap', .02)
    box(7.7, .04, .05, (0, -.32, 2.05), 'merah', 'glow', .01, e=1.6); baterai((-2.4, -1.4, 0), .72, 'hijau', 'BESS')
@s('es-t15', 'kuning', -26, 16)
def _():
    gedung((-1.7, .3, 0), 2.0, 1.5, 6, .85, 'birutua'); kontainer((1.4, -.2, 0), 2.9, 1.5, 1.2, pintu=3); koin((3.3, -.9, 0), 7, .9)
    P = [(-.6+i*.18, .35, 2.2+1.3*lonceng(.55, .2)(i/20)) for i in range(21)]; tube(P, .06, 'merah', 'plastik'); tube([(-.6, .35, 2.85), (3.0, .35, 2.85)], .045, 'putih', 'plastik', lurus=True)
@s('bess-jaringan', 'biru', -18, 15)
def _():
    dial((-2.1, 0, 1.6), 1.35, -28, label='49.6 Hz', zona=('hijau', math.pi/2-.35, .11)); layar(3.0, 2.0, (1.9, .2, 0), lambda w, h: (sumbu(w, h), garis([(-w/2+.2, h*.8), (w/2-.2, h*.8)], '#5B7388', .012, 1), kurva(lambda x: .85 if x < .2 else .85-.6*math.exp(-((x-.36)/.11)**2)-.12*(1-math.exp(-(x-.2)*9)), w, h, c='#FF6B6B', R=.035), kurva(lambda x: .85 if x < .2 else .85-.24*math.exp(-((x-.31)/.08)**2)-.05*(1-math.exp(-(x-.2)*9)), w, h, c='#7CF5B0', R=.035)))
# ═══ EV ═══
@s('es-t12', 'langit', -22, 16)
def _():
    mobil((-.8, 0, 0), 'merah', 1.0); charger((1.9, .3, 0), .95, 'AC 22 kW'); steker((1.9, -.15, 1.2), (.7, -.7, .9), turun=.55); 
    with at(3.4, -.3, .1): cyl(.75, .16, (0, 0, .8), 'putih', ax='-y'); torus(.75, .07, (0, -.08, .8), 'gelap', ax='y'); box(.06, .04, .5, (0, -.2, .8), 'gelap'); box(.38, .04, .06, (.17, -.2, .78), 'merah')
@s('volta-ev-ac', 'sage', -24, 16)
def _():
    dinding(5.6, 3.4, 'putih', .6)
    with at(-1.4, .3, 1.0): box(1.5, .5, 1.9, (0, 0, 0), 'gelap', bev=.2); torus(.42, .05, (0, -.27, 1.25), '#7CF5B0', 'glow', 'y', e=1.8); petir((0, -.3, 1.25), .45, '#7CF5B0', .02, 'glow', e=1.6); cyl(.22, .2, (0, -.2, .45), 'abutua', ax='-y')
    rcd((1.0, .2, 1.1)); box(1.3, .3, 2.0, (1.0, .45, .85), 'abu'); tube([(-1.4, -.1, 1.45), (-1.2, -.7, .7), (-.2, -.9, .3), (.3, -1.2, .6)], .08, 'hitam'); cyl(.2, .6, (.3, -1.2, .5), 'hitam', R2=.15); cyl(.23, .22, (.3, -1.2, 1.05), 'biru')
    tube([(1.1, -.15, 1.2), (1.5, -.4, .6), (2.1, -.2, .35)], .06, 'PE'); simbol_arde((2.3, -.2, -.05), .5)
@s('ev-sesi', 'plum', -20, 16)
def _():
    mobil((1.0, .7, 0), 'putih', 1.1); layar(2.8, 1.6, (-2.5, -.9, 0), lambda w, h: (sumbu(w, h), kurva(lambda x: .85 if x < .55 else .85*math.exp(-(x-.55)*4), w, h, c='#7CF5B0', R=.04)), kaki=False, s=.95)
    with at(1.7, -1.5, 0): box(1.4, .5, .75, (0, 0, 0), 'gelap', bev=.1); [box(.2, .04, .5, (-.42+i*.28, -.26, .12), 'hijau' if i < 3 else 'abutua', 'glow' if i < 3 else 'plastik', .02, e=1.6) for i in range(4)]; box(.12, .3, .3, (.76, 0, .22), 'gelap')
@s('wlab-spklu-dc', 'oranye' if False else 'terakota', -28, 16)
def _(): charger((-1.9, 0, 0), 1.15, 'DC 120 kW', 'gelap', 3.1); trafo((-4.1, .6, 0), 'abu', .7); mobil((1.4, -.2, 0), 'tosca', 1.05, 180); steker((-1.4, -.5, 1.3), (.2, -.95, .95), 'oranye', .7, .08); tube([(-3.2, 0, .3), (-2.8, -.4, .1), (-2.4, -.3, .3)], .08, 'gelap')
# ═══ Hidrogen, sampah ═══
@s('es-t14', 'mint', -20, 18)
def _():
    for i, (dx, dz) in enumerate(((-.68, .5), (.68, .5))): sph(.42, (-1.5+dx, 0, 2.1+dz), 'putih', 'kilap'); txt('H', (-1.5+dx, -.44, 2.1+dz), .36, 'biru')
    sph(.72, (-1.5, 0, 2.0), 'merah', 'kilap'); txt('O', (-1.5, -.74, 2.0), .5, 'putih'); elektroliser((1.4, 0, .3), 1.1); tube([(-1.5, 0, 1.2), (-1.4, -.2, .5), (-.3, -.1, .4)], .09, 'biru'); petir((1.4, 0, 2.6), 1.0, 'kuning', .12); [sph(R, (2.9+x, -.2, 1.6+z), 'langit', 'kaca') for x, z, R in ((.1, .2, .16), (.35, .7, .2), (.05, 1.1, .13), (.4, 1.5, .24))]
@s('wlab-h2-electrolyzer', 'navy', -24, 17)
def _():
    box(1.7, .9, 2.4, (-2.5, .1, 0), 'putih', bev=.07); txt('AC→DC', (-2.5, -.37, 1.95), .28, 'birutua'); dial((-2.5, -.35, 1.15), .42, 40, label='kA'); elektroliser((.5, 0, 0), 1.0); tabung((3.2, .1, 0), 'putih', .95)
    tube([(-1.7, -.3, .8), (-1.3, -.7, .6), (-.9, -.5, .7)], .09, 'merah'); tube([(-1.7, -.3, .5), (-1.2, -.9, .3), (1.6, -.9, .3), (1.85, -.5, .6)], .09, 'hitam'); tube([(1.9, .3, 1.4), (2.4, .3, 2.6), (3.2, .1, 2.8)], .07, 'besi', 'metal')
@s('h2-pabrik', 'pasir', -26, 24)
def _():
    alas(7.4, 4); [pv((-2.6, y, 0), 6, 2, .4, 26) for y in (-1.4, -.2, 1.0)]; box(1.9, 1.5, 1.5, (.4, .5, 0), 'putih'); txt('H₂', (.4, -.28, .85), .6, 'tosca', ext=.03); [cyl(.42, 2.2, (2.9, -1.0+i*1.0, .55), 'putih', 'kilap', '-y', bev=.18, r=(0, 90, 0)) if False else lathe([(.05, 0), (.36, .12), (.42, .4), (.42, 1.9), (.36, 2.18), (.05, 2.3)], (1.75, -1.1+i*1.05, .55), 'putih', 'kilap', r=(0, 90, 0)) for i in range(3)]; [box(.1, .6, .3, (x, -1.1+i*1.05, 0), 'abutua') for i in range(3) for x in (2.2, 3.5)]
@s('lcoh-hidrogen', 'lilac', -20, 17)
def _():
    tabung((-2.1, 0, 0), 'putih', 1.2); koin((-.4, -.4, 0), 8, 1.1); koin((.75, -.6, 0), 5, 1.1); layar(2.6, 1.8, (2.4, .4, 0), lambda w, h: (sumbu(w, h), kurva(lambda x: .12+.8*(2*x-1.15)**2, w, h, c='#FFC857', R=.04))); txt('Rp/kg', (.2, -.4, 1.9), .42, 'birutua', ext=.03)
@s('wte-komposisi', 'zaitun', -20, 24)
def _():
    V = [('daun', 'Organik', 1.9), ('biru', 'Plastik', 1.1), ('pasir', 'Kertas', .9), ('abu', 'Lain', .6)]; R = random.Random(5)
    for i, (c, n, h) in enumerate(V):
        x = -2.7+i*1.8; box(1.35, 1.1, 1.3, (x, 0, 0), c, bev=.08); box(1.45, 1.2, .14, (x, 0, 1.25), 'gelap'); txt(n, (x, -.57, .65), .27, 'putih' if c != 'pasir' else 'gelap')
        for j in range(int(h*9)): a = R.uniform(.16, .3); box(a, a, a, (x+R.uniform(-.45, .45), R.uniform(-.35, .35), 1.3+R.uniform(0, h*.45)), R.choice([c, 'putih', c, 'krem']), bev=.03, r=(R.uniform(0, 90), R.uniform(0, 90), 0))
@s('es-t13', 'bata', -24, 17)
def _():
    pabrik((1.4, .4, 0), 1.15, 'putih', cerobong=1)
    with at(-2.5, -.2, 0): box(1.9, 1.1, 1.3, (-.3, 0, .45), 'hijau', bev=.08); box(.85, 1.05, 1.0, (1.15, 0, .4), 'kuning', bev=.12); box(.06, .85, .4, (1.58, 0, .85), 'layar', 'kilap'); [cyl(.32, .2, (x, y+.1, .32), 'hitam', 'karet', '-y') for x in (-.8, 1.0) for y in (-.5, .5)]; cyl(.42, .05, (-.3, -.56, 1.1), 'putih', ax='-y')
    petir((3.6, -.5, 1.4), 1.4, 'kuning', .16)
@s('wlab-wte-genset', 'sage', -26, 17)
def _():
    cyl(1.2, 1.1, (-2.6, .5, 0), 'hijautua'); lathe([(1.2, 0), (1.05, .5), (.65, .85), (0, 1.0)], (-2.6, .5, 1.1), 'krem', 'plastik'); genset((.6, 0, 0), 'hijau', .9); trafo((3.3, .1, 0), 'abu', .8); tube([(-1.5, .1, .7), (-1.2, -.2, .5), (-.8, 0, .8)], .12, 'kuning', 'plastik'); [tube([(1.8, -.35, 1.4+.1*i), (2.2, -.7, .8), (2.7, -.3, 1.7)], .045, c) for i, c in enumerate(F3)]
