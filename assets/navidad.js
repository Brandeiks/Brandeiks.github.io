/* ============================================================
   Adornos de Navidad para TODO el sitio. Solo se cargan en diciembre:
   lo decide assets/cursor.js (que esta en todas las paginas) con la
   fecha del visitante; el resto del ano este archivo ni se descarga.
   Para probar en cualquier fecha: ?navidad=1 (y ?navidad=0 lo apaga).
   - Guirnalda de luces de Navidad colgando justo debajo del menu.
   - Nieve cayendo suave por toda la pantalla (copos SVG vectoriales).
   - Un arbolito abajo a la izquierda que hace de boton: apaga o enciende
     los adornos (se recuerda en este navegador hasta el ano siguiente).
   - En la portada, un gorro de Papa Noel para el dragon de la terminal.
   Todo es SVG en linea, sin librerias, sin filtros pesados (60 fps),
   sin clics bloqueados (pointer-events: none salvo el boton) y con
   animaciones de transform/opacity.
   Con "reducir movimiento" no cae nieve: solo los adornos quietos.
   ============================================================ */
(function () {
  var VERDE = '#00ff88', ROJO = '#e23b3b', ORO = '#ffd25a', BLANCO = '#f4fff9';

  var css = ''
    + '.nv{position:fixed;inset:0;z-index:450;pointer-events:none;overflow:hidden;}'
    + 'html.nv-oculto .nv,html.nv-oculto .nv-gorro{display:none;}'
    // guirnalda de luces colgando bajo el nav
    + '.nv-guirnalda{position:fixed;top:58px;left:0;right:0;height:46px;pointer-events:none;}'
    + '.nv-guirnalda svg{display:block;width:100%;height:100%;overflow:visible;}'
    + '.nv-cable{fill:none;stroke:#123828;stroke-width:2.2;stroke-linecap:round;}'
    + '.nv-cable-brillo{fill:none;stroke:' + VERDE + ';stroke-width:.7;opacity:.28;stroke-linecap:round;}'
    + '.nv-casquillo{fill:#091c15;stroke:' + ORO + ';stroke-width:.55;}'
    + '.nv-luz{animation:nv-titila 3.2s ease-in-out infinite alternate;}'
    + '.nv-luz.p2{animation-duration:3.9s;animation-delay:-1.3s;}'
    + '.nv-luz.p3{animation-duration:2.7s;animation-delay:-2.1s;}'
    // nieve cayendo suave (capa exterior cae, interior deriva)
    + '.nv-copo{position:absolute;top:-26px;left:0;will-change:transform;animation:nv-cae linear infinite;}'
    + '.nv-deriva{animation:nv-deriva ease-in-out infinite alternate;}'
    + '.nv-copo svg{display:block;width:100%;height:100%;}'
    // boton arbolito (abajo a la izquierda, igual que la calabaza)
    + '.nv-boton{position:fixed;left:16px;bottom:14px;z-index:460;width:54px;height:58px;padding:0;border:0;'
    + 'background:none;cursor:pointer;transition:transform .2s,opacity .3s;}'
    + '.nv-boton:hover{transform:translateY(-3px) rotate(-3deg);}'
    + '.nv-boton:focus-visible{outline:2px solid ' + VERDE + ';outline-offset:3px;border-radius:8px;}'
    + '.nv-boton svg{display:block;width:100%;height:100%;}'
    + '.nv-estrella{animation:nv-titila 2.4s ease-in-out infinite alternate;transform-origin:28px 8px;}'
    + '.nv-bolas{animation:nv-titila 3.1s ease-in-out -1.1s infinite alternate;}'
    + 'html.nv-oculto .nv-boton{opacity:.42;}'
    + 'html.nv-oculto .nv-boton .nv-aura,html.nv-oculto .nv-boton .nv-estrella,html.nv-oculto .nv-boton .nv-bolas{animation:none;opacity:.25;}'
    // gorro de Papa Noel del dragon
    + '.nv-gorro .tela{fill:' + ROJO + ';stroke:#7a1616;stroke-width:.95;stroke-linejoin:round;}'
    + '.nv-gorro .sombra{fill:#a82020;opacity:.65;}'
    + '.nv-gorro .brillo{fill:none;stroke:#ff9e9e;stroke-width:.85;opacity:.48;stroke-linecap:round;}'
    + '.nv-gorro .piel{fill:' + BLANCO + ';stroke:' + VERDE + ';stroke-width:.75;stroke-linejoin:round;}'
    + '.nv-gorro .piel-sombra{fill:#c7e5d8;opacity:.65;}'
    + '.nv-gorro .dorado{fill:' + ORO + ';}'
    // keyframes (solo transform y opacity -> 60 fps)
    + '@keyframes nv-titila{from{opacity:.48;}to{opacity:1;}}'
    + '@keyframes nv-cae{from{transform:translateY(-10px);}to{transform:translateY(calc(100vh + 40px));}}'
    + '@keyframes nv-deriva{from{transform:translateX(-16px) rotate(-14deg);}to{transform:translateX(16px) rotate(14deg);}}'
    + '@media(max-width:700px){.nv-guirnalda{top:46px;height:36px;}.nv-copo.nv-extra{display:none;}'
    + '.nv-boton{width:44px;height:48px;left:10px;bottom:10px;}}'
    + '@media(prefers-reduced-motion:reduce){.nv *,.nv-boton *{animation:none!important;transition:none!important;}'
    + '.nv-copo{display:none;}}'
    + '@media print{.nv,.nv-boton,.nv-gorro{display:none!important;}}';

  // Guirnalda vectorial de luces (viewBox 1920x48 con slice centrado: bombillas sin deformar en cualquier ancho)
  function guirnalda() {
    var W = 1920, arcos = 12, paso = W / arcos;
    var colores = [
      { id: 'nv-gv', c: VERDE, p: '' },
      { id: 'nv-gr', c: ROJO,  p: 'p2' },
      { id: 'nv-go', c: ORO,   p: 'p3' }
    ];
    var cable = 'M0,2';
    var luces = '';
    var idx = 0;
    for (var i = 0; i < arcos; i++) {
      var x0 = i * paso, x1 = (i + 1) * paso, xm = x0 + paso / 2;
      cable += ' Q' + xm.toFixed(1) + ',26 ' + x1.toFixed(1) + ',2';
      // 3 bombillas por arco (t = 0.22, 0.5, 0.78 sobre la cuadratica)
      [0.22, 0.5, 0.78].forEach(function (t) {
        var u = 1 - t;
        var x = u * u * x0 + 2 * u * t * xm + t * t * x1;
        var y = u * u * 2 + 2 * u * t * 26 + t * t * 2;
        var col = colores[idx % colores.length];
        var incl = t < 0.4 ? 10 : (t > 0.6 ? -10 : 0);
        idx++;
        luces += '<g transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + incl + ')">'
          + '<rect class="nv-casquillo" x="-2.1" y="-0.6" width="4.2" height="3.6" rx="1"/>'
          + '<g class="nv-luz ' + col.p + '">'
          + '<circle cx="0" cy="8.2" r="10.5" fill="url(#' + col.id + ')"/>'
          + '<path d="M-2.2,3 C-3.6,6 -3.1,10.8 0,12.2 C3.1,10.8 3.6,6 2.2,3 Z" fill="' + col.c + '"/>'
          + '<circle cx="-0.9" cy="6.4" r="1" fill="#ffffff" opacity=".82"/>'
          + '</g></g>';
      });
    }
    return '<svg viewBox="0 0 1920 48" preserveAspectRatio="xMidYMin slice">'
      + '<defs>'
      + '<radialGradient id="nv-gv" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="' + VERDE + '" stop-opacity=".5"/><stop offset="1" stop-color="' + VERDE + '" stop-opacity="0"/></radialGradient>'
      + '<radialGradient id="nv-gr" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="' + ROJO + '" stop-opacity=".52"/><stop offset="1" stop-color="' + ROJO + '" stop-opacity="0"/></radialGradient>'
      + '<radialGradient id="nv-go" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="' + ORO + '" stop-opacity=".5"/><stop offset="1" stop-color="' + ORO + '" stop-opacity="0"/></radialGradient>'
      + '</defs>'
      + '<path class="nv-cable" d="' + cable + '"/>'
      + '<path class="nv-cable-brillo" d="' + cable + '"/>'
      + luces
      + '</svg>';
  }

  // Dos formas de copo en SVG: cristal de 6 puntas y mota suave de nieve
  var COPO_CRISTAL = '<svg viewBox="0 0 20 20">'
    + '<g stroke="' + BLANCO + '" stroke-width="1.2" stroke-linecap="round" fill="none">'
    + '<path d="M10,2 L10,18 M3.1,6 L16.9,14 M16.9,6 L3.1,14"/>'
    + '<path stroke-width=".9" d="M8,4.3 L10,6 L12,4.3 M8,15.7 L10,14 L12,15.7 '
    + 'M4.5,8.6 L6.8,8.2 L5.8,6 M15.5,11.4 L13.2,11.8 L14.2,14 '
    + 'M14.2,6 L13.2,8.2 L15.5,8.6 M5.8,14 L6.8,11.8 L4.5,11.4"/>'
    + '</g></svg>';
  var COPO_MOTA = '<svg viewBox="0 0 12 12"><circle cx="6" cy="6" r="3.4" fill="' + BLANCO + '"/></svg>';

  // Nieve distribuida de forma determinista y equilibrada (sin saltos al cargar)
  function nieve() {
    // [left%, tamano px, duracion caida s, duracion deriva s, delay negativo s, opacidad, esCristal, soloDesktop]
    var datos = [
      [4,  13, 17, 4.2, -3,  .58, 1, 0],
      [9,   6, 22, 5.1, -14, .34, 0, 1],
      [14, 10, 19, 3.8, -8,  .46, 1, 0],
      [20,  7, 15, 4.6, -11, .42, 0, 0],
      [26, 14, 21, 5.4, -2,  .62, 1, 1],
      [32,  6, 25, 4.0, -18, .30, 0, 0],
      [38, 11, 16, 4.8, -6,  .50, 1, 0],
      [44,  7, 23, 5.5, -15, .36, 0, 1],
      [50, 13, 18, 4.3, -9,  .55, 1, 0],
      [56,  6, 20, 3.7, -4,  .35, 0, 1],
      [62, 12, 24, 5.0, -19, .52, 1, 0],
      [68,  7, 16, 4.4, -12, .40, 0, 1],
      [74, 14, 19, 4.9, -5,  .60, 1, 0],
      [80,  6, 22, 3.9, -16, .34, 0, 1],
      [86, 11, 17, 4.7, -7,  .50, 1, 0],
      [91,  7, 21, 5.2, -13, .38, 0, 0],
      [96, 13, 18, 4.1, -10, .56, 1, 1],
      [18, 12, 26, 5.6, -21, .44, 1, 1],
      [47,  8, 15, 3.6, -1,  .42, 0, 0],
      [77, 10, 23, 4.5, -17, .46, 1, 1],
      [60,  5, 20, 4.2, -6,  .32, 0, 0],
      [35,  5, 18, 3.9, -12, .30, 0, 1]
    ];
    return datos.map(function (d) {
      return '<div class="nv-copo' + (d[7] ? ' nv-extra' : '') + '" style="left:' + d[0] + '%;width:' + d[1] + 'px;height:' + d[1]
        + 'px;opacity:' + d[5] + ';animation-duration:' + d[2] + 's;animation-delay:' + d[4] + 's">'
        + '<div class="nv-deriva" style="animation-duration:' + d[3] + 's;animation-delay:' + (d[4] / 2).toFixed(1) + 's">'
        + (d[6] ? COPO_CRISTAL : COPO_MOTA) + '</div></div>';
    }).join('');
  }

  // Boton arbolito de Navidad (SVG puro, sin filtros blur, en la paleta jade + #00ff88 + rojo + dorado)
  var ARBOL = '<svg viewBox="0 0 56 60" aria-hidden="true">'
    + '<defs>'
    + '<radialGradient id="nv-aura-g" cx="50%" cy="54%" r="50%"><stop offset="0" stop-color="' + VERDE + '" stop-opacity=".35"/><stop offset="1" stop-color="' + VERDE + '" stop-opacity="0"/></radialGradient>'
    + '<linearGradient id="nv-pino-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22a86e"/><stop offset=".55" stop-color="#0f6440"/><stop offset="1" stop-color="#073823"/></linearGradient>'
    + '</defs>'
    + '<circle class="nv-aura" cx="28" cy="33" r="25" fill="url(#nv-aura-g)"/>'
    // maceta/regalo rojo y dorado en la base
    + '<rect x="22" y="47" width="12" height="9" rx="1.5" fill="' + ROJO + '" stroke="' + VERDE + '" stroke-width=".9"/>'
    + '<path d="M28,47 L28,56 M22,51.5 L34,51.5" stroke="' + ORO + '" stroke-width="1.4"/>'
    // copa en 3 pisos con silueta limpia y borde neon
    + '<path d="M28,11 L17,24 L22,24 L13,36 L19,36 L9,48 L47,48 L37,36 L43,36 L34,24 L39,24 Z" fill="url(#nv-pino-g)" stroke="' + VERDE + '" stroke-width="1.2" stroke-linejoin="round"/>'
    // espumillon dorado sutil
    + '<path d="M21,23 Q28,27 35,23 M16,35 Q28,40 40,35 M12,45 Q28,49 44,45" fill="none" stroke="' + ORO + '" stroke-width="1" opacity=".75" stroke-linecap="round"/>'
    // bolas festivas
    + '<g class="nv-bolas">'
    + '<circle cx="25" cy="21" r="2.1" fill="' + ROJO + '"/>'
    + '<circle cx="32" cy="27" r="2" fill="' + ORO + '"/>'
    + '<circle cx="21" cy="33" r="2.2" fill="' + VERDE + '"/>'
    + '<circle cx="35" cy="35" r="2.2" fill="' + ROJO + '"/>'
    + '<circle cx="17" cy="43" r="2.2" fill="' + ORO + '"/>'
    + '<circle cx="29" cy="42" r="2.3" fill="' + ROJO + '"/>'
    + '<circle cx="39" cy="43" r="2.1" fill="' + VERDE + '"/>'
    + '</g>'
    // estrella dorada en la punta
    + '<path class="nv-estrella" d="M28,2.5 L29.8,6.7 L34.4,7 L30.9,10 L32,14.5 L28,12 L24,14.5 L25.1,10 L21.6,7 L26.2,6.7 Z" fill="' + ORO + '"/>'
    + '</svg>';

  // Gorro de Papa Noel sobre la coronilla del dragon (.dragon .dr-cabeza > g, mismo anclaje que halloween.js)
  var GORRO = '<g class="nv-gorro" transform="rotate(-10 33 -22)">'
    // copa roja continua arqueada hacia atras con punta caida y pliegue natural
    + '<path class="tela" d="M21,-22 C18,-28 14,-32 7.5,-33.5 C6.5,-42.5 14.5,-49.5 27,-48.5 C38,-47.5 44.5,-37.5 45.5,-22 Z"/>'
    + '<path class="sombra" d="M21,-22.5 C20,-29 17,-34 11,-36 C17,-37 22,-35 26,-31 C24,-28 24,-25 25,-22.5 Z"/>'
    + '<path class="brillo" d="M25,-45.5 C34,-45 40,-39 42,-28"/>'
    // pompon blanco mullido en la punta caida
    + '<circle class="piel" cx="6.2" cy="-33.5" r="4.8"/>'
    + '<path class="piel-sombra" d="M2.6,-31.4 A4.6,4.6 0 0,0 10.4,-32.4 A4.8,4.8 0 0,1 2.6,-31.4 Z"/>'
    // borde de piel blanca mullida abrazando la coronilla (x = 17..49)
    + '<path class="piel" d="M18,-22.5 C17.5,-25.5 21,-27 24.5,-26 C27.5,-27.5 32.5,-27.6 36,-26.4 C39.5,-27.5 44.5,-26.8 47,-25 C49.5,-23.5 49,-20.2 46,-19.8 C41.5,-19.4 37,-19.4 33,-19.4 C28.5,-19.4 23,-19.6 19.5,-20.2 C17.8,-20.5 17.5,-21.4 18,-22.5 Z"/>'
    + '<path class="piel-sombra" d="M19.5,-20.4 C27,-19.6 38,-19.6 46.5,-20.2 C43,-21.5 37,-21.6 32,-21.4 C26.5,-21.4 22,-21.2 19.5,-20.4 Z"/>'
    // pequeno destello dorado en el borde
    + '<circle class="dorado" cx="38.5" cy="-23.2" r="1.2"/>'
    + '</g>';

  // "ocultar" vale para el diciembre de este ano: el siguiente vuelven a salir
  var ANIO = String(new Date().getFullYear());
  function guardado(v) {
    try { if (v === undefined) return localStorage.getItem('nv-oculto') === ANIO; localStorage.setItem('nv-oculto', v ? ANIO : ''); }
    catch (e) { return false; }
  }

  // el dragon de la portada se crea con su propio script: se espera a que exista
  function gorroParaElDragon(intentos) {
    var cabeza = document.querySelector('.dragon .dr-cabeza > g');
    if (cabeza) {
      if (!cabeza.querySelector('.nv-gorro')) cabeza.insertAdjacentHTML('beforeend', GORRO);
    } else if (intentos > 0 && document.querySelector('#hero .terminal')) {
      setTimeout(function () { gorroParaElDragon(intentos - 1); }, 250);
    }
  }

  function iniciar() {
    if (document.querySelector('.nv')) return;
    var estilo = document.createElement('style');
    estilo.setAttribute('data-navidad', '');
    estilo.textContent = css;
    document.head.appendChild(estilo);

    var capa = document.createElement('div');
    capa.className = 'nv';
    capa.setAttribute('aria-hidden', 'true');
    capa.innerHTML = '<div class="nv-guirnalda">' + guirnalda() + '</div>' + nieve();
    document.body.appendChild(capa);

    // ajusta la guirnalda exactamente al borde inferior del nav (funciona en todas las paginas y moviles)
    var barraGuirnalda = capa.querySelector('.nv-guirnalda');
    var ajustarGuirnalda = function () {
      var menu = document.querySelector('nav');
      if (menu && barraGuirnalda) {
        var b = Math.round(menu.getBoundingClientRect().bottom);
        if (b > 0) barraGuirnalda.style.top = (b - 1) + 'px';
      }
    };
    ajustarGuirnalda();
    window.addEventListener('resize', ajustarGuirnalda);

    var boton = document.createElement('button');
    boton.type = 'button';
    boton.className = 'nv-boton';
    boton.innerHTML = ARBOL;
    var pintar = function () {
      var oculto = document.documentElement.classList.contains('nv-oculto');
      var texto = oculto ? 'Mostrar los adornos de Navidad' : 'Ocultar los adornos de Navidad';
      boton.setAttribute('aria-label', texto);
      boton.title = texto;
      boton.setAttribute('aria-pressed', String(!oculto));
    };
    boton.addEventListener('click', function () {
      var oculto = document.documentElement.classList.toggle('nv-oculto');
      guardado(oculto);
      pintar();
    });
    if (guardado()) document.documentElement.classList.add('nv-oculto');
    pintar();
    document.body.appendChild(boton);

    gorroParaElDragon(20);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
