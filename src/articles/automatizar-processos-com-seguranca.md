Um financeiro recebe arquivos de cobrança e precisa registrar cada lote no ERP. O caminho fácil é automatizar o envio de um arquivo válido. O teste que decide se a rotina pode entrar em produção é outro. O ERP recebeu o lote, mas a conexão caiu antes da resposta. O que acontece se a automação tentar novamente?

O cenário é um exemplo educativo, não um resultado de cliente. Ele mostra por que testar apenas o envio bem-sucedido não basta.

## Dê uma identidade à operação

Use uma chave que represente o lote de negócio, como o identificador do fornecedor e o número do lote. Guarde essa chave junto com o estado da execução. Se a integração aceitar uma chave de idempotência, envie a mesma chave em todas as tentativas. Se a resposta for ambígua e o sistema de destino não oferecer esse recurso, consulte o destino ou encaminhe para revisão antes de enviar de novo.

O nome do arquivo por si só pode mudar num reenvio. Use a regra que a operação reconhece como “este é o mesmo lote” e teste arquivos duplicados, corrigidos e parcialmente processados.

## Separe falhas temporárias de casos para revisão

Uma indisponibilidade breve pode justificar nova tentativa com intervalo e limite definidos. Um cadastro ausente ou um valor incompatível com a regra de negócio costuma exigir uma decisão humana. Registre o motivo, o responsável e a ação possível.

A fila de revisão precisa mostrar o suficiente para resolver o caso sem espalhar dados sensíveis em logs ou alertas.

## Teste o desligamento junto com o funcionamento

Num piloto, compare a saída da automação com a rotina atual antes de enviar registros de verdade. Depois, ative um grupo pequeno e teste três situações. Reenvio do mesmo lote, queda durante a gravação e retomada depois de corrigir uma pendência. Combine quem pode pausar o fluxo e como a equipe retoma o trabalho manual.

Na primeira revisão, conte tempo de execução, intervenções manuais e resultados incorretos. Antes de ampliar uma automação, confira os critérios de aceite e os limites acordados, além da capacidade da equipe de reconhecer e tratar as falhas que realmente ocorrem.

Veja também [como medir se um processo melhorou](https://eyelid.com.br/blog/como-acompanhar-e-melhorar-processos).

## Como podemos ajudar

O serviço de [automação de processos e integração de sistemas](https://eyelid.com.br/servicos/automacao-e-integracoes) pode partir de uma falha concreta: qual operação foi enviada, o que ficou confirmado no destino e como a equipe retomou o trabalho. Esse recorte ajuda a definir o que corrigir e como testar a recuperação.

[Converse com a equipe sobre uma falha e seu caminho de retomada](https://eyelid.com.br/contato). Descreva o ocorrido sem compartilhar arquivos de cobrança, dados pessoais ou registros privados no primeiro contato.
