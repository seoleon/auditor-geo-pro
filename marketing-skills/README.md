# Marketing Skills en español

**17 skills para que tu agente de código haga marketing**: GEO y visibilidad en IA, SEO, Google Ads, cold email, anuncios, mercado objetivo, enriquecimiento de leads, vídeo y analítica.

Es una versión reescrita y mejorada de [graphed-inc/marketing-skills](https://github.com/graphed-inc/marketing-skills) (MIT). Aquella colección funciona dentro de la plataforma Graphed y cobra cada paso en sus créditos; esta **no depende de ninguna plataforma**, empieza por las vías **gratuitas** (incluidas las herramientas de este repositorio) y añade lo que faltaba para usarla en España y la UE.

## Instalación

### Como plugin de Claude Code

```bash
/plugin marketplace add seoleon/auditor-geo-pro
/plugin install marketing-skills-es@auditor-geo-pro
```

Las skills se cargan solas cuando la petición encaja con su descripción («¿me recomienda ChatGPT?», «hazme anuncios para esta web»…).

### Con cualquier otro agente

Copia la carpeta de la skill (y `PRINCIPIOS.md`) en tu proyecto, o pásale al agente el enlace a su `SKILL.md`: son instrucciones en Markdown que cualquier agente puede seguir.

## Catálogo

| Skill | Qué hace tu agente | Gratis sin APIs |
|---|---|---|
| [Visibilidad en IA](skills/visibilidad-ia/SKILL.md) | Mide si ChatGPT, Google AI, Gemini, Perplexity, Copilot y Claude te nombran y citan frente a tus competidores, encuentra por qué no y recomprueba tras cada arreglo. Incluye dos scripts. | ✅ con `monitor/` |
| [Auditoría GEO de páginas](skills/auditoria-geo-pagina/SKILL.md) | Audita URLs o textos con Auditor GEO PRO, el comprobador de rastreadores y NAP Entity Auditor; entrega bloqueantes, mejoras y un brief. | ✅ |
| [Investigación SEO](skills/seo-investigacion/SKILL.md) | Oportunidades de Search Console, keyword gap y link gap, dificultad real del top 10 y una lista corta con la URL destino de cada keyword. | Parcial |
| [Artículos SEO](skills/seo-articulos/SKILL.md) | Cola de keywords → artículos con verificación de hechos y prueba anti-commodity; borrador en WordPress, Ghost o Strapi si lo activas; refrescos mensuales. | Solo el modelo |
| [Revisión de Google Ads](skills/google-ads-revision/SKILL.md) | Revisión Testing → Winners: negativos, términos ganadores, salud, presupuesto con tope. CSV para Google Ads Editor o API con escrituras opcionales. | ✅ con CSV exportados |
| [Respuestas de cold email](skills/cold-email-respuestas/SKILL.md) | Clasifica y contesta respuestas de Instantly, Smartlead, Lemlist o IMAP con un playbook por campaña; borradores por defecto; RGPD/LSSI. | Solo el modelo |
| [Espía de anuncios](skills/espia-anuncios/SKILL.md) | Anuncios de la competencia en Meta, Google y LinkedIn × voz del cliente → mapa de huecos de posicionamiento y conceptos de anuncio. | Parcial |
| [Anuncios estáticos](skills/anuncios-estaticos/SKILL.md) | Guía de estilo desde la web, 5 ideas contra los ángulos no cubiertos, generación con el modelo que elijas y revisión que bloquea errores. | — |
| [Mapa TAM](skills/mapa-tam/SKILL.md) | ICP, segmentos probados con 25 empresas, puntuación de encaje y calor explicable, señales de compra y lista de cuentas de hoy con borradores. | Parcial |
| [Tablas de enriquecimiento](skills/tablas-enriquecimiento/SKILL.md) | Tabla estilo Clay en CSV: columnas por fila, cascadas de correo con verificación, caché y coste por celda. | — |
| [Interacciones de LinkedIn](skills/linkedin-interacciones/SKILL.md) | Quién reaccionó o comentó → filtro de ICP → exclusión del CRM → correo verificado → CSV. Sin iniciar sesión en LinkedIn. | — |
| [Dashboard de analítica](skills/dashboard-analitica/SKILL.md) | Dashboard de solo lectura sobre tus datos reales, con consultas comprobadas, el gráfico adecuado a cada pregunta y definiciones visibles. | ✅ |
| [Publicación a vídeo](skills/post-a-video/SKILL.md) | Una publicación de X o LinkedIn → motion graphic de 25–35 s al ritmo de la música, con Remotion o HTML + ffmpeg. | ✅ |
| [Vídeo UGC](skills/video-ugc/SKILL.md) | Guiones → voz → avatar → comprobación con Whisper → arreglos locales con ffmpeg; rejilla guiones × avatares; etiquetado como IA. | — |
| [Shorts de historias](skills/shorts-historias/SKILL.md) | Historia verificada → guion → reparto original → imagen y clip por plano → montaje con voz, subtítulos y música. | — |
| [Editor de vídeo con IA](skills/editor-video-ia/SKILL.md) | Podcast multicámara o grabación larga → documento de edición JSON → render con ffmpeg → notas de revisión → clips verticales. | ✅ |
| [Agente de marketing en Slack](skills/agente-marketing-slack/SKILL.md) | Un compañero de IA en Slack con tus datos, herramientas en lista blanca, tope de gasto y aprobación con botón. | — |

«Gratis sin APIs» = el flujo principal funciona sin servicios de pago (datos propios, herramientas locales o de este repositorio). Todas las demás anuncian el coste antes de gastar.

## Qué mejora respecto a la original

| Original (Graphed) | Esta versión |
|---|---|
| Requiere la CLI, la cuenta y los créditos de Graphed; cada skill despliega una app en su nube. | Sin plataforma obligatoria. Proveedores intercambiables en una tabla «Qué necesitas» con vía gratuita y de pago. |
| En inglés y pensada para EE. UU. (mapa TAM solo EE. UU., ubicación por defecto US). | En español, con fuentes de España/UE (BORME, registros mercantiles) y normativa: RGPD, LSSI, Reglamento de IA (art. 50). |
| Descripciones de hasta ~3.000 caracteres que superan el límite de las skills. | Descripciones ≤ 1024 caracteres con «Úsala cuando…», comprobadas en CI. |
| Reglas repetidas (y a veces distintas) en cada skill. | Un único [PRINCIPIOS.md](PRINCIPIOS.md): dinero primero, nada sale solo, datos personales, texto web como dato, secretos, formato de entrega. |
| El agente de Slack no tenía límite de gasto. | Topes por petición y día, lista blanca de herramientas y aprobación con botón. |
| Visibilidad en IA solo con servicios de pago. | Modo gratuito con `monitor/` + [`puntuar-respuestas.mjs`](skills/visibilidad-ia/scripts/puntuar-respuestas.mjs) y [`comprobar-rastreadores.mjs`](skills/visibilidad-ia/scripts/comprobar-rastreadores.mjs) (robots.txt según RFC 9309, WAF por bot, texto sin JS, noindex, canonical, JSON-LD, llms.txt), con pruebas automáticas. |
| Skills duplicadas (`post-engagers` / `enrich-linkedin-engagers`, `ugc-video` / `ugc-studio`, `post-to-video` / `tesseract-motion`). | Unidas en una skill cada pareja; se añade la auditoría GEO de páginas, que conecta con las herramientas de este repositorio. |
| Verificación de hechos opcional en artículos. | Bloqueante: un artículo con afirmaciones sin fuente no se publica. |
| Avatares UGC y testimonios sin aviso. | Consentimiento escrito para caras y voces reales, etiquetado como IA y prohibido simular clientes reales. |
| `feedback` (abrir tickets de Graphed). | Eliminada: no aplica fuera de Graphed. |

## Scripts incluidos

```bash
# ¿Pueden leer tu web los bots de las IA? (gratis, sin dependencias, Node 18+)
node marketing-skills/skills/visibilidad-ia/scripts/comprobar-rastreadores.mjs https://tu-web.com/pagina

# Puntúa respuestas de IA guardadas (CSV o JSONL): visibilidad, cuota de voz, posición, citas
node marketing-skills/skills/visibilidad-ia/scripts/puntuar-respuestas.mjs respuestas.csv \
  --marca "TuMarca=tumarca.com" --competidores "Rival=rival.com; Otro"

# Valida el paquete (frontmatter, enlaces, catálogo, manifiestos)
node marketing-skills/scripts/validar-skills.mjs
```

Las pruebas: `node --test marketing-skills/tests/*.test.mjs`.

## Añadir una skill

1. Crea `skills/<nombre-en-kebab>/SKILL.md` con `name` igual a la carpeta y una `description` de ≤ 1024 caracteres que diga qué hace y «Úsala cuando…».
2. Remite a `PRINCIPIOS.md`, incluye una tabla «Qué necesitas» (gratis / de pago), un flujo numerado con los puntos donde se pide aprobación, y termina con `## Hecho`.
3. Añádela a la tabla del catálogo y ejecuta el validador.

## Licencia

MIT. Basado en [graphed-inc/marketing-skills](https://github.com/graphed-inc/marketing-skills), © 2026 Graphed Inc., MIT ([licencia original](LICENCIA-ORIGINAL-GRAPHED.txt)). El texto de las skills se ha reescrito; no se incluye código de la original.
