from adegan2 import *
def sebar(w, h, n=26, benih=4, fn=lambda x: .15+.7*x, c='#4FD6FF', dz=.09, R=.05):
    r = random.Random(benih)
    for i in range(n): x = r.random(); z = min(.97, max(.03, fn(x)+r.gauss(0, dz))); sph(R, (-w/2+.2+(w-.4)*x, -.02, .2+(h-.4)*z), c, 'glow', e=1.6)
# ═══ Audit, manajemen energi ═══
@s('es-t6', 'terakota', -22, 17)
def _(): pabrik((-1.4, .5, 0), 1.2, 'krem'); klip((2.4, -.4, .0), .95, 5, judul='AUDIT'); koin((.9, -1.2, 0), 5, .95)
@s('lighting-retrofit', 'arang', -18, 15)
def _():
    bohlam((-2.1, 0, 0), True, 1.5, .55, '#A85A22'); panah((-1.1, 0, 1.2), (.6, 0, 1.2), .1, 'emas'); bohlam((1.8, 0, 0), True, 1.5, 3.2, '#FFE2A8')
    cyl(.4, .5, (1.8, 0, .45), 'putih', 'kilap', R2=.55); txt('LED', (1.8, -.5, .7), .26, 'gelap'); txt('60 W', (-2.1, -.3, 2.6), .42, 'oranye', ext=.03); txt('9 W', (1.8, -.3, 2.6), .42, 'daun', ext=.03); koin((3.3, -.4, 0), 7, .95)
@s('audit-gedung', 'langit', -26, 17)
def _():
    gedung((-.8, .5, 0), 2.6, 1.8, 6, .95, 'birutua', 5, .5); kaca_pembesar((.7, -1.3, .25), 1.05, -28)
    with at(2.7, 0, 0): [box(1.0, .5, .42, (0, 0, i*.46), c, 'kilap', .04) for i, c in enumerate(('merah', 'oranye', 'kuning', 'daun', 'hijau'))]; txt('IKE', (0, -.28, 2.6), .42, 'birutua', ext=.03)
@s('manajer-energi', 'navy', -20, 16)
def _():
    for i, (c, l) in enumerate((('tosca', 'PLAN'), ('hijau', 'DO'), ('emas', 'CHECK'), ('merah', 'ACT'))):
        a0 = math.pi/2-i*math.pi/2-.12; pts = [(1.45*math.cos(a0-t*1.25), 0, 1.75+1.45*math.sin(a0-t*1.25)) for t in [j/14 for j in range(15)]]; tube(pts, .22, c, 'plastik'); a = a0-1.25; d = Vector((math.sin(a), 0, -math.cos(a)))
        q = Vector(pts[-1]); lathe([(.42, 0), (0, .5)], q, c, r=[math.degrees(v) for v in d.to_track_quat('Z', 'Y').to_euler()])
    petir((0, 0, 1.75), 1.5, 'kuning', .16); klip((3.1, -.2, 0), .92, 5, judul='ISO 50001'); 
    with at(-3.0, 0, 0): [box(.5, .5, h, (-.6+i*.6, 0, 0), 'tosca', 'kilap') for i, h in enumerate((2.4, 1.9, 1.3))]
@s('karbon-aksi', 'sage', -22, 17)
def _():
    gedung((-2.2, .2, 0), 1.7, 1.3, 5, .9, 'biru'); awan((-2.2, 0, 3.6), .95, 'abutua', None); txt('CO₂', (-2.2, -.68, 3.62), .5, 'putih', ext=.03); panah((-1.15, -.4, 1.5), (.45, -.4, 1.5), .11, 'kuning'); pohon((1.85, .4, 0), 1.6); pohon((2.9, -.3, 0), 1.2); pv((1.9, -1.5, 0), 4, 2, .4, 28); alas(7.2, 3.4, 'sage')
