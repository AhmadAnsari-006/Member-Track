'use client'

import { useState } from 'react'
import { Header } from './Header'
import { Sidebar } from './Sidebar'
import { SessionUser } from '@/types'

/**
 * The one persistent shell for every authenticated route.
 *
 * Rendered by src/app/(app)/layout.tsx, so the sticky header (with the
 * Chronicles home button on the left) and the sidebar stay on screen while
 * navigating between /home, /stats, /target, /time-zone, /department,
 * /calendar, /resource, /history and /admin/users. Only `children` changes.
 * On mobile the sidebar becomes a drawer opened from the header menu button.
 */
export function AppShell({
  user,
  children,
}: {
  user: SessionUser
  children: React.ReactNode
}) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  return (
    <div className="app-bg flex min-h-screen flex-col">
      <Header user={user} onMenuClick={() => setMobileNavOpen(true)} />
      <div className="flex flex-1 items-stretch">
        <Sidebar
          user={user}
          isOpen={mobileNavOpen}
          onClose={() => setMobileNavOpen(false)}
        />
        <main className="min-w-0 flex-1 p-4 md:p-6 xl:p-8">{children}</main>
      </div>
    </div>
  )
}
