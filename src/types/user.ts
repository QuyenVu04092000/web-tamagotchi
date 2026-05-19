import type { ID, Timestamps } from './common'

export interface User extends Timestamps {
  id: ID
  username: string
  displayName: string
  avatarUrl?: string
  coins: number
  isNewUser: boolean
}

export interface AuthState {
  currentUser: User | null
  isLoggedIn: boolean
}
