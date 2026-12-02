#!/usr/bin/env node
// Puntúa respuestas de IA ya guardadas: visibilidad, cuota de voz, posición, primera
// recomendación y dominios citados, por motor. Gratis: no llama a ninguna IA.
//
// Entrada: CSV (columnas pregunta,motor,respuesta,fuentes) o JSONL con esas claves
// (también acepta "texto"/"answer" para la respuesta y "urls"/"citas" para las fuentes).
//
//   node puntuar-respuestas.mjs respuestas.csv --marca "Holded=holded,holded.com" \
//        --competidores "Quipu=quipu,getquipu.com; Sage=sage" [--json]

import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

export function leerCsv(texto) {
  const filas = [];
  let fila = [];
  let campo = "";
  let comillas = false;
  const s = String(texto).replace(/^\uFEFF/, "");
  const cabecera = s.split(/\r?\n/, 1)[0];
  const sep = cabecera.includes(";") && !cabecera.includes(",") ? ";" : ",";
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (comillas) {
      if (c === '"' && s[i + 1] === '"') { campo += '"'; i++; }
      else if (c === '"') comillas = false;
      else campo += c;
    } else if (c === '"') comillas = true;
    else if (c === sep) { fila.push(campo); campo = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && s[i + 1] === "\n") i++;
      fila.push(campo); campo = "";
      if (fila.some((x) => x !== "")) filas.push(fila);
      fila = [];
    } else campo += c;
  }
  fila.push(campo);
  if (fila.some((x) => x !== "")) filas.push(fila);
  if (!filas.length) return [];
  const cab = filas[0].map((h) => h.trim().toLowerCase());
  return filas.slice(1).map((f) => Object.fromEntries(cab.map((h, i) => [h, f[i] ?? ""])));
}

