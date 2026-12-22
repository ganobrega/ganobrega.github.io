# api

Worker da Cloudflare com a API do site, feito com [Hono](https://hono.dev), TypeScript e [Drizzle](https://orm.drizzle.team) sobre o banco [D1](https://developers.cloudflare.com/d1/). Um Worker só, com uma pasta de rotas (`src/routes/`) e o schema do banco em `src/db/schema.ts`.

| Rota | O que faz |
|---|---|
| `POST /views/hit` | Conta uma visita: `{ "path": "/pt-br/blog/slug/", "source": "instagram" }` → `{ path, count, counted }`. `count` só vem nos artigos. |
| `GET /views?paths=a,b` | Contagem de leituras de vários artigos |
| `GET /stats?days=30` | Totais do site no período: pessoas, páginas, origens, países e aparelhos. **Só com token.** |
| `POST /contact` | Recebe uma mensagem do formulário de contato do site |
| `GET /contact/messages` | Lista as mensagens (`?unread=1` só as não lidas). **Só com token.** |
| `PATCH /contact/messages/:id` | Marca como lida ou não lida: `{ "read": true }`. **Só com token.** |
| `DELETE /contact/messages/:id` | Apaga uma mensagem. **Só com token.** |

Só aceita chamadas das origens em `ALLOWED_ORIGINS` (`wrangler.jsonc`).

## Mensagens de contato

O formulário de `/contact/` envia `{ name, reply, subject, message, locale }`. A mensagem fica na tabela `contacts` do D1, e você lê pelas rotas `/contact/messages`, protegidas pelo segredo `ADMIN_TOKEN`:

```sh
pnpm --filter @ganobrega/api secret:admin          # define o token (uma vez)

curl -H "Authorization: Bearer $ADMIN_TOKEN" "https://<url-da-api>/contact/messages?unread=1"
curl -X PATCH -H "Authorization: Bearer $ADMIN_TOKEN" -H "Content-Type: application/json" \
  -d '{"read":true}' "https://<url-da-api>/contact/messages/1"
curl -X DELETE -H "Authorization: Bearer $ADMIN_TOKEN" "https://<url-da-api>/contact/messages/1"
```

Sem `ADMIN_TOKEN` configurado, as rotas de leitura respondem 503. Para testar localmente, crie `workers/api/.dev.vars` (fora do git) com `ADMIN_TOKEN=...`.

Proteções contra spam: só aceita o site como origem, um campo escondido (`website`) descarta robôs em silêncio, e cada pessoa envia no máximo 3 mensagens por dia (contadas pelo mesmo hash diário das leituras, sem guardar IP).

As mensagens têm dados pessoais (nome e contato). Apague com `DELETE` depois de responder ou quando a pessoa pedir.

## Visitas do site

Toda página do site chama `POST /views/hit`. A tabela `daily_stats` guarda só totais por dia (`visitor`, `page`, `source`, `country`, `device`), sem ligar uma linha à outra.

```sh
curl -H "Authorization: Bearer $ADMIN_TOKEN" "https://<url-da-api>/stats?days=30"
```

- **Origem:** o `utm_source` do endereço ou o domínio do site anterior. Sem nenhum dos dois, `direct`.
- **Origem, país e aparelho** entram uma vez por pessoa por dia, na primeira página aberta.
- **País:** vem do cabeçalho `CF-IPCountry`, que a Cloudflare preenche.

## Visitas repetidas

Cada pessoa conta uma vez por página por dia: apertar F5 não soma de novo. Para isso, o worker guarda só um hash SHA-256 de `chave do dia + IP + navegador + página`:

- a chave do dia é aleatória, gerada pelo próprio worker e apagada no dia seguinte;
- o hash fica guardado no máximo até a limpeza diária (cron às 03:00 UTC, em `wrangler.jsonc`);
- IP e navegador nunca são gravados, e sem a chave o hash não pode ser revertido nem ligado a outro dia.

Não há cookie, fingerprint nem identificador permanente de quem visitou.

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

## No ar

- API: `https://ganobrega-site-api.ganobrega.workers.dev`. O site a usa pela variável `PUBLIC_API_URL` do repositório no GitHub.
- A senha das rotas de leitura (`ADMIN_TOKEN`) fica na Cloudflare e em `workers/api/.env.admin`, fora do git.
- Mudou o código? `pnpm api:deploy`. Mudou o banco? `db:migrate` antes.

## Publicar (uma vez)

Da raiz do repositório:

```sh
pnpm --filter @ganobrega/api login
pnpm --filter @ganobrega/api db:create    # copie o database_id para o wrangler.jsonc
pnpm --filter @ganobrega/api db:migrate   # aplica as migrações de migrations/
pnpm api:deploy                           # devolve a URL da API
```

## Testar localmente

**Testes automáticos** (Node + SQLite em memória, com todas as migrações; não precisa de conta nem de internet):

```sh
pnpm --filter @ganobrega/api test
```

**API rodando de verdade**, no runtime da Cloudflare (workerd), com o D1 num SQLite local em `.wrangler/`:

```sh
pnpm --filter @ganobrega/api db:migrate:local
echo "ADMIN_TOKEN=um-token-local" > workers/api/.dev.vars
pnpm api:dev                                  # http://localhost:8787
```

Para o site usar a API local, crie um `.env` na raiz com `PUBLIC_API_URL=http://localhost:8787` e reinicie o `astro dev`.

## Rota nova

1. Crie `src/services/<nome>.service.ts` com as regras, recebendo o `db`.
2. Crie `src/routes/<nome>.ts` com um `new Hono()` que valida a entrada e chama o service.
3. Monte no `src/index.ts` com `app.route('/<nome>', <nome>)`.
4. Se precisar de tabela, declare em `src/db/schema.ts`, rode `db:generate` (o Drizzle cria a migração em `migrations/`) e depois `db:migrate`.

## Checar os tipos

```sh
pnpm --filter @ganobrega/api typecheck
```
