# /products/raqueta-tenis-mujer-tecnifibre-tempo-team-270g-grip-2

Fixes: F-009, F-004, F-005, F-006, F-008. Requiere `_tema-04-fichas-producto.md`.

Página revisada el 17-12-2026: sin cambios desde la auditoría.

## Antes

- Sin caja de respuesta. El bloque de preguntas es el genérico de tienda («¿Es seguro comprar en esta página?», etc.) con marcadores sin rellenar.
- JSON-LD: Product + Offer (válido), Organization con `sameAs` vacíos. Sin BreadcrumbList ni FAQPage. Sin fecha.

## Después: valores de los metafields

**`custom.resumen_pregunta`:** ¿Para quién es la Tecnifibre Tempo Team 270?

**`custom.resumen`** (49 palabras):

> La Tecnifibre Tempo Team 270 es una raqueta de tenis de adulto para jóvenes competidoras y jugadoras de club. Pesa 270 g, tiene una cabeza grande de 660 cm² (102 in²), patrón 16x19 y equilibrio de 330 mm. Viene encordada, con grip 2, y es de la temporada 2026.

**`custom.datos_clave`:**

- Peso: 270 g. Equilibrio: 330 mm.
- Cabeza: 660 cm² (102 in²). Patrón: 16x19.
- Longitud: 67,5 cm. Grip: 2. Viene encordada.
- Nivel: jóvenes competidoras y jugadoras de club.

**`custom.faq`** (JSON; cada pregunta se responde en la página y alimenta el FAQPage):

```json
[
 {
  "q": "¿Cuánto pesa la Tecnifibre Tempo Team 270?",
  "a": "270 g, con equilibrio de 330 mm."
 },
 {
  "q": "¿Qué tamaño de cabeza tiene la Tecnifibre Tempo Team?",
  "a": "660 cm² (102 in²), con patrón de encordado 16x19 y longitud de 67,5 cm."
 },
 {
  "q": "¿De qué material es la Tecnifibre Tempo Team 270?",
  "a": "De grafito. Según el fabricante, incluye entre un 15 % y un 20 % de grafito reciclado respecto al peso de la fibra de carbono virgen."
 }
]
```

**`custom.actualizado`:** 2026-12-17 (poner la fecha real de publicación)

## Resultado debajo del título y el precio

```html
<section id="answer" class="answer-box">
  <h2>¿Para quién es la Tecnifibre Tempo Team 270?</h2>
  <p>La Tecnifibre Tempo Team 270 es una raqueta de tenis de adulto para jóvenes competidoras y jugadoras de club. Pesa 270 g, tiene una cabeza grande de 660 cm² (102 in²), patrón 16x19 y equilibrio de 330 mm. Viene encordada, con grip 2, y es de la temporada 2026.</p>
  <ul>
    <li>Peso: 270 g. Equilibrio: 330 mm.</li>
    <li>Cabeza: 660 cm² (102 in²). Patrón: 16x19.</li>
    <li>Longitud: 67,5 cm. Grip: 2. Viene encordada.</li>
    <li>Nivel: jóvenes competidoras y jugadoras de club.</li>
  </ul>
  <p>Actualizado: <time datetime="2026-12-17">17/12/2026</time></p>
</section>
<!-- descripción actual -->
<section class="product-faq">
  <h2>Preguntas sobre Tecnifibre Tempo Team 270</h2>
  <h3>¿Cuánto pesa la Tecnifibre Tempo Team 270?</h3>
  <p>270 g, con equilibrio de 330 mm.</p>
  <h3>¿Qué tamaño de cabeza tiene la Tecnifibre Tempo Team?</h3>
  <p>660 cm² (102 in²), con patrón de encordado 16x19 y longitud de 67,5 cm.</p>
  <h3>¿De qué material es la Tecnifibre Tempo Team 270?</h3>
  <p>De grafito. Según el fabricante, incluye entre un 15 % y un 20 % de grafito reciclado respecto al peso de la fibra de carbono virgen.</p>
</section>
```

## Puntuación

| | Total | Extracción | Evidencia | Entidad | Datos estr. | Frescura | Rastreo | Fan-out |
|---|---|---|---|---|---|---|---|---|
| Antes | 42 | 9 | 8 | 6 | 7 | 3 | 8 | 1 |
| Después | 67 | 19 | 9 | 9 | 12 | 7 | 8 | 3 |

La extracción no llega a 25 porque el H1 sigue siendo el nombre del producto: es el término que se busca y no se cambia. El rastreo se queda en 8 hasta resolver Bing e IndexNow.

**Lista para revisar y publicar** una vez aplicada la plantilla.
