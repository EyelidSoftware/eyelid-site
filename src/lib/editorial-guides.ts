export const editorialGuides = {
  'como-automatizar-whatsapp-empresa': {
    image: '/solucoes/eyelid-automacao-whatsapp.webp',
    alt: 'Ilustração conceitual de um fluxo de atendimento no WhatsApp com etapas e decisões; dados fictícios, sem conexão ativa.',
    imageLink: '/solucoes/automacao-whatsapp',
    imageLabel: 'Ver o repertório de fluxos de atendimento',
    contact: 'Converse sobre seu atendimento',
    preparation: 'Conte qual solicitação quer encaminhar, qual CRM utiliza e onde a equipe precisa assumir.',
  },
  'ia-empresarial-com-contexto-e-limites': {
    image: '/solucoes/eyelid-assistente-documentos.webp',
    alt: 'Ilustração conceitual de consulta assistida a documentos com referências; dados fictícios, não é um ambiente de cliente.',
    imageLink: '/solucoes/assistente-documentos',
    imageLabel: 'Ver o repertório de consulta a documentos',
    contact: 'Converse sobre sua consulta',
    preparation: 'Conte que perguntas a equipe precisa responder, quais fontes existem e quem pode consultá-las.',
  },
  'automatizar-processos-com-seguranca': {
    image: '/solucoes/eyelid-central-integracoes-dados.webp',
    alt: 'Ilustração conceitual de integração com mapeamento de campos e validações de registros; dados fictícios.',
    imageLink: '/solucoes/central-integracoes-dados',
    imageLabel: 'Ver o repertório de integrações de dados',
    contact: 'Converse sobre sua automação',
    preparation: 'Conte qual operação falhou, quais sistemas participam e como a equipe confirma o resultado hoje.',
  },
} as const;

/** Build-time segmentation. Markdown remains the complete editorial source. */
export function guideSections(html: string) {
  const headings = [...html.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g)];
  if (!headings.length) throw new Error('Editorial guide must contain sections');
  return {
    intro: html.slice(0, headings[0].index),
    sections: headings.map((heading, i) => ({
      id: heading[1], title: heading[2],
      body: html.slice(heading.index! + heading[0].length, headings[i+1]?.index ?? html.length)
        .replace(/<th>/g, '<th scope="col">'),
    })),
  };
}
