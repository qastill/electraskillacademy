from parts import *
BG = dict(navy='#17324F', teal='#1D5560', hutan='#2F5D4A', terakota='#C4694A', kuning='#E3B04B', krem='#E7D8BC', langit='#8FC1DE', sage='#B5CBB7', lilac='#B9AEDD', plum='#5B3A63',
  pasir='#D8C09A', abu='#D5DCDD', pink='#E8B7AE', mint='#A9D8C8', biru='#3E6FB0', arang='#2B3138', bata='#8E3B34', zaitun='#8A8F4E')
A = {}
def s(id, bg, az=-24, el=17, **k):
    def d(f): A[id] = (f, bg, az, el, k); return f
    return d
def papan(w, d, c='pasir', h=.14, p=(0, 0, 0)): box(w, d, h, (p[0], p[1], p[2]-h), c, bev=.05)
def dinding(w, h, c='krem', y=.3): box(w, .2, h, (0, y, 0), c, bev=.03)
F3 = ('L1', 'L2', 'L3')
def sinus(f=1, a=.42, ph=0): return lambda x: .5+a*math.sin(2*math.pi*f*x+ph)
def lonceng(c=.5, w=.16): return lambda x: math.exp(-((x-c)/w)**2)
BEBAN = [.35, .32, .3, .3, .36, .48, .55, .5, .52, .58, .6, .62, .6, .58, .6, .64, .7, .82, .95, 1, .9, .74, .55, .42]

# ═══ Dasar listrik ═══
@s('volta-lampu1', 'navy')
def _():
    papan(5, 2.4); bohlam((1.3, 0, .15), s=1.5); cyl(.5, .15, (1.3, 0, 0), 'gelap')
    with at(-1.4, 0, 0): saklar(rz if False else (0, 0, 0), 1, (1,), 1.15)
    tube([(-.6, -.2, .06), (.2, -.7, .06), (.9, -.3, .06)], .06, 'L1'); tube([(-2.4, -.3, .06), (-2.2, -.8, .06), (-.5, -.95, .06), (1.6, -.8, .06), (1.6, -.4, .06)], .06, 'N')
@s('volta-seri', 'arang')
def _():
    papan(5.6, 1.8, 'krem')
    for x in (-1.3, 1.3): cyl(.45, .15, (x, 0, 0), 'gelap'); bohlam((x, 0, .15), s=1.25, e=.7, c='#C77A2E')
    tube([(-2.7, -.2, .06), (-2, -.5, .06), (-1.6, -.2, .06)], .06, 'L1'); tube([(-1.0, -.2, .06), (0, -.55, .06), (1.0, -.2, .06)], .06, 'merah'); tube([(1.6, -.2, .06), (2.1, -.5, .06), (2.7, -.2, .06)], .06, 'N')
@s('volta-paralel', 'teal', -30, 24)
def _():
    papan(5, 3.4, 'krem')
    for y in (.8, -.8): cyl(.45, .15, (.4, y, 0), 'gelap'); bohlam((.4, y, .15), s=1.15, e=3); tube([(-1.8, 0, .06), (-1.2, y*.9, .06), (.0, y, .06)], .06, 'L1'); tube([(.8, y, .06), (1.6, y*.9, .06), (2.1, 0, .06)], .06, 'N')
    for x, c in ((-1.8, 'L1'), (2.1, 'N')): cyl(.14, .12, (x, 0, 0), 'emas', 'metal'); tube([(x, 0, .06), (x*1.35, 0, .06)], .06, c)
@s('volta-bel', 'terakota')
def _():
    dinding(5, 3.4)
    with at(1.2, .1, 1.9): lathe([(1.0, 0), (.96, .12), (.75, .4), (.4, .56), (0, .6)], (0, 0, 0), 'emas', 'metal', r=(90, 0, 0)); cyl(.12, .14, (0, -.55, 0), 'besi', 'metal', '-y')
    box(.5, .3, .5, (1.2, 0, .35), 'gelap'); sph(.14, (.55, -.35, .95), 'besi', 'metal'); tube([(1.2, -.1, .6), (.85, -.3, .7), (.55, -.35, .95)], .04, 'besi', 'metal')
    with at(-1.4, .15, 1.0): box(1.1, .14, 1.4, (0, 0, 0), 'putih', bev=.08); tombol((0, -.1, .7), 'emas', s=1.2)
    for i in range(3): torus(.75+.28*i, .04, (2.3, 0, 2.0), 'putih', ax='y', bag=.18, mulai=-.56)
    tube([(-1.4, .1, 1.0), (-1.4, 0, .3), (0, -.1, .15), (1.0, 0, .4)], .05, 'L1')
@s('volta-star', 'plum', 0, 20)
def _():
    sph(.24, (0, 0, 1.6), 'emas', 'metal')
    for a, c, l in ((90, 'L1', 'L1'), (210, 'L2', 'L2'), (330, 'L3', 'L3')):
        x, z = math.cos(math.radians(a)), math.sin(math.radians(a))
        with at(x*1.35, 0, 1.6+z*1.35, ry=90-a): cyl(.32, 1.1, (0, 0, -.55), 'krem', bev=.08); [torus(.33, .05, (0, 0, -.38+i*.15), 'tembaga', 'metal') for i in range(6)]
        tube([(0, 0, 1.6), (x*.8, 0, 1.6+z*.8)], .06, c); tube([(x*1.9, 0, 1.6+z*1.9), (x*2.35, 0, 1.6+z*2.35)], .06, c); sph(.2, (x*2.45, 0, 1.6+z*2.45), c, 'kilap')
    txt('Y', (1.6, -.1, 2.9), .9, 'emas', ext=.06)
