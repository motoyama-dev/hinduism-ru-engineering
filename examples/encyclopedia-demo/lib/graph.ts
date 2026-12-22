import type { Dataset, RelationType, Term } from './model.ts';

export interface GraphLink {
  readonly term: Term;
  readonly type: RelationType;
  readonly direction: 'outgoing' | 'incoming';
}

export interface Suggestion { readonly term: Term; readonly reason: 'same-category' }

const compareSlug = (a: string, b: string) => a < b ? -1 : a > b ? 1 : 0;
const relationPriority: Record<RelationType, number> = { parent: 0, prerequisite: 1, 'derived-from': 2, related: 3 };

export function getNeighbourhood(dataset: Dataset, slug: string): { edges: GraphLink[]; suggestions: Suggestion[] } {
  const published = new Map(dataset.terms.filter(term => term.status === 'published').map(term => [term.slug, term]));
  const current = published.get(slug);
  if (!current) return { edges: [], suggestions: [] };
  const edges = new Map<string, GraphLink>();
  for (const relation of dataset.relations) {
    if (relation.from === relation.to) continue;
    const direction = relation.from === slug ? 'outgoing' : relation.to === slug ? 'incoming' : null;
    if (!direction) continue;
    const target = published.get(direction === 'outgoing' ? relation.to : relation.from);
    if (!target) continue;
    const key = `${direction}:${target.slug}:${relation.type}`;
    edges.set(key, { term: target, direction, type: relation.type });
  }
  const ordered = [...edges.values()].sort((a, b) => relationPriority[a.type] - relationPriority[b.type] || compareSlug(a.term.slug, b.term.slug) || compareSlug(a.direction, b.direction));
  const neighbours = new Set(ordered.map(edge => edge.term.slug));
  // The demo uses a small fixed budget. Suggestions are never persisted or labelled as semantic edges.
  const needed = Math.max(0, 2 - neighbours.size);
  const suggestions = [...published.values()]
    .filter(term => term.category === current.category && term.slug !== slug && !neighbours.has(term.slug))
    .sort((a, b) => b.priority - a.priority || compareSlug(a.slug, b.slug))
    .slice(0, needed).map(term => ({ term, reason: 'same-category' as const }));
  return { edges: ordered, suggestions };
}
