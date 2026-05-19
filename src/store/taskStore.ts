import { create } from 'zustand'
import type { Task, TaskCategory, TaskPriority } from '@/types'
import { lsGet, lsSet, LS_KEYS } from '@/utils/localStorage'
import { generateId } from '@/utils/id'
import { now } from '@/utils/date'

interface CreateTaskParams {
  title: string
  description?: string
  category: TaskCategory
  priority: TaskPriority
  dueDate?: string
  userId: string
}

interface TaskStore {
  tasks: Task[]
  createTask: (params: CreateTaskParams) => Task
  completeTask: (taskId: string) => Task | null
  skipTask: (taskId: string) => void
  deleteTask: (taskId: string) => void
}

function loadTasks(): Pick<TaskStore, 'tasks'> {
  return { tasks: lsGet<Task[]>(LS_KEYS.TASKS) ?? [] }
}

export const useTaskStore = create<TaskStore>((set, get) => ({
  ...loadTasks(),

  createTask(params) {
    const task: Task = {
      id: generateId('task'),
      userId: params.userId,
      title: params.title,
      description: params.description,
      category: params.category,
      priority: params.priority,
      status: 'pending',
      dueDate: params.dueDate,
      rewardCoins: params.priority === 'high' ? 25 : params.priority === 'medium' ? 15 : 10,
      rewardExp: params.priority === 'high' ? 40 : params.priority === 'medium' ? 25 : 15,
      createdAt: now(),
      updatedAt: now(),
    }
    const tasks = [...get().tasks, task]
    lsSet(LS_KEYS.TASKS, tasks)
    set({ tasks })
    return task
  },

  completeTask(taskId) {
    let completed: Task | null = null
    const tasks = get().tasks.map((t) => {
      if (t.id !== taskId) return t
      completed = { ...t, status: 'completed', completedAt: now(), updatedAt: now() }
      return completed
    })
    lsSet(LS_KEYS.TASKS, tasks)
    set({ tasks })
    return completed
  },

  skipTask(taskId) {
    const tasks = get().tasks.map((t) =>
      t.id === taskId ? { ...t, status: 'skipped' as const, updatedAt: now() } : t,
    )
    lsSet(LS_KEYS.TASKS, tasks)
    set({ tasks })
  },

  deleteTask(taskId) {
    const tasks = get().tasks.filter((t) => t.id !== taskId)
    lsSet(LS_KEYS.TASKS, tasks)
    set({ tasks })
  },
}))
