import type { Locale } from '../lib/i18n';

export type Like = { name: string; text?: string; url?: string; icon?: string | string[]; /** Bandeira depois do nome: país de origem ou a do movimento. */ flag?: string };
type Likes = {
  title: string; lead: string;
  /** Do que sou fã, por assunto. Para acrescentar algo, inclua um item em `items`, ou na seção certa de `sections` quando o assunto for dividido (a música, por gênero). */
  groups: ({ title: string; icon: string; lead?: string } & ({ items: Like[]; sections?: never } | { sections: { title: string; items: Like[] }[]; items?: never }))[];
};

const likes: Record<Locale, Likes> = {
  'pt-br': {
    title: 'Do que sou fã',
    lead: 'O que ouço, o que acompanho e no que acredito, fora do código.',
    groups: [
      { title: 'Música', icon: 'icon-[lucide--music]', sections: [
        { title: 'Metal', items: [
          { name: 'Metallica', flag: 'icon-[circle-flags--us]', icon: 'icon-[lucide--guitar]', text: 'Banda de heavy metal.', url: 'https://www.metallica.com/' },
          { name: 'Iron Maiden', flag: 'icon-[circle-flags--gb]', icon: 'icon-[lucide--guitar]', text: 'Banda de heavy metal.', url: 'https://www.ironmaiden.com/' },
        ] },
        { title: 'Rock gótico', items: [{ name: 'The Mission UK', flag: 'icon-[circle-flags--gb]', icon: 'icon-[lucide--guitar]', text: 'Banda de rock gótico.' }] },
        { title: 'Eletrônica', items: [
          { name: 'MEDUZA', flag: 'icon-[circle-flags--it]', icon: 'icon-[lucide--headphones]', text: 'Trio italiano de house.' },
          { name: 'Solomun', flag: 'icon-[circle-flags--ba]', icon: 'icon-[lucide--headphones]', text: 'DJ e produtor bósnio-alemão de house e techno.' },
        ] },
      ] },
      { title: 'Religião', icon: 'icon-[lucide--church]', items: [{ name: 'Cristão', icon: 'icon-[lucide--cross]', text: 'Sou cristão.' }] },
      { title: 'Política', icon: 'icon-[lucide--landmark]', items: [
        { name: 'Centro-liberal', icon: 'icon-[lucide--scale]', text: 'Acredito em mercado livre, em Estado menor e em liberdade para discordar. Leio bastante os liberais e os anarcocapitalistas.' },
        { name: 'Ucrânia', icon: 'icon-[circle-flags--ua]', text: 'Apoio o direito da Ucrânia de se defender.' },
        { name: 'Israel', icon: 'icon-[circle-flags--il]', text: 'Apoio o direito de Israel de se defender.' },
        { name: 'Pessoas primeiro', icon: 'icon-[lucide--handshake]', text: 'Nasci no Brasil e vejo esses conflitos de longe. Não tenho nada contra o povo de nenhum país e já aprendi muito com pessoas do mundo todo. Quando discordo de alguém, prefiro conversar, com a história na mão.' },
      ] },
      { title: 'Ideias', icon: 'icon-[lucide--lightbulb]', items: [{ name: 'ANCAP.SU', flag: 'rounded-full border border-base-content/40 bg-[linear-gradient(135deg,#fcd000_50%,#000_50%)]', icon: 'icon-[simple-icons--youtube]', text: 'Canal brasileiro sobre libertarianismo e anarcocapitalismo.', url: 'https://www.youtube.com/@ancapsu' }] },
      { title: 'Tecnologia', icon: 'icon-[lucide--code-xml]', items: [
        { name: 'JavaScript', flag: 'icon-[circle-flags--us]', icon: 'icon-[simple-icons--javascript]', text: 'Minha linguagem favorita.', url: 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript' },
        { name: 'Go', flag: 'icon-[circle-flags--us]', icon: 'icon-[simple-icons--go]', text: 'Minha segunda linguagem favorita.', url: 'https://go.dev/' },
        { name: 'Rust', flag: 'icon-[circle-flags--us]', icon: 'icon-[simple-icons--rust]', text: 'Estou gostando bastante de usar.', url: 'https://rust-lang.org/pt-BR/' },
      ] },
      { title: 'Idiomas', icon: 'icon-[lucide--languages]', lead: 'Estudo e pratico com frequência.', items: [
        { name: 'Inglês', icon: 'icon-[circle-flags--lang-en]' },
        { name: 'Espanhol', icon: 'icon-[circle-flags--lang-es]' },
        { name: 'Russo', icon: 'icon-[circle-flags--lang-ru]' },
      ] },
    ],
  },
  en: {
    title: 'My likes',
    lead: 'What I listen to, what I follow, and what I believe in, away from code.',
    groups: [
      { title: 'Music', icon: 'icon-[lucide--music]', sections: [
        { title: 'Metal', items: [
          { name: 'Metallica', flag: 'icon-[circle-flags--us]', icon: 'icon-[lucide--guitar]', text: 'Heavy metal band.', url: 'https://www.metallica.com/' },
          { name: 'Iron Maiden', flag: 'icon-[circle-flags--gb]', icon: 'icon-[lucide--guitar]', text: 'Heavy metal band.', url: 'https://www.ironmaiden.com/' },
        ] },
        { title: 'Gothic rock', items: [{ name: 'The Mission UK', flag: 'icon-[circle-flags--gb]', icon: 'icon-[lucide--guitar]', text: 'Gothic rock band.' }] },
        { title: 'Electronic', items: [
          { name: 'MEDUZA', flag: 'icon-[circle-flags--it]', icon: 'icon-[lucide--headphones]', text: 'Italian house trio.' },
          { name: 'Solomun', flag: 'icon-[circle-flags--ba]', icon: 'icon-[lucide--headphones]', text: 'Bosnian-German house and techno DJ and producer.' },
        ] },
      ] },
      { title: 'Religion', icon: 'icon-[lucide--church]', items: [{ name: 'Christian', icon: 'icon-[lucide--cross]', text: 'I am a Christian.' }] },
      { title: 'Politics', icon: 'icon-[lucide--landmark]', items: [
        { name: 'Centrist classical liberal', icon: 'icon-[lucide--scale]', text: 'I believe in free markets, a smaller state, and the freedom to disagree. I read a lot of classical liberal and anarcho-capitalist authors.' },
        { name: 'Ukraine', icon: 'icon-[circle-flags--ua]', text: 'I support Ukraine’s right to defend itself.' },
        { name: 'Israel', icon: 'icon-[circle-flags--il]', text: 'I support Israel’s right to defend itself.' },
        { name: 'People first', icon: 'icon-[lucide--handshake]', text: 'I was born in Brazil and see these conflicts from afar. I have nothing against the people of any country, and I have learned a lot from people all over the world. When I disagree with someone, I would rather talk, with history at hand.' },
      ] },
      { title: 'Ideas', icon: 'icon-[lucide--lightbulb]', items: [{ name: 'ANCAP.SU', flag: 'rounded-full border border-base-content/40 bg-[linear-gradient(135deg,#fcd000_50%,#000_50%)]', icon: 'icon-[simple-icons--youtube]', text: 'Brazilian channel on libertarianism and anarcho-capitalism.', url: 'https://www.youtube.com/@ancapsu' }] },
      { title: 'Technology', icon: 'icon-[lucide--code-xml]', items: [
        { name: 'JavaScript', flag: 'icon-[circle-flags--us]', icon: 'icon-[simple-icons--javascript]', text: 'My favorite language.', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },
        { name: 'Go', flag: 'icon-[circle-flags--us]', icon: 'icon-[simple-icons--go]', text: 'My second favorite language.', url: 'https://go.dev/' },
        { name: 'Rust', flag: 'icon-[circle-flags--us]', icon: 'icon-[simple-icons--rust]', text: 'I am really enjoying using it.', url: 'https://rust-lang.org/' },
      ] },
      { title: 'Languages', icon: 'icon-[lucide--languages]', lead: 'I study and practice them often.', items: [
        { name: 'English', icon: 'icon-[circle-flags--lang-en]' },
        { name: 'Spanish', icon: 'icon-[circle-flags--lang-es]' },
        { name: 'Russian', icon: 'icon-[circle-flags--lang-ru]' },
      ] },
    ],
  },
  es: {
    title: 'De qué soy fan',
    lead: 'Lo que escucho, lo que sigo y en lo que creo, fuera del código.',
    groups: [
      { title: 'Música', icon: 'icon-[lucide--music]', sections: [
        { title: 'Metal', items: [
          { name: 'Metallica', flag: 'icon-[circle-flags--us]', icon: 'icon-[lucide--guitar]', text: 'Banda de heavy metal.', url: 'https://www.metallica.com/' },
          { name: 'Iron Maiden', flag: 'icon-[circle-flags--gb]', icon: 'icon-[lucide--guitar]', text: 'Banda de heavy metal.', url: 'https://www.ironmaiden.com/' },
        ] },
        { title: 'Rock gótico', items: [{ name: 'The Mission UK', flag: 'icon-[circle-flags--gb]', icon: 'icon-[lucide--guitar]', text: 'Banda de rock gótico.' }] },
        { title: 'Electrónica', items: [
          { name: 'MEDUZA', flag: 'icon-[circle-flags--it]', icon: 'icon-[lucide--headphones]', text: 'Trío italiano de house.' },
          { name: 'Solomun', flag: 'icon-[circle-flags--ba]', icon: 'icon-[lucide--headphones]', text: 'DJ y productor bosnio-alemán de house y techno.' },
        ] },
      ] },
      { title: 'Religión', icon: 'icon-[lucide--church]', items: [{ name: 'Cristiano', icon: 'icon-[lucide--cross]', text: 'Soy cristiano.' }] },
      { title: 'Política', icon: 'icon-[lucide--landmark]', items: [
        { name: 'Centro-liberal', icon: 'icon-[lucide--scale]', text: 'Creo en el libre mercado, en un Estado más pequeño y en la libertad de discrepar. Leo mucho a los liberales y a los anarcocapitalistas.' },
        { name: 'Ucrania', icon: 'icon-[circle-flags--ua]', text: 'Apoyo el derecho de Ucrania a defenderse.' },
        { name: 'Israel', icon: 'icon-[circle-flags--il]', text: 'Apoyo el derecho de Israel a defenderse.' },
        { name: 'Las personas primero', icon: 'icon-[lucide--handshake]', text: 'Nací en Brasil y veo estos conflictos de lejos. No tengo nada contra el pueblo de ningún país y aprendí mucho con personas de todo el mundo. Cuando no estoy de acuerdo con alguien, prefiero conversar, con la historia en la mano.' },
      ] },
      { title: 'Ideas', icon: 'icon-[lucide--lightbulb]', items: [{ name: 'ANCAP.SU', flag: 'rounded-full border border-base-content/40 bg-[linear-gradient(135deg,#fcd000_50%,#000_50%)]', icon: 'icon-[simple-icons--youtube]', text: 'Canal brasileño sobre libertarismo y anarcocapitalismo.', url: 'https://www.youtube.com/@ancapsu' }] },
      { title: 'Tecnología', icon: 'icon-[lucide--code-xml]', items: [
        { name: 'JavaScript', flag: 'icon-[circle-flags--us]', icon: 'icon-[simple-icons--javascript]', text: 'Mi lenguaje favorito.', url: 'https://developer.mozilla.org/es/docs/Web/JavaScript' },
        { name: 'Go', flag: 'icon-[circle-flags--us]', icon: 'icon-[simple-icons--go]', text: 'Mi segundo lenguaje favorito.', url: 'https://go.dev/' },
        { name: 'Rust', flag: 'icon-[circle-flags--us]', icon: 'icon-[simple-icons--rust]', text: 'Me está gustando mucho usarlo.', url: 'https://rust-lang.org/es/' },
      ] },
      { title: 'Idiomas', icon: 'icon-[lucide--languages]', lead: 'Los estudio y practico con frecuencia.', items: [
        { name: 'Inglés', icon: 'icon-[circle-flags--lang-en]' },
        { name: 'Español', icon: 'icon-[circle-flags--lang-es]' },
        { name: 'Ruso', icon: 'icon-[circle-flags--lang-ru]' },
      ] },
    ],
  },
};

export default likes;
