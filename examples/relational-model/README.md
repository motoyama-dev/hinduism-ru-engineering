# Adapted relational model

[Examples](../README.md) · [Conceptual model](../../docs/data-model.md) · [Search design](../../docs/search-and-discovery.md)

`schema.prisma` is an illustrative PostgreSQL schema in Prisma 6-style syntax, using fabricated table and enum names. It illustrates canonical identity, aliases, a category junction, typed directed edges and source references. The demo application uses a different, in-memory contract.

`search.sql` is a read-only parameterized retrieval example compatible with the illustrated table/column names. Parameters:

| Parameter | Contract |
| --- | --- |
| `$1` | Normalized, escaped LIKE pattern (e.g. `%aru%`) |
| `$2` | Bounded positive page size |
| `$3` | Nonnegative offset |

The caller is responsible for normalization, escaping literal wildcard characters, binding parameters and enforcing bounds. `EXISTS` ensures matching aliases do not multiply result rows. Ordering is a simplified priority/slug policy, not the real search ranking implementation.

No database is created or required. These files are for static architectural study: do not run migrations, generate clients, seed data or connect to the production project. Database-level uniqueness and foreign keys do not validate semantic edge meaning or eliminate self-links; those require additional checks.
