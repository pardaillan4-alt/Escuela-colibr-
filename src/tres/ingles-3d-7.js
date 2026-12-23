/* ========= Inglés en 3D, parte 7: escenas que ya existían, contadas en inglés =========
   >sim tres annunciation · ourfather · mass [1-5] · prodigal · holyweek · guadalupe · nazareth · prayercorner · moves · comesfrom
             · creation · jonah · trinity · stars · trash · light · letter · rainbow · samaritan · commandments · grow [mariposa|rana|gallina] · catch · zacchaeus
   t3en(nombre nuevo, escena original, {n,s,t…}, [[español, inglés]…]): lo que se dice, los botones y los letreros se cambian al vuelo.
   Si el texto en español termina en «…», se cambia desde ahí hasta el final (menos la postura en cursiva). */
const t3en=(id,base,o,D)=>{const b=T3[base];if(!b){console.error("t3en",base);return}
 const E=x=>x.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),lim=x=>x.replace(/\[\[|\]\]|\*\*/g,""),sin=x=>x.replace(/^[^\p{L}\p{N}¿¡«“(]+/u,""),
 TD=[...D,["▶️ Empieza","▶️ Start"],["▶️ Sigue","▶️ Next"],["◀️ Atrás","◀️ Back"],["◀️ Baja","◀️ Down"],["▶️ Sube","▶️ Up"],["🔁 Desde el principio","🔁 Start again"],["🔁 Otra vez","🔁 Again"]],
 /* botones: solo si el letrero completo es ese (con dibujito o sin él) */
 M=new Map();TD.forEach(([e,i])=>{if(/…$/.test(e))return;e=e.replace(/^=/,"");M.set(e,lim(i));M.set(sin(e),sin(lim(i)))});
 /* textos: «…» al final = de ahí hasta el final (menos la postura en cursiva); «=» al principio = solo si es la palabra completa */
 const L=TD.slice().sort((x,y)=>y[0].length-x[0].length).map(([e,i])=>[/…$/.test(e)?new RegExp("()"+E(e.slice(0,-1))+"[\\s\\S]*?(?= _|$)"):e[0]==="="?new RegExp("(^|\\*\\*)"+E(e.slice(1))+"(?=\\*\\*|$)","g"):new RegExp("()"+E(e),"g"),i]),
 tr=x=>{if(typeof x!=="string"||!x)return x;const R=[];for(const[e,i]of L){e.lastIndex=0;if(e.test(x)){R.push(i);e.lastIndex=0;x=x.replace(e,(m,z)=>(z||"")+"\u0001"+(R.length-1)+"\u0002")}}return x.replace(/\u0001(\d+)\u0002/g,(m,i)=>R[+i])},
 pl=x=>typeof x==="string"?lim(tr(x)):x,
 /* mientras corre f, todo lo que se pinta en un lienzo sale traducido */
 en=f=>{const P=CanvasRenderingContext2D.prototype,a=P.fillText,s=P.strokeText,m=P.measureText;P.fillText=function(t,...r){return a.call(this,pl(t),...r)};P.strokeText=function(t,...r){return s.call(this,pl(t),...r)};P.measureText=function(t){return m.call(this,pl(t))};try{return f()}finally{P.fillText=a;P.strokeText=s;P.measureText=m}},
 nodo=v=>{const t=v.trim();return t&&M.has(t)?v.replace(t,()=>M.get(t)):v},
 dom=U=>{const c=U.$(".sim-c");if(!c)return;const w=document.createTreeWalker(c,4);let n;while(n=w.nextNode()){const z=nodo(n.nodeValue);if(z!==n.nodeValue)n.nodeValue=z}},
 html=h=>String(h).replace(/>([^<>]+)</g,(m,t)=>">"+nodo(t)+"<");
 T3[id]={...b,l:o.n,...o,
  ctr:b.ctr?a=>html(typeof b.ctr==="function"?b.ctr.call(b,a):b.ctr):undefined,
  arma(k,q,a){return en(()=>b.arma.call(this,k,q,a))},
  listo(q,U,a){const V={...U,t:(x,h)=>U.t(tr(x),h),seg:(n,f)=>U.seg(n,(...z)=>{const r=en(()=>f(...z));dom(U);return r}),ran:(n,f)=>U.ran(n,(...z)=>pl(en(()=>f(...z))))};const r=en(()=>b.listo.call(this,q,V,a));dom(U);return r}};
 if(b.encima)T3[id].encima=function(...z){return en(()=>b.encima.apply(this,z))};
 if(b.toca)T3[id].toca=function(...z){const r=en(()=>b.toca.apply(this,z));z[1]&&z[1].U&&dom(z[1].U);return r}};

t3en("annunciation","anunciacion",{n:"The Annunciation",s:"La casa de María en tres dimensiones. Llega el arcángel Gabriel. En inglés: "+enM("Hail, full of grace! Be it done unto me according to thy word."),t:"[[The whole sky is waiting for an answer.]] El cielo entero espera una **respuesta**."},[
 ["Un día cualquiera","An ordinary day"],["Nazaret, un pueblito…","[[Mary is praying at home, in Nazareth.]] María reza en su casa. Parece un día como todos."],
 ["«Alégrate, llena de gracia»","“Hail, full of grace!”"],["Es el arcángel…","[[The angel Gabriel says: The Lord is with you.]] «El **Señor** está contigo»."],
 ["«No temas, María»","“Do not be afraid”"],["«Tendrás un hijo y…","[[You will have a son, and his name will be Jesus.]] «Tendrás un hijo y le pondrás **Jesús**»."],
 ["«¿Cómo será eso?»","“How can this be?”"],["«El **Espíritu Santo**…","[[The Holy Spirit will come. Nothing is impossible for God.]] Para Dios **nada** es imposible."],
 ["«Hágase en mí»","“Be it done unto me”"],["María dijo que **sí**…","[[Mary said yes. And the Word was made flesh.]] María dijo que **sí**. Y Dios se hizo hombre."]]);

