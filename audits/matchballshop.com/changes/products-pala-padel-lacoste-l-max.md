# /products/pala-padel-lacoste-l-max

Fixes: F-009, F-004, F-005, F-006, F-008. Requiere `_tema-04-fichas-producto.md`.

Página revisada el 17-12-2026: sin cambios desde la auditoría.

## Antes

- Sin caja de respuesta. El bloque de preguntas es el genérico de tienda («¿Es seguro comprar en esta página?», etc.) con marcadores sin rellenar.
- JSON-LD: Product + Offer (válido), Organization con `sameAs` vacíos. Sin BreadcrumbList ni FAQPage. Sin fecha.

## Después: valores de los metafields

**`custom.resumen_pregunta`:** ¿Para qué jugador es la pala Lacoste L.MAX?

**`custom.resumen`** (52 palabras):

> La Lacoste L.MAX es una pala de pádel de diamante para jugadores exigentes que buscan potencia y efecto. Pesa 360 g, tiene un balance de 255 mm y está hecha 100 % de grafito con carbono 18K. Se vende en un set prémium con funda exclusiva y una pelota Lacoste de colección.

**`custom.datos_clave`:**

- Forma: diamante. Peso: 360 g. Balance: 255 mm.
- 100 % grafito, carbono 18K.
- Tecnologías X-SPEED, SPIN SKIN 3D y X-TOP.
- El set incluye pala, funda y pelota Lacoste.

**`custom.faq`** (JSON; cada pregunta se responde en la página y alimenta el FAQPage):

```json
[
 {
  "q": "¿Qué incluye el set de la Lacoste L.MAX?",
  "a": "La pala, una funda exclusiva y una pelota de pádel Lacoste de colección."
 },
 {
  "q": "¿De qué está hecha la Lacoste L.MAX?",
  "a": "Es 100 % grafito con carbono 18K y superficie texturizada para dar más agarre a la bola y generar efectos."
 },
 {
  "q": "¿Qué diferencia hay entre la Lacoste L.MAX y la L.SOFT?",
  "a": "Según sus fichas, la L.MAX pesa 360 g con balance de 255 mm y es para jugadores exigentes; la L.SOFT pesa 345 g con balance de 265 mm y sirve desde principiante hasta experto."
 }
]
```

**`custom.actualizado`:** 2026-12-17 (poner la fecha real de publicación)

## Resultado debajo del título y el precio

```html
<section id="answer" class="answer-box">
  <h2>¿Para qué jugador es la pala Lacoste L.MAX?</h2>
  <p>La Lacoste L.MAX es una pala de pádel de diamante para jugadores exigentes que buscan potencia y efecto. Pesa 360 g, tiene un balance de 255 mm y está hecha 100 % de grafito con carbono 18K. Se vende en un set prémium con funda exclusiva y una pelota Lacoste de colección.</p>
  <ul>
    <li>Forma: diamante. Peso: 360 g. Balance: 255 mm.</li>
    <li>100 % grafito, carbono 18K.</li>
    <li>Tecnologías X-SPEED, SPIN SKIN 3D y X-TOP.</li>
    <li>El set incluye pala, funda y pelota Lacoste.</li>
  </ul>
  <p>Actualizado: <time datetime="2026-12-17">17/12/2026</time></p>
</section>
<!-- descripción actual -->
<section class="product-faq">
  <h2>Preguntas sobre Lacoste L.MAX</h2>
  <h3>¿Qué incluye el set de la Lacoste L.MAX?</h3>
  <p>La pala, una funda exclusiva y una pelota de pádel Lacoste de colección.</p>
  <h3>¿De qué está hecha la Lacoste L.MAX?</h3>
  <p>Es 100 % grafito con carbono 18K y superficie texturizada para dar más agarre a la bola y generar efectos.</p>
  <h3>¿Qué diferencia hay entre la Lacoste L.MAX y la L.SOFT?</h3>
  <p>Según sus fichas, la L.MAX pesa 360 g con balance de 255 mm y es para jugadores exigentes; la L.SOFT pesa 345 g con balance de 265 mm y sirve desde principiante hasta experto.</p>
</section>
```

## Puntuación

| | Total | Extracción | Evidencia | Entidad | Datos estr. | Frescura | Rastreo | Fan-out |
|---|---|---|---|---|---|---|---|---|
| Antes | 43 | 9 | 8 | 6 | 9 | 2 | 8 | 1 |
| Después | 69 | 19 | 9 | 9 | 14 | 7 | 8 | 3 |

La extracción no llega a 25 porque el H1 sigue siendo el nombre del producto: es el término que se busca y no se cambia. El rastreo se queda en 8 hasta resolver Bing e IndexNow.

**Lista para revisar y publicar** una vez aplicada la plantilla.
