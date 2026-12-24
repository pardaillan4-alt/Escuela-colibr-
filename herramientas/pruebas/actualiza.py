# actualiza.py — prueba cómo se actualiza la app instalada: primera visita, versión nueva, red lenta y sin conexión
import os;RAIZ=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
import asyncio,re,hashlib,time,threading,http.server,socketserver
from playwright.async_api import async_playwright
IDX=open(RAIZ+'/index.html',encoding='utf8').read();SW=open(RAIZ+'/sw.js',encoding='utf8').read();N0=int(re.search(r'colibri-v(\d+)',SW).group(1))
E={'v':N0,'tarda':0,'viva':True,'pedidos':[]}
def archivo(p):
  if p in('/app/','/app/index.html'):return re.sub(r'const APP_V=\d+',f"const APP_V={E['v']}",IDX,count=1).encode(),'text/html; charset=utf-8'
  if p=='/app/sw.js':return SW.replace(f'colibri-v{N0}',f"colibri-v{E['v']}").encode(),'text/javascript'
  f=RAIZ+p[4:]
  return (open(f,'rb').read(),'image/png' if f.endswith('png') else 'application/json') if p.startswith('/app/') and os.path.isfile(f) else (None,None)
class H(http.server.BaseHTTPRequestHandler):
  protocol_version='HTTP/1.1'
  def log_message(s,*a):pass
  def do_GET(s):
    p=s.path.split('?')[0]
    if not E['viva']:s.connection.close();return
    b,t=archivo(p)
    if b is None:s.send_response(404);s.send_header('Content-Length','0');s.end_headers();return
    if p in('/app/','/app/index.html') and E['tarda']:time.sleep(E['tarda'])
    et='"'+hashlib.md5(b).hexdigest()+'"';igual=s.headers.get('If-None-Match')==et;E['pedidos'].append((p,304 if igual else 200))
    s.send_response(304 if igual else 200);s.send_header('ETag',et);s.send_header('Cache-Control','max-age=600')
    if igual:s.end_headers();return
    s.send_header('Content-Type',t);s.send_header('Content-Length',str(len(b)));s.end_headers()
    try:s.wfile.write(b)
    except Exception:pass
class S(socketserver.ThreadingMixIn,http.server.HTTPServer):daemon_threads=True
async def m():
  sv=S(('127.0.0.1',0),H);threading.Thread(target=sv.serve_forever,daemon=True).start();U=f'http://localhost:{sv.server_port}/app/'
  async with async_playwright() as p:
    b=await p.chromium.launch();cx=await b.new_context(viewport={'width':390,'height':844});ER=[];mal=[]
    def ve(n,ok,x=''):
      print(('✓ ' if ok else '✗ ')+n,x)
      if not ok:mal.append(n)
    async def abre():
      pg=await cx.new_page();pg.on('pageerror',lambda e:ER.append(str(e)[:200]));t=time.time();await pg.goto(U,wait_until='commit',timeout=60000)
      await pg.wait_for_function("()=>typeof APP_V==='number'&&document.querySelector('#app')&&document.querySelector('#app').children.length>0",timeout=60000);return pg,round(time.time()-t,1)
    vers=lambda pg:pg.evaluate("APP_V");aviso=lambda pg:pg.evaluate("!!document.getElementById('apv')")
    pg,t=await abre();await pg.evaluate("navigator.serviceWorker.ready.then(()=>1)");await pg.wait_for_timeout(1500)
    ve('primera visita: abre y queda guardada, sin aviso',await vers(pg)==N0 and not await aviso(pg),f'{t} s · guardado: {await pg.evaluate("caches.keys()")}');await pg.close()
    pg,t=await abre();await pg.wait_for_timeout(800);ve('segunda visita: igual, sin bajar otra vez',await vers(pg)==N0 and E['pedidos'][-2:].count(('/app/',304))+E['pedidos'][-3:].count(('/app/',304))>0,f'{t} s {E["pedidos"][-3:]}');await pg.close()
    E['v']=N0+1;pg,t=await abre();await pg.wait_for_timeout(3000);ve('versión nueva con buena red: sale de una vez, sin aviso',await vers(pg)==N0+1 and not await aviso(pg),f'{t} s')
    E['v']=N0+2;await pg.evaluate("parents()");txt=await pg.evaluate("document.querySelector('#apvp').innerText");await pg.evaluate("ACT.apvbus()");await pg.wait_for_timeout(5000)
    ve('Zona de papás: buscar versión nueva',str(N0+2) in await pg.evaluate("document.querySelector('#apvm').innerText"),await pg.evaluate("document.querySelector('#apvm').innerText"));ve('el aviso sale en la Zona de papás',await aviso(pg));print('  panel:',txt.replace('\n',' · ')[:120])
    await pg.screenshot(path='/tmp/aviso.png')
    async with pg.expect_navigation(timeout=60000):await pg.evaluate("setTimeout(ACT.apvya,50)")
    await pg.wait_for_function("()=>typeof APP_V==='number'",timeout=60000);ve('al tocar «Abrirla» queda la nueva',await vers(pg)==N0+2);await pg.close()
    E['v']=N0+3;E['tarda']=9;pg,t=await abre();v=await vers(pg);ve('red lenta: a los 4 segundos abre la guardada',v==N0+2 and t<7.5,f'{t} s, versión {v}')
    await pg.evaluate("(()=>{const s=SUBJ[0],l=allLessons(s)[0];openLesson(l.id)})()");await pg.wait_for_timeout(16000);ve('a media lección no interrumpe',not await aviso(pg),str(await pg.evaluate("[APV.hay,await caches.keys()]") if False else await pg.evaluate("APV.hay")))
    await pg.evaluate("home()");await pg.wait_for_timeout(900);ve('al volver al inicio sale el aviso',await aviso(pg));await pg.screenshot(path='/tmp/aviso2.png');await pg.close();E['tarda']=0
    E['viva']=False;pg,t=await abre();ve('sin conexión: abre la copia guardada',await vers(pg)==N0+3,f'{t} s, versión {await vers(pg)}');await pg.close()
    print('errores',ER[:4]);print('todo bien' if not mal and not ER else 'REVISAR: '+', '.join(mal));await b.close()
  sv.shutdown()
asyncio.run(m())
