#!/usr/bin/env python3
"""Taller de cartón: calcula el contorno de cada pieza y lo guarda en src/taller/piezas.js

Las medidas son las mismas del modelo 3D (en milímetros). «y» crece hacia arriba.
Uso:  pip install shapely ; python3 herramientas/taller/piezas.py
"""
import json, math, os, re
from shapely.geometry import Polygon, Point, box, LineString
from shapely.ops import unary_union
from shapely import affinity

AQUI = os.path.dirname(os.path.abspath(__file__))
SALE = os.path.join(AQUI, '..', '..', 'src', 'taller', 'piezas.js')
T = 4.0            # grueso del cartón
R = T + 0.3        # ancho de las ranuras
N = 48

def arco3(a, m, b, n=N):
    """arco de a hasta b que pasa por m (sin incluir a)"""
    (ax, ay), (mx, my), (bx, by) = a, m, b
    d = 2 * (ax * (my - by) + mx * (by - ay) + bx * (ay - my))
    ux = ((ax**2 + ay**2) * (my - by) + (mx**2 + my**2) * (by - ay) + (bx**2 + by**2) * (ay - my)) / d
    uy = ((ax**2 + ay**2) * (bx - mx) + (mx**2 + my**2) * (ax - bx) + (bx**2 + by**2) * (mx - ax)) / d
    r = math.hypot(ax - ux, ay - uy)
    t0, tm, t1 = (math.atan2(p[1] - uy, p[0] - ux) for p in (a, m, b))
    ccw = lambda x: (x - t0) % (2 * math.pi)
    tot = ccw(t1) if ccw(tm) < ccw(t1) else ccw(t1) - 2 * math.pi
    return [(ux + r * math.cos(t0 + tot * i / n), uy + r * math.sin(t0 + tot * i / n)) for i in range(1, n + 1)]

def camino(p0, *segs):
    P = [p0]
    for s in segs:
        if len(s) == 2: P.append(s)
        else: P += arco3(P[-1], (s[0], s[1]), (s[2], s[3]))
    return P

def poli(*p): return Polygon(p)
def rect(w, h, cx=0, cy=0): return box(cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2)
def circ(r, x=0, y=0): return Point(x, y).buffer(r, quad_segs=32)
def espejo(g): return affinity.scale(g, -1, 1, origin=(0, 0))
def par(g): return unary_union([g, espejo(g)])
def sector(r0, r1, a0, a1, n=64):
    """anillo medido desde «abajo» (−y); ángulos en grados hacia la derecha"""
    A = [math.radians(a0 + (a1 - a0) * i / n) for i in range(n + 1)]
    return Polygon([(r1 * math.sin(a), -r1 * math.cos(a)) for a in A] + [(r0 * math.sin(a), -r0 * math.cos(a)) for a in reversed(A)])

PZ = {}
def pieza(proy, clave, forma, nombre, grueso, mat, copias=1, dobles=(), pega=(), nota=''):
    forma = forma.simplify(0.02)
    assert forma.geom_type == 'Polygon', (clave, forma.geom_type)
    f = lambda c: [round(v, 1) + 0.0 for p in list(c)[:-1] for v in p]
    PZ.setdefault(proy, {})[clave] = dict(n=nombre, g=grueso, m=mat, x=copias, c=f(forma.exterior.coords),
        h=[f(i.coords) for i in forma.interiors], d=[list(d) for d in dobles], p=[[round(v, 1) for q in t for v in q] for t in pega], area=round(forma.area, 1))

# ------------------------------------------------------------------ Balanza
EJE, RADIO, RX, RALTO = 190, 64, 38, 45
silueta = poli((-55, 0), (55, 0), (55, 112), (64, 112), (57, 150), (20, 198), (-20, 198), (-57, 150), (-64, 112), (-55, 112))
u = 4.5; uz = EJE - 1.5 + u
muesca = unary_union([rect(2 * u, 20, 0, uz + 10), circ(u, 0, uz)])
ran = par(rect(R, RALTO + 1.01, RX, (RALTO + 1) / 2 - .005))
atras = silueta.difference(muesca).difference(ran)
frente = atras.difference(rect(24, 24, 0, EJE - RADIO))
pieza('balanza', 'frente', frente, 'Casa de la ventana', T, 'carton')
pieza('balanza', 'atras', atras, 'Casa de atrás', T, 'carton')
costado = poli((-60, 0), (60, 0), (30, 90), (-30, 90)).difference(par(rect(R, RALTO + 1.02, 10, 90 - (RALTO + 1) / 2 + .01)))
pieza('balanza', 'costado', costado, 'Costado', T, 'carton', 2)
r0, r1, med = RADIO - 12, RADIO + 12, 31.5
ala = Polygon(camino((0, 26), (13, 26), (26, 18), (78, 9.6, 115, -9), (114, -20, 104, -26), (58, -27.5, 13, -23), (13, -53), (0, -53)))
cola = sector(r0, r1, 0, med)
alas = par(unary_union([ala, cola])).buffer(0.001).difference(par(rect(3, 30, 106, 3))).difference(circ(1.5))
pieza('balanza', 'alas', alas, 'Alas del colibrí', T, 'carton')
pieza('balanza', 'cuadrito', rect(26, 26).difference(circ(1.5)), 'Cuadrito', T, 'carton', 2)
pico = poli((11, 38.5), (45, 36.6), (45, 33), (11, 32))
pico = unary_union([poli((11, 38.5), (43.4, 36.7), (43.4, 32.95), (11, 32)), circ(1.85, 43.3, 34.83)])
cabeza = unary_union([circ(14, 0, 34), poli((-12, 15), (12, 15), (13, 34), (-13, 34)), pico])
pieza('balanza', 'cabeza', cabeza, 'Cabeza del colibrí', .3, 'cartulina', 2)
L, B = 70, 18
plato = unary_union([rect(L, L), rect(L + 2 * B, L), rect(L, L + 2 * B)])
pest = []
for sx in (-1, 1):
    for sy in (-1, 1):
        y0 = sy * L / 2
        pest.append([(sx * L / 2, y0), (sx * (L / 2 + B), y0), (sx * (L / 2 + B - 4), y0 + sy * 9), (sx * (L / 2 + 4), y0 + sy * 9)])
plato_c = unary_union([plato] + [Polygon(t).buffer(.001) for t in pest])
pieza('balanza', 'plato', plato_c, 'Plato', .4, 'cartulina', 2,
      dobles=[(-35, -35, 35, -35), (-35, 35, 35, 35), (-35, -35, -35, 35), (35, -35, 35, 35)] + [(t[0][0], t[0][1], t[1][0], t[1][1]) for t in pest], pega=pest)

# ------------------------------------------------------------------ Arca (contornos ya extendidos, con sus dobleces)
D, W, PISO, BAR = 60, 60, 24, 52
CR = D + W / 2 / math.sin(math.radians(45))
arriba = camino((0, BAR), (D + 1, BAR), (D + 32, 62, D + 52, 90), (D + 57, 86))
abajo = camino((D + 57, -5), (D + 57, 36), (D + 33, 11, D + 1, 0), (0, 0))
medio_c = Polygon(arriba + abajo).intersection(box(0, 0, D + 55, 100))
casco = par(medio_c.buffer(.001)).difference(par(rect(R, PISO / 2 + 1.02, 40, (PISO / 2 + 1) / 2 - .01)))
con = casco.difference(rect(40, 60, 0, PISO + T + 30)).difference(par(rect(R, 60, CR, 58 + 30)))
sin = casco.difference(par(rect(R, 63, CR, 58.5 - 31.5)))
DB = [(-D, 0, -D, BAR), (D, 0, D, BAR)]
pieza('arca', 'con', con, 'Costado con puerta', T, 'carton', 1, DB)
pieza('arca', 'sin', sin, 'Costado sin puerta', T, 'carton', 1, DB)
pieza('arca', 'cuaderna', rect(W + 20, PISO, 0, PISO / 2).difference(par(rect(R, PISO / 2 + 1.02, W / 2, PISO - (PISO / 2 + 1) / 2 + .01))), 'Cuaderna', T, 'carton', 2)
y1 = W / 2 - T / 2 - .8; pu = D + W / 2 - (T / 2 + .8) * math.sqrt(2)
pieza('arca', 'cubierta', par(poli((-.01, -y1), (pu - y1, -y1), (pu - 5, -5), (pu - 5, 5), (pu - y1, y1), (-.01, y1))), 'Cubierta', T, 'carton')
AP = 58
pieza('arca', 'puerta', Polygon(camino((-19.5, 0), (19.5, 0), (19.5, AP - 14), (0, AP, -19.5, AP - 14))), 'Puerta y rampa', T, 'carton')
LA, FO, AL, CU, ES = 72, 40, 46, 68, 9
muro = unary_union([box(0, 0, LA, AL), poli((LA, 0), (LA + FO, 0), (LA + FO, AL), (LA + FO / 2, CU), (LA, AL))]).buffer(.001)
hueco = Polygon(camino((LA / 2 - 11, -1), (LA / 2 + 11, -1), (LA / 2 + 11, 22), (LA / 2, 33, LA / 2 - 11, 22)))
pes = [(LA + FO, 1.5), (LA + FO + ES, 4), (LA + FO + ES, AL - 5), (LA + FO, AL - 2)]
pieza('arca', 'pared', unary_union([muro.difference(hueco), Polygon(pes).buffer(.001)]), 'Pared de la casa', .5, 'cartulina', 2, [(LA, 0, LA, AL), (LA + FO, 1.5, LA + FO, AL - 2)], [pes])
sube = (CU - AL) / (FO / 2); FA = (FO / 2 + 6) * math.sqrt(1 + sube * sube)
pieza('arca', 'techo', rect(LA + 8, 2 * FA), 'Techo', .5, 'cartulina', 1, [(-(LA + 8) / 2, 0, (LA + 8) / 2, 0)])
RF, RD, PA = 150, 115, 14
def banda(a, b): return unary_union([affinity.translate(affinity.scale(sector(a, b, -90, 90, 180), 1, -1, origin=(0, 0)), 0, PA), box(a, 0, b, PA + .01), box(-b, 0, -a, PA + .01)])
arco = banda(RD, RF).buffer(.001).difference(par(rect(R, 14.02, 132.5, 7 - .01)))
pieza('arca', 'arcoiris', arco, 'Arcoíris', T, 'carton')
pieza('arca', 'pie', poli((-40, 0), (40, 0), (28, 26), (-28, 26)).difference(rect(R, 14.02, 0, 20 - .99 + 1)), 'Pie del arcoíris', T, 'carton', 2)
nube = unary_union([circ(13, -15, 14), circ(17, 2, 20), circ(12, 19, 14), rect(32, 2, 1, 8.5).buffer(6)]).difference(rect(5, 60, 1.5, -3.5))
pieza('arca', 'nube', nube, 'Nube', .3, 'cartulina', 2)
# la paloma: silueta del dibujo con un margen de 1.8 mm para recortarla fácil
sil = json.load(open(os.path.join(AQUI, 'paloma.json')))
g = unary_union([Polygon(p).buffer(0) for p in sil if len(p) > 3])
x0, y0, x1, y1b = g.bounds; k = 28 / (x1 - x0)
g = affinity.scale(affinity.translate(g, -(x0 + x1) / 2, -(y0 + y1b) / 2), k, -k, origin=(0, 0))
g = g.buffer(3.8, quad_segs=24).buffer(-2, quad_segs=24)
g = max(getattr(g, 'geoms', [g]), key=lambda q: q.area)
pieza('arca', 'paloma', Polygon(g.exterior), 'Paloma', .3, 'cartulina')

