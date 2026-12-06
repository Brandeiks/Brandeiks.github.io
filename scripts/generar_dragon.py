# -*- coding: utf-8 -*-
"""Genera assets/dragon.js (el dragon de jade de la portada) a partir de
scripts/dragon.plantilla.js: calcula la trayectoria de vuelo serpentina, la pose
en S dinamica con ahusamiento organico de pecho a cola, bandas musculares de luz
y sombra en el cilindro del cuerpo, vientre claro segmentado con placas en
relieve, filas de escamas superpuestas que siguen la curva, cresta dorsal de
aletas, patas con nudillos y 4 garras agarrando y = 260, pata delantera lejana
acunando la perla en llamas, penacho de la cola y posicion de la cabeza.

Uso:  python scripts/generar_dragon.py            (escribe assets/dragon.js)
      python scripts/generar_dragon.py otro.js    (escribe en otra ruta)

Sistema de coordenadas: viewBox 0 0 420 260; el borde superior de la terminal
esta en y = 260 y la terminal ocupa x 0..420. El vuelo sale fuera del viewBox.
"""
import math
import os
import sys


def sub(a, b):
    return (a[0] - b[0], a[1] - b[1])


def add(a, b):
    return (a[0] + b[0], a[1] + b[1])


def mul(a, k):
    return (a[0] * k, a[1] * k)


def norm(a):
    l = math.hypot(*a) or 1e-9
    return (a[0] / l, a[1] / l)


def catmull_rom(points, alpha=0.5):
    pts = [sub(mul(points[0], 2), points[1])] + points + [sub(mul(points[-1], 2), points[-2])]
    segs = []
    for i in range(1, len(pts) - 2):
        p0, p1, p2, p3 = pts[i - 1], pts[i], pts[i + 1], pts[i + 2]
        t0 = 0.0
        t1 = t0 + max(math.dist(p0, p1), 1e-6) ** alpha
        t2 = t1 + max(math.dist(p1, p2), 1e-6) ** alpha
        t3 = t2 + max(math.dist(p2, p3), 1e-6) ** alpha

        def m(pa, pb, pc, ta, tb, tc):
            return tuple(
                (t2 - t1)
                * (
                    (pb[k] - pa[k]) / (tb - ta)
                    - (pc[k] - pa[k]) / (tc - ta)
                    + (pc[k] - pb[k]) / (tc - tb)
                )
                for k in range(2)
            )

        m1 = m(p0, p1, p2, t0, t1, t2)
        m2 = m(p1, p2, p3, t1, t2, t3)
        segs.append((p1, add(p1, mul(m1, 1 / 3)), sub(p2, mul(m2, 1 / 3)), p2))
    return segs


def bez(s, t):
    p0, c1, c2, p1 = s
    u = 1 - t
    return tuple(
        u ** 3 * p0[k] + 3 * u * u * t * c1[k] + 3 * u * t * t * c2[k] + t ** 3 * p1[k]
        for k in range(2)
    )


def muestrear(segs, n=120):
    out, s, prev = [], 0.0, None
    for seg in segs:
        for i in range(n + 1):
            p = bez(seg, i / n)
            if prev is not None:
                s += math.dist(prev, p)
            if prev is None or i > 0:
                out.append((s, p))
            prev = p
    return out


def punto_en(mu, s):
    if s <= 0:
        return mu[0][1]
    if s >= mu[-1][0]:
        return mu[-1][1]
    lo, hi = 0, len(mu) - 1
    while lo + 1 < hi:
        mid = (lo + hi) // 2
        if mu[mid][0] <= s:
            lo = mid
        else:
            hi = mid
    s0, p0 = mu[lo]
    s1, p1 = mu[hi]
    k = (s - s0) / ((s1 - s0) or 1e-9)
    return (p0[0] + (p1[0] - p0[0]) * k, p0[1] + (p1[1] - p0[1]) * k)


def tangente(mu, s, h=1.8):
    a = punto_en(mu, max(0.0, s - h))
    b = punto_en(mu, min(mu[-1][0], s + h))
    return norm(sub(b, a))


def f(x):
    r = round(x, 1)
    if r == 0:
        return '0'
    return str(int(r)) if r == int(r) else ('%.1f' % r)


def P(p):
    return f(p[0]) + ',' + f(p[1])


def ang(t):
    return math.degrees(math.atan2(t[1], t[0]))


def path_d(segs):
    d = 'M' + P(segs[0][0])
    for _, c1, c2, p1 in segs:
        d += ' C' + P(c1) + ' ' + P(c2) + ' ' + P(p1)
    return d


def smooth_poly(pts, closed=True):
    d = 'M' + P(pts[0]) + ' ' + ' '.join('L' + P(q) for q in pts[1:])
    return d + (' Z' if closed else '')


def lerp(a, b, t):
    return a + (b - a) * t