@s('volta-delta', 'hutan', 0, 20)
def _():
    P = [(math.cos(math.radians(a))*1.9, math.sin(math.radians(a))*1.9+1.6) for a in (90, 210, 330)]
    for i in range(3):
        (x1, z1), (x2, z2) = P[i], P[(i+1) % 3]; tube([(x1, 0, z1), (x2, 0, z2)], .055, F3[i]); a = math.degrees(math.atan2(x2-x1, z2-z1))
        with at((x1+x2)/2, 0, (z1+z2)/2, ry=a): cyl(.32, 1.2, (0, 0, -.6), 'krem', bev=.08); [torus(.33, .05, (0, 0, -.42+j*.17), 'tembaga', 'metal') for j in range(6)]
        sph(.24, (x1, 0, z1), 'emas', 'metal'); tube([(x1, 0, z1), (x1*1.35, 0, (z1-1.6)*1.35+1.6)], .06, F3[i])
    txt('Δ', (0, -.1, 1.55), .95, 'emas', ext=.06)
@s('circuits', 'kuning', -20, 38)
def _():
    box(5.4, 3, .22, (0, 0, -.22), 'putih', bev=.06); R = random.Random(2)
    for i in range(24):
        for j in range(12): cyl(.045, .012, (-2.5+i*.217, -1.25+j*.217+(.1 if j > 5 else 0), 0), 'abutua', seg=10)
    for y, c in ((1.42, 'merah'), (-1.42, 'biru')): box(5, .03, .012, (0, y, 0), c, bev=0)
    resistor((-1.3, .5, 0), 1.1); resistor((-.2, -.6, 0), 1.1, 90, ('merah', 'ungu', 'oranye', 'emas')); elko((1.0, .55, 0), .9); lathe([(.2, 0), (.2, .4), (.14, .55), (0, .6)], (1.9, -.5, .15), 'merah', 'glow', e=2)
    for a, b, c in (((-2.2, 1.0, 0), (-.9, 1.1, 0), 'kuning'), ((-1.9, -.9, 0), (1.4, -1.0, 0), 'hijau'), ((.2, .9, 0), (1.9, .9, 0), 'merah')): tube([a, (a[0]+.1, a[1], .5), ((a[0]+b[0])/2, (a[1]+b[1])/2, .8), (b[0]-.1, b[1], .5), b], .05, c)
@s('analog', 'plum', -28, 34)
def _():
    pcb(5, 3, c='#1B5E86'); 
    with at(-.2, 0, .1): chip((0, 0, 0), 1.5, 1.0, 4, 'OP-AMP', 1.1, dip=True)
    resistor((-1.7, .8, .1), .8); resistor((-1.7, -.7, .1), .8, 0, ('kuning', 'ungu', 'hitam', 'emas')); elko((1.4, .8, .1), .85, 'hitam', 1.1, '100µF'); elko((1.95, -.4, .1), .6, 'biru', .9, '10µF')
    poly([(-.6, -.6), (-.6, .6), (.6, 0)], .22, (.95, -.95, .75), 'kuning', face='-y')
    with at(1.0, -1.35, .4): garis([(-.9+i*.05, .35+.28*math.sin(i*.5)) for i in range(38)], '#7CF5B0', .035)
# ═══ Instalasi ═══
@s('volta-mcb1', 'langit')
def _():
    with at(-1.4, 0, .4): rel(1.2, (0, .4, .6)); mcb((0, 0, 0), 1, True, 'C10')
    cyl(.5, .15, (1.4, 0, .4), 'gelap'); bohlam((1.4, 0, .55), s=1.3)
    papan(5, 1.8, 'krem', .14, (0, 0, .14)); box(1.1, .5, .3, (-1.4, .1, .1), 'abutua')
    tube([(-2.6, -.2, 2.9), (-1.9, -.5, 2.7), (-1.45, -.5, 2.3), (-1.4, -.38, 1.75)], .06, 'L1'); tube([(-1.4, -.38, .56), (-1.3, -.8, .3), (0, -.9, .22), (1.1, -.4, .3)], .06, 'L1')
@s('volta-soket', 'pink')
def _():
    dinding(5, 3.4, 'putih'); stopkontak((-1.0, .12, .9), 1.25)
    with at(1.35, -.3, 1.1): cyl(.5, .5, (0, .2, .7), 'gelap', ax='-y', bev=.1); [cyl(.075, .5, (x, .65, .7), 'emas', 'metal', '-y') for x in (-.2, .2)]; tube([(0, -.3, .7), (0, -.9, .5), (.5, -1.0, -.4), (1.2, -.6, -1.0)], .1, 'gelap')
    tube([(-1.0, .05, .95), (-1.0, -.15, .5), (-.6, -.25, .15)], .07, 'PE'); simbol_arde((-.3, -.3, 0), .5)
