---
title: "Rust se volvió negocio. Zig y Lua merecían el escenario"
description: "Rust está en la cima de todos los gráficos, y las empresas corren a decir que lo usan. Esa carrera tiene menos que ver con la velocidad y más con la venta."
publishedAt: 2026-12-22
locale: es
translationKey: rust-virou-negocio
category: opiniao
tags: [Rust, Zig, Lua, Benchmark]
---

Cada semana aparece un gráfico nuevo con Rust en lo más alto. Y, justo detrás, una empresa anunciando que reescribió algo en él.

Rust es un buen lenguaje. Lo que me incomoda es la **carrera**: dejó de ser técnica y se volvió una pelea de empresas.

## El gráfico que todo el mundo comparte

En octubre, el creador de Ruby on Rails publicó una prueba con el mismo chat en varios lenguajes, escrito por agentes de IA. Rust atendía 36.260 solicitudes por segundo. Go, 3.860. Elixir, 722.

Parecía el fin de la discusión, hasta que miraron el código: Rust estaba optimizado, y los demás no. Después de que la comunidad reescribió la versión en Elixir, [superó a Rust en algunas tareas](https://www.theregister.com/devops/2026/10/07/rails-originator-roasted-over-rust-boosterism/5301494).

El gráfico no medía el lenguaje. Medía **quién recibió atención**.

## Lo que el cambio entrega de verdad

Bun era la mayor vitrina de Zig. En julio, anunció que fue [reescrito en Rust](https://bun.com/blog/bun-in-rust): 535 mil líneas convertidas en 11 días, con IA.

¿La ganancia de velocidad? **Del 2% al 5%.**

El motivo fue otro: acabar con errores de memoria que colgaban el programa. Es un motivo honesto, y en eso Rust es bueno de verdad. Pero "nos colgamos menos" no da titulares. "Reescrito en Rust" sí.

## ¿Por qué tanto alboroto?

Mi lectura: porque **vende**.

"Hecho en Rust" se volvió un sello. Sugiere rápido, seguro y moderno antes de que alguien abra el programa, y un producto con ese sello se vende más caro y más rápido. Con la IA escribiendo el código, también se volvió rápido de producir.

Alrededor de eso creció un mercado de aplicaciones y dependencias. Medí un proyecto con solo dos dependencias directas: vinieron **más de 400 paquetes** y 828 MB en el disco. Rust se está convirtiendo en un gran *hub*, y todo el mundo quiere una tienda en él.

No hay nada malo en vender. Lo malo es llamar ingeniería a la propaganda.

## ¿Quién mantiene Rust?

Son dos, y casi todo el mundo las confunde.

El **Proyecto Rust** hace el lenguaje. Son [equipos de colaboradores](https://www.rust-lang.org/governance), y toda decisión grande pasa por una propuesta pública, que cualquiera puede comentar.

La **Rust Foundation** se encarga del dinero y del apoyo. Es una organización sin fines de lucro, sostenida por empresas. En lo alto de la [lista de miembros](https://rustfoundation.org/members/) hay nueve: Arm, AWS, Google, Huawei, Meta, Microsoft, NVIDIA, OpenAI y Solana Foundation. Tres de ellas entraron de junio para acá.

Ese asiento cuesta [325 mil dólares al año](https://rustfoundation.org/get-involved/) y da un lugar en el consejo de la fundación. Allí, las empresas se reparten el voto a medias con el Proyecto Rust.

Eso no quiere decir que manden en el lenguaje: el consejo gobierna la fundación, no el compilador. Y alguien tiene que pagar la cuenta. Pero explica el tamaño del escenario. Cuando nueve gigantes invierten en el mismo lenguaje, **el alboroto ya viene pagado**.

Todo escenario también necesita un villano, y eligieron a JavaScript. Sobre eso escribí aparte: [te están haciendo creer que JavaScript es peor](/es/blog/te-estan-haciendo-creer-que-javascript-es-peor/).

## Quién debería estar en el escenario

**Zig** cabe en la cabeza. No esconde la asignación de memoria, no esconde el flujo y conversa con C sin ceremonias. La terminal Ghostty y la base de datos TigerBeetle están hechas en él. Todavía no llegó a la versión 1.0, y eso es un riesgo real. También es lo que lo hace interesante: casi todo está por hacer.

**Lua** es pequeño, vive dentro de otros programas y casi nadie lo nota. Está en Redis, en Neovim, en Nginx con OpenResty, y es la base del lenguaje de Roblox. Y es **brasileño**: nació en la PUC-Rio, una universidad de Río de Janeiro, y sigue allí.

Uno te deja tocar todo por debajo. El otro te deja cambiar todo por encima. A Zig lo mantiene una [fundación pequeña](https://ziglang.org/zsf/), que vive de donaciones. A Lua, [un equipo universitario](https://www.lua.org/about.html). Juntos, dan una exploración sin fin, sin sello y sin alboroto.

## Antes de entrar en la carrera

Pregúntate qué ganas además del anuncio. Si la respuesta es seguridad de memoria, ve con Rust sin culpa.

Si es solo el gráfico, [desconfía del gráfico](/es/blog/no-confies-en-benchmarks-de-hello-world/). Y dales una tarde a Zig o a Lua. De ahí suele salir lo que nadie está vendiendo todavía.
