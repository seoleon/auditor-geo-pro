// Envía todas las URLs del sitemap de matchballshop.com a IndexNow.
// Uso: node submit-indexnow.mjs            (muestra lo que enviaría, sin enviar)
//      node submit-indexnow.mjs --enviar   (envía de verdad)
// Requisito: el archivo <KEY>.txt debe estar publicado en KEY_LOCATION y devolver la clave.
import { readdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HOST = 'www.matchballshop.com';
const SITEMAP = `https://${HOST}/sitemap.xml`;
const KEY = readdirSync(dirname(fileURLToPath(import.meta.url))).find(f => /^[0-9a-f]{32}\.txt$/.test(f)).slice(0, 32);
const KEY_LOCATION = process.env.KEY_LOCATION || `https://${HOST}/${KEY}.txt`;
const ENVIAR = process.argv.includes('--enviar');

const locs = xml => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].replace(/&amp;/g, '&'));
const get = async url => { const r = await fetch(url); if (!r.ok) throw new Error(`${url}: ${r.status}`); return r.text(); };

const index = await get(SITEMAP);
const urls = new Set();
for (const child of locs(index)) {
  for (const u of locs(await get(child))) if (u.startsWith(`https://${HOST}/`) && !u.includes('/cdn/')) urls.add(u);
}
const lista = [...urls];
console.log(`${lista.length} URLs en el sitemap.`);

const check = await fetch(KEY_LOCATION);
if (!check.ok || (await check.text()).trim() !== KEY) {
  console.error(`La clave no está publicada en ${KEY_LOCATION}. No se envía nada.`);
  process.exit(1);
}
if (!ENVIAR) { console.log('Modo prueba: añade --enviar para enviar.'); process.exit(0); }

for (let i = 0; i < lista.length; i += 10000) {
  const r = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: lista.slice(i, i + 10000) }),
  });
  console.log(`Lote ${i / 10000 + 1}: HTTP ${r.status}`);
}
