---
title: "They are making you believe JavaScript is worse"
description: "An industry that took years to form and kept commerce going through the pandemic suddenly became amateur stuff. Who gains from that?"
publishedAt: 2026-12-22
locale: en
translationKey: javascript-pior
category: opiniao
tags: [JavaScript, TypeScript, Security, Career, E-commerce]
---

"It's slow." "It's a toy language." "Rewrite it in something else."

If you work with JavaScript or TypeScript, you have heard this. And after hearing it so often, maybe you have started to believe it.

## What this industry built

JavaScript was born to bring pages to life. With Node.js, npm, and React, it became an industry: stores, banks, dashboards, apps. It took more than ten years.

Then came the pandemic. Shops closed their doors, and people went shopping on a screen. In Brazil, e-commerce [grew 41% in 2020](https://www.meioemensagem.com.br/home/marketing/2021/03/26/e-commerce-cresce-41-no-brasil-em-2020.html). In the United States, software development job postings [more than doubled](https://fredblog.stlouisfed.org/2023/03/was-there-a-tech-hiring-bubble/) by early 2022.

And the screen where all of this happened runs JavaScript. Many people made money. Many people gained a profession.

## Who gains when you switch

My reading: a mature industry does not generate novelty. The course has been sold, the tool has been chosen, the team already knows how to work.

To sell the next one, someone has to **convince you that the current one is no good**.

Whoever believes it pays twice: they throw away years of experience and go back to the end of the line, as a beginner. Whoever sells the course, the consulting, and the rewrite loses nothing.

I do not need to imagine a secret plan for that. It is enough to look at who profits from your insecurity.

## What the numbers say

TypeScript is the [most used language on GitHub](https://www.techrepublic.com/article/news-github-octoverse-2026-typescript-rust/) for the second year in a row. JavaScript is third.

For a language said to be on its way out, that is a lot of people.

## Where JavaScript really loses

It has limits, and pretending it does not would be the same propaganda, only in reverse.

- **Heavy processing.** The TypeScript compiler [was rewritten in Go](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/) this year and became about ten times faster.
- **A lot of computation per request.** In the [test I ran](/en/blog/dont-trust-hello-world-benchmarks/), Node.js came in far behind Rust when adding up thousands of orders.

Except that, in the same test, a 20 ms wait, like that of a database, was enough for it to pass **90% of the fastest**.

Most systems spend the day waiting for the database. Your store, your dashboard, and your form are not a compiler.

## What about exploits and CVEs?

It is the strongest argument against JavaScript, and it is true.

In December 2025, React got the worst possible score: [CVE-2025-55182](https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components), **10 out of 10**. One request was enough to run code on the server, with no password. It hit those using React Server Components; those using React only in the browser were not affected.

And 2026 was the year of hijacked packages. But it was not only on npm:

| When | Where | What happened |
| --- | --- | --- |
| March | Python | [LiteLLM and Telnyx](https://blog.pypi.org/posts/2026-04-02-incident-report-litellm-telnyx-supply-chain-attack/) published with a password stealer |
| March | JavaScript | Two versions of [axios](https://github.com/axios/axios/issues/10604) compromised |
| May | JavaScript | [84 malicious versions](https://tanstack.com/blog/npm-supply-chain-compromise-postmortem) across 42 TanStack packages, in six minutes |
| August | Rust | [arrayref and two others](https://blog.rust-lang.org/2026/08/20/supply-chain-attack-on-arrayref/) downloaded malicious code during the build |

The Rust compiler prevents memory errors. It does not prevent someone from stealing the account of whoever publishes the package. **The attack is not against the language, it is against the trust** you place in the dependency.

npm is the favorite target because it is the biggest, and because we install a package for everything. That part is our fault, and it can be fixed:

- **Wait a day.** The TanStack packages were discovered in less than half an hour; the Rust ones were taken down in less than two. [pnpm](https://pnpm.io/supply-chain-security) already waits 24 hours by default before installing a new version.
- **Do not let packages run scripts on install.** pnpm already blocks that too.
- **Update fast when a CVE comes out.** Waiting is for new features, not for fixes.
- **Install less.** The package you do not have cannot be hijacked.

Rewriting everything in another language is not on the list. You would be changing lines, not problems.

## When to switch

Switch when you have **measured** the problem and the language was the cause. Learn another one because you are curious, because it opens up a job, or because it is fun. I like [Zig and Lua](/en/blog/rust-became-a-business-zig-and-lua-deserved-the-stage/) myself.

Just do not switch out of shame.

Switching because the problem calls for it is engineering. Switching because someone made you feel smaller is **marketing**.
