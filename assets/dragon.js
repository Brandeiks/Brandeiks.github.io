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
    + '.dr-cabeza-in{transform:scale(1.2);transform-origin:0 0;}'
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
    + '.dr-brillo{fill:none;stroke:#eafff5;stroke-width:3;stroke-linecap:round;opacity:0;stroke-dasharray:38 562.2;stroke-dashoffset:44;}'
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
    + '@keyframes dr-respira-cabeza{from{transform:scale(1.2) translate(0,0) rotate(0deg);}to{transform:scale(1.2) translate(0,-1.3px) rotate(-1.2deg);}}'
    + '@keyframes dr-respira-brazo{from{transform:translateY(0) rotate(0deg);}to{transform:translateY(-1.4px) rotate(.9deg);}}'
    + '@keyframes dr-brillo{from{stroke-dashoffset:44;}to{stroke-dashoffset:-512.2;}}'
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

  var CABEZA_FINAL = 'translate(304 119) rotate(168.2) scale(1 -1)';
  var RUTA = 'M760,24 C721.7,14 683.5,-7.6 645,-6 C605.2,-4.4 565.2,34.5 525,36 C485.2,37.5 444.7,2.2 405,4 C364.7,5.8 324.3,47 285,48 C247.7,49 209,11.9 175,14 C144.5,15.8 114.6,38.4 90,52 C69.4,63.4 48.5,73.1 36,88 C25,101.1 17.2,119 16,134 C14.9,147.6 19.5,163.7 26,174 C31.6,183 42.9,186.1 50,194 C57.7,202.5 61.9,216.9 70,224 C77,230.1 85.6,234.2 94,236 C102.3,237.8 111.7,238.2 120,235 C129.9,231.1 138.7,218.2 148,211 C156.7,204.3 164.7,194.2 174,193 C183.4,191.8 194.4,198.8 204,204 C214.4,209.6 223.4,220.3 234,226 C244.1,231.5 255.2,236.7 266,238 C276.5,239.2 286.7,236.6 298,234 C311.2,231 328.3,227.8 340,220 C351.5,212.3 362.4,200 368,188 C373.4,176.6 376,161.6 374,150 C372.2,139.1 365.9,125.9 358,120 C350.8,114.6 339.2,114.1 330,114 C321.2,113.9 312.7,117.3 304,119';
  var POSE = 'M50,194 C57.7,202.5 61.9,216.9 70,224 C77,230.1 85.6,234.2 94,236 C102.3,237.8 111.7,238.2 120,235 C129.9,231.1 138.7,218.2 148,211 C156.7,204.3 164.7,194.2 174,193 C183.4,191.8 194.4,198.8 204,204 C214.4,209.6 223.4,220.3 234,226 C244.1,231.5 255.2,236.7 266,238 C276.5,239.2 286.7,236.6 298,234 C311.2,231 328.3,227.8 340,220 C351.5,212.3 362.4,200 368,188 C373.4,176.6 376,161.6 374,150 C372.2,139.1 365.9,125.9 358,120 C350.8,114.6 339.2,114.1 330,114 C321.2,113.9 312.7,117.3 304,119';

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
    + '<ellipse cx="118.5" cy="261" rx="36" ry="9.5" fill="url(#dr-pata-glow)"/>'
    + '<ellipse cx="293.8" cy="261" rx="38" ry="9.5" fill="url(#dr-pata-glow)"/>'
    + '<line class="dr-posa-borde" x1="50" y1="260" x2="360" y2="260"/>'
    + '</g>'
    + '<line class="dr-destello" x1="0" y1="260" x2="420" y2="260"/>'

    // 2. Pata delantera lejana sosteniendo con intencion la perla en llamas (en 3 capas: brazo/dedos traseros -> perla -> dedos frontales con nudillos)
    + '<g class="dr-final dr-tarde dr-t2"><g class="dr-brazo-respira">'
    + '<path class="dr-mechon-lejos" d="M314,203 C321,211 331,216 342,214 C332,209 325,205 320,199 Z M304,201 C310,208 319,212 327,211 C319,207 313,203 309,198 Z"/>'
    + '<path class="dr-pata-lejos" d="M354,190 C342,202 326,208 310,204 C296,200 282,193 266,187 C260,185 255,182 254,177 C254,172 259,170 265,172 C281,177 296,185 310,189 C322,192 334,186 348,176 C354,173 358,180 354,190 Z"/>'
    + '<path class="dr-pata-luz" d="M344,183 C330,192 316,195 304,191 C289,186 276,180 262,176"/>'
    + '<path class="dr-espiral" d="M309,195 C313,191 319,194 317,198 C315,201 311,200 312,197"/>'
    + '<path class="dr-dedos-atras" d="M258,174 Q251,165 245,161 Q241,159 238,160.5 L240,163.5 Q245,165.5 250,171 L256,177 Z M256,177 Q247,172.5 240,172 L239.5,175 Q247,175.5 255,179.5 Z"/>'
    + '<path class="dr-garra-lejos" d="M239,160 Q231,156.5 226.5,160.5 Q232.5,161 239.5,163.2 Z M240.5,172 Q232,170 227,173.5 Q233,174.5 240,175 Z"/>'
    // Perla en llamas elaborada acunada dentro de la garra
    + '<g class="dr-tarde dr-t3" transform="translate(236 170)"><g class="dr-perla">'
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
    + '<path class="dr-dedos-frente" d="M257,179.5 Q249,183 240,181.5 Q235,180 231,177.5 L233,175 Q238,177.5 243,178 Q250,179 256,177 Z M258,181.5 Q251,188 242,187.5 Q238,186.5 234.5,184 L236.5,181.5 Q240.5,184 244.5,184 Q250.5,184.5 256,180 Z"/>'
    + '<path class="dr-nudillos-luz" d="M244,163 Q246.5,161 249.5,163 M240,181.5 Q243,180 246,181.5 M244,187 Q247,185.5 250,187"/>'
    + '<path class="dr-garra-poly" d="M232.5,175 Q225.5,171.5 222.5,166.5 Q225.5,173.5 231,177.8 Z M236,181.5 Q229.5,180 225.5,176 Q229.5,182 234.8,184.2 Z"/>'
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
    + '<path class="dr-cresta" d="M68.1,218 Q69.4,213.8 65.7,204.7 Q65.6,210.4 62.9,209.5 Z M75,224.4 Q75.2,220 69.2,212.2 Q70.5,217.7 67.7,217.6 Z M83.4,229.1 Q82.7,224.5 75.2,218.1 Q77.7,223.4 74.8,224 Z M92.7,231.8 Q91.4,227 82.9,221.9 Q86.1,227 83.3,228.4 Z M102.6,232.6 Q100.4,227.6 91.2,224 Q95.3,228.9 92.7,231 Z M112.5,231.9 Q109.3,227 99.5,225.1 Q104.5,229.5 102.5,232.3 Z M121.4,228.7 Q116.9,224.7 106.9,225.6 Q113.1,228.6 112,232.1 Z M128,222.1 Q122,219.6 112.9,223.7 Q120,224.7 120.4,228.6 Z M134.8,213.8 Q128.2,211.4 119.3,216.3 Q126.9,216.9 127.8,220.9 Z M143.1,204.9 Q136.3,201.6 126.9,205.7 Q134.7,207.2 135.6,211.5 Z M151.9,196.8 Q144.8,193.3 135.3,197.3 Q143.4,199 144.4,203.5 Z M161.9,188.6 Q155.1,184.3 145.2,187.3 Q153.2,190 153.9,194.6 Z M177.6,184 Q173.9,176.6 163.8,174.2 Q169.4,180.6 167.7,185.1 Z M193.5,188.3 Q193.5,179.9 185.8,173.1 Q187.7,181.5 184.1,184.8 Z M205.5,194.6 Q206.8,186.2 200,178.4 Q200.7,187 196.7,189.8 Z M216.7,201.6 Q218.7,193.4 212.7,185 Q212.7,193.6 208.4,196 Z M226.9,210.2 Q229.6,202.4 224.4,193.5 Q223.6,202 219.2,203.8 Z M236,217.6 Q238.1,209.8 232.3,201.3 Q232.2,209.7 228,211.7 Z M245.7,222.8 Q246.4,215 239.3,207.6 Q240.6,215.7 236.8,218.2 Z M256.1,227.4 Q256.1,219.8 248.3,213.2 Q250.4,220.9 246.9,223.6 Z M266.6,230 Q265.3,222.7 256.5,217.6 Q259.8,224.6 256.9,227.7 Z M276.7,229.7 Q273.7,223.2 264,220.6 Q268.9,226.3 266.7,229.9 Z M287.4,227.4 Q283.4,221.8 273.3,220.9 Q279.1,225.5 277.5,229.2 Z M299,224.4 Q294.9,219.2 284.9,218.9 Q290.7,222.9 289.3,226.6 Z M311.1,221.5 Q307,216.7 297.1,216.7 Q302.8,220.3 301.4,223.8 Z M322.5,218 Q318.2,213.9 308.4,214.8 Q314.2,217.6 313,220.9 Z M332.6,212.9 Q327.8,209.4 318.2,211.7 Q324.4,213.7 323.5,217.1 Z M381.2,187.6 Q385.7,192.8 384,202.6 Q381.1,196.1 377.1,196.8 Z M385.5,173 Q391.9,177.5 392.6,187.6 Q387.5,181.5 383.1,182.7 Z M387,157.7 Q395.7,161.1 399,170.9 Q391.4,165.7 386.5,167.7 Z M384.1,141.7 Q394.2,142.6 400.4,151.2 Q390.9,148.3 386.2,151.5 Z M377.2,127.8 Q387.1,126.6 395.1,133.6 Q385.2,132.8 381.3,136.9 Z M367.9,116.1 Q376.6,112.9 385.9,118 Q376.5,119.2 374.1,124 Z M353.8,107.6 Q359.8,101.5 370.2,102.2 Q362.8,106.9 362.9,111.8 Z M339.1,105.8 Q342.8,99.5 352.8,97.7 Q347.3,103.1 349,107 Z M326.3,106.1 Q329.2,100.8 339,98.6 Q334.1,103.2 336.3,106.1 Z"/>'
    + '<path class="dr-cresta-luz" d="M66,214.1 Q69.4,213.8 66.4,208.2 M72,221.2 Q75.2,220 70.8,215.4 M79.8,226.6 Q82.7,224.5 77.5,221 M88.7,229.9 Q91.4,227 85.6,224.4 M98.3,231.5 Q100.4,227.6 94.3,226.2 M108,231.6 Q109.3,227 103,226.7 M117.1,229.7 Q116.9,224.7 110.7,226.3 M124.3,224.6 Q122,219.6 116.8,223.2 M131.3,216.5 Q128.2,211.4 123.4,215.5 M139.3,207.2 Q136.3,201.6 131.1,205.3 M148.1,199.1 Q144.8,193.3 139.6,196.9 M157.9,190.6 Q155.1,184.3 149.6,187.5 M173.2,183.7 Q173.9,176.6 167.5,176.6 M189.6,186 Q193.5,179.9 187.9,176.9 M202,191.8 Q206.8,186.2 201.6,182.5 M213.5,198.4 Q218.7,193.4 213.9,189.2 M224,206.8 Q229.6,202.4 225.3,197.8 M232.9,214.4 Q238.1,209.8 233.5,205.5 M242.1,220.1 Q246.4,215 241.1,211.5 M252.3,225 Q256.1,219.8 250.5,216.8 M262.5,228.2 Q265.3,222.7 259.3,220.7 M272.3,229 Q273.7,223.2 267.4,222.8 M282.9,227.4 Q283.4,221.8 277.1,222.4 M294.5,224.5 Q294.9,219.2 288.6,220.2 M306.6,221.7 Q307,216.7 300.8,217.8 M318.1,218.4 Q318.2,213.9 312.1,215.4 M328.2,213.9 Q327.8,209.4 322,211.8 M380.4,192.1 Q385.7,192.8 383.5,198.7 M385.5,177.5 Q391.9,177.5 391,183.8 M387.9,162.2 Q395.7,161.1 396.1,167.4 M386.1,145.8 Q394.2,142.6 396.3,148.6 M379.9,131.4 Q387.1,126.6 390.5,131.9 M371.3,119 Q376.6,112.9 381.2,117.3 M358.2,108.7 Q359.8,101.5 365.9,103.4 M343.5,105.6 Q342.8,99.5 349.1,99.6 M330.7,105.4 Q329.2,100.8 335.5,100.4"/>'
    + '</g>'
    // penacho tallado de la cola
    + '<g class="dr-tarde" transform="translate(50 194) rotate(50.1)"><g class="dr-cola-onda">'
    + '<path class="dr-cola-fondo" d="M2,-1 C-7,-9 -16,-13 -24,-10 C-16,-5 -10,-2 -2,2 Z"/>'
    + '<path class="dr-cola-main" d="M3,0 C-5,-12 -14,-23 -26,-29 C-21,-18 -18,-9 -21,-1 C-13,-4 -7,-2 -1,3 Z"/>'
    + '<path class="dr-cola-claro" d="M2,1 C-5,-5 -13,-14 -17,-25 C-10,-16 -5,-7 1,2 Z"/>'
    + '<path class="dr-cola-fondo" d="M1,2 C-8,4 -15,8 -21,13 C-13,10 -6,8 2,4 Z"/>'
    + '<path class="dr-cola-nervio" d="M0,0 C-7,-9 -14,-17 -22,-24 M-1,1 C-7,3 -13,6 -17,10"/>'
    + '</g></g>'
    // volumen muscular cilindrico de jade (base -> musculo -> luz dorsal -> especular -> surco de sombra)
    + '<path class="dr-cuerpo-halo" d="M51.4,192.8 L54.7,196.7 L57.6,200.9 L60.3,205.1 L63,209.2 L65.7,213.2 L68.4,217 L71.3,220.3 L74.7,223.2 L78.5,225.6 L82.6,227.6 L86.9,229.2 L91.3,230.2 L95.8,230.9 L100.3,231.3 L104.7,231.4 L109,231.1 L113.1,230.6 L116.9,229.4 L120.1,227.7 L123.2,225.1 L126.2,221.9 L129.2,218.3 L132.3,214.5 L135.5,210.6 L139.2,206.6 L143.1,203 L146.4,199.9 L150,196.6 L153.9,193.1 L158.4,189.6 L163.8,186.1 L170.8,183.5 L178.4,182.9 L185.2,184 L191,185.9 L196.2,188.1 L201,190.5 L205.4,192.9 L209.8,195.4 L214.7,198.5 L219.1,201.9 L223.1,205.2 L226.9,208.5 L230.4,211.6 L233.9,214.3 L237.2,216.7 L241.1,218.9 L245.2,221.1 L249.3,223.1 L253.5,224.8 L257.6,226.3 L261.6,227.4 L265.6,228.2 L269.5,228.4 L273.5,228.3 L277.6,227.8 L281.9,227 L286.4,225.9 L291,224.8 L295.8,223.5 L300.6,222.4 L305.3,221.3 L310,220.2 L314.4,218.9 L318.7,217.5 L322.8,215.8 L326.6,214 L330.1,211.9 L333.2,209.7 L336.3,207.1 L339.3,204.2 L342.2,201.2 L344.9,198.1 L347.6,194.8 L350.1,191.5 L352.4,188.2 L354.3,184.7 L355.9,181.3 L357.3,177.6 L358.4,173.8 L359.2,169.8 L359.9,165.9 L360.3,162 L360.5,158.2 L360.6,154.5 L360.5,151 L360.1,147.3 L359.4,143.4 L358.3,139.5 L356.9,135.9 L355.2,132.5 L353.1,129.8 L351.1,128.1 L348.7,126.7 L345.4,125.4 L341.6,124.4 L337.3,123.7 L332.8,123.3 L328.5,123.2 L324.6,123.6 L320.4,124.3 L315.8,125.3 L310.9,126.5 L305.8,127.6 L302.2,110.4 L306.7,109.3 L311.3,108.1 L316.3,106.7 L321.8,105.5 L327.7,104.8 L333.2,104.8 L338.5,104.8 L344.1,105 L349.9,105.7 L356.1,107.2 L362.5,110.3 L368.1,114.7 L372.5,119.5 L376.2,124.3 L379.5,129.3 L382.4,134.4 L384.9,139.9 L386.9,145.7 L388.2,151.9 L388.8,158.1 L388.6,164.1 L387.9,170 L386.8,175.8 L385.3,181.4 L383.4,186.9 L381.1,192.4 L378.4,197.8 L375.3,202.8 L372.1,207.6 L368.5,212.1 L364.7,216.3 L360.6,220.2 L356.3,223.8 L351.7,227.2 L346.7,230.3 L341.3,233.1 L335.9,235.3 L330.6,237.1 L325.4,238.6 L320.2,240 L315.2,241.2 L310.2,242.3 L305.3,243.4 L300.5,244.4 L295.7,245.4 L290.7,246.3 L285.5,247.2 L280.1,247.9 L274.4,248.2 L268.5,248.1 L262.6,247.3 L256.9,246 L251.6,244.4 L246.4,242.5 L241.5,240.4 L236.7,238.2 L232.1,235.9 L227.3,233.3 L222.5,230.3 L218.1,227.1 L214,223.9 L210.2,220.8 L206.5,218 L203,215.5 L199.6,213.4 L195.4,211.1 L191.2,208.8 L187.1,206.7 L183.4,204.9 L179.9,203.6 L176.9,202.9 L174.8,202.9 L172.5,203.6 L169.6,205.3 L166.3,207.8 L162.8,210.9 L159.1,214.2 L154.8,217.5 L151.2,220.1 L147.7,222.9 L144,225.9 L140.2,229.2 L136.2,232.5 L131.8,235.8 L126.8,238.9 L121.1,241.3 L115.5,242.7 L109.8,243.4 L104.2,243.4 L98.8,242.6 L93.6,241.4 L88.5,239.7 L83.6,237.5 L78.9,234.9 L74.5,232.1 L70.2,228.9 L66.2,225.3 L62.8,221.1 L60.2,216.6 L57.9,212 L55.9,207.5 L53.8,203.2 L51.4,199 L48.6,195.2 Z"/>'
    + '<path class="dr-cuerpo-base" d="M51.4,192.8 L54.7,196.7 L57.6,200.9 L60.3,205.1 L63,209.2 L65.7,213.2 L68.4,217 L71.3,220.3 L74.7,223.2 L78.5,225.6 L82.6,227.6 L86.9,229.2 L91.3,230.2 L95.8,230.9 L100.3,231.3 L104.7,231.4 L109,231.1 L113.1,230.6 L116.9,229.4 L120.1,227.7 L123.2,225.1 L126.2,221.9 L129.2,218.3 L132.3,214.5 L135.5,210.6 L139.2,206.6 L143.1,203 L146.4,199.9 L150,196.6 L153.9,193.1 L158.4,189.6 L163.8,186.1 L170.8,183.5 L178.4,182.9 L185.2,184 L191,185.9 L196.2,188.1 L201,190.5 L205.4,192.9 L209.8,195.4 L214.7,198.5 L219.1,201.9 L223.1,205.2 L226.9,208.5 L230.4,211.6 L233.9,214.3 L237.2,216.7 L241.1,218.9 L245.2,221.1 L249.3,223.1 L253.5,224.8 L257.6,226.3 L261.6,227.4 L265.6,228.2 L269.5,228.4 L273.5,228.3 L277.6,227.8 L281.9,227 L286.4,225.9 L291,224.8 L295.8,223.5 L300.6,222.4 L305.3,221.3 L310,220.2 L314.4,218.9 L318.7,217.5 L322.8,215.8 L326.6,214 L330.1,211.9 L333.2,209.7 L336.3,207.1 L339.3,204.2 L342.2,201.2 L344.9,198.1 L347.6,194.8 L350.1,191.5 L352.4,188.2 L354.3,184.7 L355.9,181.3 L357.3,177.6 L358.4,173.8 L359.2,169.8 L359.9,165.9 L360.3,162 L360.5,158.2 L360.6,154.5 L360.5,151 L360.1,147.3 L359.4,143.4 L358.3,139.5 L356.9,135.9 L355.2,132.5 L353.1,129.8 L351.1,128.1 L348.7,126.7 L345.4,125.4 L341.6,124.4 L337.3,123.7 L332.8,123.3 L328.5,123.2 L324.6,123.6 L320.4,124.3 L315.8,125.3 L310.9,126.5 L305.8,127.6 L302.2,110.4 L306.7,109.3 L311.3,108.1 L316.3,106.7 L321.8,105.5 L327.7,104.8 L333.2,104.8 L338.5,104.8 L344.1,105 L349.9,105.7 L356.1,107.2 L362.5,110.3 L368.1,114.7 L372.5,119.5 L376.2,124.3 L379.5,129.3 L382.4,134.4 L384.9,139.9 L386.9,145.7 L388.2,151.9 L388.8,158.1 L388.6,164.1 L387.9,170 L386.8,175.8 L385.3,181.4 L383.4,186.9 L381.1,192.4 L378.4,197.8 L375.3,202.8 L372.1,207.6 L368.5,212.1 L364.7,216.3 L360.6,220.2 L356.3,223.8 L351.7,227.2 L346.7,230.3 L341.3,233.1 L335.9,235.3 L330.6,237.1 L325.4,238.6 L320.2,240 L315.2,241.2 L310.2,242.3 L305.3,243.4 L300.5,244.4 L295.7,245.4 L290.7,246.3 L285.5,247.2 L280.1,247.9 L274.4,248.2 L268.5,248.1 L262.6,247.3 L256.9,246 L251.6,244.4 L246.4,242.5 L241.5,240.4 L236.7,238.2 L232.1,235.9 L227.3,233.3 L222.5,230.3 L218.1,227.1 L214,223.9 L210.2,220.8 L206.5,218 L203,215.5 L199.6,213.4 L195.4,211.1 L191.2,208.8 L187.1,206.7 L183.4,204.9 L179.9,203.6 L176.9,202.9 L174.8,202.9 L172.5,203.6 L169.6,205.3 L166.3,207.8 L162.8,210.9 L159.1,214.2 L154.8,217.5 L151.2,220.1 L147.7,222.9 L144,225.9 L140.2,229.2 L136.2,232.5 L131.8,235.8 L126.8,238.9 L121.1,241.3 L115.5,242.7 L109.8,243.4 L104.2,243.4 L98.8,242.6 L93.6,241.4 L88.5,239.7 L83.6,237.5 L78.9,234.9 L74.5,232.1 L70.2,228.9 L66.2,225.3 L62.8,221.1 L60.2,216.6 L57.9,212 L55.9,207.5 L53.8,203.2 L51.4,199 L48.6,195.2 Z"/>'
    + '<path class="dr-musculo-medio" d="M57.7,201.3 L60.7,205.9 L63.7,210.5 L66.6,214.8 L69.7,218.8 L73.2,222.2 L77.3,225.1 L81.8,227.4 L86.5,229.2 L91.4,230.4 L96.3,231.2 L101.3,231.6 L106.1,231.6 L110.8,231.2 L115.3,230.3 L119.1,228.6 L122.6,226 L126,222.5 L129.3,218.6 L132.7,214.4 L136.4,210.1 L140.6,205.7 L144.6,202.1 L148.4,198.6 L152.5,194.8 L157.2,190.9 L162.9,187.1 L170.2,184.1 L178.6,183.3 L185.8,184.6 L192.1,186.7 L197.7,189.3 L202.7,191.9 L207.5,194.6 L212.8,197.7 L217.8,201.4 L222.3,205.1 L226.5,208.7 L230.4,212.1 L234.2,215.1 L238,217.6 L242.5,220.1 L247.1,222.4 L251.6,224.5 L256.2,226.3 L260.8,227.6 L265.2,228.5 L269.5,228.8 L274,228.7 L278.6,228 L283.4,227 L288.5,225.8 L293.7,224.5 L299,223.2 L304.3,222 L309.4,220.8 L314.4,219.4 L319.1,217.8 L323.7,216 L327.8,213.9 L331.6,211.6 L335,208.9 L338.4,205.8 L341.6,202.5 L344.8,199.1 L356.7,210.3 L352.7,214.2 L348.4,217.9 L343.8,221.3 L338.9,224.4 L333.8,226.9 L328.5,229 L323.2,230.7 L317.9,232.2 L312.5,233.6 L307.2,234.8 L301.9,236 L296.6,237.2 L291.2,238.3 L285.8,239.4 L280.3,240.3 L274.7,240.8 L269,240.8 L263.3,240.1 L257.7,238.9 L252.4,237.2 L247.1,235.2 L242.1,232.9 L237.1,230.5 L232.2,227.9 L227.4,224.9 L222.9,221.6 L218.6,218.1 L214.4,214.6 L210.3,211.3 L206,208.3 L201.4,205.7 L196.7,203.1 L191.9,200.6 L187.2,198.3 L182.4,196.5 L177.6,195.5 L173,195.8 L168.6,197.5 L164.3,200.3 L160.3,203.7 L156.2,207.3 L152.1,210.9 L147.8,214.2 L143.8,217.7 L139.9,221.5 L136,225.3 L132,229 L127.6,232.6 L122.7,235.6 L117.3,237.6 L111.8,238.7 L106.1,239 L100.5,238.6 L95.1,237.6 L89.7,236.2 L84.5,234.2 L79.5,231.8 L74.8,228.9 L70.4,225.5 L66.4,221.6 L63.2,217 L60.5,212.3 L57.9,207.4 L55.4,202.7 Z M371.2,207.8 L373.8,204.2 L376.2,200.4 L378.5,196.4 L380.6,192.2 L382.4,188 L384,183.7 L385.3,179.3 L386.4,175 L387.3,170.5 L387.9,166 L388.2,161.4 L388.2,156.6 L387.7,151.8 L386.7,147 L385.3,142.4 L383.5,138 L381.5,133.9 L379.3,129.9 L376.8,126 L374.1,122.2 L371.1,118.5 L367.6,114.8 L363.4,111.3 L358.5,108.6 L353.6,106.9 L348.9,105.9 L344.4,105.4 L340,105.2 L335.8,105.2 L331.8,105.2 L327.3,105.2 L322.7,105.7 L318.4,106.6 L314.4,107.6 L310.6,108.6 L307,109.6 L309.6,120.1 L313.3,119.2 L317,118.2 L320.7,117.4 L324.3,116.8 L327.9,116.4 L331.6,116.4 L335.4,116.6 L339.1,116.8 L342.8,117.3 L346.4,118 L349.8,118.9 L353,120.2 L355.9,121.9 L358.5,124.1 L360.9,126.7 L362.9,129.7 L364.7,132.8 L366.3,136.1 L367.7,139.5 L368.8,142.9 L369.7,146.4 L370.4,149.9 L370.8,153.5 L371,157 L370.9,160.6 L370.7,164.3 L370.2,167.9 L369.6,171.5 L368.8,175 L367.8,178.6 L366.6,182 L365.3,185.4 L363.7,188.7 L361.9,191.8 L360,194.9 L357.9,197.9 Z"/>'
    + '<path class="dr-cuerpo-luz" d="M60.4,205.8 L63.3,210.3 L66.2,214.7 L69.3,218.8 L72.8,222.2 L76.9,225.2 L81.4,227.6 L86.2,229.5 L91.1,230.8 L96,231.6 L101,232 L106,232.1 L110.7,231.7 L115.3,230.8 L119.3,229.1 L122.8,226.5 L126.3,223.1 L129.7,219.2 L133.1,215 L136.8,210.7 L141,206.4 L145.1,202.7 L148.8,199.2 L153,195.5 L157.6,191.6 L163.2,187.8 L170.3,184.8 L178.4,184.1 L185.6,185.4 L191.8,187.5 L197.3,190 L202.3,192.7 L207.1,195.3 L212.4,198.4 L217.4,202 L221.8,205.7 L226,209.3 L230,212.7 L233.8,215.8 L237.7,218.3 L242.2,220.8 L246.8,223.1 L251.4,225.2 L256.1,227 L260.7,228.4 L265.2,229.3 L269.6,229.6 L274.2,229.4 L278.9,228.8 L283.8,227.8 L288.8,226.6 L294.1,225.3 L299.4,224 L304.7,222.8 L309.8,221.5 L314.8,220.2 L319.6,218.6 L324.2,216.7 L328.4,214.6 L332.2,212.3 L335.7,209.6 L339.2,206.4 L342.6,203.1 L348.6,209.4 L344.7,213 L340.6,216.3 L336.3,219.2 L331.7,221.6 L326.9,223.7 L321.9,225.5 L316.7,227.1 L311.5,228.5 L306.3,229.7 L300.9,230.9 L295.6,232.1 L290.3,233.4 L285.1,234.5 L279.8,235.4 L274.6,236 L269.3,236.1 L264.2,235.6 L259,234.5 L254,232.9 L249,231 L244.1,228.8 L239.3,226.4 L234.6,223.9 L230.2,221.1 L225.9,217.9 L221.8,214.4 L217.6,210.9 L213.3,207.4 L208.7,204.2 L203.8,201.3 L199.1,198.7 L194.2,196.1 L189.1,193.7 L183.7,191.8 L177.9,190.7 L171.8,191.2 L166.3,193.5 L161.5,196.7 L157.2,200.2 L153.1,203.9 L149.1,207.5 L144.9,211 L140.8,214.8 L137,218.8 L133.3,222.8 L129.5,226.6 L125.5,230.1 L121.2,232.9 L116.4,234.8 L111.2,235.8 L105.9,236.1 L100.6,235.8 L95.3,235.1 L90.1,233.9 L85.1,232.2 L80.2,230 L75.5,227.3 L71.3,224 L67.5,220.3 L64.4,215.9 L61.6,211.3 L58.9,206.6 Z M373.7,202.3 L376.1,198.4 L378.4,194.4 L380.4,190.1 L382.1,185.8 L383.5,181.5 L384.8,177.1 L385.7,172.7 L386.5,168.1 L387,163.5 L387.1,158.9 L386.8,154.1 L386.1,149.2 L384.9,144.5 L383.3,140 L381.4,135.8 L379.2,131.7 L376.8,127.7 L374.2,123.9 L371.3,120.1 L368,116.4 L364,112.9 L359.3,109.9 L354.4,108 L349.6,106.9 L345,106.3 L340.6,106 L336.4,105.9 L332.2,105.9 L327.8,105.9 L323.2,106.4 L318.8,107.2 L314.7,108.2 L310.8,109.3 L307.1,110.3 L308.5,116 L312.3,115 L316.1,114 L320,113.1 L324,112.4 L328.1,112 L332.1,112 L336.1,112.1 L340.1,112.3 L344.1,112.7 L348.1,113.4 L352.2,114.5 L356.1,116.1 L359.7,118.4 L362.9,121.3 L365.6,124.4 L368,127.8 L370.2,131.3 L372,134.9 L373.7,138.7 L375.1,142.5 L376.3,146.4 L377.1,150.5 L377.6,154.7 L377.8,158.8 L377.6,162.9 L377.2,167 L376.6,171 L375.7,175 L374.7,178.9 L373.4,182.8 L371.9,186.6 L370.2,190.4 L368.3,194 L366.2,197.4 Z"/>'
    + '<path class="dr-cuerpo-especular" d="M68.3,218.4 L71.8,222.1 L76,225.3 L80.6,227.9 L85.5,230 L90.5,231.5 L95.6,232.4 L100.8,232.9 L106,233 L111,232.7 L115.8,231.7 L120,229.9 L123.8,227.1 L127.5,223.5 L131.1,219.5 L134.7,215.2 L138.5,210.9 L142.9,206.6 L146.9,203.1 L150.9,199.4 L155.2,195.5 L160.1,191.7 L166,188.1 L173.4,185.9 L181,186 L187.6,187.7 L193.5,190 L198.8,192.6 L203.8,195.4 L208.8,198.1 L214.1,201.6 L218.8,205.3 L223.2,209 L227.3,212.6 L231.4,215.9 L235.5,218.8 L239.9,221.3 L244.7,223.8 L249.5,226 L254.3,228 L259.1,229.6 L263.9,230.6 L268.6,231.2 L273.4,231.1 L278.3,230.5 L283.4,229.6 L288.6,228.4 L294,227.1 L299.4,225.8 L304.8,224.5 L310.1,223.3 L315.3,221.8 L320.3,220.2 L325.1,218.3 L329.5,216.1 L333.6,213.7 L337.4,210.8 L339.1,213.2 L335.1,216.2 L330.7,218.7 L326.1,220.9 L321.1,222.7 L316,224.4 L310.8,225.8 L305.4,227 L300,228.3 L294.5,229.6 L289.2,230.8 L283.9,232 L278.6,232.9 L273.5,233.5 L268.5,233.5 L263.5,232.9 L258.5,231.8 L253.5,230.1 L248.5,228.1 L243.7,225.8 L238.8,223.3 L234.2,220.8 L230,217.8 L225.8,214.5 L221.6,210.9 L217.3,207.2 L212.7,203.6 L207.6,200.3 L202.6,197.6 L197.6,194.9 L192.4,192.3 L186.8,190 L180.6,188.4 L173.7,188.2 L166.9,190.3 L161.4,193.6 L156.7,197.3 L152.5,201.1 L148.4,204.8 L144.3,208.3 L140,212.4 L136.1,216.6 L132.4,220.8 L128.7,224.8 L124.8,228.4 L120.7,231.2 L116.2,233.1 L111.2,234.1 L106,234.5 L100.7,234.3 L95.4,233.7 L90.2,232.6 L85.1,231 L80.1,228.8 L75.5,226.1 L71.2,222.8 L67.6,218.9 Z M377.6,190.9 L379.3,186.9 L380.8,182.9 L382,178.8 L383,174.6 L383.8,170.5 L384.4,166.2 L384.8,161.9 L384.8,157.5 L384.5,153.1 L383.7,148.6 L382.6,144.2 L381.1,140.1 L379.3,136.1 L377.4,132.3 L375.2,128.6 L372.8,125 L370.2,121.4 L367.2,118 L363.7,114.8 L359.4,111.9 L355,109.9 L350.6,108.7 L346.3,108 L342.1,107.6 L338,107.4 L334,107.4 L330.1,107.4 L325.8,107.6 L321.5,108.2 L317.5,109 L318,111.1 L321.9,110.3 L325.9,109.8 L330.1,109.6 L334,109.6 L337.9,109.7 L341.8,109.9 L345.9,110.3 L350,111.1 L354.1,112.3 L358.2,114.1 L362,116.7 L365.3,119.8 L368.1,123 L370.6,126.4 L372.8,129.9 L374.8,133.5 L376.6,137.2 L378.1,141 L379.5,145 L380.5,149.1 L381.1,153.3 L381.4,157.6 L381.4,161.7 L381,165.9 L380.5,169.9 L379.7,173.9 L378.7,177.9 L377.6,181.8 L376.2,185.7 L374.6,189.5 Z"/>'
    + '<path class="dr-veta-posado" d="M74.5,225.9 L78.2,228.5 L82.2,230.8 L86.3,232.8 L90.5,234.4 L94.9,235.8 L99.4,236.8 L104,237.5 L108.7,237.7 L113.4,237.3 L118,236.2 L122.3,234.4 L126.2,231.8 L129.6,228.6 L132.8,225.2 L135.7,221.6 L138.5,217.9 L141.4,214.1 L144.6,210.5 L147.9,207.1 L151,203.9 L154.3,200.6 L157.8,197.4 L161.8,194.3 L166.2,191.8 L171.4,190.1 L176.9,189.9 L182,191.2 L186.5,193.2 L190.6,195.6 L194.6,198.2 L198.4,200.8 L202.3,203.5 L206.2,206 L209.9,208.7 L213.5,211.5 L217.2,214.3 L220.9,217.1 L224.8,219.7 L228.8,222 L232.9,224.1 L237.2,225.8 L241.6,227.4 L245.9,228.9 L250.2,230.3 L254.5,231.6 L258.8,232.7 L263,233.6 L267.2,234.3 L271.5,234.7 L275.9,234.8 L280.3,234.7 L284.9,234.5 L289.5,234.2 L294.1,233.8 L298.8,233.3 L303.4,232.8 L308.1,232.2 L312.7,231.4 L317.2,230.4 L321.7,229 L326.1,227.4 L330.3,225.4 L334.3,223 L338,220.2 M367.6,192.2 L369.1,188.1 L370.4,184 L371.5,179.9 L372.5,175.8 L373.3,171.7 L374,167.5 L374.6,163.4 L375,159.2 L375.2,154.9 L375.2,150.6 L374.7,146.3 L374,142 L372.9,137.8 L371.4,133.6 L369.7,129.6 L367.5,125.7 L364.9,121.9 L361.8,118.4 L357.9,115.4 L353.5,113.4 L349,112.1 L344.5,111.5 L340.1,111.3 L335.8,111.3 L331.5,111.5 L327.1,111.9 L322.8,112.7 L318.6,113.9"/>'
    + '<path class="dr-sombra-nucleo" d="M63,216 L66.2,220.6 L70.1,224.7 L74.5,228.2 L79.3,231.1 L84.3,233.6 L89.6,235.6 L95.1,237 L100.6,237.9 L106.3,238.2 L111.9,237.9 L117.5,236.8 L122.8,234.7 L127.6,231.5 L131.9,227.9 L136,224 L139.9,220.1 L143.9,216.2 L148,212.6 L152.4,209.1 L156.5,205.4 L160.7,201.8 L165,198.4 L169.5,195.7 L174.5,194.3 L179.6,194.6 L184.7,196 L189.7,198.1 L194.6,200.6 L199.5,203.2 L204.4,205.9 L208.9,208.8 L213.3,212.1 L217.6,215.6 L221.9,219.2 L226.3,222.6 L231,225.8 L235.9,228.6 L240.9,231.1 L246,233.5 L251.3,235.6 L256.6,237.4 L262.1,238.8 L267.8,239.5 L273.5,239.7 L279.2,239.2 L284.8,238.4 L290.3,237.3 L295.7,236 L301.1,234.8 L306.6,233.6 L312,232.4 L317.4,231 L322.9,229.4 L328.2,227.6 L333.5,225.5 L338.6,222.9 L343.4,219.8 L347.9,216.3 L350.2,219.1 L345.4,222.6 L340.3,225.8 L334.8,228.5 L329.3,230.6 L323.8,232.4 L318.3,233.9 L312.7,235.3 L307.2,236.6 L301.8,237.8 L296.4,238.9 L290.9,240.1 L285.3,241.2 L279.5,242 L273.6,242.4 L267.6,242.3 L261.6,241.4 L255.9,240 L250.3,238.1 L245,235.9 L239.8,233.5 L234.7,230.9 L229.6,228.1 L224.7,224.9 L220.1,221.3 L215.7,217.8 L211.5,214.3 L207.2,211.1 L202.9,208.4 L198.1,205.8 L193.3,203.1 L188.5,200.7 L183.8,198.7 L179.1,197.4 L174.8,197.1 L170.7,198.2 L166.5,200.6 L162.4,203.8 L158.3,207.4 L154.1,211.1 L149.6,214.6 L145.6,218 L141.6,221.7 L137.5,225.5 L133.3,229.4 L128.8,233 L123.7,236.3 L118,238.5 L112.1,239.6 L106.3,239.9 L100.5,239.5 L94.8,238.5 L89.2,236.9 L83.9,234.8 L78.8,232.1 L73.9,229 L69.4,225.5 L65.4,221.2 L62.3,216.5 Z M364.6,190.5 L366.4,187 L367.9,183.3 L369.2,179.5 L370.3,175.7 L371.2,171.8 L371.9,167.9 L372.4,163.9 L372.6,160 L372.6,156 L372.4,152.1 L371.7,148.2 L370.8,144.4 L369.6,140.6 L368.2,136.8 L366.5,133.2 L364.5,129.8 L362.3,126.5 L359.8,123.5 L356.9,121 L353.6,119.1 L350,117.7 L346.1,116.7 L342.2,116 L338.2,115.6 L334.1,115.4 L330.1,115.3 L326.1,115.5 L322.2,116 L318.2,116.8 L314.3,117.8 L314.9,120.2 L318.8,119.3 L322.6,118.5 L326.4,118 L330.1,117.9 L334.1,118 L338,118.3 L341.9,118.7 L345.6,119.4 L349.1,120.4 L352.3,121.7 L355.1,123.4 L357.6,125.6 L359.9,128.4 L361.9,131.4 L363.7,134.8 L365.1,138.2 L366.4,141.8 L367.3,145.4 L368.1,149 L368.5,152.6 L368.7,156.2 L368.7,159.9 L368.4,163.6 L368,167.3 L367.4,171 L366.5,174.7 L365.5,178.3 L364.3,181.9 L362.9,185.3 L361.2,188.7 Z"/>'
    + '<path class="dr-cuerpo-sombra" d="M54.6,203.1 L57.2,208.4 L59.8,213.7 L62.8,219.1 L66.6,224.1 L71.3,228.3 L76.4,231.9 L81.8,235 L87.4,237.6 L93.4,239.6 L99.5,240.9 L105.9,241.5 L112.4,241.2 L118.8,239.9 L125.2,237.4 L130.8,233.8 L135.8,229.8 L140.3,225.8 L144.7,221.8 L148.9,218.2 L153.4,214.8 L158.2,210.9 L162.6,207 L166.8,203.5 L170.9,201 L174.5,199.7 L178.2,199.9 L182.7,201.1 L187.5,203.2 L192.4,205.7 L197.5,208.5 L202.4,211.2 L206.8,214.1 L211.2,217.5 L215.8,221.2 L220.6,225 L225.7,228.7 L231.4,232.1 L236.9,234.8 L242.4,237.5 L248.2,239.9 L254.2,242.1 L260.6,243.8 L267.2,244.8 L273.9,245 L280.4,244.6 L286.7,243.7 L292.7,242.5 L298.5,241.3 L304.3,240.1 L310.1,238.8 L316.1,237.4 L322,235.9 L328.1,234.1 L334.2,232 L340.3,229.3 L346.3,226 L351.7,222.2 L356.7,218 L359.5,221 L354.2,225.3 L348.5,229.1 L342.1,232.6 L335.6,235.3 L329.3,237.4 L323,239.1 L316.9,240.6 L310.9,242.1 L305,243.3 L299.3,244.5 L293.4,245.7 L287.3,246.8 L280.8,247.7 L274,248.1 L267,247.8 L260,246.7 L253.4,244.9 L247.2,242.7 L241.2,240.2 L235.5,237.5 L230,234.7 L224,231.2 L218.7,227.4 L213.8,223.6 L209.2,220 L204.9,216.7 L200.8,213.9 L195.9,211.3 L190.9,208.6 L186.1,206.1 L181.7,204.1 L177.8,203 L175,202.8 L172.3,203.6 L168.6,205.9 L164.6,209.2 L160.2,213.1 L155.3,217.1 L150.8,220.3 L146.5,223.7 L142.1,227.5 L137.4,231.4 L132.2,235.4 L126.2,239.1 L119.4,241.8 L112.6,243.1 L105.9,243.4 L99.3,242.7 L93.1,241.2 L87,239 L81.2,236.2 L75.8,232.9 L70.6,229.2 L65.8,224.8 L61.9,219.6 L59,214.2 L56.5,208.8 L54,203.5 Z M355.9,190.8 L357.7,187.6 L359.4,184.4 L360.8,181 L362,177.5 L363,173.9 L363.8,170.3 L364.4,166.6 L364.8,162.9 L365,159.3 L365.1,155.8 L364.9,152.3 L364.6,148.9 L363.9,145.3 L363,141.8 L361.8,138.2 L360.4,134.8 L358.7,131.6 L356.7,128.8 L354.5,126.4 L352.2,124.8 L349.4,123.4 L346.2,122.3 L342.6,121.4 L338.8,120.8 L334.8,120.4 L330.7,120.3 L327,120.4 L323.3,120.8 L319.5,121.6 L315.5,122.5 L316.2,125.2 L320.1,124.3 L323.8,123.6 L327.3,123.2 L330.7,123.1 L334.7,123.3 L338.5,123.8 L342.2,124.5 L345.5,125.4 L348.3,126.5 L350.6,127.6 L352.4,128.9 L354.2,130.9 L355.9,133.6 L357.4,136.6 L358.5,139.8 L359.5,143.2 L360.1,146.5 L360.5,149.8 L360.7,152.9 L360.7,156 L360.6,159.2 L360.4,162.6 L360,166 L359.5,169.4 L358.8,172.8 L357.9,176.2 L356.8,179.4 L355.5,182.5 L354.1,185.5 L352.3,188.5 Z"/>'
    // vientre claro con placas transversales talladas y biseladas
    + '<path class="dr-vientre" d="M73,228.1 L77.3,231 L81.9,233.5 L86.7,235.7 L91.7,237.4 L96.9,238.6 L102.1,239.4 L107.5,239.6 L112.8,239.2 L118.2,238 L123.3,236 L128,233.1 L132.2,229.8 L136.1,226.3 L139.8,222.7 L143.5,219.2 L147.2,215.9 L151.1,212.8 L155.2,209.5 L159,206 L162.8,202.8 L166.6,199.9 L170.5,197.7 L174.4,196.5 L178.6,196.7 L182.9,197.7 L187.3,199.5 L191.7,201.6 L196.2,204 L200.7,206.4 L204.9,208.8 L208.9,211.6 L212.8,214.6 L216.7,217.8 L220.8,221.1 L224.9,224.3 L229.4,227.4 L234.1,230 L238.7,232.4 L243.5,234.6 L248.3,236.7 L253.3,238.5 L258.5,240.1 L263.8,241.2 L269.3,241.8 L274.7,241.8 L280.1,241.4 L285.4,240.6 L290.5,239.6 L295.5,238.5 L300.5,237.4 L305.5,236.3 L310.6,235.2 L315.6,233.9 L320.7,232.6 L325.8,231.1 L330.8,229.3 L335.8,227.3 L340.8,224.7 L345.4,221.7 L349.7,218.5 L354.7,224.4 L349.8,227.8 L344.6,231 L339,233.6 L333.4,235.7 L327.9,237.5 L322.5,238.9 L317.3,240.2 L312.1,241.5 L306.9,242.6 L301.9,243.7 L297,244.7 L291.8,245.7 L286.5,246.6 L280.9,247.4 L275.1,247.8 L269,247.7 L262.9,247 L257,245.7 L251.5,244 L246.2,242 L241.1,239.8 L236.2,237.5 L231.4,235.1 L226.3,232.3 L221.4,229.1 L217,225.7 L212.9,222.5 L209,219.4 L205.2,216.5 L201.6,214.1 L197.7,211.9 L193.2,209.5 L188.9,207.2 L184.9,205.1 L181.1,203.6 L177.7,202.7 L175.2,202.5 L172.9,203 L169.9,204.7 L166.5,207.2 L162.8,210.3 L159,213.7 L154.6,217.2 L150.8,219.9 L147.1,222.9 L143.3,226.1 L139.3,229.5 L135.1,233 L130.5,236.4 L125.2,239.4 L119.2,241.6 L113.4,242.8 L107.6,243.3 L101.9,242.9 L96.3,241.9 L91,240.3 L85.8,238.3 L80.8,235.8 L76.1,233 L71.7,229.8 Z"/>'
    + '<path class="dr-vientre" d="M364,184.8 L365.2,181.7 L366.3,178.5 L367.2,175.3 L368,172 L368.6,168.7 L369.1,165.4 L369.4,162 L369.6,158.7 L369.5,155.4 L369.3,152.2 L368.9,149 L368.2,145.8 L367.4,142.5 L366.3,139.3 L365.1,136.2 L363.6,133.2 L362,130.3 L360.1,127.6 L358.1,125.1 L355.8,123.1 L353.3,121.5 L350.4,120.2 L347.4,119.3 L344.1,118.5 L340.7,118 L337.3,117.6 L333.8,117.4 L330.3,117.3 L326.9,117.4 L323.6,117.8 L320.2,118.4 L316.8,119.2 L313.3,120.1 L309.8,121 L311,126.1 L314.7,125.2 L318.1,124.4 L321.4,123.8 L324.5,123.2 L327.4,122.9 L330.2,122.8 L333.6,123 L336.9,123.3 L340.1,123.8 L343.1,124.4 L345.9,125.2 L348.4,126.1 L350.4,127.1 L351.9,128.2 L353.5,129.6 L355.1,131.6 L356.5,134 L357.7,136.5 L358.8,139.3 L359.6,142.1 L360.2,145 L360.7,147.9 L361,150.7 L361.1,153.3 L361.1,155.9 L361.1,158.6 L360.9,161.5 L360.7,164.4 L360.3,167.3 L359.8,170.2 L359.1,173.1 L358.3,176 L357.5,178.8 L356.4,181.5 Z"/>'
    + '<path class="dr-vientre-linea" d="M73,228.1 L78.2,231.5 L83.8,234.4 L89.7,236.7 L95.9,238.4 L102.1,239.4 L108.5,239.6 L115,238.8 L121.3,236.9 L127.1,233.7 L132.2,229.8 L136.8,225.5 L141.3,221.3 L145.7,217.2 L150.3,213.5 L155.2,209.5 L159.8,205.4 L164.3,201.6 L168.9,198.4 L173.6,196.7 L178.6,196.7 L183.8,198.1 L189.1,200.3 L194.4,203 L199.8,205.9 L204.9,208.8 L209.7,212.2 L214.4,215.9 L219.1,219.8 L224.1,223.7 L229.4,227.4 L235,230.5 L240.6,233.3 L246.4,235.9 L252.3,238.2 L258.5,240.1 L264.9,241.4 L271.5,241.9 L278,241.6 L284.3,240.7 L290.5,239.6 L296.5,238.3 L302.5,237 L308.6,235.6 L314.6,234.2 L320.7,232.6 L326.8,230.8 L332.8,228.5 L338.8,225.8 L344.5,222.4 L349.7,218.5 M364,184.8 L365.6,180.8 L366.9,176.6 L368,172.3 L368.8,167.9 L369.3,163.6 L369.5,159.2 L369.5,154.9 L369.2,150.7 L368.4,146.5 L367.3,142.3 L365.9,138.1 L364.1,134.1 L362,130.3 L359.5,126.8 L356.7,123.8 L353.5,121.6 L349.7,120 L345.6,118.8 L341.3,118.1 L336.8,117.6 L332.1,117.4 L327.7,117.4 L323.3,117.9 L318.9,118.7 L314.4,119.8 L309.8,121"/>'
    + '<path class="dr-vientre-placas" d="M81.9,233.6 Q83.6,235.7 80.9,235.8 M89.3,236.7 Q91.2,238.7 88.5,239.3 M97.1,238.7 Q99.2,240.7 96.6,241.8 M105.2,239.7 Q107.5,241.4 105.1,243.1 M113.3,239.2 Q116,240.5 113.9,242.6 M121.4,237 Q124.3,237.7 122.8,240.3 M128.7,232.8 Q131.8,232.8 131.1,235.8 M134.9,227.6 Q138.1,227.4 137.8,230.6 M140.6,222.2 Q143.9,222 143.9,225.4 M146.2,217 Q149.7,217.2 149.6,220.6 M152.2,212.2 Q155.7,212.7 155.5,216.3 M158.2,207 Q161.8,207.4 161.8,211 M163.9,202.1 Q167.5,202.7 167.3,206.3 M169.8,198.2 Q173.2,199.6 172.3,203.1 M175.7,196.7 Q178.2,199.4 175.9,202.2 M182.2,197.7 Q183.7,201.1 180.6,203.2 M188.9,200.4 Q189.8,204.1 186.4,205.7 M195.6,203.9 Q196.3,207.6 192.8,209 M202.4,207.6 Q203.1,211.3 199.6,212.7 M208.5,211.6 Q208.7,215.3 205.1,216.2 M214.5,216.2 Q214.5,220 210.9,220.6 M220.5,221.2 Q220.7,224.9 217,225.5 M227,226 Q227.4,229.7 223.9,230.6 M234.1,230.2 Q235,233.7 231.6,235 M241.2,233.8 Q242.2,237.2 238.9,238.6 M248.6,237 Q249.8,240.4 246.6,241.9 M256.3,239.7 Q257.9,242.9 254.8,244.8 M264.4,241.5 Q266.4,244.5 263.6,246.9 M272.8,242.1 Q275.2,244.8 272.9,247.6 M281,241.4 Q283.8,243.9 281.8,247.1 M288.9,240.1 Q291.9,242.5 290.1,245.8 M296.6,238.5 Q299.6,240.8 298,244.3 M304.2,236.8 Q307.2,239.2 305.5,242.7 M311.9,235.1 Q315,237.4 313.3,240.9 M319.6,233.1 Q322.8,235.4 321.3,239 M327.4,230.8 Q330.7,233 329.5,236.8 M335.1,227.9 Q338.6,229.8 337.9,233.8 M342.5,223.9 Q346.5,225.5 346.3,229.7 M365.4,180.3 Q362.6,176.8 358.1,177.7 M367.3,173.9 Q364.1,170.6 359.7,172 M368.6,167.3 Q365,164.4 360.7,166.2 M369.2,160.7 Q365.3,158.2 361.3,160.4 M369.2,154.2 Q365.1,152.1 361.4,154.9 M368.4,147.8 Q364.2,146.4 361.2,149.6 M366.8,141.4 Q362.7,140.4 360.3,143.9 M364.4,135.2 Q360.4,134.6 358.6,138.2 M361.2,129.4 Q357.3,129.3 356.2,133 M357.2,124.6 Q353.4,125.1 353.1,128.9 M352.3,121.2 Q348.9,122.9 349.8,126.6 M346.3,119.2 Q343.3,121.4 345.1,124.7 M339.6,118 Q337,120.5 339.2,123.4 M332.7,117.6 Q330.2,120.1 332.6,122.7 M326,117.7 Q323.8,120.5 326.5,122.8"/>'
    + '<path class="dr-vientre-luz" d="M83.1,234.2 Q84.7,236.3 82.1,236.3 M90.5,237.1 Q92.4,239.1 89.8,239.7 M98.4,238.9 Q100.5,240.9 97.9,242 M106.5,239.7 Q108.8,241.4 106.4,243.1 M114.6,239 Q117.3,240.3 115.2,242.4 M122.6,236.5 Q125.5,237.2 124,239.8 M129.7,232 Q132.8,232 132.1,235 M135.8,226.7 Q139,226.5 138.8,229.7 M141.5,221.2 Q144.9,221.1 144.8,224.4 M147.2,216.1 Q150.6,216.3 150.6,219.7 M153.2,211.4 Q156.7,211.9 156.5,215.4 M159.2,206.2 Q162.7,206.5 162.8,210.2 M164.9,201.3 Q168.5,201.9 168.3,205.5 M171,197.6 Q174.3,199 173.4,202.5 M177,196.6 Q179.5,199.3 177.2,202.2 M183.4,198.1 Q184.9,201.5 181.8,203.6 M190,201 Q191,204.6 187.6,206.2 M196.7,204.5 Q197.4,208.2 193.9,209.6 M203.5,208.2 Q204.2,211.9 200.7,213.3 M209.6,212.3 Q209.8,216.1 206.1,217 M215.5,217.1 Q215.5,220.8 211.9,221.4 M221.6,222 Q221.7,225.7 218,226.3 M228.1,226.8 Q228.5,230.4 225,231.3 M235.3,230.8 Q236.1,234.3 232.7,235.6 M242.4,234.3 Q243.4,237.8 240.1,239.2 M249.8,237.5 Q251,240.8 247.8,242.4 M257.5,240 Q259.1,243.3 256.1,245.2 M265.7,241.7 Q267.7,244.7 264.9,247.1 M274.1,242 Q276.5,244.8 274.2,247.6 M282.3,241.3 Q285.1,243.7 283.1,246.9 M290.2,239.8 Q293.2,242.2 291.4,245.5 M297.9,238.2 Q300.9,240.5 299.2,244 M305.5,236.5 Q308.5,238.9 306.8,242.4 M313.2,234.8 Q316.2,237.1 314.6,240.6 M320.9,232.8 Q324,235 322.6,238.7 M328.6,230.4 Q331.9,232.5 330.7,236.3 M336.2,227.3 Q339.8,229.3 339,233.3 M343.6,223.2 Q347.5,224.8 347.4,229 M365.9,179.1 Q363,175.5 358.5,176.5 M367.6,172.6 Q364.4,169.4 360,170.7 M368.8,166 Q365.2,163.1 360.9,164.9 M369.3,159.4 Q365.4,156.9 361.3,159.1 M369.1,152.9 Q365,150.8 361.3,153.6 M368.1,146.6 Q363.9,145.1 360.9,148.3 M366.3,140.2 Q362.2,139.2 359.8,142.7 M363.8,134.1 Q359.8,133.4 358,137 M360.4,128.4 Q356.6,128.2 355.5,131.9 M356.2,123.7 Q352.4,124.2 352.2,128 M351.1,120.7 Q347.7,122.4 348.7,126.1 M345,118.9 Q342.1,121.2 343.8,124.4 M338.3,117.9 Q335.7,120.4 337.9,123.3 M331.4,117.5 Q328.9,120.1 331.3,122.7 M324.7,117.8 Q322.5,120.6 325.2,122.9"/>'
    // escamas superpuestas en teja con profundidad y bisel luminoso
    + '<path class="dr-escama-tejas" d="M100.4,231.6 Q98.3,231 96,232.8 Q97.6,235.2 99.8,235.3 Q99.1,233.3 100.4,231.6 Z M106.3,231.7 Q104.2,231.3 102.1,233.4 Q104,235.7 106.2,235.4 Q105.3,233.5 106.3,231.7 Z M112.1,231.1 Q110,231.1 108.3,233.5 Q110.5,235.4 112.6,234.9 Q111.4,233.1 112.1,231.1 Z M117.6,229.7 Q115.5,230 114.2,232.7 Q116.8,234.1 118.7,233.2 Q117.3,231.7 117.6,229.7 Z M122.1,226.9 Q120.1,227.8 119.6,230.7 Q122.4,231.5 124.1,230.1 Q122.3,229 122.1,226.9 Z M126.4,222.9 Q124.6,224.1 124.6,227 Q127.5,227.3 128.9,225.7 Q127,224.9 126.4,222.9 Z M130.9,217.9 Q129.1,219.3 129.3,222.2 Q132.2,222.3 133.5,220.6 Q131.5,219.9 130.9,217.9 Z M135.6,212.4 Q133.9,213.8 134,216.7 Q136.9,216.8 138.3,215.1 Q136.3,214.4 135.6,212.4 Z M141.1,206.5 Q139.2,207.9 139.1,211 Q142.2,211.3 143.8,209.5 Q141.7,208.7 141.1,206.5 Z M147,201.3 Q144.9,202.6 144.8,205.9 Q148,206.3 149.7,204.5 Q147.5,203.6 147,201.3 Z M152.5,196.1 Q150.5,197.5 150.4,200.9 Q153.7,201.2 155.4,199.2 Q153.1,198.4 152.5,196.1 Z M159.1,190.7 Q156.9,192 156.6,195.3 Q159.9,195.9 161.7,194.1 Q159.5,193.1 159.1,190.7 Z M167.7,185.8 Q165.3,186.5 164.1,189.7 Q167.2,191.1 169.4,189.8 Q167.5,188.3 167.7,185.8 Z M179.3,184.4 Q176.7,183.9 174.2,186.3 Q176.5,189 179.1,188.8 Q178.1,186.5 179.3,184.4 Z M189.4,186.8 Q187,185.6 183.9,187.3 Q185.3,190.5 188,191.1 Q187.6,188.5 189.4,186.8 Z M197.8,190.5 Q195.6,189 192.2,190.3 Q193.2,193.7 195.8,194.6 Q195.7,192 197.8,190.5 Z M205.3,194.5 Q203.1,192.9 199.6,194 Q200.5,197.5 203.1,198.5 Q203.1,195.9 205.3,194.5 Z M212.6,198.8 Q210.5,197 207,198 Q207.7,201.5 210.2,202.7 Q210.4,200.1 212.6,198.8 Z M219.8,204.2 Q217.9,202.3 214.4,202.8 Q214.7,206.4 217,207.8 Q217.5,205.3 219.8,204.2 Z M226.1,209.6 Q224.3,207.7 220.8,208.1 Q221,211.6 223.2,213 Q223.7,210.6 226.1,209.6 Z M231.9,214.5 Q230.1,212.7 226.7,213.2 Q227,216.6 229.2,218 Q229.7,215.5 231.9,214.5 Z M237.6,218.5 Q235.6,216.9 232.3,217.8 Q233,221.1 235.4,222.1 Q235.5,219.7 237.6,218.5 Z M243.9,221.9 Q241.8,220.5 238.7,221.6 Q239.6,224.8 242,225.7 Q242,223.3 243.9,221.9 Z M250.6,225.1 Q248.4,223.8 245.4,225 Q246.4,228.2 248.9,228.9 Q248.7,226.5 250.6,225.1 Z M257.2,227.6 Q255,226.5 252.1,228 Q253.4,231.1 255.8,231.6 Q255.5,229.2 257.2,227.6 Z M263.9,229.3 Q261.5,228.4 258.7,230.3 Q260.4,233.2 262.9,233.5 Q262.3,231.1 263.9,229.3 Z M270.4,229.9 Q267.9,229.4 265.4,231.7 Q267.5,234.4 270.1,234.2 Q269.1,232 270.4,229.9 Z M277,229.4 Q274.4,229.2 272.2,232 Q274.8,234.3 277.4,233.8 Q276.1,231.7 277,229.4 Z M284.1,228 Q281.3,228.2 279.4,231.2 Q282.3,233.3 284.9,232.5 Q283.3,230.5 284.1,228 Z M291.5,226.2 Q288.7,226.4 286.9,229.6 Q289.9,231.7 292.5,230.7 Q290.8,228.7 291.5,226.2 Z M299.4,224.2 Q296.6,224.5 294.7,227.7 Q297.8,229.8 300.5,228.8 Q298.7,226.8 299.4,224.2 Z M307.3,222.4 Q304.5,222.7 302.6,225.9 Q305.7,228 308.4,227 Q306.7,225 307.3,222.4 Z M315,220.4 Q312.1,220.8 310.3,224.1 Q313.5,226.1 316.2,225 Q314.4,223 315,220.4 Z M322.3,217.9 Q319.4,218.4 317.7,222 Q321.1,223.8 323.8,222.6 Q321.8,220.6 322.3,217.9 Z M329.1,214.7 Q326.1,215.6 324.7,219.4 Q328.5,221 331.1,219.4 Q328.8,217.6 329.1,214.7 Z M335,210.8 Q332,212.1 331.2,216.3 Q335.3,217.4 337.8,215.4 Q335.2,213.8 335,210.8 Z M72.2,222 Q70.9,220.3 68,220.5 Q67.9,223.4 69.6,224.7 Q70.2,222.7 72.2,222 Z M76.6,225.3 Q75.1,223.8 72.2,224.4 Q72.5,227.3 74.4,228.4 Q74.8,226.3 76.6,225.3 Z M81.5,228.2 Q79.8,226.9 77,227.8 Q77.7,230.6 79.7,231.4 Q79.8,229.3 81.5,228.2 Z M86.8,230.4 Q84.9,229.3 82.3,230.5 Q83.2,233.3 85.3,233.9 Q85.2,231.8 86.8,230.4 Z M92.4,232.1 Q90.4,231.2 87.9,232.7 Q89.2,235.3 91.3,235.7 Q91,233.6 92.4,232.1 Z M98.3,233.1 Q96.2,232.5 93.9,234.2 Q95.5,236.7 97.6,236.8 Q97,234.8 98.3,233.1 Z M104.4,233.6 Q102.3,233.2 100.2,235.2 Q102,237.5 104.2,237.3 Q103.4,235.4 104.4,233.6 Z M110.6,233.4 Q108.4,233.2 106.6,235.5 Q108.7,237.5 110.9,237.1 Q109.8,235.3 110.6,233.4 Z M116.6,232.1 Q114.4,232.4 113,235 Q115.4,236.6 117.5,235.8 Q116.1,234.2 116.6,232.1 Z M121.8,229.7 Q119.8,230.5 119.1,233.3 Q121.8,234.3 123.6,233 Q121.9,231.8 121.8,229.7 Z M126.6,225.9 Q124.7,227 124.6,229.9 Q127.5,230.4 129,228.8 Q127,227.9 126.6,225.9 Z M131.2,221.2 Q129.5,222.5 129.6,225.4 Q132.5,225.5 133.9,223.8 Q131.9,223.2 131.2,221.2 Z M136,215.9 Q134.3,217.3 134.5,220.2 Q137.4,220.3 138.7,218.5 Q136.7,217.9 136,215.9 Z M141.3,210.3 Q139.4,211.7 139.5,214.8 Q142.5,215 144,213.2 Q141.9,212.5 141.3,210.3 Z M147.4,205 Q145.3,206.3 145,209.6 Q148.3,210 150,208.2 Q147.8,207.3 147.4,205 Z M152.9,199.9 Q150.8,201.4 150.7,204.7 Q154.1,205 155.7,203.1 Q153.5,202.2 152.9,199.9 Z M159,194.6 Q156.8,196 156.6,199.3 Q159.9,199.8 161.7,197.9 Q159.5,197 159,194.6 Z M166.4,189.8 Q164,190.8 163.1,194.1 Q166.4,195.1 168.4,193.6 Q166.4,192.3 166.4,189.8 Z M176.2,187.4 Q173.5,187.3 171.4,190 Q173.9,192.3 176.5,191.8 Q175.2,189.7 176.2,187.4 Z M185.8,189 Q183.4,188 180.4,189.8 Q182,193 184.7,193.3 Q184.1,190.9 185.8,189 Z M194.1,192.4 Q191.8,190.9 188.5,192.3 Q189.6,195.7 192.2,196.5 Q192.1,193.9 194.1,192.4 Z M201.6,196.3 Q199.4,194.6 195.9,195.8 Q196.8,199.3 199.4,200.3 Q199.4,197.7 201.6,196.3 Z M208.7,200.2 Q206.5,198.6 203,199.7 Q203.9,203.2 206.5,204.2 Q206.5,201.6 208.7,200.2 Z M215.9,205.2 Q213.9,203.4 210.4,204 Q210.8,207.5 213.1,208.9 Q213.6,206.3 215.9,205.2 Z M222.2,210.6 Q220.4,208.6 216.9,209 Q217.1,212.6 219.4,214 Q219.9,211.5 222.2,210.6 Z M228.2,215.6 Q226.4,213.7 223,214.2 Q223.2,217.7 225.5,219 Q225.9,216.6 228.2,215.6 Z M234.2,220 Q232.3,218.3 228.9,219.1 Q229.5,222.5 231.8,223.6 Q232.1,221.2 234.2,220 Z M240.5,223.6 Q238.5,222.1 235.3,223.2 Q236.2,226.5 238.6,227.3 Q238.6,224.9 240.5,223.6 Z M247.3,227 Q245.2,225.6 242.1,226.8 Q243.1,230 245.5,230.8 Q245.4,228.4 247.3,227 Z M254.2,229.8 Q252,228.6 249,230 Q250.2,233.1 252.7,233.7 Q252.4,231.4 254.2,229.8 Z M261.1,231.9 Q258.8,230.9 256,232.7 Q257.5,235.6 260,236 Q259.5,233.6 261.1,231.9 Z M268.1,233 Q265.7,232.3 263.1,234.5 Q265.1,237.2 267.6,237.2 Q266.8,235 268.1,233 Z M275.2,232.8 Q272.6,232.6 270.3,235.2 Q272.8,237.7 275.4,237.2 Q274.1,235.1 275.2,232.8 Z M282.5,231.7 Q279.8,231.8 277.8,234.7 Q280.6,236.9 283.2,236.2 Q281.6,234.1 282.5,231.7 Z M290,230 Q287.2,230.3 285.4,233.4 Q288.4,235.5 291,234.5 Q289.3,232.5 290,230 Z M297.8,228.1 Q295,228.4 293.2,231.6 Q296.2,233.7 298.9,232.7 Q297.1,230.7 297.8,228.1 Z M305.8,226.3 Q303,226.5 301.1,229.8 Q304.2,231.9 306.8,230.9 Q305.1,228.9 305.8,226.3 Z M313.6,224.4 Q310.8,224.7 308.9,228 Q312.1,230.1 314.8,229 Q313,227 313.6,224.4 Z M321.2,222.1 Q318.3,222.5 316.6,226 Q320,227.9 322.6,226.7 Q320.7,224.8 321.2,222.1 Z M328.5,219.1 Q325.6,219.9 324.1,223.6 Q327.7,225.3 330.4,223.8 Q328.2,222 328.5,219.1 Z M335.2,215.4 Q332.3,216.6 331.2,220.6 Q335.2,221.9 337.8,220 Q335.3,218.4 335.2,215.4 Z M118.9,233.6 Q116.7,234 115.5,236.6 Q118,238.1 120,237.2 Q118.5,235.7 118.9,233.6 Z M124.4,230.6 Q122.5,231.5 122,234.4 Q124.8,235.2 126.4,233.8 Q124.6,232.7 124.4,230.6 Z M129.5,226.4 Q127.7,227.6 127.7,230.5 Q130.6,230.8 132,229.2 Q130.1,228.4 129.5,226.4 Z M134.5,221.5 Q132.8,222.9 132.9,225.8 Q135.8,225.9 137.1,224.2 Q135.1,223.5 134.5,221.5 Z M139.6,216.3 Q137.8,217.7 138,220.6 Q140.9,220.7 142.2,219 Q140.2,218.3 139.6,216.3 Z M145.1,211 Q143.1,212.3 143.1,215.5 Q146.2,215.8 147.7,214 Q145.6,213.2 145.1,211 Z M151,206 Q148.9,207.4 148.8,210.7 Q152.1,211 153.7,209.2 Q151.6,208.3 151,206 Z M156.8,200.8 Q154.7,202.2 154.6,205.6 Q158,205.9 159.6,204 Q157.4,203.1 156.8,200.8 Z M163,195.8 Q160.7,197 160.4,200.4 Q163.7,200.9 165.5,199.2 Q163.4,198.1 163,195.8 Z M170.3,191.8 Q167.8,192.5 166.6,195.7 Q169.7,197.1 172,195.8 Q170.1,194.2 170.3,191.8 Z M179,191 Q176.4,190.5 173.9,192.9 Q176.2,195.6 178.8,195.4 Q177.7,193.1 179,191 Z M187.3,193.2 Q184.8,192 181.7,193.7 Q183.1,196.9 185.8,197.4 Q185.4,194.9 187.3,193.2 Z M194.8,196.6 Q192.5,195.1 189.1,196.4 Q190.2,199.8 192.8,200.7 Q192.7,198.2 194.8,196.6 Z M202,200.5 Q199.8,198.9 196.3,200 Q197.2,203.5 199.8,204.5 Q199.8,201.9 202,200.5 Z M209,204.6 Q206.9,202.9 203.4,203.8 Q204.1,207.3 206.6,208.5 Q206.8,205.9 209,204.6 Z M215.6,209.5 Q213.7,207.6 210.2,208.2 Q210.5,211.7 212.9,213.1 Q213.3,210.6 215.6,209.5 Z M221.8,214.7 Q220,212.8 216.5,213.2 Q216.7,216.7 218.9,218.1 Q219.5,215.7 221.8,214.7 Z M227.9,219.7 Q226.1,217.8 222.7,218.4 Q223,221.8 225.2,223.1 Q225.7,220.7 227.9,219.7 Z M234.2,223.9 Q232.2,222.3 229,223.2 Q229.7,226.5 232,227.6 Q232.2,225.2 234.2,223.9 Z M241,227.5 Q239,226.1 235.8,227.2 Q236.7,230.4 239.1,231.3 Q239.1,228.9 241,227.5 Z M248,230.8 Q245.9,229.5 242.8,230.8 Q243.9,233.9 246.3,234.6 Q246.1,232.3 248,230.8 Z M255.1,233.5 Q252.9,232.4 249.9,233.9 Q251.3,237 253.7,237.5 Q253.4,235.2 255.1,233.5 Z M262.5,235.5 Q260.1,234.6 257.3,236.5 Q259,239.4 261.5,239.6 Q260.9,237.3 262.5,235.5 Z M270,236.4 Q267.4,235.8 264.9,238.2 Q267.1,240.8 269.6,240.7 Q268.7,238.4 270,236.4 Z M277.6,236 Q274.9,235.8 272.7,238.6 Q275.3,240.9 277.9,240.4 Q276.6,238.3 277.6,236 Z M285.3,234.7 Q282.5,234.8 280.6,237.9 Q283.5,240 286.1,239.2 Q284.5,237.2 285.3,234.7 Z M293,233 Q290.3,233.2 288.4,236.4 Q291.5,238.5 294.1,237.5 Q292.4,235.5 293,233 Z M301,231.1 Q298.2,231.4 296.3,234.6 Q299.3,236.7 302,235.7 Q300.3,233.7 301,231.1 Z M308.9,229.3 Q306.1,229.6 304.2,232.9 Q307.3,235 310,234 Q308.2,231.9 308.9,229.3 Z M316.8,227.3 Q314,227.7 312.2,231 Q315.4,233 318,232 Q316.2,230 316.8,227.3 Z M324.6,224.9 Q321.7,225.4 320,229 Q323.4,230.8 326.1,229.6 Q324.1,227.6 324.6,224.9 Z M332.1,221.8 Q329.2,222.6 327.8,226.4 Q331.5,228 334.1,226.5 Q331.9,224.7 332.1,221.8 Z M339.2,217.6 Q336.3,219 335.4,223.1 Q339.5,224.3 342,222.2 Q339.4,220.7 339.2,217.6 Z M380.4,189.4 Q379.3,192.9 374.8,194.5 Q372.9,190.1 374.8,186.9 Q376.9,189.6 380.4,189.4 Z M383.8,179.6 Q383.2,183.2 378.9,185.4 Q376.4,181.2 377.9,177.8 Q380.4,180.2 383.8,179.6 Z M386,169.4 Q385.9,173.1 381.8,175.8 Q378.8,171.9 379.9,168.3 Q382.7,170.5 386,169.4 Z M386.9,158.9 Q387.2,162.6 383.5,165.8 Q380,162.3 380.6,158.6 Q383.7,160.4 386.9,158.9 Z M385.7,148 Q386.7,151.5 383.6,155.2 Q379.7,152.4 379.7,148.7 Q382.9,149.9 385.7,148 Z M382.3,137.8 Q383.7,140.9 381.5,144.8 Q377.4,142.8 376.9,139.4 Q380,140 382.3,137.8 Z M377.6,129 Q379.3,131.6 377.7,135.4 Q373.8,134.2 372.9,131.2 Q375.8,131.3 377.6,129 Z M372,121 Q373.9,123.2 373,127 Q369.2,126.4 367.9,123.8 Q370.7,123.5 372,121 Z M365,113.8 Q367.2,115.5 367.2,119.2 Q363.5,119.4 361.8,117.2 Q364.3,116.4 365,113.8 Z M355.4,108.4 Q358,109.2 359.3,112.6 Q355.9,114.1 353.5,112.7 Q355.6,111 355.4,108.4 Z M345.8,106.4 Q348.4,106.6 350.3,109.5 Q347.5,111.6 345,110.8 Q346.5,108.8 345.8,106.4 Z M337.1,106 Q339.6,105.9 341.7,108.4 Q339.3,110.7 336.8,110.2 Q338.1,108.2 337.1,106 Z M329.1,106.1 Q331.5,105.8 333.7,108.1 Q331.5,110.5 329,110.1 Q330.1,108.1 329.1,106.1 Z M378,183.3 Q377.1,186.9 372.7,188.8 Q370.5,184.5 372.2,181.2 Q374.5,183.8 378,183.3 Z M380.6,173.9 Q380.2,177.6 376,180 Q373.3,175.9 374.6,172.4 Q377.2,174.7 380.6,173.9 Z M382.1,164.1 Q382.2,167.8 378.2,170.8 Q375,167 375.9,163.4 Q378.8,165.3 382.1,164.1 Z M382.2,154 Q382.8,157.7 379.3,161.1 Q375.6,157.9 376,154.2 Q379.1,155.7 382.2,154 Z M380.2,144 Q381.3,147.3 378.7,151.1 Q374.7,148.7 374.4,145.2 Q377.6,146.1 380.2,144 Z M376.5,135 Q378.1,137.9 376.2,141.7 Q372.2,140.1 371.4,136.9 Q374.5,137.3 376.5,135 Z M371.9,127 Q373.7,129.4 372.5,133.2 Q368.6,132.2 367.5,129.4 Q370.4,129.3 371.9,127 Z M366.3,119.8 Q368.4,121.7 367.9,125.5 Q364.1,125.2 362.6,122.8 Q365.2,122.2 366.3,119.8 Z M358.9,113.7 Q361.4,114.9 362,118.6 Q358.4,119.4 356.3,117.5 Q358.6,116.3 358.9,113.7 Z M349.9,110.3 Q352.6,110.8 354.2,114 Q351.1,115.8 348.6,114.7 Q350.4,112.8 349.9,110.3 Z M341.3,109.2 Q343.9,109.2 345.9,111.9 Q343.3,114.1 340.8,113.5 Q342.1,111.5 341.3,109.2 Z M333.2,109 Q335.7,108.8 337.8,111.2 Q335.5,113.5 333.1,113.1 Q334.2,111.1 333.2,109 Z M325.2,109.2 Q327.6,108.8 329.9,110.9 Q327.9,113.4 325.5,113.3 Q326.4,111.2 325.2,109.2 Z M372.1,185.7 Q371,189.2 366.5,190.8 Q364.6,186.4 366.5,183.3 Q368.6,186 372.1,185.7 Z M375,176.9 Q374.4,180.6 370,182.7 Q367.6,178.5 369.1,175.2 Q371.6,177.6 375,176.9 Z M376.8,167.8 Q376.7,171.5 372.6,174.2 Q369.6,170.3 370.7,166.7 Q373.5,168.9 376.8,167.8 Z M377.5,158.5 Q377.9,162.2 374.1,165.4 Q370.6,161.9 371.3,158.2 Q374.3,160 377.5,158.5 Z M376.7,149.1 Q377.6,152.6 374.5,156.3 Q370.7,153.5 370.7,149.9 Q373.9,151.1 376.7,149.1 Z M374.2,140.3 Q375.6,143.4 373.3,147.3 Q369.3,145.3 368.7,141.9 Q371.9,142.5 374.2,140.3 Z M370.5,132.3 Q372.2,134.9 370.7,138.7 Q366.7,137.5 365.8,134.5 Q368.7,134.6 370.5,132.3 Z M366,125.1 Q367.9,127.3 367,131 Q363.2,130.4 361.9,127.8 Q364.6,127.5 366,125.1 Z M360.2,118.9 Q362.4,120.6 362.4,124.3 Q358.7,124.5 357,122.3 Q359.5,121.5 360.2,118.9 Z M352.6,114.8 Q355.3,115.5 356.5,119 Q353.2,120.4 350.8,119 Q352.8,117.4 352.6,114.8 Z M344.6,112.9 Q347.2,113.1 349.1,116 Q346.3,118.1 343.7,117.3 Q345.3,115.3 344.6,112.9 Z M336.7,112.3 Q339.2,112.1 341.3,114.7 Q338.9,116.9 336.4,116.4 Q337.6,114.4 336.7,112.3 Z M329,112.1 Q331.4,111.9 333.6,114.2 Q331.4,116.5 329,116.2 Q330.1,114.2 329,112.1 Z"/>'
    + '<path class="dr-escama-bisel" d="M99.2,231.8 Q98.8,231 96.7,232.9 Q98.1,235.3 98.8,234.4 M105.2,232.1 Q104.7,231.4 102.8,233.5 Q104.5,235.7 105.1,234.7 M111.1,231.7 Q110.5,231 109,233.4 Q111,235.3 111.4,234.3 M116.7,230.4 Q115.9,229.9 114.9,232.5 Q117.2,234 117.5,232.9 M121.4,227.9 Q120.5,227.6 120.2,230.3 Q122.9,231.2 122.8,230.1 M125.9,223.9 Q125,223.8 125.1,226.5 Q127.9,227 127.6,225.9 M130.4,219 Q129.5,218.9 129.8,221.7 Q132.6,221.9 132.2,220.8 M135.1,213.6 Q134.2,213.4 134.5,216.2 Q137.3,216.5 137,215.4 M140.5,207.7 Q139.5,207.6 139.6,210.6 Q142.6,211 142.4,209.8 M146.3,202.5 Q145.3,202.3 145.3,205.5 Q148.4,206 148.2,204.7 M151.9,197.3 Q150.8,197.2 150.9,200.4 Q154.1,200.8 153.9,199.5 M158.4,191.9 Q157.3,191.6 157.1,194.9 Q160.3,195.6 160.1,194.2 M166.7,186.8 Q165.7,186.3 164.7,189.5 Q167.7,190.9 167.9,189.6 M177.9,184.8 Q177.2,183.9 174.9,186.4 Q177,189 177.8,187.9 M188,186.8 Q187.5,185.8 184.5,187.5 Q185.8,190.7 187,189.8 M196.3,190.4 Q196,189.2 192.8,190.6 Q193.7,193.9 194.9,193.2 M203.8,194.3 Q203.5,193.1 200.2,194.3 Q200.9,197.8 202.2,197.1 M211.1,198.5 Q210.9,197.3 207.6,198.4 Q208.2,201.8 209.5,201.2 M218.4,203.8 Q218.3,202.6 214.9,203.3 Q215.1,206.7 216.5,206.2 M224.7,209.1 Q224.6,208 221.3,208.5 Q221.4,211.9 222.7,211.5 M230.5,214.1 Q230.5,213 227.2,213.6 Q227.4,216.9 228.7,216.5 M236.2,218.2 Q236,217.1 232.9,218.1 Q233.4,221.3 234.7,220.7 M242.5,221.7 Q242.3,220.7 239.3,221.9 Q240.1,225 241.2,224.3 M249.2,225 Q248.9,224 246,225.3 Q246.9,228.4 248,227.6 M255.9,227.7 Q255.5,226.7 252.7,228.2 Q253.8,231.2 254.9,230.4 M262.5,229.5 Q262,228.6 259.4,230.5 Q260.9,233.3 261.8,232.4 M269,230.3 Q268.4,229.4 266.1,231.8 Q268,234.4 268.8,233.3 M275.7,230 Q274.9,229.2 272.9,231.9 Q275.3,234.3 276,233 M282.8,228.8 Q281.8,228.1 280.1,231 Q282.8,233.2 283.3,231.9 M290.2,227 Q289.2,226.3 287.6,229.5 Q290.4,231.6 290.9,230.2 M298.1,225.1 Q297.1,224.4 295.4,227.6 Q298.3,229.7 298.8,228.3 M306,223.2 Q305,222.5 303.3,225.7 Q306.2,227.9 306.8,226.5 M313.7,221.3 Q312.6,220.6 311,223.9 Q314,226 314.5,224.5 M321,218.9 Q319.9,218.3 318.4,221.7 Q321.6,223.7 322.1,222.1 M327.8,215.9 Q326.6,215.4 325.4,219.1 Q328.9,220.8 329.3,219.1 M333.9,212.2 Q332.5,211.8 331.8,215.9 Q335.7,217.1 335.8,215.4 M71.1,221.5 Q71.3,220.6 68.5,220.9 Q68.2,223.7 69.3,223.4 M75.5,225 Q75.5,224.1 72.8,224.8 Q72.9,227.6 74,227.1 M80.3,228 Q80.2,227.1 77.6,228.1 Q78.1,230.9 79.1,230.2 M85.6,230.4 Q85.4,229.5 82.9,230.8 Q83.7,233.5 84.6,232.8 M91.2,232.2 Q90.9,231.3 88.6,232.9 Q89.7,235.5 90.5,234.7 M97.1,233.4 Q96.7,232.6 94.6,234.4 Q96,236.8 96.7,235.9 M103.3,234 Q102.8,233.2 100.9,235.2 Q102.5,237.5 103.1,236.5 M109.5,233.9 Q108.9,233.2 107.3,235.5 Q109.2,237.5 109.7,236.4 M115.6,232.8 Q114.9,232.3 113.7,234.8 Q115.9,236.5 116.2,235.3 M121.1,230.6 Q120.2,230.2 119.7,233 Q122.3,234 122.3,232.9 M126,226.9 Q125.1,226.7 125.1,229.5 Q127.9,230 127.6,228.9 M130.8,222.3 Q129.9,222.1 130.1,224.9 Q132.9,225.2 132.6,224.1 M135.6,217 Q134.7,216.9 135,219.7 Q137.8,219.9 137.4,218.8 M140.8,211.5 Q139.8,211.4 140,214.3 Q142.9,214.7 142.6,213.5 M146.7,206.2 Q145.7,206 145.6,209.1 Q148.7,209.7 148.5,208.4 M152.3,201.2 Q151.2,201 151.3,204.2 Q154.4,204.7 154.2,203.3 M158.3,195.9 Q157.2,195.7 157.2,198.9 Q160.3,199.5 160.2,198.1 M165.5,190.9 Q164.4,190.5 163.7,193.7 Q166.8,194.9 166.9,193.5 M174.8,188 Q174,187.2 172.1,189.9 Q174.4,192.3 175.1,191.1 M184.4,189.2 Q183.9,188.1 181,190 Q182.5,193.1 183.6,192.1 M192.6,192.3 Q192.3,191.1 189.1,192.6 Q190.1,195.9 191.3,195.1 M200.1,196.1 Q199.8,194.9 196.5,196.1 Q197.3,199.5 198.6,198.8 M207.2,200 Q206.9,198.8 203.7,200 Q204.3,203.4 205.7,202.7 M214.4,204.8 Q214.3,203.6 210.9,204.4 Q211.2,207.8 212.6,207.3 M220.8,210.1 Q220.8,208.9 217.4,209.5 Q217.5,212.9 218.9,212.4 M226.8,215.2 Q226.8,214 223.5,214.7 Q223.6,218 224.9,217.5 M232.8,219.7 Q232.7,218.6 229.5,219.5 Q229.9,222.7 231.2,222.2 M239.2,223.4 Q238.9,222.4 235.9,223.6 Q236.6,226.7 237.8,226 M245.9,226.8 Q245.7,225.8 242.8,227.1 Q243.6,230.2 244.7,229.5 M252.8,229.8 Q252.5,228.8 249.7,230.3 Q250.7,233.3 251.8,232.5 M259.8,232 Q259.3,231.1 256.7,232.9 Q258,235.8 259,234.8 M266.8,233.3 Q266.2,232.4 263.8,234.6 Q265.6,237.3 266.4,236.2 M273.9,233.4 Q273.1,232.6 271,235.2 Q273.3,237.6 274,236.4 M281.2,232.5 Q280.3,231.7 278.5,234.6 Q281.1,236.9 281.6,235.5 M288.7,230.9 Q287.7,230.2 286.1,233.2 Q288.9,235.4 289.4,234 M296.5,229 Q295.5,228.3 293.8,231.4 Q296.7,233.6 297.3,232.1 M304.5,227.1 Q303.5,226.4 301.7,229.6 Q304.7,231.8 305.2,230.3 M312.3,225.3 Q311.3,224.6 309.6,227.8 Q312.6,229.9 313.1,228.5 M319.9,223 Q318.8,222.4 317.3,225.8 Q320.4,227.8 320.9,226.3 M327.3,220.3 Q326,219.7 324.7,223.3 Q328.2,225.1 328.5,223.5 M334.1,216.7 Q332.7,216.3 331.8,220.3 Q335.7,221.7 335.8,219.9 M117.9,234.4 Q117.2,233.8 116.2,236.4 Q118.5,237.9 118.7,236.8 M123.7,231.6 Q122.9,231.2 122.6,234 Q125.2,234.9 125.1,233.7 M129,227.5 Q128.1,227.3 128.2,230 Q131,230.5 130.7,229.4 M134,222.6 Q133.1,222.5 133.4,225.3 Q136.2,225.5 135.8,224.4 M139.1,217.5 Q138.2,217.3 138.5,220.1 Q141.3,220.4 140.9,219.3 M144.5,212.2 Q143.5,212 143.6,215 Q146.6,215.4 146.3,214.2 M150.4,207.2 Q149.3,207.1 149.3,210.2 Q152.5,210.7 152.2,209.4 M156.1,202.1 Q155.1,201.9 155.1,205.1 Q158.3,205.6 158.1,204.2 M162.2,197 Q161.1,196.7 161,200 Q164.1,200.6 164,199.3 M169.2,192.8 Q168.2,192.3 167.3,195.4 Q170.2,196.9 170.4,195.5 M177.6,191.4 Q176.9,190.5 174.6,193 Q176.7,195.6 177.5,194.5 M185.8,193.2 Q185.3,192.1 182.4,193.9 Q183.6,197.1 184.8,196.2 M193.3,196.5 Q193,195.3 189.8,196.7 Q190.6,200.1 191.9,199.3 M200.5,200.3 Q200.2,199.1 196.9,200.4 Q197.6,203.8 198.9,203.1 M207.6,204.3 Q207.3,203.1 204,204.2 Q204.6,207.6 205.9,207 M214.2,209.1 Q214.1,207.9 210.8,208.6 Q210.9,212 212.3,211.5 M220.4,214.2 Q220.4,213.1 217.1,213.6 Q217.1,217 218.5,216.6 M226.5,219.2 Q226.5,218.1 223.2,218.8 Q223.4,222.1 224.7,221.6 M232.9,223.7 Q232.7,222.6 229.6,223.6 Q230.1,226.8 231.3,226.2 M239.7,227.4 Q239.4,226.3 236.4,227.5 Q237.2,230.7 238.3,230 M246.6,230.7 Q246.3,229.7 243.4,231.1 Q244.3,234.1 245.4,233.4 M253.7,233.6 Q253.4,232.6 250.6,234.2 Q251.7,237.1 252.8,236.3 M261.1,235.7 Q260.6,234.7 258,236.6 Q259.5,239.5 260.4,238.5 M268.6,236.8 Q267.9,235.9 265.6,238.2 Q267.6,240.9 268.4,239.7 M276.2,236.6 Q275.4,235.8 273.4,238.5 Q275.8,240.9 276.5,239.6 M284,235.5 Q283,234.8 281.3,237.7 Q284,239.9 284.5,238.6 M291.8,233.8 Q290.8,233.1 289.1,236.2 Q291.9,238.4 292.5,236.9 M299.7,232 Q298.6,231.3 296.9,234.5 Q299.8,236.6 300.4,235.2 M307.6,230.2 Q306.6,229.5 304.9,232.7 Q307.8,234.8 308.4,233.4 M315.5,228.2 Q314.4,227.6 312.8,230.8 Q315.9,232.9 316.4,231.4 M323.3,225.9 Q322.1,225.3 320.7,228.7 Q323.9,230.7 324.3,229.1 M330.9,222.9 Q329.6,222.4 328.4,226.1 Q332,227.8 332.3,226.2 M338.1,219.1 Q336.7,218.7 336,222.8 Q339.9,224 340.1,222.2 M379,190.8 Q379.5,192.4 375.1,193.8 Q373.1,189.6 375.1,189.1 M382.6,181.2 Q383.4,182.7 379.1,184.7 Q376.6,180.7 378.5,180 M385,171.2 Q386,172.6 381.9,175.1 Q378.9,171.4 380.8,170.4 M386.1,160.8 Q387.3,162.1 383.5,165.1 Q380,161.8 381.8,160.6 M385.3,149.9 Q386.6,151 383.5,154.5 Q379.6,151.9 381.1,150.5 M382.2,139.6 Q383.6,140.4 381.3,144.1 Q377.3,142.3 378.4,140.8 M377.7,130.7 Q379.1,131.1 377.5,134.8 Q373.6,133.7 374.5,132.2 M372.3,122.6 Q373.6,122.8 372.6,126.4 Q369,125.9 369.6,124.5 M365.7,115.2 Q366.9,115.1 366.7,118.7 Q363.2,119.1 363.4,117.6 M356.5,109.5 Q357.6,109 358.6,112.3 Q355.4,113.9 355.2,112.4 M347,107.2 Q347.9,106.5 349.6,109.4 Q347,111.5 346.5,110.2 M338.4,106.6 Q339.1,105.8 341,108.4 Q338.8,110.7 338.2,109.5 M330.3,106.6 Q331,105.8 333,108.1 Q331,110.5 330.3,109.4 M376.6,184.9 Q377.3,186.4 372.9,188.1 Q370.7,184 372.7,183.4 M379.5,175.6 Q380.4,177.1 376.1,179.3 Q373.4,175.4 375.3,174.6 M381.2,165.9 Q382.2,167.3 378.3,170.1 Q375,166.5 376.9,165.4 M381.5,155.9 Q382.7,157.2 379.2,160.4 Q375.6,157.4 377.2,156.1 M379.9,145.9 Q381.2,146.8 378.5,150.4 Q374.6,148.2 375.9,146.7 M376.5,136.8 Q377.9,137.4 375.9,141.1 Q372,139.6 373,138.1 M372.2,128.6 Q373.5,129 372.1,132.6 Q368.4,131.8 369.1,130.3 M366.8,121.3 Q368.1,121.4 367.4,124.9 Q363.8,124.8 364.3,123.3 M359.8,114.9 Q361,114.6 361.4,118.2 Q357.9,119.1 358,117.6 M351.1,111.2 Q352.1,110.6 353.5,113.8 Q350.6,115.6 350.2,114.2 M342.5,109.9 Q343.4,109.1 345.2,111.9 Q342.8,114.1 342.2,112.8 M334.5,109.5 Q335.2,108.8 337.1,111.2 Q335,113.5 334.4,112.4 M326.5,109.6 Q327.1,108.8 329.2,111 Q327.4,113.5 326.7,112.4 M370.6,187.2 Q371.2,188.8 366.8,190.2 Q364.8,185.9 366.8,185.5 M373.7,178.5 Q374.5,180.1 370.2,182.1 Q367.7,178.1 369.7,177.3 M375.8,169.6 Q376.8,171.1 372.7,173.6 Q369.7,169.8 371.6,168.9 M376.7,160.4 Q377.9,161.7 374.1,164.7 Q370.7,161.4 372.4,160.2 M376.2,151.1 Q377.6,152.1 374.5,155.6 Q370.6,153 372.1,151.6 M374,142.1 Q375.4,142.9 373.1,146.6 Q369.2,144.8 370.3,143.3 M370.7,134 Q372,134.5 370.4,138.1 Q366.5,137 367.4,135.5 M366.3,126.7 Q367.6,126.9 366.6,130.4 Q362.9,130 363.5,128.5 M360.8,120.3 Q362.1,120.2 361.9,123.8 Q358.4,124.2 358.6,122.7 M353.7,115.8 Q354.8,115.3 355.9,118.7 Q352.7,120.2 352.4,118.7 M345.8,113.7 Q346.7,113 348.4,115.9 Q345.8,118 345.2,116.7 M337.9,112.8 Q338.7,112.1 340.6,114.6 Q338.4,116.9 337.7,115.7 M330.3,112.6 Q330.9,111.8 332.9,114.2 Q330.9,116.5 330.3,115.4"/>'
    // pulido dorsal y contorno neon
    + '<path class="dr-pulido-dorsal" d="M68,218.7 L71.8,222.7 L76.4,226.1 L81.5,228.9 L86.8,231 L92.3,232.5 L97.9,233.3 L103.6,233.7 L109.1,233.6 L114.5,232.8 L119.4,231.1 L123.7,228.2 L127.8,224.4 L131.7,220.1 L135.7,215.6 L139.9,211 L144.6,206.6 L148.9,202.8 L153.3,198.8 L158.1,194.6 L163.7,190.7 L170.7,187.6 L178.6,187 L185.8,188.4 L192.1,190.8 L197.8,193.5 L203.2,196.5 L208.6,199.5 L214.1,203.2 L219.1,207.1 L223.7,211.1 L228.2,214.8 L232.6,218.3 L237.2,221.1 L242.3,223.9 L247.5,226.4 L252.7,228.6 L258,230.4 L263.3,231.7 L268.5,232.3 L273.8,232.3 L279.3,231.6 L284.8,230.5 L290.5,229.2 L296.3,227.8 L302.2,226.4 L308,225.1 L313.7,223.7 L319.2,222 L324.5,220.1 L329.5,217.8 L334,215.1 L338.2,212 M376.1,190.2 L378,185.5 L379.7,180.7 L381,175.8 L382,170.9 L382.8,165.9 L383.1,160.8 L383,155.6 L382.4,150.4 L381.2,145.2 L379.5,140.3 L377.5,135.6 L375.1,131.1 L372.5,126.8 L369.4,122.6 L365.9,118.6 L361.7,114.8 L356.7,111.9 L351.5,110.2 L346.4,109.2 L341.4,108.7 L336.6,108.5 L331.9,108.5 L326.9,108.6 L321.9,109.2 L317.1,110.2 L312.6,111.4"/>'
    + '<path class="dr-cuerpo-borde" d="M51.4,192.8 L54.7,196.7 L57.6,200.9 L60.3,205.1 L63,209.2 L65.7,213.2 L68.4,217 L71.3,220.3 L74.7,223.2 L78.5,225.6 L82.6,227.6 L86.9,229.2 L91.3,230.2 L95.8,230.9 L100.3,231.3 L104.7,231.4 L109,231.1 L113.1,230.6 L116.9,229.4 L120.1,227.7 L123.2,225.1 L126.2,221.9 L129.2,218.3 L132.3,214.5 L135.5,210.6 L139.2,206.6 L143.1,203 L146.4,199.9 L150,196.6 L153.9,193.1 L158.4,189.6 L163.8,186.1 L170.8,183.5 L178.4,182.9 L185.2,184 L191,185.9 L196.2,188.1 L201,190.5 L205.4,192.9 L209.8,195.4 L214.7,198.5 L219.1,201.9 L223.1,205.2 L226.9,208.5 L230.4,211.6 L233.9,214.3 L237.2,216.7 L241.1,218.9 L245.2,221.1 L249.3,223.1 L253.5,224.8 L257.6,226.3 L261.6,227.4 L265.6,228.2 L269.5,228.4 L273.5,228.3 L277.6,227.8 L281.9,227 L286.4,225.9 L291,224.8 L295.8,223.5 L300.6,222.4 L305.3,221.3 L310,220.2 L314.4,218.9 L318.7,217.5 L322.8,215.8 L326.6,214 L330.1,211.9 L333.2,209.7 L336.3,207.1 L339.3,204.2 L342.2,201.2 L344.9,198.1 L347.6,194.8 L350.1,191.5 L352.4,188.2 L354.3,184.7 L355.9,181.3 L357.3,177.6 L358.4,173.8 L359.2,169.8 L359.9,165.9 L360.3,162 L360.5,158.2 L360.6,154.5 L360.5,151 L360.1,147.3 L359.4,143.4 L358.3,139.5 L356.9,135.9 L355.2,132.5 L353.1,129.8 L351.1,128.1 L348.7,126.7 L345.4,125.4 L341.6,124.4 L337.3,123.7 L332.8,123.3 L328.5,123.2 L324.6,123.6 L320.4,124.3 L315.8,125.3 L310.9,126.5 L305.8,127.6 L302.2,110.4 L306.7,109.3 L311.3,108.1 L316.3,106.7 L321.8,105.5 L327.7,104.8 L333.2,104.8 L338.5,104.8 L344.1,105 L349.9,105.7 L356.1,107.2 L362.5,110.3 L368.1,114.7 L372.5,119.5 L376.2,124.3 L379.5,129.3 L382.4,134.4 L384.9,139.9 L386.9,145.7 L388.2,151.9 L388.8,158.1 L388.6,164.1 L387.9,170 L386.8,175.8 L385.3,181.4 L383.4,186.9 L381.1,192.4 L378.4,197.8 L375.3,202.8 L372.1,207.6 L368.5,212.1 L364.7,216.3 L360.6,220.2 L356.3,223.8 L351.7,227.2 L346.7,230.3 L341.3,233.1 L335.9,235.3 L330.6,237.1 L325.4,238.6 L320.2,240 L315.2,241.2 L310.2,242.3 L305.3,243.4 L300.5,244.4 L295.7,245.4 L290.7,246.3 L285.5,247.2 L280.1,247.9 L274.4,248.2 L268.5,248.1 L262.6,247.3 L256.9,246 L251.6,244.4 L246.4,242.5 L241.5,240.4 L236.7,238.2 L232.1,235.9 L227.3,233.3 L222.5,230.3 L218.1,227.1 L214,223.9 L210.2,220.8 L206.5,218 L203,215.5 L199.6,213.4 L195.4,211.1 L191.2,208.8 L187.1,206.7 L183.4,204.9 L179.9,203.6 L176.9,202.9 L174.8,202.9 L172.5,203.6 L169.6,205.3 L166.3,207.8 L162.8,210.9 L159.1,214.2 L154.8,217.5 L151.2,220.1 L147.7,222.9 L144,225.9 L140.2,229.2 L136.2,232.5 L131.8,235.8 L126.8,238.9 L121.1,241.3 L115.5,242.7 L109.8,243.4 L104.2,243.4 L98.8,242.6 L93.6,241.4 L88.5,239.7 L83.6,237.5 L78.9,234.9 L74.5,232.1 L70.2,228.9 L66.2,225.3 L62.8,221.1 L60.2,216.6 L57.9,212 L55.9,207.5 L53.8,203.2 L51.4,199 L48.6,195.2 Z"/>'
    // reflejo de luz recorriendo la piedra pulida
    + '<path class="dr-brillo" d="' + POSE + '"/>'
    + '</g></g>'

    // 5. Patas de apoyo con muslo/antebrazo, nudillos marcados y 4 garras agarrando y = 260
    + '<g class="dr-final dr-tarde dr-t2">'
    + '<ellipse class="dr-sombra-garra" cx="118.5" cy="260.4" rx="20" ry="2.4"/>'
    + '<ellipse class="dr-sombra-garra" cx="293.8" cy="260.4" rx="21" ry="2.4"/>'
    + '<path class="dr-mechon" d="M102,244 C92,243 86,247 82,253 C91,252 98,250 104,249 Z M313,242 C323,240 331,245 335,251 C326,250 319,248 312,248 Z"/>'
    + '<path class="dr-pata" d="M110,233 C97,236 96,246 105,250 C103,253 105,257.4 110,258.2 L127.5,258 C129,254 123,251 130.5,236 C126,231 117,230 110,233 Z M287,232 C285,241 280,252 283,258 C288,259 296,259 303.5,258 L306,255 C309,251.5 319,247 311,233 C305,228 294,229 287,232 Z"/>'
    + '<path class="dr-pata-luz" d="M113,236 C104,239 103,246 109,250 C109,253 111,255.5 114,256.4 M292,235 C290,242 286,252 288,256.2 C290,257 293,257 296,256.8"/>'
    + '<path class="dr-espiral" d="M116,238 C110,236 108,242 113,244.5 C117,246 119,242 116,240.5 M301,237 C307,235 310,241 305,243.5 C301,245 299,241 302,239.5"/>'
    + '<path class="dr-dedos" d="M118.6,254.2 Q107,253.1 102.1,256.9 L102.5,259.5 Q107.5,257.4 119,257 Z M118.3,254.2 Q113.3,252.6 110.5,257.2 L111.5,259.8 Q114.5,257.1 119.3,257 Z M117.5,256.5 Q119.4,256 119.6,259.4 L122,257.8 Q122.3,255.3 120.1,254.7 Z M118.5,256.9 Q127.6,257.3 131.5,259.7 L132.1,257.3 Q128.2,255.7 119.1,254.3 Z M293.6,254.4 Q282,253.1 277.1,256.9 L277.5,259.5 Q282.5,257.4 294,257.2 Z M293.3,254.3 Q288.3,252.6 285.5,257.2 L286.5,259.8 Q289.4,257.1 294.3,257.3 Z M292.6,256.7 Q294.5,256 294.7,259.4 L296.9,257.8 Q297.3,255.2 295,254.9 Z M293.5,257.1 Q302.6,257.3 306.6,259.7 L307,257.3 Q303.2,255.7 294.1,254.5 Z"/>'
    + '<path class="dr-nudillos-luz" d="M105.5,255.2 Q107.3,253.8 109.1,255.4 M112.2,254.8 Q114,253.4 115.8,255 M119.4,255 Q121.2,253.6 123,255.2 M126.2,255.8 Q128,254.4 129.8,256 M280.5,255.2 Q282.3,253.8 284.1,255.4 M287.2,254.8 Q289,253.4 290.8,255 M294.4,255 Q296.2,253.6 298,255.2 M301.2,255.8 Q303,254.4 304.8,256"/>'
    + '<path class="dr-garra-poly" d="M102.1,256.9 Q97.2,260.6 96.8,265.2 Q100.6,262.1 102.5,259.5 Z M110.5,257.2 Q107.3,261.5 107.6,267.4 Q110.2,263.5 111.5,259.8 Z M119.6,259.4 Q118.3,261.7 119.2,267.6 Q120.7,263.6 122,257.8 Z M131.5,259.7 Q136.3,260.6 136.3,264.6 Q133.1,261.9 132.1,257.3 Z M277.1,256.9 Q272.2,260.6 271.8,265.2 Q275.6,262.1 277.5,259.5 Z M285.5,257.2 Q282.3,261.5 282.6,267.4 Q285.2,263.5 286.5,259.8 Z M294.7,259.4 Q293.3,261.7 294.2,267.6 Q295.7,263.6 296.9,257.8 Z M306.6,259.7 Q311.3,260.6 311.3,264.6 Q308.1,261.9 307,257.3 Z"/>'
    + '<path class="dr-garra-luz" d="M102.1,256.9 Q97.2,260.6 96.8,265.2 M110.5,257.2 Q107.3,261.5 107.6,267.4 M119.6,259.4 Q118.3,261.7 119.2,267.6 M131.5,259.7 Q136.3,260.6 136.3,264.6 M277.1,256.9 Q272.2,260.6 271.8,265.2 M285.5,257.2 Q282.3,261.5 282.6,267.4 M294.7,259.4 Q293.3,261.7 294.2,267.6 M306.6,259.7 Q311.3,260.6 311.3,264.6"/>'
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
