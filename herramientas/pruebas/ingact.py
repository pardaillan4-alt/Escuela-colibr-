# ingact.py salida.png archivo — juega las actividades nuevas de inglés en la app de verdad (vista de celular) y las fotografía a medio juego
import os;RAIZ=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
import asyncio,sys,io
from playwright.async_api import async_playwright
from PIL import Image
JUEGA="""async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),g=document.querySelector('.gd'),k=g.className;let m='';
 const q=s=>document.querySelector('.gd').querySelector(s),qa=s=>[...document.querySelector('.gd').querySelectorAll(s)];
 if(/gd-oye/.test(k)){q('.oy-p').click();for(let n=0;n<20;n++){const G=q('.oyg').closest('.gd');const c=qa('.oyc').find(c=>c.dataset.v===G._o[G._n]);if(!c)break;c.click();await w(5)}}
 else if(/gd-arma/.test(k)){for(let v=0;v<20;v++){for(let n=0;n<40;n++){const G=document.querySelector('.gd'),L=gdHead(G.dataset.q.replace(/^arma /,''))[1].split('|').map(igFr),W=L[G._k||0].en.split(/\\s+/),i=q('.arl').children.length;if(i>=W.length)break;const b=qa('.arb .hub').find(x=>!x.hidden&&x.textContent===W[i]);if(!b){m='sin ficha '+W[i];break}b.click()}const s=q('.arn');if(s)s.click();else break}}
 else if(/gd-deletrea/.test(k)){for(let v=0;v<20;v++){for(let n=0;n<40;n++){const o=q('.dll i.on');if(!o)break;const b=qa('.dlb .hub').find(x=>x.textContent===o.dataset.c);if(!b){m='sin letra';break}b.click()}const s=q('.arn');if(s)s.click();else break}}
 else if(/gd-fabrica/.test(k)){const L=igFab(g);for(let i=0;i<L.length;i++){q('.fb-w [data-v="'+i+'"]').click();const O=qa('.fb-op button');if(O.length<3)m+=' pocas opciones: '+L[i][0];const b=O.find(x=>x.textContent===L[i][1]);if(!b){m+=' falta '+L[i][1];break}b.click();await w(8)}}
 else if(/gd-frases/.test(k)){for(let n=0;n<14;n++){q('[data-act="frg"]').click();await w(4)}qa('.frw button').forEach(b=>b.click())}
 else if(/gd-memoria/.test(k)){const C=qa('.mec');for(const c of C)if(!c.classList.contains('ya')){const o=C.find(x=>x!==c&&x.dataset.v===c.dataset.v);c.click();o.click();await w(3)}}
 else if(/gd-oido/.test(k)){for(const r of qa('.odr')){r.querySelector('.odp').click();r.querySelectorAll('.odc')[r._x].click()}}
 else if(/gd-cuento/.test(k)){for(let n=0;n<12;n++){const b=q('.cub [data-v="1"]');if(b.disabled)break;b.click()}q('[data-act="cuo"]').click()}
 else if(/gd-charla/.test(k)){for(const b of qa('[data-act="chp"]')){b.click();await w(120)}q('[data-act="cho"]').click()}
 await w(30);const G=document.querySelector('.gd'),a=G.querySelector('.acm');return[m,a?a.className+' · '+a.innerText.slice(0,80):'',G.scrollWidth>G.clientWidth+1?'ANCHO '+G.scrollWidth+'>'+G.clientWidth:'']}"""
async def m(out,f):
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=await b.new_page(viewport={'width':390,'height':844},has_touch=True);E=[]
    pg.on('pageerror',lambda e:E.append(str(e)[:300]));pg.on('console',lambda c:E.append(c.text[:300]) if c.type=='error' and 'ERR_FAILED' not in c.text else None)
    await pg.route("**/*",lambda r: r.abort() if r.request.url.startswith('http') else r.continue_());await pg.add_init_script('window.T3Q=1')
    await pg.goto('file://'+RAIZ+'/index.html');await pg.wait_for_timeout(800);await pg.evaluate("S.voice=false;S.fx=false");I=[]
    for l in open(f,encoding='utf8'):
      l=l.strip().lstrip('>')
      if not l:continue
      await pg.evaluate("(s)=>{const q=gd(s);if(q.err)console.error(q.err);app(`<article class='lcard fondo' style='--sc:var(--ing);--ss:var(--ing-s)'><div class='fdo'>${q.h}</div></article>`);scrollTo(0,0)}",l);await pg.wait_for_timeout(120)
      I.append(Image.open(io.BytesIO(await pg.locator('.gd').first.screenshot())).convert('RGB'))
      r=await pg.evaluate(JUEGA);print(l[:46],'→',r);await pg.wait_for_timeout(420);I.append(Image.open(io.BytesIO(await pg.locator('.gd').first.screenshot())).convert('RGB'))
    n=min(6,len(I));cols=[0]*n;pos=[]
    for i in I:
      c=cols.index(min(cols));pos.append((c,cols[c]));cols[c]+=i.height+14
    w=max(i.width for i in I)+12;S=Image.new('RGB',(w*n,max(cols)),'#99a')
    for i,(c,y) in zip(I,pos):S.paste(i,(c*w,y))
    S.save(out);print(S.size,'errores',E);await b.close()
asyncio.run(m(sys.argv[1],sys.argv[2]))
