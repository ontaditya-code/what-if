import assert from 'node:assert/strict';
import { request } from 'node:http';
import test, { after, before } from 'node:test';
import { allowed, simulate } from '../lib/simulate.js';
import { server } from '../server.js';

delete process.env.ANTHROPIC_API_KEY;
before(() => new Promise((done) => server.listen(0, '127.0.0.1', done)));
after(() => server.close());

const call = (path, { method = 'GET', body } = {}) => new Promise((resolve, reject) => {
  // node:http sends the path exactly as written, unlike fetch, which tidies "../" away first.
  const req = request({ port: server.address().port, host: '127.0.0.1', path, method }, (res) => {
    let text = '';
    res.on('data', (d) => { text += d; }).on('end', () => resolve({ status: res.statusCode, text }));
  });
  req.on('error', reject).end(body);
});

test('serves the page and nothing outside the public folder', async () => {
  assert.match((await call('/')).text, /<title>What if\?/);
  assert.equal((await call('/simulation.js')).status, 200);
  for (const path of ['/server.js', '/package.json', '/.env', '/../server.js', '/..%2fserver.js', '/%2e%2e/lib/simulate.js', '/%']) {
    assert.equal((await call(path)).status, 404, path);
  }
});

test('checks requests before using the AI', async () => {
  const post = (body) => call('/api/simulate', { method: 'POST', body });
  assert.equal((await call('/api/simulate')).status, 405);
  assert.equal((await post('not json')).status, 400);
  assert.equal((await post(JSON.stringify({ scenario: 'x'.repeat(301) }))).status, 400);
  assert.equal((await post(JSON.stringify({ scenario: 'it rained' }))).status, 503);
});

test('handles good, cut-off, refused and failed AI answers', async () => {
  const node = (id, parentId) => ({ id, parentId, label: id });
  const good = { title: 'T', icon: '💡', nodes: [node('r', null), node('a', 'r'), node('b', 'r')], assumptions: [] };
  const fake = (reply) => ({ messages: { parse: async () => { if (reply instanceof Error) throw reply; return reply; } } });
  const status = async (reply) => (await simulate({ scenario: 'it rained' }, 'tester', fake(reply))).status;
  assert.equal(await status({ stop_reason: 'end_turn', parsed_output: good }), 200);
  assert.equal(await status({ stop_reason: 'max_tokens', parsed_output: null }), 502);
  assert.equal(await status({ stop_reason: 'refusal', parsed_output: null }), 422);
  assert.equal(await status(new Error('network')), 502);
});

test('limits each visitor to 10 AI scenarios an hour', () => {
  for (let i = 0; i < 10; i++) assert.ok(allowed('one', i));
  assert.equal(allowed('one', 11), false);
  assert.ok(allowed('two', 11));
  assert.ok(allowed('one', 3_600_100));
});