@s('volta-seri2', 'biru')
def _():
    dinding(5.4, 3.6, 'krem'); saklar((-1.3, .12, .8), 2, (1, 0), 1.3)
    for x, n in ((.8, True), (2.0, False)): 
        with at(x, -.2, 3.1): bohlam((0, 0, 0), n, .85, gantung=True)
    tube([(-1.5, .1, 2.7), (-1.4, .05, 3.1), (0, .0, 3.35), (.8, -.1, 3.5)], .045, 'L1'); tube([(-1.1, .1, 2.7), (-1.0, .05, 2.95), (.5, .0, 3.15), (2.0, -.1, 3.5)], .045, 'L2')
@s('volta-tukar', 'terakota', -28, 16)
def _():
    for i in range(6): box(1.9, .55, .36*(i+1), (-.75+i*.55, .5, 0), 'pasir' if i % 2 else 'krem', bev=.02, r=(0, 0, 90))
    with at(-1.75, -.55, 0): box(.6, .2, 1.5, (0, .1, 0), 'putih'); saklar((0, -.04, .75), 1, (1,), .52)
    with at(2.55, -.55, 2.16): box(.6, .2, 1.5, (0, .1, 0), 'putih'); saklar((0, -.04, .75), 1, (0,), .52)
    with at(.3, -.3, 4.0): bohlam((0, 0, 0), True, 1.0, gantung=True)
    tube([(-1.75, -.6, 1.4), (-1.2, -.65, 2.4), (.6, -.65, 3.2), (2.4, -.65, 3.4)], .04, 'L1'); tube([(-1.75, -.6, 1.2), (-.9, -.68, 2.1), (.8, -.68, 2.9), (2.5, -.65, 3.0)], .04, 'L2')
@s('volta-silang', 'hutan', -18, 12)
def _():
    dinding(6.6, 3.8, 'krem')
    for i, (x, o) in enumerate(((-2.3, 1), (0, 0), (2.3, 1))): saklar((x, .12, .5), 1, (o,), .95); txt(str(i+1), (x, 0, .28), .28, 'terakota' if False else 'karat')
    for z1, z2, c in ((1.55, .95, 'L1'), (.95, 1.55, 'L2')):
        tube([(-1.55, 0, z1), (-1.15, -.08, (z1+z2)/2), (-.72, 0, z2)], .05, c); tube([(.72, 0, z1), (1.15, -.08, (z1+z2)/2), (1.55, 0, z2)], .05, c)
    with at(0, -.35, 3.35): bohlam((0, 0, 0), True, .85, gantung=True)
@s('volta-kwh', 'sage')
def _():
    dinding(4.8, 3.9, 'krem'); kwh((-.7, -.1, .8), '01482.6'); 
    with at(1.35, 0, 1.1): box(1.0, .4, 1.9, (0, .05, -.2), 'putih'); mcb((0, -.25, 0), 1, True, 'C10')
    kabel((-.5, -.42, 1.15), (1.35, -.6, 1.24), 'L1', .055, .6); kabel((-.1, -.42, 1.15), (1.9, -.1, .3), 'N', .055, .45); tube([(-1.3, -.42, 1.15), (-1.3, -.6, .5), (-2.0, -.3, .1)], .055, 'L1')
@s('volta-rumah', 'langit', -28, 18)
def _():
    box(4.6, 3.4, .16, (0, 0, -.16), 'daun', 'tanah'); rumah((0, .2, 0), 1.15); pohon((1.95, -.6, 0), .95); kwh((-1.86, -.95, .0), '00231', .32); 
    p = tiang((-2.0, 1.1, 0), 3.4); [rentang(q, (-.9+i*.1, .6, 2.45), .15) for i, q in enumerate(p[:2])]
@s('wlab-inst-1f-pe', 'krem', -26, 16)
def _():
    dinding(5.6, 3.6, 'putih'); [mcb((-2.1+i*.45, .0, 1.7), 1, True, 'C16') for i in range(2)]; saklar((-.15, .12, 1.2), 1, (1,), .85); stopkontak((1.75, .12, .8), .95)
    with at(.95, -.3, 3.2): bohlam((0, 0, 0), True, .75, gantung=True)
    y = -.1
    for i, c in enumerate(('L1', 'N', 'PE')): tube([(-2.1+i*.3, -.35 if i < 2 else -.1, 1.85), (-1.9+i*.2, -.2, 1.0+i*.05), (-1.2, -.1, .32+i*.14), (.6, -.1, .32+i*.14), (1.4+i*.3, -.05, .5), (1.55+i*.2, .02, .95)], .05, c)
@s('conduit-fill', 'teal', -34, 14)
def _():
    lathe([(1.5, 0), (1.5, 2.6), (1.32, 2.6), (1.32, 0)], (0, 2.0, 1.6), 'abu', r=(90, 0, 0), tutup=False)
    R = .4
    for (x, z), c in zip(((-.75, -.72), (0, -.95), (.75, -.72), (-.42, -.18), (.42, -.2), (.98, .05), (-.98, -.02)), ('L1', 'L2', 'L3', 'N', 'PE', 'merah', 'biru')):
        q = .36; cyl(q, 2.9, (x*.98, 2.0, 1.6+z*.92), 'daun' if c == 'PE' else c, 'karet', '-y', bev=.02); cyl(q*.5, .16, (x*.98, -.9, 1.6+z*.92), 'tembaga', 'metal', '-y', bev=.02)
    txt('40%', (0, -.62, 2.42), .5, 'emas', ext=.03)