t3en("ourfather","padrenuestro",{n:"Seven steps: Our Father",s:"Una escalera de siete peldaños. Cada uno es una petición del Padrenuestro en inglés: "+["Hallowed be thy name.","Thy kingdom come.","Thy will be done.","Give us this day our daily bread.","Forgive us our trespasses.","Lead us not into temptation.","Deliver us from evil."].map(enM).join(" "),t:"**[[Our Father, who art in heaven…]]** Y luego, siete peticiones. Sube una por una."},[
 ["Santificado sea tu Nombre","hallowed be thy name"],["Que todos te **conozcan**…","**[[Hallowed be thy name.]]** Que todos te conozcan y te quieran. Empezando por mí."],
 ["Venga a nosotros tu reino","thy kingdom come"],["Que Jesús **mande**…","**[[Thy kingdom come.]]** Que Jesús mande en mi corazón, en mi casa y en el mundo."],
 ["Hágase tu voluntad","thy will be done"],["Lo que **tú** quieras…","**[[Thy will be done on earth as it is in heaven.]]** Lo que tú quieras. Tú sabes más que yo."],
 ["Danos hoy nuestro pan","our daily bread"],["La comida, la casa…","**[[Give us this day our daily bread.]]** La comida de hoy. Y el Pan de la Eucaristía."],
 ["Perdona nuestras ofensas","forgive us"],["…«como también…","**[[Forgive us our trespasses, as we forgive those who trespass against us.]]** ¡Ojo con la segunda parte!"],
 ["No nos dejes caer","lead us not into temptation"],["No pido que no haya…","**[[Lead us not into temptation.]]** Dame fuerza para ganarle."],
 ["Líbranos del mal","deliver us from evil"],["Del malo y de lo…","**[[But deliver us from evil. Amen.]]** Del malo y de lo que me aleja de ti."],
 ["¡Amén!","Amen!"],["«Padre **nuestro**»: no…","**[[Our Father, who art in heaven.]]** No dices «mío». Somos hermanos."],["Las tres primeras son…","**[[Three for God. Four for us.]]** Las doradas son para Dios. Las demás, para nosotros. ¡Primero Él!"]]);

t3en("mass","misa",{n:"The Mass, step by step",s:"La Misa vista desde las bancas, en tres dimensiones, con sus respuestas en inglés: "+["The Lord be with you.","And with your spirit.","Lord, have mercy.","Thanks be to God.","Amen."].map(enM).join(" "),t:"[[You are in the third row.]] Estás en la tercera banca. Toca para que avance la Misa."},[
 ["=La entrada","The procession"],["Entra el padre y…","[[We stand up and sing.]] Entra el padre y **cantamos**."],
 ["=La señal de la cruz","The sign of the cross"],["Empezamos como empieza…","[[In the name of the Father, and of the Son, and of the Holy Spirit.]] Contestas: [[Amen.]]"],
 ["=Perdón","Lord, have mercy"],["«Yo confieso…»…","[[Lord, have mercy. Christ, have mercy. Lord, have mercy.]] Pedimos perdón antes de sentarnos a la mesa."],
 ["=Gloria","Gloria"],["El canto de los…","[[Glory to God in the highest!]] El canto de los **ángeles** en Belén."],
 ["=Oración","Let us pray"],["«Oremos»…","[[Let us pray.]] Un ratito de silencio: dile a Jesús por **quién** ofreces tu Misa."],
 ["=Primera lectura","First reading"],["Dios **habla**…","Al final se oye: [[The word of the Lord.]] Y contestas: [[Thanks be to God.]]"],
 ["=Salmo","Psalm"],["Le **contestamos** a…","[[We sing our answer to God.]] Le contestamos cantando."],
 ["=Evangelio","Gospel"],["¡De pie! Habla…","[[A reading from the holy Gospel.]] Contestas: [[Glory to you, O Lord.]] ¡Habla **Jesús**!"],
 ["=Homilía","Homily"],["El padre explica…","[[The priest explains the readings.]] Llévate **una** idea para la semana."],
 ["=Credo","Creed"],["Todos juntos decimos…","[[I believe in one God.]] Creo en un solo **Dios**."],
 ["=Oración de los fieles","We pray for everyone"],["Pedimos por **todos**…","Contestas: [[Lord, hear our prayer.]] Señor, **escucha** nuestra oración."],
 ["=Las ofrendas","Bread and wine"],["Pan y vino…","[[We bring our gifts.]] Pan y vino. Pon ahí también **tu** semana."],
 ["=Santo","Holy, Holy, Holy"],["Cantamos con los ángeles…","[[Holy, Holy, Holy Lord God of hosts.]] Cantamos con los **ángeles**."],
 ["«Esto es mi Cuerpo»","“This is my Body”"],["Ya no es pan…","[[This is my Body.]] Ya no es pan: es **Jesús**."],
 ["«Este es el cáliz de mi Sangre»","“The chalice of my Blood”"],["Dile bajito…","[[My Lord and my God!]] Díselo bajito: «¡Señor mío y **Dios** mío!»."],
 ["=El gran Amén","The great Amen"],["«Por Cristo, con Él…","[[Through him, and with him, and in him.]] Contestas fuerte: [[Amen!]]"],
 ["=Padrenuestro","Our Father"],["La oración que nos…","[[Our Father, who art in heaven.]] Todos juntos, como **hermanos**."],
 ["=La paz","The sign of peace"],["«La paz esté…","[[Peace be with you.]] ¿Andas peleado con alguien? Este es el **momento**."],
 ["=Cordero de Dios","Lamb of God"],["El padre **parte**…","[[Lord, I am not worthy that you should enter under my roof.]] No soy digno de que entres en mi **casa**."],
 ["=La Comunión","Holy Communion"],["«El Cuerpo de Cristo»…","El padre dice: [[The Body of Christ.]] Contestas: [[Amen.]] Es decir: «Sí, **creo**»."],
 ["=Dar gracias","Thank you, Jesus"],["El momento más tuyo…","[[Talk to him. He is inside you.]] Platícale: está **dentro** de ti."],
 ["=La bendición","The blessing"],["Inclina la cabeza…","[[May almighty God bless you.]] Contestas: [[Amen.]]"],
 ["«Pueden ir en paz»","“Go in peace”"],["No quiere decir…","[[Go in peace.]] Contestas: [[Thanks be to God.]]"],
 ["=Y empieza la misión","Our mission"],["Afuera hay alguien…","[[Somebody outside needs you.]] Afuera alguien necesita lo que **tú** acabas de recibir."],
 ["🧍 ¿Cómo me pongo?","🧍 Stand, sit or kneel?"],["Así no. Fíjate qué está pasando:","[[Look again:]]"],["¿De pie, sentados o de rodillas?","[[Stand, sit or kneel?]]"],["De pie","[[Stand]]"],["Sentados","[[Sit]]"],["De rodillas","[[Kneel]]"],["_En fila._","[[In line.]]"]]);

