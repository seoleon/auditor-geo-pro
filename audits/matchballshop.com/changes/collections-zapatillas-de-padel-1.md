# /collections/zapatillas-de-padel-1

Fixes: F-010, F-011, F-006, F-008, F-005, F-015. Requiere la plantilla de `_tema-03-colecciones.md`.

Página revisada el 17-12-2026: sin cambios desde la auditoría.

## Antes

- H1: «Colección: Zapatillas de pádel» (con «Colección:» oculto a la vista).
- Sin caja de respuesta. El texto empieza debajo de la rejilla de productos.
- JSON-LD: solo Organization. Sin fecha visible.

## Después: valores de los metafields

**Título de la colección (H1):** Zapatillas de pádel

**`custom.respuesta_pregunta`:** ¿Qué suela de zapatilla de pádel necesito?

**`custom.respuesta`** (52 palabras):

> Depende de la pista. La suela de espiga agarra mejor en césped artificial con mucha arena suelta. La suela omni va mejor en pistas con poca arena. Si alternas pistas, elige una suela mixta o híbrida. Las zapatillas de pádel llevan refuerzos laterales para los apoyos cortos y los cambios de dirección.

**`custom.datos_clave`:**

- Marcas disponibles: Wilson, Adidas, Babolat, K-Swiss, Bullpadel y Nox.
- Productos oficiales con garantía del fabricante.
- La tabla de abajo indica el tipo de suela de cada modelo según su ficha.
- Envío MRW a domicilio en 24-48 h; los pedidos hechos antes de las 16 h salen el mismo día.

**`custom.actualizado`:** 2026-12-17 (poner la fecha real de publicación)

## Tabla comparativa (`custom.tabla`)

Datos copiados de las fichas de producto disponibles el 17-12-2026 («–» = la ficha no da el dato). Pegar como tabla HTML en el metafield o en la descripción. Revisar cuando cambie el stock.

| Zapatilla | Suela | Superficie o uso |
|---|---|---|
| [Zapatillas Pádel Hombre K-Swiss Ultra Court](/products/zapatillas-padel-hombre-k-swiss-ultra-court) | SPECIAL PADEL con tracción específica | – |
| [Zapatillas Pádel Hombre K-Swiss K-Frame Bk/Rd](/products/zapatillas-padel-hombre-k-swiss-k-frame-bk-rd) | SPECIAL PADEL para césped artificial con arena | – |
| [Zapatillas Indoor Jr Adidas Court Stabil Hi Res](/products/zapatillas-indoor-jr-adidas-court-stabil) | Goma no marcante, resistente a la abrasión | – |
| [Zapatillas Pádel Adidas Crazyquick Boost M Orange](/products/zapatillas-padel-adidas-crazyquick-boost-m-orange) | Antideslizante específica para pádel | – |
| [Zapatillas de Pádel AT10 LUX Morning Mist / Turquoise](/products/zapatillas-de-padel-at10-lux-morning-mist-turquoise) | – | alta competición |
| [Zapatillas de Pádel Adidas Courtquick Azul Oscuro](/products/zapatillas-padel-adidas-courtquick-azul-oscuro) | diseño específico para pádel | entrenamientos y partidos |
| [Zapatillas de Pádel Adidas Courtquick](/products/zapatillas-padel-adidas-courtquick) | diseño específico para pádel | entrenamientos y competición |
| [Zapatillas de Pádel Adidas Crazyquick LS](/products/zapatillas-de-padel-adidas-crazyquick-ls) | Adiwear específica para pádel | entrenamientos y competición |
| [Zapatillas de Pádel Bullpadel Icon 25I Blanco 2025](/products/zapatillas-de-padel-bullpadel-icon-25i-blanco-2025) | Híbrida con espiga y microtacos | Entrenamientos y partidos exigentes |
| [Zapatillas Pádel Wilson Mujer Hurakn Pro V2 W](/products/zapatillas-padel-mujer-hurakn-pro-v2-w) | Goma Duralast con patrón espiga y espiral | – |
| [Zapatillas Mujer K-Swiss Ultra Court Padel](/products/zapatillas-ultra-court-padel-mujer) | RB + IMEVA | – |
| [Zapatillas Hombre K-Swiss Ultra Court Padel Sanyo](/products/zapatillas-hombre-ultra-court-padel-sanyo) | RB + IMEVA | – |
| [ZAPATILLA INDOOR ADIDAS COURT TEAM BOUNCE 2.0 M](/products/zapatilla-indoor-adidas-court-team-bounce-20-m-1386) | goma no marcante: agarre en superficies interiores | tenis, pádel, squash, racquetball: deportes de sala |
| [ZAPATILLAS INDOOR ADIDAS FORCEBOUNCE 2.0 M TABL/MGOLD/LUBL](/products/zapatillas-indoor-adidas-forcebounce-20-m-tablmgoldlubl-1227) | goma: tracción superior en superficies interiores | pádel, tenis, squash, racketball: deportes de sala |

## Subtítulos de la descripción larga

Se cambian los H2 a la pregunta que haría un comprador y la primera frase pasa a responderla. El resto del texto no se toca.

| H2 actual | H2 nuevo | Primera frase actual | Primera frase nueva |
|---|---|---|---|
| Zapatillas de Pádel de Match Ball | ¿Por qué usar zapatillas específicas de pádel? | (sin cambio) | Porque agarran en césped artificial con arena y sujetan el pie en los apoyos laterales. [Mantener el resto del texto actual] |
| Zapatillas de pádel de las mejores marcas | ¿Qué marcas de zapatillas de pádel hay en MatchBallShop? | En Match Ball encontrarás una selección de zapatillas de pádel de las marcas más reconocidas del mundo: Adidas, Babolat, Bullpadel, Nox, Wilson y K-Swiss. | En MatchBallShop hay zapatillas de pádel de Adidas, Babolat, Bullpadel, Nox, Wilson y K-Swiss. |
| Domina el juego en cada paso: Compra lo mejor en calzado de pádel | ¿Qué tipo de suela elegir: espiga, omni o mixta? | Cada jugador tiene su propio estilo, y las zapatillas adecuadas deben adaptarse a él. | Espiga para pistas con mucha arena suelta, omni para césped artificial con poca arena y mixta si alternas pistas. |

