import type { Dataset, MatchKind, SearchHit, SearchResponse, Term } from './model.ts';

const rank: Record<MatchKind, number> = { exact: 0, prefix: 1, alias: 2, contains: 3, content: 4 };
const collator = new Intl.Collator('en', { sensitivity: 'variant' });

export function normalizeQuery(value: string): string {
  return Array.from(value.normalize('NFKC').toLowerCase().trim().replace(/\s+/gu, ' ')).slice(0, 100).join('');
}

export function isValidQuery(query: string): boolean {
  return Array.from(query).length >= 2;
}

function matchTerm(term: Term, aliases: readonly string[], query: string, expanded: boolean): SearchHit | null {
  const labels = Object.values(term.labels);
  const matchLabel = (predicate: (label: string) => boolean) => labels.find(label => predicate(normalizeQuery(label)));
  const exact = matchLabel(label => label === query);
  const prefix = matchLabel(label => label.startsWith(query));
  const alias = aliases.find(label => normalizeQuery(label).includes(query));
  const contains = matchLabel(label => label.includes(query));
  const content = expanded && [term.summary, term.explanation].some(value => value.normalize('NFKC').toLowerCase().includes(query));
  const match = exact ? 'exact' : prefix ? 'prefix' : alias ? 'alias' : contains ? 'contains' : content ? 'content' : null;
  if (!match) return null;
  return { slug: term.slug, labels: term.labels, summary: term.summary, match, matchedLabel: exact ?? prefix ?? alias ?? contains ?? 'Article text' };
}

export function searchDataset(dataset: Dataset, rawQuery: string, mode: SearchResponse['mode'], page: number, limit: number): SearchResponse {
  const query = normalizeQuery(rawQuery);
  if (!isValidQuery(query)) return { query, mode, page, limit, total: 0, results: [] };
  const aliasesByTerm = new Map<string, string[]>();
  for (const alias of dataset.aliases) {
    const labels = aliasesByTerm.get(alias.term) ?? [];
    labels.push(alias.label);
    aliasesByTerm.set(alias.term, labels);
  }
  const matches = dataset.terms.filter(term => term.status === 'published').flatMap(term => {
    const hit = matchTerm(term, aliasesByTerm.get(term.slug) ?? [], query, mode === 'expanded');
    return hit ? [{ hit, priority: term.priority }] : [];
  });
  matches.sort((a, b) => rank[a.hit.match] - rank[b.hit.match] || b.priority - a.priority || collator.compare(a.hit.labels.latin, b.hit.labels.latin) || collator.compare(a.hit.slug, b.hit.slug));
  const offset = (page - 1) * limit;
  return { query, mode, page, limit, total: matches.length, results: matches.slice(offset, offset + limit).map(item => item.hit) };
}

export function parseSearchParams(params: URLSearchParams): { query: string; mode: SearchResponse['mode']; page: number; limit: number } | null {
  const mode = params.get('mode') ?? 'suggestions';
  if (mode !== 'suggestions' && mode !== 'expanded') return null;
  const rawPage = params.get('page') ?? '1';
  const rawLimit = params.get('limit') ?? '5';
  if (!/^\d+$/u.test(rawPage) || !/^\d+$/u.test(rawLimit)) return null;
  const page = Number(rawPage), limit = Number(rawLimit);
  if (!Number.isSafeInteger(page) || page < 1 || page > 1000 || !Number.isSafeInteger(limit) || limit < 1 || limit > 20) return null;
  return { query: params.get('q') ?? '', mode, page, limit };
}
