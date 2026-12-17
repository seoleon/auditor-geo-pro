# Colecciones nuevas: Natación y Tenis de mesa

Aprobado el 17-12-2026. No se ha aplicado. Todo se hace en el admin de Shopify.

**Por qué:** al retirar `/collections/liquidacion` (`_sitio-fusion-liquidacion-outlet.md`), varios productos se quedan sin ninguna colección enlazada. Además, las palas de tenis de mesa están hoy dentro de la colección de pickleball.

**Datos:** comprobados en vivo el 17-12-2026 con `/products.json`. Todos los productos tienen stock.

## 1. /collections/natacion

**Productos: 11**, todos con la etiqueta «natacion».

| Producto | Fabricante | Precio desde |
|---|---|---|
| Bañador de Natación Mujer Adidas Iconisea H Suit Negro | Adidas | 52,50 € |
| Bañador de Natación Mujer Adidas Colorblock 3 Stripes Team Power | Adidas | 27,00 € |
| Bañador de Natación Mujer Adidas Essentials 3 Stripes Tangerine | Adidas | 21,00 € |
| Bañador de Natación Speedo Boomstar Splice Aquashort AM | Speedo | 19,95 € |
| Bañador de Natación Hombre Adidas Block Trunk Negro | Adidas | 17,50 € |
| Bañador de Natación Mujer Adidas Essentials 3 Stripes Suit | Adidas | 17,50 € |
| Gafas de Natación Adidas Ripstream Starter Negro | Adidas | 17,50 € |
| Gorro de Natación Mujer Speedo Long Hair Cap | Speedo | 8,40 € |
| Gorro de Natación Adidas Adult Logo Cap Blanco | Adidas | 7,00 € |
| Gorro de Natación Junior Speedo Junior Silicone CAP | Speedo | 6,30 € |
| Gorro de Natación Aquarapid Silicona | Aquarapid | 4,97 € |

Hoy 7 están solo en la colección de marca Adidas y 4 solo en liquidación.

**Crear la colección** (Productos > Colecciones > Crear colección):

- Título: «Natación».
- Identificador: `natacion`.
- Tipo: automática. Condición: la etiqueta del producto es igual a `natacion`.
- Disponibilidad: Tienda online.

**Metafields** (plantilla de `_tema-03-colecciones.md`):

- **`custom.respuesta_pregunta`:** ¿Qué material de natación vende MatchBallShop?
- **`custom.respuesta`** (54 palabras):

  > En MatchBallShop hay bañadores, gorros y gafas de natación de Adidas, Speedo y Aquarapid, para hombre, mujer y niño. Se pueden comprar online con envío MRW en 24-48 h o recoger gratis en la tienda de C/ Comte d'Urgell, 109, en Barcelona. Es una sección pequeña: la tienda está especializada en deportes de raqueta.

- **`custom.datos_clave`:**
  - 11 productos: 6 bañadores, 4 gorros y 1 gafas.
  - Marcas: Adidas, Speedo y Aquarapid.
  - Gorro junior de Speedo para niños.
  - Recogida gratis en la tienda de Barcelona.
- **`custom.actualizado`:** fecha de publicación.

Los recuentos de los datos clave son los del 17-12-2026. Revísalos cuando cambie el stock, o quita las cifras para que no se queden desfasadas.

**Title:** Material de natación: bañadores, gorros y gafas | MatchBallShop

**Meta description:** Bañadores, gorros y gafas de natación Adidas, Speedo y Aquarapid. Envío MRW en 24-48 h o recogida gratis en la tienda de MatchBallShop en Barcelona. (149 caracteres)

**Enlaces que la apuntan:**

| Dónde | Texto |
|---|---|
| `/pages/deportes`, en la lista de deportes | Natación |
| Pie, columna 1 (`_tema-06-pie-menu-y-enlaces.md`, cambio 1) | Natación |
| `/collections/adidas`, en «Ver también» | Natación Adidas |

**No va en el menú principal.** El menú se organiza por deportes de raqueta, y la marca se define como «tienda especializada en deportes de raqueta» (`brand-facts.md`). Natación entra como sección secundaria y no cambia esa frase.

## 2. /collections/tenis-de-mesa

**Productos: 3.**

