# fondos.py — busca en src/fondo escenas con un fondo o un personaje que no existe
import os;RAIZ=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
import asyncio,glob,re
from playwright.async_api import async_playwright
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page()
    await pg.route("**/*",lambda r: r.abort() if r.request.url.startswith('http') else r.continue_())
    await pg.goto('file://'+RAIZ+'/index.html');await pg.wait_for_timeout(900)
    E=set(await pg.evaluate("Object.keys(ESC)"));P=set(await pg.evaluate("Object.keys(PJ)"));await b.close()
  n=0
  for f in sorted(glob.glob(RAIZ+'/src/fondo/*.txt')):
    for i,l in enumerate(open(f,encoding='utf8'),1):
      k=re.search(r'>(escena|charla|cuento|historia) (.*)',l)
      if not k:continue
      t,a=k.groups();S=[]
      if t=='escena':S=[re.sub(r'^=[^|]*\|\|?','',a)]
      elif t=='charla':
        q=[x for x in a.split('||') if x];S=[q[0].strip()+'|'+q[1]]
      else:
        S=[x.split('::')[0] for x in a.split('||') if '::' in x]
      for s in S:
        q=[x.strip() for x in s.split('|')]
        n+=1
        if q[0] not in E and not re.match(r'^[^a-z]',q[0]):print(f.split('/')[-1],i,'fondo',q[0])
        for x in q[1:]:
          z=re.match(r'^([a-z]{1,2})((?:\.[a-z]+)*)@',x)
          if z and z.group(1) not in P:print(f.split('/')[-1],i,'personaje',z.group(1))
          if z:
            for g in z.group(2).split('.')[1:]:
              if g not in ('normal','saluda','senala','piensa','reza','hinca','arriba','carga','cintura','corre','sentado','feliz','triste','enojo','sorpresa','duda','serio','idea','dormido','der','izq'):print(f.split('/')[-1],i,'gesto',g)
  print('escenas revisadas',n)
asyncio.run(m())
