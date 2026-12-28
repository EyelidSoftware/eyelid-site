const capabilities = [
  {
    slug: "automacao-e-integracoes",
    num: "02",
    title: "Automação de processos e integração de sistemas",
    short: "Menos etapas manuais. Mais continuidade entre seus sistemas.",
    description:
      "Integramos APIs, dados e processos para reduzir tarefas repetitivas e dar visibilidade ao que acontece em cada execução.",
    examples: [
      "Conexão entre sistemas e fontes de dados",
      "Automação de rotinas operacionais",
      "Monitoramento e tratamento de falhas",
    ],
  },
  {
    slug: "inteligencia-artificial",
    num: "03",
    title: "Consultoria e implementação de IA para empresas",
    short: "IA aplicada a problemas que merecem uma solução.",
    description:
      "Construímos assistentes e fluxos com IA conectados ao contexto do negócio, com permissões, limites e critérios de validação.",
    examples: [
      "Assistentes para consultar informações autorizadas",
      "Fluxos de apoio à análise e produção de documentos",
      "Integração de modelos de IA a aplicações",
    ],
  },
] as const;
export const services = [
  {
    slug: "software-sob-medida",
    num: "01",
    examples: ["Sistemas para organizar operações e informações", "Portais e áreas de trabalho para equipes", "Interfaces para fluxos específicos do negócio"],
    title: "Desenvolvimento de software sob medida",
    short: "Quando sua equipe precisa de um sistema que acompanhe as regras da operação.",
    description: "Criamos sistemas, portais e ferramentas internas sob medida. Da primeira tela à implantação, trabalhamos com quem usa o sistema para validar as rotinas que ele precisa atender.",
    steps: [
      ["Recortamos a primeira entrega", "Mapeamos usuários, regras e integrações. Escolhemos um fluxo completo para validar cedo, com exemplos de uso e critérios de aceite."],
      ["Construímos e testamos com a equipe", "Desenhamos a interface, implementamos o fluxo e testamos permissões, integrações e cenários de falha antes de implantar."],
      ["Preparamos a entrada em operação", "Combinamos a migração, documentamos os acessos e registramos quem cuida da operação após a entrega."],
    ],
    questions: [
      ["Que tipos de sistemas vocês desenvolvem?", "Desenvolvemos sistemas web, portais, ferramentas internas e integrações. Uma primeira entrega pode, por exemplo, ligar um fluxo de aprovação ao sistema que registra os pedidos."],
      ["Preciso ter um escopo pronto para conversar?", "Pode começar com um fluxo real, as ferramentas que sua equipe usa e o ponto em que aparece retrabalho. A partir disso, delimitamos o que precisa ser descoberto e o que cabe numa primeira entrega."],
      ["Como vocês estimam prazo e investimento?", "A estimativa considera o número de fluxos, as integrações, a migração de dados e os critérios de aceite. Se uma dependência ainda for incerta, combinamos como validá-la antes de comprometer a implantação."],
    ],
    guide: "quando-desenvolver-software-sob-medida",
    additionalGuide: "quanto-custa-desenvolver-software-sob-medida",
  },
  {
    slug: "consultoria-tecnologica",
    num: "02",
    title: "Consultoria tecnológica",
    short: "Quando existe um problema claro e ainda é preciso escolher como resolvê-lo.",
    description: "Investigamos gargalos, avaliamos ferramentas e comparamos caminhos para uma decisão técnica. A consultoria pode ser contratada como uma etapa independente.",
    examples: ["Escolher entre integrar, comprar ou construir", "Investigar atrasos e retrabalho em uma operação", "Avaliar a viabilidade de automação ou IA"],
    steps: [
      ["Investigamos com quem executa o processo", "Acompanhamos casos reais, levantamos os sistemas envolvidos e registramos onde há espera, duplicidade ou risco."],
      ["Comparamos opções com critérios explícitos", "Consideramos esforço, custo de operação, dependências e riscos. Quando há incerteza técnica relevante, delimitamos o que um teste precisa responder."],
      ["Entregamos um plano de decisão", "Documentamos a recomendação, suas premissas e uma sequência de ações. Sua equipe pode executar o plano internamente ou nos contratar para implementar."],
    ],
    questions: [
      ["Posso contratar só o diagnóstico?", "Sim. O diagnóstico pode ser uma etapa independente. Sua equipe recebe as alternativas avaliadas e a sequência recomendada para decidir o que executar."],
      ["Qual é um bom ponto de partida?", "Traga um exemplo recente, quem participa do fluxo e onde se perde tempo. Pode ser uma fila de aprovações, um cadastro repetido ou uma integração que exige conferência manual."],
      ["O que entra no plano de ação?", "Registramos a solução recomendada, suas premissas, dependências e formas de validar o resultado. Quando há mais de uma opção viável, mostramos o esforço e os riscos de cada caminho."],
    ],
    guide: "consultoria-tecnologica-quando-contratar",
  },
  {
    slug: "acompanhamento-de-processos",
    num: "03",
    title: "Acompanhamento de processos",
    short: "Quando a operação já roda e sua equipe quer melhorar com base no que acontece no dia a dia.",
    description: "Acompanhamos processos e sistemas em uso. Definimos indicadores, investigamos desvios com a equipe e priorizamos melhorias em ciclos.",
    examples: ["Investigar falhas recorrentes em uma integração", "Reduzir conferências e lançamentos manuais", "Evoluir um sistema a partir de dificuldades observadas em uso"],
    steps: [
      ["Definimos o ponto de partida", "Escolhemos um fluxo, registramos como ele funciona hoje e combinamos quais dados e indicadores dão visibilidade ao problema."],
      ["Revisamos evidências em uma cadência acordada", "Olhamos ocorrências, tempo de execução e exceções com quem opera o fluxo. Cada melhoria entra em uma fila com responsável e critério de validação."],
      ["Medimos o efeito de cada mudança", "Comparamos períodos equivalentes e registramos o que funcionou. As descobertas guiam o próximo ciclo."],
    ],
    guide: "como-acompanhar-e-melhorar-processos",
  },
] as const;

