---
name: post-a-video
description: "Convierte una publicación de X o LinkedIn en un vídeo de motion graphics de 25-35 segundos (1080x1350 o 1080x1920) sincronizado con el pulso de una música: extrae los beats del argumento, diseña un sistema visual propio, anima con código (Remotion, Motion Canvas o HTML + Playwright + ffmpeg; Tesseract o After Effects si el usuario los tiene) y entrega el MP4, el proyecto editable y notas. Úsala cuando el usuario pegue una publicación y pida un vídeo, un motion graphic, una animación de texto o una pieza vertical para redes."
argument-hint: "<texto de la publicación> [referencia de diseño] [captura de datos reales]"
---

# Publicación → vídeo de motion graphics

Publicación → beats del argumento → concepto visual → música y rejilla de pulsos → animación en código → exportación → revisión fotograma a fotograma.

Aplica las reglas de [PRINCIPIOS.md](../../PRINCIPIOS.md). Une y mejora `post-to-video` y `tesseract-motion` de la original: **no depende de una herramienta de pago** (Remotion o HTML + ffmpeg funcionan en cualquier equipo), el concepto visual sale **del mensaje** y no de una cadena aleatoria, y la revisión incluye **legibilidad en móvil** y **subtítulos para ver sin sonido**.

## Herramientas

| Opción | Cuándo |
|---|---|
| **Remotion** (React → MP4) | Por defecto si hay Node. Proyecto editable, render determinista. Revisa su licencia si la empresa tiene más de 3 personas. |
| **HTML/CSS/JS + Playwright + ffmpeg** | Sin dependencias de vídeo: captura fotograma a fotograma y codifica con ffmpeg. |
| **Motion Canvas**, **Tesseract**, **After Effects** | Si el usuario ya los usa; entrega el proyecto en su formato. |

Comprueba antes: `node --version`, `ffmpeg -version` (con libx264). Si falta algo, enseña el comando de instalación y espera.

## Flujo

1. **Lee la publicación** y sácale los beats: gancho → pasos del mecanismo → prueba → CTA. Una escena por beat, **5–8 escenas, 25–35 s**.
   - **Señala, no corrijas en silencio**: erratas en nombres de producto, cifras que no cuadran, afirmaciones sin respaldo. Usa la lectura sensata y lístalas al final.
   - Si hay **captura de datos reales**, redibuja el gráfico de forma nativa e indica qué valores son exactos y cuáles leídos del píxel.
2. **Concepto**: un solo sistema visual (un mundo + un movimiento característico + un elemento persistente) que nace de la idea central de la publicación. Proponlo en 2–4 líneas antes de construir. Si el usuario da una **referencia de diseño**, manda sobre el concepto (tipografía, color, componentes y ritmo); nunca pongas logotipos de terceros.
3. **Música**: una pista con licencia para uso comercial (biblioteca propia del usuario, YouTube Audio Library, Pixabay Music). Detecta pulsos (p. ej. `aubio beat` o `librosa.beat.beat_track`) y guarda la rejilla en `beats.json`.
4. **Ritmo**: gancho ≈ 10 beats; la mayoría de escenas 8–12; una escena protagonista hasta ~18. Los elementos de una lista entran cada 1–2 beats; rejillas escalonadas 40–110 ms. Mantén el estado final 1–1,5 s y corta. Los cortes caen en el pulso.
5. **Construye** en `salidas/post-a-video/<slug>/`: el proyecto, un archivo de escenas con sus tiempos en beats y los textos en pantalla. Texto mínimo **48 px a 1080 de ancho**, contraste AA, márgenes seguros (no tapes la zona de interfaz de Reels/TikTok: 250 px arriba y abajo en 9:16).
6. **Subtítulos**: si hay voz, genera SRT; si no, asegúrate de que el texto en pantalla cuenta la historia sin sonido.
7. **Exporta** MP4 H.264, `yuv420p`, 30 fps, AAC 192 kbps, `-movflags +faststart`. Genera una hoja de contactos (un fotograma por segundo) con ffmpeg.
8. **Revisa** la hoja de contactos y el vídeo: texto cortado, solapes, saltos, faltas, elementos fuera de la zona segura, escenas que se quedan quietas sin motivo. Corrige y vuelve a exportar.

## Hecho

Responde con: ruta del MP4 y del proyecto editable, duración y formato, el concepto en una línea, la pista de música y su licencia, la lista de cosas que señalaste de la publicación (erratas, cifras) y lo que ofreces después (versión 1:1 o 9:16, subtítulos quemados, variantes de gancho).
