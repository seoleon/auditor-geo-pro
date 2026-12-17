# Auditoría de citación IA: matchballshop.com

Fecha de la auditoría: 17-12-2026. Skill: `ai-citation-audit` (paso 1 de 3).
Alcance: 50 de 781 URLs del sitemap (ver «Alcance» al final). No se ha facilitado export de Google Search Console, así que la selección es por profundidad desde la home y las consultas principales son inferidas.

Las puntuaciones miden preparación para ser citado, no predicen citas ni tráfico.

## 1. Resumen

- **Media del sitio: 27,7 / 100.** Rango 10 a 44.
- **Bandas:** 0 citation-ready (80+), 0 fixable (60-79), **50 rework (<60)**.
- La nota baja viene sobre todo de la plantilla (tema de Shopify), no de páginas sueltas: ninguna página tiene H1 en forma de pregunta ni caja de respuesta, el JSON-LD de Organization sale con `sameAs` vacíos, no hay BreadcrumbList, no hay ninguna fecha visible y la marca aparece con cinco grafías. Arreglar la plantilla sube las 50 páginas a la vez.
- Lo mejor del sitio: las fichas de producto tienen listas de características con datos concretos (peso, balance, patrón de cordaje, composición) y Product + Offer válidos; la página «About Us» tiene una historia con fechas y nombres; la colección de raquetas junior tiene una guía de tallas útil.
- **Hallazgo crítico fuera de la rúbrica:** 10 de las 28 colecciones auditadas muestran «No se encontró ningún producto», incluidas pelotas de tenis, pádel y squash y los cordajes. Son páginas enlazadas desde la home que hoy no venden nada.

**Top 5 arreglos por mejora por esfuerzo** (mejora total = puntos por página × páginas afectadas; esfuerzo S=1, M=2, L=4):

| # | Fix | Páginas | Mejora/página | Esfuerzo |
|---|---|---|---|---|
| 1 | F-003 Arreglar el JSON-LD de Organization (sameAs vacíos, datos de tienda física) | 50 | +2 | S |
| 2 | F-010 Caja de respuesta arriba en colecciones y H1 sin «Colección:» | 18 | +6 | M |
| 3 | F-005 Un único nombre de marca en títulos, schema y blog | 50 | +2 | M |
| 4 | F-008 Fecha visible de actualización y `dateModified`; © del pie dinámico | 50 | +2 | M |
| 5 | F-006 BreadcrumbList en productos y colecciones | 40 | +2 | M |

## 2. Hallazgos de todo el sitio

