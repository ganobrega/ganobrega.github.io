---
title: "How to refactor your project by doing little and improving a lot"
description: "Ten strategies to improve code quality with small changes, without big rewrites."
publishedAt: 2026-12-22
locale: en
translationKey: refatorar-fazendo-pouco
category: dica
tags: [Refactoring, Clean Code, Best practices]
---

Refactoring a project can look like a complex task, but with a strategic approach you can significantly improve code quality through small, effective changes. Here are some tips for refactoring your project efficiently, doing little and improving a lot:

### 1. Identify Critical Areas

- **Code Smells:** Start by identifying code smells, such as very large functions, unclear variable names, duplicated code, or poorly defined responsibilities.

  ```ts
  // [!code --:6]
  function calc(d, t) {
    let r = 0;
    for (const x of d) r += x.p * x.q;
    if (t === 2) r = r * 0.9;
    document.querySelector('#total').textContent = r;
  }
  // [!code ++:10]
  const VIP_DISCOUNT = 0.1;

  function calculateTotal(items, isVip) {
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    return isVip ? subtotal * (1 - VIP_DISCOUNT) : subtotal;
  }

  function showTotal(total) {
    document.querySelector('#total').textContent = total;
  }
  ```

- **Hotspots:** Focus on the parts of the code that are used the most or are the most error-prone, because that is where improvement pays off the most.

  ```sh
  # The 10 files that changed the most in the last year: start with them
  git log --since="1 year ago" --name-only --pretty=format: | grep . | sort | uniq -c | sort -rn | head -10
  ```

### 2. Prioritize Simple Refactorings

- **Rename Variables and Functions:** Often, a simple rename is enough to improve readability. Use names that clearly describe the function or the stored value.

  ```ts
  // [!code --:2]
  const d = 7;
  const list = orders.filter((p) => p.days > d);
  // [!code ++:2]
  const DEADLINE_IN_DAYS = 7;
  const lateOrders = orders.filter((order) => order.days > DEADLINE_IN_DAYS);
  ```

- **Extract Functions:** If you have repeated blocks of code or very long passages, extract them into separate functions. This reduces complexity and makes testing easier.

  ```ts
  // [!code --:2]
  const price = '$' + product.price.toFixed(2);
  const shipping = '$' + delivery.cost.toFixed(2);
  // [!code ++:4]
  const toDollars = (amount) => '$' + amount.toFixed(2);

  const price = toDollars(product.price);
  const shipping = toDollars(delivery.cost);
  ```

### 3. Reduce Cyclomatic Complexity

- **Simplify Conditionals:** Replace nested conditionals with guard clauses, which can make the code more linear and easier to understand. Use methods such as **early return**.

  ```ts
  function canBuy(customer, product) {
  // [!code --:8]
    if (customer) {
      if (customer.active) {
        if (product.stock > 0) {
          return true;
        }
      }
    }
    return false;
  // [!code ++:3]
    if (!customer) return false;
    if (!customer.active) return false;
    return product.stock > 0;
  }
  ```

- **Remove Dead Code:** Remove any code that is no longer needed or never runs. This reduces the amount of code and the chance of errors.

  ```ts
  function calculateShipping(weight) {
  // [!code --:4]
    // const oldRate = weight * 3;
    const useNewTable = true;
    if (useNewTable) return weight * 2;
    return weight * 3; // never runs
  // [!code ++:1]
    return weight * 2;
  }
  ```

### 4. Modularize and Use Design Patterns

- **Create Modules:** Organize the code into independent modules, which makes maintenance and reuse easier.

  ```ts
  // [!code --:1]
  // utils.ts: shipping, cart, and everything else in the same file
  // [!code ++:11]
  // shipping.ts
  export function calculateShipping(weight) {
    return weight * 2;
  }

  // cart.ts
  import { calculateShipping } from './shipping.ts';

  export function totalWithShipping(subtotal, weight) {
    return subtotal + calculateShipping(weight);
  }
  ```

- **Use Design Patterns:** Apply design patterns (such as Singleton, Factory, and Strategy) where appropriate to make the code more robust and flexible.

  ```ts
  // [!code --:5]
  function calculateFee(type, amount) {
    if (type === 'transfer') return 0;
    if (type === 'card') return amount * 0.03;
    if (type === 'invoice') return 2.5;
  }
  // [!code ++:8]
  // Strategy: a new payment method is a new line
  const fees = {
    transfer: () => 0,
    card: (amount) => amount * 0.03,
    invoice: () => 2.5,
  };

  const calculateFee = (type, amount) => fees[type](amount);
  ```

### 5. Test Continuously

- **Unit Tests:** When refactoring, make sure you have good unit test coverage to check that the changes did not introduce new bugs.

  ```ts
  import test from 'node:test';
  import assert from 'node:assert/strict';
  import { totalWithShipping } from './cart.ts';

  // Write the test before touching anything: it records the current behavior
  test('adds shipping to the subtotal', () => {
    assert.equal(totalWithShipping(100, 5), 110);
  });
  ```

- **Incremental Refactoring:** Refactor in small steps and run the tests after each change to make sure everything still works.

  ```sh
  # One step, one test, one commit
  npm test && git commit -am "Rename calc to calculateTotal"
  npm test && git commit -am "Extract showTotal"
  npm test && git commit -am "Remove the old shipping table"
  ```

### 6. Document the Changes

- **Comments and Documentation:** Comment the code where needed, explaining the reason for the changes. Update the documentation to reflect the new structures.

  ```ts
  // [!code --:1]
  // multiplies the weight by 2
  // [!code ++:1]
  // The carrier charges $2 per kilo, insurance included.
  const shipping = weight * 2;
  ```

### 7. Automate Refactoring

- **Refactoring Tools:** Use tools that automate parts of the refactoring, such as renaming variables or extracting methods, to speed up the process.

  ```sh
  # In VS Code: F2 renames across all files, and Ctrl+Shift+R shows the extraction options

  # Across the whole project, with ast-grep: shows each change and asks for confirmation
  npx --package @ast-grep/cli ast-grep run --pattern 'getPrice($ID)' --rewrite 'fetchPrice($ID)' --lang ts --interactive
  ```

### 8. Keep the Code Simple

- **Avoid Over-Engineering:** Keep solutions simple. Refactoring should simplify the code, not make it more complex.

  ```ts
  // [!code --:6]
  class AdderFactory {
    create() {
      return { add: (a, b) => a + b };
    }
  }
  const total = new AdderFactory().create().add(subtotal, shipping);
  // [!code ++:1]
  const total = subtotal + shipping;
  ```

### 9. Code Reviews

- **Peer Reviews:** Involve other developers in code reviews to identify improvements you may have missed.

  ```ts
  // [!code --:1]
  const customer = customers.filter((c) => c.id === id)[0];
  // [!code ++:2]
  // Review suggestion: find stops at the first match and shows we want only one
  const customer = customers.find((c) => c.id === id);
  ```

### 10. Focus on Maintainability

- **Think Long Term:** Refactor with future maintenance in mind. Clear, well-defined structures make the project more sustainable.

  ```ts
  // [!code --:2]
  if (total >= 199) freeShipping = true;
  const notice = 'Free shipping from $199';
  // [!code ++:4]
  const FREE_SHIPPING_FROM = 199;

  const freeShipping = total >= FREE_SHIPPING_FROM;
  const notice = `Free shipping from $${FREE_SHIPPING_FROM}`;
  ```

These approaches help you refactor your project effectively, improving code quality without the need for big rewrites.