@s('es-pa4', 'plum', -22, 20)
def _():
    box(5, 3.4, .12, (0, 0, -.12), 'pasir'); box(5, .12, 3.0, (0, 1.7, 0), 'krem'); box(.12, 3.4, 3.0, (-2.5, 0, 0), 'putih')
    for x in (-1.3, .0, 1.3):
        for y in (-.6, .7): box(.95, .45, .1, (x, y, 2.75), '#FFE9B8', 'glow', .02, e=3.4); box(1.02, .52, .05, (x, y, 2.84), 'putih')
    for x in (-1.1, 1.0): box(1.5, .8, .08, (x, 0, .85), 'coklat'); [box(.08, .08, .85, (x+a, b, 0), 'gelap') for a in (-.65, .65) for b in (-.3, .3)]; layar(.8, .5, (x, .15, .93), g_batang([.4, .7, .9]), s=.8)
@s('es-pa5', 'navy', -30, 18)
def _():
    mcb((-1.9, .1, .0), 3, True, 'C32'); penampang((1.4, -.2, 0), .8, 1.8, ('L1', 'L2', 'L3', 'PE')); panah((-1.0, -.6, .75), (.3, -.9, .75), .06, 'kuning')
    for t, x in (('Ib', -2.7), ): pass
    txt('Ib ≤ In ≤ Iz', (-.2, -.2, 2.3), .5, 'emas', ext=.04)
@s('panel-schedule', 'hutan', -20, 16)
def _():
    panel(4.2, 3.8, pintu=False); rel(3.5, (0, .3, 1.95)); [mcb((-1.45+i*.48, 0, 1.4), 1, i != 5, ('R', 'S', 'T')[i % 3], 'putih', ('merah', 'kuning', 'gelap')[i % 3]) for i in range(7)]
    with at(0, -.35, .35): [box(.55, .2, h, (-1.1+i*1.1, 0, 0), c, 'kilap') for i, (h, c) in enumerate(((.62, 'merah'), (.6, 'kuning'), (.64, 'abutua')))]
@s('wlab-panel-mdp', 'biru', -26, 14)
def _():
    panel(3.6, 5, 1.0); mccb((0, .15, 3.1), '250 A', .72); busbar(2.9, (0, .2, 2.75)); rel(3, (0, .35, .95)); [mcb((-1.1+i*.44, 0, .4), 1, True, 'C20') for i in range(6)]
    [tube([(-.29+.29*i, -.2, 3.2), (-.29+.29*i, -.3, 2.95), (-.29+.29*i, .1, 2.8-.22*i)], .05, c) for i, c in enumerate(F3)]; [tube([(-1.1+i*.44, -.1, 2.35), (-1.1+i*.44, -.55, 2.1), (-1.1+i*.44, -.38, 1.74)], .045, F3[i % 3]) for i in range(6)]
@s('wlab-mdp-sdp', 'krem', -22, 15)
def _():
    panel(2.2, 4.4, .9, 'abu', False); mccb((0, .1, 2.6), '400 A', .7); busbar(1.7, (0, .2, 2.1)); [mccb((-.5+i*.5, .1, .55), '', .36) for i in range(3)]
    for i, x in enumerate((2.5, 4.4)):
        with at(x, .1, .9): panel(1.4, 2.3, .7, 'putih', False); rel(1.1, (0, .2, 1.1)); [mcb((-.4+j*.4, -.05, .75), 1, True, 'C16') for j in range(3)]
        tube([(-.3+i*.5, -.3, .7), (.6+i*.4, -1.0, .15), (x-.4, -.9, .2), (x, -.4, .75), (x, -.2, .98)], .09, 'gelap')
@s('wlab-ats', 'terakota', -24, 18)
def _():
    m = tiang((-3.2, .9, 0), 3.6); genset((3.3, .3, 0), 'kuning', .85)
    with at(0, 0, .2): box(2.3, .9, 3.3, (0, 0, 0), 'putih', bev=.06); [kontaktor((x, -.4, 1.5), l, on=o, s=.62) for x, l, o in ((-.55, 'PLN', True), (.55, 'GEN', False))]; lampu_tanda((-.55, -.46, 2.85), 'hijau'); lampu_tanda((.55, -.46, 2.85), 'merah', False); box(1.6, .05, .35, (0, -.46, .6), 'layar', 'layar'); txt('ATS', (0, -.5, .78), .3, '#7CF5B0', k='glow', e=1.6)
    [rentang(q, (-.6+.2*i, 0, 3.5), .5) for i, q in enumerate(m)]; tube([(1.6, -.3, .3), (1.3, -.8, .1), (.8, -.7, .1), (.5, -.3, .3)], .1, 'gelap')
# ═══ Motor ═══
def sirkit(kon, x0=-2.6, z=1.2, on=0):
    for i, k in enumerate(kon): kontaktor((x0+i*1.15, 0, z), k, on=i == on, s=.95)
@s('volta-motor3', 'langit', -26, 16)
def _():
    mcb((-1.9, 0, .9), 3, True, 'C16'); box(1.6, .5, .9, (-1.9, .1, 0), 'abutua'); motor((1.2, .2, 0), 'biru', 1.05); [kabel((-2.32+.42*i, -.4, 1.05), (1.0+.12*i, -.25, 1.95), c, .06, .75) for i, c in enumerate(F3)]
