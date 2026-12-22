import type { Dataset } from './model.ts';

export interface ValidationIssue { readonly code: string; readonly subject: string }
const validSlug = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/u;
const canonicalAlias = (label: string) => label.normalize('NFKC').trim().toLowerCase();

export function validateDataset(dataset: Dataset): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const report = (code: string, subject: string) => { issues.push({ code, subject }); };
  const index = (rows: readonly { slug: string }[], kind: string) => {
    const seen = new Set<string>();
    for (const row of rows) {
      if (!validSlug.test(row.slug)) report('INVALID_SLUG', `${kind}:${row.slug}`);
      if (seen.has(row.slug)) report('DUPLICATE_SLUG', `${kind}:${row.slug}`);
      seen.add(row.slug);
    }
    return seen;
  };
  const terms = index(dataset.terms, 'term'), categories = index(dataset.categories, 'category'), sources = index(dataset.sources, 'source');
  for (const term of dataset.terms) {
    if (!categories.has(term.category)) report('MISSING_CATEGORY', term.slug);
    if (!sources.has(term.source)) report('MISSING_SOURCE', term.slug);
    if (Object.values(term.labels).some(label => !label.trim())) report('EMPTY_LABEL', term.slug);
  }
  const aliasKeys = new Set<string>();
  for (const alias of dataset.aliases) {
    const label = canonicalAlias(alias.label), key = JSON.stringify([alias.term, label]);
    if (!terms.has(alias.term)) report('MISSING_ALIAS_TERM', alias.term);
    if (!label) report('EMPTY_ALIAS', alias.term);
    if (aliasKeys.has(key)) report('DUPLICATE_ALIAS', alias.term);
    aliasKeys.add(key);
  }
  const relationKeys = new Set<string>();
  for (const relation of dataset.relations) {
    const key = JSON.stringify([relation.from, relation.to, relation.type]);
    if (!terms.has(relation.from) || !terms.has(relation.to)) report('MISSING_RELATION_ENDPOINT', key);
    if (relation.from === relation.to) report('SELF_RELATION', key);
    if (relationKeys.has(key)) report('DUPLICATE_RELATION', key);
    relationKeys.add(key);
  }
  return issues;
}
