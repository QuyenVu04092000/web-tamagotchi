import { usePetStore } from '@/store/petStore'
import { useRoomStore } from '@/store/roomStore'
import { STAT_CONFIGS } from '@/types/stats'

export function RoomScreen() {
  const activePet = usePetStore((s) => s.activePet)
  const selectedRoom = useRoomStore((s) => s.selectedRoom)
  const roomLayout = useRoomStore((s) => s.roomLayout)

  if (!activePet) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center text-gray-400">
        <div className="text-4xl mb-2">🐾</div>
        <p>Chưa có thú cưng nào.</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 bg-white border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-bold text-gray-800">{activePet.name}</h2>
            <p className="text-xs text-gray-400">{selectedRoom?.name}</p>
          </div>
          <div className="text-right">
            <span className="text-xs text-gray-400">Cấp {activePet.level}</span>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-1.5">
          {STAT_CONFIGS.map((cfg) => {
            const val = activePet.stats[cfg.key]
            return (
              <div key={cfg.key} className="flex flex-col gap-0.5">
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <span>{cfg.emoji}</span>
                  <span>{cfg.label}</span>
                  <span className="ml-auto text-gray-400">{val}</span>
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${cfg.color}`}
                    style={{ width: `${val}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="flex-1 relative overflow-hidden bg-amber-50">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center space-y-2">
            <div className="text-8xl">
              {activePet.category === 'dog' ? '🐶' :
               activePet.category === 'cat' ? '🐱' :
               activePet.category === 'hamster' ? '🐹' : '🐾'}
            </div>
            <p className="text-sm text-gray-400">{activePet.name}</p>
          </div>
        </div>

        {roomLayout?.furniture.map((item) => (
          <div
            key={item.id}
            className="absolute text-2xl cursor-pointer hover:scale-110 transition-transform"
            style={{ left: `${item.position.x}%`, top: `${item.position.y}%`, zIndex: item.zIndex }}
            title={item.name}
          >
            {item.emoji}
          </div>
        ))}
      </div>

      <div className="p-3 bg-white border-t border-gray-100">
        <p className="text-center text-xs text-gray-400">
          [Placeholder] Tương tác sẽ được thêm ở phase sau
        </p>
      </div>
    </div>
  )
}
