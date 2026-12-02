---
name: visibilidad-ia
description: "Mide y mejora cuánto te nombran y citan ChatGPT, Google AI Overviews/AI Mode, Gemini, Perplexity, Copilot y Claude (GEO/AEO) frente a tus competidores: preguntas reales de compradores, visibilidad, cuota de voz, posición, fuentes citadas, preguntas perdidas, hechos erróneos, bloqueos técnicos de los bots de IA (robots.txt, WAF, JavaScript, noindex, llms.txt) y un plan de acción priorizado con recomprobación. Modo gratuito con el monitor y el auditor de este repositorio; APIs de pago opcionales. Úsala cuando el usuario quiera saber si las IA le recomiendan, seguimiento GEO o AEO, cuota de voz en IA, qué webs citan las IA, una alternativa a Profound/Peec/Otterly, o por qué un competidor sale y él no."
argument-hint: "[tu dominio] [competidor, competidor…]"
---

# Visibilidad en IA (GEO / AEO)

Pregunta → respuesta de cada motor → ¿te nombra?, ¿en qué orden?, ¿qué cita? → por qué no → arreglo → recomprobación con las mismas preguntas.

Aplica las reglas de [PRINCIPIOS.md](../../PRINCIPIOS.md). Esta skill mejora la original de Graphed en cuatro puntos: **funciona gratis**, separa **técnica (bloqueos)** de **contenido** y de **menciones fuera de tu web**, **no inventa números** (todo sale de respuestas guardadas) y **cierra el ciclo** (cada arreglo se recomprueba con las mismas preguntas).

## Qué necesitas

| Paso | Gratis | De pago (elige uno) |
|---|---|---|
| Preguntas de compradores | Search Console (consultas con forma de pregunta), ventas/soporte, «La gente también pregunta», Reddit, foros | DataForSEO/Semrush para volumen de búsqueda |
| Respuestas de los motores | `monitor/` de este repositorio: captura asistida o navegador automático con las webs gratuitas | APIs con búsqueda web (OpenAI, Anthropic, Gemini, Perplexity) o servicios de respuestas de consumo (p. ej. cloro, DataForSEO AI) · 0,2–2 céntimos por respuesta |
| Lectura de respuestas | [`scripts/puntuar-respuestas.mjs`](scripts/puntuar-respuestas.mjs) | Un modelo pequeño para sentimiento y verificación de hechos (≈0,3 céntimos/respuesta) |
| Bloqueos técnicos | [`scripts/comprobar-rastreadores.mjs`](scripts/comprobar-rastreadores.mjs) + logs del servidor | — |
| Página por página | Auditor GEO PRO (`npm start` en la raíz del repo) | — |
| Tráfico que llega de IA | GA4 (fuente/medio `chatgpt.com`, `perplexity.ai`, `gemini.google.com`, `copilot.microsoft.com`, `claude.ai`) | — |

## Flujo por defecto

1. **Pregunta lo mínimo.**
   - Dominio de la marca y **3–6 competidores reales** (empresas que venden lo mismo al mismo comprador). Si no los sabe, propón candidatos y **pide que los confirme**.
   - País e idioma del comprador.
   - ¿Gratis (monitor en su navegador) o con APIs? Por defecto, gratis.
2. **Escribe los hechos de la marca** en `salidas/visibilidad-ia/<marca>/hechos.md`: qué vende, para quién, precios y planes, país, integraciones, diferenciales. Sácalos de la web y **pide al usuario que los valide**: la verificación de hechos compara cada respuesta con este archivo, y un hecho mal escrito genera falsas alarmas.
3. **Prepara 20–50 preguntas** (no más en la primera ronda) en el formato de `monitor/preguntas.txt` (`categoría | pregunta`):
   - Escritas como un comprador, **sin nombrar la marca** (las de marca se guardan aparte y no cuentan para la visibilidad).
   - Mezcla tipos: «mejor X para Y», «X vs Y», «alternativas a X», precio, «cómo hago Z», problema sin solución nombrada.
   - Varía persona, presupuesto, caso de uso y vocabulario (llano frente a técnico). Marca cada una con su etapa del embudo.
   - Si hay Search Console, prioriza consultas reales con forma de pregunta.
