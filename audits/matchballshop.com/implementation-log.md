# Registro de implementación: matchballshop.com

Fecha: 17-12-2026. Skill: `ai-citation-implement` (paso 2 de 3). Entrada: `citation-audit.md`. Marca fija: **MatchBallShop** (decisión del cliente).

No hay acceso al tema ni al admin de Shopify, así que cada cambio está escrito en `changes/` para revisar y pegar. **No se ha publicado, desplegado ni enviado nada a la tienda.** Las 50 páginas se volvieron a descargar antes de empezar y no habían cambiado desde la auditoría.

## Resumen

- Media de las 50 páginas: **27.7 antes, 50.5 después** de aplicar todos los cambios.
- Bandas después: 19 fixable (60-79) y 31 rework (<60). Ninguna llega a 80.
- Lo que impide llegar a 80: el rastreo se queda en 8/10 hasta resolver Bing e IndexNow; las colecciones y fichas conservan el H1 con el nombre de la categoría o del producto; y faltan datos que solo tiene el cliente (marcadores [VERIFY]).
- Las 10 colecciones vacías no se tocan más allá de la plantilla hasta que el cliente decida qué hacer con ellas (F-007).

## 1. Estado de cada fix

«done» significa que el cambio está escrito y listo para revisar; no que esté publicado.

