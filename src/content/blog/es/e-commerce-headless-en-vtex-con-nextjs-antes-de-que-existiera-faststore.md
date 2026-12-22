---
title: "E-commerce headless en VTEX con Next.js, antes de que existiera FastStore"
description: "Cómo cambiamos el CMS Legado de VTEX por un front-end en Next.js, sin SDK ni FastStore, y lo que aprendí resolviendo login, rendimiento y mobile en el camino."
publishedAt: 2026-12-21
locale: es
translationKey: case-suvinil
case: enext
tags: [VTEX, Next.js, Headless, E-commerce]
---

Hoy hablar de una tienda headless en VTEX es casi estándar: existe FastStore, existen SDKs, existen ejemplos. Cuando empezamos el e-commerce de **Suvinil**, entre 2019 y 2021, no existía nada de eso. Este es el relato de cómo fue construir un front-end en **Next.js** sobre VTEX cuando casi nadie lo hacía, y de lo que me llevaría de ese proyecto a cualquier otro.

## Contexto

La tienda funcionaba en el **CMS Legado de VTEX**, el modelo antiguo de templates, controles y placeholders. Funciona, pero cobra su precio en flexibilidad, rendimiento y experiencia de desarrollo: cada evolución de la interfaz se vuelve una pelea con el template.

El proyecto era una cooperación entre **Enext**, donde yo trabajaba, e **ioasys**. Estuve al frente del desarrollo del front-end headless y de la coordinación técnica del equipo: definir los estándares de desarrollo, mantener a todos alineados con ellos y, cuando hacía falta, trabajar de madrugada para que la entrega saliera. Como el enfoque era nuevo para casi todos, parte del trabajo era llevar el conocimiento de VTEX y Next.js al equipo.

## La decisión: Next.js, en una época de desconfianza

En aquella época, mucha gente todavía miraba Next.js con recelo: "es demasiado nuevo", "no hay un caso de e-commerce grande". Yo seguía de cerca a la comunidad y sabía que grandes marcas ya lo tenían en producción.

En vez de defender la idea con diapositivas, **armé una prueba de concepto que funcionaba** y se la mostré al equipo. Respondía casi todas las dudas. Faltaba una: el **login**. Cuando resolví eso (lo cuento más abajo), la presenté a los líderes y arquitectos, y la decisión quedó tomada: el front-end sería **Next.js + Tailwind CSS**, conversando con VTEX por API.

## Arquitectura: todo a mano

No existía un SDK para front-end headless en VTEX, y **FastStore**, que después popularizó las tiendas headless en formato JAMstack, todavía no había surgido. En la práctica:

- **Mapeamos las APIs de VTEX manualmente**, directo de la documentación: catálogo, búsqueda, carrito, sesión.
- **Next.js se encargaba de renderizar** las páginas y servía de capa entre el navegador y VTEX.
- **Los estándares de código y de componentes** los definió el propio equipo, porque no había una referencia lista para seguir.

## El problema más difícil: el login

Lo que más tardó en resolverse fue la autenticación. El login de VTEX depende de cookies ligadas al dominio de la tienda. Con un front-end separado, y sobre todo en el entorno de desarrollo, esas cookies simplemente no llegaban a donde tenían que llegar.

La solución fue poner una **capa intermedia en el propio servidor de Next.js**, para que el navegador viera la tienda y VTEX como un único dominio, también en el entorno de desarrollo. Con eso, la sesión pasó a funcionar como en una tienda tradicional.

Esa fue la pieza que destrabó la aprobación del proyecto. Sin un login confiable, no existe e-commerce.

## El selector de colores

Otra parte que me enorgullece es el **selector de colores de pintura**, un componente complejo, con muchas combinaciones y filtros, que sigue en el sitio hasta hoy. La preocupación era mantener la interacción rápida incluso con muchos datos. Usamos **lodash** y una estrategia de *deep map* para estructurar y recorrer los colores de forma eficiente, y el componente quedó con muy buen rendimiento para la época.

## Mobile de verdad, no solo responsivo

Antes de Enext, trabajé en **Viewit** con sitios **m.** (el famoso "m-punto"): hacíamos un *crawler* en tiempo real de la página Desktop y armábamos una versión acelerada solo para Mobile. La lección que quedó: el celular merece una página pensada para él, no la versión Desktop apretada.

Llevé esa idea a Suvinil. En vez de entregar el mismo código a todos y esconder partes con CSS, el servidor **identifica el dispositivo y entrega una experiencia optimizada para Mobile**, y responsiva para Desktop. Después convertí la técnica en un ejemplo abierto, [nextjs-mobile-first](https://github.com/ganobrega/nextjs-mobile-first), y escribí sobre ella en este blog: [Renderizado Optimizado para Mobile y Responsivo para Desktop en Next.js](/es/blog/renderizado-optimizado-para-mobile-y-responsivo-para-desktop-en-nextjs-9-4/).

## Resultado

El sitio salió al aire con el nuevo front-end y **sigue funcionando en Next.js hasta hoy**, con un equipo con mucha más autonomía para evolucionar la interfaz sin depender del CMS Legado.

Más que eso, el proyecto demostró una tesis cuando todavía era polémica: **se podía hacer e-commerce headless serio sobre VTEX con Next.js**. Poco tiempo después, el propio ecosistema de VTEX siguió ese camino.

## Lo que me llevo de este proyecto

- **Mostrarlo funcionando vence a cualquier argumento.** La prueba de concepto convenció más que cualquier presentación.
- **El riesgo está en los detalles "aburridos".** El login y las cookies casi tumbaron la idea; el renderizado fue la parte fácil.
- **Mobile merece una página pensada para él**, no solo media queries.
- **Liderar también es enseñar.** Buena parte del éxito fue alinear estándares y llevar al equipo junto.

---

*Este caso forma parte de mi [portafolio](/es/portfolio/).*
