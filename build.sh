#!/usr/bin/env bash
# Une los archivos de src/ en un solo index.html listo para abrir o publicar.
set -euo pipefail
cd "$(dirname "$0")"
JS=(src/motor/motor.js src/motor/interfaz.js src/motor/modelos.js src/motor/generadores-2.js src/motor/generadores-3.js src/motor/ilustraciones.js
    src/motor/fotos.js src/motor/columnas.js src/motor/sincronizacion.js src/motor/repaso-y-boleta.js src/motor/paginas-cuaderno.js src/motor/paginas-cuaderno-4-6.js
    src/motor/plan-de-clases.js src/motor/examenes-trimestrales.js src/motor/liturgia.js src/motor/album-de-santos.js src/grado1/mat.js src/grado1/esp.js
    src/grado1/cie.js src/grado1/his.js src/grado1/civ.js src/grado1/rel.js src/grado1/com.js src/grado1/fe.js
    src/grado2/mat.js src/grado2/esp.js src/grado2/cie.js src/grado2/his.js src/grado2/civ.js src/grado2/rel-y-comunion.js
    src/grado3/mat.js src/grado3/esp.js src/grado3/cie.js src/grado3/his.js src/grado3/civ.js src/grado3/rel-y-vida-de-fe.js
    src/infografias/grado1.js src/infografias/grado2-y-unir.js src/infografias/colores-de-columnas.js src/talleres/ingles-arte-y-educacion-fisica.js src/talleres/biblioteca.js src/talleres/biblioteca-4-6.js
    src/talleres/escribe-con-el-dedo.js src/talleres/arte-sacro.js src/talleres/laminas-y-pantalla-completa.js src/talleres/biografias-de-santos.js src/talleres/santos-ampliado-a.js src/talleres/santos-ampliado-b.js
    src/talleres/santos-ampliado-c.js src/talleres/santos-ampliado-d.js src/talleres/santos-imagenes.js src/fe/santos-calendario-a.js src/fe/santos-calendario-b.js src/fe/santos-calendario-c.js
    src/fe/santos-calendario-d.js src/fe/santos-calendario-imagenes.js src/talleres/escuela-de-oracion.js src/talleres/misiones.js src/talleres/oraciones-finales.js src/talleres/vida-diaria.js
    src/talleres/ciencias-imagenes.js src/talleres/biblioteca-imagenes.js src/talleres/laminas-del-cuerpo.js src/talleres/espanol-vida-diaria.js src/talleres/espanol-imagenes-y-juegos.js src/talleres/matematicas-vida-diaria.js
    src/talleres/ciencias-historia-vida-diaria.js src/talleres/matematicas-interactivas.js src/talleres/historia-imagenes-y-laminas.js src/talleres/ciencias-laminas-extra.js src/talleres/voz-natural.js src/talleres/musica-de-fondo.js
    src/talleres/matematicas-1-juegos.js src/talleres/matematicas-1-temario-ampliado.js src/motor/plantilla-profunda.js src/talleres/matematicas-1-profundo-a.js src/talleres/matematicas-1-profundo-b.js src/talleres/matematicas-juegos-2.js
    src/talleres/matematicas-1-alfa.js src/talleres/matematicas-2-profundo.js src/talleres/matematicas-3-profundo.js src/talleres/matematicas-3-alfa.js src/talleres/espanol-juegos-y-palabras.js src/talleres/espanol-1-profundo.js
    src/talleres/espanol-2-profundo.js src/motor/banco-de-preguntas.js src/talleres/comunion-1-profundo.js src/talleres/comunion-2-profundo.js src/talleres/religion-1-profundo.js src/talleres/religion-2-profundo.js
    src/talleres/religion-3-y-vida-de-fe.js src/talleres/ciencias-1-profundo.js src/talleres/ciencias-2-profundo.js src/talleres/ciencias-3-profundo.js src/talleres/historia-1-3-profundo.js src/talleres/civica-1-3-profundo.js
    src/talleres/espanol-3-profundo.js src/grado4/base-y-generadores.js src/grado4/mat.js src/grado4/esp.js src/grado4/cie.js src/grado4/his.js
    src/grado4/civ.js src/grado4/rel.js src/grado5/base-y-generadores.js src/grado5/mat.js src/grado5/rel.js src/grado5/esp.js
    src/grado5/cie.js src/grado5/geo-his.js src/grado5/civ.js src/grado5/ampliacion-esp-cie.js src/grado5/ampliacion-geo-his-civ.js src/grado6/base-y-mat.js
    src/grado6/esp-cie.js src/grado6/geo-his-civ-rel.js src/grado6/ampliacion-mat-esp-cie.js src/grado6/ampliacion-geo-his-civ-rel.js src/talleres/ingles-niveles.js src/fe/evangelios-ciclos-a-c.js
    src/fe/calendario-liturgico.js src/fe/camino-sacramentos.js src/grado5/historia-de-la-iglesia.js src/grado6/historia-de-la-iglesia.js src/talleres/voz-natural-piper.js src/motor/calculo-mental.js
    src/motor/respaldo.js src/motor/guia-para-papas.js src/motor/portafolio.js src/motor/sincronizacion-pantalla.js src/motor/profundizacion.js src/banco/2cie.js
    src/banco/2civ.js src/banco/2com.js src/banco/2his.js src/banco/2rel.js src/banco/3cie.js src/banco/3civ.js
    src/banco/3com.js src/banco/3esp.js src/banco/3his.js src/banco/3rel.js src/banco/4cie.js src/banco/4civ.js
    src/banco/4esp.js src/banco/4his.js src/banco/4mat.js src/banco/4rel.js src/banco/5cie.js src/banco/5civ.js
    src/banco/5esp.js src/banco/5geo.js src/banco/5hig.js src/banco/5his.js src/banco/5mat.js src/banco/5rel.js
    src/banco/6cie.js src/banco/6civ.js src/banco/6esp.js src/banco/6geo.js src/banco/6hig.js src/banco/6his.js
    src/banco/6mat.js src/banco/6rel.js src/banco/cie.js src/banco/civ.js src/banco/com.js src/banco/his.js
    src/banco/rel.js src/banco/sac.js src/motor/sesiones-sin-repetir.js src/motor/interfaz-final.js src/motor/nip-papas.js src/motor/esperar-voz.js src/motor/evaluaciones-variadas.js src/motor/version-nueva.js
    src/motor/ilustraciones-planas.js src/motor/mapas-datos.js src/motor/laminas-didacticas.js src/motor/ilustraciones-ciencia.js src/motor/graficos-didacticos.js src/motor/actividades.js src/motor/actividades-lectura.js src/motor/graficos-de-arte.js src/motor/graficos-de-ingles.js src/motor/dibujos-de-cuentos.js src/motor/dibujos-de-arte-y-juegos.js src/motor/personajes-y-lugares.js src/motor/graficos-matematicas.js src/motor/graficos-matematicas-2.js src/motor/graficos-lengua-y-mapas.js src/motor/esquemas.js src/motor/esquemas-tierra-y-ciencia.js src/motor/esquemas-historia-y-fe.js src/motor/esquemas-lengua-y-mate.js src/motor/esquemas-en-movimiento.js src/motor/esquemas-cuerpo-y-mundo.js src/motor/esquemas-historia-2.js src/motor/esquemas-fe-2.js src/motor/esquemas-4-6.js src/motor/esquemas-5-6.js src/motor/esquemas-historia-3.js src/motor/esquemas-historia-4.js src/motor/esquemas-6.js src/motor/esquemas-fe-3.js src/motor/esquemas-lengua-2.js src/motor/esquemas-ciencia-6.js src/simuladores/base.js src/simuladores/tierra-y-cielo.js src/simuladores/ciencias.js src/simuladores/ciencias-2.js src/simuladores/ciencias-3.js src/simuladores/viajes.js src/simuladores/jeroglificos.js src/simuladores/historia-y-fe.js src/simuladores/fe.js src/simuladores/fe-2.js src/simuladores/lengua.js src/simuladores/geografia.js src/simuladores/geografia-2.js src/simuladores/historia-2.js src/simuladores/historia-3.js src/simuladores/civica.js src/simuladores/civica-2.js src/simuladores/matematicas.js src/simuladores/matematicas-2.js src/simuladores/matematicas-3.js src/simuladores/iglesia.js src/simuladores/gente.js src/simuladores/lengua-2.js src/simuladores/ciencias-4.js src/simuladores/ciencias-5.js src/simuladores/mate-4.js src/simuladores/mate-5.js src/simuladores/mate-6.js src/simuladores/mate-7.js src/simuladores/cuentos.js src/simuladores/arte.js src/simuladores/musica.js src/simuladores/ingles.js src/tres/motor-3d.js src/tres/monumentos-3d.js src/tres/cielo-3d.js src/tres/geometria-3d.js src/tres/vida-3d.js src/tres/fe-3d.js src/tres/fe-3d-2.js src/tres/fe-3d-3.js src/tres/cuentos-3d.js src/tres/cuentos-3d-2.js src/tres/ejercicios-3d.js src/tres/arte-3d.js src/tres/juegos-3d.js src/tres/ciencia-3d.js src/tres/ingles-3d.js src/tres/ingles-3d-2.js src/tres/ingles-3d-3.js src/tres/ingles-3d-4.js src/tres/ingles-3d-5.js src/tres/ingles-3d-6.js src/tres/mate-3d.js src/tres/mate-3d-2.js src/tres/mate-3d-3.js src/tres/espanol-3d.js src/tres/espanol-3d-2.js src/tres/bichos-3d.js src/tres/ciencia-3d-2.js src/tres/ciencia-3d-3.js src/tres/ciencia-3d-4.js src/tres/mexico-3d.js src/tres/historia-3d.js src/tres/civica-3d.js src/tres/fe-3d-4.js src/tres/fe-3d-5.js src/tres/fe-3d-6.js src/tres/fe-3d-7.js src/tres/fe-3d-8.js src/tres/fe-3d-9.js src/tres/mate-3d-4.js src/tres/mundo-3d.js src/tres/ciencia-3d-5.js src/tres/tierra-3d-2.js src/tres/formas-3d-2.js src/tres/ingles-3d-7.js src/tres/ingles-3d-8.js src/taller/piezas.js src/taller/arte.js src/taller/armado-3d.js src/taller/taller.js src/taller/proyectos.js src/taller/proyectos-2.js src/taller/proyectos-3.js src/taller/proyectos-4.js src/taller/proyectos-5.js src/taller/proyectos-6.js src/taller/proyectos-7.js src/taller/proyectos-8.js src/taller/proyectos-9.js src/tres/boton-3d.js src/simuladores/laboratorio.js src/motor/lecciones-a-fondo.js)
