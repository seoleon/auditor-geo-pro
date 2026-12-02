---
name: anuncios-estaticos
description: "Crea anuncios estáticos de Meta (y adaptaciones a otros formatos) fieles a la marca: lee los anuncios actuales de la marca en la Biblioteca de anuncios y el estilo de su web (colores, tipografías, logotipo, imagen de referencia), escribe una guía de estilo corta, propone 5 ideas dirigidas a ángulos que sus anuncios actuales no cubren y las genera con el modelo de imagen que elija el usuario (GPT Image, Imagen, Flux, Ideogram), con revisión de texto, logotipo y medidas antes de entregar. Úsala cuando el usuario pegue la web de una marca o un enlace de la Biblioteca de anuncios y pida anuncios estáticos, ideas de anuncios, una guía de estilo publicitaria o creatividades generadas con IA."
argument-hint: "<web de la marca> [enlace de la Biblioteca de anuncios]"
---

# Anuncios estáticos

Web + anuncios actuales → guía de estilo → 5 ideas → aprobación → generación → recorte → revisión → entrega.

Aplica las reglas de [PRINCIPIOS.md](../../PRINCIPIOS.md). Mejoras sobre la original: **modelo de imagen intercambiable**, **texto superpuesto en local** como alternativa cuando el modelo escribe mal (el titular se compone con la tipografía real), **varios formatos** desde la misma idea (1080×1350, 1080×1080, 1080×1920) y una **lista de revisión** que bloquea la entrega si algo falla.

## Qué necesitas

| Paso | Gratis | De pago |
|---|---|---|
| Anuncios actuales | Biblioteca de anuncios de Meta (web/API) | ScrapeCreators, Apify |
| Estilo de la web | `curl` + lectura del HTML/CSS | — |
| Generación | — | GPT Image (≈4–20 céntimos/imagen según calidad), Imagen, Flux, Ideogram (mejor con texto) |
| Recorte y texto superpuesto | ImageMagick, `sharp` o Pillow | — |

## Flujo

1. **Anuncios actuales**: localiza la página correcta (compara nombre de usuario y dominio; si hay varias, pregunta). Recoge hasta 3 páginas de resultados en `datos/anuncios-estaticos/<marca>/anuncios.csv` y anota con qué abren: prueba social, dolor u oferta.
2. **Estilo de la web** con `curl` (sin navegador): colores (hex, rgb y variables CSS), `font-family` y pesos, textos de H1–H3, `og:image` y el logotipo (SVG si existe). Descarga la `og:image` y **mírala** para confirmar el estilo.
3. **Guía de estilo** en `salidas/anuncios-estaticos/<marca>/guia.md` (≈40 líneas): paleta con hex, tipografías, composición, reglas de texto (mayúsculas, longitud), tipo de imagen y prohibiciones.
4. **5 ideas**, una línea cada una: visual, titular (3–8 palabras), subtítulo, CTA y el ángulo no cubierto al que apunta. **Enséñalas y espera aprobación** (salvo que el usuario ya pidiera generarlas).
5. **Coste**: imágenes × formatos × precio del modelo elegido. Espera el «sí».
6. **Genera** una petición por anuncio (`<n>-<nombre>.req.json` con prompt, proporción, resolución e imagen de referencia). Bloque de estilo en el prompt: colores con hex, tipografía descrita, logotipo pequeño «exactamente como en la referencia», CTA en píldora, «renderiza el texto exactamente como está escrito», «usa solo el logotipo y el estilo de la referencia; no copies su titular ni logotipos de clientes», «sin sombras exageradas, sin robots ni imaginería de IA brillante». Lanza los anuncios en paralelo, guarda la respuesta junto a cada petición y **no regeneres** lo que ya tiene PNG.
7. **Plan B para el texto**: si el modelo falla dos veces con el texto, genera la imagen **sin texto** y compón titular, subtítulo y CTA en local con la tipografía de la marca.
8. **Recorta** al centro a 1080×1350 (y a los demás formatos pedidos) y guarda en `salidas/anuncios-estaticos/<marca>/`.

## Revisión (bloquea la entrega)

Mira cada PNG a tamaño reducido y comprueba:

- [ ] Texto sin faltas y exactamente igual al aprobado.
- [ ] Ningún usuario, URL, precio o dato inventado (p. ej. un `@marca` falso).
- [ ] Logotipo correcto; sin logotipos de terceros copiados.
- [ ] Medidas exactas del formato.
- [ ] Afirmaciones que la marca puede probar (políticas de Meta y normativa de publicidad).
- [ ] Si hay personas generadas que parecen clientes reales, se indica que es imagen generada (PRINCIPIOS §3).

## Hecho

Responde con: carpeta de salida, guía de estilo, las 5 ideas con el ángulo que cubre cada una, archivos generados por formato, los que fallaron o se rehicieron con texto local, coste total y lo que ofreces después (variantes, más formatos, test A/B).
