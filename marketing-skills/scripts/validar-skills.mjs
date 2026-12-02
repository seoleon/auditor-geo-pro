#!/usr/bin/env node
// Valida el paquete: frontmatter de cada SKILL.md, enlaces relativos, manifiestos del
// plugin y que el catálogo del README liste todas las skills. Sale con código 1 si falla.
//
//   node scripts/validar-skills.mjs

import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), "..");

export function leerFrontmatter(texto) {
  const m = String(texto).match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!m) return null;
  const datos = {};
  for (const linea of m[1].split(/\r?\n/)) {
    const i = linea.indexOf(":");
    if (i < 0) continue;
    let v = linea.slice(i + 1).trim();
    if (/^".*"$/.test(v)) v = JSON.parse(v);
    else if (/^'.*'$/.test(v)) v = v.slice(1, -1).replace(/''/g, "'");
    datos[linea.slice(0, i).trim()] = v;
  }
  return { datos, cuerpo: texto.slice(m[0].length) };
}

export function validarSkill(dir, texto) {
  const errores = [];
  const nombreDir = dir.split(/[\\/]/).pop();
  const fm = leerFrontmatter(texto);
  if (!fm) return [`${nombreDir}: falta el frontmatter (--- name/description ---)`];
  const { name, description } = fm.datos;
  if (name !== nombreDir) errores.push(`${nombreDir}: name «${name}» no coincide con la carpeta`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name || "")) errores.push(`${nombreDir}: name debe ser kebab-case en minúsculas`);
  if (!description) errores.push(`${nombreDir}: falta description`);
  else {
    if (description.length > 1024) errores.push(`${nombreDir}: description tiene ${description.length} caracteres (máx. 1024)`);
    if (!/(^|\s)(Úsala|Usala|Use) /u.test(description)) errores.push(`${nombreDir}: description debe decir cuándo usarla («Úsala cuando…»)`);
  }
  if (!/^## Hecho\b/m.test(fm.cuerpo)) errores.push(`${nombreDir}: falta la sección «## Hecho»`);
  if (!/PRINCIPIOS\.md/.test(fm.cuerpo)) errores.push(`${nombreDir}: debe remitir a PRINCIPIOS.md`);
  if (/graphed (exec|tools|deploy|secrets)/i.test(fm.cuerpo)) errores.push(`${nombreDir}: depende de la CLI de Graphed`);
  for (const [, destino] of fm.cuerpo.matchAll(/\]\((?!https?:|#|mailto:)([^)#\s]+)[^)]*\)/g)) {
    if (!existsSync(join(dir, destino))) errores.push(`${nombreDir}: enlace roto → ${destino}`);
  }
  return errores;
}

export function validarTodo(raiz = RAIZ) {
  const errores = [];
  const dirSkills = join(raiz, "skills");
  const skills = readdirSync(dirSkills).filter((d) => statSync(join(dirSkills, d)).isDirectory()).sort();
  for (const s of skills) {
    const f = join(dirSkills, s, "SKILL.md");
    if (!existsSync(f)) { errores.push(`${s}: falta SKILL.md`); continue; }
    errores.push(...validarSkill(join(dirSkills, s), readFileSync(f, "utf8")));
  }
  const readme = existsSync(join(raiz, "README.md")) ? readFileSync(join(raiz, "README.md"), "utf8") : "";
  for (const s of skills) if (!readme.includes(`skills/${s}/SKILL.md`)) errores.push(`README.md: el catálogo no enlaza skills/${s}/SKILL.md`);
  try {
    const p = JSON.parse(readFileSync(join(raiz, ".claude-plugin", "plugin.json"), "utf8"));
    if (!p.name || !p.version || !p.description) errores.push("plugin.json: faltan name, version o description");
  } catch (e) {
    errores.push(`plugin.json: ${e.message}`);
  }
  const mercado = join(raiz, "..", ".claude-plugin", "marketplace.json");
  if (existsSync(mercado)) {
    try {
      const m = JSON.parse(readFileSync(mercado, "utf8"));
      for (const pl of m.plugins || []) {
        if (typeof pl.source === "string" && !existsSync(join(raiz, "..", pl.source, ".claude-plugin", "plugin.json"))) {
          errores.push(`marketplace.json: ${pl.name} apunta a ${pl.source}, que no tiene .claude-plugin/plugin.json`);
        }
      }
    } catch (e) {
      errores.push(`marketplace.json: ${e.message}`);
    }
  }
  return { skills, errores };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { skills, errores } = validarTodo();
  if (errores.length) {
    console.error(errores.map((e) => `✗ ${e}`).join("\n"));
    process.exit(1);
  }
  console.log(`✓ ${skills.length} skills válidas`);
}
