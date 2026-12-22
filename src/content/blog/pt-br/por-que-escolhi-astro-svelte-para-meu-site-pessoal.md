---
title: "Por que escolhi Astro + Svelte para meu site pessoal"
description: "Jekyll, Hugo, Eleventy, Astro, SvelteKit, Nuxt, TanStack Start ou Next.js? Montei o mesmo site em cada gerador e medi o JavaScript que chega ao navegador, os pacotes instalados e os custos que quase ninguém coloca na conta."
publishedAt: 2026-12-21
locale: pt-br
translationKey: choosing-astro
category: analise
tags: [Astro, Svelte, TanStack Start, Next.js, SSG, WebPerf]
---

Trabalho com **Next.js** e **React** no dia a dia, mas este site é feito com **Astro**, e o pouco que é interativo usa **Svelte**. O motivo: o site é quase todo conteúdo, em três idiomas, com algumas partes interativas (o filtro de projetos, o tema e o chat ⚡) e hospedado no GitHub Pages, onde não existe servidor.

Antes de escolher, montei o mesmo site em cada gerador de site estático que eu consideraria e medi. Este artigo mostra os números.

## Comparando as opções

<div class="table-wrap">

| Gerador | Linguagem do build | Layout compartilhado | HTML completo para buscadores | Partes interativas |
| --- | --- | --- | --- | --- |
| Jekyll | Ruby (o GitHub Pages roda sozinho) | Sim, com templates | Sim | Scripts à parte |
| Hugo | Nenhuma, é um binário em Go | Sim, com templates | Sim | Scripts à parte |
| Eleventy | Node.js | Sim, com templates | Sim | Integração manual |
| **Astro (este site)** | Node.js | Sim, com componentes | Sim | Ilhas de qualquer framework |
| SvelteKit | Node.js | Sim, com componentes | Sim | A página inteira hidrata |
| Nuxt | Node.js | Sim, com componentes | Sim | A página inteira hidrata |
| TanStack Start | Node.js | Sim, com componentes | Sim | A página inteira hidrata |
| Next.js | Node.js | Sim, com componentes | Sim | A página inteira hidrata |

</div>

Todos geram HTML pronto no build. A diferença está no que vem junto: os três primeiros não mandam nada além do que você escrever, e os quatro últimos mandam o framework inteiro para o navegador, para "hidratar" a página, ou seja, reconstruir nela os componentes que já vieram renderizados.

## O teste: o mesmo site em cada gerador

Para comparar só o que cada ferramenta acrescenta, escrevi o mesmo site em todas:

- **Duas páginas:** uma home com um link e um artigo com título e seis parágrafos, com o mesmo layout e o mesmo CSS.
- **Um botão "Curtir" com contador**, feito do jeito natural de cada uma: ilha Svelte no Astro (`client:load`), componente Svelte no SvelteKit, componente Vue no Nuxt, componente React no TanStack Start, client component React no Next.js e um script de três linhas no Eleventy.
- **Build estático de cada um:** `astro build`, `output: 'export'` no Next.js, `nuxt generate` no Nuxt, `prerender` no TanStack Start e `adapter-static` no SvelteKit.

Depois abri a página do artigo num Chrome headless, somei todo o JavaScript que ela baixa (arquivos externos e scripts inline, com gzip) e cliquei no botão para confirmar que a hidratação funcionou. Versões mais recentes em dezembro de 2026, instaladas com npm em projetos separados.

## Quanto JavaScript o navegador baixa

JavaScript da página do artigo, com gzip. Quanto menor a barra, melhor.

<ul class="bars">
  <li style="--size: 0.5%">
    <span class="bar-label">Eleventy 3.1 <small>script próprio de 3 linhas</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">0,1 kB</span>
  </li>
  <li style="--size: 10.8%">
    <span class="bar-label">Astro 7.5 <small>1 ilha Svelte 5.63</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">15,0 kB</span>
  </li>
  <li style="--size: 24.1%">
    <span class="bar-label">SvelteKit 3.6 <small>Svelte 5.63</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">33,4 kB</span>
  </li>
  <li class="is-current" style="--size: 34.2%">
    <span class="bar-label">Este site <small>Astro + ilhas de tema e chat</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">47,5 kB</span>
  </li>
  <li style="--size: 49.8%">
    <span class="bar-label">Nuxt 4.7 <small>Vue 3.5</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">69,1 kB</span>
  </li>
  <li style="--size: 79%">
    <span class="bar-label">TanStack Start 1.170 <small>React 19.3, TanStack Router</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">109,6 kB</span>
  </li>
  <li style="--size: 100%">
    <span class="bar-label">Next.js 16.5 <small>React 19.3, App Router</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">138,7 kB</span>
  </li>
