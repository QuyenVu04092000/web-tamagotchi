export function WalkingScreen() {
  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-gray-100 bg-white">
        <h1 className="text-lg font-bold text-gray-800">Đi dạo 🚶</h1>
        <p className="text-xs text-gray-400">Vận động cùng thú cưng để tăng sức khỏe</p>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center gap-6">
        <div className="text-8xl">🐾</div>
        <div>
          <p className="text-lg font-bold text-gray-700">Sẵn sàng đi dạo?</p>
          <p className="text-sm text-gray-400 mt-1">Bật GPS và bắt đầu đi bộ</p>
        </div>
        <div className="grid grid-cols-3 gap-3 w-full max-w-xs text-center">
          {[
            { emoji: '🚶', label: 'Bước', value: '0' },
            { emoji: '📏', label: 'Km', value: '0.0' },
            { emoji: '⏱️', label: 'Phút', value: '0' },
          ].map((s) => (
            <div key={s.label} className="card">
              <div className="text-xl">{s.emoji}</div>
              <div className="text-lg font-bold text-gray-700">{s.value}</div>
              <div className="text-xs text-gray-400">{s.label}</div>
            </div>
          ))}
        </div>
        <button className="btn-primary w-full max-w-xs">Bắt đầu đi dạo</button>
        <p className="text-xs text-gray-400">[Placeholder] Tích hợp bước chân sẽ được implement ở phase sau</p>
      </div>
    </div>
  )
}
