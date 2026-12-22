// Uso: node herramientas/fondo/mkfondo.js [materia]  → compila src/fondo/*.txt en .js y revisa que todo se pueda dibujar.
const fs=require('fs'),path=require('path');const R=path.join(__dirname,'..','..'),D=path.join(R,'src/fondo');
const only=process.argv[2]&&!process.argv[2].startsWith('-')?process.argv[2]:null,quiet=process.argv.includes('-q');
let err=0,avisos=0;const E=(a,b)=>{err++;console.log('✗',a,b)},W=(a,b)=>{avisos++;if(!quiet)console.log('·',a,b)};
const files=fs.readdirSync(D).filter(f=>f.endsWith('.txt'));const all={};
for(const f of files){const o={};let id=null;
 /* «dibujos-….txt»: una línea por página, «id Título >gráfico» */
 if(/^dibujos/.test(f)){fs.readFileSync(path.join(D,f),'utf8').split('\n').forEach((ln,i)=>{ln=ln.trim();if(!ln||ln.startsWith('//'))return;const m=ln.match(/^(\S+)\s+(.+?)\s+>([\s\S]+)$/);if(!m)return E(f+':'+(i+1),'línea mal escrita');o[m[1]]=(o[m[1]]?o[m[1]]+'\n':'')+'@ '+m[2]+' >'+m[3]});
  fs.writeFileSync(path.join(D,f.replace(/\.txt$/,'.js')),'FONDO('+JSON.stringify(o)+');\n');all[f]=o;continue}
 fs.readFileSync(path.join(D,f),'utf8').split('\n').forEach((ln,i)=>{const m=ln.match(/^#(\S+)/);if(m){id=m[1];if(o[id]!=null)E(f+':'+(i+1),'lección repetida '+id);o[id]='';return}if(!ln.trim()||ln.trim().startsWith('//'))return;if(!id)return E(f+':'+(i+1),'texto sin lección');o[id]+=(o[id]?'\n':'')+ln.trim()});
 fs.writeFileSync(path.join(D,f.replace(/\.txt$/,'.js')),'FONDO('+JSON.stringify(o)+');\n');all[f]=o}
const c=require('./cargar.js')({fondo:false}),by={};c.SUBJ.forEach(s=>s.units.forEach(u=>u.ls.forEach(l=>by[l.id]=[s,l])));
const words=s=>c.gdPlain(s).split(/\s+/).filter(Boolean).length,hechas={},pal={},gra={};
for(const f in all){for(const id in all[f]){if(only&&f!==only+'.txt')continue;const L=by[id];if(!L){E(f,'no existe la lección '+id);continue}const[s,l]=L;let P;try{P=c.fdParse(all[f][id])}catch(e){E(id,e.message);continue}
  const di=/^dibujos/.test(f);if(!di)hechas[s.id]=(hechas[s.id]||0)+1;let k0=l.learn.findIndex(p=>p.fe||p.info||(p.v&&/^(piz|paso|vida|mision)$/.test(p.v.t)));if(k0<0)k0=l.learn.length;let w=0,ng=0,np=0;
  for(const p of P){if(p.tit){if(!l.learn.some(q=>c.fdTit(q.h)===c.fdTit(p.tit)))E(id,'no hay página «'+p.tit+'»');const g=c.gd(p.nv);if(g.err)E(id,'«'+p.tit+'»: '+g.err);else if(!g.h)E(id,'gráfico vacío '+p.nv.slice(0,40));ng++;continue}for(const r of[p.ref,p.del])if(r!=null&&!l.learn[r])E(id,'no hay página '+(r+1));if(p.nv){const g=c.gd(p.nv);ng++;if(g.err)E(id,'página '+(p.ref+1)+': '+g.err)}
   if(!p.b)continue;np++;let pw=0;if(!p.b.length)E(id,'página vacía «'+p.h+'»');for(const b of p.b){const k=Object.keys(b)[0],v=b[k];if(k==='g'){ng++;const g=c.gd(v);if(g.err)E(id,'«'+p.h+'»: '+g.err);else if(!g.h)E(id,'gráfico vacío '+v.slice(0,40));pw+=words(g.s||'')}else pw+=words(JSON.stringify(v).replace(/[\[\]"{}]/g,' '))}w+=pw;if(pw>210)W(id,'página larga ('+pw+' palabras) «'+p.h+'»')}
  for(const e of all[f][id].match(c.IL_EM)||[]){const h=c.ilHex(e);if(!/^[0-9#*©®™]/.test(e)&&!c.ILU[h]&&!c.IL_ART[h]&&h!=='1f1f2-1f1fd')(by.falta=by.falta||new Set()).add(e)}
  pal[s.id]=(pal[s.id]||0)+w;gra[s.id]=(gra[s.id]||0)+ng;if(w<110&&!l.isReto&&!di)W(id,'corta: '+w+' palabras nuevas en '+np+' páginas')}}
if(by.falta)console.log('faltan ilustraciones (corre ilustraciones.js):',[...by.falta].join(' '));
for(const s of c.SUBJ){if(!hechas[s.id]||(only&&!all[only+'.txt']))continue;const n=s.units.flatMap(u=>u.ls).filter(l=>!l.isReto).length;console.log(s.id.padEnd(6),hechas[s.id]+'/'+n,'lecciones ·',Math.round(pal[s.id]/hechas[s.id]),'palabras y',(gra[s.id]/hechas[s.id]).toFixed(1),'dibujos por lección')}
console.log(err?`${err} errores`:'todo bien',avisos?`· ${avisos} avisos`:'');process.exit(err?1:0);
