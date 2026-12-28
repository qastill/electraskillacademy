"""Pustaka komponen 3D untuk sampul lab. Depan benda menghadap -Y, Z ke atas."""
import bpy, bmesh, math, json, random
from contextlib import contextmanager
from mathutils import Matrix, Vector, Euler
from bpy_extras.object_utils import world_to_camera_view

STACK = [Matrix.Identity(4)]
ISI = []           # objek isi (dipakai untuk membingkai kamera)
C = dict(hutan2='#2C6F70', putih='#F4F2EC', krem='#E9DFC9', abu='#9AA3AB', abutua='#4B545E', gelap='#20262E', hitam='#14181D',
  biru='#2563A8', birutua='#12355B', birumuda='#8FBCE6', tosca='#1F8A84', hijau='#2E9E5B', hijautua='#1D5B3A', daun='#6FA84B',
  kuning='#F2B632', emas='#C9993A', oranye='#E87B2C', merah='#D0392F', coklat='#7A4A2B', tembaga='#C8743A', ungu='#6D4AA0',
  pink='#E58FA0', sage='#A9BFA0', terakota='#C4694A', tanah='#8A5B3A', tanah2='#5F3D28', pasir='#D9BE8C', besi='#C3C9CE', langit='#BFE0F5', layar='#0E1B2A',
  L1='#1A1D21', L2='#6B3F22', L3='#8A929A', N='#2A6FC4', PE='#7FB534', kaca='#D8ECF5', karat='#A5542C', beton='#B9B6AE')
FONT = {}
def font(n='Inter-Bold'):
    if n not in FONT: FONT[n] = bpy.data.fonts.load(f'/usr/share/fonts/opentype/inter/{n}.otf')
    return FONT[n]
def lin(h):
    h = C.get(h, h).lstrip('#'); v = [int(h[i:i+2], 16)/255 for i in (0, 2, 4)]
    return [(x/12.92 if x <= .04045 else ((x+.055)/1.055)**2.4) for x in v] + [1]
MATS = {}
def mat(c, k='plastik', e=3.0):
    key = (c, k, e)
    if key in MATS: return MATS[key]
    m = bpy.data.materials.new(f'{c}-{k}'); m.use_nodes = True
    b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'); i = b.inputs; i['Base Color'].default_value = lin(c)
    i['Roughness'].default_value = {'plastik': .42, 'metal': .28, 'karet': .8, 'glow': .5, 'kaca': .04, 'layar': .12, 'tanah': .95, 'kilap': .16}[k]
    if k == 'metal': i['Metallic'].default_value = 1
    if k == 'glow': i['Emission Color'].default_value = lin(c); i['Emission Strength'].default_value = e*.55
    if k == 'kaca': i['Transmission Weight'].default_value = .92; i['IOR'].default_value = 1.2
    if k == 'kilap': i['Coat Weight'].default_value = .6
    MATS[key] = m; return m

@contextmanager
def at(x=0, y=0, z=0, rz=0, rx=0, ry=0, s=1):
    STACK.append(STACK[-1] @ Matrix.Translation((x, y, z)) @ Euler([math.radians(a) for a in (rx, ry, rz)]).to_matrix().to_4x4() @ Matrix.Scale(s, 4))
    try: yield
    finally: STACK.pop()
def _obj(data, p, r=(0, 0, 0), m=None, frame=True):
    o = bpy.data.objects.new('o', data); bpy.context.scene.collection.objects.link(o)
    o.matrix_world = STACK[-1] @ Matrix.Translation(p) @ Euler([math.radians(a) for a in r]).to_matrix().to_4x4()
    if m: data.materials.append(m)
    if frame: ISI.append(o)
    return o
def _halus(me, sudut=35):
    for p in me.polygons: p.use_smooth = True
    try: me.set_sharp_from_angle(angle=math.radians(sudut))
    except Exception: pass
def box(w, d, h, p=(0, 0, 0), c='putih', k='plastik', bev=.04, r=(0, 0, 0), e=3.0):
    """Kotak: p = tengah alas."""
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    bmesh.ops.scale(bm, vec=(w, d, h), verts=bm.verts); bmesh.ops.translate(bm, vec=(0, 0, h/2), verts=bm.verts)
    b = min(bev, .45*min(w, d, h))
    if b > .002: bmesh.ops.bevel(bm, geom=list(bm.edges), offset=b, segments=3, profile=.6, affect='EDGES')
    me = bpy.data.meshes.new('b'); bm.to_mesh(me); bm.free(); _halus(me, 40)
    return _obj(me, p, r, mat(c, k, e))
def lathe(prof, p=(0, 0, 0), c='putih', k='plastik', seg=48, r=(0, 0, 0), e=3.0, tutup=True):
    """Putar profil [(r,z)…] mengelilingi Z."""
    v, f = [], []
    for (R, z) in prof:
        for i in range(seg): a = 2*math.pi*i/seg; v.append((R*math.cos(a), R*math.sin(a), z))
    n = len(prof)
    for j in range(n-1):
        for i in range(seg): i2 = (i+1) % seg; f.append((j*seg+i, j*seg+i2, (j+1)*seg+i2, (j+1)*seg+i))
    if tutup:
        if prof[0][0] > 1e-4: f.append(tuple(range(seg-1, -1, -1)))
        if prof[-1][0] > 1e-4: f.append(tuple((n-1)*seg+i for i in range(seg)))
    me = bpy.data.meshes.new('l'); me.from_pydata(v, [], f); me.validate(); _halus(me)
    return _obj(me, p, r, mat(c, k, e))
def cyl(R, h, p=(0, 0, 0), c='abu', k='plastik', ax='z', R2=None, bev=.03, seg=48, r=None, e=3.0):
    R2 = R if R2 is None else R2; b = min(bev, .4*min(R, h, R2 if R2 > .01 else R))
    prof = [(R-b, 0), (R, b), (R2, h-b), (max(R2-b, 0), h)]
    rr = {'z': (0, 0, 0), 'x': (0, 90, 0), 'y': (-90, 0, 0), '-y': (90, 0, 0), '-x': (0, -90, 0)}[ax] if r is None else r
    return lathe(prof, p, c, k, seg, rr, e)
def sph(R, p=(0, 0, 0), c='putih', k='plastik', sc=(1, 1, 1), e=3.0):
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=36, v_segments=20, radius=R); bmesh.ops.scale(bm, vec=sc, verts=bm.verts)
    me = bpy.data.meshes.new('s'); bm.to_mesh(me); bm.free()
    for q in me.polygons: q.use_smooth = True
    return _obj(me, p, (0, 0, 0), mat(c, k, e))
def torus(R, t, p=(0, 0, 0), c='abu', k='plastik', ax='z', bag=1.0, mulai=0, e=3.0):
    n = 64; pts = [(R*math.cos(mulai+2*math.pi*bag*i/n), R*math.sin(mulai+2*math.pi*bag*i/n), 0) for i in range(n+(bag < 1))]
    if ax == 'y': pts = [(x, 0, y) for x, y, _ in pts]
    if ax == 'x': pts = [(0, x, y) for x, y, _ in pts]
    return tube(pts, t, c, k, p, lurus=True, siklik=bag >= 1, e=e)
