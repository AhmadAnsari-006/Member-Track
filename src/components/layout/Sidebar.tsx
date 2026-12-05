'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Role } from '@prisma/client'
import { getSidebarItemsForRole } from '@/lib/sidebar-config'
import * as Icons from 'lucide-react'
import { SessionUser } from '@/types'

interface SidebarProps {
  user: SessionUser
  isOpen?: boolean
  onClose?: () => void
}

export function Sidebar({ user, isOpen = true, onClose }: SidebarProps) {
  const pathname = usePathname()
  const items = getSidebarItemsForRole(user.role)

  const IconComponent = ({ iconName }: { iconName: string }) => {
    const Icon = (Icons as any)[iconName]
    return Icon ? <Icon className="w-5 h-5" /> : null
  }

  return (
    <>
      {/* Mobile overlay */}
      {onClose && (
        <div
          className={`fixed inset-0 bg-black/50 z-40 lg:hidden ${isOpen ? 'block' : 'hidden'}`}
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-sidebar-gradient border-r border-my_eb_theme-teal-700 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        <div className="flex flex-col h-full py-6">
          {/* Logo area */}
          <div className="px-6 mb-8 flex items-center justify-between">
            <div className="flex items-center gap-3">
              {/* Wolf mascot placeholder */}
              <div className="w-10 h-10 bg-my_eb_theme-navy-900 rounded-full border-2 border-my_eb_theme-gold-500 flex items-center justify-center">
                <svg className="w-6 h-6 text-my_eb_theme-gold-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1 .39-.49 1.03-1.3 1.03-2.3 0-1.4-1.1-2.5-2.5-2.5-.6 0-1.15.2-1.6.5l-1.4-1.4c.45-.3 1-.5 1.6-.5 1.4 0 2.5 1.1 2.5 2.5 0 .6-.2 1.15-.5 1.6l1.4 1.4c-.3.45-.5 1-.5 1.6 0 1.4 1.1 2.5 2.5 2.5.6 0 1.15-.2 1.6-.5l1.4 1.4c-.45.3-1 .5-1.6.5-1.4 0-2.5-1.1-2.5-2.5 0-.6.2-1.15.5-1.6l-1.4-1.4c.3-.45.5-1 .5-1.6 0-1.4 1.1-2.5 2.5-2.5.6 0 1.15-.2 1.6-.5l1.4 1.4c-.3.45-.5 1-.5 1.6z" />
                </svg>
              </div>
              {/* AIESEC logo placeholder */}
              <div className="w-10 h-10 bg-my_eb_theme-navy-900 rounded-full border-2 border-white flex items-center justify-center">
                <span className="text-white text-xs font-bold">AIESEC</span>
              </div>
            </div>
            {onClose && (
              <button
                onClick={onClose}
                className="lg:hidden text-gray-400 hover:text-white"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 space-y-1">
            {items.map((item) => {
              const isActive = pathname === item.path
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  onClick={onClose}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-my_eb_theme-gold-500/20 text-my_eb_theme-gold-500 border border-my_eb_theme-gold-500/50'
                      : 'text-gray-300 hover:bg-my_eb_theme-teal-700/30 hover:text-white'
                  }`}
                >
                  <IconComponent iconName={item.icon} />
                  <span className="font-medium">{item.label}</span>
                </Link>
              )
            })}

            {/* Admin link - only for ADMIN */}
            {user.role === Role.ADMIN && (
              <Link
                href="/admin/users"
                onClick={onClose}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  pathname === '/admin/users'
                    ? 'bg-my_eb_theme-gold-500/20 text-my_eb_theme-gold-500 border border-my_eb_theme-gold-500/50'
                    : 'text-gray-300 hover:bg-my_eb_theme-teal-700/30 hover:text-white'
                }`}
              >
                <Icons.Shield className="w-5 h-5" />
                <span className="font-medium">Admin</span>
              </Link>
            )}
          </nav>
        </div>
      </aside>
    </>
  )
}
