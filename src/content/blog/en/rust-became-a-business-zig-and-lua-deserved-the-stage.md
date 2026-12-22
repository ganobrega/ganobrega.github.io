---
title: "Rust became a business. Zig and Lua deserved the stage"
description: "Rust sits at the top of every chart, and companies rush to say they use it. That race is less about speed and more about sales."
publishedAt: 2026-12-22
locale: en
translationKey: rust-virou-negocio
category: opiniao
tags: [Rust, Zig, Lua, Benchmark]
---

Every week there is a new chart with Rust at the top. And, right behind it, a company announcing it rewrote something in it.

Rust is a good language. What bothers me is the **race**: it stopped being technical and became a fight between companies.

## The chart everyone shares

In October, the creator of Ruby on Rails published a test with the same chat app in several languages, written by AI agents. Rust handled 36,260 requests per second. Go, 3,860. Elixir, 722.

It looked like the end of the discussion, until people read the code: Rust had been optimized, and the others had not. After the community rewrote the Elixir version, [it beat Rust in some tasks](https://www.theregister.com/devops/2026/10/07/rails-originator-roasted-over-rust-boosterism/5301494).

The chart did not measure the language. It measured **who got the attention**.

## What the switch really delivers

Bun was Zig's biggest showcase. In July, it announced it had been [rewritten in Rust](https://bun.com/blog/bun-in-rust): 535 thousand lines converted in 11 days, with AI.

The speed gain? **From 2% to 5%.**

The reason was another: ending the memory errors that crashed the program. It is an honest reason, and it is what Rust is truly good at. But "we crash less" does not make headlines. "Rewritten in Rust" does.

## Why so much fuss?

My reading: because it **sells**.

"Made in Rust" became a badge. It suggests fast, safe, and modern before anyone opens the program, and a product with that badge sells for more, and sooner. With AI writing the code, it also became quick to produce.

A market of applications and dependencies grew around it. I measured a project with only two direct dependencies: it brought in **more than 400 packages** and 828 MB on disk. Rust is turning into one big *hub*, and everyone wants a shop in it.

There is nothing wrong with selling. What is wrong is calling advertising engineering.

## Who maintains Rust?

There are two bodies, and almost everyone mixes them up.

The **Rust Project** makes the language. It is made of [teams of contributors](https://www.rust-lang.org/governance), and every major decision goes through a public proposal that anyone can comment on.

The **Rust Foundation** takes care of money and support. It is a nonprofit funded by companies. At the top of its [member list](https://rustfoundation.org/members/) there are nine: Arm, AWS, Google, Huawei, Meta, Microsoft, NVIDIA, OpenAI, and the Solana Foundation. Three of them joined since June.

That seat costs [325 thousand dollars a year](https://rustfoundation.org/get-involved/) and comes with a place on the foundation's board. There, the companies split the vote evenly with the Rust Project.

This does not mean they rule the language: the board governs the foundation, not the compiler. And someone has to pay the bill. But it explains the size of the stage. When nine giants invest in the same language, **the fuss comes prepaid**.

Every stage also needs a villain, and they picked JavaScript. I wrote about that separately: [they are making you believe JavaScript is worse](/en/blog/they-are-making-you-believe-javascript-is-worse/).

## Who should be on the stage

**Zig** fits in your head. It does not hide memory allocation, does not hide control flow, and talks to C without ceremony. The Ghostty terminal and the TigerBeetle database are built with it. It has not reached version 1.0 yet, and that is a real risk. It is also what makes it interesting: almost everything is still to be done.

**Lua** is small, lives inside other programs, and hardly anyone notices. It is in Redis, in Neovim, in Nginx with OpenResty, and it is the basis of Roblox's language. And it is **Brazilian**: it was born at PUC-Rio, a university in Rio de Janeiro, and it is still there.

One lets you touch everything underneath. The other lets you change everything on top. Zig is maintained by a [small foundation](https://ziglang.org/zsf/) that lives on donations. Lua, by [a university team](https://www.lua.org/about.html). Together, they offer endless exploration, with no badge and no fuss.

## Before you join the race

Ask what you gain beyond the announcement. If the answer is memory safety, go with Rust, guilt-free.

If it is only the chart, [distrust the chart](/en/blog/dont-trust-hello-world-benchmarks/). And give Zig or Lua an afternoon. That is usually where the things nobody is selling yet come from.
