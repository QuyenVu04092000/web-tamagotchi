import { useState } from 'react'
import type { TaskCategory, TaskPriority } from '@/types'
import { useTaskStore } from '@/store/taskStore'
import { useShopStore } from '@/store/shopStore'
import { useAuthStore } from '@/features/auth/store/authStore'

export function TasksScreen() {
  const [showForm, setShowForm] = useState(false)
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState<TaskCategory>('other')
  const [priority, setPriority] = useState<TaskPriority>('medium')

  const tasks = useTaskStore((s) => s.tasks)
  const createTask = useTaskStore((s) => s.createTask)
  const completeTask = useTaskStore((s) => s.completeTask)
  const user = useAuthStore((s) => s.currentUser)
  const addCoins = useShopStore((s) => s.addCoins)

  const pendingTasks = tasks.filter((t) => t.status === 'pending')
  const completedTasks = tasks.filter((t) => t.status === 'completed')

  function handleCreate() {
    if (!title.trim() || !user) return
    createTask({ title: title.trim(), category, priority, userId: user.id })
    setTitle('')
    setShowForm(false)
  }

  function handleComplete(taskId: string) {
    const done = completeTask(taskId)
    if (done) addCoins(done.rewardCoins)
  }

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-gray-100 bg-white flex items-center justify-between">
        <h1 className="text-lg font-bold text-gray-800">Nhiệm vụ</h1>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary text-sm">
          {showForm ? 'Hủy' : '+ Thêm'}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {showForm && (
          <div className="card space-y-3">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Tên nhiệm vụ..."
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300"
            />
            <div className="flex gap-2">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as TaskCategory)}
                className="flex-1 border border-gray-200 rounded-lg px-2 py-1.5 text-sm focus:outline-none"
              >
                <option value="study">Học tập</option>
                <option value="exercise">Vận động</option>
                <option value="chores">Dọn dẹp</option>
                <option value="work">Công việc</option>
                <option value="creative">Sáng tạo</option>
                <option value="other">Khác</option>
              </select>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as TaskPriority)}
                className="flex-1 border border-gray-200 rounded-lg px-2 py-1.5 text-sm focus:outline-none"
              >
                <option value="low">Thấp</option>
                <option value="medium">Trung bình</option>
                <option value="high">Cao</option>
              </select>
            </div>
            <button onClick={handleCreate} disabled={!title.trim()} className="btn-primary w-full text-sm disabled:opacity-40">
              Thêm nhiệm vụ
            </button>
          </div>
        )}

        {pendingTasks.length > 0 && (
          <div>
            <p className="text-xs font-medium text-gray-500 mb-2">Chưa hoàn thành ({pendingTasks.length})</p>
            <div className="space-y-2">
              {pendingTasks.map((task) => (
                <div key={task.id} className="card flex items-center gap-3">
                  <button
                    onClick={() => handleComplete(task.id)}
                    className="w-5 h-5 rounded-full border-2 border-gray-300 hover:border-primary-500 flex-shrink-0 transition-colors"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 truncate">{task.title}</p>
                    <p className="text-xs text-gray-400">🪙 +{task.rewardCoins} xu khi hoàn thành</p>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${task.priority === 'high' ? 'bg-red-100 text-red-600' : task.priority === 'medium' ? 'bg-yellow-100 text-yellow-600' : 'bg-gray-100 text-gray-500'}`}>
                    {task.priority === 'high' ? 'Cao' : task.priority === 'medium' ? 'TB' : 'Thấp'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {completedTasks.length > 0 && (
          <div>
            <p className="text-xs font-medium text-gray-500 mb-2">Đã hoàn thành ({completedTasks.length})</p>
            <div className="space-y-2">
              {completedTasks.map((task) => (
                <div key={task.id} className="card flex items-center gap-3 opacity-50">
                  <div className="w-5 h-5 rounded-full bg-green-500 flex-shrink-0 flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <p className="text-sm text-gray-500 line-through truncate">{task.title}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {tasks.length === 0 && (
          <div className="text-center py-12 text-gray-400">
            <div className="text-4xl mb-2">✅</div>
            <p className="text-sm">Chưa có nhiệm vụ nào</p>
            <p className="text-xs mt-1">Thêm nhiệm vụ để kiếm xu!</p>
          </div>
        )}
      </div>
    </div>
  )
}
