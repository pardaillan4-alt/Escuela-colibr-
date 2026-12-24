# Recorre todas las páginas de las lecciones a fondo en un celular simulado y busca: errores, desbordes, gráficos vacíos
import os;RAIZ=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
import asyncio,sys
from playwright.async_api import async_playwright
JS="""async([mats,w])=>{const out=[];S.voice=false;const R=[];let np=0;for(const s of SUBJ){if(mats.length&&!mats.includes(s.id))continue;for(const l of allLessons(s)){if(!FDX[l.id])continue;try{openLesson(l.id)}catch(e){out.push(l.id+' ABRIR '+e.message);continue}
 for(let i=0;i<l.learn.length;i++){LS.page=i;try{learn()}catch(e){out.push(l.id+':'+(i+1)+' '+e.message);continue}np++;
  const c=document.querySelector('.lcard');if(!c){out.push(l.id+':'+(i+1)+' sin tarjeta');continue}const cr=c.getBoundingClientRect();
  if(document.documentElement.scrollWidth>w+1)out.push(l.id+':'+(i+1)+' página más ancha que la pantalla '+document.documentElement.scrollWidth);
  const lim=cr.right-6;for(const e of c.querySelectorAll('.gd *,.fdo p,.fd-voc *')){if(e.closest('svg')||e.tagName==='svg')continue;const r=e.getBoundingClientRect();if(r.width&&r.right>lim+1){out.push(l.id+':'+(i+1)+' se sale '+e.className+' «'+(e.textContent||'').slice(0,28)+'» '+Math.round(r.right-lim));break}
   if(e.children.length===0&&e.scrollWidth>e.clientWidth+2&&e.clientWidth>0&&getComputedStyle(e).display!=='inline'){out.push(l.id+':'+(i+1)+' texto apretado '+(e.className||e.tagName)+' en '+(e.closest('.gd')||e).className+' «'+e.textContent.slice(0,28)+'»');break}}
  for(const e of c.querySelectorAll('.gt b,.gti b,.gth b,.gbt b,.gsi b,.gai b')){if(e.scrollWidth>e.clientWidth+3&&e.clientWidth>0){out.push(l.id+':'+(i+1)+' palabra cortada «'+e.textContent.slice(0,30)+'»');break}}
  for(const k of c.querySelectorAll('.gtc,.gth,.gti,.gsi,.gai,.api,.acb,.gcp>*,.gpi')){const kr=k.getBoundingClientRect();for(const e of k.querySelectorAll('span,b,em,i')){if(e.closest('.gm'))continue;const R=document.createRange();R.selectNodeContents(e);const q=R.getBoundingClientRect();if(q.width&&(q.right>kr.right+1.5||q.left<kr.left-1.5)){out.push(l.id+':'+(i+1)+' cortado en '+k.className+' «'+e.textContent.slice(0,30)+'» '+Math.round(q.right-kr.right));break}}}
  for(const v of c.querySelectorAll('.gd svg[viewBox],.fdo svg[viewBox]')){if(v.closest('.sim')||v.closest('.gm')||v.parentElement.closest('svg'))continue;const T=[...v.querySelectorAll('text')].filter(e=>e.textContent.trim()&&!e.closest('[transform*="rotate"]')&&e.getAttribute('opacity')!=='0').map(e=>[e.textContent.trim(),e.getBoundingClientRect()]).filter(q=>q[1].width);let hit=0;for(let a=0;a<T.length&&!hit;a++)for(let b=a+1;b<T.length;b++){if(T[a][0]===T[b][0])continue;const p=T[a][1],q=T[b][1],ox=Math.min(p.right,q.right)-Math.max(p.left,q.left),oy=Math.min(p.bottom,q.bottom)-Math.max(p.top,q.top);if(ox>1.5&&oy>Math.min(p.height,q.height)*.42||ox>-2.5&&ox<=1.5&&oy>Math.min(p.height,q.height)*.7&&T[a][0].length>2&&T[b][0].length>2){out.push(l.id+':'+(i+1)+' letras encimadas «'+T[a][0].slice(0,18)+'» «'+T[b][0].slice(0,18)+'» '+(v.closest('.gd')||v).getAttribute('class'));hit=1;break}}}
  {const w=document.createTreeWalker(c,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(/\\|/.test(n.nodeValue)&&!/\\d ?\\| ?\\d/.test(n.nodeValue)){out.push(l.id+':'+(i+1)+' barra suelta «'+n.nodeValue.slice(0,40)+'»');break}}}
  for(const g of c.querySelectorAll('.fdo')){if(!g.innerHTML.trim())out.push(l.id+':'+(i+1)+' vacía')}}
 await new Promise(r=>setTimeout(r,0))}}return[np,out]}"""
async def m(mats,w):
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=await b.new_page(viewport={'width':w,'height':820});E=[]
    pg.on('pageerror',lambda e:E.append(str(e)[:300]));pg.on('console',lambda m:E.append('C:'+m.text[:260]) if m.type=='error' and 'ERR_' not in m.text and 'Failed to load' not in m.text else None)
    await pg.route("**/*",lambda r: r.abort() if r.request.url.startswith('http') else r.continue_());await pg.add_init_script('window.T3Q=1')
    await pg.goto('file://'+RAIZ+'/index.html');await pg.wait_for_timeout(900)
    n,o=await pg.evaluate(JS,[mats,w]);print('páginas',n,'avisos',len(o));print('\n'.join(o[:120]));print('errores',E[:8]);await b.close()
a=sys.argv[1:];w=390
if a and a[0].isdigit():w=int(a.pop(0))
asyncio.run(m(a,w))
