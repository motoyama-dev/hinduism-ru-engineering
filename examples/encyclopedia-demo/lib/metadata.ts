import type { Term } from './model.ts';

// Reserved domain: the synthetic demo has no deployed origin and is intentionally noindex.
export const demoOrigin = 'https://example.invalid';
export function termCanonical(slug: string) { return `${demoOrigin}/term/${encodeURIComponent(slug)}`; }
export function termStructuredData(term: Term) {
  return {
    '@context': 'https://schema.org', '@type': 'DefinedTerm',
    name: term.labels.latin, alternateName: [term.labels.cyrillic, term.labels.devanagari],
    description: term.summary, url: termCanonical(term.slug),
    inDefinedTermSet: { '@type': 'DefinedTermSet', name: 'Synthetic encyclopedia demo' },
  };
}
export function serializeJsonLd(value: unknown): string {
  const json = JSON.stringify(value);
  if (json === undefined) throw new TypeError('JSON-LD must be serializable');
  return json.replace(/</gu, '\\u003c').replace(/\u2028/gu, '\\u2028').replace(/\u2029/gu, '\\u2029');
}