# ------------------------------------------------------------------ Piezas que se repiten
def ranuras(x, alto): return par(rect(R, alto + 1.02, x, (alto + 1) / 2 - .01))            # desde abajo
def ranuras_arriba(x, H, desde): return par(box(x - R / 2, desde, x + R / 2, H + 1))       # desde arriba
def suave(g, r=2): return g.buffer(-r, quad_segs=12).buffer(r, quad_segs=12)               # puntas romas
def capsula(a, b, r): return LineString([(a, 0), (b, 0)]).buffer(r, quad_segs=32)
def charola(l, a, b):
    """cajita sin tapa: fondo de l por a, bordes de b y cuatro pestañas"""
    base = unary_union([rect(l, a), rect(l + 2 * b, a), rect(l, a + 2 * b)]); pes = []
    for sx in (-1, 1):
        for sy in (-1, 1):
            y0 = sy * a / 2; pes.append([(sx * l / 2, y0), (sx * (l / 2 + b), y0), (sx * (l / 2 + b - 3), y0 + sy * 8), (sx * (l / 2 + 3), y0 + sy * 8)])
    dob = [(-l/2, -a/2, l/2, -a/2), (-l/2, a/2, l/2, a/2), (-l/2, -a/2, -l/2, a/2), (l/2, -a/2, l/2, a/2)] + [(*t[0], *t[1]) for t in pes]
    return unary_union([base] + [Polygon(t).buffer(.001) for t in pes]), dob, pes

# ------------------------------------------------------------------ Nacimiento
MW, ALE, CUM = 74, 70, 112
gable = poli((-MW, 0), (MW, 0), (MW, ALE), (0, CUM), (-MW, ALE))
fondo_n = gable.difference(ranuras(62, 35))
pieza('nacimiento', 'fondo', fondo_n, 'Fondo del portal', T, 'carton')
pieza('nacimiento', 'frente', fondo_n.difference(Polygon(camino((-50, -1), (50, -1), (50, 48), (0, 84, -50, 48)))), 'Frente del portal', T, 'carton')
pieza('nacimiento', 'costado', rect(84, ALE, 0, ALE / 2).difference(ranuras_arriba(30, ALE, 34)), 'Costado', T, 'carton', 2)
FN = round((MW + 9) * math.hypot(1, (CUM - ALE) / MW), 1)
pieza('nacimiento', 'techo', rect(76, 2 * FN), 'Techo de paja', .5, 'cartulina', 1, [(-38, 0, 38, 0)])
est = Polygon([((22 if i % 2 == 0 else 10) * math.sin(i * math.pi / 5), 34 + (22 if i % 2 == 0 else 10) * math.cos(i * math.pi / 5)) for i in range(10)])
pieza('nacimiento', 'estrella', suave(unary_union([est, box(-6, 0, 6, 30)]), 1.6), 'Estrella de Belén', T, 'carton')
g_, d_, p_ = charola(46, 24, 15)
pieza('nacimiento', 'pesebre', g_, 'Pesebre', .4, 'cartulina', 1, d_, p_)
pieza('nacimiento', 'nino', rect(66, 22), 'Niño Jesús', .4, 'cartulina', 1, [(-22, -11, -22, 11), (22, -11, 22, 11)])

# ------------------------------------------------------------------ Reloj
CY = 96
cara = unary_union([circ(86, 0, CY), par(circ(20, 60, CY + 72)), box(-52, 0, 52, 40)]).difference(ranuras(38, 15)).difference(circ(1.5, 0, CY))
pieza('reloj', 'cara', cara, 'Cara del reloj', T, 'carton')
pieza('reloj', 'pie', poli((-42, 0), (42, 0), (28, 30), (-28, 30)).difference(box(-R / 2, 15, R / 2, 31)), 'Pie', T, 'carton', 2)
mano = lambda l, a, p: suave(unary_union([circ(7), box(-a, 0, a, l - 14), poli((-p, l - 16), (p, l - 16), (0, l + 3))]).buffer(1).buffer(-1), .8).difference(circ(1.5))
pieza('reloj', 'minutero', mano(72, 3, 7.5), 'Minutero (la larga)', .5, 'cartulina')
pieza('reloj', 'horaria', mano(47, 4.5, 10), 'Horaria (la corta)', .5, 'cartulina')

# ------------------------------------------------------------------ Sol, Tierra y Luna
AS = 145
pieza('orbita', 'brazo', capsula(0, AS, 10).difference(circ(1.5)).difference(circ(1.5, AS, 0)), 'Brazo largo', T, 'carton')
pieza('orbita', 'bracito', capsula(0, 50, 7).difference(circ(1.5)), 'Brazo corto', T, 'carton')
ray = [Polygon([(r_ * math.cos(a_), r_ * math.sin(a_)) for r_, a_ in ((30, w - .19), (52, w), (30, w + .19))]) for w in (i * math.pi / 8 for i in range(16))]
pieza('orbita', 'sol', suave(unary_union([circ(37)] + ray), 1.2).difference(circ(1.5)), 'Sol', T, 'carton')
pieza('orbita', 'dianoche', circ(34).difference(circ(1.5)), 'Día y noche', .3, 'cartulina')
pieza('orbita', 'tierra', circ(22).difference(circ(1.5)), 'Tierra', .3, 'cartulina')
pieza('orbita', 'luna', circ(9), 'Luna', .3, 'cartulina')

# ------------------------------------------------------------------ Teatro de títeres
boca = Polygon(camino((-62, 26), (62, 26), (62, 112), (0, 134, -62, 112)))
pieza('teatro', 'frente', Polygon(camino((-92, 0), (92, 0), (92, 150), (0, 204, -92, 150))).difference(ranuras(78, 30)).difference(boca), 'Frente del teatro', T, 'carton')
pieza('teatro', 'fondo', rect(184, 140, 0, 70).difference(ranuras(78, 30)), 'Fondo: el bosque', T, 'carton')
pieza('teatro', 'costado', poli((-52, 0), (52, 0), (42, 60), (-42, 60)).difference(ranuras_arriba(30, 60, 29)), 'Costado', T, 'carton', 2)
pieza('teatro', 'pueblo', rect(136, 128, 0, 76), 'Fondo: el pueblo', .3, 'cartulina', 1, [(-68, 126, 68, 126)])

# ------------------------------------------------------------------ Parroquia
nave = poli((-58, 0), (58, 0), (58, 70), (0, 104), (-58, 70)).difference(ranuras(48, 35))
pieza('parroquia', 'fondo', nave, 'Fondo con el altar', T, 'carton')
pieza('parroquia', 'frente', nave.difference(Polygon(camino((-18, -1), (18, -1), (18, 36), (0, 52, -18, 36)))), 'Frente', T, 'carton')
tor = unary_union([box(-20, 0, 20, 146), poli((-23, 146), (23, 146), (0, 172)), box(-2.8, 165, 2.8, 190), box(-8, 177, 8, 182.6)])
pieza('parroquia', 'torre', tor.difference(Polygon(camino((-10, 106), (10, 106), (10, 126), (0, 136, -10, 126)))).difference(box(8 - R / 2, -1, 8 + R / 2, 72)), 'Torre', T, 'carton')
pieza('parroquia', 'costado', rect(120, 70, 0, 35).difference(ranuras_arriba(50, 70, 34)), 'Costado', T, 'carton', 2)
FP = round(66 * math.hypot(1, 34 / 58), 1)
pieza('parroquia', 'techo', rect(108, 2 * FP), 'Techo', .5, 'cartulina', 1, [(-54, 0, 54, 0)])
g_, d_, p_ = charola(40, 18, 22)
pieza('parroquia', 'altar', g_, 'Altar', .4, 'cartulina', 1, d_, p_)
pieza('parroquia', 'hoja', box(-8, 0, 18, 56), 'Puerta', .4, 'cartulina', 2, [(0, 0, 0, 56)])
pieza('parroquia', 'banca', box(-18, 0, 18, 50), 'Banca', .4, 'cartulina', 4, [(-18, 9, 18, 9), (-18, 19, 18, 19), (-18, 30, 18, 30)])
pieza('parroquia', 'campana', suave(unary_union([poli((-8, -14), (8, -14), (5, 0), (-5, 0)), circ(5, 0, 0), circ(2.6, 0, -14.5)]), .8).difference(circ(1, 0, 1.5)), 'Campana', .4, 'cartulina')

# ------------------------------------------------------------------ Pirámide (pura cartulina)
for i, l in enumerate((128, 102, 76, 50)):
    g_, d_, p_ = charola(l, l, 18)
    pieza('piramide', 'piso%d' % (i + 1), g_, 'Piso %d' % (i + 1), .4, 'cartulina', 1, d_, p_)
g_, d_, p_ = charola(28, 28, 20)
pieza('piramide', 'templo', g_, 'Templo', .4, 'cartulina', 1, d_, p_)
LR = round(math.hypot(52, 72), 1)
pieza('piramide', 'escalera', box(-12, -8, 12, LR + 8), 'Escalera', .4, 'cartulina', 4, [(-12, 0, 12, 0), (-12, LR, 12, LR)])

# ------------------------------------------------------------------ Tiendita
pieza('tiendita', 'fondo', rect(184, 176, 0, 88).difference(ranuras(78, 75)), 'Fondo con repisas', T, 'carton')
pieza('tiendita', 'frente', rect(184, 60, 0, 30).difference(ranuras(78, 30)), 'Frente del mostrador', T, 'carton')
ce = poli((-50, 0), (45, 0), (45, 60), (-12, 60), (-12, 116), (45, 110), (45, 132), (-35, 150), (-50, 150)).buffer(3).buffer(-6).buffer(3)
pieza('tiendita', 'costado', ce.difference(box(-35 - R / 2, 74, -35 + R / 2, 160)).difference(box(35 - R / 2, 29, 35 + R / 2, 70)), 'Costado', T, 'carton', 2)
pieza('tiendita', 'mesa', rect(184, 52), 'Mostrador', T, 'carton')
on = [(95, 84), (-95, 84), (-95, -8)]
for i in range(10): on += [(-95 + 19 * i + 9.5 - 9.5 * math.cos(a), -8 - 9 * math.sin(a)) for a in [j * math.pi / 12 for j in range(1, 13)]]
pieza('tiendita', 'toldo', Polygon(on + [(95, -8)]).buffer(0), 'Toldo', .4, 'cartulina', 1, [(-95, 0, 95, 0)])

# ------------------------------------------------------------------ Dinosaurios
def cuerpo(P): return unary_union([unary_union([circ(a[2], a[0], a[1]), circ(b[2], b[0], b[1])]).convex_hull for a, b in zip(P, P[1:])])
def placa(x, b, h, g=0):
    w = h * .42; q = [(-w * .6, -6), (-w, h * .5), (0, h), (w, h * .5), (w * .6, -6)]; c, s = math.cos(g), math.sin(g)
    return poli(*[(x + u * c - v * s, b + u * s + v * c) for u, v in q])
dip = cuerpo([(-90, 30, 2.6), (-70, 38, 4.6), (-48, 48, 9), (-25, 57, 17), (0, 59, 20), (24, 57, 17), (42, 70, 10), (56, 90, 7.5), (68, 106, 7), (78, 113, 8.5), (88, 110, 6)])
est_ = unary_union([cuerpo([(-88, 30, 2.6), (-62, 42, 6.5), (-38, 53, 14), (-10, 59, 22), (18, 57, 19), (38, 47, 12.5), (54, 35, 8), (68, 27, 7.5), (78, 24, 5)])]
    + [placa(*z) for z in ((-54, 52, 15, .35), (-36, 67, 21, .3), (-15, 81, 27, .1), (9, 80, 26, -.15), (30, 67, 20, -.5), (46, 51, 13, -.6))] + [placa(-80, 36, 13, .5), placa(-72, 39, 13, .35)])
pata = poli((-26, 0), (-26, 44), (-17, 62), (17, 62), (26, 44), (26, 0)).difference(Polygon(camino((-9, -1), (9, -1), (9, 26), (0, 35, -9, 26)))).difference(box(-R / 2, 49, R / 2, 63))
for k, g_, n_ in (('cuello', dip, 'Cuello largo'), ('placas', est_, 'Estegosaurio')):
    pieza('dinos', k, suave(g_.buffer(1.5).buffer(-1.5), 1.2).difference(par(box(22 - R / 2, 20, 22 + R / 2, 50))), n_, T, 'carton')
    pieza('dinos', 'patas_' + k, suave(pata, 1), 'Patas', T, 'carton', 2)

