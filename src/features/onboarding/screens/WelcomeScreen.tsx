import { useAuthStore } from '@/features/auth/store/authStore'
import { useAppStore } from '@/store/appStore'

export function WelcomeScreen() {
  const user = useAuthStore((s) => s.currentUser)
  const navigate = useAppStore((s) => s.navigate)

  return (
    <div className="screen-container bg-gradient-to-b from-primary-50 to-white">
      <div className="card w-full max-w-sm text-center space-y-6">
        <div className="text-5xl">🎉</div>
        <div>
          <h1 className="text-2xl font-bold text-primary-700">
            Chào mừng, {user?.displayName}!
          </h1>
          <p className="text-gray-500 text-sm mt-2">
            Hãy bắt đầu bằng cách tạo thú cưng đầu tiên của bạn
          </p>
        </div>

        <div className="bg-primary-50 rounded-xl p-4 text-left space-y-2 text-sm text-gray-600">
          <p className="font-medium text-primary-700">Bạn có thể làm gì?</p>
          <ul className="space-y-1">
            <li>🐾 Nuôi và chăm sóc thú cưng ảo</li>
            <li>✅ Hoàn thành nhiệm vụ để kiếm xu</li>
            <li>🛒 Mua thức ăn và đồ chơi</li>
            <li>🏠 Trang trí phòng cho thú cưng</li>
            <li>🍅 Dùng Pomodoro để tập trung</li>
          </ul>
        </div>

        <button
          className="btn-primary w-full"
          onClick={() => navigate('pet-creation')}
        >
          Tạo thú cưng đầu tiên →
        </button>
      </div>
    </div>
  )
}
