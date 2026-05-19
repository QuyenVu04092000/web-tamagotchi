import type { ID } from './common'

export type WallStyle = 'white' | 'pastel-pink' | 'pastel-blue' | 'pastel-green' | 'wooden'
export type FloorStyle = 'wood' | 'tile' | 'carpet-pink' | 'carpet-blue' | 'grass'

export interface FurnitureItem {
  id: ID
  name: string
  emoji: string
  category: 'bed' | 'table' | 'chair' | 'decor' | 'toy' | 'food-station' | 'toilet'
  position: { x: number; y: number }
  zIndex: number
  isDefault: boolean
}

export interface RoomLayout {
  wallStyle: WallStyle
  floorStyle: FloorStyle
  furniture: FurnitureItem[]
}

export interface Room {
  id: ID
  name: string
  description: string
  emoji: string
  defaultLayout: RoomLayout
  unlockCost: number
  isUnlocked: boolean
}
