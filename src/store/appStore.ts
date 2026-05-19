import { create } from 'zustand'
import type { Screen } from '@/types'

interface AppStore {
  activeScreen: Screen
  previousScreen: Screen | null
  navigate: (screen: Screen) => void
  goBack: () => void
}

export const useAppStore = create<AppStore>((set, get) => ({
  activeScreen: 'login',
  previousScreen: null,

  navigate(screen) {
    set({ previousScreen: get().activeScreen, activeScreen: screen })
  },

  goBack() {
    const prev = get().previousScreen
    if (prev) set({ activeScreen: prev, previousScreen: null })
  },
}))