@s('es-t11', 'hutan', -18, 18)
def _():
    for i, (h, c, R) in enumerate(((1.1, 'merah', .95), (1.8, 'kuning', .95), (2.9, 'biru', .95))): cyl(R, h, (-2.2+i*2.2, 0, 0), c, 'kilap', bev=.1); txt(str(i+1), (-2.2+i*2.2, -.97, h*.5), .75, 'putih'); 
    awan((2.2, 0, 3.6), .8, 'putih'); tube([(-3.2, -1.2, 3.3), (-1, -1.2, 2.6), (1.2, -1.2, 1.3), (3.4, -1.2, .1)], .06, 'daun', 'plastik'); lathe([(.2, 0), (0, .35)], (3.42, -1.2, .1), 'daun', r=(0, 118, 0))
@s('mrv-gedung', 'lilac', -24, 17)
def _():
    gedung((-2.0, .3, 0), 1.9, 1.5, 6, .85, 'tosca'); layar(3.0, 2.0, (1.5, .3, 0), lambda w, h: (sumbu(w, h), kurva(lambda x: .35+.55*x, w, h, c='#FF6B6B', R=.035), kurva(lambda x: .35+.2*x-.05*x*x, w, h, c='#FFC857', R=.035), kurva(lambda x: .35+.12*math.sin(x*3)-.34*x*x, w, h, c='#7CF5B0', R=.035)))
    with at(.4, -1.5, 0, rz=-6): cyl(.75, .2, (0, 0, .8), 'emas', 'metal', '-y'); tube([(-.32, -.24, .8), (-.08, -.24, .55), (.36, -.24, 1.08)], .08, 'putih', 'plastik', lurus=True); [poly([(-.18, 0), (.18, 0), (.18+sx*.12, -.75), (sx*.12, -.6), (-.18+sx*.12, -.75)], .06, (sx*.3, -.02, .35), 'merah') for sx in (-1, 1)]
@s('max-demand', 'biru', -20, 17)
def _():
    dial((-1.9, 0, 1.6), 1.4, 62, label='kW', zona=('merah', -.1, .16)); 
    for i, (c, h) in enumerate((('emas', .9), ('tosca', 1.5), ('merah', 2.6), ('tosca', 1.8), ('emas', 1.1))): box(.52, .6, h, (.7+i*.68, 0, 0), c, 'kilap', .05)
    torus(.3, .05, (2.06, -.05, 3.0), 'putih', ax='y'); panah((2.06, -.05, 3.7), (2.06, -.05, 2.75), .05, 'putih')
# ═══ Data & analitik ═══
@s('regression-trend', 'plum', -18, 16)
def _():
    box(5.6, .14, 3.6, (0, .3, 0), 'layar', 'layar', .06); r = random.Random(7); tube([(-2.5, .1, .3), (-2.5, .1, 3.4)], .03, 'abu', lurus=True); tube([(-2.5, .1, .3), (2.6, .1, .3)], .03, 'abu', lurus=True)
    for i in range(20): x = -2.2+i*.235; sph(.13, (x, 0, .7+(x+2.2)*.5+r.gauss(0, .26)), 'langit', 'kilap')
    tube([(-2.4, -.1, .62), (2.6, -.1, 3.1)], .06, 'emas', 'metal', lurus=True)
@s('anomaly-zscore', 'navy', -16, 20)
def _():
    r = random.Random(2)
    for i in range(24): h = BEBAN[i]*1.7+r.uniform(-.05, .05); an = i in (4, 15); box(.25, .5, 3.1 if an else h, (-3.5+i*.305, 0, 0), 'merah' if an else 'tosca', 'kilap', .03)
    [torus(.42, .05, (-3.5+i*.305, -.3, 2.85), 'kuning', ax='y') for i in (4, 15)]; box(7.6, .03, .05, (0, -.3, 2.05), 'putih', 'glow', .01, e=1)
