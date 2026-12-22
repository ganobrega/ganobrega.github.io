import type { Locale } from '../lib/i18n';

type Like = { name: string; text: string; url?: string };
type Likes = {
  title: string; lead: string;
  /** No que acredito: texto e etiquetas. */
  beliefs: { title: string; text: string[]; tags: string[] };
  /** Do que sou fã, por assunto. Para acrescentar algo, inclua um item em `items`. */
  groups: { title: string; icon: string; items: Like[] }[];
};

const likes: Record<Locale, Likes> = {
  'pt-br': {
    title: 'Do que sou fã',
    lead: 'O que ouço, o que acompanho e no que acredito, fora do código.',
    beliefs: {
      title: 'No que acredito',
      text: [
        'Sou uma pessoa conservadora e de direita. Não sou extremista: eu me vejo como alguém de centro-liberal.',
        'Compartilho de ideias liberais e anarcocapitalistas.',
      ],
      tags: ['Conservador', 'Direita', 'Centro-liberal', 'Liberalismo', 'Anarcocapitalismo'],
    },
    groups: [
      { title: 'Música', icon: 'icon-[lucide--guitar]', items: [{ name: 'Metallica', text: 'Banda de heavy metal.', url: 'https://www.metallica.com/' }] },
      { title: 'Ideias', icon: 'icon-[lucide--megaphone]', items: [{ name: 'ANCAP.SU', text: 'Canal brasileiro sobre libertarianismo e anarcocapitalismo.', url: 'https://www.youtube.com/@ancapsu' }] },
      { title: 'Tecnologia', icon: 'icon-[lucide--code-xml]', items: [
        { name: 'Zig', text: 'Linguagem de sistemas pequena e direta.', url: 'https://ziglang.org/' },
        { name: 'Lua', text: 'Linguagem brasileira que vive dentro de outros programas.', url: 'https://www.lua.org/portugues.html' },
      ] },
    ],
  },
  en: {
    title: 'What I’m a fan of',
    lead: 'What I listen to, what I follow, and what I believe in, away from code.',
    beliefs: {
      title: 'What I believe in',
      text: [
        'I am a conservative, right-wing person. I am not an extremist: I see myself as center-liberal, in the classical, free-market sense.',
        'I share classical liberal and anarcho-capitalist ideas.',
      ],
      tags: ['Conservative', 'Right-wing', 'Center-liberal', 'Classical liberalism', 'Anarcho-capitalism'],
    },
    groups: [
      { title: 'Music', icon: 'icon-[lucide--guitar]', items: [{ name: 'Metallica', text: 'Heavy metal band.', url: 'https://www.metallica.com/' }] },
      { title: 'Ideas', icon: 'icon-[lucide--megaphone]', items: [{ name: 'ANCAP.SU', text: 'Brazilian channel on libertarianism and anarcho-capitalism.', url: 'https://www.youtube.com/@ancapsu' }] },
      { title: 'Technology', icon: 'icon-[lucide--code-xml]', items: [
        { name: 'Zig', text: 'A small, direct systems language.', url: 'https://ziglang.org/' },
        { name: 'Lua', text: 'A Brazilian language that lives inside other programs.', url: 'https://www.lua.org/' },
      ] },
    ],
  },
  es: {
    title: 'De qué soy fan',
    lead: 'Lo que escucho, lo que sigo y en lo que creo, fuera del código.',
    beliefs: {
      title: 'En qué creo',
      text: [
        'Soy una persona conservadora y de derecha. No soy extremista: me veo como alguien de centro-liberal.',
        'Comparto ideas liberales y anarcocapitalistas.',
      ],
      tags: ['Conservador', 'Derecha', 'Centro-liberal', 'Liberalismo', 'Anarcocapitalismo'],
    },
    groups: [
      { title: 'Música', icon: 'icon-[lucide--guitar]', items: [{ name: 'Metallica', text: 'Banda de heavy metal.', url: 'https://www.metallica.com/' }] },
      { title: 'Ideas', icon: 'icon-[lucide--megaphone]', items: [{ name: 'ANCAP.SU', text: 'Canal brasileño sobre libertarismo y anarcocapitalismo.', url: 'https://www.youtube.com/@ancapsu' }] },
      { title: 'Tecnología', icon: 'icon-[lucide--code-xml]', items: [
        { name: 'Zig', text: 'Lenguaje de sistemas pequeño y directo.', url: 'https://ziglang.org/' },
        { name: 'Lua', text: 'Lenguaje brasileño que vive dentro de otros programas.', url: 'https://www.lua.org/' },
      ] },
    ],
  },
};

export default likes;
