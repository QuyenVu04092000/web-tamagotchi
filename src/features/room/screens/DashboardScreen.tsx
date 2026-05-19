import { usePetStore } from '@/store/petStore'
import { useShopStore } from '@/store/shopStore'
import { useTaskStore } from '@/store/taskStore'
import { useAppStore } from '@/store/appStore'

export function DashboardScreen() {
  const activePet = usePetStore((s) => s.activePet)
  const coins = useShopStore((s) => s.coins)
  const tasks = useTaskStore((s) => s.tasks)
  const navigate = useAppStore((s) => s.navigate)

  const pendingTasks = tasks.filter((t) => t.status === 'pending').length

  return (
    <div className="p-4 space-y-4 overflow-y-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-bold text-gray-800">Bảng điều khiển</h1>
        <span className="text-sm font-medium text-amber-600">🪙 {coins} xu</span>
      </div>

      {activePet ? (
        <div className="card flex items-center gap-4">
          <div className="text-5xl">
            {activePet.category === 'dog' ? '🐶' :
             activePet.category === 'cat' ? '🐱' :
             activePet.category === 'hamster' ? '🐹' : '🐾'}
          </div>
          <div>
            <p className="font-bold text-gray-800">{activePet.name}</p>
            <p className="text-xs text-gray-400">Cấp {activePet.level} • {activePet.age} ngày tuổi</p>
            <div className="flex gap-2 mt-1 text-xs">
              <span>❤️ {activePet.stats.happiness}</span>
              <span>🍖 {activePet.stats.hunger}</span>
              <span>⚡ {activePet.stats.energy}</span>
            </div>
          </div>
          <button
            onClick={() => navigate('room')}
            className="ml-auto btn-primary text-sm"
          >
            Vào phòng
          </button>
        </div>
      ) : (
        <div className="card text-center py-6 text-gray-400">
          <div className="text-4xl mb-2">🐾</div>
          <p className="text-sm">Chưa có thú cưng</p>
          <button onClick={() => navigate('pet-creation')} className="btn-primary mt-3 text-sm">
            Tạo thú cưng
          </button>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3">
        {[
          { screen: 'shop' as const, emoji: '🛒', label: 'Cửa hàng', desc: 'Mua đồ cho thú cưng' },
          { screen: 'tasks' as const, emoji: '✅', label: 'Nhiệm vụ', desc: `${pendingTasks} chưa hoàn thành` },
          { screen: 'pomodoro' as const, emoji: '🍅', label: 'Pomodoro', desc: 'Tập trung làm việc' },
          { screen: 'walking' as const, emoji: '🚶', label: 'Đi dạo', desc: 'Vận động cùng thú cưng' },
          { screen: 'reminders' as const, emoji: '🔔', label: 'Nhắc nhở', desc: 'Quản lý lịch chăm sóc' },
          { screen: 'room' as const, emoji: '🏠', label: 'Phòng', desc: 'Trang trí phòng ở' },
        ].map((item) => (
          <button
            key={item.screen}
            onClick={() => navigate(item.screen)}
            className="card text-left hover:border-primary-200 hover:shadow transition-all"
          >
            <div className="text-2xl">{item.emoji}</div>
            <div className="mt-1 font-medium text-sm text-gray-800">{item.label}</div>
            <div className="text-xs text-gray-400">{item.desc}</div>
          </button>
        ))}
      </div>
    </div>
  )
}
