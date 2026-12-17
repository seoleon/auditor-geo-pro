# /pages/productos

Fixes: F-016, F-005, F-018.

## Antes

- Un H2 «Productos» y seis nombres con imagen (7 palabras).
- Sin H1 ni meta descripción.

## Después

Añadir al principio del contenido de la página, antes de los logos o imágenes actuales:

```html
<h1>Productos de deportes de raqueta</h1>
<p>En MatchBallShop encontrarás raquetas de tenis y squash, palas de pádel y pickleball, ropa, calzado, raqueteros, paleteros y accesorios como antivibradores, muñequeras, gorras y viseras. Todo es material oficial de marca. Elige una categoría para ver los modelos disponibles hoy y sus características.</p>
```

Cada nombre de marca, deporte o categoría de la rejilla actual debe enlazar a su colección con un texto visible, no solo con la imagen.

Alternativa (necesita aprobación): si la página solo sirve de menú, marcarla `noindex` en vez de ampliar el texto.

**Meta descripción nueva** (137 caracteres): «Raquetas, palas, zapatillas, ropa, raqueteros, paleteros y accesorios de deportes de raqueta en MatchBallShop. Material oficial de marca.»

## Puntuación

| | Total | Extracción | Evidencia | Entidad | Datos estr. | Frescura | Rastreo | Fan-out |
|---|---|---|---|---|---|---|---|---|
| Antes | 13 | 1 | 0 | 1 | 2 | 2 | 7 | 0 |
| Después | 33 | 6 | 3 | 8 | 4 | 3 | 8 | 1 |

**Lista para revisar y publicar.**
