---
name: shorts-historias
description: "Convierte una historia real, una leyenda o un tema de «datos increíbles sobre…» en un short vertical animado de 30-60 segundos con estilo de dibujo propio: investiga y verifica los hechos con fuentes, escribe un guion narrado rápido, diseña un reparto original, genera una imagen por plano y la anima con un modelo de vídeo, y monta con voz narradora, subtítulos palabra a palabra, transiciones, música y pocos efectos. Coste estimado y aprobado antes de cada paso de pago. Úsala cuando el usuario pida un short de historia en dibujos, un vídeo faceless, un short animado de historia o de curiosidades."
argument-hint: "<historia, persona o tema> [duración] [vídeo de referencia]"
---

# Shorts de historias animadas

Historia → verificación → guion → `historia.json` → hojas de personaje → una imagen por plano → un clip por imagen → voz, tiempos, música → montaje → revisión.

Aplica las reglas de [PRINCIPIOS.md](../../PRINCIPIOS.md). Mejoras sobre la original: **proveedores intercambiables**, **en español** (ritmo de narración y números adaptados), **fuentes guardadas** junto al vídeo y un **estilo propio** obligatorio (no se imita el de un canal concreto).

## Límites de contenido

- **Nunca** sobre una persona privada ni sobre una persona viva real. Figuras históricas fallecidas, sí (como caricatura respetuosa).
- Sin personajes, estilos ni música de terceros reconocibles. Si el usuario trae un vídeo de referencia, se toma el **ritmo y el tipo de plano**, no los personajes ni el estilo exacto.

## Flujo

1. **Historia**: si solo hay un tema, propone 3–5 historias con título y gancho de una línea, y espera la elección.
2. **Verificación**: busca cada hecho en 2+ fuentes. Guarda `fuentes.md` con lo confirmado y lo que las fuentes discuten. Una cifra o fecha en disputa se omite o se dice de forma aproximada («a finales de los cincuenta»).
3. **Guion**: abre en el momento más extraño, en presente, en una frase; luego quién es, qué quería, el giro, la sorpresa y una frase final que cierra la idea. Frases cortas, **≈3 palabras por segundo en español** (≈105 palabras para 35 s). Números escritos como se dicen. Enseña guion, 3 títulos y notas de verificación; espera el «sí».
4. **`historia.json`** en `salidas/shorts/<slug>/`: título, texto, voz y velocidad, prompt de música (instrumental, sin voces), personajes (descripción visual completa con **un rasgo reconocible desde lejos**), efectos (0–3 en todo el vídeo) y planos (`en`: primeras palabras de la frase donde empieza; `personajes`; `luz`: exterior/interior/noche; `imagen`: qué se ve; `movimiento`: acción y cámara). Un plano cada ≈2 s, 14–18 para 35 s; alterna primer plano, general, detalle y reacción; nunca el mismo encuadre dos veces seguidas; sin texto en pantalla dentro de las imágenes.
5. **Estimación**: `planos × (imagen + clip) + voz + música`. Di la cifra; espera el «sí».
6. **Hojas de personaje** (una por personaje). Enséñalas: si un diseño no convence, se corrige la descripción y se rehace solo esa hoja.
7. **Producción** (en segundo plano, con caché por paso para reanudar): voz → tiempos por palabra (Whisper) → tiempos de plano → imágenes (con las hojas como referencia) → clips → música → montaje con subtítulos palabra a palabra, transiciones rápidas en los cortes y la música por debajo de la voz (−18 a −22 dB).
8. **Revisión** con una hoja de contactos (un fotograma cada 2 s): personaje que cambia de aspecto, personaje que aparece donde no debe, letras o texto dentro de la imagen, plano que no cuadra con su frase. Rehaz **solo** esos planos.

## Proveedores orientativos

Imagen: GPT Image, Imagen, Flux · Vídeo: Seedance, Kling, Veo, Runway · Voz: ElevenLabs, MiniMax, Azure · Música: una biblioteca con licencia o un generador con derechos comerciales. Un short de 35 s ronda los **8–12 €**, la mayor parte en vídeo.

## Hecho

Responde con: ruta del MP4 (`salidas/shorts/<slug>/<slug>.mp4`), duración, título elegido, hechos verificados y los omitidos por dudosos (con `fuentes.md`), planos rehechos, coste total y lo que ofreces después (versión en otro idioma, otra duración, miniatura).
