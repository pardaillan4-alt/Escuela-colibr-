#!/usr/bin/env python3
"""Taller de cartón: hace los PDF de cuadernos/Taller-….pdf (a color y para colorear).

Abre la app ya construida, fotografía el armado en 3D y dibuja las hojas a escala real.
Uso:  ./build.sh ; python3 herramientas/taller/plantillas.py [balanza|arca]
"""
import asyncio, os, sys
from playwright.async_api import async_playwright
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
AQ = os.path.join(R, 'herramientas', 'taller')
FOTO = """async([p,u])=>{const mide=ms=>new Promise(r=>setTimeout(r,ms));app(`<article class="lcard">${gd('sim tres armar '+p).h}</article>`);let q;for(let i=0;i<120;i++){await mide(100);q=(document.querySelector('.gd-sim')||{})._t3;if(q&&q.vivo)break}
 const cv=document.querySelector('.gd-sim canvas');cv.style.width='720px';q.k=2;const saca=()=>{q.pone();q.fijo();return cv.toDataURL('image/jpeg',.9)};for(let i=0;i<80&&q.faltan>0;i++)await mide(100);
 const F={p:[]};q.ir(q.P.length,0);q.cab=null;const C=q.A.cam;q.A.foto?q.camara(...q.A.foto):q.camara(C[0]*1.33,C[1],C[2]+2,[C[3][0],C[3][1]-.25,C[3][2]]);await mide(80);F.fin=saca();q.fl=1;for(let i=0;i<q.P.length;i++){q.ir(i,0);q.cab=null;q.u=u[i];await mide(40);F.p.push(saca())}return F}"""
# qué tan avanzado se fotografía cada paso (0 = la pieza apenas llega, 1 = ya en su lugar)
AV = {'balanza': [.3, .3, .3, .3, .3, .3, .62, .3, 1], 'arca': [.3, .22, .22, .25, .3, .3, .25, .3, .25, 1],
      'nacimiento': [.3, .25, .25, .25, .3, .3, .3, 1], 'reloj': [.3, .3, .3, .3, .3], 'orbita': [.3, .3, .5, .3, .3], 'teatro': [.3, .25, .25, .3, 1, .7],
      'parroquia': [.3, .3, .3, .3, .3, .3, .3, .3, 1], 'piramide': [.3, .3, .3, .3, .3, .3], 'tiendita': [.3, .3, .3, .3, .3, 1], 'dinos': [.3, .3, .3, .3],
      'granja': [.3, .25, .25, .3, .25, .3, .3, .3, 1, .3, .3, .3, .35],
      'pueblo': [.3, .25, .25, .25, .3, .3, .25, .3, .25, .3, .3, 1, .3, .3, .3],
      'selva': [.3, .25, .25, .3, .25, .3, .3, 1, .3, .3, .3, .25, .3, .3],
      'miguel': [.3, .25, .25, .3, .25, .25, .3, .25, .3, .25, .3, .3], 'francisco': [1, .3, .25, .3, .25, .3, .25, .3, .25, .3],
      'tepeyac': [.3, .25, .25, .3, .25, .25, .3, .25, .3, .25, .25], 'bosco': [.3, .25, .3, .25, .3, .25, .3, .25, .3, .25, .3],
      'jose': [.3, .25, .3, .25, .3, .3, .25, .3, .25, .3], 'isidro': [.3, .3, .25, .3, .25, .25, .3, .25, .3, .25, .25, .35],
      'martin': [.3, .25, .3, .25, .3, .25, .3, .25, .3, .35], 'jorge': [.3, .22, .3, .25, .3, .25, .25, .3, .25, .3, .25],
      'paraiso': [.25, .3, .4, .3, .25, .3, .25, .3, .25, .3], 'babel': [.35, .3, .35, .3, .3, .3, .3, .4, .3, .25, .3, .25, .3, .25],
      'goliat': [.3, .25, .3, .3, .22, .3, .25, .3, .25, .3, .25, .3], 'mar': [.3, .25, .25, .3, .3, .3, .3, .25, .3, .25], 'solar': [.3, .35, .35, .3, .3, .4, .3, .3, .3, .3, .35], 'cena': [.3, .22, .3, .25, .3, .25, .3, .25, .3, .3]}

async def main(cuales):
    async with async_playwright() as pw:
        b = await pw.chromium.launch(args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        g = await b.new_page(viewport={'width': 800, 'height': 900}, device_scale_factor=2)
        await g.route('**/*', lambda r: r.abort() if r.request.url.startswith('http') else r.continue_())
        await g.goto('file://' + R + '/index.html'); await g.wait_for_timeout(900)
        await g.evaluate("S.voice=false;S.fx=false;window.T3Q=1")
        await g.add_script_tag(path=os.path.join(AQ, 'hojas.js'))
        css = open(os.path.join(R, 'src/estilos/fuentes.css')).read() + open(os.path.join(AQ, 'hojas.css')).read()
        for p in cuales:
            F = await g.evaluate(FOTO, [p, AV[p]])
            nombre = await g.evaluate("p=>TALLER[p].pdf", p)
            titulo = await g.evaluate("p=>TALLER[p].n", p)
            for modo, cola in (('color', ''), ('linea', '-para-colorear')):
                h = await g.evaluate("([p,m,F])=>tallerHojas(p,m,F)", [p, modo, F])
                d = await b.new_page()
                await d.set_content(f'<!doctype html><html lang="es-MX"><head><meta charset="utf-8"><title>{titulo} · Taller de cartón</title><style>{css}</style></head><body>{h}</body></html>')
                await d.evaluate("document.fonts.ready"); await d.wait_for_timeout(500)
                sale = os.path.join(R, 'cuadernos', nombre + cola + '.pdf')
                await d.pdf(path=sale, prefer_css_page_size=True, print_background=True, tagged=True)
                await d.close(); print(await g.evaluate("JSON.stringify(window.TCUENTA||'')") if modo == 'linea' else '', os.path.relpath(sale, R), round(os.path.getsize(sale) / 1024), 'KB')
        await b.close()

asyncio.run(main([a for a in sys.argv[1:] if a in AV] or list(AV)))
