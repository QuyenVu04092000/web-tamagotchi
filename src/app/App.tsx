import { useEffect } from 'react'
import { useAuthStore } from '@/features/auth/store/authStore'
import { useAppStore } from '@/store/appStore'
import { AppShell } from '@/components/layout/AppShell'
import { LoginScreen } from '@/features/auth/screens/LoginScreen'
import { WelcomeScreen } from '@/features/onboarding/screens/WelcomeScreen'
import { PetCreationScreen } from '@/features/pet-creation/screens/PetCreationScreen'
import { DashboardScreen } from '@/features/room/screens/DashboardScreen'
import { RoomScreen } from '@/features/room/screens/RoomScreen'
import { ShopScreen } from '@/features/shop/screens/ShopScreen'
import { TasksScreen } from '@/features/tasks/screens/TasksScreen'
import { PomodoroScreen } from '@/features/pomodoro/screens/PomodoroScreen'
import { WalkingScreen } from '@/features/walking/screens/WalkingScreen'
import { RemindersScreen } from '@/features/reminders/screens/RemindersScreen'

const FULLSCREEN_SCREENS = new Set(['login', 'welcome', 'pet-creation'])

function ScreenRouter() {
  const screen = useAppStore((s) => s.activeScreen)

  switch (screen) {
    case 'login': return <LoginScreen />
    case 'welcome': return <WelcomeScreen />
    case 'pet-creation': return <PetCreationScreen />
    case 'dashboard': return <DashboardScreen />
    case 'room': return <RoomScreen />
    case 'shop': return <ShopScreen />
    case 'tasks': return <TasksScreen />
    case 'pomodoro': return <PomodoroScreen />
    case 'walking': return <WalkingScreen />
    case 'reminders': return <RemindersScreen />
    default: return <DashboardScreen />
  }
}

export default function App() {
  const isLoggedIn = useAuthStore((s) => s.isLoggedIn)
  const activeScreen = useAppStore((s) => s.activeScreen)
  const navigate = useAppStore((s) => s.navigate)

  useEffect(() => {
    if (!isLoggedIn && activeScreen !== 'login') {
      navigate('login')
    }
  }, [isLoggedIn, activeScreen, navigate])

  const showNav = isLoggedIn && !FULLSCREEN_SCREENS.has(activeScreen)

  return (
    <AppShell showNav={showNav}>
      <ScreenRouter />
    </AppShell>
  )
}
