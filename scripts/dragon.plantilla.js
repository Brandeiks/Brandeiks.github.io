/* ============================================================
   Dragon de jade de la portada: entra volando en ondas serpentinas
   y se posa sobre la terminal del hero. Todo es un SVG dentro de
   .terminal, estrictamente en verdes de jade y neon #00ff88.
   Inspirado en dragones de jade chinos imperiales: piedra verde
   pulida y translucida con vetas, musculatura sugerida en bandas
   de luz y sombra, escamas superpuestas en teja con profundidad,
   vientre claro segmentado con biseles, cresta dorsal de aletas,
   cabeza expresiva con cuernos ramificados, melena y bigotes
   fluidos, patas con nudillos y 4 garras agarradas a y = 260, y
   pata delantera acunando con intencion la perla en llamas (Qing).
   - Vuelo: el cuerpo afinado avanza serpenteando por una ruta fluida
     (ventanas de stroke-dasharray) y la cabeza sigue la punta. Dura
     ~3,5 s y solo se reproduce una vez, cuando la terminal se ve.
     Durante el vuelo se recorta en el borde inferior del nav.
   - Posado: silueta dinamica en S, brillo verde suave sobre la
     barra de la terminal y animaciones sutiles (respiracion ligera
     con garras fijas, bigotes, melena, cola, parpadeo, perla y
     llamas danzantes, reflejo de pulido recorriendo el cuerpo),
     pausadas automaticamente si el dragon sale de pantalla.
   - Con "reducir movimiento" aparece ya posado y quieto.
   - Entre 901 y 1279 px no se muestra: ahi el texto del hero llega
     hasta la columna de la terminal.
   NO EDITAR assets/dragon.js A MANO: se genera con scripts/generar_dragon.py
   a partir de esta plantilla (rutas en coordenadas del viewBox 0 0 420 260;
   el borde superior de la terminal esta en y = 260).
   ============================================================ */
