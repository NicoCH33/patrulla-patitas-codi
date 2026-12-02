"use strict";
// Simulación local: ilustraciones y etiquetas conocidas, sin análisis de imágenes.
// Ronda 2: devolución escrita por el autor. Ronda 3: conteo de etiquetas por fondo.
(() => {
  const $ = id => document.getElementById(id);
  const pantalla = $("pantalla"), actividad = $("actividad"), dialogo = $("dialogo");
  const pasos = [...document.querySelectorAll("#pasos li")];
  const nombres = { perro: "Perro", gato: "Gato" };
  const colores = { arena: "#d8ac75", gris: "#8b9bb0", blanco: "#f5f5ec", marron: "#aa714d", naranja: "#e9a352", oscuro: "#566277" };
  const crear = (id, tipo, color, orejas, tamano, pelo, fondo, pista, descripcion) => ({ id, tipo, color, orejas, tamano, pelo, fondo, pista, descripcion });
  const archivo = [
    crear("a1", "perro", "arena", "caidas", "grande", "liso", "parque", "Hocico alargado y orejas caídas. Otros perros tienen orejas distintas.", "Animal grande de pelo color arena, hocico alargado y orejas caídas, en un parque."),
    crear("a2", "gato", "naranja", "punta", "mediano", "rayas", "casa", "Cara corta, bigotes y orejas en punta. Combiná las pistas.", "Animal mediano anaranjado con rayas, cara corta, bigotes y orejas en punta, en una casa."),
    crear("a3", "perro", "gris", "punta", "pequeno", "liso", "parque", "¡Un perro con orejas en punta! Mirá también su hocico y su cuerpo.", "Animal pequeño gris, de orejas en punta y hocico alargado, en un parque."),
    crear("a4", "gato", "oscuro", "punta", "grande", "largo", "casa", "Pelo largo y cola curvada. El tamaño no decide la etiqueta.", "Animal grande de pelo oscuro y largo, cara corta y cola curvada, en una casa."),
    crear("a5", "perro", "blanco", "caidas", "mediano", "rulos", "parque", "Tiene rulos y orejas caídas. El pelo también varía entre perros.", "Animal blanco mediano, con rulos, orejas caídas y hocico ancho, en un parque."),
    crear("a6", "gato", "blanco", "punta", "mediano", "manchas", "casa", "Tiene manchas y cara corta. Hay perros y gatos de muchos colores.", "Animal blanco con manchas grises, cara corta y bigotes, en una casa."),
    crear("a7", "perro", "marron", "caidas", "pequeno", "largo", "casa", "Es pequeño y está en casa. El lugar no lo convierte en gato.", "Animal pequeño marrón, con pelo largo, orejas caídas y hocico alargado, en una casa."),
    crear("a8", "gato", "gris", "dobladas", "pequeno", "liso", "parque", "Tiene orejas dobladas. No todos los gatos tienen orejas en punta.", "Animal pequeño gris, con orejas dobladas, cara corta y bigotes, en un parque.")
  ];
  const casos = [
    crear("n1", "perro", "naranja", "punta", "mediano", "manchas", "casa", "En este dibujo, el hocico alargado y la forma del cuerpo ayudan. Las orejas en punta también aparecen en perros.", "Animal anaranjado con manchas claras, orejas en punta y hocico alargado, en una casa."),
    crear("n2", "gato", "arena", "punta", "pequeno", "rayas", "parque", "La cara corta, los bigotes y la cola curvada ayudan en este dibujo. Un gato también puede estar en un parque.", "Animal pequeño color arena con rayas, cara corta, bigotes y cola curvada, en un parque."),
    crear("n3", "gato", "marron", "dobladas", "grande", "largo", "casa", "Aunque tiene orejas dobladas, la cara corta y los bigotes ayudan. Una sola pista no alcanza.", "Animal grande marrón con pelo largo, orejas dobladas, cara corta y bigotes, en una casa."),
    crear("n4", "perro", "oscuro", "caidas", "pequeno", "rulos", "parque", "El hocico y las orejas caídas ayudan en este dibujo. Ser pequeño o tener rulos no decide la etiqueta.", "Animal pequeño de pelo oscuro con rulos, hocico ancho y orejas caídas, en un parque."),
    crear("n5", "perro", "blanco", "punta", "grande", "manchas", "casa", "Mirá el hocico alargado junto con el cuerpo. El blanco y las manchas también aparecen en gatos.", "Animal grande blanco con manchas grises, orejas en punta y hocico alargado, en una casa."),
    crear("n6", "gato", "gris", "punta", "mediano", "liso", "parque", "La cara corta, los bigotes y la cola curvada ayudan. El fondo del parque no cambia qué animal es.", "Animal mediano gris de cara corta, bigotes y cola curvada, en un parque.")
  ];
  const trampas = [casos[0], casos[1]];
  const nuevos = [
    crear("v1", "perro", "gris", "caidas", "grande", "manchas", "casa", "", "Perro gris grande con manchas, en una casa."),
    crear("v2", "gato", "naranja", "dobladas", "mediano", "liso", "parque", "", "Gato naranja con orejas dobladas, en un parque."),
    crear("v3", "perro", "arena", "punta", "pequeno", "largo", "casa", "", "Perro pequeño color arena con pelo largo, en una casa."),
    crear("v4", "gato", "blanco", "punta", "grande", "rayas", "parque", "", "Gato blanco grande con rayas grises, en un parque.")
  ];
  const sobres = [[archivo[0], nuevos[0], archivo[1]], [nuevos[1], archivo[4], archivo[3]], [archivo[5], archivo[2], nuevos[2]], [archivo[0], nuevos[3], archivo[1]]];
  const preguntasPatron = [
    { titulo: "¿Una oreja resuelve el caso?", texto: "En el archivo hay un perro con orejas en punta y un gato con orejas dobladas.", opciones: ["Si tiene orejas en punta, siempre es gato.", "Conviene combinar varias pistas."], correcta: 1, pista: "Las orejas se parecen entre animales distintos. Compará también la cara y el cuerpo.", bien: "Exacto: una pista puede repetirse, pero también fallar." },
    { titulo: "Mismo color, distinta etiqueta", texto: "Hay un perro blanco y un gato blanco. ¡El color vino repetido!", opciones: ["El color, por sí solo, no alcanza.", "Todo animal blanco es un perro."], correcta: 0, pista: "Revisá las etiquetas: ambos tienen pelo blanco, pero son animales distintos.", bien: "Bien observado: los colores y tamaños varían dentro de cada grupo." },
    { titulo: "¿Qué archivo ayuda más?", texto: "CODI usa ejemplos etiquetados para representar patrones.", opciones: ["Muchas copias del mismo animal.", "Animales diferentes con etiquetas confirmadas."], correcta: 1, pista: "Repetir una imagen no muestra casos nuevos. Buscá variedad de animales y situaciones.", bien: "Más variedad permite comparar casos diferentes. Aun así, una IA puede equivocarse." }
  ];
  const preguntasFinales = [
    { titulo: "¿Qué cambió al sumar ejemplos?", texto: "Antes, el fondo favorecía una etiqueta. Después, esa pista ya no alcanzaba.", opciones: ["CODI pensó más, como una persona.", "Cambió el conjunto de ejemplos disponibles.", "CODI sintió ganas de acertar."], correcta: 1, pista: "CODI no piensa ni siente como una persona. Mirá lo que agregaste al archivo.", bien: "Sí: cambiaron los datos, no aparecieron pensamientos ni emociones." },
    { titulo: "¿Misión cumplida significa cero errores?", texto: "Ahora hay ejemplos más variados. ¿Qué podemos afirmar?", opciones: ["CODI ya acertará siempre.", "La variedad puede ayudar, pero todavía puede equivocarse."], correcta: 1, pista: "Ningún archivo garantiza cubrir todos los casos posibles.", bien: "¡Esa es la idea! Hay que seguir probando y revisando las predicciones." }
  ];
  let estado, ronda, vistos, seleccionado, pregunta, respuesta, caso, pistaAbierta;
  let trampa, agregados, sobre, comparacion, modoDialogo, focoAnterior;
  function escapar(texto) {
    return String(texto).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function boton(accion, texto, valor = "", clase = "", atributos = "") {
    return `<button type="button" data-accion="${accion}" data-valor="${valor}" class="${clase}" ${atributos}>${texto}</button>`;
  }
  function codi() {
    return '<div class="codi" aria-label="CODI, personaje que representa un sistema de IA"><div class="codi-display" aria-hidden="true"><span></span><span></span></div><strong>CODI</strong></div>';
  }
  function dibujo(a, decorativo = false) {
    const pelo = colores[a.color], escala = { pequeno: .77, mediano: .9, grande: 1 }[a.tamano];
    const v = Number(a.id.replace(/\D/g, "")) % 3;
    const fondo = a.fondo === "parque"
      ? `<rect width="300" height="200" fill="#d9f1ff"/><circle cx="${245 - v * 30}" cy="34" r="16" fill="#ffdc61"/><path d="M0 142 Q75 104 156 139 T300 125 V200 H0Z" fill="#bce3c6"/><path d="M0 177 Q120 143 300 169" fill="none" stroke="#7bb491" stroke-width="3"/><path d="M32 133V70" stroke="#90724f" stroke-width="9"/><circle cx="32" cy="63" r="28" fill="#8ac7a3"/><circle cx="48" cy="78" r="22" fill="#8ac7a3"/>`
      : `<rect width="300" height="200" fill="#e7eafb"/><path d="M0 143H300V200H0Z" fill="#d6c5ad"/><path d="M0 143H300" stroke="#b9a587" stroke-width="3"/><rect x="${212 - v * 12}" y="24" width="58" height="65" rx="5" fill="#a9ddfa" stroke="#fff" stroke-width="7"/><path d="M${241 - v * 12} 27V87 M${215 - v * 12} 56H${267 - v * 12}" stroke="#fff" stroke-width="5"/><rect x="15" y="112" width="53" height="29" rx="7" fill="#f4c65c"/><path d="M20 142V155 M63 142V155" stroke="#947345" stroke-width="5"/>`;
    const cola = a.tipo === "perro"
      ? '<path d="M200 120 Q243 106 232 78" fill="none" stroke-width="16" stroke-linecap="round"/>'
      : '<path d="M198 130 Q248 146 244 105 Q241 89 229 96" fill="none" stroke-width="13" stroke-linecap="round"/>';
    const cuerpo = a.pelo === "largo"
      ? '<path d="M113 113 Q130 91 156 105 L169 100 L179 110 L193 105 L202 117 L216 123 L208 135 L217 145 L200 150 L197 158 L175 153 L158 161 L141 151 L123 153 L108 136Z"/>'
      : '<ellipse cx="158" cy="129" rx="55" ry="29"/>';
    const patas = '<path d="M125 141V173H145V143 M178 143V173H198V140" stroke-linejoin="round"/>';
    const marcas = a.pelo === "manchas"
      ? '<ellipse cx="175" cy="120" rx="20" ry="14" fill="#7a8a9c" stroke="none"/><ellipse cx="135" cy="139" rx="9" ry="7" fill="#fff8e8" stroke="none"/>'
      : a.pelo === "rayas"
        ? '<path d="M145 104L152 119 M164 105L171 120 M184 110L188 124" fill="none" stroke="#6a594b" stroke-width="5"/>'
        : a.pelo === "rulos"
          ? '<path d="M129 118q-9-12-13 0t14 5 M150 109q-9-12-13 0t14 5 M176 112q-9-12-13 0t14 5 M191 132q-9-12-13 0t14 5 M155 138q-9-12-13 0t14 5" fill="none" stroke-width="2"/>' : "";
    const orejas = a.orejas === "caidas"
      ? '<path d="M84 65Q63 56 65 94Q67 118 80 103L91 74 M111 64Q135 59 131 89Q127 112 116 99L105 74"/>'
      : a.orejas === "dobladas"
        ? '<path d="M75 69L72 45L94 60L81 70 M107 60L128 45L127 71L114 69"/><path d="M73 46L84 61 M128 46L117 61" fill="none"/>'
        : '<path d="M73 72L73 39L96 63 M107 64L129 39L129 75"/><path d="M79 62L79 52L89 62 M115 63L123 52L123 65" fill="#e5b0a2" stroke="none"/>';
    const cara = a.tipo === "perro"
      ? '<ellipse cx="102" cy="83" rx="29" ry="28"/><path d="M86 86Q51 82 54 101Q59 116 90 108L107 97" fill="#f5e5ca"/><ellipse cx="58" cy="93" rx="7" ry="5" fill="#243d56"/><circle cx="96" cy="79" r="4" fill="#243d56"/><path d="M65 104Q74 109 82 102" fill="none"/>'
      : '<ellipse cx="100" cy="83" rx="31" ry="27"/><path d="M81 80Q87 73 93 80Q87 88 81 80 M107 80Q113 73 120 80Q113 88 107 80" fill="#f7e5a7"/><path d="M88 77V83 M113 77V83" stroke-width="3"/><path d="M96 91L104 91L100 96Z" fill="#b46e76"/><path d="M100 96V100 M85 94L61 90 M85 99L60 102 M115 94L140 90 M115 99L141 102" fill="none" stroke-width="2"/>';
    return `<svg class="art" viewBox="0 0 300 200" ${decorativo ? 'aria-hidden="true"' : `role="img" aria-label="${escapar(a.descripcion)}"`} focusable="false">${fondo}<ellipse cx="151" cy="177" rx="89" ry="8" fill="#244e6b" opacity=".12"/><g transform="translate(${150 * (1 - escala)} ${174 * (1 - escala)}) scale(${escala})" fill="${pelo}" stroke="#243d56" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g stroke="${pelo}">${cola}</g>${patas}${cuerpo}${marcas}${orejas}${cara}</g></svg>`;
  }
  function cabecera(titulo, descripcion = "", etiqueta = "") {
    return `<div class="screen-heading"><div><h2 id="titulo-paso" tabindex="-1">${titulo}</h2>${descripcion ? `<p>${descripcion}</p>` : ""}</div>${etiqueta ? `<span class="tag">${etiqueta}</span>` : ""}</div>`;
  }
  function pie(texto, botones) { return `<div class="actions"><p>${texto}</p><div class="inline-buttons">${botones}</div></div>`; }
  function anunciar(texto) { $("anuncio").textContent = texto; }
  function pintar(html, enfocar = true, mantener = "") {
    const scroll = actividad.scrollTop;
    pantalla.innerHTML = html;
    pasos.forEach((paso, i) => {
      const completa = estado === "done" || i + 1 < ronda;
      paso.classList.toggle("done", completa);
      if (i + 1 === ronda && estado !== "done") paso.setAttribute("aria-current", "step");
      else paso.removeAttribute("aria-current");
      paso.querySelector(".step-number").textContent = completa ? "✓" : String(i + 1);
    });
    if (mantener) {
      const control = pantalla.querySelector(mantener);
      if (control) control.focus({ preventScroll: true });
      actividad.scrollTop = scroll;
    } else if (enfocar) {
      actividad.scrollTop = 0;
      // El foco normal también lleva el título a la vista en pantallas angostas.
      $("titulo-paso").focus();
    }
  }
  function inicio(enfocar = true) {
    estado = "welcome"; ronda = 0; vistos = new Set(); seleccionado = null;
    pregunta = 0; respuesta = null; caso = 0; pistaAbierta = false;
    trampa = 0; agregados = []; sobre = 0; comparacion = 0;
    anunciar("");
    pintar(`<div class="content split hero"><div class="hero-copy"><p class="eyebrow">MISIÓN · GALERÍA DE ANIMALES</p><h2 id="titulo-paso" tabindex="-1">Un archivo, muchas patitas.<br>¿Qué pistas sirven?</h2><p>Ayudá a CODI a ordenar perros y gatos. Observá ejemplos, probá casos nuevos y descubrí una pista engañosa.</p><ul class="mission-list"><li><span>1</span>Explorá animales diferentes.</li><li><span>2</span>Resolvé seis casos nuevos.</li><li><span>3</span>Repará la trampa del fondo.</li></ul></div><div class="hero-art">${codi()}<div class="hero-animals">${dibujo(archivo[0], true)}${dibujo(archivo[1], true)}</div></div></div>${pie("A tu ritmo · Sin reloj ni puntaje. La misión lleva unos 6 a 8 minutos.", boton("empezar", "Empezar misión", "", "primary-yellow"))}`, enfocar);
  }
  function conteoVistos(tipo) { return archivo.filter(a => a.tipo === tipo && vistos.has(a.id)).length; }
  function archivoListo() { return conteoVistos("perro") >= 2 && conteoVistos("gato") >= 2; }
  function explorar(mantener = "") {
    estado = "archive"; ronda = 1;
    const elegido = archivo.find(a => a.id === seleccionado);
    const tarjetas = archivo.map((a, i) => boton("observar", `${dibujo(a, true)}<strong>${nombres[a.tipo]} · ${i + 1} <span aria-hidden="true">${vistos.has(a.id) ? "✓" : "＋"}</span></strong>`, a.id, "animal-card", `aria-pressed="${a.id === seleccionado}" aria-label="Explorar ejemplo ${i + 1}: ${nombres[a.tipo]} en ${a.fondo}. ${vistos.has(a.id) ? "Observado" : "Sin observar"}"`)).join("");
    const detalle = elegido
      ? `${dibujo(elegido)}<h3 id="detalle-titulo" tabindex="-1">Etiqueta confirmada: ${nombres[elegido.tipo]}</h3><p>${elegido.pista}</p><p class="muted">Fondo: ${elegido.fondo}. Mirá al animal, no solo el lugar.</p>${boton("volver-fichas", "Elegir otra ficha", "", "quiet narrow-only")}`
      : `${codi()}<h3 class="complete-title">Abrí una ficha para investigar</h3><p>Elegí al menos <strong>2 perros y 2 gatos</strong>. Podés explorar las ocho fichas.</p><p class="muted">Las etiquetas fueron confirmadas por una persona.</p>`;
    pintar(`${cabecera("El archivo de ejemplos", "Tocá una ficha para ampliarla. Compará cara, orejas, cuerpo y pelo.", `${vistos.size} de 8 observados`)}<div class="content gallery-layout"><div class="gallery">${tarjetas}</div><div class="detail" id="detalle-animal">${detalle}</div></div>${pie(`Explorá al menos 2 perros y 2 gatos. Ya viste: ${conteoVistos("perro")} perros y ${conteoVistos("gato")} gatos.`, boton("patrones", "Buscar patrones", "", "", archivoListo() ? "" : 'disabled aria-describedby="detalle-animal"'))}`, !mantener, mantener);
  }
  function cuestionario(final = false, mantener = "") {
    estado = final ? "quiz" : "pattern"; ronda = final ? 3 : 1;
    const preguntas = final ? preguntasFinales : preguntasPatron, q = preguntas[pregunta];
    const correcta = respuesta === q.correcta;
    const opciones = q.opciones.map((texto, i) => {
      const elegida = respuesta === i;
      return boton("contestar", `${texto}${elegida ? `<span class="choice-state">${correcta ? "✓ Coincide con lo observado" : "↻ Revisá la pista"}</span>` : ""}`, String(i), `choice ${elegida ? correcta ? "correct" : "retry" : ""}`, `aria-pressed="${elegida}"`);
    }).join("");
    const feedback = respuesta === null ? '<p class="note">Las pistas son orientaciones. No son reglas que se cumplan en todos los animales.</p>' : `<div class="feedback ${correcta ? "correct" : "retry"}"><strong>${correcta ? "✓ Bien observado" : "↻ Otra mirada"}</strong><p>${correcta ? q.bien : q.pista}</p></div>`;
    pintar(`${cabecera(q.titulo, q.texto, `${final ? "Cierre" : "Pista"} ${pregunta + 1} de ${preguntas.length}`)}<div class="content split"><div><p class="eyebrow">${final ? "CONECTÁ LO QUE PASÓ" : "COMPARAR AYUDA"}</p>${feedback}</div><div class="choices">${opciones}</div></div>${pie("Podés volver a elegir. No se descuentan puntos.", `${!final ? boton("volver-archivo", "Ver el archivo", "", "quiet") : ""}${boton("siguiente-pregunta", correcta ? final && pregunta === preguntas.length - 1 ? "Completar misión" : "Seguir" : "Elegí una explicación", "", "", correcta ? "" : "disabled")}`)}`, !mantener, mantener);
  }
  function progresoCasos() {
    return `<div class="case-dots" aria-label="Caso ${caso + 1} de ${casos.length}">${casos.map((a, i) => `<span class="${i < caso ? "done" : i === caso ? "current" : ""}" aria-hidden="true">${i < caso ? "✓" : i + 1}</span>`).join("")}</div>`;
  }
  function verCaso(mantener = "") {
    estado = "case"; ronda = 2;
    const a = casos[caso];
    pintar(`${cabecera("Nuevos casos para CODI", "Esta imagen no estaba en el archivo. Comparala con lo que observaste.", `Caso ${caso + 1} de 6`)}<div class="content split"><figure class="case-art">${dibujo(a)}<figcaption>Imagen nueva · La etiqueta aparece después de elegir.</figcaption></figure><div>${progresoCasos()}<h3>¿En qué grupo la pondrías?</h3><div class="choices case-choices">${boton("clasificar", "Perro", "perro", "choice")}${boton("clasificar", "Gato", "gato", "choice")}</div><div class="hint">${boton("pista", pistaAbierta ? "Ocultar pista" : "Ver una pista", "", "quiet", `aria-expanded="${pistaAbierta}" aria-controls="pista-caso"`)}<p id="pista-caso" ${pistaAbierta ? "" : "hidden"}>${a.pista}</p></div></div></div>${pie("No te guíes solo por el color, el tamaño o el lugar.", "")}`, !mantener, mantener);
  }
  function resultadoCaso(eleccion) {
    estado = "case-feedback";
    const a = casos[caso], acierto = eleccion === a.tipo;
    pintar(`${cabecera(acierto ? "✓ Buena observación" : "↻ Este caso invita a comparar", "La etiqueta confirmada nos ayuda a revisar la elección.", `Caso ${caso + 1} de 6`)}<div class="content split"><figure class="case-art">${dibujo(a)}<figcaption>Etiqueta confirmada: <strong>${nombres[a.tipo]}</strong></figcaption></figure><div><div class="feedback ${acierto ? "correct" : "retry"}"><strong>Elegiste: ${nombres[eleccion]}. Etiqueta: ${nombres[a.tipo]}.</strong><p>${a.pista}</p></div><p class="muted">${acierto ? "Comparar varias pistas ayuda. Ninguna vale para todos los perros o gatos." : "No pasa nada: observar y revisar también es parte de investigar."}</p></div></div>${pie("Esta devolución está programada; CODI no está analizando la imagen.", boton("reintentar-caso", "Volver a observar", "", "quiet") + boton("siguiente-caso", caso === casos.length - 1 ? "Terminar ronda" : "Siguiente caso"))}`);
  }
  function finCasos() {
    estado = "round2done";
    pintar(`${cabecera("✓ Seis casos investigados", "No hacía falta acertar todo: la misión era observar, comparar y revisar.")}<div class="content"><div class="round-badges"><div><strong>Distintos aspectos</strong><p>Colores y tamaños no deciden la etiqueta.</p></div><div><strong>Pistas combinadas</strong><p>Una oreja sola puede engañar.</p></div><div><strong>Ejemplos nuevos</strong><p>Probar casos diferentes ayuda a encontrar errores.</p></div></div><p class="note" style="margin-top:18px">Pero hay una trampa escondida en el archivo inicial… ¿Qué pasaría si CODI se fijara demasiado en el fondo?</p></div>${pie("Ronda 2 completada. Falta investigar cómo pueden engañar los datos.", boton("auditar", "Investigar la trampa"))}`);
  }
  function contar(datos, fondo) {
    return { perro: datos.filter(a => a.fondo === fondo && a.tipo === "perro").length, gato: datos.filter(a => a.fondo === fondo && a.tipo === "gato").length };
  }
  function predecirFondo(datos, fondo) {
    const n = contar(datos, fondo);
    return n.perro === n.gato ? null : n.perro > n.gato ? "perro" : "gato";
  }
  function evidencia(datos) {
    return `<div class="evidence">${["parque", "casa"].map(fondo => { const n = contar(datos, fondo); return `<div class="evidence-row"><strong>${fondo === "parque" ? "En el parque" : "En casa"}</strong><div class="mini-tally"><span>${n.perro} ${n.perro === 1 ? "perro" : "perros"}</span><span>${n.gato} ${n.gato === 1 ? "gato" : "gatos"}</span></div></div>`; }).join("")}</div>`;
  }
  function auditar(mantener = "") {
    estado = "audit"; ronda = 3;
    pintar(`${cabecera("La trampa del fondo", "El archivo tiene animales distintos, pero los fondos no están equilibrados.", "8 ejemplos iniciales")}<div class="content split"><div>${evidencia(archivo)}<p class="muted">Son las mismas ocho fichas de la primera ronda.</p></div><div><h3>¿Qué asociación podría engañar a CODI?</h3><div class="choices">${boton("asociacion", "Parque = perro; casa = gato.", "fondo", "choice")}${boton("asociacion", "Todos los animales se ven iguales.", "iguales", "choice")}</div>${respuesta === "iguales" ? '<p class="feedback retry" style="margin-top:12px">↻ Hay animales distintos. Compará cuántos perros y gatos aparecen en cada lugar.</p>' : '<p class="note" style="margin-top:12px">La etiqueta dice qué animal es. El fondo solo dice dónde aparece.</p>'}</div></div>${pie("Un patrón puede ser frecuente y, aun así, ser una mala pista.", boton("consultar-archivo", "Consultar archivo", "", "quiet"))}`, !mantener, mantener);
  }
  function probarTrampa() {
    estado = "trap";
    const a = trampas[trampa], prediccion = predecirFondo(archivo, a.fondo), n = contar(archivo, a.fondo);
    pintar(`${cabecera("Una pista engañosa en acción", "Para mostrar el problema, esta regla usa SOLO el fondo. Es una mala regla a propósito.", `Prueba ${trampa + 1} de 2`)}<div class="content split"><figure class="case-art">${dibujo(a)}<figcaption>Una imagen que ya revisaste · Fondo: ${a.fondo}</figcaption></figure><div><div class="prediction"><p>Predicción simulada de CODI</p><strong>${nombres[prediccion]}</strong><p>Pista usada: ${a.fondo}. En ese fondo había ${n.perro} ${n.perro === 1 ? "perro" : "perros"} y ${n.gato} ${n.gato === 1 ? "gato" : "gatos"}.</p></div><h3>¿Qué etiqueta confirmaste para este animal?</h3><div class="choices case-choices">${boton("revisar-trampa", "Perro", "perro", "choice")}${boton("revisar-trampa", "Gato", "gato", "choice")}</div></div></div>${pie("Una predicción es una respuesta posible. Puede estar equivocada.", "")}`);
  }
  function resultadoTrampa(eleccion) {
    estado = "trap-feedback";
    const a = trampas[trampa], prediccion = predecirFondo(archivo, a.fondo);
    pintar(`${cabecera("¡El fondo no cambia al animal!", eleccion === a.tipo ? "✓ Detectaste el error de la predicción." : "↻ La etiqueta confirmada permite corregir esta confusión.", `Prueba ${trampa + 1} de 2`)}<div class="content split"><figure class="case-art">${dibujo(a)}<figcaption>Etiqueta confirmada: <strong>${nombres[a.tipo]}</strong></figcaption></figure><div><div class="comparison"><div><h3>CODI usó el fondo</h3><strong>× ${nombres[prediccion]}</strong><p>Predicción equivocada.</p></div><div><h3>Etiqueta confirmada</h3><strong>✓ ${nombres[a.tipo]}</strong><p>Elegiste: ${nombres[eleccion]}.</p></div></div><p>${a.pista}</p><p class="note">El problema está en usar una asociación engañosa del archivo, no en el animal.</p></div></div>${pie("Los datos pueden contener pistas que no sirven para la tarea.", boton("siguiente-trampa", trampa === 0 ? "Revisar otro caso" : "Mejorar el archivo"))}`);
  }
  function seleccionarEjemplo(mantener = "") {
    estado = "pick";
    const cards = sobres[sobre].map(a => boton("sumar", `${dibujo(a, true)}<strong>${nombres[a.tipo]} en ${a.fondo}</strong><span class="card-state">Etiqueta confirmada · Elegir</span>`, a.id, "animal-card")).join("");
    const falta = sobre % 2 === 0 ? "perros en casa" : "gatos en el parque";
    pintar(`${cabecera("Más variedad, mejores comparaciones", `En este sobre, buscá un ejemplo del grupo menos representado: ${falta}.`, `Sobre ${sobre + 1} de 4`)}<div class="content"><div class="pick-grid">${cards}</div><div class="feedback ${respuesta ? "retry" : ""}" style="margin-top:14px"><strong>${respuesta ? "↻ Ese ejemplo repite la asociación" : "＋ Elegí un ejemplo para agregar"}</strong><p>${respuesta ? `Ya hay varios así. Buscá ${falta}, para mostrar otra combinación de animal y lugar.` : `El archivo tiene ${archivo.length + agregados.length} ejemplos. Cada ficha elegida tiene su etiqueta confirmada.`}</p></div></div>${pie("Más copias de lo mismo no aportan la variedad que falta.", boton("consultar-datos", "Ver cómo va el archivo", "", "quiet"))}`, !mantener, mantener);
  }
  function ejemploSumado(a) {
    estado = "pick-feedback";
    pintar(`${cabecera("✓ Un ejemplo que aporta variedad", "La etiqueta ya estaba confirmada por una persona.", `${archivo.length + agregados.length} ejemplos`)}<div class="content split"><figure class="case-art">${dibujo(a)}<figcaption>Agregado: <strong>${nombres[a.tipo]} en ${a.fondo}</strong></figcaption></figure><div>${evidencia([...archivo, ...agregados])}<p class="note">${a.tipo === "perro" ? "Ahora hay otro perro en casa. Estar adentro no significa ser gato." : "Ahora hay otro gato en el parque. Estar afuera no significa ser perro."}</p></div></div>${pie("El conjunto cambia con cada ejemplo. La regla sigue siendo la misma.", boton("siguiente-sobre", sobre === 3 ? "Volver a probar" : "Abrir otro sobre"))}`);
  }
  function comparar() {
    estado = "compare";
    const a = trampas[comparacion], anterior = predecirFondo(archivo, a.fondo);
    const actual = predecirFondo([...archivo, ...agregados], a.fondo), n = contar([...archivo, ...agregados], a.fondo);
    pintar(`${cabecera("Misma imagen, datos más variados", "Probamos otra vez la regla que cuenta etiquetas según el fondo.", `Comparación ${comparacion + 1} de 2`)}<div class="content split"><figure class="case-art">${dibujo(a)}<figcaption>Etiqueta confirmada: ${nombres[a.tipo]} · Fondo: ${a.fondo}</figcaption></figure><div><div class="comparison"><div><h3>ANTES · 8 ejemplos</h3><strong>× ${nombres[anterior]}</strong><p>El fondo favorecía una etiqueta equivocada.</p></div><div><h3>AHORA · 12 ejemplos</h3><strong>${actual === null ? "¿? El fondo no alcanza" : nombres[actual]}</strong><p>${n.perro} perros y ${n.gato} gatos en ${a.fondo}: empate.</p></div></div><p>CODI ya no elige una etiqueta solo por ese fondo. <strong>Necesita otras pistas o una revisión.</strong></p><p class="muted">Sumar variedad ayudó a evitar esa respuesta equivocada. No garantiza acertar en todos los casos.</p></div></div>${pie("No cambió la regla: cambiaron los ejemplos que consulta.", boton("siguiente-comparacion", comparacion === 0 ? "Comparar el otro caso" : "Resolver el cierre"))}`);
  }
  function terminar() {
    estado = "done";
    pintar(`${cabecera("¡Misión cumplida, Patrulla Patitas!", "La insignia reconoce que observaste, comparaste y revisaste. No depende de contar aciertos.")}<div class="content split"><div><div class="medal"><span class="star" aria-hidden="true">✦</span><strong>Detective de patrones</strong></div><p style="text-align:center"><strong>Archivo explorado · 6 casos revisados<br>4 ejemplos nuevos agregados</strong></p></div><div><h3>Lo que representamos con CODI</h3><ul class="recap"><li>Recibió ejemplos con etiquetas.</li><li>Representamos cómo se encuentran pistas o patrones que se repiten.</li><li>Usó un patrón para hacer predicciones sobre casos nuevos.</li><li>Puede equivocarse si los ejemplos son pocos, repetidos o poco variados.</li><li><strong>CODI no piensa ni siente como una persona.</strong></li></ul><p class="note">Esta es una simulación: CODI no analiza fotos reales; el juego nos ayuda a representar cómo una IA puede aprender patrones de ejemplos.</p></div></div>${pie("Una IA real puede combinar muchos patrones de formas más complejas. También puede equivocarse.", boton("jugar-otra-vez", "Volver a jugar", "", "primary-yellow"))}`);
  }
  function abrirDialogo(modo) {
    modoDialogo = modo;
    focoAnterior = document.activeElement;
    let contenido;
    if (modo === "reiniciar") {
      contenido = '<h2 id="dialogo-titulo">¿Volver al comienzo?</h2><p>El archivo y las rondas vuelven a su estado inicial.</p><div class="inline-buttons">' + boton("cerrar-dialogo", "Seguir jugando", "", "quiet", "autofocus") + boton("confirmar-reinicio", "Sí, reiniciar") + '</div>';
    } else if (modo === "datos") {
      contenido = `<h2 id="dialogo-titulo">Así va el archivo</h2><p>${archivo.length + agregados.length} ejemplos con etiquetas confirmadas.</p>${evidencia([...archivo, ...agregados])}<ul class="selected-list">${agregados.map(a => `<li>＋ ${nombres[a.tipo]} en ${a.fondo}</li>`).join("")}</ul><div class="inline-buttons">${boton("cerrar-dialogo", "Volver al sobre", "", "", "autofocus")}</div>`;
    } else if (modo === "archivo") {
      contenido = `<h2 id="dialogo-titulo">Las ocho fichas iniciales</h2><div class="gallery">${archivo.map(a => `<div class="animal-card">${dibujo(a)}<strong>${nombres[a.tipo]} · ${a.fondo}</strong></div>`).join("")}</div><div class="inline-buttons">${boton("cerrar-dialogo", "Volver a investigar", "", "", "autofocus")}</div>`;
    } else {
      contenido = '<h2 id="dialogo-titulo">Cómo investigar con CODI</h2><ul><li>Tocá o hacé clic en los botones. Con teclado, usá Tab y Enter o Espacio.</li><li>Leé las pistas después de elegir. Podés equivocarte, revisar y seguir.</li><li>No hay reloj, sonidos ni puntaje. Avanzás a tu ritmo.</li></ul><p><strong>Esta es una simulación programada, no un modelo real de IA.</strong> CODI no analiza fotos reales; representa cómo una IA puede aprender patrones de ejemplos.</p><p>Las etiquetas y pistas están escritas en el juego. En la trampa del fondo, una regla cuenta ejemplos y predice la etiqueta más frecuente; si empatan, no decide.</p><p>Una IA real puede combinar muchos patrones. No piensa ni siente como una persona.</p><div class="inline-buttons">' + boton("cerrar-dialogo", "Volver al juego", "", "", "autofocus") + '</div>';
    }
    $("dialogo-contenido").innerHTML = contenido;
    dialogo.showModal();
  }
  function cerrarDialogo(restaurar = true) {
    dialogo.close(); modoDialogo = null;
    if (restaurar && focoAnterior && focoAnterior.isConnected) focoAnterior.focus();
  }
  pantalla.addEventListener("click", evento => {
    const control = evento.target.closest("button[data-accion]");
    if (!control || control.disabled) return;
    const { accion, valor } = control.dataset;
    const mantener = `button[data-accion="${accion}"][data-valor="${valor}"]`;
    if (accion === "empezar" && estado === "welcome") explorar();
    else if (accion === "observar" && estado === "archive") {
      const a = archivo.find(item => item.id === valor);
      if (!a) return;
      seleccionado = valor; vistos.add(valor); explorar(mantener);
      if (window.matchMedia("(max-width: 760px)").matches) $("detalle-titulo").focus();
      anunciar(`Etiqueta confirmada: ${nombres[a.tipo]}. ${a.pista} Observados: ${conteoVistos("perro")} perros y ${conteoVistos("gato")} gatos.`);
    } else if (accion === "volver-fichas" && estado === "archive") {
      pantalla.querySelector(`button[data-accion="observar"][data-valor="${seleccionado}"]`).focus();
    } else if (accion === "patrones" && estado === "archive" && archivoListo()) { pregunta = 0; respuesta = null; cuestionario(); }
    else if (accion === "volver-archivo" && estado === "pattern") explorar();
    else if (accion === "contestar" && ["pattern", "quiz"].includes(estado)) {
      const final = estado === "quiz", q = (final ? preguntasFinales : preguntasPatron)[pregunta];
      const indice = Number(valor);
      if (!Number.isInteger(indice) || indice < 0 || indice >= q.opciones.length) return;
      respuesta = indice; cuestionario(final, mantener);
      anunciar(respuesta === q.correcta ? q.bien : q.pista);
    } else if (accion === "siguiente-pregunta" && ["pattern", "quiz"].includes(estado)) {
      const final = estado === "quiz", preguntas = final ? preguntasFinales : preguntasPatron;
      if (respuesta !== preguntas[pregunta].correcta) return;
      pregunta++; respuesta = null;
      if (pregunta < preguntas.length) cuestionario(final);
      else if (final) terminar();
      else { caso = 0; verCaso(); }
    } else if (accion === "pista" && estado === "case") { pistaAbierta = !pistaAbierta; verCaso(mantener); if (pistaAbierta) anunciar(casos[caso].pista); }
    else if (accion === "clasificar" && estado === "case" && ["perro", "gato"].includes(valor)) resultadoCaso(valor);
    else if (accion === "reintentar-caso" && estado === "case-feedback") { pistaAbierta = false; verCaso(); }
    else if (accion === "siguiente-caso" && estado === "case-feedback") { caso++; pistaAbierta = false; if (caso < casos.length) verCaso(); else finCasos(); }
    else if (accion === "auditar" && estado === "round2done") { respuesta = null; auditar(); }
    else if (accion === "asociacion" && estado === "audit") {
      if (valor === "fondo") { trampa = 0; probarTrampa(); }
      else { respuesta = "iguales"; auditar(mantener); anunciar("Hay animales distintos. Compará cuántos perros y gatos aparecen en cada lugar."); }
    } else if (accion === "consultar-archivo" && estado === "audit") abrirDialogo("archivo");
    else if (accion === "revisar-trampa" && estado === "trap" && ["perro", "gato"].includes(valor)) resultadoTrampa(valor);
    else if (accion === "siguiente-trampa" && estado === "trap-feedback") {
      trampa++; if (trampa < trampas.length) probarTrampa(); else { sobre = 0; respuesta = null; seleccionarEjemplo(); }
    } else if (accion === "consultar-datos" && estado === "pick") abrirDialogo("datos");
    else if (accion === "sumar" && estado === "pick") {
      if (valor === nuevos[sobre].id) {
        const a = nuevos[sobre];
        if (!agregados.some(item => item.id === a.id)) agregados.push(a);
        ejemploSumado(a);
      } else { respuesta = valor; seleccionarEjemplo(mantener); anunciar(`Ese ejemplo repite la asociación. Buscá ${sobre % 2 === 0 ? "perros en casa" : "gatos en el parque"}.`); }
    } else if (accion === "siguiente-sobre" && estado === "pick-feedback") {
      sobre++; respuesta = null; if (sobre < sobres.length) seleccionarEjemplo(); else { comparacion = 0; comparar(); }
    } else if (accion === "siguiente-comparacion" && estado === "compare") {
      comparacion++; if (comparacion < trampas.length) comparar(); else { pregunta = 0; respuesta = null; cuestionario(true); }
    } else if (accion === "jugar-otra-vez" && estado === "done") inicio();
  });
  $("ayuda").addEventListener("click", () => abrirDialogo("ayuda"));
  $("reiniciar").addEventListener("click", () => abrirDialogo("reiniciar"));
  $("dialogo-contenido").addEventListener("click", evento => {
    const control = evento.target.closest("button[data-accion]");
    if (!control) return;
    if (control.dataset.accion === "cerrar-dialogo") cerrarDialogo();
    else if (control.dataset.accion === "confirmar-reinicio" && modoDialogo === "reiniciar") { cerrarDialogo(false); inicio(); }
  });
  dialogo.addEventListener("cancel", evento => { evento.preventDefault(); cerrarDialogo(); });
  inicio(false);
})();
