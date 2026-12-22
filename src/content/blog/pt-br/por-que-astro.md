---
title: "Por que escolhi Astro para este site"
description: "Hugo, Jekyll, Eleventy, React, Vue, SvelteKit, Next.js ou Astro? A comparação que fiz antes de montar este portfólio, com o JavaScript que cada um manda para o navegador e os custos que quase ninguém coloca na conta."
publishedAt: 2026-12-21
locale: pt-br
translationKey: choosing-astro
category: analise
tags: [Astro, Svelte, Next.js, SSG, WebPerf]
---

Trabalho com **Next.js** e **React** no dia a dia, mas este site é feito com **Astro**, e o pouco que é interativo usa **Svelte**. O motivo: o site é quase todo conteúdo, em três idiomas, com algumas partes interativas (o filtro de projetos, o tema e o chat ⚡) e hospedado no GitHub Pages, onde não existe servidor.

## Comparando com outras opções

<div class="table-wrap">

| Opção | Precisa de build? | Precisa de Node.js? | Layout compartilhado | HTML completo para buscadores | Partes interativas |
| --- | --- | --- | --- | --- | --- |
| Jekyll | Sim (o GitHub Pages roda sozinho) | Não, pede Ruby | Sim, montado no build | Sim | Scripts à parte |
| Hugo | Sim | Não, é um binário | Sim, montado no build | Sim | Scripts à parte |
| Eleventy | Sim | Sim | Sim, montado no build | Sim | Integração manual |
| **Astro (este site)** | Sim | Sim | Sim, com componentes | Sim | Ilhas de qualquer framework |
| React, Vue, Svelte (SPA) | Sim | Sim | Sim, com componentes | Não | O site inteiro |
| Next.js, Nuxt, SvelteKit | Sim | Sim | Sim, com componentes | Sim | O site inteiro hidrata |

</div>

## Quanto JavaScript o navegador baixa

Tamanho com gzip, sem contar o código de cada site. Quanto menor a barra, melhor.

<ul class="bars">
  <li style="--size: 0%">
    <span class="bar-label">Jekyll, Hugo, Eleventy, Astro <small>por padrão</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">0 kB</span>
  </li>
  <li style="--size: 37.2%">
    <span class="bar-label">Svelte 5.63 <small>runtime, como usado aqui</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">18,1 kB</span>
  </li>
  <li style="--size: 37.4%">
    <span class="bar-label">htmx 2.0.11 <small>0 dependências</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">18,2 kB</span>
  </li>
  <li style="--size: 39.2%">
    <span class="bar-label">Alpine.js 3.17.6 <small>1 dependência</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">19,1 kB</span>
  </li>
  <li class="is-current" style="--size: 91.4%">
    <span class="bar-label">Este site <small>Astro + 4 ilhas Svelte</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">44,5 kB</span>
  </li>
  <li style="--size: 93%">
    <span class="bar-label">React + ReactDOM 18.3.1 <small>2 dependências</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">45,3 kB</span>
  </li>
  <li style="--size: 100%">
    <span class="bar-label">Vue 3.5.47 <small>5 dependências</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">48,7 kB</span>
  </li>
</ul>

<p class="note">htmx, Alpine.js, React e Vue: Bundlephobia (minificado + gzip), dezembro de 2026. Svelte e "este site": medidos no build de produção deste site.</p>

O Astro começa em 0 kB, mas cada parte interativa soma: aqui, o chat ⚡ fica com 25,3 kB e o runtime do Svelte com 18,1 kB. A diferença para um app em React é *quando* isso chega. O chat carrega com `client:idle`, depois que a página já está na tela.

## Por que não os outros

- **Jekyll, Hugo e Eleventy:** entregam HTML pronto e 0 kB de JavaScript, mas a interatividade fica de fora, em scripts soltos. O Eleventy foi o concorrente mais forte; só que eu teria de integrar o Svelte à mão.
- **Next.js, Nuxt e SvelteKit:** são frameworks de aplicação. Mesmo exportados como estáticos, hidratam a página inteira, e os melhores recursos (otimização de imagem, middleware, revalidação) dependem de servidor.
- **React, Vue ou Svelte puros (SPA):** o conteúdo só aparece depois do JavaScript. Para um site de texto, é a ferramenta errada.

## Onde o HTML pronto faz diferença

O Google [executa JavaScript](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics), então para ele a diferença é menor do que parece. Mas os robôs de IA, segundo um [estudo da Vercel](https://vercel.com/blog/the-rise-of-the-ai-crawler), não executam, e as prévias de link do WhatsApp e do LinkedIn também não. Com HTML pronto, cada artigo compartilhado mostra o próprio título e descrição.

## E para quem programa com IA?

O Astro não é o campeão aqui: há mais arquivos em volta para a IA ler do que num blog só de HTML, e frameworks mudam a cada versão maior, o que faz a IA errar com código antigo. Em compensação, os artigos são Markdown puro, o formato mais barato para ela ler e escrever.

## O custo das dependências

Os 16 pacotes do `package.json` viram **327 pacotes e 268 MB** instalados. Cada um é uma porta: em 2026, por exemplo, [pacotes do TanStack](https://github.com/advisories/GHSA-g7cv-rxg3-hmpx) foram publicados com código que roubava credenciais, e [React Server Components](https://github.com/advisories/GHSA-xqc2-xf4c-x3h3) e o [Next.js](https://github.com/advisories/GHSA-2464-fhr4-w9xw) tiveram falhas críticas de execução remota. As duas últimas só afetam quem roda servidor, e um site estático não tem. Mas o build continua sendo um alvo, então lockfile, poucas dependências e desconfiança de pacote novo continuam valendo.

## Quando escolher cada um

- **Jekyll, Hugo ou Eleventy:** sites de conteúdo sem nada interativo.
- **Astro:** conteúdo com algumas partes interativas, que precisa de HTML pronto.
- **Next.js, Nuxt ou SvelteKit:** quando o site é, na verdade, uma aplicação. É o que uso no trabalho.

Para um portfólio com blog em três idiomas, o Astro foi o melhor equilíbrio: cada página chega pronta, com só o JavaScript que eu pedi.
