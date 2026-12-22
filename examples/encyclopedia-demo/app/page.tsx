import type { Metadata } from 'next';
import { listTerms } from '../lib/repository';
import { SearchBox } from '../components/search-box';
import { TermCard } from '../components/term-card';

export const metadata: Metadata = { alternates: { canonical: '/' } };
export default function HomePage() {
  const terms = listTerms();
  return <main className="shell main-content">
    <section className="hero"><div><p className="eyebrow">INDEPENDENT ENGINEERING SHOWCASE</p><h1>A connected<br />encyclopedia.</h1><p className="lead">Explore canonical entries through search and their directed relationships. Every entry below is a fabricated teaching fixture.</p></div><div className="hero-diagram" aria-hidden="true"><div className="node node-top">Tavi</div><div className="node node-left">Nira</div><div className="node node-center">Aru</div><div className="node node-right">Senu</div><div className="line line-top"/><div className="line line-left"/><div className="line line-right"/></div></section>
    <section className="search-section" aria-labelledby="search-heading"><h2 id="search-heading">Find a concept</h2><SearchBox /></section>
    <section className="catalogue"><div className="section-heading"><h2>Published entries</h2><span>{terms.length} synthetic records</span></div><div className="term-grid">{terms.map(term => <TermCard key={term.slug} term={term}/>)}</div></section>
  </main>;
}