</ul>

<p class="note">Medido no Chrome headless, gzip nível 9, mesma página e mesmo componente em todos. Hugo e Jekyll não entraram na medição, mas geram o mesmo HTML com o mesmo script do Eleventy. "Este site" é a página deste artigo, não o site de teste.</p>

O que os números mostram:

- **O mesmo componente Svelte custa 15 kB no Astro e 33,4 kB no SvelteKit.** No Astro, só a ilha hidrata. No SvelteKit vêm junto o roteador e a hidratação da página inteira, inclusive dos seis parágrafos que nunca vão mudar.
- **O Next.js manda 9 vezes o JavaScript do Astro**, mesmo exportado como estático: React, o roteador do App Router e o payload dos Server Components, que reenvia o conteúdo da página em formato próprio.
- **O TanStack Start fica no meio, com 109,6 kB.** Usa o mesmo React, mas é 29 kB mais leve que o Next.js. Ele tem uma opção para não hidratar partes da página (`<Hydrate when={never()}>`), que testei nos parágrafos: o total não caiu, porque o React e o roteador vêm de qualquer jeito.
- **Este site fica com 47,5 kB**, dos quais 25,7 kB são o chat ⚡ e 18,3 kB o runtime do Svelte. Mas o chat carrega com `client:idle`, depois que a página já está na tela. Num app em React, o framework inteiro vem antes de qualquer interação.

## Como as ilhas funcionam

No Astro, todo componente vira HTML no build, e o JavaScript só vai para o navegador quando eu peço, com uma diretiva `client:*`:

```astro
---
import ThemeToggle from '../components/ThemeToggle.svelte';
import ChatBot from '../components/ChatBot.svelte';
import ProjectFilter from '../components/ProjectFilter.svelte';
---
<ThemeToggle client:load />      <!-- assim que a página carrega -->
<ChatBot client:idle />          <!-- quando o navegador fica ocioso -->
<ProjectFilter client:visible /> <!-- quando aparece na tela -->
```

Sem diretiva, o componente vira HTML e fica nisso: zero JavaScript. É o caso dos cards, do cabeçalho e de todo o texto dos artigos. E cada ilha pode usar um framework diferente: se um dia eu quiser um componente React aqui, ele convive com os de Svelte.

## Por que não os outros

- **Jekyll, Hugo e Eleventy:** entregam HTML pronto e nenhum JavaScript, mas a interatividade fica de fora, em scripts soltos. O Eleventy foi o concorrente mais forte: é o mais leve em tudo, mas eu teria de integrar o Svelte à mão, com bundler e hidratação por minha conta.
- **SvelteKit, Nuxt, TanStack Start e Next.js:** são frameworks de aplicação. Exportados como estáticos, funcionam, mas hidratam a página inteira, e os melhores recursos (otimização de imagem, middleware, revalidação, rotas de API) dependem de servidor. No GitHub Pages, eu pagaria o custo sem usar o benefício.

## Onde o HTML pronto faz diferença