| Fix | URL(s) | Estado | Archivo | Nota |
|---|---|---|---|---|
| F-003 | Todo el sitio | done | `_tema-01-empresa-schema-y-pie.md` | SportingGoodsStore con dirección, teléfono, horario y fundación; `sameAs` con Instagram. Bloque de contacto visible en el pie, para que el schema solo declare datos que se ven. © del pie automático. |
| F-010 | 18 colecciones con productos | done | `_tema-03-colecciones.md` + `collections-*.md` | H1 sin «Colección:», caja de respuesta con `id="answer"` (40-60 palabras) y datos clave en metafields. |
| F-005 | Todo el sitio | done | `_tema-02-marca-y-titulos.md` | Nombre de la tienda, nombre del blog y 50 títulos SEO. |
| F-008 | Todo el sitio | done | `_tema-03`, `_tema-04`, `_tema-05` | Fecha visible «Actualizado» y `dateModified` desde un metafield de fecha. |
| F-006 | Productos y colecciones | done | `_tema-03`, `_tema-04` | BreadcrumbList en JSON-LD. |
| F-007 | 59 colecciones vacías en todo el sitio (10 en el alcance) | approved, pending apply | `_sitio-colecciones-vacias.md` | Aprobado el 17-12-2026: 28 de consumibles se quedan con `noindex` hasta tener stock; 34 se retiran con 301 (frontenis, beach tennis, marcas sin stock, Black Friday); 1 se arregla con una etiqueta. 40 enlaces fuera del menú. |
| F-011 | 18 colecciones con productos | done | `_tema-03-colecciones.md` | CollectionPage + ItemList + speakable. |
| F-009 | 12 fichas auditadas | done | `_tema-04-fichas-producto.md` + `products-*.md` | Resumen, datos clave y 3 preguntas del producto por ficha, con FAQPage. El resto del catálogo (~615 fichas) sigue pendiente. |
| F-015 | palas-de-padel, raquetas-de-tenis-2, zapatillas de tenis y de pádel | done | `collections-*.md` | Tablas hechas con los datos de las fichas disponibles el 17-12-2026. Se desfasarán con el stock: ver nota en `_tema-03`. |
| F-004 | Todas las fichas | done | `_tema-04-fichas-producto.md` | Textos nuevos sin marcadores sin rellenar; 30 días de devolución y 24-48 h de envío, como en las políticas. |
| F-001 | / | done | `home.md` | H1, caja de respuesta y datos clave. |
| F-002 | /pages/contacto | done | `pages-contacto.md` | Dirección, teléfonos, email y horario visibles. |
| F-016 | /pages/marcas, /pages/deportes, /pages/productos | done | `pages-*.md` | H1 y párrafo de 40-60 palabras con lo que hay hoy en el catálogo. |
| F-016 | /blogs/blog-machball | needs approval | `blogs-blog-machball.md` | Quitar del menú hasta que tenga artículos. |
| F-012 | /pages/about-us, /collections/zapatillas-de-tenis-1 | done | `pages-about-us.md`, `collections-zapatillas-de-tenis-1.md` | «28 años» cambiado por «desde 1997». |
| F-013 | /pages/nuestros-clientes | done | `pages-nuestros-clientes.md` | Corregidas 2 direcciones con datos del propio sitio; 4 quedan en [VERIFY]. Errata corregida. |
| F-014 | /, /products/pala-padel-head-coello-pro-2026 | done | `_tema-02`, `products-pala-padel-head-coello-pro-2026.md` | Quitado «Nº1 en Deportes de Raqueta». «Número uno del mundo» pendiente de fuente. |
| F-017 | 2 fichas + duplicado de H2 en todas | done | `_tema-04`, `products-*.md` | |
| F-018 | 9 páginas sin meta descripción | done | `home.md`, `pages-*.md`, `blogs-blog-machball.md` | |
| F-019 | /llms.txt | needs approval | `llms-propuesto.txt`, `_sitio-rastreo-y-catalogo.md` | Contenido listo. Actualizado el 17-12-2026 con las 7 guías, las FAQ de 3 colecciones y las colecciones nuevas. Falta comprobar si Shopify deja editarlo. |
| F-020 | Bing Webmaster Tools | blocked | `_sitio-rastreo-y-catalogo.md` | Necesita la cuenta de Microsoft del cliente. Pasos escritos. |
| F-021 | IndexNow | blocked | `indexnow/` | Clave, archivo y script listos y probados en modo prueba. Shopify no sirve archivos en la raíz: hace falta app o proxy. No se ha enviado nada. |
| F-022 | /robots.txt | needs approval | `_sitio-rastreo-y-catalogo.md` | Sin cambios: se aplica la recomendación de dejar entrar a los bots de entrenamiento hasta que el cliente decida. |
| F-023 | 3 pares | needs approval | `_sitio-rastreo-y-catalogo.md` | Nada fusionado ni redirigido. |
| Extra | Servicios y Clubs | done | `pages-servicios.md`, `pages-clubs.md` | Caja de respuesta; en servicios, preguntas como H2 con FAQPage (principal más 3). No estaban en la lista de fixes de la auditoría, pero son la misma corrección de extracción. |
| F-024 | /collections/raquetas-de-tenis-junior | done | `collections-raquetas-de-tenis-junior.md`, `_tema-03` paso 7 | Tabla de talla por estatura (HEAD) con los modelos en stock y 4 preguntas en `custom.faq`. Con la caja de respuesta llega a principal más 3: ya lleva FAQPage. Añadido el 17-12-2026. |
| F-025 | /collections/zapatillas-de-padel-1 | done | `collections-zapatillas-de-padel-1.md` | 3 preguntas en `custom.faq` (absorbe G5). Antes hay que sacar de la colección las zapatillas de tierra batida de tenis. |
| F-026 | /collections/zapatillas-de-tenis-1 | done | `collections-zapatillas-de-tenis-1.md` | 3 preguntas en `custom.faq`: pista interior, duración, tenis y pádel. |
| F-027 | /pages/servicios | blocked | `pages-servicios.md` | H2 y tabla de precios escritas, con las celdas en `[VERIFY]`. Enlace a G6. Falta el precio de cada servicio. |
| Extra | Plantilla de colección | done | `_tema-03-colecciones.md`, paso 7 | Metafield `custom.faq` y snippet `collection-faq.liquid`. FAQPage solo si hay 3 preguntas o más y caja de respuesta. |
| Extra | 177 fichas de producto | done | `metafields-productos.csv`, `metafields-aplicar.mjs`, `metafields-productos.md` | Resumen y datos clave sacados solo de la descripción de cada ficha. 437 productos sin datos técnicos quedan fuera. Script probado en simulación; no se ha ejecutado contra la tienda. |

### Fixes que se han ajustado al aplicarlos

- **F-010 (H1 en forma de pregunta):** en colecciones y fichas se mantiene el H1 con el nombre de la categoría o del producto. Es una página de venta y el H1 es el término que se busca; la pregunta va en el H2 de la caja de respuesta. Cuesta 5 puntos de extracción por página.
- **F-005 (nombre de marca):** en la línea de tiempo de /pages/about-us se mantiene «Match Ball» en los hitos de 1997 y 1998, porque era el nombre de la tienda entonces. La caja de respuesta lo explica una vez.
- **FAQPage en raquetas junior:** en el paso 2 no se añadió porque tenía 2 preguntas a la vista. Con F-024 tiene 4 y ya lleva FAQPage.