@s('wlab-smart-metering', 'mint', -22, 15)
def _():
    kwh((-2.0, 0, .3), '08.417', 1.0); 
    for i in range(3): torus(.45+.32*i, .05, (-.95, 0, 2.6), 'tosca', ax='y', bag=.2, mulai=-.1)
    with at(1.0, 0, .5): box(1.3, .5, 1.1, (0, 0, 0), 'gelap', bev=.08); [lampu_tanda((-.35+i*.23, -.26, .8), 'hijau', R=.05) for i in range(4)]; [tube([(x, 0, 1.1), (x, 0, 1.9)], .04, 'hitam', lurus=True) for x in (-.4, .4)]; txt('DATA', (0, -.27, .38), .26, 'putih')
    layar(2.2, 1.5, (3.2, .1, 0), g_batang([.4, .55, .5, .8, .95, .6]))
@s('es-t5', 'pasir', -20, 16)
def _(): layar(3.6, 2.4, (-.9, .3, 0), lambda w, h: (sumbu(w, h), garis([(-w/2+.2+i*.2, .3+.45*BEBAN[(8+i) % 24]*h+.035*i) for i in range(10)], '#4FD6FF', .035), garis([(-w/2+.2+i*.2, .3+.45*BEBAN[(8+i) % 24]*h+.035*i) for i in range(9, 17)], '#FFC857', .035))); kwh((2.3, -.2, 0), '00000', .95); [tube([(1.7, -.3, .35), (1.4, -1.0, .1), (2.6, -1.1, .1), (2.9, -.35, .4)], .06, 'merah')]; petir((2.3, -1.0, .75), .5, '#FF6B3D', .08, 'glow', e=2)
@s('dsp', 'teal', -16, 15)
def _():
    for k, (y, c, f) in enumerate(((.9, 'abu', lambda x: .5*math.sin(6*x)+.3*math.sin(23*x+1)+.18*math.sin(41*x)), (-.7, 'emas', lambda x: .5*math.sin(6*x)))): tube([(-3.2+i*.05, y, 1.7+f(i*.05)*1.4) for i in range(129)], .06, c, 'kilap', lurus=True)
    [cyl(.04, .9+.0, (-3.2+i*.4, -.7, 0), 'langit') for i in range(17)] if False else None; box(7, 2.6, .12, (0, 0, .2), 'gelap'); [cyl(.09, .02, (-3.2+i*.4, .1, .32), 'tosca') for i in range(17)]
@s('prakiraan-beban', 'kuning', -22, 18)
def _():
    P = [.55, .62, .7, .8, .92]; [box(.55, .7, h*1.9, (-3.2+i*.72, 0, 0), 'birutua', 'kilap', .05) for i, h in enumerate(P)]
    for c, k in (('merah', .34), ('putih', .2), ('hijau', .09)): tube([(-.3+i*.55, -.1, 1.78+k*i+.012*i*i) for i in range(8)], .06, c, 'plastik')
    poly([(-.3, 1.75), (3.6, 4.7), (3.6, 3.0)], .05, (0, .15, 0), 'krem', bev=0); tube([(-.15, -.4, 0), (-.15, -.4, 3.6)], .025, 'gelap', lurus=True)
# ═══ Peta ═══
@s('world-electricity', 'navy', 0, 48)
def _():
    m = daratan((-170, -56, 180, 76), .026, h=.12, c='tosca', res='110m', minluas=4)
    r = random.Random(1)
    for lo, la, n in ((-95, 38, 1.0), (-46, -20, .8), (10, 50, 1.1), (30, 28, .5), (78, 22, 1.0), (112, 32, 1.7), (138, 36, .9), (107, -6, .7), (28, -26, .5), (145, -34, .5), (50, 56, .7), (-105, 52, .5), (45, 25, .6)):
        x, y, z = m(lo, la); box(.17, .17, n, (x, y, z), '#FFC23A', 'glow', .03, e=1.5)