# ------------------------------------------------------------------ Granja
# Granero de techo quebrado: x = ancho, el techo dobla en (±50, 100) y en la cumbre (0, 122)
gr = poli((-75, 0), (75, 0), (75, 62), (50, 100), (0, 122), (-50, 100), (-75, 62)).difference(ranuras(63, 31))
pieza('granja', 'fondo', gr, 'Granero: atrás', T, 'carton')
pieza('granja', 'frente', gr.difference(box(-26, -1, 26, 54)), 'Granero: frente', T, 'carton')
pieza('granja', 'costado', rect(126, 62, 0, 31).difference(ranuras_arriba(50, 62, 30)), 'Granero: costado', T, 'carton', 2)
S1 = round(math.hypot(50, 22), 1); S2 = round(math.hypot(25, 38) + 9, 1)
pieza('granja', 'techo', rect(116, 2 * (S1 + S2)), 'Techo del granero', .5, 'cartulina', 1, [(-58, y, 58, y) for y in (-S1, 0, S1)])
pieza('granja', 'hoja', box(-8, 0, 25.5, 53), 'Puerta', .4, 'cartulina', 2, [(0, 0, 0, 53)])
# Silo: un rectángulo que se enrolla y un pedazo de círculo que se hace cono
SR, SH, CB, CA_ = 25.0, 116, 30.0, 24.0
SL = 2 * math.pi * SR; CS = math.hypot(CB, CA_); CG = 360 * CB / CS
pes = [(SL, 2), (SL + 10, 4), (SL + 10, SH - 4), (SL, SH - 2)]
pieza('granja', 'silo', unary_union([box(0, 0, SL, SH), Polygon(pes).buffer(.001)]), 'Silo', .4, 'cartulina', 1, (), [pes])
def pol(r, g): return (r * math.cos(math.radians(g)), r * math.sin(math.radians(g)))
gajo = Polygon([(0, 0)] + [pol(CS, CG * i / 120) for i in range(121)])
pes = [pol(7, CG), pol(CS - 1.5, CG), pol(CS - 4, CG + 13), pol(12, CG + 13)]
pieza('granja', 'cono', unary_union([gajo, Polygon(pes).buffer(.001)]), 'Techo del silo', .4, 'cartulina', 1, [(*pol(7, CG), *pol(CS - 1.5, CG))], [pes])
# Corral: cuatro cercas que se cruzan
def cerca(l, n, extra=9):
    """tabla de l de largo con n picos de estaca"""
    a = l / 2 + extra; paso = 2 * a / n; P = [(-a, 0), (a, 0)]
    for i in range(n):
        x = a - paso * i; P += [(x, 27), (x - paso / 2, 35)]
    return Polygon(P + [(-a, 27)])
pieza('granja', 'cerca_fondo', cerca(140, 12).difference(ranuras(70, 15)), 'Cerca de atrás', T, 'carton')
pieza('granja', 'cerca_frente', cerca(140, 12).difference(ranuras(70, 15)).difference(box(-25.3, 8, 25.3, 40)), 'Cerca con entrada', T, 'carton')
pieza('granja', 'cerca_lado', cerca(100, 9).difference(ranuras_arriba(50, 40, 14)), 'Cerca de un lado', T, 'carton', 2)
# Manzano: dos siluetas cruzadas
copa = unary_union([circ(24, -20, 74), circ(24, 20, 74), circ(27, 0, 92), circ(20, 0, 66)])
tronco = Polygon(camino((-31, 0), (31, 0), (31, 5), (13, 9, 10, 26), (10, 60), (-10, 60), (-10, 26), (-13, 9, -31, 5)))
man = suave(unary_union([copa, tronco]), 1.5)
pieza('granja', 'arbol_a', man.difference(box(-R / 2, -1, R / 2, 60)), 'Manzano 1', T, 'carton')
pieza('granja', 'arbol_b', man.difference(box(-R / 2, 59, R / 2, 130)), 'Manzano 2', T, 'carton')
g_, d_, p_ = charola(40, 18, 11)
pieza('granja', 'bebedero', g_, 'Bebedero', .4, 'cartulina', 1, d_, p_)

# Animales de cuatro patas: un cuerpo de lado, dos pares de patas que lo cruzan, un lomo curvo y una cara de frente.
# L = largo del lomo, w = medio ancho, H = alto del lomo, yb = panza, hl = alto del hueco entre las patas, lw = ancho de cada pata, xc = dónde va la cara
ANI = {'vaca': dict(L=66, w=20, H=48, yb=20, hl=17, lw=13, xc=50, yc=54), 'caballo': dict(L=66, w=17, H=56, yb=27, hl=23, lw=11.5, xc=50, yc=79),
       'cerdo': dict(L=58, w=20, H=41, yb=13, hl=10, lw=14, xc=41, yc=28), 'oveja': dict(L=56, w=21, H=46, yb=18, hl=15, lw=12, xc=44, yc=43)}
def xpata(a): return a['L'] / 2 - a.get('px', 11)
def lomo_y(a): return a['H'] - a['w'], a['yb'] + 3                       # donde empieza la curva y hasta dónde baja el lomo
ANN = {'dragon': 'Dragón', 'perro': 'Xolo'}
def animal(k, extra, cara, proy='granja'):
    a = ANI[k]; L2, w, H, yb = a['L'] / 2, a['w'], a['H'], a['yb']; ym = (yb + H) / 2
    fuera = extra.difference(box(-L2 - .8, H, L2 + .8, 200))             # nada tapa el lugar del lomo
    cu = suave(unary_union([box(-L2 - 3, yb, L2 + 3, H).buffer(-5).buffer(5), box(-L2, yb + 4, L2, H), fuera]).buffer(2).buffer(-2), 1.4)
    cu = unary_union([cu, box(-L2, H - 6, L2, H)])
    cu = cu.difference(unary_union([box(s * xpata(a) - R / 2, yb - 9, s * xpata(a) + R / 2, ym) for s in (-1, 1)]))
    cu = cu.difference(box(a['xc'] - R / 2, a['yc'], a['xc'] + R / 2, 200))
    pieza(proy, k, cu, ANN.get(k, k.capitalize()) + ': cuerpo', T, 'carton')
    yc = H - w; g = w - a['lw']
    pa = Polygon(camino((-w, 0), (w, 0), (w, yc), (0, H, -w, yc))).difference(Polygon(camino((-g, -1), (g, -1), (g, a['hl'] - g), (0, a['hl'], -g, a['hl'] - g))))
    pieza(proy, k + '_patas', pa.difference(box(-R / 2, ym, R / 2, H + 1)), ANN.get(k, k.capitalize()) + ': patas', T, 'carton', 2)
    y0, y1 = lomo_y(a); S = round(math.pi * (w + .4) + 2 * (y0 - y1), 1)
    pieza(proy, k + '_lomo', rect(a['L'], S), ANN.get(k, k.capitalize()) + ': lomo', .4, 'cartulina')
    pieza(proy, k + '_cara', suave(cara.buffer(1).buffer(-1), 1).difference(box(-R / 2, 0, R / 2, a['yc'])), ANN.get(k, k.capitalize()) + ': cara', T, 'carton')
def elip(rx, ry, x=0, y=0): return affinity.scale(circ(1, x, y), rx, ry, origin=(x, y))
def gira(g, a, x, y): return affinity.rotate(g, a, origin=(x, y))
animal('vaca', unary_union([cuerpo([(28, 36, 10), (42, 49, 11), (50, 54, 11), (60, 47, 8)]), cuerpo([(-33, 43, 4), (-41, 38, 3.4), (-43, 24, 3.6), (-43, 17, 4.6)])]),
       unary_union([elip(13, 16, 0, 55), elip(13, 9, 0, 44), par(gira(elip(8.5, 4.6, 17, 60), -12, 17, 60)), par(cuerpo([(8, 67, 4), (14, 72, 3.2), (15, 78, 2.6)]))]))
animal('caballo', unary_union([cuerpo([(24, 42, 14), (38, 64, 11.5), (47, 80, 11), (60, 66, 7.5)]), cuerpo([(-32, 50, 5), (-42, 46, 5), (-47, 32, 5.5), (-46, 18, 4.5)])]),
       unary_union([elip(10.5, 18, 0, 77), elip(9.5, 8, 0, 64), par(poli((3, 90), (11.5, 86), (10, 102))), circ(6, 0, 94)]))
animal('cerdo', unary_union([cuerpo([(27, 27, 14), (41, 28, 13.5), (52, 24, 7.5)]), cuerpo([(-29, 33, 3.6), (-37, 35, 3), (-39, 40, 3)])]),
       unary_union([elip(17, 15, 0, 28), par(poli((4, 38), (16, 33), (15, 50)))]))
animal('oveja', unary_union([cuerpo([(27, 34, 11), (43, 43, 10), (53, 37, 7)]), cuerpo([(-28, 38, 6), (-35, 35, 5.5)])]),
       unary_union([elip(10.5, 15, 0, 41), par(gira(elip(8, 4.2, 14.5, 46), -14, 14.5, 46)), circ(8, -7, 55), circ(8, 7, 55), circ(8.5, 0, 59)]))
# Gallina y gallo: echados en su panza redonda, con dos apoyos
def ave(k, n, cu, xs):
    cu = suave(unary_union([cu, box(-17, 0, 13, 12)]).intersection(box(-90, 0, 90, 120)).buffer(1.2).buffer(-1.2), 1)
    pieza('granja', k, cu.difference(unary_union([box(x - R / 2, -1, x + R / 2, 13) for x in xs])), n, T, 'carton')
ave('gallina', 'Gallina', unary_union([cuerpo([(-12, 19, 13), (4, 18, 14), (14, 30, 8.5), (18, 39, 7.5)]), cuerpo([(-16, 24, 9), (-26, 34, 6)]), poli((23, 42), (31, 38), (23, 35)), circ(3.4, 15, 47.5), circ(3.4, 20, 47)]), (-10, 7))
ave('gallo', 'Gallo', unary_union([cuerpo([(-12, 20, 13), (4, 20, 14), (15, 36, 9), (19, 48, 8)]), cuerpo([(-16, 26, 10), (-27, 41, 8), (-35, 43, 6)]), cuerpo([(-18, 24, 8), (-33, 30, 5.5)]), poli((25, 51), (34, 47), (25, 44)), circ(4, 13, 57), circ(4.4, 19, 58.5), circ(3.6, 24.5, 56.5), circ(3.4, 25, 39)]), (-10, 7))
apo = Polygon(camino((-13, 0), (13, 0), (15.5, 13), (0, 27, -15.5, 13))).difference(box(-R / 2, 12, R / 2, 30))
pieza('granja', 'apoyo', apo, 'Apoyo', T, 'carton', 4)

# ------------------------------------------------------------------ Pueblito
def octa(r): return Polygon([pol(r, 22.5 + 45 * i) for i in range(8)])
def cono_plano(proy, k, n, rb, alto, r0=0, lados=0, x=1):
    """cono (o pirámide de «lados» caras) abierto en plano, con su pestaña; r0 = punta que se quita"""
    l = math.hypot(rb, alto); a = 2 * math.degrees(math.asin(rb * math.sin(math.pi / lados) / l)) * lados if lados else 360 * rb / l
    m = lados or 60; fuera = [pol(l, a * i / m) for i in range(m + 1)]; dentro = [pol(r0, a * (m - i) / m) for i in range(m + 1)] if r0 else [(0, 0)]
    q = max(r0, 5) + 2; ta = 9 / l * 57.3
    pes = [pol(q, a), pol(l - 1.5, a), pol(l - 4, a + ta), pol(q + 4, a + ta * 1.3)]
    dob = [(*pol(q, a), *pol(l - 1.5, a))] + ([(0, 0, *pol(l, a * i / lados)) for i in range(1, lados)] if lados else [])
    pieza(proy, k, unary_union([Polygon(fuera + dentro), Polygon(pes).buffer(.001)]), n, .4, 'cartulina', x, dob, [pes])
