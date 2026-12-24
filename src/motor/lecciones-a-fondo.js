/* ========= Lecciones a fondo =========
   Los textos viven en src/fondo/<materia>.txt y se compilan con herramientas/fondo/mkfondo.js, que llama a FONDO({id: texto}).
   Al abrir una lección se arman sus páginas. Formato (una línea = un bloque):
     =3            la página 3 que ya existía va aquí           =3 >gráfico   …con un dibujo nuevo
     ~3 Título     se reescribe la página 3 (conserva su dibujo si no se da otro)      -3   se quita la página 3
     @ Título >gráfico     la página que se llama así lleva un dibujo nuevo (también sirve para la de fe y la de vida)
     + Título      página nueva    +p ¿Por qué?   +c Cuento   +o Errores comunes   +s ¿Sabías que…?   +e Otro ejemplo   +h Haz la prueba   +m Muévelo tú (simulador)
     texto · - lista · * dato curioso · ! mal | bien · ? pregunta | respuesta · >gráfico
     :v 🦠 microbio = ser vivo muy chiquito; higiene = …      (página «Palabras nuevas») */
/* En la página los textos van como texto suelto (#fondo-lib) y se leen hasta que se abre la primera lección: así la app abre más rápido. */
const FDX0={};let fdxL=0;function FONDO(D){for(const id in D)FDX0[id]=(FDX0[id]?FDX0[id]+"\n":"")+D[id]}
Object.defineProperty(window,"FDX",{configurable:true,set(){},get(){if(!fdxL){fdxL=1;const s=document.getElementById("fondo-lib");if(s){s.textContent.split("\n").forEach(l=>{l=l.trim();if(l)try{FONDO(JSON.parse(l.slice(l.indexOf("(")+1,l.lastIndexOf(")"))))}catch(e){console.error("fondo",e)}});s.textContent=""}}return FDX0}});
const FDK={p:["🤔","¿Por qué?"],c:["📖","Para imaginarlo"],o:["⚠️","¡Ojo!"],s:["✨","¿Sabías que…?"],e:["✏️","Otro ejemplo"],h:["🧪","Haz la prueba"],m:["🕹️","Muévelo tú"],v:["🔤","Palabras nuevas"],chk:["🎯","Alto"],f:["🔎","A fondo"]};
function fdParse(txt){const out=[];let pg=null;const add=b=>{if(!pg){pg={k:"f",h:"",b:[]};out.push(pg)}const L=pg.b[pg.b.length-1],t=Object.keys(b)[0];if(L&&L[t]&&Array.isArray(b[t])&&"lor".includes(t))L[t].push(...b[t]);else pg.b.push(b)};
 for(let ln of String(txt).split("\n")){ln=ln.trim();if(!ln||ln.startsWith("//"))continue;let m;
  if((m=ln.match(/^=(\d+)(?:\s+>?([\s\S]+))?$/))){out.push({ref:+m[1]-1,nv:m[2]});pg=null}
  else if((m=ln.match(/^~(\d+)(?:\s+([\s\S]+))?$/))){pg={ref:+m[1]-1,re:1,k:"f",h:m[2]||"",b:[]};out.push(pg)}
  else if((m=ln.match(/^-(\d+)$/)))out.push({del:+m[1]-1});
  else if((m=ln.match(/^@\s*(.+?)\s+>([\s\S]+)$/))){out.push({tit:m[1],nv:m[2]});pg=null}
  else if((m=ln.match(/^:v\s+([\s\S]+)$/))){out.push({k:"v",h:"Palabras nuevas",b:[{voc:m[1].split(";").map(x=>x.trim()).filter(Boolean).map(x=>{const q=x.match(/^([^=]+)=\s*([\s\S]+)$/),it=gdItem(q?q[1]:x);return[it.i[0]||"",it.t,q?q[2].trim():""]})}]});pg=null}
  else if((m=ln.match(/^\+([pcosehfm])?\s+([\s\S]+)$/))){pg={k:m[1]||"f",h:m[2],b:[]};out.push(pg)}
  else if(ln[0]===">")add({g:ln.slice(1).trim()});
  else if((m=ln.match(/^-\s+([\s\S]+)$/)))add({l:[m[1]]});
  else if((m=ln.match(/^\*\s+([\s\S]+)$/)))add({d:m[1]});
  else if((m=ln.match(/^!\s*([\s\S]+?)\s*\|\s*([\s\S]+)$/)))add({o:[[m[1],m[2]]]});
  else if((m=ln.match(/^\?\s*([\s\S]+?)\s*\|\s*([\s\S]+)$/)))add({r:[[m[1],m[2]]]});
  else add({p:ln})}
 return out}
