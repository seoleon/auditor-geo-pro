# Mapa de fan-out: matchballshop.com

Fecha: 17-12-2026. Skill: `query-fanout-pages` (paso 3 de 3). Entradas: sitemap en vivo (781 URLs), `citation-audit.md`, los cambios del paso 2 y 11 búsquedas web de esta sesión. No hay export de GSC.

**Estado: punto de control.** Lista de huecos para aprobar antes de redactar las páginas.

## 1. Mapa de cobertura

El mapa completo URL por URL está en `fanout-coverage.csv`: tipo de página, silo, consulta principal y URLs que comparten consulta. Las 50 URLs auditadas usan la consulta de la auditoría; las otras 731, una consulta deducida del handle.

| Silo | Colecciones | Productos | Otras |
|---|---|---|---|
| Tenis | 53 | 294 | |
| Pádel | 42 | 242 | |
| Squash | 17 | 13 | |
| Pickleball | 1 | 6 | |
| Racketball | 1 | 6 | |
| Frontenis | 2 | 0 | |
| Beach tennis | 2 | 0 | |
| Transversal (ropa, outlet, marcas…) | 25 | 65 | |
| Marca | | | home, 8 páginas, 2 blogs vacíos, agents.md |

**Contenido informativo: 0 URLs.** Los dos blogs están vacíos. Todas las URLs del sitemap son de venta o institucionales, así que ninguna puede ser la mejor respuesta a una pregunta de «cómo elegir». Es el hueco principal.

### Canibalización encontrada en el sitemap

- **23 parejas de fichas duplicadas** con el mismo título y un handle acabado en «-2». En la muestra comprobada (3 parejas), las dos fichas están disponibles y a veces con precio distinto: Zapatillas Babolat Sensa Women Blanco, 87,50 € y 62,50 €; Raqueta Dunlop Squash Graphite, 59,98 € y 69,97 €. Lista completa en `fanout-coverage.csv` (columna `comparte_consulta`). Recomendación: fusionar cada pareja en una ficha con variantes y redirigir la «-2» a la original. **Necesita aprobación;** es un fix nuevo para `ai-citation-implement`.
- `/collections/beach-tennis` y `/collections/palas-de-beach-tennis`: ya en la auditoría (F-023).
- `/products/pala-de-padel-babolat-viper-juan-lebron-3-0` y `…-3-0-2026`: no es un duplicado (son temporadas distintas), pero los títulos no lo dejan claro. Revisar.

## 2. Semillas

Las 10 páginas de venta con más prioridad en la auditoría. Sin GSC no hay datos de clics para ordenarlas.

| # | URL | Consulta principal |
|---|---|---|
| S1 | /collections/palas-de-padel | comprar palas de pádel |
| S2 | /collections/raquetas-de-tenis-2 | comprar raquetas de tenis |
| S3 | /collections/zapatillas-de-tenis-1 | comprar zapatillas de tenis |
| S4 | /collections/zapatillas-de-padel-1 | comprar zapatillas de pádel |
| S5 | /collections/raquetas-de-tenis-junior | qué raqueta de tenis junior comprar |
| S6 | /pages/servicios | encordado de raquetas Barcelona |
| S7 | / | tienda online de tenis y pádel |
| S8 | /collections/raquetas-de-squash-1 | comprar raquetas de squash |
| S9 | /collections/pickleball | comprar material de pickleball |
| S10 | /collections/paleteros-y-mochilas-de-padel | comprar paletero de pádel |

## 3. Subconsultas por semilla

**Fuente:** `observed` = el subtema apareció en los títulos o en el contenido de los resultados de las búsquedas web hechas en esta sesión el 17-12-2026. No son datos de fan-out capturados de un asistente de IA. `synthesized` = hipótesis generada por facetas (definición, cómo elegir, precio, comparativa, para quién, problemas, año). Ninguna lleva volumen de búsqueda.

**Estado:** `covered` (una URL lo responde de forma directa), `partial` (lo toca sin respuesta extraíble), `gap` (nada lo responde). La columna «tras paso 2» supone aplicados los cambios del paso 2.

