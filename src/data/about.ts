import type { Locale } from '../lib/i18n';

// Fontes: LinkedIn (linkedin.com/in/gabriel-nobrega) e o projeto ../resume (src/lib/resume.ts).

type Job = { role: string; company: string; url: string; note?: string; /** Fato curto sobre o porte da empresa, com fonte pública. */ badge?: string; onsite?: boolean; start: string; end?: string; place: string; summary: string; stack: string[] };
type Study = { course: string; institution: string; period: string };
type Certificate = { name: string; year: string };
type Country = { name: string; icon: string };
type Language = { name: string; level?: string; icon: string };
/** Mês de nascimento (AAAA-MM), sem o dia de propósito: o repositório é público. */
const born = '1998-11';
/** Idade na data do build; muda no dia 1º do mês de nascimento. */
export const age = (now = new Date()) => {
  const [year, month] = born.split('-').map(Number);
  return now.getFullYear() - year - (now.getMonth() + 1 < month ? 1 : 0);
};

type About = { relocation: string; /** Descendência da família. */ heritage: string; languages: Language[]; countries: Country[]; headline: string; location: string; bio: string[]; jobs: Job[]; education: Study[]; certificates: Certificate[]; skills: string[] };

const skills = [
  'React', 'React Native', 'Next.js', 'React Router', 'Vue.js', 'TypeScript', 'JavaScript', 'jQuery', 'Node.js', 'Express',
  'GraphQL', 'REST APIs', 'PHP', 'Drupal', 'VTEX', 'VTEX IO', 'VTEX FastStore', 'SCSS', 'Webpack', 'Gulp',
  'SQL', 'PostgreSQL', 'MySQL', 'MongoDB', 'Docker', 'AWS', 'Firebase',
  'CI/CD', 'Jest', 'Playwright', 'DataDog', 'Dynatrace', 'Grafana', 'Git', 'Jira',
];

/** Mês e ano de um emprego (AAAA-MM): "Mar/2026" em português, "Mar 2026" em inglês e "mar 2026" em espanhol. */
export function monthYear(ym: string, locale: Locale) {
  const text = new Intl.DateTimeFormat(locale, { month: 'short', year: 'numeric' }).format(new Date(`${ym}-15T12:00:00`)).replace('.', '');
  return locale === 'pt-br' ? text.replace(' de ', '/').replace(/^./, (c) => c.toUpperCase()) : text;
}

/** Anos de mercado e o ano de início: do primeiro emprego (o mais antigo em `jobs`) até a data do build. */
export function career(jobs: Job[], now = new Date()) {
  const [since, month] = jobs.map((j) => j.start).sort()[0].split('-').map(Number);
  return { since, years: Math.floor((now.getFullYear() * 12 + now.getMonth() + 1 - (since * 12 + month)) / 12) };
}

/**
 * Anos de experiência em cada competência, contados pelos empregos: soma os períodos dos empregos
 * cuja `stack` cita a competência (também com versão, como "Drupal 8"), sem contar duas vezes os meses
 * em que empregos se sobrepõem. Emprego sem `end` conta até `now`. Ordena da maior para a menor.
 */
export function skillYears(jobs: Job[], skills: string[], now = new Date()) {
  const month = (ym: string) => { const [y, m] = ym.split('-').map(Number); return y * 12 + m - 1; };
  const current = now.getFullYear() * 12 + now.getMonth();
  const cites = (stack: string[], skill: string) => stack.some((s) => {
    const a = s.toLowerCase(), b = skill.toLowerCase();
    return a === b || new RegExp(`^${b.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')} \\d`).test(a);
  });
  return skills
    .map((name) => {
      const spans = jobs.filter((j) => cites(j.stack, name)).map((j) => [month(j.start), j.end ? month(j.end) : current]).sort((a, b) => a[0] - b[0]);
      let months = 0, open: number[] | undefined;
      for (const [start, end] of spans) {
        if (open && start <= open[1]) open[1] = Math.max(open[1], end);
        else { if (open) months += open[1] - open[0]; open = [start, end]; }
      }
      if (open) months += open[1] - open[0];
      return { name, years: months / 12 };
    })
    .sort((a, b) => b.years - a.years);
}

