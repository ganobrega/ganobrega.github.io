---
title: "Por qué elegí Astro para este sitio"
description: "¿Jekyll, Hugo, Eleventy, Astro, SvelteKit, Nuxt o Next.js? Construí el mismo sitio con cada generador y medí el JavaScript que llega al navegador, los paquetes instalados y los costos que casi nadie tiene en cuenta."
publishedAt: 2026-12-21
locale: es
translationKey: choosing-astro
category: analise
tags: [Astro, Svelte, Next.js, SSG, WebPerf]
---

Trabajo con **Next.js** y **React** todos los días, pero este sitio está hecho con **Astro**, y lo poco que es interactivo usa **Svelte**. El motivo: el sitio es casi todo contenido, en tres idiomas, con algunas partes interactivas (el filtro de proyectos, el tema y el chat ⚡) y alojado en GitHub Pages, donde no hay servidor.

Antes de elegir, construí el mismo sitio con cada generador de sitios estáticos que consideraría y medí. Este artículo muestra los números.

## Comparando las opciones

<div class="table-wrap">

| Generador | Lenguaje del build | Layout compartido | HTML completo para buscadores | Partes interactivas |
| --- | --- | --- | --- | --- |
| Jekyll | Ruby (GitHub Pages lo ejecuta solo) | Sí, con plantillas | Sí | Scripts aparte |
| Hugo | Ninguno, es un binario en Go | Sí, con plantillas | Sí | Scripts aparte |
| Eleventy | Node.js | Sí, con plantillas | Sí | Integración manual |
| **Astro (este sitio)** | Node.js | Sí, con componentes | Sí | Islas de cualquier framework |
| SvelteKit | Node.js | Sí, con componentes | Sí | Toda la página se hidrata |
| Nuxt | Node.js | Sí, con componentes | Sí | Toda la página se hidrata |
| Next.js | Node.js | Sí, con componentes | Sí | Toda la página se hidrata |

</div>

Todos generan HTML listo en el build. La diferencia está en lo que viene con él: los tres primeros no envían nada más allá de lo que escribas, y los tres últimos envían el framework entero al navegador para "hidratar" la página, es decir, reconstruir en ella los componentes que ya llegaron renderizados.

## La prueba: el mismo sitio en cada generador

Para comparar solo lo que añade cada herramienta, escribí el mismo sitio en todas:

- **Dos páginas:** una home con un enlace y un artículo con título y seis párrafos, con el mismo layout y el mismo CSS.
- **Un botón "Me gusta" con contador**, hecho de la forma natural en cada una: una isla Svelte en Astro (`client:load`), un componente Svelte en SvelteKit, un componente Vue en Nuxt, un client component de React en Next.js y un script de tres líneas en Eleventy.
- **Un build estático de cada uno:** `astro build`, `output: 'export'` en Next.js, `nuxt generate` en Nuxt y `adapter-static` en SvelteKit.

Después abrí la página del artículo en un Chrome headless, sumé todo el JavaScript que descarga (archivos externos y scripts inline, con gzip) y hice clic en el botón para confirmar que la hidratación funcionó. Versiones más recientes a diciembre de 2026, instaladas con npm en proyectos separados.

## Cuánto JavaScript descarga el navegador

JavaScript de la página del artículo, con gzip. Cuanto más corta la barra, mejor.

<ul class="bars">
  <li style="--size: 0.5%">
    <span class="bar-label">Eleventy 3.1 <small>script propio de 3 líneas</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">0,1 kB</span>
  </li>
  <li style="--size: 10.8%">
    <span class="bar-label">Astro 7.5 <small>1 isla Svelte 5.63</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">15,0 kB</span>
  </li>
  <li style="--size: 24.1%">
    <span class="bar-label">SvelteKit 3.6 <small>Svelte 5.63</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">33,4 kB</span>
  </li>
  <li class="is-current" style="--size: 34.2%">
    <span class="bar-label">Este sitio <small>Astro + islas de tema y chat</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">47,5 kB</span>
  </li>
  <li style="--size: 49.8%">
    <span class="bar-label">Nuxt 4.7 <small>Vue 3.5</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">69,1 kB</span>
  </li>
  <li style="--size: 100%">
    <span class="bar-label">Next.js 16.5 <small>React 19.3, App Router</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">138,7 kB</span>
  </li>
</ul>

<p class="note">Medido en Chrome headless, gzip nivel 9, misma página y mismo componente en todos. Hugo y Jekyll no entraron en la medición, pero generan el mismo HTML con el mismo script que Eleventy. "Este sitio" es la página de este artículo, no el sitio de prueba.</p>

Lo que muestran los números:

- **El mismo componente Svelte cuesta 15 kB en Astro y 33,4 kB en SvelteKit.** En Astro, solo la isla se hidrata. SvelteKit trae el enrutador e hidrata toda la página, incluidos los seis párrafos que nunca van a cambiar.
- **Next.js envía 9 veces el JavaScript de Astro**, incluso exportado como estático: React, el App Router y el payload de los Server Components, que reenvía el contenido de la página en su propio formato.
- **Este sitio queda en 47,5 kB**, de los cuales 25,7 kB son el chat ⚡ y 18,3 kB el runtime de Svelte. Pero el chat carga con `client:idle`, cuando la página ya está en pantalla. En una app de React, el framework entero llega antes de cualquier interacción.

