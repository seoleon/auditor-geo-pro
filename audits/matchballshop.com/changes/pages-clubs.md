# /pages/clubs

Fixes: F-005, caja de respuesta.

Página revisada el 17-12-2026: sin cambios desde la auditoría.

## Antes

- H1 «Clubs» sin contexto. El texto usa «Match Ball» y «MatchBallShop».
- No dice cómo se consigue el descuento.

## Después

Pegar en el contenido de la página (editor HTML), al principio:

```html
<h1>Clubs</h1>
<section id="answer" class="answer-box">
  <h2>¿Qué ventajas tienen los socios de los clubs colaboradores?</h2>
  <p>Los socios de los clubs colaboradores de MatchBallShop tienen precios especiales, descuentos exclusivos y promociones en raquetas, zapatillas, pelotas, ropa técnica y accesorios. Colaboramos con 16 clubs de tenis, pádel y squash de Cataluña, entre ellos el Club Tennis Barcino, Bonasport, el Club Tennis Tarragona y el Club de Tennis Sitges.</p>
  <ul>
    <li>16 clubs colaboradores en Cataluña.</li>
    <li>Puntos de venta: MatchBallShop (Comte d'Urgell, 109), Club Tenis Barcino, Bonasport y Bela Padel Center.</li>
    <li>Descuentos y promociones para socios. [VERIFY: porcentaje de descuento o cómo se acredita ser socio]</li>
  </ul>
  <p>Actualizado: <time datetime="2026-12-17">17/12/2026</time></p>
</section>
```

Respuesta: 51 palabras.

### Otros cambios

- Cambiar «Match Ball: Comte d´Urgell, 109» por «MatchBallShop: Comte d'Urgell, 109» (con apóstrofo recto).
- Añadir un H2 «¿Cómo consigo el descuento de mi club?» con la respuesta. [VERIFY: procedimiento]

**Datos estructurados:** WebPage con speakable apuntando a #answer.

## Puntuación

| | Total | Extracción | Evidencia | Entidad | Datos estr. | Frescura | Rastreo | Fan-out |
|---|---|---|---|---|---|---|---|---|
| Antes | 38 | 7 | 9 | 8 | 2 | 2 | 8 | 2 |
| Después | 58 | 14 | 9 | 11 | 8 | 6 | 8 | 2 |

**No está lista para publicar:** tiene marcadores [VERIFY] abiertos.