const about = {
  'pt-br': {
    languages: [
      { name: 'Português', level: 'nativo', icon: 'icon-[circle-flags--br]' },
      { name: 'Inglês', icon: 'icon-[circle-flags--lang-en]' },
      { name: 'Espanhol', icon: 'icon-[circle-flags--lang-es]' },
      { name: 'Russo', icon: 'icon-[circle-flags--lang-ru]' },
    ],
    countries: [
      { name: 'Estados Unidos', icon: 'icon-[circle-flags--us]' },
      { name: 'Peru', icon: 'icon-[circle-flags--pe]' },
      { name: 'Paraguai', icon: 'icon-[circle-flags--py]' },
    ],
    headline: 'Desenvolvedor Full Stack Sênior',
    location: 'São Paulo, Brasil',
    bio: [
      'Comecei a programar aos 12 anos, usando Xampp, PHP, Joomla, Drupal e WordPress para criar sites. Desde então, minha trajetória passou por diferentes tecnologias e linguagens, como C# e ASP.NET, com JavaScript e PHP sempre como minha principal paixão.',
      'Hoje sou especialista em desenvolvimento Web e Mobile, com boa parte da carreira dedicada a e-commerce de grande escala: headless na VTEX, Next.js, performance e aplicações críticas de alta disponibilidade.',
      'Quero morar fora do Brasil, e estas são as opções: Irlanda, Estados Unidos e outros países da Europa.',
    ],
    relocation: 'Irlanda · EUA · Europa',
    heritage: 'Italiana · Portuguesa',
    jobs: [
      { role: 'Senior Full Stack Developer', company: 'Stefanini Brasil', badge: 'multinacional brasileira', url: 'https://stefanini.com/pt', start: '2026-03', place: 'Remoto', summary: 'Projetos de modernização tecnológica, participando da migração e evolução de sistemas governamentais para arquiteturas e tecnologias mais atuais.', stack: ['React', 'TypeScript', 'PHP', 'Drupal 8', 'Docker', 'SQL'] },
      { role: 'Development Consultor · Senior Full Stack Developer', company: 'Grupo Carrefour Brasil', url: 'https://grupocarrefourbrasil.com.br', start: '2023-10', end: '2026-03', place: 'Barueri, SP', summary: 'Projetos e melhorias contínuas nas plataformas digitais do Sam’s Club e Carrefour, incluindo o redesign e desenvolvimento da nova experiência de checkout web do Sam’s Club e a sustentação de aplicações críticas do ecossistema de e-commerce. Atuação em soluções de integração ponta a ponta (E2E).', stack: ['VTEX', 'VTEX IO', 'Next.js', 'React', 'Tailwind CSS', 'Vite', 'Preact', 'React Native', 'TypeScript', 'JavaScript', 'jQuery', 'Node.js', 'GraphQL', 'Webpack', 'SCSS', 'Docker', 'Jira', 'SQL'] },
      { role: 'Tech Lead · Senior Full Stack Developer', company: 'Corebiz', badge: 'grupo WPP', url: 'https://www.wppcommerce.com.br', note: 'hoje WPP Commerce', start: '2021-08', end: '2023-07', place: 'Remoto', summary: 'Desenvolvimento e implementação do e-commerce headless do Carrefour com VTEX FastStore, contribuindo para a evolução das plataformas do Sam’s Club e para aplicações de alta disponibilidade e grande escala. Projetos headless na VTEX para o maior grupo de varejo e atacado alimentar do Brasil.', stack: ['VTEX FastStore', 'VTEX IO', 'VTEX', 'Next.js', 'React', 'TypeScript', 'JavaScript', 'jQuery', 'Node.js', 'GraphQL', 'Webpack', 'SCSS', 'Docker', 'Jira'] },
      { role: 'Mid-Level Frontend Engineer', company: 'Enext Consultoria', badge: 'grupo WPP', onsite: true, url: 'https://www.wppcommerce.com.br', note: 'hoje WPP Commerce', start: '2019-07', end: '2021-08', place: 'São Paulo, SP', summary: 'E-commerce para grandes marcas como Mondelēz, The Beauty Box, Sestini e Bondinho Pão de Açúcar. Destaque para o e-commerce headless da Suvinil com Next.js, uma abordagem ainda pouco difundida no ecossistema VTEX na época.', stack: ['VTEX', 'VTEX IO', 'Next.js', 'React', 'Vue.js', 'TypeScript', 'JavaScript', 'jQuery', 'Node.js', 'GraphQL', 'Gulp', 'Webpack', 'SCSS', 'Docker'] },
      { role: 'Mid-Level Frontend Engineer', company: 'iG', onsite: true, url: 'https://www.ig.com.br', start: '2018-10', end: '2019-07', place: 'São Paulo, SP', summary: 'Desenvolvimento e manutenção do front-end do Portal iG e de portais parceiros, em arquitetura de microsserviços, além de projetos especiais como as experiências digitais da cobertura de Carnaval em React.', stack: ['JavaScript', 'React', 'Node.js', 'jQuery', 'MongoDB', 'AWS', 'Vagrant', 'Docker', 'SCSS'] },
      { role: 'Junior Full Stack Developer', company: 'Viewit AI', onsite: true, url: 'http://viewit.com.br/', start: '2017-11', end: '2018-10', place: 'São Paulo, SP', summary: 'Projetos Web-to-Mobile para clientes da agência: experiências mobile dedicadas (m.site.com) criadas a partir de sites existentes, com proxy reverso e transformação dinâmica de HTML. Manutenção de sites otimizados para mobile, apps híbridos e push notifications para grandes marcas como Giuliana Flores e Flores Online.', stack: ['JavaScript', 'jQuery', 'Node.js', 'Java', 'Velocity', 'Angular', 'VTEX', 'SCSS'] },
      { role: 'Junior Full Stack Engineer', company: 'Escola Direta', onsite: true, url: 'https://www.escoladireta.com.br/', start: '2017-03', end: '2017-08', place: 'São Paulo, SP', summary: 'ERP SaaS para escolas de ensino fundamental, como o Colégio Dom Bosco: back-end em PHP com Smarty e MySQL, serviços em Node.js e app híbrido com Framework7, Ionic e Cordova, com comunicação em tempo real via Socket.io.', stack: ['PHP', 'Smarty', 'MySQL', 'Node.js', 'ASP.NET', 'jQuery', 'SCSS', 'Framework7', 'Ionic', 'Cordova', 'Socket.io', 'SQL'] },
      { role: 'IT Intern', company: 'FECAP', onsite: true, url: 'https://www.fecap.br/', start: '2016-07', end: '2016-11', place: 'São Paulo, SP', summary: 'Estágio em TI na Fundação Escola de Comércio Álvares Penteado. Desenvolvi o portal “Trabalhe Conosco” do site institucional e automatizei etapas da avaliação de candidatos, agilizando o processo de recrutamento.', stack: ['PHP', 'JavaScript', 'Oracle SQL', 'SQL'] },
    ],
    education: [
      { course: 'Engenharia de Software', institution: 'UniCesumar', period: '2026 — 2029' },
      { course: 'Ciência da Computação', institution: 'Universidade Anhembi Morumbi', period: '2023 — 2026' },
      { course: 'Sistemas de Informação', institution: 'FIAP', period: '2017 — 2020' },
      { course: 'Técnico em Informática', institution: 'FECAP', period: '2014 — 2016' },
      { course: 'Play Game', institution: 'Saga School', period: '2012 — 2014' },
    ],
    certificates: [
      { name: 'VTEX Certified (VTEX IO)', year: '2023' },
      { name: 'VTEX Certified Community FastStore', year: '2022' },
      { name: 'VTEX Certified Professional Expert em Implementação Avançada (Enterprise)', year: '2021' },
      { name: 'VTEX Partner Starter', year: '2018' },
    ],
    skills,
  },
  en: {
    languages: [
      { name: 'Portuguese', level: 'native', icon: 'icon-[circle-flags--br]' },
      { name: 'English', icon: 'icon-[circle-flags--lang-en]' },
      { name: 'Spanish', icon: 'icon-[circle-flags--lang-es]' },
      { name: 'Russian', icon: 'icon-[circle-flags--lang-ru]' },
    ],
    countries: [
      { name: 'United States', icon: 'icon-[circle-flags--us]' },
      { name: 'Peru', icon: 'icon-[circle-flags--pe]' },
      { name: 'Paraguay', icon: 'icon-[circle-flags--py]' },
    ],
    headline: 'Senior Full Stack Developer',
    location: 'São Paulo, Brazil',
    bio: [
      'I started programming at 12, building websites with Xampp, PHP, Joomla, Drupal, and WordPress. Since then I have worked across different technologies and languages, such as C# and ASP.NET, with JavaScript and PHP always as my main passion.',
      'Today I specialize in web and mobile development, with much of my career dedicated to large-scale e-commerce: headless VTEX, Next.js, performance, and critical high-availability applications.',
      'I want to live outside Brazil, and these are the options: Ireland, the United States, and other European countries.',
    ],
    relocation: 'Ireland · US · Europe',
    heritage: 'Italian · Portuguese',
    jobs: [
      { role: 'Senior Full Stack Developer', company: 'Stefanini Brasil', badge: 'Brazilian multinational', url: 'https://stefanini.com/pt', start: '2026-03', place: 'Remote', summary: 'Technology modernization projects, helping migrate and evolve government systems to current architectures and technologies.', stack: ['React', 'TypeScript', 'PHP', 'Drupal 8', 'Docker', 'SQL'] },
      { role: 'Development Consultant · Senior Full Stack Developer', company: 'Grupo Carrefour Brasil', url: 'https://grupocarrefourbrasil.com.br', start: '2023-10', end: '2026-03', place: 'Barueri, Brazil', summary: 'Ongoing projects on the Sam’s Club and Carrefour digital platforms, including the redesign and development of Sam’s Club’s new web checkout and support for critical e-commerce applications. Worked on end-to-end (E2E) integration solutions.', stack: ['VTEX', 'VTEX IO', 'Next.js', 'React', 'Tailwind CSS', 'Vite', 'Preact', 'React Native', 'TypeScript', 'JavaScript', 'jQuery', 'Node.js', 'GraphQL', 'Webpack', 'SCSS', 'Docker', 'Jira', 'SQL'] },
      { role: 'Tech Lead · Senior Full Stack Developer', company: 'Corebiz', badge: 'WPP group', url: 'https://www.wppcommerce.com.br', note: 'now WPP Commerce', start: '2021-08', end: '2023-07', place: 'Remote', summary: 'Built Carrefour’s headless e-commerce with VTEX FastStore, contributing to the Sam’s Club platforms and to large-scale, high-availability applications. VTEX headless projects for the largest grocery retail and wholesale group in Brazil.', stack: ['VTEX FastStore', 'VTEX IO', 'VTEX', 'Next.js', 'React', 'TypeScript', 'JavaScript', 'jQuery', 'Node.js', 'GraphQL', 'Webpack', 'SCSS', 'Docker', 'Jira'] },
      { role: 'Mid-Level Frontend Engineer', company: 'Enext Consultoria', badge: 'WPP group', onsite: true, url: 'https://www.wppcommerce.com.br', note: 'now WPP Commerce', start: '2019-07', end: '2021-08', place: 'São Paulo, Brazil', summary: 'E-commerce for major brands such as Mondelēz, The Beauty Box, Sestini, and Bondinho Pão de Açúcar. Highlight: Suvinil’s headless e-commerce with Next.js, an approach still rare in the VTEX ecosystem at the time.', stack: ['VTEX', 'VTEX IO', 'Next.js', 'React', 'Vue.js', 'TypeScript', 'JavaScript', 'jQuery', 'Node.js', 'GraphQL', 'Gulp', 'Webpack', 'SCSS', 'Docker'] },
      { role: 'Mid-Level Frontend Engineer', company: 'iG', onsite: true, url: 'https://www.ig.com.br', start: '2018-10', end: '2019-07', place: 'São Paulo, Brazil', summary: 'Built and maintained the front-end of the iG news portal and partner portals on a microservices architecture, plus special projects such as the Carnival coverage experiences in React.', stack: ['JavaScript', 'React', 'Node.js', 'jQuery', 'MongoDB', 'AWS', 'Vagrant', 'Docker', 'SCSS'] },
      { role: 'Junior Full Stack Developer', company: 'Viewit AI', onsite: true, url: 'http://viewit.com.br/', start: '2017-11', end: '2018-10', place: 'São Paulo, Brazil', summary: 'Web-to-Mobile projects for agency clients: dedicated mobile experiences (m.site.com) built from existing websites with a reverse proxy and dynamic HTML transformation. Maintained mobile-optimized websites, hybrid apps, and push notifications for major brands such as Giuliana Flores and Flores Online.', stack: ['JavaScript', 'jQuery', 'Node.js', 'Java', 'Velocity', 'Angular', 'VTEX', 'SCSS'] },
      { role: 'Junior Full Stack Engineer', company: 'Escola Direta', onsite: true, url: 'https://www.escoladireta.com.br/', start: '2017-03', end: '2017-08', place: 'São Paulo, Brazil', summary: 'SaaS ERP for primary schools such as Dom Bosco: PHP back-end with Smarty and MySQL, Node.js services, and a hybrid app with Framework7, Ionic, and Cordova, with real-time communication via Socket.io.', stack: ['PHP', 'Smarty', 'MySQL', 'Node.js', 'ASP.NET', 'jQuery', 'SCSS', 'Framework7', 'Ionic', 'Cordova', 'Socket.io', 'SQL'] },
      { role: 'IT Intern', company: 'FECAP', onsite: true, url: 'https://www.fecap.br/', start: '2016-07', end: '2016-11', place: 'São Paulo, Brazil', summary: 'IT internship at Fundação Escola de Comércio Álvares Penteado. Built the “Trabalhe Conosco” (careers) portal for the institutional website and automated parts of the candidate assessment process, streamlining recruitment.', stack: ['PHP', 'JavaScript', 'Oracle SQL', 'SQL'] },
    ],
    education: [
      { course: 'Software Engineering', institution: 'UniCesumar', period: '2026 — 2029' },
      { course: 'Computer Science', institution: 'Universidade Anhembi Morumbi', period: '2023 — 2026' },
      { course: 'Information Systems', institution: 'FIAP', period: '2017 — 2020' },
      { course: 'Computer Technician', institution: 'FECAP', period: '2014 — 2016' },
      { course: 'Play Game', institution: 'Saga School', period: '2012 — 2014' },
    ],
    certificates: [
      { name: 'VTEX Certified (VTEX IO)', year: '2023' },
      { name: 'VTEX Certified Community FastStore', year: '2022' },
      { name: 'VTEX Certified Professional Expert in Advanced Implementation (Enterprise)', year: '2021' },
      { name: 'VTEX Partner Starter', year: '2018' },
    ],
    skills,
  },
  es: {
    languages: [
      { name: 'Portugués', level: 'nativo', icon: 'icon-[circle-flags--br]' },
      { name: 'Inglés', icon: 'icon-[circle-flags--lang-en]' },
      { name: 'Español', icon: 'icon-[circle-flags--lang-es]' },
      { name: 'Ruso', icon: 'icon-[circle-flags--lang-ru]' },
    ],
    countries: [
      { name: 'Estados Unidos', icon: 'icon-[circle-flags--us]' },
      { name: 'Perú', icon: 'icon-[circle-flags--pe]' },
      { name: 'Paraguay', icon: 'icon-[circle-flags--py]' },
    ],
    headline: 'Desarrollador Full Stack Sénior',
    location: 'São Paulo, Brasil',
    bio: [
      'Empecé a programar a los 12 años, creando sitios web con Xampp, PHP, Joomla, Drupal y WordPress. Desde entonces he trabajado con distintas tecnologías y lenguajes, como C# y ASP.NET, con JavaScript y PHP siempre como mi principal pasión.',
      'Hoy me especializo en desarrollo web y mobile, con gran parte de mi carrera dedicada al e-commerce a gran escala: headless en VTEX, Next.js, rendimiento y aplicaciones críticas de alta disponibilidad.',
      'Quiero vivir fuera de Brasil, y estas son las opciones: Irlanda, Estados Unidos y otros países de Europa.',
    ],
    relocation: 'Irlanda · EE. UU. · Europa',
    heritage: 'Italiana · Portuguesa',
    jobs: [
      { role: 'Senior Full Stack Developer', company: 'Stefanini Brasil', badge: 'multinacional brasileña', url: 'https://stefanini.com/pt', start: '2026-03', place: 'Remoto', summary: 'Proyectos de modernización tecnológica, participando en la migración y evolución de sistemas gubernamentales hacia arquitecturas y tecnologías actuales.', stack: ['React', 'TypeScript', 'PHP', 'Drupal 8', 'Docker', 'SQL'] },
      { role: 'Development Consultant · Senior Full Stack Developer', company: 'Grupo Carrefour Brasil', url: 'https://grupocarrefourbrasil.com.br', start: '2023-10', end: '2026-03', place: 'Barueri, Brasil', summary: 'Proyectos y mejoras continuas en las plataformas digitales de Sam’s Club y Carrefour, incluyendo el rediseño y desarrollo del nuevo checkout web de Sam’s Club y el soporte de aplicaciones críticas de e-commerce. Actuación en soluciones de integración de punta a punta (E2E).', stack: ['VTEX', 'VTEX IO', 'Next.js', 'React', 'Tailwind CSS', 'Vite', 'Preact', 'React Native', 'TypeScript', 'JavaScript', 'jQuery', 'Node.js', 'GraphQL', 'Webpack', 'SCSS', 'Docker', 'Jira', 'SQL'] },
      { role: 'Tech Lead · Senior Full Stack Developer', company: 'Corebiz', badge: 'grupo WPP', url: 'https://www.wppcommerce.com.br', note: 'hoy WPP Commerce', start: '2021-08', end: '2023-07', place: 'Remoto', summary: 'Desarrollo e implementación del e-commerce headless de Carrefour con VTEX FastStore, contribuyendo a las plataformas de Sam’s Club y a aplicaciones de alta disponibilidad y gran escala. Proyectos headless en VTEX para el mayor grupo de comercio minorista y mayorista de alimentos de Brasil.', stack: ['VTEX FastStore', 'VTEX IO', 'VTEX', 'Next.js', 'React', 'TypeScript', 'JavaScript', 'jQuery', 'Node.js', 'GraphQL', 'Webpack', 'SCSS', 'Docker', 'Jira'] },
      { role: 'Mid-Level Frontend Engineer', company: 'Enext Consultoria', badge: 'grupo WPP', onsite: true, url: 'https://www.wppcommerce.com.br', note: 'hoy WPP Commerce', start: '2019-07', end: '2021-08', place: 'São Paulo, Brasil', summary: 'E-commerce para grandes marcas como Mondelēz, The Beauty Box, Sestini y Bondinho Pão de Açúcar. Destaque: el e-commerce headless de Suvinil con Next.js, un enfoque todavía poco común en el ecosistema VTEX en esa época.', stack: ['VTEX', 'VTEX IO', 'Next.js', 'React', 'Vue.js', 'TypeScript', 'JavaScript', 'jQuery', 'Node.js', 'GraphQL', 'Gulp', 'Webpack', 'SCSS', 'Docker'] },
      { role: 'Mid-Level Frontend Engineer', company: 'iG', onsite: true, url: 'https://www.ig.com.br', start: '2018-10', end: '2019-07', place: 'São Paulo, Brasil', summary: 'Desarrollo y mantenimiento del front-end del Portal iG y de portales asociados, en una arquitectura de microservicios, además de proyectos especiales como las experiencias digitales de la cobertura del Carnaval en React.', stack: ['JavaScript', 'React', 'Node.js', 'jQuery', 'MongoDB', 'AWS', 'Vagrant', 'Docker', 'SCSS'] },
      { role: 'Junior Full Stack Developer', company: 'Viewit AI', onsite: true, url: 'http://viewit.com.br/', start: '2017-11', end: '2018-10', place: 'São Paulo, Brasil', summary: 'Proyectos Web-to-Mobile para clientes de la agencia: experiencias mobile dedicadas (m.site.com) creadas a partir de sitios existentes, con proxy inverso y transformación dinámica de HTML. Mantenimiento de sitios optimizados para mobile, apps híbridas y push notifications para grandes marcas como Giuliana Flores y Flores Online.', stack: ['JavaScript', 'jQuery', 'Node.js', 'Java', 'Velocity', 'Angular', 'VTEX', 'SCSS'] },
      { role: 'Junior Full Stack Engineer', company: 'Escola Direta', onsite: true, url: 'https://www.escoladireta.com.br/', start: '2017-03', end: '2017-08', place: 'São Paulo, Brasil', summary: 'ERP SaaS para escuelas de educación primaria, como el Colegio Dom Bosco: back-end en PHP con Smarty y MySQL, servicios en Node.js y app híbrida con Framework7, Ionic y Cordova, con comunicación en tiempo real vía Socket.io.', stack: ['PHP', 'Smarty', 'MySQL', 'Node.js', 'ASP.NET', 'jQuery', 'SCSS', 'Framework7', 'Ionic', 'Cordova', 'Socket.io', 'SQL'] },
      { role: 'IT Intern', company: 'FECAP', onsite: true, url: 'https://www.fecap.br/', start: '2016-07', end: '2016-11', place: 'São Paulo, Brasil', summary: 'Pasantía de TI en la Fundação Escola de Comércio Álvares Penteado. Desarrollé el portal “Trabalhe Conosco” (empleos) del sitio institucional y automaticé etapas de la evaluación de candidatos, agilizando el proceso de reclutamiento.', stack: ['PHP', 'JavaScript', 'Oracle SQL', 'SQL'] },
    ],
    education: [
      { course: 'Ingeniería de Software', institution: 'UniCesumar', period: '2026 — 2029' },
      { course: 'Ciencias de la Computación', institution: 'Universidade Anhembi Morumbi', period: '2023 — 2026' },
      { course: 'Sistemas de Información', institution: 'FIAP', period: '2017 — 2020' },
      { course: 'Técnico en Informática', institution: 'FECAP', period: '2014 — 2016' },
      { course: 'Play Game', institution: 'Saga School', period: '2012 — 2014' },
    ],
    certificates: [
      { name: 'VTEX Certified (VTEX IO)', year: '2023' },
      { name: 'VTEX Certified Community FastStore', year: '2022' },
      { name: 'VTEX Certified Professional Expert en Implementación Avanzada (Enterprise)', year: '2021' },
      { name: 'VTEX Partner Starter', year: '2018' },
    ],
    skills,
  },
} satisfies Record<Locale, About>;

