import { create } from 'zustand'
import type { ShopItem, InventoryItem } from '@/types'
import { lsGet, lsSet, LS_KEYS } from '@/utils/localStorage'
import shopData from '@/data/shopItems.json'

interface ShopStore {
  allItems: ShopItem[]
  inventory: InventoryItem[]
  coins: number
  purchaseItem: (itemId: string) => boolean
  useItem: (itemId: string) => InventoryItem[]
  addCoins: (amount: number) => void
}

function loadShop(): Pick<ShopStore, 'inventory' | 'coins'> {
  return {
    inventory: lsGet<InventoryItem[]>(LS_KEYS.INVENTORY) ?? [],
    coins: lsGet<number>(LS_KEYS.COINS) ?? 100,
  }
}

export const useShopStore = create<ShopStore>((set, get) => ({
  allItems: shopData.items as ShopItem[],
  ...loadShop(),

  purchaseItem(itemId) {
    const item = get().allItems.find((i) => i.id === itemId)
    if (!item) return false
    if (get().coins < item.price) return false

    const newCoins = get().coins - item.price
    const inventory = [...get().inventory]
    const existing = inventory.find((i) => i.itemId === itemId)
    if (existing) {
      existing.quantity += 1
    } else {
      inventory.push({ itemId, quantity: 1 })
    }

    lsSet(LS_KEYS.INVENTORY, inventory)
    lsSet(LS_KEYS.COINS, newCoins)
    set({ coins: newCoins, inventory })
    return true
  },

  useItem(itemId) {
    const inventory = get().inventory
      .map((i) => (i.itemId === itemId ? { ...i, quantity: i.quantity - 1 } : i))
      .filter((i) => i.quantity > 0)
    lsSet(LS_KEYS.INVENTORY, inventory)
    set({ inventory })
    return inventory
  },

  addCoins(amount) {
    const newCoins = get().coins + amount
    lsSet(LS_KEYS.COINS, newCoins)
    set({ coins: newCoins })
  },
}))
