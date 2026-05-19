export type ID = string

export interface Timestamps {
  createdAt: string
  updatedAt: string
}

export type Screen =
  | 'login'
  | 'welcome'
  | 'pet-creation'
  | 'dashboard'
  | 'room'
  | 'shop'
  | 'tasks'
  | 'pomodoro'
  | 'walking'
  | 'reminders'

export interface NavItem {
  screen: Screen
  label: string
  icon: string
}
