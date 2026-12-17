# /collections/tenis

Fixes: F-010, F-011, F-006, F-008, F-005. Requiere la plantilla de `_tema-03-colecciones.md`.

Página revisada el 17-12-2026: sin cambios desde la auditoría.

## Antes

- H1: «Colección: Tenis» (con «Colección:» oculto a la vista).
- Sin caja de respuesta. El texto empieza debajo de la rejilla de productos.
- JSON-LD: solo Organization. Sin fecha visible.

## Después: valores de los metafields

**Título de la colección (H1):** Tenis

**`custom.respuesta_pregunta`:** ¿Qué material de tenis necesitas?

**`custom.respuesta`** (47 palabras):

> Para jugar al tenis necesitas una raqueta adecuada a tu nivel, pelotas y zapatillas con la suela correcta para tu pista. En MatchBallShop tienes raquetas, zapatillas, ropa, raqueteros y accesorios de Head, Babolat, Wilson, Adidas y K-Swiss, y un taller propio de encordado en Barcelona desde 1997.

**`custom.datos_clave`:**

- Encordado en 24 horas, con servicio exprés.
- Raquetas de prueba y mercado de segunda mano en tienda.
- Raquetas junior de 17 a 26 pulgadas.
- Envío MRW a domicilio en 24-48 h; los pedidos hechos antes de las 16 h salen el mismo día.

**`custom.actualizado`:** 2026-12-17 (poner la fecha real de publicación)

## Resultado arriba de la página

```html
<h1 class="collection__title">Tenis</h1>
<section id="answer" class="answer-box">
  <h2>¿Qué material de tenis necesitas?</h2>
  <p>Para jugar al tenis necesitas una raqueta adecuada a tu nivel, pelotas y zapatillas con la suela correcta para tu pista. En MatchBallShop tienes raquetas, zapatillas, ropa, raqueteros y accesorios de Head, Babolat, Wilson, Adidas y K-Swiss, y un taller propio de encordado en Barcelona desde 1997.</p>
  <ul>
    <li>Encordado en 24 horas, con servicio exprés.</li>
    <li>Raquetas de prueba y mercado de segunda mano en tienda.</li>
    <li>Raquetas junior de 17 a 26 pulgadas.</li>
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

**Lista para revisar y publicar** una vez aplicada la plantilla.
