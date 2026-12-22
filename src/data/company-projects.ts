// Projetos da Nobrega.Tech em desenvolvimento. Textos tirados da documentação de cada projeto
// (MemoCart: SPECIFICATION.md; CRMS2: site/llms.txt e metadados do site).
import type { Locale } from '../lib/i18n';

type Text = Record<Locale, string>;
export type CompanyProject = {
  name: string;
  tagline: Text;
  description: Text;
  highlights: Record<Locale, string[]>;
  /** Partes do produto (apps, serviços). */
  parts: string[];
  stack: string[];
  url?: string;
  /** Texto de anúncio, usado no portfólio. */
  ad: {
    badge: Text;
    headline: Text;
    pitch: Text;
    benefits: Record<Locale, string[]>;
    cta: Text;
    /** Sem url: o botão abre o WhatsApp com esta mensagem. */
    whatsappText?: Text;
    /** Serviços conectados, mostrados como selos com ícone (classe do Iconify). */
    integrations?: { title: Text; items: { name: string; icon: string }[]; more?: Text };
  };
};

export const company = { name: 'Nobrega.Tech', url: 'https://nobrega.tech' };

export const companyProjects: CompanyProject[] = [
  {
    name: 'MemoCart',
    url: 'https://memocart.link',
    tagline: { 'pt-br': 'Centralizador de compras', en: 'Shopping hub', es: 'Centralizador de compras' },
    description: {
      'pt-br': 'Junta produtos de marketplaces, lojas de fabricante, TikTok Shop, Hotmart e outras plataformas num lugar só, acompanha o preço e mostra onde comprar mais barato.',
      en: 'Brings products from marketplaces, brand stores, TikTok Shop, Hotmart, and other platforms into one place, tracks prices, and shows where to buy for less.',
      es: 'Reúne productos de marketplaces, tiendas de fabricantes, TikTok Shop, Hotmart y otras plataformas en un solo lugar, sigue el precio y muestra dónde comprar más barato.',
    },
    highlights: {
      'pt-br': ['Local-first e privacy-first: os dados ficam no aparelho do usuário', 'Acompanhamento de preço entre lojas', 'Extensão de navegador para salvar produtos'],
      en: ['Local-first and privacy-first: data stays on the user’s device', 'Price tracking across stores', 'Browser extension to save products'],
      es: ['Local-first y privacy-first: los datos quedan en el dispositivo del usuario', 'Seguimiento de precios entre tiendas', 'Extensión de navegador para guardar productos'],
    },
    parts: ['web', 'api', 'browser extension'],
    stack: ['React 19', 'TanStack Router', 'Hono', 'Drizzle', 'Cloudflare Workers', 'WXT'],
    ad: {
      badge: { 'pt-br': 'novo', en: 'new', es: 'nuevo' },
      headline: { 'pt-br': 'Pare de pagar mais caro.', en: 'Stop overpaying.', es: 'Deja de pagar de más.' },
      pitch: {
        'pt-br': 'Todos os produtos que você quer, de qualquer loja, num lugar só. O MemoCart acompanha o preço e avisa onde está mais barato.',
        en: 'Every product you want, from any store, in one place. MemoCart tracks the price and shows you where it is cheaper.',
        es: 'Todos los productos que quieres, de cualquier tienda, en un solo lugar. MemoCart sigue el precio y te muestra dónde está más barato.',
      },
      benefits: {
        'pt-br': ['Compare o preço entre marketplaces e lojas', 'Salve produtos com um clique, direto do navegador', 'Sua lista fica no seu aparelho, não em um servidor', 'Código aberto e self-hosted: rode no seu próprio servidor, sem custo'],
        en: ['Compare prices across marketplaces and stores', 'Save products in one click, right from your browser', 'Your list stays on your device, not on a server', 'Open source and self-hosted: run it on your own server, free'],
        es: ['Compara precios entre marketplaces y tiendas', 'Guarda productos con un clic, desde el navegador', 'Tu lista queda en tu dispositivo, no en un servidor', 'Código abierto y self-hosted: ejecútalo en tu propio servidor, sin costo'],
      },
      cta: { 'pt-br': 'Conhecer o MemoCart', en: 'Try MemoCart', es: 'Conocer MemoCart' },
      integrations: {
        title: { 'pt-br': 'Junta produtos de', en: 'Brings products from', es: 'Reúne productos de' },
        items: [
          { name: 'Shopee', icon: 'icon-[simple-icons--shopee]' },
          { name: 'Mercado Livre', icon: 'icon-[lucide--store]' },
          { name: 'TikTok Shop', icon: 'icon-[simple-icons--tiktok]' },
          { name: 'Hotmart', icon: 'icon-[lucide--store]' },
        ],
        more: { 'pt-br': 'e outras lojas', en: 'and other stores', es: 'y otras tiendas' },
      },
    },
  },
  {
    name: 'CRMS2',
    url: 'https://crms2.com',
    tagline: { 'pt-br': 'CRM e operação no WhatsApp', en: 'CRM and operations on WhatsApp', es: 'CRM y operación en WhatsApp' },
    description: {
      'pt-br': 'Plataforma brasileira para centralizar o atendimento, automatizar processos e organizar as oportunidades comerciais, com foco em WhatsApp e gestão de leads.',
      en: 'A Brazilian platform to centralize customer service, automate processes, and organize sales opportunities, focused on WhatsApp and lead management.',
      es: 'Plataforma brasileña para centralizar la atención, automatizar procesos y organizar las oportunidades comerciales, con foco en WhatsApp y gestión de leads.',
    },
    highlights: {
      'pt-br': ['Atendimento centralizado e CRM para WhatsApp', 'Automação de fluxos e gestão de leads', 'Serviços de divulgação: banners automáticos, grupos e mídia física'],
      en: ['Centralized customer service and a CRM for WhatsApp', 'Workflow automation and lead management', 'Promotion services: automatic banners, groups, and print media'],
      es: ['Atención centralizada y CRM para WhatsApp', 'Automatización de flujos y gestión de leads', 'Servicios de difusión: banners automáticos, grupos y medios físicos'],
    },
    parts: ['site', 'portal', 'api', 'sdk'],
    stack: ['React 19', 'TanStack Start', 'Next.js', 'Drizzle', 'Cloudflare Workers', 'Docker'],
    ad: {
      badge: { 'pt-br': 'em breve', en: 'coming soon', es: 'próximamente' },
      headline: { 'pt-br': 'A empresa inteira na IA.', en: 'Your whole company on AI.', es: 'Toda la empresa en la IA.' },
      pitch: {
        'pt-br': 'Sua empresa inteira e seus processos viram MCPs. Faça tudo por meio de agentes autônomos e valorize sempre o seu cliente.',
        en: 'Your whole company and its processes become MCPs. Get everything done through autonomous agents, and always put your customer first.',
        es: 'Toda tu empresa y sus procesos se convierten en MCPs. Haz todo a través de agentes autónomos y valora siempre a tu cliente.',
      },
      benefits: {
        'pt-br': ['Clientes atendidos e leads organizados num lugar só', 'Equipe consulta estoque, vendas e relatórios pelo chat', 'Pedidos, aprovações e chamados sem instalar outro app', 'Permissões por cargo e registro de cada interação'],
        en: ['Customers served and leads organized in one place', 'Your team checks stock, sales, and reports from the chat', 'Orders, approvals, and tickets with no extra app', 'Role-based permissions and a log of every interaction'],
        es: ['Clientes atendidos y leads organizados en un solo lugar', 'El equipo consulta stock, ventas e informes desde el chat', 'Pedidos, aprobaciones y tickets sin instalar otra app', 'Permisos por cargo y registro de cada interacción'],
      },
      cta: { 'pt-br': 'Conhecer o CRMS2', en: 'Discover CRMS2', es: 'Conocer CRMS2' },
      integrations: {
        title: { 'pt-br': 'Conectado a', en: 'Connected to', es: 'Conectado a' },
        // As classes precisam aparecer por extenso para o Tailwind gerar os ícones.
        items: [
          { name: 'Codex', icon: 'icon-[simple-icons--openai]' },
          { name: 'Claude', icon: 'icon-[simple-icons--claude]' },
          { name: 'Grok', icon: 'icon-[lucide--sparkles]' },
        ],
        more: { 'pt-br': 'e outros', en: 'and more', es: 'y otros' },
      },
    },
  },
];
