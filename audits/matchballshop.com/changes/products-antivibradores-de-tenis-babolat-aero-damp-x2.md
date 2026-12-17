# /products/antivibradores-de-tenis-babolat-aero-damp-x2

Fixes: F-009, F-004, F-005, F-006, F-008. Requiere `_tema-04-fichas-producto.md`.

Página revisada el 17-12-2026: sin cambios desde la auditoría.

## Antes

- Sin caja de respuesta. El bloque de preguntas es el genérico de tienda («¿Es seguro comprar en esta página?», etc.) con marcadores sin rellenar.
- JSON-LD: Product + Offer (válido), Organization con `sameAs` vacíos. Sin BreadcrumbList ni FAQPage. Sin fecha.

## Después: valores de los metafields

**`custom.resumen_pregunta`:** ¿Qué es el Babolat Aero Damp x2?

**`custom.resumen`** (51 palabras):

> El Babolat Aero Damp x2 es un pack de 2 antivibradores de silicona absorbente para raqueta de tenis. Se coloca en el cordaje y reduce la vibración que llega al brazo en cada golpe, con una sensación más suave. Es compatible con cualquier raqueta de tenis y se instala en segundos.

**`custom.datos_clave`:**

- Pack de 2 unidades.
- Material: silicona absorbente.
- Compatibilidad universal con raquetas de tenis.
- Instalación rápida.

**`custom.faq`** (JSON; cada pregunta se responde en la página y alimenta el FAQPage):

```json
[
 {
  "q": "¿Cuántos antivibradores trae el pack?",
  "a": "Dos unidades."
 },
 {
  "q": "¿Sirve el Babolat Aero Damp para cualquier raqueta?",
  "a": "Sí, la ficha indica compatibilidad universal con raquetas de tenis."
 },
 {
  "q": "¿De qué material es el Babolat Aero Damp?",
  "a": "De silicona absorbente."
 }
]
```

**`custom.actualizado`:** 2026-12-17 (poner la fecha real de publicación)

## Resultado debajo del título y el precio

```html
<section id="answer" class="answer-box">
  <h2>¿Qué es el Babolat Aero Damp x2?</h2>
  <p>El Babolat Aero Damp x2 es un pack de 2 antivibradores de silicona absorbente para raqueta de tenis. Se coloca en el cordaje y reduce la vibración que llega al brazo en cada golpe, con una sensación más suave. Es compatible con cualquier raqueta de tenis y se instala en segundos.</p>
  <ul>
    <li>Pack de 2 unidades.</li>
    <li>Material: silicona absorbente.</li>
    <li>Compatibilidad universal con raquetas de tenis.</li>
    <li>Instalación rápida.</li>
  </ul>
  <p>Actualizado: <time datetime="2026-12-17">17/12/2026</time></p>
</section>
<!-- descripción actual -->
<section class="product-faq">
  <h2>Preguntas sobre Antivibradores Babolat Aero Damp x2</h2>
  <h3>¿Cuántos antivibradores trae el pack?</h3>
  <p>Dos unidades.</p>
  <h3>¿Sirve el Babolat Aero Damp para cualquier raqueta?</h3>
  <p>Sí, la ficha indica compatibilidad universal con raquetas de tenis.</p>
  <h3>¿De qué material es el Babolat Aero Damp?</h3>
  <p>De silicona absorbente.</p>
</section>
```

## Puntuación

| | Total | Extracción | Evidencia | Entidad | Datos estr. | Frescura | Rastreo | Fan-out |
|---|---|---|---|---|---|---|---|---|
| Antes | 41 | 9 | 6 | 6 | 9 | 2 | 8 | 1 |
| Después | 67 | 19 | 7 | 9 | 14 | 7 | 8 | 3 |

La extracción no llega a 25 porque el H1 sigue siendo el nombre del producto: es el término que se busca y no se cambia. El rastreo se queda en 8 hasta resolver Bing e IndexNow.

**Lista para revisar y publicar** una vez aplicada la plantilla.
