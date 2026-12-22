---
title: "Te están haciendo creer que JavaScript es peor"
description: "Una industria que tardó años en formarse y sostuvo el comercio en la pandemia se volvió, de repente, cosa de aficionados. ¿Quién gana con eso?"
publishedAt: 2026-12-22
locale: es
translationKey: javascript-pior
category: opiniao
tags: [JavaScript, TypeScript, Seguridad, Carrera, E-commerce]
---

"Es lento." "Es un lenguaje de juguete." "Reescríbelo en otra cosa."

Si trabajas con JavaScript o TypeScript, ya lo has oído. Y, de tanto oírlo, quizás ya empezaste a creerlo.

## Lo que construyó esta industria

JavaScript nació para dar vida a las páginas. Con Node.js, npm y React, se volvió una industria: tiendas, bancos, paneles, aplicaciones. Tardó más de diez años.

Entonces llegó la pandemia. El comercio cerró las puertas, y la gente se fue a comprar en una pantalla. En Brasil, el e-commerce [creció un 41% en 2020](https://www.meioemensagem.com.br/home/marketing/2021/03/26/e-commerce-cresce-41-no-brasil-em-2020.html). En Estados Unidos, las vacantes de desarrollo [se multiplicaron por más de dos](https://fredblog.stlouisfed.org/2023/03/was-there-a-tech-hiring-bubble/) hasta comienzos de 2022.

Y la pantalla en la que pasó todo eso ejecuta JavaScript. Mucha gente ganó dinero. Mucha gente ganó una profesión.

## Quién gana cuando cambias

Mi lectura: una industria madura no genera novedad. El curso ya se vendió, la herramienta ya se eligió, el equipo ya sabe trabajar.

Para vender la siguiente, hay que **convencerte de que la actual no sirve**.

Quien lo cree paga dos veces: tira a la basura años de experiencia y vuelve al final de la fila, como principiante. Quien vende el curso, la consultoría y la reescritura no pierde nada.

No necesito imaginar un plan secreto para eso. Basta con mirar quién se beneficia de tu inseguridad.

## Lo que dicen los números

TypeScript es el [lenguaje más usado de GitHub](https://www.techrepublic.com/article/news-github-octoverse-2026-typescript-rust/) por segundo año seguido. JavaScript es el tercero.

Para un lenguaje que dicen que está en las últimas, es bastante gente.

## Dónde pierde JavaScript de verdad

Tiene límites, y fingir que no los tiene sería hacer la misma propaganda, solo que al revés.

- **Procesamiento pesado.** El compilador de TypeScript [se reescribió en Go](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/) este año y quedó unas diez veces más rápido.
- **Mucho cálculo por solicitud.** En la [prueba que hice](/es/blog/no-confies-en-benchmarks-de-hello-world/), Node.js quedó muy por detrás de Rust al sumar miles de pedidos.

Solo que, en la misma prueba, bastó una espera de 20 ms, como la de una base de datos, para que pasara del **90% del más rápido**.

La mayoría de los sistemas pasa el día esperando a la base de datos. Tu tienda, tu panel y tu formulario no son un compilador.

## ¿Y los exploits y las CVE?

Es el argumento más fuerte contra JavaScript, y es verdadero.

En diciembre de 2025, React recibió la peor nota posible: la [CVE-2025-55182](https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components), **10 de 10**. Bastaba una solicitud para ejecutar código en el servidor, sin contraseña. Afectó a quienes usaban React Server Components; quienes usaban React solo en el navegador quedaron fuera.

Y 2026 fue el año de los paquetes secuestrados. Solo que no fue únicamente en npm:

| Cuándo | Dónde | Qué pasó |
| --- | --- | --- |
| Marzo | Python | [LiteLLM y Telnyx](https://blog.pypi.org/posts/2026-04-02-incident-report-litellm-telnyx-supply-chain-attack/) publicados con un ladrón de contraseñas |
| Marzo | JavaScript | Dos versiones de [axios](https://github.com/axios/axios/issues/10604) comprometidas |
| Mayo | JavaScript | [84 versiones maliciosas](https://tanstack.com/blog/npm-supply-chain-compromise-postmortem) en 42 paquetes de TanStack, en seis minutos |
| Agosto | Rust | [arrayref y otros dos](https://blog.rust-lang.org/2026/08/20/supply-chain-attack-on-arrayref/) descargaban código malicioso durante el build |

El compilador de Rust evita errores de memoria. No evita que alguien robe la cuenta de quien publica el paquete. **El ataque no es contra el lenguaje, es contra la confianza** que tienes en la dependencia.

npm es el blanco preferido porque es el más grande, y porque instalamos paquetes para todo. Esa parte es culpa nuestra, y tiene arreglo:

- **Espera un día.** Los paquetes de TanStack se descubrieron en menos de media hora; los de Rust se retiraron en menos de dos. [pnpm](https://pnpm.io/supply-chain-security) ya espera 24 horas por defecto antes de instalar una versión nueva.
- **No dejes que un paquete ejecute scripts en la instalación.** pnpm también lo bloquea ya.
- **Actualiza rápido cuando salga una CVE.** Esperar vale para las novedades, no para las correcciones.
- **Instala menos.** El paquete que no tienes no puede ser secuestrado.

Reescribir todo en otro lenguaje no está en la lista. Cambiarías de fila, no de problema.

## Cuándo cambiar

Cambia cuando hayas **medido** el problema y el lenguaje fuera la causa. Aprende otro porque tienes curiosidad, porque abre una vacante o porque es divertido. A mí mismo me gustan [Zig y Lua](/es/blog/rust-se-volvio-negocio-zig-y-lua-merecian-el-escenario/).

Solo no cambies por vergüenza.

Cambiar porque el problema lo pide es ingeniería. Cambiar porque te hicieron sentir menos es **marketing**.
