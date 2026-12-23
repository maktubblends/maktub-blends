# Respaldo y reversión (actualizado 2026-12-21, tras la publicación y los ajustes de escala de descuentos)

## Temas y revisiones
Tiendanube renombró los temas al eliminar 15109789. Los títulos de abajo son los actuales.
| Tema | Título actual | Estado | Commit fijado |
|---|---|---|---|
| 15164673 | Amazonas - Principal | **Publicado (vigente)** | `0e761545f97287811f23dc72b5cf1d6da90902ad` |
| 15118984 | Amazonas - Borrador de soporte | Respaldo para reversión rápida, no publicado. **Conservar** | `a1fcdf1ca8336c1477415aad51b8af2c9a415082` |
| 15109789 | (eliminado) | Ya no existe; el commit `433e0eb` sigue en GitHub pero no tiene tema asociado | `433e0eb774ab7af6d403d7e6cdab5a9dc805f48d` |

Historial de revisiones de 15164673: `f443701` (publicada el 21/12) → `fbcefdc` (escala de descuentos de fichas = TITANPush 3/6/10/15 unidades: 3/5/8/10 %) → `86a8fa5` (escala del infusor descartable = TITANPush 5/25/50/100: 5/10/15/20 %; luego ampliada en 0e76154) → `354de4d` (aviso del carrito con escalas TITANPush, infusor aparte) → `78692f9` (Preparación: botones «Elegí qué vas a preparar» en 2 columnas en móvil) → `7d95535` (Maktubito: avatar 1,15× y cruz de cierre) → `b857599` (la cruz lo oculta solo mientras la última página vista tenga menos de 30 min; en una visita posterior reaparece; clave localStorage `mk-maktubito-off`) → `0e76154` (infusor descartable: escala TITANPush 5/25/50/75/100 unidades = 5/10/15/20/25 %, en ficha y aviso del carrito). Además, el CSS oculta con `#nube-sdk-slot-after_product_detail_name{display:none!important}` la tabla «Cantidad / Descuento» que dibuja TITANPush bajo el nombre del producto (la promoción sigue activa).

Huellas actuales de 15164673 (guardadas y publicadas): sello 57.880 caracteres, SHA-256 `fb98084dd31bee16ca09b1ba8a561e284f3230730a09f22544402e8a7ef912bc`; CSS 313 caracteres, SHA-256 `e20310fa0110271c5972f5eba5a3332068c79dcdee6e02ccff67cc0a2780904c`. El sello contiene 2 referencias `maktub-blends@0e76154…` (+ la de la imagen del catálogo `e308d48…`) y el CSS 1.

Huellas históricas de f443701: sello 57.880 caracteres, SHA-256 `3997bfec9837b6ccf12d21040580d26558a2abdafb8ca3feccc6622913a97b3f`; CSS 240 caracteres, SHA-256 `8650fb37670b74a809fc5634b60a3f4efdc863d312d33ae42157d690b73996da`.

Los archivos están en commits inmutables de GitHub (jsDelivr fijado por sha completo): no hace falta purgar. No borrar commits ni reescribir la rama (sin force-push).

## Contenidos de páginas (compartidos por todos los temas)
Preparación (1720427), Club Maktub (3374491) y Venta mayorista (3374338) sirven contenido **nativo** (`mk-nativo`). Respaldo del contenido original del editor, con SHA-256, en `herramientas/respaldo/paginas/*-editor-20261221.html`; registros en `ETAPA2/3/4-*.md`. Las páginas se guardan en la tienda, no en el tema: cambiar de tema NO las cambia.

## A. Reversión rápida a a1fcdf1 (tema 15118984)
Compatible con las páginas nativas; no hay que tocar páginas.
1. Admin > Diseño > Temas: en 15118984 «Amazonas - Borrador de soporte», elegir «Publicar». Efecto inmediato.
2. Verificar en la tienda que el HTML referencia `maktub-blends@a1fcdf1ca833…` y no `0e761545f972…`.
3. Verificar `/preparacion/`, `/club-maktub/` y `/venta-mayorista/` (enlaces/botones), sin recuadros duplicados.
Nota: a1fcdf1 no incluye la regla CSS que oculta la tabla de TITANPush ni las escalas corregidas; tras revertir, hay que volver a pegar esa regla en el CSS del tema publicado si se quiere mantener oculta. Una reversión intermedia a `f443701` o `fbcefdc` se hace en 15164673 cambiando en el sello (2 apariciones) y en el CSS (1) la sha `0e761545f97287811f23dc72b5cf1d6da90902ad` por la deseada.

