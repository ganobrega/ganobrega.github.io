---
title: "Não confie em benchmark de Hello World"
description: "Coloquei Go, Rust, Node.js e Bun para responder Hello World. Depois dei trabalho de verdade para eles, e o pódio mudou."
publishedAt: 2026-12-22
locale: pt-br
translationKey: benchmark-hello-world
category: opiniao
tags: [Benchmark, Go, Rust, Node.js, Bun, Performance]
---

"84 mil requisições por segundo!" Respondendo o quê? *Hello World*.

Fiz esse teste com Go, Rust, Node.js e Bun. Depois pedi aos mesmos servidores duas coisas que um sistema faz de verdade: somar 2.000 pedidos em JSON e buscar dados em outro serviço. Em cada tarefa, 100% é o mais rápido:

<div class="race">
  <section>
    <h3>Hello World</h3>
    <p class="is-first"><span>Go</span><i style="--v: 100%"></i><b>100%</b></p>
    <p><span>Rust</span><i style="--v: 89%"></i><b>89%</b></p>
    <p><span>Bun</span><i style="--v: 38%"></i><b>38%</b></p>
    <p><span>Node.js</span><i style="--v: 31%"></i><b>31%</b></p>
  </section>
  <section>
    <h3>Somar 2.000 pedidos</h3>
    <p class="is-first"><span>Rust</span><i style="--v: 100%"></i><b>100%</b></p>
    <p><span>Go</span><i style="--v: 31%"></i><b>31%</b></p>
    <p><span>Bun</span><i style="--v: 29%"></i><b>29%</b></p>
    <p><span>Node.js</span><i style="--v: 15%"></i><b>15%</b></p>
  </section>
  <section>
    <h3>Buscar em outro serviço</h3>
    <p class="is-first"><span>Rust</span><i style="--v: 100%"></i><b>100%</b></p>
    <p><span>Go</span><i style="--v: 98%"></i><b>98%</b></p>
    <p><span>Bun</span><i style="--v: 97%"></i><b>97%</b></p>
    <p><span>Node.js</span><i style="--v: 91%"></i><b>91%</b></p>
  </section>
</div>

O Go ganhou o *Hello World*. Na soma, o Rust fez **três vezes** mais do que ele. Quem escolhesse pelo primeiro gráfico escolheria errado para o segundo.

E bastou uma espera de 20 ms, coisa de um banco de dados comum, para os quatro ficarem quase iguais.

## O que o Hello World mede

Ele mede a velocidade de **não fazer nada**. Não lê dados, não valida, não espera ninguém. Sobra só o custo de abrir e fechar uma requisição.

No seu sistema, esse custo é uma fração do tempo. O resto é banco, rede e a sua própria regra de negócio. Trocar de linguagem para ganhar meio milissegundo em uma resposta de 20 não muda nada para quem está esperando.

## Como fazer qualquer um ganhar

O Go usou vários núcleos do processador; o Node.js roda o JavaScript em um só. Quase ninguém conta isso.

Então limitei o Go a **um núcleo**. Mesmo código, mesma máquina, e ele foi de primeiro para último: de 84 mil para 24 mil requisições por segundo, contra 26 mil do Node.js e 32 mil do Bun. O Rust, com o mesmo limite, caiu de 75 mil para 37 mil.

Não mudei a linguagem. Mudei **uma linha de configuração**. Quem publica o gráfico escolhe essa linha.

## O que perguntar antes de acreditar

- O que o teste **faz** além de responder?
- **Onde** rodou, e com quantos núcleos?
- Quem publicou **ganha** alguma coisa com o resultado?

Vale para o meu teste também. Ele rodou no meu computador, e o seu sistema não é o meu. Já vi a ordem virar [só por mudar o lugar onde o código roda](/pt-br/blog/por-que-voce-nao-precisa-de-wasm-por-enquanto/).

O único benchmark que importa é o do **seu código**, com os **seus dados**, onde ele vai **rodar**.

<p class="note">Requisições por segundo, mediana de três rodadas em ordem sorteada, com 32 conexões simultâneas. Go 1.27, Rust 1.99, Node.js 26 e Bun 1.4, na configuração padrão e sem framework, com o gerador de carga na mesma máquina, de 16 threads. O Rust não tem servidor HTTP na biblioteca padrão, então usa `hyper`, `tokio` e `serde_json`. Na busca, o outro serviço espera 20 ms e devolve 50 pedidos; com 32 conexões, o teto é de 1.600 requisições por segundo para qualquer linguagem.</p>
