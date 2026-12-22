/* ---------- Esperar a que termine la voz (opcional, en la Zona de papás) ----------
   Con S.vozEsp encendido y la voz activa, en las lecciones los botones «Siguiente», «¡A practicar!» y «Continuar»
   quedan apagados mientras la voz lee. Se sueltan solos cuando la voz termina, si el celular no llega a hablar
   (para que los niños nunca se queden atorados) o, como último recurso, al pasar el tiempo que tardaría la lectura. */
const VESP={on:false,t0:0,max:0,quiet:0,iv:0};
function vespHablando(){try{if(typeof VOZVIVA!=="undefined"&&VOZVIVA&&VOZVIVA===VOZTOK)return true;if(speechSynthesis.speaking||speechSynthesis.pending)return true;if(typeof VN!=="undefined"&&VN.playing)return true}catch(e){}return false}
function vespSet(on){VESP.on=on;document.body.classList.toggle("voz-espera",on);if(!on){clearInterval(VESP.iv);VESP.iv=0}}
function vespStart(t){if(!S.vozEsp||!S.voice||!LS)return;const n=String(t||"").length;if(!n)return;
 VESP.t0=Date.now();VESP.max=Math.min(300000,4000+n*110);VESP.quiet=0;vespSet(true);clearInterval(VESP.iv);
 VESP.iv=setInterval(()=>{const dt=Date.now()-VESP.t0;VESP.quiet=vespHablando()?0:VESP.quiet+1;
  if(dt>VESP.max||(dt>1500&&VESP.quiet>=3))vespSet(false)},300)}
{const _say=say;say=function(t,force){VESP.inSay=true;let r;try{r=_say.apply(this,arguments)}finally{VESP.inSay=false}if(force||S.voice)vespStart(t);return r}}
/* al salir de la lección (begin calla la voz) o al callarla, se suelta el candado */
try{const _c=speechSynthesis.cancel.bind(speechSynthesis);speechSynthesis.cancel=function(){if(VESP.on&&Date.now()-VESP.t0>400&&!VESP.inSay)vespSet(false);return _c()}}catch(e){}
/* por si alguien toca el botón de todos modos (o con el teclado) */
for(const k of ["next","cont","practice"]){const f=ACT[k];if(f)ACT[k]=function(){if(VESP.on)return;return f.apply(this,arguments)}}
document.addEventListener("change",e=>{if(e.target.id==="optvozesp"){S.vozEsp=e.target.checked;save();if(!S.vozEsp)vespSet(false)}});
(function(){const st=document.createElement("style");st.textContent=`body.voz-espera [data-act="next"],body.voz-espera [data-act="cont"],body.voz-espera [data-act="practice"]{opacity:.45;pointer-events:none;filter:grayscale(.6);position:relative}
body.voz-espera [data-act="next"]::after,body.voz-espera [data-act="cont"]::after,body.voz-espera [data-act="practice"]::after{content:"🔊";margin-left:6px;animation:vesp 1s ease-in-out infinite}
@keyframes vesp{50%{opacity:.3}}@media (prefers-reduced-motion:reduce){body.voz-espera [data-act]::after{animation:none}}`;document.head.appendChild(st)})();
/* la lectura automática empieza 250 ms después de dibujar la página: el candado se pone desde ese momento */
{const _auto=auto;auto=function(t){const r=_auto.apply(this,arguments);if(S.voice)vespStart(t);return r}}
