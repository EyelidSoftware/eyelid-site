# Revisão editorial — quatro conteúdos existentes

## Estado e limite da entrega

Candidata de **reescrita e apresentação**, ainda não publicada. Revisão crítica de Eduardo antes de qualquer merge ou publicação destes quatro conteúdos. A remoção do microtexto no guia de integração ERP foi entregue separadamente nos PRs #5 e #6 e já foi conferida em produção por Eduardo; não é parte deste diff editorial.

Base: `main` em `5c87f81922a7ce213170854f8533696642fe0c6d`, incluindo as duas correções do CTA ERP. Não incorpora candidatas SEO locais nem alterações administrativas de outros cards. Código desenvolvido em clone próprio e branch `editorial/t-20b2c7d5-quatro-conteudos`, preservando sessões e pastas anteriores.

## Diagnóstico antes da edição

Os quatro textos existentes foram lidos integralmente, junto ao guia ERP usado como referência, e capturados em 1440 e 390 pixels.

- **WhatsApp/CRM:** a abertura indicava um bom recorte, mas a passagem do aplicativo à integração ficava resumida. O fluxo não desenvolvia mapeamento, identidade da solicitação, criação versus atualização, atribuição e confirmação operacional. A política ocupava um bloco denso antes de explicar o processo. Fontes apareciam como links numéricos isolados. Sem imagem, diagrama, sumário ou contato direto; o CTA levava a outra página e trazia advertência genérica.
- **IA documental:** o cenário de reembolso estava claro, mas o texto era curto para explicar preparação das fontes, versões, recuperação, revogação de permissões, histórico/caches e avaliação. Faltavam exemplos de saídas aceitáveis e distinção entre problema na fonte, busca ou resposta. Apresentação em coluna única sem apoio visual.
- **Falhas em automações:** havia uma boa pergunta inicial sobre resposta perdida, mas faltavam processamento parcial, concorrência, estados de revisão, limites de tentativas, evidências e reconciliação com trabalho manual. A recomendação de idempotência precisava explicitar os limites de cada fornecedor.
- **ERP comercial:** uma tela de repertório e um bloco genérico antecediam um artigo anexado ao template da galeria. O contato comercial aparecia apenas no fim. Faltavam hierarquia de oferta, integração do escopo à página e explicação de migração, implantação e manutenção. Não cabia simplesmente copiar o layout de artigo do guia ERP.

## Diff por URL

### `/blog/como-automatizar-whatsapp-empresa`

Reescrita do caminho completo: aplicativo ou Plataforma; escolha da solicitação; diagrama recebimento → localização → CRM → equipe; tratamento de complementos; identidade do atendimento e vínculo entre contato/empresa/oportunidade; mapeamento; falha de gravação; custos e dependências; regras de mensagens; privacidade; papel limitado da IA; cenários de aceite e acompanhamento.

As três tabelas têm funções distintas: comparar caminhos, mapear campos e testar o resultado. Não foi acrescentado FAQ por quantidade. Mantidas as âncoras anteriores, inclusive `o-que-medir-no-primeiro-mes`. A ressalva excessiva sobre o próprio título foi retirada após revisão independente.

### `/blog/ia-empresarial-com-contexto-e-limites`

Reescrita em torno de uma consulta documental delimitada: quando uma busca simples basta, inventário/vigência das fontes, extração de documentos, RAG e seus limites, acesso antes da recuperação, revogação e respostas guardadas, registros e privacidade, casos de avaliação, conteúdo como fonte e não autoridade, falhas e separação entre consultar e executar.

Uma tabela de avaliação e um diagrama de consulta autorizada, sem replicar a estrutura de WhatsApp. Mantidas as âncoras anteriores.

### `/blog/automatizar-processos-com-seguranca`

Reescrita com um lote educativo: confirmação por etapa/item, identidade do negócio, idempotência como contrato do destino, concorrência e persistência, classificação de falhas, limites de repetição, conciliação após resposta perdida, fila de revisão, acessos, testes de desligamento e retomada, trabalho manual durante a interrupção e acompanhamento.

