# /collections/raquetas-de-squash-1

Fixes: F-010, F-011, F-006, F-008, F-005. Requiere la plantilla de `_tema-03-colecciones.md`.

Página revisada el 17-12-2026: sin cambios desde la auditoría.

## Antes

- H1: «Colección: Raquetas de squash» (con «Colección:» oculto a la vista).
- Sin caja de respuesta. El texto empieza debajo de la rejilla de productos.
- JSON-LD: solo Organization. Sin fecha visible.

## Después: valores de los metafields

**Título de la colección (H1):** Raquetas de squash

**`custom.respuesta_pregunta`:** ¿Qué raqueta de squash elegir?

**`custom.respuesta`** (53 palabras):

> Mira el peso y el balance. Una raqueta ligera y con balance en cabeza da potencia con poco esfuerzo; una más pesada o con balance neutro da más control. Hoy hay raquetas de squash de Tecnifibre y Head, como la Carboflex 125 y 130 Neo, y la Head Cyber Tour y Cyber Elite.

**`custom.datos_clave`:**

- Marcas disponibles: Tecnifibre y Head.
- Las características de peso, balance y cordaje están en cada ficha.
- Recogida gratis en la tienda de C/ Comte d'Urgell, 109, Barcelona.
- Envío MRW a domicilio en 24-48 h; los pedidos hechos antes de las 16 h salen el mismo día.

**`custom.actualizado`:** 2026-12-17 (poner la fecha real de publicación)

## Resultado arriba de la página

```html
<h1 class="collection__title">Raquetas de squash</h1>
<section id="answer" class="answer-box">
  <h2>¿Qué raqueta de squash elegir?</h2>
  <p>Mira el peso y el balance. Una raqueta ligera y con balance en cabeza da potencia con poco esfuerzo; una más pesada o con balance neutro da más control. Hoy hay raquetas de squash de Tecnifibre y Head, como la Carboflex 125 y 130 Neo, y la Head Cyber Tour y Cyber Elite.</p>
  <ul>
    <li>Marcas disponibles: Tecnifibre y Head.</li>
    <li>Las características de peso, balance y cordaje están en cada ficha.</li>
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

**Lista para revisar y publicar** una vez aplicada la plantilla.
