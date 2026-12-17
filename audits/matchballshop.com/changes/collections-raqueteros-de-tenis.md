# /collections/raqueteros-de-tenis

Fixes: F-010, F-011, F-006, F-008, F-005. Requiere la plantilla de `_tema-03-colecciones.md`.

Página revisada el 17-12-2026: sin cambios desde la auditoría.

## Antes

- H1: «Colección: Raqueteros de tenis» (con «Colección:» oculto a la vista).
- Sin caja de respuesta. El texto empieza debajo de la rejilla de productos.
- JSON-LD: solo Organization. Sin fecha visible.

## Después: valores de los metafields

**Título de la colección (H1):** Raqueteros de tenis

**`custom.respuesta_pregunta`:** ¿Qué raquetero de tenis necesito?

**`custom.respuesta`** (49 palabras):

> Elige el raquetero por el número de raquetas que llevas. Los de 3 a 6 raquetas sirven para entrenar; los de 9 a 12, para torneos, con compartimento térmico para proteger el cordaje del calor. Si llevas una o dos raquetas, una mochila con funda para raqueta es suficiente.

**`custom.datos_clave`:**

- Marcas disponibles: Head, Babolat y Wilson.
- Raqueteros y mochilas de tenis.
- La capacidad de cada modelo está en su ficha.
- Envío MRW a domicilio en 24-48 h; los pedidos hechos antes de las 16 h salen el mismo día.

**`custom.actualizado`:** 2026-12-17 (poner la fecha real de publicación)

## Resultado arriba de la página

```html
<h1 class="collection__title">Raqueteros de tenis</h1>
<section id="answer" class="answer-box">
  <h2>¿Qué raquetero de tenis necesito?</h2>
  <p>Elige el raquetero por el número de raquetas que llevas. Los de 3 a 6 raquetas sirven para entrenar; los de 9 a 12, para torneos, con compartimento térmico para proteger el cordaje del calor. Si llevas una o dos raquetas, una mochila con funda para raqueta es suficiente.</p>
  <ul>
    <li>Marcas disponibles: Head, Babolat y Wilson.</li>
    <li>Raqueteros y mochilas de tenis.</li>
    <li>La capacidad de cada modelo está en su ficha.</li>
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
