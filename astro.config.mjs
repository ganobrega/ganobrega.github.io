import { defineConfig, fontProviders } from 'astro/config';

import sitemap from '@astrojs/sitemap';
import svelte from '@astrojs/svelte';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://ganobrega.github.io',
  output: 'static',
  integrations: [
    svelte(),
    sitemap({
      // Fora do sitemap: a raiz, /projects/ e /blog/ só redirecionam.
      filter: (page) => !/^https:\/\/ganobrega\.github\.io\/$|\/projects\/$|\/blog\/|\/xp\//.test(page),
      i18n: { defaultLocale: 'pt-br', locales: { 'pt-br': 'pt-BR', en: 'en', es: 'es' } },
    }),
  ],
  // Fontes da Fontsource: o Astro baixa no build e serve pelo próprio site (/_astro/fonts/),
  // com preload e um fallback com métricas ajustadas, o que reduz o layout shift.
  fonts: [
    { provider: fontProviders.fontsource(), name: 'Bricolage Grotesque', cssVariable: '--font-bricolage', weights: ['200 800'], styles: ['normal'], subsets: ['latin', 'latin-ext'], fallbacks: ['sans-serif'] },
    { provider: fontProviders.fontsource(), name: 'JetBrains Mono', cssVariable: '--font-jetbrains', weights: ['100 800'], styles: ['normal'], subsets: ['latin', 'latin-ext'], fallbacks: ['monospace'] },
  ],
  vite: { plugins: [tailwindcss()] },
  i18n: {
    defaultLocale: 'pt-br',
    locales: ['pt-br', 'en', 'es'],
    routing: { prefixDefaultLocale: true },
  },
});
