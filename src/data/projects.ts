import type { Locale } from '../lib/i18n';

export type Project = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  category: string;
  url: string;
  demo?: string;
  stars?: number;
  year: number;
  featured?: boolean;
  status?: 'production' | 'experimental';
  isNew?: boolean;
};

export type CaseStudy = {
  slug: string;
  client: string;
  title: string;
  period: string;
  company: string;
  companyUrl: string;
  summary: string;
  highlights: string[];
  stack: string[];
  /** 'other': fora de "E-commerce em escala", aparece em "Outras experiências". */
  kind?: 'ecommerce' | 'other';
  /** Onde ficou o trabalho principal do case. Vem de CASE_AREAS, igual em todos os idiomas. */
  area?: CaseArea;
};

export type CaseArea = 'frontend' | 'backend' | 'fullstack';

const gh = (repo: string) => `https://github.com/ganobrega/${repo}`;

// Open-source: repositórios públicos em github.com/ganobrega (estrelas em dez/2026).
const projects = {
  'pt-br': [
    { slug: 'hypermarkup', title: 'hypermarkup', description: 'Motor HTML nativo em Rust: o HTML que você escreve é o HTML que vai para produção. Edição in-place guiada por comentários, sem build e sem dist.', tags: ['Rust', 'HTML'], category: 'Tooling', url: gh('_hypermarkup'), year: 2026, featured: true, status: 'experimental', isNew: true },
    { slug: 'titlefx', title: 'titlefx', description: 'Biblioteca minúscula em JS puro para gerenciar o document.title com badges, animações e comportamento sensível à visibilidade da aba.', tags: ['TypeScript', 'Library'], category: 'Web', url: gh('titlefx'), demo: 'https://ganobrega.github.io/titlefx/', year: 2026, featured: true, status: 'production', isNew: true },
    { slug: 'sizof', title: 'sizof', description: 'CLI para conferir o tamanho de arquivos e pastas direto do terminal, aceitando caminhos e padrões glob.', tags: ['JavaScript', 'CLI', 'npm'], category: 'Tooling', url: gh('sizof'), demo: 'https://www.npmjs.com/package/sizof', stars: 1, year: 2020, featured: true, status: 'production' },
    { slug: 'parcel-optimizer-html-gtm', title: 'parcel-optimizer-html-gtm', description: 'Plugin do Parcel que converte scripts ES module em scripts tradicionais para manter compatibilidade com o Google Tag Manager.', tags: ['JavaScript', 'Parcel', 'Plugin'], category: 'Tooling', url: gh('parcel-optimizer-html-gtm-compatibility'), year: 2025, status: 'production' },
    { slug: 'vtexp', title: 'VTEXP', description: 'Extensão de navegador que melhora a experiência na VTEX: menu de atalhos do admin, limpeza de cache do servidor e troca rápida entre Mobile, Tablet e Desktop.', tags: ['JavaScript', 'Browser Extension', 'VTEX'], category: 'VTEX', url: gh('vtexp'), demo: 'https://vtexp.vercel.app', stars: 7, year: 2020, status: 'experimental' },
    { slug: 'vtexy', title: 'VTEXY', description: 'Ferramenta de desenvolvimento para o VTEX CMS, pensada para agilizar o dia a dia de quem mantém lojas na plataforma.', tags: ['JavaScript', 'VTEX', 'CMS'], category: 'VTEX', url: gh('vtexy'), demo: 'https://vtexy.vercel.app', stars: 8, year: 2020, status: 'experimental' },
    { slug: 'nextjs-mobile-first', title: 'nextjs-mobile-first', description: 'Exemplo de site otimizado para Mobile e responsivo para Desktop no Next.js, detectando o dispositivo no servidor para não enviar código desnecessário.', tags: ['Next.js', 'React', 'SSR'], category: 'Web', url: gh('nextjs-mobile-first'), stars: 10, year: 2020, status: 'experimental' },
    { slug: 'vtex-store-linter', title: 'vtex-store-linter', description: 'Linter para CSS Handles e boas práticas do styles@2.x na VTEX IO, para um código mais assertivo e limpo.', tags: ['JavaScript', 'Linter', 'VTEX IO'], category: 'VTEX', url: gh('vtex-store-linter'), stars: 3, year: 2022, status: 'experimental' },
    { slug: 'site', title: 'Este site', description: 'Portfólio e blog multilíngue em Astro + Svelte, com foco em conteúdo, acessibilidade e o mínimo de JavaScript no cliente.', tags: ['Astro', 'Svelte', 'i18n'], category: 'Web', url: gh('ganobrega.github.io'), year: 2026 },
  ],
  en: [
    { slug: 'hypermarkup', title: 'hypermarkup', description: 'Native HTML engine in Rust: the HTML you write is the HTML you ship. Comment-driven in-place editing, no build, no dist.', tags: ['Rust', 'HTML'], category: 'Tooling', url: gh('_hypermarkup'), year: 2026, featured: true, status: 'experimental', isNew: true },
    { slug: 'titlefx', title: 'titlefx', description: 'A tiny vanilla JS library for managing document.title with badges, animations, and visibility-aware behavior.', tags: ['TypeScript', 'Library'], category: 'Web', url: gh('titlefx'), demo: 'https://ganobrega.github.io/titlefx/', year: 2026, featured: true, status: 'production', isNew: true },
    { slug: 'sizof', title: 'sizof', description: 'CLI to check the size of files and folders right from the terminal, accepting paths and glob patterns.', tags: ['JavaScript', 'CLI', 'npm'], category: 'Tooling', url: gh('sizof'), demo: 'https://www.npmjs.com/package/sizof', stars: 1, year: 2020, featured: true, status: 'production' },
    { slug: 'parcel-optimizer-html-gtm', title: 'parcel-optimizer-html-gtm', description: 'Parcel plugin that turns ES module scripts into classic scripts for Google Tag Manager compatibility.', tags: ['JavaScript', 'Parcel', 'Plugin'], category: 'Tooling', url: gh('parcel-optimizer-html-gtm-compatibility'), year: 2025, status: 'production' },
    { slug: 'vtexp', title: 'VTEXP', description: 'Browser extension for a better VTEX experience: admin shortcut menu, server cache busting, and quick switching between Mobile, Tablet, and Desktop.', tags: ['JavaScript', 'Browser Extension', 'VTEX'], category: 'VTEX', url: gh('vtexp'), demo: 'https://vtexp.vercel.app', stars: 7, year: 2020, status: 'experimental' },
    { slug: 'vtexy', title: 'VTEXY', description: 'A developer tool for the VTEX CMS, built to speed up the daily work of people maintaining stores on the platform.', tags: ['JavaScript', 'VTEX', 'CMS'], category: 'VTEX', url: gh('vtexy'), demo: 'https://vtexy.vercel.app', stars: 8, year: 2020, status: 'experimental' },
    { slug: 'nextjs-mobile-first', title: 'nextjs-mobile-first', description: 'Example of an optimized mobile site and a responsive desktop site in Next.js, detecting the device on the server to avoid shipping unneeded code.', tags: ['Next.js', 'React', 'SSR'], category: 'Web', url: gh('nextjs-mobile-first'), stars: 10, year: 2020, status: 'experimental' },
    { slug: 'vtex-store-linter', title: 'vtex-store-linter', description: 'Linter for CSS Handles and styles@2.x best practices on VTEX IO, for cleaner and more assertive code.', tags: ['JavaScript', 'Linter', 'VTEX IO'], category: 'VTEX', url: gh('vtex-store-linter'), stars: 3, year: 2022, status: 'experimental' },
    { slug: 'site', title: 'This website', description: 'Multilingual portfolio and blog built with Astro + Svelte, focused on content, accessibility, and minimal client-side JavaScript.', tags: ['Astro', 'Svelte', 'i18n'], category: 'Web', url: gh('ganobrega.github.io'), year: 2026 },
  ],
  es: [
    { slug: 'hypermarkup', title: 'hypermarkup', description: 'Motor HTML nativo en Rust: el HTML que escribes es el HTML que llega a producción. Edición in-place guiada por comentarios, sin build y sin dist.', tags: ['Rust', 'HTML'], category: 'Tooling', url: gh('_hypermarkup'), year: 2026, featured: true, status: 'experimental', isNew: true },
    { slug: 'titlefx', title: 'titlefx', description: 'Biblioteca diminuta en JS puro para gestionar document.title con badges, animaciones y comportamiento sensible a la visibilidad de la pestaña.', tags: ['TypeScript', 'Library'], category: 'Web', url: gh('titlefx'), demo: 'https://ganobrega.github.io/titlefx/', year: 2026, featured: true, status: 'production', isNew: true },
    { slug: 'sizof', title: 'sizof', description: 'CLI para consultar el tamaño de archivos y carpetas desde la terminal, con rutas y patrones glob.', tags: ['JavaScript', 'CLI', 'npm'], category: 'Tooling', url: gh('sizof'), demo: 'https://www.npmjs.com/package/sizof', stars: 1, year: 2020, featured: true, status: 'production' },
    { slug: 'parcel-optimizer-html-gtm', title: 'parcel-optimizer-html-gtm', description: 'Plugin de Parcel que convierte scripts ES module en scripts tradicionales para mantener la compatibilidad con Google Tag Manager.', tags: ['JavaScript', 'Parcel', 'Plugin'], category: 'Tooling', url: gh('parcel-optimizer-html-gtm-compatibility'), year: 2025, status: 'production' },
    { slug: 'vtexp', title: 'VTEXP', description: 'Extensión de navegador para una mejor experiencia en VTEX: menú de atajos del admin, limpieza de caché del servidor y cambio rápido entre Mobile, Tablet y Desktop.', tags: ['JavaScript', 'Browser Extension', 'VTEX'], category: 'VTEX', url: gh('vtexp'), demo: 'https://vtexp.vercel.app', stars: 7, year: 2020, status: 'experimental' },
    { slug: 'vtexy', title: 'VTEXY', description: 'Herramienta de desarrollo para el VTEX CMS, pensada para agilizar el día a día de quienes mantienen tiendas en la plataforma.', tags: ['JavaScript', 'VTEX', 'CMS'], category: 'VTEX', url: gh('vtexy'), demo: 'https://vtexy.vercel.app', stars: 8, year: 2020, status: 'experimental' },
    { slug: 'nextjs-mobile-first', title: 'nextjs-mobile-first', description: 'Ejemplo de sitio optimizado para Mobile y responsivo para Desktop en Next.js, detectando el dispositivo en el servidor para no enviar código innecesario.', tags: ['Next.js', 'React', 'SSR'], category: 'Web', url: gh('nextjs-mobile-first'), stars: 10, year: 2020, status: 'experimental' },
    { slug: 'vtex-store-linter', title: 'vtex-store-linter', description: 'Linter para CSS Handles y buenas prácticas de styles@2.x en VTEX IO, para un código más limpio y asertivo.', tags: ['JavaScript', 'Linter', 'VTEX IO'], category: 'VTEX', url: gh('vtex-store-linter'), stars: 3, year: 2022, status: 'experimental' },
    { slug: 'site', title: 'Este sitio', description: 'Portafolio y blog multilingüe con Astro + Svelte, enfocado en contenido, accesibilidad y el mínimo de JavaScript en el cliente.', tags: ['Astro', 'Svelte', 'i18n'], category: 'Web', url: gh('ganobrega.github.io'), year: 2026 },
  ],
} satisfies Record<Locale, Project[]>;

