# ganobrega.github.io

Portfólio e blog multilíngue construído com Astro e ilhas Svelte.

## Desenvolvimento

```sh
pnpm install
pnpm dev
```

## Conteúdo

- Posts: `src/content/blog/{pt-br,en,es}` (publicados em `/<idioma>/blog/`)
- Projetos open-source e cases: `src/data/projects.ts`
- Projetos da Nobrega.Tech: `src/data/company-projects.ts`
- Textos da interface: `src/lib/i18n.ts`

Traduções do mesmo post devem compartilhar o campo `translationKey`. Um post com `case: <slug>` no frontmatter vira um case da empresa de mesmo slug em `cases`.

### Rascunhos

Rascunhos ficam em `drafts/`, fora do git (ver `.gitignore`), para não aparecerem no repositório público. No `pnpm dev` eles aparecem no site com o selo "Rascunho"; o build os ignora. Para publicar, mova o arquivo para `src/content/blog/<idioma>/`. Cases que ainda não podem ser divulgados ficam em `DRAFT_CASES`, em `src/data/projects.ts`.

### Banners (experimental)

- Cada artigo pode ter um desenho em `src/banners/<translationKey>.svg`, com `viewBox="0 0 1200 400"`. Sem o arquivo, a página fica sem banner.
- Use só as cores do tema, como `fill="var(--color-primary)"`: o desenho acompanha o tema claro e o escuro. Evite texto, porque as traduções usam o mesmo arquivo.
- O build gera o PNG de compartilhamento (1200×630) em `/og/<idioma>/<slug>.png`, com o título e o desenho. Artigos sem desenho usam o `_default.svg`.
- Para esconder os banners das páginas, mude `BANNERS_ENABLED` em `src/lib/banner.ts`.

## Publicação

O workflow `.github/workflows/deploy.yml` compila e publica o site no GitHub Pages após cada push para `main`. Em **Settings → Pages**, selecione **GitHub Actions** como fonte.
