# /collections/raquetas-de-tenis-2

Fixes: F-010, F-011, F-006, F-008, F-005, F-015. Requiere la plantilla de `_tema-03-colecciones.md`.

Página revisada el 17-12-2026: sin cambios desde la auditoría.

## Antes

- H1: «Colección: Raquetas de tenis» (con «Colección:» oculto a la vista).
- Sin caja de respuesta. El texto empieza debajo de la rejilla de productos.
- JSON-LD: solo Organization. Sin fecha visible.

## Después: valores de los metafields

**Título de la colección (H1):** Raquetas de tenis

**`custom.respuesta_pregunta`:** ¿Qué raqueta de tenis comprar?

**`custom.respuesta`** (52 palabras):

> Fíjate en tres datos: tamaño de cabeza, peso y patrón de cordaje. Una cabeza de 645 cm² (100 in²) o más perdona los golpes descentrados. Por debajo de 285 g sin cordaje la raqueta es más fácil de mover. El patrón 16x19 da más efecto que el 18x20, que da más control.

**`custom.datos_clave`:**

- Marcas disponibles: Head, Babolat, Wilson, Tecnifibre y Dunlop.
- Encordado en 24 horas en nuestro taller, con servicio exprés.
- Raquetas de prueba para probar antes de comprar.
- Envío MRW a domicilio en 24-48 h; los pedidos hechos antes de las 16 h salen el mismo día.

**`custom.actualizado`:** 2026-12-17 (poner la fecha real de publicación)

## Tabla comparativa (`custom.tabla`)

Datos copiados de las fichas de producto disponibles el 17-12-2026 («–» = la ficha no da el dato). Pegar como tabla HTML en el metafield o en la descripción. Revisar cuando cambie el stock.

| Raqueta | Cabeza | Peso | Patrón | Nivel |
|---|---|---|---|---|
| [Raqueta de Tenis HEAD Boom MP L Alternate 2026](/products/raqueta-de-tenis-head-boom-mp-l-alternate-2026) | 645 cm² / 100 in² | 275 g | 16 x 19 | – |
| [Raqueta de Tenis Babolat Evo Aero Lite Gen2 Pink](/products/raqueta-de-tenis-babolat-evo-aero-lite-gen2-pink) | 660 cm² | – | 16x18 | – |
| [Raqueta de Tenis Babolat Evo Aero Lite Gen2](/products/raqueta-de-tenis-babolat-evo-aero-lite-gen2) | 660 cm² | – | 16x18 | Intermedio |
| [Raqueta de Tenis Babolat Evo Aero Gen2](/products/raqueta-de-tenis-babolat-evo-aero-gen2) | 660 cm² | – | 16x18 | Intermedio |
| [Raqueta Tenis Babolat Pure Aero S Lite Gen9](/products/raqueta-tenis-babolat-pure-aero-s-lite-gen9) | 645 cm² (aprox.) | – | 16x19 | – |
| [Raqueta Tenis Hombre Babolat Pure Aero 98 Gen9](/products/raqueta-tenis-hombre-babolat-pure-aero-98-gen9) | 630 cm² | – | 16x20 | – |
| [Raqueta de Tenis Wilson Pro Staff Team Classic 2026](/products/raqueta-de-tenis-wilson-pro-staff-team-classic-2026) | 645 cm² / 100 in² | 280 g | 16x19 | – |
| [Raqueta de Tenis HEAD Speed MP UL 2026](/products/raqueta-de-tenis-head-speed-mp-ul-2026) | 645 cm² / 100 in² | 265 g | 16x19 | – |
| [Raqueta de Tenis HEAD Speed Tour 2026](/products/raqueta-de-tenis-head-speed-tour-2026) | 626 cm² / 97 in² | 305 g | 16x19 | – |
| [Raqueta de Tenis Wilson Pro Staff 97 Classic 2026](/products/raqueta-de-tenis-wilson-pro-staff-97-classic-2026) | 97 in² | 315 g | – | – |
| [Raqueta de Tenis Wilson Burn 100ULS V6 Orange](/products/raqueta-de-tenis-wilson-burn-100uls-v6-orange) | 100 in² / 645 cm² | – | 18x16 | – |
| [Raqueta de Tenis Wilson Blade Feel 100 Verde](/products/raqueta-de-tenis-wilson-blade-feel-100-verde) | 100 in² / 645 cm² | – | 16x19 | – |
| [Raqueta de Tenis HEAD IG Challenge MP Rojo/Negro](/products/raqueta-de-tenis-head-ig-challenge-mp-rojo-negro) | 645 cm² / 100 in² | – | 16/19 | – |
| [Raqueta de Tenis HEAD IG Challenge TEAM L](/products/raqueta-de-tenis-head-ig-challenge-team-l) | 690 cm² / 107 in² | – | 16/19 | – |
| [Babolat Pure Strike 100 Gen4 Raqueta de Tenis](/products/babolat-pure-strike-100-gen4-raqueta-de-tenis) | 645 cm² | 300 g (sin encordar) | 16x19 | Avanzado |
| [Babolat Pure Strike Team Gen4 Raqueta de Tenis](/products/babolat-pure-strike-team-gen4-raqueta-de-tenis) | 645 cm² | 285 g (sin encordar) | 16x19 | Avanzado |
| [Raqueta de Tenis Head Speed Pro Legend 2025](/products/raqueta-de-tenis-head-speed-pro-legend-2025) | 645 cm² / 100 in² | – | 18x20 | – |
| [RAQUETA HEAD BOOM PRO 310 gr 2022](/products/raqueta-head-boom-pro-310-gr-2022-872) | 98 in² (632 cm²) | – | 16×19 | – |

## Subtítulos de la descripción larga

Se cambian los H2 a la pregunta que haría un comprador y la primera frase pasa a responderla. El resto del texto no se toca.

| H2 actual | H2 nuevo | Primera frase actual | Primera frase nueva |
|---|---|---|---|
| Las mejores marcas, un solo destino: MatchBallShop | ¿Qué marcas de raquetas de tenis hay en MatchBallShop? | Explora nuestra colección dividida por marcas líderes del tenis mundial: | En MatchBallShop hay raquetas de Head, Babolat, Wilson, Tecnifibre y Dunlop. [Quitar las líneas de Yonex y Prince mientras no tengan stock] |

## Resultado arriba de la página

```html
<h1 class="collection__title">Raquetas de tenis</h1>
<section id="answer" class="answer-box">
  <h2>¿Qué raqueta de tenis comprar?</h2>
  <p>Fíjate en tres datos: tamaño de cabeza, peso y patrón de cordaje. Una cabeza de 645 cm² (100 in²) o más perdona los golpes descentrados. Por debajo de 285 g sin cordaje la raqueta es más fácil de mover. El patrón 16x19 da más efecto que el 18x20, que da más control.</p>
  <ul>
    <li>Marcas disponibles: Head, Babolat, Wilson, Tecnifibre y Dunlop.</li>
    <li>Encordado en 24 horas en nuestro taller, con servicio exprés.</li>
    <li>Raquetas de prueba para probar antes de comprar.</li>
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
| Después | 66 | 20 | 8 | 9 | 11 | 7 | 8 | 3 |

El rastreo se queda en 8 hasta que se resuelvan Bing e IndexNow (F-020, F-021). El H1 sigue siendo el nombre de la categoría y no una pregunta, porque es una página de venta.

**Lista para revisar y publicar** una vez aplicada la plantilla.
