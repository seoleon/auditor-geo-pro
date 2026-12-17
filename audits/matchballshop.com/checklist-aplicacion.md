# Checklist para aplicar los cambios en matchballshop.com

Fecha: 17-12-2026. Reúne en orden todo lo que está en `changes/`, `fanout-pages/`, `sitemap-additions.md` e `indexnow/`. El orden sigue las dependencias: primero los datos, luego el catálogo, después los campos y el código del tema, y al final el contenido, los menús y los envíos a buscadores.

Cada línea indica el archivo con el detalle. Nada de esto está aplicado.

**Leyenda:** ⏳ necesita un dato de la tienda antes de hacerlo · 🔒 necesita aprobación · 🧱 bloqueado.

---

## Fase 0. Antes de empezar

- [ ] Duplicar el tema publicado (Tienda online > Temas > Acciones > Duplicar). Todo el código se edita en la copia y se publica en la fase 8.
- [ ] Exportar los productos a CSV (Productos > Exportar), como copia de seguridad.
- [ ] Revisar si algún descuento, campaña, email o app usa la colección «Liquidación» o la etiqueta «Liquidacion» (`changes/_sitio-fusion-liquidacion-outlet.md`, paso 1).
- [ ] Reunir los datos del apartado «Datos que tiene que dar la tienda» (al final). Sin ellos, los textos que los usan no se publican.

## Fase 1. Ajustes del admin

- [ ] Cambiar el nombre de la tienda a **MatchBallShop**. `changes/_tema-02-marca-y-titulos.md`, cambio 1.
- [ ] Renombrar el blog a «Blog de MatchBallShop». `_tema-02`, cambio 2.
- [ ] Rellenar Instagram en los ajustes de redes sociales del tema. `_tema-01-empresa-schema-y-pie.md`, cambio 1.
- [ ] ⏳ Políticas > **Aviso legal**: rellenarla (razón social, NIF, domicilio, registro). `_tema-06-pie-menu-y-enlaces.md`, cambio 1.
- [ ] ⏳ Crear la página `/pages/politica-de-cookies` con el texto legal. `_tema-06`, cambio 1.
- [ ] ⏳ Si se mantiene el enlace del pie: crear `/pages/metodos-de-pago` con los métodos aceptados. `_tema-06`, cambio 1.

## Fase 2. Catálogo: etiquetas, fabricantes y títulos

- [ ] ⏳ Añadir la etiqueta de squash a las 3 Adidas Novaflight 2. `changes/_sitio-colecciones-vacias.md`, grupo D.
- [ ] Quitar la etiqueta «Pickleball» de las 2 palas de tenis de mesa Joola. `changes/_sitio-natacion-y-tenis-de-mesa.md`, punto 2.
- [ ] ⏳ Añadir la etiqueta «tenis de mesa» a `pelotas-joola-match-3-estrellas`. `_sitio-natacion-y-tenis-de-mesa.md`, punto 2.
- [ ] Quitar la etiqueta «Padel» del set de pickleball Joola Vivid Outdoor. `_sitio-natacion-y-tenis-de-mesa.md`, punto 3.
- [ ] Corregir el título «Pala de Ping-Pong JOOLA Team School&nbsp;». `_sitio-natacion-y-tenis-de-mesa.md`, punto 2.
- [ ] ⏳ Cambiar el fabricante de las palas y el paletero Lacoste de «Tecnifibre» a «Lacoste», si se venden como Lacoste. `_tema-06`, cambio 8.
- [ ] Unificar «K-Swiss» y «K-SWISS» y corregir el producto con fabricante «Matchball». `changes/_sitio-rastreo-y-catalogo.md`, «Otras incidencias».
- [ ] Revisar la condición de `/collections/zapatillas-de-padel-1` (mete zapatillas de tierra batida de tenis). `_sitio-rastreo-y-catalogo.md`.
- [ ] Sustituir «Match Ball», «MatchBall» y «Matchball» por «MatchBallShop» en descripciones. `_tema-02`, cambio 4.

## Fase 3. Catálogo: colecciones

**Crear:**

- [ ] `/collections/natacion` (automática, etiqueta `natacion`). `_sitio-natacion-y-tenis-de-mesa.md`, punto 1.
- [ ] `/collections/tenis-de-mesa` (automática, etiqueta `tenis de mesa`). `_sitio-natacion-y-tenis-de-mesa.md`, punto 2.

**Despublicar y redirigir.** Primero se despublica, luego se crea la redirección en Contenido > Menús > Redirecciones de URL:

