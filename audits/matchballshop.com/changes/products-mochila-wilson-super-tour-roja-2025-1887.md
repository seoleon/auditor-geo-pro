# /products/mochila-wilson-super-tour-roja-2025-1887

Fixes: F-009, F-004, F-005, F-006, F-008, F-017. Requiere `_tema-04-fichas-producto.md`.

Página revisada el 17-12-2026: sin cambios desde la auditoría.

## Antes

- Sin caja de respuesta. El bloque de preguntas es el genérico de tienda («¿Es seguro comprar en esta página?», etc.) con marcadores sin rellenar.
- JSON-LD: Product + Offer (válido), Organization con `sameAs` vacíos. Sin BreadcrumbList ni FAQPage. Sin fecha.

## Después: valores de los metafields

**`custom.resumen_pregunta`:** ¿Qué cabe en la mochila Wilson Super Tour Roja 2025?

**`custom.resumen`** (49 palabras):

> En la mochila Wilson Super Tour Roja 2025 caben raquetas, ropa, calzado y accesorios. Es de tejido resistente al agua con interior acolchado y tiene varios bolsillos para pelotas, grips y dispositivos electrónicos. Se lleva con asas reforzadas y correa ajustable. [VERIFY: número de raquetas y capacidad en litros]

**`custom.datos_clave`:**

- Tejido resistente al agua e interior acolchado.
- Bolsillos para pelotas, grips y dispositivos electrónicos.
- Asas reforzadas y correa ajustable.
- Color rojo con detalles en negro.

**`custom.faq`** (JSON; cada pregunta se responde en la página y alimenta el FAQPage):

```json
[
 {
  "q": "¿Es resistente al agua la mochila Wilson Super Tour?",
  "a": "El tejido es resistente al agua y el interior va acolchado."
 },
 {
  "q": "¿Qué bolsillos tiene la mochila Wilson Super Tour Roja 2025?",
  "a": "Varios bolsillos organizados para pelotas, grips, dispositivos electrónicos y otros accesorios."
 },
 {
  "q": "¿Cuántas raquetas caben en la mochila Wilson Super Tour?",
  "a": "[VERIFY: número de raquetas según el fabricante]"
 }
]
```

**`custom.actualizado`:** 2026-12-17 (poner la fecha real de publicación)

## Otros cambios en esta ficha

- F-017: la descripción repite el H1 «Mochila Wilson Super Tour Roja 2025». Cambiarlo a H2 o quitarlo.
- El producto está agotado (OutOfStock) y se enlaza desde la home en «Más vendidos».

## Resultado debajo del título y el precio

```html
<section id="answer" class="answer-box">
  <h2>¿Qué cabe en la mochila Wilson Super Tour Roja 2025?</h2>
  <p>En la mochila Wilson Super Tour Roja 2025 caben raquetas, ropa, calzado y accesorios. Es de tejido resistente al agua con interior acolchado y tiene varios bolsillos para pelotas, grips y dispositivos electrónicos. Se lleva con asas reforzadas y correa ajustable. [VERIFY: número de raquetas y capacidad en litros]</p>
  <ul>
    <li>Tejido resistente al agua e interior acolchado.</li>
    <li>Bolsillos para pelotas, grips y dispositivos electrónicos.</li>
    <li>Asas reforzadas y correa ajustable.</li>
    <li>Color rojo con detalles en negro.</li>
  </ul>
  <p>Actualizado: <time datetime="2026-12-17">17/12/2026</time></p>
</section>
<!-- descripción actual -->
<section class="product-faq">
  <h2>Preguntas sobre Mochila Wilson Super Tour Roja 2025</h2>
  <h3>¿Es resistente al agua la mochila Wilson Super Tour?</h3>
  <p>El tejido es resistente al agua y el interior va acolchado.</p>
  <h3>¿Qué bolsillos tiene la mochila Wilson Super Tour Roja 2025?</h3>
  <p>Varios bolsillos organizados para pelotas, grips, dispositivos electrónicos y otros accesorios.</p>
  <h3>¿Cuántas raquetas caben en la mochila Wilson Super Tour?</h3>
  <p>[VERIFY: número de raquetas según el fabricante]</p>
</section>
```

## Puntuación

| | Total | Extracción | Evidencia | Entidad | Datos estr. | Frescura | Rastreo | Fan-out |
|---|---|---|---|---|---|---|---|---|
| Antes | 41 | 8 | 8 | 6 | 8 | 2 | 8 | 1 |
| Después | 67 | 19 | 8 | 9 | 13 | 7 | 8 | 3 |

La extracción no llega a 25 porque el H1 sigue siendo el nombre del producto: es el término que se busca y no se cambia. El rastreo se queda en 8 hasta resolver Bing e IndexNow.

**No está lista para publicar:** tiene marcadores [VERIFY] abiertos.
