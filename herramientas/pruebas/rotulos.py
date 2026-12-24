# rotulos.py [-v] — revisa las escenas con rótulos: que no se encimen entre sí, ni con los globos, ni tapen caras
import os;RAIZ=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
import asyncio,glob,re,sys,collections
from playwright.async_api import async_playwright
JS="""(S)=>{const out=[];for(const[id,e]of S){let h;try{h=GD.escena(e).h}catch(x){out.push([id,'ERROR '+x.message,e]);continue}const d=document.createElement('div');d.innerHTML=h;const R=q=>[...d.querySelectorAll(q)].map(r=>['x','y','width','height'].map(a=>+r.getAttribute(a))),A=R('rect.es-lb'),B=R('.esp rect'),M=[];
 const gy=(ESC[e.split('|')[0].trim()]||ESC.liso)('zz')[2],F=[];e.split('|').slice(1).forEach(q=>{const m=q.trim().match(/^([a-z]{1,2})((?:\\.[a-z]+)*)@(-?[\\d.]+)(?:,([\\d.]+))?(?:,(-?[\\d.]+))?/);if(!m||!PJ[m[1]]||PJ[m[1]].luz)return;const P1=PJ[m[1]],k=+(m[4]||(P1.b?58:P1.k?98:128))/(P1.k?PJH.k:PJH.a),dy=/hinca/.test(m[2])?(P1.k?15:32):/sentado/.test(m[2])?(P1.k?11:30):0;F.push([m[3]*3.6,gy-(+(m[5]||0))+((P1.k?-95:-147)+dy)*k,k,m[1]])});
 const ov=(p,q,t)=>{const ox=Math.min(p[0]+p[2],q[0]+q[2])-Math.max(p[0],q[0]),oy=Math.min(p[1]+p[3],q[1]+q[3])-Math.max(p[1],q[1]);return ox>t&&oy>t?Math.round(ox)+'x'+Math.round(oy):''};
 A.forEach((p,i)=>{A.slice(i+1).forEach(q=>{const o=ov(p,q,1);if(o)M.push('rótulos '+o)});B.forEach(q=>{const o=ov(p,q,2);if(o)M.push('rótulo y globo '+o)});F.forEach(([x,y,k,n])=>{const o=ov(p,[x-11*k,y-5*k,22*k,18*k],2);if(o)M.push('rótulo tapa a '+n+' '+o)});if(p[0]<0||p[0]+p[2]>360||p[1]<0||p[1]+p[3]>200)M.push('rótulo fuera')});
 if(M.length)out.push([id,M.join(' · '),e])}return out}"""
async def m():
  L=[]
  for f in sorted(glob.glob(RAIZ+'/src/fondo/*.txt')):
    b=f.split('/')[-1][:-4]
    for i,l in enumerate(open(f,encoding='utf8'),1):
      k=re.search(r'>(escena|charla|cuento|historia) (.*)',l)
      if not k:continue
      t,a=k.groups();a=re.sub(r'\[\[|\]\]|\*\*','',a);w=f'{b}:{i}:{t}'
      if t=='escena':P=[a]
      elif t=='charla':P=['|'.join(a.split('||')[:2])]
      else:P=[q.split('::')[0].strip() for q in a.split('||') if '::' in q]
      for q in P:
        if re.search(r'@[^|"]*=[^|"]',q):L.append([w,q])
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page()
    await pg.route("**/*",lambda r: r.abort() if r.request.url.startswith('http') else r.continue_())
    await pg.goto('file://'+RAIZ+'/index.html');await pg.wait_for_timeout(900)
    O=await pg.evaluate(JS,L);await b.close()
  C=collections.Counter()
  for o in O:
    for z in o[1].split(' · '):C[re.sub(r' (\d+x\d+|a .*)$','',z)]+=1
  print('escenas con rótulo',len(L),'con problema',len(O),dict(C))
  if '-v' in sys.argv:
    for o in O[:400]:print(o[0],'|',o[1],'|',o[2][:170])
asyncio.run(m())