const fdPage=x=>({h:gdMd(x.h),p:"",fd:1,k:x.k,v:{t:"fdo",k:x.k,b:x.b}});
/* ¿qué páginas son de explicación? las que van antes del pizarrón, el ejemplo, la vida diaria, la infografía o la fe */
const fdTail=p=>p.fe||p.info||(p.v&&/^(piz|paso|vida|mision)$/.test(p.v.t));
const fdTit=h=>strip(String(h||"")).replace(/\s+/g," ").trim().toLowerCase();
function fdExpand(l){if(!l||l._fd||!l.learn)return;l._fd=1;try{
 l.learn.forEach(p=>{if(p.p&&/\d/.test(p.p))p.p=nbEq(p.p)});let raw=FDX[l.id];
 /* dibujos nuevos por título */
 if(raw&&raw.includes("@")){const T=fdParse(raw).filter(x=>x.tit);if(T.length){l.learn=l.learn.map(p=>{const t=T.find(x=>fdTit(x.tit)===fdTit(p.h));return t?{...p,v:{t:"gd",x:t.nv}}:p});raw=raw.split("\n").filter(x=>!/^@/.test(x)).join("\n")}}
 const old=l.learn;let k0=old.findIndex(fdTail);if(k0<0)k0=old.length;let ex=old.slice(0,k0),tail=old.slice(k0);
 if(raw){const X=fdParse(raw),del=new Set(X.filter(x=>x.del!=null).map(x=>x.del)),ref=new Set(X.filter(x=>x.ref!=null).map(x=>x.ref)),used=new Set(),seq=[],vo=[],eg=[],hz=[];
  const flush=n=>{for(let i=0;i<Math.min(n,ex.length);i++)if(!used.has(i)&&!del.has(i)&&!ref.has(i)){used.add(i);seq.push(ex[i])}};
  if(!ref.size)flush(ex.length);
  X.forEach(x=>{if(x.del!=null)return;if(x.ref!=null){const o=old[x.ref];if(!o)return;if(x.ref<k0)flush(x.ref);used.add(x.ref);let np;
     if(x.re){const has=x.b.some(b=>b.g);np=fdPage({k:x.k,h:x.h||"",b:has||!o.v?x.b:[{v0:o.v},...x.b]});if(!x.h)np.h=o.h;if(o.fe){np.fe=1}}
     else np=x.nv?{...o,v:{t:"gd",x:x.nv}}:o;
     if(x.ref<k0)seq.push(np);else tail=tail.map(t=>t===o?np:t);return}
    const p=fdPage(x);if(x.k==="v")vo.push(p);else if(x.k==="e")eg.push(p);else if(x.k==="h")hz.push(p);else seq.push(p)});
  flush(ex.length);
  if(tail.some(t=>del.has(old.indexOf(t))))tail=tail.filter(t=>!del.has(old.indexOf(t)));
  const at=(f,L)=>{if(!L.length)return;let i=-1;tail.forEach((t,j)=>{if(f(t))i=j});tail.splice(i+1,0,...L)};
  at(t=>t.v&&t.v.t==="paso",eg);if(!eg.length||tail.length){}
  at(t=>t.v&&(t.v.t==="vida"||t.v.t==="paso")||t.k==="e",hz);
  ex=seq;l.learn=[...ex,...vo,...tail]}
 /* comprobación a media lección, con preguntas de la propia lección */
 if(!l.isReto&&ex.length>=2){const Q=fdPick(l);if(Q.length>=2){const c={h:"¿Vas entendiendo?",p:"",fd:1,k:"chk",v:{t:"fdo",k:"chk",q:Q}},i=(raw?ex.length:k0);l.learn=[...l.learn];l.learn.splice(i,0,c)}}
 }catch(e){console.error("fondo",l.id,e)}}