## 2. Puntuación antes y después

| URL | Antes | Después | Banda después | Archivo |
|---|---|---|---|---|
| /products/raqueta-squash-tecnifibre-carboflex-neo-125 | 44 | 70 | fixable | `products-raqueta-squash-tecnifibre-carboflex-neo-125.md` |
| /collections/palas-de-padel | 31 | 69 | fixable | `collections-palas-de-padel.md` |
| /collections/zapatillas-de-tenis-1 | 30 | 76 (69 sin F-026) | fixable | `collections-zapatillas-de-tenis-1.md` |
| /collections/zapatillas-de-padel-1 | 31 | 76 (69 sin F-025) | fixable | `collections-zapatillas-de-padel-1.md` |
| /products/pala-padel-head-coello-pro-2026 | 43 | 69 | fixable | `products-pala-padel-head-coello-pro-2026.md` |
| /products/pala-padel-lacoste-l-max | 43 | 69 | fixable | `products-pala-padel-lacoste-l-max.md` |
| /products/raqueta-de-tenis-wilson-blade-26-v10 | 43 | 69 | fixable | `products-raqueta-de-tenis-wilson-blade-26-v10.md` |
| /products/raquetero-babolat-pure-drive-rh12-1899 | 42 | 69 | fixable | `products-raquetero-babolat-pure-drive-rh12-1899.md` |
| /products/pala-de-padel-wilson-optix-v2-lite-white | 42 | 68 | fixable | `products-pala-de-padel-wilson-optix-v2-lite-white.md` |
| /products/camiseta-deportiva-lacoste-ultra-dry-negra-con-estampado-de-cocodrilo | 42 | 68 | fixable | `products-camiseta-deportiva-lacoste-ultra-dry-negra-con-estampado-de-cocodrilo.md` |
| /products/pala-de-padel-bullpadel-vertex-03-advance | 42 | 67 | fixable | `products-pala-de-padel-bullpadel-vertex-03-advance.md` |
| /products/raqueta-tenis-mujer-tecnifibre-tempo-team-270g-grip-2 | 42 | 67 | fixable | `products-raqueta-tenis-mujer-tecnifibre-tempo-team-270g-grip-2.md` |
| /products/mochila-wilson-super-tour-roja-2025-1887 | 41 | 67 | fixable | `products-mochila-wilson-super-tour-roja-2025-1887.md` |
| /products/antivibradores-de-tenis-babolat-aero-damp-x2 | 41 | 67 | fixable | `products-antivibradores-de-tenis-babolat-aero-damp-x2.md` |
| /collections/raquetas-de-tenis-2 | 26 | 66 | fixable | `collections-raquetas-de-tenis-2.md` |
| /products/pala-de-padel-wilson-endure-pro-v1-2-2026 | 41 | 66 | fixable | `products-pala-de-padel-wilson-endure-pro-v1-2-2026.md` |
| /pages/servicios | 28 | 65 (71 con los precios de F-027) | fixable | `pages-servicios.md` |
| /pages/about-us | 38 | 64 | fixable | `pages-about-us.md` |
| /collections/raquetas-de-tenis-junior | 36 | 76 (62 sin F-024) | fixable | `collections-raquetas-de-tenis-junior.md` |
| /pages/clubs | 38 | 58 | rework | `pages-clubs.md` |
| /collections/tenis | 26 | 56 | rework | `collections-tenis.md` |
| /collections/padel-1 | 26 | 56 | rework | `collections-padel-1.md` |
| /collections/squash-1 | 26 | 56 | rework | `collections-squash-1.md` |
| /collections/pickleball | 26 | 56 | rework | `collections-pickleball.md` |
| /collections/racketball | 26 | 56 | rework | `collections-racketball.md` |
| /collections/raquetas-de-squash-1 | 26 | 56 | rework | `collections-raquetas-de-squash-1.md` |
| /collections/raqueteros-de-tenis | 26 | 56 | rework | `collections-raqueteros-de-tenis.md` |
| /collections/paleteros-y-mochilas-de-padel | 26 | 56 | rework | `collections-paleteros-y-mochilas-de-padel.md` |
| /collections/ropa-de-padel | 26 | 56 | rework | `collections-ropa-de-padel.md` |
| /collections/accesorios-tenis | 26 | 56 | rework | `collections-accesorios-tenis.md` |
| /collections/accesorios-de-padel | 26 | 56 | rework | `collections-accesorios-de-padel.md` |
| /collections/accesorios-de-squash | 26 | 56 | rework | `collections-accesorios-de-squash.md` |
| / | 24 | 55 | rework | `home.md` |
| /pages/contacto | 15 | 55 | rework | `pages-contacto.md` |
| /collections/outlet | 25 | 55 | rework | `collections-outlet.md` |
| /pages/nuestros-clientes | 24 | 34 | rework | `pages-nuestros-clientes.md` |
| /pages/marcas | 13 | 33 | rework | `pages-marcas.md` |
| /pages/deportes | 13 | 33 | rework | `pages-deportes.md` |
| /pages/productos | 13 | 33 | rework | `pages-productos.md` |
| /collections/zapatillas-de-squash-1 | 21 | 24 | rework | `(solo plantilla, F-007)` |
| /collections/frontenis | 17 | 20 | rework | `(solo plantilla, F-007)` |
| /collections/beach-tennis | 17 | 20 | rework | `(solo plantilla, F-007)` |
| /collections/pelotas-de-tenis | 17 | 20 | rework | `(solo plantilla, F-007)` |
| /collections/pelotas-de-padel | 17 | 20 | rework | `(solo plantilla, F-007)` |
| /collections/pelotas-de-squash | 17 | 20 | rework | `(solo plantilla, F-007)` |
| /collections/cordajes-1 | 17 | 20 | rework | `(solo plantilla, F-007)` |
| /collections/cordajes-de-squash | 17 | 20 | rework | `(solo plantilla, F-007)` |
| /collections/raquetas-de-frontenis | 17 | 20 | rework | `(solo plantilla, F-007)` |
| /collections/palas-de-beach-tennis | 17 | 20 | rework | `(solo plantilla, F-007)` |
| /blogs/blog-machball | 10 | 14 | rework | `blogs-blog-machball.md` |

