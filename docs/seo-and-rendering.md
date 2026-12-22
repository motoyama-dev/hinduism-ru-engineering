# SEO and rendering

[Overview](../README.md) · [Architecture](architecture.md) · [Synthetic metadata](../examples/encyclopedia-demo/lib/metadata.ts)

A knowledge base needs stable, meaningful routes. Variant spellings should support discovery without creating duplicate article identities.

| Concern | Documented project mechanism |
| --- | --- |
| Article identity | Canonical term URLs and page-specific metadata |
| Rendering | Next.js App Router and selected static parameter generation |
| Search visibility | Publication-related eligibility, robots directives and sitemap selection |
| Machine-readable context | JSON-LD structured data |

These are observed implementation mechanisms, not a promise that every page is prerendered or that every crawler indexes all eligible pages. Index eligibility, discovery and actual indexing are different outcomes.

The autonomous demo shows the narrow version of this flow in [term page code](../examples/encyclopedia-demo/app/term/%5Bslug%5D/page.tsx): only published fixture slugs produce term pages, metadata accompanies each entry, and the JSON-LD value is safely serialized as script text. A reserved `example.invalid` canonical origin and `noindex, nofollow` directives make its non-production purpose explicit. The reserved URL is not a deployed site.

The live project is [hinduism.ru](https://hinduism.ru); the demo is not its public content or an SEO performance experiment.
