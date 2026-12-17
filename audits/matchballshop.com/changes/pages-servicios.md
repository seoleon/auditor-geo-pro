# /pages/servicios

Fixes: F-005, F-018 y caja de respuesta.

Página revisada el 17-12-2026: sin cambios desde la auditoría.

## Antes

- Sin H1. Los cuatro servicios están como texto con títulos en negrita, no como encabezados.
- Sin precios ni plazo del servicio exprés.

## Después

Pegar en el contenido de la página (editor HTML), al principio:

```html
<h1>Servicios: encordado y reparación de raquetas en Barcelona</h1>
<section id="answer" class="answer-box">
  <h2>¿Qué servicios ofrece MatchBallShop?</h2>
  <p>En la tienda de MatchBallShop en Barcelona encordamos raquetas en 24 horas con máquinas electrónicas y encordadores profesionales, con servicio exprés si lo necesitas. También reparamos y equilibramos raquetas, ajustamos empuñaduras, cambiamos tapas y tapones, y tenemos raquetas de prueba y un mercado de segunda mano.</p>
  <ul>
    <li>Encordado en 24 horas; servicio exprés disponible.</li>
    <li>Reparación, equilibrado y ajuste de empuñadura.</li>
    <li>Raquetas de prueba antes de comprar.</li>
    <li>Precio del encordado: [VERIFY: precio estándar y exprés]</li>
  </ul>
  <p>Actualizado: <time datetime="2026-12-17">17/12/2026</time></p>
</section>
```

Respuesta: 46 palabras.

### Otros cambios

- Convertir los cuatro títulos en H2 con pregunta: «¿Cuánto tarda el encordado de raquetas?», «¿Reparáis y equilibráis raquetas?», «¿Puedo probar una raqueta antes de comprarla?», «¿Cómo es la atención postventa?». El texto de cada uno ya empieza respondiendo; en el primero, empezar por «En 24 horas.»
- Añadir FAQPage con la pregunta principal y esas 3 primeras, que se responden en la página.
- Título: «Encordado y reparación de raquetas en Barcelona | MatchBallShop».
- Meta descripción (148 caracteres): «Encordado de raquetas en 24 h, servicio exprés, reparación y equilibrado en la tienda de MatchBallShop en Barcelona. Raquetas de prueba y segunda mano.»

### Texto de los servicios con encabezados de pregunta

Sustituir los cuatro bloques actuales por:

```html
<h2>¿Cuánto tarda el encordado de raquetas?</h2>
<p>En 24 horas. Usamos máquinas electrónicas de última generación y encordadores profesionales, y tenemos servicio exprés para quien lo necesite.</p>
<h2>¿Reparáis y equilibráis raquetas?</h2>
<p>Sí. Personalizamos la raqueta según el jugador: aumentamos o reducimos la empuñadura, cambiamos tapas o tapones y la equilibramos para mejorar el rendimiento en pista.</p>
<h2>¿Puedo probar una raqueta antes de comprarla?</h2>
<p>Sí. Tenemos raquetas de prueba para que las pruebes antes de comprar, y un mercado de raquetas de segunda mano.</p>
<h2>¿Cómo es la atención postventa?</h2>
<p>Personalizada y especializada: te asesoramos para que cada producto se adapte a lo que necesitas, también después de la compra.</p>
```

Se quita el bloque «Venta de productos»: su contenido (marcas, raquetas de prueba, segunda mano) ya está en la caja de respuesta y en la pregunta sobre raquetas de prueba.

**Datos estructurados:** WebPage con speakable y FAQPage (pregunta principal más 3).

## Puntuación

| | Total | Extracción | Evidencia | Entidad | Datos estr. | Frescura | Rastreo | Fan-out |
|---|---|---|---|---|---|---|---|---|
| Antes | 28 | 5 | 5 | 5 | 2 | 2 | 8 | 1 |
| Después | 65 | 18 | 6 | 11 | 13 | 6 | 8 | 3 |

**No está lista para publicar:** tiene marcadores [VERIFY] abiertos.