| Comprobación | Resultado | Estado |
|---|---|---|
| robots.txt, bots de búsqueda y recuperación (OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot, Claude-User, Bingbot) | Permitidos. Solo hay un grupo `User-agent: *` con `Allow: /` y bloqueos de carrito, checkout, cuenta y filtros. Ningún bot se nombra por separado. | verified |
| Respuesta real a esos bots | Petición a `/collections/palas-de-padel` con cada user-agent (también GPTBot, ClaudeBot, CCBot): 200 en todos. Sin bloqueo de WAF por user-agent. | verified |
| robots.txt, bots de entrenamiento (GPTBot, ClaudeBot, Google-Extended, CCBot) | Permitidos por omisión. **Decisión pendiente del cliente** (ver nota abajo). | verified |
| Contenido en HTML sin JavaScript | Sí en productos, colecciones, home y la mayoría de `/pages/`. `/pages/marcas` (1 palabra), `/pages/deportes` (6) y `/pages/productos` (7) apenas tienen texto en el HTML; el contenido son imágenes o enlaces. `/pages/contacto` es solo un formulario. | verified |
| Entidad Organization | JSON-LD `Organization` con `name: "MatchBall"`, logo y url, y `sameAs` con **9 cadenas vacías**. El pie enlaza a Instagram, pero no aparece en `sameAs`. No hay dirección, teléfono ni fecha de fundación en el schema. | verified |
| Datos de la empresa visibles | Fundada en Barcelona el 1 de marzo de 1997 por la familia Selga (About Us). Tienda en Comte d'Urgell 109, Barcelona, tel. 93 323 43 37 (solo en `/pages/clubs`). Email hola@matchballshop.com y tel. +34 607 661 172 (solo en el FAQ de las fichas). La página de contacto no muestra ninguno de estos datos. | verified |
| Nombre de marca | Cinco grafías: «MatchBall» (schema, og:site_name, 17 títulos), «MatchBallShop» (33 títulos y textos), «Match Ball» (About, home, pie), «Matchball» (título de la home), «MachBall» (blog: «Blog MachBall»). | verified |
| Autores | No hay autores con nombre en ninguna página. El blog no tiene artículos. | verified |
| `/llms.txt` | Existe (200), pero es la plantilla genérica de Shopify para agentes de compra: protocolo UCP, la skill de Shop y las políticas. No incluye resumen de la marca, datos clave, FAQ ni guías. Lo genera la plataforma, no se mantiene a mano. | verified |
| Bing Webmaster Tools | No hay meta `msvalidate.01` ni `/BingSiteAuth.xml` (404). Puede estar verificado por DNS o importado desde GSC: **hay que preguntarlo al cliente**. | inferred |
| IndexNow | No se puede comprobar desde fuera sin conocer la clave. Shopify no envía a IndexNow de forma nativa según lo que conozco; hay que confirmarlo. | inferred |
| Sitemap | Índice en `/sitemap.xml` con 5 sub-sitemaps: 627 productos (incluye la home), 143 colecciones, 8 páginas, 2 blogs y `agents.md`. Lo mantiene Shopify en tiempo real. | verified |
| Canónicas | Las 50 páginas auditadas tienen canónica auto-referente correcta. Ninguna tiene `noindex`. | verified |
| Pie de página | «© 2023 Match Ball» en todas las páginas. | verified |

**Nota sobre los bots de entrenamiento.** Hoy entran todos. El contenido de Match Ball es comercial y divulgativo (fichas y guías de compra), así que la recomendación por defecto es **mantenerlos permitidos** para maximizar las menciones de marca. Si en algún momento se detecta que copian las descripciones de producto y las republican, revisarlo. Necesito la decisión del cliente antes del paso 2.

**Nombres de bots verificados en documentación oficial:** Claude-SearchBot, Claude-User y ClaudeBot (support.claude.com), Google-Extended (developers.google.com). OpenAI, Perplexity y Common Crawl no se han podido consultar desde esta sesión porque su red no permite esos dominios. No cambia el resultado porque el robots.txt no nombra a ningún bot.

## 3. Tabla de páginas

Todas las consultas principales son inferidas a partir del título, el H1 y el contenido (no hay datos de GSC).

