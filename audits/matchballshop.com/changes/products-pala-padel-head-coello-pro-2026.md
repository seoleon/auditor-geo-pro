# /products/pala-padel-head-coello-pro-2026

Fixes: F-009, F-004, F-005, F-006, F-008, F-014. Requiere `_tema-04-fichas-producto.md`.

Página revisada el 17-12-2026: sin cambios desde la auditoría.

## Antes

- Sin caja de respuesta. El bloque de preguntas es el genérico de tienda («¿Es seguro comprar en esta página?», etc.) con marcadores sin rellenar.
- JSON-LD: Product + Offer (válido), Organization con `sameAs` vacíos. Sin BreadcrumbList ni FAQPage. Sin fecha.

## Después: valores de los metafields

**`custom.resumen_pregunta`:** ¿Para qué jugador es la HEAD Coello Pro 2026?

**`custom.resumen`** (54 palabras):

> La HEAD Coello Pro 2026 es una pala de pádel de diamante para jugadores expertos y de competición con juego ofensivo. Pesa 370 g y tiene el balance alto (272 mm), así que da mucha potencia en remates y voleas. Es la pala de Arturo Coello y está basada en la HEAD Delta Pro.

**`custom.datos_clave`:**

- Forma: diamante. Balance: 272 mm (alto).
- Peso: 370 g. Perfil: 38 mm. Cabeza: 475 cm².
- Núcleo Power Foam y superficie Carbon Hybrid HS.
- Nivel: experto y competición.

**`custom.faq`** (JSON; cada pregunta se responde en la página y alimenta el FAQPage):

```json
[
 {
  "q": "¿Cuánto pesa la HEAD Coello Pro 2026?",
  "a": "Pesa 370 g. Según la ficha del fabricante, es 5 g más ligera que la generación anterior."
 },
 {
  "q": "¿Qué tecnologías lleva la HEAD Coello Pro 2026?",
  "a": "Auxetic 2.0 en el puente y en la barra central del grip, núcleo Power Foam, superficie Carbon Hybrid HS, marco Carbon Frame y protector Anti Shock Skin Padel."
 },
 {
  "q": "¿Es buena para empezar a jugar al pádel?",
  "a": "No. Es una pala de diamante con balance alto pensada para nivel experto. Para empezar conviene una pala redonda con balance bajo, como la Wilson Optix V2 Lite."
 }
]
```

**`custom.actualizado`:** 2026-12-17 (poner la fecha real de publicación)

## Otros cambios en esta ficha

- F-014: en la descripción, cambiar «Desarrollada en colaboración con el número uno del mundo, Arturo Coello» por «Desarrollada con Arturo Coello» o añadir la fuente: [VERIFY: posición de Arturo Coello en el ranking Premier Padel y fecha].

## Resultado debajo del título y el precio

```html
<section id="answer" class="answer-box">
  <h2>¿Para qué jugador es la HEAD Coello Pro 2026?</h2>
  <p>La HEAD Coello Pro 2026 es una pala de pádel de diamante para jugadores expertos y de competición con juego ofensivo. Pesa 370 g y tiene el balance alto (272 mm), así que da mucha potencia en remates y voleas. Es la pala de Arturo Coello y está basada en la HEAD Delta Pro.</p>
  <ul>
    <li>Forma: diamante. Balance: 272 mm (alto).</li>
    <li>Peso: 370 g. Perfil: 38 mm. Cabeza: 475 cm².</li>
    <li>Núcleo Power Foam y superficie Carbon Hybrid HS.</li>
    <li>Nivel: experto y competición.</li>
  </ul>
  <p>Actualizado: <time datetime="2026-12-17">17/12/2026</time></p>
</section>
<!-- descripción actual -->
<section class="product-faq">
  <h2>Preguntas sobre HEAD Coello Pro 2026</h2>
  <h3>¿Cuánto pesa la HEAD Coello Pro 2026?</h3>
  <p>Pesa 370 g. Según la ficha del fabricante, es 5 g más ligera que la generación anterior.</p>
  <h3>¿Qué tecnologías lleva la HEAD Coello Pro 2026?</h3>
  <p>Auxetic 2.0 en el puente y en la barra central del grip, núcleo Power Foam, superficie Carbon Hybrid HS, marco Carbon Frame y protector Anti Shock Skin Padel.</p>
  <h3>¿Es buena para empezar a jugar al pádel?</h3>
  <p>No. Es una pala de diamante con balance alto pensada para nivel experto. Para empezar conviene una pala redonda con balance bajo, como la Wilson Optix V2 Lite.</p>
</section>
```

## Puntuación

| | Total | Extracción | Evidencia | Entidad | Datos estr. | Frescura | Rastreo | Fan-out |
|---|---|---|---|---|---|---|---|---|
| Antes | 43 | 9 | 8 | 6 | 8 | 3 | 8 | 1 |
| Después | 69 | 19 | 9 | 9 | 13 | 8 | 8 | 3 |

La extracción no llega a 25 porque el H1 sigue siendo el nombre del producto: es el término que se busca y no se cambia. El rastreo se queda en 8 hasta resolver Bing e IndexNow.

**No está lista para publicar:** tiene marcadores [VERIFY] abiertos.
