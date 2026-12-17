# Plantilla: colecciones (F-010, F-011, F-006, F-008)

Afecta a: las 28 colecciones auditadas (y a todas las demás cuando tengan los metafields rellenos). Tema: Dawn 15.3.0 («matchballshop/main»). Estado: listo para revisar. Hacer primero en una copia del tema.

## Paso 1: crear los metafields de colección

Configuración > Metacampos y metaobjetos > Colecciones > Agregar definición:

| Nombre | Clave | Tipo |
|---|---|---|
| Pregunta principal | `custom.respuesta_pregunta` | Texto de una línea |
| Respuesta corta | `custom.respuesta` | Texto de varias líneas |
| Datos clave | `custom.datos_clave` | Texto de una línea, lista |
| Tabla comparativa | `custom.tabla` | Texto de varias líneas (HTML) |
| Actualizado | `custom.actualizado` | Fecha |

Los valores de cada colección están en `collections-<handle>.md`.

## Paso 2: H1 sin «Colección:»

**Antes** (`sections/main-collection-product-grid.liquid` o `main-collection-banner.liquid`, verificado en el HTML):

```html
<h1 class="collection__title">
  <span class="visually-hidden">Colección: </span>Palas de Padel</h1>
```

**Después:** borrar el `<span class="visually-hidden">…</span>`. El texto está oculto a la vista, pero los buscadores y las IA lo leen como parte del H1.

```liquid
<h1 class="collection__title">{{ collection.title | escape }}</h1>
```

Corregir también los títulos de colección sin tilde: «Palas de Padel» a «Palas de pádel», «Zapatillas de Padel» a «Zapatillas de pádel», «Ropa de Padel» a «Ropa de pádel», etc.

## Paso 3: caja de respuesta encima de la rejilla

Crear `snippets/answer-box-collection.liquid` y renderizarlo justo debajo del H1 (`{% render 'answer-box-collection' %}`), antes de los filtros:

```liquid
{%- if collection.metafields.custom.respuesta != blank -%}
<section id="answer" class="answer-box page-width">
  <h2 class="answer-box__q">{{ collection.metafields.custom.respuesta_pregunta.value | escape }}</h2>
  <p class="answer-box__a">{{ collection.metafields.custom.respuesta.value | escape }}</p>
  {%- if collection.metafields.custom.datos_clave != blank -%}
  <ul class="answer-box__facts">
    {%- for dato in collection.metafields.custom.datos_clave.value -%}<li>{{ dato | escape }}</li>{%- endfor -%}
  </ul>
  {%- endif -%}
  {%- if collection.metafields.custom.actualizado != blank -%}
  <p class="answer-box__date">Actualizado: <time datetime="{{ collection.metafields.custom.actualizado.value | date: '%Y-%m-%d' }}">{{ collection.metafields.custom.actualizado.value | date: '%d/%m/%Y' }}</time></p>
  {%- endif -%}
</section>
{%- endif -%}
```

CSS mínimo (en `assets/base.css` o en el bloque de la sección):

```css
.answer-box{border-left:4px solid rgb(var(--color-foreground));padding:1.2rem 1.6rem;margin:1.6rem auto 2.4rem;max-width:80rem}
.answer-box__q{margin:0 0 .6rem;font-size:1.8rem}
.answer-box__a{margin:0 0 .8rem}
.answer-box__facts{margin:0;padding-left:2rem}
.answer-box__date{margin:.8rem 0 0;font-size:1.2rem;opacity:.75}
```

## Paso 4: tabla comparativa debajo de la rejilla

Antes de la descripción larga de la colección:

```liquid
{%- if collection.metafields.custom.tabla != blank -%}
<div class="page-width rte collection-compare">{{ collection.metafields.custom.tabla.value }}</div>
{%- endif -%}
```

La tabla se escribe a mano a partir de las fichas (ver `collections-palas-de-padel.md`). Para que no se desfase, la mejora siguiente es pasar forma, balance, peso y nivel a metafields de producto y generar la tabla en Liquid. Queda fuera de este paso.

## Paso 5: JSON-LD de colección (CollectionPage, ItemList, BreadcrumbList, speakable, dateModified)

Añadir al final de la sección de la colección:

```liquid
{%- assign actualizado = collection.metafields.custom.actualizado.value -%}
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": {{ canonical_url | append: '#webpage' | json }},
      "url": {{ canonical_url | json }},
      "name": {{ collection.title | json }},
      "inLanguage": "es-ES",
      "isPartOf": { "@id": "https://www.matchballshop.com/#website" },
      "publisher": { "@id": "https://www.matchballshop.com/#organization" },
      {%- if collection.metafields.custom.respuesta != blank %}
      "description": {{ collection.metafields.custom.respuesta.value | strip_html | json }},
      "speakable": { "@type": "SpeakableSpecification", "cssSelector": ["#answer"] },
      {%- endif %}
      {%- if actualizado %}
      "dateModified": {{ actualizado | date: '%Y-%m-%d' | json }},
      {%- endif %}
      "breadcrumb": { "@id": {{ canonical_url | append: '#breadcrumb' | json }} },
      "mainEntity": {
        "@type": "ItemList",
        "numberOfItems": {{ collection.products.size }},
        "itemListElement": [
          {%- for product in collection.products -%}
          { "@type": "ListItem", "position": {{ forloop.index }}, "url": {{ shop.url | append: product.url | json }}, "name": {{ product.title | json }} }{% unless forloop.last %},{% endunless %}
          {%- endfor -%}
        ]
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": {{ canonical_url | append: '#breadcrumb' | json }},
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Inicio", "item": {{ shop.url | json }} },
        { "@type": "ListItem", "position": 2, "name": {{ collection.title | json }}, "item": {{ canonical_url | json }} }
      ]
    }
  ]
}
</script>
```

Validado: la estructura renderizada con datos de ejemplo es JSON válido en las dos ramas (con y sin metafields). `speakable` y `description` solo salen si la caja de respuesta existe, porque deben apuntar a texto visible. FAQPage en colecciones: solo donde haya preguntas visibles con el paso 7 (raquetas junior y zapatillas de pádel y de tenis).

## Paso 6: textos que nombran marcas sin stock

En las descripciones largas, quitar las marcas que hoy no tienen productos en la colección (verificado el 17-12-2026 con `/collections/<handle>/products.json`):

- `/collections/raquetas-de-tenis-2`: la descripción presenta Yonex y Prince, sin productos disponibles. Quitar esas dos líneas o volver a cargar sus productos.
- `/collections/accesorios-de-squash`: el título promete «grips, gafas, cordajes y pelotas»; solo hay 2 bolsas Tecnifibre.
- `/collections/pelotas-de-padel`: la descripción nombra Babolat Gold, Wilson Championship, Head Padel Pro, Bullpadel Premium y Adidas Tour; la colección está vacía.

## Paso 7: preguntas de la colección y FAQPage (F-024, F-025, F-026)

Añadido el 17-12-2026 para las ampliaciones del paso 3. Mismo formato que las preguntas de las fichas (`_tema-04-fichas-producto.md`).

**Metafield:** Colecciones > Agregar definición:

- Nombre: «Preguntas de la colección».
- Clave: `custom.faq`.
- Tipo: JSON.

El valor es una lista de objetos `{"q": "pregunta", "a": "respuesta"}`. Los valores de cada colección están en su archivo `collections-<handle>.md`.

**Sección visible:** `snippets/collection-faq.liquid`, renderizado en `sections/main-collection-product-grid.liquid` debajo de la rejilla y de la tabla:

```liquid
{%- assign faq = collection.metafields.custom.faq.value -%}
{%- if faq != blank -%}
<section class="collection-faq page-width">
  <h2>Preguntas sobre {{ collection.title | downcase | escape }}</h2>
  {%- for item in faq -%}
  <h3>{{ item.q | escape }}</h3>
  <p>{{ item.a | escape }}</p>
  {%- endfor -%}
</section>
{%- endif -%}
```

**JSON-LD:** en el bloque del paso 5, antes del corchete que cierra `@graph`, añadir:

```liquid
    {%- assign faq = collection.metafields.custom.faq.value -%}
    {%- if faq != blank and faq.size >= 3 and collection.metafields.custom.respuesta != blank %},
    {
      "@type": "FAQPage",
      "@id": {{ canonical_url | append: '#faq' | json }},
      "mainEntity": [
        { "@type": "Question", "name": {{ collection.metafields.custom.respuesta_pregunta.value | json }}, "acceptedAnswer": { "@type": "Answer", "text": {{ collection.metafields.custom.respuesta.value | json }} } },
        {%- for item in faq -%}
        { "@type": "Question", "name": {{ item.q | json }}, "acceptedAnswer": { "@type": "Answer", "text": {{ item.a | json }} } }{% unless forloop.last %},{% endunless %}
        {%- endfor -%}
      ]
    }
    {%- endif %}
```

El FAQPage solo sale si hay caja de respuesta y al menos 3 preguntas visibles. Así cumple la regla: la pregunta principal más 3 relacionadas, y todas visibles en la página.