nave_p = unary_union([box(-54, 0, 54, 62), circ(50, 0, 62)]).intersection(box(-54, 0, 54, 200))
igl = unary_union([nave_p, par(unary_union([box(45, 0, 69, 126), Polygon(camino((44, 126), (70, 126), (70, 129), (57, 145, 44, 129)))])), box(-3, 108, 3, 134), box(-9, 119, 9, 125)])
pieza('pueblo', 'iglesia', igl.difference(ranuras(46, 31)).difference(Polygon(camino((-15, -1), (15, -1), (15, 32), (0, 47, -15, 32)))), 'Iglesia: frente', T, 'carton')
pieza('pueblo', 'fondo', nave_p.difference(ranuras(46, 31)), 'Iglesia: atrás', T, 'carton')
pieza('pueblo', 'costado', rect(118, 62, 0, 31).difference(ranuras_arriba(48, 62, 30)), 'Iglesia: costado', T, 'carton', 2)
pieza('pueblo', 'boveda', rect(100, round(math.pi * 50.6 + 16, 1)), 'Iglesia: techo', .5, 'cartulina')
pieza('pueblo', 'base', octa(52), 'Kiosco: piso', T, 'carton', 2)
arc = poli((-42, 0), (42, 0), (42, 66), (0, 87), (-42, 66)).difference(Polygon(camino((-33, -1), (33, -1), (33, 44), (0, 57, -33, 44))))
pieza('pueblo', 'arco_a', arc.difference(box(-R / 2, 72, R / 2, 90)), 'Kiosco: arco 1', T, 'carton')
pieza('pueblo', 'arco_b', arc.difference(box(-R / 2, 50, R / 2, 73)), 'Kiosco: arco 2', T, 'carton')
cono_plano('pueblo', 'techo_k', 'Kiosco: techo', 56, 28, 0, 8)
cA, cB, cH, cG = 46, 34, 40, 54
net = unary_union([box(0, 0, 160, cH), poli((cA, cH - .01), (cA + cB, cH - .01), (cA + cB / 2, cG)), poli((126, cH - .01), (160, cH - .01), (143, cG))])
pes = [(160, 1.5), (168, 4), (168, cH - 5), (160, cH - 2)]
for k, n in (('casa1', 'Casa rosa'), ('casa2', 'Casa azul')):
    pieza('pueblo', k, unary_union([net, Polygon(pes).buffer(.001)]), n, .4, 'cartulina', 1, [(x, 0, x, cH) for x in (46, 80, 126)] + [(160, 1.5, 160, cH - 2)], [pes])
FC = round(22 * math.hypot(1, 14 / 17), 1)
pieza('pueblo', 'techo_c', rect(56, 2 * FC), 'Techo de casa', .4, 'cartulina', 2, [(-28, 0, 28, 0)])
pieza('pueblo', 'lado', rect(42, 26, 0, 13).difference(ranuras_arriba(13, 26, 12)), 'Puesto: lado', T, 'carton', 4)
pu = rect(76, 52, 0, 26).difference(ranuras(30, 13)).difference(box(-27, 26, 27, 44))
fo_ = rect(76, 60, 0, 30).difference(ranuras(30, 13))
for k, n in (('f', 'Frutas'), ('a', 'Barro')):
    pieza('pueblo', 'frente_' + k, pu, n + ': frente', T, 'carton'); pieza('pueblo', 'fondo_' + k, fo_, n + ': atrás', T, 'carton')
on = [(41, 44), (-41, 44), (-41, 0)]
for i in range(8): on += [(-41 + 10.25 * i + 5.125 - 5.125 * math.cos(a), -4 * (1 if a else 1) - 5 * math.sin(a)) for a in [j * math.pi / 8 for j in range(0, 9)]]
pieza('pueblo', 'toldo', Polygon(on + [(41, 0)]).buffer(0), 'Toldo', .4, 'cartulina', 2, [(-41, 0, 41, 0)])
pieza('pueblo', 'poste', suave(unary_union([box(-5, 0, 5, 92), poli((-22, 0), (22, 0), (5, 20), (-5, 20))]), 1).difference(box(-R / 2, -1, R / 2, 9)), 'Poste', T, 'carton', 2)
pieza('pueblo', 'pie', suave(poli((-22, 0), (22, 0), (6, 19), (-6, 19)), 1).difference(box(-R / 2, 8, R / 2, 20)), 'Pie del poste', T, 'carton', 2)
pp = [(65, 0), (-65, 0)]
for i in range(5): pp += [(-65 + 26 * i, -14)] + [(-65 + 26 * i + 6.5 * j, -14 - (6 if j % 2 else 0)) for j in (1, 2, 3)] + [(-65 + 26 * (i + 1), -14)]
pieza('pueblo', 'picado', Polygon(pp).buffer(0), 'Papel picado', .3, 'cartulina')
def nop():
    E = lambda rx, ry, x, y, a: affinity.rotate(affinity.scale(circ(1, x, y), rx, ry, origin=(x, y)), a, origin=(x, y))
    return suave(unary_union([E(13, 21, 0, 21, 0), E(11, 17, 0, 53, 0), E(9.5, 14, -17, 44, 38), E(9.5, 14, 17, 46, -38), E(7, 10, -29, 57, 30), E(7, 10, 28, 60, -20), box(-19, 0, 19, 7)]).intersection(box(-60, 0, 60, 100)), 1.2)
pieza('pueblo', 'nopal_a', nop().difference(box(-R / 2, -1, R / 2, 36)), 'Nopal 1', T, 'carton')
pieza('pueblo', 'nopal_b', nop().difference(box(-R / 2, 35, R / 2, 90)), 'Nopal 2', T, 'carton')
cono_plano('pueblo', 'falda', 'Señora: vestido', 17, 46, 6); cono_plano('pueblo', 'jorongo', 'Señor: jorongo', 17, 46, 6)
def elip(rx, ry, x=0, y=0): return affinity.scale(circ(1, x, y), rx, ry, origin=(x, y))
def gira(g, a, x, y): return affinity.rotate(g, a, origin=(x, y))
cue = box(-2.6, -9, 2.6, 4)
ella = suave(unary_union([elip(8.5, 9.5, 0, 11), elip(10.5, 9.5, 0, 14), par(box(6.5, -1, 11, 13)), circ(4.5, -5, 22), cue]), .6)
el = suave(unary_union([elip(8.5, 9.5, 0, 11), elip(20, 4.2, 0, 17), Polygon(camino((-9, 16), (9, 16), (7, 26), (0, 30, -7, 26))), cue]), .6)
for k, g_, n in (('ella', ella, 'Señora'), ('el', el, 'Señor')):
    pieza('pueblo', 'cara_' + k, g_, n + ': cara', .3, 'cartulina'); pieza('pueblo', 'nuca_' + k, espejo(g_), n + ': por atrás', .3, 'cartulina')
ANI.update(burro=dict(L=60, w=17, H=50, yb=24, hl=20, lw=11.5, xc=47, yc=70, px=8), perro=dict(L=46, w=14, H=36, yb=17, hl=13, lw=9.5, xc=37, yc=45, px=8))
animal('burro', unary_union([cuerpo([(22, 38, 12), (35, 56, 10.5), (45, 71, 10.5), (57, 59, 7.5)]), cuerpo([(-29, 44, 4), (-38, 38, 3.5), (-40, 24, 4.2)])]),
       unary_union([elip(10, 17, 0, 68), elip(10, 8.5, 0, 57), par(gira(elip(4.6, 15, 9.5, 91), -14, 9.5, 91))]), 'pueblo')
animal('perro', unary_union([cuerpo([(17, 27, 8.5), (28, 39, 8), (37, 46, 9), (48, 41, 6)]), cuerpo([(-21, 31, 4), (-30, 37, 3.3), (-33, 46, 3.3)])]),
       unary_union([elip(9.5, 10, 0, 46), elip(7, 6.5, 0, 38), par(poli((2, 52), (10.5, 48), (12.5, 67)))]), 'pueblo')

# ------------------------------------------------------------------ Selva
rama = lambda s: cuerpo([(0, 84, 9), (s * 24, 104, 8), (s * 44, 114, 8), (s * 60, 115, 7)])
ceiba = unary_union([Polygon(camino((-46, 0), (46, 0), (46, 4), (18, 14, 12, 46), (11, 162), (-11, 162), (-12, 46), (-18, 14, -46, 4))), rama(1), rama(-1), par(box(34, 108, 62, 122))])
ceiba = unary_union([suave(ceiba.buffer(2).buffer(-2), 1.5), box(-10, 140, 10, 162), box(-9, 161, 9, 172)])
pieza('selva', 'ceiba_a', ceiba.difference(box(-R / 2, 74, R / 2, 180)), 'Ceiba 1', T, 'carton')
pieza('selva', 'ceiba_b', ceiba.difference(box(-R / 2, -1, R / 2, 75)), 'Ceiba 2', T, 'carton')
nb = unary_union([circ(40)] + [circ(21, *pol(40, 24 + 45 * i)) for i in range(8)])
pieza('selva', 'copa', suave(nb, 2).difference(unary_union([rect(18.8, R), rect(R, 18.8)])), 'Copa de la ceiba', T, 'carton')
rf = suave(poli((-65, 0), (65, 0), (63, 40), (53, 66), (46, 92), (6, 96), (-6, 76), (-30, 72), (-50, 54), (-63, 28)), 3)
pieza('selva', 'roca_frente', unary_union([rf, box(-60, 0, 60, 8)]).difference(ranuras(54, 20)).difference(Polygon(camino((-41, -1), (-1, -1), (-1, 28), (-21, 50, -41, 28)))), 'Cascada: frente', T, 'carton')
rb = suave(poli((-65, 0), (65, 0), (61, 50), (50, 88), (32, 116), (6, 106), (-18, 112), (-42, 84), (-60, 48)), 3)
pieza('selva', 'roca_fondo', unary_union([rb, box(-60, 0, 60, 8)]).difference(ranuras(54, 20)), 'Cascada: atrás', T, 'carton')
pieza('selva', 'roca_lado', suave(poli((-37, 0), (37, 0), (37, 40), (20, 47), (-6, 42), (-37, 48)), 2).union(box(-35, 0, 35, 6)).difference(par(box(26 - R / 2, 19, 26 + R / 2, 80))), 'Cascada: lado', T, 'carton', 2)
pieza('selva', 'agua', box(-15, -112, 15, 12), 'Agua', .3, 'cartulina', 1, [(-15, 0, 15, 0)])
pieza('selva', 'poza', suave(unary_union([elip(46, 26), circ(16, -34, -8), circ(17, 32, 10)]), 3), 'Poza', .3, 'cartulina')
hoja_ = lambda a, l, w: affinity.rotate(affinity.scale(circ(1), w, l / 2).buffer(0), 0).__class__(affinity.rotate(affinity.translate(affinity.scale(circ(1), w, l / 2, origin=(0, 0)), 0, l / 2), a, origin=(0, 0)).exterior)
plan = suave(unary_union([affinity.translate(hoja_(a, l, w), 0, 2) for a, l, w in ((0, 50, 9), (32, 47, 8.5), (-32, 47, 8.5), (62, 40, 7.5), (-62, 40, 7.5))] + [box(-20, 0, 20, 8)]).intersection(box(-60, 0, 60, 90)), 1.2)
pieza('selva', 'planta_a', plan.difference(box(-R / 2, -1, R / 2, 25)), 'Planta 1', T, 'carton', 2)
pieza('selva', 'planta_b', plan.difference(box(-R / 2, 24, R / 2, 90)), 'Planta 2', T, 'carton', 2)
ANI.update(jaguar=dict(L=70, w=18, H=44, yb=19, hl=15, lw=12.5, xc=51, yc=50), tapir=dict(L=66, w=20, H=46, yb=17, hl=13, lw=13.5, xc=48, yc=40), cocodrilo=dict(L=78, w=19, H=26, yb=8, hl=6, lw=13, xc=55, yc=18))
animal('jaguar', unary_union([cuerpo([(28, 32, 11), (42, 44, 11), (51, 50, 11.5), (62, 44, 8)]), cuerpo([(-34, 38, 5), (-46, 30, 4.2), (-56, 31, 4.2), (-62, 41, 4.8)])]),
       unary_union([elip(15.5, 14.5, 0, 50), elip(9.5, 7, 0, 41), par(circ(5.5, 12, 62))]), 'selva')
