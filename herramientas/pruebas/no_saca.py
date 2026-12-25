#!/usr/bin/env python3
"""Comprueba que la sincronización no saque al niño de la pantalla que está viendo.  Uso: python3 herramientas/pruebas/no_saca.py"""
import asyncio, os
from playwright.async_api import async_playwright
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
async def main():
    async with async_playwright() as pw:
        b = await pw.chromium.launch(args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
        g = await b.new_page(viewport={'width': 390, 'height': 844}, has_touch=True); E = []
        g.on('pageerror', lambda e: E.append(str(e)[:200]))
        await g.route('**/*', lambda r: r.abort() if r.request.url.startswith('http') else r.continue_())
        await g.goto('file://' + R + '/index.html'); await g.wait_for_timeout(800)
        r = await g.evaluate("""async()=>{S.voice=false;const o=[],t=()=>document.querySelector('#app').innerText.slice(0,90).replace(/\\s+/g,' ');
          for(const [a,v] of [['taller'],['tallo','balanza'],['tallo','arca'],['lab'],['labo','0:0'],['gal','mat']]){home();ACT[a](v);await new Promise(r=>setTimeout(r,300));const x=t();syncRefresh();await new Promise(r=>setTimeout(r,300));syncRefresh();o.push([a+' '+(v||''),x===t(),x])}
          home();const h=document.querySelector('#app').firstElementChild;syncRefresh();o.push(['home se refresca',h!==document.querySelector('#app').firstElementChild,'']);return o}""")
        for x in r: print('bien' if x[1] else 'MAL ', x[0], '·', x[2])
        # toques de verdad: Inicio → Entrar → abrir proyecto → quedarse
        await g.evaluate("home()"); await g.locator('[data-act=taller]').first.click(); await g.locator('[data-act=tallo]').first.click(); await g.wait_for_timeout(6000); await g.evaluate("syncRefresh()")
        print('bien' if await g.locator('.tll-v').count() else 'MAL ', 'con toques'); print('errores', E); await b.close()
asyncio.run(main())
