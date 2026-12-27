# OT-WEB avanzada — diagnóstico inicial (2026-12-27, base `e467d54`)
Solo lectura: no se modificó el tema publicado (15164673), ni 15168613 (`1dd7d54`), ni 15118984. No se creó borrador (cupo 2/2 ocupado por los respaldos).

## R-01 Recálculos forzados
- Las referencias de Lighthouse (HTML l.12358, col. 9666/26849/32480/60869) caen en la **línea del bundle nativo de Swiper** del tema Amazonas (inline, 87 423 caracteres): `css()` de Dom7 (col. 9666), `onResize` (26849), `updateSize` (32480), `checkOverflow` (60869). La llamada de l.12366 es `new Swiper(...)` dentro de `createSwiper` (nativo, `setTimeout(...,0)`).
- No es código nuestro (`maktub-tema/diferido`) y no es editable en una plantilla clásica (solo `css_code` y `custom_seal_code`). La Home hace 10 llamadas a `createSwiper`.
- Costo medido en el banco (móvil, CPU×4, 4G lento, traza): layout+estilos forzados del conjunto ≈ 20 ms (mayor: bloque inline l.12262, 7,7 ms). No justifica interceptar `window.Swiper` (riesgo sobre el carrusel LCP). **Descartada** (sin beneficio medible, riesgo > beneficio).

## R-02 CSS bloqueante
- `maktub-estilos.css`: 336 276 B sin comprimir, 55 414 B con brotli (jsDelivr, inmutable, 1 año). Se carga por `@import` en un `<style>` del `<head>` (l.2283 de 4 878): conexión nueva a jsDelivr sin `preconnect` (no editable desde `css_code`).
- Nativo: `@import` de Google Fonts Manrope 400/700 (l.61) + `preload`/`preconnect` nativos; CSS nativo `dart-style-colors` (bloqueante) y `dart-style-async` (ya asíncrono).
- Candidatos (no implementados): (a) inyectar el CSS inline en `css_code` (elimina conexión a jsDelivr, pero +55 KB br por HTML y sin caché propia; límite de tamaño de `css_code` sin verificar); (b) separar crítico/no crítico (riesgo alto de salto de diseño: el CSS reordena secciones de la Home con flex/order). El laboratorio (sandbox bloquea dcdn/gstatic y no emula DNS/TLS por host) **no puede medir** el beneficio real; solo PSI en borrador/producción.

## R-03 Imágenes
- Home móvil (412 px, DPR 1,75, 30 imágenes cargadas con contenido): primera imagen del carrusel 411 px natural para 382 CSS px, `eager`, `fetchpriority=high`, `preload`, con `srcset` → correcta. 
- Sobredimensionadas visibles: solo 5 (logo 320 px para 61 CSS px; 4 miniaturas de categoría 240 px para 82). Ahorro mínimo; las imágenes las sirve la CDN de Tiendanube (WebP, `srcset`). Cambiarlas exige re-subir medios y editar ajustes del tema (fuera de lo permitido en plantilla clásica). **Descartada** salvo evidencia de PSI.

## R-05 Conexiones
- Preconnect nativos: dcdn, Google Fonts, gstatic, challenges.cloudflare.com (el último lo agrega Cloudflare/Tiendanube). No controlables desde `css_code`/sello.
- HTML Home: 912 KB sin comprimir / 156 KB br (bundle Swiper+lazysizes+sello 57 KB inline). jsDelivr: brotli + `immutable` correcto.

## Pendiente (R-04 y validaciones)
Aislamiento individual de terceros (GTM, Merchant, Meta, Maktubito, Titan, NubeSDK) y pruebas de 8 anchos/caché fría-caliente sobre cualquier candidato: requieren definir el cupo de borrador. Ningún cambio de código hecho.
