# Semantic knowledge graph

[Overview](../README.md) · [Data model](data-model.md) · [Demo graph code](../examples/encyclopedia-demo/lib/graph.ts)

The project models knowledge as typed, directed links between canonical terms. This supports movement from a definition to related concepts while preserving distinctions between different relationship meanings.

The following invented names demonstrate direction, not actual encyclopedia relationships.

```mermaid
flowchart LR
    A["Aru"] -->|parent| N["Nira"]
    N -->|derived from| A
    A -->|related| T["Tavi"]
    T -->|prerequisite| N
    A -->|related| S["Senu"]
    K["Kavi"] -.- L["Luma"]
```

The solid arrows represent explicit sample relations. The dashed line represents a category-based suggestion, not a stored edge.

## Graph presentation

The documented application includes relationship normalization, deduplication, prioritization, selective graph growth and enrichment for related reading. A relational edge is directional; its view on the receiving term is incoming rather than a newly invented reverse fact. Distinct types between the same two terms may carry different information.

A navigation layer can propose related reading from other signals when stored edges are sparse. Those links must not be presented as editorially asserted relations.

In the synthetic demo:

- self-links, duplicate edges and unpublished neighbours are excluded;
- incoming and outgoing edges retain their type and direction;
- category suggestions appear only when the explicit neighbourhood is sparse;
- suggestions are calculated at read time and never written into the graph.

The demo uses a small deterministic budget rather than a general graph traversal engine. No graph database, ontology standard, inference engine or semantic-vector retrieval is claimed.
