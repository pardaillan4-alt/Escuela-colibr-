/* ---------- Versión de la app ----------
   La página sabe qué versión es (APP_V y APP_F los escribe build.sh a partir de sw.js). Cuando el aparato ya bajó una más nueva,
   sale un aviso con un botón para abrirla. Si el niño está a media lección o práctica, el aviso espera a que vuelva al inicio. */
const APV={reg:null,t:Date.now(),hay:0,no:0};
const apvN=()=>typeof APP_V==="number"?APP_V:0;
/* la versión más nueva que ya está guardada en el aparato */
const apvGuardada=()=>"caches"in window?caches.keys().then(k=>Math.max(0,...k.map(x=>+((x.match(/^colibri-v(\d+)$/)||[])[1]||0)))).catch(()=>0):Promise.resolve(0);
const apvMira=()=>apvGuardada().then(n=>{if(n>apvN()){APV.hay=n;apvAviso()}return n});
function apvAviso(){if(!APV.hay||APV.no||document.getElementById("apv")||!(MODE==="parents"||TAB==="home"&&document.querySelector("#app .hero,#app [data-act=\"subj\"]")&&!LS))return;const d=document.createElement("div");d.id="apv";d.setAttribute("role","status");
 d.innerHTML=`<p>${ilu("✨")}<b>Hay una versión nueva</b></p><button type="button" class="btn" data-act="apvya">Abrirla</button><button type="button" class="apv-x" data-act="apvno" aria-label="Después">✕</button>`;document.body.appendChild(d)}
/* build.sh llama a esta función cuando ya quedó registrado sw.js */
function apvSW(reg){APV.reg=reg;navigator.serviceWorker.addEventListener("controllerchange",()=>setTimeout(apvMira,500));
 const rev=()=>{if(document.visibilityState!=="visible"||Date.now()-APV.t<6e5)return;APV.t=Date.now();reg.update().catch(()=>{});apvMira()};document.addEventListener("visibilitychange",rev);setInterval(rev,18e5)}
Object.assign(ACT,{apvya:()=>{try{speechSynthesis.cancel()}catch(e){}location.reload()},
 apvno:()=>{APV.no=1;const d=document.getElementById("apv");if(d)d.remove()},
 apvbus:()=>{const m=document.getElementById("apvm");if(!m)return;const di=t=>{m.innerHTML=t};if(!APV.reg){di("Aquí no hace falta buscar: esta copia siempre abre la última versión que se guardó en ella.");return}di("Buscando…");
  APV.reg.update().then(()=>{const i=APV.reg.installing||APV.reg.waiting,fin=()=>apvGuardada().then(n=>{if(n>apvN()){APV.no=0;APV.hay=n;di(`Ya está lista la versión ${n}. <button type="button" class="mini-btn" data-act="apvya">Abrirla</button>`)}else di("Ya tienes la más nueva.")});
   if(!i){setTimeout(fin,700);return}di("Bajando la versión nueva. Puede tardar un minuto…");i.addEventListener("statechange",()=>{if(i.state==="activated")setTimeout(fin,300);else if(i.state==="redundant")di("No se pudo bajar completa. Inténtalo otra vez con mejor conexión.")})}).catch(()=>di("No hay conexión. Inténtalo más tarde."))}});
{const _h=home;home=function(){const r=_h.apply(this,arguments);if(APV.hay)setTimeout(apvAviso,350);return r}}
{const _p=parents;parents=function(){const r=_p.apply(this,arguments);try{const a=$("#app"),q=a&&[...a.querySelectorAll(":scope > section.panel")].find(s=>/^Ajustes/.test((s.querySelector("h2")||{}).textContent||""));
 const h=`<section class="panel" id="apvp"><h2>Versión de la app</h2><p>${apvN()?`Este aparato tiene la <b>versión ${apvN()}</b>, del ${esc(APP_F)}.`:"Versión de prueba."}</p><div class="row"><button class="btn ghost" data-act="apvbus" style="--sc:var(--mat)">Buscar versión nueva</button></div><p class="note" id="apvm" role="status"></p></section>`;
 if(q)q.insertAdjacentHTML("afterend",h);else if(a)a.insertAdjacentHTML("beforeend",h);foldPanels()}catch(e){}return r}}
