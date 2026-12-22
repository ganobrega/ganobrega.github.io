---
title: "A modern VTEX checkout in two files, with Preact, Vite, and Tailwind"
description: "How to build a VTEX checkout with components, a modern build, and utility CSS, shipping only the checkout6-custom.js and checkout6-custom.css the platform expects."
publishedAt: 2026-12-21
locale: en
translationKey: case-sams-club-checkout
case: grupo-carrefour
tags: [Checkout, VTEX, Preact, Vite, Tailwind CSS]
---

Checkout is the most sensitive part of an e-commerce store: it is where the sale happens or is lost. In this case study, I describe the solution we used in the redesign of the new web checkout for **Sam’s Club**: developing with modern tools and still handing VTEX only the two files it accepts.

## The constraint: two files

VTEX's checkout is not a page the store rewrites from scratch. It belongs to the platform, and customization comes in through two files that VTEX loads into it: `checkout6-custom.js` and `checkout6-custom.css`.

Writing everything directly in those files, by hand, works for small adjustments. For a full redesign, it becomes one huge file that is hard to organize, test, and maintain. The question was: how do you get components, a build, and organized CSS without leaving that format?

## The solution: a modern project with a fixed output

The idea was to treat the checkout as a small application, with its own project and its own tools, whose build generates exactly the two files VTEX expects.

- **Vite** built it in library mode, with fixed output names: `checkout6-custom.js` and `checkout6-custom.css`.
- **Preact** handled the interface. With the same way of writing components as React and a runtime of a few kB, it adds little weight to a file loaded on every checkout visit.
- **Tailwind CSS** generated the styles, and the build left only the classes actually used in the final CSS.

With current Vite, the base of a setup like this looks something like:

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

The `iife` format generates a plain script that runs directly on the page without needing modules. That is what VTEX does with the file: it loads and runs it.

## The challenges

### Living with Checkout.js, built in Knockout.js

VTEX's checkout already has its own application running: **Checkout.js**, built with **Knockout.js**. It controls the cart, delivery, payment, and order completion.

In practice, our checkout became **a screen on top of the native checkout**. With CSS and JavaScript, we hid the native parts and rendered ours in their place. Underneath, Checkout.js keeps running, and the new interface talks to it:

- the Preact components **read** the **orderForm**, VTEX's object with everything in the order, and update when it changes;
- user actions go through **the checkout's own APIs**, instead of recreating the rules;
- the price, shipping, and payment rules are still the platform's.

**Upsides**

- **Much better UX maintenance.** The whole experience lives in our code, in components, and evolving the interface does not depend on VTEX's layout.
- **The rules stay in the platform.** Prices, promotions, shipping, and validations remain in Checkout.js, with nothing reimplemented.
- **Delivery stays simple.** For VTEX, it is still the same two files.

**Downsides**

- **Dependence on the native HTML.** Hiding the native parts requires knowing their structure. If VTEX changes the checkout, something may reappear or stop working.
- **Two applications on the same page.** Knockout and Preact need to stay in sync, and every new checkout state, such as errors, notices, and modals, needs handling in the new layer.
- **Extra weight.** The native checkout still loads underneath, even when hidden.

### The payment screen: the “magic” part

Payment was the most delicate part. Up to the choice of method, our interface talked to the Checkout.js API as in the rest of the flow. But when it came to actually paying, we did not rebuild the form: **we moved VTEX's native div** into our screen.

To the shopper, everything looks like part of the new interface, as if by magic. Behind it, VTEX's native component still collects the data and completes the payment, with its own validations and security. Reimplementing that step would add risk without improving the experience.

### Multi-seller sales

The same cart can hold items from **different origins**. One example: the stock of **home appliances** comes from the **distribution center (DC)**, not from the store's stock like the other products.

For VTEX, this is a **multi-seller** sale: each item has a seller and an origin, with its own delivery options and times. For the shopper, it has to be a single order. The checkout needed to:

- show clearly what ships from each origin and when it arrives;
- present the delivery options for each part of the order without confusion;
- keep the totals and the summary consistent, even with the order split behind the scenes.

## Why it works

- **For developers,** it is a front-end project like any other: components, fast reload, and utility CSS.
- **For the platform,** nothing changes: it receives the same two files as always, in the same place.
- **For shoppers,** the extra weight stays small, because Preact and Tailwind leave little code in the final result.

## What I would take to other projects

When a platform imposes a format, you can respect it in the *output* without accepting its limits in *development*. The same reasoning applies anywhere that only accepts one script and one stylesheet: widgets, extensions, and third-party pages.
