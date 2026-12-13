# Auditoría de calidad de contenido: rg-reformaseinteriorismo.com

**Fecha del análisis:** 13/12/2026 · **Marco:** Search Quality Rater Guidelines de Google, versión del 10/12/2026 (Page Quality, Needs Met, E-E-A-T, YMYL), más los criterios de originalidad, Information Gain, vigencia, spam y GEO · **Alcance:** solo lectura; no se modificó nada en la web.

Archivos que acompañan este informe:
- `auditoria-por-url.csv`: 48 URLs y 36 columnas (separador `;`, UTF-8).
- `backlog-priorizado.csv`: 21 acciones ordenadas por ICE (impacto × confianza ÷ esfuerzo).
- `registro-verificacion-fuentes.csv`: 39 afirmaciones clasificadas (23 verificadas con fuente primaria, 13 no verificadas y 3 contradichas por la evidencia), con URL, fecha, documento, sección y evidencia.
- `comprobaciones-manuales-pendientes.md`: 18 comprobaciones que no se pueden cerrar desde fuera.

---

## 1. Resumen ejecutivo

**Veredicto global: calidad Media a Media+ (puntuación media de 58/100 en las 44 URLs indexables).** El sitio es honesto, está bien estructurado y es técnicamente limpio. Su principal debilidad no es el contenido «flojo», sino **la distancia entre lo que se afirma y lo que se demuestra**. En un negocio local que acaba de darse de alta como autónomo, esa distancia es justo lo que más pesa en el criterio de **Trust**, que según las directrices es el componente central de E-E-A-T.

**Puntos fuertes (verificados):**
- **Transparencia por encima de la media del sector.** Las fotos reales están rotuladas como «foto real» y las recreaciones IA como «recreación». Las imágenes de stock llevan «imagen de referencia». Las páginas de municipio admiten «Todavía no tenemos fotos publicadas de obras en [municipio]». Los precios llevan la nota «No es nuestra tarifa».
- **Identidad completa y coherente.** Titular identificado (Rafael Garrido de Frías, NIF publicado en el aviso legal), NAP coherente entre el HTML y el schema `GeneralContractor` y subvención pública con número de expediente.
- **Blog con buenas prácticas YMYL.** Resumen «En pocas palabras», sección «Fuentes consultadas» con fuentes oficiales (AEAT, BOE, Junta, Ayuntamiento, BOP), fecha de revisión visible y coherente con `datePublished`/`dateModified`, y aviso de carácter orientativo.
- **Técnica sin errores.** Las 48 URLs responden 200. Las 4 legales llevan `noindex, follow` y están fuera del sitemap, como corresponde. Hay canonicals y H1 únicos y redirecciones correctas (www → raíz con 301; sin barra final → con barra con 308).

**Riesgos principales:**
1. **Trayectoria sin respaldo (Trust).** «+15 años de experiencia» y «+200 reformas realizadas» aparecen en el bloque de sellos de 40+ páginas, sin ninguna prueba. Al mismo tiempo, la página de subvención declara «Inicio de la actividad como trabajador por cuenta propia» (programa 2026, expediente AUTEM/26/VA/0239). Ambas cosas pueden ser ciertas (años en el oficio frente a empresa propia nueva), pero las directrices piden basar el E-E-A-T en pruebas verificables y no en lo que el sitio dice de sí mismo. Las afirmaciones de experiencia «exageradas o levemente engañosas» llevan a un Low (SQRG 10/12/2026, §5.6, p. 63; registro V04, V31 y V32).
2. **Precios con criterio mezclado.** En la misma home conviven «precios orientativos de mercado **en la provincia**» y «rango de mercado por m² **en España** (habitissimo y cronoshare, 2026)». En baños se habla de «mínimos de mercado y máximos de nuestras obras».
3. **Experiencia poco demostrada en 9 servicios.** La cabecera es de stock en aislamiento, carpintería, fontanería, pintura, pladur, locales, oficinas, tejados y reparaciones. Ninguno tiene un caso documentado. En «Construcción de piscinas» solo hay evidencia del solado del entorno.
4. **Las 6 páginas de municipio** no tienen obras locales (lo declaran ellas mismas) y siguen una plantilla común con un 59-64 % de texto único. El riesgo de que se vean como páginas puerta o contenido escalado es moderado, no alto: incluyen datos locales reales (padrón del INE y urbanizaciones con nombre).
5. **Errores de cita en contenido YMYL (verificados contra el BOE y la AEAT).**
   - El enlace del «RD 396/2006 (amianto)» lleva a una resolución registral sin relación: BOE-A-2006-6460 en lugar de BOE-A-2006-6474 (V26).
   - La bonificación del ICIO del 95 % por «energía solar para autoconsumo» no coincide con la guía municipal, que habla del 95 % de la base imponible y solo para solar térmica (V23).
   - La prórroga de las deducciones del IRPF es correcta según el RDL 7/2026, pero la fuente enlazada (manual IRPF 2025) dice que la prórroga anterior fue derogada (V15 y V16).
   - Lo bueno: lo que el blog dice del IVA (RDL 29/2026, alquiler habitual, pago por medios bancarios y convalidación del 12/11/2026) está **verificado con el BOE y la AEAT** (V10 a V13).
