'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Role } from '@prisma/client'
import { getSidebarItemsForRole } from '@/lib/sidebar-config'
import * as Icons from 'lucide-react'
import { LogOut, UserCheck, X } from 'lucide-react'
import { SessionUser } from '@/types'
import { logoutAction } from '@/app/logout/actions'
import { BRAND } from '@/lib/branding'

interface SidebarProps {
  user: SessionUser
  isOpen?: boolean
  onClose?: () => void
}

export function Sidebar({ user, isOpen = true, onClose }: SidebarProps) {
  const pathname = usePathname()
  const items = getSidebarItemsForRole(user.role)
  const hasAdmin = user.role === Role.ADMIN
  const canVerify = hasAdmin || user.role === Role.HEAD

  const IconComponent = ({ iconName }: { iconName: string }) => {
    const Icon = (Icons as any)[iconName]
    return Icon ? <Icon className="h-5 w-5 shrink-0" /> : null
  }

  const linkClass = (active: boolean) =>
    `skeuo-nav-link nav-item-enter ${active ? 'skeuo-nav-link-active' : ''}`

  const handleLogout = async () => {
    await logoutAction()
  }

  // Stagger order: nav items, then Verify Users, then Admin, then Logout.
  let sequence = items.length
  const verifyDelay = sequence++ * 70
  const adminDelay = hasAdmin ? sequence++ * 70 : 0
  const logoutDelay = sequence * 70

  return (
    <>
      {/* Mobile overlay (drawer mode only) */}
      {onClose && (
        <div
          className={`fixed inset-0 z-40 bg-black/60 lg:hidden ${isOpen ? 'block' : 'hidden'}`}
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`skeuo-sidebar fixed inset-y-0 left-0 z-50 w-64 shrink-0 transform transition-transform duration-300 ease-in-out lg:static lg:z-auto lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-label="Primary"
      >
        <div className="flex h-full flex-col overflow-y-auto py-6">
          {onClose && (
            <div className="flex justify-end px-4 pb-3 lg:hidden">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="skeuo-btn skeuo-btn-quiet px-2 py-1.5"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          )}

          {/*
            Navigation + Logout. The key changes when the drawer opens/closes
            and on every route change, which remounts the list and replays the
            staggered expanding animation — each tab expands in one after
            another (Home first, Logout last).
          */}
          <div
            key={`${onClose ? (isOpen ? 'open' : 'closed') : 'static'}-${pathname}`}
            className="flex flex-1 flex-col"
          >
            <nav className="space-y-2 px-4">
              {items.map((item, index) => {
                const isActive = pathname === item.path
                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    onClick={onClose}
                    aria-current={isActive ? 'page' : undefined}
                    className={linkClass(isActive)}
                    style={{ animationDelay: `${index * 70}ms` }}
                  >
                    <IconComponent iconName={item.icon} />
                    <span className="font-medium">{item.label}</span>
                  </Link>
                )
              })}

              {/* Verify Users - ADMIN and HEAD only (approve pending signups) */}
              {canVerify && (
                <Link
                  href="/verify-users"
                  onClick={onClose}
                  aria-current={pathname === '/verify-users' ? 'page' : undefined}
                  className={linkClass(pathname === '/verify-users')}
                  style={{ animationDelay: `${verifyDelay}ms` }}
                >
                  <UserCheck className="h-5 w-5 shrink-0" />
                  <span className="font-medium">Verify Users</span>
                </Link>
              )}

              {/* Admin link - only for ADMIN */}
              {hasAdmin && (
                <Link
                  href="/admin/users"
                  onClick={onClose}
                  aria-current={pathname === '/admin/users' ? 'page' : undefined}
                  className={linkClass(pathname === '/admin/users')}
                  style={{ animationDelay: `${adminDelay}ms` }}
                >
                  <Icons.Shield className="h-5 w-5 shrink-0" />
                  <span className="font-medium">Admin</span>
                </Link>
              )}
            </nav>

            {/* Last item in the side navigation: Logout */}
            <div className="mt-auto px-4 pt-6">
              <button
                type="button"
                onClick={handleLogout}
                className="skeuo-btn skeuo-btn-quiet nav-item-enter flex w-full items-center gap-3 px-4 py-3"
                style={{ animationDelay: `${logoutDelay}ms` }}
              >
                <LogOut className="h-5 w-5 shrink-0" />
                <span className="font-medium">Logout</span>
              </button>
              <p className="px-2 pt-4 text-center text-xs text-gray-500">
                {BRAND.appName}
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
