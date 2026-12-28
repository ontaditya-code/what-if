import assert from 'node:assert/strict';
import test from 'node:test';
import { SCENARIOS, matchCustomTemplate } from '../public/scenarios.js';
import { cleanScenario, computeLayout, effectStrengths, escapeHtml, strengthName } from '../public/simulation.js';

test('every built-in scenario is a connected graph with working sliders', () => {
  for (const s of [...SCENARIOS, ...['schools closed', 'my salary doubled', 'food was free', 'xyz'].map(matchCustomTemplate)]) {
    const ids = s.nodes.map((n) => n.id);
    assert.equal(new Set(ids).size, ids.length, s.title);
    assert.equal(s.nodes.filter((n) => !n.parentId).length, 1, s.title);
    for (const n of s.nodes) if (n.parentId) assert.ok(ids.includes(n.parentId), `${s.title}: ${n.id}`);
    for (const a of s.assumptions) for (const id of a.affectedNodes) assert.ok(ids.includes(id), `${s.title}: slider ${a.id} -> ${id}`);
  }
});

test('templates match whole words', () => {
  const labels = (t) => matchCustomTemplate(t).nodes.map((n) => n.label);
  assert.ok(labels('rents doubled').includes('Disposable Income'));
  assert.ok(!labels('people were different').includes('Disposable Income'));
});

test('templates never claim a direction', () => {
  for (const text of ['rents doubled', 'schools closed', 'xyz']) {
    assert.ok(matchCustomTemplate(text).nodes.every((n) => n.dir === 'neutral'));
  }
});

test('sliders change an effect and everything it causes', () => {
  const nodes = [{ id: 'root' }, { id: 'a', parentId: 'root' }, { id: 'b', parentId: 'a' }, { id: 'c', parentId: 'root' }];
  const sliders = [{ id: 's', defaultVal: 50, affectedNodes: ['a'] }];
  assert.deepEqual(effectStrengths(nodes, sliders, { s: 50 }), { root: 1, a: 1, b: 1, c: 1 });
  assert.deepEqual(effectStrengths(nodes, sliders, { s: 100 }), { root: 1, a: 1.5, b: 1.5, c: 1 });
  assert.deepEqual(effectStrengths(nodes, sliders, { s: 0 }), { root: 1, a: 0.5, b: 0.5, c: 1 });
  assert.equal(effectStrengths(nodes, [{ ...sliders[0], reverse: true }], { s: 100 }).b, 0.5);
  assert.deepEqual([1.5, 1, 0.5].map(strengthName), ['stronger', 'typical', 'weaker']);
});

test('layout never overlaps nodes, even on a phone', () => {
  for (const s of SCENARIOS) {
    const { positions, width } = computeLayout(s.nodes, 360, 500);
    const spots = Object.values(positions);
    spots.forEach((p, i) => {
      assert.ok(p.x >= 0 && p.x <= width);
      for (const q of spots.slice(i + 1)) assert.ok(Math.abs(p.x - q.x) >= 156 || Math.abs(p.y - q.y) >= 110);
    });
  }
});

test('AI answers are repaired or rejected', () => {
  const node = (id, parentId) => ({ id, parentId, label: id });
  const slider = (...affectedNodes) => ({ id: 's', affectedNodes });
  const ok = cleanScenario({ title: 'T', nodes: [node('r', null), node('a', 'r'), node('b', 'a'), node('lost', 'nowhere'), node('x', 'y'), node('y', 'x'), node('a', 'r')], assumptions: [slider('a', 'ghost'), slider('ghost')] }, 'q');
  assert.deepEqual(ok.nodes.map((n) => [n.id, n.depth]), [['r', 0], ['a', 1], ['b', 2]]);
  assert.deepEqual(ok.assumptions.map((a) => a.affectedNodes), [['a']]);
  assert.equal(cleanScenario({ nodes: [node('a', 'b'), node('b', 'a')], assumptions: [] }, 'q'), null);
  assert.equal(cleanScenario({ nodes: [node('r', null)], assumptions: [] }, 'q'), null);
});

test('text is escaped before it reaches the page', () => {
  assert.equal(escapeHtml(`<img src=x onerror="a('b')">&`), '&lt;img src=x onerror=&quot;a(&#39;b&#39;)&quot;&gt;&amp;');
});
