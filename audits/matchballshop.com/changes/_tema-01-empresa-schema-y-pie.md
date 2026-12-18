# Plantilla: schema de la empresa y bloque de contacto en el pie (F-003)

Afecta a: todas las páginas. Estado: listo para revisar. Requiere acceso al código del tema (Tienda online > Temas > Editar código).

## Antes (verificado en el HTML de la home, 17-12-2026)

```json
{"@context": "http://schema.org", "@type": "Organization", "name": "MatchBall", "logo": "https://www.matchballshop.com/cdn/shop/files/Match_Ball_logo.svg?v=1752472997&width=500", "sameAs": ["", "", "", "", "", "", "", "", ""], "url": "https://www.matchballshop.com"}
```

Los 9 `sameAs` vacíos salen de los campos de redes sociales del tema, que están en blanco. El pie sí enlaza a Instagram.

## Cambio 1: rellenar las redes del tema

Personalizar tema > Configuración del tema > Redes sociales: poner `https://www.instagram.com/matchballshop` en Instagram. Dejar vacías las que no existan. Con esto desaparecen los `sameAs` vacíos aunque no se aplique el cambio 2.

## Cambio 2: sustituir el bloque Organization y WebSite

En `layout/theme.liquid` (o en la sección donde el tema genere el JSON-LD de Organization; en los temas basados en Dawn está en `sections/header.liquid`, buscar `"@type": "Organization"`), sustituir los dos bloques por estos. Solo en la home hace falta el de WebSite; el de la empresa puede ir en todas las páginas.

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "SportingGoodsStore",
  "@id": "https://www.matchballshop.com/#organization",
  "name": "MatchBallShop",
  "url": "https://www.matchballshop.com",
  "logo": "https://www.matchballshop.com/cdn/shop/files/Match_Ball_logo.svg?v=1752472997&width=500",
  "description": "MatchBallShop es una tienda especializada en deportes de raqueta con tienda física en Barcelona desde 1997 y venta online en matchballshop.com.",
  "foundingDate": "1997-03-01",
  "founder": {
    "@type": "Person",
    "name": "Jaume Selga"
  },
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Carrer del Comte d'Urgell, 109",
    "postalCode": "08011",
    "addressLocality": "Barcelona",
    "addressCountry": "ES"
  },
  "telephone": "+34933234337",
  "email": "hola@matchballshop.com",
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      "opens": "10:00",
      "closes": "14:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      "opens": "16:00",
      "closes": "20:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Saturday",
      "opens": "10:00",
      "closes": "14:00"
    }
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "customer service",
    "telephone": "+34607661172",
    "email": "hola@matchballshop.com",
    "availableLanguage": "es",
    "hoursAvailable": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      "opens": "10:00",
      "closes": "14:00"
    }
  },
  "sameAs": [
    "https://www.instagram.com/matchballshop"
  ]
}
</script>
{%- if request.page_type == 'index' -%}
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.matchballshop.com/#website",
  "name": "MatchBallShop",
  "url": "https://www.matchballshop.com",
  "description": "Tienda online de tenis, pádel y squash de MatchBallShop, con tienda física en Barcelona desde 1997.",
  "publisher": {
    "@id": "https://www.matchballshop.com/#organization"
  },
  "inLanguage": "es-ES",
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://www.matchballshop.com/search?q={search_term_string}",
    "query-input": "required name=search_term_string"
  }
}
</script>
{%- endif -%}
```

Sintaxis JSON validada. No hay Liquid dentro del JSON, así que no puede romperse al renderizar.

## Cambio 3: bloque de contacto visible en el pie

El schema solo puede declarar datos que se vean en la página. Hoy la dirección, el teléfono y el horario no salen en el pie. Añadir en la columna «Información de contacto» del pie (bloque de texto del editor del tema):

```html
<p><strong>MatchBallShop</strong>, tienda especializada en deportes de raqueta desde 1997.</p>
<p>C/ Comte d'Urgell, 109, 08011 Barcelona<br>
Tienda: <a href="tel:+34933234337">93 323 43 37</a><br>
Atención online: <a href="tel:+34607661172">607 661 172</a> (10 a 14 h)<br>
<a href="mailto:hola@matchballshop.com">hola@matchballshop.com</a></p>
<p>Horario: lunes a viernes de 10 a 14 h y de 16 a 20 h. Sábados de 10 a 14 h.</p>
```

## Cambio 4: año del pie

Sustituir `© 2023` por el año actual automático. En el pie del tema:

```liquid
&copy; {{ 'now' | date: '%Y' }} MatchBallShop
```

## Datos usados

Todos salen de `brand-facts.md`. Pendiente: [VERIFY: email oficial, hola@matchballshop.com o matchball_teni@yahoo.es].
