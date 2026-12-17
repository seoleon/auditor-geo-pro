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

## Ampliación del paso 3 (F-027): precios del encordado y del grip

Añadido el 17-12-2026. Viene de `fanout-map.md`: «cuánto cuesta encordar una raqueta» es una subconsulta observada, y la página no la responde. Es la parte que no se puede redactar sin la tienda: los precios no están en ninguna página del sitio.

Añadir después de «¿Cuánto tarda el encordado de raquetas?»:

```html
<h2>¿Cuánto cuesta encordar una raqueta en MatchBallShop?</h2>
<p>[VERIFY: frase de respuesta directa con el precio del encordado estándar, por ejemplo «X € con el cordaje de la casa; si traes tu cordaje, Y €»]</p>
<table>
  <thead><tr><th>Servicio</th><th>Plazo</th><th>Precio</th></tr></thead>
  <tbody>
    <tr><td>Encordado de tenis con cordaje de la tienda</td><td>24 horas</td><td>[VERIFY]</td></tr>
    <tr><td>Encordado de tenis con cordaje propio</td><td>24 horas</td><td>[VERIFY]</td></tr>
    <tr><td>Encordado exprés</td><td>[VERIFY: plazo]</td><td>[VERIFY]</td></tr>
    <tr><td>Encordado de squash</td><td>[VERIFY]</td><td>[VERIFY: ¿se ofrece?]</td></tr>
    <tr><td>Cambio de grip o de overgrip</td><td>[VERIFY]</td><td>[VERIFY]</td></tr>
    <tr><td>Antivibrador</td><td>Al momento</td><td>[VERIFY]</td></tr>
  </tbody>
</table>
<p>Precios actualizados el [VERIFY: fecha]. ¿Cada cuánto conviene encordar? Lo explicamos en la guía <a href="/blogs/guias/cada-cuanto-encordar-raqueta">cada cuánto encordar la raqueta</a>.</p>
```

**Notas:**

- La fila del antivibrador puede enlazar al producto [Antivibradores Babolat Aero Damp x2](/products/antivibradores-de-tenis-babolat-aero-damp-x2), que está en el catálogo.
- El enlace a la guía G6 (`fanout-pages/cada-cuanto-encordar-raqueta.md`) se activa cuando la guía esté publicada.
- **FAQPage:** cuando los precios estén rellenos, sustituir en el FAQPage la pregunta «¿Cómo es la atención postventa?» por «¿Cuánto cuesta encordar una raqueta en MatchBallShop?». Es la que más se busca. Mientras falten los precios, la pregunta no entra en el schema.
- **`brand-facts.md`:** apuntar los precios también ahí, que es la fuente única de datos de la marca, y en `llms-propuesto.txt`.

**Puntuación prevista con los precios:** 71 (Evidencia de 6 a 10, Fan-out de 3 a 5).

