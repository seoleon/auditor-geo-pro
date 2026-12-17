# Fichas de producto: resumen y datos clave para el resto del catálogo

Fecha: 17-12-2026. Archivos: `metafields-productos.csv` (datos) y `metafields-aplicar.mjs` (carga por la Admin API).

## Qué es

El paso 2 dejó escritas a mano 12 fichas (`products-*.md`). Este archivo extiende los mismos campos al resto del catálogo, pero solo donde la propia ficha trae datos técnicos:

| Metafield | Contenido |
|---|---|
| `custom.resumen_pregunta` | La pregunta del bloque de resumen, por tipo de producto. Ejemplo: «¿Cómo es esta pala y para quién es?» |
| `custom.resumen` | Una frase con 2 o 3 datos de la ficha, el nivel si la ficha lo da, y la línea de envío y recogida de `brand-facts.md`. Entre 34 y 63 palabras. |
| `custom.datos_clave` | Hasta 5 datos «Campo: valor» sacados de la descripción. |

Las definiciones de los tres metafields y el bloque del tema que los muestra están en `_tema-04-fichas-producto.md`, cambio 2.

## Cobertura

- **614 productos** revisados: los 626 del catálogo menos las 12 fichas ya hechas.
- **177 productos** tienen 2 o más datos técnicos en la descripción y entran en el CSV. Todos llevan resumen y datos clave.

| Tipo | Productos |
|---|---|
| Zapatillas | 61 |
| Raqueta de tenis | 51 |
| Pala de pádel | 24 |
| Raquetero de tenis | 14 |
| Paletero de pádel | 8 |
| Mochila de tenis | 6 |
| Raqueta de squash y racketball | 7 |
| Pala de pickleball | 4 |
| Bolsas y mochilas de squash | 2 |

**437 productos se quedan fuera.** 326 no tienen descripción. Los otros 111 son ropa, calcetines, pelotas, grips y accesorios cuya descripción no trae datos con formato «Campo: valor». Para esos no se escribe nada: un resumen sin datos sería relleno o invención. Se cubren con la meta description de respaldo (`_tema-06`, cambio 7) hasta que alguien escriba su descripción (F-037).

## Cómo se ha generado

- Fuente: el JSON público de cada producto (`/products/<handle>.js`), descargado el 17-12-2026.
- Se leen las líneas «Campo: valor» de la descripción y se toman, según el tipo de producto, estos campos:

| Tipo | Campos |
|---|---|
| Pala de pádel | Forma, Balance, Peso, Núcleo, Nivel |
| Raqueta de tenis | Peso, Cabeza, Patrón de cordaje, Balance, Nivel |
| Raqueta de squash y racketball | Peso, Cabeza, Balance, Patrón de cordaje |
| Zapatillas | Suela, Superficie, Mediasuela, Upper, Público |
| Pala de pickleball | Peso, Grosor, Núcleo, Superficie, Nivel |
| Bolsas, raqueteros, paleteros y mochilas | Capacidad, Dimensiones, Material, Compartimentos |

- **No se añade ningún dato que no esté en la ficha.** Los valores se copian tal cual; solo se pasa a minúscula la primera letra dentro de la frase. Si la ficha dice algo comercial («tracción excepcional»), el resumen lo repite: revisarlo es parte de la revisión.
- No se usan las tallas ni las variantes: cambian con el stock.

## Cómo aplicarlo

1. Crea las definiciones de metafields de `_tema-04`, cambio 2, si aún no existen.
2. Revisa el CSV. Borra o corrige las filas que no quieras publicar.
3. Simulación, sin token:

   ```bash
   node metafields-aplicar.mjs
   ```

4. Prueba con 5 productos y revísalos en el admin y en la tienda:

   ```bash
   SHOPIFY_TOKEN=shpat_xxx node metafields-aplicar.mjs --aplicar --limite 5
   ```

5. Ejecuta el resto sin `--limite`.

El token sale de una app personalizada con permiso `write_products`. El dominio `.myshopify.com` del script está en `[VERIFY]`. `metafieldsSet` sobrescribe lo que haya, así que no lo ejecutes sobre productos que alguien ya haya rellenado a mano.

**Alternativa sin token:** si prefieres el importador de CSV del admin o una app como Matrixify, exporta antes un CSV de productos con las definiciones creadas para ver el nombre exacto de las columnas de metafields y pega ahí estas columnas `[VERIFY: formato de columna de metafields en el importador que se use]`.

## Verificación

- Simulación ejecutada: 177 productos, 531 metafields, sin errores de lectura.
- Sintaxis del script comprobada con `node --check`.
- 0 rayas largas en el CSV.
- Cada valor de `datos_clave` se ha buscado en el texto de su ficha: todos aparecen. Las únicas diferencias son de formato (rayas largas pasadas a guion, espacios).
- Revisadas a mano 12 filas al azar contra su ficha.

## Fichas con datos que se contradicen

En 3 zapatillas el campo «Público» de la descripción no cuadra con el nombre del producto. Se ha quitado ese dato del CSV y hay que corregir la descripción de la ficha:

| Producto | Nombre | La descripción dice |
|---|---|---|
| `zapatillas-adidas-courtjam-control-w-semi-pulse-lilacftw-1219` | «W», modelo de mujer | Público: Hombre |
| `zapatillas-adidas-adizero-club-k-crbluscracrena-1213` | «K», talla infantil en Adidas | Público: Hombre |
| `zapatillas-adidas-adizero-club-k-ftwhtblrusskr-1212` | «K», talla infantil en Adidas | Público: Unisex |

`[VERIFY: público correcto de estas 3 zapatillas]`
- No se ha ejecutado contra la tienda.
