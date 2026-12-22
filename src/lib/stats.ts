/**
 * Estatísticas públicas para a página /stats, buscadas no build (o site é estático).
 * Só fontes que não pedem chave de API. Se uma fonte falhar, ela devolve null e a seção some.
 * No GitHub Actions, GITHUB_TOKEN (se existir) só aumenta o limite de requisições da API.
 */

const USER = 'ganobrega';
/** Repositórios que não aparecem em "mais estrelados". */
const HIDDEN_REPOS = new Set(['tree', 'chaibuilder.com', 'checkout-on-blocks', 'no-faststore']);
const NPM_PACKAGES = ['titlefx', 'sizof', 'parcel-optimizer-html-gtm-compatibility', 'vtexy', 'tape-alert'];

async function json<T>(url: string, init?: RequestInit): Promise<T | null> {
  try {
    const res = await fetch(url, { ...init, signal: AbortSignal.timeout(10_000) });
    return res.ok ? ((await res.json()) as T) : null;
  } catch {
    return null;
  }
}

// ---------- GitHub ----------

type Repo = { name: string; html_url: string; description: string | null; fork: boolean; archived: boolean; stargazers_count: number; forks_count: number; language: string | null; pushed_at: string };
export type GitHubStats = {
  since: number;
  followers: number;
  repos: number;
  stars: number;
  forks: number;
  languages: { name: string; count: number }[];
  top: { name: string; url: string; description: string | null; stars: number; language: string | null }[];
};

async function github(): Promise<GitHubStats | null> {
  const token = process.env.GITHUB_TOKEN;
  const headers: Record<string, string> = { accept: 'application/vnd.github+json', ...(token ? { authorization: `Bearer ${token}` } : {}) };
  const user = await json<{ followers: number; created_at: string }>(`https://api.github.com/users/${USER}`, { headers });
  if (!user) return null;
  const repos: Repo[] = [];
  for (let page = 1; page <= 5; page++) {
    const batch = await json<Repo[]>(`https://api.github.com/users/${USER}/repos?per_page=100&type=owner&page=${page}`, { headers });
    if (!batch) return null;
    repos.push(...batch);
    if (batch.length < 100) break;
  }
  const own = repos.filter((r) => !r.fork);
  const langs = new Map<string, number>();
  for (const r of own) if (r.language) langs.set(r.language, (langs.get(r.language) ?? 0) + 1);
  return {
    since: new Date(user.created_at).getFullYear(),
    followers: user.followers,
    repos: own.length,
    stars: own.reduce((s, r) => s + r.stargazers_count, 0),
    forks: own.reduce((s, r) => s + r.forks_count, 0),
    languages: [...langs].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count).slice(0, 8),
    top: own.filter((r) => !HIDDEN_REPOS.has(r.name)).sort((a, b) => b.stargazers_count - a.stargazers_count).slice(0, 6).map((r) => ({ name: r.name, url: r.html_url, description: r.description, stars: r.stargazers_count, language: r.language })),
  };
}

// ---------- Calendário de contribuições (página pública do perfil, sem API) ----------

/** Ano de criação da conta: o primeiro com calendário. */
const GITHUB_SINCE = 2013;

export type ContributionYear = { year: number; total: number; weeks: { date: string; level: number; count: number }[][] };
export type Contributions = { since: number; total: number; years: ContributionYear[] };

/** Todos os anos, do mais recente ao mais antigo. Sem um deles o total ficaria errado, então devolve null. */
async function contributions(): Promise<Contributions | null> {
  const current = new Date().getUTCFullYear();
  const list = Array.from({ length: current - GITHUB_SINCE + 1 }, (_, i) => current - i);
  const results = await Promise.all(list.map(async (year) => (await contributionYear(year)) ?? contributionYear(year)));
  const years = results.filter((y) => y !== null);
  if (years.length < list.length) return null;
  return {
    since: GITHUB_SINCE,
    total: years.reduce((sum, y) => sum + y.total, 0),
    years: years.filter((y) => y.total > 0 || y.year === current),
  };
}

