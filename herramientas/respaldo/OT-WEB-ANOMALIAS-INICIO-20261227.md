# Anomalías visuales en Inicio (1920×1080) — 2026-12-27

Base: publicado `e467d54` (tema 15164673). Corrección en borrador **15118984**, revisión **`26b738bcca872771970f10a0e408ce480bd0b1e2`**. No publicada.

## 1. Menú Catálogo tapado por el carrusel — defecto real
- Causa: la regla `@media(min-width:768px){html body header.js-head-main{position:static!important;top:auto!important}}` (commit e123422, desactiva el header sticky en escritorio) deja el header `static`; así su `z-index:1040` nativo no se aplica. El header (con `transform`) forma un contexto de apilamiento en nivel auto y queda debajo de `.js-home-slider` (`position:relative; z-index:1`). El panel `.js-desktop-dropdown` (z-index 9999) vive dentro del contexto del header.
- Antes (e467d54, 1920 px, panel forzado visible, `elementFromPoint` en cada ítem): **3/7** ítems accesibles; el resto devolvía el slider/section.
- Cambio (1 regla): `position:relative!important;top:auto!important;z-index:1040!important` en ≥768 px. `relative` con `top:auto` no desplaza nada (sigue sin sticky).
- Después (borrador): **7/7** ítems accesibles a 1920, 1440, 1024 y 768 px. Alto de los hijos del header 206 px (igual que antes), sin overflow horizontal, CLS 0.

## 2. Dos banners simultáneos — transición normal, no defecto persistente
- Swiper: `slidesPerView:1`, `effect:slide`, `loop:true`, `speed:300`, autoplay 6000 ms, `spaceBetween:0`, slides = ancho del contenedor, contenedor `overflow:hidden`.
- A 1920: 24 ciclos manuales (siguiente/anterior) + 4 ciclos automáticos: en reposo siempre 1 slide visible con desplazamiento 0 px. Durante los 300 ms de transición (animación detenida en 25/50/75 %) se ven 2 slides parcialmente: es el comportamiento esperado del efecto slide.
- Borrador: 10 ciclos por ancho en 1920/1440/1024/768: reposo con 1 slide; las únicas lecturas con 2 fueron transiciones aún en curso (panel oculto limita animaciones), 20 clics a 768 sin ninguna al reposo. <768 px usa `.js-home-slider-mobile` con 1 sola slide.
- Sin cambios de código para este punto.

## Regresión del borrador (carga nueva por ancho)
| Ancho | header | CLS | overflow-x | Manrope |
|---|---|---|---|---|
| 1920/1440/1024/768 | relative z1040 | 0 | no | sí |
| 430/390/360/320 | sticky (sin cambio) | 0 (390: 0,0058 con barra de borrador) | no | sí |

Límite: las capturas del panel integrado salen en gris; la evidencia es geométrica (elementFromPoint, rects, transform). Los scripts (tema/diferido) son byte a byte idénticos a e467d54.
