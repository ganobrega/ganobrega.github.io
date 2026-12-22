---
title: "El futuro del HTML nativo: menos componentes, más etiquetas"
description: "Ventanas, menús, acordeones y listas personalizadas ya vienen en el navegador. Dónde entran los Web Components, las barreras que encontré y cuándo el framework sigue valiendo la pena."
publishedAt: 2026-12-22
locale: es
translationKey: futuro-html-nativo
category: opiniao
tags: [HTML, Web Components, Web Development, WebPerf]
---

Durante años, abrir una ventana en la pantalla pedía una biblioteca. Atrapaba el foco, se cerraba con Esc, oscurecía el fondo y quedaba por encima de todo.

Hoy eso es una etiqueta. Este botón abre una ventana sin una línea de JavaScript:

<p><button type="button" class="btn btn-primary btn-sm" commandfor="ejemplo" command="show-modal">Abrir ventana</button></p>

<dialog id="ejemplo" aria-labelledby="ejemplo-titulo" style="margin: auto; padding: 1.5rem; max-width: 22rem; border: 1px solid; border-radius: 0.75rem">
  <p id="ejemplo-titulo" style="margin: 0 0 1rem">Solo HTML. Ciérrala con el botón o con Esc.</p>
  <button type="button" class="btn btn-sm" commandfor="ejemplo" command="close">Cerrar</button>
</dialog>

```html
<button commandfor="ejemplo" command="show-modal">Abrir ventana</button>

<dialog id="ejemplo">
  <p>Solo HTML. Ciérrala con el botón o con Esc.</p>
  <button commandfor="ejemplo" command="close">Cerrar</button>
</dialog>
```

Ese es el futuro del HTML nativo: **lo que era un componente se vuelve una etiqueta**.

## Lo que ya se puede usar

| Antes, una biblioteca | Ahora, el navegador | Chrome, Firefox y Safari |
| --- | --- | --- |
| Ventana modal | `<dialog>` | Desde 2022 |
| Acordeón que abre uno a la vez | `<details name="…">` | Desde 2024 |
| Menú y globo flotante | `popover` | Desde 2025 |
| Botón que abre y cierra | `commandfor` y `command` | Desde diciembre de 2025 |

La ganancia no es solo de tamaño. El foco, el teclado y el lector de pantalla pasan a ser, en buena parte, trabajo del navegador. Es justo la parte en la que suelen fallar los componentes hechos con prisa.

## Lo que está llegando

