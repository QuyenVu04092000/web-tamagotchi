import type { Screen } from '@/types'
import { useAppStore } from '@/store/appStore'

const NAV_ITEMS: { screen: Screen; emoji: string; label: string }[] = [
  { screen: 'room', emoji: '🏠', label: 'Phòng' },
  { screen: 'tasks', emoji: '✅', label: 'Nhiệm vụ' },
  { screen: 'dashboard', emoji: '📊', label: 'Trang chủ' },
  { screen: 'shop', emoji: '🛒', label: 'Cửa hàng' },
  { screen: 'pomodoro', emoji: '🍅', label: 'Focus' },
]

export function BottomNav() {
  const activeScreen = useAppStore((s) => s.activeScreen)
  const navigate = useAppStore((s) => s.navigate)

  return (
    <nav className="bg-white border-t border-gray-100 flex">
      {NAV_ITEMS.map((item) => (
        <button
          key={item.screen}
          onClick={() => navigate(item.screen)}
          className={`flex-1 flex flex-col items-center gap-0.5 py-2 text-xs transition-colors ${activeScreen === item.screen ? 'text-primary-600' : 'text-gray-400 hover:text-gray-600'}`}
        >
          <span className="text-lg leading-none">{item.emoji}</span>
          <span>{item.label}</span>
        </button>
      ))}
    </nav>
  )
}
