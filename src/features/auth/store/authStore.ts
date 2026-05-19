import { create } from 'zustand'
import type { User } from '@/types'
import { lsGet, lsSet, lsRemove, LS_KEYS } from '@/utils/localStorage'
import { generateId } from '@/utils/id'
import { now } from '@/utils/date'

interface AuthStore {
  currentUser: User | null
  isLoggedIn: boolean
  login: (username: string, displayName: string) => void
  logout: () => void
  markUserOnboarded: () => void
}

function loadPersistedAuth(): Pick<AuthStore, 'currentUser' | 'isLoggedIn'> {
  const user = lsGet<User>(LS_KEYS.AUTH)
  return { currentUser: user, isLoggedIn: !!user }
}

export const useAuthStore = create<AuthStore>((set, get) => ({
  ...loadPersistedAuth(),

  login(username, displayName) {
    const existing = lsGet<User>(LS_KEYS.AUTH)
    const user: User = existing ?? {
      id: generateId('user'),
      username,
      displayName,
      coins: 100,
      isNewUser: true,
      createdAt: now(),
      updatedAt: now(),
    }
    lsSet(LS_KEYS.AUTH, user)
    set({ currentUser: user, isLoggedIn: true })
  },

  logout() {
    lsRemove(LS_KEYS.AUTH)
    set({ currentUser: null, isLoggedIn: false })
  },

  markUserOnboarded() {
    const { currentUser } = get()
    if (!currentUser) return
    const updated: User = { ...currentUser, isNewUser: false, updatedAt: now() }
    lsSet(LS_KEYS.AUTH, updated)
    set({ currentUser: updated })
  },
}))
