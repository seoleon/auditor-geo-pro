# Plantilla: fichas de producto (F-004, F-009, F-017, F-006, F-008)

Afecta a: las ~627 fichas. Tema: Dawn 15.3.0. Estado: listo para revisar, con los marcadores [VERIFY] del cambio 1 abiertos.

## Cambio 1: el bloque de preguntas genérico (F-004)

**Antes (verificado en 12 de 12 fichas):** el bloque «Preguntas y dudas frecuentes» del tema muestra al cliente texto de plantilla sin rellenar: «[enlace a la página de contacto]», «[correo electrónico]» y «[correo electrónico / formulario de contacto / tu cuenta en la web]». Además dice «14 días» para devoluciones, mientras que la política de reembolso dice 30 días naturales, y «48 horas laborables» de entrega, mientras que la política de envíos dice 24-48 h.

**Después:** sacar este bloque de la plantilla de producto y publicarlo una sola vez en una página nueva `/pages/preguntas-frecuentes`, con estos textos:

| Pregunta | Respuesta nueva |
|---|---|
| ¿Es seguro comprar en MatchBallShop? | Sí. La web usa cifrado SSL para proteger tus datos personales y de pago, y el cobro se hace con plataformas de pago reconocidas. |
| ¿Cuánto tarda en llegar mi pedido? | Con MRW a domicilio, entre 24 y 48 h. Los pedidos hechos antes de las 16 h salen el mismo día. Si eliges oficina MRW, entre 48 y 72 h. También puedes recogerlo gratis en la tienda de C/ Comte d'Urgell, 109, Barcelona. Si un producto no tiene stock, te avisamos con el nuevo plazo. |
| ¿Cuánto cuesta el envío? | Depende del destino, del peso y del importe del pedido, y lo ves antes de pagar. [VERIFY: importe mínimo para envío gratis] La recogida en tienda es gratis. |
| ¿Cómo contacto con vosotros? | Por email en hola@matchballshop.com, por teléfono en el 607 661 172 de 10 a 14 h, en la <a href="/pages/contacto">página de contacto</a> o por el chat de la web. [VERIFY: email oficial] |
| ¿Cómo devuelvo un producto? | Escríbenos con tu número de pedido y el motivo. Tienes 30 días naturales desde que lo recibes, con el producto sin usar y con su embalaje y etiquetas. Te reembolsamos por el mismo medio de pago, descontando los portes, salvo que el producto llegara defectuoso o equivocado. [VERIFY: confirmar 30 días] |
| ¿Puedo cambiar una talla? | Sí, en los mismos 30 días. Escríbenos con tu número de pedido y la talla que quieres, y envíanos el producto sin usar y con etiquetas. |

Si se prefiere dejar el bloque en las fichas, como mínimo hay que sustituir los textos actuales por estos. En ese caso, no meterlo en el FAQPage de cada ficha: no habla del producto.

## Cambio 2: metafields de producto (F-009)

Configuración > Metacampos y metaobjetos > Productos:

| Nombre | Clave | Tipo |
|---|---|---|
| Pregunta principal | `custom.resumen_pregunta` | Texto de una línea |
| Resumen | `custom.resumen` | Texto de varias líneas |
| Datos clave | `custom.datos_clave` | Texto de una línea, lista |
| Preguntas del producto | `custom.faq` | JSON |
| Actualizado | `custom.actualizado` | Fecha |

Los valores de las 12 fichas auditadas están en `products-<handle>.md`. Para el resto del catálogo, empezar por las 20 más vendidas.

## Cambio 3: caja de respuesta y preguntas del producto

`snippets/answer-box-product.liquid`, renderizado en `sections/main-product.liquid` justo después del bloque de precio (antes de «Añadir al carrito» o justo después, según el diseño):

