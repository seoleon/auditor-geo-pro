# /collections/padel-1

Fixes: F-010, F-011, F-006, F-008, F-005. Requiere la plantilla de `_tema-03-colecciones.md`.

Página revisada el 17-12-2026: sin cambios desde la auditoría.

## Antes

- H1: «Colección: Pádel» (con «Colección:» oculto a la vista).
- Sin caja de respuesta. El texto empieza debajo de la rejilla de productos.
- JSON-LD: solo Organization. Sin fecha visible.

## Después: valores de los metafields

**Título de la colección (H1):** Pádel

**`custom.respuesta_pregunta`:** ¿Qué necesitas para jugar al pádel?

**`custom.respuesta`** (48 palabras):

> Para empezar necesitas una pala, pelotas y zapatillas con suela de pádel. Después vienen el paletero, el overgrip y la ropa técnica. En MatchBallShop encontrarás palas, zapatillas, ropa, paleteros y accesorios de Bullpadel, Adidas, Wilson, Nox, Babolat y Head, con asesoramiento de jugadores en nuestra tienda de Barcelona.

**`custom.datos_clave`:**

- Palas de pádel para todos los niveles: ver la guía en Palas de pádel.
- Zapatillas con suela de espiga, omni o mixta.
- Pelotas de pádel: hoy sin stock online. [VERIFY: si se venden en tienda física]
- Envío MRW a domicilio en 24-48 h; los pedidos hechos antes de las 16 h salen el mismo día.

**`custom.actualizado`:** 2026-12-17 (poner la fecha real de publicación)

## Resultado arriba de la página

```html
<h1 class="collection__title">Pádel</h1>
<section id="answer" class="answer-box">
  <h2>¿Qué necesitas para jugar al pádel?</h2>
  <p>Para empezar necesitas una pala, pelotas y zapatillas con suela de pádel. Después vienen el paletero, el overgrip y la ropa técnica. En MatchBallShop encontrarás palas, zapatillas, ropa, paleteros y accesorios de Bullpadel, Adidas, Wilson, Nox, Babolat y Head, con asesoramiento de jugadores en nuestra tienda de Barcelona.</p>
  <ul>
    <li>Palas de pádel para todos los niveles: ver la guía en Palas de pádel.</li>
    <li>Zapatillas con suela de espiga, omni o mixta.</li>
    <li>Pelotas de pádel: hoy sin stock online. [VERIFY: si se venden en tienda física]</li>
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
