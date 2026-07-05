const STORAGE_KEY = 'archive_unlocked_ids'

export function getUnlockedIds(defaultIds: string[]): Set<string> {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) {
      return new Set(defaultIds)
    }
    const parsed = JSON.parse(stored) as string[]
    return new Set(parsed)
  } catch {
    return new Set(defaultIds)
  }
}

export function isSpiritUnlocked(id: string, defaultIds: string[]): boolean {
  const unlockedIds = getUnlockedIds(defaultIds)
  return unlockedIds.has(id)
}

export function unlockSpirit(id: string, defaultIds: string[]): void {
  const unlockedIds = getUnlockedIds(defaultIds)
  unlockedIds.add(id)
  const array = Array.from(unlockedIds)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(array))
}