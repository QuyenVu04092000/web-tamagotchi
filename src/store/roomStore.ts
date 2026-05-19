import { create } from 'zustand'
import type { Room, RoomLayout, FurnitureItem } from '@/types'
import { lsGet, lsSet, LS_KEYS } from '@/utils/localStorage'
import roomsData from '@/data/rooms.json'

interface RoomStore {
  rooms: Room[]
  selectedRoom: Room | null
  roomLayout: RoomLayout | null
  selectRoom: (roomId: string) => void
  updateFurniturePosition: (furnitureId: string, position: { x: number; y: number }) => void
  addFurniture: (item: FurnitureItem) => void
}

function loadRooms(): Pick<RoomStore, 'rooms' | 'selectedRoom' | 'roomLayout'> {
  const saved = lsGet<{ rooms: Room[]; selectedRoomId: string }>(LS_KEYS.ROOM)
  if (saved) {
    const room = saved.rooms.find((r) => r.id === saved.selectedRoomId) ?? saved.rooms[0] ?? null
    return {
      rooms: saved.rooms,
      selectedRoom: room,
      roomLayout: room?.defaultLayout ?? null,
    }
  }
  const rooms = roomsData.rooms as Room[]
  const first = rooms[0] ?? null
  return { rooms, selectedRoom: first, roomLayout: first?.defaultLayout ?? null }
}

function saveRooms(rooms: Room[], selectedRoom: Room | null) {
  lsSet(LS_KEYS.ROOM, { rooms, selectedRoomId: selectedRoom?.id ?? null })
}

export const useRoomStore = create<RoomStore>((set, get) => ({
  ...loadRooms(),

  selectRoom(roomId) {
    const room = get().rooms.find((r) => r.id === roomId)
    if (room) {
      saveRooms(get().rooms, room)
      set({ selectedRoom: room, roomLayout: room.defaultLayout })
    }
  },

  updateFurniturePosition(furnitureId, position) {
    const layout = get().roomLayout
    if (!layout) return
    const furniture = layout.furniture.map((f) =>
      f.id === furnitureId ? { ...f, position } : f,
    )
    const newLayout = { ...layout, furniture }
    const rooms = get().rooms.map((r) =>
      r.id === get().selectedRoom?.id ? { ...r, defaultLayout: newLayout } : r,
    )
    saveRooms(rooms, get().selectedRoom)
    set({ roomLayout: newLayout, rooms })
  },

  addFurniture(item) {
    const layout = get().roomLayout
    if (!layout) return
    const newLayout = { ...layout, furniture: [...layout.furniture, item] }
    const rooms = get().rooms.map((r) =>
      r.id === get().selectedRoom?.id ? { ...r, defaultLayout: newLayout } : r,
    )
    saveRooms(rooms, get().selectedRoom)
    set({ roomLayout: newLayout, rooms })
  },
}))
