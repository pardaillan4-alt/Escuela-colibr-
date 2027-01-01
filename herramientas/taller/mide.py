#!/usr/bin/env python3
"""Compara, en milímetros, cada pieza dibujada en los PDF del taller con las medidas de src/taller/piezas.js.

Uso: python3 herramientas/taller/mide.py   (necesita Node y `pip install pymupdf`)
"""
import json, os, subprocess
import pymupdf
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
JS = 'const s=require("fs").readFileSync(process.argv[1],"utf8");console.log(JSON.stringify(new Function(s+";return TPZ")()))'
Z = json.loads(subprocess.check_output(['node', '-e', JS, os.path.join(R, 'src/taller/piezas.js')]))
MM = 25.4 / 72
MITADES = {'arcoiris': 2}  # se imprime en dos hojas, con el contorno completo recortado

def caja(c): return max(c[0::2]) - min(c[0::2]), max(c[1::2]) - min(c[1::2])

mal = 0
for archivo, p in (('Taller-Balanza-del-colibri', 'balanza'), ('Taller-Arca-de-Noe', 'arca'), ('Taller-Nacimiento', 'nacimiento'), ('Taller-Reloj', 'reloj'), ('Taller-Sol-Tierra-y-Luna', 'orbita'), ('Taller-Teatro-de-titeres', 'teatro'), ('Taller-Mi-parroquia', 'parroquia'), ('Taller-Piramide-de-Chichen-Itza', 'piramide'), ('Taller-La-tiendita', 'tiendita'), ('Taller-Dinosaurios', 'dinos'), ('Taller-La-granja', 'granja'), ('Taller-Mi-pueblito', 'pueblo'), ('Taller-La-selva', 'selva'), ('Taller-San-Miguel', 'miguel'), ('Taller-San-Francisco', 'francisco'), ('Taller-Tepeyac', 'tepeyac'), ('Taller-Don-Bosco', 'bosco'), ('Taller-San-Jose', 'jose'), ('Taller-San-Isidro', 'isidro'), ('Taller-San-Martin-de-Porres', 'martin'), ('Taller-San-Jorge', 'jorge'), ('Taller-El-Paraiso', 'paraiso'), ('Taller-Torre-de-Babel', 'babel'), ('Taller-David-y-Goliat', 'goliat'), ('Taller-Jesus-en-el-mar', 'mar'), ('Taller-Ultima-Cena', 'cena'), ('Taller-Sistema-solar', 'solar')):
    for cola in ('', '-para-colorear'):
        d = pymupdf.open(os.path.join(R, 'cuadernos', archivo + cola + '.pdf')); vistos = {}
        for n, pg in enumerate(d, 1):
            for g in pg.get_drawings():
                if 's' not in g['type'] or not g['color'] or max(g['color']) > .02: continue
                w, h = g['rect'].width * MM, g['rect'].height * MM
                for k, q in Z[p].items():
                    a, b = caja(q['c'])
                    if min(abs(w - a) + abs(h - b), abs(w - b) + abs(h - a)) < .3: vistos.setdefault(k, []).append(n)
        falta = [k for k, q in Z[p].items() if len(vistos.get(k, [])) < MITADES.get(k, q['x'])]
        raya = [round(g['rect'].width * MM, 2) for pg in d for g in pg.get_drawings() if g['type'] == 's' and g['rect'].x0 * MM < 13 and g['rect'].y1 * MM > 269 and g['rect'].width * MM > 20]
        ok = not falta and raya and all(abs(r - 50) < .1 for r in raya); mal += not ok
        print(('bien ' if ok else 'MAL  ') + archivo + cola, '· páginas', len(d), '· piezas', len(Z[p]), '· raya de 5 cm en', len(raya), 'hojas', ('· no miden: ' + ', '.join(falta)) if falta else '')
raise SystemExit(1 if mal else 0)
