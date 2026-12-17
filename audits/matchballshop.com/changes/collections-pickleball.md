# /collections/pickleball

Fixes: F-010, F-011, F-006, F-008, F-005. Requiere la plantilla de `_tema-03-colecciones.md`.

Página revisada el 17-12-2026: sin cambios desde la auditoría.

## Antes

- H1: «Colección: Pickleball» (con «Colección:» oculto a la vista).
- Sin caja de respuesta. El texto empieza debajo de la rejilla de productos.
- JSON-LD: solo Organization. Sin fecha visible.

## Después: valores de los metafields

**Título de la colección (H1):** Pickleball

**`custom.respuesta_pregunta`:** ¿Qué pala de pickleball comprar para empezar?

**`custom.respuesta`** (53 palabras):

> Para empezar, busca una pala de peso medio con superficie de fibra de vidrio o grafito y un mango cómodo para tu mano. El pickleball se juega en una pista más pequeña que la de tenis, con pelota de plástico perforada y pala lisa. Hoy hay palas de pickleball de Joola y Diadem.

**`custom.datos_clave`:**

- Marcas disponibles: Joola y Diadem.
- ¿Buscas tenis de mesa? Las palas y pelotas Joola están en [Tenis de mesa](/collections/tenis-de-mesa).
- Recogida gratis en la tienda de C/ Comte d'Urgell, 109, Barcelona.
- Envío MRW a domicilio en 24-48 h; los pedidos hechos antes de las 16 h salen el mismo día.

**`custom.actualizado`:** 2026-12-17 (poner la fecha real de publicación)

## Resultado arriba de la página

```html
<h1 class="collection__title">Pickleball</h1>
<section id="answer" class="answer-box">
  <h2>¿Qué pala de pickleball comprar para empezar?</h2>
  <p>Para empezar, busca una pala de peso medio con superficie de fibra de vidrio o grafito y un mango cómodo para tu mano. El pickleball se juega en una pista más pequeña que la de tenis, con pelota de plástico perforada y pala lisa. Hoy hay palas de pickleball de Joola y Diadem.</p>
  <ul>
    <li>Marcas disponibles: Joola y Diadem.</li>
    <li>¿Buscas tenis de mesa? Las palas y pelotas Joola están en <a href="/collections/tenis-de-mesa">Tenis de mesa</a>.</li>
    <li>Recogida gratis en la tienda de C/ Comte d'Urgell, 109, Barcelona.</li>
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
