# collage.py salida.jpg columnas "Rótulo|escena [op] @b:1;t:2" … — hoja de fotos 3D con rótulo
import os;RAIZ=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
import asyncio,io,sys
from playwright.async_api import async_playwright
from PIL import Image,ImageDraw,ImageFont
async def m(out,nc,L):
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=1.5)
    await pg.route("**/*",lambda r: r.abort() if r.request.url.startswith('http') else r.continue_())
    await pg.goto('file://'+RAIZ+'/index.html');await pg.wait_for_timeout(700);I=[]
    await pg.evaluate("window.T3Q=1;S.voice=false;S.fx=false")
    for q in L:
      ro,_,q=q.partition('|');s,_,acc=q.partition(' @')
      await pg.evaluate("(s)=>{const q=gd('sim tres '+s);app(`<article class='lcard fondo' style='--sc:var(--mat);--ss:var(--mat-s)'><div class='fdo'>${q.h}</div></article>`);scrollTo(0,0)}",s)
      for _ in range(80):
        await pg.wait_for_timeout(80)
        if await pg.evaluate("!!(document.querySelector('.gd-sim')._t3||{}).vivo"):break
      for a in [x for x in acc.split(';') if x]:
        k,_,v=a.partition(':')
        if k=='b':await pg.locator('.sim-c button:visible').nth(int(v)).click(timeout=2500)
        elif k=='p':await pg.evaluate("i=>{document.querySelector('.gd-sim')._t3.elige(i)}",int(v))
        elif k=='t':await pg.evaluate("s=>document.querySelector('.gd-sim')._t3.adelanta(s)",float(v))
        elif k=='r':
          i,x=v.split('=');await pg.evaluate("([i,x])=>{const e=document.querySelectorAll('.sim-c input')[i];e.value=x;e.dispatchEvent(new Event('input'))}",[int(i),x])
        elif k=='j':await pg.evaluate("c=>{const q=document.querySelector('.gd-sim')._t3;(0,eval)('(q=>{'+c+'})')(q)}",v)
      await pg.evaluate("()=>document.querySelector('.gd-sim')._t3.fijo()");await pg.wait_for_timeout(60)
      I.append((ro,Image.open(io.BytesIO(await pg.locator('.sim-s canvas').screenshot())).convert('RGB')))
    await b.close()
  w=440;h=430;g=18;F=ImageFont.truetype(next(iter(__import__('glob').glob(RAIZ+'/herramientas/pruebas/*.ttf')+__import__('glob').glob('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'))),23)
  R=(len(I)+nc-1)//nc;S=Image.new('RGB',(nc*w+(nc+1)*g,R*(h+44)+g),'#ffffff');d=ImageDraw.Draw(S)
  for i,(ro,im) in enumerate(I):
    x=g+(i%nc)*(w+g);y=g+(i//nc)*(h+44);k=max(w/im.width,h/im.height);im=im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS);a=(im.width-w)//2;c=(im.height-h)//2;im=im.crop((a,c,a+w,c+h))
    M=Image.new('L',(w,h),0);ImageDraw.Draw(M).rounded_rectangle((0,0,w,h),26,fill=255);S.paste(im,(x,y),M);t=d.textlength(ro,font=F);d.text((x+(w-t)/2,y+h+6),ro,font=F,fill='#1b2a49')
  S.save(out,quality=88);print(S.size)
asyncio.run(m(sys.argv[1],int(sys.argv[2]),sys.argv[3:]))
