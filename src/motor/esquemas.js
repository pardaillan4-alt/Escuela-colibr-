/* ========= Esquemas: dibujos con sus partes señaladas =========
     >esquema ojo          dibujo completo con sus partes numeradas
     >esquema ojo 1,3,4    solo esas partes
   Cada esquema: EQ.x={t:"título",h:alto,s:()=>dibujo SVG de 360 de ancho,p:[[xBolita,yBolita,xParte,yParte,"Nombre","para qué sirve"],…]}
   Se toca una parte para oírla y hay un juego de «¡Encuéntralo!». */
const EQ={};
const EQC=["#2563c9","#c2410c","#15803d","#7c3aed","#b91c5c","#0e7490","#a16207","#475569","#be123c"];
GD.esquema=a=>{const m=a.trim().match(/^(\S+)\s*([\d,\s]*)$/),e=m&&EQ[m[1]];if(!e)throw Error("no existe el esquema «"+a+"»");
 const N=m[2].trim()?m[2].split(",").map(n=>+n-1):e.p.map((x,i)=>i),P=N.map(i=>{if(!e.p[i])throw Error("el esquema «"+m[1]+"» no tiene parte "+(i+1));return e.p[i]});
 const pins=P.map(([bx,by,x,y],i)=>{const d=Math.hypot(x-bx,y-by)||1,ux=(x-bx)/d,uy=(y-by)/d,k=EQC[i%EQC.length];return`<g class="eqp" data-act="eqt" data-v="${i}" style="--k:${k}"><path d="M${(bx+ux*13).toFixed(1)} ${(by+uy*13).toFixed(1)}L${x} ${y}" class="eql0"/><path d="M${(bx+ux*13).toFixed(1)} ${(by+uy*13).toFixed(1)}L${x} ${y}" class="eql"/><circle cx="${x}" cy="${y}" r="4.500" class="eqd"/><circle cx="${bx}" cy="${by}" r="21" fill="transparent"/><circle cx="${bx}" cy="${by}" r="14" class="eqb"/><text x="${bx}" y="${by+5.500}" class="eqn">${i+1}</text></g>`}).join("");
 return{h:gdWrap("esquema",`<div class="eqs"><svg viewBox="0 0 360 ${e.h}" role="img" aria-label="${gdEsc(e.t)}">${e.s()}${typeof EQM!=="undefined"&&EQM[m[1]]&&!simCalm()?EQM[m[1]]():""}${pins}</svg></div><p class="eqq" hidden></p><ol class="eqo">${P.map((x,i)=>`<li style="--k:${EQC[i%EQC.length]}">${gb("eqi",`<i>${i+1}</i><span><b>${gdMd(x[4])}</b>${x[5]?`<small>${gdMd(gdCap(x[5]))}</small>`:""}</span>`,gdPlain(x[4])+(x[5]?": "+gdPlain(x[5]):""))}</li>`).join("")}</ol>${P.length>2?`<button type="button" class="eqg" data-act="eqj">${ilu("🎯")}<span>Jugar: ¡encuéntralo!</span></button>`:""}`),s:gdPlain(e.t)+". "+P.map((x,i)=>`${i+1}: ${gdPlain(x[4])}${x[5]?", "+gdPlain(x[5]):""}`).join(". ")+"."}};
/* tocar una bolita o un nombre */
const eqBox=b=>b.closest(".gd-esquema"),eqOn=(w,i)=>{w.querySelectorAll(".eqp").forEach((g,j)=>g.classList.toggle("on",j===i));w.querySelectorAll(".eqo>li").forEach((g,j)=>g.classList.toggle("on",j===i))};
ACT.eqt=(v,b)=>{const w=eqBox(b),i=+v;if(!w._q){eqOn(w,i);say(w.querySelectorAll(".eqi")[i].dataset.s,true);return}
 const q=w._q;if(i===q.l[0]){SND.ok();eqOn(w,i);w.querySelectorAll(".eqo>li")[i].classList.add("ya");w.querySelectorAll(".eqp")[i].classList.add("ya");q.l.shift();if(q.l.length)eqAsk(w,q.m?"":"¡Eso es! ");else{const t=q.f?`¡Encontraste todas! Te equivocaste ${q.f===1?"una vez":q.f+" veces"}.`:"¡Encontraste todas sin fallar! ¡Excelente!";eqFin(w);const p=w.querySelector(".eqq");p.hidden=false;p.className="eqq fin";p.textContent=t;say(t,true)}q.m=0}
 else{SND.bad();q.f++;q.m=1;const g=w.querySelectorAll(".eqp")[i];g.classList.add("mal");setTimeout(()=>g.classList.remove("mal"),500);eqAsk(w,"Esa no es. ")}};
const eqAsk=(w,pre)=>{const n=w.querySelectorAll(".eqi b")[w._q.l[0]].textContent,p=w.querySelector(".eqq");p.hidden=false;p.className="eqq";p.innerHTML=`${gdEsc(pre)}Toca en el dibujo: <b>${gdEsc(n)}</b>`;say(pre+"Toca: "+n,true)};
const eqFin=w=>{w._q=null;w.classList.remove("jug");w.querySelectorAll(".ya").forEach(x=>x.classList.remove("ya"));w.querySelector(".eqg span").textContent="Jugar otra vez"};
ACT.eqj=(v,b)=>{const w=eqBox(b);if(w._q){eqFin(w);w.querySelector(".eqq").hidden=true;b.querySelector("span").textContent="Jugar: ¡encuéntralo!";return}
 const n=w.querySelectorAll(".eqp").length,l=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=Math.random()*(i+1)|0;[l[i],l[j]]=[l[j],l[i]]}w._q={l,f:0,m:0};w.classList.add("jug");eqOn(w,-1);b.querySelector("span").textContent="Dejar de jugar";eqAsk(w,"")};