t3en("prodigal","regreso",{n:"The Prodigal Son",s:"El camino del hijo pródigo, contado en inglés. Mueve la barra.",t:"**[[He left home.]]** Mueve la barra y mira qué pasó."},[
 ["Se va","[[He left home]]"],["Pide su **herencia**…","[[He took his money and went away. His father was sad.]] Tomó su dinero y se fue. Al papá le **dolió**."],
 ["El país lejano","[[A far country]]"],["Fiestas, ropa…","[[He had parties every day. Soon, he had no money.]] Se gastó **todo** en fiestas."],
 ["Los cerdos","[[The pigs]]"],["Se acabó el dinero…","[[He was hungry. He took care of the pigs.]] Tenía hambre. Cuidaba **cerdos**."],
 ["El camino","[[The way back]]"],["«Me levantaré e iré…","[[He said: I will go back to my father.]] Y allá arriba, ¿quién lo espera en la **azotea**?"],
 ["¡Corre!","[[The father ran!]]"],["El papá lo ve…","[[His father saw him and ran to hug him.]] Lo vio desde lejos y **corrió** a abrazarlo."],
 ["¡Fiesta!","[[A big party!]]"],["Vestido nuevo, anillo…","[[My son was lost, and now he is found!]] «Mi hijo estaba **perdido** ¡y apareció!»."],
 ["=Casa","Home"],["=País lejano","Far country"],["¡Hijo mío!","My son!"]]);

t3en("holyweek","semanasanta",{n:"Holy Week",s:"Una mesa que gira con los días de la Semana Santa, en inglés: "+["Palm Sunday","Holy Thursday","Good Friday","Holy Saturday","Easter Sunday"].map(enM).join(", ")+".",t:"[[The most important week of the year.]] Toca cada día."},[
 ["Domingo de Ramos","[[Palm Sunday]]"],["Jueves Santo","[[Holy Thursday]]"],["Viernes Santo","[[Good Friday]]"],["Sábado Santo","[[Holy Saturday]]"],["Domingo de Pascua","[[Easter Sunday]]"],["Ramos","Palm"],["Jueves","Thu"],["Viernes","Fri"],["Sábado","Sat"],["Pascua","Easter"],
 ["Jesús entra a Jerusalén…","[[Jesus came on a donkey. The people said: Hosanna!]] Llegó en un **burrito**."],["La Última **Cena**…","[[Jesus washed their feet and gave us the Eucharist.]] Les lavó los pies y nos dejó la **Eucaristía**."],["Jesús **muere** en…","[[Jesus died on the cross for us.]] Murió por **nosotros**."],["Está en el **sepulcro**…","[[We wait in silence with Mary.]] Esperamos en **silencio**, con María."],["¡**Resucitó**! Es…","[[He is risen! Alleluia!]] ¡**Resucitó**! Es la fiesta más grande del año."],
 ["❓ ¿Qué día es?","❓ What day is it?"],["¿Qué **día** es?","[[What day is it?]]"],["Ese día no.","[[Not that day.]]"],["Llevamos palmas a bendecir","[[We bring palms to church]]"],["El padre lava los pies a doce personas","[[The priest washes people's feet]]"],["No hay Misa: besamos la cruz","[[There is no Mass. We kiss the cross]]"],["Se enciende el cirio pascual en la noche","[[We light the Easter candle at night]]"],["¡Vuelve el Aleluya y suenan las campanas toda la mañana!","[[We sing Alleluia and the bells ring!]]"],["Jesús nos deja la Eucaristía","[[Jesus gives us the Eucharist]]"],["Jesús llega montado en un burrito","[[Jesus comes on a donkey]]"],["La piedra está corrida","[[The stone is rolled away]]"]]);

t3en("guadalupe","tepeyac",{n:"Our Lady of Guadalupe",s:"El cerro del Tepeyac y los encuentros de san Juan Diego con la Virgen, en inglés.",t:"**[[December 1531.]]** [[Tepeyac Hill.]] Mueve la barra."},[
 ["🌹 Encuentro:","🌹 Meeting:"],[" de 5"," of 5"],
 ["Sábado 9, al amanecer","[[Saturday, at dawn]]"],["Juan Diego oye…","[[Juan Diego heard birds singing. A lady called his name.]] Oyó pájaros, y una Señora lo llamó por su **nombre**."],
 ["Sábado 9, en la tarde","[[Saturday afternoon]]"],["El obispo no le creyó…","[[The bishop didn't believe him. But she said: I want you.]] El obispo no le creyó. Y ella: «Quiero que seas **tú**»."],
 ["Domingo 10","[[Sunday]]"],["El obispo pide una…","[[The bishop asked for a sign.]] El obispo pidió una **señal**."],
 ["Martes 12, muy temprano","[[Tuesday, very early]]"],["Su tío se muere…","[[His uncle was very sick. She said: Am I not here, who am your Mother?]] «¿No estoy yo aquí, que soy tu **Madre**?»."],
 ["Martes 12, en la cumbre","[[On the top of the hill]]"],["Diciembre, puro hielo…","[[It was winter, but there were roses! He put them in his tilma.]] ¡**Rosas** en pleno invierno! Las echó en su tilma."]]);