export default about;

/**
 * Clientes e marcas em que trabalhei, pelas empresas onde estive (mural de logos do Gabriel).
 * Usado no destaque da página Sobre. `via` é a empresa pela qual atendi, quando ela aparece no site.
 * Fora da conta: clientes que não posso citar (projetos de governo na Stefanini).
 */
export const clients: { name: string; via?: string }[] = [
  { name: 'Sephora' },
  { name: 'O Boticário' },
  { name: 'Sestini', via: 'Enext Consultoria' },
  { name: 'Avon' },
  { name: 'Trousseau' },
  { name: 'The Beauty Box', via: 'Enext Consultoria' },
  { name: 'Suvinil', via: 'Enext Consultoria' },
  { name: 'Carrefour', via: 'Corebiz' },
  { name: '99' },
  { name: "Sam's Club", via: 'Grupo Carrefour Brasil' },
  { name: 'Ricardo Eletro' },
  { name: 'Atacadão' },
  { name: 'Paola Da Vinci' },
  { name: 'HP' },
  { name: 'Mondelēz International', via: 'Enext Consultoria' },
  { name: 'Giuliana Flores', via: 'Viewit AI' },
  { name: 'Flores Online', via: 'Viewit AI' },
  { name: 'Escola Direta' },
  { name: 'Malwee' },
  { name: 'Bondinho Pão de Açúcar', via: 'Enext Consultoria' },
  { name: 'NichPC' },
  { name: 'MOB' },
  { name: 'Dental Partner' },
  { name: 'Dental Cremer' },
  { name: 'OdontoPrev' },
  { name: 'iG' },
  { name: 'Zinzane' },
  { name: 'O Dia' },
  { name: 'Pontofrio' },
];
