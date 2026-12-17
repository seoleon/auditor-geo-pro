# /products/pala-de-padel-bullpadel-vertex-03-advance

Fixes: F-009, F-004, F-005, F-006, F-008. Requiere `_tema-04-fichas-producto.md`.

Página revisada el 17-12-2026: sin cambios desde la auditoría.

## Antes

- Sin caja de respuesta. El bloque de preguntas es el genérico de tienda («¿Es seguro comprar en esta página?», etc.) con marcadores sin rellenar.
- JSON-LD: Product + Offer (válido), Organization con `sameAs` vacíos. Sin BreadcrumbList ni FAQPage. Sin fecha.

## Después: valores de los metafields

**`custom.resumen_pregunta`:** ¿Para qué jugador es la Bullpadel Vertex 03 Advance?

**`custom.resumen`** (49 palabras):

> La Bullpadel Vertex 03 Advance es una pala de pádel de diamante para jugadores amateur, con balance medio y tacto intermedio. Pesa entre 365 y 375 g y tiene exterior de Glaphite, núcleo de goma Evalastic, marco CarbonTube de fibra de carbono y superficie rugosa TopSpin para dar efecto.

**`custom.datos_clave`:**

- Forma: diamante. Balance: medio.
- Peso: 365 a 375 g. Perfil: 38 mm.
- Exterior Glaphite y núcleo de goma Evalastic.
- Jugador: amateur. Tacto: intermedio.

**`custom.faq`** (JSON; cada pregunta se responde en la página y alimenta el FAQPage):

```json
[
 {
  "q": "¿Cuánto pesa la Bullpadel Vertex 03 Advance?",
  "a": "Entre 365 y 375 g."
 },
 {
  "q": "¿De qué está hecha la Bullpadel Vertex 03 Advance?",
  "a": "Exterior de Glaphite, núcleo de goma Evalastic, marco CarbonTube de fibra de carbono y acabado rugoso TopSpin."
 },
 {
  "q": "¿Es una pala de ataque o de defensa?",
  "a": "La ficha la define para un estilo de juego defensivo, aunque su forma de diamante y su balance medio también permiten atacar. [VERIFY: confirmar el estilo de juego con el fabricante; la forma de diamante suele asociarse a juego ofensivo]"
 }
]
```

**`custom.actualizado`:** 2026-12-17 (poner la fecha real de publicación)

## Resultado debajo del título y el precio

```html
<section id="answer" class="answer-box">
  <h2>¿Para qué jugador es la Bullpadel Vertex 03 Advance?</h2>
  <p>La Bullpadel Vertex 03 Advance es una pala de pádel de diamante para jugadores amateur, con balance medio y tacto intermedio. Pesa entre 365 y 375 g y tiene exterior de Glaphite, núcleo de goma Evalastic, marco CarbonTube de fibra de carbono y superficie rugosa TopSpin para dar efecto.</p>
  <ul>
    <li>Forma: diamante. Balance: medio.</li>
    <li>Peso: 365 a 375 g. Perfil: 38 mm.</li>
    <li>Exterior Glaphite y núcleo de goma Evalastic.</li>
    <li>Jugador: amateur. Tacto: intermedio.</li>
  </ul>
  <p>Actualizado: <time datetime="2026-12-17">17/12/2026</time></p>
</section>
<!-- descripción actual -->
<section class="product-faq">
  <h2>Preguntas sobre Bullpadel Vertex 03 Advance</h2>
  <h3>¿Cuánto pesa la Bullpadel Vertex 03 Advance?</h3>
  <p>Entre 365 y 375 g.</p>
  <h3>¿De qué está hecha la Bullpadel Vertex 03 Advance?</h3>
  <p>Exterior de Glaphite, núcleo de goma Evalastic, marco CarbonTube de fibra de carbono y acabado rugoso TopSpin.</p>
  <h3>¿Es una pala de ataque o de defensa?</h3>
  <p>La ficha la define para un estilo de juego defensivo, aunque su forma de diamante y su balance medio también permiten atacar. [VERIFY: confirmar el estilo de juego con el fabricante; la forma de diamante suele asociarse a juego ofensivo]</p>
</section>
```

## Puntuación

| | Total | Extracción | Evidencia | Entidad | Datos estr. | Frescura | Rastreo | Fan-out |
|---|---|---|---|---|---|---|---|---|
| Antes | 42 | 9 | 8 | 6 | 8 | 2 | 8 | 1 |
| Después | 67 | 19 | 8 | 9 | 13 | 7 | 8 | 3 |

La extracción no llega a 25 porque el H1 sigue siendo el nombre del producto: es el término que se busca y no se cambia. El rastreo se queda en 8 hasta resolver Bing e IndexNow.

**No está lista para publicar:** tiene marcadores [VERIFY] abiertos.
