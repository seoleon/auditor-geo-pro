# /collections/accesorios-tenis

Fixes: F-010, F-011, F-006, F-008, F-005. Requiere la plantilla de `_tema-03-colecciones.md`.

Página revisada el 17-12-2026: sin cambios desde la auditoría.

## Antes

- H1: «Colección: Accesorios de tenis» (con «Colección:» oculto a la vista).
- Sin caja de respuesta. El texto empieza debajo de la rejilla de productos.
- JSON-LD: solo Organization. Sin fecha visible.

## Después: valores de los metafields

**Título de la colección (H1):** Accesorios de tenis

**`custom.respuesta_pregunta`:** ¿Qué accesorios de tenis necesitas?

**`custom.respuesta`** (50 palabras):

> Los accesorios que más se usan en tenis son el overgrip, el antivibrador, las muñequeras y una gorra o visera para el sol. El overgrip se cambia cuando pierde tacto; el antivibrador reduce la vibración del cordaje. Hoy hay muñequeras, gorras, viseras, cintas y antivibradores de Adidas, Wilson y Babolat.

**`custom.datos_clave`:**

- Marcas disponibles: Adidas, Wilson y Babolat.
- Grips, overgrips, cordajes y pelotas: hoy sin stock online. [VERIFY: si se venden en tienda física]
- Recogida gratis en la tienda de C/ Comte d'Urgell, 109, Barcelona.
- Envío MRW a domicilio en 24-48 h; los pedidos hechos antes de las 16 h salen el mismo día.

**`custom.actualizado`:** 2026-12-17 (poner la fecha real de publicación)

## Resultado arriba de la página

```html
<h1 class="collection__title">Accesorios de tenis</h1>
<section id="answer" class="answer-box">
  <h2>¿Qué accesorios de tenis necesitas?</h2>
  <p>Los accesorios que más se usan en tenis son el overgrip, el antivibrador, las muñequeras y una gorra o visera para el sol. El overgrip se cambia cuando pierde tacto; el antivibrador reduce la vibración del cordaje. Hoy hay muñequeras, gorras, viseras, cintas y antivibradores de Adidas, Wilson y Babolat.</p>
  <ul>
    <li>Marcas disponibles: Adidas, Wilson y Babolat.</li>
    <li>Grips, overgrips, cordajes y pelotas: hoy sin stock online. [VERIFY: si se venden en tienda física]</li>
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
