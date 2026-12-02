---
name: video-ugc
description: "Crea anuncios en vídeo de estilo UGC (persona hablando a cámara, vertical 1080x1920) a partir de guiones: escribe los guiones desde la web y la voz del cliente, genera la voz (TTS o voz clonada con consentimiento), anima un avatar con un modelo de vídeo, comprueba palabra por palabra con Whisper que dice el guion y corrige los errores en local con ffmpeg sin volver a renderizar. Escala a una rejilla guiones × avatares con coste aprobado antes. Etiqueta el contenido como generado por IA. Úsala cuando el usuario quiera anuncios UGC, vídeos con avatar o talking-head, una alternativa a HeyGen o muchas variaciones de un anuncio en vídeo."
argument-hint: "<guion o web> [--avatar nombre] [--formato 9:16]"
---

# Vídeo UGC con avatar

Guion → voz → vídeo del avatar → transcripción → comparación con el guion → arreglos locales → reescalado → entrega.

Aplica las reglas de [PRINCIPIOS.md](../../PRINCIPIOS.md). Une y mejora `ugc-video` y `ugc-studio` de la original: **proveedores intercambiables**, **consentimiento y etiquetado** obligatorios (Reglamento de IA de la UE, art. 50), guiones que **no se hacen pasar por testimonios reales** y una rejilla de campaña en CSV en lugar de una app.

## Antes de empezar

- **Avatar y voz**: avatares de stock con licencia comercial del proveedor, o una persona real **con consentimiento escrito** para su cara y su voz. Nunca clones a alguien sin él.
- **Etiquetado**: el vídeo indica que es contenido generado por IA (texto en pantalla o en la descripción, según la plataforma).
- **Testimonios**: un avatar no puede afirmar ser cliente ni contar resultados personales inventados. Usa formatos de «presentador» o «explicador».

## Qué necesitas

| Paso | Opciones |
|---|---|
| Guiones | La web del usuario + voz del cliente (reseñas, Reddit; ver skill `espia-anuncios`) |
| Voz | ElevenLabs, MiniMax, OpenAI TTS, Azure (≈0,1–0,3 € por 30 s) |
| Vídeo del avatar | HeyGen/Synthesia (API), Seedance, Kling, Hedra, OmniHuman (≈1–5 € por 30 s) |
| Comprobación | whisper.cpp o faster-whisper en local (gratis) |
| Edición | ffmpeg en local (gratis) |

## Flujo

1. **Guiones** (si no los trae): lee la web, saca 5–10 dolores y resultados con palabras de clientes y escribe guiones de 20–35 s: gancho en los 2 primeros segundos, un problema, un mecanismo, una prueba verificable y un CTA. ≈2,5 palabras por segundo. Sin comillas en el texto; números escritos como se dicen. **Aprobación antes de renderizar.**
2. **Coste**: `clips × duración × precio por segundo` de voz + vídeo. Espera el «sí». Empieza con **1 clip** aunque la campaña sea grande.
3. **Voz** (MP3) y **vídeo** del avatar a partir del MP3 o del guion, según el modelo. Algunos modelos hacen su propia lectura guiada por el audio: en ese caso, el audio final es el del vídeo, no el MP3 superpuesto (si no, los labios no cuadran).
4. **Comprobación** con Whisper (marcas de tiempo por palabra) contra el guion:
   - Las grafías raras de Whisper («Clavio» por «Klaviyo») **no son errores** si el MP3 original se transcribe igual: compara render frente a MP3, no frente al texto.
   - Calcula los tiempos de corte sobre fragmentos cortos (≈3–4 s), no sobre el archivo entero: las marcas de Whisper derivan hasta medio segundo en archivos largos.
5. **Arreglos en local**: tartamudeos y repeticiones → se cortan como jump cut; una palabra mal dicha → se sustituye el audio de ese tramo por el del MP3 si los labios lo toleran; si no, se vuelve a renderizar **solo ese clip**.
6. **Reescalado** sin IA (lanczos + un poco de grano) al formato final; normaliza el audio a −14 LUFS.
7. **Entrega** en `salidas/video-ugc/<campaña>/` con `rejilla.csv` (`guion, avatar, archivo, duracion, coste, estado, errores_corregidos`).

## Rejilla de campaña

Filas = guiones, columnas = avatares. Renderiza primero una celda por fila, revisa, y luego el resto en paralelo con un tope de concurrencia. Una celda fallida no detiene a las demás.

## Hecho

Responde con: carpeta de salida, clips entregados (duración y formato), errores detectados y cómo se corrigieron, clips que hubo que rehacer, cómo se etiqueta como IA, coste total y por clip, y lo que ofreces después (subtítulos, variantes de gancho, más avatares).
