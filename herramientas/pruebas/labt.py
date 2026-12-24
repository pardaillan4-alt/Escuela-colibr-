# labt.py "patrón" — abre todas las entradas del Laboratorio cuyos apartados casen con el patrón y avisa si alguna no se arma
import os;RAIZ=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
import asyncio,sys
from playwright.async_api import async_playwright
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=await b.new_page(viewport={'width':360,'height':760},has_touch=True,device_scale_factor=1);E=[]
    pg.on('pageerror',lambda e:E.append(str(e)[:200]))
    await pg.route("**/*",lambda r: r.abort() if r.request.url.startswith('http') else r.continue_())
    await pg.goto('file://'+RAIZ+'/index.html');await pg.wait_for_timeout(700)
    await pg.evaluate("window.T3Q=1;S.voice=false;S.fx=false")
    r=await pg.evaluate("""async(PAT)=>{const out=[];for(let i=0;i<LABS.length;i++){const g=LABS[i];if(!new RegExp(PAT).test(g[0]))continue;for(let j=0;j<g[2].length;j++){try{labOpen(i+':'+j);await new Promise(r=>setTimeout(r,60));for(let k=0;k<40&&!((document.querySelector('.gd-sim')||{})._t3||{}).vivo;k++)await new Promise(r=>setTimeout(r,50));const q=(document.querySelector('.gd-sim')||{})._t3;if(!q||!q.vivo)out.push(g[2][j][0]+': no se armó')}catch(e){out.push(g[2][j][0]+': '+e.message)}}}return out}""",sys.argv[1] if len(sys.argv)>1 else ".")
    print(r,E[:5]);await pg.evaluate("labView()");await pg.wait_for_timeout(300)
    print(await pg.evaluate("[...document.images].filter(i=>i.complete&&!i.naturalWidth).length"),await pg.evaluate("document.body.innerText.match(/[\\u{1F300}-\\u{1FAFF}]/gu)"))
    await pg.screenshot(path='/tmp/lab.png');await b.close()
asyncio.run(m())
