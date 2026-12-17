# Pie, menú, enlaces internos, migas de pan y meta descriptions

Fixes: F-029, F-030, F-031, F-032 (la parte que no necesita aprobación), F-035, F-036. Sale del rastreo de Screaming Frog (`crawl-screaming-frog.md`). F-033 está en `alt-imagenes-productos.csv` y `alt-imagenes-aplicar.mjs`.

Nada de esto se ha aplicado. Todo se hace desde el admin de Shopify o el editor de código del tema. Haz una copia del tema antes (Tienda online > Temas > Acciones > Duplicar).

Recuentos de productos por colección comprobados en vivo el 17-12-2026 con `/collections/<handle>/products.json`.

## Cambio 1 (F-029): menú del pie

Tienda online > Navegación > menú del pie. Hoy tiene 4 columnas. Los cambios:

| Columna | Enlace hoy | Destino hoy | Cambio |
|---|---|---|---|
| 1 | Quiénes somos | `/pages/about-us` | Ninguno |
| 1 | Club & nuestros clientes | `/pages/nuestros-clientes` | Ninguno |
| 1 | Trabaja con nosotros | Vacío (`#`) | Quitar, o enlazar a una página de empleo si existe [VERIFY: ¿hay ofertas o un email para candidaturas?] |
| 1 | Nuestro compromiso | `/policies/privacy-policy` | Quitar: duplica «Política de privacidad» |
| 1 | Contacto | `/pages/contacto` | Quitar de esta columna: ya está en la 2 |
| 1 | (nuevo) Servicios | – | Añadir: `/pages/servicios` (F-030) |
| 1 | (nuevo) Marcas | – | Añadir: `/pages/marcas` (F-030) |
| 1 | (nuevo) Deportes | – | Añadir: `/pages/deportes` (F-030) |
| 1 | (nuevo) Natación | – | Añadir: `/collections/natacion` (`_sitio-natacion-y-tenis-de-mesa.md`) |
| 2 | Envíos y devoluciones | `/policies/shipping-policy` | Ninguno |
| 2 | Métodos de pago | Vacío (`#`) | Enlazar a una página nueva `/pages/metodos-de-pago` [VERIFY: métodos de pago aceptados] o quitar |
| 2 | Contacto | `/pages/contacto` | Ninguno |
| 2 | Consulta tu pedido | Cuenta de cliente de Shopify | Ninguno (enlace de cuentas de cliente) |
| 3 | Aviso legal | `/policies/privacy-policy` | Configuración > Políticas > **Aviso legal**: rellenarla [VERIFY: razón social, NIF, domicilio y registro] y enlazar a `/policies/legal-notice` |
| 3 | Política de privacidad | `/policies/privacy-policy` | Ninguno |
| 3 | Política de cookies | `/policies/` (**404**) | Crear la página `/pages/politica-de-cookies` [VERIFY: texto de la política de cookies] y enlazarla |
| 4 | Instagram | instagram.com/matchballshop | Ninguno |

En la barra inferior del pie, el enlace «e-mpact.es» apunta a `http://e-mpact.es/` y responde con una redirección 301. Cambia la URL por la de destino final, con https [VERIFY: comprobar en el navegador adónde redirige]. Está en el bloque de texto del pie del editor del tema.

«Preferencias de cookies» también sale en el HTML como enlace vacío. Es el enlace de preferencias del banner de cookies de Shopify. Si al pulsarlo se abre el panel de cookies, no hay que tocarlo [VERIFY: probarlo en la tienda].

Resultado: 914 enlaces rotos (uno por página) y 4 enlaces vacíos menos en cada página.

## Cambio 2 (F-030): texto alternativo del carrusel de la home

Los 4 accesos de la home a `/pages/deportes`, `/pages/marcas`, `/pages/servicios` y `/pages/productos` son imágenes enlazadas sin `alt`. Para un buscador o un asistente, son enlaces sin texto. En el editor del tema, en la sección «media banner» de la home, abre cada imagen y rellena su texto alternativo (Contenido > Archivos > imagen > Texto alternativo):

