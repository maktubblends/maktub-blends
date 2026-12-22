# Respaldo y reversión (actualizado tras la Etapa 6, 2026-12-21)

## Temas y revisiones
| Tema | Título | Estado | Commit fijado |
|---|---|---|---|
| 15118984 | Amazonas - Principal | **Publicado** | `a1fcdf1ca8336c1477415aad51b8af2c9a415082` |
| 15109789 | Amazonas - Borrador | Respaldo anterior, no publicado. No editar, no borrar, no publicar sin restaurar antes los contenidos (ver B) | `433e0eb774ab7af6d403d7e6cdab5a9dc805f48d` |
| 15164673 | Amazonas - Limpieza final | **Versión definitiva congelada, lista para publicar (sin publicar)** | `f4437016e9cce57a465b88e658e50dcbe40b750f` (sustituye a 6933d33 de la Etapa 5) |

Huellas de 15164673 (guardadas en el borrador): sello 57.880 caracteres, SHA-256 `3997bfec9837b6ccf12d21040580d26558a2abdafb8ca3feccc6622913a97b3f`; CSS 240 caracteres, SHA-256 `8650fb37670b74a809fc5634b60a3f4efdc863d312d33ae42157d690b73996da`. El sello contiene 3 referencias `maktub-blends@<sha>` y el CSS 1; las de f443701 están presentes.

Huellas de 15109789 (verificar antes de usarlo): sello 62.376 caracteres, SHA-256 `4a2ad1ef18de7ae01567bb8adead6cc282a94ebb9f5a16ce1af7df1fc2e67995`; CSS 147 caracteres, SHA-256 `36968af881ced74d943f2307dec894d9c876c3c4978a9a9b1b2d625dcb0d3793`.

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

## Verificación posterior a cualquier publicación
- `/`, `/te/`, `/mate/`, `/tragos/`, `/productos/`, una ficha, `/cart/`: CLS y consola.
- Las tres páginas migradas: enlaces/botones, sin duplicados.

## Contenidos nativos vigentes (repositorio)
`herramientas/paginas-nativas/`: preparación `233b5f99…`, club-maktub `e7b3d60b…`, venta-mayorista `344f0bab…` (SHA-256 de los archivos; coinciden con lo publicado en la tienda al 2026-12-21).
