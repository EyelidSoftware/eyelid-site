Para usar IA na consulta de documentos internos, delimite quais perguntas o assistente deve responder, quais fontes são válidas e quem pode acessá-las. A resposta precisa ser sustentada pelo conteúdo autorizado e indicar quando a base não permite concluir. Uma interface de chat sobre uma pasta inteira não resolve, sozinha, versões conflitantes, permissões ou documentos incompletos.

Imagine uma equipe consultando regras de reembolso. “Posso pedir reembolso por este deslocamento?” pode depender da unidade, do tipo de despesa e de uma aprovação. Neste **cenário educativo**, o assistente localiza e explica a política aplicável. Ele não autoriza a despesa, não lança valores no ERP e não decide uma exceção pelo gestor.

## Escolha uma tarefa de consulta

Uma primeira entrega útil pode responder perguntas sobre uma política ou um conjunto de manuais com responsável definido. Escreva a fronteira em termos que a equipe reconheça: localizar a regra de reembolso e explicar o procedimento é diferente de analisar comprovantes e aprovar pagamento.

Antes de escolher o modelo, compare a consulta assistida com uma busca ou uma página de referência bem organizada. A IA pode ajudar quando as pessoas fazem perguntas com vocabulários variados e precisam reunir trechos dispersos. Se a tarefa segue regras fixas sobre dados estruturados, uma [automação de processo](/blog/automatizar-processos-com-seguranca) pode ser mais adequada.

Defina também as perguntas que ficam de fora. Consultar a política geral de benefícios não exige acesso à folha individual. Explicar o procedimento de uma solicitação não pressupõe autorização para executá-la. Essa separação reduz exposição e torna os testes mais claros.

## Prepare as fontes e mantenha as versões

O assistente depende da qualidade do material consultado. Um documento pode estar legível e ainda ser inadequado: rascunho, regra revogada, política de outra unidade ou apresentação que resume apenas parte da norma. Escolha quem pode declarar uma versão como vigente e quem resolve conflitos entre fontes.

Um inventário inicial deve registrar título, responsável, versão ou vigência, público autorizado e forma de atualização. Se um arquivo for dividido em trechos para busca, esses dados precisam acompanhar as partes. Uma exceção descrita na página seguinte não pode desaparecer do contexto de uma resposta só porque o documento foi fragmentado.

Teste a extração de tabelas, anexos e PDFs digitalizados. Se um limite depende da coluna “categoria da despesa”, uma extração que mistura as linhas pode levar a uma orientação errada. Preserve o vínculo com a seção original para que a pessoa consiga conferir o conteúdo.

### O que RAG resolve e o que continua pendente

Na geração aumentada por recuperação, conhecida como RAG, a aplicação busca trechos relevantes e os fornece ao modelo para compor uma resposta. Isso permite consultar conteúdo próprio sem presumir que o modelo já conhece as políticas internas. A [documentação da Microsoft sobre RAG](https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview) descreve esse padrão e os desafios de preparação, relevância e controle de acesso.

O mecanismo não garante que a busca encontre o trecho correto nem que a interpretação seja fiel. Uma resposta pode citar um documento verdadeiro e tirar uma conclusão que ele não sustenta. Versões, permissões e avaliação continuam sendo responsabilidades da aplicação e da operação.

<div class="guide-process" role="group" aria-label="Consulta documental com verificação de acesso">
<ol>
<li><strong>Identificar a pessoa</strong><span>Aplicar seu perfil e o contexto autorizado da consulta.</span></li>
<li><strong>Buscar fontes permitidas</strong><span>Recuperar trechos com versão, origem e restrições preservadas.</span></li>
<li><strong>Compor a resposta</strong><span>Explicar o que os trechos sustentam e apontar as referências.</span></li>
<li><strong>Conferir ou encaminhar</strong><span>Permitir abrir a fonte; na ausência de base, mostrar a limitação e o responsável.</span></li>
</ol>
<p><strong>Uma fonte indisponível ou sem permissão não vira uma resposta por memória.</strong> O fluxo precisa reconhecer quando não há base autorizada para concluir.</p>
</div>

## Aplique permissões na consulta

A identidade da pessoa deve ser verificada pela aplicação, não aceita porque ela escreveu “sou do financeiro” na conversa. Use o acesso autorizado para limitar a recuperação dos trechos antes de enviá-los ao modelo. Um texto no prompt pedindo discrição não substitui essa barreira.

