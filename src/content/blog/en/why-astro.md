---
title: "Why I chose Astro for this site"
description: "Hugo, Jekyll, Eleventy, React, Vue, SvelteKit, Next.js, or Astro? The comparison I made before building this portfolio, with the JavaScript each one sends to the browser and the costs almost nobody counts."
publishedAt: 2026-12-21
locale: en
translationKey: choosing-astro
category: analise
tags: [Astro, Svelte, Next.js, SSG, WebPerf]
---

I work with **Next.js** and **React** every day, but this site is built with **Astro**, and the little that is interactive uses **Svelte**. The reason: the site is almost all content, in three languages, with a few interactive parts (the project filter, the theme, and the ⚡ chat), hosted on GitHub Pages, where there is no server.

## Comparing the options

<div class="table-wrap">

| Option | Needs a build? | Needs Node.js? | Shared layout | Full HTML for search engines | Interactive parts |
| --- | --- | --- | --- | --- | --- |
| Jekyll | Yes (GitHub Pages runs it for you) | No, needs Ruby | Yes, assembled at build | Yes | Separate scripts |
| Hugo | Yes | No, it is a binary | Yes, assembled at build | Yes | Separate scripts |
| Eleventy | Yes | Yes | Yes, assembled at build | Yes | Manual integration |
| **Astro (this site)** | Yes | Yes | Yes, with components | Yes | Islands from any framework |
| React, Vue, Svelte (SPA) | Yes | Yes | Yes, with components | No | The whole site |
| Next.js, Nuxt, SvelteKit | Yes | Yes | Yes, with components | Yes | The whole site hydrates |

</div>

## How much JavaScript the browser downloads

Gzipped size, not counting each site's own code. Shorter bars are better.

<ul class="bars">
  <li style="--size: 0%">
    <span class="bar-label">Jekyll, Hugo, Eleventy, Astro <small>by default</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">0 kB</span>
  </li>
  <li style="--size: 37.2%">
    <span class="bar-label">Svelte 5.63 <small>runtime, as used here</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">18.1 kB</span>
  </li>
  <li style="--size: 37.4%">
    <span class="bar-label">htmx 2.0.11 <small>0 dependencies</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">18.2 kB</span>
  </li>
  <li style="--size: 39.2%">
    <span class="bar-label">Alpine.js 3.17.6 <small>1 dependency</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">19.1 kB</span>
  </li>
  <li class="is-current" style="--size: 91.4%">
    <span class="bar-label">This site <small>Astro + 4 Svelte islands</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">44.5 kB</span>
  </li>
  <li style="--size: 93%">
    <span class="bar-label">React + ReactDOM 18.3.1 <small>2 dependencies</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">45.3 kB</span>
  </li>
  <li style="--size: 100%">
    <span class="bar-label">Vue 3.5.47 <small>5 dependencies</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">48.7 kB</span>
  </li>
</ul>

<p class="note">htmx, Alpine.js, React, and Vue: Bundlephobia (minified + gzip), December 2026. Svelte and "this site": measured on this site's production build.</p>

Astro starts at 0 kB, but every interactive part adds up: here, the ⚡ chat takes 25.3 kB and the Svelte runtime 18.1 kB. The difference from a React app is *when* it arrives. The chat loads with `client:idle`, after the page is already on screen.

## Why not the others

- **Jekyll, Hugo, and Eleventy:** they deliver ready-made HTML and 0 kB of JavaScript, but interactivity is left out, in loose scripts. Eleventy was the strongest contender; I would just have to wire up Svelte by hand.
- **Next.js, Nuxt, and SvelteKit:** these are application frameworks. Even exported as static, they hydrate the whole page, and their best features (image optimization, middleware, revalidation) need a server.
- **Plain React, Vue, or Svelte (SPA):** content only shows up after the JavaScript runs. For a text site, it is the wrong tool.

## Where ready-made HTML makes a difference

Google [runs JavaScript](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics), so for Google the gap is smaller than it looks. But AI crawlers, according to a [Vercel study](https://vercel.com/blog/the-rise-of-the-ai-crawler), do not, and neither do WhatsApp and LinkedIn link previews. With ready-made HTML, every shared article shows its own title and description.

## What about coding with AI?

Astro is not the winner here: there are more files around for the AI to read than in a plain-HTML blog, and frameworks change with every major version, which makes the AI stumble on outdated code. On the other hand, the articles are plain Markdown, the cheapest format for it to read and write.

## The cost of dependencies

The 16 packages in `package.json` turn into **327 packages and 268 MB** once installed. Each one is a door: in 2026, for example, [TanStack packages](https://github.com/advisories/GHSA-g7cv-rxg3-hmpx) were published with code that stole credentials, and [React Server Components](https://github.com/advisories/GHSA-xqc2-xf4c-x3h3) and [Next.js](https://github.com/advisories/GHSA-2464-fhr4-w9xw) had critical remote code execution flaws. The last two only affect apps that run a server, and a static site has none. But the build is still a target, so a lockfile, few dependencies, and distrust of new packages still matter.

## When to pick each one

- **Jekyll, Hugo, or Eleventy:** content sites with nothing interactive.
- **Astro:** content with a few interactive parts, which needs ready-made HTML.
- **Next.js, Nuxt, or SvelteKit:** when the site is really an application. It is what I use at work.

For a portfolio with a blog in three languages, Astro was the best balance: every page arrives ready, with only the JavaScript I asked for.
