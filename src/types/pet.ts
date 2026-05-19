import type { ID, Timestamps } from './common'

export type PetCategory = 'dog' | 'cat' | 'hamster' | 'other'

export type PetSize = 'small' | 'medium' | 'large'

export type PetPersonality =
  | 'playful'
  | 'lazy'
  | 'energetic'
  | 'calm'
  | 'curious'
  | 'affectionate'

export interface PetVariant {
  id: ID
  categoryId: PetCategory
  name: string
  description: string
  emoji: string
  availableSizes: PetSize[]
  availablePersonalities: PetPersonality[]
  baseStats: PetBaseStats
}

export interface PetBaseStats {
  hungerDecayRate: number
  thirstDecayRate: number
  energyDecayRate: number
  happinessDecayRate: number
}

export interface PetStats {
  hunger: number       // 0-100, 100 = no, 0 = starving
  thirst: number       // 0-100, 100 = no, 0 = dehydrated
  bladder: number      // 0-100, 100 = full (needs toilet), 0 = empty
  hygiene: number      // 0-100, 100 = clean, 0 = dirty
  happiness: number    // 0-100
  energy: number       // 0-100
  lastUpdated: string  // ISO timestamp
}

export interface Pet extends Timestamps {
  id: ID
  ownerId: ID
  name: string
  variantId: ID
  category: PetCategory
  size: PetSize
  personality: PetPersonality
  stats: PetStats
  age: number          // days
  level: number
  experience: number
  isActive: boolean
}

export type PetCategoryMeta = {
  id: PetCategory
  label: string
  emoji: string
}
