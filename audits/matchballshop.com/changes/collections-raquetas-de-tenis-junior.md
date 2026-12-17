# /collections/raquetas-de-tenis-junior

Fixes: F-010, F-011, F-006, F-008, F-005. Requiere la plantilla de `_tema-03-colecciones.md`.

Página revisada el 17-12-2026: sin cambios desde la auditoría.

## Antes

- H1: «Colección: Raquetas de tenis junior» (con «Colección:» oculto a la vista).
- Sin caja de respuesta. El texto empieza debajo de la rejilla de productos.
- JSON-LD: solo Organization. Sin fecha visible.

## Después: valores de los metafields

**Título de la colección (H1):** Raquetas de tenis junior

**`custom.respuesta_pregunta`:** ¿Qué raqueta de tenis necesita mi hijo o mi hija?

**`custom.respuesta`** (56 palabras):

> Elige la talla por la estatura del niño, no solo por la edad. Las raquetas de 17 a 21 pulgadas son para iniciación; las de 23 y 24, para jugadores en crecimiento; las de 25 y 26, para precompetición y competición infantil. Las pequeñas suelen ser de aluminio y las de 25 y 26, de grafito.

**`custom.datos_clave`:**

- Tallas de 17 a 26 pulgadas.
- Marcas disponibles: Head, Babolat, Wilson y Tecnifibre.
- Guía completa de tallas y materiales más abajo.
- Envío MRW a domicilio en 24-48 h; los pedidos hechos antes de las 16 h salen el mismo día.

**`custom.actualizado`:** 2026-12-17 (poner la fecha real de publicación)

## Nota sobre FAQPage

La página tiene dos preguntas con respuesta visible («¿Qué raqueta de tenis necesita mi hijo o mi hija?» y «¿Cómo saber qué raqueta necesita mi hij@?»). La regla pide la principal más 3 relacionadas, así que no se añade FAQPage hasta que el paso 3 añada al menos dos más. Corregir «hij@» por «hijo o hija».

## Resultado arriba de la página

```html
<h1 class="collection__title">Raquetas de tenis junior</h1>
<section id="answer" class="answer-box">
  <h2>¿Qué raqueta de tenis necesita mi hijo o mi hija?</h2>
  <p>Elige la talla por la estatura del niño, no solo por la edad. Las raquetas de 17 a 21 pulgadas son para iniciación; las de 23 y 24, para jugadores en crecimiento; las de 25 y 26, para precompetición y competición infantil. Las pequeñas suelen ser de aluminio y las de 25 y 26, de grafito.</p>
  <ul>
    <li>Tallas de 17 a 26 pulgadas.</li>
    <li>Marcas disponibles: Head, Babolat, Wilson y Tecnifibre.</li>
    <li>Guía completa de tallas y materiales más abajo.</li>
    <li>Envío MRW a domicilio en 24-48 h; los pedidos hechos antes de las 16 h salen el mismo día.</li>
  </ul>
  <p>Actualizado: <time datetime="2026-12-17">17/12/2026</time></p>
</section>
<!-- filtros y rejilla de productos -->
```

## Puntuación

| | Total | Extracción | Evidencia | Entidad | Datos estr. | Frescura | Rastreo | Fan-out |
|---|---|---|---|---|---|---|---|---|
| Antes | 36 | 10 | 6 | 5 | 2 | 2 | 8 | 3 |
| Después | 62 | 16 | 7 | 9 | 11 | 7 | 8 | 4 |

El rastreo se queda en 8 hasta que se resuelvan Bing e IndexNow (F-020, F-021). El H1 sigue siendo el nombre de la categoría y no una pregunta, porque es una página de venta.

**Lista para revisar y publicar** una vez aplicada la plantilla.

## Ampliación del paso 3 (F-024): tallas, prueba en casa y paso a adulto

Añadido el 17-12-2026. Cubre las subconsultas de `fanout-map.md` (S5): talla por estatura, prueba práctica, qué hacer entre dos tallas y cuándo pasar a raqueta de adulto. Con estas 4 preguntas visibles, la colección ya puede llevar FAQPage (plantilla de `_tema-03-colecciones.md`, paso 7).

### Tabla de tallas (`custom.tabla`)

Rangos de estatura y edad: guía de tallas junior de HEAD. Modelos: catálogo de MatchBallShop con stock el 17-12-2026.