@s('volta-dol', 'krem', -24, 14)
def _():
    kontaktor((-1.6, 0, .6), 'K1', on=True, s=1.5); box(1.7, .5, .6, (-1.6, .1, 0), 'abutua')
    with at(1.2, 0, .5): box(1.4, .8, 2.4, (0, 0, 0), 'kuning', bev=.12); tombol((0, -.42, 1.7), 'hijau', s=1.25); tombol((0, -.42, .75), 'merah', s=1.25)
    tube([(-.85, -.4, 1.2), (-.3, -.9, .7), (.2, -.8, .4), (.8, -.3, .55)], .06, 'biru'); tube([(-.85, -.4, 1.5), (-.2, -1.1, .8), (.4, -.9, .3), (1.1, -.3, .5)], .06, 'merah')
@s('bengkel-motor', 'navy', -22, 20)
def _():
    box(6.4, 2.8, .22, (0, 0, -.22), 'coklat', bev=.04); box(6.4, .16, 3.5, (0, 1.2, 0), 'abutua'); [cyl(.03, .02, (-3+i*.5, 1.11, .4+j*.5), 'hitam', ax='-y', seg=10) for i in range(13) for j in range(6)]
    rel(3.8, (-1.1, .95, 2.35)); mcb((-2.5, .7, 1.8), 3, True, 'C16'); kontaktor((-1.3, .7, 1.75), 'K1', on=True); kontaktor((-.15, .7, 1.75), 'K2'); olr((-1.3, .7, .75))
    motor((1.7, .1, 0), 'biru', .85); multimeter((2.7, .8, 1.35), '399.8', .62, probe=False); 
    [kabel((-1.62+i*.33, .28, .95), (1.55+i*.1, -.2, 1.6), c, .055, .6) for i, c in enumerate(F3)]
    with at(-2.2, -.7, .0, rz=25): cyl(.09, .9, (-.9, 0, .1), 'merah', ax='x'); cyl(.035, 1.0, (0, 0, .1), 'besi', 'metal', 'x')
@s('wlab-dol-control', 'pink', -24, 15)
def _():
    panel(2.6, 4.2, .8, 'abu', False); mcb((0, 0, 2.75), 3, True, 'C16'); kontaktor((0, 0, 1.45), 'K1', on=True, s=.8); olr((0, 0, .7), .8)
    with at(2.7, -.1, .3): box(1.7, .9, 1.7, (0, 0, 0), 'kuning', bev=.1); tombol((0, -.46, .95), 'merah', jamur=True, s=1.5); txt('E-STOP', (0, -.47, .24), .26, 'gelap')
    tube([(2.0, -.3, .4), (1.6, -.9, .1), (.9, -.8, .3), (.45, -.45, .95)], .06, 'merah'); [tube([(-.3+.1*i+i*.18, -.38, .75), (-.5+.25*i, -.7, .3), (-.4+.2*i, -.6, .05)], .05, c) for i, c in enumerate(F3)]
@s('wlab-star-delta', 'kuning', -20, 16)
def _():
    with at(0, 0, .0): box(4.0, .12, 3.4, (-1.4, .5, 0), 'putih'); rel(3.6, (-1.4, .42, 2.0)); sirkit(('KM', 'KΔ', 'KY'), -2.6, 1.45); olr((-2.6, 0, .55), .9)
    motor((2.1, 0, 0), 'hijau', .85); [kabel((-2.6+.3*i, -.4, .7), (1.95+.08*i, -.3, 1.6), c, .05, .55) for i, c in enumerate(F3)]; [kabel((-1.75+.3*i, -.4, 1.6), (2.2+.08*i, -.3, 1.6), c, .05, .9) for i, c in enumerate(F3)]
    txt('Y–Δ', (.95, .3, 3.0), .7, 'birutua', ext=.05)
@s('wlab-fwd-rev', 'teal', -14, 16)
def _():
    motor((0, 0, 0), 'merah', 1.0)
    for sx, l in ((-1, 'KMR'), (1, 'KMF')): kontaktor((sx*2.6, -.1, .4), l, on=sx > 0, s=.95)
    for sx, c in ((1, '#7CF5B0'), (-1, '#FFC857')):
        pts = [(sx*(.25+1.25*math.sin(t)), -.2, 2.45+.95*math.cos(t)) for t in [i*.1 for i in range(0, 14)]]; tube(pts, .08, c, 'glow', lurus=True, e=1.4); a, b = pts[-1], pts[-1]; panah(a, (a[0]+sx*.02, a[1], a[2]-.45), .09, c, 'glow', 1.4)
@s('es-t2', 'lilac', -18, 18)
def _():
    layar(4.2, 2.6, (0, .4, 0), g_kurva(lambda x: .95 if x < .55 else .95-.75*min(1, (x-.55)/.12), lambda x: .5 if x < .4 else (.72 if x < .45 else .28), lambda x: .16+.2*x, R=.04)); motor((2.5, -1.0, 0), 'biru', .6); [box(.5, .12, .36, (-2.7, -.6, .1+i*.45), c, 'kilap') for i, c in enumerate(('#4FD6FF', '#FFC857', '#FF6B6B'))]
