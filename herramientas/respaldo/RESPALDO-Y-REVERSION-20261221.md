# Respaldo y reversión (actualizado 2026-12-21, tras la publicación y los ajustes de escala de descuentos)

## Temas y revisiones
Tiendanube renombró los temas al eliminar 15109789. Los títulos de abajo son los actuales.
| Tema | Título actual | Estado | Commit fijado |
|---|---|---|---|
| 15164673 | Amazonas - Principal | **Publicado (vigente)** | `86a8fa56d31e7dc55d236974b8b955f2fb3be4ac` |
| 15118984 | Amazonas - Borrador de soporte | Respaldo para reversión rápida, no publicado. **Conservar** | `a1fcdf1ca8336c1477415aad51b8af2c9a415082` |
| 15109789 | (eliminado) | Ya no existe; el commit `433e0eb` sigue en GitHub pero no tiene tema asociado | `433e0eb774ab7af6d403d7e6cdab5a9dc805f48d` |

Historial de revisiones de 15164673: `f443701` (publicada el 21/12) → `fbcefdc` (escala de descuentos de fichas = TITANPush 3/6/10/15 unidades: 3/5/8/10 %) → `86a8fa5` (escala del infusor descartable = TITANPush 5/25/50/100: 5/10/15/20 %). Además, el CSS oculta con `#nube-sdk-slot-after_product_detail_name{display:none!important}` la tabla «Cantidad / Descuento» que dibuja TITANPush bajo el nombre del producto (la promoción sigue activa).

Huellas actuales de 15164673 (guardadas y publicadas): sello 57.849 caracteres, SHA-256 `fa400e774f76d3baed559b62e007f1ea0acc973f6d8d63343facc62d1836a004`; CSS 313 caracteres, SHA-256 `03eb4e1f14cfb74c1da2031b7aba5385672ee160a678cecd18c3f2f9ed9aee0a`. El sello contiene 2 referencias `maktub-blends@86a8fa5…` (+ la de la imagen del catálogo `e308d48…`) y el CSS 1.

Huellas históricas de f443701: sello 57.880 caracteres, SHA-256 `3997bfec9837b6ccf12d21040580d26558a2abdafb8ca3feccc6622913a97b3f`; CSS 240 caracteres, SHA-256 `8650fb37670b74a809fc5634b60a3f4efdc863d312d33ae42157d690b73996da`.

Los archivos están en commits inmutables de GitHub (jsDelivr fijado por sha completo): no hace falta purgar. No borrar commits ni reescribir la rama (sin force-push).

## Contenidos de páginas (compartidos por todos los temas)
Preparación (1720427), Club Maktub (3374491) y Venta mayorista (3374338) sirven contenido **nativo** (`mk-nativo`). Respaldo del contenido original del editor, con SHA-256, en `herramientas/respaldo/paginas/*-editor-20261221.html`; registros en `ETAPA2/3/4-*.md`. Las páginas se guardan en la tienda, no en el tema: cambiar de tema NO las cambia.

## A. Volver a a1fcdf1 (tema 15118984) — compatible con las páginas nativas
Es la reversión normal si la versión definitiva (f443701) falla tras publicarla.
1. Admin > Diseño > Temas: en 15118984 "Amazonas - Principal", elegir "Publicar". Efecto inmediato; no hay que tocar páginas.
2. Verificar en la tienda: el HTML referencia `maktub-blends@a1fcdf1ca833…` y no `f4437016e9cc…`.
3. Verificar `/preparacion/` (siete enlaces), `/club-maktub/` y `/venta-mayorista/` (botones), sin recuadros duplicados.
Si 15118984 se hubiera editado: crear un borrador, pegar sello y CSS cambiando `f4437016e9cce57a465b88e658e50dcbe40b750f` por `a1fcdf1ca8336c1477415aad51b8af2c9a415082` (en sello, 2 apariciones, y en CSS).

## B. Volver a 433e0eb (tema 15109789) — requiere restaurar antes el contenido original
433e0eb es anterior a la migración: reconstruye esas tres páginas por script y espera el contenido original. Con contenido nativo se duplicarían recuadros y botones. Orden obligatorio:
1. Restaurar en el editor de cada página (Preparación, Club Maktub, Venta mayorista) el HTML de `herramientas/respaldo/paginas/<pagina>-editor-20261221.html`, verificando su SHA-256 (preparación `e042ca6b…2763`, club `c6ebda7d…c39a`, venta `40083841…2ec0`). Para pegarlo: clic real dentro del editor y luego `mceSetContent`, o pegar en "código fuente"; confirmar que "Guardar" quede activo y guardar.
2. Verificar que ninguna de las tres páginas conserva `mk-nativo` ni recuadros duplicados.
3. Recién entonces publicar 15109789 y confirmar que el HTML referencia `maktub-blends@433e0eb774ab…`.
4. Verificar navegación, fichas, carrito y las tres páginas.
No revertir al tema anterior mientras las páginas sigan nativas.

## A. Reversión rápida a a1fcdf1 (tema 15118984)
Compatible con las páginas nativas; no hay que tocar páginas.
1. Admin > Diseño > Temas: en 15118984 «Amazonas - Borrador de soporte», elegir «Publicar». Efecto inmediato.
2. Verificar en la tienda que el HTML referencia `maktub-blends@a1fcdf1ca833…` y no `86a8fa56d31e…`.
3. Verificar `/preparacion/`, `/club-maktub/` y `/venta-mayorista/` (enlaces/botones), sin recuadros duplicados.
Nota: a1fcdf1 no incluye la regla CSS que oculta la tabla de TITANPush ni las escalas corregidas; tras revertir, hay que volver a pegar esa regla en el CSS del tema publicado si se quiere mantener oculta. Una reversión intermedia a `f443701` o `fbcefdc` se hace en 15164673 cambiando en el sello (2 apariciones) y en el CSS (1) la sha `86a8fa56d31e7dc55d236974b8b955f2fb3be4ac` por la deseada.

## B. Volver a 433e0eb
Ya no hay tema asociado (15109789 eliminado). Además exigiría restaurar antes el contenido original de las tres páginas (`herramientas/respaldo/paginas/*-editor-20261221.html`). No recomendado.

## Verificación posterior a cualquier publicación
- `/`, `/te/`, `/mate/`, `/tragos/`, `/productos/`, una ficha, `/cart/`: CLS y consola.
- Las tres páginas migradas: enlaces/botones, sin duplicados.

## Contenidos nativos vigentes (repositorio)
`herramientas/paginas-nativas/`: preparación `233b5f99…`, club-maktub `e7b3d60b…`, venta-mayorista `46b366d1…` (SHA-256 de los archivos). Venta mayorista se actualizó el 21/12: el texto de escala pasó de «3 % desde 6 unidades al 10 % desde 20» a «3 % desde 3 unidades al 10 % desde 15», publicado en la tienda.
