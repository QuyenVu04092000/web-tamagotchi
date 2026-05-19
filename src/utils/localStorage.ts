const PREFIX = 'tamagotchi:'

export function lsGet<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    return raw ? (JSON.parse(raw) as T) : null
  } catch {
    return null
  }
}

export function lsSet<T>(key: string, value: T): void {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value))
  } catch {
    console.warn(`Failed to save "${key}" to localStorage`)
  }
}

export function lsRemove(key: string): void {
  localStorage.removeItem(PREFIX + key)
}

export function lsClear(): void {
  const keys = Object.keys(localStorage).filter((k) => k.startsWith(PREFIX))
  keys.forEach((k) => localStorage.removeItem(k))
}

export const LS_KEYS = {
  AUTH: 'auth',
  PETS: 'pets',
  ACTIVE_PET: 'active-pet',
  ROOM: 'room',
  INVENTORY: 'inventory',
  COINS: 'coins',
  TASKS: 'tasks',
  REMINDERS: 'reminders',
} as const
