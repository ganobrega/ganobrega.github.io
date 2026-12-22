---
title: "Um checkout VTEX moderno em dois arquivos, com Preact, Vite e Tailwind"
description: "Como desenvolver um checkout VTEX com componentes, build moderno e CSS utilitário, entregando só o checkout6-custom.js e o checkout6-custom.css que a plataforma espera."
publishedAt: 2026-12-21
locale: pt-br
translationKey: case-sams-club-checkout
case: grupo-carrefour
tags: [Checkout, VTEX, Preact, Vite, Tailwind CSS]
---

O checkout é a parte mais sensível de um e-commerce: é ali que a venda acontece ou se perde. Neste case, conto a solução que usamos no redesign do novo checkout web do **Sam’s Club**: desenvolver com ferramentas modernas e, mesmo assim, entregar à VTEX só os dois arquivos que ela aceita.

## A restrição: dois arquivos

O checkout da VTEX não é uma página que a loja reescreve do zero. Ele é da plataforma, e a personalização entra por dois arquivos que a VTEX carrega nele: o `checkout6-custom.js` e o `checkout6-custom.css`.

Escrever tudo direto nesses arquivos, à mão, funciona para ajustes pequenos. Para um redesign inteiro, vira um arquivo enorme, difícil de organizar, testar e manter. A pergunta era: como ter componentes, build e CSS organizado sem sair desse formato?

## A solução: um projeto moderno com uma saída fixa

A ideia foi tratar o checkout como uma pequena aplicação, com o próprio projeto e as próprias ferramentas, cujo build gera exatamente os dois arquivos que a VTEX espera.

- **Vite** fazia o build em modo biblioteca, com nomes de saída fixos: `checkout6-custom.js` e `checkout6-custom.css`.
- **Preact** cuidava da interface. Com a mesma forma de escrever componentes do React e um runtime de poucos kB, ele pesa pouco num arquivo carregado em toda visita ao checkout.
- **Tailwind CSS** gerava os estilos, e o build deixava no CSS final só as classes usadas de fato.

Com o Vite atual, a base de uma configuração assim fica parecida com esta:

```js
// vite.config.js
import { defineConfig } from 'vite';
import preact from '@preact/preset-vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [preact(), tailwindcss()],
  build: {
    lib: {
      entry: 'src/main.jsx',
      name: 'CheckoutCustom',
      formats: ['iife'],
      fileName: () => 'checkout6-custom.js',
      cssFileName: 'checkout6-custom',
    },
  },
});
```

O formato `iife` gera um script comum, que roda direto na página sem precisar de módulos. É o que a VTEX faz com o arquivo: carrega e executa.

## Os desafios

### Conviver com o Checkout.js, feito em Knockout.js

O checkout da VTEX já tem a própria aplicação rodando: o **Checkout.js**, construído em **Knockout.js**. É ele que controla o carrinho, a entrega, o pagamento e a finalização.

Na prática, o nosso checkout virou **uma tela por cima do checkout nativo**. Com CSS e JavaScript, escondemos as partes nativas e renderizamos as nossas no lugar. Por baixo, o Checkout.js continua rodando, e a nova interface conversa com ele:

- os componentes em Preact **leem** o **orderForm**, o objeto da VTEX com tudo o que está no pedido, e se atualizam quando ele muda;
- as ações do usuário passam pelas **APIs do próprio checkout**, em vez de recriar as regras;
- as regras de preço, frete e pagamento continuam sendo as da plataforma.

**Pontos positivos**

- **Manutenção de UX muito melhor.** A experiência fica toda no nosso código, em componentes, e evoluir a interface não depende do layout da VTEX.
- **As regras continuam na plataforma.** Preço, promoções, frete e validações seguem no Checkout.js, sem reimplementar nada.
- **A entrega continua simples.** Para a VTEX, ainda são os dois arquivos de sempre.

**Pontos negativos**

- **Dependência do HTML nativo.** Esconder as partes nativas exige conhecer a estrutura delas. Se a VTEX muda o checkout, algo pode reaparecer ou deixar de funcionar.
- **Duas aplicações na mesma página.** O Knockout e o Preact precisam ficar sincronizados, e todo estado novo do checkout, como erros, avisos e modais, precisa de tratamento na camada nova.
- **Peso a mais.** O checkout nativo continua carregando por baixo, mesmo escondido.

### A tela de pagamento: a parte da “mágica”

O pagamento foi a parte mais delicada. Até a escolha do método, a nossa interface conversava com a API do Checkout.js como no resto do fluxo. Mas, na hora de efetivamente pagar, não refizemos o formulário: **movemos a div nativa da VTEX** para dentro da nossa tela.

Para quem compra, parece que tudo faz parte da interface nova, como se fosse mágica. Por trás, quem coleta os dados e finaliza o pagamento continua sendo o componente nativo da VTEX, com as validações e a segurança dele. Reimplementar essa etapa traria risco sem trazer ganho para a experiência.

### Venda multi-seller

No mesmo carrinho podem existir itens de **origens diferentes**. Um exemplo: o estoque de **eletrodomésticos** vem do **centro de distribuição (CD)**, e não do estoque da loja, como os demais produtos.

Para a VTEX, isso é uma venda **multi-seller**: cada item tem um vendedor e uma origem, com as próprias opções e prazos de entrega. Para quem compra, tem de ser um pedido só. O checkout precisava:

- mostrar com clareza o que sai de cada origem e quando chega;
- apresentar as opções de entrega de cada parte do pedido sem confundir;
- manter os totais e o resumo coerentes, mesmo com o pedido dividido por trás.


## Por que funciona

- **Para quem desenvolve,** é um projeto front-end como qualquer outro: componentes, recarga rápida e CSS utilitário.
- **Para a plataforma,** nada muda: ela recebe os mesmos dois arquivos de sempre, no lugar de sempre.
- **Para quem compra,** o peso extra fica pequeno, porque o Preact e o Tailwind deixam pouco código no resultado final.

## O que eu levaria para outros projetos

Quando a plataforma impõe um formato, dá para respeitar o formato na *saída* sem aceitar as limitações dele no *desenvolvimento*. O mesmo raciocínio vale para qualquer lugar que só aceita um script e uma folha de estilos: widgets, extensões e páginas de terceiros.