Duas tabelas (decisão de falha e aceite) e um diagrama de recuperação. Stripe é apenas exemplo de contrato de uma API; não se afirma que ERPs tenham o mesmo comportamento. Mantidas as âncoras anteriores.

### `/solucoes/erp-personalizado`

Apresentação comercial própria: oferta e contato antes da tela; repertório claramente identificado como conceitual; comparação entre aproveitar/customizar/integrar/construir; primeiro fluxo e responsabilidades; exemplo de compras por obra; migração e integração; etapas verificáveis; investimento/manutenção e preparação da proposta.

A página mantém título, metadados, imagem canônica/alta resolução, ImageObject e âncoras existentes. A cadência semanal de acompanhamento e o teste das entregas pelo cliente, já presentes no site anterior, foram preservados. O fechamento foi simplificado após revisão independente. Nenhuma promessa de prazo, preço, compatibilidade universal ou case novo.

## Apresentação e ativos

- Três guias com leitura de largura limitada, capítulos, sumário lateral no desktop e disclosure nativo no celular. CTA direto antes da imagem e no fechamento; endereço copiável e assunto preservados, sem explicação de aplicativo ou alerta genérico.
- Página comercial em blocos de decisão/oferta, não template de artigo nem tela isolada seguida de artigo anexado.
- Tokens monocromáticos, fontes locais e componentes institucionais existentes preservados. CSS novo limitado a `.editorial-guide` e `.erp-offer`; sem alteração de dependências, navegação ou identidade global.
- Telas originais já existentes no repertório: `eyelid-automacao-whatsapp.webp`, `eyelid-assistente-documentos.webp`, `eyelid-central-integracoes-dados.webp` e `eyelid-erp-personalizado.png`. Não foram adicionadas fotos de equipe/cliente nem imagens apresentadas como sistema real em produção. Diagramas são listas HTML estáticas legíveis, baseadas no padrão de fluxo já existente no projeto.
- As tabelas se tornam registros empilhados no celular, preservando células, cabeçalhos e papéis de acessibilidade. Rótulos visuais duplicados ficam `aria-hidden`. Foi corrigido conflito de especificidade com `base.css`, que mantinha `min-width:48rem` mesmo na versão empilhada. Teste específico reproduziu a falha antes do rebuild e passou depois; não houve mudança na regra global.

## Fontes realmente consultadas em 28/12/2026

- https://whatsappbusiness.com/policy/ — permissão, interrupção, janela reiniciada por mensagem do usuário, modelos, alternativas de escalonamento e proteção de dados. A data histórica citada no texto anterior não foi reaproveitada como se tivesse sido reconfirmada.
- https://whatsappbusiness.com/products/business-app/ — aplicativo e funções de saudação/ausência.
- https://whatsappbusiness.com/products/business-platform/ — APIs, integrações e caminhos de configuração.
- https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview — recuperação de conteúdo e desafios de RAG.
- https://learn.microsoft.com/en-us/azure/search/search-document-level-access-overview — permissões por documento e dependência da configuração/fonte.
- https://genai.owasp.org/llmrisk/llm01-prompt-injection/ — risco e medidas defensivas; RAG não elimina injeção.
- https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm — texto oficial da LGPD, sem atestado de conformidade.
- https://learn.microsoft.com/en-us/azure/architecture/patterns/retry — repetição, limites, sobrecarga e idempotência.
- https://docs.stripe.com/api/idempotent_requests — exemplo de contrato específico; não extrapolado para ERP.

As fontes técnicas não comprovam parceria ou uso de uma stack pela empresa. Os exemplos e critérios de aceite são educativos/propostos, não resultados medidos em clientes.

## QA executado