@s('machines', 'arang', -30, 18)
def _():
    lathe([(1.55, 0), (1.55, 1.5), (1.15, 1.5), (1.15, 0)], (0, .8, 1.7), 'biru', r=(90, 0, 0), tutup=False)
    for i in range(12):
        a = i*math.pi/6; cyl(.13, 1.7, (1.15*math.cos(a), .9, 1.7+1.15*math.sin(a)), ('tembaga', 'emas', 'oranye')[i % 3], 'metal', '-y')
    cyl(.8, 1.7, (0, .75, 1.7), 'besi', 'metal', '-y'); [box(.12, 1.72, .1, (.78*math.cos(a), -.1, 1.65+.78*math.sin(a)), 'gelap', bev=.01) for a in [i*math.pi/5 for i in range(10)]]; cyl(.16, 3.2, (0, 1.2, 1.7), 'besi', 'metal', '-y'); box(2.4, 1.6, .25, (0, 0, 0), 'biru'); [box(.5, 1.2, .4, (x, 0, .15), 'biru') for x in (-.9, .9)]
@s('power-elec', 'bata', -28, 26)
def _():
    pcb(4.8, 3, c='gelap'); 
    for i in range(3): box(.8, .3, 1.0, (-1.5+i*1.05, .75, .1), 'hitam', bev=.03); box(.8, .06, .5, (-1.5+i*1.05, .87, 1.05), 'besi', 'metal'); [box(.09, .06, .5, (-1.75+i*1.05+j*.25, .55, .1), 'besi', 'metal', .01) for j in range(3)]
    for i in range(9): box(.08, 1.0, 1.1, (-1.75+i*.27, -.55, .1), 'besi', 'metal', .02)
    elko((1.55, .7, .1), 1.0, 'biru', 1.4, '450V'); elko((1.55, -.35, .1), 1.0, 'biru', 1.4, '450V'); torus(.42, .17, (.9, -.95, .3), 'tembaga', 'metal')
@s('wlab-vfd-motor', 'mint', -24, 15)
def _():
    with at(-1.7, 0, .3): box(2, 1, 3.1, (0, 0, 0), 'putih', bev=.1); box(1.5, .1, 1.5, (0, -.5, 1.4), 'gelap', bev=.06); box(1.15, .04, .55, (0, -.56, 2.1), 'layar', 'layar'); txt('42.5 Hz', (0, -.59, 2.38), .28, '#7CF5B0', k='glow', e=1.7); cyl(.24, .14, (0, -.55, 1.75), 'besi', 'metal', '-y'); [box(1.5, .04, .05, (0, -.5, .3+i*.14), 'abutua') for i in range(6)]
    motor((1.8, .2, 0), 'tosca', 1.0); [kabel((-2.0+.3*i, -.4, .4), (1.6+.12*i, -.3, 1.9), c, .06, .5) for i, c in enumerate(F3)]
# ═══ K3 & pembumian ═══
@s('es-t8', 'kuning', -18, 14)
def _(): gembok((-.9, 0, 0), 'merah', 1.45); tag((1.35, -.1, .2), s=1.25, ry=8)
@s('loto-sequence', 'bata', -26, 18)
def _():
    panel(2.8, 3.6, .8, 'abu', False); mccb((0, 0, 1.1), '630 A', .95); gembok((.95, -.75, .9), 'kuning', .5, None); tag((1.55, -.8, .1), s=.55, ry=-6)
    for i in range(4): sph(.36, (-2.9+i*.0, -.3, .4+i*.85), 'krem', 'kilap'); txt(str(i+1), (-2.9, -.68, .4+i*.85), .42, 'bata' if False else 'merah')
    helm((3.0, -.3, 0), 'putih', .8)
@s('wlab-earthing', 'sage', -24, 16)
def _():
    blok_tanah(5, 2, 1.8, (0, 0, -1.8)); batang_arde((1.2, -1.03, .15), 1.6); rcd((-1.3, -.3, .5), 2); box(1.3, .4, .5, (-1.3, -.2, 0), 'abutua'); tube([(-1.3, -.65, .65), (-.9, -1.1, .15), (.2, -1.0, .12), (1.15, -1.0, .1)], .07, 'PE')
    with at(.6, .3, 0): box(1.5, .9, 1.9, (.5, 0, 0), 'putih', bev=.08); cyl(.48, .06, (.5, -.45, .85), 'abutua', ax='-y'); torus(.48, .06, (.5, -.5, .85), 'besi', 'metal', 'y'); box(1.2, .04, .22, (.5, -.46, 1.55), 'langit')
@s('wlab-tns-3f', 'arang', -20, 15)
def _():
    blok_tanah(5.6, 1.8, 1.3, (0, 0, -1.3), False); trafo((-1.8, .2, 0), 'hijautua', .75)
    for i, c in enumerate(('L1', 'L2', 'L3', 'N', 'PE')): tube([(-.75, -.2, 1.5-.27*i), (.3, -.35, 1.6-.27*i), (1.2, -.3, 1.55-.27*i)], .065, 'abu' if c == 'L3' else ('#3A4048' if c == 'L1' else c))
    box(1.4, .8, 2.0, (1.9, 0, 0), 'putih', bev=.08); petir((1.9, -.43, 1.3), .8, 'kuning', .04); batang_arde((-.6, -.93, .15), 1.25); batang_arde((2.0, -.93, .15), 1.1); tube([(-.55, -.9, .1), (.6, -.8, .1), (1.95, -.9, .1)], .06, 'PE')
