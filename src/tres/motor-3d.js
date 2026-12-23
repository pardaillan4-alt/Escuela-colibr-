/* ========= Dibujos en 3D (con three.js) =========
   En una lección:  >sim tres nombre [opción]
   T3.nombre={n:"Nombre", s:"lo que lee la voz", t:"texto que sale al abrir", alto:330, cam:[distancia,giro°,altura°,[x,y,z]], cielo:"dia", R:radio de la sombra,
     arma(k,q){construye con el kit k}, mueve(t,dt,q){anima}, partes:[[x,y,z,"Nombre","explicación",{r,g,a,c}]…], ctr(arg) → botones, listo(q,U,arg)}
   La biblioteca se carga hasta que se abre el primer dibujo. Hay un solo «motor» para todos: dibuja y la imagen se copia al lienzo de cada quien. */
const T3={};let T3L=null,T3VI=[];
function t3lib(){if(T3L)return T3L;if(typeof THREE==="undefined"){const s=document.getElementById("tres-lib");if(!s)return null;const j=document.createElement("script");j.textContent=s.textContent;document.head.appendChild(j);j.remove()}return T3L=typeof THREE==="undefined"?null:THREE}
const T3R={r:null,mal:0,w:0,h:0,da(){if(this.r||this.mal)return this.r;const T=t3lib();if(!T){this.mal=1;return null}try{const r=new T.WebGLRenderer({antialias:true,alpha:true});r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;r.setPixelRatio(1);r.setClearColor(0,0);r.domElement.addEventListener("webglcontextlost",e=>{e.preventDefault();T3R.r=null;T3R.w=0});this.r=r;this.w=0}catch(e){this.mal=1}return this.r}};
const T3G=Math.PI/180,T3K=["#2463c8","#c2410c","#17803f","#7a3fe0","#b3195f","#0f7490","#a16207","#475569"];
/* azar siempre igual, para que un bosque salga siempre parejo */
const t3azar=s=>()=>(s=(s*16807)%2147483647)/2147483647;
/* pasa un dibujo SVG de la app a una imagen suelta (mete dentro las figuras que toma prestadas) */
const t3suelto=h=>h.replace(/<use href="#i-([\w-]+)" x="([^"]+)" y="([^"]+)" width="([^"]+)" height="([^"]+)"\/>/g,(m,i,x,y,w,a)=>`<svg x="${x}" y="${y}" width="${w}" height="${a}" viewBox="0 0 32 32">${typeof ILU!=="undefined"&&ILU[i]||""}</svg>`);
function t3tex(T,w,h,pon,q){const c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d"),t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;
 if(typeof pon==="function")pon(x,w,h);else{const im=new Image();im.onload=()=>{x.drawImage(im,0,0,w,h);t.needsUpdate=true;q&&q.sucio()};im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(t3suelto(pon))}return t}
/* ---------- El kit: piezas de juguete para construir ---------- */
function t3kit(T,raiz,q){const lot={},M=new T.Matrix4(),pila=[M],cache={},cc=new T.Color();let mat="n";
 const MT=q.mat||(q.mat={n:new T.MeshLambertMaterial({vertexColors:true}),d:new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),b:new T.MeshPhongMaterial({vertexColors:true,shininess:70,specular:"#777"}),l:new T.MeshBasicMaterial({vertexColors:true}),s:new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}),v:new T.MeshPhongMaterial({vertexColors:true,transparent:true,opacity:.42,shininess:90,specular:"#aaa",depthWrite:false,side:T.DoubleSide}),a:new T.MeshPhongMaterial({vertexColors:true,transparent:true,opacity:.86,shininess:110,specular:"#9ab"})});
 const cima=()=>pila[pila.length-1],geo=(k,f)=>cache[k]||(cache[k]=f());
 const pon=(g,c,m)=>{(lot[mat]||(lot[mat]=[])).push([g,c,cima().clone().multiply(m||new T.Matrix4())]);return K};
 const mt=(x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1)=>new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz,"YXZ")),new T.Vector3(sx,sy,sz));
 const libre=(P,I)=>{const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(P,3));if(I)g.setIndex(I);const h=I?g.toNonIndexed():g;h.computeVertexNormals();return h};
 const K={T,q,raiz,
  /* material: n normal, d por los dos lados, b brillante, l con luz propia, v vidrio, a agua */
  con(o,f){pila.push(cima().clone().multiply(mt(o.x,o.y,o.z,o.rx,o.ry,o.rz,...(Array.isArray(o.s)?o.s:[o.s||1,o.s||1,o.s||1]))));const m0=mat;if(o.m)mat=o.m;f(K);mat=m0;pila.pop();return K},
  m(k,f){const m0=mat;mat=k;f(K);mat=m0;return K},
  caja:(w,h,d,c,x=0,y=0,z=0,ry=0,rx=0,rz=0)=>pon(geo("c",()=>new T.BoxGeometry(1,1,1)),c,mt(x,y+h/2,z,rx,ry,rz,w,h,d)),
  cil:(a,b,h,c,x=0,y=0,z=0,n=20,rx=0,ry=0,rz=0)=>pon(geo(`y${a},${b},${h},${n}`,()=>new T.CylinderGeometry(b,a,h,n)),c,mt(x,y+h/2,z,rx,ry,rz)),
  tubito:(a,h,c,x,y,z,rx=0,ry=0,rz=0,n=14)=>pon(geo(`y${a},${a},${h},${n}`,()=>new T.CylinderGeometry(a,a,h,n)),c,mt(x,y,z,rx,ry,rz)),
  cono:(r,h,c,x=0,y=0,z=0,n=20,ry=0,rx=0,rz=0)=>pon(geo(`o${r},${h},${n}`,()=>n<9?new T.ConeGeometry(r,h,n).toNonIndexed():new T.ConeGeometry(r,h,n)),c,mt(x,y+h/2,z,rx,ry,rz)),
  bola:(r,c,x=0,y=0,z=0,sx=1,sy=1,sz=1,n=24,ry=0,rz=0)=>pon(geo("b"+n,()=>new T.SphereGeometry(1,n,Math.round(n*.7))),c,mt(x,y,z,0,ry,rz,r*sx,r*sy,r*sz)),
  media:(r,c,x=0,y=0,z=0,sy=1,n=28,rx=0,rz=0)=>pon(geo("m"+n,()=>new T.SphereGeometry(1,n,Math.round(n*.4),0,Math.PI*2,0,Math.PI/2)),c,mt(x,y,z,rx,0,rz,r,r*sy,r)),
  gema:(r,c,x=0,y=0,z=0,sx=1,sy=1,sz=1,ry=0,det=1)=>pon(geo("g"+det,()=>new T.IcosahedronGeometry(1,det)),c,mt(x,y,z,0,ry,0,r*sx,r*sy,r*sz)),
  toro:(R,r,c,x=0,y=0,z=0,rx=0,ry=0,rz=0,arc=Math.PI*2,n=32)=>pon(geo(`t${R},${r},${arc},${n}`,()=>new T.TorusGeometry(R,r,10,n,arc)),c,mt(x,y,z,rx,ry,rz)),
  /* pirámide sin punta: base w0×d0, arriba w1×d1 */
  talud(w0,d0,w1,d1,h,c,x=0,y=0,z=0,ry=0){return pon(geo(`p${w0},${d0},${w1},${d1},${h}`,()=>{const a=w0/2,b=d0/2,e=w1/2,f=d1/2,V=[[-a,0,b],[a,0,b],[a,0,-b],[-a,0,-b],[-e,h,f],[e,h,f],[e,h,-f],[-e,h,-f]].flat();return libre(V,[0,1,5,0,5,4,1,2,6,1,6,5,2,3,7,2,7,6,3,0,4,3,4,7,4,5,6,4,6,7,0,2,1,0,3,2])}),c,mt(x,y,z,0,ry))},
  /* techo de dos aguas */
  techo(w,d,h,c,x=0,y=0,z=0,ry=0){return pon(geo(`q${w},${d},${h}`,()=>{const a=w/2,b=d/2;return libre([-a,0,b, a,0,b, a,0,-b, -a,0,-b, 0,h,b, 0,h,-b],[0,1,4,2,3,5,1,2,5,1,5,4,3,0,4,3,4,5,0,2,1,0,3,2])}),c,mt(x,y,z,0,ry))},
  /* figura plana [x,y] con grosor; holes = agujeros */
  extr(P,g,c,x=0,y=0,z=0,ry=0,rx=0,rz=0,A){const S=P instanceof T.Shape?P:new T.Shape(P.map(p=>new T.Vector2(p[0],p[1])));(A||[]).forEach(a=>S.holes.push(a instanceof T.Path?a:new T.Path(a.map(p=>new T.Vector2(p[0],p[1])))));const G=new T.ExtrudeGeometry(S,{depth:g,bevelEnabled:false,curveSegments:14});G.translate(0,0,-g/2);return pon(G,c,mt(x,y,z,rx,ry,rz))},
  /* pared con un hueco en forma de arco: ancho, alto, grosor, ancho y alto del hueco */
  arco(w,h,g,aw,ah,c,x=0,y=0,z=0,ry=0,punta){const S=new T.Shape(),a=w/2,b=aw/2;S.moveTo(-a,0);S.lineTo(-b,0);S.lineTo(-b,ah-b);if(punta){S.quadraticCurveTo(-b,ah-b*.2,0,ah+b*.35);S.quadraticCurveTo(b,ah-b*.2,b,ah-b)}else S.absarc(0,ah-b,b,Math.PI,0,true);S.lineTo(b,0);S.lineTo(a,0);S.lineTo(a,h);S.lineTo(-a,h);S.closePath();const G=new T.ExtrudeGeometry(S,{depth:g,bevelEnabled:false,curveSegments:12});G.translate(0,0,-g/2);return pon(G,c,mt(x,y,z,0,ry))},
  torno:(P,c,x=0,y=0,z=0,n=28,rx=0,ry=0,rz=0,ini=0,lar=Math.PI*2)=>pon(new T.LatheGeometry(P.map(p=>new T.Vector2(p[0],p[1])),n,ini,lar),c,mt(x,y,z,rx,ry,rz)),
  tubo:(P,r,c,cerr,n=0)=>pon(new T.TubeGeometry(new T.CatmullRomCurve3(P.map(p=>new T.Vector3(...p)),!!cerr),n||P.length*8,r,8,!!cerr),c),
  disco:(r,c,x=0,y=0,z=0,n=40)=>pon(geo("d"+n,()=>new T.CircleGeometry(1,n).rotateX(-Math.PI/2)),c,mt(x,y,z,0,0,0,r,1,r)),
  lamina:(w,h,c,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>pon(geo("l",()=>new T.PlaneGeometry(1,1)),c,mt(x,y,z,rx,ry,rz,w,h,1)),
  libre:(P,I,c)=>pon(libre(P,I),c),
  /* un pedazo de mundo redondo, como de juguete */
  isla(r,c="#86c56b",b="#a9744a",h=.9,n=56){K.cil(r*.94,r,h,b,0,-h-.12,0,n);return K.cil(r*1.004,r*1.004,.24,c,0,-.24,0,n)},
  arbol(x,z,s=1,c="#4fa65a",y=0){K.cil(.1*s,.07*s,.6*s,"#8a5a34",x,y,z,8);return K.gema(.5*s,c,x,y+.95*s,z,1,1.05,1,x*3+z,1).gema(.34*s,t3mez(c,"#ffffff",.12),x+.24*s,y+.75*s,z+.14*s,1,1,1,z,1)},
  pino(x,z,s=1,c="#2f8f5b",y=0){K.cil(.08*s,.07*s,.4*s,"#7a5230",x,y,z,8);return K.cono(.5*s,.7*s,c,x,y+.3*s,z,9).cono(.4*s,.62*s,t3mez(c,"#ffffff",.08),x,y+.68*s,z,9).cono(.27*s,.5*s,t3mez(c,"#ffffff",.16),x,y+1.05*s,z,9)},
  palma(x,z,s=1,y=0){const a=x*2+z;K.tubo([[x,y,z],[x+.08*s*Math.cos(a),y+.7*s,z+.08*s*Math.sin(a)],[x+.2*s*Math.cos(a),y+1.4*s,z+.2*s*Math.sin(a)]],.06*s,"#a9814f");for(let i=0;i<7;i++){const t=i*Math.PI*2/7+a;K.con({x:x+.2*s*Math.cos(a),y:y+1.4*s,z:z+.2*s*Math.sin(a),ry:t},k=>k.con({rz:.12},k=>k.bola(.42*s,i%2?"#4fae5a":"#3b9650",.38*s,.02*s,0,1,.09,.28,10)).con({rz:-.55,x:.72*s,y:.06*s},k=>k.bola(.2*s,i%2?"#4fae5a":"#3b9650",.08*s,0,0,1,.1,.42,8)))}return K},
  nube(x,y,z,s=1,c="#ffffff"){return K.m("n",()=>K.bola(.5*s,c,x,y,z,1.2,.7,.9,14).bola(.42*s,c,x+.5*s,y-.04*s,z,1,.66,.9,14).bola(.4*s,c,x-.52*s,y-.06*s,z+.05*s,1,.6,.9,14).bola(.34*s,c,x+.1*s,y+.2*s,z,1,.8,.9,14))},
  roca:(r,c,x,y,z,ry=0)=>K.gema(r,c,x,y+r*.35,z,1.15,.75,.95,ry||x*7+z,0),
  casita(x,z,s=1,c="#f3e0bd",t="#c4583c",ry=0,y=0){return K.con({x,y,z,ry,s},k=>k.caja(1,.7,.8,c).techo(1.2,1,.45,t,0,.7,0,Math.PI/2).caja(.22,.4,.04,"#7a4b2b",0,0,.41).caja(.18,.18,.04,"#bfe3f5",-.3,.32,.41).caja(.18,.18,.04,"#bfe3f5",.3,.32,.41))},
  /* resplandor redondo */
  brillo(r,c,x=0,y=0,z=0,op=1,suma=1){const t=q["_br"+c]||(q["_br"+c]=t3tex(T,128,128,(X,w)=>{const g=X.createRadialGradient(64,64,0,64,64,64),h=n=>{const v=[1,3,5].map(i=>parseInt(c.substr(i,2),16));return`rgba(${v},${n})`};g.addColorStop(0,h(1));g.addColorStop(.35,h(.55));g.addColorStop(1,h(0));X.fillStyle=g;X.fillRect(0,0,w,w)},q));const s=new T.Sprite(new T.SpriteMaterial({map:t,transparent:true,opacity:op,depthWrite:false,blending:suma?T.AdditiveBlending:1}));s.scale.set(r*2,r*2,1);s.position.set(x,y,z).applyMatrix4(cima());raiz.add(s);return s},
  /* muchas bolitas que se mueven con una función f(i,t) → [x,y,z,tamaño] */
  bolitas(n,r,c,f,o={}){const L=new T.InstancedMesh(o.geo||new T.SphereGeometry(r,o.seg||10,o.seg?Math.round(o.seg*.7):7),new (o.luz?T.MeshBasicMaterial:T.MeshLambertMaterial)({color:Array.isArray(c)?"#ffffff":c,transparent:!!o.op,opacity:o.op||1,depthWrite:!o.op}),n),M=new T.Matrix4(),Q=new T.Quaternion(),S=new T.Vector3(),V=new T.Vector3(),C=new T.Color();if(Array.isArray(c))for(let i=0;i<n;i++)L.setColorAt(i,C.set(c[i%c.length]));L.castShadow=!!o.sombra;L.frustumCulled=false;raiz.add(L);L.pon=t=>{for(let i=0;i<n;i++){const p=f(i,t);S.setScalar(p[3]==null?1:p[3]);V.set(p[0],p[1],p[2]);L.setMatrixAt(i,M.compose(V,Q,S))}L.instanceMatrix.needsUpdate=true};L.pon(0);return L},
  /* agua que se mueve: disco u hoja con olas */
  mar(w,d,c,y=0,o={}){const n=o.n||26,G=new T.PlaneGeometry(w,d,n,n).rotateX(-Math.PI/2);if(o.redondo){const P=G.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i)/(w/2),z=P.getZ(i)/(d/2),m=Math.max(Math.abs(x),Math.abs(z)),l=Math.hypot(x,z)||1;P.setX(i,x/l*m*w/2);P.setZ(i,z/l*m*d/2)}}const A=new T.Mesh(G,new T.MeshPhongMaterial({color:c,shininess:90,specular:"#9ec9e8",transparent:true,opacity:o.op||.9,flatShading:true}));A.position.set(o.x||0,y,o.z||0);A.receiveShadow=true;A.renderOrder=1;raiz.add(A);const P=G.attributes.position,a=o.alto==null?.07:o.alto;A.ola=(t,k=1)=>{for(let i=0;i<P.count;i++){const x=P.getX(i),z=P.getZ(i);P.setY(i,k*a*(Math.sin(x*1.700+t*1.500)+Math.cos(z*2.100+t*1.200+x*.6)))}P.needsUpdate=true;G.computeVertexNormals()};A.ola(0);return A},
  /* figura de papel que siempre da la cara: personaje «[m.feliz]» o pictograma */
  papel(e,x,y,z,h=1,o){const m=String(e).match(/^\[([\w-]+)(?:\.([\w-]+))?(?:\.([\w-]+))?\]$/),pj=m&&PJ[m[1]]&&!(o&&o.cara);let w=h,svg;
   if(pj){const P=PJ[m[1]],b=P.k?122:182;w=h*.8;let ps=m[2]||"",ge=m[3]||"";if(ps&&!PJPOSE[ps]){ge=ps;ps=""}const v=b*1.08;svg=`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="320" viewBox="${-v*.4} ${-v*.97} ${v*.8} ${v}">${pjBody(m[1],ps,ge)}</svg>`}
   else svg=`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 100 100">${iluG(e,2,2,96)}</svg>`;
   const s=new T.Mesh(new T.PlaneGeometry(w,h).translate(0,h/2,0),new T.MeshBasicMaterial({map:t3tex(T,pj?256:200,pj?320:200,svg,q),transparent:true,alphaTest:.35,side:T.DoubleSide}));s.position.set(x,y,z).applyMatrix4(cima());s.userData.papel=1;raiz.add(s);q.papel.push(s);
   if(!(o&&o.aire)){const u=new T.Mesh(new T.CircleGeometry(h*.2,20).rotateX(-Math.PI/2),q.msom||(q.msom=new T.MeshBasicMaterial({color:"#1b2a3a",transparent:true,opacity:.2,depthWrite:false})));u.position.copy(s.position);u.position.y+=.015;raiz.add(u)}return s},
  /* lámina con un dibujo SVG o pintada con una función */
  pinta(w,h,pon,x,y,z,o={}){const r=o.res||256,s=new T.Mesh(o.geo||new T.PlaneGeometry(w,h),new (o.luz?T.MeshBasicMaterial:T.MeshLambertMaterial)({map:t3tex(T,Math.round(r*Math.min(1,w/h)),Math.round(r*Math.min(1,h/w)),pon,q),transparent:!!o.trans,side:o.doble?T.DoubleSide:T.FrontSide}));s.applyMatrix4(mt(x,y,z,o.rx||0,o.ry||0,o.rz||0));s.applyMatrix4(cima());raiz.add(s);return s},
  /* pieza aparte, para moverla */
  grupo(f,o={}){const g=new T.Group();g.position.set(o.x||0,o.y||0,o.z||0);g.rotation.set(o.rx||0,o.ry||0,o.rz||0);raiz.add(g);const k=t3kit(T,g,q);f(k,g);k.fin(o);return g},
  fin(o={}){for(const m in lot){const L=lot[m];let n=0,ni=0;for(const[g]of L){n+=g.attributes.position.count;ni+=g.index?g.index.count:g.attributes.position.count}const P=new Float32Array(n*3),N=new Float32Array(n*3),C=new Float32Array(n*3),I=new Array(ni),v=new T.Vector3(),nm=new T.Matrix3();let a=0,b=0;
    for(const[g,c,M]of L){const p=g.attributes.position,s=g.attributes.normal;nm.getNormalMatrix(M);cc.set(c);const inv=M.determinant()<0;for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(M);P[(a+i)*3]=v.x;P[(a+i)*3+1]=v.y;P[(a+i)*3+2]=v.z;v.fromBufferAttribute(s,i).applyMatrix3(nm).normalize();N[(a+i)*3]=v.x;N[(a+i)*3+1]=v.y;N[(a+i)*3+2]=v.z;C[(a+i)*3]=cc.r;C[(a+i)*3+1]=cc.g;C[(a+i)*3+2]=cc.b}
     const ix=g.index,t=ix?ix.count:p.count;for(let i=0;i<t;i+=3){const u=[0,1,2].map(j=>ix?ix.getX(i+j):i+j);if(inv)u.reverse();I[b++]=a+u[0];I[b++]=a+u[1];I[b++]=a+u[2]}a+=p.count}
    const G=new T.BufferGeometry();G.setAttribute("position",new T.Float32BufferAttribute(P,3));G.setAttribute("normal",new T.Float32BufferAttribute(N,3));G.setAttribute("color",new T.Float32BufferAttribute(C,3));G.setIndex(I);const W=new T.Mesh(G,MT[m]);W.castShadow=!o.sinsombra&&m!=="l"&&m!=="s"&&m!=="v"&&m!=="a";W.receiveShadow=m!=="l"&&m!=="s";if(m==="v")W.renderOrder=3;if(m==="a")W.renderOrder=2;raiz.add(W);if(m!=="v"&&m!=="a")q.tapa.push(W);delete lot[m]}return raiz}};
 return K}
