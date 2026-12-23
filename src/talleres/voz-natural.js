/* ========= Mejor voz: elige la voz más natural del dispositivo ========= */
/* En iPad/iPhone (iOS 17 o más) la lista trae voces «de juguete» (Eddy, Flo, Grandma, Rocko…) que suenan raro; se evitan. */
const VOZ_RARA=/\b(eddy|flo|grandma|grandpa|abuel[ao]|reed|rocko|sandy|shelley|albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|kathy|ralph|hysterical|deranged|pipe organ)\b/i;
const VOZ_BUENA=/premium|enhanced|mejorad|neural|natural|online|siri|google/i;
const VOZ_NOMBRES=/paulina|m[oó]nica|juan|marisol|ang[eé]lica|sabina|dalia|jorge|elvira|helena|laura|pablo|ximena|camila|isabela/i;
function vozScore(v,pref){const l=(v.lang||"").replace("_","-").toLowerCase(),n=(v.name||"")+" "+(v.voiceURI||"");let s=0;
 if(pref==="es"){if(l==="es-mx")s+=30;else if(l==="es-us"||l==="es-419")s+=22;else if(l==="es-es")s+=12;else if(l.startsWith("es"))s+=8;else return-999}
 else{if(l==="en-us")s+=30;else if(l==="en-gb")s+=20;else if(l.startsWith("en"))s+=10;else return-999;if(/samantha|ava|allison|susan|nicky|zoe|aria|jenny/i.test(n))s+=10}
 if(VOZ_RARA.test(n))s-=200;if(VOZ_BUENA.test(n))s+=40;if(pref==="es"&&VOZ_NOMBRES.test(n))s+=10;if(/compact/i.test(n))s-=5;return s}
function vocesDe(pref){return VOICES.map(v=>[vozScore(v,pref),v]).filter(x=>x[0]>-150).sort((a,b)=>b[0]-a[0]).map(x=>x[1])}
function vozId(v){return v.voiceURI||v.name}
function vozCalidad(v){const u=(v.voiceURI||"")+" "+v.name;return/premium/i.test(u)?" (premium) ⭐":/enhanced|mejorad/i.test(u)?" (mejorada) ⭐":/siri/i.test(u)?" (Siri) ⭐":/compact/i.test(u)?" (básica)":VOZ_BUENA.test(u)?" ⭐":""}
function vozElegida(pref){const k=pref==="es"?"voiceName":"voiceNameEn";if(S&&S[k]){const v=VOICES.find(v=>vozId(v)===S[k])||VOICES.find(v=>v.name===S[k]);if(v)return v}return vocesDe(pref)[0]||null}
const ES_IOS=typeof navigator!=="undefined"&&/iPad|iPhone|iPod|Macintosh/.test(navigator.userAgent||"")&&typeof document!=="undefined"&&"ontouchend" in document;
/* Los textos largos (biografías de santos, oraciones, lecturas) se leen por partes: Chrome y Android cortan la voz
   cuando un solo enunciado dura más de unos 15 segundos o pasa de cierto largo, y entonces «ya no suena». */
function vozPartes(t,max){max=max||160;const out=[];String(t).replace(/\s+/g," ").trim().replace(/([.!?;:…»)])\s+/g,"$1\n").split("\n").forEach(f=>{
 while(f.length>max){let k=f.lastIndexOf(", ",max);if(k<max*.4)k=f.lastIndexOf(" ",max);if(k<1)k=max;out.push(f.slice(0,k+1).trim());f=f.slice(k+1).trim()}
 if(!f)return;const L=out.length?out[out.length-1]:null;if(L!==null&&L.length+f.length+1<=max&&L.length<60)out[out.length-1]=L+" "+f;else out.push(f)});return out}
let VOZTOK=0,VOZU=[],VOZVIVA=0;
/* Una parte a la vez: la siguiente empieza cuando termina la anterior. Algunos celulares tiran la cola si se mandan
   todas juntas. Se guardan las partes en VOZU para que Chrome no las borre a medio camino, y si el celular nunca avisa
   que terminó una parte, se sigue con la otra cuando ya no está hablando. */
