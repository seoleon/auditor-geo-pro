# Colecciones vacías y de Black Friday (F-007)

Decisiones del 17-12-2026. Nada de esto se ha aplicado; todo se hace en el admin de Shopify.

**Resumen del estado actual:**

- 59 de las 143 colecciones del sitemap tienen 0 productos (comprobado en vivo con `/collections/<handle>/products.json`).
- La auditoría del paso 1 contaba 10, pero solo miraba las 50 URLs de su alcance.
- 41 de las 59 están en el menú principal, así que se enlazan desde las 914 páginas del sitio.

| Grupo | Colecciones | Decisión |
|---|---|---|
| A. Consumibles: pelotas, cordajes, grips, presurizadores, protectores, toallas y gafas | 28 | Se darán de alta online. Mientras tanto, fuera del menú y con `noindex` automático |
| B. Frontenis y beach tennis | 4 | No se venden: retirar y redirigir a `/pages/deportes` |
| C. Marcas, tallas infantiles y colecciones sobrantes sin stock | 24 | Retirar y redirigir a la colección madre |
| D. Zapatillas de squash | 1 | Corregir la etiqueta de los 3 productos que ya existen |
| E. Black Friday | 2 vacías (más 5 con productos) | Una sola URL anual, `/collections/black-friday`; las otras 6 redirigen a ella |

**Cómo se retira una colección (grupos B, C y E):**

1. Productos > Colecciones > abrir la colección > Publicación: desmarcar «Tienda online». No se borra, así se puede deshacer.
2. Contenido > Menús > Redirecciones de URL > Crear: de `/collections/<handle>` a su destino.

Shopify solo aplica una redirección cuando la URL de origen da 404. Por eso hay que despublicar primero. Al despublicar, Shopify también la saca del sitemap.

## Regla del tema para cualquier colección vacía

Ya está en `_sitio-rastreo-y-catalogo.md`. Va en el `<head>` de `layout/theme.liquid`. **Usa la versión combinada de `_tema-06-pie-menu-y-enlaces.md`, cambio 8**, que también cubre los filtros por etiqueta (F-034) y evita dos etiquetas `robots`. La regla sola es:

```liquid
{%- if template contains 'collection' and collection.all_products_count == 0 -%}
  <meta name="robots" content="noindex, follow">
{%- endif -%}
```

Con esta regla, una colección pierde el `noindex` en cuanto recibe productos. No hay que acordarse de quitarlo. Cubre el grupo A y cualquier colección que se quede vacía en el futuro.

## A. Consumibles (28): se darán de alta online

Hasta que haya stock online:

1. Quitar estos enlaces del menú principal. Hay 26: dos de las colecciones no están en el menú.
2. Quitar el enlace «Pelotas» de `/pages/productos`.
3. Dejar las colecciones publicadas. La regla del tema les pone `noindex`.

Cuando se carguen los productos, revisar que la condición de cada colección automática recoge el tipo y la marca correctos. Después, volver a añadirlas al menú.

| Colección | Enlazada desde |
|---|---|
| `cordajes-1` | menú («Cordajes de Tenis») |
| `cordajes-de-squash` | menú («Cordajes de Squash») |
| `cordajes-squash-tecnifibre` | menú («Cordajes de Squash Tecnifibre») |
| `cordajes-tenis-babolat` | menú («Cordajes de Tenis Babolat») |
| `cordajes-tenis-head` | menú («Cordajes de Tenis Head») |
| `cordajes-tenis-luxilon` | menú («Cordajes de Tenis Luxilon») |
| `cordajes-tenis-tecnifibre` | menú («Cordajes de Tenis Tecnifibre») |
| `cordajes-tenis-volkl` | menú («Cordajes de Tenis Volkl») |
| `cordajes-tenis-wilson` | ninguno |
| `gafas-de-squash` | menú («Gafas de Squash») |
| `grips-de-squash` | menú («Grips de Squash») |
| `grips-y-overgrips-de-padel` | menú («Grips y Overgrips de Padel») |
| `grips-y-overgrips-tenis` | menú («Grips y Overgrips Tenis») |
| `pelotas-de-padel` | menú («Pelotas de Padel») |
| `pelotas-de-padel-adidas` | ninguno |
| `pelotas-de-padel-head` | menú («Pelotas de Padel Head») |
| `pelotas-de-squash` | menú («Pelotas de Squash») |
| `pelotas-de-tenis` | menú («Pelotas de Tenis»), `/pages/productos` |
| `pelotas-de-tenis-babolat` | menú («Pelotas de Tenis Babolat») |
| `pelotas-de-tenis-dunlop` | menú («Pelotas de Tenis Dunlop») |
| `pelotas-de-tenis-head` | menú («Pelotas de Tenis Head») |
| `pelotas-de-tenis-tecnifibre` | menú («Pelotas de Tenis Tecnifibre») |
| `pelotas-de-tenis-wilson` | menú («Pelotas de Tenis Wilson») |
| `pelotas-padel-wilson` | menú («Pelotas de Padel Wilson») |
| `pelotas-squash-dunlop` | menú («Pelotas de Squash Dunlop») |
| `presurizadores-de-padel` | menú («Presurizadores de Padel») |
| `protectores-de-padel` | menú («Protectores de Padel») |
| `toallas-de-padel` | menú («Toallas de Padel») |