@s('es-pa10', 'plum', -8, 44)
def _():
    m = daratan((94.5, -11.2, 141.2, 6.0), .2, h=.13, c='ungu', sorot='360', c2='pasir'); P = [m(*q) for q in ((98.7, 3.5), (104.8, -2.9), (106.9, -6.4), (110.4, -7.1), (112.7, -7.4), (115.1, -8.5), (114.6, -3.3), (117, -.6), (119.5, -5), (124.8, 1.4), (128.2, -3.6), (140.5, -2.7))]
    for (x, y, z), h in zip(P, (.9, .7, 1.5, 1.2, 1.3, .6, .7, .5, .7, .45, .35, .35)): cyl(.13, h, (x, y, z), '#FFC23A', 'glow', e=1.3)
    for a, b in ((0, 1), (1, 2), (2, 3), (3, 4), (4, 5), (6, 7)): tube([(P[a][0], P[a][1], .4), ((P[a][0]+P[b][0])/2, (P[a][1]+P[b][1])/2, .75), (P[b][0], P[b][1], .4)], .03, 'putih', 'plastik')
# ═══ Penawaran & kalkulator ═══
@s('boq-panel', 'teal', -22, 18)
def _():
    panel(2.2, 3.2, .8, 'putih', False); mccb((0, .1, 1.75), '160 A', .6); rel(1.8, (0, .3, .75)); [mcb((-.6+i*.42, 0, .2), 1, True, 'C16') for i in range(4)]
    kertas((2.4, -.2, 0), 1.0, 'BoQ PANEL', 6); koin((-1.9, -.9, 0), 6, .95); koin((-2.7, -.5, 0), 3, .95)
@s('es-t9', 'terakota', -24, 18)
def _():
    drum((-2.4, 0, 0), .95, 'gelap', 18); trafo((.4, .2, 0), 'tosca', .85); kertas((2.9, -.3, 0), .95, 'PENAWARAN', 5, warna='merah')
@s('cs-iec-60364', 'krem', -32, 20)
def _():
    box(6.4, 2.6, .3, (0, 0, -.3), 'putih', bev=.05)
    for i, (R, l) in enumerate(((.28, '4'), (.42, '16'), (.6, '50'), (.82, '120'))): x = -2.6+i*1.55+(.25 if i == 3 else 0); penampang((x, 0, .02), R, 1.2, ('L2',), 'hijautua' if False else ('N', 'biru', 'birutua', 'gelap')[i]); txt(l+' mm²', (x, -1.29, .0), .27, 'gelap', ext=.01) if False else txt(l+' mm²', (x, -1.31, -.15), .25, 'birutua')
@s('cable-pulling', 'zaitun', -20, 18)
def _():
    drum((-3.0, .2, 0), 1.0, 'oranye', 0); lathe([(.42, 0), (.42, 1.4), (.34, 1.4), (.34, 0)], (-.5, 0, 2.2), 'abu', r=(0, 90, 0), tutup=False)
    tube([(.9, 0, 2.2), (1.7, 0, 2.15), (2.3, 0, 1.6), (2.35, 0, .8)], .42, 'abu', 'plastik'); tube([(-2.6, .2, 2.4), (-1.6, .1, 2.5), (-.3, 0, 2.2), (.6, 0, 2.2)], .14, 'oranye'); tube([(2.35, 0, .85), (2.35, 0, .1), (2.9, -.4, .12), (3.9, -.6, .5)], .1, 'besi', 'metal'); dial((3.9, -.8, .85), .6, 48, label='kN')
@s('cs-asnzs-3008-1-1', 'langit', -26, 20)
def _():
    box(6, 1.2, .1, (0, 0, .9), 'besi', 'metal'); [box(6, .08, .5, (0, y, .9), 'besi', 'metal', .02) for y in (-.62, .62)]; [cyl(.2, 6.2, (-3.1, -.4+i*.4, 1.2), c, 'karet', 'x') for i, c in enumerate(('gelap', 'oranye', 'biru'))]; [box(.12, 1.4, .9, (x, 0, 0), 'abutua') for x in (-2.2, 2.2)]; kalkulator((0, -1.5, 0), .85, '25 mm²')
