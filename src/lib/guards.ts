import { redirect } from 'next/navigation'
import { getSession } from './auth'

export async function requireSession(options?: { allowPasswordChange?: boolean }) {
  const session = await getSession()
  if (!session) redirect('/login')
  if (session.forcePasswordChange && !options?.allowPasswordChange) {
    redirect('/change-password')
  }
  return session
}

export async function requireAdmin() {
  const session = await requireSession()
  if (session.role !== 'ADMIN') redirect('/home')
  return session
}