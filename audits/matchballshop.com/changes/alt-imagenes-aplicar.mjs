// F-033: aplica el texto alternativo de alt-imagenes-productos.csv a las imágenes de producto.
// Usa la Admin API de Shopify (GraphQL, mutación fileUpdate). Por defecto NO cambia nada (simulación).
//
// Uso:
//   node alt-imagenes-aplicar.mjs                  # simulación: muestra lo que haría
//   SHOPIFY_TOKEN=shpat_xxx node alt-imagenes-aplicar.mjs --aplicar [--limite 5]
//
// El token sale de una app personalizada (Configuración > Apps > Desarrollar apps)
// con el permiso write_files o write_products. No lo pegues en ningún archivo del repositorio.
// Prueba primero con --limite 5 y revisa esas fichas en el admin.

import { readFileSync } from "node:fs";

const SHOP = "matchballshop.myshopify.com"; // [VERIFY: dominio .myshopify.com de la tienda]
const API = "2025-10";
const aplicar = process.argv.includes("--aplicar");
const i = process.argv.indexOf("--limite");
const limite = i > -1 ? Number(process.argv[i + 1]) : Infinity;

function parseCsv(text) {
  const rows = [];
  let row = [], cell = "", q = false;
  for (let k = 0; k < text.length; k++) {
    const c = text[k];
    if (q) {
      if (c === '"' && text[k + 1] === '"') { cell += '"'; k++; }
      else if (c === '"') q = false;
      else cell += c;
    } else if (c === '"') q = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[k + 1] === "\n") k++;
      row.push(cell); rows.push(row); row = []; cell = "";
    } else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows;
}

const [head, ...data] = parseCsv(readFileSync(new URL("./alt-imagenes-productos.csv", import.meta.url), "utf8"));
const col = Object.fromEntries(head.map((h, n) => [h, n]));
const cambios = data
  .filter(r => r.length === head.length && r[col.alt_propuesto])
  .slice(0, limite)
  .map(r => ({ id: `gid://shopify/MediaImage/${r[col.media_id]}`, alt: r[col.alt_propuesto], handle: r[col.handle] }));

console.log(`${cambios.length} imágenes ${aplicar ? "a actualizar" : "(simulación)"}`);
if (!aplicar) {
  cambios.slice(0, 10).forEach(c => console.log(`  ${c.handle}: «${c.alt}»`));
  console.log("Añade --aplicar y SHOPIFY_TOKEN para ejecutarlo.");
  process.exit(0);
}

const token = process.env.SHOPIFY_TOKEN;
if (!token) { console.error("Falta SHOPIFY_TOKEN."); process.exit(1); }

const mutation = `mutation($files: [FileUpdateInput!]!) {
  fileUpdate(files: $files) { files { id alt } userErrors { field message } }
}`;

for (let k = 0; k < cambios.length; k += 25) {
  const lote = cambios.slice(k, k + 25);
  const res = await fetch(`https://${SHOP}/admin/api/${API}/graphql.json`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Shopify-Access-Token": token },
    body: JSON.stringify({ query: mutation, variables: { files: lote.map(({ id, alt }) => ({ id, alt })) } }),
  });
  const json = await res.json();
  const errores = json.errors || json.data?.fileUpdate?.userErrors || [];
  if (errores.length) { console.error(`Lote ${k / 25 + 1}:`, JSON.stringify(errores)); process.exit(1); }
  console.log(`Lote ${k / 25 + 1}: ${lote.length} actualizadas`);
  await new Promise(r => setTimeout(r, 1000));
}
