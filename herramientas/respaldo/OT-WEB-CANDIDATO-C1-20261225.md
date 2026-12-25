# OT-WEB — Candidato C1 (borrador, NO publicado)
Base: `1dd7d541aa9d56222e262102a1d7d332a47804e5`. Rama `ot-web-rendimiento-20261225`.

## Cambios (2 archivos, 4 líneas)
1. `maktub-diferido.min.js`: en los 2 planificadores de tareas, `innerWidth` se leía en cada iteración (forzaba recálculo de estilos tras cada tarea). Se calcula una vez por tanda (`L=innerWidth<768?8:12`). Mismo presupuesto, mismo comportamiento.
2. `maktub-estilos.css`: reserva anti-CLS de `home-brands`: `.js-home-sections-container:not(:has(.mk-first))>[data-store="home-brands"]` → `…:not(:has(>.mk-first))>[data-store="home-brands"]` (2 ocurrencias). `.mk-first` es hijo directo, así que es equivalente; evita invalidar estilos por cambios en todo el subárbol. Verificado equivalente (coincidencia de selectores old/new en 6 cargas: 412/768/1350 px, 0 diferencias). Nota: la variante `:has(+.mk-first)` se descartó por no ser equivalente en escritorio.

## Medición (móvil: CPU×4, Slow 4G, caché fría; 10 corridas alternadas control/C1, medianas)
| Métrica | Control | C1 | Δ |
|---|---|---|---|
| FCP ms | 1450 | 696 | −52 % |
| LCP ms | 3782 | 2670 | −29 % |
| TBT ms | 1367 | 1154 | −16 % |
| Long tasks | 39 | 32 | −19 % |
| Style recalc ms | 2884 | 2208 | −23 % |
| Task ms | 5647 | 4978 | −12 % |
| CLS | 0 | 0 | = |
Mejor que la mediana de control en 10/10 corridas (FCP, LCP, longtasks, styleMs, taskMs), 8/10 TBT. Escritorio (10 corridas): neutro (FCP 472→358, LCP 1214→980, TBT 46→51 dentro de ruido, CLS igual).
Regresión Home en 320/360/390/430/768/1024/1440/1920 px: sin desbordes horizontales, sin errores JS, alturas iguales; CLS móvil 0; CLS escritorio con variación preexistente en ambos.

## Limitaciones
- Bloqueados en el sandbox: CDN de imágenes, GTM, Meta, fuentes → valores absolutos sesgados; sólo valen las comparaciones A/B. Con KB mayor en C1 por el override sin brotli (artefacto del banco).
- No verificado: borrador real en el admin, Firefox/Safari/dispositivos, otras páginas en 8 anchos.

## Reversión
No se publicó nada. Para volver: sha `1dd7d541…` en css_code ×1 y custom_seal_code ×2.
