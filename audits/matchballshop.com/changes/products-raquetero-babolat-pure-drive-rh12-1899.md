# /products/raquetero-babolat-pure-drive-rh12-1899

Fixes: F-009, F-004, F-005, F-006, F-008, F-017. Requiere `_tema-04-fichas-producto.md`.

Página revisada el 17-12-2026: sin cambios desde la auditoría.

## Antes

- Sin caja de respuesta. El bloque de preguntas es el genérico de tienda («¿Es seguro comprar en esta página?», etc.) con marcadores sin rellenar.
- JSON-LD: Product + Offer (válido), Organization con `sameAs` vacíos. Sin BreadcrumbList ni FAQPage. Sin fecha.

## Después: valores de los metafields

**`custom.resumen_pregunta`:** ¿Cuántas raquetas caben en el Babolat Pure Drive RH12?

**`custom.resumen`** (53 palabras):

> En el Babolat Pure Drive RH12 caben hasta 12 raquetas, repartidas en 3 compartimentos, uno de ellos con aislamiento térmico para proteger el cordaje de los cambios de temperatura. Mide 77 x 42 x 33 cm y se lleva como mochila, con asas acolchadas y ajustables, o como bolsa, con asas de mano.

**`custom.datos_clave`:**

- Capacidad: hasta 12 raquetas en 3 compartimentos.
- Un compartimento con aislamiento térmico.
- Medidas: 77 x 42 x 33 cm.
- Se lleva como mochila o como bolsa.

**`custom.faq`** (JSON; cada pregunta se responde en la página y alimenta el FAQPage):

```json
[
 {
  "q": "¿Qué medidas tiene el Babolat Pure Drive RH12?",
  "a": "77 x 42 x 33 cm."
 },
 {
  "q": "¿Se puede llevar el RH12 como mochila?",
  "a": "Sí. Tiene asas tipo mochila acolchadas y ajustables, además de asas de mano para llevarlo como bolsa."
 },
 {
  "q": "¿Qué diferencia hay entre un raquetero de 12 y uno de 6 o 9?",
  "a": "El de 12 tiene más espacio para raquetas, ropa, calzado y accesorios. Es el que usan entrenadores y jugadores de competición que llevan varias raquetas a cada torneo."
 }
]
```

**`custom.actualizado`:** 2026-12-17 (poner la fecha real de publicación)

## Otros cambios en esta ficha

- F-017: la descripción empieza con un segundo H1 («Raquetero Babolat RH12 Pure Drive – Máxima capacidad…»). Cambiarlo a H2. El H1 del título está en mayúsculas: cambiar a «Raquetero Babolat Pure Drive RH12».

## Resultado debajo del título y el precio

```html
<section id="answer" class="answer-box">
  <h2>¿Cuántas raquetas caben en el Babolat Pure Drive RH12?</h2>
  <p>En el Babolat Pure Drive RH12 caben hasta 12 raquetas, repartidas en 3 compartimentos, uno de ellos con aislamiento térmico para proteger el cordaje de los cambios de temperatura. Mide 77 x 42 x 33 cm y se lleva como mochila, con asas acolchadas y ajustables, o como bolsa, con asas de mano.</p>
  <ul>
    <li>Capacidad: hasta 12 raquetas en 3 compartimentos.</li>
    <li>Un compartimento con aislamiento térmico.</li>
    <li>Medidas: 77 x 42 x 33 cm.</li>
    <li>Se lleva como mochila o como bolsa.</li>
  </ul>
  <p>Actualizado: <time datetime="2026-12-17">17/12/2026</time></p>
</section>
<!-- descripción actual -->
<section class="product-faq">
  <h2>Preguntas sobre Raquetero Babolat Pure Drive RH12</h2>
  <h3>¿Qué medidas tiene el Babolat Pure Drive RH12?</h3>
  <p>77 x 42 x 33 cm.</p>
  <h3>¿Se puede llevar el RH12 como mochila?</h3>
  <p>Sí. Tiene asas tipo mochila acolchadas y ajustables, además de asas de mano para llevarlo como bolsa.</p>
  <h3>¿Qué diferencia hay entre un raquetero de 12 y uno de 6 o 9?</h3>
  <p>El de 12 tiene más espacio para raquetas, ropa, calzado y accesorios. Es el que usan entrenadores y jugadores de competición que llevan varias raquetas a cada torneo.</p>
</section>
```

## Puntuación

| | Total | Extracción | Evidencia | Entidad | Datos estr. | Frescura | Rastreo | Fan-out |
|---|---|---|---|---|---|---|---|---|
| Antes | 42 | 8 | 9 | 6 | 8 | 2 | 8 | 1 |
| Después | 69 | 19 | 10 | 9 | 13 | 7 | 8 | 3 |

La extracción no llega a 25 porque el H1 sigue siendo el nombre del producto: es el término que se busca y no se cambia. El rastreo se queda en 8 hasta resolver Bing e IndexNow.

**Lista para revisar y publicar** una vez aplicada la plantilla.