async function contributionYear(year: number): Promise<ContributionYear | null> {
  try {
    const res = await fetch(`https://github.com/users/${USER}/contributions?from=${year}-01-01&to=${year}-12-31`, { signal: AbortSignal.timeout(10_000) });
    if (!res.ok) return null;
    const html = await res.text();
    const total = Number(/js-contribution-activity-description[^>]*>\s*([\d,]+)\s*contribution/.exec(html)?.[1]?.replace(/,/g, '') ?? NaN);
    const counts = new Map<string, number>();
    for (const m of html.matchAll(/for="(contribution-day-component-[\d-]+)"[^>]*>(\d+|No) contribution/g)) counts.set(m[1], m[2] === 'No' ? 0 : Number(m[2]));
    const today = new Date().toISOString().slice(0, 10);
    const days: { date: string; level: number; count: number }[] = [];
    for (const m of html.matchAll(/<td\b[^>]*\bdata-date="([\d-]+)"[^>]*\bid="(contribution-day-component-[\d-]+)"[^>]*\bdata-level="(\d)"/g)) {
      // O ano atual vem com os dias que ainda não chegaram.
      if (m[1] <= today) days.push({ date: m[1], level: Number(m[3]), count: counts.get(m[2]) ?? 0 });
    }
    if (!days.length || Number.isNaN(total)) return null;
    days.sort((a, b) => a.date.localeCompare(b.date));
    // Colunas por semana, começando no domingo.
    const weeks: ContributionYear['weeks'] = [];
    for (const day of days) {
      if (!weeks.length || new Date(`${day.date}T12:00:00Z`).getUTCDay() === 0) weeks.push([]);
      weeks.at(-1)!.push(day);
    }
    return { year, total, weeks };
  } catch {
    return null;
  }
}

// ---------- Conquistas do perfil (página pública, sem API) ----------

export type Achievement = { slug: string; name: string; image: string; tier: string | null };

async function achievements(): Promise<Achievement[] | null> {
  try {
    const res = await fetch(`https://github.com/${USER}?tab=achievements`, { signal: AbortSignal.timeout(10_000) });
    if (!res.ok) return null;
    const list = (await res.text()).split('js-achievement-card-details').slice(1).flatMap((block) => {
      const summary = block.split('</summary>')[0];
      const slug = /data-achievement-slug="([\w-]+)"/.exec(summary)?.[1];
      const image = /<img src="(https:\/\/github\.githubassets\.com\/[^"]+)"/.exec(summary)?.[1];
      const name = /<h3[^>]*>([^<]+)/.exec(summary)?.[1].trim();
      return slug && image && name ? [{ slug, image, name, tier: /tier-label[^>]*>\s*(x\d+)/.exec(summary)?.[1] ?? null }] : [];
    });
    return list.length ? list : null;
  } catch {
    return null;
  }
}

// ---------- Cartões da comunidade (github-readme-stats e streak-stats) ----------
// Os servidores públicos falham com frequência. O SVG é baixado no build e vai embutido na página:
// quem visita não depende deles.

export type Card = { id: 'stats' | 'streak' | 'langs'; papel: string; tinta: string };

// Cores provisórias pedidas aos serviços, trocadas pelas de cada tema (as mesmas de global.css).
const CARD_COLORS = {
  aa0001: { papel: 'oklch(60% 0.2 38)', tinta: 'oklch(70% 0.19 40)' }, // primary
  aa0002: { papel: 'oklch(21% 0.02 60)', tinta: 'oklch(93% 0.012 85)' }, // base-content
  aa0003: { papel: 'oklch(92% 0.005 85)', tinta: 'oklch(17% 0.01 60)' }, // base-100
  aa0004: { papel: 'oklch(83% 0.009 85)', tinta: 'oklch(29% 0.014 60)' }, // base-300
};

async function card(id: Card['id'], urls: string[]): Promise<Card | null> {
  for (const [attempt, url] of urls.entries()) {
    if (attempt) await new Promise((resolve) => setTimeout(resolve, 1500));
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(10_000) });
      const svg = await res.text();
      // Os erros também chegam como SVG com status 200.
      if (!res.ok || !svg.includes('<svg') || /went wrong|could not/i.test(svg)) continue;
      const paint = (theme: 'papel' | 'tinta') => {
        const painted = Object.entries(CARD_COLORS).reduce((out, [hex, color]) => out.replaceAll(new RegExp(`#${hex}`, 'gi'), color[theme]), svg);
        return `data:image/svg+xml;base64,${Buffer.from(painted).toString('base64')}`;
      };
      return { id, papel: paint('papel'), tinta: paint('tinta') };
    } catch { /* tenta de novo */ }
  }
  return null;
}