def smoothstep(edge0, edge1, x):
    t = max(0.0, min(1.0, (x - edge0) / (edge1 - edge0)))
    return t * t * (3.0 - 2.0 * t)


# --- 1. Recorrido: vuelo serpentino + pose final en S (cola -> cabeza) ---
VUELO = [
    (760, 24),
    (645, -6),
    (525, 36),
    (405, 4),
    (285, 48),
    (175, 14),
    (90, 52),
    (36, 88),
    (16, 134),
    (26, 174),
]

POSE = [
    (50, 194),   # cola fina: arranque del penacho (limpio a 1280px y 375px)
    (70, 224),   # bajada sinuosa hacia la grupa
    (94, 236),   # cadera
    (120, 235),  # apoyo pata trasera (altura holgada para muslo, tobillo y nudillos)
    (148, 211),  # subida energetica al arco central
    (174, 193),  # cresta del arco en S
    (204, 204),  # bajada suave dejando ventana amplia para la perla y la garra alzada
    (234, 226),  # descenso al torso delantero
    (266, 238),  # curva baja delantera
    (298, 234),  # apoyo pata delantera (hombro, antebrazo, nudillos y 4 garras en y = 260)
    (340, 220),  # pecho ancho y musculoso ascendiendo
    (368, 188),  # curva exterior del pecho-cuello
    (374, 150),  # cuello erguido y estilizado
    (358, 120),  # arco superior del cuello
    (330, 114),  # cuello girando con porte hacia la izquierda
    (304, 119),  # union con la cabeza mirando con intencion hacia la perla
]

segs = catmull_rom(VUELO + POSE)
segs_pose = segs[len(VUELO):]
d_ruta, d_pose = path_d(segs), path_d(segs_pose)
mu = muestrear(segs_pose)
L = mu[-1][0]


# --- 2. Perfil anatomico organico r(u): pecho poderoso -> cintura -> grupa -> cola ahusada ---
RADIO_CTRL = [
    (0.00, 1.9),   # punta fina de la cola entrando al penacho
    (0.07, 3.6),   # cola delgada y flexible
    (0.16, 6.2),   # transicion natural de cola a grupa
    (0.27, 9.6),   # musculatura de la grupa trasera
    (0.36, 10.4),  # pico de cadera
    (0.48, 9.5),   # cintura agil en el arco central (da silueta serpentina, no tubo)
    (0.60, 10.8),  # ensanchamiento hacia el torso
    (0.72, 13.6),  # pecho y hombros poderosos
    (0.80, 14.2),  # maxima musculatura toracica
    (0.89, 10.6),  # cuello fuerte pero estilizado
    (0.95, 9.2),   # garganta esbelta
    (1.00, 8.8),   # encaje limpio en la nuca
]


def radio(u):
    u = max(0.0, min(1.0, u))
    for i in range(len(RADIO_CTRL) - 1):
        u0, r0 = RADIO_CTRL[i]
        u1, r1 = RADIO_CTRL[i + 1]
        if u <= u1:
            t = (u - u0) / (u1 - u0)
            t = 0.5 - 0.5 * math.cos(math.pi * t)
            return lerp(r0, r1, t)
    return RADIO_CTRL[-1][1]


def normal_izq(t):
    return (t[1], -t[0])


def cinta(u_ini, u_fin, k_a, k_b, pasos=90):
    borde_a, borde_b = [], []
    for i in range(pasos + 1):
        u = lerp(u_ini, u_fin, i / pasos)
        s = u * L
        p = punto_en(mu, s)
        n = normal_izq(tangente(mu, s))
        r = radio(u)
        borde_a.append(add(p, mul(n, r * k_a)))
        borde_b.append(add(p, mul(n, r * k_b)))
    return smooth_poly(borde_a + list(reversed(borde_b)), closed=True)


def cinta_dinamica(u_ini, u_fin, fn_a, fn_b, pasos=92):
    ba, bb = [], []
    for i in range(pasos + 1):
        u = lerp(u_ini, u_fin, i / pasos)
        s = u * L
        p = punto_en(mu, s)
        n = normal_izq(tangente(mu, s))
        r = radio(u)
        ba.append(add(p, mul(n, r * fn_a(u))))
        bb.append(add(p, mul(n, r * fn_b(u))))
    return smooth_poly(ba + list(reversed(bb)), closed=True)


def curva_desplazada(u_ini, u_fin, k_fn, pasos=80):
    pts = []
    for i in range(pasos + 1):
        u = lerp(u_ini, u_fin, i / pasos)
        s = u * L
        p = punto_en(mu, s)
        n = normal_izq(tangente(mu, s))
        r = radio(u)
        pts.append(add(p, mul(n, r * k_fn(u))))
    return smooth_poly(pts, closed=False)


