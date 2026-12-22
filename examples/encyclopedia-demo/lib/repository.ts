import { fixtures } from './fixtures.ts';
import { validateDataset } from './validation.ts';
import { getNeighbourhood } from './graph.ts';
import { searchDataset } from './search.ts';
import type { SearchResponse } from './model.ts';

const issues = validateDataset(fixtures);
if (issues.length) throw new Error(`Invalid synthetic fixtures: ${issues.length} issue(s)`);
const published = fixtures.terms.filter(term => term.status === 'published');
const categories = new Map(fixtures.categories.map(category => [category.slug, category.name]));
const sources = new Map(fixtures.sources.map(source => [source.slug, source.title]));

export function listTerms() { return published; }
export function findTerm(slug: string) { return published.find(term => term.slug === slug); }
export function getTermDetails(slug: string) {
  const term = findTerm(slug);
  if (!term) return null;
  return { term, category: categories.get(term.category) ?? term.category, source: sources.get(term.source) ?? term.source, ...getNeighbourhood(fixtures, slug) };
}
export function search(query: string, mode: SearchResponse['mode'], page: number, limit: number) {
  return searchDataset(fixtures, query, mode, page, limit);
}
