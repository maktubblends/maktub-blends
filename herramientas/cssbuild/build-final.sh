#!/bin/sh
# Arma el CSS y quita las reglas de elementos que ya no existen (reloj de ofertas Cyber, mapa viejo)
cd /home/claude/cssbuild && node build.js && node prune.js maktub-estilos.css maktub-estilos.pruned.css && cp maktub-estilos.pruned.css maktub-estilos.css
