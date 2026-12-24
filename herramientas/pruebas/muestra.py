# muestra.py salida.png [oscuro] [ancho] archivo — hoja de contacto con un gráfico por renglón (en modo claro u oscuro)
import os;RAIZ=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
import asyncio,sys,io
from playwright.async_api import async_playwright
from PIL import Image
a=sys.argv[1:];out=a.pop(0);osc='oscuro' in a
if osc:a.remove('oscuro')
W=390
if a and a[0].isdigit():W=int(a.pop(0))
L=[l.rstrip('\n') for l in open(a[0],encoding='utf8') if l.strip()]
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);cx=await b.new_context(viewport={'width':W,'height':844},device_scale_factor=1,color_scheme='dark' if osc else 'light');pg=await cx.new_page();E=[]
    pg.on('pageerror',lambda e:E.append(str(e)[:200]))
    await pg.route("**/*",lambda r: r.abort() if r.request.url.startswith('http') else r.continue_())
    await pg.goto('file://'+RAIZ+'/index.html');await pg.wait_for_timeout(700)
    await pg.evaluate("window.T3Q=1;S.voice=false;S.fx=false");I=[]
    for l in L:
      l=l.lstrip('>')
      await pg.evaluate("(s)=>{const q=gd(s);app(`<article class='lcard fondo' style='--sc:var(--mat);--ss:var(--mat-s)'><div class='fdo'>${q.h}</div></article>`);scrollTo(0,0)}",l);await pg.wait_for_timeout(1500 if l.startswith(('escena','cuento','charla','sim')) else 260)
      I.append(Image.open(io.BytesIO(await pg.locator('.lcard').first.screenshot())).convert('RGB'))
    await b.close()
  nc=5;cols=[[] for _ in range(nc)];H=[0]*nc
  for i in I:
    if i.height>900:i=i.crop((0,0,i.width,900))
    k=H.index(min(H));cols[k].append((i,H[k]));H[k]+=i.height+8
  w=max(i.width for i in I);im=Image.new('RGB',(nc*(w+8),max(H)),(120,120,130))
  for k,c in enumerate(cols):
    for i,y in c:im.paste(i,(k*(w+8),y))
  im.save(out);print(im.size,len(I),E[:5])
asyncio.run(m())