| URL | Consulta principal (inferida) | Total | Extract. /25 | Evid. /20 | Entidad /15 | Datos estr. /15 | Fresc. /10 | Rastreo /10 | Fan-out /5 | Banda |
|---|---|---|---|---|---|---|---|---|---|---|
| /products/raqueta-squash-tecnifibre-carboflex-neo-125 | Tecnifibre Carboflex 125 Neo | **44** | 9 | 9 | 6 | 9 | 2 | 8 | 1 | rework |
| /products/pala-padel-head-coello-pro-2026 | HEAD Coello Pro 2026 | **43** | 9 | 8 | 6 | 8 | 3 | 8 | 1 | rework |
| /products/pala-padel-lacoste-l-max | Lacoste L.MAX pala de pádel | **43** | 9 | 8 | 6 | 9 | 2 | 8 | 1 | rework |
| /products/raqueta-de-tenis-wilson-blade-26-v10 | Wilson Blade 26 V10 junior | **43** | 9 | 9 | 6 | 8 | 2 | 8 | 1 | rework |
| /products/pala-de-padel-bullpadel-vertex-03-advance | Bullpadel Vertex 03 Advance | **42** | 9 | 8 | 6 | 8 | 2 | 8 | 1 | rework |
| /products/pala-de-padel-wilson-optix-v2-lite-white | Wilson Optix V2 Lite | **42** | 9 | 8 | 6 | 8 | 2 | 8 | 1 | rework |
| /products/raqueta-tenis-mujer-tecnifibre-tempo-team-270g-grip-2 | Tecnifibre Tempo Team 270 | **42** | 9 | 8 | 6 | 7 | 3 | 8 | 1 | rework |
| /products/raquetero-babolat-pure-drive-rh12-1899 | raquetero Babolat Pure Drive RH12 | **42** | 8 | 9 | 6 | 8 | 2 | 8 | 1 | rework |
| /products/camiseta-deportiva-lacoste-ultra-dry-negra-con-estampado-de-cocodrilo | camiseta Lacoste Ultra Dry | **42** | 9 | 8 | 6 | 8 | 2 | 8 | 1 | rework |
| /products/pala-de-padel-wilson-endure-pro-v1-2-2026 | Wilson Endure Pro V1 2026 | **41** | 9 | 6 | 6 | 8 | 3 | 8 | 1 | rework |
| /products/mochila-wilson-super-tour-roja-2025-1887 | mochila Wilson Super Tour 2025 | **41** | 8 | 8 | 6 | 8 | 2 | 8 | 1 | rework |
| /products/antivibradores-de-tenis-babolat-aero-damp-x2 | antivibrador Babolat Aero Damp | **41** | 9 | 6 | 6 | 9 | 2 | 8 | 1 | rework |
| /pages/about-us | Match Ball tienda Barcelona historia | **38** | 5 | 11 | 9 | 2 | 1 | 8 | 2 | rework |
| /pages/clubs | descuentos tienda deportes de raqueta para socios de clubs Cataluña | **38** | 7 | 9 | 8 | 2 | 2 | 8 | 2 | rework |
| /collections/raquetas-de-tenis-junior | qué raqueta de tenis junior comprar | **36** | 10 | 6 | 5 | 2 | 2 | 8 | 3 | rework |
| /collections/palas-de-padel | comprar palas de pádel | **31** | 6 | 6 | 5 | 2 | 2 | 8 | 2 | rework |
| /collections/zapatillas-de-padel-1 | comprar zapatillas de pádel | **31** | 6 | 6 | 5 | 2 | 2 | 8 | 2 | rework |
| /collections/zapatillas-de-tenis-1 | comprar zapatillas de tenis | **30** | 6 | 6 | 5 | 2 | 1 | 8 | 2 | rework |
| /pages/servicios | encordado de raquetas Barcelona | **28** | 5 | 5 | 5 | 2 | 2 | 8 | 1 | rework |
| /collections/tenis | tienda de tenis online | **26** | 4 | 4 | 5 | 2 | 2 | 8 | 1 | rework |
| /collections/padel-1 | tienda de pádel online | **26** | 4 | 4 | 5 | 2 | 2 | 8 | 1 | rework |
| /collections/squash-1 | tienda de squash online | **26** | 4 | 4 | 5 | 2 | 2 | 8 | 1 | rework |
| /collections/pickleball | comprar material de pickleball | **26** | 4 | 4 | 5 | 2 | 2 | 8 | 1 | rework |
| /collections/racketball | comprar raquetas de racketball | **26** | 4 | 4 | 5 | 2 | 2 | 8 | 1 | rework |
| /collections/raquetas-de-tenis-2 | comprar raquetas de tenis | **26** | 4 | 4 | 5 | 2 | 2 | 8 | 1 | rework |
| /collections/raquetas-de-squash-1 | comprar raquetas de squash | **26** | 4 | 4 | 5 | 2 | 2 | 8 | 1 | rework |
| /collections/raqueteros-de-tenis | comprar raquetero de tenis | **26** | 4 | 4 | 5 | 2 | 2 | 8 | 1 | rework |
| /collections/paleteros-y-mochilas-de-padel | comprar paletero de pádel | **26** | 4 | 4 | 5 | 2 | 2 | 8 | 1 | rework |
| /collections/ropa-de-padel | ropa de pádel | **26** | 4 | 4 | 5 | 2 | 2 | 8 | 1 | rework |
| /collections/accesorios-tenis | accesorios de tenis | **26** | 4 | 4 | 5 | 2 | 2 | 8 | 1 | rework |
| /collections/accesorios-de-padel | accesorios de pádel | **26** | 4 | 4 | 5 | 2 | 2 | 8 | 1 | rework |
| /collections/accesorios-de-squash | accesorios de squash | **26** | 4 | 4 | 5 | 2 | 2 | 8 | 1 | rework |
| /collections/outlet | outlet tenis y pádel | **25** | 4 | 3 | 5 | 2 | 2 | 8 | 1 | rework |
| / | tienda online de tenis y pádel | **24** | 2 | 3 | 3 | 5 | 2 | 8 | 1 | rework |
| /pages/nuestros-clientes | jugadores profesionales clientes Match Ball | **24** | 3 | 4 | 5 | 2 | 2 | 8 | 0 | rework |
| /collections/zapatillas-de-squash-1 | zapatillas de squash | **21** | 5 | 3 | 3 | 2 | 1 | 6 | 1 | rework |
| /collections/frontenis | material de frontenis | **17** | 3 | 2 | 3 | 2 | 1 | 6 | 0 | rework |
| /collections/beach-tennis | palas de beach tennis | **17** | 3 | 2 | 3 | 2 | 1 | 6 | 0 | rework |
| /collections/pelotas-de-tenis | comprar pelotas de tenis | **17** | 3 | 2 | 3 | 2 | 1 | 6 | 0 | rework |
| /collections/pelotas-de-padel | comprar pelotas de pádel | **17** | 3 | 2 | 3 | 2 | 1 | 6 | 0 | rework |
| /collections/pelotas-de-squash | comprar pelotas de squash | **17** | 3 | 2 | 3 | 2 | 1 | 6 | 0 | rework |
| /collections/cordajes-1 | cordajes de tenis | **17** | 3 | 2 | 3 | 2 | 1 | 6 | 0 | rework |
| /collections/cordajes-de-squash | cordajes de squash | **17** | 3 | 2 | 3 | 2 | 1 | 6 | 0 | rework |
| /collections/raquetas-de-frontenis | raquetas de frontenis | **17** | 3 | 2 | 3 | 2 | 1 | 6 | 0 | rework |
| /collections/palas-de-beach-tennis | palas de beach tennis | **17** | 3 | 2 | 3 | 2 | 1 | 6 | 0 | rework |
| /pages/contacto | contacto Match Ball | **15** | 1 | 1 | 2 | 2 | 2 | 7 | 0 | rework |
| /pages/marcas | marcas de tenis y pádel Match Ball | **13** | 1 | 0 | 1 | 2 | 2 | 7 | 0 | rework |
| /pages/deportes | deportes de raqueta Match Ball | **13** | 1 | 0 | 1 | 2 | 2 | 7 | 0 | rework |
| /pages/productos | productos de deportes de raqueta | **13** | 1 | 0 | 1 | 2 | 2 | 7 | 0 | rework |
| /blogs/blog-machball | blog Match Ball | **10** | 0 | 0 | 1 | 2 | 1 | 6 | 0 | rework |

