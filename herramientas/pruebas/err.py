import os;RAIZ=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
import asyncio
from playwright.async_api import async_playwright
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=await b.new_page(viewport={'width':390,'height':820});E=[]
    pg.on('pageerror',lambda e:E.append(str(e)[:300]));pg.on('console',lambda m:E.append('C:'+m.text[:200]) if m.type=='error' and 'ERR_' not in m.text else None)
    await pg.route("**/*",lambda r: r.abort() if r.request.url.startswith('http') else r.continue_());await pg.add_init_script('window.T3Q=1')
    await pg.goto('file://'+RAIZ+'/index.html');await pg.wait_for_timeout(1500)
    print('errores',E[:6]);print(await pg.evaluate("typeof gd+' '+Object.keys(GD).length"))
    await pg.screenshot(path='/tmp/home.png');await b.close()
asyncio.run(m())
