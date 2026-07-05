import type { Spirit } from '../types/spirit'

/**
 * 在已解锁的精灵中，按 index 排序查找相邻精灵
 */
export function findAdjacentUnlocked(
  currentId: string,
  direction: 'prev' | 'next',
  unlockedSet: Set<string>,
  spirits: Spirit[]
): string | null {
  // 只筛选已解锁的，按 index 排序
  const unlockedSorted = spirits
    .filter(s => unlockedSet.has(String(s.id)))
    .sort((a, b) => (a.index ?? 0) - (b.index ?? 0))

  const currentIndex = unlockedSorted.findIndex(s => String(s.id) === currentId)
  if (currentIndex === -1) return null

  const targetIndex = direction === 'prev' ? currentIndex - 1 : currentIndex + 1
  if (targetIndex < 0 || targetIndex >= unlockedSorted.length) return null

  return String(unlockedSorted[targetIndex].id)
}