# Integração ERP — FAQ e fotografia para revisão

Candidata editorial local, 23/12/2026. Não publicada nesta rodada.

## Escopo e decisões

Base: main `dcfed60227e162bdc42af6aedc499d685afc1bfb`. O corpo aprovado, as três tabelas, os links e o CTA foram preservados literalmente; o FAQ entra antes da seção final de diagnóstico. Título, descrição, canonical, Open Graph, catálogo de artigos, robots e sitemaps não foram alterados.

Referências de pauta: mapa editorial N1/I01 (viabilidade de conexão de um fluxo, não tutorial de fabricante), plano do piloto e guia integral da primeira leva. As perguntas são formulações editoriais na linguagem do comprador, não consultas com volume medido. Não há promessa de ranking, rich results, conformidade jurídica ou compatibilidade universal.

O FAQ tem 16 perguntas porque cobre decisões diferentes, não porque há uma meta de quantidade:

| Pergunta | Decisão atendida |
|---|---|
| 1 | Integrar sem trocar ERP |
| 2 | API ausente/restrita e caminhos suportados |
| 3 | Recurso nativo, conector ou sob medida |
| 4 | Direção e estados entre ERP, CRM, e-commerce e financeiro |
| 5 | Fonte oficial e campos próprios |
| 6 | Frequência, eventos e tempo real |
| 7 | Investimento inicial e despesas recorrentes |
| 8 | Dependências que determinam prazo |
| 9 | Permissões, minimização e LGPD |
| 10 | Identidade dos registros e duplicidades |
| 11 | Indisponibilidade, pendências e retomada |
| 12 | Manutenção, acessos e mudança de versão |
| 13 | Testes e aceite de negócio/técnico |
| 14 | Implantação gradual, pausa e operação alternativa |
| 15 | Qualidade cadastral e carga histórica, sem tutorial de migração |
| 16 | Materiais necessários ao diagnóstico |

As respostas são abertas no HTML, sem acordeão ou JavaScript novo. Há um H2 para a seção, H3 por pergunta e cinco atalhos por tema. Espaçamento usa tokens existentes; a compensação de âncoras considera o cabeçalho fixo inclusive a 320px. Os links novos encaminham à escolha de software, orçamento, falhas de automação e serviço de integrações, sem repetir o CTA comercial final. Não foi acrescentado `FAQPage`: conteúdo semântico visível é suficiente para esta rodada.

## Procedência da foto

- Foto selecionada: **A Table with Laptop and Documents**, ID **7964540**.
- Autoria confirmada na página original: **Felicity Tai** — https://www.pexels.com/@felicity-tai/.
- Página original: https://www.pexels.com/photo/a-table-with-laptop-and-documents-7964540/.
- Fonte baixada: https://images.pexels.com/photos/7964540/pexels-photo-7964540.jpeg?auto=compress&cs=tinysrgb&w=1600.
- Página informa original 6000×4000 (3:2); o arquivo efetivamente baixado tem 1600×1067. Não se afirma ter baixado o original de 6000px.
- Licença consultada: https://www.pexels.com/license/.
- Termos consultados: https://www.pexels.com/terms-of-service/ — página informa atualização em 20/10/2026. Seções 5 e 6 permitem uso gratuito, inclusive comercial, e adaptação; atribuição é facultativa. Proíbem, entre outros, redistribuição standalone, indicação enganosa de afiliação/endosso e usos comerciais de marcas retratadas. Direitos de terceiros não são garantidos pelo Pexels.
- Aplicação: fotografia incorporada ao artigo educativo com texto e contexto próprios, não revendida ou oferecida como banco de imagens. Sem marca, console ou interface de terceiro legível na inspeção. Rostos fora do quadro; sem sugestão de equipe, cliente, produto ou projeto real da empresa.
- Crédito editorial visível ao final, com links para foto e licença, e identificação de fotografia ilustrativa. A identidade visual e a oferta do site permanecem intactas.
- Alternativa examinada: foto **7731374**, Mikhail Nilov, https://www.pexels.com/photo/documents-and-a-laptop-on-a-table-7731374/. Não selecionada: o formulário ocupava mais a composição e remetia mais a preenchimento de documentos do que a planejamento com dados.

O uso foi avaliado com base nas páginas e na inspeção visual; este registro não é uma certificação jurídica de direitos de terceiros.

## Asset local

Sharp já declarado no repositório foi usado para converter a fonte baixada em WebP, qualidade 78, sem nova dependência:

| Arquivo em public/blog | Dimensões | Bytes |
|---|---|---:|
| integracao-erp-pexels-7964540-1440.webp | 1440×960 | 57350 |
| integracao-erp-pexels-7964540-960.webp | 960×640 | 34460 |
| integracao-erp-pexels-7964540-780.webp | 780×585 | 28416 |

Desktop conserva 3:2; celular usa crop central 4:3, mantendo notebook, gráficos, mãos e caderno. `<picture>` seleciona o recorte até 639px. Há dimensões em `source`/`img`, proporção CSS, `srcset`, `sizes`, lazy loading e decoding async. A imagem fica depois da apresentação textual, sem atrasar a explicação principal. Alt descreve apenas o que está na foto e a identifica como ilustrativa. Sem hotlink.

## Validação reproduzível

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm run check
npm run build
npm run verify:site
node scripts/verify-editorial.mjs
node scripts/verify-erp-faq.mjs
# Opcional: comparação com um build anterior separado
BASELINE_DIST=/caminho/baseline-dist node scripts/verify-erp-faq.mjs
```

O verificador novo compara o corpo sem FAQ/crédito contra o commit-base, conta perguntas e tabelas, confere âncoras/arquivos locais, ausência de hotlink/FAQPage e destinos internos. Com BASELINE_DIST, compara metadados e as três tabelas renderizadas literalmente. Evidências visuais/funcionais e relatório operacional completo são anexados ao card, não interpretados como publicação.

O componente é condicionado pelo slug, nunca pela posição no catálogo. O compilador inclui seu CSS com seletores exclusivos nos HTMLs do template de artigos; nos outros artigos não há elemento atingido por esses seletores. A regressão compara o `main` de todas as outras rotas normalizando somente espaços entre tags. Nenhum outro texto foi reescrito.
