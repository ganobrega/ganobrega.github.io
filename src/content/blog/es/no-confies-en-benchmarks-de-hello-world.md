---
title: "No confíes en benchmarks de Hello World"
description: "Puse a Go, Rust, C#, Node.js, Bun y Python a responder Hello World. Después les di trabajo de verdad, y el podio cambió."
publishedAt: 2026-12-22
locale: es
translationKey: benchmark-hello-world
category: opiniao
tags: [Benchmark, Go, Rust, "C#", Node.js, Bun, Python, Performance]
---

"¡90 mil solicitudes por segundo!" ¿Respondiendo qué? *Hello World*.

Hice esa prueba con Go, Rust, C#, Node.js, Bun y Python. Después les pedí a los mismos servidores dos cosas que un sistema hace de verdad: sumar 2.000 pedidos en JSON y buscar datos en otro servicio. En cada tarea, 100% es el más rápido:

<div class="race">
  <section>
    <h3>Hello World</h3>
    <p class="is-first"><span>C#</span><i style="--v: 100%"></i><b>100%</b></p>
    <p><span>Go</span><i style="--v: 94%"></i><b>94%</b></p>
    <p><span>Rust</span><i style="--v: 88%"></i><b>88%</b></p>
    <p><span>Bun</span><i style="--v: 55%"></i><b>55%</b></p>
    <p><span>Node.js</span><i style="--v: 49%"></i><b>49%</b></p>
    <p><span>Python</span><i style="--v: 15%"></i><b>15%</b></p>
  </section>
  <section>
    <h3>Sumar 2.000 pedidos</h3>
    <p class="is-first"><span>Rust</span><i style="--v: 100%"></i><b>100%</b></p>
    <p><span>C#</span><i style="--v: 50%"></i><b>50%</b></p>
    <p><span>Bun</span><i style="--v: 34%"></i><b>34%</b></p>
    <p><span>Go</span><i style="--v: 33%"></i><b>33%</b></p>
    <p><span>Node.js</span><i style="--v: 18%"></i><b>18%</b></p>
    <p><span>Python</span><i style="--v: 6%"></i><b>6%</b></p>
  </section>
  <section>
    <h3>Buscar en otro servicio</h3>
    <p class="is-first"><span>Rust</span><i style="--v: 100%"></i><b>100%</b></p>
    <p><span>C#</span><i style="--v: 100%"></i><b>100%</b></p>
    <p><span>Bun</span><i style="--v: 99%"></i><b>99%</b></p>
    <p><span>Go</span><i style="--v: 99%"></i><b>99%</b></p>
    <p><span>Python</span><i style="--v: 96%"></i><b>96%</b></p>
    <p><span>Node.js</span><i style="--v: 94%"></i><b>94%</b></p>
  </section>
</div>

C# ganó el *Hello World*, pegado a Go y a Rust: repetí la prueba, y el orden de los tres cambió. En la suma no hubo empate: Rust hizo el **doble** que C# y **tres veces** más que Go. Quien eligiera por el primer gráfico elegiría mal para el segundo.

Y bastó una espera de 20 ms, algo normal en una base de datos común, para que los seis quedaran casi iguales. Hasta Python, que en la suma hizo solo el 6% de lo que hizo Rust, llegó al **96%**.

## Lo que mide el Hello World

Mide la velocidad de **no hacer nada**. No lee datos, no valida, no espera a nadie. Solo queda el costo de abrir y cerrar una solicitud.

En tu sistema, ese costo es una fracción del tiempo. El resto es base de datos, red y tu propia regla de negocio. Cambiar de lenguaje para ganar medio milisegundo en una respuesta de 20 no cambia nada para quien está esperando.

## Cómo hacer que gane cualquiera

Go, Rust y C# usaron varios núcleos del procesador. Node.js ejecuta el JavaScript en uno solo, y Python, en esta prueba, también. Casi nadie lo cuenta.

Entonces limité Go a **un núcleo**. Mismo código, misma máquina, y bajó de 84 mil a 41 mil solicitudes por segundo: quedó detrás de Node.js, con 44 mil, y de Bun, con 49 mil. Con el mismo límite, C# bajó de 90 mil a 46 mil, y Rust, de 79 mil a 51 mil.

No cambié el lenguaje. Cambié **una línea de configuración**. Quien publica el gráfico elige esa línea.

También está el reloj. C# termina de optimizarse mientras se ejecuta: en los primeros segundos hacía 2.400 sumas por segundo; ya caliente, pasó de 7 mil. En mi primera medición, demasiado corta, perdió hasta contra Node.js. El error era **mío**, no suyo.

## Qué preguntar antes de creer

- ¿Qué **hace** la prueba además de responder?
- ¿**Dónde** se ejecutó, y con cuántos núcleos?
- ¿Esperó a que el programa **entrara en calor**?
- ¿Quien la publicó **gana** algo con el resultado?

La última pregunta explica muchos de los gráficos que circulan. El caso de Rust lo cuento en [Rust se volvió negocio](/es/blog/rust-se-volvio-negocio-zig-y-lua-merecian-el-escenario/).

Vale también para mi prueba. Se ejecutó en mi computadora, y tu sistema no es el mío. Ya vi cambiar el orden [solo por cambiar el lugar donde se ejecuta el código](/es/blog/por-que-no-necesitas-wasm-por-ahora/).

El único benchmark que importa es el de **tu código**, con **tus datos**, donde se va a **ejecutar**.

<p class="note">Solicitudes por segundo, mediana de tres rondas en orden aleatorio, con 32 conexiones simultáneas y un calentamiento de 3 segundos en el Hello World, 7 en la suma y 1 en la búsqueda. Go 1.27, Rust 1.99, .NET 10, Node.js 26, Bun 1.4 y Python 3.12, en Windows, con la configuración predeterminada, con el generador de carga en la misma máquina, de 16 hilos. Rust usa <code>hyper</code>, <code>tokio</code> y <code>serde_json</code>; C#, ASP.NET Core; Python, Uvicorn con <code>httptools</code>, en un proceso, y <code>aiohttp</code> en la búsqueda. Los demás usan solo lo que ya traen. En la búsqueda, el otro servicio espera 20 ms y devuelve 50 pedidos; con 32 conexiones, el techo es de 1.600 solicitudes por segundo para cualquier lenguaje.</p>
