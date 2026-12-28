import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const pages = [
  ['blog/como-automatizar-whatsapp-empresa', 3],
  ['blog/ia-empresarial-com-contexto-e-limites', 1],
  ['blog/automatizar-processos-com-seguranca', 2],
  ['solucoes/erp-personalizado', 1],
];
const results=[];
for (const [route, tableCount] of pages) {
 const pageHtml=await readFile(`dist/${route}.html`,'utf8');
 const html=pageHtml.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
 assert(html,`${route}: main content`);
 assert.equal((html.match(/<h1\b/g)||[]).length,1,`${route}: single h1`);
 assert(pageHtml.includes(`href="https://eyelid.com.br/${route}"`),`${route}: canonical`);
 const ctas=[...html.matchAll(/href="(mailto:[^"]+)"/g)].map(m=>m[1]);
 assert.equal(ctas.length,2,`${route}: early and closing contacts`);
 assert(ctas.every(x=>x==='mailto:contato@eyelid.com.br?subject=Vamos%20conversar%20sobre%20um%20projeto'),`${route}: exact mailto and subject`);
 assert(!/abre seu aplicativo/i.test(html),`${route}: rejected CTA explanation`);
 const tables=[...html.matchAll(/<table role="table">([\s\S]*?)<\/table>/g)];
 assert.equal(tables.length,tableCount,`${route}: complete tables`);
 for(const table of tables){
  const headers=[...table[1].matchAll(/<th scope="col" role="columnheader">([\s\S]*?)<\/th>/g)].map(m=>m[1]);
  assert(headers.length>=2,`${route}: explicit column headers`);
  const rows=[...table[1].matchAll(/<tr role="row">([\s\S]*?)<\/tr>/g)];
  assert(rows.length,`${route}: body rows`);
  for(const row of rows){
   assert.equal((row[1].match(/role="rowheader"/g)||[]).length,1,`${route}: one row header`);
   assert.equal((row[1].match(/role="cell"/g)||[]).length,headers.length-1,`${route}: complete row cells`);
   const labels=[...row[1].matchAll(/<span class="guide-cell-label" aria-hidden="true">([\s\S]*?)<\/span>/g)].map(m=>m[1]);
   assert.deepEqual(labels,headers.slice(1),`${route}: accurate mobile labels without duplicate announcements`);
  }
 }
 const ids=new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]));
 const links=[...html.matchAll(/href="#([^"]+)"/g)].map(m=>decodeURIComponent(m[1]));
 assert(links.every(id=>ids.has(id)),`${route}: all in-page links resolve`);
 results.push({route,tables:tables.length,contacts:ctas.length,anchors:links.length});
}
console.log(JSON.stringify({status:'PASS',pages:results},null,2));