@s('cs-bs-7671', 'bata', -26, 20)
def _(): penampang((-1.5, 0, 0), 1.0, 2.0, ('L1', 'L2', 'L3', 'N'), 'gelap', perisai=True); kalkulator((1.7, -.7, 0), 1.0, '35 mm²')
@s('cs-asnzs-3008-1-2', 'sage', -24, 18)
def _():
    blok_tanah(5.4, 2, 1.8, (0, 0, -1.8)); [(cyl(.3, .2, (x, -.92, -1.1), 'oranye', ax='-y'), cyl(.18, .24, (x, -.95, -1.1), 'gelap', ax='-y'), cyl(.09, .28, (x, -.97, -1.1), 'tembaga', 'metal', '-y')) for x in (-1.2, -.4, .4)]; box(2.9, .06, .08, (-.4, -.98, -.55), 'kuning'); kalkulator((1.8, 0, 0), .85, '16 mm²'); pohon((-1.8, .3, 0), .9)
@s('cs-nec-70', 'plum', -28, 22)
def _(): drum((-1.7, .2, 0), .95, 'merah', 20); drum((.9, .7, 0), .75, 'L1', 20); kalkulator((2.6, -.8, 0), .95, '2 AWG')
# ═══ Wiring Trainer per bidang (satu aplikasi, konteks bidang berbeda) ═══
def meja(atas='pasir'): box(6, 3, .2, (0, 0, -.2), atas, bev=.05)
def terminal(p, n=6, s=1):
    with at(*p, s=s): [(box(.24, .5, .5, (i*.26, 0, 0), c, bev=.03), cyl(.06, .03, (i*.26, -.26, .32), 'besi', 'metal', '-y')) for i, c in enumerate(('abu', 'L2', 'gelap', 'N', 'daun', 'kuning')[:n])]
def obeng(p, rz=0, c='merah', s=1):
    with at(*p, rz=rz, s=s): cyl(.13, .95, (-.95, 0, .13), c, 'kilap', 'x', bev=.05); cyl(.045, 1.1, (0, 0, .13), 'besi', 'metal', 'x')
@s('wiring-s1', 'hutan', -26, 24)
def _(): meja(); terminal((-2.2, .7, 0), 6, 1.1); saklar((.4, .9, .0), 1, (1,), .8); bohlam((2.1, .7, 0), True, .95); obeng((.2, -.9, 0), 18); [tube([(-2.2+i*.29, .35, .35), (-1.9+i*.35, -.3, .1), (.1+i*.3, -.1, .1), (.2+i*1.0, .6, .2)], .05, c) for i, c in enumerate(('L1', 'N', 'PE'))]
@s('wiring-s2', 'navy', -24, 22)
def _(): meja('abu'); kontaktor((-1.9, .7, 0), 'K1', on=True, s=.95); olr((-.6, .7, 0), .95); motor((1.6, .3, 0), 'oranye', .8); obeng((-.6, -1.0, 0), 10, 'kuning'); [tube([(-1.6+i*.3, .3, .3), (-1.2+i*.3, -.4, .08), (.6+i*.2, -.5, .08), (1.4+i*.1, -.2, 1.4)], .05, c) for i, c in enumerate(F3)]
@s('wiring-s3', 'terakota', -22, 20)
def _(): alas(6, 2.4); q = tiang((-2.2, .3, 0), 3.6); q2 = tiang((2.2, .3, 0), 3.6); [rentang(a, b, .25, 'gelap', .03) for a, b in zip(q, q2)]; trafo((0, -.2, 0), 'biru', .6); [tube([(-.3+.3*i, -.05, 1.75), (-.2+.2*i, .1, 2.6), (-.4+.4*i, .3, 3.5)], .03, 'gelap') for i in range(3)]
@s('wiring-s4', 'langit', -28, 12)
def _(): q = menara((0, 0, 0), 5.2, s=1.1); [rentang(a, (a[0]*2.6, a[1]+(-1.5), a[2]-.3), .3, 'gelap', .025) for a in q]; helm((2.0, -1.6, 0), 'kuning', .9); blok_tanah(3.4, 2.6, .3, (0, 0, -.3))
@s('wiring-s5', 'plum', -22, 18)
def _():
    for k in range(2):
        with at(-1.8+k*1.7, .2, 0): box(1.5, 1.3, 3.2, (0, 0, 0), 'gelap', bev=.05); [(box(1.3, .04, .3, (0, -.66, .2+j*.37), 'abutua', bev=.02), lampu_tanda((-.5, -.68, .35+j*.37), 'hijau', R=.035), lampu_tanda((-.38, -.68, .35+j*.37), 'kuning' if (j+k) % 3 == 0 else 'hijau', R=.035)) for j in range(8)]
    kwh((2.2, 0, .4), '14:05', .95); [tube([(.6, -.5, .6+.3*i), (1.0, -.9, .4+.2*i), (1.6+.2*i, -.35, .75)], .045, c) for i, c in enumerate(('biru', 'kuning', 'hijau'))]
