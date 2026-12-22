---
title: "Rust virou negócio. Zig e Lua mereciam o palco"
description: "O Rust está no topo de todo gráfico, e as empresas correm para dizer que usam. Essa corrida é menos sobre velocidade e mais sobre venda."
publishedAt: 2026-12-22
locale: pt-br
translationKey: rust-virou-negocio
category: opiniao
tags: [Rust, Zig, Lua, Benchmark]
---

Toda semana aparece um gráfico novo com o Rust lá no topo. E, logo atrás, uma empresa anunciando que reescreveu alguma coisa nele.

O Rust é uma boa linguagem. O que me incomoda é a **corrida**: ela deixou de ser técnica e virou uma briga de empresas.

## O gráfico que todo mundo compartilha

Em outubro, o criador do Ruby on Rails publicou um teste com o mesmo chat em várias linguagens, escrito por agentes de IA. O Rust atendia 36.260 requisições por segundo. O Go, 3.860. O Elixir, 722.

Parecia o fim da discussão, até olharem o código: o Rust tinha sido otimizado, e os outros não. Depois que a comunidade reescreveu a versão em Elixir, [ela passou o Rust em algumas tarefas](https://www.theregister.com/devops/2026/10/07/rails-originator-roasted-over-rust-boosterism/5301494).

O gráfico não media a linguagem. Media **quem recebeu atenção**.

## O que a troca entrega de verdade

O Bun era a maior vitrine do Zig. Em julho, anunciou que foi [reescrito em Rust](https://bun.com/blog/bun-in-rust): 535 mil linhas convertidas em 11 dias, com IA.

O ganho de velocidade? **De 2% a 5%.**

O motivo foi outro: acabar com erros de memória que travavam o programa. É um motivo honesto, e é nisso que o Rust é bom de verdade. Só que "travamos menos" não rende manchete. "Reescrito em Rust" rende.

## Por que tanto alvoroço?

Minha leitura: porque **vende**.

"Feito em Rust" virou selo. Sugere rápido, seguro e moderno antes de alguém abrir o programa, e um produto com esse selo se vende mais caro e mais depressa. Com a IA escrevendo o código, ficou rápido também de produzir.

Em volta disso cresceu um mercado de aplicativos e dependências. Medi um projeto com só duas dependências diretas: vieram **mais de 400 pacotes** e 828 MB no disco. O Rust está virando um grande *hub*, e todo mundo quer uma loja nele.

Não há nada de errado em vender. Errado é chamar propaganda de engenharia.

## Quem é a mantenedora do Rust?

São duas, e quase todo mundo confunde.

O **Projeto Rust** faz a linguagem. São [times de contribuidores](https://www.rust-lang.org/governance), e toda decisão grande passa por uma proposta pública, que qualquer pessoa pode comentar.

A **Rust Foundation** cuida do dinheiro e do apoio. É uma organização sem fins lucrativos, sustentada por empresas. No topo da [lista de membros](https://rustfoundation.org/members/) estão nove: Arm, AWS, Google, Huawei, Meta, Microsoft, NVIDIA, OpenAI e Solana Foundation. Três delas entraram de junho para cá.

Essa cadeira custa [325 mil dólares por ano](https://rustfoundation.org/get-involved/) e dá um lugar no conselho da fundação. Lá, as empresas dividem o voto meio a meio com o Projeto Rust.

Isso não quer dizer que elas mandam na linguagem: o conselho governa a fundação, não o compilador. E alguém precisa pagar a conta. Mas explica o tamanho do palco. Quando nove gigantes investem na mesma linguagem, **o alvoroço já vem pago**.

Todo palco também precisa de um vilão, e escolheram o JavaScript. Sobre isso escrevi à parte: [estão fazendo você acreditar que o JavaScript é pior](/pt-br/blog/estao-fazendo-voce-acreditar-que-o-javascript-e-pior/).

## Quem devia estar no palco

**Zig** cabe na cabeça. Não esconde alocação de memória, não esconde fluxo e conversa com C sem cerimônia. O terminal Ghostty e o banco de dados TigerBeetle são feitos nele. Ainda não chegou à versão 1.0, e isso é um risco real. Também é o que o deixa interessante: quase tudo está por fazer.

**Lua** é pequena, vive dentro de outros programas e quase ninguém percebe. Está no Redis, no Neovim, no Nginx com OpenResty, e é a base da linguagem do Roblox. E é **brasileira**: nasceu na PUC-Rio e continua lá.

Uma deixa você mexer em tudo por baixo. A outra deixa você mudar tudo por cima. O Zig é mantido por uma [fundação pequena](https://ziglang.org/zsf/), que vive de doações. A Lua, por [um time de universidade](https://www.lua.org/about.html). Juntas, dão uma exploração sem fim, sem selo e sem alvoroço.

## Antes de entrar na corrida

Pergunte o que você ganha além do anúncio. Se a resposta for segurança de memória, vá de Rust sem culpa.

Se for só o gráfico, [desconfie do gráfico](/pt-br/blog/nao-confie-em-benchmark-de-hello-world/). E dê uma tarde ao Zig ou à Lua. É de lá que costuma sair o que ninguém está vendendo ainda.
