# api

Worker da Cloudflare com a API do site, feito com [Hono](https://hono.dev), TypeScript e [Drizzle](https://orm.drizzle.team) sobre o banco [D1](https://developers.cloudflare.com/d1/). Um Worker só, com uma pasta de rotas (`src/routes/`) e o schema do banco em `src/db/schema.ts`.

| Rota | O que faz |
|---|---|
| `POST /views/hit` | Soma uma leitura: `{ "path": "/pt-br/posts/slug/" }` → `{ path, count }` |
| `GET /views?paths=a,b` | Contagem de leituras de vários artigos |

Só aceita chamadas das origens em `ALLOWED_ORIGINS` (`wrangler.jsonc`).

## Leituras repetidas

Cada pessoa conta uma vez por artigo por dia: apertar F5 não soma de novo. Para isso, o worker guarda só um hash SHA-256 de `chave do dia + IP + navegador + artigo`:

- a chave do dia é aleatória, gerada pelo próprio worker e apagada no dia seguinte;
- o hash fica guardado no máximo até a limpeza diária (cron às 03:00 UTC, em `wrangler.jsonc`);
- IP e navegador nunca são gravados, e sem a chave o hash não pode ser revertido nem ligado a outro dia.

Não há cookie, fingerprint nem identificador permanente de quem leu.

## Estrutura

```
src/
├── index.ts          app Hono, middlewares globais, rotas e o cron
├── env.ts            tipos das variáveis e bindings
├── db/               schema do Drizzle e o cliente (createDb)
├── middleware/       CORS, checagem de origem e o db em c.var.db
├── routes/           HTTP: lê a requisição, valida e chama o service
└── services/         regras de negócio e acesso ao banco
```

As rotas não falam com o banco: só validam a entrada e chamam um service. Os services recebem o `db` e não conhecem o Hono, então podem ser usados também pelo cron.

## Publicar (uma vez)

Da raiz do repositório:

```sh
pnpm --filter @ganobrega/api login
pnpm --filter @ganobrega/api db:create    # copie o database_id para o wrangler.jsonc
pnpm --filter @ganobrega/api db:migrate   # aplica as migrações de migrations/
pnpm api:deploy                           # devolve a URL da API
```

## Testar localmente

```sh
pnpm --filter @ganobrega/api db:migrate:local
pnpm api:dev
```

## Rota nova

1. Crie `src/services/<nome>.service.ts` com as regras, recebendo o `db`.
2. Crie `src/routes/<nome>.ts` com um `new Hono()` que valida a entrada e chama o service.
3. Monte no `src/index.ts` com `app.route('/<nome>', <nome>)`.
4. Se precisar de tabela, declare em `src/db/schema.ts`, rode `db:generate` (o Drizzle cria a migração em `migrations/`) e depois `db:migrate`.

## Checar os tipos

```sh
pnpm --filter @ganobrega/api typecheck
```