@s('arc-flash', 'navy', -18, 14)
def _():
    panel(2.6, 3.8, .8, 'abu', False); 
    for i, (sz, c, e) in enumerate(((1.35, '#FF6A1F', 2.0), (.95, '#FFB02E', 3.2), (.5, '#FFF3C9', 6))):
        n = 14; poly([((sz if j % 2 == 0 else sz*.52)*math.cos(j*math.pi/n+i*.2), (sz if j % 2 == 0 else sz*.52)*math.sin(j*math.pi/n+i*.2)) for j in range(2*n)], .06, (0, -.55-.12*i, 2.0), c, 'glow', e=e)
    with at(2.9, -.5, 0): lathe([(.85, 0), (.8, .5), (.55, .8), (.55, 1.0)], (0, 0, 0), 'zaitun' if False else 'hijautua'); sph(.72, (0, 0, 1.7), 'hijautua'); box(.95, .12, .7, (0, -.66, 1.42), '#F2B632', 'kilap', .1)
    txt('cal/cm²', (2.9, -1.0, 2.75), .4, 'emas', ext=.03)
# ═══ PLC, kendali, elektronika ═══
@s('es-t16', 'teal', -14, 12)
def _():
    def f(w, h):
        for x in (-w/2+.25, w/2-.25): garis([(x, .15), (x, h-.15)], '#5B7388', .02, 1)
        for i, (z, c) in enumerate(((h*.75, '#7CF5B0'), (h*.42, '#7CF5B0'), (h*.15, '#5B7388'))):
            garis([(-w/2+.25, z), (w/2-.25, z)], c, .02, 1.6)
            for x in ((-1.1, -.3) if i == 0 else (-1.1,)): box(.3, .05, .3, (x, 0, z-.15), 'layar', 'layar'); [box(.04, .06, .32, (x+a, -.02, z-.16), c, 'glow', .005, e=1.8) for a in (-.11, .11)]
            box(.45, .05, .3, (1.1, 0, z-.15), 'layar', 'layar'); torus(.16, .02, (1.1, -.03, z), c, 'glow', 'y', e=1.8)
    layar(3.8, 2.5, (0, .4, 0), f); tombol((2.6, -.5, .5), 'hijau', s=1.4); tombol((3.35, -.5, .5), 'merah', s=1.4); box(1.7, .5, 1.0, (2.97, -.24, 0), 'abutua', bev=.08)
@s('wlab-plc-io', 'langit', -20, 14)
def _(): rel(4.4, (.6, .5, 1.75)); plc((-.9, 0, 1.0), 4); [tombol((-2.6, -.2, z), c, s=1.3) for z, c in ((2.2, 'hijau'), (1.2, 'merah'))]; box(.9, .4, 2.0, (-2.6, 0, .7), 'kuning', bev=.08)
@s('wlab-mcc-plc', 'abu', -24, 14)
def _():
    for i in range(3):
        with at(-2.4+i*1.6, .2, 0):
            box(1.55, 1.2, 4.0, (0, 0, 0), 'putih', bev=.04)
            for j in range(3): box(1.35, .06, 1.15, (0, -.61, .2+j*1.25), 'krem', bev=.03); lampu_tanda((-.4, -.65, 1.0+j*1.25), 'hijau' if (i+j) % 2 else 'merah', R=.08); cyl(.15, .1, (.35, -.65, .8+j*1.25), 'gelap', ax='-y')
    plc((1.1, -1.4, 0), 2, .72, False); motor((-1.5, -1.6, 0), 'biru', .6)
@s('pid-tuning', 'hutan', -18, 16)
def _():
    layar(4.0, 2.5, (-.4, .4, 0), lambda w, h: (sumbu(w, h), garis([(-w/2+.2, h*.62), (w/2-.2, h*.62)], '#FF8F6B', .015, 1.4), kurva(lambda x: .62*(1-math.exp(-5*x)*math.cos(16*x)), w, h, c='#7CF5B0', R=.04)))
    for i, l in enumerate(('Kp', 'Ki', 'Kd')):
        with at(-1.7+i*1.3, -1.2, 0): cyl(.5, .22, (0, 0, 0), 'gelap'); cyl(.38, .3, (0, 0, .2), 'putih'); box(.07, .34, .03, (.1*(i-1), -.12, .5), 'merah', bev=.01, r=(0, 0, -30*(i-1))); txt(l, (0, -.75, .02), .3, 'putih', 'z')
@s('control', 'plum', -20, 18)
def _():
    B = [(-2.2, 'R'), (0, 'G(s)'), (2.2, 'Y')]
    sph(.4, (-2.3, 0, 1.7), 'kuning', 'kilap'); txt('Σ', (-2.3, -.42, 1.7), .5, 'gelap'); box(1.7, .7, 1.1, (0, 0, 1.15), 'tosca', bev=.1); txt('G(s)', (0, -.37, 1.7), .48, 'putih'); box(1.3, .6, .8, (0, 0, -.35), 'oranye', bev=.1); txt('H', (0, -.32, .05), .45, 'putih')
    panah((-3.5, 0, 1.7), (-2.72, 0, 1.7), .07, 'putih'); panah((-1.88, 0, 1.7), (-.9, 0, 1.7), .07, 'putih'); panah((.9, 0, 1.7), (3.3, 0, 1.7), .07, 'putih'); tube([(2.2, 0, 1.7), (2.2, 0, .05), (.7, 0, .05)], .07, 'putih', 'plastik', lurus=True); tube([(-.68, 0, .05), (-2.3, 0, .05)], .07, 'putih', 'plastik', lurus=True); panah((-2.3, 0, .05), (-2.3, 0, 1.28), .07, 'putih')
