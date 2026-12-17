# /collections/ropa-de-padel

Fixes: F-010, F-011, F-006, F-008, F-005. Requiere la plantilla de `_tema-03-colecciones.md`.

Página revisada el 17-12-2026: sin cambios desde la auditoría.

## Antes

- H1: «Colección: Ropa de pádel» (con «Colección:» oculto a la vista).
- Sin caja de respuesta. El texto empieza debajo de la rejilla de productos.
- JSON-LD: solo Organization. Sin fecha visible.

## Después: valores de los metafields

**Título de la colección (H1):** Ropa de pádel

**`custom.respuesta_pregunta`:** ¿Qué ropa usar para jugar al pádel?

**`custom.respuesta`** (48 palabras):

> Usa prendas técnicas que evacúen el sudor y no limiten el movimiento: camiseta o polo transpirable, pantalón corto o falda con bolsillo para la pelota y sudadera para calentar. En MatchBallShop hay ropa de pádel de hombre, mujer y niño de Bullpadel, Adidas, Wilson, Nox, Babolat y Endless.

**`custom.datos_clave`:**

- Camisetas, polos, pantalones cortos, faldas, tops y sudaderas.
- Tallas de hombre, mujer y niño.
- Cambios y devoluciones en 30 días naturales. [VERIFY: confirmar 30 o 14 días]
- Envío MRW a domicilio en 24-48 h; los pedidos hechos antes de las 16 h salen el mismo día.

**`custom.actualizado`:** 2026-12-17 (poner la fecha real de publicación)

## Resultado arriba de la página

```html
<h1 class="collection__title">Ropa de pádel</h1>
<section id="answer" class="answer-box">
  <h2>¿Qué ropa usar para jugar al pádel?</h2>
  <p>Usa prendas técnicas que evacúen el sudor y no limiten el movimiento: camiseta o polo transpirable, pantalón corto o falda con bolsillo para la pelota y sudadera para calentar. En MatchBallShop hay ropa de pádel de hombre, mujer y niño de Bullpadel, Adidas, Wilson, Nox, Babolat y Endless.</p>
  <ul>
    <li>Camisetas, polos, pantalones cortos, faldas, tops y sudaderas.</li>
    <li>Tallas de hombre, mujer y niño.</li>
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
| Antes | 26 | 4 | 4 | 5 | 2 | 2 | 8 | 1 |
| Después | 56 | 14 | 5 | 9 | 11 | 7 | 8 | 2 |

El rastreo se queda en 8 hasta que se resuelvan Bing e IndexNow (F-020, F-021). El H1 sigue siendo el nombre de la categoría y no una pregunta, porque es una página de venta.

**No está lista para publicar:** tiene marcadores [VERIFY] abiertos.
