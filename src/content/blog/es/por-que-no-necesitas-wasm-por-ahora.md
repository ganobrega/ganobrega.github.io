---
title: "Por qué no necesitas WASM, por ahora"
description: "Escribí el mismo Worker en JavaScript, Rust y Go. Lo que decidió no fue el lenguaje, sino el lugar donde se ejecuta."
publishedAt: 2026-12-22
locale: es
translationKey: rust-vs-go-wasm-cloudflare
category: analise
tags: [Rust, Go, JavaScript, WebAssembly, Cloudflare, Workers]
---

Todo el mundo lo ha pensado alguna vez: "¿y si lo reescribo en Rust?".

Así que escribí el mismo Worker de Cloudflare en JavaScript, Rust y Go. Recibe 2.000 pedidos en JSON, los suma y responde. Aquí hay 40 solicitudes de cada uno, cinco veces más lentas que en la realidad. Cada punto es una de ellas:

<div class="bench" data-max="52" data-unit="ms" data-pace="5">
  <div class="bench-lane" data-samples="4.19 3.86 4.4 3.84 4.1 3.87 4.15 3.81 4.05 4.16 4.09 4.16 3.83 4.23 3.88 4.11 4.04 4.07 4 4.08 21.45 3.97 4.09 4.08 4.2 4.01 4.24 4.14 4.42 3.84 4.36 3.96 4.18 4.23 4.07 4.25 4.13 4.41 4.05 4.84">
    <span class="bench-label">Go <small>nativo</small></span>
    <span class="bench-track" aria-hidden="true"><span class="bench-median" style="--at: 7.9%"></span></span>
    <span class="bench-value">4,1 ms <small>3,8 a 21,5</small></span>
  </div>
  <div class="bench-lane" data-samples="5.32 5.83 5.44 5.06 5.2 5.58 5.36 5.37 6.18 7.72 5.5 5.22 5.35 5.28 5.3 5.92 5.74 5.39 5.74 4.98 5.16 5.16 5.41 6.04 5.32 5.18 5.21 5.07 5.52 5.46 5.32 5.13 5.32 5.39 5.18 5.76 5.17 5.15 5.36 7.9">
    <span class="bench-label">Rust <small>WASM</small></span>
    <span class="bench-track" aria-hidden="true"><span class="bench-median" style="--at: 10.3%"></span></span>
    <span class="bench-value">5,4 ms <small>5,0 a 7,9</small></span>
  </div>
  <div class="bench-lane" data-samples="5.4 5.81 6.25 5.44 5.49 5.84 5.61 5.27 6.54 6.16 5.32 5.43 5.47 5.3 6.13 5.6 6.22 5.86 5.77 5.75 5.49 5.31 5.62 5.6 6.27 5.53 5.56 7.42 6.29 5.81 5.46 5.42 5.63 7.49 6.51 6.43 6.85 5.56 5.94 5.56">
    <span class="bench-label">JavaScript <small>en el Worker</small></span>
    <span class="bench-track" aria-hidden="true"><span class="bench-median" style="--at: 10.8%"></span></span>
    <span class="bench-value">5,6 ms <small>5,3 a 7,5</small></span>
  </div>
  <div class="bench-lane is-current" data-samples="41.71 43.32 41.22 41.54 40.41 39.52 39.25 42.01 39.2 41.97 38.81 37.69 42.46 38.17 38.99 41.64 40.73 38.21 38.28 41.03 39.88 39.9 37.69 38.32 41.8 37.36 38.44 41.44 41.02 38.63 49.53 43.86 44.42 43.33 44.34 41.11 38.3 39.58 42.77 40.14">
    <span class="bench-label">Go <small>WASM</small></span>
    <span class="bench-track" aria-hidden="true"><span class="bench-median" style="--at: 78.3%"></span></span>
    <span class="bench-value">40,7 ms <small>37,4 a 49,5</small></span>
  </div>
</div>

Nadie repite el mismo tiempo dos veces. Aun así, se ve claro: Rust empató con JavaScript. Y Go aparece dos veces, junto a los demás y allá al final, con **el mismo código**.

En desarrollo, Go parece el más rápido de todos. En la práctica, dentro del Worker, solo da más vueltas para llegar al mismo lugar.

## Lo que quieren ocultarte

Cuando alguien dice que un lenguaje es más rápido que otro, pregunta **dónde** se probó. Casi siempre fue en la computadora de quien lo escribió, en modo de desarrollo.

Ejecutar en un entorno local, o en un VPS, no garantiza una prueba justa. Allí el lenguaje tiene la máquina para él solo, sin la plataforma, la red y los límites que encontrará en producción.

Mi prueba tampoco se salva: se ejecutó en mi computadora. La diferencia es que tres de los cuatro pasaron por el runtime de Cloudflare, y solo ahí Go cambió de lugar en el gráfico.

**Prueba donde el código se va a ejecutar.** Lo demás es propaganda.

## ¿Por qué no usar Rust o Go como WASM?

Porque JavaScript ya está en casa. Cuando lee un JSON, quien trabaja es el código nativo del motor. WASM llega de fuera, pasa por una capa de JavaScript para hablar con la plataforma y, al final, compite con algo que ya era rápido.

Con Go es peor: el puente que lo lleva al Worker vuelve a arrancar el runtime entero en cada solicitud.

## Entonces, ¿para qué sirve WASM?

Para llevar al navegador lo que ya existe en otro lenguaje. Figma, Photoshop, SQLite: años de código en C y C++ que nadie va a reescribir en JavaScript.

**WASM no es un JavaScript más rápido.** Es una puerta a lo que ya está hecho.

## ¿Y cuándo usar cada uno?

**JavaScript**, casi siempre. Recibir, consultar, responder: no hace falta nada más.

**Rust**, cuando aporta algo que no tienes: una biblioteca lista, o el mismo código en el servidor y en el navegador.

**Go**, cuando puede ser Go: un proceso vivo, con hilos y memoria, en un contenedor o en [un servidor tuyo](/es/blog/edge-o-vps-cuando-usar-cloudflare-vultr-o-contabo/).

Elige por el lugar donde se va a ejecutar el código, no por la fama del lenguaje.

<p class="note">La línea y el número mayor son la mediana; debajo, la medición más baja y la más alta. Solicitudes en secuencia, después de 20 de calentamiento, en mi computadora. Go nativo se ejecuta fuera del runtime de Cloudflare, que por sí solo suma de 2 a 3 ms a los otros tres.</p>
