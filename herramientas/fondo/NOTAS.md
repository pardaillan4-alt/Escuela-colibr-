# Notas para escribir y mantener las lecciones a fondo

Estas notas son para quien edite la app (una persona o Claude). Explican cómo se escribe una lección, qué dibujos hay y cómo se revisa todo antes de subirlo.

La lista completa de personajes, fondos, simuladores y dibujos en 3D está en [`CATALOGO.md`](CATALOGO.md).

## Cómo se arma

1. El temario base vive en `src/grado1` … `src/grado6`, `src/fe` y `src/talleres`.
2. `src/fondo/<materia>.txt` **agrega páginas** a esas lecciones. Es la fuente que se edita.
3. `node herramientas/fondo/mkfondo.js [materia]` convierte cada `.txt` en `.js` y revisa que todos los dibujos se puedan hacer.
4. `node herramientas/fondo/ilustraciones.js` agrega los dibujos de los emojis nuevos (así ningún celular depende de sus propios emojis).
5. `./build.sh` junta todo en `index.html`.

El orden de los archivos en `build.sh` importa: `lecciones-a-fondo.js` va al final, y los de `src/tres/` después de los simuladores.

## Reglas del contenido

- Todo tema delicado se trata desde la fe católica, conforme al Catecismo.
- Los libros de texto son solo guía de temas. No se copia nada de ellos.
- Cada lección explica, da otro ejemplo, avisa de un error común, cuenta un dato sorprendente, propone algo que hacer con las manos y deja mover algo.
- Los datos se verifican. Si algo es leyenda o cálculo aproximado, se dice.
- Sin números de dieta, peso o calorías. En temas de seguridad, siempre hay un adulto de confianza a quien acudir.
- Párrafos cortos y cercanos, de tú.

## Cómo se escribe una lección

Cada renglón es un bloque. `//` al principio es un comentario.

```
#m1                      ← empieza la lección con esa clave
=1                       ← conserva la página 1 del temario base
=3 >bloques 347          ← conserva la página 3 y le cambia el dibujo
~3 Otro título           ← reemplaza la página 3
-3                       ← quita la página 3
+ Título                 ← página nueva
Un párrafo con **negritas**, _cursivas_ y [[English]] que se toca y suena.
- punto de una lista
* dato importante
! así no | así sí        ← error y corrección
? pregunta | respuesta   ← se destapa al tocar
>grafico …               ← un dibujo o actividad (ver abajo)
:v 🦠 palabra = definición; 🌱 otra = definición
```

Tipos de página (cambian el color y el letrero):

| Marca | Letrero |
|---|---|
| `+` | página normal |
| `+c` | Para imaginarlo |
| `+e` | Otro ejemplo |
| `+m` | Muévelo tú |
| `+o` | ¡Ojo! |
| `+s` | ¿Sabías que…? |
| `+h` | Haz la prueba |
| `+p` | página para papás |

## Gráficos

Casi todos aceptan un título al principio: `=Título|…`. Las partes se separan con `|` y las filas con `||`. Un elemento es `🍎 Título: detalle`.

**Ideas y procesos:** `flujo`, `ciclo`, `mapa`, `tarjetas`, `lista`, `tabla`, `causas A >> suceso >> B`, `tiempo`, `sino`, `antes A: … || B: …`, `formula`, `escala menos>más|…`, `piramide`, `capas`, `venn`, `arbol`, `partes`, `cita`, `dialogo`, `prueba materiales|paso|paso||qué pasa||por qué`, `foto`, `doc Título|clave: valor`.

**Matemáticas:** `marco`, `enlace`, `barra`, `compara`, `recta`, `rectal`, `bloques`, `pv`, `arreglo`, `areas`, `grupos`, `repartir`, `fraccion`, `partede`, `col`, `reloj`, `dinero`, `regla`, `fig`, `angulo`, `rect`, `plano`, `barras`, `pastel`, `lineas`, `picto`, `patron`, `prop`, `balanza`, `cien`, `cientos`, `escalera`, `dados`, `simetria`, `mosaico`, `vasos`, `rayas`, `filas`, `plantilla`.

