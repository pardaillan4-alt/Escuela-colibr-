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
const pick=h=>{const base=h.split('-')[0];/* personas: tono de piel medio */
 const withTone=[base+'-1f3fd'+(h.length>base.length?h.slice(base.length):'')];for(const t of withTone)if(chars[t]&&icons.icons[chars[t]])return chars[t];
 if(chars[h]&&icons.icons[chars[h]])return chars[h];const h2=h.replace(/-200d-(2640|2642)$/,'');if(chars[h2])return chars[h2];return null};
for(const h of [...used.keys()].sort()){const n=pick(h);if(!n){miss.push(h);continue}let b=icons.icons[n].body;b=b.replace(/id="([^"]+)"/g,(m,i)=>`id="${h}${i.length>6?i.slice(-4):i}"`).replace(/url\(#([^)]+)\)/g,(m,i)=>`url(#${h}${i.length>6?i.slice(-4):i})`).replace(/href="#([^"]+)"/g,(m,i)=>`href="#${h}${i.length>6?i.slice(-4):i}"`);
 b=fixPath(b);out[h]=b;tot+=b.length}
fs.writeFileSync(path.join(R,'src/motor/ilustraciones-planas.js'),`/* Ilustraciones planas (vector 32×32) generadas con herramientas/fondo/ilustraciones.js.\n   Dibujos: Fluent UI Emoji «flat», © Microsoft, licencia MIT. */\nconst ILU=${JSON.stringify(out)};\n`);
console.log('ilustraciones',Object.keys(out).length,'KB',Math.round(tot/1024),'sin dibujo',miss.length,miss.map(h=>String.fromCodePoint(...h.split('-').map(x=>parseInt(x,16)))).join(' '));
