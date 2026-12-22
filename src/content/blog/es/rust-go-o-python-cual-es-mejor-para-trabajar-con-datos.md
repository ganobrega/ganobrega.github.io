---
title: "Rust, Go o Python: ¿cuál es mejor para trabajar con datos?"
description: "Python para explorar, Go para volverse servicio, Rust cuando equivocarse sale caro. Qué cambia entre ellos en hojas de cálculo, CSV, dependencias y validación."
publishedAt: 2026-12-22
locale: es
translationKey: rust-go-python-qual-e-melhor
category: analise
tags: [Rust, Go, Python, XLSX, CSV, Datos, Dependencias]
---

Si la tarea es abrir una hoja de cálculo, corregir columnas y generar otro archivo, yo elegiría **Python**.

Si eso va a convertirse en un servicio que recibe archivos todos los días, **Go**.

Si un dato equivocado puede atravesar el sistema y causar pérdidas, **Rust**.

No hay uno mejor en las tres situaciones. Hay un intercambio entre productividad, dependencias y garantías:

| | Python | Go | Rust |
| --- | --- | --- | --- |
| Hoja de cálculo (XLSX) | el mejor para analizar | el mejor para generar en un servicio | excelente para leer, limitado para editar |
| CSV | pocas líneas de código, más memoria | ya viene en el lenguaje | rápido y tipado |
| Dependencias | fáciles de instalar, difíciles de mantener | pocas | previsibles, pero numerosas |
| Build | casi no hay | rápido | lento |
| Error de tipo | aparece al ejecutar | parte en la compilación | casi todo en la compilación |

## Hojas de cálculo y CSV

**Python** llega primero al resultado. Con `pandas`, leer, cruzar y agrupar son tres líneas. El límite es la memoria: un archivo grande hay que leerlo en bloques o llevarlo a otra herramienta, como Polars.

**Go** lee CSV línea por línea con la biblioteca estándar, así que el consumo de memoria es previsible. Para XLSX, [Excelize](https://xuri.me/excelize/) lee y escribe fórmulas, estilos y gráficos. Requiere más código que pandas y menos trabajo para ponerlo en producción.

**Rust** lleva cada línea del [CSV](https://docs.rs/csv/latest/csv/) directo a una `struct` tipada, y [calamine](https://docs.rs/calamine/latest/calamine/) lee casi todos los formatos de Excel. Para editar una hoja conservando su aspecto, las opciones son más débiles.

## Midiendo la misma tarea

Escribí el mismo programa en los tres: leer un archivo de pedidos, separar los pagados y sumar el total por cliente. Cuanto menor la barra, mejor.

**CSV con 1 millón de líneas, en segundos**

<ul class="bars">
  <li style="--size: 27.9%">
    <span class="bar-label">Go <small>encoding/csv</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">0,19 s</span>
  </li>
  <li style="--size: 30.9%">
    <span class="bar-label">Rust <small>csv + Serde</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">0,21 s</span>
  </li>
  <li style="--size: 100.0%">
    <span class="bar-label">Python <small>pandas</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">0,68 s</span>
  </li>
</ul>

**XLSX con 100 mil líneas, en segundos**

<ul class="bars">
  <li style="--size: 3.8%">
    <span class="bar-label">Rust <small>calamine</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">0,22 s</span>
  </li>
  <li style="--size: 18.9%">
    <span class="bar-label">Python <small>pandas + calamine</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">1,11 s</span>
  </li>
  <li style="--size: 19.5%">
    <span class="bar-label">Go <small>Excelize</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">1,14 s</span>
  </li>
  <li style="--size: 100.0%">
    <span class="bar-label">Python <small>pandas + openpyxl, el predeterminado</small></span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">5,86 s</span>
  </li>
</ul>

**Memoria máxima, leyendo el CSV**

<ul class="bars">
  <li style="--size: 2.6%">
    <span class="bar-label">Rust</span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">5 MB</span>
  </li>
  <li style="--size: 8.2%">
    <span class="bar-label">Go</span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">16 MB</span>
  </li>
  <li style="--size: 100.0%">
    <span class="bar-label">Python</span>
    <span class="bar" aria-hidden="true"></span>
    <span class="bar-value">195 MB</span>
  </li>
</ul>

En el CSV, Go y Rust empatan en la práctica, y Python pierde por medio segundo. En una tarea que ejecutas una sola vez, eso no paga ni el tiempo de escribir el código.

En la hoja de cálculo, la **biblioteca** pesó más que el lenguaje: cambiar una opción en pandas dejó a Python cinco veces más rápido, a la par de Go.

La diferencia que no desaparece es la **memoria**. Pandas carga el archivo entero; Go y Rust van línea por línea.

## Dónde el proyecto empieza a costar

En **Python**, instalar es fácil y reproducir es difícil. Sin un archivo de *lock*, "en mi máquina funciona" aparece pronto.

En **Go**, CSV, JSON, HTTP y pruebas ya vienen listos. El resultado es un binario que se ejecuta sin instalar nada en el servidor.

En **Rust**, `Cargo.lock` fija todo, pero el precio aparece en el build y en el disco: un proyecto simple puede acabar pesando **de 2 a 12 GB** fácilmente. Casi todo queda en la carpeta `target`. `cargo clean` devuelve el espacio, y el build siguiente empieza de cero.

## Quién avisa cuando el dato está mal

En **Python**, una columna puede desaparecer o cambiar de tipo, y solo lo descubres al ejecutar. `pydantic` y `pandera` lo resuelven, siempre que el equipo decida usarlos.

En **Go**, la `struct` deja claro el formato, pero un campo que no llegó se vuelve cero o texto vacío sin avisar. Las reglas corren por tu cuenta.

En **Rust**, lo que puede faltar es `Option` y lo que puede fallar es `Result`. El compilador te obliga a tratar los dos.

Ninguno sabe si la factura cuadra o si el cliente existe. Eso sigue siendo **regla y prueba**, en cualquier lenguaje.

## ¿Cuál elegiría yo?

Si todavía no conozco el problema, empiezo con **Python**. Cuando el formato se estabiliza y la rutina se vuelve infraestructura, evalúo **Go**, que es el mejor equilibrio de los tres. **Rust** desde el inicio, solo cuando rendimiento, memoria o garantía de tipos ya son requisitos, no deseos.

**El mejor lenguaje no es el que procesa más rápido la primera hoja de cálculo. Es el que hace previsible el cambio número cien.**

<p class="note">Mediana de cinco rondas en orden aleatorio, en mi computadora con Windows, contando el tiempo de abrir el programa. CSV de 43 MB y XLSX de 3 MB, con cinco columnas. Python 3.12 con pandas 3.1, Go 1.27 con Excelize 2.11 y Rust 1.99 con calamine 0.40. En el XLSX, calamine en Rust carga la hoja entera.</p>
