import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth'
import { Role } from '@prisma/client'

/** Only ADMIN and HEAD may open the verification queue. */
export default async function VerifyUsersLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession()
  if (!session) redirect('/login')
  if (session.role !== Role.ADMIN && session.role !== Role.HEAD) redirect('/home')
  return <>{children}</>
}
