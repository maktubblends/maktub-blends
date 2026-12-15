#!/bin/sh
# Arma el CSS y quita las reglas de elementos que ya no existen (reloj de ofertas Cyber, mapa viejo).
# Al final agrega una copia del bloque "mk-tema-sello" del pie (sello-head.css) para que se aplique desde el primer pintado.
cd /home/claude/cssbuild && node build.js && node prune.js maktub-estilos.css maktub-estilos.pruned.css && cp maktub-estilos.pruned.css maktub-estilos.css && printf '\n/*mk-sello-cabecera: copia del bloque mk-tema-sello del pie*/\n' >> maktub-estilos.css && cat sello-head.css >> maktub-estilos.css