animal('tapir', unary_union([cuerpo([(28, 31, 13), (42, 39, 12), (52, 36, 9.5), (62, 28, 6), (66, 21, 4.6)]), cuerpo([(-32, 38, 5), (-37, 33, 4.5)])]),
       unary_union([elip(12.5, 14, 0, 40), par(gira(elip(5, 7, 12, 54), -18, 12, 54))]), 'selva')
animal('cocodrilo', unary_union([cuerpo([(36, 17, 9), (55, 17, 9), (74, 13, 6.5), (84, 12.5, 6)]), cuerpo([(-38, 17, 9), (-58, 13, 7), (-78, 10, 4.5)])]),
       unary_union([elip(14, 9.5, 0, 19), par(circ(5.5, 8.5, 28))]), 'selva')
mo = suave(unary_union([elip(15, 23, 0, 22), box(-15, 0, 15, 8), cuerpo([(-10, 8, 6), (-26, 8, 4.6), (-38, 18, 4.4), (-39, 34, 4.4), (-30, 43, 4.4), (-22, 37, 4.2)])]).intersection(box(-60, 0, 60, 90)), 1.2)
pieza('selva', 'mono', mo.difference(box(-R / 2, 22, R / 2, 80)), 'Mono: cuerpo', T, 'carton')
mf = suave(unary_union([elip(13.5, 21, 0, 25), circ(14, 0, 56), box(-8, 36, 8, 50), par(circ(6, 16, 57)), par(cuerpo([(9, 38, 6), (21, 30, 5.5), (22, 18, 5.5)])), par(cuerpo([(8, 12, 8), (20, 6, 6.5)])), box(-24, 0, 24, 6)]).intersection(box(-60, 0, 60, 90)), 1.2)
pieza('selva', 'mono_frente', mf.difference(box(-R / 2, -1, R / 2, 23)), 'Mono: frente', T, 'carton')
def pajaro(k, n, g):
    g = suave(unary_union([cuerpo([(-9, 21, 13.5), (4, 28, 12.5), (11, 42, 9.5)]), g]).buffer(1.5).buffer(-1.5), 1.1)
    pieza('selva', k, g.difference(box(2 - R / 2, -60, 2 + R / 2, 19)).difference(box(-10 - R / 2, 24, -10 + R / 2, 80)), n, T, 'carton')
    pieza('selva', k + '_alas', Polygon(camino((-22, 16), (-9, 11), (9, 11), (22, 16), (17, 34, 0, 37), (-17, 34, -22, 16))).difference(box(-R / 2, 0, R / 2, 25)), n + ': alas', T, 'carton')
pajaro('tucan', 'Tucán', unary_union([cuerpo([(-14, 15, 7), (-34, 2, 5.5)]), cuerpo([(16, 43, 7.5), (36, 43, 6.5), (50, 36, 4)])]))
pajaro('guacamaya', 'Guacamaya', unary_union([cuerpo([(-13, 13, 7), (-26, -10, 5.8), (-34, -30, 4.6)]), circ(6.5, 20, 41), cuerpo([(21, 40, 5), (23, 33, 3.6)])]))
def espiral(u): t = 6 * math.pi * u; return t, 40 - 11 * t / (2 * math.pi)
ex = [pol(espiral(i / 180)[1], math.degrees(espiral(i / 180)[0])) for i in range(181)]; inn = [pol(espiral(i / 180)[1] - 9.4 * (1 - .55 * max(0, i / 180 - .75) / .25), math.degrees(espiral(i / 180)[0])) for i in range(180, -1, -1)]
pieza('selva', 'serpiente', unary_union([Polygon(ex + inn).buffer(0), elip(7, 9, 36, -6)]), 'Serpiente', .3, 'cartulina')
ma = par(unary_union([elip(9, 8, 9, 6), elip(7, 6.5, 7.5, -5), box(-.5, -8, 3, 9)]).buffer(.05))
pieza('selva', 'mariposa', suave(ma, .8), 'Mariposa', .3, 'cartulina', 3, [(0, -8, 0, 9)])

# ------------------------------------------------------------------ Santos
# Cada santo: silueta de frente (cartón), su dibujo de atrás (cartulina) y un «lado» que la cruza por debajo del pecho, para no partir la cara
def santo(proy, k, n, g, dep=26, h=46, alas=0):
    g = suave(g.buffer(1.2).buffer(-1.2), 1.2)
    fr = g.difference(box(-R / 2, -1, R / 2, h / 2 + .3))
    pieza(proy, k, fr, n + ': frente', T, 'carton'); pieza(proy, k + '_atras', espejo(fr), n + ': por atrás', .3, 'cartulina')
    la = Polygon(camino((-dep, 0), (dep, 0), (dep * .62, h * .86), (0, h, -dep * .62, h * .86))).difference(box(-R / 2, h / 2 - .3, R / 2, h + 1))
    if alas: la = Polygon([(-dep, 0), (dep, 0), (alas + 10, h), (-dep * .55, h)]).difference(box(-R / 2, h / 2 - .3, R / 2, h + 1)).difference(box(alas - R / 2, h / 2 - .3, alas + R / 2, h + 1))
    pieza(proy, k + '_lado', la, n + ': base', T, 'carton')
def tallo(proy, k, n, g, h=46):
    """alas o rayos: van detrás, con un tallo que entra en la segunda ranura de la base"""
    pieza(proy, k, unary_union([suave(g, 1.5), box(-13, 0, 13, 60)]).difference(box(-R / 2, -1, R / 2, h / 2 + .3)), n, T, 'carton')
def tarima(proy, k, n, frente, fondo, tapa, w, alto):
    """dos tablas cruzadas con dos lados, y una tapa encima para poner al santo"""
    ab = alto / 2
    for q, g, m in (('frente', frente, 'adelante'), ('fondo', fondo, 'atrás')):
        pieza(proy, k + '_' + q, unary_union([suave(g, 2), box(-w / 2 - 8, 0, w / 2 + 8, 6)]).difference(ranuras(w / 2, ab)), n + ': ' + m, T, 'carton')
    pieza(proy, k + '_lado', box(-40, 0, 40, alto).difference(ranuras_arriba(30, alto, ab - .3)), n + ': lado', T, 'carton', 2)
    pieza(proy, k + '_tapa', suave(tapa, 3), n + ': tapa', T, 'carton')
HALO = lambda y, r=15.5: circ(r, 0, y)

# San Miguel. La espada es parte de la silueta: 6 mm de ancho, de cartón y con la punta redonda.
santo('miguel', 'miguel', 'San Miguel', unary_union([elip(28, 9.5, 0, 8), poli((-18, 6), (18, 6), (15, 60), (-15, 60)), poli((-14, 30), (14, 30), (16, 66), (-16, 66)), box(-5, 60, 5, 76), HALO(84),
      cuerpo([(-13, 62, 6), (-27, 72, 5.4), (-31, 88, 5.4)]), cuerpo([(-31, 86, 3.4), (-37, 122, 3.1)]), cuerpo([(-39, 95, 2.8), (-26, 97, 2.8)]), cuerpo([(13, 62, 6), (25, 50, 6)]), circ(14.5, 25, 48)]), 28, 46, 14)
ala_m = Polygon(camino((6, 62), (18, 92), (34, 112, 56, 114), (60, 100, 54, 84), (56, 72, 46, 64), (46, 54, 36, 50), (32, 40, 22, 38), (6, 34)))
tallo('miguel', 'miguel_alas', 'San Miguel: alas', par(ala_m))
pf = poli((-60, 0), (60, 0), (57, 20), (50, 40), (-50, 40), (-58, 18))
tarima('miguel', 'pena', 'Peña', pf, pf, unary_union([elip(60, 38)] + [circ(15, *pol(q, 30 + 45 * i)) for i, q in enumerate((44, 32, 32, 44, 44, 32, 32, 44))]), 92, 40)
ANI.update(dragon=dict(L=80, w=24, H=50, yb=18, hl=14, lw=15, xc=64, yc=74, px=10))
animal('dragon', unary_union([cuerpo([(33, 37, 13), (48, 51, 11.5), (56, 67, 10.5), (64, 75, 11), (80, 70, 7.5)]), cuerpo([(-38, 38, 10), (-58, 26, 8), (-76, 21, 6.5), (-89, 28, 4.6)]), poli((-85, 25), (-101, 27), (-92, 44))]),
       unary_union([elip(14, 13, 0, 75), elip(9.5, 8, 0, 65), par(cuerpo([(7, 84, 4), (13, 97, 2.9)])), par(poli((9, 82), (25, 80), (9, 66)))]), 'miguel')
da = Polygon([(0, 0), (28, 0), (47, 16), (40, 23), (54, 40), (38, 41), (40, 58), (23, 47), (9, 54), (5, 24)])
pieza('miguel', 'dragon_ala', unary_union([suave(da, 1.2), box(0, 0, 27, 8), poli((2, .01), (26, .01), (23, -8), (5, -8))]), 'Dragón: ala', .4, 'cartulina', 2, [(2, 0, 26, 0)], [[(2, 0), (26, 0), (23, -8), (5, -8)]])
nu = unary_union([circ(13, -20, 14), circ(17, -2, 20), circ(13, 18, 15), box(-24, 1, 22, 16)])
pieza('miguel', 'nube', suave(nu, 1.5).intersection(box(-60, 1, 60, 60)).difference(box(-R / 2, 0, R / 2, 12)), 'Nube', T, 'carton', 2)
pieza('miguel', 'nube_pie', suave(poli((-18, 1), (18, 1), (12, 24), (-12, 24)), 1.5).difference(box(-R / 2, 11.5, R / 2, 30)), 'Pie de nube', T, 'carton', 2)

# San Francisco
santo('francisco', 'francisco', 'San Francisco', unary_union([poli((-20, 0), (20, 0), (15, 58), (-15, 58)), circ(9, -7, 53), circ(9, 7, 53), box(-5, 54, 5, 68), HALO(75), cuerpo([(-13, 53, 6), (-27, 48, 5.4), (-37, 58, 4.8)]), cuerpo([(13, 53, 6), (26, 42, 5.4), (35, 36, 4.8)])]), 26, 46)
def can(k, proy, e):
    e2 = lambda g: affinity.scale(g, e, e, origin=(0, 0)); m = lambda v: round(v * e, 1)
    ANI[k] = dict(L=m(56), w=m(15), H=m(43), yb=m(21), hl=m(16.5), lw=m(10), xc=m(44), yc=m(51), px=9)
    animal(k, e2(unary_union([cuerpo([(20, 33, 10), (33, 45, 9), (44, 52, 9.5), (57, 46, 5.8)]), cuerpo([(-27, 37, 5.5), (-38, 29, 6), (-45, 18, 4.2)])])),
           e2(unary_union([elip(10.5, 10.5, 0, 52), elip(6.5, 7, 0, 44), par(poli((2.5, 58), (11.5, 54), (11, 71)))])), proy)
can('lobo', 'francisco', 1)
def arbolito(proy):
    pieza(proy, 'arbol_a', man.difference(box(-R / 2, -1, R / 2, 60)), 'Árbol 1', T, 'carton'); pieza(proy, 'arbol_b', man.difference(box(-R / 2, 59, R / 2, 130)), 'Árbol 2', T, 'carton')