```liquid
{%- if product.metafields.custom.resumen != blank -%}
<section id="answer" class="answer-box">
  <h2 class="answer-box__q">{{ product.metafields.custom.resumen_pregunta.value | escape }}</h2>
  <p class="answer-box__a">{{ product.metafields.custom.resumen.value | escape }}</p>
  {%- if product.metafields.custom.datos_clave != blank -%}
  <ul class="answer-box__facts">{%- for dato in product.metafields.custom.datos_clave.value -%}<li>{{ dato | escape }}</li>{%- endfor -%}</ul>
  {%- endif -%}
  {%- if product.metafields.custom.actualizado != blank -%}
  <p class="answer-box__date">Actualizado: <time datetime="{{ product.metafields.custom.actualizado.value | date: '%Y-%m-%d' }}">{{ product.metafields.custom.actualizado.value | date: '%d/%m/%Y' }}</time></p>
  {%- endif -%}
</section>
{%- endif -%}
```

`snippets/product-faq.liquid`, renderizado debajo de la descripción:

```liquid
{%- assign faq = product.metafields.custom.faq.value -%}
{%- if faq -%}
<section class="product-faq page-width">
  <h2>Preguntas sobre {{ product.title | escape }}</h2>
  {%- for item in faq -%}
  <h3>{{ item.q | escape }}</h3>
  <p>{{ item.a | escape }}</p>
  {%- endfor -%}
</section>
{%- endif -%}
```

Las preguntas van abiertas (sin acordeón), para que el texto esté a la vista y no dependa de JavaScript.

## Cambio 4: JSON-LD de WebPage, BreadcrumbList y FAQPage

El tema ya genera Product + Offer con `{{ product | structured_data }}`: dejarlo. Añadir este bloque después:

```liquid
{%- assign faq = product.metafields.custom.faq.value -%}
{%- assign actualizado = product.metafields.custom.actualizado.value -%}
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": {{ canonical_url | append: '#webpage' | json }},
      "url": {{ canonical_url | json }},
      "name": {{ product.title | json }},
      "inLanguage": "es-ES",
      "isPartOf": { "@id": "https://www.matchballshop.com/#website" },
      {%- if product.metafields.custom.resumen != blank %}
      "speakable": { "@type": "SpeakableSpecification", "cssSelector": ["#answer"] },
      {%- endif %}
      {%- if actualizado %}
      "dateModified": {{ actualizado | date: '%Y-%m-%d' | json }},
      {%- endif %}
      "breadcrumb": { "@id": {{ canonical_url | append: '#breadcrumb' | json }} }
    },
    {
      "@type": "BreadcrumbList",
      "@id": {{ canonical_url | append: '#breadcrumb' | json }},
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Inicio", "item": {{ shop.url | json }} }
        {%- if collection %},
        { "@type": "ListItem", "position": 2, "name": {{ collection.title | json }}, "item": {{ shop.url | append: collection.url | json }} }
        {%- endif %},
        { "@type": "ListItem", "position": {% if collection %}3{% else %}2{% endif %}, "name": {{ product.title | json }}, "item": {{ canonical_url | json }} }
      ]
    }
    {%- if faq and product.metafields.custom.resumen != blank %},
    {
      "@type": "FAQPage",
      "@id": {{ canonical_url | append: '#faq' | json }},
      "mainEntity": [
        { "@type": "Question", "name": {{ product.metafields.custom.resumen_pregunta.value | json }}, "acceptedAnswer": { "@type": "Answer", "text": {{ product.metafields.custom.resumen.value | json }} } },
        {%- for item in faq -%}
        { "@type": "Question", "name": {{ item.q | json }}, "acceptedAnswer": { "@type": "Answer", "text": {{ item.a | json }} } }{% unless forloop.last %},{% endunless %}
        {%- endfor -%}
      ]
    }
    {%- endif %}
  ]
}
</script>
```

Validado: la estructura renderizada con datos de ejemplo es JSON válido, con y sin colección en la URL y con y sin FAQ. El FAQPage solo sale si hay resumen y preguntas, y usa exactamente el mismo texto que se ve en la página.

## Cambio 5: títulos duplicados (F-017)

- En todas las fichas revisadas, el nombre del producto sale como H1 y otra vez como H2 justo después (verificado en las 12). Dejar solo el H1.
- En dos fichas, la descripción empieza con su propio `<h1>`: mochila Wilson Super Tour Roja 2025 y raquetero Babolat Pure Drive RH12. Cambiarlo a `<h2>` en el editor de la descripción.