### S1: comprar palas de pádel (/collections/palas-de-padel)

| Subconsulta | Fuente | Hoy | Tras paso 2 | Destino |
|---|---|---|---|---|
| cómo elegir pala de pádel según tu nivel | observed | partial | partial | G1 |
| pala de pádel para principiantes | observed | gap | partial | G1 |
| diferencia entre pala redonda, lágrima y diamante | synthesized | partial | partial | G1 |
| qué peso de pala de pádel elegir | synthesized | gap | gap | G1 |
| qué balance de pala de pádel elegir | synthesized | gap | gap | G1 |
| pala de pádel para codo de tenista (epicondilitis) | observed | gap | gap | G2 |
| pala de pádel ligera | synthesized | gap | gap | G2 |
| mejores palas de pádel 2026 | observed | gap | gap | G3 |
| palas que usan los jugadores profesionales 2026 | observed | partial | partial | fichas de producto (Coello, Lebrón, Tapia) |
| pala de pádel de carbono o fibra de vidrio | synthesized | gap | gap | G1 |
| cuándo cambiar de pala de pádel | observed | gap | gap | G1 |
| error: comprar la pala de un profesional sin su nivel | observed | gap | gap | G1 |
| HEAD Coello Pro 2026 opiniones | synthesized | partial | covered | /products/pala-padel-head-coello-pro-2026 |
| pala de pádel junior | synthesized | partial | partial | /collections/palas-de-padel (expandir) |

### S2: comprar raquetas de tenis (/collections/raquetas-de-tenis-2)

| Subconsulta | Fuente | Hoy | Tras paso 2 | Destino |
|---|---|---|---|---|
| cómo elegir raqueta de tenis | observed | gap | partial | G4 |
| raqueta de tenis para principiante adulto | observed | gap | partial | G4 |
| qué peso de raqueta de tenis elegir | observed | gap | partial | G4 |
| tamaño de cabeza de raqueta: qué significa | observed | gap | partial | G4 |
| patrón de cordaje 16x19 o 18x20 | synthesized | gap | partial | G4 |
| balance de raqueta: cabeza o mango | observed | gap | gap | G4 |
| tamaño de grip de raqueta de tenis | synthesized | gap | gap | G4 |
| raqueta de tenis para codo de tenista | synthesized | gap | gap | G4 |
| Babolat Pure Drive vs Pure Aero | synthesized | gap | gap | descartada: sin stock suficiente para comparar |
| raqueta de tenis para mujer | synthesized | partial | partial | /products/raqueta-tenis-mujer-tecnifibre-tempo-team-270g-grip-2 |
| mejores raquetas de tenis 2026 | synthesized | gap | gap | G4 (sección) |

### S3: comprar zapatillas de tenis (/collections/zapatillas-de-tenis-1)

| Subconsulta | Fuente | Hoy | Tras paso 2 | Destino |
|---|---|---|---|---|
| zapatillas de tenis para tierra batida | observed | partial | covered | /collections/zapatillas-de-tenis-1 |
| zapatillas de tenis tierra batida vs pista dura | observed | gap | covered | /collections/zapatillas-de-tenis-1 |
| suela multipista o all court | observed | gap | covered | /collections/zapatillas-de-tenis-1 |
| zapatillas para moqueta o pista interior | observed | gap | partial | /collections/zapatillas-de-tenis-1 (expandir) |
| zapatillas de tenis vs zapatillas de running | observed | gap | gap | fold en colección (menos de 4 preguntas) |
| cuánto duran unas zapatillas de tenis | synthesized | gap | gap | fold en colección |
| se pueden usar zapatillas de tenis para pádel | synthesized | gap | gap | fold en G5 |
| zapatillas de tenis junior | synthesized | partial | partial | /collections/zapatillas-de-tenis-1 |

### S4: comprar zapatillas de pádel (/collections/zapatillas-de-padel-1)

