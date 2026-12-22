/* ========= Esquemas: la Tierra, la materia y los aparatos ========= */
(()=>{const{p,c,e,r,g,t,L,fondo,flecha,HUE,HUS,PIEL,PIES}=EQH;
EQ.volcan={t:"Un volcán por dentro",h:256,s:()=>fondo(256,"#dff0fb","#f7e6d2")+
 c(150,30,24,"#8c94a1")+c(184,20,30,"#7a828f")+c(222,34,24,"#8c94a1")+c(196,50,22,"#9aa2ae")+c(166,50,18,"#9aa2ae")+
 p("M0 256V206Q70 200 112 148L158 78H206L252 150Q294 202 360 206V256Z","#a9795a","#6b4630",4)+
 p("M84 184Q118 152 150 106L160 92M52 200Q100 178 140 130M112 206Q140 176 160 126","","#8a5a3e",5)+p("M280 186Q248 156 214 100L206 92M312 200Q264 178 226 132M254 206Q226 176 206 126","","#8a5a3e",5)+
 r(0,206,360,50,0,"#7a5238")+p("M0 206H120M244 206H360","","#5a3a26",3)+
 e(182,238,84,24,"#ff8a2b","#c8401a",4)+e(182,238,58,14,"#ffc24a")+p("M172 224L174 92H190L192 224Z","#ff8a2b","#c8401a",3)+p("M182 226V92","","#ffc24a",5)+p("M190 168Q222 150 244 146","","#c8401a",11)+p("M190 168Q222 150 244 146","","#ff8a2b",6)+
 p("M158 78Q170 90 182 88Q196 92 206 78L214 92Q236 118 246 154Q236 160 228 144Q216 132 208 104Q196 98 182 98Q168 98 158 78Z","#ff6a1f","#c8401a",3)+
 L(5,i=>c([140,228,120,250,206][i],[62,64,38,48,68][i],[4,4,3,3,3][i],"#5b4437")),
 p:[[50,238,112,238,"Cámara de magma","una bolsa de roca derretida, muy abajo"],[60,120,176,150,"Chimenea","el tubo por donde sube"],[112,30,164,84,"Cráter","la boca del volcán"],[322,120,238,132,"Lava","así se llama el magma cuando ya salió"],[300,30,236,34,"Gases y ceniza","roca molida finita que vuela muy lejos"],[326,232,272,184,"Cono","capas de erupciones antiguas, una sobre otra"]]};
EQ.tierra={t:"La Tierra por dentro",h:240,s:()=>fondo(240,"#0f1c3f","#1a2c5c")+L(22,i=>c((i*67)%360,(i*41)%240,1+(i%3)*.5,"#cfe0ff"))+
 c(176,120,104,"#3f8fdc")+p("M96 60Q120 44 146 50Q162 66 150 84Q134 90 128 106Q112 112 104 96Q86 84 96 60ZM116 128Q140 122 152 142Q150 172 134 194Q118 186 114 160Q104 142 116 128ZM160 26Q174 22 176 30V50Q164 46 160 26Z","#5fae5b","#3f8a45",2)+
 p("M176 16A104 104 0 0 1 176 224Z","#8a5a3a")+p("M176 25A95 95 0 0 1 176 215Z","#d8512c")+p("M176 46A74 74 0 0 1 176 194Z","#e4683a",)+p("M176 64A56 56 0 0 1 176 176Z","#f4a52a")+p("M176 92A28 28 0 0 1 176 148Z","#ffe88a")+p("M176 16V224","","#fff",2.5)+c(176,120,104,"","#cfe0ff",2),
 p:[[318,30,252,52,"Corteza","la cáscara donde vivimos; la más delgada"],[334,100,254,106,"Manto","roca muy caliente que se mueve despacito"],[326,178,212,146,"Núcleo externo","hierro derretido"],[262,220,188,124,"Núcleo interno","una bola de hierro sólido, casi tan caliente como el Sol por fuera"]]};
EQ.suelo={t:"Las capas del suelo",h:250,s:()=>r(0,0,360,62,0,"#dff0fb")+r(0,70,360,70,0,"#4d3321")+r(0,130,360,54,0,"#a8733f")+r(0,176,360,50,0,"#c9a06a")+
 p("M0 62Q60 54 120 60T240 60T360 58V82H0Z","#7a5a2e")+p("M0 76H360V136Q300 144 240 136T120 138T0 136Z","#4d3321")+p("M0 136Q60 130 120 138T240 136T360 136V184Q300 178 240 184T120 182T0 184Z","#a8733f")+p("M0 184Q60 190 120 182T240 184T360 184V222H0Z","#c9a06a")+r(0,218,360,32,0,"#8b929d")+
 L(16,i=>p(`M${8+i*23} ${62+(i%3)*4}q8-9 16 0q-8 7-16 0z`,["#d98a2b","#b5622a","#e6b33d"][i%3],"#7a4b1e",1.5))+
 p("M92 62Q86 40 90 16M92 40Q72 38 66 22Q86 20 92 40ZM92 34Q108 28 118 14Q96 10 92 34Z","#58b35c","#2f7d3f",3)+p("M92 62V108M92 80Q74 92 66 122M92 86Q112 98 116 128M92 100Q84 120 88 146","","#e6cf9f",3.5)+
 p("M268 24V62M268 40Q250 34 244 20Q264 18 268 40ZM268 34Q282 26 296 24Q290 42 268 40Z","#58b35c","#2f7d3f",3)+p("M268 62V96M268 78Q254 90 250 112M268 82Q284 94 288 116","","#e6cf9f",3.5)+
 p("M168 108q10-12 20 0t20 0t18-4","","#c65f6c",9)+p("M168 108q10-12 20 0t20 0t18-4","","#f09aa6",5)+
 L(8,i=>e(24+i*46,160+(i%3)*8,7+(i%2)*3,4,"#8f5f32"))+L(12,i=>p(`M${14+i*29} ${204+(i%2)*6}l9-9 12 3 3 10-12 6z`,"#a9b0ba","#6e7681",2))+
 p("M0 218L48 224L96 216L150 226L204 218L262 226L320 218L360 222","","#5f6772",3)+p("M40 250L56 230M130 250L150 228M236 250L222 226M306 250L322 224","","#6e7681",2.5),
 p:[[24,30,36,64,"Hojarasca","hojas y ramas secas que caen"],[330,104,300,112,"Tierra negra","la más fértil: tiene restos de seres vivos"],[326,154,284,160,"Subsuelo","arcilla y arena; guarda agua"],[326,196,282,204,"Piedras","roca que se va rompiendo"],[166,238,120,236,"Roca madre","de ella nace todo el suelo, ¡en miles de años!"],[196,30,196,102,"Lombriz","abre túneles y abona la tierra"],[30,120,68,116,"Raíces","amarran la tierra para que no se la lleve la lluvia"]]};
EQ.rio={t:"El camino de un río",h:250,s:()=>fondo(250,"#dff0fb","#f0f7e6")+
 p("M0 250V96L46 40L78 84L120 22L170 96L214 66L262 120Q320 138 360 142V250Z","#a3c98a","#6e9a56",3)+p("M46 40L30 62L44 58L54 66L62 62ZM120 22L98 54L114 50L124 60L134 50L142 54Z","#fff","#b9cbd8",2)+p("M0 96L46 40L58 58Q40 100 0 140ZM78 84L120 22L132 40Q110 90 84 120Z","#8d7b6a",'',0,'opacity=".42"')+
 p("M360 176Q312 184 292 210Q284 232 292 250H360Z","#4a9fdc","#2f7fb8",3)+
 p("M118 58Q128 82 116 102Q100 124 128 138Q160 148 150 168Q136 192 176 196Q222 196 226 172Q232 152 262 166Q282 178 300 208","","#2f7fb8",15)+p("M118 58Q128 82 116 102Q100 124 128 138Q160 148 150 168Q136 192 176 196Q222 196 226 172Q232 152 262 166Q282 178 300 208","","#6cc0f0",10)+
 p("M212 84Q206 108 190 118Q168 128 150 148","","#2f7fb8",11)+p("M212 84Q206 108 190 118Q168 128 150 148","","#6cc0f0",7)+
 p("M282 186L304 194M288 196L298 226M282 186L312 214","","#2f7fb8",10)+p("M282 186L304 194M288 196L298 226M282 186L312 214","","#6cc0f0",6)+
 e(68,196,42,20,"#4a9fdc","#2f7fb8",3)+p("M50 192q9-5 18 0t18 0","","#bfe3f8",2.5)+
 L(5,i=>g(`translate(${[24,252,270,206,110][i]} ${[150,122,132,222,222][i]})`,p("M0 12V2","","#7a4b2b",4)+p("M0-16L10 4H-10Z","#3f8f46","#2b6b32",2)))+
 g("translate(330 148)",r(-10,-6,20,14,1,"#f6d7a6","#a0703c",2)+p("M-14-6L0-18L14-6Z","#d9534f","#96231f",2)),
 p:[[90,28,118,58,"Nacimiento","brota en la montaña, de lluvia, nieve o un manantial"],[250,60,204,104,"Afluente","un río más chico que se le une"],[42,226,60,204,"Lago","agua dulce rodeada de tierra"],[182,228,180,198,"Meandro","las curvas que hace en lo plano"],[250,226,292,196,"Desembocadura","donde el río llega al mar"],[338,232,330,206,"Mar","agua salada"]]};
EQ.costa={t:"Las formas de la costa, vistas desde arriba",h:248,s:()=>{const T="M-6-6H258Q266 22 302 26Q334 32 322 46Q292 54 262 52Q214 58 200 94Q192 130 226 146Q262 150 284 178Q294 208 272 214Q248 204 236 184Q210 178 182 180Q170 168 168 150Q158 130 144 148Q138 170 122 182Q96 188 70 180Q34 172-6 184Z";return fondo(248,"#7cc6ee","#4a9fdc")+L(14,i=>p(`M${(i*71)%340} ${60+(i*47)%180}q6-5 12 0t12 0`,"","#a9dcf6",2))+
 p(T,"","#f6e3b0",13)+e(310,112,22,14,"","#f6e3b0",9)+p(T,"#b9d98c","#8a9a4e",2)+e(310,112,22,14,"#b9d98c","#8a9a4e",2)+[[44,216,10],[72,224,7],[92,212,8],[62,206,5],[112,226,5]].map(([x,y,q])=>e(x,y,q*1.3,q,"#b9d98c","#f6e3b0",4)).join("")+
 L(8,i=>g(`translate(${[24,60,104,150,40,196,236,80][i]} ${[30,70,34,80,120,22,18,134][i]})`,p("M0-10L7 5H-7Z","#4f9d55","#2f7a3a",1.5)))},
 p:[[262,98,226,104,"Golfo","un pedazo grande de mar metido en la tierra"],[322,204,264,186,"Península","tierra rodeada de agua por casi todos lados"],[150,220,156,160,"Bahía","como un golfo, pero más chico; buen lugar para barcos"],[338,146,316,118,"Isla","tierra rodeada de agua por todos lados"],[336,74,314,40,"Cabo","punta de tierra que entra al mar"],[20,232,56,214,"Archipiélago","un grupo de islas"]]};
EQ.atmosfera={t:"Las capas del aire",h:296,s:()=>r(0,0,360,60,0,"#0b1535")+r(0,60,360,62,0,"#152a5e")+r(0,122,360,54,0,"#27509a")+r(0,176,360,60,0,"#5fa8e6")+r(0,236,360,60,0,"#bfe3fa")+
 L(26,i=>c((i*53)%360,(i*29)%118,1+(i%3)*.4,"#e6efff"))+p("M0 60H360M0 122H360M0 176H360M0 236H360","","#fff",1.5,'opacity=".5" stroke-dasharray="6 6"')+
 g("translate(262 84)",r(-9,-5,18,10,2,"#d7dee8","#8a94a3",1.5)+r(-32,-7,19,14,1,"#4b7fd6","#2c4f94",1.5)+r(13,-7,19,14,1,"#4b7fd6","#2c4f94",1.5)+r(-4,-11,8,22,2,"#eef2f6","#8a94a3",1.5))+g("translate(150 30) rotate(24)",r(-5,-4,10,8,1,"#e6c35a","#8a6a1c",1.5)+r(-19,-3,12,6,1,"#4b7fd6","#2c4f94",1.2)+r(7,-3,12,6,1,"#4b7fd6","#2c4f94",1.2))+
 p("M90 114Q108 76 126 112Q142 70 160 110Q176 78 192 112","","#5de8a8",9,'opacity=".75"')+p("M90 104Q108 66 126 102Q142 60 160 100Q176 68 192 102","","#9a7cf0",6,'opacity=".7"')+
 p("M226 132L262 160","","#ffe9a8",4)+c(265,162,5,"#fff3c4")+p("M150 130L170 146","","#ffe9a8",3)+c(172,148,3.5,"#fff3c4")+
 p("M0 214Q90 200 180 212T360 208","","#d6f3ff",9,'opacity=".85"')+
 p("M0 296V280L60 250L96 278L140 258L176 296Z","#6e9a56","#4e7a3a",2)+r(0,284,360,12,0,"#7fae62")+
 g("translate(252 256)",c(-14,0,11,"#fff")+c(0,-6,14,"#fff")+c(16,0,11,"#fff")+r(-24,-1,50,12,6,"#fff"))+g("translate(136 246) rotate(-8)",p("M-24 0Q0-8 26 0Q0 8-24 0Z","#fff","#8a94a3",1.5)+p("M-2 0L-14 12H-6L8 0M-18-2L-24-11H-18L-10-2","#d7dee8","#8a94a3",1.5)),
 p:[[32,268,94,266,"Tropósfera","aquí vivimos; aquí están las nubes y la lluvia"],[328,222,280,226,"Estratósfera","aire tranquilo y muy frío"],[32,196,90,207,"Capa de ozono","el bloqueador solar de la Tierra"],[328,150,264,160,"Mesósfera","aquí se queman las estrellas fugaces"],[32,92,94,102,"Termósfera","aquí brillan las auroras y vuela la estación espacial"],[232,30,172,30,"Exósfera","la orilla: hay satélites, y después ya es el espacio"]]};
EQ.marino={t:"El fondo del mar",h:236,s:()=>fondo(236,"#dff0fb","#dff0fb")+r(0,54,360,182,0,"#58b2e6")+r(0,104,360,132,0,"#2f7fc4")+r(0,156,360,80,0,"#174f94")+p("M0 54q15-7 30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0","","#fff",2.5)+
 p("M0 236V40Q24 36 44 46L56 76L104 84Q120 88 132 124Q146 172 166 178H198L220 118L232 128L244 114L264 178H290L304 226L318 178H330L342 60L350 34L360 38V236Z","#b98d5e","#7a5636",3.5)+
 p("M0 40Q24 36 44 46L50 60Q24 52 0 58Z","#8fc46b","#5f9430",2.5)+p("M340 62L350 34L360 38V60Z","#8fc46b","#5f9430",2)+p("M226 236Q232 180 232 130","","#ff7a2b",7)+p("M226 236Q232 180 232 130","","#ffc24a",3)+
 g("translate(96 60)",p("M-20-2H20L12 9H-12Z","#d9534f","#96231f",2)+p("M0-2V-24L14-6Z","#fff","#8a94a3",2))+
 g("translate(170 96)",p("M-22 0Q0-14 22 0Q0 14-22 0ZM20 0L34-9V9Z","#7d8fa8","#4f6079",2)+c(-12,-2,2,"#111")),
 p:[[32,128,86,82,"Plataforma continental","la orilla poco honda, llena de peces"],[96,170,136,136,"Talud","la bajada empinada"],[176,214,182,178,"Llanura abisal","plana, oscura y helada"],[206,74,222,118,"Dorsal","cordillera bajo el agua donde nace piso nuevo"],[276,214,304,220,"Fosa","lo más hondo del mar"],[302,90,340,74,"Isla volcánica","la punta de una montaña que sale del agua"]]};
EQ.calor={t:"Las tres maneras en que viaja el calor",h:236,s:()=>fondo(236,"#fff6e8","#fbe3c4")+r(0,204,360,32,0,"#c9a06a")+
 p("M110 204L160 188M190 204L132 190","","#7a4b2b",12)+p("M150 194Q116 176 134 146Q142 158 146 148Q144 126 160 114Q160 134 172 142Q180 134 178 126Q198 154 184 180Q172 194 150 194Z","#ff8a2b","#d9531e",3)+p("M152 190Q136 176 150 158Q158 166 160 154Q172 172 164 186Z","#ffd24a")+
 p("M100 58H214V96Q212 116 194 116H120Q102 116 100 96Z","#8a94a3","#4f5966",4)+p("M100 68H92Q84 70 86 80M214 68H222Q230 70 228 80","","#4f5966",6)+p("M108 60H206V94Q204 108 190 108H124Q110 108 108 94Z","#8fd0f0")+
 p("M156 102V76Q156 68 146 68H130Q120 68 120 78V92Q120 100 130 100H142","","#d9434e",4)+p("M136 93l8 7-8 7","","#d9434e",4)+p("M166 102V76Q166 68 174 68H188Q196 68 196 78V92Q196 100 188 100H178","","#3f6fd1",4)+p("M184 93l-8 7 8 7","","#3f6fd1",4)+
 p("M176 90L246 20","","#5b6673",9)+p("M176 90L246 20","","#cfd6de",5)+p("M190 76L226 40","","#ff8a5a",5,'opacity=".8"')+
 p("M236 32Q232 12 252 10Q284 8 300 22L330 8V44L292 48Q256 52 236 32Z",PIEL,PIES,3)+p("M250 28q14 6 30 2","",PIES,2.5)+
 p("M208 156q8-8 16 0t16 0t16 0t16 0M210 176q8-8 16 0t16 0t16 0t16 0","","#ff7a2b",4)+p("M292 206V166Q290 150 300 150L304 138Q308 132 312 138V166L318 140Q322 134 326 140L322 168L334 148Q340 144 342 150L332 178Q328 192 330 206Z",PIEL,PIES,3),
 p:[[222,92,214,54,"Conducción","por contacto: la cuchara se calienta poco a poco"],[62,64,120,84,"Convección","el agua caliente sube y la fría baja, dando vueltas"],[262,132,244,158,"Radiación","llega por el aire sin tocar, como el calor del Sol"]]};
EQ.hidro={t:"De la presa a tu casa",h:236,s:()=>fondo(236,"#dff0fb","#e9f3dc")+
 p("M0 236V60H96L110 60V236Z","#4a9fdc")+p("M0 60q12-6 24 0t24 0t24 0t24 0","","#fff",2.5)+p("M96 34H120L156 196V236H96Z","#b7bec8","#6e7681",4)+
 p("M94 150L150 176Q168 182 176 204V236","","#2f7fb8",15)+p("M94 150L150 176Q168 182 176 204V236","","#7cc6ee",9)+
 r(150,160,74,60,4,"#eef2f6","#6e7681",3.5)+p("M94 150L150 176Q170 182 178 200","","#2f7fb8",12)+p("M94 150L150 176Q170 182 178 200","","#7cc6ee",7)+c(186,202,15,"#ffd24a","#a0703c",3)+L(6,i=>p(`M186 202L${(186+13*Math.cos(i*1.05)).toFixed(1)} ${(202+13*Math.sin(i*1.05)).toFixed(1)}`,"","#a0703c",3))+p("M186 188V178","","#6e7681",5)+r(170,162,34,18,4,"#e5676b","#96231f",2.5)+
 p("M204 170H222L250 96M250 96Q286 116 318 104","","#22324a",2.5)+p("M238 206L250 84L262 206M242 168L258 150M258 168L242 150M236 100H264M240 114H260","","#5b6673",4)+
 p("M200 220Q240 226 290 224T360 228V236H176V220Z","#4a9fdc")+
 g("translate(322 168)",r(-24,-16,50,44,2,"#ffe9c4","#a0703c",3)+p("M-31-16L1-46L33-16Z","#d9534f","#96231f",3)+r(-14,-4,13,13,1,"#ffe14a","#a0703c",2)+r(6,6,13,22,1,"#8a5a34","#5a3a1f",2))+p("M318 104V122","","#22324a",2.5),
 p:[[38,34,48,68,"Presa","junta mucha agua en alto"],[44,190,112,160,"Tubería","el agua baja con muchísima fuerza"],[222,206,198,204,"Turbina","el agua la hace girar, como rehilete"],[152,136,178,166,"Generador","al girar produce electricidad"],[232,60,250,94,"Torres y cables","llevan la electricidad muy lejos"],[326,92,318,162,"Tu casa","¡y prendes el foco!"]]};
EQ.bici={t:"Una bicicleta es puras máquinas simples",h:226,s:()=>{const W=(x)=>c(x,150,52,"none","#22324a",8)+c(x,150,46,"none","#b7bec8",3)+L(10,i=>p(`M${x} 150L${(x+45*Math.cos(i*.628)).toFixed(1)} ${(150+45*Math.sin(i*.628)).toFixed(1)}`,"","#9aa4b2",1.8))+c(x,150,7,"#6e7681","#22324a",2);return fondo(226)+r(0,202,360,24,0,"#c5cfda")+W(82)+W(276)+
 p("M82 150L128 78L236 78L172 150ZM128 78L172 150M236 78L228 54M236 78L276 150","","#d9434e",8)+p("M128 78L122 60","","#d9434e",7)+p("M100 56Q122 46 146 58Q132 68 118 64Z","#22324a","#111",2)+
 p("M228 54Q236 44 256 48Q270 52 264 64","","#22324a",6)+p("M256 58Q250 72 236 68","","#8a94a3",4.5)+
 p("M82 141L172 132M82 159L172 168","","#5b6673",4,'stroke-dasharray="5 3"')+c(172,150,18,"#ffd24a","#a0703c",3.5)+L(12,i=>c(172+18*Math.cos(i*.5236),150+18*Math.sin(i*.5236),2.6,"#a0703c"))+c(82,150,10,"#ffd24a","#a0703c",3)+p("M172 150L190 182","","#22324a",6)+r(180,180,26,7,3,"#22324a")+p("M172 150L154 118","","#22324a",5)+r(140,113,24,7,3,"#22324a")+c(172,150,5,"#fff","#22324a",2)},
 p:[[312,34,252,62,"Freno","palanca: aprietas poquito y detiene mucho"],[330,206,276,152,"Rueda y eje","gira para que no arrastres nada"],[118,190,128,164,"Cadena","pasa la fuerza de los pies a la rueda, como polea"],[214,120,184,140,"Engrane","rueda con dientes que jala la cadena"],[232,206,194,184,"Pedal","otra palanca, para tus pies"]]};
EQ.atomo={t:"Un átomo por dentro",h:232,s:()=>fondo(232,"#f3f0ff","#e2dcfa")+e(180,116,60,60,"none","#8f83c4",2.5,0,'stroke-dasharray="6 5"')+c(180,116,102,"none","#8f83c4",2.5,'stroke-dasharray="6 5"')+
 [[168,104,1],[190,102,0],[180,120,1],[200,118,1],[162,122,0],[186,136,0],[170,138,1],[198,134,0],[178,96,0],[206,106,1],[158,110,1],[180,112,0]].map(([x,y,k])=>c(x,y,12.5,k?"#e5484d":"#9aa4b2",k?"#96231f":"#5b6673",2.5)+(k?p(`M${x-5} ${y}h10M${x} ${y-5}v10`,"","#fff",2.8):"")).join("")+
 [[180,56],[180,176],[78,116],[282,116],[108,44],[252,188]].map(([x,y])=>c(x,y,10,"#2f7fd6","#174a86",2.5)+p(`M${x-4.500} ${y}h9`,"","#fff",2.8)).join(""),
 p:[[318,40,206,106,"Protón","tiene carga positiva (+)"],[40,60,162,121,"Neutrón","no tiene carga"],[330,162,284,122,"Electrón","carga negativa (−); da vueltas a toda velocidad"],[112,206,172,140,"Núcleo","el centro: ahí está casi todo el peso"]]};
EQ.microscopio={t:"El microscopio",h:256,s:()=>fondo(256)+
 p("M92 238Q92 216 120 216H252Q276 216 276 238Z","#4f5d73","#2b3648",4)+p("M236 218V120Q236 74 206 60L190 82Q206 92 206 122V160H176V180H206V218Z","#5f7089","#2b3648",4)+
 g("rotate(-18 176 90)",r(158,30,36,84,6,"#dbe3ec","#2b3648",4)+r(162,8,28,26,5,"#2b3648")+r(166,2,20,9,3,"#7f8da0")+p("M152 112H200L194 128H158Z","#4f5d73","#2b3648",3)+r(166,126,20,26,3,"#c9a23a","#7a5b12",3))+
 r(110,166,108,12,3,"#2b3648")+r(128,160,50,6,2,"#bfe6f7","#5a94b4",1.5)+c(152,162,4,"#d9434e")+c(232,150,15,"#c9a23a","#7a5b12",3.5)+c(232,150,6,"#fff3c4")+
 p("M136 214L142 180H162L168 214Z","#ffe98a",'',0,'opacity=".75"')+r(134,204,36,13,4,"#ffd24a","#a0703c",3),
 p:[[92,24,148,20,"Ocular","por aquí asomas el ojo"],[62,70,144,72,"Tubo","lleva la imagen"],[64,122,170,136,"Objetivo","la lente que agranda muchísimo"],[52,172,112,172,"Platina","la mesita donde pones la muestra"],[56,222,138,210,"Luz","alumbra desde abajo"],[312,150,244,150,"Tornillo de enfoque","lo giras hasta ver claro"]]};
EQ.composta={t:"Una composta por dentro",h:250,s:()=>fondo(250,"#eef7ff","#e3f1d6")+r(0,222,360,28,0,"#8fc46b")+
 r(84,44,192,184,6,"#c79a63","#7a5636",5)+r(96,66,168,154,3,"#5a3d26")+p("M96 66H264V88Q222 96 180 88T96 90Z","#6b4a2f")+p("M96 90Q138 82 180 88T264 88V126Q222 120 180 126T96 124Z","#d9a23f")+p("M96 124Q138 132 180 126T264 126V162Q222 168 180 162T96 162Z","#7fb84e")+p("M96 162Q138 156 180 162T264 162V190Q222 184 180 190T96 188Z","#d9a23f")+
 L(9,i=>p(`M${104+i*18} ${104+(i%2)*8}q7-9 15 0q-8 7-15 0z`,["#b5622a","#e6b33d","#a5562f"][i%3],"#7a4b1e",1.5))+L(8,i=>p(`M${108+i*19} ${174+(i%2)*5}q7-9 15 0q-8 7-15 0z`,["#e6b33d","#b5622a"][i%2],"#7a4b1e",1.5))+
 p("M112 140q12-10 24 2q-14 8-24-2z","#ffe14a","#b5901a",2)+c(156,144,9,"#e5484d","#96231f",2)+p("M176 138l16 6-4 10-14-4z","#fff6ea","#b9a88a",2)+p("M206 146q10-14 24-4q-6 14-24 4z","#5fae5b","#2f7a3a",2)+c(246,146,7,"#ff9a3d","#b55a12",2)+
 p("M120 206q8-9 16 0t16 0t14-3M196 210q8-9 16 0t16 0","","#f09aa6",6)+
 L(3,i=>c(72+0*i,96+i*44,0,""))+L(4,i=>e(90,84+i*36,3.5,7,"#5a3d26")+e(270,84+i*36,3.5,7,"#5a3d26"))+p("M44 116h30l-8-6m8 6l-8 6M318 152h-32l8-6m-8 6l8 6","","#1f7ed0",4)+
 g("translate(180 26)",p("M-14-10q-9 14 0 20q9-6 0-20zM14-14q-9 14 0 20q9-6 0-20z","#5ab4ee","#2f86c9",2)),
 p:[[320,60,250,78,"Tierra","tapa el olor y trae microbios buenos"],[322,106,254,108,"Capa café","hojas secas, cartón sin tinta"],[40,152,112,146,"Capa verde","cáscaras, verduras y pasto"],[42,214,122,206,"Lombrices","lo convierten todo en abono"],[40,84,56,114,"Aire","sin aire huele feo; por eso lleva hoyitos"],[232,24,200,22,"Agua","húmeda como esponja exprimida"]]};
})();
