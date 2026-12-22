# Data model

[Overview](../README.md) · [Graph semantics](knowledge-graph.md) · [Adapted Prisma schema](../examples/relational-model/schema.prisma)

HINDUISM.RU represents encyclopedia concepts as canonical records linked to alternative labels, categories, sources and other canonical records. The following diagram is an adapted conceptual model, intentionally without operational fields.

```mermaid
erDiagram
    TERM ||--o{ ALIAS : has
    TERM ||--o{ TERM_CATEGORY : categorized
    CATEGORY ||--o{ TERM_CATEGORY : contains
    TERM ||--o{ RELATION : originates
    TERM ||--o{ RELATION : targets
    TERM ||--o{ REFERENCE : cites
    SOURCE ||--o{ REFERENCE : referenced_by
    TERM {
        int id PK
        string slug UK
        string labelCyrillic
        string labelLatin
        string labelDevanagari
        string status
    }
    ALIAS {
        int id PK
        int termId FK
        string label
    }
    RELATION {
        int fromId FK
        int toId FK
        string type
    }
    TERM_CATEGORY {
        int termId FK
        int categoryId FK
    }
    CATEGORY {
        int id PK
        string slug UK
    }
    SOURCE {
        int id PK
        string slug UK
    }
    REFERENCE {
        int termId FK
        int sourceId FK
    }
```

## Structural invariants

- A canonical slug identifies a stable route; alternate forms resolve to that canonical concept.
- Aliases belong to terms. The same spelling can be ambiguous across different concepts, so uniqueness of an alias is scoped to its term.
- Category membership is modeled independently of term-to-term semantic relations, with unique membership pairs.
- A relation identifies a source term, a target term and a type. Its direction is part of the meaning.
- References connect a term to a source without treating a source as another term.
- Public discovery filters publication state. A foreign key establishes existence, not publication eligibility.

The [illustrative schema](../examples/relational-model/schema.prisma) expresses foreign keys and composite uniqueness. Self-links and normalization checks additionally belong to application validation; a foreign key alone cannot enforce these conditions.

The [synthetic demo model](../examples/encyclopedia-demo/lib/model.ts) uses a narrower fixture contract (one category and one source per term) so search, graph navigation and validation can be exercised without a database. It does not replace the many-to-many relational model.
