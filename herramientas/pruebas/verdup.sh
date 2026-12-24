#!/bin/bash
# verdup.sh — busca nombres globales repetidos entre archivos (rompen toda la página)
cd "$(dirname "$0")/../.."; node -e '
const fs=require("fs"),path=require("path");const D={};const walk=d=>fs.readdirSync(d).forEach(f=>{const p=path.join(d,f);if(fs.statSync(p).isDirectory())walk(p);else if(/\.js$/.test(f)&&!/\/fondo\//.test(p))look(p)});
const look=p=>{const s=fs.readFileSync(p,"utf8");for(const m of s.matchAll(/^(?:const|let|function|class)\s+([A-Za-z_$][\w$]*)/gm)){(D[m[1]]||(D[m[1]]=new Set)).add(p)}
for(const m of s.matchAll(/^const ([^\n]*)/gm)){for(const k of m[1].matchAll(/,(sim[A-Z]\w*)=/g))(D[k[1]]||(D[k[1]]=new Set)).add(p)}};walk("src");let n=0;for(const k in D)if(D[k].size>1){console.log(k,[...D[k]].join(" "));n++}console.log("repetidos",n)'
# dibujos 3D con el mismo nombre (el segundo borra al primero)
grep -ohE "T3\.[a-zA-Z0-9]+=\{" src/tres/*.js | sort | uniq -d | sed 's/^/DIBUJO 3D REPETIDO: /'