# --- 3. Volumen muscular de jade tallado (en 2 tramos limpios sin cruces en el hombro) ---
d_cuerpo = cinta(0.0, 1.0, 1.0, -1.0, pasos=104)

# Banda muscular media (jade imperial sobre el flanco dorsal: cuerpo + cuello/pecho)
d_musculo_medio = (
    cinta(0.02, 0.70, 0.96, -0.26, pasos=64)
    + ' '
    + cinta(0.72, 0.99, -0.96, 0.26, pasos=36)
)

# Banda de luz dorsal translucida (volumen redondeado del lomo)
d_luz_cuerpo = (
    cinta(0.03, 0.69, 0.88, 0.22, pasos=62)
    + ' '
    + cinta(0.73, 0.99, -0.88, -0.22, pasos=34)
)

# Cresta especular de jade pulido (brillo fino en la parte alta del musculo)
d_especular_cuerpo = (
    cinta(0.06, 0.67, 0.72, 0.48, pasos=56)
    + ' '
    + cinta(0.75, 0.97, -0.72, -0.48, pasos=30)
)

# Surco de sombra cilindrica (separa el flanco muscular del vientre sin cruces)
d_sombra_nucleo = (
    cinta(0.05, 0.68, -0.14, -0.42, pasos=58)
    + ' '
    + cinta(0.74, 0.98, 0.14, 0.42, pasos=30)
)

# Sombra profunda en el borde inferior
d_sombra_cuerpo = (
    cinta(0.02, 0.69, -0.68, -0.99, pasos=58)
    + ' '
    + cinta(0.73, 0.98, 0.68, 0.99, pasos=30)
)

# Vientre claro segmentado (dos tramos separados naturalmente en el hombro delantero)
d_vientre_cuerpo = cinta(0.08, 0.68, -0.36, -0.96, pasos=60)
d_vientre_cuello = cinta(0.75, 0.99, 0.36, 0.96, pasos=34)

d_costura_vientre = (
    curva_desplazada(0.08, 0.68, lambda u: -0.36, pasos=50)
    + ' '
    + curva_desplazada(0.75, 0.99, lambda u: 0.36, pasos=26)
)


def costillas_vientre(u_ini, u_fin, signo_vientre, paso=7.8):
    """Placas ventrales superpuestas con ranura oscura y bisel claro."""
    sombras, luces = [], []
    s = u_ini * L
    s_fin = u_fin * L
    while s <= s_fin:
        u = s / L
        p = punto_en(mu, s)
        t = tangente(mu, s)
        n = normal_izq(t)
        r = radio(u)
        a = add(p, mul(n, signo_vientre * r * 0.38))
        b = add(p, mul(n, signo_vientre * r * 0.94))
        c = add(add(p, mul(n, signo_vientre * r * 0.66)), mul(t, 2.4))
        sombras.append('M%s Q%s %s' % (P(a), P(c), P(b)))
        # bisel iluminado justo delante de la ranura
        off = mul(t, 1.3)
        luces.append('M%s Q%s %s' % (P(add(a, off)), P(add(c, off)), P(add(b, off))))
        s += paso
    return ' '.join(sombras), ' '.join(luces)


vp_s1, vp_l1 = costillas_vientre(0.10, 0.67, -1.0, paso=7.8)
vp_s2, vp_l2 = costillas_vientre(0.76, 0.97, 1.0, paso=7.2)
d_placas_sombra = vp_s1 + ' ' + vp_s2
d_placas_luz = vp_l1 + ' ' + vp_l2

# Pulido dorsal y vetas de jade nefrita
d_pulido_dorsal = (
    curva_desplazada(0.06, 0.67, lambda u: 0.60, pasos=52)
    + ' '
    + curva_desplazada(0.75, 0.98, lambda u: -0.60, pasos=26)
)
d_veta_jade = (
    curva_desplazada(0.08, 0.66, lambda u: 0.16 + 0.24 * math.sin(u * 28.0), pasos=64)
    + ' '
    + curva_desplazada(0.74, 0.97, lambda u: -0.18 + 0.18 * math.sin(u * 26.0), pasos=28)
)

# --- 4. Escamas imbricadas (superpuestas con profundidad real siguiendo la curva) ---
escamas_tejas = []
escamas_bisel = []


