-- Adapted read-only example; bind $1 = escaped normalized LIKE pattern,
-- $2 = bounded integer limit, $3 = nonnegative offset.
-- E'\\' denotes a single backslash in PostgreSQL.
SELECT t.slug, t.label_cyrillic, t.label_latin, t.label_devanagari, t.summary
FROM example_term AS t
WHERE t.status = 'PUBLISHED'
  AND (
    lower(t.label_cyrillic) LIKE $1 ESCAPE E'\\'
    OR lower(t.label_latin) LIKE $1 ESCAPE E'\\'
    OR lower(t.label_devanagari) LIKE $1 ESCAPE E'\\'
    OR EXISTS (
      SELECT 1
      FROM example_alias AS a
      WHERE a.term_id = t.id
        AND lower(a.label) LIKE $1 ESCAPE E'\\'
    )
  )
ORDER BY t.priority DESC, t.slug ASC
LIMIT $2 OFFSET $3;
