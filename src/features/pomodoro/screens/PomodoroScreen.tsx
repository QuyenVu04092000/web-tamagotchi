export function PomodoroScreen() {
  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-gray-100 bg-white">
        <h1 className="text-lg font-bold text-gray-800">Pomodoro 🍅</h1>
        <p className="text-xs text-gray-400">Tập trung làm việc, thú cưng sẽ được thưởng!</p>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center gap-6">
        <div className="text-8xl">🍅</div>
        <div>
          <p className="text-2xl font-bold text-gray-700">25:00</p>
          <p className="text-sm text-gray-400 mt-1">Thời gian tập trung</p>
        </div>
        <div className="space-y-2 w-full max-w-xs">
          <button className="btn-primary w-full">Bắt đầu</button>
          <p className="text-xs text-gray-400">[Placeholder] Timer sẽ được implement ở phase sau</p>
        </div>
        <div className="card w-full max-w-xs text-sm text-gray-500 space-y-1">
          <p>✅ Hoàn thành 1 pomodoro: +10 xu</p>
          <p>✅ Hoàn thành 4 pomodoro: +50 xu + thú cưng vui hơn</p>
        </div>
      </div>
    </div>
  )
}