def agregar_escamas_imbricadas(u_ini, u_fin, signo_dorsal, paso_base=8.4):
    """Genera 3 filas escalonadas de escamas en teja superpuestas con relieve.
    Las filas exteriores desaparecen naturalmente al afinarse la cola."""
    # (posicion lateral relativa a r, desplazamiento de fase, radio minimo requerido)
    filas = [
        (0.64, 0.0, 5.2),
        (0.32, 0.5, 3.2),
        (-0.02, 0.0, 6.2),
    ]
    for k_lat, fase, r_min in filas:
        s = u_ini * L + fase * paso_base
        s_fin = u_fin * L
        while s <= s_fin:
            u = s / L
            r = radio(u)
            if r >= r_min:
                p = punto_en(mu, s)
                t = tangente(mu, s)
                n = mul(normal_izq(t), signo_dorsal)
                # tamano proporcional al grosor local del cuerpo
                w = max(2.2, r * 0.26)    # semiancho transversal de la escama
                l_f = max(2.8, r * 0.34)  # largo frontal (superposicion hacia atras/cola)
                centro = add(p, mul(n, r * k_lat))
                # Cada escama es una teja en hoja/escudo orientada hacia la cola (-t)
                b_sup = add(add(centro, mul(t, l_f * 0.52)), mul(n, w * 0.85))
                b_inf = add(add(centro, mul(t, l_f * 0.52)), mul(n, -w * 0.85))
                punta = add(centro, mul(t, -l_f * 0.95))
                c_sup = add(add(centro, mul(t, -l_f * 0.25)), mul(n, w * 0.98))
                c_inf = add(add(centro, mul(t, -l_f * 0.25)), mul(n, -w * 0.98))
                # Poligono cerrado de teja superpuesta
                escamas_tejas.append(
                    'M%s Q%s %s Q%s %s Q%s %s Z'
                    % (P(b_sup), P(c_sup), P(punta), P(c_inf), P(b_inf), P(add(centro, mul(t, l_f * 0.18))), P(b_sup))
                )
                # Bisel luminoso en el labio elevado de la escama
                bs = add(add(centro, mul(t, l_f * 0.12)), mul(n, w * 0.65))
                bi = add(add(centro, mul(t, l_f * 0.12)), mul(n, -w * 0.52))
                pt_l = add(punta, mul(t, 0.7))
                escamas_bisel.append(
                    'M%s Q%s %s Q%s %s'
                    % (P(bs), P(add(c_sup, mul(t, 0.5))), P(pt_l), P(add(c_inf, mul(t, 0.5))), P(bi))
                )
            # paso proporcional al grosor para que las escamas se compriman naturalmente en la cola
            s += max(5.2, paso_base * (0.58 + 0.42 * (r / 11.5)))


agregar_escamas_imbricadas(0.06, 0.67, 1.0, paso_base=8.4)
agregar_escamas_imbricadas(0.75, 0.96, -1.0, paso_base=8.2)
d_escamas_tejas = ' '.join(escamas_tejas)
d_escamas_bisel = ' '.join(escamas_bisel)

# --- 5. Cresta dorsal de aletas talladas ---
crestas_relleno = []
crestas_luz = []


def agregar_cresta(u_ini, u_fin, signo_dorsal, paso=12.8, altura_max=12.4):
    s = u_ini * L
    s_fin = u_fin * L
    while s <= s_fin:
        u = s / L
        p = punto_en(mu, s)
        t = tangente(mu, s)
        n = mul(normal_izq(t), signo_dorsal)
        r = radio(u)
        factor = 0.48 + 0.52 * math.sin(
            math.pi * max(0.05, min(0.95, (u - u_ini) / max(1e-4, u_fin - u_ini)))
        )
        h = altura_max * factor * (0.62 + 0.38 * (r / 12.0))
        base_frente = add(add(p, mul(n, r * 0.86)), mul(t, 4.4))
        base_atras = add(add(p, mul(n, r * 0.86)), mul(t, -5.6))
        punta = add(add(p, mul(n, r * 0.92 + h)), mul(t, -8.2))
        c1 = add(add(p, mul(n, r * 0.95 + h * 0.64)), mul(t, 1.5))
        c2 = add(add(p, mul(n, r * 0.90 + h * 0.36)), mul(t, -3.4))
        crestas_relleno.append(
            'M%s Q%s %s Q%s %s Z' % (P(base_frente), P(c1), P(punta), P(c2), P(base_atras))
        )
        mid_base = add(p, mul(n, r * 0.94))
        mid_tip = add(add(p, mul(n, r * 0.92 + h * 0.74)), mul(t, -4.8))
        crestas_luz.append('M%s Q%s %s' % (P(mid_base), P(c1), P(mid_tip)))
        s += paso * (0.72 + 0.28 * (r / 11.0))


agregar_cresta(0.05, 0.66, 1.0, paso=12.6, altura_max=11.6)
agregar_cresta(0.75, 0.96, -1.0, paso=12.2, altura_max=13.2)
d_cresta = ' '.join(crestas_relleno)
d_cresta_luz = ' '.join(crestas_luz)

