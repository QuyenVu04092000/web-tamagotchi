import type { ReactNode } from 'react'
import { BottomNav } from './BottomNav'

interface AppShellProps {
  children: ReactNode
  showNav?: boolean
}

export function AppShell({ children, showNav = true }: AppShellProps) {
  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-white shadow-lg">
      <main className="flex-1 overflow-hidden flex flex-col">
        {children}
      </main>
      {showNav && <BottomNav />}
    </div>
  )
}