function fdPick(l){let P=[];try{P=staticPool(l,0);if(P.length<4)P=P.concat(staticPool(l,1));if(!P.length)P=(l.ex||[]).slice()}catch(e){}
 P=P.filter(e=>e&&(e.k==="c"&&(e.o||[]).length>1&&strip(e.q).length<120||e.k==="tf"));
 /* lecciones de puros ejercicios calculados: se piden dos a sus generadores */
 if(P.length<2){const g=[...((l.lv||[])[0]||[]),...(l.g||[])].filter(x=>x[0]!=="qb"&&G[x[0]]);for(let t=0;t<14&&P.length<5&&g.length;t++){try{const x=pick(g),e=G[x[0]](x[2]);if(e&&(e.k==="c"||e.k==="tf"))P.push(e);else if(e&&e.k==="n"&&!e.col){const a=+e.a,o=new Set([a]);[a+1,a-1,a+2,a+10,a-2].forEach(z=>{if(o.size<3&&z>=0&&Math.random()<.75)o.add(z)});if(o.size<3)o.add(a+3);P.push({k:"c",q:e.q,o:[...o].map(String),v:e.v,w:e.w})}}catch(x){}}}
 const K=new Set();P=shuf(P).filter(e=>{const k=exKey(e);if(K.has(k))return false;K.add(k);return true});const c=P.filter(e=>e.k==="c"),t=P.filter(e=>e.k==="tf");
 return[...c.slice(0,2),...t.slice(0,1),...c.slice(2)].slice(0,3).map(e=>e.k==="tf"?{q:e.q,v:e.v,o:[["Verdadero",e.a===true],["Falso",e.a===false]],w:e.w||"",n:0}:{q:e.q,v:e.v,o:shuf(e.o.map((x,i)=>[x,i===0])),w:e.w||"",n:0})}

/* ---------- Dibujo de la página ---------- */
const FD_X=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>`,FD_V=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13l5.500 5.500L20 7" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const FDB={p:x=>`<div class="ltext">${gdMd(x)}</div>`,l:x=>`<ul class="fl">${x.map(i=>`<li>${gdMd(i)}</li>`).join("")}</ul>`,g:x=>gd(x).h,v0:x=>`<div class="vis">${V(x)}</div>`,
 d:x=>`<aside class="fd-dato">${ilu("💡")}<div><b>¿Sabías que…?</b>${gdMd(x)}</div></aside>`,
 o:x=>`<div class="fd-ojo">${x.map(([a,b])=>`<div><p class="m">${FD_X}<span>${gdMd(a)}</span></p><p class="b">${FD_V}<span>${gdMd(b)}</span></p></div>`).join("")}</div>`,
 r:x=>x.map(([q,a])=>`<div class="fd-pr"><button type="button" data-act="fdr"><span class="q">?</span><span>${gdMd(q)}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7" fill="none" stroke="currentColor" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div class="r" hidden>${gdMd(a)}</div></div>`).join(""),
 voc:x=>`<div class="fd-voc">${x.map(([i,w,d],k)=>gb("",(i?ilu(i):"")+`<b>${gdMd(w)}</b><span>${gdMd(d)}</span>`,gdPlain(w)+": "+gdPlain(d),gk(k))).join("")}</div>`};