| Subconsulta | Fuente | Hoy | Tras paso 2 | Destino |
|---|---|---|---|---|
| suela espiga u omni diferencias | observed | partial | covered | /collections/zapatillas-de-padel-1 |
| qué es la suela mixta | observed | partial | covered | /collections/zapatillas-de-padel-1 |
| zapatillas de pádel para pista con mucha arena | observed | gap | covered | /collections/zapatillas-de-padel-1 |
| qué suela dura más | observed | gap | partial | /collections/zapatillas-de-padel-1 (expandir) |
| diferencia entre zapatillas de pádel y de tenis | synthesized | gap | gap | G5 |
| zapatillas de pádel para mujer | synthesized | partial | partial | colección |
| talla de zapatillas de pádel | synthesized | gap | gap | fold en colección |

### S5: qué raqueta de tenis junior comprar (/collections/raquetas-de-tenis-junior)

| Subconsulta | Fuente | Hoy | Tras paso 2 | Destino |
|---|---|---|---|---|
| talla de raqueta de tenis por altura del niño | observed | partial | partial | /collections/raquetas-de-tenis-junior (expandir con tabla en cm) |
| talla de raqueta por edad | observed | covered | covered | /collections/raquetas-de-tenis-junior |
| prueba práctica: raqueta a la altura del tobillo | observed | gap | gap | /collections/raquetas-de-tenis-junior (expandir) |
| si está entre dos tallas, cuál elegir | observed | gap | gap | /collections/raquetas-de-tenis-junior (expandir) |
| aluminio o grafito en raqueta junior | synthesized | covered | covered | /collections/raquetas-de-tenis-junior |
| cuándo pasar a raqueta de adulto | synthesized | gap | gap | /collections/raquetas-de-tenis-junior (expandir) |

### S6: encordado de raquetas Barcelona (/pages/servicios)

| Subconsulta | Fuente | Hoy | Tras paso 2 | Destino |
|---|---|---|---|---|
| dónde encordar raqueta en Barcelona | observed | partial | partial | /pages/servicios |
| cuánto cuesta encordar una raqueta | observed | gap | gap | G6 |
| cada cuánto encordar la raqueta de tenis | synthesized | gap | gap | G6 |
| qué tensión de cordaje usar | synthesized | gap | gap | G6 |
| monofilamento o multifilamento | synthesized | gap | gap | G6 |
| encordado en el día / exprés | synthesized | partial | covered | /pages/servicios |
| cambio de grip y antivibrador en tienda | observed | gap | partial | /pages/servicios |

### S7: tienda online de tenis y pádel (/)

| Subconsulta | Fuente | Hoy | Tras paso 2 | Destino |
|---|---|---|---|---|
| tiendas de pádel en Barcelona | observed | gap | partial | / y /pages/contacto |
| Match Ball tienda Barcelona | observed | partial | covered | /pages/about-us |
| tienda de tenis con raquetas de prueba | synthesized | partial | covered | /pages/servicios |
| envío y devoluciones MatchBallShop | synthesized | partial | partial | /pages/preguntas-frecuentes (nueva en paso 2) |

### S8: comprar raquetas de squash (/collections/raquetas-de-squash-1)

| Subconsulta | Fuente | Hoy | Tras paso 2 | Destino |
|---|---|---|---|---|
| cómo elegir raqueta de squash | observed | gap | partial | G7 |
| peso de raqueta de squash | observed | gap | partial | G7 |
| balance de raqueta de squash para principiante | observed | gap | partial | G7 |
| qué pelota de squash usar según nivel | synthesized | gap | gap | G7 (sin stock de pelotas) |
| gafas de squash obligatorias | synthesized | gap | gap | G7 |

### S9: comprar material de pickleball (/collections/pickleball)

| Subconsulta | Fuente | Hoy | Tras paso 2 | Destino |
|---|---|---|---|---|
| qué es el pickleball | observed | gap | partial | G8 |
| diferencias entre pickleball y pádel | observed | gap | gap | G8 |
| pala de pickleball vs pala de pádel | observed | gap | gap | G8 |
| qué pala de pickleball comprar para empezar | synthesized | gap | partial | G8 |
| reglas básicas: zona de no volea (kitchen) | observed | gap | gap | G8 |
| dónde jugar pickleball en Barcelona | synthesized | gap | gap | descartada: sin datos propios |