## Resultado arriba de la página

```html
<h1 class="collection__title">Zapatillas de pádel</h1>
<section id="answer" class="answer-box">
  <h2>¿Qué suela de zapatilla de pádel necesito?</h2>
  <p>Depende de la pista. La suela de espiga agarra mejor en césped artificial con mucha arena suelta. La suela omni va mejor en pistas con poca arena. Si alternas pistas, elige una suela mixta o híbrida. Las zapatillas de pádel llevan refuerzos laterales para los apoyos cortos y los cambios de dirección.</p>
  <ul>
    <li>Marcas disponibles: Wilson, Adidas, Babolat, K-Swiss, Bullpadel y Nox.</li>
    <li>Productos oficiales con garantía del fabricante.</li>
    <li>La tabla de abajo indica el tipo de suela de cada modelo según su ficha.</li>
    <li>Envío MRW a domicilio en 24-48 h; los pedidos hechos antes de las 16 h salen el mismo día.</li>
  </ul>
  <p>Actualizado: <time datetime="2026-12-17">17/12/2026</time></p>
</section>
<!-- filtros y rejilla de productos -->
```

## Puntuación

| | Total | Extracción | Evidencia | Entidad | Datos estr. | Frescura | Rastreo | Fan-out |
|---|---|---|---|---|---|---|---|---|
| Antes | 31 | 6 | 6 | 5 | 2 | 2 | 8 | 2 |
| Después | 69 | 20 | 10 | 9 | 11 | 7 | 8 | 4 |

El rastreo se queda en 8 hasta que se resuelvan Bing e IndexNow (F-020, F-021). El H1 sigue siendo el nombre de la categoría y no una pregunta, porque es una página de venta.

**Lista para revisar y publicar** una vez aplicada la plantilla.

## Ampliación del paso 3 (F-025): pádel o tenis, duración de la suela y cuándo cambiarlas

Añadido el 17-12-2026. Viene de `fanout-map.md`: G5 no llega a 4 preguntas distintas, así que se pliega en esta colección. Las preguntas van en el metafield `custom.faq` y se muestran debajo de la rejilla y la tabla (`_tema-03-colecciones.md`, paso 7). Con la caja de respuesta suman la pregunta principal más 3, así que la colección lleva FAQPage.

**Ojo:** la colección incluye hoy zapatillas de tenis para tierra batida (ver `_sitio-rastreo-y-catalogo.md`). La primera pregunta desaconseja usarlas para pádel, así que hay que corregir antes la condición de la colección. Si no, la página contradice su propia rejilla.

### Preguntas (`custom.faq`)

```json
[
  {
    "q": "¿Puedo jugar al pádel con zapatillas de tenis?",
    "a": "Se puede, pero no es lo ideal. Las zapatillas de tenis están pensadas para pista dura o tierra batida; en el césped artificial con arena del pádel agarran menos y la suela se gasta antes. Unas de pádel, con suela de espiga, omni o mixta, sujetan mejor en los apoyos laterales."
  },
  {
    "q": "¿Qué suela dura más: espiga, omni o mixta?",
    "a": "No hay una respuesta única: las guías de tiendas no se ponen de acuerdo y la duración depende sobre todo de la pista y de cuánto juegues. Fíjate en el material de la suela que indica cada ficha, por ejemplo la goma Duralast de las Wilson Hurakn Pro V2."
  },
  {
    "q": "¿Cuándo cambiar las zapatillas de pádel?",
    "a": "Cuando la suela pierde el dibujo en la zona de apoyo o notas que resbalas en los giros. También cuando la zapatilla deja de sujetar el pie: si el talón se mueve o el pie se va de lado en los frenazos, la sujeción ya no protege el tobillo."
  }
]
```

### Fuentes

- PadelPoint, diferencias entre zapatillas de pádel y de tenis: https://www.tiendapadelpoint.com/diferencias-zapatillas-padel-vs-tenis-avanzado (consultado el 17-12-2026)
- PadelPoint, durabilidad de la suela clay, omni y mixta: https://www.tiendapadelpoint.com/durabilidad-suela-clay-omni-mixta-zapatillas-padel (consultado el 17-12-2026)
- Padeladdict, tipos de suela en el calzado de pádel: https://www.padeladdict.com/tipos-de-suela-en-calzado-de-padel/ (consultado el 17-12-2026)
- Decathlon, cómo elegir zapatillas para jugar al pádel: https://www.decathlon.es/es/c/htc/como-elegir-zapatillas-para-jugar-al-padel_af8ce728-bde0-45d7-bb8d-69cb645cc8bb (consultado el 17-12-2026)

Son guías de tiendas y fabricantes, con interés comercial, y no coinciden del todo. Por eso las respuestas no dan cifras de duración. Antes de publicar, abrir cada enlace y confirmar lo citado.

### Puntuación prevista con la ampliación

| | Total | Extracción | Evidencia | Entidad | Datos estr. | Frescura | Rastreo | Fan-out |
|---|---|---|---|---|---|---|---|---|
| Después del paso 2 | 69 | 20 | 10 | 9 | 11 | 7 | 8 | 4 |
| Con F-025 | 76 | 23 | 11 | 9 | 15 | 7 | 8 | 5 |