## B. Volver a 433e0eb
Ya no hay tema asociado (15109789 eliminado). Además exigiría restaurar antes el contenido original de las tres páginas (`herramientas/respaldo/paginas/*-editor-20261221.html`). No recomendado.

## Verificación posterior a cualquier publicación
- `/`, `/te/`, `/mate/`, `/tragos/`, `/productos/`, una ficha, `/cart/`: CLS y consola.
- Las tres páginas migradas: enlaces/botones, sin duplicados.

## Contenidos nativos vigentes (repositorio)
`herramientas/paginas-nativas/`: preparación `233b5f99…`, club-maktub `e7b3d60b…`, venta-mayorista `46b366d1…` (SHA-256 de los archivos). Venta mayorista se actualizó el 21/12: el texto de escala pasó de «3 % desde 6 unidades al 10 % desde 20» a «3 % desde 3 unidades al 10 % desde 15», publicado en la tienda.

## Borrador de optimización 15168613 «Amazonas - Borrador auditoria 0e76154» (NO publicado)
Tema publicado vigente: 15164673 (`0e76154`), **sin modificar**. Soporte: 15118984 (`a1fcdf1`), conservado.
Cada etapa es un commit en `ajustes-20261211` y se activa en el borrador cambiando la sha en su CSS (1 aparición) y su sello (2 apariciones). Para revertir una etapa: reemplazar esa sha por la de la etapa anterior (o por `0e76154…` para volver al estado publicado), guardar con «Guardar borrador» (nunca «Publicar») y verificar recargando.
| Etapa | Commit | Contenido |
|---|---|---|
| Auditoría | `44a1d3884d9929e6ddac6d0ff85fad67c117f653` | Carrito (zona de clic en escritorio), filtros sin truncar, popup del Club diferido durante interacciones |
| 1 | `e1234220af8840ef9fac9688b648d82ed6697747` | Reglas CSS extra del tema publicado pasadas al repositorio (tabla TITANPush oculta, tarjetas relacionadas compactas, barra de categorías y encabezado no fijos en escritorio); el CSS del tema queda solo con 2 `@import` |
| 2 | `15451301b459f9275fd86b71746640afdd6867e8` | Manrope: 6 `@font-face` variables (200-800, `font-display:swap`) dentro de `maktub-estilos.css`; se quita el `@import` de css2 y el `<link>` inyectado por el diferido (queda `document.fonts.load`). Beneficio medible: neutro (una solicitud de terceros menos); sin regresión |
| 3 | `203a8fe04599a9d65b78561c5d24ce6ec1d4f170` | Popup del Club: reintento acotado (máx. 45 intentos; 20 s con pestaña oculta; se reinicia solo con un nuevo disparador). **Punto de restauración congelado** (incluye 1 y 2) |
| 4 | `fd374bbcce238b8c1d1bfad4f537a2203c0c14ba` | Preparación: CSS previo al script (`/*mk-prep-orden*/`, `/*mk-prep-oculto*/`) que ubica la foto de cabecera arriba del recuadro desde el primer pintado. Elimina el CLS intermitente 0,17–0,22. **Revisión PUBLICADA el 2026-12-22 (tema 15168613)** (hija de `203a8fe`; solo agrega CSS) |
Ramas `prof-tmp`, `null-tmp`, `bisect-tmp`: solo diagnóstico de medición. No usar nunca en el borrador ni en producción.
Las reglas extra del CSS publicado (15164673) siguen ahí y son equivalentes a las del repositorio: no hace falta tocarlas mientras no se publique el borrador. Si se publicara el borrador, el CSS del tema ya no las contiene porque viven en `maktub-estilos.css`.


