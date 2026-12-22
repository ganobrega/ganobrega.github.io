# AGENTS.md

## Padrão dos cases

Um case é um post com `case: <slug>` no frontmatter. Ele conta **a solução aplicada**, não a empresa. Quem lê deve poder usar a ideia em outro projeto, mesmo sem conhecer a marca.

### Título e descrição

- O título diz a solução, a tecnologia ou a restrição que a tornou interessante.
- **Nunca coloque o nome da marca ou do cliente no título nem na descrição.** Nomes de tecnologias e plataformas (VTEX, Next.js, Nuxt) podem e devem aparecer.
- A descrição resume o problema e como ele foi resolvido.

| Evite | Prefira |
| --- | --- |
| `<Marca>: o novo checkout web` | Um checkout VTEX moderno em dois arquivos, com Preact, Vite e Tailwind |
| `<Marca>: uma loja em um mês` | E-commerce headless na VTEX com Next.js, antes de existir FastStore |

### Texto

1. **Abra com o problema técnico ou a restrição**, não com a apresentação da empresa.
2. **Cite a marca só como contexto**, na abertura e em negrito. Sem histórico, tamanho de mercado ou elogios. Repita o nome apenas se a frase não funcionar sem ele.
3. **Explique a solução:** o que foi feito, por que essa escolha e o que ela custou.
4. **Feche com o que serve para outros projetos.**

Subtítulos também falam da solução ("A restrição: dois arquivos"), não da empresa. Links para outros cases usam o assunto como texto ("case de headless com Next.js"), não a marca.

### Fatos

- Não invente números, prazos, decisões, papéis nem tamanho de time. O que faltar vira um comentário `<!-- TODO: … -->` ou `<!-- CONFIRMAR: … -->` no rascunho.
- Cases novos começam em `drafts/blog/<idioma>/`, com `draft: true`.
- Antes de publicar, remova todos os comentários: eles não aparecem na página, mas vão para o HTML público. Confirme também se o nome do cliente pode ser divulgado.
- O nome do arquivo define o endereço e acompanha o título (`um-checkout-vtex-moderno-….md`), também sem a marca. Ao renomear um artigo já publicado, registre o endereço antigo em `movedPosts`, no `astro.config`, para ele redirecionar.
