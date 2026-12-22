// Uso: node herramientas/fondo/mapas.js  →  src/motor/mapas-datos.js
// México por estados: @svg-maps/mexico (CC BY 4.0, V. Cazanave). Mundo: Natural Earth (dominio público) vía world-atlas.
const fs=require('fs'),path=require('path');const NM=process.argv[2]||'/home/claude/prof/npm/node_modules',R=path.join(__dirname,'..','..');
const M0=require(path.join(NM,'@svg-maps/mexico'));const M=M0.default||M0;
/* convierte los trazos a coordenadas absolutas con un decimal */
function abs(d){const tk=d.match(/[a-zA-Z]|-?\d*\.?\d+(?:e-?\d+)?/g);let i=0,x=0,y=0,sx=0,sy=0,c='',out='',pts=[];const r=v=>+v.toFixed(1);const put=(cmd,a)=>{out+=cmd+a.map(r).join(' ').replace(/ -/g,'-')};
 while(i<tk.length){if(/[a-zA-Z]/.test(tk[i]))c=tk[i++];const n=()=>+tk[i++];const rel=c===c.toLowerCase();switch(c.toLowerCase()){
 case'm':{let a=n(),b=n();if(rel){a+=x;b+=y}x=sx=a;y=sy=b;put('M',[x,y]);pts.push([x,y]);c=rel?'l':'L';break}
 case'l':{let a=n(),b=n();if(rel){a+=x;b+=y}x=a;y=b;put('L',[x,y]);pts.push([x,y]);break}
 case'h':{let a=n();if(rel)a+=x;x=a;put('L',[x,y]);pts.push([x,y]);break}
 case'v':{let b=n();if(rel)b+=y;y=b;put('L',[x,y]);pts.push([x,y]);break}
 case'c':{const q=[n(),n(),n(),n(),n(),n()].map((v,k)=>rel?v+(k%2?y:x):v);put('C',q);x=q[4];y=q[5];pts.push([x,y]);break}
 case'z':{out+='z';x=sx;y=sy;break}
 default:throw new Error('cmd '+c)}}return{d:out,pts}}