**Cómo leer las notas por tipo de página:**
- **Productos (38-44):** tienen listas de características con cifras y Product + Offer válidos (verified). Pierden puntos porque el H1 es el nombre del modelo y no una pregunta, no hay caja de respuesta, el FAQ es genérico de tienda y no habla del producto, falta BreadcrumbList, no hay fecha y la marca de la tienda aparece con nombres distintos (verified).
- **Colecciones con productos (26-36):** H1 «Colección: X», el texto va debajo de la rejilla de productos, el único schema es Organization y no hay fecha (verified). La de raquetas junior sube porque tiene una pregunta en H2 y una guía de tallas por pulgadas (verified).
- **Colecciones vacías (17-18):** el HTML muestra «No se encontró ningún producto», pero el texto habla de marcas y modelos que hoy no se pueden comprar ahí (verified).
- **Páginas institucionales (10-38):** About y Clubs tienen datos de la empresa con nombre y fecha (verified). Marcas, Deportes, Productos y Contacto apenas tienen texto en el HTML (verified).

## 4. Lista de arreglos

Ordenados por mejora total por esfuerzo. Mejora total = puntos por página × páginas afectadas. Esfuerzo: S (horas), M (1-2 días), L (varios días o en todo el catálogo).

| ID | URL(s) | Categoría | Cambio exacto | Esfuerzo | Mejora | Estado |
|---|---|---|---|---|---|---|
| F-003 | Todo el sitio (50) | Datos estructurados, Entidad | Rellenar los enlaces sociales en los ajustes del tema (hoy salen 9 `sameAs` vacíos) o quitarlos del JSON-LD. Cambiar `Organization` por `SportingGoodsStore` con `address` (Comte d'Urgell 109, 08011 Barcelona [VERIFY: código postal]), `telephone` "+34 933 23 43 37", `email`, `foundingDate` "1997-03-01", `founder` (Jaume Selga) y `sameAs` con la URL de Instagram del pie. | S | +2 por página | verified |
| F-010 | 18 colecciones con productos | Extracción, Fan-out | Quitar el prefijo «Colección:» del H1. Subir encima de la rejilla una caja de respuesta de 40-60 palabras con `id="answer"` (marcada como speakable) que responda a la pregunta de compra (p. ej. «¿Qué pala de pádel comprar según tu nivel?»), seguida de 3-5 viñetas con datos clave. Dejar la guía larga debajo de la rejilla. | M | +6 por página | verified |
| F-005 | Todo el sitio (50) | Entidad | Fijar un único nombre de marca (propuesta: **Match Ball**, el que usan About, el pie y la historia; pendiente de que lo confirme el cliente). Cambiar el nombre de la tienda en Shopify (hoy «MatchBall», que se añade al final de 17 títulos), quitar «\| MatchBallShop» y «\| MATCHBALL» de los títulos SEO para que la marca no salga duplicada, corregir «Blog MachBall» y actualizar `og:site_name` y el schema. El dominio puede seguir siendo matchballshop.com. | M | +2 por página | verified |
| F-008 | Todo el sitio (50) | Frescura | Mostrar «Actualizado: <fecha>» en las fichas de producto y en las guías de las colecciones (con un metafield de fecha o una línea en el texto), con el `dateModified` equivalente en el JSON-LD. Cambiar «© 2023» del pie por el año actual con `{{ 'now' \| date: '%Y' }}`. | M | +2 por página | inferred (hay que confirmar qué fecha expone el tema) |
| F-006 | 12 productos + 28 colecciones auditadas (todo el catálogo) | Datos estructurados | Añadir `BreadcrumbList` en JSON-LD en las plantillas de producto y de colección (Inicio > Deporte > Categoría > Producto). | M | +2 por página | verified |
| F-007 | 10 colecciones vacías: pelotas-de-tenis, pelotas-de-padel, pelotas-de-squash, cordajes-1, cordajes-de-squash, zapatillas-de-squash-1, frontenis, raquetas-de-frontenis, beach-tennis, palas-de-beach-tennis | Rastreo, Evidencia, Fan-out | Revisar las condiciones de estas colecciones automáticas: hay subcolecciones por marca en el sitemap (p. ej. `/collections/pelotas-de-tenis-head`) y es probable que la regla de la colección madre esté mal. Si de verdad no hay stock, quitarlas del menú y de la home y marcarlas `noindex` hasta que lo haya. Mientras tanto, el texto no debe nombrar modelos que no se venden ahí. | M | +4 por página | verified (vacías), inferred (causa) |
| F-011 | 18 colecciones con productos | Datos estructurados | Añadir `CollectionPage` con `ItemList` de los productos visibles. | M | +2 por página | verified |
| F-009 | 12 productos auditados (afecta a las ~627 fichas) | Extracción, Datos estructurados, Fan-out | Sustituir el FAQ genérico de tienda («¿Es seguro comprar…?») por 3-4 preguntas sobre el producto, con metafields: para quién es (nivel, edad, tipo de juego), qué diferencia hay con el modelo anterior, qué tamaño o peso elegir. Añadir `FAQPage` solo con esas preguntas. Pasar el FAQ de tienda a una única `/pages/preguntas-frecuentes`. Empezar por las 20 fichas más vendidas. | L | +6 por página | verified |
| F-015 | /collections/palas-de-padel, /collections/raquetas-de-tenis-2, /collections/zapatillas-de-padel-1, /collections/zapatillas-de-tenis-1 | Extracción, Evidencia, Fan-out | Añadir una tabla comparativa: palas (modelo, forma, balance en mm, peso en g, nivel), raquetas (cabeza en cm², peso, patrón, nivel), zapatillas (suela por superficie: tierra batida, pista rápida, omni). Los datos tienen que salir de las fichas de la propia tienda. | M | +6 por página | verified |
| F-004 | Las 12 fichas auditadas (el bloque es del tema, así que está en todo el catálogo) | Evidencia, Entidad | Quitar los marcadores sin rellenar del FAQ de las fichas: «[enlace a la página de contacto]», «[correo electrónico]», «[correo electrónico / formulario de contacto / tu cuenta en la web]». Poner el email real y el enlace a /pages/contacto. | S | +1 por página | verified (12/12) |
| F-001 | / | Extracción, Entidad, Fan-out | Añadir un H1 (hoy no hay ninguno) y debajo una caja de respuesta de 40-60 palabras con `id="answer"`: qué es Match Ball, dónde está, qué deportes cubre y desde cuándo. Después, 4 viñetas: fundada en 1997 en Barcelona, tienda en Comte d'Urgell 109, encordado en 24 h, tenis, pádel, squash, frontenis y pickleball. | S | +10 | verified |
| F-016 | /pages/marcas, /pages/deportes, /pages/productos, /blogs/blog-machball | Extracción, Entidad, Rastreo | Añadir a cada página de índice 100-200 palabras de texto en el HTML que explique qué hay en ella, o marcarla `noindex`. El blog no tiene ningún artículo: quitarlo del menú hasta que se publiquen las guías del paso 3. | M | +5 por página | verified |
| F-002 | /pages/contacto | Entidad, Evidencia, Datos estructurados | Mostrar dirección, teléfono de tienda, email, teléfono de atención (+34 607 661 172, de 10 a 14 h) y horario [VERIFY: horario de la tienda], con el mismo `SportingGoodsStore` de F-003. Añadir meta descripción. | S | +8 | verified |
| F-012 | /pages/about-us | Extracción, Frescura | Añadir H1 (hoy no hay). Cambiar «28 años después» y «28 años de experiencia» por «desde 1997», para que no se queden desfasados (en diciembre de 2026 ya son 29 años). Añadir meta descripción. Mismo cambio en /collections/zapatillas-de-tenis-1 («Más de 28 años…»). | S | +3 | verified |
| F-013 | /pages/nuestros-clientes | Evidencia, Entidad | Los 6 clubs aparecen con la misma dirección («Carrer de Vista Bella, 11»), incluido el Club Tennis Tarragona: poner la dirección real de cada uno [VERIFY: direcciones]. Corregir «teins». | S | +3 | verified |
| F-014 | /, /products/pala-padel-head-coello-pro-2026 | Evidencia | Quitar «Nº1 en Deportes de Raqueta» del título de la home (no tiene fuente). En la Coello Pro, «el número uno del mundo» necesita fuente y fecha: [VERIFY: ranking Premier Padel o FIP y fecha]. | S | +1 por página | verified |
| F-017 | /products/mochila-wilson-super-tour-roja-2025-1887, /products/raquetero-babolat-pure-drive-rh12-1899 | Extracción | Hay dos H1: la descripción incluye su propio H1. Pasarlo a H2. En todas las fichas, el H2 repite el nombre del producto dos veces: dejar uno. | S | +1 por página | verified |
| F-018 | /pages/* (8), /blogs/blog-machball | Rastreo (higiene, fuera de la rúbrica) | Añadir meta descripción a las 9 páginas que no tienen. | S | 0 | verified |
| F-019 | /llms.txt | Sitio | Hoy sirve la plantilla de agentes de Shopify. Comprobar si la plataforma deja editarlo o añadir contenido. Si deja, incluir resumen de marca, datos clave, FAQ con respuesta corta y enlaces a las guías. Si no deja, publicar esos datos en una página `/pages/sobre-match-ball-datos` enlazada desde el pie. | M | sin nota por página | inferred (editabilidad) |
| F-020 | Sitio | Rastreo | Confirmar con el cliente si el sitio está verificado en Bing Webmaster Tools. Si no lo está, verificarlo (importar desde GSC es lo más rápido) y enviar el sitemap. | S | sin nota por página | inferred |
| F-021 | Sitio | Rastreo | IndexNow: generar la clave, servir el archivo de clave en la raíz (en Shopify hace falta una app o un proxy) y enviar todas las URLs del sitemap tras cada cambio. | M | sin nota por página | inferred |
| F-022 | /robots.txt | Rastreo | Decisión del cliente sobre los bots de entrenamiento. Recomendación: dejarlos como están (permitidos). No hay que tocar nada para los bots de búsqueda. | S | 0 | verified |
| F-023 | Pares de canibalización (sección 5) | Entidad | Redirigir el enfoque o fusionar las páginas (ver sección 5). | M | sin nota por página | inferred |

## 5. Pares de canibalización

| Par | Motivo | Recomendación | Estado |
|---|---|---|---|
| /collections/beach-tennis y /collections/palas-de-beach-tennis | Las dos apuntan a palas de beach tennis y las dos están vacías. | Que el hub responda a «material de beach tennis» (palas, pelotas, reglas básicas) y la otra a «palas de beach tennis», o fusionarlas en una sola. | inferred |
| /collections/frontenis y /collections/raquetas-de-frontenis | El hub de frontenis solo cubre raquetas en la práctica; las dos están vacías. | Fusionarlas o enfocar el hub a «material de frontenis» con pelotas y accesorios. | inferred |
| /pages/clubs y /pages/nuestros-clientes (y /collections/clubs, fuera del alcance) | Las dos listan clubs colaboradores; nuestros-clientes con datos erróneos. | Dejar la lista de clubs solo en /pages/clubs; que nuestros-clientes hable solo de jugadores. | verified (contenido duplicado) |
| /products/pala-padel-head-coello-pro-2026 y /products/pala-head-coello-pro-2025-1964 (fuera del alcance) | Temporadas distintas del mismo modelo. | No es canibalización si cada una nombra su año. Vigilar y enlazar entre ellas. | inferred |

## 6. Huecos de fan-out por página (entrada del paso 3)

Son subpreguntas que un buscador con IA haría al responder la consulta principal y que la página no contesta. Son hipótesis, no datos observados.

- **/** : ¿dónde está la tienda física de Match Ball?; ¿hace envíos y cuánto cuestan?; ¿qué deportes cubre?; ¿encordáis raquetas?
- **/collections/palas-de-padel** : ¿qué pala elegir según el nivel?; ¿diamante, lágrima o redonda?; ¿qué peso de pala conviene?; ¿palas para pádel con codo de tenista?; mejores palas de la temporada 2026.
- **/collections/raquetas-de-tenis-2** : ¿qué raqueta de tenis comprar para empezar?; ¿qué peso y tamaño de cabeza elegir?; ¿qué patrón de cordaje (16x19 o 18x20)?; ¿qué tamaño de grip?
- **/collections/raquetas-de-tenis-junior** : tabla talla por altura en cm (hoy solo hay tramos por pulgadas); ¿cuándo pasar de aluminio a grafito?
- **/collections/zapatillas-de-tenis-1** : ¿qué suela para tierra batida y cuál para pista rápida?; ¿cuánto duran unas zapatillas de tenis?; ¿se pueden usar para pádel?
- **/collections/zapatillas-de-padel-1** : ¿espiga u omni?; diferencias con las de tenis; ¿qué talla elegir?
- **/collections/pelotas-de-tenis** (vacía) : ¿pelotas con o sin presión?; ¿cuánto dura un bote?; ¿qué pelota para tierra batida?
- **/collections/pelotas-de-padel** (vacía) : ¿qué diferencia hay entre pelotas de pádel y de tenis?; ¿cuándo cambiarlas?; ¿sirve un presurizador?
- **/collections/cordajes-1** (vacía) : ¿monofilamento o multifilamento?; ¿qué tensión usar?; ¿cada cuánto encordar?
- **/pages/servicios** : ¿cuánto cuesta encordar una raqueta?; ¿cuánto tarda el encordado exprés?; ¿se puede probar una raqueta antes de comprarla?
- **/collections/pickleball** : ¿qué es el pickleball y en qué se diferencia del pádel?; ¿qué pala de pickleball comprar para empezar?
- **/collections/squash-1** : ¿qué pelota de squash según el nivel (punto amarillo, azul…)?; ¿hacen falta gafas?
- **Fichas de producto (las 12)** : ¿para qué nivel es?; ¿qué diferencia hay con la versión anterior?; ¿se puede comparar con un modelo rival del mismo rango?; ¿qué tamaño o talla elegir?

## 7. Notas de verificación

**Comprobado directamente (verified):**
- robots.txt, sitemap.xml y los 5 sub-sitemaps, `/llms.txt`, `/agents.md`, `/.well-known/ucp` y `/BingSiteAuth.xml`, descargados el 17-12-2026.
- Respuesta 200 con los user-agents de 9 bots de IA y de buscadores.
- Las 50 páginas del alcance: HTML en bruto sin ejecutar JavaScript, todas 200, sin redirecciones. De cada una se han extraído el título, la meta descripción, la canónica, la meta robots, los encabezados H1-H4, el JSON-LD (las 50 parsean sin errores), las tablas y listas, el recuento de productos y el texto de la descripción.
- Lectura manual: home, about-us, contacto, servicios, clubs, nuestros-clientes, marcas, deportes, productos, blog, 4 colecciones completas y 5 fichas completas.

**Inferido (inferred):**
- Las consultas principales de todas las páginas (no hay GSC).
- Que los marcadores sin rellenar del FAQ y los fallos de schema afectan a todo el catálogo, porque vienen del tema y aparecen en 12 de 12 fichas.
- La causa de las colecciones vacías.
- Los huecos de fan-out: son hipótesis.

**No comprobado:**
- Verificación en Bing Webmaster Tools y envíos a IndexNow: hace falta acceso del cliente.
- Datos de Google Search Console: no se han facilitado. No se ha inventado ningún dato de clics, impresiones ni competencia.
- Validación del schema en Rich Results Test (solo se ha validado la sintaxis JSON).
- Si Shopify deja editar `/llms.txt`.
- Documentación oficial de los bots de OpenAI, Perplexity y Common Crawl (la red de esta sesión no permite esos dominios).

## Alcance

**Auditadas (50):** la home; las 8 páginas `/pages/`; `/blogs/blog-machball`; 7 hubs de deporte; 21 colecciones de categoría genérica (sin marca) enlazadas desde la home; 12 productos enlazados desde la home (los 2 destacados en el carrusel principal más 10 de categorías distintas). Todas están a un clic de la home.

**Fuera del alcance (731):** 615 fichas de producto, 115 colecciones (sobre todo subcolecciones por marca, «black friday», «liquidación» y otras) y `/blogs/news`. Con un export de GSC se puede rehacer la selección por clics.

## Siguiente paso

La auditoría está lista para `ai-citation-implement` (paso 2). Antes de empezar hacen falta tres decisiones del cliente: el nombre de marca fijo (F-005), qué hacer con los bots de entrenamiento (F-022) y si el sitio está verificado en Bing (F-020). Los cambios en Shopify se aplicarán como archivos `changes/<slug>.md` para revisar, salvo que haya acceso al tema.