arbolito('francisco')
pes = [(160, 1.5), (168, 4), (168, cH - 5), (160, cH - 2)]
pieza('francisco', 'capilla', unary_union([net, Polygon(pes).buffer(.001)]), 'Capilla', .4, 'cartulina', 1, [(x, 0, x, cH) for x in (46, 80, 126)] + [(160, 1.5, 160, cH - 2)], [pes])
pieza('francisco', 'capilla_techo', rect(56, 2 * FC), 'Capilla: techo', .4, 'cartulina', 1, [(-28, 0, 28, 0)])
av = unary_union([cuerpo([(-4, 10, 8), (6, 14, 7), (10, 21, 6)]), cuerpo([(-9, 10, 4.5), (-22, 14, 3.4)]), poli((14, 24), (21, 20.5), (14, 17)), box(-9, 1.5, 8, 7)])
pieza('francisco', 'ave', suave(av, .8).difference(box(-R / 2 - 1, 0, R / 2 - 1, 7)), 'Avecita', T, 'carton', 3)
pieza('francisco', 'ave_pie', suave(poli((-13, 1.5), (13, 1.5), (8, 14), (-8, 14)), .8).difference(box(-R / 2, 6.7, R / 2, 20)), 'Pie de avecita', T, 'carton', 3)
pieza('francisco', 'ave_alas', par(unary_union([Polygon(camino((-.1, -6), (12, -9, 23, -3), (16, 5, -.1, 6)))]).buffer(.02)), 'Alitas', .3, 'cartulina', 3, [(0, -6, 0, 6)])

# El Tepeyac
santo('tepeyac', 'virgen', 'Virgen', unary_union([elip(19, 9, 0, 9), Polygon(camino((-19, 12), (19, 12), (23, 40, 18, 66), (11, 84), (0, 95, -11, 84), (-18, 66), (-23, 40, -19, 12)))]), 24, 46, 13)
ray = Polygon([((34 if i % 2 else 28) * math.cos(math.pi * i / 22), 54 + (54 if i % 2 else 47) * math.sin(math.pi * i / 22)) for i in range(44)])
tallo('tepeyac', 'rayos', 'Rayos', ray)
hf = poli((-66, 0), (66, 0), (62, 14), (50, 26), (46, 34), (-46, 34), (-54, 24), (-63, 12))
hb = Polygon(camino((-90, 0), (90, 0), (86, 18), (58, 44), (30, 74), (0, 86, -30, 72), (-52, 52), (-84, 20)))
tarima('tepeyac', 'cerro', 'Cerro', hf, hb, unary_union([elip(56, 38), circ(15, -40, 14), circ(15, 38, -14)]), 88, 34)
santo('tepeyac', 'diego', 'San Juan Diego', unary_union([poli((-15, 0), (15, 0), (14, 34), (-14, 34)), poli((-20, 20), (20, 20), (17, 60), (-17, 60)), circ(9, -8, 55), circ(9, 8, 55), box(-5, 54, 5, 68), HALO(75), par(cuerpo([(14, 54, 6), (24, 45, 5.4), (21, 36, 5.2)]))]), 24, 44)
pieza('tepeyac', 'tilma', suave(box(-34, 0, 34, 42), 2), 'Tilma', .4, 'cartulina', 1, [(0, 0, 0, 42)])
pieza('tepeyac', 'nopal_a', nop().difference(box(-R / 2, -1, R / 2, 36)), 'Nopal 1', T, 'carton'); pieza('tepeyac', 'nopal_b', nop().difference(box(-R / 2, 35, R / 2, 90)), 'Nopal 2', T, 'carton')
ro = suave(unary_union([circ(12, -13, 14), circ(13, 0, 23), circ(12, 13, 14), box(-18, 0, 18, 12)]).intersection(box(-60, 0, 60, 60)), 1.2)
pieza('tepeyac', 'rosal_a', ro.difference(box(-R / 2, -1, R / 2, 18.3)), 'Rosal 1', T, 'carton', 2); pieza('tepeyac', 'rosal_b', ro.difference(box(-R / 2, 17.7, R / 2, 60)), 'Rosal 2', T, 'carton', 2)

# Don Bosco
santo('bosco', 'bosco', 'Don Bosco', unary_union([poli((-19, 0), (19, 0), (15, 58), (-15, 58)), circ(8, -8, 53), circ(8, 8, 53), box(-5, 54, 5, 68), HALO(75), cuerpo([(-13, 53, 6), (-26, 62, 5.4), (-29, 76, 5)]), cuerpo([(13, 53, 6), (25, 42, 5.4), (32, 33, 4.8)])]), 26, 46)
can('grigio', 'bosco', 1.08)
nic = unary_union([poli((-10, 0), (10, 0), (9, 34), (-9, 34)), box(-3.5, 32, 3.5, 40), circ(9.5, 0, 45)])
santo('bosco', 'nino1', 'Luis', unary_union([nic, par(cuerpo([(8, 30, 4.2), (17, 38, 3.8), (19, 49, 3.8)]))]), 14, 24)
santo('bosco', 'nino2', 'Carlos', unary_union([nic, cuerpo([(-8, 30, 4.2), (-16, 22, 3.8), (-12, 15, 3.8)]), cuerpo([(8, 30, 4.2), (17, 24, 3.8), (24, 28, 3.8)])]), 14, 24)
santo('bosco', 'nino3', 'Beto', unary_union([nic, cuerpo([(8, 30, 4.2), (16, 21, 3.8), (17, 13, 3.8)]), cuerpo([(-8, 30, 4.2), (-18, 36, 3.8), (-24, 45, 3.8)])]), 14, 24)
def arcada(): return unary_union([Polygon(camino((x - 16, -1), (x + 16, -1), (x + 16, 28), (x, 44, x - 16, 28))) for x in (-42, 0, 42)])
po_ = box(-80, 0, 80, 60)
pieza('bosco', 'casa_frente', po_.difference(ranuras(69, 30)).difference(arcada()), 'Oratorio: frente', T, 'carton')
pieza('bosco', 'casa_fondo', po_.difference(ranuras(69, 30)), 'Oratorio: atrás', T, 'carton')
pieza('bosco', 'casa_lado', poli((-41, 0), (41, 0), (41, 53.4), (0, 78), (-41, 53.4)).difference(par(box(30 - R / 2, 29.7, 30 + R / 2, 90))), 'Oratorio: lado', T, 'carton', 2)
OT = round(44 * math.hypot(1, .6), 1)
pieza('bosco', 'casa_techo', rect(166, 2 * OT), 'Oratorio: techo', .5, 'cartulina', 1, [(-83, 0, 83, 0)])
arbolito('bosco')

# ------------------------------------------------------------------ Más santos y escenas de la Biblia
# cu(...): cuerpo de una persona con túnica (la cara va en y=75). d, i = brazos (a la izquierda y a la derecha de quien mira)
BR = dict(alto=[(13, 53, 6), (26, 62, 5.4), (29, 76, 5)], abre=[(13, 53, 6), (26, 42, 5.4), (35, 36, 4.8)], baja=[(13, 53, 6), (21, 40, 5.4), (21, 28, 5)], tiende=[(13, 53, 6), (28, 51, 5.4), (40, 55, 4.8)], cadera=[(13, 54, 6), (24, 44, 5.4), (20, 34, 5)])
def cu(d=None, i=None, halo=1, w=20, velo=0):
    g = [poli((-w, 0), (w, 0), (15, 58), (-15, 58)), circ(9, -7, 53), circ(9, 7, 53), box(-5, 54, 5, 68), HALO(75) if halo else circ(11, 0, 75)]
    if d: g.append(cuerpo([(-x, y, r) for x, y, r in BR[d]]))
    if i: g.append(cuerpo(BR[i]))
    if velo: g.append(poli((-13, 74), (13, 74), (16, 52), (-16, 52)))
    return unary_union(g)
def esc(g, e, x=0, y=0): return affinity.translate(affinity.scale(g, e, e, origin=(0, 0)), x, y)
def mesa(proy, k, n, l, f, h):
    """mesa o caja: dos tablas largas (l), dos cortas (f) y su tapa"""
    fr = box(-l / 2 - 8, 0, l / 2 + 8, h).difference(ranuras(l / 2, h / 2))
    pieza(proy, k + '_larga', fr, n + ': lado largo', T, 'carton', 2)
    pieza(proy, k + '_corta', box(-f / 2 - 7, 0, f / 2 + 7, h).difference(ranuras_arriba(f / 2, h, h / 2 - .3)), n + ': lado corto', T, 'carton', 2)
    pieza(proy, k + '_tapa', suave(rect(l + 26, f + 22), 4), n + ': tapa', T, 'carton')
def pared(proy, k, n, g, xs, x=1):
    """tabla que se para con pies cruzados en xs"""
    pieza(proy, k, unary_union([g, box(xs[0] - 9, 0, xs[0] + 9, 14), box(xs[-1] - 9, 0, xs[-1] + 9, 14)]).difference(unary_union([box(q - R / 2, -1, q + R / 2, 9.2) for q in xs])), n, T, 'carton', x)
def pies(proy, x, a=22):
    pieza(proy, 'pie', suave(poli((-a, 0), (a, 0), (a * .5, 18), (-a * .5, 18)), 1).difference(box(-R / 2, 8.9, R / 2, 20)), 'Pie', T, 'carton', x)
mata = suave(unary_union([circ(12, -13, 14), circ(13, 0, 23), circ(12, 13, 14), box(-18, 0, 18, 12)]).intersection(box(-60, 0, 60, 60)), 1.2)
def matas(proy, x):
    pieza(proy, 'mata_a', mata.difference(box(-R / 2, -1, R / 2, 18.3)), 'Mata A', T, 'carton', x); pieza(proy, 'mata_b', mata.difference(box(-R / 2, 17.7, R / 2, 60)), 'Mata B', T, 'carton', x)
def bestia(k, como, forma, cara, proy, n, e=1):
    """animal de cuatro patas nuevo a partir de sus medidas, con escala"""
    m = lambda v: round(v * e, 1); d = {q: m(v) for q, v in como.items() if q != 'px'}; d['px'] = como.get('px', 11) if e == 1 else m(como.get('px', 11)); ANI[k] = d; ANN[k] = n
    animal(k, esc(forma, e), esc(cara, e), proy)

# San José
santo('jose', 'jose', 'San José', unary_union([cu('alto', 'abre'), cuerpo([(-30, 40, 2.9), (-30, 104, 2.9)]), circ(7, -30, 104), circ(5, -24, 97), circ(5, -36, 97)]), 26, 46)
santo('jose', 'maria', 'La Virgen María', cu(None, 'abre', 1, 21, 1), 26, 46)
santo('jose', 'nino', 'El Niño Jesús', esc(cu('alto', 'abre'), .62), 17, 28)
mesa('jose', 'banco', 'Banco', 76, 30, 28)
pieza('jose', 'taller_fondo', unary_union([box(-88, 0, 88, 84), poli((-88, 83.9), (88, 83.9), (0, 108))]).difference(ranuras(78, 30)), 'Taller: pared', T, 'carton')
pieza('jose', 'taller_lado', poli((-34, 0), (34, 0), (34, 60), (-34, 84)).difference(box(-22 - R / 2, 29.7, -22 + R / 2, 90)), 'Taller: lado', T, 'carton', 2)

# San Isidro
santo('isidro', 'isidro', 'San Isidro', unary_union([cu('alto', None), cuerpo([(-29, 3, 2.9), (-29, 100, 2.9)]), poli((-44, 94), (-22, 97), (-22, 104), (-44, 101))]), 26, 46)
santo('isidro', 'angel', 'El ángel', cu('tiende', 'abre'), 28, 46, 14)
tallo('isidro', 'angel_alas', 'El ángel: alas', par(ala_m))
bestia('buey', dict(L=66, w=20, H=48, yb=20, hl=17, lw=13, xc=50, yc=54), unary_union([cuerpo([(28, 36, 10), (42, 49, 11), (50, 54, 11), (60, 47, 8)]), cuerpo([(-33, 43, 4), (-41, 38, 3.4), (-43, 24, 3.6), (-43, 17, 4.6)])]),
       unary_union([elip(13, 16, 0, 55), elip(13, 9, 0, 44), par(gira(elip(8.5, 4.6, 17, 58), -12, 17, 58)), par(cuerpo([(8, 67, 4), (19, 71, 3.4), (23, 80, 2.7)]))]), 'isidro', 'Buey')