t3en("nazareth","nazaret",{n:"A house in Nazareth",s:"La casa de Jesús, María y José en Nazaret, con palabras en inglés.",t:"[[Jesus lived here for thirty years.]] Toca los puntos."},[
 ["🔎 Encuéntralo","🔎 Find it"],
 ["El taller de José","[[Joseph's workshop]]"],["Yugos, puertas, mesas…","[[Joseph is a carpenter. He makes tables and doors.]] Jesús aprendió aquí a **trabajar**."],["¿Dónde trabajaban José y Jesús?","[[Where does Joseph work?]]"],
 ["El horno de pan","[[the oven]]"],["María amasaba casi…","[[Mary bakes bread.]] María hace el pan casi **diario**."],["¿Dónde se hacía el pan?","[[Where does Mary bake bread?]]"],
 ["El pozo","[[the well]]"],["Por agua se iba…","[[They get water here.]] Por el agua se va **caminando**."],["¿De dónde sacaban el agua?","[[Where do they get water?]]"],
 ["La azotea","[[the roof]]"],["En las noches de…","[[They sleep here on hot nights.]] Duermen bajo las **estrellas**."],["¿Dónde dormían cuando hacía calor?","[[Where do they sleep on hot nights?]]"],
 ["El rollo de la Escritura","[[the scroll]]"],["Rezaban **juntos**…","[[They pray together.]] Rezan juntos los **salmos**."],["¿Con qué rezaban en familia?","[[What do they read when they pray?]]"],
 ["La lámpara de aceite","[[the oil lamp]]"],["Una sola **alumbraba**…","[[It gives light to the whole house.]] Alumbra **toda** la casa."],["¿Qué alumbraba la casa de noche?","[[What gives light at night?]]"]]);

t3en("prayercorner","rincon",{n:"My prayer corner",s:"Un rincón de oración con palabras en inglés: "+["the cross","Our Lady","the Bible","the candle","the flowers","the rosary"].map(enM).join(", ")+".",t:"[[Is there a prayer corner in your house?]] Toca cada cosa para ponerla."},[
 ["La cruz","[[the cross]]"],["Va en el centro…","[[There is a cross on the wall.]] Va arriba, en el **centro**."],["La Virgen","[[Our Lady]]"],["Una **mamá** siempre…","[[There is a picture of Our Lady.]] Una **mamá** siempre está en la casa."],["La Biblia","[[the Bible]]"],["Abierta, no guardada…","[[There is an open Bible.]] Un libro abierto **invita**."],["La vela","[[the candle]]"],["Prende un adulto…","[[There is a candle.]] Que la prenda un **adulto**."],["Las flores","[[the flowers]]"],["Las que haya…","[[There are some flowers.]] Del jardín… o de **papel**."],["El rosario","[[the rosary]]"],["A la mano, para…","[[There is a rosary.]] A la mano, para que las **manos** también recen."],
 ["¡Listo! Ya nada más…","[[There is a place to pray now!]] ¡Listo! Falta lo **principal**: que alguien llegue."],["La quitaste. A ver…","[[There isn't one now.]] La quitaste."]]);

t3en("moves","andar",{n:"What does it do?",s:"Animales en tres dimensiones: "+["A horse runs.","A fish swims.","A bird flies.","A frog jumps.","A snake slithers.","A monkey climbs."].map(enM).join(" "),t:"[[A horse runs.]] Escoge un animal y oye la **s** del final."},[
 ["❓ ¿Qué hace?","❓ What does it do?"],["=¿…?","…?"],["¿qué hace?","[[What does it do?]]"],["Míralo otra vez.","[[Look again!]]"],
 ["El caballo corre","[[A horse runs]]"],["Sus patas **largas**…","[[It has long legs.]] Sus patas largas son para eso."],["El pez nada","[[A fish swims]]"],["Mueve la cola…","[[It moves its tail.]] Mueve la **cola** de lado a lado."],["El pájaro vuela","[[A bird flies]]"],["Alas, plumas y…","[[It has wings and feathers.]] Tiene **alas** y plumas."],["La rana salta","[[A frog jumps]]"],["Dobla las patas…","[[It has strong legs.]] Sus patas son **resortes**."],["La víbora repta","[[A snake slithers]]"],["Sin patas: empuja…","[[It doesn't have legs.]] **No** tiene patas."],["El mono trepa","[[A monkey climbs]]"],["Agarra con las…","[[It uses its hands, its feet and its tail!]] Usa manos, pies ¡y **cola**!"],
 ["El caballo","[[A horse]]"],["El pez","[[A fish]]"],["El pájaro","[[A bird]]"],["La rana","[[A frog]]"],["La víbora","[[A snake]]"],["El mono","[[A monkey]]"],
 ["¿Corre?","[[It runs?]]"],["¿Nada?","[[It swims?]]"],["¿Vuela?","[[It flies?]]"],["¿Salta?","[[It jumps?]]"],["¿Repta?","[[It slithers?]]"],["¿Trepa?","[[It climbs?]]"],["Corre","It runs"],["Nada","It swims"],["Vuela","It flies"],["Salta","It jumps"],["Repta","It slithers"],["Trepa","It climbs"]]);

