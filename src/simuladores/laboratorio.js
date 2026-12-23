/* ========= Laboratorio: todos los simuladores juntos, para explorar con libertad ========= */
const LABS=[
["El cielo y la Tierra","his",[
 ["globo","🌎","Globo terráqueo",["Encuentra México con tu dedo.","Gira el globo hasta encontrar Australia y la Antártida.","En «Día y noche»: cuando en México amanece, ¿de qué lado está el Sol?"]],
 ["planetas","🪐","Sistema solar",["¿Qué planeta da la vuelta más rápido? ¿Está cerca o lejos del Sol?","Toca los ocho planetas y busca el que tiene anillos.","Pon la rapidez en cero y di los planetas en orden."]],
 ["estaciones","🍂","Las estaciones",["¿En qué mes el Sol sube más alto?","Fíjate en la inclinación de la Tierra: ¿cambia alguna vez?","¿Cuánto duran los días en invierno?"]],
 ["luna","🌙","Fases de la Luna",["Busca la luna llena. ¿Dónde está la Luna: junto al Sol o del otro lado?","¿Cuántos días pasan de una luna nueva a la siguiente?","Esta noche mira la Luna y busca aquí qué fase es."]],
 ["eclipse","🌑","Eclipses",["Mueve la Luna hasta que tape por completo al Sol.","¿Quién queda en medio en el eclipse de Luna?"]],
 ["sombra","🌤️","La sombra",["¿A qué hora la sombra es más corta?","¿Hacia qué lado cae la sombra en la mañana? ¿Y en la tarde?","Pídele a alguien que mida tu sombra a las 9 y a las 12."]],
 ["volcan","🌋","Volcán",["¿Con cuánta presión empieza la erupción?","¿Cómo se llama la boca del volcán?","¿Qué pasa si bajas la presión después de la erupción?"]],
 ["placas","🏔️","Placas de la Tierra",["¿Cuál movimiento hace montañas?","¿Cuál produce volcanes en México?","Mira la calle en «Se rozan»: ¿qué le pasó?"]]]],
["Agua y materia","com",[
 ["agua","💧","El ciclo del agua",["Sigue una gota desde el mar hasta que vuelve al mar.","¿Qué pasa si sube el calor del Sol?"]],
 ["estados","🧊","Hielo, agua y vapor",["¿A qué temperatura se derrite el hielo?","¿Cuándo se mueven más rápido las partículas?"]],
 ["separar","🥣","Separar mezclas",["Encuentra la manera de separar las cuatro mezclas.","¿Por qué el filtro no sirve para la sal?"]]]],
["Seres vivos","cie",[
 ["planta","🌱","La planta crece",["¿Qué sale primero: la raíz o el tallo?","¿Qué pasa sin agua? ¿Y sin luz?","¿En qué día salen las flores?"]],
 ["fotosintesis","🍃","La hoja, fábrica de comida",["¿Qué entra a la hoja y qué sale de día?","¿Se llena el frasco de azúcar en la noche?"]],
 ["ecosistema","🐺","Un ecosistema",["Quita a los coyotes y cuenta los conejos.","¿Qué pasa si quitas el pasto?","¿Quién sostiene a todos los demás?"]],
 ["bacterias","🦠","Las bacterias se multiplican",["¿Cuántas hay después de 2 horas?","¿Qué pasa cuando te lavas con jabón?"]]]],
["Mi cuerpo","esp",[
 ["latido","❤️","El corazón",["¿Cuándo late más rápido?","Pon dos dedos en tu cuello y cuenta tus latidos durante 15 segundos.","¿De qué color se pinta la sangre que ya tiene oxígeno?"]],
 ["respira","🫁","Los pulmones",["Respira al mismo ritmo que el dibujo.","¿Hacia dónde se mueve el diafragma cuando entra el aire?"]]]],
["Fuerza, luz y sonido","civ",[
 ["circuito","💡","Circuito eléctrico",["Cierra el interruptor y mira por dónde corre la electricidad.","¿Qué materiales prenden el foco? ¿En qué se parecen?"]],
 ["iman","🧲","El imán",["Antes de probar, adivina qué va a jalar.","¿Atrae a todos los metales?"]],
 ["polos","🧭","Dos imanes",["Acerca los polos diferentes. ¿Qué sientes que pasa?","Voltea uno e intenta juntarlos."]],
 ["sonido","🔊","El sonido",["Haz un sonido grave y luego uno agudo.","¿Qué cambia en la onda cuando subes el volumen?"]],
 ["luz","🌈","La luz",["¿Con qué ángulo sale la luz del espejo?","¿Qué colores salen del prisma?"]],
 ["palanca","⚖️","La palanca",["¿Dónde pones el apoyo para usar menos fuerza?","Busca una palanca en tu casa: unas tijeras, un destapador."]],
 ["poleas","🏗️","Las poleas",["¿Con cuántas poleas haces menos fuerza?","¿Qué das a cambio?"]]]],
["Matemáticas","mat",[
 ["cuerpos","🧊","Cuerpos geométricos",["Cuenta las caras del cubo sin repetir.","Desarma la pirámide: ¿cuántos triángulos tiene?","¿Cuál rueda para todos lados?"]],
 ["fracciones mas","🍕","Fracciones",["Forma la mitad de tres maneras diferentes.","¿Cómo se ven cinco cuartos?"]],
 ["angulo","📐","Ángulos",["Haz un ángulo recto sin ver el número.","¿Cuántos grados tiene un ángulo llano?"]],
 ["area","🟦","Área y perímetro",["Haz dos rectángulos diferentes con la misma área.","¿Pueden tener la misma área y distinto perímetro?"]],
 ["volumen","📦","Volumen",["Arma una caja de 24 cubitos.","¿Qué pasa si duplicas el alto?"]],
 ["circunferencia","🛞","La rueda y el número pi",["¿Cuántos diámetros mide la orilla?","Pruébalo con un hilo y una tapa de verdad."]],
 ["azar","🎲","El azar",["Lanza la moneda 10 veces. ¿Salió mitad y mitad?","¿Y con 100 veces?","En la bolsa, ¿qué color sale más?"]]]],
["Matemáticas para grandes","mat",[
 ["abaco 45308","🧮","El ábaco",["Pon 9 en las unidades y sube una más. ¿Qué pasa?","Forma el número que sale en tu recibo de luz.","¿Qué pasa si subes una cuenta en 99 999?"]],
 ["romanos","🏛️","Números romanos",["Escribe tu edad y la de tus abuelos.","Escribe el año en que naciste.","¿Por qué no se vale IIII?"]],
 ["siglos 1531","📅","¿En qué siglo?",["¿En qué siglo naciste tú?","El año 1900, ¿es del siglo XIX o del XX?"]],
 ["multiplica 23x14","🟩","Multiplicar es medir",["¿Cuál de los cuatro pedazos es el más grande? ¿Y el más chico?","Haz 25 × 25. Luego 24 × 26. ¿Por cuánto se llevan?"]],
 ["divide","💰","Dividir es repartir",["¿Por qué se empieza por los billetes grandes?","¿Qué se hace con lo que sobra de cada paso?"]],
 ["criba","🔢","Múltiplos",["Toca el 3 y el 5. ¿Cuál es el primero con dos colores?","¿Qué dibujo hacen los múltiplos de 9? ¿Y los de 11?"]],
 ["criba primos","✨","Números primos",["¿Cuántos primos hay hasta el 20?","¿Por qué solo hay un primo que es par?"]],
 ["equivale","🍫","Fracciones equivalentes",["Encuentra tres nombres para un medio.","¿Se mueve el punto rojo de la recta?"]],
 ["lupa","🔍","Lupa de decimales",["¿Qué números hay entre 2.6 y 2.7?","Busca el 2.07 y luego el 2.7. ¡No son iguales!"]],
 ["triangulo","🔺","Ángulos del triángulo",["¿Puedes hacer un triángulo con dos ángulos rectos?","Haz uno que sea isósceles y rectángulo a la vez."]],
 ["cuadri","🔷","Geoplano",["Convierte un cuadrado en rombo moviendo pocas esquinas.","Haz un trapecio con dos esquinas rectas."]],
 ["espejo","🪞","El espejo",["Pinta la mitad de una cara y mira el resto.","Usa los dos espejos y haz un azulejo.","Completa la mariposa."]],
 ["reloj","🕰️","El reloj",["Da una vuelta completa a la manecilla grande. ¿Qué hizo la chica?","Pon la hora en que te levantas."]],
 ["reloj dura 10:30 75","⏱️","¿Cuánto dura?",["Si la Misa empieza a las 12:00 y dura 55 minutos, ¿a qué hora sales?","Pon la hora en que empieza tu programa y cuánto dura."]],
 ["grafica","📊","Gráfica de barras",["Haz que haya un empate de tres.","Pregunta en tu familia y pon los datos de verdad."]]]],
["Matemáticas para expertos","mat",[
 ["potencias 4","🧊","Al cuadrado y al cubo",["¿Por qué se dice «al cuadrado»?","¿Cuántos cubitos tiene un cubo de 10?"]],
 ["ritmos 4,6","🐸","El mínimo común múltiplo",["¿Cuándo coinciden el 6 y el 8?","¿Qué pasa si un número es el doble del otro?"]],
 ["losetas","🟧","El máximo común divisor",["Encuentra la loseta más grande para cada piso.","¿Hay una loseta que sirva siempre?"]],
 ["sumafrac 1/2+1/3","➕","Sumar fracciones distintas",["¿En cuántos pedazos cortas para sumar 1/2 y 2/5?","¿Hay más de una respuesta?"]],
 ["porfrac 1/2x3/4","🥧","Fracción de una fracción",["¿Cuánto es la mitad de la tercera parte?","¿Por qué el resultado es más chico?"]],
 ["porciento 25","💯","El tanto por ciento",["¿Cuánto es el 10 % de 400? ¿Y el 1 %?","Pon un descuento de 30 %."]],
 ["recorre","↔️","Por 10, por 100…",["¿Qué se mueve: el punto o las cifras?","Divide 72 entre 100."]],
 ["proporcion 15 3","📈","Lo proporcional",["¿Qué le pasa a la recta si sube el precio?","¿Por qué empieza en la esquina?"]],
 ["enteros 3 -5","🛗","Números negativos",["Estás en el sótano 4. ¿Cuánto subes para llegar al piso 3?","¿Qué hay entre el 1 y el −1?"]],
 ["ecuacion","⚖️","La balanza de la x",["Quita algo de un solo lado. ¿Qué pasa?","Inventa una ecuación donde x sea 7."]],
 ["plano","🏴‍☠️","El plano y el tesoro",["Encuentra cinco tesoros seguidos.","Une puntos y dibuja un barco."]],
 ["plano 4","➕","Los cuatro cuadrantes",["¿Dónde está el (−3, 2)?","Dibuja una figura que pase por los cuatro lados."]],
 ["cortar","✂️","De dónde sale el área",["Convierte el romboide en rectángulo.","¿Por qué se divide entre 2 en el triángulo?"]],
 ["altura","📏","Las alturas",["Haz que la altura caiga afuera.","Cambia de base: ¿cambia el área?"]],
 ["compas 7 5 4","🧭","Regla y compás",["Haz un triángulo equilátero.","Encuentra tres medidas que no se puedan."]],
 ["rebanadas","🍕","El área del círculo",["Abre las rebanadas hasta el final.","¿Qué pasa si haces 72 rebanadas?"]],
 ["escala 5","🗺️","La escala",["¿Cuál es el camino más corto de San Juan a Las Palmas?","Cambia la escala: ¿cambia el dibujo?"]],
 ["husos","🌍","¿Qué hora es allá?",["¿A qué hora de México amanece en Roma?","¿Puedes llamar a Tokio a mediodía?"]],
 ["grafica media","⚖️","Media y mediana",["Empareja las barras. ¿A qué altura quedan?","Cambia solo un dato: ¿cuál cambia más, la media o la mediana?"]],
 ["circular","🥧","Gráfica circular",["Haz que cada sabor tenga 25 %.","¿Cuántos grados son el 10 %?"]],
 ["ruleta","🎡","La ruleta",["Pinta una ruleta donde el rojo salga la mitad de las veces.","Gírala 100 veces y compara."]],
 ["maya 47","🐚","Números mayas",["Escribe tu edad y la de tu mamá.","¿Cómo se escribe el 20?"]],
 ["palillos triangulos","🔺","Sucesiones con figuras",["¿Cuántos palillos lleva la figura 10?","Descubre la regla de la escalera."]]]]];
