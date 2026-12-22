---
title: "The future of native HTML: fewer components, more tags"
description: "Dialogs, menus, accordions, and custom selects now come with the browser. Where Web Components fit in, the barriers I ran into, and when a framework is still worth it."
publishedAt: 2026-12-22
locale: en
translationKey: futuro-html-nativo
category: opiniao
tags: [HTML, Web Components, Web Development, WebPerf]
---

For years, opening a dialog on the screen called for a library. It trapped focus, closed on Esc, dimmed the background, and stayed on top of everything.

Today that is a tag. This button opens a dialog without a single line of JavaScript:

<p><button type="button" class="btn btn-primary btn-sm" commandfor="example" command="show-modal">Open dialog</button></p>

<dialog id="example" aria-labelledby="example-title" style="margin: auto; padding: 1.5rem; max-width: 22rem; border: 1px solid; border-radius: 0.75rem">
  <p id="example-title" style="margin: 0 0 1rem">Just HTML. Close it with the button or Esc.</p>
  <button type="button" class="btn btn-sm" commandfor="example" command="close">Close</button>
</dialog>

```html
<button commandfor="example" command="show-modal">Open dialog</button>

<dialog id="example">
  <p>Just HTML. Close it with the button or Esc.</p>
  <button commandfor="example" command="close">Close</button>
</dialog>
```

That is the future of native HTML: **what used to be a component becomes a tag**.

## What you can already use

| Before, a library | Now, the browser | Chrome, Firefox, and Safari |
| --- | --- | --- |
| Modal dialog | `<dialog>` | Since 2022 |
| Accordion that opens one at a time | `<details name="…">` | Since 2024 |
| Menu and floating tooltip | `popover` | Since 2025 |
| Button that opens and closes | `commandfor` and `command` | Since December 2025 |

The gain is not only in size. Focus, keyboard, and screen readers become, for the most part, the browser's job. That is exactly the part that hastily built components tend to get wrong.

## What is on the way

- **A `<select>` that looks the way you want.** With `appearance: base-select`, the whole list accepts CSS. It works in Chrome and, since September, in Safari 27. Firefox still keeps it behind an experimental setting. Where it does not work, the regular list appears, so you can already use it.
- **Pieces of the page that arrive later.** `<template for>` lets the server send a late chunk, and the browser puts it in the right place. It is what React does with Suspense, only in HTML. [It is already in the standard](https://developer.chrome.com/docs/web-platform/declarative-partial-updates), but for now only Chrome has it.

The second is the one that interests me most. It touches the reason many people use a framework.

## Where Web Components fit in

The browser will never have a tag for everything. When one is missing, you create it:

```html
<like-button>
  <button>Like <span>0</span></button>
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

Notice that the button is already in the HTML. If the JavaScript is late, it still shows up. The component only adds the behavior.

This script is **0.2 kB** gzipped. In the [test I ran to choose this site's stack](/en/blog/why-i-chose-astro-svelte-for-my-personal-site/), the page with the same button downloaded 15 kB with a Svelte island and 138.7 kB in Next.js. The comparison is not fair to Next.js, which brings much more than a button. But that is the point: **for a button, you didn't need the rest**.

## Why it took so long

Web Components have worked in every browser since 2020 and never became the market standard. They had real problems, and those are falling:

- **They only existed after JavaScript.** Declarative Shadow DOM solved that: the server sends the component already assembled. It has worked everywhere since 2024.
- **Two versions of the same component fought over the name.** Scoped registries solved that, and reached the last browser in October.
- **Shadow DOM gets in the way of accessibility.** A `<label>` outside cannot see the field inside. The fix is already in Chrome, but still being tested in Firefox and Safari.

One problem remains: **there is no reactivity**. When the data changes, you are the one who updates the screen. For a button, that is one line. For a shopping cart, it is the reason React, Vue, and Svelte exist.

## The barriers I am running into

I am testing this idea in [hypermarkup](/en/portfolio/hypermarkup/), a project of mine that is still experimental: the HTML you write is the same HTML that goes live, with no build in between. That is where I found two barriers. They are things that used to come solved and are now back in your hands.

**Security.** React treats everything you put on the screen as text. If someone writes a `<script>` in a comment, it shows up as written and does not run. In plain HTML, a careless `innerHTML` opens that door:

```js
comment.innerHTML = text; // dangerous: the text may carry code
comment.textContent = text; // safe: it is always text
```

When the content really needs to contain HTML, there is `setHTML()`, which removes what is dangerous. Safari does not have it yet. Until then, it is a library or cleaning on the server.

**Environments.** Development, staging, and production use different addresses and keys. In a project with a build, an environment variable solves it: the value goes into the file when it is generated. Without a build, nobody makes that swap.

In hypermarkup, this is still open. The path that seems cleanest to me is for the HTML not to know where it is:

- **Relative addresses.** `/api/cart` works in all three environments, as long as each server forwards it to the right API.
- **Configuration outside the page.** A small `config.js`, different in each environment, holds what changes.
- **A secret never goes in the HTML.** Nor in `config.js`. Everything that reaches the browser is public, with or without a build.

It is more work at the start. In return, the file tested in staging would be exactly the one that goes to production. When I close this part, I will tell you here what worked.

## When to use each one

- **Native HTML:** always the first attempt. Dialogs, menus, accordions, form validation.
- **Web Component:** a small piece that has to work anywhere, whatever the framework.
- **Framework:** screens with a lot of state, where one change affects several parts. I work with Next.js and React, and I am not going to trade that for plain HTML.

Frameworks will not go away. They will **shrink** to the part only they can do.

## My bet

Even with these barriers, I am still betting on hypermarkup. Framework code ages with every major version. A plain HTML page does not: one from ten years ago still opens.

Before you install the next component, look for the tag. It may already exist.
