Uma automação precisa reconhecer o que já fez, mostrar o que ficou pendente e permitir retomar o trabalho depois de uma falha. Se um sistema recebeu uma solicitação, mas a conexão caiu antes da resposta, a ausência de confirmação não prova que nada foi gravado. Repetir o envio pode criar outro pedido, lançamento ou atendimento.

Este guia acompanha um **exemplo educativo de importação de um lote de cobrança no ERP**. Não é resultado de cliente nem instrução para movimentar dinheiro. O objetivo é registrar o lote com conferência; aprovação de pagamento e correções financeiras continuam nos fluxos responsáveis.

## Delimite a operação e sua confirmação

Antes de programar tentativas automáticas, defina o que significa concluir a tarefa. Receber um arquivo, validar suas linhas, enviar ao ERP e conferir o registro são etapas diferentes. Um arquivo pode ser aceito para processamento e ainda conter itens rejeitados depois.

No exemplo, a origem fornece um lote com referência reconhecida pelo financeiro. O destino precisa devolver ou permitir localizar a identificação do registro e o estado de cada parte relevante. Se o ERP só informa “arquivo recebido”, essa resposta não deve aparecer como “lote totalmente registrado”.

Escolha com a operação o nível de controle: lote inteiro ou cada item. Quando houver processamento parcial, a retomada precisa conhecer o que já foi aplicado. Reenviar todas as linhas porque uma delas falhou pode duplicar as demais. A disponibilidade de consulta e retorno do fornecedor é uma dependência do escopo.

## Dê uma identidade à operação

A referência deve representar a operação de negócio, não uma tentativa de conexão. No cenário educativo, pode ser o identificador do fornecedor junto ao número do lote, desde que a área confirme que essa combinação identifica um único lote. Guarde essa referência junto ao estado da execução e ao registro de destino.

Um nome de arquivo pode mudar num reenvio. Duas pessoas podem subir o mesmo arquivo com nomes diferentes. Por outro lado, um arquivo com o mesmo nome pode conter uma correção. A regra precisa distinguir repetição da operação e alteração do conteúdo, com encaminhamento para revisão quando houver divergência.

### O que significa idempotência

Uma operação idempotente pode ser repetida mantendo o mesmo efeito pretendido de uma execução. Em integrações, uma API pode aceitar uma chave de idempotência para reconhecer tentativas do mesmo pedido. Quando esse recurso existir, respeite as regras do fornecedor sobre validade, parâmetros e resposta das repetições.

