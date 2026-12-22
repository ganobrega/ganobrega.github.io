import assert from 'node:assert/strict';
import { before, describe, test } from 'node:test';
import { loadWorker, setup } from './helpers.mjs';

const POST = '/pt-br/posts/case-suvinil/';
let worker;
before(async () => {
  worker = await loadWorker();
});

describe('POST /views/hit', () => {
  test('conta a primeira leitura e ignora o F5', async () => {
    const { request } = setup(worker);
    assert.deepEqual((await request('POST', '/views/hit', { body: { path: POST } })).body, { path: POST, count: 1, counted: true });
    assert.deepEqual((await request('POST', '/views/hit', { body: { path: POST } })).body, { path: POST, count: 1, counted: false });
  });

  test('outra pessoa e outro artigo contam', async () => {
    const { request } = setup(worker);
    await request('POST', '/views/hit', { body: { path: POST } });
    assert.equal((await request('POST', '/views/hit', { body: { path: POST }, ip: '2.2.2.2' })).body.count, 2);
    assert.equal((await request('POST', '/views/hit', { body: { path: '/en/posts/why-astro/' } })).body.counted, true);
  });

  test('robôs não contam', async () => {
    const { request } = setup(worker);
    assert.deepEqual((await request('POST', '/views/hit', { body: { path: POST }, ua: 'Googlebot/2.1' })).body, { path: POST, count: null, counted: false });
  });

  test('recusa caminho que não é de artigo e outra origem', async () => {
    const { request } = setup(worker);
    assert.equal((await request('POST', '/views/hit', { body: { path: '/admin' } })).status, 400);
    assert.equal((await request('POST', '/views/hit', { body: { path: POST }, headers: { Origin: 'https://evil.example' } })).status, 403);
  });

  test('a limpeza diária libera uma nova leitura no dia seguinte', async () => {
    const { request, sqlite, cron } = setup(worker);
    await request('POST', '/views/hit', { body: { path: POST } });
    sqlite.exec("UPDATE view_hits SET day = '2000-01-01'; UPDATE salts SET day = '2000-01-01'");
    await cron();
    assert.equal(sqlite.prepare('SELECT COUNT(*) AS n FROM view_hits').get().n, 0);
    assert.equal((await request('POST', '/views/hit', { body: { path: POST } })).body.count, 2);
  });
});

describe('GET /views', () => {
  test('devolve a contagem de cada artigo, com zero para os sem leitura', async () => {
    const { request } = setup(worker);
    await request('POST', '/views/hit', { body: { path: POST } });
    const res = await request('GET', `/views?paths=${POST},/en/posts/nada/,/invalido`);
    assert.deepEqual(res.body, { [POST]: 1, '/en/posts/nada/': 0 });
    assert.equal(res.headers.get('Cache-Control'), 'public, max-age=60');
  });
});
