---
title: "Não confie em benchmark de Hello World"
description: "Coloquei Go, Rust, C#, Node.js, Bun e Python para responder Hello World. Depois dei trabalho de verdade para eles, e o pódio mudou."
publishedAt: 2026-12-22
locale: pt-br
translationKey: benchmark-hello-world
category: opiniao
tags: [Benchmark, Go, Rust, "C#", Node.js, Bun, Python, Performance]
---

"90 mil requisições por segundo!" Respondendo o quê? *Hello World*.

Fiz esse teste com Go, Rust, C#, Node.js, Bun e Python. Depois pedi aos mesmos servidores duas coisas que um sistema faz de verdade: somar 2.000 pedidos em JSON e buscar dados em outro serviço. Em cada tarefa, 100% é o mais rápido:

<div class="race">
  <section>
    <h3>Hello World</h3>
    <p class="is-first"><span>C#</span><i style="--v: 100%"></i><b>100%</b></p>
    <p><span>Go</span><i style="--v: 94%"></i><b>94%</b></p>
    <p><span>Rust</span><i style="--v: 88%"></i><b>88%</b></p>
    <p><span>Bun</span><i style="--v: 55%"></i><b>55%</b></p>
    <p><span>Node.js</span><i style="--v: 49%"></i><b>49%</b></p>
    <p><span>Python</span><i style="--v: 15%"></i><b>15%</b></p>
  </section>
  <section>
    <h3>Somar 2.000 pedidos</h3>
    <p class="is-first"><span>Rust</span><i style="--v: 100%"></i><b>100%</b></p>
    <p><span>C#</span><i style="--v: 50%"></i><b>50%</b></p>
    <p><span>Bun</span><i style="--v: 34%"></i><b>34%</b></p>
    <p><span>Go</span><i style="--v: 33%"></i><b>33%</b></p>
    <p><span>Node.js</span><i style="--v: 18%"></i><b>18%</b></p>
    <p><span>Python</span><i style="--v: 6%"></i><b>6%</b></p>
  </section>
  <section>
    <h3>Buscar em outro serviço</h3>
    <p class="is-first"><span>Rust</span><i style="--v: 100%"></i><b>100%</b></p>
    <p><span>C#</span><i style="--v: 100%"></i><b>100%</b></p>
    <p><span>Bun</span><i style="--v: 99%"></i><b>99%</b></p>
    <p><span>Go</span><i style="--v: 99%"></i><b>99%</b></p>
    <p><span>Python</span><i style="--v: 96%"></i><b>96%</b></p>
    <p><span>Node.js</span><i style="--v: 94%"></i><b>94%</b></p>
  </section>
</div>

O C# ganhou o *Hello World*, colado no Go e no Rust: repeti o teste, e a ordem dos três mudou. Na soma não houve empate: o Rust fez o **dobro** do C# e **três vezes** mais do que o Go. Quem escolhesse pelo primeiro gráfico escolheria errado para o segundo.

E bastou uma espera de 20 ms, coisa de um banco de dados comum, para os seis ficarem quase iguais. Até o Python, que na soma fez só 6% do Rust, chegou a **96%**.

## O que o Hello World mede

Ele mede a velocidade de **não fazer nada**. Não lê dados, não valida, não espera ninguém. Sobra só o custo de abrir e fechar uma requisição.

No seu sistema, esse custo é uma fração do tempo. O resto é banco, rede e a sua própria regra de negócio. Trocar de linguagem para ganhar meio milissegundo em uma resposta de 20 não muda nada para quem está esperando.

## Como fazer qualquer um ganhar

Go, Rust e C# usaram vários núcleos do processador. O Node.js roda o JavaScript em um só, e o Python, neste teste, também. Quase ninguém conta isso.

Então limitei o Go a **um núcleo**. Mesmo código, mesma máquina, e ele caiu de 84 mil para 41 mil requisições por segundo: ficou atrás do Node.js, com 44 mil, e do Bun, com 49 mil. Com o mesmo limite, o C# caiu de 90 mil para 46 mil, e o Rust, de 79 mil para 51 mil.

Não mudei a linguagem. Mudei **uma linha de configuração**. Quem publica o gráfico escolhe essa linha.

Tem também o relógio. O C# termina de se otimizar enquanto roda: nos primeiros segundos, fazia 2.400 somas por segundo; aquecido, passou de 7 mil. Na minha primeira medição, curta demais, ele perdeu até do Node.js. O erro era **meu**, não dele.

## O que perguntar antes de acreditar

- O que o teste **faz** além de responder?
- **Onde** rodou, e com quantos núcleos?
- Esperou o programa **aquecer**?
- Quem publicou **ganha** alguma coisa com o resultado?

A última pergunta explica muito gráfico por aí. O caso do Rust eu conto em [Rust virou negócio](/pt-br/blog/rust-virou-negocio-zig-e-lua-mereciam-o-palco/).

Vale para o meu teste também. Ele rodou no meu computador, e o seu sistema não é o meu. Já vi a ordem virar [só por mudar o lugar onde o código roda](/pt-br/blog/por-que-voce-nao-precisa-de-wasm-por-enquanto/).

O único benchmark que importa é o do **seu código**, com os **seus dados**, onde ele vai **rodar**.

<p class="note">Requisições por segundo, mediana de três rodadas em ordem sorteada, com 32 conexões simultâneas e aquecimento de 3 segundos no Hello World, 7 na soma e 1 na busca. Go 1.27, Rust 1.99, .NET 10, Node.js 26, Bun 1.4 e Python 3.12, no Windows, na configuração padrão, com o gerador de carga na mesma máquina, de 16 threads. O Rust usa <code>hyper</code>, <code>tokio</code> e <code>serde_json</code>; o C#, ASP.NET Core; o Python, Uvicorn com <code>httptools</code>, em um processo, e <code>aiohttp</code> na busca. Os outros usam só o que já vem com eles. Na busca, o outro serviço espera 20 ms e devolve 50 pedidos; com 32 conexões, o teto é de 1.600 requisições por segundo para qualquer linguagem.</p>