- [ ] `/collections/liquidacion` → `/collections/outlet`. `changes/_sitio-fusion-liquidacion-outlet.md`.
- [ ] Frontenis y beach tennis (4) → `/pages/deportes`. `_sitio-colecciones-vacias.md`, grupo B.
- [ ] Marcas sin stock y otras (24) → su colección madre. `_sitio-colecciones-vacias.md`, grupo C (la tabla tiene cada origen y destino).
- [ ] Black Friday: despublicar `black-friday` y redirigirla a outlet; las otras 6 → `/collections/black-friday`. `_sitio-colecciones-vacias.md`, grupo E.

**Dejar publicadas:**

- [ ] Los 28 consumibles se quedan publicados (los cubre el `noindex` de la fase 5) hasta dar de alta los productos. `_sitio-colecciones-vacias.md`, grupo A.

**Pendientes de aprobación:**

- [ ] 🔒 Fichas duplicadas «-2» (23 pares): fusionar con redirección. F-028, `fanout-map.md`.
- [ ] 🔒 Pares de canibalización: clubs y nuestros clientes. F-023, `_sitio-rastreo-y-catalogo.md`. Los pares de frontenis y beach tennis ya están resueltos con F-007.

## Fase 4. Campos personalizados (metafields)

Configuración > Datos personalizados. Se crean las definiciones antes de tocar el código.

- [ ] Colecciones: `custom.respuesta_pregunta`, `custom.respuesta`, `custom.datos_clave`, `custom.tabla`, `custom.actualizado`. `changes/_tema-03-colecciones.md`, paso 1.
- [ ] Colecciones: `custom.ver_tambien` (enlace, lista). `_tema-06`, cambio 4.
- [ ] Colecciones: `custom.faq` (JSON). `_tema-03-colecciones.md`, paso 7.
- [ ] Productos: `custom.resumen_pregunta`, `custom.resumen`, `custom.faq`, `custom.actualizado` y los demás de `changes/_tema-04-fichas-producto.md`, cambio 2.
- [ ] Productos: `custom.coleccion_principal` (referencia a colección). `_tema-06`, cambio 6.
- [ ] Productos: cargar resumen y datos clave en 177 fichas. Revisar `changes/metafields-productos.csv`, ejecutar `changes/metafields-aplicar.mjs` con `--limite 5`, comprobar y ejecutar el resto. Corregir antes el «Público» de 3 zapatillas Adidas. `changes/metafields-productos.md`.
- [ ] Páginas: los de `changes/_tema-05-paginas.md`, paso 1.

## Fase 5. Código del tema (en la copia)

**`layout/theme.liquid`:**

- [ ] Bloque Organization/SportingGoodsStore y WebSite. `_tema-01`, cambio 2.
- [ ] Meta description de respaldo. `_tema-06`, cambio 7.
- [ ] Regla `robots` combinada (colecciones vacías y filtros por etiqueta). `_tema-06`, cambio 8. **Usar esta versión, no la de `_sitio-rastreo-y-catalogo.md`.**

**Pie:**

- [ ] Bloque de contacto visible (necesita el dato del email oficial) y año automático. `_tema-01`, cambios 3 y 4.

**Colecciones:**

- [ ] H1 sin «Colección:», caja de respuesta, tabla y JSON-LD. `_tema-03`, pasos 2 a 5 y CSS del paso 3.
- [ ] Bloque «Ver también». `_tema-06`, cambio 4.

**Fichas de producto:**

- [ ] Quitar el bloque de preguntas genérico. `_tema-04`, cambio 1.
- [ ] Caja de respuesta, preguntas del producto y JSON-LD. `_tema-04`, cambios 3 y 4.
- [ ] Usar la variable `miga` en el BreadcrumbList. `_tema-06`, cambio 6.
- [ ] Quitar el H2 que repite el nombre del producto. `_tema-04`, cambio 5.
- [ ] Snippet `miga-producto.liquid` y su `render` en `main-product.liquid`. `_tema-06`, cambio 6.
- [ ] Activar la sección «Productos relacionados». `_tema-06`, cambio 6.

**Páginas:**

- [ ] JSON-LD y caja de respuesta. `_tema-05`, pasos 2 a 4.

**Comprobación en la vista previa del tema:**

- [ ] Una colección, una ficha, `/pages/servicios` y la home: que se vean las cajas y que no haya dos `<meta name="robots">`.

## Fase 6. Contenido

**Textos SEO:**

- [ ] Títulos SEO de las 50 páginas (vista previa del buscador de cada una). `_tema-02`, cambio 3.
- [ ] Meta descriptions nuevas. F-018: `home.md`, `pages-*.md`, `blogs-blog-machball.md`.

**Metafields de las páginas revisadas:**

