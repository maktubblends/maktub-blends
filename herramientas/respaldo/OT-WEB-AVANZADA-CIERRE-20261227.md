# OT-WEB avanzada — cierre de la etapa de optimización (2026-12-27, base `e467d54`)

## Estado de temas (sin cambios en producción)
- Publicado: **15164673** (`e467d54`) — sin modificar. Respaldo inmediato: **15168613** (`1dd7d54`) — sin modificar.
- **15118984** reutilizado por autorización del dueño: respaldo íntegro previo en `herramientas/respaldo/tema-15118984-a1fcdf1-20261227/` (CSS, sello 59 280 car. con SHA-256 verificado `ee2ef2bb…8de2`, ad_text, LEEME con restauración). Ahora es copia equivalente del publicado: css_code, sello y los 99 ajustes con nombre idénticos (comprobado tras recargar). **Ningún cambio de código aplicado**: el borrador es idéntico al publicado y no se publicó nada.

## R-04 — impacto individual (PSI en producción, móvil, 1 corrida sobre URL sin caché; tiempo de CPU del hilo principal)
| Origen | CPU total |
|---|---|
| `maktub-diferido.min.js` | 2 649 ms (eval 746) |
| HTML propio (Swiper + lazysizes + sello inline) | 1 896 ms |
| `maktub-tema.min.js` | 892 ms |
| NubeSDK `register-0.67.3` (Tiendanube) | 789 ms |
| GTM/gtag (G-… y AW-…) | 935 ms |
| `linkedstore-v2` (Tiendanube) | 724 ms |
| Meta Pixel (`fbevents` + config) | 688 ms |
| Google Merchant widget (gstatic) | 497 ms |
Corrida ruidosa (rendimiento 57 vs mediana del auditor 74): usar solo para ordenar. Terceros y SDK de plataforma ≈ 4,6 s vs propios ≈ 3,5 s; los terceros no se pueden quitar ni diferir desde el tema (no desactivar integraciones).
Aislamiento en laboratorio (móvil, CPU×4, 4G lenta, categoría `/te/`, sin terceros porque el sandbox los bloquea; 5-6 cargas con el mismo DOM): control TBT 734 ms; sin `diferido` 538 ms (−27 %, estilo −33 %, tareas largas 17→7); sin `tema` 616 ms (−16 %). Es el costo de las funciones que aportan, no un defecto aislable.
Perfil de CPU de funciones (Profiler, `/te/`): código propio = 1 141 ms de 9 649 ms (12 %); mayores: `tema l` 202, `diferido run` (planificador) 186, `b` 115, `e` 69, `money` 51 (ms con CPU×4).

## R-02 — CSS inline / crítico
- **CSS inline** (`css_code` con los 336 KB): quita la conexión nueva a jsDelivr, pero suma ~55 KB br a cada HTML (en el camino crítico) y pierde la caché `immutable` de 1 año: peor en la 2.ª página vista. Mejora solo la puntuación de 1.ª carga; el laboratorio no puede medirlo (no emula DNS/TLS por host y las respuestas simuladas omiten la descarga). **No recomendado** (prioridad: rendimiento efectivo).
- **CSS crítico/no crítico**: el CSS reordena las secciones de la Home (flex/order) y reserva espacios anti-CLS; diferir parte exige duplicar reglas y arriesga saltos. **Descartado**.
- Reglas `:has()`: 238 (154 de guardas por página + 84 de funciones). En páginas sin caché (DOM 2 794), quitar todas bajó el estilo 1 440→863 ms; en HTML con caché de borde (DOM 2 218, lo que recibe el visitante) y en ficha de producto la diferencia no es medible (estilo 118 vs 135 ms; raíz `html:has` 1 330 vs 1 432 ms; TBT 572 vs 539 ms, dentro del ruido). **Sin beneficio reproducible → no se reescriben.**

## R-03 — imágenes (ajustes nativos)
Los únicos ajustes de imagen del tema son «Cargar otras imágenes para celulares» y el tamaño del logo («grande»); no hay control de calidad/compresión/`srcset`. La CDN de Tiendanube entrega WebP con variantes; el LCP (primera diapositiva) ya es `eager`, `fetchpriority=high`, con `preload`. Cambiar el tamaño del logo modificaría el diseño. **Sin vía nativa para ahorrar los 106 KiB sin alterar diseño o subir medios nuevos.**

## Observaciones de método (importantes)
- El HTML sin caché (consulta con parámetro nuevo) trae ~2 794 nodos y cuesta mucho más estilo/TBT que el HTML en caché de borde (2 218 nodos, producción real). Las mediciones de laboratorio y de PSI sobre URLs con parámetro nuevo sobrestiman el costo; comparar solo cargas con el mismo DOM.
- La Home sigue sirviéndose desde caché con `1dd7d54` hasta que venza (`s-maxage=86400`).

## Decisión
No hay mejora adicional significativa y reproducible. **No se aplica ninguna optimización más; etapa cerrada.** Herramientas añadidas: `herramientas/diagnostico-ot/cadena.js`, `perfil.js`, `medir.js --override DOC=…`; resultados en `herramientas/diagnostico-ot/resultados/`.
