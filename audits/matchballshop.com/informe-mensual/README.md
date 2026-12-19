# Informe mensual de MatchBall: diciembre 2026 (mes 0)

Panel: https://claude.ai/artifact/CZ63dajYSk1CXUrRTVznHp (privado hasta que se comparta).

- `recomendaciones.csv`: las 17 recomendaciones activas de LLM Pulse del 18-12-2026, sacadas de sus capturas y del PDF de sentimiento. La columna `estado_plan` las cruza con los archivos de la auditoría.
- `indicadores.csv`: señales de LLM Pulse y medidas del rastreo y de la auditoría, con su objetivo.
- `sov.csv`: share of voice de MatchBall y de los 7 primeros competidores (resumen de visibilidad).
- `prompts.csv`: las 5 preguntas del resumen con respuestas, menciones y tasa. La columna `lectura` es nuestra.
- `dominios.csv`: 42 de los 385 dominios de la vista de citaciones, con respuestas por modelo. La columna `tipo` es nuestra clasificación; «Competidor» es la de LLM Pulse.
- `hosts.csv`: 16 de los 403 hosts de la vista por host (señales locales, prensa de Barcelona, reseñas, competencia). `grupo` y `lectura` son nuestros. La vista por web suma subdominios y la vista por host no: decathlon.es da 70 respuestas por web y 66 por host.
- `paginas.csv`: 53 páginas de la vista por página: las de MatchBall, las que la nombran, directorios con ficha sin enlace, listas de Barcelona sin MatchBall, competencia local, encordado y comparativas. `grupo` y `lectura` son nuestros. LLM Pulse cuenta como mención de MatchBall las páginas de Trustpilot y Scamadviser sobre matchball.store.
- `explorador.csv`, `canales.csv` y `conjuntas.csv`: Mentions Explorer de LLM Pulse (18-12-2026). Cabecera (18 de 186 respuestas, 19 de 932 páginas, 2 de 11 páginas de comunidad), proporción de menciones por canal con las estrellas de «lidera el canal», y marcas nombradas junto a MatchBall. Su share of voice (5,5 %) no coincide con el del resumen de visibilidad (2 %): cuentan con filtros distintos.
- `sentimiento.csv` y `sentimiento-matchball.csv`: vista de sentimiento de LLM Pulse (18-12-2026). Por marca: menciones, positivas, % positivo, negativo y neutro, y neto. MatchBall: 17 respuestas clasificadas de 18, neto 70,59 y puesto 14 del ranking; su 11,8 % negativo es el más alto de las marcas medidas.
- `modelos.csv`: tasa de mención por marca y modelo de IA, solo prompts sin marca (Análisis de modelos de IA). MatchBall: 18,2 % en AI Overviews, 3,3 % en Gemini y 0 % en ChatGPT, AI Mode y Perplexity; puesto 11.
- `redes.csv`: citaciones por red social (Redes y comunidades). `lectura` es nuestra.
- `ia-resumen.csv`: cifras sueltas de modelos, posiciones (Top 1 y Top 3 de MatchBall y Decathlon), redes y AI Overview.
- `prompts-aio.csv`: los 40 prompts monitorizados y si Google muestra AI Overview (27 de 40).
- `reputacion-ranking.csv`, `reputacion-categorias.csv` y `reputacion-atributos.csv`: vista de reputación de LLM Pulse (18-12-2026). AI Reputation Score (10 primeras), 7 categorías y 20 atributos de MatchBall y Decathlon, con el puesto de MatchBall entre 16 marcas. Leído de capturas reducidas; la media de los atributos coincide con la nota de cada categoría salvo redondeos de medio punto.
- `negocios-locales.csv`: 20 de los 74 negocios locales que nombra ChatGPT (Negocios locales de LLM Pulse, 18-12-2026): Barcelona y su área y los que aparecen más de una vez. La tienda de MatchBall es la que más aparece (9 veces, posición media 2,4). `zona` es nuestra. Las cifras de cabecera están en `ia-resumen.csv`.
- `respuestas-locales.csv`: las 24 respuestas de ChatGPT con negocios locales (suman las 102 apariciones). La ubicación se ha leído del extracto de cada respuesta. Solo una pregunta nombra a MatchBall, así que al menos 8 de sus 9 apariciones locales vienen de preguntas sin marca, aunque la tasa de mención de ChatGPT sin marca sea 0 %. Hipótesis por comprobar: la ficha se llama «Match Ball», separado, y LLM Pulse puede no contarla como mención.
- `shopping-comercios.csv`: los 17 comercios de ChatGPT Shopping (LLM Pulse, 18-12-2026) con productos, apariciones, precios y valoración. MatchBall no tiene ningún producto. Suman 39 productos: el 40.º sale sin comercio ni precio. Las cifras de cabecera están en `ia-resumen.csv`.
- `shopping-productos.csv`: los 40 productos de ChatGPT Shopping con comercio, precio y valoración. `tipo` es nuestro. `en_matchball` cruza con los unos 300 productos de la tienda que hay en `changes/` (no es el catálogo entero): 2 coinciden (HEAD Speed MP UL 2026, Babolat Aero Junior 25) y 2 son casi iguales.
- `geogrid-resumen.csv` y `geogrid-competidores.csv`: posición en Google Maps por búsqueda (GridMyBusiness, 19-12-2026) y los 20 primeros de cada escaneo. Los PDF originales están en `geogrids/`.
- `backlinks-perfil.csv`: enlaces, dominios y spam probable de MatchBall, Top Game Sports, Yamid y M1 Tennis, con el origen de los enlaces buenos (exportaciones en `semrush-backlinks-*.csv`).
- `backlinks-matchball.csv`: los 14 dominios reales que ya enlazan a MatchBall, sacados de la exportación de backlinks de Semrush (`semrush-backlinks-matchballshop.csv`, 2.497 enlaces, 96 % de los dominios son spam).
- `backlinks-oportunidades.csv` y `backlinks-resumen.csv`: los 79 dominios elegidos del Backlink Gap y de los backlinks de la competencia en Semrush (tipo, acción y dificultad son nuestros) y el recuento por competidor con el spam probable. Las exportaciones originales están en `semrush-backlink-gap-local.csv` y `semrush-backlink-gap-nacional.csv`.
- `auditorias-geo.csv` y `auditorias-geo-recomendaciones.csv`: las 4 auditorías GEO de LLM Pulse sobre la portada (nota y apartados) y sus 18 recomendaciones, cruzadas con los cambios ya preparados.
- `llmpulse-sentimiento-2026-12-18.pdf` y `llmpulse-visibilidad-2026-12-18.pdf`: los informes originales de LLM Pulse.

Notas sobre los datos:
- Algunas tarjetas de LLM Pulse salen cortadas en las capturas («MatchBall tiene un 0% de...»). Esas cifras no se han usado.
- La tarjeta de tienrank.com da 13 citas pero su desglose suma 15 (6 de ChatGPT y 9 de Perplexity). En el informe solo se usa «citada 1 vez», que es lo que muestra la etiqueta.
- El resumen de visibilidad y la vista de citaciones no cuentan lo mismo: 7 frente a 16 respuestas que citan matchballshop.com, y 48 frente a 70 para decathlon.es. El resumen aplica sus filtros. Las cifras por web salen de la vista de citaciones.
- Aunque el filtro dice «últimos 90 días», solo hay datos de la semana del 14 de diciembre.
- Cada mes se añade una toma nueva de LLM Pulse y un rastreo nuevo para comparar con estas cifras.
- `link-building-seguimiento.csv`: hoja de seguimiento del link building, una fila por oportunidad, con plantilla sugerida y estado.