export const servicePages = [
  ...services,
  {
    ...capabilities[0],
    steps: [
      ["Mapeamos entradas e exceções", "Identificamos a fonte de cada dado, a regra de processamento e quem decide em casos fora do padrão."],
      ["Validamos um piloto", "Testamos duplicidades, indisponibilidade e retomada do fluxo antes de ampliar o volume."],
    ],
    guide: "como-descobrir-o-que-automatizar-e-monitorar",
    additionalGuide: "como-automatizar-whatsapp-empresa",
  },
  {
    ...capabilities[1],
    steps: [
      ["Delimitamos a tarefa e as fontes", "Definimos a finalidade do assistente, quais dados podem ser consultados e as permissões de cada usuário."],
      ["Avaliamos antes de ampliar o uso", "Testamos respostas com casos reais autorizados, incluindo perguntas sem resposta e pedidos fora do escopo."],
    ],
    guide: "implementacao-consultoria-ia-empresas",
    additionalGuide: "como-usar-ia-na-empresa",
  },
] as const;

export const articles = [
  {
    slug: "como-integrar-erp-outros-sistemas-sem-redigitar-dados",
    category: "Automação",
    title: "Como integrar o ERP a outros sistemas sem redigitar dados",
    excerpt: "Escolha um fluxo, confira os recursos dos sistemas e defina qual sistema é a fonte oficial de cada informação. Uma matriz de campos e testes de aceite ajuda a comparar recurso pronto, conector e integração sob medida.",
    description: "Veja como avaliar recursos prontos, conectores e APIs para integrar seu ERP, mapear campos e definir testes de aceite sem redigitar dados.",
    editorialCta: true,
  },
  {
    slug: "como-usar-ia-na-empresa",
    category: "Inteligência artificial",
    title: "Como usar IA na sua empresa: 7 exemplos e por onde começar",
    excerpt: "Veja aplicações de IA em compras, atendimento, financeiro e operações. Escolha uma tarefa para testar com a equipe e saiba o que medir.",
  },
  {
    slug: "como-automatizar-whatsapp-empresa",
    category: "Automação",
    title: "Como automatizar o WhatsApp da empresa e integrar com o CRM",
    excerpt: "Escolha o fluxo, mapeie os campos do CRM e defina a passagem para a equipe. Veja regras de mensagens, recuperação de falhas e critérios de aceite.",
    description: "Como integrar WhatsApp e CRM: aplicativo ou Plataforma, mapeamento de campos, consentimento, janela de atendimento e testes de um fluxo de orçamento.",
    editorialCta: true,
  },
  {
    slug: "implementacao-consultoria-ia-empresas",
    category: "Inteligência artificial",
    title: "Implementação e consultoria de IA para empresas: do diagnóstico ao uso real",
    excerpt: "Entenda quando usar IA, o que pedir no diagnóstico e como validar uma solução com a equipe antes de colocá-la em produção.",
  },
  {
    slug: "como-descobrir-o-que-automatizar-e-monitorar",
    category: "Automação",
    title: "Como automatizar processos na sua empresa: o que fazer primeiro",
    excerpt: "Aprenda a identificar tarefas repetitivas, falhas silenciosas e atrasos, e a decidir por onde começar.",
  },
  {
    slug: "como-escolher-empresa-desenvolvimento-software",
    category: "Produto & engenharia",
    title: "Como escolher uma software house para desenvolver seu sistema?",
    excerpt: "Compare fornecedores de software sob medida pelo diagnóstico, pela primeira entrega, pelos critérios de aceite e pela continuidade da operação.",
  },
  {
    slug: "quanto-custa-desenvolver-software-sob-medida",
    category: "Produto & engenharia",
    title: "Quanto custa desenvolver um software sob medida?",
    excerpt: "Veja o que entra no orçamento, como comparar propostas e o que preparar para pedir uma estimativa de desenvolvimento.",
  },
  {
    slug: "consultoria-tecnologica-quando-contratar",
    category: "Consultoria tecnológica",
    title: "O que uma consultoria tecnológica entrega e quando contratar?",
    excerpt: "Saiba quando contratar consultoria tecnológica, o que pedir no diagnóstico e como comparar propostas com um exemplo de escopo.",
  },
  {
    slug: "como-acompanhar-e-melhorar-processos",
    category: "Melhoria de processos",
    title: "Como acompanhar um processo e medir se ele melhorou?",
    excerpt: "Um roteiro para escolher indicadores, investigar atrasos e testar melhorias sem perder de vista o trabalho da equipe.",
  },
  {
    slug: "quando-desenvolver-software-sob-medida",
    category: "Produto & engenharia",
    title: "Quando faz sentido desenvolver software sob medida?",
    excerpt:
      "Comece pelo processo, pelas pessoas e pelos limites das ferramentas que você já usa.",
  },
  {
    slug: "automatizar-processos-com-seguranca",
    category: "Automação",
    title: "Como evitar duplicidades e tratar falhas em automações de processos",
    excerpt: "Veja como identificar o mesmo lote, separar erros temporários de pendências e testar a retomada de uma automação antes de ampliar seu uso.",
    editorialCta: true,
  },
  {
    slug: "ia-empresarial-com-contexto-e-limites",
    category: "Inteligência artificial",
    title: "IA para consultar documentos internos: fontes, permissões e limites",
    excerpt: "Prepare um assistente para consultar políticas e manuais com fontes válidas, controle de acesso e avaliação. Saiba o que fazer quando a base não sustenta uma resposta.",
    description: "Como avaliar IA para documentos internos: fontes vigentes, RAG, permissões, respostas sem cobertura e critérios de aceite para uma consulta confiável.",
    editorialCta: true,
  },
] as const;