| Talla | Estatura | Edad orientativa | Modelos en la tienda |
|---|---|---|---|
| 19" | 95-105 cm | 3-4 años | [Babolat Carlitos Junior 19](/products/raqueta-de-tenis-babolat-carlitos-junior-19), [HEAD Coco 19](/products/raqueta-head-coco-19-2024-1679), [HEAD Novak 19](/products/raqueta-head-novak-19-2024-1672) |
| 21" | 100-115 cm | 4-6 años | [Babolat Carlitos Junior 21](/products/raqueta-de-tenis-babolat-carlitos-junior-21), [HEAD IG Speed Jr 21 2026](/products/raqueta-de-tenis-head-ig-speed-jr-21-2026), [HEAD Extreme Jr 21](/products/raqueta-tenis-nino-head-extreme-jr-21) |
| 23" | 115-130 cm | 6-8 años | [Babolat Carlitos Junior 23](/products/raqueta-de-tenis-babolat-carlitos-junior-23) |
| 25" | 125-140 cm | 8-10 años | [HEAD Speed Jr 25 2026](/products/raqueta-de-tenis-head-speed-jr-25-2026), [HEAD Boom Jr 25 2026](/products/raqueta-de-tenis-junior-head-boom-jr-25-2026), [Wilson Blade 25 v10](/products/raqueta-de-tenis-wilson-blade-25-v10), [Babolat Aero Junior 25](/products/raqueta-de-tenis-junior-babolat-aero-junior-25) |
| 26" | 135-150 cm | 9-11 años | [HEAD Speed Jr 2026](/products/raqueta-de-tenis-head-speed-jr-2026), [Wilson Blade 26 v10](/products/raqueta-de-tenis-wilson-blade-26-v10), [Babolat Carlitos Junior 26](/products/raqueta-de-tenis-junior-babolat-carlitos-junior-26), [Babolat Pure Aero Junior 26](/products/raqueta-tenis-babolat-pure-aero-junior-26-gen9), [Tecnifibre Tempo 26](/products/raqueta-de-tenis-tecnifibre-tempo-26-1315) |

Nota bajo la tabla: «Cada marca usa rangos algo distintos. Por ejemplo, Babolat indica 105-115 cm para su Carlitos Junior 19 y 145-155 cm para la 26. Si la ficha del modelo da otro rango, manda la ficha.»

[VERIFY: la ficha de la Babolat Aero Junior 26 indica 130-140 cm y 9-11 años, que son los datos de la talla 25. Revisar la ficha antes de publicar.]

### Preguntas (`custom.faq`)

```json
[
  {
    "q": "¿Qué talla de raqueta corresponde a cada estatura?",
    "a": "Como referencia de HEAD: 19 pulgadas de 95 a 105 cm, 21 de 100 a 115 cm, 23 de 115 a 130 cm, 25 de 125 a 140 cm y 26 de 135 a 150 cm. Cada marca da rangos algo distintos, así que conviene mirar también la ficha de cada modelo."
  },
  {
    "q": "¿Cómo se comprueba en casa que la talla es la correcta?",
    "a": "El niño, de pie, sujeta la raqueta por el mango con el brazo estirado y pegado al cuerpo, apuntando al suelo. Si el marco roza el suelo o queda justo por encima, la talla es correcta. Si la raqueta choca contra el suelo y obliga a doblar el brazo, es demasiado grande."
  },
  {
    "q": "Si mi hijo está entre dos tallas, ¿cuál elijo?",
    "a": "La más pequeña. Una raqueta corta y ligera le deja mover el brazo con técnica; una demasiado grande pesa más y hace que el golpe salga tarde. La guía de HEAD avisa de que comprar una talla más «para que le dure» es un error común."
  },
  {
    "q": "¿Cuándo pasar a una raqueta de adulto?",
    "a": "Cuando la de 26 pulgadas se le queda corta, normalmente pasados los 150 cm de estatura y entre los 11 y los 13 años. Para el paso conviene una raqueta de adulto ligera, de 255 a 275 g sin cordaje (el rango de iniciación de la guía de Decathlon), antes que un modelo de competición."
  }
]
```

Cada respuesta empieza por la respuesta directa y se entiende sola, sin el resto de la página.

**FAQPage resultante:** la pregunta principal («¿Qué raqueta de tenis necesita mi hijo o mi hija?») más estas 4. Sustituye a la «Nota sobre FAQPage» de arriba.

### Fuentes

- HEAD, guía para elegir raqueta de tenis junior (tallas por estatura y edad; prueba del brazo estirado; no comprar una talla más grande): https://www.head.com/es_ES/rs/stories/how-to-choose-a-junior-tennis-racket (consultado el 17-12-2026)
- Decathlon, cómo elegir una raqueta de tenis para niños (entre dos tallas, la menor): https://www.decathlon.es/es/c/htc/como-elegir-una-raqueta-de-tenis-para-ninos_cd11afbf-cd82-4094-b592-cd15d10925fa (consultado el 17-12-2026)
- Babolat, fichas de las raquetas junior (rangos de estatura de la 26): https://www.babolat.com/es/pure-drive-junior-26-gen11/100-140531.html (consultado el 17-12-2026)
- Fichas de producto de MatchBallShop enlazadas en la tabla.

Antes de publicar, abrir cada fuente y confirmar que sigue diciendo lo que se cita. Las cifras salen de los extractos de búsqueda de esta sesión.

### Puntuación prevista con la ampliación

| | Total | Extracción | Evidencia | Entidad | Datos estr. | Frescura | Rastreo | Fan-out |
|---|---|---|---|---|---|---|---|---|
| Después del paso 2 | 62 | 16 | 7 | 9 | 11 | 7 | 8 | 4 |
| Con F-024 | 76 | 22 | 12 | 9 | 15 | 7 | 8 | 5 |

Sigue en la banda «fixable». Para llegar a 80 faltan Bing e IndexNow (rastreo) y una firma de autor o del equipo de la tienda (entidad).
