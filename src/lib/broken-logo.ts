/** O logo "~/ganobrega_" em pixels, com alguns fora do lugar (página 404). */

type Tone = 'muted' | 'ink' | 'primary';
export interface Pixel { x: number; y: number; size: number; tone: Tone | 'accent'; state: 'ok' | 'hole' | 'loose'; delay: number }

// Cada letra tem 5 colunas; `top` é a linha em que o desenho começa.
const glyphs: Record<string, { top: number; rows: string[] }> = {
  '~': { top: 3, rows: ['.#..#', '#.##.'] },
  '/': { top: 0, rows: ['....#', '...#.', '...#.', '..#..', '..#..', '.#...', '.#...', '#....'] },
  g: { top: 2, rows: ['.####', '#...#', '#...#', '#...#', '.####', '....#', '.###.'] },
  a: { top: 2, rows: ['.###.', '....#', '.####', '#...#', '.####'] },
  n: { top: 2, rows: ['####.', '#...#', '#...#', '#...#', '#...#'] },
  o: { top: 2, rows: ['.###.', '#...#', '#...#', '#...#', '.###.'] },
  b: { top: 0, rows: ['#....', '#....', '####.', '#...#', '#...#', '#...#', '####.'] },
  r: { top: 2, rows: ['#.##.', '##..#', '#....', '#....', '#....'] },
  e: { top: 2, rows: ['.###.', '#...#', '#####', '#....', '.###.'] },
  _: { top: 7, rows: ['#####'] },
};

const text = '~/ganobrega_';
export const logoColumns = text.length * 6 - 1;

/** Gerador com semente fixa: o estrago é o mesmo em todo build. */
function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function brokenLogo(): Pixel[] {
  const random = seeded(404);
  const pixels: Pixel[] = [];
  [...text].forEach((char, index) => {
    const tone: Tone = index < 2 ? 'muted' : char === '_' ? 'primary' : 'ink';
    const { top, rows } = glyphs[char];
    rows.forEach((row, r) => [...row].forEach((cell, c) => {
      if (cell !== '#') return;
      const x = index * 6 + c;
      const y = top + r;
      const progress = x / logoColumns;
      // O estrago aumenta da esquerda para a direita, sem deixar o nome ilegível.
      if (random() > 0.03 + 0.34 * progress ** 2) {
        pixels.push({ x, y, size: 1, tone, state: 'ok', delay: 0 });
        return;
      }
      pixels.push({ x, y, size: 1, tone, state: 'hole', delay: 0 });
      const roll = random();
      pixels.push({
        x: x + Math.round((random() - 0.35) * 7),
        y: 10 + Math.round(random() ** 1.6 * 7),
        size: random() < 0.3 ? 0.5 : 1,
        tone: roll < 0.35 ? 'primary' : roll < 0.45 ? 'accent' : tone,
        state: 'loose',
        delay: Math.round(random() * 40) / 10,
      });
    }));
  });
  return pixels;
}
