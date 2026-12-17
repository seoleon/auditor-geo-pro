# Rastreo de Screaming Frog: hallazgos nuevos

Fuentes: dos exportaciones de Screaming Frog del 17-12-2026 (rastreo a las 12:33):

- `internos_todo.csv`: 5.862 URLs, de ellas 915 HTML.
- `enlaces_internos_todo.csv`: 248.499 enlaces, de ellos 199.794 hipervínculos.

Este documento cruza el rastreo con el sitemap (781 URLs) y con lo que ya proponen `citation-audit.md`, `changes/` y `fanout-map.md`. Solo recoge lo que el rastreo añade. Cada hallazgo es `verified`: sale de las exportaciones o de una comprobación en vivo hecha hoy.

## 1. Resumen

| Dato | Valor |
|---|---|
| URLs HTML rastreadas | 915 (884 indexables) |
| Códigos de respuesta en HTML | 913 con 200, 1 con 404 (`/policies/`), 1 sin respuesta (timeout puntual) |
| URLs del sitemap que el rastreador no alcanzó desde enlaces | 35 (más 1 timeout) |
| Enlaces rotos (404) | 914, uno por página: el enlace «Política de cookies» del pie |
| Enlaces contextuales (en el contenido) hacia las colecciones pilar | 0 o 1 por colección, desde `/pages/deportes` o `/pages/productos`; el resto llega desde el menú |
| Imágenes de producto sin texto alternativo | 1.394 imágenes únicas |
| Fichas de producto sin meta description | 321 |
| Títulos con salto de línea y « – MatchBall» | 531 |

Lo que más pesa para la citación en IA:

1. Las colecciones y páginas clave no reciben enlaces desde el contenido, solo desde el menú (F-031).
2. `/pages/servicios` (encordado, reparaciones, raquetas de prueba) solo se enlaza desde una imagen de la home sin texto alternativo (F-030).
3. Hay 35 URLs del sitemap sin ningún enlace interno, entre ellas `/collections/liquidacion` (615 productos) y `/collections/productos-nuevos` (129) (F-032).

## 2. Hallazgos que ya estaban cubiertos

El rastreo confirma estos puntos, que ya tienen fix. No se duplican:

| Dato del rastreo | Fix existente |
|---|---|
| 531 títulos acaban en «\n – MatchBall» (el tema añade el nombre de la tienda) | `_tema-02-marca-y-titulos.md`, cambio 1 (nombre de la tienda a MatchBallShop) |
| 247 H1 con el prefijo «Colección:» | `_tema-03-colecciones.md` |
| 56 títulos duplicados, 32 de ellos en URLs acabadas en «-2» | F-028 (23 pares de productos duplicados) |
| Paginación `?page=N`: 129 páginas con canonical propio y 29 `?page=1` canonicalizadas a la página 1 | Correcto, no requiere cambios |
| `/collections/all` con noindex, enlazada desde «Seguir comprando» | Correcto, no requiere cambios |

## 3. Fixes nuevos

Numeración a continuación de F-028 (`fanout-map.md`).

| ID | Categoría | Hallazgo | Cambio | Esfuerzo | Aprobación |
|---|---|---|---|---|---|
| F-029 | Rastreo | El pie de las 914 páginas tiene enlaces rotos o vacíos (detalle abajo) | Corregir el menú del pie en Tienda online > Navegación | S | No |
| F-030 | Entidad / Rastreo | `/pages/servicios`, `/pages/deportes`, `/pages/marcas` y `/pages/productos` solo tienen un enlace entrante: una imagen del banner de la home con `alt` vacío | Añadir las 4 al menú del pie y poner `alt` descriptivo a las imágenes del banner | S | No |
| F-031 | Extracción / Fan-out | Las colecciones pilar no tienen enlaces desde el contenido (detalle abajo) | Aplicar los enlaces de `sitemap-additions.md` y los textos de `changes/collections-*.md` con enlaces a subcolecciones | M | No |
| F-032 | Rastreo | 35 URLs del sitemap sin ningún enlace interno (lista abajo) | Enlazar las que tienen productos; las vacías siguen F-007 (`changes/_sitio-colecciones-vacias.md`) | M | Sí, para ocultar o redirigir colecciones |
| F-033 | Datos estructurados / Evidencia | 1.394 imágenes únicas de las galerías de producto sin `alt` según el rastreo. En vivo: 1.296 imágenes de 297 productos tienen el `alt` vacío (1.144) o con un nombre interno tipo «media_product-4095» (152) | Aplicar `changes/alt-imagenes-productos.csv` con `changes/alt-imagenes-aplicar.mjs` (Admin API; simulación por defecto). Mejorar a mano el texto de las fichas principales | M | No |
| F-034 | Extracción | 4 enlaces del menú principal apuntan a URLs de filtro por etiqueta, indexables y con canonical propio | Quitar los 4 enlaces del menú y añadir `noindex, follow` a las URLs filtradas por etiqueta | S | Aprobado: quitar del menú y `noindex` |
| F-035 | Extracción | 321 fichas de producto sin meta description | Meta description de respaldo en el tema (`changes/_tema-06-pie-menu-y-enlaces.md`, cambio 7) | S | No |
| F-037 | Evidencia / Extracción | Las 321 fichas sin meta description tienen además la descripción vacía (comprobado en el `.js` de cada una): página sin texto propio | Escribir la descripción de cada una con los datos del fabricante, empezando por las que tienen stock y más visitas [VERIFY: datos de visitas de Analytics o GSC] | L | No |
| F-036 | Rastreo | 104 fichas de producto a 4 clics o más de la home (6 páginas llegan a 6), sobre todo zapatillas junior y de mujer | Se resuelve con F-031 y con los enlaces entre productos relacionados; revisar después de aplicarlo | M | No |