/* ---------- Ayudantes de dibujo ---------- */
const EQH=(()=>{let nid=0;
const s0=(s,w)=>s?` stroke="${s}" stroke-width="${w||2.5}" stroke-linecap="round" stroke-linejoin="round"`:"";
const p=(d,f,s,w,x)=>`<path d="${d}" fill="${f||"none"}"${s0(s,w)}${x?" "+x:""}/>`;
const c=(x,y,r,f,s,w,k)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f||"none"}"${s0(s,w)}${k?" "+k:""}/>`;
const e=(x,y,a,b,f,s,w,r,k)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f||"none"}"${s0(s,w)}${r?` transform="rotate(${r} ${x} ${y})"`:""}${k?" "+k:""}/>`;
const r=(x,y,w,h,q,f,s,k,z)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f||"none"}"${s0(s,k)}${z?" "+z:""}/>`;
const g=(t,h,k)=>`<g transform="${t}"${k?" "+k:""}>${h}</g>`;
const t=(x,y,s,z,f,a)=>`<text x="${x}" y="${y}" font-size="${z||13}" fill="${f||"#22324a"}" text-anchor="${a||"middle"}" style="font-family:var(--display);font-weight:700">${s}</text>`;
const L=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join("");
const fondo=(h,a,b)=>{const i="eqf"+(++nid);return`<defs><linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a||"#eef7ff"}"/><stop offset="1" stop-color="${b||"#dcecf9"}"/></linearGradient></defs><rect width="360" height="${h}" fill="url(#${i})"/>`};
const flecha=(x1,y1,x2,y2,k,w)=>{const a=Math.atan2(y2-y1,x2-x1),q=8+(w||3)*1.2,z=(d)=>`${(x2-q*Math.cos(a+d)).toFixed(1)} ${(y2-q*Math.sin(a+d)).toFixed(1)}`;return p(`M${x1} ${y1}L${x2} ${y2}`,"",k,w||3)+p(`M${z(.5)}L${x2} ${y2}L${z(-.5)}`,"",k,w||3)};
/* piezas que se mueven (el movimiento está en el CSS; con «reducir movimiento» se quedan quietas) */
const ori=(x,y)=>`transform-origin:${x}px ${y}px`,mg=(k,st,h)=>`<g class="${k}" style="${st}">${h}</g>`,mv={
 gir:(x,y,s,h,rev)=>mg("eqr",`${ori(x,y)};animation-duration:${s}s${rev?";animation-direction:reverse":""}`,h),            /* da vueltas */
 pau:(x,y,s,h,v)=>mg("eqrp",`${ori(x,y)};animation-duration:${s}s;--v:${v||360}deg`,h),                                    /* descansa y da la vuelta */
 mec:(x,y,s,a,h)=>mg("eqm",`${ori(x,y)};animation-duration:${s}s;--a:${a}deg`,h),                                          /* se mece */
 lat:(x,y,s,k,h)=>mg("eql8",`${ori(x,y)};animation-duration:${s}s;--k8:${k}`,h),                                           /* crece y se achica */
 ond:(x,y,s,k,h)=>mg("eqc",`${ori(x,y)};animation-duration:${s}s;--k8:${k}`,h),                                            /* ondea a lo ancho: colas, banderas */
 bri:(s,a,b,h)=>mg("eqg8",`animation-duration:${s}s;--o1:${a};--o2:${b}`,h),                                               /* brilla */
 flo:(s,x,y,h,d)=>mg("eqfl",`animation-duration:${s}s;--x8:${x}px;--y8:${y}px${d?`;animation-delay:-${d}s`:""}`,h),        /* va y viene */
 des:(s,x,h)=>mg("eqx",`animation-duration:${s}s;--x8:${x}px`,h),                                                          /* corre sin parar (olas) */
 fla:(x,y,h,d)=>mg("eqfm",`${ori(x,y)}${d?`;animation-delay:-${d}s`:""}`,h),                                               /* flama */
 vib:h=>mg("eqv","",h),                                                                                                    /* vibra */
 flu:(d,k,w,ds,s,o)=>simCalm()?"":`<path d="${d}" fill="none" stroke="${k}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${ds}" class="eqf" style="--d8:${ds.split(" ").reduce((a,b)=>a+ +b,0)}px;animation-duration:${s}s"${o?` opacity="${o}"`:""}/>`,  /* corriente */
 va:(d,s,b,h,rot)=>`<g opacity="0">${h}<animateMotion dur="${s}s" begin="${b}s" repeatCount="indefinite" path="${d}"${rot?' rotate="auto"':""}/><animate attributeName="opacity" dur="${s}s" begin="${b}s" repeatCount="indefinite" values="0;1;1;0" keyTimes="0;.12;.86;1"/></g>`}; /* viaja por un camino */
return{p,c,e,r,g,t,L,fondo,flecha,mv,HUE:"#fbf3df",HUS:"#c9b583",PIEL:"#e0a980",PIES:"#b9784d"}})();

