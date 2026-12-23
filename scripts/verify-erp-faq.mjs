import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {execFileSync} from 'node:child_process';

const slug='como-integrar-erp-outros-sistemas-sem-redigitar-dados';
const path=`src/articles/${slug}.md`;
const baseline=execFileSync('git',['show',`dcfed60227e162bdc42af6aedc499d685afc1bfb:${path}`],{encoding:'utf8'});
const md=readFileSync(path,'utf8');
const faqStart=md.indexOf('## Perguntas frequentes sobre integração de ERP');
const faqEnd=md.indexOf('## O que levar para conversar sobre a integração');
assert(faqStart>0 && faqEnd>faqStart);
// A rodada CTA/fluxograma acrescenta um bloco, sem reescrever o corpo aprovado.
const flow=md.match(/<section class="erp-flow" aria-labelledby="fluxo-pedido-title">[\s\S]*?<\/section>\n\n/);
assert(flow, 'educational flow must exist');
assert.equal((md.match(/<section class="erp-flow"/g)||[]).length,1);
const withoutFaq=(md.slice(0,faqStart)+md.slice(faqEnd)).replace(flow[0],'');
assert.equal(withoutFaq.split('\n\nFoto ilustrativa:')[0].trim(),baseline.trim(),'original body, tables, links and CTA must be preserved exactly');
const faq=md.slice(faqStart,faqEnd);
const questions=[...faq.matchAll(/(?:^### (.+)$|<h3 id="[^"]+">(.+)<\/h3>)/gm)].map(m=>m[1]||m[2]);
assert.equal(questions.length,16);
assert.equal(new Set(questions).size,16);
const html=readFileSync(`dist/blog/${slug}.html`,'utf8');
const faqHtml=html.slice(html.indexOf('<h2 id="perguntas-frequentes-sobre-integração-de-erp"'),html.indexOf('<h2 id="o-que-levar-para-conversar-sobre-a-integração"'));
assert.equal((faqHtml.match(/<h3[ >]/g)||[]).length,16);
assert(html.includes('class="erp-contact"') && html.includes('Conversar por e-mail'));
assert(html.includes('Sem reenvio cego.') && html.includes('Revisão e conciliação'));
assert.equal((html.match(/<table(?:\s[^>]*)?>/g)||[]).length,3);
assert.equal((html.match(/class="editorial-table"/g)||[]).length,3);
assert.equal((html.match(/tabindex="0"/g)||[]).length,3);
assert(!html.includes('FAQPage'),'no additional structured-data promise');
assert.equal((html.match(/<details class="erp-question"/g)||[]).length,16,'native FAQ disclosures');
assert.equal((html.match(/<summary>/g)||[]).length,16,'all answers have keyboard-operable native summaries');
for(const q of questions) assert(html.includes(q),`question in HTML: ${q}`);
for(const anchor of ['preciso-trocar-erp','direcao-dos-dados','custo-integracao','permissoes-lgpd','testes-aceite']) {
 assert(html.includes(`id="${anchor}"`) && html.includes(`href="#${anchor}"`));
}
for(const size of [780,960,1440]) assert(existsSync(`dist/blog/integracao-erp-pexels-7964540-${size}.webp`));
assert(!/<img[^>]*src="https:\/\/images\.pexels/.test(html),'no hotlink');
assert(html.includes('width="1440" height="960"') && html.includes('width="780" height="585"'));
assert(html.includes('Não retrata equipe, cliente ou sistema da empresa.'));
const internal=[...html.matchAll(/href="(https:\/\/eyelid.com.br[^" ]*|\/[^" ]*)"/g)].map(m=>new URL(m[1],'https://eyelid.com.br'));
for(const url of internal) {
 const p=decodeURIComponent(url.pathname);
 assert(existsSync(`dist${p}`)||existsSync(`dist${p}.html`)||existsSync(`dist${p}/index.html`),`internal target: ${p}`);
}
if(process.env.BASELINE_DIST) {
 const before=readFileSync(`${process.env.BASELINE_DIST}/blog/${slug}.html`,'utf8');
 for(const tag of ['title','h1']) assert.equal(html.match(new RegExp(`<${tag}[^>]*>[\\s\\S]*?</${tag}>`))?.[0],before.match(new RegExp(`<${tag}[^>]*>[\\s\\S]*?</${tag}>`))?.[0],tag);
 const metadata=s=>[...s.matchAll(/<(?:meta|link)[^>]*(?:name="(?:description|robots)"|property="og:[^"]+"|rel="canonical")[^>]*>/g)].map(m=>m[0]);
 assert.deepEqual(metadata(html),metadata(before),'metadata preserved');
 const cells=s=>[...s.replace(/<span class="erp-cell-label"[^>]*>[\s\S]*?<\/span>/g,'').matchAll(/<t[hd](?:\s[^>]*)?>([\s\S]*?)<\/t[hd]>/g)].map(m=>m[1].replace(/\s+/g,' ').trim());
 assert.deepEqual(cells(html),cells(before),'all original table headers and cells unchanged; only semantic markup and repeated mobile labels added');
}
console.log(JSON.stringify({result:'PASS',questions:questions.length,originalMarkdown:'preserved exactly',tables:3,themeAnchors:5,internalLinkOccurrences:internal.length,metadata:process.env.BASELINE_DIST?'unchanged':'run with BASELINE_DIST for comparison',structuredFaq:false},null,2));
