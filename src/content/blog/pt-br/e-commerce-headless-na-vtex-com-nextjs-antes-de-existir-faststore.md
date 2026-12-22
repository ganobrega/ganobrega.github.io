---
title: "E-commerce headless na VTEX com Next.js, antes de existir FastStore"
description: "Como trocamos o CMS Legado da VTEX por um front-end em Next.js, sem SDK nem FastStore, e o que aprendi resolvendo login, performance e mobile no caminho."
publishedAt: 2026-12-21
locale: pt-br
translationKey: case-suvinil
case: enext
tags: [VTEX, Next.js, Headless, E-commerce]
---

Hoje falar em loja headless na VTEX é quase padrão: existe a FastStore, existem SDKs, existem exemplos. Quando começamos o e-commerce da **Suvinil**, entre 2019 e 2021, não existia nada disso. Este é o relato de como foi construir um front-end em **Next.js** sobre a VTEX quando quase ninguém fazia, e do que eu levaria desse projeto para qualquer outro.

## Contexto

A loja rodava no **CMS Legado da VTEX**, o modelo antigo de templates, controles e placeholders. Ele funciona, mas cobra o preço em flexibilidade, performance e experiência de desenvolvimento: cada evolução de interface vira uma briga com o template.

O projeto era uma cooperação entre a **Enext**, onde eu trabalhava, e a **ioasys**. Fiquei à frente do desenvolvimento do front-end headless e da coordenação técnica do time: definir os padrões de desenvolvimento, manter todo mundo alinhado a eles e, quando precisava, madrugar para a entrega sair. Como a abordagem era nova para quase todo mundo, parte do trabalho era levar o conhecimento de VTEX e Next.js para o time.

## A decisão: Next.js, numa época de desconfiança

Na época, muita gente ainda olhava o Next.js com receio: "é novo demais", "não tem caso de e-commerce grande". Eu acompanhava a comunidade de perto e sabia que grandes marcas já estavam rodando produção com ele.

Em vez de defender a ideia em slide, **montei uma prova de conceito funcionando** e mostrei para o time. Ela respondia quase todas as dúvidas. Faltava uma: o **login**. Quando resolvi isso (conto abaixo), apresentei para as lideranças e arquitetos, e a decisão foi tomada: o front-end seria **Next.js + Tailwind CSS**, conversando com a VTEX por API.

## Arquitetura: tudo na mão

Não existia SDK para front-end headless na VTEX, e a **FastStore**, que depois popularizou lojas headless no formato JAMstack, ainda não tinha surgido. Na prática:

- **Mapeamos as APIs da VTEX manualmente**, direto da documentação: catálogo, busca, carrinho, sessão.
- **O Next.js cuidava da renderização** das páginas e servia de camada entre o navegador e a VTEX.
- **Os padrões de código e de componentes** foram definidos pelo próprio time, porque não havia uma referência pronta para seguir.

## O problema mais difícil: login

O ponto que mais demorou para resolver foi a autenticação. O login da VTEX depende de cookies ligados ao domínio da loja. Com um front-end separado, e principalmente no ambiente de desenvolvimento, esses cookies simplesmente não chegavam aonde precisavam.

A solução foi colocar uma **camada intermediária no próprio servidor do Next.js**, para que o navegador enxergasse a loja e a VTEX como um único domínio, inclusive no ambiente de desenvolvimento. Com isso, a sessão passou a funcionar como numa loja tradicional.

Foi essa peça que destravou a aprovação do projeto. Sem login confiável, não existe e-commerce.

## O seletor de cores

Outra parte que me orgulha é o **seletor de cores de tinta**, um componente complexo, com muitas combinações e filtros, que continua no site até hoje. A preocupação era manter a interação rápida mesmo com muitos dados. Usamos **lodash** e uma estratégia de *deep map* para estruturar e percorrer as cores de forma eficiente, e o componente ficou bem performático para a época.

## Mobile de verdade, não só responsivo

Antes da Enext, trabalhei na **Viewit** com sites **m.** (o famoso "m-ponto"): fazíamos um *crawler* em tempo real da página Desktop e montávamos uma versão acelerada só para Mobile. A lição que ficou: o celular merece uma página pensada para ele, não a versão Desktop espremida.

Levei essa ideia para a Suvinil. Em vez de entregar o mesmo código para todo mundo e esconder partes com CSS, o servidor **identifica o dispositivo e entrega uma experiência otimizada para Mobile**, e responsiva para Desktop. Depois transformei a técnica num exemplo aberto, o [nextjs-mobile-first](https://github.com/ganobrega/nextjs-mobile-first), e escrevi sobre ela neste blog: [Renderização Otimizada para Mobile e Responsiva para Desktop no NextJS](/pt-br/blog/renderizacao-otimizada-para-mobile-e-responsiva-para-desktop-no-nextjs-9-4/).

## Resultado

O site foi ao ar com o novo front-end e **segue rodando em Next.js até hoje**, com um time com muito mais autonomia para evoluir a interface sem depender do CMS Legado.

Mais que isso, o projeto provou uma tese numa época em que ela ainda era polêmica: **dava para fazer e-commerce headless sério sobre a VTEX com Next.js**. Pouco tempo depois, o próprio ecossistema VTEX seguiu esse caminho.

## O que eu levo desse projeto

- **Mostrar funcionando vence qualquer argumento.** A prova de conceito convenceu mais do que qualquer apresentação.
- **O risco está nos detalhes "chatos".** Login e cookies quase derrubaram a ideia; a renderização foi a parte fácil.
- **Mobile merece uma página pensada para ele**, não só media queries.
- **Liderar também é ensinar.** Boa parte do sucesso foi alinhar padrões e levar o time junto.

---

*Este case faz parte do meu [portfólio](/pt-br/portfolio/).*
