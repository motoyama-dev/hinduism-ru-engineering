// Selected source excerpt from Hinduism.ru. Unrelated functions omitted.
// See ../../docs/example-provenance.md for scope and limitations.

/**
 * Determine match type for ranking: exact > startsWith > includes
 */
export type MatchRank = 'exact' | 'startsWith' | 'includes' | 'alias'

export function getMatchRank(query: string, titleRu: string, titleSanskrit: string | null, matchedAlias?: string): MatchRank {
  const q = query.toLowerCase().trim()
  const ru = titleRu.toLowerCase()
  const sk = titleSanskrit?.toLowerCase() || ''
  
  // Exact match (highest priority)
  if (ru === q || sk === q) {
    return 'exact'
  }
  
  // Starts with (second priority)
  if (ru.startsWith(q) || sk.startsWith(q)) {
    return 'startsWith'
  }
  
  // If matched via alias
  if (matchedAlias) {
    return 'alias'
  }
  
  // Contains (lowest priority)
  return 'includes'
}

/**
 * Get numeric score for match rank (higher = better)
 */
export function getMatchRankScore(rank: MatchRank): number {
  switch (rank) {
    case 'exact': return 1000
    case 'startsWith': return 500
    case 'alias': return 200
    case 'includes': return 100
    default: return 0
  }
}

/**
 * Rank and sort search results by relevance
 * Priority: exact match > startsWith > includes
 */
export function rankSearchResults<T extends { 
  term: { titleRu: string; titleSanskrit: string | null }
  matchedAlias?: string 
}>(
  results: T[], 
  query: string
): (T & { matchRank: MatchRank })[] {
  const q = query.toLowerCase().trim()
  
  return results
    .map(result => ({
      ...result,
      matchRank: getMatchRank(q, result.term.titleRu, result.term.titleSanskrit, result.matchedAlias)
    }))
    .sort((a, b) => {
      const scoreA = getMatchRankScore(a.matchRank)
      const scoreB = getMatchRankScore(b.matchRank)
      
      // First sort by rank score
      if (scoreA !== scoreB) {
        return scoreB - scoreA
      }
      
      // Then sort alphabetically by Russian title
      return a.term.titleRu.localeCompare(b.term.titleRu, 'ru')
    })
}
