import { defineConfig, fontProviders } from 'astro/config';

import sitemap from '@astrojs/sitemap';
import svelte from '@astrojs/svelte';
import { transformerNotationDiff } from '@shikijs/transformers';
import tailwindcss from '@tailwindcss/vite';

// Artigos publicados em /posts/ (e antes em /blog/) que mudaram de endereço: [idioma, slug antigo, slug novo].
const movedPosts = [
  ['en', 'why-astro', 'why-i-chose-astro-svelte-for-my-personal-site'],
  ['en', 'why-i-chose-astro-for-my-personal-site', 'why-i-chose-astro-svelte-for-my-personal-site'],
  ['es', 'por-que-astro', 'por-que-elegi-astro-svelte-para-mi-sitio-personal'],
  ['es', 'por-que-elegi-astro-para-mi-sitio-personal', 'por-que-elegi-astro-svelte-para-mi-sitio-personal'],
  ['pt-br', 'case-sams-club-checkout', 'um-checkout-vtex-moderno-em-dois-arquivos-com-preact-vite-e-tailwind'],
  ['pt-br', 'case-suvinil', 'e-commerce-headless-na-vtex-com-nextjs-antes-de-existir-faststore'],
  ['pt-br', 'por-que-astro', 'por-que-escolhi-astro-svelte-para-meu-site-pessoal'],
  ['pt-br', 'por-que-escolhi-astro-para-meu-site-pessoal', 'por-que-escolhi-astro-svelte-para-meu-site-pessoal'],
  ['pt-br', 'renderizacao-otimizada-mobile-responsiva-desktop-nextjs', 'renderizacao-otimizada-para-mobile-e-responsiva-para-desktop-no-nextjs-9-4'],
  ['pt-br', 'vtexp-a-ferramenta-para-quem-trabalha-com-vtex', 'vtexp-a-ferramenta-para-quem-trabalha-com-vtex'],
];

export default defineConfig({
  site: 'https://ganobrega.github.io',
  output: 'static',
  redirects: Object.fromEntries([
    // As listas antigas: /contents/ e /posts/ viraram /blog/.
    ...['pt-br', 'en', 'es'].flatMap((lang) => ['contents', 'posts'].map((section) => [`/${lang}/${section}/`, `/${lang}/blog/`])),
    ...movedPosts.flatMap(([lang, from, to]) => ['posts', 'blog'].map((section) => [`/${lang}/${section}/${from}/`, `/${lang}/blog/${to}/`])).filter(([from, to]) => from !== to),
  ]),
  integrations: [
    svelte(),
    sitemap({
      // Fora do sitemap: a raiz e /projects/ só redirecionam; /share/ é a página dos anúncios.
      filter: (page) => !/^https:\/\/ganobrega\.github\.io\/$|\/projects\/$|\/share\/$|\/xp\//.test(page),
      i18n: { defaultLocale: 'pt-br', locales: { 'pt-br': 'pt-BR', en: 'en', es: 'es' } },
    }),
  ],
  // Fontes da Fontsource: o Astro baixa no build e serve pelo próprio site (/_astro/fonts/),
  // com preload e um fallback com métricas ajustadas, o que reduz o layout shift.
  fonts: [
    { provider: fontProviders.fontsource(), name: 'Bricolage Grotesque', cssVariable: '--font-bricolage', weights: ['200 800'], styles: ['normal'], subsets: ['latin', 'latin-ext'], fallbacks: ['sans-serif'] },
    { provider: fontProviders.fontsource(), name: 'JetBrains Mono', cssVariable: '--font-jetbrains', weights: ['100 800'], styles: ['normal'], subsets: ['latin', 'latin-ext'], fallbacks: ['monospace'] },
  ],
  // Antes e depois nos blocos de código: um comentário [!code --:3] ou [!code ++:3] marca as 3 linhas seguintes.
  // Os nomes das classes são nossos porque `diff`, o padrão, é um componente do daisyUI.
  markdown: {
    shikiConfig: {
      transformers: [transformerNotationDiff({ classLineAdd: 'line-add', classLineRemove: 'line-remove', classActivePre: 'has-diff' })],
    },
  },
  vite: { plugins: [tailwindcss()] },
  // Sem `i18n` do Astro: os idiomas vêm da pasta [lang], e ele daria 404 em /share/, que não tem idioma no endereço.
});
