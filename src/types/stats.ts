export type StatKey = 'hunger' | 'thirst' | 'bladder' | 'hygiene' | 'happiness' | 'energy'

export interface StatConfig {
  key: StatKey
  label: string
  emoji: string
  color: string
  invertDisplay: boolean // if true, low value = bad (hunger=0 is starving)
}

export const STAT_CONFIGS: StatConfig[] = [
  { key: 'hunger', label: 'Đói', emoji: '🍖', color: 'bg-orange-400', invertDisplay: true },
  { key: 'thirst', label: 'Khát', emoji: '💧', color: 'bg-blue-400', invertDisplay: true },
  { key: 'bladder', label: 'Bàng quang', emoji: '🚽', color: 'bg-yellow-400', invertDisplay: false },
  { key: 'hygiene', label: 'Vệ sinh', emoji: '🛁', color: 'bg-teal-400', invertDisplay: true },
  { key: 'happiness', label: 'Vui', emoji: '😊', color: 'bg-pink-400', invertDisplay: true },
  { key: 'energy', label: 'Năng lượng', emoji: '⚡', color: 'bg-purple-400', invertDisplay: true },
]
