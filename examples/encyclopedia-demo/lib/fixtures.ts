import type { Dataset } from './model.ts';

// Fabricated labels and educational toy descriptions. No production records or source quotations.
export const fixtures = {
  categories: [
    { slug: 'structures', name: 'Structures' },
    { slug: 'sequences', name: 'Sequences' },
  ],
  sources: [
    { slug: 'sample-notebook', title: 'Fictional notebook A' },
    { slug: 'sample-map', title: 'Fictional map B' },
  ],
  terms: [
    {
      slug: 'aru', labels: { cyrillic: 'Ару', latin: 'Aru', devanagari: 'अरु' },
      summary: 'A sample anchor for a cluster of related concepts.',
      explanation: 'In this fictional catalogue, Aru is the anchor of the Structures category. Several directed edges connect it to nearby entries.',
      category: 'structures', source: 'sample-notebook', status: 'published', priority: 5,
    },
    {
      slug: 'nira', labels: { cyrillic: 'Нира', latin: 'Nira', devanagari: 'निरा' },
      summary: 'An example of a concept derived from an anchor.',
      explanation: 'Nira illustrates an explicit directed dependency. The relationship to Aru has a declared type and preserves its direction.',
      category: 'structures', source: 'sample-notebook', status: 'published', priority: 4,
    },
    {
      slug: 'tavi', labels: { cyrillic: 'Тави', latin: 'Tavi', devanagari: 'तवि' },
      summary: 'A concept used to demonstrate incoming and outgoing edges.',
      explanation: 'Tavi links to Nira and is linked from Aru. Incoming and outgoing relationships are presented independently.',
      category: 'structures', source: 'sample-map', status: 'published', priority: 3,
    },
    {
      slug: 'senu', labels: { cyrillic: 'Сену', latin: 'Senu', devanagari: 'सेनु' },
      summary: 'An example with a sparse graph neighbourhood.',
      explanation: 'Senu has one explicit neighbour. Additional reading suggestions can be derived from category membership without creating new stored edges.',
      category: 'structures', source: 'sample-map', status: 'published', priority: 2,
    },
    {
      slug: 'kavi', labels: { cyrillic: 'Кави', latin: 'Kavi', devanagari: 'कवि' },
      summary: 'A fictional entry in the Sequences category.',
      explanation: 'Kavi illustrates a second category and can be discovered through a text search for a sequence.',
      category: 'sequences', source: 'sample-map', status: 'published', priority: 2,
    },
    {
      slug: 'luma', labels: { cyrillic: 'Лума', latin: 'Luma', devanagari: 'लुमा' },
      summary: 'A standalone entry illustrating category suggestions.',
      explanation: 'Luma has no explicit edges. A category suggestion can help readers continue without inventing semantic evidence.',
      category: 'sequences', source: 'sample-notebook', status: 'published', priority: 1,
    },
    {
      slug: 'mira', labels: { cyrillic: 'Мира', latin: 'Mira', devanagari: 'मिरा' },
      summary: 'An unpublished synthetic record.',
      explanation: 'This fixture exists only to exercise the visibility boundary.',
      category: 'structures', source: 'sample-map', status: 'draft', priority: 10,
    },
  ],
  aliases: [
    { term: 'aru', label: 'anchor-sample' }, { term: 'aru', label: 'Ару-вариант' },
    { term: 'nira', label: 'Nira-alt' }, { term: 'nira', label: 'Nira-form' },
    { term: 'tavi', label: 'Tavi-alternate' }, { term: 'mira', label: 'hidden-sample' },
  ],
  relations: [
    { from: 'aru', to: 'nira', type: 'parent' },
    { from: 'aru', to: 'tavi', type: 'related' },
    { from: 'aru', to: 'senu', type: 'related' },
    { from: 'tavi', to: 'nira', type: 'prerequisite' },
    { from: 'nira', to: 'aru', type: 'derived-from' },
    { from: 'aru', to: 'mira', type: 'related' },
  ],
} as const satisfies Dataset;
