# Todo el sitio: colecciones vacías, llms.txt, Bing, IndexNow, robots y canibalización

Fixes: F-007, F-019, F-020, F-021, F-022, F-023. Ninguno se ha aplicado: afectan a todo el sitio o necesitan una cuenta del cliente.

## F-007: colecciones vacías (necesita aprobación)

> **Actualizado el 17-12-2026:** son 59 colecciones vacías en todo el sitio, no 10. Las decisiones y los pasos para las 59 están en `_sitio-colecciones-vacias.md`. Esta sección queda como referencia de las 10 del alcance inicial.

Comprobado el 17-12-2026 con `/collections/<handle>/products.json`. Estas 10 colecciones del alcance tienen 0 productos, y también sus subcolecciones por marca:

| Colección | Subcolecciones comprobadas (también a 0) | Causa |
|---|---|---|
| pelotas-de-tenis | pelotas-de-tenis-head, pelotas-de-tenis-wilson | No hay pelotas de tenis en el catálogo online: el buscador de la tienda no devuelve ninguna. (verified) |
| pelotas-de-padel | pelotas-de-padel-head, pelotas-padel-wilson | Igual. (verified) |
| pelotas-de-squash | pelotas-squash-dunlop | Igual. (verified) |
| cordajes-1 | cordajes-tenis-babolat, cordajes-tenis-luxilon | No hay cordajes en el catálogo online. (inferred: no se ha probado cada marca) |
| cordajes-de-squash | cordajes-squash-tecnifibre | Igual. (inferred) |
| zapatillas-de-squash-1 | zapatillas-de-squash-head | **Sí hay productos**: 3 Adidas Novaflight 2 (hombre, mujer y unisex). Tienen tipo «Zapatillas» y etiquetas «Liquidacion, Outlet, Zapatillas Outlet», pero no la de squash, así que la colección automática no las recoge. (verified) |
| frontenis, raquetas-de-frontenis | – | Sin productos online. (verified) |
| beach-tennis, palas-de-beach-tennis | – | Sin productos online. (verified) |

**Propuesta:**

1. **zapatillas-de-squash-1:** añadir la etiqueta que use la condición de la colección (probablemente «Squash» o «Zapatillas Squash»; [VERIFY: condición de la colección en el admin]) a los 3 Novaflight. Arreglo de 5 minutos.
2. **Pelotas y cordajes:** si se venden en la tienda física, darlos de alta online. Hoy la home las enlaza y salen vacías.
3. **Mientras no haya stock** (frontenis, beach tennis y lo que no se cargue): quitarlas del menú y de la home, y añadir `noindex` desde el tema:

```liquid
{%- if template contains 'collection' and collection.all_products_count == 0 -%}
  <meta name="robots" content="noindex, follow">
{%- endif -%}
```

No se ha borrado ni redirigido nada. Ninguna colección se elimina sin aprobación.

## Otras incidencias de catálogo encontradas al implementar (verified)

- `/collections/zapatillas-de-padel-1` incluye zapatillas de tenis para tierra batida (Wilson Rush Pro 5 Clay, Wilson Rush Lite 5 Clay, K-Swiss Express Light 3 Clay, Adidas Barricade 14 Clay y otras). Revisar la condición de la colección.
- `/collections/pickleball` incluye 2 palas de tenis de mesa Joola.
- `/collections/accesorios-de-squash` solo tiene 2 bolsas Tecnifibre; su título promete grips, gafas, cordajes y pelotas.
- El fabricante aparece como «K-Swiss» y como «K-SWISS», y hay un producto con fabricante «Matchball». Unificar para que los filtros no salgan duplicados.
- La política de envíos da como email `matchball_teni@yahoo.es`; el resto del sitio, `hola@matchballshop.com`.
- La política de reembolso dice 30 días; el FAQ de las fichas, 14.
- Los Términos del servicio tienen un marcador sin rellenar: «Política de privacidad [ENLACE]».

## F-019: llms.txt (necesita comprobación)

Hoy `/llms.txt` sirve la plantilla de agentes de compra de Shopify. La propuesta de contenido está en `llms-propuesto.txt`: resumen de marca, datos clave, FAQ con respuesta corta, guías y páginas, todo sacado de `brand-facts.md`.

[VERIFY: si Shopify permite editar o ampliar `/llms.txt` desde el admin o el tema.] Si no lo permite, publicar el mismo contenido como página `/pages/sobre-matchballshop` y enlazarla desde el pie. Cuando se apliquen las preguntas de las fichas y de servicios, añadirlas aquí para que no se desfase.

## F-020: Bing Webmaster Tools (necesita la cuenta del cliente)

1. Entrar en https://www.bing.com/webmasters con la cuenta de Microsoft del cliente.
2. Elegir «Importar desde Google Search Console»: importa la propiedad verificada y el sitemap sin tocar el tema.
3. Si no se usa GSC, verificar con meta etiqueta: Bing da una etiqueta `<meta name="msvalidate.01" content="…">` que se pega en `layout/theme.liquid` dentro de `<head>`.
4. En Sitemaps, enviar `https://www.matchballshop.com/sitemap.xml`.

## F-021: IndexNow (bloqueado en Shopify)

- Clave generada: `b89efef208c6766fe525f0623e6f2e9d`. Archivo: `indexnow/b89efef208c6766fe525f0623e6f2e9d.txt` (contiene solo la clave).
- Script: `indexnow/submit-indexnow.mjs`. Lee las 781 URLs del sitemap, comprueba que la clave está publicada y solo envía con `--enviar`. Probado en modo prueba el 17-12-2026: lee las 781 URLs y se detiene porque la clave no está publicada. **No se ha enviado nada.**
- **Bloqueo:** IndexNow exige que el archivo de clave esté en el mismo host y que su carpeta cubra las URLs enviadas; para cubrir todo el sitio tiene que estar en la raíz. Shopify no deja subir archivos a la raíz (los archivos subidos van a `/cdn/shop/files/`). Opciones: una app de IndexNow de la Shopify App Store, o un proxy delante de la tienda (por ejemplo, Cloudflare) que sirva `/b89efef208c6766fe525f0623e6f2e9d.txt`. Con cualquiera de las dos, ejecutar el script después de cada cambio importante.

## F-022: robots.txt (sin cambios)

Los bots de búsqueda y recuperación entran (verificado). Para los bots de entrenamiento se aplica la recomendación de la auditoría: dejarlos permitidos. **No se cambia nada en robots.txt.** [VERIFY: confirmación del cliente; si decide bloquearlos, añadir en `templates/robots.txt.liquid` un grupo `User-agent` para GPTBot, ClaudeBot, Google-Extended y CCBot con `Disallow: /`.]

## F-023: canibalización (necesita aprobación)

| Par | Recomendación |
|---|---|
| /collections/beach-tennis y /collections/palas-de-beach-tennis | Las dos están vacías. Cuando haya stock, que el hub responda a «material de beach tennis» (palas, pelotas y qué es el deporte) y la otra solo a «palas de beach tennis». Hasta entonces, `noindex` en las dos (ver F-007). |
| /collections/frontenis y /collections/raquetas-de-frontenis | Igual: vacías. Al tener stock, fusionar en una sola colección de frontenis si solo hay raquetas. |
| /pages/clubs y /pages/nuestros-clientes | Dejar la lista de clubs solo en /pages/clubs. En /pages/nuestros-clientes, quitar la sección «Nuestros clubs» (que además tiene las direcciones mal). |
