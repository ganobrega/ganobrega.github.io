import type { Locale } from '../lib/i18n';

export type Sponsor = {
  name: string;
  /** Com a origem no endereço, para a empresa medir: https://exemplo.com/?utm_source=ganobrega.github.io&utm_medium=sponsor */
  url: string;
  /** Classe do Iconify, por exemplo `icon-[simple-icons--astro]`. */
  icon?: string;
  /** Uma frase sobre o produto: aparece ao passar o mouse e na página de patrocínio. */
  tagline: Record<Locale, string>;
};

/** Patrocinadores ativos, na ordem em que aparecem. Vazio: a faixa mostra só o convite. */
const sponsors: Sponsor[] = [];

export default sponsors;
