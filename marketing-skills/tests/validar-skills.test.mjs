import { test } from "node:test";
import assert from "node:assert/strict";
import { validarTodo, validarSkill, leerFrontmatter } from "../scripts/validar-skills.mjs";

test("el paquete real pasa la validación", () => {
  const { skills, errores } = validarTodo();
  assert.deepEqual(errores, []);
  assert.ok(skills.length >= 17);
});

test("el validador detecta los errores típicos", () => {
  const largo = "x".repeat(1100);
  const errores = validarSkill("/tmp/no-existe/mi-skill", `---\nname: otra\ndescription: "${largo}"\n---\n\n# T\n[a](falta.md)\ngraphed exec algo\n`);
  const texto = errores.join("\n");
  assert.match(texto, /no coincide con la carpeta/);
  assert.match(texto, /1100 caracteres/);
  assert.match(texto, /Úsala cuando/);
  assert.match(texto, /## Hecho/);
  assert.match(texto, /PRINCIPIOS/);
  assert.match(texto, /CLI de Graphed/);
  assert.match(texto, /enlace roto → falta\.md/);
  assert.equal(leerFrontmatter("sin frontmatter"), null);
});
