# HINDUISM.RU — Engineering Showcase

**A production encyclopedia, designed around canonical concepts, multi-script discovery and semantic relationships.**

[Live project: hinduism.ru](https://hinduism.ru) · [Architecture](docs/architecture.md) · [Runnable demo](examples/encyclopedia-demo/README.md) · [Code samples](examples/README.md)

HINDUISM.RU is a Russian-language knowledge base covering Hinduism, yoga, Indian philosophy, traditions, primary sources and Sanskrit terminology. The engineering problem is not simply publishing articles: readers must be able to find concepts under different written forms, distinguish canonical entries from aliases, navigate explicit relationships and follow references.

This repository is an independent engineering case study of the live project. It is not a mirror, deployment package or full source distribution. It pairs a documented architecture and carefully selected source excerpts with a small, independently runnable implementation using invented records.

## Engineering areas

| Area | What the project demonstrates | Explore |
| --- | --- | --- |
| Full-stack web | React components, TypeScript, Next.js App Router, server rendering and HTTP route handlers | [Architecture](docs/architecture.md) |
| Relational modeling | PostgreSQL, Prisma schema, canonical terms, aliases, categories, references and typed edges | [Data model](docs/data-model.md) |
| Multi-script search | Normalized substring retrieval, alias matching, relevance ordering and pagination | [Search and discovery](docs/search-and-discovery.md) |
| Semantic knowledge graph | Directed relationships and a distinct layer of reading suggestions | [Knowledge graph](docs/knowledge-graph.md) |
| Technical SEO | Canonical URLs, metadata, structured data, static parameters and sitemap eligibility | [SEO and rendering](docs/seo-and-rendering.md) |
| Data quality and delivery | AI-assisted content preparation, validation, review and controlled production changes | [Data quality and delivery](docs/data-quality-and-delivery.md) |

The project uses Next.js, React, TypeScript, Node.js, PostgreSQL, Prisma schema modeling, parameterized SQL through a PostgreSQL client, Tailwind CSS and component primitives. Its documented production topology includes nginx, PM2 and containerized PostgreSQL. The standard development workflow is described separately from the approved target architecture.

## Follow one engineering flow

```mermaid
flowchart LR
    A["Reader input"] --> B["React search UI"]
    B --> C["HTTP search handler"]
    C --> D["Normalize and retrieve"]
    D --> E["Rank canonical entries"]
    E --> F["Term page"]
    F --> G["Typed graph links"]
    F --> H["SEO metadata"]
```

The demo follows this flow using a fixture repository, not a database. Try searching `Aru`, `Ару`, `अरु`, or `anchor-sample`; open an entry to see typed incoming and outgoing relations. Sparse entries show clearly labeled reading suggestions.

![Independent demo homepage with synthetic search results and catalogue](assets/screenshots/homepage.webp)

![Independent demo term page with directed semantic relations](assets/screenshots/term-page.webp)

### Run the independent demo

Requires Node.js 24 and npm. From this repository:

```sh
cd examples/encyclopedia-demo
npm ci --ignore-scripts
npm test
npm run typecheck
npm run build
npm start
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000). For development use `npm run dev` instead of the build/start pair. Installation needs access to the npm registry; running the app does not require any production service, credentials or database.

## Source boundaries

- [Selected source excerpts](examples/excerpts/) preserve small, standalone functions from the project.
- [Adapted relational examples](examples/relational-model/) illustrate the modeling and SQL design; they are not the production schema or query implementation.
- [Synthetic demo](examples/encyclopedia-demo/) is new code with invented teaching data and its own dependency versions and tests.
- [Provenance and limitations](docs/example-provenance.md) distinguish documented implementation, adaptations and approved future development architecture.

This showcase makes no claim about production test coverage, performance benchmarks, vector search, embeddings or completion of the target development environment. It intentionally omits operational details, editorial datasets and administrative code.
