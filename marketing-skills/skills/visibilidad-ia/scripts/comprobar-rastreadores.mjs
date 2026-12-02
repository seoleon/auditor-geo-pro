#!/usr/bin/env node
// Comprueba si los rastreadores de las IA pueden leer una web: robots.txt por bot,
// respuesta del servidor a cada user agent, texto visible sin JavaScript, noindex,
// canonical, llms.txt y sitemap. Sin dependencias (Node 18+). Gratis.
//
//   node comprobar-rastreadores.mjs https://ejemplo.com/pagina [--json] [--sin-peticiones-bot]

export const BOTS = [
  // token de robots.txt, empresa, uso, UA para la prueba (null = no se prueba por UA)
  { token: "OAI-SearchBot", empresa: "OpenAI", uso: "busqueda", ua: "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; OAI-SearchBot/1.0; +https://openai.com/searchbot" },
  { token: "ChatGPT-User", empresa: "OpenAI", uso: "usuario", ua: "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0; +https://openai.com/bot" },
  { token: "GPTBot", empresa: "OpenAI", uso: "entrenamiento", ua: "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; GPTBot/1.1; +https://openai.com/gptbot" },
  { token: "Claude-SearchBot", empresa: "Anthropic", uso: "busqueda", ua: null },
  { token: "Claude-User", empresa: "Anthropic", uso: "usuario", ua: "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; Claude-User/1.0; +Claude-User@anthropic.com" },
  { token: "ClaudeBot", empresa: "Anthropic", uso: "entrenamiento", ua: "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ClaudeBot/1.0; +claudebot@anthropic.com" },
  { token: "PerplexityBot", empresa: "Perplexity", uso: "busqueda", ua: "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; PerplexityBot/1.0; +https://perplexity.ai/perplexitybot)" },
  { token: "Perplexity-User", empresa: "Perplexity", uso: "usuario", ua: null },
  { token: "Googlebot", empresa: "Google", uso: "busqueda", ua: "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)" },
  { token: "Google-Extended", empresa: "Google", uso: "entrenamiento", ua: null },
  { token: "Bingbot", empresa: "Microsoft", uso: "busqueda", ua: "Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)" },
  { token: "Applebot", empresa: "Apple", uso: "busqueda", ua: null },
  { token: "Applebot-Extended", empresa: "Apple", uso: "entrenamiento", ua: null },
  { token: "DuckAssistBot", empresa: "DuckDuckGo", uso: "busqueda", ua: null },
  { token: "MistralAI-User", empresa: "Mistral", uso: "usuario", ua: null },
  { token: "meta-externalagent", empresa: "Meta", uso: "entrenamiento", ua: null },
  { token: "Amazonbot", empresa: "Amazon", uso: "busqueda", ua: null },
  { token: "CCBot", empresa: "Common Crawl", uso: "entrenamiento", ua: null },
  { token: "Bytespider", empresa: "ByteDance", uso: "entrenamiento", ua: null },
];

const NAVEGADOR = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";

import { pathToFileURL } from "node:url";

// ---------- robots.txt (RFC 9309) ----------

