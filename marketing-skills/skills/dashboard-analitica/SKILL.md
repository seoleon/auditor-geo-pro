---
name: dashboard-analitica
description: "Construye un dashboard de analítica de marketing de solo lectura a partir de los datos reales del usuario (GA4, Search Console, Google Ads, Meta Ads, CRM, BigQuery, Postgres, CSV): descubre el esquema, pregunta qué decisión debe apoyar, escribe SQL comprobado, elige el gráfico adecuado para cada pregunta (no la plantilla de siempre), añade selector de fechas y comparación con el periodo anterior, y documenta de dónde sale cada cifra. Úsala cuando el usuario quiera un dashboard, KPIs, gráficos de marketing, un informe de rendimiento o visualizar los datos de su almacén."
argument-hint: "[fuente de datos] [métrica o pregunta]"
---

# Dashboard de analítica

Esquema real → decisión que apoya → consultas comprobadas → gráficos adecuados → filtros → definiciones → entrega.

Aplica las reglas de [PRINCIPIOS.md](../../PRINCIPIOS.md). Mejoras sobre la original: **cualquier almacén o fuente** (no un SDK concreto), el dashboard parte de **la decisión que debe apoyar** y no de una plantilla, y cada métrica lleva su **definición y su consulta** visibles para que nadie discuta de dónde sale el número.

## Flujo

1. **Descubre el esquema** sin inventar nada: lista tablas y columnas de la fuente (`INFORMATION_SCHEMA` en BigQuery/Postgres, cabeceras en CSV, exportación de GA4 a BigQuery). Si no hay esquema, **para** y pide acceso o una exportación; no escribas SQL a ciegas.
2. **Pregunta** qué decisión apoya el dashboard (p. ej. «dónde mover presupuesto», «qué contenido refrescar») y para quién es. De ahí salen 3–6 preguntas concretas; cada gráfico responde a una.
3. **Consultas**: escribe el SQL, ejecútalo con un rango pequeño y **comprueba** los totales contra la interfaz de origen (GA4, Ads) con un margen razonable. Usa parámetros para las fechas, nunca concatenes texto del usuario en el SQL. Ojo con las trampas: usuarios no se suman entre días, sesiones de GA4 en BigQuery se reconstruyen con `ga_session_id`, conversiones con distinta atribución entre plataformas, zonas horarias.
4. **Gráfico por pregunta** (carga la skill de visualización si existe):
   - Evolución → línea (con el periodo anterior en gris). Composición en el tiempo → área apilada solo si las partes suman un total con sentido.
   - Comparar categorías → barras horizontales ordenadas. Distribución → histograma. Dos dimensiones → matriz de calor. Estacionalidad diaria → calendario.
   - KPIs arriba con valor, variación frente al periodo anterior y una minigráfica; sin decimales falsos.
   - Usa al menos tres tipos distintos si las preguntas lo piden; no rellenes con gráficos que no responden a nada.
5. **Filtros**: rango de fechas con comparación, y como mucho 2 filtros más que el usuario use de verdad (canal, país, campaña).
6. **Definiciones**: un panel o pie con cada métrica, su fórmula, su fuente, la zona horaria y la hora de la última actualización.
7. **Entrega** en el stack del proyecto (React/Next con la librería de gráficos que ya use, Streamlit, Looker Studio, o un HTML estático con los datos embebidos). No toques el tema global del proyecto. Solo lectura: credenciales de lectura y ninguna consulta que escriba.

## Hecho

Responde con: dónde está el dashboard (ruta o URL), las preguntas que responde y el gráfico de cada una, la comprobación de totales frente a la fuente (con las diferencias y su motivo), las definiciones de métricas, cada cuánto se actualiza y lo que ofreces después (alertas, más fuentes, envío semanal).