4. **Bloqueos técnicos (gratis, primero).** Ejecuta, para la home y las 3–5 páginas que más deberían citarse:
   ```bash
   node <skill-dir>/scripts/comprobar-rastreadores.mjs https://dominio.com/pagina
   ```
   Un bot de búsqueda bloqueado, un 403 del WAF, una página sin texto sin JavaScript o un `noindex` anulan todo lo demás: **arréglalos antes de medir**. Distingue bots de entrenamiento (bloquearlos es una decisión de negocio válida) de bots de búsqueda y de usuario (bloquearlos te saca de las respuestas). Si hay logs del servidor o del CDN, cuenta las visitas de cada bot y sus códigos de estado: es la prueba real.
5. **Recoge respuestas.**
   - Gratis: configura `monitor/config.json` con la marca y competidores y sigue `monitor/README.md` (captura asistida o `node src/cli.js ejecutar`).
   - Con APIs: di el coste antes (`preguntas × motores × precio`), espera el «sí» y guarda cada respuesta cruda con sus URLs citadas en `datos/visibilidad-ia/<fecha>/respuestas.jsonl`.
   - Las respuestas por API y las de la web de consumo **no son iguales**: si usas ambas, compáralas y dilo.
6. **Puntúa** (gratis):
   ```bash
   node <skill-dir>/scripts/puntuar-respuestas.mjs respuestas.jsonl \
     --marca "Marca=marca,marca.com" --competidores "Rival=rival.com; Otro=otro.es"
   ```
   Métricas por motor: **visibilidad** (% de respuestas que te nombran), **cuota de voz** (tus menciones / menciones de todas las marcas seguidas), **posición media**, **primera recomendación**, **% que cita tu dominio**, **preguntas perdidas** (nombran a un rival y no a ti) y **dominios más citados**.
7. **Lee las respuestas que pierdes** (no solo las cifras) y clasifica cada causa:
   - *Técnica*: el motor no puede leerte (paso 4).
   - *Contenido*: no tienes una página que responda esa pregunta, o la tienes pero no es extraíble (sin respuesta directa arriba, sin datos, sin comparativa honesta, precios ocultos). Pásala por el Auditor GEO PRO.
   - *Fuera de tu web*: las respuestas citan listas, comparadores, Reddit, YouTube, G2/Capterra o medios donde no apareces.
   - *Hechos*: el motor dice algo falso de ti (precio, país, funciones). Busca la página fuente de ese dato.
8. **Plan de acción** en `salidas/visibilidad-ia/<marca>/plan.md`: una tarea por fila con impacto (cuántas preguntas recupera × etapa del embudo × cuántos rivales ganan ahí), esfuerzo y la pregunta exacta con la que se recomprobará. Ordena por impacto/esfuerzo. Para cada tarea de contenido, un brief: pregunta, respuesta directa en 40–60 palabras, datos propios que aportar, secciones, fuentes que hoy cita el motor y schema recomendado.
9. **Ofrece, no empieces**: borradores de los arreglos, lista de outreach (autor de cada lista o hilo citado, con un pitch que aporte valor, nunca automático), monitorización semanal (gratis con el monitor; con APIs, coste por semana y por mes), comprobación de perfiles (G2, Capterra, Crunchbase, Wikipedia, GitHub) contra `hechos.md`.

## Recomprobación

Cuando una tarea se publica, guarda la fecha y vuelve a lanzar **las mismas preguntas en los mismos motores** al cabo de 1–4 semanas. Compara antes/después pregunta a pregunta. Una sola ejecución es ruido: mira la tendencia de al menos 3 rondas antes de concluir.

## Reglas propias de esta skill

- **Las respuestas de IA son una muestra.** Cambian con cada ejecución, la ubicación y la sesión. Reporta tamaños de muestra y evita decimales falsos.
- **Las preguntas de marca no cuentan** para la visibilidad: inflan el resultado.
- **No supongas tráfico.** Si estimas «ingresos en juego», di las dos hipótesis (qué % de la demanda pregunta a IA y qué % hace clic) y que son hipótesis.
- **Automatizar webs de consumo** puede violar sus condiciones: ofrece la captura asistida como alternativa.
- **Outreach y publicación** solo con aprobación explícita (PRINCIPIOS §2).

## Hecho

Responde con: carpeta de salidas, bloqueos técnicos encontrados (y si están resueltos), visibilidad y cuota de voz por motor con el tamaño de muestra, las 5 preguntas más importantes que ganan los competidores con los dominios que citan, hechos erróneos detectados, las 5 primeras tareas del plan, coste de la ronda y de repetirla cada semana, y lo que ofreces hacer después.