@s('digital', 'biru', -26, 28)
def _():
    pcb(5.4, 3.2, c='#123B2A')
    def gate(x, y, c, t):
        q = [(-.55, -.45), (0, -.45)]+[(.45*math.sin(a), -.45*math.cos(a)) for a in [i*math.pi/12 for i in range(13)]]+[(-.55, .45)]
        poly(q, .3, (x, y, .3), c, 'kilap', 'z'); txt(t, (x-.08, y, .48), .26, 'putih', 'z')
    gate(-1.0, .75, 'merah', 'AND'); gate(-1.0, -.75, 'oranye', 'OR'); gate(1.1, 0, 'tosca', 'XOR')
    for a, b, on in (((-2.5, .95), (-1.5, .95), 1), ((-2.5, .55), (-1.5, .55), 1), ((-2.5, -.55), (-1.5, -.55), 0), ((-2.5, -.95), (-1.5, -.95), 1), ((-.5, .75), (.55, .2), 1), ((-.5, -.75), (.55, -.2), 1), ((1.6, 0), (2.4, 0), 0)): m = (a[0]+b[0])/2; tube([(*a, .22), (m, a[1], .22), (m, b[1], .22), (*b, .22)], .045, '#7CF5B0' if on else 'abu', 'glow' if on else 'plastik', lurus=True, e=1.8)
    for y, t in ((.95, '1'), (.55, '1'), (-.55, '0'), (-.95, '1')): txt(t, (-2.55, y-.0, .14), .26, 'putih', 'z')
@s('micro', 'hutan', -30, 30)
def _():
    pcb(4.8, 3.2, c='#0E3B52', jalur=13); chip((-.3, 0, .1), 1.7, 1.7, 9, '8086', 1.25); [box(.55, .35, .2, (1.75, .9-i*.6, .1), 'hitam', bev=.02) for i in range(4)]; [box(.12, .22, .1, (-1.9+i*.2, -1.35, .1), 'emas', 'metal', .01) for i in range(14)]; cyl(.22, .12, (-1.9, 1.0, .1), 'besi', 'metal'); lathe([(.12, 0), (.12, .25), (.07, .33), (0, .35)], (1.0, 1.2, .1), 'hijau', 'glow', e=2)
@s('measure', 'krem', -22, 16)
def _(): multimeter((-1.0, 0, 0), '230.4', 1.15); resistor((1.9, -.5, 0), 1.3); 
@s('wlab-power-monitor', 'navy', -22, 14)
def _():
    with at(-.9, 0, .3): box(2.6, .9, 2.6, (0, 0, 0), 'gelap', bev=.1); box(2.1, .05, 1.9, (0, -.46, .5), 'layar', 'layar', .03); [txt(t, (0, -.5, 2.12-i*.42), .3, c, k='glow', e=1.6) for i, (t, c) in enumerate((('229.8 V', '#7CF5B0'), ('48.2 A', '#FFC857'), ('0.93 PF', '#4FD6FF'), ('31.0 kW', '#FF8F6B')))]
    for i, c in enumerate(F3): x = 1.5+i*.95; torus(.4, .15, (x, 0, 1.4), 'biru', 'kilap', 'x'); tube([(x, 0, 0), (x, 0, 3.2)], .1, 'abu' if c == 'L3' else ('#3A4048' if c == 'L1' else c), lurus=True); tube([(x, -.45, 1.2), (x-.3, -.8, .5), (.5, -.7, .3+.15*i), (.1, -.45, .5)], .03, ('merah', 'kuning', 'putih')[i])
@s('capbank', 'pasir', -24, 15)
def _():
    panel(4.2, 4.2, 1.0, 'putih', False); box(1.5, .06, .7, (0, -.45, 3.25), 'layar', 'layar'); txt('cos φ 0.97', (0, -.5, 3.6), .26, '#7CF5B0', k='glow', e=1.6); [kontaktor((-1.35+i*.9, .1, 1.95), f'C{i+1}', on=i < 3, s=.66) for i in range(4)]
    for i in range(4): cyl(.38, 1.35, (-1.35+i*.9, -.05, .12), 'besi', 'metal', bev=.05); cyl(.3, .08, (-1.35+i*.9, -.05, 1.45), 'gelap'); [kabel((-1.5+i*.9+j*.15, -.25, 2.1), (-1.5+i*.9+j*.15, -.1, 1.5), F3[j], .035, .0) for j in range(3)]
@s('harmonics-thd', 'arang', -16, 14)
def _():
    osiloskop((-.6, .5, 0), [lambda x: .5+.3*math.sin(4*math.pi*x)+.12*math.sin(20*math.pi*x)+.07*math.sin(28*math.pi*x), sinus(2, .34)], 1.15)
    for i, (h, c) in enumerate(((2.2, 'tosca'), (1.0, 'kuning'), (.75, 'oranye'), (.45, 'merah'), (.25, 'ungu'))): box(.34, .34, h, (2.1+i*.5, -.5, 0), c, 'kilap'); txt(str((1, 3, 5, 7, 11)[i]), (2.1+i*.5, -.95, .02), .26, 'putih', 'z')