## Estado definitivo: `fd374bbcce238b8c1d1bfad4f537a2203c0c14ba` PUBLICADA (2026-12-22, ~22:35 ART)
Estado verificado del borrador 15168613: `css_code` con 1 referencia a `fd374bb…`; `custom_seal_code` con 2 (longitud 57880, igual a la de `fd374bb`); sin código de diagnóstico activo. Validada por el auditor y publicada con autorización expresa del titular.

**Prueba V4 descartada (revertida):** se probó quitar `fade-in` solo del primer banner agregando `f.classList.remove("fade-in");` en el script `mk-hero-priority-v4` del sello (no es un cambio de sha). Medianas, 10 cargas por ancho, base → V4: FCP 390 px 2884→3868 ms, 820 px 2776→3512, 1200 px 2888→3652; LCP 2884→3868, 8208→6536, 7216→6996; duplicados de slide en 1200 px 0→4. Regresión en FCP/LCP móvil y duplicados → revertido (la cadena ya no está en el sello). Para confirmarlo: `f.classList.remove("fade-in")` debe tener 0 apariciones en `custom_seal_code`.
Ya implementado en la base: `fetchpriority=high` + `loading=eager` para el primer banner del dispositivo, `srcset` asignado desde `data-srcset` sin esperar a Swiper. No modificable desde el tema: la precarga de `<head>` que emite la plataforma apunta a la imagen móvil también en escritorio.

**Regresiones sobre `fd374bb` (vista previa del borrador, sin cambios de código):** popup del Club se muestra y se cierra con «Ahora no»; carrusel avanza; filtros de `/te/` (Sabores Dulces=1, Relajantes=6, orden por precio) idénticos al publicado; carrito: agregar, ver carrito, cantidad 1→2 (subtotal $4.700→$9.400), quitar y carrito vacío; 17 páginas devuelven 200; Nosotros, Mayorista, FAQ, Devolución, Club, Experiencia y Preparación con título, texto e imágenes idénticos al publicado (Contacto, Blog y Rituales difieren solo 4108 caracteres en el texto de scripts inline). Referencia adicional `@e308d489…` en el sello: imagen `cabecera-catalogo.jpg`, no es sha de estilos.

**Reversión de la revisión 4:** en el borrador 15168613 reemplazar `fd374bbcce238b8c1d1bfad4f537a2203c0c14ba` por `203a8fe04599a9d65b78561c5d24ce6ec1d4f170` en css_code (1 ocurrencia) y custom_seal_code (2), "Guardar borrador" y verificar los conteos.

## Publicación (2026-12-22)
- Tema publicado: **15168613** (título aún «Amazonas - Borrador auditoria 0e76154»), revisión `fd374bb…`. Respaldo inmediato: **15164673** (`0e76154`, pasó a borrador al publicar). Respaldo secundario: **15118984** (soporte, `a1fcdf1`). No se eliminó ninguna plantilla.
- Verificado en la tienda pública (sin cookie de vista previa; la caché alternó con la revisión anterior ~1 min y luego se estabilizó): 22 URL con 200, 3 referencias a `fd374bb…` en cada una, sin barra de borrador. Inicio, categorías, fichas, Preparación (CLS 0), filtros (chip Dulce 12→1, igual que antes), cuestionario (3 resultados con enlaces 200), carrito (agregar, 1→2 = $9.400, quitar). Los «comparadores» del sitio son precios comparativos y se muestran; no hay otro comparador.
- Consola: solo 2 errores 404, de `/stats/web_vitals/` (baliza de la plataforma, no del tema) y `cdn-cgi/rum` (Cloudflare, 405 a HEAD). No provienen del código del repositorio.
- **Reversión inmediata a `0e76154`:** en el administrador abrir Diseño → Borradores, abrir «Amazonas - Principal» (15164673) y pulsar «Publicar» (el actual pasa a borrador). Alternativa: en 15168613 cambiar la sha a `0e76154…` y guardar.
- Proyecto de optimización técnica cerrado.
