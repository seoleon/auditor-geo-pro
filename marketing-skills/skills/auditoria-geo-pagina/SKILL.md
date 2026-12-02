---
name: auditoria-geo-pagina
description: "Audita una o varias páginas para buscadores con IA y para la calidad de Google con las herramientas gratuitas de este repositorio: Auditor GEO PRO (citabilidad GEO, calidad 0-4 por pilar, E-E-A-T, test de commodity, legibilidad en español, SEO on-page, preparación por motor), el comprobador de rastreadores de IA y, para negocios locales, NAP Entity Auditor (nombre, dirección y teléfono coherentes en todas las citaciones). Entrega los bloqueantes, las mejoras ordenadas por impacto y un brief de reescritura. Úsala cuando el usuario quiera auditar una URL o un texto para GEO/AEO, saber por qué una página no se cita en las IA, revisar un artículo antes de publicar o auditar la coherencia NAP de un negocio local."
argument-hint: "<URL, lista de URLs, sitemap o texto>"
---

# Auditoría GEO de páginas

URL o texto → rastreadores (¿pueden leerla?) → Auditor GEO PRO (¿merece citarse?) → NAP si es local → bloqueantes y mejoras → brief.

Aplica las reglas de [PRINCIPIOS.md](../../PRINCIPIOS.md). Es la skill que conecta el paquete con las herramientas de este repositorio; las demás (`visibilidad-ia`, `seo-articulos`, `seo-investigacion`) la usan como control de calidad.

## Herramientas (todas gratis)

| Herramienta | Qué mira | Cómo se lanza |
|---|---|---|
| Comprobador de rastreadores | robots.txt por bot de IA, WAF por user agent, texto sin JavaScript, noindex, canonical, JSON-LD, llms.txt, sitemap | `node <skill-dir>/../visibilidad-ia/scripts/comprobar-rastreadores.mjs <url>` |
| Auditor GEO PRO | Preparación global, citabilidad GEO, calidad por pilar, E-E-A-T, commodity, red flags, legibilidad, on-page, preparación por motor | En la raíz del repositorio: `npm install && npm start` → `http://localhost:8080` |
| NAP Entity Auditor | Coherencia de nombre, dirección y teléfono en directorios y perfiles, duplicados, schema LocalBusiness | `nap-entity-auditor/` con Docker (`docker-compose.free.yml`) |

## Flujo

1. **Pregunta**: URL(s) o texto, la consulta o pregunta principal que debe responder la página, el tipo de página (artículo, producto, servicio, local) y si es una web YMYL (salud, dinero, legal).
2. **Rastreadores** para cada URL. Si hay un bloqueante técnico (bot de búsqueda bloqueado, 403 del WAF, noindex, página vacía sin JavaScript), **es lo primero del informe**: nada más importa hasta arreglarlo.
3. **Auditor GEO PRO**:
   - Si puedes manejar un navegador (Playwright), abre `http://localhost:8080`, pega la URL (o el texto) y la consulta, pulsa **Auditar página** y lee el informe; descarga el informe de quality si lo necesitas.
   - Si no, pide al usuario que lo lance y te pegue el resultado, o usa el marcador «Auditar con GEO PRO» desde su navegador.
   - Para un sitio entero: **Rastrear sitemap** y ordena por preparación global.
4. **Negocio local**: lanza NAP Entity Auditor con el NAP oficial **validado por el usuario** y añade al informe las incoherencias confirmadas (no las hipótesis).
5. **Informe** en `salidas/auditoria-geo/<dominio>/<slug>.md`:
   - **Bloqueantes** (técnicos y de puerta de publicación).
   - **Mejoras por impacto**: respuesta directa arriba, datos y fuentes propias, fragmentos autocontenidos, comparativas honestas, autoría y experiencia visibles, schema adecuado, enlaces internos.
   - **Commodity**: qué aporta la página que no tenga el top 10; si nada, qué activo propio podría aportarlo.
   - **Brief de reescritura** con la respuesta de 40–60 palabras propuesta, los H2 y los datos que faltan.
6. **Ofrece, no empieces**: aplicar la reescritura (skill `seo-articulos`), medir si las IA la citan antes y después (skill `visibilidad-ia`).

## Reglas propias de esta skill

- Las puntuaciones son **heurísticas de priorización**, no factores de ranking de Google ni garantía de citas: dilo así.
- Separa lo **confirmado** (lo que se ve en el HTML o en los datos) de las **hipótesis**.
- No reescribas el contenido del usuario sin que lo pida; propón.

## Hecho

Responde con: ruta del informe, bloqueantes técnicos y de calidad, puntuaciones principales del Auditor GEO PRO (preparación global, citabilidad, calidad), las 5 mejoras de más impacto, resultado del test de commodity, incoherencias NAP (si aplica) y lo que ofreces después.
