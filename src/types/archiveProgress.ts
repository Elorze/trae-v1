export interface SpiritUserProgress {
  discoveredAt?: Date
  discoveredLocation?: string
  interactionStats?: {
    days: number
    interactions: number
    photos: number
  }
  isNew?: boolean
}

export interface ArchiveProgress {
  [spiritId: string]: SpiritUserProgress
}