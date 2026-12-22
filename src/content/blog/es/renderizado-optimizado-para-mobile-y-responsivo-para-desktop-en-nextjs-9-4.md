---
title: "Renderizado Optimizado para Mobile y Responsivo para Desktop en Next.js 9.4"
description: "Cómo entregar una página optimizada para Mobile y responsiva para Desktop en un proyecto Next.js con SSR."
publishedAt: 2020-10-10
updatedAt: 2021-12-16
locale: es
translationKey: nextjs-mobile-first
category: tutorial
outdated: "Este artículo se escribió en 2020, para Next.js 9.4. Hoy Next.js trabaja con App Router y Server Components, y el código de aquí ya no es el camino recomendado. La idea de entregar una página pensada para el celular sigue siendo válida."
tags: [Next.js, React, SEO, Mobile First, Optimization]
---

Next.js es un excelente framework de SSR. Su único punto débil es entregar con facilidad una página optimizada para Mobile y Desktop, ya sea controlando estados o usando frameworks. Para un sitio, el SEO significa conversión y rendimiento, y el rendimiento de tu sitio solo será bueno con algunas prácticas de Google.

## Pruebas e Investigación

Primero intenté usar un hook para detectar el ancho de la pantalla con `react-responsive`, que tiene soporte para SSR. Pero cuando Next.js arma la página en el servidor, no se puede identificar si el usuario viene de un **mobile** o de un **desktop**, ni siquiera el ancho de la pantalla. Así, entrega el código de Desktop y de Mobile para cualquier tipo de acceso, sin importar el ancho de la pantalla, ya que el servidor no tiene acceso a `window`.

Puedes ver el escenario que intentaba armar en este commit:

> **[Initial commit · ganobrega/nextjs-mobile-first@eacb7b0](https://github.com/ganobrega/nextjs-mobile-first/commit/eacb7b08630923b096365e74df7c446ffe9eea9e)**

## Resolviendo el Problema

Después de varias pruebas con frameworks, y código 🔥, logré llegar a la configuración ideal para este escenario.

Si el usuario se identifica como Desktop, el Responsivo y el Mobile se renderizan según el ancho de la pantalla. Si se identifica como Mobile, no se envía el Responsivo de Desktop, y se mantienen el mismo estilo y los mismos componentes Mobile para todos los anchos de pantalla.

![Demostración del renderizado Mobile y Desktop](/blog/nextjs-mobile-first/demo.gif)

Decidí entonces armar un proyecto muy sencillo, documentado y con una demo en línea para este problema, del que no encontraba muchas soluciones en internet.

> **[ganobrega/nextjs-mobile-first](https://github.com/ganobrega/nextjs-mobile-first)** — This example shows how to do a optimized mobile website and a responsive desktop website on NextJS.

Pasa por allí, márcalo como favorito y haz un clone. ¡Las contribuciones son bienvenidas!

¡Un abrazo y hasta la próxima!