Las colecciones vacías solo suben por los cambios de plantilla que afectan a todo el sitio (marca y schema de la empresa).

## 3. Marcadores [VERIFY] abiertos

Una página con marcadores abiertos **no está lista para publicar**.

| Archivo | Lo que hace falta |
|---|---|
| `changes/_sitio-rastreo-y-catalogo.md` | condición de la colección en el admin |
| `changes/_sitio-rastreo-y-catalogo.md` | si Shopify permite editar o ampliar `/llms.txt` desde el admin o el tema. |
| `changes/_sitio-rastreo-y-catalogo.md` | confirmación del cliente; si decide bloquearlos, añadir en `templates/robots.txt.liquid` un grupo `User-agent` para GPTBot, ClaudeBot, Google-Extended y CCBot con `Disallow: /`. |
| `changes/_tema-01-empresa-schema-y-pie.md` | email oficial, hola@matchballshop.com o matchball_teni@yahoo.es |
| `changes/_tema-04-fichas-producto.md` | importe mínimo para envío gratis |
| `changes/_tema-04-fichas-producto.md` | email oficial |
| `changes/_tema-04-fichas-producto.md` | confirmar 30 días |
| `changes/collections-accesorios-de-padel.md` | si se venden en tienda física |
| `changes/collections-accesorios-de-squash.md` | si grips, gafas y pelotas se venden en tienda física |
| `changes/collections-accesorios-tenis.md` | si se venden en tienda física |
| `changes/collections-outlet.md` | confirmar 30 o 14 días |
| `changes/collections-padel-1.md` | si se venden en tienda física |
| `changes/collections-paleteros-y-mochilas-de-padel.md` | confirmar 30 o 14 días |
| `changes/collections-pickleball.md` | quitar de esta colección las 2 palas de tenis de mesa Joola o confirmar que deben estar |
| `changes/collections-ropa-de-padel.md` | confirmar 30 o 14 días |
| `changes/collections-squash-1.md` | confirmar que se encordan raquetas de squash |
| `changes/pages-clubs.md` | porcentaje de descuento o cómo se acredita ser socio |
| `changes/pages-clubs.md` | procedimiento |
| `changes/pages-contacto.md` | email oficial |
| `changes/pages-nuestros-clientes.md` | dirección real de cada club |
| `changes/pages-nuestros-clientes.md` | que los jugadores autorizan aparecer como clientes |
| `changes/pages-servicios.md` | precio estándar y exprés |
| `changes/products-mochila-wilson-super-tour-roja-2025-1887.md` | número de raquetas y capacidad en litros |
| `changes/products-mochila-wilson-super-tour-roja-2025-1887.md` | número de raquetas según el fabricante |
| `changes/products-pala-de-padel-bullpadel-vertex-03-advance.md` | confirmar el estilo de juego con el fabricante; la forma de diamante suele asociarse a juego ofensivo |
| `changes/products-pala-de-padel-wilson-endure-pro-v1-2-2026.md` | peso de la pala; la ficha actual no lo indica |
| `changes/products-pala-padel-head-coello-pro-2026.md` | posición de Arturo Coello en el ranking Premier Padel y fecha |
| `changes/collections-raquetas-de-tenis-junior.md` | la ficha de la Babolat Aero Junior 26 repite los datos de la talla 25 |
| `changes/metafields-productos.md` | público correcto de 3 zapatillas Adidas cuya descripción contradice el nombre |
| `changes/metafields-productos.md` y `changes/metafields-aplicar.mjs` | dominio `.myshopify.com`; formato de columnas si se usa el importador de CSV |
| `fanout-pages/*.md` (7 guías) | autor y credenciales |
| `fanout-pages/cada-cuanto-encordar-raqueta.md` | precio del encordado estándar y exprés |
| `brand-facts.md` | qué email es el oficial; mientras tanto se usa hola@matchballshop.com |
| `brand-facts.md` | precio del encordado estándar y del exprés |
| `brand-facts.md` | importe mínimo para envío gratis. El FAQ de las fichas dice que existe un mínimo, pero no da la cifra. |
| `brand-facts.md` | confirmar 30 días; los cambios propuestos usan el dato de la política. |

