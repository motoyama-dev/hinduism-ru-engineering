import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fixtures } from '../lib/fixtures.ts';
import { getNeighbourhood } from '../lib/graph.ts';
import type { Dataset } from '../lib/model.ts';

test('directions and edge types preserved; draft omitted', () => {
  const result = getNeighbourhood(fixtures, 'aru');
  assert.ok(result.edges.some(e => e.term.slug === 'nira' && e.direction === 'outgoing' && e.type === 'parent'));
  assert.ok(result.edges.some(e => e.term.slug === 'nira' && e.direction === 'incoming' && e.type === 'derived-from'));
  assert.ok(result.edges.every(e => e.term.slug !== 'mira'));
  assert.deepEqual(result.suggestions, []);
});
test('self-links and identical duplicate edges excluded', () => {
  const invalid: Dataset = {...fixtures, relations: [...fixtures.relations, fixtures.relations[0], {from:'aru',to:'aru',type:'related'}]};
  assert.deepEqual(getNeighbourhood(invalid, 'aru'), getNeighbourhood(fixtures, 'aru'));
});
test('sparse graph suggestions are distinct, deterministic and same-category', () => {
  const sparse = getNeighbourhood(fixtures, 'senu');
  assert.equal(sparse.edges.length, 1);
  assert.equal(sparse.suggestions[0]?.reason, 'same-category');
  assert.ok(sparse.suggestions.every(s => s.term.slug !== 'aru' && s.term.slug !== 'senu' && s.term.category === 'structures'));
  assert.deepEqual(getNeighbourhood(fixtures, 'luma').suggestions.map(s => s.term.slug), ['kavi']);
  assert.deepEqual(getNeighbourhood(fixtures, 'mira'), {edges: [], suggestions: []});
});