t3en("comesfrom","origen",{n:"Where does it come from?",s:"Pan, leche, huevo, tortilla, chocolate, miel, atún y suéter en tres dimensiones. Se pregunta en inglés de dónde viene cada uno.",t:"[[Where does it come from?]] Escoge de dónde viene."},[
 ["⏭️ Otra cosa","⏭️ Next one"],["¿De dónde viene?","[[Where does it come from?]]"],["El pan","[[Bread]]"],["La leche","[[Milk]]"],["El huevo","[[An egg]]"],["La tortilla","[[A tortilla]]"],["El chocolate","[[Chocolate]]"],["La miel","[[Honey]]"],["El atún","[[Tuna]]"],["El suéter","[[A sweater]]"],
 ["🌾 Trigo","🌾 Wheat"],["🐄 Vaca","🐄 Cow"],["🐔 Gallina","🐔 Hen"],["🌽 Maíz","🌽 Corn"],["🐝 Abejas","🐝 Bees"],["🌊 Mar","🌊 Sea"],["🐑 Oveja","🐑 Sheep"],["De ahí sale","[[No, it doesn't.]] De ahí sale"],
 ["¡Del **trigo**!…","[[Yes! It comes from wheat.]] El pan viene del **trigo**."],["¡Del trabajo de la **vaca**…","[[Yes! It comes from a cow.]] De la leche salen el queso y la **crema**."],["¡Del nido de la **gallina**…","[[Yes! It comes from a hen.]] Una gallina pone uno casi **diario**."],["¡Del **maíz**!…","[[Yes! It comes from corn.]] El maíz se cuece, se muele… ¡y al **comal**!"],["¡Del árbol del **cacao**…","[[Yes! It comes from cacao.]] Nació en **Mesoamérica**."],["¡Del panal de las **abejas**…","[[Yes! It comes from bees.]] Visitan **miles** de flores para una cucharada."],["¡Del **mar**!…","[[Yes! It comes from the sea.]] Lo pescan mar **adentro**."],["¡Del lomo de la **oveja**…","[[Yes! It comes from a sheep.]] A la oveja le vuelve a crecer la **lana**."]]);

t3en("creation","creacion",{n:"Seven days",s:"Los siete días de la creación en tres dimensiones, contados en inglés.",t:"[[In the beginning, there was nothing.]] Toca el día 1."},[
 ["❓ ¿Qué día fue?","❓ What day?"],["Ese día hizo","[[No, not that day.]] Ese día hizo"],["=día","day"],["=noche","night"],
 ["Primer día","[[The first day]]"],["Segundo día","[[The second day]]"],["Tercer día","[[The third day]]"],["Cuarto día","[[The fourth day]]"],["Quinto día","[[The fifth day]]"],["Sexto día","[[The sixth day]]"],["Séptimo día","[[The seventh day]]"],
 ["«Haya **luz**»…","[[God said: Let there be light!]] «¡Haya **luz**!»."],["Separó las aguas…","[[God made the sky.]] Apareció el **cielo**."],["Juntó los mares…","[[God made the land, the trees and the flowers.]] La **tierra**, los árboles y las flores."],["Puso el **Sol**…","[[God made the sun, the moon and the stars.]] El **Sol**, la Luna y las estrellas."],["Llenó el mar…","[[God made the fish and the birds.]] Los peces y los **pájaros**."],["Hizo a los animales…","[[God made the animals. Then, he made man and woman.]] Y vio que era **muy bueno**."],["**Descansó** y bendijo…","[[God rested. We rest on Sunday, too.]] Dios **descansó** y bendijo ese día."],
 ["¿Qué día hizo Dios **la luz**?","[[What day did God make the light?]]"],["¿Qué día hizo Dios **el cielo**?","[[What day did God make the sky?]]"],["¿Qué día hizo Dios **la tierra y las plantas**?","[[What day did God make the land and the plants?]]"],["¿Qué día hizo Dios **el Sol, la Luna y las estrellas**?","[[What day did God make the sun, the moon and the stars?]]"],["¿Qué día hizo Dios **los peces y los pájaros**?","[[What day did God make the fish and the birds?]]"],["¿Qué día hizo Dios **los animales, el hombre y la mujer**?","[[What day did God make the animals, man and woman?]]"],["¿Qué día hizo Dios **el descanso**?","[[What day did God rest?]]"]]);

t3en("jonah","jonas",{n:"Jonah and the big fish",s:"Historia de Jonás en tres dimensiones, contada en inglés.",t:"[[Can you hide from God? Jonah tried.]] ¿Se puede huir de **Dios**? Jonás lo intentó."},[
 ["← Tarsis","← Tarshish"],["Nínive →","Nineveh →"],
 ["Al revés","The wrong way"],["Dios le dice: «Ve…","[[God said: Go to Nineveh! But Jonah went the other way.]] Jonás se fue para el **otro** lado."],
 ["La tormenta","The storm"],["Olas enormes…","[[A big storm came. Jonah said: Throw me into the sea!]] «¡**Échenme** al mar!»."],
 ["El gran pez","The big fish"],["Al caer, el mar…","[[God sent a very big fish. It ate Jonah. Gulp!]] Se lo **tragó**. ¡Glup!"],
 ["Tres días y tres noches","Three days and three nights"],["Adentro está oscuro…","[[It was dark. Jonah prayed, and God heard him.]] Jonás rezó y Dios lo **oyó**."],
 ["A la playa","On the beach"],["El pez lo deja…","[[The fish left him on the beach. Then he went to Nineveh!]] Ahora **sí**: ¡a Nínive!"],
 ["Perdón para todos","God forgave them"],["Toda la ciudad pide…","[[The people said sorry, and God forgave them.]] Pidieron perdón y Dios los **perdonó**."]]);

t3en("trinity","trinidad",{n:"The Shield of the Trinity",s:"Un escudo antiguo que explica la Santísima Trinidad, en inglés: "+["The Father is God.","The Son is God.","The Holy Spirit is God.","One God, three Persons."].map(enM).join(" "),t:"[[One God, three Persons.]] Toca los círculos."},[
 ["☝️ Padre","☝️ Father"],["✝️ Hijo","✝️ Son"],["🕊️ Espíritu","🕊️ Spirit"],["⭐ Dios","⭐ God"],["🎯 ¿Verdad o mentira?","🎯 True or false?"],["👍 Verdad","👍 True"],["👎 Mentira","👎 False"],["=PADRE","FATHER"],["=HIJO","SON"],["=ESPÍRITU","HOLY"],["=SANTO","SPIRIT"],["=DIOS","GOD"],["=no es","is not"],["=es","is"],
 ["**El Padre** es…","**[[The Father is God.]]** [[He is not the Son.]] El Padre es Dios. No es el Hijo."],["**El Hijo** es…","**[[The Son is God.]]** [[He is not the Holy Spirit.]] El Hijo es Dios: es **Jesús**."],["**El Espíritu Santo** es…","**[[The Holy Spirit is God.]]** [[He is not the Father.]] El Espíritu Santo es Dios y vive en **ti**."],["**Un solo Dios** en…","**[[One God. Three Persons.]]** Un solo Dios, tres Personas."],
 ["«Hay un solo Dios»","«[[There is only one God]]»"],["«Hay tres dioses»","«[[There are three gods]]»"],["«El Hijo es Dios»","«[[The Son is God]]»"],["«El Padre es el Hijo»","«[[The Father is the Son]]»"],["«El Espíritu Santo es Dios»","«[[The Holy Spirit is God]]»"],["«El Espíritu Santo es solo una energía»","«[[The Holy Spirit is only energy]]»"],["«Las tres Personas son iguales en grandeza»","«[[The three Persons are equal]]»"],["«El Padre existió antes que el Hijo»","«[[The Father existed before the Son]]»"],
 ["¡Correcto!","[[Correct!]]"],["No exactamente.","[[Not exactly.]]"]]);