const FDS={p:gdPlain,l:x=>x.map(gdPlain).join(". ")+".",g:x=>gd(x).s,v0:x=>visText(x),d:x=>"¿Sabías que…? "+gdPlain(x),o:x=>x.map(([a,b])=>"Error: "+gdPlain(a).replace(/[.]?$/,".")+" Lo correcto: "+gdPlain(b)).join(" "),r:x=>x.map(([q])=>gdPlain(q)).join(" ")+" Piénsalo y toca para ver la respuesta.",voc:x=>x.map(([,w,d])=>gdPlain(w)+": "+gdPlain(d)).join(". ")+"."};
const fdKey=b=>Object.keys(b)[0];
function chkHTML(v){return`<p class="note">Contesta sin miedo: esto no cuenta para tus estrellas.</p><div class="fd-chk">${v.q.map((q,i)=>`<div class="fd-q"><p>${q.q}</p>${q.v?`<div class="vis">${V(q.v)}</div>`:""}<div class="o">${q.o.map(([t,ok],j)=>`<button type="button" data-act="fdq" data-v="${i}:${j}"${q.done||(q.bad||[]).includes(j)?" disabled":""} class="${q.done&&ok?"ok":(q.bad||[]).includes(j)?"no":""}">${gdMd(t)}</button>`).join("")}</div>${q.done?`<div class="f">${q.n?"¡Ahora sí!":"¡Muy bien!"}${q.w?" "+q.w:""}</div>`:q.n?`<div class="f t">Mmm… piénsalo otra vez.${q.w?" Pista: "+q.w:""}</div>`:""}</div>`).join("")}</div>`}
VX.fdo=v=>v.k==="chk"?chkHTML(v):v.b.map(b=>{const k=fdKey(b);return FDB[k](b[k])}).join("");
{const _vt=visText;visText=function(v){if(v&&v.t==="fdo")return v.k==="chk"?" "+v.q.map((q,i)=>`Pregunta ${i+1}. ${strip(q.q)}`).join(" "):" "+v.b.map(b=>{const k=fdKey(b);return FDS[k](b[k])}).join(" ");return _vt.apply(this,arguments)}}
ACT.fdr=(v,b)=>{const w=b.closest(".fd-pr"),r=w.querySelector(".r"),o=r.hidden;r.hidden=!o;w.classList.toggle("open",o);if(o)say(r.textContent,true)};
ACT.fdq=(v,b)=>{const pg=LS.l.learn[LS.page],[i,j]=v.split(":").map(Number),q=pg.v.q[i];if(!q||q.done)return;if(q.o[j][1]){q.done=1;SND.ok()}else{q.n++;(q.bad=q.bad||[]).push(j);SND.bad();if(q.o.length-q.bad.length<=1)q.done=1}
 const box=document.querySelector(".lcard .fdo");if(box)box.innerHTML=chkHTML(pg.v);if(S.voice)say(q.done?(q.n?"Ahora sí. ":"¡Muy bien! ")+strip(q.w):"Piénsalo otra vez.")};

/* ---------- Marcador: seguir donde se quedó cada niño ---------- */
const PAGKEY="colibri-pag-v1";let FDRES=null;
const pagAll=()=>{try{return JSON.parse(localStorage.getItem(PAGKEY)||"{}")||{}}catch(e){return{}}};
function pagSet(lid,n){try{const A=pagAll(),p=A[me().id]=A[me().id]||{};if(n>0)p[lid]=n;else delete p[lid];const k=Object.keys(p);if(k.length>60)delete p[k[0]];localStorage.setItem(PAGKEY,JSON.stringify(A))}catch(e){}}
const pagGet=lid=>{const p=pagAll()[me().id]||{};return p[lid]||0};
{const _ol=openLesson;openLesson=function(id){const x=LIDX[id];if(x)fdExpand(x.l);FDRES=id;const r=_ol.apply(this,arguments);FDRES=null;return r}}
ACT.fidx=()=>{const L=LS.l.learn;sheet(`<h2>Partes de la lección</h2><ul class="fidx" style="${sv(LS.s)}">${L.map((p,i)=>`<li><button type="button" data-act="figo" data-v="${i}" class="${i===LS.page?"on":i<LS.page?"past":""}"><i>${i+1}</i><span>${strip(p.h||(p.info?"Infografía":"Página"))||"Infografía"}</span>${p.fe?"<small>Fe</small>":p.k&&FDK[p.k]&&p.k!=="f"&&p.k!=="v"&&p.k!=="chk"?`<small>${FDK[p.k][1]}</small>`:""}</button></li>`).join("")}</ul>`)};
ACT.figo=v=>{closeSheet();LS.page=+v;learn();scrollTo(0,0)};
ACT.fdini=()=>{pagSet(LS.l.id,0);LS._res=0;LS.page=0;learn();scrollTo(0,0)};
{const _ln=learn;learn=function(){const l=LS.l;if(FDRES===l.id&&LS.page===0){const b=pagGet(l.id);if(b>1&&b<l.learn.length){LS.page=b;LS._res=1}}
 const r=_ln.apply(this,arguments);try{const pg=l.learn[LS.page],n=l.learn.length,card=document.querySelector("#app .lcard");pagSet(l.id,LS.page<n-1?LS.page:0);
  if(pg.fd&&card){card.classList.add("fondo");const v=card.querySelector(":scope > .vis");if(v)v.className="fdo";const k=FDK[pg.k];if(k&&pg.k!=="f"&&!pg.fe)card.insertAdjacentHTML("afterbegin",`<p class="fd-tag">${ilu(k[0])}${k[1]}</p>`)}
  const lp=document.querySelector("#app .lh-pg");if(lp)lp.outerHTML=`<button type="button" class="lh-pg" data-act="fidx" aria-label="Página ${LS.page+1} de ${n}. Ver las partes de la lección">${LS.page+1} / ${n}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h10" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></button>`;
  const d=document.querySelector("#app .pdots");if(d&&n>12)d.classList.add("many");
  if(LS._res){const h=document.querySelector("#app .lhead");if(h)h.insertAdjacentHTML("beforeend",`<div class="lh-seg"><span>Seguimos donde te quedaste.</span><button type="button" data-act="fdini">Empezar desde el principio</button></div>`);LS._res=0}
 }catch(e){console.error(e)}return r}}

