---
title: "Why I chose Astro + Svelte for my personal site"
description: "Jekyll, Hugo, Eleventy, Astro, SvelteKit, Nuxt, TanStack Start, or Next.js? I built the same site with each generator and measured the JavaScript that reaches the browser, the packages installed, and the costs almost nobody counts."
publishedAt: 2026-12-21
locale: en
translationKey: choosing-astro
category: analise
tags: [Astro, Svelte, TanStack Start, Next.js, SSG, WebPerf]
---

I work with **Next.js** and **React** every day, but this site is built with **Astro**, and the little that is interactive uses **Svelte**. The reason: the site is almost all content, in three languages, with a few interactive parts (the project filter, the theme, and the ⚡ chat), hosted on GitHub Pages, where there is no server.

Before choosing, I built the same site with every static site generator I would consider, and measured. This article shows the numbers.

## Comparing the options

<div class="table-wrap">

| Generator | Build language | Shared layout | Full HTML for search engines | Interactive parts |
| --- | --- | --- | --- | --- |
| Jekyll | Ruby (GitHub Pages runs it for you) | Yes, with templates | Yes | Separate scripts |
| Hugo | None, it is a Go binary | Yes, with templates | Yes | Separate scripts |
| Eleventy | Node.js | Yes, with templates | Yes | Manual integration |
| **Astro (this site)** | Node.js | Yes, with components | Yes | Islands from any framework |
| SvelteKit | Node.js | Yes, with components | Yes | The whole page hydrates |
| Nuxt | Node.js | Yes, with components | Yes | The whole page hydrates |
| TanStack Start | Node.js | Yes, with components | Yes | The whole page hydrates |
| Next.js | Node.js | Yes, with components | Yes | The whole page hydrates |

</div>

All of them generate ready-made HTML at build time. The difference is what comes along with it: the first three send nothing beyond what you write, and the last four send the whole framework to the browser to "hydrate" the page, that is, to rebuild in it the components that already arrived rendered.

## The test: the same site in each generator

To compare only what each tool adds, I wrote the same site in all of them:

- **Two pages:** a home page with a link and an article with a title and six paragraphs, with the same layout and the same CSS.
- **A "Like" button with a counter**, built the natural way in each one: a Svelte island in Astro (`client:load`), a Svelte component in SvelteKit, a Vue component in Nuxt, a React component in TanStack Start, a React client component in Next.js, and a three-line script in Eleventy.
- **A static build of each:** `astro build`, `output: 'export'` in Next.js, `nuxt generate` in Nuxt, `prerender` in TanStack Start, and `adapter-static` in SvelteKit.

Then I opened the article page in headless Chrome, added up all the JavaScript it downloads (external files and inline scripts, gzipped), and clicked the button to confirm hydration worked. Latest versions as of December 2026, installed with npm in separate projects.

## How much JavaScript the browser downloads

JavaScript on the article page, gzipped. Shorter bars are better.

<ul class="bars">
  <li style="--size: 0.5%">
    <span class="bar-label">Eleventy 3.1 <small>own 3-line script</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">0.1 kB</span>
  </li>
  <li style="--size: 10.8%">
    <span class="bar-label">Astro 7.5 <small>1 Svelte 5.63 island</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">15.0 kB</span>
  </li>
  <li style="--size: 24.1%">
    <span class="bar-label">SvelteKit 3.6 <small>Svelte 5.63</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">33.4 kB</span>
  </li>
  <li class="is-current" style="--size: 34.2%">
    <span class="bar-label">This site <small>Astro + theme and chat islands</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">47.5 kB</span>
  </li>
  <li style="--size: 49.8%">
    <span class="bar-label">Nuxt 4.7 <small>Vue 3.5</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">69.1 kB</span>
  </li>
  <li style="--size: 79%">
    <span class="bar-label">TanStack Start 1.170 <small>React 19.3, TanStack Router</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">109.6 kB</span>
  </li>
  <li style="--size: 100%">
    <span class="bar-label">Next.js 16.5 <small>React 19.3, App Router</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">138.7 kB</span>
  </li>
</ul>

