# Altas en el sitemap y enlaces internos (paso 3)

Fecha: 17/12/2026. Nada de esto está publicado. Son archivos para revisar.

## 1. URLs nuevas por silo

Todas van en un blog nuevo de Shopify, `guias` (Tienda online > Entradas de blog > Gestionar blogs > Añadir blog, con el identificador `guias`). Shopify añade las entradas a `sitemap_blogs_1.xml` al publicarlas. No hace falta editar el sitemap a mano.

| Silo | URL propuesta | Archivo | Consulta principal | Gap |
|---|---|---|---|---|
| Pádel | `/blogs/guias/como-elegir-pala-de-padel` | `fanout-pages/como-elegir-pala-de-padel.md` | cómo elegir pala de pádel según tu nivel | G1 (91) |
| Pádel | `/blogs/guias/pala-de-padel-codo-de-tenista` | `fanout-pages/pala-de-padel-codo-de-tenista.md` | pala de pádel para codo de tenista | G2 (86) |
| Pádel | `/blogs/guias/palas-de-padel-2026` | `fanout-pages/palas-de-padel-2026.md` | palas de pádel 2026 | G3 (80) |
| Tenis | `/blogs/guias/como-elegir-raqueta-de-tenis` | `fanout-pages/como-elegir-raqueta-de-tenis.md` | cómo elegir raqueta de tenis | G4 (88) |
| Pickleball | `/blogs/guias/pickleball-vs-padel` | `fanout-pages/pickleball-vs-padel.md` | diferencias entre pickleball y pádel | G8 (77) |
| Tenis y servicios | `/blogs/guias/cada-cuanto-encordar-raqueta` | `fanout-pages/cada-cuanto-encordar-raqueta.md` | cada cuánto encordar la raqueta | G6 (63) |
| Squash | `/blogs/guias/como-elegir-raqueta-de-squash` | `fanout-pages/como-elegir-raqueta-de-squash.md` | cómo elegir raqueta de squash | G7 (75) |

Cada consulta principal es distinta de las de las 781 URLs actuales (ver `fanout-coverage.csv`). Ninguna de las 5 guías comparte consulta con otra.

**Plantilla del artículo:** el tema Dawn ya imprime su propio JSON-LD de `Article` en las entradas de blog. Pega el bloque JSON-LD de cada guía en un metafield o en una sección de la plantilla `article`, y revisa con la prueba de resultados enriquecidos que no quede un `WebPage` duplicado. El `<div id="answer">` tiene que llegar tal cual al HTML, porque el `speakable` apunta a `#answer`.

## 2. Enlaces internos que hay que añadir en páginas existentes