try{const _c=speechSynthesis.cancel.bind(speechSynthesis);speechSynthesis.cancel=function(){VOZTOK++;return _c()}}catch(e){}
/* Dos idiomas en la misma lectura: cada tramo con su voz. o={pitch: tono, fin: qué hacer al terminar} */
function vozTramos(t,pref){const out=[];String(t).split(/(\u2063[^\u2064]*\u2064?)/).forEach(x=>{if(!x)return;const en=x[0]===EN0,s=x.replace(/[\u2063\u2064]/g,"");if(/[\p{L}\p{N}]/u.test(s))vozPartes(s).forEach(f=>out.push([f,en?"en":pref]))});return out}
function vozCola(t,pref,rate,o){o=o||{};speechSynthesis.cancel();const tok=++VOZTOK,VO={},vz=p=>p in VO?VO[p]:(VO[p]=vozElegida(p)),ps=vozTramos(t,pref);VOZU=[];if(!ps.length){if(o.fin)o.fin();return}VOZVIVA=tok;let i=0,wd=0;
 const next=()=>{clearInterval(wd);if(tok!==VOZTOK||i>=ps.length){if(VOZVIVA===tok)VOZVIVA=0;if(tok===VOZTOK){try{vozMarca("")}catch(e){}if(o.fin){const z=o.fin;o.fin=null;z()}}return}const[f,pf]=ps[i++],v=vz(pf),u=new SpeechSynthesisUtterance(f);VOZU.push(u);
  if(v){u.voice=v;u.lang=v.lang}else u.lang=pf==="es"?"es-MX":"en-US";u.rate=pf===pref?rate:ES_IOS?.92:.84;u.pitch=o.pitch||1;
  let gone=false;const go=()=>{if(gone)return;gone=true;clearInterval(wd);if(tok===VOZTOK)setTimeout(next,40)};
  u.onend=go;u.onerror=e=>{if(e&&(e.error==="interrupted"||e.error==="canceled"))return;go()};
  const t0=Date.now();let quiet=0;
  wd=setInterval(()=>{if(tok!==VOZTOK)return clearInterval(wd);quiet=speechSynthesis.speaking||speechSynthesis.pending?0:quiet+1;if(Date.now()-t0>1500&&quiet>=2)go()},500);
  speechSynthesis.speak(u);try{vozMarca(f)}catch(e){}};
 next()}
say=function(t,force){if(!force&&!S.voice)return;try{vozCola(clean(t),"es",ES_IOS?1:.92)}catch(e){}};
if(typeof sayEn==="function")sayEn=function(t,o){try{vozCola(t,"en",o&&o.rate||(ES_IOS?.9:.8),o)}catch(e){}};
/* lo que está en inglés no pasa por los arreglos del español (guiones, signos de cuentas…) */
{const _cl=clean;clean=function(t){t=strip(t);if(t.indexOf(EN0)<0)return _cl(t);return t.split(/(\u2063[^\u2064]*\u2064)/).map(x=>x[0]===EN0?x:" "+_cl(x)+" ").join("").replace(/ {2,}/g," ").trim()}}
/* ajuste en la Zona de papás */
function vozPanel(){try{loadVoices()}catch(e){}const vs=vocesDe("es"),cur=vozElegida("es");
 return`<section class="panel"><h2>🗣️ Voz de la app</h2>${vs.length?`<label class="voz-l">Voz en español: <select id="optvozname"><option value="">Automática (la más natural${cur?": "+esc(cur.name):""})</option>${vs.map(v=>`<option value="${esc(vozId(v))}"${S.voiceName===vozId(v)||S.voiceName===v.name&&!vs.some(w=>vozId(w)===S.voiceName)&&vs.find(w=>w.name===v.name)===v?" selected":""}>${esc(v.name)} · ${esc(v.lang)}${vozCalidad(v)}</option>`).join("")}</select></label><p class="note">Este dispositivo le da a la app ${vs.length} ${vs.length===1?"voz":"voces"} en español. ${ES_IOS?"En iPad y iPhone, Apple solo deja que las páginas web usen algunas voces: las de Siri nunca aparecen, y si abriste la escuelita desde el icono de la pantalla de inicio pueden salir menos que en Safari.":""}</p><div class="row"><button class="btn ghost" data-act="vozprobar">▶️ Probar la voz</button></div>`:`<p class="note">Este dispositivo todavía no muestra voces en español.</p>`}
<details${ES_IOS?" open":""}><summary>¿La voz suena robótica? Instala una voz mejor (gratis)</summary><p class="note"><b>En iPad o iPhone:</b> abre <b>Ajustes → Accesibilidad → Contenido leído → Voces → Español → México</b> (o Estados Unidos). Toca <b>Paulina</b>, <b>Angélica</b> o <b>Mónica</b> y descarga la versión <b>«Mejorada»</b> o <b>«Premium»</b>. Después cierra la app y vuelve a abrirla: la app la usará sola.</p><p class="note"><b>En Android:</b> Ajustes → Accesibilidad → Texto a voz → Motor de Google → instala la voz en español (México o Estados Unidos).</p><p class="note"><b>En computadora:</b> Chrome y Edge suelen traer voces naturales en línea, como «Google español» o «Microsoft Dalia Online».</p></details></section>`}
ACT.vozprobar=()=>say("¡Hola! Soy la voz de la Escuelita Colibrí. Vamos a aprender juntos, con la ayuda de Dios.",true);
if(typeof document!=="undefined")document.addEventListener("change",e=>{if(e.target.id==="optvozname"){S.voiceName=e.target.value||null;try{save()}catch(x){}say("Así sonará la voz de la app.",true)}});
