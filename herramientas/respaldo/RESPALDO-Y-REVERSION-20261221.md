# Respaldo de la versión publicada y reversión (2026-12-21)

## Estado congelado
- Candidata: commit `da1fdc4a73cca613edd66fe74c01d3854fab220c` (rama ajustes-20261211), tema borrador **15118984** "Amazonas - Trabajo estabilidad". Sello 59.280 caracteres (límite 61.400).
- Publicada: tema **15109789**, fijado al commit `433e0eb774ab7af6d403d7e6cdab5a9dc805f48d`.
  - Sello: 62.376 caracteres, SHA-256 `4a2ad1ef18de7ae01567bb8adead6cc282a94ebb9f5a16ce1af7df1fc2e67995`
  - CSS personalizado (147 caracteres, un `@import` al commit 433e0eb): SHA-256 `36968af881ced74d943f2307dec894d9c876c3c4978a9a9b1b2d625dcb0d3793`
  - Contiene el comentario oculto de activación energética.
- El borrador 15084412 es un estado anterior (commit 223cf8a1…, sello 64.681); NO es respaldo de la publicada.

## Respaldo
El respaldo de la versión publicada es el propio tema 15109789: al publicar otro tema, Tiendanube lo deja intacto como no publicado. Todos los archivos que carga están en commits inmutables de GitHub (jsDelivr fijado por sha completo). Condiciones:
1. No editar ni guardar nada en 15109789 (verificar con los SHA-256 de arriba antes de publicar y antes de revertir).
2. No borrar el commit 433e0eb ni reescribir la rama (sin force-push).

## Reversión (si algo falla tras publicar)
1. Admin > Diseño > Temas: en 15109789 (Amazonas, publicada anterior) elegir "Publicar". Efecto inmediato; no requiere tocar código.
2. Verificar en la tienda pública: el HTML debe referenciar `maktub-blends@433e0eb774ab…` y no `da1fdc4a73cc…`.
3. Si 15109789 no estuviera disponible: crear un tema desde el borrador 15118984, pegar el sello y el CSS de 15109789 (guardados en ese tema) y reemplazar el sha `da1fdc4a73cc…` por `433e0eb774ab…` en sello y CSS.
4. Purga: los archivos están fijados por sha, no hace falta purgar jsDelivr.

## Verificación posterior a la publicación
- `/`, `/te/`, `/mate/`, `/tragos/`, `/productos/`, una ficha, `/cart/`: CLS y consola.
- `/te/#encontra-tu-blend` en celular: cuestionario plegado y visible.
