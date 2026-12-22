/* ========= Simuladores =========
   Dibujos que se mueven y se controlan con el dedo. En una lección se ponen con   >sim nombre [opción]
   SIM.nombre={s:"lo que lee la voz", go(el,opción){…}}. Solo se animan mientras se ven en la pantalla. */
const SIM={};
GD.sim=x=>{const [n,...a]=String(x).trim().split(/\s+/),q=SIM[n],arg=a.join(" ");if(!q)throw new Error("no existe el simulador "+n);
 return{h:`<div class="gd gd-sim" data-sim="${n}" data-arg="${gdEsc(arg)}"></div>`,s:typeof q.s==="function"?q.s(arg):q.s||""}};
function simOn(root){if(!root||!root.querySelectorAll)return;const L=[...root.querySelectorAll(".gd-sim:not([data-on])")];if(root.matches&&root.matches(".gd-sim:not([data-on])"))L.push(root);
 for(const el of L){el.dataset.on=1;try{SIM[el.dataset.sim].go(el,el.dataset.arg||"")}catch(e){console.error("sim",el.dataset.sim,e)}}}
if(typeof MutationObserver!=="undefined"&&typeof document!=="undefined"&&document.createTreeWalker){const go=()=>["app","sheet"].forEach(id=>{const el=document.getElementById(id);if(!el)return;simOn(el);new MutationObserver(M=>{for(const m of M)for(const a of m.addedNodes)if(a.nodeType===1&&a.isConnected)simOn(a)}).observe(el,{childList:true,subtree:true})});if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go()}
const simCalm=()=>{try{return matchMedia("(prefers-reduced-motion:reduce)").matches}catch(e){return false}};
/* repite f(dt,t) en cada cuadro; se detiene si el dibujo no se ve o ya no está */
function simLoop(el,f){let t0=0,T=0,vis=true,raf=0;const step=t=>{raf=0;if(!el.isConnected){io&&io.disconnect();return}if(!vis||document.hidden){t0=0;return}const dt=t0?Math.min(.05,(t-t0)/1000):0;t0=t;T+=dt;f(dt,T);raf=requestAnimationFrame(step)};
 const kick=()=>{if(!raf&&vis&&!document.hidden){t0=0;raf=requestAnimationFrame(step)}};
 const io=typeof IntersectionObserver!=="undefined"?new IntersectionObserver(E=>{vis=E[E.length-1].isIntersecting;kick()}):null;if(io)io.observe(el);
 const vc=()=>{if(!el.isConnected){document.removeEventListener("visibilitychange",vc);return}kick()};document.addEventListener("visibilitychange",vc);f(0,0);kick();return kick}
/* arma la caja: dibujo (svg o lienzo), controles y el renglón que explica (se toca para oírlo) */
let SIMN=0;
function simUI(el,o){const nn=++SIMN,fx=h=>h.replace(/\bid="([\w-]+)"/g,`id="$1_${nn}"`).replace(/url\(#([\w-]+)\)/g,(m,i)=>/^i-/.test(i)?m:`url(#${i}_${nn})`);el.innerHTML=`<div class="sim-s">${o.cv?`<canvas width="${o.cv[0]}" height="${o.cv[1]}" role="img" aria-label="${o.l}"></canvas>`:`<svg viewBox="0 0 ${o.W} ${o.H}" role="img" aria-label="${o.l}">${fx(o.svg)}</svg>`}</div>${o.c?`<div class="sim-c">${o.c}</div>`:""}<button type="button" class="gn sim-t" data-act="gds" aria-live="polite"></button>`;
 const U={el,f:fx,svg:el.querySelector("svg"),cv:el.querySelector("canvas"),$:q=>el.querySelector(q),$$:q=>[...el.querySelectorAll(q)],
  t(h,hab){const b=el.querySelector(".sim-t");if(b._h!==h){b._h=h;b.innerHTML=`<span>${gdMd(h)}</span>`;b.dataset.s=gdPlain(h)}if(hab)say(gdPlain(h))},
  seg(n,f){const g=el.querySelector(`[data-g="${n}"]`);g.addEventListener("click",e=>{const b=e.target.closest("button");if(!b||b.disabled)return;if(!g.classList.contains("act"))g.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));f(b.dataset.k,b)})},
  set(n,k){el.querySelectorAll(`[data-g="${n}"] button`).forEach(x=>x.classList.toggle("on",x.dataset.k===String(k)))},
  ran(n,f){const i=el.querySelector(`[data-r="${n}"]`),b=i.parentNode.querySelector("b"),go=u=>{const v=+i.value,r=f(v,u);if(r!=null)b.textContent=r;i.style.setProperty("--p",(v-i.min)/(i.max-i.min)*100+"%")};i.addEventListener("input",()=>go(1));i.addEventListener("change",()=>{const s=el.querySelector(".sim-t").dataset.s;if(s)say(s)});go(0);return v=>{i.value=v;go(0)}}};
 return U}
const simSeg=(n,L,on,act)=>`<div class="sim-g${act?" act":""}" data-g="${n}">${L.map(([k,t])=>`<button type="button" data-k="${k}"${String(k)===String(on)?' class="on"':""}>${ilText(t)}</button>`).join("")}</div>`;
const simRan=(n,l,a,b,v,st)=>`<label class="sim-r"><span>${ilText(l)} <b></b></span><input type="range" data-r="${n}" min="${a}" max="${b}" step="${st||1}" value="${v}"></label>`;
/* arrastrar con el dedo dentro del dibujo: f(x,y,fase,parte) con fase 0 empieza, 1 se mueve, 2 suelta */
function simDrag(s,W,H,f,sel){let on=null;const P=e=>{const r=s.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H]};
 s.addEventListener("pointerdown",e=>{const t=sel?e.target.closest(sel):s;if(!t)return;const[x,y]=P(e);if(f(x,y,0,t)===false)return;on=t;try{s.setPointerCapture(e.pointerId)}catch(_){}});
 s.addEventListener("pointermove",e=>{if(on){const[x,y]=P(e);f(x,y,1,on)}});const up=e=>{if(!on)return;const[x,y]=P(e),t=on;on=null;f(x,y,2,t)};s.addEventListener("pointerup",up);s.addEventListener("pointercancel",up);
 s.addEventListener("touchmove",e=>{if(on&&e.cancelable)e.preventDefault()},{passive:false})}
const simC=(v,a,b)=>Math.max(a,Math.min(b,v)),simL=(a,b,t)=>a+(b-a)*t;
/* mezcla dos colores #rrggbb */
const simMix=(a,b,t)=>{const h=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16)),A=h(a),B=h(b);return"#"+A.map((x,i)=>Math.round(simL(x,B[i],simC(t,0,1))).toString(16).padStart(2,"0")).join("")};
const simStars=(n,W,H,s)=>{let r=s||7,o="";for(let i=0;i<n;i++){r=(r*16807)%2147483647;const x=r%W;r=(r*16807)%2147483647;const y=r%H;o+=`<circle cx="${x}" cy="${y}" r="${(.7+i%4*.4).toFixed(1)}" fill="#fff" opacity="${(.5+i%3*.25).toFixed(2)}"/>`}return o};
const SIMF='font-family="Grandstander,sans-serif" font-weight="800"';
const simTx=(x,y,t,sz,c,an)=>`<text x="${x}" y="${y}" ${SIMF} font-size="${sz||15}" fill="${c||"#fff"}" text-anchor="${an||"middle"}">${t}</text>`;
