---
title: "O futuro do HTML nativo: menos componente, mais tag"
description: "Janela, menu, acordeão e lista personalizada já vêm no navegador. Onde os Web Components entram, as barreiras que encontrei e quando o framework continua valendo a pena."
publishedAt: 2026-12-22
locale: pt-br
translationKey: futuro-html-nativo
category: opiniao
tags: [HTML, Web Components, Web Development, WebPerf]
---

Durante anos, abrir uma janela na tela pedia uma biblioteca. Ela travava o foco, fechava com Esc, escurecia o fundo e ficava por cima de tudo.

Hoje isso é uma tag. Este botão abre uma janela sem uma linha de JavaScript:

<p><button type="button" class="btn btn-primary btn-sm" commandfor="exemplo" command="show-modal">Abrir janela</button></p>

<dialog id="exemplo" aria-labelledby="exemplo-titulo" style="margin: auto; padding: 1.5rem; max-width: 22rem; border: 1px solid; border-radius: 0.75rem">
  <p id="exemplo-titulo" style="margin: 0 0 1rem">Só HTML. Feche no botão ou com Esc.</p>
  <button type="button" class="btn btn-sm" commandfor="exemplo" command="close">Fechar</button>
</dialog>

```html
<button commandfor="exemplo" command="show-modal">Abrir janela</button>

<dialog id="exemplo">
  <p>Só HTML. Feche no botão ou com Esc.</p>
  <button commandfor="exemplo" command="close">Fechar</button>
</dialog>
```

O futuro do HTML nativo é esse: **o que era componente vira tag**.

## O que já dá para usar

| Antes, uma biblioteca | Agora, o navegador | Chrome, Firefox e Safari |
| --- | --- | --- |
| Janela modal | `<dialog>` | Desde 2022 |
| Acordeão que abre um por vez | `<details name="…">` | Desde 2024 |
| Menu e balão flutuante | `popover` | Desde 2025 |
| Botão que abre e fecha | `commandfor` e `command` | Desde dezembro de 2025 |

O ganho não é só de tamanho. Foco, teclado e leitor de tela passam a ser, em boa parte, trabalho do navegador. É justamente a parte que os componentes feitos às pressas costumam errar.

## O que está chegando

- **`<select>` com a sua cara.** Com `appearance: base-select`, a lista inteira aceita CSS. Funciona no Chrome e, desde setembro, no Safari 27. O Firefox ainda deixa atrás de uma opção de teste. Onde não funciona, aparece a lista comum, então já dá para usar.
- **Pedaços de página que chegam depois.** O `<template for>` deixa o servidor mandar um trecho atrasado, e o navegador o encaixa no lugar certo. É o que o React faz com Suspense, só que em HTML. [Já está no padrão](https://developer.chrome.com/docs/web-platform/declarative-partial-updates), mas por enquanto só o Chrome tem.

O segundo é o que mais me interessa. Ele mexe com o motivo de muita gente usar um framework.

## Onde entram os Web Components

O navegador nunca vai ter uma tag para tudo. Quando falta uma, você cria:

```html
<like-button>
  <button>Curtir <span>0</span></button>
</like-button>

<script type="module">
  class LikeButton extends HTMLElement {
    connectedCallback() {
      const button = this.querySelector('button');
      const total = this.querySelector('span');
      button.onclick = () => (total.textContent = Number(total.textContent) + 1);
    }
  }

  customElements.define('like-button', LikeButton);
</script>
```

Repare que o botão já está no HTML. Se o JavaScript demorar, ele aparece do mesmo jeito. O componente só acrescenta o comportamento.

Esse script tem **0,2 kB** com gzip. No [teste que fiz para escolher este site](/pt-br/blog/por-que-escolhi-astro-svelte-para-meu-site-pessoal/), a página com o mesmo botão baixava 15 kB com uma ilha Svelte e 138,7 kB no Next.js. A comparação não é justa com o Next.js, que traz muito mais do que um botão. Mas é esse o ponto: **para um botão, você não precisava do resto**.

## Por que demorou tanto

Os Web Components funcionam em todos os navegadores desde 2020 e nunca viraram o padrão do mercado. Tinham problemas de verdade, e eles estão caindo:

- **Só existiam depois do JavaScript.** O Shadow DOM declarativo resolveu: o servidor já manda o componente montado. Funciona em todos desde 2024.
- **Duas versões do mesmo componente brigavam pelo nome.** Os registros com escopo resolveram, e chegaram ao último navegador em outubro.
- **O Shadow DOM atrapalha a acessibilidade.** Um `<label>` de fora não enxerga o campo de dentro. A correção já está no Chrome, mas ainda em teste no Firefox e no Safari.

Um problema continua: **não há reatividade**. Quando o dado muda, quem atualiza a tela é você. Num botão, é uma linha. Num carrinho de compras, é a razão de existirem React, Vue e Svelte.

## As barreiras que estou encontrando

Estou testando essa ideia no [hypermarkup](/pt-br/portfolio/hypermarkup/), um projeto meu ainda experimental: o HTML que você escreve é o mesmo que vai para o ar, sem build no meio. Foi nele que encontrei duas barreiras. São coisas que vinham resolvidas e voltam para a sua mão.

**Segurança.** O React trata como texto tudo o que você coloca na tela. Se alguém escrever um `<script>` num comentário, ele aparece escrito, não roda. No HTML puro, um `innerHTML` descuidado abre essa porta:

```js
comment.innerHTML = text; // perigoso: o texto pode trazer código
comment.textContent = text; // seguro: é sempre texto
```

Quando o conteúdo precisa mesmo ter HTML, existe o `setHTML()`, que remove o que é perigoso. O Safari ainda não tem. Até lá, é biblioteca ou limpeza no servidor.

**Ambientes.** Desenvolvimento, homologação (*staging*) e produção usam endereços e chaves diferentes. Num projeto com build, uma variável de ambiente resolve: o valor entra no arquivo na hora de gerar. Sem build, ninguém faz essa troca.

No hypermarkup, isso ainda está em aberto. O caminho que me parece mais limpo é o HTML não saber onde está:

- **Endereços relativos.** `/api/cart` funciona nos três ambientes, desde que cada servidor encaminhe para a API certa.
- **Configuração fora da página.** Um `config.js` pequeno, diferente em cada ambiente, guarda o que muda.
- **Segredo nunca vai no HTML.** Nem no `config.js`. Tudo o que chega ao navegador é público, com ou sem build.

Dá mais trabalho no começo. Em troca, o arquivo testado em *staging* seria exatamente o que vai para produção. Quando eu fechar essa parte, conto aqui o que funcionou.

## Quando usar cada um

- **HTML nativo:** sempre a primeira tentativa. Janela, menu, acordeão, validação de formulário.
- **Web Component:** uma peça pequena que precisa funcionar em qualquer lugar, seja qual for o framework.
- **Framework:** telas com muito estado, em que uma mudança mexe em várias partes. Trabalho com Next.js e React e não vou trocar isso por HTML puro.

Os frameworks não vão acabar. Vão **encolher** para a parte que só eles fazem.

## A minha aposta

Mesmo com essas barreiras, continuo apostando no hypermarkup. Código de framework envelhece a cada versão maior. Uma página em HTML puro, não: a de dez anos atrás continua abrindo.

Antes de instalar o próximo componente, procure a tag. Talvez ela já exista.