## Cómo funcionan las islas

En Astro, todo componente se convierte en HTML en el build, y el JavaScript solo va al navegador cuando lo pido, con una directiva `client:*`:

```astro
---
import ThemeToggle from '../components/ThemeToggle.svelte';
import ChatBot from '../components/ChatBot.svelte';
import ProjectFilter from '../components/ProjectFilter.svelte';
---
<ThemeToggle client:load />      <!-- en cuanto carga la página -->
<ChatBot client:idle />          <!-- cuando el navegador está inactivo -->
<ProjectFilter client:visible /> <!-- cuando aparece en pantalla -->
```

Sin directiva, el componente se convierte en HTML y nada más: cero JavaScript. Es el caso de las tarjetas, el encabezado y todo el texto de los artículos. Y cada isla puede usar un framework distinto: si algún día quiero un componente de React aquí, convive con los de Svelte.

## Por qué no los otros

- **Jekyll, Hugo y Eleventy:** entregan HTML listo y nada de JavaScript, pero la interactividad queda fuera, en scripts sueltos. Eleventy fue el competidor más fuerte: es el más ligero en todo, pero tendría que integrar Svelte a mano, con el bundler y la hidratación por mi cuenta.
- **SvelteKit, Nuxt y Next.js:** son frameworks de aplicación. Exportados como estáticos funcionan, pero hidratan toda la página, y sus mejores recursos (optimización de imágenes, middleware, revalidación, rutas de API) dependen de un servidor. En GitHub Pages, pagaría el costo sin usar el beneficio.

## Dónde el HTML listo marca la diferencia

Todos los generadores de la comparación entregan HTML completo. Eso importa porque no todo el mundo ejecuta JavaScript. Google [lo ejecuta](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics), así que para él la diferencia es menor de lo que parece. Pero los robots de IA, según un [estudio de Vercel](https://vercel.com/blog/the-rise-of-the-ai-crawler), no lo ejecutan, y las vistas previas de enlaces de WhatsApp y LinkedIn tampoco. Con HTML listo, cada artículo compartido muestra su propio título y descripción.

## ¿Y para quien programa con IA?

Astro no es el campeón aquí: hay más archivos alrededor para que la IA lea que en un blog en Eleventy, y los frameworks cambian en cada versión mayor, lo que hace que la IA se equivoque con código antiguo. Montando esta prueba, SvelteKit 3 rechazó dos cosas que cualquier ejemplo de internet todavía usa (el `svelte.config.js` y el alias `$lib`). A cambio, los artículos son Markdown puro, el formato más barato para que la IA lea y escriba.

## El costo de las dependencias

El JavaScript que descarga el visitante es solo la mitad de la cuenta. La otra mitad es lo que queda instalado en la máquina que hace el build:

<div class="table-wrap">

| Generador | Paquetes instalados | `node_modules` | Build (2 páginas) |
| --- | --- | --- | --- |
| Hugo | Ninguno, un binario único | — | no medido |
| Eleventy 3.1.8 | 128 | 21 MB | 0,9 s |
| SvelteKit 3.6.0 | 47 | 51 MB | 2,3 s |
| Astro 7.5.3 + Svelte | 206 | 173 MB | 2,3 s |
| Nuxt 4.7.1 | 470 | 200 MB | 6,1 s |
| Next.js 16.5.3 | 23 | 360 MB | 2,7 s |

</div>

<p class="note">npm install en proyectos separados, sin nada más que lo necesario para la prueba. Build con caché limpia, mediana de 3 ejecuciones en Windows 11. Con dos páginas, el tiempo mide casi solo el arranque de cada herramienta.</p>

El número de paquetes engaña: Next.js instala solo 23, pero ocupa 360 MB, porque trae el compilador SWC (118 MB) y la biblioteca de imágenes sharp. Nuxt es lo opuesto, con 470 paquetes pequeños. En este aspecto Astro no gana: es el tercero más pesado.

Y cada paquete es una puerta. En 2026, por ejemplo, [paquetes de TanStack](https://github.com/advisories/GHSA-g7cv-rxg3-hmpx) se publicaron con código que robaba credenciales, y [React Server Components](https://github.com/advisories/GHSA-xqc2-xf4c-x3h3) y [Next.js](https://github.com/advisories/GHSA-2464-fhr4-w9xw) tuvieron fallos críticos de ejecución remota. Los dos últimos solo afectan a quien ejecuta un servidor, y un sitio estático no tiene. Pero el build sigue siendo un objetivo, así que lockfile, pocas dependencias y desconfianza de paquetes nuevos siguen siendo válidos.

## Cuándo elegir cada uno

- **Hugo, Jekyll o Eleventy:** sitios de contenido sin nada interactivo, o con tan poco que se puede escribir a mano. El menor costo en todo.
- **Astro:** contenido con algunas partes interactivas, cuando quieres componentes sin enviar el framework entero.
- **SvelteKit, Nuxt o Next.js:** cuando el sitio es, en realidad, una aplicación, con login, datos por usuario o servidor. Es lo que uso en el trabajo.

Para un portafolio con blog en tres idiomas, Astro fue el mejor equilibrio: cada página llega lista, con solo el JavaScript que pedí.
