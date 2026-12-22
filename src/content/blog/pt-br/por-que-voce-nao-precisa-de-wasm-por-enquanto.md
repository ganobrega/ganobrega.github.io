---
title: "Por que você não precisa de WASM, por enquanto"
description: "Escrevi o mesmo Worker em JavaScript, Rust e Go. O que decidiu não foi a linguagem, foi o lugar onde ela roda."
publishedAt: 2026-12-22
locale: pt-br
translationKey: rust-vs-go-wasm-cloudflare
category: analise
tags: [Rust, Go, JavaScript, WebAssembly, Cloudflare, Workers]
---

Todo mundo já pensou nisso: "e se eu reescrever em Rust?".

Então escrevi o mesmo Worker da Cloudflare em JavaScript, Rust e Go. Ele recebe 2.000 pedidos em JSON, soma e responde. Aqui estão 40 requisições de cada um, cinco vezes mais devagar que o real. Cada ponto é uma delas:

<div class="bench" data-max="52" data-unit="ms" data-pace="5">
  <div class="bench-lane" data-samples="4.19 3.86 4.4 3.84 4.1 3.87 4.15 3.81 4.05 4.16 4.09 4.16 3.83 4.23 3.88 4.11 4.04 4.07 4 4.08 21.45 3.97 4.09 4.08 4.2 4.01 4.24 4.14 4.42 3.84 4.36 3.96 4.18 4.23 4.07 4.25 4.13 4.41 4.05 4.84">
    <span class="bench-label">Go <small>nativo</small></span>
    <span class="bench-track" aria-hidden="true"><span class="bench-median" style="--at: 7.9%"></span></span>
    <span class="bench-value">4,1 ms <small>3,8 a 21,5</small></span>
  </div>
  <div class="bench-lane" data-samples="5.32 5.83 5.44 5.06 5.2 5.58 5.36 5.37 6.18 7.72 5.5 5.22 5.35 5.28 5.3 5.92 5.74 5.39 5.74 4.98 5.16 5.16 5.41 6.04 5.32 5.18 5.21 5.07 5.52 5.46 5.32 5.13 5.32 5.39 5.18 5.76 5.17 5.15 5.36 7.9">
    <span class="bench-label">Rust <small>WASM</small></span>
    <span class="bench-track" aria-hidden="true"><span class="bench-median" style="--at: 10.3%"></span></span>
    <span class="bench-value">5,4 ms <small>5,0 a 7,9</small></span>
  </div>
  <div class="bench-lane" data-samples="5.4 5.81 6.25 5.44 5.49 5.84 5.61 5.27 6.54 6.16 5.32 5.43 5.47 5.3 6.13 5.6 6.22 5.86 5.77 5.75 5.49 5.31 5.62 5.6 6.27 5.53 5.56 7.42 6.29 5.81 5.46 5.42 5.63 7.49 6.51 6.43 6.85 5.56 5.94 5.56">
    <span class="bench-label">JavaScript <small>no Worker</small></span>
    <span class="bench-track" aria-hidden="true"><span class="bench-median" style="--at: 10.8%"></span></span>
    <span class="bench-value">5,6 ms <small>5,3 a 7,5</small></span>
  </div>
  <div class="bench-lane is-current" data-samples="41.71 43.32 41.22 41.54 40.41 39.52 39.25 42.01 39.2 41.97 38.81 37.69 42.46 38.17 38.99 41.64 40.73 38.21 38.28 41.03 39.88 39.9 37.69 38.32 41.8 37.36 38.44 41.44 41.02 38.63 49.53 43.86 44.42 43.33 44.34 41.11 38.3 39.58 42.77 40.14">
    <span class="bench-label">Go <small>WASM</small></span>
    <span class="bench-track" aria-hidden="true"><span class="bench-median" style="--at: 78.3%"></span></span>
    <span class="bench-value">40,7 ms <small>37,4 a 49,5</small></span>
  </div>
</div>

Ninguém repete o mesmo tempo duas vezes. Mesmo assim, dá para ver: o Rust empatou com o JavaScript. E o Go aparece duas vezes, junto dos outros e lá no fim, com **o mesmo código**.

Em desenvolvimento, o Go parece o mais rápido de todos. Na prática, dentro do Worker, ele só dá mais voltas para chegar ao mesmo lugar.

## O que querem esconder de você

Quando alguém diz que uma linguagem é mais rápida que outra, pergunte **onde** ela foi testada. Quase sempre foi no computador de quem escreveu, em modo de desenvolvimento.

Rodar em um ambiente local, ou em uma VPS, não garante um teste justo. Ali a linguagem tem a máquina só para ela, sem a plataforma, a rede e os limites que vai encontrar em produção.

O meu teste também não escapa: rodou no meu computador. A diferença é que três dos quatro passaram pelo runtime da Cloudflare, e foi só aí que o Go mudou de lugar no gráfico.

**Teste onde o código vai rodar.** O resto é propaganda.

## Por que não usar Rust ou Go como WASM?

Porque o JavaScript já está em casa. Quando ele lê um JSON, quem trabalha é o código nativo do motor. O WASM chega de fora, passa por uma camada de JavaScript para falar com a plataforma e, no fim, disputa com algo que já era rápido.

Com o Go é pior: a ponte que o leva para o Worker liga o runtime inteiro de novo a cada requisição.

## Para que serve o WASM, então?

Para levar ao navegador o que já existe em outra linguagem. O Figma, o Photoshop, o SQLite: anos de código em C e C++ que ninguém vai reescrever em JavaScript.

**WASM não é um JavaScript mais rápido.** É uma porta para o que já está pronto.

## E quando usar cada um?

**JavaScript**, quase sempre. Receber, consultar, responder: não precisa de mais nada.

**Rust**, quando ele traz algo que você não tem: uma biblioteca pronta, ou o mesmo código rodando no servidor e no navegador.

**Go**, quando ele puder ser Go: um processo vivo, com threads e memória, em um container ou em [um servidor seu](/pt-br/blog/edge-ou-vps-quando-usar-cloudflare-vultr-ou-contabo/).

Escolha pelo lugar onde o código vai rodar, não pela fama da linguagem.

<p class="note">O traço e o número maior são a mediana; embaixo, a menor e a maior medição. Requisições em sequência, depois de 20 de aquecimento, no meu computador. O Go nativo roda fora do runtime da Cloudflare, que sozinho acrescenta de 2 a 3 ms aos outros três.</p>
