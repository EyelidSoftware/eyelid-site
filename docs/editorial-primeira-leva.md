# Primeira leva editorial — integração

Escopo: quatro revisões (WhatsApp, consulta de documentos internos, falhas de automação e ERP sob medida) e o guia de integração ERP. Conteúdo aprovado preservado; nenhum redesenho ou manutenção de dependências.

## Adaptações técnicas

- Os títulos/resumos ficam no catálogo e o corpo nos Markdown, sem duplicar H1.
- Os quatro artigos desta leva já contêm CTA aprovado; o CTA genérico do template não é repetido. Demais artigos mantêm o comportamento anterior.
- O ERP mantém imagem, exemplos visuais, navegação e relacionados. O roteiro aprovado entra depois da apresentação existente.
- Os marcadores de fontes do WhatsApp viram links; as mesmas três fontes constam em Article.citation e no corpo visível. Datas editoriais são as da revisão, sem inventar data nova.
- Tabelas largas usam região rotulada e focável com rolagem horizontal; o conteúdo integral permanece disponível no HTML. Não foram comprimidas em colunas ilegíveis no celular.
- O guia novo aparece no índice de artigos e no sitemap. Não foram acrescentadas as pontes editoriais opcionais para outros textos.

## Verificação

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm run check
npm run build
npm run verify:site
node scripts/verify-editorial.mjs
```

O install desta integração ocorreu com HOME de build isolado e sem scripts de dependências; o lockfile não foi alterado. O build é estático, sem adapter SSR ou backend. Nenhum servidor Vite/Astro ou emulador Wrangler/Miniflare foi iniciado. A prévia de QA serviu apenas `dist` por HTTP stdlib em loopback, sem túnel.

O verificador editorial cobre os cinco destinos, trechos críticos, CTA não duplicado, referências visíveis, entrada pelo blog, três tabelas do guia, indexabilidade, canonical e sitemap. A evidência operacional/visual e a leitura pública pós-deploy são guardadas separadamente no card de entrega, não neste documento como promessa de publicação.

Reversão: antes de publicar, registrar versão ativa do Worker e SHA remoto. Restaurar a versão anterior via Wrangler somente se necessário e autorizado; reverter o commit editorial no Git e publicar novamente para manter histórico e produção alinhados. Não envolve DNS ou troca de Workers para Pages.
