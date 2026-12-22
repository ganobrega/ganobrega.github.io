---
title: "Rendering Optimized for Mobile and Responsive for Desktop in Next.js 9.4"
description: "How to deliver a page optimized for mobile and responsive for desktop in a Next.js project with SSR."
publishedAt: 2020-10-10
updatedAt: 2021-12-16
locale: en
translationKey: nextjs-mobile-first
category: tutorial
outdated: "This article was written in 2020, for Next.js 9.4. Today Next.js works with the App Router and Server Components, and the code here is no longer the recommended path. The idea of delivering a page designed for the phone still holds."
tags: [Next.js, React, SEO, Mobile First, Optimization]
---

Next.js is an excellent SSR framework. Its one weak spot is delivering a page optimized for both mobile and desktop easily, whether by controlling state or by using frameworks. For a website, SEO means conversion and performance, and your site will only perform well if you follow some of Google's practices.

## Tests and Research

First I tried a hook to detect the screen width with `react-responsive`, which supports SSR. But when Next.js builds the page on the server, it cannot tell whether the user is on **mobile** or **desktop**, or even how wide the screen is. So it delivers both the desktop and the mobile code to every visitor, whatever the screen width, because the server has no access to `window`.

You can see the setup I was trying to build in this commit:

> **[Initial commit · ganobrega/nextjs-mobile-first@eacb7b0](https://github.com/ganobrega/nextjs-mobile-first/commit/eacb7b08630923b096365e74df7c446ffe9eea9e)**

## Solving the Problem

After several tests with frameworks, and code 🔥, I reached the ideal setup for this case.

If the user is identified as desktop, the responsive and mobile versions are rendered according to the screen width. If the user is identified as mobile, the responsive desktop version is not sent, and the same mobile style and components are kept for every screen width.

![Demo of the mobile and desktop rendering](/blog/nextjs-mobile-first/demo.gif)

I then decided to put together a very simple, documented project with an online demo, for a problem I could not find many solutions to on the internet.

> **[ganobrega/nextjs-mobile-first](https://github.com/ganobrega/nextjs-mobile-first)** — This example shows how to do a optimized mobile website and a responsive desktop website on NextJS.

Stop by, star it, and clone it. Contributions are welcome!

Cheers, and see you next time!
