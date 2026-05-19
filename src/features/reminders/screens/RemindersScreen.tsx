import { useState } from 'react'
import type { Reminder } from '@/types'
import defaultReminders from '@/data/reminders.json'

export function RemindersScreen() {
  const [reminders, setReminders] = useState<Reminder[]>(
    defaultReminders.defaultReminders.map((r) => ({
      ...r,
      userId: 'mock',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      repeatPattern: r.repeatPattern as Reminder['repeatPattern'],
      type: r.type as Reminder['type'],
    })),
  )

  function toggle(id: string) {
    setReminders((prev) =>
      prev.map((r) => (r.id === id ? { ...r, isEnabled: !r.isEnabled } : r)),
    )
  }

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-gray-100 bg-white">
        <h1 className="text-lg font-bold text-gray-800">Nhắc nhở 🔔</h1>
        <p className="text-xs text-gray-400">Thiết lập lịch chăm sóc thú cưng</p>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {reminders.map((r) => (
          <div key={r.id} className="card flex items-center gap-3">
            <div className="text-2xl">
              {r.type === 'feed' ? '🍖' : r.type === 'drink' ? '💧' : r.type === 'sleep' ? '😴' : '🔔'}
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-800">{r.title}</p>
              <p className="text-xs text-gray-400">{r.time} · {r.repeatPattern === 'daily' ? 'Hàng ngày' : 'Một lần'}</p>
            </div>
            <button
              onClick={() => toggle(r.id)}
              className={`w-11 h-6 rounded-full transition-colors relative ${r.isEnabled ? 'bg-primary-500' : 'bg-gray-200'}`}
            >
              <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${r.isEnabled ? 'translate-x-5' : 'translate-x-0.5'}`} />
            </button>
          </div>
        ))}
        <p className="text-center text-xs text-gray-400 pt-4">
          [Placeholder] Push notification sẽ được implement ở phase sau
        </p>
      </div>
    </div>
  )
}
