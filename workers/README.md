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

O Wrangler roda via `pnpm dlx`, então não pesa no `node_modules` do site. Nada aqui entra no build do Astro.

Código usado também pelo site fica em [`packages/`](../packages/).
