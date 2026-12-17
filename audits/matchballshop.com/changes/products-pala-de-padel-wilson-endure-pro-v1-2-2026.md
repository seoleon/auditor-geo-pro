# /products/pala-de-padel-wilson-endure-pro-v1-2-2026

Fixes: F-009, F-004, F-005, F-006, F-008. Requiere `_tema-04-fichas-producto.md`.

Página revisada el 17-12-2026: sin cambios desde la auditoría.

## Antes

- Sin caja de respuesta. El bloque de preguntas es el genérico de tienda («¿Es seguro comprar en esta página?», etc.) con marcadores sin rellenar.
- JSON-LD: Product + Offer (válido), Organization con `sameAs` vacíos. Sin BreadcrumbList ni FAQPage. Sin fecha.

## Después: valores de los metafields

**`custom.resumen_pregunta`:** ¿Para qué jugador es la Wilson Endure Pro V1 2026?

**`custom.resumen`** (50 palabras):

> La Wilson Endure Pro V1 2026 es una pala de pádel redonda para jugadores de nivel avanzado y de competición que juegan de control. Tiene un punto dulce amplio y tolerante, cara 3K Carbon con textura para el efecto y un mango alargado pensado para el revés a dos manos.

**`custom.datos_clave`:**

- Forma: redonda. Enfoque: control y precisión defensiva.
- Cara 3K Carbon con textura Raw Carbon Face.
- Núcleo Control Sandwich Foam de doble densidad.
- Nivel: avanzado y competición. Temporada 2026.

**`custom.faq`** (JSON; cada pregunta se responde en la página y alimenta el FAQPage):

```json
[
 {
  "q": "¿Sirve la Wilson Endure Pro V1 para revés a dos manos?",
  "a": "Sí. El mango tiene una longitud extendida pensada para el revés a dos manos."
 },
 {
  "q": "¿De qué está hecha la Wilson Endure Pro V1 2026?",
  "a": "Cara 3K Carbon con acabado Raw Carbon Face, núcleo Control Sandwich Foam de doble densidad y estructura Double Y Beam."
 },
 {
  "q": "¿Cuánto pesa la Wilson Endure Pro V1 2026?",
  "a": "[VERIFY: peso de la pala; la ficha actual no lo indica]"
 }
]
```

**`custom.actualizado`:** 2026-12-17 (poner la fecha real de publicación)

## Otros cambios en esta ficha

- La ficha no da peso ni balance: añadirlos a la lista de características.

## Resultado debajo del título y el precio

```html
<section id="answer" class="answer-box">
  <h2>¿Para qué jugador es la Wilson Endure Pro V1 2026?</h2>
  <p>La Wilson Endure Pro V1 2026 es una pala de pádel redonda para jugadores de nivel avanzado y de competición que juegan de control. Tiene un punto dulce amplio y tolerante, cara 3K Carbon con textura para el efecto y un mango alargado pensado para el revés a dos manos.</p>
  <ul>
    <li>Forma: redonda. Enfoque: control y precisión defensiva.</li>
    <li>Cara 3K Carbon con textura Raw Carbon Face.</li>
    <li>Núcleo Control Sandwich Foam de doble densidad.</li>
    <li>Nivel: avanzado y competición. Temporada 2026.</li>
  </ul>
  <p>Actualizado: <time datetime="2026-12-17">17/12/2026</time></p>
</section>
<!-- descripción actual -->
<section class="product-faq">
  <h2>Preguntas sobre Wilson Endure Pro V1 2026</h2>
  <h3>¿Sirve la Wilson Endure Pro V1 para revés a dos manos?</h3>
  <p>Sí. El mango tiene una longitud extendida pensada para el revés a dos manos.</p>
  <h3>¿De qué está hecha la Wilson Endure Pro V1 2026?</h3>
  <p>Cara 3K Carbon con acabado Raw Carbon Face, núcleo Control Sandwich Foam de doble densidad y estructura Double Y Beam.</p>
  <h3>¿Cuánto pesa la Wilson Endure Pro V1 2026?</h3>
  <p>[VERIFY: peso de la pala; la ficha actual no lo indica]</p>
</section>
```

## Puntuación

| | Total | Extracción | Evidencia | Entidad | Datos estr. | Frescura | Rastreo | Fan-out |
|---|---|---|---|---|---|---|---|---|
| Antes | 41 | 9 | 6 | 6 | 8 | 3 | 8 | 1 |
| Después | 66 | 19 | 6 | 9 | 13 | 8 | 8 | 3 |

La extracción no llega a 25 porque el H1 sigue siendo el nombre del producto: es el término que se busca y no se cambia. El rastreo se queda en 8 hasta resolver Bing e IndexNow.

**No está lista para publicar:** tiene marcadores [VERIFY] abiertos.