@s('wiring-s6', 'mint', -22, 18)
def _(): tang_ampere((-1.7, 0, 0), '48.2', 1.0, 'L2'); layar(2.6, 1.8, (1.5, .3, 0), g_batang([.9, .8, .85, .55, .5, .45], ['#FF8F6B', '#FF8F6B', '#FF8F6B', '#7CF5B0', '#7CF5B0', '#7CF5B0'])); 
@s('wiring-s7', 'bata', -24, 16)
def _(): turbin((0, .2, 0), 1.0, 'tosca'); box(1.3, .7, 1.7, (3.9, 0, 0), 'putih', bev=.06); dial((3.9, -.37, 1.2), .36, 20, label='MW'); [tube([(2.0, -.3, 2.2), (2.8, -.7, 1.5-.1*i), (3.5+.2*i, -.3, .5)], .05, c) for i, c in enumerate(F3)]
@s('wiring-s8', 'kuning', -20, 18)
def _(): helm((-2.1, 0, 0), 'putih', 1.15); rcd((.2, .1, 0)); gembok((1.9, 0, 0), 'merah', .95, None); simbol_arde((3.4, 0, .2), 1.4, 'hijau'); [box(.62, .4, .85, (-2.5+i*.78, -1.5, 0), 'oranye', 'karet', .18) for i in range(2)]
@s('wiring-s9', 'biru', -22, 20)
def _(): drum((-2.3, .2, 0), .85, 'biru', 15); [penampang((-.0+i*1.0, -.1, 0), .42, 1.0, ('L1', 'L2', 'N', 'PE')[:3+i % 2], c) for i, c in enumerate(('gelap', 'krem', 'oranye'))]; klip((3.4, .2, 0), .8, 4, judul='RAB')
@s('wiring-s10', 'pasir', -24, 20)
def _(): pv((-1.8, .2, 0), 5, 4, .42, 32); inverter((1.0, .3, .2), .85); obeng((2.6, -.9, 0), 25, 'biru'); [(cyl(.12, .5, (2.2+i*.5, .3, .1), 'hitam', ax='-y'), cyl(.07, .3, (2.2+i*.5, -.2, .1), c, ax='-y')) for i, c in enumerate(('merah', 'biru'))]; tube([(-.7, 0, .6), (-.2, -.6, .3), (.6, -.3, .1)], .055, 'merah')
@s('wiring-s11', 'sage', -22, 18)
def _(): alas(6, 2.6, 'daun'); kwh((-1.9, 0, 0), '00820', .95); pohon((1.6, .4, 0), 1.7); awan((-.0, .2, 3.0), .7, 'putih'); txt('CO₂', (0, -.35, 3.05), .36, 'hutan2', ext=.02); tube([(-1.5, -.35, .4), (-.8, -.9, .15), (.6, -.7, .1), (1.6, .2, .3)], .06, 'hijau')
@s('wiring-s12', 'teal', -26, 18)
def _():
    charger((-1.9, .2, 0), 1.0, 'AC 7 kW', 'putih', 2.6)
    with at(1.4, 0, .6): cyl(1.0, .5, (0, .25, .7), 'gelap', 'kilap', '-y', bev=.1); cyl(.85, .03, (0, -.26, .7), 'abutua', ax='-y'); [cyl(R, .05, (x, -.28, .7+z), 'hitam', ax='-y') or cyl(R*.45, .1, (x, -.3, .7+z), 'emas', 'metal', '-y') for x, z, R in ((-.28, .35, .1), (.28, .35, .1), (-.45, -.02, .15), (.45, -.02, .15), (0, -.05, .17), (-.24, -.45, .14), (.24, -.45, .14))]
    box(1.1, .6, .6, (1.4, .1, 0), 'abu'); tube([(-1.5, -.3, 1.2), (-1.0, -1.0, .3), (.4, -.9, .1), (1.2, .2, .4)], .09, 'gelap')
