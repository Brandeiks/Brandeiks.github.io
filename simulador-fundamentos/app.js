/* ============================================================
   Simulador de Exámenes · Fundamentos de Ciberseguridad
   Lógica: selección de ciclo/examen/modo, examen y práctica,
   cronómetro, corrección sobre 20 y repaso con explicaciones.
   Datos: datos.js (window.DATOS). Todo en el navegador.
   ============================================================ */
(function () {
  "use strict";

  var DATOS = window.DATOS;
  var PUNTO = 0.5;                 // cada pregunta vale 0,5
  var NOTA_MAX = 20;
  var NOTA_APROB = 13;            // nota mínima aprobatoria (UPC)
  var LS_KEY = "sim-fund-cibersec:mejores";

  // ---- Estado de la sesión actual ----
  var S = {
    ciclo: null,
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
  function claveMejor(cicloId, examenId) { return cicloId + "/" + examenId; }
  function guardarMejor(cicloId, examenId, nota) {
    var m = leerMejores();
    var k = claveMejor(cicloId, examenId);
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
    DATOS.ciclos.forEach(function (c) {
      var o = crear("option"); o.value = c.id; o.textContent = c.nombre;
      selCiclo.appendChild(o);
    });
    if (!S.ciclo) S.ciclo = DATOS.ciclos[0];
    selCiclo.value = S.ciclo.id;

    pintarExamenes();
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

  function pintarExamenes() {
    var cont = $("#lista-examenes");
    cont.innerHTML = "";
    var mejores = leerMejores();
    S.ciclo = DATOS.ciclos.filter(function (c) { return c.id === $("#sel-ciclo").value; })[0] || DATOS.ciclos[0];

    S.ciclo.examenes.forEach(function (ex) {
      var mejor = mejores[claveMejor(S.ciclo.id, ex.id)];
      var card = crear("button", "ex-card");
      card.type = "button";
      card.dataset.id = ex.id;
      card.innerHTML =
        '<span class="ex-abrev">' + esc(ex.abrev) + '</span>' +
        '<span class="ex-nombre">' + esc(ex.nombre) + '</span>' +
        '<span class="ex-desc">' + esc(ex.desc) + '</span>' +
        '<span class="ex-meta">' + ex.preguntas.length + ' preguntas' +
          (mejor != null ? ' · <span class="ex-mejor">mejor: ' + mejor.toFixed(2) + '/20</span>' : '') +
        '</span>';
      card.addEventListener("click", function () { seleccionarExamen(ex, card); });
      cont.appendChild(card);
    });

    // Tarjeta Aleatorio
    var total = S.ciclo.examenes.reduce(function (n, e) { return n + e.preguntas.length; }, 0);
    var card = crear("button", "ex-card ex-card-aleatorio");
    card.type = "button";
    card.dataset.id = "__aleatorio__";
    card.innerHTML =
      '<span class="ex-abrev">MIX</span>' +
      '<span class="ex-nombre">Aleatorio</span>' +
      '<span class="ex-desc">Mezcla preguntas de los 4 exámenes del ciclo. Ideal para repasar todo.</span>' +
      '<span class="ex-meta">40 preguntas al azar · de ' + total + '</span>';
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
      return { t: "o", q: p.q, e: p.e, opciones: opciones, correctaOk: opciones.map(function (o) { return o.ok; }), resp: null };
    } else {
      // coincidencia
      var izq = p.p.map(function (par) { return { izq: par[0], der: par[1] }; });
      var derechas = barajar(p.p.map(function (par) { return par[1]; }));
      return { t: "c", q: p.q, e: p.e, izq: izq, derechas: derechas, resp: izq.map(function () { return ""; }) };
    }
  }

  function construirPreguntas() {
    var base;
    if (S.examen.aleatorio) {
      var todas = [];
      S.ciclo.examenes.forEach(function (ex) {
        ex.preguntas.forEach(function (p) { todas.push(p); });
      });
      base = barajar(todas).slice(0, 40);
    } else {
      base = barajar(S.examen.preguntas.slice());
    }
    S.preguntas = base.map(prepararPregunta);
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
    $("#quiz-titulo").textContent = nombre + " · " + S.ciclo.nombre;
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

    var badge = crear("span", "q-badge " + (p.t === "o" ? "q-badge-op" : "q-badge-co"),
      p.t === "o" ? "OPCIÓN MÚLTIPLE" : "COINCIDENCIA");
    cont.appendChild(badge);

    var enun = crear("h2", "q-enun", esc(p.q));
    cont.appendChild(enun);

    if (p.t === "o") pintarOpcion(p, cont);
    else pintarCoincidencia(p, cont);

    // Modo práctica: botón comprobar + feedback
    if (S.modo === "practica") {
      var fb = crear("div", "q-feedback");
      fb.id = "q-feedback";
      cont.appendChild(fb);
      if (p._comprobada) {
        mostrarFeedbackPractica(p, fb, cont);
      } else {
        var btn = crear("button", "btn btn-principal q-comprobar", "Comprobar");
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
    var punt = puntuarPregunta(p);
    var frac = punt / PUNTO;
    var clase = frac === 1 ? "ok" : (frac === 0 ? "mal" : "parcial");
    var texto = frac === 1 ? "¡Correcto!" :
      (frac === 0 ? "Incorrecto" : "Parcialmente correcto (" + punt.toFixed(2) + "/" + PUNTO + ")");
    fb.className = "q-feedback mostrada " + clase;
    fb.innerHTML = '<p class="q-fb-res">' + texto + '</p>' +
      (p.e ? '<p class="q-fb-exp">' + esc(p.e) + '</p>' : '');
  }

  // ============================================================
  //  PUNTUAR
  // ============================================================
  function puntuarPregunta(p) {
    if (p.t === "o") {
      if (p.resp == null) return 0;
      return p.opciones[p.resp].ok ? PUNTO : 0;
    } else {
      var ok = 0;
      p.izq.forEach(function (par, i) { if (p.resp[i] === par.der) ok++; });
      return (ok / p.izq.length) * PUNTO;
    }
  }

  function calcularNota() {
    var fracTotal = 0;
    S.preguntas.forEach(function (p) { fracTotal += puntuarPregunta(p) / PUNTO; });
    // Nota proporcional sobre 20, sin importar el nº exacto de preguntas
    return (fracTotal / S.preguntas.length) * NOTA_MAX;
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
    if (!S.examen.aleatorio) guardarMejor(S.ciclo.id, examenId, nota);

    var aciertos = 0, parciales = 0;
    S.preguntas.forEach(function (p) {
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
        '<p class="res-linea">' + (S.examen.aleatorio ? "Aleatorio" : esc(S.examen.nombre)) + ' · ' + esc(S.ciclo.nombre) + '</p>' +
        '<p class="res-linea">' + aciertos + ' correctas · ' + parciales + ' parciales · ' +
          (S.preguntas.length - aciertos - parciales) + ' incorrectas de ' + S.preguntas.length + '</p>' +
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
      var punt = puntuarPregunta(p);
      var frac = punt / PUNTO;
      if (filtro === "incorrectas" && frac === 1) return;

      var estado = frac === 1 ? "ok" : (frac === 0 ? "mal" : "parcial");
      var card = crear("div", "rep-card rep-" + estado);
      var icono = frac === 1 ? "✓" : (frac === 0 ? "✕" : "≈");
      var html = '<div class="rep-cab"><span class="rep-icono">' + icono + '</span>' +
        '<span class="rep-num">P' + (i + 1) + '</span>' +
        '<span class="rep-punt">' + punt.toFixed(2) + '/' + PUNTO + '</span></div>' +
        '<p class="rep-enun">' + esc(p.q) + '</p>';

      if (p.t === "o") {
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
  if (!DATOS || !DATOS.ciclos || !DATOS.ciclos.length) {
    document.addEventListener("DOMContentLoaded", function () {
      $("#pantalla-inicio").innerHTML = '<p class="estado error">No se pudieron cargar las preguntas.</p>';
    });
    return;
  }
  document.addEventListener("DOMContentLoaded", function () {
    enlazar();
    renderInicio();
  });
})();
