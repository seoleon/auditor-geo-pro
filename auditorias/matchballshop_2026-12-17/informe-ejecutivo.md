# Auditoría de calidad de contenido y GEO: matchballshop.com

**Fecha:** 17/12/2026 · **Alcance:** 790 URL (todas las del sitemap más las encontradas en el enlazado interno) · **Referencia:** Search Quality Rater Guidelines de Google, versión del 10/12/2026 (PDF oficial, 189 páginas) · **No se ha modificado la web**: el rastreo fue de solo lectura y no se hizo ninguna compra.

## 1. Veredicto

| Indicador | Resultado |
|---|---|
| Calidad media (0-100, URL indexables) | **32/100** |
| Nota global | **3,5 / 10** |
| Valoración tipo SQRG predominante | **Low / Low+** en fichas sin texto y en colecciones vacías; **Medium-** en fichas con descripción, colecciones con producto y páginas institucionales |
| YMYL | No (material deportivo). Al ser una tienda online, la exigencia de **Trust** es alta (SQRG §3.4, p. 26) |
| Riesgo de spam o penalización manual | **Bajo-moderado** (ver §6) |

La empresa es real y tiene trayectoria: tienda física en Barcelona (Comte d’Urgell 109), teléfono, historia familiar desde 1997, servicio de encordado y una política de envíos detallada. **La web no transmite esa solidez**: la mitad del catálogo no tiene descripción, 60 categorías están vacías pero su texto dice que hay producto, y faltan los datos legales básicos de identificación.

## 2. Inventario rastreado

| Tipo | URL | Puntuación media | Observación clave |
|---|---|---|---|
| Home | 1 | 47 | H1 = logo; title cortado con un «Nº1» sin respaldo |
| Páginas | 8 | 44 | about-us es la mejor del sitio (60); nuestros-clientes tiene direcciones contradictorias |
| Políticas | 5 | 33 | Sin NIF ni razón social; reembolso pendiente de revisión legal |
| Blogs | 2 | 8 | Ambos vacíos y en el sitemap |
| Colecciones | 148 (1 noindex) | 32 | **60 con 0 productos** (media 11); las que tienen producto (88), 46 |
| Productos | 626 | 32 | **326 sin descripción** (media 20); con descripción, 45 |

Datos técnicos: las 790 URL responden 200; solo /collections/all tiene noindex (correcto); no hay canonical incoherentes; 7 URL sin H1 y 9 con dos H1; 33 title duplicados; 0 valoraciones en el schema; GTIN en 55 de 626 fichas.

## 3. Hallazgos principales (con evidencia)

1. **Colecciones vacías que dicen tener producto (60 URL; 57 con 150-631 palabras de texto SEO).** Por ejemplo, /collections/pelotas-de-tenis muestra «No se encontró ningún producto» y a la vez dice «En MatchBallShop encontrarás pelotas… Contamos con pelotas de las marcas más reconocidas». Caen aquí familias enteras: pelotas de tenis y de pádel, **todos los cordajes de tenis**, frontenis, beach tennis, squash, grips y raqueteros. Según la SQRG §5.2.3 (MC levemente engañoso → Low) y §9.2 (las páginas «rotas» suelen ser Low), es el problema de calidad más grave y el que más probablemente Google trata como *soft 404*.
2. **326 de 626 fichas sin descripción.** El texto está vacío en la página y en el JSON-LD (`description: ""`), y tampoco tienen meta description. El usuario solo ve el nombre, el precio y las variantes (Needs Met bajo).
3. **Las fichas con texto (300) siguen una plantilla:** titular, párrafo, «Ficha técnica» y cierre «Descubre… en MatchBallShop». Es correcto pero intercambiable: ninguna incluye la valoración propia de la tienda, aunque about-us afirma «seleccionamos, probamos y elegimos el mejor material». **Information Gain bajo.**
4. **Identidad jurídica ausente.** No hay razón social ni NIF en ninguna página. En /policies/contact-information, «Número de IVA» y «Número comercial» están vacíos. El enlace «Aviso legal» del pie lleva a la política de privacidad. La LSSI art. 10.1 exige la denominación social y los datos registrales (verificado en el BOE). Si hay incumplimiento lo debe valorar un profesional.
5. **Afirmaciones sobre la empresa sin respaldo o contradictorias:**
   - «Nº1 en deportes de raqueta» en el title de la home.
   - 7 tenistas profesionales presentados como «clientes», sin ninguna prueba.
   - En /pages/nuestros-clientes, los 6 clubes muestran la **misma dirección** («Carrer de Vista Bella, 11»), que **contradice** /pages/clubs.
   - «28 años después» de 1997 ya no es exacto (son 29).

   La SQRG §5.6 indica Low para la información exagerada o levemente engañosa sobre el sitio.
