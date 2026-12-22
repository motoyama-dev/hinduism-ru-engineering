import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getTermDetails, listTerms } from '../../../lib/repository';
import { serializeJsonLd, termCanonical, termStructuredData } from '../../../lib/metadata';
import { RelatedTerms } from '../../../components/related-terms';

interface Props { params: Promise<{ slug: string }> }
export function generateStaticParams() { return listTerms().map(term => ({ slug: term.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const details = getTermDetails((await params).slug);
  if (!details) return { title: 'Entry not found' };
  return { title: details.term.labels.latin, description: details.term.summary, alternates: { canonical: termCanonical(details.term.slug) }, robots: { index: false, follow: false } };
}
export default async function TermPage({ params }: Props) {
  const details = getTermDetails((await params).slug);
  if (!details) notFound();
  const { term, category, source, edges, suggestions } = details;
  return <main className="shell main-content term-page">
    <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Catalogue</Link><span>/</span><span>{category}</span><span>/</span><span aria-current="page">{term.labels.latin}</span></nav>
    <header className="term-heading"><span className="chip">{category}</span><h1>{term.labels.latin}</h1><p className="scripts"><span lang="ru">{term.labels.cyrillic}</span> · <span lang="hi">{term.labels.devanagari}</span></p><p className="lead">{term.summary}</p></header>
    <div className="detail-grid"><article className="panel article-panel"><h2>About this concept</h2><p>{term.explanation}</p><h2>Reference</h2><p className="reference">{source}<small>Invented reference for data-model demonstration.</small></p><p className="note">These records and descriptions are artificial. They do not represent a translation or claim about Hindu philosophy.</p></article><RelatedTerms edges={edges} suggestions={suggestions}/></div>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(termStructuredData(term)) }}/>
  </main>;
}
