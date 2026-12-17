# /collections/squash-1

Fixes: F-010, F-011, F-006, F-008, F-005. Requiere la plantilla de `_tema-03-colecciones.md`.

Página revisada el 17-12-2026: sin cambios desde la auditoría.

## Antes

- H1: «Colección: Squash» (con «Colección:» oculto a la vista).
- Sin caja de respuesta. El texto empieza debajo de la rejilla de productos.
- JSON-LD: solo Organization. Sin fecha visible.

## Después: valores de los metafields

**Título de la colección (H1):** Squash

**`custom.respuesta_pregunta`:** ¿Qué material de squash necesitas?

**`custom.respuesta`** (49 palabras):

> Para jugar al squash necesitas una raqueta, pelotas del nivel adecuado, zapatillas de suela que no marque y gafas protectoras. Hoy en la tienda online hay raquetas de squash de Tecnifibre, Head y Dunlop, y bolsas Tecnifibre. Las pelotas y las gafas no tienen stock online en este momento.

**`custom.datos_clave`:**

- Raquetas de squash de Tecnifibre, Head y Dunlop.
- Bolsas y mochilas Tecnifibre.
- Encordado de raquetas de squash en el taller de Barcelona. [VERIFY: confirmar que se encordan raquetas de squash]
- Envío MRW a domicilio en 24-48 h; los pedidos hechos antes de las 16 h salen el mismo día.

**`custom.actualizado`:** 2026-12-17 (poner la fecha real de publicación)

## Resultado arriba de la página

```html
<h1 class="collection__title">Squash</h1>
<section id="answer" class="answer-box">
  <h2>¿Qué material de squash necesitas?</h2>
  <p>Para jugar al squash necesitas una raqueta, pelotas del nivel adecuado, zapatillas de suela que no marque y gafas protectoras. Hoy en la tienda online hay raquetas de squash de Tecnifibre, Head y Dunlop, y bolsas Tecnifibre. Las pelotas y las gafas no tienen stock online en este momento.</p>
  <ul>
    <li>Raquetas de squash de Tecnifibre, Head y Dunlop.</li>
    <li>Bolsas y mochilas Tecnifibre.</li>
    <li>Encordado de raquetas de squash en el taller de Barcelona. [VERIFY: confirmar que se encordan raquetas de squash]</li>
    <li>Envío MRW a domicilio en 24-48 h; los pedidos hechos antes de las 16 h salen el mismo día.</li>
  </ul>
  <p>Actualizado: <time datetime="2026-12-17">17/12/2026</time></p>
</section>
<!-- filtros y rejilla de productos -->
```

## Puntuación

| | Total | Extracción | Evidencia | Entidad | Datos estr. | Frescura | Rastreo | Fan-out |
|---|---|---|---|---|---|---|---|---|
| Antes | 26 | 4 | 4 | 5 | 2 | 2 | 8 | 1 |
| Después | 56 | 14 | 5 | 9 | 11 | 7 | 8 | 2 |

El rastreo se queda en 8 hasta que se resuelvan Bing e IndexNow (F-020, F-021). El H1 sigue siendo el nombre de la categoría y no una pregunta, porque es una página de venta.

**No está lista para publicar:** tiene marcadores [VERIFY] abiertos.
