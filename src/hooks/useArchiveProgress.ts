import { useMemo } from 'react'
import { getUnlockedIds } from '../utils/archiveStorage'
import type { Spirit } from '../types/spirit'

export function useArchiveProgress(spirits: Spirit[], defaultUnlockedIds: string[] = []) {
  const unlockedSet = useMemo(() => {
    return getUnlockedIds(defaultUnlockedIds)
  }, [defaultUnlockedIds])

  const discoveredCount = useMemo(() => {
    return Array.from(unlockedSet).filter(id =>
      spirits.some(s => s.id === id)
    ).length
  }, [unlockedSet, spirits])

  const totalCount = spirits.length

  function isUnlocked(id: string): boolean {
    return unlockedSet.has(id)
  }

  function isNew(id: string): boolean {
    const spirit = spirits.find(s => s.id === id)
    return unlockedSet.has(id) && (spirit?.isNew ?? false)
  }

  return {
    unlockedSet,
    discoveredCount,
    totalCount,
    isUnlocked,
    isNew
  }
}