for k in ('buey', 'buey_lomo', 'buey_cara'): PZ['isidro'][k]['x'] = 2
PZ['isidro']['buey_patas']['x'] = 4
pieza('isidro', 'yugo', suave(rect(98, 16, 0, 8), 3).difference(par(box(28 - R / 2, -1, 28 + R / 2, 8))), 'Yugo', T, 'carton')
ara = suave(unary_union([cuerpo([(-44, 48, 3.4), (-30, 30, 3.6), (-16, 12, 4)]), cuerpo([(-20, 14, 4.4), (22, 26, 3.4), (46, 34, 3.4)]), poli((-34, 0), (-2, 0), (-6, 14), (-24, 16))]), 1)
pieza('isidro', 'arado', ara.difference(box(-17 - R / 2, -1, -17 + R / 2, 7)), 'Arado', T, 'carton'); pieza('isidro', 'arado_pie', suave(poli((-15, 0), (15, 0), (9, 14), (-9, 14)), 1).difference(box(-R / 2, 6.7, R / 2, 20)), 'Pie del arado', T, 'carton')
matas('isidro', 3)

# San Martín de Porres
santo('martin', 'martin', 'San Martín', unary_union([cu('abre', 'baja'), cuerpo([(25, 14, 2.9), (25, 88, 2.9)]), poli((17, 0), (33, 0), (29, 18), (21, 18))]), 26, 46)
bestia('perrito', dict(L=56, w=15, H=43, yb=21, hl=16.5, lw=10, xc=44, yc=51, px=9), unary_union([cuerpo([(20, 33, 10), (33, 45, 9), (44, 52, 9.5), (57, 46, 5.8)]), cuerpo([(-27, 37, 5), (-36, 46, 4.4), (-36, 57, 4)])]),
       unary_union([elip(10.5, 10.5, 0, 52), elip(7, 7, 0, 44), par(gira(elip(4.6, 10, 12, 50), 12, 12, 50))]), 'martin', 'Perro', .85)
bestia('gato', dict(L=50, w=14, H=38, yb=18, hl=14, lw=9.5, xc=40, yc=44, px=9), unary_union([cuerpo([(18, 28, 9), (30, 38, 8.5), (40, 44, 9.5), (47, 41, 6)]), cuerpo([(-23, 32, 4.2), (-33, 38, 3.8), (-33, 52, 3.8), (-26, 60, 3.8)])]),
       unary_union([elip(12, 10.5, 0, 43), par(poli((2.5, 50), (11, 47), (10.5, 62)))]), 'martin', 'Gato', .85)
rat = suave(unary_union([elip(14, 9.5, 0, 9), cuerpo([(8, 9, 8), (20, 8, 3.6)]), circ(5, 9, 18), cuerpo([(-12, 6, 3.4), (-24, 5, 2.6), (-33, 10, 2.6)])]).intersection(box(-60, 1, 60, 60)), .8)
pieza('martin', 'raton', rat.difference(box(-R / 2 - 1, 0, R / 2 - 1, 7)), 'Ratón', T, 'carton'); pieza('martin', 'raton_pie', suave(poli((-11, 1), (11, 1), (9, 15), (-9, 15)), 1).difference(box(-R / 2, 6.7, R / 2, 20)), 'Pie del ratón', T, 'carton')
pieza('martin', 'plato', elip(24, 17), 'Plato', T, 'carton')
arc_ = unary_union([box(-78, 0, 78, 92), box(-20, 90, 20, 106), poli((-20, 105.9), (20, 105.9), (0, 118))]).difference(Polygon(camino((-22, -1), (22, -1), (22, 38), (0, 62, -22, 38))))
pared('martin', 'convento', 'Convento', arc_, (-52, 52)); pies('martin', 2)

# San Jorge: el jinete es una silueta de frente que se monta en el lomo, como una silla
bestia('corcel', dict(L=66, w=17, H=56, yb=27, hl=23, lw=11.5, xc=50, yc=79), unary_union([cuerpo([(24, 42, 14), (38, 64, 11.5), (47, 80, 11), (60, 66, 7.5)]), cuerpo([(-32, 50, 5), (-42, 46, 5), (-47, 32, 5.5), (-46, 18, 4.5)])]),
       unary_union([elip(10.5, 18, 0, 77), elip(9.5, 8, 0, 64), par(poli((3, 90), (11.5, 86), (10, 102))), circ(6, 0, 94)]), 'jorge', 'Caballo')
jin = unary_union([elip(27, 24, 0, 40), par(cuerpo([(20, 38, 7), (24, 24, 5.6), (24, 14, 6)])), poli((-14, 50), (14, 50), (16, 92), (-16, 92)), circ(9, -7, 90), circ(9, 7, 90), box(-5, 90, 5, 104), HALO(112),
      cuerpo([(-13, 90, 6), (-27, 84, 5.6), (-32, 98, 5.2)]), cuerpo([(-32, 58, 3), (-32, 144, 3)]), cuerpo([(-34, 142, 3.4), (-30, 142, 3.4)]), cuerpo([(13, 90, 6), (24, 76, 6)]), circ(13.5, 25, 74)])
jin = suave(jin, 1.2).difference(unary_union([circ(17.9, 0, 39), box(-17.9, -5, 17.9, 39)]))
pieza('jorge', 'jorge', jin, 'San Jorge: frente', T, 'carton'); pieza('jorge', 'jorge_atras', espejo(jin), 'San Jorge: por atrás', .3, 'cartulina')
bestia('dragoncito', dict(L=80, w=24, H=50, yb=18, hl=14, lw=15, xc=64, yc=74, px=10), unary_union([cuerpo([(33, 37, 13), (48, 51, 11.5), (56, 67, 10.5), (64, 75, 11), (80, 70, 7.5)]), cuerpo([(-38, 38, 10), (-58, 26, 8), (-76, 21, 6.5), (-89, 28, 4.6)]), poli((-85, 25), (-101, 27), (-92, 44))]),
       unary_union([elip(14, 13, 0, 75), elip(9.5, 8, 0, 65), par(cuerpo([(7, 84, 4), (13, 97, 2.9)])), par(poli((9, 82), (25, 80), (9, 66)))]), 'jorge', 'Dragón', .82)
def almena(w, h, n):
    p = w / (2 * n - 1); return unary_union([box(-w / 2, 0, w / 2, h)] + [box(-w / 2 + 2 * i * p, h - .1, -w / 2 + (2 * i + 1) * p, h + 9) for i in range(n)])
ca = almena(100, 84, 4)
pieza('jorge', 'castillo_frente', ca.difference(ranuras(40, 42)).difference(Polygon(camino((-13, -1), (13, -1), (13, 26), (0, 40, -13, 26)))), 'Castillo: frente', T, 'carton')
pieza('jorge', 'castillo_fondo', ca.difference(ranuras(40, 42)), 'Castillo: atrás', T, 'carton')
pieza('jorge', 'castillo_lado', almena(76, 84, 3).difference(par(box(30.3 - R / 2, 41.7, 30.3 + R / 2, 100))), 'Castillo: lado', T, 'carton', 2)

# El Paraíso: Adán y Eva salen de entre las matas
mt = unary_union([circ(13, -16, 14), circ(13, 16, 14), circ(14, -7, 27), circ(14, 8, 27), box(-22, 0, 22, 14)]).intersection(box(-60, 0, 60, 90))
def ser(d, i, pelo=0):
    g = [mt, poli((-11, 20), (11, 20), (14, 58), (-14, 58)), circ(8, -7, 53), circ(8, 7, 53), box(-5, 54, 5, 68), circ(11, 0, 75), cuerpo([(-x, y, r) for x, y, r in BR[d]]), cuerpo(BR[i])]
    if pelo: g.append(poli((-13, 74), (13, 74), (15, 48), (-15, 48)))
    return unary_union(g)
santo('paraiso', 'adan', 'Adán', ser('alto', 'abre'), 26, 46); santo('paraiso', 'eva', 'Eva', ser('abre', 'alto', 1), 26, 46)
arbolito('paraiso')
pieza('paraiso', 'serpiente', unary_union([Polygon(ex + inn).buffer(0), elip(7, 9, 36, -6)]), 'Serpiente', .3, 'cartulina')
bestia('leon', dict(L=68, w=18, H=46, yb=21, hl=17, lw=12.5, xc=47, yc=54), unary_union([cuerpo([(24, 33, 13), (38, 46, 15), (47, 54, 15), (62, 48, 8)]), cuerpo([(-31, 39, 4.6), (-42, 32, 3.8), (-52, 38, 3.8)]), circ(6, -56, 43)]),
       unary_union([circ(20, 0, 55), elip(10, 8, 0, 44)]), 'paraiso', 'León')
bestia('cordero', dict(L=56, w=21, H=46, yb=18, hl=15, lw=12, xc=44, yc=43), unary_union([cuerpo([(27, 34, 11), (43, 43, 10), (53, 37, 7)]), cuerpo([(-28, 38, 6), (-35, 35, 5.5)])]),
       unary_union([elip(10.5, 15, 0, 41), par(gira(elip(8, 4.2, 14.5, 46), -14, 14.5, 46)), circ(8, -7, 55), circ(8, 7, 55), circ(8.5, 0, 59)]), 'paraiso', 'Cordero', .74)
pav = unary_union([circ(36, 0, 34).intersection(box(-50, 16, 50, 90)), poli((-34, 22), (34, 22), (10, 2), (-10, 2)), elip(10, 14, 0, 16), box(-14, 0, 14, 9)] + [circ(5, *(lambda a: (36 * math.cos(a), 34 + 36 * math.sin(a)))(math.radians(20 + 23.3 * i))) for i in range(7)])
pieza('paraiso', 'pavo', suave(pav, 1).difference(box(-R / 2, -1, R / 2, 9.2)), 'Pavo real', T, 'carton'); pies('paraiso', 1, 16)
matas('paraiso', 2)

# Torre de Babel: cilindros de cartulina con pisos de cartón
for k, r_, h_, m in (('banda1', 52, 34, 2), ('banda2', 40, 30, 2), ('banda3', 29, 28, 1), ('banda4', 19, 26, 1)):
    l = round(2 * math.pi * r_ / m, 1); u = 9 if k != 'banda3' else 8; pes = [(l, 2), (l + u, 4), (l + u, h_ - 9), (l, h_ - 6)]
    g = box(0, 0, l, h_)
    if k == 'banda4':
        g = Polygon([(0, 0), (l, 0), (l, 19), (l - 14, 19), (l - 14, 26), (l - 34, 26), (l - 34, 14), (l - 52, 14), (l - 52, 22), (40, 22), (40, 26), (20, 26), (20, 17), (8, 17), (8, 19), (0, 19)]); pes = [(l, 2), (l + u, 4), (l + u, 14), (l, 16)]
    pieza('babel', k, unary_union([g, Polygon(pes).buffer(.001)]), 'Torre: vuelta ' + k[-1], .4, 'cartulina', m, [(l, 2, l, pes[3][1])], [pes])
for i, r_ in enumerate((55, 43, 32)): pieza('babel', 'piso%d' % (i + 1), circ(r_), 'Torre: piso %d' % (i + 1), T, 'carton')
esq = suave(poli((-11, 0), (11, 0), (9, 76), (-9, 76)), 2)
for y_ in (10, 23, 36, 49, 62): esq = esq.difference(box(-5.2, y_, 5.2, y_ + 7.5))
pieza('babel', 'escalera', esq, 'Escalera', T, 'carton')
for k, n, a, b in (('uno', 'Hombre 1', 'alto', 'cadera'), ('dos', 'Hombre 2', 'abre', 'alto'), ('tres', 'Mujer', 'cadera', 'abre'), ('cuatro', 'Hombre 3', 'abre', 'tiende')): santo('babel', k, n, esc(cu(a, b, 0, 20, k == 'tres'), .66), 18, 30)
bestia('burrito', dict(L=60, w=17, H=50, yb=24, hl=20, lw=11.5, xc=47, yc=70, px=8), unary_union([cuerpo([(22, 38, 12), (35, 56, 10.5), (45, 71, 10.5), (57, 59, 7.5)]), cuerpo([(-29, 44, 4), (-38, 38, 3.5), (-40, 24, 4.2)])]),
       unary_union([elip(10, 17, 0, 68), elip(10, 8.5, 0, 57), par(gira(elip(4.6, 15, 9.5, 91), -14, 9.5, 91))]), 'babel', 'Burro', .8)

