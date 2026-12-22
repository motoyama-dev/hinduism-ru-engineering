import Link from 'next/link';
import type { GraphLink, Suggestion } from '../lib/graph';

export function RelatedTerms({ edges, suggestions }: { edges: readonly GraphLink[]; suggestions: readonly Suggestion[] }) {
  return <aside className="panel relation-panel" aria-label="Knowledge graph">
    <h2>Connected concepts</h2>
    {edges.length ? <ul className="edge-list">{edges.map(edge => <li key={`${edge.direction}:${edge.type}:${edge.term.slug}`}>
      <Link href={`/term/${edge.term.slug}`}><span><strong>{edge.term.labels.latin}</strong><small>{edge.direction} · {edge.type.replaceAll('-', ' ')}</small></span><span className="edge-arrow" aria-hidden="true">{edge.direction === 'incoming' ? '←' : '→'}</span></Link>
    </li>)}</ul> : <p className="muted">No explicit relations stored for this entry.</p>}
    {suggestions.length > 0 && <section className="suggestions"><h3>Suggested reading</h3><p className="muted">Derived from category membership.</p><ul className="edge-list">{suggestions.map(({ term }) => <li key={term.slug}><Link href={`/term/${term.slug}`}><strong>{term.labels.latin}</strong><span aria-hidden="true">→</span></Link></li>)}</ul></section>}
  </aside>;
}
