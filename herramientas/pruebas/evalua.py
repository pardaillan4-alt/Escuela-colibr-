#!/usr/bin/env python3
"""Evaluaciones variadas y 5 estrellas: contesta con toques cada tipo de pregunta y recorre todas las lecciones.  Uso: python3 herramientas/pruebas/evalua.py [carpeta-de-fotos]"""
import asyncio, os, sys
from playwright.async_api import async_playwright
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
D = sys.argv[1] if len(sys.argv) > 1 else None
async def main():
    async with async_playwright() as pw:
        b = await pw.chromium.launch(); g = await b.new_page(viewport={'width': 390, 'height': 844}, has_touch=True, device_scale_factor=1.5); E = []
        g.on('pageerror', lambda e: E.append(str(e)[:200])); g.on('console', lambda m: E.append(m.text[:200]) if m.type == 'error' and 'ERR_' not in m.text else None)
        await g.route('**/*', lambda r: r.abort() if r.request.url.startswith('http') else r.continue_())
        await g.goto('file://' + R + '/index.html'); await g.wait_for_timeout(800)
        async def foto(n):
            if D: await g.wait_for_timeout(350); await g.screenshot(path=f'{D}/{n}.png')
        # migración: lo ganado con 3 estrellas no quita estampas
        print('estampas:', await g.evaluate("""()=>{let m=[];for(let t=0;t<400;t++){const p={prog:{},trz:{},mis:{}};let v=0;for(let i=0;i<rnd(0,300);i++){const s=rnd(1,3);v+=s;p.prog['x'+i]={done:1,stars:s}}const u=Math.min(ALBUM.length,Math.floor(v/5));if(unlockedN(p)<u)m.push([v,unlockedN(p),u])}return m.length?'MAL '+JSON.stringify(m.slice(0,3)):'bien'}"""))
        await g.evaluate("S.voice=false;S.fx=false")
        pon = """([id,k,esc])=>{const l=LIDX[id].l;let e=null;for(let t=0;t<60&&!e;t++)e=buildLevel(l,1+t%3).find(x=>x.k===k);if(!e)return false;LS={s:LIDX[id].s,l,list:[e,e],i:0,first:0,level:1};newEx();return true}"""
        for k, id in [('m', '3c12'), ('m', '4h3'), ('m', '3m6'), ('m', 'en3'), ('h', '3c4'), ('h', '2h14'), ('w', '4c11'), ('b', '2c3'), ('r', '5h2'), ('r', 'm15'), ('u', 'c7'), ('u', '4e15'), ('ord', '2h17')]:
            if not await g.evaluate(pon, [id, k]): print('sin', k, id); continue
            n = f'{k}-{id}'; await foto(n)
            async def bien():
                if k == 'm':
                    for i in range(await g.locator('.mt.l').count()):
                        a = await g.locator('.mt.l').nth(i).get_attribute('data-a'); await g.locator('.mt.l').nth(i).tap(); await g.locator(f'.mt.r[data-b="{a}"]').tap()
                    await foto(n + '-lineas'); await g.locator('[data-act=check]').tap()
                elif k == 'h': await g.locator(f'[data-act=opt][data-v="{await g.evaluate("X.opts.findIndex(o=>o.ok)")}"]').tap()
                elif k == 'w': await g.locator('#evw').fill((await g.evaluate("X.ex.a")).upper()); await g.locator('.ev-form button').tap()
                elif k == 'r': await g.locator(f'[data-act=tf][data-v="{await g.evaluate("String(X.ex.a)")}"]').tap()
                elif k == 'u':
                    for i in await g.evaluate("X.ex.items.map((x,i)=>x[1]?i:-1).filter(i=>i>=0)"): await g.locator(f'[data-act=evu][data-v="{i}"]').tap()
                    await g.locator('[data-act=check]').tap()
                else:
                    await g.evaluate("""()=>{const u=[];(X.ex.k==='ord'?X.ex.items:X.ex.a).forEach(t=>{const p=X.pool.find(p=>p.t===t&&!u.includes(p.id));u.push(p.id)});u.forEach(i=>ACT.tile(i))}"""); await g.locator('[data-act=check]').tap()
            await bien(); r1 = await g.evaluate("[X.done,X.ok,LS.first]"); await foto(n + '-bien'); await g.locator('[data-act=cont]').tap()
            # segunda vez: mal dos veces → enseña la respuesta
            await g.evaluate("""()=>{for(let t=0;t<2&&!X.done;t++){const k=X.ex.k;if(k==='h'){const i=X.opts.findIndex((o,i)=>!o.ok&&!X.bad.includes(i));ACT.opt(i)}else if(k==='r')ACT.tf(String(!X.ex.a));else if(k==='w'){X.tx='zzz';check()}else if(k==='u'){X.on=[X.ex.items.findIndex(x=>!x[1])];check()}else if(k==='m'){const n=X.ex.pairs.length;for(let i=0;i<n;i++)X.lk[i]=(i+1)%n;check()}else{X.built=X.pool.map(p=>p.id).slice(0,1);check()}}}""")
            r2 = await g.evaluate("[X.done,X.ok,LS.first,ansText(X.ex).length>0,qText().length>5]"); await foto(n + '-mal')
            w = await g.evaluate("document.documentElement.scrollWidth-innerWidth")
            print('bien' if r1 == [True, True, 1] and r2 == [k != 'r' or True, False if k != 'r' else r2[1], r2[2], True, True] and w <= 0 else 'MAL ', n, r1, r2, 'ancho', w)
        # resultado con 10, 8, 7, 5 y 2 aciertos
        for f in (10, 9, 8, 7, 5, 2):
            r = await g.evaluate("""f=>{const p=me();delete p.prog.c7;LS={s:LIDX.c7.s,l:LIDX.c7.l,list:Array(10).fill({k:'tf',q:'x',a:true}),i:10,first:f,level:1};finish();const r=p.prog.c7;return [f,document.querySelectorAll('.bigstars .on').length,document.querySelector('.rescal').innerText.replace(/\\s+/g,' '),r.s5,r.stars,r.cal,r.uc,JSON.stringify(r.lv5)]}""", f)
            print(r); await foto(f'fin-{f}')
        await g.evaluate("lvChooser&&(LS={s:LIDX.c7.s,l:LIDX.c7.l,page:0},lvChooser())"); await foto('niveles')
        await g.evaluate("subj('cie')"); await foto('materia'); await g.evaluate("parents()"); await g.evaluate("()=>{const h=[...document.querySelectorAll('.panel h2')].find(x=>/Progreso/.test(x.textContent));h&&h.click()}"); await g.evaluate("()=>{const h=[...document.querySelectorAll('h3')].find(x=>/Últimas/.test(x.textContent));h&&h.scrollIntoView({block:'center'})}"); await foto('papas')
        # fusión entre aparatos
        print('fusión', await g.evaluate("""()=>{const A={id:'a',prog:{c7:{done:true,stars:2,s5:4,cal:8,uc:8,uca:5,last:5,n:1,lv5:{1:4}}}},B={id:'a',prog:{c7:{done:true,stars:3,last:3,n:1}}},C={id:'a',prog:{c7:{done:true,stars:1,s5:2,cal:5,uc:5,uca:9,last:9,n:1}}};const m=mergeProfiles([A],[B],[])[0].prog.c7,n=mergeProfiles([A],[C],[])[0].prog.c7;return [e5(m),m.s5,m.lv5,e5(n),n.cal,n.uc]}"""))
        # todas las lecciones: dibujar cada pregunta, contestarla bien y ver que cuente
        r = await g.evaluate("""async()=>{const bad=[],T={},say0=auto;confetti=()=>{};save=()=>{};let N=0;const J={};
          const ok=()=>{const e=X.ex,k=e.k;if(k==='c'||k==='h')ACT.opt(X.opts.findIndex(o=>o.ok));else if(k==='tf'||k==='r')ACT.tf(String(e.a));else if(k==='n'){if(colMode(e)){X.done=X.ok=true;LS.first++;return}X.num=String(e.a);check()}else if(k==='m'){e.pairs.forEach((p,i)=>X.lk[i]=i);check()}else if(k==='w'){X.tx=e.a;check()}else if(k==='u'){X.on=e.items.map((x,i)=>x[1]?i:-1).filter(i=>i>=0);check()}else if(k==='s'){X.items.forEach(i=>X.assign[i.id]=i.g);check()}else{const u=[];(k==='ord'?e.items:e.a).forEach(t=>u.push(X.pool.find(p=>p.t===t&&!u.includes(p.id)).id));X.built=u;check()}};
          for(const id in LIDX){const{s,l}=LIDX[id];if(l.isReto)continue;for(const n of l.lv?[1,2,3]:[0]){const L=n?buildLevel(l,n):buildList(l);const K=L.map(exKey);if(new Set(K).size<K.length)bad.push('repetida '+id);LS={s,l,list:L,i:0,first:0,level:n||undefined};
            for(LS.i=0;LS.i<L.length;LS.i++){try{newEx();N++;T[X.ex.k]=(T[X.ex.k]||0)+1;const f=LS.first;if(!qText()||/undefined|\\[object/.test(qText()+ansText(X.ex)+document.querySelector('.ecard').innerText))bad.push('texto '+id+' '+X.ex.k+' '+qText().slice(0,60));if('mhwur'.includes(X.ex.k)&&document.documentElement.scrollWidth>innerWidth)bad.push('ancho '+id+' '+X.ex.k);ok();if(!X.ok||LS.first!==f+1)bad.push('no cuenta '+id+' '+X.ex.k)}catch(e){bad.push('error '+id+' '+e.message)}}}if(N%400<20)await new Promise(r=>setTimeout(r))}
          return {N,T,malas:bad.length,bad:bad.slice(0,20)}}""")
        print(r)
        r = await g.evaluate("""()=>{const o=[];for(const s of SUBJ)for(const v of ['0','t1','fin'])if(!s.all&&!s.lvl&&!s.noExam)try{ACT.exam(s.id+':'+v);if(LS&&LS.exam)o.push(LS.list.map(e=>e.k).join(' ')+(LS.list.every(e=>e.__lid)?'':' SIN __lid'))}catch(e){o.push('ERROR '+s.id+v+e.message)}return [o.length,o.filter(x=>/ERROR|SIN/.test(x)),o.slice(0,6)]}""")
        print('exámenes', r); print('errores', E[:8]); await b.close()
asyncio.run(main())
