---
title: "Como refatorar seu projeto fazendo pouco e melhorando muito"
description: "Dez estratégias para melhorar a qualidade do código com mudanças pontuais, sem precisar de grandes reescritas."
publishedAt: 2026-12-22
locale: pt-br
translationKey: refatorar-fazendo-pouco
category: dica
tags: [Refatoração, Clean Code, Boas práticas]
---

Refatorar um projeto pode parecer uma tarefa complexa, mas com uma abordagem estratégica, é possível melhorar significativamente a qualidade do código com mudanças pontuais e eficazes. Aqui estão algumas dicas para refatorar seu projeto de forma eficiente, fazendo pouco e melhorando muito:

### 1. Identifique Áreas Críticas

- **Code Smells:** Comece identificando "code smells" (maus cheiros de código) como funções muito grandes, nomes de variáveis pouco claros, duplicação de código, ou responsabilidades mal definidas.

  ```ts
  // [!code --:6]
  function calc(d, t) {
    let r = 0;
    for (const x of d) r += x.p * x.q;
    if (t === 2) r = r * 0.9;
    document.querySelector('#total').textContent = r;
  }
  // [!code ++:10]
  const DESCONTO_VIP = 0.1;

  function calcularTotal(itens, clienteVip) {
    const subtotal = itens.reduce((soma, item) => soma + item.preco * item.quantidade, 0);
    return clienteVip ? subtotal * (1 - DESCONTO_VIP) : subtotal;
  }

  function mostrarTotal(total) {
    document.querySelector('#total').textContent = total;
  }
  ```

- **Hotspots:** Concentre-se nas partes do código que são mais usadas ou mais propensas a erros, pois a melhoria aqui trará maior benefício.

  ```sh
  # Os 10 arquivos que mais mudaram no último ano: comece por eles
  git log --since="1 year ago" --name-only --pretty=format: | grep . | sort | uniq -c | sort -rn | head -10
  ```

### 2. Priorize Refatorações Simples

- **Renomeie Variáveis e Funções:** Muitas vezes, uma simples renomeação pode melhorar a legibilidade. Use nomes que descrevam claramente a função ou o valor armazenado.

  ```ts
  // [!code --:2]
  const d = 7;
  const lista = pedidos.filter((p) => p.dias > d);
  // [!code ++:2]
  const PRAZO_EM_DIAS = 7;
  const pedidosAtrasados = pedidos.filter((pedido) => pedido.dias > PRAZO_EM_DIAS);
  ```

- **Extração de Funções:** Se você tem blocos de código repetidos ou trechos muito longos, extraia-os para funções separadas. Isso reduz a complexidade e facilita testes.

  ```ts
  // [!code --:2]
  const preco = 'R$ ' + produto.preco.toFixed(2).replace('.', ',');
  const frete = 'R$ ' + entrega.valor.toFixed(2).replace('.', ',');
  // [!code ++:4]
  const emReais = (valor) => 'R$ ' + valor.toFixed(2).replace('.', ',');

  const preco = emReais(produto.preco);
  const frete = emReais(entrega.valor);
  ```

### 3. Reduza a Complexidade Ciclomática

- **Simplifique Condicionais:** Substitua condicionais aninhadas por guard clauses (cláusulas de guarda), o que pode tornar o código mais linear e fácil de entender. Use métodos como o **early return**.

  ```ts
  function podeComprar(cliente, produto) {
  // [!code --:8]
    if (cliente) {
      if (cliente.ativo) {
        if (produto.estoque > 0) {
          return true;
        }
      }
    }
    return false;
  // [!code ++:3]
    if (!cliente) return false;
    if (!cliente.ativo) return false;
    return produto.estoque > 0;
  }
  ```

- **Elimine Código Morto:** Remova qualquer código que não seja mais necessário ou que nunca é executado. Isso reduz o volume de código e a possibilidade de erros.

  ```ts
  function calcularFrete(peso) {
  // [!code --:4]
    // const taxaAntiga = peso * 3;
    const usarTabelaNova = true;
    if (usarTabelaNova) return peso * 2;
    return peso * 3; // nunca executa
  // [!code ++:1]
    return peso * 2;
  }
  ```

### 4. Modularize e Use Design Patterns

- **Crie Módulos:** Organize o código em módulos independentes, o que facilita a manutenção e a reutilização.

  ```ts
  // [!code --:1]
  // utils.ts: frete, carrinho e todo o resto no mesmo arquivo
  // [!code ++:11]
  // frete.ts
  export function calcularFrete(peso) {
    return peso * 2;
  }

  // carrinho.ts
  import { calcularFrete } from './frete.ts';

  export function totalComFrete(subtotal, peso) {
    return subtotal + calcularFrete(peso);
  }
  ```

