'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import { BRAND } from '@/lib/branding'

/**
 * Permanent home button: the Chronicles logo itself.
 *
 * - Rendered by the shared (app) header on its RIGHT side, so it is visible
 *   on every authenticated route (/home, /stats, /target, /calendar, ...).
 *   It is intentionally NOT used on /login or /change-password.
 * - Fills the full height of the header (`h-full`) and keeps the source
 *   image's own aspect ratio (`aspect-[5250/2950]`) with object-contain,
 *   so the full logo — text included — is always visible and never cropped.
 *   The current logo file has a transparent background, so no plate is used.
 * - Clicking plays a golden-glitter burst, then navigates to /home.
 *   It never logs the user out; Logout is the last sidebar item.
 * - Hover is deliberately plain: a slight brightness lift only.
 *   No golden border, no scaling of the artwork.
 */
const GLITTER_COUNT = 28
const NAVIGATE_DELAY_MS = 650

type Spark = { id: number; dx: number; dy: number; size: number; delay: number }

export default function HomeLogoButton() {
  const router = useRouter()
  const pathname = usePathname()
  const [sparks, setSparks] = useState<Spark[]>([])
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  function handleClick() {
    if (timers.current.length > 0) return // ignore double-clicks mid-animation

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!reducedMotion) {
      setSparks(
        Array.from({ length: GLITTER_COUNT }, (_, i) => {
          const angle = (Math.PI * 2 * i) / GLITTER_COUNT + Math.random() * 0.4
          const dist = 42 + Math.random() * 58
          return {
            id: i,
            dx: Math.cos(angle) * dist,
            dy: Math.sin(angle) * dist,
            size: 2 + Math.random() * 4,
            delay: Math.random() * 120,
          }
        }),
      )
    }

    const delay = reducedMotion || pathname === BRAND.homePath ? 0 : NAVIGATE_DELAY_MS
    timers.current.push(
      setTimeout(() => {
        if (pathname === BRAND.homePath) {
          router.refresh()
          window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })
        } else {
          router.push(BRAND.homePath)
        }
      }, delay),
      setTimeout(() => {
        setSparks([])
        timers.current = []
      }, reducedMotion ? 0 : NAVIGATE_DELAY_MS + 450),
    )
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Chronicles — go to home page"
      title="Home"
      className="group relative block h-full shrink-0 aspect-[5250/2950] focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-[-2px]"
    >
      <Image
        src={BRAND.chroniclesLogo}
        alt="Chronicles: Infinity — home"
        fill
        priority
        sizes="(max-width: 767px) 160px, 230px"
        className="object-contain transition-[filter] duration-200 group-hover:brightness-110"
      />
      {sparks.map((p) => (
        <span
          key={p.id}
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 z-10 rounded-full opacity-0 animate-glitter bg-[radial-gradient(circle,#fff6c9_0%,#f0c05a_50%,transparent_100%)] shadow-[0_0_8px_2px_rgba(240,192,90,0.9)]"
          style={
            {
              width: p.size,
              height: p.size,
              animationDelay: `${p.delay}ms`,
              '--dx': `${p.dx}px`,
              '--dy': `${p.dy}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </button>
  )
}