- [ ] Home. `changes/home.md`.
- [ ] 18 colecciones. `changes/collections-*.md`.
- [ ] 12 fichas de producto. `changes/products-*.md`.
- [ ] ⏳ Páginas: `changes/pages-*.md` (contacto, servicios, clubs y nuestros clientes tienen datos pendientes).
- [ ] Natación y tenis de mesa. `_sitio-natacion-y-tenis-de-mesa.md`.
- [ ] «Ver también» de las 9 colecciones de `_tema-06`, cambio 4 (los enlaces a guías, después de la fase 9).
- [ ] `custom.coleccion_principal`, empezando por palas, raquetas y zapatillas. `_tema-06`, cambio 6.

**Imágenes:**

- [ ] Texto alternativo de las 4 imágenes del carrusel de la home. `_tema-06`, cambio 2.
- [ ] Texto alternativo de 1.296 imágenes de producto:
  1. Revisar `changes/alt-imagenes-productos.csv`.
  2. Ejecutar `changes/alt-imagenes-aplicar.mjs` con `--limite 5` y comprobar esas 5 fichas.
  3. Ejecutar el resto. Necesita un token de la Admin API y el dominio `.myshopify.com`.

**Ampliaciones de páginas existentes (del paso 3):**

- [ ] Snippet `collection-faq.liquid` y FAQPage en el JSON-LD de colección. `_tema-03-colecciones.md`, paso 7.
- [ ] Raquetas junior: tallas por estatura y 4 preguntas en `custom.faq`. Revisar antes la ficha de la Babolat Aero Junior 26. F-024.
- [ ] Zapatillas de pádel: 3 preguntas en `custom.faq`. Sacar antes de la colección las zapatillas de tierra batida de tenis. F-025.
- [ ] Zapatillas de tenis: 3 preguntas en `custom.faq`. F-026.
- [ ] ⏳ Servicios: rellenar la tabla de precios de encordado, cambio de grip y antivibrador; después, cambiar la FAQPage como indica el archivo. F-027, `pages-servicios.md`.

**Fichas sin descripción:**

- [ ] Las 321 fichas sin descripción, empezando por las de stock y más visitas. F-037, `crawl-screaming-frog.md`. Es trabajo largo y no bloquea el resto.

## Fase 7. Menús y enlaces

**Menú principal** (Contenido > Menús):

- [ ] Quitar los 40 enlaces a colecciones vacías. `_sitio-colecciones-vacias.md`, grupos A, B y C.
- [ ] Quitar los 4 filtros por etiqueta. `_tema-06`, cambio 8.
- [ ] Renombrar los «Ver más» y las mochilas por marca. `_tema-06`, cambio 3.
- [ ] Añadir «Ropa de tenis» (con hombre y mujer) y «Novedades». `_tema-06`, cambio 5.
- [ ] 🔒 Quitar el blog del menú hasta que tenga artículos. F-016, `blogs-blog-machball.md`. Si las guías se publican en la fase 9, este paso sobra.

**Menú del pie:**

- [ ] Arreglar los enlaces rotos o vacíos y añadir Servicios, Marcas, Deportes y Natación. `_tema-06`, cambio 1.

**Páginas:**

- [ ] `/pages/deportes`: quitar «Frontenis» y añadir «Natación» y «Tenis de mesa».
- [ ] `/pages/marcas`: quitar los logotipos de Karakal, Luxilon y MSV.
- [ ] `/pages/productos`: quitar «Pelotas» hasta que haya stock.

## Fase 8. Publicar el tema y comprobar

- [ ] Publicar la copia del tema.
- [ ] `curl -sI` a `/collections/liquidacion` y a 3 colecciones retiradas: que respondan `301` hacia su destino.
- [ ] Prueba de resultados enriquecidos de Google en: la home, `/collections/palas-de-padel`, una ficha con FAQ y `/pages/servicios`.
- [ ] Ver el código fuente de una colección vacía de consumibles (`noindex, follow`) y de `/collections/palas-de-padel` (sin `noindex`).

## Fase 9. Guías (paso 3)

- [ ] ⏳ Cerrar los `[VERIFY]` de las 7 guías:
  - autor y credenciales;
  - el precio del encordado en G6;
  - la regla del dedo para el grip;
  - la ficha de la Adidas Drive 2026.
- [ ] Abrir cada fuente externa y confirmar que dice lo que se cita.
- [ ] Crear el blog `guias` y publicar las 7 guías con su JSON-LD. `fanout-pages/*.md` y `sitemap-additions.md`, punto 1.
- [ ] Añadir los 26 enlaces internos hacia las guías. `sitemap-additions.md`, punto 2.
- [ ] Añadir los enlaces a guías en «Ver también» de palas, raquetas, pickleball y squash.