def tube(pts, R=.05, c='hitam', k='karet', p=(0, 0, 0), lurus=False, siklik=False, e=3.0):
    cu = bpy.data.curves.new('t', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = R; cu.bevel_resolution = 4; cu.use_fill_caps = True
    if lurus:
        s = cu.splines.new('POLY'); s.points.add(len(pts)-1)
        for q, w in zip(s.points, pts): q.co = (*w, 1)
    else:
        s = cu.splines.new('BEZIER'); s.bezier_points.add(len(pts)-1); cu.resolution_u = 12
        for q, w in zip(s.bezier_points, pts): q.co = w; q.handle_left_type = q.handle_right_type = 'AUTO'
    s.use_cyclic_u = siklik
    if c == 'PE': tube([(x, y-R*.55, z+R*.2) for x, y, z in pts], R*.66, 'kuning', k, p, lurus, siklik)
    return _obj(cu, p, (0, 0, 0), mat(c, k, e))
def kabel(a, b, c='L1', R=.045, turun=.5, k='karet'):
    """Kabel dari a ke b yang melendut ke depan bawah."""
    ax, ay, az = a; bx, by, bz = b
    m1 = (ax+(bx-ax)*.15, ay-.12, az-turun*.75); m2 = (ax+(bx-ax)*.85, by-.12, bz-turun*.75)
    return tube([a, m1, ((ax+bx)/2, (ay+by)/2-.2, min(az, bz)-turun), m2, b], R, c, k)
def txt(s, p=(0, 0, 0), size=.2, c='gelap', face='-y', ext=.006, k='plastik', e=3.0, f='Inter-Bold', rz=0, al='CENTER'):
    cu = bpy.data.curves.new('x', 'FONT'); cu.body = s; cu.size = size; cu.font = font(f); cu.align_x = al; cu.align_y = 'CENTER'; cu.extrude = ext
    return _obj(cu, p, {'-y': (90, 0, rz), 'z': (0, 0, rz), 'x': (90, 0, 90)}[face], mat(c, k, e))
def poly(pts, h, p=(0, 0, 0), c='emas', k='plastik', face='-y', bev=.02, e=3.0, frame=True):
    """Poligon 2D diberi tebal h, menghadap face."""
    cu = bpy.data.curves.new('p', 'CURVE'); cu.dimensions = '2D'; cu.fill_mode = 'BOTH'; cu.extrude = h/2; cu.bevel_depth = bev
    for ps in (pts if isinstance(pts[0][0], (list, tuple)) else [pts]):
        s = cu.splines.new('POLY'); s.points.add(len(ps)-1); s.use_cyclic_u = True
        for q, w in zip(s.points, ps): q.co = (w[0], w[1], 0, 1)
    return _obj(cu, p, {'-y': (90, 0, 0), 'z': (0, 0, 0)}[face], mat(c, k, e), frame)
PETIR = [(.12, .5), (-.28, -.06), (-.03, -.06), (-.12, -.5), (.28, .1), (.03, .1)]
def petir(p=(0, 0, 0), s=1, c='kuning', h=.12, k='plastik', face='-y', e=3.0):
    return poly([(x*s, y*s) for x, y in PETIR], h, p, c, k, face, e=e)
def panah(a, b, R=.05, c='kuning', k='plastik', e=3.0):
    a, b = Vector(a), Vector(b); d = (b-a); L = d.length; d.normalize(); q = d.to_track_quat('Z', 'Y').to_euler()
    r = [math.degrees(x) for x in q]
    cyl(R, L-R*4, a, c, k, r=r, bev=.01, e=e); lathe([(R*2.6, 0), (0, R*4.4)], a+d*(L-R*4.4), c, k, r=r, e=e)

# ── Panel tegangan rendah ─────────────────────────
def rel(w, p=(0, 0, 0)):
    x, y, z = p; box(w, .05, .36, (x, y, z), 'besi', 'metal', .01); box(w, .12, .06, (x, y-.05, z), 'besi', 'metal', .01); box(w, .12, .06, (x, y-.05, z+.3), 'besi', 'metal', .01)
def mcb(p=(0, 0, 0), n=1, on=True, label='C16', c='putih', tuas='gelap'):
    w = .42*n
    with at(*p):
        box(w-.015, .7, 1.5, (0, 0, 0), c, bev=.035); box(w-.015, .22, .72, (0, -.4, .39), c, bev=.03)
        for i in range(n):
            x = (i-(n-1)/2)*.42
            box(.2, .06, .34, (x, -.5, .58), 'abutua', bev=.02); box(.15, .22, .13, (x, -.6, .78 if on else .6), tuas, bev=.03, r=(-18 if on else 18, 0, 0))
            for z in (.16, 1.34): cyl(.075, .03, (x, -.345, z), 'besi', 'metal', '-y')
        txt(label, (0, -.518, .47), .13, 'gelap'); box(w-.06, .012, .05, (0, -.512, 1.02), 'biru', bev=.004)
def rcd(p=(0, 0, 0), n=2, label='30 mA'):
    mcb(p, n, True, label, 'putih', 'biru')
    with at(*p): box(.16, .1, .12, (.42*n/2-.2, -.52, .9), 'kuning', bev=.02)
def mccb(p=(0, 0, 0), label='250 A', s=1):
    with at(*p, s=s):
        box(1.3, .8, 2.0, (0, 0, 0), 'gelap', bev=.05); box(1.1, .2, .9, (0, -.45, .55), 'abutua', bev=.04); box(.34, .3, .24, (0, -.6, 1.0), 'krem', bev=.04)
        txt(label, (0, -.56, .7), .17, 'putih')
        for x in (-.4, 0, .4):
            for z in (.12, 1.72): box(.24, .06, .2, (x, -.41, z), 'tembaga', 'metal', .02)
def kontaktor(p=(0, 0, 0), label='K1', c='krem', on=False, s=1):
    with at(*p, s=s):
        box(1.05, .8, 1.5, (0, 0, 0), 'gelap', bev=.05); box(1.05, .3, .95, (0, -.5, .28), c, bev=.05); box(.5, .12, .42, (0, -.68, .54), 'abutua', bev=.03)
        box(.34, .1, .26, (0, -.72 if on else -.76, .62), 'hijau' if on else 'biru', bev=.03)
        txt(label, (.34, -.66, 1.08), .16, 'gelap')
        for x in (-.34, 0, .34):
            for z in (.13, 1.37): cyl(.085, .04, (x, -.39, z), 'besi', 'metal', '-y')
def olr(p=(0, 0, 0), s=1):
    with at(*p, s=s):
        box(1.05, .8, .85, (0, 0, 0), 'gelap', bev=.05); box(1.05, .2, .5, (0, -.45, .18), 'krem', bev=.04)
        cyl(.15, .05, (-.28, -.55, .43), 'putih', ax='-y'); box(.03, .02, .22, (-.28, -.61, .32), 'merah', bev=.004)
        cyl(.075, .08, (.12, -.55, .43), 'biru', ax='-y'); cyl(.075, .08, (.36, -.55, .43), 'merah', ax='-y')
def panel(w=3.4, h=4, d=.9, c='putih', pintu=True, dalam='besi'):
    """Kotak panel terbuka; isi diletakkan di y=-0.1."""
    t = .08
    box(w, t, h, (0, d/2, 0), c, bev=.02)
    box(t, d, h, (-w/2, 0, 0), c, bev=.02); box(t, d, h, (w/2, 0, 0), c, bev=.02); box(w, d, t, (0, 0, 0), c, bev=.02); box(w+t, d, t, (0, 0, h-t), c, bev=.02)
    box(w-.35, .04, h-.35, (0, d/2-.08, .17), dalam, bev=.01)
    if pintu:
        with at(w/2+.02, -d/2, 0, rz=22):
            box(w*.55, .08, h, (w*.275, 0, 0), c, bev=.03); petir((w*.3, -.06, h*.72), .7, 'kuning', .03); box(.1, .1, .4, (w*.48, -.06, h*.42), 'gelap', bev=.03)
def busbar(w, p, warna=('L1', 'L2', 'L3'), jarak=.22, mm=True):
    for i, c in enumerate(warna):
        z = p[2]-i*jarak
        box(w, .06, .13, (p[0], p[1], z), 'tembaga', 'metal', .01); box(.18, .075, .14, (p[0]-w/2+.12, p[1], z-.005), c, bev=.01)
def tombol(p, c='hijau', label=None, jamur=False, s=1):
    with at(*p, s=s):
        cyl(.24, .08, (0, 0, 0), 'besi', 'metal', '-y')
        if jamur: cyl(.13, .14, (0, -.08, 0), 'gelap', ax='-y'); cyl(.32, .14, (0, -.2, 0), c, 'kilap', '-y', bev=.06)
        else: cyl(.17, .12, (0, -.07, 0), c, 'kilap', '-y')
        if label: txt(label, (0, -.02, -.42), .16, 'gelap')
def lampu_tanda(p, c='merah', nyala=True, R=.17):
    cyl(R*1.3, .07, p, 'besi', 'metal', '-y'); sph(R, (p[0], p[1]-.07, p[2]), c, 'glow' if nyala else 'kilap', (1, .7, 1), e=2.2)
def kwh(p=(0, 0, 0), angka='01482.6', s=1):
    with at(*p, s=s):
        box(1.9, .6, 2.6, (0, 0, 0), 'abutua', bev=.12); box(1.6, .25, 1.55, (0, -.36, .85), 'putih', bev=.1)
        box(1.3, .04, .46, (0, -.49, 1.6), 'layar', 'layar', .02); txt(angka, (0, -.52, 1.83), .3, '#8DF0B4', k='glow', e=1.6)
        txt('kWh', (.45, -.495, 1.38), .2, 'gelap'); lampu_tanda((-.5, -.48, 1.38), 'merah', R=.06)
        for x in (-.6, -.2, .2, .6): cyl(.1, .05, (x, -.3, .35), 'besi', 'metal', '-y')
def saklar(p=(0, 0, 0), n=1, on=(1,), s=1):
    with at(*p, s=s):
        box(1.5, .14, 1.5, (0, 0, 0), 'putih', bev=.06); w = 1.0/n
        for i in range(n): box(w-.04, .16, 1.0, ((i-(n-1)/2)*w, -.09, .25), 'krem', bev=.04, r=(7 if on[i % len(on)] else -7, 0, 0))
def stopkontak(p=(0, 0, 0), s=1):
    with at(*p, s=s):
        box(1.5, .14, 1.5, (0, 0, 0), 'putih', bev=.06); torus(.5, .05, (0, -.08, .75), 'krem', ax='y'); cyl(.46, .02, (0, -.07, .75), 'krem', ax='-y')
        for x in (-.2, .2): cyl(.075, .03, (x, -.085, .75), 'hitam', ax='-y')
        for z in (.33, 1.1): box(.14, .1, .08, (0, -.1, z), 'tembaga', 'metal', .02)
def bohlam(p=(0, 0, 0), nyala=True, s=1, e=2.6, c='#FFB84A', gantung=False):
    with at(*p, rx=180 if gantung else 0, s=s):
        cyl(.2, .34, (0, 0, 0), 'besi', 'metal'); [torus(.2, .02, (0, 0, .08+i*.08), 'besi', 'metal') for i in range(3)]
        P = [(.19, .34), (.2, .42), (.25, .52), (.35, .66), (.45, .82)]+[(.5*math.cos(a), .97+.5*math.sin(a)) for a in [i*math.pi/28 for i in range(15)]]
        lathe(P[:-1]+[(0, 1.47)], (0, 0, 0), c if nyala else '#E8E6DF', 'glow' if nyala else 'kilap', e=e)
        if gantung: cyl(.24, .3, (0, 0, -.2), 'gelap'); tube([(0, 0, -.2), (0, 0, -1.6)], .035, 'gelap', lurus=True)
def tl(p=(0, 0, 0), L=3, e=4):
    box(L, .5, .14, p, 'putih', bev=.03); cyl(.09, L-.3, (p[0]-L/2+.15, p[1], p[2]-.09), '#FFF6DD', 'glow', 'x', e=e)

# ── Mesin ─────────────────────────────────────────
def motor(p=(0, 0, 0), c='biru', s=1, rz=0, poros=True):
    with at(*p, rz=rz, s=s):
        cyl(.78, 1.9, (-.95, 0, 1.0), c, 'plastik', 'x', bev=.05)
        for i in range(24):
            a = 2*math.pi*i/24; box(1.6, .05, .16, (0, math.cos(a)*.84, 1.0+math.sin(a)*.84-.0), c, bev=.01, r=(math.degrees(a)-90, 0, 0)) if not (.9 < a < 2.2) else None
        for x in (-1.05, .93): cyl(.93, .14, (x, 0, 1.0), c, ax='x', bev=.05)
        cyl(.84, .42, (-1.45, 0, 1.0), 'abutua', ax='x', bev=.12)
        cyl(.3, .16, (1.05, 0, 1.0), c, ax='x')
        if poros: cyl(.14, .6, (1.15, 0, 1.0), 'besi', 'metal', 'x')
        for x in (-.7, .7): box(.32, 1.5, .16, (x, 0, 0), c); box(.24, .9, .3, (x, 0, .1), c)
        box(.8, .75, .42, (0, 0, 1.78), 'abutua', bev=.05)
def trafo(p=(0, 0, 0), c='abu', s=1, hv=3, lv=4, besar=False):
    with at(*p, s=s):
        box(2.2, 1.1, 1.7, (0, 0, .2), c, bev=.05); box(2.4, 1.3, .12, (0, 0, 1.9), c); [box(.3, 1.3, .2, (x, 0, 0), 'abutua') for x in (-.75, .75)]
        for i in range(9): box(.07, .34, 1.3, (-.88+i*.22, -.72, .4), c, bev=.02)
        for i in range(5): box(.34, .07, 1.3, (1.27, -.44+i*.22, .4), c, bev=.02)
        for i in range(hv): isolator((-.65+i*.65, .25, 2.0), .85 if besar else .7)
        for i in range(lv): isolator((-.72+i*.48, -.38, 2.0), .3, 'putih')
        if besar: cyl(.3, 1.9, (-.95, .75, 2.75), c, ax='x'); [box(.1, .1, .8, (x, .75, 2.0), c) for x in (-.6, .6)]
        petir((0, -.92, 1.08), .55, 'kuning', .03)
def isolator(p=(0, 0, 0), h=.7, c='coklat'):
    n = max(3, int(h/.12)); prof = []
    for i in range(n): z = i*h/n; prof += [(.07, z), (.15, z+h/n*.3), (.07, z+h/n*.8)]
    lathe(prof+[(.05, h)], p, c, 'kilap', 24); cyl(.035, .14, (p[0], p[1], p[2]+h), 'besi', 'metal')
def menara(p=(0, 0, 0), h=5, c='besi', s=1, lengan=3):
    with at(*p, s=s):
        B, T = .8, .16
        def kaki(z): t = min(z/(h*.72), 1); return B+(T-B)*t
        zs = [0, .17*h, .32*h, .45*h, .56*h, .65*h, .72*h, .82*h, .92*h, h]
        for sx in (-1, 1):
            for sy in (-1, 1): tube([(sx*kaki(z), sy*kaki(z), z) for z in zs[:-1]]+[(0, 0, h*1.02)], .04, c, 'metal', lurus=True)
        for a, b in zip(zs[:-2], zs[1:-1]):
            A, D = kaki(a), kaki(b)
            for q in ([(-A, -A, a), (D, -D, b)], [(A, -A, a), (-D, -D, b)], [(-A, A, a), (D, D, b)], [(A, A, a), (-D, D, b)], [(-A, -A, a), (-D, D, b)], [(-A, A, a), (-D, -D, b)], [(A, -A, a), (D, D, b)], [(A, A, a), (D, -D, b)], [(-D, -D, b), (D, -D, b)], [(D, -D, b), (D, D, b)]): tube(q, .022, c, 'metal', lurus=True)
        for i in range(lengan):
            z = h*(.68+.11*i); L = 1.25-.12*i
            for sx in (-1, 1):
                for q in ([(0, -.12, z), (sx*L, 0, z)], [(0, .12, z), (sx*L, 0, z)], [(0, 0, z+.28), (sx*L, 0, z)]): tube(q, .028, c, 'metal', lurus=True)
                lathe([(.02, 0), (.09, .05), (.03, .1), (.09, .15), (.03, .2), (.09, .25), (.02, .32)], (sx*L, 0, z-.32), 'coklat', 'kilap', 20)
    return [(p[0]+sx*(1.25-.12*i)*s, p[1], p[2]+(h*(.68+.11*i)-.34)*s) for i in range(lengan) for sx in (-1, 1)]
def rentang(a, b, sag=.5, c='gelap', R=.018): 
    n = 14; tube([tuple(a[j]+(b[j]-a[j])*i/n-(sag*4*(i/n)*(1-i/n) if j == 2 else 0) for j in range(3)) for i in range(n+1)], R, c, 'karet', lurus=True)
def tiang(p=(0, 0, 0), h=4, s=1):
    with at(*p, s=s):
        cyl(.16, h, (0, 0, 0), 'beton', R2=.1); box(1.7, .12, .14, (0, 0, h-.45), 'abutua')
        for x in (-.75, 0, .75): isolator((x, 0, h-.31), .32, 'coklat')
    return [(p[0]+x*s, p[1], p[2]+(h+.1)*s) for x in (-.75, 0, .75)]
def genset(p=(0, 0, 0), c='kuning', s=1):
    with at(*p, s=s):
        box(3.3, 1.2, .3, (0, 0, 0), 'gelap'); box(1.7, .9, 1.0, (-.55, 0, .3), c, bev=.08); [cyl(.13, .22, (-1.2+i*.32, 0, 1.3), 'abutua') for i in range(5)]
        cyl(.55, 1.1, (.4, 0, .95), 'biru', ax='x', bev=.08); box(.1, 1.25, 1.35, (-1.6, 0, .3), 'gelap'); [box(.03, 1.05, .05, (-1.66, 0, .45+i*.16), 'abu', bev=.01) for i in range(7)]
        tube([(-.9, .3, 1.3), (-.9, .3, 1.9), (-.5, .3, 2.1)], .09, 'besi', 'metal'); box(.7, .3, .55, (1.35, -.3, 1.3), 'putih'); box(.45, .03, .22, (1.35, -.46, 1.5), 'layar', 'layar', .01); box(.12, .12, 1.0, (1.35, -.3, .3), 'abutua')
def turbin(p=(0, 0, 0), s=1, c='hijau'):
    """Generator + turbin satu poros."""
    with at(*p, s=s):
        box(5.4, 1.5, .28, (0, 0, 0), 'beton')
        lathe([(.95, 0), (.95, .3), (.55, 1.3), (.8, 2.0), (.8, 2.2)], (-2.5, 0, 1.2), 'besi', 'metal', r=(0, 90, 0))
        cyl(.13, 1.1, (-.4, 0, 1.2), 'besi', 'metal', 'x'); cyl(.32, .16, (.05, 0, 1.2), 'gelap', ax='x')
        cyl(.95, 1.8, (.5, 0, 1.2), c, ax='x', bev=.12); [cyl(1.0, .1, (.75+i*.42, 0, 1.2), c, ax='x') for i in range(4)]
        box(1.2, .7, .4, (1.4, 0, 2.05), 'abutua'); cyl(.4, .4, (2.3, 0, 1.2), 'abutua', ax='x')
        for x in (-2.1, -.8, .8, 2.0): box(.3, 1.2, .6, (x, 0, .2), 'abutua')
# ── EBT ───────────────────────────────────────────
def pv(p=(0, 0, 0), nx=6, ny=4, sel=.42, tilt=32, kaki=True, rz=0, s=1):
    with at(*p, rz=rz, s=s):
        W, H = nx*sel+.12, ny*sel+.12
        with at(0, 0, .45 if kaki else 0, rx=tilt):
            box(W, H, .07, (0, H/2, 0), 'besi', 'metal', .02); box(W-.08, H-.08, .02, (0, H/2, .062), '#0E2A52', 'kilap', .004)
            for i in range(nx):
                for j in range(ny): box(sel-.035, sel-.035, .012, (-W/2+.06+sel*(i+.5), .06+sel*(j+.5), .08), '#1B4A8C', 'kilap', .03)
        if kaki:
            y = math.cos(math.radians(tilt))*H*.8; z = .45+math.sin(math.radians(tilt))*H*.8
            for x in (-W*.32, W*.32): tube([(x, .1, 0), (x, .1, .5)], .05, 'besi', 'metal', lurus=True); tube([(x, y, 0), (x, y, z-.02)], .05, 'besi', 'metal', lurus=True)
def matahari(p, R=.6, e=2.4): sph(R, p, '#FFB21F', 'glow', e=e); [box(.07, .07, .3, (p[0]+math.sin(a)*R*1.35, p[1], p[2]+math.cos(a)*R*1.35-.0), '#FFB21F', 'glow', .02, r=(0, math.degrees(a), 0), e=e) for a in [i*math.pi/5 for i in range(10)]]
def inverter(p=(0, 0, 0), s=1, label='5 kW', c='putih'):
    with at(*p, s=s):
        box(1.7, .55, 2.2, (0, 0, 0), c, bev=.12); box(.9, .04, .5, (0, -.28, 1.4), 'layar', 'layar', .02); txt(label, (0, -.31, 1.65), .22, '#7CE3FF', k='glow', e=1.6)
        box(1.72, .4, .1, (0, .02, 1.1), 'kuning', bev=.02); lampu_tanda((-.35, -.28, .85), 'hijau', R=.05); lampu_tanda((-.15, -.28, .85), 'kuning', R=.05)
        for x in (-.5, -.2, .2, .5): cyl(.08, .16, (x, 0, -.14), 'gelap')
def baterai(p=(0, 0, 0), s=1, c='hijau', label='51,2 V', isi=4):
    with at(*p, s=s):
        box(2.0, 1.1, 1.2, (0, 0, 0), 'gelap', bev=.07); box(2.02, 1.12, .24, (0, 0, .82), c, bev=.05); txt(label, (0, -.57, .6), .24, 'putih')
        [box(.2, .03, .16, (-.45+i*.3, -.555, .2), 'hijau' if i < isi else 'abutua', 'glow' if i < isi else 'plastik', .02, e=1.5) for i in range(4)]
        for x, k in ((-.65, 'merah'), (.65, 'hitam')): cyl(.13, .2, (x, 0, 1.2), k); cyl(.07, .12, (x, 0, 1.4), 'besi', 'metal')
def kontainer(p=(0, 0, 0), w=4.2, h=2, d=1.7, c='putih', s=1, strip='hijau', pintu=4, logo=True):
    with at(*p, s=s):
        box(w, d, h, (0, 0, .15), c, bev=.05); box(w+.04, d+.04, .14, (0, 0, .1), 'abutua'); box(w+.02, d+.02, .12, (0, 0, h-.12), strip, bev=.02)
        for i in range(pintu):
            x = -w/2+w*(i+.5)/pintu; box(w/pintu-.08, .04, h-.55, (x, -d/2-.01, .32), c, bev=.02); box(.05, .06, .3, (x+w/pintu*.32, -d/2-.04, h*.5), 'gelap', bev=.01)
            [box(w/pintu*.5, .03, .035, (x, -d/2-.035, .5+j*.09), 'abutua', bev=.005) for j in range(4)]
        if logo: petir((-w/2+w*.5/pintu, -d/2-.06, h*.72), .5, 'kuning', .03)
        box(w*.3, d*.55, .24, (w*.15, 0, h+.13), 'abu', bev=.03); cyl(d*.2, .05, (w*.15, 0, h+.36), 'abutua')
def kincir(p=(0, 0, 0), h=4.6, s=1, putar=15):
    with at(*p, s=s):
        cyl(.15, h, (0, 0, 0), 'putih', R2=.08); box(.26, .7, .26, (0, .05, h-.08), 'putih', bev=.08); sph(.15, (0, -.36, h+.05), 'putih')
        for i in range(3):
            with at(0, -.36, h+.05, ry=putar+120*i): poly([(-.04, .1), (-.12, .4), (-.07, 1.2), (-.015, 2.1), (.02, 2.1), (.05, 1.2), (.06, .1)], .03, (0, 0, 0), 'putih', bev=.01)
def mobil(p=(0, 0, 0), c='tosca', s=1, rz=0):
    with at(*p, rz=rz, s=s):
        box(3.5, 1.5, .62, (0, 0, .32), c, 'kilap', .2); 
        poly([(-1.35, 0), (-.95, .68), (.35, .72), (1.05, 0)], 1.2, (-.05, 0, .88), c, 'kilap', bev=.06); poly([(-1.12, .04), (-.82, .58), (.28, .6), (.8, .04)], 1.32, (-.05, 0, .9), '#1A2733', 'kilap', bev=.02)
        for x in (-1.1, 1.1):
            for y in (-.72, .72): cyl(.36, .22, (x, y+.11, .36), 'hitam', 'karet', '-y', bev=.05); cyl(.2, .24, (x, y+.12, .36), 'besi', 'metal', '-y')
        for y in (-.5, .5): box(.06, .3, .12, (1.74, y, .62), '#FFF2C4', 'glow', .03, e=3); box(.06, .3, .1, (-1.74, y, .66), 'merah', 'glow', .03, e=1.5)
def charger(p=(0, 0, 0), s=1, label='DC 60 kW', c='putih', tinggi=2.9):
    with at(*p, s=s):
        box(1.2, .8, tinggi, (0, 0, 0), c, bev=.12); box(1.22, .3, tinggi-.3, (0, .1, .15), 'hijau', bev=.05); box(.85, .04, .7, (0, -.4, tinggi-1.05), 'layar', 'layar', .03)
        petir((0, -.43, tinggi-.7), .5, '#7CF5B0', .02, 'glow', e=1.8); txt(label, (0, -.41, tinggi-1.3), .16, 'gelap'); box(.3, .16, .35, (.0, -.44, 1.0), 'gelap')
def steker(a, b, c='gelap', turun=.7, R=.06): kabel(a, b, c, R, turun)
def tabung(p=(0, 0, 0), c='putih', s=1, label='H₂', h=2.6, R=.55):
    with at(*p, s=s):
        lathe([(R*.7, 0), (R, .12), (R, h-.5), (R*.75, h-.15), (R*.25, h), (.12, h+.12)], (0, 0, 0), c, 'kilap'); cyl(.09, .2, (0, 0, h+.05), 'tembaga', 'metal'); torus(.14, .03, (0, 0, h+.28), 'merah')
        cyl(R+.01, .3, (0, 0, h*.5-.15), 'tosca', bev=.01); txt(label, (0, -R-.03, h*.5), .3, 'putih')
def elektroliser(p=(0, 0, 0), s=1, n=11):
    with at(*p, s=s):
        box(3.2, 1.3, .22, (0, 0, 0), 'abutua'); [box(.14, 1.15, 1.35, (-1.35+.05, 0, .25), 'besi', 'metal'), box(.14, 1.15, 1.35, (1.3, 0, .25), 'besi', 'metal')]
        for i in range(n): box(.16, 1.0, 1.15, (-1.1+i*2.2/(n-1), 0, .35), 'tosca' if i % 2 else 'putih', bev=.02)
        for y in (-.45, .45):
            for z in (.5, 1.38): cyl(.045, 2.9, (-1.45, y, z), 'besi', 'metal', 'x')
def pohon(p=(0, 0, 0), s=1, c='daun'):
    with at(*p, s=s): cyl(.09, .6, (0, 0, 0), 'coklat'); sph(.55, (0, 0, 1.0), c); sph(.38, (.3, -.1, .8), c); sph(.36, (-.28, .1, .85), 'hijau')
def awan(p=(0, 0, 0), s=1, c='putih', label=None):
    with at(*p, s=s):
        for x, z, r in ((-.6, 0, .4), (0, .18, .56), (.62, .02, .42), (.15, -.1, .45), (-.25, -.1, .42)): sph(r, (x, 0, z), c, 'karet')
        if label: txt(label, (0, -.6, .08), .42, 'gelap', ext=.02)
# ── Bangunan ──────────────────────────────────────
def rumah(p=(0, 0, 0), s=1, c='krem', atap='karat', nyala=True):
    with at(*p, s=s):
        box(2.6, 2, 1.5, (0, 0, 0), c, bev=.03); poly([(-1.6, 0), (0, 1.05), (1.6, 0)], 2.3, (0, 0, 1.5), atap, bev=.03)
        box(.5, .05, .95, (.65, -1.01, 0), 'coklat', bev=.02)
        for x in (-.65,): box(.75, .05, .6, (x, -1.01, .55), '#FFD98A' if nyala else 'langit', 'glow' if nyala else 'kilap', .02, e=1.8); box(.04, .07, .6, (x, -1.02, .55), 'putih', bev=0); box(.75, .07, .04, (x, -1.02, .83), 'putih', bev=0)
def gedung(p=(0, 0, 0), w=1.8, d=1.4, lt=6, s=1, c='birutua', kol=4, nyala=.6, benih=3):
    R = random.Random(benih); h = lt*.55+.2
    with at(*p, s=s):
        box(w, d, h, (0, 0, 0), c, bev=.03); box(w*.5, d*.5, .22, (0, 0, h), 'abu')
        for i in range(lt):
            for j in range(kol):
                n = R.random() < nyala; box(w/kol*.68, .04, .33, (-w/2+w*(j+.5)/kol, -d/2-.005, .25+i*.55), '#FFD98A' if n else '#7FA9CC', 'glow' if n else 'kilap', .01, e=1.4)
            for j in range(3):
                n = R.random() < nyala; box(.04, d/3*.65, .33, (w/2+.005, -d/2+d*(j+.5)/3, .25+i*.55), '#FFD98A' if n else '#7FA9CC', 'glow' if n else 'kilap', .01, e=1.4)
def pabrik(p=(0, 0, 0), s=1, c='krem', asap=True, cerobong=2):
    with at(*p, s=s):
        for i in range(3): poly([(0, 0), (0, 1.5), (1.15, 1.0), (1.15, 0)], 1.8, (-1.7+i*1.15, 0, 0), c, bev=.02); box(.7, .05, .4, (-1.12+i*1.15, -.93, .35), '#FFD98A', 'glow', .02, e=1.5)
        for i in range(cerobong): cyl(.2, 2.7, (-1.35+i*.75, .55, .3), 'karat', R2=.14); cyl(.165, .2, (-1.35+i*.75, .55, 2.6), 'putih')
        if asap: [sph(.22+.09*i, (-1.35+.18*i, .55, 3.15+.32*i), 'putih', 'karet') for i in range(3)]
def menara_dingin(p=(0, 0, 0), s=1, c='beton'):
    prof = [(1.0*math.sqrt(1+((z-1.9)/1.5)**2)*.72, z) for z in [i*.16 for i in range(17)]]
    with at(*p, s=s): lathe(prof+[(prof[-1][0]-.07, 2.56), (prof[-1][0]-.14, 2.2)], (0, 0, 0), c, tutup=False); [sph(.38+.08*i, (.1*i, 0, 2.75+.42*i), 'putih', 'karet') for i in range(3)]
def helm(p=(0, 0, 0), c='kuning', s=1):
    with at(*p, s=s): lathe([(.92, 0), (.9, .06), (.74, .1), (.72, .35), (.58, .62), (.3, .8), (0, .86)], (0, 0, 0), c, 'kilap'); box(.16, 1.15, .1, (0, 0, .76), c, 'kilap', .05); cyl(.5, .06, (0, -.5, .02), c, 'kilap')
# ── Alat ukur, layar, kertas ──────────────────────
def layar(w=3.2, h=2, p=(0, 0, 0), gambar=None, kaki=True, bg='layar', c='gelap', s=1, rz=0):
    """Monitor. gambar(w,h) menggambar di bidang layar (x: -w/2..w/2, z: 0..h)."""
    with at(*p, rz=rz, s=s):
        z0 = .65 if kaki else 0
        if kaki: box(1.1, .7, .07, (0, .1, 0), 'besi', 'metal'); box(.2, .12, z0+.3, (0, .16, 0), 'besi', 'metal')
        box(w+.2, .14, h+.2, (0, 0, z0), c, bev=.05); box(w, .02, h, (0, -.07, z0+.1), bg, 'layar', .01)
        if gambar:
            with at(0, -.1, z0+.1): gambar(w, h)
def laptop(p=(0, 0, 0), gambar=None, s=1, rz=0, w=3, h=1.85):
    with at(*p, rz=rz, s=s):
        box(w+.2, 2, .12, (0, 0, 0), 'besi', 'metal', .04); box(w-.3, 1.0, .02, (0, .25, .115), 'gelap', bev=.01); box(.9, .5, .02, (0, -.62, .115), 'abu', bev=.01)
        for i in range(4):
            for j in range(11): box((w-.4)/11-.05, .18, .03, (-(w-.4)/2+(j+.5)*(w-.4)/11, .62-.24*i, .125), 'abutua', bev=.01)
        with at(0, .98, .12, rx=-14):
            box(w+.2, .1, h+.2, (0, 0, 0), 'gelap', bev=.04); box(w, .02, h, (0, -.05, .1), 'layar', 'layar', .01)
            if gambar:
                with at(0, -.08, .1): gambar(w, h)
def G(c, e=2.0): return dict(c=c, k='glow', e=e)
def garis(pts, c='#4FD6FF', R=.03, e=2.2): tube([(x, 0, z) for x, z in pts], R, c, 'glow', lurus=True, e=e)
def batang(vals, w, h, warna='#4FD6FF', m=.2, e=1.6):
    n = len(vals); lw = (w-2*m)/n
    for i, v in enumerate(vals): box(lw*.66, .03, max(.03, v*(h-2*m)), (-w/2+m+lw*(i+.5), 0, m), warna[i % len(warna)] if isinstance(warna, (list, tuple)) else warna, 'glow', .01, e=e)
def sumbu(w, h, m=.15, c='#5B7388'): garis([(-w/2+m, h-m), (-w/2+m, m), (w/2-m, m)], c, .012, .8)
def kurva(fn, w, h, m=.2, **k): n = 40; garis([(-w/2+m+(w-2*m)*i/n, m+(h-2*m)*fn(i/n)) for i in range(n+1)], **k)
def g_kurva(*fns, warna=('#4FD6FF', '#FFC857', '#FF6B6B', '#7CF5B0'), R=.03):
    def f(w, h):
        sumbu(w, h)
        for i, fn in enumerate(fns): kurva(fn, w, h, c=warna[i % 4], R=R)
    return f
def g_batang(vals, warna='#4FD6FF', garisfn=None):
    def f(w, h):
        sumbu(w, h); batang(vals, w, h, warna)
        if garisfn: 
            with at(0, -.03, 0): kurva(garisfn, w, h, c='#FFC857')
    return f
def g_teks(*baris, c='#7CF5B0', size=.32):
    def f(w, h):
        for i, b in enumerate(baris): txt(b, (0, 0, h-(i+.5)*h/len(baris)), size if i else size*1.25, c if i else '#FFFFFF', k='glow', e=1.5)
    return f
def multimeter(p=(0, 0, 0), angka='230.4', s=1, sat='V~', probe=True, rx=0):
    with at(*p, rx=rx, s=s):
        box(1.5, .5, 2.7, (0, 0, 0), 'kuning', bev=.16); box(1.3, .4, 2.5, (0, -.08, .1), 'gelap', bev=.1); box(1.1, .04, .62, (0, -.29, 1.8), '#B9CDB4', 'layar', .03); txt(angka, (-.05, -.32, 2.1), .36, 'hitam'); txt(sat, (.4, -.32, 1.89), .13, 'hitam')
        cyl(.42, .1, (0, -.28, 1.1), 'abutua', ax='-y'); box(.1, .1, .62, (0, -.4, .79), 'putih', bev=.03, r=(0, 0, 0)); [cyl(.035, .02, (.55*math.sin(a), -.285, 1.1+.55*math.cos(a)), 'putih', ax='-y') for a in [i*.63-2.2 for i in range(8)]]
        cyl(.1, .06, (-.3, -.28, .32), 'hitam', ax='-y'); cyl(.1, .06, (.3, -.28, .32), 'merah', ax='-y')
        if probe:
            for x, c in ((-.3, 'hitam'), (.3, 'merah')):
                sx = -1 if x < 0 else 1; tube([(x, -.36, .32), (x+sx*.1, -.7, .1), (x+sx*.7, -.8, .06), (x+sx*1.1, -.5, .08), (x+sx*1.35, -.3, .6)], .045, c); cyl(.085, .9, (x+sx*1.35, -.3, .6), c, R2=.06); cyl(.02, .35, (x+sx*1.35, -.3, 1.5), 'besi', 'metal')
def tang_ampere(p=(0, 0, 0), angka='48.2', s=1, kab='L1'):
    with at(*p, s=s):
        torus(.62, .15, (0, 0, 2.75), 'oranye', ax='y'); box(1.1, .5, 2.2, (0, 0, 0), 'gelap', bev=.14); box(1.12, .3, .3, (0, 0, 1.8), 'oranye', bev=.08); box(.8, .04, .45, (0, -.26, .25), '#B9CDB4', 'layar', .02); txt(angka, (0, -.29, .47), .28, 'hitam'); cyl(.3, .1, (0, -.25, 1.25), 'abutua', ax='-y'); txt('A', (0, -.36, 1.25), .24, 'putih')
        if kab: cyl(.24, 2.4, (0, 1.2, 2.75), kab, 'karet', '-y')
def osiloskop(p=(0, 0, 0), fns=None, s=1, rz=0):
    with at(*p, rz=rz, s=s):
        box(3.8, 1.1, 2.2, (0, 0, 0), 'krem', bev=.1); box(2.3, .04, 1.65, (-.6, -.55, .28), 'layar', 'layar', .03)
        with at(-.6, -.59, .28):
            for i in range(1, 6): garis([(-1.1+i*.367, .06), (-1.1+i*.367, 1.6)], '#2B4A60', .006, .6)
            for i in range(1, 5): garis([(-1.1, .33*i), (1.1, .33*i)], '#2B4A60', .006, .6)
            with at(0, -.03, 0): [kurva(fn, 2.3, 1.65, .1, c=('#FFD23F', '#4FD6FF')[i % 2], R=.028) for i, fn in enumerate(fns or [])]
        for i, z in enumerate((1.75, 1.3)): [cyl(.15, .14, (x, -.55, z), 'gelap', ax='-y') for x in (.95, 1.45)]
        for x, c in ((.85, 'kuning'), (1.2, 'biru'), (1.55, 'hijau')): cyl(.12, .1, (x, -.55, .8), 'besi', 'metal', '-y'); box(.2, .03, .06, (x, -.56, .5), c)
def dial(p=(0, 0, 0), R=1, sudut=35, c='putih', label='', s=1, zona=None, tick=12):
    """Alat ukur bundar; sudut jarum 0 = atas."""
    with at(*p, s=s):
        cyl(R*1.12, .24, (0, 0, 0), 'gelap', 'kilap', '-y', bev=.08); cyl(R, .03, (0, -.23, 0), c, ax='-y')
        for i in range(tick):
            a = 2*math.pi*i/tick; q = [(math.sin(a)*R*r, 0, math.cos(a)*R*r) for r in (.8, .93)]; tube(q, .018*R, 'gelap', p=(0, -.27, 0), lurus=True)
        if zona: torus(R*.7, .045*R, (0, -.27, 0), zona[0], ax='y', bag=zona[2], mulai=zona[1])
        a = math.radians(sudut); poly([(-.05*R, -.1*R), (0, .78*R), (.05*R, -.1*R)], .03, (0, 0, 0), 'merah', bev=.004).matrix_world = STACK[-1] @ Matrix.Translation((0, -.3, 0)) @ Euler((0, a, 0)).to_matrix().to_4x4() @ Euler((math.pi/2, 0, 0)).to_matrix().to_4x4()
        cyl(.09*R, .08, (0, -.27, 0), 'gelap', ax='-y')
        if label: txt(label, (0, -.28, -R*.42), R*.26, 'gelap')
def relai(p=(0, 0, 0), kode='51', s=1, teks='I> 1.2', led=(1, 0, 0)):
    with at(*p, s=s):
        box(1.9, .9, 2.6, (0, 0, 0), 'abu', bev=.07); box(1.7, .08, 2.4, (0, -.46, .1), 'birutua', bev=.05); box(1.2, .04, .55, (0, -.51, 1.65), '#A8D8B0', 'layar', .02); txt(teks, (0, -.54, 1.93), .24, 'hitam')
        [lampu_tanda((-.6, -.5, 1.35-i*.22), 'merah' if v else 'hijau', R=.05) for i, v in enumerate(led)]
        for i in range(3):
            for j in range(3): box(.2, .06, .16, (-.12+j*.28, -.52, .45+i*.26), 'putih', bev=.03)
        txt(kode, (0, -.52, .26), .24, 'kuning')
def plc(p=(0, 0, 0), n=4, s=1, kabelnya=True):
    with at(*p, s=s):
        box(1.0, .9, 1.9, (0, 0, 0), 'abutua', bev=.05); box(.8, .05, .5, (0, -.46, 1.2), 'layar', 'layar', .02); txt('RUN', (0, -.49, 1.45), .2, '#7CF5B0', k='glow', e=1.6); txt('CPU', (0, -.46, .9), .17, 'putih')
        for i in range(n):
            x = .82+i*.64; box(.6, .9, 1.9, (x, 0, 0), 'putih', bev=.04); [box(.09, .03, .06, (x-.12+(j % 2)*.24, -.455, 1.62-(j//2)*.12), 'hijau' if (i*3+j) % 3 else 'abu', 'glow' if (i*3+j) % 3 else 'plastik', .01, e=1.8) for j in range(8)]
            box(.42, .2, .85, (x, -.48, .15), 'hijautua', bev=.03); [cyl(.045, .03, (x, -.58, .24+j*.17), 'besi', 'metal', '-y') for j in range(5)]
            if kabelnya:
                for j in range(4): z = .28+j*.17; tube([(x+.08, -.6, z), (x+.2, -.95, z-.1), (x+.12+.03*j, -.9, -.35), (x+.05*j, -.6, -.9)], .028, ('merah', 'biru', 'kuning', 'hitam')[j])
def gembok(p=(0, 0, 0), c='merah', s=1, label='LOTO'):
    with at(*p, s=s):
        tube([(-.42, 0, 1.1), (-.42, 0, 1.7), (-.3, 0, 2.05), (0, 0, 2.2), (.3, 0, 2.05), (.42, 0, 1.7), (.42, 0, 1.1)], .11, 'besi', 'metal'); box(1.4, .6, 1.25, (0, 0, 0), c, 'kilap', .14); cyl(.16, .05, (0, -.3, .5), 'tembaga', 'metal', '-y'); box(.05, .03, .2, (0, -.36, .32), 'hitam', bev=.01)
        if label: txt(label, (0, -.31, .95), .26, 'putih')
def tag(p=(0, 0, 0), a='BAHAYA', b='JANGAN\nDIOPERASIKAN', s=1, rz=0, ry=0):
    with at(*p, rz=rz, ry=ry, s=s):
        box(1.5, .05, 2.2, (0, 0, 0), 'putih', bev=.1); box(1.4, .06, .55, (0, -.005, 1.35), 'merah', bev=.02); txt(a, (0, -.045, 1.62), .29, 'putih'); txt(b, (0, -.035, .92), .15, 'gelap'); [box(1.1, .06, .02, (0, -.005, .25+i*.18), 'abu', bev=0) for i in range(2)]; torus(.11, .035, (0, -.02, 2.0), 'tembaga', 'metal', 'y')
def kertas(p=(0, 0, 0), s=1, judul='BoQ', baris=6, rx=0, rz=0, warna='biru', angka=True, w=2.2, h=3):
    with at(*p, rx=rx, rz=rz, s=s):
        box(w, .06, h, (0, 0, 0), 'putih', bev=.03); box(w-.3, .02, .42, (0, -.035, h-.62), warna, bev=.01); txt(judul, (0, -.06, h-.41), .25, 'putih')
        for i in range(baris):
            z = h-.95-i*(h-1.3)/baris; box(w*.42, .02, .08, (-w*.19, -.035, z), 'abu', bev=.01); box(w*.2, .02, .08, (w*.28, -.035, z), 'emas' if angka else 'abu', bev=.01)
def klip(p=(0, 0, 0), s=1, n=5, rx=0, rz=0, judul=None):
    with at(*p, rx=rx, rz=rz, s=s):
        box(2.4, .1, 3.2, (0, .06, 0), 'coklat', bev=.06); box(2.1, .03, 2.8, (0, -.01, .1), 'putih', bev=.02); box(.8, .14, .28, (0, -.03, 2.85), 'besi', 'metal', .05)
        if judul: txt(judul, (0, -.04, 2.6), .26, 'birutua')
        for i in range(n): z = 2.15-i*.42; box(.24, .03, .24, (-.75, -.03, z-.1), 'hijau' if i < n-1 else 'putih', bev=.03); box(1.2, .02, .07, (.2, -.03, z), 'abu', bev=.01); (tube([(-.82, -.06, z+.02), (-.76, -.06, z-.05), (-.66, -.06, z+.09)], .022, 'putih', lurus=True) if i < n-1 else None)
def kalkulator(p=(0, 0, 0), s=1, angka='1.250', rx=0, rz=0):
    with at(*p, rx=rx, rz=rz, s=s):
        box(1.7, .3, 2.4, (0, 0, 0), 'gelap', bev=.1); box(1.4, .04, .5, (0, -.15, 1.7), '#B9CDB4', 'layar', .03); txt(angka, (.0, -.18, 1.94), .32, 'hitam')
        for i in range(4):
            for j in range(4): box(.28, .1, .24, (-.51+j*.34, -.17, .2+i*.34), 'oranye' if j == 3 else 'putih', bev=.04)
def koin(p=(0, 0, 0), n=5, s=1, R=.42):
    with at(*p, s=s): [(cyl(R, .11, (.02*math.sin(i*2.1), .02*math.cos(i*1.7), i*.12), 'kuning', 'metal', bev=.02)) for i in range(n)]; torus(R*.72, .018, (0, 0, n*.12), 'emas', 'metal')
def kaca_pembesar(p=(0, 0, 0), s=1, ry=35):
    with at(*p, ry=ry, s=s): torus(.8, .1, (0, 0, 2.2), 'gelap', 'kilap', 'y'); cyl(.76, .05, (0, .02, 2.2), 'kaca', 'kaca', '-y'); cyl(.12, 1.4, (0, 0, 0), 'coklat')
# ── Kabel ─────────────────────────────────────────
def penampang(p=(0, 0, 0), R=.8, L=2.2, inti=('L1', 'L2', 'L3', 'PE'), c='gelap', s=1, rz=0, perisai=False):
    """Kabel terkelupas bertingkat, ujung ke -Y."""
    with at(*p, rz=rz, s=s):
        cyl(R, L, (0, L, R), c, 'karet', '-y', bev=.03); y = 0
        if perisai: cyl(R*.9, .5, (0, y, R), 'tembaga', 'metal', '-y', bev=.01); y = -.5
        cyl(R*.84, .45, (0, y, R), 'krem', 'karet', '-y', bev=.01); y -= .45; n = len(inti); rr = R*(.36 if n >= 4 else .4 if n > 1 else .7)
        for i, k in enumerate(inti):
            a = 2*math.pi*i/n+math.pi/4; x, z = (math.cos(a)*R*.42, math.sin(a)*R*.42) if n > 1 else (0, 0)
            cyl(rr*.9, 1.0, (x, y, R+z), k, 'karet', '-y', bev=.01); [cyl(rr*.22, .6, (x+math.cos(b)*rr*.45, y-1.0, R+z+math.sin(b)*rr*.45), 'tembaga', 'metal', '-y', bev=.01) for b in [j*math.pi/3 for j in range(6)]]; cyl(rr*.22, .6, (x, y-1.0, R+z), 'tembaga', 'metal', '-y', bev=.01)
def drum(p=(0, 0, 0), s=1, c='oranye', rz=0):
    with at(*p, rz=rz, s=s):
        for y in (-.75, .65): cyl(1.35, .13, (0, y, 1.35), 'pasir', ax='-y'); [box(.12, .02, 2.2, (0, y-.14, .25), 'coklat', bev=.01, r=(0, 0, 0))]; cyl(.25, .16, (0, y, 1.35), 'coklat', ax='-y')
        for j in range(8): torus(1.0, .09, (0, .52-j*.165, 1.35), c, 'karet', 'y')
        cyl(.95, 1.3, (0, .6, 1.35), c, 'karet', '-y')
# ── Elektronika ───────────────────────────────────
def chip(p=(0, 0, 0), w=1.6, d=1.6, n=6, label='8086', s=1, dip=False):
    with at(*p, s=s):
        box(w, d, .28, (0, 0, .1), 'hitam', bev=.03); txt(label, (0, -.0, .385), .32, 'putih', 'z'); cyl(.07, .01, (-w/2+.2, d/2-.2, .38), 'abu')
        for i in range(n):
            u = -w/2+(i+.5)*w/n
            for sy in (-1, 1): box(w/n*.42, .3, .05, (u, sy*(d/2+.12), .1), 'besi', 'metal', .01)
            if not dip:
                v = -d/2+(i+.5)*d/n
                for sx in (-1, 1): box(.3, d/n*.42, .05, (sx*(w/2+.12), v, .1), 'besi', 'metal', .01)
def pcb(w, d, p=(0, 0, 0), c='hijautua', jalur=9, benih=1):
    box(w, d, .1, p, c, bev=.03); R = random.Random(benih)
    for i in range(jalur):
        y = -d/2+.2+(d-.4)*i/(jalur-1); x1 = R.uniform(-w/2+.1, -.3); x2 = R.uniform(.3, w/2-.1); tube([(p[0]+x1, p[1]+y, p[2]+.105), (p[0]+(x1+x2)/2, p[1]+y, p[2]+.105), (p[0]+(x1+x2)/2+.12, p[1]+y+.12, p[2]+.105), (p[0]+x2, p[1]+y+.12, p[2]+.105)], .015, 'emas', 'metal', lurus=True); cyl(.04, .02, (p[0]+x1, p[1]+y, p[2]+.1), 'emas', 'metal')
def resistor(p=(0, 0, 0), s=1, rz=0, w=('coklat', 'hitam', 'merah', 'emas')):
    with at(*p, rz=rz, s=s):
        cyl(.2, 1.0, (-.5, 0, .3), 'pasir', ax='x', bev=.08); [cyl(.206, .09, (-.32+i*.18, 0, .3), k, ax='x', bev=.005) for i, k in enumerate(w)]; [tube([(sx*.5, 0, .3), (sx*.85, 0, .3), (sx*.95, 0, 0)], .03, 'besi', 'metal') for sx in (-1, 1)]
def elko(p=(0, 0, 0), s=1, c='birutua', h=1.1, label='470µF'):
    with at(*p, s=s): cyl(.36, h, (0, 0, .1), c, 'kilap', bev=.05); cyl(.3, .02, (0, 0, h+.1), 'besi', 'metal'); txt(label, (0, -.365, h*.55), .13, 'putih')
def trafo_kecil(p=(0, 0, 0), s=1):
    with at(*p, s=s): box(1.8, .7, .3, (0, 0, 0), 'abutua', bev=.02); box(1.8, .7, .3, (0, 0, 1.4), 'abutua', bev=.02); [box(.3, .7, 1.7, (x, 0, 0), 'abutua', bev=.02) for x in (-.75, .75)]; [([torus(.3, .045, (x, 0, .42+i*.092), c, 'metal') for i in range(11)], cyl(.27, 1.1, (x, 0, .3), 'krem')) for x, c in ((-.75, 'tembaga'), (.75, 'tembaga'))]
# ── Tanah & pembumian ─────────────────────────────
def blok_tanah(w=4, d=2, h=1.6, p=(0, 0, 0), rumput=True):
    x, y, z = p; box(w, d, h*.5, (x, y, z), 'tanah2', 'tanah', .04); box(w, d, h*.38, (x, y, z+h*.5), 'tanah', 'tanah', .04); box(w, d, h*.12, (x, y, z+h*.88), 'daun' if rumput else 'pasir', 'tanah', .04)
    R = random.Random(4); [sph(R.uniform(.05, .11), (x+R.uniform(-w/2+.2, w/2-.2), y-d/2, z+R.uniform(.15, h*.8)), 'pasir', 'tanah') for _ in range(12)]
def batang_arde(p=(0, 0, 0), L=2): cyl(.07, L, (p[0], p[1], p[2]-L), 'tembaga', 'metal', bev=.02); box(.3, .26, .18, (p[0], p[1], p[2]-.25), 'emas', 'metal', .03)
def simbol_arde(p=(0, 0, 0), s=1, c='PE'):
    with at(*p, s=s): box(.09, .1, .7, (0, 0, .6), c, bev=.02); [box(w, .1, .1, (0, 0, .55-i*.24), c, bev=.02) for i, w in enumerate((1.2, .8, .4))]
# ── Peta ──────────────────────────────────────────
def daratan(bbox, skala, p=(0, 0, 0), h=.12, c='daun', res='50m', minluas=.02, sorot=None, c2='emas'):
    """Peta daratan (Natural Earth). sorot = id negara yang diberi warna c2."""
    from shapely.geometry import Polygon, box as kotak
    t = json.load(open(__import__('os').path.join(__import__('os').environ.get('WORLD_ATLAS', 'world-atlas'), f'countries-{res}.json'))); sc, tr = t['transform']['scale'], t['transform']['translate']; arcs = []
    for a in t['arcs']:
        x = y = 0; o = []
        for dx, dy in a: x += dx; y += dy; o.append((x*sc[0]+tr[0], y*sc[1]+tr[1]))
        arcs.append(o)
    x0, y0, x1, y1 = bbox; cx, cy = (x0+x1)/2, (y0+y1)/2; K = kotak(*bbox)
    for g in t['objects']['countries']['geometries']:
        ok = str(g.get('id')) == sorot
        for pol in (g.get('arcs', []) if g['type'] == 'MultiPolygon' else [g.get('arcs', [[]])]):
            r = []
            for i in pol[0]: q = arcs[i] if i >= 0 else arcs[~i][::-1]; r += q[1:] if r else q
            if len(r) < 4: continue
            u = [r[0]]
            for a, b in r[1:]: u.append((a-360*round((a-u[-1][0])/360), b))
            from shapely.affinity import translate
            P0 = Polygon(u).buffer(0); bag = []
            for g360 in (-360, 0, 360):
                P = translate(P0, g360).intersection(K); bag += list(P.geoms) if hasattr(P, 'geoms') else [P]
            for q in bag:
                if q.geom_type != 'Polygon' or q.area < minluas: continue
                q = q.simplify(.05 if res == '50m' else .3); H = h*(1.5 if ok else 1)
                poly([((a-cx)*skala, (b-cy)*skala) for a, b in list(q.exterior.coords)[:-1]], H, (p[0], p[1], p[2]+H/2), c2 if ok else c, face='z', bev=.01)
    return lambda lon, lat: (p[0]+(lon-cx)*skala, p[1]+(lat-cy)*skala, p[2]+h*(1.5 if sorot else 1))
# ── Studio + kamera ───────────────────────────────
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True); MATS.clear(); FONT.clear(); ISI.clear(); STACK[:] = [Matrix.Identity(4)]
def render(out, bg='#1D4E57', az=-24, el=17, lens=70, sinar=1.0, isi=(.93, .88), geser=(0, 0), W=800, H=500, samples=48, lantai=True):
    s = bpy.context.scene; bpy.context.view_layer.update()
    pts = [];
    for o in ISI:
        pts += [o.matrix_world @ Vector(b) for b in o.bound_box]
    zmin = min(q.z for q in pts); mid = Vector([(min(q[i] for q in pts)+max(q[i] for q in pts))/2 for i in range(3)]); R = max((q-mid).length for q in pts)
    # panggung: lantai + dinding melengkung satu warna
    STACK[:] = [Matrix.Identity(4)]
    if lantai:
        n = 24; prof = [(-60, 0)]+[(14+8*math.sin(a), 8-8*math.cos(a)) for a in [math.pi/2*i/n for i in range(n+1)]]+[(22, 80)]; a0 = math.radians(-az)
        v = [(x, y, z+zmin) for x in (-90, 90) for y, z in prof]; m = len(prof); me = bpy.data.meshes.new('pg'); me.from_pydata(v, [], [(i, i+1, m+i+1, m+i) for i in range(m-1)]); _halus(me, 80)
        o = _obj(me, (mid.x, mid.y, 0), (0, 0, az*.6), mat(bg, 'karet'), False)
    w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True; bgn = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND'); bgn.inputs[0].default_value = lin('#DCE8F2'); bgn.inputs[1].default_value = .42*sinar
    def lampu(pos, uk, P, c):
        l = bpy.data.lights.new('l', 'AREA'); l.size = uk*R; l.energy = P*R*R*sinar; l.color = lin(c)[:3]; o = bpy.data.objects.new('l', l); s.collection.objects.link(o)
        o.location = mid+Vector(pos)*R; o.rotation_euler = (mid-o.location).to_track_quat('-Z', 'Y').to_euler()
    lampu((-2.2, -2.4, 3.0), 1.7, 62, '#FFF1DC'); lampu((2.8, -1.2, 1.5), 1.6, 15, '#CFE4FF'); lampu((1.2, 2.2, 2.6), 1.2, 34, '#FFE2B0')
    cam = bpy.data.cameras.new('c'); cam.lens = lens; cam.clip_end = 500; o = bpy.data.objects.new('c', cam); s.collection.objects.link(o); s.camera = o
    s.render.resolution_x = W; s.render.resolution_y = H
    a, e = math.radians(az), math.radians(el); arah = Vector((math.sin(a)*math.cos(e), -math.cos(a)*math.cos(e), math.sin(e))); t = mid.copy(); D = R*4
    for _ in range(14):
        o.location = t+arah*D; o.rotation_euler = (-arah).to_track_quat('-Z', 'Y').to_euler(); bpy.context.view_layer.update()
        q = [world_to_camera_view(s, o, u) for u in pts]; xs, ys = [u.x for u in q], [u.y for u in q]; f = max((max(xs)-min(xs))/isi[0], (max(ys)-min(ys))/isi[1]); M = o.matrix_world.to_3x3()
        lebar = D*36/lens; t += M @ Vector((((max(xs)+min(xs))/2-.5-geser[0])*lebar, ((max(ys)+min(ys))/2-.5-geser[1])*lebar*H/W, 0)); D *= f
    s.render.engine = 'CYCLES'; s.render.threads_mode = 'FIXED'; s.render.threads = 1; cy = s.cycles; cy.device = 'CPU'; cy.samples = samples; cy.use_adaptive_sampling = True; cy.adaptive_threshold = .03; cy.use_denoising = True; cy.denoiser = 'OPENIMAGEDENOISE'
    cy.max_bounces = 5; cy.diffuse_bounces = 3; cy.glossy_bounces = 3; cy.transmission_bounces = 4; cy.caustics_reflective = cy.caustics_refractive = False; cy.sample_clamp_indirect = 4
    s.view_settings.view_transform = 'AgX'
    for lk in ('AgX - Medium High Contrast', 'Medium High Contrast', 'AgX - High Contrast'):
        try: s.view_settings.look = lk; break
        except Exception: pass
    s.view_settings.exposure = .5
    s.render.image_settings.file_format = 'PNG'; s.render.filepath = out; bpy.ops.render.render(write_still=True)
