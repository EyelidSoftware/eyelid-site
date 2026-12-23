/** Run in the built page, with the saved public baseline HTML as argument. */
(baselineHtml) => {
  const assert = (ok, message) => { if (!ok) throw new Error(message); };
  const baseline = new DOMParser().parseFromString(baselineHtml, 'text/html');
  const normalize = element => {
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    let parts = [], node;
    while ((node = walker.nextNode())) parts.push(node.textContent);
    return parts.join(' ').replace(/\s+/g, ' ').trim();
  };
  const before = baseline.querySelector('.reading').cloneNode(true);
  before.querySelector('.erp-contact').remove();
  const after = document.querySelector('.erp-reading').cloneNode(true);
  after.querySelectorAll('.erp-overview,.erp-email,.erp-experience,.erp-contact,.erp-photo-credit,.erp-operation-photo,.erp-cell-label,caption,.erp-faq-group').forEach(e => e.remove());
  const a = normalize(before), b = normalize(after);
  assert(a === b, `Full approved text mismatch at ${[...a].findIndex((c, i) => c !== b[i])}; baseline=${a.length}, candidate=${b.length}`);
  const tables = [...document.querySelectorAll('table')];
  assert(tables.length === 3, 'three tables');
  const matrices = doc => [...doc.querySelectorAll('table')].map(table => [...table.querySelectorAll('tr')].map(row => [...row.querySelectorAll('th,td')].map(cell => {
    const copy = cell.cloneNode(true);copy.querySelectorAll('.erp-cell-label').forEach(e=>e.remove());return normalize(copy);
  })));
  assert(JSON.stringify(matrices(baseline)) === JSON.stringify(matrices(document)), 'every table cell and header preserved');
  assert(document.querySelectorAll('.erp-question').length === 16, '16 FAQ answers');
  const questions = [...baseline.querySelectorAll('.reading h3')].filter(e=>!e.closest('.erp-contact')).slice(1).map(e=>e.textContent);
  assert(JSON.stringify(questions) === JSON.stringify([...document.querySelectorAll('.erp-question h3')].map(e=>e.textContent)), 'all question titles in order');
  for (const before of baseline.querySelectorAll('.erp-contact h2,.erp-contact h3,.erp-contact p:not(.erp-contact-note):not(.eyebrow)')) {
    assert(document.querySelector('.erp-contact').textContent.includes(before.textContent.trim()), 'approved closing text');
  }
  const fragments = [...document.querySelectorAll('article a[href^="#"]')];
  fragments.forEach(a => assert(document.getElementById(decodeURIComponent(a.hash.slice(1))), `anchor ${a.hash}`));
  const buttons = [...document.querySelectorAll('.erp-email .btn,.erp-contact .btn')];
  assert(buttons.length === 3, 'three direct commercial buttons');
  buttons.forEach(a => assert(a.getAttribute('href') === 'mailto:contato@eyelid.com.br?subject=Vamos%20conversar%20sobre%20um%20projeto', 'confirmed mailto'));
  assert(!document.querySelector('article a[href$="/contato"]'), 'no indirect CTA in guide');
  for (const name of ['title','meta[name="description"]','link[rel="canonical"]','meta[property="og:title"]','meta[property="og:description"]','meta[property="og:image"]','meta[name="robots"]']) {
    assert(document.querySelector(name).outerHTML === baseline.querySelector(name).outerHTML, `metadata: ${name}`);
  }
  assert(!document.querySelector('script[src],script:not([type="application/ld+json"])'), 'no client JavaScript');
  const overflow = [...document.querySelectorAll('article *')].filter(e=>{
    const rect=e.getBoundingClientRect(), style=getComputedStyle(e);
    return rect.width>1 && style.position!=='absolute' && (rect.right>innerWidth+1 || rect.left < -1);
  }).map(e=>e.tagName+'.'+e.className);
  assert(overflow.length === 0, `overflow: ${overflow.join(', ')}`);
  const ink = getComputedStyle(document.querySelector('.erp-introduction p')).color;
  const body = getComputedStyle(document.querySelector('.erp-introduction p'));
  return {result:'PASS',width:innerWidth,approvedTextCharacters:a.length,normalization:'text-node boundaries and whitespace only; only explicit added UI removed',tables:matrices(document).map(rows=>({rows:rows.length,columns:rows[0].length})),faq:16,anchors:fragments.length,commercialButtons:3,metadata:'unchanged',clientScripts:0,overflow,body:{size:body.fontSize,lineHeight:body.lineHeight,color:ink}};
}