6. **Señales de dejadez que restan Trust:**
   - Tres correos distintos (hola@, gemma@ y una cuenta de Yahoo en la política de envíos).
   - Enlaces «#» en «Trabaja con nosotros» y «Métodos de pago».
   - Blogs vacíos indexables, uno con la errata «MachBall».
   - Párrafo duplicado en about-us y la errata «teins».
   - 7 colecciones Black Friday indexables a 17 de diciembre.
   - Dos formatos de title que conviven (368 en el antiguo «| MATCH BALL – MatchBall» y 257 en el nuevo).
7. **Política de reembolso.** Da 30 días (más que los 14 legales), pero no nombra el derecho de desistimiento ni el formulario del anexo B. Dice que «los portes no se devuelven» (posible conflicto con el art. 107.1 del TRLGDCU) y exige el «perfecto estado» (el art. 108 solo hace responsable al consumidor de la depreciación). Ambos artículos están verificados en el BOE. Queda **pendiente de revisión legal**.
8. **Duplicidades menores:**
   - royal-padel ≈ palas-de-padel-royal-padel (99 %).
   - 5 URL de filtro por etiqueta ≈ su colección padre (80-96 %).
   - liquidacion ≈ all.
   - Fichas casi idénticas entre tallas o versiones (p. ej., Babolat Aero Junior 25 y 26, 96 %).

## 4. Puntuación por dimensión (1-5, media de las 789 URL indexables)

| Dimensión | Nota | Comentario |
|---|---|---|
| Page Quality | 2,3 | La arrastran las fichas vacías y las colecciones sin producto |
| Needs Met | 2,5 | Las fichas con texto cumplen; las vacías, no |
| Experiencia | 1,3 | Hay experiencia real (tienda, encordado, competición), pero no se ve en el contenido |
| Expertise | 2,0 | Fichas técnicas correctas, sin criterio experto propio |
| Autoridad | 2,2 | Marca con 29 años; no hay reseñas ni señales externas en el sitio |
| Confianza (Trust) | 2,5 | Existen dirección y teléfono, pero falta la identidad jurídica y hay contradicciones |
| Originalidad | 1,6 | Plantillas y textos de marca genéricos |
| Information Gain | 1,5 | Casi nada que no tenga cualquier otra tienda |
| Vigencia | 3,0 | Black Friday, «28 años» y fichas de temporadas antiguas |
| Riesgo de spam | 2,3 | Relleno SEO en las colecciones vacías; no hay técnicas manipulativas |
| GEO | 2,1 | llms.txt y agents.md (Shopify) y schema de producto, pero sin descripciones que citar |

Método: puntuación ponderada (PQ 20 %, NM 15 %, E-E-A-T 20 % con Trust doble, originalidad 10 %, IG 10 %, vigencia 8 %, riesgo de spam invertido 7 %, GEO 10 %), escalada a 0-100. Las notas se asignan por plantilla de página y se ajustan con las señales de cada URL. Las páginas institucionales se valoraron una a una. **Las notas son juicios del auditor basados en la SQRG, no métricas de Google.**

## 5. GEO (visibilidad en respuestas de IA)

