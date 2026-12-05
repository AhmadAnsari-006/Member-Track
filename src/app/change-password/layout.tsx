import { requireSession } from '@/lib/guards'

export default async function ChangePasswordLayout({
  children,
}: {
  children: React.ReactNode
}) {
  await requireSession({ allowPasswordChange: true })
  return <>{children}</>
}