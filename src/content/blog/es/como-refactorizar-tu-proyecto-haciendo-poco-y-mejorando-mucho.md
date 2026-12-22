---
title: "Cómo refactorizar tu proyecto haciendo poco y mejorando mucho"
description: "Diez estrategias para mejorar la calidad del código con cambios puntuales, sin necesidad de grandes reescrituras."
publishedAt: 2026-12-22
locale: es
translationKey: refatorar-fazendo-pouco
category: dica
tags: [Refactorización, Clean Code, Buenas prácticas]
---

Refactorizar un proyecto puede parecer una tarea compleja, pero con un enfoque estratégico es posible mejorar mucho la calidad del código con cambios puntuales y eficaces. Aquí tienes algunos consejos para refactorizar tu proyecto de forma eficiente, haciendo poco y mejorando mucho:

### 1. Identifica Áreas Críticas

- **Code Smells:** Empieza identificando "code smells" (malos olores del código), como funciones muy grandes, nombres de variables poco claros, código duplicado o responsabilidades mal definidas.

  ```ts
  // [!code --:6]
  function calc(d, t) {
    let r = 0;
    for (const x of d) r += x.p * x.q;
    if (t === 2) r = r * 0.9;
    document.querySelector('#total').textContent = r;
  }
  // [!code ++:10]
  const DESCUENTO_VIP = 0.1;

  function calcularTotal(productos, clienteVip) {
    const subtotal = productos.reduce((suma, producto) => suma + producto.precio * producto.cantidad, 0);
    return clienteVip ? subtotal * (1 - DESCUENTO_VIP) : subtotal;
  }

  function mostrarTotal(total) {
    document.querySelector('#total').textContent = total;
  }
  ```

- **Hotspots:** Concéntrate en las partes del código que más se usan o que son más propensas a errores, porque ahí la mejora traerá más beneficio.

  ```sh
  # Los 10 archivos que más cambiaron en el último año: empieza por ellos
  git log --since="1 year ago" --name-only --pretty=format: | grep . | sort | uniq -c | sort -rn | head -10
  ```

### 2. Prioriza Refactorizaciones Simples

- **Renombra Variables y Funciones:** Muchas veces, un simple cambio de nombre puede mejorar la legibilidad. Usa nombres que describan con claridad la función o el valor guardado.

  ```ts
  // [!code --:2]
  const d = 7;
  const lista = pedidos.filter((p) => p.dias > d);
  // [!code ++:2]
  const PLAZO_EN_DIAS = 7;
  const pedidosAtrasados = pedidos.filter((pedido) => pedido.dias > PLAZO_EN_DIAS);
  ```

- **Extracción de Funciones:** Si tienes bloques de código repetidos o fragmentos muy largos, extráelos a funciones separadas. Eso reduce la complejidad y facilita las pruebas.

  ```ts
  // [!code --:2]
  const precio = producto.precio.toFixed(2).replace('.', ',') + ' €';
  const envio = entrega.costo.toFixed(2).replace('.', ',') + ' €';
  // [!code ++:4]
  const enEuros = (valor) => valor.toFixed(2).replace('.', ',') + ' €';

  const precio = enEuros(producto.precio);
  const envio = enEuros(entrega.costo);
  ```

### 3. Reduce la Complejidad Ciclomática

- **Simplifica Condicionales:** Sustituye los condicionales anidados por guard clauses (cláusulas de guarda), lo que puede hacer el código más lineal y fácil de entender. Usa métodos como el **early return**.

  ```ts
  function puedeComprar(cliente, producto) {
  // [!code --:8]
    if (cliente) {
      if (cliente.activo) {
        if (producto.stock > 0) {
          return true;
        }
      }
    }
    return false;
  // [!code ++:3]
    if (!cliente) return false;
    if (!cliente.activo) return false;
    return producto.stock > 0;
  }
  ```

- **Elimina Código Muerto:** Quita cualquier código que ya no sea necesario o que nunca se ejecute. Eso reduce el volumen de código y la posibilidad de errores.

  ```ts
  function calcularEnvio(peso) {
  // [!code --:4]
    // const tarifaAntigua = peso * 3;
    const usarTablaNueva = true;
    if (usarTablaNueva) return peso * 2;
    return peso * 3; // nunca se ejecuta
  // [!code ++:1]
    return peso * 2;
  }
  ```

### 4. Modulariza y Usa Design Patterns

