import type { ID, Timestamps } from './common'

export type ReminderType = 'feed' | 'drink' | 'play' | 'sleep' | 'toilet' | 'medicine' | 'custom'
export type RepeatPattern = 'once' | 'daily' | 'weekdays' | 'weekends' | 'custom'

export interface Reminder extends Timestamps {
  id: ID
  userId: ID
  title: string
  type: ReminderType
  time: string        // HH:MM format
  repeatPattern: RepeatPattern
  repeatDays?: number[] // 0=Sunday, 1=Monday, ...
  isEnabled: boolean
  lastTriggeredAt?: string
}

export interface WalkingSession extends Timestamps {
  id: ID
  userId: ID
  petId: ID
  durationMinutes: number
  steps: number
  distance: number   // km
  status: 'active' | 'paused' | 'completed'
  startedAt: string
  endedAt?: string
  rewardCoins: number
}
