import { useState } from 'react'
import type { PetCategory, PetPersonality } from '@/types'
import { usePetStore } from '@/store/petStore'
import { useAuthStore } from '@/features/auth/store/authStore'
import { useAppStore } from '@/store/appStore'
import petsData from '@/data/pets.json'

type Step = 'category' | 'variant' | 'name' | 'personality'

export function PetCreationScreen() {
  const [step, setStep] = useState<Step>('category')
  const [selectedCategory, setSelectedCategory] = useState<PetCategory | null>(null)
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(null)
  const [petName, setPetName] = useState('')
  const [selectedPersonality, setSelectedPersonality] = useState<PetPersonality | null>(null)

  const createPet = usePetStore((s) => s.createPet)
  const user = useAuthStore((s) => s.currentUser)
  const markOnboarded = useAuthStore((s) => s.markUserOnboarded)
  const navigate = useAppStore((s) => s.navigate)

  const categories = petsData.categories
  const variants = petsData.variants.filter((v) => v.categoryId === selectedCategory)
  const personalities = petsData.personalities

  function handleCreate() {
    if (!user || !selectedCategory || !selectedVariantId || !petName.trim() || !selectedPersonality) return
    createPet({
      name: petName.trim(),
      variantId: selectedVariantId,
      category: selectedCategory,
      size: 'medium',
      personality: selectedPersonality,
      ownerId: user.id,
    })
    markOnboarded()
    navigate('room')
  }

  return (
    <div className="screen-container bg-gradient-to-b from-primary-50 to-white">
      <div className="card w-full max-w-sm space-y-5">
        <div className="text-center">
          <h1 className="text-xl font-bold text-primary-700">Tạo Thú Cưng</h1>
          <div className="flex gap-1 justify-center mt-2">
            {(['category', 'variant', 'name', 'personality'] as Step[]).map((s, i) => (
              <div
                key={s}
                className={`h-1.5 w-8 rounded-full ${step === s || ['category', 'variant', 'name', 'personality'].indexOf(step) > i ? 'bg-primary-500' : 'bg-gray-200'}`}
              />
            ))}
          </div>
        </div>

        {step === 'category' && (
          <div className="space-y-3">
            <p className="text-sm font-medium text-gray-700">Chọn loại thú cưng</p>
            <div className="grid grid-cols-2 gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => { setSelectedCategory(cat.id as PetCategory); setStep('variant') }}
                  className="p-3 rounded-xl border-2 border-gray-100 hover:border-primary-300 text-center transition-colors"
                >
                  <div className="text-3xl">{cat.emoji}</div>
                  <div className="text-sm font-medium mt-1">{cat.label}</div>
                  <div className="text-xs text-gray-400">{cat.description}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 'variant' && (
          <div className="space-y-3">
            <p className="text-sm font-medium text-gray-700">Chọn giống</p>
            <div className="space-y-2">
              {variants.map((v) => (
                <button
                  key={v.id}
                  onClick={() => { setSelectedVariantId(v.id); setStep('name') }}
                  className="w-full p-3 rounded-xl border-2 border-gray-100 hover:border-primary-300 flex items-center gap-3 transition-colors"
                >
                  <span className="text-3xl">{v.emoji}</span>
                  <div className="text-left">
                    <div className="font-medium text-sm">{v.name}</div>
                    <div className="text-xs text-gray-400">{v.description}</div>
                  </div>
                </button>
              ))}
            </div>
            <button onClick={() => setStep('category')} className="btn-secondary w-full text-sm">
              ← Quay lại
            </button>
          </div>
        )}

        {step === 'name' && (
          <div className="space-y-3">
            <p className="text-sm font-medium text-gray-700">Đặt tên cho thú cưng</p>
            <input
              type="text"
              value={petName}
              onChange={(e) => setPetName(e.target.value)}
              placeholder="vd: Mochi, Bông, Lucky..."
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300"
              maxLength={20}
            />
            <button
              onClick={() => setStep('personality')}
              disabled={!petName.trim()}
              className="btn-primary w-full disabled:opacity-40"
            >
              Tiếp theo →
            </button>
            <button onClick={() => setStep('variant')} className="btn-secondary w-full text-sm">
              ← Quay lại
            </button>
          </div>
        )}

        {step === 'personality' && (
          <div className="space-y-3">
            <p className="text-sm font-medium text-gray-700">Tính cách của {petName}</p>
            <div className="grid grid-cols-2 gap-2">
              {personalities.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedPersonality(p.id as PetPersonality)}
                  className={`p-2 rounded-xl border-2 text-center transition-colors ${selectedPersonality === p.id ? 'border-primary-500 bg-primary-50' : 'border-gray-100 hover:border-primary-200'}`}
                >
                  <div className="text-xl">{p.emoji}</div>
                  <div className="text-xs font-medium mt-0.5">{p.label}</div>
                </button>
              ))}
            </div>
            <button
              onClick={handleCreate}
              disabled={!selectedPersonality}
              className="btn-primary w-full disabled:opacity-40"
            >
              Tạo thú cưng!
            </button>
            <button onClick={() => setStep('name')} className="btn-secondary w-full text-sm">
              ← Quay lại
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
