'use server'

import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'
import { Role } from '@prisma/client'

/**
 * Account verification queue.
 * Only ADMIN or HEAD may view pending signups or approve/reject them.
 * (This lives outside /admin on purpose: /admin itself stays ADMIN-only.)
 */
async function requireApprover() {
  const session = await getSession()
  if (!session || (session.role !== Role.ADMIN && session.role !== Role.HEAD)) {
    return null
  }
  return session
}

export async function listPendingUsers() {
  const session = await requireApprover()
  if (!session) throw new Error('Unauthorized')

  return prisma.user.findMany({
    where: { status: 'PENDING' },
    select: { id: true, name: true, email: true, role: true, status: true, createdAt: true },
    orderBy: { createdAt: 'asc' },
  })
}

export async function setPendingUserStatus(userId: string, status: 'APPROVED' | 'REJECTED') {
  const session = await requireApprover()
  if (!session) return { success: false, error: 'Unauthorized' }

  const target = await prisma.user.findUnique({ where: { id: userId } })
  if (!target) return { success: false, error: 'User not found' }
  if (target.status !== 'PENDING') {
    return { success: false, error: 'This account has already been reviewed' }
  }

  await prisma.user.update({ where: { id: userId }, data: { status } })
  return { success: true }
}
