import { experimental_getFontFileURL, fontData } from 'astro:assets';
import { create, type Font } from 'fontkitten';
import sharp from 'sharp';
import css from '../styles/global.css?raw';
import { BANNER, bannerArt } from './banner';

/** Tamanho pedido por WhatsApp, LinkedIn, X, Slack etc. para a imagem grande. */
export const OG = { width: 1200, height: 630 };
const MARGIN = 64;
const ART_HEIGHT = 300;

// O conversor de SVG não entende variáveis CSS nem oklch: as cores saem do tema escuro do global.css, já em hex.
function toHex(l: number, c: number, h: number) {
  const a = c * Math.cos((h * Math.PI) / 180);
  const b = c * Math.sin((h * Math.PI) / 180);
  const L = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const M = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const S = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return '#' + [
    4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S,
    -1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S,
    -0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S,
  ].map((v) => {
    const x = Math.min(1, Math.max(0, v));
    return Math.round((x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055) * 255).toString(16).padStart(2, '0');
  }).join('');
}

const theme = css.match(/name: "tinta";([\s\S]*?)\n\}/)?.[1] ?? '';
const colors = Object.fromEntries([...theme.matchAll(/(--color-[\w-]+): oklch\(([\d.]+)% ([\d.]+) ([\d.]+)\)/g)].map(([, name, l, c, h]) => [name, toHex(+l / 100, +c, +h)]));
const paint = (svg: string) => svg.replace(/var\((--color-[\w-]+)\)/g, (_, name: string) => {
  if (!colors[name]) throw new Error(`Banner: a cor ${name} não existe no tema "tinta" do global.css.`);
  return colors[name];
});

type Face = '--font-bricolage' | '--font-jetbrains';
const loaded = new Map<Face, Promise<Font[]>>();

/** Os mesmos arquivos de fonte do site, um por subset (latin e latin-ext). */
function fontsOf(face: Face, requestUrl: URL) {
  if (!loaded.has(face)) {
    loaded.set(face, Promise.all(fontData[face].map(async ({ src }) => {
      const response = await fetch(await experimental_getFontFileURL(src[0].url, requestUrl));
      if (!response.ok) throw new Error(`Fonte do banner: ${response.status} em ${src[0].url}`);
      // Peso padrão de cada arquivo (Bricolage 800, JetBrains Mono 400): o getVariation do fontkitten 1.0.3 quebra ao ler os glifos.
      return create(Buffer.from(await response.arrayBuffer())) as Font;
    })));
  }
  return loaded.get(face)!;
}

/** Texto como contorno: a imagem sai igual em qualquer máquina, sem depender das fontes instaladas. */
function outline(fonts: Font[], text: string, size: number, tracking = 0) {
  let x = 0;
  const paths = [...text].map((char) => {
    const code = char.codePointAt(0)!;
    const font = fonts.find((f) => f.hasGlyphForCodePoint(code)) ?? fonts[0];
    const glyph = font.glyphForCodePoint(code);
    const scale = size / font.unitsPerEm;
    const path = `<path transform="translate(${x.toFixed(2)} 0) scale(${scale} ${-scale})" d="${glyph.path.toSVG()}"/>`;
    x += glyph.advanceWidth * scale + size * tracking;
    return path;
  });
  return { svg: paths.join(''), width: x };
}

function wrap(fonts: Font[], text: string, size: number, tracking: number) {
  const lines: string[] = [];
  for (const word of text.split(/\s+/)) {
    const last = lines.at(-1);
    if (last && outline(fonts, `${last} ${word}`, size, tracking).width <= OG.width - MARGIN * 2) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }
  return lines;
}

/** PNG de compartilhamento: assinatura, título e o desenho do artigo (ou o padrão). */
export async function renderOg({ title, label, art = '_default', requestUrl }: { title: string; label?: string; art?: string; requestUrl: URL }) {
  const [sans, mono] = await Promise.all([fontsOf('--font-bricolage', requestUrl), fontsOf('--font-jetbrains', requestUrl)]);
  const tracking = -0.035;
  // Maior tamanho que cabe em duas linhas; títulos longos usam três.
  const size = [88, 80, 72, 66].find((s) => wrap(sans, title, s, tracking).length <= 2)
    ?? [62, 56, 50, 44].find((s) => wrap(sans, title, s, tracking).length <= 3) ?? 40;
  const lines = wrap(sans, title, size, tracking);
  const top = 118 + (OG.height - ART_HEIGHT - 118 - 16 - lines.length * size) / 2;
  const scale = ART_HEIGHT / BANNER.height;
  const brand = outline(mono, '~/ganobrega_', 26);
  const tag = label ? outline(mono, label.toUpperCase(), 22, 0.08) : undefined;

  const svg = paint(`<svg xmlns="http://www.w3.org/2000/svg" width="${OG.width}" height="${OG.height}" viewBox="0 0 ${OG.width} ${OG.height}">
    <rect width="100%" height="100%" fill="var(--color-base-100)"/>
    <g transform="translate(${MARGIN} 80)" fill="var(--color-primary)">${brand.svg}</g>
    ${tag ? `<g transform="translate(${OG.width - MARGIN - tag.width} 79)" fill="var(--color-base-content)" fill-opacity=".65">${tag.svg}</g>` : ''}
    ${lines.map((line, i) => `<g transform="translate(${MARGIN} ${top + size * (i + 0.8)})" fill="var(--color-base-content)">${outline(sans, line, size, tracking).svg}</g>`).join('')}
    <rect y="${OG.height - ART_HEIGHT}" width="100%" height="${ART_HEIGHT}" fill="var(--color-base-200)"/>
    <g transform="translate(${(OG.width - BANNER.width * scale) / 2} ${OG.height - ART_HEIGHT}) scale(${scale})">${bannerArt(art) ?? bannerArt('_default')}</g>
  </svg>`);
  return sharp(Buffer.from(svg)).png({ compressionLevel: 9, palette: true }).toBuffer();
}