(function () {
  var terminal = document.querySelector('#hero .terminal');
  if (!terminal || !window.requestAnimationFrame) return;

  var css = ''
    + '.terminal.con-dragon{overflow:visible;}'
    + '.terminal.con-dragon .terminal-bar{border-radius:3px 3px 0 0;}'
    + '@media(max-width:900px){.terminal.con-dragon{margin-top:calc(3rem + min(62%, 285px));}}'
    + '@media(min-width:901px) and (max-width:1279px){.dragon{display:none;}}'
    + '.dragon{position:absolute;left:0;bottom:100%;width:100%;max-width:460px;height:auto;overflow:visible;pointer-events:none;z-index:3;}'
    // cuerpo en vuelo (trazos afinados)
    + '.dr-capa{fill:none;stroke-linecap:round;stroke-linejoin:round;}'
    + '.dr-halo{stroke:#00ff88;opacity:.08;stroke-linecap:butt;}'
    + '.dr-borde{stroke:#00ff88;opacity:.88;}'
    + '.dr-jade{stroke:#0d5b3b;}'
    + '.dr-nucleo{stroke:#1d9664;}'
    + '.dr-vetas{stroke:#65f0b4;stroke-width:6.2;opacity:.22;}'
    + '.dr-pulido{stroke:#a8ffd8;stroke-width:3.6;opacity:.16;}'
    + '.dr-luz{stroke:#e4fff2;stroke-width:1.25;opacity:.46;}'
    + '.dr-vuelo-grano{fill:none;stroke:#b8ffe0;stroke-width:1.9;stroke-linecap:round;opacity:.48;}'
    + '.dr-vuelo-grano.sombra{stroke:#031c12;opacity:.55;stroke-width:2.2;}'
    // cuerpo esculpido de jade posado (volumen muscular, vientre, escamas superpuestas, cresta)
    + '.dr-cuerpo-halo{fill:none;stroke:#00ff88;stroke-width:10;opacity:.06;stroke-linejoin:round;}'
    + '.dr-cuerpo-base{fill:#073c26;}'
    + '.dr-musculo-medio{fill:#147f53;opacity:.88;}'
    + '.dr-cuerpo-luz{fill:#2fc885;opacity:.52;}'
    + '.dr-cuerpo-especular{fill:#9dffda;opacity:.24;}'
    + '.dr-sombra-nucleo{fill:#02160e;opacity:.56;}'
    + '.dr-cuerpo-sombra{fill:#010f09;opacity:.58;}'
    + '.dr-vientre{fill:url(#dr-vientre-g);}'
    + '.dr-vientre-linea{fill:none;stroke:#042618;stroke-width:.95;opacity:.72;stroke-linecap:round;}'
    + '.dr-vientre-placas{fill:none;stroke:#042416;stroke-width:.9;opacity:.7;stroke-linecap:round;}'
    + '.dr-vientre-luz{fill:none;stroke:#b8ffe0;stroke-width:.75;opacity:.52;stroke-linecap:round;}'
    + '.dr-veta-posado{fill:none;stroke:#80ffc6;stroke-width:4;opacity:.16;stroke-linecap:round;stroke-linejoin:round;}'
    // escamas superpuestas en teja con profundidad
    + '.dr-escama-tejas{fill:#094a30;fill-opacity:.42;stroke:#02180f;stroke-width:.95;stroke-linejoin:round;}'
    + '.dr-escama-bisel{fill:none;stroke:#88ffca;stroke-width:.82;opacity:.56;stroke-linecap:round;stroke-linejoin:round;}'
    + '.dr-pulido-dorsal{fill:none;stroke:#dcfff0;stroke-width:1.45;opacity:.52;stroke-linecap:round;}'
    + '.dr-cuerpo-borde{fill:none;stroke:#00ff88;stroke-width:1.45;opacity:.88;stroke-linejoin:round;stroke-linecap:round;}'
    + '.dr-cresta{fill:url(#dr-cresta-g);stroke:#00ff88;stroke-width:1.1;stroke-linejoin:round;}'
    + '.dr-cresta-luz{fill:none;stroke:#b8ffe0;stroke-width:.82;opacity:.58;stroke-linecap:round;}'
    // penacho de la cola
    + '.dr-cola-fondo{fill:#073c26;stroke:#00ff88;stroke-width:1;stroke-linejoin:round;}'
    + '.dr-cola-main{fill:url(#dr-cresta-g);stroke:#00ff88;stroke-width:1.25;stroke-linejoin:round;}'
    + '.dr-cola-claro{fill:#3cd492;opacity:.76;}'
    + '.dr-cola-nervio{fill:none;stroke:#ceffea;stroke-width:.95;opacity:.62;stroke-linecap:round;}'
    + '.dr-cola-onda{transform-origin:0 0;}'
    // patas con nudillos, falanges y garras marcadas
    + '.dr-pata{fill:url(#dr-pata-g);stroke:#00ff88;stroke-width:1.25;stroke-linejoin:round;}'
    + '.dr-pata-luz{fill:none;stroke:#98ffd2;stroke-width:1.15;opacity:.45;stroke-linecap:round;}'
    + '.dr-pata-lejos{fill:url(#dr-pata-lejos-g);stroke:#00ff88;stroke-width:1.15;stroke-linejoin:round;}'
    + '.dr-mechon{fill:#0d5c3c;stroke:#00ff88;stroke-width:1;stroke-linejoin:round;}'
    + '.dr-mechon-lejos{fill:#073b26;stroke:#00ff88;stroke-width:.9;stroke-linejoin:round;}'
    + '.dr-espiral{fill:none;stroke:#78ffbf;stroke-width:1.05;opacity:.86;stroke-linecap:round;}'
    + '.dr-dedos{fill:url(#dr-dedo-g);stroke:#00ff88;stroke-width:.95;stroke-linejoin:round;}'
    + '.dr-dedos-atras{fill:#08452c;stroke:#00ff88;stroke-width:.9;stroke-linejoin:round;}'
    + '.dr-dedos-frente{fill:url(#dr-dedo-g);stroke:#00ff88;stroke-width:.95;stroke-linejoin:round;}'
    + '.dr-nudillos-luz{fill:none;stroke:#c8ffe8;stroke-width:1.05;opacity:.78;stroke-linecap:round;}'
    + '.dr-garra-poly{fill:url(#dr-garra-g);stroke:#00ff88;stroke-width:.8;stroke-linejoin:round;}'
    + '.dr-garra-lejos{fill:#a8ffd8;stroke:#00ff88;stroke-width:.75;stroke-linejoin:round;}'
    + '.dr-garra-luz{fill:none;stroke:#ffffff;stroke-width:.75;opacity:.82;stroke-linecap:round;}'
    + '.dr-sombra-garra{fill:#020d08;opacity:.72;}'
    // cabeza imperial esculpida de jade
    + '.dr-cabeza-in{transform:scale({{CABEZA_ESCALA}});transform-origin:0 0;}'
    + '.dr-craneo{fill:url(#dr-cabeza-g);}'
    + '.dr-craneo-luz{fill:url(#dr-luz-g);}'
    + '.dr-craneo-sombra{fill:#042416;opacity:.48;}'
    + '.dr-boca-int{fill:#02150d;}'
    + '.dr-lengua{fill:#147a50;stroke:#00ff88;stroke-width:.55;opacity:.85;}'
    + '.dr-contorno{fill:none;stroke:#00ff88;stroke-width:1.35;stroke-linejoin:round;stroke-linecap:round;}'
    + '.dr-linea{fill:none;stroke:#00ff88;stroke-width:1.1;stroke-linecap:round;stroke-linejoin:round;}'
    + '.dr-ceja-placa{fill:url(#dr-ceja-g);stroke:#00ff88;stroke-width:1.05;stroke-linejoin:round;}'
    + '.dr-ceja-luz{fill:none;stroke:#d8ffef;stroke-width:1.15;opacity:.78;stroke-linecap:round;}'
    + '.dr-melena{fill:url(#dr-cabeza-g);stroke:#00ff88;stroke-width:1.1;stroke-linejoin:round;}'
    + '.dr-melena.fondo{fill:#063622;}.dr-melena.claro{fill:#28b87b;}'
    + '.dr-melena-onda{transform-origin:8px -4px;}'
    + '.dr-melena-onda.atras{transform-origin:6px -12px;}'
    + '.dr-surco{fill:none;stroke:#b4ffe0;stroke-width:.82;opacity:.62;stroke-linecap:round;}'
    + '.dr-brillo-cabeza{fill:none;stroke:#e2fff2;stroke-width:1.2;opacity:.52;stroke-linecap:round;}'
    + '.dr-colmillo{fill:#f0fff8;stroke:#0a5a39;stroke-width:.45;stroke-linejoin:round;}'
    + '.dr-cuerno{fill:url(#dr-cuerno-g);stroke:#00ff88;stroke-width:1.1;stroke-linejoin:round;}'
    + '.dr-cuerno.atras{fill:#0a5235;stroke:#00ff88;stroke-width:.95;opacity:.92;}'
    + '.dr-cuerno-luz{fill:none;stroke:#eafff5;stroke-width:.88;opacity:.72;stroke-linecap:round;}'
    + '.dr-barba{fill:#0a4d32;stroke:#00ff88;stroke-width:.95;stroke-linejoin:round;}'
    + '.dr-cuenca{fill:#02160d;opacity:.92;}'
    + '.dr-ojo-halo{fill:url(#dr-ojo-halo-g);opacity:.88;}'
    + '.dr-ojo{fill:url(#dr-ojo-g);transform-origin:42px -12.5px;}'
    + '.dr-pupila{fill:#01120b;}'
    + '.dr-ojo-brillo{fill:#ffffff;opacity:.95;}'
    // bigotes ahusados que fluyen con naturalidad
    + '.dr-bigote{fill:#00ff88;opacity:.92;transform-origin:73px -5px;}'
    + '.dr-bigote.b2{fill:#6effbe;opacity:.82;transform-origin:68px -0.5px;}'
    // perla en llamas elaborada e integracion con la terminal
    + '.dr-perla-halo{fill:url(#dr-perla-halo-g);}'
    + '.dr-perla-aro{fill:none;stroke:#78ffc2;stroke-width:1.05;opacity:.58;stroke-linecap:round;}'
    + '.dr-llama-ext{fill:url(#dr-llama-g);opacity:.86;}'
    + '.dr-llama-in{fill:#dcfff0;opacity:.76;}'
    + '.dr-perla-veta{fill:none;stroke:#ffffff;stroke-width:1.1;opacity:.65;stroke-linecap:round;}'
    + '.dr-chispa{fill:#c8ffe8;opacity:.85;}'
    + '.dr-brillo{fill:none;stroke:#eafff5;stroke-width:3;stroke-linecap:round;opacity:0;stroke-dasharray:38 {{LARGO_MAS}};stroke-dashoffset:44;}'
    + '.dr-destello{stroke:#00ff88;stroke-width:2.2;opacity:0;}'
    + '.dr-posa-borde{fill:none;stroke:#00ff88;stroke-width:1.45;opacity:.48;stroke-linecap:round;}'
    + '.dr-cuerpo-respira{transform-origin:220px 258px;}'
    + '.dr-brazo-respira{transform-origin:340px 186px;}'
    // estados
    + '.dr-vuelo{visibility:hidden;opacity:1;transition:opacity .35s ease;}'
    + '.dr-cabeza{visibility:hidden;}'
    + '.dragon.volando .dr-vuelo,.dragon.volando .dr-cabeza,.dragon.posado .dr-cabeza{visibility:visible;}'
    + '.dragon.posado .dr-vuelo{visibility:hidden;opacity:0;}'
    + '.dr-final{visibility:hidden;opacity:0;transition:opacity .45s ease;}'
    + '.dragon.posado .dr-final{visibility:visible;opacity:1;}'
    + '.dr-tarde{opacity:0;transition:opacity .65s ease;}'
    + '.dragon.posado .dr-tarde{opacity:1;}'
    + '.dragon.posado .dr-t2{transition-delay:.16s;}.dragon.posado .dr-t3{transition-delay:.32s;}'
    // animaciones sutiles en reposo (60fps: solo transform, opacity y un stroke-dashoffset)
    + '.dragon.posado .dr-destello{animation:dr-destello 1.1s ease-out;}'
    + '.dragon.posado .dr-posa-luz{animation:dr-pulso-luz 4.6s ease-in-out infinite alternate;}'
    + '.dragon.posado .dr-cuerpo-respira{animation:dr-respira-cuerpo 4.6s ease-in-out infinite alternate;}'
    + '.dragon.posado .dr-cabeza-in{animation:dr-respira-cabeza 4.6s ease-in-out infinite alternate;}'
    + '.dragon.posado .dr-brazo-respira{animation:dr-respira-brazo 4.6s ease-in-out infinite alternate;}'
    + '.dragon.posado .dr-brillo{opacity:.68;animation:dr-brillo 7.4s linear 1.2s infinite;}'
    + '.dragon.posado .dr-bigote{animation:dr-bigote 3.9s ease-in-out infinite alternate;}'
    + '.dragon.posado .dr-bigote.b2{animation-duration:4.8s;animation-delay:-1.5s;}'
    + '.dragon.posado .dr-melena-onda{animation:dr-melena 4.3s ease-in-out infinite alternate;}'
    + '.dragon.posado .dr-melena-onda.atras{animation-duration:5.1s;animation-delay:-1.2s;}'
    + '.dragon.posado .dr-cola-onda{animation:dr-cola 4.9s ease-in-out infinite alternate;}'
    + '.dragon.posado .dr-ojo{animation:dr-parpadeo 5.8s ease-in-out 2s infinite;}'
    + '.dragon.posado .dr-ojo-halo{animation:dr-ojo-pulso 3.8s ease-in-out infinite alternate;}'
    + '.dragon.posado .dr-perla{animation:dr-flota 3.0s ease-in-out infinite alternate;}'
    + '.dragon.posado .dr-perla-halo{animation:dr-perla-pulso 3.0s ease-in-out infinite alternate;}'
    + '.dragon.posado .dr-perla-aro-g{animation:dr-gira 9s linear infinite;}'
    + '.dragon.posado .dr-llamas-dansa{animation:dr-llama-baila 2.2s ease-in-out infinite alternate;}'
    + '.dragon.posado .dr-chispas{animation:dr-chispas 2.8s ease-in-out infinite alternate;}'
    + '@keyframes dr-destello{0%{opacity:0;}25%{opacity:.92;}100%{opacity:0;}}'
    + '@keyframes dr-pulso-luz{from{opacity:.72;}to{opacity:1;}}'
    + '@keyframes dr-respira-cuerpo{from{transform:scaleY(1);}to{transform:scaleY(1.012);}}'
    + '@keyframes dr-respira-cabeza{from{transform:scale({{CABEZA_ESCALA}}) translate(0,0) rotate(0deg);}to{transform:scale({{CABEZA_ESCALA}}) translate(0,-1.3px) rotate(-1.2deg);}}'
    + '@keyframes dr-respira-brazo{from{transform:translateY(0) rotate(0deg);}to{transform:translateY(-1.4px) rotate(.9deg);}}'
    + '@keyframes dr-brillo{from{stroke-dashoffset:44;}to{stroke-dashoffset:-{{LARGO}};}}'
    + '@keyframes dr-bigote{from{transform:rotate(-5deg);}to{transform:rotate(6deg);}}'
    + '@keyframes dr-melena{from{transform:rotate(-2.4deg);}to{transform:rotate(2.8deg);}}'
    + '@keyframes dr-cola{from{transform:rotate(-2.2deg);}to{transform:rotate(2.6deg);}}'
    + '@keyframes dr-parpadeo{0%,92%,100%{transform:scaleY(1);}95%{transform:scaleY(.08);}}'
    + '@keyframes dr-ojo-pulso{from{opacity:.68;}to{opacity:1;}}'
    + '@keyframes dr-flota{from{transform:translateY(-1.4px);}to{transform:translateY(1.4px);}}'
    + '@keyframes dr-perla-pulso{from{transform:scale(.93);opacity:.78;}to{transform:scale(1.1);opacity:1;}}'
    + '@keyframes dr-gira{to{transform:rotate(360deg);}}'
    + '@keyframes dr-llama-baila{from{transform:scaleY(.94) skewX(-3deg);}to{transform:scaleY(1.07) skewX(3deg);}}'
    + '@keyframes dr-chispas{from{transform:translateY(1.5px);opacity:.45;}to{transform:translateY(-2.5px);opacity:1;}}'
    + '.dragon.quieto *{animation-play-state:paused!important;}'
    + '@media(prefers-reduced-motion:reduce){.dragon *{animation:none!important;transition:none!important;}}';

  var CABEZA_FINAL = '{{CABEZA_TR}}';
  var RUTA = '{{RUTA}}';
  var POSE = '{{POSE}}';

  // Tramos del cuerpo en vuelo para un afinado organico de cola a pecho y cuello
  var TRAMOS = [
    { desde: 0,   hasta: 18,   k: 0.20 },
    { desde: 10,  hasta: 38,   k: 0.34 },
    { desde: 26,  hasta: 62,   k: 0.50 },
    { desde: 46,  hasta: 96,   k: 0.68 },
    { desde: 78,  hasta: 150,  k: 0.84 },
    { desde: 130, hasta: 375,  k: 1.02 },
    { desde: 335, hasta: null, k: 0.86 }
  ];
  var ANCHOS = { 'dr-halo': 32, 'dr-borde': 22, 'dr-jade': 19.2, 'dr-nucleo': 12.6 };
  var capaVuelo = function (nombre, soloCuerpo) {
    var h = '';
    TRAMOS.forEach(function (t, i) {
      if (soloCuerpo && i < 3) return;
      h += '<path class="dr-capa ' + nombre + ' dr-vuelo" data-tramo="' + i + '" style="stroke-width:'
        + +(ANCHOS[nombre] * t.k).toFixed(2) + '" d="' + RUTA + '"/>';
    });
    return h;
  };
  var patronVuelo = function (clase) {
    return '<path class="dr-capa ' + clase + ' dr-vuelo dr-patron" d="' + RUTA + '"/>';
  };

  var svg = ''
    + '<svg class="dragon" viewBox="0 0 420 260" aria-hidden="true" focusable="false">'
    + '<defs>'
    // degradados de jade tallado (estrictamente verdes de jade + #00ff88)
    + '<linearGradient id="dr-luz-g" x1="0" y1="0" x2="0" y2="1">'
    + '<stop offset="0" stop-color="#90ffce" stop-opacity=".48"/><stop offset=".6" stop-color="#2bd188" stop-opacity=".16"/><stop offset="1" stop-color="#12754c" stop-opacity="0"/></linearGradient>'
    + '<linearGradient id="dr-vientre-g" x1="0" y1="0" x2="0" y2="1">'
    + '<stop offset="0" stop-color="#9effd6" stop-opacity=".68"/><stop offset=".55" stop-color="#3ed492" stop-opacity=".52"/><stop offset="1" stop-color="#1b8a5a" stop-opacity=".42"/></linearGradient>'
    + '<linearGradient id="dr-cresta-g" x1="0" y1="0" x2="0" y2="1">'
    + '<stop offset="0" stop-color="#68f5b6"/><stop offset=".55" stop-color="#178a5b"/><stop offset="1" stop-color="#08452c"/></linearGradient>'
    + '<linearGradient id="dr-pata-g" x1="0" y1="0" x2="0" y2="1">'
    + '<stop offset="0" stop-color="#32c484"/><stop offset=".5" stop-color="#13784f"/><stop offset="1" stop-color="#073a25"/></linearGradient>'
    + '<linearGradient id="dr-dedo-g" x1="0" y1="0" x2="0" y2="1">'
    + '<stop offset="0" stop-color="#3ad490"/><stop offset=".6" stop-color="#147c52"/><stop offset="1" stop-color="#09462d"/></linearGradient>'
    + '<linearGradient id="dr-pata-lejos-g" x1="0" y1="0" x2="0" y2="1">'
    + '<stop offset="0" stop-color="#1a8d5e"/><stop offset=".55" stop-color="#0c5436"/><stop offset="1" stop-color="#052a1b"/></linearGradient>'
    + '<linearGradient id="dr-cabeza-g" x1="0" y1="0" x2="0" y2="1">'
    + '<stop offset="0" stop-color="#4ee6a2"/><stop offset=".42" stop-color="#1c9865"/><stop offset=".8" stop-color="#0b5537"/><stop offset="1" stop-color="#052e1d"/></linearGradient>'
    + '<linearGradient id="dr-ceja-g" x1="0" y1="0" x2="0" y2="1">'
    + '<stop offset="0" stop-color="#78ffc2"/><stop offset="1" stop-color="#158054"/></linearGradient>'
    + '<linearGradient id="dr-cuerno-g" x1="1" y1="1" x2="0" y2="0">'
    + '<stop offset="0" stop-color="#117049"/><stop offset=".52" stop-color="#4ae09d"/><stop offset="1" stop-color="#d2ffea"/></linearGradient>'
    + '<linearGradient id="dr-garra-g" x1="0" y1="0" x2="0" y2="1">'
    + '<stop offset="0" stop-color="#58e8a8"/><stop offset=".52" stop-color="#ceffea"/><stop offset="1" stop-color="#f6fffb"/></linearGradient>'
    + '<linearGradient id="dr-llama-g" x1="0" y1="1" x2="0" y2="0">'
    + '<stop offset="0" stop-color="#00ff88" stop-opacity=".95"/><stop offset=".6" stop-color="#5cffb4" stop-opacity=".75"/><stop offset="1" stop-color="#d8fff0" stop-opacity=".2"/></linearGradient>'
    + '<radialGradient id="dr-ojo-g" cx="44%" cy="40%" r="62%">'
    + '<stop offset="0" stop-color="#ffffff"/><stop offset=".42" stop-color="#ceffea"/><stop offset="1" stop-color="#00ff88"/></radialGradient>'
    + '<radialGradient id="dr-ojo-halo-g" cx="50%" cy="50%" r="50%">'
    + '<stop offset="0" stop-color="#00ff88" stop-opacity=".72"/><stop offset=".5" stop-color="#00ff88" stop-opacity=".24"/><stop offset="1" stop-color="#00ff88" stop-opacity="0"/></radialGradient>'
    + '<radialGradient id="dr-perla-g" cx="35%" cy="32%" r="68%">'
    + '<stop offset="0" stop-color="#ffffff"/><stop offset=".26" stop-color="#d2ffeb"/><stop offset=".62" stop-color="#00ff88"/><stop offset=".88" stop-color="#0b7a4c"/><stop offset="1" stop-color="#053d26"/></radialGradient>'
    + '<radialGradient id="dr-perla-halo-g" cx="50%" cy="50%" r="50%">'
    + '<stop offset="0" stop-color="#00ff88" stop-opacity=".42"/><stop offset=".48" stop-color="#00ff88" stop-opacity=".14"/><stop offset="1" stop-color="#00ff88" stop-opacity="0"/></radialGradient>'
    // brillo verde suave integrado sobre la barra superior de la terminal (y = 260)
    + '<radialGradient id="dr-posa-glow" cx="50%" cy="45%" r="50%">'
    + '<stop offset="0" stop-color="#00ff88" stop-opacity=".28"/><stop offset=".52" stop-color="#00ff88" stop-opacity=".1"/><stop offset="1" stop-color="#00ff88" stop-opacity="0"/></radialGradient>'
    + '<radialGradient id="dr-pata-glow" cx="50%" cy="50%" r="50%">'
    + '<stop offset="0" stop-color="#00ff88" stop-opacity=".42"/><stop offset=".6" stop-color="#00ff88" stop-opacity=".14"/><stop offset="1" stop-color="#00ff88" stop-opacity="0"/></radialGradient>'
    + '<clipPath id="dr-recorte"><rect x="-3000" y="-3000" width="6000" height="6000"/></clipPath>'
    + '</defs>'

    // 1. Integracion con la barra superior de la terminal (brillo verde suave bajo el dragon)
    + '<g class="dr-final dr-tarde dr-posa-luz">'
    + '<ellipse cx="212" cy="262" rx="192" ry="22" fill="url(#dr-posa-glow)"/>'
    + '<ellipse cx="{{PATA_TRAS_X}}" cy="261" rx="36" ry="9.5" fill="url(#dr-pata-glow)"/>'
    + '<ellipse cx="{{PATA_DEL_X}}" cy="261" rx="38" ry="9.5" fill="url(#dr-pata-glow)"/>'
    + '<line class="dr-posa-borde" x1="50" y1="260" x2="360" y2="260"/>'
    + '</g>'
    + '<line class="dr-destello" x1="0" y1="260" x2="420" y2="260"/>'

    // 2. Pata delantera lejana sosteniendo con intencion la perla en llamas (en 3 capas: brazo/dedos traseros -> perla -> dedos frontales con nudillos)
    + '<g class="dr-final dr-tarde dr-t2"><g class="dr-brazo-respira">'
    + '<path class="dr-mechon-lejos" d="{{BRAZO_MECHON}}"/>'
    + '<path class="dr-pata-lejos" d="{{BRAZO_ALZADO}}"/>'
    + '<path class="dr-pata-luz" d="{{BRAZO_LUZ}}"/>'
    + '<path class="dr-espiral" d="{{BRAZO_ESPIRAL}}"/>'
    + '<path class="dr-dedos-atras" d="{{BRAZO_DEDOS_ATRAS}}"/>'
    + '<path class="dr-garra-lejos" d="{{BRAZO_GARRAS_ATRAS}}"/>'
    // Perla en llamas elaborada acunada dentro de la garra
    + '<g class="dr-tarde dr-t3" transform="translate({{PERLA_X}} {{PERLA_Y}})"><g class="dr-perla">'
    + '<circle class="dr-perla-halo" r="24"/>'
    // aro de energia en volutas jade orbitando la perla
    + '<g class="dr-perla-aro-g">'
    + '<path class="dr-perla-aro" d="M-13,-5 A14,14 0 0,1 6,-12.5 M13,5 A14,14 0 0,1 -6,12.5"/>'
    + '</g>'
    // llamas imperiales asimetricas barridas hacia arriba-izquierda (sin tapar la mandibula)
    + '<g class="dr-llamas-dansa">'
    + '<path class="dr-llama-ext" d="M-3,-8 C-10,-14 -13,-22 -9,-28 C-9,-21 -3,-18 -2,-10 C2,-15 5,-19 3,-24 C8,-18 7,-10 3,-6 Z"/>'
    + '<path class="dr-llama-ext" d="M-7,-3 C-15,-6 -20,-13 -17,-19 C-15,-13 -10,-12 -6,-7 Z"/>'
    + '<path class="dr-llama-ext" d="M6,-3 C12,-7 15,-12 13,-17 C10,-12 8,-10 4,-6 Z"/>'
    + '<path class="dr-llama-in" d="M-3,-8 C-8,-13 -9,-19 -7,-23 C-6,-17 -2,-15 -1,-9 Z"/>'
    + '<path class="dr-llama-in" d="M-7,-4 C-12,-7 -15,-11 -13,-15 C-11,-11 -8.5,-10 -5.5,-7 Z"/>'
    + '</g>'
    // esfera de jade translucido con brillo cristalino y reflejo interno
    + '<circle r="9.4" fill="url(#dr-perla-g)" stroke="#88ffca" stroke-width=".7"/>'
    + '<path class="dr-perla-veta" d="M-5.2,-2.2 A6.2,6.2 0 0,1 2.2,-6.0"/>'
    + '<path fill="none" stroke="#00ff88" stroke-width=".9" opacity=".65" stroke-linecap="round" d="M5.8,3.2 A6.8,6.8 0 0,1 -3.4,6.2"/>'
    + '<circle cx="-3.1" cy="-3.4" r="1.8" fill="#ffffff" opacity=".9"/>'
    // chispas ascendentes sutiles
    + '<g class="dr-chispas">'
    + '<circle class="dr-chispa" cx="-11" cy="-16" r="1.0"/>'
    + '<circle class="dr-chispa" cx="9" cy="-21" r="1.15"/>'
    + '<circle class="dr-chispa" cx="14" cy="-9" r=".85"/>'
    + '</g>'
    + '</g></g>'
    // dedos frontales con nudillos cerrandose por delante del borde inferior de la perla
    + '<path class="dr-dedos-frente" d="{{BRAZO_DEDOS_FRENTE}}"/>'
    + '<path class="dr-nudillos-luz" d="{{BRAZO_NUDILLOS}}"/>'
    + '<path class="dr-garra-poly" d="{{BRAZO_GARRAS_FRENTE}}"/>'
    + '</g></g>'

    // 3. Cuerpo en vuelo (ventanas sobre RUTA, recortado bajo el nav)
    + capaVuelo('dr-halo', true)
    + capaVuelo('dr-borde') + capaVuelo('dr-jade') + capaVuelo('dr-nucleo')
    + patronVuelo('dr-vetas') + patronVuelo('dr-pulido') + patronVuelo('dr-luz')
    + '<path class="dr-vuelo-grano sombra dr-vuelo dr-patron" transform="translate(.5 .9)" d="' + RUTA + '"/>'
    + '<path class="dr-vuelo-grano dr-vuelo dr-patron" d="' + RUTA + '"/>'

    // 4. Cuerpo esculpido de jade posado (respira pivoteando en y = 258 para mantener garras fijas)
    + '<g class="dr-final"><g class="dr-cuerpo-respira">'
    // cresta dorsal tallada
    + '<g class="dr-tarde">'
    + '<path class="dr-cresta" d="{{CRESTA}}"/>'
    + '<path class="dr-cresta-luz" d="{{CRESTA_LUZ}}"/>'
    + '</g>'
    // penacho tallado de la cola
    + '<g class="dr-tarde" transform="{{COLA_TR}}"><g class="dr-cola-onda">'
    + '<path class="dr-cola-fondo" d="{{COLA_FONDO}}"/>'
    + '<path class="dr-cola-main" d="{{COLA_MAIN}}"/>'
    + '<path class="dr-cola-claro" d="{{COLA_CLARO}}"/>'
    + '<path class="dr-cola-fondo" d="{{COLA_RAMA}}"/>'
    + '<path class="dr-cola-nervio" d="{{COLA_NERVIO}}"/>'
    + '</g></g>'
    // volumen muscular cilindrico de jade (base -> musculo -> luz dorsal -> especular -> surco de sombra)
    + '<path class="dr-cuerpo-halo" d="{{CUERPO}}"/>'
    + '<path class="dr-cuerpo-base" d="{{CUERPO}}"/>'
    + '<path class="dr-musculo-medio" d="{{MUSCULO_MEDIO}}"/>'
    + '<path class="dr-cuerpo-luz" d="{{LUZ_CUERPO}}"/>'
    + '<path class="dr-cuerpo-especular" d="{{ESPECULAR_CUERPO}}"/>'
    + '<path class="dr-veta-posado" d="{{VETA_JADE}}"/>'
    + '<path class="dr-sombra-nucleo" d="{{SOMBRA_NUCLEO}}"/>'
    + '<path class="dr-cuerpo-sombra" d="{{SOMBRA_CUERPO}}"/>'
    // vientre claro con placas transversales talladas y biseladas
    + '<path class="dr-vientre" d="{{VIENTRE_CUERPO}}"/>'
    + '<path class="dr-vientre" d="{{VIENTRE_CUELLO}}"/>'
    + '<path class="dr-vientre-linea" d="{{COSTURA_VIENTRE}}"/>'
    + '<path class="dr-vientre-placas" d="{{PLACAS_SOMBRA}}"/>'
    + '<path class="dr-vientre-luz" d="{{PLACAS_LUZ}}"/>'
    // escamas superpuestas en teja con profundidad y bisel luminoso
    + '<path class="dr-escama-tejas" d="{{ESCAMAS_TEJAS}}"/>'
    + '<path class="dr-escama-bisel" d="{{ESCAMAS_BISEL}}"/>'
    // pulido dorsal y contorno neon
    + '<path class="dr-pulido-dorsal" d="{{PULIDO_DORSAL}}"/>'
    + '<path class="dr-cuerpo-borde" d="{{CUERPO}}"/>'
    // reflejo de luz recorriendo la piedra pulida
    + '<path class="dr-brillo" d="' + POSE + '"/>'
    + '</g></g>'

    // 5. Patas de apoyo con muslo/antebrazo, nudillos marcados y 4 garras agarrando y = 260
    + '<g class="dr-final dr-tarde dr-t2">'
    + '<ellipse class="dr-sombra-garra" cx="{{PATA_TRAS_X}}" cy="260.4" rx="20" ry="2.4"/>'
    + '<ellipse class="dr-sombra-garra" cx="{{PATA_DEL_X}}" cy="260.4" rx="21" ry="2.4"/>'
    + '<path class="dr-mechon" d="{{MECHONES_PATAS}}"/>'
    + '<path class="dr-pata" d="{{PATAS_APOYO}}"/>'
    + '<path class="dr-pata-luz" d="{{PATAS_LUZ}}"/>'
    + '<path class="dr-espiral" d="{{ESPIRALES_PATAS}}"/>'
    + '<path class="dr-dedos" d="{{DEDOS_POLY}}"/>'
    + '<path class="dr-nudillos-luz" d="{{NUDILLOS_LUZ}}"/>'
    + '<path class="dr-garra-poly" d="{{GARRAS_POLY}}"/>'
    + '<path class="dr-garra-luz" d="{{GARRAS_LUZ}}"/>'
    + '</g>'

    // 6. Cabeza imperial de jade (mira hacia +x, cuello en 0,0; conserva .dr-cabeza > g para halloween.js)
    // El sombrero de halloween.js se ancla en (33, -22.4), justo sobre la coronilla entre cuernos y ceja.
    + '<g clip-path="url(#dr-recorte)"><g class="dr-cabeza" transform="' + CABEZA_FINAL + '"><g class="dr-cabeza-in">'
    // cuerno trasero ramificado hacia atras
    + '<path class="dr-cuerno atras" d="M21,-18 C13,-28 0,-34 -18,-36 C-22,-36 -25,-34 -27,-32 C-19,-32 -10,-31 -2,-28 C-5,-33 -6,-38 -3,-42 C-8,-38 -10,-33 -9,-27 C0,-24 9,-21 16,-15 Z"/>'
    + '<path class="dr-cuerno atras" d="M6,-29 C5,-35 7,-40 11,-43 C4,-40 1,-35 2,-28 Z"/>'
    // melena trasera fluida con ondeo suave
    + '<g class="dr-melena-onda atras">'
    + '<path class="dr-melena fondo" d="M16,-16 C2,-29 -17,-34 -42,-28 C-30,-23 -19,-18 -9,-13 C-19,-14 -31,-14 -45,-9 C-30,-6 -16,-4 -3,-3 Z"/>'
    + '<path class="dr-melena fondo" d="M5,7 C-8,12 -22,17 -38,16 C-24,20 -11,18 4,12 Z"/>'
    + '</g>'
    // cuerno principal de ciervo ramificado hacia atras (2 puntas + rama principal sinuosa)
    + '<path class="dr-cuerno" d="M24,-19 C17,-30 5,-38 -12,-41 C-19,-42 -25,-42 -30,-39 C-22,-39 -14,-38 -5,-34 C3,-31 9,-26 14,-20 L21,-16 Z"/>'
    + '<path class="dr-cuerno" d="M10,-31 C8,-38 9,-44 13,-48 C5,-44 2,-38 4,-30 Z"/>'
    + '<path class="dr-cuerno" d="M-6,-38 C-9,-43 -9,-47 -6,-50 C-12,-47 -14,-42 -12,-37 Z"/>'
    + '<path class="dr-cuerno-luz" d="M20,-21 C12,-30 0,-36 -22,-39 M8,-34 C7,-39 8,-43 11,-46 M-8,-40 C-10,-43 -10,-46 -8,-48"/>'
    // barba fluida tallada bajo la mandibula
    + '<path class="dr-barba" d="M51,14 C44,21 36,25 25,27 C32,20 37,16 40,12 Z"/>'
    + '<path class="dr-barba" d="M38,13 C29,21 18,26 5,25 C14,19 20,15 25,11 Z"/>'
    + '<path class="dr-barba" d="M24,11 C13,17 1,19 -12,18 C-2,14 5,10 12,8 Z"/>'
    // interior oscuro de la boca + lengua de jade sutil
    + '<path class="dr-boca-int" d="M22,3 L68,1 L63,11 L22,11 Z"/>'
    + '<path class="dr-lengua" d="M32,8.5 C42,6.2 52,6.8 59,9.2 C50,10.5 40,10.2 32,8.5 Z"/>'
    // mandibula marcada con quijada y menton tallado
    + '<path class="dr-craneo" d="M-8,6.5 C6,6.8 18,7.2 28,7.4 C43,7.8 56,8.8 66,9.5 C71,10 71,13.4 67,15.2 C58,18 42,17.6 25,15.4 C13,14 2,12.2 -8,10.4 Z"/>'
    + '<path class="dr-craneo-sombra" d="M18,12.5 C34,15 50,15.8 65,14.2 C56,17.4 40,17.2 24,15 Z"/>'
    + '<path class="dr-contorno" d="M2,11.8 C10,13 17,14.4 25,15.4 C42,17.6 58,18 67,15.2 C71,13.4 71,10 66,9.5 C56,8.8 43,7.8 28,7.4 C19,7.2 10,7 2,6.8"/>'
    + '<path class="dr-brillo-cabeza" d="M28,13.6 C42,15.2 55,15.4 64.5,13.5"/>'
    // colmillos inferiores afilados
    + '<path class="dr-colmillo" d="M59,9.4 L61.6,4.0 L64,9.6 Z M50,8.8 L51.8,5.4 L53.6,8.9 Z M42,8.4 L43.4,5.8 L44.8,8.5 Z"/>'
    // craneo superior esculpido, puente nasal marcado y hocico alargado con labio festoneado
    + '<path class="dr-craneo" d="M-9,-9 C2,-16 14,-20 25,-20.6 C31,-21 36,-22.6 44,-22.2 C50,-21.8 54,-16.8 59,-14.4 C66,-14.2 73,-17.2 81,-15.5 C86.5,-14.2 88.5,-9.4 86,-4.6 C83.8,-0.8 78.5,0.6 72,0.5 C66,0.4 61,1.6 55,1.6 C48,1.8 42,3.2 33,4.6 C20,5.8 8,6.5 -9,6.5 Z"/>'
    + '<path class="dr-craneo-luz" d="M2,-13 C12,-18 24,-20 38,-21 C47,-21.2 53,-16.4 60,-14 C68,-13.6 75,-15.8 82,-14 C85,-13 85,-9.6 80.5,-8.6 C69,-7.6 54,-8.2 40,-9.6 C26,-11 13,-10 2,-8 Z"/>'
    + '<path class="dr-craneo-sombra" d="M16,2 C30,1.2 46,0 62,-1.2 C72,-1.8 80,-2.8 85,-4.6 C82.5,-0.8 77,0.4 71,0.5 C58,1.4 45,3 32,4.5 C24,5.2 18,5.5 14,5 Z"/>'
    + '<path class="dr-contorno" d="M2,-14.5 C10,-18.5 18,-20.3 25,-20.6 C31,-21 36,-22.6 44,-22.2 C50,-21.8 54,-16.8 59,-14.4 C66,-14.2 73,-17.2 81,-15.5 C86.5,-14.2 88.5,-9.4 86,-4.6 C83.8,-0.8 78.5,0.6 72,0.5 C66,0.4 61,1.6 55,1.6 C48,1.8 42,3.2 33,4.6 C22,5.6 12,6.1 2,6.3"/>'
    // colmillos superiores curvos y afilados
    + '<path class="dr-colmillo" d="M68,0.4 L70.8,7.6 L73.6,-0.2 Z M57.6,1.4 L59.8,6.4 L62,1.2 Z M48.2,2.5 L49.8,5.8 L51.4,2.3 Z"/>'
    // detalles tallados del hocico: voluta ruyi, fosa nasal profunda, arrugas del hocico y espiral de mejilla
    + '<path class="dr-linea" d="M85,-6.4 C90.5,-9.4 91.5,-15.4 86.5,-18.6 C82,-21 77.5,-17.4 80,-14"/>'
    + '<path class="dr-boca-int" d="M71.5,-10.6 C74.2,-12.8 78,-11.6 78.2,-8.8 C75.6,-7.6 72.6,-8.2 71.5,-10.6 Z"/>'
    + '<path class="dr-linea" d="M71,-10.2 C74,-13.4 79,-12 79,-8.4"/>'
    + '<path class="dr-linea" d="M58,-11.4 C63,-11 67.5,-11.8 71.5,-13.8 M56,-8.2 C61,-8.2 66,-8.6 70,-9.6"/>'
    + '<path class="dr-linea" d="M25,3.2 C19.5,-0.6 21.5,-7.2 27.6,-7 C32.2,-6.8 33.2,-2 29.8,0.2"/>'
    + '<path class="dr-brillo-cabeza" d="M12,-16.8 C22,-19.2 32,-20 42,-20 M62,-13 C69,-13.4 76,-14.8 81.5,-13.4"/>'
    // ojo brillante y fiero bajo placa de ceja esculpida
    + '<circle class="dr-ojo-halo" cx="42" cy="-12.5" r="11.5"/>'
    + '<path class="dr-cuenca" d="M31,-12.8 Q42,-20.2 53,-13.4 Q42,-7 31,-12.8 Z"/>'
    + '<g class="dr-ojo">'
    + '<path d="M33,-12.6 Q42,-18.6 51,-13.2 Q42,-8.2 33,-12.6 Z"/>'
    + '<path class="dr-pupila" d="M41.8,-16.5 Q43.8,-12.6 41.8,-9.1 Q39.8,-12.6 41.8,-16.5 Z"/>'
    + '<circle class="dr-ojo-brillo" cx="44.8" cy="-14.4" r="1.35"/>'
    + '<circle class="dr-ojo-brillo" cx="39.2" cy="-11.4" r=".65"/>'
    + '</g>'
    + '<path class="dr-ceja-placa" d="M30,-16.5 C36,-23.5 46,-24.2 54.5,-16.2 C51,-15.2 46,-17.8 41,-17.8 C36,-17.8 33,-16 30,-16.5 Z"/>'
    + '<path class="dr-ceja-luz" d="M32,-17.4 Q42.5,-23.4 52.8,-16.6"/>'
    // melena frontal fluida en ondas de seda/llama (en capas con nervaduras)
    + '<g class="dr-melena-onda">'
    + '<path class="dr-melena" d="M15,-13 C3,-22 -12,-26 -34,-21 C-21,-17 -12,-13 -2,-7 C2,-5 7,-4 12,-5 Z"/>'
    + '<path class="dr-melena claro" d="M12,-6 C-3,-11 -20,-13 -41,-8 C-27,-4 -15,-1 -1,2 C4,3 8,2 12,0 Z"/>'
    + '<path class="dr-melena" d="M12,1 C-4,1 -20,4 -37,9 C-23,11 -10,10 5,7 Z"/>'
    + '<path class="dr-melena fondo" d="M12,7 C0,12 -12,17 -26,20 C-13,20 -2,17 9,11 Z"/>'
    + '<path class="dr-surco" d="M9,-11 C-3,-17 -16,-20 -29,-19.5 M8,-3 C-6,-7 -20,-8 -34,-7 M8,4 C-6,5 -18,7 -30,8.5"/>'
    + '</g>'
    // bigotes largos ahusados en S fluida (finos como seda, sin cruzarse con la perla)
    + '<path class="dr-bigote" d="M72,-6.2 C86,-16 102,-14 114,-5 C122,1 131,-1 137,-9 C132,1 122,4 113,-2.5 C101,-11 87,-12 73,-4.5 Z"/>'
    + '<path class="dr-bigote b2" d="M67,-1.2 C80,3 92,10 105,8 C113,7 119,12 117,20 C117,13 111,10 104,11 C91,12.5 79,6 66.5,0.2 Z"/>'
    + '</g></g></g>'
    + '</svg>';

  var estilo = document.createElement('style');
  estilo.setAttribute('data-dragon', '');
  estilo.textContent = css;
  document.head.appendChild(estilo);
  terminal.classList.add('con-dragon');
  terminal.insertAdjacentHTML('afterbegin', svg);

  var dragon = terminal.querySelector('.dragon');
  var tramosVuelo = [].slice.call(dragon.querySelectorAll('.dr-vuelo[data-tramo]'));
  var patronesVuelo = [].slice.call(dragon.querySelectorAll('.dr-vuelo.dr-patron'));
  var ruta = tramosVuelo[0];
  var poseRef = dragon.querySelector('.dr-brillo');
  var cabeza = dragon.querySelector('.dr-cabeza');
  var recorte = dragon.querySelector('#dr-recorte rect');
  tramosVuelo.concat(patronesVuelo).forEach(function (c) { c.setAttribute('clip-path', 'url(#dr-recorte)'); });
  var reducir = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var volado = false, terminalLista = false, visible = false;
  var tramoDe = function (c) { return TRAMOS[+c.getAttribute('data-tramo')]; };

  var patron = function (desde, hasta, secuencia, fin) {
    if (secuencia === 'continuo') return Math.max(1, hasta - desde) + ' ' + fin;
    var a = [], x = desde, i = 0;
    while (true) {
      var raya = secuencia[i % secuencia.length], hueco = secuencia[(i + 1) % secuencia.length];
      if (x + raya + hueco > hasta) break;
      a.push(raya, hueco); x += raya + hueco; i += 2;
    }
    if (!a.length) return '1 ' + fin;
    a[a.length - 1] += fin;
    return a.join(' ');
  };
  var PATRONES = {
    'dr-vetas': [18, 12, [24, 9, 8, 14, 32, 10, 12, 16, 18, 8]],
    'dr-pulido': [44, 8, 'continuo'],
    'dr-luz': [34, 8, 'continuo'],
    'dr-vuelo-grano': [26, 12, [0.01, 7.2]]
  };
  var clavePatron = function (c) {
    for (var k in PATRONES) if (c.classList.contains(k)) return k;
  };

  function posar() {
    recorte.setAttribute('y', -3000);
    cabeza.setAttribute('transform', CABEZA_FINAL);
    dragon.classList.remove('volando');
    dragon.classList.add('posado');
  }

  // Con "reducir movimiento" aparece ya posado y quieto desde el primer instante
  if (reducir) {
    posar();
    return;
  }

  function volar() {
    var total, largo;
    try {
      total = ruta.getTotalLength();
      largo = poseRef.getTotalLength();
    } catch (e) { total = 0; }
    if (!total || !largo) { posar(); return; }
    var lejos = total + largo + 240;
    var ventana = function (c) {
      var t = tramoDe(c);
      var fin = t.hasta === null ? largo : Math.min(largo, t.hasta);
      return Math.max(1, fin - t.desde) + ' ' + lejos;
    };
    tramosVuelo.forEach(function (c) { c.style.strokeDasharray = ventana(c); });
    patronesVuelo.forEach(function (c) {
      var p = PATRONES[clavePatron(c)];
      c.desde = p[0];
      c.style.strokeDasharray = patron(p[0], largo - p[1], p[2], lejos);
    });
    var colocar = function (s) {
      var base = s - largo;
      tramosVuelo.forEach(function (c) { c.style.strokeDashoffset = -(base + tramoDe(c).desde); });
      patronesVuelo.forEach(function (c) { c.style.strokeDashoffset = -(base + c.desde); });
    };

    var giro = null;
    var ponerCabeza = function (s, dt, u) {
      var p = ruta.getPointAtLength(s);
      var a = ruta.getPointAtLength(Math.max(0, s - 2.5));
      var b = ruta.getPointAtLength(Math.min(total, s + 2.5));
      var ang = Math.atan2(b.y - a.y, b.x - a.x);
      var objetivo = Math.cos(ang) < 0 ? -1 : 1;
      if (giro === null) giro = objetivo;
      else giro += Math.max(-dt * 24, Math.min(dt * 24, objetivo - giro));
      var sy = Math.abs(giro) < 0.28 ? (giro < 0 ? -0.28 : 0.28) : giro;
      var amort = u < 0.78 ? 1 : Math.max(0, (1 - u) / 0.22);
      var vaiven = Math.sin(u * Math.PI * 6) * 4.5 * amort;
      cabeza.setAttribute(
        'transform',
        'translate(' + p.x.toFixed(1) + ' ' + p.y.toFixed(1) + ') rotate('
          + (ang * 180 / Math.PI + vaiven).toFixed(1) + ') scale(1 ' + sy.toFixed(2) + ')'
      );
    };

    var menu = document.querySelector('nav'), caja = dragon.getBoundingClientRect();
    if (menu && caja.height) {
      recorte.setAttribute('y', ((menu.getBoundingClientRect().bottom - caja.top) * 260 / caja.height).toFixed(1));
    }

    colocar(0);
    ponerCabeza(0, 0, 0);
    dragon.classList.add('volando');

    var DURA = 3500, t0 = null, antes = 0;
    function paso(ts) {
      if (t0 === null) { t0 = ts; antes = ts; }
      var u = Math.min(1, (ts - t0) / DURA);
      var ease = u < 0.14
        ? 0.14 * Math.pow(u / 0.14, 1.45)
        : 0.14 + 0.86 * (1 - Math.pow(1 - (u - 0.14) / 0.86, 2.35));
      var s = total * ease;
      colocar(s);
      ponerCabeza(s, Math.min(0.05, (ts - antes) / 1000), u);
      antes = ts;
      if (u < 1) requestAnimationFrame(paso); else posar();
    }
    requestAnimationFrame(paso);
  }

  function intentar() {
    if (!volado && terminalLista && visible) { volado = true; volar(); }
  }
  terminal.addEventListener('animationend', function (e) {
    if (e.target === terminal) { terminalLista = true; intentar(); }
  });
  setTimeout(function () { terminalLista = true; intentar(); }, 2600);

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entradas) {
      visible = entradas[0].isIntersecting;
      dragon.classList.toggle('quieto', !visible);
      intentar();
    }, { threshold: 0.3 }).observe(dragon);
  } else { visible = true; }
})();
