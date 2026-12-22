Para integrar um ERP, comece pelo registro que hoje precisa ser digitado novamente. Pode ser um pedido aprovado no CRM que deve chegar ao ERP, ou o status desse pedido que precisa voltar para o comercial. Não é necessário decidir de saída pela troca do ERP nem pelo desenvolvimento de um sistema novo.

O primeiro resultado esperado deve ser concreto: o pedido aprovado chega ao destino com os campos corretos, recebe uma identificação e pode ser conferido pela equipe. Se houver uma rejeição, alguém precisa saber o motivo e como resolver. “Os sistemas estão conectados” não é um critério suficiente.

## Escolha um fluxo e diga o que fica fora

Descreva o começo e o fim da tarefa. Por exemplo: depois da aprovação comercial, enviar um pedido para conferência no ERP e devolver seu número ao CRM. Nesse recorte, a integração não emite nota fiscal, não aprova crédito e não confirma pagamento.

Anote também quem vai usar o resultado e qual sistema já é responsável por cada decisão. Se a dúvida ainda é escolher a rotina que vale automatizar, comece pelo guia [como descobrir o que automatizar e monitorar](https://eyelid.com.br/blog/como-descobrir-o-que-automatizar-e-monitorar). Aqui o foco é verificar a conexão de um fluxo já escolhido.

## Confira o que os sistemas realmente permitem

Antes de pedir uma proposta, levante com a equipe e os fornecedores:

- **Produto, versão e plano contratados:** recursos de integração podem variar entre versões e licenças.
- **Recurso nativo ou conector disponível:** quais objetos e campos ele transfere, em que sentido e com quais restrições.
- **API e documentação:** como um sistema consulta ou envia dados ao outro, quais operações existem e como o acesso é autorizado. Não basta haver uma API de consulta se o fluxo precisa criar pedidos.
- **Ambiente de teste:** como usar registros fictícios e separar homologação de produção. Se o fornecedor não oferece ambiente próprio, o plano de teste precisa ser acordado antes de qualquer gravação real.
- **Limites de uso:** frequência permitida, quantidade de chamadas, processamento em lote, limites de tamanho e eventuais custos adicionais.
- **Eventos e atualização:** se o sistema avisa quando algo muda ou se será necessário consultar periodicamente. A frequência deve atender à operação sem ultrapassar os limites do fornecedor.
- **Responsáveis:** quem libera acesso, quem conhece as regras do cadastro e quem atende quando algo falha.

Peça as referências da documentação vigente e uma confirmação do fornecedor para o cenário contratado. Não entregue senhas por e-mail, formulário aberto ou mensagem de orçamento. Os acessos técnicos devem ser configurados pelo canal apropriado, com permissões limitadas à tarefa.

## Compare recurso pronto, conector e integração por API

API é o meio de comunicação, não uma solução completa por si só. Um conector pronto ou uma plataforma de integração também pode usar APIs. A escolha é sobre quem implementa e mantém o fluxo e quais regras ele consegue atender.

<div class="editorial-table" role="region" aria-label="Comparação de alternativas: tabela com rolagem horizontal" tabindex="0">

| Alternativa | Quando avaliar primeiro | O que conferir antes de escolher | Limite importante |
|---|---|---|---|
| Recurso nativo do ERP ou CRM | O produto já oferece a troca de dados necessária | Versões e planos atendidos, objetos, campos, erros e suporte | Pode não cobrir campos próprios ou regras entre áreas |
| Conector pronto ou plataforma de integração | Há conexão mantida para os dois produtos e o fluxo cabe nos recursos disponíveis | Custos por uso, frequência, mapeamento, permissões, fila de erros e responsável pela manutenção | Ter o nome dos dois sistemas no catálogo não comprova cobertura do seu processo |
| Integração sob medida por API | Há operações documentadas e regras que as alternativas prontas não atendem | Esforço de desenvolvimento e manutenção, limites das APIs, testes, monitoramento e continuidade dos acessos | Exige manter a conexão quando o fornecedor ou o processo muda |
| Arquivo estruturado com importação controlada | Não há conexão adequada, mas os produtos permitem exportar e importar dados | Formato, validação, periodicidade, responsável pela conferência e comprovante de importação | Pode ser uma etapa intermediária; não equivale a sincronização em tempo real |

</div>

Se nenhuma alternativa oferece uma operação suportada, registre essa dependência. Não trate acesso direto ao banco de dados ou automação por cliques na tela como substitutos automaticamente seguros. É preciso avaliar autorização do fornecedor, estabilidade, permissões e possibilidade de conferir o resultado. Às vezes o caminho é rever o fluxo ou o recurso contratado antes de desenvolver.

Para a decisão mais ampla entre comprar, integrar e construir, veja [quando desenvolver software sob medida](https://eyelid.com.br/blog/quando-desenvolver-software-sob-medida). Este guia não substitui essa comparação.

## Preencha a matriz de campos antes de programar

O quadro abaixo é um **exemplo educativo inteiramente fictício**, de uma operação comercial B2B. Não representa cliente, fabricante, integração executada nem resultado de teste. Os identificadores e valores são sintéticos.

Neste exemplo, o CRM é responsável pela oportunidade e pela aprovação comercial; o ERP mantém cadastro de clientes e produtos, preço autorizado e o estado operacional do pedido. O pedido só segue se os dados comerciais forem aceitos pelas regras do ERP. Uma mudança posterior precisa de um fluxo próprio, não de uma sobrescrita silenciosa.

<div class="editorial-table" role="region" aria-label="Matriz de campos e regras: tabela com rolagem horizontal" tabindex="0">

| Campo ou evento | Origem → destino | Regra proposta e exemplo | Aceite esperado | Responsável pela regra | Dependência do fornecedor |
|---|---|---|---|---|---|
| Identificador externo do pedido | CRM → ERP | Enviar `PED-DEMO-001` como vínculo estável; reenvio usa o mesmo vínculo | O mesmo pedido não cria um segundo registro; é possível localizar o registro no ERP | Comercial e responsável técnico | Campo de referência e mecanismo para detectar ou consultar repetição |
| Cliente | Cadastro mestre do ERP → referência no CRM; CRM devolve a referência ao enviar o pedido | Usar `CLI-DEMO-01`, não criar cliente só pela semelhança do nome | Referência conhecida permite seguir; ausente ou divergente fica para revisão | Cadastro e comercial | Consulta de cliente e referência aceita no envio do pedido |
| Produto e unidade | Catálogo mestre do ERP → CRM; referência no pedido CRM → ERP | Usar `ITEM-DEMO-A`, unidade `UN`; não converter caixa em unidade sem regra aprovada | Código e unidade conferem nos dois lados; unidade incompatível impede o envio para registro definitivo | Cadastro e operação | Catálogo, unidades e validação dos itens disponíveis |
| Quantidade | CRM → ERP | Exemplo: `3 UN`; aceitar somente o tipo e a faixa acordados para o item | Quantidade é preservada; valor inválido é rejeitado com motivo | Comercial e operação | Campo e regra de validação de quantidade |
| Preço autorizado | ERP → consulta comercial; proposta do CRM → validação no ERP | Exemplo didático: `R$ 100,00` por unidade; divergência não é corrigida silenciosamente | Pedido só segue quando a regra comercial é atendida; divergência gera revisão identificada | Comercial e financeiro | Consulta da condição aplicável e validação do preço; disponibilidade não presumida |
| Aprovação comercial | CRM → condição de envio | Enviar apenas estado `aprovado`; rascunho não entra na fila de criação | Pedido não aprovado não gera registro no ERP | Gestor comercial | Evento ou consulta do estado de aprovação |
| Número e estado do pedido; situação da integração | ERP → CRM | Depois de confirmado, devolver `ERP-DEMO-001` e o estado operacional acordado; guardar separadamente a situação da integração | O comercial distingue pedido registrado de envio pendente ou rejeitado; estado operacional desconhecido não é convertido em conclusão | Operação e comercial | Retorno de identificação, consulta/evento de status e mapeamento explícito dos dois tipos de estado |
| Cancelamento após envio | CRM → solicitação de revisão; decisão no ERP → CRM | Não apagar o registro; conferir estado no ERP antes de cancelar | Solicitação já faturada não é tratada como cancelamento simples; decisão e responsável ficam registrados | Operação e financeiro | Operação de cancelamento suportada e regras por estado |

</div>

Os valores monetários são apenas dados de exemplo para discutir validação, não preços de serviço ou resultado comercial. Tributos, frete e descontos precisam de regras próprias se fizerem parte do fluxo real. A matriz não autoriza liberar pedidos divergentes nem sugere que todo ERP exponha as operações descritas.

Para adaptar o quadro, substitua o exemplo pelo nome do campo que a sua equipe reconhece. Defina um responsável principal por informação. Se os dois sistemas puderem alterar o mesmo campo, combine precedência, identificação da mudança e resolução de conflitos antes de ativar os dois sentidos.

## Combine frequência, exceções e limites

“Sem redigitar” não significa que tudo será automático. Cadastros incompletos, mudança de preço e cancelamentos podem continuar exigindo revisão. O objetivo é não repetir o trabalho que já foi validado, sem esconder decisões necessárias.

Combine quando os dados precisam aparecer no outro sistema e o que a equipe verá enquanto aguarda. Não prometa tempo real se a API, o plano contratado ou a rotina só permitem processamento periódico. Inclua fila pendente, alerta para o responsável e um procedimento de pausa e retomada.

Se a conexão cair após o envio, não presuma que nada foi gravado. A regra de confirmação e reenvio deve ser testada. O artigo [como evitar duplicidades e tratar falhas em automações](https://eyelid.com.br/blog/automatizar-processos-com-seguranca) explica esse problema com o exemplo de um lote no ERP. Aqui o ponto é colocar essa obrigação no escopo e no aceite, não repetir o procedimento técnico inteiro.

## Defina critérios de aceite verificáveis

Antes da implementação, escreva o cenário, a saída esperada, a evidência a conferir e quem aprova. Para o exemplo da matriz, este é um conjunto inicial de testes propostos, ainda não executados:

<div class="editorial-table" role="region" aria-label="Critérios de aceite: tabela com rolagem horizontal" tabindex="0">

| Cenário | Resultado esperado | O que conferir |
|---|---|---|
| Pedido aprovado com referências válidas | Um pedido é registrado e o número retorna ao CRM | Campos dos dois sistemas, vínculo e estado final |
| Pedido em rascunho | Nenhum pedido é criado no ERP | Estado de origem e ausência de criação para a referência do teste |
| Cliente ausente ou unidade incompatível | Caso rejeitado ou retido para revisão, sem pedido definitivo inválido | Motivo visível, responsável e ausência de liberação indevida |
| Mesmo pedido enviado novamente | Nenhum segundo pedido é criado | Consulta do destino pela referência estável e registro da tentativa |
| Conexão interrompida durante o envio | Estado fica pendente de confirmação; não há reenvio cego | Resultado no destino antes da decisão de retomar |
| Preço divergente ou status desconhecido | Fluxo não marca o pedido como concluído | Pendência, regra acionada e caminho de decisão humana |
| Usuário sem permissão ou de outra unidade | Acesso e ação não autorizados são recusados | Perfis de teste e ausência de exposição de registros restritos |
| Cancelamento após envio | Aplicada a regra do estado real do pedido, sem simples exclusão | Estado no ERP, aprovação responsável e retorno ao CRM |
| Pausa e retomada | Equipe sabe parar o fluxo e conciliar os pendentes antes de retomar | Lista de pendências e decisão documentada sobre cada referência |

</div>

Além do caso individual, teste a carga e o intervalo de atualização que forem acordados. O limite aceitável depende da operação e do fornecedor; não há um percentual universal de erro ou prazo padrão neste guia. Guarde evidências apenas nos ambientes e com os acessos autorizados, evitando dados pessoais em alertas e registros desnecessários.

## Prepare uma primeira entrega que possa ser conferida

Comece em ambiente de teste com exemplos sintéticos, registre divergências e só amplie após o aceite. Defina quem acompanha falhas, quem mantém a integração e o que acontece quando um acesso expira ou a API muda. Os custos recorrentes de plataforma, fornecedor e manutenção devem aparecer na avaliação, separados do desenvolvimento inicial.

Uma integração não tem necessariamente um “desfazer” simples: pedidos gravados podem ter sido usados pela operação. O plano de interrupção deve separar parar novos envios, conferir o que já chegou e corrigir cada registro pelas regras do destino. Retornar à rotina manual exige conciliação para não repetir pedidos.

## O que levar para conversar sobre a integração

Reúna os sistemas e versões, o fluxo escolhido, a matriz de campos, a frequência necessária, um caso normal e um caso de erro. Informe quem aprova as regras e quais liberações dependem dos fornecedores. Isso permite discutir viabilidade antes de assumir uma conexão com qualquer ERP.

Na [automação de processos e integração de sistemas](https://eyelid.com.br/servicos/automacao-e-integracoes), esse recorte ajuda a comparar alternativas e delimitar uma primeira entrega. [Converse com a equipe sobre um fluxo entre seus sistemas](https://eyelid.com.br/contato), sem enviar credenciais ou bases reais no primeiro contato.
