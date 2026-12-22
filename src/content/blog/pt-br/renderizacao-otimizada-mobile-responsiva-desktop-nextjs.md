---
title: "Renderização Otimizada para Mobile e Responsiva para Desktop no NextJS"
description: "Como entregar uma página otimizada para Mobile e responsiva para Desktop em um projeto NextJS com SSR."
publishedAt: 2020-10-10
updatedAt: 2021-12-16
locale: pt-br
translationKey: nextjs-mobile-first
category: tutorial
outdated: "Este artigo foi escrito em 2020, para o Next.js da época. Hoje o Next.js trabalha com App Router e Server Components, e o código daqui não é mais o caminho recomendado. A ideia de entregar uma página pensada para o celular continua valendo."
tags: [Next.js, React, SEO, Mobile First, Optimization]
---

O NextJS é um excelente framework de SSR, mas o único ponto fraco nele está em entregar uma página otimizada para Mobile e Desktop fácilmente controlando estados ou usando frameworks. O SEO para um site significa conversão e performance e a performance do seu site só será boa com algumas práticas do Google.

## Testes e Pesquisas

Primeiro tentei utilizar um hook para detectar a largura da tela com o `react-responsive` que tem suporte ao SSR, mas quando o NextJS faz a montagem da página no servidor o framework não consegue identificar se o usuário está vindo de um **mobile** ou **desktop** e nem mesmo a largura da tela. Assim ele entrega o código do Desktop e Mobile para qualquer um tipo de acesso, independente da largura da tela, já que o servidor não tem acesso a `window`.

É possível ver o cenário que eu estava tentando montar nesse commit:

> **[Initial commit · ganobrega/nextjs-mobile-first@eacb7b0](https://github.com/ganobrega/nextjs-mobile-first/commit/eacb7b08630923b096365e74df7c446ffe9eea9e)**

## Solucionando o Problema

Depois de vários testes com frameworks, e código 🔥, consegui chegar à configuração ideal para este cenário.

Caso o usuário seja identificado como Desktop, o Responsivo e o Mobile serão renderizados de acordo com a largura da tela. Já, se o usuario for identificado como Mobile, não irá trazer o Responsivo do Desktop, mantendo o mesmo estilo e componentes Mobile para todas as larguras de tela.

![Demonstração da renderização Mobile e Desktop](/blog/nextjs-mobile-first/demo.gif)

Decidi então montar um projeto bem simples, documentado e com uma demo online para esse problema que eu não encontrava muitas soluções na internet.

> **[ganobrega/nextjs-mobile-first](https://github.com/ganobrega/nextjs-mobile-first)** — This example shows how to do a optimized mobile website and a responsive desktop website on NextJS.

Dá uma passadinha lá, favorita e faz um clone. Contribuições são bem-vindas!

Abraços até mais!