export function leerEntrada(texto) {
  const t = String(texto).trim();
  const crudas = t.startsWith("{") || t.startsWith("[")
    ? (t.startsWith("[") ? JSON.parse(t) : t.split(/\r?\n/).filter(Boolean).map((l) => JSON.parse(l)))
    : leerCsv(t);
  return crudas.map((r) => {
    const fuentes = r.fuentes ?? r.urls ?? r.citas ?? r.sources ?? [];
    return {
      pregunta: String(r.pregunta ?? r.prompt ?? r.question ?? "").trim(),
      motor: String(r.motor ?? r.engine ?? "desconocido").trim() || "desconocido",
      respuesta: String(r.respuesta ?? r.texto ?? r.answer ?? ""),
      fuentes: (Array.isArray(fuentes) ? fuentes : String(fuentes).split(/[\s|]+/))
        .map((x) => (typeof x === "string" ? x : x?.url || "")).filter((x) => /^https?:\/\//i.test(x)),
    };
  });
}

/** "Holded=holded,holded.com; Quipu" → [{nombre, alias:[...]}] */
export function leerMarcas(def) {
  return String(def || "").split(";").map((s) => s.trim()).filter(Boolean).map((s) => {
    const [nombre, resto] = s.split("=");
    const alias = [nombre, ...(resto ? resto.split(",") : [])].map((a) => a.trim()).filter(Boolean);
    return { nombre: nombre.trim(), alias: [...new Set(alias)] };
  });
}

const normal = (s) => String(s).normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

/** Posición (índice de carácter) de la primera mención de una marca, o -1. */
export function primeraMencion(texto, marca) {
  const t = normal(texto);
  let mejor = -1;
  for (const a of marca.alias) {
    const re = new RegExp(`(^|[^\\p{L}\\p{N}])${normal(a).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?=$|[^\\p{L}\\p{N}])`, "u");
    const m = re.exec(t);
    if (m) {
      const pos = m.index + m[1].length;
      if (mejor < 0 || pos < mejor) mejor = pos;
    }
  }
  return mejor;
}

export const dominio = (url) => {
  try { return new URL(url).hostname.replace(/^www\./, "").toLowerCase(); } catch { return null; }
};

export function puntuar(respuestas, marca, competidores) {
  const todas = [marca, ...competidores];
  const dominiosMarca = marca.alias.filter((a) => /\.[a-z]{2,}$/i.test(a)).map((a) => a.toLowerCase().replace(/^www\./, ""));
  const porMotor = new Map();
  const perdidas = [];

  for (const r of respuestas) {
    if (!porMotor.has(r.motor)) {
      porMotor.set(r.motor, { motor: r.motor, respuestas: 0, conMarca: 0, primera: 0, posiciones: [], menciones: new Map(), citasMarca: 0, dominios: new Map() });
    }
    const m = porMotor.get(r.motor);
    m.respuestas++;
    const nombradas = todas
      .map((b) => ({ b, pos: primeraMencion(r.respuesta, b) }))
      .filter((x) => x.pos >= 0)
      .sort((a, b) => a.pos - b.pos);
    for (const x of nombradas) m.menciones.set(x.b.nombre, (m.menciones.get(x.b.nombre) || 0) + 1);
    const idx = nombradas.findIndex((x) => x.b === marca);
    if (idx >= 0) {
      m.conMarca++;
      m.posiciones.push(idx + 1);
      if (idx === 0) m.primera++;
    } else if (nombradas.length) {
      perdidas.push({ pregunta: r.pregunta, motor: r.motor, ganan: nombradas.map((x) => x.b.nombre) });
    }
    const doms = new Set(r.fuentes.map(dominio).filter(Boolean));
    for (const d of doms) m.dominios.set(d, (m.dominios.get(d) || 0) + 1);
    if ([...doms].some((d) => dominiosMarca.some((dm) => d === dm || d.endsWith("." + dm)))) m.citasMarca++;
  }

  const motores = [...porMotor.values()].map((m) => {
    const totalMenciones = [...m.menciones.values()].reduce((a, b) => a + b, 0);
    return {
      motor: m.motor,
      respuestas: m.respuestas,
      visibilidad: m.respuestas ? m.conMarca / m.respuestas : 0,
      cuotaDeVoz: totalMenciones ? (m.menciones.get(marca.nombre) || 0) / totalMenciones : 0,
      posicionMedia: m.posiciones.length ? m.posiciones.reduce((a, b) => a + b, 0) / m.posiciones.length : null,
      primeraRecomendacion: m.respuestas ? m.primera / m.respuestas : 0,
      citasDeTuDominio: m.respuestas ? m.citasMarca / m.respuestas : 0,
      menciones: Object.fromEntries([...m.menciones].sort((a, b) => b[1] - a[1])),
      dominiosCitados: [...m.dominios].sort((a, b) => b[1] - a[1]).slice(0, 15),
    };
  });

  const dominiosGlobal = new Map();
  for (const m of porMotor.values()) for (const [d, n] of m.dominios) dominiosGlobal.set(d, (dominiosGlobal.get(d) || 0) + n);
  return {
    marca: marca.nombre,
    competidores: competidores.map((c) => c.nombre),
    total: respuestas.length,
    motores,
    perdidas,
    dominiosCitados: [...dominiosGlobal].sort((a, b) => b[1] - a[1]).slice(0, 25),
  };
}

const pct = (x) => `${Math.round(x * 100)} %`;

export function aMarkdown(p) {
  const l = [`# Visibilidad en IA · ${p.marca}`, "", `${p.total} respuestas · competidores: ${p.competidores.join(", ") || "—"}`, ""];
  l.push("| Motor | Respuestas | Visibilidad | Cuota de voz | Posición media | 1.ª recomendación | Cita tu dominio |", "|---|---|---|---|---|---|---|");
  for (const m of p.motores) {
    l.push(`| ${m.motor} | ${m.respuestas} | ${pct(m.visibilidad)} | ${pct(m.cuotaDeVoz)} | ${m.posicionMedia ? m.posicionMedia.toFixed(1) : "—"} | ${pct(m.primeraRecomendacion)} | ${pct(m.citasDeTuDominio)} |`);
  }
  l.push("", "## Preguntas perdidas (nombran a un competidor y no a ti)", "");
  if (!p.perdidas.length) l.push("Ninguna.");
  for (const x of p.perdidas.slice(0, 30)) l.push(`- [${x.motor}] ${x.pregunta} → ${x.ganan.join(", ")}`);
  if (p.perdidas.length > 30) l.push(`- … y ${p.perdidas.length - 30} más (usa --json).`);
  l.push("", "## Dominios más citados (lista de outreach)", "");
  for (const [d, n] of p.dominiosCitados) l.push(`- ${d} · ${n}`);
  l.push("", "> Muestra de respuestas: cambian de una ejecución a otra. Compara semanas con las mismas preguntas.");
  return l.join("\n");
}

function main() {
  const args = process.argv.slice(2);
  const opt = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : undefined; };
  const archivo = args.find((a, i) => !a.startsWith("--") && !["--marca", "--competidores"].includes(args[i - 1]));
  const marcaDef = opt("--marca");
  if (!archivo || !marcaDef) {
    console.log('Uso: node puntuar-respuestas.mjs <respuestas.csv|.jsonl> --marca "Marca=alias,dominio.com" [--competidores "A=a.com; B"] [--json]');
    process.exit(1);
  }
  const [marca] = leerMarcas(marcaDef);
  const p = puntuar(leerEntrada(readFileSync(archivo, "utf8")), marca, leerMarcas(opt("--competidores")));
  console.log(args.includes("--json") ? JSON.stringify(p, null, 2) : aMarkdown(p));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
