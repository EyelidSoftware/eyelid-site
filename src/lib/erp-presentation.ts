/** Build-time presentation only. The approved Markdown remains the source of truth. */
export function presentErpGuide(html: string) {
  const headings = [...html.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g)];
  if (headings.length !== 9) throw new Error('ERP: review the section map before changing the presentation');
  const intro = html.slice(0, headings[0].index);
  const sections = headings.map((heading, i) => {
    let body = html.slice(heading.index! + heading[0].length, headings[i + 1]?.index ?? html.length);
    if (i === 7) {
      const questions = [...body.matchAll(/<h3([^>]*)>([\s\S]*?)<\/h3>/g)];
      if (questions.length !== 16) throw new Error('ERP: expected all 16 FAQ answers');
      const groups = [0, 3, 6, 8, 12];
      const labels = ['Compatibilidade e alternativas', 'Dados e frequência de atualização', 'Custos e prazo', 'Permissões e continuidade', 'Testes, implantação e diagnóstico'];
      const preamble = body.slice(0, questions[0].index);
      body = preamble + questions.map((q, n) => {
        const group = groups.indexOf(n);
        const answer = body.slice(q.index! + q[0].length, questions[n + 1]?.index ?? body.length);
        return `${group >= 0 ? `<p class="erp-faq-group">${labels[group]}</p>` : ''}<details class="erp-question"><summary><h3${q[1]}>${q[2]}</h3></summary><div class="erp-answer">${answer}</div></details>`;
      }).join('');
    }
    body = body.replace(/<p>([\s\S]*?)<\/p>/g, (paragraph, text: string) => /Não entregue senhas|Se a conexão cair após o envio/.test(text) ? `<p class="erp-warning">${text}</p>` : paragraph);
    body = body.replaceAll(': tabela com rolagem horizontal', '');
    let tableNumber = 0;
    body = body.replace(/<table>([\s\S]*?)<\/table>/g, (_, content: string) => {
      tableNumber++;
      const headers = [...content.matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map(m => m[1]);
      const tableTitles: Record<number, string> = {2:'Alternativas para conectar os sistemas',3:'Matriz de campos e regras (exemplo fictício)',5:'Cenários de aceite (testes propostos)'};
      let result = content.replace(/<th>/g, '<th scope="col" role="columnheader">');
      result = result.replace(/<tbody>([\s\S]*?)<\/tbody>/, (_: string, rows: string) => `<tbody role="rowgroup">${rows.replace(/<tr>([\s\S]*?)<\/tr>/g, (_: string, cells: string) => {
        let col = 0;
        return `<tr role="row">${cells.replace(/<td>([\s\S]*?)<\/td>/g, (_: string, cell: string) => {
          const label = headers[col];
          const first = col++ === 0;
          return first ? `<th scope="row" role="rowheader">${cell}</th>` : `<td role="cell"><span class="erp-cell-label" aria-hidden="true">${label}</span>${cell}</td>`;
        })}</tr>`;
      })}</tbody>`);
      return `<table role="table"><caption>${tableTitles[i] ?? `Quadro ${tableNumber}`}</caption>${result}</table>`;
    });
    return { id: heading[1], title: heading[2], body, index: i };
  });
  return {intro, sections};
}
