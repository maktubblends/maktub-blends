# Maktub Blends

Código propio de la tienda maktubblends.com.ar (Tiendanube, tema Amazonas).

- `tienda-widgets/`: lo único que carga el sitio, servido desde jsDelivr fijando el commit: `maktub-estilos.css`, `maktub-tema.min.js` y `maktub-diferido.min.js`. Los `.min.js` son la fuente real.
- `herramientas/cssbuild/`: scripts para armar `maktub-estilos.css` a partir de `anti-salto.css`.
- `assets/`: imágenes que usa el código (`primera-vez`, `catalogo`).
- `merchant/` y `scripts/`: inventario local para Google Merchant Center (se actualiza solo cada noche con GitHub Actions).

Para publicar un cambio: commit, y actualizar el commit en Tiendanube (Personalizar diseño, código personalizado del pie y Código CSS).