/* ---------- Dibujos ---------- */
(()=>{const{p,c,e,r,g,t,L,fondo,flecha,HUE,HUS,PIEL,PIES}=EQH;

/* ===== Cuerpo ===== */
EQ.ojo={t:"El ojo por dentro",h:236,s:()=>fondo(236)+
 g("translate(20 88)",p("M12 64V34","","#8a5a34",7)+c(12,20,19,"#4fae5c","#2f7d3f",2.5)+c(4,14,3,"#e5484d")+c(18,24,3,"#e5484d")+c(15,10,3,"#e5484d"))+
 p("M36 92L148 120L268 170","","#f0b000",2.5,'stroke-dasharray="6 5"')+p("M36 150L148 122L268 74","","#f0b000",2.5,'stroke-dasharray="6 5"')+
 p("M286 122Q316 128 348 118","","#d99a3c",22)+p("M286 122Q316 128 348 118","","#f6c36b",15)+p("M292 120q26 6 54-3M292 126q26 6 54-3","","#d99a3c",1.5)+
 c(206,120,84,"#fffaf4","#d8b9ad",4)+c(206,120,74,"#e6f2fb")+
 p("M168 56A74 74 0 1 1 168 184","","#ea8f6c",9)+p("M196 50A71 71 0 0 1 277 120","","#c9503f",1.6)+p("M196 190A71 71 0 0 0 277 124","","#c9503f",1.6)+
 p("M140 74Q98 120 140 166Q126 120 140 74Z","#cfe8f7","#6fa8d0",3)+
 p("M146 80Q141 92 143 104","","#7a4b2b",10)+p("M146 160Q141 148 143 136","","#7a4b2b",10)+EQH.mv.lat(143,120,3.4,1.35,e(143,120,4.5,13,"#111"))+
 e(166,120,13,31,"#bfe3f5","#5e9cc4",3)+p("M162 100q-5 18 0 36","","#fff",3)+
 g("translate(262 122) rotate(180)",p("M0 26V12","","#8a5a34",4)+c(0,4,10,"#4fae5c","#2f7d3f",1.5)),
 p:[[96,44,116,104,"Córnea","ventana transparente que lo protege"],[150,24,145,88,"Iris","la parte de color; abre y cierra la pupila"],[112,206,143,126,"Pupila","el agujerito por donde entra la luz"],[182,212,168,146,"Cristalino","una lente que enfoca, como la de la cámara"],[316,58,274,84,"Retina","la pantalla donde se forma la imagen, ¡de cabeza!"],[330,172,322,126,"Nervio óptico","el cable que lleva el mensaje al cerebro"]]};
EQ.oido={t:"El oído por dentro",h:236,s:()=>fondo(236,"#fbe6d8","#f3cdb0")+
 r(0,0,74,236,0,"#eef7ff")+p("M74 0Q66 60 78 92V134Q66 170 74 236","","#d9a27c",3)+
 p("M78 92C60 34 20 40 16 90C14 130 32 190 58 190C76 190 74 164 74 150L78 134Z",PIEL,PIES,3.5)+p("M66 74C48 56 32 68 32 98C32 128 44 150 54 160M62 98Q46 96 48 116Q50 130 62 132","",PIES,3)+
 r(66,96,116,34,14,"#fff5ec","#d9a27c",2.5)+r(60,99,22,28,8,"#fff5ec")+
 e(212,112,33,38,"#fff5ec","#d9a27c",2.5)+EQH.mv.vib(p("M180 92q9 21 0 42","","#d9534f",6))+
 p("M185 113L197 92","",HUS,11)+p("M185 113L197 92","","#fffaf0",7)+p("M197 92Q210 86 212 100L208 114","",HUS,11)+p("M197 92Q210 86 212 100L208 114","","#fffaf0",7)+p("M210 116L232 106M210 116L232 122M233 100V128","",HUS,8)+p("M210 116L232 106M210 116L232 122M233 100V128","","#fffaf0",4.5)+
 p("M250 100C236 46 276 36 270 96M262 100C272 40 312 52 288 100M256 102C216 62 236 52 266 94","","#8b6bd6",10)+p("M250 100C236 46 276 36 270 96M262 100C272 40 312 52 288 100M256 102C216 62 236 52 266 94","","#b9a3ec",6)+
 p("M240 116C238 92 310 78 316 122C320 160 262 168 260 134C259 112 296 110 295 130C294 142 276 142 277 132","","#6d4dc0",18)+p("M240 116C238 92 310 78 316 122C320 160 262 168 260 134C259 112 296 110 295 130C294 142 276 142 277 132","","#a78bea",13)+
 p("M314 108Q334 96 360 96","","#d99a3c",18)+p("M314 108Q334 96 360 96","","#f6c36b",12)+
 L(3,i=>p(`M${4+i*0} ${100-i*0}`,""))+p("M2 100q7 14 0 28M-8 92q12 22 0 44","","#2f7fd6",3),
 p:[[34,214,44,170,"Oreja","junta el sonido como un embudo"],[122,58,126,108,"Canal","el túnel por donde viaja el sonido"],[166,186,181,128,"Tímpano","una telita que vibra como tambor"],[204,38,204,92,"Huesecillos","tres huesitos que pasan la vibración"],[284,30,284,66,"Canales del equilibrio","te avisan si te vas de lado"],[284,208,284,156,"Caracol","convierte la vibración en mensaje"],[334,60,340,98,"Nervio","lleva el mensaje al cerebro"]]};
EQ.piel={t:"La piel por dentro",h:240,s:()=>fondo(240,"#eef7ff","#eef7ff")+
 p("M14 66Q60 58 106 66T198 66T290 66T346 66V94Q310 104 280 94T200 94T120 94T14 94Z","#d79a6b","#a96f45",2.5)+p("M14 74h332","","#c4865a",1.5,'opacity=".6"')+
 p("M14 94Q60 104 90 94T160 94T240 94T310 94T346 94V172H14Z","#f7bfae","#dd8f7b",2)+
 r(14,172,332,56,0,"#fbe08a")+L(12,i=>c(28+i*28,188+(i%2)*4,14,"#ffeaa6","#e6bf4f",2))+L(12,i=>c(16+i*29,214,13,"#ffeaa6","#e6bf4f",2))+
 p("M14 178Q90 168 160 178T346 172","","#d13b40",6)+p("M14 188Q90 178 160 188T346 182","","#3f6fd1",6)+p("M150 178Q146 140 152 112M158 188Q164 146 160 114M152 112q4-8 8 2","","#d13b40",3)+
 p("M76 16Q84 70 92 150","","#5a3a24",6)+e(93,154,9,12,"#7a4b2b","#4a2e1d",2)+p("M80 90Q82 130 82 156Q92 176 104 158Q102 120 98 92","","#c98770",3)+
 p("M212 66V120Q212 134 224 134T236 144T222 152T210 160T226 166T240 158","","#2f86c9",9)+p("M212 66V120Q212 134 224 134T236 144T222 152T210 160T226 166T240 158","","#8ccbf3",5)+p("M212 40q-9 13 0 18q9-5 0-18z","#5ab4ee","#2f86c9",2)+
 p("M300 226Q296 170 290 140Q284 116 276 106M290 140Q300 120 308 106M294 160Q312 142 324 128","","#d99300",4)+c(276,104,5,"#ffc933","#d99300",2)+c(308,104,5,"#ffc933","#d99300",2)+c(325,126,5,"#ffc933","#d99300",2),
 p:[[36,28,46,80,"Epidermis","la capa de afuera; te cubre y protege"],[36,132,60,132,"Dermis","la capa de en medio, donde pasa todo"],[132,214,150,198,"Grasa","te guarda el calor, como cobija"],[118,24,82,56,"Pelo","crece desde adentro de la piel"],[246,30,214,76,"Glándula del sudor","saca agua para refrescarte"],[334,86,310,104,"Nervio","siente calor, frío, dolor y caricias"],[176,136,158,140,"Vasos sanguíneos","traen alimento y oxígeno"]]};
EQ.rodilla={t:"La rodilla: una articulación",h:250,s:()=>fondo(250)+
 p("M112 0Q92 80 118 130Q96 180 122 250H256Q276 180 250 128Q272 70 256 0Z","#f2cfb1","#d9a27c",3)+
 p("M126 0Q116 60 126 92Q150 86 168 0Z","#e5676b","#b33a40",2.5)+p("M126 92Q118 120 134 150Q142 168 160 176","","#fff3d6",11)+p("M126 92Q118 120 134 150Q142 168 160 176","","#d9c08a",1.5)+
 p("M176 0H226L230 74Q252 88 246 112Q236 136 204 130Q170 138 160 112Q156 86 174 72Z",HUE,HUS,3)+
 p("M160 176Q158 156 182 154H226Q250 156 246 178Q236 192 230 250H178Q174 196 160 176Z",HUE,HUS,3)+
 p("M158 114Q170 142 204 134Q238 140 248 112","","#8cc7ea",8)+p("M160 160Q180 150 204 151Q230 150 246 160","","#8cc7ea",8)+
 p("M166 146Q204 138 242 146","","#c9ecff",9,'opacity=".95"')+
 p("M244 92Q266 140 242 192","","#caa85e",13)+p("M244 92Q266 140 242 192","","#fbeec4",9)+
 e(132,120,12,22,HUE,HUS,3,-12),
 p:[[300,40,212,40,"Fémur","el hueso del muslo, el más largo del cuerpo"],[48,120,126,118,"Rótula","un escudo al frente de la rodilla"],[316,112,240,126,"Cartílago","la almohadilla lisa que evita que se rocen"],[46,180,176,146,"Líquido","aceita la rodilla para que resbale"],[318,172,252,162,"Ligamento","la liga que amarra un hueso con otro"],[300,226,212,214,"Tibia","el hueso de la pierna"],[46,40,136,40,"Músculo","jala el hueso para moverlo"]]};
EQ.hueso={t:"Un hueso por dentro",h:206,s:()=>fondo(206)+
 p("M60 70Q34 40 58 24Q84 14 100 44Q112 62 140 66H222Q250 62 260 44Q278 14 304 24Q326 40 300 72Q334 84 326 112Q312 138 280 118Q262 104 226 104H138Q104 104 84 118Q50 138 36 112Q28 84 60 70Z",HUE,HUS,3.5)+
 p("M58 24Q84 14 98 40Q80 52 60 68Q34 40 58 24ZM60 72Q84 88 84 116Q50 138 36 112Q28 84 60 72Z","#a8d8f0","#6fb0d6",3)+
 p("M108 58Q124 74 146 76H218Q240 74 252 58Q268 40 290 40Q306 52 284 74Q312 88 306 106Q290 116 266 100Q250 94 220 94H142Q124 94 108 104Q96 84 108 58Z","#f3d9b0","#cfae78",2)+
 L(26,i=>{const x=[112,120,116,126,122,262,272,282,292,276,286,264,254,270,296,288,280,300,258,274,290,266,284,248,240,278][i],y=[70,64,80,76,90,54,48,46,50,60,60,68,64,74,58,92,84,96,80,92,100,86,102,84,80,68][i];return c(x,y,3,"#fff3d6","#cfae78",1.2)})+
 p("M140 80H222Q232 80 232 85T222 90H140Q130 90 130 85T140 80Z","#d9434e","#a82633",2)+p("M150 84h64","","#f7a5ab",2)+
 p("M186 150Q176 122 186 104V90","","#d13b40",6)+p("M200 152Q196 124 198 92","","#3f6fd1",5),
 p:[[176,34,176,70,"Hueso duro","la parte de afuera, fuerte como piedra"],[330,40,284,58,"Hueso esponjoso","con hoyitos: es fuerte, pero ligero"],[122,150,162,86,"Médula","aquí se fabrica la sangre"],[24,150,46,104,"Cartílago","la puntita lisa que no se desgasta"],[238,164,196,132,"Vasos sanguíneos","el hueso está vivo: necesita alimento"]]};
EQ.sangre={t:"Una gota de sangre en el microscopio",h:214,s:()=>{const G=(x,y,q,z)=>EQH.mv.flo(3+(x*7+y)%16/10,9,(x+y)%3-1,g(`translate(${x} ${y}) rotate(${q}) scale(${z||1})`,e(0,0,23,19,"#dc4046","#a5242c",2.5)+e(0,1,11,8,"#b62f36")),(x+y)%4);return fondo(214,"#fff3e0","#fbe3bf")+
 r(0,0,360,16,0,"#e98c8f")+r(0,198,360,16,0,"#e98c8f")+p("M0 16H360M0 198H360","","#b94a50",3)+
 G(46,56,-20)+G(104,42,16)+G(74,108,30)+G(38,158,-8)+G(110,168,22)+G(250,46,-30)+G(306,72,12)+G(330,132,-24)+G(268,168,10)+G(316,176,34,.9)+G(150,72,40,.9)+
 c(196,116,37,"#f4f1fb","#8f83c4",3)+L(9,i=>c(196+30*Math.cos(i*.7),116+30*Math.sin(i*.7),2.2,"#b7aedd"))+p("M178 108q0-18 16-14t10 16q14-6 18 6t-12 14q-8 12-20 4t-12-26z","#8a78cf","#5d4bab",2.5)+
 L(6,i=>{const x=[142,152,238,232,128,276][i],y=[126,140,90,150,118,112][i];return p(`M${x} ${y-6}l7 3 1 8-7 4-7-4 0-7z`,"#f3b63f","#b57a12",2)})},
 p:[[62,20,48,50,"Glóbulos rojos","llevan el oxígeno; por ellos la sangre es roja"],[196,24,196,84,"Glóbulo blanco","soldado que ataca a los microbios"],[150,186,144,134,"Plaquetas","tapan las heridas: hacen la costra"],[336,28,346,102,"Plasma","el líquido amarillito donde todos viajan"]]};
EQ.neurona={t:"Una neurona: la mensajera del cerebro",h:206,s:()=>fondo(206,"#f3f0ff","#e2dcfa")+
 p("M86 98C60 80 48 50 26 44M60 70Q50 60 52 36M86 98C56 100 34 98 12 112M44 102Q30 92 14 90M86 104C64 126 52 150 32 164M62 128Q62 150 72 176M96 92Q98 60 112 34M102 62Q90 48 88 28","","#5d4bab",9)+
 p("M86 98C60 80 48 50 26 44M60 70Q50 60 52 36M86 98C56 100 34 98 12 112M44 102Q30 92 14 90M86 104C64 126 52 150 32 164M62 128Q62 150 72 176M96 92Q98 60 112 34M102 62Q90 48 88 28","","#a78bea",5)+
 p("M120 104H290","","#5d4bab",10)+p("M120 104H290","","#a78bea",6)+
 p("M76 84Q98 62 118 84Q138 104 116 124Q94 142 78 122Q62 104 76 84Z","#a78bea","#5d4bab",3.5)+c(98,103,14,"#5d4bab")+c(94,99,4,"#c9b8f7")+
 L(4,i=>r(138+i*38,92,32,24,11,"#ffd98a","#c9962f",3))+
 p("M290 104C310 96 314 70 334 58M296 102C318 104 326 100 342 104M290 106C310 116 314 138 332 150","","#5d4bab",9)+p("M290 104C310 96 314 70 334 58M296 102C318 104 326 100 342 104M290 106C310 116 314 138 332 150","","#a78bea",5)+c(336,56,8,"#f0708a","#b93a55",2.5)+c(345,104,8,"#f0708a","#b93a55",2.5)+c(335,153,8,"#f0708a","#b93a55",2.5)+
 p("M150 72l-7 12h9l-6 12","","#f0a500",4)+p("M226 72l-7 12h9l-6 12","","#f0a500",4)+flecha(160,142,268,142,"#f0a500",3.5),
 p:[[24,186,56,146,"Dendritas","ramitas que reciben los mensajes"],[132,30,102,96,"Núcleo","el centro de mando de la célula"],[208,174,176,106,"Axón","el cable largo por donde corre el mensaje"],[254,58,232,94,"Mielina","el forro que lo hace viajar más rápido"],[304,186,330,156,"Botones","pasan el mensaje a la siguiente neurona"]]};
const mito=(x,y,q)=>g(`translate(${x} ${y}) rotate(${q})`,e(0,0,20,11,"#f59b63","#b85a22",2.5)+p("M-13-3q4 8 7 0t7 0t7 0t4 2","","#b85a22",2));
EQ.celula={t:"La célula animal",h:236,s:()=>fondo(236,"#effaf6","#d9f0e8")+
 p("M70 60Q130 6 214 26Q312 34 316 118Q316 196 226 212Q130 230 72 186Q22 122 70 60Z","#fbd3e0","#c8507f",5)+
 c(196,116,42,"#c79be6","#7b46a8",4)+c(206,108,14,"#7b46a8")+L(6,i=>c(196+30*Math.cos(i*1.05),116+30*Math.sin(i*1.05),2.4,"#8e5cc0"))+
 mito(98,86,-28)+mito(122,176,24)+mito(268,170,-40)+
 p("M248 74q22-8 34 8M250 86q18-6 30 8M252 98q16-4 26 8","","#4c8fd6",6)+
 c(98,132,11,"#bfe6f7","#4f9fc4",2.5)+c(120,122,7,"#bfe6f7","#4f9fc4",2.5)+L(12,i=>c([150,136,146,160,252,266,240,224,86,176,230,148][i],[54,66,152,186,140,134,190,58,154,196,180,108][i],2.6,"#c8507f")),
 p:[[40,30,84,50,"Membrana","la piel de la célula: deja entrar y salir"],[196,216,196,146,"Núcleo","guarda las instrucciones de la vida (ADN)"],[330,206,276,172,"Mitocondria","la central que produce energía"],[30,204,92,138,"Vacuola","bodega de agua y alimento"],[176,18,170,62,"Citoplasma","el líquido donde flota todo"]]};
const cloro=(x,y,q)=>g(`translate(${x} ${y}) rotate(${q||0})`,e(0,0,20,12,"#5fc06a","#2b7d3c",2.5)+p("M-11-3h22M-12 2h24M-8 7h16","","#2b7d3c",2));
EQ.celulav={t:"La célula vegetal",h:236,s:()=>fondo(236,"#f4fbe9","#e2f3cf")+
 p("M50 30H310Q324 30 324 44V192Q324 208 310 208H50Q36 208 36 192V44Q36 30 50 30Z","#9ccc65","#558b2f",4)+r(48,42,264,154,10,"#dcf3bd","#7cb342",3)+
 p("M140 74Q210 56 262 80Q284 120 256 160Q196 184 142 160Q116 116 140 74Z","#bfe3f7","#5aa6cf",3)+p("M160 92q30-14 60-6","","#fff",4)+
 c(88,146,28,"#c79be6","#7b46a8",3.5)+c(94,141,9,"#7b46a8")+
 cloro(84,72,-18)+cloro(134,58,6)+cloro(210,54,4)+cloro(286,72,30)+cloro(290,130,88)+cloro(272,180,-14)+cloro(176,184,4)+mito(116,182,10)+mito(64,106,70),
 p:[[24,18,42,60,"Pared","la hace dura; por eso el tallo se para solo"],[178,18,178,42,"Membrana","deja entrar y salir"],[200,220,200,130,"Vacuola","un gran tanque de agua"],[336,20,290,66,"Cloroplastos","aquí se fabrica el alimento con luz del Sol"],[24,220,82,154,"Núcleo","guarda las instrucciones (ADN)"],[116,222,116,188,"Mitocondria","produce energía"]]};
EQ.rinones={t:"El sistema urinario",h:246,s:()=>fondo(246)+
 p("M166 0V88M166 88Q160 110 146 132","","#3f6fd1",15)+p("M194 0V88M194 88Q200 110 214 132","","#d13b40",15)+
 p("M166 62H126M166 62","","#3f6fd1",8)+p("M194 70H234","","#d13b40",8)+p("M194 58Q170 54 128 72","","#d13b40",7)+p("M166 50Q196 48 234 58","","#3f6fd1",7)+
 p("M112 28C76 24 62 58 72 90C80 118 112 122 122 100C128 86 112 78 116 64C120 52 132 34 112 28Z","#b5483f","#7c2b25",3.5)+p("M248 28C284 24 298 58 288 90C280 118 248 122 238 100C232 86 248 78 244 64C240 52 228 34 248 28Z","#b5483f","#7c2b25",3.5)+
 p("M116 84Q120 140 160 172","","#c9962f",9)+p("M244 84Q240 140 200 172","","#c9962f",9)+p("M116 84Q120 140 160 172","","#ffe08a",5)+p("M244 84Q240 140 200 172","","#ffe08a",5)+
 p("M140 172Q180 152 220 172Q236 204 200 218H160Q124 204 140 172Z","#f6b3a4","#c4604f",3.5)+p("M142 188Q180 178 218 188Q224 204 198 211H162Q136 204 142 188Z","#ffe08a")+
 p("M172 218V238M188 218V238","","#c4604f",3.5)+r(174,214,12,26,0,"#ffe08a"),
 p:[[34,52,80,66,"Riñones","filtran la sangre y sacan lo que sobra"],[312,150,232,132,"Uréteres","dos tubitos por donde baja la orina"],[52,190,144,194,"Vejiga","la bolsa donde se junta la orina"],[262,232,184,232,"Uretra","la salida, cuando vas al baño"],[310,20,196,20,"Arteria","trae la sangre que hay que limpiar"]]};
EQ.alveolo={t:"Los alvéolos: donde el aire pasa a la sangre",h:236,s:()=>fondo(236)+
 p("M176 0V46","","#6b9cc8",30)+p("M176 0V46","","#cfe6f7",22)+
 L(7,i=>{const a=[[120,92,34],[176,78,36],[232,92,34],[104,146,33],[158,140,37],[216,146,36],[160,194,30]][i];return c(...a,"#f7b8c4","#c65a72",3.5)})+c(176,112,30,"#f7b8c4")+c(150,112,24,"#f7b8c4")+c(204,118,26,"#f7b8c4")+c(180,160,24,"#f7b8c4")+c(134,122,20,"#f7b8c4")+
 p("M0 198Q60 214 96 184Q120 160 86 128Q70 84 118 56","","#3f6fd1",11)+p("M360 190Q300 214 262 178Q234 152 268 122Q276 80 240 60","","#d13b40",11)+p("M96 184Q160 240 262 178","","#8a4aa8",11)+
 flecha(166,24,166,70,"#1f7ed0",5)+flecha(188,64,188,16,"#7a8797",5)+flecha(222,146,258,158,"#1f7ed0",4)+flecha(98,166,132,150,"#7a8797",4)+t(144,22,"O₂",15,"#1766ad")+t(216,22,"CO₂",15,"#55616f"),
 p:[[60,40,112,82,"Alvéolo","bolsita de aire; tienes cientos de millones"],[318,112,268,126,"Capilar","vaso finísimo que la rodea"],[300,220,254,160,"Oxígeno","pasa del aire a la sangre"],[42,154,104,164,"Dióxido de carbono","sale de la sangre para que lo soples"]]};

/* ===== Plantas y hongos ===== */
EQ.flor={t:"Las partes de la flor",h:262,s:()=>fondo(262,"#f1faf0","#dff2dc")+
 p("M180 262V186","","#3f8f46",12)+p("M180 240Q130 236 112 206Q156 200 180 240Z","#6cc06f","#3f8f46",3)+
 p("M180 176C96 190 40 140 44 66C92 60 156 96 180 176Z","#f38bb0","#c04a78",3.5)+p("M180 176C264 190 320 140 316 66C268 60 204 96 180 176Z","#f38bb0","#c04a78",3.5)+p("M180 176C130 130 128 60 150 26C172 40 184 110 180 176Z","#f9b3cb","#c04a78",3)+p("M180 176C230 130 232 60 210 26C188 40 176 110 180 176Z","#f9b3cb","#c04a78",3)+
 p("M180 192Q138 196 118 164Q152 158 180 178Q208 158 242 164Q222 196 180 192Z","#59ad5c","#2f7a3a",3)+
 p("M170 160Q142 130 138 92M190 160Q218 130 222 92M174 156Q158 110 162 74M186 156Q202 110 198 74","","#e9c64a",4)+e(137,86,8,12,"#f2a51f","#b5720c",2.5,-14)+e(223,86,8,12,"#f2a51f","#b5720c",2.5,14)+e(162,68,7,11,"#f2a51f","#b5720c",2.5,-4)+e(198,68,7,11,"#f2a51f","#b5720c",2.5,4)+
 p("M166 168Q162 142 174 134L176 78H184L186 134Q198 142 194 168Q180 180 166 168Z","#a5d86e","#5a9130",3)+e(180,74,11,6,"#c9ec9a","#5a9130",2.5)+L(4,i=>c([174,186,176,185][i],[148,150,160,162][i],4,"#fff","#5a9130",1.5)),
 p:[[40,36,78,88,"Pétalos","con su color y olor llaman a los insectos"],[286,186,226,170,"Sépalos","protegían a la flor cuando era botón"],[262,44,224,80,"Estambre","la parte que hace el polen"],[112,40,178,76,"Pistilo","recibe el polen"],[92,222,172,154,"Ovario","aquí se forman las semillas"],[252,240,184,232,"Tallo","la sostiene y le sube agua"]]};
EQ.semilla={t:"Un frijol por dentro",h:206,s:()=>fondo(206,"#fff6e8","#f8e4c4")+
 p("M96 34C150 14 196 40 200 92C204 150 158 186 108 172C72 160 86 128 82 104C78 78 58 48 96 34Z","#a5562f","#6d3216",4)+p("M88 98q-9 6-4 18","","#f3dcc0",6)+p("M118 52Q160 54 170 90","","#d08a5e",5)+
 p("M238 34C292 14 338 40 342 92C346 150 300 186 250 172C214 160 228 128 224 104C220 78 200 48 238 34Z","#f6e6c4","#6d3216",5)+p("M244 46C288 30 326 52 330 92C332 138 298 170 256 160","","#dcc391",3)+
 p("M234 118Q238 98 256 98Q272 98 276 112","","#8bbf4f",8)+p("M274 112Q288 84 306 90Q300 112 276 114Z","#a9d86e","#5f9430",2.5)+p("M276 112Q276 84 292 76Q300 92 280 112Z","#bfe58b","#5f9430",2.5)+p("M234 118Q234 134 246 140","","#f0f5df",9)+p("M234 118Q234 134 246 140","","#8bbf4f",2),
 p:[[40,40,92,56,"Cubierta","la cáscara que la protege"],[36,140,86,106,"Ombligo","por aquí entra el agua"],[340,178,300,136,"Cotiledón","la despensa: guarda su primera comida"],[222,188,240,138,"Raíz chiquita","lo primero que sale"],[318,30,300,92,"Hojitas","serán las primeras hojas"]]};
EQ.hoja={t:"Una hoja de cerca",h:226,s:()=>fondo(226,"#f1faf0","#dff2dc")+
 p("M20 186L58 154","","#5f9430",9)+p("M54 158C40 86 104 26 208 22C214 116 154 176 54 158Z","#66bb6a","#2e7d32",4)+p("M54 158Q120 106 206 24","","#d6f0c9",5)+p("M84 134Q82 100 96 78M112 112Q112 74 132 54M142 86Q146 58 164 40M88 132Q124 140 146 136M116 110Q152 116 172 102M146 84Q176 86 194 70","","#bfe3b1",3)+
 p("M150 128L238 176","","#7f8da0",2.5,'stroke-dasharray="5 4"')+p("M150 128L276 92","","#7f8da0",2.5,'stroke-dasharray="5 4"')+
 c(290,150,60,"#8ed18f","#5a6b82",6)+p("M240 124q16 12 34 2t30-2 34 6M238 158q22-12 40 0t36-2 30 2M254 190q18-12 36-4t30-8","","#4f9d55",2.5)+
 p("M284 122Q260 148 284 178Q292 168 292 150T284 122Z","#4caf50","#1f6b2b",3)+p("M296 122Q320 148 296 178Q288 168 288 150T296 122Z","#4caf50","#1f6b2b",3)+e(290,150,4.5,17,"#123a18")+
 flecha(334,120,300,142,"#1f7ed0",3.5)+flecha(282,154,244,140,"#1f7ed0",3.5),
 p:[[120,24,148,70,"Lámina","atrapa la luz del Sol"],[40,96,106,120,"Nervaduras","tuberías de agua y alimento"],[62,206,40,170,"Peciolo","la une con el tallo"],[226,212,290,160,"Estoma","poro que se abre para que entre y salga el aire"]]};
EQ.hongo={t:"El hongo por fuera y por debajo de la tierra",h:246,s:()=>fondo(246,"#eef7ff","#dfeefa")+
 r(0,166,360,80,0,"#8d6242")+p("M0 166Q60 158 120 166T240 166T360 164","","#5f9430",8)+L(9,i=>e(20+i*42,192+(i%3)*17,6,3.5,"#a97c58"))+
 p("M156 168Q166 130 160 98H206Q200 130 212 168Z","#fbf0dc","#c9ab7c",3.5)+p("M160 128Q184 142 208 128","","#c9ab7c",6)+
 p("M92 96Q100 26 184 22Q268 26 276 96Q230 108 184 106Q136 108 92 96Z","#d8453e","#96231f",4)+p("M104 97Q184 116 264 97Q230 122 184 120Q138 122 104 97Z","#fbe9cf","#c9ab7c",2.5)+L(11,i=>p(`M${118+i*13} ${102+(i>2&&i<8?4:1)}L${134+i*10} 118`,"","#d3b182",2))+
 c(142,60,11,"#fff6ea")+c(190,44,13,"#fff6ea")+c(234,68,10,"#fff6ea")+c(174,80,7,"#fff6ea")+c(212,86,6,"#fff6ea")+
 p("M184 168Q180 190 140 196T60 214M184 168Q188 196 230 200T320 216M184 168V228M140 196Q124 216 96 232M150 194Q160 214 150 236M230 200Q226 220 246 236M262 206Q290 200 312 190M90 206Q70 196 44 194","","#fdf6e6",3.5)+
 L(10,i=>c([112,126,104,140,96,250,262,240,274,232][i],[134,146,152,156,140,136,150,154,142,144][i],2.4,"#b98a4d")),
 p:[[62,42,112,62,"Sombrero","protege las láminas de la lluvia"],[318,84,238,110,"Láminas","hojitas de abajo donde se hacen las esporas"],[318,140,258,146,"Esporas","polvito: de cada una puede nacer otro hongo"],[72,120,164,142,"Pie","sostiene el sombrero"],[36,232,102,204,"Micelio","sus hilos: la parte más grande, ¡escondida!"]]};

/* ===== Animales ===== */
EQ.pez={t:"Las partes de un pez",h:226,s:()=>fondo(226,"#d9f1fb","#a9dcf2")+
 L(5,i=>c([22,34,20,330,340][i],[90,64,46,40,60][i],[5,4,3,4,6][i],"#fff","#7cc0de",1.5))+
 p("M150 62Q196 14 246 40Q236 62 230 74Z","#f08a35","#b55a12",3)+p("M168 54L176 34M190 56L200 30M212 60L224 34","","#b55a12",2)+
 EQH.mv.ond(258,114,.7,.84,p("M258 112Q300 60 336 56Q318 112 336 172Q298 164 258 116Z","#f08a35","#b55a12",3)+p("M276 104L322 74M280 114H318M276 124L322 154","","#b55a12",2))+
 p("M170 164Q176 196 206 204Q214 184 206 162Z","#f08a35","#b55a12",3)+
 p("M48 116Q92 54 176 62Q236 68 272 114Q236 162 170 168Q92 172 48 116Z","#ffb45c","#b55a12",4)+
 L(4,i=>L(5-(i>2?1:0),j=>p(`M${150+j*22+(i%2)*11} ${84+i*17}q10 8 0 16`,"","#e08a34",2.5)))+
 p("M112 74Q136 112 112 156","","#b55a12",4)+p("M120 84Q138 112 120 146","","#d9534f",4)+
 p("M136 118Q180 112 264 114","","#7a4b2b",3,'stroke-dasharray="7 5"')+
 EQH.mv.mec(126,131,.8,11,p("M124 124Q152 122 166 142Q144 156 124 138Z","#f08a35","#b55a12",3))+
 c(82,104,10,"#fff","#7a4b2b",2.5)+c(80,104,5,"#111")+p("M50 118Q62 126 74 122","","#7a4b2b",3),
 p:[[120,24,118,92,"Branquias","sacan el oxígeno del agua"],[268,28,210,42,"Aleta dorsal","no lo deja voltearse"],[322,200,316,146,"Cola","lo empuja hacia adelante"],[88,200,142,138,"Aleta pectoral","sirve para dar vuelta y frenar"],[246,204,198,130,"Escamas","tejas que lo cubren y protegen"],[36,176,170,116,"Línea lateral","siente los movimientos del agua"]]};
EQ.insecto={t:"Las partes de un insecto: la abeja",h:236,s:()=>fondo(236,"#fdf7e3","#f9ebbd")+
 p("M160 116L120 176L104 206M182 122L172 184L162 212M204 116L226 176L246 206","","#5a3a1a",6)+p("M150 112L104 156L84 182M196 118L208 180L206 214M214 112L254 164L274 186","","#3f2811",6)+
 EQH.mv.ond(180,92,.16,.93,e(206,64,56,24,"#dff1fb","#7fa9c4",3,-34,'opacity=".92"')+e(160,58,42,18,"#dff1fb","#7fa9c4",3,28,'opacity=".92"')+p("M176 92L232 40M176 92L132 38","","#7fa9c4",2))+
 e(276,120,60,38,"#f7b924","#6b430d",4,10)+p("M250 84Q242 116 252 150M274 84Q268 120 278 160M300 90Q298 122 304 158","","#4a2e0c",12)+p("M334 134l16 6","","#4a2e0c",5)+
 c(182,112,34,"#d99a1c","#6b430d",4)+L(14,i=>p(`M${182+31*Math.cos(i*.45)} ${112+31*Math.sin(i*.45)}l${8*Math.cos(i*.45)} ${8*Math.sin(i*.45)}`,"","#6b430d",2.5))+
 c(112,112,30,"#e8a820","#6b430d",4)+e(98,106,9,13,"#2b1a08")+c(95,101,3,"#fff")+p("M92 130q10 6 20 0","","#4a2e0c",3)+p("M100 86Q86 60 62 58M116 84Q110 56 90 40","","#4a2e0c",4.5)+c(60,58,4.5,"#4a2e0c")+c(88,38,4.5,"#4a2e0c"),
 p:[[40,124,84,118,"Cabeza","con ojos, boca y antenas"],[30,30,64,56,"Antenas","huelen y tocan"],[176,20,182,92,"Tórax","en el centro; de aquí salen patas y alas"],[322,72,296,96,"Abdomen","la parte de atrás, donde digiere"],[262,24,222,54,"Alas","tiene cuatro"],[132,220,168,196,"Seis patas","todos los insectos tienen seis"]]};
EQ.ave={t:"Las partes de un ave: el colibrí",h:236,s:()=>fondo(236,"#eef9f1","#d7f0de")+
 g("translate(8 64)",p("M0 60Q-4 100 10 150","","#3f8f46",5)+p("M8 36Q28 28 40 40Q32 54 10 52Z","#f0567a","#b02a4c",2.5)+p("M8 52Q28 52 38 64Q24 74 6 62Z","#f0567a","#b02a4c",2.5)+c(4,48,10,"#f7c04a","#b5720c",2.5))+
 p("M52 104L118 96","","#4a3a2a",6)+
 p("M226 150Q290 176 336 214Q286 214 244 188Q262 214 268 230Q226 214 204 170Z","#2f8f5b","#1c5b39",3.5)+
 p("M112 92Q118 60 150 58Q184 60 190 92Q226 110 232 154Q204 184 170 166Q136 146 134 120Q114 114 112 92Z","#3fb27a","#1c5b39",4)+p("M124 112Q150 126 162 108Q176 150 206 172Q168 176 146 146Q132 128 134 120Z","#e9f7ee")+p("M120 104Q140 122 164 102Q150 96 130 98Z","#e0355a","#a11f3e",2)+
 EQH.mv.mec(184,112,.3,6,p("M176 108Q196 30 292 14Q286 46 262 58Q280 62 268 80Q252 88 248 92Q250 108 226 120Q200 130 176 108Z","#2f8f5b","#1c5b39",4)+p("M196 104Q220 60 270 34M206 110Q236 84 260 70M214 114Q236 104 246 96","","#8fd7b0",3))+
 c(142,82,7,"#111")+c(140,80,2.4,"#fff")+p("M186 172l-4 18M200 172l2 18M176 192h12M196 192h12","","#4a3a2a",3.5),
 p:[[70,64,80,100,"Pico","largo, para llegar al néctar"],[318,58,264,52,"Alas","las mueve unas 50 veces por segundo"],[126,34,142,68,"Cabeza","ve mejor que nosotros"],[96,176,158,144,"Plumas","abrigan y sirven para volar"],[310,176,292,190,"Cola","su timón y su freno"],[166,220,184,188,"Patas","tan chiquitas que casi no camina"]]};
EQ.huevo={t:"Un huevo por dentro",h:236,s:()=>fondo(236,"#fff8ea","#fbe9c6")+
 p("M180 14C246 14 292 92 284 146C276 200 232 224 180 224C128 224 84 200 76 146C68 92 114 14 180 14Z","#f6ddc0","#b98a5d",5)+p("M180 26C238 26 280 96 273 144C266 192 228 213 180 213C132 213 94 192 87 144C80 96 122 26 180 26Z","#fffdf6","#e3cba9",2.5)+
 p("M94 160Q110 214 180 213T266 160Q180 200 94 160Z","#dff0fb","#b5d3e6",2)+
 p("M96 150Q110 116 134 126M264 138Q250 100 226 114","","#f3f3e6",9)+p("M96 150Q110 116 134 126M264 138Q250 100 226 114","","#cfd3bd",2)+
 c(180,120,48,"#ffc02e","#e09400",4)+c(166,102,13,"#ffd977","")+c(192,96,9,"#fff6dd","#e8b93c",2.5),
 p:[[44,60,92,94,"Cascarón","duro, pero con miles de poros para respirar"],[324,82,262,108,"Clara","agua y alimento; amortigua los golpes"],[318,150,222,130,"Yema","la comida del pollito"],[246,28,194,92,"Germen","el puntito donde empieza el pollito"],[44,190,120,190,"Cámara de aire","su primera bocanada"]]};
})();
