import { create } from 'zustand'
import type { Pet, PetStats, PetCategory, PetSize, PetPersonality } from '@/types'
import { lsGet, lsSet, LS_KEYS } from '@/utils/localStorage'
import { generateId } from '@/utils/id'
import { now, minutesSince, clamp } from '@/utils/date'

interface CreatePetParams {
  name: string
  variantId: string
  category: PetCategory
  size: PetSize
  personality: PetPersonality
  ownerId: string
}

interface PetStore {
  pets: Pet[]
  activePet: Pet | null
  createPet: (params: CreatePetParams) => Pet
  selectPet: (petId: string) => void
  updateStats: (petId: string, updates: Partial<PetStats>) => void
  decayStats: (petId: string) => void
}

const DEFAULT_STATS: PetStats = {
  hunger: 80,
  thirst: 80,
  bladder: 20,
  hygiene: 90,
  happiness: 70,
  energy: 80,
  lastUpdated: now(),
}

function loadPets(): Pick<PetStore, 'pets' | 'activePet'> {
  const pets = lsGet<Pet[]>(LS_KEYS.PETS) ?? []
  const activePetId = lsGet<string>(LS_KEYS.ACTIVE_PET)
  const activePet = pets.find((p) => p.id === activePetId) ?? pets[0] ?? null
  return { pets, activePet }
}

function savePets(pets: Pet[], activePet: Pet | null) {
  lsSet(LS_KEYS.PETS, pets)
  if (activePet) lsSet(LS_KEYS.ACTIVE_PET, activePet.id)
}

export const usePetStore = create<PetStore>((set, get) => ({
  ...loadPets(),

  createPet(params) {
    const pet: Pet = {
      id: generateId('pet'),
      ownerId: params.ownerId,
      name: params.name,
      variantId: params.variantId,
      category: params.category,
      size: params.size,
      personality: params.personality,
      stats: { ...DEFAULT_STATS, lastUpdated: now() },
      age: 0,
      level: 1,
      experience: 0,
      isActive: true,
      createdAt: now(),
      updatedAt: now(),
    }
    const pets = [...get().pets, pet]
    savePets(pets, pet)
    set({ pets, activePet: pet })
    return pet
  },

  selectPet(petId) {
    const pet = get().pets.find((p) => p.id === petId)
    if (pet) {
      lsSet(LS_KEYS.ACTIVE_PET, petId)
      set({ activePet: pet })
    }
  },

  updateStats(petId, updates) {
    const pets = get().pets.map((p) => {
      if (p.id !== petId) return p
      const newStats: PetStats = {
        ...p.stats,
        ...Object.fromEntries(
          Object.entries(updates).map(([k, v]) => [
            k,
            k === 'lastUpdated' ? v : clamp(v as number, 0, 100),
          ]),
        ),
        lastUpdated: now(),
      }
      return { ...p, stats: newStats, updatedAt: now() }
    })
    const activePet = pets.find((p) => p.id === get().activePet?.id) ?? null
    savePets(pets, activePet)
    set({ pets, activePet })
  },

  // Placeholder: decay stats based on time elapsed — full logic to be implemented later
  decayStats(petId) {
    const pet = get().pets.find((p) => p.id === petId)
    if (!pet) return
    const elapsed = minutesSince(pet.stats.lastUpdated)
    if (elapsed < 1) return
    const decayAmount = Math.floor(elapsed * 0.5)
    get().updateStats(petId, {
      hunger: pet.stats.hunger - decayAmount,
      thirst: pet.stats.thirst - decayAmount,
      bladder: clamp(pet.stats.bladder + decayAmount * 0.3, 0, 100),
    })
  },
}))