### S10: comprar paletero de pádel (/collections/paleteros-y-mochilas-de-padel)

| Subconsulta | Fuente | Hoy | Tras paso 2 | Destino |
|---|---|---|---|---|
| paletero o mochila de pádel | synthesized | gap | covered | /collections/paleteros-y-mochilas-de-padel |
| qué capacidad de paletero | synthesized | gap | partial | colección |
| paletero con compartimento térmico | synthesized | gap | partial | colección |
| raquetero de 6, 9 o 12 raquetas | synthesized | gap | covered | /collections/raqueteros-de-tenis |

Total: 72 subconsultas (37 observed, 35 synthesized). Las semillas S7 a S10 tienen menos de 10 porque el catálogo de esos silos es pequeño y no sostiene más.

## 4. Decisiones de canibalización

- **`partial` no crea URL:** se devuelve a `ai-citation-implement` como ampliación de la página que ya existe. Nuevos fixes:
  - F-024 `/collections/raquetas-de-tenis-junior`: tabla de talla por estatura en cm, la prueba del tobillo, qué hacer entre dos tallas y cuándo pasar a raqueta de adulto. Con esto llega a la pregunta principal más 3 y puede llevar FAQPage.
  - F-025 `/collections/zapatillas-de-padel-1`: sección «¿Zapatillas de pádel o de tenis?» (G5 no llega a 4 preguntas distintas) y «¿Qué suela dura más?».
  - F-026 `/collections/zapatillas-de-tenis-1`: sección sobre pista interior o moqueta y sobre cuánto duran.
  - F-027 `/pages/servicios`: precio del encordado y cambio de grip y antivibrador. [VERIFY: precios]
  - F-028 Fichas duplicadas «-2»: fusionar con redirección (necesita aprobación).
- **G1 frente a la colección de palas:** la colección responde a «comprar palas de pádel» (intención de compra) y G1 a «cómo elegir» (informativa). En la colección, la caja de respuesta del paso 2 se queda en 54 palabras y enlaza a G1 con el texto «guía para elegir pala de pádel». Lo mismo para G4 con la colección de raquetas de tenis.
- **G3 (palas 2026) frente a G1:** G3 responde por modelos de esta temporada y G1 por criterios. G3 enlaza a G1 para los criterios y no los repite.
- **Ninguna página nueva comparte consulta principal** con otra nueva ni con una URL existente (comprobado contra `fanout-coverage.csv`).

## 5. Huecos puntuados

Puntuación de 0 a 100: relevancia para la intención de compra (40), fuerza de la fuente (observed 30, synthesized 10), distinción frente a las páginas existentes (20), facilidad de aportar evidencia real (10).