# David y Goliat
santo('goliat', 'goliat', 'Goliat', esc(unary_union([cu('alto', 'abre', 0, 19), elip(12.5, 13.5, 0, 77), circ(4, 0, 90), cuerpo([(-29, 12, 2.4), (-29, 94, 2.4)]), circ(3, -29, 94), circ(14, 27, 42)]), 1.6), 38, 72)
santo('goliat', 'david', 'David', esc(unary_union([cu('alto', 'baja', 1, 17), cuerpo([(-29, 78, 5), (-31, 92, 4.6)])]), .78), 20, 36)
bestia('ovejita', dict(L=56, w=21, H=46, yb=18, hl=15, lw=12, xc=44, yc=43), unary_union([cuerpo([(27, 34, 11), (43, 43, 10), (53, 37, 7)]), cuerpo([(-28, 38, 6), (-35, 35, 5.5)])]),
       unary_union([elip(10.5, 15, 0, 41), par(gira(elip(8, 4.2, 14.5, 46), -14, 14.5, 46)), circ(8, -7, 55), circ(8, 7, 55), circ(8.5, 0, 59)]), 'goliat', 'Oveja', .8)
pared('goliat', 'monte', 'Montes', suave(Polygon(camino((-90, 0), (90, 0), (88, 22), (60, 62, 34, 40), (14, 78, -22, 74), (-48, 70, -60, 44), (-80, 40, -90, 18))), 2), (-58, 58)); pies('goliat', 2)
pieza('goliat', 'tienda', rect(62, 88), 'Tienda', .4, 'cartulina', 1, [(-31, 0, 31, 0)])
pieza('goliat', 'arroyo', suave(unary_union([elip(50, 13), circ(12, -40, 5), circ(13, 38, -5)]), 3), 'Arroyo', .3, 'cartulina')

for k in ('ovejita', 'ovejita_lomo', 'ovejita_cara'): PZ['goliat'][k]['x'] = 2
PZ['goliat']['ovejita_patas']['x'] = 4

# Jesús camina sobre el mar
casco = suave(Polygon(camino((-60, 0), (60, 0), (80, 12, 90, 40), (68, 32, 44, 28), (-44, 28), (-68, 32, -90, 40), (-80, 12, -60, 0))), 1.2)
pieza('mar', 'casco', casco.difference(ranuras(38, 13)), 'Barca: costado', T, 'carton', 2)
pieza('mar', 'cuaderna', rect(56, 26, 0, 13).difference(unary_union([box(q - R / 2, 12.7, q + R / 2, 30) for q in (-21, 0, 21)])), 'Barca: travesaño', T, 'carton', 2)
trip = unary_union([box(-56, 0, 56, 22), cuerpo([(12, 6, 3.4), (12, 132, 3.2)]), cuerpo([(-14, 122, 2.8), (38, 122, 2.8)])] + [esc(cu(a, b, 0), .6, x_, 12) for x_, a, b in ((-38, 'alto', 'abre'), (-10, 'baja', 'cadera'), (38, 'abre', 'alto'))])
trip = suave(trip.buffer(1.2).buffer(-1.2), 1).difference(ranuras(38, 13))
pieza('mar', 'apostoles', Polygon(trip.exterior), 'Los apóstoles y el mástil', T, 'carton')
pieza('mar', 'vela', Polygon(camino((-25, 0), (25, 0), (28, 26, 25, 50), (-25, 50), (-28, 26, -25, 0))), 'Vela', .3, 'cartulina')
on_ = [(94, 0), (-94, 0), (-94, 12)]
for i in range(8): x_ = -94 + 23.5 * i; on_ += [(x_ + 6, 14), (x_ + 13, 21), (x_ + 19, 21.5), (x_ + 21.5, 17), (x_ + 18, 14), (x_ + 23.5, 12)]
ol = suave(Polygon(on_).buffer(0), .8)
pieza('mar', 'ola', ol.difference(ranuras(60, 7)), 'Ola', T, 'carton', 3); pieza('mar', 'ola_pie', suave(poli((-20, 0), (20, 0), (13, 14), (-13, 14)), 1).difference(box(-R / 2, 6.7, R / 2, 20)), 'Pie de ola', T, 'carton', 6)
santo('mar', 'jesus', 'Jesús', cu('tiende', 'abre'), 26, 46)
ag = unary_union([elip(27, 10, 0, 6), circ(8, -20, 9), circ(8, 20, 9)]).intersection(box(-60, 0, 60, 60))
santo('mar', 'pedro', 'San Pedro', unary_union([esc(cu('alto', 'alto', 1), .92, 0, -14).intersection(box(-60, 0, 60, 120)), ag]), 24, 40)

# La Última Cena
mesa('cena', 'mesa', 'Mesa', 150, 26, 34)
santo('cena', 'jesus', 'Jesús', cu('alto', 'abre'), 24, 46)
seis = unary_union([box(-42, 0, 42, 46)] + [esc(cu(None, None, 1, 18), .74, x_, y_) for x_, y_ in ((-29, 4), (0, 4), (29, 4), (-16, 24), (14, 24), (38, 22))])
seis = suave(seis.buffer(1.2).buffer(-1.2), 1)
for k, n in (('doce_a', 'Seis apóstoles'), ('doce_b', 'Los otros seis')): pared('cena', k, n, seis if k == 'doce_a' else espejo(seis), (-28, 28))
pies('cena', 4)
cz = unary_union([poli((-12, 8), (12, 8), (3, 13), (-3, 13)), box(-3, 8, 3, 22), circ(4.6, 0, 17), Polygon(camino((-11, 38), (11, 38), (12, 21, 0, 20), (-12, 21, -11, 38)))]).intersection(box(-60, 0, 60, 60))
pieza('cena', 'caliz', suave(unary_union([cz, box(-12, 0, 12, 9)]), .7).difference(box(-R / 2, -1, R / 2, 4.6)), 'Cáliz', T, 'carton')
pieza('cena', 'pan', suave(unary_union([elip(17, 10, 0, 9), box(-12, 0, 12, 6)]).intersection(box(-60, 0, 60, 60)), .8).difference(box(-R / 2, -1, R / 2, 4.6)), 'Pan', T, 'carton')
pieza('cena', 'pie_chico', suave(poli((-11, 0), (11, 0), (8, 9), (-8, 9)), .7).difference(box(-R / 2, 4.3, R / 2, 20)), 'Pie chico', T, 'carton', 2)
pieza('cena', 'sala', box(-92, 0, 92, 116).difference(ranuras(84, 40)), 'Sala: pared', T, 'carton')
pieza('cena', 'sala_lado', poli((-30, 0), (30, 0), (30, 60), (-30, 116)).difference(box(-20 - R / 2, 39.7, -20 + R / 2, 130)), 'Sala: lado', T, 'carton', 2)

# ------------------------------------------------------------------ Sistema solar que gira
# Un lápiz es el eje. Los brazos se ensartan del más largo (abajo) al más corto (arriba): así ningún planeta choca con otro brazo.
# SOLAR: nombre, órbita (mm), radio, alto del centro sobre su brazo
SOLAR = [('mercurio', 'Mercurio', 39, 8, 15), ('venus', 'Venus', 60, 10, 18), ('tierra', 'Tierra', 84, 11, 19), ('marte', 'Marte', 107, 8.5, 16),
         ('jupiter', 'Júpiter', 142, 23, 31), ('saturno', 'Saturno', 175, 18, 64), ('urano', 'Urano', 197, 13, 21), ('neptuno', 'Neptuno', 227, 13, 23)]
LAP = 4.2          # radio del agujero para el lápiz
def brazo(x0, r, cubo=1):
    g = [box(x0, -7.5, r + 10, 7.5)]
    if cubo: g.append(circ(16))
    g = unary_union(g).difference(box(r - 5.3, -R / 2, r + 20, R / 2))
    return g.difference(circ(LAP)) if cubo else g
for k, n, o, r, c in SOLAR:
    if k == 'neptuno':
        pieza('solar', 'brazo_neptuno', unary_union([circ(16), box(0, -7.5, 130, 7.5)]).difference(circ(LAP)), 'Brazo de Neptuno: cerca', T, 'carton')
        pieza('solar', 'brazo_neptuno_b', brazo(90, o, 0), 'Brazo de Neptuno: lejos', T, 'carton')
    else: pieza('solar', 'brazo_' + k, brazo(0, o), 'Brazo de ' + n, T, 'carton')
    w = 6 if k == 'saturno' else 7; d = [circ(r, 0, c), box(-w, 0, w, c)]; a = [box(-5, -4, 5, .1)]; b = []
    if k == 'saturno': d += [box(-21, c - 3.5, 21, c - .3)]
    if k == 'tierra': b = [box(-2.6, c + 9, 2.6, c + 20), circ(5.5, 0, c + 22)]
    pieza('solar', k + '_a', unary_union(d + a).difference(box(-R / 2, c - .1, R / 2, c + 60)), n + ': pieza 1', T, 'carton')
    pieza('solar', k + '_b', unary_union(d + b).difference(box(-R / 2, -1, R / 2, c + .1)), n + ': pieza 2', T, 'carton')
pieza('solar', 'anillo', circ(32).difference(circ(18.7)), 'Anillos de Saturno', .3, 'cartulina')
ray = [(0, 0)] * 0
for i in range(24): q_ = math.pi * i / 12; ray.append(((31 if i % 2 == 0 else 26.5) * math.cos(q_), 28 + (31 if i % 2 == 0 else 26.5) * math.sin(q_)))
so = suave(Polygon(ray), 1.5).intersection(box(-60, 0, 60, 90)); hueco = box(-LAP, -1, LAP, 24)
pieza('solar', 'sol_a', so.difference(hueco).difference(box(-R / 2, -1, R / 2, 38.1)), 'Sol: pieza 1', T, 'carton')
pieza('solar', 'sol_b', so.difference(hueco).difference(box(-R / 2, 37.9, R / 2, 90)), 'Sol: pieza 2', T, 'carton')
pieza('solar', 'tapa', circ(16).difference(circ(LAP)), 'Tapa', T, 'carton')
pb = suave(Polygon(camino((-82, 0), (82, 0), (82, 9), (48, 14, 24, 46), (-24, 46), (-48, 14, -82, 9))), 1).difference(box(-LAP, 24, LAP, 60))
pieza('solar', 'base_a', pb.difference(box(-R / 2, -1, R / 2, 12.1)), 'Base: pieza 1', T, 'carton')
pieza('solar', 'base_b', pb.difference(box(-R / 2, 11.9, R / 2, 60)), 'Base: pieza 2', T, 'carton')

if __name__ == '__main__':
    AREAS = {p: {k: v.pop('area') for k, v in d.items()} for p, d in PZ.items()}
    js = '/* Contornos del Taller de cartón, en milímetros. Los calcula herramientas/taller/piezas.py: no se editan a mano.\n   c = contorno, h = huecos, d = dobleces, p = pestañas, g = grueso, m = material, x = cuántas. */\nconst TPZ=' + json.dumps(PZ, ensure_ascii=False, separators=(',', ':')).replace('.0,', ',').replace('.0]', ']') + ';\n'
    open(SALE, 'w').write(js)
    print('src/taller/piezas.js', round(len(js) / 1024, 1), 'KB')
    for p, d in AREAS.items():
        for k, a in d.items(): print(f'  {p}.{k}: {a} mm2 · {round(a * PZ[p][k]["g"])} mm3 · {len(PZ[p][k]["c"]) // 2} puntos')
