export type PublishStatus = 'published' | 'draft';
export type RelationType = 'parent' | 'prerequisite' | 'related' | 'derived-from';

export interface Category {
  readonly slug: string;
  readonly name: string;
}

export interface Source {
  readonly slug: string;
  readonly title: string;
}

export interface Term {
  readonly slug: string;
  readonly labels: {
    readonly cyrillic: string;
    readonly latin: string;
    readonly devanagari: string;
  };
  readonly summary: string;
  readonly explanation: string;
  readonly category: string;
  readonly source: string;
  readonly status: PublishStatus;
  readonly priority: number;
}

export interface Alias {
  readonly term: string;
  readonly label: string;
}

export interface Relation {
  readonly from: string;
  readonly to: string;
  readonly type: RelationType;
}

export interface Dataset {
  readonly categories: readonly Category[];
  readonly sources: readonly Source[];
  readonly terms: readonly Term[];
  readonly aliases: readonly Alias[];
  readonly relations: readonly Relation[];
}

export type MatchKind = 'exact' | 'prefix' | 'alias' | 'contains' | 'content';
export interface SearchHit {
  readonly slug: string;
  readonly labels: Term['labels'];
  readonly summary: string;
  readonly match: MatchKind;
  readonly matchedLabel: string;
}

export interface SearchResponse {
  readonly query: string;
  readonly mode: 'suggestions' | 'expanded';
  readonly page: number;
  readonly limit: number;
  readonly total: number;
  readonly results: readonly SearchHit[];
}
