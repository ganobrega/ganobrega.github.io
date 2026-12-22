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

export type Contributions = { total: number; weeks: { date: string; level: number; count: number }[][] };

async function contributions(): Promise<Contributions | null> {
  try {
    const res = await fetch(`https://github.com/users/${USER}/contributions`, { signal: AbortSignal.timeout(10_000) });
    if (!res.ok) return null;
    const html = await res.text();
    const total = Number(/js-contribution-activity-description[^>]*>\s*([\d,]+)\s*contribution/.exec(html)?.[1]?.replace(/,/g, '') ?? NaN);
    const counts = new Map<string, number>();
    for (const m of html.matchAll(/for="(contribution-day-component-[\d-]+)"[^>]*>(\d+|No) contribution/g)) counts.set(m[1], m[2] === 'No' ? 0 : Number(m[2]));
    const days: { date: string; level: number; count: number }[] = [];
    for (const m of html.matchAll(/<td\b[^>]*\bdata-date="([\d-]+)"[^>]*\bid="(contribution-day-component-[\d-]+)"[^>]*\bdata-level="(\d)"/g)) {
      days.push({ date: m[1], level: Number(m[3]), count: counts.get(m[2]) ?? 0 });
    }
    if (!days.length || Number.isNaN(total)) return null;
    days.sort((a, b) => a.date.localeCompare(b.date));
    // Colunas por semana, começando no domingo.
    const weeks: Contributions['weeks'] = [];
    for (const day of days) {
      if (!weeks.length || new Date(`${day.date}T12:00:00Z`).getUTCDay() === 0) weeks.push([]);
      weeks.at(-1)!.push(day);
    }
    return { total, weeks };
  } catch {
    return null;
  }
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

// ---------- Medium (feed RSS público) ----------

export type MediumStats = { posts: { title: string; url: string; date: string }[] };

async function medium(): Promise<MediumStats | null> {
  try {
    const res = await fetch(`https://medium.com/feed/@${USER}`, { signal: AbortSignal.timeout(10_000) });
    if (!res.ok) return null;
    const xml = await res.text();
    const posts = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, item]) => ({
      title: /<title><!\[CDATA\[([\s\S]*?)\]\]><\/title>/.exec(item)?.[1] ?? /<title>([\s\S]*?)<\/title>/.exec(item)?.[1] ?? '',
      url: (/<link>([\s\S]*?)<\/link>/.exec(item)?.[1] ?? '').split('?')[0],
      date: new Date(/<pubDate>([\s\S]*?)<\/pubDate>/.exec(item)?.[1] ?? '').toISOString().slice(0, 10),
    }));
    return posts.length ? { posts } : null;
  } catch {
    return null;
  }
}

let mediumCache: Promise<MediumStats | null> | undefined;
/** Só o feed do Medium (usado também na página /blog/). */
export function getMedium() {
  mediumCache ??= medium();
  return mediumCache;
}

// Uma busca por build (e por processo no dev), compartilhada entre os idiomas.
let cache: Promise<{ github: GitHubStats | null; contributions: Contributions | null; wakatime: WakaStats | null; npm: NpmStats | null; medium: MediumStats | null; at: string }> | undefined;

export function getStats() {
  cache ??= Promise.all([github(), contributions(), wakatime(), npm(), getMedium()]).then(([g, c, w, n, m]) => ({
    github: g,
    contributions: c,
    wakatime: w,
    npm: n,
    medium: m,
    at: new Date().toISOString(),
  }));
  return cache;
}