/* ---------- Pictogramas → dibujos en toda la app ----------
   Cada vez que aparece contenido nuevo, los pictogramas del texto se cambian por ilustraciones planas, iguales en todos los aparatos. */
function ilDom(root){if(!root)return;const doc=document,W=doc.createTreeWalker(root,NodeFilter.SHOW_TEXT),L=[];if(root.nodeType===3)L.push(root);let n;while((n=W.nextNode()))L.push(n);
 for(const t of L){const s=t.nodeValue,p=t.parentNode;if(!p||p.namespaceURI!=="http://www.w3.org/1999/xhtml"||/^(SCRIPT|STYLE|TEXTAREA|OPTION|TITLE)$/.test(p.nodeName)||p.classList.contains("em"))continue;IL_EM.lastIndex=0;if(!IL_EM.test(s))continue;IL_EM.lastIndex=0;
  const h=gdEsc(s).replace(IL_EM,e=>/^[0-9#*]$|^[©®™↔▪▫◾◽‼⁉]/.test(e)?e:ilu(e,"in"));if(h.indexOf("<svg")<0)continue;const tmp=doc.createElement("template");tmp.innerHTML=h;p.replaceChild(tmp.content,t)}}
if(typeof MutationObserver!=="undefined"&&typeof document!=="undefined"&&document.createTreeWalker){const go=()=>{["app","sheet","top","tabs"].forEach(id=>{const el=document.getElementById(id);if(!el)return;ilDom(el);new MutationObserver(M=>{for(const m of M)for(const a of m.addedNodes)if(a.isConnected)ilDom(a)}).observe(el,{childList:true,subtree:true})})};if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go()}

/* ---------- La frase que se está leyendo se ilumina (y la página baja sola) ---------- */
let VMK="",VMS="",VMI=[],VMP=0;
const vmN=c=>{const x=c.toLowerCase();return/[\p{L}\p{N}]/u.test(x)?x:""};
function vozMarca(f){if(typeof CSS==="undefined"||!CSS.highlights||typeof Highlight==="undefined")return;if(!f){CSS.highlights.delete("voz");return}
 const card=document.querySelector("#app .lcard");if(!card){CSS.highlights.delete("voz");return}const key=(LS&&LS.l?LS.l.id+":"+LS.page:"")+":"+card.textContent.length;
 if(key!==VMK){VMK=key;VMS="";VMI=[];VMP=0;const W=document.createTreeWalker(card,NodeFilter.SHOW_TEXT);let n;while((n=W.nextNode())){if(n.parentNode.closest("[hidden],.spk,script"))continue;const s=n.nodeValue;for(let i=0;i<s.length;i++){const c=vmN(s[i]);if(c){VMS+=c;VMI.push([n,i])}}}}
 let q="";for(const c of f)q+=vmN(c);if(q.length<2)return;let i=VMS.indexOf(q,VMP),L=q.length;if(i<0)i=VMS.indexOf(q);if(i<0){const z=q.slice(0,Math.min(12,q.length));i=VMS.indexOf(z,VMP);if(i<0)i=VMS.indexOf(z);if(i<0){CSS.highlights.delete("voz");return}L=z.length;while(L<q.length&&VMS[i+L]===q[L])L++}
 VMP=i+L;const a=VMI[i],b=VMI[i+L-1];if(!a||!b||!a[0].isConnected||!b[0].isConnected)return;const r=new Range();r.setStart(a[0],a[1]);r.setEnd(b[0],b[1]+1);CSS.highlights.set("voz",new Highlight(r));
 const y=r.getBoundingClientRect(),H=innerHeight;if(y.height&&(y.bottom>H-108||y.top<70))scrollBy({top:y.top-H*.34,behavior:"smooth"})}
