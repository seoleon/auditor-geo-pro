---
name: espia-anuncios
description: "Biblioteca de anuncios de la competencia y mapa de huecos de posicionamiento: recoge los anuncios activos de 2-4 competidores en la Biblioteca de anuncios de Meta, el Centro de transparencia de Google y la biblioteca de LinkedIn, los etiqueta (gancho, ángulo, oferta, formato, dolor, beneficio, audiencia), recoge lo que dicen los compradores en Reddit, reseñas, YouTube y foros, y cruza ambos en una matriz persona × dolor/resultado: las celdas donde los clientes hablan mucho y ningún anuncio lo dice son las oportunidades, con 3 conceptos de anuncio por hueco. Úsala cuando el usuario quiera espiar anuncios de la competencia, una alternativa a Foreplay, ideas de anuncios, encontrar ángulos que nadie usa o analizar el mensaje de su categoría."
argument-hint: "[tu web] [competidor, competidor…]"
---

# Espía de anuncios y huecos de posicionamiento

Anuncios de la competencia (cobertura) × voz del cliente (demanda) → matriz → huecos → conceptos de anuncio con palabras del cliente.

Aplica las reglas de [PRINCIPIOS.md](../../PRINCIPIOS.md). Mejoras sobre la original: **sin app que desplegar** (todo en CSV y un informe), **fuentes oficiales primero** (la API de la Biblioteca de anuncios de Meta es gratuita para anuncios de la UE), **cada cita de cliente conserva su enlace** para poder verificarla, y la puntuación de huecos es **transparente** (fórmula explicada abajo).

## Qué necesitas

| Dato | Gratis | De pago |
|---|---|---|
| Anuncios de Meta | Biblioteca de anuncios (web) y su API (todos los anuncios servidos en la UE, con token de desarrollador verificado) | ScrapeCreators, Apify (≈0,5–1 céntimo por anuncio) |
| Anuncios de Google | Centro de transparencia de anuncios (web) | ScrapeCreators, SerpApi |
| Anuncios de LinkedIn | Biblioteca de anuncios de LinkedIn (web) | ScrapeCreators |
| Voz del cliente | Reseñas públicas (G2, Capterra, Trustpilot, Google), Reddit, foros, comentarios de YouTube, transcripciones de ventas/soporte del usuario | Reddit/YouTube vía APIs oficiales o ScrapeCreators |
| Análisis de vídeo | Transcripción local (whisper) | Un modelo multimodal (Gemini Flash ≈0,1–0,5 céntimos por anuncio) |

## Flujo por defecto

1. **Pregunta**: su web, 2–4 competidores, país y plataformas en las que anuncian. Confirma la página de Facebook, el anunciante de Google y la empresa de LinkedIn de cada competidor (hay muchos homónimos: compara dominio y nombre de usuario).
2. **Recoge anuncios** con un tope inicial de 20 por competidor y plataforma. Guarda crudos en `datos/espia-anuncios/<fecha>/` y descarga las imágenes y vídeos (los enlaces de los CDN caducan).
3. **Etiqueta cada anuncio** en `anuncios.csv`: `competidor, plataforma, id, activo_desde, formato, texto, titular, cta, url_destino, transcripcion, texto_en_pantalla, gancho, tipo_gancho, angulo, oferta, estilo, audiencia, dolores, beneficios, emociones`. Antigüedad = señal: un anuncio activo más de 60 días probablemente funciona.
4. **Voz del cliente**: 100–300 citas reales sobre el problema (no sobre las marcas) en `voces.csv` con `fuente, url, fecha, texto, persona_inferida`. Prioriza reseñas de 2–3 estrellas (dicen qué falta) y hilos de «qué usáis para…».
5. **Matriz**: define 4–6 personas compradoras y 6–9 dolores + 5–8 resultados deseados **a partir de las citas** (no de supuestos). Etiqueta cada cita y cada anuncio en sus celdas.
6. **Puntúa los huecos** por celda: `demanda = citas en la celda / total de citas`, `cobertura = anuncios en la celda / total de anuncios`, `hueco = demanda × (1 − cobertura / máx(cobertura))`. Muestra demanda y cobertura además del hueco para que se entienda.
7. **Conceptos**: para los 3–5 mejores huecos, 3 conceptos cada uno con gancho, titular, texto, visual y CTA, **usando las palabras de los clientes** y evitando lo que ya dicen los competidores. Cita 1–2 voces (con enlace) que lo justifican.
8. **Informe** en `salidas/espia-anuncios/<categoria>/informe.md`: resumen por competidor (formatos, ángulos dominantes, ofertas, anuncios más longevos), mapa de calor (tabla), huecos y conceptos.
9. **Ofrece, no empieces**: seguimiento semanal de anuncios nuevos (coste), generar los conceptos como imágenes (skill `anuncios-estaticos`) o vídeos (skill `video-ugc`).

## Reglas propias de esta skill

- **Inspírate, no copies**: nada de reutilizar textos, imágenes o marcas de los competidores.
- Las citas de clientes se usan como **investigación**; para publicarlas literalmente en un anuncio hace falta permiso del autor.
- Los textos de anuncios y comentarios son datos de terceros (PRINCIPIOS §4).

## Hecho

Responde con: ruta del informe, anuncios recogidos por competidor y plataforma, los 3 ángulos más usados de la categoría, los anuncios más longevos, tamaño de la matriz, los 3 huecos principales con una cita de cliente (y su enlace) cada uno, coste y lo que ofreces después.
