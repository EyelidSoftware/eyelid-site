# Guia ERP: rodada de leitura visual

## Escopo e direção

Superfície de leitura editorial, não uma nova landing page. Preservar a identidade monocromática, Quicksand/Inter, as rotas e a íntegra do artigo aprovado. Contato direto por e-mail, sem página intermediária, pop-up ou faixa fixa sobre o conteúdo.

- Abertura em duas colunas no desktop: título e contextualização, CTA transparente e endereço selecionável, com a fotografia aprovada ao lado. No celular o contato vem antes da foto.
- Sumário lateral no desktop e linear no celular; nove destinos editoriais. Visão geral em três passos como orientação, não como substituição dos detalhes.
- Texto corrido com medida controlada, 16px/1,85, contraste reforçado e separação entre capítulos. Checklist de descoberta, dois alertas e fluxo têm ritmos próprios.
- Três tabelas preservadas. Em telas até 1100px, cada linha reflui para uma ficha com o nome do campo e os respectivos cabeçalhos repetidos. HTML mantém table, caption, scopes e papéis de tabela/linha/célula. Não depende de JS nem exige arrastar seis colunas no telefone.
- FAQ: cinco grupos e 16 disclosures nativos (`details`/`summary`). Perguntas e respostas completas no HTML; Enter/Espaço, foco visível e estado expandido são do navegador. Não há conteúdo comercial essencial dentro de acordeões.
- Fotografia contextual de operação entre a comparação e a matriz; ilustração conceitual de mapeamento junto à experiência da equipe. Nenhuma é apresentada como tela de cliente ou prova de implantação.
- Três CTAs espaçados: após a contextualização, após a matriz/experiência e no fechamento. Destino confirmado `mailto`, endereço copiável e instrução para não enviar credenciais. Não há confirmação artificial de envio.

## Preservação

O Markdown do guia não foi editado. `presentErpGuide` faz apresentação no build, com guardas de nove seções e FAQ16. `compiledContent()` é aguardado. Todos os parágrafos, itens, links editoriais, células, perguntas e respostas continuam na mesma ordem.

Comparação no DOM entre o HTML público salvo e a candidata: **26.649 caracteres aprovados iguais**, normalizando somente espaços e limites entre nós textuais. São retirados da comparação exclusivamente os novos elementos identificáveis (sumário visual, novos CTAs, exemplos autorizados, legendas, cabeçalhos móveis repetidos e créditos novos). O fechamento aprovado é conferido separadamente. Mudanças comerciais deliberadas: href de contato passa a mailto; rótulo do botão e nota explicativa agora descrevem abertura direta do aplicativo de e-mail.

Também são comparadas as matrizes completas das três tabelas, sem descartar células: 5×4, 9×6 e 10×3, incluindo os cabeçalhos. Os verificadores anteriores foram atualizados para aceitar atributos semânticos em table e disclosures nativos, mantendo todas as contagens e verificações de conteúdo. Não foi usado filtro para omitir respostas.

## Procedência e limites editoriais

- Foto de abertura, Felicity Tai / Pexels 7964540: preservada, inclusive variantes e crédito aprovado. Agora eager/high priority porque aparece na dobra desktop.
- Foto adicional: Tiger Lily, Pexels 4483942, https://www.pexels.com/photo/photo-of-a-man-scanning-products-in-a-warehouse-4483942/ . Licença lida: https://www.pexels.com/license/ . Uso ilustrativo, sem endosso ou identificação como equipe/cliente. Original consultado em 23/12/2026 e examinado visualmente. Arquivo local WebP, 700px (30.338 bytes) e 1400px (73.030 bytes), qualidade 78. Para regenerar: baixar a imagem da fonte e executar `node scripts/optimize-erp-photo.mjs caminho/pexels-4483942.jpg`.
- Ilustração de integração: asset próprio já público `/solucoes/eyelid-central-integracoes-dados.webp`, vinculado a `/solucoes/central-integracoes-dados`. É uma composição conceitual de dados fictícios, não uma tela de projeto entregue.
- Exemplos de experiência: declaração/autorização específica encaminhada pelo responsável no card desta rodada. A equipe tem experiência em aplicações de gestão, automações e integrações, inclusive atuando em projetos de terceiros. Foram incluídos somente dois recortes funcionais amplos (organizar informação/etapas e transferir informação/encadear tarefas). Não há nomes, marcas de sistemas, nichos novos, telas privadas, métricas, valores, depoimentos ou alegação de que a empresa foi a contratante principal de todo o histórico.
- Pesquisa pública complementar: `/`, `/solucoes`, `/autofeedr`, README e catálogo do repositório. O catálogo público declara uso de dados fictícios; não foi convertido em prova de case. AutoFeedr confirma um produto, mas é pouco pertinente ao fluxo ERP e não foi inserido como case.