A [documentação de idempotência da Stripe](https://docs.stripe.com/api/idempotent_requests) é um exemplo concreto de contrato de API, incluindo diferenças de comportamento entre versões. Ela não demonstra que um ERP tem o mesmo recurso nem autoriza copiar seu prazo de retenção para outro sistema.

Quando o destino não oferece esse mecanismo, o controle local e a consulta por uma referência estável ajudam na conciliação, mas não garantem sozinhos ausência de duplicidade. Pode haver tentativas simultâneas ou gravação concluída durante uma consulta. A solução precisa avaliar os controles disponíveis no destino e bloquear o reenvio quando não puder confirmar o resultado com segurança.

### Duas execuções ao mesmo tempo

Uma fila pode entregar novamente a mesma mensagem; dois operadores também podem acionar a mesma rotina. O estado da operação precisa impedir que as duas execuções avancem como se fossem inéditas. Combine controle de concorrência, registro durável e verificação no destino conforme a arquitetura e as operações suportadas.

Uma lista de “arquivos processados” mantida apenas na memória do programa se perde ao reiniciar. A evidência do trabalho feito precisa sobreviver à interrupção, com acesso controlado e vínculo que a equipe consiga conferir.

## Separe falhas temporárias de casos para revisão

Uma indisponibilidade breve pode justificar nova tentativa. Cadastro ausente, valor incompatível e permissão revogada pedem outro tratamento. Repetir o mesmo envio com os mesmos dados não resolve uma regra de negócio rejeitada.

<div class="editorial-table" role="region" aria-label="Tratamento de falhas e resultados incertos" tabindex="0">

| Situação | Caminho a avaliar | Condição para avançar |
|---|---|---|
| Serviço indisponível antes de iniciar a operação | Aguardar e tentar novamente dentro de limites | Respeitar a política da API e confirmar que a repetição é adequada |
| Limite de chamadas atingido | Reduzir ritmo e observar a orientação do fornecedor | Evitar que novas tentativas agravem a sobrecarga |
| Dado inválido ou referência ausente | Encaminhar para correção com motivo | Revalidar a regra antes de autorizar novo envio |
| Acesso insuficiente ou expirado | Interromper a tarefa e acionar o responsável pelo acesso | Restabelecer somente as permissões necessárias e reavaliar os pendentes |
| Conexão perdida depois do envio | Marcar resultado como incerto e consultar o destino | Conciliar o que já existe antes de decidir repetir |
| Lote parcialmente aplicado | Separar itens confirmados e pendentes | Retomar apenas o que a regra e o destino permitem, preservando os vínculos |

</div>

A [orientação da Microsoft sobre o padrão Retry](https://learn.microsoft.com/en-us/azure/architecture/patterns/retry) destaca limites, intervalos e o risco de repetir operações com efeitos colaterais. Configure a política para o serviço e o processo em questão. Não existe um número universal de tentativas ou intervalo correto para toda integração.

Verifique também se bibliotecas e conectores já fazem tentativas por conta própria. Repetições em várias camadas podem multiplicar chamadas e atrasar a visibilidade do problema. Quando a dependência permanece indisponível, pausar novos envios pode ser melhor que insistir sem limite.

## Concilie antes de reenviar

O caso mais delicado acontece quando a gravação pode ter ocorrido, mas sua resposta não chegou. Nesse estado, a pergunta operacional é “o que existe no destino para esta referência?”. A resposta deve vir de uma consulta ou evidência suportada, não da suposição de que um erro de rede cancelou a operação.

<div class="guide-process" role="group" aria-label="Decisão de recuperação depois de uma resposta perdida">
<ol>
<li><strong>Suspender a repetição</strong><span>Marcar a referência como pendente de confirmação.</span></li>
<li><strong>Consultar o destino</strong><span>Localizar o registro pelo vínculo da operação.</span></li>
<li><strong>Conferir o resultado</strong><span>Comparar estado e campos essenciais com o que deveria ter sido aplicado.</span></li>
<li><strong>Autorizar a retomada</strong><span>Conciliar o confirmado; repetir só quando a ausência e as condições puderem ser estabelecidas.</span></li>
</ol>
<p><strong>Resultado ainda incerto:</strong> manter em revisão com responsável. A indisponibilidade de consulta não é autorização para reenviar.</p>
</div>

Se o destino confirmar o registro correto, atualize o controle local com a identificação e a evidência correspondentes. Se houver divergência, trate a correção pelas regras do sistema de destino. Uma nova criação para “compensar” um registro errado pode agravar o problema.

Quando a consulta indicar ausência, considere o comportamento documentado do sistema: alguns processos concluem depois de aceitar a solicitação. A confirmação de que é possível repetir depende de conhecer esse processamento e de evitar concorrência com a tentativa anterior. Sem essa evidência, encaminhe para revisão.

## Organize a fila de revisão e os acessos

A fila precisa mostrar referência da operação, etapa, motivo, última tentativa e quem pode decidir o próximo passo. Diferencie “aguardando serviço”, “aguardando correção” e “aguardando confirmação”. Um único estado chamado “erro” força a equipe a investigar tudo de novo.

O operador deve poder registrar a decisão e sua justificativa. Se alguém corrigir o cadastro e liberar a retomada, mantenha o vínculo com a ocorrência anterior. Alterar o arquivo original e apagar o erro elimina a trilha necessária para explicar o resultado.

### Registre evidência sem copiar a base inteira

Use identificadores e mensagens de erro que ajudem a localizar a ocorrência. Evite replicar dados pessoais, credenciais e conteúdo financeiro completo em alertas ou canais de amplo acesso. Restrinja o detalhe aos perfis que precisam resolver a pendência e defina a retenção com os responsáveis.

Separe os acessos da rotina, dos operadores e dos administradores. Quem consulta a fila não precisa necessariamente alterar os registros do ERP. A credencial da integração deve ter permissões limitadas às operações autorizadas, com responsável por concessão, renovação e revogação.

## Teste o desligamento junto com o funcionamento

Comece em ambiente autorizado e compare a saída esperada com os registros efetivos. O piloto deve cobrir as falhas que mudam a decisão de retomar, não apenas o envio bem-sucedido. Os casos abaixo são **propostas de teste**, ainda não executadas para uma aplicação específica.

<div class="editorial-table" role="region" aria-label="Critérios propostos de aceite e recuperação" tabindex="0">

| Caso | Resultado esperado | Evidência de aceite |
|---|---|---|
| Lote válido e completo | Uma aplicação correta no destino | Referência, campos e estado final conferidos |
| Mesmo lote reenviado ou recebido simultaneamente | Nenhum segundo efeito indevido | Registros locais e consulta do destino |
| Mesmo identificador com conteúdo alterado | Divergência identificada para decisão | Conteúdo relevante e motivo da retenção |
| Queda após gravar e antes de responder | Resultado incerto, sem repetição cega | Conciliação pelo vínculo e decisão registrada |
| Parte do lote rejeitada | Itens aplicados e pendentes distinguíveis | Estado por item e retomada sem reaplicar os confirmados |
| Pausa com fila acumulada | Novos envios suspensos e pendentes preservados | Lista conciliada antes da retomada |
| Trabalho manual durante a interrupção | Lançamentos manuais reconhecidos | Ausência de duplicidade ao reativar a fila |

</div>

Combine quem pode pausar a automação, que avisos chegam à equipe e como manter a operação alternativa. Depois de interromper novos envios, confira o que já foi gravado. Parar um programa não desfaz pedidos ou lançamentos que outra área já utilizou.

Uma reversão pode exigir cancelamento, estorno ou correção no destino, com autorização específica. Defina essas possibilidades antes da entrada em produção. Não apresente “voltar a versão do código” como recuperação completa dos dados.

## Acompanhe a rotina antes de ampliar

Observe pendências por motivo e idade, duplicidades, intervenções manuais e tempo até a recuperação. A taxa de execução bem-sucedida precisa considerar o resultado de negócio: uma tarefa que encerrou tecnicamente e registrou o lote errado não é sucesso.

Escolha limites e alertas conforme a criticidade da operação. Uma fila pequena com um registro antigo pode ser mais importante que muitas tentativas transitórias já recuperadas. A equipe deve conseguir reconhecer esse caso, encontrar sua referência e decidir a ação possível.

Repita os testes quando mudar a regra, o conector ou a API. Documente mapeamentos, dependências e procedimento de retomada para que a rotina não dependa de uma única pessoa. Veja também [como acompanhar um processo e medir se melhorou](/blog/como-acompanhar-e-melhorar-processos).

## Como podemos ajudar

O serviço de [automação de processos e integração de sistemas](/servicos/automacao-e-integracoes) pode partir de uma ocorrência concreta: qual operação foi enviada, o que ficou confirmado no destino e como a equipe retomou o trabalho. Esse recorte ajuda a separar o defeito, o controle ausente e o procedimento necessário para recuperação.

Reúna as etapas, os sistemas e um exemplo de sucesso e de falha. Para mapear a conexão de um fluxo do início ao fim, veja [como integrar o ERP sem redigitar dados](/blog/como-integrar-erp-outros-sistemas-sem-redigitar-dados). A análise deve conferir as operações realmente disponíveis antes de prometer uma retomada automática.

## Referências técnicas

Referências consultadas em **28/12/2026**. Os padrões orientam a avaliação; o comportamento da integração depende da documentação e dos testes do sistema escolhido.

- [Microsoft: Retry, limites de repetição, desempenho e idempotência](https://learn.microsoft.com/en-us/azure/architecture/patterns/retry).
- [Stripe: contrato de requisições idempotentes, como exemplo de uma API específica](https://docs.stripe.com/api/idempotent_requests).
