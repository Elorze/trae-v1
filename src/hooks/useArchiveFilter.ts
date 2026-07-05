import { useMemo } from 'react'
import type { Spirit } from '../types/spirit'

export type FilterType = 'all' | 'discovered' | 'undiscovered' | 'place'

export interface ArchiveFilterState {
  filter: FilterType
  placeFilter?: string
}

export function useArchiveFilter(
  spirits: Spirit[],
  unlockedSet: Set<string>,
  filterState: ArchiveFilterState
): Spirit[] {
  const { filter, placeFilter } = filterState

  return useMemo(() => {
    return spirits.filter(spirit => {
      switch (filter) {
        case 'discovered':
          return unlockedSet.has(spirit.id)
        case 'undiscovered':
          return !unlockedSet.has(spirit.id)
        case 'place': {
          if (!placeFilter) return true
          const lowerFilter = placeFilter.toLowerCase()
          const hasLocationMatch = spirit.locations?.some(loc =>
            loc.toLowerCase().includes(lowerFilter)
          )
          const hasEcologyMatch = spirit.ecology?.some(eco =>
            eco.toLowerCase().includes(lowerFilter)
          )
          return hasLocationMatch || hasEcologyMatch
        }
        case 'all':
        default:
          return true
      }
    })
  }, [spirits, unlockedSet, filter, placeFilter])
}