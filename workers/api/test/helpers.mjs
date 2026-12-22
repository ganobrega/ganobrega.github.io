import { build } from 'esbuild';
import { mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { pathToFileURL } from 'node:url';

const root = new URL('..', import.meta.url);

export async function loadWorker() {
  const dir = mkdtempSync(join(tmpdir(), 'ganobrega-api-'));
  const outfile = join(dir, 'worker.mjs');
  await build({
    entryPoints: [new URL('src/index.ts', root).pathname.replace(/^\/([A-Za-z]:)/, '$1')],
    bundle: true,
    format: 'esm',
    platform: 'neutral',
    mainFields: ['module', 'main'],
    outfile,
    logLevel: 'silent',
  });
  const worker = (await import(pathToFileURL(outfile).href)).default;
  rmSync(dir, { recursive: true, force: true });
  return worker;
}

export function createD1() {
  const sqlite = new DatabaseSync(':memory:');
  const migrations = new URL('migrations/', root);
  for (const file of readdirSync(migrations).filter((f) => f.endsWith('.sql')).sort()) {
    sqlite.exec(readFileSync(new URL(file, migrations), 'utf8'));
  }
  const prepare = (query) => {
    const statement = sqlite.prepare(query);
    let params = [];
    const api = {
      bind(...values) {
        params = values;
        return api;
      },
      async all() {
        return { results: statement.all(...params), success: true, meta: {} };
      },
      async first(column) {
        const row = statement.get(...params);
        return column ? row?.[column] : (row ?? null);
      },
      async run() {
        statement.run(...params);
        return { results: [], success: true, meta: {} };
      },
      async raw() {
        statement.setReturnArrays(true);
        const rows = statement.all(...params);
        statement.setReturnArrays(false);
        return rows;
      },
    };
    return api;
  };
  return { db: { prepare, batch: (list) => Promise.all(list.map((s) => s.all())) }, sqlite };
}

export const SITE = 'https://ganobrega.github.io';
export const ADMIN_TOKEN = 'token-de-teste';

export function setup(worker, extraEnv = {}) {
  const { db, sqlite } = createD1();
  const env = { DB: db, ALLOWED_ORIGINS: SITE, ADMIN_TOKEN, ...extraEnv };
  async function request(method, path, { body, headers = {}, ip = '1.1.1.1', ua = 'Chrome' } = {}) {
    const res = await worker.fetch(
      new Request(`https://api.test${path}`, {
        method,
        headers: { Origin: SITE, 'Content-Type': 'application/json', 'CF-Connecting-IP': ip, 'User-Agent': ua, ...headers },
        body: body === undefined ? undefined : JSON.stringify(body),
      }),
      env,
    );
    return { status: res.status, headers: res.headers, body: await res.json().catch(() => null) };
  }
  async function cron() {
    const pending = [];
    await worker.scheduled({}, env, { waitUntil: (p) => pending.push(p) });
    await Promise.all(pending);
  }
  return { env, sqlite, request, cron };
}
