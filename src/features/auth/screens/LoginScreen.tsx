import { useState } from 'react'
import { useAuthStore } from '@/features/auth/store/authStore'
import { useAppStore } from '@/store/appStore'

export function LoginScreen() {
  const [username, setUsername] = useState('')
  const [displayName, setDisplayName] = useState('')
  const login = useAuthStore((s) => s.login)
  const navigate = useAppStore((s) => s.navigate)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!username.trim() || !displayName.trim()) return
    login(username.trim(), displayName.trim())
    navigate('welcome')
  }

  return (
    <div className="screen-container bg-gradient-to-b from-primary-100 to-primary-50">
      <div className="card w-full max-w-sm text-center space-y-6">
        <div>
          <div className="text-6xl mb-3">🐾</div>
          <h1 className="text-2xl font-bold text-primary-700">Thú Cưng Ảo</h1>
          <p className="text-gray-500 text-sm mt-1">Nuôi thú cưng, hoàn thành nhiệm vụ!</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tên đăng nhập
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="vd: nguyen_van_a"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tên hiển thị
            </label>
            <input
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="vd: Nguyễn Văn A"
              className="w-full border border-gray-200 rounded-lg px-3 py2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300"
            />
          </div>
          <button
            type="submit"
            disabled={!username.trim() || !displayName.trim()}
            className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Bắt đầu chơi
          </button>
        </form>
      </div>
    </div>
  )
}
