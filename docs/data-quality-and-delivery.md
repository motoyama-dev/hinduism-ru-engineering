# Data quality and delivery

[Overview](../README.md) · [Architecture](architecture.md) · [Fixture validator](../examples/encyclopedia-demo/lib/validation.ts)

## Content engineering

The documented project uses AI-assisted preparation of structured content combined with deterministic validation, review and individually authorized production changes. AI helps prepare candidate records; it does not establish editorial truth or automatically authorize a database write.

```mermaid
flowchart LR
    A["AI-assisted preparation"] --> V["Validation"]
    V --> R["Human review"]
    R --> P["Controlled promotion"]
    P --> E["Published knowledge base"]
    V -->|issues| A
```

Data-quality questions include canonical identity, duplicate aliases, references to categories and sources, and validity of directed relation endpoints. Integrity rules complement human review of semantic meaning and source attribution.

The demo validator shows a limited, deterministic set of cross-record checks over fabricated in-memory records. It has no importer, write operation, production contract, orchestration interface or database connection.

## Software engineering governance

The intended development-to-production process is separated from content processing. Development occurs outside production; proposed code changes undergo scoped checks, diff/review and controlled merge before any authorized deployment. AI-assisted development is subject to the same approval boundaries as other changes. The development topology is an approved target, not a claim that its entire baseline is operational.

The showcase's tests exercise only this repository's examples. Operational runbooks, production configurations, data-generation prompts, and import implementation details are intentionally excluded.
