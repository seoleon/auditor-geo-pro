# /collections/paleteros-y-mochilas-de-padel

Fixes: F-010, F-011, F-006, F-008, F-005. Requiere la plantilla de `_tema-03-colecciones.md`.

Página revisada el 17-12-2026: sin cambios desde la auditoría.

## Antes

- H1: «Colección: Paleteros y mochilas de pádel» (con «Colección:» oculto a la vista).
- Sin caja de respuesta. El texto empieza debajo de la rejilla de productos.
- JSON-LD: solo Organization. Sin fecha visible.

## Después: valores de los metafields

**Título de la colección (H1):** Paleteros y mochilas de pádel

**`custom.respuesta_pregunta`:** ¿Paletero o mochila de pádel?

**`custom.respuesta`** (49 palabras):

> Elige paletero si llevas dos palas, ropa de cambio y zapatillas: tiene compartimento térmico para la pala y separador para el calzado. La mochila basta si llevas una pala y lo justo para un partido. Hoy hay paleteros, mochilas, bolsas y neceseres de Bullpadel, Adidas, Nox, Head y Wilson.

**`custom.datos_clave`:**

- Marcas disponibles: Bullpadel, Adidas, Nox, Head, Wilson y Tecnifibre.
- Paleteros, mochilas, bolsas y neceseres.
- Envío MRW a domicilio en 24-48 h; los pedidos hechos antes de las 16 h salen el mismo día.
- Cambios y devoluciones en 30 días naturales. [VERIFY: confirmar 30 o 14 días]

**`custom.actualizado`:** 2026-12-17 (poner la fecha real de publicación)

## Resultado arriba de la página

```html
<h1 class="collection__title">Paleteros y mochilas de pádel</h1>
<section id="answer" class="answer-box">
  <h2>¿Paletero o mochila de pádel?</h2>
  <p>Elige paletero si llevas dos palas, ropa de cambio y zapatillas: tiene compartimento térmico para la pala y separador para el calzado. La mochila basta si llevas una pala y lo justo para un partido. Hoy hay paleteros, mochilas, bolsas y neceseres de Bullpadel, Adidas, Nox, Head y Wilson.</p>
  <ul>
    <li>Marcas disponibles: Bullpadel, Adidas, Nox, Head, Wilson y Tecnifibre.</li>
    <li>Paleteros, mochilas, bolsas y neceseres.</li>
    <li>Envío MRW a domicilio en 24-48 h; los pedidos hechos antes de las 16 h salen el mismo día.</li>
    <li>Cambios y devoluciones en 30 días naturales. [VERIFY: confirmar 30 o 14 días]</li>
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
