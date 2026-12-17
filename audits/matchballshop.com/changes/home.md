# /

Fixes: F-001, F-014, F-005, F-003.

Página revisada el 17-12-2026: sin cambios desde la auditoría.

## Antes

- Sin H1: el primer texto es el carrusel «Bienvenidos, jugadores y jugadoras».
- Ningún párrafo dice qué es la tienda, dónde está ni desde cuándo.
- Título: «Matchball | Tienda Online Tenis, Pádel y más | Nº1 en Deportes de Raqueta – MatchBall» (dos grafías de marca y una afirmación sin fuente).

## Después

En la página de inicio: Personalizar > Añadir sección > Liquid personalizado, justo debajo del carrusel. Pegar:

```html
<h1>MatchBallShop: tienda de tenis, pádel y squash en Barcelona</h1>
<section id="answer" class="answer-box">
  <h2>¿Qué es MatchBallShop?</h2>
  <p>MatchBallShop es una tienda especializada en deportes de raqueta con tienda física en Barcelona desde 1997 y venta online en matchballshop.com. Vende raquetas, palas, zapatillas, ropa y accesorios de tenis, pádel, squash, pickleball y racketball, y encorda raquetas en 24 horas en su taller de la calle Comte d'Urgell.</p>
  <ul>
    <li>Fundada el 1 de marzo de 1997 en Barcelona por la familia Selga.</li>
    <li>Tienda: C/ Comte d'Urgell, 109, 08011 Barcelona. Tel. 93 323 43 37.</li>
    <li>Encordado en 24 horas, con servicio exprés.</li>
    <li>Envío MRW a domicilio en 24-48 h o recogida gratis en tienda.</li>
  </ul>
  <p>Actualizado: <time datetime="2026-12-17">17/12/2026</time></p>
</section>
```

Respuesta: 49 palabras.

### Otros cambios

- Poner el H1 y la caja de respuesta en un bloque de texto enriquecido justo debajo del carrusel, en el editor del tema (página de inicio > Añadir sección > Texto enriquecido). El H1 tiene que ser el primer encabezado de la página: cambiar a H2 los encabezados del carrusel si el tema los marca como H1.
- Título nuevo: «Tienda Online de Tenis, Pádel y Squash en Barcelona | MatchBallShop» (F-005, F-014).
- Meta descripción nueva (154 caracteres): «MatchBallShop, tienda de deportes de raqueta en Barcelona desde 1997. Raquetas, palas, zapatillas y ropa de tenis y pádel. Encordado en 24 h y envío MRW.»
- Cambiar a H2 el texto del bloque «Match Ball no es solo una tienda» y corregir la errata «etapase» por «etapas de».

**Datos estructurados:** WebPage con speakable apuntando a #answer (ver `_tema-05-paginas.md`).

## Puntuación

| | Total | Extracción | Evidencia | Entidad | Datos estr. | Frescura | Rastreo | Fan-out |
|---|---|---|---|---|---|---|---|---|
| Antes | 24 | 2 | 3 | 3 | 5 | 2 | 8 | 1 |
| Después | 55 | 12 | 6 | 11 | 10 | 6 | 8 | 2 |

**Lista para revisar y publicar.**