| Imagen | Enlaza a | Texto alternativo |
|---|---|---|
| `deportes.png` | `/pages/deportes` | Deportes de raqueta: tenis, pádel, squash y pickleball |
| `marcas.png` | `/pages/marcas` | Marcas de tenis, pádel y squash en MatchBallShop |
| `servicios.png` | `/pages/servicios` | Servicios de la tienda: encordado de raquetas, reparación y raquetas de prueba |
| `productos.png` | `/pages/productos` | Productos de tenis, pádel y squash |

Si la sección permite un título o un botón por diapositiva, añade además un texto visible con las mismas palabras. Un enlace con texto pesa más que una imagen con `alt`.

## Cambio 3 (F-031): textos del menú principal

Tienda online > Navegación > menú principal. Seis enlaces tienen un texto que no dice adónde llevan:

| Texto hoy | Destino | Texto nuevo |
|---|---|---|
| Ver más | `/collections/padel-1` | Todo el pádel |
| Ver más | `/collections/tenis` | Todo el tenis |
| Ver más | `/collections/squash-1` | Todo el squash |
| Ver más | `/collections/beach-tennis` | Quitar el enlace: beach tennis se retira (`_sitio-colecciones-vacias.md`, grupo B) |
| Head, Tecnifibre, Babolat, Wilson, Yonex | `/collections/mochilas-y-bolsas-de-tenis-<marca>` | Mochilas de tenis Head, Mochilas de tenis Tecnifibre, y así con cada marca |

Los 40 enlaces del menú a colecciones vacías se quitan según `_sitio-colecciones-vacias.md` (F-007, aprobado el 17-12-2026).

## Cambio 4 (F-031 y F-032): bloque «Ver también» en las colecciones

Hoy ninguna colección enlaza a otra desde el contenido. Hay que crear un metafield y una sección que lo pinte debajo de la caja de respuesta de `_tema-03-colecciones.md`.

**Metafield:** Configuración > Datos personalizados > Colecciones > Añadir definición.

- Nombre: «Ver también».
- Clave: `custom.ver_tambien`.
- Tipo: **Enlace**, lista de valores. Cada enlace guarda un texto y una URL.

**Código:** en `sections/main-collection-product-grid.liquid`, justo después de la caja de respuesta que añade `_tema-03-colecciones.md`:

```liquid
{%- assign ver_tambien = collection.metafields.custom.ver_tambien.value -%}
{%- if ver_tambien != blank -%}
<nav class="ver-tambien page-width" aria-label="Ver también">
  <h2>Ver también</h2>
  <ul>
    {%- for enlace in ver_tambien -%}
    <li><a href="{{ enlace.url }}">{{ enlace.text | escape }}</a></li>
    {%- endfor -%}
  </ul>
</nav>
{%- endif -%}
```

**Valores por colección.** Solo se enlazan colecciones con productos. Entre paréntesis, los productos que tenían el 17-12-2026. Las guías del paso 3 se añaden cuando estén publicadas.

