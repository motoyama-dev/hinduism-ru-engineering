# Application architecture

[Overview](../README.md) · [Data model](data-model.md) · [Search](search-and-discovery.md)

## Documented application boundary

The production application combines public encyclopedia views and API route handlers in a Next.js App Router application. React and TypeScript define the presentation and application contracts. PostgreSQL stores canonical records and their relationships; Prisma describes the relational schema. Application data access also uses a PostgreSQL client with parameterized SQL. The combination should not be confused with an ORM-only application.

```mermaid
flowchart TB
    U["Reader / crawler"] --> P
    U --> C
    subgraph W["Next.js application"]
        P["App Router pages / metadata"]
        C["React client components"]
        R["HTTP route handlers"]
        Q["Data-access and query logic"]
        C --> R
        R --> Q
        P --> Q
    end
    Q --> DB[("PostgreSQL")]
    M["Prisma relational schema"] -. defines .-> DB
```

The diagram represents logical responsibilities, not a service inventory. Public pages expose canonical records; search handlers return discovery results; relationship presentation adds navigation. The shared data model gives each responsibility a consistent identity.

### Trade-offs

| Decision | Benefit | Boundary |
| --- | --- | --- |
| One application with pages and HTTP handlers | Shared TypeScript contracts and routing | Not a claim of independent microservices |
| Relational graph representation | Explicit foreign keys and typed edge semantics | Not an RDF store or a graph database |
| Parameterized SQL alongside Prisma schema | Control over retrieval and pagination | No dynamic SQL constructed from user text |
| Canonical entry and alternative labels | Stable links across variants | A label is not necessarily globally unique |

## Documented production topology

```mermaid
flowchart LR
    Internet --> N["nginx"]
    N --> A["Next.js process managed by PM2"]
    A --> P[("PostgreSQL 17 / Docker")]
```

This is the documented deployment baseline, not a live infrastructure inventory or operational recipe. No host names, ports, network topology, environment configuration or access details are included.

## Approved target delivery model

The approved future development topology separates the development workspace, GitHub review and controlled production deployment. It envisages an isolated development database and AI-assisted coding within scoped permissions. The development/runtime baseline and isolated database readiness are not asserted to be completed.

```mermaid
flowchart LR
    D["Isolated development"] --> F["Feature branch"]
    F --> V["Approved local checks"]
    V --> PR["GitHub review / PR"]
    PR --> M["Controlled merge"]
    M --> DEP["Human-controlled production deployment"]
    DEP --> S["Smoke checks"]
```

The showcase neither uses nor provisions this topology. Its [synthetic demo](../examples/encyclopedia-demo/README.md) substitutes an in-memory fixture repository for the production data-access layer.