/* mezcla de colores para el kit */
const t3mez=(a,b,t)=>simMix(a.length===4?"#"+a.slice(1).replace(/./g,"$&$&"):a,b,t);
/* ---------- Fondos ---------- */
const T3F={dia:["#8fd0f5","#e9f7ff"],tarde:["#f7b27a","#fff0d2"],noche:["#0f1f4a","#3f61a8"],espacio:["#060a1f","#1c1b4b"],templo:["#f6e3bd","#fffaf0"],mar:["#8fd8f2","#dff6fb"],liso:["#dbe8f6","#f7fbff"],rosa:["#fbd9e2","#fff6f8"],verde:["#cdeecb","#f6fff3"],arena:["#f5dba8","#fff6e2"]};
/* ---------- La escena ---------- */
function t3escena(el,o,arg){el.classList.add("tres");const W=360,H=o.alto||330,V=f=>typeof f==="function"?f(arg):f,P=V(o.partes)||[],cam0=V(o.cam)||[14,30,24,[0,1,0]];
 const U=simUI(el,{cv:[720,H*2],l:V(o.l)||V(o.n)||"Dibujo en tres dimensiones",c:((V(o.ctr)||"")+(P.length?`<div class="sim-g t3p${P.length>5&&P.every(p=>gdPlain(p[3]).length<9)?" tres3":""}" data-g="t3p">${P.map((p,i)=>`<button type="button" data-k="${i}"><i style="--k:${p[5]&&p[5].k||T3K[i%8]}">${o.rotulo?"":i+1}</i><span>${ilText(p[3])}</span></button>`).join("")}</div>`:""))||" "});
 const cv=U.cv,cx=cv.getContext("2d"),q={U,el,arg,papel:[],tapa:[],sel:-1,k:2,vivo:false,pines:P,t:0};let T=null,esc,cam,raiz,rayo,su=true,g=cam0[1],a=cam0[2],r=cam0[0],c=[...(cam0[3]||[0,1,0])],mG=g,mA=a,mR=r,mC=[...c],toc=false,intro=0,vis=P.map(()=>1),cua=0,lento=0,vG=0,mov=false;
 q.sucio=()=>{su=true};q.camara=(R,G,A,C)=>{if(R!=null)mR=R;if(G!=null){let d=(G-g)%360;if(d>180)d-=360;if(d<-180)d+=360;mG=g+d}if(A!=null)mA=A;if(C)mC=[...C];su=true};q.casa=()=>q.camara(...cam0);q.quieto=()=>{toc=true};q.giro=()=>g;
 const cielo=V(o.cielo)||"dia",esp=cielo==="espacio"||cielo==="noche",F=Array.isArray(cielo)?cielo:T3F[cielo]||T3F.dia,ES=esp?(()=>{const z=t3azar(11);return Array.from({length:90},()=>[z()*2,z(),.5+z()*1.300,.35+z()*.65])})():null;
 let F0=F;const fondo=()=>{const G=cx.createLinearGradient(0,0,0,H);G.addColorStop(0,F0[0]);G.addColorStop(1,F0[1]);cx.fillStyle=G;cx.fillRect(0,0,W,H);if(ES)for(const[x,y,s,z]of ES){const X=((x-g/220)%2+2)%2;if(X>1)continue;cx.globalAlpha=z;cx.fillStyle="#fff";cx.beginPath();cx.arc(X*W,((y+a/160)%1+1)%1*H,s,0,7);cx.fill()}cx.globalAlpha=1};q.fondo=f=>{F0=f;su=true};
 const letra=(t,x,y,s,co,or)=>{cx.font=`800 ${s}px Grandstander,sans-serif`;cx.textAlign="center";cx.textBaseline="middle";cx.lineJoin="round";cx.lineWidth=s*.28;cx.strokeStyle=or||"rgba(255,255,255,.95)";cx.strokeText(t,x,y);cx.fillStyle=co||"#1b2a49";cx.fillText(t,x,y)};q.letra=letra;q.cx=cx;
 const aviso=t=>{cx.setTransform(cv.width/W,0,0,cv.width/W,0,0);fondo();letra(t,W/2,H/2,17)};
 const monta=()=>{T=t3lib();const R=T3R.da();if(!R)return false;q.T=T;esc=new T.Scene();cam=new T.PerspectiveCamera(30,W/H,.1,200);raiz=new T.Group();esc.add(raiz);q.esc=esc;q.raiz=raiz;q.cam=cam;rayo=new T.Raycaster();const L=o.luz||{},rs=o.R||6;
  if(!L.solo){esc.add(q.amb=new T.HemisphereLight(L.arriba||"#ffffff",L.abajo||(esp?"#4a5a9a":"#d9c6a0"),L.amb==null?(esp?1.1:2.1):L.amb));const s=q.sol=new T.DirectionalLight(L.color||(esp?"#dfe8ff":"#fff1d6"),L.f==null?(esp?1.700:2.500):L.f),p=L.de||[rs*.9,rs*1.700,rs*1.100];s.position.set(...p);s.castShadow=true;s.shadow.mapSize.set(1024,1024);Object.assign(s.shadow.camera,{left:-rs,right:rs,top:rs,bottom:-rs,near:.1,far:rs*6});s.shadow.bias=-.0012;s.shadow.normalBias=.03;s.shadow.radius=3;esc.add(s,s.target)}
  const k=t3kit(T,raiz,q);o.arma(k,q,arg);k.fin();q.vivo=true;intro=simCalm()||window.T3Q?1:0;if(o.listo)o.listo(q,U,arg);return true};
 const proy=p=>{const v=new T.Vector3(p[0],p[1],p[2]).project(cam);return[(v.x+1)/2*W,(1-v.y)/2*H,v.z]};q.proy=proy;
 const tapados=()=>{const O=cam.position,d=new T.Vector3();P.forEach((p,i)=>{const b=p[5]&&p[5].b?p[5].b():p;d.set(b[0],b[1],b[2]).sub(O);const L=d.length();rayo.set(O,d.normalize());rayo.near=0;rayo.far=L-.25;vis[i]=q.tapa.length&&rayo.intersectObjects(q.tapa,false).length?.0:1});};
 const pinta=()=>{const R=T3R.da();if(!R||!q.vivo)return;const k=Math.min(window.devicePixelRatio||1,q.k),w=Math.max(200,Math.round((cv.clientWidth||W)*k)),h=Math.round(w*H/W);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}if(T3R.w!==w||T3R.h!==h){R.setSize(w,h,false);T3R.w=w;T3R.h=h}
  const e=intro<1?1-Math.pow(1-intro,3):1/**/;q.e=e;const G=(g-(1-e)*70)*T3G,A=a*T3G,D=r*(1+(1-e)*.35);cam.position.set(c[0]+D*Math.sin(G)*Math.cos(A),c[1]+D*Math.sin(A),c[2]+D*Math.cos(G)*Math.cos(A));cam.lookAt(c[0],c[1],c[2]);cam.updateMatrixWorld();raiz.scale.setScalar(.72+.28*e);
  for(const s of q.papel)s.rotation.y=Math.atan2(cam.position.x-s.position.x-(s.parent!==raiz?s.parent.position.x:0),cam.position.z-s.position.z-(s.parent!==raiz?s.parent.position.z:0))-(s.parent!==raiz?s.parent.rotation.y:0);
  if(o.antes)o.antes(q);R.render(esc,cam);cx.setTransform(w/W,0,0,w/W,0,0);fondo();cx.drawImage(R.domElement,0,0,W,H);
  if(P.length&&e>.6){if(mov?cua%9===0:!q._oc){tapados();q._oc=!mov}P.map((p,i)=>[i,proy(p[5]&&p[5].b?p[5].b():p)]).sort((x,y)=>y[1][2]-x[1][2]).forEach(([i,[x,y,z]])=>{if(z>1)return;const on=q.sel===i,s=on?15.500:12;if(o.rotulo){if((vis[i]||on)&&x>-6&&x<W+6&&y>-4&&y<H+12){const t=gdPlain(P[i][3]),dy=P[i][5]&&P[i][5].dy||20;letra(t,simC(x,26,W-26),simC(y-dy,12,H-8),on?16:13,on?"#ffd24a":o.rotulo===2?"#1b2a49":"#fff",o.rotulo===2?"rgba(255,255,255,.95)":"rgba(8,14,40,.8)")}p2[i]=[x,y];return}x=simC(x,s+2,W-s-2);y=simC(y,s+2,H-s-2);cx.globalAlpha=on||vis[i]?1:.28;cx.beginPath();cx.arc(x,y,s,0,7);cx.fillStyle=T3K[i%8];cx.fill();cx.lineWidth=on?4:2.600;cx.strokeStyle=on?"#ffd24a":"#fff";cx.stroke();cx.fillStyle="#fff";cx.font=`800 ${on?17:14}px Grandstander,sans-serif`;cx.textAlign="center";cx.textBaseline="middle";cx.fillText(i+1,x,y+1);p2[i]=[x,y]});cx.globalAlpha=1}
  if(o.encima)o.encima(cx,q,W,H);if(!toc&&q.t<5&&!window.T3Q&&!simCalm()){const z=Math.min(1,Math.min(q.t*2,(5-q.t)*2));if(z>0){cx.globalAlpha=z*.92;cx.fillStyle="#1b2a49";const w0=182;cx.beginPath();cx.roundRect?cx.roundRect(W/2-w0/2,H-37,w0,27,14):cx.rect(W/2-w0/2,H-37,w0,27);cx.fill();cx.fillStyle="#fff";cx.font="800 14.500px Grandstander,sans-serif";cx.textAlign="center";cx.textBaseline="middle";cx.fillText("↔ Gírame con tu dedo",W/2,H-23);cx.globalAlpha=1}}};
 const p2=[];q.pinta=()=>{su=true;if(q.vivo)pinta()};
 /* para las pruebas: pone la cámara en su lugar y pinta un cuadro; adelanta la animación unos segundos */
 q.fijo=()=>{g=mG;a=mA;r=mR;c=[...mC];intro=1;q._oc=0;mov=false;pinta()};q.adelanta=s=>{for(let i=0;i<s*20;i++){q.t+=.05;o.mueve&&o.mueve(q.t,.05,q)}};
 const elige=(i,u)=>{q.sel=i;U.set("t3p",i);const p=P[i];if(!p){q.casa();return}const z=p[5]||{};toc=true;q.camara(z.r||cam0[0]*.74,z.g==null?(Math.hypot(p[0],p[2])>.4?Math.atan2(p[0]-c[0],p[2]-c[2])/T3G:null):z.g,z.a==null?null:z.a,z.c||[cam0[3][0]+(p[0]-cam0[3][0])*.55,cam0[3][1]+(p[1]-cam0[3][1])*.55,cam0[3][2]+(p[2]-cam0[3][2])*.55]);U.t(`**${z.en?"[["+p[3]+"]]":p[3]}**: ${p[4]}`,u);if(o.alEscoger)o.alEscoger(i,q)};q.elige=elige;
 if(P.length)U.seg("t3p",(k,b)=>{const i=+k;if(q.sel===i){q.sel=-1;U.set("t3p","-");q.casa();U.t(V(o.t),1)}else elige(i,1)});
 /* girar con el dedo; hacia arriba y abajo se sigue moviendo la página */
 let d0=null;const XY=e=>{const b=cv.getBoundingClientRect();return[(e.clientX-b.left)/b.width*W,(e.clientY-b.top)/b.height*H]};
 cv.addEventListener("pointerdown",e=>{const[x,y]=XY(e);d0={x,y,g:mG,a:mA,x0:x,y0:y,m:0};if(o.agarra&&q.vivo&&o.agarra(x,y,0,q)){d0.o=1}try{cv.setPointerCapture(e.pointerId)}catch(_){}});
 cv.addEventListener("pointermove",e=>{if(!d0)return;const[x,y]=XY(e);if(d0.o){o.agarra(x,y,1,q);su=true;return}d0.m=Math.max(d0.m,Math.hypot(x-d0.x0,y-d0.y0));if(d0.m<5)return;toc=true;vG=(x-d0.x)*-.55;mG+=(x-d0.x)*-.55;g=mG;mA=a=simC(a+(y-d0.y)*.4,o.amin==null?4:o.amin,o.amax||82);d0.x=x;d0.y=y;su=true});
 const fin=e=>{if(!d0)return;const d=d0;d0=null;if(d.o){o.agarra(d.x,d.y,2,q);return}if(e.type==="pointerup"&&d.m<6&&q.vivo){let m=-1,b=24;p2.forEach((p,i)=>{if(!p)return;const z=Math.hypot(p[0]-d.x0,p[1]-d.y0);if(z<b){b=z;m=i}});if(m>=0)elige(m,1);else if(o.toca){rayo.setFromCamera(new T.Vector2(d.x0/W*2-1,1-d.y0/H*2),cam);rayo.near=0;rayo.far=1e4;o.toca(rayo,q,d.x0,d.y0)}}else if(d.m>=6)mG+=vG*6};
 cv.addEventListener("pointerup",fin);cv.addEventListener("pointercancel",fin);
 U.t(V(o.t)||" ");aviso("Armando…");let ini=0;
 const kick=simLoop(el,(dt,t)=>{if(!ini){ini=1;return}if(!q.vivo){if(ini===1){ini=2;if(!monta()){aviso("Tu aparato no puede abrir dibujos en 3D");if(o.plano)o.plano(el,arg)}}if(!q.vivo)return}
  q.t+=dt;cua++;if(intro<1){intro=Math.min(1,intro+dt/.9);su=true}const f=Math.min(1,dt*6),dg=mG-g,da=mA-a,dr=mR-r;mov=Math.abs(dg)>.05||Math.abs(da)>.05||Math.abs(dr)>.004||mC.some((v,i)=>Math.abs(v-c[i])>.004)||!!d0;
  if(mov){g+=dg*f;a+=da*f;r+=dr*f;c=c.map((v,i)=>v+(mC[i]-v)*f);su=true;q._oc=0}if(!toc&&!d0&&o.gira!==0&&!simCalm()&&!window.T3Q){mG+=dt*(o.gira||7);g+=dt*(o.gira||7);su=true;mov=true;q._oc=0}
  if(o.mueve&&!(window.T3Q&&q._m)){if(o.mueve(q.t,dt,q)!==false)su=true;q._m=1}
  if(su){su=false;const t0=performance.now();pinta();const ms=performance.now()-t0;if(!window.T3Q){lento=lento*.9+((ms>26||dt>.045)?1:0)*.1;if(lento>.7&&q.k>1){q.k=Math.max(1,q.k-.5);lento=0}}}});
 q.tira=()=>{esc&&esc.traverse(m=>{if(m.geometry)m.geometry.dispose();for(const z of[].concat(m.material||[]))if(z.map)z.map.dispose()})};el._t3=q;
 /* suelta la memoria de los dibujos que ya se cerraron */T3VI=T3VI.filter(x=>x.el.isConnected||(x.tira(),false));T3VI.push(q);
 return q}
SIM.tres={s:a=>{const o=T3[String(a).split(" ")[0]];return o?(typeof o.s==="function"?o.s(a):o.s||o.n||""):""},go(el,arg){const[n,...r]=arg.split(" "),o=T3[n];if(!o)throw new Error("no existe el dibujo 3D "+n);t3escena(el,o,r.join(" "))}};
