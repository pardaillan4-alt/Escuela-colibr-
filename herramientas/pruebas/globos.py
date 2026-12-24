# globos.py [-v] — revisa todas las escenas con globos (escena, charla, cuento, historia) y avisa si un globo le tapa la cara a alguien o si dos globos se enciman
import os;RAIZ=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
import asyncio,glob,re,sys,collections
from playwright.async_api import async_playwright
JS="""(S)=>{const out=[];const cara=(e)=>{const P=e.split('|').map(x=>x.trim()).filter(Boolean),gy=(ESC[P[0]]||ESC.liso)('zz')[2],F=[];P.slice(1).forEach(q=>{const m=q.match(/^(\\S+?)@(-?[\\d.]+)(?:,([\\d.]+))?(?:,(-?[\\d.]+))?(?:=([^"]*))?(?:"([\\s\\S]*)")?$/);if(!m)return;const pm=m[1].match(/^([a-z]{1,2})(?:\\.([a-z]+))?(?:\\.([a-z]+))?$/);if(!pm||!PJ[pm[1]]||PJ[pm[1]].luz)return;const P1=PJ[pm[1]],b=P1.k?PJH.k:PJH.a,H=+(m[3]||(P1.b?58:P1.k?98:128)),k=H/b,y=gy-(+(m[4]||0)),po=pm[2]&&PJPOSE[pm[2]]?pm[2]:pm[3]&&PJPOSE[pm[3]]?pm[3]:'',dy=po==='hinca'?(P1.k?15:32):po==='sentado'?(P1.k?11:30):0;F.push([m[2]*3.6,y+((P1.k?-95:-147)+dy)*k,k,pm[1],!!m[6]])});return F};
for(const[id,e]of S){let h;try{h=GD.escena(e).h}catch(x){out.push([id,'ERROR '+x.message]);continue}const d=document.createElement('div');d.innerHTML=h;const B=[...d.querySelectorAll('.esp rect')].map(r=>['x','y','width','height'].map(a=>+r.getAttribute(a)));if(!B.length)continue;const F=cara(e);const M=[];
 B.forEach(([x,y,w,hh],i)=>{F.forEach(([fx,fy,k,n])=>{const ox=Math.min(x+w,fx+11*k)-Math.max(x,fx-11*k),oy=Math.min(y+hh,fy+13*k)-Math.max(y,fy-5*k);if(ox>1.5&&oy>1.5)M.push('tapa a '+n+' '+Math.round(ox)+'x'+Math.round(oy))});B.slice(i+1).forEach(q=>{const ox=Math.min(x+w,q[0]+q[2])-Math.max(x,q[0]),oy=Math.min(y+hh,q[1]+q[3])-Math.max(y,q[1]);if(ox>2&&oy>2)M.push('globos encimados')});if(x<0||y<0||x+w>360||y+hh>200)M.push('globo fuera')});
 if(M.length)out.push([id,M.join(' · '),e])}return out}"""
async def m():
  L=[];n=0
  for f in sorted(glob.glob(RAIZ+'/src/fondo/*.txt')):
    b=f.split('/')[-1][:-4]
    for i,l in enumerate(open(f,encoding='utf8'),1):
      k=re.search(r'>(escena|charla|cuento|historia) (.*)',l)
      if not k:continue
      t,a=k.groups();a=re.sub(r'\[\[|\]\]|\*\*','',a);w=f'{b}:{i}:{t}'
      if t=='escena':
        if '"' in a:L.append([w,a])
      elif t=='charla':
        P=[x.strip() for x in a.split('||')];bg=P[0];el=[x.strip() for x in P[1].split('|')]
        for q in P[2:]:
          z=re.match(r'^([a-z]{1,2})((?:\.[a-z]+)*):\s*(.*)$',q)
          if not z:continue
          en=z.group(3);en=en[:en.rfind('=')].strip() if '=' in en else en
          E=[]
          for e in el:
            y=re.match(r'^([a-z]{1,2})((?:\.[a-z]+)*)@(.*)$',e)
            E.append(f'{y.group(1)}{z.group(2) or y.group(2)}@{y.group(3)}"{en.replace(chr(34),chr(39))}"' if y and y.group(1)==z.group(1) else e)
          L.append([w+' '+en[:26],'|'.join([bg]+E)])
      else:
        for q in a.split('||'):
          if '::' in q:
            e=q.split('::')[0].strip()
            if '"' in e:L.append([w,e])
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page()
    await pg.route("**/*",lambda r: r.abort() if r.request.url.startswith('http') else r.continue_())
    await pg.goto('file://'+RAIZ+'/index.html');await pg.wait_for_timeout(900)
    O=await pg.evaluate(JS,L);await b.close()
  C=collections.Counter()
  for o in O:
    for z in o[1].split(' · '):C[re.sub(r' .*','',z) if z.startswith('tapa') else z]+=1
  print('escenas con globo',len(L),'con problema',len(O),dict(C))
  if '-v' in sys.argv:
    for o in O[:400]:print(o[0],'|',o[1],'|',(o[2] if len(o)>2 else '')[:150])
asyncio.run(m())