| # | URL propuesta | Consulta principal | Preguntas que cubre | Rel. | Fuente | Dist. | Evid. | **Total** | Nota |
|---|---|---|---|---|---|---|---|---|---|
| G1 | /blogs/guias/como-elegir-pala-de-padel | cómo elegir pala de pádel | 5: ¿Qué forma de pala elegir según tu nivel?; ¿Qué peso de pala de pádel conviene?; ¿Qué balance elegir?; ¿Carbono o fibra de vidrio?; ¿Cuándo cambiar de pala? | 38 | 30 | 14 | 9 | **91** | Intención informativa, distinta de la colección (compra). La caja de respuesta de la colección se queda corta y enlaza aquí. Evidencia: 23 palas del catálogo con forma, balance, peso y nivel. |
| G4 | /blogs/guias/como-elegir-raqueta-de-tenis | cómo elegir raqueta de tenis | 5: ¿Qué peso de raqueta elegir?; ¿Qué tamaño de cabeza?; ¿16x19 o 18x20?; ¿Balance a la cabeza o al mango?; ¿Qué grip? | 36 | 30 | 14 | 8 | **88** | Informativa. Evidencia: 18 raquetas de adulto con cabeza, peso y patrón. |
| G2 | /blogs/guias/pala-de-padel-codo-de-tenista | pala de pádel para codo de tenista | 4: ¿Qué pala usar si tienes epicondilitis?; ¿Qué peso y balance?; ¿Pala blanda o dura?; ¿Qué más ayuda además de la pala? | 32 | 30 | 18 | 6 | **86** | Intención distinta de toda la web. Hay palas ligeras en el catálogo (Nox AT10 Genius Ultralight, 300-325 g). Sin afirmaciones médicas: remite al fisioterapeuta. |
| G3 | /blogs/guias/palas-de-padel-2026 | palas de pádel 2026 | 4: ¿Qué palas de 2026 hay y para quién es cada una?; ¿Qué cambia en las palas 2026?; ¿Qué pala 2026 para nivel intermedio?; ¿Qué pala usan Coello, Lebrón y Tapia en 2026? | 32 | 30 | 14 | 4 | **80** | Riesgo: no puede ser un ranking de «mejores» sin pruebas propias. Se plantea como comparativa de los modelos 2026 en stock con datos de ficha. Evidencia: 12 palas 2026 disponibles en el catálogo. |
| G8 | /blogs/guias/pickleball-vs-padel | diferencias entre pickleball y pádel | 4: ¿Qué es el pickleball?; ¿En qué se diferencia del pádel?; ¿Qué pala de pickleball comprar para empezar?; ¿Qué es la zona de no volea? | 26 | 30 | 16 | 5 | **77** | La colección de pickleball tiene 5 palas. Evidencia limitada al catálogo y a las reglas básicas. |
| G7 | /blogs/guias/como-elegir-raqueta-de-squash | cómo elegir raqueta de squash | 4: ¿Qué peso de raqueta de squash?; ¿Balance alto o bajo?; ¿Qué pelota según tu nivel?; ¿Son obligatorias las gafas? | 24 | 30 | 16 | 5 | **75** | Solo 6 raquetas de squash en stock y sin pelotas ni gafas online. |
| G6 | /blogs/guias/cada-cuanto-encordar-raqueta | cada cuánto encordar la raqueta | 4: ¿Cada cuánto encordar?; ¿Qué tensión usar?; ¿Monofilamento o multifilamento?; ¿Cuánto cuesta encordar en MatchBallShop? | 30 | 10 | 18 | 5 | **63** | Servicio propio con taller, pero los datos (precio, recomendación de tensión) los tiene que dar el encordador: [VERIFY]. |
| G5 | /blogs/guias/zapatillas-padel-vs-tenis | diferencia entre zapatillas de pádel y de tenis | 3: ¿Se pueden usar zapatillas de tenis para pádel?; ¿En qué se diferencian las suelas?; ¿Y las de pista interior? | 22 | 10 | 12 | 6 | **50** | Solo 3 preguntas distintas: no llega a 4. Se pliega en /collections/zapatillas-de-padel-1 como nueva sección. |

**Silo propuesto:** un blog nuevo «Guías» en `/blogs/guias/`. Sustituye a los dos blogs vacíos (`/blogs/news` y `/blogs/blog-machball`), que salen del menú. Los artículos de Shopify llevan fecha visible y la plantilla de artículo admite el mismo bloque de respuesta y JSON-LD del paso 2.

## 6. Punto de control

**Propuesta: redactar las 5 primeras (G1, G4, G2, G3 y G8).** G7 y G6 quedan para una segunda tanda: G7 tiene poco catálogo y G6 depende de datos que solo tiene el encordador. G5 no se redacta como página (ver F-025).

**Estado (17-12-2026):** redactadas las 7. G1, G4, G2, G3 y G8 en la primera tanda; G6 y G7 en la segunda (`fanout-pages/cada-cuanto-encordar-raqueta.md` y `fanout-pages/como-elegir-raqueta-de-squash.md`). G6 deja el precio del encordado en `[VERIFY]`. G5 está plegada en `/collections/zapatillas-de-padel-1` (F-025). Las ampliaciones `partial` F-024 a F-027 están escritas en sus `changes/*.md`.

Pendiente de aprobación antes de escribir `fanout-pages/`.