# --- 6. Penacho tallado fluido de la cola (en POSE[0]) ---
t0 = tangente(mu, 0.5)
cola_tr = 'translate(%s) rotate(%s)' % (P(POSE[0]).replace(',', ' '), f(ang(t0)))
D_COLA_FONDO = 'M2,-1 C-7,-9 -16,-13 -24,-10 C-16,-5 -10,-2 -2,2 Z'
D_COLA_MAIN = 'M3,0 C-5,-12 -14,-23 -26,-29 C-21,-18 -18,-9 -21,-1 C-13,-4 -7,-2 -1,3 Z'
D_COLA_CLARO = 'M2,1 C-5,-5 -13,-14 -17,-25 C-10,-16 -5,-7 1,2 Z'
D_COLA_RAMA = 'M1,2 C-8,4 -15,8 -21,13 C-13,10 -6,8 2,4 Z'
D_COLA_NERVIO = 'M0,0 C-7,-9 -14,-17 -22,-24 M-1,1 C-7,3 -13,6 -17,10'


# --- 7. Patas anatomicas con nudillos y 4 garras marcadas agarrando y = 260 ---
def s_cerca_de_x(x_obj, ymin):
    mejor = None
    for sm, pm in mu:
        if pm[1] >= ymin and (mejor is None or abs(pm[0] - x_obj) < abs(mejor[1][0] - x_obj)):
            mejor = (sm, pm)
    return mejor


def construir_dedos_apoyo(wx, wy):
    """Construye 4 dedos articulados con nudillos marcados y garras afiladas
    agarrando firmemente el borde superior de la terminal (y = 260)."""
    # (x_nudillo, y_nudillo, x_base_garra, y_base_garra, x_punta, y_punta, ancho)
    dedos = [
        (wx - 11.5, 255.8, wx - 16.5, 258.2, wx - 22.0, 265.2, 2.9),  # dedo exterior izquierdo
        (wx - 4.8,  255.4, wx - 7.8,  258.5, wx - 11.2, 267.4, 3.2),  # dedo central izquierdo
        (wx + 2.4,  255.6, wx + 2.0,  258.6, wx + 0.4,  267.6, 3.2),  # dedo central derecho
        (wx + 9.2,  256.4, wx + 13.0, 258.5, wx + 17.5, 264.6, 2.7),  # espolon trasero de apoyo
    ]
    phal_polys, nudillos_luz, garras_polys, garras_luz = [], [], [], []
    for nx, ny, bx, by, px, py, w in dedos:
        # Falange desde la muneca/tobillo (wx, wy) hasta el nudillo y base de la garra
        dx = bx - wx
        dy = by - wy
        ln = math.hypot(dx, dy) or 1.0
        # normal perpendicular al dedo
        pxn, pyn = -dy / ln, dx / ln
        # puntos superiores e inferiores de la falange abombando en el nudillo
        a1 = (wx + pxn * (w * 0.48), wy + pyn * (w * 0.48))
        a2 = (wx - pxn * (w * 0.48), wy - pyn * (w * 0.48))
        k1 = (nx + pxn * (w * 0.66), ny + pyn * (w * 0.66) - 0.8)  # protuberancia del nudillo
        k2 = (nx - pxn * (w * 0.42), ny - pyn * (w * 0.42) + 0.4)
        b1 = (bx + pxn * (w * 0.44), by + pyn * (w * 0.44))
        b2 = (bx - pxn * (w * 0.44), by - pyn * (w * 0.44))
        phal_polys.append(
            'M%s Q%s %s L%s Q%s %s Z' % (P(a1), P(k1), P(b1), P(b2), P(k2), P(a2))
        )
        # Resalte luminoso sobre el nudillo (lectura clara de articulacion)
        nudillos_luz.append(
            'M%s Q%s %s'
            % (P((nx - 1.8, ny - 0.6)), P((nx, ny - 2.0)), P((nx + 1.8, ny - 0.4)))
        )
        # Garra curva y afilada colgando sobre el borde y = 260
        dir_x = -1 if px < bx else 1
        c_ext = (bx + (px - bx) * 0.68 + dir_x * 1.4, by + (py - by) * 0.34)
        c_int = (bx + (px - bx) * 0.42 - dir_x * 0.6, by + (py - by) * 0.56)
        garras_polys.append(
            'M%s Q%s %s Q%s %s Z' % (P(b1), P(c_ext), P((px, py)), P(c_int), P(b2))
        )
        garras_luz.append('M%s Q%s %s' % (P(b1), P(c_ext), P((px, py))))
    return (
        ' '.join(phal_polys),
        ' '.join(nudillos_luz),
        ' '.join(garras_polys),
        ' '.join(garras_luz),
    )


