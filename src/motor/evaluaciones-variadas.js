/* ========= Evaluaciones variadas y con 5 estrellas =========
   Cada evaluación tiene hasta 10 preguntas y mezcla tipos distintos. Además de los de siempre (opciones, números,
   verdadero/falso, ordenar, clasificar, formar palabras) hay estos, que salen solos del contenido de cada lección:
     m  unir cada palabra con su significado (de las «Palabras nuevas», de las tablas de parejas o de operaciones)
     h  completar la frase (con las palabras en negritas de la explicación)
     w  escribir la palabra (de 3.º en adelante)          b  formar la palabra con letras (1.º a 3.º)
     r  revisar la respuesta de otro niño: ¿está bien?     u  tocar todos los que cumplen
     o… ordenar (tipo «ord»): fechas de la línea del tiempo, de lo más antiguo a lo más nuevo
   Calificación: aciertos a la primera sobre 10. Estrellas: 5 = 9 a 10, 4 = 8, 3 = 6 y 7, 2 = 4 y 5, 1 = menos de 4. */
const EVN=10;
/* ---------- Estrellas ---------- */
const estN=r=>r>=.9?5:r>=.8?4:r>=.6?3:r>=.4?2:1;
const e5Old=n=>[0,2,4,5][Math.min(3,Math.max(0,n||0))]; /* lo ganado cuando eran 3 estrellas */
function e5(r){return !r?0:r.stars>=3?5:(r.s5||e5Old(r.stars))}
function lv5(r,n){if(!r)return 0;const a=(r.lv||{})[n]||0;return a>=3?5:((r.lv5||{})[n]||e5Old(a))}
const calN=(f,t)=>t?Math.max(5,Math.round(f/t*100)/10):null;
const calT=c=>c==null?"":(c%1?c.toFixed(1):String(c));
const calWord=c=>c>=9?"Excelente":c>=8?"Muy bien":c>=7?"Bien":c>=6?"Suficiente":"Necesita repasar";
if(typeof mergeProfiles==="function"){const _mp=mergeProfiles;mergeProfiles=function(L,R,del){const out=_mp(L,R,del);try{const all=[...(R||[]),...(L||[])];out.forEach(m=>all.filter(p=>p&&p.id===m.id).forEach(p=>{for(const[k,v]of Object.entries(p.prog||{})){const w=m.prog[k];if(!v||!w||(m.rst&&(v.last||0)<=m.rst))continue;
 if(v.s5)w.s5=Math.max(w.s5||0,v.s5);if(v.cal!=null)w.cal=Math.max(w.cal||0,v.cal);if(v.uc!=null&&(w.uc==null||(v.uca||0)>=(w.uca||0))){w.uc=v.uc;w.uca=v.uca||0}
 if(v.lv5){w.lv5=w.lv5||{};for(const[n,s]of Object.entries(v.lv5))w.lv5[n]=Math.max(w.lv5[n]||0,s)}}}))}catch(e){}return out}}

