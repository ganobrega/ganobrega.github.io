import assert from 'node:assert/strict';
import { before, describe, test } from 'node:test';
import { ADMIN_TOKEN, loadWorker, setup } from './helpers.mjs';

const admin = { Authorization: `Bearer ${ADMIN_TOKEN}` };
const POST = '/pt-br/blog/case-suvinil/';
let worker;
before(async () => {
  worker = await loadWorker();
});

const hit = (request, path, { source, country = 'BR', ...rest } = {}) =>
  request('POST', '/views/hit', { body: { path, source }, headers: { 'CF-IPCountry': country }, ...rest });

describe('visitas do site', () => {
  test('soma pessoas, páginas, origem, país e aparelho', async () => {
    const { request } = setup(worker);
    await hit(request, '/pt-br/', { source: 'Instagram' });
    await hit(request, '/pt-br/about/', { source: '' });
    await hit(request, '/pt-br/');
    await hit(request, '/share/', { ip: '2.2.2.2', ua: 'Mozilla/5.0 (iPhone) Mobile', country: 'IE', source: 'www.google.com' });
    const { status, body } = await request('GET', '/stats?days=7', { headers: admin });
    assert.equal(status, 200);
    assert.deepEqual(body.visitors.map((v) => v.count), [2]);
    assert.deepEqual(body.pages, [{ value: '/pt-br/', count: 1 }, { value: '/pt-br/about/', count: 1 }, { value: '/share/', count: 1 }]);
    assert.deepEqual(body.sources, [{ value: 'google.com', count: 1 }, { value: 'instagram', count: 1 }]);
    assert.deepEqual(body.countries, [{ value: 'BR', count: 1 }, { value: 'IE', count: 1 }]);
    assert.deepEqual(body.devices, [{ value: 'desktop', count: 1 }, { value: 'mobile', count: 1 }]);
  });

  test('a leitura pública continua só para artigos', async () => {
    const { request, sqlite } = setup(worker);
    await hit(request, '/pt-br/');
    assert.equal((await hit(request, POST)).body.count, 1);
    assert.deepEqual(sqlite.prepare('SELECT path FROM views').all().map((r) => r.path), [POST]);
  });

  test('robôs e páginas inválidas não entram', async () => {
    const { request, sqlite } = setup(worker);
    await hit(request, '/pt-br/', { ua: 'Googlebot/2.1' });
    for (const path of ['/admin', '/pt-br/a/b/c/', '/pt-br/?q=1', `/pt-br/${'a'.repeat(300)}/`]) assert.equal((await hit(request, path)).status, 400);
    assert.equal(sqlite.prepare('SELECT COUNT(*) AS n FROM daily_stats').get().n, 0);
  });

  test('não grava IP, navegador nem texto livre na origem', async () => {
    const { request, sqlite } = setup(worker);
    await hit(request, '/en/', { ip: '203.0.113.9', ua: 'NavegadorSecreto', source: 'fulano@exemplo.com <b>' });
    const dump = JSON.stringify(['daily_stats', 'views', 'view_hits'].map((t) => sqlite.prepare(`SELECT * FROM ${t}`).all()));
    for (const secret of ['203.0.113.9', 'NavegadorSecreto', 'fulano']) assert.ok(!dump.includes(secret));
    assert.ok(dump.includes('other'));
  });

  test('o relatório exige token e um período válido', async () => {
    const { request } = setup(worker);
    assert.equal((await request('GET', '/stats')).status, 401);
    assert.equal((await request('GET', '/stats?days=0', { headers: admin })).status, 400);
    assert.deepEqual((await request('GET', '/stats', { headers: admin })).body, { days: 30, visitors: [], pages: [], sources: [], countries: [], devices: [] });
  });

  test('os totais ficam depois da limpeza diária', async () => {
    const { request, sqlite, cron } = setup(worker);
    await hit(request, '/es/');
    sqlite.exec("UPDATE view_hits SET day = '2000-01-01'");
    await cron();
    assert.equal(sqlite.prepare('SELECT COUNT(*) AS n FROM view_hits').get().n, 0);
    assert.equal(sqlite.prepare('SELECT COUNT(*) AS n FROM daily_stats').get().n, 5);
  });
});
