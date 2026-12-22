# Etapa 4 — Migración de /venta-mayorista/ (21/12/2026)

Tema publicado: 15118984 (a1fcdf1ca8336c1477415aad51b8af2c9a415082). No se modificó sello, scripts, CSS ni otras páginas.
Página de Tiendanube: id 3374338 ("VENTA MAYORISTA").

## Respaldo previo (leído del editor de Tiendanube antes de modificar)
- Valor crudo del textarea: 8.971 caracteres UTF-16, SHA-256 400838419fbdbb3ab4a5e651541d62b311044f86caeb531262dac45dd59e2ec0
- Archivo: `herramientas/respaldo/paginas/venta-mayorista-editor-20261221.html` (mismo SHA-256; idéntico al respaldo del 20/12).
- Detalle del original: el HTML de origen empieza con un "60" suelto antes de la imagen; en pantalla no se veía (los scripts lo quitaban). El contenido nativo no lo trae.

## Contenido aplicado
- `herramientas/paginas-nativas/venta-mayorista.html`, SHA-256 63b48dab351d9c129af389e03474356e6728b9fdb0d62ee865640f1097b83bc7 (verificado desde jsDelivr @38e36e4 antes de pegar).
- Servido sin sesión: `mk-nativo`, 1 `.mk-v29-b2b`, 1 `.mk-audit-box`, 10 enlaces, 1 imagen. No hay formularios incrustados (el alta es un enlace a Google Forms).
- Los títulos pasaron de texto con emoji y mayúsculas en el HTML a texto normal; la presentación final (texto visible) coincide con la anterior.

## Restauración inmediata
Editor de Tiendanube > Páginas > "Venta mayorista" > código fuente > pegar `venta-mayorista-editor-20261221.html` > Guardar. (Antes de pegar por script hay que hacer un clic real dentro del editor.)

## Nota sobre clics
Con el script diferido cargado, un controlador global del sitio cancela la acción por defecto de varios enlaces del contenido y navega por su cuenta; con el script bloqueado, ningún enlace queda cancelado. Los clics reales navegan bien en ambos casos probados.
