---
name: seo-articulos
description: "Cola de keywords que se convierte en artículos con un pipeline de 5 pasadas (investigación del top 10, esquema, borrador, edición con la voz de la marca y verificación de hechos) y, solo si el usuario lo activa, publicación en WordPress, Ghost, Strapi o cualquier CMS con API, más una auditoría mensual que propone refrescar los artículos que pierden clics. Por defecto solo genera borradores en Markdown. Úsala cuando el usuario quiera escribir artículos SEO, un blog que se alimente de una lista de keywords, publicar en su CMS, refrescar contenido antiguo o montar un pipeline de contenido con IA que no sea contenido commodity."
argument-hint: "[keyword o CSV de keywords] [CMS: wordpress|ghost|strapi|ninguno]"
---

# Artículos SEO

Keyword → investigación → esquema → borrador → edición → verificación → revisión humana → (publicación) → auditoría y refresco.

Aplica las reglas de [PRINCIPIOS.md](../../PRINCIPIOS.md). Mejoras sobre la original: **sin dependencia de una plataforma** (cron, cola y CMS son intercambiables), **pasada de verificación de hechos obligatoria** que bloquea la publicación si una afirmación no tiene fuente, **prueba anti-commodity** (el artículo debe aportar algo que el top 10 no tiene) y **publicación siempre como borrador en el CMS** hasta que una persona lo apruebe.

## Decide con el usuario primero

1. **CMS**: WordPress (usuario + contraseña de aplicación), Ghost (Admin API key), Strapi (token + mapeo de campos), otro con API, o **ninguno** (por defecto: Markdown en disco).
2. **Voz de la marca**: pide 2–3 artículos suyos que le gusten y extrae en `salidas/seo-articulos/guia-de-voz.md` tono, persona, palabras prohibidas, CTA y lo que la marca sabe que otros no (datos propios, casos, opiniones).
3. **Activos propios**: datos, capturas, casos de clientes, precios, expertos citables. Sin al menos uno por artículo, el artículo será commodity: dilo antes de escribir.

## Pipeline por artículo

1. **Investigación**: top 10 de la keyword (títulos, H2, formato, longitud, fecha), «La gente también pregunta» y las respuestas de IA si las hay. Anota qué cubren todos (lo mínimo) y qué no cubre nadie (el ángulo).
2. **Esquema**: H1, respuesta directa de 40–60 palabras arriba, H2 en forma de pregunta cuando encaje, dónde va cada activo propio, enlaces internos y externos, schema (Article + FAQPage/HowTo solo si el contenido lo es de verdad).
3. **Borrador** siguiendo el esquema y la guía de voz.
4. **Edición**: corta relleno, frases de transición vacías y generalidades; cada sección debe poder citarse sola (fragmento autocontenido). Legibilidad: frases de ≤25 palabras de media.
5. **Verificación de hechos**: lista cada afirmación verificable (cifras, fechas, precios, citas, funciones) con su fuente. Lo que no tenga fuente se elimina o se marca `[VERIFICAR]`. **Un artículo con `[VERIFICAR]` no se publica.**
6. **Control de calidad**: pásalo por el Auditor GEO PRO (pega el Markdown) y corrige lo que marque como bloqueante. Prueba anti-commodity: si cambias el nombre de la marca por el de un competidor y el texto sigue siendo verdad entero, falta valor propio.

Guarda cada artículo en `salidas/seo-articulos/<slug>/` con `articulo.md`, `fuentes.md`, `investigacion.json` y `meta.json` (título ≤60 caracteres, meta descripción ≤155, slug, keyword, URL canónica).

## Publicación (solo si el usuario la activa)

- Publica **como borrador** en el CMS y da el enlace de vista previa. Pasar a publicado es una acción humana o una orden explícita.
- **Idempotente**: antes de crear, busca por slug; si existe, actualiza el borrador en vez de duplicar.
- WordPress: `POST /wp-json/wp/v2/posts` con `status: "draft"`. Ghost: Admin API `POST /ghost/api/admin/posts/?source=html` con `status: "draft"`. Strapi: lee el schema del tipo de contenido (o pide la lista de campos) y mapea título, slug, extracto, cuerpo y meta; el formato del cuerpo depende del campo (blocks, markdown o html).
- Credenciales en variables de entorno, nunca en el repo.

## Automatización (opcional)

Un cron diario (GitHub Actions, cron del servidor o el programador que use el proyecto) que toma **1–3 keywords** de la cola (`cola.csv` con `keyword, slug, prioridad, estado`) y ejecuta el pipeline. Sin reintentos automáticos en la publicación. Tope de gasto diario por escrito.

## Auditoría y refresco

Mensualmente, para artículos con más de 90 días: compara clics e impresiones de Search Console con el periodo anterior, revisa si el top 10 cambió y si hay datos caducados (años, precios, versiones). Propón el refresco con un diff; **no reescribas un artículo que funciona** solo por antigüedad. Guarda la versión anterior antes de aplicar.

## Hecho

Responde con: artículos generados (rutas), su keyword y ángulo diferencial, afirmaciones que quedaron sin fuente, resultado del Auditor GEO PRO, coste del modelo por artículo, estado en el CMS (borrador con enlace o solo local) y lo que ofreces después (programar la cola, refrescos, enlazado interno).