## 4. Pendiente de aprobación del cliente

- **robots.txt:** confirmar que los bots de entrenamiento siguen permitidos (F-022).
- **Colecciones vacías:** etiquetar las Novaflight, cargar pelotas y cordajes si se venden, y `noindex` automático para las colecciones sin productos (F-007).
- **Canibalización:** beach tennis, frontenis y la lista de clubs duplicada (F-023).
- **Blog:** quitarlo del menú hasta que tenga artículos (F-016).
- **llms.txt:** dónde publicarlo según lo que permita Shopify (F-019).
- **IndexNow:** elegir app o proxy para servir la clave y autorizar el primer envío (F-021).
- **Bing Webmaster Tools:** verificar con la cuenta del cliente (F-020).
- **Jugadores en «Nuestros clientes»:** confirmar que pueden aparecer con nombre.

## 5. Notas de verificación

**Validado:**
- Sintaxis JSON del bloque de la empresa y del WebSite (F-003).
- Estructura de los tres bloques Liquid de JSON-LD (colección, producto y página): renderizados con datos de ejemplo, todas las ramas dan JSON válido. Es una simulación del render, no una ejecución en Shopify.
- Las 12 listas de preguntas de producto y la de servicios: JSON válido.
- Longitud de las cajas de respuesta: entre 40 y 60 palabras en las 35 que hay (18 colecciones, 12 fichas y 5 páginas).
- Ningún archivo nuevo usa rayas largas.
- Cada dato de marca sale de `brand-facts.md`, que cita la URL de origen. Marcas disponibles, tablas y fabricantes se han sacado de `/collections/<handle>/products.json` el 17-12-2026.
- Script de IndexNow: comprobación de sintaxis con Node y ejecución en modo prueba (lee 781 URLs y se detiene sin enviar).
- Recuento de enlaces internos de las tablas: todos apuntan a `/products/<handle>` de productos disponibles ese día.

**No validado:**
- El render real en el tema Dawn 15.3 de la tienda: no hay acceso al código. Probar en una copia del tema antes de publicar.
- Rich Results Test de Google sobre las páginas: solo se puede hacer con las páginas publicadas.
- Las nuevas puntuaciones son una estimación con la rúbrica del paso 1 sobre las páginas tal como quedarían. Hay que volver a auditarlas cuando estén publicadas.
- Si Shopify permite editar `/llms.txt`.

## Siguiente paso

Listas para revisar y publicar en cuanto se aplique la plantilla: la home, about-us, marcas, deportes, productos, las 9 colecciones sin [VERIFY] y 8 de las 12 fichas. El resto necesita datos del cliente (sección 3). El paso 3 es `query-fanout-pages`, que buscará las subconsultas que no cubre el sitemap a partir de los huecos de fan-out de la auditoría.