- `npm run check`: zero erros, avisos ou hints.
- `npm run build`: 63 páginas geradas.
- `npm run verify:site`: verificadores de SEO, links locais, JSON-LD, telas e sitemap passaram, sem alterar os verificadores existentes.
- `node scripts/verify-editorial-guides.mjs`: contrato das quatro páginas passou; dois contatos no conteúdo por URL, assunto/endereço exatos, tabelas completas, rótulos e âncoras válidos.
- Matriz de navegador: cinco URLs (quatro candidatas e guia ERP de referência) × cinco larguras (1440, 1024, 768, 390, 320) × com/sem JavaScript = **50 casos**, sem falhas na versão final. Imagens decodificadas após rolar até cada uma; primeiro Tab no skip link; sumário nativo e FAQ de referência por Enter; foco dos contatos, tabelas/columnheaders na árvore AX e encaixe mobile verificados. Nenhum e-mail enviado.
- Regressão: **63 páginas × duas larguras × com/sem JavaScript = 252 casos**, sem overflow de página, IDs duplicados, âncoras locais quebradas ou ausência de H1/metas/canonical na versão final.
- Comparação de conteúdo: todas as âncoras anteriores das quatro URLs foram preservadas. Fora delas e do guia ERP corrigido separadamente, apenas `/blog` mudou textualmente pelos novos resumos dos cards. O texto público atual do guia ERP foi preservado na candidata.
- Transformação de tabelas: todas as células da candidata editorial anterior à transformação foram preservadas (54 WhatsApp, 21 IA, 45 automação, 12 ERP). Quantidade de linhas/células consistente nas larguras e modos de JS.
- Capturas integrais reais antes/depois em desktop1440/mobile390, incluindo o guia de referência, além de inspeção visual de recortes para confirmar leitura das células e topo/CTA.
- Revisão independente de código e texto: sem impeditivos técnicos encontrados; quatro recomendações concretas incorporadas (cadência semanal ERP, tabela comercial estreita, fechamento sem repetição e ressalva WhatsApp). Essa leitura não substitui revisão crítica de Eduardo nem aceite de Eli.

## Taste: resultado e limites, sem falso PASS

A skill Taste foi carregada e aplicada em clareza, largura de leitura, hierarquia, ativos verdadeiros, foco e adaptação mobile. `copy-lint` dos quatro HTMLs finais: **zero FAIL e zero WARN**; registrou a expressão compartilhada “Como podemos ajudar” nos três artigos, mantida por continuidade da seção/âncora já existente.

O gate genérico de landing page **não está aprovado**. Rodada inicial: `GATE: FAIL 84`; rodada intermediária: `GATE: FAIL 85`, incluindo o problema real de tabela depois corrigido. A rodada final na chamada combinada foi interrompida pelo timeout de 300s, depois de a regressão e o copy-lint terem terminado. Não há resultado final válido do gate nem waivers usados para convertê-lo em PASS.

Grande parte dos achados anteriores interpreta o artigo inteiro como hero e cobra telas inteiras, `.wrap` do kit, rodapé de uma tela, ausência de legendas e animações novas. Isso conflita com o pedido de guia aprofundado, preservação da identidade existente e ausência de redesign global. Não cortei texto, apaguei indicação de dados fictícios ou acrescentei efeitos para satisfazer essas regras. Logs brutos acompanham a revisão. O sumário usa título menor que os capítulos por função; H3 mobile foi reduzido para manter a hierarquia dentro do texto.

`npm ci` informou vulnerabilidades preexistentes; não foi executado upgrade ou `audit fix` fora do escopo. Não houve teste de integração real com CRM/WhatsApp, avaliação jurídica, envio de mensagens ou alteração de produção por esta candidata.

## Como revisar

```sh
npm ci
npm run check
npm run build
npm run verify:site
node scripts/verify-editorial-guides.mjs
npm run preview -- --host 127.0.0.1
```

Abrir as quatro URLs listadas acima. O pacote externo de evidências inclui os runners de navegador e comparações, JSONs, logs e PNGs integrais. A prévia estática completa é um artefato separado para não confundir candidata com site publicado.

**Próximo passo:** revisão crítica interna por Eduardo, WhatsApp primeiro. Sem merge/publicação dos quatro conteúdos antes dessa revisão; remoção ERP pública é uma entrega independente já conciliada.