### F-029: enlaces del pie

| Texto del enlace | Destino actual | Problema | Destino correcto |
|---|---|---|---|
| Política de cookies | `/policies/` | 404 (comprobado en vivo hoy) | Página de cookies [VERIFY: si no existe, crearla en Páginas] |
| Trabaja con nosotros | La propia página (`href` vacío) | Enlace vacío | Página nueva o quitar el enlace |
| Métodos de pago | La propia página | Enlace vacío | Sección de pago de `/policies/terms-of-service` o página nueva |
| Preferencias de cookies | La propia página | Enlace vacío en el HTML | Si abre el banner de cookies, cambiarlo por un `<button>` en el tema; si no, enlazar la página de cookies |
| Aviso legal | `/policies/privacy-policy` | Apunta a la política de privacidad | Página de aviso legal [VERIFY: texto legal de la empresa] |
| Nuestro compromiso | `/policies/privacy-policy` | Mismo destino que «Política de privacidad» | Quitar el enlace o crear la página |
| e-mpact.es | `http://e-mpact.es/` | Redirección 301 | El destino final de la redirección [VERIFY: no se pudo comprobar desde aquí] |

«Política de privacidad» y «Contacto» aparecen dos veces en cada pie. Basta con una.

### F-031: enlaces entrantes a páginas clave

Dato: fuentes únicas por posición del enlace. El «Contenido» solo cuenta el enlace «Ir directamente al contenido», que es un salto interno de la página y no aporta nada.

| Página | Fuentes únicas | Desde el menú | Desde el contenido |
|---|---|---|---|
| `/collections/palas-de-padel` | 914 | 914 | 0 |
| `/collections/padel-1` | 914 | 914 (ancla «Ver más») | 1 (`/pages/deportes`) |
| `/collections/raquetas-de-tenis-2` | 914 | 914 | 1 (`/pages/productos`) |
| `/collections/pickleball` | 914 | 914 | 1 (`/pages/deportes`) |
| `/collections/accesorios-de-padel` | 914 | 914 | 0 |
| `/pages/servicios` | 2 | 0 | 1 (imagen sin `alt`) |
| `/pages/about-us` | 914 | 0 (pie) | 1 («Descubre más») |
| `/blogs/blog-machball` | 914 | 914 | 0, y el blog no tiene entradas |

El menú enlaza la colección pilar de pádel con el ancla «Ver más» en las 914 páginas: hay que cambiarla por «Pádel». Cuando todos los enlaces vienen del mismo menú, el texto ancla es siempre el mismo y no explica a qué responde la página. Las 5 guías del paso 3 y los enlaces de `sitemap-additions.md` son la primera fuente de enlaces contextuales del sitio.

### F-032: URLs del sitemap sin enlaces internos

Recuento de productos con `/collections/<h>/products.json`, comprobado en vivo hoy.

| Con productos (enlazar) | Productos |
|---|---|
| `/collections/liquidacion` | 615 (625 de los 626 productos del catálogo llevan la etiqueta «Liquidacion»). Aprobado: fusionar en outlet |
| `/collections/productos-nuevos` | 129 |
| `/collections/ropa-tenis` | 94 |
| `/collections/ropa-de-tenis-mujer` | 68 |
| `/collections/ropa-de-tenis-hombre` | 54 |
| `/collections/black-friday` | 9 |
| `/collections/raqueteros-de-tenis-head` | 5 |
| `/collections/raqueteros-de-tenis-babolat`, `/collections/raqueteros-de-tenis-wilson`, `/collections/raquetas-de-tenis-black-friday` | 4 cada una |
| `/collections/mas-vendidos` | 3 |
| `/collections/squash-black-friday`, `/collections/zapatillas-black-friday` | 2 cada una |
| `/collections/raqueteros-de-tenis-black-friday` | 1 |
| 4 productos de natación Speedo y `/products/pelotas-joola-match-3-estrellas` | Disponibles, sin colección enlazada |

**Vacías, con 0 productos.** No se enlazan. Su destino está decidido en F-007 (`changes/_sitio-colecciones-vacias.md`):