- **Crea Módulos:** Organiza el código en módulos independientes, lo que facilita el mantenimiento y la reutilización.

  ```ts
  // [!code --:1]
  // utils.ts: envío, carrito y todo lo demás en el mismo archivo
  // [!code ++:11]
  // envio.ts
  export function calcularEnvio(peso) {
    return peso * 2;
  }

  // carrito.ts
  import { calcularEnvio } from './envio.ts';

  export function totalConEnvio(subtotal, peso) {
    return subtotal + calcularEnvio(peso);
  }
  ```

- **Usa Design Patterns:** Aplica patrones de diseño (como Singleton, Factory y Strategy) donde corresponda para que el código sea más robusto y flexible.

  ```ts
  // [!code --:5]
  function calcularComision(tipo, valor) {
    if (tipo === 'transferencia') return 0;
    if (tipo === 'tarjeta') return valor * 0.03;
    if (tipo === 'factura') return 2.5;
  }
  // [!code ++:8]
  // Strategy: una forma de pago nueva es una línea nueva
  const comisiones = {
    transferencia: () => 0,
    tarjeta: (valor) => valor * 0.03,
    factura: () => 2.5,
  };

  const calcularComision = (tipo, valor) => comisiones[tipo](valor);
  ```

### 5. Prueba Continuamente

- **Pruebas Unitarias:** Al refactorizar, asegúrate de tener una buena cobertura de pruebas unitarias para verificar que los cambios no introdujeron nuevos bugs.

  ```ts
  import test from 'node:test';
  import assert from 'node:assert/strict';
  import { totalConEnvio } from './carrito.ts';

  // Escribe la prueba antes de tocar nada: guarda el comportamiento actual
  test('suma el envío al subtotal', () => {
    assert.equal(totalConEnvio(100, 5), 110);
  });
  ```

- **Refactorización Incremental:** Refactoriza en pasos pequeños y ejecuta las pruebas después de cada cambio para asegurarte de que todo sigue funcionando.

  ```sh
  # Un paso, una prueba, un commit
  npm test && git commit -am "Renombra calc a calcularTotal"
  npm test && git commit -am "Extrae mostrarTotal"
  npm test && git commit -am "Quita la tabla de envío antigua"
  ```

### 6. Documenta los Cambios

- **Comentarios y Documentación:** Comenta el código donde haga falta, explicando el porqué de los cambios. Actualiza la documentación para reflejar las nuevas estructuras.

  ```ts
  // [!code --:1]
  // multiplica el peso por 2
  // [!code ++:1]
  // La transportadora cobra 2 € por kilo, con el seguro incluido.
  const envio = peso * 2;
  ```

### 7. Automatiza la Refactorización

- **Herramientas de Refactorización:** Usa herramientas que automaticen partes de la refactorización, como renombrar variables o extraer métodos, para acelerar el proceso.

  ```sh
  # En VS Code: F2 renombra en todos los archivos, y Ctrl+Shift+R muestra las opciones de extracción

  # En todo el proyecto, con ast-grep: muestra cada cambio y pide confirmación
  npx --package @ast-grep/cli ast-grep run --pattern 'getPrecio($ID)' --rewrite 'buscarPrecio($ID)' --lang ts --interactive
  ```

### 8. Mantén el Código Simple

- **Evita el Over-Engineering:** Mantén las soluciones simples. La refactorización debe simplificar el código, no hacerlo más complejo.

  ```ts
  // [!code --:6]
  class SumadorFactory {
    crear() {
      return { sumar: (a, b) => a + b };
    }
  }
  const total = new SumadorFactory().crear().sumar(subtotal, envio);
  // [!code ++:1]
  const total = subtotal + envio;
  ```

### 9. Revisiones de Código

- **Peer Reviews:** Involucra a otros desarrolladores en las revisiones de código para identificar mejoras que se te hayan escapado.

  ```ts
  // [!code --:1]
  const cliente = clientes.filter((c) => c.id === id)[0];
  // [!code ++:2]
  // Sugerencia de la revisión: find se detiene en el primero y muestra que queremos uno solo
  const cliente = clientes.find((c) => c.id === id);
  ```

### 10. Enfócate en la Mantenibilidad

- **Piensa a Largo Plazo:** Refactoriza pensando en facilitar el mantenimiento futuro del código. Las estructuras claras y bien definidas hacen el proyecto más sostenible.

  ```ts
  // [!code --:2]
  if (total >= 199) envioGratis = true;
  const aviso = 'Envío gratis desde 199 €';
  // [!code ++:4]
  const ENVIO_GRATIS_DESDE = 199;

  const envioGratis = total >= ENVIO_GRATIS_DESDE;
  const aviso = `Envío gratis desde ${ENVIO_GRATIS_DESDE} €`;
  ```

Estos enfoques ayudan a refactorizar tu proyecto de manera eficaz, mejorando la calidad del código sin necesidad de grandes reescrituras.
