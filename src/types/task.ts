import type { ID, Timestamps } from './common'

export type TaskCategory = 'study' | 'exercise' | 'chores' | 'work' | 'creative' | 'other'
export type TaskStatus = 'pending' | 'in_progress' | 'completed' | 'skipped'
export type TaskPriority = 'low' | 'medium' | 'high'

export interface Task extends Timestamps {
  id: ID
  userId: ID
  title: string
  description?: string
  category: TaskCategory
  priority: TaskPriority
  status: TaskStatus
  dueDate?: string
  completedAt?: string
  rewardCoins: number
  rewardExp: number
}

export interface PomodoroSession extends Timestamps {
  id: ID
  userId: ID
  taskId?: ID
  focusMinutes: number
  breakMinutes: number
  completedCycles: number
  status: 'active' | 'paused' | 'completed'
  startedAt: string
  endedAt?: string
}
