# /collections/raquetas-de-tenis-junior

Fixes: F-010, F-011, F-006, F-008, F-005. Requiere la plantilla de `_tema-03-colecciones.md`.

Página revisada el 17-12-2026: sin cambios desde la auditoría.

## Antes

- H1: «Colección: Raquetas de tenis junior» (con «Colección:» oculto a la vista).
- Sin caja de respuesta. El texto empieza debajo de la rejilla de productos.
- JSON-LD: solo Organization. Sin fecha visible.

## Después: valores de los metafields

**Título de la colección (H1):** Raquetas de tenis junior

**`custom.respuesta_pregunta`:** ¿Qué raqueta de tenis necesita mi hijo o mi hija?

**`custom.respuesta`** (56 palabras):

> Elige la talla por la estatura del niño, no solo por la edad. Las raquetas de 17 a 21 pulgadas son para iniciación; las de 23 y 24, para jugadores en crecimiento; las de 25 y 26, para precompetición y competición infantil. Las pequeñas suelen ser de aluminio y las de 25 y 26, de grafito.

**`custom.datos_clave`:**

- Tallas de 17 a 26 pulgadas.
- Marcas disponibles: Head, Babolat, Wilson y Tecnifibre.
- Guía completa de tallas y materiales más abajo.
- Envío MRW a domicilio en 24-48 h; los pedidos hechos antes de las 16 h salen el mismo día.

**`custom.actualizado`:** 2026-12-17 (poner la fecha real de publicación)

## Nota sobre FAQPage

La página tiene dos preguntas con respuesta visible («¿Qué raqueta de tenis necesita mi hijo o mi hija?» y «¿Cómo saber qué raqueta necesita mi hij@?»). La regla pide la principal más 3 relacionadas, así que no se añade FAQPage hasta que el paso 3 añada al menos dos más. Corregir «hij@» por «hijo o hija».

## Resultado arriba de la página

```html
<h1 class="collection__title">Raquetas de tenis junior</h1>
<section id="answer" class="answer-box">
  <h2>¿Qué raqueta de tenis necesita mi hijo o mi hija?</h2>
  <p>Elige la talla por la estatura del niño, no solo por la edad. Las raquetas de 17 a 21 pulgadas son para iniciación; las de 23 y 24, para jugadores en crecimiento; las de 25 y 26, para precompetición y competición infantil. Las pequeñas suelen ser de aluminio y las de 25 y 26, de grafito.</p>
  <ul>
    <li>Tallas de 17 a 26 pulgadas.</li>
    <li>Marcas disponibles: Head, Babolat, Wilson y Tecnifibre.</li>
    <li>Guía completa de tallas y materiales más abajo.</li>
    <li>Envío MRW a domicilio en 24-48 h; los pedidos hechos antes de las 16 h salen el mismo día.</li>
  </ul>
  <p>Actualizado: <time datetime="2026-12-17">17/12/2026</time></p>
</section>
<!-- filtros y rejilla de productos -->
```

## Puntuación

| | Total | Extracción | Evidencia | Entidad | Datos estr. | Frescura | Rastreo | Fan-out |
|---|---|---|---|---|---|---|---|---|
| Antes | 36 | 10 | 6 | 5 | 2 | 2 | 8 | 3 |
| Después | 62 | 16 | 7 | 9 | 11 | 7 | 8 | 4 |

El rastreo se queda en 8 hasta que se resuelvan Bing e IndexNow (F-020, F-021). El H1 sigue siendo el nombre de la categoría y no una pregunta, porque es una página de venta.

**Lista para revisar y publicar** una vez aplicada la plantilla.
