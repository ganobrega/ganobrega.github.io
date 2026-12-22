import type { Locale } from '../lib/i18n';

/**
 * Conteúdo das páginas dedicadas de cada projeto open source (/[lang]/portfolio/[slug]/).
 * Fonte: README de cada repositório no GitHub. Não acrescente nada que não esteja lá.
 */

type Text = Record<Locale, string>;
type Snippet = { lang: string; code: string; caption?: Text };
type Feature = { label: Text; wip?: boolean };

export type ProjectDetails = {
  slug: string;
  license?: string;
  /** Slug de um post do blog relacionado (pt-br). */
  post?: string;
  why: Text[];
  features?: Feature[];
  install?: Snippet[];
  usage?: Snippet[];
  note?: Text;
};

const t = (pt: string, en: string, es: string): Text => ({ 'pt-br': pt, en, es });

export const details: ProjectDetails[] = [
  {
    slug: 'hypermarkup',
    license: 'MIT',
    why: [
      t(
        'Sem etapa de build, sem `dist/`, sem templates. As páginas continuam sendo HTML puro, e o arquivo do repositório é o mesmo arquivo servido.',
        'No build step, no `dist/`, no templates. Your pages stay plain HTML, and the file in the repository is the file you serve.',
        'Sin paso de build, sin `dist/`, sin plantillas. Las páginas siguen siendo HTML puro, y el archivo del repositorio es el mismo archivo que se sirve.',
      ),
      t(
        'Comentários HTML marcam regiões editáveis. Pessoas, ferramentas e agentes de IA editam uma região no lugar, e todo o resto do arquivo fica exatamente como estava: indentação, quebras de linha, tudo. O diff do Git mostra só o que realmente mudou.',
        'HTML comments mark editable regions. People, tools, and AI agents edit a region in place, and every other byte of the file stays exactly as it was: indentation, line endings, everything. Git diffs show only what really changed.',
        'Los comentarios HTML marcan regiones editables. Personas, herramientas y agentes de IA editan una región en su lugar, y el resto del archivo queda exactamente igual: indentación, saltos de línea, todo. El diff de Git muestra solo lo que realmente cambió.',
      ),
    ],
    features: [
      { label: t('HTML nativo', 'Native HTML', 'HTML nativo') },
      { label: t('Sem etapa de build', 'No build step', 'Sin paso de build') },
      { label: t('Regiões editáveis', 'Editable regions', 'Regiones editables') },
      { label: t('Prévia das alterações', 'Change previews', 'Vista previa de cambios') },
      { label: t('Detecção de conflitos', 'Conflict detection', 'Detección de conflictos') },
      { label: t('Saída em JSON', 'JSON output', 'Salida en JSON') },
      { label: t('Zero dependências', 'Zero dependencies', 'Cero dependencias') },
      { label: t('Web Components nativos', 'Native Web Components', 'Web Components nativos'), wip: true },
      { label: t('Servidor local de desenvolvimento', 'Local dev server', 'Servidor local de desarrollo'), wip: true },
      { label: t('Live reload', 'Live reload', 'Live reload'), wip: true },
      { label: t('Sincronizar seções compartilhadas', 'Sync shared sections', 'Sincronizar secciones compartidas'), wip: true },
      { label: t('Servidor MCP para agentes de IA', 'MCP server for AI agents', 'Servidor MCP para agentes de IA'), wip: true },
    ],
    install: [
      { lang: 'bash', code: 'mise use -g cargo:https://github.com/ganobrega/_hypermarkup@branch:main', caption: t('Com o mise', 'With mise', 'Con mise') },
      { lang: 'bash', code: 'cargo install --git https://github.com/ganobrega/_hypermarkup', caption: t('Ou com o cargo', 'Or with cargo', 'O con cargo') },
    ],
    usage: [
      { lang: 'html', code: '<!-- @region hero -->\n<h1>Software Engineering</h1>\n<!-- @end hero -->', caption: t('Marque uma região no HTML', 'Mark a region in your HTML', 'Marca una región en el HTML') },
      {
        lang: 'bash',
        code: "hypermarkup regions\nprintf '<h1>Hello</h1>' | hypermarkup set index.html#hero --dry-run\nprintf '<h1>Hello</h1>' | hypermarkup set index.html#hero\nhypermarkup check",
        caption: t('Liste, edite e confira as regiões', 'List, edit, and check regions', 'Lista, edita y verifica las regiones'),
      },
    ],
  },
  {
    slug: 'titlefx',
    why: [
      t(
        'Um helper pequeno para formatar e aplicar o `document.title` por meio de presets: marca, contexto, prefixo, sufixo e contador de notificações.',
        'A small helper to format and apply `document.title` through presets: brand, context, prefix, suffix, and a notification count.',
        'Un helper pequeño para formatear y aplicar `document.title` mediante presets: marca, contexto, prefijo, sufijo y contador de notificaciones.',
      ),
      t(
        'Funciona só no navegador: em SSR, ou sem `window`/`document`, ele fica inerte. A documentação, com guia, API e playground interativo, é feita com VitePress.',
        'Browser-only: in SSR, or without `window`/`document`, it stays inert. The docs, with a guide, API reference, and interactive playground, are built with VitePress.',
        'Solo funciona en el navegador: en SSR, o sin `window`/`document`, queda inerte. La documentación, con guía, API y playground interactivo, está hecha con VitePress.',
      ),
    ],
    install: [{ lang: 'bash', code: 'npm install titlefx\n# ou / or / o\npnpm add titlefx\nbun add titlefx' }],
    usage: [
      {
        lang: 'ts',
        code: 'import titlefx from "titlefx";\n\ntitlefx.preset("default", {\n  brand: "Spotify",\n  context: "Homepage",\n});\n\ntitlefx.preset("notifications", {\n  prefix: "🔥",\n  context: "Novo match",\n  brand: "Tinder",\n  count: 3,\n  suffix: "❤️😍🥰",\n});\n\ntitlefx.dispose();',
      },
    ],
  },
  {
    slug: 'sizof',
    license: 'MIT',
    why: [
      t(
        'Uma CLI para conferir o tamanho de arquivos e pastas direto do terminal. Aceita caminhos e padrões glob, e pode devolver o resultado em JSON.',
        'A CLI to check the size of files and folders right from the terminal. It accepts paths and glob patterns, and can output the result as JSON.',
        'Una CLI para consultar el tamaño de archivos y carpetas desde la terminal. Acepta rutas y patrones glob, y puede devolver el resultado en JSON.',
      ),
    ],
    install: [{ lang: 'bash', code: 'npm install --dev sizof\n# ou / or / o\nnpm install --global sizof' }],
    usage: [
      { lang: 'bash', code: "sizof bundler.js\nsizof '*.js' '!*.min.js'\nsizof dist --json" },
      {
        lang: 'json',
        code: '"scripts": {\n  "size": "sizof dist/*.min.*"\n}',
        caption: t('Dica: um script no package.json para medir a pasta de build', 'Tip: a package.json script to check your build folder', 'Consejo: un script en package.json para medir la carpeta de build'),
      },
    ],
  },
  {
    slug: 'parcel-optimizer-html-gtm',
    why: [
      t(
        'O Google Tag Manager pode ter problemas de compatibilidade com scripts ES module (`type="module"`). Este optimizer do Parcel converte esses scripts em scripts tradicionais (`type="text/javascript"`) automaticamente, para a integração com o GTM funcionar sem ajustes.',
        'Google Tag Manager may have compatibility issues with ES module scripts (`type="module"`). This Parcel optimizer automatically converts them to traditional scripts (`type="text/javascript"`) for seamless GTM integration.',
        'Google Tag Manager puede tener problemas de compatibilidad con scripts ES module (`type="module"`). Este optimizer de Parcel los convierte automáticamente en scripts tradicionales (`type="text/javascript"`) para que la integración con GTM funcione sin ajustes.',
      ),
    ],
    install: [{ lang: 'bash', code: 'npm install parcel-optimizer-html-gtm-compatibility' }],
    usage: [
      { lang: 'json', code: '{\n  "optimizers": {\n    "*.html": ["parcel-optimizer-html-gtm-compatibility"]\n  }\n}', caption: t('No seu .parcelrc', 'In your .parcelrc', 'En tu .parcelrc') },
      {
        lang: 'bash',
        code: 'npx gitpick ganobrega/parcel-optimizer-html-gtm-compatibility/tree/main/example gtm-tag-example\ncd gtm-tag-example\nnpm install\nnpm start',
        caption: t('Projeto de exemplo pronto', 'Ready-made example project', 'Proyecto de ejemplo listo'),
      },
    ],
  },
  {
    slug: 'vtexp',
    license: 'MIT',
    post: 'vtexp-a-ferramenta-para-quem-trabalha-com-vtex',
    why: [
      t(
        'O VTEXP é uma extensão de navegador gratuita e open source que facilita a navegação e melhora alguns recursos da plataforma VTEX. Com ela, você usa menus de atalho para navegar pelo painel administrativo e altera parâmetros padrão usados para depurar o site da loja.',
        'VTEXP is a free, open-source browser extension that makes navigation easier and improves some features of the VTEX platform. With it, you can use shortcut menus to navigate the admin panel and change default parameters used to debug the store’s website.',
        'VTEXP es una extensión de navegador gratuita y open source que facilita la navegación y mejora algunas funciones de la plataforma VTEX. Con ella usas menús de atajos para navegar por el panel administrativo y cambias parámetros por defecto usados para depurar el sitio de la tienda.',
      ),
    ],
    features: [
      { label: t('Intuitiva e bonita', 'Intuitive and beautiful', 'Intuitiva y bonita') },
      { label: t('Economiza tempo', 'Saves time', 'Ahorra tiempo') },
      { label: t('Histórico de alterações', 'History of changes', 'Historial de cambios'), wip: true },
      { label: t('Personalizável', 'Customizable', 'Personalizable'), wip: true },
      { label: t('Edição e colaboração em tempo real', 'Real-time editing and collaboration', 'Edición y colaboración en tiempo real'), wip: true },
    ],
    note: t('Navegador suportado: Chrome.', 'Supported browser: Chrome.', 'Navegador compatible: Chrome.'),
  },
  {
    slug: 'vtexy',
    license: 'MIT',
    why: [
      t(
        'Esta ferramenta deixa o time focar 100% no código em vez da plataforma, e também pode servir como ambiente de homologação. Ela simula a engenharia por trás do CMS da VTEX, permitindo desenvolver localmente o SEO e versionar os dados de Placeholders, Banners, Configurações e mais.',
        'This tool lets the team focus 100% on the code instead of the platform, and it can also be used as a staging environment. It simulates the engineering behind the VTEX CMS, making it possible to develop SEO locally and version the data of Placeholders, Banners, Settings, and more.',
        'Esta herramienta permite que el equipo se enfoque 100% en el código en lugar de la plataforma, y también puede servir como entorno de homologación. Simula la ingeniería detrás del CMS de VTEX, lo que permite desarrollar el SEO en local y versionar los datos de Placeholders, Banners, Configuraciones y más.',
      ),
      t('Além disso, dá para fazer todo o deploy pela linha de comando.', 'In addition, you can deploy everything from the command line.', 'Además, se puede hacer todo el deploy desde la línea de comandos.'),
    ],
    install: [{ lang: 'bash', code: 'npm i -g vtexy' }],
    usage: [{ lang: 'bash', code: 'vtexy init\ncd my-project/\nvtexy start' }],
  },
  {
    slug: 'nextjs-mobile-first',
    post: 'renderizacao-otimizada-para-mobile-e-responsiva-para-desktop-no-nextjs-9-4',
    why: [
      t(
        'Um exemplo de como ter um site otimizado para mobile e um site responsivo para desktop na mesma stack. O servidor detecta o dispositivo pelo user-agent e só entrega os estilos de desktop para quem está no desktop.',
        'An example of how to have a mobile-optimized website and a responsive desktop website on the same stack. The server detects the device from the user agent and only ships desktop styles to desktop visitors.',
        'Un ejemplo de cómo tener un sitio optimizado para mobile y un sitio responsivo para desktop en el mismo stack. El servidor detecta el dispositivo por el user agent y solo envía los estilos de desktop a quien está en desktop.',
      ),
    ],
    features: [
      { label: t('Next.js com servidor customizado', 'Next.js with a custom server', 'Next.js con servidor personalizado') },
      { label: t('SSR com styled-components', 'styled-components SSR', 'SSR con styled-components') },
      { label: t('@artsy/fresnel para breakpoints', '@artsy/fresnel for breakpoints', '@artsy/fresnel para breakpoints') },
      { label: t('device para detectar o dispositivo', 'device to detect the device type', 'device para detectar el dispositivo') },
    ],
    usage: [
      {
        lang: 'js',
        code: "const device = require('device');\n\napp.prepare().then(() => {\n  createServer((req, res) => {\n    req.device = device(req.headers['user-agent']).type;\n    handle(req, res, parsedUrl);\n  }).listen(3000);\n});",
        caption: t('server.js: o dispositivo vai junto com a requisição', 'server.js: the device travels with the request', 'server.js: el dispositivo viaja con la solicitud'),
      },
    ],
    note: t('A demo original no Heroku saiu do ar.', 'The original Heroku demo is no longer online.', 'La demo original en Heroku ya no está en línea.'),
  },
  {
    slug: 'vtex-store-linter',
    why: [
      t(
        'Plugin de ESLint e Stylelint para um código mais assertivo nos builders `store` e `styles` da VTEX IO.',
        'ESLint and Stylelint plugin for more assertive code on the VTEX IO `store` and `styles` builders.',
        'Plugin de ESLint y Stylelint para un código más asertivo en los builders `store` y `styles` de VTEX IO.',
      ),
    ],
    features: [
      {
        label: t(
          'Usar o apps.json para conferir se a pasta docs de cada repositório documenta os CSS Handles relacionados',
          'Use apps.json to check that each repository’s docs folder documents the related CSS Handles',
          'Usar el apps.json para verificar que la carpeta docs de cada repositorio documente los CSS Handles relacionados',
        ),
        wip: true,
      },
    ],
  },
  {
    slug: 'site',
    why: [
      t(
        'Portfólio e blog multilíngue (português, inglês e espanhol) feito com Astro e ilhas em Svelte, com Tailwind CSS v4 e daisyUI 5. O foco é conteúdo, acessibilidade e o mínimo de JavaScript no cliente.',
        'A multilingual portfolio and blog (Portuguese, English, and Spanish) built with Astro and Svelte islands, Tailwind CSS v4, and daisyUI 5. The focus is content, accessibility, and minimal client-side JavaScript.',
        'Portafolio y blog multilingüe (portugués, inglés y español) hecho con Astro e islas de Svelte, Tailwind CSS v4 y daisyUI 5. El foco es el contenido, la accesibilidad y el mínimo de JavaScript en el cliente.',
      ),
    ],
    features: [
      { label: t('Três idiomas com rotas por idioma', 'Three languages with per-locale routes', 'Tres idiomas con rutas por idioma') },
      { label: t('Temas claro e escuro', 'Light and dark themes', 'Temas claro y oscuro') },
      { label: t('Chat ⚡ que responde sobre mim com IA do navegador ou busca local', 'A ⚡ chat that answers questions about me with browser AI or local search', 'Chat ⚡ que responde sobre mí con IA del navegador o búsqueda local') },
      { label: t('Currículo em A4 pronto para imprimir', 'Print-ready A4 resume', 'Currículum A4 listo para imprimir') },
      { label: t('Fontes servidas pelo próprio site, sem layout shift', 'Self-hosted fonts with no layout shift', 'Fuentes servidas por el propio sitio, sin layout shift') },
    ],
  },
];

export const detailsBySlug = Object.fromEntries(details.map((d) => [d.slug, d])) as Record<string, ProjectDetails>;