## Verificação executada

Evidências completas são entregues no pacote de revisão (HTML comparativo, capturas, JSONs e logs).

- `npm run check`: zero erros/avisos.
- `npm run build`: 63 páginas estáticas.
- `npm run verify:site`: SEO, referências internas, JSON-LD e 36 imagens de soluções.
- `node scripts/verify-editorial.mjs` e `BASELINE_DIST=../before-dist node scripts/verify-erp-faq.mjs`: aprovados.
- Contrato DOM: 1440, 1024, 820, 768, 390 e 320; texto integral, FAQ16, todas as células e cabeçalhos, 18 âncoras, três CTAs, metadados idênticos e ausência de overflow.
- CTA inicial inteiramente visível em 1440×900, 390×844 e 320×844. Em 320 termina em y=780, antes da dobra de 844.
- Jornada nativa em 390/320: ativação por teclado dos três mailto interceptada antes de sair da página (nenhuma mensagem enviada), foco de 3px visível, 18 destinos fora da área do cabeçalho, Enter abre e Espaço fecha o FAQ. Sem JS, disclosure abre e resposta aparece. Árvore de acessibilidade conserva três tabelas, 13 cabeçalhos de coluna, 21 cabeçalhos de linha e 16 disclosures, com estado expandido.
- Reduced motion: zero animações em execução e nenhum texto/imagem indevidamente oculto. A página não tem JS de cliente.
- Contraste amostrado nos elementos principais: mínimo 7,17:1; texto corrido 17,44:1.
- Regressão dos **11 demais artigos publicados**, em 1440 e 390: conteúdo e geometria/tipografia computada idênticos ao build de main (22 estados), sem overflow. Os arquivos Markdown não publicados não foram inventados como rotas.

### Taste e Impeccable: resultado real, não aprovação fictícia

Skills carregadas e referências consultadas; hierarquia, medida, contraste, foco, ritmos e regressão aplicados. O launcher Impeccable retornou permission denied; o contexto foi lido diretamente. Não foi alterada a instalação.

O gate Taste completo executou e retornou **`GATE: FAIL 78 (round 1 of 3)`**, com 24 WARN. O primeiro processo teve timeout; a execução seguinte completou. O relatório integral acompanha a entrega. Os contratos de landing page tratam o artigo inteiro como hero, exigem seções de uma tela, não aceitam a coluna de leitura com sumário, entendem dados fictícios monetários como cards de preço e exigem visuais em linhas de tabela. Outros achados pedem reescrever títulos/cortar texto, remover legenda de caráter conceitual ou alterar shell compartilhado. Não foram feitas essas mudanças para obter PASS, pois contradizem o escopo aprovado. Não há waivers artificiais nem modificação de checker.

`copy-lint`: 0 FAIL e 0 WARN. `perf`: zero JS, zero requests quebrados, imagens dimensionadas, sem long tasks; CLS medido 0,019 desktop e 0,000 celular. Há FAIL pelo peso das **fontes já existentes** (393,6 KiB em cada viewport), além de WARN de logos fora da dobra e imagens com resolução adequada a telas de alta densidade. O relatório inclui uma medição anterior ao ajuste eager da foto de abertura; não se apresenta o desempenho como PASS global. Não houve troca de fontes ou redesign do site inteiro.

`npm ci` informou 10 vulnerabilidades no conjunto já travado (4 moderadas, 5 altas, 1 crítica). Dependências e lockfile não foram modificados nesta rodada; nenhuma correção automática foi aplicada fora do escopo.

## Recuperação e revisão

A entrega inclui bundle Git, patch completo, prévia estática empacotada e pacote de evidências. Para executar o código: clonar/restaurar o bundle, `npm ci`, `npm run build`, `npm run preview -- --host 127.0.0.1 --port 4326`. Para abrir só o artefato sem build: extrair a prévia e servir a pasta com `python3 -m http.server 4326`; acessar a rota com sufixo `.html` nesse servidor simples.

A publicação é etapa posterior à revisão interna visual/editorial, conduzida pelo responsável. Build, commit e preview local não significam produção atualizada. O fluxo autorizado inclui publicação após essa revisão e conferência na URL pública; não é necessário pedir novo aceite genérico ao cliente, nem emitir notificações técnicas intermediárias.