**Lengua y mapas:** `oracion`, `silabas`, `palabra`, `letra`, `pares`, `trama`, `texto`, `leer`, `mx` (México por estados), `mundo`, `region`, `esquema nombre` (dibujos con partes señaladas).

Cada función tiene su ejemplo en un comentario, justo arriba de `GD.nombre=` en `src/motor/graficos-*.js`.

## Actividades

```
>ordena =Título|primero|segundo|tercero          (se escriben en orden; la app revuelve)
>parejas =Título|a=b|c=d
>clasifica =Grupo A/Grupo B|cosa=1|cosa=2=por qué
>decide 📱 Situación|+buena = qué pasa|-mala = qué pasa|otra = qué pasa
>historia =Título||escena::texto||escena::texto
>pista ¿Pregunta?|frase|+frase que lo prueba|frase||por qué
>huecos Texto con [palabra] y [otra].|palabra extra
>karaoke 40,60,90|texto                          (palabras por minuto)
>dado Frase|😡 enojado|😨 con miedo|🤖 como robot
```

Con `en:` al principio, `pista`, `huecos` y `karaoke` hablan en inglés.

Cuidado con los dos puntos: `🙂 Título: detalle` parte el texto en dos. Dentro de `[[…]]` no se usa «: ».

## Inglés

```
>vagones I=yo:q|have=tengo:v|a=una:e|red=roja:d|ball=pelota:c
   q quién · v acción · c cosa · d cómo es · l lugar · t cuándo · p pregunta · a ayudante · n no · e enlace
>cruza a red ball / una pelota roja / 1-1 2-3 3-2
>fabrica =Título|play>plays=juega=nota=no:playes,plaies
>oye =Título|🐶 dog=perro|#11 eleven=once|#e5352b red=rojo
>arma I have a red ball.=Tengo una pelota roja.
>oido ship=🚢 barco/sheep=🐑 oveja
>boca th|three=tres      (th dh v f b p t d r er h sh ch j y z s w ii i ae uh ng)
>ayerhoy ayer=es|hoy=es|mañana=es
>frases A=es;B=es / c=es;d=es
>deletrea 🍎 apple=manzana      >memoria 🐶 dog=perro|…   (de 3 a 8 parejas)
>cuento =Title||escena::English.=Español.||…
>charla fondo||m@26|l@74||m.saluda: Hello!=¡Hola!||l.feliz: Hi!=¡Hola!
```

La historia corre por los seis niveles: Emma y Jack Kelly, irlandeses, viven junto a Lucía, Mateo y Toño; se conocen en el nivel 1, pintan una barda, Grandma Rose viene de visita en el 5, y en el 6 la familia vuelve a Irlanda y llega Grace, de Kenia. Antes de escribir una lección nueva conviene leer las vecinas.

## Escenas

```
>escena parque|m.senala.feliz@24"¡Mira!"|🐄@70,46=vaca|l@80,90,10
```

`qué@x[,alto][,sube][=rótulo]["lo que dice"]`. La `x` va de 0 a 100. Después del personaje van la postura y la cara (`triste`, `enojo`, `sorpresa`, `duda`, `serio`, `feliz`, `idea`, `dormido`). El globo busca solo un lugar donde no tape caras.

Fondos que se confunden:

- `patio` es el de la escuela. La barda de la calle es `barda`.
- `tempestad` es el mar. Para lluvia, `lluvia`.
- `casa` tiene un cuadro con una cruz. En escenas de la Biblia se usa `hogar`.
- `desierto` tiene cactus. El de la Biblia es `judea`.
- `aldea` es un pueblo indígena de Norteamérica. Para la Edad Media, `medieval`.
- `templo` es una iglesia. El Templo de Jerusalén es `palacio`.
- El salón de clases es `salon`.

Los personajes bíblicos (`hb`, `mb`, `jb`, `vb`) no salen en escenas modernas.

## Dibujos en 3D

`>sim tres nombre [opción]`. La biblioteca three.js va dentro de `index.html` y se carga solo al abrir el primer dibujo. Si el aparato no puede con 3D, se ve el dibujo plano.