| Producto | Etiquetas hoy | Precio desde |
|---|---|---|
| Pala de Tenis de Mesa JOOLA Team Premium 5 Estrellas | Liquidacion, **Pickleball**, tenis de mesa | 24,90 € |
| Pala de Ping-Pong JOOLA Team School | Liquidacion, **Pickleball**, tenis de mesa | 14,90 € |
| Pelotas Joola Match 3 Estrellas | Joola, Liquidacion | 7,45 € |

**Pasos:**

1. **Sacar las palas de pickleball:** quitar la etiqueta «Pickleball» de las 2 palas de tenis de mesa.

   Es la etiqueta que las mete hoy en `/collections/pickleball` [VERIFY: condición de la colección pickleball en el admin]. Así pickleball queda con 6 productos, todos de pickleball.
2. **Pelotas:** añadir la etiqueta «tenis de mesa» a `pelotas-joola-match-3-estrellas` [VERIFY: confirmar que son pelotas de tenis de mesa; «3 estrellas» es la categoría habitual de las pelotas de competición de tenis de mesa, pero la ficha no lo dice].
3. **Crear la colección:**
   - Título: «Tenis de mesa».
   - Identificador: `tenis-de-mesa`.
   - Tipo: automática. Condición: la etiqueta del producto es igual a `tenis de mesa`.
   - Disponibilidad: Tienda online.
4. **Corregir el título de la pala escolar:** hoy es «Pala de Ping-Pong JOOLA Team School&nbsp;», con un `&nbsp;` pegado al final que se ve en el título de la pestaña y en los resultados de búsqueda. Dejarlo en «Pala de Ping-Pong JOOLA Team School».

   El identificador (`...-team-school-nbsp`) se puede dejar como está. Cambiarlo obliga a crear una redirección.

**Metafields:**

- **`custom.respuesta_pregunta`:** ¿Qué material de tenis de mesa vende MatchBallShop?
- **`custom.respuesta`** (47 palabras):

  > En MatchBallShop hay palas de tenis de mesa Joola, una para iniciación escolar y otra de gama premium de 5 estrellas, y pelotas Joola. Se pueden comprar online con envío MRW en 24-48 h o recoger gratis en la tienda de C/ Comte d'Urgell, 109, en Barcelona.

- **`custom.datos_clave`:**
  - 2 palas Joola: Team School (14,90 €) y Team Premium 5 Estrellas (24,90 €).
  - Pelotas Joola Match 3 Estrellas (7,45 €).
  - Recogida gratis en la tienda de Barcelona.

Los precios son los del 17-12-2026. Si cambian a menudo, quítalos de los datos clave.

**Title:** Tenis de mesa: palas y pelotas Joola | MatchBallShop

**Meta description:** Palas de tenis de mesa Joola para iniciación y de gama premium, y pelotas Joola Match. Envío MRW en 24-48 h o recogida gratis en Barcelona. (139 caracteres)

**Enlaces que la apuntan:**

| Dónde | Texto |
|---|---|
| `/pages/deportes` | Tenis de mesa |
| `/collections/pickleball`, en «Ver también» | Tenis de mesa |

Con 3 productos es una colección pequeña. Su función es que los productos tengan una página propia, no posicionar «tenis de mesa». No hace falta guía ni más texto que la caja de respuesta.

## 3. Otra etiqueta mal puesta

`pala-de-padel-joola-set-vivid-outdoor` es un set de pickleball, de tipo «Pickleball». Lleva la etiqueta «Padel» y por eso sale en `/collections/padel-1`. Además, su identificador empieza por «pala-de-padel».

- Quitar la etiqueta «Padel».
- El identificador se puede dejar: cambiarlo obliga a redirigir.

## Cambios en otros archivos

- `_tema-06-pie-menu-y-enlaces.md`, cambio 4: la fila de `pickleball` añade «Tenis de mesa → `/collections/tenis-de-mesa`».
- `_tema-06-pie-menu-y-enlaces.md`, cambio 1: el pie añade «Natación».
- `_sitio-fusion-liquidacion-outlet.md`: la tabla de productos sin colección queda resuelta con este archivo.
- `changes/collections-pickleball.md`: el `[VERIFY]` sobre las palas de tenis de mesa se sustituye por un enlace a la colección nueva (hecho).

Después de publicar, las dos colecciones nuevas entran solas en el sitemap de Shopify. Hay que volver a enviarlo en Google Search Console y Bing, y por IndexNow cuando se resuelva F-020.
