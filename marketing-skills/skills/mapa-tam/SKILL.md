---
name: mapa-tam
description: "Construye el mercado total direccionable (TAM) de una empresa B2B a partir de su web y sus mejores clientes: ICP explícito, segmentos que se prueban con 25 empresas antes de ampliar, lista de cuentas de fuentes públicas y de pago (Apollo, Exa, lookalikes, registros mercantiles), puntuación de encaje y de calor con motivos, niveles A-D, señales de compra (financiación, contrataciones, noticias, cambios de tecnología, crecimiento de plantilla) y la lista de hoy: cuentas a trabajar con el porqué, el mejor contacto y un primer correo en borrador. Nada se envía. Úsala cuando el usuario quiera un TAM, una lista de cuentas objetivo, scoring de ICP, señales de compra o intent data, prospección ABM o una alternativa a Clay/Common Room/Monaco."
argument-hint: "[web de la empresa] [a quién vende]"
---

# Mapa TAM y señales de compra

Web + clientes → ICP → segmentos → prueba de 25 → TAM → encaje (fit) × calor (heat) → niveles → señales → lista de hoy.

Aplica las reglas de [PRINCIPIOS.md](../../PRINCIPIOS.md). Mejoras sobre la original: **España/UE incluida** (registros mercantiles, CNAE, fuentes locales, mapa no limitado a EE. UU.), la puntuación es **explicable y editable** (pesos en un archivo, no un número opaco), los **datos de personas** se piden solo para cuentas A/B y con base legal documentada, y todo sale en **CSV listos para el CRM**.

## Qué necesitas

| Dato | Gratis | De pago |
|---|---|---|
| ICP | Web, clientes actuales y casos de éxito del usuario | — |
| Empresas | Directorios sectoriales, listas de ferias, registros (BORME, Companies House, OpenCorporates), LinkedIn (búsqueda manual) | Apollo, Exa (búsqueda semántica), Crunchbase, eInforma/Axesor (España) |
| Firmografía y tecnología | Web de la empresa, BuiltWith gratuito, ofertas de empleo | Apollo, BuiltWith, Wappalyzer |
| Señales | Noticias, ofertas de empleo, notas de prensa, BORME (ampliaciones de capital) | Crunchbase, Exa, PredictLeads |
| Contactos (solo A/B) | Web de la empresa | Apollo, Hunter, LeadMagic + verificación (MillionVerifier, NeverBounce) |

## Flujo por defecto

1. **Pregunta**: web, a quién vende (sector, tamaño, país, cargos compradores), hasta 10 clientes buenos (para lookalikes), tecnologías o competidores que usan sus compradores, inversores (señal de inversor común) y presupuesto máximo.
2. **ICP** en `salidas/mapa-tam/<empresa>/icp.md`: criterios obligatorios (país, tamaño, sector), deseables, excluyentes, cargos compradores, 3–5 segmentos propuestos con su fuente y 2–3 preguntas sí/no propias del negocio (p. ej. «¿vende online a otros países?»). **Valídalo con el usuario.**
3. **Prueba cada segmento con 25 empresas** (di el coste). Enseña las 10 mejores de cada uno: si trae empresas equivocadas, se cambian las entradas antes de ampliar.
4. **Ampliar** solo con el «sí» al presupuesto. Deduplica por dominio. Guarda en `cuentas.csv`.
5. **Puntúa** con `pesos.json` editable:
   - **Encaje (0–100)**: criterios del ICP cumplidos, ponderados.
   - **Calor (0–100)**: señales recientes ponderadas por antigüedad (una ronda de hace 30 días pesa más que una de hace 9 meses).
   - **Nivel**: A (encaje ≥ 75), B (≥ 55), C (≥ 35), D (resto). Cada puntuación lleva sus **motivos** en texto.
6. **Enriquecer y señales** solo en A y B primero, con presupuesto por trabajo; un error de proveedor en una cuenta se anota y se sigue.
7. **Lista de hoy** (≤ 20 cuentas): por qué ahora (la señal con fecha y enlace), mejor contacto verificado, primer correo **en borrador** que menciona la señal sin sonar a vigilancia. Respeta un tope de toques por cuenta y semana.
8. **Ofrece, no empieces**: refresco diario o semanal de señales (coste por día y mes), exportación al CRM, cruzar con conexiones de LinkedIn del usuario (su `Connections.csv`) para intros cálidas.

## Reglas propias de esta skill

- **Nada se envía.** Los correos son borradores; los envía una persona desde su herramienta.
- **Sin iniciar sesión en LinkedIn** para extraer datos (PRINCIPIOS §3).
- Las señales tienen **fecha y fuente**; sin enlace no cuentan.
- Datos personales solo de cargos compradores de cuentas A/B, con borrado a los 90 días si no se usan.

## Hecho

Responde con: ICP en una línea, cuentas por segmento y nivel, las 10 mejores cuentas con su señal más fuerte (y enlace), rutas de `cuentas.csv` y de la lista de hoy, coste gastado y lo que ofreces después.
