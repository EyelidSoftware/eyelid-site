import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const cases = [
  ["blog/como-automatizar-whatsapp-empresa", "Como automatizar o WhatsApp da empresa e integrar com o CRM", ["Cada mensagem dele abre ou reinicia essa janela", "não a reinicia", "não comprova, por si só, adequação à LGPD"]],
  ["blog/ia-empresarial-com-contexto-e-limites", "IA para consultar documentos internos: fontes, permissões e limites", ["A aplicação deve filtrar fontes", "trate a execução como uma nova entrega"]],
  ["blog/automatizar-processos-com-seguranca", "Como evitar duplicidades e tratar falhas em automações de processos", ["consulte o destino ou encaminhe para revisão", "critérios de aceite e os limites acordados"]],
  ["solucoes/erp-personalizado", "ERP desenvolvido sob medida", ["não um case de ERP entregue pela Eyelid", "Emissão fiscal, obrigações contábeis", "Quero desenvolver meu ERP"]],
  ["blog/como-integrar-erp-outros-sistemas-sem-redigitar-dados", "Como integrar o ERP a outros sistemas sem redigitar dados", ["PED-DEMO-001", "Recurso nativo do ERP ou CRM", "ainda não executados", "não há reenvio cego"]],
];
const sitemap = readFileSync("dist/sitemap-0.xml", "utf8");
for (const [path, title, phrases] of cases) {
  const html = readFileSync(`dist/${path}.html`, "utf8");
  const text = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, path);
  assert.equal(html.match(/<h1[^>]*>(.*?)<\/h1>/s)?.[1].trim(), title, `${path}: exact h1`);
  assert(html.includes(`rel="canonical" href="https://eyelid.com.br/${path}"`), `${path}: canonical`);
  assert(sitemap.includes(`https://eyelid.com.br/${path}</loc>`), `${path}: sitemap`);
  assert(html.includes('content="index, follow, max-image-preview:large"'), `${path}: indexable`);
  for (const phrase of phrases) assert(text.includes(phrase), `${path}: ${phrase}`);
  if (path.startsWith("blog/")) assert.equal((html.match(/>Como podemos ajudar</g) || []).length, path.includes("como-integrar-") ? 0 : 1, `${path}: duplicate CTA`);
}
const guide = readFileSync(`dist/${cases[4][0]}.html`, "utf8");
assert.equal((guide.match(/<table(?:\s[^>]*)?>/g) || []).length, 3);
assert.equal((guide.match(/class="editorial-table"/g) || []).length, 3);
assert.equal((guide.match(/tabindex="0"/g) || []).length, 3);
const blog = readFileSync("dist/blog.html", "utf8");
assert(blog.includes(`/blog/${cases[4][0].split('/')[1]}`), "guide is reachable from blog index");
const whatsapp = readFileSync(`dist/${cases[0][0]}.html`, "utf8");
const schemas = [...whatsapp.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/g)].map(m => JSON.parse(m[1]));
const articles = schemas.filter(s => s['@type'] === 'Article');
assert.equal(articles.length, 1);
for (const url of articles[0].citation) assert(whatsapp.replace(/<script[\s\S]*?<\/script>/g, '').includes(`href="${url}"`), "citation must be visible");
console.log("PASS: cinco textos, política WhatsApp, CTA único, fontes visíveis, navegação, três tabelas, canonical e sitemap.");
