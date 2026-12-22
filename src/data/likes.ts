import type { Locale } from '../lib/i18n';

type Like = { name: string; text?: string; url?: string; icon?: string | string[]; /** Bandeira depois do nome: país de origem ou a do movimento. */ flag?: string };
type Likes = {
  title: string; lead: string;
  /** Do que sou fã, por assunto. Para acrescentar algo, inclua um item em `items`. */
  groups: { title: string; icon: string; lead?: string; items: Like[] }[];
};

const likes: Record<Locale, Likes> = {
  'pt-br': {
    title: 'Do que sou fã',
    lead: 'O que ouço, o que acompanho e no que acredito, fora do código.',
    groups: [
      { title: 'Música', icon: 'icon-[lucide--music]', items: [{ name: 'Metallica', flag: 'icon-[circle-flags--us]', icon: 'icon-[lucide--guitar]', text: 'Banda de heavy metal.', url: 'https://www.metallica.com/' }] },
      { title: 'Fé', icon: 'icon-[lucide--church]', items: [{ name: 'Cristão', icon: 'icon-[lucide--cross]', text: 'Sou cristão e apoio o povo judeu.' }] },
      { title: 'Política', icon: 'icon-[lucide--landmark]', items: [
        { name: 'Centro-liberal', icon: 'icon-[lucide--scale]', text: 'Acredito em mercado livre, em Estado menor e em liberdade para discordar. Leio bastante os liberais e os anarcocapitalistas.' },
        { name: 'Ucrânia e Israel', icon: ['icon-[circle-flags--ua]', 'icon-[circle-flags--il]'], text: 'Apoio o direito dos dois países de se defenderem.' },
        { name: 'Pessoas primeiro', icon: 'icon-[lucide--handshake]', text: 'Já conheci pessoas do mundo todo e aprendi muito com elas. Não tenho nada contra o povo de nenhum país. Nasci no Brasil e vejo os conflitos de longe, então não tenho como defender os dois lados. Quando discordo de alguém, prefiro conversar, com a história na mão.' },
      ] },
      { title: 'Ideias', icon: 'icon-[lucide--lightbulb]', items: [{ name: 'ANCAP.SU', flag: 'rounded-full border border-base-content/40 bg-[linear-gradient(135deg,#fcd000_50%,#000_50%)]', icon: 'icon-[simple-icons--youtube]', text: 'Canal brasileiro sobre libertarianismo e anarcocapitalismo.', url: 'https://www.youtube.com/@ancapsu' }] },
      { title: 'Tecnologia', icon: 'icon-[lucide--code-xml]', items: [
        { name: 'Zig', flag: 'icon-[circle-flags--us]', icon: 'icon-[simple-icons--zig]', text: 'Linguagem de sistemas pequena e direta.', url: 'https://ziglang.org/' },
        { name: 'Lua', flag: 'icon-[circle-flags--br]', icon: 'icon-[simple-icons--lua]', text: 'Linguagem brasileira que vive dentro de outros programas.', url: 'https://www.lua.org/portugues.html' },
      ] },
      { title: 'Idiomas', icon: 'icon-[lucide--languages]', lead: 'Estudo e pratico com frequência.', items: [
        { name: 'Inglês', icon: 'icon-[circle-flags--lang-en]' },
        { name: 'Espanhol', icon: 'icon-[circle-flags--lang-es]' },
        { name: 'Russo', icon: 'icon-[circle-flags--lang-ru]' },
      ] },
    ],
  },
  en: {
    title: 'What I’m a fan of',
    lead: 'What I listen to, what I follow, and what I believe in, away from code.',
    groups: [
      { title: 'Music', icon: 'icon-[lucide--music]', items: [{ name: 'Metallica', flag: 'icon-[circle-flags--us]', icon: 'icon-[lucide--guitar]', text: 'Heavy metal band.', url: 'https://www.metallica.com/' }] },
      { title: 'Faith', icon: 'icon-[lucide--church]', items: [{ name: 'Christian', icon: 'icon-[lucide--cross]', text: 'I am a Christian, and I stand with the Jewish people.' }] },
      { title: 'Politics', icon: 'icon-[lucide--landmark]', items: [
        { name: 'Centrist classical liberal', icon: 'icon-[lucide--scale]', text: 'I believe in free markets, a smaller state, and the freedom to disagree. I read a lot of classical liberal and anarcho-capitalist authors.' },
        { name: 'Ukraine and Israel', icon: ['icon-[circle-flags--ua]', 'icon-[circle-flags--il]'], text: 'I support the right of both countries to defend themselves.' },
        { name: 'People first', icon: 'icon-[lucide--handshake]', text: 'I have met people from all over the world and learned a lot from them. I have nothing against the people of any country. I was born in Brazil and see these conflicts from afar, so I cannot really speak for both sides. When I disagree with someone, I would rather talk, with history at hand.' },
      ] },
      { title: 'Ideas', icon: 'icon-[lucide--lightbulb]', items: [{ name: 'ANCAP.SU', flag: 'rounded-full border border-base-content/40 bg-[linear-gradient(135deg,#fcd000_50%,#000_50%)]', icon: 'icon-[simple-icons--youtube]', text: 'Brazilian channel on libertarianism and anarcho-capitalism.', url: 'https://www.youtube.com/@ancapsu' }] },
      { title: 'Technology', icon: 'icon-[lucide--code-xml]', items: [
        { name: 'Zig', flag: 'icon-[circle-flags--us]', icon: 'icon-[simple-icons--zig]', text: 'A small, direct systems language.', url: 'https://ziglang.org/' },
        { name: 'Lua', flag: 'icon-[circle-flags--br]', icon: 'icon-[simple-icons--lua]', text: 'A Brazilian language that lives inside other programs.', url: 'https://www.lua.org/' },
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
      { title: 'Música', icon: 'icon-[lucide--music]', items: [{ name: 'Metallica', flag: 'icon-[circle-flags--us]', icon: 'icon-[lucide--guitar]', text: 'Banda de heavy metal.', url: 'https://www.metallica.com/' }] },
      { title: 'Fe', icon: 'icon-[lucide--church]', items: [{ name: 'Cristiano', icon: 'icon-[lucide--cross]', text: 'Soy cristiano y apoyo al pueblo judío.' }] },
      { title: 'Política', icon: 'icon-[lucide--landmark]', items: [
        { name: 'Centro-liberal', icon: 'icon-[lucide--scale]', text: 'Creo en el libre mercado, en un Estado más pequeño y en la libertad de discrepar. Leo mucho a los liberales y a los anarcocapitalistas.' },
        { name: 'Ucrania e Israel', icon: ['icon-[circle-flags--ua]', 'icon-[circle-flags--il]'], text: 'Apoyo el derecho de los dos países a defenderse.' },
        { name: 'Las personas primero', icon: 'icon-[lucide--handshake]', text: 'He conocido a personas de todo el mundo y aprendí mucho con ellas. No tengo nada contra el pueblo de ningún país. Nací en Brasil y veo los conflictos de lejos, así que no puedo defender a los dos lados. Cuando no estoy de acuerdo con alguien, prefiero conversar, con la historia en la mano.' },
      ] },
      { title: 'Ideas', icon: 'icon-[lucide--lightbulb]', items: [{ name: 'ANCAP.SU', flag: 'rounded-full border border-base-content/40 bg-[linear-gradient(135deg,#fcd000_50%,#000_50%)]', icon: 'icon-[simple-icons--youtube]', text: 'Canal brasileño sobre libertarismo y anarcocapitalismo.', url: 'https://www.youtube.com/@ancapsu' }] },
      { title: 'Tecnología', icon: 'icon-[lucide--code-xml]', items: [
        { name: 'Zig', flag: 'icon-[circle-flags--us]', icon: 'icon-[simple-icons--zig]', text: 'Lenguaje de sistemas pequeño y directo.', url: 'https://ziglang.org/' },
        { name: 'Lua', flag: 'icon-[circle-flags--br]', icon: 'icon-[simple-icons--lua]', text: 'Lenguaje brasileño que vive dentro de otros programas.', url: 'https://www.lua.org/' },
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
