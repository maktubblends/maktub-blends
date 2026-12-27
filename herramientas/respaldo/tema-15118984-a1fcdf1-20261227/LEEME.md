# Respaldo íntegro del tema 15118984 «Amazonas - Borrador de soporte» (2026-12-27, antes de reutilizarlo)
Revisión de código: `a1fcdf1ca8336c1477415aad51b8af2c9a415082`.
Campos editables (plantilla clásica): `css_code`, `custom_seal_code` y ajustes. Todos los demás ajustes (139 campos con nombre estable) son **idénticos** a los del tema publicado 15164673; solo difieren:
- `theme[textarea][css_code]` → `css_code.txt` (240 car., SHA-256 `b630dbd8a8f9797a…`)
- `theme[textarea][custom_seal_code]` → `custom_seal_code.txt` (59 280 car., SHA-256 completo `ee2ef2bb42c5ddadc47d36b5b76c033e378891993d640ce43e3c0c8be0708de2`, verificado contra el valor leído del admin)
- `theme[i18n][ad_text][es]` → `ad_text_es.txt` («¡Ahorrá un 10% EXTRA en tu primera compra !…»)
(Los `checkbox-NNN` cambian de id en cada carga: no son diferencias reales.)
Restauración: pegar `css_code.txt` y `custom_seal_code.txt` en el borrador, poner el ad_text, Guardar borrador. El código externo está fijado por sha en jsDelivr (commit inmutable).