| Página existente | Enlaza a | Texto ancla |
|---|---|---|
| `/collections/palas-de-padel` | `/blogs/guias/como-elegir-pala-de-padel` | guía para elegir pala de pádel |
| `/collections/palas-de-padel` | `/blogs/guias/pala-de-padel-codo-de-tenista` | palas para codo de tenista |
| `/collections/palas-de-padel` | `/blogs/guias/palas-de-padel-2026` | palas de pádel 2026 |
| `/collections/padel-1` | `/blogs/guias/como-elegir-pala-de-padel` | cómo elegir tu pala |
| `/collections/padel-1` | `/blogs/guias/pickleball-vs-padel` | pickleball o pádel |
| `/products/pala-de-padel-wilson-optix-v2-lite-white` | `/blogs/guias/como-elegir-pala-de-padel` | qué pala elegir si empiezas |
| `/products/pala-de-padel-wilson-optix-v2-lite-white` | `/blogs/guias/pala-de-padel-codo-de-tenista` | pala ligera para el codo |
| `/products/pala-de-padel-wilson-endure-ls-v1-2-2026` | `/blogs/guias/pala-de-padel-codo-de-tenista` | pala para epicondilitis |
| `/products/pala-padel-head-coello-pro-2026` | `/blogs/guias/como-elegir-pala-de-padel` | diferencias entre pala redonda y diamante |
| `/products/pala-padel-head-coello-pro-2026` | `/blogs/guias/palas-de-padel-2026` | otras palas 2026 |
| `/products/pala-de-padel-babolat-viper-juan-lebron-3-0-2026` | `/blogs/guias/palas-de-padel-2026` | comparar palas 2026 |
| `/` (bloque de novedades) | `/blogs/guias/palas-de-padel-2026` | novedades en palas 2026 |
| `/collections/raquetas-de-tenis-2` | `/blogs/guias/como-elegir-raqueta-de-tenis` | guía para elegir raqueta de tenis |
| `/collections/tenis` | `/blogs/guias/como-elegir-raqueta-de-tenis` | cómo elegir tu raqueta |
| `/pages/servicios` | `/blogs/guias/como-elegir-raqueta-de-tenis` | qué raqueta probar antes de comprar |
| `/products/raqueta-tenis-mujer-tecnifibre-tempo-team-270g-grip-2` | `/blogs/guias/como-elegir-raqueta-de-tenis` | qué peso de raqueta elegir |
| `/collections/pickleball` | `/blogs/guias/pickleball-vs-padel` | diferencias entre pickleball y pádel |
| `/pages/deportes` | `/blogs/guias/pickleball-vs-padel` | qué es el pickleball |
| `/pages/servicios` | `/blogs/guias/cada-cuanto-encordar-raqueta` | cada cuánto encordar la raqueta |
| `/collections/raquetas-de-tenis-2` | `/blogs/guias/cada-cuanto-encordar-raqueta` | qué tensión de cordaje usar |
| `/collections/accesorios-tenis` | `/blogs/guias/cada-cuanto-encordar-raqueta` | guía de cordajes y encordado |
| `/products/antivibradores-de-tenis-babolat-aero-damp-x2` | `/blogs/guias/cada-cuanto-encordar-raqueta` | cada cuánto cambiar el cordaje |
| `/collections/raquetas-de-squash-1` | `/blogs/guias/como-elegir-raqueta-de-squash` | guía para elegir raqueta de squash |
| `/collections/squash-1` | `/blogs/guias/como-elegir-raqueta-de-squash` | cómo elegir tu raqueta de squash |
| `/products/raqueta-squash-tecnifibre-carboflex-neo-125` | `/blogs/guias/como-elegir-raqueta-de-squash` | qué peso de raqueta de squash elegir |
| `/pages/deportes` | `/blogs/guias/como-elegir-raqueta-de-squash` | guía de squash |

En las colecciones, el enlace va en la descripción, justo después del bloque de respuesta propuesto en `changes/collections-*.md`. En las fichas de producto va dentro del bloque de FAQ. Un enlace por página de destino y por página de origen.

Todas las URLs de origen y de destino internas existen en el sitemap actual (comprobado el 17/12/2026).

## 3. Después de publicar

1. Publica `/llms.txt` con la sección «Guías» de `changes/llms-propuesto.txt`, que ya lleva las 7 URLs y sus preguntas del FAQPage con la respuesta corta. Quita de ahí las guías que aún no estén publicadas.
2. Reenvía el sitemap por IndexNow con `indexnow/submit-indexnow.mjs`, una vez publicado el archivo de clave (F-020 sigue bloqueado, ver `implementation-log.md`). No se ha enviado nada.
3. Reenvía el sitemap en Google Search Console y en Bing Webmaster Tools.

## 4. Puntuación con la rúbrica del paso 1

Es una puntuación prevista sobre el borrador. Rastreabilidad sube a 10 cuando la URL esté publicada, en el sitemap y enviada por IndexNow.

| Guía | Extracción (25) | Evidencia (20) | Entidad (15) | Datos estructurados (15) | Frescura (10) | Rastreo (10) | Fan-out (5) | Total | ¿Lista? |
|---|---|---|---|---|---|---|---|---|---|
| G1 cómo elegir pala | 25 | 17 | 11 | 15 | 10 | 7 | 5 | 90 | No, autor en `[VERIFY]` |
| G4 cómo elegir raqueta | 25 | 16 | 11 | 15 | 10 | 7 | 5 | 89 | No, autor y regla del grip en `[VERIFY]` |
| G2 codo de tenista | 25 | 16 | 11 | 15 | 10 | 7 | 5 | 89 | No, autor en `[VERIFY]` |
| G3 palas 2026 | 25 | 16 | 11 | 15 | 10 | 7 | 5 | 89 | No, autor y ficha de la Adidas Drive 2026 en `[VERIFY]` |
| G8 pickleball vs pádel | 25 | 16 | 11 | 15 | 10 | 7 | 5 | 89 | No, autor en `[VERIFY]` |
| G6 cada cuánto encordar | 25 | 15 | 11 | 15 | 10 | 7 | 5 | 88 | No, autor y precio del encordado en `[VERIFY]` |
| G7 raqueta de squash | 25 | 16 | 11 | 15 | 10 | 7 | 5 | 89 | No, autor en `[VERIFY]` |

