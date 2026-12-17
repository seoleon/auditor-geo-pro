# /products/pala-de-padel-wilson-optix-v2-lite-white

Fixes: F-009, F-004, F-005, F-006, F-008. Requiere `_tema-04-fichas-producto.md`.

Página revisada el 17-12-2026: sin cambios desde la auditoría.

## Antes

- Sin caja de respuesta. El bloque de preguntas es el genérico de tienda («¿Es seguro comprar en esta página?», etc.) con marcadores sin rellenar.
- JSON-LD: Product + Offer (válido), Organization con `sameAs` vacíos. Sin BreadcrumbList ni FAQPage. Sin fecha.

## Después: valores de los metafields

**`custom.resumen_pregunta`:** ¿Para qué nivel es la Wilson Optix V2 Lite White?

**`custom.resumen`** (49 palabras):

> La Wilson Optix V2 Lite White es una pala de pádel redonda para jugadores de nivel principiante e intermedio. Pesa unos 355 g, tiene el balance bajo y el núcleo Core Foam, así que es fácil de manejar y perdona los golpes descentrados. El mango extendido mide 14 cm.

**`custom.datos_clave`:**

- Forma: redonda. Balance: bajo.
- Peso aproximado: 355 g.
- Superficie Fiberglass Weave y núcleo Core Foam.
- Nivel: principiante e intermedio.

**`custom.faq`** (JSON; cada pregunta se responde en la página y alimenta el FAQPage):

```json
[
 {
  "q": "¿Cuánto pesa la Wilson Optix V2 Lite?",
  "a": "Unos 355 g."
 },
 {
  "q": "¿Qué mango tiene la Wilson Optix V2 Lite?",
  "a": "Un mango extendido de 14 cm, con marco reforzado con carbono."
 },
 {
  "q": "¿Es buena para empezar a jugar al pádel?",
  "a": "Sí. Es redonda y con balance bajo, la combinación más fácil de controlar para quien empieza."
 }
]
```

**`custom.actualizado`:** 2026-12-17 (poner la fecha real de publicación)

## Resultado debajo del título y el precio

```html
<section id="answer" class="answer-box">
  <h2>¿Para qué nivel es la Wilson Optix V2 Lite White?</h2>
  <p>La Wilson Optix V2 Lite White es una pala de pádel redonda para jugadores de nivel principiante e intermedio. Pesa unos 355 g, tiene el balance bajo y el núcleo Core Foam, así que es fácil de manejar y perdona los golpes descentrados. El mango extendido mide 14 cm.</p>
  <ul>
    <li>Forma: redonda. Balance: bajo.</li>
    <li>Peso aproximado: 355 g.</li>
    <li>Superficie Fiberglass Weave y núcleo Core Foam.</li>
    <li>Nivel: principiante e intermedio.</li>
  </ul>
  <p>Actualizado: <time datetime="2026-12-17">17/12/2026</time></p>
</section>
<!-- descripción actual -->
<section class="product-faq">
  <h2>Preguntas sobre Wilson Optix V2 Lite White</h2>
  <h3>¿Cuánto pesa la Wilson Optix V2 Lite?</h3>
  <p>Unos 355 g.</p>
  <h3>¿Qué mango tiene la Wilson Optix V2 Lite?</h3>
  <p>Un mango extendido de 14 cm, con marco reforzado con carbono.</p>
  <h3>¿Es buena para empezar a jugar al pádel?</h3>
  <p>Sí. Es redonda y con balance bajo, la combinación más fácil de controlar para quien empieza.</p>
</section>
```

## Puntuación

| | Total | Extracción | Evidencia | Entidad | Datos estr. | Frescura | Rastreo | Fan-out |
|---|---|---|---|---|---|---|---|---|
| Antes | 42 | 9 | 8 | 6 | 8 | 2 | 8 | 1 |
| Después | 68 | 19 | 9 | 9 | 13 | 7 | 8 | 3 |

La extracción no llega a 25 porque el H1 sigue siendo el nombre del producto: es el término que se busca y no se cambia. El rastreo se queda en 8 hasta resolver Bing e IndexNow.

**Lista para revisar y publicar** una vez aplicada la plantilla.
