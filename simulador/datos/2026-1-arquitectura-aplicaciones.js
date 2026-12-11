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

      /* ===================== PC1 ===================== */
      {
        id: "pc1",
        nombre: "Práctica Calificada 1",
        abrev: "PC1",
        desc: "Seguridad en el SDLC, tríada CIA, principios de diseño seguro (Saltzer y Schroeder), SAST/DAST, Zero Trust y casos reales.",
        preguntas: [
          { t:"o", q:"¿Cuál de las siguientes afirmaciones describe mejor la razón por la que la seguridad debe integrarse desde el inicio del ciclo de desarrollo de software (SDLC)?",
            op:["Porque los auditores de seguridad solo revisan el código fuente al inicio del proyecto.","Porque corregir vulnerabilidades en producción es entre 3 y 5 veces más costoso que hacerlo en la etapa de diseño.","Porque los frameworks modernos de desarrollo incluyen seguridad automática por defecto.","Porque la normativa ISO exige que la seguridad sea el primer módulo en desarrollarse."], c:1,
            e:"Es el enfoque shift-left: cuanto más tarde se detecta una vulnerabilidad, más cuesta corregirla. Arreglarla en diseño es mucho más barato que en producción." },
          { t:"o", q:"En el contexto de seguridad de la información, ¿qué representa la tríada CIA?",
            op:["Código, Integridad y Autenticación.","Confidencialidad, Integridad y Disponibilidad.","Cifrado, Identificación y Autorización.","Control, Inspección y Auditoría."], c:1,
            e:"CIA = Confidentiality, Integrity, Availability: Confidencialidad, Integridad y Disponibilidad." },
          { t:"o", q:"Según el principio de Mínimo Privilegio (Least Privilege), ¿cuál de las siguientes configuraciones es la CORRECTA para el usuario de base de datos de una aplicación web?",
            op:["El usuario tiene permisos de DBA para garantizar que nunca haya errores de acceso.","El usuario tiene permisos de lectura y escritura en todas las tablas del sistema.","El usuario tiene únicamente los permisos SELECT sobre las tablas que la aplicación necesita leer.","El usuario comparte credenciales con el administrador del servidor para simplificar la gestión."], c:2,
            e:"Mínimo privilegio: solo los permisos estrictamente necesarios, y solo sobre los objetos que se usan. Si la cuenta se compromete, el daño queda acotado." },
          { t:"o", q:"¿Cuál es el comportamiento correcto según el principio Fail-Safe Defaults?",
            op:["Permitir todo el acceso por defecto y bloquear solo lo que se identifique como peligroso.","Denegar el acceso por defecto y permitirlo solo cuando esté explícitamente autorizado.","Reiniciar el sistema automáticamente ante cualquier error de autenticación.","Registrar todos los accesos fallidos en un archivo de log sin tomar ninguna acción adicional."], c:1,
            e:"Fail-Safe Defaults: la decisión por defecto es denegar (lista blanca). Ante un error o un caso no contemplado, el sistema queda en estado seguro." },
          { t:"o", q:"El principio de Economy of Mechanism establece que los diseños deben ser lo más simples posible. ¿Cuál es la principal razón de seguridad detrás de este principio?",
            op:["Los sistemas simples son más fáciles de vender a clientes no técnicos.","Los sistemas simples consumen menos recursos de hardware y reducen costos operativos.","A menor cantidad de código y componentes, menor es la superficie de ataque.","Los sistemas simples son más rápidos de desarrollar y permiten cumplir los plazos del proyecto."], c:2,
            e:"Menos código y menos componentes significan menos superficie de ataque y un diseño más fácil de revisar y auditar." },
          { t:"o", q:"¿Cuál es el riesgo principal de tener múltiples componentes del sistema compartiendo un mismo mecanismo de autenticación (violación del principio Minimize Common Mechanism)?",
            op:["Aumenta el tiempo de respuesta del sistema al generar cuellos de botella en el componente compartido.","Si ese mecanismo es comprometido, todos los componentes y usuarios que lo comparten quedan expuestos simultáneamente.","Dificulta la implementación de nuevas funcionalidades porque requiere actualizar el mecanismo central.","Genera conflictos de licencia al reutilizar código entre diferentes módulos del sistema."], c:1,
            e:"Un mecanismo compartido es un canal común entre usuarios y componentes: si cae, cae todo lo que depende de él a la vez." },
          { t:"o", q:"¿Cuál de las siguientes herramientas corresponde a un análisis estático de código (SAST)?",
            op:["OWASP ZAP","Burp Suite","SonarQube","HashiCorp Vault"], c:2,
            e:"SonarQube analiza el código fuente sin ejecutarlo (SAST). ZAP y Burp prueban la aplicación en ejecución (DAST) y Vault gestiona secretos." },
          { t:"o", q:"¿Qué principio establece que la seguridad de un sistema NO debe depender del secreto de su diseño o implementación interna?",
            op:["Principio de Mínimo Privilegio","Principio de Diseño Abierto (Open Design)","Principio de Mediación Completa","Principio de Separación de Responsabilidades"], c:1,
            e:"Open Design: el diseño puede ser público; la seguridad debe residir en secretos como las claves, no en ocultar cómo funciona el sistema." },
          { t:"o", q:"Un servicio de base de datos se configura para ejecutarse como usuario root en el servidor Linux de producción. ¿Qué principio de seguridad viola esta configuración?",
            op:["Fail-Safe Defaults, porque el servicio debería fallar ante errores de acceso.","Least Privilege, porque el servicio opera con privilegios mucho mayores a los estrictamente necesarios.","Open Design, porque el sistema de archivos de root es conocido públicamente.","Economy of Mechanism, porque el usuario root tiene acceso a demasiados mecanismos del sistema."], c:1,
            e:"Un servicio debe correr con una cuenta dedicada y sin privilegios. Como root, cualquier vulnerabilidad en él da control total del servidor." },
          { t:"o", q:"Una aplicación verifica los permisos del usuario únicamente al momento del login y ya no vuelve a validar en las siguientes operaciones de la sesión. ¿Qué principio viola este diseño y cuál es el riesgo principal?",
            op:["Viola Fail-Safe Defaults; el riesgo es que la aplicación podría reiniciarse inesperadamente.","Viola Economy of Mechanism; el riesgo es que el código de verificación sea demasiado complejo.","Viola Complete Mediation; el riesgo es que un atacante pueda hacer session hijacking o escalada de privilegios tras el login.","Viola Open Design; el riesgo es que el mecanismo de sesión sea descubierto por ingeniería inversa."], c:2,
            e:"Complete Mediation exige verificar la autorización en cada acceso. Confiar en la validación del login abre la puerta a sesiones robadas y a permisos que ya no corresponden." },
          { t:"o", q:"El incidente de Equifax (2017), en el que se comprometieron 147 millones de registros, fue causado principalmente por:",
            op:["Un ataque de phishing dirigido a empleados con acceso privilegiado.","La falta de actualización de un parche crítico disponible para Apache Struts.","Credenciales de base de datos expuestas en un repositorio público de GitHub.","Una configuración incorrecta en servicios de almacenamiento en la nube."], c:1,
            e:"Equifax no aplicó durante meses el parche de Apache Struts (CVE-2017-5638), ya publicado, y los atacantes explotaron esa vulnerabilidad conocida." },
          { t:"o", q:"Un desarrollador decide crear su propio algoritmo de cifrado personalizado y mantenerlo en secreto en lugar de usar AES-256. Según los principios de diseño seguro, ¿cuál es el problema fundamental de esta decisión?",
            op:["AES-256 tiene mejor rendimiento en hardware moderno y el algoritmo personalizado sería más lento.","La seguridad no debe depender del secreto del diseño; un algoritmo propio no ha sido sometido al escrutinio público que valida la criptografía estándar.","Los algoritmos personalizados no pueden ser patentados, lo que genera un riesgo legal para la empresa.","Implementar criptografía propia viola automáticamente el OWASP Top 10 en todas sus categorías."], c:1,
            e:"Viola Open Design / Kerckhoffs: la criptografía estándar es segura porque fue analizada públicamente durante años; un algoritmo secreto no tiene esa validación." },
          { t:"o", q:"¿Cuál es la diferencia principal entre una herramienta SAST y una DAST?",
            op:["SAST analiza el código fuente sin ejecutar la aplicación; DAST prueba la aplicación en ejecución desde afuera.","SAST se usa en producción; DAST se usa solo en ambientes de desarrollo.","SAST detecta vulnerabilidades de red; DAST detecta vulnerabilidades en el código fuente.","SAST requiere acceso a la base de datos; DAST solo necesita el ejecutable compilado."], c:0,
            e:"SAST = análisis estático (caja blanca, código fuente). DAST = análisis dinámico (caja negra, aplicación corriendo)." },
          { t:"o", q:"En el código de una aplicación existe una función llamada deleteUser(userId) que en realidad no elimina al usuario sino que solo lo marca como inactivo en la base de datos. ¿Qué principio de diseño seguro viola esta implementación?",
            op:["Least Privilege, porque la función tiene acceso a datos que no debería modificar.","Least Astonishment, porque el comportamiento de la función contradice lo que su nombre indica, generando confusión y errores.","Economy of Mechanism, porque la función realiza dos acciones en lugar de una sola.","Complete Mediation, porque la función no verifica los permisos del usuario antes de ejecutarse."], c:1,
            e:"Least Astonishment (mínima sorpresa): un componente debe comportarse como su nombre indica. Quien llama a deleteUser cree que borró los datos, pero siguen ahí." },
          { t:"o", q:"Según el OWASP Top 10 presentado en clase, ¿cuál es la vulnerabilidad que ocupa el primer lugar?",
            op:["Inyección (SQL Injection, XSS)","Fallos criptográficos","Control de acceso defectuoso","Diseño inseguro"], c:2,
            e:"Broken Access Control (A01) es el primer puesto del OWASP Top 10 desde la edición 2021." },
          { t:"o", q:"En el incidente de Target (2013), el atacante accedió a la red de pago a través de las credenciales de un proveedor de sistemas HVAC. ¿Qué principio fue violado fundamentalmente?",
            op:["Fail-Safe Defaults, porque el sistema de HVAC debió haber fallado de forma segura ante la intrusión.","Least Privilege, porque el proveedor HVAC tenía acceso a segmentos de red que no necesitaba para su función.","Economy of Mechanism, porque la red de pago era demasiado compleja de administrar.","Least Astonishment, porque el proveedor no esperaba tener acceso a esa red."], c:1,
            e:"El proveedor de climatización no necesitaba llegar a la red de los puntos de venta. Con mínimo privilegio y segmentación, sus credenciales no habrían servido para robar tarjetas." },
          { t:"o", q:"¿Cuál es la diferencia conceptual fundamental entre el modelo de seguridad perimetral tradicional y el modelo Zero Trust, y por qué Zero Trust es más adecuado para entornos modernos?",
            op:["El modelo tradicional usa firewalls físicos; Zero Trust usa únicamente firewalls en la nube. La diferencia es tecnológica, no conceptual.","El modelo tradicional confía implícitamente en todo lo que está dentro del perímetro de red; Zero Trust exige verificación continua de identidad y contexto para cada acceso, independientemente de la ubicación.","El modelo tradicional es más seguro porque controla un perímetro fijo; Zero Trust es solo aplicable en empresas con trabajo remoto.","Zero Trust elimina completamente la necesidad de autenticación de usuarios porque confía en los certificados del dispositivo."], c:1,
            e:"Zero Trust: «nunca confiar, siempre verificar». Con nube, trabajo remoto y proveedores, el perímetro ya no existe, y estar «dentro» no debe dar confianza." },
          { t:"o", q:"Un sistema legacy de autenticación tiene: 5 métodos de login distintos, lógica de sesiones distribuida en 7 módulos, 3 sistemas de caché independientes y 2 bases de datos de usuarios separadas. Según los principios de diseño seguro, ¿cuál es la consecuencia de seguridad más grave de esta arquitectura?",
            op:["El sistema consumirá más memoria RAM y degradará el rendimiento en producción.","El sistema es imposible de auditar completamente, lo que genera múltiples puntos de fallo no identificados y vulnerabilidades difíciles de detectar y corregir.","El sistema no podrá escalar horizontalmente porque los módulos están acoplados.","Los 5 métodos de login generarán conflictos en las cookies de sesión del navegador."], c:1,
            e:"Viola Economy of Mechanism: tanta complejidad no se puede revisar a fondo, y cada pieza extra es un punto de fallo que puede pasar desapercibido." },
          { t:"o", q:"El Principio de Kerckhoffs (1883) establece que un sistema criptográfico debe ser seguro incluso si todo sobre él, excepto la clave, es de conocimiento público. ¿Cuál de las siguientes prácticas modernas aplica correctamente este principio?",
            op:["Usar URLs de administración con nombres aleatorios no documentados como /a8f3k2/admin para dificultar que los atacantes las encuentren.","Implementar OAuth 2.0 con tokens seguros, donde el protocolo es público y conocido, pero la seguridad reside en los tokens y claves de cada implementación.","Almacenar el código fuente del sistema de autenticación en un repositorio privado al que solo accede el equipo de seguridad.","Cambiar los puertos de los servicios a números no estándar para que los scanners automáticos no los detecten."], c:1,
            e:"OAuth 2.0 es un estándar público y la seguridad está en los secretos (tokens, claves). Las demás opciones son seguridad por oscuridad." },
          { t:"o", q:"Una aplicación bancaria requiere que las transferencias mayores a S/ 10,000 sean aprobadas por dos funcionarios distintos, y que quien registra una operación no pueda ser el mismo que la autoriza. ¿Cuál de los principios vistos en clase justifica mejor este diseño?",
            op:["Economy of Mechanism, porque reduce la complejidad del flujo de aprobación a solo dos pasos.","Fail-Safe Defaults, porque ante un error en el proceso de transferencia, la operación queda denegada por defecto.","Separación de Responsabilidades y Separación de Privilegios, porque ninguna entidad individual tiene control total sobre una operación crítica.","Complete Mediation, porque cada transferencia es verificada dos veces antes de procesarse."], c:2,
            e:"Separation of Duties / Privilege: una operación crítica necesita a más de una persona, así un solo usuario (o una sola cuenta robada) no puede completarla." },

          /* ---- Desarrollo (no puntúan) ---- */
          { t:"d", q:"Explica con tus propias palabras qué es Security by Obscurity y por qué no es una estrategia confiable de seguridad. Ilustra tu respuesta con un ejemplo concreto (real o hipotético) y contrástalo con el enfoque correcto según los principios vistos en clase.",
            m:"Qué es: confiar la protección en que el atacante no sepa cómo funciona el sistema (rutas ocultas, puertos no estándar, algoritmos propios secretos) en lugar de en controles robustos.\n\nPor qué no es confiable: el secreto se pierde con facilidad (ingeniería inversa, fugas, ex empleados, escaneos o fuzzing) y, cuando se descubre, no queda ninguna otra defensa. Es un único punto de fallo que además no se puede auditar públicamente.\n\nEjemplo: un panel de administración en /a8f3k2/admin sin autenticación fuerte. Basta con que la URL aparezca en un log, en el historial del navegador o en un fuzzing de directorios para tener acceso total.\n\nEnfoque correcto (Open Design / Kerckhoffs): el sistema debe ser seguro aunque su diseño sea público; la seguridad reside en secretos pequeños y rotables (claves, tokens). Para el panel: autenticación con MFA, autorización por rol en cada petición (Complete Mediation), acceso restringido por red y registro de accesos. Ocultar puede sumar como una capa más, nunca como la única." },
          { t:"d", q:"Eres el arquitecto de software de una billetera digital para una fintech peruana. Describe cómo aplicarías al menos cuatro principios de seguridad en el diseño de su arquitectura. Para cada principio indica: (a) qué decisión de diseño concreta tomarías y (b) qué riesgo específico mitigas con esa decisión.",
            m:"1. Least Privilege\n(a) Cada microservicio usa su propio usuario de base de datos con solo los permisos que necesita (el de consultas, solo SELECT) y tokens de servicio con scopes mínimos.\n(b) Si comprometen un servicio, el atacante no puede leer ni modificar saldos de otros módulos.\n\n2. Separation of Duties / Privilege\n(a) Las transferencias grandes y los cambios de límites requieren la aprobación de dos personas distintas; quien desarrolla no aprueba su propio despliegue.\n(b) Fraude interno o abuso de una sola cuenta comprometida.\n\n3. Fail-Safe Defaults\n(a) Si el servicio antifraude o de autorización no responde, la transacción se rechaza; todo endpoint está denegado salvo permiso explícito.\n(b) Que una caída o un timeout termine aprobando pagos sin verificar.\n\n4. Complete Mediation\n(a) Cada operación valida el token, el rol y que la cuenta de origen pertenezca al usuario, no solo al iniciar sesión.\n(b) Escalada de privilegios, IDOR y uso de sesiones robadas después del login.\n\n5. Economy of Mechanism / Open Design\n(a) Un único servicio de autenticación basado en estándares (OAuth 2.0 / OpenID Connect) y cifrado estándar (TLS 1.3, AES-256) en lugar de soluciones propias.\n(b) Menos superficie de ataque y una lógica que se puede auditar; nada depende de un algoritmo secreto." },
          { t:"d", q:"El ataque a SolarWinds (2020) comprometió la cadena de suministro de software afectando a más de 18,000 organizaciones. Analiza este incidente desde la perspectiva de los principios de restricción y diseño seguro: (a) ¿qué principios de seguridad fallaron o fueron ignorados? (b) ¿Qué prácticas concretas de desarrollo seguro podrían haber reducido el impacto del ataque? Se espera al menos 3 principios y 3 prácticas.",
            m:"(a) Principios que fallaron\n- Least Privilege: Orion corría con privilegios amplios de administrador en las redes de los clientes, así que el código malicioso heredó ese acceso.\n- Complete Mediation / Zero Trust: las actualizaciones firmadas por el proveedor se aceptaban sin más verificación; se confió en el origen en lugar de validar cada componente.\n- Minimize Common Mechanism: un mismo pipeline de compilación y un mismo producto distribuido a más de 18,000 organizaciones; comprometer ese mecanismo común las expuso a todas a la vez.\n- Separation of Duties / defensa en profundidad: el entorno de build no estaba aislado ni había controles independientes que detectaran el código inyectado (SUNBURST).\n\n(b) Prácticas concretas\n1. Asegurar la cadena de suministro: builds aislados y reproducibles, firma de artefactos y verificación de integridad (SLSA, Sigstore), comparando el binario con el código fuente.\n2. SBOM y análisis de composición (SCA) para saber qué contiene cada versión y detectar cambios inesperados.\n3. Mínimo privilegio y segmentación en los clientes: la herramienta de monitoreo con cuentas de servicio limitadas y salida a Internet restringida.\n4. Separación de funciones en el pipeline: revisión obligatoria por dos personas, MFA y control de accesos en el sistema de build.\n5. Monitoreo y detección (EDR, análisis del tráfico saliente) para descubrir el beaconing del backdoor." }
        ]
      },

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