Las siete pasan del umbral de 80 en contenido. G6 y G7 se redactaron en la segunda tanda: el gap de G6 puntuaba 63 porque dependía de datos del encordador, y la guía lo resuelve con reglas de fabricantes citadas y deja el precio en `[VERIFY]`. Ninguna está lista para publicar mientras tenga marcas `[VERIFY]` abiertas.

Por qué no llegan a la nota máxima:

- **Evidencia (16-17 de 20):** los datos de producto salen de las fichas de la propia tienda, pero las reglas generales (peso, forma, balance) se apoyan en guías de fabricantes y tiendas, no en datos propios. Sube con un dato de primera mano: por ejemplo, qué palas se prueban más en la tienda o qué tensión de cordaje se pide más.
- **Entidad (11 de 15):** falta el autor con credenciales.

## 5. Notas de verificación

**Subconsultas observadas frente a sintetizadas.** Las 5 guías responden a gaps con subconsultas observadas en búsquedas web hechas en esta sesión (ver `fanout-map.md`, columna «fuente»). Las H2 que salen de subconsultas sintetizadas son hipótesis de fan-out, no datos de volumen:

- G1: «¿Cuándo cambiar de pala de pádel?».
- G4: «¿Balance a la cabeza o al mango?».
- G3: «¿Qué pala 2026 elegir si eres intermedio?».
- G8: «¿Qué pala de pickleball comprar para empezar?».

**Datos comprobados contra las fichas de producto** (JSON público de Shopify, 17/12/2026):

- Peso, forma, balance, núcleo, nivel y disponibilidad de cada pala y raqueta citada.
- Los 24 enlaces a productos existen y tienen stock.
- Las 12 palas 2026 que se nombran.
- El ajuste de peso de las Adidas Metalbone 2026: «hasta +11», «0-11,2 g» y «hasta ~12 g», según la ficha.
- El mango largo de la Wilson Endure Pro V1 2026 para el revés a dos manos.
- Las especificaciones de las palas de pickleball Joola y Diadem.

**Correcciones hechas al redactar.** La Nox AT10 Genius Ultralight (300-325 g) figura en su ficha como pala de niño. Se quitó de las recomendaciones de adulto en G1 y G2. En G1 aparece solo como ejemplo de pala junior. El rango de peso de las palas de adulto del catálogo queda en 345-380 g.

**Fuentes externas.**

- Todas son guías comerciales: Wilson, HEAD, Padelmarket, Padeladdict, PadelPoint, Decathlon, Red Bull y Padelspeak.
- Las URL salieron de las búsquedas de esta sesión. Su contenido se leyó en los extractos de búsqueda, no se abrió la página entera.
- Antes de publicar, hay que abrir cada enlace y confirmar que sigue diciendo lo que se cita.
- No hay ninguna fuente médica. G2 no hace afirmaciones clínicas y remite a un fisioterapeuta o un médico.

**JSON-LD.** Los 5 bloques se generan con `json.dumps` y se vuelven a parsear, así que la sintaxis es válida. Las respuestas del FAQPage son el texto visible de la página, sin enlaces ni marcas `[VERIFY]`. No se han pasado por la prueba de resultados enriquecidos de Google porque las páginas no existen todavía.

**Marcas `[VERIFY]` abiertas en las guías:**

| Archivo | Qué falta |
|---|---|
| Las 7 guías | Autor y credenciales para la firma |
| `cada-cuanto-encordar-raqueta.md` | Precio del encordado estándar y exprés, con y sin cordaje propio |
| `como-elegir-raqueta-de-tenis.md` | Confirmar con el equipo de la tienda la regla del dedo para elegir la talla de grip |
| `palas-de-padel-2026.md` | Forma, balance y peso de la Adidas Drive 2026: la ficha no los trae (completar también la ficha) |

**G6 y G7.** Fuentes: guías de Wilson y Decathlon (encordado), HEAD, Decathlon y World Squash (squash). Las 6 raquetas de squash y el pack HEAD Spark Elite se comprobaron contra su ficha el 17-12-2026. Los JSON-LD se generaron y se volvieron a parsear igual que los de las 5 primeras. Cajas de respuesta: 49 palabras (G6) y 58 (G7).

**Estilo.** Las 7 guías tienen 0 rayas largas. Las cajas de respuesta tienen entre 49 y 58 palabras.
