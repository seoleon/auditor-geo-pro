# Fusión de /collections/liquidacion en /collections/outlet (F-032)

Aprobado el 17-12-2026: fusionar liquidación en outlet. No se ha aplicado. Todo se hace en el admin de Shopify.

## Lo que hay hoy

Datos de `/collections/<handle>/products.json` y `/products.json`, comprobados en vivo el 17-12-2026.

| | `/collections/liquidacion` | `/collections/outlet` |
|---|---|---|
| Productos | 615 | 154 |
| Compartidos | 147 | 147 |
| Etiqueta común | «Liquidacion» (los 615) | «Outlet» (los 154) |
| Con precio tachado (`compare_at_price` mayor que el precio) | 461 de los 468 que no están en outlet | 153 de 154 |
| Enlaces internos que reciben | 0 | Menú principal, en las 914 páginas |
| En el sitemap | Sí | Sí |

Dato clave: el catálogo tiene 626 productos, y **625 llevan la etiqueta «Liquidacion»**. La única excepción es la bolsa Wilson Super Tour 9 Pack Roja 2025. La colección de liquidación es, en la práctica, el catálogo entero con stock, también las palas 2026. No es una selección de ofertas.

## Qué significa «fusionar» aquí

- **No se mueven productos.** Si se añadiera la etiqueta «Outlet» a los 468 productos que solo están en liquidación, el outlet pasaría a ser toda la tienda y dejaría de servir para encontrar ofertas.
- Se retira la colección de liquidación de la tienda online y su URL redirige a outlet. El outlet se queda como está.

## Pasos

1. **Antes de tocar nada, comprobar dónde se usa liquidación** [VERIFY en el admin]:
   - Descuentos automáticos o códigos limitados a la colección «Liquidación».
   - Campañas de Google Shopping o Meta, emails y enlaces en Instagram que lleven a `/collections/liquidacion`.
   - Apps que filtren por la etiqueta «Liquidacion».

   La etiqueta **no se borra** de los productos, aunque la colección se retire. Así no se rompe nada que dependa de ella.
2. **Quitar la colección del canal Tienda online.** Productos > Colecciones > Liquidación > Publicación: desmarcar «Tienda online».

   Es reversible. No la borres. Shopify la quita del sitemap sola, y la URL empieza a dar 404, que es la condición para que funcione la redirección del paso 3.
3. **Crear la redirección.** Contenido > Menús > Ver redirecciones de URL > Crear redirección:
   - De: `/collections/liquidacion`
   - A: `/collections/outlet`
4. **Comprobar** (después de publicar):

   ```bash
   curl -sI https://www.matchballshop.com/collections/liquidacion | grep -i -E "^(HTTP|location)"
   ```

   Tiene que devolver `301` y `location: https://www.matchballshop.com/collections/outlet`.
5. **Volver a enviar el sitemap** en Google Search Console y en Bing Webmaster Tools. Por IndexNow, cuando se resuelva F-020.

## Productos que se quedan sin colección enlazada

> **Resuelto el 17-12-2026:** natación y tenis de mesa tienen colección propia. Ver `_sitio-natacion-y-tenis-de-mesa.md`.

Estos 5 productos solo aparecían en liquidación (además de en el sitemap). Al retirarla, siguen sin ninguna colección enlazada:

| Producto | Tipo | Propuesta |
|---|---|---|
| `/products/banador-de-natacion-speedo-boomstar-splice-aquashort-am` | Bañador | Natación no es un deporte de raqueta. Decidir si se sigue vendiendo online. Si se sigue, crear una colección «Natación» y enlazarla desde `/pages/deportes` |
| `/products/gorro-de-natacion-junior-speedo-junior-silicone-cap` | Gorro | Igual |
| `/products/gorro-de-natacion-mujer-speedo-long-hair-cap` | Gorro | Igual |
| `/products/pelotas-joola-match-3-estrellas` | Pelotas | Pelotas de tenis de mesa (Joola, 3 estrellas). Junto con las 2 palas de tenis de mesa que hoy están mal metidas en pickleball, cabría una colección «Tenis de mesa» [VERIFY: confirmar que son de tenis de mesa] |
| `/products/short-de-padel-babolat-lebron-azul` | Pantalón corto | Está en `/collections/ropa-de-padel`; aparecía como huérfano solo por un timeout del rastreador. No hay que hacer nada |

Lo de natación y tenis de mesa necesita una decisión aparte.

## Riesgo

- Bajo: `/collections/liquidacion` no recibe ni un enlace interno, así que la redirección no cambia la navegación de nadie que entre por la tienda.
- Lo único que puede romperse es lo del paso 1, y la etiqueta se mantiene precisamente por eso.
- No hay datos de tráfico ni de enlaces externos a esa URL. Con un export de GSC se puede confirmar antes de redirigir [VERIFY: clics e impresiones de `/collections/liquidacion` en GSC].
