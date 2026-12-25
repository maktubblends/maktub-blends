# OT-WEB — Etapa 0 e inventario estático (2026-12-25)
Base: `1dd7d541aa9d56222e262102a1d7d332a47804e5` (= `fd374bb` + 2 commits que agregan 10 líneas a maktub-tema.min.js: formateador de precios sin centavos).
Sin mediciones ni acceso al administrador: NO verificado que sea la revisión servida; sin cambios de código.

## SHA-256 (1dd7d54)
- maktub-tema.min.js d6a578be984846ebe855e8d38808b40e349c0eefe8f005615e9054c7f9bf7790
- maktub-diferido.min.js 98dce43fd02e270af5f3f8469f49bf77a48dfa0687dc729c4ebad527cae9570c
- maktub-estilos.css 9658d32cb14f2b7a21012b85658a8c991e035ea50c58901f2a3825e5fae1e755

## Conteos (tema / diferido)
MutationObserver 15/36 · setInterval 3/25 · setTimeout 25/64 · scroll 3/9 · resize 5/7 · getBoundingClientRect 10/12 · getComputedStyle 4/8 · document.querySelectorAll 23/53.
Observadores sobre document.body/documentElement: 4/15 (con subtree: 3/14).

## Hallazgos (hipótesis, sin medir)
- diferido L41 col 295 (163 ms): es el planificador de tareas (scheduler.yield, presupuesto 8 ms móvil / 12 ms escritorio); el tiempo es de la tarea que ejecuta, no del planificador.
- diferido L40 (84 KB, 10 MutationObserver; col 78252 = tarjetas "first-*" con getComputedStyle(...).order tras insertBefore; col 82985 = cola de tareas de ficha/listado).
- tema L27 col 2462 (cinta de anuncios): scrollWidth leído en rAF tras insertBefore/appendChild → un layout forzado; el beneficio de moverlo es probablemente nulo (el layout del frame se hace igual).
- Polling: 22 de 28 setInterval están acotados (clearInterval, 250–1200 ms, intentos limitados). Sin fin: tema L15 (3200 ms) y diferido L40 (350 ms ×3 rotación de aviso de envío y 1800 ms).
- Observadores de documento completo persistentes: tema (precios: body+subtree+characterData) y ~14 en diferido (ej. L10 reseñas con debounce 120 ms, L16, L615).
- Observador de precios: acotado por selector (closest/querySelectorAll por nodo agregado), no por zona.
Pendiente: confirmar cada punto con trazas (Performance) antes de tocar nada; revertir lo que no muestre beneficio.
