# Autonomous encyclopedia demo

[Repository overview](../../README.md) · [Examples](../README.md)

A compact synthetic Next.js application that demonstrates the path from a search query to a canonical published term, related concepts and structured metadata. All data is invented. It does not call the live site, use credentials, access PostgreSQL or execute imports.

## Requirements and commands

Node.js 24 (including its built-in TypeScript stripping and test runner), npm, and registry access for the initial installation. Dependency versions are locked. The package has no installation lifecycle scripts. Use the following commands from this directory:

```sh
npm ci --ignore-scripts
npm test
npm run typecheck
npm run build
npm start
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000). For iterative development use `npm run dev` instead of building and starting. Stop the local process with Ctrl+C. No environment file is needed. The server binds to loopback intentionally.

## Read the implementation

| Area | Entry points |
| --- | --- |
| Frontend | [SearchBox](components/search-box.tsx), [TermCard](components/term-card.tsx), [RelatedTerms](components/related-terms.tsx) |
| Backend | [Search route](app/api/search/route.ts), [repository](lib/repository.ts) |
| Contracts | [Types](lib/model.ts), [synthetic fixtures](lib/fixtures.ts), [validation](lib/validation.ts) |
| Discovery | [Search](lib/search.ts), [graph](lib/graph.ts) |
| Rendering | [Home](app/page.tsx), [term route](app/term/%5Bslug%5D/page.tsx), [metadata helpers](lib/metadata.ts) |
| Checks | [Search](tests/search.test.ts), [graph](tests/graph.test.ts), [validation and SEO](tests/validation.test.ts) |

### Explore the API

`GET /api/search` accepts these query parameters:

| Parameter | Default | Constraint |
| --- | --- | --- |
| `q` | empty | Normalized to at most 100 Unicode code points; at least two for matches |
| `mode` | `suggestions` | `suggestions` or `expanded` |
| `page` | 1 | Integer, 1–1000 |
| `limit` | 5 | Integer, 1–20 |

Suggestions match canonical labels and aliases; expanded mode also checks article text. Invalid bounds or mode return HTTP 400. Short queries return HTTP 200 with an empty list. Published results are ranked before pagination; each canonical term appears once. Responses have `Cache-Control: no-store`.

```sh
curl 'http://127.0.0.1:3000/api/search?q=aru&mode=suggestions&page=1&limit=5'
```

Example response:

```json
{
  "query": "aru",
  "mode": "suggestions",
  "page": 1,
  "limit": 5,
  "total": 1,
  "results": [
    {
      "slug": "aru",
      "labels": { "cyrillic": "Ару", "latin": "Aru", "devanagari": "अरु" },
      "summary": "A sample anchor for a cluster of related concepts.",
      "match": "exact",
      "matchedLabel": "Aru"
    }
  ]
}
```

Try `Ару`, `अरु`, `anchor-sample`, or expanded search for `fictional catalogue`. Open Aru for directed relations and Luma for an explicitly labeled category suggestion. Mira is an intentionally unpublished fixture, not a private record.

## Scope of verification

The test suite checks search normalization, multi-script labels, alias matching, pagination, visibility, graph direction/deduplication, cross-record integrity and JSON-LD serialization. It also independently exercises the two selected source excerpts. Tests are not production coverage. The relational examples are for static study and are not run by the app.
