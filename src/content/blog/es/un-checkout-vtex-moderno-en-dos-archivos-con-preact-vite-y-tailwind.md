---
title: "Un checkout VTEX moderno en dos archivos, con Preact, Vite y Tailwind"
description: "Cómo desarrollar un checkout VTEX con componentes, build moderno y CSS utilitario, entregando solo el checkout6-custom.js y el checkout6-custom.css que la plataforma espera."
publishedAt: 2026-12-21
locale: es
translationKey: case-sams-club-checkout
case: grupo-carrefour
tags: [Checkout, VTEX, Preact, Vite, Tailwind CSS]
---

El checkout es la parte más sensible de un e-commerce: ahí es donde la venta ocurre o se pierde. En este caso cuento la solución que usamos en el rediseño del nuevo checkout web de **Sam’s Club**: desarrollar con herramientas modernas y, aun así, entregarle a VTEX solo los dos archivos que acepta.

## La restricción: dos archivos

El checkout de VTEX no es una página que la tienda reescribe desde cero. Es de la plataforma, y la personalización entra por dos archivos que VTEX carga en él: `checkout6-custom.js` y `checkout6-custom.css`.

Escribir todo directamente en esos archivos, a mano, funciona para ajustes pequeños. Para un rediseño completo, se vuelve un archivo enorme, difícil de organizar, probar y mantener. La pregunta era: ¿cómo tener componentes, build y CSS organizado sin salir de ese formato?

## La solución: un proyecto moderno con una salida fija

La idea fue tratar el checkout como una pequeña aplicación, con su propio proyecto y sus propias herramientas, cuyo build genera exactamente los dos archivos que VTEX espera.

- **Vite** hacía el build en modo biblioteca, con nombres de salida fijos: `checkout6-custom.js` y `checkout6-custom.css`.
- **Preact** se encargaba de la interfaz. Con la misma forma de escribir componentes que React y un runtime de pocos kB, pesa poco en un archivo que se carga en cada visita al checkout.
- **Tailwind CSS** generaba los estilos, y el build dejaba en el CSS final solo las clases realmente usadas.

Con el Vite actual, la base de una configuración así se parece a esta:

```js
// vite.config.js
import { defineConfig } from 'vite';
import preact from '@preact/preset-vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [preact(), tailwindcss()],
  build: {
    lib: {
      entry: 'src/main.jsx',
      name: 'CheckoutCustom',
      formats: ['iife'],
      fileName: () => 'checkout6-custom.js',
      cssFileName: 'checkout6-custom',
    },
  },
});
```

El formato `iife` genera un script común, que se ejecuta directo en la página sin necesitar módulos. Es lo que VTEX hace con el archivo: lo carga y lo ejecuta.

## Los desafíos

### Convivir con Checkout.js, hecho en Knockout.js

El checkout de VTEX ya tiene su propia aplicación en marcha: **Checkout.js**, construido en **Knockout.js**. Es el que controla el carrito, la entrega, el pago y la finalización.

En la práctica, nuestro checkout se convirtió en **una pantalla encima del checkout nativo**. Con CSS y JavaScript, ocultamos las partes nativas y renderizamos las nuestras en su lugar. Por debajo, Checkout.js sigue funcionando, y la nueva interfaz conversa con él:

- los componentes en Preact **leen** el **orderForm**, el objeto de VTEX con todo lo que hay en el pedido, y se actualizan cuando cambia;
- las acciones del usuario pasan por las **APIs del propio checkout**, en vez de recrear las reglas;
- las reglas de precio, envío y pago siguen siendo las de la plataforma.

**Puntos positivos**

- **Mantenimiento de UX mucho mejor.** La experiencia queda toda en nuestro código, en componentes, y evolucionar la interfaz no depende del layout de VTEX.
- **Las reglas siguen en la plataforma.** Precio, promociones, envío y validaciones continúan en Checkout.js, sin reimplementar nada.
- **La entrega sigue siendo simple.** Para VTEX, todavía son los dos archivos de siempre.

**Puntos negativos**

- **Dependencia del HTML nativo.** Ocultar las partes nativas exige conocer su estructura. Si VTEX cambia el checkout, algo puede reaparecer o dejar de funcionar.
- **Dos aplicaciones en la misma página.** Knockout y Preact tienen que estar sincronizados, y todo estado nuevo del checkout, como errores, avisos y modales, necesita tratamiento en la capa nueva.
- **Peso de más.** El checkout nativo se sigue cargando por debajo, aunque esté oculto.

### La pantalla de pago: la parte de la “magia”

El pago fue la parte más delicada. Hasta la elección del método, nuestra interfaz conversaba con la API de Checkout.js como en el resto del flujo. Pero, a la hora de pagar de verdad, no rehicimos el formulario: **movimos el div nativo de VTEX** dentro de nuestra pantalla.

Para quien compra, todo parece parte de la interfaz nueva, como por arte de magia. Por detrás, quien recoge los datos y finaliza el pago sigue siendo el componente nativo de VTEX, con sus validaciones y su seguridad. Reimplementar esa etapa traería riesgo sin mejorar la experiencia.

### Venta multi-seller

En el mismo carrito puede haber productos de **orígenes diferentes**. Un ejemplo: el stock de **electrodomésticos** viene del **centro de distribución (CD)**, y no del stock de la tienda, como los demás productos.

Para VTEX, eso es una venta **multi-seller**: cada producto tiene un vendedor y un origen, con sus propias opciones y plazos de entrega. Para quien compra, tiene que ser un solo pedido. El checkout necesitaba:

- mostrar con claridad qué sale de cada origen y cuándo llega;
- presentar las opciones de entrega de cada parte del pedido sin confundir;
- mantener coherentes los totales y el resumen, incluso con el pedido dividido por detrás.

## Por qué funciona

- **Para quien desarrolla,** es un proyecto front-end como cualquier otro: componentes, recarga rápida y CSS utilitario.
- **Para la plataforma,** nada cambia: recibe los mismos dos archivos de siempre, en el lugar de siempre.
- **Para quien compra,** el peso extra es pequeño, porque Preact y Tailwind dejan poco código en el resultado final.

## Lo que llevaría a otros proyectos

Cuando la plataforma impone un formato, se puede respetar el formato en la *salida* sin aceptar sus limitaciones en el *desarrollo*. El mismo razonamiento vale para cualquier lugar que solo acepta un script y una hoja de estilos: widgets, extensiones y páginas de terceros.
