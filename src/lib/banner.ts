/**
 * EXPERIMENTAL: banners dos artigos. `false` esconde os banners das páginas; a imagem de
 * compartilhamento continua, só com o título e o desenho padrão.
 */
export const BANNERS_ENABLED = true;

/** Todo desenho ocupa esta área. */
export const BANNER = { width: 1200, height: 400 };

// Um SVG por artigo, com o nome do translationKey: as traduções usam o mesmo desenho.
const files = import.meta.glob<string>('../banners/*.svg', { query: '?raw', import: 'default', eager: true });

/** Miolo do SVG (sem a tag externa), ou undefined se o artigo não tem banner. */
export function bannerArt(key: string) {
  if (!BANNERS_ENABLED && key !== '_default') return undefined;
  return files[`../banners/${key}.svg`]?.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
}