## Fase 10. Buscadores y asistentes

- [ ] ⏳ `llms.txt`: comprobar si Shopify deja editarlo. Si no, publicar `llms-propuesto.txt` como página. Ya lleva las FAQ de las 7 guías y de 3 colecciones: quitar las guías que no estén publicadas todavía. F-019, `_sitio-rastreo-y-catalogo.md`.
- [ ] 🔒 robots.txt: decidir sobre los bots de entrenamiento (hoy permitidos; no se cambia nada sin decisión). F-022.
- [ ] Google Search Console: volver a enviar `sitemap.xml`.
- [ ] 🧱 Bing Webmaster Tools: verificar e importar desde GSC (necesita la cuenta de Microsoft de la tienda). F-020.
- [ ] 🧱 IndexNow: publicar el archivo de clave en la raíz (Shopify necesita una app o un proxy) y ejecutar `indexnow/submit-indexnow.mjs --enviar`. F-021.

## Fase 11. Medir

- [ ] Volver a rastrear con Screaming Frog y comparar con `crawl-screaming-frog.md`. Objetivos:

| Métrica | Hoy | Objetivo |
|---|---|---|
| Enlaces 404 | 914 | 0 |
| Enlaces del menú a colecciones vacías | 40 | 0 |
| Fichas sin meta description | 321 | 0 |
| Imágenes de producto sin `alt` | 1.296 | 0 |
| URLs del sitemap sin enlaces | 35 | 0, salvo `agents.md` |
| Colecciones pilar con enlaces contextuales | 0-1 | Todas |

- [ ] Volver a puntuar las 50 páginas con la rúbrica del paso 1 (hoy, media prevista de 50,5) y las 5 guías.

---

## Datos que tiene que dar la tienda

Sin estos datos, los textos que los usan se quedan con `[VERIFY]` y no se publican.

| Dato | Dónde se usa |
|---|---|
| Email oficial: hola@matchballshop.com o matchball_teni@yahoo.es | `brand-facts.md`, `_tema-01`, `_tema-04`, `pages-contacto.md` |
| Plazo de devolución: 30 días (política) o 14 (FAQ antigua) | `_tema-04`, `collections-outlet.md`, `collections-ropa-de-padel.md`, `collections-paleteros-y-mochilas-de-padel.md` |
| Importe mínimo para envío gratis | `brand-facts.md`, `_tema-04` |
| Precio del encordado estándar y exprés; cambio de grip y antivibrador | `pages-servicios.md`, F-027 |
| Si se encordan raquetas de squash | `collections-squash-1.md` |
| Si pelotas, cordajes, grips y demás consumibles se venden en la tienda física | `collections-accesorios-*.md`, `collections-padel-1.md` |
| Si se ofrece algún servicio de frontenis | `_sitio-colecciones-vacias.md` |
| Descuento para socios de clubs y cómo se acredita | `pages-clubs.md` |
| Dirección real de cada club; autorización de los jugadores que aparecen como clientes | `pages-nuestros-clientes.md` |
| Autor y credenciales para las guías; regla del dedo para el grip | `fanout-pages/*.md` |
| Público correcto de 3 zapatillas Adidas (CourtJam Control W, Adizero Club K) | `metafields-productos.md` |
| Datos legales: razón social, NIF, domicilio, registro; texto de cookies; métodos de pago; empleo | `_tema-06`, cambio 1 |
| Fabricante de los productos Lacoste (Lacoste o Tecnifibre) | `_tema-06`, cambio 8 |
| Condiciones de las colecciones automáticas de squash y pickleball | `_sitio-colecciones-vacias.md`, `_sitio-natacion-y-tenis-de-mesa.md` |
| Que las pelotas Joola Match 3 Estrellas son de tenis de mesa | `_sitio-natacion-y-tenis-de-mesa.md` |
| Datos de fichas: peso de la Wilson Endure Pro V1 2026, estilo de la Bullpadel Vertex 03, capacidad de la mochila Wilson Super Tour, ficha de la Adidas Drive 2026 | `products-*.md`, `fanout-pages/palas-de-padel-2026.md` |
| Fuente y fecha del ranking de Arturo Coello | `products-pala-padel-head-coello-pro-2026.md` |
| Clics e impresiones de `/collections/liquidacion` en GSC (opcional, antes de redirigir) | `_sitio-fusion-liquidacion-outlet.md` |
| Acceso: token de la Admin API, cuenta de Microsoft para Bing, app o proxy para IndexNow | Fases 6 y 10 |
