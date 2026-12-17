# /products/raqueta-squash-tecnifibre-carboflex-neo-125

Fixes: F-009, F-004, F-005, F-006, F-008. Requiere `_tema-04-fichas-producto.md`.

Página revisada el 17-12-2026: sin cambios desde la auditoría.

## Antes

- Sin caja de respuesta. El bloque de preguntas es el genérico de tienda («¿Es seguro comprar en esta página?», etc.) con marcadores sin rellenar.
- JSON-LD: Product + Offer (válido), Organization con `sameAs` vacíos. Sin BreadcrumbList ni FAQPage. Sin fecha.

## Después: valores de los metafields

**`custom.resumen_pregunta`:** ¿Para quién es la Tecnifibre Carboflex 125 Neo?

**`custom.resumen`** (54 palabras):

> La Tecnifibre Carboflex 125 Neo es una raqueta de squash para competidores de buen nivel y jugadores habituales. Pesa 125 g, tiene equilibrio de 350 mm y cabeza de 500 cm². Viene encordada con Dynamix VP de multifilamento y patrón 14x18, y su cabeza va protegida con fibras de aramida, sin bumper de plástico.

**`custom.datos_clave`:**

- Peso: 125 g. Equilibrio: 350 mm.
- Cabeza: 500 cm² (78 in²). Longitud: 68,5 cm.
- Encordada con Dynamix VP, patrón 14x18.
- Nivel: competidores de buen nivel y jugadores habituales.

**`custom.faq`** (JSON; cada pregunta se responde en la página y alimenta el FAQPage):

```json
[
 {
  "q": "¿Cuánto pesa la Tecnifibre Carboflex 125 Neo?",
  "a": "125 g, con equilibrio de 350 mm."
 },
 {
  "q": "¿Viene encordada la Carboflex 125 Neo?",
  "a": "Sí, con cordaje Dynamix VP de multifilamentos de poliuretano y patrón 14x18."
 },
 {
  "q": "¿Qué tecnologías lleva la Carboflex 125 Neo?",
  "a": "X-TOP NEO, HEART TECH y agujeros de cordaje alargados (Extended String Holes). La cabeza lleva fibras de aramida tratadas con PTFE en lugar de bumper de plástico."
 }
]
```

**`custom.actualizado`:** 2026-12-17 (poner la fecha real de publicación)

## Resultado debajo del título y el precio

```html
<section id="answer" class="answer-box">
  <h2>¿Para quién es la Tecnifibre Carboflex 125 Neo?</h2>
  <p>La Tecnifibre Carboflex 125 Neo es una raqueta de squash para competidores de buen nivel y jugadores habituales. Pesa 125 g, tiene equilibrio de 350 mm y cabeza de 500 cm². Viene encordada con Dynamix VP de multifilamento y patrón 14x18, y su cabeza va protegida con fibras de aramida, sin bumper de plástico.</p>
  <ul>
    <li>Peso: 125 g. Equilibrio: 350 mm.</li>
    <li>Cabeza: 500 cm² (78 in²). Longitud: 68,5 cm.</li>
    <li>Encordada con Dynamix VP, patrón 14x18.</li>
    <li>Nivel: competidores de buen nivel y jugadores habituales.</li>
  </ul>
  <p>Actualizado: <time datetime="2026-12-17">17/12/2026</time></p>
</section>
<!-- descripción actual -->
<section class="product-faq">
  <h2>Preguntas sobre Tecnifibre Carboflex 125 Neo</h2>
  <h3>¿Cuánto pesa la Tecnifibre Carboflex 125 Neo?</h3>
  <p>125 g, con equilibrio de 350 mm.</p>
  <h3>¿Viene encordada la Carboflex 125 Neo?</h3>
  <p>Sí, con cordaje Dynamix VP de multifilamentos de poliuretano y patrón 14x18.</p>
  <h3>¿Qué tecnologías lleva la Carboflex 125 Neo?</h3>
  <p>X-TOP NEO, HEART TECH y agujeros de cordaje alargados (Extended String Holes). La cabeza lleva fibras de aramida tratadas con PTFE en lugar de bumper de plástico.</p>
</section>
```

## Puntuación

| | Total | Extracción | Evidencia | Entidad | Datos estr. | Frescura | Rastreo | Fan-out |
|---|---|---|---|---|---|---|---|---|
| Antes | 44 | 9 | 9 | 6 | 9 | 2 | 8 | 1 |
| Después | 70 | 19 | 10 | 9 | 14 | 7 | 8 | 3 |

La extracción no llega a 25 porque el H1 sigue siendo el nombre del producto: es el término que se busca y no se cambia. El rastreo se queda en 8 hasta resolver Bing e IndexNow.

**Lista para revisar y publicar** una vez aplicada la plantilla.