| Colección | Enlaces de «Ver también» (texto → URL) |
|---|---|
| `palas-de-padel` (62) | Palas de pádel Babolat → `/collections/palas-de-padel-babolat` (11); Palas de pádel Bullpadel → `/collections/palas-de-padel-bullpadel` (11); Palas de pádel Nox → `/collections/palas-de-padel-nox` (10); Palas de pádel Wilson → `/collections/palas-de-padel-wilson` (9); Palas de pádel Head → `/collections/palas-de-padel-head` (6); Palas de pádel Adidas → `/collections/palas-de-padel-adidas` (5); Paleteros de pádel → `/collections/paleteros-y-mochilas-de-padel` (33); Encordado y reparación en la tienda → `/pages/servicios`; *después de publicar:* Cómo elegir pala de pádel → `/blogs/guias/como-elegir-pala-de-padel`; Palas de pádel 2026 → `/blogs/guias/palas-de-padel-2026` |
| `padel-1` (250 o más) | Palas de pádel → `/collections/palas-de-padel`; Zapatillas de pádel → `/collections/zapatillas-de-padel-1` (54); Ropa de pádel → `/collections/ropa-de-padel` (90); Paleteros de pádel → `/collections/paleteros-y-mochilas-de-padel`; Accesorios de pádel → `/collections/accesorios-de-padel` (6); Pickleball → `/collections/pickleball` (8) |
| `zapatillas-de-padel-1` (54) | Zapatillas de pádel Adidas → `/collections/zapatillas-de-padel-adidas` (13); Zapatillas de pádel K-Swiss → `/collections/zapatillas-de-padel-k-swiss` (13); Zapatillas de pádel Wilson → `/collections/zapatillas-de-padel-wilson` (13); Zapatillas de pádel Babolat → `/collections/zapatillas-de-padel-babolat` (8); Zapatillas de pádel Bullpadel → `/collections/zapatillas-de-padel-bullpadel` (6); Zapatillas de tenis → `/collections/zapatillas-de-tenis-1` |
| `tenis` (250 o más) | Raquetas de tenis → `/collections/raquetas-de-tenis-2` (103); Raquetas de tenis junior → `/collections/raquetas-de-tenis-junior` (31); Zapatillas de tenis → `/collections/zapatillas-de-tenis-1` (58); **Ropa de tenis → `/collections/ropa-tenis` (94)**; Raqueteros de tenis → `/collections/raqueteros-de-tenis` (13); Mochilas y bolsas de tenis → `/collections/mochilas-y-bolsas-de-tenis` (30); Accesorios de tenis → `/collections/accesorios-tenis` (17); Encordado de raquetas → `/pages/servicios` |
| `raquetas-de-tenis-2` (103) | Raquetas de tenis Head → `/collections/raquetas-de-tenis-head` (37); Raquetas de tenis Babolat → `/collections/raquetas-de-tenis-babolat` (32); Raquetas de tenis Wilson → `/collections/raquetas-de-tenis-wilson` (20); Raquetas de tenis Tecnifibre → `/collections/raquetas-de-tenis-tecnifibre` (8); Raquetas de tenis junior → `/collections/raquetas-de-tenis-junior`; Encordado en 24 horas y raquetas de prueba → `/pages/servicios`; *después de publicar:* Cómo elegir raqueta de tenis → `/blogs/guias/como-elegir-raqueta-de-tenis` |
| `raqueteros-de-tenis` (13) | **Raqueteros Head → `/collections/raqueteros-de-tenis-head` (5)**; **Raqueteros Babolat → `/collections/raqueteros-de-tenis-babolat` (4)**; **Raqueteros Wilson → `/collections/raqueteros-de-tenis-wilson` (4)**; Mochilas y bolsas de tenis → `/collections/mochilas-y-bolsas-de-tenis` |
| `ropa-tenis` (94) | **Ropa de tenis de hombre → `/collections/ropa-de-tenis-hombre` (54)**; **Ropa de tenis de mujer → `/collections/ropa-de-tenis-mujer` (68)**; Zapatillas de tenis → `/collections/zapatillas-de-tenis-1` |
| `ropa-de-padel` (90) | Ropa de pádel de hombre → `/collections/ropa-de-padel-hombre` (66); Ropa de pádel de mujer → `/collections/ropa-de-padel-mujer` (62); Ropa de tenis → `/collections/ropa-tenis` |
| `pickleball` (6 tras sacar las palas de tenis de mesa) | Palas de pádel → `/collections/palas-de-padel`; Tenis de mesa → `/collections/tenis-de-mesa`; *después de publicar:* Pickleball vs pádel → `/blogs/guias/pickleball-vs-padel` |

En negrita, las colecciones que hoy no tienen ningún enlace interno (F-032). Con esta tabla y el cambio 5 quedan enlazadas todas las huérfanas con productos, salvo las que necesitan aprobación (ver abajo).

## Cambio 5 (F-032): menú principal

| Dónde | Añadir | Destino |
|---|---|---|
| Tenis | Ropa de tenis | `/collections/ropa-tenis` (94 productos; hoy no está en el menú, aunque «Ropa de pádel» sí) |
| Tenis > Ropa de tenis | Hombre, Mujer | `/collections/ropa-de-tenis-hombre`, `/collections/ropa-de-tenis-mujer` |
| Primer nivel o cabecera | Novedades | `/collections/productos-nuevos` (129 productos) |

`ropa-tenis`, `ropa-de-tenis-hombre` y `ropa-de-tenis-mujer` son subconjuntos de `/collections/ropa` (167 productos), igual que `ropa-de-padel`. No compiten por la misma consulta, porque una busca ropa de tenis y la otra ropa deportiva en general. Enlazarlas no crea canibalización.

