# /pages/marcas

Fixes: F-016, F-005, F-018.

## Antes

- Solo un H2 «Marcas» y logos sin texto en el HTML (1 palabra).
- Sin H1 ni meta descripción.

## Después

Añadir al principio del contenido de la página, antes de los logos o imágenes actuales:

```html
<h1>Marcas de tenis, pádel y squash en MatchBallShop</h1>
<p>En MatchBallShop trabajamos con marcas oficiales de deportes de raqueta. En tenis: Head, Babolat, Wilson, Tecnifibre, Dunlop, Adidas, K-Swiss y Lacoste. En pádel: Bullpadel, Nox, Adidas, Wilson, Babolat, Head, K-Swiss, Royal Padel y Endless. En squash: Tecnifibre, Head y Dunlop. En pickleball: Joola y Diadem. Cada marca tiene su colección con los modelos disponibles hoy.</p>
```

Cada nombre de marca, deporte o categoría de la rejilla actual debe enlazar a su colección con un texto visible, no solo con la imagen.

Alternativa (necesita aprobación): si la página solo sirve de menú, marcarla `noindex` en vez de ampliar el texto.

**Meta descripción nueva** (154 caracteres): «Marcas oficiales de tenis, pádel y squash en MatchBallShop: Head, Babolat, Wilson, Bullpadel, Nox, Adidas, K-Swiss, Tecnifibre y más. Tienda en Barcelona.»

## Puntuación

| | Total | Extracción | Evidencia | Entidad | Datos estr. | Frescura | Rastreo | Fan-out |
|---|---|---|---|---|---|---|---|---|
| Antes | 13 | 1 | 0 | 1 | 2 | 2 | 7 | 0 |
| Después | 33 | 6 | 3 | 8 | 4 | 3 | 8 | 1 |

**Lista para revisar y publicar.**