const labCard=()=>`<section class="reto lab-c" style="--sc:var(--com);border-color:var(--com)"><span class="sic" style="--sc:var(--com)" aria-hidden="true">${ilu("🔬")}</span><div><h3>Laboratorio</h3><p>${LABS.reduce((a,g)=>a+g[2].length,0)} simuladores para mover, probar y descubrir.</p></div><button class="btn" data-act="lab" style="--sc:var(--com)">Entrar</button></section>`;
function labView(){LS=null;begin();app(`<button class="back" data-act="home">${ui("back")} Inicio</button><header class="vhead" style="--sc:var(--com);--ss:var(--com-s)"><span class="sic" aria-hidden="true">${ilu("🔬")}</span><div><h1>Laboratorio</h1><p>Mueve, prueba y descubre. ¡Aquí no hay respuestas malas!</p></div></header>${LABS.map(([t,c,L],i)=>`<h2 class="sec">${t}</h2><div class="lab-g" style="--sc:var(--${c});--ss:var(--${c}-s)">${L.map((x,j)=>`<button type="button" data-act="labo" data-v="${i}:${j}">${ilu(x[1])}<b>${x[2]}</b></button>`).join("")}</div>`).join("")}`);scrollTo(0,0)}
function labOpen(v){const[i,j]=v.split(":").map(Number),g=LABS[i],x=g&&g[2][j];if(!x)return labView();LS=null;begin();const q=gd("sim "+x[0]),nx=g[2][j+1]?`${i}:${j+1}`:LABS[i+1]?`${i+1}:0`:"0:0",[a,b]=nx.split(":").map(Number);
 app(`<button class="back" data-act="lab">${ui("back")} Laboratorio</button><article class="lcard fondo" style="--sc:var(--${g[1]});--ss:var(--${g[1]}-s)"><div class="lc-top"><h2>${x[2]}</h2>${sayBtn(x[2]+". "+q.s+" Descubre: "+x[3].join(" "))}</div><div class="fdo">${q.h}<div class="lab-q"><h3>${ilu("🔎")} Investiga</h3><ol>${x[3].map(t=>`<li><button type="button" class="gn" data-act="gds">${gdMd(t)}</button></li>`).join("")}</ol></div></div></article><div class="row"><button class="btn ghost" data-act="labo" data-v="${nx}" style="--sc:var(--${LABS[a][1]})">Siguiente: ${LABS[a][2][b][2]} ${ui("fwd")}</button></div>`);scrollTo(0,0)}
ACT.lab=labView;ACT.labo=labOpen;