```js
T3.nombre={n:"Nombre",s:"lo que lee la voz",t:"texto al abrir",alto:330,cam:[distancia,giro,altura,[x,y,z]],cielo:"dia",
 ctr:arg=>botones, arma(k,q,arg){…}, listo(q,U,arg){…}, toca(q,x,y){…}, mueve(t,dt,q){…}, encima(x,q){…}, partes:[[x,y,z,"Nombre","explicación"]]};
```

- `k` es el kit de piezas: `caja`, `cil`, `cono`, `bola`, `media`, `toro`, `torno`, `extr`, `talud`, `techo`… y `k.con({x,y,z,ry,s},k=>…)` para acomodar un grupo.
- Los nombres de `T3` no se repiten: el segundo borra al primero.
- No se usa `q.e` como propiedad propia (es del motor). Los objetos se inician en `arma`.
- Para que algo cambie de color, geometría blanca y color en el material.
- Los números señalados aparecen con `partes`; para buscar partes con preguntas, `m3bus`.
- `t3en("nombre","base",{n,s,t},[["español","English"],…])` convierte una escena que ya existe en su versión en inglés.
- `ingMundo` arma mundos de «Where is the…?».
- `t3sube("simulador")` cambia un simulador plano por su versión en 3D; `T3EQ` en `boton-3d.js` pone el botón «Míralo en 3D» debajo de un esquema.
- Toda escena nueva se agrega también a `src/simuladores/laboratorio.js`.

## Taller de cartón

Manualidades que se imprimen, se recortan y se arman de verdad. En una lección se pone con `>taller balanza` (o `arca`, `nacimiento`, `reloj`, `orbita`, `teatro`, `parroquia`, `piramide`, `tiendita`, `dinos`, `granja`, `pueblo`, `selva`, `miguel`, `francisco`, `tepeyac`, `bosco`).

| Archivo | Qué tiene |
|---|---|
| `herramientas/taller/piezas.py` | Las medidas de cada pieza en milímetros. Genera `src/taller/piezas.js` (no se edita a mano) |
| `src/taller/arte.js` | El dibujo impreso de cada pieza y las figuras de papel, a color y para colorear |
| `src/taller/armado-3d.js` | El armado paso a paso en 3D (`>sim tres armar balanza`) |
| `src/taller/proyectos.js` | Nacimiento, reloj, Sol-Tierra-Luna y teatro: sus dibujos, textos, miniaturas y armado. Para agregar otro proyecto, empieza por aquí |
| `src/taller/proyectos-2.js` | Parroquia, pirámide, tiendita y dinosaurios, con el mismo orden |
| `src/taller/proyectos-3.js` | La granja. Sus animales salen de `ANI` en `piezas.py`: para otro, se cambia la silueta de la cabeza y la cola |
| `src/taller/proyectos-4.js`, `proyectos-5.js` | El pueblito y la selva. Los conos y pirámides salen de `cono_plano` en `piezas.py`; los animales, igual que en la granja |
| `src/taller/proyectos-6.js` | Santos con su historia. Para otro santo: `santo(...)` en `piezas.py` (silueta de frente, atrás y base) y su dibujo con `cara`, `halo` y `manos`. Sus hojas se acomodan solas (`auto` en `hojas.js`) |
| `src/taller/taller.js` | Textos, materiales, avisos y pantallas. Las lecciones donde sirve cada proyecto van en `lec` |
| `herramientas/taller/hojas.js`, `hojas.css` | El acomodo de las hojas tamaño carta |
| `herramientas/taller/plantillas.py` | Hace los PDF de `cuadernos/Taller-….pdf` |
| `herramientas/taller/mide.py` | Comprueba que cada pieza mida en el PDF lo mismo que en el diseño |

Si cambias una medida: `python3 herramientas/taller/piezas.py`, `./build.sh`, `python3 herramientas/taller/plantillas.py` y `python3 herramientas/taller/mide.py`.

Reglas del taller:

- Todo se hace con cartón de caja de 4 mm, cartulina y cosas de papelería.
- El cúter, las pinzas y la punta de la brocheta son solo para el adulto. Los textos lo dicen siempre.
- Ningún palito queda salido a la altura de los ojos.
- Cada proyecto avisa que no es para menores de 3 años, porque lleva piezas pequeñas.
- No se hacen armas, ni de juguete ni a escala.

