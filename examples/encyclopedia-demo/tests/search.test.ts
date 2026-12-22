import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fixtures } from '../lib/fixtures.ts';
import { normalizeQuery, parseSearchParams, searchDataset } from '../lib/search.ts';
import { createSearchPattern, escapeLikePattern } from '../../excerpts/search-pattern.ts';
import { getMatchRank, rankSearchResults } from '../../excerpts/relevance-ranking.ts';

const find = (q: string, mode: 'suggestions' | 'expanded' = 'suggestions', page = 1, limit = 5) => searchDataset(fixtures, q, mode, page, limit);

test('canonical entry discoverable in three scripts and by alias', () => {
  for (const q of ['ArU', 'Ару', 'अरु', 'anchor-sample']) assert.equal(find(q).results[0]?.slug, 'aru');
  assert.equal(find('anchor-sample').results[0]?.match, 'alias');
});
test('normalization and minimum length', () => {
  assert.equal(normalizeQuery('  ＡＲＵ   sample  '), 'aru sample');
  assert.equal(find(' A ').total, 0);
  assert.equal(find('   ').total, 0);
  assert.equal(Array.from(normalizeQuery('a'.repeat(120))).length, 100);
});
test('literal wildcard and unpublished exclusion', () => {
  assert.equal(find('%_').total, 0);
  assert.equal(find('mira').total, 0);
  assert.equal(find('hidden-sample').total, 0);
});
test('aliases do not multiply canonical entries; stable pagination', () => {
  assert.equal(find('nira').results.filter(hit => hit.slug === 'nira').length, 1);
  const all = find('entry', 'expanded', 1, 20);
  assert.ok(all.total >= 2);
  const pages = [find('entry', 'expanded', 1, 1), find('entry', 'expanded', 2, 1)];
  assert.deepEqual(pages.flatMap(p => p.results), all.results.slice(0, 2));
  assert.deepEqual(find('entry', 'expanded', 1, 20), all);
});
test('expanded search adds article text without changing suggestion scope', () => {
  assert.equal(find('fictional catalogue').total, 0);
  assert.equal(find('fictional catalogue', 'expanded').results[0]?.slug, 'aru');
});
test('API parameter bounds and default values', () => {
  assert.deepEqual(parseSearchParams(new URLSearchParams('q=aru')), { query: 'aru', mode: 'suggestions', page: 1, limit: 5 });
  for (const q of ['limit=21','page=0','page=1001','page=2.5','mode=bad','limit=-1','page=99999999999999999999']) assert.equal(parseSearchParams(new URLSearchParams(q)), null);
});
test('source excerpt escapes SQL pattern wildcards literally', () => {
  assert.equal(escapeLikePattern('a%_'), 'a\\%\\_');
  assert.equal(createSearchPattern('  A%_  '), '%a\\%\\_%');
});
test('source excerpt rank order includes alias before contains', () => {
  assert.equal(getMatchRank('aru', 'Nira', null, 'Aru'), 'alias');
  const rows = [{term: {titleRu:'Нара',titleSanskrit:'Xaru'}}, {term:{titleRu:'Ару',titleSanskrit:'Aru'}}, {term:{titleRu:'Лума',titleSanskrit:null},matchedAlias:'Aru'}, {term:{titleRu:'Аруна',titleSanskrit:'Aruna'}}];
  assert.deepEqual(rankSearchResults(rows, 'aru').map(r => r.matchRank), ['exact','startsWith','alias','includes']);
});
