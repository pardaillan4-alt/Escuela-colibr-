# enes.py escena… — recorre todos los botones y barras de una escena en inglés y enseña los textos que se quedaron sin inglés, los letreros pintados y los botones
import os;RAIZ=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
import asyncio,sys
from playwright.async_api import async_playwright
JS="""async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),el=document.querySelector('.gd-sim'),q=el._t3,T=new Map(),B=new Set();
 const mira=()=>{const t=el.querySelector('.sim-t');if(t){const x=t.innerText.trim();T.set(x,!!t.querySelector('[lang=en],.en,.ing'))}el.querySelectorAll('.sim-c button,.sim-c label,.sim-c .ran-l,.sim-c span').forEach(b=>{if(b.children.length===0||b.tagName==='BUTTON')B.add(b.innerText.trim())})};
 const cua=()=>{try{q.adelanta(.4);q.fijo()}catch(e){}};
 mira();cua();
 for(const r of el.querySelectorAll('.sim-c input')){for(let v=+r.min;v<=+r.max;v+=(+r.step||1)*Math.max(1,Math.round((r.max-r.min)/(+r.step||1)/8))){r.value=v;r.dispatchEvent(new Event('input'));await w(5);mira();cua()}}
 for(let n=0;n<4;n++){const L=[...el.querySelectorAll('.sim-c button')];for(let i=0;i<L.length;i++){const X=[...el.querySelectorAll('.sim-c button')].filter(b=>b.offsetParent);const b=X[i];if(!b)continue;const rep=X.length<=2?14:1;for(let z=0;z<rep;z++){const c=[...el.querySelectorAll('.sim-c button')].filter(b=>b.offsetParent)[i];if(!c)break;c.click();await w(8);mira();cua()}}}
 if(q.toco&&q.L)for(let i=0;i<q.L.length;i++){q.toco(i);mira();cua()}
 for(let n=0;n<10;n++){const L=[...el.querySelectorAll('.sim-c button')].filter(b=>b.offsetParent);if(!L.length)break;L[Math.floor(Math.random()*L.length)].click();await w(8);mira();cua()}
 return[[...T],[...B],[...window.CVS]]}"""
async def m(L):
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=await b.new_page(viewport={'width':390,'height':844});E=[]
    pg.on('pageerror',lambda e:E.append(str(e)[:300]));pg.on('console',lambda c:E.append(c.text[:300]) if c.type=='error' and 'ERR_FAILED' not in c.text else None)
    await pg.route("**/*",lambda r: r.abort() if r.request.url.startswith('http') else r.continue_())
    await pg.add_init_script("window.T3Q=1;window.CVS=new Set();{const P=CanvasRenderingContext2D.prototype,f=P.fillText;P.fillText=function(t,...r){window.CVS.add(String(t));return f.call(this,t,...r)}}")
    await pg.goto('file://'+RAIZ+'/index.html');await pg.wait_for_timeout(800);await pg.evaluate("S.voice=false;S.fx=false")
    for s in L:
      await pg.evaluate("(s)=>{window.CVS.clear();const q=gd('sim tres '+s);if(q.err)console.error(q.err);app(`<article class='lcard fondo' style='--sc:var(--ing);--ss:var(--ing-s)'><div class='fdo'>${q.h}</div></article>`)}",s)
      for _ in range(80):
        await pg.wait_for_timeout(80)
        if await pg.evaluate("!!((document.querySelector('.gd-sim')||{})._t3||{}).vivo"):break
      T,B,C=await pg.evaluate(JS)
      sin=[t for t,e in T if not e]
      print('=====',s,'| textos',len(T),'| sin inglés',len(sin));[print('   ·',t[:150].replace('\n',' ')) for t in sin]
      print('   botones:',' / '.join(sorted(x.replace('\n',' ') for x in B if x)));print('   pintado:',' / '.join(sorted(x for x in C if len(x)>1)))
    print('errores',E);await b.close()
asyncio.run(m(sys.argv[1:]))
