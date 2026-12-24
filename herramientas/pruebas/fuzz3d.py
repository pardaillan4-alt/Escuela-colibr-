# fuzz3d.py [n toques] escena1 escena2 … — toca botones, barras y el dibujo al azar y avanza la animación; avisa si algo truena, si se queda trabado o si el texto se sale
import os;RAIZ=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
import asyncio,sys,random,glob,re
from playwright.async_api import async_playwright
A=sys.argv[1:];N=30
if A and A[0].isdigit():N=int(A[0]);A=A[1:]
if not A:
    S=set()
    for f in glob.glob(RAIZ+'/src/fondo/*.txt'):S|=set(m.group(1).strip() for m in re.finditer(r'^>sim tres (.+)$',open(f,encoding='utf8').read(),re.M))
    A=sorted(S)
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=await b.new_page(viewport={'width':360,'height':760},has_touch=True);E=[]
    pg.on('pageerror',lambda e:E.append(str(e)[:300]));pg.on('console',lambda c:E.append(c.text[:300]) if c.type=='error' and 'ERR_FAILED' not in c.text else None)
    await pg.route("**/*",lambda r: r.abort() if r.request.url.startswith('http') else r.continue_())
    await pg.goto('file://'+RAIZ+'/index.html');await pg.wait_for_timeout(700)
    await pg.evaluate("window.T3Q=1;S.voice=false;S.fx=false;window._w=SND.win;window._wn=0;SND.win=()=>{_wn++}")
    mal=0
    for s in A:
      E.clear()
      await pg.evaluate("(s)=>{_wn=0;const q=gd('sim tres '+s);app(`<article class='lcard fondo' style='--sc:var(--mat);--ss:var(--mat-s)'><div class='fdo'>${q.h}</div></article>`);scrollTo(0,0)}",s)
      for _ in range(80):
        await pg.wait_for_timeout(60)
        if await pg.evaluate("!!(document.querySelector('.gd-sim')._t3||{}).vivo"):break
      r=await pg.evaluate("""async N=>{const el=document.querySelector('.gd-sim'),q=el._t3,W=ms=>new Promise(r=>setTimeout(r,ms));if(!q||!q.vivo)return{e:'no se armó'};let tx=new Set(),des=0,vac=0;for(let i=0;i<N;i++){const B=[...el.querySelectorAll('.sim-c button')].filter(b=>b.offsetParent),R=[...el.querySelectorAll('.sim-c input')];const z=Math.random();if(R.length&&z<.25){const r=R[Math.random()*R.length|0];r.value=+r.min+Math.random()*(r.max-r.min);r.dispatchEvent(new Event('input',{bubbles:true}));r.dispatchEvent(new Event('change',{bubbles:true}))}else if(z<.86&&B.length)B[Math.random()*B.length|0].click();else{const c=el.querySelector('canvas'),b=c.getBoundingClientRect(),x=b.left+b.width*(.1+.8*Math.random()),y=b.top+b.height*(.15+.7*Math.random());for(const t of['pointerdown','pointerup'])c.dispatchEvent(new PointerEvent(t,{clientX:x,clientY:y,pointerId:1,bubbles:true}))}q.adelanta(Math.random()<.3?.2:2.6);if(i%5===0)await W(8);const t=el.querySelector('.sim-t').innerText.trim();if(!t)vac++;tx.add(t);if(/undefined|NaN|null|\\[object/.test(t))return{e:'texto raro: '+t}}q.fijo();await W(30);const c=el.querySelector('.sim-c');if(el.scrollWidth>el.clientWidth+1||c&&c.scrollWidth>c.clientWidth+1)des=1;for(const b of el.querySelectorAll('.sim-c button'))if(b.scrollWidth>b.clientWidth+2)des=2;return{n:tx.size,des,vac,g:_wn,k:el.querySelectorAll('.sim-c button').length}}""",N)
      ma=E or r.get('e') or r.get('des') or r.get('vac',0)>2 or (r.get('n',9)<3 and r.get('k',0)>0)
      if ma:mal+=1
      print(('✗ ' if ma else '· ')+s,r,list(dict.fromkeys(E))[:3] if E else '')
    print('escenas',len(A),'con problema',mal);await b.close()
asyncio.run(m())