**Por qué importan:**

- Son compras recurrentes y responden a consultas que hoy no cubre ninguna página del sitio: «qué cordaje poner», «pelotas de pádel», «overgrip».
- `/pages/servicios` ofrece encordado en 24 horas. Tener los cordajes online da a esa página algo que enlazar.
- Al cargarlos, cada colección necesita su caja de respuesta (plantilla de `_tema-03-colecciones.md`).
- El paso 3 (`fanout-map.md`) ya proponía una guía de cordajes. Se puede escribir cuando haya producto.

`/collections/cordajes-tenis-luxilon` sigue en este grupo, aunque `/collections/luxilon-150` (página de marca) se redirige en el grupo C. Si vuelven los cordajes Luxilon, se vuelve a publicar la página de marca.

## B. Frontenis y beach tennis (4): retirar

| Colección | Enlazada desde | Redirigir a |
|---|---|---|
| `frontenis` | menú («Frontenis»), `/pages/deportes` | `/pages/deportes` |
| `raquetas-de-frontenis` | menú («Raquetas de Frontenis») | `/pages/deportes` |
| `beach-tennis` | menú («Ver más») | `/pages/deportes` |
| `palas-de-beach-tennis` | menú («Palas de Beach Tennis») | `/pages/deportes` |

Además:

- Quitar del menú los 4 enlaces. La columna de beach tennis desaparece entera.
- Quitar «Frontenis» de `/pages/deportes`.
- `_tema-06-pie-menu-y-enlaces.md` (cambio 3) renombraba el «Ver más» de beach tennis. Ese cambio ya no aplica.

Revisar también el texto de la home, de `/pages/deportes` y de `llms-propuesto.txt`. Si mencionan frontenis o beach tennis como deportes que se venden, quitarlos [VERIFY: ¿se ofrece algún servicio de frontenis en la tienda física?].

## C. Marcas y otras sin stock (24): retirar y redirigir a la madre

| Colección | Enlazada desde | Redirigir a | Productos en el destino |
|---|---|---|---|
| `raquetas-de-tenis-yonex` | menú («Raquetas Yonex») | `/collections/raquetas-de-tenis-2` | 103 |
| `raquetas-de-tenis-prince` | ninguno | `/collections/raquetas-de-tenis-2` | 103 |
| `raquetas-de-squash-dunlop` | menú («Raquetas de Squash Dunlop») | `/collections/raquetas-de-squash-1` | 6 |
| `raquetas-de-squash-karakal` | menú («Raquetas de Squash Karakal») | `/collections/raquetas-de-squash-1` | 6 |
| `karakal` | `/pages/marcas` | `/pages/marcas` | – |
| `luxilon-150` | `/pages/marcas` | `/pages/marcas` | – |
| `msv` | `/pages/marcas` | `/pages/marcas` | – |
| `zapatillas-de-squash-salming` | menú («Zapatillas de Squash Salming») | `/collections/zapatillas-de-squash-1` | 3 tras corregir la etiqueta de las Novaflight |
| `zapatillas-de-squash-head` | menú («Zapatillas de Squash Head») | `/collections/zapatillas-de-squash-1` | 3 tras corregir la etiqueta de las Novaflight |
| `zapatillas-de-tenis-babolat` | menú («Zapatillas Tenis Babolat») | `/collections/zapatillas-de-tenis-1` | 58 |
| `paleteros-y-mochilas-de-padel-babolat` | menú («Paleteros y Mochilas Babolat») | `/collections/paleteros-y-mochilas-de-padel` | 33 |
| `ropa-de-padel-nino` | menú («Ropa de Padel Niño») | `/collections/ropa-de-padel` | 90 |
| `ropa-de-tenis-ninos` | ninguno | `/collections/ropa-tenis` | 94 |
| `blog` | ninguno | `/blogs/blog-machball` | – |
| `clubs` | ninguno | `/pages/clubs` | – |
| `mochilas-y-bolsas-de-tenis-dunlop` | ninguno | `/collections/mochilas-y-bolsas-de-tenis` | 30 |
| `mochilas-y-bolsas-de-tenis-solinco` | ninguno | `/collections/mochilas-y-bolsas-de-tenis` | 30 |
| `mochilas-y-bolsas-de-tenis-tecnifibre` | menú («Tecnifibre») | `/collections/mochilas-y-bolsas-de-tenis` | 30 |
| `mochilas-y-bolsas-de-tenis-volkl` | ninguno | `/collections/mochilas-y-bolsas-de-tenis` | 30 |
| `mochilas-y-bolsas-de-tenis-yonex` | menú («Yonex») | `/collections/mochilas-y-bolsas-de-tenis` | 30 |
| `raqueteros-de-tenis-dunlop` | ninguno | `/collections/raqueteros-de-tenis` | 13 |
| `raqueteros-de-tenis-solinco` | ninguno | `/collections/raqueteros-de-tenis` | 13 |
| `raqueteros-de-tenis-tecnifibre` | ninguno | `/collections/raqueteros-de-tenis` | 13 |
| `raqueteros-de-tenis-volkl` | ninguno | `/collections/raqueteros-de-tenis` | 13 |

