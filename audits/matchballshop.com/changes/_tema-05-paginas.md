# Plantilla: páginas de /pages/ y home (F-001, F-002, F-012, servicios, clubs)

Afecta a: home, /pages/contacto, /pages/about-us, /pages/servicios, /pages/clubs. Estado: listo para revisar.

## Paso 1: metafields de página

Configuración > Metacampos y metaobjetos > Páginas:

| Nombre | Clave | Tipo |
|---|---|---|
| Tiene caja de respuesta | `custom.con_respuesta` | Verdadero o falso |
| Preguntas | `custom.faq` | JSON |
| Actualizado | `custom.actualizado` | Fecha |

Marcar `con_respuesta` en contacto, about-us, servicios y clubs. Solo servicios lleva `faq` (ver abajo): es la única página con la pregunta principal y 3 relacionadas respondidas a la vista.

## Paso 2: JSON-LD

En `sections/main-page.liquid` (y en `layout/theme.liquid` para la home, o en la sección de Liquid personalizado de la home):

```liquid
{%- liquid
  assign tipo = 'WebPage'
  if page.handle == 'contacto'
    assign tipo = 'ContactPage'
  elsif page.handle == 'about-us'
    assign tipo = 'AboutPage'
  endif
  assign faq = page.metafields.custom.faq.value
-%}
{%- if page.metafields.custom.con_respuesta or request.page_type == 'index' -%}
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": {{ tipo | json }},
      "@id": {{ canonical_url | append: '#webpage' | json }},
      "url": {{ canonical_url | json }},
      "name": {{ page_title | json }},
      "inLanguage": "es-ES",
      "isPartOf": { "@id": "https://www.matchballshop.com/#website" },
      "about": { "@id": "https://www.matchballshop.com/#organization" },
      "speakable": { "@type": "SpeakableSpecification", "cssSelector": ["#answer"] },
      "dateModified": {{ page.metafields.custom.actualizado.value | date: "%Y-%m-%d" | json }}
    }
    {%- if faq -%},
    {
      "@type": "FAQPage",
      "@id": {{ canonical_url | append: '#faq' | json }},
      "mainEntity": [
        {%- for item in faq -%}
        { "@type": "Question", "name": {{ item.q | json }}, "acceptedAnswer": { "@type": "Answer", "text": {{ item.a | json }} } }{% unless forloop.last %},{% endunless %}
        {%- endfor -%}
      ]
    }
    {%- endif %}
  ]
}
</script>
{%- endif -%}
```

Validado: la estructura renderizada es JSON válido con y sin FAQ. El tipo cambia a ContactPage en contacto y a AboutPage en about-us. `speakable` apunta a `#answer`, que existe en las 5 páginas tras aplicar sus archivos.

## Paso 3: preguntas de servicios (`custom.faq` de /pages/servicios)

El texto de cada respuesta es el que tiene que verse en la página (ver `pages-servicios.md`):

```json
[
 {
  "q": "¿Qué servicios ofrece MatchBallShop?",
  "a": "En la tienda de MatchBallShop en Barcelona encordamos raquetas en 24 horas con máquinas electrónicas y encordadores profesionales, con servicio exprés si lo necesitas. También reparamos y equilibramos raquetas, ajustamos empuñaduras, cambiamos tapas y tapones, y tenemos raquetas de prueba y un mercado de segunda mano."
 },
 {
  "q": "¿Cuánto tarda el encordado de raquetas?",
  "a": "En 24 horas. Usamos máquinas electrónicas de última generación y encordadores profesionales, y tenemos servicio exprés para quien lo necesite."
 },
 {
  "q": "¿Reparáis y equilibráis raquetas?",
  "a": "Sí. Personalizamos la raqueta según el jugador: aumentamos o reducimos la empuñadura, cambiamos tapas o tapones y la equilibramos para mejorar el rendimiento en pista."
 },
 {
  "q": "¿Puedo probar una raqueta antes de comprarla?",
  "a": "Sí. Tenemos raquetas de prueba para que las pruebes antes de comprar, y un mercado de raquetas de segunda mano."
 }
]
```

## Paso 4: CSS

Las cajas de respuesta usan las mismas clases que en colecciones y fichas (`.answer-box`). El CSS está en `_tema-03-colecciones.md`, paso 3.