const st={};let all=[];M.locations.forEach(l=>{const a=abs(l.path);const xs=a.pts.map(p=>p[0]),ys=a.pts.map(p=>p[1]);all.push(...a.pts);let A=0,cx=0,cy=0;/* centro aproximado del polígono mayor */const subs=a.d.split(/(?=M)/).map(s=>abs(s).pts);const big=subs.sort((p,q)=>q.length-p.length)[0];for(let i=0;i<big.length;i++){const[p,q]=[big[i],big[(i+1)%big.length]],f=p[0]*q[1]-q[0]*p[1];A+=f;cx+=(p[0]+q[0])*f;cy+=(p[1]+q[1])*f}st[l.id]={n:l.name==='Mexico City'?'Ciudad de México':l.name==='México'?'Estado de México':l.name,d:a.d,c:[+(cx/(3*A)).toFixed(1),+(cy/(3*A)).toFixed(1)]}});
const bb=[Math.min(...all.map(p=>p[0])),Math.min(...all.map(p=>p[1])),Math.max(...all.map(p=>p[0])),Math.max(...all.map(p=>p[1]))];console.log('caja',bb,M.viewBox);
/* ajuste lon/lat → x,y por mínimos cuadrados con centros de estados conocidos (Mercator) */
const REF={agu:[-102.36,22.0],bcs:[-112.07,25.9],cam:[-90.3,18.85],chh:[-106.45,28.8],coa:[-102.05,27.3],dur:[-104.9,24.9],gro:[-99.95,17.65],jal:[-103.6,20.55],nle:[-99.9,25.55],oax:[-96.45,16.95],pue:[-97.9,19.0],que:[-99.85,20.85],roo:[-88.1,19.6],slp:[-100.4,22.6],son:[-110.7,29.65],tam:[-98.6,24.3],yuc:[-89.0,20.75],zac:[-102.7,23.3],chp:[-92.5,16.5]};
const merc=l=>Math.log(Math.tan(Math.PI/4+l*Math.PI/360))*180/Math.PI;
function fit(xs,ys){const n=xs.length,mx=xs.reduce((a,b)=>a+b)/n,my=ys.reduce((a,b)=>a+b)/n;const b=xs.reduce((s,x,i)=>s+(x-mx)*(ys[i]-my),0)/xs.reduce((s,x)=>s+(x-mx)**2,0);return[b,my-b*mx]}
const k=Object.keys(REF),fx=fit(k.map(i=>REF[i][0]),k.map(i=>st[i].c[0])),fy=fit(k.map(i=>merc(REF[i][1])),k.map(i=>st[i].c[1]));
let err=0;k.forEach(i=>{const e=Math.hypot(fx[0]*REF[i][0]+fx[1]-st[i].c[0],fy[0]*merc(REF[i][1])+fy[1]-st[i].c[1]);err=Math.max(err,e)});console.log('ajuste',fx,fy,'error máx',err.toFixed(1));
/* mundo */
const topo=require(path.join(NM,'topojson-client')),W=JSON.parse(fs.readFileSync(path.join(NM,'world-atlas/countries-110m.json')));
(async()=>{const geo=await import('file://'+path.join(NM,'d3-geo/dist/d3-geo.min.mjs'));const fc=topo.feature(W,W.objects.countries);
 const pr=geo.geoNaturalEarth1().rotate([-10,0]).fitSize([720,370],{type:'Sphere'}),pa=geo.geoPath(pr);const w={};
 fc.features.forEach(f=>{if(f.properties.name==='Antarctica'){}const d=pa(f);if(!d)return;w[f.id||f.properties.name]=[f.properties.name,d.replace(/-?\d+\.\d+/g,x=>(+(+x).toFixed(1))).replace(/,/g,' '),pa.centroid(f).map(v=>+v.toFixed(1))]});
 /* contorno de tierra a 50m para el mapa del Mediterráneo y Medio Oriente */
  const LN=r=>{const L=JSON.parse(fs.readFileSync(path.join(NM,`world-atlas/land-${r}.json`)));return topo.feature(L,L.objects.land)};
 const reg=(b,w0,land)=>{const p=geo.geoMercator().center([(b[0]+b[2])/2,0]).scale(w0/((b[2]-b[0])*Math.PI/180)).translate([w0/2,0]);const y0=p([b[0],b[3]])[1],y1=p([b[0],b[1]])[1],h=y1-y0;p.translate([w0/2,-y0]).clipExtent([[-4,-4],[w0+4,h+4]]);const d=geo.geoPath(p)(land).replace(/-?\d+\.\d+/g,x=>(+(+x).toFixed(1))).replace(/,/g,' ');return{b,w:w0,h:+h.toFixed(1),d}};
 const Z={med:reg([-11,22,62,56],720,LN('50m')),santa:reg([33.9,31.0,36.6,33.45],360,LN('10m')),ame:reg([-122,-56,-32,54],420,LN('110m'))};
 for(const z in Z)console.log(z,Z[z].w,Z[z].h,Z[z].d.length);
 /* globo terráqueo: contorno de cada continente en grados×5, guardado como diferencias */
 const src=fs.readFileSync(path.join(R,'src/motor/graficos-lengua-y-mapas.js'),'utf8'),CONT=eval('({'+/const CONT=\{([^}]*)\}/.exec(src)[1]+'})');CONT.antartida='010';delete CONT.nortea;
 const GLB={};for(const c in CONT){const ids=new Set(CONT[c].split(',').map(x=>x.trim()));const gs=W.objects.countries.geometries.filter(g=>ids.has(String(g.id))||ids.has(g.properties.name));const m=topo.merge(W,gs);GLB[c]=m.coordinates.flatMap(P=>P.slice(0,1)).filter(r=>r.length>5).map(r=>{let px=0,py=0;const o=[];r.forEach(([a,b])=>{const x=Math.round(a*5),y=Math.round(b*5);if(o.length&&x===px&&y===py)return;o.push(x-px,y-py);px=x;py=y});return o})}
 const mxr=topo.feature(W,W.objects.countries.geometries.find(g=>String(g.id)==='484')).geometry;GLB.mexico=(mxr.type==='Polygon'?[mxr.coordinates[0]]:mxr.coordinates.map(p=>p[0])).map(r=>{let px=0,py=0;const o=[];r.forEach(([a,b])=>{const x=Math.round(a*5),y=Math.round(b*5);o.push(x-px,y-py);px=x;py=y});return o});
 console.log('globo',Object.entries(GLB).map(([k,v])=>k+':'+v.length+'/'+v.reduce((a,r)=>a+r.length/2,0)).join(' '),JSON.stringify(GLB).length);
 console.log('mundo',Object.keys(w).length,JSON.stringify(w).length,'mx',JSON.stringify(st).length);
 fs.writeFileSync(path.join(R,'src/motor/mapas-datos.js'),`/* Mapas (generado con herramientas/fondo/mapas.js). Estados de México: @svg-maps/mexico, © Victor Cazanave, CC BY 4.0.\n   Mundo y regiones: Natural Earth, dominio público. */\nconst MXE=${JSON.stringify(st)},MXF=${JSON.stringify([fx,fy])},MUN=${JSON.stringify(w)},MUF=${JSON.stringify([+pr.scale().toFixed(3),...pr.translate().map(v=>+v.toFixed(2))])},REG=${JSON.stringify(Z)},GLB=${JSON.stringify(GLB)};\n`);
 console.log('KB',Math.round(fs.statSync(path.join(R,'src/motor/mapas-datos.js')).size/1024))})();
