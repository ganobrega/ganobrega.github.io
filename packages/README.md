# packages

Bibliotecas internas do **pnpm workspace**, usadas pelo site e pelos [workers](../workers/). Não são publicadas: cada pacote exporta o código TypeScript direto (`exports` no `package.json`), e quem usa (Astro/Vite ou Wrangler) compila junto.

| Pacote | O que tem |
|---|---|
| [`shared/`](shared/) (`@ganobrega/shared`) | Contrato da API de leituras: validação do caminho dos artigos e os tipos das respostas. |

Para usar num pacote: `"@ganobrega/shared": "workspace:*"` nas dependências e `pnpm install`.