6. **Caducidad inminente.** La guía de ayudas cita deducciones del IRPF «para obras hechas hasta el 31/12/2026», y hay H1 y títulos con «2026». La nueva sección 9.4 de las directrices califica como Low o Lowest las fechas que maquillan contenido antiguo. En enero de 2027 hace falta una revisión de fondo, no solo cambiar el año.

---

## 2. Método y límites (para no inventar datos)

- **Descubrimiento:** `robots.txt` → `sitemap-index.xml` → `sitemap-0.xml` (44 URLs), más un rastreo del enlazado interno que añadió 4 URLs fuera del sitemap: `/privacidad/`, `/aviso-legal/`, `/cookies/` y `/subvencion/`. **Total: 48 URLs, todas accesibles (200).**
- **Extracción automatizada:** title, meta, H1-H6, palabras, JSON-LD (tipos, fechas, autor), imágenes (propias en `/img/proyectos/` frente a stock en `/img/stock/`), enlaces salientes, robots/canonical. Duplicación medida con shingles de 8 palabras, descontando el boilerplate presente en ≥50 % de las páginas, y unicidad por frase.
- **Lectura manual completa:** home, Quiénes somos, Proyectos, Baños, Boecillo, Zaratán, IVA, Presupuesto, Servicios, Calculadora y Subvención. **Lectura parcial** (resúmenes, encabezados, fuentes y fragmentos con afirmaciones clave): las 33 restantes.
- **Puntuaciones 1-5:** son juicio experto basado en las evidencias citadas en cada fila del CSV, no datos de Google. La puntuación 0-100 es una media ponderada: PQ 20 %, Needs Met 15 %, E-E-A-T 20 % (Trust con doble peso), originalidad 10 %, Information Gain 10 %, vigencia 8 %, ausencia de spam 7 % y GEO 10 %.
- **Verificación de fuentes:**
  - **Directrices de Google.** No había una copia local en `references/`: el skill `seo-content-quality-auditor` no está instalado en esta sesión y el archivo `searchqualityevaluatorguidelines-12102026.pdf` no está en Drive. Se descargó el PDF original de Google (`guidelines.raterhub.com`, «General Guidelines — December 10, 2026», 189 páginas). Todas las secciones citadas (§2.3, §3.3.2, §4.6.5, §5.2.3, §5.6, §9.4, §12.7.6, §13.2.3) se han leído en él.
  - **Normativa.** Se cotejó en el BOE, la AEAT, la sede de la Junta de CyL y el Ayuntamiento de Valladolid. No se usaron blogs ni prensa como sustitutos en cuestiones fiscales o legales.
- **Límites que siguen abiertos** (detalle en `comprobaciones-manuales-pendientes.md`):
  - No se pudieron leer el BOP de Valladolid (conexión reiniciada), el INE, el CTE, el BOCyL, los agregadores de precios ni Google Maps. Por eso quedan sin verificar el ICIO del 3,9 %, las cifras del padrón, la clase 3 del CTE, los rangos de precios y la valoración de 4,9 ★ con 14 reseñas.
  - Las afirmaciones de la empresa («+15 años», «+200 reformas», seguro de RC, expediente de la subvención, autoría de las fotos) requieren documentación del titular.
  - No hay Search Console, tráfico ni posiciones, así que la priorización no incluye datos de demanda.

---

## 3. Resultados por dimensión

