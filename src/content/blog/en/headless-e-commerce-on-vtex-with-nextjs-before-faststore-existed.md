---
title: "Headless e-commerce on VTEX with Next.js, before FastStore existed"
description: "How we replaced VTEX's Legacy CMS with a Next.js front end, without an SDK or FastStore, and what I learned solving login, performance, and mobile along the way."
publishedAt: 2026-12-21
locale: en
translationKey: case-suvinil
case: enext
tags: [VTEX, Next.js, Headless, E-commerce]
---

Today a headless store on VTEX is almost standard: there is FastStore, there are SDKs, there are examples. When we started the **Suvinil** e-commerce project, between 2019 and 2021, none of that existed. This is the story of building a **Next.js** front end on top of VTEX when almost nobody did, and of what I would take from that project to any other.

## Context

The store ran on **VTEX's Legacy CMS**, the old model of templates, controls, and placeholders. It works, but it charges a price in flexibility, performance, and developer experience: every interface improvement becomes a fight with the template.

The project was a partnership between **Enext**, where I worked, and **ioasys**. I led the development of the headless front end and the technical coordination of the team: setting the development standards, keeping everyone aligned with them and, when needed, working through the night to get the delivery out. Because the approach was new to almost everyone, part of the job was bringing VTEX and Next.js knowledge to the team.

## The decision: Next.js, at a time of distrust

Back then, many people were still wary of Next.js: "it's too new", "there is no big e-commerce case". I followed the community closely and knew that major brands were already running it in production.

Instead of defending the idea with slides, **I built a working proof of concept** and showed it to the team. It answered almost every question. One was missing: **login**. When I solved that (more below), I presented it to the leads and architects, and the decision was made: the front end would be **Next.js + Tailwind CSS**, talking to VTEX through its APIs.

## Architecture: everything by hand

There was no SDK for headless front ends on VTEX, and **FastStore**, which later made JAMstack-style headless stores popular, had not appeared yet. In practice:

- **We mapped VTEX's APIs by hand**, straight from the documentation: catalog, search, cart, session.
- **Next.js handled the rendering** of the pages and served as a layer between the browser and VTEX.
- **The code and component standards** were defined by the team itself, because there was no ready-made reference to follow.

## The hardest problem: login

What took the longest to solve was authentication. VTEX's login depends on cookies tied to the store's domain. With a separate front end, and especially in the development environment, those cookies simply did not get where they needed to go.

The solution was to put an **intermediate layer in the Next.js server itself**, so that the browser would see the store and VTEX as a single domain, including in development. With that, the session worked just like in a traditional store.

That was the piece that unlocked the project's approval. Without reliable login, there is no e-commerce.

## The color picker

Another part I am proud of is the **paint color picker**, a complex component with many combinations and filters that is still on the site today. The concern was keeping the interaction fast even with a lot of data. We used **lodash** and a *deep map* strategy to structure and walk through the colors efficiently, and the component performed very well for its time.

## Truly mobile, not just responsive

Before Enext, I worked at **Viewit** on **m.** sites (the famous "m-dot"): we crawled the desktop page in real time and built an accelerated version just for mobile. The lesson that stayed: the phone deserves a page designed for it, not a squeezed desktop version.

I took that idea to Suvinil. Instead of delivering the same code to everyone and hiding parts with CSS, the server **identifies the device and delivers an experience optimized for mobile**, and responsive for desktop. I later turned the technique into an open example, [nextjs-mobile-first](https://github.com/ganobrega/nextjs-mobile-first), and wrote about it on this blog: [Rendering Optimized for Mobile and Responsive for Desktop in Next.js](/en/blog/rendering-optimized-for-mobile-and-responsive-for-desktop-in-nextjs-9-4/).

## Result

The site went live with the new front end and **still runs on Next.js today**, with a team that has far more autonomy to evolve the interface without depending on the Legacy CMS.

More than that, the project proved a point when it was still controversial: **you could build serious headless e-commerce on VTEX with Next.js**. Not long after, the VTEX ecosystem itself followed that path.

## What I take from this project

- **Showing it working beats any argument.** The proof of concept convinced more than any presentation.
- **The risk is in the "boring" details.** Login and cookies almost brought the idea down; rendering was the easy part.
- **Mobile deserves a page designed for it**, not just media queries.
- **Leading is also teaching.** Much of the success came from aligning standards and bringing the team along.

---

*This case study is part of my [portfolio](/en/portfolio/).*
