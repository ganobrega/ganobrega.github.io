# ganobrega.github.io

Portfólio e blog multilíngue construído com Astro e ilhas Svelte.

## Desenvolvimento

```sh
pnpm install
pnpm dev
```

## Conteúdo

- Posts: `src/content/blog/{pt-br,en,es}` (publicados em `/<idioma>/posts/`)
- Projetos open-source e cases: `src/data/projects.ts`
- Projetos da Nobrega.Tech: `src/data/company-projects.ts`
- Textos da interface: `src/lib/i18n.ts`

Traduções do mesmo post devem compartilhar o campo `translationKey`. Um post com `case: <slug>` no frontmatter vira um case da empresa de mesmo slug em `cases`.

### Rascunhos

Rascunhos ficam em `drafts/`, fora do git (ver `.gitignore`), para não aparecerem no repositório público. Para publicar, mova o arquivo para `src/content/blog/<idioma>/`. Cases que ainda não podem ser divulgados ficam em `DRAFT_CASES`, em `src/data/projects.ts`.

## Publicação

O workflow `.github/workflows/deploy.yml` compila e publica o site no GitHub Pages após cada push para `main`. Em **Settings → Pages**, selecione **GitHub Actions** como fonte.
