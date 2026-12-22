import assert from 'node:assert/strict';
import { before, describe, test } from 'node:test';
import { ADMIN_TOKEN, loadWorker, setup } from './helpers.mjs';

const message = { name: 'Maria', reply: 'linkedin.com/in/maria', subject: 'project', message: 'Quero uma loja em VTEX IO.', locale: 'pt-br' };
const admin = { Authorization: `Bearer ${ADMIN_TOKEN}` };
let worker;
before(async () => {
  worker = await loadWorker();
});

describe('POST /contact', () => {
  test('guarda a mensagem', async () => {
    const { request, sqlite } = setup(worker);
    const res = await request('POST', '/contact', { body: message });
    assert.equal(res.status, 201);
    assert.deepEqual(res.body, { ok: true });
    assert.equal(sqlite.prepare('SELECT name FROM contacts').get().name, 'Maria');
  });

  test('recusa mensagem inválida', async () => {
    const { request } = setup(worker);
    const res = await request('POST', '/contact', { body: { ...message, message: 'oi' } });
    assert.equal(res.status, 400);
    assert.deepEqual(res.body, { ok: false, error: 'invalid' });
  });

  test('honeypot finge sucesso e não guarda', async () => {
    const { request, sqlite } = setup(worker);
    assert.equal((await request('POST', '/contact', { body: { ...message, website: 'spam.example' } })).status, 201);
    assert.equal(sqlite.prepare('SELECT COUNT(*) AS n FROM contacts').get().n, 0);
  });

  test('limita a 3 mensagens por pessoa por dia', async () => {
    const { request } = setup(worker);
    for (let i = 0; i < 3; i++) assert.equal((await request('POST', '/contact', { body: message })).status, 201);
    assert.equal((await request('POST', '/contact', { body: message })).status, 429);
    assert.equal((await request('POST', '/contact', { body: message, ip: '2.2.2.2' })).status, 201);
  });

  test('recusa outra origem', async () => {
    const { request } = setup(worker);
    assert.equal((await request('POST', '/contact', { body: message, headers: { Origin: 'https://evil.example' } })).status, 403);
  });
});

describe('/contact/messages', () => {
  test('exige token', async () => {
    const { request } = setup(worker);
    assert.equal((await request('GET', '/contact/messages')).status, 401);
    assert.equal((await request('GET', '/contact/messages', { headers: { Authorization: 'Bearer errado' } })).status, 401);
  });

  test('fica desligado sem ADMIN_TOKEN', async () => {
    const { request } = setup(worker, { ADMIN_TOKEN: undefined });
    assert.equal((await request('GET', '/contact/messages', { headers: admin })).status, 503);
  });

  test('lista, marca como lida e apaga', async () => {
    const { request } = setup(worker);
    await request('POST', '/contact', { body: message });
    await request('POST', '/contact', { body: { ...message, name: 'João' }, ip: '2.2.2.2' });

    const list = (await request('GET', '/contact/messages', { headers: admin })).body;
    assert.deepEqual(list.map((m) => m.name), ['João', 'Maria']);
    assert.equal('senderHash' in list[0], false);

    assert.equal((await request('PATCH', '/contact/messages/1', { headers: admin, body: { read: true } })).status, 200);
    assert.deepEqual((await request('GET', '/contact/messages?unread=1', { headers: admin })).body.map((m) => m.id), [2]);

    assert.equal((await request('DELETE', '/contact/messages/2', { headers: admin })).status, 200);
    assert.equal((await request('DELETE', '/contact/messages/2', { headers: admin })).status, 404);
  });
});

test('rota inexistente responde 404 em JSON', async () => {
  const { request } = setup(worker);
  const res = await request('GET', '/nada');
  assert.equal(res.status, 404);
  assert.deepEqual(res.body, { error: 'not found' });
});