Todos os geradores da comparação entregam HTML completo. Isso importa porque nem todo mundo executa JavaScript. O Google [executa](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics), então para ele a diferença é menor do que parece. Mas os robôs de IA, segundo um [estudo da Vercel](https://vercel.com/blog/the-rise-of-the-ai-crawler), não executam, e as prévias de link do WhatsApp e do LinkedIn também não. Com HTML pronto, cada artigo compartilhado mostra o próprio título e descrição.

## E para quem programa com IA?

O Astro não é o campeão aqui: há mais arquivos em volta para a IA ler do que num blog em Eleventy, e frameworks mudam a cada versão maior, o que faz a IA errar com código antigo. Montando este teste, o SvelteKit 3 recusou duas coisas que qualquer exemplo da internet ainda usa (o `svelte.config.js` e o alias `$lib`). Em compensação, os artigos são Markdown puro, o formato mais barato para a IA ler e escrever.

## O custo das dependências

O JavaScript que o visitante baixa é só metade da conta. A outra metade é o que fica instalado na máquina de quem faz o build:

<div class="table-wrap">

| Gerador | Pacotes instalados | `node_modules` |
| --- | --- | --- |
| Hugo | Nenhum, é um binário único | — |
| Eleventy 3.1.8 | 128 | 21 MB |
| SvelteKit 3.6.0 | 47 | 51 MB |
| TanStack Start 1.170.1 | 110 | 105 MB |
| Astro 7.5.3 + Svelte | 206 | 173 MB |
| Nuxt 4.7.1 | 470 | 200 MB |
| Next.js 16.5.3 | 23 | 360 MB |

</div>

<p class="note">npm install em projetos separados, sem nada além do necessário para o teste.</p>

A contagem de pacotes engana: o Next.js instala só 23, mas ocupa 360 MB, porque traz o compilador SWC (118 MB) e a biblioteca de imagens sharp. O Nuxt é o oposto, com 470 pacotes pequenos. Nesse quesito, o Astro não ganha: é o terceiro mais pesado.

E o tempo de build? Rodei cada um 10 vezes, com o cache limpo. Cada ponto é um build de verdade, aqui em câmera rápida:

<div class="bench" data-max="8.5" data-unit="s" data-pace="150">
  <div class="bench-lane" data-samples="0.64 0.66 0.81 0.74 0.68 0.61 0.63 0.67 0.6 0.69">
    <span class="bench-label">Eleventy <small>3.1.8</small></span>
    <span class="bench-track" aria-hidden="true"><span class="bench-median" style="--at: 7.8%"></span></span>
    <span class="bench-value">0,7 s <small>0,6 a 0,8</small></span>
  </div>
  <div class="bench-lane" data-samples="1.34 1.47 1.52 1.49 1.4 1.31 1.41 1.46 1.34 1.53">
    <span class="bench-label">TanStack Start <small>1.170.1</small></span>
    <span class="bench-track" aria-hidden="true"><span class="bench-median" style="--at: 16.9%"></span></span>
    <span class="bench-value">1,4 s <small>1,3 a 1,5</small></span>
  </div>
  <div class="bench-lane is-current" data-samples="1.72 1.86 2.25 2.13 1.83 1.71 1.71 2.36 1.93 2.03">
    <span class="bench-label">Astro <small>7.5.3</small></span>
    <span class="bench-track" aria-hidden="true"><span class="bench-median" style="--at: 22.3%"></span></span>
    <span class="bench-value">1,9 s <small>1,7 a 2,4</small></span>
  </div>
  <div class="bench-lane" data-samples="1.97 2.24 2.31 2.17 2.12 1.95 1.96 2.47 2.28 2.37">
    <span class="bench-label">Next.js <small>16.5.3</small></span>
    <span class="bench-track" aria-hidden="true"><span class="bench-median" style="--at: 25.9%"></span></span>
    <span class="bench-value">2,2 s <small>2,0 a 2,5</small></span>
  </div>
  <div class="bench-lane" data-samples="2.07 2.33 2.32 2.38 2.26 2.06 2.1 2.24 2.16 2.36">
    <span class="bench-label">SvelteKit <small>3.6.0</small></span>
    <span class="bench-track" aria-hidden="true"><span class="bench-median" style="--at: 26.5%"></span></span>
    <span class="bench-value">2,3 s <small>2,1 a 2,4</small></span>
  </div>
  <div class="bench-lane" data-samples="5.21 6.06 6.05 5.23 5.47 4.67 4.83 4.93 7.85 5.73">
    <span class="bench-label">Nuxt <small>4.7.1</small></span>
    <span class="bench-track" aria-hidden="true"><span class="bench-median" style="--at: 62.9%"></span></span>
    <span class="bench-value">5,4 s <small>4,7 a 7,9</small></span>
  </div>
</div>

<p class="note">O traço e o número maior são a mediana; embaixo, o build mais rápido e o mais lento. <code>npm run build</code> no Windows 11, alternando entre as ferramentas. Com duas páginas, o tempo mede quase só a inicialização de cada uma.</p>

E cada pacote é uma porta. Em 2026, por exemplo, [pacotes do TanStack](https://github.com/advisories/GHSA-g7cv-rxg3-hmpx) foram publicados com código que roubava credenciais (a versão deste teste não está entre elas), e o [React Server Components](https://github.com/advisories/GHSA-xqc2-xf4c-x3h3) e o [Next.js](https://github.com/advisories/GHSA-2464-fhr4-w9xw) tiveram falhas críticas de execução remota. As duas últimas só afetam quem roda servidor, e um site estático não tem. Mas o build continua sendo um alvo, então lockfile, poucas dependências e desconfiança de pacote novo continuam valendo.

## Quando escolher cada um

- **Hugo, Jekyll ou Eleventy:** sites de conteúdo sem nada interativo, ou com pouco o bastante para escrever à mão. É o menor custo em tudo.
- **Astro:** conteúdo com algumas partes interativas, quando você quer componentes sem mandar o framework inteiro.
- **SvelteKit, Nuxt, TanStack Start ou Next.js:** quando o site é, na verdade, uma aplicação, com login, dados por usuário ou servidor. É o que uso no trabalho.

Para um portfólio com blog em três idiomas, o Astro foi o melhor equilíbrio: cada página chega pronta, com só o JavaScript que eu pedi.