<p class="note">Measured in headless Chrome, gzip level 9, same page and same component in all of them. Hugo and Jekyll were not measured, but they generate the same HTML with the same script as Eleventy. "This site" is this article's page, not the test site.</p>

What the numbers show:

- **The same Svelte component costs 15 kB in Astro and 33.4 kB in SvelteKit.** In Astro, only the island hydrates. SvelteKit brings the router and hydrates the whole page, including the six paragraphs that will never change.
- **Next.js sends 9 times as much JavaScript as Astro**, even exported as static: React, the App Router, and the Server Components payload, which sends the page content again in its own format.
- **TanStack Start lands in between, at 109.6 kB.** It uses the same React but is 29 kB lighter than Next.js. It has an option to skip hydrating parts of the page (`<Hydrate when={never()}>`), which I tried on the paragraphs: the total did not drop, because React and the router ship either way.
- **This site comes to 47.5 kB**, of which 25.7 kB is the ⚡ chat and 18.3 kB the Svelte runtime. But the chat loads with `client:idle`, after the page is already on screen. In a React app, the whole framework arrives before any interaction.

## How islands work

In Astro, every component becomes HTML at build time, and JavaScript only goes to the browser when I ask for it, with a `client:*` directive:

```astro
---
import ThemeToggle from '../components/ThemeToggle.svelte';
import ChatBot from '../components/ChatBot.svelte';
import ProjectFilter from '../components/ProjectFilter.svelte';
---
<ThemeToggle client:load />      <!-- as soon as the page loads -->
<ChatBot client:idle />          <!-- when the browser is idle -->
<ProjectFilter client:visible /> <!-- when it scrolls into view -->
```

Without a directive, the component becomes HTML and that is it: zero JavaScript. That is the case for the cards, the header, and all the article text. And each island can use a different framework: if I ever want a React component here, it can live next to the Svelte ones.

## Why not the others

- **Jekyll, Hugo, and Eleventy:** they deliver ready-made HTML and no JavaScript, but interactivity is left out, in loose scripts. Eleventy was the strongest contender: it is the lightest in every respect, but I would have to wire up Svelte by hand, with the bundler and hydration on me.
- **SvelteKit, Nuxt, TanStack Start, and Next.js:** these are application frameworks. Exported as static they work, but they hydrate the whole page, and their best features (image optimization, middleware, revalidation, API routes) need a server. On GitHub Pages, I would pay the cost without getting the benefit.

## Where ready-made HTML makes a difference

