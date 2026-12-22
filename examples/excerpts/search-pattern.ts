// Selected source excerpt from Hinduism.ru. Unrelated functions omitted.
// See ../../docs/example-provenance.md for scope and limitations.

export function normalizeQuery(query: string): string {
  if (!query || typeof query !== 'string') {
    return ''
  }
  
  return query
    .toLowerCase()
    .trim()
    // Collapse multiple spaces
    .replace(/\s+/g, ' ')
    // Remove potentially dangerous characters
    .replace(/[<>'"`;\\]/g, '')
    // Limit length
    .slice(0, 100)
}

/**
 * Check if query is valid for search
 */
export function isValidQuery(query: string): boolean {
  const normalized = normalizeQuery(query)
  return normalized.length >= 2
}

/**
 * Escape special characters for SQL LIKE pattern
 */
export function escapeLikePattern(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/%/g, '\\%')
    .replace(/_/g, '\\_')
}

/**
 * Create a search pattern for SQL LIKE
 */
export function createSearchPattern(query: string): string {
  const escaped = escapeLikePattern(normalizeQuery(query))
  return `%${escaped}%`
}
