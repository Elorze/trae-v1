export type SpiritRarity = 'N' | 'R' | 'SR' | 'SSR' | '系统'

export type SpiritType = '植物种种' | '功能NPC' | 'Agent'

export interface Spirit {
  id: string
  name: string
  type: SpiritType
  plantName: string
  rarity: SpiritRarity
  personality: string
  visualDescription: string
  expressions: string[]
  actions: string[]
  locations: string[]
  obtainMethods: string[]
  likes: string[]
  dislikes: string[]
  defaultLine: string
  relatedQuests: string[]
  relatedCollection: string[]
  supportsAgent: boolean
  emoji: string
  placeholderColor: string
  imageUrl?: string
  // 新增扩展字段
  index?: number
  starRating?: number
  attribute?: string
  ecology?: string[]
  season?: string
  weather?: string[]
  introduction?: string
  plantKnowledge?: string
  favorites?: { id: string; label: string }[]
  isNew?: boolean
  interactionCount?: number
  interactionStats?: { days?: number; photos?: number }
  unlockProgress?: number
}