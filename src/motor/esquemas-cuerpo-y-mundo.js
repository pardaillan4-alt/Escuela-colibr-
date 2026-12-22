/* ============ Más dibujos con partes: el cuerpo por dentro, animales, cosas y lugares ============
   Mismo formato que esquemas.js: EQ.nombre={t,h,s,p}. El movimiento va aquí mismo (EQM.nombre). */
(()=>{const{p,c,e,r,g,t,L,fondo,flecha,mv,HUE,HUS,PIEL,PIES}=EQH,{gir,mec,lat,bri,flo,fla,flu,va,vib,ond}=mv,K="#22324a";

/* ===== Cuerpo ===== */
const TRIPA="M196 204H214Q224 204 224 212T214 220H158Q148 220 148 228T158 236H214Q224 236 224 244T214 252H166",COLON="M140 262V212Q140 196 154 196",GRUESO="M126 264V206Q126 190 142 190H222Q238 190 238 206V248Q238 264 214 266Q188 268 182 280V298";
EQ.digestivo={t:"El camino de la comida",h:298,s:()=>fondo(298,"#fff4ec","#fbe0cf")+
 p("M152 68Q150 82 132 88Q96 98 88 136L80 298H280L272 136Q264 98 228 88Q210 82 208 68Z","#f3cdb0",PIES,3.5)+e(180,42,36,38,"#f3cdb0",PIES,3.5)+c(167,34,3.4,"#33231a")+c(193,34,3.4,"#33231a")+p("M144 30Q150 2 180 4Q210 2 216 30Q200 18 180 18Q160 18 144 30Z","#4a2e1d")+
 p("M166 54Q180 48 194 54Q190 68 180 68Q170 68 166 54Z","#b8323f","#7a1c28",2)+p("M169 55h22","","#fff",3)+
 p("M180 62V140","","#b8465f",14)+p("M180 62V140","","#f7b8c4",8)+
 p("M108 148Q140 122 196 138Q196 164 158 172Q112 180 108 148Z","#a8483c","#6d261d",3)+
 p(GRUESO,"","#a5583c",19)+p(GRUESO,"","#e39a7c",12)+p("M126 218h0M126 236h0M160 190h0M190 190h0M238 222h0M238 240h0","","#a5583c",12,'opacity=".35"')+
 p("M172 134Q176 146 194 142Q242 132 246 164Q246 200 208 200Q192 200 186 192Q206 184 200 168Q192 154 172 152Z","#ef8ba0","#a93c58",3.5)+p("M212 152Q228 152 230 168M206 192Q222 192 230 182","","#c65a72",2.5)+
 p(TRIPA,"","#b34a68",13)+p(TRIPA,"","#ffc2cf",7.5),
 p:[[262,40,192,58,"Boca","muele la comida y la moja con saliva"],[108,98,176,104,"Esófago","tubo que empuja el bocado hacia abajo"],[50,158,120,154,"Hígado","fabrica un jugo que deshace la grasa"],[312,150,238,162,"Estómago","la revuelve con jugos fuertes hasta hacerla papilla"],[312,214,220,214,"Intestino delgado","aquí los nutrientes pasan a la sangre"],[50,226,126,232,"Intestino grueso","le saca el agua a lo que sobra"],[238,284,184,290,"Recto","guarda los desechos hasta que vas al baño"]]};
EQM.digestivo=()=>L(3,i=>va(`M180 56V138Q186 150 214 154Q236 170 210 188Q198 196 196 204H214Q224 204 224 212T214 220H158Q148 220 148 228T158 236H214Q224 236 224 244T214 252H166Q140 258 128 250V206Q126 190 142 190H222Q238 190 238 206V248Q238 264 214 266Q188 268 182 280V296`,15,-i*5,c(0,0,5.5,["#ffc62e","#8fce5a","#ff8a3d"][i],"#7a4b1e",1.6)));

EQ.corazon={t:"El corazón por dentro",h:276,s:()=>fondo(276,"#fff4f4","#fbdfe0")+
 p("M96 30V116","","#24479c",22)+p("M96 30V116","","#5b83e0",15)+p("M206 104V56Q208 24 242 28Q270 32 270 66","","#8f1f33",25)+p("M206 104V56Q208 24 242 28Q270 32 270 66","","#e2505f",18)+p("M172 104V58Q160 34 128 42","","#24479c",22)+p("M172 104V58Q160 34 128 42","","#5b83e0",15)+p("M322 112H262M322 134H262","","#8f1f33",14)+p("M322 112H262M322 134H262","","#e2505f",8)+
 lat(182,170,.62,1.035,p("M184 94C146 62 84 76 80 136C78 194 142 236 190 262C246 232 292 184 284 126C276 74 218 66 184 94Z","#c93a4c","#7c1a2b",5)+
  p("M98 122Q124 92 170 104V140Q132 156 98 144Z","#7d9fea","#24479c",3)+p("M100 158Q136 168 170 154V232Q112 204 100 158Z","#5b83e0","#24479c",3)+p("M198 106Q240 90 268 118Q274 134 268 146Q232 156 198 142Z","#f59aa0","#8f1f33",3)+p("M198 156Q236 170 268 160Q262 212 200 240Z","#e8606c","#8f1f33",3)+
  p("M116 148L132 160L148 150M214 148L230 162L248 154","","#fff",4.5)),
 p:[[40,132,112,128,"Aurícula derecha","recibe la sangre usada del cuerpo"],[46,208,126,190,"Ventrículo derecho","la manda a los pulmones por oxígeno"],[318,170,250,128,"Aurícula izquierda","recibe la sangre fresca de los pulmones"],[318,226,234,196,"Ventrículo izquierdo","¡el más fuerte!: la lanza a todo el cuerpo"],[316,40,268,44,"Aorta","la arteria más gruesa"],[40,58,90,66,"Vena cava","por aquí regresa la sangre"],[182,256,228,160,"Válvulas","puertitas de un solo sentido: nada regresa"]]};
EQM.corazon=()=>L(3,i=>va("M96 26V112Q124 118 134 132V166Q150 200 160 180Q170 150 172 104V58Q160 34 122 42",4.8,-i*1.6,c(0,0,5,"#2f5fd6","#fff",1.4))+va("M326 122H262Q236 124 232 140V170Q222 210 210 186Q202 150 206 104V56Q208 24 242 28Q270 32 270 72",4.8,-i*1.6-.8,c(0,0,5,"#ff2f45","#fff",1.4)));

EQ.cerebro={t:"El cerebro y la médula",h:252,s:()=>fondo(252,"#f3f0ff","#e2dcfa")+
 p("M112 252V204Q64 180 64 114Q68 24 172 20Q266 20 274 106L298 148Q302 158 286 160L284 182Q282 202 250 200L222 200V252Z",PIEL,PIES,4)+p("M66 100Q66 14 172 12Q240 12 262 58Q216 38 172 48Q120 58 104 100Q92 118 96 146Q74 138 66 100Z","#4a2e1d")+
 p("M88 116Q92 42 172 40Q252 42 254 106Q252 134 228 144H128Q92 144 88 116Z",HUE,HUS,4)+
 p("M100 114Q100 56 170 52Q240 52 242 102Q242 128 214 132H150Q104 136 100 114Z","#f6a9b8","#b34f68",3.5)+
 p("M170 54Q160 72 174 86Q184 98 176 114M118 92Q136 84 146 98T172 104M204 60Q196 78 210 88T236 96M124 118Q142 108 156 122M190 116Q206 104 222 116M140 66Q136 76 146 84","","#b34f68",3)+
 e(126,146,25,14,"#e57f95","#a3405a",3)+p("M106 142h40M104 148h44M110 154h34","","#a3405a",1.6)+
 p("M160 132Q164 160 150 184V252","","#b5780f",16)+p("M160 132Q164 160 150 184V252","","#ffd98a",10)+p("M150 206h-24M150 224h-26M150 242h-26M150 214h26M150 232h26","","#e0a83a",3)+
 e(262,116,11,8,"#fff",PIES,2)+c(265,116,4,"#22324a")+p("M250 118Q236 122 232 112","","#e0a83a",4),
 p:[[326,48,222,76,"Cerebro","piensa, siente, recuerda y decide"],[38,168,110,148,"Cerebelo","guarda el equilibrio y afina tus movimientos"],[204,176,160,158,"Tronco","hace latir el corazón y respirar sin que lo pienses"],[66,226,146,218,"Médula espinal","la autopista de los mensajes, dentro de tu columna"],[116,24,134,48,"Cráneo","casco de hueso que lo protege"],[326,206,240,120,"Nervio del ojo","le lleva lo que ves"]]};
EQM.cerebro=()=>L(2,i=>va("M264 116Q236 122 220 106Q190 92 164 122Q166 160 150 184V252",3.6,-i*1.8,c(0,0,8,"#ffe14a","",0,'opacity=".5"')+c(0,0,3.8,"#fff","#ffb400",2)))+bri(1.4,0,.5,p("M170 54Q160 72 174 86Q184 98 176 114M204 60Q196 78 210 88T236 96M118 92Q136 84 146 98T172 104","","#fff6c8",3));

EQ.brazo={t:"Los músculos trabajan en pareja",h:236,s:()=>{const F=p("M196 154L252 58","",PIES,60)+p("M196 154L252 58","",PIEL,53)+p("M252 58l16-26M250 54l4-30M246 56l-10-24","",PIES,17)+p("M252 58l16-26M250 54l4-30M246 56l-10-24","",PIEL,11)+p("M194 152L242 70M206 158L254 78","",HUS,13)+p("M194 152L242 70M206 158L254 78","",HUE,8);return fondo(236,"#fff4ec","#fbe0cf")+
 p("M0 118H60Q130 118 196 154","",PIES,92)+p("M0 118H60Q130 118 196 154","",PIEL,85)+mec(198,154,2.2,6,F)+
 p("M20 116Q110 118 192 152","",HUS,20)+p("M20 116Q110 118 192 152","",HUE,14)+c(200,156,13,HUE,HUS,3)+
 lat(116,92,2.2,1.09,p("M34 98Q84 48 150 82Q184 102 214 126Q176 128 140 122Q84 112 34 106Z","#e2505f","#8f1f33",3.5)+p("M60 94Q100 72 140 90M70 102Q110 90 156 108","","#b8323f",2.5))+p("M196 122L224 112","","#fff",7)+p("M196 122L224 112","","#cfd6de",1.5)+
 p("M30 126Q90 128 178 164L188 168Q150 188 104 172Q56 156 30 134Z","#c2404f","#7c1a2b",3.5)+p("M60 140Q110 146 156 170","","#8f1f33",2.5)},
 p:[[92,28,104,80,"Bíceps","se acorta… y el brazo se dobla"],[64,206,98,158,"Tríceps","se acorta… y el brazo se estira"],[24,64,48,117,"Húmero","el hueso de arriba"],[316,120,244,96,"Cúbito y radio","los dos huesos del antebrazo"],[176,40,206,118,"Tendón","cuerda que amarra el músculo al hueso"],[270,192,204,160,"Codo","la bisagra: una articulación"]]};

/* ===== Animales y ecosistemas ===== */
EQ.arana={t:"Las partes de una araña",h:236,s:()=>fondo(236,"#f4f8ee","#dfeccd")+p("M0 0L150 90M360 0L210 90M180 0V60M0 70Q90 84 180 60T360 66M40 0Q110 50 180 34T320 0","","#fff",2.5)+
 [[-1],[1]].map(([k])=>p(`M${180+k*24} 92L${180+k*78} 58L${180+k*122} 82M${180+k*26} 100L${180+k*92} 90L${180+k*142} 122M${180+k*26} 108L${180+k*88} 122L${180+k*128} 168M${180+k*22} 116L${180+k*62} 150L${180+k*84} 206`,"","#4a3320",7)).join("")+
 e(180,166,42,50,"#8a5a3a","#4a3320",4)+p("M180 128Q196 146 180 162Q164 146 180 128M180 166Q194 180 180 194Q166 180 180 166","#d9a45c","#4a3320",1.8)+p("M172 214l-5 12M180 216v13M188 214l5 12","","#4a3320",4)+
 e(180,96,29,27,"#a9713f","#4a3320",4)+p("M168 72Q164 60 172 54M192 72Q196 60 188 54","","#4a3320",6)+[[169,82,4.6],[191,82,4.6],[177,76,3.2],[183,76,3.2],[161,88,2.8],[199,88,2.8],[172,91,2.4],[188,91,2.4]].map(([x,y,q])=>c(x,y,q,"#111")+c(x-1,y-1,q*.3,"#fff")).join(""),
 p:[[262,24,194,82,"Ojos","casi todas tienen ocho, ¡y aun así ven poquito!"],[76,30,170,60,"Colmillos","con ellos atrapa insectos"],[32,120,98,96,"Ocho patas","los insectos solo tienen seis"],[322,206,204,104,"Cefalotórax","cabeza y pecho en una sola pieza"],[70,206,150,180,"Abdomen","la parte de atrás"],[256,214,186,224,"Hileras","de aquí sale el hilo de seda"]]};
EQM.arana=()=>flu("M180 228V236","#fff",3,"4 6",.8);

EQ.selva={t:"La selva tiene pisos, como un edificio",h:300,s:()=>{const A=(x,y,h,q,k)=>r(x-q*.12,y,q*.24,h,2,"#7a5230","#553719",2)+e(x,y-q*.12,q,q*.5,k,"#1f6b35",2.5)+e(x-q*.45,y+q*.14,q*.55,q*.34,k,"#1f6b35",2)+e(x+q*.45,y+q*.14,q*.55,q*.34,k,"#1f6b35",2);return fondo(300,"#bfe6f7","#5fae72")+
 A(98,54,220,40,"#3f9f52")+A(276,42,230,38,"#4aa85c")+r(0,176,360,124,0,"#1f6b3f",'',0,'opacity=".34"')+A(40,118,160,46,"#2f8a48")+A(168,112,166,52,"#2a8044")+A(326,120,158,44,"#2f8a48")+
 r(0,212,360,88,0,"#12452a",'',0,'opacity=".36"')+[[70,206],[136,214],[222,208],[304,216]].map(([x,y])=>r(x-3,y,6,72,2,"#6b4a2a")+[-1,1,0].map(k=>p(`M${x} ${y}q${k*26} -22 ${k*44} 2q${-k*20} -4 ${-k*44} -2`,"#3aa05c","#1c5b34",1.8)).join("")).join("")+
 p("M0 276Q90 264 180 274T360 270V300H0Z","#5a3d26","#3f2a1a",3)+L(14,i=>p(`M${10+i*26} ${284+(i%3)*4}q8-7 15 0q-8 6-15 0z`,["#b5622a","#8a6a3a","#d08a35"][i%3]))+
 g("translate(276 22)",p("M-14 4Q-2-12 14 0Q8 12-6 10Z","#7a4b2b","#3f2612",2)+p("M-2-2Q-14-20-28-14M4-2Q12-20 26-16","","#5a3a1f",5)+c(15,0,5,"#fff","#3f2612",1.5)+p("M19 0l7 2-7 3z","#ffb02e"))+
 g("translate(196 104)",e(0,8,11,15,"#22252e")+c(2,-9,9,"#22252e")+c(6,-10,2,"#fff")+p("M9-12Q30-14 34 2Q22-4 9-4Z","#ffb02e","#c96f12",1.5)+p("M-2 0Q8 4 6 14","","#fff",4)+p("M-4 22l-4 14","","#22252e",5))+
 g("translate(108 126)",e(0,8,9,12,"#8a5a34","#4a2e1d",2)+c(0,-9,9,"#8a5a34","#4a2e1d",2)+e(0,-7,6,5,"#e8c39a")+c(-2.5,-9,1.4,"#111")+c(2.500,-9,1.4,"#111")+p("M6 16Q24 20 22 2","","#8a5a34",4)+p("M-7 2Q-18-6-16-20M7 2Q16-6 15-20","","#8a5a34",5))+
 g("translate(236 262)",p("M-34 6Q-30-14-6-12H18Q30-22 38-10Q42 0 32 6H28V18H20V8H-20V18H-28V8Z","#f0b040","#7a4b12",2.5)+[[-20,-4],[-8,-5],[4,-4],[14,-6],[-14,3],[0,4]].map(([x,y])=>c(x,y,3,"none","#5a3a12",2)).join("")+c(33,-9,1.8,"#111")+p("M-34 2Q-48-4-46-18","","#f0b040",5))},
 p:[[330,20,276,30,"Emergentes","los gigantes: los primeros en recibir el Sol y el viento"],[36,86,124,108,"Dosel","el techo de hojas: aquí vive la mayoría de los animales"],[332,186,304,216,"Sotobosque","plantas de hojas enormes, porque llega poca luz"],[38,262,92,284,"Suelo","oscuro y húmedo; todo se vuelve abono"],[310,262,262,256,"Jaguar","el cazador que cuida el equilibrio"]]};
EQM.selva=()=>flo(9,-40,8,g("translate(210 26)",p("M-10 0Q-5-7 0 0Q5-7 10 0","","#22324a",2.4)))+L(6,i=>va(`M${40+i*56} -8L${30+i*56} 300`,2.6,-i*.43,p("M0 0v9","","#dff3ff",2.4)));

/* ===== Materia, sonido y energía ===== */
EQ.filtro={t:"Así se filtra una mezcla",h:256,s:()=>fondo(256,"#eef7ff","#dcecf9")+r(0,232,360,24,0,"#c9a06a")+p("M62 232V24M40 232H102M62 96H150","","#5b6673",7)+
 g("translate(262 40) rotate(28)",p("M-26-24H26L20 34Q0 40-20 34Z","#dff0fb","#7fa9c4",3.5)+p("M-22-2H22L18 30Q0 36-18 30Z","#a98a5b")+L(9,i=>c(-14+(i*13)%30,6+(i*7)%22,2.6,"#6b4a2a")))+
 p("M112 84H238L186 150V178H164V150Z","#dff0fb","#5e9cc4",4)+p("M124 90H226L175 146Z","#fffdf6","#cdbf9f",2.5)+p("M136 104H214L175 143Z","#c9b08a")+L(12,i=>c(150+(i*17)%52,110+(i*5)%16,2.6,"#7a5230"))+
 p("M126 184H224V224Q224 232 214 232H136Q126 232 126 224Z","#eef9ff","#5e9cc4",4)+p("M129 206H221V223Q221 229 213 229H137Q129 229 129 223Z","#7cc6ee"),
 p:[[326,78,270,58,"Mezcla","agua revuelta con tierra"],[74,132,124,98,"Embudo","la guía para que no se derrame"],[304,130,208,106,"Papel filtro","tiene hoyitos tan chicos que solo deja pasar el agua"],[78,176,158,116,"Residuo","lo sólido que se queda atorado"],[300,206,206,216,"Agua filtrada","¡se ve clara!, pero todavía hay que hervirla para beberla"]]};
EQM.filtro=()=>L(4,i=>va("M175 172V208",1.4,-i*.35,p("M0-6q-5 7 0 10q5-3 0-10z","#6cc4f5","#2f86c9",1.2)))+L(3,i=>va("M232 76Q214 78 206 96",1.6,-i*.53,c(0,0,4,"#a98a5b","#7a5230",1)));

EQ.guitarra={t:"La guitarra hace vibrar el aire",h:226,s:()=>fondo(226,"#fdf6e8","#f6e2bf")+
 p("M36 112Q30 66 74 62Q98 60 112 76Q130 88 148 76Q196 62 196 112Q196 162 148 148Q130 136 112 148Q98 164 74 162Q30 158 36 112Z","#e0a058","#7a4b1e",5)+p("M46 112Q42 74 76 71Q96 69 109 85Q130 99 150 85Q187 74 187 112Q187 150 150 139Q130 125 109 139Q96 155 76 153Q42 150 46 112Z","#eebb78")+
 c(146,112,25,"#3a2414","#7a4b1e",4)+r(58,96,15,32,3,"#5a3318","#3a2010",2)+r(168,100,136,24,2,"#5a3318","#3a2010",2.5)+L(9,i=>p(`M${186+i*13} 100V124`,"","#cfb27a",2))+p("M304 96H346Q352 96 352 102V122Q352 128 346 128H304Z","#7a4b1e","#3a2010",3)+L(3,i=>c(316+i*13,90,5,"#f3dfb0","#8a6a3a",2)+c(316+i*13,134,5,"#f3dfb0","#8a6a3a",2))+
 vib(p("M66 103H340M66 108H340M66 113H340M66 118H340M66 122H340","","#f8f4e8",1.6)),
 p:[[238,56,234,108,"Cuerdas","al jalarlas vibran: ¡ahí nace el sonido!"],[60,30,82,82,"Caja","de madera y hueca: agranda el sonido"],[146,26,146,100,"Boca","por aquí sale el sonido"],[232,176,226,124,"Trastes","si pisas aquí, la cuerda se acorta y suena más agudo"],[328,176,329,134,"Clavijas","aprietan o aflojan para afinar"],[60,196,66,128,"Puente","donde se amarran las cuerdas"]]};
EQM.guitarra=()=>L(3,i=>va("M150 88Q168 44 214 14",2.4,-i*.8,p("M-10-8Q2 0 0 14","","#c2571f",3)));

EQ.foco={t:"Un foco por dentro",h:250,s:()=>fondo(250,"#1d2750","#3a3a6a")+c(180,92,92,"#ffd24a","",0,'opacity=".16"')+c(180,92,70,"#ffe27a","",0,'opacity=".22"')+
 p("M180 26C132 26 112 62 118 98C122 126 148 140 152 170H208C212 140 238 126 242 98C248 62 228 26 180 26Z","#fff8dc","#d8cfa8",4,'fill-opacity=".62"')+p("M168 170V112L156 92M192 170V112L204 92","","#8a94a3",4)+p("M156 92l8-10 8 12 8-12 8 12 8-12 8 10","","#ff9d1e",5)+p("M172 170V132H188V170","","#cfd6de",3)+
 r(150,168,60,42,4,"#c9ced6","#6e7681",3.5)+p("M150 178l60 6M150 190l60 6M150 202l60 4","","#8a94a3",3)+p("M158 210H202L192 224H168Z","#3a3f4a","#22262e",3)+c(180,226,6,"#d9a51f","#8a6a1c",2),
 p:[[300,36,232,64,"Vidrio","encierra un gas para que el alambre no se queme"],[60,60,158,88,"Filamento","alambre finísimo que se calienta tanto que brilla"],[60,140,168,140,"Alambres","llevan la corriente"],[304,186,210,190,"Rosca","se atornilla; por aquí entra la corriente"],[80,228,176,226,"Contacto","la otra puerta de la corriente: así se cierra el circuito"]]};
EQM.foco=()=>bri(1.5,.05,.6,c(180,90,58,"#fff3a8"))+L(4,i=>va("M180 230V206L192 170V112L204 92L196 82L188 94L180 82L172 94L164 82L156 92L168 112V170L152 196",3.2,-i*.8,c(0,0,3.4,"#7fe0ff","#fff",1.2)));

/* ===== Lugares ===== */
EQ.relieve={t:"Las formas de la Tierra",h:262,s:()=>fondo(262,"#cfe9fb","#fdf3de")+
 p("M0 190L52 70L88 128L122 58L176 178L190 190V262H0Z","#8d7b6a","#5f5145",3)+p("M122 58L104 98L116 94L126 104L134 92L142 98ZM52 70L38 102L50 98L60 106L66 96Z","#fff","#c9d4e2",2)+
 p("M150 262L166 196Q190 204 206 196L222 132H298L312 200Q330 206 360 200V262Z","#c98a4e","#7a4b1e",3)+p("M214 162H304M208 184H309","","#a86a34",3)+p("M222 132H298L300 142H220Z","#9ecb7c","#5f9430",2)+
 p("M0 206Q70 190 128 202Q166 214 206 206Q280 194 360 212V262H0Z","#8fc46b","#5f9430",3)+p("M96 262Q104 236 128 224Q152 214 150 202","","#4a9fdc",9)+p("M96 262Q104 236 128 224Q152 214 150 202","","#8ccbf3",4)+
 p("M316 262Q320 232 360 224V262Z","#4a9fdc","#2f7fb8",2.5)+p("M306 262Q312 228 360 216","","#f6e3b0",7)+L(5,i=>g(`translate(${[24,52,214,246,276][i]} ${[222,236,230,240,226][i]})`,p("M0 8V0","","#7a4b2b",3)+p("M0-12L8 2H-8Z","#3f8f46","#2b6b32",1.5))),
 p:[[122,24,122,66,"Montaña","tierra muy alta y empinada"],[52,36,86,118,"Sierra","muchas montañas en fila"],[196,96,184,196,"Valle","tierra baja entre las alturas; casi siempre pasa un río"],[260,96,260,134,"Meseta","alta, pero plana arriba, como mesa"],[46,248,36,214,"Llanura","terreno plano: buenísimo para sembrar"],[330,168,336,228,"Costa","donde la tierra toca el mar"]]};
EQM.relieve=()=>flu("M150 202Q152 214 128 224Q104 236 96 262","#eaf8ff",2.4,"6 14",1.5)+flo(9,30,0,g("translate(230 44)",c(-14,2,10,"#fff")+c(0,-4,14,"#fff")+c(16,2,10,"#fff")+r(-22,0,46,11,6,"#fff")));

/* ===== Fe y lengua ===== */
EQ.pila={t:"Todo listo para un Bautismo",h:270,s:()=>fondo(270,"#fff8ea","#f6e6c6")+r(0,236,360,34,0,"#d9b98a")+
 p("M166 156H214L206 206H226Q232 206 232 214V236H148V214Q148 206 154 206H174Z","#d8dde5","#8a94a3",4)+p("M118 112H262Q258 158 190 160Q122 158 118 112Z","#e9edf2","#8a94a3",4)+e(190,112,72,17,"#cfd6de","#8a94a3",4)+e(190,112,60,12,"#7cc6ee","#4a9fdc",2)+p("M190 128V148M181 136h18","","#d9a51f",5)+
 g("translate(236 74) rotate(-38)",p("M-20 6Q-24-14 0-16Q24-14 20 6Q0 16-20 6Z","#f7e6c9","#b08a4e",3)+p("M0-15V9M-10-13L-7 8M10-13L7 8","","#b08a4e",1.8))+p("M218 88Q206 96 202 110","","#6cc4f5",6)+
 r(36,96,20,140,3,"#fffdf6","#cdbf9f",3)+p("M46 146v34M38 158h16","","#c9374a",4)+p("M28 236H64L58 224H34Z","#d9a51f","#8a6a1c",2.5)+fla(46,94,p("M46 94Q34 80 46 60Q58 80 46 94Z","#ffb02e","#e07a1a",2.5))+
 r(84,170,12,66,2,"#fffdf6","#cdbf9f",2.5)+fla(90,168,p("M90 168Q82 158 90 144Q98 158 90 168Z","#ffb02e","#e07a1a",2),.4)+
 p("M288 150H336V236H288Z","#a9693d","#5a3a1f",3)+r(294,122,16,28,3,"#e6b93a","#8a6a1c",2.5)+t(302,141,"C",12,"#5a3a1f")+r(316,128,14,22,3,"#cfd6de","#6e7681",2.5)+p("M290 184Q312 172 334 184L342 216H328V236H296V216H282Z","#fff","#c9d4e2",3)+p("M312 192v14M306 198h12","","#d9a51f",3),
 p:[[150,60,176,110,"Pila con agua","el agua que limpia y da vida nueva"],[292,40,242,74,"Concha","para derramar el agua tres veces"],[92,50,52,80,"Cirio pascual","Jesús resucitado, luz del mundo"],[126,200,94,190,"Vela del niño","se enciende del cirio: recibe esa luz"],[336,96,304,130,"Santo crisma","aceite perfumado: ya perteneces a Cristo"],[262,204,296,208,"Vestidura blanca","el alma limpia"]]};
EQM.pila=()=>L(3,i=>va("M220 86Q206 94 202 112",1.5,-i*.5,p("M0-6q-5 7 0 10q5-3 0-10z","#8fd6ff","#2f86c9",1.2)))+bri(1.7,.05,.5,e(196,112,26,6,"none","#fff",2.5));

EQ.libro={t:"Las partes de un libro",h:246,s:()=>fondo(246,"#eef7ff","#e3ebf6")+r(0,218,360,28,0,"#c9a06a")+
 p("M28 60L44 44V204L28 218Z","#1f4ea3","#163a7a",3)+p("M44 44H140V204H44Z","#2563c9","#163a7a",4)+p("M28 60L44 44","","#163a7a",3)+r(56,60,72,40,3,"#fff8dc")+t(92,77,"El colibrí",12,"#22324a")+t(92,93,"viajero",12,"#22324a")+c(92,136,22,"#bfe3fa","#fff",3)+p("M78 142Q90 120 104 130Q96 146 84 146Z","#2f8f5b")+p("M104 130l12-6","","#22324a",2.5)+t(92,188,"Rosa Luna",11,"#fff")+
 p("M166 72Q208 58 252 76Q296 58 340 72V206Q296 192 252 208Q208 192 166 206Z","#fffdf6","#8a94a3",4)+p("M252 76V208","","#c3ccd6",3)+
 t(208,92,"Índice",12,"#c2571f")+L(4,i=>p(`M178 ${108+i*16}h44`,"","#9aa7b8",3)+t(232,112+i*16,[3,9,15,22][i],10,"#22324a"))+t(176,200,"2",10,"#22324a")+
 t(296,92,"1. El nido",12,"#c2571f")+r(268,100,56,38,3,"#d9f1c8","#7fb84e",2)+p("M280 132q16-14 32 0z","#a9713f","#6b4a2a",2)+e(290,127,4,5,"#fff")+e(300,127,4,5,"#fff")+L(3,i=>p(`M266 ${152+i*13}h${[60,56,38][i]}`,"","#9aa7b8",3))+t(330,200,"3",10,"#22324a"),
 p:[[118,20,112,56,"Portada","dice el título y quién lo escribió"],[18,26,34,96,"Lomo","se ve cuando el libro está parado en el librero"],[56,234,58,190,"Autor","la persona que lo escribió"],[196,34,186,88,"Índice","la lista de capítulos y en qué página empiezan"],[334,40,330,87,"Título del capítulo","de qué trata esa parte"],[346,132,322,120,"Ilustración","ayuda a imaginar"],[298,232,319,199,"Número de página","para no perderte"]]};
})();
