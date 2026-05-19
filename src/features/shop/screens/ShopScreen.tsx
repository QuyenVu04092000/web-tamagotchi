import { useState } from 'react'
import type { ShopItemCategory } from '@/types'
import { useShopStore } from '@/store/shopStore'

const CATEGORIES: { id: ShopItemCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'food', label: 'Thức ăn' },
  { id: 'drink', label: 'Nước uống' },
  { id: 'hygiene', label: 'Vệ sinh' },
  { id: 'toy', label: 'Đồ chơi' },
  { id: 'furniture', label: 'Nội thất' },
]

export function ShopScreen() {
  const [activeCategory, setActiveCategory] = useState<ShopItemCategory | 'all'>('all')
  const allItems = useShopStore((s) => s.allItems)
  const coins = useShopStore((s) => s.coins)
  const inventory = useShopStore((s) => s.inventory)
  const purchaseItem = useShopStore((s) => s.purchaseItem)

  const displayed = activeCategory === 'all'
    ? allItems
    : allItems.filter((i) => i.category === activeCategory)

  function getInventoryQty(itemId: string) {
    return inventory.find((i) => i.itemId === itemId)?.quantity ?? 0
  }

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-gray-100 bg-white">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-lg font-bold text-gray-800">Cửa hàng</h1>
          <span className="text-sm font-medium text-amber-600">🪙 {coins} xu</span>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`shrink-0 px-3 py-1 rounded-full text-xs font-medium transition-colors ${activeCategory === cat.id ? 'bg-primary-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <div className="grid grid-cols-2 gap-3">
          {displayed.map((item) => {
            const qty = getInventoryQty(item.id)
            const canAfford = coins >= item.price
            return (
              <div key={item.id} className="card space-y-2">
                <div className="text-3xl text-center">{item.emoji}</div>
                <div>
                  <p className="font-medium text-sm text-gray-800">{item.name}</p>
                  <p className="text-xs text-gray-400">{item.description}</p>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-amber-600">🪙 {item.price}</span>
                  {qty > 0 && <span className="text-xs text-gray-400">Đã có: {qty}</span>}
                </div>
                <button
                  onClick={() => purchaseItem(item.id)}
                  disabled={!canAfford}
                  className="btn-primary w-full text-xs py-1.5 disabled:opacity-40"
                >
                  {canAfford ? 'Mua' : 'Không đủ xu'}
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