# versión (la misma de sw.js) y fecha, para que la app sepa cuál es y avise cuando haya otra más nueva
VER=$(grep -o 'colibri-v[0-9]*' sw.js | head -1 | grep -o '[0-9]*$')
MES=(enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre)
FEC="$(TZ=America/Mexico_City date +%-d) de ${MES[$(( $(TZ=America/Mexico_City date +%-m) - 1 ))]} de $(TZ=America/Mexico_City date +%Y)"
{
  echo '<!doctype html>'
  echo '<html lang="es-MX"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
  echo '<style>:root{padding:env(safe-area-inset-top,0px) 0 env(safe-area-inset-bottom,0px)}body{margin:0;font:14px system-ui,sans-serif}img{max-width:100%}</style>'
  echo '<title>Escuelita Colibrí</title><meta name="claude:search" content="App para estudiar la primaria en casa, de 1.º a 6.º grado: español, matemáticas, ciencias, historia, geografía, cívica, inglés, religión católica, lecturas, arte y educación física. El niño abre una lección con dibujos y voz, mueve simuladores y escenas en 3D, juega y contesta ejercicios; los papás ven el avance y la boleta. Tarjetas de colores sobre fondo claro y un colibrí de mascota. También se le puede decir app de homeschooling o escuela en casa."><link rel="manifest" href="manifest.webmanifest"><meta name="theme-color" content="#1d8f4e"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Colibrí"><meta name="apple-mobile-web-app-status-bar-style" content="default"><link rel="apple-touch-icon" href="iconos/apple-touch-icon.png"><link rel="icon" href="iconos/icono.svg" type="image/svg+xml">'
  echo '</head><body>'
  grep -v 'fonts.googleapis.com\|fonts.gstatic.com' src/head.html | awk '/^<\/style>/ && !d {while((getline l < "src/estilos/fuentes.css")>0)print l; while((getline l < "src/estilos/diseno-v2.css")>0)print l; while((getline l < "src/estilos/lecciones-a-fondo.css")>0)print l; d=1} {print}'
  echo '<script type="text/plain" id="tres-lib">'
  cat src/tres/three-mini.js.txt
  echo '</script>'
  echo '<script type="text/plain" id="fondo-lib">'
  cat src/fondo/*.js 2>/dev/null || true
  echo '</script>'
  echo '<script>'
  echo "const APP_V=${VER:-0},APP_F=\"$FEC\";"
  cat "${JS[@]}"
  echo
  echo 'init();'
  echo 'if("serviceWorker" in navigator&&/^https?:$/.test(location.protocol)){addEventListener("load",()=>{navigator.serviceWorker.register("sw.js").then(r=>apvSW(r)).catch(()=>{})})}'
  echo '</script>'
  echo '</body></html>'
} > index.html
echo "index.html generado ($(wc -c < index.html) bytes)"
