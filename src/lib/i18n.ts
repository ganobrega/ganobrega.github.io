export const locales = ['pt-br', 'en', 'es'] as const;
export const localeNames = { 'pt-br': 'Português', en: 'English', es: 'Español' } as const;
export const localeShort = { 'pt-br': 'PT', en: 'EN', es: 'ES' } as const;
export type Locale = (typeof locales)[number];

export const ui = {
  'pt-br': {
    skip: 'Pular para o conteúdo', work: 'Portfólio', writing: 'Artigos', about: 'Sobre',
    intro: 'Olá, eu sou', role: 'Desenvolvedor Full Stack Sênior',
    lead: 'Novidades de tecnologia, sem entrar no hype. Um olhar conservador e de mercado: o que funciona, quanto custa e para quem vale a pena.', readNews: 'Ler as novidades',
    seeWork: 'Conheça meu trabalho', latest: 'Artigos recentes', allPosts: 'Ver todos os artigos',
    selectedWork: 'Projetos abertos', featuredWork: 'Projetos em destaque', seeAll: 'Ver portfólio completo', filterAll: 'Todos', production: 'em produção', experimental: 'experimental', newBadge: 'novo', openProject: 'código',
    read: 'Ler artigo', minute: 'min de leitura', theme: 'Alternar tema', menu: 'Menu', language: 'Idioma',
    legal: 'Marcas e logotipos pertencem aos seus donos. Os projetos são apresentados com informações públicas; as opiniões são minhas e não representam empregadores ou clientes, atuais ou anteriores.',
    footer: 'Feito com Astro + Svelte · hospedado no GitHub Pages', footerCta: 'Bora construir algo?', talkWhatsapp: 'Chamar no WhatsApp', footerLead: 'Escrevo sobre front-end, e-commerce e ferramentas que facilitam o dia a dia de quem desenvolve.', stack: 'stack', topics: 'escreve sobre', topicsValue: 'web, linguagens, e-commerce, mercado', empty: 'Nenhum projeto nesta categoria.',
    portugueseOnly: '',
    aboutTitle: 'Sobre mim', aboutBody: 'Este é um espaço para apresentar sua trajetória, suas escolhas técnicas e o tipo de problema que você gosta de resolver.',
  },
  en: {
    skip: 'Skip to content', work: 'Portfolio', writing: 'Articles', about: 'About',
    intro: "Hi, I'm", role: 'Senior Full Stack Developer',
    lead: 'Tech news without the hype. A conservative, market-minded view: what works, what it costs, and who it is worth it for.', readNews: 'Read the latest',
    seeWork: 'Explore my work', latest: 'Latest articles', allPosts: 'View all articles',
    selectedWork: 'Open projects', featuredWork: 'Featured projects', seeAll: 'See full portfolio', filterAll: 'All', production: 'in production', experimental: 'experimental', newBadge: 'new', openProject: 'code',
    read: 'Read article', minute: 'min read', theme: 'Toggle theme', menu: 'Menu', language: 'Language',
    legal: 'Brands and trademarks belong to their owners. Projects are shown with public information; opinions are my own and do not represent current or former employers or clients.',
    footer: 'Built with Astro + Svelte · hosted on GitHub Pages', footerCta: "Let's build something?", talkWhatsapp: 'Message me on WhatsApp', footerLead: 'I write about front-end, e-commerce, and tools that make developers’ lives easier.', stack: 'stack', topics: 'writes about', topicsValue: 'web, languages, e-commerce, markets', empty: 'No projects in this category.',
    aboutTitle: 'About me', aboutBody: 'This is a space to present your journey, technical choices, and the kind of problems you enjoy solving.',
    portugueseOnly: 'For now, these articles are in Portuguese.',
  },
  es: {
    skip: 'Saltar al contenido', work: 'Portafolio', writing: 'Artículos', about: 'Sobre mí',
    intro: 'Hola, soy', role: 'Desarrollador Full Stack Sénior',
    lead: 'Novedades de tecnología, sin entrar en el hype. Una mirada conservadora y de mercado: qué funciona, cuánto cuesta y para quién vale la pena.', readNews: 'Leer las novedades',
    seeWork: 'Conoce mi trabajo', latest: 'Artículos recientes', allPosts: 'Ver todos los artículos',
    selectedWork: 'Proyectos abiertos', featuredWork: 'Proyectos destacados', seeAll: 'Ver portafolio completo', filterAll: 'Todos', production: 'en producción', experimental: 'experimental', newBadge: 'nuevo', openProject: 'código',
    read: 'Leer artículo', minute: 'min de lectura', theme: 'Cambiar tema', menu: 'Menú', language: 'Idioma',
    legal: 'Las marcas y logotipos pertenecen a sus dueños. Los proyectos se presentan con información pública; las opiniones son mías y no representan a empleadores ni clientes, actuales o anteriores.',
    footer: 'Hecho con Astro + Svelte · alojado en GitHub Pages', footerCta: '¿Construimos algo?', talkWhatsapp: 'Escríbeme por WhatsApp', footerLead: 'Escribo sobre front-end, e-commerce y herramientas que facilitan el día a día de quienes desarrollan.', stack: 'stack', topics: 'escribe sobre', topicsValue: 'web, lenguajes, e-commerce, mercado', empty: 'No hay proyectos en esta categoría.',
    aboutTitle: 'Sobre mí', aboutBody: 'Este es un espacio para presentar tu trayectoria, tus decisiones técnicas y el tipo de problemas que te gusta resolver.',
    portugueseOnly: 'Por ahora los artículos están en portugués.',
  },
} satisfies Record<Locale, Record<string, string>>;

export function localeFromUrl(url: URL): Locale {
  const first = url.pathname.split('/')[1];
  return (locales as readonly string[]).includes(first) ? (first as Locale) : 'pt-br';
}

export function localPath(locale: Locale, path = '') {
  return `/${locale}${path ? `/${path.replace(/^\//, '')}` : ''}/`;
}

/** Mesmo caminho em outro idioma (troca só o prefixo /pt-br/, /en/, /es/). */
export function swapLocale(pathname: string, to: Locale) {
  const parts = pathname.split('/');
  if ((locales as readonly string[]).includes(parts[1])) parts[1] = to;
  return parts.join('/') || '/';
}