t3en("stars","estrellas",{n:"God's promise to Abraham",s:"El desierto de noche con Abraham, Sara y un cielo lleno de estrellas. En inglés: "+enM("I will show you the way. Your family will be like the stars."),t:"[[Almost four thousand years ago, a man listened to God.]] Un hombre **escuchó** a Dios."},[
 [" estrellas"," stars"],["=Tú","You"],
 ["«Sal de tu tierra»","“Go to a new land”"],["Dios le dice a Abraham…","[[God said: I will show you the way.]] «Yo te **mostraré** el camino». Y Abraham se fue."],
 ["«Mira al cielo»","“Look at the sky”"],["«Cuenta las **estrellas**…","[[Can you count the stars?]] Toca y toca el cielo para prender **más**."],
 ["«Así será tu familia»","“Your family will be like this”"],["No tenían hijos y ya…","[[They were very old, but Abraham believed.]] Ya eran ancianos. Pero Abraham **creyó**."],
 ["Nació Isaac","Isaac was born"],["Su nombre quiere decir…","[[His name means laughter.]] Su nombre quiere decir **risa**."],
 ["Una eres tú","One of them is you"],["Todos los que creemos…","[[God will always keep his promise. That star is you!]] ¿Ves esa estrella? Eres **tú**."],
 ["¿Ya las contaste?…","[[Impossible! Only God knows.]] Solo **Dios** sabe cuántas son."]]);

t3en("trash","basura",{n:"Where does it go?",s:"Tres botes en tres dimensiones, en inglés: "+["organic","recycling","trash"].map(enM).join(", ")+". Separa la basura.",t:"[[Let's clean the street!]] Toca «[[Bring trash]]» y decide en qué bote va."},[
 ["🛍️ Trae basura","🛍️ Bring trash"],["🛍️ Trae más basura","🛍️ More trash"],["No reciclable","[[Trash]]"],["Reciclable","[[Recycling]]"],["Orgánico","[[Organic]]"],
 ["Se vuelve **composta**…","[[It becomes food for the soil.]] Se vuelve **composta**."],["Limpio y seco…","[[We can use it again.]] Se convierte en algo **nuevo**."],["Va al relleno…","[[We can't recycle it.]] Se queda ahí **muchísimos** años."],
 ["El corazón de la manzana","[[An apple core]]"],["La cáscara de plátano","[[A banana peel]]"],["El cascarón de huevo","[[An eggshell]]"],["Las hojas secas","[[Dry leaves]]"],["El rabo de la zanahoria","[[A carrot top]]"],["La botella de plástico","[[A plastic bottle]]"],["La lata de atún","[[A tuna can]]"],["El frasco de vidrio","[[A glass jar]]"],["La caja de cartón","[[A cardboard box]]"],["El periódico","[[A newspaper]]"],["El pañal","[[A diaper]]"],["La bolsa de papitas","[[A bag of chips]]"],["El cepillo de dientes viejo","[[An old toothbrush]]"],["La servilleta con grasa","[[A dirty napkin]]"],
 ["¿En qué bote va?","[[Where does it go?]]"],["¿En qué bote van?","[[Where do they go?]]"],["¡Eso!","[[Great!]]"],["Ahí no.","[[Not there.]]"],["¡Calle limpia!","[[The street is clean!]]"]]);

t3en("light","lampara",{n:"The light of the world",s:"Un cuarto a oscuras con una lámpara de aceite. En inglés: "+enM("You are the light of the world. You are the salt of the earth."),t:"[[It is dark. You have a little lamp.]] ¿Dónde la pones?"},[
 ["🧺 Debajo de la canasta","🧺 Under the basket"],["🕯️ En lo alto","🕯️ On the stand"],["🧂 Ponle sal a la sopa","🧂 Put salt in the soup"],["=sal","salt"],
 ["¡Ahora **todos** ven!…","[[Now everybody can see! You are the light of the world.]] «Ustedes son la **luz** del mundo»."],["La luz sigue ahí…","[[The light is there, but nobody can see it.]] La luz sigue ahí, pero no le sirve a **nadie**."],["Una pizca, ¡y…","[[You are the salt of the earth.]] Una pizca, ¡y **todo** sabe mejor!"]]);

