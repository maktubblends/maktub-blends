# Banco de medición OT-WEB (solo diagnóstico)
NO es parte del sitio: nunca se carga en la tienda ni en el sello. Corre en este entorno con Chrome + Playwright.
- `medir.js`: N cargas comparables (CPU x4, Slow 4G, caché fría), mide FCP, LCP, CLS, TBT*, tareas largas, LayoutCount/RecalcStyleCount y duración, ScriptDuration, solicitudes, peso y tamaño del DOM. Medianas, mín y máx.
- `--override archivo=ruta` reemplaza en la red el archivo de jsDelivr por una copia local (variante) sin tocar la tienda.
- `--probe` mide por componente: cada MutationObserver (creaciones, llamadas, registros, ms), setInterval/setTimeout (disparos, ms) y atribuye layouts forzados a la función (traza).
- `--off clave,clave` neutraliza componentes concretos (claves `mo|iv|to:archivo:línea:col` del informe del probe) para las pruebas de aislamiento.
TBT* = suma de (duración-50 ms) de tareas largas desde FCP hasta load+5 s (aproximación; Lighthouse usa TTI).