const cardsCache = new Map<string, Promise<Card[]>>();
/** Cartões no idioma da página; os que falharem ficam de fora. */
export function getCards(locale: 'pt-br' | 'en' | 'es') {
  if (!cardsCache.has(locale)) {
    const colors = 'title_color=aa0001&icon_color=aa0001&ring_color=aa0001&text_color=aa0002&bg_color=aa0003&border_color=aa0004';
    const readme = 'https://github-readme-stats.vercel.app/api';
    const stats = `${readme}?username=${USER}&show_icons=true&locale=${locale}&${colors}`;
    const langs = `${readme}/top-langs/?username=${USER}&layout=compact&size_weight=0.5&count_weight=0.5&locale=${locale}&${colors}`;
    const streak = `https://streak-stats.demolab.com/?user=${USER}&locale=${locale === 'pt-br' ? 'pt_BR' : locale}&background=aa0003&border=aa0004&stroke=aa0004&ring=aa0001&fire=aa0001&currStreakNum=aa0002&sideNums=aa0002&currStreakLabel=aa0001&sideLabels=aa0002&dates=aa0002`;
    cardsCache.set(locale, Promise.all([
      // A contagem de todos os commits é a parte que mais falha; a última tentativa abre mão dela.
      card('stats', [`${stats}&include_all_commits=true`, `${stats}&include_all_commits=true`, stats]),
      card('streak', [streak, streak, streak]),
      card('langs', [langs, langs, langs]),
    ]).then((cards) => cards.filter((c) => c !== null)));
  }
  return cardsCache.get(locale)!;
}

// ---------- WakaTime (perfil público, últimos 7 dias) ----------

type WakaItem = { name: string; percent: number; text: string };
export type WakaStats = { total: string; average: string; languages: WakaItem[]; editors: WakaItem[]; systems: WakaItem[] };

async function wakatime(): Promise<WakaStats | null> {
  const res = await json<{ data: { total_seconds: number; human_readable_total: string; human_readable_daily_average: string; languages: WakaItem[]; editors: WakaItem[]; operating_systems: WakaItem[] } }>(
    `https://wakatime.com/api/v1/users/${USER}/stats/last_7_days`,
  );
  const d = res?.data;
  if (!d || !d.total_seconds) return null;
  const pick = (items: WakaItem[]) => items.slice(0, 6).map(({ name, percent, text }) => ({ name, percent, text }));
  return { total: d.human_readable_total, average: d.human_readable_daily_average, languages: pick(d.languages), editors: pick(d.editors), systems: pick(d.operating_systems) };
}

// ---------- npm (downloads do último ano) ----------

export type NpmStats = { total: number; packages: { name: string; downloads: number }[] };

async function npm(): Promise<NpmStats | null> {
  const results = await Promise.all(
    NPM_PACKAGES.map(async (name) => ({ name, downloads: (await json<{ downloads: number }>(`https://api.npmjs.org/downloads/point/last-year/${name}`))?.downloads ?? null })),
  );
  const packages = results.filter((p): p is { name: string; downloads: number } => p.downloads !== null).sort((a, b) => b.downloads - a.downloads);
  return packages.length ? { total: packages.reduce((s, p) => s + p.downloads, 0), packages } : null;
}

// Uma busca por build (e por processo no dev), compartilhada entre os idiomas.
let cache: Promise<{ github: GitHubStats | null; contributions: Contributions | null; achievements: Achievement[] | null; wakatime: WakaStats | null; npm: NpmStats | null; at: string }> | undefined;

export function getStats() {
  cache ??= Promise.all([github(), contributions(), achievements(), wakatime(), npm()]).then(([g, c, a, w, n]) => ({
    github: g,
    contributions: c,
    achievements: a,
    wakatime: w,
    npm: n,
    at: new Date().toISOString(),
  }));
  return cache;
}