## Revisar antes de subir

Desde la raíz del repositorio. Hacen falta Node y Python con Playwright (`pip install playwright pillow`).

| Comando | Para qué |
|---|---|
| `node herramientas/fondo/mkfondo.js` | Compila y revisa todas las materias |
| `node herramientas/fondo/cuentas.js` | Revisa las operaciones escritas en los textos |
| `node herramientas/fondo/faltan.js` | Lecciones sin texto a fondo |
| `python3 herramientas/pruebas/revisa.py 330 mat 2esp` | Abre cada página en un celular simulado y avisa de textos cortados, encimados o vacíos |
| `python3 herramientas/pruebas/globos.py -v` | Globos de diálogo que tapen una cara |
| `python3 herramientas/pruebas/fondos.py` | Fondos, personajes o gestos que no existen |
| `python3 herramientas/pruebas/escena.py foto.png "parque\|m@30\|l@60"` | Fotografía una escena o un gráfico |
| `python3 herramientas/pruebas/tresd.py foto.png "flor @b:1;t:2"` | Fotografía una escena 3D después de tocar botones |
| `python3 herramientas/pruebas/fuzz3d.py 30 flor cerebro` | Toca al azar una escena 3D y busca errores |
| `python3 herramientas/pruebas/labt.py "Inglés en 3D"` | Abre todas las entradas de un apartado del Laboratorio |
| `python3 herramientas/pruebas/enes.py menu jobs` | Textos en español olvidados en una escena en inglés |
| `python3 herramientas/pruebas/ingact.py fotos.png lineas.txt` | Juega y fotografía actividades (una por renglón) |
| `python3 herramientas/pruebas/collage.py hoja.jpg 2 "Rótulo\|flor"` | Hoja de fotos con rótulos |
| `python3 herramientas/pruebas/cuenta3d.py` | Lecciones con 3D por grado |
| `bash herramientas/pruebas/verdup.sh` | Nombres repetidos entre archivos (rompen la página) |
| `python3 herramientas/pruebas/err.py` | Abre la app y avisa si hay errores |
| `python3 herramientas/pruebas/actualiza.py` | Prueba la app instalada: primera visita, versión nueva, red lenta y sin conexión |
| `python3 herramientas/pruebas/rotulos.py -v` | Rótulos de escenas encimados |
| `python3 herramientas/pruebas/muestra.py hoja.png oscuro graficos.txt` | Hoja de contacto de gráficos, en modo claro u oscuro |

En `tresd.py`, `b:1` toca el segundo botón, `t:2` deja pasar dos segundos y `r:0=5` mueve el primer deslizador al 5.

Al subir cambios, sube también el número de `CACHE` en `sw.js` **antes** de correr `./build.sh`: la página toma de ahí su número de versión, y así los celulares que tienen la app instalada bajan la nueva y avisan.

## Evaluaciones variadas y 5 estrellas (`src/motor/evaluaciones-variadas.js`)
- Cada evaluación tiene hasta 10 preguntas. A lo que ya salía se le mezclan tipos nuevos que se arman solos: unir (`m`), completar (`h`), escribir (`w`), formar palabra (`b`), «¿está bien?» (`r`), tocar todos (`u`) y ordenar fechas (`ord`).
- Salen de `:v` (palabras nuevas), de las **negritas** en frases completas, de las tablas `QK`/`QP` y de `>tiempo` con años. Una lección nueva con `:v` y negritas ya queda cubierta.
- Estrellas: 5 = 9 a 10, 4 = 8, 3 = 6 y 7, 2 = 4 y 5, 1 = menos. Se guardan en `prog[id].s5`, `cal` (mejor), `uc` (última) y `lv5`; `stars` sigue en escala de 3 por los aparatos con versión anterior. Para mostrar, siempre `e5(r)`.
- Los nombres de Dios y de la Virgen nunca salen como opción equivocada en «completa la frase» (`EVDIV`).
- Prueba: `python3 herramientas/pruebas/evalua.py [carpeta-de-fotos]`.