Every generator in this comparison delivers full HTML. That matters because not everyone runs JavaScript. Google [does](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics), so for Google the gap is smaller than it looks. But AI crawlers, according to a [Vercel study](https://vercel.com/blog/the-rise-of-the-ai-crawler), do not, and neither do WhatsApp and LinkedIn link previews. With ready-made HTML, every shared article shows its own title and description.

## What about coding with AI?

Astro is not the winner here: there are more files around for the AI to read than in an Eleventy blog, and frameworks change with every major version, which makes the AI stumble on outdated code. While building this test, SvelteKit 3 rejected two things every example on the internet still uses (`svelte.config.js` and the `$lib` alias). On the other hand, the articles are plain Markdown, the cheapest format for an AI to read and write.

## The cost of dependencies

The JavaScript the visitor downloads is only half the bill. The other half is what stays installed on the machine that runs the build:

<div class="table-wrap">

| Generator | Packages installed | `node_modules` |
| --- | --- | --- |
| Hugo | None, a single binary | — |
| Eleventy 3.1.8 | 128 | 21 MB |
| SvelteKit 3.6.0 | 47 | 51 MB |
| TanStack Start 1.170.1 | 110 | 105 MB |
| Astro 7.5.3 + Svelte | 206 | 173 MB |
| Nuxt 4.7.1 | 470 | 200 MB |
| Next.js 16.5.3 | 23 | 360 MB |

</div>

<p class="note">npm install in separate projects, with nothing beyond what the test needs.</p>

Package counts are misleading: Next.js installs only 23, but takes up 360 MB, because it ships the SWC compiler (118 MB) and the sharp image library. Nuxt is the opposite, with 470 small packages. On this front Astro does not win: it is the third heaviest.

What about build time? I ran each one 10 times, with a clean cache. Every dot is a real build, sped up here:

<div class="bench" data-max="8.5" data-unit="s" data-pace="150">
  <div class="bench-lane" data-samples="0.64 0.66 0.81 0.74 0.68 0.61 0.63 0.67 0.6 0.69">
    <span class="bench-label">Eleventy <small>3.1.8</small></span>
    <span class="bench-track" aria-hidden="true"><span class="bench-median" style="--at: 7.8%"></span></span>
    <span class="bench-value">0.7 s <small>0.6 to 0.8</small></span>
  </div>
  <div class="bench-lane" data-samples="1.34 1.47 1.52 1.49 1.4 1.31 1.41 1.46 1.34 1.53">
    <span class="bench-label">TanStack Start <small>1.170.1</small></span>
    <span class="bench-track" aria-hidden="true"><span class="bench-median" style="--at: 16.9%"></span></span>
    <span class="bench-value">1.4 s <small>1.3 to 1.5</small></span>
  </div>
  <div class="bench-lane is-current" data-samples="1.72 1.86 2.25 2.13 1.83 1.71 1.71 2.36 1.93 2.03">
    <span class="bench-label">Astro <small>7.5.3</small></span>
    <span class="bench-track" aria-hidden="true"><span class="bench-median" style="--at: 22.3%"></span></span>
    <span class="bench-value">1.9 s <small>1.7 to 2.4</small></span>
  </div>
  <div class="bench-lane" data-samples="1.97 2.24 2.31 2.17 2.12 1.95 1.96 2.47 2.28 2.37">
    <span class="bench-label">Next.js <small>16.5.3</small></span>
    <span class="bench-track" aria-hidden="true"><span class="bench-median" style="--at: 25.9%"></span></span>
    <span class="bench-value">2.2 s <small>2.0 to 2.5</small></span>
  </div>
  <div class="bench-lane" data-samples="2.07 2.33 2.32 2.38 2.26 2.06 2.1 2.24 2.16 2.36">
    <span class="bench-label">SvelteKit <small>3.6.0</small></span>
    <span class="bench-track" aria-hidden="true"><span class="bench-median" style="--at: 26.5%"></span></span>
    <span class="bench-value">2.3 s <small>2.1 to 2.4</small></span>
  </div>
  <div class="bench-lane" data-samples="5.21 6.06 6.05 5.23 5.47 4.67 4.83 4.93 7.85 5.73">
    <span class="bench-label">Nuxt <small>4.7.1</small></span>
    <span class="bench-track" aria-hidden="true"><span class="bench-median" style="--at: 62.9%"></span></span>
    <span class="bench-value">5.4 s <small>4.7 to 7.9</small></span>
  </div>
</div>

<p class="note">The line and the larger number are the median; below it, the fastest and slowest builds. <code>npm run build</code> on Windows 11, alternating between tools. With two pages, the time measures little more than each tool's startup.</p>

And each package is a door. In 2026, for example, [TanStack packages](https://github.com/advisories/GHSA-g7cv-rxg3-hmpx) were published with code that stole credentials (the version in this test is not one of them), and [React Server Components](https://github.com/advisories/GHSA-xqc2-xf4c-x3h3) and [Next.js](https://github.com/advisories/GHSA-2464-fhr4-w9xw) had critical remote code execution flaws. The last two only affect apps that run a server, and a static site has none. But the build is still a target, so a lockfile, few dependencies, and distrust of new packages still matter.

## When to pick each one

- **Hugo, Jekyll, or Eleventy:** content sites with nothing interactive, or little enough to write by hand. The lowest cost on every front.
- **Astro:** content with a few interactive parts, when you want components without shipping the whole framework.
- **SvelteKit, Nuxt, TanStack Start, or Next.js:** when the site is really an application, with login, per-user data, or a server. It is what I use at work.

For a portfolio with a blog in three languages, Astro was the best balance: every page arrives ready, with only the JavaScript I asked for.
