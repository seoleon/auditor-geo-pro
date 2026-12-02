---
name: google-ads-revision
description: "Revisión diaria o semanal de una cuenta de Google Ads con el método Testing → Winners: detecta términos de búsqueda que gastan sin convertir (negativos), convertidores que merecen concordancia exacta propia, grupos que caen, salud de la entrega y reparto de presupuesto dentro de un tope. Entrega un informe con cambios propuestos y un CSV para Google Ads Editor; solo aplica cambios por la API si el usuario activa las escrituras, nunca toca la campaña de marca ni sube el presupuesto total. Úsala cuando el usuario quiera auditar o gestionar Google Ads, limpiar términos de búsqueda, añadir negativos, encontrar keywords ganadoras, reducir el CPA o montar un agente que revise la cuenta cada día."
argument-hint: "[ID de cliente de Google Ads] [informe de términos de búsqueda CSV]"
---

# Revisión de Google Ads (Testing → Winners)

Datos de la cuenta → marcador → términos de búsqueda → propuestas → aprobación → aplicar (Editor o API) → registro de cambios → siguiente revisión.

Aplica las reglas de [PRINCIPIOS.md](../../PRINCIPIOS.md). Mejoras sobre la original: **funciona sin API** (con los CSV que exporta Google Ads), las propuestas se pueden **importar en Google Ads Editor** para revisarlas allí, los umbrales son **estadísticos** (no se decide con 3 clics) y existe un **registro de cambios** con el resultado de cada uno a los 14 días.

## Estructura que asume

| Campaña | Papel | Quién la toca |
|---|---|---|
| **Testing** | Concordancia de frase/amplia sobre temas con intención. Aquí se descubren términos. | La revisión: negativos y presupuesto |
| **Winners** | Un grupo por término ganador en exacta, con su RSA. | La revisión: altas, pausas y presupuesto |
| **Marca** | Tu marca. | **Nadie.** Solo lectura. |

Si la cuenta no tiene esta estructura, la primera entrega es una propuesta para crearla (la crea una persona en la interfaz) y una lista inicial de keywords para Testing: primero las que ya convierten en la cuenta; si no hay, investigación con el Planificador de palabras clave o un proveedor (skill `seo-investigacion`), revisada con el usuario.

## Qué necesitas

| Dato | Gratis | Con API |
|---|---|---|
| Campañas, grupos, gasto, conversiones | Exportar informes (últimos 30 y 7 días) desde Google Ads | Google Ads API (developer token + OAuth o cuenta de servicio) |
| Términos de búsqueda | Informe «Términos de búsqueda» (30 días) | `search_term_view` |
| Negativos y keywords | Google Ads Editor › exportar | `campaign_criterion`, `ad_group_criterion` |

## Flujo por revisión

1. **Pregunta** (la primera vez): objetivo (CPA o ROAS objetivo), conversiones que cuentan (no microconversiones), tope de presupuesto diario total, IDs de las tres campañas, competidores y términos de marca propios, y **si quiere escrituras por API** (por defecto: no).
2. **Marcador** (7 y 30 días, por campaña y grupo): gasto, clics, conversiones, CPA/ROAS, cuota de impresiones perdida por presupuesto y por ranking. Compara con la línea base guardada en `salidas/google-ads/<cuenta>/memoria.md`.
3. **Salud de la entrega**: impresiones de ayer frente a la media de 14 días; anuncios rechazados; presupuesto agotado antes de las 18:00; seguimiento de conversiones sin datos en 48 h (si pasa, **para y avisa**: sin conversiones no se decide nada).
4. **Términos de búsqueda de Testing**:
   - **Negativo** si gasto ≥ 1,5 × CPA objetivo con 0 conversiones, o si está claramente fuera de intención (empleo, gratis, formación, otro producto, otro país). Propón el negativo en **frase o exacta**, nunca amplia de una palabra que pueda bloquear tráfico bueno.
   - **Promoción a Winners** si tiene ≥ 3 conversiones en 30 días y CPA ≤ objetivo. **Rechaza** términos de tu marca o de marcas de competidores: no se promocionan ni se usan en titulares.
   - Usa un modelo solo para clasificar intención de los términos dudosos; si el modelo no está disponible o duda, **no decidas**: deja el término para revisión humana.
5. **Winners**: pausa un grupo con CPA > 2 × objetivo durante 30 días y ≥ 2 × CPA de gasto (nunca el último grupo activo). Propón bajar puja antes que pausar si el volumen es valioso.
6. **Presupuesto**: mueve presupuesto entre Testing y Winners según CPA marginal, **sin superar el tope total** y con cambios de ≤ 20 % por día (cambios grandes reinician el aprendizaje de Smart Bidding).
7. **Entrega** en `salidas/google-ads/<cuenta>/<fecha>/`:
   - `informe.md`: marcador, alertas, cada cambio propuesto con su motivo y datos.
   - `editor.csv`: negativos y altas en el formato de importación de Google Ads Editor.
   - Actualiza `memoria.md`: líneas base, cambios aplicados, cosas a vigilar.
8. **Aplicar** solo tras aprobación: el usuario importa el CSV en Editor, o —si activó escrituras— la API aplica los cambios aprobados (prueba primero con `validateOnly: true`). Registra cada cambio con fecha.
9. **Seguimiento**: a los 14 días, evalúa cada cambio del registro (¿bajó el CPA?, ¿se perdieron conversiones?) y anótalo.

## Barreras de seguridad (no negociables)

- La campaña de **marca nunca** se modifica.
- El **presupuesto total diario nunca sube** sin una orden explícita con la cifra.
- Si los datos tienen más de 24 h de retraso, faltan IDs de campaña o falla el seguimiento de conversiones, **no se proponen cambios de escritura**: solo informe.
- Una lista de términos bloqueados (`bloqueados.json`, array de textos) que la revisión nunca promociona; si el archivo no se puede leer, no se promociona nada.

## Hecho

Responde con: ruta del informe, gasto y CPA/ROAS de 7 y 30 días frente al objetivo, alertas de salud, número de negativos y promociones propuestas (con el gasto que ahorran o el volumen que suman), cambios de presupuesto propuestos, resultado de los cambios de hace 14 días y qué queda pendiente de aprobación.
