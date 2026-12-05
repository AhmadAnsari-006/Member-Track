'use client'

import { SessionUser } from '@/types'
import { destroySession } from '@/lib/auth'
import { useRouter } from 'next/navigation'

interface HeaderProps {
  user: SessionUser
}

export function Header({ user }: HeaderProps) {
  const router = useRouter()

  const handleLogout = async () => {
    await destroySession()
    router.push('/login')
  }

  return (
    <header className="bg-my_eb_theme-navy-800 border-b border-my_eb_theme-teal-700 px-6 py-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white text-center flex-1 border-b-2 border-my_eb_theme-gold-500 pb-1 inline-block">
          Chronicles: Infinity
        </h1>
        <div className="flex items-center gap-4 ml-8">
          <div className="text-right">
            <p className="text-white font-medium">{user.name}</p>
            <p className="text-sm text-my_eb_theme-gold-500">{user.role}</p>
          </div>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-my_eb_theme-teal-700 text-white rounded hover:bg-my_eb_theme-teal-600 transition-colors text-sm"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  )
}