// Cases profissionais: resumos da experiência no LinkedIn.
const allCases = {
  'pt-br': [
    { slug: 'grupo-carrefour', client: 'Grupo Carrefour Brasil', title: 'Plataformas digitais do Sam’s Club e do Carrefour', period: '2023 — 2026', company: 'Grupo Carrefour Brasil', companyUrl: 'https://grupocarrefourbrasil.com.br', summary: 'No Grupo Carrefour Brasil, trabalhei na evolução contínua das plataformas digitais do Sam’s Club e do Carrefour, com destaque para o redesign e o desenvolvimento do novo checkout web do Sam’s Club.', highlights: ['Sam’s Club: redesign ponta a ponta do checkout web', 'Sustentação de aplicações críticas de e-commerce', 'Integrações ponta a ponta (E2E), web e mobile'], stack: ['VTEX', 'Preact', 'Vite', 'Tailwind CSS', 'Next.js', 'React', 'React Native', 'GraphQL'] },
    { slug: 'corebiz', client: 'Corebiz', title: 'E-commerce headless em grande escala', period: '2021 — 2023', company: 'Corebiz', companyUrl: 'https://www.wppcommerce.com.br', summary: 'Na Corebiz (hoje WPP Commerce), fui Tech Lead em projetos headless na VTEX para o maior grupo de varejo e atacado alimentar do Brasil, incluindo a reconstrução do front-end do carrefour.com.br em VTEX FastStore.', highlights: ['Carrefour: front-end headless sobre VTEX FastStore', 'Infra própria com Next.js gerando páginas estáticas', 'Escala para picos de tráfego de mídia nacional'], stack: ['VTEX FastStore', 'VTEX IO', 'Next.js', 'React', 'GraphQL', 'Docker'] },
    { slug: 'enext', client: 'Enext', title: 'E-commerce headless para grandes marcas', period: '2019 — 2021', company: 'Enext Consultoria', companyUrl: 'https://www.wppcommerce.com.br', summary: 'Na Enext (hoje WPP Commerce), desenvolvi e-commerces na VTEX para grandes marcas e liderei o front-end do e-commerce headless da Suvinil em Next.js, numa época em que quase ninguém fazia headless na VTEX.', highlights: ['Suvinil: Next.js no lugar do CMS Legado da VTEX', 'Coordenação técnica do front-end headless', 'Clientes: Mondelēz, The Beauty Box, Sestini e Bondinho'], stack: ['Next.js', 'React', 'Nuxt', 'Vue.js', 'VTEX IO', 'VTEX', 'Node.js'] },
    { slug: 'ig', client: 'Portal iG', title: 'Experiências especiais de Carnaval', period: '2018 — 2019', company: 'iG', companyUrl: 'https://www.ig.com.br', summary: 'Evolução do front-end do Portal iG e desenvolvimento de projetos especiais, como as experiências digitais da cobertura de Carnaval em React.', highlights: ['Projetos especiais em React', 'Roadmap de evolução do portal'], stack: ['React', 'JavaScript', 'Docker'] },
    { slug: 'stefanini', kind: 'other', client: 'Stefanini', title: 'Modernização de sistemas governamentais', period: '2026 — atual', company: 'Stefanini Brasil', companyUrl: 'https://stefanini.com/pt', summary: 'Projetos de modernização tecnológica, participando da migração e evolução de sistemas governamentais para arquiteturas e tecnologias atuais.', highlights: ['Migração de sistemas legados do governo', 'Evolução para arquiteturas e tecnologias atuais', 'Front-end em React e TypeScript, back-end em PHP com Drupal 8'], stack: ['React', 'TypeScript', 'PHP', 'Drupal 8'] },
    { slug: 'viewit', kind: 'other', client: 'Viewit', title: 'Web-to-Mobile para grandes marcas', period: '2017 — 2018', company: 'Viewit AI', companyUrl: 'http://viewit.com.br/', summary: 'Experiências mobile dedicadas (m.site.com) criadas a partir de sites existentes dos clientes da agência, com proxy reverso e transformação dinâmica de HTML. Foi daqui que veio a ideia que depois levei para a Suvinil.', highlights: ['Sites m. gerados em tempo real a partir do site desktop', 'Proxy reverso e transformação dinâmica de HTML', 'Sites mobile, apps híbridos e push notifications para Giuliana Flores e Flores Online'], stack: ['JavaScript', 'jQuery', 'Node.js', 'Java', 'Velocity', 'Angular', 'VTEX'] },
    { slug: 'escola-direta', kind: 'other', client: 'Escola Direta', title: 'ERP SaaS para escolas, com app híbrido e comunicação em tempo real', period: '2017', company: 'Escola Direta', companyUrl: 'https://www.escoladireta.com.br/', summary: 'ERP SaaS usado por mais de 100 escolas de ensino fundamental, com aplicativo híbrido e comunicação em tempo real.', highlights: ['ERP SaaS para escolas de ensino fundamental', 'Back-end em PHP com Smarty e MySQL, serviços em Node.js', 'App híbrido com Framework7, Ionic e Cordova, em tempo real via Socket.io'], stack: ['PHP', 'Smarty', 'MySQL', 'Node.js', 'ASP.NET', 'jQuery', 'SCSS', 'Framework7', 'Ionic', 'Cordova', 'Socket.io'] },
    { slug: 'fecap', kind: 'other', client: 'FECAP', title: 'Portal de recrutamento com etapas de avaliação automatizadas', period: '2016', company: 'FECAP', companyUrl: 'https://www.fecap.br/', summary: 'No estágio de TI da Fundação Escola de Comércio Álvares Penteado, desenvolvi o portal “Trabalhe Conosco” do site institucional e automatizei etapas da avaliação de candidatos.', highlights: ['Portal “Trabalhe Conosco” no site institucional', 'Automação de etapas da avaliação de candidatos', 'Processo de recrutamento mais ágil'], stack: ['PHP', 'JavaScript', 'Oracle SQL'] },
  ],
  en: [
    { slug: 'grupo-carrefour', client: 'Grupo Carrefour Brasil', title: 'Sam’s Club and Carrefour digital platforms', period: '2023 — 2026', company: 'Grupo Carrefour Brasil', companyUrl: 'https://grupocarrefourbrasil.com.br', summary: 'At Grupo Carrefour Brasil, I worked on the continuous evolution of the Sam’s Club and Carrefour digital platforms, most notably the redesign and development of the new Sam’s Club web checkout.', highlights: ['Sam’s Club: end-to-end web checkout redesign', 'Support for critical e-commerce applications', 'End-to-end (E2E) integrations, web and mobile'], stack: ['VTEX', 'Preact', 'Vite', 'Tailwind CSS', 'Next.js', 'React', 'React Native', 'GraphQL'] },
    { slug: 'corebiz', client: 'Corebiz', title: 'Large-scale headless e-commerce', period: '2021 — 2023', company: 'Corebiz', companyUrl: 'https://www.wppcommerce.com.br', summary: 'At Corebiz (now WPP Commerce), I was Tech Lead on headless VTEX projects for Brazil’s largest food retail and wholesale group, including the rebuild of the carrefour.com.br front-end on VTEX FastStore.', highlights: ['Carrefour: headless front-end on VTEX FastStore', 'In-house infra with Next.js generating static pages', 'Scaled for national media traffic peaks'], stack: ['VTEX FastStore', 'VTEX IO', 'Next.js', 'React', 'GraphQL', 'Docker'] },
    { slug: 'enext', client: 'Enext', title: 'Headless e-commerce for major brands', period: '2019 — 2021', company: 'Enext Consultoria', companyUrl: 'https://www.wppcommerce.com.br', summary: 'At Enext (now WPP Commerce), I built VTEX e-commerce for major brands and led the front-end of Suvinil’s headless store in Next.js, back when almost nobody did headless on VTEX.', highlights: ['Suvinil: Next.js replacing VTEX’s Legacy CMS', 'Technical lead of the headless front-end', 'Clients: Mondelēz, The Beauty Box, Sestini, and Bondinho'], stack: ['Next.js', 'React', 'Nuxt', 'Vue.js', 'VTEX IO', 'VTEX', 'Node.js'] },
    { slug: 'ig', client: 'iG Portal', title: 'Special Carnival experiences', period: '2018 — 2019', company: 'iG', companyUrl: 'https://www.ig.com.br', summary: 'Evolved the iG Portal front-end and built special projects, such as the Carnival coverage experiences in React.', highlights: ['Special projects in React', 'Portal evolution roadmap'], stack: ['React', 'JavaScript', 'Docker'] },
    { slug: 'stefanini', kind: 'other', client: 'Stefanini', title: 'Government systems modernization', period: '2026 — present', company: 'Stefanini Brasil', companyUrl: 'https://stefanini.com/pt', summary: 'Technology modernization projects, helping migrate and evolve government systems to current architectures and technologies.', highlights: ['Migration of legacy government systems', 'Evolution to current architectures and technologies', 'React and TypeScript front-end, PHP back-end with Drupal 8'], stack: ['React', 'TypeScript', 'PHP', 'Drupal 8'] },
    { slug: 'viewit', kind: 'other', client: 'Viewit', title: 'Web-to-Mobile for major brands', period: '2017 — 2018', company: 'Viewit AI', companyUrl: 'http://viewit.com.br/', summary: 'Dedicated mobile experiences (m.site.com) built from the agency clients’ existing websites, using a reverse proxy and dynamic HTML transformation. This is where the idea I later took to Suvinil came from.', highlights: ['m. sites generated in real time from the desktop site', 'Reverse proxy and dynamic HTML transformation', 'Mobile sites, hybrid apps, and push notifications for Giuliana Flores and Flores Online'], stack: ['JavaScript', 'jQuery', 'Node.js', 'Java', 'Velocity', 'Angular', 'VTEX'] },
    { slug: 'escola-direta', kind: 'other', client: 'Escola Direta', title: 'SaaS ERP for schools, with a real-time hybrid app', period: '2017', company: 'Escola Direta', companyUrl: 'https://www.escoladireta.com.br/', summary: 'SaaS ERP used by more than 100 primary schools, with a hybrid app and real-time communication.', highlights: ['SaaS ERP for primary schools', 'PHP back-end with Smarty and MySQL, Node.js services', 'Hybrid app with Framework7, Ionic, and Cordova, real time via Socket.io'], stack: ['PHP', 'Smarty', 'MySQL', 'Node.js', 'ASP.NET', 'jQuery', 'SCSS', 'Framework7', 'Ionic', 'Cordova', 'Socket.io'] },
    { slug: 'fecap', kind: 'other', client: 'FECAP', title: 'Recruitment portal with automated assessment steps', period: '2016', company: 'FECAP', companyUrl: 'https://www.fecap.br/', summary: 'During my IT internship at Fundação Escola de Comércio Álvares Penteado, I built the “Trabalhe Conosco” (careers) portal for the institutional website and automated parts of the candidate assessment.', highlights: ['Careers portal on the institutional website', 'Automated steps of the candidate assessment', 'A faster recruitment process'], stack: ['PHP', 'JavaScript', 'Oracle SQL'] },
  ],
  es: [
    { slug: 'grupo-carrefour', client: 'Grupo Carrefour Brasil', title: 'Plataformas digitales de Sam’s Club y Carrefour', period: '2023 — 2026', company: 'Grupo Carrefour Brasil', companyUrl: 'https://grupocarrefourbrasil.com.br', summary: 'En Grupo Carrefour Brasil, trabajé en la evolución continua de las plataformas digitales de Sam’s Club y Carrefour, con foco en el rediseño y desarrollo del nuevo checkout web de Sam’s Club.', highlights: ['Sam’s Club: rediseño de punta a punta del checkout web', 'Soporte de aplicaciones críticas de e-commerce', 'Integraciones de punta a punta (E2E), web y mobile'], stack: ['VTEX', 'Preact', 'Vite', 'Tailwind CSS', 'Next.js', 'React', 'React Native', 'GraphQL'] },
    { slug: 'corebiz', client: 'Corebiz', title: 'E-commerce headless a gran escala', period: '2021 — 2023', company: 'Corebiz', companyUrl: 'https://www.wppcommerce.com.br', summary: 'En Corebiz (hoy WPP Commerce), fui Tech Lead en proyectos headless en VTEX para el mayor grupo de retail y mayorista de alimentos de Brasil, incluida la reconstrucción del front-end de carrefour.com.br en VTEX FastStore.', highlights: ['Carrefour: front-end headless sobre VTEX FastStore', 'Infraestructura propia con Next.js generando páginas estáticas', 'Escala para picos de tráfico de medios nacionales'], stack: ['VTEX FastStore', 'VTEX IO', 'Next.js', 'React', 'GraphQL', 'Docker'] },
    { slug: 'enext', client: 'Enext', title: 'E-commerce headless para grandes marcas', period: '2019 — 2021', company: 'Enext Consultoria', companyUrl: 'https://www.wppcommerce.com.br', summary: 'En Enext (hoy WPP Commerce), desarrollé e-commerce en VTEX para grandes marcas y lideré el front-end del e-commerce headless de Suvinil en Next.js, cuando casi nadie hacía headless en VTEX.', highlights: ['Suvinil: Next.js en lugar del CMS Legado de VTEX', 'Coordinación técnica del front-end headless', 'Clientes: Mondelēz, The Beauty Box, Sestini y Bondinho'], stack: ['Next.js', 'React', 'Nuxt', 'Vue.js', 'VTEX IO', 'VTEX', 'Node.js'] },
    { slug: 'ig', client: 'Portal iG', title: 'Experiencias especiales de Carnaval', period: '2018 — 2019', company: 'iG', companyUrl: 'https://www.ig.com.br', summary: 'Evolución del front-end del Portal iG y desarrollo de proyectos especiales, como las experiencias digitales de la cobertura del Carnaval en React.', highlights: ['Proyectos especiales en React', 'Roadmap de evolución del portal'], stack: ['React', 'JavaScript', 'Docker'] },
    { slug: 'stefanini', kind: 'other', client: 'Stefanini', title: 'Modernización de sistemas gubernamentales', period: '2026 — actualidad', company: 'Stefanini Brasil', companyUrl: 'https://stefanini.com/pt', summary: 'Proyectos de modernización tecnológica, participando en la migración y evolución de sistemas gubernamentales hacia arquitecturas y tecnologías actuales.', highlights: ['Migración de sistemas legados del gobierno', 'Evolución hacia arquitecturas y tecnologías actuales', 'Front-end en React y TypeScript, back-end en PHP con Drupal 8'], stack: ['React', 'TypeScript', 'PHP', 'Drupal 8'] },
    { slug: 'viewit', kind: 'other', client: 'Viewit', title: 'Web-to-Mobile para grandes marcas', period: '2017 — 2018', company: 'Viewit AI', companyUrl: 'http://viewit.com.br/', summary: 'Experiencias mobile dedicadas (m.site.com) creadas a partir de los sitios existentes de los clientes de la agencia, con proxy inverso y transformación dinámica de HTML. De aquí salió la idea que después llevé a Suvinil.', highlights: ['Sitios m. generados en tiempo real a partir del sitio desktop', 'Proxy inverso y transformación dinámica de HTML', 'Sitios mobile, apps híbridas y push notifications para Giuliana Flores y Flores Online'], stack: ['JavaScript', 'jQuery', 'Node.js', 'Java', 'Velocity', 'Angular', 'VTEX'] },
    { slug: 'escola-direta', kind: 'other', client: 'Escola Direta', title: 'ERP SaaS para escuelas, con app híbrida y comunicación en tiempo real', period: '2017', company: 'Escola Direta', companyUrl: 'https://www.escoladireta.com.br/', summary: 'ERP SaaS usado por más de 100 escuelas de educación primaria, con app híbrida y comunicación en tiempo real.', highlights: ['ERP SaaS para escuelas de educación primaria', 'Back-end en PHP con Smarty y MySQL, servicios en Node.js', 'App híbrida con Framework7, Ionic y Cordova, en tiempo real vía Socket.io'], stack: ['PHP', 'Smarty', 'MySQL', 'Node.js', 'ASP.NET', 'jQuery', 'SCSS', 'Framework7', 'Ionic', 'Cordova', 'Socket.io'] },
    { slug: 'fecap', kind: 'other', client: 'FECAP', title: 'Portal de reclutamiento con etapas de evaluación automatizadas', period: '2016', company: 'FECAP', companyUrl: 'https://www.fecap.br/', summary: 'En mi pasantía de TI en la Fundação Escola de Comércio Álvares Penteado, desarrollé el portal “Trabalhe Conosco” (empleos) del sitio institucional y automaticé etapas de la evaluación de candidatos.', highlights: ['Portal de empleos en el sitio institucional', 'Automatización de etapas de la evaluación de candidatos', 'Un proceso de reclutamiento más ágil'], stack: ['PHP', 'JavaScript', 'Oracle SQL'] },
  ],
} satisfies Record<Locale, CaseStudy[]>;

/**
 * Cases guardados como rascunho: podem expor detalhes das empresas (emprego atual,
 * clientes recentes). Ficam fora do portfólio, das páginas de case e dos links da página Sobre.
 * Para publicar, tire o slug daqui.
 */
export const DRAFT_CASES = new Set<string>([]);

/** Área de cada case, usada no filtro do portfólio e na contagem do topo. */
const CASE_AREAS: Record<string, CaseArea> = {
  'grupo-carrefour': 'frontend',
  corebiz: 'frontend',
  enext: 'frontend',
  ig: 'frontend',
  stefanini: 'fullstack',
  viewit: 'backend',
  'escola-direta': 'backend',
  fecap: 'backend',
};

export const cases = Object.fromEntries(
  Object.entries(allCases).map(([locale, list]) => [locale, list.filter((c) => !DRAFT_CASES.has(c.slug)).map((c) => ({ ...c, area: CASE_AREAS[c.slug] }))]),
) as Record<Locale, CaseStudy[]>;

export default projects;
