# Patrulla Patitas: ¡ayudemos a CODI!

Prototipo independiente de la actividad de la diapositiva 7 de «¿Cómo aprende una IA?», para 4.º grado (9 y 10 años). Reemplaza la temática anterior y conserva la apertura directa, las pistas, los botones accesibles y el reinicio.

## Abrir y probar en Windows

1. Abrí `E:\Codex\Genially` en el Explorador de archivos.
2. Hacé doble clic en `index.html`. Elegí Edge, Chrome o Firefox si Windows pregunta con qué abrirlo.
3. Presioná **Empezar misión**. Mantené `index.html`, `estilos.css` y `juego.js` juntos.

No requiere instalación, conexión, servidor ni compilación. JavaScript debe estar habilitado. Usá una versión moderna del navegador (el panel de ayuda usa el elemento nativo `dialog`).

Podés hacer clic, tocar la pantalla o usar **Tab / Mayús + Tab** y **Enter / Espacio**. **Ayuda** explica la simulación. **Escape** cierra los paneles. **Reiniciar** pide confirmar para no perder la ronda por un toque accidental; **Seguir jugando** cancela el reinicio. Al terminar, **Volver a jugar** empieza una nueva misión.

## Recorrido de la misión

Duración diseñada: aproximadamente **6 a 8 minutos**, leyendo las devoluciones y comparando los dibujos. Es una estimación pendiente de validar con alumnos: no hay cronómetro, esperas forzadas, puntaje ni penalizaciones. El jugador decide cuándo avanzar.

1. **El archivo de ejemplos** (aprox. 2 minutos). Ocho fichas etiquetadas, cuatro perros y cuatro gatos, con variedad de tamaño, pelo, orejas y fondos. Se pueden ampliar todas; para avanzar hay que explorar al menos dos de cada grupo. Después hay tres preguntas sobre las pistas, sus excepciones y la variedad.
2. **Nuevos casos para CODI** (aprox. 2 a 3 minutos). Seis animales nuevos. En cada caso se elige perro o gato, se puede pedir una pista y se recibe una explicación específica. Después de un error se puede volver a observar o seguir. La devolución usa etiquetas confirmadas, no reconocimiento automático.
3. **La trampa del fondo** (aprox. 2 a 3 minutos). Se revisa el desequilibrio del mismo archivo, se contrastan dos predicciones equivocadas, se abren cuatro sobres para agregar ejemplos variados y se repiten las dos pruebas. Dos preguntas finales comprueban qué cambió y por qué no hay garantía de acertar siempre.

La insignia **Detective de patrones** reconoce completar el proceso de observación y revisión, independientemente de los errores. Para proyectarlo, se puede elegir en grupo y conversar sobre las pistas antes de avanzar.

## Qué simula y qué no

CODI es un personaje que representa un sistema de IA. **No piensa ni siente como una persona. Este juego no contiene ni entrena un modelo real de IA y no analiza imágenes.** Los dibujos SVG, las etiquetas y las devoluciones están definidos en el código.

- En la primera ronda, el alumno compara ejemplos y pistas. Las características físicas se presentan con excepciones, nunca como reglas infalibles.
- En la segunda, el juego compara la elección con la etiqueta escrita por el autor. No se calculan predicciones con los píxeles ni se agregan esos casos al conjunto inicial.
- En la tercera, una regla deliberadamente limitada cuenta las etiquetas de los ejemplos con el mismo fondo. Predice la etiqueta más frecuente; si empatan, responde que el fondo no alcanza. No usa las características físicas de los dibujos.

El conjunto inicial tiene **3 perros y 1 gato en el parque**, y **1 perro y 3 gatos en casa**. Aunque hay variedad visual, la distribución de fondos es engañosa. La regla predice gato para un perro en casa y perro para un gato en el parque.

Se agregan **dos perros en casa y dos gatos en el parque**, diferentes de las imágenes de prueba. Quedan **3 perros y 3 gatos en cada fondo**, con 12 ejemplos en total. La misma regla deja de favorecer una etiqueta por el fondo: responde **«El fondo no alcanza»**. Esto representa una mejora concreta —evitar esas respuestas equivocadas y pedir otras pistas o revisión—, no una clasificación perfecta. No se cambia la regla para forzar un acierto.

Una IA real puede aprender y combinar muchos patrones de formas más complejas; pocos ejemplos, repeticiones y falta de variedad pueden favorecer errores. Equilibrar estos fondos en esta demo no garantiza eliminar todos los errores o sesgos de una IA real.

## Archivos principales

- `index.html`: entrada, estructura, navegación y paneles de ayuda/reinicio.
- `estilos.css`: paleta azul/celeste/amarillo/blanco y adaptación al marco.
- `juego.js`: ilustraciones locales, ejemplos, reglas y estados de las tres rondas.
- `LEEME.md`: instrucciones y notas pedagógicas/técnicas.

