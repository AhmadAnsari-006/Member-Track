'use client'

import { Menu } from 'lucide-react'
import { SessionUser } from '@/types'
import HomeLogoButton from '@/components/HomeLogoButton'
import { BRAND } from '@/lib/branding'

interface HeaderProps {
  user: SessionUser
  /** Opens the mobile sidebar drawer. Hidden on lg+ where the sidebar is permanent. */
  onMenuClick?: () => void
}

/**
 * Header layout:
 *   LEFT  — profile picture (initials), Username, Position/Role, spaced out
 *   CENTRE — app title + tagline, fixed at the exact centre of the header
 *            (absolutely positioned on lg+, in-flow centre below lg)
 *   RIGHT — Chronicles logo home button, flush right and over the full
 *           header height (taller header = bigger, more visible logo)
 * Logout is NOT here — it is the last item in the sidebar.
 */
export function Header({ user, onMenuClick }: HeaderProps) {
  const initials = user.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join('')

  return (
    <header className="skeuo-header sticky top-0 z-40">
      {/* Taller header (h-20 → xl:h-36) so the right-hand logo renders bigger */}
      <div className="relative flex h-20 items-stretch justify-between pl-4 pr-0 md:h-24 md:pl-6 xl:h-36">
        {/* Left: mobile menu + profile picture + Username / Position */}
        <div className="relative z-10 flex min-w-0 items-center gap-3 md:gap-4">
          {onMenuClick && (
            <button
              type="button"
              onClick={onMenuClick}
              aria-label="Open navigation menu"
              className="skeuo-btn skeuo-btn-quiet shrink-0 px-3 py-2 lg:hidden"
            >
              <Menu className="h-6 w-6" />
            </button>
          )}
          <span
            aria-hidden="true"
            className="skeuo-btn skeuo-btn-gold flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-base md:h-14 md:w-14 md:text-lg xl:h-16 xl:w-16 xl:text-xl"
          >
            {initials || '?'}
          </span>
          <div className="min-w-0 leading-tight">
            <p className="max-w-40 truncate text-base font-semibold text-white md:max-w-56 md:text-lg xl:max-w-64">
              {user.name}
            </p>
            <p className="mt-0.5 truncate text-xs font-medium uppercase tracking-widest text-my_eb_theme-gold-500 md:text-sm">
              {user.role}
            </p>
          </div>
        </div>

        {/* Centre (below lg): in-flow, between the two sides */}
        <div className="flex min-w-0 flex-1 flex-col items-center justify-center px-4 text-center lg:hidden">
          <h1 className="truncate text-xl font-bold text-white md:text-2xl">{BRAND.appName}</h1>
          <p className="truncate text-xs italic text-my_eb_theme-gold-400 md:text-sm">
            {BRAND.tagline} — {BRAND.org} · {BRAND.department}
          </p>
        </div>

        {/* Centre (lg+): fixed at the exact middle of the header, never squeezed */}
        <div className="pointer-events-none absolute inset-y-0 left-1/2 z-0 hidden w-full max-w-2xl -translate-x-1/2 flex-col items-center justify-center px-44 text-center lg:flex">
          <h1 className="truncate text-2xl font-bold text-white xl:text-3xl">{BRAND.appName}</h1>
          <p className="mt-1 truncate text-sm italic text-my_eb_theme-gold-400 xl:text-base">
            {BRAND.tagline} — {BRAND.org} · {BRAND.department}
          </p>
        </div>

        {/* Right: Chronicles home button, full header height (replaces Logout) */}
        <div className="relative z-10 flex items-stretch">
          <HomeLogoButton />
        </div>
      </div>
    </header>
  )
}
