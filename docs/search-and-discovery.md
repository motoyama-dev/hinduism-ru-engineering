# Search and discovery

[Overview](../README.md) · [Source normalization](../examples/excerpts/search-pattern.ts) · [Source ranking](../examples/excerpts/relevance-ranking.ts) · [Adapted SQL](../examples/relational-model/search.sql)

The project must discover concepts even when the reader knows only an alternative written form. It supports search across Cyrillic, Latin and Devanagari labels and aliases. Search combines normalized substring retrieval, suggestions/expanded retrieval paths, ordering by relevance or priority, and pagination. The exact ranking behavior depends on the result path.

```mermaid
sequenceDiagram
    participant U as Reader
    participant C as Search component
    participant H as HTTP handler
    participant Q as Retrieval
    participant D as PostgreSQL
    U->>C: Enter query
    C->>H: Query and bounds
    H->>Q: Normalize / choose search scope
    Q->>D: Parameterized lookup
    D-->>Q: Canonical and alias matches
    Q-->>H: Results and ordering
    H-->>C: Bounded response
    C-->>U: Ranked canonical entries
```

## Retrieval versus ranking

In the selected implementation, normalized input is bounded and SQL LIKE metacharacters are escaped to make matching literal. Parameter binding, not punctuation removal or pattern escaping, separates query data from SQL syntax. Search includes alternative form matches, and canonical results must not be multiplied by matching aliases.

The selected ranking helper assigns exact, prefix, alias and other substring matches scores of 1000, 500, 200 and 100, respectively; Russian title is the tie breaker. It compares Russian and Sanskrit title fields supplied to it and a matched-alias indicator. This is not a claim that the helper independently performs all multi-script retrieval or gives every match path identical ordering.

The project schema includes trigram index infrastructure. Its presence does not prove use of similarity ranking, vector search, full-text ranking or a particular execution plan. The evidenced retrieval mechanism is normalized substring matching with alias handling. No latency or scale figures are asserted.

## Independent implementation

The [demo search module](../examples/encyclopedia-demo/lib/search.ts) introduces NFKC normalization, one result per canonical term, deterministic tie-breaking and two explicitly bounded modes. The [client](../examples/encyclopedia-demo/components/search-box.tsx) debounces changes, aborts superseded requests and uses a query/mode/page key so stale responses cannot replace the current view.

These are new demo decisions, not a claim that the same implementation exists in production. The adapted SQL example illustrates parameter binding, visibility and an alias existence predicate; the demo itself searches in memory.
