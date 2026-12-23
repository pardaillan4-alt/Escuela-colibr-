// Uso: node herramientas/fondo/ilustraciones.js [carpeta node_modules]
// Junta en src/motor/ilustraciones-planas.js las ilustraciones planas (vectoriales) de todos los pictogramas que usa la app.
// Fuente de los dibujos: Fluent UI Emoji «flat» de Microsoft, licencia MIT (paquete npm @iconify-json/fluent-emoji-flat).
const fs=require('fs'),path=require('path');
const R=path.join(__dirname,'..','..'),NM=process.argv[2]||'/home/claude/prof/npm/node_modules';
const P=path.join(NM,'@iconify-json/fluent-emoji-flat');
const icons=JSON.parse(fs.readFileSync(path.join(P,'icons.json'))),chars=JSON.parse(fs.readFileSync(path.join(P,'chars.json')));
const EM=/(?:\p{Regional_Indicator}{2}|[#*0-9]\uFE0F?\u20E3|\p{Extended_Pictographic}(?:\uFE0F|[\u{1F3FB}-\u{1F3FF}])?(?:\u200D\p{Extended_Pictographic}\uFE0F?(?:[\u{1F3FB}-\u{1F3FF}])?)*)/gu;
const hex=e=>[...e].map(c=>c.codePointAt(0)).filter(c=>c!==0xfe0f).map(c=>c.toString(16).padStart(4,'0')).join('-');
const used=new Map();
(function walk(d){for(const f of fs.readdirSync(d)){const p=path.join(d,f),s=fs.statSync(p);if(s.isDirectory())walk(p);else if(/\.(js|txt|html)$/.test(f)&&!/ilustraciones-planas\.js$|\/banco\/.*\.js$|\/fondo\/.*\.js$/.test(p)){for(const m of fs.readFileSync(p,'utf8').match(EM)||[]){const h=hex(m);used.set(h,(used.get(h)||0)+1)}}}})(path.join(R,'src'));
const round=s=>s.replace(/-?\d*\.\d+/g,x=>{let v=(+x).toFixed(2).replace(/0+$/,'').replace(/\.$/,'');v=v.replace(/^(-?)0\./,'$1.');return v===''||v==='-'||v==='-0'?'0':v});
/* junta números sin romper la sintaxis de los trazos: «1.20-3.4» o «0.5 0.5» */
const fixPath=b=>b.replace(/ d="([^"]+)"/g,(m,d)=>' d="'+d.replace(/-?\d*\.\d+(?:e-?\d+)?|-?\d+/g,x=>x.includes('.')?' '+round(x):' '+x).replace(/\s+/g,' ').replace(/ ?([a-zA-Z]) ?/g,'$1').replace(/ -/g,'-').trim()+'"');
const out={};let miss=[],tot=0;
const ALIAS={'1f9d2':'1f466'};/* 🧒 se dibuja como niño: en la app acompaña a «el niño» */
const pick=h=>{h=ALIAS[h]||h;const base=h.split('-')[0];/* personas: tono de piel medio */
 const withTone=[base+'-1f3fd'+(h.length>base.length?h.slice(base.length):'')];for(const t of withTone)if(chars[t]&&icons.icons[chars[t]])return chars[t];
 if(chars[h]&&icons.icons[chars[h]])return chars[h];const h2=h.replace(/-200d-(2640|2642)$/,'');if(chars[h2])return chars[h2];return null};
/* dibujos propios: lo que Fluent no trae (mano a la derecha y banderas sencillas) */
const flag=(b,t='')=>`<rect x="2" y="7" width="28" height="18" rx="1.5" fill="#fff"/>${b}<rect x="2" y="7" width="28" height="18" rx="1.5" fill="none" stroke="#b9c4d2" stroke-width=".8"/>${t}`;
const vert=(a,b,c)=>flag(`<path d="M3.5 7H11.3V25H3.5A1.5 1.5 0 0 1 2 23.5V8.5A1.5 1.5 0 0 1 3.5 7z" fill="${a}"/><path d="M11.3 7h9.400v18h-9.400z" fill="${b}"/><path d="M20.7 7H28.5A1.5 1.5 0 0 1 30 8.5V23.5A1.5 1.5 0 0 1 28.5 25H20.7z" fill="${c}"/>`);
const stars=(n,cx,cy,r,q,f)=>Array.from({length:n},(_,i)=>{const a=i*2*Math.PI/n-Math.PI/2;return`<circle cx="${(cx+r*Math.cos(a)).toFixed(1)}" cy="${(cy+r*Math.sin(a)).toFixed(1)}" r="${q}" fill="${f}"/>`}).join('');
const PROPIAS={'1f449':()=>`<g transform="matrix(-1 0 0 1 32 0)">${icons.icons['backhand-index-pointing-left-medium'].body}</g>`,
 '1f1ef-1f1f5':()=>flag('<circle cx="16" cy="16" r="5.4" fill="#d5233f"/>'),
 '1f1eb-1f1f7':()=>vert('#26418f','#fff','#d5233f'),'1f1ee-1f1f9':()=>vert('#1c8a4e','#fff','#d5233f'),'1f1ee-1f1ea':()=>vert('#1c8a4e','#fff','#f08a24'),
 '1f1ea-1f1f8':()=>flag('<path d="M2 8.5A1.5 1.5 0 0 1 3.5 7h25A1.5 1.5 0 0 1 30 8.500V11.500H2z M2 20.500H30V23.500A1.500 1.500 0 0 1 28.500 25h-25A1.500 1.500 0 0 1 2 23.500z" fill="#c8202f"/><path d="M2 11.500h28v9H2z" fill="#f7c62f"/><path d="M8 13.500h4v3.500a2 2 0 0 1-4 0z" fill="#c8202f"/>'),
 '1f1fb-1f1e6':()=>flag('<path d="M3.500 7H16V25H3.500A1.500 1.500 0 0 1 2 23.500V8.500A1.500 1.500 0 0 1 3.500 7z" fill="#f7d23c"/><path d="M21 12l5 7M26 12l-5 7" stroke="#b58a12" stroke-width="1.600" stroke-linecap="round"/><path d="M21.500 13.500h4l-2-3z" fill="#e0b22b"/>'),
 '1f1fa-1f1f8':()=>flag([0,1,2,3,4,5,6].map(i=>`<path d="M2.4 ${(7.4+i*2.6).toFixed(1)}h27.200v1.400H2.400z" fill="#c8202f"/>`).join('')+'<path d="M2 8.500A1.500 1.500 0 0 1 3.500 7H14v9.500H2z" fill="#2b3f8c"/>'+[0,1,2].map(r=>[0,1,2,3].map(c=>`<circle cx="${4+c*2.700}" cy="${9+r*2.700}" r=".7" fill="#fff"/>`).join('')).join('')),
 '1f1e8-1f1e6':()=>vert('#d5233f','#fff','#d5233f')+'<path d="M16 10.500l1 2.200 1.700-.7-.6 3 1.700-.3-2.600 3.100h-2.400l-2.600-3.100 1.700.3-.6-3 1.700.7z" fill="#d5233f"/><path d="M15.700 17h.6v4h-.6z" fill="#d5233f"/>',
 '1f1e7-1f1f7':()=>flag('<rect x="2" y="7" width="28" height="18" rx="1.500" fill="#1c8a4e"/><path d="M16 9l10.500 7L16 23 5.500 16z" fill="#f7c62f"/><circle cx="16" cy="16" r="4" fill="#26418f"/><path d="M12.200 15.200c2.600-.6 5.400 0 7.500 1.700" stroke="#fff" stroke-width=".9" fill="none"/>'),
 '1f1ea-1f1fa':()=>flag('<rect x="2" y="7" width="28" height="18" rx="1.500" fill="#26418f"/>'+stars(12,16,16,6,.9,'#f7c62f')),
 '1f1fa-1f1f3':()=>flag('<rect x="2" y="7" width="28" height="18" rx="1.500" fill="#4f97d8"/><circle cx="16" cy="15.500" r="4.200" fill="none" stroke="#fff" stroke-width="1"/><path d="M11.800 15.500h8.400M16 11.300v8.400" stroke="#fff" stroke-width=".7"/><path d="M10.200 14c-.6 4 2 7 5.800 7.300 3.800-.3 6.400-3.300 5.800-7.300" fill="none" stroke="#fff" stroke-width="1.100" stroke-linecap="round"/>'),
 '1f1ec-1f1e7':()=>flag('<rect x="2" y="7" width="28" height="18" rx="1.500" fill="#26418f"/><path d="M2.600 7.600L29.400 24.400M29.400 7.600L2.600 24.400" stroke="#fff" stroke-width="3.600"/><path d="M2.600 7.600L29.400 24.400M29.400 7.600L2.600 24.400" stroke="#d5233f" stroke-width="1.300"/><path d="M16 7v18M2 16h28" stroke="#fff" stroke-width="6"/><path d="M16 7v18M2 16h28" stroke="#d5233f" stroke-width="3.400"/>'),
 '1f1f7-1f1fa':()=>flag('<path d="M2 13h28v6H2z" fill="#26418f"/><path d="M2 19H30V23.500A1.500 1.500 0 0 1 28.500 25h-25A1.500 1.500 0 0 1 2 23.500z" fill="#d5233f"/>'),
 '1f1f5-1f1ea':()=>vert('#d5233f','#fff','#d5233f'),
 '1f1e7-1f1e9':()=>flag('<rect x="2" y="7" width="28" height="18" rx="1.500" fill="#10705a"/><circle cx="14.500" cy="16" r="5.200" fill="#e8384f"/>'),
 '1f1e8-1f1fa':()=>flag('<path d="M3.500 7h25A1.500 1.500 0 0 1 30 8.500v2.100H2V8.500A1.500 1.500 0 0 1 3.500 7zM2 14.200h28v3.600H2zM2 21.400h28v2.100a1.500 1.500 0 0 1-1.500 1.500h-25A1.500 1.500 0 0 1 2 23.500z" fill="#26418f"/><path d="M2.300 7.900L16 16 2.300 24.100z" fill="#d5233f"/><path d="M6.700 13l.8 2.100h2.200l-1.800 1.400.7 2.200-1.900-1.300-1.900 1.300.7-2.200-1.800-1.400h2.200z" fill="#fff"/>'),
 '1f1f8-1f1fb':()=>flag('<path d="M3.500 7h25A1.500 1.500 0 0 1 30 8.500V13H2V8.500A1.500 1.500 0 0 1 3.500 7zM2 19h28v4.500a1.500 1.500 0 0 1-1.500 1.500h-25A1.500 1.500 0 0 1 2 23.500z" fill="#2456b8"/><circle cx="16" cy="16" r="2.300" fill="none" stroke="#1c8a4e" stroke-width=".9"/><path d="M16 14.700l1.200 2h-2.400z" fill="#f0b428"/>'),
 '1f1f3-1f1ea':()=>flag('<path d="M3.500 7h25A1.500 1.500 0 0 1 30 8.500V13H2V8.500A1.500 1.500 0 0 1 3.500 7z" fill="#e8731f"/><path d="M2 19h28v4.500a1.500 1.500 0 0 1-1.500 1.500h-25A1.500 1.500 0 0 1 2 23.500z" fill="#1c9a4e"/><circle cx="16" cy="16" r="2.300" fill="#e8731f"/>'),
 '1f469-200d-2764-200d-1f468':()=>'<path d="M2.500 30c0-6 2.800-9.500 6.500-9.500s6.500 3.500 6.500 9.500z" fill="#e0476b"/><path d="M16.500 30c0-6 2.800-9.500 6.500-9.500s6.500 3.500 6.500 9.500z" fill="#2f6fd0"/><path d="M4 21c-1.500-6 .500-11 5-11s6.500 5 5 11z" fill="#4a2c1a"/><circle cx="9" cy="15.500" r="4.300" fill="#d3966c"/><circle cx="23" cy="15.500" r="4.300" fill="#d3966c"/><path d="M18.500 14.500c0-3 2-4.700 4.500-4.700s4.500 1.700 4.500 4.700c-1.500-1.800-3-2.200-4.500-2.200s-3 .4-4.500 2.200z" fill="#33211a"/><path d="M4.800 14.500c1-2.600 6.400-3.200 8.400 0-.2-3-1.800-4.300-4.200-4.300s-4 1.500-4.200 4.300z" fill="#4a2c1a"/><path d="M16 9.200c-3-2-4.200-3.300-4.200-5a2.200 2.200 0 0 1 4.200-.9 2.200 2.200 0 0 1 4.200.9c0 1.700-1.200 3-4.200 5z" fill="#f03a4c"/>'};
for(const h of [...used.keys()].sort()){if(PROPIAS[h]){out[h]=PROPIAS[h]();tot+=out[h].length;continue}const n=pick(h);if(!n){miss.push(h);continue}let b=icons.icons[n].body;b=b.replace(/id="([^"]+)"/g,(m,i)=>`id="${h}${i.length>6?i.slice(-4):i}"`).replace(/url\(#([^)]+)\)/g,(m,i)=>`url(#${h}${i.length>6?i.slice(-4):i})`).replace(/href="#([^"]+)"/g,(m,i)=>`href="#${h}${i.length>6?i.slice(-4):i}"`);
 b=fixPath(b);out[h]=b;tot+=b.length}
fs.writeFileSync(path.join(R,'src/motor/ilustraciones-planas.js'),`/* Ilustraciones planas (vector 32×32) generadas con herramientas/fondo/ilustraciones.js.\n   Dibujos: Fluent UI Emoji «flat», © Microsoft, licencia MIT. */\nconst ILU=${JSON.stringify(out)};\n`);
console.log('ilustraciones',Object.keys(out).length,'KB',Math.round(tot/1024),'sin dibujo',miss.length,miss.map(h=>String.fromCodePoint(...h.split('-').map(x=>parseInt(x,16)))).join(' '));
