# /collections/outlet

Fixes: F-010, F-011, F-006, F-008, F-005. Requiere la plantilla de `_tema-03-colecciones.md`.

Página revisada el 17-12-2026: sin cambios desde la auditoría.

## Antes

- H1: «Colección: Outlet» (con «Colección:» oculto a la vista).
- Sin caja de respuesta. El texto empieza debajo de la rejilla de productos.
- JSON-LD: solo Organization. Sin fecha visible.

## Después: valores de los metafields

**Título de la colección (H1):** Outlet

**`custom.respuesta_pregunta`:** ¿Qué hay en el outlet de MatchBallShop?

**`custom.respuesta`** (45 palabras):

> El outlet de MatchBallShop reúne material de tenis y pádel de temporadas anteriores con descuento: zapatillas, raquetas de tenis, ropa, mochilas y calcetines de Adidas, Babolat, Wilson, Bullpadel, Head y K-Swiss. Son productos oficiales con stock limitado, así que las tallas disponibles cambian a menudo.

**`custom.datos_clave`:**

- Marcas principales: Adidas, Babolat, Wilson, Bullpadel, Head y K-Swiss.
- Zapatillas, raquetas de tenis, ropa, mochilas y calcetines.
- Cambios y devoluciones en 30 días naturales. [VERIFY: confirmar 30 o 14 días]
- Envío MRW a domicilio en 24-48 h; los pedidos hechos antes de las 16 h salen el mismo día.

**`custom.actualizado`:** 2026-12-17 (poner la fecha real de publicación)

## Resultado arriba de la página

```html
<h1 class="collection__title">Outlet</h1>
<section id="answer" class="answer-box">
  <h2>¿Qué hay en el outlet de MatchBallShop?</h2>
  <p>El outlet de MatchBallShop reúne material de tenis y pádel de temporadas anteriores con descuento: zapatillas, raquetas de tenis, ropa, mochilas y calcetines de Adidas, Babolat, Wilson, Bullpadel, Head y K-Swiss. Son productos oficiales con stock limitado, así que las tallas disponibles cambian a menudo.</p>
  <ul>
    <li>Marcas principales: Adidas, Babolat, Wilson, Bullpadel, Head y K-Swiss.</li>
    <li>Zapatillas, raquetas de tenis, ropa, mochilas y calcetines.</li>
    <li>Cambios y devoluciones en 30 días naturales. [VERIFY: confirmar 30 o 14 días]</li>
    <li>Envío MRW a domicilio en 24-48 h; los pedidos hechos antes de las 16 h salen el mismo día.</li>
  </ul>
  <p>Actualizado: <time datetime="2026-12-17">17/12/2026</time></p>
</section>
<!-- filtros y rejilla de productos -->
```

## Puntuación

| | Total | Extracción | Evidencia | Entidad | Datos estr. | Frescura | Rastreo | Fan-out |
|---|---|---|---|---|---|---|---|---|
| Antes | 25 | 4 | 3 | 5 | 2 | 2 | 8 | 1 |
| Después | 55 | 14 | 4 | 9 | 11 | 7 | 8 | 2 |

El rastreo se queda en 8 hasta que se resuelvan Bing e IndexNow (F-020, F-021). El H1 sigue siendo el nombre de la categoría y no una pregunta, porque es una página de venta.

**No está lista para publicar:** tiene marcadores [VERIFY] abiertos.