**Fuera de este archivo:**

- `/collections/liquidacion`: aprobado fusionarla en outlet. Los pasos están en `_sitio-fusion-liquidacion-outlet.md`.
- Las colecciones de Black Friday (6 con productos) son de temporada. Lo normal es dejarlas sin enlazar fuera de campaña. Entran en la decisión de F-007.
- `/collections/mas-vendidos` tiene 3 productos. Enlazarla mostraría una lista pobre. Mejor rellenarla o dejarla.

## Cambio 6 (F-036): miga de pan visible en las fichas de producto

Las fichas se enlazan con URL directa (`/products/<handle>`), así que hoy el objeto `collection` está vacío en ellas. Por eso el BreadcrumbList de `_tema-04-fichas-producto.md` solo tiene dos niveles. Con una colección principal por producto, cada ficha enlaza hacia arriba a su colección. Eso sube la profundidad de las 104 fichas que hoy están a 4 clics o más, y la miga visible respalda el schema.

**Metafield:** Configuración > Datos personalizados > Productos.

- Nombre: «Colección principal».
- Clave: `custom.coleccion_principal`.
- Tipo: Colección (referencia).

Rellénalo empezando por las fichas de palas, raquetas y zapatillas. Si queda vacío, el código usa la primera colección del producto que no sea de liquidación, outlet, novedades ni Black Friday.

**Snippet nuevo `snippets/miga-producto.liquid`:**

```liquid
{%- liquid
  assign miga = product.metafields.custom.coleccion_principal.value
  if miga == blank
    for c in product.collections
      unless c.handle contains 'black-friday' or c.handle == 'liquidacion' or c.handle == 'outlet' or c.handle == 'productos-nuevos' or c.handle == 'mas-vendidos' or c.handle == 'all'
        assign miga = c
        break
      endunless
    endfor
  endif
-%}
<nav class="miga page-width" aria-label="Miga de pan">
  <a href="{{ routes.root_url }}">Inicio</a>
  {%- if miga %} › <a href="{{ miga.url }}">{{ miga.title | escape }}</a>{% endif %}
  › <span aria-current="page">{{ product.title | escape }}</span>
</nav>
```

Inclúyelo con `{% render 'miga-producto', product: product %}` al principio de `sections/main-product.liquid`.

**Ajuste del JSON-LD de `_tema-04-fichas-producto.md`, cambio 4:** sustituye las dos referencias a `collection` del BreadcrumbList por la misma variable `miga`, para que el schema y la miga visible coincidan. Asigna la variable con el mismo bloque `liquid` de arriba, antes del `<script>`:

```liquid
        { "@type": "ListItem", "position": 1, "name": "Inicio", "item": {{ shop.url | json }} }
        {%- if miga %},
        { "@type": "ListItem", "position": 2, "name": {{ miga.title | json }}, "item": {{ shop.url | append: miga.url | json }} }
        {%- endif %},
        { "@type": "ListItem", "position": {% if miga %}3{% else %}2{% endif %}, "name": {{ product.title | json }}, "item": {{ canonical_url | json }} }
```

Activa también la sección «Productos relacionados» en la plantilla de producto (Personalizar > Producto > Añadir sección). Usa las recomendaciones de Shopify y añade enlaces entre fichas del mismo tipo.

## Cambio 7 (F-035): meta description de respaldo

**El problema:**

- 321 fichas de producto no tienen meta description.
- Las 321 tienen además la descripción vacía (comprobado en el `.js` de cada una), así que Shopify no tiene de dónde sacar un resumen.

Esto es un fallo de contenido mayor que la meta description. Escribir esas 321 descripciones queda como trabajo pendiente (F-037, en `crawl-screaming-frog.md`).

**La solución mientras tanto:** una meta description de respaldo con datos verificados de `brand-facts.md`. En `layout/theme.liquid`, sustituye el bloque de meta description de Dawn:

```liquid
{% if page_description %}
  <meta name="description" content="{{ page_description | escape }}">
{% endif %}
```

por:

