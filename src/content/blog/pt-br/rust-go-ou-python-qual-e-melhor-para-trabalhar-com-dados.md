---
title: "Rust, Go ou Python: qual é melhor para trabalhar com dados?"
description: "Python para explorar, Go para virar serviço, Rust quando errar custa caro. O que muda entre eles em planilhas, CSV, dependências e validação."
publishedAt: 2026-12-22
locale: pt-br
translationKey: rust-go-python-qual-e-melhor
category: analise
tags: [Rust, Go, Python, XLSX, CSV, Dados, Dependências]
---

Se a tarefa é abrir uma planilha, corrigir colunas e gerar outro arquivo, eu escolheria **Python**.

Se isso vai virar um serviço que recebe arquivos todos os dias, **Go**.

Se um dado errado pode atravessar o sistema e causar prejuízo, **Rust**.

Não existe a melhor nas três situações. Existe uma troca entre produtividade, dependências e garantias:

| | Python | Go | Rust |
| --- | --- | --- | --- |
| Planilha (XLSX) | a melhor para analisar | a melhor para gerar em um serviço | ótima para ler, limitada para editar |
| CSV | poucas linhas de código, mais memória | já vem na linguagem | rápido e tipado |
| Dependências | fáceis de instalar, difíceis de manter | poucas | previsíveis, mas numerosas |
| Build | quase não há | rápido | lento |
| Erro de tipo | aparece rodando | parte na compilação | quase todo na compilação |

## Planilhas e CSV

**Python** chega primeiro ao resultado. Com `pandas`, ler, cruzar e agrupar são três linhas. O limite é a memória: um arquivo grande precisa ser lido em blocos ou ir para outra ferramenta, como o Polars.

**Go** lê CSV linha a linha com a biblioteca padrão, então o consumo de memória é previsível. Para XLSX, o [Excelize](https://xuri.me/excelize/) lê e escreve fórmulas, estilos e gráficos. Dá mais código que o pandas e menos trabalho para colocar no ar.

**Rust** leva cada linha do [CSV](https://docs.rs/csv/latest/csv/) direto para uma `struct` tipada, e o [calamine](https://docs.rs/calamine/latest/calamine/) lê quase todo formato de Excel. Para editar uma planilha preservando o visual, as opções são mais fracas.

## Medindo a mesma tarefa

Escrevi o mesmo programa nas três: ler um arquivo de pedidos, separar os pagos e somar o total por cliente. Quanto menor a barra, melhor.

**CSV com 1 milhão de linhas, em segundos**

<ul class="bars">
  <li style="--size: 27.9%">
    <span class="bar-label">Go <small>encoding/csv</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">0,19 s</span>
  </li>
  <li style="--size: 30.9%">
    <span class="bar-label">Rust <small>csv + Serde</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">0,21 s</span>
  </li>
  <li style="--size: 100.0%">
    <span class="bar-label">Python <small>pandas</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">0,68 s</span>
  </li>
</ul>

**XLSX com 100 mil linhas, em segundos**

<ul class="bars">
  <li style="--size: 3.8%">
    <span class="bar-label">Rust <small>calamine</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">0,22 s</span>
  </li>
  <li style="--size: 18.9%">
    <span class="bar-label">Python <small>pandas + calamine</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">1,11 s</span>
  </li>
  <li style="--size: 19.5%">
    <span class="bar-label">Go <small>Excelize</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">1,14 s</span>
  </li>
  <li style="--size: 100.0%">
    <span class="bar-label">Python <small>pandas + openpyxl, o padrão</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">5,86 s</span>
  </li>
</ul>

**Memória no pico, lendo o CSV**

<ul class="bars">
  <li style="--size: 2.6%">
    <span class="bar-label">Rust</span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">5 MB</span>
  </li>
  <li style="--size: 8.2%">
    <span class="bar-label">Go</span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">16 MB</span>
  </li>
  <li style="--size: 100.0%">
    <span class="bar-label">Python</span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">195 MB</span>
  </li>
</ul>

No CSV, Go e Rust empatam na prática, e o Python perde por meio segundo. Numa tarefa que você roda uma vez, isso não paga nem o tempo de escrever o código.

Na planilha, a **biblioteca** pesou mais que a linguagem: trocar uma opção no pandas deixou o Python cinco vezes mais rápido, do lado do Go.

A diferença que não some é a **memória**. O pandas carrega o arquivo inteiro; Go e Rust passam linha a linha.

## Onde o projeto começa a custar

Em **Python**, instalar é fácil e reproduzir é difícil. Sem um arquivo de *lock*, "funciona na minha máquina" aparece cedo.

Em **Go**, CSV, JSON, HTTP e testes já vêm prontos. O resultado é um binário que roda sem instalar nada no servidor.

Em **Rust**, o `Cargo.lock` fixa tudo, mas o preço aparece no build e no disco: um projeto simples pode acabar pesando **de 2 a 12 GB** facilmente. Quase tudo fica na pasta `target`. O `cargo clean` devolve o espaço, e o build seguinte recomeça do zero.

## Quem avisa quando o dado está errado

Em **Python**, uma coluna pode sumir ou trocar de tipo, e você só descobre rodando. `pydantic` e `pandera` resolvem, desde que a equipe decida usar.

Em **Go**, a `struct` deixa o formato claro, mas um campo que não veio vira zero ou texto vazio sem avisar. As regras são por sua conta.

Em **Rust**, o que pode faltar é `Option` e o que pode falhar é `Result`. O compilador obriga você a tratar os dois.

Nenhum deles sabe se a nota fiscal fecha ou se o cliente existe. Isso continua sendo **regra e teste**, em qualquer linguagem.

## Qual eu escolheria?

Se ainda não conheço o problema, começo com **Python**. Quando o formato estabiliza e a rotina vira infraestrutura, avalio **Go**, que é o melhor equilíbrio dos três. **Rust** desde o início, só quando desempenho, memória ou garantia de tipo já são requisitos, não desejos.

**A melhor linguagem não é a que processa a primeira planilha mais rápido. É a que torna a centésima mudança previsível.**

<p class="note">Mediana de cinco rodadas em ordem sorteada, no meu computador com Windows, contando o tempo de abrir o programa. CSV de 43 MB e XLSX de 3 MB, com cinco colunas. Python 3.12 com pandas 3.1, Go 1.27 com Excelize 2.11 e Rust 1.99 com calamine 0.40. No XLSX, o calamine em Rust carrega a planilha inteira.</p>
