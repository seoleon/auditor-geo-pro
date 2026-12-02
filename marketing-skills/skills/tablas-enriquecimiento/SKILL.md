---
name: tablas-enriquecimiento
description: "Tabla de enriquecimiento estilo Clay en CSV o en una base de datos: una fila por persona o empresa y columnas que se ejecutan una vez por fila (buscar personas o negocios locales, cascada de correos de trabajo con verificación, teléfonos, datos de empresa, investigación con IA en la web, primera línea personalizada), con caché, coste estimado antes de cada columna, prueba con 10 filas y exportación a CSV. Proveedores intercambiables. Úsala cuando el usuario quiera una alternativa a Clay, enriquecer un CSV de leads, encontrar y verificar correos, una cascada (waterfall) de emails o teléfonos, o una lista de prospectos con datos de empresa."
argument-hint: "[CSV de entrada | web o ICP para buscar filas]"
---

# Tablas de enriquecimiento

Filas (CSV, búsqueda o a mano) → columnas (una operación por fila) → caché → verificación → CSV final.

Aplica las reglas de [PRINCIPIOS.md](../../PRINCIPIOS.md). Mejoras sobre la original: **funciona con un CSV y un script**, sin desplegar una app; **cada celda guarda su fuente y su coste**; **caché por entrada** (repetir una columna no cobra dos veces) y **cascadas configurables** que se detienen en el primer resultado verificado.

## Modelo de la tabla

`salidas/tablas/<nombre>/tabla.csv` + `columnas.json`:

```json
[
  { "id": "dominio", "tipo": "entrada" },
  { "id": "email", "tipo": "cascada", "proveedores": ["hunter", "apollo", "leadmagic"], "necesita": ["nombre", "apellido", "dominio"], "verificar": "millionverifier" },
  { "id": "sector", "tipo": "ia", "prompt": "Según la web {{dominio}}, ¿a qué sector pertenece? Responde con una de: …", "fuentes": true },
  { "id": "primera_linea", "tipo": "ia", "prompt": "…", "necesita": ["sector", "noticia_reciente"] }
]
```

Cada celda escribe su valor y, en `celdas.jsonl`, `{fila, columna, valor, fuente, coste, fecha, error}`. La caché se indexa por `proveedor + entrada normalizada`.

## Qué necesitas

| Columna | Gratis | De pago (elige) |
|---|---|---|
| Buscar empresas | Directorios, Google Maps (manual), registros públicos | Apollo, Exa, Google Places API, Outscraper |
| Buscar personas | Web de la empresa (equipo) | Apollo, GetLeads, PDL |
| Correo | Patrón `nombre@dominio` + verificación | Hunter, Apollo, LeadMagic, Prospeo (≈1–5 céntimos/encontrado) |
| Verificación | — | MillionVerifier, NeverBounce, ZeroBounce (≈0,1–0,5 céntimos) |
| Teléfono | Web de la empresa | LeadMagic, Lusha, Kaspr (caros: solo si hace falta) |
| Investigación IA | — | Un modelo con búsqueda web (≈0,5–3 céntimos/fila) |

## Flujo por defecto

1. **Pregunta**: de dónde salen las filas (CSV, búsqueda por ICP, Google Maps) y qué columnas necesita de verdad para su caso (no enriquezcas por enriquecer).
2. **Demo de 10 filas**: crea la tabla, ejecuta todas las columnas en 10 filas, enseña el resultado y el coste real por fila.
3. **Estimación** para el total: `filas × coste por fila observado` (la tasa de acierto de la cascada cambia el coste: usa la de la demo). Espera el «sí».
4. **Ejecuta por columnas**, en lotes con límite de velocidad, reintento con espera para 429/5xx y continuación donde se quedó. Un error en una fila se anota en la celda y se sigue.
5. **Verifica correos**: solo `válido` se exporta como enviable; `catch-all` y `desconocido` en columna aparte, nunca mezclados.
6. **Exporta** `final.csv` (sin columnas internas) y un resumen: acierto por columna, coste por columna, filas sin correo.

## Reglas propias de esta skill

- **Base legal** para personas (PRINCIPIOS §3): anota la fuente de cada dato personal para poder informar al interesado.
- Prompts de IA con **respuestas cerradas** cuando sea posible (listas de valores) y con la fuente citada; «no lo sé» es una respuesta válida.
- No mezcles en un mismo CSV datos de clientes del usuario con datos comprados sin marcarlos.

## Hecho

Responde con: ruta de la tabla y del CSV final, filas totales, acierto y coste por columna, correos válidos / catch-all / no encontrados, coste total y lo que ofreces después (más columnas, refresco, envío a CRM).
