---
title: "VTEXP — La herramienta para quien trabaja con VTEX"
description: "Una extensión open source que mejora la experiencia de desarrolladores y de quienes gestionan tiendas en la plataforma VTEX."
publishedAt: 2020-10-10
updatedAt: 2021-12-16
locale: es
translationKey: vtexp
category: ferramenta
tags: [VTEX, Open Source, Web Development, Productividad, Front End Development]
---

![VTEXP](/blog/vtexp/cover.png)

VTEXP es una extensión que mejora la experiencia de desarrolladores e incluso de las personas que se encargan de gestionar la plataforma.

Existen extensiones para mejorar tu experiencia en otros sitios, como Netflix Party, Picture-in-Picture Extension e incluso las que personalizan la página de inicio del navegador. Con esa misma idea se creó [VTEXP](https://vtexp.now.sh/), para mejorar la experiencia en la plataforma con herramientas que facilitan la gestión del e-commerce.

## Proyecto Open Source en GitHub

VTEXP nació como open source. Lo creé para facilitar el día a día de los programadores y programadoras que desarrollan en VTEX. El repositorio está disponible en GitHub: entra y contribuye con sugerencias o mejoras en el código ❤️, o apoya mi trabajo con una estrellita ⭐️ en el repositorio.

> **[ganobrega/vtexp](https://github.com/ganobrega/vtexp)** — A Browser extension for a better VTEX EXPerience.

## ¿En qué ayuda VTEXP?

Convivir con el desarrollo en VTEX aporta conocimientos técnicos que muchas veces solo adquirimos con la experiencia de otras personas, o en situaciones técnicas en las que hay que buscar en Google. Por eso pensé en problemas cotidianos cuya solución me facilitaría la vida como programador y ayudaría a personas sin perfil técnico a usar la plataforma.

### Menú de Atajos

Para gestionar una cuenta en la plataforma usamos el enlace del Panel Administrativo: `https://abcde.myvtex.com/admin`. Es muy molesto cambiar el enlace a cada rato y dejar solo `/admin` para entrar al panel e interactuar con el menú.

Pensando en ese problema, tenemos un menú interactivo más simple y fácil para navegar rápidamente entre las páginas del panel.

![Menú de atajos de VTEXP](/blog/vtexp/menu-atalhos.gif)

**Como el menú del Panel Administrativo es un poco confuso**, decidí mapear las páginas que más interesaban y crear un menú nuevo. Así la navegación quedó más clara.

### Limpiar la Caché

Si trabajas en una agencia, ¿alguna vez te pidieron limpiar la caché del navegador? ¿O esperar unos minutitos a que aparezca un cambio en el sitio?

Pues sí, tenemos la **terrible caché de mil años.** En realidad no es un problema. La caché es muy buena para el usuario y para la plataforma. Pero existen dos tipos de caché.

La **caché del servidor** y la **caché del navegador**.

La caché del navegador es un recurso que guarda archivos del sitio, como imágenes, JavaScript y CSS, para que la navegación sea más rápida, sin tener que descargarlos de nuevo.

La caché del servidor, en cambio, está en los servidores y sirve para entregar más rápido el código fuente de las páginas. Por eso, cualquier cambio en el cuerpo de la página tarda un tiempo en procesarse y volver a guardarse en caché.

Para limpiar la caché del navegador podemos usar `ctrl + shift + R`, o poner el signo de interrogación y `v=123` al final del enlace del sitio, por ejemplo: `https://abcde.com.br/?v=1234`. Eso se llama versionado por [Query String](https://en.wikipedia.org/wiki/Query_string).

Ahora, un truco para **limpiar la caché del servidor y obligarlo a enviar una nueva versión de la página**: agregar a la [Query String](https://en.wikipedia.org/wiki/Query_string) el parámetro `utm_source`, como en este ejemplo: `https://abcde.com.br/?utm_source=1234`

**Ahora lo mejor. ¡VTEXP te lo pone fácil!**
El botón **Limpar Cache** (limpiar caché) limpia la caché del servidor y te ahorra tiempo 😉.

![Botón de limpiar caché en el encabezado](/blog/vtexp/limpar-cache.png)

### Modo Dispositivo

Según el proyecto, el sitio **Mobile** y el **Desktop** están separados. Este [artículo](https://www.webcis.com.br/diferenca-entre-site-responsivo-e-site-mobile.html) (en portugués) explica mejor esa separación.

Básicamente, para ver el sitio en modo Mobile tenemos que agregar el parámetro `?mobile=4&uam=true` a la [Query String](https://en.wikipedia.org/wiki/Query_string).

También existe el modo Tablet, con los parámetros `?mobile=3&uam=true`.

Para salir del modo Mobile/Tablet y volver al modo Desktop, podemos quitar los parámetros anteriores y poner solo `?uam=false`.

**O…** puedes usar la barra de dispositivos y cambiar de modo con facilidad.

![Barra de dispositivos de VTEXP](/blog/vtexp/modo-dispositivo.gif)

## ¿Ya se acabó? Calma, ¡todavía hay más!

La extensión es realmente pequeña, pero facilita el trabajo del día a día. Esta es apenas la versión 1.0, lo que significa que el proyecto acaba de nacer.

Se agregarán más funcionalidades con el tiempo, pero solo para saciar la curiosidad, estas son algunas de las que vienen:

- Historial de acciones (con la posibilidad de revertir cambios)
- Seguimiento en tiempo real de los colaboradores que usan el panel
- Personalización del panel con mejoras
- Marcadores de cuentas

## Instalación

Visita la página oficial de la extensión en el enlace de abajo para saber más sobre cómo instalarla y usarla.

> **[VTEXP](https://vtexp.now.sh/)** — La extensión que mejora tu experiencia en la plataforma VTEX.

¡Un fuerte abrazo y hasta el próximo artículo! 😁