@s('wiring-s13', 'pink', -22, 18)
def _(): box(1.6, 1.1, 1.2, (-2.2, .1, 0), 'hijau', bev=.08); box(1.7, 1.2, .14, (-2.2, .1, 1.18), 'gelap'); R = random.Random(8); [box(.3, .3, .3, (-2.2+R.uniform(-.5, .5), .1+R.uniform(-.3, .3), 1.3+R.uniform(0, .5)), R.choice(('putih', 'biru', 'kuning', 'daun')), r=(R.uniform(0, 80), R.uniform(0, 80), 0)) for _ in range(12)]; panah((-1.1, 0, .8), (-.2, 0, .8), .08, 'gelap'); genset((1.9, .1, 0), 'hijau', .85); bohlam((1.4, -1.5, 0), True, .7)
@s('wiring-s14', 'lilac', -24, 18)
def _(): elektroliser((-1.0, .2, 0), .85); [tabung((1.6+i*1.1, .2, 0), c, .82) for i, c in enumerate(('putih', 'langit'))]; terminal((-1.7, -1.3, 0), 5, 1.0); [tube([(-1.6+i*.26, -1.5, .3), (-1.5+i*.4, -1.0, .1), (-2.1+i*1.0, -.5, .4)], .05, c) for i, c in enumerate(('merah', 'hitam', 'PE'))]
@s('wiring-s15', 'arang', -26, 22)
def _():
    for i in range(3): [cyl(.34, 1.7, (-2.3+i*.8, .5-j*.8, 0), ('hijau', 'tosca', 'daun')[j], 'kilap', bev=.05) or cyl(.13, .1, (-2.3+i*.8, .5-j*.8, 1.7), 'besi', 'metal') for j in range(2)]
    [box(.95, .16, .04, (-1.9+i*.8, .5-(i % 2)*.8, 1.8), 'tembaga', 'metal', .01) for i in range(2)]; pcb(2.0, 1.3, (1.6, 0, 0), jalur=6); chip((1.6, .1, .1), .7, .7, 5, 'BMS', .9); [tube([(-.6, .3-.25*i, 1.6-.3*i), (0, 0-.2*i, 1.0), (.7, .3-.25*i, .15)], .04, c) for i, c in enumerate(('merah', 'kuning', 'hitam'))]; multimeter((3.5, .2, 0), '3.65', .75, 'V=', False)
@s('wiring-s16', 'abu', -20, 18)
def _():
    plc((-2.6, .3, 0), 2, .95); 
    with at(1.5, 0, 0): cyl(.7, .35, (0, 0, 0), 'gelap'); cyl(.45, .7, (0, 0, .35), 'oranye'); sph(.42, (0, 0, 1.2), 'oranye'); tube([(0, 0, 1.2), (.35, 0, 2.7)], .24, 'oranye', 'plastik', lurus=True); sph(.34, (.35, 0, 2.7), 'gelap'); tube([(.35, 0, 2.7), (1.75, 0, 2.35)], .18, 'oranye', 'plastik', lurus=True); sph(.22, (1.75, 0, 2.35), 'gelap'); [box(.09, .2, .55, (1.75+x, 0, 1.65), 'besi', 'metal') for x in (-.2, .2)]; box(.55, .25, .14, (1.75, 0, 2.1), 'gelap'); box(.5, .5, .5, (1.75, 0, 0), 'kuning')