- **Use Design Patterns:** Aplique padrões de design (como Singleton, Factory, Strategy) onde apropriado para tornar o código mais robusto e flexível.

  ```ts
  // [!code --:5]
  function calcularTaxa(tipo, valor) {
    if (tipo === 'pix') return 0;
    if (tipo === 'cartao') return valor * 0.03;
    if (tipo === 'boleto') return 2.5;
  }
  // [!code ++:8]
  // Strategy: uma forma de pagamento nova é uma linha nova
  const taxas = {
    pix: () => 0,
    cartao: (valor) => valor * 0.03,
    boleto: () => 2.5,
  };

  const calcularTaxa = (tipo, valor) => taxas[tipo](valor);
  ```

### 5. Teste Continuamente

- **Teste Unitário:** Ao refatorar, garanta que você tenha uma boa cobertura de testes unitários para verificar se as mudanças não introduziram novos bugs.

  ```ts
  import test from 'node:test';
  import assert from 'node:assert/strict';
  import { totalComFrete } from './carrinho.ts';

  // Escreva o teste antes de mexer: ele guarda o comportamento atual
  test('soma o frete ao subtotal', () => {
    assert.equal(totalComFrete(100, 5), 110);
  });
  ```

- **Refatoração Incremental:** Refatore em pequenos passos e rode os testes após cada mudança para garantir que tudo continua funcionando.

  ```sh
  # Um passo, um teste, um commit
  npm test && git commit -am "Renomeia calc para calcularTotal"
  npm test && git commit -am "Extrai mostrarTotal"
  npm test && git commit -am "Remove a tabela de frete antiga"
  ```

### 6. Documente as Mudanças

- **Comentários e Documentação:** Comente o código onde necessário, explicando o porquê das mudanças. Atualize a documentação para refletir as novas estruturas.

  ```ts
  // [!code --:1]
  // multiplica o peso por 2
  // [!code ++:1]
  // A transportadora cobra R$ 2 por quilo, já com o seguro incluído.
  const frete = peso * 2;
  ```

### 7. Automatize a Refatoração

- **Ferramentas de Refatoração:** Utilize ferramentas que automatizam partes da refatoração, como renomear variáveis ou extrair métodos, para acelerar o processo.

  ```sh
  # No VS Code: F2 renomeia em todos os arquivos, e Ctrl+Shift+R mostra as opções de extração

  # No projeto inteiro, com o ast-grep: mostra cada troca e pede confirmação
  npx --package @ast-grep/cli ast-grep run --pattern 'getPreco($ID)' --rewrite 'buscarPreco($ID)' --lang ts --interactive
  ```

### 8. Mantenha o Código Simples

- **Evite Over-Engineering:** Mantenha as soluções simples. A refatoração deve simplificar o código, não torná-lo mais complexo.

  ```ts
  // [!code --:6]
  class SomadorFactory {
    criar() {
      return { somar: (a, b) => a + b };
    }
  }
  const total = new SomadorFactory().criar().somar(subtotal, frete);
  // [!code ++:1]
  const total = subtotal + frete;
  ```

### 9. Revisões de Código

- **Peer Reviews:** Envolva outros desenvolvedores em revisões de código para identificar melhorias que você pode ter perdido.

  ```ts
  // [!code --:1]
  const cliente = clientes.filter((c) => c.id === id)[0];
  // [!code ++:2]
  // Sugestão da revisão: o find para no primeiro e mostra que queremos um só
  const cliente = clientes.find((c) => c.id === id);
  ```

### 10. Foque na Manutenibilidade

- **Pense a Longo Prazo:** Refatore com a visão de facilitar a manutenção futura do código. Estruturas claras e bem definidas tornam o projeto mais sustentável.

  ```ts
  // [!code --:2]
  if (total >= 199) freteGratis = true;
  const aviso = 'Frete grátis a partir de R$ 199';
  // [!code ++:4]
  const FRETE_GRATIS_A_PARTIR_DE = 199;

  const freteGratis = total >= FRETE_GRATIS_A_PARTIR_DE;
  const aviso = `Frete grátis a partir de R$ ${FRETE_GRATIS_A_PARTIR_DE}`;
  ```

Essas abordagens ajudam a refatorar seu projeto de maneira eficaz, melhorando a qualidade do código sem a necessidade de grandes reescritas.