**Además:**

- **Menú:** quitar los 10 enlaces de este grupo que están en el menú.
- **`/pages/marcas`:** quitar los logotipos de Karakal, Luxilon y MSV, que hoy enlazan a estas colecciones vacías.
- **`/collections/raquetas-de-tenis-2`:** su texto actual nombra Yonex y Prince, que no tienen stock. La propuesta de `changes/collections-raquetas-de-tenis-2.md` ya no las menciona, pero confirmar que no queden en la descripción publicada.
- **`blog` y `clubs`:** son colecciones creadas por error, con el mismo nombre que el blog y que la página de clubs. Se redirigen a esas páginas.
- **Las 2 de zapatillas de squash** apuntan a `/collections/zapatillas-de-squash-1`, que tendrá 3 productos después del grupo D. Si se aplican antes que D, la madre sigue vacía y con `noindex`, pero la redirección sigue siendo correcta.

## D. Zapatillas de squash (1)

`/collections/zapatillas-de-squash-1` está en el menú y vacía. Sí hay producto: 3 Adidas Novaflight 2 (hombre, mujer y unisex) con las etiquetas «Liquidacion, Outlet, Zapatillas Outlet», pero sin la de squash.

Hay que añadirles la etiqueta que use la condición de la colección [VERIFY: condición de la colección en el admin; probablemente «Squash» o «Zapatillas Squash»]. Con eso la colección vuelve a tener productos y pierde el `noindex` sola.

## E. Black Friday: una URL fija cada año

| Colección | Productos hoy |
|---|---|
| `black-friday` | 9 |
| `palas-de-padel-black-friday` | 0 |
| `paleteros-de-padel-black-friday` | 0 |
| `raquetas-de-tenis-black-friday` | 4 |
| `raqueteros-de-tenis-black-friday` | 1 |
| `squash-black-friday` | 2 |
| `zapatillas-black-friday` | 2 |


1. **`/collections/black-friday`**:
   - Fuera de campaña, despublicarla y crear la redirección `/collections/black-friday` → `/collections/outlet`.
   - Cuando vuelva la campaña, publicarla otra vez con la misma URL. Mientras la colección esté publicada, Shopify la sirve y no aplica la redirección, así que no hace falta borrarla.
   - Así la URL acumula enlaces y señales año tras año.
2. **Las otras 6**: despublicarlas y redirigir cada una a `/collections/black-friday`.

   Fuera de campaña eso encadena dos redirecciones (subcolección → black-friday → outlet). Google las sigue sin problema, y la cadena desaparece cuando black-friday está publicada.
3. **Los 18 productos de las colecciones con stock** siguen en sus colecciones de categoría. No se pierde ninguno.

## Después de aplicarlo

- Comprobar con `curl -sI` que cada URL retirada devuelve 301 a su destino.
- Volver a rastrear con Screaming Frog y comprobar:
  - 0 enlaces del menú a colecciones vacías;
  - 34 URLs menos en el sitemap. Las 28 del grupo A siguen en él, con `noindex`, hasta que tengan stock.
- Volver a enviar el sitemap en Google Search Console y en Bing Webmaster Tools. Por IndexNow, cuando se resuelva F-020.

## Recuento

| | Colecciones |
|---|---|
| Enlaces que salen del menú principal | 40 |
| Colecciones que se despublican y redirigen | 34 (4 del grupo B, 24 del C y 6 de Black Friday) |
| Colecciones que se quedan publicadas con `noindex` hasta tener stock | 28 (grupo A) |
| Colecciones que se arreglan con una etiqueta | 1 (grupo D) |
