import type { ID, Timestamps } from './common'
import type { StatKey } from './stats'

export type ShopItemCategory = 'food' | 'drink' | 'hygiene' | 'toy' | 'furniture' | 'medicine'

export interface ShopItem {
  id: ID
  name: string
  description: string
  emoji: string
  category: ShopItemCategory
  price: number
  statEffects: Partial<Record<StatKey, number>>
  isConsumable: boolean
}

export interface InventoryItem {
  itemId: ID
  quantity: number
}

export interface Inventory extends Timestamps {
  userId: ID
  items: InventoryItem[]
}