export function parseRobots(texto) {
  const grupos = [];
  const sitemaps = [];
  let actual = null;
  let leyendoAgentes = false;
  for (const crudo of String(texto || "").split(/\r?\n/)) {
    const linea = crudo.replace(/#.*$/, "").trim();
    if (!linea) continue;
    const i = linea.indexOf(":");
    if (i < 0) continue;
    const clave = linea.slice(0, i).trim().toLowerCase();
    const valor = linea.slice(i + 1).trim();
    if (clave === "user-agent") {
      if (!leyendoAgentes) {
        actual = { agentes: [], reglas: [] };
        grupos.push(actual);
      }
      actual.agentes.push(valor.toLowerCase());
      leyendoAgentes = true;
    } else if (clave === "allow" || clave === "disallow") {
      leyendoAgentes = false;
      if (actual) actual.reglas.push({ permitir: clave === "allow", patron: valor });
    } else if (clave === "sitemap") {
      sitemaps.push(valor);
    } else {
      leyendoAgentes = false;
    }
  }
  return { grupos, sitemaps };
}

/** Reglas que se aplican a un token: el grupo más específico que lo nombra o, si no hay, "*". */
export function reglasPara(robots, token) {
  const t = token.toLowerCase();
  let mejor = 0;
  let reglas = [];
  for (const g of robots.grupos) {
    for (const a of g.agentes) {
      if (a === "*") continue;
      if (t === a || t.startsWith(a)) {
        if (a.length > mejor) { mejor = a.length; reglas = []; }
        if (a.length === mejor) reglas = reglas.concat(g.reglas);
      }
    }
  }
  if (mejor > 0) return { grupo: "específico", reglas };
  const comodin = robots.grupos.filter((g) => g.agentes.includes("*")).flatMap((g) => g.reglas);
  return { grupo: comodin.length || robots.grupos.some((g) => g.agentes.includes("*")) ? "*" : "ninguno", reglas: comodin };
}

function patronARegex(patron) {
  const ancla = patron.endsWith("$");
  const cuerpo = (ancla ? patron.slice(0, -1) : patron)
    .split("*")
    .map((s) => s.replace(/[.+?^${}()|[\]\\]/g, "\\$&"))
    .join(".*");
  return new RegExp("^" + cuerpo + (ancla ? "$" : ""));
}

/** true si la ruta está permitida. Gana la regla más larga; en empate, Allow. */
export function permitido(reglas, ruta) {
  let decision = { permitir: true, largo: -1, patron: null };
  for (const r of reglas) {
    if (r.patron === "") continue; // "Disallow:" vacío no bloquea nada
    if (!patronARegex(r.patron).test(ruta)) continue;
    const largo = r.patron.length;
    if (largo > decision.largo || (largo === decision.largo && r.permitir && !decision.permitir)) {
      decision = { permitir: r.permitir, largo, patron: r.patron };
    }
  }
  return decision;
}

// ---------- HTML ----------

function atributo(etiqueta, nombre) {
  const m = etiqueta.match(new RegExp(`\\b${nombre}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, "i"));
  return m ? (m[2] ?? m[3] ?? m[4] ?? "") : null;
}

export function analizarHtml(html) {
  const h = String(html || "");
  const metas = h.match(/<meta\b[^>]*>/gi) || [];
  const robotsMeta = metas
    .filter((m) => /name\s*=\s*["']?(robots|googlebot)["']?/i.test(m))
    .map((m) => (atributo(m, "content") || "").toLowerCase())
    .join(",");
  const links = h.match(/<link\b[^>]*>/gi) || [];
  const canonical = links.find((l) => /rel\s*=\s*["']?canonical/i.test(l));
  const tiposJsonLd = [];
  for (const m of h.matchAll(/<script[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const datos = JSON.parse(m[1]);
      const recorrer = (n) => {
        if (Array.isArray(n)) return n.forEach(recorrer);
        if (n && typeof n === "object") {
          if (n["@type"]) tiposJsonLd.push(...[].concat(n["@type"]));
          if (n["@graph"]) recorrer(n["@graph"]);
        }
      };
      recorrer(datos);
    } catch {
      tiposJsonLd.push("(JSON-LD no válido)");
    }
  }
  const texto = h
    .replace(/<(script|style|noscript|template|svg)\b[\s\S]*?<\/\1>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;|&#160;/g, " ")
    .replace(/&[a-z]+;|&#\d+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
  const palabras = texto ? texto.split(" ").filter((p) => /[\p{L}\p{N}]/u.test(p)).length : 0;
  const h1 = (h.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1] || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  return {
    titulo: (h.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || "").trim(),
    h1,
    idioma: (h.match(/<html\b[^>]*\blang\s*=\s*["']?([\w-]+)/i)?.[1]) || null,
    robotsMeta: robotsMeta || null,
    noindex: /noindex|\bnone\b/.test(robotsMeta),
    nosnippet: /nosnippet|max-snippet\s*:\s*0\b/.test(robotsMeta),
    canonical: canonical ? atributo(canonical, "href") : null,
    palabrasSinJs: palabras,
    tieneMainOArticle: /<(main|article)\b/i.test(h),
    tiposJsonLd: [...new Set(tiposJsonLd)],
    pareceSpa: palabras < 80 && /<div[^>]+id\s*=\s*["'](root|app|__next|__nuxt)["']/i.test(h),
  };
}

export function pareceDesafio(status, html) {
  if ([401, 403, 429, 503].includes(status)) return true;
  return /cf-chl|challenge-platform|just a moment\.\.\.|attention required|captcha|access denied/i.test(String(html).slice(0, 20000));
}

// ---------- red ----------

async function pedir(url, ua, ms = 15000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms);
  try {
    const r = await fetch(url, { headers: { "user-agent": ua, accept: "text/html,text/plain,*/*" }, redirect: "follow", signal: ctrl.signal });
    const cuerpo = (await r.text()).slice(0, 3_000_000);
    return { status: r.status, url: r.url, cabeceras: Object.fromEntries(r.headers), cuerpo };
  } catch (e) {
    return { status: 0, error: e.name === "AbortError" ? "tiempo agotado" : e.message, cuerpo: "", cabeceras: {} };
  } finally {
    clearTimeout(t);
  }
}

export async function comprobar(url, { peticionesBot = true } = {}) {
  const u = new URL(url);
  const origen = u.origin;
  const ruta = u.pathname + u.search;

  const [robotsRes, llmsRes, base] = await Promise.all([
    pedir(origen + "/robots.txt", NAVEGADOR),
    pedir(origen + "/llms.txt", NAVEGADOR),
    pedir(url, NAVEGADOR),
  ]);

  const robotsExiste = robotsRes.status >= 200 && robotsRes.status < 300 && !/<html/i.test(robotsRes.cuerpo.slice(0, 500));
  // RFC 9309: 4xx = sin restricciones; 5xx o sin respuesta = se asume todo bloqueado.
  const robotsInaccesible = robotsRes.status === 0 || robotsRes.status >= 500;
  const robots = parseRobots(robotsExiste ? robotsRes.cuerpo : "");

  const bots = [];
  for (const b of BOTS) {
    const { grupo, reglas } = reglasPara(robots, b.token);
    const enRaiz = robotsInaccesible ? { permitir: false, patron: "(robots.txt inaccesible)" } : permitido(reglas, "/");
    const enUrl = robotsInaccesible ? enRaiz : permitido(reglas, ruta);
    bots.push({ ...b, grupo, raizPermitida: enRaiz.permitir, urlPermitida: enUrl.permitir, regla: enUrl.patron });
  }

  if (peticionesBot) {
    await Promise.all(
      bots.filter((b) => b.ua).map(async (b) => {
        const r = await pedir(url, b.ua);
        b.respuesta = { status: r.status, bloqueado: r.status === 0 || pareceDesafio(r.status, r.cuerpo), error: r.error };
      }),
    );
  }

  const pagina = analizarHtml(base.cuerpo);
  const xRobots = (base.cabeceras["x-robots-tag"] || "").toLowerCase();
  const llmsExiste = llmsRes.status === 200 && /^\s*#\s+\S/.test(llmsRes.cuerpo) && !/<html/i.test(llmsRes.cuerpo.slice(0, 500));

  let sitemaps = robots.sitemaps;
  if (!sitemaps.length) {
    const s = await pedir(origen + "/sitemap.xml", NAVEGADOR);
    if (s.status === 200 && /<(urlset|sitemapindex)\b/i.test(s.cuerpo)) sitemaps = [origen + "/sitemap.xml"];
  }

  const resultado = {
    url,
    fecha: new Date().toISOString(),
    pagina: { status: base.status, urlFinal: base.url, error: base.error, xRobotsTag: xRobots || null, ...pagina, noindex: pagina.noindex || /noindex|\bnone\b/.test(xRobots) },
    robots: { status: robotsRes.status, existe: robotsExiste, inaccesible: robotsInaccesible, sitemaps },
    llmsTxt: { status: llmsRes.status, existe: llmsExiste },
    bots,
  };
  resultado.hallazgos = hallazgos(resultado);
  return resultado;
}

export function hallazgos(r) {
  const h = [];
  const add = (gravedad, texto) => h.push({ gravedad, texto });
  if (r.pagina.status === 0 || r.pagina.status >= 400) add("alta", `La página responde ${r.pagina.status || "sin conexión"}${r.pagina.error ? ` (${r.pagina.error})` : ""} a un navegador normal.`);
  if (r.robots.inaccesible) add("alta", `robots.txt responde ${r.robots.status || "sin conexión"}: los rastreadores que siguen la norma asumen que no pueden entrar en todo el sitio.`);
  for (const b of r.bots.filter((x) => x.uso === "busqueda" && !x.urlPermitida)) {
    add("alta", `robots.txt bloquea ${b.token} (${b.empresa}, búsqueda) en esta URL${b.regla ? ` por la regla «${b.regla}»` : ""}: no podrá citarla.`);
  }
  for (const b of r.bots.filter((x) => x.uso === "usuario" && !x.urlPermitida)) {
    add("media", `robots.txt bloquea ${b.token} (${b.empresa}): cuando un usuario pida abrir esta página, el asistente no podrá leerla.`);
  }
  for (const b of r.bots.filter((x) => x.respuesta?.bloqueado)) {
    add(b.uso === "entrenamiento" ? "baja" : "alta", `El servidor o el CDN responde ${b.respuesta.status || "sin conexión"} al user agent de ${b.token}. Revisa reglas de WAF/Cloudflare (la prueba falsea el UA, no la IP: confírmalo con los logs).`);
  }
  const entrenamiento = r.bots.filter((x) => x.uso === "entrenamiento" && !x.raizPermitida).map((x) => x.token);
  if (entrenamiento.length) add("info", `Bloqueas bots de entrenamiento (${entrenamiento.join(", ")}). Es una decisión válida; no afecta a la búsqueda de esas IA. Google-Extended no afecta a AI Overviews.`);
  if (r.pagina.noindex) add("alta", "La página tiene noindex: Google y Bing no la indexan y las IA que se apoyan en ellos tampoco la citarán.");
  if (r.pagina.nosnippet) add("alta", "nosnippet o max-snippet:0: Google no puede usar el texto en fragmentos ni en AI Overviews.");
  if (r.pagina.pareceSpa) add("alta", `Sin JavaScript solo hay ${r.pagina.palabrasSinJs} palabras: la mayoría de rastreadores de IA no ejecutan JS. Usa renderizado en servidor o estático.`);
  else if (r.pagina.palabrasSinJs < 150 && r.pagina.status === 200) add("media", `Solo ${r.pagina.palabrasSinJs} palabras visibles sin JavaScript: poco texto que citar.`);
  if (r.pagina.canonical && r.pagina.urlFinal) {
    try {
      const c = new URL(r.pagina.canonical, r.pagina.urlFinal);
      const f = new URL(r.pagina.urlFinal);
      if (c.href.replace(/\/$/, "") !== f.href.replace(/\/$/, "")) add("media", `El canonical apunta a otra URL (${c.href}): los motores citarán esa, no esta.`);
    } catch { /* canonical mal formado */ }
  } else if (r.pagina.status === 200) add("baja", "Sin etiqueta canonical.");
  if (!r.pagina.tiposJsonLd.length) add("baja", "Sin datos estructurados JSON-LD (Organization, Article, Product, FAQPage…).");
  if (r.pagina.tiposJsonLd.includes("(JSON-LD no válido)")) add("media", "Hay un bloque JSON-LD que no es JSON válido.");
  if (!r.llmsTxt.existe) add("info", "Sin /llms.txt. Es opcional y ningún motor grande confirma usarlo; útil para documentación técnica.");
  if (!r.robots.sitemaps.length) add("baja", "No se encuentra sitemap (ni en robots.txt ni en /sitemap.xml).");
  const orden = { alta: 0, media: 1, baja: 2, info: 3 };
  return h.sort((a, b) => orden[a.gravedad] - orden[b.gravedad]);
}

export function aMarkdown(r) {
  const si = (v) => (v ? "✅" : "❌");
  const l = [];
  l.push(`# Rastreadores de IA · ${r.url}`, "", `Fecha: ${r.fecha}`, "");
  l.push("## Hallazgos", "");
  if (!r.hallazgos.length) l.push("Sin problemas detectados.");
  for (const x of r.hallazgos) l.push(`- **${x.gravedad}** · ${x.texto}`);
  l.push("", "## Bots", "", "| Bot | Empresa | Uso | robots.txt (/) | robots.txt (URL) | Respuesta con su UA |", "|---|---|---|---|---|---|");
  for (const b of r.bots) {
    const resp = b.respuesta ? `${b.respuesta.status || "—"}${b.respuesta.bloqueado ? " ⚠️" : ""}` : "no probado";
    l.push(`| ${b.token} | ${b.empresa} | ${b.uso} | ${si(b.raizPermitida)} | ${si(b.urlPermitida)} | ${resp} |`);
  }
  const p = r.pagina;
  l.push("", "## Página", "");
  l.push(`- Estado: ${p.status}${p.urlFinal && p.urlFinal !== r.url ? ` → ${p.urlFinal}` : ""}`);
  l.push(`- Título: ${p.titulo || "—"} · H1: ${p.h1 || "—"} · idioma: ${p.idioma || "—"}`);
  l.push(`- Palabras sin JavaScript: ${p.palabrasSinJs} · <main>/<article>: ${si(p.tieneMainOArticle)}`);
  l.push(`- Robots meta: ${p.robotsMeta || "—"} · X-Robots-Tag: ${p.xRobotsTag || "—"} · canonical: ${p.canonical || "—"}`);
  l.push(`- JSON-LD: ${p.tiposJsonLd.join(", ") || "—"}`);
  l.push(`- robots.txt: ${r.robots.status} · llms.txt: ${si(r.llmsTxt.existe)} · sitemaps: ${r.robots.sitemaps.join(", ") || "—"}`);
  l.push("", "> La prueba por user agent no usa las IP reales de los bots: una regla de firewall por IP o «bots verificados» puede responder distinto. Los logs del servidor son la prueba definitiva.");
  return l.join("\n");
}

async function main() {
  const args = process.argv.slice(2);
  const url = args.find((a) => !a.startsWith("--"));
  if (!url || args.includes("--help")) {
    console.log("Uso: node comprobar-rastreadores.mjs <url> [--json] [--sin-peticiones-bot]");
    process.exit(url ? 0 : 1);
  }
  let r;
  try {
    r = await comprobar(new URL(url).href, { peticionesBot: !args.includes("--sin-peticiones-bot") });
  } catch (e) {
    console.error("No se pudo comprobar:", e.message);
    process.exit(1);
  }
  console.log(args.includes("--json") ? JSON.stringify(r, null, 2) : aMarkdown(r));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