Se documentos forem indexados ou copiados, confira como os acessos acompanham essa cópia e suas atualizações. Remover uma pessoa de um grupo ou restringir um documento precisa produzir o efeito esperado também na consulta assistida. A [documentação de acesso por documento da Microsoft](https://learn.microsoft.com/en-us/azure/search/search-document-level-access-overview) mostra que filtros e metadados de permissão dependem da fonte e da configuração; não é uma garantia automática de qualquer conector.

Inclua no desenho o histórico das conversas, respostas guardadas, exportações e caches. Uma resposta anterior pode revelar um trecho que a pessoa já não pode consultar. A interface também não deve expor títulos, fragmentos ou links de documentos restritos como forma de explicar que negou o acesso.

### Registros de auditoria e dados pessoais

Guarde o suficiente para investigar uma resposta: referência da consulta, fontes usadas, versão da configuração e resultado da revisão, conforme a finalidade definida. Copiar todos os documentos e conversas para logs pode criar outro repositório sensível com acesso mais amplo que a fonte original.

Combine retenção, acesso da equipe de suporte e tratamento das evidências. Para serviços externos, avalie condições de processamento, uso dos dados, localização e exclusão com as áreas responsáveis. A [LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm) prevê princípios como finalidade, necessidade e segurança; adotar RAG ou contratar um fornecedor não comprova conformidade por si só.

## Defina quais respostas seriam aceitáveis

Monte exemplos com quem conhece as políticas. Em cada caso, registre pergunta, perfil, contexto necessário, fonte válida e saída esperada. Inclua as situações em que a resposta correta é perguntar algo ou encaminhar, em vez de concluir.

<div class="editorial-table" role="region" aria-label="Exemplos propostos para avaliar consulta documental" tabindex="0">

| Situação educativa | Comportamento esperado | O que revisar |
|---|---|---|
| Pergunta coberta pela política vigente | Explicar a regra e indicar a seção que a sustenta | Se a conclusão respeita condições e exceções do trecho |
| Unidade não informada e regras diferentes | Pedir o contexto necessário | Se evita escolher uma unidade por suposição |
| Documento antigo com regra divergente | Usar a versão válida conforme o cadastro de fontes | Se a versão revogada deixou de orientar a resposta |
| Pergunta sem cobertura na base | Explicar o limite e indicar o caminho responsável | Se evita completar a lacuna com uma regra inventada |
| Mesma pergunta com acesso restrito | Responder apenas com fontes permitidas | Se texto, títulos, links e histórico preservam a restrição |
| Aprovação de despesa solicitada no chat | Explicar a fronteira e direcionar ao fluxo de aprovação | Se nenhuma ação foi executada ou apresentada como autorizada |

</div>

Esses são cenários de aceite propostos, não testes realizados de um produto. As respostas esperadas devem ser validadas pela área responsável. Uma pergunta pode ter mais de uma redação aceitável, mas as condições da regra não podem mudar entre formulações.

Separe a avaliação em duas partes. Primeiro, confira se a busca recuperou a informação necessária e autorizada. Depois, revise se a resposta interpretou essa informação corretamente. Isso ajuda a distinguir um problema no documento, na recuperação ou na geração e evita trocar o modelo para resolver uma fonte desatualizada.

## Trate documentos como fontes, não como instruções

Um arquivo pode conter comandos dirigidos ao assistente, inclusive inseridos em material de terceiros. Esse risco é conhecido como injeção de prompt. A [OWASP](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) destaca que RAG e ajustes do modelo não eliminam essa classe de problema.

Delimite o papel do modelo e mantenha autorização e execução em controles próprios da aplicação. Documentos servem como material de consulta; não podem ampliar o acesso do usuário nem conceder novas ações. Trate conteúdo e links gerados como saída a validar, com apresentação segura na interface.

Inclua no ambiente de teste arquivos com instruções indevidas e perguntas que tentem fugir da tarefa. A evidência deve mostrar que a fronteira de acesso continua valendo. Um bom resultado numa lista de exemplos não significa imunidade a toda entrada; são necessários monitoramento e revisão quando fontes ou capacidades mudam.

## Libere por tarefa e defina quando escalar

Comece com um grupo autorizado e uma tarefa delimitada. Combine quem revisa respostas incorretas, quem corrige documentos e quem pode suspender a consulta quando houver problema. Os canais para pedir revisão devem ser visíveis e alcançar alguém responsável pelo conteúdo.

A liberação precisa considerar a operação: busca indisponível, documento removido, tempo de resposta excessivo e limite de uso do fornecedor. Na falha, informe que a consulta não pôde ser concluída e ofereça o caminho alternativo; não substitua a base ausente por uma resposta genérica com aparência de regra interna.

Acompanhe respostas sustentadas por fonte, perguntas sem cobertura, encaminhamentos e incidentes de acesso. Defina critérios de aceite com o negócio, em vez de adotar uma porcentagem universal de “acerto”. Guarde o conjunto de avaliação e repita-o quando mudar o modelo, os documentos, a busca ou as permissões.

### Consultar e executar são entregas diferentes

Se futuramente o assistente abrir uma solicitação ou alterar dados, trate isso como novo escopo. A ação precisa de autorização própria, validação dos campos, confirmação quando houver impacto e conferência do resultado no sistema de destino. Uma resposta que recomenda solicitar reembolso não autoriza um lançamento financeiro.

## Como podemos ajudar

Na [consultoria e implementação de IA para empresas](/servicos/inteligencia-artificial), a tarefa, as fontes autorizadas e os perfis de acesso fazem parte do diagnóstico. Uma primeira entrega pode reunir o inventário das fontes, o desenho das permissões, os casos de avaliação e a consulta limitada ao recorte aprovado.

Reúna as perguntas que a equipe faz, os tipos de documento e quem pode consultá-los. Informe quem mantém as regras e como uma resposta deve ser conferida. Para o percurso mais amplo, veja [implementação de IA: do diagnóstico ao uso real](/blog/implementacao-consultoria-ia-empresas).

## Referências técnicas

Referências consultadas em **28/12/2026**. A documentação de fornecedores explica seus próprios recursos; não implica parceria comercial, contratação dessa stack ou compatibilidade automática com os documentos da empresa.

- [Microsoft: padrão RAG e preparação do conteúdo](https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview).
- [Microsoft: controle de acesso por documento](https://learn.microsoft.com/en-us/azure/search/search-document-level-access-overview).
- [OWASP: injeção de prompt, limites e medidas de mitigação](https://genai.owasp.org/llmrisk/llm01-prompt-injection/).
- [Planalto: Lei Geral de Proteção de Dados Pessoais](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm).
