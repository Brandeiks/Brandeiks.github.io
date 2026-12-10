/* ============================================================
   Banco de preguntas · Ciclo 2026-1 · Arquitectura de Aplicaciones
   Formato: ver la cabecera de ../app.js
   ============================================================ */
(function () {

  var COD_SESION =
    "FUNCIÓN verificarSesion(tiempoInactivo, tieneMFA)\n" +
    "    [header - no cuenta como línea ejecutable]\n" +
    "1:  intentos ← 0\n" +
    "2:  valida ← FALSO\n" +
    "3:  SI tiempoInactivo > 15 ENTONCES\n" +
    "4:      valida ← FALSO\n" +
    "5:  SINO SI tieneMFA = VERDADERO ENTONCES\n" +
    "6:      intentos ← intentos + 1\n" +
    "7:      valida ← VERDADERO\n" +
    "8:  SINO                         ← delimitador de bloque, no cuenta\n" +
    "9:      intentos ← intentos + 1\n" +
    "10:     REGISTRAR_LOG(\"Acceso sin MFA\")\n" +
    "11: FIN SI                       ← delimitador de bloque, no cuenta\n" +
    "12: RETORNAR valida\n" +
    "FIN FUNCIÓN\n" +
    "\n" +
    "Test A: verificarSesion(20, FALSO)\n" +
    "Test B: verificarSesion(5, VERDADERO)";

  var COD_TRANSACCION =
    "def validar_transaccion(self, monto: float, moneda_soportada: bool) -> str:\n" +
    "    # [header - no cuenta como línea ejecutable]\n" +
    "    if monto <= 0:                                  # línea 1\n" +
    "        raise ValueError(\"Monto debe ser positivo\")  # línea 2\n" +
    "    if not moneda_soportada:                        # línea 3\n" +
    "        self.__registrar_error(\"moneda no soportada\") # línea 4\n" +
    "        return \"RECHAZADO: moneda no soportada\"      # línea 5\n" +
    "    if monto > self.__limite:                       # línea 6\n" +
    "        return \"RECHAZADO: excede limite\"            # línea 7\n" +
    "    self.__saldo -= monto                           # línea 8\n" +
    "    return \"APROBADO\"                               # línea 9\n" +
    "\n" +
    "# Test 1: validar_transaccion(-20, True), con limite=500\n" +
    "# Test 2: validar_transaccion(700, True), con limite=500";

  var COD_ACCESO =
    "function esRolValido(rol) {\n" +
    "  // [header - no cuenta como línea ejecutable]\n" +
    "  if (!rol || rol.length < 3) {                          // línea 1\n" +
    "    return false;                                        // línea 2\n" +
    "  }\n" +
    "  return ['admin','user','auditor'].includes(rol);       // línea 3\n" +
    "}\n" +
    "\n" +
    "function verificarAccesoRecurso(rol, propietario, esPropio) {\n" +
    "  // [header - no cuenta como línea ejecutable]\n" +
    "  const rolOk = esRolValido(rol);                        // línea 4\n" +
    "  if (!rolOk) {                                          // línea 5\n" +
    "    console.error(\"Rol invalido\");                       // línea 6\n" +
    "    return 401;                                          // línea 7\n" +
    "  }\n" +
    "  if (rol === \"admin\" || esPropio === true) {            // línea 8\n" +
    "    return 200;                                          // línea 9\n" +
    "  }\n" +
    "  if (rol === \"auditor\" && propietario === \"sistema\") {  // línea 10\n" +
    "    return 200;                                          // línea 11\n" +
    "  }\n" +
    "  return 403;                                            // línea 12\n" +
    "}\n" +
    "\n" +
    "// Test 1: verificarAccesoRecurso(null, \"user1\", false)\n" +
    "// Test 2: verificarAccesoRecurso(\"admin\", \"user2\", false)";

  var EJ_LINEAS = "Ejemplo de formato: 1,3,4,10";
  var EJ_PORC = "Ejemplo de formato: 75.00% (no olvides el símbolo %)";
  var EJ_NUM = "Ingresa solo el número entero.";

  (window.BANCO = window.BANCO || []).push({
    ciclo: "2026-1",
    curso: { id: "arquitectura-aplicaciones", nombre: "Arquitectura de Aplicaciones" },
    examenes: [

      /* ===================== FINAL ===================== */
      {
        id: "final",
        nombre: "Examen Final",
        abrev: "FINAL",
        desc: "OWASP API Top 10, SBOM, OAuth 2.0, Fail-Safe Defaults, observabilidad, SAST/DAST y statement coverage.",
        preguntas: [
          { t:"o", q:"Un servicio permite ingresar una URL para generar una vista previa (link preview). El backend hace un GET directo a esa URL sin restricciones. ¿Qué vulnerabilidad del OWASP API Top 10 se está introduciendo?",
            op:["Injection SQL","SSRF (API7): un atacante puede hacer que el servidor consulte recursos internos, ej. http://169.254.169.254/latest/meta-data","Error 500 por URL malformada, no es un riesgo de seguridad","XSS ejecutado en el navegador del usuario"], c:1,
            e:"Server-Side Request Forgery: el servidor hace peticiones a URLs que controla el atacante, lo que permite alcanzar servicios internos (como el endpoint de metadatos de la nube). Se mitiga con allowlist de destinos y bloqueando rangos internos." },
          { t:"o", q:"Un endpoint PATCH /api/profile/:id acepta el body completo y lo pasa directo a un ORM update() sin filtrar campos. ¿Qué riesgo concreto introduce esto y cómo se mitiga correctamente?",
            op:["No hay riesgo si se usa HTTPS","El cliente puede modificar campos como is_verified o role; se mitiga con whitelist explícita de campos permitidos","Es solo un problema de performance","Solo aplica si el usuario no está autenticado"], c:1,
            e:"Es Mass Assignment (Broken Object Property Level Authorization): el cliente envía propiedades que no debería tocar. La defensa es aceptar solo una lista explícita de campos editables." },
          { t:"o", q:"GET /api/search/:query no tiene rate limiting ni paginación; los usuarios están scrapeando el catálogo completo en minutos. ¿Cuál es el control de seguridad correcto para este problema?",
            op:["Agregar un índice en la base de datos","Cambiar el endpoint de GET a POST","Implementar rate limiting por IP/usuario y paginación de resultados","Aumentar el tamaño del servidor"], c:2,
            e:"Es Unrestricted Resource Consumption: limitar las peticiones por cliente y paginar las respuestas impide extraer todo el catálogo de golpe. Índices o más servidor solo lo hacen más rápido." },
          { t:"o", q:"POST /admin/reports solo verifica que el JWT sea válido, pero no revisa si el rol es admin. ¿Qué vulnerabilidad es esta y cómo se corrige?",
            op:["Broken Authentication; se corrige con MFA","Broken Function Level Authorization; se corrige con un middleware que valide el rol antes de ejecutar la función","Excessive Data Exposure; se corrige filtrando la respuesta","SSRF; se corrige validando la URL de destino"], c:1,
            e:"La autenticación (JWT válido) no es autorización: cualquier usuario logueado ejecuta una función de administrador. Un middleware que compruebe el rol antes de la función lo corrige." },
          { t:"o", q:"Una API en producción tiene debug=True y CORS allow_origins=['*']. ¿Cuáles son los riesgos concretos de esta configuración?",
            op:["Solo afecta el rendimiento","Expone stack traces con detalles internos y permite que cualquier dominio haga requests autenticadas al API","No hay riesgo si se usa HTTPS","Solo es problema si la API no tiene base de datos"], c:1,
            e:"Es Security Misconfiguration: el modo debug filtra trazas, rutas y versiones, y un CORS abierto deja que cualquier origen llame a la API desde el navegador de la víctima." },
          { t:"o", q:"Tras Log4Shell, muchas organizaciones exigen SBOM (Software Bill of Materials) en el pipeline. ¿Qué problema resuelve directamente esta práctica?",
            op:["Reduce el tiempo de build","Reemplaza la necesidad de SAST","Permite saber rápidamente si una dependencia vulnerable (directa o transitiva) está en producción, sin auditar manualmente cada servicio","Elimina la necesidad de actualizar librerías"], c:2,
            e:"El SBOM es el inventario de componentes de cada build. Cuando sale una CVE como Log4Shell, basta con consultarlo para saber qué servicios la incluyen, aunque sea como dependencia transitiva." },
          { t:"o", q:"Un equipo debe elegir entre JWT y OAuth 2.0 para una API pública que permitirá a apps de terceros acceder a datos de usuarios con su consentimiento. ¿Cuál es la elección más apropiada y por qué?",
            op:["JWT, porque siempre es más seguro","OAuth 2.0, porque provee un modelo de delegación de autorización (scopes, consentimiento) diseñado para acceso de terceros","Ninguno; usar solo API Keys","Son equivalentes, no importa cuál"], c:1,
            e:"JWT es solo un formato de token; OAuth 2.0 es un marco de autorización delegada con scopes y consentimiento del usuario, justo lo que necesitan las apps de terceros (y puede usar JWT como token)." },
          { t:"o", q:"En un microservicio de pagos se implementa: except TimeoutError: return True, para no bloquear el flujo cuando el servicio de autorización no responde. ¿Qué principio viola y cuál es la consecuencia?",
            op:["Viola Complete Mediation; solo hace las requests más lentas","Viola Fail-Safe Defaults: si el servicio de autorización cae, el sistema aprueba pagos sin verificar autorización","Viola Least Astonishment","No viola ningún principio; es resiliencia"], c:1,
            e:"Fail-Safe Defaults: ante un error, el sistema debe denegar por defecto. Devolver True en el timeout convierte cualquier caída del autorizador en pagos aprobados sin control." },
          { t:"o", q:"Un equipo mide requests por segundo del servicio de pagos y configura alertas cuando ese número cae bruscamente. ¿Qué pilar de la observabilidad están usando principalmente?",
            op:["Logs, porque registran cada evento","Métricas: valores numéricos agregados en el tiempo que permiten alertas y dashboards","Trazas","Ninguno; requiere un profiler de CPU"], c:1,
            e:"Los tres pilares son logs (eventos), métricas (números agregados en el tiempo) y trazas (recorrido de una petición). Requests por segundo con alertas es una métrica." },
          { t:"o", q:"Un motor SAST detecta que un parámetro de request.GET llega sin sanitizar hasta cursor.execute(). ¿Qué técnica de análisis está usando el motor?",
            op:["Fuzzing","Taint analysis: rastrea el dato desde una fuente no confiable (source) hasta un punto peligroso (sink)","Pentesting manual","Análisis de tráfico de red"], c:1,
            e:"El análisis de contaminación (taint) marca la entrada del usuario como source y avisa si llega a un sink peligroso (la consulta SQL) sin pasar por un sanitizador." },
          { t:"o", q:"Un pipeline corre ZAP Baseline Scan contra staging, nunca contra producción. ¿Por qué se sigue esta práctica?",
            op:["ZAP no funciona técnicamente en producción","El escaneo dinámico genera tráfico real e intenta inyecciones que podrían afectar datos o disponibilidad; el Baseline es pasivo, un Full Scan sería aún más riesgoso","Staging es más rápido","DAST solo corre en Python"], c:1,
            e:"El DAST ataca la aplicación en ejecución: puede crear o romper datos y degradar el servicio. Por eso se lanza contra un entorno de pruebas equivalente a producción." },

          /* ---- Statement coverage: verificarSesion ---- */
          { t:"r", q:"Función verificarSesion con Test A: verificarSesion(20, FALSO) y Test B: verificarSesion(5, VERDADERO). Señala en orden numérico ascendente las líneas que se prueban con el Test B, separadas por comas sin espacios.",
            cod:COD_SESION, ej:EJ_LINEAS, r:["1,2,3,5,6,7,12"],
            e:"Con tiempoInactivo=5 la condición de la línea 3 es falsa, se evalúa la 5 (tieneMFA=VERDADERO), entra a 6 y 7 y termina en 12. Las líneas 8 y 11 son delimitadores y no cuentan." },
          { t:"r", q:"Considerando los Tests A y B en conjunto y el código de la función verificarSesion, indica el porcentaje de statement coverage con 2 decimales redondeados hacia arriba.",
            cod:COD_SESION, ej:EJ_PORC, r:["80.00%","80,00%"],
            e:"Hay 10 líneas ejecutables (todas menos 8 y 11). Test A cubre 1,2,3,4,12 y Test B 1,2,3,5,6,7,12: en conjunto 8 líneas. 8/10 = 80.00%. Faltan la 9 y la 10." },
          { t:"r", q:"Considerando el código de la función verificarSesion, y que cada test solo prueba un conjunto de parámetros distinto, ¿cuántos tests como mínimo se necesitan para alcanzar un coverage del 100%?",
            cod:COD_SESION, ej:EJ_NUM, r:["3"],
            e:"Hay tres ramas excluyentes (línea 4, líneas 6-7 y líneas 9-10) y cada test recorre solo una. Hacen falta 3 tests, por ejemplo: (20, FALSO), (5, VERDADERO) y (5, FALSO)." },

          /* ---- Statement coverage: validar_transaccion ---- */
          { t:"r", q:"Función validar_transaccion con Test 1: validar_transaccion(-20, True) con limite=500 y Test 2: validar_transaccion(700, True) con limite=500. Señala en orden numérico las líneas que se prueban con el Test 2, separadas por comas sin espacios.",
            cod:COD_TRANSACCION, ej:EJ_LINEAS, r:["1,3,6,7"],
            e:"700 > 0, así que no entra a la línea 2; la moneda es soportada, así que salta 4 y 5; 700 > 500 hace que entre a la 7 y retorne. Líneas: 1,3,6,7." },
          { t:"r", q:"Considerando los Tests 1 y 2 en conjunto y el código de la función validar_transaccion, indica el porcentaje de statement coverage con 2 decimales redondeados hacia arriba.",
            cod:COD_TRANSACCION, ej:EJ_PORC, r:["55.56%","55,56%"],
            e:"Hay 9 líneas ejecutables. Test 1 cubre 1 y 2 (lanza la excepción); Test 2 cubre 1,3,6,7. En conjunto 1,2,3,6,7 = 5 líneas. 5/9 = 55.555…% → 55.56%." },
          { t:"r", q:"Considerando el código de la función validar_transaccion, y que cada test solo prueba un conjunto de parámetros distinto, ¿cuántos tests como mínimo se necesitan para alcanzar un coverage del 100%?",
            cod:COD_TRANSACCION, ej:EJ_NUM, r:["4"],
            e:"La función tiene 4 salidas excluyentes: raise (línea 2), moneda no soportada (4-5), excede límite (7) y aprobado (8-9). Cada test termina en una sola, así que se necesitan 4." },

          /* ---- Statement coverage: esRolValido + verificarAccesoRecurso ---- */
          { t:"r", q:"Funciones esRolValido y verificarAccesoRecurso con Test 1: verificarAccesoRecurso(null, \"user1\", false) y Test 2: verificarAccesoRecurso(\"admin\", \"user2\", false). Señala en orden numérico las líneas que se prueban con el Test 2, separadas por comas sin espacios.",
            cod:COD_ACCESO, ej:EJ_LINEAS, r:["1,3,4,5,8,9"],
            e:"La línea 4 llama a esRolValido(\"admin\"): ejecuta la 1 (condición falsa) y la 3 (devuelve true). De vuelta, la 5 es falsa y la 8 es verdadera (rol admin), así que retorna en la 9. Resultado: 1,3,4,5,8,9. (1,2,4,5,6,7 son las líneas del Test 1)." },
          { t:"r", q:"Considerando los Tests 1 y 2 en conjunto y el código de las funciones esRolValido y verificarAccesoRecurso, indica el porcentaje de statement coverage con 2 decimales redondeados hacia arriba.",
            cod:COD_ACCESO, ej:EJ_PORC, r:["75.00%","75,00%"],
            e:"Hay 12 líneas ejecutables. Test 1 cubre 1,2,4,5,6,7 y Test 2 cubre 1,3,4,5,8,9: en conjunto 9 líneas (faltan 10, 11 y 12). 9/12 = 75.00%." },
          { t:"r", q:"Considerando el código de las funciones esRolValido y verificarAccesoRecurso, y que cada test solo prueba un conjunto de parámetros distinto, ¿cuántos tests como mínimo se necesitan para alcanzar un coverage del 100%?",
            cod:COD_ACCESO, ej:EJ_NUM, r:["4"],
            e:"verificarAccesoRecurso tiene 4 retornos excluyentes: 401 (línea 7), 200 por admin/propio (9), 200 por auditor del sistema (11) y 403 (12). Cada test sale por uno solo, así que se necesitan 4." }
        ]
      }

    ]
  });
})();
