// Fichas de producto: rellena custom.resumen_pregunta, custom.resumen y custom.datos_clave
// en los 177 productos de metafields-productos.csv. Usa la Admin API de Shopify
// (GraphQL, mutación metafieldsSet). Por defecto NO cambia nada (simulación).
//
// Uso:
//   node metafields-aplicar.mjs                    # simulación: muestra lo que haría
//   SHOPIFY_TOKEN=shpat_xxx node metafields-aplicar.mjs --aplicar [--limite 5]
//
// Antes: crear las definiciones de los tres metafields (_tema-04-fichas-producto.md, cambio 2).
// El token sale de una app personalizada con el permiso write_products. No lo pegues en ningún
// archivo del repositorio. metafieldsSet sobrescribe el valor que haya: prueba con --limite 5.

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

const [head, ...data] = parseCsv(readFileSync(new URL("./metafields-productos.csv", import.meta.url), "utf8"));
const col = Object.fromEntries(head.map((h, n) => [h, n]));
const productos = data.filter(r => r.length === head.length).slice(0, limite);

const metafields = productos.flatMap(r => {
  const ownerId = `gid://shopify/Product/${r[col.product_id]}`;
  const m = [{ ownerId, namespace: "custom", key: "datos_clave", type: "list.single_line_text_field", value: r[col.datos_clave] }];
  if (r[col.resumen]) {
    m.push({ ownerId, namespace: "custom", key: "resumen_pregunta", type: "single_line_text_field", value: r[col.resumen_pregunta] });
    m.push({ ownerId, namespace: "custom", key: "resumen", type: "multi_line_text_field", value: r[col.resumen] });
  }
  return m;
});

console.log(`${productos.length} productos, ${metafields.length} metafields ${aplicar ? "a escribir" : "(simulación)"}`);
if (!aplicar) {
  productos.slice(0, 5).forEach(r => console.log(`  ${r[col.handle]}: ${r[col.datos_clave]}`));
  console.log("Añade --aplicar y SHOPIFY_TOKEN para ejecutarlo.");
  process.exit(0);
}

const token = process.env.SHOPIFY_TOKEN;
if (!token) { console.error("Falta SHOPIFY_TOKEN."); process.exit(1); }

const mutation = `mutation($metafields: [MetafieldsSetInput!]!) {
  metafieldsSet(metafields: $metafields) { metafields { id } userErrors { field message } }
}`;

for (let k = 0; k < metafields.length; k += 24) {
  const lote = metafields.slice(k, k + 24);
  const res = await fetch(`https://${SHOP}/admin/api/${API}/graphql.json`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Shopify-Access-Token": token },
    body: JSON.stringify({ query: mutation, variables: { metafields: lote } }),
  });
  const json = await res.json();
  const errores = json.errors || json.data?.metafieldsSet?.userErrors || [];
  if (errores.length) { console.error(`Lote ${k / 24 + 1}:`, JSON.stringify(errores)); process.exit(1); }
  console.log(`Lote ${k / 24 + 1}: ${lote.length} metafields escritos`);
  await new Promise(r => setTimeout(r, 1000));
}
