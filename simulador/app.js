/* ============================================================
   Simulador de Exámenes
   Lógica: selección de ciclo → curso → examen y modo, examen y
   práctica, cronómetro, corrección sobre 20 y repaso.
   Todo corre en el navegador.

   CÓMO AÑADIR EXÁMENES
   --------------------
   Cada curso de cada ciclo es un archivo en datos/, con nombre
   <ciclo>-<curso>.js (p. ej. datos/2026-2-redes.js), que hace:

     (window.BANCO = window.BANCO || []).push({
       ciclo: "2026-2",
       curso: { id: "redes", nombre: "Redes y Comunicaciones" },
       examenes: [
         { id: "pc1", nombre: "Práctica Calificada 1", abrev: "PC1",
           desc: "Temas del examen…", preguntas: [ … ] }
       ]
     });

   y se carga con un <script src="datos/…"> en index.html, antes
   de app.js. Ciclos y cursos aparecen solos en los selectores
   (el ciclo más reciente primero). Para añadir otro examen a un
   curso ya subido, se agrega a su arreglo examenes.

   Formato de pregunta:
     t: "o"  opción múltiple: q, op[], c (índice correcto), e
     t: "c"  coincidencia: q, p[[izq, der], …] (pares correctos), e
     t: "r"  completar: q, r[] (respuestas aceptadas, se comparan
             sin espacios ni mayúsculas; la 1.ª es la que se muestra),
             ej (ejemplo de formato, opcional), e
     t: "d"  desarrollo (ensayo): q, m (respuesta modelo, admite \n).
             No suma a la nota: se compara con la respuesta modelo.
     cod     (opcional, cualquier tipo) código que acompaña al enunciado
   La nota es proporcional sobre 20 sobre las preguntas que puntúan.
   ============================================================ */
