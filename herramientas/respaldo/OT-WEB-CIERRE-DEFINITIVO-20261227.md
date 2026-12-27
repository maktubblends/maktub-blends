# OT-WEB — cierre definitivo de la optimización técnica (2026-12-27)

## Estado final (verificado 14:3x ART)
- **Publicado:** tema 15164673, revisión `e467d54277dd57bc5e3396afdf0508ccf23f0265`. La URL pública `https://www.maktubblends.com.ar/` (sin parámetros ni sesión de vista previa) sirve `e467d54` (3 referencias en el HTML; la caché de borde de la Home ya se renovó, `age` ≈ 1 100 s). `maktub-estilos.css` en `e467d54` responde 200 en jsDelivr.
- **Respaldo inmediato:** tema 15168613 (`1dd7d541aa9d56222e262102a1d7d332a47804e5`), intacto. **Respaldo/borrador 15118984:** igualado al publicado por autorización del dueño; su estado anterior (`a1fcdf1ca8336c1477415aad51b8af2c9a415082`) está en `herramientas/respaldo/tema-15118984-a1fcdf1-20261227/` (SHA-256 de sello y CSS verificados de nuevo). Dos borradores conservados (2/2). Ninguna plantilla eliminada.
- **Recuperabilidad:** los tres commits (`e467d54`, `1dd7d54`, `a1fcdf1`) existen en GitHub y sus tres archivos (`maktub-tema.min.js`, `maktub-diferido.min.js`, `maktub-estilos.css`) responden 200 en jsDelivr y raw.githubusercontent. Reversión: en el admin, «Publicar» sobre 15168613; o poner la sha `1dd7d54…` en css_code ×1 y custom_seal_code ×2 del publicado. Para volver a `a1fcdf1`: restaurar los archivos del directorio de respaldo en un borrador.

## Optimizaciones realizadas (publicadas en `e467d54`)
- `maktub-diferido.min.js`: la lectura de `innerWidth` sale de los dos bucles del planificador de tareas (menos lecturas de layout forzadas); presupuesto 8/12 ms por tarea según ancho.
- `maktub-estilos.css`: selector de reserva anti-CLS de «home-brands» reescrito a `:not(:has(>.mk-first))` (2 apariciones), menos costoso de invalidar.
- Medición del auditor (20 corridas PSI, medianas pre → post): móvil 74 → 74; escritorio 74 → 80; TBT móvil 532 → 296 ms (−44 %); TBT escritorio 542 → 354 ms (−35 %); CLS 0. Laboratorio (10 corridas alternadas, móvil): FCP 1 450 → 696 ms, LCP 3 782 → 2 670 ms, tareas largas 39 → 32.
- Verificación posterior a la publicación: menú, filtros, cuestionarios, fichas, precios sin centavos, carrito y 16 URLs × 2 anchos sin errores JS ni desbordes, CLS ≤ 0,01.

## Descartadas (sin beneficio medible o con riesgo)
- Reescribir las 238 reglas `:has()`: sin diferencia medible con el HTML en caché; en HTML sin caché sí, pero no es lo que recibe el visitante.
- CSS inline (336 KB en `css_code`): suma ~55 KB al HTML de cada página y pierde la caché de 1 año; solo ayuda a la 1.ª carga.
- CSS crítico/no crítico: riesgo de saltos de diseño (el CSS reordena la Home con flex/order).
- Interceptar/diferir Swiper (recálculos forzados): es código nativo del tema; costo medido ≈ 20 ms; riesgo sobre el carrusel del LCP.
- Optimización de imágenes: la 1.ª diapositiva ya es `eager`, `fetchpriority=high`, con `preload` y `srcset`; solo 5 imágenes visibles sobredimensionadas (logo y 4 miniaturas); sin ajustes nativos de calidad.
- Diferir/quitar scripts propios o de terceros: son funciones comerciales.

## Limitaciones de Tiendanube y terceros
- Plantilla clásica: solo `css_code` y `custom_seal_code` son editables; el JS/HTML nativo (Swiper, lazysizes, `<head>` de 4 878 líneas, `preconnect`/`preload` nativos, `@import` de Google Fonts) no se puede cambiar.
- El HTML (912 KB sin comprimir, 156 KB br) lo genera la plataforma; headers de caché y compresión de dcdn/HTML no son configurables.
- Scripts de plataforma y terceros (NubeSDK `register`, `linkedstore-v2`, GTM/gtag, Meta Pixel, Google Merchant) aportan ≈ 4,6 s de CPU en PSI móvil (corrida ruidosa) frente a ≈ 3,5 s de los propios; no se pueden quitar ni diferir desde el tema.
- Imágenes: la CDN de Tiendanube decide variantes y formato; solo hay «imágenes para celulares» y tamaño del logo.
- El HTML con parámetro nuevo en la URL se sirve sin caché (DOM 2 794 vs 2 218 nodos) y sobrestima TBT/estilos en laboratorio y PSI.
- Los borradores están limitados a 2; no se puede clonar un tema clásico.

## Cierre
Optimización técnica cerrada. Solo se reabre por defectos comprobados o mejoras con beneficio medible y reproducible. Documentos relacionados: `OT-WEB-CANDIDATO-C1-20261225.md`, `OT-WEB-BORRADOR-15164673-20261227.md`, `OT-WEB-AVANZADA-DIAGNOSTICO-20261227.md`, `OT-WEB-AVANZADA-CIERRE-20261227.md`, `RESPALDO-Y-REVERSION-20261221.md`.