# Pata trasera (muslo -> corvejon angular -> tibia -> tobillo -> 4 dedos con nudillos)
_, c_tras = s_cerca_de_x(120, 228)
xt, yt = c_tras
D_PATA_TRAS = (
    'M%s C%s %s %s C%s %s %s C%s %s %s L%s C%s %s %s C%s %s %s C%s %s %s Z'
    % (
        P((xt - 10, yt - 2)),
        P((xt - 22, yt + 1)), P((xt - 25, yt + 9)), P((xt - 17, yt + 14)),    # muslo + corvejon trasero
        P((xt - 19, yt + 18)), P((xt - 17, 254)), P((xt - 11, 257.6)),        # tibia hacia tobillo
        P((xt - 5, 258.8)), P((xt + 2, 258.8)), P((xt + 8, 257.4)),           # base del tarso
        P((xt + 8.5, 254.2)),
        P((xt + 4, yt + 16)), P((xt + 8, yt + 11)), P((xt + 11, yt + 2)),     # cara anterior del muslo
        P((xt + 8, yt - 3)), P((xt - 2, yt - 5)), P((xt - 10, yt - 2)),
        P((xt - 10, yt - 2)), P((xt - 10, yt - 2)), P((xt - 10, yt - 2)),
    )
)
# Ruta limpia de la pata trasera (sin segmento degenerado)
D_PATA_TRAS = (
    'M%s C%s %s %s C%s %s %s L%s C%s %s %s C%s %s %s Z'
    % (
        P((xt - 10, yt - 2)),
        P((xt - 23, yt + 1)), P((xt - 24, yt + 11)), P((xt - 15, yt + 15)),   # cadera y corvejon
        P((xt - 17, 253)), P((xt - 15, 257.4)), P((xt - 10, 258.2)),          # tobillo
        P((xt + 7.5, 258.0)),
        P((xt + 9, 254.0)), P((xt + 3, yt + 16)), P((xt + 10.5, yt + 1)),     # pantorrilla y muslo
        P((xt + 6, yt - 4)), P((xt - 3, yt - 5)), P((xt - 10, yt - 2)),
    )
)
D_PATA_TRAS_LUZ = 'M%s C%s %s %s C%s %s %s' % (
    P((xt - 7, yt + 1)),
    P((xt - 16, yt + 4)), P((xt - 17, yt + 11)), P((xt - 11, yt + 15)),
    P((xt - 11, 253)), P((xt - 9, 255.5)), P((xt - 6, 256.4)),
)
D_MECHON_TRAS = (
    'M%s C%s %s %s C%s %s %s Z'
    % (
        P((xt - 18, yt + 9)),
        P((xt - 28, yt + 8)), P((xt - 34, yt + 12)), P((xt - 38, yt + 18)),
        P((xt - 29, yt + 17)), P((xt - 22, yt + 15)), P((xt - 16, yt + 14)),
    )
)
D_ESPIRAL_TRAS = 'M%s C%s %s %s C%s %s %s' % (
    P((xt - 4, yt + 3)),
    P((xt - 10, yt + 1)), P((xt - 12, yt + 7)), P((xt - 7, yt + 9.5)),
    P((xt - 3, yt + 11)), P((xt - 1, yt + 7)), P((xt - 4, yt + 5.5)),
)

# Pata delantera de apoyo (hombro -> codo -> antebrazo -> muneca -> 4 dedos con nudillos)
_, c_del = s_cerca_de_x(298, 226)
xd, yd = c_del
D_PATA_DEL = (
    'M%s C%s %s %s C%s %s %s L%s C%s %s %s C%s %s %s Z'
    % (
        P((xd - 11, yd - 2)),
        P((xd - 13, yd + 7)), P((xd - 18, 252)), P((xd - 15, 258.0)),         # antebrazo delantero
        P((xd - 10, 259.0)), P((xd - 2, 259.0)), P((xd + 5.5, 258.0)),        # muneca
        P((xd + 8, 255.0)),
        P((xd + 11, 251.5)), P((xd + 21, yd + 13)), P((xd + 13, yd - 1)),     # codo musculoso trasero
        P((xd + 7, yd - 6)), P((xd - 4, yd - 5)), P((xd - 11, yd - 2)),
    )
)
D_PATA_DEL_LUZ = 'M%s C%s %s %s C%s %s %s' % (
    P((xd - 6, yd + 1)),
    P((xd - 8, yd + 8)), P((xd - 12, 252)), P((xd - 10, 256.2)),
    P((xd - 8, 257)), P((xd - 5, 257)), P((xd - 2, 256.8)),
)
D_MECHON_DEL = (
    'M%s C%s %s %s C%s %s %s Z'
    % (
        P((xd + 15, yd + 8)),
        P((xd + 25, yd + 6)), P((xd + 33, yd + 11)), P((xd + 37, yd + 17)),
        P((xd + 28, yd + 16)), P((xd + 21, yd + 14)), P((xd + 14, yd + 14)),
    )
)
D_ESPIRAL_DEL = 'M%s C%s %s %s C%s %s %s' % (
    P((xd + 3, yd + 3)),
    P((xd + 9, yd + 1)), P((xd + 12, yd + 7)), P((xd + 7, yd + 9.5)),
    P((xd + 3, yd + 11)), P((xd + 1, yd + 7)), P((xd + 4, yd + 5.5)),
)

