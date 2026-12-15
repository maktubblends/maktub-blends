#!/bin/sh
# Arma el CSS y quita las reglas de elementos que ya no existen.
# Al final agrega: 1) copias de estilos que los scripts agregan tarde (js-copias.css)
#                  2) copia del bloque "mk-tema-sello" del pie (sello-head.css)
# para que se apliquen desde el primer pintado. Los originales siguen en su lugar, así el resultado final no cambia.
cd /home/claude/cssbuild || exit 1
node build.js && node prune.js maktub-estilos.css maktub-estilos.pruned.css && cp maktub-estilos.pruned.css maktub-estilos.css || exit 1
printf '\n/*copias de estilos que los scripts agregan tarde*/\n' >> maktub-estilos.css
cat js-copias.css >> maktub-estilos.css
printf '\n/*mk-sello-cabecera: copia del bloque mk-tema-sello del pie*/\n' >> maktub-estilos.css
cat sello-head.css >> maktub-estilos.css
printf '\n/*copia de los demás estilos del pie*/\n' >> maktub-estilos.css
cat sello-estilos.css >> maktub-estilos.css
cat precarga.css >> maktub-estilos.css
node info-rows.js maktub-estilos.css
node editorial.js maktub-estilos.css

node bodyclass.js maktub-estilos.css
