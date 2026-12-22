---
title: "VTEXP — The tool for people who work with VTEX"
description: "An open-source extension that improves the experience of developers and store managers on the VTEX platform."
publishedAt: 2020-10-10
updatedAt: 2021-12-16
locale: en
translationKey: vtexp
category: ferramenta
tags: [VTEX, Open Source, Web Development, Productivity, Front End Development]
---

![VTEXP](/blog/vtexp/cover.png)

VTEXP is an extension that improves the experience of developers, and even of the people who manage the platform.

There are extensions that improve your experience on other sites, such as Netflix Party, the Picture-in-Picture Extension, and even the ones that customize your browser's home page. In the same spirit, [VTEXP](https://vtexp.now.sh/) was created to improve the experience on the platform, with tools that make managing an e-commerce store easier.

## An Open-Source Project on GitHub

VTEXP was born open source. I created it to make daily life easier for the programmers who build on VTEX. The repository is on GitHub: drop by and contribute suggestions or code improvements ❤️, or support my work with a star ⭐️.

> **[ganobrega/vtexp](https://github.com/ganobrega/vtexp)** — A Browser extension for a better VTEX EXPerience.

## What does VTEXP help with?

Working with VTEX development brings technical knowledge that we often only get from other people's experience, or from technical situations that send us to Google. So I thought of everyday problems whose solution would make my life as a programmer easier, and would help non-technical people use the platform.

### Shortcut Menu

To manage an account on the platform, we use the Admin Panel link: `https://abcde.myvtex.com/admin`. It is very annoying to keep changing the link all the time, leaving only `/admin`, to open the panel and use its menu.

With that problem in mind, we have a simpler interactive menu for moving quickly between the panel's pages.

![VTEXP shortcut menu](/blog/vtexp/menu-atalhos.gif)

**Because the Admin Panel menu is a bit confusing**, I decided to map the pages that mattered most and create a new menu. Navigation became clearer.

### Clear the Cache

If you work at an agency, has anyone ever asked you to clear the browser cache? Or to wait a few minutes for a change to show up on the site?

Yes, we have the **dreaded thousand-year cache.** It is not really a problem. The cache is very good for the user and for the platform. But there are two kinds of cache.

The **server cache** and the **browser cache**.

The browser cache is a browser feature that stores site files such as images, JavaScript, and CSS to make browsing faster, so it does not need to download them again.

The server cache lives on the servers and delivers the pages' source code faster, so any change to the body of a page takes a while to be processed and cached again.

To clear the browser cache, we can press `ctrl + shift + R`, or add a question mark and `v=123` to the end of the site's link, for example: `https://abcde.com.br/?v=1234`. This is called [Query String](https://en.wikipedia.org/wiki/Query_string) versioning.

Now a trick to **clear the server cache and force it to send a new version of the page**: add the `utm_source` parameter to the [Query String](https://en.wikipedia.org/wiki/Query_string), as in this example: `https://abcde.com.br/?utm_source=1234`

**Now the best part. VTEXP makes this easy for you!**
The **Limpar Cache** (clear cache) button clears the server cache and saves you time 😉.

![Clear cache button in the header](/blog/vtexp/limpar-cache.png)

### Device Mode

Depending on the project, the **mobile** and **desktop** sites are separate. This [article](https://www.webcis.com.br/diferenca-entre-site-responsivo-e-site-mobile.html) (in Portuguese) explains the separation in more detail.

Basically, to see the site in mobile mode we have to add the parameter `?mobile=4&uam=true` to the [Query String](https://en.wikipedia.org/wiki/Query_string).

There is also a tablet mode, with the parameters `?mobile=3&uam=true`.

To leave mobile or tablet mode and go back to desktop, we can remove those parameters and add just `?uam=false`.

**Or…** you can use the device bar and switch between modes with ease.

![VTEXP device bar](/blog/vtexp/modo-dispositivo.gif)

## Is that all? Wait, there is more!

The extension is really small, but it makes daily work easier. This is only version 1.0, which means the project has just been born.

More features will be added over time. Just to satisfy your curiosity, here are some of the ones on the way:

- Action history (making it possible to undo changes)
- Real-time view of the team members using the panel
- Panel customization with improvements
- Account bookmarks

## Installation

Visit the extension's official page at the link below to learn how to install and use it.

> **[VTEXP](https://vtexp.now.sh/)** — The extension that improves your experience on the VTEX platform.

A big hug, and see you in the next article! 😁