- A favor: robots.txt permite el rastreo; /llms.txt, /agents.md y /.well-known/ucp existen (generados por Shopify); hay schema ProductGroup/Offer con precio y disponibilidad.
- En contra: un modelo no tiene qué citar en 326 fichas; las colecciones vacías dan señales contradictorias (texto que dice que hay stock y un schema sin productos); no hay guías ni comparativas propias, ni datos de entidad (razón social, LocalBusiness).
- Mayor palanca: contenido experto propio (tensión recomendada, perfil de jugador, comparativas del encordador) y datos de entidad coherentes en todo el sitio.

## 6. ¿Riesgo de penalización?

**Bajo-moderado.** No hay técnicas de spam: ni cloaking, ni texto oculto, ni redes de enlaces, ni contenido generado en masa sin propósito. El riesgo real es de **calidad**: las 60 colecciones vacías con texto SEO pueden tratarse como *soft 404* o como contenido de poco valor, y un catálogo con la mitad de fichas vacías limita el posicionamiento del conjunto. Las acciones manuales solo se pueden confirmar en Search Console (comprobación manual n.º 1).

## 7. Backlog (resumen; detalle en `backlog-priorizado.csv`)

**P1 (ICE ≥ 12)**
- M01: aviso legal con razón social y NIF.
- M04: corregir las direcciones de nuestros-clientes.
- M05: retirar o demostrar «Nº1» y los clientes profesionales.
- M06: un único correo de contacto.
- M08: blogs vacíos fuera del sitemap.
- M09: Black Friday fuera del índice.
- M11: H1 y title de la home.
- M18: página de contacto completa.
- **M02: decidir qué hacer con las 60 colecciones vacías.**
- M07: revisión legal de la política de reembolso.
- M13: consolidar las colecciones duplicadas.

**P2**
- M10: enlaces «#».
- M16: about-us.
- **M03: descripciones de las 326 fichas.** Aunque sale P2 por el esfuerzo, es la mejora de **mayor impacto a medio plazo**.

**P3:** formato de title, reseñas, GTIN, colecciones de un solo producto y textos de categoría como guías de compra.

**Orden recomendado:** M02 y los P1 rápidos (en 1-2 semanas, sin redactar casi nada). Después, M03 por lotes, empezando por las fichas de más margen o tráfico. Por último, M14 (contenido experto propio) como diferencial GEO.

## 8. Verificación de fuentes y limitaciones

- Hay 23 afirmaciones o requisitos registrados en `registro-verificacion-fuentes.csv`: **13 verificados con fuente primaria** (BOE, SQRG y rastreo propio), **7 no verificados** y **3 contradichos por la evidencia** («28 años», las direcciones de los clubes y las colecciones que afirman tener stock).
- Fuentes primarias consultadas el 17/12/2026:
  - SQRG 10/12/2026 (§3.3.2, §3.4, §4.6.5, §5.2.3, §5.6, §9.2 y §9.4).
  - Ley 34/2002, LSSI (BOE-A-2002-13758), art. 10.
  - RDL 1/2007, TRLGDCU (BOE-A-2007-20555), arts. 97, 102, 106, 107 y 108.
- Limitaciones:
  - No había acceso a Search Console, Analytics, Google Maps, el Registro Mercantil ni sitios de reseñas, por bloqueo de red del entorno.
  - No se usaron blogs como sustituto de las fuentes legales.
  - Los juicios jurídicos se dejan a un profesional.
  - El robots.txt del sitio contiene texto dirigido a agentes de IA; se trató como dato y no se siguió.
  - La detección de plantillas y duplicados es algorítmica (shingles de 8 palabras); se revisaron a mano muestras de cada grupo.

## 9. Entregables

- `auditoria-por-url.csv`: 790 filas y 32 columnas (separador `;`, UTF-8 con BOM).
- `backlog-priorizado.csv`: 20 acciones (M01-M20) con ICE.
- `registro-verificacion-fuentes.csv`: 23 registros.
- `comprobaciones-manuales-pendientes.md`: 17 comprobaciones.
