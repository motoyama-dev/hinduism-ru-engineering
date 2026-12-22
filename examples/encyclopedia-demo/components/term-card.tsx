import Link from 'next/link';
import type { Term } from '../lib/model';

export function TermCard({ term }: { term: Term }) {
  return <Link href={`/term/${term.slug}`} className="term-card">
    <div className="card-top"><span className="chip">{term.category}</span><span aria-hidden="true">→</span></div>
    <h3>{term.labels.latin}</h3><p className="scripts"><span lang="ru">{term.labels.cyrillic}</span> <span aria-hidden="true">·</span> <span lang="hi">{term.labels.devanagari}</span></p>
    <p>{term.summary}</p>
  </Link>;
}