| Dimensión | Valoración | Evidencia clave |
|---|---|---|
| **Page Quality** | Media / Media+ (3-4 sobre 5) | Contenido principal extenso y útil, propósito claro y sin anuncios intrusivos. Lo frenan la experiencia demostrada y la repetición de bloques. |
| **Needs Met** | Moderately → Highly Meets en las guías y los precios | Las guías responden a la intención con resumen inicial y FAQ. Los servicios con stock y las localidades sin obras se quedan en Moderately Meets. |
| **Experience** | Débil fuera de /proyectos/ | Unas 50 fotos propias, pero los proyectos no tienen municipio, fecha, m², plazo ni coste. 9 servicios usan stock. Las 6 localidades no tienen obras. |
| **Expertise** | Correcta en el contenido, no acreditada en la persona | Explicaciones técnicas correctas (CTE, onduline, regla del 40 %). No constan formación, carnés ni revisores. |
| **Authoritativeness** | Baja (esperable en un negocio nuevo) | 14 reseñas declaradas; perfil de Facebook y de Instagram. No hay menciones de terceros evaluadas. |
| **Trust** | Media | A favor: NIF, NAP, transparencia de imágenes, fuentes oficiales y RC declarado. En contra: «+15 años / +200 reformas» sin respaldo, criterio de precios mezclado, correo de Gmail y RC sin acreditar. |
| **YMYL** | Medio en 4-5 URLs | IVA, ayudas, licencia y permiso de comunidad (dinero y obligaciones legales), piso antiguo (amianto y electricidad) y precios. En ellas se exige más E-E-A-T. |
| **Originalidad** | Media | Texto único frente al resto del sitio: 41-72 % en las páginas comerciales y 87-89 % en el blog. No hay duplicación externa detectada (no se comprobó contra la web; solo duplicación interna). |
| **Information Gain** | Media | Los datos locales (INE, ICIO del 3,9 % en Valladolid, BOP) aportan. Los precios vienen sobre todo de agregadores. Faltan datos propios (plazos reales, presupuestos). |
| **Vigencia** | Buena hoy, en riesgo en enero de 2027 | Blog revisado entre el 21 y el 25/11/2026. Hay contenido con fecha de caducidad (IRPF a 31/12/2026, «2026» en H1 y títulos). Los lastmod del sitemap son idénticos (marca de build). |
| **Spam** | Sin infracciones detectadas; riesgo moderado de doorway en las localidades | No se observan relleno de palabras clave, enlaces salientes sospechosos ni texto generado sin revisar (no se hizo una revisión exhaustiva de texto oculto). |
| **GEO** | Buena base | FAQ y FAQPage en casi todo el sitio, resúmenes «en pocas palabras», fuentes citadas, schema rico (GeneralContractor, Person, Service, BreadcrumbList). Faltan autor personal, unidades citables propias (casos con datos) y `/llms.txt` (opcional). |

---

## 4. Contenidos deficientes (puntuación más baja)

| Puntuación | URL | Motivo principal | Acción |
|---|---|---|---|
| 47 | /servicios/ | Hub con un 22 % de texto único y un 50 % de solapamiento con la home | Darle valor propio (tabla comparativa) |
| 48 | /aislamiento-, /carpinteros-, /reformas-locales-, /reformas-oficinas-, /reformas-tejados-, /reparaciones-hogar- | Cero evidencia propia del servicio; cabecera de stock | Fotos y casos propios, o acotar o fusionar el servicio |
| 49 | 6 localidades (Arroyo, Boecillo, La Cistérniga, Laguna, Tudela, Zaratán) | La propia página reconoce que no tiene obras en el municipio; plantilla común | Obras locales, o consolidar en una página del alfoz |
| 51 | /construccion-piscinas-valladolid/ | Promete construcción completa con evidencia solo del entorno | Acotar el servicio o documentar una construcción completa |

Mejor valoradas: las guías YMYL del blog (70-72), /proyectos/ (70) y /precios-reformas-valladolid/ (68).

---

## 5. Backlog priorizado (resumen; el detalle está en el CSV)

