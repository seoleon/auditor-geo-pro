# /pages/contacto

Fixes: F-002, F-003, F-005, F-018.

Página revisada el 17-12-2026: sin cambios desde la auditoría.

## Antes

- La página solo tiene el formulario (Nombre, Apellido, Correo electrónico, Comentario). No hay dirección, teléfono, email ni horario.
- Sin H1 ni meta descripción.

## Después

Pegar en el contenido de la página (editor HTML), al principio:

```html
<h1>Contacto</h1>
<section id="answer" class="answer-box">
  <h2>¿Cómo contactar con MatchBallShop?</h2>
  <p>Puedes escribir a hola@matchballshop.com, llamar al 607 661 172 de 10 a 14 h o venir a la tienda de C/ Comte d'Urgell, 109, en Barcelona. La tienda abre de lunes a viernes de 10 a 14 h y de 16 a 20 h, y los sábados de 10 a 14 h. Su teléfono es el 93 323 43 37.</p>
  <ul>
    <li>Email: hola@matchballshop.com [VERIFY: email oficial]</li>
    <li>Atención online: 607 661 172, de 10 a 14 h.</li>
    <li>Tienda: C/ Comte d'Urgell, 109, 08011 Barcelona. Tel. 93 323 43 37.</li>
    <li>Horario: lunes a viernes de 10 a 14 h y de 16 a 20 h; sábados de 10 a 14 h.</li>
  </ul>
  <p>Actualizado: <time datetime="2026-12-17">17/12/2026</time></p>
</section>
```

Respuesta: 60 palabras.

### Otros cambios

- Mantener el formulario debajo de la caja de respuesta.
- Añadir un mapa con la dirección (opcional; el texto ya basta para buscadores).
- Meta descripción nueva (147 caracteres): «Contacta con MatchBallShop: hola@matchballshop.com, 607 661 172 o en la tienda de Comte d'Urgell 109, Barcelona. Horario de lunes a sábado.»

**Datos estructurados:** ContactPage con speakable apuntando a #answer. La empresa (SportingGoodsStore) ya sale en todas las páginas con F-003.

## Puntuación

| | Total | Extracción | Evidencia | Entidad | Datos estr. | Frescura | Rastreo | Fan-out |
|---|---|---|---|---|---|---|---|---|
| Antes | 15 | 1 | 1 | 2 | 2 | 2 | 7 | 0 |
| Después | 55 | 10 | 7 | 12 | 10 | 6 | 8 | 2 |

**No está lista para publicar:** tiene marcadores [VERIFY] abiertos.
