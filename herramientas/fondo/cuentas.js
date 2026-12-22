/* node herramientas/fondo/cuentas.js [archivo…] — revisa las cuentas escritas en los textos: «25 + 13 = 38», «100 − 64 = 36», «20 ÷ 4 = 5»… */
const fs=require("fs"),path=require("path"),D=path.join(__dirname,"../../src/fondo");
const F=process.argv.slice(2).length?process.argv.slice(2).map(x=>path.join(D,x.replace(/\.txt$/,"")+".txt")):fs.readdirSync(D).filter(f=>f.endsWith(".txt")).map(f=>path.join(D,f));
let n=0,m=0;
for(const f of F){fs.readFileSync(f,"utf8").split("\n").forEach((l,i)=>{if(/^\s*(!|\/\/)/.test(l))return;/* los renglones «!» enseñan errores a propósito */
 const t=l.replace(/\*\*/g,"").replace(/_/g,"").replace(/(\d),(\d{3})/g,"$1$2").replace(/(\d) (?=\d{3}(?!\d))/g,"$1");
 for(const x of t.matchAll(/(?<![\d.\/+\-−×÷*])\$?(\d+(?:\.\d+)?(?:\s*[+−\-×÷]\s*\$?\d+(?:\.\d+)?)+)\s*(=|≠|<|>)\s*\$?(\d+(?:\.\d+)?(?:\s*[+−\-×÷]\s*\$?\d+(?:\.\d+)?)*)(?![\d\/]|\s*[+−×÷]\s*[?▢])/g)){
  const ev=e=>{const q=e.replace(/\$/g,"").replace(/−/g,"-").replace(/×/g,"*").replace(/÷/g,"/");return Function("return "+q)()};let a,b;try{a=ev(x[1]);b=ev(x[3])}catch(e){continue}n++;
  const ok=x[2]==="="?Math.abs(a-b)<1e-9:x[2]==="≠"?a!==b:x[2]==="<"?a<b:a>b;if(!ok){m++;console.log(path.basename(f)+":"+(i+1),x[0],"→",a,"| ",l.slice(0,140))}}})}
console.log(n+" cuentas revisadas, "+m+" para mirar");