t3en("letter","carta",{n:"A letter",s:"Una carta en inglés, en tres dimensiones. Se escribe parte por parte, se dobla, entra al sobre y llega al buzón.",t:"[[Let's write a letter!]] Toca «[[Write]]» y mira qué va **primero**."},[
 ["✏️ Escribe","✏️ Write"],["✏️ Sigue","✏️ Next"],["❓ Tócala tú","❓ Find it"],["📄 Dobla","📄 Fold"],["✉️ Al sobre","✉️ Envelope"],["📮 Al buzón","📮 Mailbox"],
 ["Oaxaca, 12 de mayo","May 12"],["Querida abuelita:","Dear Grandma,"],["Ya sé nadar. Te guardé","I can swim now! I have"],["una concha del mar.","a shell for you."],["¿Cuándo vienes?","When are you coming?"],["Te quiere mucho,","Love,"],["=Lucía","Emma"],
 ["Lugar y fecha","[[Date]]"],["Saludo","[[Greeting]]"],["Cuerpo","[[Body]]"],["Despedida","[[Closing]]"],["Firma","[[Your name]]"],["lugar y fecha","[[the date]]"],["saludo","[[the greeting]]"],["cuerpo","[[the body]]"],["despedida","[[the closing]]"],["firma","[[the name]]"],
 ["Dice **dónde** y…","[[When did you write it?]] En inglés va primero el **mes**: [[May 12]]."],["Nombra a quien…","[[Dear Grandma,]] Lleva **coma**, no dos puntos."],["Aquí va lo que…","[[Tell your story. Ask a question.]] Lo que quieres **contar** o preguntar."],["Un cariño para…","[[Love,]] Para la familia. Para los demás: [[Best wishes,]]"],["Tu nombre, para…","[[Your name.]] Para que sepa **quién** le escribe."],
 ["La hoja ya está…","[[Five parts. Now, fold it.]] **Cinco partes**. Ahora se dobla."],["Se dobla en **tres**…","[[Fold it in three.]] Se dobla en **tres**."],["Adentro del **sobre**…","[[Put it in the envelope. Write the address and put a stamp.]] Dirección y **timbre**."],["¡Al **buzón**! El…","[[Put it in the mailbox!]] Una carta de papel se guarda **toda** la vida."],
 ["🎯 Toca en la hoja:","🎯 [[Touch:]]"],["Hoja nueva. ¿Qué va **primero**?","[[A new page. What goes first?]]"],["Eso es","[[That is]]"],["Busca","[[Find]]"]]);

t3en("rainbow","prisma",{n:"Colors of the rainbow",s:"Un rayo de luz blanca sale separado en siete colores: "+["red","orange","yellow","green","blue","indigo","violet"].map(enM).join(", ")+".",t:"[[What color is white light?]] Prende la linterna."},[
 ["🔦 Prende","🔦 Turn on"],["🔦 Apaga","🔦 Turn off"],["💧 Usa una gota","💧 Use a raindrop"],["🔺 Usa el prisma","🔺 Use the prism"],
 ["Rojo","[[Red]]"],["Naranja","[[Orange]]"],["Amarillo","[[Yellow]]"],["Verde","[[Green]]"],["Azul","[[Blue]]"],["Añil","[[Indigo]]"],["Violeta","[[Violet]]"],
 ["La onda más **larga**…","[[Red is the first color.]] Es el que **menos** se dobla."],["Entre el rojo y…","[[Like a sunset.]] Como un **atardecer**."],["Es el que más **brilla**…","[[It is very bright.]] Es el que más **brilla**."],["Está a la mitad…","[[Green is in the middle.]] Está justo a la **mitad**."],["El aire lo riega…","[[That's why the sky is blue.]] Por eso el **cielo** es azul."],["Un azul muy oscuro…","[[A very dark blue.]] Un azul muy **oscuro**."],["La onda más **corta**…","[[Violet is the last color.]] Es el que **más** se dobla."],
 ["¡No era blanca! Era…","[[White light has seven colors!]] La luz blanca trae **siete** colores juntos."],["A oscuras no hay…","[[No light, no colors.]] Sin luz, todo es **negro**."],["Una **gota** de…","[[A raindrop does the same thing. Rain and sun make a rainbow!]] Lluvia y sol: ¡**arcoíris**!"],["El prisma es un…","[[This is a prism.]] Es un vidrio con forma de **cuña**."]]);

t3en("samaritan","samaritano",{n:"The Good Samaritan",s:"El camino de Jerusalén a Jericó, con la historia del buen samaritano en inglés.",t:"[[A dangerous road.]] Un camino **peligroso**. Toca para ver quién pasa."},[
 ["=POSADA","INN"],["Lo asaltaron","They attacked him"],["Un hombre iba de…","[[A man walked to Jericho. Robbers attacked him.]] Unos ladrones lo **golpearon**."],
 ["Pasó un sacerdote","A priest passed by"],["Lo vio… y se fue…","[[He looked, and he walked away.]] Lo miró y se fue por el **otro lado**."],
 ["Pasó un levita","A Levite passed by"],["Servía en el Templo…","[[He looked, too. But he didn't stop.]] También **siguió** de largo."],
 ["Se detuvo un samaritano","A Samaritan stopped"],["Era **extranjero**…","[[He was a foreigner. But he stopped and helped.]] Era extranjero. Pero se **detuvo**."],
 ["Lo curó","He cleaned his wounds"],["Aceite, vino y…","[[He cleaned his wounds and carried him on his donkey.]] Lo curó y lo subió a su **burro**."],
 ["Pagó la posada","He helped until the end"],["«Cuídalo. Si…","[[Jesus said: Go and do the same.]] «Anda, y haz tú lo **mismo**»."]]);

t3en("commandments","sinai",{n:"The Ten Commandments",s:"El monte Sinaí con las tablas de los diez mandamientos, en inglés. Toca un número.",t:"[[Three about God. Seven about people.]] Toca un número."},[
 ["🎯 ¿Cuál cumplió?","🎯 Which one?"],["¿Qué **mandamiento** cumpliste?","[[Which commandment?]]"],["¡Sí! Es el","[[Yes!]] Es el"],["¿Es ese?","[[Is that it?]]"],
 ["En la mañana, antes que nada, le diste gracias a Dios.","[[This morning, you said thank you to God.]]"],["Se te atoró el cierre y no usaste el nombre de Dios para quejarte.","[[You were angry, but you didn't use God's name.]]"],["El domingo fuiste a Misa aunque tenías sueño.","[[You were tired, but you went to Mass on Sunday.]]"],["Le llevaste su medicina a tu abuelita sin que te lo pidieran.","[[You helped your grandmother.]]"],["Separaste a dos que ya se iban a pegar.","[[You stopped a fight.]]"],["Cerraste la puerta para cambiarte y tocaste antes de entrar con tu hermano.","[[You closed the door to change your clothes.]]"],["Encontraste una cartera y buscaste al dueño.","[[You found some money and you gave it back.]]"],["Dijiste que tú rompiste el vaso, y no el gato.","[[You told the truth about the broken glass.]]"],["Salió algo feo en la pantalla y la apagaste.","[[You saw something bad on the screen and you turned it off.]]"],["Te dio gusto de verdad la bici nueva de tu primo.","[[You were happy about your cousin's new bike.]]"],
 ["Amarás a Dios sobre todas las cosas","[[Love God above all things]]"],["No tomarás el Nombre de Dios en vano","[[Do not take God's name in vain]]"],["Santificarás las fiestas","[[Keep the Lord's Day holy]]"],["Honrarás a tu padre y a tu madre","[[Honor your father and your mother]]"],["No matarás","[[You shall not kill]]"],["No cometerás actos impuros","[[You shall not commit adultery]]"],["No robarás","[[You shall not steal]]"],["No dirás falso testimonio ni mentirás","[[You shall not lie]]"],["No consentirás pensamientos ni deseos impuros","[[Keep your heart pure]]"],["No codiciarás los bienes ajenos","[[Do not covet what other people have]]"]]);