| ID | Prioridad | Acción |
|---|---|---|
| B01 | P1 | Contextualizar o demostrar «+15 años / +200 reformas» (y explicar la relación con el alta de autónomo en 2026). SQRG §5.6 |
| B18 | P1 | Corregir el enlace del RD 396/2006 (amianto) a BOE-A-2006-6474 |
| B19 | P1 | Corregir la bonificación del ICIO del 95 % (base imponible, solar térmica) |
| B20 | P1 | Citar el RDL 7/2026 para las deducciones del IRPF y enlazar la versión en español de la noticia de la AEAT sobre el RDL 29/2026 |
| B02 | P1 | Unificar la nota metodológica de precios (mercado provincial o nacional frente a datos propios) |
| B09 | P1 | Acreditar el seguro de RC, usar un correo con dominio propio y enlazar la ficha de Google |
| B04 | P1 (enero 2027) | Revisión de fondo de ayudas, IVA y precios 2026, con registro de cambios; no solo cambiar el año |
| B12 | P2 | lastmod real por URL en el sitemap y dateModified en servicios y localidades |
| B03 | P2 (mayor impacto) | Fichas de proyecto con URL propia y datos (municipio, año, m², plazo, coste, reseña) |
| B05 | P2 | Autor personal y «Revisado por» un profesional en el blog YMYL |
| B07 | P2 | Acotar o demostrar «Construcción de piscinas» |
| B21 | P2 | Sustituir las citas de prensa por fuentes oficiales (cifras de 378 M€ y 4,66 M€) |
| B11, B14, B16 | P2 | Datos propios en las guías; dar valor propio a /servicios/; diferenciar Aldeamayor |
| B06, B10, B13, B15, B08, B17 | P3 | Fotos propias en los servicios con stock; menos boilerplate; GEO por proyecto; credenciales de interiorismo; estrategia de localidades; llms.txt |

**Sugerencia de secuencia:**
- **Semana 1:** B18, B19, B20, B01, B02 y B09. Son cambios de texto y de enlaces que corrigen los riesgos de Trust.
- **Enero de 2027:** B04 y B12.
- **Primer trimestre de 2027:** B03 y B05, que es donde está el mayor salto de Information Gain y GEO.
- **Cuando haya obras nuevas:** B06, B07 y B08, a medida que se documenten.

---

## 6. Fuentes primarias consultadas (13/12/2026)

- Google, *Search Quality Evaluator General Guidelines*, 10/12/2026: [guidelines.raterhub.com/searchqualityevaluatorguidelines.pdf](https://guidelines.raterhub.com/searchqualityevaluatorguidelines.pdf). Resumen oficial: [services.google.com/fh/files/misc/hsw-sqrg.pdf](https://services.google.com/fh/files/misc/hsw-sqrg.pdf).
- BOE: [RDL 29/2026](https://www.boe.es/buscar/act.php?id=BOE-A-2026-20823), [convalidación (BOE-A-2026-23755)](https://www.boe.es/buscar/doc.php?id=BOE-A-2026-23755), [RD 326/2026, Plan Estatal de Vivienda](https://www.boe.es/buscar/act.php?id=BOE-A-2026-8872), [Ley 5/1999 de Urbanismo de CyL](https://www.boe.es/buscar/act.php?id=BOE-A-1999-12599), [RD 396/2006 (amianto)](https://www.boe.es/eli/es/rd/2006/03/31/396).
- AEAT: [Novedades RDL 29/2026](https://sede.agenciatributaria.gob.es/Sede/iva/novedades-iva/novedades-normativa-2026/real-decreto-ley-29-2026-octubre.html), [FAQ de obras en inmuebles](https://sede.agenciatributaria.gob.es/Sede/iva/iva-operaciones-inmobiliarias/preguntas-frecuentes-sobre-obras-reparaciones-inmuebles.html), [RDL 7/2026, medidas tributarias](https://sede.agenciatributaria.gob.es/Sede/todas-noticias/2026/marzo/23/medidas-materia-tributacion.html), [Manual IRPF 2025, eficiencia energética](https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c16-deducciones-generales-cuota/deducciones-obras-mejora-eficiencia-energetica-viviendas.html).
- Junta de Castilla y León: [accesibilidad de viviendas (2025)](https://www.tramitacastillayleon.jcyl.es/web/jcyl/AdministracionElectronica/es/Plantilla100Detalle/1251181050732/Ayuda012/1285572412477/Propuesta), [fomento del autoempleo (Orden IEM/757/2025)](https://www.tramitacastillayleon.jcyl.es/web/jcyl/AdministracionElectronica/es/Plantilla100Detalle/1251181050732/Ayuda012/1285549391603/Propuesta).
- Ayuntamiento de Valladolid: [Guía del contribuyente 2026](https://www.valladolid.es/es/ciudad/hacienda-economia/utilidad/servicios/beneficios-fiscales-ayuntamiento-valladolid.ficheros/1170040-Valladolid_Guia%20contribuyente_Web.pdf).

El detalle por afirmación (sección, fecha y cita literal) está en `registro-verificacion-fuentes.csv`.
