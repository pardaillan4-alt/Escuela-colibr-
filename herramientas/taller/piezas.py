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

if __name__ == '__main__':
    AREAS = {p: {k: v.pop('area') for k, v in d.items()} for p, d in PZ.items()}
    js = '/* Contornos del Taller de cartón, en milímetros. Los calcula herramientas/taller/piezas.py: no se editan a mano.\n   c = contorno, h = huecos, d = dobleces, p = pestañas, g = grueso, m = material, x = cuántas. */\nconst TPZ=' + json.dumps(PZ, ensure_ascii=False, separators=(',', ':')).replace('.0,', ',').replace('.0]', ']') + ';\n'
    open(SALE, 'w').write(js)
    print('src/taller/piezas.js', round(len(js) / 1024, 1), 'KB')
    for p, d in AREAS.items():
        for k, a in d.items(): print(f'  {p}.{k}: {a} mm2 · {round(a * PZ[p][k]["g"])} mm3 · {len(PZ[p][k]["c"]) // 2} puntos')
