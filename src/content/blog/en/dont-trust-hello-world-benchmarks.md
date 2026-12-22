---
title: "Don't trust Hello World benchmarks"
description: "I had Go, Rust, C#, Node.js, Bun, and Python answer Hello World. Then I gave them real work, and the podium changed."
publishedAt: 2026-12-22
locale: en
translationKey: benchmark-hello-world
category: opiniao
tags: [Benchmark, Go, Rust, "C#", Node.js, Bun, Python, Performance]
---

"90 thousand requests per second!" Answering what? *Hello World*.

I ran that test with Go, Rust, C#, Node.js, Bun, and Python. Then I asked the same servers for two things a real system does: adding up 2,000 orders in JSON and fetching data from another service. In each task, 100% is the fastest:

<div class="race">
  <section>
    <h3>Hello World</h3>
    <p class="is-first"><span>C#</span><i style="--v: 100%"></i><b>100%</b></p>
    <p><span>Go</span><i style="--v: 94%"></i><b>94%</b></p>
    <p><span>Rust</span><i style="--v: 88%"></i><b>88%</b></p>
    <p><span>Bun</span><i style="--v: 55%"></i><b>55%</b></p>
    <p><span>Node.js</span><i style="--v: 49%"></i><b>49%</b></p>
    <p><span>Python</span><i style="--v: 15%"></i><b>15%</b></p>
  </section>
  <section>
    <h3>Adding up 2,000 orders</h3>
    <p class="is-first"><span>Rust</span><i style="--v: 100%"></i><b>100%</b></p>
    <p><span>C#</span><i style="--v: 50%"></i><b>50%</b></p>
    <p><span>Bun</span><i style="--v: 34%"></i><b>34%</b></p>
    <p><span>Go</span><i style="--v: 33%"></i><b>33%</b></p>
    <p><span>Node.js</span><i style="--v: 18%"></i><b>18%</b></p>
    <p><span>Python</span><i style="--v: 6%"></i><b>6%</b></p>
  </section>
  <section>
    <h3>Fetching from another service</h3>
    <p class="is-first"><span>Rust</span><i style="--v: 100%"></i><b>100%</b></p>
    <p><span>C#</span><i style="--v: 100%"></i><b>100%</b></p>
    <p><span>Bun</span><i style="--v: 99%"></i><b>99%</b></p>
    <p><span>Go</span><i style="--v: 99%"></i><b>99%</b></p>
    <p><span>Python</span><i style="--v: 96%"></i><b>96%</b></p>
    <p><span>Node.js</span><i style="--v: 94%"></i><b>94%</b></p>
  </section>
</div>

C# won *Hello World*, neck and neck with Go and Rust: I repeated the test, and the order of the three changed. In the sum there was no tie: Rust did **twice** as much as C# and **three times** more than Go. Anyone choosing by the first chart would choose wrong for the second.

And a 20 ms wait, typical of an ordinary database, was enough to make all six nearly equal. Even Python, which in the sum did only 6% of what Rust did, reached **96%**.

## What Hello World measures

It measures the speed of **doing nothing**. It reads no data, validates nothing, waits for no one. All that is left is the cost of opening and closing a request.

In your system, that cost is a fraction of the time. The rest is database, network, and your own business rules. Switching languages to save half a millisecond in a 20 ms response changes nothing for the person waiting.

## How to make anyone win

Go, Rust, and C# used several processor cores. Node.js runs JavaScript on just one, and so did Python in this test. Almost nobody mentions that.

So I limited Go to **one core**. Same code, same machine, and it dropped from 84 thousand to 41 thousand requests per second: behind Node.js, with 44 thousand, and Bun, with 49 thousand. With the same limit, C# dropped from 90 thousand to 46 thousand, and Rust from 79 thousand to 51 thousand.

I did not change the language. I changed **one line of configuration**. Whoever publishes the chart chooses that line.

Then there is the clock. C# finishes optimizing itself while it runs: in the first seconds, it did 2,400 sums per second; once warm, more than 7 thousand. In my first measurement, which was too short, it lost even to Node.js. The mistake was **mine**, not C#’s.

## What to ask before you believe it

- What does the test **do** besides respond?
- **Where** did it run, and with how many cores?
- Did it let the program **warm up**?
- Does whoever published it **gain** anything from the result?

That last question explains a lot of the charts out there. I tell the story of Rust in [Rust became a business](/en/blog/rust-became-a-business-zig-and-lua-deserved-the-stage/).

The same goes for my test. It ran on my computer, and your system is not mine. I have seen the order flip [just by changing where the code runs](/en/blog/why-you-dont-need-wasm-for-now/).

The only benchmark that matters is the one with **your code**, **your data**, and the place where it will **run**.

<p class="note">Requests per second, median of three runs in random order, with 32 simultaneous connections and a warm-up of 3 seconds for Hello World, 7 for the sum, and 1 for the fetch. Go 1.27, Rust 1.99, .NET 10, Node.js 26, Bun 1.4, and Python 3.12, on Windows, with default settings, with the load generator on the same 16-thread machine. Rust uses <code>hyper</code>, <code>tokio</code>, and <code>serde_json</code>; C#, ASP.NET Core; Python, Uvicorn with <code>httptools</code>, in one process, and <code>aiohttp</code> for the fetch. The others use only what ships with them. In the fetch task, the other service waits 20 ms and returns 50 orders; with 32 connections, the ceiling is 1,600 requests per second for any language.</p>
