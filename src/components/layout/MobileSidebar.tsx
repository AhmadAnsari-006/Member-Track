'use client'

import { useState } from 'react'
import { Menu } from 'lucide-react'
import { Sidebar } from './Sidebar'
import { SessionUser } from '@/types'

interface MobileSidebarProps {
  user: SessionUser
}

export function MobileSidebar({ user }: MobileSidebarProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="lg:hidden p-2 text-gray-300 hover:text-white"
      >
        <Menu className="w-6 h-6" />
      </button>

      <Sidebar user={user} isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  )
}
