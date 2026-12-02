---
name: editor-video-ia
description: "Edita vídeos largos (podcast multicámara, entrevistas, webinars, grabaciones de pantalla) con un agente: sincroniza cámaras y micros, transcribe palabra por palabra, escribe la edición como un documento JSON (qué cámara suena cuándo, qué tomas se quedan, qué se corta), la renderiza con ffmpeg en local o en paralelo, y aplica notas de revisión con marca de tiempo rehaciendo solo los tramos que cambian. También saca clips cortos verticales con subtítulos. Úsala cuando el usuario quiera editar un podcast o vídeo multicámara con IA, recortar una grabación larga, quitar silencios y muletillas, sacar clips para redes o una alternativa a Descript/Frame.io."
argument-hint: "<carpeta con los archivos> [para qué es el vídeo]"
---

# Editor de vídeo con IA

Archivos → sincronización → transcripción → documento de edición → render → revisión con notas → nueva versión (solo lo que cambia).

Aplica las reglas de [PRINCIPIOS.md](../../PRINCIPIOS.md). Mejoras sobre la original: **funciona en local** con ffmpeg y Whisper (gratis), el documento de edición es **texto versionable en git**, y las notas de revisión se dan en un archivo sencillo (`notas.md` con marcas de tiempo) en lugar de una app.

## Qué necesitas

ffmpeg (con libx264), Python 3 o Node, y Whisper local (`faster-whisper` o `whisper.cpp`). Transcripción en la nube opcional (AssemblyAI, Deepgram, OpenAI) si el equipo es lento: **di el coste por hora antes**. Para renders largos en paralelo, cualquier máquina con más núcleos.

## Documento de edición

`salidas/editor-video/<proyecto>/edicion.json`:

```json
{
  "formato": { "ancho": 1920, "alto": 1080, "fps": 30 },
  "fuentes": { "camA": { "archivo": "camA.mp4", "desfase_ms": 0 }, "micB": { "archivo": "micB.wav", "desfase_ms": -1430, "ganancia_db": 6 } },
  "audio": ["micA", "micB"],
  "clips": [
    { "entrada_ms": 152000, "salida_ms": 158400, "video": "camB" },
    { "entrada_ms": 158400, "salida_ms": 171250, "video": "camA", "recorte": { "x": 0.5, "y": 0.4, "zoom": 1.2 } }
  ]
}
```

Los tiempos son de la línea de tiempo maestra (tras sincronizar). Los clips se reproducen en orden. Cada versión es un commit o un archivo `edicion.vN.json`.

## Flujo

1. **Pregunta**: para qué es (episodio completo, clips, curso), duración objetivo, qué no puede cortarse, estilo (cortes de cámara al hablante, plano general cada X segundos).
2. **Inventario y sincronización**: lista archivos con `ffprobe` (duración, fps, canales). Sincroniza por correlación de audio con la pista de referencia y guarda los desfases. Comprueba la deriva al final del archivo; si supera 1 fotograma, corrígela.
3. **Transcripción** con marcas por palabra y hablante (diarización o un micro por persona). Guarda `transcripcion.json`.
4. **Primera edición**: cámara al hablante activo (por energía de cada micro), plano general en respuestas largas, sin silencios > 0,8 s, sin falsos comienzos ni muletillas evidentes, sin tramos marcados como «fuera de grabación». Escribe `edicion.json` y un `guion.md` legible con lo que queda.
5. **Render** con ffmpeg por segmentos (cada uno en paralelo) y concatenación sin recodificar al final. Audio normalizado a −16 LUFS (podcast) o −14 LUFS (redes). Genera una versión ligera para revisar.
6. **Revisión**: el usuario escribe `notas.md` (`12:31 – quita esta respuesta`, `40:10-41:00 – plano general`). Aplica cada nota al documento, vuelve a renderizar **solo los segmentos afectados** y responde nota por nota qué se hizo.
7. **Clips** (opcional): propone 5–10 momentos con gancho autocontenido (30–60 s), recorte vertical centrado en el hablante, subtítulos palabra a palabra quemados y un título por clip.

## Reglas propias de esta skill

- **Nunca modifiques los originales**; trabaja con referencias y genera archivos nuevos.
- No subas material a servicios externos sin aprobar el coste y la privacidad (entrevistas con terceros).
- Si una nota es ambigua, pregunta antes de cortar.

## Hecho

Responde con: ruta del vídeo y del documento de edición, duración original y final, cortes hechos (cuántos y qué tipo), notas aplicadas una por una, clips generados, tiempo de render, coste (si hubo transcripción en la nube) y lo que ofreces después.
