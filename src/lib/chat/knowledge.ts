import about from '../../data/about';
import raw from '../../data/chat/sobre-mim.md?raw';
import { phone } from '../contact';
import type { Locale } from '../i18n';

export type Faq = { question: string; answer: string };
export type Knowledge = { text: string; techs: string[]; faqs: Faq[] };

const stripComments = (s: string) => s.replace(/<!--[\s\S]*?-->/g, '').replace(/\n{3,}/g, '\n\n').trim();

function section(md: string, title: string) {
  const match = md.match(new RegExp(`^## ${title}\\s*$([\\s\\S]*?)(?=^## |(?![\\s\\S]))`, 'm'));
  return match?.[1] ?? '';
}

/** Monta o conhecimento do chat: documento editável + dados da página Sobre. */
export function buildKnowledge(locale: Locale): Knowledge {
  const doc = stripComments(raw);
  const me = about[locale];

  const listed = section(doc, 'Tecnologias e ferramentas').split('\n').map((l) => l.replace(/^- /, '').trim()).filter(Boolean);
  const techs = [...new Set([...me.skills, ...me.jobs.flatMap((j) => j.stack), ...listed])];

  const faqs = section(doc, 'Perguntas frequentes')
    .split(/^### /m)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block) => {
      const [question, ...rest] = block.split(/\r?\n/);
      // Linhas "en: …" e "es: …" trazem a tradução da resposta; o resto é a resposta em português.
      const translated = Object.fromEntries(rest.flatMap((l) => { const m = l.match(/^(en|es):\s*(.+)$/); return m ? [[m[1], m[2].trim()]] : []; }));
      const pt = rest.filter((l) => !/^(en|es):/.test(l)).join(' ').replace(/\s+/g, ' ').trim();
      return { question: question.trim(), answer: (locale !== 'pt-br' && translated[locale]) || pt };
    })
    .filter((f) => f.answer);

  const generated = [
    '## Nome',
    '- Nome completo: Gabriel Nobrega de Azevedo (assina como Gabriel Nobrega; GitHub ganobrega).',
    '## Experiência profissional',
    ...me.jobs.map((j) => `- ${j.role} na ${j.company} (${j.start}${j.end ? ` a ${j.end}` : ' até hoje'}, ${j.place}): ${j.summary} Stack: ${j.stack.join(', ')}.`),
    '## Formação',
    ...me.education.map((e) => `- ${e.course}, ${e.institution} (${e.period})`),
    '## Certificações',
    ...me.certificates.map((c) => `- ${c.name} (${c.year})`),
    '## Competências',
    techs.join(', '),
    '## Idiomas',
    me.languages.map((l) => (l.level ? `${l.name} (${l.level})` : l.name)).join(', '),
    '## Países visitados',
    me.countries.map((c) => c.name).join(', '),
    '## Contato',
    `WhatsApp: ${phone.display}. LinkedIn: linkedin.com/in/gabriel-nobrega. GitHub: github.com/ganobrega.`,
  ].join('\n');

  const langs = me.languages.map((l) => (l.level ? `${l.name} (${l.level})` : l.name)).join(', ');
  const autoFaqs: Faq[] = [
    { question: 'Quais idiomas ele fala? idiomas línguas inglês espanhol languages speak english spanish idiomas habla', answer: langs + '.' },
    { question: 'Onde ele estudou? formação faculdade graduação universidade education degree college estudió universidad', answer: me.education.map((e) => `${e.course} (${e.institution}, ${e.period})`).join('; ') + '.' },
    { question: 'Quais certificações ele tem? certificado certificação certificada VTEX certificates certified certification certificaciones certificado', answer: me.certificates.map((c) => `${c.name} (${c.year})`).join('; ') + '.' },
    { question: 'Quais países ele visitou? países viagens viajou countries visited travel países visitó viajes', answer: me.countries.map((c) => c.name).join(', ') + '.' },
    { question: 'Onde ele já trabalhou? empresas experiência carreira trabalhos anteriores companies worked experience career empresas trabajó experiencia', answer: me.jobs.map((j) => `${j.company} (${j.start.slice(0, 4)}${j.end ? `–${j.end.slice(0, 4)}` : '–'})`).join(', ') + '.' },
  ];

  return { text: `${doc}\n\n${generated}`, techs, faqs: [...faqs, ...autoFaqs] };
}