- `blog`, `clubs`, `cordajes-tenis-wilson`, `pelotas-de-padel-adidas`, `raquetas-de-tenis-prince`, `ropa-de-tenis-ninos`
- `mochilas-y-bolsas-de-tenis-dunlop`, `mochilas-y-bolsas-de-tenis-solinco`, `mochilas-y-bolsas-de-tenis-volkl`
- `palas-de-padel-black-friday`, `paleteros-de-padel-black-friday`
- `raqueteros-de-tenis-dunlop`, `raqueteros-de-tenis-solinco`, `raqueteros-de-tenis-tecnifibre`, `raqueteros-de-tenis-volkl`

**Otras:**

- `/blogs/news`: blog vacío.
- `/agents.md`: archivo de Shopify; no se toca.

`/products/short-de-padel-babolat-lebron-azul` no cuenta: está enlazado desde `/collections/ropa-de-padel?page=3`. El rastreador no obtuvo respuesta, pero hoy responde 200.

Nota sobre el paso 3: `ropa-tenis`, `ropa-de-tenis-mujer` y `ropa-de-tenis-hombre` no están enlazadas. Revisar si se solapan con `/collections/ropa` antes de enlazarlas, para no crear otra pareja que compita por la misma consulta.

### F-034: enlaces del menú a filtros por etiqueta

| URL de filtro (en el menú de las 914 páginas) | Texto del menú | Colección de marca que existe |
|---|---|---|
| `/collections/palas-de-padel/pala-padel-tecnifibre` | Palas de Padel Tecnifibre | No existe `palas-de-padel-tecnifibre` |
| `/collections/paleteros-y-mochilas-de-padel/paletero-padel-tecnifibre` | Paleteros y Mochilas de Padel Tecnifibre | No existe |
| `/collections/zapatillas-de-padel-1/zapatilla-padel-lacoste` | Zapatillas de Padel Lacoste | No existe |
| `/collections/zapatillas-de-tenis-1/zapatilla-tenis-lacoste` | Zapatillas Tenis Lacoste | No existe |

Estas URLs son indexables, tienen canonical propio y no están en el sitemap. Muestran el título, la meta description y el texto de la colección madre, más « – tagged "…"». Son casi duplicados de la colección madre.

Hay dos opciones, y las dos necesitan aprobación:

- **(a)** Crear colecciones de marca (por ejemplo `palas-de-padel-tecnifibre`), como ya existen para otras marcas, y cambiar el menú.
- **(b)** Mantener los filtros y añadir `noindex` en el tema cuando `current_tags` no esté vacío.

**Decisión del 17-12-2026: la (b).** Detrás de los filtros solo hay 0, 1 o 2 productos (las «palas Tecnifibre» son las 2 Lacoste). Una colección de marca sería una página pobre. Los pasos están en `changes/_tema-06-pie-menu-y-enlaces.md`, cambio 8.

## 4. Archivos de cambios

| Fix | Archivo |
|---|---|
| F-029, F-030, F-031, F-032 (parte sin aprobación), F-035, F-036 | `changes/_tema-06-pie-menu-y-enlaces.md` |
| F-033 | `changes/alt-imagenes-productos.csv` y `changes/alt-imagenes-aplicar.mjs` |
| F-032 (liquidación, aprobado el 17-12-2026) | `changes/_sitio-fusion-liquidacion-outlet.md` |
| F-032 (Black Friday), F-007 | `changes/_sitio-colecciones-vacias.md` |
| F-034 (aprobado el 17-12-2026) | `changes/_tema-06-pie-menu-y-enlaces.md`, cambio 8 |
| F-037 | Trabajo de contenido; sin archivo de cambios |

## 5. Efecto en el paso 3

- **Enlaces de las guías:** en `sitemap-additions.md`, `/pages/servicios` aparece como origen de un enlace a la guía de raquetas. Hoy esa página está casi aislada, así que el enlace pesa poco hasta que se aplique F-030.
- **Puntuaciones:** las guías no cambian. Sí cambia la parte de rastreo de las colecciones pilar: hoy se llega a ellas, pero solo desde el menú.

## 6. Notas de verificación

**Comprobado directamente:**

- Las dos exportaciones, analizadas enteras con Python.
- El sitemap (5 sub-sitemaps descargados en el paso 1).
- En vivo, hoy:
  - Códigos de respuesta de `/policies/` (404) y del short Babolat (200).
  - Canonicals de 2 URLs de filtro.
  - Recuento de productos de las 29 colecciones huérfanas.
  - Disponibilidad de los 5 productos huérfanos.

**No comprobado:**

- Si existen páginas de cookies o de aviso legal con otra URL (no aparecen en el rastreo).
- Si el pie se gestiona desde un menú o está escrito en el código del tema.

**Del rastreo, no del sitio:** la profundidad (nivel de clics) es la que calcula Screaming Frog desde la home. La exportación incluye 10.125 enlaces de imagen y 28.193 de JavaScript que no se analizan aquí, salvo para el texto alternativo.

No se ha cambiado nada en el sitio.
