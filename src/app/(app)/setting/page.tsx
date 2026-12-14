import { requireSession } from '@/lib/guards'
import { BRAND } from '@/lib/branding'

export default async function SettingPage() {
  const user = await requireSession()

  const initials = user.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join('')

  const rows: Array<[string, string]> = [
    ['Full Name', user.name],
    ['Email', user.email],
    ['Position', user.role],
    ['Account Status', user.status],
    ['Department', `${BRAND.org} · ${BRAND.department}`],
  ]

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      <section className="skeuo-panel p-8 md:p-10">
        <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
          <span
            aria-hidden="true"
            className="skeuo-btn skeuo-btn-gold flex h-20 w-20 shrink-0 items-center justify-center rounded-full text-2xl"
          >
            {initials || '?'}
          </span>
          <div>
            <h1 className="text-3xl font-bold text-white">Settings</h1>
            <p className="mt-1 text-my_eb_theme-gold-400">{user.role}</p>
          </div>
        </div>

        <dl className="mt-8 divide-y divide-my_eb_theme-teal-700/60">
          {rows.map(([label, value]) => (
            <div key={label} className="flex items-center justify-between gap-4 py-3">
              <dt className="text-sm text-gray-400">{label}</dt>
              <dd className="truncate font-medium text-white">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="skeuo-panel p-8 text-center md:p-10">
        <h2 className="text-xl font-semibold text-white">More settings coming soon</h2>
        <p className="mt-3 text-gray-300">
          Profile and account settings will appear here. “{BRAND.tagline}”
        </p>
      </section>
    </div>
  )
}