ph_t, nu_t, gp_t, gl_t = construir_dedos_apoyo(xt - 1.2, 255.6)
ph_d, nu_d, gp_d, gl_d = construir_dedos_apoyo(xd - 4.2, 255.8)

D_PATAS_APOYO = D_PATA_TRAS + ' ' + D_PATA_DEL
D_PATAS_LUZ = D_PATA_TRAS_LUZ + ' ' + D_PATA_DEL_LUZ
D_MECHONES_PATAS = D_MECHON_TRAS + ' ' + D_MECHON_DEL
D_ESPIRALES_PATAS = D_ESPIRAL_TRAS + ' ' + D_ESPIRAL_DEL
D_DEDOS_POLY = ph_t + ' ' + ph_d
D_NUDILLOS_LUZ = nu_t + ' ' + nu_d
D_GARRAS_POLY = gp_t + ' ' + gp_d
D_GARRAS_LUZ = gl_t + ' ' + gl_d

# --- 8. Cabeza, perla en llamas elaborada y pata delantera lejana sosteniendola con intencion ---
tE = tangente(mu, L - 0.5)
angE = ang(tE)
flipE = -1 if tE[0] < 0 else 1
cabeza_tr = 'translate(%s) rotate(%s) scale(1 %d)' % (
    P(POSE[-1]).replace(',', ' '),
    f(angE),
    flipE,
)
CABEZA_ESCALA = 1.24

# La perla se situa en el foco dramatico frente a la mandibula abierta,
# acunada intencionalmente por la pata delantera lejana que nace del pecho.
PERLA_X, PERLA_Y = 236.0, 170.0

# Brazo delantero lejano: anclado firmemente dentro del pecho (354, 186),
# desciende en biceps potente hacia un codo angular (312, 202) con mechones
# de jade y se eleva en antebrazo musculoso hacia la muneca (258, 181),
# sosteniendo la perla (236, 170) con 4 dedos articulados con nudillos:
# - 2 dedos traseros rodeando el borde superior/trasero (detras de la esfera)
# - 2 dedos frontales abrazando el borde inferior/frontal (delante -> 3D real!)
D_BRAZO_ALZADO = (
    'M354,190 C342,202 326,208 310,204 C296,200 282,193 266,187 '
    'C260,185 255,182 254,177 C254,172 259,170 265,172 C281,177 296,185 310,189 '
    'C322,192 334,186 348,176 C354,173 358,180 354,190 Z'
)
D_BRAZO_LUZ = 'M344,183 C330,192 316,195 304,191 C289,186 276,180 262,176'
D_BRAZO_MECHON = (
    'M314,203 C321,211 331,216 342,214 C332,209 325,205 320,199 Z '
    'M304,201 C310,208 319,212 327,211 C319,207 313,203 309,198 Z'
)
D_BRAZO_ESPIRAL = 'M309,195 C313,191 319,194 317,198 C315,201 311,200 312,197'

# Dedos traseros (detras de la perla): pulgar superior y dedo medio acunando la esfera
D_BRAZO_DEDOS_ATRAS = (
    # Pulgar superior rodeando la parte alta-derecha de la perla (nudillo en 248,163)
    'M258,174 Q251,165 245,161 Q241,159 238,160.5 L240,163.5 Q245,165.5 250,171 L256,177 Z '
    # Dedo medio detras de la perla (nudillo en 243,171)
    'M256,177 Q247,172.5 240,172 L239.5,175 Q247,175.5 255,179.5 Z'
)
D_BRAZO_GARRAS_ATRAS = (
    'M239,160 Q231,156.5 226.5,160.5 Q232.5,161 239.5,163.2 Z '
    'M240.5,172 Q232,170 227,173.5 Q233,174.5 240,175 Z'
)

# Dedos frontales (delante del borde inferior de la perla -> sujecion real con nudillos!)
D_BRAZO_DEDOS_FRENTE = (
    # Dedo inferior frontal abrazando la base de la perla (nudillo en 242,181.5)
    'M257,179.5 Q249,183 240,181.5 Q235,180 231,177.5 L233,175 Q238,177.5 243,178 Q250,179 256,177 Z '
    # Dedo menique de soporte bajo la perla (nudillo en 247,187)
    'M258,181.5 Q251,188 242,187.5 Q238,186.5 234.5,184 L236.5,181.5 Q240.5,184 244.5,184 Q250.5,184.5 256,180 Z'
)
D_BRAZO_NUDILLOS = (
    'M244,163 Q246.5,161 249.5,163 M240,181.5 Q243,180 246,181.5 M244,187 Q247,185.5 250,187'
)
D_BRAZO_GARRAS_FRENTE = (
    'M232.5,175 Q225.5,171.5 222.5,166.5 Q225.5,173.5 231,177.8 Z '
    'M236,181.5 Q229.5,180 225.5,176 Q229.5,182 234.8,184.2 Z'
)

