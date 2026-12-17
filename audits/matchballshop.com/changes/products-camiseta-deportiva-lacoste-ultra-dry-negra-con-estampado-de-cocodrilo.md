# /products/camiseta-deportiva-lacoste-ultra-dry-negra-con-estampado-de-cocodrilo

Fixes: F-009, F-004, F-005, F-006, F-008. Requiere `_tema-04-fichas-producto.md`.

Página revisada el 17-12-2026: sin cambios desde la auditoría.

## Antes

- Sin caja de respuesta. El bloque de preguntas es el genérico de tienda («¿Es seguro comprar en esta página?», etc.) con marcadores sin rellenar.
- JSON-LD: Product + Offer (válido), Organization con `sameAs` vacíos. Sin BreadcrumbList ni FAQPage. Sin fecha.

## Después: valores de los metafields

**`custom.resumen_pregunta`:** ¿Sirve la camiseta Lacoste Ultra Dry para jugar al pádel?

**`custom.resumen`** (48 palabras):

> Sí. La camiseta Lacoste Ultra Dry es una camiseta multideporte apta para pádel, con tecnología Ultra Dry que evacúa la humedad. Es de punto jersey técnico con 65 % algodón y 35 % poliéster reciclado, ajuste regular y corte recto. Lleva el cocodrilo grande estampado en el pecho.

**`custom.datos_clave`:**

- Tecnología Ultra Dry para evacuar la humedad.
- Tejido: 65 % algodón y 35 % poliéster.
- Ajuste regular y corte recto.
- Cuello canalé.

**`custom.faq`** (JSON; cada pregunta se responde en la página y alimenta el FAQPage):

```json
[
 {
  "q": "¿De qué tejido es la camiseta Lacoste Ultra Dry?",
  "a": "Punto jersey técnico de 65 % algodón y 35 % poliéster reciclado. El cuello es 49 % poliéster, 47 % algodón y 4 % elastano."
 },
 {
  "q": "¿Qué ajuste tiene la camiseta Lacoste Ultra Dry?",
  "a": "Ajuste regular, con corte recto y ligeramente acampanado."
 },
 {
  "q": "¿Cómo se lava la camiseta Lacoste Ultra Dry?",
  "a": "A máquina a 30 °C como máximo en ciclo normal, sin lejía ni secadora, planchado a 150 °C como máximo y secado colgada."
 }
]
```

**`custom.actualizado`:** 2026-12-17 (poner la fecha real de publicación)

## Resultado debajo del título y el precio

```html
<section id="answer" class="answer-box">
  <h2>¿Sirve la camiseta Lacoste Ultra Dry para jugar al pádel?</h2>
  <p>Sí. La camiseta Lacoste Ultra Dry es una camiseta multideporte apta para pádel, con tecnología Ultra Dry que evacúa la humedad. Es de punto jersey técnico con 65 % algodón y 35 % poliéster reciclado, ajuste regular y corte recto. Lleva el cocodrilo grande estampado en el pecho.</p>
  <ul>
    <li>Tecnología Ultra Dry para evacuar la humedad.</li>
    <li>Tejido: 65 % algodón y 35 % poliéster.</li>
    <li>Ajuste regular y corte recto.</li>
    <li>Cuello canalé.</li>
  </ul>
  <p>Actualizado: <time datetime="2026-12-17">17/12/2026</time></p>
</section>
<!-- descripción actual -->
<section class="product-faq">
  <h2>Preguntas sobre Camiseta Lacoste Ultra Dry negra</h2>
  <h3>¿De qué tejido es la camiseta Lacoste Ultra Dry?</h3>
  <p>Punto jersey técnico de 65 % algodón y 35 % poliéster reciclado. El cuello es 49 % poliéster, 47 % algodón y 4 % elastano.</p>
  <h3>¿Qué ajuste tiene la camiseta Lacoste Ultra Dry?</h3>
  <p>Ajuste regular, con corte recto y ligeramente acampanado.</p>
  <h3>¿Cómo se lava la camiseta Lacoste Ultra Dry?</h3>
  <p>A máquina a 30 °C como máximo en ciclo normal, sin lejía ni secadora, planchado a 150 °C como máximo y secado colgada.</p>
</section>
```

## Puntuación

| | Total | Extracción | Evidencia | Entidad | Datos estr. | Frescura | Rastreo | Fan-out |
|---|---|---|---|---|---|---|---|---|
| Antes | 42 | 9 | 8 | 6 | 8 | 2 | 8 | 1 |
| Después | 68 | 19 | 9 | 9 | 13 | 7 | 8 | 3 |

La extracción no llega a 25 porque el H1 sigue siendo el nombre del producto: es el término que se busca y no se cambia. El rastreo se queda en 8 hasta resolver Bing e IndexNow.

**Lista para revisar y publicar** una vez aplicada la plantilla.
