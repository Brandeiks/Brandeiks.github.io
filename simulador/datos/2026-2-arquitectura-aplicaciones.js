/* ============================================================
   Banco de preguntas · Ciclo 2026-2 · Arquitectura de Aplicaciones
   Formato: ver la cabecera de ../app.js
   ============================================================ */
(function () {

  var COD_LOGIN =
    "FUNCIÓN evaluarLogin(intentosFallidos, tieneMFA)\n" +
    "    [header - no cuenta como línea ejecutable]\n" +
    " 1: riesgo ← \"bajo\"\n" +
    " 2: SI intentosFallidos >= 5 ENTONCES\n" +
    " 3:     riesgo ← \"alto\"\n" +
    " 4:     BLOQUEAR_CUENTA()\n" +
    " 5:     REGISTRAR_LOG(\"Cuenta bloqueada\")\n" +
    " 6: SINO SI tieneMFA = FALSO ENTONCES\n" +
    " 7:     riesgo ← \"medio\"\n" +
    " 8: SINO                         ← delimitador de bloque, no cuenta\n" +
    " 9:     REGISTRAR_LOG(\"Login normal\")\n" +
    "10: FIN SI                       ← delimitador de bloque, no cuenta\n" +
    "11: RETORNAR riesgo\n" +
    "FIN FUNCIÓN\n" +
    "\n" +
    "Test A: evaluarLogin(2, VERDADERO)\n" +
    "Test B: evaluarLogin(6, FALSO)";

  var COD_TRANSFERIR =
    "def transferir(self, monto: float, destino_verificado: bool, codigo_otp: str) -> str:\n" +
    "    # [header - no cuenta como línea ejecutable]\n" +
    "    if monto <= 0:                                   # línea 1\n" +
    "        raise ValueError(\"Monto inválido\")           # línea 2\n" +
    "    if not destino_verificado:                       # línea 3\n" +
    "        return \"RECHAZADO: destino no verificado\"    # línea 4\n" +
    "    if monto > self.__limite_diario:                 # línea 5\n" +
    "        self.__alertar_fraude(monto)                 # línea 6\n" +
    "        return \"RECHAZADO: excede límite diario\"     # línea 7\n" +
    "    if len(codigo_otp) != 6:                         # línea 8\n" +
    "        raise ValueError(\"OTP inválido\")             # línea 9\n" +
    "    self.__saldo -= monto                            # línea 10\n" +
    "    self.__registrar_movimiento(monto)               # línea 11\n" +
    "    return \"TRANSFERIDO\"                             # línea 12\n" +
    "\n" +
    "# Ambos tests con limite_diario=1000\n" +
    "# Test 1: transferir(300, False, \"482913\")\n" +
    "# Test 2: transferir(1500, True, \"482913\")";

  var COD_PETICION =
    "// LISTA_BLANCA = [\"https://app.universidad.edu.pe\"]  (constante global)\n" +
    "\n" +
    "function esOrigenPermitido(origen) {\n" +
    "  // [header - no cuenta como línea ejecutable]\n" +
    "  if (!origen) {                                     // línea 1\n" +
    "    return false;                                    // línea 2\n" +
    "  }\n" +
    "  return LISTA_BLANCA.includes(origen);              // línea 3\n" +
    "}\n" +
    "\n" +
    "function procesarPeticion(origen, metodo, rol) {\n" +
    "  // [header - no cuenta como línea ejecutable]\n" +
    "  const origenOk = esOrigenPermitido(origen);        // línea 4\n" +
    "  if (!origenOk) {                                   // línea 5\n" +
    "    registrarAuditoria(\"Origen bloqueado\");          // línea 6\n" +
    "    return 403;                                      // línea 7\n" +
    "  }\n" +
    "  if (metodo === \"GET\") {                            // línea 8\n" +
    "    return 200;                                      // línea 9\n" +
    "  }\n" +
    "  if (rol === \"invitado\") {                          // línea 10\n" +
    "    return 401;                                      // línea 11\n" +
    "  }\n" +
    "  if (metodo === \"DELETE\" && rol !== \"admin\") {      // línea 12\n" +
    "    registrarAuditoria(\"DELETE sin privilegios\");    // línea 13\n" +
    "    return 403;                                      // línea 14\n" +
    "  }\n" +
    "  return 201;                                        // línea 15\n" +
    "}\n" +
    "\n" +
    "// Test 1: procesarPeticion(null, \"GET\", \"admin\")\n" +
    "// Test 2: procesarPeticion(\"https://app.universidad.edu.pe\", \"GET\", \"user\")";

  var COD_CUPON =
    "FUNCIÓN aplicarCupon(usosPrevios, montoCompra)\n" +
    "    [header - no cuenta como línea ejecutable]\n" +
    " 1: descuento ← 0\n" +
    " 2: SI usosPrevios ≥ 1 ENTONCES\n" +
    " 3:     REGISTRAR_LOG(\"Cupón ya usado\")\n" +
    " 4:     RETORNAR 0\n" +
    "    FIN SI                       ← delimitador, no cuenta\n" +
    " 5: SI montoCompra < 50 ENTONCES\n" +
    " 6:     descuento ← 5\n" +
    "    SINO                         ← delimitador, no cuenta\n" +
    " 7:     descuento ← montoCompra * 0.10\n" +
    " 8:     SI descuento > 30 ENTONCES\n" +
    " 9:         descuento ← 30\n" +
    "        FIN SI                   ← delimitador, no cuenta\n" +
    "    FIN SI                       ← delimitador, no cuenta\n" +
    "10: RETORNAR descuento\n" +
    "FIN FUNCIÓN\n" +
    "\n" +
    "Test A: aplicarCupon(0, 40)\n" +
    "Test B: aplicarCupon(0, 200)";

  var COD_RETIRAR =
    "def retirar(self, monto: float, token_valido: bool) -> str:\n" +
    "    # [header - no cuenta como línea ejecutable]\n" +
    "    if not token_valido:                                   # línea 1\n" +
    "        self.__registrar_evento(\"token invalido\")          # línea 2\n" +
    "        return \"DENEGADO\"                                  # línea 3\n" +
    "    if monto <= 0 or monto > self.__limite_diario:         # línea 4\n" +
    "        return \"RECHAZADO: monto invalido\"                 # línea 5\n" +
    "    if monto > self.__saldo:                               # línea 6\n" +
    "        return \"RECHAZADO: saldo insuficiente\"             # línea 7\n" +
    "    self.__saldo -= monto                                  # línea 8\n" +
    "    self.__registrar_evento(\"retiro ok\")                   # línea 9\n" +
    "    return \"APROBADO\"                                      # línea 10\n" +
    "\n" +
    "# Test 1: retirar(300, False), con saldo=500 y limite_diario=800\n" +
    "# Test 2: retirar(700, True),  con saldo=500 y limite_diario=800";

  var COD_WEBHOOK =
    "function firmaValida(firma, secreto) {\n" +
    "  // [header - no cuenta como línea ejecutable]\n" +
    "  if (!firma || !secreto) {                          // línea 1\n" +
    "    return false;                                    // línea 2\n" +
    "  }\n" +
    "  return firma === calcularHMAC(secreto);            // línea 3\n" +
    "}\n" +
    "\n" +
    "function procesarWebhook(firma, secreto, evento) {\n" +
    "  // [header - no cuenta como línea ejecutable]\n" +
    "  if (!firmaValida(firma, secreto)) {                // línea 4\n" +
    "    console.warn(\"Webhook rechazado\");               // línea 5\n" +
    "    return 401;                                      // línea 6\n" +
    "  }\n" +
    "  if (evento === \"pago_confirmado\") {                // línea 7\n" +
    "    marcarPedidoPagado();                            // línea 8\n" +
    "    return 200;                                      // línea 9\n" +
    "  }\n" +
    "  if (evento === \"pago_revertido\") {                 // línea 10\n" +
    "    return 202;                                      // línea 11\n" +
    "  }\n" +
    "  return 400;                                        // línea 12\n" +
    "}\n" +
    "\n" +
    "// Test 1: procesarWebhook(null, \"s3cr3t\", \"pago_confirmado\")\n" +
    "// Test 2: procesarWebhook(FIRMA_OK, \"s3cr3t\", \"pago_revertido\")\n" +
    "//         donde FIRMA_OK es igual a calcularHMAC(\"s3cr3t\")";

  var EJ_LINEAS = "Ejemplo de formato: 1,3,4,10";
  var EJ_PORC = "Ejemplo de formato: 75.00% (no olvides el símbolo %)";
  var EJ_NUM = "Ingresa solo el número entero.";

(window.BANCO = window.BANCO || []).push({
  ciclo: "2026-2",
  curso: { id: "arquitectura-aplicaciones", nombre: "Arquitectura de Aplicaciones" },
  examenes: [

    /* ===================== PC1 ===================== */
    {
      id: "pc1",
      nombre: "Práctica Calificada 1",
      abrev: "PC1",
      desc: "Principios de diseño seguro (Saltzer y Schroeder), Kerckhoffs, Zero Trust, KISS y casos reales: Target, SolarWinds, Capital One y Log4Shell.",
      preguntas: [
        { t:"o", q:"¿Cuál de los siguientes principios establece que el acceso a un recurso debe ser verificado en cada intento, sin confiar en validaciones previas o cachés?",
          op:["Least Privilege","Complete Mediation","Open Design","Economy of Mechanism"], c:1,
          e:"Complete Mediation: cada acceso a cada recurso se comprueba contra la política vigente, sin reutilizar decisiones anteriores." },
        { t:"o", q:"Según el enfoque «Fail-Safe Defaults», ¿cuál es la postura correcta por defecto ante una solicitud de acceso no contemplada?",
          op:["Permitir y registrar","Denegar","Permitir con advertencia","Depende del usuario"], c:1,
          e:"Por defecto se deniega; solo se permite lo que está explícitamente autorizado." },
        { t:"o", q:"En el caso Target (2013), ¿qué principio de seguridad fue el principal violado?",
          op:["Minimize Trust","Least Privilege","Open Design","Separation"], c:1,
          e:"Las credenciales de un proveedor de climatización (HVAC) daban acceso a la red de los puntos de venta, que no necesitaba: un fallo de mínimo privilegio y segmentación." },
        { t:"o", q:"¿Qué establece el Principio de Kerckhoffs?",
          op:["El código fuente debe ser secreto","La seguridad no debe depender del secreto del diseño, solo de la clave","Los puertos deben ser no estándar","La ofuscación es suficiente control"], c:1,
          e:"Un sistema criptográfico debe seguir siendo seguro aunque todo sobre él sea público, excepto la clave. Es la base de Open Design." },
        { t:"o", q:"¿Cuál de las siguientes NO es una consecuencia directa de un diseño sobre-complejo?",
          op:["Mayor dificultad de auditoría","Menor superficie de ataque","Mayor costo de mantenimiento","Más puntos de fallo"], c:1,
          e:"La complejidad aumenta la superficie de ataque, no la reduce. Las otras tres sí son consecuencias de un diseño sobre-complejo." },
        { t:"o", q:"Un sistema comparte un mismo componente de caché entre todos sus usuarios. ¿Qué principio se ve comprometido si ese componente es vulnerado?",
          op:["Least Astonishment","Minimize Common Mechanism","Complete Mediation","Fail-Safe Defaults"], c:1,
          e:"Minimize Common Mechanism: los mecanismos compartidos entre usuarios son canales comunes; si la caché común se vulnera, todos los usuarios quedan expuestos (por ejemplo, datos de uno servidos a otro)." },
        { t:"o", q:"¿Qué caracteriza a la vulnerabilidad explotada en el caso SolarWinds (2020)?",
          op:["Inyección SQL","Compromiso de la cadena de suministro de software","Configuración incorrecta en la nube","Credenciales hardcodeadas"], c:1,
          e:"Los atacantes insertaron un backdoor (SUNBURST) en el proceso de compilación de Orion, que llegó a miles de clientes como una actualización legítima y firmada." },
        { t:"o", q:"La función deleteUser() que en realidad solo marca un registro como inactivo, sin eliminarlo, viola principalmente:",
          op:["Open Design","Least Astonishment","Minimize Trust","Separation"], c:1,
          e:"Least Astonishment: el comportamiento debe coincidir con lo que el nombre promete. Quien la usa cree que los datos se borraron." },
        { t:"o", q:"¿Cuál de estos NO es uno de los pilares de seguridad como requisito no funcional (CIA)?",
          op:["Confidencialidad","Integridad","Auditabilidad","Disponibilidad"], c:2,
          e:"CIA = Confidencialidad, Integridad y Disponibilidad. La auditabilidad es deseable, pero no forma parte de la tríada." },
        { t:"o", q:"Según el modelo Zero Trust, ¿cuál es la premisa fundamental?",
          op:["Confiar en la red interna","Nunca confiar, siempre verificar","Perímetro fuerte, interior débil","Acceso basado en ubicación"], c:1,
          e:"Zero Trust no da confianza por estar dentro de la red: cada acceso se verifica según identidad, dispositivo y contexto." },
        { t:"o", q:"En el caso Capital One (2019), la causa raíz de la brecha fue:",
          op:["Fallo al actualizar Apache Struts","Configuración incorrecta en AWS","Compromiso de la cadena de suministro","Inyección SQL"], c:1,
          e:"Un WAF mal configurado en AWS permitió un ataque SSRF para obtener credenciales de un rol IAM con demasiados permisos, y con ellas leer los buckets S3. Apache Struts sin parchear fue el caso Equifax (2017)." },
        { t:"o", q:"El principio de «Separation of Duties» (separación de responsabilidades) se ejemplifica mejor con:",
          op:["Un solo administrador con acceso total al sistema","Quien desarrolla el código no debe aprobar su propio despliegue","Un único método de autenticación para todos los módulos","Un firewall que bloquea todos los puertos"], c:1,
          e:"Una tarea crítica se reparte entre personas distintas para que ninguna tenga el control completo." },
        { t:"o", q:"Una API permite los métodos GET, POST, PUT, DELETE y TRACE en todos sus endpoints, sin restricción. ¿Qué principio de restricción se está incumpliendo?",
          op:["Complete Mediation","Least Privilege / reducción de superficie de ataque","Open Design","Least Astonishment"], c:1,
          e:"Cada endpoint debe aceptar solo los métodos que necesita. Habilitar todos (incluido TRACE) amplía la superficie de ataque sin motivo." },
        { t:"o", q:"El caso Log4Shell es un ejemplo de riesgo asociado principalmente a:",
          op:["Least Astonishment","Minimize Common Mechanism (mecanismos/componentes compartidos)","Complete Mediation","Fail-Safe Defaults"], c:1,
          e:"Log4j es una librería compartida por miles de aplicaciones; una sola vulnerabilidad en ese componente común las expuso a todas a la vez." },
        { t:"o", q:"¿Cuál de las siguientes prácticas refleja mejor el principio KISS (Keep It Simple, Stupid)?",
          op:["Implementar todas las funcionalidades posibles por si se necesitan luego","Elegir la solución más simple que cumpla con el requisito","Duplicar lógica en varios módulos para mayor independencia","Usar múltiples mecanismos de autenticación redundantes"], c:1,
          e:"KISS, igual que Economy of Mechanism: la solución más simple que cumpla el requisito es la más fácil de entender, probar y asegurar." },
        { t:"o", q:"Un token de API con permisos ilimitados otorgado «por si acaso» a un microservicio viola directamente:",
          op:["Complete Mediation","Least Privilege","Open Design","Least Astonishment"], c:1,
          e:"Least Privilege: el token debe tener solo los scopes que el microservicio usa. Si se filtra, un token ilimitado da acceso a todo." }
      ]
    },

    /* ===================== PARCIAL ===================== */
    {
      id: "parcial",
      nombre: "Examen Parcial",
      abrev: "Parcial",
      desc: "Casos reales, principios de diseño seguro, requisitos verificables, arquitectura en capas, DTO, MVP y CI/CD, más 3 casos de desarrollo.",
      preguntas: [
        { t:"o", q:"Una cadena de cines recibe en marzo una alerta de que su framework web tiene una vulnerabilidad crítica con parche disponible. El equipo decide «esperar al próximo release trimestral» y en mayo un atacante explota esa falla y extrae los datos de 2 millones de clientes. ¿Qué incidente visto en clase es el más análogo y qué lección deja?",
          op:["Capital One (2019): la seguridad en la nube requiere atención especial a la configuración","SolarWinds (2020): se debe verificar la integridad de la cadena de suministro","Equifax (2017): la gestión oportuna de parches es crítica","Uber (2016): no se debe confiar en que el código fuente permanecerá privado"], c:2,
          e:"Equifax tenía disponible el parche de Apache Struts y no lo aplicó a tiempo. Una vulnerabilidad crítica con parche no puede esperar al ciclo normal de releases." },
        { t:"o", q:"El microservicio de reportes de una aseguradora solo necesita leer la tabla de pólizas, pero se conecta a la base de datos con un usuario que tiene permisos SELECT, UPDATE, DELETE y DROP. ¿Qué principio se está violando?",
          op:["Complete mediation","Least privilege","Open design","Least astonishment"], c:1,
          e:"Solo necesita SELECT sobre una tabla. Con UPDATE, DELETE y DROP, una inyección o una credencial filtrada podría alterar o borrar la base." },
        { t:"o", q:"Un equipo configura en GitHub que la rama main requiera un Pull Request con 2 aprobaciones, invalide aprobaciones antiguas si hay nuevos commits y aplique la regla también a los administradores. ¿Qué principio de seguridad implementa principalmente esta configuración?",
          op:["Economy of mechanism","Fail-safe defaults","Minimize common mechanism","Separation"], c:3,
          e:"Separation (of privilege / duties): ningún desarrollador, ni siquiera un administrador, puede llevar un cambio a main sin que otras personas lo aprueben." },
        { t:"o", q:"Una startup cifra los saldos de sus usuarios con un algoritmo propio. El CTO afirma: «es seguro porque nadie fuera del equipo conoce cómo funciona». ¿Qué principio contradice esta afirmación y qué se debería hacer?",
          op:["Open design: usar un algoritmo estándar y público cuya seguridad dependa solo de la clave","Economy of mechanism: simplificar el algoritmo propio para que tenga menos líneas","Least privilege: restringir quién puede leer el código del algoritmo","Minimize trust: guardar el algoritmo en un repositorio privado distinto"], c:0,
          e:"Es seguridad por oscuridad. Open Design / Kerckhoffs: usar criptografía estándar y revisada públicamente (por ejemplo AES-256) y proteger solo la clave." },
        { t:"o", q:"En una app bancaria, la función resetPassword(usuario) cambia la contraseña y, sin indicarlo en su nombre ni en su documentación, también desactiva el MFA del usuario. ¿Qué principio se viola?",
          op:["Complete mediation","Minimize common mechanism","Least astonishment","Fail-safe defaults"], c:2,
          e:"Least Astonishment: la función hace algo que su nombre no anuncia, y encima debilita la seguridad de la cuenta sin que nadie lo espere." },
        { t:"o", q:"¿Cuál de los siguientes es un requisito de seguridad bien especificado y verificable?",
          op:["«El sistema debe proteger adecuadamente las sesiones de los usuarios»","«Las sesiones deben expirar tras 30 minutos de inactividad y exigir reautenticación»","«El sistema debe ser resistente a ataques comunes»","«Los tokens deben ser suficientemente seguros»"], c:1,
          e:"Un requisito verificable es concreto y medible: se puede escribir una prueba que lo confirme (30 minutos, reautenticación). «Adecuadamente» o «suficientemente» no se pueden probar." },
        { t:"o", q:"En una arquitectura en capas (Presentación → Lógica de negocio → Acceso a datos → Base de datos), ¿qué capa debería ser la única que ejecute consultas contra la base de datos?",
          op:["La capa de presentación, para responder más rápido al usuario","La capa de lógica de negocio, porque es la que valida las reglas","Cualquier capa, siempre que use HTTPS","La capa de acceso a datos"], c:3,
          e:"Solo la capa de acceso a datos (repositorio) habla con la base. Así las consultas parametrizadas y el control de acceso a datos están en un único lugar." },
        { t:"o", q:"El endpoint GET /api/users/42 devuelve el objeto completo de la base de datos, incluido el campo password_hash. ¿Qué solución aplica correctamente el principio de abstracción?",
          op:["Devolver un DTO que solo exponga los campos necesarios","Ocultar el campo password_hash con CSS en el frontend","Cifrar la respuesta completa con Base64","Cambiar el nombre del campo a ph para que no sea reconocible"], c:0,
          e:"Un DTO separa el modelo interno de lo que expone la API. Ocultarlo con CSS, Base64 (que no es cifrado) o renombrarlo sigue enviando el hash al cliente." },
        { t:"o", q:"En el caso de la Delivery App visto en clase, los pagos en línea y los perfiles de cliente quedaron «Out of Scope» del MVP. ¿Cuál es la razón principal de esa decisión?",
          op:["Los microservicios no pueden integrarse con sistemas de pago","El objetivo era un prototipo funcional en 3 meses para experimentar y aprender antes de decidir la solución de largo plazo","El cliente no tenía presupuesto para una base de datos relacional","La normativa prohíbe los pagos en línea en aplicaciones nuevas"], c:1,
          e:"Un MVP acota el alcance a lo mínimo para validar la idea rápido; funcionalidades complejas como pagos se dejan para después." },
        { t:"o", q:"En el ci.yml del taller, el job deploy-prod tiene needs: smoke-test. Si el smoke test contra /health en el servidor Dev falla, ¿qué ocurre?",
          op:["Se despliega a Prod igual, pero se envía una alerta al equipo","GitHub Actions vuelve a ejecutar automáticamente el job test","deploy-prod no se ejecuta y Producción mantiene la versión anterior","Render revierte automáticamente el servidor Dev y despliega en Prod"], c:2,
          e:"needs crea una dependencia: si el job requerido falla, el siguiente se omite. Es un fail-safe del pipeline: lo que no pasa las pruebas no llega a producción." },

        /* ---- Desarrollo (no puntúan) ---- */
        { t:"d", q:"Auditoría de «RecargaYa», plataforma para recargar tarjetas de transporte público en Lima. Hallazgos: (1) los microservicios internos aceptan cualquier petición que venga de la red interna, sin token ni verificación de identidad; (2) los 12 agentes de soporte usan la misma cuenta soporte_admin con la misma contraseña; (3) un panel /debug usado en desarrollo sigue activo en producción y el puerto 8080 está abierto a internet; (4) los saldos se cifran con un algoritmo XOR «propio» cuya documentación es confidencial; (5) la función cancelarRecarga() devuelve el dinero y, además, bloquea la tarjeta del usuario. Se pide: a) para cada hallazgo, nombra el principio violado y explica qué establece (1.5 pts); b) propón una corrección concreta para cada hallazgo (1.0 pt); c) ¿por qué es más barato aplicar estos principios en el diseño que corregirlos en producción? (0.5 pts)",
          m:"a) Principio violado\n1. Complete Mediation / Zero Trust: cada petición se verifica, venga de donde venga; estar en la red interna no da confianza.\n2. Least Privilege y Separation (rendición de cuentas): cada persona debe tener su propia identidad con solo los permisos que necesita. Con una cuenta compartida no se sabe quién hizo qué, y una contraseña filtrada compromete a los 12.\n3. Economy of Mechanism / reducción de superficie de ataque (y Fail-Safe Defaults): lo que no es necesario en producción no debe existir, y todo puerto debe estar cerrado salvo que se necesite.\n4. Open Design: la seguridad no debe depender de ocultar el algoritmo. Además, XOR no es cifrado seguro.\n5. Least Astonishment: una función debe hacer lo que su nombre indica; cancelar una recarga no debería bloquear la tarjeta.\n\nb) Corrección\n1. Autenticación entre servicios con mTLS o tokens firmados (JWT de corta duración) y autorización en cada endpoint.\n2. Una cuenta nominal por agente, con MFA y rol de soporte con permisos mínimos (RBAC); logs de auditoría por usuario.\n3. Quitar /debug del build de producción, cerrar el 8080 y aplicar un firewall que deniegue por defecto.\n4. Cifrar con AES-256-GCM y guardar las claves en un KMS / gestor de secretos.\n5. Separar en cancelarRecarga() y bloquearTarjeta(), cada una explícita, documentada y probada.\n\nc) Corregir en diseño es cambiar un documento o un diagrama. En producción obliga a rediseñar, migrar datos, volver a probar, desplegar con riesgo de caídas y, si ya hubo un incidente, asumir multas, pérdida de clientes y daño reputacional. El costo de un defecto crece en cada etapa del SDLC (shift-left)." },
        { t:"d", q:"Requisitos de seguridad para «BiciRuta», servicio municipal de bicicletas compartidas: el usuario se registra con su DNI, guarda una tarjeta de crédito, desbloquea la bicicleta escaneando un QR y la app registra su recorrido por GPS. Tiene 40,000 usuarios y se lanzará en 3 distritos más. Se pide: a) una matriz de riesgos con al menos 3 filas: activo, amenaza, riesgo, probabilidad (Alta/Media/Baja) e impacto (Alto/Medio/Bajo) (1.0 pt); b) 3 requisitos de seguridad verificables con el formato «El sistema debe…», cada uno vinculado a una fila de la matriz (0.75 pts); c) un caso de prueba BDD (DADO… CUANDO… ENTONCES…) por requisito (0.75 pts); d) un blog personal también tiene usuarios y contraseñas: explica por qué BiciRuta necesita un nivel de requisitos distinto (0.5 pts).",
          m:"a) Matriz de riesgos (activo | amenaza | riesgo | probabilidad | impacto)\n1. Datos de la tarjeta | fuga de la base de datos o intercepción | fraude con las tarjetas y sanción PCI DSS | Media | Alto\n2. Historial GPS | acceso indebido de empleados o de una API sin control | rastrear la ubicación y rutinas de los usuarios | Media | Alto\n3. Desbloqueo por QR | QR falsificado o reutilizado | robo de bicicletas o cobros a otro usuario | Alta | Medio\n(También vale: DNI y datos personales | fuga o fuerza bruta | suplantación y sanción por la Ley 29733 | Media | Alto)\n\nb) Requisitos\nR1 (fila 1): El sistema debe tokenizar la tarjeta mediante una pasarela certificada PCI DSS y no almacenar el número completo ni el CVV.\nR2 (fila 2): El sistema debe permitir consultar el historial GPS solo a su propio titular autenticado, cifrarlo en reposo con AES-256 y registrar cada acceso.\nR3 (fila 3): El sistema debe aceptar únicamente códigos QR firmados, de un solo uso, que expiren a los 60 segundos.\n\nc) Pruebas BDD\nR1: DADO un usuario que registra su tarjeta, CUANDO el registro termina, ENTONCES la base de datos solo guarda el token de la pasarela y los últimos 4 dígitos.\nR2: DADO el usuario A autenticado, CUANDO solicita el historial GPS del usuario B, ENTONCES el sistema responde 403 y registra el intento.\nR3: DADO un QR ya usado o generado hace más de 60 segundos, CUANDO se escanea, ENTONCES la bicicleta no se desbloquea y se registra el intento.\n\nd) BiciRuta maneja datos sensibles (DNI, tarjetas, ubicación), mueve dinero y controla activos físicos, para 40,000 ciudadanos en un servicio público que va a crecer. Una brecha afecta su patrimonio y su privacidad, con obligaciones legales (Ley 29733, PCI DSS). En un blog, el peor caso es perder una cuenta con poco valor; el nivel de riesgo, y por tanto los requisitos, son distintos." },
        { t:"d", q:"Revisión de arquitectura de «PolloExpress», cadena de 8 pollerías con app de delivery. El equipo tiene 4 desarrolladores, todos hacen git push directo a main, no hay tests y despliegan manualmente los viernes en la noche. Este es su endpoint principal. Se pide: a) identifica el anti-patrón arquitectónico y al menos 3 riesgos de seguridad concretos en el código (1.5 pts); b) rediseña el endpoint en capas (controller, service, repository) y explica cómo layering, abstracción y modularidad mejoran la seguridad; puedes usar pseudocódigo (1.5 pts); c) el gerente quiere «migrar a 10 microservicios en Kubernetes como Rappi». ¿Qué le recomendarías a un equipo de 4 personas? Justifica con trade-offs (1.0 pt).",
          cod:"1  app.post('/pedido', (req, res) => {\n2    const cliente = db.query(\n3      `SELECT * FROM clientes WHERE id=${req.body.id}`);\n4    let total = req.body.monto;\n5    if (cliente.esVIP) total = total * 0.85;\n6    db.query(`INSERT INTO pedidos VALUES (${cliente.id}, ${total})`);\n7    enviarCorreo(cliente.email, total);\n8    if (!req.body.monto) return res.status(400).send('Error');\n9    res.json(cliente);   // devuelve el cliente completo\n10 });",
          m:"a) Anti-patrón: «Big Ball of Mud» / controlador gordo. Un solo handler mezcla HTTP, reglas de negocio, SQL y notificaciones, sin capas. Riesgos concretos:\n1. Inyección SQL (líneas 3 y 6): se interpolan valores del usuario en la consulta.\n2. Manipulación del precio (línea 4): el total lo envía el cliente; cualquiera puede pagar S/ 0.01.\n3. Sin autenticación ni autorización: cualquiera crea pedidos a nombre de cualquier id (IDOR, viola Complete Mediation).\n4. Validación tardía (línea 8): se valida después de insertar y enviar el correo; los efectos ya ocurrieron (viola Fail-Safe Defaults).\n5. Exposición de datos (línea 9): devuelve el cliente completo con SELECT *, incluidos campos sensibles.\nAdemás: push directo a main, sin tests y con despliegue manual, nada de esto se detecta antes de producción.\n\nb) Rediseño en capas\n// controller: HTTP, autenticación y validación de entrada\nrouter.post('/pedido', autenticar, validar(esquemaPedido), async (req, res) => {\n  const pedido = await pedidoService.crear(req.usuario.id, req.body.items);\n  res.status(201).json(PedidoDTO.desde(pedido));\n});\n// service: reglas de negocio\nasync crear(clienteId, items) {\n  const cliente = await clienteRepo.buscarPorId(clienteId);\n  const total = await precios.calcular(items, cliente.esVIP); // el precio se calcula en el servidor\n  const pedido = await pedidoRepo.guardar(cliente.id, total);\n  await notificador.confirmar(cliente.email, pedido);\n  return pedido;\n}\n// repository: único acceso a la base, con consultas parametrizadas\nbuscarPorId(id) { return db.query('SELECT id, email, es_vip FROM clientes WHERE id = $1', [id]); }\nguardar(clienteId, total) { return db.query('INSERT INTO pedidos (cliente_id, total) VALUES ($1, $2)', [clienteId, total]); }\n\n- Layering: solo el repositorio toca la base, así la defensa contra SQLi está en un único lugar; el controller rechaza la petición inválida antes de cualquier efecto.\n- Abstracción: el DTO expone solo lo necesario y el service oculta la regla de precios, así el cliente no puede fijar el total.\n- Modularidad: cada pieza se prueba y revisa por separado; un cambio en precios no toca el acceso a datos.\n\nc) Recomendaría un monolito modular (módulos pedidos, clientes y precios con las capas de b), más lo básico que hoy falta: ramas protegidas con PR y revisión, tests automáticos y CI/CD en lugar del despliegue manual de los viernes. Trade-offs: los microservicios dan escalado y despliegue independientes, pero exigen operar Kubernetes, red entre servicios, autenticación entre ellos, observabilidad distribuida y gestión de secretos; para 4 personas eso multiplica la superficie de ataque y los puntos de fallo (Economy of Mechanism). Rappi tiene cientos de ingenieros y otra escala. Si algún módulo necesita escalar de verdad, se extrae después (patrón strangler fig)." }
      ]
    },

    /* ===================== PC2 ===================== */
    {
      id: "pc2",
      nombre: "Práctica Calificada 2",
      abrev: "PC2",
      desc: "Autenticación vs autorización, DevSecOps, OWASP API Top 10 (BOLA, exposición de datos), tipos de tests, encapsulación y statement coverage.",
      preguntas: [
        { t:"o", q:"¿Cuál es la diferencia principal entre autenticación y autorización en el contexto de una API?",
          op:["Autenticación usa JWT; autorización usa OAuth 2.0","Son sinónimos en el diseño de APIs RESTful","Autenticación ocurre en el servidor; autorización ocurre en el cliente","Autenticación verifica quién eres; autorización verifica qué puedes hacer"], c:3,
          e:"Autenticación = identidad (quién eres). Autorización = permisos (qué puedes hacer con esa identidad). Ambas se deciden en el servidor." },
        { t:"o", q:"En un pipeline CI/CD con enfoque DevSecOps, ¿cuándo se deben ejecutar las pruebas de seguridad (SAST/DAST)?",
          op:["De forma continua y automatizada en cada commit, integrando seguridad desde etapas tempranas (shift-left)","Solo al final del ciclo de vida, antes del despliegue a producción","Únicamente cuando el equipo de seguridad lo solicite","Una vez al año, en auditorías externas"], c:0,
          e:"DevSecOps automatiza la seguridad dentro del pipeline: cada cambio se analiza al momento, cuando corregirlo es más barato." },
        { t:"o", q:"¿Cuál de las siguientes opciones describe mejor el riesgo BOLA (Broken Object Level Authorization) según OWASP API Top 10?",
          op:["El servidor no valida el Content-Type del request","Un atacante inyecta SQL en el cuerpo de la solicitud HTTP","Un usuario autenticado accede a recursos de otro usuario manipulando el ID en la URL","La API devuelve un token JWT con algoritmo HS256 en lugar de RS256"], c:2,
          e:"BOLA (API1): la API no comprueba que el objeto pedido pertenezca al usuario, así que cambiar /orders/41 por /orders/42 da acceso a datos ajenos." },
        { t:"o", q:"¿Qué mide el statement coverage (cobertura de sentencias)?",
          op:["La velocidad de ejecución de los tests en milisegundos","El porcentaje de ramas condicionales que se evaluaron como verdaderas","La cantidad de pruebas unitarias escritas por función","El porcentaje de líneas/sentencias del código fuente ejecutadas durante las pruebas"], c:3,
          e:"Statement coverage = sentencias ejecutadas por los tests / sentencias ejecutables × 100." },
        { t:"o", q:"¿Qué es el branch coverage (cobertura de ramas) y por qué es más riguroso que el statement coverage?",
          op:["Mide si cada rama de una estructura condicional (if/else, true/false) fue ejecutada; es más riguroso porque una sola línea puede tener múltiples ramas sin que todas sean evaluadas","Mide el número de funciones llamadas; es más riguroso porque cuenta llamadas anidadas","Es equivalente al statement coverage pero se aplica solo a bucles for","Mide el número de archivos del proyecto que tienen al menos un test"], c:0,
          e:"Un if sin else puede tener 100% de sentencias cubiertas probando solo el caso verdadero; branch coverage exige probar también el falso." },
        { t:"o", q:"Una API REST devuelve: { \"id\":1, \"name\":\"Ana\", \"password_hash\":\"$2a$...\", \"salary\":75000 }. ¿Qué vulnerabilidad del OWASP API Top 10 se está cometiendo?",
          op:["Broken Authentication","Excessive Data Exposure","BOLA","Lack of Resources & Rate Limiting"], c:1,
          e:"La API entrega campos sensibles que el cliente no necesita (hash y salario). Se corrige devolviendo un DTO con solo los campos necesarios." },
        { t:"o", q:"La validación de datos de entrada en una API REST debe realizarse:",
          op:["Solo en el cliente (navegador), para mejorar la experiencia de usuario","No es necesaria si se usa HTTPS","Siempre en el servidor, independientemente de cualquier validación que exista en el cliente","Solo en la base de datos, usando constraints"], c:2,
          e:"La validación del cliente se salta con curl o Burp; solo la del servidor es un control de seguridad. HTTPS protege el transporte, no el contenido." },
        { t:"o", q:"¿Qué ventaja de seguridad ofrece la encapsulación en el diseño de una clase con datos sensibles?",
          op:["Centraliza la validación e impide modificar el estado interno directamente desde fuera de la clase","Permite compartir el estado interno entre múltiples hilos de forma segura","Hace el código más rápido en ejecución","Elimina la necesidad de pruebas unitarias"], c:0,
          e:"Con atributos privados (como self.__saldo) el estado solo cambia a través de métodos que validan las reglas." },
        { t:"o", q:"Un endpoint GET /api/users/42/orders no verifica si el usuario autenticado es el dueño del recurso. ¿Qué control de seguridad resolvería este problema?",
          op:["Usar HTTPS en lugar de HTTP","Encriptar el campo order_id en la respuesta","Agregar rate limiting al endpoint","Verificar que el ID del usuario en el token coincida con el ID del recurso solicitado"], c:3,
          e:"Es un BOLA: la corrección es una comprobación de propiedad (o de rol) en cada petición, comparando la identidad del token con el recurso." },
        { t:"o", q:"¿Qué diferencia principal existe entre un unit test y un integration test?",
          op:["Los unit tests se ejecutan en producción; los integration tests en desarrollo","No hay diferencia; ambos requieren una base de datos activa","Un unit test prueba una función en aislamiento (sin DB ni red); un integration test verifica que múltiples componentes funcionan juntos","Los unit tests solo sirven para Python; los integration tests para JavaScript"], c:2,
          e:"El unit test aísla una unidad (con mocks si hace falta); el de integración comprueba la interacción real entre componentes, como la API con la base de datos." },
        { t:"o", q:"En programación robusta, ¿por qué se debe evitar exponer el stack trace al usuario cuando ocurre un error interno?",
          op:["Porque viola las políticas de GDPR","Porque revela información interna (rutas, librerías, estructura de BD) que un atacante puede aprovechar","Porque el stack trace solo sirve para errores de compilación","Porque afecta el rendimiento del servidor"], c:1,
          e:"Al usuario se le da un mensaje genérico y el detalle va al log interno; el stack trace le daría al atacante un mapa del sistema." },

        /* ---- Ejercicio 1: evaluarLogin ---- */
        { t:"r", q:"Función evaluarLogin con Test A: evaluarLogin(2, VERDADERO) y Test B: evaluarLogin(6, FALSO). El header y los delimitadores de bloque (SINO, FIN SI) no cuentan como líneas ejecutables. Señala en orden numérico las líneas que se prueban con el Test B, separadas por comas sin espacios.",
          cod:COD_LOGIN, ej:EJ_LINEAS, r:["1,2,3,4,5,11"],
          e:"Con 6 intentos fallidos la condición de la línea 2 es verdadera: entra a 3, 4 y 5, salta el resto del SI y termina en 11. Resultado: 1,2,3,4,5,11." },
        { t:"r", q:"Considerando los Tests A y B en conjunto y el pseudocódigo de la función evaluarLogin, indica el porcentaje de statement coverage con 2 decimales redondeados hacia arriba.",
          cod:COD_LOGIN, ej:EJ_PORC, r:["88.89%","88,89%"],
          e:"Hay 9 líneas ejecutables (todas menos 8 y 10). Test A cubre 1,2,6,9,11 y Test B 1,2,3,4,5,11: en conjunto 8 líneas (falta la 7). 8/9 = 88.888…% → 88.89%." },
        { t:"r", q:"Considerando el pseudocódigo de la función evaluarLogin, y que cada test solo prueba un conjunto de parámetros distinto, ¿cuántos tests como mínimo se necesitan para alcanzar un statement coverage del 100%?",
          cod:COD_LOGIN, ej:EJ_NUM, r:["3"],
          e:"Hay tres ramas excluyentes (líneas 3-5, línea 7 y línea 9) y cada test recorre solo una: 3 tests, por ejemplo (6, FALSO), (2, FALSO) y (2, VERDADERO)." },

        /* ---- Ejercicio 2: transferir ---- */
        { t:"r", q:"Método transferir, ambos tests con limite_diario=1000: Test 1: transferir(300, False, \"482913\") y Test 2: transferir(1500, True, \"482913\"). El header no cuenta como línea ejecutable. Señala en orden numérico las líneas que se prueban con el Test 2, separadas por comas sin espacios.",
          cod:COD_TRANSFERIR, ej:EJ_LINEAS, r:["1,3,5,6,7"],
          e:"1500 > 0 (no entra a 2), el destino está verificado (no entra a 4) y 1500 > 1000, así que ejecuta 6 y retorna en 7. Resultado: 1,3,5,6,7." },
        { t:"r", q:"Considerando los Tests 1 y 2 en conjunto y el código del método transferir, indica el porcentaje de statement coverage con 2 decimales redondeados hacia arriba.",
          cod:COD_TRANSFERIR, ej:EJ_PORC, r:["50.00%","50,00%"],
          e:"Hay 12 líneas ejecutables. Test 1 cubre 1,3,4 y Test 2 cubre 1,3,5,6,7: en conjunto 6 líneas. 6/12 = 50.00%." },
        { t:"r", q:"Considerando el código del método transferir, y que cada test solo prueba un conjunto de parámetros distinto, ¿cuántos tests como mínimo se necesitan para alcanzar un statement coverage del 100%?",
          cod:COD_TRANSFERIR, ej:EJ_NUM, r:["5"],
          e:"Hay 5 salidas excluyentes: raise de monto (2), destino no verificado (4), excede límite (6-7), OTP inválido (9) y transferido (10-12). Cada test termina en una sola: 5 tests." },

        /* ---- Ejercicio 3: esOrigenPermitido + procesarPeticion ---- */
        { t:"r", q:"Funciones esOrigenPermitido y procesarPeticion. Los headers y las llaves de cierre no cuentan como líneas ejecutables. LISTA_BLANCA contiene únicamente \"https://app.universidad.edu.pe\". Con Test 1: procesarPeticion(null, \"GET\", \"admin\") y Test 2: procesarPeticion(\"https://app.universidad.edu.pe\", \"GET\", \"user\"), señala en orden numérico las líneas que se prueban con el Test 2, separadas por comas sin espacios.",
          cod:COD_PETICION, ej:EJ_LINEAS, r:["1,3,4,5,8,9"],
          e:"La línea 4 llama a esOrigenPermitido: ejecuta la 1 (origen no es nulo) y la 3 (está en la lista blanca). De vuelta, la 5 es falsa y la 8 es verdadera (GET), así que retorna en la 9." },
        { t:"r", q:"Considerando los Tests 1 y 2 en conjunto y el código de las funciones esOrigenPermitido y procesarPeticion, indica el porcentaje de statement coverage con 2 decimales redondeados hacia arriba.",
          cod:COD_PETICION, ej:EJ_PORC, r:["60.00%","60,00%"],
          e:"Hay 15 líneas ejecutables. Test 1 cubre 1,2,4,5,6,7 y Test 2 cubre 1,3,4,5,8,9: en conjunto 9 líneas (faltan 10 a 15). 9/15 = 60.00%." },
        { t:"r", q:"Considerando el código de las funciones esOrigenPermitido y procesarPeticion, y que cada test solo prueba un conjunto de parámetros distinto, ¿cuántos tests como mínimo se necesitan para alcanzar un statement coverage del 100%?",
          cod:COD_PETICION, ej:EJ_NUM, r:["5"],
          e:"procesarPeticion tiene 5 retornos excluyentes: 403 por origen (7), 200 por GET (9), 401 por invitado (11), 403 por DELETE sin admin (14) y 201 (15). Cada test sale por uno solo: 5 tests." }
      ]
    },

    /* ===================== FINAL ===================== */
    {
      id: "final",
      nombre: "Examen Final",
      abrev: "Final",
      desc: "OWASP API Top 10 en casos (BOLA, flujos de negocio, consumo inseguro), JWT alg none, Fail-Safe Defaults, logging seguro, SAST vs DAST, Log4Shell, shift-left y statement coverage.",
      preguntas: [
        { t:"o", q:"En una app de citas médicas, GET /api/citas/{id} verifica que el JWT sea válido y devuelve la cita con ese id. Un paciente cambia el id de 1050 a 1051 y ve la cita de otro paciente. ¿Qué vulnerabilidad es y cuál es la corrección adecuada?",
          op:["Broken Authentication (API2); reducir la expiración del token a 5 minutos","BOLA (API1); filtrar la consulta por el id de la cita y por el usuario autenticado (propietario), y responder 403/404 si no coincide","Cambiar los ids secuenciales por UUIDs, lo que elimina la vulnerabilidad","Broken Function Level Authorization (API5); agregar un middleware requireRole('paciente')"], c:1,
          e:"La autenticación funciona; falla la autorización a nivel de objeto. Los UUID solo dificultan adivinar el id, no comprueban la propiedad del recurso." },
        { t:"o", q:"En el laboratorio de JWT, un atacante cambia el header del token a {\"alg\":\"none\"}, modifica role a \"admin\" en el payload, elimina la firma y la API lo acepta. ¿Cuál es la causa raíz y su corrección?",
          op:["El secreto es débil; se corrige usando un secreto de 64 caracteres","La API no fija el algoritmo esperado al verificar; se corrige con jwt.decode(token, key, algorithms=['HS256']), que rechaza 'none'","El token no tiene exp; se corrige agregando una expiración de 15 minutos","El token viaja en el header Authorization; se corrige enviándolo en el body"], c:1,
          e:"Si el servidor confía en el alg que trae el propio token, 'none' desactiva la firma. Hay que fijar la lista de algoritmos permitidos al verificar." },
        { t:"o", q:"Una aerolínea expone POST /api/reservas, que retiene asientos 15 minutos sin pago. Un bot reserva todos los asientos de un vuelo popular cada 15 minutos para revenderlos. Cada request está autenticado, cumple el esquema y el servidor no se satura. ¿Qué riesgo OWASP API describe mejor la situación?",
          op:["API4 Unrestricted Resource Consumption; aumentar recursos y aplicar rate limiting global","API6 Unrestricted Access to Sensitive Business Flows; limitar el flujo de negocio (máximo de asientos retenidos por usuario), detectar automatización y exigir pago o verificación adicional","API1 BOLA; verificar que la reserva pertenezca al usuario","API8 Security Misconfiguration; desactivar el modo debug"], c:1,
          e:"No hay saturación ni acceso a datos ajenos: el abuso está en automatizar un flujo de negocio legítimo. Se mitiga con límites del propio negocio y detección de bots." },
        { t:"o", q:"Un servicio de envíos consume la API de un courier externo y usa el campo \"direccion\" de la respuesta en una consulta SQL construida por concatenación, porque \"viene de un partner confiable\". ¿Qué riesgo OWASP API aplica y qué se debe hacer?",
          op:["API10 Unsafe Consumption of APIs; validar la respuesta del tercero contra un esquema, usar consultas parametrizadas y definir timeouts","API7 SSRF; bloquear el acceso a IPs internas desde el servidor","API9 Improper Inventory Management; documentar el endpoint del courier en Swagger","No hay riesgo si la comunicación con el partner es por HTTPS"], c:0,
          e:"Los datos de una API de terceros son entrada no confiable: si el partner es comprometido, la inyección llega por ahí. HTTPS no valida el contenido." },
        { t:"o", q:"Un endpoint de transferencias consulta un servicio antifraude con este código: try: riesgo = antifraude.evaluar(tx) except TimeoutError: riesgo = \"BAJO\". ¿Qué principio se viola y cuál es la alternativa correcta?",
          op:["Fail-Safe Defaults; ante el timeout la transferencia debe rechazarse o quedar pendiente de revisión, registrando el error","Ninguno; prioriza la disponibilidad, que es parte de la tríada CIA","Encapsulación; la variable riesgo debería ser privada","Least Privilege; el servicio antifraude tiene demasiados permisos"], c:0,
          e:"Ante un fallo el sistema debe quedar en el estado seguro (denegar), no en el permisivo. Si no, basta con provocar el timeout para saltarse el antifraude." },
        { t:"o", q:"Una clase CuentaBancaria en Python expone self.saldo como atributo público y otro módulo ejecuta cuenta.saldo = -500. ¿Qué cambio aplica correctamente encapsulación para prevenir estados inválidos?",
          op:["Renombrar el atributo a self.__saldo; el name mangling hace imposible leerlo o modificarlo desde fuera, así que no se necesita nada más","Hacer el atributo privado (self.__saldo) y exponer solo métodos depositar/retirar que validen el monto y mantengan la invariante saldo >= 0","Validar el saldo en cada lugar del código que lo modifica","Validar el saldo solo en el frontend antes de enviar la operación"], c:1,
          e:"El name mangling solo renombra (_CuentaBancaria__saldo sigue accesible); la protección real está en que el estado solo cambie mediante métodos que validan." },
        { t:"o", q:"¿Cuál de estas líneas de log es la más adecuada para un endpoint de transferencias en producción?",
          op:["logger.info(f\"transfer {user.email} {password} {monto}\")","logger.info(json.dumps({\"event\": \"transfer_attempt\", \"user_id\": uid, \"monto\": monto, \"request_id\": rid}))","logger.debug(json.dumps({\"event\": \"transfer\", \"token\": jwt, \"tarjeta\": numero_tarjeta})), porque en nivel DEBUG no hay riesgo","print(request.body)"], c:1,
          e:"Log estructurado, con un evento, identificadores y request_id para correlacionar, y sin secretos (contraseñas, tokens, tarjetas) en ningún nivel." },
        { t:"o", q:"Bandit reporta B608 (posible SQL injection) en una consulta construida con f-string, pero el valor interpolado es una constante interna, no un input del usuario. ¿Cómo debe tratarse este hallazgo?",
          op:["Como vulnerabilidad crítica; bloquear el deploy hasta eliminarla","Como probable falso positivo: validarlo manualmente, documentar la justificación (por ejemplo # nosec con comentario) y, de preferencia, refactorizar a consulta parametrizada","Desactivar Bandit en todo el archivo para evitar ruido","Ignorarlo, porque DAST lo detectará si fuera real"], c:1,
          e:"Los hallazgos de SAST se triagean: se confirma a mano, se suprime de forma puntual y justificada, y lo ideal es dejar el código sin el patrón riesgoso." },
        { t:"o", q:"Bandit y CodeQL pasan en verde, pero ZAP en staging reporta que faltan los headers Content-Security-Policy y X-Frame-Options y que la cookie de sesión no tiene HttpOnly. ¿Por qué SAST no lo detectó?",
          op:["Porque Bandit está mal configurado; con las reglas correctas siempre lo detectaría","Porque son problemas de configuración que solo se ven en las respuestas de la app en ejecución (servidor, middleware, despliegue); DAST complementa a SAST","Porque son falsos positivos típicos de ZAP y deben ignorarse","Porque SAST solo analiza código JavaScript"], c:1,
          e:"SAST lee el código fuente; los headers y flags de cookies suelen depender del servidor o del despliegue y solo aparecen en las respuestas HTTP reales." },
        { t:"o", q:"En diciembre de 2021 un equipo actualizó log4j-core de 2.14.1 a 2.15.0 y cerró el ticket como \"remediado\". Según la cadena de parches de Log4Shell, ¿cuál es la evaluación correcta?",
          op:["Correcto: 2.15.0 fue la versión que corrigió CVE-2021-44228","Incompleto: 2.15.0 dejó abierta CVE-2021-45046 y siguieron más CVEs; la versión mínima con las cuatro resueltas es 2.17.1","Innecesario: bastaba con una regla de WAF que bloquee ${jndi:","Correcto, siempre que se reinicien los servidores después de actualizar"], c:1,
          e:"Cadena: 2.15.0 (44228) → 2.16.0 (45046) → 2.17.0 (45105) → 2.17.1 (44832). Los WAF se evadían con ofuscación del payload." },
        { t:"o", q:"Un equipo quiere aplicar shift-left en su pipeline Commit → Build → Test → Deploy. ¿Qué ubicación de controles es la más adecuada?",
          op:["SAST, secret scanning y SCA en el commit/PR; unit e integration tests en el build; DAST contra staging; monitoreo y alertas en producción","Todos los escaneos justo antes de producción, para no frenar a los desarrolladores","DAST en cada commit sobre el código fuente y SAST contra producción","Solo SCA, porque el 80% del código moderno proviene de dependencias"], c:0,
          e:"Cada control va donde puede funcionar: SAST/SCA sobre el código lo antes posible, DAST necesita la app corriendo (staging) y producción se vigila con monitoreo." },

        /* ---- Ejercicio 1: aplicarCupon ---- */
        { t:"r", q:"Función aplicarCupon con Test A: aplicarCupon(0, 40) y Test B: aplicarCupon(0, 200). El header y los delimitadores de bloque (SINO, FIN SI, FIN FUNCIÓN) no cuentan como líneas ejecutables y no están numerados. Señala en orden numérico las líneas que se ejecutan con el Test B, separadas por comas sin espacios.",
          cod:COD_CUPON, ej:EJ_LINEAS, r:["1,2,5,7,8,10"],
          e:"usosPrevios = 0 (no entra a 3-4); 200 no es < 50, así que va al SINO: 7 calcula 20, y en 8 20 > 30 es falso (no ejecuta 9). Termina en 10." },
        { t:"r", q:"Considerando los Tests A y B en conjunto y el pseudocódigo de la función aplicarCupon, indica el porcentaje de statement coverage con 2 decimales redondeados hacia arriba.",
          cod:COD_CUPON, ej:EJ_PORC, r:["70.00%","70,00%"],
          e:"Hay 10 líneas ejecutables. Test A cubre 1,2,5,6,10 y Test B 1,2,5,7,8,10: en conjunto 7 líneas (faltan 3, 4 y 9). 7/10 = 70.00%." },
        { t:"r", q:"Considerando el pseudocódigo de la función aplicarCupon, y que cada test prueba un conjunto de parámetros distinto, ¿cuántos tests como mínimo se necesitan para alcanzar un statement coverage del 100%?",
          cod:COD_CUPON, ej:EJ_NUM, r:["3"],
          e:"Un test con cupón usado (3-4), uno con compra < 50 (6) y uno con compra > 300 (7, 8 y 9). Esos caminos son excluyentes: 3 tests." },

        /* ---- Ejercicio 2: retirar ---- */
        { t:"r", q:"Método retirar con saldo=500 y limite_diario=800. El header y el else no cuentan como líneas ejecutables. Con Test 1: retirar(300, False) y Test 2: retirar(700, True), señala en orden numérico las líneas que se ejecutan con el Test 2, separadas por comas sin espacios.",
          cod:COD_RETIRAR, ej:EJ_LINEAS, r:["1,4,6,7"],
          e:"El token es válido (salta 2-3); 700 está entre 0 y 800 (salta 5); 700 > 500 de saldo, así que retorna en 7. Resultado: 1,4,6,7." },
        { t:"r", q:"Considerando los Tests 1 y 2 en conjunto y el código del método retirar, indica el porcentaje de statement coverage con 2 decimales redondeados hacia arriba.",
          cod:COD_RETIRAR, ej:EJ_PORC, r:["60.00%","60,00%"],
          e:"Hay 10 líneas ejecutables. Test 1 cubre 1,2,3 y Test 2 cubre 1,4,6,7: en conjunto 6 líneas (faltan 5, 8, 9 y 10). 6/10 = 60.00%." },
        { t:"r", q:"Considerando el código del método retirar, y que cada test prueba un conjunto de parámetros distinto, ¿cuántos tests como mínimo se necesitan para alcanzar un statement coverage del 100%?",
          cod:COD_RETIRAR, ej:EJ_NUM, r:["4"],
          e:"Hay 4 salidas excluyentes: DENEGADO (2-3), monto inválido (5), saldo insuficiente (7) y APROBADO (8-10). 4 tests." },

        /* ---- Ejercicio 3: firmaValida + procesarWebhook ---- */
        { t:"r", q:"Funciones firmaValida y procesarWebhook, donde FIRMA_OK es igual a calcularHMAC(\"s3cr3t\"). Los headers y las llaves de cierre no cuentan como líneas ejecutables. Con Test 1: procesarWebhook(null, \"s3cr3t\", \"pago_confirmado\") y Test 2: procesarWebhook(FIRMA_OK, \"s3cr3t\", \"pago_revertido\"), señala en orden numérico las líneas que se ejecutan con el Test 2, separadas por comas sin espacios.",
          cod:COD_WEBHOOK, ej:EJ_LINEAS, r:["1,3,4,7,10,11"],
          e:"La línea 4 llama a firmaValida: ejecuta la 1 (firma y secreto existen) y la 3 (la firma coincide). De vuelta, 7 es falsa y 10 es verdadera, así que retorna en 11." },
        { t:"r", q:"Considerando los Tests 1 y 2 en conjunto y el código de las funciones firmaValida y procesarWebhook, indica el porcentaje de statement coverage con 2 decimales redondeados hacia arriba.",
          cod:COD_WEBHOOK, ej:EJ_PORC, r:["75.00%","75,00%"],
          e:"Hay 12 líneas ejecutables. Test 1 cubre 1,2,4,5,6 y Test 2 cubre 1,3,4,7,10,11: en conjunto 9 líneas (faltan 8, 9 y 12). 9/12 = 75.00%." },
        { t:"r", q:"Considerando el código de las funciones firmaValida y procesarWebhook, y que cada test prueba un conjunto de parámetros distinto, ¿cuántos tests como mínimo se necesitan para alcanzar un statement coverage del 100%?",
          cod:COD_WEBHOOK, ej:EJ_NUM, r:["4"],
          e:"procesarWebhook tiene 4 retornos excluyentes: 401 (6), 200 (9), 202 (11) y 400 (12). El de 401 con firma nula cubre la 2 y cualquiera de los otros cubre la 3: 4 tests." }
      ]
    }

  ]
  });
})();
