# /products/raqueta-de-tenis-wilson-blade-26-v10

Fixes: F-009, F-004, F-005, F-006, F-008. Requiere `_tema-04-fichas-producto.md`.

Página revisada el 17-12-2026: sin cambios desde la auditoría.

## Antes

- Sin caja de respuesta. El bloque de preguntas es el genérico de tienda («¿Es seguro comprar en esta página?», etc.) con marcadores sin rellenar.
- JSON-LD: Product + Offer (válido), Organization con `sameAs` vacíos. Sin BreadcrumbList ni FAQPage. Sin fecha.

## Después: valores de los metafields

**`custom.resumen_pregunta`:** ¿Para qué edad es la Wilson Blade 26 V10?

**`custom.resumen`** (47 palabras):

> La Wilson Blade 26 V10 es una raqueta de tenis junior para niños de 10 a 12 años. Mide 66 cm (26 pulgadas), pesa 255 g sin encordar y 270 g encordada, y viene precordada. Tiene cabeza de 645 cm² (100 in²) y patrón de encordado 16x19.

**`custom.datos_clave`:**

- Edad recomendada: 10 a 12 años.
- Longitud: 66 cm (26 in). Viene precordada.
- Peso: 255 g sin encordar, 270 g encordada.
- Cabeza: 645 cm² (100 in²). Patrón: 16x19.

**`custom.faq`** (JSON; cada pregunta se responde en la página y alimenta el FAQPage):

```json
[
 {
  "q": "¿Cuánto pesa la Wilson Blade 26 V10?",
  "a": "255 g sin encordar y 270 g encordada."
 },
 {
  "q": "¿Viene encordada la Wilson Blade 26 V10?",
  "a": "Sí, viene precordada."
 },
 {
  "q": "¿Qué balance tiene la Wilson Blade 26 V10?",
  "a": "33 cm encordada y 32 cm sin encordar (3 puntos hacia el mango)."
 }
]
```

**`custom.actualizado`:** 2026-12-17 (poner la fecha real de publicación)

## Otros cambios en esta ficha

- El título SEO dice «Raqueta de Tenis Junior» y el H1 no: añadir «Junior» al H1 para que coincidan.

## Resultado debajo del título y el precio

```html
<section id="answer" class="answer-box">
  <h2>¿Para qué edad es la Wilson Blade 26 V10?</h2>
  <p>La Wilson Blade 26 V10 es una raqueta de tenis junior para niños de 10 a 12 años. Mide 66 cm (26 pulgadas), pesa 255 g sin encordar y 270 g encordada, y viene precordada. Tiene cabeza de 645 cm² (100 in²) y patrón de encordado 16x19.</p>
  <ul>
    <li>Edad recomendada: 10 a 12 años.</li>
    <li>Longitud: 66 cm (26 in). Viene precordada.</li>
    <li>Peso: 255 g sin encordar, 270 g encordada.</li>
    <li>Cabeza: 645 cm² (100 in²). Patrón: 16x19.</li>
  </ul>
  <p>Actualizado: <time datetime="2026-12-17">17/12/2026</time></p>
</section>
<!-- descripción actual -->
<section class="product-faq">
  <h2>Preguntas sobre Wilson Blade 26 V10</h2>
  <h3>¿Cuánto pesa la Wilson Blade 26 V10?</h3>
  <p>255 g sin encordar y 270 g encordada.</p>
  <h3>¿Viene encordada la Wilson Blade 26 V10?</h3>
  <p>Sí, viene precordada.</p>
  <h3>¿Qué balance tiene la Wilson Blade 26 V10?</h3>
  <p>33 cm encordada y 32 cm sin encordar (3 puntos hacia el mango).</p>
</section>
```

## Puntuación

| | Total | Extracción | Evidencia | Entidad | Datos estr. | Frescura | Rastreo | Fan-out |
|---|---|---|---|---|---|---|---|---|
| Antes | 43 | 9 | 9 | 6 | 8 | 2 | 8 | 1 |
| Después | 69 | 19 | 10 | 9 | 13 | 7 | 8 | 3 |

La extracción no llega a 25 porque el H1 sigue siendo el nombre del producto: es el término que se busca y no se cambia. El rastreo se queda en 8 hasta resolver Bing e IndexNow.

**Lista para revisar y publicar** una vez aplicada la plantilla.
