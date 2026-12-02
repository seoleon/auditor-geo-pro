---
name: seo-investigacion
description: "Investigación SEO tipo Ahrefs/Semrush con datos propios primero: oportunidades casi conseguidas en Search Console, keyword gap y link gap frente a 2-4 competidores reales, dificultad real del top 10 (dominios de referencia que hace falta), intención, canibalización, seguimiento de posiciones y auditoría técnica. Entrega una lista corta priorizada de 10-20 keywords con la página que debe atacar cada una. Proveedor de datos intercambiable (DataForSEO, Semrush, Ahrefs, Serper) con coste anunciado. Úsala cuando el usuario quiera investigación de palabras clave, un keyword gap o link gap, saber por qué no posiciona, rank tracking, una auditoría SEO o una alternativa barata a Ahrefs/Semrush."
argument-hint: "[tu dominio] [competidor, competidor…] | [keyword]"
---

# Investigación SEO

Datos propios (gratis) → huecos frente a competidores (pago, pequeño) → lista corta con página destino → seguimiento.

Aplica las reglas de [PRINCIPIOS.md](../../PRINCIPIOS.md). Mejora sobre la original: **empieza por Search Console** (dato real y gratis) en lugar de estimaciones de pago, **asigna cada keyword a una URL** (nueva o existente) para evitar canibalización, y **la dificultad se mide con el top 10 real**, no con un índice opaco.

## Qué necesitas

| Dato | Gratis | De pago (elige uno) |
|---|---|---|
| Consultas, clics, posición de tu web | Search Console (exportación o API) | — |
| Sesiones y conversiones por página | GA4 | — |
| Keywords de competidores, volumen, CPC | Google Keyword Planner (rangos), autocompletar, «La gente también pregunta» | DataForSEO Labs (≈0,01–0,02 € por consulta de 100 filas), Semrush/Ahrefs API |
| Top 10 real de una keyword | Búsqueda manual en incógnito | Serper o DataForSEO SERP (≈0,1–0,5 céntimos/consulta) |
| Backlinks y dominios de referencia | Search Console › Enlaces (solo tu web) | DataForSEO Backlinks, Ahrefs, Majestic |
| Auditoría técnica | Auditor GEO PRO (rastreo de sitemap), Lighthouse/PageSpeed Insights, Screaming Frog (hasta 500 URLs) | — |

## Flujo por defecto

1. **Pregunta**: dominio, 2–4 competidores **de negocio** (descarta Wikipedia, Reddit, YouTube, Amazon, medios generalistas), país e idioma, y qué convierte (producto, demo, lead). Comprueba si tiene Search Console.
2. **Search Console primero (gratis).** Últimos 3 meses, por consulta y página:
   - **Casi conseguidas**: posición 4–20 con impresiones altas → mejorar la página que ya rankea.
   - **CTR bajo**: posición 1–5 con CTR muy por debajo de lo normal → título y meta.
   - **Canibalización**: la misma consulta reparte clics entre 2+ URLs → consolidar.
   - **Caídas**: consultas que pierden clics frente al periodo anterior → refrescar.
3. **Huecos frente a competidores (pago, di el coste antes).** Keywords donde 2+ competidores están en el top 10 y tú no. Filtra por intención (informativa, comparativa, transaccional, de marca de terceros) y por encaje con lo que vende el usuario. Descarta keywords de marca de competidores salvo comparativas honestas.
4. **Dificultad real** para las 20–30 mejores: mira el top 10 actual (tipo de página, autoridad de los dominios, dominios de referencia de cada URL, fecha, formato). Una keyword con foros y páginas débiles es más fácil que su índice indica; una con solo marcas grandes es más difícil.
5. **Lista corta (10–20)** en `salidas/seo-investigacion/<dominio>/shortlist.csv`:
   `keyword, volumen, fuente_volumen, intencion, posicion_actual, url_destino (existente|nueva), tipo_pagina, dominios_ref_necesarios, competidores_en_top10, prioridad, por_que`.
   Agrupa keywords que deben resolverse con **una sola página** (mismo top 10 = misma intención).
6. **Link gap** (opcional, pago): dominios que enlazan a 2+ competidores y no a ti. Clasifícalos (directorio, medio, partner, lista, foro) y marca solo los que tienen sentido editorial.
7. **Auditoría técnica** (gratis) de las URLs destino: indexación, canonical, enlaces internos hacia ellas, velocidad, datos estructurados, contenido sin JS.
8. **Ofrece, no empieces**: seguimiento de posiciones de la lista corta (coste por keyword y día), briefs para las páginas nuevas (skill `seo-articulos`), comprobación de visibilidad en IA de esas mismas preguntas (skill `visibilidad-ia`), grid local si hay ficha de Google Business.

## Reglas propias de esta skill

- **Di de dónde sale cada número**: Search Console es dato real; el volumen y el tráfico de los proveedores son estimaciones que difieren entre sí.
- **Cachea cada consulta de pago** en `datos/seo-investigacion/` y reutilízala; no la repitas para volver a leerla.
- **Seguimiento pequeño**: 10–20 keywords, no cientos. Profundidad 10 o 20 resultados, no 100.
- **No recomiendes comprar enlaces** ni redes de blogs: incumple las directrices de Google.

## Hecho

Responde con: ruta de la lista corta, las 5 keywords prioritarias con su URL destino, volumen (y fuente), posición actual y por qué; las 5 mejores oportunidades de Search Console; canibalizaciones; dominios del link gap con sentido editorial; coste gastado; y lo que ofreces después.
