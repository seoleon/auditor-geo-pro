# /pages/about-us

Fixes: F-012, F-005, F-018.

Página revisada el 17-12-2026: sin cambios desde la auditoría.

## Antes

- Sin H1: el primer encabezado es un H2 «Nuestra historia», repetido dos veces.
- «Ahora, 28 años después» y «28 años de experiencia»: en diciembre de 2026 ya son 29, y la cifra se desfasa cada año.
- Sin meta descripción. Título «About Us – MatchBall».

## Después

Pegar en el contenido de la página (editor HTML), al principio:

```html
<h1>Quiénes somos</h1>
<section id="answer" class="answer-box">
  <h2>¿Quién está detrás de MatchBallShop?</h2>
  <p>MatchBallShop es la tienda de la familia Selga. Jaume Selga la abrió el 1 de marzo de 1997 en el centro de Barcelona con el nombre de Match Ball. Desde entonces asesora a jugadores de tenis, pádel, squash, racketball y frontenis, encorda raquetas de jugadores y clubs y selecciona el material que vende después de probarlo.</p>
  <ul>
    <li>Fundada el 1 de marzo de 1997 en Barcelona.</li>
    <li>Fundador: Jaume Selga.</li>
    <li>Tienda: C/ Comte d'Urgell, 109, Barcelona.</li>
    <li>Clientes como Alex Corretja, Tommy Robredo, Arantxa Parra y Pablo Andújar.</li>
  </ul>
  <p>Actualizado: <time datetime="2026-12-17">17/12/2026</time></p>
</section>
```

Respuesta: 56 palabras.

### Otros cambios

- Cambiar «Ahora, 28 años después, Match Ball es más que una tienda.» por «Desde 1997, MatchBallShop es más que una tienda.»
- Cambiar el bloque «28 años de experiencia» por «Desde 1997» y su primera frase «…y ahora, 28 años después, nuestra pasión…» por «…y desde 1997 nuestra pasión…».
- Quitar el H2 duplicado «Nuestra historia» y el párrafo repetido justo debajo.
- En la línea de tiempo, los hitos de 1997 y 1998 pueden mantener «Match Ball», que era el nombre de la tienda. La caja de respuesta explica el cambio una vez.
- Título nuevo: «Quiénes somos: tienda de deportes de raqueta desde 1997 | MatchBallShop».
- Meta descripción nueva (150 caracteres): «MatchBallShop es la tienda de deportes de raqueta de la familia Selga, abierta en Barcelona en 1997. Conoce nuestra historia y cómo elegimos el material.»
- Corregir «apasionado del tennis» por «apasionado del tenis» y «lidera del campeona» por «lidera el campeonato».

**Datos estructurados:** AboutPage con speakable apuntando a #answer.

## Puntuación

| | Total | Extracción | Evidencia | Entidad | Datos estr. | Frescura | Rastreo | Fan-out |
|---|---|---|---|---|---|---|---|---|
| Antes | 38 | 5 | 11 | 9 | 2 | 1 | 8 | 2 |
| Después | 64 | 12 | 13 | 13 | 10 | 6 | 8 | 2 |

**Lista para revisar y publicar.**
