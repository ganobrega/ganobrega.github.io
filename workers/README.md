# workers

Cloudflare Workers do site. O site continua estático no GitHub Pages; cada worker é um serviço pequeno e separado, com o próprio `wrangler.jsonc`, publicado na conta Cloudflare do Gabriel.

| Worker | O que faz |
|---|---|
| [`api/`](api/) | A API do site: leituras dos artigos (`/views`) e as próximas rotas. |

Os workers são pacotes do **pnpm workspace** (`pnpm-workspace.yaml`, na raiz). Cada um tem o próprio `package.json` e é chamado pelo nome:

```sh
pnpm --filter @ganobrega/api deploy
pnpm api:deploy        # atalho definido no package.json da raiz
```

O Wrangler é dependência de desenvolvimento de cada worker, com a versão fixa no lockfile. O deploy do site instala só o site, então ele não pesa lá. Nada aqui entra no build do Astro.

Código usado também pelo site fica em [`packages/`](../packages/).

O site encontra a API pela variável `PUBLIC_API_URL` (a URL do worker). No GitHub, crie essa variável em *Settings → Secrets and variables → Actions → Variables*; o deploy já a repassa para o build. Localmente, coloque `PUBLIC_API_URL=...` num `.env` na raiz. Sem ela, o formulário de contato abre o WhatsApp.
