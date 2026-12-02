import { test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import {
  parseRobots, reglasPara, permitido, analizarHtml, pareceDesafio, comprobar, aMarkdown,
} from "../skills/visibilidad-ia/scripts/comprobar-rastreadores.mjs";
import {
  leerCsv, leerEntrada, leerMarcas, primeraMencion, puntuar, aMarkdown as puntuacionMd,
} from "../skills/visibilidad-ia/scripts/puntuar-respuestas.mjs";

const ROBOTS = `
# comentario
User-agent: GPTBot
User-agent: CCBot
Disallow: /

User-agent: *
Disallow: /privado/
Allow: /privado/publico$
Disallow: /*.pdf$

User-agent: Googlebot
Disallow: /solo-google/

Sitemap: https://ejemplo.test/sitemap.xml
`;

test("robots.txt: grupos, comodín y grupo específico", () => {
  const r = parseRobots(ROBOTS);
  assert.equal(r.grupos.length, 3);
  assert.deepEqual(r.sitemaps, ["https://ejemplo.test/sitemap.xml"]);
  assert.equal(permitido(reglasPara(r, "GPTBot").reglas, "/").permitir, false);
  assert.equal(permitido(reglasPara(r, "CCBot").reglas, "/blog").permitir, false);
  // OAI-SearchBot no tiene grupo propio: usa "*"
  const oai = reglasPara(r, "OAI-SearchBot");
  assert.equal(oai.grupo, "*");
  assert.equal(permitido(oai.reglas, "/").permitir, true);
  assert.equal(permitido(oai.reglas, "/privado/x").permitir, false);
  assert.equal(permitido(oai.reglas, "/privado/publico").permitir, true);
  assert.equal(permitido(oai.reglas, "/privado/publico2").permitir, false);
  assert.equal(permitido(oai.reglas, "/doc.pdf").permitir, false);
  // Googlebot tiene grupo propio y NO hereda "*"
  const g = reglasPara(r, "Googlebot");
  assert.equal(permitido(g.reglas, "/privado/x").permitir, true);
  assert.equal(permitido(g.reglas, "/solo-google/a").permitir, false);
  // Googlebot-News cae en el grupo Googlebot (prefijo)
  assert.equal(permitido(reglasPara(r, "Googlebot-News").reglas, "/solo-google/").permitir, false);
});

test("robots.txt: Disallow vacío permite y Allow gana en empate", () => {
  const r = parseRobots("User-agent: *\nDisallow:\n");
  assert.equal(permitido(reglasPara(r, "PerplexityBot").reglas, "/x").permitir, true);
  const e = parseRobots("User-agent: *\nDisallow: /a\nAllow: /a\n");
  assert.equal(permitido(reglasPara(e, "x").reglas, "/a").permitir, true);
});

test("HTML: noindex, canonical, JSON-LD, texto sin JS y SPA", () => {
  const a = analizarHtml(`<html lang="es"><head><title>T</title>
    <meta name="robots" content="noindex, follow"><link rel="canonical" href="https://e.test/b">
    <script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"Organization"},{"@type":["Article","NewsArticle"]}]}</script>
    <script>var x = "no cuenta como texto";</script></head><body><main><h1>Hola <b>mundo</b></h1><p>uno dos tres</p></main></body></html>`);
  assert.equal(a.noindex, true);
  assert.equal(a.canonical, "https://e.test/b");
  assert.deepEqual(a.tiposJsonLd.sort(), ["Article", "NewsArticle", "Organization"]);
  assert.equal(a.h1, "Hola mundo");
  assert.equal(a.idioma, "es");
  assert.equal(a.palabrasSinJs, 6); // T + Hola mundo + uno dos tres
  assert.equal(a.tieneMainOArticle, true);
  assert.equal(analizarHtml('<div id="root"></div><script src="app.js"></script>').pareceSpa, true);
  assert.equal(pareceDesafio(200, "<title>Just a moment...</title>"), true);
  assert.equal(pareceDesafio(200, "<p>ok</p>"), false);
});

test("comprobar(): sitio local con bloqueo de bots y WAF", async () => {
  const largo = "<p>" + "palabra ".repeat(300) + "</p>";
  const srv = createServer((req, res) => {
    const ua = req.headers["user-agent"] || "";
    if (req.url === "/robots.txt") { res.writeHead(200, { "content-type": "text/plain" }); return res.end("User-agent: OAI-SearchBot\nDisallow: /\n\nUser-agent: *\nAllow: /\n"); }
    if (req.url === "/llms.txt") { res.writeHead(200, { "content-type": "text/plain" }); return res.end("# Ejemplo\n> Resumen\n"); }
    if (req.url === "/sitemap.xml") { res.writeHead(404); return res.end(); }
    if (/PerplexityBot/.test(ua)) { res.writeHead(403); return res.end("Forbidden"); }
    res.writeHead(200, { "content-type": "text/html" });
    res.end(`<html><head><title>Inicio</title></head><body><main><h1>Inicio</h1>${largo}</main></body></html>`);
  });
  await new Promise((r) => srv.listen(0, "127.0.0.1", r));
  const url = `http://127.0.0.1:${srv.address().port}/`;
  try {
    const r = await comprobar(url);
    const bot = (t) => r.bots.find((b) => b.token === t);
    assert.equal(bot("OAI-SearchBot").urlPermitida, false);
    assert.equal(bot("GPTBot").urlPermitida, true);
    assert.equal(bot("PerplexityBot").respuesta.bloqueado, true);
    assert.equal(bot("Googlebot").respuesta.bloqueado, false);
    assert.equal(r.llmsTxt.existe, true);
    assert.ok(r.pagina.palabrasSinJs > 250);
    const textos = r.hallazgos.map((h) => h.texto).join("\n");
    assert.match(textos, /bloquea OAI-SearchBot/);
    assert.match(textos, /user agent de PerplexityBot/);
    assert.match(textos, /sitemap/);
    assert.equal(r.hallazgos[0].gravedad, "alta");
    assert.match(aMarkdown(r), /\| OAI-SearchBot \| OpenAI \| busqueda \| ❌/);
  } finally {
    srv.close();
  }
});

test("comprobar(): robots.txt con 5xx bloquea todo", async () => {
  const srv = createServer((req, res) => {
    if (req.url === "/robots.txt") { res.writeHead(503); return res.end(); }
    res.writeHead(200, { "content-type": "text/html" });
    res.end("<html><body><p>hola</p></body></html>");
  });
  await new Promise((r) => srv.listen(0, "127.0.0.1", r));
  try {
    const r = await comprobar(`http://127.0.0.1:${srv.address().port}/`, { peticionesBot: false });
    assert.ok(r.bots.every((b) => !b.urlPermitida));
    assert.match(r.hallazgos[0].texto, /robots\.txt responde 503/);
  } finally {
    srv.close();
  }
});

test("CSV: comillas, saltos de línea, BOM y separador punto y coma", () => {
  const filas = leerCsv('﻿pregunta,motor,respuesta\n"¿Mejor, barato?",chatgpt,"Línea 1\nLínea ""2"""\n');
  assert.equal(filas.length, 1);
  assert.equal(filas[0].pregunta, "¿Mejor, barato?");
  assert.equal(filas[0].respuesta, 'Línea 1\nLínea "2"');
  const pc = leerCsv("pregunta;motor;respuesta\nhola;gemini;adiós, amigo\n");
  assert.equal(pc[0].respuesta, "adiós, amigo");
});

test("menciones: acentos, mayúsculas y límites de palabra", () => {
  const [m] = leerMarcas("Café Pro=cafepro.es");
  assert.equal(primeraMencion("Prueba CAFE PRO hoy", m), 7);
  assert.equal(primeraMencion("ver cafepro.es", m), 4);
  const [s] = leerMarcas("Sage");
  assert.equal(primeraMencion("Message sent", s), -1);
  assert.equal(primeraMencion("Usa Sage.", s), 4);
});

test("puntuar(): visibilidad, cuota de voz, primera recomendación y pérdidas", () => {
  const datos = leerEntrada([
    JSON.stringify({ pregunta: "p1", motor: "chatgpt", respuesta: "Holded y luego Quipu", fuentes: ["https://www.holded.com/x", "https://g2.com/a"] }),
    JSON.stringify({ pregunta: "p2", motor: "chatgpt", respuesta: "Quipu es mejor que Holded", fuentes: "https://g2.com/b" }),
    JSON.stringify({ pregunta: "p3", motor: "chatgpt", respuesta: "Solo Quipu", urls: [{ url: "https://reddit.com/r" }] }),
    JSON.stringify({ pregunta: "p1", motor: "gemini", respuesta: "Nada relevante" }),
  ].join("\n"));
  const [marca] = leerMarcas("Holded=holded.com");
  const p = puntuar(datos, marca, leerMarcas("Quipu=getquipu.com"));
  const c = p.motores.find((m) => m.motor === "chatgpt");
  assert.equal(c.respuestas, 3);
  assert.equal(c.visibilidad, 2 / 3);
  assert.equal(c.cuotaDeVoz, 2 / 5);
  assert.equal(c.primeraRecomendacion, 1 / 3);
  assert.equal(c.posicionMedia, 1.5);
  assert.equal(c.citasDeTuDominio, 1 / 3);
  assert.deepEqual(p.perdidas, [{ pregunta: "p3", motor: "chatgpt", ganan: ["Quipu"] }]);
  assert.deepEqual(p.dominiosCitados[0], ["g2.com", 2]);
  assert.equal(p.motores.find((m) => m.motor === "gemini").visibilidad, 0);
  assert.match(puntuacionMd(p), /\| chatgpt \| 3 \| 67 % \| 40 %/);
});