t3en("grow","ciclo",{n:"It was… It is…",s:"Un ser vivo que cambia: "+enM("It was an egg. Now, it is a caterpillar."),t:"[[It was small. Now, look!]] Toca «[[Time passes]]»."},[
 ["⏩ Pasa el tiempo","⏩ Time passes"],["❓ ¿Qué sigue?","❓ What's next?"],["¿Qué viene **después**?","[[What comes next?]]"],["Ahora es","[[Now it is]]"],["Todavía no.","[[Not yet.]]"],
 ["La mamá lo pega…","[[It was a very small egg.]] Era un huevito, más chico que una **cabeza de alfiler**."],["Come y come durante…","[[It was an egg. Now it is a caterpillar. It is always hungry!]] ¡Siempre tiene **hambre**!"],["Se cuelga y se…","[[It was a caterpillar. Now it is a chrysalis. It is very quiet.]] Por dentro **se rehace** toda."],["Seca sus alas…","[[It was a caterpillar. Now it is a butterfly!]] ¡Ahora **vuela**!"],
 ["Cientos de bolitas…","[[They were eggs in the water.]] Eran bolitas de **gelatina** en el agua."],["Nada y respira con…","[[It was an egg. Now it is a tadpole.]] Nada como un **pez**. No tiene patas."],["Primero le salen…","[[It was small. Now it has legs!]] ¡Ya tiene **patas**!"],["Ya respira **aire**…","[[It was a tadpole. Now it is a frog!]] ¡Era un renacuajo y ahora **salta**!"],
 ["La gallina lo empolla…","[[It was an egg. It was warm.]] La gallina lo calienta **21 días**."],["Pica por dentro con…","[[The egg is broken. Hello, chick!]] ¡Ya **salió**!"],["Sale mojado; en…","[[It was wet. Now it is soft and yellow.]] Ahora está **esponjoso**."],["A los **5 meses**…","[[It was a chick. Now it is a hen!]] ¡Era un pollito y ahora es **gallina**!"],
 ["Huevos","[[eggs]]"],["huevos","[[eggs]]"],["Huevo","[[egg]]"],["huevo","[[egg]]"],["Oruga","[[caterpillar]]"],["oruga","[[caterpillar]]"],["Crisálida","[[chrysalis]]"],["crisálida","[[chrysalis]]"],["Mariposa","[[butterfly]]"],["mariposa","[[butterfly]]"],["Renacuajo","[[tadpole]]"],["renacuajo","[[tadpole]]"],["Con patas","[[with legs]]"],["con patas","[[with legs]]"],["Rana","[[frog]]"],["rana","[[frog]]"],["Cascarón roto","[[broken egg]]"],["cascarón roto","[[broken egg]]"],["Pollito","[[chick]]"],["pollito","[[chick]]"],["Gallina","[[hen]]"],["gallina","[[hen]]"]]);

t3en("catch","red",{n:"The big catch",s:"La pesca milagrosa en el lago de Galilea, contada en inglés.",t:"[[It was a long, dark night on the lake.]] Toca para ver qué **pasó**."},[
 ["Toda la noche… y nada","All night… and nothing"],["Pedro y su hermano Andrés…","[[Peter and Andrew went fishing. They caught nothing.]] La red salió **vacía**."],
 ["«Echen las redes»","“Put out your nets”"],["Jesús les dice: «Vayan…","[[Jesus came and said: Try again! And Peter did it.]] Pedro contestó: «Porque **tú** lo dices»."],
 ["¡No cabían!","So many fish!"],["Tantos peces que…","[[They took so many fish that the nets broke!]] ¡La barca casi se **hundía**!"],
 ["Pescadores de hombres","“Follow me”"],["Pedro cae de rodillas…","[[They left everything and went with Jesus.]] Dejaron **todo** y se fueron con Él."]]);

t3en("zacchaeus","zaqueo",{n:"Zacchaeus in the tree",s:"Zaqueo se sube a un árbol para ver a Jesús, contado en inglés.",t:"[[Did you see him? He is in the tree!]] Toca para ver qué **hizo**."},[
 ["No alcanza a ver","He couldn't see"],["Zaqueo cobraba…","[[Zacchaeus was rich, but he was short. He wanted to see Jesus.]] Quería ver a Jesús y no **alcanzaba**."],
 ["¡Se trepa!","He climbed a tree!"],["¿Un señor importante…","[[Did people laugh? Yes, they did. Did he care? No, he didn't.]] Se rieron, y a él no le **importó**."],
 ["«Baja pronto»","“Come down!”"],["Jesús se detiene justo…","[[Jesus stopped and called his name: Zacchaeus, I want to go to your house today!]] Lo llamó por su **nombre**."],
 ["Fiesta en su casa","Dinner at his house"],["La gente reniega…","[[Did Jesus eat with him? Yes! And some people got angry.]] «¡Se fue a comer con un **pecador**!»."],
 ["Cambió de verdad","He changed"],["«Doy la **mitad**…","[[He gave half of his money to the poor.]] Y devolvió **cuatro** veces lo que había robado."]]);