(function () {
  "use strict";

  // ---- Índice: ciclos (más reciente primero) → cursos → exámenes ----
  var CICLOS = [];
  (window.BANCO || []).forEach(function (b) {
    var ciclo = CICLOS.filter(function (c) { return c.id === b.ciclo; })[0];
    if (!ciclo) { ciclo = { id: b.ciclo, nombre: b.ciclo, cursos: [] }; CICLOS.push(ciclo); }
    ciclo.cursos.push({ id: b.curso.id, nombre: b.curso.nombre, examenes: b.examenes });
  });
  CICLOS.sort(function (a, b) { return a.id < b.id ? 1 : (a.id > b.id ? -1 : 0); });
  CICLOS.forEach(function (c) {
    c.cursos.sort(function (a, b) { return a.nombre.localeCompare(b.nombre, "es"); });
  });
  var NOTA_MAX = 20;
  var PUNTO = 1;                   // valor de cada pregunta: NOTA_MAX / nº de preguntas (se fija al iniciar)
  var NOTA_APROB = 13;            // nota mínima aprobatoria
  var LS_KEY = "sim-examenes:mejores";

  // ---- Estado de la sesión actual ----
  var S = {
    ciclo: null,
    curso: null,
    examen: null,      // objeto examen o {aleatorio:true}
    modo: "examen",    // "examen" | "practica"
    conTimer: false,
    minutos: 40,
    preguntas: [],     // preguntas preparadas (barajadas)
    idx: 0,
    inicio: 0,
    finMs: 0,
    timerId: null,
    terminado: false
  };

  // ---- Utilidades ----
  function $(sel, raiz) { return (raiz || document).querySelector(sel); }
  function crear(tag, cls, html) {
    var el = document.createElement(tag);
    if (cls) el.className = cls;
    if (html != null) el.innerHTML = html;
    return el;
  }
  function esc(t) {
    return String(t).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function barajar(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function puntua(p) { return p.t !== "d"; }
  function contar(lista) {
    var d = lista.filter(function (p) { return p.t === "d"; }).length;
    return (lista.length - d) + " preguntas" + (d ? " + " + d + " de desarrollo" : "");
  }

  function fmtTiempo(ms) {
    var s = Math.max(0, Math.round(ms / 1000));
    var m = Math.floor(s / 60);
    s = s % 60;
    return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
  }

  // ---- Mejores notas (localStorage) ----
  function leerMejores() {
    try { return JSON.parse(localStorage.getItem(LS_KEY)) || {}; }
    catch (e) { return {}; }
  }
  function migrarMejores() {
    // Notas guardadas por el antiguo simulador de Fundamentos (clave "2025-2/pc1")
    try {
      var viejo = JSON.parse(localStorage.getItem("sim-fund-cibersec:mejores"));
      if (!viejo) return;
      var m = leerMejores();
      Object.keys(viejo).forEach(function (k) {
        var partes = k.split("/");
        var nueva = partes[0] + "/fundamentos-ciberseguridad/" + partes[1];
        if (m[nueva] == null || viejo[k] > m[nueva]) m[nueva] = viejo[k];
      });
      localStorage.setItem(LS_KEY, JSON.stringify(m));
      localStorage.removeItem("sim-fund-cibersec:mejores");
    } catch (e) {}
  }
  function claveMejor(examenId) { return S.ciclo.id + "/" + S.curso.id + "/" + examenId; }
  function guardarMejor(examenId, nota) {
    var m = leerMejores();
    var k = claveMejor(examenId);
    if (m[k] == null || nota > m[k]) { m[k] = nota; }
    try { localStorage.setItem(LS_KEY, JSON.stringify(m)); } catch (e) {}
  }

  // ============================================================
  //  PANTALLA DE INICIO
  // ============================================================
  function renderInicio() {
    detenerTimer();
    S.terminado = false;
    var cont = $("#pantalla-inicio");
    var quiz = $("#pantalla-quiz");
    var res = $("#pantalla-resultado");
    quiz.hidden = true; res.hidden = true; cont.hidden = false;

    // Selector de ciclo
    var selCiclo = $("#sel-ciclo");
    selCiclo.innerHTML = "";
    CICLOS.forEach(function (c) {
      var o = crear("option"); o.value = c.id; o.textContent = c.nombre;
      selCiclo.appendChild(o);
    });
    if (!S.ciclo) S.ciclo = CICLOS[0];
    selCiclo.value = S.ciclo.id;

    pintarCursos();
    // Modo
    document.querySelectorAll('input[name="modo"]').forEach(function (r) {
      r.checked = (r.value === S.modo);
    });
    // Timer
    $("#chk-timer").checked = S.conTimer;
    $("#num-min").value = S.minutos;
    $("#min-wrap").hidden = !S.conTimer;
    actualizarBotonIniciar();
  }

  function pintarCursos() {
    S.ciclo = CICLOS.filter(function (c) { return c.id === $("#sel-ciclo").value; })[0] || CICLOS[0];
    var selCurso = $("#sel-curso");
    selCurso.innerHTML = "";
    S.ciclo.cursos.forEach(function (c) {
      var o = crear("option"); o.value = c.id; o.textContent = c.nombre;
      selCurso.appendChild(o);
    });
    var previo = S.curso && S.ciclo.cursos.filter(function (c) { return c.id === S.curso.id; })[0];
    selCurso.value = (previo || S.ciclo.cursos[0]).id;
    pintarExamenes();
  }

  function actualizarUrl() {
    if (!window.history || !history.replaceState) return;
    history.replaceState(null, "", "?ciclo=" + encodeURIComponent(S.ciclo.id) + "&curso=" + encodeURIComponent(S.curso.id));
  }

  function pintarExamenes() {
    var cont = $("#lista-examenes");
    cont.innerHTML = "";
    var mejores = leerMejores();
    S.curso = S.ciclo.cursos.filter(function (c) { return c.id === $("#sel-curso").value; })[0] || S.ciclo.cursos[0];
    actualizarUrl();

    S.curso.examenes.forEach(function (ex) {
      var mejor = mejores[claveMejor(ex.id)];
      var card = crear("button", "ex-card");
      card.type = "button";
      card.dataset.id = ex.id;
      card.innerHTML =
        '<span class="ex-abrev">' + esc(ex.abrev) + '</span>' +
        '<span class="ex-nombre">' + esc(ex.nombre) + '</span>' +
        '<span class="ex-desc">' + esc(ex.desc) + '</span>' +
        '<span class="ex-meta">' + contar(ex.preguntas) +
          (mejor != null ? ' · <span class="ex-mejor">mejor: ' + mejor.toFixed(2) + '/20</span>' : '') +
        '</span>';
      card.addEventListener("click", function () { seleccionarExamen(ex, card); });
      cont.appendChild(card);
    });

    // Tarjeta Aleatorio (solo si el curso tiene más de un examen)
    if (S.curso.examenes.length < 2) return;
    var total = S.curso.examenes.reduce(function (n, e) { return n + e.preguntas.filter(puntua).length; }, 0);
    var card = crear("button", "ex-card ex-card-aleatorio");
    card.type = "button";
    card.dataset.id = "__aleatorio__";
    card.innerHTML =
      '<span class="ex-abrev">MIX</span>' +
      '<span class="ex-nombre">Aleatorio</span>' +
      '<span class="ex-desc">Mezcla preguntas de los ' + S.curso.examenes.length + ' exámenes del curso. Ideal para repasar todo.</span>' +
      '<span class="ex-meta">' + Math.min(40, total) + ' preguntas al azar · de ' + total + '</span>';
    card.addEventListener("click", function () {
      seleccionarExamen({ aleatorio: true, id: "__aleatorio__", nombre: "Aleatorio", abrev: "MIX" }, card);
    });
    cont.appendChild(card);
  }

  function seleccionarExamen(ex, card) {
    S.examen = ex;
    document.querySelectorAll(".ex-card").forEach(function (c) { c.classList.remove("sel"); });
    card.classList.add("sel");
    actualizarBotonIniciar();
  }

  function actualizarBotonIniciar() {
    $("#btn-iniciar").disabled = !S.examen;
  }

  // ============================================================
  //  PREPARAR PREGUNTAS
  // ============================================================
  function prepararPregunta(p) {
    // Clona y baraja opciones / columna derecha, guardando la correcta
    if (p.t === "o") {
      var opciones = p.op.map(function (txt, i) { return { txt: txt, ok: i === p.c }; });
      opciones = barajar(opciones);
      return { t: "o", q: p.q, e: p.e, cod: p.cod, opciones: opciones, correctaOk: opciones.map(function (o) { return o.ok; }), resp: null };
    } else if (p.t === "r") {
      return { t: "r", q: p.q, e: p.e, cod: p.cod, ej: p.ej, r: p.r, resp: "" };
    } else if (p.t === "d") {
      return { t: "d", q: p.q, e: p.e, cod: p.cod, m: p.m, resp: "" };
    } else {
      // coincidencia
      var izq = p.p.map(function (par) { return { izq: par[0], der: par[1] }; });
      var derechas = barajar(p.p.map(function (par) { return par[1]; }));
      return { t: "c", q: p.q, e: p.e, cod: p.cod, izq: izq, derechas: derechas, resp: izq.map(function () { return ""; }) };
    }
  }

  function construirPreguntas() {
    var base;
    if (S.examen.aleatorio) {
      var todas = [];
      S.curso.examenes.forEach(function (ex) {
        ex.preguntas.forEach(function (p) { if (puntua(p)) todas.push(p); });
      });
      base = barajar(todas).slice(0, 40);
    } else {
      base = barajar(S.examen.preguntas.slice());
    }
    // Las de desarrollo van al final, como en el examen original
    base = base.filter(puntua).concat(base.filter(function (p) { return !puntua(p); }));
    S.preguntas = base.map(prepararPregunta);
    PUNTO = NOTA_MAX / Math.max(1, S.preguntas.filter(puntua).length);
  }

  // ============================================================
  //  INICIAR
  // ============================================================
  function iniciar() {
    if (!S.examen) return;
    S.modo = (document.querySelector('input[name="modo"]:checked') || {}).value || "examen";
    S.conTimer = $("#chk-timer").checked;
    S.minutos = Math.max(1, Math.min(180, parseInt($("#num-min").value, 10) || 40));
    construirPreguntas();
    S.idx = 0;
    S.terminado = false;
    S.inicio = Date.now();

    $("#pantalla-inicio").hidden = true;
    $("#pantalla-resultado").hidden = true;
    $("#pantalla-quiz").hidden = false;

    // Título
    var nombre = S.examen.aleatorio ? "Aleatorio" : S.examen.nombre;
    $("#quiz-titulo").textContent = nombre + " · " + S.curso.nombre + " · " + S.ciclo.nombre;
    $("#quiz-modo").textContent = S.modo === "practica" ? "MODO PRÁCTICA" : "MODO EXAMEN";

    // Timer
    if (S.conTimer) {
      S.finMs = S.inicio + S.minutos * 60000;
      $("#quiz-timer").hidden = false;
      arrancarTimer();
    } else {
      $("#quiz-timer").hidden = true;
    }

    pintarPaleta();
    pintarPregunta();
    window.scrollTo(0, 0);
  }

  function arrancarTimer() {
    detenerTimer();
    S.timerId = setInterval(function () {
      var rest = S.finMs - Date.now();
      $("#quiz-timer").textContent = "⏱ " + fmtTiempo(rest);
      $("#quiz-timer").classList.toggle("urgente", rest < 60000);
      if (rest <= 0) { detenerTimer(); finalizar(true); }
    }, 500);
    $("#quiz-timer").textContent = "⏱ " + fmtTiempo(S.finMs - Date.now());
  }
  function detenerTimer() { if (S.timerId) { clearInterval(S.timerId); S.timerId = null; } }

  // ============================================================
  //  PALETA DE PREGUNTAS
  // ============================================================
  function pintarPaleta() {
    var pal = $("#quiz-paleta");
    pal.innerHTML = "";
    S.preguntas.forEach(function (p, i) {
      var b = crear("button", "pal-btn");
      b.type = "button";
      b.textContent = (i + 1);
      b.addEventListener("click", function () { S.idx = i; pintarPregunta(); });
      pal.appendChild(b);
    });
  }
  function respondida(p) {
    if (p.t === "o") return p.resp != null;
    if (p.t === "r" || p.t === "d") return p.resp.trim() !== "";
    return p.resp.some(function (r) { return r !== ""; });
  }
  function actualizarPaleta() {
    var botones = $("#quiz-paleta").children;
    for (var i = 0; i < botones.length; i++) {
      var b = botones[i];
      b.classList.toggle("actual", i === S.idx);
      b.classList.toggle("ok", respondida(S.preguntas[i]));
    }
  }

  // ============================================================
  //  PINTAR UNA PREGUNTA
  // ============================================================
  function pintarPregunta() {
    var p = S.preguntas[S.idx];
    var n = S.preguntas.length;
    $("#quiz-contador").textContent = "Pregunta " + (S.idx + 1) + " / " + n;
    $("#quiz-progreso-barra").style.width = ((S.idx) / n * 100) + "%";

    var cont = $("#quiz-pregunta");
    cont.innerHTML = "";

    var TIPOS = {
      o: ["q-badge-op", "OPCIÓN MÚLTIPLE"],
      c: ["q-badge-co", "COINCIDENCIA"],
      r: ["q-badge-re", "COMPLETAR EL ESPACIO EN BLANCO"],
      d: ["q-badge-de", "DESARROLLO · NO PUNTÚA"]
    };
    var badge = crear("span", "q-badge " + TIPOS[p.t][0], TIPOS[p.t][1]);
    cont.appendChild(badge);

    var enun = crear("h2", "q-enun", esc(p.q));
    cont.appendChild(enun);
    if (p.cod) cont.appendChild(crear("pre", "q-code", esc(p.cod)));

    if (p.t === "o") pintarOpcion(p, cont);
    else if (p.t === "r") pintarRespuesta(p, cont);
    else if (p.t === "d") pintarDesarrollo(p, cont);
    else pintarCoincidencia(p, cont);

    // Modo práctica: botón comprobar + feedback
    if (S.modo === "practica") {
      var fb = crear("div", "q-feedback");
      fb.id = "q-feedback";
      cont.appendChild(fb);
      if (p._comprobada) {
        mostrarFeedbackPractica(p, fb, cont);
      } else {
        var btn = crear("button", "btn btn-principal q-comprobar", p.t === "d" ? "Ver respuesta modelo" : "Comprobar");
        btn.type = "button";
        btn.addEventListener("click", function () {
          p._comprobada = true;
          pintarPregunta();
        });
        fb.appendChild(btn);
      }
    }

    // Navegación
    $("#btn-ant").disabled = (S.idx === 0);
    var ultimo = (S.idx === n - 1);
    $("#btn-sig").textContent = ultimo ? "Finalizar" : "Siguiente →";
    $("#btn-sig").classList.toggle("btn-principal", ultimo);

    actualizarPaleta();
    window.scrollTo(0, 0);
  }

  function pintarOpcion(p, cont) {
    var lista = crear("div", "q-opciones");
    p.opciones.forEach(function (o, i) {
      var id = "op-" + S.idx + "-" + i;
      var fila = crear("label", "q-op");
      fila.setAttribute("for", id);
      fila.innerHTML =
        '<input type="radio" name="op-' + S.idx + '" id="' + id + '" value="' + i + '">' +
        '<span class="q-op-letra">' + String.fromCharCode(65 + i) + '</span>' +
        '<span class="q-op-txt">' + esc(o.txt) + '</span>';
      var input = fila.querySelector("input");
      input.checked = (p.resp === i);
      if (S.modo === "practica" && p._comprobada) {
        input.disabled = true;
        if (o.ok) fila.classList.add("correcta");
        else if (p.resp === i) fila.classList.add("incorrecta");
      }
      input.addEventListener("change", function () {
        p.resp = i;
        actualizarPaleta();
      });
      lista.appendChild(fila);
    });
    cont.appendChild(lista);
  }

  function pintarRespuesta(p, cont) {
    var caja = crear("div", "q-resp");
    var id = "resp-" + S.idx;
    caja.innerHTML =
      '<label class="q-resp-label" for="' + id + '">Tu respuesta</label>' +
      '<input type="text" class="q-resp-input" id="' + id + '" autocomplete="off" spellcheck="false">' +
      (p.ej ? '<p class="q-resp-ej">' + esc(p.ej) + '</p>' : '');
    var input = caja.querySelector("input");
    input.value = p.resp;
    if (S.modo === "practica" && p._comprobada) {
      input.disabled = true;
      var bien = puntuarPregunta(p) > 0;
      caja.classList.add(bien ? "correcta" : "incorrecta");
      if (!bien) caja.appendChild(crear("div", "q-co-correcta", "✓ " + esc(p.r[0])));
    }
    input.addEventListener("input", function () {
      p.resp = input.value;
      actualizarPaleta();
    });
    cont.appendChild(caja);
  }

  function pintarDesarrollo(p, cont) {
    var caja = crear("div", "q-resp q-des");
    var id = "des-" + S.idx;
    caja.innerHTML =
      '<label class="q-resp-label" for="' + id + '">Tu respuesta</label>' +
      '<textarea class="q-des-input" id="' + id + '" rows="9" spellcheck="true"></textarea>' +
      '<p class="q-resp-ej">Pregunta de desarrollo: no suma a la nota. ' +
        (S.modo === "practica" ? 'Escribe tu respuesta y compárala con la respuesta modelo.' : 'Al final verás la respuesta modelo para compararla.') + '</p>';
    var input = caja.querySelector("textarea");
    input.value = p.resp;
    if (S.modo === "practica" && p._comprobada) input.readOnly = true;
    input.addEventListener("input", function () {
      p.resp = input.value;
      actualizarPaleta();
    });
    cont.appendChild(caja);
  }

  function normalizar(t) {
    return String(t).toLowerCase().replace(/\s+/g, "").replace(/\.$/, "");
  }

  function pintarCoincidencia(p, cont) {
    var intro = crear("p", "q-co-intro", "Elige la opción que corresponde a cada elemento.");
    cont.appendChild(intro);
    var tabla = crear("div", "q-co");
    p.izq.forEach(function (par, i) {
      var fila = crear("div", "q-co-fila");
      var izq = crear("div", "q-co-izq", esc(par.izq));
      var selWrap = crear("div", "q-co-sel");
      var sel = document.createElement("select");
      sel.innerHTML = '<option value="">— elegir —</option>' +
        p.derechas.map(function (d) { return '<option value="' + esc(d) + '">' + esc(d) + '</option>'; }).join("");
      sel.value = p.resp[i] || "";
      if (S.modo === "practica" && p._comprobada) {
        sel.disabled = true;
        if (p.resp[i] === par.der) fila.classList.add("correcta");
        else fila.classList.add("incorrecta");
      }
      sel.addEventListener("change", function () {
        p.resp[i] = sel.value;
        actualizarPaleta();
      });
      selWrap.appendChild(sel);
      if (S.modo === "practica" && p._comprobada && p.resp[i] !== par.der) {
        selWrap.appendChild(crear("div", "q-co-correcta", "✓ " + esc(par.der)));
      }
      fila.appendChild(izq);
      fila.appendChild(selWrap);
      tabla.appendChild(fila);
    });
    cont.appendChild(tabla);
  }

  function mostrarFeedbackPractica(p, fb, cont) {
    if (p.t === "d") {
      fb.className = "q-feedback mostrada modelo";
      fb.innerHTML = '<p class="q-fb-res">Respuesta modelo</p><p class="q-fb-exp q-modelo">' + esc(p.m) + '</p>';
      return;
    }
    var punt = puntuarPregunta(p);
    var frac = punt / PUNTO;
    var clase = frac === 1 ? "ok" : (frac === 0 ? "mal" : "parcial");
    var texto = frac === 1 ? "¡Correcto!" :
      (frac === 0 ? "Incorrecto" : "Parcialmente correcto (" + punt.toFixed(2) + "/" + PUNTO.toFixed(2) + ")");
    fb.className = "q-feedback mostrada " + clase;
    fb.innerHTML = '<p class="q-fb-res">' + texto + '</p>' +
      (p.e ? '<p class="q-fb-exp">' + esc(p.e) + '</p>' : '');
  }

  // ============================================================
  //  PUNTUAR
  // ============================================================
  function puntuarPregunta(p) {
    if (p.t === "d") return 0;
    if (p.t === "o") {
      if (p.resp == null) return 0;
      return p.opciones[p.resp].ok ? PUNTO : 0;
    } else if (p.t === "r") {
      var tuya = normalizar(p.resp);
      return tuya !== "" && p.r.some(function (r) { return normalizar(r) === tuya; }) ? PUNTO : 0;
    } else {
      var ok = 0;
      p.izq.forEach(function (par, i) { if (p.resp[i] === par.der) ok++; });
      return (ok / p.izq.length) * PUNTO;
    }
  }

  function calcularNota() {
    var fracTotal = 0;
    var puntuables = S.preguntas.filter(puntua);
    puntuables.forEach(function (p) { fracTotal += puntuarPregunta(p) / PUNTO; });
    // Nota proporcional sobre 20, solo con las preguntas que puntúan
    return puntuables.length ? (fracTotal / puntuables.length) * NOTA_MAX : 0;
  }

  // ============================================================
  //  FINALIZAR + RESULTADO
  // ============================================================
  function confirmarFinal() {
    var sinResp = S.preguntas.filter(function (p) { return !respondida(p); }).length;
    var msg = sinResp > 0
      ? "Te quedan " + sinResp + " pregunta(s) sin responder. ¿Finalizar de todos modos?"
      : "¿Finalizar y ver tu nota?";
    if (confirm(msg)) finalizar(false);
  }

  function finalizar(porTiempo) {
    if (S.terminado) return;
    S.terminado = true;
    detenerTimer();
    var nota = calcularNota();
    var tiempo = Date.now() - S.inicio;
    var examenId = S.examen.aleatorio ? "__aleatorio__" : S.examen.id;
    if (!S.examen.aleatorio) guardarMejor(examenId, nota);

    var aciertos = 0, parciales = 0;
    var puntuables = S.preguntas.filter(puntua);
    var nDes = S.preguntas.length - puntuables.length;
    puntuables.forEach(function (p) {
      var f = puntuarPregunta(p) / PUNTO;
      if (f === 1) aciertos++; else if (f > 0) parciales++;
    });

    $("#pantalla-quiz").hidden = true;
    $("#pantalla-resultado").hidden = false;

    var notaTxt = nota.toFixed(2);
    var aprob = nota >= NOTA_APROB;
    var clase = aprob ? "nota-ok" : (nota >= 10.5 ? "nota-media" : "nota-mal");

    $("#res-cabecera").innerHTML =
      '<div class="res-nota ' + clase + '">' +
        '<span class="res-nota-num">' + notaTxt + '</span>' +
        '<span class="res-nota-de">/ 20</span>' +
      '</div>' +
      '<div class="res-detalle">' +
        '<p class="res-estado ' + (aprob ? "ok" : "mal") + '">' + (aprob ? "APROBADO" : "DESAPROBADO") + '</p>' +
        '<p class="res-linea">' + (S.examen.aleatorio ? "Aleatorio" : esc(S.examen.nombre)) + ' · ' + esc(S.curso.nombre) + ' · ' + esc(S.ciclo.nombre) + '</p>' +
        '<p class="res-linea">' + aciertos + ' correctas · ' + parciales + ' parciales · ' +
          (puntuables.length - aciertos - parciales) + ' incorrectas de ' + puntuables.length + '</p>' +
        (nDes ? '<p class="res-linea">' + nDes + ' de desarrollo: compáralas con la respuesta modelo en el repaso</p>' : '') +
        '<p class="res-linea">Tiempo: ' + fmtTiempo(tiempo) + (porTiempo ? ' (se agotó el tiempo)' : '') + '</p>' +
      '</div>';

    pintarRepaso("todas");
    document.querySelectorAll('input[name="filtro"]').forEach(function (r) { r.checked = (r.value === "todas"); });
    window.scrollTo(0, 0);
  }

  function pintarRepaso(filtro) {
    var cont = $("#res-repaso");
    cont.innerHTML = "";
    S.preguntas.forEach(function (p, i) {
      if (p.t === "d") {
        if (filtro === "incorrectas") return;
        var cardD = crear("div", "rep-card rep-des");
        cardD.innerHTML = '<div class="rep-cab"><span class="rep-icono">✎</span>' +
          '<span class="rep-num">P' + (i + 1) + '</span>' +
          '<span class="rep-punt">desarrollo · no puntúa</span></div>' +
          '<p class="rep-enun">' + esc(p.q) + '</p>' +
          (p.cod ? '<details class="rep-code"><summary>Ver código</summary><pre class="q-code">' + esc(p.cod) + '</pre></details>' : '') +
          '<p class="rep-sub">Tu respuesta</p>' +
          (p.resp.trim() ? '<p class="rep-tuya">' + esc(p.resp.trim()) + '</p>' : '<p class="rep-sinresp">No respondida</p>') +
          '<p class="rep-sub">Respuesta modelo</p>' +
          '<p class="rep-exp q-modelo">' + esc(p.m) + '</p>';
        cont.appendChild(cardD);
        return;
      }
      var punt = puntuarPregunta(p);
      var frac = punt / PUNTO;
      if (filtro === "incorrectas" && frac === 1) return;

      var estado = frac === 1 ? "ok" : (frac === 0 ? "mal" : "parcial");
      var card = crear("div", "rep-card rep-" + estado);
      var icono = frac === 1 ? "✓" : (frac === 0 ? "✕" : "≈");
      var html = '<div class="rep-cab"><span class="rep-icono">' + icono + '</span>' +
        '<span class="rep-num">P' + (i + 1) + '</span>' +
        '<span class="rep-punt">' + punt.toFixed(2) + '/' + PUNTO.toFixed(2) + '</span></div>' +
        '<p class="rep-enun">' + esc(p.q) + '</p>' +
        (p.cod ? '<details class="rep-code"><summary>Ver código</summary><pre class="q-code">' + esc(p.cod) + '</pre></details>' : '');

      if (p.t === "r") {
        var ok = frac === 1;
        html += '<ul class="rep-ops">' +
          '<li class="rep-correcta">' + esc(p.r[0]) + '<span class="rep-marca"> ✓ respuesta correcta</span></li>' +
          (p.resp.trim() !== "" && !ok ? '<li class="rep-elegida-mal">' + esc(p.resp.trim()) + '<span class="rep-marca"> ← tu respuesta</span></li>' : '') +
          '</ul>';
        if (p.resp.trim() === "") html += '<p class="rep-sinresp">No respondida</p>';
      } else if (p.t === "o") {
        html += '<ul class="rep-ops">';
        p.opciones.forEach(function (o, k) {
          var cls = "";
          if (o.ok) cls = "rep-correcta";
          else if (p.resp === k) cls = "rep-elegida-mal";
          var marca = o.ok ? " ✓" : (p.resp === k ? " ← tu respuesta" : "");
          html += '<li class="' + cls + '">' + esc(o.txt) + '<span class="rep-marca">' + marca + '</span></li>';
        });
        html += '</ul>';
        if (p.resp == null) html += '<p class="rep-sinresp">No respondida</p>';
      } else {
        html += '<ul class="rep-pares">';
        p.izq.forEach(function (par, k) {
          var tuya = p.resp[k] || "—";
          var bien = p.resp[k] === par.der;
          html += '<li class="' + (bien ? "rep-correcta" : "rep-elegida-mal") + '">' +
            '<strong>' + esc(par.izq) + '</strong> → ' + esc(par.der) +
            (bien ? '' : ' <span class="rep-marca">(elegiste: ' + esc(tuya) + ')</span>') + '</li>';
        });
        html += '</ul>';
      }
      if (p.e) html += '<p class="rep-exp">' + esc(p.e) + '</p>';
      card.innerHTML = html;
      cont.appendChild(card);
    });
    if (!cont.children.length) {
      cont.appendChild(crear("p", "rep-vacio", "¡Sin errores! No hay preguntas que repasar con este filtro."));
    }
  }

  // ============================================================
  //  EVENTOS
  // ============================================================
  function enlazar() {
    $("#sel-ciclo").addEventListener("change", function () {
      S.examen = null;
      pintarCursos();
      actualizarBotonIniciar();
    });
    $("#sel-curso").addEventListener("change", function () {
      S.examen = null;
      pintarExamenes();
      actualizarBotonIniciar();
    });
    document.querySelectorAll('input[name="modo"]').forEach(function (r) {
      r.addEventListener("change", function () { S.modo = r.value; });
    });
    $("#chk-timer").addEventListener("change", function () {
      S.conTimer = this.checked;
      $("#min-wrap").hidden = !this.checked;
    });
    $("#btn-iniciar").addEventListener("click", iniciar);
    $("#btn-ant").addEventListener("click", function () {
      if (S.idx > 0) { S.idx--; pintarPregunta(); }
    });
    $("#btn-sig").addEventListener("click", function () {
      if (S.idx < S.preguntas.length - 1) { S.idx++; pintarPregunta(); }
      else confirmarFinal();
    });
    $("#btn-salir").addEventListener("click", function () {
      if (confirm("¿Salir del examen? Se perderán tus respuestas actuales.")) renderInicio();
    });
    $("#btn-reintentar").addEventListener("click", function () { iniciar(); });
    $("#btn-otro").addEventListener("click", renderInicio);
    document.querySelectorAll('input[name="filtro"]').forEach(function (r) {
      r.addEventListener("change", function () { pintarRepaso(r.value); });
    });
  }

  // ---- Arranque ----
  if (!CICLOS.length) {
    document.addEventListener("DOMContentLoaded", function () {
      $("#pantalla-inicio").innerHTML = '<p class="estado error">No se pudieron cargar las preguntas.</p>';
    });
    return;
  }
  // Estadísticas del encabezado, calculadas del banco
  function pintarStats() {
    var cursos = {}, examenes = 0, preguntas = 0;
    CICLOS.forEach(function (c) {
      c.cursos.forEach(function (cu) {
        cursos[cu.id] = true;
        examenes += cu.examenes.length;
        cu.examenes.forEach(function (e) { preguntas += e.preguntas.length; });
      });
    });
    var poner = function (id, n) { var el = document.getElementById(id); if (el) el.textContent = n; };
    poner("stat-ciclos", CICLOS.length);
    poner("stat-cursos", Object.keys(cursos).length);
    poner("stat-examenes", examenes);
    poner("stat-preguntas", preguntas);
  }

  // Ciclo y curso iniciales: los de la URL (?ciclo=…&curso=…) o el ciclo más reciente
  function leerUrl() {
    var q = {};
    location.search.replace(/^\?/, "").split("&").forEach(function (par) {
      var kv = par.split("=");
      if (kv[0]) q[decodeURIComponent(kv[0])] = decodeURIComponent(kv[1] || "");
    });
    var ciclo = CICLOS.filter(function (c) { return c.id === q.ciclo; })[0];
    if (!ciclo && q.curso) {
      // Solo curso: el ciclo más reciente en el que exista
      ciclo = CICLOS.filter(function (c) { return c.cursos.some(function (cu) { return cu.id === q.curso; }); })[0];
    }
    if (ciclo) {
      S.ciclo = ciclo;
      S.curso = ciclo.cursos.filter(function (cu) { return cu.id === q.curso; })[0] || null;
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    migrarMejores();
    leerUrl();
    pintarStats();
    enlazar();
    renderInicio();
  });
})();
