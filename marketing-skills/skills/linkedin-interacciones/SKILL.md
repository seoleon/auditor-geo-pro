---
name: linkedin-interacciones
description: "Convierte la interacción en LinkedIn (reacciones y comentarios de una publicación, o las nuevas interacciones de un perfil cada día) en una lista de leads: perfil, empresa, cargo, encaje con el ICP, correo de trabajo de una cascada de proveedores verificado, exclusión de quien ya está en el CRM y CSV final. Sin iniciar sesión con la cuenta del usuario y con base legal RGPD documentada. Úsala cuando el usuario dé una publicación o perfil de LinkedIn y quiera saber quién interactuó, enriquecer a esas personas con correo, o seguir cada día a quien interactúa con un perfil."
argument-hint: "<URL de publicación o perfil de LinkedIn>"
---

# Interacciones de LinkedIn → leads

Publicación o perfil → quién reaccionó o comentó → filtro de ICP → excluir CRM → correo (cascada) → verificación → CSV.

Aplica las reglas de [PRINCIPIOS.md](../../PRINCIPIOS.md). Une y mejora dos skills de la original (`post-engagers` y `enrich-linkedin-engagers`): **filtra por ICP antes de pagar correos** (la mayoría de quienes reaccionan no son compradores), prioriza **comentarios sobre reacciones** (más intención) y deja documentada la **base legal**.

## Antes de empezar: riesgo y legalidad

- Las condiciones de LinkedIn prohíben extraer datos con herramientas no autorizadas. **No inicies sesión** con la cuenta del usuario ni automatices su navegador para extraer. Usa: la exportación manual (el usuario copia la lista de reacciones), un proveedor que asuma el riesgo (Apify, ScrapeCreators, PhantomBuster) o, para sus propias publicaciones de página, la API oficial de LinkedIn.
- RGPD: interés legítimo documentado, informar de la fuente en el primer contacto, baja en un clic, borrado a los 90 días si no hay relación (PRINCIPIOS §3).

## Flujo por defecto

1. **Pregunta**: URL de la publicación o del perfil, ICP en una frase (cargos, sector, tamaño, país), CRM para excluir (exportación CSV o API) y si quiere seguimiento diario.
2. **Recoge** interacciones (di el coste del proveedor antes). Por persona: nombre, titular, URL del perfil, tipo (comentario/reacción), texto del comentario. Guarda crudo en `datos/linkedin/<fecha>/`.
3. **Filtra por ICP** (gratis o muy barato): clasifica titular y empresa como `encaja / dudoso / no encaja` con motivo. Descarta empleados del propio usuario y competidores.
4. **Excluye el CRM** por URL de perfil, correo o nombre + empresa.
5. **Correo** solo para `encaja` (y `dudoso` si el usuario quiere): cascada de proveedores que se detiene en el primer resultado y verificación. Solo `válido` es enviable.
6. **CSV** en `salidas/linkedin/<publicacion>/leads.csv`: `nombre, cargo, empresa, dominio, perfil, tipo_interaccion, comentario, encaje, motivo, email, estado_email, fuente_email, fecha`.
7. **Seguimiento diario** (opcional, apagado por defecto): cada día, solo las **interacciones nuevas** de las publicaciones recientes del perfil; deduplicación contra todo lo anterior; tope de gasto diario.

## Ideas de primer mensaje

Si el usuario lo pide, un borrador por lead que mencione **el tema de la publicación** (no «vi que diste like»), aporte algo útil y ofrezca la baja. Nada se envía.

## Hecho

Responde con: personas encontradas (comentarios / reacciones), cuántas encajan con el ICP, excluidas por CRM, correos válidos / dudosos / no encontrados, ruta del CSV, coste y estado del seguimiento diario.