```liquid
{%- liquid
  assign meta = page_description
  if meta == blank and template.name == 'product'
    assign meta = product.metafields.custom.resumen.value
    if meta == blank
      capture meta
        echo product.title | append: ' en MatchBallShop, tienda especializada en deportes de raqueta. Envío MRW en 24-48 h o recogida gratis en la tienda de Barcelona.'
      endcapture
    endif
  elsif meta == blank and template.name == 'collection'
    assign meta = collection.metafields.custom.respuesta.value
  endif
-%}
{%- if meta != blank -%}
  <meta name="description" content="{{ meta | strip_html | strip_newlines | truncate: 160 | escape }}">
{%- endif -%}
```

Ejemplo de resultado para `/products/pelotas-joola-match-3-estrellas`: «Pelotas Joola Match 3 Estrellas en MatchBallShop, tienda especializada en deportes de raqueta. Envío MRW en 24-48 h o recogida gratis en la tienda de Barcelona.» (160 caracteres). Con títulos de más de unos 30 caracteres, el filtro `truncate: 160` corta el final y añade «...».

Los datos de envío y recogida salen de `brand-facts.md` (política de envíos). Si cambian, hay que actualizar esta frase.

## Cambio 8 (F-034): filtros por etiqueta del menú

Aprobado el 17-12-2026: quitarlos del menú y marcar con `noindex` las URLs de colección filtradas por etiqueta.

**Qué hay detrás de cada filtro.** Comprobado en vivo con las etiquetas de los productos de cada colección:

| Enlace del menú | URL | Productos |
|---|---|---|
| Palas de Padel Tecnifibre | `/collections/palas-de-padel/pala-padel-tecnifibre` | 2: Lacoste L.SOFT y L.MAX (fabricante «Tecnifibre» en Shopify) |
| Paleteros y Mochilas de Padel Tecnifibre | `/collections/paleteros-y-mochilas-de-padel/paletero-padel-tecnifibre` | 1: paletero Lacoste |
| Zapatillas Tenis Lacoste | `/collections/zapatillas-de-tenis-1/zapatilla-tenis-lacoste` | 1: Lacoste Ultra Clay |
| Zapatillas de Padel Lacoste | `/collections/zapatillas-de-padel-1/zapatilla-padel-lacoste` | 0 |

**Pasos:**

1. **Menú principal:** quitar los 4 enlaces. Los productos siguen en `palas-de-padel`, `paleteros-y-mochilas-de-padel` y `zapatillas-de-tenis-1`, que ya están en el menú.
2. **Tema:** en `layout/theme.liquid` hay que unir esta regla con la de colecciones vacías de `_sitio-colecciones-vacias.md`, para que no salgan dos etiquetas `robots`. Sustituye aquel bloque por este:

```liquid
{%- liquid
  assign robots_noindex = false
  if template contains 'collection'
    if collection.all_products_count == 0 or current_tags
      assign robots_noindex = true
    endif
  endif
-%}
{%- if robots_noindex -%}
  <meta name="robots" content="noindex, follow">
{%- endif -%}
```

`current_tags` solo tiene valor cuando la URL lleva una etiqueta (`/collections/<handle>/<etiqueta>`). Los filtros de la barra lateral de Dawn usan parámetros `?filter.…`, no rutas, y ya los cubre el canonical de la colección. Con `follow`, Google sigue rastreando los productos enlazados.

3. **Dato de catálogo:** las palas y el paletero Lacoste tienen «Tecnifibre» como fabricante, y por eso el menú los llamaba «Tecnifibre».
   - Si el producto se vende como Lacoste, cambiar el fabricante a «Lacoste» [VERIFY: cómo quiere la tienda presentar la marca].
   - Así coinciden el filtro de marca, el schema Product (`brand`) y el texto de las fichas `changes/products-pala-padel-lacoste-l-max.md`.

## Comprobaciones

- **Liquid:** no se ha ejecutado en la tienda. Los bloques usan solo objetos y filtros estándar de Shopify (`collection.metafields`, `product.collections`, `routes.root_url`, `truncate`, `strip_newlines`). La sintaxis está revisada a mano.
- **Después de aplicarlo:** pasar una ficha y una colección por la prueba de resultados enriquecidos de Google. Volver a rastrear con Screaming Frog y comparar:
  - enlaces 404 (deben quedar en 0);
  - páginas sin meta description;
  - fuentes de enlaces contextuales a las colecciones pilar;
  - profundidad de las fichas.