# --- 9. Volcado a la plantilla ---
R = {
    '{{RUTA}}': d_ruta,
    '{{POSE}}': d_pose,
    '{{CUERPO}}': d_cuerpo,
    '{{MUSCULO_MEDIO}}': d_musculo_medio,
    '{{LUZ_CUERPO}}': d_luz_cuerpo,
    '{{ESPECULAR_CUERPO}}': d_especular_cuerpo,
    '{{SOMBRA_NUCLEO}}': d_sombra_nucleo,
    '{{SOMBRA_CUERPO}}': d_sombra_cuerpo,
    '{{VIENTRE_CUERPO}}': d_vientre_cuerpo,
    '{{VIENTRE_CUELLO}}': d_vientre_cuello,
    '{{COSTURA_VIENTRE}}': d_costura_vientre,
    '{{PLACAS_SOMBRA}}': d_placas_sombra,
    '{{PLACAS_LUZ}}': d_placas_luz,
    '{{PULIDO_DORSAL}}': d_pulido_dorsal,
    '{{VETA_JADE}}': d_veta_jade,
    '{{ESCAMAS_TEJAS}}': d_escamas_tejas,
    '{{ESCAMAS_BISEL}}': d_escamas_bisel,
    '{{CRESTA}}': d_cresta,
    '{{CRESTA_LUZ}}': d_cresta_luz,
    '{{COLA_TR}}': cola_tr,
    '{{COLA_FONDO}}': D_COLA_FONDO,
    '{{COLA_MAIN}}': D_COLA_MAIN,
    '{{COLA_CLARO}}': D_COLA_CLARO,
    '{{COLA_RAMA}}': D_COLA_RAMA,
    '{{COLA_NERVIO}}': D_COLA_NERVIO,
    '{{PATAS_APOYO}}': D_PATAS_APOYO,
    '{{PATAS_LUZ}}': D_PATAS_LUZ,
    '{{MECHONES_PATAS}}': D_MECHONES_PATAS,
    '{{ESPIRALES_PATAS}}': D_ESPIRALES_PATAS,
    '{{DEDOS_POLY}}': D_DEDOS_POLY,
    '{{NUDILLOS_LUZ}}': D_NUDILLOS_LUZ,
    '{{GARRAS_POLY}}': D_GARRAS_POLY,
    '{{GARRAS_LUZ}}': D_GARRAS_LUZ,
    '{{BRAZO_ALZADO}}': D_BRAZO_ALZADO,
    '{{BRAZO_LUZ}}': D_BRAZO_LUZ,
    '{{BRAZO_MECHON}}': D_BRAZO_MECHON,
    '{{BRAZO_ESPIRAL}}': D_BRAZO_ESPIRAL,
    '{{BRAZO_DEDOS_ATRAS}}': D_BRAZO_DEDOS_ATRAS,
    '{{BRAZO_GARRAS_ATRAS}}': D_BRAZO_GARRAS_ATRAS,
    '{{BRAZO_DEDOS_FRENTE}}': D_BRAZO_DEDOS_FRENTE,
    '{{BRAZO_NUDILLOS}}': D_BRAZO_NUDILLOS,
    '{{BRAZO_GARRAS_FRENTE}}': D_BRAZO_GARRAS_FRENTE,
    '{{PATA_TRAS_X}}': f(xt - 1.5),
    '{{PATA_DEL_X}}': f(xd - 4.2),
    '{{CABEZA_TR}}': cabeza_tr,
    '{{CABEZA_ESCALA}}': f(CABEZA_ESCALA),
    '{{PERLA_X}}': f(PERLA_X),
    '{{PERLA_Y}}': f(PERLA_Y),
    '{{LARGO_MAS}}': f(L + 50),
    '{{LARGO}}': f(L),
}

base_dir = os.path.dirname(os.path.abspath(__file__))
js = open(os.path.join(base_dir, 'dragon.plantilla.js'), encoding='utf-8').read()
for k, v in R.items():
    js = js.replace(k, v)
assert '{{' not in js, 'quedan marcadores sin rellenar: ' + ', '.join(
    part.split('}}')[0] for part in js.split('{{')[1:]
)
salida = sys.argv[1] if len(sys.argv) > 1 else os.path.join(base_dir, '..', 'assets', 'dragon.js')
open(salida, 'w', encoding='utf-8', newline='\n').write(js)
print(
    'cuerpo %.0f | escamas %d | cresta %d | angulo final %.1f | perla %s | %d bytes'
    % (L, len(escamas_tejas), len(crestas_relleno), angE, P((PERLA_X, PERLA_Y)), len(js.encode('utf-8')))
)
