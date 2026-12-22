---
title: "Estão fazendo você acreditar que o JavaScript é pior"
description: "Uma indústria que levou anos para se formar e sustentou o comércio na pandemia virou, de repente, coisa de amador. Quem ganha com isso?"
publishedAt: 2026-12-22
locale: pt-br
translationKey: javascript-pior
category: opiniao
tags: [JavaScript, TypeScript, Segurança, Carreira, E-commerce]
---

"É lento." "É linguagem de brinquedo." "Reescreva em outra coisa."

Se você trabalha com JavaScript ou TypeScript, já ouviu isso. E, de tanto ouvir, talvez já tenha começado a acreditar.

## O que essa indústria construiu

O JavaScript nasceu para dar vida a páginas. Com o Node.js, o npm e o React, virou uma indústria: lojas, bancos, painéis, aplicativos. Levou mais de dez anos.

Aí veio a pandemia. O comércio fechou as portas, e as pessoas foram comprar numa tela. No Brasil, o e-commerce [cresceu 41% em 2020](https://www.meioemensagem.com.br/home/marketing/2021/03/26/e-commerce-cresce-41-no-brasil-em-2020.html). Nos Estados Unidos, as vagas de desenvolvimento [mais do que dobraram](https://fredblog.stlouisfed.org/2023/03/was-there-a-tech-hiring-bubble/) até o começo de 2022.

E a tela em que tudo isso aconteceu roda JavaScript. Muita gente ganhou dinheiro. Muita gente ganhou uma profissão.

## Quem ganha quando você troca

Minha leitura: uma indústria madura não rende novidade. O curso já foi vendido, a ferramenta já foi escolhida, a equipe já sabe trabalhar.

Para vender a próxima, é preciso **convencer você de que a atual não presta**.

Quem acredita paga duas vezes: joga fora anos de experiência e volta para o fim da fila, como iniciante. Quem vende o curso, a consultoria e a reescrita não perde nada.

Não preciso imaginar um plano secreto para isso. Basta olhar quem lucra com a sua insegurança.

## O que os números dizem

O TypeScript é a [linguagem mais usada do GitHub](https://www.techrepublic.com/article/news-github-octoverse-2026-typescript-rust/) pelo segundo ano seguido. O JavaScript é a terceira.

Para uma linguagem que dizem estar no fim, é bastante gente.

## Onde o JavaScript perde de verdade

Ele tem limites, e fingir que não tem seria fazer a mesma propaganda, só que ao contrário.

- **Processamento pesado.** O compilador do TypeScript [foi reescrito em Go](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/) neste ano e ficou cerca de dez vezes mais rápido.
- **Muita conta por requisição.** No [teste que fiz](/pt-br/blog/nao-confie-em-benchmark-de-hello-world/), o Node.js ficou bem atrás do Rust ao somar milhares de pedidos.

Só que, no mesmo teste, bastou uma espera de 20 ms, como a de um banco de dados, para ele passar de **90% do mais rápido**.

A maioria dos sistemas passa o dia esperando o banco. A sua loja, o seu painel e o seu formulário não são um compilador.

## E os exploits e CVEs?

É o argumento mais forte contra o JavaScript, e é verdadeiro.

Em dezembro de 2025, o React teve a pior nota possível: a [CVE-2025-55182](https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components), **10 de 10**. Uma requisição bastava para rodar código no servidor, sem senha. Atingiu quem usava React Server Components; quem usava React só no navegador ficou de fora.

E 2026 foi o ano dos pacotes sequestrados. Só que não foi só no npm:

| Quando | Onde | O que aconteceu |
| --- | --- | --- |
| Março | Python | [LiteLLM e Telnyx](https://blog.pypi.org/posts/2026-04-02-incident-report-litellm-telnyx-supply-chain-attack/) publicados com ladrão de senhas |
| Março | JavaScript | Duas versões do [axios](https://github.com/axios/axios/issues/10604) comprometidas |
| Maio | JavaScript | [84 versões maliciosas](https://tanstack.com/blog/npm-supply-chain-compromise-postmortem) em 42 pacotes do TanStack, em seis minutos |
| Agosto | Rust | [arrayref e outros dois](https://blog.rust-lang.org/2026/08/20/supply-chain-attack-on-arrayref/) baixavam código malicioso durante o build |

O compilador do Rust evita erro de memória. Não evita que alguém roube a conta de quem publica o pacote. **O ataque não é contra a linguagem, é contra a confiança** que você tem na dependência.

O npm é o alvo preferido porque é o maior, e porque a gente instala pacote para tudo. Essa parte é culpa nossa, e tem conserto:

- **Espere um dia.** Os pacotes do TanStack foram descobertos em menos de meia hora; os do Rust saíram do ar em menos de duas. O [pnpm](https://pnpm.io/supply-chain-security) já espera 24 horas por padrão antes de instalar uma versão nova.
- **Não deixe pacote rodar script na instalação.** O pnpm também já bloqueia.
- **Atualize rápido quando sair uma CVE.** Esperar vale para novidade, não para correção.
- **Instale menos.** O pacote que você não tem não pode ser sequestrado.

Reescrever tudo em outra linguagem não está na lista. Você trocaria de fila, não de problema.

## Quando trocar

Troque quando você **mediu** o problema e a linguagem era a causa. Aprenda outra porque tem curiosidade, porque abre uma vaga ou porque é divertido. Eu mesmo gosto de [Zig e Lua](/pt-br/blog/rust-virou-negocio-zig-e-lua-mereciam-o-palco/).

Só não troque por vergonha.

Trocar porque o problema pede é engenharia. Trocar porque fizeram você se sentir menor é **marketing**.
