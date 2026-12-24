# tres.py salida.png [ancho] "nombre [op] @p:2;r:0=50;b:1;g:30,20,12;w:200" …  — fotografía dibujos 3D con el movimiento detenido (solo se pintan los cuadros que se ven)
# p:n elige la parte n · r:i=v mueve la barra i · b:n botón n de los controles · g:giro,altura,distancia · t:seg adelanta la animación
import os;RAIZ=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
import asyncio,io,sys,time
from playwright.async_api import async_playwright
from PIL import Image
async def m(out,L):
  an=390
  if L and L[0].isdigit(): an=int(L[0]);L=L[1:]
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=await b.new_page(viewport={'width':an,'height':844},has_touch=True,device_scale_factor=1.5);E=[]
    pg.on('pageerror',lambda e:E.append(str(e)[:400]));pg.on('console',lambda c:E.append(c.text[:400]) if c.type in('error','warning') and 'ERR_FAILED' not in c.text and 'GPU stall' not in c.text else None)
    await pg.route("**/*",lambda r: r.abort() if r.request.url.startswith('http') else r.continue_())
    await pg.goto('file://'+RAIZ+'/index.html');await pg.wait_for_timeout(700);I=[]
    await pg.evaluate("window.T3Q=1;S.voice=false;S.fx=false")
    import os
    if os.path.exists(out): os.remove(out)
    for q in L:
     try:
      s,_,acc=q.partition(' @');t0=time.time();n0=len(E)
      await pg.evaluate("(s)=>{const q=gd('sim tres '+s);app(`<article class='lcard fondo' style='--sc:var(--mat);--ss:var(--mat-s)'><div class='fdo'>${q.h}</div></article>`);scrollTo(0,0)}",s)
      for _ in range(80):
        await pg.wait_for_timeout(100)
        if await pg.evaluate("!!(document.querySelector('.gd-sim')._t3||{}).vivo"): break
      n=await pg.evaluate("()=>{const q=document.querySelector('.gd-sim')._t3;let n=0,m=0;q.esc&&q.esc.traverse(o=>{if(o.isMesh){m++;const g=o.geometry;n+=(g.index?g.index.count:g.attributes.position.count)/3}});return [Math.round(n),m]}")
      for a in [x for x in acc.split(';') if x]:
        k,_,v=a.partition(':')
        if k=='p': await pg.evaluate("i=>{document.querySelector('.gd-sim')._t3.elige(i)}",int(v))
        elif k=='b':
          try: await pg.locator('.sim-c button').nth(int(v)).click(timeout=2500)
          except Exception as e: print('  !! no se pudo tocar el botón',v,'en',s,'| botones:',await pg.evaluate("[...document.querySelectorAll('.sim-c button')].map(b=>b.textContent).join(' · ')"))
        elif k=='r':
          i,x=v.split('=');await pg.evaluate("([i,x])=>{const e=document.querySelectorAll('.sim-c input')[i];e.value=x;e.dispatchEvent(new Event('input'))}",[int(i),x])
        elif k=='g':
          z=[float(t) for t in v.split(',')]+[None]*3;await pg.evaluate("([g,a,r])=>document.querySelector('.gd-sim')._t3.camara(r,g,a)",z[:3])
        elif k=='t': await pg.evaluate("s=>document.querySelector('.gd-sim')._t3.adelanta(s)",float(v))
        elif k=='w': await pg.wait_for_timeout(int(v))
      await pg.evaluate("document.querySelector('.gd-sim')._t3.fijo()");await pg.wait_for_timeout(350);await pg.evaluate("document.querySelector('.gd-sim')._t3.fijo()")
      try: I.append(Image.open(io.BytesIO(await pg.locator('.sim-s').first.screenshot(timeout=9000))).convert('RGB'))
      except Exception as x: print('FALLA',q,E[-2:],str(x)[:200])
      print(s,n,round(time.time()-t0,1),'s')
     except Exception as x: print('!! FALLA',q,'|',E[n0:][:2],'|',str(x).split(chr(10))[0][:160])
    n=min(4,len(I)) or 1;cols=[0]*n;pos=[]
    for i in I:
      c=cols.index(min(cols));pos.append((c,cols[c]));cols[c]+=i.height+16
    w=max(i.width for i in I)+12;S=Image.new('RGB',(w*n,max(cols)),'#99a')
    for i,(c,y) in zip(I,pos):S.paste(i,(c*w,y))
    S.save(out);print(S.size,E[:6]);await b.close()
asyncio.run(m(sys.argv[1],sys.argv[2:]))