/* ---------- De dónde salen las preguntas nuevas ---------- */
const EVC={};
const evG=l=>{const s=(LIDX[l.id]||{}).s||{};return s.all||s.lvl?((me()||{}).grade||1):(s.g||1)};
const evSid=l=>((LIDX[l.id]||{}).s||{}).id||"";
const evStem=w=>_nk(w).normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/^(el|la|los|las|un|una) /,"").slice(0,4);
const evPlain=s=>gdPlain(s).replace(/[\u2063\u2064]/g,"");
const EVBAD=/^(Y|O|Pero|Por eso|As[ií]|Es[oae]s?|Est[oae]s?|Ell[oa]s?|Él|También|Entonces|Ah[ií]|All[ií]|Aqu[ií]|Luego|Después|Ya|No|Sí|Son|Es|Era|Eran|Se|Le|Les|Lo|Los dos|Las dos|Uno|Una|Busca|Sigue|Haz|Usa|Qu[ií]ta(?:le|lo|la)?|Acuesta|Junta|Imagina|Construye|Lee|Encuentra|Extiende|V[ií]stel[oa]|Ll[eé]val[oa]|Compara|Cepilla|Come|Primero|Aprende|Caminas|Vas|Te|Si|Otr[oa]s?|Cada un[oa]|Mira|Fíjate|Toca|Mueve|Pon|Prueba|Porque|Con es[oa]s?|En es[oa]s?|De es[oa]s?|Su|Sus|Casi|Hoy|Solo|Tod[oa]s?|Much[oa]s?|Alg[uú]n[oa]?s?)(\s|,)/;
function evSrc(l){if(EVC[l.id])return EVC[l.id];const out=EVC[l.id]={voc:[],fr:[],seq:[]};const raw=(typeof FDX!=="undefined"&&FDX[l.id])||"";let h="";
 for(let ln of raw.split("\n")){ln=ln.trim();let m;if(!ln)continue;
  if((m=ln.match(/^:v\s+([\s\S]+)$/))){m[1].split(";").forEach(x=>{const q=x.trim().match(/^([^=]+)=\s*([\s\S]+)$/);if(!q)return;const it=gdItem(q[1]);const w=it.t.trim().replace(/^[^\p{L}\d\[«¿¡(]+/u,"");if(w&&q[2])out.voc.push([it.i[0]||"",w,q[2].trim()])});continue}
  if((m=ln.match(/^(?:\+[a-z]?|~\d+)\s+(.+)$/))){h=m[1];continue}
  if((m=ln.match(/^>tiempo\s+(.+)$/))){const it=m[1].split("|").map(x=>gdItem(x));out.seq.push([h,m[1]]);continue}
  if(/^[=~@+:>!?#\-]/.test(ln)&&!/^- /.test(ln)||ln.includes("|")||!ln.includes("**"))continue;
  ln=ln.replace(/^[-*] /,"");
  ln.replace(/([.!…»)])\s+(?=[A-ZÁÉÍÓÚÑ¿¡«*])/g,"$1\n").split("\n").forEach(s=>{s=s.trim();const n=s.split(/\s+/).length;if(n<8||n>24||/[?¿\[\]:]|\d\s*[+−×÷=]/.test(s)||!/^[A-ZÁÉÍÓÚÑ]/.test(s)||!/[.!]$/.test(s)||EVBAD.test(s)||(s.match(/«/g)||[]).length!==(s.match(/»/g)||[]).length)return;
   const B=[...s.matchAll(/\*\*([^*]+)\*\*/g)];B.forEach(b=>{const w=b[1].trim();if(!/^[\p{L}]+( [\p{L}]+){0,2}$/u.test(w)||w.length<4||b.index===0)return;const rest=s.slice(0,b.index)+" "+s.slice(b.index+b[0].length);if(_nk(rest).includes(_nk(w))||rest.split(/[^\p{L}]+/u).some(x=>x.length>3&&evStem(x)===evStem(w)))return;
    out.fr.push({a:w,s:s.slice(0,b.index).replace(/\*\*/g,"")+"▢"+s.slice(b.index+b[0].length).replace(/\*\*/g,"")})})})}
 return out}
/* lecciones vecinas (misma materia), de la más cercana a la más lejana */
function evNear(l){const r=LIDX[l.id];if(!r)return[];const A=allLessons(r.s),i=A.findIndex(x=>x.id===l.id);return A.map((x,j)=>[Math.abs(i-j),x]).filter(x=>x[0]).sort((a,b)=>a[0]-b[0]).slice(0,14).map(x=>x[1])}
/* nombres de Dios y de la Virgen: nunca se ofrecen como respuesta «equivocada» (Jesús es Dios; la Madre es María) */
const EVDIV=/^(Dios|Jes[uú]s|Jesucristo|Cristo|Señor|Padre|Hijo|Esp[ií]ritu|Trinidad|Sant[ií]sim|Mar[ií]a|Madre|Virgen|Nuestra|Emmanuel|Mes[ií]as|Salvador|Creador|Verbo|Cordero|Doce|Iglesia|Misa|Eucarist|Comuni)/i;
const evCap=w=>/^[A-ZÁÉÍÓÚÑ]/.test(w),evPl=w=>/s$/.test(w.split(" ")[0]);
/* palabras para confundir: del mismo tipo (nombre propio o común, singular o plural), una de la lección y las demás de lecciones vecinas */
function evDis(l,a,sent,n){const ok=w=>w.length>2&&/^\p{L}[\p{L} ]*$/u.test(w)&&!EVDIV.test(w)&&evCap(w)===evCap(a)&&evPl(w)===evPl(a)&&evStem(w)!==evStem(a)&&w.split(" ").length<=3&&!_nk(sent).includes(_nk(w).slice(0,6)),K=new Set([evStem(a)]),out=[];
 const add=(L,max)=>{for(const w of shuf(L)){if(out.length>=max)return;const k=evStem(w);if(!ok(w)||K.has(k))continue;K.add(k);out.push(w)}};
 const N=evNear(l).slice(2);const mas=/(^|\s)(el|un|los|unos|del|al)\s+▢/i.test(sent),fem=/(^|\s)(la|una|las|unas)\s+▢/i.test(sent),gn=L=>L.filter(w=>{const x=w.split(" ")[0];return mas?!/as?$/.test(x)&&!/(ión|dad)$/.test(x):fem?!/os?$/.test(x):true});
 if(evCap(a)){N.slice(0,14).forEach(x=>add(evSrc(x).fr.map(f=>f.a),n))}
 for(const x of N)if(out.length<n)add(gn(evSrc(x).voc.map(v=>v[1])),Math.min(n,out.length+1));
 return out.slice(0,n)}
const evNoun=s=>/(^|\s)(el|la|los|las|un|una|unos|unas|del|al|de|con|se llama|se llaman|llamad[oa]s?|su|sus|cada)\s+▢/i.test(s);
const EVNUM=/^(cero|uno|una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|trece|catorce|quince|diec|vein|treint|cuarent|cincuent|sesent|setent|ochent|novent|cien|doscient|trescient|quinient|mil|millon|algo|nada|todo|siempre|nunca|mitad|mayoría|primer|segund|tercer|lado|misma?o?|sola?o?|otr[oa]s?|más|menos|mucho)/i;
/* a) frases de la explicación, con la palabra importante tapada; las opciones vienen de otras lecciones, para que solo una quede bien
   b) la definición de una palabra nueva; las opciones son las otras palabras de la lección */
function evCloze(l){const g=evG(l),src=evSrc(l),VS=new Set(src.voc.map(v=>evStem(v[1])));
 const A=evIng(l)?[]:src.fr.filter(f=>!(/mat$/.test(evSid(l))&&(evCap(f.a)||!VS.has(evStem(f.a))))&&!EVNUM.test(f.a)&&!/▢ (que|de|del) ?$/.test(f.s)&&(evCap(f.a)?f.a.length>4:evNoun(f.s)&&(VS.has(evStem(f.a))||/(o|a|e|os|as|es|ión|dad|al|or|ar|ón|ez|iz|en|is)$/.test(f.a)&&!/(ando|iendo|aron|ieron|ado|ada|ido|ida)$/.test(f.a)))&&(g>2||f.s.length<95)).map(f=>{const o=evDis(l,f.a,f.s,g>=3?3:2);return o.length<2?null:{k:"h",q:"Completa la frase",f:f.s,a:f.a,o}}).filter(Boolean);
 return A.concat(evClozeV(l))}
function evClozeV(l){const V=evSrc(l).voc,en=evIng(l);if(V.length<3)return[];return V.map(v=>{const o=shuf(V.filter(x=>x!==v&&evStem(x[1])!==evStem(v[1])&&_nk(x[2])!==_nk(v[2])));if(o.length<2||v[2].length>95)return null;
 return en?{k:"h",q:"Completa",f:v[1]+" quiere decir «▢».",a:v[2],o:o.slice(0,3).map(x=>x[2])}:{k:"h",q:"¿Qué palabra falta?",f:"▢: "+v[2]+".",a:v[1],o:o.slice(0,3).map(x=>x[1])}}).filter(Boolean)}
const evIng=l=>/^ing/.test(evSid(l));
function evMatch(l){const out=[],src=evSrc(l),seen=new Set(),V=src.voc.filter(v=>{const k=evStem(v[1]);if(seen.has(k)||v[2].length>90)return false;seen.add(k);return true});
 if(V.length>=3)out.push({k:"m",q:evIng(l)?"Une cada palabra en inglés con lo que significa":"Une cada palabra con su significado",pairs:shuf(V).slice(0,4).map(v=>[v[1],v[2],v[0]])});
 (typeof QP!=="undefined"&&QP[l.id]||[]).forEach(([stem,rev,P])=>{const A=new Set(),B=new Set(),L=shuf(P.slice()).filter(([a,b])=>{if(A.has(_nk(a))||B.has(_nk(b))||strip(a).length>46||strip(b).length>70)return false;A.add(_nk(a));B.add(_nk(b));return true}).slice(0,4);if(L.length>=3&&/\{x\}/.test(stem))out.push({k:"m",q:"Une cada tarjeta con su pareja",p:strip(stem).replace(/«?\{x\}»?/g,"…"),pairs:L.map(([a,b])=>[strip(a),strip(b),""])})});return out}
function evMatchN(list){const A=new Set(),Q=new Set(),L=[];for(const e of list){if(e.k!=="n"||e.v&&!colMode(e))continue;const q=strip(e.q).replace(/^¿?Cu[aá]nto es\s*/i,"").replace(/[¿?]/g,"").replace(/\s*=\s*$/,"").trim();if(!q||q.length>16||!/\d\s*[+−\-×÷x:]\s*\d/.test(q)||/▢|_/.test(q)||A.has(String(e.a))||Q.has(q))continue;A.add(String(e.a));Q.add(q);L.push([q,String(e.a),""])}return L}
const evWord=w=>/^\p{L}+$/u.test(w);
function evWrite(l){const g=evG(l);if(evIng(l))return evSrc(l).voc.map(v=>{const w=evPlain(v[1]);if(!/^[a-z]+$/i.test(w)||w.length<3||w.length>(g<=2?6:10))return null;return g<=2?{k:"b",q:"Forma la palabra en inglés que significa «"+evPlain(v[2])+"»",a:w.toLowerCase().split(""),x:shuf("aeioutsrnl".split("").filter(c=>!w.toLowerCase().includes(c))).slice(0,1),w:"Empieza con «"+w[0]+"»."}:{k:"w",q:"Escribe en inglés…",d:v[2],i:v[0],a:w,en:1}}).filter(Boolean);
 return evSrc(l).voc.filter(v=>evWord(v[1])&&v[1].length>=3&&!_nk(v[2]).split(/[^\p{L}]+/u).some(x=>x.length>3&&evStem(x)===evStem(v[1]))).map(v=>{const w=v[1];
 if(g<=2||(g===3&&w.length<=8)){if(w.length>8)return null;const ab="aeioulmsnrtdcp".split("").filter(c=>!w.toLowerCase().includes(c));return{k:"b",q:"Forma la palabra que significa: «"+evPlain(v[2])+"»",a:w.toLowerCase().split(""),x:shuf(ab).slice(0,g===1?1:2),w:"Empieza con «"+w[0].toLowerCase()+"»."}}
 return w.length>13?null:{k:"w",q:"Escribe la palabra que significa…",d:v[2],i:v[0],a:w}}).filter(Boolean)}
/* «¿Está bien?»: se toma una pregunta de opciones y se muestra una respuesta dada por un compañero */
const EVNI=["Lucía","Mateo","Ana","Diego","Sofía","Pedro","Inés","Tomás"];
function evCheck(l,e){if(e&&e.k==="n"&&/^\d+$/.test(String(e.a))&&strip(e.q).length<=150){const a=+e.a,good=Math.random()<.45,z=[a+1,a-1,a+10,a>=20?a-10:a+2].filter(x=>x>=0&&x!==a),r=String(good?a:pick(z));return{k:"r",q:pick(EVNI)+" contestó esto. ¿Está bien?",p:e.q,r,a:good,c:String(a),sk:evQV(e.q,e.v),v:colMode(e)?null:e.v||null,w:e.w||""}}
 if(!e||e.k!=="c"||(e.o||[]).length<2||(e.v&&e.v.t==="listen")||strip(e.q).length>150)return null;const good=Math.random()<.45,bad=pick(e.o.slice(1));const s=strip(good?e.o[0]:bad);if(!s||/^(sí|no)$/i.test(s))return null;return{k:"r",q:pick(EVNI)+" contestó esta pregunta. ¿Está bien?",p:e.q,r:good?e.o[0]:bad,a:good,c:e.o[0],sk:evQV(e.q,e.v),v:e.v,w:e.w||""}}
/* «Toca todos los que…», de las tablas y de los ejercicios de clasificar */
function evAll(l){const out=[],mk=(names,rows,t)=>{names.forEach((nm,gi)=>{const y=shuf(rows.filter(r=>r[1]===gi)).slice(0,3),n=shuf(rows.filter(r=>r[1]!==gi)).slice(0,6-y.length);if(y.length>=2&&n.length>=2)out.push({k:"u",q:"Toca todos los que van en «"+strip(nm)+"»",p:strip(t||""),items:shuf([...y.map(r=>[r[0],1]),...n.map(r=>[r[0],0])])})})};
 (l.ex||[]).concat(l.rx||[]).forEach(e=>{if(e.k==="s")mk(e.g,e.items,e.q)});
 (typeof QK!=="undefined"&&QK[l.id]||[]).forEach(([,title,gs])=>{if(gs.every(g=>strip(g[0]).length<=34))mk(gs.map(g=>g[0]),gs.flatMap((g,i)=>g[1].filter(x=>strip(x).length<=60).map(x=>[x,i])),title)});return out}
/* línea del tiempo con años: ordenar los hechos */
function evOrder(l){return evSrc(l).seq.map(([h,t])=>{const R=[];for(const x of t.split("|")){const it=gdItem(x),m=gdPlain(x).match(/\b(\d{3,4})\b/);if(!m||/a\. ?C/.test(x)||/siglo/i.test(x))return null;const em=x.match(/(?:\p{Extended_Pictographic}[\uFE0F\u200D]*)+\s*([^]+)$/u),tx=em?evPlain(em[1]):"";if(!tx||/\d{3}/.test(tx)||tx.length>64)return null;R.push([+m[1],tx.replace(/[.]$/,"")])}
 const L=R.slice(0,4);if(L.length<3||L.some((r,i)=>i&&r[0]<=L[i-1][0])||new Set(L.map(r=>_nk(r[1]))).size<L.length)return null;return{k:"ord",q:"¿Qué pasó primero? Ordena de lo más antiguo a lo más nuevo",items:L.map(r=>r[1]),w:L.map(r=>r[0]+": "+r[1]).join(" · ")}}).filter(Boolean)}

/* ---------- Armar la evaluación ---------- */
const evQV=(q,v)=>_nk(q)+(v?JSON.stringify(v):"");
const evAns=e=>e.k==="h"||e.k==="w"||e.k==="b"?evStem(String(Array.isArray(e.a)?e.a.join(""):e.a)):"";
const evKind=e=>e.k==="c"&&e.v&&e.v.t==="listen"?"cl":e.k;
function evVaria(l,list,want,lvl){const lid=l.id,keys=new Set(list.map(exKey)),sid=evSid(l),mate=/mat$/.test(sid)||/^\d?mP?\d/.test(lid),nums=list.filter(e=>e.k==="n").length;
 const room=mate?4:6,add=[];const from=(C,n)=>{const r=pickFresh(C.filter(e=>{const w=evAns(e);return!w||!add.some(x=>evAns(x)===w)}),keys,lid,n);add.push(...r);return r.length};
 const fns={m:()=>{const P=mate?evMatchN((()=>{const g=[...((l.lv||[])[(lvl||1)-1]||[]),...(l.g||[])].filter(x=>x[0]!=="qb"),o=[];for(let t=0;t<16&&g.length;t++){const x=pick(g);try{o.push(G[x[0]](x[2]))}catch(e){}}return o.filter(Boolean)})()):[];
   if(P.length>=4&&Math.random()<.7)return from([{k:"m",q:"Une cada operación con su resultado",pairs:P.slice(0,4)}],1);return from(evMatch(l),1)},
  h:()=>{const C=evCloze(l),A=C.filter(e=>e.q==="Completa la frase");return A.length&&from(A,1)||from(C,1)},w:()=>from(evWrite(l),1),u:()=>from(evAll(l),1),o:()=>from(evOrder(l),1),
  r:()=>from(list.filter(e=>e.k!=="n"||mate).concat(staticPool(l)).map(e=>evCheck(l,e)).filter(Boolean),1)};
 const order=lvl===3?["w","h","m","o","u","r","h","w"]:lvl===2?["m","h","w","u","r","o","h"]:["m","h","r","u","o","w","h"];
 for(const k of order){if(add.length>=room)break;try{fns[k]()}catch(e){console.error("ev",lid,k,e)}}
 /* de lo que ya había se quitan primero las de opciones (y las que usó «¿Está bien?») */
 const used=new Set(add.filter(e=>e.k==="r").map(e=>e.sk));let base=shuf(list.filter(e=>!used.has(evQV(e.q,e.v))));
 const keep=[],cnt={};base.sort((a,b)=>(a.k==="c"?1:0)-(b.k==="c"?1:0));
 for(const e of base){const k=evKind(e);cnt[k]=(cnt[k]||0)+1;if(add.length+keep.length>=want)break;keep.push(e)}
 /* si la lección tiene pocas preguntas propias, se completa con más de estos tipos */
 for(let t=0;t<3&&add.length+keep.length<want;t++)for(const k of["h","w","r","m","u"]){if(add.length+keep.length>=want)break;if(k==="r"&&add.filter(e=>e.k==="r").length>2)continue;try{fns[k]()}catch(e){}}
 return evMix([...add,...keep].slice(0,want))}
/* que no queden dos seguidas del mismo tipo, si se puede; la primera es de las sencillas */
function evMix(L){L=shuf(L);const out=[];while(L.length){const p=out[out.length-1],cnt={};L.forEach(e=>cnt[e.k]=(cnt[e.k]||0)+1);let i=-1,b=-1;L.forEach((e,j)=>{let s=cnt[e.k]+Math.random()*.9;if(p&&p.k===e.k)s-=50;if(!p&&"mwuo".includes(e.k[0]))s-=30;if(s>b||i<0){b=s;i=j}});out.push(L.splice(i,1)[0])}return out}
{const _bl=buildLevel,_b=buildList;
 buildLevel=function(l,n){return evVaria(l,_bl(l,n),EVN,n)};
 buildList=function(l){const L=_b(l);return l&&LIDX[l.id]?evVaria(l,L,EVN,1):L}}
/* Exámenes de unidad, trimestre y final: cerca de la mitad de las preguntas cambia de tipo, con la misma lección */
function evExam(list){const ty=["m","h","w","r","u","h","m","r"],keys=new Set(list.map(exKey));let t=Math.floor(Math.random()*4);const idx=shuf(list.map((e,i)=>i).filter(i=>list[i].k==="c"||list[i].k==="tf")).slice(0,Math.ceil(list.length*.55));
 idx.forEach(i=>{const e=list[i],R=LIDX[e.__lid];if(!R)return;const l=R.l;for(let j=0;j<ty.length;j++){const k=ty[(t+j)%ty.length];let C=[];try{C=k==="m"?evMatch(l):k==="h"?evCloze(l):k==="w"?evWrite(l):k==="u"?evAll(l):[evCheck(l,e)].filter(Boolean)}catch(x){}
   const p=pickFresh(C,keys,e.__lid,1)[0];if(p){list[i]=Object.assign(JSON.parse(JSON.stringify(p)),{__lid:e.__lid});t=(t+j+1)%ty.length;return}}});return evMix(list)}
{const _ne=newEx;newEx=function(){try{if(LS&&LS.exam&&LS.i===0&&!LS._ev){LS._ev=1;LS.list=evExam(dedupeList(LS.list))}}catch(e){console.error("ev",e)}return _ne.apply(this,arguments)}}
{const _k=exKey;exKey=function(e){if(!e)return"";const x=e.k==="h"||e.k==="w"?_nk(e.f||e.d)+"|"+_nk(e.a):e.k==="r"?evQV(e.p,e.v):e.k==="u"?e.items.filter(i=>i[1]).map(i=>_nk(i[0])).sort().join(","):null;return x==null?_k(e):e.k+"|"+_nk(e.q).replace(/^\S+ (?=contestó)/,"")+"|"+x}}

/* ---------- Cómo se ve y se contesta cada tipo nuevo ----------
   i: preparar · d: dibujar · c: ¿está bien? · t: lo que lee la voz · a: la respuesta en texto */
const evFold=s=>_nk(s).normalize("NFD").replace(/n\u0303/g,"ñ").replace(/[\u0300-\u036f]/g,"").replace(/^(el|la|los|las|un|una) /,"").replace(/[.,;:!¡¿?"«»]/g,"").trim();
const evBtn=dis=>X.done?"":`<div class="row center"><button class="btn" data-act="check"${dis?" disabled":""}>Comprobar</button></div>`;
/* dentro de un botón, el inglés va sin su propio botoncito de voz (si no, se roba el toque) */
const evMd=s=>gdMd(gdSin(s));
const evLee=s=>gdPlain(s);
const VEX={
h:{i:ex=>{X.opts=shuf([ex.a,...ex.o]).map(t=>({t,ok:t===ex.a}))},
 d:ex=>{const[p,q]=ex.f.split("▢"),pk=X.done?ex.a:"";return`<p class="ev-f">${gdMd(p)}<span class="ev-h${X.done?(X.ok?" ok":" rev"):""}">${pk?gdMd(pk):"&nbsp;"}</span>${gdMd(q||"")}</p><div class="ev-w">${X.opts.map((o,i)=>`<button class="tile2${X.bad.includes(i)?" bad":""}" data-act="opt" data-v="${i}"${X.done||X.bad.includes(i)?" disabled":""}>${evMd(o.t)}</button>`).join("")}</div>`},
 t:ex=>"Completa la frase. "+evLee(ex.f).replace("▢",", espacio, ")+" Las palabras son: "+X.opts.map(o=>o.t).join("; "),a:ex=>ex.a},
m:{i:ex=>{X.R=shuf(ex.pairs.map((p,i)=>i));X.L=shuf(ex.pairs.map((p,i)=>i));X.lk={};X.sel=null},
 d:ex=>{const of=i=>X.L.indexOf(i),col=i=>"mc"+of(i),inv={};for(const a in X.lk)inv[X.lk[a]]=+a;const lk=X.done?null:X.lk;
  return`${ex.p?`<p class="ev-p">${esc(ex.p)}</p>`:""}<p class="ev-n">${X.done?"":X.sel==null?"Toca una tarjeta de la izquierda y luego su pareja.":"Ahora toca su pareja de la derecha."}</p><div class="ev-m"><svg class="ev-l" aria-hidden="true"></svg><div>${X.L.map(i=>{const p=ex.pairs[i],on=X.done||X.lk[i]!=null;return`<button class="mt l ${on?col(i):""}${X.sel===i?" sel":""}${X.badRows.includes(i)&&!X.done?" bad":""}" data-act="evm" data-v="l${i}" data-a="${i}"${X.done?" disabled":""}>${p[2]?ilu(p[2]):""}<span>${evMd(p[0])}</span></button>`}).join("")}</div><div>${X.R.map(i=>{const a=X.done?i:inv[i];return`<button class="mt r ${a!=null?col(a):""}" data-act="evm" data-v="r${i}" data-b="${i}"${X.done?" disabled":""}><span>${evMd(ex.pairs[i][1])}</span></button>`}).join("")}</div></div>${evBtn(Object.keys(X.lk).length<ex.pairs.length)}`},
 c:ex=>{X.badRows=ex.pairs.map((p,i)=>i).filter(i=>X.lk[i]!==i);X.badRows.forEach(i=>delete X.lk[i]);X.sel=null;return!X.badRows.length},
 t:ex=>ex.q+". "+(ex.p?ex.p+" ":"")+"De un lado dice: "+X.L.map(i=>evLee(ex.pairs[i][0])).join("; ")+". Del otro lado dice: "+X.R.map(i=>evLee(ex.pairs[i][1])).join("; ")+".",
 s:()=>"Mira las líneas: así van las parejas.",a:ex=>ex.pairs.map(p=>evPlain(p[0])+": "+evPlain(p[1])).join(" · ")},
w:{i:ex=>{X.tx=""},
 d:ex=>{const n=[...ex.a].length;return`<div class="ev-d">${ex.i?ilu(ex.i):""}<p>«${gdMd(ex.d)}»</p></div>${X.done?`<div class="ev-in ${X.ok?"ok":"rev"}">${esc(ex.a)}</div>`:`<form class="ev-form" data-ev="w"><input id="evw" class="ev-in" type="text" maxlength="24" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="Escribe la palabra" placeholder="Escribe aquí" value="${esc(X.tx||"")}"><p class="ev-n">Tiene ${n} letras${X.tries?` y empieza con «${esc(ex.a[0])}»`:""}.</p><button class="btn" type="submit">Comprobar</button></form>`}`},
 c:ex=>evFold(X.tx)===evFold(ex.a),t:ex=>"Escribe la palabra que significa: "+evLee(ex.d)+". Tiene "+[...ex.a].length+" letras.",a:ex=>ex.a},
r:{d:ex=>`<div class="ev-r"><p class="ev-q">${ex.p}</p><p class="ev-a${X.done?(ex.a?" ok":" bad"):""}">${esc(ex.r)}</p>${X.done&&!ex.a?`<p class="ev-a ok">${esc(ex.c)}</p>`:""}</div><div class="opts tf">${[[true,"Está bien","tv","✓"],[false,"Está mal","tx","✕"]].map(([v,t,c,g])=>`<button class="opt ${c}${X.bad.includes(String(v))?" bad":""}${X.done&&ex.a===v?" ok":""}" data-act="tf" data-v="${v}"${X.done||X.bad.includes(String(v))?" disabled":""}><span class="ol" aria-hidden="true">${g}</span><span class="ot">${t}</span></button>`).join("")}</div>`,
 t:ex=>ex.q.replace("¿Está bien?","")+" "+strip(ex.p)+" Contestó: "+strip(ex.r)+". ¿Está bien o está mal?",s:ex=>ex.a?"La respuesta sí estaba bien.":"Había un error. Lo correcto es: "+strip(ex.c),a:ex=>ex.a?"Está bien":"Está mal. Lo correcto es: "+strip(ex.c)},
u:{i:ex=>{X.on=[]},
 d:ex=>`${ex.p?`<p class="ev-p">${esc(ex.p)}</p>`:""}<div class="ev-u">${ex.items.map((it,i)=>`<button class="tile2${X.done?(it[1]?" ok":""):X.on.includes(i)?" on":""}" data-act="evu" data-v="${i}" aria-pressed="${X.on.includes(i)}"${X.done?" disabled":""}>${ilText(esc(strip(it[0])))}</button>`).join("")}</div>${X.done?"":`<p class="ev-n">Puede haber más de uno.</p>`}${evBtn(!X.on.length)}`,
 c:ex=>ex.items.every((it,i)=>!!it[1]===X.on.includes(i)),t:ex=>ex.q+". Las tarjetas son: "+ex.items.map(it=>strip(it[0])).join("; ")+".",s:()=>"Las tarjetas verdes son las correctas.",a:ex=>ex.items.filter(i=>i[1]).map(i=>strip(i[0])).join(", ")}};
Object.assign(ACT,{
 evm:v=>{if(X.done)return;const s=v[0],i=+v.slice(1);SND.tap();
  if(s==="l"){if(X.lk[i]!=null)delete X.lk[i];X.sel=X.sel===i?null:i;if(X.sel!=null&&S.voice&&/^\[\[/.test(X.ex.pairs[i][0])&&typeof sayEn==="function")sayEn(gdSin(X.ex.pairs[i][0]))}
  else{for(const a in X.lk)if(X.lk[a]===i){delete X.lk[a];if(X.sel==null){X.sel=+a;drawEx();return}}if(X.sel==null)return;X.lk[X.sel]=i;X.badRows=X.badRows.filter(b=>b!==X.sel);X.sel=null}drawEx()},
 evu:v=>{if(X.done)return;const i=+v,j=X.on.indexOf(i);if(j>=0)X.on.splice(j,1);else X.on.push(i);SND.tap();drawEx()}});
/* líneas entre las parejas */
function evLines(){const M=document.querySelector(".ev-m");if(!M||!X||X.ex.k!=="m")return;const R=M.getBoundingClientRect(),sv=M.querySelector("svg.ev-l");sv.setAttribute("viewBox",`0 0 ${R.width} ${R.height}`);let h="";const L=X.done?Object.fromEntries(X.ex.pairs.map((p,i)=>[i,i])):X.lk;
 for(const a in L){const A=M.querySelector(`[data-a="${a}"]`),B=M.querySelector(`[data-b="${L[a]}"]`);if(!A||!B)continue;const p=A.getBoundingClientRect(),q=B.getBoundingClientRect(),x1=p.right-R.left,y1=p.top+p.height/2-R.top,x2=q.left-R.left,y2=q.top+q.height/2-R.top,c=(x2-x1)/2;h+=`<path class="mc${X.L.indexOf(+a)}" d="M${x1} ${y1}C${x1+c} ${y1} ${x2-c} ${y2} ${x2} ${y2}"/><circle class="mc${X.L.indexOf(+a)}" cx="${x1}" cy="${y1}" r="5"/><circle class="mc${X.L.indexOf(+a)}" cx="${x2}" cy="${y2}" r="5"/>`}sv.innerHTML=h}
{const _d=drawEx;drawEx=function(){const V=X&&X.ex&&VEX[X.ex.k];if(V&&V.i&&!X.vi){X.vi=1;V.i(X.ex)}const r=_d.apply(this,arguments);if(V&&X.ex.k==="m"){evLines();setTimeout(evLines,120)}return r}}
{const _a=auto;auto=function(t){if(X&&X.ex&&VEX[X.ex.k]&&LS&&LS.list&&t===X.ex.q)t=qText();return _a.call(this,t)}}
try{addEventListener("resize",()=>evLines());document.addEventListener("input",e=>{if(e.target.id==="evw"&&X)X.tx=e.target.value});
document.addEventListener("submit",e=>{if(e.target.dataset&&e.target.dataset.ev==="w"){e.preventDefault();if(!X||X.done||!evFold(X.tx||""))return;try{document.activeElement.blur()}catch(x){}check()}})}catch(e){}

/* ---------- Pantalla de resultados: la calificación ---------- */
{const _fin=finish;finish=function(){const les=LS&&LS.l&&!LS.review&&!LS.exam&&!LS.reto&&LIDX[LS.l.id],lid=les&&LS.l.id,lvl=les&&LS.level&&LS.l.lv?LS.level:0,tot=(LS.list||[]).length,f=LS.first||0;
 if(les){const p=me(),r=p.prog[lid]=p.prog[lid]||{},c=calN(f,tot),st=estN(f/tot);r.s5=Math.max(e5(r),st);r.cal=Math.max(r.cal||0,c);r.uc=c;r.uca=Date.now();if(lvl){r.lv5=r.lv5||{};r.lv5[lvl]=Math.max(lv5(r,lvl),st)}}
 return _fin.apply(this,arguments)}}
