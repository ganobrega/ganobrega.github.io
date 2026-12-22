import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({
    base: '.',
    // Os rascunhos de drafts/ só entram no `pnpm dev`; o build nem chega a ler a pasta.
    pattern: ['src/content/blog/**/*.{md,mdx}', ...(import.meta.env.DEV ? ['drafts/blog/**/*.{md,mdx}'] : [])],
    generateId: ({ entry }) => entry.replace(/^src\/content\/blog\//, '').replace(/\.mdx?$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    locale: z.enum(['pt-br', 'en', 'es']),
    translationKey: z.string(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    /** Rascunho quase pronto para publicar: ganha o selo "Revisado" e entra no filtro "Prontos" do `pnpm dev`. */
    reviewed: z.boolean().default(false),
    /** Slug da empresa em src/data/projects.ts (cases): o artigo vira um case dela. Uma empresa pode ter vários. */
    case: z.string().optional(),
    category: z.enum(['tutorial', 'dica', 'analise', 'ferramenta', 'opiniao', 'politica', 'pessoal']).optional(), // selo do post; cases usam `case`
    /** Conteúdo que não vale mais como referência: `true` mostra o selo; um texto também vira o aviso no topo do artigo. */
    outdated: z.union([z.boolean(), z.string()]).optional(),
  }),
});

export const collections = { blog };