No se necesitan otros archivos. No hay fuentes remotas, sonidos, servicios, analíticas, cookies, claves ni almacenamiento de datos del alumno. El progreso existe solo en memoria y se pierde al recargar o cerrar.

## Tamaño del marco y accesibilidad

El diseño aprovecha un marco horizontal, con encabezado, progreso y controles visibles. Objetivo recomendado: **1280 × 720**; comprobar también **960 × 540** antes de integrarlo. El contenido se adapta al tamaño disponible sin escalar todo el juego como una imagen.

Cuando el marco es muy bajo o se amplía el texto, el área de actividad permite desplazamiento vertical para no recortar contenido. En anchos de 760 px o menos, las columnas se apilan y la página usa un único desplazamiento vertical. No se elimina el scroll a costa de ocultar botones o achicar demasiado las letras.

Los controles usan botones nativos, estados de selección y símbolos con texto. Las pistas tienen anuncios accesibles; los cambios de pantalla enfocan el título y los paneles restauran el foco al cerrar. Los dibujos de prueba incluyen descripciones para lectores de pantalla. No hay acciones que dependan de hover, arrastre, sonidos o rapidez.

## Comprobaciones para la entrega

Se verificaron la sintaxis y 64 recorridos completos (todas las combinaciones de aciertos y errores de los seis casos), además de pistas, reintentos, reinicio desde cada etapa, cancelación de paneles, conteos y protección contra ejemplos duplicados. También se revisaron la estructura HTML/SVG y el contraste de los colores principales del texto. Las pruebas de lógica usan elementos de página simulados y no sustituyen una prueba visual. La vista previa de esta sesión bloquea las direcciones locales `file://`, por lo que quedan pendientes la verificación visual en un navegador real, la prueba táctil/teclado y el iframe de Genially.

Lista de prueba manual:

1. Abrí el archivo sin conexión y recorré las ocho fichas. Repetir una ficha no debe aumentar la cantidad observada. Avanzar se habilita con dos perros y dos gatos.
2. Probá opciones incorrectas en las preguntas: deben aparecer pistas y permitir corregirlas. Volvé al archivo y revisá otras fichas.
3. Completá los seis casos, pidiendo pistas y alternando aciertos y errores. Probá **Volver a observar** y **Siguiente caso**.
4. En la trampa del fondo, revisá ambos errores, consultá el archivo y probá un ejemplo repetido en cada sobre. No debe sumarse.
5. Agregá los cuatro ejemplos útiles: el total pasa de 8 a 12. Las nuevas pruebas deben mostrar empate y **El fondo no alcanza**.
6. Elegí las explicaciones de «pensó» y «sintió» en el cierre, leé las pistas y corregí la respuesta. La insignia debe aparecer sin contar aciertos.
7. Abrí y cerrá Ayuda y Reiniciar con teclado. Cancelá un reinicio y comprobá que mantiene el estado. Confirmalo desde distintas rondas: debe volver al inicio y borrar el progreso de esa partida.
8. Probá 1280 × 720, 960 × 540, 360 × 640 y zoom de 200 %. Revisá que no haya controles cortados ni desplazamiento horizontal. En marcos pequeños, permití desplazamiento vertical.
9. Completá una partida con teclado y otra con pantalla táctil, y validá la duración con alumnos o un docente.

## Preparar para alojamiento estático e iframe

**Esta entrega no publica archivos ni modifica Genially.** Cuando se autorice alojarlo:

1. Usá una carpeta de publicación que contenga `index.html`, `estilos.css` y `juego.js` al mismo nivel. No hay paso de instalación o build.
2. Subí esos archivos a un alojamiento estático HTTPS que permita mostrarlos en iframe. Son compatibles con GitHub Pages y otros alojamientos de archivos estáticos; las rutas son relativas y no hay backend.
3. Abrí la URL pública de `index.html` y comprobá el recorrido completo y la carga de los dos recursos locales. Cualquier persona con acceso a esa URL podrá abrir el juego según los permisos del alojamiento.
4. Usá esa URL como origen del contenido embebido de la diapositiva 7. Un iframe no puede acceder al archivo local de tu PC.
5. Ajustá el marco horizontal y comprobá la interacción en la presentación publicada: tamaño, desplazamiento, foco de teclado y pantalla táctil. Si el alojamiento bloquea la inserción mediante sus cabeceras, habrá que configurarlo para permitirla. Si el marco aplica sandbox, debe permitir ejecutar los scripts locales del juego.

Ejemplo genérico para una página que admita código HTML (reemplazá la URL; no es un sitio publicado):

```html
<iframe
  src="https://TU-ALOJAMIENTO/ruta/index.html"
  title="Patrulla Patitas: ayudemos a CODI"
  width="1280"
  height="720"
  style="width:100%; aspect-ratio:16/9; height:auto; border:0"
  loading="lazy">
</iframe>
```

Quedan pendientes la prueba visual, la validación pedagógica/duración con alumnos, elegir y autorizar el alojamiento y probar el iframe real. No se desarrollaron otras diapositivas ni se accedió a una cuenta de Genially.
