# Etapa 3 — Migración de /club-maktub/ (21/12/2026)

Tema publicado: 15118984 (a1fcdf1ca8336c1477415aad51b8af2c9a415082). No se modificó sello, scripts, CSS, sistema de puntos ni otras páginas.
Página de Tiendanube: id 3374491 ("SÉ PARTE DEL CLUB MAKTUB").

## Respaldo previo (leído del editor de Tiendanube antes de modificar)
- Valor crudo del textarea del editor: 5.931 caracteres UTF-16, SHA-256 c6ebda7d79724038410d7ed13bbd6de56ce49b060e359b526c4ada43f6d3c39a
- Archivo: `herramientas/respaldo/paginas/club-maktub-editor-20261221.html` (mismo SHA-256; idéntico al contenido interno del respaldo del 20/12).
- Contenido normalizado por TinyMCE (`getContent()`): 6.611 caracteres, SHA-256 0c15d4a2e0464a8effe0250bfdf4700305b0e6810eab8455707f7612ba3b78c9 (solo referencia; no es el archivo de restauración).

## Contenido aplicado
- `herramientas/paginas-nativas/club-maktub.html`, SHA-256 f42bd99bf85ea7718a44e44ce7cf1dd23dccf388910679c7f5a58d364614ed42 (verificado desde jsDelivr @38e36e4 antes de pegar).
- Nota operativa: el editor revierte los cambios hechos por script si antes no hubo un clic real dentro del editor. Con un clic previo, `mceSetContent` + eventos habilita "Guardar".
- Servido sin sesión: `mk-nativo` presente, 1 `.mk-audit-box`, 5 enlaces, 1 imagen. Los enlaces internos quedaron relativos (`/account/register`, `/productos/?sort_by=best-selling`); antes eran absolutos al mismo dominio. Mismo destino.

## Restauración inmediata
Editor de Tiendanube > Páginas > "Sé parte del Club Maktub" > código fuente > pegar `club-maktub-editor-20261221.html` > Guardar.

## Variación de altura observada en Preparación (para comprobación posterior)
- Corrida con diferido demorado 20 s a 1440 px, en un arnés con escrituras repetidas sobre la misma página: la altura del documento bajó de 9.187 a 8.447 px al llegar el script, sin desplazamientos visibles (cambio por debajo del primer viewport).
- En corridas limpias (navegación nueva por corrida) la altura se mantuvo en 8.440 px antes y después, con el contenido original y con el nativo.
- Pendiente: repetir con carga nueva a 1440 px, N=20, comparando original y nativo, y registrar qué bloque cambia de altura. No se atribuyó a la migración ni se descartó.
