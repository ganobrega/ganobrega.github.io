---
title: "Edge or VPS: when to use Cloudflare, Vultr, or Contabo?"
description: "The edge promises to run close to your visitors. I measured the distance, and it depends on where your audience is."
publishedAt: 2026-12-22
locale: en
translationKey: edge-ou-vps-cloudflare-vultr-contabo
category: analise
tags: [Cloudflare, Vultr, Contabo, Edge, VPS]
---

The edge promises one thing: your code close to whoever visits. I decided to measure "close".

<div class="line-chart">
  <svg viewBox="0 0 700 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="50,98.6 150,98.3 250,65.4 350,62.0 450,42.0 550,17.1 650,10.3" /></svg>
  <ul>
    <li style="--y: 1.4%"><span class="line-plot"><span class="line-value">5 ms</span></span><span class="line-label">São Paulo <small>Vultr</small></span></li>
    <li style="--y: 1.7%"><span class="line-plot"><span class="line-value">6 ms</span></span><span class="line-label">Cloudflare <small>São Paulo</small></span></li>
    <li style="--y: 34.6%"><span class="line-plot"><span class="line-value">121 ms</span></span><span class="line-label">Miami <small>Vultr</small></span></li>
    <li style="--y: 38.0%"><span class="line-plot"><span class="line-value">133 ms</span></span><span class="line-label">New Jersey <small>Vultr</small></span></li>
    <li style="--y: 58.0%"><span class="line-plot"><span class="line-value">203 ms</span></span><span class="line-label">Frankfurt <small>Vultr</small></span></li>
    <li style="--y: 82.9%"><span class="line-plot"><span class="line-value">290 ms</span></span><span class="line-label">Tokyo <small>Vultr</small></span></li>
    <li style="--y: 89.7%"><span class="line-plot"><span class="line-value">314 ms</span></span><span class="line-label">Sydney <small>Vultr</small></span></li>
  </ul>
</div>

From my computer, Cloudflare answers in 6 ms. An ordinary Vultr server in São Paulo answers in 5.

**If your audience is near São Paulo, the edge is not faster.** The farther away they are, the more the edge is worth: every point on that climb is someone waiting.

## So what are you really choosing?

Who wakes up when the server goes down.

With **Cloudflare**, nobody. You hand over the code and forget the machine. In return, you accept the house rules: 128 MB of memory, no threads, no native programs. It starts free.

With **Vultr**, you do. In return, the machine is yours: the database next to the application, processes that never stop, any language. In São Paulo, from US$7.50 a month.

With **Contabo**, also you, only farther away. It has no servers in South America, but it gives you 8 GB of memory from €5.76. Great for tests, backups, and anything with nobody waiting on the other side.

## What I would do

I would start on the edge. When the application asked for a long-running process or its own database, I would put a VPS in São Paulo and keep Cloudflare in front.

It is not edge **or** server. It is knowing which of the two needs to be awake.

<p class="note">Ping from a single connection in Brazil; results change in other cities. I did not measure Contabo. Prices as of December 22, 2026, before tax; Contabo's is the price advertised for the first 24 months.</p>
