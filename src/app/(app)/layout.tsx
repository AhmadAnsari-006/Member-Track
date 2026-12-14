import { requireSession } from '@/lib/guards'
import { AppShell } from '@/components/layout/AppShell'

/**
 * Shared layout for ALL authenticated app routes
 * (/home, /stats, /target, /time-zone, /department, /calendar,
 * /resource, /history, /admin/users).
 *
 * This is what keeps the header — including the permanent Chronicles
 * home button on the left — and the sidebar on screen for every tab.
 * requireSession() also sends users who must change their password
 * to /change-password (which intentionally has no home button).
 * /login never enters this layout, so it never shows the button either.
 */
export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await requireSession()

  return <AppShell user={user}>{children}</AppShell>
}
