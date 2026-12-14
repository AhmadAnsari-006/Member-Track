import Link from 'next/link'
import Image from 'next/image'
import * as Icons from 'lucide-react'
import { requireSession } from '@/lib/guards'
import { getSidebarItemsForRole } from '@/lib/sidebar-config'
import { BRAND } from '@/lib/branding'

export default async function HomePage() {
  const user = await requireSession()
  const shortcuts = getSidebarItemsForRole(user.role).filter((item) => item.path !== BRAND.homePath)

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6">
      {/* Hero: the Chronicles logo, completely unedited (see BRANDING.md) */}
      <section className="skeuo-panel px-6 py-10 text-center md:px-12">
        <div className="mx-auto w-full max-w-xl">
          <Image
            src={BRAND.chroniclesLogo}
            alt={`${BRAND.appName} logo`}
            width={BRAND.chroniclesLogoWidth}
            height={BRAND.chroniclesLogoHeight}
            className="h-auto w-full object-contain"
            priority
          />
        </div>

        <h1 className="mt-8 text-3xl font-bold text-white md:text-4xl">
          {BRAND.appName}
        </h1>
        <p className="mt-2 text-lg italic text-my_eb_theme-gold-400">
          “{BRAND.tagline}”
        </p>
        <p className="mx-auto mt-3 max-w-xl text-gray-300">
          Welcome{user.name ? `, ${user.name}` : ''} to the private member
          portal of the {BRAND.department} department, {BRAND.org}. Use the
          Chronicles logo in the top-right header — or the shortcuts below —
          to get back home from any page.
        </p>
      </section>

      {/* Quick links to the same destinations as the sidebar (role-aware) */}
      {shortcuts.length > 0 && (
        <section aria-label="Shortcuts">
          <h2 className="mb-4 text-xl font-semibold text-white">Jump to</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {shortcuts.map((item) => {
              const Icon = (Icons as any)[item.icon]
              return (
                <Link key={item.path} href={item.path} className="skeuo-card">
                  <span className="flex items-center justify-between">
                    <span className="flex items-center gap-3">
                      {Icon ? <Icon className="h-6 w-6 text-my_eb_theme-gold-500" /> : null}
                      <span className="text-lg font-medium text-white">{item.label}</span>
                    </span>
                    <Icons.ArrowRight className="h-5 w-5 text-gray-400" />
                  </span>
                  <span className="mt-2 block text-sm text-gray-400">
                    {BRAND.org} · {BRAND.department}
                  </span>
                </Link>
              )
            })}
          </div>
        </section>
      )}
    </div>
  )
}
