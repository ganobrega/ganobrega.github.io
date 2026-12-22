---
title: "Why you don't need WASM, for now"
description: "I wrote the same Worker in JavaScript, Rust, and Go. What decided the result was not the language, but where it runs."
publishedAt: 2026-12-22
locale: en
translationKey: rust-vs-go-wasm-cloudflare
category: analise
tags: [Rust, Go, JavaScript, WebAssembly, Cloudflare, Workers]
---

Everyone has thought it at some point: "what if I rewrite this in Rust?".

So I wrote the same Cloudflare Worker in JavaScript, Rust, and Go. It receives 2,000 orders as JSON, adds them up, and responds. Here are 40 requests to each one, five times slower than real life. Each dot is one request:

<div class="bench" data-max="52" data-unit="ms" data-pace="5">
  <div class="bench-lane" data-samples="4.19 3.86 4.4 3.84 4.1 3.87 4.15 3.81 4.05 4.16 4.09 4.16 3.83 4.23 3.88 4.11 4.04 4.07 4 4.08 21.45 3.97 4.09 4.08 4.2 4.01 4.24 4.14 4.42 3.84 4.36 3.96 4.18 4.23 4.07 4.25 4.13 4.41 4.05 4.84">
    <span class="bench-label">Go <small>native</small></span>
    <span class="bench-track" aria-hidden="true"><span class="bench-median" style="--at: 7.9%"></span></span>
    <span class="bench-value">4.1 ms <small>3.8 to 21.5</small></span>
  </div>
  <div class="bench-lane" data-samples="5.32 5.83 5.44 5.06 5.2 5.58 5.36 5.37 6.18 7.72 5.5 5.22 5.35 5.28 5.3 5.92 5.74 5.39 5.74 4.98 5.16 5.16 5.41 6.04 5.32 5.18 5.21 5.07 5.52 5.46 5.32 5.13 5.32 5.39 5.18 5.76 5.17 5.15 5.36 7.9">
    <span class="bench-label">Rust <small>WASM</small></span>
    <span class="bench-track" aria-hidden="true"><span class="bench-median" style="--at: 10.3%"></span></span>
    <span class="bench-value">5.4 ms <small>5.0 to 7.9</small></span>
  </div>
  <div class="bench-lane" data-samples="5.4 5.81 6.25 5.44 5.49 5.84 5.61 5.27 6.54 6.16 5.32 5.43 5.47 5.3 6.13 5.6 6.22 5.86 5.77 5.75 5.49 5.31 5.62 5.6 6.27 5.53 5.56 7.42 6.29 5.81 5.46 5.42 5.63 7.49 6.51 6.43 6.85 5.56 5.94 5.56">
    <span class="bench-label">JavaScript <small>in the Worker</small></span>
    <span class="bench-track" aria-hidden="true"><span class="bench-median" style="--at: 10.8%"></span></span>
    <span class="bench-value">5.6 ms <small>5.3 to 7.5</small></span>
  </div>
  <div class="bench-lane is-current" data-samples="41.71 43.32 41.22 41.54 40.41 39.52 39.25 42.01 39.2 41.97 38.81 37.69 42.46 38.17 38.99 41.64 40.73 38.21 38.28 41.03 39.88 39.9 37.69 38.32 41.8 37.36 38.44 41.44 41.02 38.63 49.53 43.86 44.42 43.33 44.34 41.11 38.3 39.58 42.77 40.14">
    <span class="bench-label">Go <small>WASM</small></span>
    <span class="bench-track" aria-hidden="true"><span class="bench-median" style="--at: 78.3%"></span></span>
    <span class="bench-value">40.7 ms <small>37.4 to 49.5</small></span>
  </div>
</div>

Nobody hits the same time twice. Even so, the picture is clear: Rust tied with JavaScript. And Go shows up twice, next to the others and far behind, with **the same code**.

In development, Go looks like the fastest of them all. In practice, inside the Worker, it just takes a longer route to the same place.

## What they don't want you to notice

When someone says one language is faster than another, ask **where** it was tested. It was almost always on the author's computer, in development mode.

Running in a local environment, or on a VPS, does not guarantee a fair test. There, the language has the machine to itself, without the platform, the network, and the limits it will meet in production.

My test does not escape this either: it ran on my computer. The difference is that three of the four went through Cloudflare's runtime, and only then did Go change places on the chart.

**Test where the code will run.** The rest is advertising.

## Why not use Rust or Go as WASM?

Because JavaScript is already at home. When it reads JSON, the engine's native code does the work. WASM comes from outside, goes through a layer of JavaScript to talk to the platform, and ends up competing with something that was already fast.

With Go it is worse: the bridge that takes it into the Worker starts the whole runtime again on every request.

## So what is WASM for?

For bringing to the browser what already exists in another language. Figma, Photoshop, SQLite: years of C and C++ code that nobody is going to rewrite in JavaScript.

**WASM is not a faster JavaScript.** It is a door to what is already built.

## When should you use each one?

**JavaScript**, almost always. Receive, query, respond: you need nothing else.

**Rust**, when it brings something you don't have: a ready-made library, or the same code running on the server and in the browser.

**Go**, when it can be Go: a living process, with threads and memory, in a container or on [a server of your own](/en/blog/edge-or-vps-when-to-use-cloudflare-vultr-or-contabo/).

Choose by where the code will run, not by the language's reputation.

<p class="note">The line and the larger number are the median; below it, the lowest and highest measurements. Sequential requests, after 20 warm-up requests, on my computer. Native Go runs outside Cloudflare's runtime, which alone adds 2 to 3 ms to the other three.</p>