- **Un `<select>` con tu estilo.** Con `appearance: base-select`, la lista entera acepta CSS. Funciona en Chrome y, desde septiembre, en Safari 27. Firefox todavía lo deja detrás de una opción de prueba. Donde no funciona, aparece la lista común, así que ya se puede usar.
- **Trozos de página que llegan después.** `<template for>` permite que el servidor mande un fragmento con retraso, y el navegador lo encaja en el lugar correcto. Es lo que React hace con Suspense, solo que en HTML. [Ya está en el estándar](https://developer.chrome.com/docs/web-platform/declarative-partial-updates), pero por ahora solo lo tiene Chrome.

El segundo es el que más me interesa. Toca el motivo por el que mucha gente usa un framework.

## Dónde entran los Web Components

El navegador nunca va a tener una etiqueta para todo. Cuando falta una, la creas:

```html
<like-button>
  <button>Me gusta <span>0</span></button>
</like-button>

<script type="module">
  class LikeButton extends HTMLElement {
    connectedCallback() {
      const button = this.querySelector('button');
      const total = this.querySelector('span');
      button.onclick = () => (total.textContent = Number(total.textContent) + 1);
    }
  }

  customElements.define('like-button', LikeButton);
</script>
```

Fíjate en que el botón ya está en el HTML. Si el JavaScript tarda, aparece igual. El componente solo agrega el comportamiento.

Este script pesa **0,2 kB** con gzip. En la [prueba que hice para elegir este sitio](/es/blog/por-que-elegi-astro-svelte-para-mi-sitio-personal/), la página con el mismo botón descargaba 15 kB con una isla Svelte y 138,7 kB en Next.js. La comparación no es justa con Next.js, que trae mucho más que un botón. Pero ese es el punto: **para un botón, no necesitabas el resto**.

## Por qué tardó tanto

Los Web Components funcionan en todos los navegadores desde 2020 y nunca se volvieron el estándar del mercado. Tenían problemas de verdad, y están cayendo:

- **Solo existían después del JavaScript.** El Shadow DOM declarativo lo resolvió: el servidor ya manda el componente armado. Funciona en todos desde 2024.
- **Dos versiones del mismo componente se peleaban por el nombre.** Los registros con alcance lo resolvieron, y llegaron al último navegador en octubre.
- **El Shadow DOM perjudica la accesibilidad.** Un `<label>` de fuera no ve el campo de dentro. La corrección ya está en Chrome, pero todavía en pruebas en Firefox y Safari.

Un problema continúa: **no hay reactividad**. Cuando cambia el dato, quien actualiza la pantalla eres tú. En un botón, es una línea. En un carrito de compras, es la razón por la que existen React, Vue y Svelte.

## Las barreras que estoy encontrando

Estoy probando esta idea en [hypermarkup](/es/portfolio/hypermarkup/), un proyecto mío todavía experimental: el HTML que escribes es el mismo que sale al aire, sin build de por medio. Ahí encontré dos barreras. Son cosas que venían resueltas y vuelven a tus manos.

**Seguridad.** React trata como texto todo lo que pones en la pantalla. Si alguien escribe un `<script>` en un comentario, aparece escrito, no se ejecuta. En HTML puro, un `innerHTML` descuidado abre esa puerta:

```js
comment.innerHTML = text; // peligroso: el texto puede traer código
comment.textContent = text; // seguro: siempre es texto
```

Cuando el contenido de verdad necesita tener HTML, existe `setHTML()`, que quita lo peligroso. Safari todavía no lo tiene. Hasta entonces, toca biblioteca o limpieza en el servidor.

**Entornos.** Desarrollo, pruebas (*staging*) y producción usan direcciones y claves diferentes. En un proyecto con build, una variable de entorno lo resuelve: el valor entra en el archivo al generarlo. Sin build, nadie hace ese cambio.

En hypermarkup, esto todavía está abierto. El camino que me parece más limpio es que el HTML no sepa dónde está:

- **Direcciones relativas.** `/api/cart` funciona en los tres entornos, siempre que cada servidor lo dirija a la API correcta.
- **Configuración fuera de la página.** Un `config.js` pequeño, diferente en cada entorno, guarda lo que cambia.
- **Un secreto nunca va en el HTML.** Tampoco en `config.js`. Todo lo que llega al navegador es público, con o sin build.

Da más trabajo al principio. A cambio, el archivo probado en *staging* sería exactamente el que va a producción. Cuando cierre esta parte, cuento aquí lo que funcionó.

## Cuándo usar cada uno

- **HTML nativo:** siempre el primer intento. Ventanas, menús, acordeones, validación de formularios.
- **Web Component:** una pieza pequeña que tiene que funcionar en cualquier lugar, sea cual sea el framework.
- **Framework:** pantallas con mucho estado, en las que un cambio afecta a varias partes. Trabajo con Next.js y React y no voy a cambiar eso por HTML puro.

Los frameworks no van a desaparecer. Se van a **encoger** hasta la parte que solo ellos hacen.

## Mi apuesta

Aun con estas barreras, sigo apostando por hypermarkup. El código de un framework envejece con cada versión mayor. Una página en HTML puro, no: la de hace diez años sigue abriendo.

Antes de instalar el próximo componente, busca la etiqueta. Tal vez ya exista.
