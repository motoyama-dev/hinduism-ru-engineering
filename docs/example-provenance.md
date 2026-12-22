# Example provenance and limitations

[Overview](../README.md) · [Examples](../examples/README.md)

The showcase is deliberately smaller than the canonical application.

| Material | Provenance | What it is not |
| --- | --- | --- |
| Architecture, search, graph, SEO and delivery articles | Documented implementation and conceptual diagrams | Current server audit or complete design specification |
| `examples/excerpts/search-pattern.ts` and `relevance-ranking.ts` | Selected source excerpts; function bodies retained, unrelated functions omitted, explanatory file headers added | Full search module or authorization/security mechanism |
| Relational schema and SQL | Newly adapted educational examples | Production schema, migrations, seeds or executable production queries |
| Encyclopedia demo and tests | Synthetic implementation written for this showcase | Production code, dataset, test coverage or performance measurements |
| Screenshots | Locally generated views of the synthetic demo | Screenshots of live editorial content |
| Development topology | Approved target | Confirmation of an implemented development runtime or database |

The independent demo uses current separately pinned framework dependencies, basic CSS and in-memory data, whereas the production project uses its own dependency configuration, Tailwind and PostgreSQL. The demo does not require a database or Prisma CLI. Labels, summaries, references and relationships were invented to illustrate data contracts; resemblance to real words does not imply translation or scholarship.

The selected source normalization, LIKE pattern escaping and ranking functions preserve observed behavior, including distinctions between query normalization and rank calculation. They can be exercised independently by the demo tests. SQL and Prisma samples are provided for static study; they are not executed as part of the demo. Mermaid diagrams describe conceptual architecture rather than physical network design.

This repository does not contain production credentials, deployment configuration, administrative code, import internals, private history or editorial datasets.
