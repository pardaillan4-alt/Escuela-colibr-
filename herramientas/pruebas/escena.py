# escena.py salida.png "fondo|…" "charla …" … — fotografía escenas (o cualquier gráfico, si la línea empieza con el nombre del gráfico) en la app
import os;RAIZ=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
import asyncio,sys
from playwright.async_api import async_playwright
async def m(o,S):
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=1.6);E=[]
    pg.on('pageerror',lambda e:E.append(str(e)[:200]))
    await pg.route("**/*",lambda r: r.abort() if r.request.url.startswith('http') else r.continue_())
    await pg.goto('file://'+RAIZ+'/index.html');await pg.wait_for_timeout(700)
    await pg.evaluate("S.voice=false;S.fx=false")
    await pg.evaluate("(S)=>{app(`<article class='lcard'>`+S.map(e=>{const n=e.split(' ')[0];return gd(GD[n]?e:'escena '+e).h}).join('')+`</article>`);document.querySelectorAll('nav,.tabbar,header').forEach(x=>x.style.display='none')}",S)
    await pg.wait_for_timeout(2600);L=await pg.query_selector_all('.lcard > *');from PIL import Image;import io
    I=[Image.open(io.BytesIO(await x.screenshot())).convert('RGB') for x in L];await b.close()
  c=2 if len(I)>1 else 1;w=max(i.width for i in I);rows=[I[k:k+c] for k in range(0,len(I),c)];H=sum(max(i.height for i in r)+8 for r in rows)
  im=Image.new('RGB',(w*c+8,H),(150,150,165));y=0
  for r in rows:
    for k,i in enumerate(r):im.paste(i,(k*(w+8),y))
    y+=max(i.height for i in r)+8
  im.save(o);print(im.size,E)
asyncio.run(m(sys.argv[1],sys.argv[2:]))
